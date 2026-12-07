// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/cn-atomo.js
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
;
//#archivo js/games/cn-energia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-energia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Gravedad 10 en todo el mundo.
const CNENER = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = 10;
  const ARR = { tile: '●', slot: 'ahí' };
  const carro = (K, x, y, cl = 'fA') => K.r(x - 9, y - 13, 18, 9, cl, 3) + K.c(x - 5, y - 3, 3, 'fk') + K.c(x + 5, y - 3, 3, 'fk');

  // ══ icf-cn-energia-1 · Energía mecánica ══

  // El péndulo con aire: sale de una altura conocida y en cada ida el aire vuelve calor una energía fija. Se ponen dos banderines:
  // hasta dónde sube en la ida y hasta dónde en la vuelta. Al comprobar, el péndulo oscila de verdad.
  const PE = { cx: 170, cy: 22, L: 150 };
  const peTh = h => Math.acos(lim(1 - h / 100, -1, 1));
  const pePos = (lado, h) => { const a = peTh(h); return [PE.cx + lado * PE.L * Math.sin(a), PE.cy + PE.L * Math.cos(a)]; };
  const peAlt = y => (PE.cy + PE.L - y) / PE.L * 100;
  const peReal = p => { const k = p.m * G / 100, e0 = k * p.h; return { e0: r3(e0), e1: r3(e0 - p.q), e2: r3(e0 - 2 * p.q), d: r3((e0 - p.q) / k), i: r3((e0 - 2 * p.q) / k) }; };
  XG.tacto('energia-pendulo', {
    guia: [['drag', 'Sube cada banderín por el arco hasta donde llegará la lenteja en la ida y en la vuelta.', ARR]],
    pie: 'Arrastra los dos banderines por el arco.', alto: () => 228, vive: true, ms: 3200,
    ini: () => ({ d: 5, i: 5 }),
    asas: p => [{ k: 'd', min: 5, max: p.max, paso: p.paso, en: v => pePos(1, v.d), de: (x, y) => peAlt(y) },
      { k: 'i', min: 5, max: p.max, paso: p.paso, en: v => pePos(-1, v.i), de: (x, y) => peAlt(y) }],
    ok: (v, p) => { const R = peReal(p); return v.d === R.d && v.i === R.i; },
    sol: p => { const R = peReal(p); return { d: R.d, i: R.i }; },
    texto: p => { const R = peReal(p); return `${R.d} cm en la ida y ${R.i} cm en la vuelta`; },
    dib(v, K, p, f, mem) {
      const R = peReal(p), a0 = peTh(p.h), aD = peTh(R.d), aI = peTh(R.i);
      let ang = -a0 + (f ? 0 : Math.sin((mem.reloj || 0) * 2) * 0.01);
      if (f > 0 && f < 0.5) ang = -a0 + (aD + a0) * (1 - Math.cos(Math.PI * f / 0.5)) / 2;
      else if (f >= 0.5) ang = aD - (aD + aI) * (1 - Math.cos(Math.PI * (f - 0.5) / 0.5)) / 2;
      const bx = PE.cx + PE.L * Math.sin(ang), by = PE.cy + PE.L * Math.cos(ang);
      let s = K.r(120, 8, 100, 8, 'fz', 3);
      for (const h of [0, 20, 40, 60]) { const y = PE.cy + PE.L * (1 - h / 100); s += K.l(16, y, 324, y, 'lr') + K.t(336, y - 4, `${h}${h === 60 ? ' cm' : ''}`, 's tm', 'end'); }
      const arco = []; for (let g = -74; g <= 74; g += 4) arco.push([PE.cx + PE.L * Math.sin(g * Math.PI / 180), PE.cy + PE.L * Math.cos(g * Math.PI / 180)]);
      s += K.pl(arco, 'ls d');
      const [sx, sy] = pePos(-1, p.h), [dx, dy] = pePos(1, v.d), [ix, iy] = pePos(-1, v.i);
      s += K.c(sx, sy, 4, 'fg') + K.t(sx + 14, sy - 12, 'sale', 's tm', 'start');
      s += K.t(dx - 16, dy - 12, 'ida', 's ta', 'end') + K.t(ix + 16, iy - 12, 'vuelta', 's ta', 'start');
      if (f >= 0.5) { const [x, y] = pePos(1, R.d); s += K.c(x, y, 6, v.d === R.d ? 'fo' : 'fF'); }
      if (f >= 1) { const [x, y] = pePos(-1, R.i); s += K.c(x, y, 6, v.i === R.i ? 'fo' : 'fF'); }
      s += K.l(PE.cx, PE.cy, bx, by, 'lm') + K.c(PE.cx, PE.cy, 4, 'fk') + K.c(bx, by, 10, 'fA');
      return s + K.t(14, 206, `lenteja de ${p.m} kg`, 's tm', 'start') + K.t(326, 206, `sale quieta desde ${p.h} cm`, 's tm', 'end')
        + K.t(170, 222, `en cada ida, el aire vuelve calor ${p.q} J`, 's tg');
    },
    aviso: (v, p) => { const R = peReal(p); return v.d >= p.h ? 'Con roce no puede subir hasta donde salió: en cada ida una parte de su energía pasa a calor.'
      : v.d !== R.d ? 'Halla la energía con que sale (masa × 10 × altura, con la altura en metros), quítale lo que pasa a calor y vuelve a convertirla en altura.'
        : 'La ida la tienes. En la vuelta el aire le quita otra vez la misma energía: réstala de nuevo antes de hallar la altura.'; },
    bien: (v, p) => { const R = peReal(p); return `Sale con ${R.e0} J. Tras la ida le quedan ${R.e1} J: ${R.d} cm. Tras la vuelta, ${R.e2} J: ${R.i} cm. Lo que falta está en el aire, como calor.`; },
    lee: (v, p) => { const R = peReal(p); return `$${p.m} \\times 10 \\times h = ${R.e1} \\Rightarrow h = ${r2(R.d / 100)}\\text{ m}$`; },
  });

  // Las tres barras: un carro baja por una pista áspera. Se conoce de dónde salió, a qué altura va y con qué rapidez. Se arman las
  // barras de potencial, cinética y calor de ese instante. El total no se ve: sale de la altura de salida.
  const BA = { y0: 180, k: 0.65, xs: [200, 250, 300], py: 24 };
  const baReal = p => { const e = p.m * G * p.H, ep = p.m * G * p.y, ec = p.m * p.v * p.v / 2; return { e, p: ep, c: ec, q: e - ep - ec }; };
  XG.tacto('energia-barras', {
    guia: [['drag', 'Sube la punta de cada barra hasta la energía que tiene el carro en ese punto de la pista.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226,
    ini: () => ({ p: 0, c: 0, q: 0 }),
    asas: p => ['p', 'c', 'q'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [BA.xs[i], BA.y0 - v[k] * BA.k], de: (x, y) => (BA.y0 - y) / BA.k })),
    ok: (v, p) => { const R = baReal(p); return v.p === R.p && v.c === R.c && v.q === R.q; },
    sol: p => { const R = baReal(p); return { p: R.p, c: R.c, q: R.q }; },
    texto: p => { const R = baReal(p); return `${R.p} J de potencial, ${R.c} J de cinética y ${R.q} J de calor`; },
    dib(v, K, p, f) {
      const R = baReal(p), u = BA.py, top = BA.y0 - p.H * u, X = h => 24 + (p.H - h) / p.H * 106;
      // La pista con su regla de alturas y el carro en el punto que se pregunta.
      let s = K.pl([[24, top], [130, BA.y0], [152, BA.y0]], 'la gr') + K.l(8, BA.y0, 152, BA.y0, 'lm');
      for (let h = 0; h <= p.H; h++) s += K.l(17, BA.y0 - h * u, 22, BA.y0 - h * u, 'lm') + K.t(14, BA.y0 - h * u + 4, h, 's tm', 'end');
      s += K.t(8, top - 14, 'm', 's tm', 'start') + K.c(24, top, 4, 'fg') + K.t(34, top - 6, 'sale quieto', 's tm', 'start');
      const cx = X(p.y), cy = BA.y0 - p.y * u;
      s += carro(K, cx + 4, cy - 2) + K.t(cx + 18, cy - 16, `${p.v} m/s`, 's ta', 'start');
      s += K.t(10, 204, `carro de ${p.m} kg · pista áspera`, 's tm', 'start');
      // Las barras.
      s += K.l(178, BA.y0, 326, BA.y0, 'lm');
      for (let e = 0; e <= p.max; e += 50) s += K.l(178, BA.y0 - e * BA.k, 184, BA.y0 - e * BA.k, 'lm') + K.t(175, BA.y0 - e * BA.k + 4, e, 's tm', 'end');
      s += K.t(160, BA.y0 - p.max * BA.k - 14, 'J', 's tm', 'start');
      [['p', 'potencial', 'fg'], ['c', 'cinética', 'fa'], ['q', 'calor', 'fF']].forEach(([k, n, cl], i) => {
        const x = BA.xs[i], y = BA.y0 - v[k] * BA.k;
        s += K.r(x - 15, y, 30, BA.y0 - y, cl, 2) + K.t(x, BA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, BA.y0 - R[k] * BA.k, 4, v[k] === R[k] ? 'fo' : 'fF'));
      });
      const suma = r1(v.p + v.c + v.q);
      return s + K.f(f, K.t(246, 214, `suma: ${suma} J · salió con ${R.e} J`, `s ${suma === R.e ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = baReal(p); return v.p !== R.p ? 'La potencial depende de la altura donde está AHORA, no de donde salió: masa × 10 × altura.'
      : v.c !== R.c ? 'La cinética es la mitad de masa × rapidez × rapidez: la rapidez entra dos veces.'
        : 'Las tres barras tienen que sumar la energía con que salió (arriba, quieto, toda era potencial): lo que falta es calor.'; },
    bien: (v, p) => { const R = baReal(p); return `Salió con ${p.m} × 10 × ${p.H} = ${R.e} J. Ahora: potencial ${R.p}, cinética ${R.c}; el resto, ${R.q} J, es calor del roce.`; },
    lee: (v, p) => { const R = baReal(p); return `$${R.p} + ${R.c} + ${R.q} = ${R.e}\\text{ J}$`; },
  });

  // La pista de dos lomos: se escoge la altura de salida para que el carrito pase el primer lomo y NO el segundo (queda en el valle,
  // donde está la bandera). Los tramos ásperos vuelven calor una energía conocida. Al lanzar, rueda de verdad.
  const LM = { y0: 190, u: 22 };
  const lmX = h => 100 - h * 80 / 6;
  const lomo = (x, a, alto) => (x > a && x < a + 60 ? alto * (1 - Math.cos(2 * Math.PI * (x - a) / 60)) / 2 : 0);
  const pista = (p, x) => (x <= 100 ? lim((100 - x) * 6 / 80, 0, 6) : lomo(x, 150, p.l1) + lomo(x, 232, p.l2));
  const lmA = p => [p.q1 / (p.m * G), p.q2 / (p.m * G)];
  const perd = (p, x) => { const [a1, a2] = lmA(p); return a1 * lim((x - 100) / 50, 0, 1) + a2 * lim((x - 210) / 22, 0, 1); };
  const lmFin = (v, p) => { const [a1, a2] = lmA(p); return v.h - a1 <= p.l1 + 1e-9 ? 'antes' : v.h - a1 - a2 <= p.l2 + 1e-9 ? 'valle' : 'sale'; };
  const lmRuta = (v, p) => {
    const fin = lmFin(v, p), x0 = lmX(v.h);
    let tope = 330;
    if (fin === 'antes') { tope = 180; for (let x = 101; x <= 180; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    if (fin === 'valle') { tope = 262; for (let x = 211; x <= 262; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    const quieto = fin === 'antes' ? Math.min(tope, 125) : fin === 'valle' ? Math.min(tope, 221) : 330;
    return { fin, x0, tope, quieto };
  };
  const lmBuenas = p => { const b = []; for (let h = 0; h <= p.max + 1e-9; h += p.paso) if (lmFin({ h }, p) === 'valle') b.push(r2(h)); return b; };
  XG.ensayo('energia-lomo', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura de salida y toca ▶: rueda de verdad por la pista.', ARR]],
    pie: 'Escoge la altura de salida del carrito y lánzalo.', alto: () => 232, ms: 2800, vive: true,
    lanza: () => [304, 36],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [lmX(v.h), LM.y0 - v.h * LM.u], de: (x, y) => (LM.y0 - y) / LM.u }],
    logra: (v, p) => lmFin(v, p) === 'valle',
    resultado: (v, p) => ({ antes: `Desde ${r2(v.h)} m no pasó el primer lomo: el tramo áspero le quitó energía antes de subir.`,
      valle: `Desde ${r2(v.h)} m pasó el primer lomo y no le alcanzó para el segundo: quedó en el valle.`,
      sale: `Desde ${r2(v.h)} m le sobró energía: pasó los dos lomos y se fue de largo.` }[lmFin(v, p)]),
    sol: p => ({ h: lmBuenas(p)[0] }),
    texto: p => `desde ${lmBuenas(p).join(' m, o desde ')} m`,
    aviso: () => 'Pásalo todo a julios: con masa × 10 × altura sabes cuánto pide cada lomo y cuánto trae el carrito. Réstale lo que cada tramo áspero vuelve calor.',
    bien: (v, p) => { const e = p.m * G * v.h; return `Sale con ${r1(e)} J. Tras el primer tramo áspero le quedan ${r1(e - p.q1)} y el lomo pide ${r1(p.m * G * p.l1)}: pasa. Luego le quedan ${r1(e - p.q1 - p.q2)} y el segundo pide ${r1(p.m * G * p.l2)}: no pasa.`; },
    lee: (v, p) => `$${p.m} \\times 10 \\times ${r2(v.h)} - ${p.q1} = ${r1(p.m * G * v.h - p.q1)}\\text{ J}$`,
    dib(v, K, p, t, mem) {
      const Y = x => LM.y0 - pista(p, x) * LM.u, R = lmRuta(v, p);
      const pts = [[20, LM.y0 - 6 * LM.u]]; for (let x = 100; x <= 332; x += 3) pts.push([x, Y(x)]);
      let s = K.pl(pts, 'la gr') + K.l(100, LM.y0 + 4, 150, LM.y0 + 4, 'lf d') + K.l(210, LM.y0 + 4, 232, LM.y0 + 4, 'lf d')
        + K.t(125, LM.y0 + 20, `áspero: ${p.q1} J`, 's tm') + K.t(221, LM.y0 + 20, `áspero: ${p.q2} J`, 's tm')
        + K.t(180, Y(180) - 8, `${p.l1} m`, 's tg') + K.t(262, Y(262) - 8, `${p.l2} m`, 's tg');
      for (let h = 0; h <= p.max; h++) s += K.l(lmX(h) - 6, LM.y0 - h * LM.u, lmX(h) - 1, LM.y0 - h * LM.u, 'lm') + (h ? K.t(lmX(h) - 9, LM.y0 - h * LM.u + 4, h, 's tm', 'end') : '');
      s += K.t(8, 34, 'm', 's tm', 'start') + K.l(221, LM.y0, 221, LM.y0 - 22, 'lm') + K.p([[221, LM.y0 - 22], [234, LM.y0 - 17], [221, LM.y0 - 12]], 'fg');
      s += K.t(110, 26, `carrito de ${p.m} kg · sale quieto`, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(lmX(q.v.h) + 12, LM.y0 - q.v.h * LM.u, 4, 'fM rastro'); });
      const x = t <= 0 ? R.x0 : t < 0.75 ? R.x0 + (R.tope - R.x0) * (t / 0.75) : R.tope + (R.quieto - R.tope) * ((t - 0.75) / 0.25);
      const bota = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1;
      s += carro(K, x, (x < 100 ? LM.y0 - (100 - x) * 6 / 80 * LM.u : Y(x)) + bota);
      if (t >= 1) s += K.r(104, 40, 160, 20, R.fin === 'valle' ? 'bien' : 'mal', 4) + K.t(184, 54, { antes: 'no pasó el primer lomo', valle: 'quedó en el valle', sale: 'se pasó de largo' }[R.fin], 's');
      return s;
    },
  });

  // El velocímetro: con los mismos frenos, la frenada mide varias veces más. Se gira la aguja hasta la rapidez que traía.
  const VE = { cx: 254, cy: 156, r: 54 };
  const veAng = (p, v) => 210 - v / p.max * 240;
  const veEn = (p, v, rad = VE.r) => { const a = veAng(p, v) * Math.PI / 180; return [VE.cx + rad * Math.cos(a), VE.cy - rad * Math.sin(a)]; };
  const veDe = (p, x, y) => { let a = Math.atan2(VE.cy - y, x - VE.cx) * 180 / Math.PI; if (a < -90) a += 360; return (210 - a) / 240 * p.max; };
  const veSol = p => p.v0 * Math.sqrt(p.d / p.d0);
  XG.tacto('energia-velocimetro', {
    guia: [['turn', 'Gira la aguja del velocímetro hasta la rapidez que traía el carro de la frenada larga.', {}]],
    pie: 'Gira la aguja del velocímetro.', alto: () => 228, ms: 1600,
    ini: () => ({ v: 0 }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, en: v => veEn(p, v.v), de: (x, y) => veDe(p, x, y) }],
    ok: (v, p) => Math.abs(v.v - veSol(p)) < 1e-6,
    sol: p => ({ v: r3(veSol(p)) }), texto: p => `${r1(veSol(p))} km/h`,
    dib(v, K, p, f) {
      const u = 250 / p.d, x0 = 30, tuya = p.d0 * (v.v / p.v0) * (v.v / p.v0);
      let s = K.r(10, 18, 320, 36, 'fz', 6) + K.r(10, 58, 320, 36, 'fz', 6);
      [[p.d0, 42, `a ${p.v0} km/h frenó en ${p.d0} m`], [p.d, 82, `este frenó en ${p.d} m`]].forEach(([d, y, n]) => {
        s += K.l(x0, y - 3, x0 + d * u, y - 3, 'lm') + K.l(x0, y + 3, x0 + d * u, y + 3, 'lm') + K.r(x0 + d * u, y - 6, 20, 12, 'fA', 4) + K.t(x0 + 6, y - 12, n, 's tc', 'start');
      });
      s += K.l(x0, 14, x0, 98, 'ls') + K.t(324, 12, 'ahí pisan el freno', 's tm', 'end');
      if (f) s += K.f(f, K.l(x0, 104, x0 + Math.min(tuya * u, 296) * f, 104, 'la gr') + K.t(x0, 120, `a ${r1(v.v)} km/h la frenada mide ${r1(tuya)} m`, `s ${Math.abs(tuya - p.d) < 1e-6 ? 'to' : 'tf'}`, 'start'));
      // El tablero.
      s += K.r(14, 134, 158, 80, 'fc', 8) + K.t(93, 154, 'mismos frenos,', 's') + K.t(93, 170, 'misma calle seca', 's') + K.t(93, 194, '¿a cuánto iba?', 's ta');
      s += K.c(VE.cx, VE.cy, VE.r + 12, 'fc');
      for (let q = 0; q <= p.max; q += 10) { const [x1, y1] = veEn(p, q, VE.r + 6), [x2, y2] = veEn(p, q, VE.r - 1), [tx, ty] = veEn(p, q, VE.r - 14); s += K.l(x1, y1, x2, y2, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      const [nx, ny] = veEn(p, v.v, VE.r - 8);
      return s + K.l(VE.cx, VE.cy, nx, ny, 'la gr') + K.c(VE.cx, VE.cy, 4, 'fk') + K.r(VE.cx - 30, VE.cy + 22, 60, 20, 'fz', 4) + K.t(VE.cx, VE.cy + 36, `${r1(v.v)} km/h`, 's tc');
    },
    aviso: (v, p) => (Math.abs(v.v - p.v0 * p.d / p.d0) < 1e-6 ? 'La frenada creció esas veces, pero la rapidez no: la energía que los frenos vuelven calor va con la rapidez al cuadrado.'
      : 'Mira cuántas veces más larga es una frenada que la otra: esa es la energía de más. La rapidez crece menos, porque en la cinética entra dos veces.'),
    bien: (v, p) => { const k = p.d / p.d0, q = Math.sqrt(k); return `${p.d} ÷ ${p.d0} = ${r1(k)} veces la frenada: ${r1(k)} veces la energía cinética. Eso son ${r1(q)} veces la rapidez: ${p.v0} × ${r1(q)} = ${r1(veSol(p))} km/h.`; },
    lee: (v, p) => { const q = r1(Math.sqrt(p.d / p.d0)); return `$${q} \\times ${q} = ${r1(p.d / p.d0)}$`; },
  });

  // Las tres bolas: A cae desde una altura fija. Se escoge la altura de B (más pesada) para que llegue con la misma rapidez que A,
  // y la de C para que llegue con el doble. Al lanzar caen de verdad y un radar marca cada llegada.
  const TB = { y0: 196, u: 32, xs: [70, 170, 270] };
  const tbV = h => Math.sqrt(2 * G * h);
  XG.ensayo('energia-tres-bolas', {
    guia: [['drag', 'Sube o baja las bolas B y C y toca ▶: caen las tres y el radar marca cada llegada.', ARR]],
    pie: 'Escoge las alturas de B y de C y suéltalas.', alto: () => 236, ms: 2200,
    lanza: () => [316, 24],
    ini: () => ({ b: 2.5, c: 2.5 }),
    asas: p => ['b', 'c'].map((k, i) => ({ k, min: p.paso, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TB.xs[i + 1], TB.y0 - v[k] * TB.u], de: (x, y) => (TB.y0 - y) / TB.u })),
    logra: (v, p) => v.b === p.ha && v.c === 4 * p.ha,
    resultado: v => `Mira el radar: B llegó a ${tbV(v.b).toFixed(2)} m/s y C a ${tbV(v.c).toFixed(2)} m/s.`,
    sol: p => ({ b: p.ha, c: 4 * p.ha }), texto: p => `B desde ${p.ha} m y C desde ${4 * p.ha} m`,
    aviso: (v, p) => (v.b !== p.ha ? 'Sin roce, la masa no cambia la rapidez de llegada: la energía de más que trae la bola pesada es justo la que necesita para moverse.'
      : 'Para el doble de rapidez hace falta cuatro veces la energía cinética, y sin roce toda esa energía sale de la altura.'),
    bien: (v, p) => `B pesa más, pero desde ${p.ha} m llega igual que A. C necesita 2 × 2 = 4 veces la energía: 4 × ${p.ha} = ${4 * p.ha} m.`,
    lee: (v, p) => `$v \\times v = 2 \\times 10 \\times h:\\ ${r1(2 * G * p.ha)}\\ \\text{y}\\ ${r1(8 * G * p.ha)}$`,
    dib(v, K, p, t, mem) {
      const tau = t * 1.02, hs = [p.ha, v.b, v.c], rs = [8, 12, 8], va = tbV(p.ha);
      let s = K.l(30, TB.y0, 312, TB.y0, 'lm');
      for (let h = 1; h <= p.max; h++) s += K.l(30, TB.y0 - h * TB.u, 300, TB.y0 - h * TB.u, 'lr') + K.t(26, TB.y0 - h * TB.u + 4, h, 's tm', 'end');
      s += K.t(10, 24, 'm', 's tm', 'start') + K.t(170, 16, 'sin roce', 's tm');
      mem.rastros.forEach(q => { s += K.c(TB.xs[1] + 20, TB.y0 - q.v.b * TB.u, 3, 'fM rastro') + K.c(TB.xs[2] + 20, TB.y0 - q.v.c * TB.u, 3, 'fM rastro'); });
      ['A', 'B: igual que A', 'C: doble que A'].forEach((n, i) => {
        const h = hs[i], ya = Math.max(0, h - 5 * tau * tau), x = TB.xs[i], r = rs[i], cae = t > 0 && ya <= 0;
        s += K.t(x, TB.y0 + 16, `${i === 1 ? p.mb : 1} kg`, 's tm') + K.t(x, TB.y0 + 32, n, 's');
        if (t <= 0 && i === 0) s += K.t(x + 14, TB.y0 - h * TB.u - 8, `${h} m`, 's tg', 'start');
        s += K.c(x, TB.y0 - ya * TB.u - r, r, i ? 'fA' : 'fG');
        if (cae) { const bien = i === 0 || Math.abs(tbV(h) - va * i) < 1e-6; s += K.t(x, TB.y0 - 2 * r - 8, `${tbV(h).toFixed(2)} m/s`, `s ${t >= 1 ? (bien ? 'to' : 'tf') : ''}`); }
      });
      return s;
    },
  });

  // La rampa en U (va al gimnasio): la patinadora se suelta quieta desde el borde, sin roce. Se lleva al punto donde va a la rapidez
  // pedida. Sirve cualquiera de los dos lados: la rapidez depende solo de cuánto ha bajado.
  const RU = { cx: 170, ux: 28, y0: 190, uy: 30 };
  const ruY = (p, x) => p.H * (x / 5) * (x / 5);
  const ruV = (p, x) => Math.sqrt(Math.max(0, 2 * G * (p.H - ruY(p, x))));
  XG.tacto('energia-rampa-u', {
    guia: [['drag', 'Lleva a la patinadora por la rampa hasta el punto donde va a la rapidez que pide el enunciado.', ARR]],
    pie: 'Arrastra a la patinadora por la rampa.', alto: () => 228, ms: 1500,
    ini: () => ({ x: -5 }),
    asas: () => [{ k: 'x', min: -5, max: 5, paso: 0.5, cara: XG.asa.h, teclaH: true, en: (v, p) => [RU.cx + v.x * RU.ux, RU.y0 - ruY(p, v.x) * RU.uy], de: x => (x - RU.cx) / RU.ux }],
    ok: (v, p) => Math.abs(2 * G * (p.H - ruY(p, v.x)) - p.v * p.v) < 1e-6,
    sol: p => ({ x: r3(5 * Math.sqrt((p.H - p.v * p.v / (2 * G)) / p.H)) }),
    texto: p => `a ${r2(p.H - p.v * p.v / (2 * G))} m de altura, en cualquiera de los dos lados`,
    vivo: (v, p) => `$\\text{altura} = ${r2(ruY(p, v.x))}\\text{ m}$`,
    dib(v, K, p, f) {
      const X = x => RU.cx + x * RU.ux, Y = x => RU.y0 - ruY(p, x) * RU.uy, px = X(v.x), py = Y(v.x), baja = p.H - ruY(p, v.x), vel = ruV(p, v.x);
      let s = K.t(170, 18, `se suelta quieta desde ${p.H} m · sin roce`, 's tm');
      for (let h = 0; h <= p.H; h++) s += K.l(26, RU.y0 - h * RU.uy, 314, RU.y0 - h * RU.uy, h ? 'lr' : 'lm') + (h ? K.t(RU.cx, RU.y0 - h * RU.uy - 3, `${h} m`, 's tm') : '');
      const pts = []; for (let x = -5; x <= 5.001; x += 0.25) pts.push([X(x), Y(x)]);
      s += K.pl(pts, 'la gr') + K.c(X(-5), Y(-5), 4, 'fg') + K.t(X(-5) + 10, Y(-5) - 8, 'sale', 's tm', 'start');
      s += K.l(px - 9, py - 3, px + 9, py - 3, 'lm') + K.c(px, py - 12, 7, 'fA');
      if (f) {
        const m = 2 * p.H * v.x / 25, dx = RU.ux, dy = -RU.uy * m, n = Math.hypot(dx, dy) || 1, L = vel * 4 * f, bien = Math.abs(vel - p.v) < 1e-6;
        if (L > 2) s += K.ar(px, py - 12, px + dx / n * L, py - 12 + dy / n * L, 'la');
        s += K.f(f, K.t(lim(px, 60, 280), Math.max(34, py - 30), `${r1(vel)} m/s`, `s ${bien ? 'to' : 'tf'}`)
          + K.t(170, 214, `bajó ${r2(baja)} m: v × v = 20 × ${r2(baja)} = ${r1(20 * baja)}`, 's tm'));
      }
      return s;
    },
    aviso: (v, p) => (v.x === 0 ? 'En el fondo va lo más rápido que puede: ahí toda la potencial ya es cinética, y eso es más de lo que pide el enunciado.'
      : `Ahí ha bajado ${r2(p.H - ruY(p, v.x))} m y va a ${r1(ruV(p, v.x))} m/s. La rapidez depende solo de lo que ha bajado: halla qué bajada da la rapidez pedida.`),
    bien: (v, p) => { const b = p.v * p.v / (2 * G); return `Para ir a ${p.v} m/s: v × v = ${p.v * p.v} = 20 × bajada, así que bajó ${r2(b)} m y va a ${r2(p.H - b)} m de altura. Vale en los dos lados.`; },
    lee: (v, p) => `$\\tfrac12\\,v^2 = 10 \\times ${r2(p.v * p.v / (2 * G))} \\Rightarrow v = ${p.v}\\text{ m/s}$`,
  });

  // En movimiento (va al gimnasio): se sube el carrito por la rampa y, al soltarlo, baja y pasa por el radar.
  const SC = { y0: 150, u: 24 };
  const scV = (t, h) => Math.sqrt(Math.max(0, 2 * G * h - 2 * t.r / t.m));
  const scE = (t, h) => Math.max(0, t.m * G * h - t.r);
  XG.suelta('energia-suelta-carro', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura que escojas y suéltalo: baja y pasa por el radar.', ARR]],
    alto: 214, ms: 2000, pie: 'Sube el carrito y suéltalo.',
    asa: () => ({ min: 0, max: 5, paso: 0.2, ini: 0, en: x => [SC.y0 - x * SC.u, SC.y0 - x * SC.u], de: (px, py) => (SC.y0 - py) / SC.u }),
    meta: t => t.h,
    dib(t, x, K, p, f) {
      const g = Math.min(1, f / 0.6), h = x * (1 - g * g), X = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0 + (f - 0.6) / 0.4 * 140, Y = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0;
      let s = K.pl([[SC.y0 - 5 * SC.u, SC.y0 - 5 * SC.u], [SC.y0, SC.y0], [332, SC.y0]], 'la gr');
      for (let k = 1; k <= 5; k++) s += K.l(SC.y0 - k * SC.u - 6, SC.y0 - k * SC.u, SC.y0 - k * SC.u - 1, SC.y0 - k * SC.u, 'lm') + K.t(SC.y0 - k * SC.u - 9, SC.y0 - k * SC.u + 4, k, 's tm', 'end');
      s += K.t(8, 20, 'm', 's tm', 'start');
      if (t.r) s += K.l(170, SC.y0 + 4, 262, SC.y0 + 4, 'lf d') + K.t(216, SC.y0 + 20, `áspero: ${t.r} J`, 's tm');
      s += K.r(156, 12, 176, 46, 'fc', 6) + K.t(164, 30, `carrito de ${t.m} kg · ${t.r ? 'con roce' : 'sin roce'}`, 's', 'start') + K.t(164, 48, `meta: ${t.rot}`, 's tg', 'start');
      s += K.l(296, SC.y0, 296, SC.y0 - 40, 'lm') + K.r(284, SC.y0 - 56, 24, 16, 'fz', 3) + K.t(296, SC.y0 - 62, 'radar', 's tm');
      s += carro(K, X + 6, Y);
      if (f >= 1) { const bien = x === t.h; s += K.r(206, 172, 120, 24, bien ? 'bien' : 'mal', 4) + K.t(266, 189, t.e ? `${r1(scE(t, x))} J` : `${r1(scV(t, x))} m/s`, 's'); }
      return s;
    },
    falla: (t, x) => (t.e ? `Desde ${x} m pasa por el radar con ${r1(scE(t, x))} J de cinética: no es lo pedido.` : `Desde ${x} m pasa por el radar a ${r1(scV(t, x))} m/s: no es lo pedido.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-energia-2 · Calor y temperatura ══

  // La cocina: tres sitios donde el calor viaja de una manera distinta. Cada sitio tiene su corredera con los tres caminos.
  const CO = { x0: 204, dx: 38, ys: [64, 124, 184], n: ['— elige —', 'conducción', 'convección', 'radiación'], sol: [1, 2, 3] };
  XG.tacto('energia-caminos-cocina', {
    guia: [['drag', 'Desliza cada corredera hasta el camino por el que viaja el calor en ese sitio de la cocina.', ARR]],
    pie: 'Desliza las tres correderas.', alto: () => 232, vive: true, ms: 900,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CO.x0 + v[k] * CO.dx, CO.ys[i]], de: x => (x - CO.x0) / CO.dx })),
    ok: v => v.a === 1 && v.b === 2 && v.c === 3,
    sol: () => ({ a: 1, b: 2, c: 3 }), texto: () => 'el mango, conducción; el agua, convección; la mano, radiación',
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0, ll = 6 + Math.sin(T * 9) * 1.5;
      // La estufa de leña con su olla, la cuchara metida en la sopa y la mano a un lado de las brasas.
      let s = K.r(40, 176, 126, 12, 'fz', 3) + K.r(58, 190, 90, 18, 'fz', 3);
      [72, 90, 108, 126].forEach((x, i) => { s += K.p([[x - 6, 176], [x, 176 - ll - (i % 2) * 4], [x + 6, 176]], 'fF'); });
      s += K.r(62, 100, 84, 62, 'fc', 6) + K.r(66, 114, 76, 44, 'fa', 3);
      for (let i = 0; i < 3; i++) { const y = 152 - ((T * 14 + i * 13) % 36); s += K.c(84 + i * 18, y, 2, 'fn sn'); }
      s += K.ar(104, 150, 104, 122, 'lm') + K.ar(76, 124, 76, 148, 'lm') + K.ar(132, 124, 132, 148, 'lm');
      s += K.l(124, 150, 156, 70, 'lm gr') + K.c(156, 70, 5, 'fz');
      s += K.r(6, 150, 18, 30, 'fG', 6) + K.r(2, 138, 26, 16, 'fG', 6);
      [[166, 58, 1], [104, 92, 2], [16, 126, 3]].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, n, 's'); });
      s += K.t(96, 26, 'una olla de sopa', 's tm') + K.t(96, 42, 'sobre las brasas', 's tm');
      // Las correderas.
      const pista = ['avanza por el metal', 'lo caliente sube', 'llega sin tocar nada'];
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = CO.ys[i], q = lim(Math.round(v[k]), 0, 3);
        s += K.c(188, y - 22, 8, 'fg') + K.t(188, y - 18, i + 1, 's') + K.t(264, y - 18, CO.n[q], q ? 's ta' : 's tm') + K.l(CO.x0, y, CO.x0 + 3 * CO.dx, y, 'lm gr');
        for (let j = 0; j <= 3; j++) s += K.l(CO.x0 + j * CO.dx, y - 4, CO.x0 + j * CO.dx, y + 4, 'lm');
        if (f) s += K.f(f, K.t(264, y + 24, pista[i], `s ${q === CO.sol[i] ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: v => (v.a !== 1 ? 'El mango de la cuchara no se mueve ni toca el fuego: el calor avanza por el metal, de partícula en partícula.'
      : v.b !== 2 ? 'Dentro de la olla el agua del fondo se calienta y sube, y la de arriba baja: el calor viaja con el líquido que se mueve.'
        : 'La mano no toca las brasas y está a un lado, no encima: el aire caliente sube y no le llega. Algo viaja sin necesitar materia.'),
    bien: () => 'El mango se calienta por contacto: conducción. El agua que sube y baja: convección. La mano a un lado, sin tocar: radiación.',
  });

  // La curva de enfriamiento: el tinto pierde cada 10 minutos la mitad de lo que le falta para llegar a la temperatura del salón.
  // Se arrastran los tres puntos siguientes de la curva.
  const CU = { x0: 46, y0: 200, w: 270, h: 150, tm: 30, ym: 90 };
  const cuX = t => CU.x0 + t / CU.tm * CU.w, cuY = T => CU.y0 - T / CU.ym * CU.h;
  const cuT = (p, t) => p.amb + (p.t0 - p.amb) * Math.pow(0.5, t / 10);
  XG.tacto('energia-curva-enfria', {
    guia: [['drag', 'Baja cada punto hasta la temperatura que tendrá el tinto a los 10, 20 y 30 minutos.', ARR]],
    pie: 'Arrastra los tres puntos de la curva.', alto: () => 234,
    ini: p => ({ a: p.t0, b: p.t0, c: p.t0 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [cuX(10 * (i + 1)), cuY(v[k])], de: (x, y) => (CU.y0 - y) / CU.h * CU.ym })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => Math.abs(v[k] - cuT(p, 10 * (i + 1))) < 1e-6),
    sol: p => ({ a: cuT(p, 10), b: cuT(p, 20), c: cuT(p, 30) }), texto: p => `${cuT(p, 10)}, ${cuT(p, 20)} y ${cuT(p, 30)} °C`,
    dib(v, K, p, f) {
      let s = K.t(186, 14, 'un tinto en su pocillo: cada 10 minutos pierde la', 's tm') + K.t(186, 28, 'mitad de lo que le falta para llegar al salón', 's tm');
      for (let t = 0; t <= 30; t += 10) s += K.l(cuX(t), CU.y0 - CU.h, cuX(t), CU.y0, t ? 'lr' : 'lm') + K.t(cuX(t), CU.y0 + 14, t, 's tm');
      for (let T = 0; T <= 90; T += 10) s += K.l(CU.x0, cuY(T), CU.x0 + CU.w, cuY(T), T ? 'lr' : 'lm') + (T % 20 ? '' : K.t(CU.x0 - 5, cuY(T) + 4, T, 's tm', 'end'));
      s += K.t(CU.x0 + CU.w, CU.y0 + 28, 'minutos', 's tm', 'end') + K.t(8, cuY(90) + 4, '°C', 's tm', 'start');
      s += K.l(CU.x0, cuY(p.amb), CU.x0 + CU.w, cuY(p.amb), 'lg d') + K.t(CU.x0 + 8, cuY(p.amb) + 14, `el salón: ${p.amb} °C`, 's tg', 'start');
      s += K.pl([[cuX(0), cuY(p.t0)], [cuX(10), cuY(v.a)], [cuX(20), cuY(v.b)], [cuX(30), cuY(v.c)]], 'la gr') + K.c(cuX(0), cuY(p.t0), 5, 'fA') + K.t(cuX(0) + 8, cuY(p.t0) - 8, `${p.t0} °C`, 's ta', 'start');
      ['a', 'b', 'c'].forEach((k, i) => { s += K.t(cuX(10 * (i + 1)) - 2, cuY(v[k]) - 18, `${r1(v[k])}°`, 's'); });
      if (f) {
        const pts = []; for (let t = 0; t <= 30; t += 1) pts.push([cuX(t), cuY(cuT(p, t))]);
        s += K.f(f, K.pl(pts, 'lo d') + [10, 20, 30].map((t, i) => K.c(cuX(t), cuY(cuT(p, t)), 4, Math.abs(v['abc'[i]] - cuT(p, t)) < 1e-6 ? 'fo' : 'fF')).join(''));
      }
      return s;
    },
    aviso: (v, p) => ([v.a, v.b, v.c].some(x => x < p.amb) ? 'Nada se enfría por debajo del salón: cuando llega a su temperatura, el calor deja de pasar.'
      : !(v.a < p.t0 && v.b < v.a && v.c < v.b) ? 'El tinto está más caliente que el salón: solo puede perder calor, así que cada punto va más abajo que el anterior.'
        : (p.t0 - v.a === v.a - v.b && v.a - v.b === v.b - v.c) ? 'No baja parejo: cuando la diferencia con el salón se achica, el calor pasa más despacio y la curva se aplana.'
          : 'En cada punto mide lo que le falta para llegar al salón, quítale la mitad de eso y marca ahí el siguiente.'),
    bien: (v, p) => { const d = p.t0 - p.amb; return `Le faltan ${d} °C: pierde ${d / 2} y queda en ${cuT(p, 10)}. Luego le faltan ${d / 2}: pierde ${d / 4} (${cuT(p, 20)}). Luego pierde ${d / 8} (${cuT(p, 30)}). Cada vez más despacio.`; },
    lee: (v, p) => { const d = p.t0 - p.amb; return `$${p.amb} + \\tfrac{${d}}{2},\\quad ${p.amb} + \\tfrac{${d}}{4},\\quad ${p.amb} + \\tfrac{${d}}{8}$`; },
  });

  // El paseo al río: se escoge la pared del recipiente del café y la del de la gaseosa, y el color por fuera del de la gaseosa.
  // Quedan media hora al sol: el café debe seguir caliente y la gaseosa fría. Un aislante frena el calor en los dos sentidos.
  const TE = { k: [0.082, 0.04, 0.0147], n: ['metal', 'vidrio', 'icopor'], col: ['negro', 'blanco'], xs: [90, 250] };
  const teCafe = (v, p, min) => p.aire + (p.cafe - p.aire) * Math.exp(-TE.k[lim(Math.round(v.c), 0, 2)] * min);
  const teGas = (v, p, min) => { const amb = p.aire + (Math.round(v.k) ? 0 : p.sol); return amb - (amb - p.gas) * Math.exp(-TE.k[lim(Math.round(v.g), 0, 2)] * min); };
  XG.ensayo('energia-termo', {
    guia: [['drag', 'Desliza las correderas: pared de cada recipiente y color. Toca ▶ y pasa media hora al sol.', ARR]],
    pie: 'Escoge las paredes y el color, y deja pasar el tiempo.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [90, 216],
    ini: () => ({ c: 0, g: 0, k: 0 }),
    asas: () => [{ k: 'c', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [40 + v.c * 50, 178], de: x => (x - 40) / 50 },
      { k: 'g', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [200 + v.g * 50, 178], de: x => (x - 200) / 50 },
      { k: 'k', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [225 + v.k * 50, 222], de: x => (x - 225) / 50 }],
    logra: (v, p) => teCafe(v, p, p.min) >= p.cafeMin && teGas(v, p, p.min) <= p.gasMax,
    resultado: (v, p) => `A los ${p.min} minutos el café quedó a ${Math.round(teCafe(v, p, p.min))} °C y la gaseosa a ${Math.round(teGas(v, p, p.min))} °C.`,
    sol: () => ({ c: 2, g: 2, k: 1 }), texto: () => 'icopor para los dos, y el de la gaseosa blanco por fuera',
    aviso: v => (v.c !== 2 ? 'El café pierde calor hacia el aire: necesita la pared que más frene ese paso, la que guarda aire quieto.'
      : v.g !== 2 ? 'Un aislante no calienta ni enfría: frena el calor en los dos sentidos. A la gaseosa el calor le quiere ENTRAR.'
        : 'Al sol también llega calor por radiación: lo oscuro la absorbe casi toda y lo claro la refleja.'),
    bien: () => 'El icopor frena el calor que sale del café y también el que quiere entrar a la gaseosa; el blanco refleja la radiación del sol.',
    dib(v, K, p, t, mem) {
      const min = p.min * t, T = mem.reloj || 0, grosor = [3, 6, 11];
      let s = K.t(90, 16, `meta: ${p.cafeMin} °C o más`, 's tm') + K.t(250, 16, `meta: ${p.gasMax} °C o menos`, 's tm');
      s += K.c(170, 46, 9, 'fG'); for (let i = 0; i < 8; i++) { const a = i * 45 + T * 20, [x1, y1] = K.at(170, 46, 12, a), [x2, y2] = K.at(170, 46, 17, a); s += K.l(x1, y1, x2, y2, 'lg'); }
      s += K.t(170, 78, `aire: ${p.aire} °C`, 's tm') + K.t(170, 94, `${Math.round(min)} min`, 's');
      [['c', teCafe(v, p, min), 'café', 'fF', v.c], ['g', teGas(v, p, min), 'gaseosa', 'fa', v.g]].forEach(([k, temp, n, cl, q], i) => {
        const x = TE.xs[i], w = grosor[lim(Math.round(q), 0, 2)], claro = k === 'g' && Math.round(v.k) === 1;
        const bien = k === 'c' ? temp >= p.cafeMin : temp <= p.gasMax;
        if (t >= 1) s += K.r(x - 40, 28, 80, 22, bien ? 'bien' : 'mal', 4);
        s += K.t(x, 44, `${n}: ${Math.round(temp)} °C`, 's');
        s += K.r(x - 20 - w, 60 - w / 2, 40 + 2 * w, 84 + w, k === 'g' ? (claro ? 'fc' : 'fk') : 'fz', 6) + K.r(x - 20, 62, 40, 80, 'fn', 3) + K.r(x - 20, 76, 40, 66, cl, 3);
        s += K.t(x, 164, `pared de ${TE.n[lim(Math.round(q), 0, 2)]}`, 's ta') + K.l(x - 50, 178, x + 50, 178, 'lm gr');
        for (let j = 0; j < 3; j++) s += K.l(x - 50 + j * 50, 174, x - 50 + j * 50, 182, 'lm');
        mem.rastros.forEach((r, j) => { s += K.t(i ? 322 : 18, 76 + j * 13, `${Math.round(i ? teGas(r.v, p, p.min) : teCafe(r.v, p, p.min))}°`, 's tm rastro', i ? 'end' : 'start'); });
      });
      s += K.t(250, 206, `por fuera: ${TE.col[lim(Math.round(v.k), 0, 1)]}`, 's ta') + K.l(225, 222, 275, 222, 'lm gr') + K.l(225, 218, 225, 226, 'lm') + K.l(275, 218, 275, 226, 'lm');
      return s;
    },
  });

  // El mechero: entrega los mismos julios cada minuto. Se escogen los minutos de agua y de arena para que las dos lleguen a la misma
  // temperatura. Cada grado del agua cuesta mucho más.
  const AA = { xs: [95, 245], x0: [30, 180], w: 130 };
  const aaSube = (p, s, min) => p.pot * min / (s[0] * s[1]);
  const aaMin = (p, s) => (p.meta - p.t0) * s[0] * s[1] / p.pot;
  XG.ensayo('energia-arena-agua', {
    guia: [['drag', 'Desliza los minutos de mechero de cada vaso y toca ▶: se calientan y el termómetro sube.', ARR]],
    pie: 'Escoge los minutos de mechero de cada vaso.', alto: () => 236, ms: 2800, vive: true,
    lanza: () => [170, 116],
    ini: () => ({ a: 0, s: 0 }),
    asas: p => ['a', 's'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AA.x0[i] + v[k] / p.max * AA.w, 200], de: x => (x - AA.x0[i]) / AA.w * p.max })),
    logra: (v, p) => Math.abs(p.t0 + aaSube(p, p.agua, v.a) - p.meta) < 1e-6 && Math.abs(p.t0 + aaSube(p, p.arena, v.s) - p.meta) < 1e-6,
    resultado: (v, p) => `El agua llegó a ${r1(p.t0 + aaSube(p, p.agua, v.a))} °C y la arena a ${r1(p.t0 + aaSube(p, p.arena, v.s))} °C.`,
    sol: p => ({ a: aaMin(p, p.agua), s: aaMin(p, p.arena) }), texto: p => `${aaMin(p, p.agua)} minutos el agua y ${aaMin(p, p.arena)} la arena`,
    aviso: v => (v.a === v.s ? 'El mismo calor no sube lo mismo a los dos: cada grado del agua cuesta mucho más que cada grado de la arena.'
      : 'Calcula cuántos julios pide cada vaso: masa × lo que cuesta un grado × los grados que debe subir. Después mira cuántos minutos de mechero son.'),
    bien: (v, p) => { const d = p.meta - p.t0, qa = p.agua[0] * p.agua[1] * d, qs = p.arena[0] * p.arena[1] * d; return `Agua: ${p.agua[0]} × ${mil(p.agua[1])} × ${d} = ${mil(qa)} J, ${qa / p.pot} min. Arena: ${p.arena[0]} × ${p.arena[1]} × ${d} = ${mil(qs)} J, ${qs / p.pot} min. Al agua cada grado le cuesta más.`; },
    lee: (v, p) => { const d = p.meta - p.t0; return `$\\tfrac{${p.agua[0] * p.agua[1] * d}}{${p.pot}} = ${aaMin(p, p.agua)},\\quad \\tfrac{${p.arena[0] * p.arena[1] * d}}{${p.pot}} = ${aaMin(p, p.arena)}$`; },
    dib(v, K, p, t, mem) {
      const tau = t * Math.max(v.a, v.s, 1), T = mem.reloj || 0;
      let s = '';
      [['a', p.agua, 'agua', 'fa'], ['s', p.arena, 'arena', 'fg']].forEach(([k, su, n, cl], i) => {
        const x = AA.xs[i], min = t > 0 ? Math.min(tau, v[k]) : 0, temp = p.t0 + aaSube(p, su, min), arde = t > 0 && t < 1 && tau < v[k];
        s += K.t(x, 14, `${su[0]} kg de ${n}`, 's') + K.t(x, 28, `${mil(su[1])} J por kg y grado`, 's tm');
        if (t >= 1) s += K.r(x - 32, 34, 64, 22, Math.abs(temp - p.meta) < 1e-6 ? 'bien' : 'mal', 4);
        s += K.t(x, 50, `${r1(temp)} °C`, 's') + K.r(x - 30, 62, 60, 62, 'fc', 4) + K.r(x - 26, 80, 52, 40, cl, 2) + K.l(x - 34, 126, x + 34, 126, 'lm');
        const ll = arde ? 14 + Math.sin(T * 11 + i) * 3 + Math.sin(t * 60) * 2 : 5 + Math.sin(T * 6 + i);
        s += K.r(x - 7, 148, 14, 18, 'fz', 3) + K.p([[x - 6, 148], [x, 148 - ll], [x + 6, 148]], 'fF');
        s += K.t(x, 184, `${r1(v[k])} min de mechero`, 's ta') + K.l(AA.x0[i], 200, AA.x0[i] + AA.w, 200, 'lm gr');
        for (let q = 0; q <= p.max; q += 5) s += K.l(AA.x0[i] + q / p.max * AA.w, 196, AA.x0[i] + q / p.max * AA.w, 204, 'lm') + (q % 10 ? '' : K.t(AA.x0[i] + q / p.max * AA.w, 220, q, 's tm'));
        mem.rastros.forEach(r => { s += K.c(AA.x0[i] + r.v[k] / p.max * AA.w, 208, 3, 'fM rastro'); });
      });
      return s + K.t(170, 148, `${mil(p.pot)} J`, 's tm') + K.t(170, 162, 'por minuto', 's tm') + K.t(170, 78, `meta: ${p.meta} °C`, 's tg');
    },
  });

  // La tina: dos llaves, una de agua caliente y otra de fría. Se escogen los litros de cada una para llenar la tina con el volumen
  // y la temperatura pedidos. Al lanzar, el agua cae y el termómetro marca la mezcla.
  const MZ = { xs: [86, 254], y0: 128, u: 8 };
  const mzT = (v, p) => (v.c + v.f > 0 ? (v.c * p.tc + v.f * p.tf) / (v.c + v.f) : 0);
  const mzSol = p => { const c = p.total * (p.meta - p.tf) / (p.tc - p.tf); return { c: r3(c), f: r3(p.total - c) }; };
  XG.ensayo('energia-mezcla-tina', {
    guia: [['drag', 'Sube el nivel de cada tanque hasta los litros que usarás y toca ▶: el agua cae y se mezcla.', ARR]],
    pie: 'Escoge los litros de agua caliente y de agua fría.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 200],
    ini: () => ({ c: 0, f: 0 }),
    asas: p => ['c', 'f'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MZ.xs[i], MZ.y0 - v[k] * MZ.u], de: (x, y) => (MZ.y0 - y) / MZ.u })),
    logra: (v, p) => v.c + v.f === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => (v.c + v.f > 0 ? `La tina quedó con ${r1(v.c + v.f)} L a ${r1(mzT(v, p))} °C.` : 'No abriste ninguna llave: la tina quedó vacía.'),
    sol: p => mzSol(p), texto: p => { const S = mzSol(p); return `${S.c} L de caliente y ${S.f} L de fría`; },
    aviso: (v, p) => (v.c === v.f && v.c > 0 ? 'Con partes iguales la mezcla queda en el punto medio de las dos temperaturas. Aquí debe quedar más cerca de una de ellas: hace falta más de esa.'
      : v.c + v.f !== p.total ? 'Son dos condiciones a la vez: entre las dos llaves deben completar los litros de la tina, y además la mezcla debe quedar en la temperatura pedida.'
        : 'Lo que cede la caliente es lo que gana la fría: litros de caliente × los grados que baja = litros de fría × los grados que sube.'),
    bien: (v, p) => { const S = mzSol(p); return `La caliente baja ${p.tc - p.meta} °C y la fría sube ${p.meta - p.tf} °C: ${S.c} × ${p.tc - p.meta} = ${S.f} × ${p.meta - p.tf}. Hace falta más fría porque cada litro suyo cambia menos.`; },
    lee: (v, p) => { const S = mzSol(p); return `$\\dfrac{${S.c} \\times ${p.tc} + ${S.f} \\times ${p.tf}}{${p.total}} = ${p.meta}\\ ^\\circ\\text{C}$`; },
    dib(v, K, p, t, mem) {
      const T = mem.reloj || 0, tot = v.c + v.f, cae = t > 0 ? t : 0;
      let s = '';
      [['c', 'caliente', p.tc, 'fF'], ['f', 'fría', p.tf, 'fa']].forEach(([k, n, temp, cl], i) => {
        const x = MZ.xs[i], q = v[k] * (1 - cae), y = MZ.y0 - q * MZ.u;
        s += K.t(x, 14, `${n}: ${temp} °C`, 's') + K.r(x - 16, MZ.y0 - p.max * MZ.u - 4, 32, p.max * MZ.u + 4, 'fc', 3) + K.r(x - 16, y, 32, MZ.y0 - y, cl, 2);
        for (let L = 0; L <= p.max; L += 2) s += K.l(x + (i ? -16 : 16), MZ.y0 - L * MZ.u, x + (i ? -22 : 22), MZ.y0 - L * MZ.u, 'lm') + (L % 4 ? '' : K.t(x + (i ? -26 : 26), MZ.y0 - L * MZ.u + 4, L, 's tm', i ? 'end' : 'start'));
        s += K.t(x + (i ? 22 : -22), MZ.y0 - v[k] * MZ.u + 4, `${r1(v[k])} L`, 's ta', i ? 'start' : 'end');
        s += K.pl([[x, MZ.y0], [x, 150], [i ? 228 : 112, 150], [i ? 228 : 112, 160]], 'lm');
        if (cae > 0 && cae < 1 && v[k] > 0) s += K.l(i ? 228 : 112, 160, i ? 228 : 112, 206, i ? 'la' : 'lf');
        mem.rastros.forEach(r => { s += K.c(x + (i ? 30 : -30), MZ.y0 - r.v[k] * MZ.u, 3, 'fM rastro'); });
      });
      for (let i = 0; i < 3 && t <= 0; i++) { const y = 26 - ((T * 9 + i * 5) % 12); s += K.c(MZ.xs[0] - 8 + i * 8, y + 4, 1.6, 'fn sn'); }
      const lleno = lim(tot * cae / (2 * p.max), 0, 1) * 44;
      s += K.r(106, 160, 128, 52, 'fc', 8) + K.r(110, 208 - lleno, 120, lleno, 'fa', 4);
      s += K.t(170, 142, `la tina: ${p.total} L a ${p.meta} °C`, 's tg');
      if (t >= 1) s += K.r(114, 172, 112, 24, tot === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(170, 189, tot > 0 ? `${r1(tot)} L a ${r1(mzT(v, p))} °C` : 'vacía', 's');
      return s;
    },
  });

  // Convección (va al gimnasio): dónde va la resistencia para calentar TODA el agua del tanque, y dónde el hielo para enfriar TODAS
  // las latas de la nevera de icopor. Al comprobar se ven las corrientes: lo caliente sube, lo frío baja.
  const CV = { y: q => 164 - q * 46, n: ['abajo', 'en el medio', 'arriba'] };
  XG.tacto('energia-conveccion', {
    guia: [['drag', 'Sube o baja la resistencia y la bolsa de hielo hasta el sitio donde hacen bien su trabajo.', ARR]],
    pie: 'Arrastra la resistencia y la bolsa de hielo.', alto: () => 232, ms: 1700,
    ini: () => ({ r: 1, h: 1 }),
    asas: () => [{ k: 'r', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [90, CV.y(v.r)], de: (x, y) => (164 - y) / 46 },
      { k: 'h', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [250, CV.y(v.h)], de: (x, y) => (164 - y) / 46 }],
    ok: v => v.r === 0 && v.h === 2,
    sol: () => ({ r: 0, h: 2 }), texto: () => 'la resistencia abajo y el hielo arriba',
    dib(v, K, p, f) {
      const yr = CV.y(v.r), yh = CV.y(v.h);
      let s = K.t(90, 16, 'calentar TODA el agua', 's') + K.t(250, 16, 'enfriar TODAS las latas', 's') + K.t(90, 32, 'resistencia eléctrica', 's tm') + K.t(250, 32, 'bolsa de hielo', 's tm');
      s += K.r(30, 44, 120, 142, 'fc', 6) + K.r(34, 54, 112, 128, 'fa', 3) + K.r(60, yr - 4, 60, 8, 'fF', 4);
      s += K.r(190, 44, 120, 142, 'fn', 8) + K.r(198, 52, 104, 126, 'fc', 3);
      [72, 118, 162].forEach(y => { s += K.r(204, y - 9, 12, 18, 'fg', 3) + K.r(284, y - 9, 12, 18, 'fg', 3); });
      s += K.r(222, yh - 10, 56, 20, 'fa', 6) + K.t(250, yh + 4, 'hielo', 's');
      if (f) {
        // Agua: sube desde la resistencia; lo que queda debajo no se mueve.
        const top = 60, L = (yr - 14 - top) * f;
        if (L > 6) s += K.ar(90, yr - 12, 90, yr - 12 - L, 'lf') + K.ar(44, yr - 12 - L, 44, yr - 12, 'la') + K.ar(136, yr - 12 - L, 136, yr - 12, 'la');
        const M = (170 - yh - 14) * f;
        if (M > 6) s += K.ar(250, yh + 14, 250, yh + 14 + M, 'la') + K.ar(220, yh + 14 + M, 220, yh + 14, 'lf') + K.ar(280, yh + 14 + M, 280, yh + 14, 'lf');
        s += K.f(f, K.t(90, 204, v.r < 0.5 ? 'la corriente recorre todo' : 'debajo sigue fría', `s ${v.r < 0.5 ? 'to' : 'tf'}`)
          + K.t(250, 204, v.h > 1.5 ? 'el aire frío baja a todas' : 'encima siguen tibias', `s ${v.h > 1.5 ? 'to' : 'tf'}`)
          + K.t(170, 222, 'lo caliente sube · lo frío baja', 's tm'));
      }
      return s;
    },
    aviso: v => (v.r !== 0 ? 'El agua que se calienta se vuelve más liviana y sube; no baja. Mira qué parte del tanque queda sin corriente.'
      : 'El aire que se enfría se vuelve más pesado y baja; no sube. Mira qué latas se quedan sin ese aire frío.'),
    bien: () => 'Lo caliente sube y lo frío baja: la resistencia va abajo y el hielo arriba, para que la corriente de convección lo recorra todo.',
  });

  // En movimiento (va al gimnasio): se pone el termómetro en la temperatura de equilibrio y, al soltarlo, los dos cuerpos se juntan
  // y el calor pasa del caliente al frío hasta igualarse.
  const EQ = { x: 296, y0: 184, u: 1.5 };
  const eqT = t => (t.a[0] * t.a[1] + t.b[0] * t.b[1]) / (t.a[0] + t.b[0]);
  XG.suelta('energia-suelta-equilibrio', {
    guia: [['drag', 'Sube la marca hasta la temperatura en que quedarán los dos y suéltala: el calor pasa.', ARR]],
    alto: 214, ms: 2200, pie: 'Sube la marca del termómetro y suéltala.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [EQ.x, EQ.y0 - x * EQ.u], de: (px, py) => (EQ.y0 - py) / EQ.u }),
    meta: t => eqT(t),
    dib(t, x, K, p, f) {
      const eq = eqT(t), wa = 42 + t.a[0] * 8, wb = 42 + t.b[0] * 8, sep = 30 * (1 - Math.min(1, f * 2.5)), g = Math.max(0, (f - 0.4) / 0.6);
      const ta = t.a[1] + (eq - t.a[1]) * g, tb = t.b[1] + (eq - t.b[1]) * g, xa = 125 - wa - sep, xb = 125 + sep;
      let s = K.t(125, 20, t.n, 's tm') + K.l(14, 160, 250, 160, 'lm');
      s += K.r(xa, 160 - wa, wa, wa, 'fF', 4) + K.t(xa + wa / 2, 160 - wa / 2 - 3, `${t.a[0]} kg`, 's') + K.t(xa + wa / 2, 160 - wa / 2 + 12, `${r1(ta)} °C`, 's');
      s += K.r(xb, 160 - wb, wb, wb, 'fa', 4) + K.t(xb + wb / 2, 160 - wb / 2 - 3, `${t.b[0]} kg`, 's') + K.t(xb + wb / 2, 160 - wb / 2 + 12, `${r1(tb)} °C`, 's');
      if (f > 0.4 && f < 1) s += K.ar(xa + wa - 16, 160 - Math.min(wa, wb) - 10, xb + 16, 160 - Math.min(wa, wb) - 10, 'lf') + K.t(125, 160 - Math.min(wa, wb) - 16, 'calor', 's tf');
      // El termómetro, con la marca que se arrastra.
      s += K.r(EQ.x - 6, EQ.y0 - 100 * EQ.u - 4, 12, 100 * EQ.u + 8, 'fc', 6) + K.r(EQ.x - 3, EQ.y0 - eq * g * EQ.u, 6, eq * g * EQ.u, 'fF', 2);
      for (let q = 0; q <= 100; q += 10) s += K.l(EQ.x - 12, EQ.y0 - q * EQ.u, EQ.x - 7, EQ.y0 - q * EQ.u, 'lm') + (q % 20 ? '' : K.t(EQ.x - 16, EQ.y0 - q * EQ.u + 4, q, 's tm', 'end'));
      s += K.t(EQ.x, 206, '°C', 's tm') + K.l(EQ.x - 10, EQ.y0 - x * EQ.u, EQ.x + 26, EQ.y0 - x * EQ.u, 'la gr') + K.t(EQ.x + 28, EQ.y0 - x * EQ.u - 6, x, 's ta', 'end');
      if (f >= 1) s += K.r(70, 176, 110, 24, x === eq ? 'bien' : 'mal', 4) + K.t(125, 193, `quedan a ${r1(eq)} °C`, 's');
      return s;
    },
    falla: (t, x) => (x > Math.max(t.a[1], t.b[1]) || x < Math.min(t.a[1], t.b[1]) ? `No pueden quedar a ${x} °C: el equilibrio siempre cae entre las dos temperaturas del comienzo.`
      : t.a[0] !== t.b[0] && Math.abs(x - (t.a[1] + t.b[1]) / 2) < 3 ? 'El punto medio solo sirve con cantidades iguales: aquí la que tiene más masa jala el equilibrio hacia su temperatura.'
        : `A ${x} °C no cuadra: lo que cede el caliente tiene que ser lo mismo que gana el frío.`),
    cuenta: t => t.cuenta,
  });

  return { peReal, baReal, lmFin, lmBuenas, veSol, tbV, ruV, cuT, teCafe, teGas, aaMin, mzSol, eqT };
})();
;
//#archivo js/games/cn-celula.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-celula» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CELULA = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const azar = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tri = u => Math.abs((((u % 2) + 2) % 2) - 1);   // va y vuelve entre 0 y 1
  const ARR = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const ABC = ['a', 'b', 'c'];
  const hAsa = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const vAsa = (k, x, y0, h, min, max, paso) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const riel = (K, x0, w, y, n) => { let s = K.l(x0, y, x0 + w, y, 'lm gr'); for (let i = 0; i <= n; i++) s += K.l(x0 + i / n * w, y - 4, x0 + i / n * w, y + 4, 'lm'); return s; };
  const velo = (K, o, s) => `<g opacity="${K.n(cl(o, 0, 1))}">${s}</g>`;
  const ficha = (x, y, s) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="13"/><text x="${r2(x)}" y="${r2(y + 4)}" style="text-anchor:middle;font-size:${String(s).length > 3 ? 9 : 12}px">${s}</text></g>`;
  const sello = (K, x, y, s, bien) => K.c(x, y, 13, bien ? 'bien' : 'mal') + K.t(x, y + 4, s, 's');
  const elipse = (K, x, y, rx, ry, cls, extra = '') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${K.n(Math.max(0, rx))}" ry="${K.n(Math.max(0, ry))}"${extra}/>`;
  const aro = (K, x, y, r, cls) => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}" fill="none"/>`;
  const signo = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
  const sal = (K, n, x, y, w, h, semilla = 0) => { let s = ''; for (let j = 0; j < n; j++) s += K.c(x + azar(j * 3 + semilla) * w, y + azar(j * 7 + semilla + 50) * h, 1.8, 'fk'); return s; };

  // Glóbulo rojo: disco con su hoyuelo. e = −1 arrugado, 0 normal, 1 hinchado, 1.6 o más reventado.
  const globulo = (K, x, y, r, e) => {
    if (e >= 1.6) {
      let s = K.arc(K.n(x), K.n(y), K.n(r * 1.35), 25, 150, 'lf d') + K.arc(K.n(x), K.n(y), K.n(r * 1.35), 205, 330, 'lf d');
      for (let j = 0; j < 8; j++) s += K.c(x + (azar(j + 3) - 0.5) * r * 3.2, y + (azar(j + 19) - 0.5) * r * 2.3, 2.3, 'fF sn');
      return s;
    }
    const R = r * (e < 0 ? lerp(1, 0.74, -e) : lerp(1, 1.32, Math.min(1, e)));
    if (e < -0.05) {
      const pts = [];
      for (let j = 0; j < 20; j++) { const a = j / 20 * 6.2832, q = R * (j % 2 ? lerp(1, 0.72, -e) : lerp(1, 1.14, -e)); pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.9]); }
      return K.p(pts, 'ff') + elipse(K, x, y, R * 0.34, R * 0.26, 'ff');
    }
    return elipse(K, x, y, R, R * 0.9, 'ff') + (e < 0.7 ? elipse(K, x - R * 0.06, y - R * 0.04, R * 0.46 * (1 - e * 0.6), R * 0.36 * (1 - e * 0.6), 'ff') : '')
      + `<path class="xl lf" fill="none" opacity=".6" d="M${K.n(x - R * 0.72)} ${K.n(y - R * 0.3)} A${K.n(R)} ${K.n(R * 0.9)} 0 0 1 ${K.n(x - R * 0.2)} ${K.n(y - R * 0.76)}"/>`;
  };
  // Célula vegetal: pared rígida, membrana por dentro, vacuola, cloroplastos y núcleo. Con e < 0 la membrana se despega de la pared.
  const vegetal = (K, x, y, e) => {
    const roto = e >= 1.6, k = e < 0 ? lerp(0.88, 0.6, -e) : lerp(0.88, 0.98, Math.min(1, e));
    let s = roto ? K.pl([[x - 20, y - 36], [x - 48, y - 36], [x - 48, y + 36], [x + 48, y + 36], [x + 48, y - 10]], 'lo gr d') : K.r(x - 48, y - 36, 96, 72, 'fo', 9);
    s += K.r(x - 48 * k, y - 36 * k, 96 * k, 72 * k, 'su', 12) + K.r(x - 30 * k, y - 20 * k, 46 * k, 40 * k, 'ag', 10);
    for (let j = 0; j < 6; j++) s += elipse(K, x + (-38 + (j * 31) % 76) * k, y + (-28 + (j * 23) % 56) * k, 6, 3.4, 'fo');
    return s + K.c(x + 30 * k, y + 16 * k, 8 * k, 'fa');
  };

  // ══ icf-cn-celula-1 · Célula y transporte ══

  // La membrana escoge: lo pequeño y sin carga cruza la capa de grasa, lo cargado necesita una puerta y lo enorme no pasa.
  const MP = { X: k => 34 + k * 78, Y: [34, 60, 86], top: 110, bot: 146 };
  const MPN = ['', 'cruza sola', 'por una puerta', 'no pasa'];
  XG.tacto('celula-membrana-puertas', {
    guia: ARR('Lleva cada sustancia sobre el camino de la membrana que le toca.'),
    pie: 'Arrastra cada sustancia hasta su camino.', alto: () => 212,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.sus.map((q, i) => ({ k: ABC[i], min: 0, max: 3, paso: 1, teclaH: true, en: v => [MP.X(v[ABC[i]]), MP.Y[i]], de: x => (x - 34) / 78, cara: (x, y) => ficha(x, y, q[0]) })),
    ok: (v, p) => p.sus.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.sus.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.sus.map(q => `${q[0]}: ${MPN[q[1]]}`).join('; '),
    dib(v, K, p, f) {
      let s = K.t(334, 16, 'afuera', 's tm', 'end') + K.t(334, 204, 'dentro de la célula', 's tm', 'end');
      for (let x = 14; x <= 326; x += 12) {
        if (Math.abs(x - MP.X(2)) < 22) continue;
        s += K.l(x, MP.top + 9, x, MP.top + 17, 'lg') + K.c(x, MP.top + 5, 4.5, 'fg') + K.l(x, MP.bot - 9, x, MP.bot - 17, 'lg') + K.c(x, MP.bot - 5, 4.5, 'fg');
      }
      s += K.r(MP.X(2) - 18, MP.top - 4, 12, 44, 'fa', 5) + K.r(MP.X(2) + 6, MP.top - 4, 12, 44, 'fa', 5);
      [1, 2, 3].forEach(k => { s += K.l(MP.X(k), 22, MP.X(k), MP.top - 8, 'ls d') + K.t(MP.X(k), 166, MPN[k], 's'); });
      p.sus.forEach((q, i) => {
        const k = cl(Math.round(v[ABC[i]]), 0, 3);
        if (f <= 0) return;
        const X = MP.X(q[1]) + (i - 1) * 3, y = q[1] === 3 ? MP.Y[i] + (MP.top - 12 - MP.Y[i]) * tri(f * 2) : lerp(MP.Y[i], 186, f);
        s += K.f(f, sello(K, MP.X(k), MP.Y[i], q[0], k === q[1])) + K.c(X, y, 5, 'fA');
      });
      return s;
    },
    aviso(v, p) {
      const q = p.sus.find((u, i) => v[ABC[i]] !== u[1]) || p.sus[0];
      return q[1] === 1 ? `${q[2]} es pequeño y no tiene carga: piensa qué necesita algo así para atravesar la capa de grasa.`
        : q[1] === 2 ? `${q[2]} es pequeño, pero tiene carga, y la capa de grasa rechaza lo cargado: piensa por dónde puede pasar.`
          : `${q[2]} es enorme al lado de un canal: piensa si cabe por alguno de los caminos.`;
    },
    bien: () => 'La membrana es selectiva: lo pequeño y sin carga cruza solo, lo cargado usa una puerta de proteína y lo muy grande no pasa.',
  });

  // Difusión entre dos cámaras de distinto tamaño: se iguala la concentración, no la cantidad.
  const dcSol = p => (p.izq + p.der) * p.vi / (p.vi + p.vd);
  XG.tacto('celula-difusion-camaras', {
    guia: ARR('Desliza la ficha: las partículas pasan de una cámara a la otra.'),
    pie: 'Escoge cuántas partículas quedan a la izquierda.', alto: () => 226, vive: true,
    ini: p => ({ n: p.izq }),
    asas: p => [hAsa('n', 40, 260, 196, 0, p.izq + p.der, 1)],
    ok: (v, p) => v.n === dcSol(p),
    sol: p => ({ n: dcSol(p) }),
    texto: p => `${dcSol(p)} a la izquierda y ${p.izq + p.der - dcSol(p)} a la derecha`,
    vivo: (v, p) => `izquierda: ${Math.round(v.n)} · derecha: ${p.izq + p.der - Math.round(v.n)}`,
    dib(v, K, p, f, mem) {
      const T = p.izq + p.der, n = cl(Math.round(v.n), 0, T), rel = mem.reloj || 0, xm = 30 + 280 * p.vi / (p.vi + p.vd), bien = n === dcSol(p);
      let s = K.r(30, 34, xm - 30, 120, f > 0 ? (bien ? 'bien' : 'mal') : 'ag', 4) + K.r(xm, 34, 310 - xm, 120, f > 0 ? (bien ? 'bien' : 'mal') : 'ag', 4) + K.l(xm, 34, xm, 154, 'la d');
      s += K.t((30 + xm) / 2, 24, '1 parte', 's tm') + K.t((xm + 310) / 2, 24, `${p.vd / p.vi} partes de agua`, 's tm');
      for (let j = 0; j < T; j++) {
        const izq = j < n, x0 = izq ? 36 : xm + 6, w = (izq ? xm - 30 : 310 - xm) - 12, a = azar(j * 3 + 1), b = azar(j * 5 + 2);
        s += K.c(x0 + w * tri(a * 2 + rel * (0.15 + a * 0.2)), 42 + 104 * tri(b * 2 + rel * (0.12 + b * 0.2)), 4, 'fA sn');
      }
      s += K.f(f, K.t((30 + xm) / 2, 172, `${r1(n / p.vi)} por parte`, bien ? 's to' : 's tf') + K.t((xm + 310) / 2, 172, `${r1((T - n) / p.vd)} por parte`, bien ? 's to' : 's tf'));
      return s + riel(K, 40, 260, 196, T) + K.t(170, 221, `quedan a la izquierda: ${n}`, 's ta');
    },
    aviso: (v, p) => (v.n * 2 === p.izq + p.der ? 'Repartir por mitades iguala la cantidad, no la concentración: en la cámara pequeña quedarían mucho más apretadas y seguirían saliendo.'
      : v.n > dcSol(p) ? 'A la izquierda siguen más apretadas que a la derecha: todavía pasarían más partículas hacia la derecha.'
        : 'Así quedarían más apretadas a la derecha que a la izquierda: se devolverían hasta emparejar.'),
    bien: p0 => 'La difusión se detiene cuando hay la misma cantidad en cada parte de agua, no cuando hay el mismo número a cada lado. Siguen cruzando, pero tantas de ida como de vuelta.',
  });

  // Tubo en U con membrana que solo deja pasar el agua: el nivel sube del lado más salado hasta emparejar la concentración.
  const toY = V => 166 - (V - 40) * 0.9, toSol = p => 2 * p.vol * p.a / (p.a + p.b);
  XG.tacto('celula-tubo-osmosis', {
    guia: ARR('Sube o baja el nivel del brazo izquierdo: lo que gana un lado lo pierde el otro.'),
    pie: 'Arrastra el nivel del agua del brazo izquierdo.', alto: () => 222,
    ini: p => ({ L: p.vol }),
    asas: () => [{ k: 'L', min: 40, max: 160, paso: 10, cara: XG.asa.v, en: v => [110, toY(v.L)], de: (x, y) => 40 + (166 - y) / 0.9 }],
    ok: (v, p) => v.L === toSol(p),
    sol: p => ({ L: toSol(p) }),
    texto: p => `${toSol(p)} mL a la izquierda y ${2 * p.vol - toSol(p)} mL a la derecha`,
    vivo: (v, p) => `izquierda: ${r1(v.L)} mL · derecha: ${r1(2 * p.vol - v.L)} mL`,
    dib(v, K, p, f) {
      const L = cl(v.L, 40, 160), R = 2 * p.vol - L, yl = toY(L), yr = toY(R), bien = Math.abs(L - toSol(p)) < 1e-6;
      let s = K.r(82, yl, 56, 196 - yl, 'ag', 0) + K.r(202, yr, 56, 196 - yr, 'ag', 0) + K.r(138, 170, 64, 26, 'ag', 0);
      s += sal(K, p.a * 3, 86, yl + 6, 48, 186 - yl, 1) + sal(K, p.b * 3, 206, yr + 6, 48, 186 - yr, 9);
      s += K.pl([[82, 40], [82, 196], [258, 196], [258, 40]], 'la') + K.pl([[138, 40], [138, 170], [202, 170], [202, 40]], 'la') + K.l(170, 170, 170, 196, 'lf d');
      [40, 80, 120, 160].forEach(V => { s += K.l(76, toY(V), 82, toY(V), 'lm') + K.t(72, toY(V) + 4, V, 's tm', 'end') + K.l(258, toY(V), 264, toY(V), 'lm') + K.t(268, toY(V) + 4, V, 's tm', 'start'); });
      s += K.t(110, 32, `${p.a} g de sal`, 's') + K.t(230, 32, `${p.b} g de sal`, 's') + K.t(170, 214, 'membrana: solo deja pasar el agua', 's tm');
      return s + K.f(f, K.t(100, 16, `${r1(p.a / L * 100)} g por 100 mL`, bien ? 's to' : 's tf') + K.t(240, 16, `${r1(p.b / R * 100)} g por 100 mL`, bien ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.L < p.vol ? 'El agua no se va hacia el lado con menos sal: allá hay menos sustancia disuelta. Mira cuál brazo está más concentrado.'
      : v.L > toSol(p) ? 'Con tanta agua, el brazo izquierdo quedaría menos concentrado que el derecho y el agua se devolvería.'
        : 'El brazo izquierdo todavía queda más concentrado que el derecho: seguiría entrando agua. Compara la sal con el agua de cada lado.'),
    bien: (v, p) => `El agua pasa al lado más salado hasta emparejar: ${p.a} g en ${toSol(p)} mL y ${p.b} g en ${2 * p.vol - toSol(p)} mL dan la misma concentración.`,
    lee: (v, p) => `$\\dfrac{${p.a}}{${r1(v.L)}}$ frente a $\\dfrac{${p.b}}{${r1(2 * p.vol - v.L)}}$ gramos por mL`,
  });

  // El suero: la sal que deja el agua de afuera igual de concentrada que el interior del glóbulo rojo.
  const sgC = (v, p) => v.g / p.vol * 100;
  const sgE = (v, p) => { const c = sgC(v, p), d = c - p.dentro; return Math.abs(d) < 1e-6 ? 0 : d > 0 ? -cl(d / p.dentro, 0.4, 1) : c < p.dentro * 0.45 ? 2 : cl(-d / p.dentro * 1.6, 0.4, 1); };
  XG.ensayo('celula-suero-globulo', {
    guia: ARR('Arrastra los gramos de sal del suero y toca ▶: el glóbulo muestra qué le pasa.'),
    pie: 'Escoge la sal del suero y échale los glóbulos.', alto: () => 232, ms: 2400, vive: true,
    lanza: () => [306, 208],
    ini: () => ({ g: 0 }),
    asas: p => [hAsa('g', 40, 216, 208, 0, p.max, 0.25)],
    logra: (v, p) => Math.abs(sgC(v, p) - p.dentro) < 1e-6,
    resultado: (v, p) => { const e = sgE(v, p); return e === 0 ? 'Igual concentración adentro y afuera: entra tanta agua como sale y el glóbulo no cambia.' : e < 0 ? `Con ${r2(v.g)} g hay más sal afuera que adentro: sale agua y el glóbulo se arruga.` : `Con ${r2(v.g)} g hay menos sal afuera que adentro: entra agua y el glóbulo ${e >= 1.6 ? 'revienta' : 'se hincha'}.`; },
    sol: p => ({ g: p.dentro * p.vol / 100 }), texto: p => `${p.dentro * p.vol / 100} g de sal`,
    aviso: p0 => 'Lo que debe coincidir es la proporción de sal en el agua, no los gramos: el suero tiene más de 100 mL, así que necesita más sal que la que cabe en 100 mL de sangre.',
    bien: (v, p) => `${p.dentro} g por cada 100 mL son ${p.dentro} × ${p.vol / 100} = ${r2(p.dentro * p.vol / 100)} g en ${p.vol} mL: con la misma concentración adentro y afuera, el glóbulo ni se hincha ni se arruga.`,
    lee: (v, p) => `$${r2(v.g)} \\div ${p.vol} \\times 100 = ${r2(sgC(v, p))}$ g por cada 100 mL`,
    dib(v, K, p, t, mem) {
      const g = cl(v.g, 0, p.max), e = sgE({ g }, p) * t, rel = mem.reloj || 0;
      let s = K.r(28, 52, 96, 112, 'fc', 6) + K.r(29, 70, 94, 93, 'ag', 5) + sal(K, Math.round(g * 8), 34, 76, 84, 82, 4);
      s += K.t(76, 42, `${p.vol} mL de agua`, 's tm') + K.t(76, 182, `sal: ${r2(g)} g`, 's ta');
      s += K.c(232, 104, 66, 'fc') + K.t(232, 28, 'glóbulos rojos en ese suero', 's tm');
      [[208, 88], [258, 98], [228, 136]].forEach(([x, y], j) => { s += globulo(K, x, y + Math.sin(rel * 1.3 + j * 2) * 2, 17, e); });
      if (t >= 1) s += K.t(232, 186, e === 0 ? 'no cambian' : e < 0 ? 'se arrugan' : e >= 1.6 ? 'revientan' : 'se hinchan', e === 0 ? 's to' : 's tf');
      s += riel(K, 40, 216, 208, p.max * 2);
      for (let n = 0; n <= p.max; n++) s += K.t(40 + n / p.max * 216, 227, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.g / p.max * 216, 208, 4, 'fM rastro'); });
      return s;
    },
  });

  // La bomba: subir la concentración de adentro, donde ya hay más, solo se logra gastando ATP; un canal abierto deja escapar.
  const byFin = (v, p) => Math.max(p.fuera, p.dentro + p.porAtp * Math.round(v.atp) - p.fuga * Math.round(v.can));
  XG.ensayo('celula-bomba-yodo', {
    guia: ARR('Escoge cuántos ATP gasta la bomba y cuántos canales quedan abiertos, y toca ▶.'),
    pie: 'Ajusta la bomba y los canales, y pon a correr.', alto: () => 238, ms: 2400,
    lanza: () => [306, 212],
    ini: p => ({ atp: 0, can: p.abiertos }),
    asas: p => [hAsa('atp', 40, 200, 212, 0, p.maxAtp, 1), vAsa('can', 22, 150, 66, 0, 3, 1)],
    logra: (v, p) => v.can === 0 && byFin(v, p) === p.meta,
    resultado: (v, p) => `Adentro quedó en ${byFin(v, p)}: la bomba metió ${p.porAtp * v.atp}${v.can ? ` y por ${v.can === 1 ? 'el canal abierto' : `los ${v.can} canales abiertos`} se devolvieron ${Math.min(p.fuga * v.can, p.dentro + p.porAtp * v.atp - p.fuera)}` : ''}.`,
    sol: p => ({ atp: (p.meta - p.dentro) / p.porAtp, can: 0 }), texto: p => `${(p.meta - p.dentro) / p.porAtp} ATP y los canales cerrados`,
    aviso: p0 => 'Por un canal abierto el yodo va a favor: sale, porque adentro hay más. Subir todavía más la concentración de adentro es ir en contra, y eso solo lo hace la bomba, gastando ATP.',
    bien: (v, p) => `Faltaban ${p.meta} − ${p.dentro} = ${p.meta - p.dentro} y cada ATP mete ${p.porAtp}: ${(p.meta - p.dentro) / p.porAtp} ATP, con los canales cerrados para que nada se devuelva. Ir de menos a más cuesta energía.`,
    lee: (v, p) => `$${p.dentro} + ${p.porAtp} \\times ${v.atp} - ${p.fuga} \\times ${v.can} = ${p.dentro + p.porAtp * v.atp - p.fuga * v.can}$`,
    dib(v, K, p, t, mem) {
      const atp = cl(Math.round(v.atp), 0, p.maxAtp), can = cl(Math.round(v.can), 0, 3), n = Math.round(lerp(p.dentro, byFin({ atp, can }, p), t));
      let s = K.r(40, 30, 88, 140, 'ag', 4) + K.t(84, 22, 'agua de mar', 's tm') + K.r(128, 30, 196, 140, 'su', 14) + K.t(226, 22, 'célula del alga', 's tm');
      for (let j = 0; j < p.fuera * 2; j++) s += K.c(52 + azar(j + 5) * 62, 44 + azar(j + 31) * 112, 3.5, 'fA sn');
      for (let j = 0; j < n * 2; j++) s += K.c(152 + (j % 8) * 21 + azar(j) * 6, 48 + Math.floor(j / 8) * 19 + azar(j + 70) * 5, 3.5, 'fA sn');
      s += K.c(128, 54, 13, 'fg') + K.t(128, 58, 'ATP', 's');
      [96, 122, 148].forEach((y, j) => { s += j < can ? K.r(121, y - 7, 14, 14, 'fop', 0) + K.l(121, y - 7, 135, y - 7, 'la') + K.l(121, y + 7, 135, y + 7, 'la') : K.r(123, y - 7, 10, 14, 'fz', 2); });
      if (t > 0 && t < 1) {
        if (atp > 0) for (let j = 0; j < 3; j++) s += K.c(lerp(96, 160, (t * 3 + j / 3) % 1), 54, 3.5, 'fA sn');
        [96, 122, 148].forEach((y, j) => { if (j < can) s += K.c(lerp(160, 96, (t * 3 + j / 3) % 1), y, 3.5, 'fA sn'); });
      }
      s += K.t(84, 186, `afuera: ${p.fuera} por gota`, 's tm') + K.t(226, 186, `adentro: ${n} por gota`, 's ta');
      s += K.l(22, 150, 22, 84, 'lm') + [0, 1, 2, 3].map(j => K.l(18, 150 - j * 22, 26, 150 - j * 22, 'lm')).join('') + K.t(24, 72, 'canales', 's tm') + K.t(22, 174, can, 's ta');
      s += riel(K, 40, 200, 212, p.maxAtp) + K.t(40, 233, `ATP que gasta la bomba: ${atp}`, 's ta', 'start');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.atp / p.maxAtp * 200, 212, 4, 'fM rastro'); });
      return s;
    },
  });

  // Tres vasos con distinta sal: en cada uno, el agua entra a la tajada, sale de ella o entra tanta como sale.
  const PV = { X: [62, 170, 278] }, pvDir = (p, i) => Math.sign(r2(p.dentro - p.vasos[i]));
  XG.tacto('celula-pepino-vasos', {
    guia: ARR('Corre la ficha de cada vaso hacia «entra» o «sale»; en el centro, entra tanta como sale.'),
    pie: 'Decide hacia dónde va el agua en cada vaso.', alto: () => 226,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.vasos.map((c, i) => ({ k: ABC[i], min: -1, max: 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PV.X[i] + v[ABC[i]] * 28, 194], de: x => (x - PV.X[i]) / 28 })),
    ok: (v, p) => p.vasos.every((c, i) => v[ABC[i]] === pvDir(p, i)),
    sol: p => Object.fromEntries(p.vasos.map((c, i) => [ABC[i], pvDir(p, i)])),
    texto: p => p.vasos.map((c, i) => `${c} %: ${['sale', 'entra tanta como sale', 'entra'][pvDir(p, i) + 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.vasos.forEach((c, i) => {
        const X = PV.X[i], k = cl(Math.round(v[ABC[i]]), -1, 1), d = pvDir(p, i), r = 19 * (1 + 0.22 * d * f);
        s += K.t(X, 22, `${c} % de sal`, 's') + K.r(X - 42, 32, 84, 132, f > 0 ? (k === d ? 'bien' : 'mal') : 'fc', 6) + K.r(X - 41, 46, 82, 117, 'ag', 5) + sal(K, Math.round(c * 7), X - 36, 52, 72, 104, i * 11);
        s += K.c(X, 104, r, 'fo') + K.c(X, 104, r * 0.62, 'su');
        for (let j = 0; j < 6; j++) s += elipse(K, X + Math.cos(j * 1.047) * r * 0.36, 104 + Math.sin(j * 1.047) * r * 0.36, 2.6, 1.5, 'fg');
        if (k === 1) s += K.ar(X - 39, 104, X - 23, 104, 'la') + K.ar(X + 39, 104, X + 23, 104, 'la');
        if (k === -1) s += K.ar(X - 23, 104, X - 39, 104, 'la') + K.ar(X + 23, 104, X + 39, 104, 'la');
        s += K.l(X - 28, 194, X + 28, 194, 'lm gr') + K.t(X - 28, 218, 'sale', 's tm') + K.t(X + 28, 218, 'entra', 's tm');
        s += K.f(f, K.t(X, 178, `masa: ${signo(p.cambio[i])} %`, k === d ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, p.vasos.findIndex((c, j) => v[ABC[j]] !== pvDir(p, j))), c = p.vasos[i], d = pvDir(p, i);
      return d === 0 ? `En el vaso de ${c} % la concentración es la misma adentro y afuera: el agua sigue cruzando, pero ningún lado gana.`
        : `En el vaso de ${c} % hay ${d < 0 ? 'más' : 'menos'} sal afuera que dentro del pepino (${p.dentro} %): el agua va hacia donde hay más sal disuelta.`;
    },
    bien: p0 => 'El agua va hacia donde hay más sal disuelta: sale en el vaso más salado, entra en el menos salado y, con igual concentración, entra tanta como sale.',
  });

  // En movimiento: la misma gota de agua hace cosas distintas según la sal de afuera y según la célula tenga pared o no.
  const GP = { X: k => 80 + (k + 1) * 66, N: ['se arruga', 'queda igual', 'se hincha', 'revienta'] };
  const gpMeta = t => (t.fuera > t.dentro ? -1 : t.cel === 'vegetal' ? 1 : 2);
  XG.suelta('celula-gota-pared', {
    guia: ARR('Arrastra la ficha hasta lo que le pasará a la célula y suéltala: el agua empieza a cruzar.'),
    alto: 226, ms: 2200, pie: 'Arrastra la ficha y suéltala.',
    asa: () => ({ min: -1, max: 2, paso: 1, ini: 0, cara: XG.asa.h, en: x => [GP.X(x), 194], de: px => (px - 80) / 66 - 1 }),
    meta: t => gpMeta(t),
    dib(t, x, K, p, f) {
      const m = gpMeta(t), e = f > 0 ? m * f : x;
      let s = K.t(170, 14, t.medio, 's tm') + K.r(70, 22, 200, 142, 'fc', 8) + K.r(71, 36, 198, 127, 'ag', 7) + sal(K, Math.round(t.fuera * 8), 78, 42, 184, 114, 3);
      s += t.cel === 'vegetal' ? vegetal(K, 170, 98, e) : globulo(K, 170, 98, 30, e);
      s += K.l(80, 194, 278, 194, 'lm gr');
      GP.N.forEach((n, j) => { s += K.l(GP.X(j - 1), 190, GP.X(j - 1), 198, 'lm') + K.t(GP.X(j - 1), 218, n, f >= 1 && j - 1 === m ? 's to' : 's tm'); });
      if (f > 0) s += K.c(GP.X(x), 194, 6, x === m ? 'fo' : 'ff');
      return s;
    },
    falla: (t, x) => { const m = gpMeta(t); return m === 2 && x === 1 ? 'El glóbulo rojo no tiene pared que lo frene: el agua sigue entrando hasta que la membrana no aguanta más.' : t.cel === 'vegetal' && x === 2 ? 'La pared rígida de la célula vegetal resiste la presión: se llena y se pone tiesa, pero no se rompe.' : m === -1 && x > 0 ? 'Afuera hay más sal que adentro: el agua no entra a la célula, sale de ella.' : m > 0 && x < 0 ? 'Afuera no hay sal y adentro sí: el agua va hacia adentro, no hacia afuera.' : 'Compara dónde hay más sal disuelta, adentro o afuera, y recuerda si esa célula tiene pared.'; },
    cuenta: t => `${t.nom}: ${['sale agua y se arruga', '', 'entra agua, se hincha y la pared aguanta', 'entra agua hasta que revienta'][gpMeta(t) + 1]}`,
  });

  // ══ icf-cn-celula-2 · Sistemas del cuerpo y homeostasis ══

  // La dosis de insulina: las células solo toman la glucosa si hay insulina; de más, la glucosa cae demasiado.
  const idFin = (v, p) => p.g0 - p.baja * v.u, idY = g => 176 - (cl(g, 20, 280) - 40) / 240 * 140;
  XG.ensayo('celula-insulina-dosis', {
    guia: ARR('Arrastra las unidades de insulina y toca ▶: la curva muestra cómo queda la glucosa.'),
    pie: 'Escoge la dosis y aplícala.', alto: () => 240, ms: 2400,
    lanza: () => [306, 214],
    ini: () => ({ u: 0 }),
    asas: p => [hAsa('u', 40, 192, 214, 0, p.max, 1)],
    logra: (v, p) => idFin(v, p) >= p.lo && idFin(v, p) <= p.hi,
    resultado: (v, p) => { const g = idFin(v, p); return `Con ${v.u} ${v.u === 1 ? 'unidad' : 'unidades'} la glucosa queda en ${g} mg/dL: ${g > p.hi ? 'sigue alta, a las células les falta insulina para tomarla' : g < p.lo ? 'bajó demasiado, es una hipoglucemia' : 'dentro de la franja sana'}.`; },
    sol: p => ({ u: Math.ceil((p.g0 - p.hi) / p.baja) }), texto: p => `${Math.ceil((p.g0 - p.hi) / p.baja)} unidades`,
    aviso: p0 => 'La insulina es la llave para que las células tomen glucosa: con poca, el azúcar se queda en la sangre; con demasiada, las células toman de más y la glucosa cae por debajo de lo sano.',
    bien: (v, p) => `Hay que bajar de ${p.g0} hasta la franja de ${p.lo} a ${p.hi}: ${v.u} unidades bajan ${p.baja * v.u} y la dejan en ${idFin(v, p)} mg/dL. Sin insulina, la glucosa no entra a las células.`,
    lee: (v, p) => `$${p.g0} - ${p.baja} \\times ${v.u} = ${idFin(v, p)}$ mg/dL`,
    dib(v, K, p, t, mem) {
      const u = cl(Math.round(v.u), 0, p.max), fin = idFin({ u }, p);
      let s = K.t(51, 46, 'insulina', 's tm') + K.r(40, 54, 22, 104, 'fc', 6) + K.r(48, 158, 6, 14, 'fz', 1);
      for (let j = 0; j < u; j++) s += K.r(43, 144 - j * 11, 16, 9, 'fA', 2);
      s += K.t(51, 190, `${u} u`, 's ta');
      s += K.r(150, idY(p.hi), 170, idY(p.lo) - idY(p.hi), 'su', 0) + K.l(150, 176, 320, 176, 'lm') + K.l(150, 176, 150, 30, 'lm') + K.t(150, 22, 'glucosa (mg/dL)', 's tm', 'start');
      [p.g0, p.hi, p.lo].forEach(g => { s += K.t(144, idY(g) + 4, g, 's tm', 'end') + K.l(146, idY(g), 150, idY(g), 'lm'); });
      s += K.l(150, idY(70), 320, idY(70), 'lf d') + K.t(318, idY(70) + 14, 'hipoglucemia', 's tf', 'end') + K.t(235, 190, 'horas después de la dosis', 's tm');
      const pts = [];
      for (let j = 0; j <= 20; j++) { const q = j / 20 * t; pts.push([150 + q * 170, idY(lerp(p.g0, fin, 1 - (1 - q) * (1 - q)))]); }
      s += (t > 0 ? K.pl(pts, 'la gr') : '') + K.c(pts[pts.length - 1][0], pts[pts.length - 1][1], 5, 'fA');
      mem.rastros.forEach(q => { s += K.c(326, idY(idFin(q.v, p)), 3.5, 'fM rastro') + K.c(40 + q.v.u / p.max * 192, 214, 4, 'fM rastro'); });
      s += riel(K, 40, 192, 214, p.max);
      for (let n = 0; n <= p.max; n += 2) s += K.t(40 + n / p.max * 192, 234, n, 's tm');
      return s;
    },
  });

  // Tres pacientes y cuatro órganos: del dato de la sangre que se sale de lo normal al órgano que está fallando.
  const FO = { X: k => 24 + k * 66, Y: [122, 160, 198], N: ['pulmón', 'páncreas', 'riñón', 'intestino'] };
  const organo = (K, n, x, y) => (n === 'pulmón' ? elipse(K, x - 10, y, 9, 15, 'fa') + elipse(K, x + 10, y, 9, 15, 'fa') + K.l(x, y - 18, x, y - 6, 'la')
    : n === 'páncreas' ? elipse(K, x, y, 21, 7, 'fg') + K.c(x - 16, y + 2, 8, 'fg')
      : n === 'riñón' ? elipse(K, x, y, 11, 16, 'ff') + K.c(x + 8, y, 5, 'fop')
        : n === 'intestino' ? K.pl([[x - 18, y - 12], [x + 16, y - 12], [x + 16, y - 3], [x - 14, y - 3], [x - 14, y + 6], [x + 16, y + 6], [x + 16, y + 14], [x - 6, y + 14]], 'lf gr')
          : n === 'sangre' ? K.r(x - 18, y - 6, 36, 12, 'ff', 6) + K.c(x - 8, y, 3, 'fF sn') + K.c(x + 6, y, 3, 'fF sn')
            : K.p([[x - 22, y], [x - 8, y - 9], [x + 8, y - 9], [x + 22, y], [x + 8, y + 9], [x - 8, y + 9]], 'ff') + K.l(x - 14, y, x + 14, y, 'lf'));
  XG.tacto('celula-falla-organo', {
    guia: ARR('Lleva la ficha de cada paciente hasta quedar debajo del órgano que le está fallando.'),
    pie: 'Arrastra cada paciente bajo su órgano.', alto: () => 220,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.casos.map((q, i) => ({ k: ABC[i], min: 0, max: 4, paso: 1, teclaH: true, en: v => [FO.X(v[ABC[i]]), FO.Y[i]], de: x => (x - 24) / 66, cara: (x, y) => ficha(x, y, 'ABC'[i]) })),
    ok: (v, p) => p.casos.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.casos.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.casos.map((q, i) => `${'ABC'[i]}: ${FO.N[q[1] - 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      FO.N.forEach((n, j) => { s += organo(K, n, FO.X(j + 1), 40) + K.t(FO.X(j + 1), 76, n, 's') + K.l(FO.X(j + 1), 84, FO.X(j + 1), 206, 'ls d'); });
      p.casos.forEach((q, i) => {
        const y = FO.Y[i], k = cl(Math.round(v[ABC[i]]), 0, 4);
        s += K.l(24, y, FO.X(4), y, 'ls') + K.t(44, y - 17, `${'ABC'[i]}: ${q[0]}`, 's', 'start');
        if (f > 0) s += K.f(f, sello(K, FO.X(k), y, 'ABC'[i], k === q[1]) + (k === q[1] ? '' : aro(K, FO.X(q[1]), y, 14, 'lo d')));
      });
      return s;
    },
    aviso(v, p) {
      const q = p.casos.find((u, i) => v[ABC[i]] !== u[1]) || p.casos[0];
      return q[1] === 1 ? 'El oxígeno entra al cuerpo por un solo sistema: busca el órgano que lo toma del aire.'
        : q[1] === 2 ? 'La glucosa baja cuando las células la toman, y para eso hace falta una hormona: busca el órgano que la fabrica.'
          : 'Los desechos de las células los saca de la sangre un filtro: busca el órgano que la limpia.';
    },
    bien: p0 => 'Ningún sistema trabaja solo: si falla el filtro, se acumulan desechos; sin la hormona, la glucosa no entra a las células; sin el que toma aire, falta oxígeno aunque sobre alimento.',
  });

  // El ritmo de la respiración: sacar por los pulmones tanto CO₂ como producen las células.
  const prCada = p => p.reposo / p.resp0, prDif = (v, p) => p.prod - v.r * prCada(p);
  XG.ensayo('celula-pulmon-ritmo', {
    guia: ARR('Arrastra las respiraciones por minuto y toca ▶: el medidor muestra el CO₂ de la sangre.'),
    pie: 'Escoge el ritmo de la respiración y pon a correr.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 210],
    ini: p => ({ r: p.resp0 }),
    asas: p => [hAsa('r', 40, 208, 210, p.min, p.max, 2)],
    logra: (v, p) => Math.abs(prDif(v, p)) < 1e-6,
    resultado: (v, p) => { const d = prDif(v, p); return `Con ${v.r} respiraciones salen ${r1(v.r * prCada(p))} mL por minuto y se producen ${p.prod}: ${d > 0 ? 'el CO₂ se acumula en la sangre' : d < 0 ? 'sale más del que se produce y baja de lo normal' : 'sale justo lo que se produce'}.`; },
    sol: p => ({ r: p.prod / prCada(p) }), texto: p => `${p.prod / prCada(p)} respiraciones por minuto`,
    aviso: p0 => 'El CO₂ lo producen las células al gastar glucosa: con más esfuerzo producen más, y la respiración tiene que sacar por minuto la misma cantidad. Mira cuánto saca cada respiración en reposo.',
    bien: (v, p) => `Cada respiración saca ${p.reposo} ÷ ${p.resp0} = ${prCada(p)} mL. Para sacar ${p.prod} mL hacen falta ${p.prod} ÷ ${prCada(p)} = ${p.prod / prCada(p)} respiraciones: más esfuerzo, más CO₂ y respiración más rápida.`,
    lee: (v, p) => `$${v.r} \\times ${prCada(p)} = ${r1(v.r * prCada(p))}$ mL por minuto`,
    dib(v, K, p, t, mem) {
      const r = cl(v.r, p.min, p.max), d = prDif({ r }, p), rel = mem.reloj || 0, k = 1 + 0.07 * Math.sin(rel * r * 0.35), niv = cl(0.5 + d / p.prod * 0.9 * t, 0.06, 0.96);
      let s = K.t(14, 18, `las células producen ${p.prod} mL de CO₂ por minuto`, 's', 'start');
      s += K.l(112, 40, 112, 66, 'la gr') + K.l(112, 66, 96, 78, 'la gr') + K.l(112, 66, 128, 78, 'la gr') + elipse(K, 86, 112, 24 * k, 40 * k, 'fa') + elipse(K, 138, 112, 24 * k, 40 * k, 'fa');
      s += K.t(112, 176, `${r1(r)} respiraciones por minuto`, 's ta');
      s += K.t(264, 40, 'CO₂ en la sangre', 's tm') + K.r(242, 48, 44, 120, 'fc', 6) + K.r(243, 167 - 118 * niv, 42, 118 * niv, Math.abs(niv - 0.5) < 0.01 ? 'ag' : 'ff', 5) + K.l(234, 108, 294, 108, 'la d') + K.t(298, 112, 'normal', 's tm', 'start');
      if (t >= 1) s += K.t(264, 184, d > 0 ? 'se acumula' : d < 0 ? 'baja de más' : 'estable', d === 0 ? 's to' : 's tf');
      s += riel(K, 40, 208, 210, (p.max - p.min) / 4);
      for (let n = p.min; n <= p.max; n += 8) s += K.t(40 + (n - p.min) / (p.max - p.min) * 208, 230, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + (q.v.r - p.min) / (p.max - p.min) * 208, 210, 4, 'fM rastro'); });
      return s;
    },
  });

  // El balance del agua: lo que entra es lo que sale. Si el sudor sube, el riñón guarda agua y la orina baja.
  const rbY = o => 180 - o / 2.5 * 110, rbNeto = (v, p) => r2(p.entra - p.sudor - p.otras - v.o);
  XG.tacto('celula-rinon-balance', {
    guia: ARR('Sube o baja el nivel del frasco: es la orina que el riñón deja salir hoy.'),
    pie: 'Arrastra el nivel de la orina.', alto: () => 222,
    ini: p => ({ o: p.ayer[1] }),
    asas: () => [{ k: 'o', min: 0, max: 2.5, paso: 0.1, cara: XG.asa.v, en: v => [290, rbY(v.o)], de: (x, y) => (180 - y) / 110 * 2.5 }],
    ok: (v, p) => Math.abs(rbNeto(v, p)) < 1e-6,
    sol: p => ({ o: r1(p.entra - p.sudor - p.otras) }),
    texto: p => `${r1(p.entra - p.sudor - p.otras)} L de orina`,
    vivo: v => `orina de hoy: ${r1(v.o)} L`,
    dib(v, K, p, f) {
      const o = cl(v.o, 0, 2.5), neto = rbNeto({ o }, p), niv = cl(0.62 + neto / 2.5 * 0.8 * f, 0.12, 0.97);
      let s = K.t(190, 44, 'agua del cuerpo', 's tm') + K.r(150, 52, 80, 124, 'fc', 14) + K.r(151, 175 - 122 * niv, 78, 122 * niv, 'ag', 12) + K.l(142, 175 - 122 * 0.62, 238, 175 - 122 * 0.62, 'la d');
      s += K.t(10, 24, `bebe y come: ${p.entra} L`, 's', 'start') + K.ar(96, 30, 152, 62, 'la');
      s += K.t(10, 104, `sudor: ${p.sudor} L`, 's', 'start') + K.ar(150, 100, 100, 100, 'la') + K.t(10, 144, `aire y heces: ${p.otras} L`, 's', 'start') + K.ar(150, 140, 116, 140, 'la');
      s += K.ar(230, 120, 262, 120, 'la') + K.t(290, 54, 'orina', 's tm') + K.r(268, 62, 44, 120, 'fc', 5) + K.r(269, rbY(o), 42, 181 - rbY(o), 'fg', 4);
      [0, 1, 2].forEach(n => { s += K.l(312, rbY(n), 318, rbY(n), 'lm') + K.t(321, rbY(n) + 4, n, 's tm', 'start'); });
      s += K.t(170, 212, `ayer, día fresco: sudor ${p.ayer[0]} L y orina ${p.ayer[1]} L`, 's tm');
      return s + K.f(f, K.t(190, 194, neto === 0 ? 'entra lo mismo que sale' : neto > 0 ? `le sobran ${neto} L` : `le faltan ${-neto} L`, neto === 0 ? 's to' : 's tf'));
    },
    aviso: (v, p) => (rbNeto(v, p) < 0 ? 'Así sale más agua de la que entra y la sangre se concentra. Hoy el sudor ya se llevó más: el riñón tiene que compensar.'
      : 'Así se queda en el cuerpo más agua de la que había: para que la sangre no se diluya, la suma de todo lo que sale debe igualar lo que entra.'),
    bien: (v, p) => `Entran ${p.entra} L y deben salir ${p.entra} L: ${p.entra} − ${p.sudor} − ${p.otras} = ${r1(p.entra - p.sudor - p.otras)} L de orina. Como el sudor subió, el riñón guarda agua: eso es homeostasis.`,
    lee: (v, p) => `$${p.sudor} + ${p.otras} + ${r1(v.o)} = ${r1(p.sudor + p.otras + v.o)}$ L que salen`,
  });

  // La curva del desayuno: sube en un porcentaje, baja y, si hay homeostasis, vuelve al valor de partida.
  const CD = { x: h => 50 + h / 3 * 260, y: g => 186 - (g - 60) / 100 * 150 };
  const cdSol = p => { const a = p.g0 * (1 + p.sube / 100); return { a, b: a - (a - p.g0) / 2, c: p.g0 }; };
  XG.tacto('celula-curva-desayuno', {
    guia: ARR('Sube cada punto hasta la glucosa que tiene la persona a esa hora.'),
    pie: 'Arrastra los tres puntos de la curva.', alto: () => 226,
    ini: p => ({ a: p.g0, b: p.g0, c: p.g0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 60, max: 160, paso: 5, cara: XG.asa.v, en: v => [CD.x(i + 1), CD.y(v[k])], de: (x, y) => 60 + (186 - y) / 150 * 100 })),
    ok: (v, p) => ABC.every(k => v[k] === cdSol(p)[k]),
    sol: p => cdSol(p),
    texto: p => { const q = cdSol(p); return `${q.a}, ${q.b} y ${q.c} mg/dL`; },
    vivo: v => `1 h: ${r1(v.a)} · 2 h: ${r1(v.b)} · 3 h: ${r1(v.c)} mg/dL`,
    dib(v, K, p, f) {
      const q = cdSol(p);
      let s = K.l(50, 186, 318, 186, 'lm') + K.l(50, 186, 50, 28, 'lm') + K.t(50, 18, 'glucosa (mg/dL)', 's tm', 'start') + K.t(184, 220, 'horas después del desayuno', 's tm');
      [60, 80, 100, 120, 140, 160].forEach(g => { s += K.l(50, CD.y(g), 318, CD.y(g), 'ls') + K.t(44, CD.y(g) + 4, g, 's tm', 'end'); });
      [0, 1, 2, 3].forEach(h => { s += K.l(CD.x(h), 186, CD.x(h), 191, 'lm') + K.t(CD.x(h), 204, h, 's tm'); });
      s += K.pl([[CD.x(0), CD.y(p.g0)], ...ABC.map((k, i) => [CD.x(i + 1), CD.y(cl(v[k], 60, 160))])], 'la gr') + K.c(CD.x(0), CD.y(p.g0), 5, 'fA');
      return s + K.f(f, K.pl([[CD.x(0), CD.y(p.g0)], ...ABC.map((k, i) => [CD.x(i + 1), CD.y(q[k])])], 'lo d') + ABC.map((k, i) => K.c(CD.x(i + 1), CD.y(q[k]), 4, 'fo')).join('') + K.t(316, CD.y(p.g0) + 16, 'vuelve al valor de partida', 's to', 'end'));
    },
    aviso: (v, p) => { const q = cdSol(p); return v.a !== q.a ? 'El porcentaje de aumento se saca del valor de antes de comer: calcula esa parte y súmasela al valor de ayunas.' : v.b !== q.b ? 'A las 2 horas baja la mitad de lo que había subido, no la mitad de toda la glucosa: mira cuánto fue la subida.' : 'Homeostasis es volver a la meta: cuando el cuerpo de una persona sana termina de corregir, la glucosa no queda en un valor nuevo.'; },
    bien: (v, p) => { const q = cdSol(p); return `Sube ${p.sube} % de ${p.g0}: ${q.a - p.g0}, hasta ${q.a}. Baja la mitad de esa subida, hasta ${q.b}, y al final vuelve a ${p.g0}: la insulina hizo que las células tomaran la glucosa.`; },
  });

  // El camino del CO₂: lo producen las células que trabajan, lo lleva la sangre y sale por los pulmones.
  const RC = { X: k => 24 + k * 58, Y: [112, 148, 184], N: ['riñón', 'sangre', 'pulmón', 'intestino', 'músculo'], Q: ['dónde se produce', 'quién lo lleva', 'por dónde sale'] };
  XG.tacto('celula-ruta-co2', {
    guia: ARR('Lleva cada ficha numerada hasta quedar debajo de la parte del cuerpo que le toca.'),
    pie: 'Arrastra las tres fichas del recorrido.', alto: () => 208,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 5, paso: 1, teclaH: true, en: v => [RC.X(v[k]), RC.Y[i]], de: x => (x - 24) / 58, cara: (x, y) => ficha(x, y, i + 1) })),
    ok: (v, p) => ABC.every((k, i) => v[k] === p.ruta[i]),
    sol: p => Object.fromEntries(ABC.map((k, i) => [k, p.ruta[i]])),
    texto: p => p.ruta.map(k => RC.N[k - 1]).join(' → '),
    dib(v, K, p, f) {
      let s = '';
      RC.N.forEach((n, j) => { s += organo(K, n, RC.X(j + 1), 36) + K.t(RC.X(j + 1), 70, n, 's') + K.l(RC.X(j + 1), 78, RC.X(j + 1), 196, 'ls d'); });
      ABC.forEach((k, i) => {
        const y = RC.Y[i], q = cl(Math.round(v[k]), 0, 5);
        s += K.l(24, y, RC.X(5), y, 'ls') + K.t(44, y - 17, RC.Q[i], 's tm', 'start');
        if (f > 0) s += K.f(f, sello(K, RC.X(q), y, i + 1, q === p.ruta[i]));
      });
      if (f > 0) s += K.f(f, K.ar(RC.X(p.ruta[0]), RC.Y[0] + 14, RC.X(p.ruta[1]) + 12, RC.Y[1] - 12, 'lo') + K.ar(RC.X(p.ruta[1]), RC.Y[1] + 14, RC.X(p.ruta[2]) - 4, RC.Y[2] - 14, 'lo'));
      return s;
    },
    aviso: v => (v.a !== 5 ? 'El CO₂ no nace en el órgano que lo expulsa: es un desecho de las células cuando gastan glucosa. Busca dónde se está gastando más en una subida trotando.'
      : v.b !== 2 ? 'Entre el lugar donde se produce y el lugar por donde sale hay distancia: piensa qué recorre todo el cuerpo recogiendo y repartiendo.'
        : 'Es un gas: sale por donde el cuerpo intercambia gases con el aire, no por donde filtra líquidos o digiere.'),
    bien: p0 => 'El CO₂ es un desecho de las células que trabajan: pasa a la sangre, que lo lleva a los pulmones, y sale al exhalar. Los pulmones lo sacan, no lo fabrican.',
  });

  // En movimiento: el termostato del cuerpo. La respuesta va en contra del cambio y debe sacar (o producir) justo lo que sobra (o falta).
  const trNeto = (t, x) => t.gana - x * t.cada, trY = T => 150 - (cl(T, 35.2, 38.8) - 35) / 4 * 110;
  XG.suelta('celula-termostato-responde', {
    guia: ARR('Arrastra la ficha hacia «sudar» o «tiritar» hasta el nivel de la respuesta, y suéltala.'),
    alto: 232, ms: 2400, pie: 'Arrastra la ficha y suéltala.',
    asa: () => ({ min: -4, max: 4, paso: 1, ini: 0, cara: XG.asa.h, en: x => [170 + x * 34, 200], de: px => (px - 170) / 34 }),
    meta: t => t.gana / t.cada,
    dib(t, x, K, p, f) {
      const neto = trNeto(t, x);
      let s = K.t(14, 16, `${t.gana > 0 ? 'gana' : 'pierde'} ${Math.abs(t.gana)} de calor por minuto`, 's', 'start') + K.t(322, 16, 'temperatura (°C)', 's tm', 'end');
      s += K.c(70, 52, 15, 'fg') + K.r(52, 70, 36, 58, 'fg', 12);
      for (let j = 0; j < Math.abs(x); j++) s += x > 0 ? elipse(K, 40 + (j % 2) * 60 + (j > 1 ? 4 : 0), 60 + Math.floor(j / 2) * 34 + f * 8, 2.6, 4.2, 'fA sn') : K.pl([[36 + (j % 2) * 62, 84 + Math.floor(j / 2) * 22], [40 + (j % 2) * 62, 88 + Math.floor(j / 2) * 22], [36 + (j % 2) * 62, 92 + Math.floor(j / 2) * 22], [40 + (j % 2) * 62, 96 + Math.floor(j / 2) * 22]], 'la');
      s += K.t(70, 148, x > 0 ? `sudor: nivel ${x}` : x < 0 ? `tiritar: nivel ${-x}` : 'sin respuesta', 's ta');
      s += K.r(160, trY(37.2), 160, trY(36.8) - trY(37.2), 'su', 0) + K.l(160, 150, 320, 150, 'lm') + K.l(160, 150, 160, 30, 'lm');
      [36, 37, 38].forEach(T => { s += K.t(154, trY(T) + 4, T, 's tm', 'end') + K.l(156, trY(T), 160, trY(T), 'lm'); });
      const pts = [];
      for (let j = 0; j <= 16; j++) { const q = j / 16 * f; pts.push([160 + q * 160, trY(37 + neto * 0.28 * q)]); }
      s += (f > 0 ? K.pl(pts, 'la gr') : '') + K.c(pts[pts.length - 1][0], pts[pts.length - 1][1], 5, 'fA');
      if (f >= 1) s += K.t(240, 170, neto === 0 ? 'se mantiene en 37 °C' : neto > 0 ? 'sigue subiendo' : 'sigue bajando', neto === 0 ? 's to' : 's tf');
      s += K.l(34, 200, 306, 200, 'lm gr') + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(n => K.l(170 + n * 34, 196, 170 + n * 34, 204, 'lm')).join('');
      return s + K.t(34, 224, '← tiritar (produce calor)', 's tm', 'start') + K.t(306, 224, 'sudar (saca calor) →', 's tm', 'end');
    },
    falla: (t, x) => { const neto = trNeto(t, x); return x * t.gana < 0 ? 'Esa respuesta va en el mismo sentido del cambio y lo empeora: la corrección siempre se opone a lo que se desvió.' : neto > 0 ? 'Así todavía le queda calor de sobra cada minuto y la temperatura sigue subiendo: la respuesta tiene que compensar todo el cambio.' : 'Así la respuesta se pasa y la temperatura se va para el otro lado: tiene que compensar justo lo que cambió, no más.'; },
    cuenta: t => `$${Math.abs(t.gana)} \\div ${t.cada} = ${Math.abs(t.gana / t.cada)}$ niveles de ${t.gana > 0 ? 'sudor' : 'tiritar'}`,
  });

  // ══ icf-cn-celula-3 · Del ADN a la proteína ══

  const COD = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', UCAG = 'UCAG';
  const aa1 = c => { const i = UCAG.indexOf(c[0]), j = UCAG.indexOf(c[1]), k = UCAG.indexOf(c[2]); return i < 0 || j < 0 || k < 0 ? '?' : COD[i * 16 + j * 4 + k]; };
  const AAN = { F: 'fenilalanina', L: 'leucina', S: 'serina', Y: 'tirosina', '*': 'pare', C: 'cisteína', W: 'triptófano', P: 'prolina', H: 'histidina', Q: 'glutamina', R: 'arginina', I: 'isoleucina', M: 'metionina', T: 'treonina', N: 'asparagina', K: 'lisina', V: 'valina', A: 'alanina', D: 'aspártico', E: 'glutámico', G: 'glicina', '?': 'nada' };
  const ab = a => (a === '*' ? 'pare' : a === '?' ? '?' : AAN[a].slice(0, 3));
  const PAR = { A: 'T', T: 'A', G: 'C', C: 'G' }, COPIA = { A: 'U', T: 'A', G: 'C', C: 'G' };
  const copia = adn => adn.split('').map(b => COPIA[b]).join('');
  const trios = s => { const o = []; for (let i = 0; i + 3 <= s.length; i += 3) o.push(s.slice(i, i + 3)); return o; };
  const traduce = arn => { const o = []; for (const c of trios(arn)) { const a = aa1(c); if (a === '*') break; o.push(a); } return o; };
  const KS = n => Array.from({ length: n }, (_, i) => `b${i}`);
  const base = (K, x, y, s, cls = 'fz') => K.r(x - 13, y - 13, 26, 26, cls, 6) + K.t(x, y + 5, s);

  // La hebra complementaria: frente a cada base del ADN va su única pareja.
  const HP = { x: i => 45 + i * 50, y: k => 170 - k * 13, B: ['?', 'A', 'T', 'G', 'C'] };
  XG.tacto('celula-hebra-pareja', {
    guia: ARR('Sube o baja cada ficha de abajo: cambia de letra. Deja frente a cada base su pareja.'),
    pie: 'Sube o baja cada ficha para escoger su base.', alto: () => 208,
    ini: p => Object.fromEntries(KS(p.hebra.length).map(k => [k, 0])),
    asas: p => KS(p.hebra.length).map((k, i) => ({ k, min: 0, max: 4, paso: 1, en: v => [HP.x(i), HP.y(v[k])], de: (x, y) => (170 - y) / 13, cara: (x, y, v) => ficha(x, y, HP.B[cl(Math.round(v[k]), 0, 4)]) })),
    ok: (v, p) => KS(p.hebra.length).every((k, i) => HP.B[v[k]] === PAR[p.hebra[i]]),
    sol: p => Object.fromEntries(KS(p.hebra.length).map((k, i) => [k, HP.B.indexOf(PAR[p.hebra[i]])])),
    texto: p => p.hebra.split('').map(b => PAR[b]).join(''),
    dib(v, K, p, f) {
      let s = K.l(24, 28, 320, 28, 'la gr') + K.l(24, 192, 320, 192, 'la gr') + [0, 1, 2, 3, 4].map(k => K.t(12, HP.y(k) + 4, k ? HP.B[k] : '·', 's tm')).join('');
      p.hebra.split('').forEach((b, i) => {
        const k = cl(Math.round(v[`b${i}`]), 0, 4), bien = HP.B[k] === PAR[b], y = HP.y(cl(v[`b${i}`], 0, 4));
        s += K.l(HP.x(i), 28, HP.x(i), 40, 'la') + base(K, HP.x(i), 53, b) + K.l(HP.x(i), y, HP.x(i), 192, 'la');
        s += K.l(HP.x(i), 68, HP.x(i), y - 14, f > 0 ? (bien ? 'lo' : 'lf d') : k ? 'lm d' : 'ls d');
        if (f > 0) s += K.f(f, sello(K, HP.x(i), y, HP.B[k], bien));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, p.hebra.split('').findIndex((b, j) => HP.B[v[`b${j}`]] !== PAR[b])), b = p.hebra[i], k = v[`b${i}`];
      return k ? `Mira la base ${i + 1}: frente a ${b} no encaja ${HP.B[k]}. Cada base del ADN tiene una sola pareja, y repetir la misma letra no es emparejarla.` : `Falta la base ${i + 1}: cada peldaño necesita sus dos letras, y frente a ${b} solo encaja una.`;
    },
    bien: (v, p) => `A con T y G con C: frente a ${p.hebra} va ${p.hebra.split('').map(b => PAR[b]).join('')}. Por eso, conociendo una tira del ADN, se puede armar la otra.`,
  });

  // La transcripción: se copia el ADN en ARN, letra por letra, con U en lugar de T; el ribosoma dice si la copia sirve.
  const TA = { x: i => 36 + i * 44, y: k => 176 - k * 11, B: ['?', 'A', 'U', 'G', 'C', 'T'] };
  const taArn = (v, p) => KS(p.adn.length).map(k => TA.B[cl(Math.round(v[k]), 0, 5)]).join('');
  XG.ensayo('celula-transcribe-arn', {
    guia: ARR('Sube o baja cada ficha para escoger la letra del ARN, y toca ▶: el ribosoma lee tu copia.'),
    pie: 'Arma el ARN mensajero letra por letra y mándalo al ribosoma.', alto: () => 240, ms: 2200,
    lanza: () => [306, 214],
    ini: p => Object.fromEntries(KS(p.adn.length).map(k => [k, 0])),
    asas: p => KS(p.adn.length).map((k, i) => ({ k, min: 0, max: 5, paso: 1, en: v => [TA.x(i), TA.y(v[k])], de: (x, y) => (176 - y) / 11, cara: (x, y, v) => ficha(x, y, TA.B[cl(Math.round(v[k]), 0, 5)]) })),
    logra: (v, p) => taArn(v, p) === copia(p.adn),
    resultado(v, p) {
      const a = taArn(v, p);
      if (a.includes('?')) return 'A tu ARN le faltan letras: hay que copiar cada base del ADN, una por una.';
      if (a.includes('T')) return 'Tu ARN lleva T y el ARN no usa esa letra: el ribosoma no puede leerlo.';
      return a === copia(p.adn) ? `El ribosoma lee ${trios(a).join(' ')} y une ${trios(a).map(c => AAN[aa1(c)]).join(' y ')}: la receta del gen.` : `El ribosoma leyó ${trios(a).join(' ')} y armó ${trios(a).map(c => AAN[aa1(c)]).join(' y ')}: no es lo que dice el gen.`;
    },
    sol: p => Object.fromEntries(KS(p.adn.length).map((k, i) => [k, TA.B.indexOf(COPIA[p.adn[i]])])), texto: p => copia(p.adn),
    aviso: p0 => 'Transcribir no es repetir la letra: cada base del ADN se copia con su pareja, y en el ARN la pareja de la A no es T, porque el ARN no tiene T.',
    bien: (v, p) => `A da U, T da A, C da G y G da C: ${p.adn} se copia ${copia(p.adn)}. El ribosoma lo lee de tres en tres: ${trios(copia(p.adn)).map(c => AAN[aa1(c)]).join(' y ')}.`,
    dib(v, K, p, t, mem) {
      const a = taArn(v, p), bueno = copia(p.adn);
      let s = K.t(14, 16, 'ADN (la hebra que se copia)', 's tm', 'start') + K.t(14, 100, 'ARN mensajero', 's tm', 'start') + [0, 1, 2, 3, 4, 5].map(k => K.t(302, TA.y(k) + 4, k ? TA.B[k] : '·', 's tm')).join('');
      p.adn.split('').forEach((b, i) => {
        const y = TA.y(cl(v[`b${i}`], 0, 5));
        s += base(K, TA.x(i), 42, b) + K.l(TA.x(i), 56, TA.x(i), y - 14, a[i] === '?' ? 'ls d' : 'lm d');
        if (t > 0) s += t >= 1 ? sello(K, TA.x(i), y, a[i], a[i] === bueno[i]) : K.c(TA.x(i), y, 13, 'fc') + K.t(TA.x(i), y + 4, a[i], 's');
      });
      s += K.l(22, 30, 270, 30, 'la gr') + (a.length > 3 ? K.l(TA.x(2) + 22, 108, TA.x(2) + 22, 190, 'ls') : '');
      const leido = a.includes('?') || a.includes('T') ? 'no puede leer esa copia' : trios(a).map(c => AAN[aa1(c)]).join(' – ');
      return s + K.t(14, 219, t > 0.5 ? `ribosoma: ${leido}` : 'ribosoma: espera el ARN', t >= 1 ? (a === bueno ? 's to' : 's tf') : 's tm', 'start');
    },
  });

  // Cuántos aminoácidos une el ribosoma: uno por codón, hasta la señal de pare (que no pone ninguno).
  const RP = { x: i => 26 + i * 16.6, b: j => 45 + j * 46 };
  XG.tacto('celula-ribosoma-pare', {
    guia: ARR('Estira la cadena: cada bolita es un aminoácido que el ribosoma alcanza a unir.'),
    pie: 'Arrastra el final de la cadena de aminoácidos.', alto: () => 212,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.arn.length / 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.n * 46, 112], de: x => (x - 22) / 46 }],
    ok: (v, p) => v.n === traduce(p.arn).length,
    sol: p => ({ n: traduce(p.arn).length }),
    texto: p => `${traduce(p.arn).length} aminoácidos`,
    vivo: v => `aminoácidos en la cadena: ${Math.round(v.n)}`,
    dib(v, K, p, f) {
      const n = cl(v.n, 0, p.arn.length / 3), cs = trios(p.arn), real = traduce(p.arn), bien = Math.round(n) === real.length;
      let s = K.t(14, 16, 'ARN mensajero', 's tm', 'start') + K.l(18, 50, 316, 50, 'la gr') + p.arn.split('').map((b, i) => K.t(RP.x(i), 42, b)).join('');
      s += K.l(22, 112, 22 + n * 46, 112, 'la gr');
      for (let j = 0; j < Math.round(n); j++) s += K.c(RP.b(j), 112, 12, f > 0 ? (j < real.length ? 'bien' : 'mal') : 'fg');
      if (f > 0) cs.forEach((c, j) => {
        const a = aa1(c), cls = j < real.length ? 'lo' : j === real.length ? 'lf' : 'lm';
        s += K.f(f, K.l(RP.x(j * 3) - 6, 56, RP.x(j * 3 + 2) + 6, 56, `${cls} gr`) + K.t(RP.x(j * 3 + 1), 72, j <= real.length ? ab(a) : '—', j < real.length ? 's to' : j === real.length ? 's tf' : 's tm'));
      });
      const uni = [...new Set(cs)];
      s += K.t(14, 148, 'parte del código genético:', 's tm', 'start');
      uni.forEach((c, j) => { s += K.t(24 + (j % 3) * 104, 166 + Math.floor(j / 3) * 16, `${c} ${AAN[aa1(c)]}`, 's', 'start'); });
      return s + K.f(f, K.t(326, 132, bien ? 'se detuvo en el pare' : `une ${real.length}, no ${Math.round(n)}`, bien ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (v.n === p.arn.length / 3 ? 'Dividir las letras entre tres da los codones, pero revisa en la tabla qué indica cada uno: hay uno que no pone aminoácido.'
      : v.n === traduce(p.arn).length + 1 ? 'La señal de pare no añade un aminoácido: solo le dice al ribosoma que termine.'
        : 'Agrupa las letras de tres en tres desde la primera, busca cada trío en la tabla y fíjate en qué momento el ribosoma deja de leer.'),
    bien: (v, p) => `El ribosoma lee de tres en tres y une un aminoácido por codón hasta el pare: ${traduce(p.arn).map(a => AAN[a]).join(', ')}. Lo que queda después del pare no se lee.`,
  });

  // Una mutación silenciosa: cambiar una letra del codón sin que cambie el aminoácido.
  const msNuevo = (v, p) => { const i = cl(Math.round(v.pos), 1, 3) - 1; return p.codon.slice(0, i) + UCAG[cl(Math.round(v.base), 1, 4) - 1] + p.codon.slice(i + 1); };
  const msVec = p => { const o = []; for (let i = 0; i < 3; i++) for (const b of UCAG) { const c = p.codon.slice(0, i) + b + p.codon.slice(i + 1); if (!o.includes(c)) o.push(c); } return o; };
  XG.ensayo('celula-mutacion-silenciosa', {
    guia: ARR('Escoge qué letra del codón cambia y por cuál base, y toca ▶: el ribosoma vuelve a leer.'),
    pie: 'Escoge la letra que cambia y la base nueva.', alto: () => 236, ms: 2000,
    lanza: () => [306, 212],
    ini: p => ({ pos: 1, base: UCAG.indexOf(p.codon[0]) + 1 }),
    asas: () => [{ k: 'pos', min: 1, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [100 + (v.pos - 1) * 20, 80], de: x => 1 + (x - 100) / 20 },
      { k: 'base', min: 1, max: 4, paso: 1, en: v => [196, 184 - (v.base - 1) * 18], de: (x, y) => 1 + (184 - y) / 18, cara: (x, y, v) => ficha(x, y, UCAG[cl(Math.round(v.base), 1, 4) - 1]) }],
    logra: (v, p) => msNuevo(v, p) !== p.codon && aa1(msNuevo(v, p)) === aa1(p.codon),
    resultado(v, p) {
      const c = msNuevo(v, p), a = aa1(c);
      return c === p.codon ? `No cambiaste nada: el codón sigue siendo ${c}. Una mutación cambia una letra.` : a === '*' ? `${c} es una señal de pare: la proteína queda cortada ahí.` : a === aa1(p.codon) ? `${c} también indica ${AAN[a]}: la proteína sale idéntica.` : `${c} indica ${AAN[a]}: la proteína cambió un aminoácido.`;
    },
    sol(p) { for (let i = 1; i <= 3; i++) for (let b = 1; b <= 4; b++) if (this.logra({ pos: i, base: b }, p)) return { pos: i, base: b }; return { pos: 1, base: 1 }; },
    texto(p) { return `${p.codon} → ${msNuevo(this.sol(p), p)}`; },
    aviso: p0 => 'Varios codones indican el mismo aminoácido: busca en la tabla otro trío que diga lo mismo que el original y que se diferencie de él en una sola letra.',
    bien: (v, p) => `${p.codon} y ${msNuevo(v, p)} indican ${AAN[aa1(p.codon)]}: hay 64 codones para unos 20 aminoácidos, así que algunas mutaciones no cambian la proteína.`,
    dib(v, K, p, t, mem) {
      const c = msNuevo(v, p), i = cl(Math.round(v.pos), 1, 3) - 1, a = aa1(c), viejo = aa1(p.codon), cad = [aa1(p.antes), t > 0.5 ? a : viejo, aa1(p.despues)];
      let s = K.t(14, 16, 'ARN mensajero', 's tm', 'start');
      [p.antes, p.codon, p.despues].forEach((q, j) => { s += K.r(18 + j * 70, 26, 64, 30, j === 1 ? 'fc' : 'fz', 6) + q.split('').map((b, n) => K.t(30 + j * 70 + n * 20, 47, j === 1 && n === i && t > 0 ? c[i] : b, j === 1 && n === i && t > 0 ? 'tf' : '')).join(''); });
      s += K.t(120, 110, `${p.codon[i]} → ${c[i]}`, 'ta') + K.t(14, 136, 'proteína', 's tm', 'start');
      cad.forEach((q, j) => { const corta = t > 0.5 && a === '*' && j >= 1; s += (j ? K.l(50 + (j - 1) * 46 + 12, 160, 50 + j * 46 - 12, 160, corta ? 'ls d' : 'la') : '') + velo(K, corta ? 0.3 : 1, K.c(50 + j * 46, 160, 13, j === 1 && t > 0.5 ? (a === viejo ? 'bien' : 'mal') : 'fg') + K.t(50 + j * 46, 164, ab(corta && j === 1 ? '*' : q), 's')); });
      s += K.l(196, 184, 196, 130, 'lm') + UCAG.split('').map((b, j) => K.t(216, 188 - j * 18, b, 's tm')).join('');
      msVec(p).forEach((q, j) => { s += K.t(246, 28 + j * 15, `${q} ${AAN[aa1(q)]}`, q === p.codon ? 's ta' : 's', 'start'); });
      s += K.t(14, 216, t >= 1 ? (a === viejo && c !== p.codon ? 'misma proteína' : a === '*' ? 'proteína cortada' : c === p.codon ? 'sin mutación' : 'proteína distinta') : `codón nuevo: ${c}`, t >= 1 ? (a === viejo && c !== p.codon ? 's to' : 's tf') : 's ta', 'start');
      mem.rastros.forEach((q, j) => { s += K.t(120 + j * 40, 216, msNuevo(q.v, p), 's tm rastro'); });
      return s;
    },
  });

  // Quitar una letra corre la lectura: lo de antes del corte se lee igual y todo lo que sigue cambia.
  const CM = { x: i => 30 + i * 16 };
  const cmCorta = (p, k) => { const i = (cl(Math.round(k), 1, p.arn.length / 3) - 1) * 3; return p.arn.slice(0, i) + p.arn.slice(i + 1); };
  const cmIntactos = (p, k) => { const a = traduce(p.arn), b = traduce(cmCorta(p, k)); let n = 0; while (n < a.length && a[n] === b[n]) n++; return n; };
  XG.tacto('celula-corre-marco', {
    guia: ARR('Lleva la ficha bajo el codón que perderá su primera letra.'),
    pie: 'Arrastra el corte hasta un codón.', alto: () => 212,
    ini: () => ({ k: 1 }),
    asas: p => [{ k: 'k', min: 1, max: p.arn.length / 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CM.x((v.k - 1) * 3), 86], de: x => 1 + (x - 30) / 48 }],
    ok: (v, p) => cmIntactos(p, v.k) === p.meta,
    sol(p) { for (let k = 1; k <= p.arn.length / 3; k++) if (cmIntactos(p, k) === p.meta) return { k }; return { k: 1 }; },
    texto(p) { return `en el codón ${this.sol(p).k}`; },
    vivo: v => `el corte cae en el codón ${Math.round(v.k)}`,
    dib(v, K, p, f) {
      const k = cl(Math.round(v.k), 1, p.arn.length / 3), a = traduce(p.arn), nuevo = cmCorta(p, k), b = trios(nuevo).map(aa1), bien = cmIntactos(p, k) === p.meta;
      let s = K.t(14, 14, 'proteína normal', 's tm', 'start') + K.l(22, 66, 310, 66, 'la gr');
      trios(p.arn).forEach((c, j) => { s += K.t(CM.x(j * 3 + 1), 32, ab(aa1(c)), 's') + c.split('').map((q, n) => K.t(CM.x(j * 3 + n), 58, q, f > 0 && j === k - 1 && n === 0 ? 'tf' : '')).join('') + (j ? K.l(CM.x(j * 3) - 8, 40, CM.x(j * 3) - 8, 64, 'ls') : ''); });
      if (f <= 0) return s + K.t(14, 130, 'después del corte, el ribosoma vuelve a leer de tres en tres', 's tm', 'start');
      let fin = false, t2 = K.t(14, 118, 'después del corte', 's tm', 'start') + K.l(22, 160, 310, 160, 'la gr');
      trios(nuevo).forEach((c, j) => {
        const igual = b[j] === a[j] && !fin;
        t2 += c.split('').map((q, n) => K.t(CM.x(j * 3 + n), 152, q)).join('') + (j ? K.l(CM.x(j * 3) - 8, 134, CM.x(j * 3) - 8, 158, 'ls') : '') + K.t(CM.x(j * 3 + 1), 180, fin ? '—' : ab(b[j]), igual ? 's to' : 's tf');
        if (b[j] === '*') fin = true;
      });
      return s + K.f(f, t2 + K.t(326, 204, `${cmIntactos(p, k)} intactos al comienzo`, bien ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (cmIntactos(p, v.k) < p.meta ? 'Desde el corte hacia la derecha todos los tríos se corren: ahí dañas también aminoácidos que debían salvarse.'
      : 'Lo que está antes del corte se sigue leyendo igual: así se salvan más aminoácidos de los que pide el reto.'),
    bien: (v, p) => `Quitar una letra corre el marco de lectura: los ${p.meta} codones de antes se leen igual y, desde el codón ${v.k}, todos los tríos quedan distintos.`,
  });

  // El mismo ADN en todas las células: cada una lee el gen de la proteína que necesita para su trabajo.
  const GL = { X: [62, 170, 278], y: k => 72 + k * 26 };
  XG.tacto('celula-genes-lee', {
    guia: ARR('Baja el lector de cada célula hasta el gen que esa célula lee.'),
    pie: 'Arrastra el lector de cada célula hasta un gen.', alto: () => 222,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [GL.X[i] - 34, GL.y(v[k])], de: (x, y) => (y - 72) / 26 })),
    ok: (v, p) => p.cel.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.cel.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.cel.map(q => `${q[0]}: ${p.genes[q[1] - 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.cel.forEach((q, i) => {
        const X = GL.X[i], k = cl(Math.round(v[ABC[i]]), 0, 3), bien = k === q[1];
        s += K.t(X, 30, q[0], 's') + K.r(X - 49, 40, 98, 136, f > 0 ? (bien ? 'bien' : 'mal') : 'su', 16) + K.t(X + 12, 64, 'ADN', 's tm') + K.l(X - 34, 72, X - 34, GL.y(3), 'lm');
        p.genes.forEach((g, j) => { s += K.r(X - 20, GL.y(j + 1) - 9, 66, 18, k === j + 1 ? 'fg' : 'fc', 4) + K.t(X + 13, GL.y(j + 1) + 4, g, 's'); });
        if (f > 0) s += K.f(f, K.c(X - 34, GL.y(k), 7, bien ? 'fo' : 'ff') + K.t(X, 194, `fabrica ${p.genes[q[1] - 1]}`.replace('fabrica hemoglobina', 'hace hemoglobina'), bien ? 's to' : 's tf'));
      });
      return s + K.f(f, K.t(170, 214, 'Las tres tienen los tres genes: cada una lee el suyo.', 's tm'));
    },
    aviso(v, p) {
      const q = p.cel.find((u, i) => v[ABC[i]] !== u[1]) || p.cel[0];
      return `Revisa la célula ${q[2]}: piensa cuál es su trabajo en el cuerpo y qué proteína necesita fabricar para hacerlo.`;
    },
    bien: p0 => 'Las tres células tienen el mismo ADN, con los mismos genes. Se diferencian por el gen que leen: mismo libro, recetas distintas.',
  });

  // En movimiento: del trío del ADN al aminoácido. Primero se copia en ARN y solo entonces se busca el codón en la tabla.
  XG.suelta('celula-codon-lector', {
    guia: ARR('Arrastra el ARN de transferencia hasta el aminoácido que trae y suéltalo.'),
    alto: 232, ms: 2200, pie: 'Arrastra la ficha hasta un aminoácido y suéltala.',
    asa: (t, p) => ({ min: 0, max: p.aas.length, paso: 1, ini: 0, en: x => [24 + x * 50, 150], de: px => (px - 24) / 50, cara: (px, py) => ficha(px, py, 'ARNt') }),
    meta: (t, p) => 1 + p.aas.indexOf(aa1(copia(t.adn))),
    dib(t, x, K, p, f) {
      const arn = copia(t.adn), m = 1 + p.aas.indexOf(aa1(arn));
      let s = K.t(96, 31, 'ADN', 's tm', 'end') + K.t(96, 65, 'ARN', 's tm', 'end');
      t.adn.split('').forEach((b, i) => { const ya = f * 3 > i + 0.5; s += base(K, 122 + i * 34, 26, b) + K.l(122 + i * 34, 40, 122 + i * 34, 46, 'lm') + base(K, 122 + i * 34, 60, ya ? arn[i] : '?', ya ? 'fg' : 'fc'); });
      for (let j = 0; j < p.tabla.length; j += 3) s += K.t(170, 92 + j / 3 * 14, p.tabla.slice(j, j + 3).map(c => `${c} ${AAN[aa1(c)]}`).join(' · '), 's');
      s += K.l(24, 150, 24 + p.aas.length * 50, 150, 'lm gr');
      p.aas.forEach((a, j) => { s += K.l(74 + j * 50, 146, 74 + j * 50, 154, 'lm') + K.t(74 + j * 50, j % 2 ? 190 : 176, AAN[a], f >= 1 && j + 1 === m ? 's to' : 's tm'); });
      if (f > 0) s += K.c(24 + x * 50, 150, 8, x === m ? 'fo' : 'ff') + (f >= 1 && x !== m ? aro(K, 24 + m * 50, 150, 12, 'lo') : '');
      return s + (f >= 1 ? K.t(170, 218, `${arn} indica ${AAN[aa1(arn)]}`, x === m ? 's to' : 's tf') : '');
    },
    falla: (t, x, p) => (p.aas[x - 1] === aa1(t.adn.replace(/T/g, 'U')) ? 'Leíste el trío del ADN como si ya fuera ARN. Primero se copia con las parejas (A da U, T da A, C da G, G da C) y el codón es esa copia.'
      : 'Copia el trío letra por letra con las parejas del ARN y busca en la tabla el codón que te queda, no otro parecido.'),
    cuenta: t => `${t.adn} se copia ${copia(t.adn)}: ${AAN[aa1(copia(t.adn))]}`,
  });

  return { aa1, traduce, copia };
})();
;
//#archivo js/games/cn-organelos.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-organelos» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Siete por lección, todos con el
// prefijo `organelos-`. La meta de cada uno es una propiedad que se calcula; la escena no dice la respuesta hasta comprobar.
const CNOG = (() => {
  const R = Math.round, n = x => Math.round(x * 100) / 100;
  const rv = v => Object.fromEntries(Object.keys(v).map(k => [k, R(v[k])]));
  const guia = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const bio = (x, y, s, nom, o) => (typeof BIO !== 'undefined' && BIO[nom] ? BIO.en(x, y, s, nom, o) : '');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));

  // ── Piezas de dibujo: organelos a línea y relleno del tema.
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, rx))}" ry="${n(Math.max(0, ry))}"/>`;
  const aro = (x, y, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, rx))}" ry="${n(Math.max(0, ry))}"/>`;
  const via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');
  const hex = (K, x, y, r, cls) => K.p([0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]), cls);
  const sol = (K, x, y, r = 11) => K.c(x, y, r, 'fG') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return K.l(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 8) * Math.cos(a), y + (r + 8) * Math.sin(a), 'lg'); }).join('');
  const burbujas = (K, x, y0, alto, cuantas, t, ancho = 36) => Array.from({ length: Math.max(0, R(cuantas)) }, (_, i) => K.c(x - ancho / 2 + (i * 11) % ancho, y0 - ((t * alto * 1.3 + i * 17) % alto), 2.2, 'fc')).join('');

  // ── Asas: saltar entre sitios fijos, deslizar de lado y deslizar hacia arriba.
  const cerca = (pts, x, y) => pts.reduce((b, q, i) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(pts[b][0] - x, pts[b][1] - y) ? i : b), 0);
  const sitio = (k, pts, o = {}) => ({ k, min: 0, max: pts.length - 1, paso: 1, cara: XG.asa.punto, en: v => pts[tope(R(v[k]), 0, pts.length - 1)], de: (x, y) => cerca(pts, x, y), ...o });
  const desl = (k, min, max, paso, x0, x1, y) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * (x1 - x0), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) });
  const vert = (k, min, max, paso, x, y0, y1) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 + (v[k] - min) / (max - min) * (y1 - y0)], de: (px, py) => min + (py - y0) / (y1 - y0) * (max - min) });
  const marca = (K, f, x, y, ok, r = 6) => K.f(f, K.c(x, y, r, ok ? 'fo' : 'ff'));

  // ══════════════════════════════ icf-cn-organelos-1 · Las partes de la célula ══════════════════════════════

  // Una célula animal completa, con centro en (100, 112).
  const celAnimal = K => el(100, 112, 84, 76, 'fa') + aro(100, 112, 84, 76, 'la gr') + nucleo(K, 86, 100, 26) + mito(K, 136, 146) + mito(K, 46, 128, 0.85)
    + ribos(K, [[52, 76], [150, 96], [122, 62], [40, 104], [124, 176]]);

  // 1 · Los rótulos cruzados: la lámina tiene las líneas en la parte equivocada; cada punta se lleva a la parte que nombra.
  const RC = [{ n: 'membrana', at: [159, 58] }, { n: 'núcleo', at: [86, 100] }, { n: 'mitocondria', at: [136, 146] }, { n: 'ribosoma', at: [52, 76] }, { n: 'citoplasma', at: [92, 168] }];
  const rcPin = (i, s) => [RC[tope(R(s), 0, 4)].at[0], RC[tope(R(s), 0, 4)].at[1] + (i - 1) * 6];
  XG.tacto('organelos-rotulos-cruzados', {
    guia: guia('Arrastra la punta de cada línea hasta la parte de la célula que nombra su rótulo.'),
    pie: 'Arrastra la punta de cada línea.', alto: () => 212,
    ini: p => Object.fromEntries(p.rot.map((_, i) => [`r${i}`, p.ini[i]])),
    asas: p => p.rot.map((_, i) => ({ k: `r${i}`, min: 0, max: 4, paso: 1, cara: XG.asa.punto, en: v => rcPin(i, v[`r${i}`]), de: (x, y) => cerca(RC.map(q => q.at), x, y) })),
    ok: (v, p) => p.rot.every((nom, i) => RC[v[`r${i}`]].n === nom),
    sol: p => Object.fromEntries(p.rot.map((nom, i) => [`r${i}`, RC.findIndex(q => q.n === nom)])),
    texto: p => p.rot.map(nom => `${nom}: ${{ membrana: 'el borde', núcleo: 'la esfera grande', mitocondria: 'la cápsula con pliegues', ribosoma: 'el puntito', citoplasma: 'el relleno' }[nom]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = celAnimal(K);
      p.rot.forEach((nom, i) => {
        const y = 44 + i * 62, [x0, y0] = rcPin(i, v[`r${i}`]), ok = RC[v[`r${i}`]].n === nom;
        s += K.l(x0, y0, 236, y, 'lm') + K.r(236, y - 13, 96, 26, 'fc', 6) + K.t(284, y + 5, nom, 's');
        s += marca(K, f, x0, y0, ok, 7) + K.f(f, K.t(284, y + 27, `tocó: ${RC[v[`r${i}`]].n}`, `s ${ok ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => `Quedaron bien ${p.rot.filter((nom, i) => RC[v[`r${i}`]].n === nom).length} de ${p.rot.length}. Fíjate en la forma: un borde, una esfera, una cápsula con pliegues, un puntito o el relleno.`,
    bien: () => 'El borde es la membrana, la esfera grande el núcleo y la cápsula con pliegues la mitocondria.',
  });

  // 2 · La ruta de una proteína: en cada paso se elige la parte que lo hace y se lanza; la orden avanza hasta donde acierta.
  const RP = { filas: ['mitocondria', 'membrana', 'núcleo', 'ribosoma'], pasos: ['receta', 'arma', 'energía', 'sale'], va: [2, 3, 0, 1], x: j => 138 + j * 50, y: i => 62 + i * 27 };
  const rpHasta = v => { const j = RP.va.findIndex((q, i) => v[`c${i}`] !== q); return j < 0 ? 4 : j; };
  XG.ensayo('organelos-ruta-proteina', {
    guia: guia('En cada columna, sube o baja el punto hasta la parte que hace ese paso. Luego toca ▶.'),
    pie: 'Elige la parte de cada paso y lanza.', alto: () => 238, ms: 2400,
    lanza: () => [314, 206],
    ini: () => ({ c0: 0, c1: 0, c2: 0, c3: 0 }),
    asas: () => RP.pasos.map((_, j) => ({ k: `c${j}`, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [RP.x(j), RP.y(v[`c${j}`])], de: (x, y) => (y - RP.y(0)) / 27 })),
    logra: v => rpHasta(v) === 4,
    resultado: v => { const h = rpHasta(rv(v)); return h === 4 ? 'La proteína se armó con su receta, tuvo energía y salió de la célula.' : `La orden se detuvo en el paso «${RP.pasos[h]}»: ahí pusiste ${RP.filas[R(v[`c${h}`])]}.`; },
    sol: () => Object.fromEntries(RP.va.map((q, i) => [`c${i}`, q])),
    texto: () => 'receta: núcleo; arma: ribosoma; energía: mitocondria; sale: membrana',
    aviso: () => 'Sigue la orden: primero hace falta la receta que guarda el ADN, luego quien arma, quien entrega energía útil y quien controla el paso.',
    bien: () => 'El núcleo guarda la receta, el ribosoma arma la proteína, la mitocondria da la energía útil y la membrana la deja salir.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      RP.filas.forEach((nom, i) => {
        const y = RP.y(i);
        s += K.l(104, y, 306, y, 'ls') + K.t(22, y + 4, nom, 's', 'start')
          + (i === 0 ? mito(K, 12, y, 0.4) : i === 1 ? K.arc(12, y, 6, 60, 300, 'la') : i === 2 ? K.c(12, y, 6, 'fv') : K.c(12, y, 2.6, 'fk'));
      });
      RP.pasos.forEach((nom, j) => { s += K.t(RP.x(j), 38, nom, 's tm') + K.l(RP.x(j), 50, RP.x(j), 156, 'lr') + K.c(RP.x(j), RP.y(v[`c${j}`]), 4, 'fA'); });
      const h = rpHasta(v);
      RP.pasos.forEach((nom, j) => {
        const x = 16 + j * 70, hecho = t > 0 && t * 4.4 >= j + 0.5;
        s += K.r(x, 190, 62, 32, hecho ? (j < h ? 'bien' : j === h ? 'mal' : 'fc') : 'fc', 6) + K.t(x + 31, 203, nom, 's tm') + K.t(x + 31, 217, RP.filas[v[`c${j}`]], 's');
        if (j < 3) s += K.l(x + 62, 206, x + 70, 206, 'lm');
      });
      if (t > 0) { const u = Math.min(t * 4.4, h + 0.5), x = 16 + Math.min(u, 3.9) * 70 + 8; s += hex(K, x, 182, 6, h === 4 ? 'fo' : 'fG'); }
      return s + K.t(16, 180, 'la orden', 's tm', 'start');
    },
  });

  // 3 · De animal a vegetal: cinco palancas ponen o quitan partes; la célula cambia en vivo y al comprobar dice qué puede hacer.
  const AV = [['par', 'pared'], ['vac', 'vacuola grande'], ['clo', 'cloroplastos'], ['nuc', 'núcleo'], ['mit', 'mitocondrias']];
  const AVF = { par: 'Le falta la capa firme que rodea por fuera a las células de las plantas.', vac: 'Le falta la bolsa de agua que empuja y mantiene firme a la célula.', clo: 'Esa célula recibe luz y fabrica azúcar: le falta dónde hacerlo.', nuc: 'Sin núcleo no tiene dónde guardar casi todo su ADN.', mit: 'Quitaste las mitocondrias: las plantas también sacan energía útil de su azúcar.' };
  const AVS = { par: 'Esa capa firme por fuera no es de esta célula.', vac: 'Esa bolsa grande de agua no es de esta célula.', clo: 'Donde vive esta célula no llega luz: las partes verdes no trabajarían.', nuc: 'Esta célula no lleva núcleo.', mit: 'Esta célula no lleva mitocondrias.' };
  const avMal = (v, p) => AV.map(q => q[0]).find(k => R(v[k]) !== p.va[k]);
  XG.tacto('organelos-arma-vegetal', {
    guia: guia('Corre cada palanca a la derecha para poner esa parte en la célula, o a la izquierda para quitarla.'),
    pie: 'Pon o quita partes con las palancas.', alto: () => 226,
    ini: p => ({ ...p.ini }),
    asas: () => AV.map(([k], i) => desl(k, 0, 1, 1, 252, 302, 44 + i * 38)),
    ok: (v, p) => !avMal(v, p),
    sol: p => ({ ...p.va }),
    texto: p => AV.filter(([k]) => p.va[k]).map(q => q[1]).join(', '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = v.par ? via('M34 22 H164 Q182 22 182 40 V166 Q182 184 164 184 H34 Q16 184 16 166 V40 Q16 22 34 22 Z', 'xl lg gr') + K.r(26, 32, 146, 142, 'fa', 14) + via('M40 32 H158 Q172 32 172 46 V160 Q172 174 158 174 H40 Q26 174 26 160 V46 Q26 32 40 32 Z', 'xl la')
        : el(99, 104, 76, 70, 'fa') + aro(99, 104, 76, 70, 'la gr');
      if (v.vac) s += el(92, 92, 40, 30, 'fc') + aro(92, 92, 40, 30, 'la');
      if (v.clo) s += cloro(K, 146, 128) + cloro(K, 138, 58, 0.9) + cloro(K, 48, 118, 0.9);
      if (v.nuc) s += nucleo(K, 62, 150, 15);
      if (v.mit) s += mito(K, 118, 154, 0.85);
      s += ribos(K, [[140, 84], [150, 104], [60, 66], [96, 50], [100, 132]]);
      AV.forEach(([k, nom], i) => {
        const y = 44 + i * 38;
        s += K.t(277, y - 14, nom, 's') + K.l(252, y, 302, y, 'lm gr') + K.t(238, y + 4, 'no', 's tm', 'end') + K.t(316, y + 4, 'sí', 's tm', 'start') + marca(K, f, 277, y + 15, v[k] === p.va[k], 4);
      });
      const mal = avMal(v, p);
      return s + K.f(f, K.t(99, 208, mal ? 'así no es esa célula' : `célula de ${p.de}`, `s ${mal ? 'tf' : 'to'}`));
    },
    aviso: (v, p) => { const k = avMal(v, p); return k ? (p.va[k] ? AVF[k] : AVS[k]) : 'Revisa cada parte.'; },
    bien: (v, p) => `La célula de ${p.de} tiene ${AV.filter(([k]) => p.va[k]).map(q => q[1]).join(', ')}.`,
  });

  // 4 · La escala en micrómetros: se estiran la bacteria y la célula hasta que quepan las veces que dice el enunciado.
  const EM = { x: u => 20 + u * 5 };
  XG.tacto('organelos-escala-micras', {
    guia: guia('Arrastra el borde derecho de la célula y el de la bacteria hasta darles su ancho en la regla.'),
    pie: 'Estira la célula y la bacteria.', alto: () => 230,
    ini: p => ({ c: p.c0, b: p.b0 }),
    asas: p => [desl('c', 10, p.max, 2, EM.x(10), EM.x(p.max), 70), desl('b', 1, 10, 1, EM.x(1), EM.x(10), 172)],
    ok: (v, p) => v.b * p.kb === p.g && v.c === p.g * p.kc,
    sol: p => ({ c: p.g * p.kc, b: p.g / p.kb }),
    texto: p => `bacteria de ${p.g / p.kb} µm y célula de ${p.g * p.kc} µm`,
    dib(v, K, p, f) {
      const wc = v.c * 5, wb = v.b * 5, wg = p.g * 5, nc = Math.floor(v.c / p.g + 1e-9), nb = Math.floor(p.g / v.b + 1e-9);
      let s = K.t(20, 32, `célula de ${p.cel}`, 's tm', 'start') + K.r(20, 42, wc, 56, 'fa', 10) + nucleo(K, 20 + Math.min(wc * 0.5, wc - 14), 70, Math.min(12, wc * 0.2))
        + K.t(20, 118, `glóbulo rojo · ${p.g} µm`, 's tm', 'start') + el(20 + wg / 2, 134, wg / 2, 9, 'ff')
        + K.t(20, 160, 'bacteria', 's tm', 'start') + K.r(20, 166, wb, 12, 'fo', 6);
      for (let u = 0; u <= p.max; u += 10) s += K.l(EM.x(u), 196, EM.x(u), 203, 'lm') + K.t(EM.x(u), 218, u, 's tm');
      s += K.l(20, 196, EM.x(p.max), 196, 'lm') + K.t(336, 190, 'µm', 's tm', 'end');
      // Al comprobar: los glóbulos que caben en la célula y las bacterias que caben en el glóbulo.
      let r = '';
      for (let i = 0; i < Math.min(nc, 12); i++) r += aro(20 + wg * (i + 0.5), 70, wg / 2, 9, 'lf');
      for (let i = 0; i < Math.min(nb, 10); i++) r += K.r(20 + wb * i, 144, Math.max(1, wb - 1), 6, 'fo', 3);
      const okc = v.c === p.g * p.kc, okb = v.b * p.kb === p.g;
      r += K.t(334, 32, `caben ${n(v.c / p.g)} glóbulos`, `s ${okc ? 'to' : 'tf'}`, 'end') + K.t(334, 160, `caben ${n(p.g / v.b)} bacterias`, `s ${okb ? 'to' : 'tf'}`, 'end');
      return s + K.f(f, r);
    },
    aviso: (v, p) => `Con tus medidas, en la célula caben ${n(v.c / p.g)} glóbulos en fila y en el glóbulo ${n(p.g / v.b)} bacterias; debían ser ${p.kc} y ${p.kb}.`,
    bien: (v, p) => `La bacteria mide ${p.g} ÷ ${p.kb} = ${p.g / p.kb} µm y la célula ${p.g} × ${p.kc} = ${p.g * p.kc} µm.`,
    lee: (v, p) => `$${p.g} \\div ${p.kb} = ${p.g / p.kb}$ y $${p.g} \\cdot ${p.kc} = ${p.g * p.kc}$`,
  });

  // 5 · El apagón: dos células de hoja con una tarea detenida; se lleva un tapón a la parte que, al fallar, lo explica.
  const AP = { cx: [88, 252], tar: [['ene', 'energía'], ['pro', 'proteínas'], ['azu', 'azúcar'], ['pas', 'paso']], ef: ['', '', 'ene', 'pro', 'pas', 'azu'], nom: ['nada', 'núcleo', 'mitocondria', 'ribosomas', 'membrana', 'cloroplasto'],
    dice: { '': 'nada de lo que se midió', ene: 'la energía útil', pro: 'la fabricación de proteínas', azu: 'el azúcar con luz', pas: 'el control del paso' } };
  const apPts = c => [[c, 14], [c - 30, 70], [c + 30, 108], [c + 32, 60], [c - 66, 84], [c - 16, 114]];
  XG.ensayo('organelos-apagon', {
    guia: guia('Lleva cada tapón a la parte de la célula que quieres apagar y toca ▶ para ver qué tarea se detiene.'),
    pie: 'Lleva un tapón a una parte de cada célula y lanza.', alto: () => 228, ms: 2000,
    lanza: () => [170, 206],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map((k, i) => sitio(k, apPts(AP.cx[i]))),
    logra: (v, p) => ['a', 'b'].every((k, i) => AP.ef[R(v[k])] === p.fallas[i]),
    resultado: v => `En la primera se detuvo ${AP.dice[AP.ef[R(v.a)]]}; en la segunda, ${AP.dice[AP.ef[R(v.b)]]}.`,
    sol: p => ({ a: AP.ef.indexOf(p.fallas[0]), b: AP.ef.indexOf(p.fallas[1]) }),
    texto: p => p.fallas.map(q => AP.nom[AP.ef.indexOf(q)]).join(' y '),
    aviso: () => 'Cada parte tiene un oficio: al apagarla se detiene justo esa tarea. Busca quién arma proteínas y quién entrega la energía útil.',
    bien: p => 'Sin ribosomas no se arman proteínas y sin mitocondrias no hay energía útil: cada tarea señala a su parte.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      ['a', 'b'].forEach((k, i) => {
        const c = AP.cx[i], P = apPts(c), ap = AP.ef[v[k]], op = q => (t > 0 && v[k] === q ? ` opacity="${n(1 - t * 0.75)}"` : '');
        s += K.r(c - 70, 28, 140, 112, 'fn', 12) + via(`M${c - 56} 30 H${c + 56} Q${c + 68} 30 ${c + 68} 42 V126 Q${c + 68} 138 ${c + 56} 138 H${c - 56} Q${c - 68} 138 ${c - 68} 126 V42 Q${c - 68} 30 ${c - 56} 30 Z`, 'xl lg gr')
          + K.r(c - 62, 36, 124, 96, 'fa', 10) + `<g${op(4)}>${K.l(c - 62, 50, c - 62, 118, 'la gr')}</g>`
          + `<g${op(1)}>${nucleo(K, P[1][0], P[1][1], 17)}</g><g${op(2)}>${mito(K, P[2][0], P[2][1], 0.9)}</g>`
          + `<g${op(3)}>${ribos(K, [[P[3][0], P[3][1]], [P[3][0] - 12, P[3][1] - 10], [P[3][0] + 8, P[3][1] + 14], [c + 6, 50]])}</g><g${op(5)}>${cloro(K, P[5][0], P[5][1], 0.9)}</g>`
          + K.t(c - 64, 20, i ? 'segunda' : 'primera', 's tm', 'start');
        AP.tar.forEach(([q, nom], j) => {
          const x = c - 62 + (j % 2) * 70, y = 156 + Math.floor(j / 2) * 18, on = p.fallas[i] !== q;
          s += K.c(x, y, 5, on ? 'fG' : 'fz') + K.t(x + 9, y + 4, nom, 's', 'start');
          if (t > 0) s += K.f(t, aro(x, y, 8, 8, (ap !== q) === on ? 'lo' : 'lf'));
        });
        if (t > 0) s += K.f(t, K.t(c, 198, ap === p.fallas[i] ? 'igual a lo observado' : 'no coincide', `s ${ap === p.fallas[i] ? 'to' : 'tf'}`));
      });
      return s;
    },
  });

  // 6 · Arma una bacteria: cada pieza de la bandeja se sube para meterla; al comprobar se ve si sigue siendo una bacteria.
  const AB = [['mem', 'membrana'], ['adn', 'ADN suelto'], ['rib', 'ribosomas'], ['nuc', 'núcleo'], ['mit', 'mitocondrias']];
  const abX = i => 40 + i * 65;
  const abMal = (v, p) => AB.map(q => q[0]).find(k => R(v[k]) !== p.va[k]);
  XG.tacto('organelos-arma-bacteria', {
    guia: guia('Sube una pieza de la bandeja para meterla en la bacteria; bájala para sacarla.'),
    pie: 'Sube las piezas que lleva una bacteria.', alto: () => 234,
    ini: () => Object.fromEntries(AB.map(([k]) => [k, 0])),
    asas: () => AB.map(([k], i) => vert(k, 0, 1, 1, abX(i), 198, 166)),
    ok: (v, p) => !abMal(v, p),
    sol: p => ({ ...p.va }),
    texto: p => AB.filter(([k]) => p.va[k]).map(q => q[1]).join(', '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.r(58, 34, 224, 104, 'fa', 50) + (v.mem ? via('M110 34 H230 Q282 34 282 86 Q282 138 230 138 H110 Q58 138 58 86 Q58 34 110 34 Z', 'xl la gr') : via('M110 34 H230 Q282 34 282 86 Q282 138 230 138 H110 Q58 138 58 86 Q58 34 110 34 Z', 'xl lm d'));
      if (v.nuc) s += K.c(126, 86, 34, 'fv');
      if (v.adn) s += via('M104 80 C118 58 148 108 156 80 C166 54 134 60 136 88 C138 118 100 110 104 80 Z', 'xl lf');
      if (v.rib) s += ribos(K, [[84, 70], [176, 56], [196, 116], [236, 70], [252, 100], [90, 108]]);
      if (v.mit) s += mito(K, 216, 90, 1);
      s += K.l(14, 182, 326, 182, 'ls');
      AB.forEach(([k, nom], i) => { s += K.l(abX(i), 166, abX(i), 198, 'lr') + K.t(abX(i), 224, nom, `s${v[k] ? '' : ' tm'}`) + marca(K, f, abX(i), 150, v[k] === p.va[k], 4); });
      const mal = abMal(v, p);
      return s + K.f(f, K.t(170, 22, mal ? 'así no es una bacteria' : 'procariota: el ADN va suelto en el citoplasma', `s ${mal ? 'tf' : 'to'}`));
    },
    aviso: (v, p) => { const k = abMal(v, p); return k === 'nuc' ? 'Con el ADN guardado en un núcleo ya no sería una bacteria: mira cómo se llama la célula que no lo tiene.' : k === 'mit' ? 'La bacteria es una célula más sencilla: no tiene organelos envueltos en su propia membrana.' : 'Le falta algo que tiene toda célula: lo que la envuelve, sus instrucciones o quien arma las proteínas.'; },
    bien: () => 'Membrana, ADN suelto en el citoplasma y ribosomas; sin núcleo ni mitocondrias.',
  });

  // 7 · ¿Cuántas caben en fila? Se estira la fila y, al soltar, se acomoda de verdad a lo ancho de la célula.
  XG.suelta('organelos-fila-caben', {
    guia: guia('Estira la fila hasta el número que crees que cabe y suéltala: se acomoda a lo ancho.'),
    alto: 214, ms: 1700, pie: 'Estira la fila y suéltala.',
    asa: () => ({ min: 1, max: 16, paso: 1, ini: 1, cara: XG.asa.h, en: x => [30 + x * 18, 184], de: px => (px - 30) / 18 }),
    meta: t => t.W / t.b,
    dib(t, x, K, p, f) {
      const w = 290 * t.b / t.W, k = f > 0 ? Math.min(x, Math.ceil(x * f)) : 0;
      let s = K.t(24, 26, `${t.grande} · ${t.W} µm de ancho`, 's tm', 'start') + K.r(24, 36, 290, 54, 'fa', 12) + K.l(24, 98, 24, 108, 'lm') + K.l(314, 98, 314, 108, 'lm') + K.l(24, 103, 314, 103, 'lm');
      for (let i = 0; i < k; i++) { const x0 = 24 + i * w; if (x0 < 330) s += K.r(x0 + 1, 54, Math.max(1, Math.min(w, 334 - x0) - 2), 18, x0 + w > 314.5 ? 'ff' : 'fo', 6); }
      s += K.t(24, 130, `${t.chico} de ${t.b} µm`, 's tm', 'start');
      if (f === 0) for (let i = 0; i < x; i++) s += K.r(40 + i * 18 - 6, 144, 12, 8, 'fo', 4);
      s += K.l(48, 184, 318, 184, 'lm') + K.t(170, 208, `fila de ${x}`, 's');
      if (f >= 1) s += K.t(314, 124, `${x} × ${t.b} = ${x * t.b} µm`, `s ${x * t.b === t.W ? 'to' : 'tf'}`, 'end');
      return s;
    },
    falla: (t, x) => `Con ${x} en fila ocuparían ${x * t.b} µm, y el ancho es de ${t.W} µm.`,
    cuenta: t => `$${t.W} \\div ${t.b} = ${t.W / t.b}$`,
  });

  // ══════════════════════════════ icf-cn-organelos-2 · Respiración celular ══════════════════════════════

  // 1 · Entra, sale o no va: cada sustancia se corre a su lado de la mitocondria.
  const esY = i => 46 + i * 38;
  const esMal = (v, p) => p.sus.findIndex((q, i) => R(v[`s${i}`]) !== q[1]);
  XG.tacto('organelos-entra-sale', {
    guia: guia('Corre cada sustancia a «entra», a «sale» o déjala en «no va», según lo que pasa en la respiración.'),
    pie: 'Corre cada sustancia a su lado.', alto: () => 224,
    ini: p => Object.fromEntries(p.sus.map((_, i) => [`s${i}`, 0])),
    asas: p => p.sus.map((_, i) => desl(`s${i}`, -1, 1, 1, 204, 304, esY(i))),
    ok: (v, p) => esMal(v, p) < 0,
    sol: p => Object.fromEntries(p.sus.map((q, i) => [`s${i}`, q[1]])),
    texto: p => `entran ${p.sus.filter(q => q[1] < 0).map(q => q[0]).join(' y ')}; salen ${p.sus.filter(q => q[1] > 0).map(q => q[0]).join(' y ')}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = mito(K, 62, 112, 2.7) + K.t(62, 160, 'mitocondria', 's tm') + K.t(204, 22, 'entra', 's tm') + K.t(254, 22, 'no va', 's tm') + K.t(304, 22, 'sale', 's tm');
      p.sus.forEach(([nom, va], i) => {
        const y = esY(i), e = v[`s${i}`];
        s += K.t(128, y + 4, nom, 's', 'start') + K.l(204, y, 304, y, 'lm gr') + [204, 254, 304].map(x => K.l(x, y - 5, x, y + 5, 'lm')).join('');
        if (e) s += K.f(f, e < 0 ? K.ar(124, y, 100, 112 + (y - 112) * 0.35, 'la') : K.ar(100, 112 + (y - 112) * 0.35, 124, y, 'lo'));
        s += marca(K, f, 326, y, e === va, 4);
      });
      const ok = esMal(v, p) < 0;
      return s + K.f(f, K.t(62, 196, ok ? 'se carga ATP' : 'así no ocurre', `s ${ok ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const i = esMal(v, p); return i < 0 ? 'Revisa cada sustancia.' : p.sus[i][0] === 'luz' ? 'La respiración celular ocurre igual de día, de noche y dentro del cuerpo: piensa si ese ingrediente hace falta.' : `Revisa ${p.sus[i][0]}: piensa si la célula lo gasta, si queda como residuo o si no participa.`; },
    bien: () => 'La célula gasta glucosa y oxígeno; quedan dióxido de carbono y agua, y la energía se guarda en ATP.',
  });

  // 2 · El viaje de los gases: en cada frontera se apunta hacia dónde pasa el oxígeno y hacia dónde el CO₂; al lanzar, viajan.
  const GV = { b: [114, 226], y: { o: 82, c: 140 }, z: [60, 170, 280] };
  const gvFin = v => ({ o: v.o1 ? (v.o2 ? 2 : 1) : 0, c: v.c2 ? 2 : (v.c1 ? 1 : 0) });
  XG.ensayo('organelos-gases-viaje', {
    guia: guia('En cada frontera, corre la flecha hacia donde pasa ese gas. Después toca ▶ y míralos viajar.'),
    pie: 'Apunta las cuatro flechas y lanza.', alto: () => 234, ms: 2600,
    lanza: () => [170, 206],
    ini: () => ({ o1: 0, o2: 0, c1: 1, c2: 1 }),
    asas: () => ['o1', 'o2', 'c1', 'c2'].map(k => { const bx = GV.b[k[1] - 1], y = GV.y[k[0]]; return { k, min: 0, max: 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [bx + (v[k] > 0.5 ? 15 : -15), y], de: x => (x > bx ? 1 : 0) }; }),
    logra: v => v.o1 === 1 && v.o2 === 1 && v.c1 === 0 && v.c2 === 0,
    resultado: v => { const e = gvFin(rv(v)); return `${['El oxígeno no pasó del pulmón', 'El oxígeno se quedó en la sangre', 'El oxígeno llegó a la mitocondria'][e.o]} y ${['el CO₂ salió por el pulmón', 'el CO₂ se quedó en la sangre', 'el CO₂ no salió de la célula'][e.c]}.`; },
    sol: () => ({ o1: 1, o2: 1, c1: 0, c2: 0 }),
    texto: () => 'el oxígeno va del aire a la sangre y de la sangre a la célula; el CO₂ hace el camino contrario',
    aviso: () => 'Piensa dónde se gasta el oxígeno y dónde se produce el CO₂: cada gas viaja desde donde hay más hacia donde lo necesitan o lo botan.',
    bien: () => 'El oxígeno entra: aire, sangre, célula y mitocondria. El CO₂ sale: célula, sangre y aire que exhalas.',
    dib(v, K, p, t) {
      v = rv(v);
      const e = gvFin(v), u = tope(t * 2, 0, 2);
      let s = K.r(14, 30, 92, 150, 'fc', 12) + K.r(122, 30, 96, 150, 'ff', 12) + K.r(234, 30, 92, 150, 'fa', 12)
        + K.t(60, 22, 'aire del pulmón', 's tm') + K.t(170, 22, 'sangre', 's tm') + K.t(280, 22, 'célula muscular', 's tm') + mito(K, 286, 112, 1.1);
      ['o1', 'o2', 'c1', 'c2'].forEach(k => { const bx = GV.b[k[1] - 1], y = GV.y[k[0]], d = v[k] ? 1 : -1; s += K.ar(bx - 24 * d, y, bx + 24 * d, y, k[0] === 'o' ? 'la gr' : 'lf gr'); });
      const xo = 60 + Math.min(u, e.o) * 110, xc = 280 - Math.min(u, 2 - e.c) * 110;
      s += K.c(xo - 5, GV.y.o - 20, 5, 'fA') + K.c(xo + 5, GV.y.o - 20, 5, 'fA') + K.t(xo, GV.y.o - 30, 'O₂', 's ta')
        + K.c(xc - 8, GV.y.c + 22, 4, 'fF') + K.c(xc, GV.y.c + 22, 5, 'fk') + K.c(xc + 8, GV.y.c + 22, 4, 'fF') + K.t(xc, GV.y.c + 40, 'CO₂', 's tf');
      return s;
    },
  });

  // 3 · ¿Cuántas mitocondrias? Cada célula recibe ninguna, pocas o muchísimas según el trabajo que hace.
  const CM = { x: i => 50 + i * 80, niv: ['ninguna', 'pocas', 'muchísimas'], pos: [[], [[-9, -6], [10, 8]], [[-13, -12], [11, -13], [-15, 6], [13, 4], [-1, 17], [0, -1]]] };
  XG.tacto('organelos-cuantas-mitos', {
    guia: guia('Sube o baja el punto de cada célula para darle ninguna, pocas o muchísimas mitocondrias.'),
    pie: 'Dale mitocondrias a cada célula.', alto: () => 216,
    ini: p => Object.fromEntries(p.cel.map((_, i) => [`m${i}`, p.ini ? p.ini[i] : 1])),
    asas: p => p.cel.map((_, i) => vert(`m${i}`, 0, 2, 1, CM.x(i), 196, 156)),
    ok: (v, p) => p.cel.every((q, i) => v[`m${i}`] === q[1]),
    sol: p => Object.fromEntries(p.cel.map((q, i) => [`m${i}`, q[1]])),
    texto: p => p.cel.map(q => `${q[0]}: ${CM.niv[q[1]]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = '';
      p.cel.forEach(([nom, va], i) => {
        const x = CM.x(i), e = tope(v[`m${i}`], 0, 2);
        s += K.t(x, 22, nom, 's') + K.c(x, 72, 32, 'fa') + CM.pos[e].map(([a, b]) => mito(K, x + a, 72 + b, 0.5)).join('')
          + K.l(x, 156, x, 196, 'lr') + K.t(x, 126, CM.niv[e], `s ${f >= 1 ? (e === va ? 'to' : 'tf') : 'tm'}`);
        if (f > 0) s += K.f(f, aro(x, 72, 36, 36, e === va ? 'lo' : 'lf') + K.t(x, 142, e === va ? 'justo' : e < va ? 'le falta energía' : 'le sobran', `s ${e === va ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => `Acertaste ${p.cel.filter((q, i) => v[`m${i}`] === q[1]).length} de ${p.cel.length}. Compara cuánto trabaja cada célula y recuerda cuál pierde sus organelos al madurar.`,
    bien: () => 'Más trabajo, más mitocondrias; el glóbulo rojo maduro no tiene ninguna.',
  });

  // 4 · La pista: se lleva la bandera al minuto en que cambia de ritmo, para que el tanque de oxígeno quede justo en cero.
  const PO = { x: m => 30 + m * 26 };
  const poGasto = (p, c, m) => p.a[1] * Math.min(m, c) + p.b[1] * Math.max(0, m - c);
  XG.ensayo('organelos-pista-oxigeno', {
    guia: guia('Lleva la bandera al minuto en que cambia de ritmo y toca ▶: el tanque se gasta mientras avanza.'),
    pie: 'Pon la bandera del cambio de ritmo y lanza.', alto: () => 230, ms: 3000,
    lanza: () => [312, 206],
    ini: () => ({ c: 0 }),
    asas: p => [desl('c', 0, p.min, 1, PO.x(0), PO.x(p.min), 150)],
    logra: (v, p) => poGasto(p, v.c, p.min) === p.total,
    resultado: (v, p) => { const u = poGasto(p, R(v.c), p.min); return `Gastó ${u} porciones en los ${p.min} minutos: ${u > p.total ? `le faltaron ${u - p.total}` : u < p.total ? `le sobraron ${p.total - u}` : 'el tanque quedó justo en cero'}.`; },
    sol: p => ({ c: (p.b[1] * p.min - p.total) / (p.b[1] - p.a[1]) }),
    texto: p => `cambia de ritmo en el minuto ${(p.b[1] * p.min - p.total) / (p.b[1] - p.a[1])}`,
    aviso: p => 'Cada minuto que pasa de un ritmo al otro cambia el gasto en la misma cantidad: mira cuánto sobró o faltó y repártelo.',
    bien: (v, p) => `Todo el tiempo en «${p.b[0]}» gastaría ${p.b[1] * p.min}. Cada minuto en «${p.a[0]}» ahorra ${p.b[1] - p.a[1]}: para bajar a ${p.total} hacen falta ${(p.b[1] * p.min - p.total) / (p.b[1] - p.a[1])} minutos.`,
    lee: (v, p) => `$${p.a[1]} \\cdot ${R(v.c)} + ${p.b[1]} \\cdot ${p.min - R(v.c)} = ${poGasto(p, R(v.c), p.min)}$`,
    dib(v, K, p, t, mem) {
      const c = R(v.c), m = p.min * t, u = poGasto(p, c, m), queda = p.total - u, X = PO.x(m);
      let s = K.t(14, 24, `${p.a[0]}: ${p.a[1]} por minuto`, 's', 'start') + K.t(14, 42, `${p.b[0]}: ${p.b[1]} por minuto`, 's', 'start')
        + K.r(246, 14, 80, 46, 'fc', 8) + K.r(250, 18, 72 * tope(queda / p.total, 0, 1), 38, queda < 0 ? 'ff' : 'fa', 5) + K.t(286, 42, t > 0 ? (queda >= 0 ? `quedan ${R(queda)}` : `faltan ${R(-queda)}`) : `tanque: ${p.total}`, 's')
        + K.r(PO.x(0), 142, PO.x(c) - PO.x(0), 16, 'fa', 3) + K.r(PO.x(c), 142, PO.x(p.min) - PO.x(c), 16, 'fo', 3);
      if (c > 0) s += K.t((PO.x(0) + PO.x(c)) / 2, 134, p.a[0], 's ta');
      if (c < p.min) s += K.t((PO.x(c) + PO.x(p.min)) / 2, 134, p.b[0], 's to');
      for (let k = 0; k <= p.min; k++) s += K.l(PO.x(k), 158, PO.x(k), 164, 'lm') + (k % 2 ? '' : K.t(PO.x(k), 178, k, 's tm'));
      s += K.t(PO.x(p.min) + 10, 178, 'min', 's tm', 'start') + K.l(PO.x(c), 104, PO.x(c), 142, 'lm') + K.p([[PO.x(c), 104], [PO.x(c) + 14, 109], [PO.x(c), 114]], 'fF');
      mem.rastros.forEach((r, j) => { const cc = R(r.v.c); s += K.l(PO.x(cc), 164, PO.x(cc), 186 + j * 12, 'lm rastro') + K.t(PO.x(cc) + 4, 198 + j * 12, `${poGasto(p, cc, p.min)}`, 's tm', 'start'); });
      return s + bio(X, 96, 0.9, 'persona') + K.c(X, 124, 3, 'fk');
    },
  });

  // 5 · La regla del seis al revés: se ve el CO₂ que salió y se arma lo que entró y el agua que lo acompaña.
  const RS = { y: (u, m) => 182 - u / m * 128 };
  XG.tacto('organelos-regla-seis', {
    guia: guia('Sube la punta de cada barra hasta la cantidad de moléculas que entra o sale.'),
    pie: 'Sube las barras de glucosa, oxígeno y agua.', alto: () => 218,
    ini: () => ({ g: 0, o: 0, a: 0 }),
    asas: p => [vert('g', 0, p.gmax, 1, 50, RS.y(0, p.gmax), RS.y(p.gmax, p.gmax)), vert('o', 0, p.max, 2, 124, RS.y(0, p.max), RS.y(p.max, p.max)), vert('a', 0, p.max, 2, 292, RS.y(0, p.max), RS.y(p.max, p.max))],
    ok: (v, p) => v.g * 6 === p.co2 && v.o === p.co2 && v.a === p.co2,
    sol: p => ({ g: p.co2 / 6, o: p.co2, a: p.co2 }),
    texto: p => `${p.co2 / 6} glucosas y ${p.co2} de oxígeno; salen ${p.co2} de CO₂ y ${p.co2} de agua`,
    dib(v, K, p, f) {
      const g = R(v.g), o = R(v.o), a = R(v.a), usa = Math.min(g, Math.floor(o / 6)), sale = usa * 6;
      const barra = (x, u, m, cls, nom) => K.r(x - 15, RS.y(u, m), 30, 182 - RS.y(u, m), cls, 3) + K.t(x, 204, nom, 's tm') + K.t(x, RS.y(u, m) - 20, u, 's');
      let s = K.t(87, 20, 'entran', 's tm') + K.t(256, 20, 'salen', 's tm') + K.l(22, 182, 318, 182, 'lm')
        + barra(50, g, p.gmax, 'fg', 'glucosa') + barra(124, o, p.max, 'fa', 'oxígeno') + barra(220, p.co2, p.max, 'fz', 'CO₂') + barra(292, a, p.max, 'fc', 'agua')
        + mito(K, 172, 150, 0.9) + K.ar(150, 166, 194, 166, 'lm');
      const ok = sale === p.co2 && o === p.co2 && g * 6 === p.co2;
      const r = K.t(172, 74, `saldría CO₂: ${sale}`, `s ${sale === p.co2 ? 'to' : 'tf'}`) + K.t(172, 92, g > usa ? 'sobra glucosa' : o > usa * 6 ? 'sobra oxígeno' : 'nada sobra', `s ${ok ? 'to' : 'tf'}`)
        + K.t(172, 110, `agua: ${sale}`, `s ${a === sale && ok ? 'to' : 'tf'}`);
      return s + K.f(f, r);
    },
    aviso: (v, p) => { const usa = Math.min(v.g, Math.floor(v.o / 6)); return `Con lo que pusiste se gastarían ${usa} glucosas completas y saldrían ${usa * 6} de CO₂, no ${p.co2}. La receta es fija por cada glucosa.`; },
    bien: (v, p) => `${p.co2} ÷ 6 = ${p.co2 / 6} glucosas; con ellas van ${p.co2} de oxígeno y salen ${p.co2} de agua.`,
    lee: (v, p) => `$${p.co2} \\div 6 = ${p.co2 / 6}$`,
  });

  // 6 · Dos frascos: se escoge quién va adentro y si queda con aire o tapado; al lanzar sale lo que de verdad se produce.
  const FF = { cx: [95, 245], quien: ['levadura', 'músculo'], prod: (q, x) => (x ? (q ? 'lac' : 'alc') : 'res'), dice: { res: 'CO₂ y agua', alc: 'alcohol y CO₂', lac: 'ácido láctico' } };
  XG.ensayo('organelos-frascos-fermenta', {
    guia: guia('Baja la tapa para quitar el oxígeno y corre el punto para escoger qué va adentro. Luego toca ▶.'),
    pie: 'Arma los dos frascos y lanza.', alto: () => 252, ms: 2400,
    lanza: () => [170, 204],
    ini: () => ({ q0: 0, x0: 0, q1: 0, x1: 0 }),
    asas: () => FF.cx.flatMap((c, i) => [sitio(`x${i}`, [[c, 30], [c, 52]], { cara: XG.asa.v, inv: true }), sitio(`q${i}`, [[c - 28, 204], [c + 28, 204]], { cara: XG.asa.h, teclaH: true })]),
    logra: (v, p) => [0, 1].every(i => FF.prod(R(v[`q${i}`]), R(v[`x${i}`])) === p.metas[i]),
    resultado: v => `En el primero salió ${FF.dice[FF.prod(R(v.q0), R(v.x0))]} y en el segundo, ${FF.dice[FF.prod(R(v.q1), R(v.x1))]}.`,
    sol: p => Object.fromEntries(p.metas.flatMap((m, i) => [[`q${i}`, m === 'lac' ? 1 : 0], [`x${i}`, m === 'res' ? 0 : 1]])),
    texto: p => p.metas.map(m => ({ res: 'con oxígeno', alc: 'levadura sin oxígeno', lac: 'músculo sin oxígeno' }[m])).join('; '),
    aviso: () => 'Con oxígeno la glucosa se gasta completa. Sin oxígeno hay fermentación, y lo que queda depende de quién fermenta.',
    bien: () => 'Sin oxígeno, la levadura deja alcohol y CO₂ y el músculo deja ácido láctico; con oxígeno quedan CO₂ y agua.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      FF.cx.forEach((c, i) => {
        const q = v[`q${i}`], x = v[`x${i}`], pr = FF.prod(q, x), yt = x ? 52 : 30;
        s += K.t(c, 16, x ? 'sin oxígeno' : 'con oxígeno', 's tm') + K.r(c - 46, 56, 92, 106, 'fc', 10) + K.r(c - 42, 92, 84, 66, 'fa', 7) + K.r(c - 50, yt - 5, 100, 9, 'fz', 4);
        s += q ? [0, 1, 2, 3].map(j => K.r(c - 30, 128 + j * 6, 60, 4, 'ff', 2)).join('') : [[-20, 138], [-6, 146], [8, 136], [20, 146], [0, 132], [-14, 150]].map(([a, b]) => K.c(c + a, b, 5, 'fg')).join('');
        if (t > 0 && pr !== 'lac') s += burbujas(K, c, 126, 60, 7, t, 60);
        if (t > 0) s += K.f(t, K.t(c, 112, FF.dice[pr], `s ${pr === p.metas[i] ? 'to' : 'tf'}`));
        s += K.t(c, 178, `meta: ${FF.dice[p.metas[i]]}`, 's tg') + K.l(c - 28, 204, c + 28, 204, 'lm gr') + K.t(c - 28, 230, FF.quien[0], `s${q ? ' tm' : ''}`) + K.t(c + 28, 230, FF.quien[1], `s${q ? '' : ' tm'}`);
      });
      return s;
    },
  });

  // 7 · La bomba de oxígeno: se estira la cantidad y, al soltar, la reacción corre y se ve qué sobra.
  const BO = t => (t.g != null ? { max: 48, paso: 2, u: 5.5 } : { max: 8, paso: 1, u: 33 });
  XG.suelta('organelos-bomba-oxigeno', {
    guia: guia('Estira la barra hasta la cantidad justa y suéltala: la reacción corre y se ve si algo sobra.'),
    alto: 206, ms: 1800, pie: 'Estira la cantidad y suéltala.',
    asa: t => { const b = BO(t); return { min: 0, max: b.max, paso: b.paso, ini: 0, cara: XG.asa.h, en: x => [40 + x * b.u, 176], de: px => (px - 40) / b.u }; },
    meta: t => (t.g != null ? t.g * 6 : t.o / 6),
    dib(t, x, K, p, f) {
      const g = t.g != null ? t.g : x, o = t.g != null ? x : t.o, usa = Math.min(g, Math.floor(o / 6)), hechas = usa * f;
      let s = K.t(20, 24, `glucosa: ${g}`, 's', 'start') + K.t(20, 82, `oxígeno: ${o}`, 's', 'start') + mito(K, 296, 60, 1.4);
      for (let i = 0; i < g; i++) s += `<g opacity="${n(i < Math.floor(hechas) ? 0.15 : 1)}">${hex(K, 30 + i * 28, 46, 9, 'fg')}</g>`;
      for (let i = 0; i < o; i++) s += `<g opacity="${n(i < Math.floor(hechas) * 6 ? 0.15 : 1)}">${K.c(24 + i * 5.6, 96, 2.2, 'fA')}</g>`;
      s += K.l(40, 176, 40 + BO(t).max * BO(t).u, 176, 'lm') + K.t(20, 136, `salen CO₂ y agua: ${R(hechas) * 6} de cada uno`, 's tm', 'start');
      if (f >= 1) { const ok = g * 6 === o; s += K.t(320, 136, ok ? 'nada sobra' : o > usa * 6 ? `sobran ${o - usa * 6} de oxígeno` : `sobran ${g - usa} glucosas`, `s ${ok ? 'to' : 'tf'}`, 'end'); }
      return s;
    },
    falla: (t, x) => { const g = t.g != null ? t.g : x, o = t.g != null ? x : t.o, usa = Math.min(g, Math.floor(o / 6)); return o > usa * 6 && g === usa ? `Sobraron ${o - usa * 6} moléculas de oxígeno: cada glucosa usa siempre la misma cantidad.` : `Solo se gastaron ${usa} glucosas completas: para las demás no alcanzó el oxígeno.`; },
    cuenta: t => (t.g != null ? `$${t.g} \\cdot 6 = ${t.g * 6}$` : `$${t.o} \\div 6 = ${t.o / 6}$`),
  });

  // ══════════════════════════════ icf-cn-organelos-3 · Fotosíntesis ══════════════════════════════

  // Una mata sencilla con raíz: el suelo va en y = 140 y el tallo en x.
  const mata = (K, x, hoja = 'fo') => K.r(x - 46, 140, 92, 56, 'fz', 6) + K.l(x - 52, 140, x + 52, 140, 'lm')
    + via(`M${x} 140 C${x - 4} 110 ${x + 4} 90 ${x} 62`, 'xl lo gr') + via(`M${x} 142 C${x - 8} 160 ${x - 22} 166 ${x - 28} 184 M${x} 142 C${x + 2} 164 ${x + 14} 170 ${x + 20} 186 M${x} 142 V182`, 'xl lg')
    + via(`M${x} 100 C${x - 30} 96 ${x - 40} 74 ${x - 34} 62 C${x - 14} 66 ${x - 2} 82 ${x} 100 Z`, `xf ${hoja}`) + via(`M${x} 84 C${x + 30} 80 ${x + 40} 58 ${x + 34} 46 C${x + 14} 50 ${x + 2} 66 ${x} 84 Z`, `xf ${hoja}`);

  // 1 · Cada cosa por su puerta: se sube a la hoja, se baja a la raíz o se deja afuera.
  const PU = { x: [66, 108, 232, 274, 316] };
  const puMal = (v, p) => p.cos.findIndex((q, i) => R(v[`c${i}`]) !== q[1]);
  XG.tacto('organelos-puertas', {
    guia: guia('Sube cada cosa a la hoja si entra por ahí, bájala a la raíz o déjala en medio si no entra.'),
    pie: 'Sube o baja cada cosa a su puerta.', alto: () => 212,
    ini: p => Object.fromEntries(p.cos.map((_, i) => [`c${i}`, 0])),
    asas: p => p.cos.map((_, i) => vert(`c${i}`, -1, 1, 1, PU.x[i], 172, 64)),
    ok: (v, p) => puMal(v, p) < 0,
    sol: p => Object.fromEntries(p.cos.map((q, i) => [`c${i}`, q[1]])),
    texto: p => `por la hoja: ${p.cos.filter(q => q[1] > 0).map(q => q[0]).join(' y ')}; por la raíz: ${p.cos.filter(q => q[1] < 0).map(q => q[0]).join(' y ')}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = mata(K, 170) + K.t(4, 68, 'hoja', 's tm', 'start') + K.t(4, 122, 'no entra', 's tm', 'start') + K.t(4, 176, 'raíz', 's tm', 'start');
      p.cos.forEach(([nom, va], i) => {
        const x = PU.x[i], e = v[`c${i}`], y = 118 - e * 54;
        s += K.t(x, 30, nom, 's') + K.l(x, 64, x, 172, 'lr') + [64, 118, 172].map(q => K.l(x - 4, q, x + 4, q, 'lm')).join('');
        if (e) s += K.f(f, K.ar(x + (x < 170 ? 16 : -16), y, x < 170 ? 150 : 190, e > 0 ? 76 : 166, e === va ? 'lo' : 'lf'));
        s += marca(K, f, x, 46, e === va, 4);
      });
      return s;
    },
    aviso: (v, p) => { const i = puMal(v, p); return i < 0 ? 'Revisa cada cosa.' : `Revisa ${p.cos[i][0]}: piensa si está en el aire, si está en el suelo o si la planta lo fabrica ella misma.`; },
    bien: () => 'Por la hoja entran el CO₂ y la luz; por la raíz, el agua y las sales. La glucosa no entra: la planta la fabrica.',
  });

  // 2 · ¿Dónde se fabrica azúcar? Se predice en cada parte de la mata; al lanzar sale el sol y aparece la glucosa donde es.
  const DA = { y: i => 40 + i * 38 };
  XG.ensayo('organelos-donde-azucar', {
    guia: guia('Corre a la derecha el punto de cada parte que fabrica azúcar. Luego toca ▶: sale el sol.'),
    pie: 'Marca las partes que fabrican azúcar y lanza.', alto: () => 224, ms: 2400,
    lanza: () => [36, 196],
    ini: p => Object.fromEntries(p.partes.map((_, i) => [`f${i}`, 0])),
    asas: p => p.partes.map((_, i) => desl(`f${i}`, 0, 1, 1, 262, 306, DA.y(i))),
    logra: (v, p) => p.partes.every((q, i) => v[`f${i}`] === q.si),
    resultado: (v, p) => `Acertaste ${p.partes.filter((q, i) => R(v[`f${i}`]) === q.si).length} de las ${p.partes.length} partes: solo hay azúcar nueva donde hay cloroplastos y les llega luz.`,
    sol: p => Object.fromEntries(p.partes.map((q, i) => [`f${i}`, q.si])),
    texto: p => p.partes.filter(q => q.si).map(q => q.n).join(' y '),
    aviso: () => 'Hacen falta dos cosas a la vez: células verdes, con cloroplastos, y luz que les llegue. Revisa cada parte con las dos preguntas.',
    bien: () => 'Fabrican azúcar las partes verdes que reciben luz. La raíz y la papa no son verdes, y a la hoja tapada no le llega luz.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = sol(K, 40, 34, t > 0 ? 12 : 9) + K.r(84, 148, 110, 54, 'fz', 6) + K.l(78, 148, 200, 148, 'lm')
        + via('M134 148 C130 118 138 96 134 58', 'xl lo gr') + via('M134 150 C126 168 112 172 106 190 M134 150 V186', 'xl lg') + el(170, 180, 18, 12, 'fg')
        + via('M134 104 C104 100 94 78 100 66 C120 70 132 86 134 104 Z', 'xf fo') + via('M134 88 C164 84 174 62 168 50 C148 54 136 70 134 88 Z', 'xf fo') + K.r(140, 42, 40, 50, 'fz', 4);
      if (t > 0) s += K.f(t, [[92, 60], [84, 76], [112, 54]].map(([a, b]) => K.l(52, 40, a, b, 'lg d')).join(''));
      p.partes.forEach((q, i) => {
        const y = DA.y(i), e = v[`f${i}`];
        s += K.l(q.at[0], q.at[1], 226, y, 'lm') + K.c(q.at[0], q.at[1], 2.6, 'fk') + K.t(284, y - 14, q.n, 's') + K.l(262, y, 306, y, 'lm gr') + K.t(254, y + 4, 'no', 's tm', 'end') + K.t(314, y + 4, 'sí', 's tm', 'start');
        if (t > 0 && q.si) s += K.f(t, hex(K, q.at[0] - 8, q.at[1] - 6, 5, 'fG'));
        if (t >= 1) s += K.c(284, y + 14, 4, e === q.si ? 'fo' : 'ff');
      });
      return s;
    },
  });

  // 3 · La comparación justa: se arma el vaso B para que la diferencia con el A se deba solo a la luz.
  const CJ = { base: [24, 12, 6], luz: ['cerca', 'media', 'lejos'], tasa: v => [24, 12, 6][tope(R(v.l), 0, 2)] * (R(v.c) ? 0.25 : 1) * (R(v.r) + 1), dif: v => (R(v.l) ? 1 : 0) + R(v.c) + R(v.r) };
  const cjVaso = (K, c, ramas, co2, t, tasa, nom) => K.t(c, 30, nom, 's') + K.r(c - 28, 60, 56, 92, 'fa', 6)
    + Array.from({ length: ramas }, (_, j) => { const x = c - 8 + j * 16; return via(`M${x} 150 C${x - 5} 128 ${x + 5} 110 ${x} 86 M${x} 132 l-9 -7 M${x} 120 l9 -7 M${x} 106 l-9 -7 M${x} 96 l8 -6`, 'xl lo gr'); }).join('')
    + (co2 ? '' : K.t(c, 166, 'con CO₂', 's tm')) + (co2 ? K.t(c, 166, 'sin CO₂', 's tm') : '')
    + (t > 0 ? burbujas(K, c, 96, 34, tasa / 3, t, 40) + K.t(c, 50, `${R(tasa * t)}`, 'b') : '');
  XG.ensayo('organelos-comparacion-justa', {
    guia: guia('Mueve la lámpara del vaso B y decide su agua y sus ramas. Luego toca ▶ y cuenta las burbujas.'),
    pie: 'Arma el vaso B y lanza.', alto: () => 228, ms: 2600, vive: true,
    lanza: () => [60, 198],
    ini: () => ({ l: 0, c: 0, r: 0 }),
    asas: () => [sitio('l', [[236, 100], [270, 100], [304, 100]], { cara: XG.asa.h, teclaH: true }), sitio('c', [[150, 198], [192, 198]], { cara: XG.asa.h, teclaH: true }), sitio('r', [[250, 198], [296, 198]], { cara: XG.asa.h, teclaH: true })],
    logra: v => v.l > 0 && v.c === 0 && v.r === 0,
    resultado: v => { const d = CJ.dif(v); return `A dio 24 burbujas por minuto y B dio ${R(CJ.tasa(v))}. Entre los dos vasos ${d === 0 ? 'no cambió nada' : d === 1 ? 'cambió una sola cosa' : `cambiaron ${d} cosas`}.`; },
    sol: () => ({ l: 2, c: 0, r: 0 }),
    texto: () => 'el vaso B igual al A, pero con la lámpara más lejos',
    aviso: v => (CJ.dif(v) === 0 ? 'Los dos vasos quedaron idénticos: así no se puede ver el efecto de nada.' : 'Si cambian dos cosas a la vez, no se sabe cuál de las dos produjo la diferencia. Deja igual todo lo que no quieres probar.'),
    bien: () => 'Solo cambió la luz: por eso la diferencia de burbujas se le puede atribuir a ella. Más lejos, menos fotosíntesis.',
    dib(v, K, p, t, mem) {
      v = rv(v);
      const lx = [236, 270, 304][tope(v.l, 0, 2)], on = 0.75 + 0.25 * Math.sin((mem.reloj || 0) * 2);
      let s = cjVaso(K, 60, 1, 0, t, 24, 'vaso A') + cjVaso(K, 190, v.r + 1, v.c, t, CJ.tasa(v), 'vaso B')
        + `<g opacity="${n(on)}">${K.c(106, 100, 9, 'fG')}${K.c(lx, 100, 9, 'fG')}</g>` + K.l(96, 100, 90, 100, 'lg') + K.l(236, 118, 304, 118, 'lm') + [236, 270, 304].map(x => K.l(x, 114, x, 122, 'lm')).join('')
        + K.t(270, 136, `lámpara ${CJ.luz[tope(v.l, 0, 2)]}`, 's tm') + K.t(106, 136, 'cerca', 's tm')
        + K.l(150, 198, 192, 198, 'lm gr') + K.t(150, 220, 'con CO₂', `s${v.c ? ' tm' : ''}`) + K.t(194, 220, 'sin', `s${v.c ? '' : ' tm'}`)
        + K.l(250, 198, 296, 198, 'lm gr') + K.t(250, 220, '1 rama', `s${v.r ? ' tm' : ''}`) + K.t(298, 220, '2 ramas', `s${v.r ? '' : ' tm'}`);
      mem.rastros.forEach((r, j) => { s += K.t(334, 30 + j * 13, `B: ${R(CJ.tasa(r.v))}`, 's tm', 'end'); });
      return s;
    },
  });

  // 4 · El oxígeno del invernadero: dos banderas en la línea del día, la hora de más oxígeno y la de menos.
  const OD = { x: h => 26 + h * 12, o2: h => (h <= 6 ? 50 - 2 * h : h <= 18 ? 38 + 2 * (h - 6) : 62 - 2 * (h - 18)), y: o => 128 - (o - 36) * 2.1 };
  XG.tacto('organelos-oxigeno-dia', {
    guia: guia('Corre la bandera de arriba a la hora con más oxígeno y la de abajo a la hora con menos.'),
    pie: 'Corre las dos banderas por las horas del día.', alto: () => 232,
    ini: () => ({ mx: 0, mn: 24 }),
    asas: () => [desl('mx', 0, 24, 2, OD.x(0), OD.x(24), 160), desl('mn', 0, 24, 2, OD.x(0), OD.x(24), 198)],
    ok: (v, p) => v.mx === p.oscurece && v.mn === p.amanece,
    sol: p => ({ mx: p.oscurece, mn: p.amanece }),
    texto: p => `más oxígeno a las ${p.oscurece} horas, cuando oscurece; menos a las ${p.amanece}, cuando amanece`,
    dib(v, K, p, f) {
      const mx = R(v.mx), mn = R(v.mn);
      let s = K.r(OD.x(0), 16, OD.x(24) - OD.x(0), 22, 'fz', 4) + K.r(OD.x(p.amanece), 16, OD.x(p.oscurece) - OD.x(p.amanece), 22, 'fg', 4) + K.c(OD.x(12), 27, 6, 'fG') + K.c(OD.x(2), 27, 5, 'fc') + K.c(OD.x(22), 27, 5, 'fc')
        + K.r(60, 50, 220, 84, 'fc', 8) + [96, 146, 196, 246].map(x => bio(x, 112, 0.8, 'mata')).join('') + K.l(60, 134, 280, 134, 'lm');
      const curva = K.pl(Array.from({ length: 25 }, (_, h) => [OD.x(h), OD.y(OD.o2(h))]), 'la gr') + K.c(OD.x(mx), OD.y(OD.o2(mx)), 6, mx === p.oscurece ? 'fo' : 'ff') + K.c(OD.x(mn), OD.y(OD.o2(mn)), 6, mn === p.amanece ? 'fo' : 'ff')
        + K.t(334, 60, 'oxígeno del aire', 's ta', 'end');
      s += K.f(f, K.r(OD.x(0), 44, OD.x(24) - OD.x(0), 96, 'fc', 6) + curva);
      s += K.t(170, 151, 'más oxígeno', 's tm') + K.l(OD.x(0), 160, OD.x(24), 160, 'lm') + K.t(170, 189, 'menos oxígeno', 's tm') + K.l(OD.x(0), 198, OD.x(24), 198, 'lm');
      for (let h = 0; h <= 24; h += 6) s += K.l(OD.x(h), 204, OD.x(h), 210, 'lm') + K.t(OD.x(h), 226, `${h} h`, 's tm');
      return s;
    },
    aviso: v => (v.mx === 12 ? 'Al mediodía la fotosíntesis va más rápido, pero después la planta sigue soltando oxígeno mientras haya luz: el aire todavía no llega a su tope.' : 'Mientras hay luz el oxígeno del aire sigue subiendo, y mientras está oscuro sigue bajando: busca dónde termina cada tramo.'),
    bien: (v, p) => `Sube todo el día y llega a su tope al oscurecer, a las ${p.oscurece}; baja toda la noche hasta el amanecer, a las ${p.amanece}.`,
  });

  // 5 · El frasco sellado: plantas y peces hasta que el oxígeno ni suba ni baje.
  const FE = { neto: (v, p) => p.da * R(v.pl) - p.gasta * R(v.pe) };
  XG.ensayo('organelos-frasco-equilibrio', {
    guia: guia('Corre los dos puntos para poner plantas y peces en el frasco. Luego toca ▶ y mira el oxígeno.'),
    pie: 'Pon plantas y peces y lanza.', alto: () => 230, ms: 2600, vive: true,
    lanza: () => [312, 30],
    ini: () => ({ pl: 0, pe: 0 }),
    asas: p => [desl('pl', 0, p.max, 1, 30, 150, 196), desl('pe', 0, p.max, 1, 190, 310, 196)],
    logra: (v, p) => v.pl >= 1 && v.pe >= 1 && FE.neto(v, p) === 0,
    resultado: (v, p) => (R(v.pl) < 1 || R(v.pe) < 1 ? 'El frasco necesita plantas y peces a la vez para que haya un ciclo.' : `En una hora las plantas dieron ${p.da * R(v.pl)} de oxígeno y los peces gastaron ${p.gasta * R(v.pe)}: ${FE.neto(v, p) > 0 ? 'sobra y se acumula' : FE.neto(v, p) < 0 ? 'no alcanza y baja' : 'queda parejo'}.`),
    sol: p => ({ pl: p.gasta, pe: p.da }),
    texto: p => `${p.gasta} plantas y ${p.da} peces`,
    aviso: () => 'Lo que las plantas entregan en una hora tiene que ser igual a lo que los peces gastan en esa hora: iguala los dos totales.',
    bien: (v, p) => `${p.gasta} plantas dan ${p.gasta} × ${p.da} = ${p.da * p.gasta} y ${p.da} peces gastan ${p.da} × ${p.gasta} = ${p.da * p.gasta}: lo que unas fabrican, los otros lo gastan.`,
    dib(v, K, p, t, mem) {
      v = rv(v);
      const neto = FE.neto(v, p), niv = tope(0.5 + neto * t * 0.07, 0.04, 1), ola = Math.sin((mem.reloj || 0) * 2) * 2;
      let s = K.r(60, 36, 220, 136, 'fa', 26) + K.r(96, 28, 148, 10, 'fz', 4) + K.r(18, 44, 14, 120, 'fc', 4) + K.r(20, 46 + 116 * (1 - niv), 10, 116 * niv, niv < 0.3 ? 'ff' : 'fo', 3) + K.l(14, 104, 36, 104, 'lm') + K.t(25, 30, 'O₂', 's ta');
      for (let i = 0; i < v.pl; i++) s += bio(84 + i * 26, 150, 0.7, 'alga');
      for (let i = 0; i < v.pe; i++) s += bio(250 - (i % 2) * 44 - (i > 1 ? 20 : 0) + ola, (t > 0 && neto < 0 ? 62 : 80 + (i > 1 ? 32 : 0)) + (i % 2) * 14, 0.6, 'pez');
      if (t > 0 && v.pl) s += burbujas(K, 84 + (v.pl - 1) * 13, 130, 80, 2 * v.pl, t, 26 * v.pl);
      s += K.l(30, 196, 150, 196, 'lm') + K.t(90, 220, `plantas: ${v.pl}`, 's') + K.l(190, 196, 310, 196, 'lm') + K.t(250, 220, `peces: ${v.pe}`, 's');
      if (t >= 1) s += K.t(170, 186, neto > 0 ? 'el oxígeno sube' : neto < 0 ? 'el oxígeno baja' : 'el oxígeno no cambia', `s ${neto === 0 && v.pl && v.pe ? 'to' : 'tf'}`);
      return s;
    },
  });

  // 6 · La reserva de almidón: cuatro puntos de una gráfica, dos días de sol y dos a oscuras.
  const RA = { x: d => 52 + d * 62, y: u => 182 - u * 11 };
  const raVa = p => p.dias.reduce((l, d) => [...l, l[l.length - 1] + (d ? p.fab : 0) - p.resp], [p.r0]).slice(1);
  XG.tacto('organelos-reserva-almidon', {
    guia: guia('Sube o baja cada punto hasta la reserva de almidón que queda al final de ese día.'),
    pie: 'Arrastra los puntos de la gráfica.', alto: () => 206,
    ini: p => Object.fromEntries(p.dias.map((_, i) => [`d${i}`, p.r0])),
    asas: p => p.dias.map((_, i) => vert(`d${i}`, 0, p.max, 1, RA.x(i + 1), RA.y(0), RA.y(p.max))),
    ok: (v, p) => raVa(p).every((q, i) => v[`d${i}`] === q),
    sol: p => Object.fromEntries(raVa(p).map((q, i) => [`d${i}`, q])),
    texto: p => raVa(p).join(', '),
    dib(v, K, p, f) {
      const va = raVa(p), pts = [[RA.x(0), RA.y(p.r0)], ...p.dias.map((_, i) => [RA.x(i + 1), RA.y(v[`d${i}`])])];
      let s = '';
      for (let u = 0; u <= p.max; u += 3) s += K.l(RA.x(0), RA.y(u), RA.x(4), RA.y(u), u ? 'lr' : 'lm') + K.t(RA.x(0) - 8, RA.y(u) + 4, u, 's tm', 'end');
      p.dias.forEach((d, i) => {
        const x = (RA.x(i) + RA.x(i + 1)) / 2;
        s += (d ? K.c(x, 22, 7, 'fG') : K.r(x - 9, 14, 18, 16, 'fz', 3)) + K.t(x, 44, d ? 'sol' : 'a oscuras', 's tm') + K.l(RA.x(i + 1), RA.y(0), RA.x(i + 1), RA.y(p.max), 'lr') + K.t(RA.x(i + 1), 200, `día ${i + 1}`, 's tm');
      });
      s += K.pl(pts, 'la gr') + K.c(RA.x(0), RA.y(p.r0), 5, 'fk') + K.t(RA.x(0), 200, 'hoy', 's tm');
      return s + K.f(f, K.pl([[RA.x(0), RA.y(p.r0)], ...va.map((q, i) => [RA.x(i + 1), RA.y(q)])], 'lo d') + va.map((q, i) => K.c(RA.x(i + 1), RA.y(q), 4.5, R(v[`d${i}`]) === q ? 'fo' : 'ff')).join(''));
    },
    aviso: (v, p) => { const i = p.dias.findIndex((d, j) => !d && v[`d${j}`] === (j ? v[`d${j - 1}`] : p.r0)); return i >= 0 ? 'A oscuras la planta no fabrica, pero sus células siguen vivas y gastando: la reserva no puede quedarse quieta.' : v.d0 === p.r0 + p.fab ? 'Con sol la planta fabrica, pero ese mismo día también gasta en respirar: no todo lo fabricado llega a la reserva.' : 'Cada día haz la cuenta de ese día: lo que fabrica, si hay luz, menos lo que gasta en respirar, que es todos los días.'; },
    bien: (v, p) => `Con sol guarda ${p.fab} − ${p.resp} = ${p.fab - p.resp} cada día; a oscuras gasta ${p.resp} de la reserva: ${raVa(p).join(', ')}.`,
  });

  // 7 · La lámpara y el ritmo: se lleva la lámpara a una distancia y, al soltar, la planta burbujea a ese ritmo.
  const LR = { x: k => 70 + k * 40 };
  XG.suelta('organelos-lampara-ritmo', {
    guia: guia('Lleva la lámpara a la distancia que da ese ritmo y suéltala: la planta empieza a burbujear.'),
    alto: 212, ms: 2000, pie: 'Lleva la lámpara y suéltala.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 6, cara: XG.asa.h, en: x => [LR.x(x), 126], de: px => (px - 70) / 40 }),
    meta: (t, p) => p.tabla.findIndex(q => q * t.min === t.total) + 1,
    dib(t, x, K, p, f) {
      const tasa = x <= p.tabla.length ? p.tabla[x - 1] : 0, hay = tasa * t.min * f;
      let s = K.t(170, 20, 'burbujas por minuto según la distancia', 's tm') + p.tabla.map((q, i) => K.t(LR.x(i + 1), 40, q, 's') + K.t(LR.x(i + 1), 168, `${(i + 1) * 10}`, 's tm') + K.l(LR.x(i + 1), 146, LR.x(i + 1), 154, 'lm')).join('')
        + K.t(LR.x(6), 168, 'cm', 's tm') + K.l(LR.x(1), 150, LR.x(6), 150, 'lm') + K.r(16, 64, 46, 90, 'fa', 6) + via('M39 152 C34 130 44 112 39 88 M39 134 l-9 -7 M39 122 l9 -7 M39 108 l-9 -7', 'xl lo gr')
        + K.c(LR.x(x), 96, 10, x > p.tabla.length ? 'fz' : 'fG') + K.l(LR.x(x), 106, LR.x(x), 114, 'lm');
      if (f > 0 && tasa) s += burbujas(K, 39, 98, 30, tasa / 3, f, 30) + K.l(LR.x(x) - 14, 96, 66, 100, 'lg d');
      s += K.t(39, 56, f > 0 ? `${R(hay)}` : '0', 'b') + K.t(170, 198, `tiempo: ${t.min < 1 ? `${t.min * 60} s` : `${t.min} min`}`, 's');
      return s;
    },
    falla: (t, x, p) => (x > p.tabla.length ? 'Tan lejos la lámpara casi no alumbra la planta y no salen burbujas.' : `A ${x * 10} cm salen ${p.tabla[x - 1]} por minuto: en ese tiempo serían ${p.tabla[x - 1] * t.min}, no ${t.total}.`),
    cuenta: t => `$${t.total} \\div ${t.min} = ${t.total / t.min}$ por minuto`,
  });

  // ══════════════════════════════ icf-cn-organelos-4 · Alimento y enzimas ══════════════════════════════

  // Una cadena de piezas: 1 glucosas (hexágonos), 2 aminoácidos (círculos), 3 ácidos grasos con su glicerol.
  const pieza = (K, tipo, x, y, r = 7, cls) => (tipo === 1 ? hex(K, x, y, r, cls || 'fg') : tipo === 2 ? K.c(x, y, r - 1, cls || 'fv') : K.pl([[x - r, y - 3], [x - r / 2, y + 3], [x, y - 3], [x + r / 2, y + 3], [x + r, y - 3]], 'lf gr'));
  const cadena = (K, tipo, x0, y, k, paso = 19) => (tipo === 3
    ? K.r(x0 - 4, y - 16, 8, 32, 'ff', 3) + [-11, 0, 11].map(d => K.pl(Array.from({ length: 9 }, (_, i) => [x0 + 6 + i * 17, y + d + (i % 2 ? 3 : -3)]), 'lf gr')).join('')
    : K.l(x0, y, x0 + (k - 1) * paso, y, 'lm') + Array.from({ length: k }, (_, i) => pieza(K, tipo, x0 + i * paso, y)).join(''));

  // 1 · Las piezas de cada cadena: se corre el punto de cada molécula hasta la pieza con la que está armada.
  const PC = { x: e => 200 + e * 40, y: i => 66 + i * 58 };
  XG.tacto('organelos-piezas-cadena', {
    guia: guia('Corre el punto de cada molécula hasta la pieza con la que está armada: la cadena se dibuja sola.'),
    pie: 'Elige la pieza de cada molécula.', alto: () => 234,
    ini: p => Object.fromEntries(p.mol.map((_, i) => [`m${i}`, 0])),
    asas: p => p.mol.map((_, i) => desl(`m${i}`, 0, 3, 1, PC.x(0), PC.x(3), PC.y(i))),
    ok: (v, p) => p.mol.every((q, i) => v[`m${i}`] === q[1]),
    sol: p => Object.fromEntries(p.mol.map((q, i) => [`m${i}`, q[1]])),
    texto: p => p.mol.map(q => `${q[0]}: ${['', 'glucosas', 'aminoácidos', 'ácidos grasos y glicerol'][q[1]]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.t(PC.x(0), 28, '—', 's tm') + pieza(K, 1, PC.x(1), 24) + pieza(K, 2, PC.x(2), 24) + pieza(K, 3, PC.x(3), 24)
        + hex(K, 16, 218, 6, 'fg') + K.t(26, 222, 'glucosa', 's tm', 'start') + K.c(86, 218, 5, 'fv') + K.t(96, 222, 'aminoácido', 's tm', 'start') + pieza(K, 3, 170, 218, 6) + K.t(182, 222, 'ácidos grasos y glicerol', 's tm', 'start');
      p.mol.forEach(([nom, va], i) => {
        const y = PC.y(i), e = tope(v[`m${i}`], 0, 3);
        s += K.t(14, y - 22, nom, 's', 'start') + (e ? cadena(K, e, 20, y, 8) : K.l(14, y, 160, y, 'lm d')) + K.l(PC.x(0), y, PC.x(3), y, 'lm gr') + [0, 1, 2, 3].map(q => K.l(PC.x(q), y - 5, PC.x(q), y + 5, 'lm')).join('');
        s += K.f(f, K.t(334, y - 22, e === va ? 'así está armada' : 'es de otra molécula', `s ${e === va ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: (v, p) => `Acertaste ${p.mol.filter((q, i) => v[`m${i}`] === q[1]).length} de ${p.mol.length}. Cada molécula grande se arma con sus propias piezas: piensa qué queda al cortarla del todo.`,
    bien: () => 'El almidón es una cadena de glucosas; la proteína, de aminoácidos; y la grasa se arma con glicerol y ácidos grasos.',
  });

  // 2 · Sirve el plato: se suben las porciones y, al lanzar, las tres barras de nutrientes se llenan hasta donde dan.
  const SP = { x: i => 34 + i * 50, y: u => 202 - u * 20, bx: j => 204 + j * 48, by: u => 202 - u * 9, nut: ['carbos', 'proteínas', 'grasas'], let: ['C', 'P', 'G'] };
  const spTot = (v, p) => [0, 1, 2].map(j => p.com.reduce((a, c, i) => a + c.da[j] * R(v[`c${i}`]), 0));
  XG.ensayo('organelos-sirve-plato', {
    guia: guia('Sube cada alimento para servir más porciones. Luego toca ▶: las barras muestran lo que da tu plato.'),
    pie: 'Sirve las porciones y lanza.', alto: () => 234, ms: 2200,
    lanza: () => [166, 64],
    ini: p => Object.fromEntries(p.com.map((_, i) => [`c${i}`, 0])),
    asas: p => p.com.map((_, i) => vert(`c${i}`, 0, p.max, 1, SP.x(i), SP.y(0), SP.y(p.max))),
    logra: (v, p) => spTot(v, p).every((q, j) => q === p.meta[j]),
    resultado: (v, p) => { const q = spTot(v, p); return `Tu plato dio ${q[0]} de carbohidratos, ${q[1]} de proteínas y ${q[2]} de grasas.`; },
    sol: p => Object.fromEntries(p.va.map((q, i) => [`c${i}`, q])),
    texto: p => p.com.map((c, i) => `${p.va[i]} de ${c.n}`).join(', '),
    aviso: () => 'Empieza por el nutriente que viene de menos alimentos: ese fija una porción, y con ella se despejan las demás.',
    bien: (v, p) => `Con ${p.com.map((c, i) => `${p.va[i]} de ${c.n}`).join(', ')} salen justo ${p.meta.join(', ')}.`,
    dib(v, K, p, t, mem) {
      v = rv(v);
      const tot = spTot(v, p);
      let s = '';
      p.com.forEach((c, i) => {
        const x = SP.x(i), q = v[`c${i}`];
        s += K.t(14, 20 + i * 15, `${c.n}: ${c.da.map((d, j) => (d ? `${d} ${SP.let[j]}` : '')).filter(Boolean).join(' + ')}`, 's tm', 'start')
          + K.l(x, SP.y(0), x, SP.y(p.max), 'lr') + Array.from({ length: q }, (_, k) => K.r(x - 16, SP.y(k + 1) + 2, 32, 16, ['fg', 'ff', 'fo'][i % 3], 5)).join('') + K.t(x, 224, c.n, 's');
      });
      s += K.l(14, 202, 160, 202, 'lm') + K.l(186, 202, 326, 202, 'lm');
      SP.nut.forEach((nom, j) => {
        const x = SP.bx(j), u = tot[j] * t;
        s += K.r(x - 14, SP.by(16), 28, 202 - SP.by(16), 'fc', 3) + K.t(x, 224, nom, 's tm') + K.t(x, SP.by(16) - 8, SP.let[j], 's');
        mem.rastros.forEach(r => { const q = spTot(r.v, p)[j]; s += K.l(x - 14, SP.by(Math.min(q, 16)), x - 6, SP.by(Math.min(q, 16)), 'lm'); });
        if (t > 0) s += K.r(x - 14, SP.by(Math.min(u, 16)), 28, 202 - SP.by(Math.min(u, 16)), t >= 1 ? (tot[j] === p.meta[j] ? 'bien' : 'mal') : 'fa', 3) + K.t(x, Math.max(72, SP.by(Math.min(u, 16)) - 5), R(u), 's');
        s += K.l(x - 20, SP.by(p.meta[j]), x + 20, SP.by(p.meta[j]), 'lg gr');
      });
      return s;
    },
  });

  // 3 · El viaje de la proteína: tres marcas sobre el camino de la comida; al comprobar, la cadena lo recorre.
  const VD = { est: ['boca', 'estómago', 'intestino', 'sangre', 'célula'], x: e => 40 + e * 65, filas: [['a', 'empieza el corte', 122], ['b', 'quedan aminoácidos sueltos', 164], ['c', 'se arma una proteína nueva', 206]] };
  XG.tacto('organelos-viaje-digestion', {
    guia: guia('Corre cada marca hasta el lugar del camino donde ocurre lo que dice su rótulo.'),
    pie: 'Corre las tres marcas por el camino.', alto: () => 230, ms: 2400,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => VD.filas.map(([k, , y]) => desl(k, 0, 4, 1, VD.x(0), VD.x(4), y)),
    ok: (v, p) => v.a === p.va[0] && v.b === p.va[1] && v.c === p.va[2],
    sol: p => ({ a: p.va[0], b: p.va[1], c: p.va[2] }),
    texto: p => `empieza en ${VD.est[p.va[0]]}, quedan sueltos en ${VD.est[p.va[1]]} y se arma en ${VD.est[p.va[2]]}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.l(VD.x(0), 78, VD.x(4), 78, 'lm');
      VD.est.forEach((nom, e) => { s += K.r(VD.x(e) - 30, 64, 60, 28, e === 3 ? 'ff' : 'fc', 7) + K.t(VD.x(e), 83, nom, 's'); });
      VD.filas.forEach(([k, nom, y], i) => { s += K.t(8, y - 17, nom, 's tm', 'start') + K.l(VD.x(0), y, VD.x(4), y, 'lm') + [0, 1, 2, 3, 4].map(e => K.l(VD.x(e), y - 4, VD.x(e), y + 4, 'lm')).join('') + marca(K, f, 328, y - 21, v[k] === p.va[i], 4); });
      // La comida viaja: entera, en trozos, en piezas sueltas y vuelta a armar, según las marcas del estudiante.
      const e = f > 0 ? f * 4 : 0, X = VD.x(e), est = e >= v.c && v.c >= v.b && v.b >= v.a ? 3 : e >= v.b && v.b >= v.a ? 2 : e >= v.a ? 1 : 0;
      const hueco = est === 1 ? [0, 0, 5, 5, 5, 10, 10] : est === 2 ? [0, 5, 10, 15, 20, 25, 30] : [0, 0, 0, 0, 0, 0, 0];
      const x0 = tope(X - 30 - (est === 2 ? 15 : est === 1 ? 5 : 0), 6, 250);
      s += hueco.map((h, i) => (est === 2 || (est === 1 && (i === 2 || i === 5)) || i === 0 ? '' : K.l(x0 + (i - 1) * 9 + hueco[i - 1], 36, x0 + i * 9 + h, 36, 'lm')) + K.c(x0 + i * 9 + h, 36, 3.6, est === 3 ? 'fo' : 'fv')).join('');
      return s + K.t(X < 170 ? x0 + 96 : x0 - 8, 40, ['proteína entera', 'en trozos', 'aminoácidos sueltos', 'proteína nueva'][est], 's tm', X < 170 ? 'start' : 'end');
    },
    aviso: (v, p) => (v.a === 0 ? 'En la boca empieza a cortarse otra molécula, la del pan: busca dónde trabaja la enzima que corta proteínas.' : v.b > 2 ? 'Una molécula grande no puede pasar a la sangre: tiene que quedar en piezas pequeñas antes de cruzar la pared del intestino.' : v.b < v.a ? 'No pueden quedar piezas sueltas antes de que empiece el corte.' : v.c !== p.va[2] ? 'Ahí los aminoácidos todavía van de viaje: piensa quién los usa al final para fabricar lo suyo.' : 'Revisa el orden: cortar, soltar las piezas, pasar a la sangre y volver a armar.'),
    bien: () => 'El estómago empieza a cortar, en el intestino quedan aminoácidos sueltos que pasan a la sangre y cada célula arma con ellos sus proteínas.',
  });

  // 4 · Cada enzima con su molécula: una tabla de enzimas y tres tubos; al lanzar, se corta solo lo que encaja.
  const EE = { enz: ['sin enzima', 'lactasa', 'sacarasa', 'proteasa', 'lipasa'], x: j => 124 + j * 80, y: i => 62 + i * 25 };
  XG.ensayo('organelos-enzima-encaja', {
    guia: guia('En la columna de cada tubo, sube o baja el punto hasta la enzima que le pones. Luego toca ▶.'),
    pie: 'Elige la enzima de cada tubo y lanza.', alto: () => 244, ms: 2200,
    lanza: () => [40, 212],
    ini: p => Object.fromEntries(p.tub.map((_, j) => [`e${j}`, 0])),
    asas: p => p.tub.map((_, j) => ({ k: `e${j}`, min: 0, max: 4, paso: 1, inv: true, cara: XG.asa.v, en: v => [EE.x(j), EE.y(v[`e${j}`])], de: (x, y) => (y - EE.y(0)) / 25 })),
    logra: (v, p) => p.tub.every((q, j) => v[`e${j}`] === q[2]),
    resultado: (v, p) => { const k = p.tub.filter((q, j) => R(v[`e${j}`]) === q[2]); return `Se ${k.length === 1 ? 'cortó 1' : `cortaron ${k.length}`} de las 3 moléculas${k.length ? `: ${k.map(q => q[1]).join(' y ')}` : ''}. Las demás siguen enteras.`; },
    sol: p => Object.fromEntries(p.tub.map((q, j) => [`e${j}`, q[2]])),
    texto: p => p.tub.map(q => `${q[1]}: ${EE.enz[q[2]]}`).join('; '),
    aviso: () => 'Cada enzima encaja con una sola clase de molécula, y muchas llevan en el nombre la molécula que cortan.',
    bien: () => 'La lactasa corta lactosa, la sacarasa corta sacarosa y la proteasa corta proteínas: el nombre termina en -asa.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      EE.enz.forEach((nom, i) => { s += K.l(84, EE.y(i), 316, EE.y(i), 'ls') + K.t(10, EE.y(i) + 4, nom, 's', 'start'); });
      p.tub.forEach(([en, mol, va], j) => {
        const x = EE.x(j), e = tope(v[`e${j}`], 0, 4), corta = e === va, g = t > 0 && corta ? t * 5 : 0;
        s += K.t(x, 20, en, 's') + K.t(x, 36, mol, 's tm') + K.l(x, 50, x, 172, 'lr') + K.c(x, EE.y(e), 4, 'fA')
          + K.r(x - 37, 192, 74, 40, t >= 1 ? (corta ? 'bien' : 'mal') : 'fc', 8)
          + [0, 1, 2, 3, 4].map(i => (i && !g ? K.l(x - 22 + (i - 1) * 11, 206, x - 22 + i * 11, 206, 'lm') : '') + pieza(K, va === 3 ? 2 : 1, x - 22 + i * 11 + (i - 2) * g * 0.5, 206, 5)).join('')
          + (t > 0 && e ? K.sec(x - 30 + t * 50, 222, 7, 30, 330, 'fa') : '') + (t >= 1 ? K.t(x, 226, corta ? 'cortada' : 'entera', `s ${corta ? 'to' : 'tf'}`) : '');
      });
      return s;
    },
  });

  // 5 · Los tubos y el yodo: según la historia de cada tubo, cuánto corta ahora su enzima.
  const TY = { x: i => 50 + i * 80, niv: ['no corta', 'corta poco', 'corta mucho'] };
  XG.tacto('organelos-tubos-yodo', {
    guia: guia('Sube el punto de cada tubo según cuánto almidón corta ahora su enzima: nada, poco o mucho.'),
    pie: 'Sube o baja el punto de cada tubo.', alto: () => 228,
    ini: p => Object.fromEntries(p.tub.map((_, i) => [`t${i}`, p.ini ? p.ini[i] : 0])),
    asas: p => p.tub.map((_, i) => vert(`t${i}`, 0, 2, 1, TY.x(i), 198, 162)),
    ok: (v, p) => p.tub.every((q, i) => v[`t${i}`] === q.va),
    sol: p => Object.fromEntries(p.tub.map((q, i) => [`t${i}`, q.va])),
    texto: p => p.tub.map(q => `${q.h.join(' ')}: ${TY.niv[q.va]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = '';
      p.tub.forEach((q, i) => {
        const x = TY.x(i), e = tope(v[`t${i}`], 0, 2);
        s += K.t(x, 18, q.h[0], 's') + K.t(x, 33, q.h[1], 's tm') + K.r(x - 13, 44, 26, 96, 'fc', 12) + K.r(x - 10, 70, 20, 67, ['fz', 'fv', 'fa'][e], 9)
          + K.l(x, 162, x, 198, 'lr') + K.t(x, 220, TY.niv[e], `s ${f >= 1 ? (e === q.va ? 'to' : 'tf') : 'tm'}`);
        // Al comprobar: la enzima de ese tubo, entera (con su muesca) o deformada por el calor.
        s += K.f(f, (q.va ? K.sec(x, 56, 8, 35, 325, 'fa') : via(`M${x - 8} 54 q4 -8 9 -2 q7 -3 5 5 q3 7 -6 5 q-9 3 -8 -8 Z`, 'xf ff')) + aro(x, 92, 20, 54, e === q.va ? 'lo' : 'lf'));
      });
      return s + K.t(170, 152, 'con yodo: oscuro = queda almidón · claro = ya se cortó', 's tm');
    },
    aviso: (v, p) => `Acertaste ${p.tub.filter((q, i) => v[`t${i}`] === q.va).length} de ${p.tub.length} tubos. Frenar y dañar no es lo mismo: revisa qué le hizo a la forma de la enzima la historia de cada tubo.`,
    bien: () => 'El frío solo la frena y a 37 °C vuelve a trabajar; la que hirvió perdió su forma y ya no corta, aunque se enfríe.',
  });

  // 6 · El pH y el baño: dos enzimas en el mismo baño de agua; se ajusta el pH de cada tubo y la temperatura.
  const PH = { cx: [80, 200], T: [5, 20, 37, 60, 90], fT: [0.3, 0.6, 1, 0.2, 0], x: (c, h) => c - 50 + (h - 1) * 100 / 12, ty: k => 172 - k * 30,
    fa: h => (h <= 3 ? 1 : h <= 5 ? 0.4 : 0), fb: h => (h >= 6 && h <= 8 ? 1 : h === 5 || h === 9 ? 0.4 : 0) };
  const phAct = v => { const fT = PH.fT[tope(R(v.T), 0, 4)]; return [PH.fa(R(v.a)) * fT, PH.fb(R(v.b)) * fT]; };
  XG.ensayo('organelos-ph-bano', {
    guia: guia('Corre el pH de cada tubo y sube o baja la temperatura del baño. Luego toca ▶ y mira cuánto cortan.'),
    pie: 'Ajusta los dos pH y la temperatura, y lanza.', alto: () => 242, ms: 2400,
    lanza: () => [300, 216],
    ini: () => ({ a: 7, b: 7, T: 0 }),
    asas: () => [desl('a', 1, 13, 1, PH.x(80, 1), PH.x(80, 13), 178), desl('b', 1, 13, 1, PH.x(200, 1), PH.x(200, 13), 178), vert('T', 0, 4, 1, 300, PH.ty(0), PH.ty(4))],
    logra: v => phAct(v).every(q => q === 1),
    resultado: v => { const q = phAct(v); return `La pepsina cortó el ${R(q[0] * 100)} % de lo que puede y la amilasa, el ${R(q[1] * 100)} %.`; },
    sol: () => ({ a: 2, b: 7, T: 2 }),
    texto: () => 'pepsina en medio muy ácido, amilasa en medio neutro y el baño a 37 °C',
    aviso: () => 'Cada enzima trabaja mejor en el medio del lugar del cuerpo donde actúa, y las dos son del cuerpo humano: piensa en su temperatura.',
    bien: () => 'La pepsina trabaja en el estómago, muy ácido (pH cerca de 2); la amilasa, en la boca, casi neutra (pH 7); y las dos a 37 °C.',
    dib(v, K, p, t) {
      v = rv(v);
      const act = phAct(v), k = tope(v.T, 0, 4);
      let s = K.r(20, 96, 250, 52, 'fa', 8) + K.t(145, 160, 'baño de agua', 's tm');
      PH.cx.forEach((c, i) => {
        const h = i ? v.b : v.a, a = act[i] * t;
        s += K.t(c, 18, i ? 'amilasa' : 'pepsina', 's') + K.t(c, 33, i ? 'con pan' : 'con clara de huevo', 's tm') + K.r(c - 17, 42, 34, 96, 'fc', 14) + K.r(c - 13, 64, 26, 70, 'fz', 10) + K.r(c - 13, 64, 26, 70 * a, 'fc', 10)
          + K.l(PH.x(c, 1), 178, PH.x(c, 13), 178, 'lm gr') + K.l(PH.x(c, 7), 172, PH.x(c, 7), 184, 'lm') + K.t(PH.x(c, 1), 204, 'ácido', 's tf', 'start') + K.t(PH.x(c, 13), 204, 'básico', 's ta', 'end') + K.t(c, 226, `pH ${h}`, 's');
        if (t >= 1) s += K.t(c, 56, `${R(act[i] * 100)} %`, `s ${act[i] === 1 ? 'to' : 'tf'}`);
      });
      s += K.r(294, PH.ty(4) - 6, 12, PH.ty(0) - PH.ty(4) + 12, 'fc', 6) + K.r(297, PH.ty(k), 6, PH.ty(0) - PH.ty(k) + 6, 'fF', 3) + PH.T.map((q, j) => K.l(286, PH.ty(j), 292, PH.ty(j), 'lm') + K.t(282, PH.ty(j) + 4, q, 's tm', 'end')).join('') + K.t(300, 30, '°C', 's tm');
      return s;
    },
  });

  // 7 · Los cortes de la enzima: se estira el tiempo y, al soltar, la enzima recorre la cadena cortando.
  XG.suelta('organelos-enzima-cortes', {
    guia: guia('Estira el tiempo hasta los segundos justos y suéltalo: la enzima corre por la cadena cortando.'),
    alto: 208, ms: 2000, pie: 'Estira el tiempo y suéltalo.',
    asa: () => ({ min: 0, max: 10, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 26, 176], de: px => (px - 40) / 26 }),
    meta: t => (t.n - 1) / t.v,
    dib(t, x, K, p, f) {
      const d = 290 / (t.n - 1), cortes = Math.min(t.n - 1, Math.floor(t.v * x * f + 1e-9)), xe = 24 + Math.min(t.v * x * f, t.n - 1) * d;
      let s = K.t(20, 24, `cadena de ${t.n} piezas · ${t.v} cortes por segundo`, 's tm', 'start');
      for (let i = 0; i < t.n; i++) s += (i && i > cortes ? K.l(24 + (i - 1) * d, 70, 24 + i * d, 70, 'lm') : '') + K.c(24 + i * d, 70 + (i <= cortes && f > 0 && i % 2 ? 5 : 0), Math.min(6, d * 0.36), i <= cortes && f > 0 ? 'fo' : 'fv');
      s += K.sec(xe, 96, 10, 60, 120 + 300, 'fa') + K.t(xe, 122, 'enzima', 's ta');
      for (let k = 0; k <= 10; k++) s += K.l(40 + k * 26, 170, 40 + k * 26, 182, 'lm') + (k % 2 ? '' : K.t(40 + k * 26, 200, k, 's tm'));
      s += K.l(40, 176, 300, 176, 'lm') + K.t(324, 200, 's', 's tm') + K.t(320, 148, `${n(x * f)} s`, 's', 'end');
      if (f >= 1) s += K.t(20, 148, t.v * x === t.n - 1 ? `${cortes} cortes: todas sueltas, justo` : t.v * x < t.n - 1 ? `faltaron ${t.n - 1 - t.v * x} cortes` : `terminó antes: sobraron ${n(x - (t.n - 1) / t.v)} s`, `s ${t.v * x === t.n - 1 ? 'to' : 'tf'}`, 'start');
      return s;
    },
    falla: (t, x) => (t.v * x < t.n - 1 ? `En ${x} s alcanza a hacer ${t.v * x} cortes y todavía quedan piezas pegadas.` : `En ${x} s podría hacer ${t.v * x} cortes, pero la cadena no necesita tantos: sobra tiempo.`),
    cuenta: t => `$(${t.n} - 1) \\div ${t.v} = ${(t.n - 1) / t.v}$ s`,
  });

  return { RC, AV, AB };
})();
;
//#archivo js/games/cn-reacciones.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-reacciones» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNREA = (() => {
  const R = x => Math.round(x);
  const r1 = x => Math.round(x * 10) / 10;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = (texto, esc = 'drag') => [[esc, texto, { tile: '●', slot: 'ahí' }]];

  // ── Rieles: una regla horizontal con su ficha, su rótulo a la izquierda y, a la derecha, lo que puso el estudiante.
  const rx = (r, x) => r.x0 + (x - r.min) / (r.max - r.min) * r.w;
  const rd = (r, px) => r.min + (px - r.x0) / r.w * (r.max - r.min);
  const asaH = (k, r) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => rd(r, x) });
  const riel = (K, r, etq, val) => {
    let s = K.t(r.x0 - 12, r.y + 4, etq, 's tm', 'end') + K.l(r.x0, r.y, r.x0 + r.w, r.y, 'lm gr');
    for (let q = r.min; q <= r.max + 1e-9; q += r.marca || r.paso || 1) s += K.l(rx(r, q), r.y - 3, rx(r, q), r.y + 3, 'lm');
    return s + K.t(r.x0 + r.w + 12, r.y + 4, val, 's ta', 'start');
  };

  // ── Moléculas: los átomos grandes en fila con su letra y los hidrógenos alrededor (bolitas claras).
  const AT = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Fe: 'fv', Mg: 'fo', Na: 'fg' };
  const mol = (K, x, y, at, e = 1, letra = true) => {
    const big = [], h = [];
    at.forEach(([el, n]) => { for (let i = 0; i < n; i++) (el === 'H' ? h : big).push(el); });
    if (!big.length) big.push(...h.splice(0));
    const w = (big.length - 1) * 12 * e;
    let s = '';
    h.forEach((_, i) => { const a = (i + 0.5) / h.length * 2 * Math.PI + 0.6; s += K.c(x + Math.cos(a) * (w / 2 + 10 * e), y + Math.sin(a) * 11 * e, 3.6 * e, 'fc'); });
    big.forEach((el, i) => { s += K.c(x - w / 2 + i * 12 * e, y, 6.8 * e, AT[el] || 'fc') + (letra ? K.t(x - w / 2 + i * 12 * e, y + 4, el, 's') : ''); });
    return s;
  };
  const cuenta = (lado, ks) => { const t = {}; lado.forEach(([, at], i) => at.forEach(([el, n]) => { t[el] = (t[el] || 0) + n * ks[i]; })); return t; };
  const dice = t => Object.keys(t).map(el => `${el}: ${r1(t[el])}`).join(' · ');

  // ── La balanza de dos platos: `ang` en grados (positivo: baja la izquierda). Lo de cada plato se dibuja desde (0, 0).
  const balanza = (K, cx, cy, L, ang, izq, der, pie = 84) => {
    const a = ang * Math.PI / 180, dx = L * Math.cos(a), dy = L * Math.sin(a);
    const plato = (x, y, inner) => K.l(x, y, x, y + 14, 'lm') + `<g transform="translate(${K.n(x)} ${K.n(y + 14)})">${inner}</g>`;
    return K.p([[cx - 9, cy + pie], [cx + 9, cy + pie], [cx + 3, cy], [cx - 3, cy]], 'fz') + K.l(cx - 30, cy + pie, cx + 30, cy + pie, 'gr')
      + K.l(cx - dx, cy + dy, cx + dx, cy - dy, 'gr') + K.c(cx, cy, 4, 'fk') + plato(cx - dx, cy + dy, izq) + plato(cx + dx, cy - dy, der);
  };
  const burbujas = (K, x, y, alto, reloj, n = 4, cls = 'fn') => Array.from({ length: n }, (_, i) => { const u = ((reloj || 0) * 0.5 + i / n) % 1; return K.c(x + Math.sin(i * 2.3 + u * 5) * 5 + (i % 2 ? 6 : -6), y - u * alto, 2 + (i % 3), cls); }).join('');
  const sello = (K, x, y, w, ok, txt) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, txt, 's');

  // ══ icf-cn-reacciones-1 · Reacciones y conservación ══

  // ¿Misma sustancia o sustancia nueva? Cada caso trae una señal a la vista (burbujas, color…) y una ficha que se lleva a un lado.
  // La trampa: una señal no es prueba (el agua que hierve burbujea y sigue siendo agua). Al comprobar se ve qué había al final.
  const MN = { y: i => 62 + i * 44, x: v => 262 + (v - 1) * 46 };
  XG.tacto('reacciones-misma-o-nueva', {
    guia: G('Lleva la ficha de cada caso a «misma» o a «nueva», según lo que queda al final.'),
    pie: 'Lleva cada ficha a un lado.', alto: p => 52 + p.casos.length * 44, vive: true,
    ini: p => Object.fromEntries(p.casos.map((_, i) => [`c${i}`, 1])),
    asas: p => p.casos.map((_, i) => ({ k: `c${i}`, min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [MN.x(v[`c${i}`]), MN.y(i)], de: x => 1 + (x - 262) / 46 })),
    ok: (v, p) => p.casos.every((c, i) => v[`c${i}`] === (c.n ? 2 : 0)),
    sol: p => Object.fromEntries(p.casos.map((c, i) => [`c${i}`, c.n ? 2 : 0])),
    texto: p => p.casos.map(c => `${c.t}: ${c.n ? 'sustancia nueva' : 'la misma sustancia'}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = K.t(262, 16, 'la sustancia es…', 's tm') + K.t(216, 32, 'la misma', 's') + K.t(308, 32, 'nueva', 's');
      p.casos.forEach((c, i) => {
        const y = MN.y(i), x = v[`c${i}`], bien = x === (c.n ? 2 : 0);
        s += K.r(8, y - 19, 324, 38, 'fc', 8) + K.t(18, y - 2, c.t, '', 'start') + K.t(18, y + 13, f > 0.5 ? c.fin : c.s, `s ${f > 0.5 ? (c.n ? 'tf' : 'ta') : 'tm'}`, 'start')
          + K.l(216, y, 308, y, 'lm gr') + K.c(216, y, 3, 'fM') + K.c(308, y, 3, 'fM');
        if (c.burb && f < 0.5) s += burbujas(K, 186, y + 14, 26, (mem.reloj || 0) + i, 3);
        if (f >= 1) s += K.c(MN.x(x), y, 15, bien ? 'bien' : 'mal') + K.t(MN.x(x), y + 4, bien ? '✓' : '✗', 's');
        else if (f > 0) s += K.c(MN.x(x), y, 11, 'fa');
      });
      return s;
    },
    aviso(v, p) {
      const i = p.casos.findIndex((c, j) => v[`c${j}`] !== (c.n ? 2 : 0)), c = p.casos[Math.max(0, i)];
      if (v[`c${Math.max(0, i)}`] === 1) return `Te faltó decidir «${c.t}»: pregúntate si al final hay una sustancia que antes no estaba.`;
      return c.n ? `En «${c.t}» lo que queda ya no se comporta como lo que había: mira si apareció algo con otras propiedades.`
        : `En «${c.t}» hay una señal, pero una señal no es prueba: lo que queda al final, ¿es otra sustancia o la misma en otra forma?`;
    },
    bien: () => 'Burbujas, color o calor son pistas. La prueba es que al final haya una sustancia que antes no estaba.',
  });

  // Contar átomos: se ponen moléculas de dos sustancias hasta tener justo los átomos pedidos. Coeficiente (cuántas moléculas) por
  // subíndice (cuántos átomos en cada una). Los totales no se ven hasta comprobar.
  const CA = { a: { x0: 124, w: 140, y: 190 }, b: { x0: 124, w: 140, y: 220 } };
  const caR = (p, k) => ({ ...CA[k], min: 0, max: p.max });
  const caTot = (v, p) => cuenta(p.mols.map(m => [m.f, m.at]), [v.a, v.b]);
  XG.tacto('reacciones-cuenta-atomos', {
    guia: G('Mueve las dos fichas: cada una pone o quita moléculas de su sustancia.'),
    pie: 'Pon moléculas de cada sustancia.', alto: () => 242,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map(k => asaH(k, caR(p, k))),
    ok: (v, p) => { const t = caTot(v, p); return Object.keys(p.meta).every(el => t[el] === p.meta[el]); },
    sol: p => p.sol, texto: p => `${p.sol.a} de ${p.mols[0].f} y ${p.sol.b} de ${p.mols[1].f}`,
    dib(v, K, p, f) {
      const t = caTot(v, p);
      let s = K.t(170, 18, `Meta: ${Object.keys(p.meta).map(el => `${p.meta[el]} átomos de ${el}`).join(' y ')}`, 's tg');
      p.mols.forEach((m, j) => {
        const x0 = 12 + j * 162, n = R(j ? v.b : v.a);
        s += K.r(x0, 28, 154, 132, 'fc', 8) + K.t(x0 + 77, 154, m.f, 's tm');
        for (let i = 0; i < n; i++) s += mol(K, x0 + 40 + (i % 2) * 74, 50 + Math.floor(i / 2) * 34, m.at, 1);
        s += riel(K, caR(p, j ? 'b' : 'a'), m.f, `${n}`);
      });
      if (f > 0) s += K.f(f, sello(K, 170, 174, 190, Object.keys(p.meta).every(el => t[el] === p.meta[el]), `tienes ${dice(t)}`));
      return s;
    },
    aviso(v, p) {
      const t = caTot(v, p), el = Object.keys(p.meta).find(e => t[e] !== p.meta[e]) || Object.keys(p.meta)[0], m = p.mols.filter(q => q.at.some(a => a[0] === el));
      return `De ${el} tienes ${r1(t[el] || 0)}: ${m.length > 1 ? `está en las dos sustancias, así que se suman los de ${m[0].f} y los de ${m[1].f}` : `solo lo trae ${m[0].f}, y cada molécula trae los que dice su subíndice`}.`;
    },
    bien: (v, p) => `Moléculas por subíndice: ${p.mols.map((m, j) => m.at.map(([el, n]) => `${j ? v.b : v.a} × ${n} ${el}`).join(', ')).join('; ')}.`,
  });

  // La balanza de átomos: se arma la ecuación con tres coeficientes y se suelta el seguro. Si a un lado hay más átomos, se inclina.
  // Nivelada con números más grandes de la cuenta no vale: se pide la receta más pequeña.
  const TR = (p, i, n = 3) => ({ x0: 104, w: 160, y: (n === 3 ? 176 : 190) + i * 26, min: 1, max: p.max[i] || p.max });
  const baKs = v => [v.k0, v.k1, v.k2];
  const baLados = (v, p) => { const ks = baKs(v), ni = p.izq.length; return [cuenta(p.izq, ks.slice(0, ni)), cuenta(p.der, ks.slice(ni))]; };
  const baIgual = (v, p) => { const [a, b] = baLados(v, p); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(el => a[el] === b[el]); };
  const baPeso = (t, p) => Object.keys(t).reduce((s, el) => s + t[el] * (p.masa[el] || 1), 0);
  XG.ensayo('reacciones-balanza-atomos', {
    guia: G('Mueve cuántas moléculas hay de cada sustancia y toca ▶: se suelta la balanza.'),
    pie: 'Arma la ecuación y suelta la balanza.', alto: () => 248, ms: 1700, intentos: 3,
    lanza: () => [310, 202],
    ini: () => ({ k0: 1, k1: 1, k2: 1 }),
    asas: p => [0, 1, 2].map(i => asaH(`k${i}`, TR(p, i))),
    logra: (v, p) => baKs(v).every((k, i) => k === p.sol[i]),
    resultado(v, p) {
      const [a, b] = baLados(v, p);
      if (baIgual(v, p)) return baKs(v).every((k, i) => k === p.sol[i]) ? 'Quedó nivelada: los mismos átomos a los dos lados.' : 'Quedó nivelada, pero se puede con menos moléculas de cada una.';
      return `Se inclinó: a la izquierda hay ${dice(a)} y a la derecha, ${dice(b)}.`;
    },
    sol: p => ({ k0: p.sol[0], k1: p.sol[1], k2: p.sol[2] }),
    texto: p => [...p.izq, ...p.der].map(([f], i) => `${p.sol[i] > 1 ? p.sol[i] : ''}${f}`).join(' , ').replace(' , ', ' + ').replace(' , ', ' → '),
    aviso: (v, p) => (baIgual(v, p) ? 'Está balanceada, pero no con los números más pequeños: divide todos entre lo mismo.' : 'Cuenta cada clase de átomo a los dos lados, cambia un solo coeficiente y vuelve a contar. Los subíndices no se tocan.'),
    bien(v, p) { const [a] = baLados(v, p); return `A cada lado quedan ${dice(a)}: los mismos átomos, reacomodados.`; },
    dib(v, K, p, t, mem) {
      const [a, b] = baLados(v, p), d = baPeso(a, p) - baPeso(b, p), ang = t > 0 ? tope(d, -1, 1) * 7 * Math.min(1, t * 1.6) * (baIgual(v, p) ? 0 : 1) || 0 : 0;
      const todos = [...p.izq, ...p.der], ni = p.izq.length;
      const lado = (ms, k0) => K.l(-70, 52, 70, 52, 'gr') + ms.map(([, at], j) => Array.from({ length: R(baKs(v)[k0 + j]) }, (_, i) => mol(K, -58 + i * 23, 14 + j * 24, at, 0.72, false)).join('')).join('');
      let s = balanza(K, 170, 30, 86, ang, lado(p.izq, 0), lado(p.der, ni), 100);
      s += K.t(170, 14, t > 0 ? '' : 'con seguro', 's tm');
      mem.rastros.forEach((q, j) => { s += K.t(12, 14 + j * 13, `${baKs(q.v).join(' · ')}  ✗`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 84, 152, 150, baIgual(v, p), dice(a)) + sello(K, 256, 152, 150, baIgual(v, p), dice(b));
      todos.forEach(([f], i) => { s += riel(K, TR(p, i), `${i < ni ? '' : '→ '}${f}`, `${R(baKs(v)[i])}`); });
      return s;
    },
  });

  // La madera que «perdió» masa: dos pilas de masa, lo que entra (madera y oxígeno del aire) y lo que sale (ceniza y gases).
  // Se estira la barra de los gases hasta que las cuentas cuadren. El error típico: olvidar el oxígeno que entró.
  const HU = { base: 196, u: 1.2 };
  const huG = p => p.a[1] + p.b[1] - p.c[1];
  XG.tacto('reacciones-humo-pesa', {
    guia: G('Sube la barra de los gases hasta la masa que tuvieron que llevarse.'),
    pie: 'Estira la barra de los gases.', alto: () => 228, vive: true,
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [248, HU.base - (p.c[1] + v.g) * HU.u], de: (x, y) => (HU.base - y) / HU.u - p.c[1] }],
    ok: (v, p) => v.g === huG(p),
    sol: p => ({ g: huG(p) }), texto: p => `${huG(p)} g de gases`,
    vivo: (v, p) => `$${p.a[1]} + ${p.b[1]} \\;\\to\\; ${p.c[1]} + ${r1(v.g)}$`,
    dib(v, K, p, f, mem) {
      const h = x => x * HU.u, yA = HU.base - h(p.a[1]), yB = yA - h(p.b[1]), yC = HU.base - h(p.c[1]), yG = yC - h(v.g);
      let s = K.t(92, 16, 'lo que entra', 's tm') + K.t(248, 16, 'lo que sale', 's tm') + K.l(20, HU.base, 320, HU.base, 'lm')
        + K.r(62, yA, 60, h(p.a[1]), 'fz', 2) + K.t(92, yA + h(p.a[1]) / 2 + 4, `${p.a[1]} g`, 's') + K.t(56, yA + h(p.a[1]) / 2 + 4, p.a[0], 's tm', 'end')
        + K.r(62, yB, 60, h(p.b[1]), 'fa', 2) + K.t(92, yB + h(p.b[1]) / 2 + 4, `${p.b[1]} g`, 's') + K.t(56, yB + h(p.b[1]) / 2 - 3, p.b[0], 's tm', 'end') + K.t(56, yB + h(p.b[1]) / 2 + 11, 'del aire', 's tm', 'end')
        + K.ar(134, 120, 196, 120, 'lm') + K.t(165, 110, 'arde', 's tf')
        + K.r(218, yC, 60, h(p.c[1]), 'fk', 1) + K.t(286, HU.base - 14, p.c[0], 's tm', 'start') + K.t(286, HU.base - 1, `${p.c[1]} g`, 's tm', 'start')
        + K.r(218, yG, 60, h(v.g), 'fg', 2) + (v.g > 14 ? K.t(248, yG + h(v.g) / 2 + 4, `${r1(v.g)} g`, 's') : '') + K.t(286, Math.min(HU.base - 32, yG + 12), 'gases', 's tm', 'start');
      if (f <= 0) s += burbujas(K, 248, yG - 18, 22, mem.reloj, 3);
      if (f > 0) s += K.f(f, K.l(40, yB, 300, yB, `${v.g === huG(p) ? 'lo' : 'lf'} d`) + K.t(170, yB - 6, `entran ${p.a[1] + p.b[1]} g`, 's tm'));
      return s;
    },
    aviso: (v, p) => (v.g === p.a[1] - p.c[1] ? `Contaste solo la ${p.a[0]}. El ${p.b[0]} que se le unió al arder también pesa, y sale en los gases.`
      : v.g > huG(p) ? 'Sale más masa de la que entró: los átomos no se crean. Suma lo que entra y compáralo con lo que pusiste.' : 'Sale menos masa de la que entró: los átomos no se destruyen. Suma todo lo que entra, no solo lo que se ve.'),
    bien: (v, p) => `Entran ${p.a[1]} + ${p.b[1]} = ${p.a[1] + p.b[1]} g y salen ${p.c[1]} + ${huG(p)}: la masa «perdida» se fue en los gases.`,
  });

  // El quemador: una molécula de combustible entra con oxígeno y salen CO₂ y agua. Se arma con tres fichas y se enciende.
  // Orden que enseña la lección: carbono, hidrógeno y el oxígeno de último (está en los dos productos).
  const quR = (p, i) => ({ x0: 104, w: 160, y: 182 + i * 26, min: 1, max: p.max[i] });
  const quFalla = (v, p) => (v.c !== p.C ? ['C', p.C, v.c] : 2 * v.h !== p.H ? ['H', p.H, 2 * v.h] : 2 * v.o !== 2 * v.c + v.h ? ['O', 2 * v.o, 2 * v.c + v.h] : null);
  XG.ensayo('reacciones-quemador-propano', {
    guia: G('Pon cuánto oxígeno entra y cuánto CO₂ y agua salen, y toca ▶ para encender.'),
    pie: 'Arma la combustión y enciéndela.', alto: () => 254, ms: 1800, intentos: 3, vive: true,
    lanza: () => [310, 208],
    ini: () => ({ o: 1, c: 1, h: 1 }),
    asas: p => ['o', 'c', 'h'].map((k, i) => asaH(k, quR(p, i))),
    logra: (v, p) => !quFalla(v, p),
    resultado(v, p) { const q = quFalla(v, p); return q ? `No cuadra el ${q[0] === 'C' ? 'carbono' : q[0] === 'H' ? 'hidrógeno' : 'oxígeno'}: entran ${r1(q[1])} átomos y salen ${r1(q[2])}.` : 'Combustión completa: todos los átomos quedaron en CO₂ y en agua.'; },
    sol: p => ({ c: p.C, h: p.H / 2, o: (2 * p.C + p.H / 2) / 2 }),
    texto: p => { const k = n => (n === 1 ? '' : n); return `${p.f} + ${k((2 * p.C + p.H / 2) / 2)}O₂ → ${k(p.C)}CO₂ + ${k(p.H / 2)}H₂O`; },
    aviso: () => 'Ve en orden: primero el carbono, luego el hidrógeno y de último el oxígeno, que está repartido en los dos productos.',
    bien: (v, p) => `${p.C} C dan ${p.C} CO₂; ${p.H} H dan ${p.H / 2} H₂O; oxígenos: ${2 * p.C} + ${p.H / 2} = ${2 * p.C + p.H / 2}, o sea ${(2 * p.C + p.H / 2) / 2} O₂.`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = R(v.c), h = R(v.h), llama = t > 0 ? 10 + 22 * Math.sin(Math.min(1, t) * Math.PI) : 8 + Math.sin((mem.reloj || 0) * 5) * 2;
      let s = K.r(8, 22, 132, 132, 'fc', 8) + K.r(200, 22, 132, 132, 'fc', 8) + K.t(74, 16, 'entra', 's tm') + K.t(266, 16, 'sale', 's tm')
        + mol(K, 74, 46, [['C', p.C], ['H', p.H]], 1) + K.t(74, 76, p.f, 's tm');
      for (let i = 0; i < o; i++) s += mol(K, 26 + (i % 4) * 32, 100 + Math.floor(i / 4) * 26, [['O', 2]], 0.8, false);
      for (let i = 0; i < c; i++) s += mol(K, 222 + i * 22, 44, [['C', 1], ['O', 2]], 0.55, false);
      for (let i = 0; i < h; i++) s += mol(K, 224 + i * 24, 110, [['O', 1], ['H', 2]], 0.8, false);
      s += K.t(266, 72, 'CO₂', 's tm') + K.t(266, 142, 'H₂O', 's tm')
        + K.r(160, 120, 20, 30, 'fz', 3) + K.p([[170, 118 - llama * 1.6], [170 - llama * 0.45, 118], [170 + llama * 0.45, 118]], 'ff');
      mem.rastros.forEach((q, j) => { s += K.t(170, 34 + j * 13, `${q.v.o}·${q.v.c}·${q.v.h} ✗`, 's tm rastro'); });
      if (t >= 1) { const q = quFalla(v, p); s += sello(K, 170, 168, 200, !q, q ? `${q[0]}: entran ${r1(q[1])}, salen ${r1(q[2])}` : 'cuadran C, H y O'); }
      return s + riel(K, quR(p, 0), 'O₂ que entra', `${o}`) + riel(K, quR(p, 1), 'CO₂ que sale', `${c}`) + riel(K, quR(p, 2), 'H₂O que sale', `${h}`);
    },
  });

  // El esquema de una reacción: cuántas sustancias entran, cuántas salen y qué pasa con el calor. Al comprobar dice la clase.
  const ES = { r: { x0: 150, w: 100, y: 176, min: 1, max: 3 }, p: { x0: 150, w: 100, y: 206, min: 1, max: 3 }, qy: q => 86 - q * 38 };
  const esClase = v => (v.r > 1 && v.p === 1 ? 'síntesis' : v.r === 1 && v.p > 1 ? 'descomposición' : 'ni síntesis ni descomposición');
  const esCalor = v => (v.q > 0 ? 'exotérmica' : v.q < 0 ? 'endotérmica' : 'sin cambio de calor');
  XG.tacto('reacciones-esquema-clase', {
    guia: G('Con las fichas de abajo pon cuántas sustancias entran y salen; con la del termómetro, el calor.'),
    pie: 'Arma el esquema de la reacción.', alto: () => 228, vive: true,
    ini: () => ({ r: 1, p: 1, q: 0 }),
    asas: () => [asaH('r', ES.r), asaH('p', ES.p), { k: 'q', min: -1, max: 1, paso: 1, cara: XG.asa.v, en: v => [304, ES.qy(v.q)], de: (x, y) => (86 - y) / 38 }],
    ok: (v, p) => v.r === p.r && v.p === p.p && v.q === p.q,
    sol: p => ({ r: p.r, p: p.p, q: p.q }), texto: p => `${esClase(p)}, ${esCalor(p)}`,
    dib(v, K, p, f, mem) {
      const nr = R(v.r), np = R(v.p), caja = (x, n) => Array.from({ length: n }, (_, i) => K.r(x, 86 - n * 17 + i * 34 - 13 + 17, 70, 26, 'fa', 6)).join('');
      let s = K.t(53, 16, 'entran', 's tm') + K.t(193, 16, 'salen', 's tm') + caja(18, nr) + caja(158, np) + K.ar(96, 86, 150, 86, 'gr')
        + K.r(296, 30, 16, 112, 'fc', 8) + K.c(304, 148, 12, v.q > 0 ? 'ff' : v.q < 0 ? 'fa' : 'fc') + K.l(304, 142, 304, ES.qy(v.q), v.q > 0 ? 'lf gr' : 'la gr')
        + K.t(284, 52, 'libera', 's tm', 'end') + K.t(284, 128, 'absorbe', 's tm', 'end') + K.t(304, 20, 'calor', 's tm');
      if (v.q && f <= 0) for (let i = 0; i < 3; i++) { const u = ((mem.reloj || 0) * 0.6 + i / 3) % 1; s += K.arc(304, 148, 16 + u * 14, 200, 340, v.q > 0 ? 'lf' : 'la'); }
      s += riel(K, ES.r, 'entran', `${nr}`) + riel(K, ES.p, 'salen', `${np}`);
      if (f > 0) s += K.f(f, sello(K, 130, 150, 236, v.r === p.r && v.p === p.p && v.q === p.q, `${esClase(v) === esClase({ r: 2, p: 2 }) ? 'otra clase' : esClase(v)} · ${v.q ? esCalor(v) : 'sin calor'}`));
      return s;
    },
    aviso: (v, p) => (v.r !== p.r || v.p !== p.p ? 'Cuenta las sustancias, no las moléculas: ¿cuántas distintas había antes y cuántas distintas hay después?'
      : 'Fíjate en lo que se siente alrededor: si se calienta, la reacción soltó calor; si se enfría, lo tomó de su entorno.'),
    bien: (v, p) => `${p.r === 1 ? 'Una sola sustancia da varias' : 'Varias sustancias dan una sola'}: ${esClase(p)}. Y como ${p.q > 0 ? 'calienta lo que la rodea, es exotérmica' : 'enfría lo que la rodea, es endotérmica'}.`,
  });

  // En movimiento: la balanza después de la reacción. Se lleva la aguja a lo que marcará y, al soltarla, la reacción ocurre.
  // Tres casos: el gas que se escapa, el frasco tapado y el clavo que gana oxígeno del aire.
  const BD = { x: (t, g) => 30 + (g - t.min) / (t.max - t.min) * 280, y: 174 };
  XG.suelta('reacciones-balanza-despues', {
    guia: G('Lleva la aguja a lo que marcará la balanza al final y suéltala: la reacción ocurre.'),
    alto: 204, ms: 2000, pie: 'Lleva la aguja y suéltala.',
    asa: t => ({ min: t.min, max: t.max, paso: 1, ini: t.min, cara: XG.asa.h, en: x => [BD.x(t, x), BD.y], de: px => t.min + (px - 30) / 280 * (t.max - t.min) }),
    meta: t => t.antes + t.cambia,
    dib(t, x, K, p, f) {
      const real = t.antes + t.cambia * f, fin = t.antes + t.cambia;
      let s = K.r(96, 112, 148, 14, 'fz', 4) + K.r(130, 126, 80, 22, 'fc', 4) + K.t(170, 142, f > 0 ? `${r1(real)} g` : `${t.antes} g`, 's ta')
        + K.t(170, 18, t.nom, 's tm');
      if (t.clavo) s += K.r(120, 100, 100, 7, f > 0.3 ? 'ff' : 'fz', 3) + K.p([[220, 100], [232, 103.5], [220, 107]], f > 0.3 ? 'ff' : 'fz') + (f > 0 ? Array.from({ length: 4 }, (_, i) => mol(K, 130 + i * 28, 40 + f * 44 + (i % 2) * 8, [['O', 2]], 0.7, false)).join('') : '');
      else {
        s += K.p([[140, 112], [200, 112], [196, 44], [144, 44]], 'fc') + K.r(144, 70, 52, 42, 'fa', 2) + (t.tapa ? K.r(138, 34, 64, 11, 'fz', 3) : '');
        if (f > 0) for (let i = 0; i < 5; i++) { const u = (f * 1.6 + i / 5) % 1, y = 108 - u * (t.tapa ? 56 : 96); s += K.c(152 + i * 9, t.tapa ? Math.max(50, y) : y, 3, 'fn'); }
      }
      for (let g = t.min; g <= t.max; g++) s += K.l(BD.x(t, g), BD.y - (g % 5 ? 3 : 6), BD.x(t, g), BD.y + (g % 5 ? 3 : 6), 'lm') + (g % 5 ? '' : K.t(BD.x(t, g), BD.y + 22, g, 's tm'));
      s += K.l(30, BD.y, 310, BD.y, 'lm');
      if (f > 0) s += K.p([[BD.x(t, x), BD.y - 6], [BD.x(t, x) - 7, BD.y - 20], [BD.x(t, x) + 7, BD.y - 20]], f >= 1 ? (x === fin ? 'fo' : 'ff') : 'fa') + (f >= 1 && x !== fin ? K.p([[BD.x(t, fin), BD.y - 6], [BD.x(t, fin) - 7, BD.y - 20], [BD.x(t, fin) + 7, BD.y - 20]], 'fo') : '');
      return s;
    },
    falla: (t, x) => `La balanza marcó ${t.antes + t.cambia} g, no ${x} g: ${t.tapa ? 'con la tapa puesta el gas no puede salir y sigue pesando adentro' : t.cambia < 0 ? 'el gas que se escapa se lleva su masa' : 'el oxígeno del aire que se le une también pesa'}.`,
    cuenta: t => (t.cambia ? `$${t.antes} ${t.cambia < 0 ? '-' : '+'} ${Math.abs(t.cambia)} = ${t.antes + t.cambia}$ g` : `$${t.antes}$ g: nada entra ni sale`),
  });

  // ══ icf-cn-reacciones-2 · Estequiometría ══

  // La masa molar en la balanza: a un lado, un mol de la sustancia; al otro, las pesas que el estudiante pone. Tiene seguro:
  // solo al comprobar se suelta y se ve si se quedó corta o larga. El error típico es contar un átomo de cada clase.
  const MM = { x0: 60, w: 232, y: 202 };
  const mmM = p => p.at.reduce((s, [el, n]) => s + n * p.m[el], 0);
  const mmR = p => ({ ...MM, min: p.min, max: p.max, marca: 10 });
  XG.tacto('reacciones-masa-molar', {
    guia: G('Mueve la ficha para poner pesas: tienen que pesar lo mismo que un mol.'),
    pie: 'Pon las pesas que equilibran un mol.', alto: () => 226,
    ini: p => ({ g: p.min }),
    asas: p => [asaH('g', mmR(p))],
    ok: (v, p) => v.g === mmM(p),
    sol: p => ({ g: mmM(p) }), texto: p => `${mmM(p)} g por mol`,
    dib(v, K, p, f) {
      const M = mmM(p), ang = f > 0 ? tope((M - v.g) / 6, -1, 1) * 8 * f : 0, dec = Math.floor(v.g / 10), uni = R(v.g - dec * 10);
      const izq = K.l(-56, 50, 56, 50, 'gr') + K.p([[-22, 50], [22, 50], [14, 6], [-14, 6]], 'fc') + mol(K, 0, 30, p.at, 0.8, false) + K.t(0, 66, `1 mol de ${p.nom}`, 's tm');
      let der = K.l(-56, 50, 56, 50, 'gr');
      for (let i = 0; i < dec; i++) der += K.r(-50 + (i % 4) * 22, 36 - Math.floor(i / 4) * 16, 20, 14, 'fz', 2);
      for (let i = 0; i < uni; i++) der += K.c(42, 44 - i * 5, 2.4, 'fk');
      let s = balanza(K, 170, 44, 96, ang, izq, der, 112) + K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end');
      if (f <= 0) s += K.t(170, 36, 'con seguro', 's tm');
      if (f >= 1) s += sello(K, 170, 176, 150, v.g === M, v.g === M ? 'nivelada' : v.g < M ? 'faltan pesas' : 'sobran pesas');
      return s + riel(K, mmR(p), 'pesas', `${R(v.g)} g`);
    },
    aviso(v, p) {
      const uno = p.at.reduce((s, [el]) => s + p.m[el], 0);
      return v.g === uno ? 'Sumaste un átomo de cada clase. El subíndice dice cuántos hay de cada uno: cada átomo aporta su masa.' : `${v.g < mmM(p) ? 'Faltan' : 'Sobran'} pesas. Lee la fórmula átomo por átomo: multiplica la masa de cada uno por su subíndice y suma.`;
    },
    bien: (v, p) => `${p.at.map(([el, n]) => `${n} × ${p.m[el]}`).join(' + ')} = ${mmM(p)} g: eso pesa un mol de ${p.nom}.`,
  });

  // La cuchara de moles: del frasco se sacan «paquetes» de un mol. Se arma cuánto pesa un paquete y cuántos caben, y se lanza:
  // la cuchara saca los paquetes y la balanza dice qué quedó. Cadena de dos pasos: masa molar y luego dividir.
  const GM = { m: p => ({ x0: 116, w: 150, y: 190, min: p.mmin, max: p.mmax, marca: 10 }), n: p => ({ x0: 116, w: 150, y: 220, min: 1, max: p.nmax }) };
  XG.ensayo('reacciones-gramos-moles', {
    guia: G('Pon cuánto pesa un mol y cuántos moles hay en el frasco, y toca ▶: la cuchara los saca.'),
    pie: 'Arma el paquete de un mol y cuántos caben.', alto: () => 242, ms: 2200, intentos: 3,
    lanza: () => [312, 204],
    ini: p => ({ mm: p.mmin, n: 1 }),
    asas: p => [asaH('mm', GM.m(p)), asaH('n', GM.n(p))],
    logra: (v, p) => v.mm === mmM(p) && v.n * v.mm === p.g,
    resultado: (v, p) => (v.mm !== mmM(p) ? `Un paquete de ${r1(v.mm)} g no es un mol de ${p.nom}: sacaste ${r1(v.n * v.mm)} g y no dice nada.`
      : v.n * v.mm === p.g ? `Salieron ${v.n} paquetes de un mol y el frasco quedó vacío.` : `El paquete está bien, pero ${v.n * v.mm > p.g ? 'el frasco no alcanzó para tantos' : `quedaron ${p.g - v.n * v.mm} g en el frasco`}.`),
    sol: p => ({ mm: mmM(p), n: p.g / mmM(p) }), texto: p => `${p.g} g ÷ ${mmM(p)} g = ${p.g / mmM(p)} moles`,
    aviso: (v, p) => (v.mm !== mmM(p) ? 'Primero el paquete: suma las masas de todos los átomos de la fórmula, cada una por su subíndice.' : 'El paquete ya está bien. Ahora mira cuántos de esos paquetes caben en los gramos del frasco.'),
    bien: (v, p) => `${p.at.map(([el, n]) => `${n > 1 ? `${n} × ` : ''}${p.m[el]}`).join(' + ')} = ${mmM(p)} g por mol; ${p.g} ÷ ${mmM(p)} = ${p.g / mmM(p)} moles.`,
    lee: (v, p) => `$${r1(v.n)} \\times ${r1(v.mm)} = ${r1(v.n * v.mm)}\\ \\text{g}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), sac = t > 0 ? Math.min(n, Math.floor(t * n + 1e-6)) : 0, queda = Math.max(0, p.g - sac * v.mm), niv = 70 * queda / p.g;
      let s = K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end')
        + K.r(22, 44, 76, 84, 'fc', 6) + K.r(26, 124 - niv, 68, niv, 'fz', 3) + K.r(16, 34, 88, 12, 'fz', 4) + K.t(60, 70, p.nom, 's tm')
        + K.r(12, 130, 96, 12, 'fz', 4) + K.r(30, 144, 60, 20, 'fc', 4) + K.t(60, 159, `${t > 0 ? r1(queda) : p.g} g`, 's ta');
      for (let i = 0; i < n; i++) { const lleno = i < sac, x = 126 + (i % 4) * 50, y = 52 + Math.floor(i / 4) * 54; s += K.p([[x, y], [x + 40, y], [x + 34, y + 34], [x + 6, y + 34]], 'fc') + (lleno ? K.p([[x + 3, y + 14], [x + 37, y + 14], [x + 34, y + 34], [x + 6, y + 34]], 'fz') + K.t(x + 20, y + 48, `${r1(v.mm)} g`, 's tm') : ''); }
      mem.rastros.forEach((q, j) => { s += K.t(326, 34 + j * 13, `${q.v.n} de ${q.v.mm} g ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 60, 180, 100, v.mm === mmM(p) && v.n * v.mm === p.g, queda > 0 ? 'sobra' : v.n * v.mm > p.g ? 'no alcanzó' : 'vacío');
      return s + riel(K, GM.m(p), 'gramos de 1 mol', `${R(v.mm)} g`) + riel(K, GM.n(p), 'moles', `${n}`);
    },
  });

  // La receta repetida: hay una cantidad de un reactivo y la ecuación balanceada. Se suben las barras del otro reactivo y del
  // producto. Al comprobar, las barras se parten en recetas completas.
  const RO = { base: 190, u: 8.4, x: [62, 170, 278] };
  const roV = p => p.hay / p.co[0];
  XG.tacto('reacciones-receta-oxido', {
    guia: G('Sube las dos barras: lo que se gasta del otro reactivo y lo que se forma.'),
    pie: 'Sube las dos barras.', alto: () => 228,
    ini: () => ({ o: 0, x: 0 }),
    asas: p => ['o', 'x'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RO.x[i + 1], RO.base - v[k] * RO.u], de: (x, y) => (RO.base - y) / RO.u })),
    ok: (v, p) => v.o === roV(p) * p.co[1] && v.x === roV(p) * p.co[2],
    sol: p => ({ o: roV(p) * p.co[1], x: roV(p) * p.co[2] }), texto: p => `${roV(p) * p.co[1]} moles de ${p.nom[1]} y ${roV(p) * p.co[2]} de ${p.nom[2]}`,
    dib(v, K, p, f) {
      const vals = [p.hay, v.o, v.x], k = roV(p);
      let s = K.r(60, 6, 220, 26, 'fc', 6) + K.t(170, 24, p.eq, 'b') + K.l(16, RO.base, 324, RO.base, 'lm') + K.t(116, 120, '+', 'b tm') + K.ar(206, 116, 240, 116, 'lm');
      vals.forEach((x, i) => {
        const h = x * RO.u, cx = RO.x[i];
        s += K.r(cx - 24, RO.base - h, 48, h, i ? 'fa' : 'fz', 2) + K.t(cx, RO.base + 16, p.nom[i], 's') + K.t(cx, RO.base + 30, `${r1(x)} mol`, `s ${i ? 'ta' : 'tm'}`);
        if (f > 0) { let g = ''; for (let j = 1; j * p.co[i] <= x + 1e-9; j++) g += K.l(cx - 28, RO.base - j * p.co[i] * RO.u, cx + 28, RO.base - j * p.co[i] * RO.u, i && x !== k * p.co[i] ? 'lf d' : 'lo d'); s += K.f(f, g); }
      });
      if (f >= 1) s += K.t(16, 50, `${k} recetas completas`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => (v.o === p.co[1] && v.x === p.co[2] ? `Esa es la receta una sola vez. Con ${p.hay} moles de ${p.nom[0]} la receta se repite: todo crece las mismas veces.`
      : v.o === p.hay || v.x === p.hay ? 'No van de uno a uno: los coeficientes de la ecuación dicen cuánto de cada uno por receta.' : `Mira cuántas veces cabe la receta en el ${p.nom[0]} que hay y repite los otros dos coeficientes ese mismo número de veces.`),
    bien: (v, p) => `${p.hay} ÷ ${p.co[0]} = ${roV(p)} recetas: ${roV(p)} × ${p.co[1]} = ${v.o} de ${p.nom[1]} y ${roV(p)} × ${p.co[2]} = ${v.x} de ${p.nom[2]}.`,
  });

  // Los tanques del reactor: hay dos reactivos y una receta. Se predice cuánto producto sale y cuánto sobra de cada uno, y se
  // enciende: los tanques bajan de verdad. Una corrida fallida muestra cuál tanque se vació, pero no las cifras.
  const LT = { base: 150, u: 7.4, x: [44, 124, 262], r: (p, i) => ({ x0: 104, w: 160, y: 182 + i * 25, min: 0, max: [p.pmax, p.hay[0], p.hay[1]][i] }) };
  const ltReal = p => { const k = Math.min(Math.floor(p.hay[0] / p.co[0]), Math.floor(p.hay[1] / p.co[1])); return { k, x: k * p.co[2], a: p.hay[0] - k * p.co[0], b: p.hay[1] - k * p.co[1] }; };
  XG.ensayo('reacciones-limite-tanques', {
    guia: G('Predice cuánto producto sale y cuánto sobra de cada reactivo, y toca ▶ para encender el reactor.'),
    pie: 'Predice y enciende el reactor.', alto: () => 250, ms: 2400, intentos: 3,
    lanza: () => [312, 207],
    ini: () => ({ x: 0, a: 0, b: 0 }),
    asas: p => ['x', 'a', 'b'].map((k, i) => asaH(k, LT.r(p, i))),
    logra: (v, p) => { const q = ltReal(p); return v.x === q.x && v.a === q.a && v.b === q.b; },
    resultado(v, p) {
      const q = ltReal(p), mal = [v.x !== q.x && 'el producto', v.a !== q.a && `lo que sobra de ${p.nom[0]}`, v.b !== q.b && `lo que sobra de ${p.nom[1]}`].filter(Boolean);
      return mal.length ? `No coincidió ${mal.join(' ni ')}. Mira cuál tanque se vació.` : `Se acabó el ${q.a ? p.nom[1] : p.nom[0]}: ese era el reactivo límite.`;
    },
    sol: p => { const q = ltReal(p); return { x: q.x, a: q.a, b: q.b }; },
    texto: p => { const q = ltReal(p); return `${q.x} de ${p.nom[2]}; sobran ${q.a} de ${p.nom[0]} y ${q.b} de ${p.nom[1]}`; },
    aviso: (v, p) => (v.x === Math.floor(p.hay[1] / p.co[1]) * p.co[2] && ltReal(p).x !== v.x ? 'El que tiene menos moles no siempre es el que limita: divide lo que hay de cada uno entre lo que pide la receta.'
      : 'Averigua cuántas recetas permite cada reactivo por separado. El que permite menos manda; del otro sobra lo que no se usó.'),
    bien(v, p) { const q = ltReal(p); return `${p.nom[0]} alcanza para ${p.hay[0] / p.co[0]} recetas y ${p.nom[1]} para ${p.hay[1] / p.co[1]}: se hacen ${q.k}. Salen ${q.k} × ${p.co[2]} = ${q.x} y sobran ${q.a} y ${q.b}.`; },
    dib(v, K, p, t, mem) {
      const q = ltReal(p), niv = [p.hay[0] - (p.hay[0] - q.a) * t, p.hay[1] - (p.hay[1] - q.b) * t, q.x * t], pred = [v.a, v.b, v.x], cap = [p.hay[0], p.hay[1], p.pmax], bien = [v.a === q.a, v.b === q.b, v.x === q.x];
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b');
      [0, 1, 2].forEach(i => {
        const x = LT.x[i], H = cap[i] * LT.u;
        s += K.r(x - 22, LT.base - H, 44, H, 'fc', 4) + K.r(x - 20, LT.base - niv[i] * LT.u, 40, niv[i] * LT.u, i === 2 ? 'fg' : 'fa', 2) + K.t(x, LT.base + 15, p.nom[i], 's')
          + (i < 2 ? K.t(x, LT.base - H - 6, `hay ${p.hay[i]}`, 's tm') : '');
        const y = LT.base - pred[i] * LT.u;
        s += K.p([[x + 24, y], [x + 34, y - 6], [x + 34, y + 6]], t >= 1 ? (bien[i] ? 'fo' : 'ff') : 'fG');
        mem.rastros.forEach(z => { const yz = LT.base - [z.v.a, z.v.b, z.v.x][i] * LT.u; s += K.p([[x - 24, yz], [x - 32, yz - 5], [x - 32, yz + 5]], 'fM rastro'); });
      });
      s += K.r(176, 96, 44, 54, 'fz', 6) + K.t(198, 128, t > 0 && t < 1 ? '···' : '', 's tc') + K.ar(148, 124, 174, 124, 'lm') + K.ar(222, 124, 238, 124, 'lm');
      return s + riel(K, LT.r(p, 0), `sale ${p.nom[2]}`, `${R(v.x)}`) + riel(K, LT.r(p, 1), `sobra ${p.nom[0]}`, `${R(v.a)}`) + riel(K, LT.r(p, 2), `sobra ${p.nom[1]}`, `${R(v.b)}`);
    },
  });

  // La electrólisis: se parte agua con corriente y salen dos gases. Tres fichas en cadena: gramos a moles, la receta, y de moles a
  // gramos de cada gas. Al comprobar, los tubos se llenan (dos volúmenes de H₂ por uno de O₂) y se ve si la masa cuadra.
  const EL = { n: p => ({ x0: 118, w: 150, y: 176, min: 0, max: p.nmax }), o: p => ({ x0: 118, w: 150, y: 202, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }), h: p => ({ x0: 118, w: 150, y: 228, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }) };
  const elSol = p => { const n = p.g / p.mm; return { n, o: n / 2 * 2 * p.m.O, h: n * 2 * p.m.H }; };
  XG.tacto('reacciones-electrolisis-gramos', {
    guia: G('Tres fichas: los moles de agua, los gramos de oxígeno y los gramos de hidrógeno que salen.'),
    pie: 'Arma la cadena de gramos a gramos.', alto: () => 248, vive: true,
    ini: () => ({ n: 0, o: 0, h: 0 }),
    asas: p => ['n', 'o', 'h'].map(k => asaH(k, EL[k](p))),
    ok: (v, p) => { const s = elSol(p); return v.n === s.n && v.o === s.o && v.h === s.h; },
    sol: p => elSol(p), texto: p => { const s = elSol(p); return `${s.n} moles de agua dan ${s.o} g de O₂ y ${s.h} g de H₂`; },
    dib(v, K, p, f, mem) {
      const suma = v.o + v.h;
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b') + K.t(14, 44, `${p.g} g de agua`, 's ta', 'start') + K.t(14, 60, `H = ${p.m.H} · O = ${p.m.O}`, 's tg', 'start')
        + K.r(120, 110, 150, 40, 'fa', 6) + K.r(150, 40, 26, 92, 'fc', 4) + K.r(214, 40, 26, 92, 'fc', 4) + K.r(150, 40 + 80 * f, 26, 92 - 80 * f, 'fa', 2) + K.r(214, 40 + 40 * f, 26, 92 - 40 * f, 'fa', 2)
        + K.t(163, 36, 'H₂', 's tm') + K.t(227, 36, 'O₂', 's tm') + K.l(163, 132, 163, 146, 'gr') + K.l(227, 132, 227, 146, 'gr') + K.t(163, 162, '−', 's tm') + K.t(227, 162, '+', 's tm');
      if (f < 1) s += burbujas(K, 163, 128, 60, mem.reloj, 4) + burbujas(K, 227, 128, 60, (mem.reloj || 0) + 0.4, 2);
      if (f > 0) s += K.f(f, sello(K, 290, 84, 84, suma === p.g, `${r1(suma)} g`) + K.t(290, 62, 'gases:', 's tm') + K.t(290, 106, `agua: ${p.g} g`, 's tm'));
      return s + riel(K, EL.n(p), 'moles de agua', `${r1(v.n)}`) + riel(K, EL.o(p), 'gramos de O₂', `${r1(v.o)} g`) + riel(K, EL.h(p), 'gramos de H₂', `${r1(v.h)} g`);
    },
    aviso(v, p) {
      const s = elSol(p);
      if (v.n !== s.n) return 'Empieza por el agua: pasa sus gramos a moles dividiendo entre lo que pesa un mol de agua.';
      if (v.o + v.h !== p.g) return `Tus dos gases suman ${r1(v.o + v.h)} g y el agua pesaba ${p.g} g: la masa se conserva. Revisa la receta en moles y luego multiplica.`;
      return 'La suma cuadra, pero el reparto no: la receta da tantos moles de H₂ como de agua y la mitad de O₂, y cada gas tiene su propia masa molar.';
    },
    bien(v, p) { const s = elSol(p); return `${p.g} ÷ ${p.mm} = ${s.n} moles de agua; salen ${s.n} de H₂ (${s.n} × ${2 * p.m.H} = ${s.h} g) y ${s.n / 2} de O₂ (${s.n / 2} × ${2 * p.m.O} = ${s.o} g).`; },
  });

  // El medidor de rendimiento: primero hay que saber cuánto prometía la receta (moles por masa molar) y luego comparar con lo
  // que salió. Se gira la aguja; al comprobar aparece la barra de lo esperado junto a la de lo obtenido.
  const RM = { cx: 170, cy: 132, r: 92 };
  const rmEn = x => { const a = (180 - x * 1.8) * Math.PI / 180; return [RM.cx + RM.r * Math.cos(a), RM.cy - RM.r * Math.sin(a)]; };
  const rmDe = (x, y) => { let a = Math.atan2(RM.cy - y, x - RM.cx) * 180 / Math.PI; if (a < 0) a = x < RM.cx ? 180 : 0; return (180 - a) / 1.8; };
  const rmEsp = p => p.mol * p.mm;
  XG.tacto('reacciones-rendimiento-medidor', {
    guia: G('Gira la aguja del medidor hasta el rendimiento de la reacción.', 'turn'),
    pie: 'Gira la aguja hasta el rendimiento.', alto: () => 222,
    ini: () => ({ r: 0 }),
    asas: () => [{ k: 'r', min: 0, max: 100, paso: 5, cara: XG.asa.punto, en: v => rmEn(v.r), de: (x, y) => rmDe(x, y) }],
    ok: (v, p) => v.r === p.sale / rmEsp(p) * 100,
    sol: p => ({ r: p.sale / rmEsp(p) * 100 }), texto: p => `${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p) * 100} %`,
    dib(v, K, p, f) {
      const [nx, ny] = rmEn(v.r), u = 1.3;
      let s = K.t(14, 16, p.eq, 'b', 'start') + K.t(326, 16, p.masas, 's tg', 'end') + K.arc(RM.cx, RM.cy, RM.r, 0, 180, 'lm gr');
      for (let q = 0; q <= 100; q += 10) { const [x, y] = rmEn(q), [tx, ty] = [RM.cx + (x - RM.cx) * 0.8, RM.cy + (y - RM.cy) * 0.8]; s += K.l(x, y, RM.cx + (x - RM.cx) * 0.92, RM.cy + (y - RM.cy) * 0.92, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      s += K.l(RM.cx, RM.cy, RM.cx + (nx - RM.cx) * 0.86, RM.cy + (ny - RM.cy) * 0.86, 'la gr') + K.c(RM.cx, RM.cy, 5, 'fk') + K.t(RM.cx, RM.cy - 22, `${R(v.r)} %`, 'b ta')
        + K.t(14, 172, 'salió', 's tm', 'start') + K.r(76, 162, p.sale * u, 13, 'fg', 2) + K.t(82 + p.sale * u, 173, `${p.sale} g`, 's', 'start');
      s += K.t(14, 198, 'esperado', 's tm', 'start') + (f > 0 ? K.f(f, K.r(76, 188, rmEsp(p) * u, 13, 'fn', 2) + K.r(76, 188, rmEsp(p) * u * v.r / 100, 13, v.r === p.sale / rmEsp(p) * 100 ? 'fo' : 'ff', 2) + K.t(82 + rmEsp(p) * u, 199, `${rmEsp(p)} g`, 's', 'start')) : K.t(82, 199, '?', 's tm', 'start'));
      return s;
    },
    aviso: (v, p) => (v.r > p.sale / rmEsp(p) * 100 ? 'Te quedó muy alto. El rendimiento compara lo que salió con lo que la receta prometía: calcula primero esos gramos esperados.'
      : 'Te quedó bajo. Primero pasa los moles de producto que promete la receta a gramos, y luego mira qué parte de eso salió.'),
    bien: (v, p) => `Se esperaban ${p.mol} × ${p.mm} = ${rmEsp(p)} g. Salieron ${p.sale}: ${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p)}, o sea ${p.sale / rmEsp(p) * 100} %.`,
  });

  // En movimiento: la mesa de la receta. Hay moléculas de dos reactivos; se lleva el contador a cuánto producto saldrá y, al
  // soltarlo, la receta se repite hasta que uno se acaba. Lo que sobra queda a la vista.
  const LR = { x: n => 40 + n * 21, y: 184 };
  const lrK = t => Math.min(Math.floor(t.hay[0] / t.co[0]), Math.floor(t.hay[1] / t.co[1]));
  XG.suelta('reacciones-llena-receta', {
    guia: G('Lleva el contador a las moléculas de producto que saldrán y suéltalo: la receta corre.'),
    alto: 214, ms: 2200, pie: 'Lleva el contador y suéltalo.',
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LR.x(x), LR.y], de: px => (px - 40) / 21 }),
    meta: t => lrK(t) * t.co[2],
    dib(t, x, K, p, f) {
      const k = lrK(t), ya = f > 0 ? Math.min(k, Math.floor(f * k + 1e-6) + (f >= 1 ? 0 : 0)) : 0, meta = k * t.co[2];
      let s = K.r(70, 2, 200, 24, 'fc', 6) + K.t(170, 19, t.eq, 'b');
      [0, 1].forEach(i => {
        s += K.t(12, 52 + i * 44, t.nom[i], 's', 'start');
        for (let j = 0; j < t.hay[i]; j++) { const usado = j < ya * t.co[i]; s += `<g${usado ? ' opacity="0.22"' : ''}>${mol(K, 62 + j * 23, 48 + i * 44, t.at[i], 0.72, false)}</g>`; }
        if (f >= 1 && t.hay[i] - k * t.co[i] > 0) s += K.t(330, 68 + i * 44, `sobran ${t.hay[i] - k * t.co[i]}`, 's tf', 'end');
      });
      s += K.l(12, 121, 328, 121, 'ls') + K.t(12, 140, t.nom[2], 's', 'start');
      for (let j = 0; j < ya * t.co[2]; j++) s += mol(K, 62 + j * 23, 136, t.at[2], 0.72, false);
      s += K.l(40, LR.y, 292, LR.y, 'lm');
      for (let n = 0; n <= 12; n++) s += K.l(LR.x(n), LR.y - 3, LR.x(n), LR.y + 3, 'lm') + (n % 2 ? '' : K.t(LR.x(n), LR.y + 20, n, 's tm'));
      if (f > 0) s += K.c(LR.x(x), LR.y, 9, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa') + K.t(LR.x(x), LR.y - 14, x, 's');
      return s;
    },
    falla: (t, x) => `Salieron ${lrK(t) * t.co[2]} de ${t.nom[2]}, no ${x}: mira cuál reactivo se acabó primero y cuántas recetas alcanzó a dar.`,
    cuenta: t => `$${t.hay[0]} \\div ${t.co[0]} = ${r1(t.hay[0] / t.co[0])}$ y $${t.hay[1]} \\div ${t.co[1]} = ${r1(t.hay[1] / t.co[1])}$: ${lrK(t)} recetas, $${lrK(t)} \\cdot ${t.co[2]} = ${lrK(t) * t.co[2]}$`,
  });

  // ══ icf-cn-reacciones-3 · Ácidos, bases y pH ══

  // Los tubos con indicador: cada muestra tomó un color con el repollo morado o con el tornasol. Se sube la ficha de cada tubo
  // hasta ácida, neutra o básica. Al comprobar se ve qué ion manda en cada tubo.
  const RT = { x: (i, n) => 88 + i * (212 / (n - 1 || 1)), y: v => 226 - v * 27 };
  const COL = { rojo: 'ff', verde: 'fo', morado: 'fv', azul: 'fa' };
  XG.tacto('reacciones-repollo-tubos', {
    guia: G('Sube la ficha de cada tubo hasta el renglón que le toca: ácida, neutra o básica.'),
    pie: 'Sube la ficha de cada tubo.', alto: () => 246, vive: true,
    ini: p => Object.fromEntries(p.tubos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tubos.map((_, i) => ({ k: `t${i}`, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [RT.x(i, p.tubos.length), RT.y(v[`t${i}`])], de: (x, y) => (226 - y) / 27 })),
    ok: (v, p) => p.tubos.every((t, i) => v[`t${i}`] === t.z + 1),
    sol: p => Object.fromEntries(p.tubos.map((t, i) => [`t${i}`, t.z + 1])),
    texto: p => p.tubos.map((t, i) => `tubo ${i + 1}: ${['ácida', 'neutra', 'básica'][t.z]}`).join(', '),
    dib(v, K, p, f, mem) {
      const n = p.tubos.length;
      let s = '';
      ['ácida', 'neutra', 'básica'].forEach((z, j) => { s += K.l(58, RT.y(j + 1), 332, RT.y(j + 1), 'ls') + K.t(8, RT.y(j + 1) + 4, z, 's tm', 'start'); });
      p.tubos.forEach((t, i) => {
        const x = RT.x(i, n), bien = v[`t${i}`] === t.z + 1;
        s += K.t(x, 12, t.ind, 's tm') + K.r(x - 13, 18, 26, 84, 'fc', 12) + K.r(x - 11, 44 + Math.sin((mem.reloj || 0) * 2 + i) * 1.2, 22, 56, COL[t.col] || 'fc', 10) + K.t(x, 118, t.col, 's') + K.l(x, 124, x, 226, 'lr');
        if (f > 0) s += K.f(f, K.t(x, 36, ['H⁺', 'H⁺=OH⁻', 'OH⁻'][t.z], 's') + K.c(x, RT.y(v[`t${i}`]), 16, bien ? 'bien' : 'mal'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.tubos.findIndex((t, j) => v[`t${j}`] !== t.z + 1), t = p.tubos[Math.max(0, i)];
      if (v[`t${Math.max(0, i)}`] === 0) return `Falta el tubo ${Math.max(0, i) + 1}: súbelo al renglón que le corresponde por su color.`;
      return /tornasol/.test(t.ind) ? 'El tornasol no usa los mismos colores del repollo: solo tiene dos, uno para los ácidos y otro para las bases.'
        : `Revisa el tubo ${i + 1}: el repollo morado conserva su color solo en lo neutro; con un ácido se va hacia un lado y con una base hacia el otro.`;
    },
    bien: () => 'Repollo morado: rojo con ácido, morado en lo neutro y verde con base. Tornasol: rojo con ácido y azul con base.',
  });

  // Los dieces de la escala: A está fija. B y C se ponen según cuántas veces más o menos H⁺ tienen. Dos trampas: hacia dónde se
  // corre (más H⁺ es pH más bajo) y que cada paso vale por diez, no por uno.
  const PH = { x: q => 24 + q * 21, y: 112 };
  const escala = (K, y = PH.y) => { let s = K.l(PH.x(0), y, PH.x(14), y, 'gr'); for (let q = 0; q <= 14; q++) s += K.l(PH.x(q), y - 5, PH.x(q), y + 5, q === 7 ? 'gr' : 'lm') + K.t(PH.x(q), y + 20, q, 's tm'); return s; };
  const veces = n => (n === 0 ? 'igual que A' : `${Math.abs(n) > 6 ? 'muchísimas' : mil(10 ** Math.abs(n))} veces ${n > 0 ? 'menos' : 'más'} H⁺`);
  XG.tacto('reacciones-dieces-escala', {
    guia: G('Arrastra B y C sobre la escala de pH hasta donde les toca según sus H⁺.'),
    pie: 'Ubica B y C en la escala.', alto: () => 218,
    ini: p => ({ b: p.a, c: p.a }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), 156 + i * 36], de: x => (x - 24) / 21 })),
    ok: (v, p) => v.b === p.a + p.kb && v.c === p.a + p.kc,
    sol: p => ({ b: p.a + p.kb, c: p.a + p.kc }), texto: p => `B en pH ${p.a + p.kb} y C en pH ${p.a + p.kc}`,
    dib(v, K, p, f) {
      let s = K.t(14, 18, `A tiene pH ${p.a}`, 's', 'start') + K.t(14, 36, `B: ${veces(p.kb)} que A`, 's ta', 'start') + K.t(14, 54, `C: ${veces(p.kc)} que A`, 's tg', 'start')
        + K.t(PH.x(0), 86, '← más ácido', 's tm', 'start') + K.t(PH.x(14), 86, 'más básico →', 's tm', 'end') + escala(K)
        + K.p([[PH.x(p.a), PH.y - 8], [PH.x(p.a) - 7, PH.y - 20], [PH.x(p.a) + 7, PH.y - 20]], 'fk') + K.t(PH.x(p.a), PH.y - 24, 'A', 's');
      ['b', 'c'].forEach((k, i) => {
        const x = PH.x(v[k]), y = 156 + i * 36, bien = v[k] === p.a + (i ? p.kc : p.kb);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.l(x, PH.y + 6, x, y, 'lr') + K.t(x < 290 ? x + 20 : x - 20, y + 4, k.toUpperCase(), `s ${i ? 'tg' : 'ta'}`, x < 290 ? 'start' : 'end');
        if (f > 0) s += K.f(f, K.t(x < 170 ? x + 36 : x - 36, y + 4, veces(R(v[k] - p.a)), `s ${bien ? 'to' : 'tf'}`, x < 170 ? 'start' : 'end'));
      });
      return s;
    },
    aviso(v, p) {
      const mb = v.b !== p.a + p.kb, d = mb ? v.b - p.a : v.c - p.a, k = mb ? p.kb : p.kc, quien = mb ? 'B' : 'C';
      if (d * k < 0 || d === 0) return `${quien} quedó del lado equivocado: tener más H⁺ es ser más ácido, y lo más ácido tiene el pH más bajo.`;
      return `${quien} va hacia ese lado, pero no ahí: cada paso de la escala vale por diez. Cuenta cuántos dieces hay que multiplicar para llegar al número.`;
    },
    bien: (v, p) => [['B', p.kb], ['C', p.kc]].map(([q, k]) => { const n = Math.abs(k); return n === 1 ? `10 es un solo diez: ${q} va un paso hacia lo ${k > 0 ? 'básico' : 'ácido'}.` : `${mil(10 ** n)} son ${n} dieces: ${q} va ${n} pasos hacia lo ${k > 0 ? 'básico' : 'ácido'}.`; }).join(' '),
  });

  // Diluir no es neutralizar: se predice el pH del jugo tras echarle agua (un paso por cada vez que el volumen se multiplica por
  // diez) y con muchísima agua más. Al lanzar, el medidor sube… y se frena en 7. Dos intentos: la corrida muestra el camino.
  const DL = { ya: 170, yb: 206 };
  const dlPasos = p => Math.round(Math.log10(p.veces));
  const dlPh = (p, t) => (t < 0.45 ? p.ph + dlPasos(p) * t / 0.45 : 7 - (7 - p.ph - dlPasos(p)) * Math.exp(-(t - 0.45) * 11));
  XG.ensayo('reacciones-diluye-limon', {
    guia: G('Pon las dos marcas de pH en la escala y toca ▶ para echar el agua.'),
    pie: 'Predice el pH al diluir y echa el agua.', alto: () => 232, ms: 3000, intentos: 2, vive: true,
    lanza: () => [306, 46],
    ini: p => ({ a: p.ph, b: p.ph }),
    asas: () => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), i ? DL.yb : DL.ya], de: x => (x - 24) / 21 })),
    logra: (v, p) => v.a === p.ph + dlPasos(p) && v.b === 7,
    resultado: (v, p) => { const a = v.a === p.ph + dlPasos(p), b = v.b === 7; return a && b ? 'El medidor pasó por tu primera marca y se frenó en la segunda.' : `El medidor ${a ? 'sí' : 'no'} pasó por tu primera marca y ${b ? 'sí' : 'no'} terminó en la segunda.`; },
    sol: p => ({ a: p.ph + dlPasos(p), b: 7 }), texto: p => `pH ${p.ph + dlPasos(p)} y, con muchísima agua, pH 7`,
    aviso: (v, p) => (v.b > 7 ? 'El agua es neutra: por más que eches, un ácido no se vuelve base. Piensa en qué número se queda.'
      : v.b < 7 ? 'Con muchísima agua casi no quedan H⁺ del jugo en cada sorbo: lo que manda es el agua misma.' : 'Cada vez que el volumen se multiplica por diez, hay diez veces menos H⁺ en cada sorbo: un paso de pH. Cuenta los dieces.'),
    bien: (v, p) => `${mil(p.veces)} veces son ${dlPasos(p)} dieces: de pH ${p.ph} sube a ${p.ph + dlPasos(p)}. Con muchísima agua se acerca a 7 y no lo pasa: el agua no es una base.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? dlPh(p, t) : p.ph, niv = 20 + 46 * Math.min(1, t * 1.4), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1;
      let s = K.t(14, 16, `${p.nom}: pH ${p.ph}`, 's', 'start') + K.p([[30, 30], [110, 30], [102, 104], [38, 104]], 'fc') + K.r(40, 102 - niv + ola, 60, niv - ola, t > 0.45 ? 'fc' : 'fg', 2)
        + K.r(150, 30, 96, 30, 'fz', 6) + K.t(198, 50, t >= 1 ? 'pH casi 7' : `pH ${r1(ph)}`, 's tc');
      if (t > 0 && t < 1) s += K.p([[112, 22], [142, 12], [142, 30]], 'fa') + K.l(112, 24, 96, 50, 'la gr');
      s += escala(K, 128) + K.p([[PH.x(ph), 120], [PH.x(ph) - 7, 106], [PH.x(ph) + 7, 106]], 'fk');
      [['a', DL.ya, `con ${mil(p.veces)} veces el volumen`], ['b', DL.yb, 'con muchísima agua más']].forEach(([k, y, et], i) => {
        const x = PH.x(v[k]), bien = i ? v.b === 7 : v.a === p.ph + dlPasos(p);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.t(x < 170 ? PH.x(14) : PH.x(0), y - 8, et, 's tm', x < 170 ? 'end' : 'start');
        mem.rastros.forEach(q => { s += K.c(PH.x(q.v[k]), y, 5, 'fM rastro'); });
        if (t > 0) s += K.c(x, y, 10, t >= 1 ? (bien ? 'fo' : 'ff') : 'fa') + K.t(x, y + 4, R(v[k]), 's');
      });
      return s;
    },
  });

  // El antiácido justo: en el vaso hay H⁺ de más y cada cucharada trae OH⁻. Se ponen las cucharadas y se lanza: cada OH⁻ se
  // empareja con un H⁺ y forman agua. Si sobra de alguno, ese manda. La trampa: cada Mg(OH)₂ suelta dos OH⁻.
  const AN = { r: p => ({ x0: 116, w: 150, y: 198, min: 0, max: p.max }) };
  const anOh = (v, p) => R(v.c) * p.un * p.oh;
  XG.ensayo('reacciones-antiacido-justo', {
    guia: G('Pon las cucharadas de antiácido y toca ▶: cada OH⁻ busca un H⁺.'),
    pie: 'Pon las cucharadas y lánzalas.', alto: () => 226, ms: 2200, intentos: 3,
    lanza: () => [310, 198],
    ini: () => ({ c: 0 }),
    asas: p => [asaH('c', AN.r(p))],
    logra: (v, p) => anOh(v, p) === p.h,
    resultado(v, p) { const d = anOh(v, p) - p.h; return d === 0 ? 'Todos se emparejaron: quedó neutro, solo sal y agua.' : d < 0 ? `Sigue ácido: quedaron ${-d} H⁺ sin pareja.` : `Te pasaste: sobraron ${d} OH⁻ y quedó básico.`; },
    sol: p => ({ c: p.h / (p.un * p.oh) }), texto: p => `${p.h / (p.un * p.oh)} cucharadas`,
    aviso: (v, p) => (v.c * p.un === p.h ? 'Contaste un OH⁻ por cada unidad de antiácido. Mira el subíndice de (OH) en la fórmula: cada unidad suelta más de uno.'
      : 'Neutralizar es emparejar: un OH⁻ por cada H⁺. Averigua cuántos OH⁻ trae una cucharada y cuántas hacen falta para todos los H⁺.'),
    bien: (v, p) => `Cada cucharada trae ${p.un} × ${p.oh} = ${p.un * p.oh} OH⁻. Para ${p.h} H⁺: ${p.h} ÷ ${p.un * p.oh} = ${p.h / (p.un * p.oh)} cucharadas, y no sobra ninguno.`,
    dib(v, K, p, t, mem) {
      const oh = anOh(v, p), par = t > 0 ? Math.floor(Math.min(oh, p.h) * Math.min(1, t * 1.15)) : 0, llegan = t > 0 ? oh : 0;
      let s = K.p([[14, 24], [196, 24], [186, 150], [24, 150]], 'fc') + K.t(105, 16, t >= 1 ? '' : `${p.h} H⁺ de más`, 's tm') + K.t(266, 16, p.f, 's') + K.t(266, 32, `${p.un} por cucharada`, 's tm');
      for (let i = 0; i < p.h; i++) { const x = 40 + (i % 6) * 26, y = 46 + Math.floor(i / 6) * 26; s += i < par ? K.c(x - 4, y, 6, 'fc') + K.c(x + 5, y, 6, 'fc') : K.c(x, y, 8, 'ff') + K.t(x, y + 4, 'H⁺', 's'); }
      for (let i = par; i < llegan; i++) { const j = i - par, x = 212 + (j % 6) * 20, y = 52 + Math.floor(j / 6) * 18; if (j < 36) s += K.c(x, y + (1 - Math.min(1, t * 2)) * -20, 6.5, 'fa'); }
      if (t <= 0) for (let i = 0; i < R(v.c); i++) s += K.r(212 + (i % 5) * 22, 56 + Math.floor(i / 5) * 26, 18, 9, 'fa', 4) + K.l(230 + (i % 5) * 22 - 18, 60 + Math.floor(i / 5) * 26, 204 + (i % 5) * 22, 72 + Math.floor(i / 5) * 26, 'lm');
      mem.rastros.forEach((q, j) => { s += K.t(326, 150 + j * 13, `${q.v.c} cucharadas ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 105, 172, 170, oh === p.h, oh === p.h ? 'neutro' : oh < p.h ? `ácido: sobran ${p.h - oh} H⁺` : `básico: sobran ${oh - p.h} OH⁻`);
      return s + riel(K, AN.r(p), 'cucharadas', `${R(v.c)}`);
    },
  });

  // El acuario: el agua quedó básica y los peces la necesitan en 7. Se escoge qué echar (agua, vinagre o bicarbonato) y cuántas
  // medidas. El agua sola acerca a 7 sin llegar; la base lo empeora; el ácido, bien contado, lo deja justo.
  const AC = { bx: q => 196 + q * 52, n: p => ({ x0: 104, w: 150, y: 208, min: 0, max: p.max }) };
  const acPh = (v, p, t = 1) => { const q = R(v.q), n = v.n * t; return q === 0 ? p.meta + (p.ph - p.meta) * Math.pow(0.6, n) : tope(p.ph + (q === 1 ? -1 : 1) * p.paso * n, 0, 14); };
  XG.ensayo('reacciones-acuario-ajusta', {
    guia: G('Lleva la pinza al frasco que vas a usar, pon cuántas medidas y toca ▶.'),
    pie: 'Escoge qué echar y cuánto.', alto: () => 236, ms: 2200, intentos: 3, vive: true,
    lanza: () => [312, 208],
    ini: () => ({ q: 0, n: 0 }),
    asas: p => [{ k: 'q', min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [AC.bx(v.q), 132], de: x => (x - 196) / 52 }, asaH('n', AC.n(p))],
    logra: (v, p) => Math.abs(acPh(v, p) - p.meta) < 1e-9,
    resultado: (v, p) => `El pH quedó en ${r1(acPh(v, p))}.${Math.abs(acPh(v, p) - p.meta) < 1e-9 ? ' Justo para los peces.' : v.q === 0 && v.n > 0 ? ' Se acercó, pero no llega.' : ''}`,
    sol: p => ({ q: p.ph > p.meta ? 1 : 2, n: Math.abs(p.ph - p.meta) / p.paso }), texto: p => `${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.ops[p.ph > p.meta ? 1 : 2]}`,
    aviso: (v, p) => (v.q === 0 ? 'El agua solo acerca el pH a 7 sin llegar nunca. Para moverlo de verdad hace falta lo contrario de lo que sobra.'
      : (v.q === 2) === (p.ph > p.meta) ? `Echaste algo del mismo lado: el acuario está ${p.ph > 7 ? 'básico' : 'ácido'} y eso lo aleja más del 7.` : 'Vas con la sustancia correcta. Ahora cuenta cuántos pasos de medio punto hay desde donde está hasta el 7.'),
    bien: (v, p) => `El agua está ${p.ph > 7 ? 'básica' : 'ácida'} (pH ${p.ph}): se corrige con ${p.ph > 7 ? 'un ácido' : 'una base'}. De ${p.ph} a ${p.meta} hay ${Math.abs(p.ph - p.meta)} puntos: ${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.paso}.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? acPh(v, p, t) : p.ph, q = tope(R(v.q), 0, 2);
      let s = K.r(14, 40, 150, 110, 'fc', 6) + K.r(17, 56, 144, 91, 'fa', 3) + burbujas(K, 40, 140, 70, mem.reloj, 3) + burbujas(K, 130, 140, 60, (mem.reloj || 0) + 0.3, 2)
        + K.p([[70, 100], [100, 90], [112, 100], [100, 110]], 'fg') + K.p([[112, 100], [124, 92], [124, 108]], 'fg') + K.l(60, 146, 54, 116, 'lo gr') + K.l(64, 146, 70, 122, 'lo gr')
        + K.r(40, 10, 98, 26, 'fz', 6) + K.t(89, 28, `pH ${r1(ph)}`, 's tc');
      p.ops.forEach((o, i) => { s += K.r(AC.bx(i) - 14, 58, 28, 46, i === q ? 'fa' : 'fc', 5) + K.r(AC.bx(i) - 7, 48, 14, 10, 'fz', 2) + K.t(AC.bx(i), i === 1 ? 26 : 40, o, 's tm'); });
      s += K.l(AC.bx(0), 132, AC.bx(2), 132, 'ls') + K.l(AC.bx(v.q), 106, AC.bx(v.q), 122, 'la gr');
      if (t > 0 && t < 1) s += K.pl([[AC.bx(q), 58], [AC.bx(q) - 30, 30], [150, 44]], 'la d');
      mem.rastros.forEach((z, j) => { s += K.t(14, 170 + j * 13, `${z.v.n} de ${p.ops[tope(R(z.v.q), 0, 2)]}: pH ${r1(acPh(z.v, p))}`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 250, 168, 150, Math.abs(ph - p.meta) < 1e-9, `quedó en pH ${r1(ph)}`);
      return s + riel(K, AC.n(p), 'medidas', `${R(v.n)}`);
    },
  });

  // La curva de una neutralización: se va echando base a un ácido. Se arrastra dónde da el salto la curva y dónde termina.
  // Idea: cambia poco, salta cuando se emparejan todos los H⁺ y, si se sigue echando base, termina básica.
  const CU = { x: m => 52 + m * 6.4, y: q => 178 - q * 10, fin: z => 3 + 4 * z };
  const cuPh = (p, v, m) => { const lo = p.ph0 + 0.03 * m, hi = CU.fin(v.z) + 0.02 * (m - p.total); return lo + (Math.max(lo, hi) - lo) / (1 + Math.exp(-(m - v.s) * 0.9)); };
  XG.tacto('reacciones-curva-neutraliza', {
    guia: G('Arrastra la ficha de abajo hasta donde salta la curva y la de la derecha hasta donde termina.'),
    pie: 'Arma la curva: dónde salta y dónde termina.', alto: () => 222,
    ini: () => ({ s: 0, z: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.total, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [CU.x(v.s), 198], de: x => (x - 52) / 6.4 },
      { k: 'z', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [CU.x(p.total) + 12, CU.y(CU.fin(v.z))], de: (x, y) => ((178 - y) / 10 - 3) / 4 }],
    ok: (v, p) => v.s === p.justo && v.z === 2,
    sol: p => ({ s: p.justo, z: 2 }), texto: p => `salta a los ${p.justo} mL y termina básica`,
    dib(v, K, p, f) {
      let s = K.l(CU.x(0), CU.y(0), CU.x(p.total), CU.y(0), 'lm') + K.l(CU.x(0), CU.y(0), CU.x(0), CU.y(14), 'lm') + K.t(CU.x(0) - 4, 18, 'pH', 's tm', 'end') + K.t(CU.x(p.total), 216, 'mL de base', 's tm', 'end')
        + K.l(CU.x(0), CU.y(7), CU.x(p.total), CU.y(7), 'lr d');
      for (let q = 0; q <= 14; q += 7) s += K.t(CU.x(0) - 6, CU.y(q) + 4, q, 's tm', 'end');
      for (let m = 0; m <= p.total; m += 8) s += K.l(CU.x(m), CU.y(0), CU.x(m), CU.y(0) + 4, 'lm') + K.t(CU.x(m), CU.y(0) + 16, m, 's tm');
      const pts = []; for (let m = 0; m <= p.total + 1e-9; m += 0.5) pts.push([CU.x(m), CU.y(tope(cuPh(p, v, m), 0, 14))]);
      s += K.pl(pts, 'la gr') + K.t(CU.x(p.total) - 6, CU.y(11) - 8, 'básica', 's tm', 'end') + K.t(CU.x(p.total) - 6, CU.y(3) + 14, 'ácida', 's tm', 'end');
      if (f > 0) s += K.f(f, K.l(CU.x(p.justo), CU.y(0), CU.x(p.justo), CU.y(14), 'lo d') + K.t(CU.x(p.justo) - 6, CU.y(13), 'aquí se emparejan', 's to', 'end') + K.t(CU.x(p.justo) - 6, CU.y(13) + 14, 'todos los H⁺', 's to', 'end'));
      return s;
    },
    aviso: (v, p) => (v.s !== p.justo ? 'El salto no ocurre en cualquier parte: aparece cuando ya no quedan H⁺ libres, justo cuando la base echada los empareja a todos.'
      : v.z === 1 ? 'Después del punto justo se sigue echando base: esos OH⁻ ya no tienen con quién emparejarse. La mezcla no se queda en 7.' : 'Si se echa más base de la que hacía falta, sobra OH⁻: piensa de qué lado del 7 queda la mezcla.'),
    bien: (v, p) => `Hasta los ${p.justo} mL casi no cambia; ahí se emparejan todos los H⁺ y el pH salta. Con ${p.total - p.justo} mL de base de más, sobran OH⁻: termina básica.`,
  });

  // En movimiento: ¿cómo queda la mezcla? En el vaso hay H⁺ y caen OH⁻. Se lleva la ficha a ácida, neutra o básica y, al
  // soltarla, se emparejan de verdad y forman agua: el que sobre, manda.
  const SI = { x: q => 50 + q * 80, y: 180 };
  XG.suelta('reacciones-sobra-ion', {
    guia: G('Lleva la ficha a cómo quedará la mezcla y suéltala: los iones se emparejan.'),
    alto: 210, ms: 2100, pie: 'Lleva la ficha y suéltala.',
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [SI.x(x), SI.y], de: px => (px - 50) / 80 }),
    meta: t => (t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3),
    dib(t, x, K, p, f) {
      const mn = Math.min(t.h, t.oh), par = f > 0 ? Math.floor(mn * Math.min(1, f * 1.2) + 1e-6) : 0, meta = t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3;
      let s = K.p([[20, 14], [320, 14], [308, 140], [32, 140]], 'fc') + K.t(40, 38, 'H⁺', 's', 'start') + K.t(40, 122, 'OH⁻', 's', 'start');
      for (let i = par; i < t.h; i++) s += K.c(84 + i * 24, 34, 8, 'ff');
      for (let i = par; i < t.oh; i++) s += K.c(84 + i * 24, 118, 8, 'fa');
      for (let i = 0; i < par; i++) s += K.c(78 + i * 24, 76, 7, 'fc') + K.c(88 + i * 24, 76, 7, 'fc');
      if (par) s += K.t(40, 80, 'agua', 's tm', 'start');
      if (f >= 1) s += K.t(300, t.h > t.oh ? 38 : 122, t.h === t.oh ? '' : `sobran ${Math.abs(t.h - t.oh)}`, 's tf', 'end');
      s += K.l(SI.x(0), SI.y, SI.x(3), SI.y, 'lm');
      ['', 'ácida', 'neutra', 'básica'].forEach((z, i) => { s += K.c(SI.x(i), SI.y, 4, 'fM') + K.t(SI.x(i), SI.y + 22, z, 's tm'); });
      if (f > 0) s += K.c(SI.x(x), SI.y, 11, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa');
      return s;
    },
    falla: (t, x) => `Se emparejaron ${Math.min(t.h, t.oh)} y ${t.h === t.oh ? 'no sobró ninguno' : `sobraron ${Math.abs(t.h - t.oh)} ${t.h > t.oh ? 'H⁺' : 'OH⁻'}`}: no queda ${['', 'ácida', 'neutra', 'básica'][x] || 'así'}. Manda el ion que queda sin pareja.`,
    cuenta: t => (t.h === t.oh ? `$${t.h} - ${t.oh} = 0$: neutra` : `$${Math.max(t.h, t.oh)} - ${Math.min(t.h, t.oh)} = ${Math.abs(t.h - t.oh)}$ ${t.h > t.oh ? 'H⁺ libres: ácida' : 'OH⁻ libres: básica'}`),
  });

  return { mol, balanza };
})();
;
//#archivo js/games/cn-ecosistemas.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-ecosistemas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Los seres vivos se dibujan con BIO
// (js/explora-bio.js), solo dentro de `dib`. Ningún color escrito: clases del tema.
const CNECO = (() => {
  const R = Math.round;
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const milT = x => mil(x).replace(/ /g, '\\,');
  const num = x => String(R(x * 10000) / 10000);
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const bio = (x, y, s, nom, o) => (typeof BIO !== 'undefined' && BIO[nom] ? BIO.en(x, y, s, nom, o) : `<circle class="xf fa" cx="${R(x)}" cy="${R(y)}" r="${R(12 * s)}"/>`);
  const aro = r => (x, y) => `<circle class="xl la d" cx="${R(x * 10) / 10}" cy="${R(y * 10) / 10}" r="${r}"/>`;
  const marca = (K, x, y, r, ok) => `<circle class="xf ${ok ? 'bien' : 'mal'}" cx="${K.n(x)}" cy="${K.n(y)}" r="${r}"/>`;
  const G1 = (escena, texto) => [[escena, texto, { tile: '●', slot: 'ahí' }]];
  // Flecha de a hacia b, recortada para no pisar las figuras.
  const flecha = (K, a, b, cls, m = 22) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < m * 2 + 6) return ''; const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return K.ar(a[0] + ux * m, a[1] + uy * m, b[0] - ux * m, b[1] - uy * m, cls); };
  // Asas sobre un riel horizontal o vertical (y0: donde queda el mínimo; y1: el máximo).
  const rh = (k, x0, x1, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * (x1 - x0), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) });
  const rv = (k, x, y0, y1, min, max, paso, cara) => ({ k, min, max, paso, cara: cara || XG.asa.v, en: v => [x, y0 + (v[k] - min) / (max - min) * (y1 - y0)], de: (px, py) => min + (py - y0) / (y1 - y0) * (max - min) });
  const riel = (K, x0, x1, y, n) => { let s = K.l(x0, y, x1, y, 'lm'); for (let i = 0; i <= n; i++) s += K.l(x0 + (x1 - x0) * i / n, y - 3, x0 + (x1 - x0) * i / n, y + 3, 'lm'); return s; };

  // ══ icf-cn-ecosistemas-1 · Cadenas y pirámides tróficas ══

  // Los pisos de la cadena: cada ser vivo se sube al piso que ocupa. El descomponedor no ocupa ninguno: se queda abajo.
  const PX = i => 34 + i * 52, PY = k => (k < 1 ? 216 - 62 * Math.max(0, k) : 196 - 42 * k);
  XG.tacto('ecosistemas-pisos', {
    guia: G1('drag', 'Sube cada ser vivo al piso que ocupa en la cadena. El que no ocupa ningún piso se queda abajo.'),
    pie: 'Arrastra cada ser vivo a su piso.', alto: () => 244,
    ini: p => Object.fromEntries(p.seres.map((_, i) => ['s' + i, 0])),
    asas: p => p.seres.map((_, i) => ({ k: 's' + i, min: 0, max: 4, paso: 1, r: 18, cara: aro(19), en: v => [PX(i), PY(v['s' + i])], de: (x, y) => (y > 154 ? (216 - y) / 62 : (196 - y) / 42) })),
    ok: (v, p) => p.seres.every((q, i) => v['s' + i] === q.niv),
    sol: p => Object.fromEntries(p.seres.map((q, i) => ['s' + i, q.niv])),
    texto: p => p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → '),
    dib(v, K, p, f) {
      const N = ['', 'productor', 'primario', 'secundario', 'terciario'], pos = i => [PX(i), PY(v['s' + i])];
      let s = '';
      for (let k = 1; k <= 4; k++) s += K.r(8, PY(k) - 20, 324, 40, k % 2 ? 'fc' : 'fz', 4) + K.t(328, PY(k) + 4, N[k], 's tm', 'end');
      const ord = p.seres.map((q, i) => [q.niv, i]).filter(a => a[0] > 0 && v['s' + a[1]] > 0.5).sort((a, b) => a[0] - b[0]);
      for (let j = 0; j + 1 < ord.length; j++) s += K.f(f, flecha(K, pos(ord[j][1]), pos(ord[j + 1][1]), 'lg', 20));
      p.seres.forEach((q, i) => { const [x, y] = pos(i); s += K.f(f, marca(K, x, y, 19, R(v['s' + i]) === q.niv)) + bio(x, y - 2, 0.7, q.b, q.o) + K.t(x, y + 19, q.n, 's'); });
      return s;
    },
    aviso(v, p) {
      const h = p.seres.findIndex(q => !q.niv);
      if (h >= 0 && v['s' + h] > 0) return `${p.seres[h].n[0].toUpperCase()}${p.seres[h].n.slice(1)} no ocupa un piso de la fila: recibe los restos de todos los niveles y los devuelve al suelo.`;
      return 'Empieza por quien fabrica su comida con luz y cuenta las flechas desde ahí: cada «es comido por» sube un piso.';
    },
    bien: (v, p) => `${p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → ')}: cada flecha sube un piso, y el descomponedor recibe de todos.`,
    lee: (v, p) => p.seres.filter(q => q.niv).sort((a, b) => a.niv - b.niv).map(q => q.n).join(' → '),
  });

  // La punta de la flecha: en una red, cada lazo se convierte en flecha llevando su punta hacia quien come.
  const lazo = (p, i) => { const [a, b, d] = p.lazos[i], A = p.nodos[a], B = p.nodos[b]; return { A, B, d, mx: (A.x + B.x) / 2, my: (A.y + B.y) / 2, dx: B.x - A.x, dy: B.y - A.y }; };
  XG.tacto('ecosistemas-flechas', {
    guia: G1('drag', 'Lleva el punto de cada lazo hacia uno de sus dos extremos: ahí queda la punta de la flecha.'),
    pie: 'Arrastra la punta de cada flecha.', alto: () => 232,
    ini: p => Object.fromEntries(p.lazos.map((_, i) => ['l' + i, 0])),
    asas: p => p.lazos.map((_, i) => { const L = lazo(p, i), k = 'l' + i; return { k, min: -1, max: 1, paso: 1, cara: XG.asa.punto, en: v => [L.mx + v[k] * 0.26 * L.dx, L.my + v[k] * 0.26 * L.dy], de: (x, y) => ((x - L.mx) * L.dx + (y - L.my) * L.dy) / (L.dx * L.dx + L.dy * L.dy) / 0.26 }; }),
    ok: (v, p) => p.lazos.every((l, i) => v['l' + i] === l[2]),
    sol: p => Object.fromEntries(p.lazos.map((l, i) => ['l' + i, l[2]])),
    texto: p => p.lazos.map(([a, b, d]) => (d > 0 ? `${p.nodos[a].n} → ${p.nodos[b].n}` : `${p.nodos[b].n} → ${p.nodos[a].n}`)).join(', '),
    dib(v, K, p, f) {
      let s = '';
      p.lazos.forEach((l, i) => {
        const L = lazo(p, i), x = v['l' + i], a = [L.A.x, L.A.y], b = [L.B.x, L.B.y], cola = x > 0 ? a : b, punta = x > 0 ? b : a, bueno = R(x) === l[2];
        if (Math.abs(x) < 0.5) { s += K.l(L.mx - L.dx * 0.3, L.my - L.dy * 0.3, L.mx + L.dx * 0.3, L.my + L.dy * 0.3, 'lm d'); return; }
        s += flecha(K, cola, punta, f >= 1 ? (bueno ? 'lo' : 'lf') : 'la', 24);
        if (f > 0 && f < 1) s += K.c(cola[0] + (punta[0] - cola[0]) * (0.2 + 0.6 * f), cola[1] + (punta[1] - cola[1]) * (0.2 + 0.6 * f), 4, 'fG');
      });
      p.nodos.forEach(q => { s += bio(q.x, q.y - 2, 0.7, q.b, q.o) + K.t(q.x, q.y + 20, q.n, 's'); });
      return s + K.f(f, K.t(170, 14, 'la energía viaja de la comida hacia quien se la come', 's tg'));
    },
    aviso: (v, p) => (p.lazos.some((_, i) => !v['l' + i]) ? 'Quedó un lazo sin punta: decide en cada uno quién es la comida y quién se la come.'
      : 'La flecha no es una lanza que señala a la víctima: muestra hacia dónde pasa la energía. Léela como «es comido por».'),
    bien: () => 'Cada flecha sale de la comida y llega a quien se la come: ese es el camino de la energía.',
    lee: (v, p) => p.lazos.map(([a, b, d]) => (d > 0 ? `${p.nodos[a].n} → ${p.nodos[b].n}` : `${p.nodos[b].n} → ${p.nodos[a].n}`)).slice(0, 3).join(' · '),
  });

  // El potrero del gavilán: se escoge cuántas hectáreas de pasto y se deja subir la energía por la pirámide (la décima parte en
  // cada paso). Se logra con el potrero más pequeño que todavía alimenta al cazador de arriba.
  const ptLlega = (p, h) => h * p.porHa / 1000, ptMin = p => Math.ceil(p.pide * 1000 / p.porHa - 1e-9);
  XG.ensayo('ecosistemas-potrero', {
    guia: G1('drag', 'Escoge las hectáreas de pasto y toca ▶: la energía sube por la pirámide hasta el cazador.'),
    pie: 'Escoge las hectáreas y deja subir la energía.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 206],
    ini: () => ({ h: 1 }),
    asas: p => [rh('h', 30, 230, 206, 1, p.max, 1)],
    logra: (v, p) => v.h === ptMin(p),
    resultado: (v, p) => { const ll = mil(ptLlega(p, v.h)); return v.h < ptMin(p) ? `Con ${num(v.h)} ha, al ${p.caza} le llegan ${ll} kJ y necesita ${p.pide}: no alcanza.` : v.h > ptMin(p) ? `Le llegan ${ll} kJ: alcanza, pero con menos potrero también alcanzaba.` : `Le llegan ${ll} kJ: alcanza, y con una hectárea menos ya no.`; },
    sol: p => ({ h: ptMin(p) }), texto: p => `${ptMin(p)} hectáreas`,
    aviso: (v, p) => 'De cada piso al siguiente pasa cerca de la décima parte. Cuenta los pasos que hay entre el pasto y el cazador y mira cuánto le llega de una sola hectárea.',
    bien: (v, p) => `Cada hectárea le deja ${num(p.porHa / 1000)} kJ al último nivel (tres pasos: entre 1 000). Con ${ptMin(p)} ha llegan ${mil(ptLlega(p, ptMin(p)))} kJ, y pide ${p.pide}.`,
    lee: (v, p) => `$${milT(v.h * p.porHa)} \\to ${milT(v.h * p.porHa / 10)} \\to ${milT(v.h * p.porHa / 100)} \\to ${num(ptLlega(p, v.h))}$`,
    dib(v, K, p, t, mem) {
      const h = R(v.h), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.t(16, 24, `${h} ha de potrero`, 's', 'start') + K.t(160, 24, `el ${p.caza} pide ${p.pide} kJ`, 's tg', 'start') + bio(308, 26 + ola, 0.6, p.bio[3], p.o);
      for (let i = 0; i < 16; i++) s += K.r(16 + (i % 4) * 28, 36 + Math.floor(i / 4) * 28, 26, 26, i < h ? 'su' : 'fc', 3);
      p.cadena.forEach((nom, i) => {
        const y = 122 - i * 30, w = 164 - i * 36, x = 160 + i * 18, ya = t > 0 && t >= i * 0.24 + 0.05;
        s += K.r(x, y, w, 26, ya ? 'fa' : 'fc', 4) + K.t(x + w / 2, y + 17, ya ? `${mil(h * p.porHa / 10 ** i)} kJ` : nom, 's');
      });
      if (t >= 1) { const ok = ptLlega(p, h) >= p.pide; s += K.r(160, 156, 164, 22, ok ? 'bien' : 'mal', 4) + K.t(242, 171, ok ? 'le alcanza' : 'pasa hambre', 's'); }
      s += riel(K, 30, 230, 206, p.max - 1);
      mem.rastros.forEach(q => { s += K.r(30 + (q.v.h - 1) / (p.max - 1) * 200 - 2, 190, 4, 10, 'fM rastro', 1); });
      return s + K.t(30, 230, `cada hectárea guarda ${mil(p.porHa)} kJ en pasto`, 's tm', 'start');
    },
  });

  // Redes: dibujo común de «quitar una especie» (lazos de la comida a quien come, la que falta tachada, y el efecto real al correr).
  const red = (K, p, t) => {
    let s = '';
    p.lazos.forEach(([i, j]) => { s += flecha(K, [p.nodos[i].x, p.nodos[i].y], [p.nodos[j].x, p.nodos[j].y], i === p.fuera || j === p.fuera ? 'lm d' : 'lm', 24); });
    p.nodos.forEach((q, i) => {
      const e = tope(p.efecto[i] || 0, -1.5, 1), sc = 0.7 * (1 + 0.28 * e * t);
      s += i === p.fuera ? `<g opacity="0.3">${bio(q.x, q.y - 2, 0.7, q.b, q.o)}</g>` + K.l(q.x - 14, q.y - 14, q.x + 14, q.y + 12, 'lf') + K.l(q.x - 14, q.y + 12, q.x + 14, q.y - 14, 'lf') : bio(q.x, q.y - 2, sc, q.b, q.o);
      s += K.t(q.x, q.y + 22, q.n, 's');
    });
    return s;
  };
  const efectos = p => { const de = e => p.nodos.filter((_, i) => i !== p.fuera && (p.efecto[i] || 0) * e > 0).map(q => q.n).join(' y '); return `Suben: ${de(1) || 'nadie'}. Bajan: ${de(-1) || 'nadie'}.`; };

  // Quitar una especie de la laguna: se predice quién sube y quién baja, y se pone a correr la red.
  XG.ensayo('ecosistemas-quita', {
    guia: G1('drag', 'Sube o baja el punto de cada especie para decir qué le pasará, y toca ▶ para ver la laguna.'),
    pie: 'Predice qué le pasa a cada especie y pon a correr la red.', alto: () => 240, ms: 2600,
    lanza: () => [306, 214],
    ini: p => Object.fromEntries(p.pide.map(i => ['e' + i, 0])),
    asas: p => p.pide.map(i => { const q = p.nodos[i]; return rv('e' + i, q.x + 32, q.y, q.y - 16, 0, 1, 1); }).map(m => ({ ...m, min: -1 })),
    logra: (v, p) => p.pide.every(i => v['e' + i] === p.efecto[i]),
    resultado: (v, p) => `${efectos(p)} Acertaste ${p.pide.filter(i => R(v['e' + i]) === p.efecto[i]).length} de ${p.pide.length}.`,
    sol: p => Object.fromEntries(p.pide.map(i => ['e' + i, p.efecto[i]])), texto: p => efectos(p),
    aviso: () => 'Mira primero a los vecinos directos: a quién se comía la especie que falta (queda sin quien la frene) y quién se la comía (pierde comida). Después sigue un lazo más.',
    bien: (v, p) => `${efectos(p)} ${p.porque}`,
    lee: (v, p) => efectos(p),
    dib(v, K, p, t, mem) {
      let s = red(K, p, t);
      p.pide.forEach(i => {
        const q = p.nodos[i], x = q.x + 32, y = q.y - v['e' + i] * 16;
        s += K.l(x, q.y - 16, x, q.y + 16, 'lm') + K.t(x + 12, q.y - 12, '▲', 's tm') + K.t(x + 12, q.y + 20, '▼', 's tm');
        mem.rastros.forEach(r => { s += K.c(x - 7, q.y - r.v['e' + i] * 16, 3, 'fM rastro'); });
        s += (t >= 1 ? marca(K, x, y, 11, R(v['e' + i]) === p.efecto[i]) : '') + K.c(x, y, 5, 'fG');
      });
      return s + K.t(12, 16, p.rotulo, 's tm', 'start');
    },
  });

  // El mercurio de la ciénaga: lo que no se degrada se concentra diez veces en cada paso. Con lo medido en el pez de arriba se
  // reconstruye cuánto tienen las algas, y se pesca el nivel más alto que todavía cumple la norma.
  const hgC = (p, v, i) => R(p.algas[tope(R(v.a), 0, p.algas.length - 1)] * 10 ** i * 1e6) / 1e6;
  const hgMejor = (p, v) => { let m = -1; p.niveles.forEach((_, i) => { if (hgC(p, v, i) <= p.norma) m = i; }); return m; };
  XG.ensayo('ecosistemas-mercurio', {
    guia: G1('drag', 'Escoge cuánto mercurio tienen las algas, sube la canasta al nivel que vas a pescar y toca ▶.'),
    pie: 'Escoge el mercurio de las algas y el nivel que se pesca.', alto: () => 244, ms: 2600,
    lanza: () => [300, 160],
    ini: () => ({ a: 0, n: 0 }),
    asas: p => [rh('a', 40, 40 + 56 * (p.algas.length - 1), 214, 0, p.algas.length - 1, 1), rv('n', 172, 176, 44, 0, 3, 1)],
    logra: (v, p) => hgC(p, v, 3) === p.medido && v.n === hgMejor(p, v),
    resultado(v, p) {
      const top = hgC(p, v, 3), c = hgC(p, v, R(v.n));
      return top !== p.medido ? `Con ${num(hgC(p, v, 0))} en las algas, el ${p.niveles[3]} tendría ${num(top)} mg/kg, y se midieron ${p.medido}.`
        : c > p.norma ? `Las algas sí cuadran, pero lo que pescaste tiene ${num(c)} mg/kg: pasa la norma.`
          : R(v.n) < hgMejor(p, v) ? 'Lo que pescaste es seguro, pero hay un nivel más alto que también cumple la norma.' : `Cuadra con lo medido y pescaste lo más alto que cumple: ${num(c)} mg/kg.`;
    },
    sol: p => { const a = p.algas.findIndex(x => R(x * 1000 * 1e6) / 1e6 === p.medido), v = { a, n: 0 }; return { a, n: hgMejor(p, v) }; },
    texto: p => { const a = p.algas.findIndex(x => R(x * 1000 * 1e6) / 1e6 === p.medido); return `algas con ${num(p.algas[a])} mg/kg; se pesca ${p.niveles[hgMejor(p, { a })]}`; },
    aviso: (v, p) => 'Cada nivel junta lo de todo lo que come: la concentración se multiplica por diez en cada paso. Devuélvete desde lo medido arriba, paso por paso, y compara cada nivel con la norma.',
    bien: (v, p) => `${p.niveles.map((n, i) => `${n} ${num(hgC(p, v, i))}`).join(' → ')} mg/kg. Solo hasta el nivel de ${p.niveles[hgMejor(p, v)]} se cumple la norma de ${p.norma}.`,
    lee: (v, p) => `$${[0, 1, 2, 3].map(i => num(hgC(p, v, i))).join(' \\to ')}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), ok1 = hgC(p, v, 3) === p.medido;
      let s = '';
      p.niveles.forEach((nom, i) => {
        const y = 176 - i * 44, ya = t > 0 && t >= i * 0.22 + 0.1;
        s += K.r(14, y - 18, 136, 36, ya ? 'fa' : 'fc', 5) + bio(36, y, 0.5, p.bio[i], p.o && p.o[i]) + K.t(60, y + (ya ? -3 : 4), nom, 's', 'start') + (ya ? K.t(60, y + 12, `${num(hgC(p, v, i))} mg/kg`, 's tg', 'start') : '');
      });
      s += K.l(172, 176, 172, 44, 'lm') + K.t(172, 30, 'pesca', 's tm');
      mem.rastros.forEach(q => { s += K.r(162, 176 - q.v.n * 44 - 3, 6, 6, 'fM rastro', 1); });
      s += K.r(160, 176 - v.n * 44 - 9, 24, 18, t >= 1 ? (ok1 && hgC(p, v, n) <= p.norma && n === hgMejor(p, v) ? 'bien' : 'mal') : 'fg', 4);
      s += K.r(196, 20, 134, 50, t >= 1 ? (ok1 ? 'bien' : 'mal') : 'fc', 6) + K.t(263, 38, `medido en ${p.niveles[3]}`, 's tm') + K.t(263, 58, `${p.medido} mg/kg`, 's')
        + K.r(196, 80, 134, 50, 'fc', 6) + K.t(263, 98, 'norma para comer', 's tm') + K.t(263, 118, `máximo ${p.norma} mg/kg`, 's');
      s += K.l(40, 214, 40 + 56 * (p.algas.length - 1), 214, 'lm') + K.t(40 + 56 * (p.algas.length - 1) + 22, 218, 'mg/kg en algas', 's tm', 'start');
      p.algas.forEach((x, i) => { s += K.l(40 + i * 56, 210, 40 + i * 56, 218, 'lm') + K.t(40 + i * 56, 238, num(x), 's tm'); });
      return s;
    },
  });

  // Dos mesas con el mismo maíz: unos comen el maíz y otros la carne del animal que lo comió. Se sientan las personas que cada
  // mesa alcanza a alimentar; al comprobar se ve la energía que de verdad llega a cada una.
  const mesas = p => [p.campo / 10 / p.pide, p.campo / 100 / p.pide];
  XG.tacto('ecosistemas-plato', {
    guia: G1('drag', 'Arrastra el final de cada fila: sienta a las personas que ese alimento alcanza a sostener.'),
    pie: 'Arrastra el final de cada fila de personas.', alto: () => 232,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [rh('a', 118, 118 + p.max * 15, 104, 0, p.max, 1), rh('b', 118, 118 + p.max * 15, 188, 0, p.max, 1)],
    ok: (v, p) => v.a === mesas(p)[0] && v.b === mesas(p)[1],
    sol: p => ({ a: mesas(p)[0], b: mesas(p)[1] }), texto: p => `${mesas(p)[0]} personas con el maíz y ${mesas(p)[1]} con la carne`,
    vivo: v => `Mesa del maíz: ${num(v.a)} · mesa de la carne: ${num(v.b)}`,
    dib(v, K, p, f) {
      const [A, B] = mesas(p);
      let s = K.r(12, 8, 316, 38, 'su', 6) + [0, 1, 2, 3, 4].map(i => bio(34 + i * 28, 28, 0.5, 'mata')).join('') + K.t(320, 32, `${mil(p.campo)} kJ en maíz`, 's', 'end');
      [['a', 104, 'comen el maíz', A, p.campo / 10], ['b', 188, `comen ${p.animal} que comió ese maíz`, B, p.campo / 100]].forEach(([k, y, rot, cabe, llega]) => {
        s += K.t(14, y - 28, rot, 's tm', 'start') + bio(34, y, 0.6, 'mata') + (k === 'b' ? K.ar(52, y, 62, y, 'lm') + bio(84, y, 0.55, p.bio) : '') + K.l(118, y + 16, 118 + p.max * 15, y + 16, 'ls');
        for (let i = 1; i <= R(v[k]); i++) s += (f >= 1 && i > cabe ? marca(K, 118 + (i - 0.5) * 15, y, 8, false) : '') + bio(118 + (i - 0.5) * 15, y, 0.4, 'persona');
        s += K.f(f, K.t(118, y + 32, `llegan ${mil(llega)} kJ: alcanza para ${cabe}`, 's tg', 'start'));
      });
      return s;
    },
    aviso: (v, p) => (v.a === v.b ? 'Las dos mesas no pueden quedar iguales: la carne pasó por un nivel más, y en ese paso el animal gastó casi toda la energía.'
      : v.a !== mesas(p)[0] ? 'A quien come el maíz le llega cerca de la décima parte de lo que guardó la planta: reparte eso entre lo que pide cada persona.'
        : 'El animal se queda con la décima parte del maíz, y quien se lo come, con la décima parte de eso: son dos pasos.'),
    bien: (v, p) => `Con el maíz llegan ${mil(p.campo / 10)} kJ: ${mesas(p)[0]} personas. Con la carne, ${mil(p.campo / 100)} kJ: ${mesas(p)[1]}. Comer un nivel más abajo rinde diez veces más.`,
    lee: (v, p) => `$${milT(p.campo)} \\div 10 = ${milT(p.campo / 10)}$; $${milT(p.campo / 10)} \\div 10 = ${milT(p.campo / 100)}$`,
  });

  // En movimiento: se sube al animal por la pirámide y, al soltarlo, la energía sube: come o pasa hambre.
  const snE = (t, i) => t.base / 10 ** i, snY = i => 190 - i * 46;
  XG.suelta('ecosistemas-sube-nivel', {
    guia: G1('drag', 'Sube al animal hasta el piso más alto en que todavía le alcanza la energía, y suéltalo.'),
    alto: 232, ms: 2000, pie: 'Sube al animal y suéltalo.',
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: aro(20), en: x => [296, snY(x)], de: (px, py) => (190 - py) / 46 }),
    meta: t => { let m = 1; for (let i = 1; i <= 3; i++) if (snE(t, i) >= t.pide) m = i; return m; },
    dib(t, x, K, p, f) {
      const N = ['productores', '1.er consumidor', '2.º consumidor', '3.º'];
      let s = '';
      for (let i = 0; i < 4; i++) {
        const y = snY(i), w = 240 - i * 60, ya = i === 0 || (f > 0 && f >= i * 0.25);
        s += K.r(20 + i * 30, y - 19, w, 38, ya ? 'fa' : 'fc', 4) + K.t(140, y - (ya ? 3 : -4), N[i], 's') + (ya ? K.t(140, y + 13, `${mil(snE(t, i))} kJ`, 's tg') : '');
      }
      const y = snY(x), ok = snE(t, R(x)) >= t.pide && (R(x) === 3 || snE(t, R(x) + 1) < t.pide) && x >= 1;
      return s + (f >= 1 ? marca(K, 296, y, 21, ok) : '') + bio(296, y - 2, 0.6, t.b, t.o) + K.t(296, y + 24 > 222 ? y - 24 : y + 24, `pide ${mil(t.pide)}`, 's tm');
    },
    falla: (t, x) => (x < 1 ? 'Ese piso es de quienes fabrican su comida con luz: un animal va más arriba.' : snE(t, x) < t.pide ? `Ahí solo llegan ${mil(snE(t, x))} kJ y necesita ${mil(t.pide)}: pasa hambre.` : 'Ahí le sobra energía: todavía puede vivir un piso más arriba.'),
    cuenta(t, p) { const m = GAMES['ecosistemas-sube-nivel'].meta(t, p); return `$${Array.from({ length: m + 2 > 4 ? 4 : m + 2 }, (_, i) => milT(snE(t, i))).join(' \\to ')}$`; },
  });

  // ══ icf-cn-ecosistemas-2 · Ciclos de la materia ══

  // El viaje de un átomo de carbono: en cada paso se escoge a dónde pasa (aire, pasto, cuy, suelo). Solo valen los pasos reales.
  const AT = { x: i => 104 + i * 54, y: k => 40 + k * 50, nom: ['aire', 'pasto', 'cuy', 'suelo'], bio: ['nube', 'pasto', 'cuy', 'hongo'] };
  const atVale = (a, b) => (a === b ? false : a === 0 ? b === 1 : a === 1 ? true : a === 2 ? b !== 1 : b === 0);
  const atRuta = v => [0, R(v.c1), R(v.c2), R(v.c3), R(v.c4)];
  const atPaso = (a, b) => (b === 0 ? 'respiración' : a === 0 ? 'fotosíntesis' : b === 2 ? 'lo comen' : 'restos');
  XG.tacto('ecosistemas-atomo', {
    guia: G1('drag', 'Sube o baja el átomo en cada paso para decir a dónde pasa: aire, pasto, cuy o suelo.'),
    pie: 'Arrastra el átomo en cada paso.', alto: () => 226,
    ini: () => ({ c1: 0, c2: 0, c3: 0, c4: 0 }),
    asas: () => [1, 2, 3, 4].map(i => rv('c' + i, AT.x(i), 40, 190, 0, 3, 1)).map(m => ({ ...m, inv: true })),
    ok(v) { const r = atRuta(v); return r.every((a, i) => i === 0 || atVale(r[i - 1], a)) && r.includes(2) && r.includes(3) && r[4] === 0; },
    sol: () => ({ c1: 1, c2: 2, c3: 3, c4: 0 }), texto: () => 'aire → pasto → cuy → suelo → aire',
    vivo: v => atRuta(v).map(k => AT.nom[k]).join(' → '),
    dib(v, K, p, f) {
      const pts = [[AT.x(0), AT.y(0)], ...[1, 2, 3, 4].map(i => [AT.x(i), AT.y(v['c' + i])])], r = atRuta(v);
      let s = '';
      AT.nom.forEach((nom, k) => { s += bio(26, AT.y(k), 0.5, AT.bio[k]) + K.t(50, AT.y(k) + 4, nom, 's tm', 'start') + K.l(96, AT.y(k), 330, AT.y(k), 'ls'); });
      for (let i = 1; i <= 4; i++) s += K.t(AT.x(i), 16, `paso ${i}`, 's tm');
      s += K.pl(pts, 'la') + K.c(pts[0][0], pts[0][1], 9, 'fG') + K.t(pts[0][0], pts[0][1] + 4, 'C', 's');
      for (let i = 1; i <= 4; i++) {
        const ok = atVale(r[i - 1], r[i]), mx = (pts[i - 1][0] + pts[i][0]) / 2, my = (pts[i - 1][1] + pts[i][1]) / 2;
        s += K.c(pts[i][0], pts[i][1], 7, 'fa') + K.f(f, ok ? K.t(mx, my - 7, atPaso(r[i - 1], r[i]), 's tg') : marca(K, mx, my, 9, false) + K.t(mx, my + 4, '✗', 's'));
      }
      if (f > 0 && f < 1) { const u = f * 4, i = Math.min(3, Math.floor(u)), w = u - i; s += K.c(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * w, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * w, 6, 'fG'); }
      return s;
    },
    aviso(v) {
      const r = atRuta(v), i = [1, 2, 3, 4].find(j => !atVale(r[j - 1], r[j]));
      if (!i) return 'Todos tus pasos son posibles, pero el enunciado pide que el átomo pase por el cuy, llegue al suelo y termine otra vez en el aire.';
      const a = r[i - 1];
      return r[i] === a ? 'En cada paso el átomo tiene que cambiar de lugar: mira el tramo en que se quedó quieto.' : a === 0 ? 'Del aire el carbono solo sale por una puerta: alguien que lo atrape con la luz.'
        : a === 2 ? 'Un animal no le entrega su carbono a la planta: lo respira hacia el aire o lo deja en sus restos.' : 'Del suelo el carbono sale cuando hongos y bacterias respiran: de ahí solo hay un destino.';
    },
    bien: () => 'Entra por la fotosíntesis, pasa al cuy cuando se come el pasto, llega al suelo con sus restos y vuelve al aire cuando hongos y bacterias respiran.',
    lee: v => atRuta(v).map(k => AT.nom[k]).join(' → '),
  });

  // El terrario sellado: las matas, con luz, retiran más CO₂ del que devuelven al respirar; los caracoles solo devuelven. Se arma
  // el frasco para que el CO₂ del aire no suba ni baje.
  const teNeto = (p, v) => R(v.c) * p.animal - R(v.p) * (p.toma - p.resp);
  const teSol = p => { for (let a = 0; a <= p.max; a++) if (p.total - a <= p.max && p.total - a >= 0 && teNeto(p, { p: a, c: p.total - a }) === 0) return { p: a, c: p.total - a }; return { p: 0, c: 0 }; };
  XG.ensayo('ecosistemas-terrario', {
    guia: G1('drag', 'Escoge cuántas matas y cuántos caracoles van en el frasco y toca ▶: mira el medidor de CO₂.'),
    pie: 'Arma el terrario y ponlo a correr.', alto: () => 244, ms: 2600, vive: true,
    lanza: () => [306, 210],
    ini: () => ({ p: 0, c: 0 }),
    asas: p => [rh('p', 40, 40 + p.max * 20, 198, 0, p.max, 1), rh('c', 40, 40 + p.max * 20, 226, 0, p.max, 1)],
    logra: (v, p) => teNeto(p, v) === 0 && v.p + v.c === p.total,
    resultado(v, p) {
      const n = teNeto(p, v), tot = R(v.p + v.c);
      return (tot !== p.total ? `Hay ${tot} seres vivos y deben ser ${p.total}. ` : '') + (n > 0 ? `El CO₂ del frasco sube ${n} moléculas cada hora.` : n < 0 ? `El CO₂ del frasco baja ${-n} moléculas cada hora.` : 'El CO₂ del frasco ni sube ni baja.');
    },
    sol: p => teSol(p), texto(p) { const s = teSol(p); return `${s.p} matas y ${s.c} caracoles`; },
    aviso: (v, p) => `Cada mata también respira: de las ${p.toma} que retira hay que descontar la que devuelve. Compara lo que quita una mata con lo que pone un caracol y busca la mezcla que empata.`,
    bien: (v, p) => `Cada mata quita ${p.toma} − ${p.resp} = ${p.toma - p.resp} y cada caracol pone ${p.animal}: ${R(v.p)} · ${p.toma - p.resp} = ${R(v.c)} · ${p.animal}. Lo que la fotosíntesis retira es justo lo que todos devuelven.`,
    lee: (v, p) => `$${R(v.c)} \\cdot ${p.animal} - ${R(v.p)} \\cdot (${p.toma} - ${p.resp}) = ${teNeto(p, v)}$`,
    dib(v, K, p, t, mem) {
      const P = R(v.p), C = R(v.c), n = teNeto(p, v), yv = 100 - tope(n * t * 5, -66, 66), w = t > 0 ? 0 : (mem.reloj || 0);
      let s = K.r(20, 24, 212, 150, 'fc', 18) + K.r(20, 148, 212, 26, 'su', 10);
      for (let i = 0; i < P; i++) s += bio(42 + i * 24, 130, 0.6, 'mata');
      for (let i = 0; i < C; i++) s += bio(46 + i * 23 + Math.sin(w * 0.8 + i) * 2, 162, 0.38, 'caracol', i % 2 ? 'dorado' : 'pardo');
      s += K.t(277, 20, 'CO₂ del aire', 's tm') + K.r(262, 30, 30, 140, 'fc', 6) + K.r(264, Math.min(yv, 100), 26, Math.abs(yv - 100), n > 0 ? 'ff' : 'fo', 2) + K.l(254, 100, 300, 100, 'lg') + K.t(250, 104, 'hoy', 's tg', 'end');
      mem.rastros.forEach(q => { s += K.l(292, 100 - tope(teNeto(p, q.v) * 5, -66, 66), 300, 100 - tope(teNeto(p, q.v) * 5, -66, 66), 'lm rastro'); });
      if (t >= 1) s += K.r(250, 174, 54, 18, n === 0 && P + C === p.total ? 'bien' : 'mal', 4) + K.t(277, 187, n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0', 's');
      s += riel(K, 40, 40 + p.max * 20, 198, p.max) + riel(K, 40, 40 + p.max * 20, 226, p.max) + K.t(48 + p.max * 20 + 12, 202, `${P} matas`, 's', 'start') + K.t(48 + p.max * 20 + 12, 230, `${C} caracoles`, 's', 'start');
      return s;
    },
  });

  // Rotar el cultivo: cuatro temporadas en un lote. El maíz gasta nitrógeno del suelo; el fríjol, con las bacterias de sus
  // nódulos, lo repone. Se planean las siembras y se dejan correr las temporadas.
  const roCorre = (p, v) => {
    let N = p.n0, buenas = 0, fallo = 0, repite = false; const pasos = [];
    [1, 2, 3, 4].forEach((i, j, a) => {
      const c = R(v['t' + i]); if (j && c === R(v['t' + a[j - 1]])) repite = true;
      let ok = null;
      if (c === 1) N += p.fija; else if (c === 2) { ok = N >= p.pide; if (ok) { N -= p.gasta; buenas++; } else if (!fallo) fallo = i; }
      pasos.push({ c, N, ok });
    });
    return { buenas, fallo, repite, pasos, falta: fallo ? pasos[fallo - 1].N : 0 };
  };
  XG.ensayo('ecosistemas-rotacion', {
    guia: G1('drag', 'Sube o baja cada punto para escoger la siembra de cada temporada y toca ▶ para ver las cosechas.'),
    pie: 'Escoge qué se siembra en cada temporada y deja correr el año.', alto: () => 240, ms: 3000,
    lanza: () => [312, 30],
    ini: () => ({ t1: 0, t2: 0, t3: 0, t4: 0 }),
    asas: () => [1, 2, 3, 4].map(i => rv('t' + i, 15 + i * 65, 214, 170, 0, 2, 1)),
    logra(v, p) { const r = roCorre(p, v); return r.buenas >= p.meta && !r.repite; },
    resultado(v, p) { const r = roCorre(p, v); return `Cosechas buenas de maíz: ${r.buenas}.${r.fallo ? ` En la temporada ${r.fallo} el suelo solo tenía ${r.falta} de nitrógeno.` : ''}${r.repite ? ' Repetiste siembra dos temporadas seguidas.' : ''}`; },
    sol: () => ({ t1: 1, t2: 2, t3: 1, t4: 2 }), texto: () => 'fríjol, maíz, fríjol, maíz',
    aviso: (v, p) => `El maíz no puede tomar el nitrógeno del aire: gasta el del suelo, y hoy solo hay ${p.n0}. Piensa qué planta, con sus bacterias, lo repone antes de cada siembra de maíz.`,
    bien: (v, p) => `El fríjol sube el suelo de ${p.n0} a ${p.n0 + p.fija}, el maíz lo gasta y queda en ${p.n0 + p.fija - p.gasta}; otro fríjol lo repone y el segundo maíz vuelve a darse. Las bacterias de los nódulos hicieron de abono.`,
    lee: (v, p) => `$${p.n0} \\to ${roCorre(p, v).pasos.map(q => q.N).join(' \\to ')}$`,
    dib(v, K, p, t, mem) {
      const r = roCorre(p, v), ya = t > 0 ? Math.floor(t * 4 + 1e-9) : 0;
      let s = K.t(14, 22, `nitrógeno del suelo al empezar: ${p.n0}`, 's', 'start') + K.t(8, 174, 'maíz', 's tm', 'start') + K.t(8, 196, 'fríjol', 's tm', 'start') + K.t(8, 218, 'descanso', 's tm', 'start');
      [1, 2, 3, 4].forEach((i, j) => {
        const X = 15 + i * 65, q = r.pasos[j], c = q.c, visto = t > 0 && j < ya;
        s += K.t(X, 44, `${i}.ª`, 's tm') + K.r(X - 28, 124, 56, 14, 'su', 3) + K.l(X, 170, X, 214, 'lm');
        s += c === 2 ? bio(X, 106 + (visto && !q.ok ? 6 : 0), visto && !q.ok ? 0.45 : 0.85, 'pasto') : c === 1 ? bio(X, 106, 0.7, 'mata') : '';
        if (visto) s += K.t(X, 64, `suelo: ${q.N}`, 's tg') + (c === 2 ? K.r(X + 12, 70, 18, 18, q.ok ? 'bien' : 'mal', 4) + K.t(X + 21, 84, q.ok ? '✓' : '✗', 's') : '');
        mem.rastros.forEach(z => { s += K.c(X - 9, 214 - z.v['t' + i] * 22, 3, 'fM rastro'); });
        s += K.c(X, 214 - v['t' + i] * 22, 5, 'fG') + K.t(X, 152, ['descanso', 'fríjol', 'maíz'][c], 's');
      });
      return s;
    },
  });

  // La laguna que se puso verde: se reconstruye la cadena de causas después de que escurre demasiado abono.
  const LV = { x: i => 40 + i * 65 };
  XG.tacto('ecosistemas-laguna-verde', {
    guia: G1('drag', 'Sube o baja cada punto: di qué aumenta y qué disminuye en la laguna cuando le llega el abono.'),
    pie: 'Sube o baja cada medidor.', alto: () => 240, vive: true, ms: 1800,
    ini: p => Object.fromEntries(p.pide.map((_, i) => ['m' + i, 0])),
    asas: p => p.pide.map((_, i) => rv('m' + i, LV.x(i), 190, 168, 0, 1, 1)).map(m => ({ ...m, min: -1 })),
    ok: (v, p) => p.pide.every((q, i) => v['m' + i] === q[1]),
    sol: p => Object.fromEntries(p.pide.map((q, i) => ['m' + i, q[1]])),
    texto: p => p.pide.map(q => `${q[0]} ${q[1] > 0 ? 'suben' : 'bajan'}`).join(', '),
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0;
      let s = K.r(14, 12, 312, 112, 'ag', 12) + K.f(f, K.r(14, 12, 312, 112, 'su', 12)) + K.t(24, 30, 'escurre abono del cultivo', 's', 'start');
      for (let i = 0; i < 5; i++) s += bio(44 + i * 62, 104, 0.55 + 0.25 * f, 'alga');
      [[96, 62, 'azul'], [190, 80, 'dorado'], [262, 54, 'gris']].forEach(([x, y, o], i) => { const xx = x + (f > 0 ? 0 : Math.sin(w * 1.2 + i * 2) * 8); s += `<g transform="rotate(${K.n(180 * f)} ${K.n(xx)} ${y})">${bio(xx, y - 22 * f, 0.55, 'pez', o)}</g>`; });
      p.pide.forEach((q, i) => {
        const x = LV.x(i), y = 190 - v['m' + i] * 22;
        s += K.t(x, 148, q[0], 's') + K.l(x, 168, x, 212, 'lm') + K.t(x + 20, 172, '▲', 's tm') + K.t(x + 20, 216, '▼', 's tm') + K.f(f, marca(K, x, y, 11, R(v['m' + i]) === q[1])) + K.c(x, y, 5, 'fG');
        if (i) s += K.f(f, K.ar(x - 44, 232, x - 22, 232, 'lg'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.pide.findIndex((q, j) => v['m' + j] !== q[1]), nom = i < 0 ? '' : p.pide[i][0];
      return nom === 'oxígeno' ? 'Las algas vivas sueltan oxígeno, pero aquí mueren por montones: quienes las descomponen respiran, y al respirar se gasta.'
        : nom === 'bacterias' ? 'Con tanta alga muerta, quienes la descomponen tienen comida de sobra: piensa qué le pasa a una población con mucha comida.'
          : nom === 'peces' ? 'A los peces no los envenena el abono: mira qué pasó con lo que necesitan para respirar.' : 'El abono que escurre no se pierde: en el agua es alimento para lo que hace fotosíntesis.';
    },
    bien: () => 'Más nitratos, más algas; mueren, y las bacterias que las descomponen respiran tanto que agotan el oxígeno: por eso mueren los peces.',
    lee: p => 'nitratos ↑ → algas ↑ → bacterias ↑ → oxígeno ↓ → peces ↓',
  });

  // La prueba justa de la huerta: la cama A ya está sembrada. Se arma la cama B para saber si el fríjol ayuda al maíz: solo
  // puede cambiar lo que se quiere probar.
  XG.tacto('ecosistemas-camas', {
    guia: G1('drag', 'Arma la cama B: sube o baja su agua y su sol, y escoge abajo qué se siembra junto al maíz.'),
    pie: 'Arma la cama B con sus tres asas.', alto: () => 240,
    ini: () => ({ a: 100, l: 2, s: 0 }),
    asas: () => [rv('a', 196, 140, 50, 100, 400, 50), rv('l', 304, 120, 30, 2, 8, 1, aro(15)), rh('s', 214, 294, 214, 0, 2, 1)],
    ok: (v, p) => v.a === p.agua && v.l === p.horas && v.s === 1,
    sol: p => ({ a: p.agua, l: p.horas, s: 1 }), texto: p => `${p.agua} mL, ${p.horas} h de sol y fríjol junto al maíz`,
    dib(v, K, p, f) {
      const ya = (p.agua - 100) / 300 * 90, yl = 120 - (p.horas - 2) / 6 * 90, yb = 140 - (v.a - 100) / 300 * 90, ys = 120 - (v.l - 2) / 6 * 90, sb = R(v.s);
      const justo = R(v.a) === p.agua && R(v.l) === p.horas, ok = justo && sb === 1;
      let s = K.t(87, 16, 'cama A: maíz solo', 's') + K.t(253, 16, 'cama B', 's') + K.r(14, 150, 146, 20, 'su', 4) + K.r(180, 150, 146, 20, 'su', 4);
      s += K.r(22, 50, 14, 90, 'fc', 4) + K.r(22, 140 - ya, 14, ya, 'ag', 3) + K.t(42, 144 - ya, `${p.agua} mL`, 's tm', 'start') + K.c(136, yl, 11, 'fG') + K.t(136, yl + 26, `${p.horas} h de sol`, 's tm') + bio(87, 130 - 6 * f, 0.9 + 0.2 * f, 'pasto');
      s += K.r(189, 50, 14, 90, 'fc', 4) + K.r(189, yb, 14, 140 - yb, 'ag', 3) + K.t(210, yb + 4, `${R(v.a)} mL`, 's', 'start') + K.c(304, ys, 11, 'fG') + K.t(296, ys + 26, `${R(v.l)} h`, 's', 'end')
        + bio(246, 130 - 6 * f, 0.9 + 0.2 * f, 'pasto') + (sb === 1 ? bio(276, 136, 0.55, 'mata') : sb === 2 ? K.r(266, 128, 20, 20, 'fg', 3) + K.t(276, 143, 'N', 's') : '');
      s += K.f(f, K.r(50, 174, 240, 18, ok ? 'bien' : 'mal', 4) + K.t(170, 187, ok ? 'solo cambia el fríjol: prueba justa' : justo ? 'no se está probando el fríjol' : 'cambia más de una cosa a la vez', 's'));
      s += K.t(14, 218, 'junto al maíz de B:', 's tm', 'start') + K.l(214, 214, 294, 214, 'lm') + ['nada', 'fríjol', 'abono'].map((n, i) => K.t(214 + i * 40, 236, n, `s${i === sb ? '' : ' tm'}`)).join('');
      return s;
    },
    aviso: (v, p) => (v.a === p.agua && v.l === p.horas ? 'Las camas quedaron iguales en agua y sol, pero lo que se quiere probar es el fríjol: eso sí tiene que ser distinto entre A y B.'
      : 'Entre las dos camas cambian varias cosas a la vez: si B crece más, no se sabrá si fue por el fríjol, por el agua o por el sol.'),
    bien: p => 'La misma agua y el mismo sol en las dos camas, y una sola diferencia: el fríjol. Si B crece más, la causa solo puede ser esa.',
    lee: (v, p) => `A: ${p.agua} mL, ${p.horas} h, sin fríjol · B: ${R(v.a)} mL, ${R(v.l)} h, ${['nada', 'fríjol', 'abono'][R(v.s)]}`,
  });

  // La tala y la lluvia: cada árbol suelta vapor por sus hojas (transpiración) y la laguna evapora. Se dejan en pie los árboles
  // justos para que al aire siga subiendo el vapor que la vereda necesita.
  const taVapor = (p, a) => R(a) * p.porArbol + p.laguna, taMin = p => Math.ceil((p.pide - p.laguna) / p.porArbol - 1e-9);
  XG.ensayo('ecosistemas-tala', {
    guia: G1('drag', 'Escoge cuántos árboles quedan en pie y toca ▶: mira cuánto vapor sube al aire.'),
    pie: 'Escoge los árboles que quedan en pie.', alto: () => 236, ms: 2400, vive: true,
    lanza: () => [306, 204],
    ini: p => ({ a: p.arboles }),
    asas: p => [rh('a', 30, 230, 204, 0, p.arboles, 1)],
    logra: (v, p) => v.a === taMin(p),
    resultado: (v, p) => { const x = mil(taVapor(p, v.a)); return taVapor(p, v.a) < p.pide ? `Suben ${x} L al día: menos de los ${mil(p.pide)} que la vereda necesita.` : v.a > taMin(p) ? `Suben ${x} L al día: alcanza, pero todavía se podían talar más árboles.` : `Suben ${x} L al día: lo necesario, y con un árbol menos ya no.`; },
    sol: p => ({ a: taMin(p) }), texto: p => `${taMin(p)} árboles en pie`,
    aviso: (v, p) => 'El vapor sube de dos partes: de la laguna, que evapora, y de las hojas de los árboles, que transpiran. Descuenta lo que pone la laguna y reparte lo que falta entre lo que suelta un árbol.',
    bien: (v, p) => `${mil(p.pide)} − ${mil(p.laguna)} de la laguna = ${mil(p.pide - p.laguna)} L, que entre ${p.porArbol} por árbol son ${taMin(p)} árboles: el bosque también hace llover.`,
    lee: (v, p) => `$${R(v.a)} \\cdot ${p.porArbol} + ${p.laguna} = ${milT(taVapor(p, v.a))}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), mx = p.arboles * p.porArbol + p.laguna, xm = 40 + 220 * p.pide / mx, w = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 0.9) * 4;
      let s = K.r(40, 14, 220, 14, 'fc', 7) + K.r(40, 14, 220 * taVapor(p, a) / mx * t, 14, 'ag2', 7) + K.l(xm, 8, xm, 34, 'lg') + K.t(xm, 48, `mínimo ${mil(p.pide)} L`, 's tg') + bio(296 + w, 22, 0.6, 'nube');
      for (let i = 0; i < p.arboles; i++) {
        const x = 24 + (i % 10) * 26, y = i < 10 ? 100 : 148;
        s += i < a ? bio(x, y, 0.55, 'arbol') + (t > 0 && t < 1 ? K.c(x, y - 16 - t * 30, 2, 'ag2') : '') : K.r(x - 4, y + 3, 8, 6, 'fz', 2);
      }
      s += K.r(282, 96, 46, 66, 'ag', 20) + K.t(305, 90, 'laguna', 's tm') + (t > 0 && t < 1 ? K.c(305, 110 - t * 40, 3, 'ag2') : '');
      if (t >= 1) s += K.r(100, 54, 140, 20, taVapor(p, a) >= p.pide ? 'bien' : 'mal', 4) + K.t(170, 68, `suben ${mil(taVapor(p, a))} L`, 's');
      s += riel(K, 30, 230, 204, p.arboles);
      mem.rastros.forEach(q => { s += K.r(30 + q.v.a / p.arboles * 200 - 2, 188, 4, 10, 'fM rastro', 1); });
      return s + K.t(30, 230, `${a} árboles en pie`, 's', 'start');
    },
  });

  // En movimiento: la balanza de la materia. Lo que la pila perdió no se destruyó: se infla el globo con el gas que salió y,
  // al soltar, la balanza dice si falta o sobra materia.
  XG.suelta('ecosistemas-pila', {
    guia: G1('drag', 'Desliza para inflar el globo con el gas que salió y suelta: la balanza dice si la materia cuadra.'),
    alto: 230, ms: 1700, pie: 'Infla el globo y suelta.',
    asa: () => ({ min: 0, max: 25, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 10.4, 204], de: px => (px - 40) / 10.4 }),
    meta: t => t.a - t.b,
    dib(t, x, K, p, f) {
      const g = tope((t.a - t.b - x) * 3, -14, 14) * f * Math.PI / 180, c = Math.cos(g), sn = Math.sin(g), lx = 170 - 104 * c, ly = 128 + 104 * sn, rx = 170 + 104 * c, ry = 128 - 104 * sn, r = 8 + x * 0.7;
      let s = K.p([[170, 128], [156, 172], [184, 172]], 'fz') + K.l(lx, ly, rx, ry, 'la gr');
      s += K.r(lx - 28, ly - 32, 56, 32, 'fz', 6) + K.t(lx, ly - 11, `${t.a} kg`, 's') + K.t(lx, ly + 16, 'antes', 's tm');
      s += K.r(rx - 20, ry - 20, 40, 20, 'fz', 5) + K.t(rx, ry - 6, `${t.b} kg`, 's') + K.t(rx, ry + 16, 'después', 's tm');
      s += K.l(rx + 24, ry, rx + 24, ry - 24, 'lm') + K.c(rx + 24, ry - 24 - r, r, 'fa') + K.t(rx + 24, ry - 20 - r, `${x}`, 's') + K.t(334, ry - 30 - 2 * r < 14 ? 14 : ry - 30 - 2 * r, 'gas que salió (kg)', 's tm', 'end');
      if (f >= 1) s += K.r(110, 176, 120, 18, x === t.a - t.b ? 'bien' : 'mal', 4) + K.t(170, 189, x === t.a - t.b ? 'la materia cuadra' : x < t.a - t.b ? 'falta materia' : 'sobra materia', 's');
      return s + K.l(40, 204, 300, 204, 'lm');
    },
    falla: (t, x) => (x < t.a - t.b ? 'Todavía falta materia del lado de «después»: lo que se perdió no se destruyó, tuvo que irse a alguna parte.' : 'Ahora sobra materia: del resto no pudo salir más gas que lo que perdió.'),
    cuenta: t => `$${t.a} - ${t.b} = ${t.a - t.b}$ kg`,
  });

  // ══ icf-cn-ecosistemas-3 · Relaciones entre especies ══

  // Los signos de cada pareja: a cada especie se le pone +, 0 o − según le vaya. El nombre de la relación sale al comprobar.
  const SG = { y: i => 44 + i * 56, xa: 50, xb: 170 };
  const sgSig = x => (x > 0.5 ? '+' : x < -0.5 ? '−' : '0');
  XG.tacto('ecosistemas-signos', {
    guia: G1('drag', 'Sube o baja la ficha de cada especie: + si gana, − si pierde y 0 si le da igual.'),
    pie: 'Ponle su signo a cada especie.', alto: () => 248,
    ini: p => Object.fromEntries(p.parejas.flatMap((_, i) => [['a' + i, 0], ['b' + i, 0]])),
    asas: p => p.parejas.flatMap((_, i) => [rv('a' + i, SG.xa + 42, SG.y(i), SG.y(i) - 17, 0, 1, 1, aro(14)), rv('b' + i, SG.xb + 42, SG.y(i), SG.y(i) - 17, 0, 1, 1, aro(14))]).map(m => ({ ...m, min: -1 })),
    ok: (v, p) => p.parejas.every((q, i) => v['a' + i] === q.sa && v['b' + i] === q.sb),
    sol: p => Object.fromEntries(p.parejas.flatMap((q, i) => [['a' + i, q.sa], ['b' + i, q.sb]])),
    texto: p => p.parejas.map(q => `${q.a.n} ${sgSig(q.sa)} y ${q.b.n} ${sgSig(q.sb)}: ${q.rel}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.parejas.forEach((q, i) => {
        const y = SG.y(i), ok = R(v['a' + i]) === q.sa && R(v['b' + i]) === q.sb;
        s += K.f(f, K.r(8, y - 30, 324, 54, ok ? 'bien' : 'mal', 6)) + K.t(170, y - 19, q.nota, 's tm');
        [['a', SG.xa, q.a], ['b', SG.xb, q.b]].forEach(([k, x, o]) => {
          const yy = y - v[k + i] * 17;
          s += bio(x, y + 4, 0.62, o.b, o.o) + K.l(x + 42, y - 17, x + 42, y + 17, 'ls') + K.c(x + 42, yy, 11, 'fc') + K.t(x + 42, yy + 5, sgSig(v[k + i]), 'b');
        });
        s += K.f(f, K.t(286, y + 6, q.rel, 's tg'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.parejas.findIndex((q, j) => v['a' + j] !== q.sa || v['b' + j] !== q.sb), q = p.parejas[i < 0 ? 0 : i];
      return `Mira otra vez esta pareja: ${q.a.n} y ${q.b.n}. Pregúntale a cada uno por separado si queda mejor, peor o igual que si el otro no estuviera. ${q.ojo}`;
    },
    bien: p => 'Ganan los dos: mutualismo. Gana uno y al otro le da igual: comensalismo. Gana uno y pierde el otro: parasitismo o depredación. Pierden los dos: competencia.',
    lee: (v, p) => p.parejas.map(q => q.rel).join(' · '),
  });

  // Si falta una especie: en la red de la huerta se predice cuánto cambia cada vecino. Quien pierde su única comida cae más.
  XG.tacto('ecosistemas-vecinos', {
    guia: G1('drag', 'Sube o baja el punto de cada especie: sube, sigue igual, baja o cae mucho (el punto más bajo).'),
    pie: 'Predice qué le pasa primero a cada especie.', alto: () => 246, ms: 1800,
    ini: p => Object.fromEntries(p.pide.map(i => ['e' + i, 0])),
    asas: p => p.pide.map(i => { const q = p.nodos[i]; return rv('e' + i, q.x + 32, q.y, q.y - 13, 0, 1, 1); }).map(m => ({ ...m, min: -2 })),
    ok: (v, p) => p.pide.every(i => v['e' + i] === p.efecto[i]),
    sol: p => Object.fromEntries(p.pide.map(i => ['e' + i, p.efecto[i]])),
    texto: p => p.pide.map(i => `${p.nodos[i].n}: ${['cae mucho', 'baja', 'igual', 'sube'][p.efecto[i] + 2]}`).join(', '),
    dib(v, K, p, f) {
      let s = red(K, p, f);
      p.pide.forEach(i => {
        const q = p.nodos[i], x = q.x + 32, y = q.y - v['e' + i] * 13;
        s += K.l(x, q.y - 13, x, q.y + 26, 'lm') + [1, 0, -1, -2].map(e => K.l(x - 3, q.y - e * 13, x + 3, q.y - e * 13, 'lm')).join('') + K.t(x + 12, q.y - 9, '▲', 's tm') + K.t(x + 12, q.y + 4, '=', 's tm') + K.t(x + 12, q.y + 30, '▼', 's tm');
        s += K.f(f, marca(K, x, y, 10, R(v['e' + i]) === p.efecto[i])) + K.c(x, y, 5, 'fG');
      });
      return s + K.t(12, 16, p.rotulo, 's tm', 'start');
    },
    aviso(v, p) {
      const i = p.pide.find(j => v['e' + j] !== p.efecto[j]), e = p.efecto[i];
      return e === 0 ? `Sigue los lazos de ${p.nodos[i].n}: ¿alguno llega hasta la especie que falta? Primero cambian solo los vecinos directos.`
        : e === 1 ? 'La especie que falta también comía: piensa qué le pasa a su comida cuando ya nadie la busca.'
          : 'Compara a los que se comían a la especie que falta: mira cuántas otras comidas le quedan a cada uno. No caen igual.';
    },
    bien: (v, p) => p.porque,
    lee: (v, p) => p.pide.map(i => `${p.nodos[i].n}: ${['cae mucho', 'baja', 'igual', 'sube'][p.efecto[i] + 2]}`).join(' · '),
  });

  // Presas y depredadores: se conoce la curva de los ratones. Los gavilanes aumentan mientras les sobre comida; se marca el año
  // en que habrá más gavilanes que nunca y se deja correr la reserva.
  const PR = { X: i => 40 + i * 23, Y: r => 150 - r / 700 * 130, YG: g => 150 - g / 26 * 130 };
  const prG = p => { const G = [p.g0]; for (let i = 0; i + 1 < p.R.length; i++) G.push(Math.max(0, G[i] + p.k * ((p.R[i] + p.R[i + 1]) / 2 - p.umbral))); return G; };
  const prPico = p => { const G = prG(p); return G.indexOf(Math.max(...G)); };
  XG.ensayo('ecosistemas-presa', {
    guia: G1('drag', 'Lleva la bandera al año en que habrá más gavilanes y toca ▶: la reserva corre y se dibuja su curva.'),
    pie: 'Lleva la bandera a un año y pon a correr la reserva.', alto: () => 240, ms: 3000,
    lanza: () => [296, 216],
    ini: () => ({ a: 0 }),
    asas: p => [rh('a', PR.X(0), PR.X(p.R.length - 1), 172, 0, p.R.length - 1, 1)],
    logra: (v, p) => v.a === prPico(p),
    resultado: (v, p) => (v.a < prPico(p) ? `Después del año ${num(v.a)} los gavilanes siguieron aumentando: ese todavía no era su máximo.` : v.a > prPico(p) ? `Para el año ${num(v.a)} los gavilanes ya venían bajando: la comida faltaba desde antes.` : `En el año ${v.a} hubo más gavilanes que nunca: después ya no les alcanzó la comida.`),
    sol: p => ({ a: prPico(p) }), texto: p => `el año ${prPico(p)}`,
    aviso: (v, p) => 'Los gavilanes no llegan a su máximo cuando hay más ratones, sino mientras les siga sobrando comida. Busca hasta qué año la línea de ratones va por encima de lo que necesitan.',
    bien: (v, p) => `Los ratones tienen su pico en el año ${p.R.indexOf(Math.max(...p.R))}, pero los gavilanes siguen creciendo hasta el año ${prPico(p)}, cuando los ratones bajan a ${p.umbral}: el depredador va con retraso.`,
    lee: (v, p) => `pico de ratones: año ${p.R.indexOf(Math.max(...p.R))} · pico de gavilanes: año ${prPico(p)}`,
    dib(v, K, p, t, mem) {
      const n = p.R.length - 1, G = prG(p), T = t * n, k = Math.min(n - 1, Math.floor(T)), a = v.a;
      let s = K.l(40, 150, PR.X(n), 150, 'lm') + K.l(40, 150, 40, 20, 'lm') + K.t(44, 14, 'ratones', 's ta', 'start') + K.t(PR.X(n), 14, 'gavilanes', 's tg', 'end') + bio(110, 12, 0.4, 'raton') + bio(PR.X(n) - 66, 12, 0.4, 'rapaz', 'gris');
      [0, 300, 600].forEach(r => { s += K.t(35, PR.Y(r) + 4, r, r === p.umbral ? 's tg' : 's tm', 'end'); });
      s += K.l(40, PR.Y(p.umbral), PR.X(n), PR.Y(p.umbral), 'lg d') + K.pl(p.R.map((r, i) => [PR.X(i), PR.Y(r)]), 'la');
      for (let i = 0; i <= n; i++) s += K.l(PR.X(i), 150, PR.X(i), 154, 'lm') + (i % 2 ? '' : K.t(PR.X(i), 200, i, 's tm'));
      s += K.t(8, 200, 'año', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.l(PR.X(q.v.a), 150, PR.X(q.v.a), 40, 'lm rastro'); });
      s += K.l(PR.X(a), 158, PR.X(a), 30, 'lf d') + K.p([[PR.X(a), 30], [PR.X(a) + 12, 35], [PR.X(a), 40]], 'fF');
      if (t > 0) {
        const pts = G.slice(0, k + 1).map((g, i) => [PR.X(i), PR.YG(g)]); pts.push([PR.X(T), PR.YG(G[k] + (G[k + 1] - G[k]) * (T - k))]);
        s += K.pl(pts, 'lg gr');
        if (t >= 1) s += marca(K, PR.X(prPico(p)), PR.YG(G[prPico(p)]), 8, R(a) === prPico(p));
      }
      return s;
    },
  });

  // Capacidad de carga compartida: en la sabana ya pastan vacas. Se suelta la manada de chigüiros que el pasto sostiene sin que
  // crezca ni baje, y se dejan pasar los años.
  const cgK = p => p.ha * p.por - p.vacas * p.vale;
  const cgSerie = (p, n) => { const K = cgK(p), a = [n]; for (let i = 0; i < 8; i++) a.push(Math.max(0, a[i] + 0.55 * a[i] * (1 - a[i] / K))); return a; };
  XG.ensayo('ecosistemas-carga', {
    guia: G1('drag', 'Escoge cuántos chigüiros sueltas y toca ▶: pasan los años y se ve si la manada se mantiene.'),
    pie: 'Escoge la manada y deja pasar los años.', alto: () => 238, ms: 2800,
    lanza: () => [306, 204],
    ini: () => ({ n: 0 }),
    asas: p => [rh('n', 30, 230, 204, 0, p.max, p.paso)],
    logra: (v, p) => v.n === cgK(p),
    resultado: (v, p) => (v.n < 1 ? 'Sin chigüiros no hay manada que crezca: suelta algunos y mira qué pasa.' : v.n < cgK(p) ? `Soltaste ${num(v.n)} y la manada creció: el pasto daba para más.` : v.n > cgK(p) ? `Soltaste ${num(v.n)} y el pasto no alcanzó: la manada bajó.` : `Con ${v.n} la manada se mantuvo: es lo que el pasto sostiene junto a las vacas.`),
    sol: p => ({ n: cgK(p) }), texto: p => `${cgK(p)} chigüiros`,
    aviso: (v, p) => 'Halla primero cuántos chigüiros sostendría toda la sabana. Después descuenta el pasto que ya se comen las vacas: cada una cuenta como varios chigüiros.',
    bien: (v, p) => `La sabana sostiene ${p.ha} · ${p.por} = ${p.ha * p.por} chigüiros; las ${p.vacas} vacas comen como ${p.vacas * p.vale}: quedan ${cgK(p)}. Esa es la capacidad de carga que les toca.`,
    lee: (v, p) => `$${p.ha} \\cdot ${p.por} - ${p.vacas} \\cdot ${p.vale} = ${cgK(p)}$`,
    dib(v, K, p, t, mem) {
      const S = cgSerie(p, v.n), T = t * 8, k = Math.min(7, Math.floor(T)), cur = t > 0 ? S[k] + (S[k + 1] - S[k]) * (T - k) : v.n, ic = Math.min(10, R(cur / 8)), Yp = x => 150 - tope(x, 0, 90) / 90 * 120;
      let s = K.t(14, 20, `${p.ha} ha · ${p.por} chigüiros por ha · ${p.vacas} vacas`, 's', 'start') + K.r(14, 30, 164, 120, 'su', 8) + bio(44, 54, 0.5, 'vaca') + bio(104, 50, 0.5, 'vaca') + bio(152, 60, 0.45, 'vaca');
      for (let i = 0; i < ic; i++) s += bio(36 + (i % 5) * 30, 100 + Math.floor(i / 5) * 30, 0.4, 'chiguiro');
      s += K.l(196, 150, 326, 150, 'lm') + K.l(196, 150, 196, 30, 'lm') + K.t(326, 166, 'años', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.pl(cgSerie(p, q.v.n).map((x, i) => [196 + i * 16, Yp(x)]), 'lm rastro'); });
      if (t > 0) { const pts = S.slice(0, k + 1).map((x, i) => [196 + i * 16, Yp(x)]); pts.push([196 + T * 16, Yp(cur)]); s += K.pl(pts, 'la gr'); } else s += K.c(196, Yp(v.n), 4, 'fA');
      if (t >= 1) s += K.l(196, Yp(cgK(p)), 326, Yp(cgK(p)), 'lg d') + K.t(326, Yp(cgK(p)) - 5, 'lo que sostiene', 's tg', 'end');
      return s + riel(K, 30, 230, 204, 8) + K.t(30, 230, `sueltas ${R(v.n)} chigüiros${t > 0 ? ` · ahora hay ${R(cur)}` : ''}`, 's', 'start');
    },
  });

  // La rana que llegó de fuera: se duplica cada año y la charca no da para más ranas. Se predice el primer año en que serán
  // mayoría y cuántas nativas quedarán ese año.
  const ivI = (p, y) => Math.min(p.cap, p.inv * 2 ** R(y)), ivN = (p, y) => Math.min(p.nat, p.cap - ivI(p, y));
  const ivAno = p => { for (let y = 0; y <= p.max; y++) if (ivI(p, y) > ivN(p, y)) return y; return p.max; };
  const IV = { X: y => 36 + y * 30, H: x => x / 160 * 110 };
  XG.ensayo('ecosistemas-invasora', {
    guia: G1('drag', 'Lleva la bandera al año y sube el punto de la derecha hasta las nativas que quedarán; luego toca ▶.'),
    pie: 'Marca el año y las nativas que quedan, y deja pasar los años.', alto: () => 240, ms: 3000,
    lanza: () => [300, 216],
    ini: () => ({ y: 0, n: 0 }),
    asas: p => [rh('y', IV.X(0), IV.X(p.max), 172, 0, p.max, 1), rv('n', 312, 150, 150 - IV.H(p.nat), 0, p.nat, 4)],
    logra: (v, p) => v.y === ivAno(p) && v.n === ivN(p, ivAno(p)),
    resultado(v, p) {
      const y = R(v.y), A = ivAno(p);
      return y < A ? `En el año ${y} todavía eran más las nativas: ${ivN(p, y)} contra ${ivI(p, y)} invasoras.` : y > A ? `En el año ${y} ya eran más las invasoras, pero no era el primer año en que pasaba.`
        : R(v.n) !== ivN(p, A) ? `El año sí es ese, pero quedaban ${ivN(p, A)} nativas y marcaste ${R(v.n)}.` : `Año ${y}: ${ivI(p, y)} invasoras y ${ivN(p, y)} nativas. La charca no da para más de ${p.cap}.`;
    },
    sol: p => ({ y: ivAno(p), n: ivN(p, ivAno(p)) }), texto: p => `el año ${ivAno(p)}, con ${ivN(p, ivAno(p))} nativas`,
    aviso: (v, p) => 'Duplica las invasoras año por año y suma las dos poblaciones: cuando el total pasa del tope de la charca, las nativas no se quedan iguales: lo que ganan unas lo pierden las otras.',
    bien: (v, p) => `${[0, 1, 2, 3, 4].map(y => ivI(p, y)).join(', ')}: en el año ${ivAno(p)} las invasoras son ${ivI(p, ivAno(p))} y a las nativas solo les queda ${p.cap} − ${ivI(p, ivAno(p))} = ${ivN(p, ivAno(p))}. Sin quién la frene, desplaza a las de aquí.`,
    lee: (v, p) => `$${p.cap} - ${ivI(p, ivAno(p))} = ${ivN(p, ivAno(p))}$`,
    dib(v, K, p, t, mem) {
      const ya = t > 0 ? Math.floor(t * p.max + 1e-9) : 0, y = R(v.y);
      let s = K.r(36, 8, 8, 8, 'ff', 1) + K.t(48, 16, 'invasoras', 's tm', 'start') + K.r(120, 8, 8, 8, 'fa', 1) + K.t(132, 16, 'nativas', 's tm', 'start') + K.l(24, 150, 290, 150, 'lm');
      for (let i = 0; i <= p.max; i++) {
        s += K.t(IV.X(i), 200, i, 's tm');
        if (i <= ya) s += K.r(IV.X(i) - 9, 150 - IV.H(ivI(p, i)), 8, IV.H(ivI(p, i)), 'ff', 1) + K.r(IV.X(i) + 1, 150 - IV.H(ivN(p, i)), 8, IV.H(ivN(p, i)), 'fa', 1);
      }
      s += K.t(8, 200, 'año', 's tm', 'start') + K.l(312, 150, 312, 150 - IV.H(p.nat), 'lm') + K.t(312, 150 - IV.H(p.nat) - 22, 'nativas', 's tm') + K.t(312, 168, R(v.n), 's');
      mem.rastros.forEach(q => { s += K.c(IV.X(q.v.y) + 5, 150 - IV.H(q.v.n), 3, 'fM rastro'); });
      s += K.l(IV.X(v.y), 158, IV.X(v.y), 30, 'lf d') + K.c(IV.X(v.y) + 5, 150 - IV.H(v.n), 4, 'fG');
      if (t >= 1) s += K.r(IV.X(y) - 13, 34, 26, 120, y === ivAno(p) && R(v.n) === ivN(p, y) ? 'bien' : 'mal', 4) + K.l(24, 150 - IV.H(p.cap), 290, 150 - IV.H(p.cap), 'lm d') + K.t(288, 36, `tope de la charca: ${p.cap}`, 's tm', 'end');
      return s;
    },
  });

  // Solas y juntas: dos especies que comen lo mismo, cada una en su frasco y las dos en uno. Se arman las barras de «juntas» con
  // lo que da el frasco; al comprobar salen los signos y el nombre de la relación.
  const JN = { x: [56, 110, 214, 276], Y: (p, v) => 176 - v / p.sola * 130 };
  XG.tacto('ecosistemas-juntas', {
    guia: G1('drag', 'Arrastra la punta de las dos barras de la derecha hasta lo que cada especie alcanza junto a la otra.'),
    pie: 'Arrastra la punta de las dos barras de la derecha.', alto: () => 232,
    ini: p => ({ a: p.sola, b: p.sola }),
    asas: p => ['a', 'b'].map((k, i) => rv(k, JN.x[2 + i], 176, 46, 0, p.sola, p.paso)),
    ok: (v, p) => v.a + v.b === p.cap && v.a === p.veces * v.b,
    sol: p => ({ a: p.cap * p.veces / (p.veces + 1), b: p.cap / (p.veces + 1) }), texto: p => `${p.cap * p.veces / (p.veces + 1)} y ${p.cap / (p.veces + 1)}`,
    vivo: v => `Juntos: ${num(v.a)} + ${num(v.b)} = ${num(v.a + v.b)}`,
    dib(v, K, p, f) {
      const N = [p.nom[0], p.nom[1], p.nom[0], p.nom[1]], val = [p.sola, p.sola, v.a, v.b];
      let s = K.l(24, 176, 316, 176, 'lm') + K.t(245, 210, 'juntos en el mismo frasco', 's tm') + K.t(83, 210, 'cada uno en su frasco', 's tm');
      JN.x.forEach((x, i) => {
        const y = JN.Y(p, val[i]);
        s += K.r(x - 16, y, 32, 176 - y, i < 2 ? 'fz' : i === 2 ? 'fo' : 'fg', 2) + K.t(x, 192, N[i], 's') + K.t(x, Math.max(40, y - 6), num(val[i]), 's') + bio(x, 18, 0.45, p.bio, p.o[i % 2]);
      });
      return s + K.f(f, K.t(170, 228, `${p.nom[0]}: ${v.a < p.sola ? '−' : v.a > p.sola ? '+' : '0'}  ·  ${p.nom[1]}: ${v.b < p.sola ? '−' : v.b > p.sola ? '+' : '0'}  ·  si los dos bajan, compiten`, 's tg'));
    },
    aviso: (v, p) => (v.a + v.b > p.cap ? `El frasco solo da comida para ${p.cap} en total: juntos no pueden sumar más que eso, aunque cada uno, solo, llegara a ${p.sola}.`
      : v.a + v.b < p.cap ? 'Sobra comida en el frasco: entre los dos se la acaban toda, así que el total tiene que completarse.' : `El total cuadra, pero falta la otra condición: uno consigue ${p.veces} veces lo que el otro. Reparte el total en partes así.`),
    bien: (v, p) => `${p.cap} repartidos en ${p.veces + 1} partes: ${v.b} para uno y ${v.a} para el otro. Los dos quedaron por debajo de ${p.sola}: − y −, competencia.`,
    lee: (v, p) => `$${num(v.a)} + ${num(v.b)} = ${num(v.a + v.b)}$`,
  });

  // En movimiento: sobran animales. Se carga el camión con los que hay que trasladar y, al soltar, el camión se va: el pasto
  // alcanza o no alcanza para los que quedan.
  XG.suelta('ecosistemas-cupo', {
    guia: G1('drag', 'Desliza para subir al camión los animales que sobran y suelta: el camión se los lleva.'),
    alto: 226, ms: 1800, pie: 'Carga el camión y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 9, 200], de: px => (px - 40) / 9 }),
    meta: t => t.hay - t.ha * t.por,
    dib(t, x, K, p, f) {
      const queda = t.hay - x, cabe = t.ha * t.por, tx = 256 + f * 100;
      let s = K.t(14, 24, `${t.ha} ha · cada una sostiene ${t.por} ${t.n}`, 's', 'start') + K.r(14, 36, 232, 112, 'su', 8) + bio(52, 124, 0.5, t.b) + bio(206, 66, 0.5, t.b) + bio(196, 126, 0.42, t.b) + bio(60, 62, 0.42, t.b)
        + K.t(130, 96, queda, 'B') + K.t(130, 116, `${t.n} en el potrero`, 's tm');
      s += K.r(tx, 92, 62, 36, 'fz', 5) + K.r(tx + 62, 104, 18, 24, 'fz', 4) + K.c(tx + 14, 132, 6, 'fk') + K.c(tx + 60, 132, 6, 'fk') + K.t(tx + 31, 116, x, 'b');
      if (f >= 1) s += K.r(14, 154, 232, 20, queda === cabe ? 'bien' : 'mal', 4) + K.t(130, 168, queda > cabe ? 'el pasto se agota' : queda < cabe ? 'sobró pasto: te llevaste de más' : 'justo lo que el pasto sostiene', 's');
      return s + K.l(40, 200, 310, 200, 'lm') + K.t(14, 222, 'en el camión', 's tm', 'start');
    },
    falla: (t, x) => (x < t.hay - t.ha * t.por ? 'Todavía quedan más animales de los que el pasto sostiene: se agota y la manada baja.' : 'Te llevaste de más: el pasto alcanzaba para algunos de los que subiste al camión.'),
    cuenta: t => `$${t.hay} - ${t.ha} \\cdot ${t.por} = ${t.hay - t.ha * t.por}$`,
  });

  return { ptMin, prPico, cgK, ivAno };
})();
;
//#archivo js/games/cn-gases.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-gases» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNGAS = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const frac = (i, k) => (i * k) % 1;   // reparto parejo y fijo de puntos (sin azar)
  const ARR = { tile: '●', slot: 'ahí' };

  // Manómetro: carátula de 0 a `max` atm, con marca dorada en `meta` y aguja en `val` (sin aguja si val es null).
  const mano = (K, cx, cy, r, max, val, meta) => {
    const ang = x => 210 - Math.max(0, Math.min(max, x)) / max * 240;
    let s = K.c(cx, cy, r, 'fc');
    for (let k = 0; k <= max; k++) {
      const [a, b] = K.at(cx, cy, r - 2, ang(k)), [c, d] = K.at(cx, cy, r - 7, ang(k)), [e, f] = K.at(cx, cy, r - 15, ang(k));
      s += K.l(a, b, c, d, 'lm') + K.t(e, f + 4, k, 's tm');
    }
    if (meta != null) { const [a, b] = K.at(cx, cy, r, ang(meta)), [c, d] = K.at(cx, cy, r - 11, ang(meta)); s += K.l(a, b, c, d, 'lg gr'); }
    if (val != null) { const [a, b] = K.at(cx, cy, r - 11, ang(val)); s += K.l(cx, cy, a, b, 'la gr'); }
    return s + K.c(cx, cy, 3, 'fk') + K.t(cx, cy + r * 0.62, 'atm', 's tm');
  };
  // Riel horizontal con sus rayitas.
  const riel = (K, x0, x1, y, n) => { let s = K.l(x0, y, x1, y, 'lm gr'); for (let k = 0; k <= n; k++) s += K.l(x0 + (x1 - x0) * k / n, y - 4, x0 + (x1 - x0) * k / n, y + 4, 'lm'); return s; };
  const caja = (K, x, y, w, txt, f, ok) => K.r(x - w / 2, y - 15, w, 22, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(x, y, txt, 's');

  // ══ icf-cn-gases-1 · Leyes de los gases ══

  // El balón y los bombazos: mismo balón rígido, misma temperatura. La presión sigue al número de partículas. Se arma cuántos
  // bombazos MÁS hacen falta (no cuántos en total) y se bombea de verdad.
  const bbP = (p, x) => p.P / p.b * (p.b + x);
  const bbX = (p, x) => 40 + x / p.max * 210;
  XG.ensayo('gases-balon-bombazos', {
    guia: [['drag', 'Elige cuántos bombazos más le das y toca ▶: la bomba los mete y el manómetro responde.', ARR]],
    pie: 'Elige los bombazos de más y bombea.', alto: () => 232, ms: 2600,
    lanza: () => [306, 204],
    ini: () => ({ x: 0 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [bbX(p, v.x), 204], de: px => (px - 40) / 210 * p.max }],
    logra: (v, p) => casi(bbP(p, v.x), p.meta),
    resultado: (v, p) => `Con ${r2(v.x)} bombazos más (${r2(p.b + v.x)} en total) el manómetro marcó ${r2(bbP(p, v.x))} atm.`,
    sol: p => ({ x: p.b * p.meta / p.P - p.b }), texto: p => `${p.b * p.meta / p.P - p.b} bombazos más`,
    aviso: () => 'Mismo balón y misma temperatura: la presión es proporcional a las partículas. Mira cuántos bombazos da cada atmósfera y cuenta los que faltan, no los que hay en total.',
    bien: (v, p) => { const tot = p.b * p.meta / p.P; return `${p.P} atm con ${p.b} bombazos: ${r2(p.b / p.P)} por cada atm. Para ${p.meta} atm son ${r2(tot)}: faltan ${r2(tot - p.b)}.`; },
    lee: (v, p) => `$\\dfrac{${p.P}}{${p.b}} \\cdot ${r2(p.b + v.x)} = ${r2(bbP(p, v.x))}$ atm`,
    dib(v, K, p, t, mem) {
      const x = t > 0 ? v.x * t : 0, n = p.b + x, pr = bbP(p, x), bajo = t > 0 && t < 1 ? Math.abs(Math.sin(t * Math.max(1, v.x) * Math.PI)) * 14 : 0;
      let s = K.t(104, 24, `ya tiene ${p.b} bombazos`, 's tm') + K.c(104, 100, 54, 'fc') + K.r(100, 40, 8, 8, 'fk', 2);
      for (let i = 0; i < Math.floor(n + 1e-9); i++) { const a = i * 2.4, rr = 46 * Math.sqrt((i + 0.5) / 26); s += K.c(104 + rr * Math.cos(a), 100 + rr * Math.sin(a), 2.8, 'fA'); }
      s += K.r(190, 96, 16, 60, 'fz', 3) + K.l(198, 96, 198, 72 + bajo, 'lm gr') + K.l(186, 72 + bajo, 210, 72 + bajo, 'la gr') + K.pl([[198, 156], [198, 168], [104, 168], [104, 154]], 'lm');
      s += mano(K, 272, 78, 42, 4, pr, p.meta);
      mem.rastros.forEach(q => { const [a, b] = K.at(272, 78, 42, 210 - Math.min(4, bbP(p, q.v.x)) / 4 * 240); s += K.c(a, b, 4, 'fM rastro'); });
      if (t > 0) s += caja(K, 272, 148, 72, `${r2(pr)} atm`, t, casi(pr, p.meta));
      s += K.t(40, 186, `bombazos de más: ${r2(v.x)}`, 's ta', 'start') + riel(K, 40, 250, 204, p.max);
      for (let k = 0; k <= p.max; k += 4) s += K.t(bbX(p, k), 224, k, 's tm');
      return s;
    },
  });

  // La jeringa tapada: se marca hasta dónde se empuja el émbolo y se empuja. El manómetro solo responde al empujar.
  const jeX = (p, v) => 62 + v / p.V * 190;
  const jeP = (p, v) => p.P * p.V / v;
  XG.ensayo('gases-jeringa-manometro', {
    guia: [['drag', 'Lleva la marca hasta donde empujas el émbolo y toca ▶: el manómetro mide el aire apretado.', ARR]],
    pie: 'Marca hasta dónde empujas el émbolo y empújalo.', alto: () => 216, ms: 2400,
    lanza: () => [306, 190],
    ini: p => ({ v: p.V }),
    asas: p => [{ k: 'v', min: p.min, max: p.V, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [jeX(p, v.v), 110], de: px => (px - 62) / 190 * p.V }],
    logra: (v, p) => casi(jeP(p, v.v), p.meta),
    resultado: (v, p) => `Al empujar hasta ${r2(v.v)} mL el manómetro marcó ${r2(jeP(p, v.v))} atm.`,
    sol: p => ({ v: p.P * p.V / p.meta }), texto: p => `hasta ${p.P * p.V / p.meta} mL`,
    aviso: () => 'Con la temperatura fija, presión por volumen no cambia: halla ese producto con los datos del comienzo y repártelo entre la presión que quieres.',
    bien: (v, p) => `El producto es ${p.P} · ${p.V} = ${r2(p.P * p.V)}; entre ${p.meta} atm da ${r2(p.P * p.V / p.meta)} mL: menos volumen, más presión.`,
    lee: (v, p) => `$${p.P} \\cdot ${p.V} = ${r2(jeP(p, v.v))} \\cdot ${r2(v.v)}$`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.V + (v.v - p.V) * t : p.V, xp = jeX(p, cur), pr = jeP(p, cur);
      let s = mano(K, 50, 50, 38, 5, pr, p.meta) + K.pl([[50, 88], [50, 110], [62, 110]], 'lm gr');
      s += K.r(62, 92, 200, 36, 'fc', 4) + K.r(62, 94, xp - 62, 32, 'fa', 2);
      for (let i = 0; i < 14; i++) s += K.c(64 + (xp - 68) * (0.04 + 0.92 * frac(i, 0.618)), 99 + frac(i, 0.37) * 22, 2.4, 'fA');
      for (let k = 0; k <= p.V; k += 10) s += K.l(jeX(p, k), 128, jeX(p, k), 134, 'lm') + (k % 20 ? '' : K.t(jeX(p, k), 148, k, 's tm'));
      s += K.t(292, 148, 'mL', 's tm') + K.r(xp, 94, 8, 32, 'fk', 2) + K.r(xp + 8, 106, 58, 8, 'fz', 2) + K.r(xp + 66, 96, 6, 28, 'fz', 2);
      if (t === 0 && v.v !== p.V) s += K.l(jeX(p, v.v), 84, jeX(p, v.v), 136, 'la d');
      mem.rastros.forEach((q, j) => { s += K.l(jeX(p, q.v.v), 86, jeX(p, q.v.v), 92, 'lm rastro') + K.t(62, 168 + j * 14, `${r2(q.v.v)} mL: ${r2(jeP(p, q.v.v))} atm`, 's tm', 'start'); });
      if (t > 0) s += caja(K, 160, 46, 84, `${r2(pr)} atm`, t, casi(pr, p.meta));
      else s += K.t(160, 46, `ahora: ${p.V} mL a ${p.P} atm`, 's tm');
      return s;
    },
  });

  // El globo en el congelador: se pone el termostato (en °C) y se enfría. El volumen sigue a los kelvin, no a los °C.
  const gcY = (p, c) => 36 + (p.max - c) / (p.max - p.min) * 150;
  const gcV = (p, c) => p.V * (c + 273) / (p.T + 273);
  XG.ensayo('gases-globo-congelador', {
    guia: [['drag', 'Baja el termostato a la temperatura que quieres y toca ▶: el globo se enfría y se encoge.', ARR]],
    pie: 'Pon el termostato y enfría el globo.', alto: () => 228, ms: 2800,
    lanza: () => [32, 196],
    ini: p => ({ c: p.T }),
    asas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [292, gcY(p, v.c)], de: (x, y) => p.max - (y - 36) / 150 * (p.max - p.min) }],
    logra: (v, p) => casi(gcV(p, v.c), p.meta),
    resultado: (v, p) => `A ${r2(v.c)} °C (${r2(v.c + 273)} K) el globo quedó de ${r2(gcV(p, v.c))} L.`,
    sol: p => ({ c: r2(p.meta / p.V * (p.T + 273) - 273) }), texto: p => `a ${r2(p.meta / p.V * (p.T + 273) - 273)} °C`,
    aviso: () => 'El volumen sigue a los kelvin, no a los grados Celsius: pasa la temperatura a kelvin, mira en qué proporción debe encogerse el globo y devuélvete a Celsius.',
    bien: (v, p) => { const k = r2((p.T + 273) * p.meta / p.V); return `${p.T} °C son ${p.T + 273} K. De ${p.V} L a ${p.meta} L los kelvin bajan igual: ${k} K, que son ${k} − 273 = ${r2(k - 273)} °C.`; },
    lee: (v, p) => `$\\dfrac{${p.V}}{${p.T + 273}} = \\dfrac{${r2(gcV(p, v.c))}}{${r2(v.c + 273)}}$`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.T + (v.c - p.T) * t : p.T, vol = gcV(p, cur), r = 46 * Math.cbrt(vol / p.V);
      let s = K.r(60, 20, 190, 182, 'fc', 8) + K.r(70, 56, 170, 136, 'fz', 6) + K.l(70, 44, 240, 44, 'ls') + K.t(155, 39, `${Math.round(cur)} °C`, 's');
      s += K.l(155, 124 + r, 155, 188, 'lm') + K.c(155, 124, r, 'fA') + K.c(155 - r * 0.35, 124 - r * 0.35, r * 0.16, 'fc');
      s += K.t(155, 218, `globo: ${p.V} L a ${p.T} °C`, 's tm') + K.l(292, 36, 292, 186, 'lm gr') + K.t(292, 22, '°C', 's tm');
      for (let c = Math.ceil(p.min / 25) * 25; c <= p.max; c += 25) s += K.l(286, gcY(p, c), 298, gcY(p, c), 'lm') + K.t(280, gcY(p, c) + 4, c, 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(282, gcY(p, q.v.c), 302, gcY(p, q.v.c), 'lg rastro'); });
      s += K.t(292, 206, `${r2(v.c)} °C`, 's ta');
      if (t > 0) s += caja(K, 155, 84, 80, `${r2(vol)} L`, t, casi(vol, p.meta));
      return s;
    },
  });

  // La lata y el globo: el mismo calentón en un recipiente rígido y en uno flexible. Cuatro barras (volumen y presión de cada
  // uno): hay que dejar quieto lo que queda fijo y mover lo otro en la proporción de los kelvin.
  const LG = p => [{ k: 'lv', x: 52, max: p.vmax, u: 'L', ini: p.lata.V, que: 'volumen' }, { k: 'lp', x: 118, max: p.pmax, u: 'atm', ini: p.lata.P, que: 'presión' },
    { k: 'gv', x: 222, max: p.vmax, u: 'L', ini: p.globo.V, que: 'volumen' }, { k: 'gp', x: 288, max: p.pmax, u: 'atm', ini: p.globo.P, que: 'presión' }];
  const lgY = (b, x) => 204 - x / b.max * 130;
  const lgK = p => (p.T2 + 273) / (p.T1 + 273);
  const lgSol = p => ({ lv: p.lata.V, lp: r2(p.lata.P * lgK(p)), gv: r2(p.globo.V * lgK(p)), gp: p.globo.P });
  XG.tacto('gases-lata-y-globo', {
    guia: [['drag', 'Lleva la punta de cada barra a donde quedará tras calentar. Lo que no cambia, déjalo quieto.', ARR]],
    pie: 'Arrastra la punta de las barras.', alto: () => 244,
    ini: p => Object.fromEntries(LG(p).map(b => [b.k, b.ini])),
    asas: p => LG(p).map(b => ({ k: b.k, min: 0, max: b.max, paso: b.u === 'L' ? 1 : 0.25, cara: XG.asa.v, en: v => [b.x, lgY(b, v[b.k])], de: (x, y) => (204 - y) / 130 * b.max })),
    ok: (v, p) => { const s = lgSol(p); return Object.keys(s).every(k => casi(v[k], s[k])); },
    sol: p => lgSol(p), texto: p => { const s = lgSol(p); return `lata: ${s.lv} L y ${s.lp} atm; globo: ${s.gv} L y ${s.gp} atm`; },
    aviso: (v, p) => (v.lv !== p.lata.V ? 'La lata es rígida: su volumen no puede cambiar. Lo que responde al calor es otra de sus medidas.'
      : v.gp !== p.globo.P ? 'El globo se estira hasta quedar con la presión del aire de afuera: su presión no cambia. Lo que responde es su tamaño.'
        : 'Lo que cambia sigue a los kelvin, no a los grados Celsius: pasa las dos temperaturas a kelvin y mira cuántas veces crecieron.'),
    bien: (v, p) => { const s = lgSol(p); return `De ${p.T1 + 273} K a ${p.T2 + 273} K los kelvin se multiplican por ${p.T2 + 273}/${p.T1 + 273}: la lata sube a ${s.lp} atm con sus ${s.lv} L, y el globo crece a ${s.gv} L con ${s.gp} atm.`; },
    lee: (v, p) => `$\\dfrac{${p.T2 + 273}}{${p.T1 + 273}} = ${r2(lgK(p))}$`,
    dib(v, K, p, f) {
      const S = lgSol(p);
      let s = K.l(170, 30, 170, 236, 'ls') + K.t(85, 18, 'lata rígida', 's') + K.t(255, 18, 'globo', 's') + K.t(170, 18, `${p.T1} → ${p.T2} °C`, 's tg')
        + K.r(74, 28, 22, 30, 'fz', 3) + K.l(74, 34, 96, 34, 'lm') + K.c(255, 44, 14, 'fA') + K.l(255, 58, 255, 66, 'lm');
      LG(p).forEach(b => {
        const y = lgY(b, v[b.k]);
        s += K.r(b.x - 14, y, 28, 204 - y, 'fa', 2) + K.l(b.x - 22, 204, b.x + 22, 204, 'lm') + K.l(b.x - 21, lgY(b, b.ini), b.x + 21, lgY(b, b.ini), 'lg d')
          + K.t(b.x, 221, `${r2(v[b.k])} ${b.u}`, 's') + K.t(b.x, 236, b.que, 's tm') + K.f(f, K.c(b.x, lgY(b, S[b.k]), 5, casi(v[b.k], S[b.k]) ? 'fo' : 'fF'));
      });
      return s;
    },
  });

  // La gráfica de Boyle: un punto medido y cuatro por poner. Al comprobar aparece la curva y el producto de cada punto.
  const CB = p => ({ X: v => 46 + v / p.vmax * 270, Y: q => 190 - q / p.pmax * 160 });
  XG.tacto('gases-curva-boyle', {
    guia: [['drag', 'Sube o baja cada punto hasta la presión que tendría el gas con ese volumen.', ARR]],
    pie: 'Arrastra los cuatro puntos de la gráfica.', alto: () => 226,
    ini: p => Object.fromEntries(p.vs.map((_, i) => [`k${i}`, p.P0])),
    asas: p => { const g = CB(p); return p.vs.map((vol, i) => ({ k: `k${i}`, min: 0, max: p.pmax, paso: 1, cara: XG.asa.punto, en: v => [g.X(vol), g.Y(v[`k${i}`])], de: (x, y) => (190 - y) / 160 * p.pmax })); },
    ok: (v, p) => p.vs.every((vol, i) => casi(vol * v[`k${i}`], p.V0 * p.P0)),
    sol: p => Object.fromEntries(p.vs.map((vol, i) => [`k${i}`, p.V0 * p.P0 / vol])),
    texto: p => p.vs.map(vol => `${vol} L: ${r2(p.V0 * p.P0 / vol)} atm`).join(', '),
    aviso: (v, p) => `En tu gráfica, presión por volumen da ${p.vs.map((vol, i) => r2(vol * v[`k${i}`])).join(', ')}: en la ley de Boyle ese producto es el mismo en todos los puntos, el del punto medido.`,
    bien: (v, p) => `En todos los puntos presión por volumen da ${p.V0 * p.P0}: ${p.vs.map(vol => `${vol} · ${r2(p.V0 * p.P0 / vol)}`).join(', ')}. Por eso la curva baja cada vez más despacio.`,
    lee: (v, p) => `$P \\cdot V = ${p.V0 * p.P0}$`,
    dib(v, K, p, f) {
      const g = CB(p), k = p.V0 * p.P0;
      let s = K.t(8, 18, 'presión (atm)', 's tm', 'start') + K.t(318, 222, 'volumen (L)', 's tm', 'end');
      for (let x = 0; x <= p.vmax; x++) s += K.l(g.X(x), 30, g.X(x), 190, x ? 'lr' : 'lm') + (x ? K.t(g.X(x), 205, x, 's tm') : '');
      for (let y = 0; y <= p.pmax; y += 3) s += K.l(46, g.Y(y), 316, g.Y(y), y ? 'lr' : 'lm') + K.t(40, g.Y(y) + 4, y, 's tm', 'end');
      const pts = [[p.V0, p.P0], ...p.vs.map((vol, i) => [vol, v[`k${i}`]])].sort((a, b) => a[0] - b[0]);
      s += K.pl(pts.map(([a, b]) => [g.X(a), g.Y(b)]), 'la');
      const curva = []; for (let x = k / p.pmax; x <= p.vmax + 1e-9; x += 0.25) curva.push([g.X(x), g.Y(k / x)]);
      s += K.f(f, K.pl(curva, 'lo d') + p.vs.map((vol, i) => K.c(g.X(vol), g.Y(k / vol), 4.5, casi(vol * v[`k${i}`], k) ? 'fo' : 'fF') + K.t(g.X(vol) + 9, g.Y(v[`k${i}`]) - 9, r2(vol * v[`k${i}`]), 's tg', 'start')).join(''));
      return s + K.c(g.X(p.V0), g.Y(p.P0), 5.5, 'fG');
    },
  });

  // El doble de presión: frasco rígido sobre el mechero. «El doble» vale en kelvin: el doble de grados Celsius no sirve.
  const tdX = (p, c) => 40 + (c - p.min) / (p.max - p.min) * 260;
  const tdP = (p, c) => p.P * (c + 273) / (p.T + 273);
  XG.tacto('gases-termo-doble', {
    guia: [['drag', 'Desliza el termómetro: la llama crece. El manómetro se mueve al comprobar.', ARR]],
    pie: 'Desliza el termómetro del mechero.', alto: () => 228, vive: true, ms: 1700,
    ini: p => ({ c: p.min }),
    asas: p => [{ k: 'c', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [tdX(p, v.c), 200], de: px => p.min + (px - 40) / 260 * (p.max - p.min) }],
    ok: (v, p) => casi(tdP(p, v.c), 2 * p.P),
    sol: p => ({ c: 2 * (p.T + 273) - 273 }), texto: p => `${2 * (p.T + 273) - 273} °C`,
    aviso: (v, p) => `De ${p.T + 273} K a ${r2(v.c + 273)} K los kelvin se multiplican por ${r2((v.c + 273) / (p.T + 273))}, y la presión igual: no es el doble. La cuenta va en kelvin.`,
    bien: (v, p) => `${p.T} °C son ${p.T + 273} K; el doble son ${2 * (p.T + 273)} K, es decir ${2 * (p.T + 273) - 273} °C: ahí la presión pasa de ${p.P} a ${r2(2 * p.P)} atm.`,
    lee: (v, p) => `$${p.P} \\cdot \\dfrac{${r2(v.c + 273)}}{${p.T + 273}} = ${r2(tdP(p, v.c))}$ atm`,
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0, calor = (v.c - p.min) / (p.max - p.min), h = 8 + calor * 20 + Math.sin(w * 9) * 1.6, pr = p.P + (tdP(p, v.c) - p.P) * f;
      let s = K.pl([[100, 24], [100, 12], [236, 12], [236, 36]], 'lm') + K.r(92, 30, 16, 32, 'fc', 2) + K.c(100, 96, 40, 'fc') + K.r(89, 22, 22, 9, 'fk', 2);
      for (let i = 0; i < 12; i++) { const a = i * 2.4 + Math.sin(w * (1.2 + calor * 3) + i) * 0.5, rr = 31 * Math.sqrt((i + 0.5) / 12); s += K.c(100 + rr * Math.cos(a), 96 + rr * Math.sin(a), 2.6, 'fA'); }
      s += K.r(88, 164, 24, 12, 'fz', 2) + K.p([[92, 164], [100, 164 - h], [108, 164]], 'fF') + K.p([[96, 164], [100, 164 - h * 0.5], [104, 164]], 'fG');
      s += mano(K, 236, 78, 42, 4, pr, 2 * p.P) + K.t(236, 140, 'marca dorada: el doble', 's tm');
      s += K.f(f, caja(K, 236, 162, 76, `${r2(pr)} atm`, f, casi(tdP(p, v.c), 2 * p.P)));
      s += K.t(170, 186, `${r2(v.c)} °C`, 's ta') + riel(K, 40, 300, 200, 8) + K.t(40, 220, p.min, 's tm') + K.t(300, 220, p.max, 's tm');
      return s;
    },
  });

  // La burbuja del buzo (en movimiento): se abre el aro de la superficie al tamaño con que llegará la burbuja y se suelta.
  const bzY = d => 58 + d * 4.6;
  const bzR = x => 6 * Math.cbrt(Math.max(0, x));
  XG.suelta('gases-burbuja-buzo', {
    guia: [['drag', 'Abre el aro al tamaño con que llegará la burbuja y suéltalo: la burbuja sube.', ARR]],
    alto: 224, ms: 2200, pie: 'Abre el aro y suéltalo.',
    asa: t => ({ min: t.paso, max: t.max, paso: t.paso, ini: t.v, cara: XG.asa.h, en: x => [60 + (x - t.paso) / (t.max - t.paso) * 240, 20], de: px => t.paso + (px - 60) / 240 * (t.max - t.paso) }),
    meta: t => t.v * (1 + t.d / 10),
    dib(t, x, K, p, f) {
      const y0 = bzY(t.d), yb = y0 + (58 - y0) * f, vol = t.v * (1 + t.d / 10) / (1 + t.d * (1 - f) / 10), rb = bzR(vol), rr = bzR(x);
      let s = K.l(60, 20, 300, 20, 'lm') + K.t(170, 46, `aro: ${r2(x)} mL`, 's ta') + K.r(10, 58, 320, 158, 'fa', 6) + K.l(10, 58, 330, 58, 'la');
      for (let d = 0; d <= 30; d += 10) s += K.l(10, bzY(d), 18, bzY(d), 'lm') + K.t(22, bzY(d) + (d ? 4 : 14), `${d} m`, 's tm', 'start');
      s += K.l(170 - rr, 50, 170 - rr, 68, 'lg gr') + K.l(170 + rr, 50, 170 + rr, 68, 'lg gr');
      s += K.c(112, y0 - 8, 6, 'fk') + K.r(104, y0 - 2, 22, 9, 'fk', 4) + K.r(101, y0 - 12, 5, 12, 'fG', 2) + K.l(126, y0 + 2, 138, y0 + 8, 'lm gr');
      s += K.c(170, yb - (f > 0 ? 0 : 6), rb, 'fc') + (f > 0 ? '' : K.t(170 + rb + 6, y0 - 2, `${t.v} mL`, 's', 'start'));
      if (f > 0) s += caja(K, 264, 92, 116, `va en ${r2(vol)} mL`, f, casi(t.v * (1 + t.d / 10), x));
      return s;
    },
    falla: (t, x) => `Con el aro de ${r2(x)} mL no pasó justo. Arriba solo aprieta el aire; abajo apretaban el aire y además el agua: compara esas dos presiones.`,
    cuenta: t => `$${t.v} \\cdot ${1 + t.d / 10} = ${r2(t.v * (1 + t.d / 10))}$ mL`,
  });

  // ══ icf-cn-gases-2 · Concentración ══

  // La salmuera en la balanza: sal y agua para una masa total y un porcentaje en masa (el porcentaje es sobre la disolución).
  const smPct = v => v.s / (v.s + v.a) * 100;
  const smSol = p => ({ s: p.total * p.pct / 100, a: p.total - p.total * p.pct / 100 });
  XG.tacto('gases-salmuera-balanza', {
    guia: [['drag', 'Desliza cuánta sal y cuánta agua pones: la balanza pesa todo. El porcentaje sale al comprobar.', ARR]],
    pie: 'Desliza la sal y el agua.', alto: () => 240,
    ini: p => ({ s: 0, a: p.amin }),
    asas: p => [{ k: 's', min: 0, max: p.smax, paso: p.spaso, teclaH: true, cara: XG.asa.h, en: v => [96 + v.s / p.smax * 174, 196], de: px => (px - 96) / 174 * p.smax },
      { k: 'a', min: p.amin, max: p.amax, paso: p.apaso, teclaH: true, cara: XG.asa.h, en: v => [96 + (v.a - p.amin) / (p.amax - p.amin) * 174, 222], de: px => p.amin + (px - 96) / 174 * (p.amax - p.amin) }],
    ok: (v, p) => casi(v.s + v.a, p.total) && casi(smPct(v), p.pct),
    sol: p => smSol(p), texto: p => `${smSol(p).s} g de sal y ${smSol(p).a} g de agua`,
    aviso: (v, p) => (!casi(v.s + v.a, p.total) ? `Sal y agua juntas pesan ${r2(v.s + v.a)} g, y la disolución debe pesar ${p.total} g: el agua no es toda la disolución.`
      : `Con ${r2(v.s)} g de sal en ${p.total} g de disolución no sale el ${p.pct} %: el porcentaje se saca sobre todo lo que hay en el vaso.`),
    bien: (v, p) => { const s = smSol(p); return `El ${p.pct} % de ${p.total} g son ${s.s} g de sal; el resto, ${s.a} g, es agua: ${s.s} entre ${p.total} da ${p.pct} %.`; },
    lee: v => `$\\dfrac{${r2(v.s)}}{${r2(v.s)} + ${r2(v.a)}} \\cdot 100 = ${r2(smPct(v))}\\,\\%$`,
    dib(v, K, p, f) {
      const hw = v.a / p.amax * 74;
      let s = K.r(40, 96, 30, 44, 'fc', 4) + K.t(55, 90, 'sal', 's tm') + K.r(270, 88, 40, 52, 'fa', 4) + K.t(290, 82, 'agua', 's tm')
        + K.r(131, 148 - hw, 78, hw, 'fa', 1) + K.pl([[130, 58], [130, 148], [210, 148], [210, 58]], 'lm gr');
      for (let i = 0; i < Math.floor(v.s / p.spaso + 1e-9); i++) s += K.c(139 + (i % 8) * 9, 143 - Math.floor(i / 8) * 6, 2.5, 'fk');
      s += K.r(90, 150, 160, 8, 'fz', 3) + K.r(120, 158, 100, 20, 'fc', 4) + K.t(170, 173, `${r2(v.s + v.a)} g`, 's');
      s += K.f(f, caja(K, 170, 44, 116, `${r2(smPct(v))} % en masa`, f, casi(v.s + v.a, p.total) && casi(smPct(v), p.pct)));
      [['s', 'sal', 196, v.s], ['a', 'agua', 222, v.a]].forEach(([, n, y, x]) => { s += K.t(14, y + 4, n, 's tm', 'start') + riel(K, 96, 270, y, 1) + K.t(288, y + 4, `${r2(x)} g`, 's ta', 'start'); });
      return s;
    },
  });

  // La soda en el matraz: se pesan gramos de un soluto con masa molar conocida para una molaridad en un matraz que NO es de 1 L.
  const mlX = (p, g) => 40 + g / p.max * 210;
  const mlM = (p, g) => g / p.M / p.V;
  XG.ensayo('gases-soda-matraz', {
    guia: [['drag', 'Elige cuántos gramos pesas y toca ▶: se disuelven y el medidor dice la molaridad.', ARR]],
    pie: 'Elige los gramos y disuélvelos.', alto: () => 232, ms: 2600,
    lanza: () => [306, 204],
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [mlX(p, v.g), 204], de: px => (px - 40) / 210 * p.max }],
    logra: (v, p) => casi(mlM(p, v.g), p.meta),
    resultado: (v, p) => `Con ${r2(v.g)} g disueltos hasta ${p.V} L, la disolución quedó a ${r2(mlM(p, v.g))} mol/L.`,
    sol: p => ({ g: p.meta * p.V * p.M }), texto: p => `${p.meta * p.V * p.M} g`,
    aviso: () => 'La molaridad pide moles por cada litro, y el matraz no es de un litro: halla cuántos moles caben en ese volumen y pásalos a gramos con la masa molar.',
    bien: (v, p) => `${p.meta} mol/L en ${p.V} L son ${r2(p.meta * p.V)} mol; cada mol pesa ${p.M} g: ${r2(p.meta * p.V)} · ${p.M} = ${r2(p.meta * p.V * p.M)} g.`,
    lee: (v, p) => `$\\dfrac{${r2(v.g)} \\div ${p.M}}{${p.V}} = ${r2(mlM(p, v.g))}$ mol/L`,
    dib(v, K, p, t, mem) {
      const dis = t > 0 ? v.g * t : 0, n = Math.floor(v.g / p.paso + 1e-9), nd = Math.floor(dis / p.paso + 1e-9);
      let s = K.r(92, 22, 16, 62, 'fc', 2) + K.c(100, 124, 44, 'fc') + K.c(100, 124, 40, 'fa') + K.l(88, 42, 112, 42, 'lg gr') + K.t(100, 186, `matraz de ${p.V} L`, 's tm');
      for (let i = 0; i < nd; i++) { const a = i * 2.4, rr = 34 * Math.sqrt((i + 0.5) / 18); s += K.c(100 + rr * Math.cos(a), 124 + rr * Math.sin(a), 2.5, 'fk'); }
      s += K.r(176, 30, 64, 66, 'fc', 6) + K.r(194, 22, 28, 9, 'fk', 2) + K.t(208, 60, p.nombre, 's') + K.t(208, 78, `${p.M} g/mol`, 's tm');
      s += K.r(258, 76, 64, 6, 'fz', 3) + K.r(264, 82, 52, 20, 'fc', 3) + K.t(290, 96, `${r2(v.g)} g`, 's');
      for (let i = nd; i < n; i++) s += K.c(266 + (i % 8) * 7, 72 - Math.floor(i / 8) * 5, 2.5, 'fk');
      s += caja(K, 222, 142, 108, t > 0 ? `${r2(mlM(p, dis))} mol/L` : '? mol/L', t > 0 ? t : 0, casi(mlM(p, v.g), p.meta));
      mem.rastros.forEach(q => { s += K.c(mlX(p, q.v.g), 204, 4, 'fM rastro'); });
      s += riel(K, 40, 250, 204, p.max / p.paso) + K.t(40, 224, '0', 's tm') + K.t(250, 224, `${p.max} g`, 's tm');
      return s;
    },
  });

  // El cloro del tanque: partes por millón (mg por kg) con el cloro pesado en gramos. La escala con la franja permitida sale al comprobar.
  const clP = (p, g) => g * 1000 / p.kg;
  XG.tacto('gases-cloro-tanque', {
    guia: [['drag', 'Desliza los gramos de cloro que echas. La escala en partes por millón sale al comprobar.', ARR]],
    pie: 'Desliza los gramos de cloro.', alto: () => 232, vive: true,
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [40 + v.g / p.max * 260, 204], de: px => (px - 40) / 260 * p.max }],
    ok: (v, p) => casi(clP(p, v.g), p.meta),
    sol: p => ({ g: p.meta * p.kg / 1000 }), texto: p => `${p.meta * p.kg / 1000} g de cloro`,
    aviso: (v, p) => `Tus ${r2(v.g)} g son ${mil(v.g * 1000)} mg repartidos en ${mil(p.kg)} kg: no dan ${p.meta} ppm. Una ppm es un miligramo por cada kilogramo.`,
    bien: (v, p) => `${p.meta} mg por cada kilo, por ${mil(p.kg)} kg, son ${mil(p.meta * p.kg)} mg: ${r2(p.meta * p.kg / 1000)} g de cloro.`,
    lee: (v, p) => `$\\dfrac{${r2(v.g * 1000)}\\ \\text{mg}}{${p.kg}\\ \\text{kg}} = ${r2(clP(p, v.g))}$ ppm`,
    dib(v, K, p, f, mem) {
      const w = mem.reloj || 0, ppm = clP(p, v.g), ola = [];
      for (let x = 92; x <= 248; x += 12) ola.push([x, 40 + Math.sin(w * 2 + x / 18) * 1.6]);
      let s = K.r(90, 22, 160, 88, 'fc', 8) + K.r(92, 40, 156, 68, 'fa', 6) + K.pl(ola, 'la') + K.l(104, 110, 96, 128, 'lm gr') + K.l(236, 110, 244, 128, 'lm gr') + K.l(80, 128, 260, 128, 'lm')
        + K.t(170, 80, `${mil(p.kg)} kg de agua`, 's');
      for (let i = 0; i < Math.floor(v.g / p.paso + 1e-9); i++) s += K.c(100 + frac(i, 0.618) * 140, 50 + frac(i, 0.37) * 52, 2, 'fG');
      s += K.r(272, 40, 52, 56, 'fc', 4) + K.t(298, 34, 'cloro', 's tm') + K.t(298, 73, `${r2(v.g)} g`, 's ta');
      const X = q => 60 + Math.min(5, q) / 5 * 220;
      s += K.f(f, K.r(60, 146, 220, 10, 'fc', 3) + K.r(X(p.lim[0]), 146, X(p.lim[1]) - X(p.lim[0]), 10, 'fo', 3) + K.p([[X(ppm) - 6, 136], [X(ppm) + 6, 136], [X(ppm), 146]], 'fk')
        + K.t(60, 172, '0', 's tm') + K.t(280, 172, '5 ppm', 's tm') + caja(K, 170, 176, 84, `${r2(ppm)} ppm`, f, casi(ppm, p.meta)));
      return s + riel(K, 40, 300, 204, p.max) + K.t(40, 226, '0 g', 's tm') + K.t(300, 226, `${p.max} g`, 's tm');
    },
  });

  // La salina: se marca hasta qué nivel se deja evaporar el agua de mar y el sol trabaja. La sal es la misma: se concentra.
  const svY = (p, v) => 180 - v / p.V * 110;
  const svC = (p, v) => p.C * p.V / v;
  XG.ensayo('gases-salina-evapora', {
    guia: [['drag', 'Baja la marca al nivel donde paras y toca ▶: el sol evapora el agua y el medidor lee la sal.', ARR]],
    pie: 'Marca el nivel final y deja evaporar.', alto: () => 224, ms: 3000, vive: true,
    lanza: () => [306, 40],
    ini: p => ({ v: p.V }),
    asas: p => [{ k: 'v', min: p.min, max: p.V, paso: p.paso, cara: XG.asa.v, en: v => [258, svY(p, v.v)], de: (x, y) => (180 - y) / 110 * p.V }],
    logra: (v, p) => casi(svC(p, v.v), p.meta),
    resultado: (v, p) => `Al bajar hasta ${r2(v.v)} L, el agua quedó a ${r2(svC(p, v.v))} g de sal por litro.`,
    sol: p => ({ v: p.C * p.V / p.meta }), texto: p => `hasta ${p.C * p.V / p.meta} L`,
    aviso: () => 'Al evaporar solo se va agua: la sal es la misma. Halla cuántos gramos de sal hay al comienzo y en cuántos litros deben caber para la concentración pedida.',
    bien: (v, p) => { const g = p.C * p.V, l = g / p.meta; return `Hay ${p.C} · ${p.V} = ${r2(g)} g de sal; a ${p.meta} g/L caben en ${r2(g)} ÷ ${p.meta} = ${r2(l)} L: se evaporan ${r2(p.V - l)} L.`; },
    lee: (v, p) => `$\\dfrac{${p.C} \\cdot ${p.V}}{${r2(v.v)}} = ${r2(svC(p, v.v))}$ g/L`,
    dib(v, K, p, t, mem) {
      const cur = t > 0 ? p.V + (v.v - p.V) * t : p.V, y = svY(p, cur), w = mem.reloj || 0;
      let s = K.c(34, 32, 13, 'fG');
      for (let i = 0; i < 8; i++) { const [a, b] = K.at(34, 32, 18, i * 45 + w * 20), [c, d] = K.at(34, 32, 25, i * 45 + w * 20); s += K.l(a, b, c, d, 'lg'); }
      s += K.r(71, y, 168, 180 - y, 'fa', 1) + K.pl([[70, 58], [70, 180], [240, 180], [240, 58]], 'lm gr') + K.t(62, 52, 'L', 's tm', 'end');
      for (let k = 0; k <= p.V; k += 2) s += K.l(64, svY(p, k), 70, svY(p, k), 'lm') + K.t(60, svY(p, k) + 4, k, 's tm', 'end');
      for (let i = 0; i < 28; i++) s += K.c(76 + frac(i, 0.618) * 158, y + 4 + frac(i, 0.37) * Math.max(0, 180 - y - 8), 2.2, 'fk');
      if (t > 0 && t < 1) for (let i = 0; i < 4; i++) s += K.ar(100 + i * 36, y - 6, 100 + i * 36, y - 24 - Math.sin(t * 9 + i) * 4, 'lm d');
      if (t === 0 && v.v !== p.V) s += K.l(70, svY(p, v.v), 246, svY(p, v.v), 'la d');
      mem.rastros.forEach(q => { s += K.l(240, svY(p, q.v.v), 252, svY(p, q.v.v), 'lg rastro'); });
      return s + caja(K, 155, 206, 108, `${r2(svC(p, cur))} g/L`, t > 0 ? t : 0, casi(svC(p, v.v), p.meta));
    },
  });

  // El vaso saturado: la sal que se echó se reparte entre la que queda disuelta y la que se va al fondo.
  const vsMax = p => Math.min(p.sal, p.sol * p.agua / 100);
  XG.tacto('gases-vaso-saturado', {
    guia: [['drag', 'Reparte la sal: desliza cuánta queda disuelta y cuánta se queda en el fondo del vaso.', ARR]],
    pie: 'Desliza la sal disuelta y la del fondo.', alto: () => 242,
    ini: () => ({ d: 0, f: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.dmax, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [84 + v.d / p.dmax * 186, 198], de: px => (px - 84) / 186 * p.dmax },
      { k: 'f', min: 0, max: p.fmax, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [84 + v.f / p.fmax * 186, 224], de: px => (px - 84) / 186 * p.fmax }],
    ok: (v, p) => casi(v.d, vsMax(p)) && casi(v.f, p.sal - vsMax(p)),
    sol: p => ({ d: vsMax(p), f: p.sal - vsMax(p) }), texto: p => `${vsMax(p)} g disueltos y ${p.sal - vsMax(p)} g en el fondo`,
    aviso: (v, p) => (!casi(v.d + v.f, p.sal) ? `Repartiste ${r2(v.d + v.f)} g y se echaron ${p.sal} g: toda la sal queda disuelta o en el fondo.`
      : v.d > vsMax(p) ? 'Pusiste disuelta más sal de la que esa agua puede disolver a esa temperatura: el dato de solubilidad es por cada 100 g de agua, y aquí hay más agua.'
        : 'Esa agua todavía puede disolver más sal: nada se queda en el fondo hasta que la disolución esté saturada.'),
    bien: (v, p) => `En ${p.agua} g de agua caben ${p.sol} · ${r2(p.agua / 100)} = ${r2(vsMax(p))} g; de los ${p.sal} g sobran ${r2(p.sal - vsMax(p))} g, que se quedan en el fondo: está saturada.`,
    lee: (v, p) => `$${p.sol} \\cdot \\dfrac{${p.agua}}{100} = ${r2(p.sol * p.agua / 100)}$ g`,
    dib(v, K, p, f) {
      const hp = v.f / p.fmax * 26, queda = p.sal - v.d - v.f;
      let s = K.t(170, 22, `${p.agua} g de agua a 20 °C`, 's tm') + K.r(127, 60, 86, 110, 'fa', 2) + K.pl([[122, 36], [126, 171], [214, 171], [218, 36]], 'lm gr');
      for (let i = 0; i < Math.floor(v.d / p.paso + 1e-9); i++) s += K.c(133 + frac(i, 0.618) * 74, 66 + frac(i, 0.37) * 76, 2.4, 'fA');
      if (v.f > 0) s += K.p([[132, 170], [170, 170 - hp], [208, 170]], 'fk');
      s += K.r(18, 78, 78, 62, 'fc', 6) + K.t(57, 100, 'sin repartir', 's tm') + K.t(57, 124, `${r2(queda)} g`, 's')
        + K.r(238, 78, 94, 62, 'fg', 6) + K.t(285, 97, 'se disuelven', 's tm') + K.t(285, 114, `máximo ${p.sol} g en`, 's') + K.t(285, 130, '100 g de agua', 's');
      s += K.f(f, caja(K, 170, 52, 150, `máximo disuelto: ${r2(vsMax(p))} g`, f, casi(v.d, vsMax(p)) && casi(v.f, p.sal - vsMax(p))));
      [['disuelta', 198, v.d], ['en el fondo', 224, v.f]].forEach(([n, y, x]) => { s += K.t(8, y + 4, n, 's tm', 'start') + riel(K, 84, 270, y, 1) + K.t(288, y + 4, `${r2(x)} g`, 's ta', 'start'); });
      return s;
    },
  });

  // Las dos jarras: se predice la concentración de la mezcla y se vierten. El medidor no dice el número: solo si quedó más o menos.
  const mzR = p => (p.a[0] * p.a[1] + p.b[0] * p.b[1]) / (p.a[0] + p.b[0]);
  const mzX = (p, c) => 40 + c / p.max * 216;
  XG.ensayo('gases-mezcla-jarras', {
    guia: [['drag', 'Lleva la marca a la concentración que tendrá la mezcla y toca ▶: las jarras se vierten.', ARR]],
    pie: 'Predice la concentración de la mezcla y vierte.', alto: () => 234, ms: 2600,
    lanza: () => [306, 206],
    ini: () => ({ c: 0 }),
    asas: p => [{ k: 'c', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [mzX(p, v.c), 206], de: px => (px - 40) / 216 * p.max }],
    logra: (v, p) => casi(v.c, mzR(p)),
    resultado: (v, p) => (casi(v.c, mzR(p)) ? `La mezcla quedó justo a ${r2(v.c)} g/L, como predijiste.` : `Predijiste ${r2(v.c)} g/L y la mezcla quedó ${v.c < mzR(p) ? 'más' : 'menos'} concentrada que eso.`),
    sol: p => ({ c: mzR(p) }), texto: p => `${r2(mzR(p))} g/L`,
    aviso: () => 'Las concentraciones no se suman ni se promedian sin más: suma los gramos de las dos jarras, suma los litros y reparte. La jarra más grande pesa más en la mezcla.',
    bien: (v, p) => { const g = p.a[0] * p.a[1] + p.b[0] * p.b[1], l = p.a[0] + p.b[0]; return `${p.a[0]} · ${p.a[1]} + ${p.b[0]} · ${p.b[1]} = ${r2(g)} g en ${r2(l)} L: ${r2(g / l)} g/L, más cerca de la jarra grande.`; },
    lee: (v, p) => `$\\dfrac{${p.a[0]} \\cdot ${p.a[1]} + ${p.b[0]} \\cdot ${p.b[1]}}{${p.a[0]} + ${p.b[0]}} = ${r2(mzR(p))}$ g/L`,
    dib(v, K, p, t, mem) {
      const real = mzR(p), tot = p.a[0] + p.b[0];
      let s = '';
      [[p.a, 54], [p.b, 130]].forEach(([[l, c], x]) => {
        const h = l * (1 - t) * 30;
        s += K.t(x, 22, `${l} L`, 's') + K.t(x, 38, `${c} g/L`, 's tm') + K.r(x - 29, 150 - h, 58, h, 'fa', 1) + K.pl([[x - 30, 50], [x - 30, 150], [x + 30, 150], [x + 30, 50]], 'lm gr');
        for (let i = 0; i < Math.round(l * c * (1 - t) / 4); i++) s += K.c(x - 24 + frac(i, 0.618) * 48, 150 - 4 - frac(i, 0.37) * Math.max(0, h - 8), 2.2, 'fk');
        if (t > 0 && t < 1) s += K.ar(x + 34, 60, 196, 60 + (x > 100 ? 14 : 0), 'lm d');
      });
      const H = tot * t * 22;
      s += K.t(250, 38, 'la mezcla', 's tm') + K.r(201, 150 - H, 98, H, 'fa', 1) + K.pl([[200, 50], [200, 150], [300, 150], [300, 50]], 'lm gr');
      for (let i = 0; i < Math.round((p.a[0] * p.a[1] + p.b[0] * p.b[1]) * t / 4); i++) s += K.c(207 + frac(i, 0.618) * 86, 150 - 4 - frac(i, 0.37) * Math.max(0, H - 8), 2.2, 'fk');
      if (t >= 1) s += caja(K, 250, 174, 116, casi(v.c, real) ? `${r2(real)} g/L` : (v.c < real ? 'más concentrada' : 'menos concentrada'), 1, casi(v.c, real));
      s += K.t(40, 186, `tu predicción: ${r2(v.c)} g/L`, 's ta', 'start') + riel(K, 40, 256, 206, p.max);
      for (let k = 0; k <= p.max; k += 4) s += K.t(mzX(p, k), 227, k, 's tm');
      mem.rastros.forEach(q => { s += K.c(mzX(p, q.v.c), 206, 4, 'fM rastro') + K.t(mzX(p, q.v.c), 197, q.v.c < real ? '›' : '‹', 's tm'); });
      return s + K.t(274, 227, 'g/L', 's tm');
    },
  });

  // Diluir (en movimiento): se marca el nivel final de la jarra y se suelta; el grifo llena y el medidor baja.
  const djY = (t, x) => 196 - x / t.max * 144;
  XG.suelta('gases-diluye-jarra', {
    guia: [['drag', 'Sube la marca al nivel donde debe quedar la jarra y suéltala: el grifo echa agua hasta ahí.', ARR]],
    alto: 226, ms: 2200, pie: 'Sube la marca del nivel final y suéltala.',
    asa: t => ({ min: t.paso, max: t.max, paso: t.paso, ini: t.V, cara: XG.asa.v, en: x => [100, djY(t, x)], de: (px, py) => (196 - py) / 144 * t.max }),
    meta: t => t.V * t.C / t.C2,
    dib(t, x, K, p, f) {
      const cur = f > 0 ? t.V + (x - t.V) * f : t.V, y = djY(t, cur), c = t.C * t.V / cur;
      let s = K.r(160, 12, 20, 12, 'fz', 3) + (f > 0 && f < 1 ? K.l(170, 24, 170, y, 'la gr') : '') + K.r(115, y, 118, 196 - y, 'fa', 1) + K.pl([[114, 40], [114, 196], [234, 196], [234, 40]], 'lm gr');
      for (let k = 0; k <= 4; k++) { const q = t.max * k / 4; s += K.l(226, djY(t, q), 234, djY(t, q), 'lm') + (k ? K.t(222, djY(t, q) + 4, `${r2(q)} L`, 's tm', 'end') : ''); }
      for (let i = 0; i < 20; i++) s += K.c(120 + frac(i, 0.618) * 70, y + 4 + frac(i, 0.37) * Math.max(0, 196 - y - 8), 2.2, 'fk');
      if (f === 0 && x !== t.V) s += K.l(114, djY(t, x), 234, djY(t, x), 'la d');
      s += K.r(244, 56, 88, 64, 'fc', 6) + K.t(288, 76, `${t.V} L`, 's') + K.t(288, 93, `a ${t.C} g/L`, 's') + K.t(288, 111, `meta: ${t.C2} g/L`, 's tg');
      return s + caja(K, 288, 156, 84, `${r2(c)} g/L`, f, casi(t.V * t.C / t.C2, x)) + K.t(288, 180, f > 0 ? `nivel: ${r2(cur)} L` : `marca: ${r2(x)} L`, 's ta');
    },
    falla: (t, x) => `Con ${r2(x)} L quedaría a ${r2(t.C * t.V / x)} g/L, no a ${t.C2}: el soluto es el mismo y se reparte en todo el volumen final.`,
    cuenta: t => `$\\dfrac{${t.C} \\cdot ${t.V}}{${t.C2}} = ${r2(t.V * t.C / t.C2)}$ L`,
  });

  return { mano };
})();
;
//#archivo js/games/cn-herencia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-herencia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Los seres vivos salen de BIO.
const CNHER = (() => {
  const ri = (x, a, b) => Math.max(a, Math.min(b, Math.round(x)));
  const r1 = x => Math.round(x * 10) / 10;
  const bio = (x, y, s, nombre, o) => (typeof BIO === 'undefined' ? '' : BIO.en(x, y, s, nombre, o));
  const AHI = { tile: '●', slot: 'ahí' };
  // Genética de un gen con dos alelos: el genotipo es cuántos alelos recesivos lleva (0 = AA, 1 = Aa, 2 = aa).
  const alelos = g => [g > 1 ? 1 : 0, g > 0 ? 1 : 0];
  const cruce = (a, b) => { const c = [0, 0, 0]; alelos(a).forEach(x => alelos(b).forEach(y => { c[x + y]++; })); return c; };
  const gen = (p, g) => [p.D + p.D, p.D + p.r, p.r + p.r][g];
  const letra = (p, x) => (x ? p.r : p.D);
  // Una ficha que se desliza por paradas: k va de 0 a n − 1.
  const stop = (k, x0, dx, y, n, o = {}) => ({ k, min: 0, max: n - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [x0 + dx * v[k], y], de: x => (x - x0) / dx, ...o });
  const riel = (K, x0, dx, y, n) => K.l(x0, y, x0 + dx * (n - 1), y, 'lm gr') + Array.from({ length: n }, (_, i) => K.l(x0 + dx * i, y - 4, x0 + dx * i, y + 4, 'lm')).join('');
  const rielV = (K, x, y0, dy, n) => K.l(x, y0, x, y0 + dy * (n - 1), 'lm gr') + Array.from({ length: n }, (_, i) => K.l(x - 4, y0 + dy * i, x + 4, y0 + dy * i, 'lm')).join('');
  // Reparte m marcados entre n puestos, bien mezclados (para dibujar camadas y poblaciones).
  const toca = (i, m, n) => Math.floor((i + 1) * m / n) > Math.floor(i * m / n);
  const KEYS = ['a', 'b', 'c', 'd'];

  // ══ icf-cn-herencia-1 · Genes y cruces ══

  // El cuadro mal llenado: cada casilla junta el alelo de su columna con el de su fila. Hay casillas con alelos que nadie trae.
  const CQ = { x: [158, 254], y: [92, 152] };
  const debe = (p, i) => alelos(p.a)[i % 2] + alelos(p.b)[i >> 1];
  XG.tacto('herencia-cuadro-reparar', {
    guia: [['drag', 'Desliza la ficha de cada casilla mala hasta que muestre los dos alelos que le tocan.', AHI]],
    pie: 'Desliza la ficha de cada casilla.', alto: () => 226,
    ini: p => Object.fromEntries(p.ini.map((g, i) => [`c${i}`, g])),
    asas: () => [0, 1, 2, 3].map(i => stop(`c${i}`, CQ.x[i % 2] - 24, 24, CQ.y[i >> 1] + 18, 3)),
    ok: (v, p) => [0, 1, 2, 3].every(i => v[`c${i}`] === debe(p, i)),
    sol: p => Object.fromEntries([0, 1, 2, 3].map(i => [`c${i}`, debe(p, i)])),
    texto: p => [0, 1, 2, 3].map(i => gen(p, debe(p, i))).join(', '),
    dib(v, K, p, f) {
      let s = K.t(206, 24, `Planta 1: ${gen(p, p.a)}`, 's tm') + K.t(14, 98, 'Planta 2:', 's tm', 'start') + K.t(14, 116, gen(p, p.b), 's tm', 'start');
      [0, 1].forEach(j => { s += K.t(CQ.x[j], 52, letra(p, alelos(p.a)[j]), 'b ta') + K.t(92, CQ.y[j] + 6, letra(p, alelos(p.b)[j]), 'b ta'); });
      let dom = 0;
      [0, 1, 2, 3].forEach(i => {
        const g = ri(v[`c${i}`], 0, 2), x = CQ.x[i % 2], y = CQ.y[i >> 1];
        if (g < 2) dom++;
        s += K.r(x - 48, y - 30, 96, 60, f >= 1 ? (g === debe(p, i) ? 'bien' : 'mal') : 'fc', 4) + K.t(x, y - 4, gen(p, g), 'b') + riel(K, x - 24, 24, y + 18, 3);
      });
      return s + K.f(f, K.t(206, 208, `${dom} de 4 casillas dan ${p.dom}`, 's'));
    },
    aviso: () => 'Cada casilla junta la letra de su columna con la de su fila: revisa las que tengan un alelo que ninguna de esas dos trae.',
    bien: p0 => 'Cada casilla recibe un alelo de cada planta. Si una planta solo trae el dominante, ninguna hija puede quedar con dos recesivos.',
    lee: (v, p) => { const c = cruce(p.a, p.b); return `$${gen(p, p.a)} \\times ${gen(p, p.b)}$: ${c[0]} ${gen(p, 0)}, ${c[1]} ${gen(p, 1)} y ${c[2]} ${gen(p, 2)}`; },
  });

  // La pareja de conejos: se escoge el genotipo de la mamá y del papá y nace la camada. Se logra con la proporción pedida.
  const blancas = (v, p) => cruce(ri(v.a, 0, 2), ri(v.b, 0, 2))[2] * 2;
  XG.ensayo('herencia-cruce-conejos', {
    guia: [['drag', 'Escoge el genotipo de la mamá y del papá y toca ▶: nace la camada de 8 crías.', AHI]],
    pie: 'Escoge los dos progenitores y lanza el cruce.', alto: () => 236, ms: 2400,
    lanza: () => [170, 100],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [stop('a', 30, 40, 124, 3), stop('b', 230, 40, 124, 3)],
    logra: (v, p) => blancas(v, p) === p.blancas,
    resultado: (v, p) => `De ${gen(p, ri(v.a, 0, 2))} × ${gen(p, ri(v.b, 0, 2))} se esperan ${blancas(v, p)} blancas de cada 8 crías.`,
    sol: () => ({ a: 1, b: 2 }), texto: p => `${gen(p, 1)} × ${gen(p, 2)}`,
    aviso: p0 => 'Una cría blanca necesita un alelo recesivo de cada progenitor. Busca la pareja que lo reparte justo en la mitad de las casillas.',
    bien: () => 'El progenitor recesivo siempre da el alelo recesivo y el heterocigoto lo da la mitad de las veces: la mitad de las crías sale blanca.',
    lee: (v, p) => { const c = cruce(ri(v.a, 0, 2), ri(v.b, 0, 2)); return `$${gen(p, ri(v.a, 0, 2))} \\times ${gen(p, ri(v.b, 0, 2))}$: ${c[0]} ${gen(p, 0)}, ${c[1]} ${gen(p, 1)}, ${c[2]} ${gen(p, 2)}`; },
    dib(v, K, p, t, mem) {
      const a = ri(v.a, 0, 2), b = ri(v.b, 0, 2), nb = blancas(v, p);
      let s = K.t(70, 16, 'mamá', 's tm') + K.t(270, 16, 'papá', 's tm') + bio(70, 54, 1.3, 'liebre', a < 2 ? 'parda' : 'blanca') + bio(270, 54, 1.3, 'liebre', b < 2 ? 'parda' : 'blanca')
        + K.t(70, 100, gen(p, a), 'b') + K.t(270, 100, gen(p, b), 'b') + riel(K, 30, 40, 124, 3) + riel(K, 230, 40, 124, 3);
      mem.rastros.forEach((r, j) => { s += K.t(170, 22 + j * 13, `${gen(p, ri(r.v.a, 0, 2))} × ${gen(p, ri(r.v.b, 0, 2))}: ${blancas(r.v, p)} de 8`, 's tm rastro'); });
      s += K.r(14, 150, 312, 78, 'fz', 10);
      if (t <= 0) return s + K.t(170, 194, 'aquí nacerán 8 crías', 's tm');
      for (let i = 0; i < Math.min(8, Math.ceil(t * 8)); i++) s += bio(34 + i * 39, 188, 0.75, 'liebre', toca(i, nb, 8) ? 'blanca' : 'parda');
      return s + (t >= 1 ? K.t(170, 222, `${nb} blancas y ${8 - nb} pardas`, 's') : '');
    },
  });

  // Dominancia incompleta: dos materas con flores rojas, rosadas o blancas. El error típico (rosada con rosada) es el arranque.
  const FL = ['roja', 'rosada', 'blanca'];
  const flores = v => cruce(ri(v.a, 0, 2), ri(v.b, 0, 2)).map(x => x * 2);
  XG.ensayo('herencia-flores-rosadas', {
    guia: [['drag', 'Sube o baja la ficha de cada matera para cambiar el color de la planta y toca ▶.', AHI]],
    pie: 'Cambia el color de las dos plantas y lanza el cruce.', alto: () => 236, ms: 2400,
    lanza: () => [170, 108],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', 24], ['b', 316]].map(([k, x]) => ({ k, min: 0, max: 2, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, 60 + 30 * v[k]], de: (px, py) => (py - 60) / 30 })),
    logra: (v, p) => flores(v)[1] === p.rosadas,
    resultado: v => { const c = flores(v); return `De 8 hijas salieron ${c[0]} rojas, ${c[1]} rosadas y ${c[2]} blancas.`; },
    sol: () => ({ a: 0, b: 2 }), texto: () => 'una roja con una blanca',
    aviso: () => 'Una rosada lleva un alelo de cada color y puede dar cualquiera de los dos: con ella siempre se cuela alguna hija de otro color.',
    bien: () => 'La roja solo da el alelo rojo y la blanca solo el blanco: todas las hijas reciben uno de cada uno y salen rosadas.',
    lee: v => `${FL[ri(v.a, 0, 2)]} $\\times$ ${FL[ri(v.b, 0, 2)]}`,
    dib(v, K, p, t, mem) {
      const g = [ri(v.a, 0, 2), ri(v.b, 0, 2)], c = flores(v), orden = [...Array(c[0]).fill(0), ...Array(c[1]).fill(1), ...Array(c[2]).fill(2)];
      let s = '';
      [[60, 24], [280, 316]].forEach(([x, rx], i) => {
        s += rielV(K, rx, 60, 30, 3) + bio(x, 66, 1.3, 'flor', { v: FL[g[i]], tallo: 26 }) + K.p([[x - 17, 112], [x + 17, 112], [x + 12, 142], [x - 12, 142]], 'fz') + K.t(x, 160, FL[g[i]], 's');
      });
      mem.rastros.forEach((r, j) => { s += K.t(170, 24 + j * 13, `${FL[ri(r.v.a, 0, 2)]} × ${FL[ri(r.v.b, 0, 2)]}: ${flores(r.v)[1]} rosadas`, 's tm rastro'); });
      s += K.r(14, 170, 312, 60, 'fz', 8);
      if (t <= 0) return s + K.t(170, 204, 'aquí crecerán 8 hijas', 's tm');
      for (let i = 0; i < Math.min(8, Math.ceil(t * 8)); i++) s += bio(34 + i * 39, 192, 0.75, 'flor', { v: FL[orden[i]], tallo: 16 });
      return s;
    },
  });

  // Ligado al X: la mamá (sana, portadora o daltónica) y el papá (ve bien o daltónico). Los hijos se destapan al comprobar.
  const MA = ['ve bien', 'portadora', 'daltónica'], PA = ['ve bien', 'daltónico'];
  const cromo = (K, x, y, tipo, d) => (tipo === 'Y' ? K.r(x - 4, y - 14, 8, 17, 'fg', 4) : K.r(x - 4, y - 14, 8, 28, 'fa', 4) + (d ? K.r(x - 4, y - 5, 8, 8, 'fF', 1) : ''));
  const hijosX = v => { const m = alelos(ri(v.m, 0, 2)), q = ri(v.p, 0, 1); return [m[0] + q, m[1] + q, m[0], m[1]]; };   // dos hijas y dos hijos
  XG.tacto('herencia-daltonismo-familia', {
    guia: [['drag', 'Desliza las fichas de la mamá y del papá: cambian los cromosomas X que cada uno puede pasar.', AHI]],
    pie: 'Desliza las fichas de la mamá y del papá.', alto: () => 240,
    ini: () => ({ m: 2, p: 0 }),
    asas: () => [stop('m', 44, 40, 106, 3), stop('p', 240, 40, 106, 2)],
    ok: v => { const h = hijosX(v); return h[0] === 1 && h[1] === 1 && h[2] === 0 && h[3] === 0; },
    sol: () => ({ m: 0, p: 1 }), texto: () => 'mamá que ve bien (sin el alelo) y papá daltónico',
    dib(v, K, p, f) {
      const m = ri(v.m, 0, 2), q = ri(v.p, 0, 1), am = alelos(m), h = hijosX(v);
      let s = bio(56, 46, 1.1, 'persona') + cromo(K, 100, 46, 'X', am[0]) + cromo(K, 114, 46, 'X', am[1]) + K.t(84, 88, `mamá · ${MA[m]}`, 's') + riel(K, 44, 40, 106, 3)
        + bio(236, 46, 1.1, 'persona') + cromo(K, 280, 46, 'X', q) + cromo(K, 294, 46, 'Y') + K.t(260, 88, `papá · ${PA[q]}`, 's') + riel(K, 240, 40, 106, 2)
        + K.t(170, 136, 'la franja marca el alelo del daltonismo', 's tm');
      [50, 130, 210, 290].forEach((x, i) => {
        const hija = i < 2, bien = hija ? h[i] === 1 : h[i] === 0;
        s += K.r(x - 36, 146, 72, 86, f >= 1 ? (bien ? 'bien' : 'mal') : 'fc', 6) + bio(x - 12, 172, 0.8, 'persona') + K.t(x, 210, hija ? 'hija' : 'hijo', 's tm');
        s += f > 0.01 ? K.f(f, cromo(K, x + 14, 172, 'X', am[i % 2]) + cromo(K, x + 26, 172, hija ? 'X' : 'Y', hija && q) + K.t(x, 226, hija ? MA[h[i]] : PA[h[i]], 's')) : K.t(x + 20, 178, '?', 'b tm');
      });
      return s;
    },
    aviso: v => (ri(v.p, 0, 1) === 0 ? 'Con un papá que ve bien, las hijas solo serían portadoras por el X de la mamá, y ese mismo X les puede llegar a los hijos varones.'
      : 'El varón recibe su único X de la mamá: si ella lleva el alelo en algún X, puede pasárselo a un hijo.'),
    bien: () => 'El papá da su X a todas las hijas (portadoras) y el Y a los varones; ellos reciben el X de la mamá, que no lleva el alelo.',
    lee: () => 'Hijas: X de mamá + X de papá. Hijos: X de mamá + Y de papá.',
  });

  // Cruce de prueba en tres acuarios: se ven las crías y la hembra; se destapa el genotipo del macho.
  const AQ = [12, 120, 228];
  const doradas = (m, g) => { const c = cruce(m, g); return (c[0] + c[1]) * 2; };
  const pez = g => (g < 2 ? 'dorado' : 'plata');
  XG.tacto('herencia-prueba-acuario', {
    guia: [['drag', 'En cada acuario desliza la ficha del macho hasta el genotipo que explica las crías que nacieron.', AHI]],
    pie: 'Desliza la ficha del macho de cada acuario.', alto: () => 232,
    ini: p => Object.fromEntries(p.tanques.map((_, i) => [KEYS[i], 0])),
    asas: p => p.tanques.map((_, i) => stop(KEYS[i], AQ[i] + 22, 28, 78, 3)),
    ok: (v, p) => p.tanques.every((q, i) => doradas(q.m, v[KEYS[i]]) === q.obs),
    sol: p => Object.fromEntries(p.tanques.map((q, i) => [KEYS[i], [0, 1, 2].find(g => doradas(q.m, g) === q.obs)])),
    texto: p => p.tanques.map((q, i) => `macho ${i + 1}: ${gen(p, [0, 1, 2].find(g => doradas(q.m, g) === q.obs))}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.tanques.forEach((q, i) => {
        const x0 = AQ[i], g = ri(v[KEYS[i]], 0, 2), da = doradas(q.m, g);
        s += K.r(x0, 12, 100, 212, 'fc', 8) + bio(x0 + 26, 32, 0.6, 'pez', pez(q.m)) + K.t(x0 + 26, 58, `♀ ${gen(p, q.m)}`, 's tm')
          + bio(x0 + 74, 32, 0.6, 'pez', pez(g)) + K.t(x0 + 74, 58, `♂ ${gen(p, g)}`, 's') + riel(K, x0 + 22, 28, 78, 3) + K.t(x0 + 50, 106, 'nacieron', 's tm');
        for (let k = 0; k < 8; k++) s += bio(x0 + 17 + (k % 4) * 22, 120 + (k >> 2) * 17, 0.42, 'pez', k < q.obs ? 'dorado' : 'plata');
        if (f > 0.01) {
          let h = K.r(x0 + 6, 148, 88, 70, f >= 1 ? (da === q.obs ? 'bien' : 'mal') : 'fz', 6) + K.t(x0 + 50, 163, 'tu cruce da', 's tm');
          for (let k = 0; k < 8; k++) h += bio(x0 + 17 + (k % 4) * 22, 178 + (k >> 2) * 17, 0.42, 'pez', k < da ? 'dorado' : 'plata');
          s += K.f(f, h);
        }
      });
      return s;
    },
    aviso(v, p) { const i = p.tanques.findIndex((q, k) => doradas(q.m, ri(v[KEYS[k]], 0, 2)) !== q.obs), q = p.tanques[Math.max(0, i)]; return `En el acuario ${Math.max(0, i) + 1}, tu macho daría ${doradas(q.m, ri(v[KEYS[Math.max(0, i)]], 0, 2))} doradas de 8 y nacieron ${q.obs}: arma el cuadro con la hembra.`; },
    bien: () => 'Con la hembra plata, todas doradas delata a un macho de dos alelos dominantes y mitad y mitad a un heterocigoto; tres a uno pide dos heterocigotos.',
    lee: (v, p) => p.tanques.map((q, i) => `$${gen(p, q.m)} \\times ${gen(p, ri(v[KEYS[i]], 0, 2))}$`).join(', '),
  });

  // Grupos de sangre: cuatro alelos (dos de cada progenitor) para que una mamá A y un papá B puedan tener un bebé O.
  const ABO = 'ABO', SG = [['m1', 118], ['m2', 148], ['p1', 192], ['p2', 222]];
  const grupo = (a, b) => (a === 2 && b === 2 ? 'O' : (a === 0 || b === 0) && (a === 1 || b === 1) ? 'AB' : a === 0 || b === 0 ? 'A' : 'B');
  const sg = v => SG.map(([k]) => ri(v[k], 0, 2));
  const ficha = (x, y, L) => `<g class="xp-tok"><circle cx="${x}" cy="${XPK.n(y)}" r="13"/></g>` + XPK.t(x, y + 5, L, 'tc');
  XG.tacto('herencia-sangre-bebe', {
    guia: [['drag', 'Sube o baja cada ficha para cambiar ese alelo: A, B u O. Cada progenitor lleva dos.', AHI]],
    pie: 'Sube o baja las cuatro fichas de alelos.', alto: () => 230,
    ini: () => ({ m1: 0, m2: 0, p1: 0, p2: 0 }),
    asas: () => SG.map(([k, x]) => ({ k, min: 0, max: 2, paso: 1, inv: true, cara: (px, py, v) => ficha(x, py, ABO[ri(v[k], 0, 2)]), en: v => [x, 44 + 30 * v[k]], de: (px, py) => (py - 44) / 30 })),
    ok(v) { const [a, b, c, d] = sg(v); return grupo(a, b) === 'A' && grupo(c, d) === 'B' && (a === 2 || b === 2) && (c === 2 || d === 2); },
    sol: () => ({ m1: 0, m2: 2, p1: 1, p2: 2 }), texto: () => 'mamá AO y papá BO',
    dib(v, K, p, f) {
      const q = sg(v), hijos = [grupo(q[0], q[2]), grupo(q[0], q[3]), grupo(q[1], q[2]), grupo(q[1], q[3])];
      let s = K.t(50, 22, 'mamá', 's tm') + bio(50, 66, 1.5, 'persona') + K.t(50, 124, `grupo ${grupo(q[0], q[1])}`, 's')
        + K.t(290, 22, 'papá', 's tm') + bio(290, 66, 1.5, 'persona') + K.t(290, 124, `grupo ${grupo(q[2], q[3])}`, 's');
      SG.forEach(([k, x], i) => { s += rielV(K, x, 44, 30, 3) + ficha(x, 44 + 30 * Math.max(0, Math.min(2, v[k])), ABO[q[i]]); });
      s += K.r(100, 142, 140, 78, f >= 1 ? (hijos.includes('O') && grupo(q[0], q[1]) === 'A' && grupo(q[2], q[3]) === 'B' ? 'bien' : 'mal') : 'fz', 10) + K.t(170, 162, 'el bebé es del grupo O', 's tm');
      if (f <= 0.01) return s + K.t(170, 198, '¿puede nacer de ellos?', 's tm');
      let h = K.t(170, 180, 'hijos posibles', 's tm');
      hijos.forEach((g, i) => { h += K.r(116 + i * 28, 188, 24, 22, g === 'O' ? 'fo' : 'fc', 4) + K.t(128 + i * 28, 204, g, 's'); });
      return s + K.f(f, h);
    },
    aviso(v) { const [a, b, c, d] = sg(v); return grupo(a, b) !== 'A' || grupo(c, d) !== 'B' ? 'Primero logra que cada uno muestre su grupo: la mamá A y el papá B. Mira qué alelo se nota cuando van dos distintos.' : 'Un bebé O necesita dos alelos O, uno de cada progenitor: el O puede ir escondido detrás de un A o de un B.'; },
    bien: () => 'La mamá es AO y el papá BO: el O no se nota junto a A ni junto a B, pero cada uno puede pasarlo, y O con O da un bebé O.',
    lee: v => { const q = sg(v); return `mamá ${ABO[q[0]]}${ABO[q[1]]} $\\times$ papá ${ABO[q[2]]}${ABO[q[3]]}`; },
  });

  // En movimiento · La cosecha esperada: se parte el costal de semillas según el cuadro del cruce y, al soltar, germinan.
  const parte = t => { const c = cruce(t.a, t.b); return t.pide === 'rec' ? c[2] : c[0] + c[1]; };
  XG.suelta('herencia-cosecha-esperada', {
    guia: [['drag', 'Arrastra la marca hasta la parte del costal que saldrá como se pide y suéltala: germinan.', AHI]],
    alto: 204, ms: 1900, pie: 'Arrastra la marca del costal y suéltala.',
    asa: t => ({ min: 0, max: t.n, paso: 5, ini: 0, cara: XG.asa.h, en: x => [30 + 280 * x / t.n, 112], de: px => (px - 30) / 280 * t.n }),
    meta: t => t.n * parte(t) / 4,
    dib(t, x, K, p, f) {
      const X = 30 + 280 * x / t.n, m = t.n * parte(t) / 4, ok = x === m, k = parte(t);
      let s = (f >= 1 ? K.r(22, 90, 296, 44, ok ? 'bien' : 'mal', 8) : '') + K.t(170, 32, `${gen(p, t.a)} × ${gen(p, t.b)}`, 'b') + K.t(170, 54, `${t.n} semillas sembradas`, 's tm')
        + K.r(30, 98, 280, 28, 'fc', 6) + K.r(30, 98, X - 30, 28, 'fa', 6) + K.t(Math.max(60, Math.min(280, X)), 86, `${x} ${t.nom}`, 's ta') + K.l(20, 190, 320, 190, 'lm');
      if (f > 0) for (let i = 0; i < Math.min(8, Math.ceil(f * 8)); i++) { const si = toca(i, k * 2, 8), alta = t.pide === 'rec' ? !si : si; s += bio(48 + i * 35, alta ? 172 : 180, alta ? 0.75 : 0.42, 'mata'); }
      return s + (f >= 1 ? K.t(170, 152, `en el cuadro, ${k} de cada 4 salen ${t.nom}`, 's tm') : '');
    },
    falla: (t, x, p) => `Arma el cuadro de ${gen(p, t.a)} × ${gen(p, t.b)}: mira en cuántas de sus 4 casillas sale lo que se pide y toma esa parte de las ${t.n} semillas.`,
    cuenta: t => `$${t.n} \\cdot \\tfrac{${parte(t)}}{4} = ${t.n * parte(t) / 4}$ ${t.nom}`,
  });

  // ══ icf-cn-herencia-2 · Reproducción ══

  // El ciclo de la cebolla: raíz → (meiosis) gameto → (se unen dos) cigoto → (tres mitosis) cada célula de la plantita.
  const CC = [['g', 128, 150, 'gameto'], ['z', 210, 178, 'cigoto'], ['m', 292, 206, 'cada célula']];
  const palitos = (K, cx, cy, n) => { let s = ''; for (let i = 0; i < Math.min(32, n); i++) s += K.l(cx - 21 + (i % 8) * 6, cy - 14 + Math.floor(i / 8) * 8, cx - 21 + (i % 8) * 6, cy - 9 + Math.floor(i / 8) * 8, 'la'); return s; };
  const ciclo = p => ({ g: p.n / 2, z: p.n, m: p.n });
  XG.tacto('herencia-ciclo-cebolla', {
    guia: [['drag', 'Desliza cada ficha para poner cuántos cromosomas lleva esa célula del ciclo.', AHI]],
    pie: 'Desliza las tres fichas de cromosomas.', alto: () => 232,
    ini: () => ({ g: 0, z: 0, m: 0 }),
    asas: p => CC.map(([k, , y]) => ({ k, min: 0, max: 2 * p.n, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [100 + 208 * v[k] / (2 * p.n), y], de: x => (x - 100) / 208 * 2 * p.n })),
    ok: (v, p) => { const c = ciclo(p); return v.g === c.g && v.z === c.z && v.m === c.m; },
    sol: p => ciclo(p), texto: p => `gameto ${p.n / 2}, cigoto ${p.n} y cada célula ${p.n}`,
    dib(v, K, p, f) {
      const c = ciclo(p);
      let s = K.c(46, 64, 30, 'fc') + palitos(K, 46, 64, p.n) + K.t(46, 24, 'raíz', 's tm') + K.t(46, 112, p.n, 'b')
        + K.t(87, 112, 'meiosis', 's tm') + K.t(169, 112, 'se unen 2', 's tm') + K.t(251, 112, '3 mitosis', 's tm');
      CC.forEach(([k, x, y, nom], i) => {
        const n = ri(v[k], 0, 2 * p.n);
        s += K.ar(x - 50, 64, x - 34, 64, 'lm') + K.c(x, 64, 30, f >= 1 ? (n === c[k] ? 'bien' : 'mal') : 'fc') + palitos(K, x, 64, n) + K.t(x, 24, nom, 's tm') + K.t(x, 112, n, 'b')
          + K.t(12, y + 4, nom, 's tm', 'start') + K.l(100, y, 308, y, 'lm gr') + K.l(100, y - 4, 100, y + 4, 'lm') + K.l(204, y - 4, 204, y + 4, 'lm') + K.l(308, y - 4, 308, y + 4, 'lm');
      });
      return s;
    },
    aviso: (v, p) => (ri(v.g, 0, 99) !== p.n / 2 ? 'La meiosis reparte los pares: cada gameto se lleva un cromosoma de cada par, no el juego completo.'
      : ri(v.z, 0, 99) !== p.n ? 'El cigoto junta lo que trae un gameto con lo que trae el otro: súmalos.' : 'La mitosis copia los cromosomas antes de repartirlos: las células hijas no ganan ni pierden ninguno, por muchas divisiones que haya.'),
    bien: (v, p) => `La meiosis deja ${p.n / 2} en cada gameto; dos gametos suman ${p.n} en el cigoto y la mitosis copia: cada célula sigue con ${p.n}.`,
    lee: (v, p) => `$${p.n} \\div 2 = ${p.n / 2}$; $${p.n / 2} + ${p.n / 2} = ${p.n}$; la mitosis conserva ${p.n}`,
  });

  // La fábrica de gametos: tantas mitosis seguidas y, al final, meiosis o no. Las células se dividen de verdad.
  const fab = (v, p, k) => { const m = ri(v.m, 0, 4), e = ri(v.e, 0, 1), S = m + 2 * e, q = k == null ? S : Math.min(S, k); return { m, e, S, n: 2 ** Math.min(q, m) * (q > m ? 2 ** (q - m) : 1), c: q > m ? p.n / 2 : p.n, fin: q >= S }; };
  const mitosisDe = p => Math.round(Math.log2(p.meta / 4));   // mitosis antes de la meiosis para llegar a p.meta gametos
  XG.ensayo('herencia-fabrica-gametos', {
    guia: [['drag', 'Escoge cuántas mitosis seguidas y si al final hay meiosis; toca ▶ y mira dividirse las células.', AHI]],
    pie: 'Programa las divisiones y lánzalas.', alto: () => 236, ms: 2600,
    lanza: () => [306, 198],
    ini: () => ({ m: 0, e: 0 }),
    asas: () => [stop('m', 100, 40, 182, 5), stop('e', 100, 40, 214, 2)],
    logra: (v, p) => { const r = fab(v, p); return r.e === 1 && r.n === p.meta; },
    resultado: (v, p) => { const r = fab(v, p); return `Salieron ${r.n} células con ${r.c} cromosomas cada una: ${r.e ? 'son gametos' : 'no son gametos, son copias de la primera'}.`; },
    sol: p => ({ m: mitosisDe(p), e: 1 }), texto: p => (mitosisDe(p) === 1 ? 'una mitosis y, al final, meiosis' : `${mitosisDe(p)} mitosis seguidas y, al final, meiosis`),
    aviso: () => 'Solo la meiosis hace gametos, y de cada célula saca cuatro. Calcula cuántas células deben entrar a la meiosis y llega a ese número con mitosis.',
    bien: (v, p) => { const m = mitosisDe(p), c = 2 ** m; return m === 1 ? `Una mitosis deja 2 células de ${p.n}; cada una hace meiosis y da 4 gametos de ${p.n / 2}: 2 × 4 = 8 gametos.` : `${m} mitosis seguidas dejan ${c} células de ${p.n}; cada una hace meiosis y da 4 gametos de ${p.n / 2}: ${c} × 4 = ${c * 4} gametos.`; },
    lee: (v, p) => { const r = fab(v, p); return `$2^{${r.m}}${r.e ? ' \\cdot 4' : ''} = ${r.n}$ células de ${r.c} cromosomas`; },
    dib(v, K, p, t, mem) {
      const r0 = fab(v, p), r = t > 0 ? fab(v, p, t >= 1 ? r0.S : Math.floor(t * r0.S + 1e-6)) : fab(v, p, 0);
      const cols = Math.min(r.n, r.n > 16 ? 16 : 8), filas = Math.ceil(r.n / cols), lado = Math.min(186 / cols, 116 / filas), rad = Math.min(34, lado * 0.42);
      let s = '';
      for (let i = 0; i < r.n; i++) {
        const x = 107 + (i % cols - (cols - 1) / 2) * lado, y = 76 + (Math.floor(i / cols) - (filas - 1) / 2) * lado;
        s += K.c(x, y, rad, r.c < p.n ? 'fg' : 'fa') + (rad >= 8 ? K.t(x, y + 4, r.c, 's') : '');
      }
      if (t > 0) s += K.t(107, 152, `${r.n} ${r.n === 1 ? 'célula' : 'células'} · ${r.c} cromosomas cada una`, 's tm');
      mem.rastros.forEach((q, j) => { const a = fab(q.v, p); s += K.t(326, 26 + j * 13, `${a.m} mitosis${a.e ? ' + meiosis' : ''}: ${a.n} de ${a.c}`, 's tm rastro', 'end'); });
      s += K.t(12, 186, 'mitosis', 's tm', 'start') + riel(K, 100, 40, 182, 5) + [0, 1, 2, 3, 4].map(i => K.t(100 + i * 40, 168, i, 's tm')).join('')
        + K.t(12, 218, 'meiosis', 's tm', 'start') + riel(K, 100, 40, 214, 2) + K.t(166, 218, r0.e ? 'sí, al final' : 'no', 's ta', 'start');
      return s;
    },
  });

  // Barajar: de cada par, el gameto se lleva UN cromosoma. El polen del otro progenitor solo trae recesivos.
  const BX = i => 56 + i * 70;
  const hija = (v, p) => p.rasgos.map((q, i) => (ri(v[KEYS[i]], 0, 1) === 0 ? q.dom : q.rec));
  XG.ensayo('herencia-baraja-gameto', {
    guia: [['drag', 'En cada par, lleva la ficha al cromosoma que se irá en el gameto y toca ▶: nace la hija.', AHI]],
    pie: 'Escoge un cromosoma de cada par y lanza la fecundación.', alto: () => 236, ms: 2000,
    lanza: () => [292, 150],
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => [0, 1, 2].map(i => stop(KEYS[i], BX(i) - 15, 30, 100, 2)),
    logra: (v, p) => p.meta.every((m, i) => ri(v[KEYS[i]], 0, 1) === m),
    resultado: (v, p) => { const h = hija(v, p); return `La hija salió ${h[0]}, de flor ${h[1]} y semilla ${h[2]}.`; },
    sol: p => Object.fromEntries(p.meta.map((m, i) => [KEYS[i], m])), texto: p => `el gameto ${p.rasgos.map((q, i) => (p.meta[i] ? q.r : q.D)).join(' ')}`,
    aviso: () => 'El polen solo trae alelos recesivos: la hija muestra lo dominante únicamente en los pares donde tu gameto lleva la mayúscula.',
    bien: () => 'El gameto lleva un cromosoma de cada par. Con 3 pares hay 2 × 2 × 2 = 8 gametos distintos, y solo uno daba esa hija.',
    lee: (v, p) => `gameto ${p.rasgos.map((q, i) => (ri(v[KEYS[i]], 0, 1) ? q.r : q.D)).join(' ')} + polen ${p.rasgos.map(q => q.r).join(' ')}`,
    dib(v, K, p, t, mem) {
      const g = [0, 1, 2].map(i => ri(v[KEYS[i]], 0, 1)), h = hija(v, p);
      let s = '';
      p.rasgos.forEach((q, i) => {
        const cx = BX(i);
        s += K.t(cx, 20, q.nom, 's tm') + K.r(cx - 22, 30, 14, 46, g[i] ? 'fc' : 'fA', 6) + K.t(cx - 15, 58, q.D, g[i] ? 's' : 's tc') + K.r(cx + 8, 30, 14, 46, g[i] ? 'fA' : 'fc', 6) + K.t(cx + 15, 58, q.r, g[i] ? 's tc' : 's') + riel(K, cx - 15, 30, 100, 2);
      });
      s += K.r(252, 26, 76, 58, 'fz', 8) + K.t(290, 46, 'polen', 's tm') + K.t(290, 70, p.rasgos.map(q => q.r).join(' '), 'b') + K.r(14, 126, 230, 102, 'fz', 10);
      mem.rastros.forEach((q, j) => { s += K.t(326, 196 + j * 13, p.rasgos.map((x, i) => (ri(q.v[KEYS[i]], 0, 1) ? x.r : x.D)).join(' '), 's tm rastro', 'end'); });
      if (t <= 0) return s + K.t(129, 182, 'aquí crecerá la hija', 's tm');
      const alta = h[0] === p.rasgos[0].dom;
      return s + K.f(t, bio(60, alta ? 152 : 184, 1.1, 'flor', { v: h[1], tallo: alta ? 44 : 14 }) + p.rasgos.map((q, i) => K.t(112, 158 + i * 22, `${q.nom}: ${h[i]}`, 's', 'start')).join(''));
    },
  });

  // Dos parcelas de fresa y un hongo: las de estolón son copias de una mata sensible; de las de semilla cae una de cada cuatro.
  const PH = [30, 190];
  XG.tacto('herencia-parcela-hongo', {
    guia: [['drag', 'Desliza la ficha de cada parcela hasta dejar las matas que seguirán vivas cuando pase el hongo.', AHI]],
    pie: 'Desliza la ficha de cada parcela.', alto: () => 232, vive: true,
    ini: p => ({ a: p.n, b: p.n }),
    asas: p => [stop('a', 24, 132 / p.n, 208, p.n + 1), stop('b', 184, 132 / p.n, 208, p.n + 1)],
    ok: (v, p) => v.a === 0 && v.b === p.n - p.n / p.cae,
    sol: p => ({ a: 0, b: p.n - p.n / p.cae }), texto: p => `ninguna en A y ${p.n - p.n / p.cae} en B`,
    dib(v, K, p, f, mem) {
      const n = [ri(v.a, 0, p.n), ri(v.b, 0, p.n)], real = [0, p.n - p.n / p.cae];
      let s = K.t(90, 22, 'A · de estolón', 's tm') + K.t(250, 22, 'B · de semilla', 's tm');
      [0, 1].forEach(j => {
        s += K.r(PH[j] - 22, 30, 158, 128, f >= 1 ? (n[j] === real[j] ? 'bien' : 'mal') : 'fz', 8);
        for (let i = 0; i < p.n; i++) {
          const x = PH[j] + (i % 4) * 40 + (f > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.6 + i) * 0.8), y = 56 + Math.floor(i / 4) * 40, cae = j === 0 || p.caen.includes(i);
          s += `<g opacity="${i < n[j] ? 1 : 0.22}">${bio(x, y, 0.7, 'mata')}</g>` + (cae ? K.f(f, K.c(x, y, 13, 'fv')) : '');
        }
        s += K.t(PH[j] + 60, 180, `vivas: ${n[j]}`, 's ta') + K.l(PH[j] - 6, 208, PH[j] + 126, 208, 'lm gr') + K.f(f, K.t(PH[j] + 60, 150, `el hongo deja ${real[j]}`, 's'));
      });
      return s;
    },
    aviso: (v, p) => (ri(v.a, 0, p.n) > 0 ? 'Las matas de estolón son copias de su madre: lo que el hongo le hace a una se lo hace a todas.' : `En la parcela de semilla cae una de cada ${p.cae}: reparte las ${p.n} matas en grupos de ${p.cae}.`),
    bien: (v, p) => `Las ${p.n} de estolón son iguales a la madre sensible: caen todas. De las de semilla caen ${p.n / p.cae} y quedan ${p.n - p.n / p.cae}: la variedad las protege.`,
    lee: (v, p) => `$${p.n} - ${p.n} \\div ${p.cae} = ${p.n - p.n / p.cae}$`,
  });

  // La prueba justa: el grupo de comparación debe ser igual al de prueba en todo, menos en la malla.
  const MJ = [['malla', 148, 0, 1, 1, 60], ['sol', 172, 0, 1, 1, 60], ['riego', 196, 1, 3, 1, 40], ['flores', 220, 10, 40, 10, 4]];
  const mj = v => ({ malla: ri(v.malla, 0, 1), sol: ri(v.sol, 0, 1), riego: ri(v.riego, 1, 3), flores: ri(v.flores / 10, 1, 4) * 10 });
  const cantero = (K, x0, g, titulo) => {
    let s = K.r(x0, 10, 155, 112, 'fz', 8) + bio(x0 + 24, 30, 0.7, g.sol ? 'sol' : 'nube');
    for (let i = 0; i < g.riego; i++) s += bio(x0 + 62 + i * 16, 28, 0.5, 'gota');
    for (let i = 0; i < g.flores / 10; i++) s += bio(x0 + 40 + i * 26, 74, 0.55, 'flor', { v: 'blanca', tallo: 16 });
    s += g.malla ? K.pl([[x0 + 22, 100], [x0 + 22, 62], [x0 + 44, 50], [x0 + 124, 50], [x0 + 146, 62], [x0 + 146, 100]], 'lm d') : bio(x0 + 136, 42, 0.5, 'abeja');
    return s + K.t(x0 + 77, 116, titulo, 's tm');
  };
  XG.tacto('herencia-malla-justa', {
    guia: [['drag', 'Desliza las cuatro fichas para armar el grupo de comparación: malla, luz, riegos y flores.', AHI]],
    pie: 'Desliza las cuatro fichas del grupo de comparación.', alto: () => 240,
    ini: () => ({ malla: 1, sol: 0, riego: 1, flores: 10 }),
    asas: () => MJ.map(([k, y, mn, mx, ps, dx]) => ({ k, min: mn, max: mx, paso: ps, teclaH: true, cara: XG.asa.h, en: v => [150 + (v[k] - mn) * dx, y], de: x => mn + (x - 150) / dx })),
    ok: (v, p) => v.malla === 0 && v.sol === p.g.sol && v.riego === p.g.riego && v.flores === p.g.flores,
    sol: p => ({ malla: 0, sol: p.g.sol, riego: p.g.riego, flores: p.g.flores }), texto: p => `sin malla, ${p.g.sol ? 'al sol' : 'a la sombra'}, ${p.g.riego} riegos y ${p.g.flores} flores`,
    dib(v, K, p, f) {
      const g = mj(v), bien = { malla: g.malla === 0, sol: g.sol === p.g.sol, riego: g.riego === p.g.riego, flores: g.flores === p.g.flores };
      const dice = { malla: `malla: ${g.malla ? 'con' : 'sin'}`, sol: `luz: ${g.sol ? 'sol' : 'sombra'}`, riego: `riegos al día: ${g.riego}`, flores: `flores: ${g.flores}` };
      let s = cantero(K, 10, p.g, `prueba: ${p.g.flores} flores`) + cantero(K, 175, g, `comparación: ${g.flores} flores`);
      MJ.forEach(([k, y, mn, mx, ps, dx]) => { s += K.t(12, y + 4, dice[k], 's tm', 'start') + riel(K, 150, dx * ps, y, (mx - mn) / ps + 1) + K.f(f, K.c(312, y, 7, bien[k] ? 'fo' : 'ff')); });
      return s;
    },
    aviso: v => (ri(v.malla, 0, 1) ? 'Si los dos grupos llevan malla, no hay con qué comparar: lo que se quiere probar es lo único que debe cambiar.'
      : 'Algo más que la malla quedó distinto: así no se sabría si la diferencia en las fresas viene de los insectos o de eso otro.'),
    bien: () => 'Los dos grupos reciben la misma luz, la misma agua y tienen las mismas flores: si salen fresas distintas, solo puede ser por la malla.',
    lee: () => 'Se cambia una sola cosa (la malla); lo demás se deja igual.',
  });

  // Crecer al mismo ritmo: las levaduras de B deben ganar la misma parte de lo que había, no las mismas células.
  const MR = { y0: 196 };
  const levas = (K, x, n) => { let s = ''; for (let i = 0; i < n; i++) s += K.c(x + 8 + (i % 2) * 14, MR.y0 - 5 - Math.floor(i / 2) * 10, 4, 'fo'); return s; };
  XG.tacto('herencia-mismo-ritmo', {
    guia: [['drag', 'Sube la punta de la última barra: son las levaduras que tendrá la colonia B al final.', AHI]],
    pie: 'Sube la punta de la barra de B.', alto: () => 220,
    ini: p => ({ b: p.b0 }),
    asas: p => [{ k: 'b', min: p.b0, max: p.max, paso: 5, cara: XG.asa.v, en: v => [265, MR.y0 - v.b * 0.5], de: (x, y) => (MR.y0 - y) / 0.5 }],
    ok: (v, p) => v.b === p.b0 * p.a1 / p.a0,
    sol: p => ({ b: p.b0 * p.a1 / p.a0 }), texto: p => `${p.b0 * p.a1 / p.a0} levaduras`,
    vivo: (v, p) => `$\\text{B: } ${p.b0} \\to ${Math.round(v.b)}$`,
    dib(v, K, p, f) {
      const b = Math.round(v.b), pa = r1((p.a1 - p.a0) / p.a0 * 100), pb = r1((b - p.b0) / p.b0 * 100);
      let s = K.t(71, 24, 'colonia A', 's') + K.t(205, 24, 'colonia B', 's') + K.l(20, MR.y0, 320, MR.y0, 'lm');
      [[36, p.a0, 'antes'], [76, p.a1, 'después'], [200, p.b0, 'antes'], [250, b, 'después']].forEach(([x, n, et]) => {
        s += K.r(x, MR.y0 - n * 0.5, 30, n * 0.5, 'fc', 2) + levas(K, x, Math.round(n / 10)) + K.t(x + 15, MR.y0 - n * 0.5 - 18, n, 's ta') + K.t(x + 15, MR.y0 + 15, et, 's tm');
      });
      return s + K.f(f, K.t(71, 122, `creció ${pa} %`, 's tg') + K.t(148, 80, `creció ${pb} %`, pb === pa ? 's to' : 's tf'));
    },
    aviso: (v, p) => (Math.round(v.b) - p.b0 === p.a1 - p.a0 ? 'Le sumaste a B las mismas células que ganó A. Crecer al mismo ritmo es ganar la misma parte de lo que había, y B tenía muchas más.'
      : `A ganó ${p.a1 - p.a0} sobre las ${p.a0} que tenía: halla qué parte es y dale a B esa misma parte de sus ${p.b0}.`),
    bien: (v, p) => `A ganó ${p.a1 - p.a0} de ${p.a0}: creció ${r1((p.a1 - p.a0) / p.a0 * 100)} %. Esa misma parte de ${p.b0} son ${p.b0 * (p.a1 - p.a0) / p.a0} células más.`,
    lee: (v, p) => `$\\dfrac{${p.a1 - p.a0}}{${p.a0}} = \\dfrac{${Math.round(v.b) - p.b0}}{${p.b0}}$`,
  });

  // En movimiento · El reloj de las bacterias: cada tanto se parten en dos. Se lleva el reloj y, al soltar, la caja se llena.
  const divs = t => Math.round(Math.log2(t.hasta / t.n0));
  XG.suelta('herencia-reloj-bacterias', {
    guia: [['drag', 'Lleva el reloj hasta el momento que se pide y suéltalo: las bacterias se parten de verdad.', AHI]],
    alto: 214, ms: 2200, pie: 'Lleva el reloj y suéltalo.',
    asa: t => ({ min: 0, max: 8 * t.cada, paso: t.cada, ini: 0, cara: XG.asa.h, en: x => [30 + 280 * x / (8 * t.cada), 178], de: px => (px - 30) / 280 * 8 * t.cada }),
    meta: t => t.cada * divs(t),
    dib(t, x, K, p, f) {
      const n = f > 0 ? t.n0 * 2 ** Math.floor(x * f / t.cada + 1e-9) : t.n0, X = 30 + 280 * x / (8 * t.cada), ok = x === t.cada * divs(t);
      let s = K.c(170, 82, 66, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc') + K.c(170, 82, 59, 'fz');
      for (let i = 0; i < Math.min(n, 120); i++) { const r = 55 * Math.sqrt((i + 0.5) / 120), a = i * 2.39996; s += K.r(170 + r * Math.cos(a) - 3, 82 + r * Math.sin(a) - 1.5, 6, 3, 'fo', 1.5); }
      s += K.l(30, 178, 310, 178, 'lm');
      for (let i = 0; i <= 8; i++) s += K.l(30 + i * 35, 174, 30 + i * 35, 182, 'lm') + (i % 2 ? '' : K.t(30 + i * 35, 204, i * t.cada, 's tm'));
      s += K.t(326, 204, 'min', 's tm', 'end') + K.t(Math.max(50, Math.min(290, X)), 162, `${x} min`, 's ta');
      return s + (f > 0 ? K.r(14, 12, 96, 24, 'fc', 4) + K.t(62, 29, `${n} bacterias`, 's') : '');
    },
    falla: (t, x) => `A los ${x} minutos van ${Math.floor(x / t.cada)} divisiones: hay ${t.n0 * 2 ** Math.floor(x / t.cada)} bacterias, no ${t.hasta}. Cada división las duplica.`,
    cuenta: t => `$${t.n0} \\cdot 2^{${divs(t)}} = ${t.hasta}$: ${divs(t)} divisiones de ${t.cada} min`,
  });

  // ══ icf-cn-herencia-3 · Selección natural ══

  // Caracoles claros y oscuros en dos playas: la garza se come la mitad de los que resaltan y cada sobreviviente deja dos crías.
  const pob = (p, f, k) => ({ o: f ? p.osc * 2 ** k : p.osc, c: f ? p.cla : p.cla * 2 ** k });
  const cp = (v, p) => { const f = ri(v.f, 0, 1), g = ri(v.g, 0, 5); return { f, g, ...pob(p, f, g) }; };
  XG.ensayo('herencia-caracoles-playa', {
    guia: [['drag', 'Escoge la playa y cuántas generaciones pasan; toca ▶ y mira cómo cambia la población.', AHI]],
    pie: 'Escoge la playa y las generaciones, y lanza.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 194],
    ini: () => ({ f: 0, g: 0 }),
    asas: () => [stop('f', 130, 50, 176, 2), stop('g', 130, 26, 210, 6)],
    logra: (v, p) => { const r = cp(v, p); return r.o === r.c; },
    resultado: (v, p) => { const r = cp(v, p); return `Tras ${r.g} generaciones hay ${r.o} oscuros y ${r.c} claros: los oscuros son el ${Math.round(100 * r.o / (r.o + r.c))} %.`; },
    sol: p => ({ f: 1, g: Math.round(Math.log2(p.cla / p.osc)) }), texto: p => `roca oscura y ${Math.round(Math.log2(p.cla / p.osc))} generaciones`,
    aviso: () => 'La garza ve mejor al caracol que resalta sobre el fondo: ese grupo se queda igual mientras el otro se duplica en cada generación.',
    bien: (v, p) => `Sobre roca oscura la garza se come a los claros, que no pasan de ${p.cla}; los oscuros se duplican: ${p.osc}, ${p.osc * 2}, ${p.osc * 4}. Ninguno cambió de color: cambió la proporción.`,
    lee: (v, p) => { const r = cp(v, p); return `$\\dfrac{${r.o}}{${r.o} + ${r.c}} = ${Math.round(100 * r.o / (r.o + r.c))}\\%$ de oscuros`; },
    dib(v, K, p, t, mem) {
      const f = ri(v.f, 0, 1), g = ri(v.g, 0, 5), k = t > 0 ? (t >= 1 ? g : Math.floor(t * g + 1e-6)) : 0, q = pob(p, f, k), fr = q.o / (q.o + q.c), no = Math.round(10 * fr);
      let s = K.r(10, 14, 246, 118, f ? 'fz' : 'fg', 10);
      for (let i = 0; i < 10; i++) s += bio(38 + (i % 5) * 46, i < 5 ? 48 : 98, 0.8, 'caracol', toca(i, no, 10) ? 'morado' : 'dorado');
      s += bio(296, 58 + (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5), 1.3, 'garza') + K.r(10, 138, 246, 10, 'fc', 3) + K.r(10, 138, 246 * fr, 10, 'fk', 3) + K.t(133, 162, t > 0 ? `generación ${k}: oscuros (barra llena) y claros` : `al comienzo: ${p.osc} oscuros y ${p.cla} claros`, 's tm');
      mem.rastros.forEach((r, j) => { const a = cp(r.v, p); s += K.t(326, 110 + j * 13, `${a.f ? 'roca' : 'arena'}, ${a.g}: ${Math.round(100 * a.o / (a.o + a.c))} %`, 's tm rastro', 'end'); });
      return s + K.t(12, 180, f ? 'roca oscura' : 'arena clara', 's tm', 'start') + riel(K, 130, 50, 176, 2) + K.t(12, 214, `generaciones: ${g}`, 's tm', 'start') + riel(K, 130, 26, 210, 6);
    },
  });

  // El antibiótico: mata rápido a las sensibles y despacio a las resistentes. Si se para antes, quedan las resistentes.
  const vivas = (p, d) => ({ s: Math.max(0, p.sens - p.ms * d), r: Math.max(0, p.res - p.mr * d) });
  const primer = p => Math.max(Math.ceil(p.sens / p.ms), Math.ceil(p.res / p.mr));
  XG.ensayo('herencia-antibiotico-dias', {
    guia: [['drag', 'Lleva la ficha al día en que se deja el antibiótico y toca ▶: los días pasan de verdad.', AHI]],
    pie: 'Escoge el día en que se para el antibiótico y lanza.', alto: () => 226, ms: 2800, vive: true,
    lanza: () => [306, 196],
    ini: () => ({ d: 1 }),
    asas: () => [{ k: 'd', min: 1, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + 24 * (v.d - 1), 196], de: x => 1 + (x - 40) / 24 }],
    logra: (v, p) => ri(v.d, 1, 10) === primer(p),
    resultado(v, p) {
      const d = ri(v.d, 1, 10), q = vivas(p, d);
      return q.s > 0 ? `El día ${d} quedaban ${q.s} sensibles y ${q.r} resistentes vivas: la infección sigue.`
        : q.r > 0 ? `El día ${d} quedaban ${q.r} resistentes vivas: se multiplican y la infección vuelve, ahora resistente.`
          : d === primer(p) ? `El día ${d} muere la última resistente: no queda ninguna bacteria.` : `No quedó ninguna, pero la última había muerto antes del día ${d}: no era el primero.`;
    },
    sol: p => ({ d: primer(p) }), texto: p => `el día ${primer(p)}`,
    aviso: () => 'Que se quite la fiebre no dice que murieron todas: las últimas en caer son las resistentes. Cuenta cuántos días tardan ellas.',
    bien: (v, p) => `Las ${p.sens} sensibles caen en ${Math.ceil(p.sens / p.ms)} días, pero las ${p.res} resistentes mueren de a ${p.mr}: hacen falta ${Math.ceil(p.res / p.mr)} días. El antibiótico no las crea: ya estaban.`,
    lee: (v, p) => `$${p.res} \\div ${p.mr} = ${Math.ceil(p.res / p.mr)}$ días para las resistentes`,
    dib(v, K, p, t, mem) {
      const d = ri(v.d, 1, 10), dia = t > 0 ? (t >= 1 ? d : Math.floor(t * d + 1e-6)) : 0, q = vivas(p, dia), ns = Math.ceil(q.s / 5), vuelve = t >= 1 && q.s === 0 && q.r > 0;
      let s = K.c(104, 88, 76, 'fz');
      for (let i = 0; i < 23; i++) {
        const r = 64 * Math.sqrt((i + 0.5) / 23), a = i * 2.39996, w = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3 + i) * 1.2, x = 104 + r * Math.cos(a) + w, y = 88 + r * Math.sin(a), res = i % 3 === 1 && i < 21;   // 7 resistentes repartidas
        const k = res ? (i - 1) / 3 : i - Math.min(7, Math.floor((i + 1) / 3));
        if (res ? k < q.r : k < ns) s += K.r(x - 6, y - 3, 12, 6, res ? 'fF' : 'fa', 3);
        else if (vuelve) s += `<g opacity="0.45">${K.r(x - 6, y - 3, 12, 6, 'fF', 3)}</g>`;
      }
      s += K.r(196, 14, 134, 100, 'fc', 8) + K.t(263, 38, `día ${dia}`, 'b') + K.t(263, 62, `${q.s} sensibles`, 's') + K.t(263, 80, `${q.r} resistentes`, 's tf') + K.t(263, 102, dia >= p.fiebre ? 'ya sin fiebre' : 'con fiebre', 's tm')
        + K.l(40, 196, 256, 196, 'lm gr');
      for (let i = 1; i <= 10; i++) s += K.l(40 + 24 * (i - 1), 192, 40 + 24 * (i - 1), 200, 'lm') + K.t(40 + 24 * (i - 1), 178, i, 's tm');
      mem.rastros.forEach(r => { s += K.c(40 + 24 * (ri(r.v.d, 1, 10) - 1), 196, 4, 'fM rastro'); });
      return s + K.t(148, 221, 'último día de antibiótico', 's tm');
    },
  });

  // Selección artificial: se escogen dos matas para cruzar. El tamaño que dio el abono no pasa a las semillas.
  const TX = i => 40 + i * 52;
  const par = v => [ri(v.a, 0, 5), ri(v.b, 0, 5)];
  const mejores = p => p.gen.map((g, i) => [g, i]).sort((x, y) => y[0] - x[0]).slice(0, 2).map(x => x[1]).sort((x, y) => x - y);
  XG.tacto('herencia-seleccion-tomates', {
    guia: [['drag', 'Lleva cada ficha debajo de una de las dos matas que quieres cruzar.', AHI]],
    pie: 'Lleva las dos fichas a las matas que se cruzan.', alto: () => 236,
    ini: () => ({ a: 0, b: 1 }),
    asas: () => [stop('a', 40, 52, 138, 6), stop('b', 40, 52, 174, 6)],
    ok: (v, p) => { const m = mejores(p), q = [v.a, v.b].sort((x, y) => x - y); return q[0] === m[0] && q[1] === m[1]; },
    sol: p => { const m = mejores(p); return { a: m[0], b: m[1] }; }, texto: p => mejores(p).map(i => `la de ${p.pesos[i]} g`).join(' con '),
    dib(v, K, p, f) {
      const q = par(v), m = mejores(p), bien = q[0] !== q[1] && q.every(i => m.includes(i)), hijas = Math.round((p.gen[q[0]] + p.gen[q[1]]) / 2);
      let s = '';
      p.pesos.forEach((w, i) => {
        s += (q.includes(i) ? K.r(TX(i) - 24, 30, 48, 82, 'fa', 6) : '') + (i === p.abono ? K.r(TX(i) - 24, 8, 48, 18, 'fg', 4) + K.t(TX(i), 21, 'abono ×2', 's') : '')
          + bio(TX(i), 62, 0.8, 'mata') + bio(TX(i) + 3, 60, w / 130 * 0.7, 'tomate', 'rojo') + K.t(TX(i), 104, `${w} g`, 's');
      });
      s += riel(K, 40, 52, 138, 6) + riel(K, 40, 52, 174, 6);
      return s + K.f(f, K.r(40, 196, 260, 32, bien ? 'bien' : 'mal', 6) + K.t(170, 217, q[0] === q[1] ? 'una sola mata no es una pareja' : `las hijas darán tomates de unos ${hijas} g`, 's'));
    },
    aviso: (v, p) => { const q = par(v); return q[0] === q[1] ? 'Para cruzar hacen falta dos matas distintas: separa las fichas.' : q.includes(p.abono) ? 'El tamaño que dio el abono no va en las semillas: las hijas de esa mata no heredan el abono que recibió su madre.' : 'Hay matas que dan tomates más grandes sin ayuda: esa diferencia sí va en los genes y pasa a las hijas.'; },
    bien: p0 => 'Solo se hereda la variación que va en los genes. Sin contar el abono, esas dos matas son las de tomates más grandes: sus hijas saldrán así.',
    lee: (v, p) => { const q = par(v); return `$\\dfrac{${p.gen[q[0]]} + ${p.gen[q[1]]}}{2} = ${(p.gen[q[0]] + p.gen[q[1]]) / 2}$ g, lo que va en los genes`; },
  });

  // La barranca: cuatro capas de roca y cuatro conchas fósiles. Lo de abajo es más antiguo; la de hoy tiene cinco vueltas.
  const FO = [['a', 230, 1], ['b', 110, 2], ['c', 290, 3], ['d', 170, 4]];
  const concha = (x, y, n) => { let s = XPK.c(x, y, 14, 'fc'); for (let i = 0; i < n; i++) s += `<circle class="xl la" cx="${XPK.n(x)}" cy="${XPK.n(y)}" r="${XPK.n(12.5 - i * 2.6)}"/>`; return s + XPK.l(x + 12, y + 2, x + 17, y + 7, 'la'); };
  XG.tacto('herencia-capas-fosiles', {
    guia: [['drag', 'Sube o baja cada concha fósil hasta la capa de roca donde debió quedar enterrada.', AHI]],
    pie: 'Sube o baja cada concha hasta su capa.', alto: () => 236,
    ini: () => ({ a: 3, b: 1, c: 4, d: 2 }),
    asas: () => FO.map(([k, x, n]) => ({ k, min: 1, max: 4, paso: 1, r: 15, cara: (px, py) => concha(x, py, n), en: v => [x, 230 - 40 * v[k]], de: (px, py) => (230 - py) / 40 })),
    ok: v => FO.every(([k, , n]) => v[k] === n),
    sol: () => Object.fromEntries(FO.map(([k, , n]) => [k, n])), texto: () => 'de abajo hacia arriba: 1, 2, 3 y 4 vueltas',
    dib(v, K, p, f) {
      let s = K.r(10, 16, 320, 34, 'fo', 0) + concha(34, 33, 5) + K.t(56, 38, 'hoy: 5 vueltas', 's', 'start');
      for (let l = 1; l <= 4; l++) s += K.r(10, 210 - 40 * l, 320, 40, l % 2 ? 'fz' : 'fc', 0) + K.t(16, 234 - 40 * l, `capa ${l}`, 's tm', 'start');
      FO.forEach(([k, x, n]) => { const y = 230 - 40 * Math.max(1, Math.min(4, v[k])); s += K.f(f, K.c(x, y, 19, ri(v[k], 1, 4) === n ? 'bien' : 'mal')) + concha(x, y, n); });
      return s + K.f(f, K.t(326, 226, 'abajo: lo más antiguo', 's tm', 'end'));
    },
    aviso: () => 'En una barranca, lo que está más abajo se depositó primero. La concha más distinta de la de hoy es la que lleva más tiempo enterrada.',
    bien: () => 'Abajo queda lo más antiguo: la concha de 1 vuelta. Hacia arriba aparecen las formas intermedias, de 2, 3 y 4 vueltas, hasta la de hoy.',
    lee: () => 'De abajo hacia arriba: 1, 2, 3 y 4 vueltas; en la superficie, 5.',
  });

  // ADN: cuatro secuencias. Menos letras distintas frente a la especie 1 = rama que se separó hace menos tiempo.
  const difs = p => p.seqs.slice(1).map(q => [...q].filter((c, i) => c !== p.seqs[0][i]).length);
  const rangos = p => { const d = difs(p); return d.map(x => 1 + d.filter(y => y < x).length); };
  const AD = [126, 152, 178];
  XG.tacto('herencia-adn-parentesco', {
    guia: [['drag', 'Desliza la ficha de cada especie hasta el momento en que su rama se separó de la especie 1.', AHI]],
    pie: 'Desliza la ficha de cada especie.', alto: () => 236,
    ini: () => ({ b: 1, c: 2, d: 1 }),
    asas: () => [0, 1, 2].map(i => ({ k: KEYS[i + 1], min: 1, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [320 - 80 * v[KEYS[i + 1]], AD[i]], de: x => (320 - x) / 80 })),
    ok: (v, p) => rangos(p).every((r, i) => v[KEYS[i + 1]] === r),
    sol: p => Object.fromEntries(rangos(p).map((r, i) => [KEYS[i + 1], r])),
    texto: p => { const d = difs(p); return d.map((x, i) => `la especie ${i + 2} difiere en ${x} letras`).join('; '); },
    dib(v, K, p, f) {
      const d = difs(p), rg = rangos(p);
      let s = '';
      p.seqs.forEach((q, r) => {
        s += K.t(12, 30 + r * 20, `especie ${r + 1}`, 's tm', 'start');
        [...q].forEach((c, i) => { s += K.t(112 + i * 16, 30 + r * 20, c, f >= 0.5 && r && c !== p.seqs[0][i] ? 's tf' : 's'); });
        if (r) s += K.f(f, K.t(326, 30 + r * 20, d[r - 1], 's tg', 'end'));
      });
      s += K.l(60, 212, 286, 212, 'la gr') + K.t(326, 216, 'esp. 1', 's', 'end') + K.t(80, 232, 'hace mucho', 's tm') + K.t(240, 232, 'hace poco', 's tm');
      [0, 1, 2].forEach(i => {
        const x = 320 - 80 * Math.max(1, Math.min(3, v[KEYS[i + 1]]));
        s += K.t(12, AD[i] + 4, `esp. ${i + 2}`, 's tm', 'start') + riel(K, 80, 80, AD[i], 3) + K.l(x, AD[i], x, 212, 'lm d') + K.c(x, 212, 3, 'fk') + K.f(f, K.c(56, AD[i], 6, ri(v[KEYS[i + 1]], 1, 3) === rg[i] ? 'fo' : 'ff'));
      });
      return s;
    },
    aviso: () => 'Cuenta letra por letra frente a la especie 1: mientras más letras cambiaron, más tiempo llevan separadas las dos ramas.',
    bien: p0 => 'Menos letras distintas, antepasado común más reciente: la que menos difiere se separó hace poco y la que más difiere, hace mucho.',
    lee: (v, p) => difs(p).map((x, i) => `esp. ${i + 2}: ${x} letras`).join(', '),
  });

  // El porcentaje se saca con los que quedan: se dejan vivos los verdes necesarios para que los pardos sean la parte pedida.
  XG.tacto('herencia-mitad-pardos', {
    guia: [['drag', 'Desliza la ficha para dejar vivos más o menos saltamontes verdes después de la quema.', AHI]],
    pie: 'Desliza la ficha de los verdes que quedan vivos.', alto: () => 236,
    ini: p => ({ n: p.max }),
    asas: p => [stop('n', 30, 288 / p.max, 200, p.max + 1)],
    ok: (v, p) => 100 * p.vivos === p.meta * (p.vivos + v.n),
    sol: p => ({ n: p.vivos * 100 / p.meta - p.vivos }), texto: p => `${p.vivos * 100 / p.meta - p.vivos} verdes`,
    dib(v, K, p, f) {
      const n = ri(v.n, 0, p.max), pct = r1(100 * p.vivos / (p.vivos + n));
      let s = K.t(12, 20, `antes: ${p.antes} saltamontes (cada dibujo son 4)`, 's tm', 'start');
      for (let i = 0; i < p.antes / 4; i++) s += bio(30 + i * 30, 40, 0.55, 'saltamontes', i < p.pardos / 4 ? 'pardo' : 'verde');
      s += K.l(10, 60, 330, 60, 'ls') + K.t(12, 78, 'vivos después de la quema', 's tm', 'start');
      for (let i = 0; i < p.vivos; i++) s += bio(30 + i * 26, 96, 0.5, 'saltamontes', 'pardo');
      for (let i = 0; i < n; i++) s += bio(24 + (i % 12) * 26, 124 + Math.floor(i / 12) * 22, 0.5, 'saltamontes', 'verde');
      s += K.t(170, 180, `verdes vivos: ${n}`, 's ta') + K.l(30, 200, 318, 200, 'lm gr');
      return s + K.f(f, K.r(60, 214, 220, 20, pct === p.meta ? 'bien' : 'mal', 5) + K.t(170, 229, `pardos: ${p.vivos} de ${p.vivos + n} = ${pct} %`, 's'));
    },
    aviso: (v, p) => { const n = ri(v.n, 0, p.max); return `El porcentaje se saca con los que quedan vivos, no con los ${p.antes} de antes: en tu potrero los pardos son ${p.vivos} de ${p.vivos + n}.`; },
    bien: (v, p) => `Para que ${p.vivos} pardos sean el ${p.meta} %, el total debe ser ${p.vivos * 100 / p.meta}. Ningún saltamontes cambió de color: murieron más verdes.`,
    lee: (v, p) => `$\\dfrac{${p.vivos}}{${p.vivos} + ${ri(v.n, 0, p.max)}} = ${r1(100 * p.vivos / (p.vivos + ri(v.n, 0, p.max)))}\\%$`,
  });

  // En movimiento · El censo de después: se lleva la barra al porcentaje del rasgo entre los que quedaron vivos.
  XG.suelta('herencia-censo-despues', {
    guia: [['drag', 'Arrastra la barra hasta el porcentaje que tiene el rasgo entre los que quedaron y suéltala.', AHI]],
    alto: 200, ms: 1500, pie: 'Arrastra la barra del porcentaje y suéltala.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.h, en: x => [30 + 2.8 * x, 150], de: px => (px - 30) / 2.8 }),
    meta: t => 100 * t.a / (t.a + t.b),
    dib(t, x, K, p, f) {
      const m = 100 * t.a / (t.a + t.b), ok = x === m;
      let s = f >= 1 ? K.r(22, 132, 296, 56, ok ? 'bien' : 'mal', 8) : '';
      for (let i = 0; i < t.a + t.b; i++) s += K.c(93 + (i % 12) * 14, 22 + Math.floor(i / 12) * 14, 5, i < t.a ? 'fF' : 'fa');
      s += K.c(40, 92, 5, 'fF') + K.t(50, 96, t.na, 's', 'start') + K.c(190, 92, 5, 'fa') + K.t(200, 96, t.nb, 's', 'start')
        + K.r(30, 138, 280, 24, 'fc', 6) + K.r(30, 138, 2.8 * x, 24, 'ff', 6) + K.t(Math.max(46, Math.min(294, 30 + 2.8 * x)), 126, `${x} %`, 's ta');
      return s + (f > 0 ? K.r(30, 170, 2.8 * m * f, 10, 'fF', 3) : '');
    },
    falla: (t, x) => `El ${x} % de los ${t.a + t.b} que quedan serían ${r1(x * (t.a + t.b) / 100)}, y con el rasgo hay ${t.a}. Compara con el total de ahora.`,
    cuenta: t => `$${t.a} \\div ${t.a + t.b} = ${100 * t.a / (t.a + t.b)}\\%$`,
  });

  return {};
})();
;
//#archivo js/games/cn-ondas.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-ondas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNOND = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const igual = (a, b) => Math.abs(a - b) < 1e-6;
  const TAU = Math.PI * 2, RAD = Math.PI / 180;
  // Una curva y = fy(x) entre x0 y x1, punto a punto.
  const curva = (K, x0, x1, fy, cls) => {
    const pts = [];
    for (let x = x0; x < x1; x += 3) pts.push([x, fy(x)]);
    pts.push([x1, fy(x1)]);
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Un riel horizontal con su rótulo y el valor que armó el estudiante.
  const riel = (K, y, a, b, rot, val) => K.l(a, y, b, y, 'lm gr') + K.t(a, y - 12, rot, 's tm', 'start') + K.t(b, y - 12, val, 's ta', 'end');
  const enRiel = (a, b, mn, mx, x) => a + (x - mn) / (mx - mn) * (b - a);
  const deRiel = (a, b, mn, mx, px) => mn + (px - a) / (b - a) * (mx - mn);

  // ══ icf-cn-ondas-1 · Frecuencia y longitud ══

  // La foto de la cuerda: dos reglas. La de arriba sale de un valle y debe abarcar una longitud de onda (hasta el valle
  // siguiente, no hasta la cresta); la vertical sale de una cresta y debe marcar la amplitud (hasta el centro, no hasta el valle).
  const MC = { x0: 20, u: 25, yc: 124, q: 20, yr: 40 };
  const mcX = m => MC.x0 + m * MC.u;
  const mcCresta = p => p.v0 + p.lam * 1.5;
  XG.tacto('ondas-mide-cuerda', {
    guia: [['drag', 'Estira la regla de arriba y baja la regla vertical hasta marcar lo que pide cada una.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de cada regla.', alto: () => 218,
    ini: p => ({ e: p.v0 + 0.5, b: 0.5 }),
    asas: p => [
      { k: 'e', min: p.v0 + 0.5, max: 12, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [mcX(v.e), MC.yr], de: x => (x - MC.x0) / MC.u },
      { k: 'b', min: 0.5, max: 2 * p.amp + 0.5, paso: 0.5, inv: true, cara: XG.asa.v, en: v => [mcX(mcCresta(p)), MC.yc - p.amp * MC.q + v.b * MC.q], de: (x, y) => (y - MC.yc + p.amp * MC.q) / MC.q },
    ],
    ok: (v, p) => v.e === p.v0 + p.lam && v.b === p.amp,
    sol: p => ({ e: p.v0 + p.lam, b: p.amp }),
    texto: p => `longitud de onda ${p.lam} m y amplitud ${p.amp} m`,
    dib(v, K, p, f) {
      const yA = MC.yc - p.amp * MC.q, xc = mcX(mcCresta(p));
      let s = '';
      for (let m = 0; m <= 12; m++) s += K.l(mcX(m), 58, mcX(m), 190, 'lr') + (m % 2 ? '' : K.t(mcX(m), 206, m, 's tm'));
      for (let q = -3; q <= 3; q++) s += K.l(mcX(0), MC.yc + q * MC.q, mcX(12), MC.yc + q * MC.q, q ? 'lr' : 'lm d');
      s += K.t(mcX(12) + 4, 206, 'm', 's tm', 'start');
      s += curva(K, mcX(0), mcX(12), x => MC.yc + p.amp * MC.q * Math.cos(TAU * ((x - MC.x0) / MC.u - p.v0) / p.lam), 'la gr');
      // La regla de arriba: del valle fijo al extremo que se arrastra.
      s += K.l(mcX(p.v0), MC.yr, mcX(p.v0), MC.yc + p.amp * MC.q, 'lg d') + K.l(mcX(v.e), MC.yr, mcX(v.e), MC.yc, 'lg d')
        + K.l(mcX(p.v0), MC.yr, mcX(v.e), MC.yr, 'lg gr') + K.t(mcX(p.v0), MC.yr - 22, 'una longitud de onda', 's tg', 'start');
      // La regla vertical: de la cresta fija hacia abajo.
      s += K.l(xc, yA, xc, yA + v.b * MC.q, 'lf gr') + K.l(xc - 7, yA, xc + 7, yA, 'lf') + K.t(xc + 12, yA - 6, f > 0.5 ? `amplitud: ${p.amp} m` : 'amplitud', 's tf', 'start');
      return s + K.f(f, K.t(mcX(p.v0 + p.lam / 2), MC.yr + 16, `de valle a valle: ${p.lam} m`, 's tg'));
    },
    aviso: (v, p) => (v.e !== p.v0 + p.lam
      ? (igual(v.e - p.v0, p.lam / 2) ? 'De un valle a la cresta que sigue hay solo media onda: la longitud va hasta el punto donde la forma se repite.'
        : 'La longitud de onda va de un punto al siguiente que está igual: aquí, del valle al valle que sigue.')
      : (v.b === 2 * p.amp ? 'De la cresta al valle hay dos veces la amplitud: la amplitud se mide desde el centro.' : 'La amplitud es lo que se aparta la cuerda del centro: de la línea de equilibrio a la cresta.')),
    bien: (v, p) => `Del valle al valle siguiente hay ${p.lam} m: esa es la longitud de onda. Del centro a la cresta hay ${p.amp} m: la amplitud.`,
    lee: (v, p) => `$\\lambda = ${p.lam}\\text{ m}$`,
  });

  // La lámpara que destella: el registro de un corcho muestra n vibraciones en t segundos. Se ajusta cada cuánto destella la
  // lámpara para que alumbre una vez por vibración, con el corcho arriba: el periodo sale de contar y repartir el tiempo.
  const DC = { x0: 34, w: 276, yc: 104, a: 26, yr: 196, ra: 40, rb: 250 };
  const dcT = p => p.t / p.n;
  const dcArriba = (p, s) => igual(s / dcT(p), Math.round(s / dcT(p)));
  const dcCuenta = (v, p) => { let tot = 0, bien = 0; for (let k = 0; k * v.T <= p.t + 1e-9; k++) { tot++; if (dcArriba(p, k * v.T)) bien++; } return [tot, bien]; };
  XG.ensayo('ondas-destello-corcho', {
    guia: [['drag', 'Ajusta cada cuánto destella la lámpara y toca ▶: los destellos caen sobre el registro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta el tiempo entre destellos y lanza.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [306, 196],
    ini: p => ({ T: p.max }),
    asas: p => [{ k: 'T', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(DC.ra, DC.rb, p.paso, p.max, v.T), DC.yr], de: x => deRiel(DC.ra, DC.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.T, dcT(p)),
    resultado(v, p) {
      const [tot, bien] = dcCuenta(v, p);
      return bien < tot ? `De ${tot} destellos, solo ${bien} alumbraron el corcho arriba.` : tot < p.n + 1 ? `Los ${tot} destellos lo alumbraron arriba, pero se saltó vibraciones.` : 'Un destello por cada vibración, siempre con el corcho arriba.';
    },
    sol: p => ({ T: dcT(p) }), texto: p => `un destello cada ${dcT(p)} s`,
    aviso: (v, p) => 'Cuenta las vibraciones completas del registro y reparte entre ellas los segundos: eso es lo que tarda una, su periodo.',
    bien: (v, p) => `Son ${p.n} vibraciones en ${p.t} s: ${r2(p.n / p.t)} cada segundo, así que cada una tarda ${dcT(p)} s. Ese es el periodo.`,
    lee: (v, p) => `$T = ${p.t} \\div ${p.n} = ${dcT(p)}\\text{ s}$`,
    dib(v, K, p, t, mem) {
      const X = s => DC.x0 + s / p.t * DC.w, alt = s => Math.cos(TAU * s / dcT(p)), ya = t > 0 ? p.t * t : 0;
      const bob = t > 0 ? alt(ya) : Math.cos((mem.reloj || 0) * 3);
      // El estanque con el corcho y la lámpara.
      let s = K.r(34, 34, 110, 26, 'ag', 4) + K.c(89, 34 - bob * 7, 7, 'fg') + K.r(196, 12, 34, 16, 'fz', 4) + K.t(213, 46, 'lámpara', 's tm');
      // El registro: altura del corcho contra el tiempo.
      s += K.r(DC.x0 - 6, DC.yc - 38, DC.w + 12, 92, 'fc', 6) + K.l(DC.x0, DC.yc, DC.x0 + DC.w, DC.yc, 'lm d');
      for (let q = 0; q <= p.t; q++) s += K.l(X(q), DC.yc + 34, X(q), DC.yc + 40, 'lm') + K.t(X(q), DC.yc + 52, q, 's tm');
      s += K.t(DC.x0 + DC.w, DC.yc - 44, 'segundos', 's tm', 'end') + curva(K, X(0), X(p.t), x => DC.yc - DC.a * alt((x - DC.x0) / DC.w * p.t), 'la gr');
      mem.rastros.forEach((r, j) => { for (let k = 0; k * r.v.T <= p.t + 1e-9; k++) s += K.c(X(k * r.v.T), DC.yc + 28 - j * 5, 2, 'fM rastro'); });
      if (t > 0) {
        let dest = false;
        for (let k = 0; k * v.T <= ya + 1e-9; k++) {
          const q = k * v.T, arr = dcArriba(p, q);
          s += K.l(X(q), DC.yc - 34, X(q), DC.yc + 30, arr ? 'lo' : 'lf') + K.c(X(q), DC.yc - DC.a * alt(q), 4, arr ? 'fo' : 'fF');
          if (ya - q < p.t * 0.04) dest = true;
        }
        s += K.l(X(ya), DC.yc - 36, X(ya), DC.yc + 32, 'lm');
        if (dest) s += K.c(213, 20, 15, 'fG') + K.l(205, 28, 110, 30, 'lg d');
      }
      return s + riel(K, DC.yr, DC.ra, DC.rb, 'un destello cada', `${r2(v.T)} s`);
    },
  });

  // La cresta que llega a la orilla: la regla deja leer la longitud de onda y el enunciado dice cuántas veces sube la boya.
  // Con eso sale la rapidez y, con la distancia, el tiempo: se programa la alarma y se lanza. La boya no viaja.
  const CO = { x0: 22, ys: 96, yr: 206, ra: 40, rb: 250 };
  const coV = p => p.lam * p.f, coT = p => p.d / coV(p);
  const coX = (p, m) => CO.x0 + m * 262 / p.d;
  XG.ensayo('ondas-cresta-orilla', {
    guia: [['drag', 'Programa la alarma con la palanca y toca ▶: las olas avanzan hasta que suene.', { tile: '●', slot: 'ahí' }]],
    pie: 'Programa la alarma y lanza las olas.', alto: () => 230, ms: 2800, vive: true,
    lanza: () => [306, 206],
    ini: p => ({ s: p.paso }),
    asas: p => [{ k: 's', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(CO.ra, CO.rb, p.paso, p.max, v.s), CO.yr], de: x => deRiel(CO.ra, CO.rb, p.paso, p.max, x) }],
    logra: (v, p) => igual(v.s, coT(p)),
    resultado: (v, p) => (v.s < coT(p) ? `Sonó la alarma y la cresta apenas iba por los ${r2(coV(p) * v.s)} m.` : igual(v.s, coT(p)) ? 'La alarma sonó justo cuando la cresta tocó la orilla.' : `La cresta había llegado ${r2(v.s - coT(p))} s antes de que sonara la alarma.`),
    sol: p => ({ s: coT(p) }), texto: p => `la alarma a los ${coT(p)} s`,
    aviso: (v, p) => 'Primero la rapidez: lo que mide cada onda por las que pasan en un segundo. Después reparte la distancia entre esa rapidez.',
    bien: (v, p) => `Cada onda mide ${p.lam} m y pasan ${p.f} por segundo: va a ${coV(p)} m/s. Los ${p.d} m los recorre en ${coT(p)} s.`,
    lee: (v, p) => `$v = ${p.lam} \\cdot ${p.f} = ${coV(p)}\\text{ m/s}$`,
    dib(v, K, p, t, mem) {
      const ya = t > 0 ? v.s * t : 0, av = coV(p) * ya, xo = coX(p, p.d), cresta = Math.min(av, p.d);
      const ola = m => CO.ys - 9 * Math.cos(TAU * (m - av) / p.lam);
      // El mar, la playa y la regla.
      let s = `<path class="xf ag" d="M${CO.x0} ${CO.ys + 60} ${Array.from({ length: 89 }, (_, i) => { const m = i / 88 * p.d; return `L${K.n(coX(p, m))} ${K.n(ola(m))}`; }).join(' ')} L${K.n(xo)} ${CO.ys + 60} Z"/>`
        + K.p([[xo, CO.ys - 10], [334, CO.ys - 22], [334, CO.ys + 60], [xo - 30, CO.ys + 60]], 'fg') + K.t(312, CO.ys - 28, 'orilla', 's tm');
      for (let m = 0; m <= p.d; m += 2) s += K.l(coX(p, m), CO.ys + 60, coX(p, m), CO.ys + (m % 4 ? 65 : 68), 'lm') + (m % 4 ? '' : K.t(coX(p, m), CO.ys + 81, m, 's tm'));
      s += K.t(coX(p, p.d) + 10, CO.ys + 81, 'm', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.c(coX(p, Math.min(coV(p) * r.v.s, p.d)), CO.ys - 22, 3, 'fM rastro'); });
      // La boya sube y baja en su sitio; la cresta marcada es la que viaja.
      const by = t > 0 ? ola(0) : CO.ys - 9 * Math.cos((mem.reloj || 0) * 2.2);
      s += K.l(coX(p, 0), by, coX(p, 0), by - 20, 'lf') + K.c(coX(p, 0), by, 6, 'fF') + K.t(coX(p, 0) + 10, 52, 'boya', 's tm', 'start');
      s += K.p([[coX(p, cresta) - 6, CO.ys - 24], [coX(p, cresta) + 6, CO.ys - 24], [coX(p, cresta), CO.ys - 13]], 'fG');
      // El reloj de la alarma.
      s += K.r(230, 12, 96, 26, t >= 1 ? (igual(v.s, coT(p)) ? 'bien' : 'mal') : 'fc', 6) + K.t(278, 30, t > 0 ? `${ya.toFixed(1)} s` : 'alarma lista', 's');
      return s + riel(K, CO.yr, CO.ra, CO.rb, 'la alarma suena a los', `${r2(v.s)} s`);
    },
  });

  // La pantalla del micrófono: el eje horizontal es el tiempo. Se arma el sonido de otro pito arrastrando su primera cresta:
  // más agudo (más vibraciones en el mismo tiempo: la onda se aprieta) y más suave (menos altura). Dos mandos que no dependen.
  const PP = { x0: 36, u: 28, yc: 104, q: 22 };
  const ppX = d => PP.x0 + d * PP.u;
  XG.tacto('ondas-pito-pantalla', {
    guia: [['drag', 'Arrastra la cresta marcada: hacia los lados cambia el tono; hacia arriba o abajo, el volumen.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la cresta de tu onda.', alto: () => 212, vive: true,
    ini: p => ({ T: p.T0, A: p.A0 }),
    asas: p => [{ k: ['T', 'A'], min: [1, 0.5], max: [8, 3], paso: 0.5, cara: XG.asa.xy, en: v => [ppX(v.T), PP.yc - v.A * PP.q], de: (x, y) => [(x - PP.x0) / PP.u, (PP.yc - y) / PP.q] }],
    ok: (v, p) => igual(v.T, p.T0 / p.kf) && igual(v.A, p.A0 * p.ka),
    sol: p => ({ T: p.T0 / p.kf, A: p.A0 * p.ka }),
    texto: p => `cada vibración en ${p.T0 / p.kf} divisiones y ${p.A0 * p.ka} de alto`,
    dib(v, K, p, f, mem) {
      const pul = ((mem.reloj || 0) * 0.8) % 1;
      let s = K.r(PP.x0 - 8, 26, 10 * PP.u + 16, 156, 'fc', 8);
      for (let d = 0; d <= 10; d++) s += K.l(ppX(d), 34, ppX(d), 174, 'lr');
      for (let q = -3; q <= 3; q++) s += K.l(ppX(0), PP.yc + q * PP.q, ppX(10), PP.yc + q * PP.q, q ? 'lr' : 'lm d');
      s += K.t(ppX(10), 198, 'tiempo →', 's tm', 'end') + K.t(ppX(0), 198, 'gris: el primer pito', 's tm', 'start');
      s += curva(K, ppX(0), ppX(10), x => PP.yc - p.A0 * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / p.T0), 'lm')
        + curva(K, ppX(0), ppX(10), x => PP.yc - v.A * PP.q * Math.cos(TAU * (x - PP.x0) / PP.u / v.T), 'la gr');
      // El pito que suena (vive).
      s += K.r(8, 6, 22, 12, 'fz', 3) + [0, 1].map(i => K.arc(30, 12, 6 + ((pul + i / 2) % 1) * 12, -40, 40, 'lg')).join('');
      return s + K.f(f, K.cota(ppX(0), 22, ppX(p.T0 / p.kf), 22, '', 'tg') + K.t(ppX(p.T0 / p.kf) + 8, 20, 'una vibración del pito agudo', 's tg', 'start'));
    },
    aviso: (v, p) => (!igual(v.T, p.T0 / p.kf)
      ? (v.T > p.T0 ? 'Estiraste la onda: cada vibración tarda más, hay menos por segundo y eso suena más grave.' : v.T === p.T0 ? 'El tono quedó igual: para que sea más agudo deben caber más vibraciones en el mismo tiempo.' : 'Más agudo sí, pero no el doble: deben caber dos vibraciones tuyas donde el primer pito hace una.')
      : (v.A > p.A0 ? 'Subiste las crestas: eso es más amplitud, un sonido más fuerte, no más suave.' : 'El tono ya está. Falta el volumen: es la altura de las crestas, y debe ser la mitad de la del primer pito.')),
    bien: (v, p) => `Caben ${p.kf} vibraciones donde antes cabía una: el doble de frecuencia, más agudo. Y crestas a la mitad de altura: más suave.`,
    lee: (v, p) => `$f_2 = ${p.kf}\\,f_1$`,
  });

  // Dos cuerdas amarradas: la onda pasa de la gruesa (lenta) a la delgada (rápida). La frecuencia no cambia, así que la
  // longitud de onda crece en la misma proporción que la rapidez. Se estira la regla de la delgada hasta su longitud de onda.
  const DQ = { x0: 16, u: 17, yc: 96, a: 20, j: 6 };
  const dqX = m => DQ.x0 + m * DQ.u;
  const dqL = p => p.lam1 * p.v2 / p.v1;
  XG.tacto('ondas-dos-cuerdas', {
    guia: [['drag', 'Estira la regla de la cuerda delgada hasta que mida una longitud de onda de ese lado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el extremo de la regla de la cuerda delgada.', alto: () => 208, vive: true,
    ini: () => ({ L: 1 }),
    asas: () => [{ k: 'L', min: 1, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [dqX(DQ.j + v.L), 150], de: x => (x - DQ.x0) / DQ.u - DQ.j }],
    ok: (v, p) => igual(v.L, dqL(p)),
    sol: p => ({ L: dqL(p) }), texto: p => `${dqL(p)} m de longitud de onda en la delgada`,
    dib(v, K, p, f, mem) {
      const fr = p.v1 / p.lam1, tau = (mem.reloj || 0) * 0.35;
      let s = '';
      for (let m = 0; m <= 18; m++) s += K.l(dqX(m), 168, dqX(m), m % 2 ? 172 : 175, 'lm') + (m % 2 ? '' : K.t(dqX(m), 189, m, 's tm'));
      s += K.t(dqX(18) + 2, 204, 'metros', 's tm', 'end') + K.l(dqX(DQ.j), 40, dqX(DQ.j), 164, 'lm d')
        + K.t(dqX(3), 30, `gruesa: ${p.v1} m/s`, 's tm') + K.t(dqX(12), 30, `delgada: ${p.v2} m/s`, 's tm');
      s += curva(K, dqX(0), dqX(DQ.j), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / p.lam1 - fr * tau)), 'la gr')
        + curva(K, dqX(DQ.j), dqX(18), x => DQ.yc - DQ.a * Math.cos(TAU * (((x - DQ.x0) / DQ.u - DQ.j) / v.L - fr * tau)), 'la')
        + K.c(dqX(DQ.j), DQ.yc - DQ.a * Math.cos(TAU * fr * tau), 4, 'fk');
      s += K.l(dqX(DQ.j), 150, dqX(DQ.j + v.L), 150, 'lg gr') + K.l(dqX(DQ.j), 143, dqX(DQ.j), 157, 'lg') + K.t(dqX(DQ.j) - 6, 154, 'una onda', 's tg', 'end');
      return s + K.f(f, K.t(dqX(3), 52, `${r2(fr)} por segundo`, 's tg') + K.t(dqX(12), 52, `${r2(p.v2 / v.L)} por segundo`, igual(v.L, dqL(p)) ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.L <= p.lam1 ? 'Con ondas tan cortas en la cuerda rápida pasarían por segundo más de las que entrega la gruesa: la frecuencia no puede cambiar en el nudo.'
      : 'Por el nudo pasan las mismas ondas por segundo a los dos lados. Si la delgada las lleva más rápido, cada una se estira en esa misma proporción.'),
    bien: (v, p) => `La frecuencia se queda en ${r2(p.v1 / p.lam1)} por segundo. La delgada va ${r2(p.v2 / p.v1)} veces más rápido: cada onda mide ${p.lam1} × ${r2(p.v2 / p.v1)} = ${dqL(p)} m.`,
    lee: (v, p) => `$\\lambda_2 = ${p.v2} \\div ${r2(p.v1 / p.lam1)} = ${dqL(p)}\\text{ m}$`,
  });

  // El trueno: se pone la nube donde cayó el rayo; al lanzar se ve el relámpago y el trueno viaja hasta la finca con el reloj
  // corriendo. Se logra cuando tarda justo lo que se contó. Aquí no hay ida y vuelta.
  const TN = { x0: 34, w: 276 };
  const tnX = (p, m) => TN.x0 + m / p.max * TN.w;
  XG.ensayo('ondas-trueno-nube', {
    guia: [['drag', 'Lleva la nube hasta donde cayó el rayo y toca ▶: el trueno viaja hasta la finca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la nube y lanza el rayo.', alto: () => 216, ms: 2600,
    lanza: () => [306, 192],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [tnX(p, v.d), 44], de: x => (x - TN.x0) / TN.w * p.max }],
    logra: (v, p) => igual(v.d, p.v * p.t),
    resultado: (v, p) => `Desde ahí el trueno tardó ${r2(v.d / p.v)} s en llegar a la finca.`,
    sol: p => ({ d: p.v * p.t }), texto: p => `el rayo cayó a ${p.v * p.t} m`,
    aviso: (v, p) => `El relámpago se ve casi al instante. El trueno recorre ${p.v} m en cada segundo de espera, y solo hace el viaje de ida.`,
    bien: (v, p) => `${p.v} m por cada segundo, durante ${p.t} s: $${p.v} \\cdot ${p.t} = ${p.v * p.t}$ m, o ${r2(p.v * p.t / 1000)} km.`,
    lee: (v, p) => `$${p.v} \\cdot ${r2(v.d / p.v)} = ${r2(v.d)}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const xn = tnX(p, v.d), ya = v.d / p.v * t, fr = tnX(p, v.d * (1 - t));
      let s = K.l(16, 150, 326, 150, 'lm') + K.p([[20, 150], [20, 132], [34, 120], [48, 132], [48, 150]], 'fz') + K.t(34, 112, 'finca', 's tm');
      for (let m = 0; m <= p.max; m += 500) s += K.l(tnX(p, m), 150, tnX(p, m), 156, 'lm') + (m % 1000 ? '' : K.t(tnX(p, m), 170, m, 's tm'));
      s += K.t(TN.x0, 186, 'metros desde la finca', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(tnX(p, r.v.d), 142, tnX(p, r.v.d), 150, 'lm rastro') + K.t(tnX(p, r.v.d), 138, `${r2(r.v.d / p.v)} s`, 's tm rastro'); });
      s += K.c(xn - 10, 46, 10, 'fz') + K.c(xn + 2, 40, 13, 'fz') + K.c(xn + 14, 47, 9, 'fz');
      if (t > 0 && t < 0.22) s += K.pl([[xn, 56], [xn - 7, 92], [xn + 5, 96], [xn - 3, 148]], 'lg gr');
      if (t > 0 && t < 1) s += [0, 8, 16].map(q => K.arc(fr + q, 132, 18, 110, 250, 'la')).join('');
      s += K.r(160, 180, 100, 24, t >= 1 ? (igual(v.d, p.v * p.t) ? 'bien' : 'mal') : 'fc', 6) + K.t(210, 197, t > 0 ? `${ya.toFixed(1)} s` : `contaste ${p.t} s`, 's');
      return s;
    },
  });

  // En movimiento (va al gimnasio): la paleta del estanque. Se arrastra la palanca de la frecuencia y, al soltarla, la paleta
  // hace olas: deben quedar con una cresta en cada boya (una longitud de onda justa entre las dos).
  const PB = { x0: 30, u: 280 / 12, ys: 92, b0: 4 };
  const pbX = m => PB.x0 + m * PB.u;
  XG.suelta('ondas-paleta-boyas', {
    guia: [['drag', 'Lleva la palanca a las ondas por segundo que hacen falta y suéltala: la paleta hace las olas.', { tile: '●', slot: 'ahí' }]],
    alto: 212, ms: 2200, pie: 'Mueve la palanca y suéltala.',
    asa: () => ({ min: 0.5, max: 8, paso: 0.5, ini: 0.5, cara: XG.asa.h, en: x => [enRiel(40, 300, 0.5, 8, x), 194], de: px => deRiel(40, 300, 0.5, 8, px) }),
    meta: t => t.v / t.d,
    dib(t, x, K, p, f) {
      const lam = t.v / x, fin = 12 * f, b1 = PB.b0 + t.d;
      const alt = m => (m <= fin ? PB.ys - 9 * Math.cos(TAU * (m - fin) / lam) * Math.min(1, (fin - m) * 2 + 0.2) : PB.ys);
      let s = `<path class="xf ag" d="M${PB.x0} ${PB.ys + 46} ${Array.from({ length: 113 }, (_, i) => `L${K.n(pbX(i * 12 / 112))} ${K.n(alt(i * 12 / 112))}`).join(' ')} L${pbX(12)} ${PB.ys + 46} Z"/>`
        + K.r(PB.x0 - 8, PB.ys - 30 + Math.sin(f * 40) * 4, 6, 50, 'fz', 2);
      [PB.b0, b1].forEach(m => { const y = alt(m); s += K.l(pbX(m), y, pbX(m), y - 18, 'lf') + K.c(pbX(m), y, 5, 'fF'); });
      s += K.cota(pbX(PB.b0), PB.ys + 58, pbX(b1), PB.ys + 58, `${t.d} m`) + K.r(214, 10, 112, 24, 'fc', 6) + K.t(270, 27, `el agua: ${t.v} m/s`, 's');
      if (f >= 1) s += K.r(14, 10, 150, 24, x === t.v / t.d ? 'bien' : 'mal', 6) + K.t(89, 27, `cada onda: ${r2(lam)} m`, 's');
      return s + riel(K, 194, 40, 300, 'ondas por segundo', `${x} Hz`);
    },
    falla: (t, x) => (x > t.v / t.d ? 'Con tantas ondas por segundo quedaron más cortas que la separación de las boyas.' : 'Con tan pocas ondas por segundo quedaron más largas que la separación de las boyas.'),
    cuenta: t => `$${t.v} \\div ${t.d} = ${r2(t.v / t.d)}\\text{ Hz}$`,
  });

  // ══ icf-cn-ondas-2 · Reflexión y refracción ══

  // El láser y el espejo del piso: se elige el punto del espejo al que apunta el láser; al lanzar, el rayo rebota con el mismo
  // ángulo. Como sale con la misma inclinación con que llega, lo que avanza antes y después va como las alturas.
  const LE = { x0: 30, u: 25, ym: 172, q: 20 };
  const leX = u => LE.x0 + u * LE.u, leY = h => LE.ym - h * LE.q;
  const leSol = p => p.xl + (p.xt - p.xl) * p.hl / (p.hl + p.ht);
  const leAlto = (v, p) => (v.x - p.xl < 1e-9 ? 99 : (p.xt - v.x) * p.hl / (v.x - p.xl));
  XG.ensayo('ondas-laser-espejo', {
    guia: [['drag', 'Lleva la mira a un punto del espejo y toca ▶: el láser dispara y rebota.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el espejo y dispara.', alto: () => 204, ms: 2000,
    lanza: () => [306, 28],
    ini: p => ({ x: p.xl }),
    asas: p => [{ k: 'x', min: p.xl, max: p.xt, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [leX(v.x), LE.ym], de: x => (x - LE.x0) / LE.u }],
    logra: (v, p) => igual(v.x, leSol(p)),
    resultado: (v, p) => (v.x - p.xl < 1e-9 ? 'El rayo bajó derecho por la normal y rebotó de vuelta al láser.' : igual(v.x, leSol(p)) ? 'El rebote dio en el centro del blanco.' : `El rebote pasó ${leAlto(v, p) > p.ht ? 'por encima' : 'por debajo'} del blanco.`),
    sol: p => ({ x: leSol(p) }), texto: p => `apuntar a ${r2(leSol(p) - p.xl)} cuadros del pie del láser`,
    aviso: (v, p) => 'El rayo sale con el mismo ángulo con que llega, medido desde la normal: baja y sube con la misma inclinación.',
    bien: (v, p) => `Misma inclinación al bajar y al subir: baja ${p.hl} cuadros avanzando ${r2(leSol(p) - p.xl)} y sube ${p.ht} avanzando ${r2(p.xt - leSol(p))}. Los dos ángulos son iguales.`,
    lee: () => '$\\text{ángulo que llega} = \\text{ángulo que sale}$',
    dib(v, K, p, t, mem) {
      const P = [leX(v.x), LE.ym], Lz = [leX(p.xl), leY(p.hl)], h = leAlto(v, p), tope = 7.4;
      const fin = h > tope ? [leX(v.x - p.xl < 1e-9 ? v.x : v.x + tope * (v.x - p.xl) / p.hl), leY(tope)] : [leX(p.xt), leY(h)];
      let s = '';
      for (let u = 0; u <= 11; u++) s += K.l(leX(u), leY(7.4), leX(u), LE.ym, 'lr');
      for (let q = 1; q <= 7; q++) s += K.l(leX(0), leY(q), leX(11), leY(q), 'lr');
      s += K.r(leX(0), LE.ym, 11 * LE.u, 7, 'fz', 2) + K.t(leX(0), LE.ym + 24, 'espejo', 's tm', 'start') + K.l(leX(p.xt), leY(7.4), leX(p.xt), LE.ym, 'lm gr')
        + K.c(leX(p.xt), leY(p.ht), 9, 'fn') + K.c(leX(p.xt), leY(p.ht), 4, 'fF') + K.r(Lz[0] - 14, Lz[1] - 7, 24, 14, 'fz', 3) + K.t(Lz[0] - 2, Lz[1] - 13, 'láser', 's tm');
      mem.rastros.forEach(r => { s += K.c(leX(r.v.x), LE.ym - 3, 3, 'fM rastro'); });
      if (t <= 0) return s + K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * 0.18, Lz[1] + (P[1] - Lz[1]) * 0.18, 'lf d');
      const a = Math.min(1, t * 2), b = Math.max(0, t * 2 - 1);
      s += K.l(Lz[0], Lz[1], Lz[0] + (P[0] - Lz[0]) * a, Lz[1] + (P[1] - Lz[1]) * a, 'lf gr');
      if (b > 0) s += K.l(P[0], P[1], P[0] + (fin[0] - P[0]) * b, P[1] + (fin[1] - P[1]) * b, 'lf gr') + K.l(P[0], P[1], P[0], P[1] - 70, 'lm d');
      if (t >= 1 && v.x - p.xl > 1e-9) s += K.ang(P, [P[0], P[1] - 50], Lz, 26, '', 'fg') + K.ang(P, [P[0], P[1] - 50], fin, 26, '', 'fg');
      return s;
    },
  });

  // El cañón de los dos ecos: Lía grita entre dos paredes y oye dos ecos. Cada uno hizo ida y vuelta: con cada tiempo sale la
  // distancia a una pared. Se la para donde gritó y se lanza el grito; los relojes marcan cuándo vuelve cada eco.
  const EC = { x0: 30, w: 280, ys: 140 };
  const ecX = (p, m) => EC.x0 + m / p.w * EC.w;
  const ecT = (v, p) => [2 * v.d / p.v, 2 * (p.w - v.d) / p.v];
  XG.ensayo('ondas-eco-canon', {
    guia: [['drag', 'Para a Lía en el sitio desde donde gritó y toca ▶: el grito va a las dos paredes y vuelve.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve a Lía y lanza el grito.', alto: () => 216, ms: 3000,
    lanza: () => [170, 194],
    ini: p => ({ d: p.ini }),
    asas: p => [{ k: 'd', min: p.paso, max: p.w - p.paso, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [ecX(p, v.d), EC.ys], de: x => (x - EC.x0) / EC.w * p.w }],
    logra(v, p) { const [a, b] = ecT(v, p); return (igual(a, p.t1) && igual(b, p.t2)) || (igual(a, p.t2) && igual(b, p.t1)); },
    resultado(v, p) { const [a, b] = ecT(v, p).sort((x, y) => x - y); return igual(a, b) ? `Los dos ecos volvieron juntos, a los ${r2(a)} s.` : `Oyó un eco a los ${r2(a)} s y el otro a los ${r2(b)} s.`; },
    sol: p => ({ d: p.v * p.t1 / 2 }), texto: p => `a ${p.v * p.t1 / 2} m de una pared y ${p.v * p.t2 / 2} m de la otra`,
    aviso: (v, p) => 'Cada eco hizo dos viajes, de ida y de vuelta: la pared queda a la mitad de lo que el sonido recorrió en ese tiempo.',
    bien: (v, p) => `En ${p.t1} s el sonido recorre ${p.v * p.t1} m: la pared cercana está a ${p.v * p.t1 / 2} m. En ${p.t2} s, ${p.v * p.t2} m: la otra, a ${p.v * p.t2 / 2} m.`,
    lee: (v, p) => `$${p.v} \\cdot ${p.t1} \\div 2 = ${p.v * p.t1 / 2}\\text{ m}$`,
    dib(v, K, p, t, mem) {
      const [ta, tb] = ecT(v, p), tm = Math.max(ta, tb), ya = tm * t, xl = ecX(p, v.d);
      let s = K.r(8, 40, 22, 116, 'fz', 3) + K.r(310, 40, 22, 116, 'fz', 3) + K.l(30, 156, 310, 156, 'lm');
      for (let m = 0; m <= p.w; m += 50) s += K.l(ecX(p, m), 156, ecX(p, m), m % 100 ? 160 : 163, 'lm') + (m % 200 ? '' : K.t(ecX(p, m), 176, m, 's tm'));
      s += K.t(170, 22, `${p.w} m de ancho`, 's tm');
      mem.rastros.forEach(r => { s += K.l(ecX(p, r.v.d), 150, ecX(p, r.v.d), 156, 'lm rastro'); });
      s += K.c(xl, EC.ys - 34, 6, 'fg') + K.l(xl, EC.ys - 28, xl, EC.ys - 8, 'la gr');
      // Los dos frentes del grito: van a su pared y vuelven.
      [[v.d, -1, ta], [p.w - v.d, 1, tb]].forEach(([dist, dir, tt], i) => {
        const rec = p.v * ya, pos = rec <= dist ? rec : Math.max(0, 2 * dist - rec), llego = t > 0 && ya >= tt - 1e-9, vuelve = rec > dist;
        if (t > 0 && !llego) s += K.arc(xl + dir * pos, EC.ys - 34, 14, vuelve === (dir < 0) ? -55 : 125, vuelve === (dir < 0) ? 55 : 235, vuelve ? 'lg' : 'la');
        s += K.r(i ? 232 : 30, 8, 78, 20, llego && t >= 1 ? 'fg' : 'fc', 5) + K.t(i ? 271 : 69, 22, llego ? `eco: ${r2(tt)} s` : t > 0 ? `${ya.toFixed(1)} s` : 'eco: ?', 's');
      });
      return s;
    },
  });

  // Tres rayos mal dibujados: del aire al agua inclinado (debe acercarse a la normal), del agua al aire inclinado (debe
  // alejarse) y de frente (no se desvía). Importa hacia dónde se dobla, no el ángulo exacto; al comprobar sale el rayo de verdad.
  const TR = { cx: [58, 170, 282], y: 100, r: 48, n: 1.33 };
  const trInc = p => [p.a, p.b, 0];
  const trEn = (k, a) => [TR.cx[k] + TR.r * Math.sin(a * RAD), TR.y + (k === 1 ? -1 : 1) * TR.r * Math.cos(a * RAD)];
  const trReal = p => [Math.asin(Math.sin(p.a * RAD) / TR.n) / RAD, Math.asin(Math.min(1, Math.sin(p.b * RAD) * TR.n)) / RAD, 0];
  const trBien = (v, p) => [v.a0 > 0 && v.a0 < p.a, v.a1 > p.b, v.a2 === 0];
  XG.tacto('ondas-tres-rayos', {
    guia: [['drag', 'Arrastra la punta de cada rayo que ya cruzó la superficie hasta dejarlo como debe seguir.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de los tres rayos.', alto: () => 204,
    ini: p => ({ a0: p.a, a1: p.b, a2: 20 }),
    asas: () => [0, 1, 2].map(k => ({ k: `a${k}`, min: 0, max: 80, paso: 10, teclaH: true, cara: XG.asa.punto, r: 10, en: v => trEn(k, v[`a${k}`]), de: (x, y) => Math.atan2(x - TR.cx[k], k === 1 ? TR.y - y : y - TR.y) / RAD })),
    ok: (v, p) => trBien(v, p).every(Boolean),
    sol: p => { const r = trReal(p); return { a0: Math.round(r[0] / 10) * 10, a1: Math.round(r[1] / 10) * 10, a2: 0 }; },
    texto: () => 'al agua se acerca a la normal, al aire se aleja y de frente sigue derecho',
    dib(v, K, p, f) {
      const inc = trInc(p), real = trReal(p), ok = trBien(v, p);
      let s = K.r(6, TR.y, 328, 78, 'ag', 0) + K.l(6, TR.y, 334, TR.y, 'la') + K.t(12, TR.y - 8, 'aire', 's tm', 'start') + K.t(12, TR.y + 70, 'agua', 's tm', 'start');
      ['aire → agua', 'agua → aire', 'de frente'].forEach((rot, k) => {
        const cx = TR.cx[k], arriba = k !== 1, a0 = inc[k] * RAD, e = trEn(k, v[`a${k}`]);
        s += K.t(cx, 20, rot, 's') + K.l(cx, TR.y - 62, cx, TR.y + 62, 'lm d');
        // El rayo que llega (fijo) y el que sigue (se arrastra).
        s += K.ar(cx - 58 * Math.sin(a0), TR.y + (arriba ? -1 : 1) * 58 * Math.cos(a0), cx, TR.y, 'lg gr') + K.l(cx, TR.y, e[0], e[1], 'lg gr');
        if (f) { const q = trEn(k, real[k]); s += K.f(f, K.l(cx, TR.y, cx + (q[0] - cx) * 1.25, TR.y + (q[1] - TR.y) * 1.25, `${ok[k] ? 'lo' : 'lf'} d`) + K.t(cx, 194, ['se acerca', 'se aleja', 'no se desvía'][k], ok[k] ? 's to' : 's tf')); }
      });
      return s;
    },
    aviso(v, p) {
      const ok = trBien(v, p);
      return !ok[0] ? (v.a0 === 0 ? 'Del aire al agua, inclinado: se acerca a la normal, pero no queda encima de ella.' : 'Del aire al agua la luz va más despacio: el rayo no sigue derecho ni se abre, se acerca a la normal.')
        : !ok[1] ? 'Del agua al aire la luz va más rápido: al salir, el rayo se aleja de la normal.' : 'El rayo que llega de frente, sobre la normal, cambia de rapidez pero no tiene hacia dónde girar: sigue derecho.';
    },
    bien: () => 'Más despacio, se acerca a la normal; más rápido, se aleja; y de frente no se desvía. La línea punteada es el rayo real en el agua.',
    lee: () => '$\\text{más lento} \\Rightarrow \\text{más cerca de la normal}$',
  });

  // El arpón y el pez: se ve la imagen del pez (más arriba de donde está). El arpón viaja recto, la luz no: se arrastra la mira
  // por el fondo hasta donde está de verdad. La corrida solo dice si cayó antes o después; el pez real aparece al acertar.
  const AP = { x0: 24, u: 26, ys: 70, q: 22, n: 1.33 };
  const apX = u => AP.x0 + u * AP.u, apY = d => AP.ys + d * AP.q;
  const apSale = p => {   // punto de la superficie por donde sale la luz que va del pez al ojo
    let a = p.ex, b = p.fx;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2, s1 = (m - p.ex) / Math.hypot(m - p.ex, p.eh), s2 = (p.fx - m) / Math.hypot(p.fx - m, p.D); if (s1 > AP.n * s2) b = m; else a = m; }
    return (a + b) / 2;
  };
  const apImagen = p => { const sx = apSale(p); return (p.fx - sx) * p.eh / (sx - p.ex); };   // profundidad a la que se ve
  const pez = (K, x, y, cls) => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="13" ry="6"/>` + K.p([[x + 11, y], [x + 20, y - 6], [x + 20, y + 6]], cls);
  XG.ensayo('ondas-arpon-pez', {
    guia: [['drag', 'Arrastra la mira por el fondo hasta donde está de verdad el pez y toca ▶ para lanzar el arpón.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la mira por el fondo y lanza el arpón.', alto: () => 196, ms: 1800, vive: true,
    lanza: () => [306, 28],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 2, max: 11, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [apX(v.x), 158], de: x => (x - AP.x0) / AP.u }],
    logra: (v, p) => igual(v.x, p.fx),
    resultado: (v, p) => (igual(v.x, p.fx) ? 'El arpón llegó justo al pez.' : v.x > p.fx ? 'El arpón se clavó en el fondo más allá del pez.' : 'El arpón se clavó en el fondo antes de llegar al pez.'),
    sol: p => ({ x: p.fx }), texto: () => 'en el fondo, justo debajo de donde se ve el pez',
    aviso: () => 'La luz del pez se aleja de la normal al salir del agua, y el ojo la cree recta: por eso lo ve más arriba de donde está, no corrido hacia un lado.',
    bien: () => 'El pez está en el fondo, debajo de su imagen. Apuntar siguiendo la mirada en línea recta manda el arpón más lejos: la luz se quebró, el arpón no.',
    lee: () => '$\\text{la imagen se ve más arriba que el objeto}$',
    dib(v, K, p, t, mem) {
      const sx = apSale(p), di = apImagen(p), E = [apX(p.ex), AP.ys - p.eh * AP.q], F = [apX(p.fx), apY(p.D) - 7], M = [apX(v.x), apY(p.D)];
      const ola = Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.r(40, AP.ys, 290, p.D * AP.q, 'ag', 0) + K.l(40, AP.ys, 330, AP.ys, 'la') + K.r(40, apY(p.D), 290, 8, 'fz', 2)
        + K.p([[6, AP.ys - 6], [46, AP.ys - 6], [40, apY(p.D) + 8], [6, apY(p.D) + 8]], 'fg');
      for (let u = 2; u <= 11; u++) s += K.l(apX(u), apY(p.D) + 8, apX(u), apY(p.D) + 13, 'lm');
      // El ojo, la línea de la mirada y la imagen del pez.
      s += K.l(E[0] - 3, E[1] + 7, E[0] - 3, AP.ys - 6, 'la gr') + K.c(E[0], E[1], 7, 'fc') + K.c(E[0] + 2, E[1], 3, 'fk') + K.l(E[0], E[1], apX(p.fx), apY(di), 'lm d')
        + pez(K, apX(p.fx) + ola, apY(di), 'fa d') + K.t(apX(p.fx) + 26, apY(di) - 8, 'así se ve', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(apX(r.v.x) - 4, apY(p.D) - 4, apX(r.v.x) + 4, apY(p.D) + 4, 'lm rastro') + K.l(apX(r.v.x) - 4, apY(p.D) + 4, apX(r.v.x) + 4, apY(p.D) - 4, 'lm rastro'); });
      if (t <= 0) return s + K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * 0.2, E[1] + 8 + (M[1] - E[1] - 8) * 0.2, 'lf');
      s += K.l(E[0], E[1] + 8, E[0] + (M[0] - E[0]) * t, E[1] + 8 + (M[1] - E[1] - 8) * t, 'lf gr');
      if (t >= 1 && igual(v.x, p.fx)) s += pez(K, F[0], F[1], 'fG') + K.pl([F, [apX(sx), AP.ys], E], 'lg') + K.l(apX(sx), AP.ys - 26, apX(sx), AP.ys + 26, 'lm d');
      return s;
    },
  });

  // El prisma: entra luz blanca y salen los colores. Se lleva cada color a su lugar de la pantalla: todos se desvían, el rojo
  // el que menos y el violeta el que más. No importa la separación exacta: importa el orden.
  const PR = { ys: 44, q: 32 };
  const prY = k => PR.ys + k * PR.q;
  const PRC = [['r', 'rojo', 'lf', 'ff', 258], ['g', 'verde', 'lo', 'fo', 286], ['v', 'viol.', 'la', 'fv', 316]];
  XG.tacto('ondas-prisma-pantalla', {
    guia: [['drag', 'Sube o baja cada color por la pantalla hasta el lugar donde cae al salir del prisma.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra cada color por la pantalla.', alto: () => 204,
    ini: () => ({ r: 0, g: 0, v: 0 }),
    asas: () => PRC.map(([k, , , , x]) => ({ k, min: 0, max: 4, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, prY(v[k])], de: (px, y) => (y - PR.ys) / PR.q })),
    ok: v => v.r > 0 && v.r < v.g && v.g < v.v,
    sol: () => ({ r: 1, g: 2, v: 3 }), texto: () => 'todos se desvían: el rojo menos, el verde en medio y el violeta más',
    dib(v, K, p, f) {
      const S = [150, 96];
      let s = K.r(246, 26, 84, 164, 'fc', 6) + K.t(288, 20, 'pantalla', 's tm') + K.l(246, PR.ys, 330, PR.ys, 'lm d') + K.t(240, PR.ys + 4, 'sin desviar', 's tm', 'end');
      s += K.p([[112, 120], [164, 120], [138, 66]], 'fa') + K.t(138, 138, 'prisma', 's tm') + K.ar(14, 124, 124, 98, 'lm gr') + K.t(20, 146, 'luz blanca', 's tm', 'start') + K.l(124, 98, S[0], S[1], 'lm');
      PRC.forEach(([k, nom, li, fi, x]) => { s += K.l(S[0], S[1], x, prY(v[k]), li) + K.t(x, 200, nom, 's tm'); });
      return s + K.f(f, K.t(240, prY(1) + 4, 'menos desvío', 's tm', 'end') + K.t(240, prY(4) + 4, 'más desvío', 's tm', 'end'));
    },
    aviso: v => ([v.r, v.g, v.v].includes(0) ? 'Ningún color sigue derecho: al entrar y al salir del vidrio todos cambian de rapidez y se doblan.'
      : v.r === v.g || v.g === v.v || v.r === v.v ? 'Cada color se refracta un poco distinto: por eso no pueden caer dos en el mismo punto.' : 'Se separan, pero en otro orden: el rojo es el que menos se desvía y el violeta, el que más.'),
    bien: () => 'Los colores ya venían mezclados en la luz blanca. El vidrio los dobla a todos, cada uno distinto: el rojo menos y el violeta más.',
    lee: () => '$\\text{rojo} < \\text{verde} < \\text{violeta}$',
  });

  // Gira el espejo: entra un rayo de sol y hay que mandarlo a la mata. Se gira el espejo arrastrando la punta de su normal;
  // el reflejo solo se ve al comprobar. La normal tiene que quedar a mitad de camino entre el rayo y la mata.
  const GE = { m: [170, 138], r: 62 };
  const geFin = (K, g) => {   // hasta dónde llega el reflejo sin salirse del lienzo
    const dx = Math.cos(g * RAD), dy = -Math.sin(g * RAD);
    let L = 150;
    if (dx > 1e-6) L = Math.min(L, (326 - GE.m[0]) / dx); if (dx < -1e-6) L = Math.min(L, (14 - GE.m[0]) / dx);
    if (dy > 1e-6) L = Math.min(L, (196 - GE.m[1]) / dy); if (dy < -1e-6) L = Math.min(L, (14 - GE.m[1]) / dy);
    return [GE.m[0] + dx * L, GE.m[1] + dy * L];
  };
  XG.tacto('ondas-gira-espejo', {
    guia: [['turn', 'Gira el espejo arrastrando la punta de su normal, la línea punteada que sale de él.', {}]],
    pie: 'Gira el espejo arrastrando la punta de la normal.', alto: () => 208, vive: true,
    ini: () => ({ n: 90 }),
    asas: () => [{ k: 'n', min: 10, max: 170, paso: 5, cara: XG.asa.punto, en: v => XPK.at(GE.m[0], GE.m[1], GE.r, v.n), de: (x, y) => Math.atan2(GE.m[1] - y, x - GE.m[0]) / RAD }],
    ok: (v, p) => igual(2 * v.n, p.sol + p.mata),
    sol: p => ({ n: (p.sol + p.mata) / 2 }), texto: p => `la normal a ${(p.sol - p.mata) / 2}° del rayo y de la mata`,
    dib(v, K, p, f, mem) {
      const [mx, my] = GE.m, sol = K.at(mx, my, 128, p.sol), mata = K.at(mx, my, 132, p.mata), a = K.at(mx, my, 38, v.n + 90), b = K.at(mx, my, 38, v.n - 90), nt = K.at(mx, my, GE.r, v.n);
      const ref = geFin(K, 2 * v.n - p.sol), brillo = 9 + Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = K.c(sol[0], sol[1] - 4, brillo, 'fG') + K.ar(sol[0], sol[1], mx, my, 'lg gr')
        + K.r(mata[0] - 9, mata[1] + 4, 18, 14, 'fz', 2) + K.c(mata[0] - 6, mata[1] - 4, 7, 'fo') + K.c(mata[0] + 6, mata[1] - 5, 7, 'fo') + K.c(mata[0], mata[1] - 12, 7, 'fo') + K.t(mata[0], mata[1] + 34, 'mata', 's tm');
      s += K.l(a[0], a[1], b[0], b[1], 'la gr') + K.l(mx, my, nt[0], nt[1], 'lm d') + K.t(mx, my + 54, 'espejo', 's tm');
      if (f) s += K.l(mx, my, mx + (ref[0] - mx) * f, my + (ref[1] - my) * f, 'lg gr') + K.f(f, K.ang(GE.m, nt, sol, 30, '', 'fg') + K.ang(GE.m, nt, ref, 30, '', 'fg'));
      return s;
    },
    aviso: () => 'El reflejo sale al otro lado de la normal con el mismo ángulo con que llega el sol: la normal debe quedar a mitad de camino entre el rayo y la mata.',
    bien: (v, p) => `Entre el rayo y la mata hay ${p.sol - p.mata}°. La normal quedó en la mitad: ${(p.sol - p.mata) / 2}° llega y ${(p.sol - p.mata) / 2}° sale.`,
    lee: (v, p) => `$${p.sol - p.mata}° \\div 2 = ${(p.sol - p.mata) / 2}°$`,
  });

  // En movimiento (va al gimnasio): la sonda. Se arrastra el obstáculo hasta la distancia a la que debe estar para que el eco
  // tarde lo que marcó el aparato; al soltarlo, el pulso va y vuelve con el reloj corriendo.
  const SF = { x: 110, y0: 44, h: 146 };
  const sfMeta = t => Math.round(t.v * t.t / 2 * 100) / 100;
  XG.suelta('ondas-sonda-fondo', {
    guia: [['drag', 'Lleva la marca hasta la distancia que debe haber y suéltala: el pulso va, rebota y vuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 214, ms: 2000, pie: 'Baja la marca y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso, ini: 0, cara: XG.asa.v, en: x => [SF.x, SF.y0 + x / t.max * SF.h], de: (px, py) => (py - SF.y0) / SF.h * t.max }),
    meta: t => sfMeta(t),
    dib(t, x, K, p, f) {
      const yb = SF.y0 + x / t.max * SF.h, ida = Math.min(1, f * 2), vue = Math.max(0, f * 2 - 1), yp = f < 0.5 ? SF.y0 + (yb - SF.y0) * ida : yb - (yb - SF.y0) * vue, eco = 2 * x / t.v;
      let s = K.r(40, SF.y0, 150, SF.h + 14, t.agua ? 'ag' : 'fn', 4) + K.r(SF.x - 22, SF.y0 - 16, 44, 16, 'fz', 4) + K.t(SF.x, SF.y0 - 22, t.quien, 's tm');
      for (let i = 0; i <= 4; i++) s += K.l(34, SF.y0 + i / 4 * SF.h, 40, SF.y0 + i / 4 * SF.h, 'lm') + K.t(30, SF.y0 + i / 4 * SF.h + 4, r2(t.max * i / 4), 's tm', 'end');
      s += K.t(6, SF.y0 - 22, 'm', 's tm', 'start') + K.l(SF.x - 50, yb, SF.x + 50, yb, 'lf gr') + K.t(SF.x + 56, yb + 4, t.que, 's tm', 'start');
      if (f > 0 && f < 1) s += K.arc(SF.x, yp, 12, f < 0.5 ? 200 : 20, f < 0.5 ? 340 : 160, 'la gr');
      s += K.r(206, 24, 124, 62, 'fc', 6) + K.t(268, 42, `sonido: ${t.v} m/s`, 's tm') + K.t(268, 60, `el eco volvió en ${t.t} s`, 's tg');
      if (f > 0) s += K.r(206, 96, 124, 26, f >= 1 ? (x === sfMeta(t) ? 'bien' : 'mal') : 'fc', 6) + K.t(268, 114, `tu eco: ${r2(eco * f)} s`, 's');
      return s;
    },
    falla: (t, x) => (igual(x, t.v * t.t) ? 'Esa es toda la distancia que recorrió el sonido, y fue de ida y vuelta.' : x > sfMeta(t) ? 'Desde tan lejos el eco tardaría más de lo que marcó el aparato.' : 'Desde tan cerca el eco volvería antes de lo que marcó el aparato.'),
    cuenta: t => `$${t.v} \\cdot ${t.t} \\div 2 = ${sfMeta(t)}\\text{ m}$`,
  });

  return {};
})();
;
//#archivo js/games/cn-electrico.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-electrico» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNELEC = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ent = (x, a, b) => lim(Math.round(x), a, b);
  const igual = (a, b) => Math.abs(a - b) < 1e-9;
  const suave = t => t * t * (3 - 2 * t);
  const ARR = { tile: '●', slot: 'ahí' };
  // Piezas de circuito: la pila (dos placas), el bombillo (con brillo de 0 a 1) y el casquillo vacío.
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la') + K.t(x - 18, y - 2, '+', 's tm');
  const foco = (K, x, y, b, r = 10) => (b > 0.05 ? K.c(x, y, r + 3 + 4 * b, 'fg sn') + K.c(x, y, r, 'fG') : K.c(x, y, r, 'fz')) + K.l(x - 4, y + 3, x, y - 4, 'lm') + K.l(x, y - 4, x + 4, y + 3, 'lm');
  const casquillo = (K, x, y) => K.c(x, y, 10, 'fn d') + K.l(x - 5, y - 5, x + 5, y + 5, 'lm') + K.l(x - 5, y + 5, x + 5, y - 5, 'lm');

  // ══ icf-cn-electrico-1 · Circuitos ══

  // Las pilas en fila: una resistencia conocida debe llevar una corriente exacta. Se apilan pilas de 1.5 V. El amperímetro está
  // tapado hasta comprobar.
  const PO = { x: 60, y0: 196, u: 18 };
  const poI = (v, p) => v.n * p.e / p.R;
  XG.tacto('electrico-pilas-ohm', {
    guia: [['drag', 'Sube la punta de la fila de pilas hasta tener las que dan la corriente pedida.', ARR]],
    pie: 'Arrastra la punta de la fila de pilas.', alto: () => 232, ms: 1400,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [PO.x, PO.y0 - 4 - v.n * PO.u], de: (x, y) => (PO.y0 - 4 - y) / PO.u }],
    ok: (v, p) => igual(poI(v, p), p.I),
    sol: p => ({ n: Math.round(p.I * p.R / p.e) }),
    texto: p => `${Math.round(p.I * p.R / p.e)} pilas: ${r1(p.I * p.R)} V`,
    dib(v, K, p, f) {
      const n = ent(v.n, 1, p.max), top = PO.y0 - v.n * PO.u, I = poI(v, p), bien = igual(I, p.I);
      let s = K.pl([[PO.x, top], [PO.x, 24], [250, 24], [250, 60]], 'lm') + K.pl([[250, 110], [250, 140]], 'lm') + K.pl([[250, 176], [250, 214], [PO.x, 214], [PO.x, PO.y0]], 'lm');
      for (let i = 0; i < n; i++) { const y = PO.y0 - (i + 1) * PO.u; s += K.r(PO.x - 15, y + 1, 30, PO.u - 2, 'fz', 3) + K.r(PO.x - 5, y - 1, 10, 3, 'fk', 1); }
      s += K.t(84, 196, `cada pila: ${p.e} V`, 's tm', 'start') + K.t(84, 112, `${n} ${n === 1 ? 'pila' : 'pilas'}`, 's ta', 'start');
      s += K.r(230, 60, 40, 50, 'fg', 4) + K.t(250, 90, `${p.R} Ω`, 's') + K.t(224, 82, 'resistencia', 's tm', 'end') + K.t(224, 96, 'de la incubadora', 's tm', 'end');
      s += K.c(250, 158, 18, 'fc') + K.t(250, 163, f ? 'A' : '?', 's') + K.t(224, 140, `debe marcar ${p.I} A`, 's tg', 'end');
      if (f) s += K.f(f, K.t(84, 128, `${r1(n * p.e)} V`, 's', 'start') + K.t(224, 162, `marca ${r2(I)} A`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (igual(v.n, p.R / p.I) ? 'Dividiste la resistencia entre la corriente. El voltaje que empuja esa corriente es al revés: corriente por resistencia.'
      : poI(v, p) < p.I ? 'Con ese voltaje pasa menos corriente de la que pide la incubadora: hace falta más empuje. Halla el voltaje con corriente por resistencia.'
        : 'Con ese voltaje pasa más corriente de la pedida y la resistencia se recalienta. Halla el voltaje justo: corriente por resistencia.'),
    bien: (v, p) => `Hacen falta ${p.I} × ${p.R} = ${r1(p.I * p.R)} V. Cada pila da ${p.e} V: ${r1(p.I * p.R)} ÷ ${p.e} = ${Math.round(p.I * p.R / p.e)} pilas en fila.`,
    lee: (v, p) => `$${p.I} \\times ${p.R} = ${r1(p.I * p.R)}\\text{ V}$`,
  });

  // El alambre: debe llegar hasta el bombillo y resistir justo lo pedido. Se estira (más resistencia) y se engruesa (menos).
  const AL = { x0: 30, u: 34, y: 84, cy: 186 };
  const alR = (v, p) => p.ro * v.L / v.A;
  XG.tacto('electrico-alambre-justo', {
    guia: [['drag', 'Estira la punta del alambre y cambia su grosor en el corte de abajo.', ARR]],
    pie: 'Arrastra la punta del alambre y el borde de su corte.', alto: () => 236, ms: 1300,
    ini: () => ({ L: 1, A: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.maxL, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AL.x0 + v.L * AL.u, AL.y], de: x => (x - AL.x0) / AL.u },
      { k: 'A', min: 1, max: p.maxA, paso: 1, cara: XG.asa.v, en: v => [60, AL.cy - 6 - v.A * 8], de: (x, y) => (AL.cy - 6 - y) / 8 }],
    ok: (v, p) => v.L >= p.minL && igual(alR(v, p), p.R),
    sol: p => { for (let L = p.minL; L <= p.maxL; L++) for (let A = 1; A <= p.maxA; A++) if (igual(p.ro * L / A, p.R)) return { L, A }; return { L: p.minL, A: 1 }; },
    texto(p) { const S = this.sol(p); return `${S.L} m de largo y ${S.A} mm² de grosor`; },
    vivo: v => `$\\text{largo: } ${r1(v.L)}\\text{ m},\\quad \\text{grosor: } ${r1(v.A)}\\text{ mm}^2$`,
    dib(v, K, p, f) {
      const th = 3 + v.A * 3, R = alR(v, p), llega = v.L >= p.minL, bien = llega && igual(R, p.R), bx = AL.x0 + p.minL * AL.u;
      let s = K.t(170, 18, `este alambre: ${p.ro} Ω por metro con 1 mm² de grosor`, 's tm');
      s += K.r(8, AL.y - 22, 22, 44, 'fc', 3) + K.l(bx, 62, bx, AL.y, 'ls d') + foco(K, bx, 52, 0, 8) + K.t(bx, 36, `el bombillo está a ${p.minL} m`, 's tm');
      s += K.r(AL.x0, AL.y - th / 2, v.L * AL.u, th, 'fg', 2);
      for (let m = 0; m <= p.maxL; m++) s += K.l(AL.x0 + m * AL.u, 108, AL.x0 + m * AL.u, 114, 'lm') + K.t(AL.x0 + m * AL.u, 128, m, 's tm');
      s += K.l(AL.x0, 111, AL.x0 + p.maxL * AL.u, 111, 'lm') + K.t(326, 128, 'm', 's tm', 'end');
      s += K.c(60, AL.cy, 6 + v.A * 8, 'fg') + K.t(112, 176, `grosor: ${r1(v.A)} mm²`, 's ta', 'start') + K.t(112, 192, '(corte del alambre)', 's tm', 'start');
      s += K.t(330, 176, `debe resistir ${p.R} Ω`, 's tg', 'end');
      if (f) s += K.f(f, K.t(330, 212, `${p.ro} × ${r1(v.L)} ÷ ${r1(v.A)} = ${r2(R)} Ω${llega ? '' : ' · no llega'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return s;
    },
    aviso: (v, p) => (v.L < p.minL ? 'Ese alambre no alcanza a llegar al bombillo. Estíralo primero y mira cuánto resiste con ese largo.'
      : alR(v, p) > p.R ? 'Con ese largo resiste de más. Un alambre más grueso deja más espacio a la carga: con el doble de grosor, la mitad de resistencia.'
        : 'Quedó resistiendo menos de lo pedido: lo engrosaste de más para ese largo. Cada metro suma resistencia y cada mm² de grosor la divide.'),
    bien: (v, p) => `Con 1 mm², ${v.L} m resisten ${r1(p.ro * v.L)} Ω. Al engrosarlo ${v.A} veces, la resistencia se divide entre ${v.A}: ${r2(alR(v, p))} Ω, y llega al bombillo.`,
    lee: (v, p) => `$${p.ro} \\times ${v.L} \\div ${v.A} = ${r2(alR(v, p))}\\ \\Omega$`,
  });

  // En serie el voltaje se reparte: un bombillo hecho para pocos voltios y una batería que da de más. Se escoge la resistencia
  // que va en serie. Al lanzar, el voltímetro del bombillo marca lo que le tocó.
  const SE = { x0: 60, u: 20, y: 160 };
  const seVb = (v, p) => p.V * p.Rb / (p.Rb + v.R);
  const seRuta = [[40, 124], [40, 56], [300, 56], [300, 140]];
  XG.ensayo('electrico-serie-reparto', {
    guia: [['drag', 'Desliza el contacto por la resistencia y toca ▶: el voltímetro marca lo que recibe el bombillo.', ARR]],
    pie: 'Desliza el contacto de la resistencia y cierra el circuito.', alto: () => 214, ms: 2000,
    lanza: () => [170, 104],
    ini: () => ({ R: 1 }),
    asas: p => [{ k: 'R', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [SE.x0 + (v.R - 1) * SE.u, SE.y], de: x => (x - SE.x0) / SE.u + 1 }],
    logra: (v, p) => igual(seVb(v, p), p.Vb),
    resultado: (v, p) => { const u = seVb(v, p); return `Con ${r1(v.R)} Ω en serie, al bombillo le tocaron ${r2(u)} V: ${igual(u, p.Vb) ? 'brilla como debe.' : u > p.Vb ? 'se fundió.' : 'alumbra poco.'}`; },
    sol: p => ({ R: p.V * p.Rb / p.Vb - p.Rb }), texto: p => `${p.V * p.Rb / p.Vb - p.Rb} Ω en serie`,
    aviso: (v, p) => (igual(v.R, p.Rb) ? 'Con dos resistencias iguales el voltaje se reparte por mitades, y eso es más de lo que aguanta el bombillo.'
      : igual(v.R, p.V * p.Rb / p.Vb) ? 'Esa es la resistencia de TODO el camino. El bombillo ya pone la suya: la que agregas es lo que falta para completarla.'
        : 'En serie la corriente es una sola. Halla la que necesita el bombillo (su voltaje entre su resistencia) y qué resistencia total la deja pasar con esa batería.'),
    bien: (v, p) => { const I = p.Vb / p.Rb, Rt = p.V / I; return `El bombillo pide ${p.Vb} ÷ ${p.Rb} = ${r2(I)} A. Con ${p.V} V eso exige ${r1(Rt)} Ω en total: ${r1(Rt)} − ${p.Rb} = ${r1(Rt - p.Rb)} Ω. A la resistencia le tocan los otros ${p.V - p.Vb} V.`; },
    lee: (v, p) => `$\\tfrac{${p.V}}{${p.Rb} + ${r1(v.R)}} \\times ${p.Rb} = ${r2(seVb(v, p))}\\text{ V}$`,
    dib(v, K, p, t, mem) {
      const cx = SE.x0 + (v.R - 1) * SE.u, u = seVb(v, p), I = p.V / (p.Rb + v.R), bien = igual(u, p.Vb), fin = t >= 1;
      let s = K.pl([[40, 100], [40, 56], [160, 56]], 'lm') + K.pl([[180, 56], [300, 56], [300, 140], [cx, 140], [cx, SE.y]], 'lm') + K.pl([[SE.x0, SE.y], [40, SE.y], [40, 116]], 'lm');
      s += pila(K, 40, 108) + K.t(54, 112, `${p.V} V`, 's', 'start');
      s += K.l(SE.x0, SE.y, SE.x0 + (p.max - 1) * SE.u, SE.y, 'ls gr') + K.l(SE.x0, SE.y, cx, SE.y, 'la gr');
      for (let q = 1; q <= p.max; q++) s += K.l(SE.x0 + (q - 1) * SE.u, 166, SE.x0 + (q - 1) * SE.u, 172, 'lm') + K.t(SE.x0 + (q - 1) * SE.u, 186, q, 's tm');
      s += K.t(170, 206, `resistencia en serie: ${r1(v.R)} Ω`, 's ta');
      mem.rastros.forEach(q => { s += K.c(SE.x0 + (q.v.R - 1) * SE.u, 148, 3, 'fM rastro'); });
      s += foco(K, 170, 56, t > 0 ? lim(u / p.Vb, 0, 1) * (fin && u > p.Vb ? 0 : 1) * Math.min(1, t * 2) : 0) + K.t(188, 46, `bombillo: ${p.Rb} Ω, de ${p.Vb} V`, 's tm', 'start');
      if (fin && u > p.Vb + 1e-9) s += K.l(162, 48, 178, 64, 'lf gr') + K.l(162, 64, 178, 48, 'lf gr');
      s += K.r(136, 10, 68, 22, fin ? (bien ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 26, t > 0 ? `${r2(u * Math.min(1, t * 1.6))} V` : '? V', 's');
      if (t > 0 && t < 1) for (let i = 0; i < 6; i++) {   // la carga que circula: más rápida cuanto mayor la corriente
        const q = ((i / 6 + t * I * 0.5) % 1) * 3, k = Math.min(2, Math.floor(q)), a = seRuta[k], b = seRuta[k + 1];
        s += K.c(a[0] + (b[0] - a[0]) * (q - k), a[1] + (b[1] - a[1]) * (q - k), 2.5, 'fA');
      }
      return s;
    },
  });

  // En paralelo: dos ramas distintas con la misma pila. Se arman las tres lecturas: la de cada rama y la que entrega la pila.
  const PA = { xs: [208, 256, 304], y0: 186, u: 17 };
  const paReal = p => ({ a: p.V / p.R1, b: p.V / p.R2, t: p.V / p.R1 + p.V / p.R2 });
  XG.tacto('electrico-paralelo-agujas', {
    guia: [['drag', 'Sube la punta de cada barra hasta la corriente de esa rama y la total de la pila.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226, ms: 1400,
    ini: () => ({ a: 0, b: 0, t: 0 }),
    asas: p => ['a', 'b', 't'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [PA.xs[i], PA.y0 - v[k] * PA.u], de: (x, y) => (PA.y0 - y) / PA.u })),
    ok: (v, p) => { const R = paReal(p); return igual(v.a, R.a) && igual(v.b, R.b) && igual(v.t, R.t); },
    sol: p => { const R = paReal(p); return { a: R.a, b: R.b, t: R.t }; },
    texto: p => { const R = paReal(p); return `${r2(R.a)} A y ${r2(R.b)} A en las ramas; ${r2(R.t)} A en total`; },
    dib(v, K, p, f) {
      const R = paReal(p);
      let s = K.pl([[24, 110], [24, 60], [150, 60], [150, 110]], 'lm') + K.pl([[150, 130], [150, 180], [24, 180], [24, 126]], 'lm') + K.l(96, 60, 96, 110, 'lm') + K.l(96, 130, 96, 180, 'lm');
      s += pila(K, 24, 118) + K.t(38, 122, `${p.V} V`, 's', 'start') + foco(K, 96, 120, 0) + foco(K, 150, 120, 0);
      s += K.t(96, 50, `${p.R1} Ω`, 's') + K.t(150, 50, `${p.R2} Ω`, 's');
      [[96, 86, '1'], [150, 86, '2'], [58, 60, 'T']].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fc') + K.t(x, y + 4, n, 's'); });
      s += K.t(87, 204, 'los medidores 1, 2 y T', 's tm') + K.l(184, PA.y0, 326, PA.y0, 'lm') + K.t(170, 40, 'A', 's tm', 'start');
      for (let e = 0; e <= p.max; e++) s += K.l(184, PA.y0 - e * PA.u, 190, PA.y0 - e * PA.u, 'lm') + (e % 2 ? '' : K.t(181, PA.y0 - e * PA.u + 4, e, 's tm', 'end'));
      [['a', 'rama 1'], ['b', 'rama 2'], ['t', 'total']].forEach(([k, n], i) => {
        const x = PA.xs[i], y = PA.y0 - v[k] * PA.u;
        s += K.r(x - 13, y, 26, PA.y0 - y, i === 2 ? 'fg' : 'fa', 2) + K.t(x, PA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, PA.y0 - R[k] * PA.u, 4, igual(v[k], R[k]) ? 'fo' : 'fF'));
      });
      return s + K.f(f, K.t(256, 220, `ramas: ${r1(v.a)} + ${r1(v.b)} = ${r1(v.a + v.b)} A`, `s ${igual(v.a + v.b, v.t) ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = paReal(p); return !igual(v.a, R.a) || !igual(v.b, R.b) ? (igual(v.a, v.b) ? 'Las dos ramas reciben el mismo voltaje, pero no resisten igual: por la que resiste menos pasa más corriente.'
      : 'Cada rama está conectada sola a la batería y recibe todo su voltaje. Divide ese voltaje entre la resistencia de ESA rama.')
      : v.t < Math.max(v.a, v.b) ? 'Por la batería no puede pasar menos que por una sola rama: ella alimenta las dos a la vez.'
        : 'La carga no se pierde ni aparece en el camino: lo que sale de la batería se divide entre las ramas, así que el total es la suma de las dos.'; },
    bien: (v, p) => { const R = paReal(p); return `Cada rama recibe los ${p.V} V: ${p.V} ÷ ${p.R1} = ${r2(R.a)} A y ${p.V} ÷ ${p.R2} = ${r2(R.b)} A. La batería entrega la suma: ${r2(R.t)} A.`; },
    lee: (v, p) => { const R = paReal(p); return `$\\tfrac{${p.V}}{${p.R1}} + \\tfrac{${p.V}}{${p.R2}} = ${r2(R.a)} + ${r2(R.b)} = ${r2(R.t)}\\text{ A}$`; },
  });

  // Quitar un bombillo: A va en el cable principal; B tiene su rama; C y D comparten otra. Se lleva la mano al bombillo que se
  // puede desenroscar sin apagar a los demás. Al cerrar el interruptor se ve cuáles encienden.
  const QU = { b: [[120, 44], [220, 110], [290, 84], [290, 140]], h: [[200, 208], [120, 68], [194, 110], [264, 84], [264, 140]], n: 'ABCD' };
  const quLuz = k => [k !== 1, k !== 1 && k !== 2, k !== 1 && k < 3, k !== 1 && k < 3].map((on, i) => on && k !== i + 1);
  const quCuenta = k => quLuz(k).filter(Boolean).length;
  XG.ensayo('electrico-quita-uno', {
    guia: [['drag', 'Lleva el punto al bombillo que vas a desenroscar y toca ▶: se cierra el interruptor.', ARR]],
    pie: 'Lleva la mano a un bombillo y cierra el interruptor.', alto: () => 236, ms: 1500, intentos: 2,
    lanza: () => [100, 180],
    ini: () => ({ k: 0 }),
    asas: () => [{ k: 'k', min: 0, max: 4, paso: 1, en: v => { const a = QU.h[Math.floor(lim(v.k, 0, 4))], b = QU.h[Math.ceil(lim(v.k, 0, 4))], u = v.k - Math.floor(v.k); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; },
      de: (x, y) => QU.h.map((q, i) => [Math.hypot(q[0] - x, q[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1] }],
    logra: (v, p) => v.k > 0 && quCuenta(v.k) === p.meta,
    resultado: v => { const k = ent(v.k, 0, 4), n = quCuenta(k); return k === 0 ? 'Encendieron los cuatro, pero había que desenroscar uno para revisarlo.'
      : `Sin el bombillo ${QU.n[k - 1]} ${n === 0 ? 'no encendió ninguno: se cortó el único camino.' : n === 1 ? 'encendió uno solo.' : `encendieron ${n}.`}`; },
    sol: () => ({ k: 2 }), texto: () => 'el bombillo B, que tiene una rama para él solo',
    aviso: v => ({ 1: 'El bombillo A está en el cable por donde pasa TODA la corriente antes de dividirse: sin él no queda ningún camino cerrado.',
      3: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.',
      4: 'C y D van uno tras otro en la misma rama: entre ellos están en serie, y al quitar uno se le corta el camino al otro.' }[ent(v.k, 0, 4)]
      || 'Sigue con el dedo el camino de la carga desde la batería: busca el bombillo que tiene un camino solo para él.'),
    bien: () => 'B tiene una rama propia. Sin él, la corriente sigue por A y por la rama de C y D: los tres conservan su camino cerrado.',
    dib(v, K, p, t, mem) {
      const k = ent(v.k, 0, 4), luz = quLuz(k), b = Math.min(1, t * 2);
      let s = K.pl([[40, 104], [40, 44], [110, 44]], 'lm') + K.pl([[130, 44], [290, 44], [290, 74]], 'lm') + K.l(290, 94, 290, 130, 'lm') + K.pl([[290, 150], [290, 180], [118, 180]], 'lm')
        + K.l(220, 44, 220, 100, 'lm') + K.l(220, 120, 220, 180, 'lm') + K.pl([[82, 180], [40, 180], [40, 120]], 'lm') + pila(K, 40, 112);
      s += t > 0 ? K.l(82, 180, 118, 180, 'la gr') : K.l(82, 180, 112, 166, 'la gr');
      s += K.t(100, 204, 'interruptor', 's tm');
      QU.b.forEach(([x, y], i) => { s += k === i + 1 ? casquillo(K, x, y) : foco(K, x, y, t > 0 && luz[i] ? b : 0); });
      s += K.t(120, 26, 'A', 's') + K.t(238, 114, 'B', 's', 'start') + K.t(308, 88, 'C', 's', 'start') + K.t(308, 144, 'D', 's', 'start');
      s += K.t(200, 231, k ? `desenroscas el ${QU.n[k - 1]}` : 'sin desenroscar', 's ta');
      mem.rastros.forEach(q => { const [x, y] = QU.h[ent(q.v.k, 0, 4)]; s += K.c(x, y - 14, 3, 'fM rastro'); });
      if (t >= 1) { const n = quCuenta(k); s += K.r(52, 124, 136, 22, k > 0 && n === p.meta ? 'bien' : 'mal', 4) + K.t(120, 139, `${n === 1 ? 'encendió 1' : `encendieron ${n}`}`, 's'); }
      return s;
    },
  });

  // La balanza de energía (va al gimnasio): pocos minutos de ducha eléctrica contra horas de televisor. Se buscan las horas
  // que gastan lo mismo. La balanza está trabada hasta comprobar.
  const BK = { x0: 40, u: 20, y: 204 };
  const bkE = p => p.Pd * p.min / 60;
  XG.tacto('electrico-balanza-kwh', {
    guia: [['drag', 'Desliza las horas de televisor hasta que gasten la misma energía que el baño.', ARR]],
    pie: 'Desliza las horas de televisor.', alto: () => 236, ms: 1500,
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.h, teclaH: true, en: v => [BK.x0 + v.h * BK.u, BK.y], de: x => (x - BK.x0) / BK.u }],
    ok: (v, p) => igual(p.Pt * v.h, bkE(p)),
    sol: p => ({ h: bkE(p) / p.Pt }), texto: p => `${r1(bkE(p) / p.Pt)} horas de televisor`,
    dib(v, K, p, f) {
      const Ed = bkE(p), Et = p.Pt * v.h, a = lim((Et - Ed) / Ed, -1, 1) * 0.2 * f, c = Math.cos(a), sn = Math.sin(a);
      const L = [170 - 110 * c, 92 - 110 * sn], R = [170 + 110 * c, 92 + 110 * sn];
      let s = K.t(70, 20, 'ducha eléctrica', 's') + K.t(70, 36, `${mil(p.Pd)} W · ${p.min} min`, 's tm') + K.t(270, 20, 'televisor', 's') + K.t(270, 36, `${p.Pt} W · ${r1(v.h)} h`, 's ta');
      s += K.p([[170, 92], [156, 150], [184, 150]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr') + K.c(170, 92, 4, 'fk');
      [L, R].forEach(([x, y], i) => { s += K.l(x, y, x - 22, y + 34, 'lm') + K.l(x, y, x + 22, y + 34, 'lm') + K.r(x - 30, y + 34, 60, 8, i ? 'fa' : 'fg', 3); });
      s += K.r(L[0] - 9, L[1] + 12, 18, 22, 'fg', 4) + K.r(R[0] - 14, R[1] + 14, 28, 20, 'fa', 3);
      if (!f) s += K.t(170, 172, 'la balanza se suelta al comprobar', 's tm');
      else s += K.f(f, K.t(170, 172, `ducha: ${r2(Ed / 1000)} kWh · televisor: ${r2(Et / 1000)} kWh`, `s ${igual(Ed, Et) ? 'to' : 'tf'}`));
      s += K.l(BK.x0, BK.y, BK.x0 + p.max * BK.u, BK.y, 'lm gr');
      for (let h = 0; h <= p.max; h += 2) s += K.l(BK.x0 + h * BK.u, BK.y - 5, BK.x0 + h * BK.u, BK.y + 5, 'lm') + K.t(BK.x0 + h * BK.u, BK.y + 24, h, 's tm');
      return s + K.t(170, 188, `horas de televisor: ${r1(v.h)}`, 's ta');
    },
    aviso: (v, p) => (igual(v.h, p.min / 60) ? 'El mismo tiempo no gasta lo mismo: la ducha tiene muchos más vatios, así que en cada minuto gasta mucha más energía.'
      : p.Pt * v.h < bkE(p) ? 'El televisor todavía gasta menos. Halla la energía del baño (vatios por horas, con los minutos pasados a horas) y busca las horas que la igualan.'
        : 'Te pasaste: esas horas de televisor gastan más que el baño. Recuerda pasar los minutos de la ducha a horas antes de multiplicar.'),
    bien: (v, p) => `La ducha gasta ${mil(p.Pd)} × ${r2(p.min / 60)} h = ${mil(bkE(p))} Wh. El televisor necesita ${mil(bkE(p))} ÷ ${p.Pt} = ${r1(bkE(p) / p.Pt)} horas para gastar lo mismo.`,
    lee: (v, p) => `$${p.Pd} \\times ${r2(p.min / 60)} = ${p.Pt} \\times ${r1(bkE(p) / p.Pt)} = ${bkE(p)}\\text{ Wh}$`,
  });

  // En movimiento (va al gimnasio): se enchufan aparatos iguales en la multitoma y, al soltar, pasa la corriente. Hay que
  // dejar el mayor número que el interruptor automático aguanta sin saltar.
  const TC = { x0: 40, u: 34, y: 150 };
  const tcA = (t, x) => (t.base || 0) + x * t.a;
  XG.suelta('electrico-taco-salta', {
    guia: [['drag', 'Arrastra por la multitoma para enchufar aparatos y suelta: pasa la corriente.', ARR]],
    alto: 214, ms: 1500, pie: 'Enchufa aparatos y suelta.',
    asa: () => ({ min: 0, max: 8, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TC.x0 + x * TC.u, TC.y], de: px => (px - TC.x0) / TC.u }),
    meta: t => t.n,
    dib(t, x, K, p, f) {
      const tot = tcA(t, x), salta = tot > t.taco, fin = f >= 1, bien = x === t.n;
      let s = K.r(10, 10, 96, 54, 'fc', 6) + K.t(58, 28, `taco de ${t.taco} A`, 's') + K.r(48, 36, 20, 20, fin ? (salta ? 'fF' : 'fo') : 'fz', 3) + K.l(58, 46, 58, fin && salta ? 54 : 38, 'la gr');
      s += K.t(326, 22, t.rot, 's', 'end') + K.t(326, 38, t.base ? `ya conectado: ${t.bn}, ${t.base} A` : 'no hay nada más conectado', 's tm', 'end') + K.t(326, 54, `${x} enchufados`, 's ta', 'end');
      s += K.pl([[58, 64], [58, 120], [24, 120], [24, 140]], 'lm') + K.r(24, 140, 304, 20, 'fz', 4);
      for (let i = 1; i <= 8; i++) { const sx = TC.x0 + i * TC.u; s += K.c(sx, TC.y, 4, 'fk') + (i <= x ? K.r(sx - 12, 100, 24, 28, 'fa', 4) + K.l(sx, 128, sx, 146, 'lm') : ''); }
      s += K.r(40, 180, 272, 12, 'fc', 3) + K.l(221, 174, 221, 198, 'lf');
      if (f > 0) s += K.r(40, 180, Math.min(1, tot / (t.taco * 1.5)) * 272 * f, 12, salta ? 'fF' : 'fo', 3);
      if (fin) s += K.r(116, 68, 150, 24, bien ? 'bien' : 'mal', 4) + K.t(191, 84, salta ? 'saltó el taco' : bien ? 'aguanta y no cabe otro' : 'aguanta, pero cabía otro', 's') + K.t(170, 210, `pasan ${r1(tot)} A de ${t.taco} A`, 's');
      else s += K.t(170, 210, 'corriente total', 's tm');
      return s;
    },
    falla: (t, x) => (tcA(t, x) > t.taco ? `Con ${x} enchufados se piden ${r1(tcA(t, x))} A, más de los ${t.taco} A que deja pasar el taco: saltó.`
      : `Con ${x} pasan ${r1(tcA(t, x))} A y el taco aguanta, pero todavía cabía otro sin pasar de ${t.taco} A.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-electrico-2 · Cargas e imanes ══

  // Los tres péndulos: A es negativa. Con tres observaciones (A repele a B, B atrae a C, una barra positiva repele a C) se
  // decide la carga de B y de C. Atraer no prueba carga: también se atrae a lo neutro.
  const PN = { xs: [70, 170, 270], y0: 20, L: 64, n: ['negativa', 'neutra', 'positiva'], s: ['−', '', '+'] };
  const pnQ = v => [-1, ent(v.b, 0, 2) - 1, ent(v.c, 0, 2) - 1];
  const pnEntre = (a, b) => (a && b ? (a === b ? 1 : -1) : a || b ? -1 : 0);   // 1 se repelen, −1 se atraen, 0 nada
  const pnObs = v => { const [a, b, c] = pnQ(v); return [pnEntre(a, b) === 1, pnEntre(b, c) === -1, pnEntre(1, c) === 1]; };
  XG.tacto('electrico-pendulos', {
    guia: [['drag', 'Desliza la corredera de B y la de C hasta la carga que explica lo que se observó.', ARR]],
    pie: 'Desliza las correderas de B y de C.', alto: () => 236, vive: true, ms: 1200,
    ini: () => ({ b: 1, c: 1 }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PN.xs[i + 1] + (v[k] - 1) * 30, 136], de: x => (x - PN.xs[i + 1]) / 30 + 1 })),
    ok: v => v.b === 0 && v.c === 2,
    sol: () => ({ b: 0, c: 2 }), texto: () => 'B es negativa y C es positiva',
    dib(v, K, p, f, mem) {
      const q = pnQ(v), obs = pnObs(v), T = mem.reloj || 0, ab = pnEntre(q[0], q[1]), bc = pnEntre(q[1], q[2]);
      const ang = [-ab * 0.2 * f, (ab - bc) * 0.1 * f, bc * 0.2 * f].map((a, i) => a + (f ? 0 : Math.sin(T * 1.5 + i * 2) * 0.02));
      let s = K.l(30, PN.y0, 310, PN.y0, 'lm gr');
      PN.xs.forEach((x, i) => {
        const bx = x + PN.L * Math.sin(ang[i]), by = PN.y0 + PN.L * Math.cos(ang[i]);
        s += K.l(x, PN.y0, bx, by, 'lm') + K.c(bx, by, 14, q[i] < 0 ? 'fa' : q[i] > 0 ? 'ff' : 'fz') + K.t(bx, by + 5, PN.s[q[i] + 1], 's');
        s += K.t(x, 116, `${'ABC'[i]}: ${PN.n[q[i] + 1]}`, i ? 's ta' : 's tm');
        if (i) { s += K.l(x - 30, 136, x + 30, 136, 'lm gr'); [-1, 0, 1].forEach(j => { s += K.l(x + j * 30, 131, x + j * 30, 141, 'lm') + K.t(x + j * 30, 160, ['−', '0', '+'][j + 1], 's tm'); }); }
      });
      ['1. A y B se repelen', '2. B y C se atraen', '3. una barra positiva repele a C'].forEach((n, i) => {
        s += K.t(20, 184 + i * 18, n, 's', 'start') + K.f(f, K.t(326, 184 + i * 18, obs[i] ? 'se cumple' : 'no se cumple', `s ${obs[i] ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: v => (v.b !== 0 ? 'Solo dos cargas del mismo signo se repelen: a un cuerpo neutro o de signo contrario, A lo atraería. Mira otra vez la primera observación.'
      : v.c === 1 ? 'Que B atraiga a C no prueba que C esté cargada: un cuerpo cargado también atrae a uno neutro. La pista que decide es la barra: a un neutro no lo repele nada.'
        : 'Si C fuera negativa, B (que es negativa) la repelería y la barra positiva la atraería: al revés de lo que se observó.'),
    bien: () => 'A repele a B: mismo signo, negativa. La barra positiva repele a C: C es positiva, y por eso B la atrae. Solo la repulsión prueba la carga.',
  });

  // Coulomb con dos cambios: la esfera se aleja y, además, su carga crece para que la fuerza quede en el doble. La distancia
  // cuenta al cuadrado; la carga, una sola vez. La fuerza no se ve hasta comprobar.
  const CD = { x0: 50, u: 60, y: 92, qx: 40, qu: 24, qy: 196 };
  const cdF = (v, p) => p.F0 * v.q / (v.d * v.d);
  XG.tacto('electrico-coulomb-doble', {
    guia: [['drag', 'Aleja la esfera por la regla y desliza abajo cuántas veces crece su carga.', ARR]],
    pie: 'Arrastra la esfera y la corredera de su carga.', alto: () => 230, ms: 1400,
    ini: () => ({ d: 1, q: 1 }),
    asas: p => [{ k: 'd', min: 1, max: p.dmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.x0 + v.d * CD.u, CD.y], de: x => (x - CD.x0) / CD.u },
      { k: 'q', min: 1, max: p.qmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CD.qx + (v.q - 1) * CD.qu, CD.qy], de: x => (x - CD.qx) / CD.qu + 1 }],
    ok: (v, p) => v.d > 1 && igual(cdF(v, p), p.k * p.F0),
    sol: p => { for (let d = 2; d <= p.dmax; d++) if (p.k * d * d <= p.qmax) return { d, q: p.k * d * d }; return { d: 2, q: 1 }; },
    texto(p) { const S = this.sol(p); return `a ${S.d} cuadros y con la carga multiplicada por ${S.q}`; },
    vivo: v => `$\\text{distancia} \\times ${r1(v.d)},\\quad \\text{carga} \\times ${r1(v.q)}$`,
    dib(v, K, p, f) {
      const x = CD.x0 + v.d * CD.u, r = 10 + v.q * 0.8, F = cdF(v, p), bien = v.d > 1 && igual(F, p.k * p.F0), len = lim(F / (p.k * p.F0) * 26, 4, 38) * f;
      let s = K.t(170, 18, `antes: a 1 cuadro y con carga ×1, la fuerza era ${p.F0}`, 's tm') + K.t(170, 36, `meta: fuerza ${p.k * p.F0}, y más lejos que antes`, 's tg');
      s += K.l(CD.x0, 124, CD.x0 + p.dmax * CD.u, 124, 'lm');
      for (let d = 0; d <= p.dmax; d++) s += K.l(CD.x0 + d * CD.u, 119, CD.x0 + d * CD.u, 129, 'lm') + K.t(CD.x0 + d * CD.u, 144, d, 's tm');
      s += K.t(170, 158, 'distancia, en cuadros', 's tm') + K.c(CD.x0, CD.y, 12, 'fA') + K.t(CD.x0, CD.y + 5, '+', 's tc') + K.c(x, CD.y, r, 'ff') + K.t(x, CD.y - r - 6, `×${r1(v.q)}`, 's ta');
      if (f) s += K.ar(CD.x0 - 12, CD.y, CD.x0 - 12 - len, CD.y, 'la') + K.ar(Math.min(x + r, 326), CD.y, Math.min(x + r + len, 332), CD.y, 'la') + K.f(f, K.t(170, 54, `fuerza: ${r1(F)}`, `s ${bien ? 'to' : 'tf'}`));
      s += K.t(170, 176, `carga de la esfera móvil: ×${r1(v.q)}`, 's ta') + K.l(CD.qx, CD.qy, CD.qx + (p.qmax - 1) * CD.qu, CD.qy, 'lm gr');
      for (let q = 1; q <= p.qmax; q++) s += K.l(CD.qx + (q - 1) * CD.qu, CD.qy - 4, CD.qx + (q - 1) * CD.qu, CD.qy + 4, 'lm') + K.t(CD.qx + (q - 1) * CD.qu, CD.qy + 24, q, 's tm');
      return s;
    },
    aviso: (v, p) => (v.d === 1 ? 'La fuerza puede dar, pero la esfera sigue donde estaba: el enunciado pide dejarla más lejos y compensar con la carga.'
      : igual(v.q, p.k * v.d) ? 'Compensaste la distancia una sola vez. Al alejarla, la fuerza se divide entre la distancia multiplicada por sí misma.'
        : 'Haz un cambio a la vez: mira en cuánto queda la fuerza solo por alejarla (la distancia cuenta dos veces) y luego cuántas veces hay que agrandarla con la carga.'),
    bien: (v, p) => `A ${v.d} cuadros la fuerza cae a ${p.F0} ÷ ${v.d * v.d} = ${r2(p.F0 / (v.d * v.d))}. Para llegar a ${p.k * p.F0} hay que multiplicarla por ${v.q}: la carga, ${v.q} veces mayor.`,
    lee: (v, p) => `$${p.F0} \\times \\tfrac{${v.q}}{${v.d} \\times ${v.d}} = ${r1(cdF(v, p))}$`,
  });

  // Los anillos que flotan: imanes de anillo ensartados en un palo. El de la base está fijo con el norte arriba. Se voltean los
  // otros tres para que cada uno flote sobre el de abajo. Al soltarlos, flotan o se pegan.
  const AN = { ys: [156, 112, 68], base: 200, lx: 250 };
  const anFlota = v => { const s = [0, ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)]; return [1, 2, 3].map(i => s[i] !== s[i - 1]); };   // caras enfrentadas iguales
  const anillo = (K, y, s) => K.r(135, y - 12, 70, 12, s ? 'fa' : 'ff', 3) + K.r(135, y, 70, 12, s ? 'ff' : 'fa', 3) + K.t(170, y - 2, s ? 'S' : 'N', 's') + K.t(170, y + 10, s ? 'N' : 'S', 's');
  XG.ensayo('electrico-anillos-flotan', {
    guia: [['drag', 'Desliza la palanca de cada anillo para voltearlo y toca ▶: se sueltan los tres.', ARR]],
    pie: 'Voltea los anillos con sus palancas y suéltalos.', alto: () => 232, ms: 1500, intentos: 2,
    lanza: () => [60, 60],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AN.lx + v[k] * 40, AN.ys[i]], de: x => (x - AN.lx) / 40 })),
    logra: v => anFlota(v).every(Boolean),
    resultado: v => { const n = anFlota(v).filter(Boolean).length; return n === 3 ? 'Los tres anillos quedaron flotando, cada uno sobre el de abajo.' : `${n === 0 ? 'No flotó ninguno' : n === 1 ? 'Flotó 1 anillo' : 'Flotaron 2 anillos'}: los demás se pegaron al de abajo.`; },
    sol: () => ({ a: 1, b: 0, c: 1 }), texto: () => 'sur arriba, norte arriba y sur arriba, contando desde abajo',
    aviso: () => 'Un anillo flota solo si su cara de abajo es del mismo polo que la cara de arriba del que tiene debajo. Y al voltearlo, su cara de arriba también cambia.',
    bien: () => 'En cada pareja quedan enfrentados polos iguales: N con N, S con S y N con N. Como cada imán tiene los dos polos, los anillos van alternados.',
    dib(v, K, p, t, mem) {
      const s3 = [ent(v.a, 0, 1), ent(v.b, 0, 1), ent(v.c, 0, 1)], fl = anFlota(v), u = suave(lim(t * 1.4, 0, 1));
      let s = K.r(166, 40, 8, 172, 'fz', 3) + K.r(120, 212, 100, 8, 'fz', 3) + anillo(K, AN.base, 0) + K.t(126, AN.base + 4, 'fijo', 's tm', 'end');
      s += K.t(170, 26, 'N y S: los polos de cada cara', 's tm');
      let y = AN.base;
      s3.forEach((q, i) => {
        y -= fl[i] ? 40 : 24;
        const ya = AN.ys[i] + (y - AN.ys[i]) * (t > 0 ? u : 0);
        s += anillo(K, ya, q);
        if (t >= 1) s += K.t(126, ya + 4, fl[i] ? 'flota' : 'se pegó', `s ${fl[i] ? 'to' : 'tf'}`, 'end');
        if (t <= 0) s += K.l(AN.lx, AN.ys[i], AN.lx + 40, AN.ys[i], 'lm gr') + K.t(AN.lx + 20, AN.ys[i] - 16, `${q ? 'S' : 'N'} arriba`, 's ta');
      });
      mem.rastros.forEach((q, j) => { const f2 = anFlota(q.v).filter(Boolean).length; s += K.t(12, 190 + j * 14, `${['a', 'b', 'c'].map(k => (ent(q.v[k], 0, 1) ? 'S' : 'N')).join(' ')}: ${f2} flotan`, 's tm', 'start'); });
      return s;
    },
  });

  // El electroimán de la feria: núcleo, vueltas y pilas para levantar un número exacto de clips. Sin hierro adentro casi no
  // atrae; vueltas y pilas multiplican. Al cerrar el interruptor, los clips suben.
  const GR = { vx: 30, vu: 24, px: 200, pu: 40, y: 178, nx: 60, ny: 218 };
  const grClips = (v, p) => (ent(v.c, 0, 1) ? Math.round(v.b * v.n / p.por) : 0);
  XG.ensayo('electrico-grua-clips', {
    guia: [['drag', 'Desliza núcleo, vueltas y pilas, y toca ▶: se cierra el interruptor y suben los clips.', ARR]],
    pie: 'Escoge núcleo, vueltas y pilas, y cierra el interruptor.', alto: () => 236, ms: 1600,
    lanza: () => [298, 214],
    ini: () => ({ n: 10, b: 1, c: 0 }),
    asas: p => [{ k: 'n', min: 10, max: p.maxN, paso: 10, cara: XG.asa.h, teclaH: true, en: v => [GR.vx + (v.n / 10 - 1) * GR.vu, GR.y], de: x => ((x - GR.vx) / GR.vu + 1) * 10 },
      { k: 'b', min: 1, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.px + (v.b - 1) * GR.pu, GR.y], de: x => (x - GR.px) / GR.pu + 1 },
      { k: 'c', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [GR.nx + v.c * 60, GR.ny], de: x => (x - GR.nx) / 60 }],
    logra: (v, p) => v.c === 1 && igual(v.b * v.n / p.por, p.meta),
    resultado: (v, p) => { const k = grClips(v, p); return !ent(v.c, 0, 1) ? 'Con el palo de madera no levantó ningún clip: sin hierro adentro, la bobina casi no atrae.'
      : `Levantó ${k} ${k === 1 ? 'clip' : 'clips'}: ${k === p.meta ? 'justo lo pedido.' : k > p.meta ? 'se pasó de fuerza.' : 'le faltó fuerza.'}`; },
    sol: p => ({ n: p.meta * p.por / 2, b: 2, c: 1 }), texto: p => `núcleo de hierro y, por ejemplo, 2 pilas con ${p.meta * p.por / 2} vueltas`,
    aviso: (v, p) => (!ent(v.c, 0, 1) ? 'La bobina sola atrae muy poco: el hierro de adentro es el que se vuelve un imán fuerte mientras pasa la corriente.'
      : `Con 1 pila, cada ${p.por} vueltas levantan 1 clip, y cada pila más multiplica la corriente: las vueltas entre ${p.por}, por las pilas, deben dar lo pedido.`),
    bien: (v, p) => `${v.n} vueltas ÷ ${p.por} × ${v.b} ${v.b === 1 ? 'pila' : 'pilas'} = ${p.meta} clips, con hierro adentro. Al abrir el interruptor se caen todos: es un imán que se apaga.`,
    dib(v, K, p, t, mem) {
      const c = ent(v.c, 0, 1), b = ent(v.b, 1, 3), n = Math.round(v.n), k = Math.min(18, grClips(v, p)), nl = Math.max(2, Math.round(v.n / 5)), u = suave(lim(t * 1.5, 0, 1));
      let s = K.t(326, 20, `meta: ${p.meta} clips`, 's tg', 'end') + K.r(70, 52, 170, 14, c ? 'fz' : 'fg', 4);
      for (let i = 0; i < nl; i++) { const x = 92 + i * 126 / (nl - 1); s += K.l(x, 48, x - 4, 70, 'la'); }
      s += K.pl([[92, 48], [92, 36], [256, 36]], 'lm');
      for (let i = 0; i < b; i++) s += K.r(258 + i * 22, 30, 18, 12, 'fz', 2) + K.r(276 + i * 22, 33, 3, 6, 'fk', 1);
      for (let j = 0; j < 18; j++) {
        const x = 74 + (j % 6) * 12, y0 = 132 + Math.floor(j / 6) * 8, y1 = 70 + Math.floor(j / 6) * 8;
        s += K.r(x, j < k && t > 0 ? y0 + (y1 - y0) * u : y0, 10, 5, 'fa', 2);
      }
      s += K.t(190, 144, 'clips', 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.t(12, 20 + j * 13, `${grClips(q.v, p)} clips`, 's tm', 'start'); });
      if (t >= 1) s += K.r(196, 92, 134, 22, c && igual(v.b * v.n / p.por, p.meta) ? 'bien' : 'mal', 4) + K.t(263, 107, `levantó ${k} ${k === 1 ? 'clip' : 'clips'}`, 's');
      s += K.t(90, 164, `${n} vueltas`, 's ta') + K.l(GR.vx, GR.y, GR.vx + (p.maxN / 10 - 1) * GR.vu, GR.y, 'lm gr');
      for (let q = 0; q < p.maxN / 10; q++) s += K.l(GR.vx + q * GR.vu, GR.y - 4, GR.vx + q * GR.vu, GR.y + 4, 'lm');
      s += K.t(240, 164, `${b} ${b === 1 ? 'pila' : 'pilas'}`, 's ta') + K.l(GR.px, GR.y, GR.px + 2 * GR.pu, GR.y, 'lm gr');
      for (let q = 0; q < 3; q++) s += K.l(GR.px + q * GR.pu, GR.y - 4, GR.px + q * GR.pu, GR.y + 4, 'lm');
      s += K.t(90, 204, `núcleo: ${c ? 'puntilla de hierro' : 'palo de madera'}`, 's ta') + K.l(GR.nx, GR.ny, GR.nx + 60, GR.ny, 'lm gr') + K.l(GR.nx, GR.ny - 4, GR.nx, GR.ny + 4, 'lm') + K.l(GR.nx + 60, GR.ny - 4, GR.nx + 60, GR.ny + 4, 'lm');
      return s;
    },
  });

  // Inducción: tres montajes con imán y bobina frente al de referencia. Se predice el brillo de cada bombillo. El imán quieto
  // no induce nada, por fuerte que sea; rapidez y fuerza del imán multiplican.
  const IN = { ys: [86, 138, 190], sx: 244, su: 20 };
  const inReal = (p, i) => p.casos[i].f * p.casos[i].r;
  const montaje = (K, y, fu, r, T, b) => {
    const mx = 84 + Math.sin(T * 2.2 * r) * 12, h = fu > 1 ? 14 : 8;
    let s = (b > 0 ? K.c(10, y, 4 + b * 1.3, 'fG') : K.c(10, y, 5, 'fz')) + K.r(22, y - 12, 46, 24, 'fn', 4);
    for (let x = 28; x <= 62; x += 7) s += K.l(x, y - 12, x, y + 12, 'la');
    return s + K.r(mx - 16, y - h / 2, 32, h, fu > 1 ? 'fF' : 'ff', 2);
  };
  XG.tacto('electrico-induce-brillo', {
    guia: [['drag', 'Desliza cada corredera hasta el brillo que tendrá el bombillo de ese montaje.', ARR]],
    pie: 'Desliza las tres correderas de brillo.', alto: () => 236, vive: true, ms: 1300,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [IN.sx + v[k] * IN.su, IN.ys[i]], de: x => (x - IN.sx) / IN.su })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => v[k] === inReal(p, i)),
    sol: p => ({ a: inReal(p, 0), b: inReal(p, 1), c: inReal(p, 2) }), texto: p => `brillos ${inReal(p, 0)}, ${inReal(p, 1)} y ${inReal(p, 2)}`,
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0;
      let s = montaje(K, 34, 1, 1, T, 1) + K.t(114, 30, 'referencia:', 's tm', 'start') + K.t(114, 44, 'entra y sale a paso lento', 's tm', 'start') + K.t(326, 22, 'brillo 1', 's tg', 'end');
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = IN.ys[i], cs = p.casos[i], real = inReal(p, i);
        s += montaje(K, y, cs.f, cs.r, T, f ? real * f : 0) + K.t(114, y - 3, cs.t[0], 's', 'start') + K.t(114, y + 11, cs.t[1], 's', 'start');
        s += K.l(IN.sx, y, IN.sx + p.max * IN.su, y, 'lm gr') + K.t(IN.sx + p.max * IN.su / 2, y - 18, `brillo ${r1(v[k])}`, 's ta');
        for (let q = 0; q <= p.max; q++) s += K.l(IN.sx + q * IN.su, y - 4, IN.sx + q * IN.su, y + 4, 'lm');
        if (f) s += K.f(f, K.c(IN.sx + real * IN.su, y + 12, 4, v[k] === real ? 'fo' : 'fF'));
      });
      return s;
    },
    aviso: (v, p) => { const i = ['a', 'b', 'c'].findIndex((k, j) => v[k] !== inReal(p, j)), cs = p.casos[Math.max(0, i)]; return cs.r === 0 ? 'Un imán quieto no cambia nada dentro de la bobina, por fuerte que sea: sin cambio no aparece corriente y el bombillo no prende.'
      : cs.f > 1 && cs.r > 1 ? 'Ahí cambian dos cosas a la vez, y cada una multiplica por su cuenta: aplica primero un doble y, sobre ese resultado, el otro.'
        : 'Cuanto más rápido cambia el campo dentro de la bobina, más corriente aparece, en la misma proporción.'; },
    bien: () => 'Quieto: nada cambia en la bobina y no hay corriente, aunque el imán sea fuerte. Doble de rápido: doble brillo. Doble y doble: cuatro veces.',
  });

  // Las tres brújulas (va al gimnasio): frente al polo norte, frente al polo sur y debajo del centro de un imán de barra. Se gira
  // la punta de cada aguja. Al comprobar se dibujan las líneas del campo: salen del norte y entran por el sur.
  const BR = { c: [[290, 110], [50, 110], [170, 186]], r: 22, sol: [0, 0, 4] };
  XG.tacto('electrico-brujulas-iman', {
    guia: [['turn', 'Gira la punta de cada aguja hacia donde la deja el campo del imán en ese lugar.', {}]],
    pie: 'Gira la punta de las tres agujas.', alto: () => 232, ms: 1500,
    ini: () => ({ a: 2, b: 2, c: 2 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 7, paso: 1, en: v => { const g = v[k] * Math.PI / 4; return [BR.c[i][0] + BR.r * Math.cos(g), BR.c[i][1] - BR.r * Math.sin(g)]; },
      de: (x, y) => { const g = Math.atan2(BR.c[i][1] - y, x - BR.c[i][0]) * 4 / Math.PI; return ((Math.round(g) % 8) + 8) % 8; } })),
    ok: v => v.a === 0 && v.b === 0 && v.c === 4,
    sol: () => ({ a: 0, b: 0, c: 4 }), texto: () => 'las dos de los polos apuntan a la derecha; la de abajo, a la izquierda',
    dib(v, K, p, f) {
      let s = K.t(170, 18, 'la punta de cada aguja es su polo norte', 's tm') + K.r(120, 96, 50, 28, 'fa', 3) + K.r(170, 96, 50, 28, 'ff', 3) + K.t(145, 115, 'S', 's') + K.t(195, 115, 'N', 's');
      if (f) {
        [-1, 1].forEach(q => { const pts = []; for (let g = 0; g <= 180; g += 12) pts.push([170 + 78 * Math.cos(g * Math.PI / 180), 110 + q * (14 + 50 * Math.sin(g * Math.PI / 180))]); s += K.f(f, K.pl(pts, 'lo d') + K.ar(176, 110 + q * 64, 162, 110 + q * 64, 'lo')); });
        s += K.f(f, K.ar(224, 110, 262, 110, 'lo') + K.ar(84, 110, 116, 110, 'lo'));
      }
      ['a', 'b', 'c'].forEach((k, i) => {
        const [cx, cy] = BR.c[i], g = v[k] * Math.PI / 4, dx = Math.cos(g), dy = -Math.sin(g);
        s += K.c(cx, cy, BR.r + 6, f ? (igual(v[k], BR.sol[i]) ? 'fo' : 'ff') : 'fc') + K.l(cx - dx * 16, cy - dy * 16, cx, cy, 'lm gr') + K.l(cx, cy, cx + dx * (BR.r - 2), cy + dy * (BR.r - 2), 'lf gr') + K.c(cx, cy, 3, 'fk');
      });
      return s + K.t(286, 70, 'frente al norte', 's tm') + K.t(50, 70, 'frente al sur', 's tm') + K.t(170, 228, 'debajo del centro', 's tm');
    },
    aviso: v => (v.a !== 0 ? 'Frente al polo norte del imán, el polo norte de la aguja es repelido: la punta no puede mirar hacia el imán.'
      : v.b !== 0 ? 'Frente al polo sur, la punta de la aguja (su polo norte) es atraída: mira hacia el imán, no hacia afuera.'
        : 'Por fuera del imán las líneas del campo van del polo norte al polo sur, también por debajo: la punta de la aguja sigue ese sentido.'),
    bien: () => 'El campo sale del polo norte y entra por el sur: frente al norte la punta se aleja del imán, frente al sur mira hacia él y por debajo va del norte al sur.',
  });

  // En movimiento (va al gimnasio): se arrastra la esfera móvil por la regla y, al soltarla, el medidor marca la fuerza con que
  // la repele la esfera fija. La distancia cuenta al cuadrado.
  const SQ = { x0: 30, u: 20, y: 120 };
  const sqF = (t, x) => t.F0 * (t.k || 1) * (t.d0 / x) * (t.d0 / x);
  XG.suelta('electrico-suelta-carga', {
    guia: [['drag', 'Arrastra la esfera por la regla y suéltala: el medidor marca la fuerza a esa distancia.', ARR]],
    alto: 214, ms: 1400, pie: 'Arrastra la esfera y suéltala.',
    asa: t => ({ min: 1, max: 14, paso: 1, ini: t.d0, cara: XG.asa.h, en: x => [SQ.x0 + x * SQ.u, SQ.y], de: px => (px - SQ.x0) / SQ.u }),
    meta: t => t.d,
    dib(t, x, K, p, f) {
      const F = sqF(t, x), px = SQ.x0 + x * SQ.u, r = (t.k || 1) > 1 ? 13 : 10, len = lim(Math.sqrt(F) * 3, 4, 60) * f;
      let s = K.r(96, 10, 236, 46, 'fc', 6) + K.t(104, 28, `a ${t.d0} cm se repelen con fuerza ${t.F0}`, 's', 'start') + K.t(104, 46, `meta: fuerza ${t.F}${(t.k || 1) > 1 ? ` · carga móvil ×${t.k}` : ''}`, 's tg', 'start');
      s += K.l(SQ.x0, SQ.y + 12, SQ.x0, 160, 'lm') + K.c(SQ.x0, SQ.y, 12, 'fA') + K.t(SQ.x0, SQ.y + 5, '+', 's tc') + K.l(SQ.x0, 160, SQ.x0 + 14 * SQ.u, 160, 'lm');
      for (let d = 0; d <= 14; d++) s += K.l(SQ.x0 + d * SQ.u, 156, SQ.x0 + d * SQ.u, 164, 'lm') + (d % 2 ? '' : K.t(SQ.x0 + d * SQ.u, 178, d, 's tm'));
      s += K.t(332, 194, 'cm', 's tm', 'end') + K.c(px, SQ.y, r, 'ff') + K.t(px, SQ.y + 5, '+', 's');
      if (f > 0) s += K.ar(Math.min(px + r, 322), SQ.y, Math.min(px + r + len, 332), SQ.y, 'la');
      if (f >= 1) s += K.r(100, 186, 140, 22, x === t.d ? 'bien' : 'mal', 4) + K.t(170, 201, `fuerza: ${r1(F)}`, 's');
      return s;
    },
    falla: (t, x) => `A ${x} cm la fuerza queda en ${r1(sqF(t, x))}: ${sqF(t, x) > t.F ? 'todavía es mayor' : 'quedó menor'} que la pedida. La distancia cuenta multiplicada por sí misma.`,
    cuenta: t => t.cuenta,
  });

  return {};
})();
;
//#archivo js/games/cn-cts.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-cts» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNCTS = (() => {
  const R = Math.round, cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const r1 = x => Math.round(x * 10) / 10;
  const idx = (x, n) => cl(R(x), 0, n - 1);
  const bio = (x, y, s, nombre, o) => (typeof BIO !== 'undefined' && BIO[nombre] && s > 0.02 ? `<g data-bio="1">${BIO.en(x, y, s, nombre, o)}</g>` : '');
  const G = txt => [['drag', txt, { tile: '●', slot: 'ahí' }]];
  const pt = (K, x, y, cls, r = 2.5) => `<circle class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  const aro = (K, x, y, r, cls = 'lg') => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  const sello = (K, x, y, w, ok, txt) => K.r(x - w / 2, y - 15, w, 22, ok ? 'bien' : 'mal', 5) + K.t(x, y, txt, 's');

  // ══ icf-cn-cts-1 · Salud y tecnología ══

  // 1 · El botiquín (ensayo): tres personas y, para cada una, tres salidas (solo reposo, antibiótico, vacuna). Al lanzar se ve
  // qué les pasa a los microbios: el antibiótico solo acaba con las bacterias y la vacuna solo sirve antes del contagio.
  const BO = { x: [108, 198, 288], y: v => 186 - v * 24, op: ['solo reposo', 'antibiótico', 'vacuna'] };
  const boBien = c => (c.sano ? 2 : c.bac ? 1 : 0);
  const boFin = (c, o) => (c.sano ? (o === 2 ? 'protegido' : 'se contagia') : c.bac ? (o === 1 ? 'sana' : 'no sana') : (o === 0 ? 'se recupera' : o === 1 ? 'sigue igual' : 'llegó tarde'));
  const boOk = (v, p) => p.casos.every((c, i) => idx(v['c' + i], 3) === boBien(c));
  const boMal = (c, o) => {
    if (c.bac) return o === 2 ? 'Una vacuna prepara las defensas antes de la infección: a una herida que ya está infectada no la cura.' : 'Esa herida la infectan bacterias, células vivas que se siguen dividiendo: el reposo solo no las frena.';
    if (c.sano) return o === 1 ? 'El sarampión es de virus: un antibiótico no lo detiene, ni antes ni después del contagio.' : 'Al niño sano todavía se le pueden preparar las defensas: sin nada, el virus lo encuentra desprevenido.';
    return o === 1 ? 'La gripa la causa un virus y el antibiótico solo ataca bacterias: al virus no le hace nada y, de paso, favorece a las bacterias resistentes.' : 'La vacuna enseña a las defensas antes del contagio: a quien ya está enfermo no lo cura.';
  };
  XG.ensayo('cts-botiquin', {
    guia: G('Sube o baja la ficha de cada persona hasta lo que le sirve. Luego toca ▶ y mira qué pasa.'),
    pie: 'Escoge qué recibe cada persona y lanza.', alto: () => 262, ms: 2600, lanza: () => [312, 238],
    ini: p => Object.fromEntries(p.casos.map((_, i) => ['c' + i, 0])),
    asas: p => p.casos.map((_, i) => ({ k: 'c' + i, min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [BO.x[i], BO.y(v['c' + i])], de: (x, y) => (186 - y) / 24 })),
    logra: (v, p) => boOk(v, p),
    resultado: (v, p) => p.casos.map((c, i) => `${c.c}: ${boFin(c, idx(v['c' + i], 3))}`).join('. ') + '.',
    sol: p => Object.fromEntries(p.casos.map((c, i) => ['c' + i, boBien(c)])),
    texto: p => p.casos.map(c => `${c.c.toLowerCase()}: ${BO.op[boBien(c)]}`).join('; '),
    aviso(v, p) { const i = p.casos.findIndex((c, j) => idx(v['c' + j], 3) !== boBien(c)); return i < 0 ? 'Cada remedio sirve para una sola cosa.' : boMal(p.casos[i], idx(v['c' + i], 3)); },
    bien: () => 'Antibiótico para la bacteria, vacuna antes de que llegue el virus y, para la gripa que ya empezó, reposo: cada remedio sirve para lo suyo.',
    lee: () => '',
    dib(v, K, p, t, mem) {
      const u = suave(t);
      let s = '';
      BO.op.forEach((o, i) => { s += K.t(8, BO.y(i) + 4, o, 's tm', 'start') + K.l(84, BO.y(i), 312, BO.y(i), 'ls d'); });
      p.casos.forEach((c, i) => {
        const cx = BO.x[i], o = idx(v['c' + i], 3);
        s += K.t(cx, 14, c.n, 's') + K.t(cx, 28, c.m, 's tm');
        if (c.sano && o === 2 && t > 0) s += K.f(u, K.arc(cx - 8, 62, 24, -65, 65, 'lo gr'));
        s += bio(cx - 8, 62, 1.1, 'persona');
        for (let q = 0; q < 6; q++) {
          const my = 44 + q * 6.5, mx = cx + 22 + (q % 2) * 9;
          if (c.sano) { const lejos = o === 2 ? 1 - u * 0.25 : 1 - u; s += pt(K, lerp(cx + 6, cx + 30, lejos) + (q % 2) * 7, my, 'fv', 2.6 * (o === 2 ? 1 - u * 0.6 : 1)); }
          else if (c.bac) s += bio(mx, my, 0.24 * (o === 1 ? 1 - u : 1 + u * 0.3), 'bacteria') || pt(K, mx, my, 'fo', 3 * (o === 1 ? 1 - u : 1));
          else s += pt(K, mx, my, 'fv', 2.6 * (o === 0 ? 1 - u * 0.85 : 1));
        }
        s += K.l(cx, BO.y(0), cx, BO.y(2), 'lm gr');
        if (t >= 1) s += sello(K, cx, 110, 86, o === boBien(c), boFin(c, o));
      });
      mem.rastros.forEach((r, j) => { s += K.t(8, 236 + j * 12, `intento ${j + 1}: ${p.casos.filter((c, i) => idx(r.v['c' + i], 3) === boBien(c)).length} de ${p.casos.length} bien`, 's tm', 'start'); });
      return s;
    },
  });

  // 2 · Quedan las resistentes (tacto, viva): cien bacterias, unas pocas ya resistentes. El antibiótico mata a casi todas las
  // sensibles y las que quedan se multiplican por igual. Se marca cuántas de cada cien resistirán; al comprobar, se ve.
  const qrFin = p => { const viv = 100 - p.res - p.mata; return { viv, fin: R(100 * p.res / (p.res + viv)) }; };
  XG.tacto('cts-quedan-resistentes', {
    guia: G('Arrastra la ficha de la barra hasta cuántas de cada 100 bacterias serán resistentes al final.'),
    pie: 'Marca cuántas de cada 100 serán resistentes.', alto: () => 248, vive: true, ms: 2800,
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 2.8, 226], de: x => (x - 30) / 2.8 }],
    ok: (v, p) => v.n === qrFin(p).fin,
    sol: p => ({ n: qrFin(p).fin }),
    texto: p => { const q = qrFin(p); return `${q.fin} de cada 100: quedan ${p.res} resistentes entre ${p.res + q.viv} sobrevivientes`; },
    vivo: v => `Tu marca: ${v.n} resistentes de cada 100`,
    aviso(v, p) {
      const q = qrFin(p);
      if (v.n === p.res || v.n < p.res + 3) return 'Las resistentes son las mismas solo mientras nadie se multiplica: como murieron casi todas las sensibles, ahora son una parte mucho mayor de las que quedan.';
      return v.n < q.fin ? 'Quedaron vivas pocas bacterias y buena parte de ellas resiste: compara las resistentes con las sobrevivientes, no con las 100 del comienzo.' : 'No todas las sensibles murieron: las que quedaron también se multiplican. Compara las resistentes con todas las sobrevivientes.';
    },
    bien(v, p) { const q = qrFin(p); return `Sobrevivieron ${q.viv} sensibles y ${p.res} resistentes: ${p.res} de ${p.res + q.viv} es ${q.fin} de cada 100. El antibiótico no creó resistentes: mató a las demás.`; },
    lee(v, p) { return `al final: ${qrFin(p).fin} resistentes de cada 100`; },
    dib(v, K, p, f, mem) {
      const q = qrFin(p), a = cl(f / 0.45, 0, 1), b = cl((f - 0.55) / 0.45, 0, 1), ok = R(v.n) === q.fin;
      let s = K.r(92, 8, 156, 152, 'fc', 14) + pt(K, 16, 40, 'fF', 4) + K.t(26, 44, 'resistente', 's tm', 'start') + pt(K, 16, 60, 'fa', 4) + K.t(26, 64, 'sensible', 's tm', 'start');
      for (let i = 0; i < 100; i++) {
        const o = (i * 37) % 100, w = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.2 + i) * 0.8, x = 103 + (i % 10) * 15 + w, y = 18 + Math.floor(i / 10) * 15 - w;
        if (o < p.res + q.viv) s += pt(K, x, y, o < p.res ? 'fF' : 'fa', 4);
        else if (b > 0) s += pt(K, x, y, o < q.viv + q.fin ? 'fF' : 'fa', 4 * b);
        else s += pt(K, x, y, 'fa', 4 * (1 - a));
      }
      if (f > 0 && f < 1) s += K.t(170, 182, f < 0.5 ? 'pasa el antibiótico…' : 'las que quedan se multiplican…', 's tm');
      if (f >= 1) s += sello(K, 170, 182, 216, ok, `quedaron ${q.fin} resistentes de cada 100`);
      s += K.t(170, 206, `tu marca: ${K.n(v.n)} de cada 100`, 's') + K.l(30, 226, 310, 226, 'lm gr');
      for (let g = 0; g <= 100; g += 25) s += K.l(30 + g * 2.8, 222, 30 + g * 2.8, 230, 'lm');
      return s;
    },
  });

  // 3 · Más enfermos y menos riesgo (tacto): 400 vacunados y 40 sin vacunar, dibujados persona por persona. Se mueven los
  // enfermos vacunados hasta que sean más que los otros y, aun así, su riesgo sea varias veces menor.
  const rmOk = (v, p) => v.c > p.casos && v.c * p.sin * p.veces === p.casos * p.vac;
  XG.tacto('cts-riesgo-mas-casos', {
    guia: G('Arrastra la ficha: cambia cuántos vacunados se enferman. Al comprobar se ven los dos riesgos.'),
    pie: 'Mueve los enfermos vacunados.', alto: () => 244, ms: 1500,
    ini: () => ({ c: 0 }),
    asas: () => [{ k: 'c', min: 0, max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [20 + v.c * 7.5, 222], de: x => (x - 20) / 7.5 }],
    ok: (v, p) => rmOk(v, p),
    sol: p => ({ c: p.casos * p.vac / (p.sin * p.veces) }),
    texto: p => { const c = p.casos * p.vac / (p.sin * p.veces); return `${c} enfermos de ${p.vac}: ${r1(c * 100 / p.vac)} por cada 100, frente a ${r1(p.casos * 100 / p.sin)} por cada 100`; },
    vivo: v => `enfermos vacunados: ${v.c}`,
    aviso(v, p) {
      if (v.c <= p.casos) return 'Así no hay más enfermos vacunados que sin vacunar: el caso que se pide es justo el que parece darle la razón a la frase.';
      return v.c * p.sin * p.veces > p.casos * p.vac ? `Con ${v.c} enfermos de ${p.vac}, el riesgo de los vacunados no alcanza a ser ${p.veces} veces menor: pasa cada grupo a «por cada 100» y compara.` : `El riesgo de los vacunados te quedó más de ${p.veces} veces menor: pasa cada grupo a «por cada 100» y compara.`;
    },
    bien: (v, p) => `${v.c} de ${p.vac} son ${r1(v.c * 100 / p.vac)} por cada 100; ${p.casos} de ${p.sin} son ${r1(p.casos * 100 / p.sin)} por cada 100. Hay más enfermos vacunados, pero su riesgo es ${p.veces} veces menor: el grupo era mucho más grande.`,
    lee: (v, p) => `${r1(v.c * 100 / p.vac)} y ${r1(p.casos * 100 / p.sin)} por cada 100`,
    dib(v, K, p, f) {
      const c = R(v.c), ok = rmOk({ c }, p);
      let s = K.t(114, 16, `vacunados: ${p.vac}`, 's') + K.t(282, 16, `sin vacunar: ${p.sin}`, 's');
      for (let i = 0; i < p.vac; i++) s += pt(K, 18 + (i % 25) * 8, 34 + Math.floor(i / 25) * 8, (i * 149) % p.vac < c ? 'fF' : 'fa');
      for (let i = 0; i < p.sin; i++) s += pt(K, 266 + (i % 5) * 8, 34 + Math.floor(i / 5) * 8, (i * 7) % p.sin < p.casos ? 'fF' : 'fa');
      s += K.t(114, 176, `enfermos: ${c}`, 's') + K.t(282, 110, `enfermos: ${p.casos}`, 's');
      s += K.f(f, K.t(114, 192, `${r1(c * 100 / p.vac)} por cada 100`, 's tg') + K.t(282, 126, `${r1(p.casos * 100 / p.sin)} por cada 100`, 's tg'));
      if (f >= 1) s += sello(K, 282, 160, 98, ok, ok ? `${p.veces} veces menor` : 'no cumple');
      s += K.l(20, 222, 320, 222, 'lm gr');
      for (let g = 0; g <= 40; g += 10) s += K.l(20 + g * 7.5, 218, 20 + g * 7.5, 226, 'lm');
      return s;
    },
  });

  // 4 · Ver por dentro (tacto): tres pacientes esperan; cada uno se lleva hasta la máquina que muestra lo que hay que ver
  // (rayos X, ecografía o resonancia). Al comprobar, cada carril dice si esa técnica servía.
  const VP = { y: [64, 108, 152], mx: [110, 200, 290], nom: ['rayos X', 'ecografía', 'resonancia'] };
  const vpX = v => (v < 1 ? 28 + v * 82 : 110 + (v - 1) * 90);
  const vpMal = (meta, o) => {
    if (o === 0) return 'Falta llevar a alguien a su máquina: cada paciente necesita la técnica que muestra lo que hay que ver.';
    if (meta === 1) return 'Para saber si un hueso se rompió sirve la técnica cuya energía atraviesa la carne y se detiene en el hueso.';
    if (meta === 2) return o === 1 ? 'Los rayos X llevan energía que puede dañar el ADN: en un embarazo se evitan si hay otra forma de mirar.' : 'Para ver a un bebé antes de nacer basta la técnica más sencilla y segura, la que trabaja con sonido.';
    return 'Un ligamento es tejido blando: los rayos X lo atraviesan casi sin mostrarlo y el sonido no llega bien. Busca la técnica que retrata tejidos blandos con imanes.';
  };
  XG.tacto('cts-ver-por-dentro', {
    guia: G('Arrastra a cada paciente por su carril hasta la máquina que muestra lo que hay que ver.'),
    pie: 'Lleva a cada paciente a su máquina.', alto: () => 236, ms: 1300,
    ini: p => Object.fromEntries(p.pac.map((_, i) => ['m' + i, 0])),
    asas: p => p.pac.map((_, i) => ({ k: 'm' + i, min: 0, max: 3, paso: 1, teclaH: true, en: v => [vpX(v['m' + i]), VP.y[i]], de: x => (x < 110 ? (x - 28) / 82 : 1 + (x - 110) / 90),
      cara: (x, y) => `<g class="xp-tok"><circle cx="${R(x)}" cy="${R(y)}" r="14"/></g>` + bio(x, y + 2, 0.6, 'persona') })),
    ok: (v, p) => p.pac.every((c, i) => v['m' + i] === c[1]),
    sol: p => Object.fromEntries(p.pac.map((c, i) => ['m' + i, c[1]])),
    texto: p => p.pac.map(c => `${c[0].split(':')[0]}: ${VP.nom[c[1] - 1]}`).join('; '),
    aviso(v, p) { const i = p.pac.findIndex((c, j) => v['m' + j] !== c[1]); return i < 0 ? 'Cada técnica muestra algo distinto.' : vpMal(p.pac[i][1], idx(v['m' + i], 4)); },
    bien: () => 'Rayos X para el hueso, sonido para el bebé e imanes para el tejido blando: cada técnica ve algo distinto y tiene su cuidado.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = '';
      VP.mx.forEach((x, j) => {
        s += K.l(x, 50, x, 172, 'ls d') + K.t(x, 228, VP.nom[j], 's');
        if (j === 0) s += K.r(x - 15, 182, 30, 28, 'fz', 3) + K.l(x - 8, 204, x + 8, 188, 'la gr') + pt(K, x - 8, 204, 'fc', 3.4) + pt(K, x + 8, 188, 'fc', 3.4);
        else if (j === 1) s += pt(K, x - 12, 196, 'fA', 4) + K.arc(x - 12, 196, 9, -50, 50, 'la') + K.arc(x - 12, 196, 16, -50, 50, 'la') + K.arc(x - 12, 196, 23, -50, 50, 'la');
        else s += pt(K, x, 196, 'fa', 15) + pt(K, x, 196, 'fc', 7);
      });
      p.pac.forEach((c, i) => {
        const y = VP.y[i], o = v['m' + i], px = vpX(o), bien = R(o) === c[1];
        s += K.t(14, y - 19, c[0], 's', 'start') + K.l(28, y, 290, y, 'lm') + pt(K, px, y, 'fa', 11);
        if (f >= 1) s += K.r(px - 17, y - 17, 34, 34, bien ? 'bien' : 'mal', 8);
        s += K.f(f, K.t(326, y - 19, bien ? 'se ve bien' : 'no es la indicada', `s ${bien ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
  });

  // 5 · Dos pueblos y pocas dosis (tacto): en cada pueblo ronda un microbio distinto. Se reparten las dosis; al comprobar,
  // el brote corre en los dos. El más contagioso pide más vacunados: repartir por igual no sirve.
  const DP = { x0: [33, 199], ord: Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 61 + 13) % 100) - ((b * 61 + 13) % 100)) };
  const dpFrena = (r0, v) => r0 * (100 - v) <= 100;
  const dpEnf = (r0, v, g) => { const re = r0 * (100 - v) / 100; let n = 0; for (let k = 0; k <= g; k++) n += Math.pow(re, k); return Math.min(R(100 - v), R(n)); };
  const dpOk = (v, p) => dpFrena(p.pueblos[0].r0, v.a) && dpFrena(p.pueblos[1].r0, v.b) && v.a + v.b <= p.dosis;
  XG.tacto('cts-dos-pueblos', {
    guia: G('Arrastra las dos fichas: reparte las dosis entre los pueblos. El brote corre al comprobar.'),
    pie: 'Reparte las dosis entre los dos pueblos.', alto: () => 256, ms: 2400,
    ini: p => ({ ...p.ini }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 100, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [DP.x0[i] + v[k] * 1.08, 190], de: x => (x - DP.x0[i]) / 1.08, limita: v => v.a + v.b <= p.dosis })),
    ok: (v, p) => dpOk(v, p),
    sol: p => ({ a: 100 - 100 / p.pueblos[0].r0, b: 100 - 100 / p.pueblos[1].r0 }),
    texto: p => p.pueblos.map(q => `${q.n}: ${100 - 100 / q.r0} vacunados de cada 100`).join('; '),
    vivo: (v, p) => `dosis usadas: ${v.a + v.b} de ${p.dosis}`,
    aviso(v, p) {
      const i = dpFrena(p.pueblos[0].r0, v.a) ? 1 : 0, q = p.pueblos[i], vac = i ? v.b : v.a, otro = i ? v.a : v.b, sobra = dpFrena(p.pueblos[1 - i].r0, otro + 0) && dpFrena(p.pueblos[1 - i].r0, otro - 10);
      return `En ${q.n} cada enfermo puede contagiar a ${q.r0}: con ${vac} de cada 100 vacunados todavía contagia a ${r1(q.r0 * (100 - vac) / 100)}, y el brote crece.${sobra ? ' Al otro pueblo le sobran dosis.' : ''}`;
    },
    bien: (v, p) => `En ${p.pueblos[0].n} basta proteger a ${v.a} de cada 100; en ${p.pueblos[1].n}, a ${v.b}: así cada enfermo contagia, cuando más, a una persona. Más contagioso el microbio, más vacunados hacen falta.`,
    lee: (v, p) => p.pueblos.map((q, i) => `${q.n}: ${dpFrena(q.r0, i ? v.b : v.a) ? 'se apaga' : 'crece'}`).join(' · '),
    dib(v, K, p, f) {
      let s = '';
      p.pueblos.forEach((q, i) => {
        const x0 = DP.x0[i], vac = cl(i ? v.b : v.a, 0, 100), cx = x0 + 54, enf = f > 0 ? dpEnf(q.r0, vac, Math.floor(f * 5)) : 0, lib = DP.ord.filter(c => (c * 37) % 100 >= vac);
        const malos = new Set(lib.slice(0, enf));
        s += K.t(cx, 16, q.n, 's') + K.t(cx, 30, `cada enfermo contagia a ${q.r0}`, 's tm') + K.r(x0 - 12, 36, 132, 124, 'fc', 8);
        for (let c = 0; c < 100; c++) s += pt(K, x0 + (c % 10) * 12, 44 + Math.floor(c / 10) * 12, malos.has(c) ? 'fF' : (c * 37) % 100 < vac ? 'fA' : 'fz', 3.6);
        s += K.t(cx, 174, `vacunados: ${K.n(vac)} de 100`, 's') + K.l(x0, 190, x0 + 108, 190, 'lm gr');
        if (f >= 1) s += sello(K, cx, 242, 136, dpFrena(q.r0, vac), dpFrena(q.r0, vac) ? `se apaga: ${enf} enfermos` : `crece: ${enf} enfermos`);
      });
      s += K.t(170, 218, `dosis usadas: ${K.n(v.a + v.b)} de ${p.dosis}`, 's tm');
      return s;
    },
  });

  // 6 · La vacuna a tiempo (ensayo): una línea de días. Las vacunas llegan un día, el brote otro, y las defensas tardan en
  // quedar listas. Se escoge el día de la vacuna y se deja correr el mes: la vacuna previene, no cura.
  const vaX = d => 30 + d * 10;
  const vaFin = (d, p) => (d < p.llega ? 'sin' : d + p.tarda <= p.brote ? 'lista' : d <= p.brote ? 'medias' : 'tarde');
  XG.ensayo('cts-vacuna-a-tiempo', {
    guia: G('Arrastra la ficha hasta el día de la vacuna. Luego toca ▶ y deja correr los días.'),
    pie: 'Escoge el día de la vacuna y lanza.', alto: () => 250, ms: 3000, lanza: () => [312, 82],
    ini: p => ({ ...p.ini }),
    asas: () => [{ k: 'd', min: 0, max: 28, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [vaX(v.d), 198], de: x => (x - 30) / 10 }],
    logra: (v, p) => vaFin(v.d, p) === 'lista',
    resultado(v, p) {
      const r = vaFin(v.d, p);
      if (r === 'lista') return `Vacunada el día ${v.d}: el día ${p.brote} sus defensas ya estaban listas y no se enfermó.`;
      if (r === 'sin') return `El día ${v.d} todavía no habían llegado las vacunas: quedó sin vacunar y se enfermó.`;
      if (r === 'medias') return `Vacunada el día ${v.d}: al llegar el brote sus defensas iban a medias y se enfermó.`;
      return `El brote llegó antes que la vacuna: se enfermó el día ${p.brote}, y vacunarla después no la curó.`;
    },
    sol: p => ({ d: p.brote - p.tarda }),
    texto: p => `entre el día ${p.llega} y el día ${p.brote - p.tarda}: así las defensas están listas cuando llega el brote`,
    aviso(v, p) {
      const r = vaFin(v.d, p);
      if (r === 'sin') return 'Antes de ese día no hay vacunas en el puesto de salud: mira cuándo llegan.';
      if (r === 'tarde') return 'Una vacuna previene: puesta cuando el virus ya llegó, no cura a quien se enfermó.';
      return 'La vacuna no protege el mismo día: enseña a las defensas, y eso toma tiempo. Cuenta hacia atrás desde la llegada del brote.';
    },
    bien: (v, p) => `Vacunada el día ${v.d}, tuvo ${p.brote - v.d} días para preparar sus defensas antes del brote. La vacuna sirve antes de que llegue el virus, no después.`,
    lee: () => '',
    dib(v, K, p, t, mem) {
      const d = v.d, dia = t * 28, r = vaFin(R(d / 2) * 2, p), def = t > 0 && d >= p.llega ? cl((dia - d) / p.tarda, 0, 1) : 0, llego = t > 0 && dia >= p.brote, u = llego ? cl((dia - p.brote) / 4, 0, 1) : 0;
      let s = '';
      if (t >= 1) s += pt(K, 56, 60, r === 'lista' ? 'fo' : 'ff', 30);
      s += bio(56, 62, 1.5, 'persona') + K.t(110, 38, 'defensas', 's tm', 'start') + K.r(110, 44, 170, 12, 'fc', 6) + K.r(110, 44, 170 * def, 12, 'fo', 6);
      if (llego) for (let q = 0; q < 5; q++) s += pt(K, lerp(140, r === 'lista' ? 96 : 70, u) + (q % 2) * 8, 66 + q * 7, 'fv', 3);
      if (t >= 1) s += sello(K, 200, 98, 150, r === 'lista', r === 'lista' ? 'no se enfermó' : 'se enfermó');
      s += K.l(30, 160, 312, 160, 'lm');
      for (let q = 0; q <= 28; q += 2) s += K.l(vaX(q), 160, vaX(q), q % 4 ? 164 : 167, 'lm') + (q % 4 ? '' : K.t(vaX(q), 180, q, 's tm'));
      s += K.t(14, 150, 'día', 's tm', 'start');
      s += K.l(vaX(p.llega), 160, vaX(p.llega), 128, 'lm') + K.t(vaX(p.llega) + 4, 126, 'llegan las vacunas', 's tm', 'start');
      s += K.l(vaX(p.brote), 160, vaX(p.brote), 128, 'lf') + K.t(vaX(p.brote) + 4, 126, 'llega el brote', 's tf', 'start');
      mem.rastros.forEach(q => { s += K.l(vaX(q.v.d), 152, vaX(q.v.d), 168, 'lf gr'); });
      s += K.l(vaX(d), 160, vaX(d), 186, 'la') + K.t(30, 232, `vacuna: día ${K.n(d)}`, 's', 'start');
      if (t > 0 && t < 1) s += K.l(vaX(dia), 134, vaX(dia), 160, 'la gr');
      return s;
    },
  });

  // 7 · Cuántas veces más riesgo (suelta, en movimiento): dos grupos de tamaños distintos. Se apuesta cuántas veces mayor es
  // el riesgo sin protección y se suelta: cada grupo se convierte en «por cada 100» y los casos se encienden.
  const vrR = g => g[0] * 100 / g[1];
  const vrMeta = t => vrR(t.b) / vrR(t.a);
  XG.suelta('cts-veces-riesgo', {
    guia: G('Sube la ficha hasta cuántas veces mayor crees que es el riesgo y suéltala.'),
    alto: 236, ms: 1900, pie: 'Sube la ficha y suéltala.',
    asa: () => ({ min: 1, max: 20, paso: 1, ini: 1, cara: XG.asa.v, en: x => [170, 196 - (x - 1) * 8], de: (px, py) => 1 + (196 - py) / 8 }),
    meta: t => vrMeta(t),
    falla: (t, x) => (x < vrMeta(t) ? 'El riesgo sin protección es todavía más veces mayor: pasa cada grupo a casos por cada 100 y divide un riesgo entre el otro.' : 'Te pasaste: no compares los casos sueltos; pasa cada grupo a casos por cada 100 y divide un riesgo entre el otro.'),
    cuenta: t => `$${vrR(t.b)}\\% \\div ${vrR(t.a)}\\% = ${vrMeta(t)}$ veces`,
    dib(t, x, K, p, f) {
      const u = suave(f), m = vrMeta(t);
      let s = '';
      [[t.a, t.na, 22], [t.b, t.nb, 228]].forEach(([g, nom, x0]) => {
        const n = R(vrR(g) * u);
        s += K.t(x0 + 45, 16, nom, 's') + K.t(x0 + 45, 31, `${g[0]} de ${g[1]}`, 's tm');
        for (let i = 0; i < 100; i++) s += pt(K, x0 + (i % 10) * 10, 48 + Math.floor(i / 10) * 10, (i * 37) % 100 < n ? 'fF' : 'fz', 3);
        if (f >= 1) s += K.t(x0 + 45, 160, `${vrR(g)} de cada 100`, 's tg');
      });
      s += K.l(170, 44, 170, 196, 'lm gr');
      [1, 5, 10, 15, 20].forEach(q => { s += K.l(164, 196 - (q - 1) * 8, 176, 196 - (q - 1) * 8, 'lm') + K.t(160, 200 - (q - 1) * 8, q, 's tm', 'end'); });
      s += K.t(184, 200 - (x - 1) * 8, `× ${x}`, 's', 'start');
      if (f >= 1) s += sello(K, 170, 224, 150, x === m, `${m} veces mayor`);
      return s;
    },
  });

  // ══ icf-cn-cts-2 · Recursos y ambiente ══

  // 1 · Los bombillos de la casa (ensayo): ocho bombillos viejos. Se cambian por LED los menos posibles para que el mes no
  // pase de la meta; al lanzar, el contador corre el mes entero.
  const bbK = (k, p) => ((p.n - k) * p.wI + k * p.wL) * p.h * p.dias / 1000;
  const bbOk = (k, p) => bbK(k, p) <= p.meta && (k === 0 || bbK(k - 1, p) > p.meta);
  XG.ensayo('cts-bombillos-casa', {
    guia: G('Arrastra la ficha: los bombillos a su izquierda pasan a LED. Luego toca ▶ y corre el mes.'),
    pie: 'Escoge cuántos bombillos cambias y lanza.', alto: () => 264, ms: 2400, lanza: () => [312, 184],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.k * 37, 124], de: x => (x - 22) / 37 }],
    logra: (v, p) => bbOk(v.k, p),
    resultado: (v, p) => `Con ${v.k} LED, los ${p.n} bombillos gastaron ${r1(bbK(v.k, p))} kWh en el mes.${bbK(v.k, p) > p.meta ? ' Se pasa de la meta.' : bbOk(v.k, p) ? '' : ' Cumple, pero se podía con menos cambios.'}`,
    sol(p) { let k = 0; while (k < p.n && !bbOk(k, p)) k++; return { k }; },
    texto(p) { let k = 0; while (k < p.n && !bbOk(k, p)) k++; return `${k} bombillos LED: quedan ${r1(bbK(k, p))} kWh al mes`; },
    aviso: (v, p) => (bbK(v.k, p) > p.meta ? 'Todavía gasta más que la meta: calcula cuántos kWh ahorra en el mes cada bombillo que cambias (kilovatios por horas por días).' : 'Cumple la meta, pero sobran cambios: se pedían los menos bombillos posibles.'),
    bien(v, p) { const a = p.wI * p.h * p.dias / 1000, b = p.wL * p.h * p.dias / 1000; return `Cada bombillo viejo gasta ${r1(a)} kWh al mes y cada LED, ${r1(b)}: cada cambio ahorra ${r1(a - b)} kWh. Con ${v.k} cambios quedan ${r1(bbK(v.k, p))} kWh.`; },
    lee(v, p) { const a = p.wI * p.h * p.dias / 1000, b = p.wL * p.h * p.dias / 1000; return `$${p.n - v.k} \\times ${r1(a)} + ${v.k} \\times ${r1(b)} = ${r1(bbK(v.k, p))}\\text{ kWh}$`; },
    dib(v, K, p, t, mem) {
      const k = R(v.k), kwh = bbK(k, p), ok = bbOk(k, p);
      let s = K.r(8, 30, 324, 78, 'fc', 8) + K.t(170, 20, `${p.n} bombillos, ${p.h} horas al día`, 's tm');
      for (let i = 0; i < p.n; i++) {
        const bx = 40 + i * 37, led = i < k;
        if (t > 0) s += K.f(0.45, pt(K, bx, 68, 'fg', led ? 13 : 18));
        s += K.l(bx, 30, bx, 52, 'lm') + K.r(bx - 4, 52, 8, 6, 'fz', 2) + (led ? pt(K, bx, 65, 'fa', 7) + K.t(bx, 96, 'LED', 's tm') : pt(K, bx, 68, 'fG', 10));
      }
      s += K.t(170, 152, `LED: ${k} · viejos: ${p.n - k}`, 's');
      s += K.r(20, 164, 200, 40, t >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 6) + K.t(30, 180, 'contador del mes', 's tm', 'start') + K.t(30, 196, `${r1(kwh * t)} kWh`, 's', 'start') + K.t(212, 196, `día ${R(t * p.dias)}`, 's tm', 'end');
      s += K.t(120, 220, `meta: ${p.meta} kWh o menos`, 's tg');
      mem.rastros.forEach((r, j) => { s += K.t(20, 236 + j * 12, `intento ${j + 1}: ${K.n(r.v.k)} LED, ${r1(bbK(R(r.v.k), p))} kWh`, 's tm', 'start'); });
      return s;
    },
  });

  // 2 · La balanza del CO₂ (tacto): a un lado, el CO₂ que suelta una moto en el año; al otro, los árboles que se siembran.
  // La balanza está trabada: al comprobar se suelta y solo queda quieta si los árboles absorben justo lo que la moto suelta.
  const caCo2 = p => p.km / p.cada * p.kg;
  XG.tacto('cts-co2-arboles', {
    guia: G('Arrastra la ficha para sembrar árboles. La balanza se suelta cuando compruebes.'),
    pie: 'Siembra los árboles que equilibran la balanza.', alto: () => 244, ms: 1700,
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 7, 224], de: x => (x - 30) / 7 }],
    ok: (v, p) => v.n * p.arbol === caCo2(p),
    sol: p => ({ n: caCo2(p) / p.arbol }),
    texto: p => `$${caCo2(p)} \\div ${p.arbol} = ${caCo2(p) / p.arbol}$ árboles`,
    vivo: v => `árboles sembrados: ${v.n}`,
    aviso: (v, p) => (v.n * p.arbol < caCo2(p) ? 'Los árboles absorben menos de lo que suelta la moto en el año: saca primero los kilogramos de CO₂ de todos los kilómetros.' : 'Sembraste de más: compensar es absorber lo mismo que se suelta. Revisa cuántos kilogramos suelta la moto en el año.'),
    bien: (v, p) => `La moto suelta ${p.km} ÷ ${p.cada} × ${p.kg} = ${caCo2(p)} kg de CO₂ al año, y ${v.n} árboles absorben ${v.n} × ${p.arbol} = ${v.n * p.arbol} kg: queda compensada.`,
    lee: (v, p) => `suelta ${caCo2(p)} kg · absorben ${v.n * p.arbol} kg`,
    dib(v, K, p, f) {
      const n = R(v.n), co2 = caCo2(p), ok = n * p.arbol === co2, ang = cl((co2 - n * p.arbol) / co2 * 14, -9, 9) * suave(f);
      let s = K.t(12, 20, 'CO₂ de la moto', 's tm', 'start') + K.t(328, 20, 'CO₂ que absorben', 's tm', 'end');
      s += K.p([[170, 138], [157, 178], [183, 178]], 'fz') + K.l(100, 178, 240, 178, 'lm');
      if (f <= 0) s += K.l(60, 140, 60, 178, 'ls d') + K.l(274, 140, 274, 178, 'ls d');
      s += `<g transform="rotate(${K.n(-ang)} 170 138)">` + K.l(60, 138, 280, 138, 'la gr') + K.r(22, 132, 76, 6, 'fz', 2) + K.r(222, 132, 104, 6, 'fz', 2);
      s += (bio(60, 110, 1.3, 'nube') || pt(K, 60, 112, 'fM', 18)) + K.t(60, 116, 'CO₂', 's');
      for (let i = 0; i < n; i++) { const x = 230 + (i % 10) * 10, y = 121 - Math.floor(i / 10) * 15; s += bio(x, y, 0.3, 'arbol') || K.r(x - 1, y, 2, 10, 'fz', 1) + pt(K, x, y - 2, 'fo', 4.5); }
      s += '</g>';
      s += K.f(f, K.t(60, 48, `${co2} kg`, 's tg') + K.t(274, 48, `${n * p.arbol} kg`, 's tg'));
      if (f >= 1) s += sello(K, 170, 200, 110, ok, ok ? 'en equilibrio' : 'se inclina');
      s += K.t(14, 204, `árboles: ${n}`, 's', 'start') + K.l(30, 224, 310, 224, 'lm gr');
      for (let g = 0; g <= 40; g += 10) s += K.l(30 + g * 7, 220, 30 + g * 7, 228, 'lm');
      return s;
    },
  });

  // 3 · Las franjas del invernadero (tacto, viva): la luz entra y el calor del suelo sube; cada franja de gases devuelve una
  // parte. Se dejan las franjas con las que el planeta queda habitable: ni helado (sin gases) ni recalentado (con exceso).
  const inT = (c, p) => p.sin + p.sube * c;
  XG.tacto('cts-invernadero-capas', {
    guia: G('Sube o baja la ficha: pones o quitas franjas de gases. El termómetro se destapa al comprobar.'),
    pie: 'Pon o quita franjas de gases de invernadero.', alto: () => 240, vive: true, ms: 1800,
    ini: p => ({ ...p.ini }),
    asas: () => [{ k: 'c', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [36, 166 - v.c * 18], de: (x, y) => (166 - y) / 18 }],
    ok: (v, p) => inT(v.c, p) === p.meta,
    sol: p => ({ c: (p.meta - p.sin) / p.sube }),
    texto: p => `${(p.meta - p.sin) / p.sube} franjas: $${p.sin} + ${(p.meta - p.sin) / p.sube} \\times ${p.sube} = ${p.meta}$ °C`,
    vivo: v => `franjas de gases: ${v.c}`,
    aviso(v, p) {
      if (v.c === 0) return 'Sin gases de invernadero todo el calor del suelo se escapa al espacio y el planeta se hiela: el efecto invernadero es necesario; el problema es su exceso.';
      return inT(v.c, p) < p.meta ? 'Con tan pocos gases se escapa demasiado calor y el planeta queda más frío de lo que se pide.' : 'Con tantos gases se queda más calor del necesario y el planeta se recalienta: ese exceso es el problema de hoy.';
    },
    bien: (v, p) => `Con ${v.c} franjas el planeta queda a ${p.meta} °C. Sin gases estaría a ${p.sin} °C, helado; con más de la cuenta, se recalienta. El invernadero es necesario; su exceso es el problema.`,
    lee: (v, p) => `${v.c} franjas: ${inT(v.c, p)} °C`,
    dib(v, K, p, f, mem) {
      const c = R(v.c), T = inT(c, p), ok = T === p.meta, rl = mem.reloj || 0, ty = x => 180 - (x - p.sin) / (p.sube * 6) * 120;
      let s = pt(K, 268, 24, 'fG', 13) + K.l(256, 34, 200, 196, 'lg d') + K.l(250, 30, 110, 196, 'lg d') + K.t(12, 18, `franjas de gases: ${c}`, 's', 'start');
      s += K.r(8, 196, 324, 38, f >= 1 ? (T < 0 ? 'ag2' : T > p.meta + 10 ? 'ff' : 'fo') : 'fz', 6);
      for (let i = 0; i < c; i++) s += K.r(60, 154 - i * 18, 230, 12, 'fa', 6);
      for (let j = 0; j < 6; j++) {
        const ph = (rl * 0.35 + j * 0.17) % 1, x = 80 + j * 36;
        if (j < c) { const tope = 166 - (j % Math.max(1, c)) * 18; s += pt(K, x, 196 - (196 - tope) * (1 - Math.abs(2 * ph - 1)), 'fF', 3); }
        else s += K.f(1 - ph, pt(K, x, 196 - 186 * ph, 'fF', 3));
      }
      s += K.l(312, 60, 312, 180, 'lm gr') + pt(K, 312, 186, 'fF', 6) + K.f(f, K.l(312, 182, 312, lerp(180, ty(T), suave(f)), 'lf gr'));
      s += K.t(312, 50, f > 0 ? `${R(lerp(p.sin, T, suave(f)))} °C` : '? °C', 's');
      if (f >= 1 && ok) s += bio(110, 190, 0.5, 'arbol') + bio(230, 192, 0.5, 'mata');
      s += f >= 1 ? sello(K, 170, 222, 190, ok, T < 0 ? 'todo congelado' : ok ? 'agua líquida y vida' : T < p.meta ? 'demasiado frío' : 'demasiado caliente') : K.t(170, 220, 'suelo', 's tm');
      return s;
    },
  });

  // 4 · Las tres canecas (tacto): cinco residuos sobre la mesa. Cada uno baja por su carril hasta su destino: compost,
  // reciclaje o punto especial.
  const TC = { x: [100, 154, 208, 262, 316], nom: ['compost', 'reciclaje', 'punto especial'], y: v => (v < 1 ? 62 + v * 52 : 114 + (v - 1) * 40) };
  const tcIcono = (K, q, x, y) => {
    if (q === 'c') return K.arc(x, y - 6, 9, 200, 340, 'lg gr');
    if (q === 'b') return K.r(x - 3.5, y - 6, 7, 13, 'fa', 2) + K.r(x - 1.5, y - 11, 3, 6, 'fa', 1);
    if (q === 'p') return K.r(x - 8, y - 4, 16, 8, 'fz', 2) + K.r(x + 8, y - 2, 2.5, 4, 'fk', 1);
    if (q === 'h') return bio(x, y, 0.42, 'hoja') || K.p([[x - 8, y], [x, y - 6], [x + 8, y], [x, y + 6]], 'fo');
    return K.r(x - 5, y - 7, 10, 14, 'fM', 2);
  };
  const tcMal = (meta, o) => {
    if (o === 0) return 'Quedó un residuo sobre la mesa: cada uno tiene su lugar.';
    if (meta === 1) return 'Lo que viene de seres vivos lo descomponen bacterias y hongos: puede volverse abono en vez de ocupar otra caneca.';
    if (meta === 2) return 'El vidrio y las latas limpios se funden y vuelven a ser materia prima: ni se descomponen ni son peligrosos.';
    return 'La pila tiene metales que contaminan el agua y el suelo: no puede ir con lo que se vuelve abono ni con lo que se recicla.';
  };
  XG.tacto('cts-tres-canecas', {
    guia: G('Baja cada ficha por su carril hasta el lugar al que va ese residuo.'),
    pie: 'Baja cada residuo a su lugar.', alto: () => 222, ms: 1200,
    ini: p => Object.fromEntries(p.items.map((_, i) => ['r' + i, 0])),
    asas: p => p.items.map((_, i) => ({ k: 'r' + i, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [TC.x[i], TC.y(v['r' + i])], de: (x, y) => (y < 114 ? (y - 62) / 52 : 1 + (y - 114) / 40) })),
    ok: (v, p) => p.items.every((it, i) => v['r' + i] === it[2]),
    sol: p => Object.fromEntries(p.items.map((it, i) => ['r' + i, it[2]])),
    texto: p => p.items.map(it => `${it[0]}: ${TC.nom[it[2] - 1]}`).join('; '),
    aviso(v, p) { const i = p.items.findIndex((it, j) => v['r' + j] !== it[2]); return i < 0 ? 'Cada residuo tiene su lugar.' : tcMal(p.items[i][2], idx(v['r' + i], 4)); },
    bien: () => 'Lo orgánico se vuelve compost, el vidrio y la lata vuelven a ser materia prima y la pila va aparte por sus metales. Y antes de separar, lo mejor es no producir el residuo.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = K.t(14, 66, 'mesa', 's tm', 'start') + K.l(84, 62, 330, 62, 'lm');
      TC.nom.forEach((n, j) => { s += K.r(8, 97 + j * 40, 324, 34, 'fc', 6) + K.t(14, 118 + j * 40, n, 's tm', 'start'); });
      p.items.forEach((it, i) => {
        const x = TC.x[i], y = TC.y(v['r' + i]), bien = R(v['r' + i]) === it[2];
        s += K.t(x - 6, 14, it[0], 's') + tcIcono(K, it[1], x - 6, 36) + K.l(x, 62, x, 194, 'ls d');
        s += f >= 1 ? K.r(x - 15, y - 15, 30, 30, bien ? 'bien' : 'mal', 8) : pt(K, x, y, 'fa', 11);
        if (f >= 1) s += tcIcono(K, it[1], x, y + 2);
      });
      return s;
    },
  });

  // 5 · Cuándo se pagan los paneles (tacto): el costo es una línea horizontal; el ahorro acumulado está oculto. Se lleva la
  // bandera al año en que el ahorro alcanza el costo; al comprobar, la línea del ahorro sube y se ve dónde se cruzan.
  const psAnual = p => p.ahorro * 12 / 1000;
  const psY = m => 172 - m * 4.5;
  XG.tacto('cts-panel-se-paga', {
    guia: G('Arrastra la bandera hasta el año en que el ahorro acumulado iguala lo que costaron los paneles.'),
    pie: 'Lleva la bandera al año en que los paneles se pagan.', alto: () => 240, ms: 1900,
    ini: () => ({ a: 0 }),
    asas: () => [{ k: 'a', min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.a * 14, 208], de: x => (x - 40) / 14 }],
    ok: (v, p) => v.a * p.ahorro * 12 === p.costo * 1000,
    sol: p => ({ a: p.costo / psAnual(p) }),
    texto: p => `$${p.costo} \\div ${psAnual(p)} = ${p.costo / psAnual(p)}$ años`,
    vivo: v => `bandera en el año ${v.a}`,
    aviso: (v, p) => (v.a * psAnual(p) < p.costo ? `Para el año ${v.a} el ahorro acumulado todavía no alcanza el costo: pasa el ahorro de cada mes a ahorro por año.` : `En el año ${v.a} los paneles ya llevaban tiempo pagados: pasa el ahorro mensual a anual y mira cuántos años suman el costo.`),
    bien: (v, p) => `${p.ahorro} mil al mes son ${psAnual(p)} millones al año, y ${p.costo} ÷ ${psAnual(p)} = ${v.a} años. Hasta ahí los paneles son un costo que se va pagando; después, cada recibo más barato es beneficio.`,
    lee: (v, p) => `año ${v.a}: ahorro acumulado de ${r1(v.a * psAnual(p))} millones`,
    dib(v, K, p, f) {
      const px = 40 + v.a * 14, an = psAnual(p), ok = R(v.a) * an === p.costo, u = suave(f), lado = v.a > 16 ? -14 : 14;
      let s = K.l(40, 172, 324, 172, 'lm') + K.l(40, 172, 40, 34, 'lm');
      for (let m = 0; m <= 30; m += 10) s += K.l(36, psY(m), 40, psY(m), 'lm') + K.t(34, psY(m) + 4, `${m} M`, 's tm', 'end');
      for (let a = 0; a <= 20; a += 5) s += K.l(40 + a * 14, 172, 40 + a * 14, 176, 'lm') + K.t(40 + a * 14, 190, a, 's tm');
      s += K.t(326, 160, 'años', 's tm', 'end');
      s += K.l(40, psY(p.costo), 324, psY(p.costo), 'lf d') + K.t(322, psY(p.costo) + 15, 'costo de los paneles', 's tf', 'end');
      s += K.f(f, K.l(40, 172, 40 + 280 * u, psY(an * 20 * u), 'lo gr') + (f >= 1 ? K.t(318, psY(an * 20) + 16, 'ahorro acumulado', 's to', 'end') + pt(K, 40 + p.costo / an * 14, psY(p.costo), 'fG', 5) : ''));
      s += K.l(px, 172, px, 46, 'la') + K.p([[px, 46], [px + lado, 52], [px, 58]], 'fA');
      if (f >= 1) s += sello(K, 122, 30, 150, ok, ok ? 'ahí se pagan' : 'ahí no se pagan');
      s += K.t(170, 234, `bandera en el año ${K.n(v.a)}`, 's');
      return s;
    },
  });

  // 6 · La isla y sus fuentes (ensayo): una gráfica de barras da los gramos de CO₂ por kWh del diésel y del sol. Se pasa a
  // solar la menor parte de la energía con la que la isla no supera su meta de toneladas, y se deja correr el mes.
  const ifKg = (s, p) => p.kwh * (p.gD * (100 - s) + p.gS * s) / 100000;
  const ifOk = (s, p) => ifKg(s, p) <= p.meta * 1000 && (s === 0 || ifKg(s - 10, p) > p.meta * 1000);
  const ifSol = p => { let s = 0; while (s < 100 && !ifOk(s, p)) s += 10; return s; };
  XG.ensayo('cts-isla-fuentes', {
    guia: G('Arrastra la ficha: decide qué parte de la energía pasa a solar. Luego toca ▶ y corre el mes.'),
    pie: 'Escoge la parte solar y lanza.', alto: () => 264, ms: 2600, lanza: () => [312, 240],
    ini: () => ({ s: 0 }),
    asas: () => [{ k: 's', min: 0, max: 100, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [40 + v.s * 2.34, 214], de: x => (x - 40) / 2.34 }],
    logra: (v, p) => ifOk(v.s, p),
    resultado: (v, p) => `Con ${v.s} % solar, la isla soltó ${r1(ifKg(v.s, p) / 1000)} toneladas de CO₂ en el mes.${ifKg(v.s, p) > p.meta * 1000 ? ' Se pasa de la meta.' : ifOk(v.s, p) ? '' : ' Cumple, pero se podía cambiando menos.'}`,
    sol: p => ({ s: ifSol(p) }),
    texto: p => `${ifSol(p)} % solar: ${r1(ifKg(ifSol(p), p) / 1000)} toneladas al mes`,
    aviso: (v, p) => (ifKg(v.s, p) > p.meta * 1000 ? 'Lee cada barra con su escala (a mitad de tramo vale la mitad del salto), multiplica los kWh de cada fuente por sus gramos y pasa el total a toneladas.' : 'Cumple, pero pasó a solar más energía de la necesaria: se pedía la menor parte posible.'),
    bien(v, p) { const kS = p.kwh * v.s / 100, kD = p.kwh - kS; return `${kD} kWh × ${p.gD} g + ${kS} kWh × ${p.gS} g = ${ifKg(v.s, p) * 1000} g, que son ${r1(ifKg(v.s, p) / 1000)} toneladas. Ninguna fuente sale en cero, pero no todas pesan igual.`; },
    lee(v, p) { const kS = p.kwh * v.s / 100, kD = p.kwh - kS; return `$${kD} \\times ${p.gD} + ${kS} \\times ${p.gS}\\text{ g} = ${r1(ifKg(v.s, p) / 1000)}\\text{ t}$`; },
    dib(v, K, p, t, mem) {
      const sp = cl(v.s, 0, 100), ton = ifKg(R(sp / 10) * 10, p) / 1000, ok = ifOk(R(sp / 10) * 10, p), gy = g => 150 - g * 0.15;
      let s = K.t(10, 16, 'g de CO₂ por cada kWh', 's tm', 'start');
      for (let q = 0; q <= 800; q += 200) s += K.l(40, gy(q), 134, gy(q), 'ls') + K.t(36, gy(q) + 4, q, 's tm', 'end');
      s += K.r(52, gy(p.gD), 26, p.gD * 0.15, 'fz', 2) + K.r(96, gy(p.gS), 26, p.gS * 0.15, 'fG', 2) + K.t(65, 166, 'diésel', 's tm') + K.t(109, 166, 'solar', 's tm');
      s += K.t(328, 18, `diésel: ${K.n(100 - sp)} %`, 's', 'end') + K.t(328, 34, `solar: ${K.n(sp)} %`, 's', 'end');
      s += K.r(150, 150, 180, 20, 'ag', 4) + K.p([[158, 150], [186, 120], [312, 120], [326, 150]], 'fg') + K.r(174, 92, 30, 28, 'fz', 2) + K.r(192, 68, 7, 24, 'fz', 1);
      for (let q = 0; q < Math.ceil((100 - sp) / 20); q++) s += K.f(0.7 - q * 0.1, pt(K, 196 + q * 3, 58 - q * 9 - ((t * 5) % 1) * 6, 'fM', 4 + q));
      for (let i = 0; i < R(sp / 10); i++) { const x = 216 + (i % 5) * 19, y = 100 + Math.floor(i / 5) * 12; s += K.p([[x, y + 8], [x + 4, y], [x + 16, y], [x + 12, y + 8]], 'fA'); }
      s += t >= 1 ? sello(K, 240, 190, 176, ok, `${r1(ton)} toneladas de CO₂`) : K.t(240, 190, t > 0 ? `CO₂ del mes: ${r1(ton * t)} t` : `${p.kwh} kWh al mes · CO₂: ?`, 's');
      s += K.t(8, 218, 'sol', 's tm', 'start') + K.l(40, 214, 274, 214, 'lm gr');
      for (let q = 0; q <= 100; q += 10) s += K.l(40 + q * 2.34, 210, 40 + q * 2.34, 218, 'lm');
      mem.rastros.forEach((r, j) => { s += K.t(14, 238 + j * 12, `intento ${j + 1}: ${K.n(r.v.s)} % solar, ${r1(ifKg(R(r.v.s / 10) * 10, p) / 1000)} t`, 's tm', 'start'); });
      return s;
    },
  });

  // 7 · El contador del mes (suelta, en movimiento): un aparato, su potencia, su tiempo de uso al día y los días. Se apuesta
  // cuántos kWh marcará el contador y se suelta: el disco gira y la columna sube hasta lo que de verdad gastó.
  const ckMeta = t => t.w * t.min * t.dias / 60000;
  XG.suelta('cts-contador-kwh', {
    guia: G('Sube la marca hasta los kWh que crees que gastará el aparato y suéltala: el contador corre.'),
    alto: 236, ms: 2100, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 0, cara: XG.asa.v, en: x => [262, 200 - x * 2.6], de: (px, py) => (200 - py) / 2.6 }),
    meta: t => ckMeta(t),
    falla: (t, x) => `El contador marcó ${x < ckMeta(t) ? 'más' : 'menos'} que tu apuesta: pasa los vatios a kilovatios y el tiempo de cada día a horas antes de multiplicar por los días.`,
    cuenta: t => `$${t.w / 1000} \\times ${t.min % 60 ? `\\tfrac{${t.min}}{60}` : t.min / 60} \\times ${t.dias} = ${ckMeta(t)}\\text{ kWh}$`,
    dib(t, x, K, p, f) {
      const m = ckMeta(t), u = suave(f), y = 200 - x * 2.6;
      let s = K.r(10, 30, 152, 104, 'fc', 8) + K.t(22, 52, t.n, 's', 'start') + K.t(22, 74, `potencia: ${t.w} W`, 's tm', 'start');
      s += K.t(22, 94, `${t.min % 60 ? `${t.min} min` : `${t.min / 60} h`} cada día`, 's tm', 'start') + K.t(22, 114, `durante ${t.dias} días`, 's tm', 'start');
      s += pt(K, 86, 172, 'fc', 18) + K.sec(86, 172, 18, f * 720, f * 720 + 50, 'fA') + pt(K, 86, 172, 'fk', 2.5);
      s += K.t(216, 36, 'kWh', 's tm') + K.r(196, 44, 40, 156, 'fc', 6) + K.r(197, 200 - m * 2.6 * u, 38, m * 2.6 * u, 'ag2', 2);
      for (let q = 0; q <= 60; q += 10) s += K.l(190, 200 - q * 2.6, 196, 200 - q * 2.6, 'lm') + K.t(186, 204 - q * 2.6, q, 's tm', 'end');
      s += K.l(196, y, 250, y, 'lf') + K.t(282, y + 4, `${x} kWh`, 's', 'start');
      if (f >= 1) s += sello(K, 86, 220, 140, x === m, `gastó ${m} kWh`);
      return s;
    },
  });

  // ══ icf-cn-cts-3 · Decisiones con evidencia ══

  // 1 · La escalera de las pruebas (tacto): cuatro pruebas de que una crema sirve. Cada una sube a su escalón, de la más
  // débil a la más sólida: un caso, muchos casos sin comparar, un experimento con control, muchos estudios que coinciden.
  const EP = { x: [78, 148, 218, 288], y: v => 200 - v * 40 };
  XG.tacto('cts-escalera-prueba', {
    guia: G('Sube cada ficha a su escalón: abajo la prueba más débil, arriba la más sólida.'),
    pie: 'Sube cada prueba a su escalón.', alto: () => 232, ms: 1200,
    ini: p => Object.fromEntries(p.items.map((_, i) => ['e' + i, 0])),
    asas: p => p.items.map((_, i) => ({ k: 'e' + i, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [EP.x[i], EP.y(v['e' + i])], de: (x, y) => (200 - y) / 40 })),
    ok: (v, p) => p.items.every((it, i) => v['e' + i] === it[2]),
    sol: p => Object.fromEntries(p.items.map((it, i) => ['e' + i, it[2]])),
    texto: p => [...p.items].sort((a, b) => a[2] - b[2]).map(it => `${it[0]} ${it[1]}`).join(' < '),
    aviso(v, p) {
      const de = n => v['e' + p.items.findIndex(it => it[2] === n)];
      if (de(0) > 0) return 'Lo que le pasó a una sola persona pudo ser casualidad, o habría mejorado igual: es el escalón más bajo.';
      if (de(1) >= de(2)) return 'Muchos testimonios siguen sin compararse con nadie: no dicen cuántos habrían mejorado de todos modos. Suben poco.';
      if (de(2) >= de(3)) return 'Un solo experimento, por bueno que sea, pesa menos que muchos estudios distintos que llegan a lo mismo.';
      return 'Ordénalas con dos preguntas: ¿se comparó con un grupo que no lo recibió? ¿Lo encontraron varios estudios? En cada escalón va una sola.';
    },
    bien: () => 'Un caso puede ser casualidad; cien casos siguen sin comparación; un experimento con grupo de control descarta la casualidad, y lo más sólido es que muchos estudios coincidan.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = K.t(6, EP.y(3) + 4, 'sólida', 's to', 'start') + K.t(6, EP.y(0) + 4, 'débil', 's tf', 'start') + K.ar(24, EP.y(0) - 14, 24, EP.y(3) + 14, 'lm');
      for (let q = 0; q < 4; q++) s += K.r(50, EP.y(q) + 15, 280, 4, 'fz', 2);
      p.items.forEach((it, i) => {
        const x = EP.x[i], y = EP.y(v['e' + i]), bien = R(v['e' + i]) === it[2];
        s += K.t(x, 16, it[0], 's') + K.t(x, 30, it[1], 's') + K.l(x, 40, x, 214, 'ls d');
        s += f >= 1 ? K.r(x - 15, y - 15, 30, 30, bien ? 'bien' : 'mal', 8) : pt(K, x, y, 'fa', 11);
      });
      return s;
    },
  });

  // 2 · Habrían mejorado igual (tacto): un grupo que no usó nada muestra qué parte mejora sola. Con eso se marca cuántos de
  // los compradores de la pulsera habrían mejorado sin ella. Al comprobar se ve cuánto le queda de verdad a la pulsera.
  const msSol = p => p.comp * p.solos / p.nada;
  XG.tacto('cts-mejoran-solos', {
    guia: G('Arrastra la ficha: marca cuántos compradores habrían mejorado igual, sin la pulsera.'),
    pie: 'Marca cuántos habrían mejorado sin la pulsera.', alto: () => 242, ms: 1500,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.comp, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 280 / p.comp, 220], de: x => (x - 30) * p.comp / 280 }],
    ok: (v, p) => v.n * p.nada === p.comp * p.solos,
    sol: p => ({ n: msSol(p) }),
    texto: p => `${msSol(p)} de ${p.comp}: la misma parte que mejoró sola en el otro grupo (${p.solos} de ${p.nada})`,
    vivo: (v, p) => `habrían mejorado igual: ${v.n} de ${p.comp}`,
    aviso(v, p) {
      if (v.n === 0) return 'Parte de la gente mejora sola, sin usar nada: el dolor sube y baja. El grupo que no usó nada te dice qué parte.';
      if (v.n === p.solos) return `Tomaste los ${p.solos} del otro grupo, pero ese grupo era de ${p.nada} y los compradores son ${p.comp}: compara en proporción, no en cantidad.`;
      return `Mira qué parte del grupo que no usó nada mejoró sola y aplica esa misma parte a los ${p.comp} compradores.`;
    },
    bien: (v, p) => `Sin usar nada mejora ${p.solos} de ${p.nada}; esa misma parte de ${p.comp} compradores son ${v.n}. De los ${p.testi} testimonios, a la pulsera le quedan cuando más ${p.testi - v.n}: un testimonio no es prueba.`,
    lee: (v, p) => `sin pulsera habrían mejorado ${msSol(p)} de ${p.comp}`,
    dib(v, K, p, f) {
      const n = R(v.n), m = msSol(p), ok = n * p.nada === p.comp * p.solos;
      let s = K.t(76, 18, `no usaron nada: ${p.nada}`, 's') + K.t(76, 34, `mejoraron solas: ${p.solos}`, 's to') + K.t(256, 18, `compraron la pulsera: ${p.comp}`, 's') + K.t(256, 34, `testimonios: ${p.testi}`, 's ta');
      for (let i = 0; i < p.nada; i++) s += pt(K, 22 + (i % 10) * 12, 56 + Math.floor(i / 10) * 12, i < p.solos ? 'fo' : 'fz', 4);
      for (let i = 0; i < p.comp; i++) {
        const x = 202 + (i % 10) * 12, y = 56 + Math.floor(i / 10) * 12;
        s += pt(K, x, y, f >= 0.5 && i < m ? 'fo' : i < p.testi ? 'fa' : 'fz', 4) + (i < n && f < 1 ? aro(K, x, y, 5.6) : '');
      }
      s += K.f(f, K.t(170, 136, `Sin pulsera habrían mejorado ${m} de ${p.comp}`, 's tg') + K.t(170, 152, `A la pulsera le quedan, cuando más, ${p.testi - m}`, 's tm'));
      if (f >= 1) s += sello(K, 170, 178, 150, ok, ok ? 'bien contado' : 'no es esa parte');
      s += K.t(170, 200, `habrían mejorado igual: ${n} de ${p.comp}`, 's') + K.l(30, 220, 310, 220, 'lm gr');
      for (let g = 0; g <= p.comp; g += 10) s += K.l(30 + g * 280 / p.comp, 216, 30 + g * 280 / p.comp, 224, 'lm');
      return s;
    },
  });

  // 3 · Arma el experimento (ensayo): tres decisiones (cómo se reparte, qué recibe el otro grupo, quién sabe qué toma cada
  // uno). El té no hace nada: con un experimento mal armado parece que sí. Solo el bien armado deja un único cambio.
  const AE = { y: [138, 178, 218], x: [124, 208, 292], k: ['a', 'b', 'c'], fila: ['reparto', 'otro grupo', 'quién sabe'],
    op: [['por edad', 'al azar', 'cada uno elige'], ['no toma nada', 'té falso', 'sin otro grupo'], ['todos saben', 'sabe quien mide', 'nadie sabe']], bien: [1, 1, 2] };
  const aeRes = v => {
    const a = idx(v.a, 3), b = idx(v.b, 3), c = idx(v.c, 3);
    return { a, b, c, nT: 4 + (a !== 1 ? 2 : 0) + (c !== 2 ? 1 : 0) + (b !== 1 ? 1 : 0), nC: b === 2 ? null : 4 - (b === 0 ? 2 : 0) - (a !== 1 ? 1 : 0) };
  };
  const aeOk = v => AE.k.every((k, i) => v[k] === AE.bien[i]);
  XG.ensayo('cts-arma-ensayo', {
    guia: G('Mueve las tres fichas para armar el experimento. Luego toca ▶ y mira cuántos duermen mejor.'),
    pie: 'Arma el experimento con las tres fichas y lanza.', alto: () => 272, ms: 2400, lanza: () => [312, 60],
    ini: p => ({ ...p.ini }),
    asas: () => AE.k.map((k, i) => ({ k, min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [124 + v[k] * 84, AE.y[i]], de: x => (x - 124) / 84 })),
    logra: v => aeOk(v),
    resultado(v) {
      const r = aeRes(v);
      if (r.nC == null) return `Con té durmieron mejor ${r.nT} de 10, pero no hay otro grupo con quien comparar.`;
      return `Con té durmieron mejor ${r.nT} de 10; en el otro grupo, ${r.nC} de 10.${aeOk(v) ? '' : ' Pero entre los grupos cambió algo más que el té.'}`;
    },
    sol: () => ({ a: 1, b: 1, c: 2 }),
    texto: () => 'reparto al azar, un té falso idéntico para el otro grupo y que nadie sepa cuál toma (doble ciego)',
    aviso(v) {
      const r = aeRes(v);
      if (r.a === 0) return 'Si se reparte por edad, los grupos ya eran distintos antes del té: la diferencia puede venir de la edad.';
      if (r.a === 2) return 'Si cada quien elige su grupo, al té se van los que más confían en él: los grupos quedan distintos desde el comienzo.';
      if (r.b === 0) return 'Quien no toma nada sabe que no recibe remedio y no espera mejorar: la diferencia puede ser puro efecto de la expectativa.';
      if (r.b === 2) return 'Sin otro grupo no se sabe cuántos habrían dormido mejor de todos modos.';
      return 'Si alguien sabe quién toma el té de verdad, lo que espera se cuela en lo que siente o en lo que anota.';
    },
    bien: () => 'Al azar, con un té falso idéntico y sin que nadie sepa cuál toma: lo único distinto entre los grupos es el té. Y así se ve que no aportó: 4 de 10 en los dos.',
    lee(v) { const r = aeRes(v); return r.nC == null ? `con té: ${r.nT} de 10` : `con té: ${r.nT} de 10 · otro grupo: ${r.nC} de 10`; },
    dib(v, K, p, t, mem) {
      const r = aeRes(v), u = suave(t);
      let s = K.t(72, 16, 'toman el té', 's') + K.t(218, 16, ['no toman nada', 'toman té falso', 'sin otro grupo'][r.b], 's');
      [[24, r.nT], [170, r.nC]].forEach(([x0, n]) => {
        if (n == null) return;
        for (let i = 0; i < 10; i++) { const x = x0 + (i % 5) * 24, y = 46 + Math.floor(i / 5) * 28; s += (i < R(n * u) ? pt(K, x, y, 'fo', 12) : '') + (bio(x, y, 0.5, 'persona') || pt(K, x, y, 'fa', 6)); }
      });
      if (t >= 1) s += K.t(72, 106, `mejor: ${r.nT} de 10`, 's') + K.t(218, 106, r.nC == null ? 'sin comparación' : `mejor: ${r.nC} de 10`, 's');
      AE.k.forEach((k, i) => {
        const y = AE.y[i];
        s += K.t(8, y + 4, AE.fila[i], 's tm', 'start') + K.l(124, y, 292, y, 'lm gr');
        AE.op[i].forEach((o, j) => { s += K.t(AE.x[j], y - 18, o, `s ${idx(v[k], 3) === j ? '' : 'tm'}`) + K.l(AE.x[j], y - 4, AE.x[j], y + 4, 'lm'); });
      });
      mem.rastros.forEach((q, j) => { const w = aeRes(q.v); s += K.t(8, 246 + j * 11, `intento ${j + 1}: ${w.nT} de 10 con té${w.nC == null ? '' : ` y ${w.nC} de 10 sin él`}`, 's tm', 'start'); });
      return s;
    },
  });

  // 4 · Las que nadie encuestó (tacto): la encuesta solo llegó a las que siguen comprando. Las que dejaron la crema están
  // tapadas. Se marca qué parte de todas la recomienda; al comprobar se destapan.
  const fcSol = p => (p.siRec + p.dejoRec) * 100 / (p.sigue + p.dejo);
  XG.tacto('cts-faltan-callados', {
    guia: G('Arrastra la ficha: marca cuántas de cada 100 clientas, contando a todas, recomiendan la crema.'),
    pie: 'Marca cuántas de cada 100 la recomiendan.', alto: () => 242, ms: 1700,
    ini: () => ({ r: 0 }),
    asas: () => [{ k: 'r', min: 0, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [30 + v.r * 2.8, 220], de: x => (x - 30) / 2.8 }],
    ok: (v, p) => v.r * (p.sigue + p.dejo) === (p.siRec + p.dejoRec) * 100,
    sol: p => ({ r: fcSol(p) }),
    texto: p => `${p.siRec + p.dejoRec} de ${p.sigue + p.dejo}: ${fcSol(p)} de cada 100`,
    vivo: v => `tu marca: ${v.r} de cada 100`,
    aviso: (v, p) => (v.r * p.sigue === p.siRec * 100 ? 'Esa parte sale solo de las que siguen comprando: a las que dejaron la crema nadie les preguntó, y son la mayoría. La muestra está sesgada.' : 'Cuenta a todas las que la probaron, las que siguen y las que la dejaron, y cuántas de todas ellas la recomiendan.'),
    bien: (v, p) => `De ${p.sigue + p.dejo} que la probaron la recomiendan ${p.siRec} + ${p.dejoRec} = ${p.siRec + p.dejoRec}: ${v.r} de cada 100. Preguntar solo a quienes siguen comprando deja por fuera a casi todas las inconformes.`,
    lee: (v, p) => `${p.siRec + p.dejoRec} de ${p.sigue + p.dejo} la recomiendan`,
    dib(v, K, p, f) {
      const N = p.sigue + p.dejo, tot = p.siRec + p.dejoRec, ok = R(v.r) * N === tot * 100, cs = p.sigue / 10;
      let s = K.r(29, 26, 14 * cs, 134, 'fa', 6) + K.t(30 + 7 * cs, 18, `siguen: ${p.sigue}`, 's') + K.t(216, 18, `la dejaron: ${p.dejo} (sin encuestar)`, 's tm');
      for (let i = 0; i < N; i++) {
        const x = 37 + Math.floor(i / 10) * 14, y = 34 + (i % 10) * 13;
        s += i < p.sigue ? pt(K, x, y, i < p.siRec ? 'fA' : 'fz', 4) : pt(K, x, y, f >= 0.5 ? (((i - p.sigue) * 7) % p.dejo < p.dejoRec ? 'fA' : 'fz') : 'fc', 4);
      }
      s += f >= 1 ? sello(K, 170, 180, 230, ok, `la recomiendan ${tot} de ${N}`) : K.t(170, 180, 'azul: la recomienda', 's tm');
      s += K.t(170, 200, `tu marca: ${K.n(v.r)} de cada 100`, 's') + K.l(30, 220, 310, 220, 'lm gr');
      for (let g = 0; g <= 100; g += 25) s += K.l(30 + g * 2.8, 216, 30 + g * 2.8, 224, 'lm');
      return s;
    },
  });

  // 5 · Ranas y dengue (tacto, viva): donde hay más ranas hay más dengue. Hay pocas jornadas de trabajo: se pueden gastar
  // sacando ranas o tapando tanques. Solo lo segundo baja los casos: el agua quieta es la causa de las dos cosas.
  const rdCasos = (v, p) => (p.tanques - v.t) * p.hoy / p.tanques;
  XG.tacto('cts-ranas-dengue', {
    guia: G('Con las dos fichas decides cuántas ranas sacas y cuántos tanques tapas. Comprueba al final.'),
    pie: 'Reparte las jornadas entre sacar ranas y tapar tanques.', alto: () => 256, vive: true, ms: 2000,
    ini: () => ({ r: 0, t: 0 }),
    asas: p => [['r', 206], ['t', 236]].map(([k, y]) => ({ k, min: 0, max: p.tanques, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [70 + v[k] * 34, y], de: x => (x - 70) / 34, limita: v => v.r + v.t <= p.jornadas })),
    ok: (v, p) => rdCasos(v, p) <= p.meta && v.r + v.t <= p.jornadas,
    sol: p => ({ r: 0, t: p.jornadas }),
    texto: p => `todas las jornadas a tapar tanques: quedan ${p.tanques - p.jornadas} destapados y ${rdCasos({ t: p.jornadas }, p)} casos`,
    vivo: (v, p) => `jornadas usadas: ${v.r + v.t} de ${p.jornadas}`,
    aviso: v => (v.r > 0 ? 'Sacar ranas no baja el dengue: ranas y dengue van juntos porque a los dos los trae el agua quieta. Esas jornadas se perdieron.' : 'Mientras haya tanques destapados siguen naciendo zancudos: quedaron jornadas sin usar en lo que de verdad causa los casos.'),
    bien: (v, p) => `El agua quieta es la causa común: atrae a las ranas y cría a los zancudos. Con ${v.t} tanques tapados quedan ${rdCasos(v, p)} casos; sacar ranas no cambiaba nada.`,
    lee: (v, p) => `${rdCasos(v, p)} casos de dengue al mes`,
    dib(v, K, p, f, mem) {
      const r = R(v.r), t = R(v.t), rl = mem.reloj || 0, casos = rdCasos({ t }, p), ok = casos <= p.meta && r + t <= p.jornadas;
      let s = K.t(12, 20, `hoy: ${p.hoy} casos de dengue al mes`, 's', 'start') + (f >= 1 ? sello(K, 100, 46, 180, ok, `el próximo mes: ${casos} casos`) : K.t(12, 42, 'el próximo mes: ?', 's tm', 'start'));
      for (let i = 0; i < p.tanques; i++) {
        const x = 40 + i * 52, tapado = i >= p.tanques - t;
        s += K.r(x - 16, 96, 32, 34, 'fz', 3) + K.r(x - 14, 100, 28, 28, 'ag', 2);
        if (tapado) s += K.r(x - 19, 90, 38, 7, 'fM', 3);
        else for (let q = 0; q < 3; q++) s += pt(K, x - 8 + q * 8 + Math.sin(rl * 3 + q + i) * 3, 78 - (q % 2) * 8 + Math.cos(rl * 2.3 + q) * 3, 'fk', 1.4);
        if (i >= r) s += K.f(tapado ? 1 - f : 1, bio(x, 152, 0.5, 'rana') || pt(K, x, 152, 'fo', 7));
      }
      s += K.f(f, K.t(170, 176, r > 0 && !ok ? 'Sacar ranas no cambió los zancudos' : 'Sin agua quieta: ni zancudos ni ranas', 's tm'));
      s += K.t(170, 191, `jornadas usadas: ${r + t} de ${p.jornadas}`, 's');
      [['r', 206, 'ranas', `sacas ${r}`], ['t', 236, 'tanques', `tapas ${t}`]].forEach(([k, y, a, b]) => {
        s += K.t(8, y + 4, a, 's tm', 'start') + K.l(70, y, 70 + p.tanques * 34, y, 'lm gr') + K.t(290, y + 4, b, 's', 'start');
        for (let q = 0; q <= p.tanques; q++) s += K.l(70 + q * 34, y - 4, 70 + q * 34, y + 4, 'lm');
      });
      return s;
    },
  });

  // 6 · El estudio que se repite (ensayo): el jarabe sí aporta unos puntos, pero el azar mueve cada estudio. Se escoge el
  // tamaño de los grupos y cinco equipos repiten el estudio: con grupos pequeños unos salen a favor y otros en contra.
  const reN = (i, p) => p.tam[idx(i, p.tam.length)];
  const reD = (i, p) => p.z.map(z => r1(p.efecto + z * 75 / Math.sqrt(reN(i, p))));
  const reFav = (i, p) => reD(i, p).filter(d => d > 0).length;
  const reOk = (i, p) => reFav(i, p) === p.z.length && (i === 0 || reFav(i - 1, p) < p.z.length);
  const reSol = p => { let i = 0; while (i < p.tam.length - 1 && !reOk(i, p)) i++; return i; };
  const reX = d => 150 + d * 4.6;
  XG.ensayo('cts-repite-estudio', {
    guia: G('Arrastra la ficha al tamaño de los grupos. Luego toca ▶: cinco equipos repiten el estudio.'),
    pie: 'Escoge el tamaño de los grupos y lanza.', alto: () => 264, ms: 2600, intentos: 4, lanza: () => [312, 160],
    ini: () => ({ i: 0 }),
    asas: p => [{ k: 'i', min: 0, max: p.tam.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.i * 40, 198], de: x => (x - 40) / 40 }],
    logra: (v, p) => reOk(v.i, p),
    resultado: (v, p) => `Con ${reN(v.i, p)} por grupo, ${reFav(v.i, p)} de ${p.z.length} estudios salieron a favor del jarabe.${reFav(v.i, p) < p.z.length ? ' Los demás, por azar, en contra.' : reOk(v.i, p) ? '' : ' Pero hay un tamaño menor que también lo logra.'}`,
    sol: p => ({ i: reSol(p) }),
    texto: p => `${reN(reSol(p), p)} personas por grupo: el tamaño más pequeño con el que los cinco estudios coinciden`,
    aviso: (v, p) => (reFav(v.i, p) < p.z.length ? `Con grupos pequeños el azar mueve el resultado más que los ${p.efecto} puntos del jarabe: unos estudios salen a favor y otros en contra.` : 'Los cinco coinciden, pero se pedía el grupo más pequeño que lo logre: cada voluntario de más cuesta.'),
    bien: (v, p) => `Con ${reN(v.i, p)} por grupo, el vaivén del azar ya es menor que los ${p.efecto} puntos del jarabe y los cinco estudios coinciden. En grupos pequeños, una diferencia así puede ser pura suerte.`,
    lee: (v, p) => `diferencias: ${reD(v.i, p).map(d => (d > 0 ? '+' : '') + d).join(', ')} puntos`,
    dib(v, K, p, t, mem) {
      const i = idx(v.i, p.tam.length), ds = reD(i, p), fav = reFav(i, p);
      let s = K.t(144, 40, 'gana el placebo', 's tm', 'end') + K.t(156, 40, 'gana el jarabe', 's tm', 'start') + K.l(150, 48, 150, 144, 'lm');
      s += K.l(reX(p.efecto), 48, reX(p.efecto), 144, 'lg d') + K.t(reX(p.efecto) + 4, 158, `efecto real: +${p.efecto}`, 's tg', 'start');
      ds.forEach((d, j) => {
        const y = 62 + j * 18;
        s += K.t(8, y + 4, `eq. ${j + 1}`, 's tm', 'start');
        if (t > 0 && t * ds.length > j) s += K.l(150, y, reX(d), y, 'lm') + pt(K, reX(d), y, d > 0 ? 'fo' : 'fF', 5);
      });
      if (t >= 1) s += K.t(170, 18, `${fav} de ${ds.length} a favor del jarabe`, `s ${fav === ds.length ? 'to' : 'tf'}`);
      s += K.t(14, 176, `personas por grupo: ${reN(i, p)}`, 's', 'start') + K.l(40, 198, 40 + (p.tam.length - 1) * 40, 198, 'lm gr');
      p.tam.forEach((n, j) => { s += K.l(40 + j * 40, 194, 40 + j * 40, 202, 'lm') + K.t(40 + j * 40, 226, n, 's tm'); });
      mem.rastros.forEach((q, j) => { s += K.t(14 + (j % 2) * 160, 244 + Math.floor(j / 2) * 12, `${reN(q.v.i, p)}: ${reFav(idx(q.v.i, p.tam.length), p)} de ${p.z.length} a favor`, 's tm', 'start'); });
      return s;
    },
  });

  // 7 · Los puntos que aporta (suelta, en movimiento): un grupo con el remedio y otro con placebo, a veces de tamaños
  // distintos. Se apuesta cuántos puntos aporta el remedio y se suelta: las dos columnas se llenan «por cada 100».
  const pdP = g => g[0] * 100 / g[1];
  const pdMeta = t => pdP(t.a) - pdP(t.b);
  XG.suelta('cts-puntos-diferencia', {
    guia: G('Baja la ficha hasta los puntos que crees que aporta el remedio y suéltala.'),
    alto: 240, ms: 1900, pie: 'Baja la ficha y suéltala.',
    asa: () => ({ min: 0, max: 50, paso: 5, ini: 50, cara: XG.asa.v, en: x => [282, 196 - x * 2.4], de: (px, py) => (196 - py) / 2.4 }),
    meta: t => pdMeta(t),
    falla: (t, x) => (x > pdMeta(t) ? 'En el grupo de comparación también mejoró gente: el aporte es solo lo que supera al placebo, con los dos grupos en «por cada 100».' : 'La diferencia es mayor: pasa cada grupo a «por cada 100» antes de restar.'),
    cuenta: t => `$${pdP(t.a)} - ${pdP(t.b)} = ${pdMeta(t)}\\text{ puntos}$`,
    dib(t, x, K, p, f) {
      const u = suave(f), m = pdMeta(t);
      let s = '';
      [[t.a, t.na, 82, 'fA'], [t.b, t.nb, 172, 'fz']].forEach(([g, nom, cx, cls]) => {
        const h = pdP(g) * 1.5 * u;
        s += K.t(cx, 16, nom, 's') + K.t(cx, 32, `${g[0]} de ${g[1]}`, 's tm') + K.r(cx - 22, 46, 44, 150, 'fc', 4) + K.r(cx - 21, 196 - h, 42, h, cls, 2);
        if (f >= 1) s += K.t(cx, 190 - h, `${pdP(g)} por 100`, 's tg');
      });
      if (f >= 1 && m > 0) s += K.l(127, 196 - pdP(t.a) * 1.5, 127, 196 - pdP(t.b) * 1.5, 'lg gr');
      s += K.t(282, 40, 'aporta', 's tm') + K.t(282, 56, `${x} puntos`, 's') + K.l(282, 76, 282, 196, 'lm gr');
      for (let q = 0; q <= 50; q += 10) s += K.l(277, 196 - q * 2.4, 287, 196 - q * 2.4, 'lm');
      if (f >= 1) s += sello(K, 150, 228, 190, x === m, m === 0 ? 'no aporta: 0 puntos' : `aporta ${m} puntos`);
      return s;
    },
  });

  return { boBien, dpFrena, reD, ifKg };
})();
;
//#archivo js/games/sc-geo.js
// Generado por tools/sc-geo.py (spec 2026-12-06-sociales-mapas): no editar a mano. Datos: Natural Earth (dominio público).
// Colombia: x = (lon + 79.3)·cos 4.5°·24 + 4, y = (12.75 − lat)·24 + 4, lienzo 300 × 412; San Andrés en recuadro arriba a la izquierda.
// Mundo: proyección Equal Earth, ancho 1000.
var SC_GEO = {"colombia":{"w":300,"h":412,"lat0":4.5,"lon0":-79.3,"lat1":12.75,"k":24.0,"sai":[6,6,64,70],"relieve":"brand/mapas/colombia-relieve.webp","altura":"brand/mapas/colombia-altura.webp","deps":[{"id":"CO-AMA","n":"Amazonas","r":"Amazonía","d":"M240.4,339.7L240.1,344.1L227.4,411.7L225.8,409.2L222,406.7L221.3,404.2L219.1,401.9L217.5,401.7L216,402.8L214.8,403.1L208.9,400.8L225.3,375.2L224.2,373.2L222.9,374.1L222.1,372.9L220.9,373L220,371.1L219.4,370.8L217.8,371.4L217.5,370.8L218.1,370.4L218,369.7L215.9,370L214.9,368.9L212.7,367.7L212.2,368.7L211,368.8L209.6,365.9L207.7,365.4L204.9,363.1L202.1,362.7L201.9,364.3L199.7,364.1L197.6,366.1L196.5,365.8L195.2,366.3L195,366L192.5,367L192.2,366.5L192.7,365.8L191.7,364.1L191.1,364.4L190.7,365.6L189.7,363.4L186.4,362.1L185.1,362.6L184.7,361.2L182.6,362.3L179.9,365.8L177.2,365.7L174.4,367.8L172.7,367.5L171.9,367.7L171.9,368.4L169.6,368.8L168.1,367.7L165.2,367.2L163.2,366L161.6,368.1L161.1,366.8L160.4,367.7L159.4,367.1L156.3,368.2L155,366.1L153.4,365.2L152.7,366.3L152.4,365.6L150.9,365L150,363.1L152.1,359.8L150.7,357L150.9,355.5L150.1,354.1L150.1,352.9L148.6,351.8L148.3,352.5L147.2,352.4L146.3,353L145.5,352.3L144.2,352.2L142.5,350.8L142,350.2L142.1,349.2L143.1,347.7L142.8,345.5L141,344L140.8,343.6L141.3,342.9L139.5,340.1L137.2,339.2L136.7,338.4L135.5,339.4L134.2,339.1L132.7,336.7L131.3,336.6L131.2,335.6L130.4,336.2L129.9,335.9L129,333.8L128.6,334.5L127.9,334.5L124.4,333.3L122.6,330.6L123.9,330.1L123.6,328.9L122.6,328.6L121.6,327.3L122.1,326.2L120.9,323.5L134.1,319.4L136.3,319.8L137.7,319.3L139.2,320L139.3,320.9L140.5,321.1L141.5,322.5L145.4,322.8L146.8,322.2L149.8,324.5L150.8,324.6L152.8,324.2L154.8,322.6L157.5,324.4L160.7,323.4L164.5,326.2L165.5,326.4L167.2,324.3L168.6,323.4L170.9,325.1L172,324.9L172.9,324.1L173.1,321.2L175.6,317.8L177.8,316.2L184.1,315.4L186.1,312.1L193.3,308.4L194.9,306.8L196.6,307.7L198.4,307.2L199.2,309.1L201.6,310.1L202.7,309.8L203.3,310.3L204.3,312.1L204,313.5L206.2,317.7L207.7,317.7L208.8,316.7L210.7,317.8L211.8,317.7L212.9,318.6L214.5,318.6L215.6,319.8L215.8,321.2L218.5,321.3L218.6,320.4L219.8,319.7L221.3,320.2L219.2,322.8L219.2,323.4L220.7,323.5L220.9,327.3L220,328L221.4,330.5L219.8,332.4L220.7,333.7L222.1,332.9L221.8,334.6L223.2,335.7L224.2,335.8L224.8,335.1L223.5,333.4L224.1,332.6L225.7,332.7L226.5,332.1L227.2,332.5L228.8,332L227.8,334.7L228.2,335.3L229.8,334.6L231.9,335.1L232.6,333.9L233.3,333.9L234.9,335.3L234.9,337.9L236.9,337.3L239.3,338.3L240.4,339.7Z","c":[180.6,340.2]},{"id":"CO-ANT","n":"Antioquia","r":"Andina","d":"M59.4,111.9L59.9,111.6L59.9,113.1L61,113.5L60.7,114.2L60.3,114.1L60.4,114.9L61,115.3L61.5,115.2L61.6,114.7L63,114.7L62.7,115.7L63.2,115.5L62.4,116L62.9,116.7L62.2,116.5L63,117.3L61.2,116.9L60.6,118.8L61.3,119.7L62.5,120.1L64.8,119.8L65.5,116.8L64.8,115.2L65.1,113.9L64.5,111.8L64.4,108L63.8,107.7L62.9,106L60.3,104.9L61.6,103.1L67.2,101.5L67.5,100.1L69.5,99.4L72.3,97.1L73.1,97.9L73.7,100.3L74.7,101.8L76.3,102.6L77.5,104.1L77.8,107.1L77.8,108.2L75.3,111.3L72.9,115.6L72.9,118.5L70.9,124.2L71.1,127.6L73.2,132.9L86.4,133.2L88.5,130L92.8,128.3L93.8,125.5L95.2,124.3L95.9,122.6L98.2,120.8L101.4,116.9L108.3,116.3L109.6,114.3L110.8,113.5L116.5,118L117.6,119.7L118.3,123.5L119.3,124.6L118.9,125.7L117.1,127.5L116.8,130.2L117.3,131.8L118.7,133.3L119.6,133.3L122.1,130.3L122.5,131.6L121.3,133.8L121.1,137.2L122.6,141.7L124.8,142.1L132.5,134.8L132.6,139L133.5,141.5L132.6,142.6L130.4,143.7L128.2,147L123.8,150.3L121.6,151L121,152.4L121.1,154.6L121.7,155.8L116.9,160.8L116.3,162.7L117,164.1L117.1,166L116.3,166.5L116.7,168L115.5,169.3L115,171.5L113.7,171.5L113,173.2L112.2,173.4L110.1,172.1L107.1,172.9L106.4,173.8L104.7,174.2L104.7,175.7L103.7,177.1L101.7,177.9L100.3,179.6L99.9,178.6L99.3,178.9L99.3,177.6L98.7,175.9L97.9,175.1L97.7,173.8L96.7,173.3L95.2,173.9L92.5,172.4L92.2,173.2L92.7,173.6L92.9,177.5L90.4,177.3L89.5,176.6L86.4,178.3L84.7,178.1L83.4,177.5L80.6,174.6L80.9,172.5L79.7,169.9L80.4,167.7L80.3,166.6L78.4,166L77.8,165.2L76.8,161.8L74.6,161.4L67.4,162.2L65.9,161.7L64.5,159.1L63.9,158.8L64.2,157.3L63.7,155.8L64.2,155.5L63.7,155.2L64.1,154.4L62.6,153L62.2,152L61.6,152L61.5,151.3L62.2,150.6L61.4,150.4L61.3,149.4L60.7,149.9L60.3,149.1L59.7,149.1L60.3,148.4L59.7,146.6L61.8,145.7L62.9,145.8L63.6,145.3L63.8,143.8L63,142.3L63.4,141.8L66.6,141.4L69.9,142.2L70.9,140.2L70.8,137.5L70,135.6L66.4,133.5L62,128.4L56,123.3L56.2,121.8L56.8,121.9L58.5,120.4L58.9,118L60,116.4L60,113.9L59.4,111.9Z","c":[94.7,149.1]},{"id":"CO-ARA","n":"Arauca","r":"Orinoquía","d":"M179.5,141.9L182.3,142.4L184.1,141.7L184.1,141.3L186.6,141.3L186.6,140.8L187.7,140.7L188.4,141.3L190.4,141.2L191.4,141.7L192.7,141.3L195.6,141.4L196,142.4L198.2,142.9L199.3,142.2L202.3,142.2L205.1,140.4L209.7,139.6L211.2,140.2L212.7,139.9L214.3,141.8L215.7,141.8L218.9,143.5L221.8,142.5L223.4,142.7L240.1,163.1L237.7,164.5L231.7,164.5L230,165.4L229.2,165L228,163.2L225.9,162.4L223.7,160L222.6,159.6L218.2,159.3L214.4,160.6L209.1,161L207.6,160.4L205.8,160.8L203.6,160.7L197.6,159.4L191.5,161.2L185.3,161.2L182.1,162.3L179.9,162.4L177.3,163.4L175.9,164.3L174.9,164.2L172.4,162.7L170.4,159.7L170.3,158.9L172.1,155.6L173,155.8L175.4,153.9L176.2,148.5L177.4,147.2L179.5,141.9Z","c":[205.2,150.6]},{"id":"CO-ATL","n":"Atlántico","r":"Caribe","d":"M100.7,53L100.9,53L101.6,52.4L101.4,51.8L101.6,51.3L101.4,50.5L101.7,50.2L102.8,49.9L104.3,48.9L105.7,48.4L106,48L106.3,46.6L107.8,46.1L108.7,45.3L108.7,44.9L110.2,44.8L110.6,44.5L110.5,43.9L112.3,45.8L112.6,47.1L113.4,47.9L113.5,48.4L113,49.8L113.5,51.4L113.4,56L112.9,56.8L111.5,57.8L111.1,58.6L110.8,60.3L110.1,61.1L108.9,63.6L107.3,61.8L106.7,61.3L106.1,61.1L105.1,60.1L103.7,60.3L103,59.2L102.7,59L102.8,58.6L101.1,58.3L100.8,58.1L100.5,57.3L100.8,56L101.4,55.6L101.4,54.9L101.3,54.5L100.6,53.8L100.7,53Z","c":[107.0,53.9]},{"id":"CO-BOL","n":"Bolívar","r":"Caribe","d":"M93,67.8L92.8,66.9L93.9,65.5L94.2,64.2L91.5,66.3L90,66.8L91.8,64.9L92.2,63.5L92.7,63.6L92.7,62.7L92.9,63.2L94.5,62.3L94.3,60.6L94,60.7L93.7,59.9L93,60.4L93.4,59.6L94.9,58.3L94.4,59.6L95.1,59.6L95.2,58L94.7,57.8L94.8,56.8L94.3,56.4L95.8,55.5L95.8,54.9L96.7,54.6L97.2,53.7L99.5,53L100.2,52.2L100.7,52.3L100.6,53.8L101.4,54.9L100.5,57.3L100.8,58.1L102.7,58.5L103.7,60.3L105.1,60.1L107.3,61.8L108.9,63.6L108.2,66.7L110.4,67.8L111.5,69.2L111.4,70.3L110,71.2L109.8,72L109.9,73.6L111.3,75.6L111,77.5L112.1,78.8L111.7,83.2L112.4,83.1L113,84L114,83.7L114.6,84.5L115.6,84.8L118.1,88.2L119.4,87.5L120.5,87.6L120.9,88.6L123.4,88.9L123.8,90L125.1,90.3L126.1,91.8L127.4,92.6L127.1,92.8L128.6,93.3L129.8,92.7L131.2,94.3L133.9,94.6L133.6,96.1L135.4,98.4L134.9,102.6L135.7,104.1L136.7,108.7L136.7,110.1L135.7,112.9L135.9,114.1L134.3,115.5L133.9,116.9L135.2,122.8L134.9,127.4L132.9,130.1L133.2,131.9L132.5,134.8L124.8,142.1L122.6,141.7L121.3,138L121.3,133.8L122.5,131.6L122.1,130.3L121.1,131L120.1,132.9L119.1,133.4L118.2,132.8L116.9,130.8L117.1,127.5L118.9,125.7L119.3,124.6L118.3,123.5L117.6,119.7L116.5,118L110.8,113.5L111.6,112L111.5,111.3L113.1,110.5L115.1,110.4L116,109.6L116.4,108.3L117.2,108.1L117.6,106.9L117.4,104.3L116.4,100.5L117.8,98.5L115,94.8L111.1,92.2L110.2,90.4L109.3,89.8L108.3,85.7L109.2,83.5L108.3,82.7L106.4,82.8L106.7,81.2L105.3,81L102.5,78.6L99.8,77.7L97.9,78.6L99.1,72.8L97.9,72.9L95.4,72L95.8,70.8L95.5,69L94.3,69.2L94,68.9L95.3,66.6L93,67.8ZM101.4,51.7L100.9,52.1L100.4,51.8L100.5,50.9L101.4,50.5L101.4,51.7ZM92.8,61.2L93.1,60.9L94.1,61.6L92.7,62.3L92.8,61.2Z","c":[126.5,104.1]},{"id":"CO-BOY","n":"Boyacá","r":"Andina","d":"M178.8,141.7L179.5,142L177.4,147.2L176.2,148.5L175.4,153.9L173,155.8L172.5,155.5L171.9,155.9L171.6,157L170.2,158L169.2,159.6L168.7,161.1L170.5,164.1L169.3,168.4L168.1,168.8L168,169.5L171.2,171.4L173,173.6L171.4,176L171,177.9L170.3,177.8L169.1,176.5L168.6,176.6L164.5,181.5L162.1,183.3L159.3,180.8L158.1,181.7L156.2,184.2L155.9,186.1L157,188L155.4,190.5L154,190.4L153.1,194.5L153.5,196.4L152,198.1L149.5,197.7L149.3,196.6L147.6,196.5L146.9,195.2L145.9,194.9L145.1,193.1L142.2,192.7L141.7,191.9L142.3,189.4L143.3,188.4L142.3,184.3L140.7,182.7L140.6,180.7L139.1,178.9L135.8,177.8L135.8,176.6L135.3,176.5L133.2,178.4L133,179.4L130.8,181L128.7,179.9L128.5,179.1L127.3,179.1L124.8,178.2L124.7,176.9L123.3,175.3L123.9,173.6L123.3,171L122.7,170.2L120.3,171.6L118,171L115.3,171.9L115,171.5L115.5,169.3L116.7,168L116.3,166.5L117.1,166L117,164.1L116.3,162.7L117.2,160.2L118.4,159.2L119.3,162.3L120.8,164.2L122.3,165.1L123.9,164.3L124.3,164.8L125.1,166.4L124.4,168.4L124.6,169.6L125.2,169.7L126.6,168.4L128.2,169.1L128.7,170.2L129.6,170.5L131.4,172.4L133.3,172.1L133.7,172.9L137.1,171.7L139.2,172.8L140.6,166.3L142.8,163.4L144.3,164.3L145.6,166L145.1,167.9L143.5,169.7L143.5,170.5L145.1,171.9L146.3,169.3L147.9,169.5L149.5,166.4L150.1,166.2L151.7,167.1L154.3,167.4L154.9,166L157.3,163L159.1,162.3L159.5,161.1L160.6,160.5L161.1,155L159.7,153.2L159.7,152.4L160.4,152.2L161.7,153.3L162.8,155.6L163.9,155.5L165.5,154.2L167.3,147.8L167.2,145.7L166.6,144L169.5,144.9L170.9,143.7L171.8,141.9L172.9,142.5L174.3,141L178.8,141.7Z","c":[156.3,173.6]},{"id":"CO-CAL","n":"Caldas","r":"Andina","d":"M115,171.5L115.7,173.1L115,176.2L115.5,176.5L114.6,176.8L115,177.4L115,179L112.9,183L110.9,182.5L106.6,182.9L105.4,183.5L103.9,186.1L102.8,185.8L101.5,186.6L99.8,186.8L98.5,188.6L99.3,189.3L98.4,191.5L99,192.9L97.8,194.8L95.1,191.9L92.3,191.6L91.6,190.6L90.9,191.3L90,191.2L89,188.9L87.3,191.9L85.4,190.6L84.7,189L85.6,187L86.8,187.3L87.6,185L87.3,183.5L88.9,183.2L90.3,183.8L91.5,182.7L89.7,180.5L87.7,181.2L86.4,181L86.4,178.3L89.5,176.6L90.4,177.3L92.9,177.5L92.7,173.6L92.2,172.4L93.6,172.7L95.2,173.9L96.7,173.3L97.7,173.8L97.9,175.1L98.7,175.9L99.3,177.6L99.3,178.9L99.9,178.6L100.3,179.6L101.7,177.9L103.7,177.1L104.7,175.7L104.7,174.2L106.4,173.8L107.1,172.9L110.1,172.1L112.2,173.4L113,173.2L113.7,171.5L115,171.5Z","c":[100.2,183.0]},{"id":"CO-CAQ","n":"Caquetá","r":"Amazonía","d":"M103.2,249.4L106.8,246.7L106.8,245.6L105.7,244.6L105.6,243.6L106.4,241.9L108.7,239.4L109.3,239.2L113.8,240.5L115,242.9L116.5,244.7L115,252.8L115.4,254.4L117.8,257.6L117.7,258.6L116.1,261L116.3,262.9L117.6,265.1L132.8,270.8L138.6,271L141.2,275.5L142.8,276.9L144.1,278.7L144.5,281L151.5,287.4L153.2,287.8L154.5,287.3L157.3,284.9L157.8,282.2L158.9,281.3L160.5,282.3L161,281.3L162.6,281.4L168.4,285L169,287.3L170,287.6L170.4,289L171.2,288.8L171.2,290.5L172.3,291.2L173,292.3L175,292.5L176.3,293.1L176.8,293.9L178.2,294.3L178.8,296.2L179.2,296.5L179.6,296.1L180.3,296.7L180.2,298.3L182.4,300L182.3,301.5L183.8,301L186.1,303.8L189.7,305.7L192.5,305.4L194.9,306.8L193.3,308.4L186.1,312.1L184.1,315.4L182.4,315.9L178.4,315.9L175.6,317.8L173.1,321.2L172.9,324.1L172,324.9L170.9,325.1L168.6,323.4L165.2,326.4L160.7,323.4L157.5,324.4L154.8,322.6L152.8,324.2L150.8,324.6L149.8,324.5L146.8,322.2L145.4,322.8L141.5,322.5L140.7,321.3L139.4,321L139.3,320.1L138.1,319.5L135.9,319.8L132.2,318.9L128,315.9L126.8,316.2L126.2,315.3L125.1,315.5L124.1,313.6L123,312.9L121.3,313.2L120.5,312L119.6,313L116.6,312.4L116.2,311.5L114.9,311.3L114.4,309.8L115.1,308.7L114.2,308.2L114.6,307.4L114.5,306.4L113,305.2L110.3,304.7L107.8,303.5L107,298.7L105.2,298.6L104.6,297.8L102.4,298.1L101.7,296.8L101.8,295.1L100.6,292.5L99.3,292L95.9,292L92.5,289.7L89.4,289.6L87.1,288.9L85.4,287.1L84.6,285.3L81.5,285L79.1,282.8L76.9,282.7L75.9,281.6L76.2,277.8L79,272.5L79.5,272.2L83.4,272.5L86.8,269.7L91.9,262.8L93.7,261.2L96.8,256.1L99.6,253.7L101.3,249.2L101.9,248.9L103.2,249.4Z","c":[135.4,295.2]},{"id":"CO-CAS","n":"Casanare","r":"Orinoquía","d":"M171,157.6L170.3,159.1L170.9,160.6L172.8,163L175.5,164.3L179.9,162.4L182.1,162.3L185.3,161.2L191.5,161.2L197.6,159.4L203.6,160.7L205.8,160.8L207.6,160.4L210.4,161L214.4,160.6L218.2,159.3L223.7,160L225.6,162.1L228,163.2L229.2,165L230,165.4L226.8,171.3L224.3,174.5L222.1,175.9L218.3,176.4L215.8,177.2L210.7,180.3L209.9,182.5L205.3,186.3L203.5,187.2L201.4,191.7L197.4,194.4L196,194.6L189.1,197.6L186.2,199.4L183.2,200.1L178.4,204.4L177,204.5L175.1,203.2L170.9,204.2L169.9,205.8L168.3,205.5L166.6,206.3L165.3,205.5L164.4,206.7L162.4,206.3L161.5,206.8L160.8,206.5L160.6,205.6L159.9,205.6L159.2,203.8L158.6,203.7L156.5,201.4L154.9,198.4L153.8,197.3L153.1,194.1L154,190.4L155.4,190.5L157,188L155.9,186.1L156.2,184.2L158.1,181.7L159.3,180.8L162.1,183.3L164.5,181.5L168.6,176.6L169.1,176.5L170.3,177.8L171,177.9L171.4,176L173,173.6L171.2,171.4L168,169.5L167.9,169L169.3,168.4L170.5,164.1L168.7,161.1L170.2,158L171,157.6Z","c":[191.5,178.9]},{"id":"CO-CAU","n":"Cauca","r":"Andina","d":"M37.4,245.3L40.2,247.7L38.9,248.1L37.8,247.7L38.3,246.6L37.2,246.2L37.1,245.3L37.4,245.3ZM39.7,246.1L41,247.2L40.9,247.5L38.8,246.4L37.9,244.6L38.5,245L38.8,244.6L39.7,246.1ZM33.3,246.5L36.3,245.8L37.1,246.8L37.8,246.8L37.4,248.1L38.9,248.4L40.8,247.8L41,246.9L39.9,245.8L40.4,245.5L39.9,245.2L39.6,243.7L41.5,243.1L40.2,242.9L40.7,242.4L42.1,242.5L42.5,243L41.4,242.3L42.1,241.6L43,241.2L43.7,241.7L43.8,241.1L43.3,241L42.1,241.3L41.9,240.5L42.4,239.7L43.7,240.4L44.2,239.6L43.7,239.1L44,238.2L43.4,237.9L43.1,238.4L42.5,238.1L41.8,238.4L45.4,234.7L46.1,233.3L46.9,233.3L47,232.6L47.6,232.5L46.1,232.1L47.9,230.8L49,231.8L50.1,233.9L51.4,233.8L52.8,235L56.4,233.4L58.7,234L62.1,235.8L63.1,235.5L64.3,233.6L66.9,235.4L67.8,235L68.4,235.6L69.2,235L69.7,235.4L70.6,234.1L72.2,233.1L72.4,231.9L71.9,231.2L72.5,230.4L76.8,231.2L81.1,232.9L80.3,235.7L81.9,237.1L82.4,240.1L87.3,244.4L88.2,245.9L87.2,249.3L87.9,250.6L86.7,251.7L85.9,251.8L83.8,250.2L81.8,251.9L77.4,253.6L76.3,253.4L73.9,251.9L73.6,253.2L74.4,255.5L72.9,258.1L73,258.8L72.1,259.3L69.8,259.1L69.4,259.6L69.4,261.7L68.6,263L69.2,264.9L70.9,266.2L73.8,270.2L79.5,272.2L77.5,274.8L76.2,277.8L75.8,281.3L76.9,282.7L79.1,282.8L81.5,285L81.1,285.5L77.9,286.7L74.6,286.6L70.7,285.1L69.9,283.2L70.5,278.8L68.9,276.2L67.3,275.5L64.5,278.5L61.1,278.5L60.8,273.9L62.3,272.9L62.8,271.6L60.8,268.7L58,269.1L56.7,270L55.4,269.5L53.5,270.1L51.3,269.5L52.2,265.5L54.3,262.9L51.2,260.5L51.8,258.3L51.5,257.9L48.4,256.7L42.2,258.6L38.9,257.7L36.3,252.8L36.7,250.8L36.2,248.7L33.3,246.5ZM30.6,238.2L31.2,238L31.1,239L29.8,239.6L30.6,238.2Z","c":[52.4,247.2]},{"id":"CO-CES","n":"Cesar","r":"Caribe","d":"M156.8,59.7L156.3,65.8L155,70L155.1,74.5L152.2,80.1L150.5,81.4L147,87.9L145.4,89.3L145.4,89.9L146,90L144.8,90.4L144.3,91.2L144,97.2L144.5,99.2L141.3,103.4L143,106.9L142.1,108.9L143.5,109.4L143.8,110.2L145,109L144.7,107.1L146.2,107.5L146,110L144.9,113.1L145,114.9L145.6,116L145.7,117.3L147.8,118.3L147.8,119.3L146.3,120.5L146.2,122.5L145.3,124.1L143.2,125.6L140.4,124.3L136.7,124.2L136.9,122.1L138.5,120.6L138.7,119.7L137.3,118.3L136.3,116.1L135.7,112.9L136.7,110.1L136.5,107L134.9,102.6L135.4,98.4L133.9,96.7L135.6,92.7L134.3,91.2L133.7,89.6L131.8,89.1L131.9,86.9L130.9,85.8L130.8,84.4L127.5,82L130.2,79.8L133.8,80.3L135,79.7L135.6,80.1L136,79.7L134.6,76.2L134.6,75L130.9,71.3L129.2,68.7L129.6,65.9L133,61.2L136.3,60.6L141.1,57.7L140.4,56.8L140,54.4L141.2,52.1L139.3,51.5L140.2,49.7L143.9,49.2L147.9,49.5L148.6,50.6L148.8,52.4L151.8,53.7L152.9,54.9L150.4,59L151.4,60.3L154.4,60.4L156.8,59.7Z","c":[144.4,73.6]},{"id":"CO-CHO","n":"Chocó","r":"Pacífica","d":"M47.8,105.1L48.8,103.8L48.6,102.9L50.1,102.4L50.3,101.7L51.9,104.2L52.5,106.1L55.6,107.9L57.8,111.4L59.4,111.9L60,113.9L60,116.4L58.9,118L58.5,120.4L56.8,121.9L56.2,121.8L56,123.3L62,128.4L66.4,133.5L70,135.6L70.8,137.5L70.9,140.2L69.9,142.2L66.6,141.4L63.4,141.8L63,142.3L63.8,143.8L63.6,145.3L62.9,145.8L61.8,145.7L59.7,146.6L60.3,148.4L59.7,149.1L60.3,149.1L60.7,149.9L61.3,149.4L61.4,150.4L62.2,150.6L61.5,151.3L61.6,152L62.2,152L62.6,153L64.1,154.4L63.7,155.2L64.2,155.5L63.7,155.8L64.2,157.3L63.9,158.8L64.5,159.1L65.9,161.7L66.8,162.1L74.6,161.4L76.8,161.8L77.8,165.2L78.4,166L80.3,166.6L80.4,167.7L79.7,169.9L80.9,172.5L80.6,174.6L81.9,176.1L81,177.1L80.7,179.1L79,180.2L78.6,181.6L78.7,182.6L80.6,185.8L81.1,189.1L79.6,190.7L78.9,192.7L75.8,195.7L75.4,197.7L72.7,200L72.1,203.9L69.9,204.6L71.1,206.3L71.1,208.3L72.1,208.8L72.3,209.5L70.5,210.7L69.2,212.7L67.3,212.5L65.2,214.1L61.6,213L60.1,211.1L57.5,211.5L55.3,209.6L53.7,210L52.9,208.2L53.4,207.6L51,207.6L49.8,205.7L50.8,203.3L51.5,202.7L51.1,202.7L51.4,197.6L51.9,198.3L52.1,197.6L51.2,195.9L52.9,197.1L51.4,194.3L50.9,194.5L50.7,193.5L50.1,186.4L50.7,184.1L49.9,181L49.3,180.7L49.3,180.3L49.9,180.3L49.3,178.9L48,178L47,177.9L46.8,178.4L45.7,177.9L47.3,175.7L49.3,174.9L51.1,175.2L51.4,174.1L52.8,173.2L53.1,172.4L53.1,171.1L51.5,168.5L50.6,165.4L50.3,166L47.4,161.5L47.5,158.9L49.1,160.3L49.9,158.8L50,157.6L49.5,156.7L50.1,156.3L50.4,156.6L49.9,155.3L50.8,152.4L49.1,150.7L49.2,149.3L48,148.7L46.2,150.1L46.3,148.9L44.8,146.1L43,144.9L42.4,145.6L42.5,143.3L43.4,142.6L43.1,141.6L42.4,140.2L42.4,140.9L37.6,136.4L39.4,130.6L41,130.3L41.5,129.3L40.7,127L40.7,125.1L41.3,124.7L42.8,125.9L44.4,129.1L45.2,129.3L50.9,125L49.9,123.4L51.8,120.3L55.1,119.5L54.2,118.4L53.5,115.6L51.4,112L50.1,111.1L48.9,107L47.3,106.6L47.8,105.1ZM48.6,210.3L48.8,209.7L50,209.4L50.4,208.7L51.5,209.2L52.2,208.9L51.9,209.7L50.7,209.3L48.6,210.3ZM50.6,207.6L52.5,207.8L51.8,208.8L51.1,208.1L47.9,208.3L45.9,209.1L46,208.4L47.1,207.7L48.6,207.8L48,207.1L48.8,207.1L48.2,207L49.1,206.3L48.6,206.1L48.8,205.8L50.6,207.6Z","c":[65.6,180.8]},{"id":"CO-COR","n":"Córdoba","r":"Caribe","d":"M72.3,97.1L72.7,96.1L75.2,95.4L76.6,94.1L76.9,92.3L78.3,90.8L78.9,88.1L80.2,87.6L80.7,86L83.5,84.8L84.3,83.4L85.1,83.7L87.5,83.4L87.8,84L86.5,84.1L87.1,84.1L87.5,84.6L88.6,83.9L90.2,84L90.2,85.5L95.7,88.3L96.6,90.3L101.8,93L101.6,93.4L102.2,94.4L101.9,95.8L99.8,96.5L98.3,97.8L99.6,106.2L102.5,108.4L105,107.1L108.2,106.3L111.4,109.6L111.6,112L108.3,116.3L101.4,116.9L98.2,120.8L95.9,122.6L95.2,124.3L93.8,125.5L92.8,128.3L88.5,130L86.4,133.2L73.2,132.9L71.1,127.6L70.9,124.2L72.9,118.5L72.9,115.6L75.3,111.3L77.8,108.2L77.8,107.1L77.5,104.1L76.3,102.6L74.7,101.8L73.7,100.3L73.1,97.9L72.3,97.1Z","c":[91.3,107.5]},{"id":"CO-CUN","n":"Cundinamarca","r":"Andina","d":"M119,221.1L117.3,219.5L118.6,215.5L118.1,214.4L118.3,212.7L119.3,210.8L118.3,208.2L116.9,207.5L115.1,209L112.9,208.2L112,207.2L109.5,207.3L111.5,201.9L111.2,199.4L111.9,198.3L111,196.7L112.5,195.1L112.4,193.3L112.9,192.7L112.6,190.9L113.4,190.4L112.9,189.4L113.2,187.4L112.9,182.7L115,179L115,177.4L114.5,177L115.5,176.5L115,176.2L115.7,173.1L115.3,171.9L118,171L120.3,171.6L122.5,170.2L123.3,171L123.9,173.6L123.3,175.3L124.7,176.9L125,178.4L128.5,179.1L128.7,179.9L130.8,181L133,179.4L133.2,178.4L135.6,176.5L135.8,177.8L139.1,178.9L140.6,180.7L140.7,182.7L142.3,184.3L143.3,188.4L142.3,189.4L142.4,190.2L141.7,191.6L142.2,192.7L144.9,192.9L146,194.3L145.9,194.9L146.9,195.2L147.6,196.5L149.3,196.6L149.5,197.7L152,198.1L153.5,196.4L151.4,208.5L149.5,207.2L146,206.3L143.1,207.1L142.1,206.8L139.8,202.4L138.1,201.5L135.3,203.9L136.7,209.1L135.2,209.1L132.7,210.3L127.9,213.9L127.1,213.8L127.6,211.9L128.6,210.6L127.1,208L128.2,205.8L128,203.7L130.5,200.4L130.9,198.8L130.1,198.4L130.5,197.6L130.6,194.4L128.8,194L127.6,196.5L126.6,197.2L126.8,198L125.4,198.9L126.3,200L126.5,202L125.6,204.4L126.2,204.5L125.7,207.9L124.8,209.3L124.5,211.4L124.3,211.6L123,211L122.6,211.3L121.9,213.2L122,216.2L119,221.1Z","c":[129.3,187.3]},{"id":"CO-DC","n":"Bogotá","r":"Andina","d":"M127.1,213.8L125.8,213.5L125.5,213.8L124.7,215.3L123.4,216.7L123.2,217.8L121.2,220.5L120.6,221.7L119.7,221.7L119,221.1L120.7,218.7L122,216.2L122.2,215.3L121.9,213.2L122.6,211.3L123,211L124.3,211.6L124.5,211.4L124.8,210.3L124.8,209.3L125.7,207.9L126.2,204.5L126.1,204.4L125.6,204.4L126.5,202L126.6,201L126.3,200L125.4,198.9L126.8,198L126.9,197.7L126.6,197.6L126.6,197.2L127.1,196.9L127.2,196.6L127.6,196.5L128.1,195.2L128.8,194.6L128.9,193.9L130.6,194.4L130.4,195.5L130.5,197.6L130.1,198.4L130.5,198.9L130.9,198.8L130.5,200.4L130,200.7L128,203.7L128,204.3L128.3,205.1L128.2,205.8L127.2,207.4L127.1,208L127.5,209L128.6,210.6L128.3,211.2L127.6,211.9L127.5,212.6L127.1,213.8Z","c":[125.0,211.9]},{"id":"CO-GUA","n":"Guainía","r":"Amazonía","d":"M296.7,281.9L296.2,281.8L295.9,279.9L296.5,273L295.5,269L292,263.6L290.1,259.8L289.2,259.1L287.8,258.7L284.1,260.7L278.7,267.2L276.1,268.2L274.4,268L273.6,267.3L271.7,263.4L270.1,262.6L269.8,261.6L267.7,266.1L268.4,266.3L268.6,267.5L269.7,267.7L270.5,268.7L242,268.7L237.5,267.5L230.3,269L225.3,267.3L222.6,264.8L223.7,261.8L224,259.1L226.6,256.9L225.6,255.3L225,255.1L222,256L219.7,255.8L219.2,256.6L216.8,255.7L214.7,256.1L214.5,255.4L211.6,254.1L208.6,249.3L204.8,247.3L214.6,243.2L217.9,241.3L218.5,240.2L219.8,239.4L219.5,237.3L220.2,236.5L219.1,236L221.7,233.3L222.6,233.5L222.7,232.5L223.4,233.1L223.1,231.4L223.7,231L222.9,229.7L223.6,228L224.9,227.8L225.2,226.4L224.5,225.4L226.3,225.3L227.4,225.9L228.3,224.7L229,224.4L229.7,225.3L230.1,224.6L233.2,224.4L234.7,225.2L234.9,223.7L235.8,223.1L235.8,221.5L239.1,220.8L240.1,221.5L242.2,220.9L243.2,221.2L243.7,220.5L245.9,221.7L246,222.3L247.1,221.8L247.9,222.3L248.3,223.4L249.5,222.3L251.3,222.6L251.9,221L252.7,221.5L254.1,221L255.1,221.4L255,220.5L256.6,220.3L256.7,219.5L257.9,218.9L259,219.2L260.5,218.6L261.3,218.9L262.3,217.7L263.9,217L263.7,216.1L265.5,215.8L266,214.8L265.5,214.1L265.9,213.5L268,213.9L268.3,215.4L269.9,214.6L270,215.9L270.6,215.7L272.1,213.9L273.2,215.1L274,214L274.4,215.5L275.5,215L277.3,215.9L279.2,215.1L281.1,213L283.2,219.7L284.1,220.5L286.3,220.8L288.6,225.9L291,227.8L290.9,228.8L288.8,231.6L287.5,232.2L278.2,240.7L277.8,243L278.6,242.1L280.3,241.8L281.8,242.6L283.3,242.5L284.1,243.4L284.5,245.4L286.3,245.8L290.5,250.6L293.8,252.5L294.1,253.9L293.1,255.6L294,258.3L295.5,259.5L295.1,262.2L296.7,264.5L298.7,270L298.9,272.1L299.9,274L299.9,275.8L301.1,277.6L300.7,279.1L301.3,280.7L296.7,281.9Z","c":[253.0,245.1]},{"id":"CO-GUV","n":"Guaviare","r":"Amazonía","d":"M152.8,287.8L150.5,286.8L150,285.8L148.8,285.3L144.5,281L144.1,278.7L138.8,272L138.9,255.9L139.7,253.2L140.4,252.7L140.7,253.3L142,252.8L142.5,253.5L143.8,253.7L144.1,252.7L144.5,254.1L145.3,253.7L145.7,254.1L146,253.5L146.5,254.1L147.1,253.7L148.7,253.7L148.8,253.1L149.6,252.7L151.3,253.3L151.8,252.5L152.3,252.8L153.3,252.1L154.2,252.1L156.4,250.8L156.2,249.7L159,247.7L159.8,247.6L161,248.6L161.8,247.4L162.6,247.3L163.3,248.5L164.1,247.1L164.9,248.1L164.9,246.9L165.8,246.6L165.4,245.8L166.5,246L168.6,245.3L169.9,244.3L171.2,244.8L171.9,243.9L172.6,245.3L172.7,243.9L174,243.4L173.9,242L174.3,241.5L175.8,241.2L176.8,242.1L179.1,242.8L182.6,242.1L183.6,241.3L184.4,242.4L184.8,240.8L186.2,241.8L187,241.3L187.2,242.3L187.7,242.4L189.2,241.5L191.4,241.5L192,241L193.4,241.7L194,241L194.7,241.4L195.6,240.3L196,241.1L197.2,241.5L198.5,240.8L199.5,241.3L201.6,241L202.9,241.5L203.1,242.5L203.3,241.2L204.4,242.1L204.9,241.4L205.2,242.4L206.2,242.1L207.1,243L208.6,242.5L208.9,243.2L210.1,242.2L209.9,241.1L211,242L212.3,241.8L214.6,243.2L204.8,247.6L208.6,249.3L211.6,254.1L214.5,255.4L214.7,256.1L216.8,255.7L219.2,256.6L219.7,255.8L222,256L225.3,255.1L226.6,256.7L226.5,257.3L224,259.1L224,259.6L221.7,261.3L215.9,262.3L214.6,263.2L210.4,264.4L204.9,264L203.4,265.5L198.8,267.9L196.3,269.8L193.2,268.4L192.9,271.6L189.4,279.7L189.4,280.8L190.5,283.2L190,283.2L189.4,282.1L188,285L186.5,286.4L184.5,286.7L183.8,288L177.8,294.1L176.8,293.9L176.3,293.1L175,292.5L173,292.3L172.3,291.2L171.2,290.5L171.2,288.8L170.4,289L170,287.6L169,287.3L168.4,285L167.3,284L165.6,283.5L161.8,281.1L161,281.3L160.5,282.3L159.1,281.3L158.1,281.8L157.3,284.9L153.9,287.6L152.8,287.8Z","c":[182.6,265.6]},{"id":"CO-HUI","n":"Huila","r":"Andina","d":"M109.3,239.2L107.4,240.6L105.6,243.6L105.7,244.6L106.8,245.6L106.8,246.7L104,249.2L103.2,249.4L101.9,248.9L101.3,249.2L99.6,253.7L96.8,256.1L93.7,261.2L91.9,262.8L86.8,269.7L83.9,272.2L82.8,272.6L79.5,272.2L74.7,270.7L73.2,269.6L70.9,266.2L69.2,264.9L68.6,263L69.5,261.4L69.4,259.6L70.1,258.9L72.1,259.3L72.9,259L72.9,258.1L74.4,255.5L73.6,253.2L73.9,251.9L76.3,253.4L77.4,253.6L81.8,251.9L83.8,250.2L85.9,251.8L86.7,251.7L87.9,250.6L87.2,249.3L88.2,245.9L87.6,244.7L82.2,239.7L83.6,239.2L86.4,240.6L87.4,240.6L88.2,239.2L91.9,235.8L93.3,232.4L95.5,229.3L96.7,229.3L98.4,228.2L99.3,228.1L100.7,229L101.8,228.2L102.6,228.7L103.5,227.6L106,227.6L105.3,230.8L107.7,231.3L109.1,231L112.2,227.4L112.3,225.6L113.2,224.6L113.4,223.4L117.3,219.5L119,221.1L118.9,221.8L116.1,226.4L115.2,231.8L114.5,233L111.1,235.4L109.3,239.2Z","c":[93.8,246.3]},{"id":"CO-LAG","n":"La Guajira","r":"Caribe","d":"M194.7,25.6L194,25.6L191.8,26.9L178.9,30.4L172.3,42.3L170.5,42.1L166.7,43.1L164.9,47L162.3,49.5L160.6,53.8L156.8,59.7L154.4,60.4L151.4,60.3L150.4,59L152.9,54.9L151.8,53.7L148.8,52.4L148.6,50.6L147.9,49.5L143.9,49.2L140.2,49.7L139.2,45.8L139.5,42.7L140.8,41.4L141.2,39.3L147.7,38.9L153.4,34.1L156.3,32.6L160.9,29L166.4,27.1L168.3,26.9L172.4,24.7L175.3,19.5L175.2,17.2L174.6,16.4L175.3,15.9L179.4,15.9L178.3,17.3L179.4,18.3L180.2,18L180.7,17.1L181.8,17L181.7,15.9L180.9,15.2L179.9,15.5L179.6,15.2L181.7,13.3L182.7,13L183.2,13.1L182.4,13.9L183.4,14.2L184.6,13.5L185.1,12.2L185.5,12.1L185.4,12.5L186,13.2L186,12.6L187.5,11.7L186.3,12L186.8,11.4L186,11.7L186.2,11.1L185,12.1L185.9,10.9L190.4,11.4L192.1,12.5L195.5,13.4L197.2,14.7L200,20.2L199.3,21.6L195.4,23.9L194.7,25.6Z","c":[162.6,35.8]},{"id":"CO-MAG","n":"Magdalena","r":"Caribe","d":"M110.5,43.9L110.6,43.4L118.3,46.1L123.7,46.2L122.2,46.7L119,46.5L118.4,47.8L119.3,49.6L118.2,48.8L116.9,48.7L116.5,49.2L116.5,51.2L117.3,50.1L117.8,50.6L117.8,51.7L118.9,51.6L119,51.2L118.5,51.3L118.3,50.7L118.6,49.7L119.4,50.1L119.9,52L121.2,52L122.1,51.4L124.1,46.2L125.6,44.1L125.2,43L125.2,40.2L126.3,38.4L127.2,38.3L127.1,37.8L127.5,38.2L128.1,37.9L128.1,37.4L128.8,38.1L129.2,37.6L130.7,37.5L135,39.4L141.2,39.3L140.8,41.4L139.5,42.7L139.2,46L140.2,49.7L139.3,51.5L141.2,52.1L140,54.4L140.4,56.8L141.1,57.7L136.3,60.6L132.7,61.4L129.6,65.9L129.2,68.1L130.6,71L134.6,75L134.6,76.2L136,79.7L135.6,80.1L135,79.7L133.8,80.3L130.2,79.8L127.5,82L130.8,84.4L130.9,85.8L131.9,86.9L131.8,89.1L133.7,89.6L134.3,91.2L135.6,92.7L133.9,96.7L133.6,95.4L133.9,94.6L131.2,94.3L129.8,92.7L128.6,93.3L127.1,92.8L127.4,92.6L126.1,91.8L125.1,90.3L123.8,90L123.4,88.9L120.9,88.6L120.5,87.6L119.4,87.5L118.1,88.2L115.6,84.8L114.6,84.5L114,83.7L113,84L112.4,83.1L111.7,83.2L112.1,78.8L111,77.5L111.3,75.6L109.9,73.6L109.8,72L110,71.2L111.4,70.3L111.6,69.4L110.4,67.8L108.5,67L108.1,66L111.5,57.8L112.9,56.8L113.4,55.5L113.5,51.4L113,49.8L113.4,47.9L112.3,45.8L110.5,43.9Z","c":[122.5,61.0]},{"id":"CO-MET","n":"Meta","r":"Orinoquía","d":"M109.3,239.2L111.1,235.4L114.5,233L115.2,231.8L116.1,226.4L118.4,223.1L119,221.1L119.7,221.7L120.6,221.7L125.5,213.8L127.9,213.9L132.7,210.3L135.2,209.1L136.7,209.1L135.3,203.9L137.8,201.6L139.8,202.4L142.1,206.8L143.1,207.1L146,206.3L149.5,207.2L151.3,208.6L153.5,196.4L156.5,201.4L158.6,203.7L159.2,203.8L159.9,205.6L160.6,205.6L160.8,206.5L161.3,206.8L162.4,206.3L164.4,206.7L165.3,205.5L166.6,206.3L168.3,205.5L169.9,205.8L170.9,204.2L175.1,203.2L177.5,204.7L179.3,203.9L183.2,200.1L186.2,199.4L189.1,197.6L196,194.6L197.4,194.4L201.1,191.9L201.1,241.2L199.5,241.3L198.5,240.8L197.2,241.5L196.3,241.2L195.3,240.3L194.7,241.4L194,241L193.4,241.7L192,241L191.4,241.5L189.2,241.5L187.7,242.4L187.2,242.3L187,241.3L186.2,241.8L184.8,240.8L184.4,242.4L183.6,241.3L182.6,242.1L179.1,242.8L176.8,242.1L175.8,241.2L174.1,241.7L174,243.4L172.7,243.9L172.6,245.3L171.9,243.9L171.2,244.8L169.9,244.3L168.6,245.3L166.5,246L165.4,245.8L165.8,246.6L164.9,246.9L164.9,248.1L164.1,247.1L163.3,248.5L162.6,247.3L161.8,247.4L161,248.6L159.8,247.6L159,247.7L156.2,249.7L156.4,250.8L154.2,252.1L153.3,252.1L152.3,252.8L151.8,252.5L151.3,253.3L149.6,252.7L148.8,253.1L148.7,253.7L147.1,253.7L146.5,254.1L146,253.5L145.7,254.1L145.3,253.7L144.5,254.1L144.1,252.7L143.8,253.7L142.5,253.5L142,252.8L140.9,253.3L140.2,252.8L138.9,255.9L138.9,270.6L138.6,271L132.8,270.8L117.6,265.1L116.3,262.9L116.1,261L117.7,258.6L117.8,257.6L115.4,254.4L115,252.8L116.5,244.7L115,242.9L113.8,240.5L109.3,239.2Z","c":[155.2,225.3]},{"id":"CO-NAR","n":"Nariño","r":"Andina","d":"M19.8,279.8L18.7,279.2L17.9,277.8L15.3,275.6L15.7,275.4L14.7,274.2L14.5,272.6L13.6,272.9L10.7,270.7L14.9,266.3L16.9,266.1L21.4,267.2L22.1,264L21,264.5L21.1,262L20.6,261.3L20.1,261.4L19.6,262.5L19.2,262.4L18.3,257.4L21.4,251.6L21.7,251.2L21.7,252.8L22.5,250.1L23,250.2L24.8,247.9L26.8,246.4L28.5,249L29,249L28.6,246.8L29.2,246.1L30.1,249.1L31.9,250.2L33.1,249.6L32.8,246.4L35.5,247.9L36.2,248.7L36.7,250.5L36.3,252.8L38.9,257.7L42.2,258.6L48.4,256.7L51.5,257.9L51.8,258.3L51.2,260.5L54.3,262.9L52.2,265.5L51.3,269.5L53.5,270.1L55.4,269.5L56.7,270L58,269.1L60.4,268.5L62.7,271.4L62.5,272.6L60.8,273.9L61.1,278.5L60.4,279.1L59.7,278.9L59.2,280.6L56.9,281.5L57,284.2L58.3,285L58.1,286.1L56.2,290L53.3,293.3L56.4,296L56,297L57,300.6L56.5,301.5L54.6,301.9L50.4,301L48.9,300.2L47.8,294.4L46,294.2L43.6,292.8L42.9,290.3L42.2,289.8L38.7,290.6L37.4,290L37.1,289L33.2,288.4L29.1,285.5L26.7,284.7L23.5,281.4L21.5,281.3L20.7,279.7L19.8,279.8ZM32,246.9L32.8,249L32.5,249.7L31.9,249.9L30.2,248.2L29.9,247.7L30.4,246.8L29.9,245.9L30.2,245.5L31.1,245.5L32,246.9Z","c":[35.6,271.6]},{"id":"CO-NSA","n":"Norte de Santander","r":"Andina","d":"M154.5,86.9L155.8,91.5L158.9,90.6L159.7,91.3L159.5,92.1L162.5,102.4L169.4,109.9L169.2,111.8L170.7,116.4L170.3,117L168.9,116.9L168.4,118.2L166.9,119.5L167.7,120.6L167.9,122L167.1,126.4L167.6,128.3L167.2,130.4L168.7,132.1L173.7,132.8L174.7,134.1L174.7,136.7L176.3,139.9L178.8,141.7L174.3,141L172.9,142.5L171.8,141.9L170.9,143.7L169.5,144.9L166.6,144L165.6,144.8L165.2,142L163.1,142.1L162.6,142.6L162.2,141.9L160.8,142.3L159.7,141.3L157.6,140.6L158.8,138.1L158.6,137L157.6,135.8L158.5,134.8L158.5,133.4L157.2,131.7L157.1,130.6L155.1,128.9L154.9,127.3L149.6,126.9L148.8,127.7L148.5,128.9L146.1,128.8L142.8,127.6L141.7,125.9L139.4,124.1L142.7,125.7L143.9,125.3L146,123L146.3,120.5L147.9,119L147.1,117.7L145.7,117.3L145.6,116L145,114.9L144.9,113.1L146,110L146.2,107.5L144.7,107.1L145,109L143.7,110.1L143.5,109.4L142.1,108.7L143,106.9L141.3,103.9L141.6,102.5L144.5,99.2L144,97.2L144.3,91.2L145,90.3L149.7,89.8L154.5,86.9Z","c":[159.1,115.9]},{"id":"CO-PUT","n":"Putumayo","r":"Amazonía","d":"M78.7,300.4L75.5,299L74.2,300.2L73,300.4L73.2,303.9L69.4,304.8L68,303.8L65.6,303.3L65.4,304.4L63.9,304L61.8,304.2L60.3,303.1L58,302.7L56.5,301.5L57,300.5L56,297L56.3,295.7L53.3,293.3L56.2,290L58.3,285.4L57,284.2L56.9,281.5L59.6,280.3L59.7,278.9L60.4,279.1L61.1,278.5L63.8,278.6L65.1,278.1L67.3,275.5L68.9,276.2L70.5,278.8L69.9,283.2L70.1,284.2L71.2,285.4L74.6,286.6L77.9,286.7L79.4,285.8L80.9,285.7L81.5,285L84.2,285.2L84.9,285.5L85.4,287.1L87.1,288.9L89.4,289.6L92.5,289.7L95.9,292L100.3,292.3L101.8,295.1L101.7,296.8L102.4,298.1L104.6,297.8L105.2,298.6L107,298.7L107.8,303.5L110.3,304.7L113,305.2L114.5,306.4L114.6,307.4L114.2,308.2L115.1,308.7L114.4,309.8L114.9,311.3L116.2,311.5L116.6,312.4L117.4,312.8L119.6,313L120.5,312L121.3,313.2L123,312.9L124.1,313.6L124.8,315.3L126.2,315.3L126.8,316.2L128,315.9L131.1,318.4L134.1,319.4L120.9,323.5L120.7,322.9L117.4,320.5L115.4,318.2L114.4,318.5L113.6,317.9L111.9,317.5L112.7,316.7L111.1,314.1L109.9,315.3L108.5,315L106.5,313.4L105.7,313.2L103.5,311L101.6,310.8L101.1,311.8L100.1,312.6L95.8,311L91.9,308.1L88,308L84.1,305.1L81.7,301.3L80.1,301.6L79.7,300.5L78.7,300.4Z","c":[93.7,299.9]},{"id":"CO-QUI","n":"Quindío","r":"Andina","d":"M97.5,196.8L96.6,199L95.3,199.7L94.8,200.3L94.2,201.7L93.5,202.6L93,203.7L92.5,206.9L91.6,208.2L91.1,208.6L89.9,210.7L88.6,212.1L87,211.4L86.8,211.1L86.8,210.3L87.1,209L88,207.1L88,205.6L87.5,204.5L85.6,203.8L85.7,203.3L86.1,203L85.9,202.6L85.9,200.7L86.3,199.3L87.1,198.1L88.8,198.3L89.8,198.2L89.9,198L89.8,196.9L90.1,196.7L91.1,197.1L94.1,197.2L95,197.9L95.3,197.9L96.3,197.6L97.5,196.8Z","c":[91.6,202.7]},{"id":"CO-RIS","n":"Risaralda","r":"Andina","d":"M86.4,178.3L86.4,181L86.8,181.3L87.7,181.2L89.7,180.5L90.9,181.5L91.1,182.2L91.5,182.7L90.9,183.6L90.3,183.8L89.3,183.6L88.9,183.2L88.5,183.3L87.8,183.1L87.3,183.5L87.3,184L87.6,184.4L87.6,185L86.8,187.3L86.3,187L85.6,187L84.7,189L85.2,189.6L85.4,190.6L86.3,191.6L87.3,191.9L88,191.2L88.1,190L89,188.9L90,191.2L90.9,191.3L91.6,190.6L91.9,190.8L92.3,191.6L95.1,191.9L96.1,193.2L97.8,194.8L97.5,196.8L96.3,197.6L95.1,197.9L94.1,197.2L91.1,197.1L90.2,196.7L89.8,196.9L87,196.3L86.5,196.4L86.7,195.9L86.5,195.4L85.5,195.7L84.8,195.4L84.8,195L84.4,194.3L84.8,193.8L84.8,193.1L83.8,193.2L83.4,193.1L83.3,192.1L82.4,191.4L81.1,189.1L81.2,188L80.8,187.4L80.8,186.7L80.6,185.8L78.7,182.6L78.6,181.6L79,180.2L80.7,179.1L81,177.1L81.9,176.1L82.6,176.5L82.9,177.1L83.9,177.8L84.7,178.1L86.4,178.3Z","c":[90.7,194.2]},{"id":"CO-SAN","n":"Santander","r":"Andina","d":"M139.8,124.4L141.7,125.9L142.8,127.6L146.1,128.8L148.5,128.9L148.8,127.7L149.6,126.9L154.9,127.3L155.1,128.9L157.1,130.6L157.2,131.7L158.5,133.4L158.5,134.8L157.6,135.8L158.6,137L158.8,138.1L157.6,140.6L159.7,141.3L160.8,142.3L162.2,141.9L162.6,142.6L163.1,142.1L165.2,142L165.6,144.8L166.6,144L167.2,145.7L167.1,148.7L165.7,152.5L165.7,153.9L163.9,155.5L162.8,155.6L161.7,153.3L160.4,152.2L159.7,152.4L159.7,153.2L161.1,155L160.6,158.3L160.8,160.2L159.5,161.1L159.1,162.3L157.3,163L154.9,166L154.3,167.4L151.7,167.1L150.1,166.2L149.5,166.4L147.9,169.5L146.3,169.3L144.8,171.9L143.5,170.5L143.5,169.7L145.1,167.9L145.6,166L144.3,164.3L142.8,163.4L140.9,165.8L140.1,167.9L139.5,172.7L137.1,171.7L133.7,172.9L133.3,172.1L131.4,172.4L130.6,171.9L129.6,170.5L128.7,170.2L128.2,169.1L126.6,168.4L125.2,169.7L124.6,169.6L124.4,168.4L125.1,166.4L124.3,164.8L123.9,164.3L122.3,165.1L120.8,164.2L119.3,162.3L118.4,159.2L121.7,155.8L121.1,154.6L121,152.4L121.6,151L123.8,150.3L128.2,147L130.4,143.7L132.6,142.6L133.5,141.5L132.6,139L132.3,135.9L133.2,131.9L132.9,130.1L134.8,127.7L135,125.9L134.7,125.3L135.2,122.8L133.8,117.4L134.3,115.5L135.9,114.1L136.1,115.6L137.3,118.3L138.7,119.7L138.5,120.6L136.9,122.1L136.7,124.2L139.8,124.4Z","c":[142.8,145.5]},{"id":"CO-SAP","n":"San Andrés y Providencia","r":"Insular","d":"M26.4,69L25.9,67.8L26,66.5L26.7,65.5L27.6,64.8L27.9,65.5L26.8,70.2L26,70.3L25.6,69.7L26.4,69ZM46.5,20L46.3,18.7L46.8,17.4L47.6,16.7L48.4,17.2L48.8,18.2L48.4,19.1L47.6,19.8L46.5,20Z","c":[26.8,67.8]},{"id":"CO-SUC","n":"Sucre","r":"Caribe","d":"M90.2,84L90.8,84.2L92,83.1L93.1,80.5L93.1,79.1L92.1,77.5L90,77.2L91.6,75.2L92.8,70.9L93,67.8L95.3,66.6L94,68.9L94.3,69.2L95.5,69L95.8,70.8L95.4,72L97.9,72.9L99.1,72.8L97.9,78.6L99.8,77.7L102.5,78.6L105.3,81L106.7,81.2L106.4,82.8L108.3,82.7L109.2,83.5L108.3,85.7L109.3,89.8L110.2,90.4L111.1,92.2L115,94.8L117.8,98.5L116.4,100.5L117.6,106.9L117.1,108.4L116.4,108.3L115.6,110L111.5,111.3L111.4,109.6L108.2,106.3L105,107.1L102.5,108.4L99.8,106.5L99.2,105.5L98.3,97.8L99.8,96.5L101.9,95.8L102.2,94.4L101.6,93.4L101.8,93L96.6,90.3L95.7,88.3L90.2,85.5L90.2,84Z","c":[103.7,93.7]},{"id":"CO-TOL","n":"Tolima","r":"Andina","d":"M117.3,219.5L113.4,223.4L113.2,224.6L112.3,225.6L112.2,227.4L109.1,231L107.7,231.3L105.3,230.8L106,227.6L103.5,227.6L102.6,228.7L101.8,228.2L100.7,229L99.3,228.1L98.4,228.2L97.6,228.9L95.1,229.7L93.3,232.4L91.9,235.8L88.2,239.2L87.4,240.6L86.4,240.6L83.6,239.2L82.2,239.7L81.9,237.1L80.3,235.5L81.9,230.5L81.4,229.4L81.9,226.9L83,224.6L83.2,222.5L87.8,213.8L89,213L88.6,212.1L92.5,206.9L93,203.7L94.6,200.6L96.8,198.7L97.6,197L97.8,194.8L99,192.9L98.4,191.5L99.3,189.3L98.5,188.6L98.8,187.9L100.2,186.7L101.1,186.7L102.8,185.8L103.9,186.1L105.4,183.5L108.3,182.6L110.9,182.5L112.9,183L113.2,187.4L112.9,189.4L113.4,190.4L112.6,190.9L112.9,192.7L112.4,193.3L112.5,195.1L111,196.7L111.9,198.3L111.2,199.4L111.5,201.9L109.5,207.3L112,207.2L112.9,208.2L115.1,209L116.9,207.5L118.3,208.2L119.3,210.8L118.3,212.7L118.1,214.4L118.6,215.5L117.3,219.5Z","c":[101.9,215.5]},{"id":"CO-VAC","n":"Valle del Cauca","r":"Andina","d":"M47.9,230.8L47.8,229.7L49.9,228.7L51.4,230.3L50.2,228.3L50.6,227.7L51.1,228.1L50.7,227.5L51.1,225.7L51.5,225.7L51.5,226.5L52.7,226.7L52.2,226.1L52.5,225.9L51.9,225.7L52.5,225.2L51.2,225.2L51.3,224.9L52.4,224.9L51.9,224.6L52.4,224.4L52.2,224.1L54,224.1L53.6,223.8L54.5,222.1L55,222.3L56.2,221.7L54.9,221.7L54.8,221.4L56,220.8L54.6,221.1L54.2,220.2L54.4,219.8L56,220.4L54.8,219.8L56,219.3L55.4,218.5L55.8,218.1L56.2,218.8L56.5,218.5L56.3,217.5L57.4,217.2L58.3,216L56.8,216.2L57.1,215.9L56,215.7L56.1,216.7L54.7,217.5L53,217.8L52.1,217.3L52.5,216.8L51.6,216.2L51.8,214.7L52.6,214.3L52.5,214.9L54,214.5L53.2,214.5L54.5,212.4L52.7,211.4L52.7,212.4L51.4,212.7L51.2,214.4L50.4,215.7L50.1,214.9L48.7,213.7L48.7,212.9L49.3,212.9L48.6,210.3L50.7,209.3L51.9,209.7L52.9,208.2L53.7,210L55.3,209.6L57.5,211.5L60.1,211.1L61.6,213L64.7,214.1L65.5,214L67.3,212.5L69.2,212.7L69.9,211.3L72.4,209.2L71.1,208.3L71.1,206.3L69.9,204.5L72.1,203.9L72.7,200L75.4,197.7L75.8,195.7L78.9,192.7L79.6,190.7L81.1,189.1L83.3,192.1L83.4,193.1L84.8,193.1L84.4,194.3L84.9,195.5L86.5,195.4L86.5,196.4L89.8,196.9L89.8,198.2L87.1,198.1L86.3,199.3L85.9,200.7L86.1,203L85.6,203.8L87.5,204.5L88,205.6L86.8,211.1L88.6,212.1L89,213L87.8,213.8L83.2,222.5L83,224.6L81.8,227.4L81.4,229.4L81.9,230.5L81.1,232.9L76.8,231.2L72.5,230.4L71.9,231.2L72.4,231.9L72.2,233.1L70.6,234.1L69.7,235.4L69.2,235L68.4,235.6L67.8,235L66.9,235.4L64.3,233.6L63.1,235.5L62.1,235.8L58.7,234L56.4,233.4L52.8,235L51.4,233.8L50.1,233.9L49,231.8L47.9,230.8Z","c":[68.8,224.0]},{"id":"CO-VAU","n":"Vaupés","r":"Amazonía","d":"M230.3,269L230,269L230,284.6L232.5,283.8L233.3,284.6L235.6,284.3L239,284.5L240.4,285.3L242.3,284.5L244.9,286.3L245.5,287.4L245.4,288.2L246.8,289.2L246.2,289.7L246.4,291.9L245.8,292.5L247.1,294L247,294.7L246.6,294.8L243.3,295.2L243.2,294.2L241.8,294.6L239,292.4L236.2,293.5L235.6,294.4L233.8,294L231.2,295.4L225.6,296.2L225.2,295.9L224.9,313.8L228.1,317.5L229.9,318.2L230.5,319.2L232.6,320.9L234.9,321.8L235.6,322.6L236.5,325.5L235.4,327.6L236.7,329.5L237.7,332.4L239.8,334.2L239.7,336.2L240.9,338.4L240.4,339.7L239.3,338.3L236.9,337.3L234.9,337.9L234.9,335.3L233.3,333.9L232.6,333.9L231.9,335.1L229.8,334.6L228.2,335.3L227.8,334.7L228.8,332L227.2,332.5L226.5,332.1L225.7,332.7L224.1,332.6L223.5,333.4L224.8,335.1L224.2,335.8L223.2,335.7L221.8,334.6L222.1,332.9L220.7,333.7L219.8,332.4L221.4,330.5L220,328L220.9,327.3L220.7,323.5L219.2,323.4L219.2,322.8L221.3,320.2L219.8,319.7L218.6,320.4L218.5,321.3L215.8,321.2L215.6,319.8L214.5,318.6L212.9,318.6L211.8,317.7L210.7,317.8L208.8,316.7L207.7,317.7L206.2,317.7L204,313.5L204.2,311.7L203,310L201.6,310.1L199.2,309.1L198.4,307.2L196.2,307.6L192.5,305.4L189.7,305.7L186.1,303.8L183.8,301L182.3,301.5L182.4,300L180.2,298.3L180.3,296.7L179.6,296.1L179.2,296.5L178.8,296.2L177.8,294.1L183.8,288L184.5,286.7L186.5,286.4L188,285L189.4,282.1L190,283.2L190.5,283.2L189.4,280.8L189.4,279.7L192.9,271.6L193.2,268.4L196.3,269.8L198.8,267.9L203.4,265.5L204.9,264L210.8,264.3L214.6,263.2L215.9,262.3L221.7,261.3L224,259.6L222.8,265.1L226.5,267.9L230.3,269Z","c":[212.5,291.0]},{"id":"CO-VID","n":"Vichada","r":"Orinoquía","d":"M287.4,161.4L286.6,162L286.5,163.3L288,165.1L288.2,166.5L286.7,167.3L283.3,171.2L282.8,174.3L283.5,177L282.7,178.5L278.9,180.9L278.1,182.9L278.8,185L278.5,187.1L279.3,188.5L278.5,192.5L278.6,196.2L277.4,201.2L279.3,203.7L279.6,205.6L279.2,208.4L279.7,210.3L281.2,212.6L279.2,215.1L278.2,215.8L275.5,215L274.4,215.5L274,214L273.2,215.1L272.1,213.9L270.3,215.9L269.8,215.7L269.9,214.6L268.3,215.4L268,213.9L265.9,213.5L265.5,214.1L266,214.8L265.5,215.8L263.7,216.1L263.9,217L262.3,217.7L261.3,218.9L260.5,218.6L259,219.2L257.9,218.9L256.7,219.5L256.6,220.3L255,220.5L255.1,221.4L254.1,221L252.7,221.5L251.9,221L251.3,222.6L249.5,222.3L248.3,223.4L247.9,222.3L247.1,221.8L246,222.3L245.9,221.7L243.7,220.5L243.2,221.2L242.2,220.9L240.1,221.5L239.1,220.8L236,221.4L235.8,223.1L234.9,223.7L234.7,225.2L233.2,224.4L230.1,224.6L229.7,225.3L229,224.4L228.3,224.7L227.4,225.9L226.3,225.3L224.5,225.4L225.2,226.4L224.9,227.8L223.6,228L222.9,229.7L223.7,231L223.1,231.4L223.4,233.1L222.7,232.5L222.6,233.5L221.7,233.3L219.1,236L220.2,236.5L219.5,237.3L219.9,239L217.3,241.7L214.6,243.2L212.3,241.8L211,242L209.9,241.1L210.1,242.2L208.9,243.2L208.6,242.5L207.1,243L206.2,242.1L205.2,242.4L204.9,241.4L204.4,242.1L203.5,241.2L203.1,242.5L202.9,241.5L201.1,241.2L201.1,191.9L203.5,187.2L205.3,186.3L209.9,182.5L210.3,180.7L215.8,177.2L218.3,176.4L222.1,175.9L223.6,175.1L226.8,171.3L228.9,166.7L230.9,164.7L237.7,164.5L242.5,162.2L244.5,164.1L249,160.8L255,161.6L259.2,162.7L260.4,161.9L263.6,161.3L267.1,161.8L270.9,160.6L273.9,160.9L276.2,160.4L276.7,159.4L278.5,158.5L284.6,159.6L287.4,161.4Z","c":[244.7,192.6]}],"capitales":[{"n":"Bogotá","p":[128.8,199.6],"k":0},{"n":"Arauca","p":[208.3,139.8],"k":1},{"n":"Armenia","p":[90.6,201.2],"k":1},{"n":"Barranquilla","p":[111.6,46.9],"k":1},{"n":"Bucaramanga","p":[151.7,138.8],"k":1},{"n":"Cali","p":[70.9,228.4],"k":1},{"n":"Cartagena","p":[94.5,60.4],"k":1},{"n":"Cúcuta","p":[166.2,119.9],"k":1},{"n":"Florencia","p":[92.0,271.4],"k":1},{"n":"Ibagué","p":[101.3,203.5],"k":1},{"n":"Inírida","p":[276.6,217.5],"k":1},{"n":"Leticia","p":[227.6,410.8],"k":1},{"n":"Manizales","p":[94.4,188.6],"k":1},{"n":"Medellín","p":[93.1,159.4],"k":1},{"n":"Mitú","p":[222.4,281.2],"k":1},{"n":"Mocoa","p":[67.9,282.4],"k":1},{"n":"Montería","p":[85.6,99.8],"k":1},{"n":"Neiva","p":[99.0,239.7],"k":1},{"n":"Pasto","p":[52.3,280.9],"k":1},{"n":"Pereira","p":[90.6,194.6],"k":1},{"n":"Popayán","p":[68.4,251.9],"k":1},{"n":"Puerto Carreño","p":[286.5,161.6],"k":1},{"n":"Quibdó","p":[67.2,173.4],"k":1},{"n":"Riohacha","p":[156.9,33.0],"k":1},{"n":"San Andrés","p":[27.7,66.6],"k":1},{"n":"San José del Guaviare","p":[163.3,248.3],"k":1},{"n":"Santa Marta","p":[126.0,40.1],"k":1},{"n":"Sincelejo","p":[97.8,87.0],"k":1},{"n":"Tunja","p":[145.9,176.8],"k":1},{"n":"Valledupar","p":[148.8,58.5],"k":1},{"n":"Villavicencio","p":[139.5,210.3],"k":1},{"n":"Yopal","p":[168.9,181.7],"k":1}],"rios":[{"n":"Amazonas","d":"M299.4,375.5L298.3,375.5L296.1,373.8L293.3,373.6L291.8,372.1L290,371.9L286.5,376L280.2,377.8L278,379.6L276.1,383.3L276.2,388.3L275,390.1L268.4,389.8L266,389L262.7,390.4L260.4,389.9L254.4,391.7L248.9,391.8L242.6,394L240.3,399L240.9,404.5L238.4,408.1L240.3,409.6L240.6,410.4L240,411.3M227.3,411.7L225.8,409.2L222,406.7L220.7,403.4L218.1,401.6L215.4,403.1L211.5,402.8L207.4,404.5L200.7,405.9L198.6,405.3L197.8,403.4L196.5,402.7L191.3,402.6L188.3,399.9L186.3,399.3L185.2,397.2L184.8,391.3L182.6,390.1L177.3,393L172.4,394.4L163.1,392.8L159.4,392.7L153.5,394.5L148.8,399.6L150.2,401.2L149.6,404.2L150.6,405.9L150.3,408.5L148.5,409.5L146.2,408.4L145.8,411.5"},{"n":"Atrato","d":"M74,170.9L73.4,173.4L72.5,173.5L70.9,177L70,177.7L68.9,177L67,177.4L66.6,170.9L65.8,169.9L66.4,168L64.5,166.4L64.5,164.4L65.3,164.8L65.4,163.7L66.2,162.9L65.6,160.9L63.9,158.8L64.1,154.4L62.2,152L61.6,152L62.2,150.6L61.4,150.4L61.3,149.4L60.7,149.9L59.7,149.1L60.3,148.4L59.4,146.1L60.6,145.6L61.4,144.3L60.9,141.9L59.9,141L60.8,138.7L59.6,137.2L58.5,137.9L57.6,134.6L56.5,133.3L56.3,131.3L57.4,130.1L57.2,129.2L55.8,128.4L57.1,128.5L55.9,125.5L56.2,121.8L58.2,120.8L59.1,117.6L62.9,114.7"},{"n":"Caquetá","d":"M70.2,278.1L70.6,279.4L69.9,283.2L71.2,285.4L74.6,286.6L77.9,286.7L81.8,284.9L84.6,285.3L87.1,288.9L89.4,289.6L92.5,289.7L95.9,292L100.3,292.3L101.8,295.1L101.7,296.8L102.4,298.1L104.6,297.8L105.1,298.6L107,298.7L107.8,303.5L113,305.2L114.5,306.4L114.2,308.2L115.1,308.7L114.4,309.9L114.9,311.3L116.2,311.5L117.4,312.8L119.6,313L120.5,312L121.2,313.2L123,312.9L124.1,313.6L125.1,315.5L126.2,315.3L126.8,316.2L128,315.9L132.2,318.9L135.9,319.8L138.1,319.5L141.5,322.5L145.4,322.8L146.8,322.2L149.8,324.5L150.8,324.6L152.8,324.2L154.8,322.6L157.5,324.4L160.7,323.4L165.2,326.4L168.6,323.4L170.9,325.1L174.6,323L175.4,323.3L177.6,328L180.9,328.5L182.7,329.5L183.8,331.6L185.3,332.7L188.3,332.2L189.7,332.7L189.1,335.8L190.4,336.8L192.8,336.5L195.5,335L198.4,335.2L200.2,336.4L202.9,339.5L207,340.6L210.5,343.5L212.8,343.3L215,344.8L219,343.8L224.5,346.8L226.1,346.4L228.6,340.2L230.1,338.7L231.3,338.7L234.9,340.6L236.3,340.5L239.6,338.8M239.6,338.8L240.4,340.8L239.8,346.7L241.3,348.1L243.4,348.6L245.8,350.1L249.9,353.9L256.4,352.6L260.2,352.9L269.4,349.4L273,349.2L282,349.8L287,352.5L292.1,353.1L295.5,354.9L297.7,355.2"},{"n":"Cauca","d":"M71.4,253.5L70.6,251.5L66.2,250.1L64.7,248.6L64.9,246.2L66.4,244.4L65.9,239.5L68.5,237.5L70.5,234.3L72.2,233.1L71.9,231.2L72.5,230.3L71.4,225.3L72.9,220.9L74.5,218.8L74.2,216.9L76,214L75.5,212.4L77.9,209.7L78.1,207.8L82.5,199.4L82.2,198L83.2,195.4L84.6,194.1L85.1,192.6L86.9,192.8L88,191.2L88.1,190L90.2,186.8L93,177L92,171.8L86.5,167L86,164.1L86.7,162.2L86.4,157.6L87.8,152.3L86.4,149.8L86.3,147L87.3,142.3L88.6,139.8L90.5,139.5L91.4,138.2L97.3,134.8L99,133L99.3,131.3L98.1,128L99.9,126.1L100.6,123.9L101.7,122.9L101.9,121.1L102.7,120.5L101.7,117.3L107,117.7L109.4,116.4L111.4,116.5L112.1,113.3L116.7,110.5L117.6,106.9L117.3,104.4L118,103.7L118,100.5L119.3,98.5L119.4,97.2L117.6,94L115.8,93.5L113.3,91.1L112.7,88.9L114,86.4L112.9,85L112.9,83.8"},{"n":"Guainía","d":"M121.1,220.4L125,219L128.9,220.6L130.5,218.8L132,218.4L134.8,219.8L135.8,221.4L136.8,225.8L140.8,228.5L142.9,228.9L148.8,234.6L148.6,237.2L149.4,240.5L150.7,240.9L152.1,242.3L153.1,241.5L154.1,242.3L156,242L157.8,243.2L159.2,242.9L160.8,246.1L160.4,248.3M160.4,248.4L161,248.6L162.6,247.3L163.5,248.4L164.1,247.1L164.9,248.1L164.9,246.9L165.8,246.6L165.4,245.8L166.5,246L169.9,244.3L171.2,244.8L171.9,243.9L172.6,245.3L172.7,243.9L173.7,243.4L175.3,245L177,245.1L178.6,242.5L180.1,242.5L180.5,243.6L182.6,242.7L186.5,243.3L187.1,242.2L187.8,243.2L190,242.8L193,243.7L193.3,244.7L195.5,244.3L200.9,245.7L201.6,245.5L201.9,244.3L202.5,245.2L203.4,244.6L204.6,245L207.8,242.5L208.8,240.2L208.1,239.5L208.5,238.1L210.1,236.9L211,237.2L211.5,236.3L211.2,233L213.4,231.5L214.5,232.4L217.2,231.1L217.2,228.4L218.6,229.9L219,228.4L224.6,228L225.2,226.4L224.5,225.4L227.4,225.9L229,224.4L229.7,225.3L230.1,224.6L233.2,224.4L234.7,225.2L235.1,223.5L237.2,224.1L238.4,225.2L238.9,224.4L240.7,225.4L244,225.1L244.6,223.6L247.2,225.2L247.3,223.2L248.6,223.3L249.5,222.3L251.3,222.6L251.9,221L255.1,221.4L255,220.5L256.6,220.3L257.9,218.1L259.6,217.2L260.8,217.7L260.3,215.9L262.3,215.9L262.9,214.8L266,214.8L265.9,213.5L268,213.9L268.3,215.4L269.9,214.6L270,215.9L272.1,213.9L273.2,215.1L274,214L274.4,215.5L275.5,215L278.2,215.8L281.1,213.1L280.8,211.9M218.5,260.6L220.3,260.7L223.5,259.4L225.5,260.1L229.4,258.7L231.7,259L233.6,257.5L236.3,257.8L242.3,255L248.7,256L250.6,257L256.4,256.8L258.9,253.4L261.1,252.2L266.5,255L268.4,253.4L268.6,250.2L271.4,247.3L272.4,248.1L273.8,245.4L275,245.2L276.4,243.4L278.6,242.1L280.3,241.8L281.8,242.6L283.3,242.5L284.5,245.4L286.3,245.8L290.5,250.6L293.7,252.5L294.1,253.9L293.1,255.6L294,258.3L295.5,259.5L295.1,262.2L296.2,263.5L298.7,270L299.9,275.8M299.6,288.7L297.7,288.1L296,288.9L294.9,288L293.5,288.6L292.6,290.6L292.4,296.1L290.6,299.6L291.9,307.9L293.1,310L294.8,310.9L295.7,312.7L297.5,314.2L299.6,314.3"},{"n":"Magdalena","d":"M135.7,114.4L136.7,108.7L134.9,102.6L135.4,98.4L133.6,96.1L133.9,94.6L131.2,94.3L129.8,92.7L128.6,93.3L127.1,92.8L125.1,90.3L123.7,90L123.3,88.9L120.9,88.6L120.5,87.6L118.1,88.2L115.6,84.8L114,83.7L113,84L112.4,83.1L111.7,83.2L112.1,78.8L111,77.5L111.3,75.6L109.9,73.6L109.8,72L111.6,69.4L110.4,67.8L108.5,67L108.1,66L111.5,57.8L113.4,56L113,49.8L113.5,48.4L110.3,42.8M70.8,263.4L72.7,263.1L78,264.9L81.6,262.8L82.7,261.5L86.2,260.7L90,258.1L90.7,256.9L90.3,255.5L93.3,252.9L92.7,251.1L95,248.5L95,246.8L96.6,244.7L97.9,244L99.6,241L99.3,239L100.7,235.9L100.1,234.1L101.1,232.4L100.8,230.9L102.6,227.5L103.6,227L103.4,225.9L104.3,225.3L104.5,223.3L107,220.8L108.1,217.8L109.7,215.3L111.6,207.8L111.5,207.3L109.5,207.3L111.5,201.9L111.2,199.4L111.9,198.3L111,196.7L112.4,195.1L112.6,190.9L113.4,190.4L112.9,189.4L112.8,182.7L115,179L114.6,176.8L115.5,176.5L115,176.2L115.7,173.1L115,171.5L115.5,169.3L116.7,168L116.3,166.5L117.1,166L116.3,162.7L117.2,160.2L121.6,156.1L121,152.4L121.6,151L123.8,150.3L128.2,147L130.4,143.7L133.5,141.5L132.3,135.9L133.2,131.9L132.9,130.1L134.7,127.7L135.2,123.3L133.9,116.9L134.3,115.5L135.8,114.4"},{"n":"Meta","d":"M133.9,197.9L132.7,199.9L133.2,204.9L135.5,209L137.7,209.9L136.5,212.5L153.2,215.7L153.9,215L154.4,215.4L154.6,214.3L156,213L156.6,209.3L158,207.5L160.4,207.3L160.8,206.5L164.4,206.7L165.3,205.5L166.6,206.3L168.3,205.5L169.3,205.9L170.9,204.2L175.1,203.2L177,204.5L178.4,204.4L183.2,200.1L186.2,199.4L200.5,192.5L201.9,191L203.5,187.2L209.9,182.5L210.7,180.3L215.8,177.2L222.1,175.9L224.3,174.5L226.8,171.3L228.9,166.7L230.9,164.7L237.7,164.5L242.5,162.2L244.5,164.1L249,160.8L259.1,162.7L260.4,161.9L263.6,161.3L267.1,161.7L270.8,160.6L273.9,160.9L276.2,160.4L276.6,159.4L278.5,158.5L284.5,159.6L287.5,161.2"},{"n":"Mira","d":"M37.2,302.2L35.9,299.3L32,297.9L31.1,294.4L28.9,291.4L26.5,289.5L22.4,288.2L21.8,287.4L22.1,284.4L21.7,281.1L20.9,280L21.2,278.3L19.5,275.7L18.3,275.5L17.1,272.8L15,270.6L14.2,268.9L13.5,268.9L13.2,267.0"},{"n":"Orinoco","d":"M299,220.9L297.8,218.7L298.6,216.1L297.3,215L288.8,215.3L286.2,213.6L283,213.3L280.8,211.9L279.1,208.3L279.3,203.7L277.3,201.2L278.6,196.1L278.5,192.5L279.3,188.5L278.5,187.1L278.3,181.9L279.8,180.2L282.8,178.4L283.6,176.7L282.7,174.2L283.3,171.2L286.7,167.3L288.2,166.5L288,165.1L286.5,163.2L286.6,162L288.4,160.2L290.2,159.9L291.5,157.3L295,155L295.2,150.7L297.3,147.2L296.8,145.6L297.4,143.6L296.1,140.4L298.4,138.2L299.9,137.9"},{"n":"Putumayo","d":"M62.2,278.7L62,281L59.5,282.2L59.3,283.1L69.3,294.1L70.1,297.6L72.5,298.9L72.5,299.9L71.9,299.9L74,300.3L75.7,298.9L77.6,300.2L79.7,300.5L80.1,301.6L81.7,301.3L84.1,305.1L87.3,307.6L88.8,308.2L91.9,308.1L96.8,311.5L100.1,312.6L101.6,310.8L102.4,310.7L104,311.3L105.6,313.2L108.5,315L109.9,315.3L111.1,314.1L112.7,316.7L111.9,317.5L114.4,318.5L115.4,318.2L117.3,320.5L120.8,323L122.1,326.2L121.6,327.3L123.5,328.8L123.9,330.1L122.5,330.6L124.4,333.3L127.9,334.5L129,333.8L129.9,335.9L131.2,335.6L131.2,336.6L132.7,336.7L134.2,339L135.5,339.4L136.7,338.4L137.2,339.2L139.5,340.1L141.2,342.9L141,344L142.8,345.5L143.1,347.7L142.3,348.4L142,350.2L144.2,352.2L146.3,353L147.1,352.4L148.3,352.5L148.6,351.8L150.1,352.9L150.9,355.5L150.7,357L152.1,359.8L150,363.1L150.9,365L152.7,366.3L153.4,365.2L155,366.1L156.3,368.2L159.4,367.1L160.4,367.7L161.1,366.8L161.6,368.1L163.2,366L169.6,368.8L171.9,368.4L172,367.6L174.4,367.8L177.2,365.7L179.9,365.8L182.6,362.3L184.7,361.2L185.1,362.6L186.3,362.1L189.7,363.3L190.6,365.6L191.6,364.1L192.7,365.8L192.5,367L195,366L197.6,366.1L199.7,364L202.1,364.2L201.8,363.1L202.7,362.7L204.9,363.1L207.6,365.4L209.6,365.9L211,368.8L212.2,368.7L212.7,367.7L215.8,370L217.9,369.7L217.8,371.4L219.9,371.1L220.8,373L222.1,372.9L222.9,374.1L224,373L225.2,375.1L228,374.1L228.7,375.5L232.2,375.2L232.7,378.6L234.1,378.9L234.2,380L236,380.9L239.1,378.1L239.6,379L239.4,380.7L239.9,380.9L241.9,379.6L245.5,380.6L246.3,382.1L247.6,381.1L249.2,382.1L251.1,381.3L252.3,382.5L253.4,381.2L255,380.8L255.2,379.5L254,379L254.4,378.7L256,379L257.2,378.5L257.8,379.2L258.9,378.9L260.4,379.7L263.5,379.2L264.5,380L265.4,379.2L267.8,382.7L270.4,382.3L270.9,382.6L270.8,384L273.7,384.7L276,384.3"},{"n":"Vaupés","d":"M292.2,308.6L286.3,309.4L274.8,306.3L274.1,306.5L273.4,308.2L271.7,307.7L269.3,309.9L265.8,309L263.8,307.3L264.5,306L264.5,304.3L260.9,303.8L258.6,302.7L257.4,301.9L256.6,300L253.9,300.7L252.1,299.7L250.5,299.9L249.3,297.9L247.8,300.8L246.9,300.8L246.3,300L246.7,297L245.3,295L247.1,294.4L245.8,292.5L246.8,289.2L245.4,288.2L245.5,287.3L243.9,285.3L241.9,284.4L240.4,285.3L239,284.5L233.3,284.6L232.2,283.8L230,284.6L228.3,286.3L226.8,285.3L227.9,283.4L222.8,278.6L221,278.8L218.6,282.2L215.8,282.7L215.3,283.5L209.9,280.9L207.3,281.1L206.8,281.6L208.2,282.1L209.6,284L208.9,286.6L209.2,288.2L207.7,288.6L206.7,287.9L205.9,288.7L204.5,287.7L203.6,290.3L202.8,288.9L201.9,289L201.8,287.6L199.7,287L198.8,287.7L198.4,286.6L196.3,286.0"}],"vecinos":[{"id":"PER","n":"Perú","d":"M18.8,414L21.3,408.4L21.7,405.5L23.2,404.8L23.6,402.4L25.1,401L24.9,398.5L25.5,398.3L25.5,396.3L26.7,391.4L29,391.8L29.7,394.2L31.2,393.5L31.4,392.3L30.4,390.7L38.3,381.8L68,370.9L80.8,361.1L93.2,346.9L97,332.2L98.5,333.4L101.4,333.1L99.8,327.9L99.8,326L100.8,325L100.6,323L97.2,320.6L95.3,315.9L93,314.4L92.1,314.3L91.5,313.1L92,312.6L96,313.9L98.7,313.6L100.8,312.1L101.9,310.7L104,311.3L105.7,313.2L108.5,315L109.9,315.3L111.1,314.1L112.7,316.7L111.9,317.5L114.4,318.5L115.4,318.2L117.4,320.5L120.8,323L122.1,326.2L121.6,327.3L122.6,328.6L123.6,328.9L123.9,330.1L122.6,330.6L124.4,333.3L127.9,334.5L128.6,334.5L129,333.8L129.9,335.9L130.4,336.2L131.2,335.6L131.3,336.6L132.7,336.7L134.2,339.1L135.5,339.4L136.7,338.4L137.2,339.2L139.5,340.1L141.3,342.9L141,344L142.8,345.5L143.1,347.7L142.4,348.4L142,350.2L144.2,352.2L145.5,352.3L146.3,353L147.2,352.4L148.3,352.5L148.6,351.8L150.1,352.9L150.1,354.1L150.9,355.5L150.7,357L152.1,359.8L150,363.1L150.9,365L152.4,365.6L152.7,366.3L153.4,365.2L155,366.1L156.3,368.2L159.4,367.1L160.4,367.7L161.1,366.8L161.6,368.1L163.2,366L165.2,367.2L168.1,367.7L169.6,368.8L171.9,368.4L171.9,367.7L172.7,367.5L174.4,367.8L177.2,365.7L179.9,365.8L182.6,362.3L184.7,361.2L185.1,362.6L186.4,362.1L189.7,363.4L190.7,365.6L191.7,364.1L192.7,365.8L192.2,366.5L192.5,367L195,366L197.6,366.1L199.7,364.1L201.9,364.3L202.1,362.7L204.9,363.1L207.7,365.4L209.6,365.9L211,368.8L212.2,368.7L212.7,367.7L214.9,368.9L215.9,370L218,369.7L217.8,371.4L220,371.1L220.9,373L222.1,372.9L222.9,374.1L224.2,373.2L225.3,375.2L208.9,400.8L214.8,403.1L216,402.8L217.5,401.7L219.1,401.9L221.3,404.2L222,406.7L226.3,409.7L227.4,411.7L227.2,413L226.1,414L225.2,414L224.2,412.4L223.2,412.3L221.4,414L218.9,411.9L219.1,410.1L218.6,409.4L217.9,410L216.2,409.2L214.2,410.4L213.4,409.4L212.5,410.7L211.4,410L211,408.8L209.9,410.1L208,409.7L206.6,410.3L206.3,411.7L204.3,414Z"},{"id":"BRA","n":"Brasil","d":"M302,414L204.3,414L206.3,411.7L206.6,410.3L208,409.7L209.9,410.1L211,408.8L211.4,410L212.5,410.7L213.4,409.4L214.2,410.4L216.2,409.2L217.9,410L218.6,409.4L219.1,410.1L218.9,411.9L221.4,414L223.2,412.3L224.2,412.4L225.2,414L226.1,414L227.2,413L240.1,344.1L240.9,338.4L239.7,336.2L239.8,334.2L237.7,332.4L236.7,329.5L235.4,327.6L236.5,325.5L235.6,322.6L232.6,320.9L229.9,318.2L228.1,317.5L224.9,313.8L225.2,295.9L225.6,296.2L231.2,295.4L233.8,294L235.6,294.4L236.2,293.5L239,292.4L241.8,294.6L243.2,294.2L243.3,295.2L246.6,294.8L247.1,294L245.8,292.5L246.4,291.9L246.2,289.7L246.8,289.2L245.4,288.2L245.5,287.4L244.9,286.3L242.3,284.5L240.4,285.3L239,284.5L233.3,284.6L232.5,283.8L230,284.6L230,269L237.5,267.5L242,268.7L270.5,268.7L269.7,267.7L268.6,267.5L268.4,266.3L267.7,266.1L269.8,261.6L270.1,262.6L271.7,263.4L273.6,267.3L274.4,268L276.1,268.2L278.7,267.2L284.1,260.7L288.1,258.7L290.1,259.8L295.5,269L296.5,273L295.9,279.9L296.2,281.8L301.3,280.7L302,281.3Z"},{"id":"ECU","n":"Ecuador","d":"M15.3,275.6L19.2,279.6L20.7,279.7L21.5,281.3L23.5,281.4L26.7,284.7L29.1,285.5L32.2,287.9L37.1,289L37.4,290L38.7,290.6L42.2,289.8L42.9,290.3L43.6,292.8L46,294.2L47.8,294.4L48.6,299.6L49.5,300.7L54.1,302L57,301.6L58,302.7L60.3,303.1L61.8,304.2L65.4,304.4L65.6,303.3L68,303.8L69.4,304.8L73.2,303.9L73,300.4L74.2,300.2L75.8,298.9L77.6,300.2L79.7,300.5L80.1,301.6L81.7,301.3L84.1,305.1L87.3,307.6L88.8,308.2L91.9,308.1L95.8,311L100.1,312.6L99,313.5L96.6,313.9L94,312.9L92,312.6L91.5,313.1L92.1,314.3L93,314.4L95.3,315.9L97.2,320.6L100.6,323L100.8,325L99.8,326L99.8,327.9L101.4,333.3L98.5,333.4L97.2,332L93.2,346.9L80.8,361.1L66.6,371.8L38.3,381.8L30.4,390.7L31.4,392.3L31.2,393.5L29.7,394.2L29,391.8L26.7,391.4L25.5,396.3L25.5,398.3L24.9,398.5L25.1,401L23.6,402.4L23.2,404.8L21.7,405.5L21.3,408.4L18.8,414L-2,414L-2,286.1L0.3,284.3L7.2,283.6L9.8,280.8L10.9,281.4L11.4,283.1L11.8,282.9L12.9,280.2L13.5,280.3L14.2,279.1L15.7,279.3L14,278.3L15.2,276.8L15.3,275.6ZM13.5,277L13.6,279.5L13.3,280.1L12.7,279.8L12.2,280.3L11.3,279.1L13.5,277Z"},{"id":"PAN","n":"Panamá","d":"M-2,78.9L-1.2,80.3L0.1,80.3L0.3,79.7L6.5,81L11.9,80.2L12.2,80.7L11.8,80.9L9.9,81.2L9.8,83L12.3,83.1L13.5,83.8L17.7,83.1L20.7,84L21.7,83.5L34.2,88.3L37.7,92.1L38.6,92.7L38,91.1L38.5,91.3L41.1,94.7L41,95.3L41.8,96.6L43.9,98.4L44.3,98.6L44,97.7L45.6,99.8L46,99.4L46.3,101.1L47.6,101.9L50.1,102L48.6,102.9L48.8,103.8L47.5,105.4L47.3,106.6L48.9,107L50.1,111.1L51.4,112L53.5,115.6L54.2,118.4L55.1,119.5L51.8,120.3L49.9,123.4L50.9,125L45.2,129.3L44.4,129.1L42.8,125.9L41.3,124.7L40.7,125.1L40.7,127L41.5,129.3L41,130.3L39.4,130.6L37.6,136.4L37,136.2L34.8,133.8L34.8,132.6L32.3,130.8L31.4,129.3L31.1,129.7L30.9,128.2L30.4,128.7L30.3,127.4L28.1,125.4L28.4,124.3L25.7,120L24.7,116.6L25.4,115.5L25.6,116.3L27.3,116.5L29.1,115.2L29.4,113.8L27.8,111.9L28.9,111.8L28.9,110.9L30.3,111.4L31.4,108.5L31.9,108.3L32.2,109.4L33.9,110.3L35,112.3L36.8,112.9L36,111.9L37.8,112.4L40.4,115.2L41.4,114.9L39.4,113.9L38,112.2L34.5,111L33.5,108.3L33.9,108L32.9,107L33,105.7L32.2,104.7L32.9,108.1L31.4,106.8L30.6,108.3L29.3,108.8L29.2,108L30.3,107.8L29.8,105L29.8,107.5L28.9,107.2L29.4,106.4L28.9,106L28.4,107.3L27.6,106.3L26.3,107.8L25.3,104.8L26.5,108.5L25.8,109.9L24.3,108.6L24.2,107.2L23.8,107.8L23.5,107.3L23.5,105.8L22.4,104.2L23.5,104.2L23,102.8L20.3,101.6L20.4,99.4L20.3,100.6L19.5,101L18.8,100.1L17.7,99.8L17,98.1L16,97.3L16,98.2L15.1,98.4L14.2,96.6L9.1,94.1L9.2,92.5L8.6,92L11.7,90.5L10.5,91.2L9.9,90.9L8.3,92L9.1,93.2L8.4,94.1L7,93.5L6.6,93.9L1.9,93.5L-0.4,94L-1.2,94.8L-1.6,95.5L-1.1,96.4L-2,95.5ZM8.9,110.6L9.6,111.7L8.7,111.9L8.2,113L8.1,111.1L8.5,110.4L8.9,110.6ZM9.2,108.8L8.1,108.3L8.3,107.7L9.2,108L9.2,108.8ZM13.8,107L13.8,106.6L14.5,107.1L15.1,109.8L14.6,110.9L13.5,110.6L13.1,111.2L13.5,112.7L11.9,110.7L12.3,109.7L11.8,107.3L13.8,107Z"},{"id":"VEN","n":"Venezuela","d":"M302,281.3L300.8,279.6L301.1,277.6L299.9,275.8L298.7,270L296.2,263.5L295.1,262.2L295.5,259.5L294,258.3L293.1,255.6L294.1,253.9L293.8,252.5L290.5,250.6L286.3,245.8L284.5,245.4L284.1,243.4L283.3,242.5L281.8,242.6L280.3,241.8L278.6,242.1L277.8,243L278.2,240.7L287.5,232.2L288.8,231.6L290.9,228.8L291,227.8L288.6,225.9L286.3,220.8L284.1,220.5L283.2,219.7L281,212.2L279.5,209.8L279,207.6L279.6,205.6L279.3,203.7L277.4,201.2L278.6,196.2L278.5,192.5L279.3,188.5L278.5,187.1L278.8,185.5L278.1,182.9L278.3,181.9L279.8,180.2L282.7,178.5L283.5,177L282.8,174.3L283.3,171.2L286.7,167.3L288.2,166.5L288,165.1L286.5,163.3L286.6,162L287.5,161.2L286.6,161.2L284.6,159.6L278.5,158.5L276.7,159.4L276.2,160.4L274.9,160.8L270.9,160.6L267.1,161.8L263.6,161.3L260.4,161.9L259.2,162.7L255,161.6L249,160.8L244.5,164.1L242.5,162.2L239.8,163.1L223.4,142.7L221.8,142.5L218.9,143.5L215.7,141.8L214.3,141.8L212.7,139.9L211.2,140.2L209.7,139.6L205.1,140.4L202.3,142.2L199.3,142.2L198.2,142.9L196,142.4L195.6,141.4L191.4,141.7L190.4,141.2L188.4,141.3L187.7,140.7L186.6,140.8L186.6,141.3L184.1,141.3L184.1,141.7L182.3,142.4L178.8,141.7L176.3,139.9L174.7,136.7L174.7,134.1L173.7,132.8L168.7,132.1L167.2,130.4L167.6,128.3L167.1,126.4L167.9,122L167.7,120.6L166.9,119.5L168.4,118.2L168.9,116.9L170.3,117L170.6,115.5L169.2,111.8L169.2,109.5L162.5,102.4L159.5,92.1L159.7,91.3L158.9,90.6L155.8,91.5L154.5,86.9L149.7,89.8L145.4,89.9L150.5,81.4L152.2,80.1L155.1,74.5L155,70L156.3,65.8L156.8,59.6L160.6,53.8L162.3,49.5L164.9,47L166.7,43.1L170.5,42.1L172.3,42.3L179.4,30.1L191.8,26.9L194,25.6L194.7,25.6L194.5,27.1L193.7,27.2L193.5,27.8L179.6,31.8L179.4,33.7L180.1,36.9L182.1,40.8L184.2,43.4L187.6,45.6L186.3,46.3L185.9,45.4L184.8,45.1L184.2,45.6L185.5,47L185.6,48.9L186.5,50.7L188.8,52.7L188,54.7L187.5,59.1L184.5,61.1L181.1,66.7L179.4,67.5L177.6,71.7L175.7,74.2L176.5,75.9L178.7,78.3L179.9,81L178.8,79.5L178.5,80.2L179.6,81.6L179,82.1L178.3,81.5L178.8,83L180.2,82L180.6,82.5L180.6,82L182.4,83.5L181,83.6L180.9,84.8L181.3,83.8L182.6,83.8L184.4,85.2L185,84.8L184.9,87.1L183,88.4L184.8,88.3L185,90L184.4,90.9L185.6,92.2L189.2,93L196.8,90.3L199,87.1L201.1,86.2L200.4,80.7L201.7,76.1L200.5,74.5L200.9,73.4L198.7,70.7L197.6,70.5L196.2,66.4L193.9,64.7L191.4,60.4L191.4,57.9L189.6,56.4L189.7,55.6L190.6,54.9L189.8,53.5L190,52.2L188.6,50.6L191.9,50.9L191.7,49.1L192.7,47.9L190.6,47L195.6,46.3L205.7,41.3L210.1,40L214.2,39.9L215,39.1L214.4,39.7L214.3,39.1L214.9,38.9L216.1,39.1L219.6,37.4L221,37.6L222.7,36.4L222.8,34.7L224.1,35.7L224.6,35L225.6,35.4L225.2,33.8L223.6,33.5L224.2,33.3L222.6,32.4L225.9,33.7L228.3,33.7L230.2,35.5L231.4,35.5L232.6,33.9L230.9,29.4L230.7,29.8L230.1,29.4L222,31.5L221,30.9L221.4,29.5L220.9,28L221.6,28.4L221.6,27.7L221.2,27.1L220.8,27.7L219.3,25.4L219.7,23.4L221.4,20.6L221.6,19.3L223.1,19.2L225.5,17.3L228.3,18.2L230.5,21.6L231.1,26.7L232.6,30.8L233.7,33L235.5,34.8L236.4,34.9L238.5,33.8L241.4,34.1L244,33.1L247.8,34.2L249,35.1L253.7,35.1L256.3,37L258.7,37.7L262.8,41L264.4,41.7L264.7,41.2L265.1,42.9L267.7,47.8L266.3,47.4L265.4,47.9L268.6,48.8L266.6,49.6L266.4,50.6L267.5,54.2L270.3,57.9L275.8,58.8L277.2,58.5L277.6,59.1L279.7,58.1L294.2,56.7L298,55.3L302,55.3ZM282.5,22.4L283,22.5L282.5,22.4Z"}]},"mundo":{"w":1000,"h":448,"paises":[{"id":"ABW","n":"Aruba","k":"North America","d":"M308,196.9L307.7,196.3L308,196.9Z","c":[307.8,196.7]},{"id":"AFG","n":"Afganistán","k":"Asia","d":"M666.4,108.9L669.5,109.3L670.7,110.2L672.4,109L673.6,109.7L673.6,108.2L675.3,108.1L675.1,107L676.2,105.3L678.5,107.1L678.9,109.7L680,111.1L683.5,108.5L684.4,109.3L685.9,108.7L687.5,109.3L686.3,109.6L686.8,110L685.8,110.7L681.4,111L679.4,113L681.4,116.1L680.3,118.3L681,119.9L678.1,120.1L679.7,122.5L678,123.4L678.4,127.1L677.6,128.2L675.6,127.6L674.4,128.6L674.9,129.2L674.3,129.6L672.6,129.5L671.8,131L672.2,134.3L667,135.9L662.8,135.9L658.2,134.3L659.8,130.1L659.2,129L656.9,128.7L655,123L655.6,121.8L654.5,121.3L654,119.8L654.9,119L654.3,118.4L654.9,117.2L654.8,114.7L657.8,116.2L658.7,115.9L659.4,115.2L659.3,113.9L661.3,113.4L662.3,112.3L662.3,109.6L664.1,109.2L664.3,108.2L666.4,108.9Z","c":[669.3,119.6]},{"id":"AGO","n":"Angola","k":"Africa","d":"M536.3,260.7L534.5,262.3L534.7,264.6L533.8,264.9L533.3,262.1L535.5,259.9L536.3,260.7ZM566,283.9L565.7,291.7L560.3,291.8L560,303.8L560.3,305L563.5,308.8L556.3,310.2L551.4,309.4L550,307.9L538.1,308L535.6,306.4L534.1,307.3L531.9,307.4L532,302.2L534.4,293.4L537.4,289.1L538.1,284.6L535.9,277.1L537,274.6L534.1,266.1L536.5,265.2L545.5,265.4L548.6,273.6L553.5,273.1L554,270.1L555,269.5L557,269.2L557,270.5L560.3,270.7L560.2,278.7L561.4,281.6L561.2,284.8L566,283.9Z","c":[549.4,288.8]},{"id":"AIA","n":"Anguila","k":"North America","d":"M329.2,175.8L328.7,175.9L329.2,175.8Z","c":[329.1,175.7]},{"id":"ALB","n":"Albania","k":"Europe","d":"M547.1,94.3L546.8,93.3L547.7,91.8L549.8,93.3L550,96.2L551.6,98.2L549.9,101.4L547.4,98.9L547.7,95L547.1,94.3Z","c":[549.3,98.1]},{"id":"ALD","n":"Åland","k":"Europe","d":"M541.7,41.4L542.2,41.8L541.3,42.1L541.7,41.4Z","c":[541.5,41.9]},{"id":"AND","n":"Andorra","k":"Europe","d":"M504.1,92.2L503.5,91.9L504.1,92.2Z","c":[503.7,92.1]},{"id":"ARE","n":"Emiratos Árabes Unidos","k":"Asia","d":"M649,149.1L649.6,151.4L648.9,152.3L648.6,151.5L648.1,151.8L648.3,154.1L649,154.7L647.7,155.1L647.5,159.8L640.4,158.7L637.3,154.6L637.2,153.7L638.2,155L640.1,154.4L643.4,154.6L644.7,153.9L648.2,147.6L649,149.1ZM641.9,154L642,153.5L641.9,154ZM643.5,154.3L642.7,154.3L643.5,154.3Z","c":[645.5,156.8]},{"id":"ARG","n":"Argentina","k":"South America","d":"M350.4,353.5L350.2,359.5L351.1,367.6L355.4,371.2L355.5,373.4L357.2,374.5L357.8,376.1L356.7,380.2L355.4,381.4L348.6,383.2L345.4,382.5L346.6,384.4L347.2,389.3L344.5,390.2L341,388.8L340.5,389.3L342.2,393.2L343.9,394.2L345.1,393.2L346.1,395.1L345.3,395.7L343.8,394.5L342.8,395L344.7,395.9L343.1,397.8L343.7,402.3L342.4,402.2L340.9,403.1L340.3,405.5L343.4,408.4L346.2,409.4L346.4,410.3L345.6,410.9L346.7,411.2L344.1,414.2L344.5,417L343.7,417.6L342.3,416.6L342.6,417.1L341.9,417.3L343.4,417.7L342.4,418.7L342.4,420.3L343.8,421.6L342.9,421.9L344.2,422.1L346.2,424.1L342.4,423.1L337.8,422.9L336.2,421.7L335.2,419.3L333.4,419.4L330.7,415.7L332,413.7L332,412.1L331,411L331.4,407.3L329.9,404L330.4,403L328.2,401.6L330.1,401.5L330.1,400.9L328.3,400.4L327.1,396.8L325.8,396L325,393.8L325.7,393L323.8,389L323,385.3L323.1,383L324,381.7L321.4,376.1L322.6,373.5L321.4,370.8L322.2,367.3L321.4,364.2L320.7,363.9L317.8,357.4L318,354.2L318.7,353.5L317.5,350.5L317.7,347.4L318.9,342.9L320.2,342.3L319.1,340.5L318.7,335.7L318,334.4L318.6,333.2L320.7,331.9L321,328.2L320.4,327.6L322.4,323.9L323.7,325L326.9,325.4L328,327.6L328.7,324.7L331.6,324.6L337.4,330.9L346.7,335.8L347.6,337.2L345.9,343.5L351.8,344.4L352.4,343.5L353.6,343.9L355.5,341.2L355.4,337.4L357,337.4L358.3,339.7L358.4,342.8L354.1,346.6L354.3,347.3L353.7,347.2L350.4,353.5ZM349.1,431L346.2,424.9L347.6,426.1L347.3,426.6L351,428.8L356.5,430.5L356.2,431.1L354.1,431.5L349.1,431ZM358,430.6L359.6,430.7L358,431.1L358,430.6ZM346.9,383.8L346.3,383.5L346.9,383.8Z","c":[336.1,364.9]},{"id":"ARM","n":"Armenia","k":"Asia","d":"M610.4,101.2L607.4,99.8L606.2,96.7L609.9,96.1L611.6,97.5L611.3,98.2L613,99.7L612.2,100.3L614.8,101.7L615.2,103.8L614.3,103.9L612.9,101.7L610.4,101.2Z","c":[610.0,98.8]},{"id":"ASM","n":"Samoa Estadounidense","k":"Oceania","d":"M32.8,296.8L33.2,296.5L32.8,296.8Z","c":[32.8,296.7]},{"id":"ATF","n":"Tierras Australes y Antárticas Francesas","k":"Seven seas (open ocean)","d":"M659.7,414.7L662.7,414.8L662,415.6L660.6,415.6L661.6,415.9L661.1,416.4L659.1,415.9L658.2,416.4L659.2,413.9L659.9,413.3L659.7,414.7ZM660,414.5L660.4,414L660,414.5Z","c":[659.3,415.2]},{"id":"ATG","n":"Antigua y Barbuda","k":"North America","d":"M332.2,180.1L332,179.6L332.2,180.1ZM332.3,178.1L332.1,177.6L332.3,178.1Z","c":[332.1,178.9]},{"id":"AUS","n":"Australia","k":"Oceania","d":"M893.6,287.9L893.4,296.8L893.8,297.2L895.4,296.3L897,298.9L896.1,304.3L896.9,306.2L895.8,311.1L896,313.7L897.6,315.2L898.4,315.1L898.8,316.6L900.9,318.4L900.4,319.5L901.2,323.1L900.7,326.2L901.3,326.6L902.1,325.2L902.8,326.6L903.3,326.1L902.4,329.8L904.1,332.2L904.8,338.8L902.7,343.1L901.5,348.3L894.7,357.8L891.6,361.3L886.3,365.2L879,372.7L874.7,378.4L868.7,379.7L864.5,382.1L862.8,382.3L863.2,382.7L862.3,383.7L862.4,382.8L861.7,382.9L861.9,382.1L861.2,381.7L862,380.7L860.2,381.6L859.9,381L861.5,380.2L861.3,379.6L856,382.6L854.2,381.2L851.7,381.1L850.1,379.6L849.9,377.4L851.5,374.5L851.1,371.9L851.9,372L852.3,371.2L849.1,372L851,370L851.6,367.2L848.7,370.4L846.5,370.8L847.4,369.7L848.4,369.7L852.2,365.2L853.6,361.8L850.4,365.3L847.6,366.7L844.7,369.9L843.9,369.8L843.2,368.6L844.1,368.5L844.7,364.3L843.7,363.1L844.6,361.7L843.7,360.5L841.8,359.6L840.3,359.8L838.4,358L832.4,358.8L827.3,360.7L823.6,360.8L818.2,363.2L814.8,366.3L805.4,366.5L798.7,370.1L795.3,369.9L792.8,367.7L793.8,364.9L794.5,365.4L795.5,364.5L798.1,359.4L798.2,354.8L799.6,349.9L799.1,346.2L799.7,343.6L798.9,339.5L799.5,339.2L799.5,340.9L800.2,340.6L800.3,337.5L800.4,339.3L800.8,338.9L800.8,340L801.5,339.9L802,338.4L801.5,333.3L805.8,324.2L805.5,326.3L807.7,324L814.2,319.8L816,320L821.3,317.4L822.5,317.5L826.8,316L831.8,310.5L832,307.6L834.8,304.4L835.6,308.4L836.1,306.6L836.7,306.9L837,306.2L836.3,304.6L837,303.5L837.4,304.2L839.8,304.3L838.9,303.9L839.9,302.3L839.5,302.7L839.3,301.9L839.7,301L840.5,300.2L841.4,300.8L841,299.7L841.7,299.2L842.4,299.6L842.3,298.1L843.8,296.4L843.7,297.4L844.7,297.3L845.2,295.4L846.5,296.1L847.7,294.5L849,295.6L850.5,298.1L849.7,300.4L851.5,298.3L852.7,298.7L853,299.7L853.3,298.7L854.1,299.7L854.9,298.5L854,296.9L857.2,292.9L857.2,291.6L858.8,289.7L859.4,290.1L860.8,288.3L861.1,289.1L863.8,289.2L864.7,288.5L864.9,286.8L863.4,286.1L862.8,285.5L863.2,285.1L871,288.8L873.7,287.4L872.9,288.9L873.7,288.8L873.8,289.6L875.3,287.9L876.2,289.4L874.3,292.6L872.7,292.9L872.3,295.2L870.2,298.9L876.2,305.4L878.2,306.1L878.4,307.7L880.2,309L881.5,308.8L885.5,303.1L886.9,299.4L888.6,291.6L889.6,290.8L889.2,289.4L891.5,284.2L892.8,283.4L892.8,287.4L893.6,287.9ZM904.9,338L906.9,334.4L904.9,338ZM879.8,304.9L878.7,305.5L879.3,304.5L880.2,304.3L879.8,304.9ZM874.5,294.7L875,294.8L874.6,296.5L873.2,296.3L873.7,295L874.5,294.3L874.5,294.7ZM858.8,286.9L859.1,287.4L857.6,287.3L858.6,285.6L858.8,286.9ZM859.4,285.8L861.3,285.1L861.9,286L860,287.8L859,286.7L858.8,285.2L859.4,285.8ZM799,339.1L799.1,337.2L799,339.1ZM847.4,372.4L848.5,372.8L846.3,373.6L844.4,372.9L847,371.9L847.4,372.4ZM861.8,381.1L861.2,381.2L861.8,381.1ZM861.1,381.5L860.5,381.7L861.1,381.5ZM901.7,318.5L901.7,318L901.7,318.5ZM903.1,330L903,331L903.1,330ZM901.7,325.3L901.8,324.8L901.7,325.3ZM903.4,343.9L902.6,344.9L903.4,343.9ZM903.3,343.5L903.9,342.5L903.3,343.5ZM896.6,311L896.3,311.9L896,311L896.6,311ZM875.9,285.8L876.6,284.4L875.9,285.8ZM875,286.6L875.5,286.1L875,286.6ZM873.9,302L873.9,301.3L873.9,302ZM873.5,301.4L873.6,301L873.5,301.4ZM879.2,306.9L879.4,306.4L879.2,306.9ZM873.2,294.8L873.3,294.2L873.2,294.8ZM864.9,285.5L865.1,284.3L864.9,285.5ZM842.4,297.6L842.4,297.1L842.4,297.6ZM840.2,300.6L840,300.1L840.2,300.6ZM810.7,320.2L810.3,320.5L810.7,320.2ZM855.3,389L857.6,390.2L862.5,389L862.9,389.5L860,393.5L860.3,392.8L859.1,393.7L856.9,396.5L856.3,396.7L857,395.8L855.9,396.1L856.1,395.4L853.1,397.9L851.3,397.7L852.2,397L851.5,396.9L851.4,395.8L852.4,393.6L852.4,394.4L852.8,394L853.6,390.3L854.8,388.6L855.3,389ZM854.1,386.8L855.5,385.1L854.1,386.8ZM864.9,385.7L865.1,386.4L864,387.3L864.1,386L864.9,385.7ZM854.8,397.3L854,397.6L854.8,397.3ZM855.4,396.8L855.5,396.3L855.4,396.8ZM864.5,387.4L864.3,388L863.5,387.8L864.5,387.4ZM849.6,430.6L850.5,429.9L849.6,430.6Z","c":[856.7,332.2]},{"id":"AUT","n":"Austria","k":"Europe","d":"M522.3,77.5L522.8,76.6L523.8,77.5L524.4,76.7L525.8,77.1L528.5,76.2L530.4,76.9L529.8,74.8L532,73L534,73.5L534.6,72.3L539.1,73.2L539.9,75.3L539.8,76.2L538.3,76.3L539,76.7L538.6,78.3L537.5,79.3L534.3,80.1L529.3,79.3L528.5,78.1L525.7,79L524.3,78.4L523.8,78.8L522.3,77.5Z","c":[533.0,76.8]},{"id":"AZE","n":"Azerbaiyán","k":"Asia","d":"M610.6,101.4L613,101.7L614.3,103.9L612.7,103.5L610.6,101.4ZM621.5,105.3L619,104L619.6,103.4L619,102.7L619.4,102.2L618.4,101.3L615.2,103.8L614.8,101.7L612.2,100.3L613,99.5L609.9,96.1L610.5,95.6L613.8,96.7L614,96.1L612.5,94.9L612.9,94.2L616.8,96.4L618.4,94.5L621.1,97.7L623.8,99.3L621.8,99.6L621.5,105.3Z","c":[615.9,99.0]},{"id":"BDI","n":"Burundi","k":"Africa","d":"M584.8,252.3L584.5,254.1L585.4,254.5L585.5,255.6L583.1,259.5L581.6,260L580.7,253.1L582.4,253.8L583.1,252.1L584.8,252.3Z","c":[583.0,255.8]},{"id":"BEL","n":"Bélgica","k":"Europe","d":"M509.6,65.4L511.4,65.2L513.2,66.2L512.8,67L514.5,68.5L513.2,69.6L513.3,70.8L511.2,70L511,69L509.6,69.5L509.5,68.7L505.9,66.9L505.7,66.2L507.3,65.5L508.9,65.9L509.6,65.4Z","c":[510.9,67.1]},{"id":"BEN","n":"Benín","k":"Africa","d":"M504.5,220.1L504.4,209.6L503.7,206L502.1,204.7L502.2,203.4L503.9,200.7L505.4,200.8L506.5,199.2L506.5,197.8L507.7,197.2L509.9,199.7L509.6,200.9L510.6,203.8L508.4,209.4L507.7,209.6L507.5,219.5L504.5,220.1Z","c":[506.5,204.8]},{"id":"BFA","n":"Burkina Faso","k":"Africa","d":"M502.5,202.3L499.2,201.7L498.3,202.6L492.2,202.3L492.4,208.2L491.1,206.4L487.2,207.1L484.8,204.4L485.5,199.3L487.8,197.4L488.6,193.8L490.9,193.9L491.1,192.5L491.9,192.5L492.9,190.4L494.2,190.6L494.6,189.5L498.2,187.3L500.6,187.9L501.2,191.3L503.3,193.6L502.7,193.6L502.7,194.8L504.3,196.3L505.7,196L506.1,196.6L505.7,197.3L506.6,199L506.3,199.8L505.4,200.8L503.9,200.7L502.5,202.3Z","c":[496.3,196.1]},{"id":"BGD","n":"Bangladés","k":"Asia","d":"M738.6,161.8L737.4,157.8L736.1,156.1L736,153.9L733.8,152.7L734.5,150.7L735.7,150.4L732.9,148.2L733,145.8L734.5,146.9L734.9,146.4L736.2,147.8L736.8,147.1L738,150.3L744,150.8L745.4,151.7L744.8,151.8L744.4,154.2L743.2,154.6L743,156.1L743.9,158.1L744.8,158.6L745,156L745.9,156.1L748.9,164.6L747.7,164.4L748.4,166.4L746,160.8L744.5,158.9L743.3,159.9L741.6,156.4L741.6,157L740.8,156.9L741.8,157.5L742.6,160.8L742,162.7L741.7,161.5L740.9,161.7L740.8,160.4L740.3,162.9L739.7,161.1L739.7,163.1L738.6,161.8ZM744.2,161.5L743.7,160.2L744.2,161.5ZM745.1,160.7L744.7,159.9L745.1,160.7ZM743.3,161.8L742.6,161.9L741.9,159.1L743.2,160.3L743.3,161.8ZM746.9,163.9L746.5,163.1L746.9,163.9Z","c":[738.6,154.2]},{"id":"BGR","n":"Bulgaria","k":"Europe","d":"M568.1,93.9L564.7,93.9L563.6,94.7L563.3,96L561.7,96.2L559.7,95.3L555.9,96L556,94.7L554.2,92.8L554.3,91.2L555.4,90.1L554.1,89L553.8,87.5L554.3,86.8L555.2,87.3L555,88.1L561.3,88.6L564.9,87L568.7,88.3L566.6,92.4L568.1,93.9Z","c":[560.9,92.2]},{"id":"BHR","n":"Baréin","k":"Asia","d":"M633.8,148.2L633.2,147L633.8,148.2Z","c":[633.6,147.6]},{"id":"BHS","n":"Bahamas","k":"North America","d":"M293.4,154L293.5,155.4L292.8,155.8L292.5,154.1L293.4,154ZM295.9,148.2L295.5,147.7L296.3,145.8L295,144.5L296.8,145.9L295.9,148.2ZM303.7,165L303.2,165.8L301.9,165.9L302.4,165L303.7,165ZM293.6,152.4L292.4,153.9L291.8,153L292.7,150.7L293.6,152.4ZM293.2,145.2L294.7,145.4L292.3,146.1L291.8,145.4L293.2,145.2ZM294.8,151.3L294.3,151.3L294.8,151.3ZM302,159.5L301.4,159.1L302,159.5ZM301.9,154.7L301.5,155L301.9,154.7ZM301.2,161.3L302.5,159.5L301.2,161.3ZM297.1,149.6L298.2,150.9L297.7,152.6L298.1,150.9L297.1,149.6ZM298.2,156.9L297.4,156.1L298.2,156.9ZM300,158.9L299.1,157.9L299.2,156.1L300,158.9ZM299.6,154.2L299.1,154.4L298.9,152.4L299.6,154.2ZM304.5,160.5L305.2,160.9L304.5,160.5Z","c":[296.5,146.4]},{"id":"BIH","n":"Bosnia y Herzegovina","k":"Europe","d":"M546.1,84.8L545.7,86.4L546.9,87.4L546.2,87.6L546.8,88.8L545.6,89L545.8,89.8L544.5,90.8L544.6,92.1L542.5,90.9L539,87.2L537.5,85.2L537.5,83.9L538.8,84.4L540.2,83.6L546.1,84.8Z","c":[543.3,87.3]},{"id":"BLR","n":"Bielorrusia","k":"Europe","d":"M571.5,63.4L569.4,64L569.3,65.8L568.3,65.1L566.5,65.4L565.8,64.7L562.7,65.1L558.1,63.9L555,64L553.4,65L553.3,63.5L552.1,62.8L553.5,61.5L552,58.2L553.9,58.4L556.2,57.3L556.9,57.6L556.4,57.1L556.8,55.5L558.6,54.6L557.9,54.4L558,53.5L560.1,53.2L560.9,52.3L563.7,52.7L564.3,53.5L565.8,53L567.5,53.8L567.7,55.9L570.4,58.6L572.8,59.7L571.8,60.6L570.1,60.3L569.8,60.8L571.5,63.4Z","c":[563.0,58.6]},{"id":"BLZ","n":"Belice","k":"North America","d":"M258,177.2L260.3,174.8L261.2,175.7L259.6,181.6L257.6,184.3L256.7,184.3L258,177.2ZM261.4,176.8L261.8,176L261.4,176.8ZM261.3,178.7L261,179.2L261.3,178.7Z","c":[258.9,179.5]},{"id":"BOL","n":"Bolivia","k":"South America","d":"M311.2,308.3L310.7,307.2L312.5,304.1L311.4,303.4L310.6,301.5L311.1,300L310.4,298.4L311.5,296.1L310.7,291.3L311.4,289.9L308.4,284.2L311.1,284.8L316.4,280.3L319.6,279.6L320,285.3L321.3,288L323.1,289.7L326.9,290.6L330.6,293.7L332.6,293.6L334.2,294.7L335.3,299.5L334.5,299.5L335.6,300.9L336.1,303.8L341,303.9L341.3,307.3L342.9,308.3L344.1,310.9L343.1,316.5L343.9,317.3L343.2,318L343,316.7L340.3,314.8L333.2,316.1L332.3,319.4L332.2,325.5L331.5,324.6L328.7,324.7L328,327.6L326.9,325.4L323.7,325L322.4,323.9L320.4,327.6L318.8,327.8L316.8,322.1L314.8,318.9L315,315.3L313.4,313.7L312.6,310.3L311.2,308.3Z","c":[324.2,305.3]},{"id":"BRA","n":"Brasil","k":"South America","d":"M314.3,238.8L315.7,240.5L317.6,239.7L318.1,240.8L319.2,239.2L321.7,237.6L322.2,236.1L323.9,235.3L324,234.3L322.2,234L321.8,229.9L320.3,227.4L322.4,228.7L324.3,228.6L325.6,229.9L326,228.3L330.8,226.4L331.9,225.1L331.9,223.8L333.3,223.8L333.7,224.3L333.2,226.4L334.4,227L334.8,228.6L333.9,229.9L333.4,233.3L334.3,236.8L336.5,238.8L341.4,235.8L344.6,236.4L344.1,234.9L344.6,233.9L345.3,234.3L347.4,233.6L349.7,235.4L350.7,234.5L352.9,235.2L357.2,227.2L359.2,235.4L361.3,237.1L361.4,239L357.5,243.7L355.6,248.5L353.7,249.2L355.7,249.3L358.6,246.9L359.2,249.9L360,250.9L363,249.8L362.2,253.3L363.3,250.5L364.7,248.9L365.4,249.4L365.7,248.9L365.4,247.6L366.4,246.1L368.7,245.8L373.7,248.4L374.1,249.8L374.8,248.8L376,249.9L376.3,251L375.7,251.8L376,252.2L376.6,251.5L376.8,252.2L375.9,255.3L377.2,252.6L377.3,253.9L379.5,252.2L384.8,254.3L389.1,254.1L393.2,257.3L396.9,261.7L401.9,263L403.6,269.6L403.7,273.1L402.4,277.8L397.2,285.3L395.6,290.3L394.6,291.7L393.8,290.4L393.4,291L392.9,294L394,302.3L393.7,309L392.5,311L392.6,315.8L389.9,321.9L390.1,324.6L388.3,325.7L387.7,328L385.2,328.1L384.6,327.2L384.5,328.2L380.8,328.4L381,329.2L378.9,331.1L377.5,331L375.3,332.6L372.7,335.5L372.3,336.8L370.9,336.6L371.9,337.5L371.3,339.8L372.3,343.1L372.4,347.9L370.4,350.7L368.5,357.2L366.1,360.2L365.9,359.2L367.7,358L368.8,354.4L368.8,353.8L367.6,354.2L366.7,353L367.2,355.5L365.8,357.7L365.2,363.7L363.8,365.7L363,363.8L363.8,362.3L361.7,360L356.1,355.8L355.2,356.6L352.4,353.3L351.5,353.9L350.4,353.5L353.7,347.2L354.3,347.3L354.1,346.6L358.4,342.8L358.3,339.7L357,337.4L355.4,337.4L355.6,331.9L354.5,331.1L352.4,331.6L350.6,325.9L348.7,324.9L347.5,325.6L344.7,325L344.5,321L343.2,318L343.9,317.3L343.1,316.5L344.1,310.9L342.9,308.3L341.3,307.3L341,303.9L336.1,303.8L335.6,300.9L334.5,299.5L335.3,299.5L334.2,294.7L332.6,293.6L330.6,293.7L326.9,290.6L323.1,289.7L321.3,288L320,285.3L319.6,279.6L316.4,280.3L311.1,284.8L307.3,284.1L306.3,284.6L305.5,284.4L305.3,278.6L303.5,280.5L301.1,280.7L300.3,278.9L297.9,278.5L298.5,276.9L295.3,271.6L296,270.7L295.8,269.2L297.5,267.5L297.1,266.1L297.9,262.5L300.7,260.2L303.6,259L305.9,259.4L307.2,247.8L306.6,245.3L305.4,243.9L305.4,241.2L307.9,240.9L307.5,239.4L306,239.4L306,237L310.7,236.9L310.6,235.9L311.3,236.8L312.8,235.4L313.7,238.9L314.3,238.8ZM362.1,244.2L365.6,244.5L364.4,248.6L363.4,248.6L363.3,249.3L362.5,249L361.7,250L359.7,250L358.9,246.7L359.3,244.4L360.4,243.8L362.1,244.2ZM382.2,328.7L381.6,328.8L382.2,328.7ZM371.8,340.3L371.8,339.5L371.8,340.3ZM379.5,331.4L378.9,331.4L379.3,330.8L379.5,331.4ZM376.5,254.3L376.5,253.5L376.5,254.3ZM393.7,292.1L393.9,291.3L393.7,292.1ZM361.8,242.3L361.3,243.4L360.2,243.2L360.4,242.5L361.8,242.3ZM360.3,236.1L360,235.3L360.3,236.1ZM359.3,243.8L358.3,244.3L358.8,243.5L359.3,243.8ZM362.7,243.8L361.6,243.7L362.5,243L362.7,243.8ZM359.9,242.8L359.9,243.4L359.4,243.1L359.4,242.6L360.1,241.1L359.9,242.8ZM360.7,241.9L360.3,241.4L361,241L360.7,241.9ZM356,248.7L356.8,245.8L357.6,245.4L357.6,247.2L356,248.7ZM372.8,345.1L372.8,343.8L372.8,345.1Z","c":[363.8,288.5]},{"id":"BRB","n":"Barbados","k":"North America","d":"M336.8,194.6L336.6,193.7L336.8,194.6Z","c":[336.6,194.3]},{"id":"BRN","n":"Brunéi","k":"Asia","d":"M819.3,225L819.8,227.1L819.1,226.2L819.3,225ZM819,225L818.2,225.7L818,228.3L816.4,226.2L818.8,224.6L819,225Z","c":[817.7,226.7]},{"id":"BTN","n":"Bután","k":"Asia","d":"M740.4,141.6L742.1,143.3L742.3,144.8L737.9,144.7L736.5,145.3L734.5,144.8L733.4,143.7L734.5,140.6L735.5,139.7L736.7,140.5L739.2,140.5L740.4,141.6Z","c":[736.5,142.4]},{"id":"BWA","n":"Botsuana","k":"Africa","d":"M568.6,309.4L570.7,315.7L573.3,317.8L573.5,319.1L574.6,319.2L574.4,321.2L575.2,323L577.9,323.9L578.7,325.3L575.4,327.1L572.2,330.3L571.4,332.6L568.8,334.4L567.3,337.9L564.4,338L561.3,336.4L558,341.1L557,341.9L554.6,341.9L555,338.6L553,334.5L553.6,324.6L556.2,324.6L556.8,311.3L563,310.1L563.9,311.8L565.8,310.2L568.6,309.4Z","c":[564.8,325.0]},{"id":"CAF","n":"República Centroafricana","k":"Africa","d":"M566.7,211L567.1,212.4L568.7,212.9L569.9,215.6L573,218.5L573.5,220.7L575.2,222L576,224.2L570.8,223.5L569.5,224.8L567.4,224.7L564.9,225.9L563.4,225.7L562.2,227.9L557,226.7L554.1,224.2L551.6,227.1L551.7,230.3L548.5,229.6L546.1,230.2L544.9,234.9L544.6,232.5L542,229L540.9,226.1L540,220.8L542.8,215.2L544.1,215.3L545.8,214L546.4,215.1L548.8,213.5L551.3,213.3L552.8,211L552.2,210.2L556.2,209.3L559.8,204.9L559.9,203.8L561.9,202.3L563,202.6L565.2,206.7L565,210.4L566.7,211Z","c":[557.9,217.2]},{"id":"CAN","n":"Canadá","k":"North America","d":"M206.6,57.7L207.2,58.2L205.6,59L208.8,57.7L206,60L204.4,60.3L205,59.9L204.5,59.4L205,58.3L206.6,57.7ZM206.1,60.3L204.8,61.2L205.5,61.7L204.7,63.2L204.2,61.4L204.8,60.8L204.2,60.5L206.1,60.3ZM210.1,67.6L213.2,68.5L212.9,70.8L214.1,71.7L213.8,74.1L210.8,73.4L210.5,72.9L212.2,71.7L210,72.5L210,71.2L208.7,71.1L210.2,70.4L208.5,69.8L208.8,69L207.3,69L209.3,67.7L207.8,68L207.9,67.1L210.1,67.6ZM216.9,52.9L217.4,52.3L214.9,51.1L216.4,46.3L215.6,44.1L215.9,42.8L209.3,45.1L209.9,44.2L209,42.1L209.9,41.5L205.8,41.6L233.2,20.9L241.4,22.8L240.9,22.4L241.4,22L245.8,20.9L246.3,21.2L245.1,21.7L256.1,19.9L245.5,22.7L250.1,21.4L251.5,21.3L251,21.8L256.5,20.8L260,19.8L259.5,19.5L260.2,19.2L260.9,19.7L260.9,21.2L261.7,21.5L265.6,20L264,21.5L269.4,20.6L276.5,22.4L280.6,22.5L281.5,23.4L277.9,24.6L288,24.2L290.4,25.7L289.1,26.1L289.9,27.5L290.2,26.3L291.2,26.5L291.7,24.6L297.7,23L291.9,23.9L291.3,23.6L292.8,23L297.6,22.4L298.9,24.1L301,24L302.4,24.7L309,24.8L310.2,24.1L311.6,25L312.5,24.5L310.8,24.4L310.8,23.5L312.7,23.1L314.9,23.6L313.8,24.1L315.7,23.7L313.5,25.2L314.3,26.2L312.4,26.1L312.8,27.1L313,26.4L315.1,25.7L316.2,24.2L321.2,23L321.2,22.2L319.4,22.6L322.7,21.3L318.7,20.7L318.4,19.9L320.3,19.3L319.5,18.8L320.6,18L325.3,16.7L327.1,17.8L326.3,18.7L327.7,20L326.4,19.8L325.8,20.1L326.7,20.2L324.3,20.9L328.6,21.3L326.7,21.7L327.4,22.4L326.7,23.7L330.4,21.7L331.9,22.6L331.4,23.6L329.9,24.3L330.3,25.9L336.2,22.9L337.9,22.7L338.5,20.6L343.7,20.9L343.2,21.2L343.8,21.7L345.3,21.9L343.7,22.4L344.6,22.9L341.8,23.3L342.6,25.2L341.6,26.1L336.6,27.6L335.4,26.3L334.2,26.4L335.5,26.9L335.4,27.9L330.4,27.3L331.1,28.1L326.8,29.8L323.3,28.5L320.1,28.5L327.2,30.3L323.3,32.4L319.4,32.5L317.7,33.6L312.1,32.5L311.8,33.1L314.3,33.5L313.4,33.8L314.9,33.5L316.2,34.1L316,34.9L312.2,35.5L312.6,36L311.3,36.1L310.6,37L309.6,36.6L309.9,36.9L302.7,41.1L299.4,44.6L300.2,45.5L299.3,46.6L300.6,45.5L302.5,45.5L301.5,49.1L299.9,50.2L305.2,49.4L308.3,50.5L309.8,52.6L313,53.7L313.6,54.4L312.8,55.1L316.4,54.5L319.3,55.1L316.2,60.8L316.8,62.4L316,63L316.7,63.1L317.9,64.6L317.8,65.4L316.5,66.2L318.4,65.7L319.3,67.2L319.1,66L320.6,64.7L321,65.9L321.7,64.3L323.6,62.9L324.3,59L325.1,58.1L324.5,56.2L329.8,54.5L334.1,51.7L335.5,48L333.5,45.6L336.8,43.1L337.5,43.4L338.9,40.3L337.7,40.3L340.3,38.5L339.7,37.8L340.2,36.8L342.2,36.1L347.1,37.2L349.6,36.3L351.1,37.1L350.5,37.8L351.6,37.8L351.3,38.4L352.5,38.4L351.8,38.8L352.3,39.5L354.8,40.2L356.1,39.7L354.3,42.1L352.2,42.2L354,42.5L353.2,43.9L353.9,44L352.9,45.1L351.4,45.4L355.1,45.5L354.4,46.9L352.5,47.6L355.5,46.1L354.9,47L356,46.3L355.6,47.4L359.5,45.3L359.7,46.3L360.2,45.3L361.9,44.7L361.4,44.3L362.3,43.6L363.1,43.8L362.8,42.9L365.4,41.6L364.5,42.3L365.6,42.1L365.2,42.9L365.7,42.7L365.9,43.5L365.4,43.9L366.2,44.3L364.9,44.7L366.4,44.6L366.1,45.1L366.7,45.6L364.8,46.5L367,46.2L365,47.3L366.8,47L367.7,47.6L366,48.7L367.1,48.9L366.8,49.3L367.9,49.9L367.4,50.8L365.1,50.5L366.9,51.7L366.1,52L366.8,52L366.4,52.6L368.5,53.2L368.5,54L367,55.2L369.2,54.5L369.8,54.8L368.4,55.8L370.2,54.8L370.8,55.8L372.6,55.7L373.5,56.4L365.8,59L366.3,59.5L365.5,60.1L371.8,57.8L371,57.7L371.4,57.4L373,57.6L373.2,58.6L372.2,59.1L372.4,59.5L374.7,58.7L375.6,60.2L374.9,61.8L373.7,62.1L374.9,62.3L374.2,62.5L374.6,63.3L371,65.2L367.4,65.7L362.6,68.7L347.9,68.8L344.8,71.3L342.5,71.8L338,74.7L335.3,74L337.7,75L332.6,78.9L323.8,82.8L324.3,83.4L320.2,85.1L315.3,88.7L310.4,88.8L309.5,89.2L308.9,91.3L298.6,94.9L298.1,93.4L300.2,91.9L302.5,88.9L304,83.4L302.2,81.9L302.5,81L301.6,81.1L301.9,79.7L300.8,80L300.7,78.6L294.7,74.4L291.7,75.3L288.7,74.7L287,75.1L284.5,73.5L282.7,73.8L281,73.1L281.4,71.5L280.9,71.3L280.2,72.4L215.7,72.4L217.1,71.2L216,71.3L217,70.3L215.6,71.2L214.9,70.6L216.1,70.3L215.6,70.2L216.6,69L214.7,70.1L214.1,69.4L215.9,66.9L214.6,67.9L212.2,68L211.7,67.7L213.2,67.4L211.7,67.4L212.6,66.4L210.9,66.9L210.1,66.1L211.9,64.8L213.8,64.5L211,65.1L211.1,64.6L213.7,62.6L214.6,63.5L214.5,62.4L215.8,61.4L210.8,64.3L211.1,63.2L213.7,61.1L212.8,61.3L212.8,59.3L213.9,58.9L213.4,59.3L214.9,60.1L213.9,59.3L215,58.5L211.2,60.1L210.7,58.8L213.5,57.4L212.4,57.6L212.2,56.9L216.8,54.1L214.7,55.2L216.9,52.9ZM309.7,6.9L303.2,7.3L309.7,6.9ZM307.7,7.5L309.1,7.6L306.6,7.9L307.7,8L306.8,8.3L302,8.2L307.7,7.5ZM297.6,8.5L292.6,9.9L291.5,9.8L292.4,9.2L287,10.5L282.3,10.1L291.2,8.6L297.6,8.5ZM308,10.2L309.8,10.8L312.5,10.4L310.4,11.6L297.3,12.7L294.7,12.2L301.5,11.4L289.9,11.4L295.1,10.8L291.5,10.8L295.8,10.5L293,10.4L296.9,9.6L300.5,10L302.2,11L305.6,11L306.2,10.8L305,10.4L306.1,10.2L305,9.8L308.4,9.2L308.9,9.3L308,10.2ZM289.9,15.6L294,15L296.1,15.4L294.5,16.1L299,15L300.4,15.7L299.7,17.1L300.2,17.3L301.7,16.8L302.5,14.7L305.3,14.5L307,15.3L306.5,17.4L305.2,18.3L309.7,20.2L308.9,20.9L304.3,20.9L304,21.8L306.4,21.3L306.4,21.9L303.6,22.6L299.6,22.4L300.1,22L297.7,21.4L290.7,22.8L283.3,23.2L283.8,21.8L279,21.4L279.2,20.2L290.3,19.7L287.1,19L279.8,19.1L279.5,18.4L286,17.5L280.9,17.7L281.9,17.3L279.8,17.1L287.1,14.9L291.9,14.4L289.9,15.6ZM283.7,13.2L287.9,13L290.2,14.1L281.6,15.6L276.2,17.5L270.6,18.3L270.3,17.2L267.6,16.7L275.6,13.7L275.2,12.8L281.4,12.5L283.7,13.2ZM383.3,2.6L396.6,3.2L383.3,4.1L390,4L379.3,4.8L376.6,5.2L379.1,5.3L377.4,5.6L367.7,5.9L371.3,6.4L364.3,6.4L371.1,6.8L367.4,7L369.4,7.3L364,7.7L362.5,8.5L357.1,8.3L356.4,8.7L362.4,9L361.9,9.5L356.9,10.1L354.6,9.3L341.8,9.6L347.7,8.7L346.4,7.9L351.5,8.5L355.8,7.8L351.5,8.3L350.9,7.8L353.5,7.5L352.4,7.4L352.9,7L347.7,7.5L349.7,6.7L358.7,6.5L354.2,6.5L355.7,6.4L351.7,5.5L352,5.1L361.6,5.8L358.1,5L369.1,4.5L366,4.4L369.6,4L354.6,4.8L352.6,4.6L358.4,4.2L350.4,4.7L348.2,4.4L355.7,4.1L347.5,4.3L351.5,3.9L344.8,3.7L383.3,2.6ZM333.3,7.9L337.3,8.1L333.3,7.9ZM332.5,11.7L330.1,12.3L327,11.8L331.1,10.9L332.5,11.2L332.5,11.7ZM319,13.4L324,13.7L320.1,15L323.1,15.5L321.4,16.9L318.2,16.9L317.7,17.6L315.7,17.8L314.6,16.4L311.9,15.4L313.4,14.8L314.4,15.4L316.9,15.1L316.7,14.6L318,14.6L315.4,14.2L319,13.4ZM331.7,30L332.8,29.5L334.3,30.3L336.3,31.3L336.3,32.3L335.5,32.8L337.8,32.6L338.3,33.3L336.3,34L332.9,32.5L326.9,34.8L327.2,33.5L324.1,33.7L327,32.5L330.9,28.7L332,28.8L331.7,30ZM327.4,9.7L326,10.7L326.7,10.8L326.4,11.2L324.6,11.7L320.4,11.7L321.1,11.4L320.3,11.2L323.5,10.8L316.9,10.9L320.5,10.6L319.4,10.3L320,9.7L322.7,10.4L323.7,10.1L322,9.6L327.4,9.7ZM321.8,6.1L326.8,6.8L327.5,7.6L318,7.2L321,6.8L318.5,6.7L317.7,6.4L318.3,6.1L321.8,6.1ZM343.8,4.2L347.9,5.2L350.1,5L349.4,5.3L350.8,5.5L349.9,5.8L353.4,6.1L347.9,6.5L345.5,7.4L343.9,6.9L344.2,7.5L339.5,7.3L340.7,7L337.3,6.5L342.7,6.1L336.1,6.1L337.8,5.7L334.3,5.2L338.7,5.2L335.2,5L339.7,4.8L337.3,4.5L340,4.1L343.8,4.2ZM334.1,9.1L335.8,9.3L334.8,9.7L342.1,9.9L338.2,10L341.4,11.1L354,10.6L358,11.3L355.7,12.4L352.7,12.6L350.3,11.9L348.1,12.5L335.5,12.3L335,11.4L336.2,10.5L335.4,9.8L331.4,10L329.3,9.3L334.1,9.1ZM333.1,7L335.2,7.2L334.7,7.6L330.7,7.9L330,7.6L331.3,7.5L329.4,7.1L333.1,7ZM331.8,13.1L336.2,13.6L331.3,15.4L327.4,15.4L328.2,15.8L326.5,16.6L324.3,16.6L326.5,13.8L331.8,13.1ZM315.6,21L317.2,21.5L317.9,22.6L314.9,23.3L310.4,22.4L314.1,21.3L314.5,20.7L315.6,21ZM355.5,81.5L356.1,81.4L355.4,82.3L356.2,82.1L357.8,80.4L358.7,80.9L358.5,81.5L356.2,82.6L354.5,82.2L355,80.8L358.3,78.3L357.3,80.5L355.5,81.5ZM340.4,83.9L339.8,83.9L340.2,82.6L339.4,82.2L341,78.1L340.3,77.3L338.5,77.7L338.1,76.9L331.6,83.6L330.5,83.5L329.7,84.4L322.1,84.4L325.4,83.1L327.1,81.3L330.3,79.7L334.6,78.2L340.3,74.2L349,71.6L351.5,72.6L350.8,72.8L351.2,73.3L350.7,74.1L348.1,75.3L346.7,74.8L344.7,75.3L346.6,75.6L346.9,76.3L349,76.1L346.9,78L348,78.1L347.7,80.6L351.3,82.4L353.4,81.8L354.5,82.7L354.1,83.3L355,83.5L348.2,85.4L348,86L346.5,85.8L342.5,89L341.2,88.1L342.7,85.8L342.1,86L346.9,83.4L347.3,84.4L349.5,83.3L346,83.3L347.8,81.9L347.2,81.5L346.5,82.5L343.4,83.7L343.3,83.1L341.9,84.1L340.4,83.9ZM374.5,65L373,65.6L373.2,66.4L369.4,70.5L371.4,69.1L371.3,69.6L372.8,69.5L371,70.5L371.6,70.4L370.9,71L372.9,70.9L372.2,72.1L374.6,70.8L374.6,71.4L376.5,71.4L374.7,73L375.6,73.4L374.4,74.1L377.2,73.4L374.6,75.3L375.1,75.3L374.7,76.4L377,75L375.8,76.8L376.9,76L377,76.7L375.2,79.3L373.9,79.4L374.4,77.9L372.8,78.7L374.1,77L373.7,75.7L372.6,77.1L369,78.7L368.8,78.3L372.1,76.3L370.1,76.9L368.8,76.8L369.8,75.9L367.4,76.6L361.7,76.5L361.8,75.5L364.8,73.8L362.9,73.7L363.8,73.1L363.9,73.5L365.2,72.1L366,72.4L366,71.2L367,70.9L370.4,66.5L373.3,64.9L374.5,65ZM338.5,18.4L341.8,18.4L343.1,17.3L341.4,16.7L344.5,16.6L343.1,15.9L343.2,15.3L345.7,15.3L344,14.8L348.6,13.9L351.9,13.8L352.9,14.8L353,15.4L350.5,16.1L351.9,15.9L350.5,16.8L353.3,15.9L354.6,16.2L354.8,16.9L355.3,16.1L357.2,16.4L355.8,15.8L357.5,15.4L361.1,15.7L361.9,16.2L359.4,17.2L363,16.7L360.8,17.2L361.6,17.2L360.4,18L363.4,17.1L362.2,17.7L363.3,17.4L363.9,17.9L365,17.2L367.6,17.8L364.3,18.7L368.2,18.3L365.1,19.5L366.3,19.4L365.5,20L369.3,18.7L371.8,19.4L368,20.2L370.6,19.9L370.3,20.4L372.1,19.7L373.1,20.2L372.9,20.8L368.8,21.2L372.5,21.3L373.1,21.9L370,21.8L368.6,22L370.9,22.1L370.4,22.6L367.7,22.5L372.1,23.3L371.2,24.1L372.9,23.6L371.8,24.5L373.1,24.1L373.8,24.3L373.6,24.9L375,24.1L374.5,24.6L376.5,25.1L374.6,25.5L377.6,25.8L375.8,26.6L379.2,26.2L380.3,27L377.5,27.5L378.1,28.3L376.8,28.3L376.3,29.1L375,28.7L373.5,30.7L372.3,30.2L372.8,29.7L371.8,30.3L371,28.9L373.7,27.7L370.5,28.4L371.1,27.9L370.2,28.1L369.1,27L368.2,27.7L367.1,27.4L367.9,28.3L367.4,28.5L365.1,27.9L365.9,28.2L365.8,29.3L367.2,29.6L366.6,29.8L367.2,31L369.6,31.2L369.1,31.7L369.9,31.8L368.7,32.1L370.1,32.7L370.2,33.5L369.1,34.5L368.7,33.3L368.6,35.3L367.6,35.2L367.3,36L365.1,34.5L364.7,34.9L363.2,33.4L363.1,34.1L361.1,33.5L365,36.9L363.8,37.7L355.3,34.9L354.5,34.1L356,33.7L354.1,33.2L353.1,31.9L353.7,31.5L351.9,31.8L351.3,30.9L350.7,31.7L346,32.3L344,31.7L347,29.6L349.6,30.1L349.8,30.9L349.8,29.9L354.5,29.5L353.9,28L359.8,25.7L359.4,23.5L358.4,23.5L358.9,22.8L357.6,23L357,22.6L357.5,22.1L353.6,22.8L356.1,21.6L355,21.3L355.8,20.9L354.1,21L354.8,20.7L353.5,20.6L353.8,19.8L351.9,19.2L350.9,19.5L351.7,20L350.8,20.4L346.2,20.1L347,20.8L333.5,19.4L333.2,18.3L337.5,18.4L333.3,17.6L337.2,14.8L340.9,13.8L345.8,13.6L341.3,15.4L340.7,16.8L342,17.8L338.5,18.4ZM357.4,72.1L354.6,71.7L352.1,69.7L355.6,70.3L357.5,71.5L357.4,72.1ZM349.7,79.9L353.9,80.1L352.2,81.4L351.1,81.2L351.5,80.4L349.8,80.7L348.5,79.4L349.9,78.1L349.7,79.9ZM333.5,35.2L328.6,37.1L328.7,36.4L330.6,35.3L333.5,35.2ZM337.6,36.5L337.7,37L336,38.3L335.1,38L335.9,36.9L337.6,36.5ZM354.8,23.5L355.7,23.8L354.4,25.3L350.5,25.6L352,24L354.8,23.5ZM355.6,13.9L359.7,14.1L360.8,15.2L353.9,15.2L353.8,14.6L352.9,14.4L353.4,13.8L355.6,13.9ZM319.2,61.5L316.8,60.7L319.1,60.3L319.2,61.5ZM328.8,52.2L329.6,51.5L328.8,52.2ZM328.8,51.9L327.6,52.9L328.1,52.1L325.9,52.9L328.1,51.2L327.3,52.1L328.6,51L328.8,51.9ZM326.4,52.1L327.7,51.4L326.4,52.1ZM342.5,8.6L340.3,8.4L342.5,8.6ZM316.5,8.8L314.8,8L316.5,8.8ZM330.6,5.4L328.3,5.5L330.6,5.4ZM307.5,15.1L305.6,14.1L310,14L307.5,15.1ZM318.7,10.3L315,10.2L318.7,10.3ZM316.5,9.5L318,9.7L315.5,9.9L316.5,9.5ZM289.3,10.9L287.4,10.9L291.7,10.2L289.3,10.9ZM301.3,8L299.5,7.7L301.3,8ZM211.3,56.7L212,56.4L211.3,56.7ZM204.6,63.8L204.9,63.2L204.6,63.8ZM211.5,58.2L210.2,58.5L211.5,58.2ZM210.3,60.4L210.2,59.1L210.8,59.6L210.3,60.4ZM212.8,55.9L214.3,55.3L212.8,55.9ZM212.6,61L210.7,62.8L211.8,61.5L211.2,61.8L211.4,60.9L212.4,60.1L212.6,61ZM209.6,71.3L209.1,71.5L209.6,71.3ZM214.4,70.8L213.8,70.1L214.4,70.8ZM208.9,70.6L208.5,70.2L209.1,69.8L208.9,70.6ZM213.4,69.1L214,68.2L213.4,69.1ZM210.7,62.2L210.8,61.4L210.7,62.2ZM210.4,65.2L210.8,64.5L210.4,65.2ZM211.7,62.5L212.9,61.4L211.7,62.5ZM211.1,60.9L211.1,60.3L211.1,60.9ZM211.7,60.5L212.1,59.9L211.7,60.5ZM214.3,73.1L214.4,72.6L214.3,73.1ZM356.6,87.7L355.8,87.7L356.6,87.7ZM355.1,77.5L356.7,76.4L355.1,77.5ZM349.7,75.7L349.1,76.1L349.7,75.7ZM325.5,83L324.5,83.1L326,82.3L325.5,83ZM325.3,82.6L325.7,82.3L325.3,82.6ZM333.2,78.7L333.8,78.3L333.2,78.7ZM374.6,70.6L373.9,70.7L374.6,70.6ZM375.8,70.2L375.2,70.6L375.8,70.2ZM373.2,77L373.6,76.4L373.2,77ZM367.8,36.1L368.5,36.3L367.8,36.1ZM357.6,41.7L358.6,41L357.6,41.7ZM356.6,36.1L355.2,35.4L356.6,36.1ZM366.2,39L365.3,38.3L366.7,38.2L366.2,39ZM353.9,44.7L353.4,44.9L353.9,44.7ZM365.7,41.4L364.9,41.2L365.7,41.4ZM367.7,48.5L367.1,48.7L367.7,48.5ZM371.4,21.2L370.9,21L371.4,21.2ZM378.1,26.1L378.8,25.9L378.1,26.1ZM359.6,10.4L358.5,10.5L359.6,10.4ZM321,63.8L321.5,63.4L321,63.8ZM214.8,72.7L214.5,72.1L214.8,72.7ZM213.7,69.3L214.1,68.8L213.7,69.3ZM357.9,24.6L356,24.2L358.5,24.2L357.9,24.6ZM342.7,34L343,34.5L342,34.8L341.3,34.1L342.7,34ZM331.9,10.7L332.4,10.3L331.9,10.7ZM332.1,42.9L332.6,42.7L332.1,42.9ZM323.1,15.1L323.6,14.8L323.1,15.1ZM324.8,12.5L324.1,12.5L324.8,12.5ZM322,13.5L320,13.5L322,13.5ZM328.9,21.4L328.3,21.6L328.9,21.4ZM349.2,36L348.1,35.8L349.2,36ZM356.3,23.5L355.6,23.1L356.5,22.8L356.3,23.5ZM336.9,40.5L337.6,40.3L336.9,40.5ZM348.2,23.8L348.6,23.6L348.2,23.8ZM345,34.2L343.9,33.7L345,34.2ZM349.9,20.7L347.2,20.9L349.9,20.7ZM352.5,20.8L350.5,21.3L352.5,20.8ZM344,32.8L343.4,32.8L344,32.8ZM348.8,22.5L351.4,21.5L348.8,22.5ZM353.5,21.9L353.3,21.4L354.5,21.5L353.5,21.9ZM336.4,20.1L335.5,20.1L336.4,20.1ZM335,28.8L334.1,28.9L334,28.2L335,28.8ZM332.8,24.7L332.7,24L333.8,23.6L332.8,24.7ZM332.7,29.3L332.2,28.9L332.8,28.3L332.7,29.3ZM321.4,9.5L323.3,9.3L321.4,9.5ZM320.8,7.5L321.2,7.4L320.8,7.5ZM322.4,8L323.6,8L322.4,8ZM341.6,9.6L340.4,9.3L341.7,9.2L341.6,9.6ZM328.8,11L327,11.2L328.8,11ZM328.5,12.5L327.6,12.4L328.5,12.5ZM284.7,10.7L285.4,10.4L284.7,10.7ZM299.9,9.3L297.8,9.2L299.9,9.3ZM313.6,11.7L312.4,11.5L314.7,11.3L313.6,11.7ZM308.7,22.6L307.9,22.6L308.6,22.1L308.7,22.6ZM311.9,19.4L311.4,19.2L311.9,19.4ZM319.1,21.1L317.9,21.5L319.1,21.1ZM308.1,21.4L308.5,21.2L308.1,21.4ZM305.1,23L304.4,22.8L305.6,22.6L305.1,23ZM299.6,23.4L298.9,23.1L299.6,23.4ZM290.9,25.4L291.2,24.9L290.9,25.4ZM289.6,26.2L290.2,26.3L289.6,26.2Z","c":[287.4,41.5]},{"id":"CHE","n":"Suiza","k":"Europe","d":"M522.3,76.7L522.2,78.1L524.5,78.6L524.6,79.7L523.7,79.5L523.9,80.6L521.9,79.9L521.2,81.9L519.8,80L518.4,81.6L516.7,81.7L515.9,80.1L514.1,80.9L516.5,76.9L519.7,76.5L520,76L522.3,76.7Z","c":[517.5,79.2]},{"id":"CHL","n":"Chile","k":"South America","d":"M212.5,342.9L212.2,342.6L212.5,342.9ZM298.8,365.4L298.4,365.4L298.8,365.4ZM309.2,311.4L310.4,310.9L310.4,309L311.2,308.3L312.6,310.3L313.4,313.7L315,315.3L314.8,318.9L316.8,322.1L318.5,327.6L320.4,327.6L321,328.2L320.7,331.9L318.6,333.2L318,334.4L318.7,335.7L319.1,340.5L320.2,342.3L318.9,342.9L317.7,347.4L317.5,350.5L318.7,353.5L318,354.2L317.8,357.4L320.7,363.9L321.4,364.2L322.2,367.3L321.4,370.8L322.6,373.5L321.4,376.1L324,381.7L323.1,383L323,385.3L323.8,389L325.7,393L325,393.8L325.8,396L327.1,396.8L328.3,400.4L330.1,400.9L330.1,401.5L328.2,401.6L330.4,403L329.9,404L331.4,407.3L331,411L332,412.1L332,413.7L330.7,415.7L333.4,419.4L335.2,419.3L336.2,421.7L337.8,422.9L346.1,423.9L344.2,423.6L341.5,425.2L342.5,428L341.9,428.3L338.7,426.8L339.6,426.5L340.3,427.2L340.6,425.3L338.7,426.2L338.6,427.1L337.1,426.5L337.2,425.2L339.7,424.8L336.9,424.6L336.7,426.1L335.2,425.4L335.9,424.4L334.1,424.8L332.8,423.3L333.9,423.7L335.9,422.9L336.9,423.8L336.1,422.2L334.3,421.5L336.1,422.5L334.4,423.2L332.3,422.1L332.9,422L332.3,420.9L330.1,420.4L328.9,419.3L329.8,419.2L329.5,418.3L332.2,420L331.9,418.7L331.6,419.7L330.8,419.1L331.3,418.8L329.3,417.8L330.5,417.3L329.2,416.1L330.3,416.1L329.4,415.6L329.3,414.4L329.2,415.8L328.8,415.5L327.7,413.2L328.3,412.8L327.2,412.8L326.4,411.4L329.3,411.8L327.9,410.3L327.2,411.3L325.8,410.5L326.9,410.2L325.8,409.7L326.3,408.9L325.4,407.7L323.7,407.6L323.4,406.9L322.4,407.5L323,408.2L322,407.5L323.1,405.8L322.4,405L324.4,404.6L324.4,403.5L325.1,405.5L324.5,406L325.4,405.8L325.5,404.8L326.2,407.1L325.1,403.7L326.9,403.7L325.4,403L325.3,402.2L326.5,401L324.3,398.8L324.4,396.1L323.4,393.7L324.5,394.1L322.9,392.6L323.7,391.3L323.3,391.9L322.1,391.3L321.7,392.2L320.8,392.1L319.2,390L318.8,383.9L315.7,377.8L316.6,377.2L317.1,365.4L316.3,363.5L316.5,361.1L314.2,355.1L314.4,351.7L313.3,349.2L313.8,344.5L313.3,336.2L312.3,330.2L311.6,329.1L311.7,322.3L309.2,311.4ZM346.2,424.9L349.1,431L341.6,430.3L343.7,429.5L345,430.1L343.2,428.9L343.3,427.6L344,429L347.4,430.2L347.6,429.8L344.5,428.3L345.6,427L343.4,426.9L342.7,426.1L343.2,425.7L342.4,425.2L343.5,425.4L344.2,424.4L346.2,424.9ZM353,431.8L350.9,432L350.1,431.3L353,431.8ZM322.3,397.1L320.7,396.8L319.8,392.2L321.2,392.5L321.8,393.5L322,394.3L321.4,394.7L322.6,395.8L322.3,397.1ZM328.2,414.8L329.1,417.3L328,415.6L327.8,416.9L326.4,416.4L326.6,413.6L327.5,413.7L328.2,414.8ZM325.3,413.6L324.5,411.4L325.9,413.2L325.3,413.6ZM333.7,425.6L337.1,426.8L333.7,425.6ZM327.2,413.1L326.4,413.2L324.9,411.3L325.6,410.9L327.2,413.1ZM337.8,427.2L339.8,428.1L339.7,428.6L338.8,429L338.7,428.3L337.8,428.6L335.8,427.4L337.8,427.2ZM330.9,422L332.1,423.8L330.4,422.4L330.9,422ZM346.9,431.2L349.7,431.3L351.5,433.1L348.4,431.8L348.8,432.7L348.3,432.6L346.6,431.8L346.5,431.1L346.9,431.2ZM341.9,428.7L343,429.6L341.1,429.5L340.1,428.5L341.9,428.7ZM323.7,400.4L323.3,400.8L324.6,403.3L321.9,401.2L322.8,399.6L323.7,400.4ZM326,401.6L325,401.6L324.8,400.3L326.1,400.7L326,401.6ZM328.4,419.3L327.8,418.7L328.6,418.8L328.4,419.3ZM326.3,413.9L325.6,414.9L325.2,413.9L326.3,413.9ZM324.9,410.9L324.5,410.7L324.9,410.9ZM320.5,397.9L320,397.8L320.5,397.9ZM324.5,401.7L323.8,400.9L324.5,401.7ZM331,421L329.8,422L329.6,421L331,421ZM328.4,418.1L327.6,418.3L327.4,417.3L328.6,417.6L328.4,418.1ZM322.8,398.6L322,398.6L322.8,398.6ZM332.8,422.8L331.8,422.3L332.8,422.8ZM324,404.4L323.2,404.5L323.1,402.9L324,404.4ZM352.9,433.8L352.2,433.7L352.9,433.8ZM344,431L345.9,431.7L344,431ZM353.4,433.5L352.7,433.2L353.4,433.5Z","c":[319.9,380.4]},{"id":"CHN","n":"China","k":"Asia","d":"M814.4,128.7L812.3,127.6L814.4,128.7ZM817.8,133.9L816.7,133.3L817.8,133.9ZM817.9,134.9L817.5,134.6L817.9,134.9ZM817.3,149.7L816.8,149.1L817.3,149.7ZM796.8,165.4L797.2,165.8L796.8,165.4ZM817.7,140.5L817.4,140.1L817.7,140.5ZM803.6,159.2L803.1,158.8L803.6,159.2ZM802.7,163.5L802.6,162.9L802.7,163.5ZM789.9,163.9L785.9,162.2L785.2,160.3L785.5,159.3L782.9,158.8L780.9,157.3L779.9,159.1L778.4,159.2L778.1,160.1L777,159.3L776.9,160L776.2,159.3L775.7,160.5L774,159.4L773.4,160.7L772.2,160.3L771.9,161.2L773.4,165.1L772.1,165L771.2,163L770.1,164L768.9,164L767.8,162L765.7,161.5L765.9,158.6L764,157.8L763,154.5L759.8,155.2L759.2,150.5L760.8,148.3L759,142.3L758.1,142.4L755.4,139L754.9,140L751.9,139.3L752.3,138.1L751.6,137.1L751,137.6L751.2,136.4L750.1,135.7L748.9,137.2L746.6,136.2L745,138.2L743.8,138.6L742.9,141L741.4,141.7L739.2,140.5L738.6,140.9L735.3,139.8L733.7,143.2L732.6,140.6L729,141.4L725.7,140.4L725.5,141.1L724.3,139.8L722.8,139.7L722.7,138.7L719.9,137.6L719.3,136.5L718,136.6L712.9,132.7L711.2,132.6L710.7,133.7L704.2,129L703.4,129.3L701.3,125.1L702,124.9L702.8,125.7L703.4,125.2L700.6,120.1L700.9,119.1L698.8,117.9L697.3,115.1L692.2,114L690.5,111.2L686.3,109.6L687.9,108.8L686.1,105.4L683.3,104.8L681.9,102L682.4,101.6L682.1,100.1L683.9,99.2L683.7,98.7L685.3,98.2L686,99.3L687.5,99.1L688.1,97L691,96.8L691.9,95.2L695,93.7L694,91.7L694.6,91.1L694,90.5L694.8,90.2L692.5,87.2L692,85.3L690.3,84.8L694,83.4L696.3,84L695.1,82.6L694.5,77.8L699.2,78.8L700.4,78.1L699,74.2L700.7,73.7L700.5,72.1L702.6,71.9L703.9,73.7L707.3,75.3L709.8,75.7L713.2,78.5L716,83.8L722.7,84.6L728.2,86.7L733.1,91.6L745.8,92.1L748,93.3L752.5,94.6L754.2,94.2L755.8,95.1L759,92.9L765,92.4L766.9,91.4L767.4,89.6L768.9,88.4L766.4,86.4L766.3,84.2L770.9,85.2L772,83.2L774.5,83L775.2,82.2L774.9,80.5L776.6,80.3L776.4,79.6L781.9,79.3L775.9,75.4L774.2,75.4L773.9,76.4L772.1,75.7L770.5,76.3L768.7,74.9L767.7,69.9L771.2,70.8L773.1,69.2L772.1,68.2L771.5,64.8L771.9,63.4L770.6,62.1L768.9,61.6L769.6,60L774.8,59.3L780.6,60.7L792.7,70L801.9,72.8L805.7,76.2L809.1,76.2L809.7,75L811.7,74.2L812.9,74.6L814.4,76.2L814,77.4L815.8,80.6L816.6,84L813.2,83.4L812.2,84.9L816.1,89.5L816.6,91L815.5,91.5L816.1,92.1L813.6,90.7L814.3,92.4L813.4,92.5L813.3,93.7L811.2,93.9L812.7,95.8L808.6,94.7L808.4,97.3L806.6,98.8L806.1,100.5L803.2,101.5L800.7,104.3L800.2,103.8L801.2,103.1L801.1,102.2L799.4,101.7L800.1,98.6L798.1,97.1L796.6,97.3L796.2,99.5L794.4,101.1L794.4,102.9L791.5,103.1L792.5,105.4L796.3,106.6L797.6,109L798.8,109.6L799.9,109.6L800.3,107.8L801.2,107.3L804.1,108.6L806.8,108.7L807,110.6L805.7,110.2L803.5,111.3L803.9,113L802.6,112.7L803.2,113.4L802.1,116.7L802.5,117.6L806,119.2L810.1,124.7L813.9,127.6L810,126.6L809.1,127.1L810.7,127L815.3,130.6L813.4,132.6L812,133L813.2,133.4L814.6,132.8L817.4,134.3L816.4,135.6L817.2,135.1L817.6,135.6L818,136.8L816.8,136.8L817.6,137.5L818.4,139.8L817.1,139.6L816.5,140.7L816.5,145.4L815,145L816.4,146.6L815.6,147.6L814.7,147.4L816.1,147.8L816.8,150L815.6,149.8L816.1,150.5L815.4,150.6L815.2,152.7L813.2,153.2L814,154L812.9,156.4L811.6,156.2L811.2,158.7L808.9,159.5L808,159.2L807.3,159.9L806.6,159.4L806.5,160.2L805.1,160.2L803.2,158.1L802.9,158.8L804.2,161.3L803.2,161.8L802.9,161.3L802.9,162.4L802,162.9L801.2,162.2L801.3,163L800.2,162.6L799.6,163.7L798.1,163.8L797.1,164.9L796.6,164.5L796.3,165.9L797.6,167.4L797.4,168.2L796.1,168L795,166L795.2,164L794,163.2L793.1,164.2L790.9,162.4L791.2,163.4L789.9,163.9ZM799.1,169.3L799.8,170.6L798.2,174.9L796.9,175.8L794.4,174.6L793.7,171.8L794.8,169.7L798.3,169.4L798.4,168.8L799.1,169.3Z","c":[773.0,125.2]},{"id":"CIV","n":"Costa de Marfil","k":"Africa","d":"M478,205.4L479.3,204.4L480.7,205.5L481.7,203.6L482.3,204L482.8,203.3L483.1,205.3L484.7,204.4L487.2,207.1L491.1,206.4L492.6,208L493.1,212.7L491,218.5L492.2,224.1L491.1,223.3L490.7,224.2L488.6,223.5L485.4,223.9L486,224.2L483.6,224.6L479.1,227.1L479.3,221.5L476.2,219L477,217.3L476.5,215.1L477.2,215.1L477.9,213.2L477.2,211.8L478.8,211.9L478,210.5L478.2,208.2L477.5,207.9L478,205.4Z","c":[484.6,215.4]},{"id":"CMR","n":"Camerún","k":"Africa","d":"M523.7,225.6L524.9,221.2L527.1,218.1L529.4,217L531.1,219.2L532.8,216.8L533.8,212.4L535.3,210.4L537.7,202.8L540.1,200.5L540.2,198.1L539,197.2L538.6,194.6L539.7,194.8L541.5,199.2L541.7,203.6L543.2,206L539.3,206.1L538.6,207.2L541.8,211.4L543,214.4L540,220.8L541.8,228.6L544.6,232.5L544.8,236.9L540.5,235.1L532.1,234.7L527.7,235.2L527.2,234.7L527.5,231.2L526.5,229.1L526.9,228.2L526.2,228.7L525,228L524.7,226.3L524,225.9L523.8,226.4L523.7,225.6Z","c":[534.6,226.2]},{"id":"COD","n":"República Democrática del Congo","k":"Africa","d":"M585,274L579.9,275L578.4,277.8L579,280L578.3,287.4L579.8,289.4L581,289.6L581.9,288.7L581.6,293.4L581.1,292.7L579.8,293.2L578,290L575.7,288.8L574.7,286.5L573.7,288L571.6,287.7L569.7,286.7L569.6,285.2L567.1,285.9L567.1,284.9L566,283.9L561.3,285.1L561.4,281.6L560.2,278.7L560.3,270.7L557,270.5L557,269.2L555,269.5L554,270.1L553.5,273.1L548.6,273.6L545.5,265.4L534.1,265.4L534.5,262.3L535.6,261.1L536.4,260.6L537.2,261.4L538,260L539.8,259.4L540,261.4L540.8,261.6L544.4,257.4L545,251.5L546.9,247.9L549.3,245.4L550.2,235.8L551.7,231L551.5,227.4L553.6,224.4L554.9,224.3L557.3,226.8L562.2,227.9L563.4,225.7L564.9,225.9L567.4,224.7L569.5,224.8L570.8,223.5L574.4,224.4L575.2,223.9L578.2,227.1L579.7,226.5L581.1,226.9L582.3,226.2L585.7,230.4L585.3,234.2L586.8,235.7L583.2,240.3L582.1,248.5L580.1,252.5L581.1,254.8L581.8,267L583.6,269.7L585,274Z","c":[565.1,250.3]},{"id":"COG","n":"República del Congo","k":"Africa","d":"M530.9,258L531.9,256.5L533,257.1L533.1,255.8L532,254L532.2,252.1L534.6,252.1L535,250.2L536.1,252L537.4,252.3L538.1,251.4L538.9,252.7L539.9,250.4L540.2,245.5L538.5,244.1L538.7,242L540.1,240L539.4,238.2L536.7,238.7L536.9,235.3L540.5,235.1L544.6,237.1L546.1,230.2L548.4,229.6L550.4,230.3L551.3,229.8L551.7,231L550.2,235.8L549.3,245.4L546.9,247.9L545,251.5L544.8,256.3L544,258.1L540.8,261.6L540,261.4L539.8,259.4L538,260L537.2,261.4L535.5,259.9L533.3,262.1L530.9,258Z","c":[544.2,242.8]},{"id":"COL","n":"Colombia","k":"South America","d":"M303.9,199.1L302.1,199.8L299.8,202.9L297.5,209L299,209.3L299.9,212.4L299.5,215.2L300.7,217.1L305.9,217.4L307.7,220.5L313.1,220.2L311.8,226.5L313.2,230.6L311.6,232.9L313.4,234.4L314.3,238.8L313.7,238.9L312.8,235.4L311.3,236.8L310.6,235.9L310.7,236.9L306,237L306,239.4L307.5,239.4L307.9,240.9L305.4,241.2L305.4,243.9L306.6,245.3L307.2,247.8L305.9,259.2L304.8,257.6L303.7,257.5L305.4,253.3L302.9,251.6L301.8,252.1L300.8,251.4L299.5,252.3L297.5,252.3L295.4,248L293.8,247L292.2,244.1L288.1,241.7L287.5,242.5L285,241.9L284.2,240.2L282.5,239.4L280.5,237.3L281.2,236.4L281.8,236.7L281.8,234.5L284,233.2L286.1,228.7L284.9,227.6L285.7,225.7L285.1,222.6L285.9,221.7L285.8,218.8L284.4,216.3L284.9,214.6L285.5,215.1L286.6,213.6L286.2,211.1L287.7,213.7L287.5,211.3L290.2,208.4L291.3,208.1L291.8,205.3L291.3,205.5L294,201.9L295.3,202.3L295.1,203.2L296,201.1L298.2,201.2L303,197.1L304.2,197.4L303.9,199.1Z","c":[296.9,230.7]},{"id":"COM","n":"Comoras","k":"Africa","d":"M622.2,288.4L622.3,289.4L621.5,288.7L622.2,288.4ZM620.3,289.2L619.9,289L620.3,289.2ZM619.5,287.7L618.9,287.2L619.3,285.7L619.5,287.7Z","c":[619.1,287.1]},{"id":"CPV","n":"Cabo Verde","k":"Africa","d":"M431.5,180.4L431.1,179.9L431.9,179.6L431.5,180.4ZM435.9,187.5L435.2,187.7L435.2,186.3L435.9,187.5ZM432.3,180.9L431.7,180.8L432.3,180.9ZM437.6,183L438.2,183.3L437.8,183.9L437.6,183ZM433.6,188.1L433.1,188L433.4,187.4L433.6,188.1ZM434.4,181.6L433.8,182.1L433.6,181.6L434.4,181.6ZM437.7,181.5L437.7,180.8L437.7,181.5ZM436.7,187L436.6,186.4L436.7,187Z","c":[435.4,187.3]},{"id":"CRI","n":"Costa Rica","k":"North America","d":"M272.2,207.6L271.1,208.1L271.5,210.1L270.5,212.2L270.9,213.2L269.9,211L269.4,210.8L269.8,212L269,211.7L269.1,209.6L266.6,207.6L265.6,205.6L265,205.1L265.9,206.7L265.1,207.6L263.8,206.4L263.4,204.9L264,203.3L263.4,202.7L264.4,201.6L266.2,202.5L267.7,202.4L268.8,203.3L269.7,202.6L270.3,204.9L272.2,207.6Z","c":[268.2,205.8]},{"id":"CUB","n":"Cuba","k":"North America","d":"M281.5,157.9L286.7,158.9L287.8,160.6L289.3,160.8L291.7,162.8L292.2,162.5L293,163.4L292.6,163.9L293,163.6L293.5,164.5L296.4,165.3L296.2,166.7L298.4,167L300.1,168.7L297.3,169.7L290.3,169.8L292.3,167.8L292.1,167L289.8,166.5L288.7,163.6L287,163.6L284.3,161.6L282.8,161.8L282.6,161.1L282.2,161.7L280.7,161.3L280.3,160.7L281.3,160.3L281.1,159.7L278.7,159.6L274.7,162.3L272.4,162.7L274,161.8L275.2,159.7L281.5,157.9ZM291.8,162.3L291.2,161.8L291.8,162.3ZM291,161.1L290.5,160.6L291,161.1ZM289.6,160.1L290.5,160.4L289.6,160.1ZM291.3,161.6L291.2,161L291.3,161.6ZM278.4,163.6L277.2,164.1L276.7,163.5L277.3,163.6L277.5,162.3L278.2,162.5L278.4,163.6ZM287.8,159.7L287.1,159.2L287.8,159.7Z","c":[290.5,164.5]},{"id":"CUW","n":"Curazao","k":"North America","d":"M311,198.4L310,197.2L311,198.4Z","c":[310.6,198.1]},{"id":"CYM","n":"Islas Caimán","k":"North America","d":"M280.1,171.7L280.8,171.8L280.1,171.7Z","c":[280.4,171.8]},{"id":"CYN","n":"República Turca del Norte de Chipre","k":"Asia","d":"M586.2,116.5L582.8,116.2L583.3,115.4L585,115.6L587.3,114.5L585.9,115.8L586.2,116.5Z","c":[585.3,116.0]},{"id":"CYP","n":"Chipre","k":"Asia","d":"M582.8,116.2L586.3,116.8L583.7,118.2L581.9,116.9L582.8,116.2Z","c":[583.9,117.0]},{"id":"CZE","n":"República Checa","k":"Europe","d":"M543.3,70.8L539.3,73.5L534.6,72.3L534,73.5L532.9,73.6L529.2,71.1L527.6,68.5L528.1,68.9L532.5,66.4L533.5,67.1L534.1,66.5L537.3,67.6L537,68.2L538.1,69.1L538.9,68.7L538.5,68.2L540.5,68.5L540.4,69.1L542.6,69.8L543.3,70.8Z","c":[535.3,69.8]},{"id":"DEU","n":"Alemania","k":"Europe","d":"M522.3,76.7L520,76L519.7,76.5L517.7,76.5L518.8,72.4L515.5,71.9L514.6,71L514.9,70L514,69.1L514.5,68.1L513.3,66.4L514,65.2L513.4,64.2L515.2,63.9L515.8,62.9L515,62.2L516,60.9L516,59L517.8,58.9L518.9,59.7L519.1,58.4L520.4,58.5L521.8,59.3L519.1,57.2L519.7,56.6L519,55.6L524.3,57L524.2,58.1L525.3,58.2L527.7,56.8L530.4,57.6L531.7,58.8L532.1,60.3L531.6,61.2L532.8,62.2L533,64.1L534.1,65.8L533.6,67L532.5,66.4L528.1,68.9L527.6,68.5L529.2,71.1L532,73L529.7,75L530.4,76.9L528.5,76.2L525.8,77.1L524.4,76.7L523.8,77.5L522.3,76.7ZM530.3,57L529.1,57.2L529.2,56.3L530.3,57ZM531.5,58.2L530.9,58.4L530.6,57.7L531.5,58.2ZM524.9,56.9L524.3,56.8L524.9,56.9ZM518.3,55.9L518.5,55.2L519,55.6L518.3,55.9Z","c":[522.0,66.6]},{"id":"DJI","n":"Yibuti","k":"Africa","d":"M619,200.5L618.2,202.3L615.1,202.4L614.9,199.8L616.4,196.9L617.3,197.2L618.4,196L619.2,198.3L617,200.2L619,200.5Z","c":[616.8,198.7]},{"id":"DMA","n":"Dominica","k":"North America","d":"M332.6,186.6L332.3,185.2L332.6,186.6Z","c":[332.5,185.9]},{"id":"DNK","n":"Dinamarca","k":"Europe","d":"M527.4,53.2L526.1,55.9L523.9,53.4L525.3,52.7L525.8,53.4L526.5,52.3L527.3,52.5L527.4,53.2ZM521.4,55.8L519,55.6L518.8,54.2L517.8,53.7L517.7,51L519.9,50.8L519.9,49.9L518.3,50.9L518.2,50L522.7,48.1L522.2,51L523.7,51.4L521,54L520.7,55.2L521.4,55.8ZM523.2,53.7L523.6,55L521.7,54.7L521.5,53.9L523.2,53.7ZM525,55.6L525.9,56.2L524.3,55.9L525,55.6ZM523.6,56L524,54.9L523.6,56ZM527.6,55.4L526.6,55.6L527.6,55.4ZM523,55.7L522.4,55.4L523,55.7ZM522.1,55.6L521.4,55.2L522.1,55.6ZM523.1,53.2L522.9,52.6L523.1,53.2ZM533.1,55.3L532.2,55L532.3,54.5L533.1,55.3Z","c":[519.6,52.7]},{"id":"DOM","n":"República Dominicana","k":"North America","d":"M305.3,176.4L305,174.4L305.8,173.9L306.2,170.3L306.9,169.7L311.1,170.5L311.5,171.8L312.9,171.9L311.7,172.5L314.1,173.3L314.9,174.3L313.8,175.8L312.3,175L307.5,175.6L306,177.9L305.3,176.4Z","c":[308.9,172.6]},{"id":"DZA","n":"Argelia","k":"Africa","d":"M521.5,110.3L520.6,111.7L520.9,117.6L519.1,120.7L521.4,125.1L523.3,126.7L524.7,133L524.2,133.4L525.6,136.9L526.1,145.6L524.9,147.3L527.2,152.8L530.6,153.8L531.9,156.6L520.1,166.1L515.8,171.2L509,173L508.4,172.4L508.4,169.8L504.7,168.1L503.1,166.3L503.1,165.3L477.2,143.3L477.3,138.4L481.4,135.2L482.7,135.3L483.2,134.4L485.8,134L487.1,132.2L490.5,130.5L490.3,128L492.2,127.5L492.6,126.7L496.8,126.6L497.3,125.3L495.7,122.4L495.4,117.6L494.4,116.4L498.9,113.9L499.9,114L503.2,111.7L509.5,110.4L511.9,110.4L513.3,111.2L516.3,109.8L521.5,110.3Z","c":[507.4,142.9]},{"id":"ECU","n":"Ecuador","k":"South America","d":"M290.9,243.7L289.9,243.8L290.9,245.6L290.1,249.1L287.1,252.9L283.9,254.5L283.1,256.3L282.6,256.1L280.9,261.9L280,261.8L279.1,260L277.7,259.4L276.8,259.9L276.7,258.4L277.5,257.9L277.1,256L278,255.2L278.6,253L278.3,251.1L278.1,252.9L277.8,252.2L277.1,253.5L275.3,251.8L275.3,247.4L277,245.7L276.4,244.7L277.6,242.8L277.7,240.2L280.9,238.8L281,237.9L284.2,240.2L285,241.9L287.5,242.5L288.1,241.7L290.9,243.7ZM277.6,254.5L277.3,253.7L277.9,253.4L277.6,254.5ZM249.1,246.2L248.5,245.5L249.3,245.2L249.1,246.2ZM251.6,246.8L251.1,246.7L251.9,245.9L251.6,246.8ZM246,245.1L245.4,244.4L245.9,244.3L246,245.1ZM248.9,248.4L248.7,247.9L248.9,248.4ZM246.5,243.3L247.8,246.2L246.9,247.2L245.9,246.6L246.9,245.4L245.6,243.3L246.5,243.3ZM248.4,244.6L247.8,244.6L247.8,244L248.4,244.6Z","c":[282.8,248.1]},{"id":"EGY","n":"Egipto","k":"Africa","d":"M598.8,162.1L584.3,162.1L584.1,161.4L583.7,162.1L567,162.1L565.1,136.7L564.1,133.1L564.7,131.5L564.2,129.2L564.8,128.1L570.3,129.1L575.2,130.9L580.2,128.3L582.3,128.5L583,129.2L582.3,128.7L582.1,129.4L583,130L583.2,129.3L584.3,130.1L588.3,129.2L590.9,135.6L589.8,141.6L586.9,138.8L584.6,133.9L584.2,135.1L588,141.1L593.5,153.2L595.3,155.1L594.6,155.7L595.4,158.7L598.8,162.1Z","c":[577.8,147.2]},{"id":"ERI","n":"Eritrea","k":"Africa","d":"M600,190.3L599.5,187.1L600.6,180L601.7,180L604.7,176.6L608.7,187.1L608.8,185.8L609.9,187.5L612.6,188.9L618.4,196L617.3,197.2L616.4,196.9L611.8,190.8L609.8,189.6L606.7,188.9L605.1,189.7L603.6,188.1L602.8,190.7L601.9,189.6L600,190.3ZM609.5,185L610.2,185.4L609.1,185.3L609,184.3L609.5,185Z","c":[604.4,184.7]},{"id":"ESP","n":"España","k":"Europe","d":"M504,104.6L503.6,104.3L504,104.6ZM507.8,100.9L508.5,101.2L507.6,102.5L505.9,101.6L507.2,100.5L507.9,100.4L507.8,100.9ZM510.6,100.8L509.5,100L510.6,100.8ZM503.6,103.8L503.1,103.6L503.9,103.1L503.6,103.8ZM495.7,89.4L496.6,90.6L499.9,91.7L501.7,91.2L503.3,91.6L503.5,92.4L507.8,92.5L507.9,94L501.8,97.6L502.2,97.9L499.2,101.8L500.5,104.3L498.7,105.7L498.1,108.1L495.9,108.8L494.5,110.9L489,111L485.8,113.3L484,111.3L484.4,110.4L484,110.6L482.8,109.2L481.5,109.5L481.3,108.1L482.7,106.2L481.8,105.3L482.7,103.3L481.4,101.3L482.8,100.9L483.1,97L484.8,95.2L483.9,94L480.2,94.4L479.9,93.4L478.5,94.1L478.9,93L477.9,90.1L481.5,88.3L483,88.9L495.7,89.4ZM457.3,139.5L456.3,140.8L455.8,139.6L457.8,138.8L457.3,139.5ZM464.2,137.6L464.9,136.5L464.2,137.6ZM462.8,140.2L462,140.4L463.8,138.2L463.5,139.9L462.8,140.2ZM459.7,140.3L458.9,141.6L458.6,140.8L459.7,140.3ZM455,140.7L454.8,140.1L455,140.7ZM453.1,141.4L452.8,142L452.4,141.6L453.1,141.4ZM453.4,139.1L453,138.1L453.5,137.8L453.4,139.1Z","c":[491.5,100.0]},{"id":"EST","n":"Estonia","k":"Europe","d":"M558.6,48.6L556.7,48.6L553.9,47.2L552,47.7L552.2,46.5L550.5,46.4L549.6,44.3L553.6,43.2L558.9,43.6L558.1,45.4L559.4,47.7L558.6,48.6ZM548,45.8L549.6,46.2L547,47.5L547.3,47L546.4,46.1L548,45.8ZM548.5,45.3L547.8,45.6L546.6,45L547.8,44.6L548.5,45.3ZM549.6,46L548.9,45.8L549.6,46Z","c":[554.8,45.5]},{"id":"ETH","n":"Etiopía","k":"Africa","d":"M597.8,222.8L596.1,218.5L593.8,215.3L591.3,213.6L592,211.8L594.2,211.3L594.4,204.1L595.2,202.8L595.8,203.3L596.2,202.8L596.5,199.3L597.9,196.3L599.1,195.9L600,190.3L601.9,189.6L602.8,190.7L603.6,188.1L605.1,189.7L606.9,188.9L607.2,189.5L609.8,189.6L611.8,190.8L616.4,196.9L614.9,199.8L615.1,202.4L618.2,202.3L617.5,203.8L618.1,205.3L621.5,209.7L629.9,213.5L632.7,213.5L624.6,225L620.9,225.2L618.9,227.2L616.2,228.5L614.1,228.5L613.1,227.4L610.6,228.9L609.6,230.4L605.7,229.7L602.4,226.8L599.9,226.6L599.1,223.4L597.8,222.8Z","c":[608.1,213.3]},{"id":"FIN","n":"Finlandia","k":"Europe","d":"M547.6,28.8L546.5,27.8L546.8,26.6L545.4,25.3L545.5,24.3L539.3,22.1L541.1,21.7L542.8,22.8L547.7,23L549.1,22.2L549.2,20.9L550,20.4L552.5,20.2L555.1,20.9L555.6,21.3L554.2,22.4L554.9,22.6L554.5,23.2L557.9,24.8L556.6,26.5L559.3,28.8L558.7,29.2L558.9,30.6L561.3,32.6L560.4,33.4L564,35.2L563.8,36.1L557.6,41.1L555.3,41.3L555.3,40.8L548.3,42.8L548.5,42.2L547.8,41.8L547,42.2L547.1,41.4L544.5,40.7L544.5,38.4L543,35.8L543.6,34.6L545.2,34.4L548.9,31L550.3,30.9L550.1,29.5L547.6,28.8ZM545.9,41.5L545.5,41.1L545.9,41.5ZM546.2,41.4L546.7,41.9L546.2,41.4ZM544.7,41L544.1,40.8L544.7,41ZM549.4,30.6L548.8,30.5L549.4,30.6Z","c":[555.2,34.5]},{"id":"FJI","n":"Fiyi","k":"Oceania","d":"M990.5,303.4L988.8,305.2L989.9,304.7L989.7,305.5L987.7,305.4L986,306.4L986.1,305.1L990.5,303.4ZM984.4,307.8L984.6,310.4L982.4,311.1L981,310.6L982.1,308.4L984.4,307.8ZM10.4,306.2L10.5,305.3L10.4,306.2ZM989.6,306.3L989.8,305.7L989.6,306.3ZM982.9,313.7L981.3,314.2L982.9,313.7ZM13.6,307.5L13.4,307L13.6,307.5ZM986.4,310.5L986.5,309.9L986.4,310.5Z","c":[983.0,309.5]},{"id":"FLK","n":"Islas Malvinas","k":"South America","d":"M366.6,421L368.2,421.8L368.8,421.3L369.3,422.2L367.7,422.9L367.9,423.3L366.6,423.1L367.1,423.5L366.5,423.9L365.7,422.8L366.6,422.1L366.6,421ZM363.5,421.5L365.8,421.4L363.9,423.6L362.7,423.2L364,422.4L363.1,422.2L363.8,422L362.8,421.2L363.5,421.5ZM362.2,422.4L362.6,422.9L362.2,422.4ZM363.8,421.3L363.3,421L363.8,421.3ZM365.8,423.7L365.4,423.4L365.8,423.7Z","c":[367.2,421.9]},{"id":"FRA","n":"Francia","k":"Europe","d":"M522.9,91.3L523.2,93.4L522.4,95.8L521.5,95.1L520.8,92.7L522.5,91.6L522.6,90.6L522.9,91.3ZM517.8,76.5L516.3,77L514.1,80.7L516,80.1L516.6,81.6L516.1,82.2L517,83.2L515.8,84.2L516.7,85L516.5,86.5L518.3,87L518,88.3L514.8,90.4L509.4,88.9L507.4,90.9L507.8,92.5L504.9,92.7L501.8,91.2L499.9,91.7L496.5,90.5L495.7,89.4L496.4,88.9L497.4,85.4L497.4,82.8L498.7,84.4L497.2,82.2L497.3,80.4L495.2,78.9L494.9,77.8L495.9,77.7L494.1,77.4L493.5,76.4L489.9,75.9L489.1,75.2L490.1,74.4L489,74L492.5,72.8L493.8,73.7L496.8,73.4L495.7,70.3L497.1,70.4L497.4,71.2L501,71L500.4,70.3L503.6,68.7L503.8,66.8L505.7,66.2L506.3,67.2L509.5,68.7L509.6,69.5L511,69L511.2,70L512.7,70.8L518.8,72.4L517.7,74.9L517.8,76.5ZM497.2,81.7L496.7,81.2L497.2,81.7ZM624,291.7L623.8,290.5L624,291.7ZM649.9,322.2L648.8,322L648.8,320.7L649.7,320.7L649.9,322.2ZM333.6,189.4L333,189.5L332.8,188L333.6,189.4ZM332.9,183L332.4,183L332.6,182L332.9,183ZM332.1,183.9L331.8,182.6L332.1,183.9ZM348.3,234.6L349.5,232.8L350.2,229.9L349.2,228.2L349,224.6L350.8,221.7L353.4,223.1L355.6,225.7L355.7,227.1L356.3,226L356.7,228.2L353.1,235.1L350.7,234.5L349.7,235.4L348.3,234.6Z","c":[506.0,79.2]},{"id":"FRO","n":"Islas Feroe","k":"Europe","d":"M486.4,37.9L485.9,37.7L486.4,37.9ZM486.2,38.8L485.7,38.3L486.2,38.8ZM485.3,37.1L484.8,37.1L485.3,37.1ZM486.4,36.9L486.2,37.6L485.3,36.8L486.4,36.9Z","c":[485.6,37.0]},{"id":"FSM","n":"Estados Federados de Micronesia","k":"Oceania","d":"M938.3,217.9L937.9,217.3L938.3,217.9Z","c":[938.0,217.6]},{"id":"GAB","n":"Gabón","k":"Africa","d":"M536.9,235.3L536.7,238.7L539.4,238.2L540.1,240L538.7,242L538.5,244.1L540.2,245.5L539.9,250.4L538.9,252.7L538.1,251.4L537.4,252.3L536.1,252L535,250.2L534.6,252.1L532.2,252.1L532,254L533.1,255.8L533,257.1L531.9,256.5L530.9,258L527.1,252.8L527.9,252.9L526.7,252.2L525.1,248.2L525.9,249.5L526.4,249.2L525.2,248.2L524.2,245.6L524.9,245.9L525.8,244.7L526,242.1L527.2,243.2L527.8,242.6L525.9,241.3L526.7,241.2L526.6,239.5L531.5,239.6L531.5,234.7L536.9,235.3Z","c":[532.9,245.0]},{"id":"GBR","n":"Reino Unido","k":"Europe","d":"M494,64.7L491.9,65.3L488.1,64L490.7,62.7L490.8,61.1L489.5,61.4L490.5,60.4L493.9,60L493.2,59.4L493.7,57.6L493,57.7L492.1,56.5L493.3,55.4L488.9,56L488.6,55.4L489.8,54L489.4,53L490,52.8L489.6,52.2L488.6,52.9L489.2,52L487.4,54.3L488.8,50.6L487.8,51.2L486.8,50.7L487.6,50.4L487.7,48.2L489,47.7L488.5,47.2L489.4,45.9L493.5,45.7L491.1,48.5L496,48.4L494.6,50.9L492.8,51.7L494.2,51.9L491.8,52.4L494.3,52.6L496.4,53.8L497.3,56.1L499.8,57.7L500.3,59.1L498.5,58.8L500.6,59.9L500.1,61.1L502.4,61L503.8,61.7L503.5,63.4L501,65.2L503.2,65.5L502.2,66.7L496.8,66.8L495.4,67.7L493.2,67.3L491.6,68.7L490.4,68.3L487.1,69.3L490.5,66L492.9,65.9L494,64.7ZM490.6,59.9L490.2,60.5L489.8,59.8L490.6,59.9ZM497.8,41L497.7,40.5L497.8,41ZM497.3,41L497.8,41.2L497.3,42.6L496.5,41.6L497.3,41ZM493.3,45.3L492.8,45L493.3,45.3ZM493.5,44.7L494.2,44.9L493.5,44.7ZM494.2,44.3L493.6,44L494.2,44.3ZM488.8,54.1L488.4,53.4L488.8,54.1ZM487.5,51.7L486.3,51.8L486.4,51L487.5,51.7ZM486.7,52.8L486.7,53.5L485.8,53.4L486.7,52.8ZM487,53.1L487.6,52.3L487,53.1ZM486.8,46.4L484.9,47.9L485,46.8L486.8,46.4ZM486.8,48.7L487.8,49.3L487.2,49.9L485.5,48.8L486.4,48.2L486.8,48.7ZM484.6,48.2L483.9,48.4L484.6,48.2ZM484.4,49.7L484.1,49L484.4,49.7ZM486.2,57.8L485.3,57.9L484.5,56.9L483.2,57.7L482,56.8L484.2,55.1L486.6,54.7L487.4,55.8L487.1,56.3L487.9,56.7L486.2,57.8ZM497.6,67.4L496.4,67.5L497.6,67.4Z","c":[495.3,57.0]},{"id":"GEO","n":"Georgia","k":"Asia","d":"M606.2,96.7L604.2,95.2L601.2,95.4L601.5,93.9L600.4,91.7L596.4,88.9L603.1,90.1L606.1,92L608.5,91.4L610.7,92.3L610.8,93.2L612.9,94.2L612.5,94.9L614,96.1L613.8,96.7L610.5,95.6L609.6,96.4L606.2,96.7Z","c":[606.4,94.3]},{"id":"GHA","n":"Ghana","k":"Africa","d":"M499.8,201.9L499.8,203.5L501,204.9L500.6,208L501.5,208.3L501,210.6L501.9,212.1L501.5,217.7L503.3,220.6L502.6,221.6L500.7,221.8L494.2,225.5L491.4,224.3L492.2,224.1L492.4,223L491,217.9L493.1,212.7L492.2,202.4L498.3,202.6L499.8,201.9Z","c":[497.1,214.5]},{"id":"GIN","n":"Guinea","k":"Africa","d":"M471.6,211.7L470.4,212.2L471,210.9L469.1,206.1L465.7,206.4L464,209.4L463.3,209.6L462.2,207.7L462.2,206.3L460.2,205.1L459.3,202.6L458.5,202.9L459.6,200.4L462.2,199.6L461.7,198L462.3,197.5L462.3,196.1L465.9,197.4L468.7,197.1L468.9,198.6L470,197.9L470.6,199L471.8,197.8L473.2,198.5L474.3,197.7L474.2,196.9L475.2,197.1L475.7,199.8L476.9,201L476.1,202.3L477,202.4L477.2,204.2L478,205L477.5,207.9L478.2,208.2L478,210.5L478.8,211.9L477.3,211.7L477.9,213.2L477.3,215L476,214.6L474.8,216.4L473.8,215.6L473.7,212.2L473,211.5L471.6,211.7Z","c":[472.4,203.7]},{"id":"GMB","n":"Gambia","k":"Africa","d":"M454.6,192.8L457.5,192.8L458.6,191.9L462.1,193.4L460.9,194L458.5,192.9L456.6,193.7L456.6,194.3L454,194.7L454.3,193.2L455,193.9L457.7,193.2L455.2,193.7L454.6,192.8Z","c":[458.9,192.6]},{"id":"GNB","n":"Guinea-Bisáu","k":"Africa","d":"M454.1,197.3L458.3,196.1L462.3,196.1L462.3,197.5L461.7,198L462.2,199.6L459.6,200.4L458.6,202.5L457.4,200.8L458.5,200.1L457.4,199.6L458.6,198.7L456.2,199.4L456.2,198.8L455.1,198.4L455.4,197.7L454.1,197.3ZM455.6,202.1L455.8,201.6L455.6,202.1ZM456.2,200.6L456.1,200.1L456.2,200.6ZM456,199L455.7,199.5L456,199Z","c":[460.1,198.0]},{"id":"GNQ","n":"Guinea Ecuatorial","k":"Africa","d":"M524.2,229.3L524.8,229.8L524,231.3L523.4,230.9L524.2,229.3ZM531.5,235.2L531.5,239.6L527.5,239.8L526.1,239.1L527.2,234.7L531.5,235.2Z","c":[525.0,234.6]},{"id":"GRC","n":"Grecia","k":"Europe","d":"M551.3,105.5L551.7,106.5L550.7,106.2L551.3,105.5ZM552.1,107.4L552,107.9L551.4,107.3L552.1,107.4ZM551.4,104.8L551.3,104L551.4,104.8ZM551.6,105.7L551.2,105.2L551.6,105.7ZM549.6,102.1L548.4,101L549.1,101L549.6,102.1ZM558,103.6L559.9,104.6L561.2,106.8L556.7,104L558,103.6ZM558.9,103.1L558.4,102.8L558.9,103.1ZM561.2,104.1L560.7,103.6L561.2,104.1ZM560.8,98.3L560.1,98.2L560.3,97.7L560.8,98.3ZM558.1,112.8L557.7,112.1L558.1,112.8ZM568.7,115.2L568.7,114L568.7,115.2ZM567.7,110.2L567.4,109.8L567.7,110.2ZM567.7,111L568.6,110.5L567.7,111ZM564,110.2L563.9,109.4L564,110.2ZM563.7,111.2L563.5,110.8L563.7,111.2ZM566.9,107.4L567.5,107.7L566.4,107.7L566.9,107.4ZM565,108.3L565.8,107.8L565,108.3ZM564.9,110.8L565.4,110.4L564.9,110.8ZM566.5,111.4L566,111.4L566.5,111.4ZM561.6,110.9L561.1,111.2L561.6,110.9ZM562.4,107.6L561.6,106.9L562.4,107.6ZM563.1,108.1L562.4,107.8L563.1,108.1ZM564.9,106.1L564.2,104.9L565,105L564.9,106.1ZM565.3,102.4L565.6,103.6L563.9,102.8L565.3,102.4ZM563.1,98.9L562.5,98.7L563.1,98.9ZM562.6,100.3L562.5,100.9L561.8,100.7L561.7,100.3L562.6,100.3ZM570.2,113.6L569.8,112.8L571,112L570.2,113.6ZM560.3,114.9L565.1,115.6L565.3,116.3L566.6,115.7L566.5,116.6L562.9,117L559.7,115.9L559.6,115L560.3,114.9ZM564.1,94.7L565,95.7L564,97.8L561.4,97L558.2,97.8L559.9,99.8L558.3,99.2L559,100.4L557.6,99.4L558.3,100.4L557.6,100.3L556.2,98.3L555.5,98.7L555.6,100.1L557.7,102.9L556.7,102.5L557.1,103.4L556,103.9L559.6,105.9L560,107.5L558.6,106.7L557.5,107.1L558.7,108.5L557.9,109L556.8,108.3L558.2,111.9L557,110.8L556.6,111.9L555.3,110L555,110.9L554.5,110.5L554.2,108.8L552.7,107.1L554.3,105.7L556.9,106.9L557.7,106.3L555.7,105.3L552.7,105.6L551.5,103.9L552.3,103.4L551.3,103.4L549.3,101.2L550,101.3L550,100.3L550.8,99.9L551.3,97.5L558.7,95.3L561.7,96.2L563.3,96L563.5,94.8L564.1,94.7Z","c":[553.7,101.9]},{"id":"GRD","n":"Granada","k":"North America","d":"M330.4,198.6L330.7,197.8L330.4,198.6Z","c":[330.5,198.2]},{"id":"GRL","n":"Groenlandia","k":"North America","d":"M449.8,2.2L456.7,2.5L446.2,2.7L463.5,2.9L449.5,3.4L463.9,3.4L460.6,4.6L466.7,3.8L480.6,3.9L465.5,5.4L467.2,6.3L463.4,6.9L462,8L466,8L464.2,8.4L467.7,9.1L460.2,9.4L465.3,10.7L465.1,11.5L460.2,11.6L462.4,11.7L462.5,12.3L464.2,11.8L465.3,12.5L462.7,13.1L460.4,12.9L460.5,12.4L459.7,12.9L463.1,13.6L462.7,14.1L459.3,14.5L453.8,13.6L454.9,14.1L449.7,14.7L456.1,14.3L459.7,15.1L458.9,16.5L455.8,15.8L455,14.9L451.2,15.4L454.6,15.1L454.8,15.7L453.8,16.1L459.4,17.1L458.2,17.7L459.6,17.6L459.7,19.3L458,19.4L458.1,18.7L457.4,19.5L456.2,19.4L454.3,18L449.9,17.3L452,17.6L452.1,18.1L447,18.4L447.5,19L445.5,19.5L450.1,19.4L448.4,20.3L452.1,19.6L458,20.2L449.4,22.8L440.4,24.1L438,23.3L438.1,24.2L432.2,27.4L429.8,27.4L430,28.1L425.4,29.3L425,29L426.9,27.7L425.3,27.5L425.9,27.8L424.2,28.3L424.6,29L420.6,29.3L421.6,29.8L420.7,30.2L418.4,30.3L419.7,31.7L416.7,32.1L418.5,32.5L418.3,33.4L416,34.9L414.6,34.6L415.5,35.2L414.7,35.7L412.6,35.7L414.1,36.1L413.5,37.8L412.4,38.1L412.8,38.4L410.4,41L408.6,40.8L409.9,41.3L409.8,42.2L408,42.2L408.5,42.7L407.9,42.8L407,42.5L407.7,41.6L406.7,42.3L405.2,41.8L407,40.7L405.5,41.2L404.2,40.8L405.2,39.3L402.7,40.3L399.9,40.4L401,39.9L399.8,39.8L398.5,38.4L398.6,37.7L399.9,37.2L398.2,37.4L398.6,36.9L397.3,36.3L399,35L397.5,35.5L396.2,33.6L396.5,32.8L399.3,32.3L396.3,32.3L398.9,31.3L400,31.8L400.1,31.2L398.9,30.1L399,31L395.9,32.3L395.9,29.8L399.3,28.9L396,29.5L394.9,29.2L395.5,28.4L395,28.3L400.2,26.5L394.7,28L395.6,27L397.9,26.5L395.5,26.3L395.8,25.4L398.6,24.7L402,25.2L401.1,24.8L401.7,24.6L399,24.5L396,25.1L397.9,23.8L400.7,24.1L401.7,23.5L397.5,23.6L398.5,23L402.2,23L403,22.6L402.1,22.7L402.8,22L404.3,21.9L402.9,21.8L405.2,20.2L401.6,20.2L398,19L404.9,19.5L403.4,18.4L404.8,18.4L401.3,18.1L404.1,17.2L400.9,17.4L401.7,17L401.3,16L400.8,16.1L401.1,16.9L399.8,17.6L397.1,17.6L399.2,16L397.6,16.3L398.3,16L397.8,15.9L399.9,15.2L398.3,14.9L399.3,14.4L398.1,14L398.8,13.7L398.4,13.1L396.6,13.1L398.8,12.5L395.5,11.3L395.9,10.8L388.1,9.8L378.9,10.2L377.2,9.8L379.9,9.4L375,8.9L384,8.2L378.6,8.3L373.3,7.4L386.1,6.3L390.1,5.3L385.5,4.9L397.8,3.5L403.9,4L399.8,3.5L408,3.2L409.3,3.8L410.6,3.2L416.2,3.5L414.1,3.1L415.7,3.1L424.3,3.7L425.4,3.2L423.3,2.9L430.4,2.8L422.5,2.6L449.8,2.2ZM400.5,20.4L401.8,21L398.2,21.7L396.2,20.8L397.8,19.7L400.5,20.4ZM403.4,21.1L403.1,20.6L404.3,20.6L403.4,21.1ZM400.2,18.4L399.5,18.2L400.4,17.9L400.2,18.4ZM399.3,15.3L397,15.4L399.3,15.3ZM374.4,8.5L373,8.4L374.4,8.5ZM424.2,3.4L420.3,3L424.2,3.4ZM452.5,18.6L450.8,19.4L447.4,19.4L448.4,18.6L452.5,18.6ZM468.4,3.6L466.9,3.4L468.4,3.6ZM469.8,5.6L467.2,5.5L469.8,5.6ZM466.9,7.7L466.4,7.2L467.1,7.2L466.9,7.7ZM467,10.3L466.4,9.4L467,10.3ZM467.9,11.2L468.9,11.7L466.2,11.7L467.9,11.2ZM468.6,8.1L469.2,7.9L468.6,8.1ZM403.9,40.4L402.8,40.4L403.9,40.4ZM403.5,18.7L402.6,18.7L403.5,18.7Z","c":[429.1,12.8]},{"id":"GTM","n":"Guatemala","k":"North America","d":"M247.7,189.2L248.2,186.5L249.9,183.6L253.5,183.6L253.7,182.4L251.6,179.3L252.7,179.3L253.1,177.2L258,177.2L256.7,184.3L258.3,184.7L258.4,184.1L259.3,184.9L256.4,187.4L256.1,189L253.2,192.2L249.8,191.3L247.7,189.2Z","c":[252.7,187.6]},{"id":"GUM","n":"Guam","k":"Oceania","d":"M896.9,194L896.9,192.6L896.9,194Z","c":[896.8,193.6]},{"id":"GUY","n":"Guyana","k":"South America","d":"M331.6,223.9L329.9,221.1L330.7,220.1L330.7,218.3L333,217.2L332,215.2L334.6,212.5L334.2,211.4L336.3,213.2L338.2,216L337.5,219.5L338.6,217.6L341.6,220.6L341.4,223.9L339.5,225.1L338.9,228L340,230.6L341,230.7L341.2,232.7L343.1,236.1L340.8,236L336.6,238.9L335.5,238.2L334.1,236.2L333.4,233.3L333.9,229.9L334.8,228.6L334.4,227L333.2,226.4L333.3,223.8L331.6,223.9Z","c":[336.6,224.2]},{"id":"HKG","n":"Hong Kong","k":"Asia","d":"M805.1,160.2L805.8,160.1L806,161L805.1,160.2ZM806,161.3L805.7,161L806,161.3ZM805.4,161.3L804.9,161.2L805.4,161.3Z","c":[805.4,160.5]},{"id":"HMD","n":"Islas Heard y McDonald","k":"Seven seas (open ocean)","d":"M664.5,426.2L663.7,425.8L664.5,426.2Z","c":[664.1,426.2]},{"id":"HND","n":"Honduras","k":"North America","d":"M272.8,187.6L269.1,188.9L267.7,188.5L265.2,191.8L264.4,191L263.5,192.1L262.3,192.2L262.2,193.8L261.1,194.9L260.4,195L260.1,193.6L259.2,193.4L259.5,191.6L257.6,191.8L255.5,189.7L256.5,187.3L260.9,184.2L262.9,184.8L265.6,183.8L268.3,183.9L270.2,184.5L271.3,185.9L270.4,186.1L271.2,186.7L272,186.7L271.6,186.2L272.8,187.6ZM264.6,182.5L264,182.8L264.6,182.5Z","c":[262.5,188.3]},{"id":"HRV","n":"Croacia","k":"Europe","d":"M532.2,82.8L534.1,83L534.5,82.4L536.4,83L536.8,80.8L538.4,79.7L542.2,82L544.7,81.6L545.1,83.2L546.1,83.9L545.5,83.8L545.1,84.9L544.4,84.2L540.2,83.6L538.8,84.4L537.5,83.9L537.5,85.2L542.5,90.9L540.7,89.4L538.5,89L536.4,87L537,86.7L534.6,83.5L534,83.4L533,84.9L532.2,82.8ZM540.2,90.7L541.5,90.9L540.2,90.7ZM541.5,90.3L539.5,90L541.5,90.3ZM540.4,89.8L539.6,89.5L540.4,89.8ZM536.5,87.3L536.1,87L536.5,87.3ZM535.3,84.5L534.4,84.2L534.6,83.7L535.3,84.5ZM535.4,85.2L535,84.9L535.4,85.2ZM536.3,86.5L535.2,85.4L536.3,86.5ZM536.4,87.8L535.6,87L536.4,87.8ZM534.6,85.5L534.1,83.9L534.6,85.5ZM542.6,91.4L541.9,91.3L542.6,91.4ZM544.6,92.1L541.1,90.6L544.6,92.1Z","c":[538.8,82.0]},{"id":"HTI","n":"Haití","k":"North America","d":"M306.2,170.3L306.3,172.3L305,174.4L305.3,176.4L304.6,175.7L301.1,175.7L299.6,176.4L298.3,175.3L298.9,174.2L302.8,175L304,174.5L303.1,172.7L303.6,171.3L301.8,170.5L302.2,169.8L306.2,170.3ZM302.9,173.7L301.7,173.1L302.9,173.7ZM304,169.2L303.2,169.1L304,169.2Z","c":[304.8,172.0]},{"id":"HUN","n":"Hungría","k":"Europe","d":"M551.4,74.1L553.3,75.5L551.4,76.8L549.9,80.4L548.7,81L546.3,80.8L543.7,82.1L542.2,82L537.8,78.7L538.6,78.3L539,76.7L538.3,76.3L539.8,76.2L539.9,75.3L543.7,76L543.7,75.3L546.4,74.9L547.5,73.8L551.4,74.1Z","c":[545.6,78.1]},{"id":"IDN","n":"Indonesia","k":"Asia","d":"M770.7,237.9L772,239.7L771.7,241.2L769.6,238L770.7,237.9ZM775.4,250L773.9,247.8L774.6,246.8L775.4,250ZM822.3,275.5L822,276.5L820.1,276.3L821.8,274L822.6,274.5L822.3,275.5ZM819.1,273.8L819.8,274.8L818,276.4L816.5,273.7L819.1,273.8ZM794.5,249.6L795.3,252.6L796.6,253L796.1,254.8L794.3,253.9L793.8,251.5L792,251L792.9,249.2L793.6,249.8L794.1,249L794.5,249.6ZM841.7,260.4L840.9,262.6L841.5,263.3L839.9,264.5L840.7,260.6L841.4,259.8L841.7,260.4ZM840,263.1L839,263.2L839.4,261.2L840.3,260.6L840,263.1ZM800.6,229.5L799.7,228.5L800.3,227.6L800.6,229.5ZM800.4,254.6L799.9,255.4L799.4,254.9L798.7,255.4L798.9,253L800.4,253.4L800.4,254.6ZM876.1,245.8L877.5,246.1L878.6,247.7L877.5,247.8L876.1,245.8ZM876.3,249.3L880.2,250.1L878.3,250.4L876.3,249.3ZM863.4,243.4L864.7,243.9L864.6,244.7L863,243.7L863.6,244.9L861.8,244.1L863.4,243.4ZM856.7,235.7L856,234.8L857.1,233.6L856.7,235.7ZM855.9,249.6L854.3,249.8L853.8,249.3L854.5,248.3L855.9,249.6ZM850,252.5L849.7,250.7L850,252.5ZM850,250L848.2,250.2L850,250ZM847.1,249.7L848,250.4L845.5,250.9L845.5,249.6L847.1,249.7ZM863.1,273.2L862.5,273.2L862.7,272.1L864.3,269.9L863.1,273.2ZM850.7,272L849.7,273.1L847.8,273.2L848.4,272L850.7,272ZM844.4,273.8L845.8,274.5L843.9,274.9L844.4,273.8ZM863.9,248.3L862.9,247L863.6,246.7L863.9,248.3ZM767.5,223.8L770.4,223.9L772.7,228L776.8,231.4L779.1,235.2L780.2,236.1L780,235L780.6,234.9L781.8,237L783.3,238L784.4,240.2L786,240.9L786.1,241.8L784.9,242.5L787.1,241.4L788,242.3L788.3,243.2L787.3,244.1L787.3,245.5L788.1,246.7L789.9,247.2L790.3,250.2L791.1,251.2L790.6,253.1L791.5,252.2L792.7,252.3L794.4,255L793,265.1L792,264.1L791.2,264.8L790,264L789.8,265.4L782,255.2L780.1,251.8L778.6,246.4L776.9,243.2L775.4,242L773.8,236.4L771.3,234.5L770.9,232.7L769.1,230L767.6,229.1L764.6,225.2L764.1,222.4L767.5,223.8ZM839.2,275.5L834.3,276.7L831.2,276.4L831,275.8L831.3,274.8L833.4,274.1L835.5,275.4L837,274.9L838,275.6L839.6,273.6L840,274.5L839.2,275.5ZM831.2,278.4L833.2,280.8L832,281.8L828.3,279.1L829,278.4L831.2,278.4ZM826.8,274.4L828.7,274.3L828.9,276L827.1,276.4L827,275.7L824.5,277L822.5,277L822.8,275.2L823.8,274.6L825.9,275.9L826.7,275.4L825.5,273.8L826.5,273.7L826.8,274.4ZM846.9,239.6L845.6,241.6L843.8,242.2L841.7,241.5L834.9,241.4L833.9,242.3L833.5,245.4L835.1,248.5L836.5,248.4L837.7,246.5L838.8,246.8L842.1,245.5L842.9,246.3L842.7,247.1L841.4,246.7L839.5,249.2L837,250.4L839.5,254.2L839.3,256.9L840.8,258.6L840.8,259.8L838.7,260.3L838.4,261.4L837.2,261.2L837.4,258.7L835.5,256.5L836.1,253.6L835,253.3L833.9,254.4L833.8,264.3L831.8,264.6L830.9,263.2L831.8,259.9L831.6,256.6L830.1,256.4L829.8,253.5L831.4,250.6L832,246.7L832.5,245.9L832.9,246.6L832.6,243.7L834.1,239.7L835,240.2L836.3,238.4L841.2,240.2L844.2,240.2L847.1,237L847.8,237.7L846.9,239.6ZM797.5,265.8L800.1,266.8L800.9,268.7L805.7,269.3L807,267.4L807.8,268.3L811.5,269.2L812.6,272L815.5,271.9L816.4,272.5L816.5,276.1L813,274.3L808.2,274.4L802.3,272.1L799.3,272.4L794.5,270.9L794.8,269.7L791.5,268.5L792,268.7L793.9,265.5L795.9,266.1L796.6,265.4L797.5,265.8ZM804.4,235.8L804.5,237.3L806.9,240.1L810.6,239.6L812.4,237.5L813.7,237.5L815.6,238.7L816.4,238L818,237.9L818.7,234.9L819.8,233.9L819.6,232.5L820.5,232L821.3,227.1L826.2,227.7L826.8,229.5L824.8,229.8L827.8,234.7L827.1,235.8L830.5,239.7L829.3,240.3L827.5,239.2L826.5,242.5L826.6,246.2L824.7,247.9L824.3,247.3L824.3,248.3L822.9,250L823.6,252.4L821.8,256.8L818.2,258.9L817.4,255.5L815.6,256.3L815.4,255.3L814.6,255.5L813.8,254.3L813,255.8L810.4,256.6L810.1,254.2L807.9,254.8L807.9,254.2L806.1,254.4L805.5,248.1L803.5,246.4L803.5,243.2L802.6,241.4L802.9,237.8L804.4,235.8ZM854.8,240.2L856.1,238.1L857.5,237.6L857.5,239.2L856.3,240.6L858.1,242.5L855.5,241.6L855.2,242.2L856.7,246.7L854.7,244.3L853.9,239.1L854.4,236.5L855.5,235.1L855.5,238.4L854.8,240.2ZM860.2,254.1L862.4,255.1L863,257.8L860.4,255.8L859.3,256.3L857.7,255.5L856.7,256.3L855.7,255.2L855,256.4L855.9,254.1L860.2,254.1ZM852.2,254.9L853.1,256.9L851.5,257.7L850.2,256.7L849.8,255.2L852.2,254.9ZM845,276.7L845.6,277.1L844.8,279.4L843,281.2L840.8,281.8L841.3,279.2L845,276.7ZM873.4,264.7L873.1,266.9L872.4,267L871.7,266L871.9,264.7L873,263.6L873.4,264.7ZM872.6,267.4L871.5,269.2L871.5,266.5L872.6,267.4ZM882.9,274.3L880.4,274.7L882,271.6L883.9,271L884.4,272.1L882.9,274.3ZM891.4,253.1L889.2,277.4L887,274L887.4,273L885.3,273.9L885,273.2L883.9,274.1L884.7,271.7L883.9,270.4L885.2,270.2L883.7,269.3L884.4,269L883,265.1L883.4,264.6L882.7,264.7L882.7,263.8L880.7,261.8L875,260L873.7,258.6L874.3,258.1L871.8,257.6L871,256.4L871.5,254.8L870.2,257.9L868.8,258.5L868.5,255.7L866.4,253.8L868.5,253.8L869.8,252.5L871.2,253.2L871.9,251.2L867.4,251.7L866.4,249.2L863.8,248.5L864.6,246.6L867.8,244.7L872.1,246.1L872.9,248.5L872.6,252L873.3,253.9L873.8,252.8L874.4,255.4L875.4,256L877.1,254.6L878.7,251.9L880.6,251.2L880.8,250.2L882.7,248.9L888.2,252.1L891.4,253.1ZM883.9,274.7L883,274.4L883.7,273.9L883.9,274.7ZM782.4,235.6L782.5,236.7L781.9,236.9L781.6,235.8L782.4,235.6ZM784.5,239.6L784,238.1L784.5,239.6ZM784.7,237.9L783.3,237.3L784.7,237.9ZM786.2,240.6L784.7,240.1L784.8,239.1L786.2,240.6ZM786.6,240.1L785.3,239L786.6,240.1ZM786.9,241.3L786.6,240.7L786.9,241.3ZM787.4,240.9L787.2,240.1L787.4,240.9ZM788.9,238.9L789.1,239.6L788.9,238.9ZM790.5,238.8L790.5,240.2L789.5,239.3L790.5,238.8ZM791.1,244L791.4,244.6L790.2,244.1L790.4,243.3L791.1,244ZM790.2,244.6L789.9,245.8L789.6,245.1L790.2,244.6ZM788.2,244.7L787.4,244.7L787.6,244.2L788.2,244.7ZM804.7,247.8L804,248.1L804.1,247L804.7,247.8ZM815.1,269.9L813.1,270.3L812,269.8L812.4,269.1L815.5,269L815.1,269.9ZM874.9,247.5L874.7,246.9L874.9,247.5ZM853.5,245.2L853.3,244.3L853.5,245.2ZM854.4,244.5L854.9,246.7L853.6,245.2L854.4,244.5ZM868.3,265.4L869,263.2L868.3,265.4ZM868,265.2L867.6,264.3L868,265.2ZM856,257.1L855,257.4L856,256.5L856,257.1ZM851.9,228.3L851.6,226.3L851.9,228.3ZM848.8,230.5L848.2,229.4L848.8,230.5ZM861.7,274.4L862.6,273.7L861.7,274.4ZM859,273.1L858.6,273.4L858.4,272.5L859,273.1ZM853.4,273.6L854.2,273.9L853.4,273.6ZM862,249.7L861.7,251L860.3,250.3L862,249.7ZM783.7,263.8L783.2,263.1L783.7,263.8ZM778.8,255.3L778.2,253.8L778.8,255.3ZM778.2,253.6L777.7,253.9L777.7,252.7L778.2,253.6ZM777.2,252.1L776.5,250.9L777.2,252.1ZM773.5,245.3L773.3,243.3L773.5,245.3ZM767.8,234.5L766,233.4L766,232.4L767.8,234.5ZM838.3,263.7L837.7,263L838,262.3L838.3,263.7ZM842.2,247.7L842.3,248.5L842.8,248L843,248.8L842.1,249.4L842,248.2L841.3,249.3L841.4,247.8L842.2,247.7ZM838.5,244.9L837.9,245.3L838.5,244.9ZM833.8,266.9L833.9,264.9L833.8,266.9ZM819.4,269.4L819,269L819.8,269.1L819.4,269.4ZM822.7,257.8L822.1,258.5L822,257.2L822.7,255.5L822.7,257.8ZM838.6,284L838.4,283.5L840,282.4L840,283.1L838.6,284ZM843.5,274.5L843,275.2L842.5,274.9L843.4,274L843.5,274.5ZM842.5,274.3L841.4,275.3L840.5,275.2L841,274.3L842.5,274.3ZM840.8,274.6L840,274.7L840.6,274.1L840.8,274.6ZM789.5,240.2L789.2,239.8L789.5,240.2ZM790.8,243.1L790.3,242.5L790.8,243.1ZM793.6,232.6L793.4,231.9L793.6,232.6ZM802.6,249.4L802.2,249.2L802.6,249.4ZM796.7,254.6L796.3,254.3L796.7,254.6ZM770.3,235.6L769.7,235.1L770.3,235.6ZM764.2,221.6L763.8,221.3L764.2,221.6ZM843.3,249.7L843.1,249L843.3,249.7ZM841.9,258.7L841.4,259.2L841.2,258.4L841.9,258.7ZM830,276L830.1,274.8L830,276ZM826.4,227.8L827.2,228.2L826.4,227.8ZM826.6,231.1L826.2,230.5L826.6,231.1ZM834.3,270L833.9,269.6L834.3,270ZM824.9,274.6L825.3,273.8L824.9,274.6ZM823.1,256.3L823,257L823.1,256.3ZM870.5,259.2L869.9,258.7L870.5,259.2ZM863.6,246.3L862.2,246.8L863.6,246.3ZM862.8,245.3L862.4,245.2L862.8,245.3ZM859.9,244L859.2,243.2L859.9,244ZM854,243.4L854,242.8L854,243.4ZM853.6,246.3L853.4,245.7L853.6,246.3ZM856.8,256.8L856.3,257L856.8,256.8ZM851.6,228.9L851.4,228.2L851.6,228.9ZM848.2,233.4L848.1,232.9L848.2,233.4ZM865.2,270.3L864.6,269.9L865.2,270.3ZM840.2,281.8L840.4,281.2L840.2,281.8ZM835.8,282.9L835.3,282.7L836.2,282.3L835.8,282.9ZM873.4,267.4L873.6,267L873.4,267.4ZM872.9,268.6L873.1,268.1L872.9,268.6ZM855.3,254.3L854.9,254.6L855.3,254.3ZM839.8,275.3L840.3,274.9L839.8,275.3Z","c":[783.0,246.9]},{"id":"IMN","n":"Isla de Man","k":"Europe","d":"M490.2,57.5L489.4,57.9L490.2,56.9L490.2,57.5Z","c":[490.0,57.5]},{"id":"IND","n":"India","k":"Asia","d":"M681.6,155.4L683,155L682.9,153.8L685.7,154.3L688.9,153.5L686.9,149L685.3,148.1L685,146L683.1,145.2L682.9,143.9L684.5,140.7L685.8,141.8L688.4,140.9L689,138.2L690.2,137.2L690.7,134L691.7,133.5L691.6,132.3L693,130.2L692.1,127.5L693.7,126.2L689.4,122.9L688.8,121.1L689.3,120.3L688.2,119.9L687.8,117.9L688.6,117.5L692.4,118.4L694.4,117.6L696.7,115.1L697.3,115.1L698.9,118.1L700.9,119.1L700.6,120.1L703.4,125.2L702.8,125.7L702,124.9L701.3,125.1L703.3,129.2L704.2,129L710.2,133L709.2,134.7L709.1,137.9L717.3,142.5L718.9,143L720.9,142.6L724.6,145.2L732.2,146.5L731,141L732.2,140.5L733,141.2L733.4,143.7L734.8,144.9L741.5,145L742.4,144.7L742.1,143.3L740.4,141.6L742.7,141.2L743.8,138.6L745,138.2L746.6,136.2L748.9,137.2L750.1,135.7L751.2,136.4L751,137.6L751.6,137.1L752.3,138.1L751.9,139.3L754.1,139.5L755.2,140.8L754.4,142.2L755.5,143.9L754.3,143.1L752.9,143.4L750.8,145.7L751.3,147.7L750.6,150.2L751.2,151.2L750.7,155.4L748.4,154.7L749.3,158L749.1,162.1L748.4,161.6L748.2,162.2L745.9,156.1L745,156L744.8,158.6L743.1,156.4L743.2,154.6L744.4,154.2L744.8,151.8L745.3,151.6L744,150.8L738,150.3L736.8,147.1L736.2,147.8L734.9,146.4L734.5,146.9L733,145.8L732.9,148.2L735.7,150.4L734.5,150.7L733.8,152.7L736,153.9L736.1,156.1L737.4,157.8L739,163.3L738.4,163L738.2,163.6L737.5,161.6L737.7,163.3L736.5,163.4L736.3,161.6L735.5,160.7L736.2,161.6L735.9,162.7L733.4,164.8L734.1,166.8L733.8,168.2L732.6,169.7L730.1,170.2L730,170.8L730.7,170.7L728,175.5L723.9,179.9L724,181.8L721.4,182.6L720.9,184.8L719.9,184.3L719,184.9L718.7,187.3L720.1,193.1L719.4,192.7L720.3,193.6L719.3,201.2L720.1,204.8L718.6,205.1L717.8,207.6L719.2,209L716.5,209.4L715.7,212L714.3,213.2L711.4,210.1L708.4,201L705.8,196.5L703.5,189.4L699.7,182.2L697.3,174.2L697.5,172.9L696.9,172.6L696.8,171.8L697.3,171.9L696.1,169.9L696.1,166.3L695,164L696.1,163L694.7,163.2L694.4,161.5L695,161.2L693.3,161.1L693.2,162.7L694,163.8L693.6,165.1L690.3,166.6L684.7,161L684.8,160.5L685.5,161.1L687.8,160L688.3,158.2L686.3,159.4L685.1,159L682.4,156.5L683.2,155.5L681.9,156.4L681.6,155.4ZM759.9,217.8L759.2,217.1L759.6,216.3L759.9,217.8ZM758.4,213.9L758.1,213.4L758.4,213.9ZM758.6,213.3L758.4,212.6L758.6,213.3ZM754.9,204L754.8,202.7L754.9,204ZM755.1,200.9L754.9,200.4L755.1,200.9ZM755.1,200.3L754.4,199.1L755.1,192.9L755.1,200.3ZM755.7,198.5L755.9,199L755.7,198.5Z","c":[712.2,159.6]},{"id":"IOT","n":"Territorio Británico del Océano Índico","k":"Seven seas (open ocean)","d":"M700.6,270.9L700.5,270.3L700.6,270.9Z","c":[697.6,266.5]},{"id":"IRL","n":"Irlanda","k":"Europe","d":"M478,58.3L477.3,58.1L478,58.3ZM484.2,55.1L482,56.8L483.2,57.7L484.5,56.9L485.3,57.9L486.3,57.9L486.5,61L485.8,63L479,65.1L477.1,64.8L478.3,64L476.7,64.2L477.7,63.3L476.7,63.1L480.3,61.7L477.8,62L480.1,60.3L477.5,59.7L478.8,58.6L478,58.4L477.8,57.3L481.1,57.4L482.1,56.3L480.7,56.2L481.9,54.9L483.2,54.6L483.2,55.4L484,54.3L484.8,54.7L484.2,55.1Z","c":[482.6,60.6]},{"id":"IRN","n":"Irán","k":"Asia","d":"M647.9,144.6L645.8,145.7L646.8,144.5L647.9,144.6ZM634.9,108.9L636.7,108.5L638,106.6L642.3,106.1L645.5,107.9L648.2,108.4L651.6,111.3L653.7,111.5L654.9,115L654.3,118.4L654.9,119L654,119.8L654.5,121.3L655.6,121.8L655.1,123.3L656.9,128.7L659.2,129L659.9,130.7L658.2,134.3L661.8,138.9L664.3,139.9L665,143.4L666.5,143.9L666.5,145.5L664.6,145.8L663.3,147L662.8,151L660.2,149.8L656.4,149.9L651.6,148.6L649.2,143.8L647.6,143.8L644.1,146L641.5,145.3L637.8,142.1L635.3,141.3L630,133.1L628.7,133.7L627,132.1L626.9,133.6L625.8,133.7L624.5,132.2L624.2,130.4L623.3,130.4L623.2,127.6L621.7,125.5L618.1,123.7L617.6,122.1L615.7,120.2L615.6,118.2L616.9,116.3L616.2,114.7L616.8,114.2L614.3,113.3L611.3,107.7L610.3,107.2L610.6,105.7L608.8,102.3L609.7,102.1L609.9,101L612.7,103.5L614.5,103.9L618.4,101.3L619.4,102.2L619,102.7L619.6,103.4L619,104L621.5,105.3L622.6,107.9L625.4,108.7L628.3,110.9L631.1,111.3L634.8,110.3L635.4,110.7L634.9,108.9Z","c":[641.3,126.4]},{"id":"IRQ","n":"Irak","k":"Asia","d":"M606.1,109.7L607,108.8L610.4,109.1L611,110.1L612,109.5L614.3,113.3L616.8,114.2L616.2,114.7L616.9,116.3L615.6,118.2L615.7,120.2L617.6,122.1L618.1,123.7L621.7,125.5L623.2,127.6L623.3,130.4L624.2,130.4L624.5,132.2L626.2,133.9L622.7,133.7L621.4,137L616.6,136.6L608.8,130.1L603.9,127.1L600.7,126.5L599.1,122.2L604.2,118.7L604.5,114.6L603.9,112.1L606.1,109.7Z","c":[610.7,123.2]},{"id":"ISL","n":"Islandia","k":"Europe","d":"M469.5,27.9L471.4,27.6L470.3,28.2L471.6,28.8L471.4,29.3L473.1,29.4L473,30.5L470.1,32.1L462.3,34.1L457.6,32.9L454.4,33.2L454.4,32.6L457.1,31.9L455.8,32.1L456.9,31.4L452.2,30.9L456.5,30.4L455.3,30.1L456.8,29.6L451.6,29.4L454.1,28.9L453,28.7L454,28L455.8,28.6L455,27.9L455.9,27.8L454.7,27.6L455.2,27.4L457.9,28.3L457.3,29L458.1,30L460.3,28.2L461.6,28.9L463,28L464.2,28.9L464.1,28L465.5,28.4L468.2,27.3L469.5,27.9Z","c":[462.8,31.0]},{"id":"ISR","n":"Israel","k":"Asia","d":"M591.6,122.1L591.9,123.7L591.3,125.6L590.3,125.1L589.9,126.4L590.7,127.8L590.1,129.1L591.5,128.7L590.9,135.6L588.5,129.6L589.9,123.2L591.6,122.1Z","c":[590.2,130.7]},{"id":"ITA","n":"Italia","k":"Europe","d":"M516.6,81.6L518.4,81.6L519.8,80L521.4,81.8L521.9,79.9L523.8,80.7L523.7,79.5L524.6,79.7L524.5,78.7L525.8,79L528.5,78.1L529.1,79.2L532.3,79.8L531.6,80.6L532.9,82.5L531.3,82.1L529.1,83.1L529.8,84.5L529.2,85.3L529.7,86.8L532.6,88.9L535.3,93.1L536.9,94L539.3,94.2L538.8,95.4L544,98.1L545.4,99.5L545.2,100.8L543.9,99.3L541.6,98.8L540.7,101.1L542.3,102.3L542.5,103.5L541.2,104.2L540,107L539,106.7L540.2,103.7L538.6,100.3L536.8,99.5L536.2,98.1L535.2,98.3L535.4,97.9L534.4,97.6L533.5,96.3L532,96.2L528.2,92.9L526.9,92.5L525.4,90.8L524.1,87.5L521,86.2L518,88.3L518.3,87L516.5,86.5L516.7,85L515.8,84.2L517,83.3L516.1,82.2L516.6,81.6ZM525.1,91.1L524.5,91.5L525.1,91.1ZM538.8,106L537.7,108.6L538.3,109.9L537.9,111.1L531,107.4L531.7,106.2L534.4,106.8L538.8,106ZM523.6,97.4L524.1,98.6L523.7,103L522.4,102.7L522.2,103.6L521.4,103.7L520.1,97.3L521,97.5L522.5,96.2L523.6,97.4Z","c":[526.4,85.3]},{"id":"JAM","n":"Jamaica","k":"North America","d":"M290.7,174.9L293,176L293.2,176.9L291.5,176.7L290.4,177.6L289,177L287.7,175.3L290.7,174.9Z","c":[290.3,176.1]},{"id":"JEY","n":"Jersey","k":"Europe","d":"M495.3,71.7L494.8,71.8L495.3,71.7Z","c":[495.2,71.7]},{"id":"JOR","n":"Jordania","k":"Asia","d":"M591.8,124.4L594.6,125.8L599.1,122.2L600.3,125.9L601,126.1L600.3,126.9L595.4,128.7L598.5,132.1L597.4,133.8L595.6,134.3L593.9,136.6L591.1,136.1L591.3,124.7L591.8,124.4Z","c":[594.2,131.0]},{"id":"JPN","n":"Japón","k":"Asia","d":"M835.8,112.7L835.2,112.4L835.8,112.7ZM845.1,107.4L844.5,105.7L845.1,107.4ZM843.3,119.1L842.6,119.1L842.9,118.3L843.3,119.1ZM839,132.9L838.3,132.2L839,132.9ZM839.7,132.4L839.2,131L839.7,132.4ZM834.4,126.1L833.8,125.1L834.4,126.1ZM829.2,119.7L828.7,119L829.2,119.7ZM829.1,118.9L828.7,117.8L829.1,118.9ZM829.9,124.2L830.7,124.7L829.9,124.2ZM835,83.4L834.5,83L835,83.4ZM836.1,84.1L835.5,83.7L836.1,84.1ZM838.8,93.6L838.5,93.1L838.8,93.6ZM841.5,118.5L841,118.4L841.5,118.5ZM830.9,124.1L830.5,123.1L830.9,124.1ZM831.3,122.8L831.2,122.3L831.3,122.8ZM831.2,121L830.8,120.6L831.2,121ZM837.1,120.3L837.6,120.5L837.1,120.3ZM874.8,145.6L874.4,145.3L874.8,145.6ZM844.6,87.2L847.1,87.8L847.7,86.5L848.8,88.6L850.2,89.7L851.1,89.5L849.9,90.7L847.9,91L848.1,93.8L843.4,92L841.9,92.8L840.2,92.1L840.4,92.9L843.5,94.5L842.3,94.4L841.7,95.6L838.6,92L839.1,90.8L838.2,89.7L840.7,89.8L838.7,86L836.3,83.2L836.7,82.9L844.6,87.2ZM834.9,121.5L836.3,121.5L836.4,122.6L837.4,122.6L838.3,123.9L839,129L838.3,128.9L838.6,129.5L838,130.3L837.1,127.9L837.5,129.7L835.9,129L834.6,124.1L833.3,122.9L834.3,124.5L833.5,124.3L833.1,125L832,123.3L833.2,124L831.5,122.7L833.2,120.4L834.9,121.5ZM841.9,119.2L843.6,120.7L843.2,122.7L841.4,121.8L840.7,122.3L840.7,124.3L840.1,124.3L838.4,122L837.6,122.4L838.5,121.2L838.6,119.8L839.5,120.3L840.3,120.1L840,119.3L840.7,118.9L841.9,119.2ZM844.7,95.8L850.8,102.1L851.7,105.4L851,106.3L853.2,109.7L853.9,112.6L855.7,114.3L855,115L855.4,116.1L854.6,117L854,114.8L853.2,114.5L853.7,116.2L852.4,115.8L852.6,118L851.4,116.3L851,118.1L848.2,118.1L848.4,117.5L847.4,117.6L846.7,116.6L846.7,117.8L848.1,119L847.1,119.5L846.7,121.9L844.3,120.1L843.9,118L841.9,117.5L838.7,119.1L836.6,119L837,120.7L835.6,119.9L833.6,120.2L833.1,118.8L834,118.7L836,115L841.2,114.2L842,115L843.3,114.7L842.8,113L843.2,110.9L842.3,108.8L843.2,108.3L842.9,109.7L844.5,110.9L846.3,109.4L847.1,106.4L846.6,103.9L845.6,101.5L844.2,100.5L842.9,96.4L845.5,97.4L845.1,96.4L843.9,96.2L843.7,95.4L844.7,95.8ZM830.3,153.1L830.2,153.7L830.3,153.1ZM829.5,153.9L829,153.4L829.5,153.9ZM833.1,152.3L832.5,151.8L833.1,152.3ZM838.1,145.5L837.2,147.5L837.1,145.4L837.7,144.7L838.1,145.5ZM838.5,141.8L838,141.1L838.5,141.8ZM839,140.1L838.2,139.9L839.2,139L839,140.1ZM838.8,140.4L838.4,140.1L838.8,140.4Z","c":[848.7,112.9]},{"id":"KAS","n":"Glaciar de Siachen","k":"Asia","d":"M695.2,116.4L693.9,114.5L696.7,115.1L695.2,116.4Z","c":[695.1,115.6]},{"id":"KAZ","n":"Kazajistán","k":"Asia","d":"M619.6,84.9L619.1,84.2L619.6,84.9ZM625,83.2L624.8,82.8L625,83.2ZM672.2,93L668.7,95.7L667.8,98.3L666,96.4L663,96.5L661.6,93.9L660.4,93.8L659.6,90.7L659,91.1L655.9,88.4L649.2,89.1L645.9,86.3L638.8,82.7L633.3,84.5L636.7,96L635.4,96.1L631.2,92.8L628.8,93.4L627.8,94.5L627.2,91.4L623.7,90.1L621.7,86.9L620.1,86.1L620.3,85.6L623.1,85.9L621.5,84.7L622.1,83.3L626.4,83.4L625.1,82.7L624.9,79.1L624.2,78.5L622.5,78.8L620,78L616.1,80.3L614.3,79.6L614.1,79.1L615,79L612.4,76.2L610.3,76.1L608.3,74.1L608.5,71.9L607.7,70.3L608.2,68.6L608.7,68.2L610.9,69.8L611.8,69.6L610.9,67.6L614.7,64.4L616.2,65.2L618,64.5L620.7,65.1L624.5,67.9L624.2,66.5L627,67.7L628.4,66.5L630.7,66.8L631.3,66.3L635.8,68L636.7,66.9L638.8,67.4L639.7,66.9L639.5,65.6L635.4,63.8L637.1,62.7L636.2,61.7L636.4,60.9L638.7,60.8L636.4,60L636.9,59.4L635.5,59.1L635.6,58L643.7,57.1L644.2,56.3L649.6,55.4L649.5,54.9L650.9,54.3L654.8,54.5L657.1,57.5L659.4,57.2L660.5,58.2L660.6,57.7L663.1,57.9L662.8,58.9L663.4,59.6L665.4,59.5L666.9,57.8L669.5,56.8L669.4,58L673.5,60.1L682.1,67.2L683,65.7L685.5,67.3L687.9,67.3L689.4,66.5L695.9,70.5L698.3,70.9L699,70.1L701.6,72.1L700.4,72.2L700.7,73.7L699,74.2L700.4,78.1L699.2,78.8L694.5,77.8L695.1,82.6L696.3,84L694,83.4L690.3,84.8L692,85.3L692.5,87.2L694.8,90.2L694,90.5L694.6,91.1L694,91.5L694.7,93.2L691.3,91.4L685.9,90.8L682.2,91.2L678.9,89.9L677.6,90.7L678.1,92.5L673.5,91.2L672.3,91.5L672.2,93Z","c":[658.6,72.2]},{"id":"KEN","n":"Kenia","k":"Africa","d":"M613.8,251.4L614.2,251L613.8,251.4ZM594.2,247.1L594.3,242.7L597.1,236.7L595.6,229.7L594.3,227.6L597.8,222.8L599.1,223.4L599.9,226.6L602.4,226.8L605.7,229.7L609.6,230.4L610.6,228.9L613.1,227.4L614.1,228.5L616.2,228.5L613.7,232.8L613.8,246.6L615.3,249.7L611.7,253.4L609.2,260.6L608.7,260.8L604.9,257.1L604.5,254.7L594.2,247.1Z","c":[605.3,241.3]},{"id":"KGZ","n":"Kirguistán","k":"Asia","d":"M674.4,99.5L676.3,99.8L679.1,97.6L676.6,96.9L674.7,95.3L674.5,96.6L671.1,95.3L672.9,93.3L671.9,92.8L672.7,91.4L678.1,92.5L677.6,90.7L678.9,89.9L682.2,91.2L685.9,90.8L691.3,91.4L695,93.6L691.9,95.2L691,96.8L688.1,97L687.5,99.1L686,99.3L685.3,98.2L683.7,98.7L683.9,99.2L682.1,100.1L682.1,102L678.7,102.8L676.4,101.5L675,102.2L674,101.6L671.1,101.8L671.1,99.9L672,99.6L673.7,100.4L674.4,99.5Z","c":[681.5,94.9]},{"id":"KHM","n":"Camboya","k":"Asia","d":"M794,188.6L793.8,190.8L795,193.3L795.4,197L792.5,198.8L792.6,199.8L791.1,200L792.4,203.1L791,202.3L789.3,202.6L788.9,204L787.8,204.5L786.2,203.6L785.6,204.1L785.2,201.9L784.1,202.6L780.5,192.9L782,190.3L783.3,189.7L786.7,189.7L790.5,191.5L790,190L790.6,189.5L791.3,189.1L792.6,190L794,188.6Z","c":[786.9,196.2]},{"id":"KIR","n":"Kiribati","k":"Oceania","d":"M980.6,239.6L980.5,240.2L980.6,239.6ZM984.7,246.3L984.4,245.6L984.7,246.3ZM63,236.4L62.4,236.2L62.6,235.8L63,236.4ZM57.9,228.7L58,229.1L57.9,228.7Z","c":[62.9,236.5]},{"id":"KNA","n":"San Cristóbal y Nieves","k":"North America","d":"M329.8,179.3L329.3,178.8L329.8,179.3Z","c":[329.5,179.0]},{"id":"KOR","n":"Corea del Sur","k":"Asia","d":"M816,107.5L816.2,105.8L818.5,105.8L818.7,104.7L824.3,109.9L826.5,113.2L827.2,116.1L825.6,116.4L825.8,117.2L823.8,116.9L824.2,117.7L823.2,117.3L823.6,118.6L822.9,117.6L821.9,119.1L819.8,116.2L819.7,113.8L817.6,111.1L816.7,110.8L817,110L818.4,110.3L816,107.5ZM826.7,117.4L825.9,117.2L826.1,116.7L826.7,117.4ZM824.9,117.4L824.2,117.2L824.9,117.4ZM821,118.9L820.7,118.2L821,118.9ZM815.8,107.6L815.4,107.4L815.8,107.6ZM817.8,111.8L817.3,111.4L817.8,111.8ZM820.3,117.6L819.7,117L820.3,117.6ZM823.2,122.7L822.8,121.9L824.4,122L823.2,122.7Z","c":[822.3,112.1]},{"id":"KOS","n":"Kosovo","k":"Europe","d":"M549.2,91.2L550.1,89.9L552.6,91.7L552.3,93.1L550.1,94.3L548.6,92.1L549.2,91.2Z","c":[550.5,92.0]},{"id":"KWT","n":"Kuwait","k":"Asia","d":"M625.6,135.1L625.2,133.9L625.6,135.1ZM626.7,138.9L624.7,138.9L623.8,137.3L621.4,137L622.7,133.7L624.7,133.9L625.3,135.3L624.3,135.9L625.2,136.1L626.7,138.9Z","c":[623.3,135.8]},{"id":"LAO","n":"Laos","k":"Asia","d":"M773.4,160.7L775.5,163.3L775.8,162.8L776.3,163.2L777.4,166.1L779,166.8L780,165.9L781.6,167L781.2,167.7L783,169.2L782.4,170.7L780.9,170.5L780.8,171.8L784.7,174.2L790.4,182.1L792.8,183.7L792.3,184.6L794,186.6L794,188.6L792.6,190L791.3,189.1L790.6,189.5L790,190L790.5,191.5L787.9,190.3L788.5,189.1L788.2,185.1L785.4,182.2L784.8,179.1L781.7,175.4L779.9,175.1L778.6,177.2L776.8,175.8L774.8,178.4L774,178.1L774,173L773.4,170.9L771.2,170.6L771.1,168.8L770.3,167.9L769.8,168.4L769.8,167.2L771.5,163.6L772.1,165L773.6,164.9L771.9,161.2L772.3,160.3L773.4,160.7Z","c":[777.0,171.4]},{"id":"LBN","n":"Líbano","k":"Asia","d":"M591.4,118L592.4,117.9L593.1,119.4L590.8,123.1L589.9,123.2L591.4,118Z","c":[591.6,119.7]},{"id":"LBR","n":"Liberia","k":"Africa","d":"M468.1,217.5L470.6,214.4L471.6,211.7L473.3,211.7L473.8,215.6L475.4,216.2L476.3,214.7L477,216.9L476.2,219L479.3,221.5L479.1,227.1L474.7,224.4L468.1,217.5Z","c":[473.8,219.2]},{"id":"LBY","n":"Libia","k":"Africa","d":"M524.7,133L526.4,131.1L526.5,128L529.6,125.5L529.4,122.9L531.5,124L534,123.8L539,125.6L540.5,128.9L546.1,130.6L549.6,132.9L551.1,132.1L552,130.5L551.5,126.6L554,124.3L556.8,123.8L559.3,124.8L559.9,126.2L564.2,127.1L564.8,128.1L564.2,129.2L564.7,131.5L564.1,133.1L565.1,136.7L567.4,169.3L564.7,169.3L564.8,171.1L542.6,156.9L538,159.9L536,157.9L531.9,156.6L530.6,153.8L527.4,153L524.9,147.3L526.1,144.8L525.6,136.9L524.2,133.4L524.7,133Z","c":[547.5,145.6]},{"id":"LCA","n":"Santa Lucía","k":"North America","d":"M333.2,191.9L332.7,191.7L333.2,190.9L333.2,191.9Z","c":[333.0,191.6]},{"id":"LIE","n":"Liechtenstein","k":"Europe","d":"M522.5,78.2L522.3,77.5L522.5,78.2Z","c":[522.4,78.0]},{"id":"LKA","n":"Sri Lanka","k":"Asia","d":"M720.6,207.4L720.3,207L720.6,207.4ZM720.6,206.7L722.8,208.4L726.6,216.1L726.1,219.3L723.7,221L721.9,220.3L721.1,217.8L720.3,212.8L721,207.6L722,208L720.6,206.7Z","c":[723.2,215.0]},{"id":"LSO","n":"Lesoto","k":"Africa","d":"M574.6,353.2L573.7,353.4L572.7,355.1L571.9,355L570.4,351.7L572.4,349.2L574.8,348L576.6,350.3L575.6,352.6L574.6,353.2Z","c":[573.6,351.1]},{"id":"LTU","n":"Lituania","k":"Europe","d":"M545.9,54.6L546.1,53.7L545.9,54.6ZM550.3,57.1L549.5,55.2L546.5,54.6L545.7,52.4L547,51.8L553.8,51.5L558,53.5L557.9,54.4L558.6,54.6L556.8,55.5L556.8,57.7L556.2,57.3L554.9,58.1L552.2,58.3L550.3,57.1Z","c":[552.8,55.0]},{"id":"LUX","n":"Luxemburgo","k":"Europe","d":"M514,69.1L514.9,70L514.6,71L513.3,70.8L513.2,69.6L514,69.1Z","c":[514.0,70.2]},{"id":"LVA","n":"Letonia","k":"Europe","d":"M558,53.5L553.8,51.5L547.8,51.5L545.7,52.4L545.5,50.4L546.6,48.5L548.3,48.1L550.1,49.7L551.6,50L552.4,49.3L552,47.7L554.1,47.3L559.8,49.2L559.6,50.4L561.1,52.2L560.1,53.2L558,53.5Z","c":[554.8,49.8]},{"id":"MAR","n":"Marruecos","k":"Africa","d":"M494.4,116.4L495.4,117.6L495.7,122.4L497.3,125.3L496.8,126.6L492.6,126.7L492.2,127.5L490.3,128L490.5,130.5L487.1,132.2L485.8,134L483.2,134.4L482.7,135.3L481.4,135.2L477.4,138.3L476.9,143.9L474.1,144.8L471.7,144.2L470,144.7L469,147.5L468.1,147.9L467,152L463,156L461.9,161L460.4,163.9L454.3,164.2L457.6,155.5L460.4,152.4L461.9,146.9L464.2,145.2L466,141.1L469.8,139.7L473.4,136L474.9,133.4L474.7,128.9L476.3,125L478.2,122.7L482.4,120.2L485,114.1L486.7,113.7L486.7,114.7L488.3,116.1L491.4,116L492.5,115.4L492.8,116.3L494.4,116.4Z","c":[481.5,128.1]},{"id":"MDA","n":"Moldavia","k":"Europe","d":"M561.8,74.5L563.9,73.9L567.8,75.4L568.1,76.8L571,80.1L568.2,80L568.4,81.2L566.9,83L565.9,78.4L561.8,74.5Z","c":[566.6,77.0]},{"id":"MDG","n":"Madagascar","k":"Africa","d":"M636.1,289.7L637.2,293.9L637.5,301.5L636.8,302.7L636.2,300.8L635.5,301.1L635.7,304.6L634.4,307.4L633.8,311.4L625.2,334.6L623.9,335.9L619.7,337.4L616.8,335.3L615.8,326L616.9,322.3L619.8,317.1L619.5,307.9L621.2,303.6L625.9,301.9L626.5,302.5L626.8,301L628.2,300L628.6,300.7L629.5,298.3L629.7,299.2L631.2,297.9L630.7,296.8L631.2,294.5L631.7,294L632.2,294.4L633.8,292.8L634,289.7L635.2,288.4L636.1,289.7ZM632.5,293.1L632.5,292.5L632.5,293.1ZM635.8,306.1L636.1,305.4L635.8,306.1Z","c":[626.5,312.4]},{"id":"MEX","n":"México","k":"North America","d":"M199.3,125.1L205.7,124.5L205.2,125.2L213.3,129.2L220.6,129.2L221.2,127.7L225.7,127.7L228.1,131.8L228.2,135.3L230.5,137.3L233.1,134.7L236.2,134.6L238.7,142.4L238.6,146.2L242.6,148.3L243.3,148L240.3,153.5L238.2,160.3L238.8,163.7L238.3,164.7L238,162L238.4,166.7L240.4,173.6L242.3,174L243.9,176L249.7,174.1L251,174L251,174.6L252,174.9L252.8,174.3L252.6,173.3L254.8,171.7L257,165.7L262.5,163.6L265.7,164.1L265.4,163.7L266.2,163.4L266.8,165.1L263.2,170.6L263.9,170.8L261.9,175.6L261.6,173.5L258,177.2L253.1,177.2L252.7,179.3L251.6,179.3L253.7,182.4L253.5,183.6L249.9,183.6L248.2,186.5L247.7,189.2L242.9,182.8L243.7,183.8L241.5,182.4L241.1,182.9L241.7,183.1L236.7,185.2L233.5,184L231.1,181.9L225.9,179.5L223.5,176.7L219.6,175.4L218.8,173.6L216.4,171.8L215.4,169.4L215.3,167.9L216.6,167.2L216.1,166.4L217.5,163.9L216.8,162.1L217,159.8L213.6,153.2L214.3,153.2L213.2,152.7L212.9,151.1L213.5,151.1L212,149.5L211.3,149.7L212,148.8L211,149.3L210.6,148.8L211.9,146.9L211.8,145.9L209.8,143.5L210.1,141.3L208.7,140.9L207.3,137.2L207.1,131.6L207.8,129.6L204,127.3L202.4,133.3L204.7,139.3L204.3,141.4L205.2,145.4L205.6,144.7L206,145.3L205.7,153.7L206.3,154.6L206.7,153.7L207.3,154.3L208.1,156.8L207.8,157.7L206,158.9L205.8,156.3L202.5,151.9L203.3,147.1L202,145.8L202.1,144.5L200.7,145.3L198.3,141.7L200.2,141.2L200.6,141.9L200.4,141L201.6,139.3L200.5,136.1L199.1,134.7L199.3,125.1ZM265.7,168.2L266.4,167.2L265.7,168.2ZM199.7,173.9L199.6,173.4L199.7,173.9ZM204.7,137.1L204.3,135.3L204.7,137.1ZM198.2,140.5L198.4,139.5L198.2,140.5ZM207.2,137.3L206.7,138.1L206.2,137.8L206.8,136.6L207.2,137.3ZM191.3,137.5L191.3,136.6L191.3,137.5ZM251.8,174.1L252.2,173.8L251.8,174.1ZM207.8,154.4L207.8,153.7L207.8,154.4ZM206.4,147.7L205.9,148.4L206.4,147.7ZM203,153.5L202.4,153L203,153.5ZM202.3,153L201.9,152.1L202.8,150.3L202.3,153Z","c":[227.6,155.2]},{"id":"MHL","n":"Islas Marshall","k":"Oceania","d":"M970,221.6L970.3,220.9L970,221.6ZM974.9,217L975.4,217.3L974.9,217ZM973.5,216.7L974.3,216.8L973.5,216.7Z","c":[973.8,216.9]},{"id":"MKD","n":"Macedonia del Norte","k":"Europe","d":"M552.3,93.1L553.9,92.7L555.5,93.9L556,94.7L555.5,96.5L553.8,96.6L552.8,97.5L550.7,97.3L550,94.3L552.3,93.1Z","c":[552.5,95.2]},{"id":"MLI","n":"Malí","k":"Africa","d":"M468.7,197.1L468.7,195.1L467,192.6L466.4,188.3L467.4,188L468.6,185.2L470.1,187L470.8,186L474.2,185.9L474.5,185.1L475,185.7L485,185.7L485.4,182.8L484.7,181.8L482.5,151.4L487.2,151.4L503.1,165.3L503.1,166.3L504.7,168.1L508.4,169.8L508.8,172.9L511.4,172.4L511.4,181.8L509.6,186.2L503.6,186.6L502.6,187.6L500.6,187.9L498.2,187.3L494.6,189.5L494.2,190.6L492.9,190.4L491.9,192.5L491.1,192.5L490.9,193.9L490.3,194.2L489.2,193.4L488.1,194.5L487.8,197.4L485.5,199.3L484.8,204.4L483.4,205.3L482.8,205.1L482.8,203.3L482.3,204L481.7,203.6L480.7,205.5L479.3,204.4L478,205.4L477,202.4L476.1,202.3L476.9,201L475.7,199.8L475,196.9L474.2,196.9L474.3,197.7L473.3,198.5L471.8,197.8L470.6,199L470,197.9L468.9,198.6L468.7,197.1Z","c":[494.5,174.0]},{"id":"MLT","n":"Malta","k":"Europe","d":"M536.7,113.9L536.2,113.5L536.7,113.9Z","c":[536.4,113.8]},{"id":"MMR","n":"Birmania","k":"Asia","d":"M769.8,168.2L768,168L768.2,168.8L767.2,168.9L767,170.1L764.6,170.2L764.7,174.4L763.8,174.7L768.8,182.7L769.4,182.6L768.3,187.6L771.6,192.3L772,194.8L773.9,199.4L772.1,203.6L771.8,205.9L771.3,203.5L771.9,199.7L771.3,199.6L770.4,194.3L769,191.5L768.8,192.3L767.4,188.1L766.1,181.8L765.1,182L763.1,178.8L763.4,181.3L762.6,182L761.8,181.1L762.3,182.3L760.2,184.9L759.9,183.5L759.6,184.5L758.9,184.5L758.6,183.2L758.1,184.2L757.9,182L756.9,183.8L756.9,178.1L754.2,171.9L754.2,173.3L752.7,171.6L753.6,172.1L754,171.3L752.8,169.6L751.5,169L751.3,169.8L750.8,167.9L750.1,168.5L747.7,164.6L748,164.1L748.8,164.7L748.2,162.2L748.4,161.6L749.2,162.1L749.5,161.3L748.4,154.7L750.7,155.4L751.2,151.2L750.6,150.2L751.3,147.7L750.8,145.7L752.9,143.4L754.3,143.1L755.5,143.9L754.4,142.2L755.2,141L755.3,139L757,140.3L758.1,142.4L759,142.3L760.2,145.4L760.8,148.3L759.2,150.5L759.1,152.2L759.8,155.2L763,154.5L764,157.8L765.9,158.6L765.8,161.6L767.8,162L769.1,164L771.3,163L769.8,168.2ZM770.4,202.5L770.7,203.3L770.4,202.5ZM770.8,206.3L771,205.8L770.8,206.3ZM770.2,200.5L770.3,199.4L770.2,200.5ZM770.8,199L770.6,198.3L770.8,199ZM771,199.6L771,200.3L770.5,199.4L771,199.6ZM770.2,196.4L770.1,197.4L770.2,196.4ZM769.7,198.1L769.4,197.5L769.7,198.1ZM757.6,184.1L757.8,183.1L757.6,184.1ZM765.9,183L765.6,182L765.9,183ZM753.7,174.1L753,173.4L753.7,173.4L753.7,174.1ZM752.3,169.7L752.4,170.2L752.3,169.7ZM753.1,170.9L753.8,171.7L753.1,170.9ZM771.3,202.5L771.2,202L771.3,202.5ZM769.7,199.8L769.5,199.1L769.7,199.8ZM769.7,194.6L769.8,195.2L769.7,194.6ZM750.9,169.6L750.6,169L750.9,169.6Z","c":[757.2,163.6]},{"id":"MNE","n":"Montenegro","k":"Europe","d":"M546.2,89L549.2,91.1L548.3,92.2L547.6,91.8L547.1,94.3L544.7,92.2L544.6,90.7L546.2,89Z","c":[546.3,91.3]},{"id":"MNG","n":"Mongolia","k":"Asia","d":"M702.6,71.9L703,71L705,70.9L706.2,69.1L710.1,66.9L715,67.8L716.8,69.3L723.6,70.2L724.6,68.5L722.2,66.4L722.6,63.3L731.4,65.5L733.3,67.7L736.3,68.8L738.2,69L740.5,68L743.9,68.5L747.4,69.6L750.2,71.4L755.4,71.9L759.5,70.8L761.3,68.6L764.7,69.7L766.6,69.5L767.7,69.9L768.7,74.9L769.4,75.7L773.9,76.4L774.2,75.4L775.9,75.4L781.9,79.3L776.4,79.6L776.6,80.3L774.9,80.5L775.2,82.2L774.5,83L772,83.2L770.9,85.2L766.3,84.2L766.4,86.4L768.9,88.4L767.4,89.6L766.9,91.4L765,92.4L759,92.9L755.8,95.1L754.2,94.2L752.5,94.6L748,93.3L745.8,92.1L733.1,91.6L728.2,86.7L722.7,84.6L716,83.8L713.2,78.5L709.8,75.7L707.3,75.3L703.9,73.7L702.6,71.9Z","c":[746.2,81.4]},{"id":"MNP","n":"Islas Marianas del Norte","k":"Oceania","d":"M898.1,187.1L898.2,186.6L898.1,187.1Z","c":[898.1,186.9]},{"id":"MOZ","n":"Mozambique","k":"Africa","d":"M583.8,326.1L587.1,322.1L587.5,319.8L589,317.3L588.5,313.6L589.4,311.4L589.7,305.4L585.2,302.9L582.9,302.7L582.6,299.1L590.9,295.5L592,297.6L594,297L594.4,299.7L593.4,302.4L595.9,306.9L595.7,304.9L596.4,303.4L597.5,303L598.1,298.8L596.5,295.1L594.8,293.1L594.4,288.7L595.2,286.7L598.8,286.1L599.8,287L601.7,286.5L602.8,287L604.4,285.5L605.9,285.9L608.2,284.8L611.5,282.4L611,291.7L611.7,298.1L610.7,300.9L608.5,304.4L606.3,306.4L601.9,308.6L598.5,312.9L594.3,316.7L593.5,316.3L594.5,326L595,325L595.2,325.7L594.2,331.1L594.7,331.1L593.7,333.3L587.3,337.1L586.1,338.9L586.7,339.8L587.1,339.2L586.6,341.9L584.6,341.8L585,333.4L583.8,326.1Z","c":[603.6,295.3]},{"id":"MRT","n":"Mauritania","k":"Africa","d":"M455.8,170.4L455.9,169.8L455.8,170.4ZM466.4,188.3L464,185.3L463.4,183.7L462.2,183.3L460.4,181.5L455.8,181.9L454.9,184.5L456.5,175.8L455.4,171.6L456.3,168.5L454.6,165.4L454.1,166.4L454.4,164.5L465,164.5L464.8,159.1L467.9,156.8L468.2,147.8L477.1,147.8L477.2,143.3L487.2,151.4L482.5,151.4L484.7,181.8L485.4,182.8L485,185.7L475,185.7L474.5,185.1L474.2,185.9L470.8,186L470.1,187L468.6,185.2L467.4,188L466.4,188.3Z","c":[473.7,170.8]},{"id":"MUS","n":"Mauricio","k":"Seven seas (open ocean)","d":"M655.3,319.1L654.4,318.9L655.5,317.4L655.3,319.1Z","c":[655.1,318.5]},{"id":"MWI","n":"Malaui","k":"Africa","d":"M590.9,295.5L590.3,295.6L589.5,294L590.7,290.4L592.1,289.4L591.4,288.5L591.6,284L592.7,282.7L591,278.4L593.5,279.4L593.8,278.8L595.2,280.8L595.3,284.7L596.2,286.5L595.2,286.7L594.4,288.7L594.8,293.1L596.5,295.1L598.1,298.8L597.6,302.7L596.2,303.7L595.5,306.9L593.4,302.4L594.3,300.2L594.4,297.7L593.9,297L592,297.6L590.9,295.5Z","c":[592.1,293.2]},{"id":"MYS","n":"Malasia","k":"Asia","d":"M777.3,219.3L777.6,218.4L779.9,220L780.2,222.3L781.4,221.3L782.1,221.7L782.8,220L783.3,220.2L785.8,223.1L786.9,225.9L787.2,232.4L788.2,233.7L789.5,238.2L788.8,237.3L788.8,237.9L787.4,238.4L781.2,232.6L781.2,231.2L779.4,228.5L777.3,219.3ZM826.2,227.7L821.3,227.1L820.5,232L819.6,232.5L819.8,233.9L818.7,234.9L818,237.9L816.4,238L815.6,238.7L813.7,237.5L812.4,237.5L810.6,239.6L806.9,240.1L804.5,237.3L804.4,235.8L805.1,236.7L808.9,238.1L808.4,237.5L808.9,234.2L809.4,234.4L809.9,232.8L813.8,231.4L816.2,226.2L818.1,228.2L818.2,225.7L819,225L819.3,226.9L819.9,227L819.3,225L820.4,224.3L819.9,223.1L821.1,222.4L823.2,217.2L823.4,218.7L824.2,217.3L825.8,219.1L825.6,221.3L826.9,220.7L826.9,222L828,221.6L830.6,223.3L830.3,224.3L827.9,224.7L828.8,227L826.5,227.1L826.2,227.7ZM789.4,233.1L789.2,232.6L789.4,233.1ZM778,223.5L777.9,222.9L778,223.5ZM776.5,219.2L776.3,219.9L776,219.4L776.5,219.2ZM824.2,216.6L824.5,215.9L824.2,216.6ZM809.3,234.3L809.1,233L809.3,234.3ZM827,227.7L826.4,227.5L827,227.7Z","c":[816.1,233.9]},{"id":"NAM","n":"Namibia","k":"Africa","d":"M563.5,308.8L567.2,308.4L568.6,309.4L565.8,310.2L564.1,311.8L563,310.1L556.8,311.3L556.2,324.6L553.6,324.6L552.3,347.5L550,349.2L547.3,349L545.6,348.4L544.7,346L543,348.1L540.3,343.8L539.5,340L538.6,332.5L538.7,326.2L531.9,310.1L531.9,307.4L534.1,307.3L535.6,306.4L538.1,308L550,307.9L551.4,309.4L556.3,310.2L563.5,308.8Z","c":[546.1,319.5]},{"id":"NCL","n":"Nueva Caledonia","k":"Oceania","d":"M942.6,318.3L944.6,320.2L947.4,324.9L947.1,325.8L945.9,325.5L943.1,322.1L942.2,319.1L942.6,318.3ZM932.3,314.9L932.6,314.2L932.3,314.9ZM951.2,322.6L950.8,323.3L950.7,322.4L951.2,322.6ZM948.3,319.9L948.9,318.9L948.3,319.9ZM950,321.6L949.3,320.7L950.1,319.8L950,321.6Z","c":[943.9,321.2]},{"id":"NER","n":"Níger","k":"Africa","d":"M537.3,192.3L534.2,194.6L531.3,193.6L528.7,193.7L526.4,195.6L524,195.3L521.5,193.7L519.2,194.9L517.3,192.5L515,191.7L512.8,192.2L511.4,193.2L510,196.7L509.9,199.7L507.7,197.2L506.5,197.8L506.6,199L505.7,197.5L505.8,196L504.3,196.3L502.7,194.8L502.7,193.6L503.3,193.6L501.2,191.3L500.6,188L502.6,187.6L503.6,186.6L509.6,186.2L511.4,181.8L511.4,172.4L515.8,171.2L520.1,166.1L531.9,156.6L536,157.9L538,159.9L540,158.5L540.8,163.8L543,168.1L542.1,180.6L536.8,189.8L537.3,192.3Z","c":[525.8,178.6]},{"id":"NGA","n":"Nigeria","k":"Africa","d":"M520.3,226.8L520,226.4L520.3,226.8ZM537.3,192.3L538.6,194.6L539,197.2L540.2,198.1L540.1,200.3L537.7,202.8L536.4,207.6L535.7,208.2L535.2,210.7L534.3,211.2L531.9,218.5L530.9,219.3L529.4,217L528.8,217.6L528.1,217.2L525.1,220.9L523.7,225.6L522.8,225L523,226.3L520.2,226.3L519.6,225.7L519.8,226.5L519.2,226.9L518.8,225.7L519,227L518.3,226.6L516.9,227.3L515.2,225.3L514.9,223.4L515.4,222.9L514.4,222.7L515.1,222.4L514.2,222.3L512.3,219.6L509.7,219.4L510.3,218.7L507.5,219.5L507.7,209.6L508.4,209.4L510.4,204.4L509.6,200.5L510,196.7L511.4,193.2L515,191.7L517.3,192.5L519,194.9L521.5,193.7L524,195.3L526.4,195.6L528.7,193.7L531.3,193.6L534.2,194.6L537.3,192.3Z","c":[520.7,208.1]},{"id":"NIC","n":"Nicaragua","k":"North America","d":"M272.8,187.6L272,188.2L272.4,190L270.9,193.7L270.6,197.1L270.5,196L270,196.8L269.9,199.9L269.2,201.2L269.6,202.9L268.2,203.1L267.7,202.4L266.2,202.5L264.4,201.6L263.9,202.1L259.4,195L261.3,194.9L262.2,193.8L262.3,192.2L263.5,192.1L264.4,191L265.2,191.8L268,188.3L268.8,188.9L272.8,187.6Z","c":[266.4,196.1]},{"id":"NIU","n":"Niue","k":"Oceania","d":"M40.8,314.1L40.3,313.7L40.8,314.1Z","c":[40.5,313.9]},{"id":"NLD","n":"Países Bajos","k":"Europe","d":"M513.6,67.2L512.8,67L513.2,66.1L511.4,65.2L507.8,65L509.7,65.2L508.9,64.2L510.7,61L515.2,59.6L516,60L515.8,61.8L515,62.2L515.8,62.9L515.2,63.9L513.4,64.2L514,65.2L513.3,66.4L513.6,67.2ZM509.6,65.4L508.9,65.9L507.6,65.4L509.6,65.4ZM513.2,59.6L512.6,59.5L513.2,59.6ZM511.4,60L510.9,60.1L511.4,60ZM511.9,59.8L512.4,59.6L511.9,59.8ZM508.9,64.4L508.4,64.5L508.9,64.4ZM312.6,198.1L312.2,197.5L312.6,198.1Z","c":[512.6,62.5]},{"id":"NOR","n":"Noruega","k":"Europe","d":"M539.3,22.1L538.3,22.2L538.8,22.5L538.3,23.5L535,23.1L534.5,24.3L532.4,24.4L531.2,25.4L531.9,26.1L530.4,27.7L528.6,28.1L528.7,29.9L527.3,31.5L528.1,31.7L528.2,32.6L525.7,32.8L524.6,33.7L525,38.1L526.6,39L525.5,39.8L526.1,42L524.5,43.3L524.6,45L522.9,44.3L522.2,42.9L521.5,44.8L520.2,44.5L517.4,47L514.4,47.2L511.8,45.8L511.9,44.8L513.4,44.8L512.4,44.6L513.5,43.4L510.9,44.4L511,43.4L513,42.8L512,42.6L512.8,41.7L513.6,41.3L513.6,41.9L514.6,41L512.8,41.4L510.8,43.2L510.9,42.1L511.9,42L510.7,41.2L511.7,40.6L510.6,40.7L510.4,39.8L514.6,40L515.7,39.3L515.4,38.8L514.8,39.4L510.6,39.4L510.3,38.8L511,38.7L510.1,37.7L513.8,37.7L510.8,37.6L510.5,37.1L513.4,36.5L512.5,36.5L512.9,36L516.5,35.7L513.7,35.7L515.4,34.9L517.5,35.4L516.5,34.7L517.5,34.3L516.9,33.9L517.3,33.7L521.7,34L523,32.7L520.3,33.9L519.4,33.3L523,31.1L522.8,30.6L525.6,29.8L524,29.8L525.6,28.5L525.1,28.2L527.5,27.7L525.7,27.9L525.8,27L527.2,26.7L526.6,26.4L529.9,25.8L528,25.7L528.9,25.1L530.2,25.5L528.6,24.6L530.7,23.7L531.5,24.4L531.1,23.6L533.6,23.3L531.6,23.1L534.6,21.3L535.8,21.6L535.3,21.3L537.2,20.7L537.3,21.4L538.3,20.4L538.2,21.5L539.3,21.2L538.9,20.4L541.5,20.6L540.2,19.8L542.6,19.6L544,20.3L546,18.4L548.1,18.7L547,19.9L547.5,20L549.5,18.6L549.9,19.5L550.6,19.3L551.4,18.3L553,18.5L552.2,19L552.9,19L553,19.8L553.9,18.7L558.1,19.5L554.2,20L558.5,21.1L557.1,21L555.2,22.2L555.6,21.3L555.1,20.9L552.5,20.2L550.2,20.4L547.7,23L542.8,22.8L541.1,21.7L539.3,22.1ZM517.1,33.5L517.7,33.3L517.1,33.5ZM516.4,34.3L515.8,34.1L516.4,34.3ZM543.8,18.8L541.2,19.1L543.8,18.8ZM547.7,18.2L548.7,18.4L547.7,18.2ZM544.3,19.3L543,19.5L544.3,19.3ZM545,19.2L544.3,18.9L545,19.2ZM526.6,23.7L525.4,24L526.6,23.7ZM529,22.3L529.1,23L527.5,22.8L529,22.3ZM537.2,19.9L537.8,20.1L537.2,19.9ZM539.1,20.1L538.4,20L539.1,20.1ZM536.3,20.2L536.9,20.3L535.6,21.1L534.2,21L536.3,20.2ZM524.6,28.6L525.1,28.4L524.6,28.6ZM524.4,28.3L524.8,28L524.4,28.3ZM522.4,30.8L521.4,30.8L522.4,30.8ZM533.1,21.1L534.1,21.2L534.1,21.8L532,22.1L533.1,21.1ZM530.2,23.1L527.4,23.8L529.5,23L530.3,21.6L530.2,23.1ZM483.3,18.7L485.1,18.1L483.3,18.7ZM534.6,12.7L533.8,12.6L534.6,12.7ZM546.6,6.9L545.7,6.7L546.6,6.9ZM555.7,5.2L557.6,5.1L555.7,5.2ZM537.5,6.9L543.5,8L536.6,8.4L537.8,7.8L535.1,7.1L537.5,6.9ZM535.8,5.1L546.7,5.5L539.5,6.2L531.4,5.5L535.8,5.1ZM528.8,5.5L537,6.8L533.3,7.2L529.5,9.5L524.5,8.3L529.5,7.8L523.8,7.6L529.1,6.9L522.9,7.4L518.3,5.6L523.5,5.5L521.6,5.8L524,6.1L525.5,5.6L528.2,6.5L527.2,5.7L528.8,5.5ZM519.5,6.9L521.1,7.4L519.5,6.9ZM532.1,5.1L531.1,5.1L532.1,5.1ZM550.2,6.6L548.2,6.6L550.2,6.6Z","c":[520.0,39.0]},{"id":"NPL","n":"Nepal","k":"Asia","d":"M731.1,141.2L732.3,146.4L726.2,145.7L725.6,144.9L724.6,145.2L722.9,144.1L722,143.1L717.3,142.5L710.2,138.6L709,137.7L709.2,134.7L710.1,133.2L710.9,133.7L711.2,132.6L712.9,132.7L718,136.6L719.3,136.5L719.9,137.6L722.7,138.7L722.8,139.7L724.3,139.8L725.5,141.1L725.7,140.4L726.6,141L726.9,140.4L728.6,141.3L731.1,141.2Z","c":[719.0,139.7]},{"id":"NZL","n":"Nueva Zelanda","k":"Oceania","d":"M922.7,390.6L926.4,389.7L924,392.3L916,396.9L915.2,397.5L915.9,398.1L915.3,398.8L914.1,398.7L914.3,398.3L913.5,398.7L913.3,398.2L909.8,400L904,404.9L898.4,407.2L896.2,407.2L896.4,406.4L895.6,406.5L895.5,405.8L893.5,405.9L894.6,405.2L893.8,405.5L894,404.8L895.5,404.5L895.6,403.7L896.8,403.5L898.1,402.2L913.3,395.6L922.1,388.9L924.4,388.1L923.4,388.6L922.7,390.6ZM925.8,389.2L926.4,388.7L925.8,389.2ZM895.1,404.3L894.5,404.4L895.1,404.3ZM897,402.8L896.6,403.1L897,402.8ZM894.9,408L892.2,409.2L894.5,407.5L894.9,408ZM941.8,374.2L942,373.5L941.8,374.2ZM939.3,369.7L940,369.4L941,370.4L940.7,371L941.3,370.8L939.9,374.3L938.4,376.1L939.5,377.3L941.1,374.9L939.8,378.8L941.8,379.9L944.8,378.5L945.7,378.9L940.1,384L939.6,383.4L938.1,383.9L935,387L927.2,391.6L927.4,391L926.7,391L927.2,390.4L926.4,390.6L930.9,386.8L929.6,384.2L933.1,382.5L936.4,379.3L937.4,376.9L938.3,376.9L937.5,376.4L937.9,374.9L939,374.1L938.6,373L937.9,374.6L938.2,371.8L939.3,371L938.3,371.6L938.3,370.6L939,368.1L939.9,368L939.3,369.7ZM878.5,419.5L877.6,419.6L879.2,418.8L878.5,419.5ZM76.8,398.3L76.1,398.5L77.1,399.5L75.5,398.6L76.8,398.3ZM78.5,400.2L78.2,399.9L78.5,400.2Z","c":[926.0,385.7]},{"id":"OMN","n":"Omán","k":"Asia","d":"M658.3,168.5L658.5,166.8L658.3,168.5ZM644.5,181.5L640.6,172.9L648.3,169.3L649.2,162.1L647.5,158.4L647.7,155.1L649,154.7L648.3,154.1L648.1,151.8L648.6,151.5L648.9,152.3L649.6,151.4L652.1,155L656.7,156.6L659,159.7L660.1,160.3L660.2,161.3L657.5,167.8L656.6,167.2L656,168.4L656.4,172.9L653.8,173.8L653,176.6L650.6,177.1L649.7,180.1L647,180.2L644.5,181.5ZM649,149.1L648.2,147.6L648.8,146.6L649,149.1Z","c":[653.6,161.7]},{"id":"PAK","n":"Pakistán","k":"Asia","d":"M693.9,114.5L695.2,116.4L694.4,117.6L692.1,118.4L688.6,117.5L687.7,118.7L688.3,120L689.2,120.1L688.8,121.1L689.4,122.9L691.8,125.2L693.6,126L692.1,127.5L693,130.2L691.6,132.3L691.7,133.5L690.7,134L690.2,137.2L689,138.2L688.4,140.9L685.8,141.8L684.5,140.7L682.9,143.9L683.1,145.2L685,146L685.3,148.1L686.9,149L688.9,153.5L685.7,154.3L682.9,153.8L683,155L681.5,155.8L679.8,155.1L678.3,152.2L677,151.9L675.5,149.2L675.1,149.6L676,149.8L671.4,150.7L669.7,149.9L668.3,150.6L663.2,150.7L663.3,147L664.6,145.8L666.5,145.5L666.5,143.8L665,143.4L664.3,139.9L661.8,138.9L658.2,134.3L662.8,135.9L667,135.9L672.2,134.3L671.8,131L672.6,129.5L674.3,129.6L674.9,129.2L674.4,128.6L675.6,127.6L677.6,128.2L678.4,127.1L678,123.4L679.7,122.5L678.1,120.1L681,119.9L680.3,118.3L681.4,116.1L679.4,113.3L681.4,111L688.4,110.2L690.6,111.4L692.1,114L693.1,113.8L693.9,114.5Z","c":[678.6,136.1]},{"id":"PAN","n":"Panamá","k":"North America","d":"M286.2,211L286.6,213.6L285.5,215.1L284.9,214.6L284.4,216.3L283.2,213.2L284,212L285,213L284.2,211.6L283.3,212.1L281.6,209.8L280.4,209.9L277.6,212.7L278.7,215.3L276.8,216.3L276.1,216.2L275.8,213.8L275.2,214.9L274.1,212.9L271.5,212.3L270.9,213.2L270.5,212.3L271.5,210.1L271,209.5L271.5,207.5L272.7,208.1L273.3,210L274.2,209.9L273.9,209.2L275.3,210.6L280.4,207.5L281.7,207.7L284.4,208.9L286.2,211ZM281.9,212.4L282,211.7L281.9,212.4ZM274.2,215.9L273.5,215.5L273.9,214.9L274.2,215.9Z","c":[278.0,210.8]},{"id":"PER","n":"Perú","k":"South America","d":"M305.9,259.2L303.6,259L300.7,260.2L297.9,262.5L297.1,266.1L297.5,267.5L295.8,269.2L296,270.7L295.3,271.6L298.5,276.9L297.9,278.5L300.3,278.9L301,280.7L303.5,280.5L305.3,278.6L305.5,284.4L308.4,284.2L311.4,289.9L310.7,291.3L311.5,296.1L310.4,298.4L311.1,300L310.6,301.5L311.4,303.4L312.5,304.1L310.7,307.2L311.2,308.3L310.4,309L310.4,310.9L309.2,311.4L305.6,307.6L295,300.7L292.3,297.8L290.8,295L291,293.2L286.3,285.4L281.6,274L278.2,268.2L275.2,266L275.8,264.4L274.4,260.8L274.6,259.2L277.1,256L277.5,257.9L276.7,258.4L276.8,259.9L277.7,259.4L279.1,260L280,261.8L280.9,261.9L282.6,256.1L283.1,256.3L283.9,254.5L287.1,252.9L290.1,249.1L290.9,245.6L289.9,243.8L291,243.5L295.4,248L297.5,252.3L299.5,252.3L300.8,251.4L301.8,252.1L302.9,251.6L305.4,253.3L303.7,257.5L304.8,257.6L305.9,259.2Z","c":[300.0,291.7]},{"id":"PHL","n":"Filipinas","k":"Asia","d":"M828,174.3L830.3,175.5L831.3,174.9L831.6,177.8L833.1,179.8L832.8,183.2L831.6,184.1L831.5,186.4L833.3,190.6L834.7,191.5L834.5,190.7L835.6,190.1L837.3,192.2L837.6,191L839.2,191.8L838.6,192.5L839.6,194.5L840.6,194.8L840.7,196.5L840.1,195.2L838.3,194.8L835.8,191.6L836.3,194.2L833.5,191.5L832.5,192.5L830.5,192L830.7,188.9L829.6,188L829.5,189.6L828.2,188.1L826.3,182.9L828.1,183.5L826.7,174.7L828,174.3ZM824.2,211.8L824.2,210.8L828.5,204.3L828.8,201L829.8,204.2L827.6,206.3L826.9,208.8L824.2,211.8ZM836.9,200L838.8,200.3L838.8,201.3L838.1,203L836.1,204.4L835.8,199.9L835.2,199.2L836.9,200ZM840,209.5L837.6,206.7L838.7,205.7L838.7,202.7L839.4,202.3L840.3,203.1L839.7,206.5L840.4,208.7L840,209.5ZM842.8,201L844.1,201.5L845.3,204.9L845,205.3L844.5,204.7L844.8,205.9L844,205.4L843.5,202.8L842.7,202.6L842,200.5L842.8,201ZM843.9,196.7L845,197.9L846.2,202.1L844.7,201.8L843.7,199.5L841.5,197.1L841.3,196.5L843.9,196.7ZM830.9,193.1L832.3,193.3L833.3,194.4L833.7,196.3L833.1,197.8L829.9,193.4L830.9,193.1ZM847.8,208.5L848.8,209.9L848.5,211.2L849.6,212.7L850.3,216.3L849.3,217.7L849.5,219.8L847.8,216.2L847.2,218.3L848.2,221L847.4,222.4L846.9,220.7L846.2,221.4L843.6,219.4L843.2,217.2L843.7,215.7L842,214.1L841.4,215.7L840.5,214.6L839.8,215.2L839.1,214.3L838,217.5L837.4,216.4L838,213.7L839.8,212.9L841,210.8L842.3,211.9L842.3,213.3L843.3,212.6L843.7,211.2L844.6,211.4L844.8,209.8L845.6,210.2L846.6,209.7L846.1,206.9L847.8,208.5ZM840.5,208.1L840.3,206.1L841.4,201.3L841.8,204.5L840.5,208.1ZM835.7,220.6L836.4,221.1L835.1,221.3L835.7,220.6ZM823.8,213.9L823.7,213.2L823.8,213.9ZM830.4,204.2L830.2,203.7L830.4,204.2ZM830,198L830.7,198.6L829.9,198.6L829.4,197.5L830,198ZM830.1,199.7L829.6,198.7L830.1,199.7ZM838,204.3L838,203.3L838,204.3ZM843.7,206.8L842.5,207.5L841.5,206.7L842.8,205.4L843.7,206.8ZM833.4,223.7L832.2,224.4L833.4,223.7ZM838.1,219.3L837.3,218.4L838.6,218.5L838.1,219.3ZM847.7,206.9L847.6,205.8L847.7,206.9ZM846.6,206.3L846,205.6L846.3,204.4L846.6,206.3ZM829.5,192.1L829,191.8L829.5,192.1ZM834.2,192.9L834.7,193.2L834.6,194.2L834.2,192.9ZM835.4,197.3L835.3,198.2L834.9,197.4L835.2,196.2L835.4,197.3ZM837,197.5L836.3,196.8L837,197.5ZM838.3,195.5L837.3,194.5L838.3,195.5ZM840,196.9L839.4,196.1L840,196.9ZM839.9,197.6L841.1,199.5L839.3,197.8L838.6,198.9L838.4,196.5L839.9,197.6ZM840.8,192.6L839.9,192.5L840.1,190.9L840.8,192.6ZM834.5,191.1L833.8,190.4L834.5,191.1ZM833.5,187.5L833.4,188.8L832.9,187.4L833.5,187.5ZM845.5,206.1L845,205.5L845.5,206.1ZM840.1,215.7L839.8,216L840.1,215.7ZM848.2,217.3L847.9,216.5L848.2,217.3ZM842.8,200.5L842,199.8L842.8,200.5ZM844.6,209.2L844.1,208.9L844.6,209.2ZM829.7,200.4L829.7,200.9L829.7,200.4ZM840.6,201.3L840.8,201.8L840.6,201.3ZM847.6,207.5L847.5,206.9L847.6,207.5ZM843.4,200.1L843,199.7L843.4,200.1ZM841.5,208.9L840.9,209L841.5,208.9Z","c":[837.1,201.6]},{"id":"PLW","n":"Palaos","k":"Oceania","d":"M872.4,215.8L872.4,214.5L872.4,215.8Z","c":[872.3,215.3]},{"id":"PNG","n":"Papúa Nueva Guinea","k":"Oceania","d":"M924.2,261.1L922.6,256.8L918.5,253.6L918.8,253L922,255.5L924.5,258.7L924.2,261.1ZM921.4,259.4L922.8,259.6L922.5,261.4L921.4,262.3L921.5,263.8L919.9,264.1L919,265.5L916.8,266.8L914.5,266.9L911.2,264.9L911.4,263.8L915.3,264L916.2,262.1L916.3,264L918.3,263.7L920.6,261.6L920.6,259.1L921.4,259.4ZM889.2,277.4L891.8,253.1L900.9,257.7L904.2,261.4L904,263.6L908.8,266L909.4,268.3L906.8,268.9L907.2,270.9L909.5,273.6L910.3,277.2L912,277.1L911.9,278.8L913.9,279.5L913.1,280L913.3,280.7L915.8,281.5L914.7,281.8L915.1,282.6L914.1,283.1L912.7,282L907.4,280.9L903.7,273.5L899.7,271.6L898.6,272.3L897.4,271.2L898,273L896.8,273.2L897,274L893.9,274.4L893.1,274L895.5,275L895.9,276.8L893.7,278.2L889.2,277.4ZM910.2,265.1L909.6,263.9L910.3,264.3L910.2,265.1ZM905,261L904.9,260.3L905,261ZM922.2,254.4L921.9,254L922.2,254.4ZM915.9,249.2L915.5,248.4L915.9,249.2ZM916.6,280.7L917.2,280.5L916.9,281.4L916.2,281L916,279.6L916.6,280.7ZM914.9,278.8L914.3,278.3L914.7,277.7L914.9,278.8ZM917.4,276L917.6,274.8L917.4,276ZM924.5,285.7L923.8,285.7L924.5,285.7ZM896.8,275L896.1,274.6L896.8,275ZM908,263.7L907.9,262.8L908,263.7ZM908.4,250.7L909.5,250.9L908.8,251.5L906.9,251.6L907.3,250.7L908.4,250.7ZM917.7,253.3L916.4,252.6L917.1,252.3L917.7,253.3ZM915.5,278.2L916.4,278.9L916.1,279.6L915.1,279.3L915.5,278.2ZM921.5,276.8L922.3,277.7L921.5,276.8ZM922.4,286.1L923,286.6L921.9,286.5L921.6,285.6L922.4,286.1ZM896.7,275.6L895.7,274.8L896.7,275.6ZM921.9,253.9L921.9,253.5L921.9,253.9ZM931.8,268.3L931.1,269L930.1,268.5L928.8,265.5L928.9,263.7L929.8,264.4L931.8,268.3ZM928.7,263.7L928.8,262.1L928.7,263.7Z","c":[898.8,264.6]},{"id":"POL","n":"Polonia","k":"Europe","d":"M553.4,65L555,67.9L552.1,70.8L552.7,72.3L549.8,71.1L546.9,71.2L546.3,71.8L544.7,70.6L543.7,71.2L542.6,69.8L540.4,69.1L540.5,68.5L538.5,68.2L538.9,68.7L538.1,69.1L537.1,67.5L534.1,66.5L533.7,66.9L534.1,65.8L533,64.1L532.8,62.2L531.6,61.2L532.1,60.3L531.7,58.8L532.4,59.1L532.3,58.5L531.5,58.2L539.8,55.8L541.3,56.2L540.6,56L541.9,57.1L550.5,57L551.9,57.7L553.4,60.8L553.5,61.7L552.1,62.8L553.3,63.5L553.4,65Z","c":[543.9,63.7]},{"id":"PRI","n":"Puerto Rico","k":"North America","d":"M320.8,174.9L322.2,175.2L321,176.7L317.7,176.6L318.1,174.8L320.8,174.9Z","c":[319.8,175.7]},{"id":"PRK","n":"Corea del Norte","k":"Asia","d":"M818.7,104.7L818.5,105.8L816.2,105.8L816,107.5L813.5,106.8L812.9,107.7L811.6,107L811.9,106.5L810.5,106.3L810.7,104.9L811.6,104.5L810.4,104.1L809.5,101.8L807.7,101L807.6,101.5L806,99.9L808.4,97.3L808.9,94.5L812.7,95.8L811.2,93.9L813.3,93.7L813.4,92.5L814.3,92.4L813.6,90.7L817,92.9L816.2,93.3L816,94.8L817.6,97.5L816.1,99.8L814.5,101L815,102.5L818.7,104.7Z","c":[811.5,100.6]},{"id":"PRT","n":"Portugal","k":"Europe","d":"M455.9,124L457.2,124.3L456.3,124.7L455.9,124ZM478.7,94L479.9,93.4L480.2,94.4L483.9,94L484.9,95.3L483.1,97L482.8,100.9L481.4,101.3L482.7,103.3L481.8,105.3L482.7,106.2L481.4,107.7L481.5,109.5L480.4,110.1L477.4,110L477.9,105.3L478.5,105.4L477.1,105.3L477,104.6L478.2,103.2L476.5,104.4L478.7,97.8L478.7,94ZM432.8,104.7L432.1,104.3L432.8,104.7ZM431,105L429.8,104.3L431,105ZM428.8,105.1L428.4,104.8L428.8,105.1ZM430,105.3L429.1,105.1L430,105.3ZM436,107.3L437.2,107.3L436,107.3Z","c":[479.6,101.5]},{"id":"PRY","n":"Paraguay","k":"South America","d":"M343.2,318L344.5,321L344.7,325L347.5,325.6L348.7,324.9L350.4,325.7L352.4,331.6L354.5,331.1L355.6,331.9L355.6,340.8L353.6,343.9L352.4,343.5L351.8,344.4L345.9,343.5L347.3,336.5L340.6,332.1L337.4,330.9L332.2,325.5L332.3,319.4L333.2,316.1L340.3,314.8L343,316.7L343.2,318Z","c":[338.6,323.4]},{"id":"PSX","n":"Palestina","k":"Asia","d":"M588.9,128.3L588.5,129.6L588.9,128.3ZM591.3,125.6L591.5,128.7L590.1,129.2L590.7,127.8L590,127.5L590.1,125.3L591.3,125.6Z","c":[590.8,126.8]},{"id":"PYF","n":"Polinesia Francesa","k":"Oceania","d":"M88.1,306L87.8,305.5L88.1,306ZM94.6,309L95.2,309.6L94,309.2L93.7,308.4L94.6,309ZM116.5,279.5L117,279.7L116.4,280.1L116.5,279.5ZM113.2,276.6L112.7,276.1L113.2,276.6ZM117.9,309.6L118.1,308.9L117.9,309.6ZM118.2,310.8L117.7,310.3L118.2,310.8ZM130.8,312.1L130.3,311.8L130.8,312.1ZM109.2,305.1L108.8,304.9L109.2,305.1ZM104.4,302.3L104,301.9L104.4,302.3ZM103.7,304L103.1,303.1L103.7,304Z","c":[94.2,308.8]},{"id":"QAT","n":"Catar","k":"Asia","d":"M636.2,152.8L635.1,152.5L634.4,149.9L635.4,147.3L636.3,148.2L636.9,151.2L636.2,152.8Z","c":[635.5,150.5]},{"id":"ROU","n":"Rumania","k":"Europe","d":"M566.9,83L570.6,83.6L570.4,84.9L568.8,84.7L568.7,88.3L564.9,87L561.3,88.6L555,88.1L555.2,87.3L553.8,86.2L554.2,85.7L552.8,85.9L550.9,85L551.1,84L547.8,81L549.8,80.5L551.4,76.8L553.8,75.1L558.1,76.2L562.1,74.5L565.9,78.4L566.9,83Z","c":[559.1,82.2]},{"id":"RUS","n":"Rusia","k":"Europe","d":"M800.8,55L801,55.5L800.2,55.4L800.8,55ZM818.2,44.8L817.9,44.4L818.2,44.8ZM719.5,14.8L718.3,14.8L719.5,14.8ZM725.6,13.6L725,13.4L725.6,13.6ZM684.8,7.4L685.5,7.3L684.8,7.4ZM672.2,9.5L671.5,9.4L672.2,9.5ZM639.6,14.2L638.3,14.1L639.6,14.2ZM649.5,13.2L648.7,13.1L649.5,13.2ZM652.6,12.6L651.9,12.6L652.6,12.6ZM655.2,11.8L656.1,11.9L655.2,11.8ZM600.7,4.1L599.5,4.1L600.7,4.1ZM157.2,22.3L158.3,22.7L158.1,23.7L158.7,23.1L158.9,23.7L161.2,24.9L158.2,27L158.7,27.2L158.2,27.6L159.3,27.4L158.5,27.9L159.8,27.4L161,26.4L160.6,26.1L162.5,26L163.3,26.1L162.2,26.6L165.4,26.4L165.8,27.6L165.3,27.8L166.4,28.2L163,29.2L162.1,28.8L161.5,29.4L159,29.1L159.3,29.5L157.7,30L158.3,30.1L157.8,30.4L155.3,31L155.7,31L154.9,31.4L155.3,31.8L153.2,32.2L153.8,31.6L152.3,32L151.9,31.2L150.6,31L151.7,29.5L147.2,29.5L148.2,28.3L150.3,27.5L147.3,28L145.4,29.4L142.4,30.4L157.2,22.3ZM817,92.9L815.5,91.5L816.6,91L816.1,89.5L812.2,84.9L813.2,83.4L816.6,84L815.8,80.6L814,77.4L814.4,76.2L812.9,74.6L811.7,74.2L809.7,75L809.1,76.2L805.6,76.2L801.9,72.8L792.7,70L782.3,61.6L774.8,59.3L769.6,60L768.8,61.4L770.6,62.1L772,63.7L771.5,64.8L772.1,68.2L773.1,69.2L771.2,70.8L761.3,68.6L759.5,70.8L755.4,71.9L750.2,71.4L747.4,69.6L743.9,68.5L740.5,68L738.2,69L736.3,68.8L733.3,67.7L731.4,65.5L722.6,63.3L722.2,66.4L724.6,68.5L723.6,70.2L716.8,69.3L715,67.8L710.1,66.9L706.2,69.1L705,70.9L703,71L702.9,71.8L701.8,72.1L699,70.1L698.3,70.9L695.9,70.5L689.4,66.5L687.9,67.3L685.5,67.3L683,65.7L682.1,67.2L673.5,60.1L669.4,58L669.5,56.8L666.9,57.8L665.4,59.5L663.4,59.6L662.8,58.9L663.1,57.9L660.6,57.7L660.5,58.2L659.4,57.2L657.1,57.5L654.8,54.5L650.9,54.3L649.5,54.9L649.6,55.4L644.2,56.3L643.7,57.1L635.6,58L635.5,59.1L636.9,59.4L636.4,60L638.7,60.8L636.4,60.9L636.2,61.7L637.1,62.7L635.4,63.8L639.5,65.6L639.7,66.9L638.8,67.4L636.7,66.9L635.8,68L631.3,66.3L630.7,66.8L628.4,66.5L627,67.7L624.2,66.5L624.5,67.9L620.7,65.1L618,64.5L616.2,65.2L614.7,64.4L610.9,67.6L611.8,69.6L610.9,69.8L608.4,68.4L607.7,70.3L608.5,71.9L608.3,74.1L610.3,76.1L612.4,76.2L615,79L614.2,79.5L616.1,80.5L615,81.1L615.3,81.7L612.4,82.3L612.2,85L611.6,85.8L613.3,87.2L614.2,88.9L614.3,87.9L614.6,90.6L618.2,94.3L616.9,96.3L616.1,96.3L610.8,93.2L610.6,92.2L608.5,91.4L606.1,92L603.1,90.1L600.2,90L597.8,89L596.2,89.4L592.6,86.6L587.1,84L587.5,83.1L589.4,83.3L589.7,81.4L590.9,81.1L588.8,79.4L590.5,79.3L590.3,78.9L592.1,78.2L591.8,77.5L589.6,78L589.4,77.4L590.5,75.8L592.7,75.7L592.8,74.5L591.9,73.6L592.5,72.9L591.7,72.3L592.4,71.8L592.2,70.8L587.6,69.3L587.2,69.6L585.5,68.2L583.8,68.8L581.3,68.3L580.2,66.4L577.6,65.8L577.1,64.6L577.7,64.3L575.8,62.7L571.5,63.4L569.8,60.8L570.1,60.3L571.8,60.6L572.8,59.7L570.4,58.6L567.7,55.9L567.5,53.8L561.5,52.5L559.6,50.4L559.8,49.2L558.6,48.5L559.4,47.7L558.1,45.4L559.3,43.9L558.8,42.8L563.2,42.4L559.7,41.4L559.3,40.6L557.9,41L564.1,35.4L560.4,33.4L561.3,32.6L558.9,30.6L558.7,29.2L559.3,28.8L556.6,26.5L557.9,24.9L555.1,23.8L554.5,23.2L554.9,22.5L554.2,22.4L560.3,20.4L562.4,20.8L560.9,20.9L561.4,21.3L563.4,21.4L563.1,22.1L568.2,21.8L579.1,24.8L580.3,26.6L578.6,27.7L576,28.2L562,25.9L568.3,28.5L568.1,29.7L570.1,31.8L575.4,33.2L576.4,32.6L572.9,31L573.2,30.2L579.4,31.5L580.6,31L578.7,29.2L582.6,27.3L586.7,28.4L586.5,26.4L585,25.7L584.9,23.7L582.8,22.9L587.9,23.2L590.1,24.5L587,25.4L590.7,26.7L592.8,26.3L592.6,25L594.4,24.8L594,24.4L599.5,23.1L600.5,23.5L601,23.2L600.1,23L602.5,22.2L603.8,22.2L602.6,22.4L603.4,23.3L602.3,23.7L605.4,23.8L606.1,23.1L609.4,23.1L612.5,22.2L613.4,22.7L613.3,23.3L614.6,23.5L614.5,22.8L616.1,22.2L613.9,21.1L615,20.6L621.6,21.2L631.2,23.6L631.8,22.3L626.7,21.1L625.9,18.9L624.2,18.3L626.4,17.2L626.8,15L630.7,15.1L633.5,15.5L633.9,16.6L633.4,17.6L635.7,18.5L638.3,22.3L641,23.2L641,24.7L639.8,26.2L638.9,26.3L639.7,26.9L634.6,26.7L641.4,27.8L643.6,26.3L644.3,24.7L642.6,23.4L642.5,22.7L643.3,22.5L645.7,22.3L648,23.3L649,24.6L652.6,25L649.8,24.7L649.2,23.8L649.8,23.7L648.1,22.4L640.3,21.8L639,20.7L639.3,19.2L635.7,17.6L638.2,16.4L636.9,15.3L639.4,16.1L639,16.7L640,17.8L646.2,18.6L647.5,18.4L640.5,16.8L644.5,16.8L642.7,16.5L643.8,16L653.9,17.1L654,17.6L653.1,18L653.9,19.2L654.3,19.5L654.2,18.6L655,18.6L655.5,19.9L656.5,20.1L656.9,19.3L654.9,18.2L654.7,17.2L648.5,15.8L646.4,14L657.3,13.5L656.1,14.2L658.2,14.8L656.3,14.2L658.7,13.6L654.2,12.3L656.7,11.9L655.6,11.5L667,10.5L665.3,10.2L674.6,10L676.9,10.6L674.6,9.6L679.5,9.7L677.5,9L681.6,8L685.8,8.4L683,8.8L689,9.1L687.9,9.6L695.8,9.3L702.3,10.5L699.8,10.6L702.8,11.1L702.2,11.8L694.8,13.9L692.5,15.3L699.8,14.2L701.1,13.8L698.9,13.4L700.9,13.2L705,13.6L708.4,15.6L706.3,14.1L709.2,13.8L723.6,15.2L725.4,14.6L724.1,13.9L730.8,14.1L735.6,14.8L735.2,15.1L736.9,15.5L735.7,15.7L738.4,16.5L734.8,15.9L745.3,18.9L745.7,18L745.1,16.8L748.2,17.7L752.2,17.3L756.9,18.2L756.2,17.4L759.8,17.6L757.4,16.7L758.3,16.3L756,16.1L758.9,15.7L757.5,15.1L768.7,15.9L766.2,16.4L770.2,16.1L769.9,16.8L768.4,16.3L769.2,16.8L768,16.8L768.9,17.2L770.9,16.1L775.5,16.4L777.2,16.8L775.9,17.2L785,18.7L796.2,18.6L804.6,21L807.7,22.4L808,23.1L808.1,22.4L806.5,21.5L808.6,20.8L817.3,20.8L825.5,22.6L821,20.1L832,20.5L843,22.2L857.6,30.4L856.4,31.4L851.3,30.4L850.4,30.4L852.8,31L850.1,30.6L848.1,31.3L850.3,30.8L856.7,32L865.4,35.6L866.1,36.7L860.2,35.6L861.2,36.1L857.1,38.1L857.2,38.9L856.4,38.7L856.9,39.7L855.5,41.2L856.6,42.4L852,40.8L848.5,41.3L848.5,42.7L846.4,41.1L845.1,42.1L845.7,42.7L842.6,42.2L845.4,47.2L847.5,48.1L847.3,47.5L849,47.9L849.9,49.3L854.4,52L854.3,52.5L852.9,52L852.8,51.2L852.1,51.6L853.3,54L856.6,56L856.3,56.6L854.3,56.6L853.9,57.5L857.1,60.5L854,60.7L856.9,64.2L856.3,66.6L840.8,54.8L837,50.8L837,49.2L835.4,47.9L837.7,47.3L837.6,41.2L839.5,40L835.8,36.7L837.5,36.3L833.1,36.1L835.9,38.5L834.2,38.2L833.9,40.4L833.1,40.7L832.2,39.8L831.2,40L829.1,37.7L823.2,38.2L823.4,42.7L827.3,44.3L823.4,44.3L823.2,45L820.2,45.1L819.1,44.6L820.7,44.1L813.9,42.9L813.1,43.2L813.8,43.6L812.8,43.5L813.5,44.2L802.8,43.8L800.2,44.8L799.6,46.6L800.3,47.9L799.1,49.3L799.1,52.3L797.2,55.8L801.3,56.4L803.6,58.7L804.2,58.6L803.2,57.6L804.1,57.3L803.9,57.8L805.4,58.2L805.2,59.3L806.6,59.2L806.9,58.2L807.9,59.3L806.3,57.2L808.6,57.3L815,60L815.4,60.8L814.4,60.6L818.4,63.2L819.9,67.1L822,69.2L825.1,74.1L825,78.2L825.8,81.9L825.1,89L822.1,91.6L819.7,91L818.7,89.7L818.1,90.4L817.9,89.7L817.4,91.9L816.3,91.8L817,92.9ZM580.8,4.5L576.6,4.7L580.8,4.5ZM585.6,4.4L588.2,4.7L583.9,5.2L579.8,5.1L585.6,4.4ZM619.9,10L609.6,11.3L605.3,12.6L605.8,13L603.2,14.5L598.9,14.4L597.5,13.7L601,12.6L599.9,12.4L601.2,11.9L599.8,11.6L604.6,10.5L618.7,8.9L621.5,9.3L619.9,10ZM600.8,14.4L602.9,14.6L601.7,15.7L602.1,16.8L607.8,18.9L602.2,19L599.7,18.7L600.9,18.2L599.1,17.5L595.4,17.3L595.1,16.5L597,15.7L596.3,15.3L597.6,15.1L597.1,14.7L600.8,14.4ZM664.2,4.3L666.8,4.6L665.7,4.7L666.3,5.1L656.5,5L664.2,4.3ZM667.2,5.2L671.8,5.6L670.7,6.1L672,6.7L660.2,5.9L667.2,5.2ZM677.4,6.2L677.2,6.7L679.1,6.3L682.7,7.1L673.2,7.7L674.7,6.7L674.6,6.2L677.4,6.2ZM748.8,10.6L750.7,10.9L750.2,10.4L750.7,10.1L759,11L757.8,11.7L752.9,10.8L756.4,11.8L750,12.3L744.8,11.4L744.1,10.7L745.8,10L748.8,10.6ZM762,11.2L770,11.9L766.1,12.1L762,11.2ZM834.2,18.8L832.9,18.2L833.7,17.5L835.8,18.4L834.2,18.8ZM815,57L834.7,72.9L831.4,71.4L830.1,72L832.5,76.1L837.2,79.1L838.9,81.3L837.2,79.7L835.2,79.2L836,81.6L834.1,80L831,75.3L828.3,73.1L823.2,66.5L819.4,63.8L815.9,59.9L817.2,59.6L814.4,57.3L815,57ZM168.4,17.4L169.4,18.1L164.2,18.4L166.1,17.5L168.4,17.4ZM571.1,30.1L571.1,30.6L570.5,30.2L571.1,30.1ZM583.4,26.9L582.8,26.7L583.4,26.9ZM598.3,17.8L598.9,18.5L597.1,17.9L598.3,17.8ZM870.3,56.5L868,55.7L870.3,56.5ZM800.3,18.8L799.5,18.6L800.3,18.8ZM807.9,22.4L805.4,21.3L807.9,22.4ZM770.9,10.2L770.3,10.1L770.9,10.2ZM763,9.4L761.7,9.4L763,9.4ZM756,17.5L754.2,17.5L756,17.5ZM687.4,7.5L685.2,7.5L687.4,7.5ZM698.4,9.5L697.5,9.5L698.4,9.5ZM670.8,9.9L668.7,10L670.8,9.9ZM669.2,8.9L667.4,8.9L669.2,8.9ZM657.1,8.7L656.4,8.7L657.1,8.7ZM636.6,15.2L635.4,14.8L636.6,15.2ZM637.3,14.2L638.2,14.1L637.3,14.2ZM651,13.2L649.7,13.2L651,13.2ZM627.6,21.2L627,21.3L627.6,21.2ZM624.8,19.3L624.2,18.9L624.8,19.3ZM637,27.3L635.6,26.8L637,27.3ZM585.8,5.3L584.8,5.2L585.8,5.3ZM588.2,5.4L585.9,5.4L588.2,5.4ZM586.3,4.3L585.6,4.3L586.3,4.3ZM594.9,5.1L594.1,5.1L594.9,5.1ZM593,4.9L591.9,4.9L593,4.9ZM602.4,5.4L601,5.3L602.4,5.4ZM599.7,4.3L597.3,4.4L599.7,4.3ZM613.8,82.9L613.6,82.4L613.8,82.9ZM595.6,21.8L593,22.7L591.8,21.7L593.3,21.2L595.6,21.8ZM608.1,4.7L611.4,4.4L608.1,4.7ZM599.3,5.2L597.5,4.9L601.3,5L599.3,5.2ZM605.9,4.5L601.2,4.7L605.9,4.5ZM604.1,4.4L602.2,4.4L604.1,4.4ZM591.6,5.2L589.3,5.1L591.6,5.2ZM597.6,5L595.4,5.3L597.6,5ZM598,3.9L594.2,4.1L598,3.9ZM593,4.3L598.3,4.6L593,4.3ZM607.9,3.8L605.2,3.7L607.9,3.8ZM598.7,3.7L600.5,3.6L598.7,3.7ZM659.3,5.7L656.1,5.4L659.3,5.7ZM655.7,4.2L652.8,4.2L655.7,4.2ZM755,13.3L752.9,13L755,13.3ZM757.4,13.5L761.5,14.5L754.5,14.4L755.5,13.5L757.4,13.5ZM742.5,11.2L741.1,10.5L742.5,11.2ZM746.6,13.5L744.3,12.9L746.6,13.5ZM802.5,55.1L803.2,55.2L803.2,56.2L801.6,55.6L801.4,54.8L802.5,55.1ZM820.4,21.1L816.8,20.5L819.7,20.5L820.4,21.1ZM847.2,45.8L846,44.8L846.9,44.2L848.3,45.1L847.2,45.8ZM866.3,55.8L862.8,54.5L866.3,55.8ZM856.7,71.4L855.8,70.4L856.7,71.4ZM856.5,67.5L855.8,66.9L856.5,67.5ZM856.4,68.5L855.9,69.3L854.8,68.6L855.6,68.2L855.2,67.2L856.4,68.5ZM854.2,67L853.6,66.8L854.2,67ZM856.9,78.6L856.3,78.8L856.7,77.9L856.9,78.6ZM854.7,82.5L854.1,81.9L855.3,80.7L854.7,82.5ZM853,83.5L851.6,84.5L851.2,86.3L851.2,83.3L852.4,83.6L852.8,82.8L853.4,83.3L853,83.5ZM849.3,86L850.4,86.4L849.6,87.2L849.8,88.6L849.1,87.9L849.3,86ZM704.3,12.7L703.8,13.2L701,12.8L704.3,12.7ZM631.1,5.7L633.5,5.9L631.1,5.7ZM636.3,4.5L634.5,4.5L636.3,4.5ZM629,14.8L627.4,14.4L629.6,14.2L630.6,14.7L629,14.8ZM642.9,16.2L641.4,16L642.6,15.6L643.9,15.8L642.9,16.2ZM645.7,15.4L643.9,15.1L645.7,15.4ZM646.6,11.2L645.4,11.2L646.6,11.2ZM614,20.4L614.3,20.8L612.9,20.8L609.9,19.8L610.8,19.4L614,20.4ZM545.9,54.6L545.2,55.4L545.9,55.6L546.5,55.5L546.5,54.6L549.5,55.2L550.3,57.1L543.2,56.8L543.9,55.5L545.9,54.6ZM579.3,81.1L582,81.4L584.2,83.5L586.8,83.2L586.6,84.2L584.4,84.1L581.5,86.2L580.4,86.2L579.8,84.1L577.2,83.2L579.6,81.5L579.3,81.1Z","c":[595.1,46.7]},{"id":"RWA","n":"Ruanda","k":"Africa","d":"M582.1,248.5L583.1,248.9L584.7,247.3L585.7,251.4L585.4,252.2L583.1,252.1L582.9,253.5L581.6,253.9L581.1,253.2L580.3,253.4L580.1,252.5L582.1,248.5Z","c":[583.6,250.4]},{"id":"SAH","n":"Sahara Occidental","k":"Africa","d":"M476.9,142L477.1,147.8L468.2,147.8L467.9,156.8L464.8,159.1L465,164.5L454.4,164.5L454.1,166.4L454.3,164.2L460.4,163.9L461.9,161L463,156L467,152L468.1,147.9L469,147.5L470,144.7L471.7,144.2L474.1,144.8L476.9,143.9L476.9,142Z","c":[466.4,155.0]},{"id":"SAU","n":"Arabia Saudita","k":"Asia","d":"M597.7,150L596.7,148.9L597.7,150ZM614.3,181.3L614.8,181.3L614.8,181.8L614,181.4L613.8,180.2L614.3,181.3ZM640.6,172.9L632.8,174.5L630.6,176L628.2,180.4L627,179.2L622.7,178.7L619.3,179L617.9,178.3L617.4,178.9L617.5,181.4L616.6,182.5L610,170.2L607,167.9L605.6,165.8L604.5,160L602.5,156L599.8,153.9L598.4,150.3L592.2,140.7L590.7,140.6L591.1,136.1L594.1,136.6L595.4,134.4L597.4,133.8L598.5,132.1L595.4,128.7L600.7,126.5L603.9,127.1L608.8,130.1L616.5,136.6L623.8,137.3L624.7,138.9L626.7,138.9L628.1,141.7L632.2,145.5L632.4,148L635.1,152.5L636.6,152.9L636.4,153.7L640.4,158.7L647.6,159.6L649.2,162.1L648.3,169.3L640.6,172.9ZM596.8,148.8L596.7,148.3L596.8,148.8Z","c":[619.1,155.6]},{"id":"SDN","n":"Sudán","k":"Africa","d":"M594,208L593.5,207.9L593.5,205.4L591.3,203.3L591.2,197.8L589.9,197.8L590,198.6L588.2,198.6L589.3,202L585.9,206.9L584.8,207L582.7,205L579.6,208.5L577.4,208.5L576.9,207.5L573.6,207.9L571.1,204.5L569.1,204.9L567.8,210.2L566.7,211L565,210.4L565.2,206.7L563,202.6L563.1,201L562.1,200.2L561.4,196.2L559.9,195.7L560.9,193.7L560.6,192L561.7,190.6L561.2,189.2L562.6,187L562.6,185.6L563,185L565.4,184.9L564.7,169.3L567.4,169.3L567,162.1L583.7,162.1L584.1,161.4L584.3,162.1L598.8,162.1L600.2,165.3L601.4,173.6L604.7,176.6L601.7,180L600.6,180L599.5,187.1L600,190.3L599.2,195.8L597.9,196.3L596.5,199.3L596.2,202.8L595.8,203.3L595.2,202.8L594.6,203.6L594,208Z","c":[579.7,182.7]},{"id":"SDS","n":"Sudán del Sur","k":"Africa","d":"M594.3,227.6L592.9,229.3L591.6,228.8L589.2,230.2L588.2,229.1L586.4,229.2L585.6,230.3L582,226L581.1,226.9L577.9,226.8L575.6,223.6L575.2,222L573.5,220.7L573,218.5L569.9,215.6L568.7,212.9L566.9,212.1L566.7,210.9L567.8,210.2L569.1,204.9L571.3,204.5L573.3,207.8L576.9,207.5L577.4,208.5L579.6,208.5L582.7,205L584.8,207L585.9,206.9L589.3,202L588.2,198.6L591.2,197.8L591.3,203.3L593.5,205.4L594.2,210.9L593.8,211.8L592,211.8L591.2,213.8L593.8,215.3L596.1,218.5L597.8,222.8L594.3,227.6Z","c":[584.1,216.3]},{"id":"SEN","n":"Senegal","k":"Africa","d":"M466.4,188.3L467,192.6L468.7,195.1L468.7,197.1L466.2,197.4L464.1,196.3L458.3,196.1L454.1,197.3L454,196.7L454.9,196.4L454,196.3L454.3,194.3L456.6,194.3L456.6,193.7L458.5,192.9L460.9,194L462.1,193.4L458.6,191.9L457.5,192.8L454.6,192.8L454.1,191.6L454.5,191.1L452.1,188.5L454,186.5L455.8,181.9L461.1,181.8L462.2,183.3L463.4,183.7L464,185.3L466.4,188.3Z","c":[459.6,187.0]},{"id":"SGP","n":"Singapur","k":"Asia","d":"M788.8,238.4L787.9,238.4L788.8,238.4Z","c":[788.3,238.2]},{"id":"SGS","n":"Islas Georgias del Sur y Sandwich del Sur","k":"Seven seas (open ocean)","d":"M417.9,428.8L419.7,429.3L421.3,430.7L420.7,431L415.8,428.7L417.9,428.8Z","c":[432.2,433.2]},{"id":"SLB","n":"Islas Salomón","k":"Oceania","d":"M941.2,275.1L941.1,274.7L941.2,275.1ZM959.1,286.8L958.7,286.6L959.1,286.8ZM957.6,283.5L956.7,283.8L957,283.2L957.6,283.5ZM941.5,287.3L940.2,286.1L941.5,287.3ZM945.7,279.3L945.3,279.5L945.4,278.3L945.7,279.3ZM939.5,277.4L939.4,276.9L939.5,277.4ZM942.3,276.9L942.8,277.6L942.3,276.9ZM936.1,274.1L936,275.5L935.5,274.2L934.6,274.4L935.5,273.1L936.1,274.1ZM937,276.3L937.1,275.8L937,276.3ZM936.8,275.8L936.2,275.7L936.6,275.1L936.8,275.8ZM934.8,275.9L934.4,275.3L934.9,274.8L934.8,275.9ZM933.3,273L933.1,271.7L933.7,272.2L933.3,273ZM932.9,273.9L932.9,273.1L932.9,273.9ZM934.5,273.6L934,273.3L934.4,272.7L934.5,273.6ZM931.3,269.9L931.1,269.4L931.3,269.9ZM935.5,276.1L935,275.9L935.5,276.1ZM941,278L942.6,278.5L943.6,280.2L940.8,279.8L941,278ZM941.8,275.2L939.4,273.4L938.3,271.5L940.8,273.3L941.8,275.2ZM935.8,270.7L934.7,270.7L933.3,268.1L935.8,270.7ZM944.3,274.4L945.2,279.2L944,276.8L944.3,274.4ZM945.7,282.1L946.7,282.4L947.2,283.7L945.1,282.8L944.7,281.4L945.7,282.1Z","c":[940.1,273.3]},{"id":"SLE","n":"Sierra Leona","k":"Africa","d":"M471.6,211.7L470.6,214.4L468.1,217.5L465.5,215.7L465.5,214.4L464.5,214.1L463.3,211.9L464.4,211.1L463.6,211.3L463.9,210.2L463.3,209.6L464,209.4L465.7,206.4L468.9,206L470.5,208.6L471,210.9L470.4,212.2L471.6,211.7ZM465.3,215.6L464.2,215.1L465.1,214.8L465.3,215.6Z","c":[467.5,211.2]},{"id":"SLV","n":"El Salvador","k":"North America","d":"M255.5,189.7L257.6,191.8L258.6,191.3L259.7,191.8L258.8,194.3L257.2,194.2L253.2,192.2L255.5,189.7Z","c":[256.4,192.4]},{"id":"SOL","n":"Somalilandia","k":"Africa","d":"M634.7,201.4L635.1,208.1L632.7,213.5L629.9,213.5L621.6,209.8L619.8,208L617.5,203.8L619,200.5L622.3,204.4L623.9,204.4L626.2,202.9L628.3,203.3L630.5,201.7L634.7,201.4Z","c":[629.0,208.1]},{"id":"SOM","n":"Somalia","k":"Africa","d":"M615.3,249.7L613.8,246.6L613.8,232.7L616.6,227.9L618.7,227.3L620.9,225.2L624.6,225L632.7,213.5L635.1,208.1L634.7,201.4L637.9,200.4L639.6,198.7L640.9,199.2L640.6,204.4L641.1,204L641.6,204.6L640.4,204.8L640.3,208.1L633.1,226.5L627.9,234.1L620.7,241L615.3,249.7Z","c":[625.4,230.0]},{"id":"SPM","n":"San Pedro y Miquelón","k":"North America","d":"M367.8,78.8L367.9,78L367.8,78.8Z","c":[367.9,78.2]},{"id":"SRB","n":"Serbia","k":"Europe","d":"M550.9,85L552.8,85.9L554.2,85.7L553.7,88.2L555.4,90.1L554.3,91.2L554.4,92.8L552.3,93.1L552.6,91.7L550.1,89.9L549.2,91.2L546.2,89.1L546.9,88.7L546.2,87.6L546.9,87.4L545.8,86.5L546.1,84.9L545.3,84.8L545.3,84L546.1,83.8L545.1,83.2L544.7,81.6L547.7,81L551.1,84L550.9,85Z","c":[549.8,86.9]},{"id":"STP","n":"Santo Tomé y Príncipe","k":"Africa","d":"M520.6,237.5L520.6,237L520.6,237.5ZM518.5,242.9L518,242.5L518.6,241.8L518.5,242.9Z","c":[519.5,239.7]},{"id":"SUR","n":"Surinam","k":"South America","d":"M349.9,223.3L349,224.6L349,226.6L350.2,229.9L348.9,234.1L348.2,234.6L347.4,233.6L345.3,234.3L344.6,233.9L344.1,234.9L344.7,236.3L343.1,236.1L341.2,232.7L341,230.7L340,230.6L339,228.4L339.5,225.1L341.1,224.5L342.2,220.9L345.1,222L345.3,221.1L349.4,221.3L350.2,221.6L349.9,223.3Z","c":[344.9,227.8]},{"id":"SVK","n":"Eslovaquia","k":"Europe","d":"M552,72.1L551.3,74.1L547.5,73.8L546.4,74.9L543.7,75.3L543.7,76L541.1,75.9L539.1,74.2L539.6,72.8L541.1,72.7L542.8,70.9L544.1,71.2L544.7,70.6L545.7,71.8L549.1,71.1L552,72.1Z","c":[544.1,73.1]},{"id":"SVN","n":"Eslovenia","k":"Europe","d":"M538.9,79.8L536.9,80.8L536.2,83.1L534.5,82.4L532.3,83L532.9,82.5L531.6,80.6L532.3,79.8L534.3,80.1L537.8,78.7L538.9,79.8Z","c":[535.2,81.2]},{"id":"SWE","n":"Suecia","k":"Europe","d":"M540.8,47.8L540.6,48.9L539.1,50.2L538.9,48.5L540.8,47.8ZM535.8,51.9L535.5,51.1L536.7,49.1L535.8,51.9ZM524.1,44.7L524.6,45L524.5,43.3L526.1,42L525.5,39.8L526.6,39L525,38.1L524.3,34.4L525.7,32.8L528.2,32.6L528.1,31.7L527.3,31.5L528.7,29.9L528.6,28.1L530.2,27.8L531.9,26.1L531.3,25.2L533.3,24L534.5,24.3L534.8,23.1L538.3,23.5L538.8,22.5L538.3,22.2L545.5,24.3L545.4,25.3L546.8,26.6L546.5,27.8L547.6,28.8L544.1,28.7L542.4,29.9L542.8,30.3L542.1,31L543,31.7L541.8,33.1L537.7,34.7L537.5,35.3L536.3,35.4L536.8,36L535.5,36.3L536.1,36.9L535.9,38.2L535.3,38.5L535.8,40.6L537.4,40.8L539.8,42.7L537.8,43.9L539.1,43.8L538.6,44.5L534.4,45.7L535.9,46.1L535.4,46.3L535.6,49.8L534.6,52.2L532,52.3L531,53.1L531,54.2L528.2,54.2L528.3,53.3L527,51.9L527.8,51.9L527.9,51L523.9,46.4L523.6,44.8L524.1,44.7Z","c":[537.5,28.7]},{"id":"SWZ","n":"Suazilandia","k":"Africa","d":"M584.4,338.7L584,343.5L582.2,343.2L581.1,341.6L581.3,340.3L582.9,338L584.4,338.7Z","c":[583.0,340.8]},{"id":"SYC","n":"Seychelles","k":"Seven seas (open ocean)","d":"M654,260.9L653.8,260.4L654,260.9Z","c":[653.9,260.8]},{"id":"SYR","n":"Siria","k":"Asia","d":"M590.5,113.7L591.2,114L592.2,112.6L592,110.7L594,111.3L595.8,110.4L598.8,111.1L602,109.7L605.6,109.1L606.1,109.7L603.9,112.1L604.5,114.6L604.2,118.7L594.6,125.8L591.8,124.4L591.8,121L592.7,120.7L593.1,119.4L592.4,117.9L591.4,118L590.5,113.7Z","c":[597.0,116.7]},{"id":"TCA","n":"Islas Turcas y Caicos","k":"North America","d":"M307.8,162.9L307.3,162.6L307.8,162.9ZM307.2,162.7L306.9,162.3L307.2,162.7ZM306,162.6L306.5,162.8L306,162.6Z","c":[307.5,162.7]},{"id":"TCD","n":"Chad","k":"Africa","d":"M564.8,171.1L565.4,184.9L563,185L562.6,185.6L562.6,187L561.2,189.2L561.7,190.6L560.6,192L560.9,193.7L559.9,195.7L561.4,196.2L562.1,200.2L563.1,201L563,202.6L561.9,202.3L560,203.6L559.8,204.9L556.2,209.3L552.4,210L552.8,211L551.3,213.3L548.8,213.5L546.4,215.1L545.8,214L544.1,215.3L542.8,215.2L541.8,211.4L538.6,207.2L539.3,206.1L543.2,206L541.7,203.6L540.8,196.8L539.7,194.8L538.6,194.6L536.8,189.8L542.1,180.6L543,168.1L540.8,163.8L540,158.5L542.6,156.9L564.8,171.1Z","c":[550.9,187.0]},{"id":"TGO","n":"Togo","k":"Africa","d":"M502.5,202.3L502.1,204.6L503.7,206L504.4,209.6L504.2,217.2L504.9,219.8L503.3,220.6L501.5,217.7L501.5,208.3L500.6,208L501,204.9L499.8,203.4L499.8,201.9L502.5,202.3Z","c":[502.9,210.5]},{"id":"THA","n":"Tailandia","k":"Asia","d":"M781.6,198.7L781.1,198.1L781.6,198.7ZM772.1,213.8L771.8,212.8L772.1,213.8ZM769.8,168.2L771,168.7L771.5,170.9L773.4,170.9L774.2,178.2L774.8,178.4L776.8,175.8L778.6,177.2L779.9,175.1L781.7,175.4L784.8,179.1L785.4,182.2L788.2,185.1L788.5,189.3L787.6,190.4L786.7,189.7L782.4,190L780.4,192.9L783.1,199.7L781.9,197.9L779.6,196.2L777,196.2L776.8,193.3L775.7,192.8L774.2,193.6L774.8,198L773.3,204.8L773.6,207L774,208.8L775.6,208.7L777.9,216.5L779.6,217.7L781,217.7L782.8,220L782.3,221.6L781.4,221.3L780.2,222.3L779.9,220L777.6,218.4L777.3,219.3L775.6,215.9L774.9,215.8L772.8,212.5L771.7,212.6L772.1,203.6L773.9,199.4L772,194.8L771.6,192.3L768.3,187.6L769.4,182.6L768.8,182.7L763.8,174.7L764.7,174.4L764.6,170.2L767,170.1L767.2,168.9L768.2,168.8L768,168L769.8,168.2ZM776.1,207.2L775.8,206.8L776.1,207.2ZM776.1,207.6L775.9,208.2L776.1,207.6ZM776,219L775.9,218.3L776,219ZM772.6,213.7L772.4,213.1L772.6,213.7ZM774.1,215L774.2,215.4L774.1,215Z","c":[775.9,185.9]},{"id":"TJK","n":"Tayikistán","k":"Asia","d":"M669.7,109.5L670.1,106.1L668.9,103.7L666.6,102.8L666.6,102L667.1,101.5L669,101.8L669.7,100L668.8,99.7L670.3,99.6L669.9,97.8L670.9,98.1L672.2,96.9L673.4,97.9L672.8,99L674.5,99.6L673.7,100.4L672,99.6L671.1,99.9L671.1,101.8L674,101.6L675,102.2L676.4,101.5L678.7,102.8L681.9,102L683.3,104.8L685.9,105.3L687.9,108.8L684.6,109.3L683.5,108.5L680,111.1L678.9,109.7L678.5,107.1L676.2,105.3L675.1,107L675.3,108.1L673.6,108.2L673.6,109.7L672.4,109L670.7,110.2L669.7,109.5ZM674.3,100.8L673.7,100.6L674.3,100.8Z","c":[680.7,106.1]},{"id":"TKM","n":"Turkmenistán","k":"Asia","d":"M631.7,104.1L631.3,103.2L631.7,104.1ZM636.7,96L639.3,96.2L638.6,94.3L640.3,93.2L640.6,92.3L641.8,92.9L640.7,91.8L641.7,91.4L645.2,92.9L646.5,94.5L646.6,95.8L651,96.5L654.4,100.7L663.3,106L665.9,106.7L666.4,108.9L664.3,108.2L664.1,109.2L662.3,109.6L662.3,112.3L661.3,113.4L659.3,113.9L659.4,115.2L657.8,116.2L654.8,114.7L653.5,111.3L651.6,111.3L648.2,108.4L645.5,107.9L642.3,106.1L638,106.6L636.7,108.5L634.9,108.9L633.5,103.7L632.9,102.8L631.5,102.6L631.4,101.5L632.3,101.7L631.8,100.5L630.5,100.3L630.8,101L629.5,99L629.5,96.9L632.1,98.2L633.3,98L633.8,96.8L630.7,93.5L628.8,93.9L629.1,96.4L627.8,94.5L628.8,93.4L631.2,92.8L635.4,96.1L636.7,96Z","c":[644.6,100.7]},{"id":"TLS","n":"Timor Oriental","k":"Asia","d":"M847.3,273.8L847.1,274.4L847.3,273.8ZM845.1,278.9L845.6,277.1L845,276.7L845.8,275.6L850.9,274.4L851.8,274.8L845.1,278.9ZM842.4,278.2L843.6,277.7L843,278.5L842.4,278.2Z","c":[847.6,276.2]},{"id":"TON","n":"Tonga","k":"Oceania","d":"M29.2,321.6L28.6,321.3L29.2,321.6ZM30.1,322.1L30.3,322.6L30.1,322.1Z","c":[29.3,321.8]},{"id":"TTO","n":"Trinidad y Tobago","k":"North America","d":"M332.8,201.7L333.4,201.1L332.8,201.7ZM331.8,205.5L329.3,205.8L330.5,205L330.2,203.4L332.2,202.9L331.8,205.5Z","c":[332.3,202.3]},{"id":"TUN","n":"Túnez","k":"Africa","d":"M529.4,122.9L529.6,125.5L526.5,128L526.4,131.1L524.7,133L523.3,126.7L521.4,125.1L519.1,120.7L521.3,116.1L520.6,111.7L522.9,109.4L525.2,109.2L526.1,111L527.7,109.8L527.9,110.5L526.4,112.8L528.1,115.9L525.6,119.9L526.3,121L527.3,121.2L527.4,121.8L528,121.4L529.4,122.9ZM528.6,117.6L528.2,117.8L528.6,117.6ZM528,121.1L527.4,120.5L528,121.1Z","c":[523.0,121.2]},{"id":"TUR","n":"Turquía","k":"Asia","d":"M563.9,99.8L563.1,99.8L563.9,99.8ZM601.2,95.4L604.3,95.2L606.8,97.3L607.4,99.8L609.3,100.3L610.6,101.4L609.9,101L609.7,102.1L608.8,102.3L610.6,105.7L610.2,107.1L611.3,107.7L612.1,109.6L611,110.1L610.4,109.1L607,108.8L606.1,109.7L605.6,109.1L602,109.7L598.8,111.1L595.8,110.4L594,111.3L592,110.7L592.2,112.6L591.2,114L590.1,112.4L590.9,111.2L590.4,110.4L588.9,111.5L587.1,110.7L584.9,112.8L582.7,113.3L578.4,110.7L576.9,110.5L576.6,112.5L574.8,112.9L572.7,111L568.9,111L570.8,110L568.3,110.2L569,109.5L567.6,107.9L567.9,106.8L565.4,105.9L565.6,104.7L566.3,105.7L567.5,105.3L566.4,104.4L567,103.9L566,102.5L566.4,101.7L564.4,101.8L564.5,100.3L565.7,99L571.2,99L571,98.2L573.1,97.8L571.3,97.2L571.2,96.3L576.4,96.7L578.7,94.7L581.1,93.8L585,93.6L585.9,94.7L587.8,94.8L588.9,96.2L589.8,95.9L593.9,97.3L596.4,96.7L598.5,97.2L601.2,95.4ZM568.1,93.9L568.7,95.3L571,96.3L570.8,97L567.3,97.1L564.5,100L565.7,98.2L563.8,97.9L565,95.7L564.1,94.6L566.2,93.5L568.1,93.9Z","c":[585.3,102.4]},{"id":"TWN","n":"República de China","k":"Asia","d":"M823.7,159.9L823.7,162.2L820.7,158.2L820.2,156.2L821,151.2L822,150.4L823.5,151.5L824.1,157.9L823.7,159.9Z","c":[822.2,156.2]},{"id":"TZA","n":"Tanzania","k":"Africa","d":"M609.4,266.4L609.3,267.5L608.5,266.4L608.9,264.7L609.4,266.4ZM610.5,261.7L610.2,263.7L610,261.8L610.5,261.7ZM590.9,278.5L585.6,275.3L583.6,269.7L581.8,267L581.6,260L583.1,259.5L585.5,255.6L584.5,253.2L585.7,251.8L585.6,249.2L584.6,247.6L585.6,247.1L594.4,247.1L604.5,254.7L604.4,256.4L608.8,260.9L607.5,266L609.5,269.6L608.7,271.4L608.6,274.9L609.5,280.7L611.5,282.4L608.2,284.8L605.9,285.9L604.4,285.5L602.8,287L601.7,286.5L599.8,287L598.8,286.1L596.2,286.5L595.3,284.7L594.7,279.7L593.8,278.8L593.5,279.4L590.9,278.5ZM609.8,273.2L610.4,271.9L609.8,273.2Z","c":[596.9,266.0]},{"id":"UGA","n":"Uganda","k":"Africa","d":"M594.2,247.1L585.6,247.1L584.3,247.4L583.1,248.9L582.1,248.5L582.1,247L583.2,240.3L586.8,235.7L585.3,234.2L585.8,229.8L588.2,229.1L589.2,230.2L591.6,228.8L592.9,229.3L594.3,227.6L595.6,229.7L597.1,236.7L594.3,242.7L594.2,247.1Z","c":[591.5,236.0]},{"id":"UKR","n":"Ucrania","k":"Europe","d":"M589.6,78L584.3,79.5L582.8,81L583,80L582.3,80.8L582.8,82.2L579.8,80.7L576.7,81.1L575.1,80.5L575.4,80.1L574.3,79.7L576.6,79.5L575.4,79.4L574.4,77.7L575,79.4L574.2,79L572.5,79.7L571.5,81.8L570.2,82.2L570.6,83.6L569.8,83.1L567.6,83.5L566.9,83L568.4,81.2L568.2,80L571,80.1L568.1,76.8L567.8,75.4L563.9,73.9L558.1,76.2L557,75.5L553.3,75.5L551.4,74.1L552,72.1L552.8,72.2L552.2,70.6L555,67.9L553.4,64.8L558.1,63.9L562.7,65.1L565.8,64.7L566.5,65.4L568.3,65.1L569.3,65.8L569.8,63.5L575.8,62.7L577.7,64.3L577.1,64.6L577.6,65.8L580.2,66.4L581.3,68.3L583.8,68.8L585.5,68.2L587.2,69.6L587.6,69.3L592.2,70.7L592.5,71.6L591.7,72.3L592.5,72.9L591.9,73.6L592.8,74.5L592.7,75.7L589.6,76.5L589.6,78ZM575.5,80.7L574.3,80.2L575.5,80.7Z","c":[573.8,70.2]},{"id":"URY","n":"Uruguay","k":"South America","d":"M363.8,365.7L363.2,367.9L360.8,369.7L358.7,369.2L357.4,369.6L354.7,368.1L352.9,368.1L350.9,365.6L351.2,362.8L350.2,359.5L350.4,353.5L351.5,353.9L352.4,353.3L355.2,356.6L356.1,355.8L361.7,360L363.8,362.3L363,363.8L363.8,365.7Z","c":[356.6,363.1]},{"id":"USA","n":"Estados Unidos","k":"North America","d":"M212.7,51.2L213.2,50.5L212.7,51.2ZM211.9,52L212.7,51.5L211.9,52ZM214,46.8L213.4,46.6L214,46.8ZM196.9,42.8L198.2,42.3L196.9,42.8ZM190.4,42.1L189.9,42.2L190.4,42.1ZM183,41.4L183.7,41.1L183,41.4ZM150.4,54.9L149.9,55.2L150.4,54.9ZM131,58.8L131.6,58.5L131,58.8ZM174.1,27.9L175,27.7L174.1,27.9ZM154.3,33.6L156.6,33.5L158.6,34.4L155.4,35.2L155.7,34.8L154.8,34.1L152.9,34.3L154.3,33.6ZM153.7,41.4L154.3,41.5L153.2,42.5L151.5,42.9L150.3,42.3L150.3,41.8L153.7,41.4ZM173.2,47.8L174.2,47.8L173.3,48.7L167.6,50.6L168.5,49.7L167.2,50.2L168.8,48.5L170.1,48.3L169.8,49.2L171.3,47.7L173.2,47.8ZM216.9,52.9L212.8,55.9L212.3,55.8L212.8,54.9L213.9,54.5L215.3,52.4L211.5,53.8L214.5,52.1L213.7,51.5L214,49.8L212.9,49.5L213.8,48.3L214.7,48.5L214.6,47.8L215.4,47.7L214.2,47.8L214.2,47.2L215.7,46L214.2,46.8L213.6,46.2L215.1,43.8L212.4,46.7L211.1,46.3L212.4,44.7L211.4,45.4L210.5,44.8L210,45.1L210.7,45.3L210.9,46.2L209.2,46.7L207.7,44.4L206.1,43.5L207.9,42.4L207.4,43.3L208.7,42.7L208.2,42.3L205.3,43L203.8,42.5L204.4,42L198.4,42.3L198.7,41.9L197.8,41.5L199.2,40.7L197.2,41.4L196.1,41.1L197.1,40.7L195.5,40.5L197.1,39.5L192.8,39.7L190.5,41.1L191.9,41.1L189.3,42.3L187.7,42L179.9,44.3L183.2,42.9L181.5,42.8L185.5,40.5L188.4,39.8L190.8,40.1L189.7,39.4L192,38.6L180.7,41.6L180.5,42.3L174.7,44.4L175.6,44.9L174.9,45.4L156.9,51.5L155.5,52.5L147.5,54.3L146.9,54.3L147.9,53.9L147.5,53.6L141,55.8L148,52.9L150.8,53.1L152.4,51.8L162.4,48.7L165.2,46.3L169,44.5L164.4,45.8L165.8,44.9L164.3,44.9L162.1,46.3L162.3,45L161.4,45.3L161.3,44.7L156.1,45.7L158.7,44.5L158.2,44.4L160,43.3L161.1,41.6L163.4,40.6L159.8,42.3L156.8,42.8L156.1,42.6L156.4,41.1L155.8,41L158.2,40.1L158.8,40.4L158,40.8L160.6,40.4L159.9,40.2L160.6,39.9L157.7,40L158.8,39.6L158.2,39.4L158.5,39.2L157.3,39.6L158.7,37.9L167,34.6L168.7,35L174.9,33.8L176.4,33.2L177.4,32.2L177.1,31.8L179.4,31.1L174.2,31.9L174.4,31.3L173.7,31.8L168.3,31.5L168.7,30.2L170.7,29.9L168.2,29.1L178.5,27.1L180.1,27.1L178.3,28.2L183.9,28L182.9,27.5L183,26.7L183.8,26.4L183.7,27.4L186.2,27.5L186.6,27.1L184,26.9L185.3,26.2L182.1,26L182.6,25L180.1,23.5L183,22.4L187.9,22.1L195.9,19.7L200,19.2L199.5,19.8L201.5,18.8L209.4,17.7L210.2,18.2L208.6,18.7L211.2,18.3L211.8,18.8L215.5,18.7L214.6,19.1L215.6,19.2L214.9,19.4L230.4,20.1L233.2,20.9L205.8,41.6L209.9,41.5L209,42.1L209.9,44.2L209.3,45.1L215.9,42.8L215.6,44.1L216.4,46.3L214.9,51.1L217.4,52.3L216.9,52.9ZM141.1,55.4L141,56.2L136.3,56.9L138.7,55.6L141.1,55.4ZM208.9,53.8L207.4,54.6L208.9,53.8ZM211.9,55.1L211.3,55.6L211.9,55.1ZM213,52.3L211.7,52.4L213.4,51.3L213,52.3ZM213.8,54L211.2,54.9L213.3,53.1L214.5,52.8L213.8,54ZM212.7,50L213.3,50.2L212.7,50.8L212.3,50.4L211.7,51.3L210.7,51.4L211.4,49.9L212.7,50ZM208.1,55.6L208.6,55.6L207.7,56.1L208.3,54.4L208.1,55.6ZM195,41.2L194,41.6L195,41.2ZM190.3,42.8L193.4,41.5L190.3,42.8ZM192.4,41.2L191.2,41.8L192.4,41.2ZM170.7,49.6L169.7,50L170.7,49.6ZM176.1,46.1L176.8,45.8L176.1,46.1ZM165,51.5L165.9,51L165,51.5ZM166.2,51.3L166.7,51L166.2,51.3ZM148.3,54.5L147.6,54.9L148.3,54.5ZM143.3,55.7L143.8,55.4L143.3,55.7ZM149.5,55L148.1,55.5L149.5,55ZM133,57.9L132.4,57.9L133,57.9ZM133.8,57.7L134.3,57.3L133.8,57.7ZM158.5,45.9L159.7,45.3L158.5,45.9ZM140.2,41.2L140.6,41.6L140.2,41.2ZM134,49.5L133.5,49.6L134,49.5ZM120.4,61.3L119.6,61.4L120.4,61.3ZM117.2,62L117.8,61.7L117.2,62ZM112.3,62.9L112.8,62.6L112.3,62.9ZM133,50.9L133.5,51L133,50.9ZM99.8,64.5L98.6,64.6L100.6,63.9L99.8,64.5ZM902.7,63.9L902.3,63.7L902.7,63.9ZM906.5,65.4L903.8,64.7L906.5,65.4ZM890.3,62.6L889.4,62.4L890.3,62.6ZM210.2,49.1L207.6,52L208.9,49.3L207.4,49.9L209.7,48.6L210.2,49.1ZM213,47L213.9,47L213.4,48.3L213.5,47.3L212.5,49.1L210.3,49.8L213,47ZM211,46.7L210.6,47.4L212,47.3L210.5,48L211,48.4L208.4,48.8L208.5,47.4L211,46.7ZM210.4,51.7L211.2,51.8L211.2,54L210.2,54L210.9,54.8L209.2,56.1L208.7,54.4L209.6,53.7L208.7,53.2L210,52.8L209,52.7L210.4,51.7ZM210.9,50.4L208.4,52.4L210.1,50.4L210.9,50.4ZM175.9,46.4L176.6,46.6L175.9,47L173,47.1L175.9,46.4ZM125.9,59.9L121.7,61.3L125.7,59.4L126.7,59.4L125.9,59.9ZM130.7,58.3L131.6,58.2L130.5,59L126.1,60L130.7,58.3ZM109.3,63.3L108.3,63.4L109.3,63.3ZM106.5,63.6L105,63.6L109,62.6L106.5,63.6ZM101.6,64L99.9,64.8L101.6,64ZM98,64.7L98.2,63.9L99.1,64.2L98,64.7ZM905.3,63.9L904.6,63.7L905.3,63.9ZM900.2,64L899.8,63.3L900.2,64ZM886.1,60.8L888,61.3L887.2,61.5L886.1,60.8ZM79.1,172.9L78.4,172.7L78.8,170.2L80,168.3L81.4,169.3L81.8,171L79.1,172.9ZM77.5,164.9L78.8,165.1L77.5,164.9ZM79.1,165.9L80.2,166.6L78.9,167.1L78.5,166L79.1,165.9ZM76.2,164L76.3,164.7L75.2,164.5L75.2,163.6L76.1,163.2L76.2,164ZM72.7,162.3L71.7,161.9L73.1,161.3L72.7,162.3ZM70.4,162.7L71,162.1L70.4,162.7ZM77.9,166.5L77.5,166L77.9,166.5ZM322.1,84.4L329.7,84.4L330.5,83.5L331.6,83.6L338.1,76.9L338.5,77.7L340.3,77.3L341,78.1L339.4,82.2L340.2,82.6L339.7,83.6L340.4,83.9L340.3,85L337.3,86.3L336.5,86L336,86.7L335.4,86.5L335.8,85.8L334.3,87.4L331.1,88.6L328.8,91.2L329.1,91.9L327.7,92.8L328.6,94.6L329.7,94.4L329.7,93.6L329.6,94.9L326.4,95.5L326.8,94.6L326.3,94.5L325.5,95.8L321.9,96.1L318.7,97.8L319.3,96.2L317.8,98.5L318.3,99L317.4,100.9L314.7,103.5L314.3,103.7L314.6,103L313.5,101.9L315.1,100.3L313.5,101.4L313.5,105.4L309.8,109.6L311.4,106.9L310.9,106.9L311.4,105.6L310.4,105.3L311.3,104.7L310.6,104.4L312.6,101.8L310.6,102.6L310,105.6L309.5,105L309.8,106.5L308,105.4L309.1,103.9L308.1,104.8L307.8,105.6L309.8,107.1L309,107.8L308,106.2L309.3,108.6L308.7,109.2L308.2,108.4L308.8,109.6L308.5,110.1L308.2,109.3L306.7,109L308,109.5L308.2,110.4L309.4,110.4L309.4,114L309.3,111.2L309,113L308.3,112.5L307,113.3L306.8,112.6L306.5,113.5L308.2,113.5L307.9,114.4L308.9,113.9L307.3,115.6L305.3,115L306.4,115.8L304.9,116.7L306.2,116.8L306.1,117.3L303.5,117.7L301.4,120.3L301.5,119.5L301.1,120.4L298.8,121.1L294.9,124.6L293,125.2L292.9,125.9L292.5,125.4L292.5,126.2L289.6,129.7L288.7,134.5L289.4,139.1L289,141.1L289.2,139L288.8,139.6L288.8,138.1L288.7,139.4L289.1,145L288.1,148.4L286,150.8L285,150.9L285.5,150.4L283.9,147.3L284.4,145.4L283.7,145.9L284.1,144.4L283.3,144.7L282.7,142.5L283.9,141.4L283.4,140.8L283.1,141.8L282.7,141.3L284.2,137.7L281.7,133.5L278,134.9L277.9,132.8L277.3,133.2L275.8,132.4L276.4,132.1L273.8,132.6L274.5,131.8L271.6,133L272.2,132.8L272.1,131.4L271.4,132.5L269.4,132.4L267.4,133.2L266,132.5L265.5,133.6L267,133.2L267,134.1L267.8,133.7L266.5,135.1L267.9,136.6L266.7,137.4L266.8,136.6L265.3,135.4L264.7,136.9L264.4,136.3L263.3,136.8L262,136.3L262.4,135.3L261.1,134.4L259.8,135.4L255.9,134.8L256.2,133.9L255.7,134.9L253.1,136L253.9,135.4L253.2,135.4L253.6,134.7L252.8,134.8L252.8,136L251.3,137.4L248.3,139.1L249,138.6L247.5,138.3L247.8,139.2L245.5,140.3L243.9,143.1L243.2,142.7L243.7,143.5L243.3,147.7L242.6,148.3L238.6,146.2L238.7,142.4L236.3,134.7L233.9,134.3L230.5,137.3L228.2,135.3L228.1,131.8L225.7,127.7L221.2,127.7L220.6,129.2L213.3,129.2L205.2,125.2L205.7,124.5L199.3,125.1L199.6,122.5L198.7,121.1L197.9,121L198.1,120.1L193.5,118.2L194.4,116.3L193.3,112.3L194.4,110.6L193.6,109.4L193.9,108.3L194.5,107.4L194.9,108.5L195.2,106.7L197.2,106.6L195.2,106.3L194.4,107.3L193.5,106.8L194.1,106.1L193.4,103.8L194.7,101L194.5,99.1L197.4,95.6L199,91.3L207.4,80.7L209.1,80.9L207.4,80.5L209.4,78.4L208.7,78.5L210.5,74.2L214.5,74.9L212,77.2L214.6,75.6L213.1,77.4L211.7,77.9L212.4,78L215.4,75.3L216.4,72.4L280.2,72.4L280.9,71.3L281.4,71.5L281,73.1L282.7,73.8L284.5,73.5L287,75.1L288.7,74.7L291.7,75.3L294.7,74.4L300.7,78.6L300.8,80L301.9,79.7L301.6,81.1L302.5,81L302.2,81.9L304,83.4L302.5,88.9L300.2,91.9L298.1,93.4L298.6,94.9L308.9,91.3L309.5,89.2L310.4,88.8L315.3,88.7L317.8,86.6L322.1,84.4ZM322.6,97.1L318.4,98.4L319.9,97.3L323.4,96.5L322.6,97.1ZM336.9,86.5L336.3,86.6L336.9,86.5ZM318,98.6L318.4,98.2L318,98.6ZM327.9,95.8L327.1,95.9L327.9,95.8ZM326.3,95.5L326.5,94.9L326.3,95.5ZM329.1,96.2L328.5,96.1L329.1,96.2ZM308.8,115.9L309.4,114.2L308.8,115.9ZM308.1,116.1L307.5,116.3L308.1,116.1ZM305.7,117.9L306.8,117L305.7,117.9ZM283.6,146.2L283.3,145.9L283.6,146.2ZM283.6,145.9L283.5,145.3L283.6,145.9ZM286.9,150.9L286.2,151.5L286.9,150.9ZM261,135.5L260.5,135.2L261,135.5ZM245.6,141.1L246.3,140.3L245.6,141.1ZM246.5,140.2L247.7,139.4L246.5,140.2ZM244.1,143.2L245.4,141.4L244.1,143.2ZM252.1,136.8L253,136.1L252.1,136.8ZM243.4,147.3L243.9,143.6L243.4,147.3ZM196.6,124.1L196.4,123.4L196.6,124.1ZM194,120.4L193.6,120.1L194,120.4ZM194.7,119.8L195.4,120L194.7,119.8ZM197.5,122.2L197,121.9L197.5,122.2ZM215.7,73.3L215.1,73.5L215.7,73.3ZM215,74.9L215.4,74.2L215,74.9ZM317.1,101.3L316.7,101.8L317.1,101.3ZM312.1,107.1L313.2,105.8L312.1,107.1ZM289.4,130.5L289,131.3L289.4,130.5ZM289.2,143.3L289,141.3L289.2,143.3ZM271.4,132.9L270.8,133L271.4,132.9ZM269,134.5L269.2,133.6L269,134.5ZM279,135.1L279.6,134.7L279,135.1Z","c":[259.3,101.7]},{"id":"UZB","n":"Uzbekistán","k":"Asia","d":"M672.2,93L672.9,93.3L671.2,95.4L674.5,96.6L674.7,95.3L676.6,96.9L679.1,97.6L676.3,99.8L673.6,99.6L672.8,98.8L673.4,97.9L672.2,96.9L670.9,98.1L670,97.7L670.3,99.6L668.8,99.7L669.7,100L669.1,101.7L666.6,102L666.6,102.8L668.9,103.7L670.1,106.1L669.7,109.5L666.4,108.9L665.9,106.7L663.3,106L654.4,100.7L651,96.5L646.6,95.8L646.5,94.5L645.2,92.9L641.7,91.4L640.7,91.8L641.8,92.9L640.6,92.3L640.3,93.2L638.6,94.3L639.3,96.2L636.7,96L633.3,84.5L638.8,82.7L645.9,86.3L649.2,89.1L655.9,88.4L659,91.1L659.6,90.7L660.4,93.8L661.6,93.9L663,96.5L666,96.4L667.8,98.3L668.7,95.7L672.2,93ZM675.4,100.6L674.6,99.8L675.4,100.6Z","c":[655.9,94.8]},{"id":"VCT","n":"San Vicente y las Granadinas","k":"North America","d":"M332.2,194.3L332.4,193.6L332.2,194.3Z","c":[331.7,194.6]},{"id":"VEN","n":"Venezuela","k":"South America","d":"M324.2,201.8L324,202.7L322.7,202.4L324.2,201.8ZM320.4,202.7L319.9,202.5L320.4,202.7ZM331.5,210.2L331.8,209.5L331.5,210.2ZM334.2,211.4L334.6,212.5L332,215.2L333,217.2L330.7,218.3L330.7,220.1L329.9,221.1L331.9,225.1L329.2,227.3L326,228.3L325.6,229.9L324.3,228.6L322.4,228.7L320.3,227.4L321.8,229.9L322.2,234L324,234.3L324,235L317.9,240.8L317.7,239.7L315.8,240.5L314.3,238.8L313.4,234.4L311.6,232.9L313.2,230.6L311.8,226.5L313.1,220.2L307.7,220.5L305.9,217.4L300.7,217.1L299.5,215.2L299.9,212.4L299,209.3L297.5,209L299.8,202.9L302.1,199.8L303.9,199.1L302.1,200.2L302.8,203.6L301.1,206.7L302.1,209.5L303.3,209.1L304,207.1L303,204L303.2,202.4L307.9,200.6L308,199.8L306.9,200L306.8,199L307.6,198L308.4,200.5L310.6,200.7L311.7,201.7L312.2,204.2L317.5,203.7L318.5,205.1L320.4,205.8L324.4,204.2L322.9,203.7L329.6,203.3L326.6,204.1L327,205.8L327.6,205.3L328.1,206.8L328.8,206.1L329.7,207.4L330.1,206.4L332.2,208.4L330.8,211.2L329.8,211.2L330.6,211.9L332,211.3L334.2,211.4Z","c":[321.2,216.5]},{"id":"VIR","n":"Islas Vírgenes de los Estados Unidos","k":"North America","d":"M324.3,175.4L323.8,175.2L324.3,175.4ZM324.2,177.3L324.7,177.5L324.2,177.3Z","c":[324.2,177.5]},{"id":"VNM","n":"Vietnam","k":"Asia","d":"M786.8,204.6L786.8,205.9L786.2,204.6L786.8,204.6ZM789.9,163.9L788.6,164.7L788.2,165.9L786.9,165.7L787.1,167.9L785.9,169.5L785.8,173.1L788.9,176.8L788.7,177.5L797.1,186.2L800.5,196.4L799.9,196.2L800.4,198.8L799.9,201.1L795.6,204.5L794.8,203.6L794.7,204.5L793.8,204.3L794.3,204.9L793.5,204.9L794.4,205.6L794,206.5L792.6,205.2L794,207.4L793.5,207.7L791.8,206L793,208.3L789.8,211.3L789.3,207.5L789.8,206L787.8,204.5L788.9,204L789.3,202.6L791.2,202.4L792.4,203.1L791.1,200L792.6,199.8L792.5,198.8L795.3,197.3L795,193.3L793.8,190.8L794,186.6L792.3,184.6L792.8,183.7L790.4,182.1L784.7,174.2L780.8,171.8L780.9,170.5L782.4,170.7L783,169.2L781.2,167.7L781.6,167L780,165.9L779,166.8L777.4,166.1L776.3,163.2L775.8,162.8L775.5,163.3L773.4,160.7L774,159.4L775.7,160.5L776.3,159.3L778.1,160.1L778.4,159.2L779.9,159.1L780.9,157.3L782.9,158.8L785.5,159.3L785.2,160.3L785.9,162.2L789.9,163.9ZM787.6,166.4L787.3,165.9L787.6,166.4ZM789.2,164.9L788.7,165.4L789.2,164.9ZM788.1,166.6L787.7,166.2L788.1,166.6Z","c":[782.8,163.1]},{"id":"VUT","n":"Vanuatu","k":"Oceania","d":"M955.8,298.5L955.6,299.7L956.6,298.9L956.4,300.8L955,301.5L955.3,298.3L955.6,297.8L955.8,298.5ZM956.3,303.2L957.1,304.5L956.1,304.9L955.6,303.1L956.1,302.4L956.3,303.2ZM958.4,305.7L957.6,305.8L957.7,305.2L958.4,305.7ZM958.5,304.1L957.6,303.7L958.4,303.1L958.5,304.1ZM957.5,308.5L957.4,309.4L956.7,309.3L957.5,308.5ZM958.4,300.7L957.7,300.8L958.8,300.2L958.4,300.7ZM958.6,302.7L959,300.8L958.6,302.7ZM959.2,300.4L959.4,299.1L959.2,300.4ZM958.7,296.4L958.1,296.5L958.7,296.4ZM958.7,295.1L958.9,294.4L958.7,295.1ZM958,318.1L957.6,318.1L958,318.1ZM957.8,315.7L957.2,315.7L957.6,314.9L957.8,315.7ZM958.2,313.6L957.3,313.3L957.9,312.4L958.2,313.6Z","c":[955.7,300.5]},{"id":"WLF","n":"Wallis y Futuna","k":"Oceania","d":"M12.8,296.6L12.3,296.3L12.8,296.6Z","c":[12.5,296.5]},{"id":"WSM","n":"Samoa","k":"Oceania","d":"M27.6,293.5L28.2,294.7L26.4,293.7L27.6,293.5ZM30.6,295.6L28.7,294.9L30.6,295.6Z","c":[27.5,294.1]},{"id":"YEM","n":"Yemen","k":"Asia","d":"M644.5,181.5L642.6,182.8L642.5,185.1L635,188.9L633.3,191L631.4,191.1L628.3,193.2L625.2,193.7L623.6,195.6L620.8,196.4L619.4,196L617.3,187.8L616.5,186.7L616.6,182.5L617.5,181.4L617.4,178.9L617.9,178.3L619.3,179L622.7,178.7L627,179.2L628.2,180.4L630.6,176L632.8,174.5L640.6,172.9L644.5,181.5ZM616.3,186.4L616.3,186L616.3,186.4ZM647.6,196.3L649.7,196.6L647.6,197.4L646.4,196.6L647,196L647.6,196.3Z","c":[625.3,186.3]},{"id":"ZAF","n":"Sudáfrica","k":"Africa","d":"M578.7,325.3L583.8,326.1L585,333.1L584.4,338.7L583.1,338L582.5,338.3L581.2,341.7L582.2,343.2L583.4,343.5L584,343.5L584.3,341.8L586.6,341.9L584.7,347.7L581.6,350.7L578.3,356.2L571.3,363.4L567.9,365.6L565.8,365.7L565.2,366.7L563.7,366.5L562.6,367.2L557.5,366.6L555.4,367.8L552.2,368.1L550.8,369.2L547.9,367.8L547.8,366.9L547,367.8L547,365.6L545.8,362.6L547.1,361.5L546.9,358.9L543,348.1L544.2,346.4L544.7,346L545.4,346.9L545.6,348.4L547.3,349L550,349.2L552.3,347.5L553,334.5L555,338.6L554.5,341.8L557.1,341.8L559.7,339.3L561.1,336.4L565.4,338.2L567.3,337.9L568.8,334.4L571.4,332.6L572.2,330.3L575.4,327.1L578.7,325.3ZM588.8,408.2L588.2,408.1L588.8,408.2Z","c":[561.6,351.9]},{"id":"ZMB","n":"Zambia","k":"Africa","d":"M582.9,301.5L580.4,301.7L578.8,302.8L578.3,304.8L576,306.1L572.6,310.3L570.2,310L567.2,308.4L563.5,308.8L560.3,305L560,303.8L560.3,291.8L565.7,291.7L566,283.9L567.1,284.9L567.1,285.9L569.6,285.2L569.7,286.7L571.6,287.7L573.7,288L574.7,286.5L575.8,288.9L578,290L579.6,293.1L581.1,292.7L581.6,293.4L581.9,288.7L581,289.6L579.8,289.4L578.1,286.5L578.9,282.7L578.4,277.8L579.9,275L585,274L585.7,275.5L586.9,275.7L591.6,279.3L592.7,282.7L591.6,284L591.4,288.5L592.1,289.4L590.7,290.4L589.5,294L590.3,295.6L590.9,295.5L582.6,299.1L582.9,301.5Z","c":[572.2,297.9]},{"id":"ZWE","n":"Zimbabue","k":"Africa","d":"M583.8,326.1L578.7,325.3L577.9,323.9L575.2,323L574.4,321.2L574.6,319.2L573.5,319.1L573.3,317.8L570.7,315.7L568.4,309.8L573.3,310L576,306.1L578.3,304.8L578.8,302.8L581.1,301.5L582.9,301.5L583,302.8L585.2,302.9L589.7,305.4L589.4,311.4L588.5,313.6L589,317.3L587.5,319.8L587.1,322.1L583.8,326.1Z","c":[581.0,313.4]}]}};
SC_GEO.colombia.p = (lon, lat) => [(lon - SC_GEO.colombia.lon0) * Math.cos(SC_GEO.colombia.lat0 * Math.PI / 180) * SC_GEO.colombia.k + 4, (SC_GEO.colombia.lat1 - lat) * SC_GEO.colombia.k + 4];
;
//#archivo js/games/sc-mapa-kit.js
// Sociales del Preicfes: mapas reales (spec 2026-12-06-sociales-mapas). Kit SCM y los juegos de mapa sc-ubica, sc-pinta,
// sc-ruta y sc-tematico. Datos de js/games/sc-geo.js (SC_GEO: contornos de Natural Earth, relieve de AWS Terrain Tiles).
// Estilos en css/sociales-mapas.css (raíz .scm); sin colores en este archivo: todo lleva clases y variables de la gama.
// Juegos HTML con el contrato de siempre, sin avisos de acierto mientras se juega (sirven en las evaluaciones).
//
// ── El mapa ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   SCM.carta(o) → SVG (texto).   SCM.monta(host, o) → mapa vivo { el, svg, camara, clase, pinta, pon, aMapa, enPunto, cerca,
//     elige, destroy }.   o = {
//     base: 'colombia' | 'mundo',
//     caja: [x, y, w, h] | 'Caribe' | 'Andina' | 'Pacífica' | 'Orinoquía' | 'Amazonía' | 'Insular' (Colombia)
//           | 'suramerica' | 'america' | 'norteamerica' | 'caribe' | 'europa' | 'africa' | 'asia' | 'oceania' | 'oriente' (mundo)
//           | id | [ids]   (se encuadran esos territorios),
//     relieve (true en Colombia), rios (true en Colombia), capitales: true | 'nombres', regiones (Colombia por región natural),
//     rotulos: true | false, nombres: [ids] (rótulos que salen siempre, con línea guía si no caben), mares (true),
//     rosa (true), escala (true en Colombia), clases: { id: 'on' | 'k1'…'k6' | 'q1'…'q5' | 'atenua' | 'sel' },
//     marcas: [{ x, y | lon, lat | en: id o capital, t?, fecha?, icono?: 'batalla'|'ciudad'|'puerto'|'mina'|'cafe'|'barco'|
//              'bandera'|'estrella'|'fabrica'|'pueblo', k? }],
//     rutas: [{ por: [lugar], k?: 1|2|3, flecha?: true }]   (lugar = id | capital | [x, y] | { lon, lat }),
//     aspecto: ancho/alto del marco (por defecto el de la caja), ancho: px que se suponen al dibujar como texto (340) }
//   Estados por clase en cada territorio: .on (encendido), .k1…k6 (categorías), .q1…q5 (escala de un mapa temático), .sel,
//   .atenua. SCM.punto(base, lugar) → [x, y]; SCM.nombre(base, id) → nombre; SCM.cajaDe(base, caja) → [x, y, w, h].
//
// ── Los juegos ───────────────────────────────────────────────────────────────────────────────────────────────────────────
//   sc-ubica    { base, caja?, q?, fichas: [{ t, a: id | capital | [x, y] | { lon, lat }, radio? }], extra?: [{ t }], capas? }
//               state { en: [{ id, p } | null] }   (fichas y luego extra; las extra no tienen lugar y se quedan sin poner)
//   sc-pinta    { base, caja?, q?, cats: ['…'], meta: { id: cat }, fijos?: { id: cat }, capas? }      state { c: { id: índice } }
//   sc-ruta     { base, caja? (por defecto, todos los lugares), q?, lugares: [{ id, t, p?: [x, y] | en?: id o capital | lon, lat }], orden: [ids], extra?: [lugar] }
//               state { orden: [ids] }
//   sc-tematico { base, caja?, q?, titulo, fuente?, leyenda: [{ t, k }], datos: { id: k }, escala?: 'seq' | 'cat',
//                 afirma: [{ t, v: 'si' | 'no' | 'falso' }], cajas?: [3 rótulos]       state { en: [0 | 1 | 2 | -1] }
//               o bien cumple: [ids]  (tocar los territorios que cumplen q)                state { sel: [ids] }
//   capas = lo mismo que en o (relieve, rios, capitales, regiones, rotulos, marcas, rutas…).
//   Todos: errores [{ si, dice, ej }] sin la respuesta; respuesta(params) da la respuesta buena en texto corto.
const SCM = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const geo = () => (typeof SC_GEO !== 'undefined' ? SC_GEO : null);
  const r1 = v => Math.round(v * 10) / 10;

  // ── proyección del mundo (Equal Earth, la misma de tools/sc-geo.py) ───────────────────────────────────────────────────
  const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, MW = 1000;
  function pm(lon, lat) {
    const th = Math.asin(Math.sqrt(3) / 2 * Math.sin(lat * Math.PI / 180)), t2 = th * th, t6 = t2 * t2 * t2;
    const x = 2 * Math.sqrt(3) * (lon * Math.PI / 180) * Math.cos(th) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1));
    const y = th * (A1 + A2 * t2 + A3 * t6 + A4 * t6 * t2), s = MW / (2 * 2.7066);
    return [MW / 2 + x * s, 1.3173 * s - y * s];
  }
  const CONT = { 'North America': 'Norteamérica', 'South America': 'Suramérica', Europe: 'Europa', Asia: 'Asia', Africa: 'África', Oceania: 'Oceanía', 'Seven seas (open ocean)': 'Islas' };
  const REGIONES = ['Caribe', 'Andina', 'Pacífica', 'Orinoquía', 'Amazonía', 'Insular'];
  const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

  // ── las bases ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  const BASES = {};
  // Caja y área de un contorno (con sus huecos e islas), a partir de los números del path.
  function medida(d) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, area = 0;
    for (const sub of String(d).split(/(?=M)/)) {
      const n = (sub.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      let a = 0;
      for (let i = 0; i + 1 < n.length; i += 2) {
        const x = n[i], y = n[i + 1], xn = n[(i + 2) % n.length], yn = n[(i + 3) % n.length];
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        a += x * yn - xn * y;
      }
      area += Math.abs(a) / 2;
    }
    return { bb: [x0, y0, x1 - x0, y1 - y0], area };
  }
  function base(nombre) {
    const G = geo();
    nombre = nombre === 'mundo' ? 'mundo' : 'colombia';
    if (BASES[nombre]) return BASES[nombre];
    if (!G) return { id: nombre, w: 300, h: 412, ts: [], por: {}, vecinos: [], rios: [], capitales: [] };
    let B;
    if (nombre === 'colombia') {
      const C = G.colombia;
      B = { id: 'colombia', w: C.w, h: C.h, ts: C.deps.map(t => ({ id: t.id, n: t.n, r: t.r, d: t.d, c: t.c })), vecinos: C.vecinos, rios: C.rios,
        capitales: C.capitales, relieve: C.relieve, altura: C.altura, sai: C.sai, p: (lon, lat) => C.p(lon, lat), kmU: 111.2 / C.k };
    } else {
      const M = G.mundo;
      B = { id: 'mundo', w: M.w, h: M.h, ts: M.paises.map(t => ({ id: t.id, n: t.n, r: CONT[t.k] || t.k, d: t.d, c: t.c })), vecinos: [], rios: [], capitales: [], p: pm };
    }
    B.por = {};
    for (const t of B.ts) { Object.assign(t, medida(t.d)); B.por[t.id] = t; }
    return (BASES[nombre] = B);
  }
  const nombre = (b, id) => { const B = base(b); return B.por[id]?.n || (B.capitales.find(c => c.n === id) || {}).n || String(id ?? ''); };
  // Un lugar → punto del lienzo: id de territorio (su centro), capital, [x, y] o { lon, lat }.
  function punto(b, ref) {
    const B = base(b);
    if (ref == null) return null;
    if (Array.isArray(ref) && typeof ref[0] === 'number') return ref;
    if (typeof ref === 'object') {
      if (ref.p) return punto(b, ref.p);
      if (ref.en != null) return punto(b, ref.en);
      if (ref.dep != null) return punto(b, ref.dep);
      if (ref.lon != null) return B.p(ref.lon, ref.lat);
      if (ref.x != null) return [ref.x, ref.y];
      return null;
    }
    if (B.por[ref]) return B.por[ref].c;
    const cap = B.capitales.find(c => c.n === ref);
    return cap ? cap.p : null;
  }

  // ── cajas (lo que se ve) ──────────────────────────────────────────────────────────────────────────────────────────────
  const CAJAS_MUNDO = { suramerica: [-92, 14, -30, -57], america: [-170, 74, -30, -57], norteamerica: [-170, 74, -50, 8], caribe: [-92, 27, -58, 6],
    centroamerica: [-95, 24, -75, 6], europa: [-25, 71, 45, 34], africa: [-20, 38, 55, -36], asia: [25, 78, 150, -12], oceania: [105, 6, 180, -48],
    oriente: [24, 43, 66, 11], mundo: [-180, 84, 180, -60] };
  function cajaLonLat([lo0, la1, lo1, la0]) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
      const [x, y] = pm(lo0 + (lo1 - lo0) * i / 6, la0 + (la1 - la0) * j / 6);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return [x0, y0, x1 - x0, y1 - y0];
  }
  const union = bbs => { const x0 = Math.min(...bbs.map(b => b[0])), y0 = Math.min(...bbs.map(b => b[1])), x1 = Math.max(...bbs.map(b => b[0] + b[2])), y1 = Math.max(...bbs.map(b => b[1] + b[3])); return [x0, y0, x1 - x0, y1 - y0]; };
  const holgura = (c, k = 0.12) => [c[0] - c[2] * k, c[1] - c[3] * k, c[2] * (1 + 2 * k), c[3] * (1 + 2 * k)];
  function cajaDe(b, c) {
    const B = base(b), todo = [0, 0, B.w, B.h];
    if (c == null || c === 'colombia' || c === 'mundo' || c === 'todo') return B.id === 'mundo' && c !== 'todo' ? cajaLonLat(CAJAS_MUNDO.mundo) : todo;
    if (Array.isArray(c) && c.length === 4 && c.every(v => typeof v === 'number')) return c;
    if (typeof c === 'string' && B.id === 'mundo' && CAJAS_MUNDO[slug(c).replace(/-/g, '')]) return cajaLonLat(CAJAS_MUNDO[slug(c).replace(/-/g, '')]);
    if (typeof c === 'string' && B.id === 'colombia' && REGIONES.includes(c)) {
      if (c === 'Insular') return holgura(B.sai, 0.05);
      return holgura(union(B.ts.filter(t => t.r === c && t.id !== 'CO-SAP').map(t => t.bb)), 0.08);
    }
    const ids = [].concat(c).filter(id => B.por[id]);
    if (ids.length) return holgura(union(ids.map(id => B.por[id].bb)), ids.length === 1 ? 0.6 : 0.15);
    const pts = [].concat(c).map(x => punto(b, x)).filter(Boolean);
    if (pts.length) return holgura(union(pts.map(p => [p[0], p[1], 0, 0])), 0.5);
    return todo;
  }
  // Ajusta una caja a una proporción (ancho/alto) sin cortar lo pedido, con un mínimo para no acercar de más.
  function ajusta(B, c, ar) {
    let [x, y, w, h] = c;
    const min = B.w * (B.id === 'mundo' ? 0.06 : 0.1);
    if (w < min) { x -= (min - w) / 2; w = min; }
    if (h < min / (ar || 1)) { y -= (min / (ar || 1) - h) / 2; h = min / (ar || 1); }
    if (!ar) ar = Math.max(0.72, Math.min(1.75, w / h));
    if (w / h < ar) { const nw = h * ar; x -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y -= (nh - h) / 2; h = nh; }
    return [r1(x), r1(y), r1(w), r1(h)];
  }

  // ── iconos de las marcas (24 × 24, de trazo) ─────────────────────────────────────────────────────────────────────────
  const ICONOS = {
    batalla: 'M5 5l14 14M19 5L5 19M4 8l4-4M16 4l4 4M4 16l4 4M20 16l-4 4', ciudad: 'M4 20V10l5-3v13M9 20V5l6 3v12M15 20v-8l5 2v6M3 20h18',
    puerto: 'M12 4v16M8 8h8M5 13a7 7 0 0 0 14 0M12 4a1.5 1.5 0 1 0 0 .1', mina: 'M4 20l7-12M14 4l6 6-3 3-6-6zM3 20h8',
    cafe: 'M12 3c-4 3-4 15 0 18M12 3c4 3 4 15 0 18M7 7c3 1 7 1 10 0', barco: 'M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6', bandera: 'M5 21V4M5 4h12l-3 4 3 4H5',
    estrella: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z', fabrica: 'M3 20V11l5 3v-3l5 3V6h4v14zM3 20h18', pueblo: 'M4 12l8-7 8 7M6 10v10h12V10M10 20v-5h4v5',
  };

  // ── el dibujo ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  let serie = 0;
  const opciones = o => {
    const col = (o.base || 'colombia') !== 'mundo';
    return { relieve: col, rios: col, capitales: false, regiones: false, rotulos: true, mares: true, rosa: true, escala: col, ...o };
  };
  // Lo fijo del mapa (mar, costa, territorios, relieve, ríos). Las capas que dependen del acercamiento van en «din».
  function fijo(B, o, P) {
    const vbFull = [-B.w, -B.h, B.w * 3, B.h * 3];
    const defs = [];
    defs.push(`<linearGradient id="${P}-mar" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" class="scm-mar0"/><stop offset="1" class="scm-mar1"/></linearGradient>`);
    defs.push(`<g id="${P}-tierra">${B.ts.map(t => `<path id="${P}-t-${t.id}" d="${t.d}"/>`).join('')}</g>`);
    // Un clipPath no acepta <use> de un grupo: va un <use> por contorno.
    const usos = B.ts.map(t => `<use href="#${P}-t-${t.id}"/>`).join('');
    defs.push(`<clipPath id="${P}-ct">${usos}</clipPath>`);
    if (B.vecinos.length) defs.push(`<g id="${P}-vec">${B.vecinos.map((v, i) => `<path id="${P}-v-${i}" d="${v.d}"/>`).join('')}</g><clipPath id="${P}-cv">${usos}${B.vecinos.map((_, i) => `<use href="#${P}-v-${i}"/>`).join('')}</clipPath>`);
    if (o.relieve && B.altura) {
      defs.push(`<filter id="${P}-alt" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="a"/>`
        + `<feComponentTransfer in="a" result="b"><feFuncA type="gamma" amplitude="1" exponent="1.5" offset="0"/></feComponentTransfer><feFlood class="scm-alt-tinta"/><feComposite in2="b" operator="in"/></filter>`);
    }
    let h = `<defs>${defs.join('')}</defs>`;
    h += `<rect class="scm-mar" x="${vbFull[0]}" y="${vbFull[1]}" width="${vbFull[2]}" height="${vbFull[3]}" fill="url(#${P}-mar)"/>`;
    if (B.id === 'mundo') {   // retícula de meridianos y paralelos cada 30°
      const ls = [];
      for (let lon = -180; lon <= 180; lon += 30) ls.push('M' + Array.from({ length: 19 }, (_, i) => pm(lon, -60 + i * (144 / 18)).map(r1).join(',')).join('L'));
      for (let lat = -60; lat <= 60; lat += 30) ls.push('M' + Array.from({ length: 37 }, (_, i) => pm(-180 + i * 10, lat).map(r1).join(',')).join('L'));
      h += `<path class="scm-grat" d="${ls.join('')}"/>`;
    }
    if (B.sai) h += `<rect class="scm-recuadro" x="${B.sai[0]}" y="${B.sai[1]}" width="${B.sai[2]}" height="${B.sai[3]}" rx="2"/>`;
    // Costa doble: dos trazos del mar claro por fuera de la tierra (los cubre el relleno por dentro).
    const costa = `<use href="#${P}-tierra"/>${B.vecinos.length ? `<use href="#${P}-vec"/>` : ''}`;
    h += `<g class="scm-costa2">${costa}</g><g class="scm-costa1">${costa}</g>`;
    if (B.vecinos.length) h += `<g class="scm-vecinos">${B.vecinos.map(v => `<path d="${v.d}" data-vec="${v.id}"/>`).join('')}</g>`;
    const cls = o.clases || {};
    const reg = t => (o.regiones && t.r ? ` r-${slug(t.r)}` : '');
    h += `<g class="scm-ts">${B.ts.map(t => `<use href="#${P}-t-${t.id}" data-id="${t.id}" class="scm-t${reg(t)}${cls[t.id] ? ` ${cls[t.id]}` : ''}"/>`).join('')}</g>`;
    if (o.relieve && B.altura) h += `<image class="scm-altura" href="${B.altura}" x="0" y="0" width="${B.w}" height="${B.h}" preserveAspectRatio="none" filter="url(#${P}-alt)" clip-path="url(#${P}-ct)"/>`;
    if (o.relieve && B.relieve) h += `<image class="scm-relieve" href="${B.relieve}" x="0" y="0" width="${B.w}" height="${B.h}" preserveAspectRatio="none" clip-path="url(#${P}-cv)"/>`;
    h += `<g class="scm-bordes">${B.ts.map(t => `<use href="#${P}-t-${t.id}" data-id="${t.id}" class="scm-b${cls[t.id] ? ` ${cls[t.id]}` : ''}"/>`).join('')}</g>`;
    if (B.vecinos.length) h += `<g class="scm-vborde">${B.vecinos.map(v => `<path d="${v.d}"/>`).join('')}</g>`;
    if (o.rios && B.rios.length) h += `<g class="scm-rios">${B.rios.map(r => `<path d="${r.d}"><title>${esc(r.n)}</title></path>`).join('')}</g>`;
    return h;
  }

  // Rótulos sin pisarse: primero los forzados, luego los grandes; un nombre que no cabe en su territorio no sale (sale al acercar).
  function rotulos(B, vb, u, o) {
    const out = [], puestos = [], fs = (B.id === 'mundo' ? 11 : 10.5) * u;
    const choca = (r, pad = 2 * u) => puestos.some(q => r[0] < q[0] + q[2] + pad && r[0] + r[2] + pad > q[0] && r[1] < q[1] + q[3] + pad && r[1] + r[3] + pad > q[1]);
    const dentro = (x, y) => x > vb[0] && x < vb[0] + vb[2] && y > vb[1] && y < vb[1] + vb[3];
    const lineas = n => { if (n.length <= 11 || !/\s/.test(n)) return [n]; const ws = n.split(' '); let best = [n], bd = Infinity; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), d = Math.max(a.length, b.length); if (d < bd) { bd = d; best = [a, b]; } } return best; };
    const caja = (x, y, ls) => { const w = Math.max(...ls.map(l => l.length)) * fs * 0.56, h = ls.length * fs * 1.08; return [x - w / 2, y - h / 2, w, h]; };
    const txt = (x, y, ls, cls = '') => `<text class="scm-rot${cls}" x="${r1(x)}" y="${r1(y - (ls.length - 1) * fs * 0.54)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.32 * 100) / 100}px">${ls.map((l, i) => `<tspan x="${r1(x)}" dy="${i ? r1(fs * 1.08 * 100) / 100 : 0}">${esc(l)}</tspan>`).join('')}</text>`;
    // Las cosas ya dibujadas (marcas, lugares) ocupan sitio.
    (o.ocupa || []).forEach(r => puestos.push(r));
    const forz = new Set(o.nombres || []);
    const lista = B.ts.filter(t => dentro(t.c[0], t.c[1]) && (o.sai !== false || t.id !== 'CO-SAP')).sort((a, b) => (forz.has(b.id) - forz.has(a.id)) || b.area - a.area);
    for (const t of lista) {
      const n = B.id === 'colombia' && t.id === 'CO-SAP' ? 'San Andrés' : t.n, ls = lineas(n), r = caja(t.c[0], t.c[1], ls);
      const cabe = r[2] <= t.bb[2] * 1.1 && r[3] <= t.bb[3] * 1.05;
      if (forz.has(t.id)) {
        if (cabe && !choca(r)) { puestos.push(r); out.push(txt(t.c[0], t.c[1], ls, ' f')); continue; }
        // Fuera de su territorio, con una línea guía.
        const d = Math.max(t.bb[2], t.bb[3]) / 2 + 14 * u;
        for (const [dx, dy] of [[1, -0.6], [-1, -0.6], [1, 0.6], [-1, 0.6], [0, -1], [0, 1]]) {
          const x = t.c[0] + dx * d, y = t.c[1] + dy * d, q = caja(x, y, ls);
          if (!choca(q) && dentro(x, y)) {
            puestos.push(q);
            out.push(`<path class="scm-guia" d="M${r1(t.c[0])},${r1(t.c[1])}L${r1(x - Math.sign(dx) * q[2] / 2)},${r1(y)}"/>` + txt(x, y, ls, ' f'));
            break;
          }
        }
        continue;
      }
      if (o.rotulos === false || !cabe || choca(r)) continue;
      puestos.push(r); out.push(txt(t.c[0], t.c[1], ls));
    }
    return out.join('');
  }
  function mares(B, u) {
    const fs = 10 * u, t = (x, y, s, rot = 0) => `<text class="scm-agua" x="${r1(x)}" y="${r1(y)}" style="font-size:${r1(fs * 100) / 100}px"${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}>${esc(s)}</text>`;
    if (B.id === 'colombia') return t(...B.p(-75.2, 12.35), 'Mar Caribe') + t(...B.p(-78.5, 3.2), 'Océano Pacífico', -62);
    return t(...pm(-38, 22), 'Océano Atlántico') + t(...pm(-128, 6), 'Océano Pacífico') + t(...pm(78, -22), 'Océano Índico');
  }
  function rosa(vb, u) {
    const s = 16 * u, x = vb[0] + vb[2] - s * 1.4, y = vb[1] + s * 1.6;
    return `<g class="scm-rosa" transform="translate(${r1(x)} ${r1(y)}) scale(${r1(s / 10 * 1000) / 1000})"><circle r="8.5" class="scm-rosa-aro"/><path d="M0-9L2.4 0H-2.4Z" class="scm-rosa-n"/><path d="M0 9L2.4 0H-2.4Z" class="scm-rosa-s"/><path d="M-6 0H6" class="scm-rosa-l"/><text y="-11" font-size="7.5" class="scm-rosa-t">N</text></g>`;
  }
  function escalaG(B, vb, u) {
    if (!B.kmU) return '';
    const anchoKm = vb[2] * B.kmU * 0.28, pasos = [25, 50, 100, 200, 300, 500], km = pasos.reduce((a, p) => (p <= anchoKm ? p : a), 25), w = km / B.kmU;
    const x = vb[0] + 12 * u, y = vb[1] + vb[3] - 12 * u, fs = 9.5 * u;
    return `<g class="scm-escala"><rect x="${r1(x)}" y="${r1(y - 3 * u)}" width="${r1(w / 2)}" height="${r1(3 * u)}" class="a"/><rect x="${r1(x + w / 2)}" y="${r1(y - 3 * u)}" width="${r1(w / 2)}" height="${r1(3 * u)}" class="b"/>`
      + `<text x="${r1(x)}" y="${r1(y - 6 * u)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.3 * 100) / 100}px">0</text><text x="${r1(x + w)}" y="${r1(y - 6 * u)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.3 * 100) / 100}px" text-anchor="middle">${km} km</text></g>`;
  }
  // Curva suave por puntos (Catmull-Rom).
  function curva(pts) {
    if (pts.length < 2) return '';
    let d = `M${pts[0].map(r1).join(',')}`;
    if (pts.length === 2) {   // un tramo: un arco suave
      const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
      return `${d}Q${r1(mx - dy * 0.14)},${r1(my + dx * 0.14)} ${b.map(r1).join(',')}`;
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)},${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)},${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2.map(r1).join(',')}`;
    }
    return d;
  }
  // Punta de flecha en p, mirando de q a p.
  const punta = (p, q, u, cls = '') => { const a = Math.atan2(p[1] - q[1], p[0] - q[0]), s = 6 * u, f = (k, l) => `${r1(p[0] + Math.cos(a + k) * l)},${r1(p[1] + Math.sin(a + k) * l)}`; return `<path class="scm-punta${cls}" d="M${f(0, s * 0.4)}L${f(2.6, s)}L${f(-2.6, s)}Z"/>`; };
  function rutaSVG(B, ruta, u, nueva) {
    const pts = (ruta.por || ruta).map(x => punto(B.id, x)).filter(Boolean);
    if (pts.length < 2) return '';
    const d = curva(pts), k = ruta.k || 1;
    // La punta va al final, mirando por donde llega la curva (un punto un poco antes en la misma curva).
    const a = pts[pts.length - 2], b = pts[pts.length - 1];
    const q = pts.length === 2 ? [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.14, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.14] : a;
    return `<g class="scm-ruta k${k}${nueva ? ' nueva' : ''}"><path class="scm-ruta-halo" d="${d}"/><path class="scm-ruta-l" d="${d}" pathLength="1"/>${ruta.flecha === false ? '' : punta(b, q, u)}</g>`;
  }
  function marcaSVG(B, m, u, nueva) {
    const p = punto(B.id, m);
    if (!p) return '';
    const s = 1.1 * u, ico = ICONOS[m.icono];
    const pin = ico
      ? `<g class="scm-pin${m.k ? ` k${m.k}` : ''}" transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${r1(s * 1000) / 1000})"><path class="scm-pin-gota" d="M0 0C-3 -6 -9 -9 -9 -16a9 9 0 0 1 18 0c0 7-6 10-9 16z"/><g transform="translate(-6 -22) scale(.5)"><path class="scm-pin-ico" d="${ico}"/></g></g>`
      : `<circle class="scm-punto${m.k ? ` k${m.k}` : ''}" cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(4 * u * 100) / 100}"/>`;
    const fs = 10.5 * u, dy = ico ? -27 * u : -7 * u;
    const t = m.t ? `<text class="scm-rot m" x="${r1(p[0])}" y="${r1(p[1] + dy)}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.34 * 100) / 100}px">${esc(m.t)}</text>` : '';
    const f = m.fecha ? `<g class="scm-fecha"><rect x="${r1(p[0] - String(m.fecha).length * fs * 0.33 - 3 * u)}" y="${r1(p[1] + dy - fs * 2.2)}" width="${r1(String(m.fecha).length * fs * 0.66 + 6 * u)}" height="${r1(fs * 1.3)}" rx="${r1(fs * 0.4)}"/><text x="${r1(p[0])}" y="${r1(p[1] + dy - fs * 1.2)}" style="font-size:${r1(fs * 0.86 * 100) / 100}px">${esc(m.fecha)}</text></g>` : '';
    return `<g class="scm-marca${nueva ? ' nueva' : ''}">${pin}${t}${f}</g>`;
  }
  // El recuadro de San Andrés solo tiene sentido con el país entero a la vista (o al mirar la región Insular).
  const conRecuadro = (B, vb) => !!B.sai && (vb[2] >= B.w * 0.75 || (vb[0] < B.sai[0] + B.sai[2] && vb[1] < B.sai[1] + B.sai[3] && vb[2] < B.sai[2] * 2.5));
  const enRecuadro = (B, q) => !!B.sai && q[0] >= B.sai[0] && q[0] <= B.sai[0] + B.sai[2] && q[1] >= B.sai[1] && q[1] <= B.sai[1] + B.sai[3];
  // Lo que cambia con el acercamiento: capitales, rutas, marcas, rótulos, mares, rosa y escala.
  function capaDin(B, o, vb, u, extra = {}) {
    let h = '';
    const sai = conRecuadro(B, vb);
    if (o.mares) h += mares(B, u);
    if (o.capitales && B.capitales.length) {
      const caps = B.capitales.filter(c => sai || !enRecuadro(B, c.p));
      h += caps.map(c => (c.k === 0
        ? `<g class="scm-cap0"><circle cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(4.2 * u * 100) / 100}"/><circle cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(1.8 * u * 100) / 100}" class="c"/></g>`
        : `<circle class="scm-cap" cx="${c.p[0]}" cy="${c.p[1]}" r="${r1(2.2 * u * 100) / 100}"/>`)).join('');
      if (o.capitales === 'nombres') h += caps.map(c => `<text class="scm-rot c" x="${r1(c.p[0] + 4 * u)}" y="${r1(c.p[1] + 3.2 * u)}" style="font-size:${r1(9.5 * u * 100) / 100}px;stroke-width:${r1(3 * u * 100) / 100}px">${esc(c.n)}</text>`).join('');
    }
    const nuevas = extra.nuevas || {};
    (o.rutas || []).forEach((r, i) => { h += rutaSVG(B, r, u, nuevas.rutas?.includes(i)); });
    if (extra.antes) h += extra.antes(u);
    const ocupa = [];
    (o.marcas || []).forEach((m, i) => {
      h += marcaSVG(B, m, u, nuevas.marcas?.includes(i));
      const p = punto(B.id, m);
      if (p && m.t) ocupa.push([p[0] - m.t.length * 3 * u, p[1] - (m.icono ? 34 : 14) * u, m.t.length * 6 * u, 12 * u]);
    });
    if (o.rotulos !== false || (o.nombres || []).length) h += rotulos(B, vb, u, { ...o, sai, ocupa: [...ocupa, ...(extra.ocupa ? extra.ocupa(u) : [])] });
    if (extra.despues) h += extra.despues(u);
    if (o.rosa) h += rosa(vb, u);
    if (o.escala) h += escalaG(B, vb, u);
    return h;
  }

  function carta(o = {}) {
    o = opciones(o);
    const B = base(o.base), P = `scm${++serie}`, vb = ajusta(B, cajaDe(B.id, o.caja), o.aspecto), u = vb[2] / (o.ancho || 340);
    const pintado = !!o.regiones || Object.values(o.clases || {}).some(c => /[kq]\d/.test(c));
    return `<svg class="scm-svg${B.sai && !conRecuadro(B, vb) ? ' sin-sai' : ''}${pintado ? ' pintado' : ''}" viewBox="${vb.join(' ')}" role="img" aria-label="${esc(o.alt || (B.id === 'mundo' ? 'Mapa del mundo' : 'Mapa de Colombia'))}" data-base="${B.id}">${fijo(B, o, P)}<g class="scm-din">${capaDin(B, o, vb, u)}</g></svg>`;
  }

  // ── el mapa vivo ──────────────────────────────────────────────────────────────────────────────────────────────────────
  const quieto = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function monta(host, o0 = {}) {
    let o = opciones(o0);
    const B = base(o.base), P = `scm${++serie}`;
    const c0 = cajaDe(B.id, o.caja), ar = o.aspecto || Math.max(0.72, Math.min(1.75, c0[2] / c0[3]));
    let vb = ajusta(B, c0, ar), anim = 0, extra = {};
    const el = document.createElement('div');
    el.className = 'scm-mapa';
    el.style.setProperty('--scm-ar', String(r1(ar * 1000) / 1000));
    el.innerHTML = `<svg class="scm-svg" viewBox="${vb.join(' ')}" role="img" aria-label="${esc(o.alt || (B.id === 'mundo' ? 'Mapa del mundo' : 'Mapa de Colombia'))}" data-base="${B.id}">${fijo(B, o, P)}<g class="scm-din"></g></svg>`;
    host.appendChild(el);
    const svg = el.firstChild, din = svg.querySelector('.scm-din');
    svg.classList.toggle('pintado', !!o.regiones || Object.values(o.clases || {}).some(c => /[kq]\d/.test(c)));
    const ancho = () => svg.clientWidth || svg.getBoundingClientRect().width || o.ancho || 340;
    const u = () => vb[2] / ancho();
    const dib = (nuevas) => { svg.classList.toggle('sin-sai', !!B.sai && !conRecuadro(B, vb)); din.innerHTML = capaDin(B, o, vb, u(), { ...extra, nuevas }); };
    const fija = v => { vb = v; svg.setAttribute('viewBox', v.map(r1).join(' ')); };
    const tPath = id => svg.querySelector(`#${P}-t-${CSS.escape(id)}`);
    const api = {
      el, svg, B, P,
      get vb() { return vb; },
      opciones: () => o,
      // Cambia capas u opciones (marcas, rutas, nombres…) y redibuja lo que depende de ellas.
      pon(cambios, nuevas) { o = { ...o, ...cambios }; dib(nuevas); },
      extra(e) { extra = e || {}; dib(); },
      dib,
      // Mueve la cámara a una caja con un recorrido suave (con «reducir movimiento», salta).
      camara(caja, ms = 1100, done) {
        cancelAnimationFrame(anim);
        const v1 = ajusta(B, cajaDe(B.id, caja), ar), v0 = vb.slice();
        if (quieto() || !ms || typeof requestAnimationFrame !== 'function') { fija(v1); dib(); done?.(); return () => {}; }
        let t0 = 0;
        const paso = t => {
          t0 ||= t;
          const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
          fija(v0.map((a, i) => a + (v1[i] - a) * e));
          if (k < 1) anim = requestAnimationFrame(paso); else { dib(); done?.(); }
        };
        anim = requestAnimationFrame(paso);
        return () => cancelAnimationFrame(anim);
      },
      clase(id, cls, on = true) { svg.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach(x => x.classList.toggle(cls, on)); },
      limpia(re = /^(on|sel|mal|atenua|k\d|q\d)$/) { svg.querySelectorAll('[data-id]').forEach(x => [...x.classList].forEach(c => re.test(c) && x.classList.remove(c))); },
      // Pinta varios a la vez: { id: 'k1' | 'on' | … }, quitando las clases de estado anteriores.
      pinta(mapa) {
        api.limpia();
        for (const [id, c] of Object.entries(mapa || {})) String(c).split(/\s+/).filter(Boolean).forEach(k => api.clase(id, k));
        svg.classList.toggle('pintado', !!o.regiones || Object.values(mapa || {}).some(c => /[kq]\d/.test(c)));   // con colores, las alturas se apagan
      },
      // Coordenadas del lienzo desde las del dedo (el marco y la caja tienen la misma proporción).
      aMapa(cx, cy) { const r = svg.getBoundingClientRect(); return [vb[0] + (cx - r.left) / r.width * vb[2], vb[1] + (cy - r.top) / r.height * vb[3]]; },
      aPantalla(x, y) { const r = svg.getBoundingClientRect(); return [r.left + (x - vb[0]) / vb[2] * r.width, r.top + (y - vb[1]) / vb[3] * r.height]; },
      enPunto(x, y) {
        const pt = typeof DOMPoint === 'function' ? new DOMPoint(x, y) : { x, y };
        const sinSai = svg.classList.contains('sin-sai');
        for (const t of B.ts) {
          if (sinSai && t.id === 'CO-SAP') continue;
          const [bx, by, bw, bh] = t.bb;
          if (x < bx || x > bx + bw || y < by || y > by + bh) continue;
          const pa = tPath(t.id);
          try { if (pa?.isPointInFill(pt)) return t.id; } catch (_) { /* navegador viejo */ }
        }
        return null;
      },
      // Territorios a menos de rpx píxeles del punto (el de debajo primero).
      cerca(x, y, rpx = 14) {
        const r = rpx * u(), vistos = [], debajo = api.enPunto(x, y);
        if (debajo) vistos.push(debajo);
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4, id = api.enPunto(x + Math.cos(a) * r, y + Math.sin(a) * r);
          if (id && !vistos.includes(id)) vistos.push(id);
        }
        return vistos;
      },
      chico: id => { const t = B.por[id]; return !t || Math.min(t.bb[2], t.bb[3]) / u() < 26; },
      destroy() { cancelAnimationFrame(anim); el.remove(); },
    };
    dib();
    // Al cambiar el ancho, los rótulos se recalculan con su tamaño en pantalla.
    let ro = null, w0 = 0;
    if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(() => { const w = ancho(); if (Math.abs(w - w0) > 4) { w0 = w; dib(); } }); ro.observe(svg); }
    const d0 = api.destroy; api.destroy = () => { ro?.disconnect(); d0(); };
    return api;
  }

  // ── tocar un territorio en el celular: lupa al arrastrar y elección cuando hay varios pequeños ─────────────────────────
  // Lupa: un círculo sobre el dedo con el mapa aumentado y una cruz; dice el nombre de lo que hay debajo.
  function lupa(m) {
    let el = null, clon = null, rot = null;
    return {
      ver(cx, cy) {
        const [x, y] = m.aMapa(cx, cy), zk1 = typeof zk === 'function' ? zk() : 1;
        if (!el) {
          el = document.createElement('div'); el.className = 'scm-lupa'; el.setAttribute('aria-hidden', 'true');
          clon = m.svg.cloneNode(true); clon.removeAttribute('role'); clon.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
          // El clon usa las definiciones del original (mismos ids): solo le faltan los <defs>, que se quedan.
          el.appendChild(clon); rot = document.createElement('span'); rot.className = 'scm-lupa-n'; el.appendChild(rot);
          document.body.appendChild(el);
        }
        const R = (m.vb[2] / (m.svg.clientWidth || 340)) * 30;   // 60 px de diámetro de mapa en 120 px de lupa: ×2
        clon.setAttribute('viewBox', `${r1(x - R)} ${r1(y - R)} ${r1(2 * R)} ${r1(2 * R)}`);
        const arriba = cy / zk1 > 150;
        el.style.left = `${cx / zk1}px`; el.style.top = `${cy / zk1 + (arriba ? -96 : 96)}px`;
        const id = m.enPunto(x, y); rot.textContent = id ? nombre(m.B.id, id) : '';
        rot.hidden = !id;
        return id;
      },
      quita() { el?.remove(); el = null; clon = null; },
    };
  }
  // Elección entre territorios cercanos (botones de 44 px) cuando el toque cae sobre algo pequeño.
  function eleccion(m, cx, cy, ids, cb) {
    m.el.querySelector('.scm-elige')?.remove();
    const r = m.el.getBoundingClientRect(), zk1 = typeof zk === 'function' ? zk() : 1;
    const box = document.createElement('div');
    box.className = 'scm-elige'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '¿Cuál quisiste tocar?');
    box.innerHTML = `<span class="scm-elige-t">¿Cuál?</span>${ids.slice(0, 6).map(id => `<button type="button" data-elige="${esc(id)}">${esc(nombre(m.B.id, id))}</button>`).join('')}<button type="button" class="scm-elige-x" data-elige="" aria-label="Cerrar">×</button>`;
    m.el.appendChild(box);
    const bw = box.offsetWidth || 180, bh = box.offsetHeight || 120;
    const x = Math.max(4, Math.min((cx - r.left) / zk1 - bw / 2, r.width / zk1 - bw - 4)), y = Math.max(4, Math.min((cy - r.top) / zk1 + 14, r.height / zk1 - bh - 4));
    box.style.left = `${x}px`; box.style.top = `${y}px`;
    box.querySelector('button')?.focus?.({ preventScroll: true });
    box.onclick = e => { const b = e.target.closest('[data-elige]'); if (!b) return; e.stopPropagation(); box.remove(); if (b.dataset.elige) cb(b.dataset.elige); };
  }
  // Escucha toques y arrastres sobre el mapa: cb(id, [x, y]) con el territorio elegido (o null) y el punto del lienzo.
  //   o.solo: ids que se pueden elegir (los demás no cuentan); o.punto: también avisa toques en el mar (id null).
  function escucha(m, cb, o = {}) {
    const lu = lupa(m);
    let d = null, recien = false;
    const vale = id => id && (!o.solo || o.solo.includes(id));
    const down = e => { if (m.el.dataset.lock || (e.button != null && e.button > 0) || e.target.closest('.scm-elige')) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, mov: false }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) { d.mov = true; try { m.svg.setPointerCapture(d.id); } catch (_) { /* sin captura */ } }
      if (!d.mov) return;
      e.preventDefault(); lu.ver(e.clientX, e.clientY);
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null; lu.quita();
      if (e.type === 'pointercancel') return;
      const p = m.aMapa(e.clientX, e.clientY);
      recien = true; setTimeout(() => { recien = false; }, 60);
      if (was.mov) { const id = m.enPunto(...p); if (vale(id)) cb(id, p); else if (o.punto) cb(null, p); return; }
      const ids = m.cerca(p[0], p[1], 15).filter(vale);
      if (!ids.length) { if (o.punto) cb(null, p); return; }
      const debajo = m.enPunto(...p);
      if (ids.length === 1 || (vale(debajo) && !ids.some(m.chico))) cb(vale(debajo) ? debajo : ids[0], p);
      else eleccion(m, e.clientX, e.clientY, ids, id => cb(id, B_centro(m, id)));
    };
    const key = e => { const t = e.target.closest?.('[data-id].scm-t'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const id = t.dataset.id; if (vale(id)) cb(id, B_centro(m, id)); } };
    m.svg.addEventListener('pointerdown', down); m.svg.addEventListener('pointermove', move); m.svg.addEventListener('pointerup', up); m.svg.addEventListener('pointercancel', up);
    m.svg.addEventListener('keydown', key);
    // Con teclado: los territorios que se pueden elegir reciben el foco.
    m.svg.querySelectorAll('.scm-t').forEach(t => { if (vale(t.dataset.id)) { t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button'); t.setAttribute('aria-label', nombre(m.B.id, t.dataset.id)); } });
    return { recien: () => recien, lupa: lu, quita() { lu.quita(); m.svg.removeEventListener('pointerdown', down); m.svg.removeEventListener('pointermove', move); m.svg.removeEventListener('pointerup', up); m.svg.removeEventListener('pointercancel', up); m.svg.removeEventListener('keydown', key); } };
  }
  const B_centro = (m, id) => m.B.por[id]?.c || null;

  // ── piezas comunes de los juegos ──────────────────────────────────────────────────────────────────────────────────────
  const caja = (host, cls) => { const b = document.createElement('div'); b.className = `scm ${cls}`; host.appendChild(b); return b; };
  const pregunta = q => (q ? `<p class="scm-q">${fmt(q)}</p>` : '');
  const capasDe = p => ({ base: p.base, caja: p.caja, ...(p.capas || {}) });
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const semilla = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return h >>> 0; };
  function mezcla(n, sem) {
    let s = (sem >>> 0) || 1;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift());
    return a;
  }
  // Arrastre de fichas HTML (data-ficha) con fantasma; soltar(i, cx, cy) decide dónde cayó. Al pasar sobre el mapa, sobre(cx, cy).
  function arrastre(b, soltar, sobre, fuera) {
    let d = null, recien = false;
    const down = e => { const fi = e.target.closest('[data-ficha]'); if (!fi || b.dataset.lock || (e.button != null && e.button > 0)) return; d = { fi, id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, g: null }; };
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        d.mov = true; d.g = d.fi.cloneNode(true); d.g.classList.add('scm-fantasma'); d.g.removeAttribute('data-ficha');
        document.body.appendChild(d.g); d.fi.classList.add('alzada');
        try { d.fi.setPointerCapture(d.id); } catch (_) { /* sin captura */ }
      }
      if (!d.mov) return;
      e.preventDefault();
      d.g.style.left = `${e.clientX / (typeof zk === 'function' ? zk() : 1)}px`; d.g.style.top = `${e.clientY / (typeof zk === 'function' ? zk() : 1)}px`;
      d.g.classList.toggle('sobre-mapa', !!sobre?.(e.clientX, e.clientY));
      const tt = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-meta]');
      b.querySelectorAll('.sobre').forEach(x => x !== tt && x.classList.remove('sobre'));
      if (tt && b.contains(tt)) tt.classList.add('sobre');
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      was.g?.remove(); was.fi.classList.remove('alzada'); b.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
      fuera?.();
      if (!was.mov || e.type === 'pointercancel') return;
      recien = true; setTimeout(() => { recien = false; }, 60);
      soltar(+was.fi.dataset.ficha, e.clientX, e.clientY);
    };
    b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    return { recien: () => recien, quita() { b.removeEventListener('pointerdown', down); b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', up); } };
  }
  const lista = xs => { const a = xs.filter(Boolean); return a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a.at(-1)}`; };

  // ── sc-ubica ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  // El destino de una ficha: { id } si es un territorio, { p, radio } si es un punto (capital, coordenadas).
  function destino(p, f) {
    const B = base(p.base);
    if (typeof f.a === 'string' && B.por[f.a]) return { id: f.a };
    const pt = punto(B.id, f.a);
    return { p: pt, radio: f.radio || p.radio || B.w * (B.id === 'mundo' ? 0.03 : 0.045) };
  }
  const bienPuesta = (p, f, e) => {
    if (!e) return false;
    const dd = destino(p, f);
    if (dd.id) return e.id === dd.id;
    return !!(dd.p && e.p && Math.hypot(e.p[0] - dd.p[0], e.p[1] - dd.p[1]) <= dd.radio);
  };
  const nomDestino = (p, f) => { const dd = destino(p, f); return dd.id ? nombre(p.base, dd.id) : (typeof f.a === 'string' ? f.a : f.lugar || 'su punto'); };
  const ubica = {
    grade(s, p) {
      const en = s?.en || [], n = p.fichas.length;
      const ok = p.fichas.every((f, i) => bienPuesta(p, f, en[i])) && (p.extra || []).every((_, j) => !en[n + j]);
      return { ok, solution: p.fichas.map(f => `${f.t} → ${nomDestino(p, f)}`).join('; ') };
    },
    solve: p => ({ en: [...p.fichas.map(f => { const dd = destino(p, f); return dd.id ? { id: dd.id, p: base(p.base).por[dd.id].c } : { id: null, p: dd.p }; }), ...(p.extra || []).map(() => null)] }),
    respuesta: p => lista(p.fichas.map(f => nomDestino(p, f))),
    errores: [
      { si: (s, p) => (p.extra || []).some((_, j) => s?.en?.[p.fichas.length + j]), dice: () => 'Una ficha que pusiste no tiene lugar en este mapa: no todo lo que aparece en la lista ocurre o se encuentra aquí. Devuélvela.', ej: p => ({ en: [...ubica.solve(p).en.slice(0, p.fichas.length), ...(p.extra || []).map((_, j) => (j === 0 ? { id: null, p: [10, 10] } : null))] }) },
      { si: (s, p) => p.fichas.some((f, i) => s?.en?.[i] && !bienPuesta(p, f, s.en[i])), dice: (s, p) => { const i = p.fichas.findIndex((f, k) => s.en[k] && !bienPuesta(p, f, s.en[k])); return `«${p.fichas[i].t}» quedó en otro lugar. Fíjate en lo que dice el mapa: la costa, las montañas, los ríos y los vecinos ayudan a ubicarse.`; }, ej: p => ({ en: p.fichas.map((f, i) => (i === 0 ? { id: '__otro', p: [-999, -999] } : ubica.solve(p).en[i])) }) },
      { si: (s, p) => p.fichas.some((_, i) => !s?.en?.[i]), dice: () => 'Todavía falta ubicar alguna ficha: arrástrala hasta su lugar en el mapa o tócala y luego toca el mapa.', ej: p => ({ en: p.fichas.map(() => null) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), fichas = [...p.fichas.map(f => f.t), ...(p.extra || []).map(f => f.t)], n = fichas.length;
      const orden = mezcla(n, semilla(fichas.join('|')));
      const st = { en: Array(n).fill(null) };
      let sel = null, locked = false;
      const b = caja(host, 'scm-ubica');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-lienzo"></div><div class="scm-banco" aria-label="Fichas"></div><ol class="scm-puestas" aria-label="Fichas puestas"></ol>`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p) });
      const banco = b.querySelector('.scm-banco'), puestas = b.querySelector('.scm-puestas');
      const num = i => st.en.slice(0, i + 1).filter(Boolean).length;
      const pinta = () => {
        m.limpia();
        st.en.forEach(e => { if (e?.id && B.por[e.id]) m.clase(e.id, locked ? 'on' : 'k1'); });
        // Las fichas puestas: alfileres numerados en el mapa.
        m.extra({
          antes: uu => st.en.map((e, i) => (e?.p ? `<g class="scm-ficha-pin${locked ? ' bien' : ''}" transform="translate(${r1(e.p[0])} ${r1(e.p[1])}) scale(${r1(uu * 1000) / 1000})"><path d="M0 0C-3-6-10-9-10-17a10 10 0 0 1 20 0c0 8-7 11-10 17z"/><text y="-13">${num(i)}</text></g>` : '')).join(''),
          ocupa: uu => st.en.filter(e => e?.p).map(e => [e.p[0] - 10 * uu, e.p[1] - 28 * uu, 20 * uu, 28 * uu]),
        });
        banco.innerHTML = orden.filter(i => !st.en[i]).map(i => `<button type="button" class="scm-ficha${sel === i ? ' sel' : ''}" data-ficha="${i}" aria-pressed="${sel === i}">${fmt(fichas[i])}</button>`).join('')
          || '<span class="scm-vacio">Todas las fichas están en el mapa.</span>';
        puestas.innerHTML = st.en.map((e, i) => (e ? `<li><button type="button" class="scm-puesta" data-ficha="${i}" data-quita="${i}"><b>${num(i)}</b><span>${fmt(fichas[i])}</span><small>${e.id && B.por[e.id] ? esc(B.por[e.id].n) : 'en el mapa'}</small></button></li>` : '')).join('');
        puestas.hidden = !st.en.some(Boolean);
        b.classList.toggle('lleva', sel != null);
        if (locked) b.dataset.lock = '1';
      };
      const listo = () => st.en.filter(Boolean).length >= p.fichas.length;
      const pon = (i, id, pt) => { st.en[i] = { id: id || null, p: pt }; sel = null; api.sfx?.tap?.(); pinta(); api.ready(listo()); };
      const sobreMapa = (cx, cy) => { const r = m.svg.getBoundingClientRect(); return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom; };
      const lu = lupa(m);
      const dr = arrastre(b, (i, cx, cy) => {
        if (locked) return;
        if (!sobreMapa(cx, cy)) { if (st.en[i] && !banco.contains(document.elementFromPoint(cx, cy))) return; st.en[i] = null; pinta(); api.ready(listo()); return; }
        const pt = m.aMapa(cx, cy); pon(i, m.enPunto(...pt), pt);
      }, (cx, cy) => { const s = sobreMapa(cx, cy); if (s) lu.ver(cx, cy); else lu.quita(); return s; }, () => lu.quita());
      const oye = escucha(m, (id, pt) => { if (locked || sel == null) return; pon(sel, id, pt || B.por[id]?.c); }, { punto: true });
      b.addEventListener('click', e => {
        if (locked || dr.recien()) return;
        const q = e.target.closest('[data-quita]');
        if (q) { st.en[+q.dataset.quita] = null; api.sfx?.tap?.(); pinta(); api.ready(listo()); return; }
        const fi = e.target.closest('.scm-banco [data-ficha]');
        if (fi) { const i = +fi.dataset.ficha; sel = sel === i ? null : i; pinta(); }
      });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => JSON.parse(JSON.stringify(st)),
        lock() { locked = true; sel = null; Object.assign(st, ubica.solve(p)); pinta(); },
        destroy() { dr.quita(); oye.quita(); lu.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: ubica.solve(p), mapa: m }),
      };
    },
  };

  // ── sc-pinta ──────────────────────────────────────────────────────────────────────────────────────────────────────────
  const metaIdx = p => Object.fromEntries(Object.entries(p.meta || {}).map(([id, c]) => [id, p.cats.indexOf(c)]));
  const pintaJ = {
    grade(s, p) {
      const c = s?.c || {}, M = metaIdx(p), fijos = p.fijos || {};
      // Cada territorio de la pregunta con su categoría, y nada pintado fuera de ella (los fijos ya vienen pintados).
      const ok = Object.entries(M).every(([id, k]) => c[id] === k) && Object.keys(c).every(id => c[id] == null || id in M || id in fijos);
      return { ok, solution: p.cats.filter(cat => Object.values(p.meta).includes(cat)).map(cat => `${cat}: ${lista(Object.keys(p.meta).filter(id => p.meta[id] === cat).map(id => nombre(p.base, id)))}`).join('; ') };
    },
    solve: p => ({ c: metaIdx(p) }),
    respuesta: p => { const ids = Object.keys(p.meta); return `${nombre(p.base, ids[0])} en ${p.meta[ids[0]]}`; },
    errores: [
      { si: (s, p) => { const M = metaIdx(p); return Object.entries(s?.c || {}).some(([id, k]) => id in M && k !== M[id]); }, dice: () => 'Hay territorios pintados con otra categoría. Vuelve a la leyenda: piensa qué tienen en común los que van juntos y busca dónde quedan en el mapa.', ej: p => { const M = metaIdx(p), id = Object.keys(M)[0]; return { c: { ...M, [id]: (M[id] + 1) % p.cats.length } }; } },
      { si: (s, p) => Object.keys(s?.c || {}).some(id => !(id in (p.meta || {})) && !(id in (p.fijos || {})) && s.c[id] != null), dice: () => 'Pintaste un territorio que no entra en ninguna categoría de esta pregunta. Usa el borrador para dejarlo sin color.', ej: p => ({ c: { ...metaIdx(p), __otro: 0 } }) },
      { si: (s, p) => Object.keys(p.meta || {}).some(id => (s?.c || {})[id] == null), dice: () => 'Faltan territorios por pintar: el contador de abajo dice cuántos van. Elige el color en la leyenda y toca cada uno.', ej: () => ({ c: {} }) },
    ],
    create(host, p, api) {
      const B = base(p.base), fijos = p.fijos || {}, M = metaIdx(p);
      const st = { c: {} };
      let pincel = 0, locked = false;
      const b = caja(host, 'scm-pinta');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-leyenda" role="radiogroup" aria-label="Colores">${p.cats.map((c, i) => `<button type="button" role="radio" class="scm-pincel" data-pincel="${i}"><i class="scm-mues k${i + 1}"></i>${esc(c)}</button>`).join('')}<button type="button" role="radio" class="scm-pincel borra" data-pincel="-1"><i class="scm-mues borra"></i>Borrador</button></div>
        <div class="scm-lienzo"></div><p class="scm-cuenta" aria-live="polite"></p>`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), relieve: p.capas?.relieve ?? B.id === 'colombia', rios: p.capas?.rios ?? false });
      const total = Object.keys(p.meta).length;
      const pinta = () => {
        const mapa = {};
        for (const [id, c] of Object.entries(fijos)) mapa[id] = `k${p.cats.indexOf(c) + 1} fijo`;
        for (const [id, k] of Object.entries(st.c)) if (k != null) mapa[id] = `k${k + 1}`;
        m.pinta(mapa);
        b.querySelectorAll('[data-pincel]').forEach(x => { const on = +x.dataset.pincel === pincel; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
        const n = Object.values(st.c).filter(k => k != null).length;
        b.querySelector('.scm-cuenta').textContent = `Pintados: ${n}${total ? ` · la pregunta tiene ${total}` : ''}`;
        if (locked) b.dataset.lock = '1';
      };
      const solo = B.ts.map(t => t.id).filter(id => !(id in fijos));
      const oye = escucha(m, id => {
        if (locked) return;
        if (pincel < 0 || st.c[id] === pincel) delete st.c[id]; else st.c[id] = pincel;
        api.sfx?.tap?.(); pinta(); api.ready(Object.keys(st.c).length > 0);
      }, { solo });
      b.addEventListener('click', e => { const x = e.target.closest('[data-pincel]'); if (x && !locked) { pincel = +x.dataset.pincel; pinta(); } });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ c: { ...st.c } }),
        lock() { locked = true; st.c = { ...M }; pinta(); },
        destroy() { oye.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: pintaJ.solve(p), mapa: m }),
      };
    },
  };

  // ── sc-ruta ───────────────────────────────────────────────────────────────────────────────────────────────────────────
  const lugaresDe = p => [...p.lugares, ...(p.extra || [])];
  const nomLugar = (p, id) => (lugaresDe(p).find(l => l.id === id) || {}).t || id;
  const rutaJ = {
    grade: (s, p) => ({ ok: igual(s?.orden || [], p.orden), solution: p.orden.map(id => nomLugar(p, id)).join(' → ') }),
    solve: p => ({ orden: [...p.orden] }),
    respuesta: p => p.orden.map(id => nomLugar(p, id)).join(' → '),
    errores: [
      { si: (s, p) => (s?.orden || []).length > 0 && s.orden[0] !== p.orden[0], dice: () => 'El recorrido no arranca donde empezó la historia. Relee el enunciado: ¿de dónde salieron primero?', ej: p => ({ orden: [...p.orden].reverse() }) },
      { si: (s, p) => (s?.orden || []).some(id => !p.orden.includes(id)), dice: () => 'Tu recorrido pasa por un lugar que no hace parte de esta historia. Deshaz ese tramo.', ej: p => ({ orden: [...p.orden, (p.extra || [])[0]?.id || '__otro'] }) },
      { si: (s, p) => (s?.orden || []).length > 0 && s.orden[0] === p.orden[0] && !igual(s.orden, p.orden) && s.orden.every(id => p.orden.includes(id)) && s.orden.length === p.orden.length, dice: () => 'Arrancas bien, pero el orden cambia en el camino. Ubica cada parada en el tiempo: ¿qué tuvo que pasar antes para llegar a la siguiente?', ej: p => ({ orden: [p.orden[0], ...p.orden.slice(1).reverse()] }) },
      { si: (s, p) => (s?.orden || []).length < p.orden.length && (s?.orden || []).every((id, i) => id === p.orden[i]), dice: () => 'El recorrido va bien pero se queda corto: faltan paradas por unir.', ej: p => ({ orden: p.orden.slice(0, 1) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), L = lugaresDe(p), pts = Object.fromEntries(L.map(l => [l.id, punto(B.id, l.p || l.en || l.dep || l)]));
      const st = { orden: [] };
      let locked = false, nueva = -1;
      const b = caja(host, 'scm-ruta');
      b.innerHTML = `${pregunta(p.q)}<div class="scm-lienzo"></div><div class="scm-acciones"><button type="button" class="scm-btn" data-acc="atras">Deshacer el último tramo</button><button type="button" class="scm-btn" data-acc="borra">Empezar de nuevo</button></div><ol class="scm-paradas" aria-label="Tu recorrido"></ol>`;
      // Sin caja, el mapa encuadra todos los lugares (también los que sobran).
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), caja: p.caja ?? Object.values(pts).filter(Boolean), rotulos: p.capas?.rotulos ?? false });
      // Rótulo de cada lugar a un lado, sin pisarse.
      const rotular = uu => {
        const ocup = [], out = [];
        for (const l of L) {
          const q = pts[l.id]; if (!q) continue;
          const fs = 11 * uu, w = String(l.t).length * fs * 0.56 + 4 * uu, h = fs * 1.2;
          const ops = [[10, 0, 'start'], [-10, 0, 'end'], [0, -13, 'middle'], [0, 17, 'middle']];
          let pick = ops[0];
          for (const o2 of ops) {
            const x = q[0] + o2[0] * uu - (o2[2] === 'end' ? w : o2[2] === 'middle' ? w / 2 : 0), y = q[1] + o2[1] * uu - h * 0.7;
            const r = [x, y, w, h];
            if (!ocup.some(z => r[0] < z[0] + z[2] && r[0] + r[2] > z[0] && r[1] < z[1] + z[3] && r[1] + r[3] > z[1])) { pick = o2; ocup.push(r); break; }
          }
          const k = st.orden.indexOf(l.id);
          out.push(`<text class="scm-rot l${k >= 0 ? ' en' : ''}" x="${r1(q[0] + pick[0] * uu)}" y="${r1(q[1] + pick[1] * uu + fs * 0.35)}" text-anchor="${pick[2]}" style="font-size:${r1(fs * 100) / 100}px;stroke-width:${r1(fs * 0.34 * 100) / 100}px">${esc(l.t)}</text>`);
        }
        return out.join('');
      };
      const pinta = () => {
        const ruta = st.orden.length > 1 ? st.orden.map(id => pts[id]) : null;
        m.extra({
          antes: uu => (ruta ? ruta.slice(1).map((q, i) => rutaSVG(B, { por: [ruta[i], q], k: locked ? 2 : 1 }, uu, i === nueva - 1)).join('') : ''),
          despues: uu => L.map(l => {
            const q = pts[l.id]; if (!q) return '';
            const k = st.orden.indexOf(l.id);
            return `<g class="scm-lugar${k >= 0 ? ' en' : ''}${k === st.orden.length - 1 && k >= 0 ? ' ult' : ''}" data-lugar="${esc(l.id)}" transform="translate(${r1(q[0])} ${r1(q[1])}) scale(${r1(uu * 1000) / 1000})" role="button" tabindex="0" aria-label="${esc(l.t)}${k >= 0 ? `, parada ${k + 1}` : ''}"><circle r="22" class="scm-lugar-toque"/><circle r="${k >= 0 ? 10 : 6.5}" class="scm-lugar-o"/>${k >= 0 ? `<text y="4.2">${k + 1}</text>` : ''}</g>`;
          }).join('') + rotular(uu),
          ocupa: uu => L.map(l => pts[l.id]).filter(Boolean).map(q => [q[0] - 60 * uu, q[1] - 10 * uu, 120 * uu, 20 * uu]),
        });
        b.querySelector('.scm-paradas').innerHTML = st.orden.map((id, i) => `<li><b>${i + 1}</b>${esc(nomLugar(p, id))}</li>`).join('') || '<li class="scm-vacio">Toca el punto donde empieza el recorrido.</li>';
        b.querySelectorAll('[data-acc]').forEach(x => { x.disabled = locked || !st.orden.length; });
        if (locked) b.dataset.lock = '1';
        nueva = -1;
      };
      const toca = id => {
        if (locked || !pts[id]) return;
        const k = st.orden.indexOf(id);
        if (k >= 0) st.orden = st.orden.slice(0, k + 1); else { st.orden.push(id); nueva = st.orden.length - 1; }
        api.sfx?.tap?.(); pinta(); api.ready(st.orden.length > 1);
      };
      // El lugar más cercano al dedo (zona de toque de 22 px).
      const cercano = (cx, cy) => {
        const [x, y] = m.aMapa(cx, cy), uu = m.vb[2] / (m.svg.clientWidth || 340);
        let best = null, bd = 24 * uu;
        for (const l of L) { const q = pts[l.id]; if (!q) continue; const dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd) { bd = dd; best = l.id; } }
        return best;
      };
      // Tocar un lugar o arrastrar del último lugar al siguiente (la línea sigue al dedo).
      let d = null;
      const down = e => { if (locked || (e.button != null && e.button > 0)) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, mov: false, de: cercano(e.clientX, e.clientY) }; };
      const move = e => {
        if (!d || e.pointerId !== d.id) return;
        if (!d.mov && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 9) { d.mov = true; try { m.svg.setPointerCapture(d.id); } catch (_) { /* sin captura */ } }
        if (!d.mov || !d.de) return;
        e.preventDefault();
        const a = pts[d.de], q = m.aMapa(e.clientX, e.clientY);
        let g = m.svg.querySelector('.scm-hilo');
        if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('class', 'scm-hilo'); m.svg.appendChild(g); }
        g.setAttribute('d', `M${r1(a[0])},${r1(a[1])}L${r1(q[0])},${r1(q[1])}`);
      };
      const up = e => {
        if (!d || e.pointerId !== d.id) return;
        const was = d; d = null; m.svg.querySelector('.scm-hilo')?.remove();
        if (e.type === 'pointercancel') return;
        const a = cercano(e.clientX, e.clientY);
        if (!was.mov) { if (a) toca(a); return; }
        if (!was.de || !a || a === was.de) return;
        if (!st.orden.length) toca(was.de);
        else if (st.orden.at(-1) !== was.de) toca(was.de);
        toca(a);
      };
      const key = e => { const g = e.target.closest?.('[data-lugar]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g.dataset.lugar); } };
      m.svg.addEventListener('pointerdown', down); m.svg.addEventListener('pointermove', move); m.svg.addEventListener('pointerup', up); m.svg.addEventListener('pointercancel', up); m.svg.addEventListener('keydown', key);
      b.addEventListener('click', e => {
        const x = e.target.closest('[data-acc]'); if (!x || locked) return;
        if (x.dataset.acc === 'atras') st.orden.pop(); else st.orden = [];
        api.sfx?.tap?.(); pinta(); api.ready(st.orden.length > 1);
      });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ orden: [...st.orden] }),
        lock() { locked = true; st.orden = [...p.orden]; pinta(); },
        destroy() { m.svg.removeEventListener('pointerdown', down); m.svg.removeEventListener('pointermove', move); m.svg.removeEventListener('pointerup', up); m.svg.removeEventListener('pointercancel', up); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: rutaJ.solve(p), mapa: m, toca }),
      };
    },
  };

  // ── sc-tematico ───────────────────────────────────────────────────────────────────────────────────────────────────────
  const VEREDICTO = { si: 0, no: 1, falso: 2 };
  const CAJAS_T = ['El mapa lo muestra', 'El mapa no lo dice', 'El mapa lo contradice'];
  const vIdx = v => (typeof v === 'number' ? v : VEREDICTO[v] ?? 0);
  const tematico = {
    grade(s, p) {
      if (p.cumple) {
        const sel = [...(s?.sel || [])].sort(), m = [...p.cumple].sort();
        return { ok: igual(sel, m), solution: lista(p.cumple.map(id => nombre(p.base, id))) };
      }
      const cj = p.cajas || CAJAS_T;
      return { ok: p.afirma.every((a, i) => (s?.en || [])[i] === vIdx(a.v)), solution: p.afirma.map(a => `«${a.t}»: ${cj[vIdx(a.v)].toLowerCase()}`).join('; ') };
    },
    solve: p => (p.cumple ? { sel: [...p.cumple].sort() } : { en: p.afirma.map(a => vIdx(a.v)) }),
    respuesta: p => (p.cumple ? lista(p.cumple.map(id => nombre(p.base, id))) : (p.cajas || CAJAS_T)[vIdx(p.afirma[0].v)].toLowerCase()),
    errores: [
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => vIdx(a.v) === 1 && s?.en?.[i] === 0), dice: () => 'Una afirmación dice más de lo que muestra el mapa: el mapa solo informa lo que está en su leyenda y su título; las causas, los planes o las opiniones no se ven en él.', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) === 1 ? 0 : vIdx(a.v))) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => vIdx(a.v) === 0 && s?.en?.[i] === 2), dice: () => 'Hay una afirmación que el mapa sí respalda y la marcaste como contradicha. Compara el color de cada territorio con la leyenda antes de decidir.', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) === 0 ? 2 : vIdx(a.v))) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((a, i) => s?.en?.[i] != null && s.en[i] >= 0 && s.en[i] !== vIdx(a.v)), dice: () => 'Alguna afirmación no está en su caja. Para cada una pregúntate: ¿el color de los territorios lo confirma, lo niega o no dice nada de eso?', ej: p => ({ en: (p.afirma || []).map(a => (vIdx(a.v) + 1) % 3) }) },
      { si: (s, p) => !p.cumple && p.afirma.some((_, i) => s?.en?.[i] == null || s.en[i] < 0), dice: () => 'Falta poner alguna afirmación en una de las cajas.', ej: p => ({ en: (p.afirma || []).map(() => -1) }) },
      { si: (s, p) => !!p.cumple && (s?.sel || []).some(id => !p.cumple.includes(id)), dice: () => 'Marcaste un territorio que no cumple la condición: mira su color y búscalo en la leyenda.', ej: p => ({ sel: [...(p.cumple || []), '__otro'] }) },
      { si: (s, p) => !!p.cumple && p.cumple.some(id => !(s?.sel || []).includes(id)), dice: () => 'Falta marcar territorios que también cumplen la condición. Recorre el mapa de nuevo, color por color.', ej: p => ({ sel: (p.cumple || []).slice(1) }) },
    ],
    create(host, p, api) {
      const B = base(p.base), cj = p.cajas || CAJAS_T, cat = p.escala === 'cat';
      const st = p.cumple ? { sel: [] } : { en: p.afirma.map(() => -1) };
      let locked = false, selF = null, lee = null;
      const b = caja(host, `scm-tematico${p.cumple ? ' cumple' : ''}`);
      const clsK = k => `${cat ? 'k' : 'q'}${k}`;
      b.innerHTML = `${pregunta(p.q)}<figure class="scm-figura"><figcaption class="scm-titulo">${fmt(p.titulo || '')}</figcaption><div class="scm-lienzo"></div>
        <ul class="scm-ley">${p.leyenda.map(l => `<li><i class="scm-mues ${clsK(l.k)}"></i>${fmt(l.t)}</li>`).join('')}</ul>${p.fuente ? `<p class="scm-fuente">${fmt(p.fuente)}</p>` : ''}<p class="scm-lee" aria-live="polite"></p></figure>
        ${p.cumple ? '' : `<div class="scm-banco" aria-label="Afirmaciones"></div><div class="scm-cajas">${cj.map((t, k) => `<div class="scm-caja-v v${k}" data-meta="${k}" role="button" tabindex="0"><span class="scm-caja-t">${esc(t)}</span><div class="scm-caja-in"></div></div>`).join('')}</div>`}`;
      const m = monta(b.querySelector('.scm-lienzo'), { ...capasDe(p), relieve: p.capas?.relieve ?? false, rios: p.capas?.rios ?? false, clases: Object.fromEntries(Object.entries(p.datos).map(([id, k]) => [id, clsK(k)])) });
      const leyendaDe = id => (p.leyenda.find(l => l.k === p.datos[id]) || {}).t;
      const pinta = () => {
        const mapa = Object.fromEntries(Object.entries(p.datos).map(([id, k]) => [id, clsK(k)]));
        if (p.cumple) for (const id of st.sel) mapa[id] = `${mapa[id] || ''} sel`;
        if (lee) mapa[lee] = `${mapa[lee] || ''} on`;
        m.pinta(mapa);
        b.querySelector('.scm-lee').innerHTML = lee ? `<b>${esc(nombre(B.id, lee))}</b> · ${leyendaDe(lee) ? fmt(leyendaDe(lee)) : 'sin dato'}` : (p.cumple ? 'Toca los territorios que cumplen la condición.' : 'Toca un territorio para leer su dato.');
        if (!p.cumple) {
          const orden = mezcla(p.afirma.length, semilla(p.afirma.map(a => a.t).join('|')));
          const ficha = i => `<button type="button" class="scm-ficha${selF === i ? ' sel' : ''}" data-ficha="${i}">${fmt(p.afirma[i].t)}</button>`;
          b.querySelector('.scm-banco').innerHTML = orden.filter(i => st.en[i] < 0).map(ficha).join('') || '<span class="scm-vacio">Todas las afirmaciones están en una caja.</span>';
          b.querySelectorAll('.scm-caja-v').forEach(c => { const k = +c.dataset.meta; c.querySelector('.scm-caja-in').innerHTML = st.en.map((v, i) => (v === k ? ficha(i) : '')).join(''); });
          b.classList.toggle('lleva', selF != null);
        } else b.querySelector('.scm-lee').insertAdjacentHTML('beforeend', ` <span class="scm-gris">· marcados: ${st.sel.length}</span>`);
        if (locked) b.dataset.lock = '1';
      };
      const oye = escucha(m, id => {
        if (locked && !p.cumple) { lee = id; pinta(); return; }
        if (locked) return;
        lee = id;
        if (p.cumple) { st.sel = st.sel.includes(id) ? st.sel.filter(x => x !== id) : [...st.sel, id].sort(); api.sfx?.tap?.(); api.ready(st.sel.length > 0); }
        pinta();
      }, { solo: p.cumple ? B.ts.map(t => t.id) : Object.keys(p.datos) });
      const dr = p.cumple ? null : arrastre(b, (i, cx, cy) => {
        if (locked) return;
        const c = document.elementFromPoint(cx, cy)?.closest('[data-meta]');
        st.en[i] = c ? +c.dataset.meta : -1; selF = null; api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0));
      });
      b.addEventListener('click', e => {
        if (locked || p.cumple || dr?.recien()) return;
        const fi = e.target.closest('[data-ficha]'), c = e.target.closest('[data-meta]');
        if (fi && !(selF != null && c)) {
          const i = +fi.dataset.ficha;
          if (st.en[i] >= 0) { st.en[i] = -1; selF = null; } else selF = selF === i ? null : i;
          api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0)); return;
        }
        if (c && selF != null) { st.en[selF] = +c.dataset.meta; selF = null; api.sfx?.tap?.(); pinta(); api.ready(st.en.every(v => v >= 0)); }
      });
      b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-meta]')) { e.preventDefault(); e.target.click(); } });
      pinta();
      return {
        loaded: Promise.resolve(),
        getState: () => JSON.parse(JSON.stringify(st)),
        lock() { locked = true; selF = null; Object.assign(st, tematico.solve(p)); pinta(); },
        destroy() { oye.quita(); dr?.quita(); m.destroy(); b.remove(); },
        peek: () => ({ st, solve: tematico.solve(p), mapa: m }),
      };
    },
  };

  const JUEGOS = { 'sc-ubica': ubica, 'sc-pinta': pintaJ, 'sc-ruta': rutaJ, 'sc-tematico': tematico };
  const respuesta = (juego, p) => JUEGOS[juego]?.respuesta(p) ?? '';
  return { base, carta, monta, escucha, lupa, punto, nombre, cajaDe, ajusta, pm, curva, rutaSVG, marcaSVG, ICONOS, REGIONES, CONT, CAJAS_MUNDO, JUEGOS, respuesta, quieto };
})();

if (typeof GAMES !== 'undefined') for (const [k, v] of Object.entries(SCM.JUEGOS)) GAMES[k] = v;
