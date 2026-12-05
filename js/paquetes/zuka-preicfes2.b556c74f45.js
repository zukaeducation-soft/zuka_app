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
    asa: t => ({ min: t.z - 4, max: t.z + 4, paso: 1, ini: t.z, cara: XG.asa.h, en: x => [OC.cx + (x - t.z) * OC.u, OC.y], de: px => t.z + (px - OC.cx) / OC.u }),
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
    texto: p => `${p.f} + ${(2 * p.C + p.H / 2) / 2}O₂ → ${p.C}CO₂ + ${p.H / 2}H₂O`,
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
    bien: (v, p) => `${mil(10 ** Math.abs(p.kb))} son ${Math.abs(p.kb)} dieces: B va ${Math.abs(p.kb)} pasos hacia lo ${p.kb > 0 ? 'básico' : 'ácido'}. ${mil(10 ** Math.abs(p.kc))} son ${Math.abs(p.kc)} dieces: C va ${Math.abs(p.kc)} pasos hacia lo ${p.kc > 0 ? 'básico' : 'ácido'}.`,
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
  XG.ensayo('herencia-fabrica-gametos', {
    guia: [['drag', 'Escoge cuántas mitosis seguidas y si al final hay meiosis; toca ▶ y mira dividirse las células.', AHI]],
    pie: 'Programa las divisiones y lánzalas.', alto: () => 236, ms: 2600,
    lanza: () => [306, 198],
    ini: () => ({ m: 0, e: 0 }),
    asas: () => [stop('m', 100, 40, 182, 5), stop('e', 100, 40, 214, 2)],
    logra: (v, p) => { const r = fab(v, p); return r.e === 1 && r.n === p.meta; },
    resultado: (v, p) => { const r = fab(v, p); return `Salieron ${r.n} células con ${r.c} cromosomas cada una: ${r.e ? 'son gametos' : 'no son gametos, son copias de la primera'}.`; },
    sol: () => ({ m: 1, e: 1 }), texto: () => 'una mitosis y, al final, meiosis',
    aviso: () => 'Solo la meiosis hace gametos, y de cada célula saca cuatro. Calcula cuántas células deben entrar a la meiosis y llega a ese número con mitosis.',
    bien: (v, p) => `Una mitosis deja 2 células de ${p.n}; cada una hace meiosis y da 4 gametos de ${p.n / 2}: 2 × 4 = 8 gametos.`,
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
//#archivo js/games/ondas-escena.js
// Ejercicios de «Ondas, Luz y Sonido» (Preicfes, icf-cn-ondas; spec 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena y
// proposiciones-escena. La escena no dice el resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100;
  const onda = (K, y, A, n, cls = 'la gr', x0 = 24, x1 = 316) => K.pl(Array.from({ length: 121 }, (_, i) => [x0 + (x1 - x0) * i / 120, y - A * Math.sin(2 * Math.PI * n * i / 120)]), cls);
  // Longitud de onda para una rapidez y una frecuencia.  params { v, f, max, u }
  XG.figura('largo-onda', {
    ini: () => ({ l: 1 }), alto: () => 176, ms: 1000, pie: 'Mueve la longitud de onda.', manijas: p => [{ k: 'l', min: 1, max: p.max, paso: 1, et: `longitud de onda (${p.u})` }],
    ok: (v, p) => v.l * p.f === p.v, sol: p => ({ l: p.v / p.f }), texto: p => `${p.v / p.f} ${p.u}`,
    dib(v, K, p, f) { return K.l(24, 60, 316, 60, 'lm') + onda(K, 60, 26, p.max / v.l) + K.f(f, K.t(170, 118, `${N(v.l)} · ${p.f} = ${N(v.l * p.f)} ${p.u}/s`, 'b')); },
    aviso: (v, p) => (v.l * p.f < p.v ? 'Con esa longitud viajaría más despacio.' : 'Con esa longitud viajaría más rápido.'), bien: (v, p) => `${v.l} por ${p.f}: ${p.v}.`,
  });
  // Frecuencia: vibraciones en cierto tiempo.  params { n, t, max }
  XG.figura('cuenta-vibraciones', {
    ini: () => ({ f: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve la frecuencia.', manijas: p => [{ k: 'f', min: 0, max: p.max, paso: 1, et: 'frecuencia (Hz)' }],
    ok: (v, p) => v.f * p.t === p.n, sol: p => ({ f: p.n / p.t }), texto: p => `${p.n / p.t} Hz`,
    dib(v, K, p, f) { const q = Array.from({ length: p.t + 1 }, (_, i) => 24 + 292 * i / p.t); return onda(K, 56, 24, p.n) + K.t(316, 100, `${p.t} s`, 's tm', 'end') + K.f(f, q.map(x => K.l(x, 24, x, 88, 'lg d')).join('')); },
    aviso: (v, p) => `Con ${v.f} por segundo, en ${p.t} s habría ${v.f * p.t}.`, bien: (v, p) => `${p.n} en ${p.t} s: ${v.f} cada segundo.`,
  });
  // Espejo: ángulo de salida medido desde la normal.  params { g }
  XG.figura('refleja-angulo', {
    ini: () => ({ a: 0 }), alto: () => 206, ms: 1000, pie: 'Mueve el rayo que sale.', manijas: () => [{ k: 'a', min: 0, max: 80, paso: 5, et: 'ángulo desde la normal (°)' }],
    ok: (v, p) => v.a === p.g, sol: p => ({ a: p.g }), texto: p => `${p.g}°`,
    dib(v, K, p, f) { const c = [170, 130], a = K.at(...c, 104, 90 + p.g), b = K.at(...c, 104, 90 - v.a); return K.l(40, 130, 300, 130, 'gr') + K.l(170, 20, 170, 130, 'lm d') + K.l(...a, ...c, 'la gr') + K.l(...c, ...b, 'lg gr') + K.t(46, 22, `${p.con ? `con el espejo: ${90 - p.g}°` : `con la normal: ${p.g}°`}`, 's tm', 'start') + K.f(f, K.arc(...c, 40, 90, 90 + p.g, 'la') + K.arc(...c, 40, 90 - p.g, 90, 'lo')); },
    aviso: (v, p) => (p.con && v.a === 90 - p.g ? 'Ese es el ángulo con el espejo: se mide desde la normal.' : v.a < p.g ? 'Sale demasiado pegado a la normal.' : 'Sale demasiado inclinado.'), bien: (v, p) => `Llega a ${p.g}° de la normal y sale a ${p.g}°.`,
  });
  // Eco.  params { v (m/s), t (s), max, paso }
  XG.figura('eco-distancia', {
    ini: () => ({ d: 0 }), alto: () => 180, ms: 1100, pie: 'Mueve la distancia a la pared.', manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'distancia (m)' }],
    ok: (v, p) => 2 * v.d === p.v * p.t, sol: p => ({ d: p.v * p.t / 2 }), texto: p => `${p.v * p.t / 2} m`,
    dib(v, K, p, f) { const x = 40 + 250 * v.d / p.max; return K.c(30, 64, 10, 'fa') + K.r(x + 4, 24, 12, 80, 'fk', 2) + K.l(42, 56, x, 56, 'la') + K.l(42, 74, x, 74, 'lg') + K.t(60, 46, 'ida', 's ta', 'start') + K.t(60, 92, 'vuelta', 's tg', 'start') + K.f(f, K.t(170, 122, `2 · ${N(v.d)} = ${N(2 * v.d)} m`, 'b')); },
    aviso: (v, p) => (v.d === p.v * p.t ? 'Eso es lo que recorrió en ida y vuelta.' : 2 * v.d < p.v * p.t ? 'El eco volvería antes.' : 'El eco tardaría más.'), bien: (v, p) => `Ida y vuelta: ${p.v * p.t} m.`,
  });
  XG.renglones('se-acerca-normal', { w: 118, x: 268 });
  XG.renglones('tono-o-volumen', { w: 96, x: 278 });
  XG.ascensor('sube-rapidez', 100, 2, neutro);
})();
;
//#archivo js/games/particulas-escena.js
// Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): átomos como bolitas con su
// símbolo, frascos de partículas y calor entre dos vasos, sobre XG.figura. Ninguno dice el resultado mientras se responde.
// Va después de conteo-escena.js y proposiciones-escena.js (usa sus armazones).
//   arma-molecula     params { atomos: [a, b], meta: [n, m], max }          v { a, b }  cuántos átomos de cada uno
//   cuenta-atomos     params { n, atomos: [a, b], sub: [n, m], max }        v { a, b }  átomos que hay en n moléculas
//   llena-frasco      params { pide, tipos: [{ f, atomos }], max }          v { t0, t1, t2 }
//   cuenta-clases     params { caja: [{ f, atomos, n }] }                   v { s, a }  clases de sustancia y de átomo
//   agita-particulas  params { a, c }                                       v { t }     una temperatura entre a y c
//   flecha-calor      params { a: { t, et }, b: { t, et } }                 v { d }     1: de A a B · -1: de B a A · 0: no pasa
//   temperatura-final params { a, b }  (dos vasos iguales)                  v { t }
(() => {
  // Cada átomo lleva siempre su símbolo y el mismo tono que en la explicación: H claro, O rojizo, C gris, N azul, He violeta.
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', He: 'fv' };
  const bola = (K, x, y, e, r = 13) => K.c(x, y, r, TONO[e] || 'fa') + K.t(x, y + r * 0.34, e, r < 11 ? 's' : 'b');
  // Una molécula: el átomo que va solo en el centro y los demás alrededor.
  const molecula = (K, x, y, atomos, r = 13) => {
    if (!atomos.length) return '';
    if (atomos.length === 1) return bola(K, x, y, atomos[0], r);
    if (atomos.length === 2) return bola(K, x - r * 0.8, y, atomos[0], r) + bola(K, x + r * 0.8, y, atomos[1], r);
    const veces = e => atomos.filter(q => q === e).length;
    const c = [...atomos].sort((p, q) => veces(p) - veces(q))[0], otros = [...atomos];
    otros.splice(otros.indexOf(c), 1);
    // El CO₂ va en línea recta y el agua, doblada.
    if (otros.length === 2 && c === 'C') return bola(K, x - r * 1.5, y, otros[0], r) + bola(K, x + r * 1.5, y, otros[1], r) + bola(K, x, y, c, r);
    if (otros.length === 2) return bola(K, x - r * 1.25, y + r * 0.6, otros[0], r) + bola(K, x + r * 1.25, y + r * 0.6, otros[1], r) + bola(K, x, y - r * 0.4, c, r);
    return otros.map((e, i) => { const g = Math.PI * (0.5 + 2 * i / otros.length); return bola(K, x + Math.cos(g) * r * 1.55, y - Math.sin(g) * r * 1.55, e, r); }).join('') + bola(K, x, y, c, r);
  };
  const lista = p => p.atomos.flatMap((e, i) => Array(p.meta[i]).fill(e));
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', He: 'helio' };

  // ------------------------------------------------------------------------------------------------------ armar una molécula
  XG.figura('arma-molecula', {
    ini: () => ({ a: 0, b: 0 }), alto: () => 262, ms: 1200, pie: 'Pon cuántos átomos de cada clase.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.meta[0] && v.b === p.meta[1], sol: p => ({ a: p.meta[0], b: p.meta[1] }),
    texto: p => `${p.meta[0]} de ${NOMBRE[p.atomos[0]]} y ${p.meta[1]} de ${NOMBRE[p.atomos[1]]}`,
    dib(v, K, p, f) {
      const at = [...Array(v.a).fill(p.atomos[0]), ...Array(v.b).fill(p.atomos[1])], bien = v.a === p.meta[0] && v.b === p.meta[1];
      let h = K.r(20, 12, 300, 140, 'fn', 14);
      if (!at.length) h += K.t(170, 88, 'la molécula está vacía', 's tm');
      // Mientras se arma, los átomos van en fila; juntos solo se ven al comprobar.
      else if (f < 1) h += at.map((e, i) => bola(K, 170 + (i - (at.length - 1) / 2) * 32, 82, e, 14)).join('');
      else h += molecula(K, 170, 76, bien ? lista(p) : at.slice(0, 5), 18) + K.t(170, 144, bien ? 'molécula armada' : 'así no es', `s ${bien ? 'to' : 'tg'}`);
      return h;
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.meta[1] && v.b === p.meta[0] && p.meta[0] !== p.meta[1] ? 'Quedaron cambiados: el numerito va con el símbolo que tiene antes.' : v.a !== p.meta[0] ? `Revisa cuántos átomos de ${p.atomos[0]} pide la fórmula.` : `Revisa cuántos átomos de ${p.atomos[1]} pide la fórmula.`),
    bien: (v, p) => `Tiene ${p.meta[0] + p.meta[1]} átomos unidos.`,
  });

  // ------------------------------------------------------------------------------------------------------ varias moléculas
  XG.figura('cuenta-atomos', {
    ini: () => ({ a: 0, b: 0 }), alto: p => 142 + Math.ceil(p.n / 3) * 76, ms: 1500, pie: 'Cuenta los átomos de todas las moléculas.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.n * p.sub[0] && v.b === p.n * p.sub[1], sol: p => ({ a: p.n * p.sub[0], b: p.n * p.sub[1] }),
    texto: p => `${p.atomos[0]}: $${p.n} \\cdot ${p.sub[0]} = ${p.n * p.sub[0]}$ y ${p.atomos[1]}: $${p.n} \\cdot ${p.sub[1]} = ${p.n * p.sub[1]}$`,
    dib(v, K, p, f) {
      const una = p.atomos.flatMap((e, i) => Array(p.sub[i]).fill(e)), vis = Math.ceil(p.n * Math.min(1, f));
      return Array.from({ length: p.n }, (_, i) => {
        const fila = Math.floor(i / 3), enFila = Math.min(3, p.n - fila * 3), x = 170 + (i % 3 - (enFila - 1) / 2) * 108, y = 42 + fila * 76;
        return K.r(x - 50, y - 32, 100, 66, 'fn', 12) + (i < vis ? molecula(K, x, y + 2, una, 13) : K.t(x, y + 7, '?', 'B tm'));
      }).join('') + K.t(170, 34 + Math.ceil(p.n / 3) * 76, `${p.n} moléculas iguales`, 's tm');
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.sub[0] && v.b === p.sub[1] ? 'Esos son los átomos de una sola molécula: hay varias.' : v.a !== p.n * p.sub[0] ? `Revisa los átomos de ${p.atomos[0]}: cuántos trae cada molécula y cuántas hay.` : `Revisa los átomos de ${p.atomos[1]}: cuántos trae cada molécula y cuántas hay.`),
    bien: (v, p) => `${v.a + v.b} átomos en ${p.n} moléculas.`,
  });

  // ------------------------------------------------------------------------------------------------------ llenar un frasco
  const puestos = (v, p) => p.tipos.map((t, i) => ({ ...t, n: v[`t${i}`] || 0 })).filter(t => t.n > 0);
  const esElemento = t => new Set(t.atomos).size === 1;
  const total = l => l.reduce((a, t) => a + t.n, 0);
  const PIDE = {
    elemento: l => l.length === 1 && esElemento(l[0]),
    compuesto: l => l.length === 1 && !esElemento(l[0]),
    mezcla: l => l.length >= 2,
    'mezcla-elementos': l => l.length >= 2 && l.every(esElemento),
  };
  const cumple = (v, p) => { const l = puestos(v, p); return total(l) >= 3 && PIDE[p.pide](l); };
  const MINIMA = { elemento: [0], compuesto: [0], mezcla: [0, 1], 'mezcla-elementos': [0, 1] };
  const solFrasco = p => {
    const el = p.tipos.map((t, i) => (esElemento(t) ? i : -1)).filter(i => i >= 0), co = p.tipos.map((t, i) => (esElemento(t) ? -1 : i)).filter(i => i >= 0);
    const usa = p.pide === 'elemento' ? [el[0]] : p.pide === 'compuesto' ? [co[0]] : p.pide === 'mezcla-elementos' ? el.slice(0, 2) : MINIMA.mezcla;
    return Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, usa.includes(i) ? (usa.length > 1 ? 2 : 3) : 0]));
  };
  XG.figura('llena-frasco', {
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])), alto: p => 188 + p.tipos.length * 44, ms: 1200, pie: 'Pon al menos tres partículas.',
    manijas: p => p.tipos.map((t, i) => ({ k: `t${i}`, min: 0, max: p.max, paso: 1, et: `partículas de ${t.f}` })),
    ok: (v, p) => cumple(v, p), sol: p => solFrasco(p),
    texto: p => `Sirve, por ejemplo: ${puestos(solFrasco(p), p).map(t => `${t.n} de ${t.f}`).join(' y ')}`,
    dib(v, K, p, f) {
      const l = puestos(v, p), todas2 = l.flatMap(t => Array(t.n).fill(t));
      let h = K.r(18, 8, 304, 146, 'fn', 22) + K.l(18, 26, 322, 26, 'lm');
      h += todas2.slice(0, 18).map((t, i) => molecula(K, 58 + (i % 6) * 45 + (Math.floor(i / 6) % 2) * 8, 52 + Math.floor(i / 6) * 40, t.atomos, 9)).join('');
      if (!todas2.length) h += K.t(170, 94, 'el frasco está vacío', 's tm');
      return h + (f >= 1 ? K.t(170, 172, cumple(v, p) ? 'cumple lo pedido' : 'no cumple lo pedido', `s ${cumple(v, p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => puestos(v, p).map(t => `${t.n} ${t.f}`).join(' + ') || 'vacío',
    aviso(v, p) {
      const l = puestos(v, p);
      if (total(l) < 3) return 'Pon al menos tres partículas en el frasco.';
      if (p.pide === 'elemento' || p.pide === 'compuesto') return l.length > 1 ? 'Hay partículas distintas revueltas: eso es una mezcla.' : p.pide === 'elemento' ? 'Esa partícula une átomos distintos.' : 'Esa partícula tiene una sola clase de átomo.';
      return l.length < 2 ? 'Todas las partículas son iguales: no hay mezcla.' : 'Metiste una partícula que une átomos distintos.';
    },
    bien: (v, p) => ({ elemento: 'Una sola clase de partícula, con una sola clase de átomo.', compuesto: 'Una sola clase de partícula, con átomos distintos unidos.', mezcla: 'Partículas distintas, cada una por su lado.', 'mezcla-elementos': 'Dos elementos revueltos, sin unirse.' }[p.pide]),
  });

  // ------------------------------------------------------------------------------------------------------ cuántas clases
  const clases = p => ({ s: p.caja.length, a: new Set(p.caja.flatMap(t => t.atomos)).size });
  XG.figura('cuenta-clases', {
    ini: () => ({ s: 0, a: 0 }), alto: () => 276, ms: 1200, pie: 'Cuenta en el frasco.',
    manijas: () => [{ k: 's', min: 0, max: 5, paso: 1, et: 'clases de partícula' }, { k: 'a', min: 0, max: 5, paso: 1, et: 'clases de átomo' }],
    ok: (v, p) => v.s === clases(p).s && v.a === clases(p).a, sol: p => clases(p),
    texto: p => `${clases(p).s} clases de partícula y ${clases(p).a} clases de átomo`,
    dib(v, K, p, f) {
      // Las partículas van revueltas, siempre en el mismo orden.
      const l = p.caja.flatMap(t => Array(t.n).fill(t)), m = l.map((t, i) => ({ t, k: (i * 7 + 3) % l.length, i })).sort((x, y) => x.k - y.k || x.i - y.i);
      let h = K.r(18, 8, 304, 134, 'fn', 22);
      h += m.map(({ t }, i) => molecula(K, 62 + (i % 5) * 54 + (Math.floor(i / 5) % 2) * 10, 44 + Math.floor(i / 5) * 54, t.atomos, 10)).join('');
      return h + (f >= 1 ? K.t(170, 166, p.caja.map(t => t.f).join('  ·  '), 'b ta') : '');
    },
    lee: v => `${v.s} de partícula, ${v.a} de átomo`,
    aviso: (v, p) => (v.s !== clases(p).s ? 'Revisa las clases de partícula: cuenta los grupos que son distintos entre sí.' : 'Revisa las clases de átomo: mira solo los símbolos.'),
    bien: (v, p) => (p.caja.length > 1 ? 'Hay varias sustancias: es una mezcla.' : 'Hay una sola sustancia.'),
  });

  // ------------------------------------------------------------------------------------------------------ la agitación
  // Un vaso con partículas; la estela de cada una crece con la temperatura.
  const vaso = (K, x, t, et, ocultaT) => {
    let h = K.r(x - 48, 28, 96, 118, 'fn', 12);
    const largo = t == null ? 0 : 8 + t / 100 * 18;
    for (let i = 0; i < 9; i++) {
      const px = x + (i % 3 - 1) * 28, py = 52 + Math.floor(i / 3) * 34, g = (i * 73) % 360 * Math.PI / 180;
      if (largo) h += K.l(px - Math.cos(g) * largo, py - Math.sin(g) * largo, px, py, t > 55 ? 'lg gr' : 'la');
      h += K.c(px, py, 6, 'fa');
    }
    return h + K.t(x, 18, et, 's ta') + K.t(x, 166, ocultaT ? '? °C' : `${t} °C`, 'b');
  };
  const entre = (v, p) => v.t > p.a && v.t < p.c;
  XG.figura('agita-particulas', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1200, pie: 'Mueve la temperatura del vaso B.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura de B (°C)' }],
    ok: (v, p) => entre(v, p), sol: p => ({ t: Math.round((p.a + p.c) / 10) * 5 }),
    texto: p => `Cualquier temperatura mayor que ${p.a} °C y menor que ${p.c} °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'A') + vaso(K, 170, v.t, 'B') + vaso(K, 278, p.c, 'C') + (f >= 1 ? K.t(170, 190, entre(v, p) ? 'B quedó en medio' : 'B no quedó en medio', `s ${entre(v, p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t <= p.a ? 'Así las partículas de B no se agitan más que las de A.' : 'Así las partículas de B no se agitan menos que las de C.'),
    bien: v => `A ${v.t} °C se agitan más que en A y menos que en C.`,
  });

  // ------------------------------------------------------------------------------------------------------ el calor
  const hacia = p => Math.sign(p.a.t - p.b.t);
  const cuerpo = (K, x, o) => K.r(x - 52, 42, 104, 92, 'fn', 14) + K.t(x, 30, o.et, 's ta') + K.t(x, 98, `${o.t} °C`, 'B');
  XG.figura('flecha-calor', {
    ini: () => ({ d: 2 }), alto: () => 232, ms: 1200, pie: 'Mueve la flecha del calor.',
    manijas: () => [{ k: 'd', min: -1, max: 2, paso: 1, et: 'hacia dónde pasa el calor', rot: v => ['←', '=', '→', '?'][v.d + 1] }],
    ok: (v, p) => v.d === hacia(p), sol: p => ({ d: hacia(p) }),
    texto: p => (hacia(p) > 0 ? `El calor pasa de ${p.a.et} a ${p.b.et}` : hacia(p) < 0 ? `El calor pasa de ${p.b.et} a ${p.a.et}` : 'No pasa calor: están a la misma temperatura'),
    dib(v, K, p, f) {
      let h = cuerpo(K, 66, p.a) + cuerpo(K, 274, p.b);
      if (v.d === 1) h += K.l(124, 88, 214, 88, 'lg gr') + K.p([[216, 88], [200, 78], [200, 98]], 'fG');
      else if (v.d === -1) h += K.l(126, 88, 216, 88, 'lg gr') + K.p([[124, 88], [140, 78], [140, 98]], 'fG');
      else if (v.d === 0) h += K.t(170, 94, 'no pasa', 's tm');
      else h += K.t(170, 94, '¿?', 'B tm');
      return h + (f >= 1 ? K.t(170, 168, v.d === hacia(p) ? 'así va el calor' : 'así no va', `s ${v.d === hacia(p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => (v.d === 1 ? `de ${p.a.et} a ${p.b.et}` : v.d === -1 ? `de ${p.b.et} a ${p.a.et}` : v.d === 0 ? 'no pasa calor' : ''),
    aviso: (v, p) => (v.d === 2 ? 'Mueve la flecha para responder.' : v.d === 0 ? 'Tienen temperaturas distintas: algo de calor pasa.' : hacia(p) === 0 ? 'Compara las dos temperaturas.' : 'Compara las temperaturas: el tamaño y el nombre no deciden.'),
    bien: (v, p) => (hacia(p) ? 'Va del más caliente al más frío.' : 'Con igual temperatura no hay paso de calor.'),
  });

  // ------------------------------------------------------------------------------------------------------ hasta empatar
  const medio = p => (p.a + p.b) / 2;
  XG.figura('temperatura-final', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1500, pie: 'Mueve la temperatura de la mezcla.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura final (°C)' }],
    ok: (v, p) => v.t === medio(p), sol: p => ({ t: medio(p) }),
    texto: p => `$(${p.a} + ${p.b}) \\div 2 = ${medio(p)}$ °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'un vaso') + vaso(K, 170, p.b, 'otro igual') + K.t(116, 96, '+', 'B') + K.t(224, 96, '=', 'B') + vaso(K, 278, v.t, 'mezcla') + (f >= 1 ? K.t(170, 190, v.t === medio(p) ? 'quedaron parejos' : 'no es esa', `s ${v.t === medio(p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t === p.a + p.b ? 'Las temperaturas no se suman: la mezcla no queda más caliente que el agua caliente.' : v.t > Math.max(p.a, p.b) || v.t < Math.min(p.a, p.b) ? 'La mezcla queda entre las dos temperaturas.' : v.t > medio(p) ? 'Quedó más cerca del vaso caliente, y son iguales.' : 'Quedó más cerca del vaso frío, y son iguales.'),
    bien: v => `Los dos vasos son iguales: quedan en la mitad, ${v.t} °C.`,
  });

  // ------------------------------------------------------------------------------------------------------ frases y renglones
  XG.frases('toca-moleculas', 'Toca todas las oraciones correctas.');
  XG.frases('toca-elementos', 'Toca todos los elementos.');
  XG.frases('toca-calor', 'Toca todas las oraciones correctas.');
  XG.renglones('nombra-atomos', { w: 112, x: 262 });
  XG.renglones('lee-formula', { w: 76, x: 272 });
  XG.renglones('que-sustancia', { w: 112, x: 262 });
  XG.renglones('separa-mezcla', { w: 100, x: 266 });
  XG.renglones('ordena-agitacion', { w: 108, x: 264 });
  XG.renglones('calor-o-temperatura', { w: 112, x: 262 });
  XG.ascensor('sube-atomos', 30, 1, ['Subió de más: revisa qué te piden contar.', 'Se quedó corto: revisa qué te piden contar.']);
  XG.ascensor('sube-grados', 100, 5, ['Quedó más caliente de lo que toca.', 'Quedó más frío de lo que toca.']);
})();
;
//#archivo js/games/gases-escena.js
// Ejercicios de «Gases y Disoluciones» y «Electricidad y Magnetismo» (Preicfes; spec 2026-11-25-preicfes-estructura). Armazones en
// figura-kit, conteo-escena y proposiciones-escena. La escena no dice el resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100;
  const bolas = (K, x, y, w, h, n) => Array.from({ length: n }, (_, i) => K.c(x + 8 + ((i * 37) % 97) / 97 * (w - 16), y + 8 + ((i * 59) % 83) / 83 * (h - 16), 3.2, 'ff')).join('');
  // Émbolo: presión por volumen no cambia.  params { P, V, P2, max, paso }
  XG.figura('boyle-embolo', {
    ini: p => ({ v: p.V }), alto: () => 186, ms: 1000, pie: 'Mueve el émbolo.', manijas: p => [{ k: 'v', min: p.paso, max: p.max, paso: p.paso, et: 'volumen (L)' }],
    ok: (v, p) => v.v * p.P2 === p.P * p.V, sol: p => ({ v: p.P * p.V / p.P2 }), texto: p => `${N(p.P * p.V / p.P2)} L`,
    dib(v, K, p, f) { const w = 230 * v.v / p.max; return K.r(30, 24, 250, 70, 'fn', 4) + K.r(30, 24, w, 70, 'fa', 2) + bolas(K, 30, 24, Math.max(26, w), 70, 18) + K.r(30 + w, 20, 10, 78, 'fk', 2) + K.f(f, K.t(170, 122, `${p.P2} · ${N(v.v)} = ${N(p.P2 * v.v)}`, 'b')); },
    aviso: (v, p) => (v.v * p.P2 === p.P * p.V ? '' : v.v === p.V * p.P2 / p.P ? 'A más presión, menos volumen: van al contrario.' : v.v * p.P2 > p.P * p.V ? 'Con ese volumen el producto es mayor que antes.' : 'Con ese volumen el producto es menor que antes.'), bien: (v, p) => `${p.P} · ${p.V} = ${p.P2} · ${N(v.v)}.`,
  });
  // Globo: volumen proporcional a la temperatura en kelvin.  params { V, T, T2, max, paso }
  XG.figura('charles-globo', {
    ini: p => ({ v: p.V }), alto: () => 200, ms: 1000, pie: 'Mueve el volumen del globo.', manijas: p => [{ k: 'v', min: p.paso, max: p.max, paso: p.paso, et: 'volumen (L)' }],
    ok: (v, p) => v.v * p.T === p.V * p.T2, sol: p => ({ v: p.V * p.T2 / p.T }), texto: p => `${N(p.V * p.T2 / p.T)} L`,
    dib(v, K, p, f) { const r = x => 46 * Math.cbrt(x / p.max); return K.c(90, 66, r(p.V), 'fc') + K.t(90, 128, `${p.T} K: ${p.V} L`, 's tm') + K.c(240, 66, r(v.v), 'fa') + K.t(240, 128, `${p.T2} K`, 's tm') + K.f(f, K.t(170, 20, `${N(v.v)} ÷ ${p.T2} = ${N(v.v / p.T2 * 1000) / 1000}`, 'b')); },
    aviso: (v, p) => (Math.sign(v.v - p.V) !== Math.sign(p.T2 - p.T) ? 'Si sube la temperatura, el volumen sube; si baja, baja.' : 'La dirección es esa; volumen y kelvin cambian en la misma proporción.'), bien: (v, p) => `${p.V} es a ${p.T} como ${N(v.v)} es a ${p.T2}.`,
  });
  XG.renglones('gas-sube-baja', { w: 96, x: 278 });
  XG.ascensor('sube-gas', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------- concentración
  const vaso = (K, x, y, w, h, q, cls) => K.r(x, y, w, h, 'fn', 3) + K.r(x, y + h * (1 - q), w, h * q, cls, 2);
  // Agua total para llegar a una concentración.  params { g, meta (g/L), max, paso }
  XG.figura('concentra-agua', {
    ini: p => ({ l: p.paso }), alto: () => 190, ms: 1000, pie: 'Mueve el volumen de la disolución.', manijas: p => [{ k: 'l', min: p.paso, max: p.max, paso: p.paso, et: 'disolución (L)' }],
    ok: (v, p) => N(v.l * p.meta) === p.g, sol: p => ({ l: N(p.g / p.meta) }), texto: p => `${N(p.g / p.meta)} L`,
    dib(v, K, p, f) { const q = v.l / p.max; return vaso(K, 110, 16, 120, 96, q, 'fa') + Array.from({ length: 16 }, (_, i) => K.c(122 + (i * 43 % 97), 112 - 4 - (i * 29 % 89) / 89 * Math.max(4, 96 * q - 8), 2.6, 'ff')).join('') + K.t(244, 66, `${p.g} g`, 's tm', 'start') + K.f(f, K.t(170, 132, `${p.g} ÷ ${N(v.l)} = ${N(p.g / v.l)} g/L`, 'b')); },
    aviso: (v, p) => (p.g / v.l > p.meta ? 'Así queda más concentrada.' : 'Así queda menos concentrada.'), bien: (v, p) => `${p.g} g en ${v.l} L: ${p.meta} g por litro.`,
  });
  // Agua que se agrega para bajar la concentración.  params { V, C, C2, max, paso }
  XG.figura('diluye-agua', {
    ini: () => ({ a: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve el agua que agregas.', manijas: p => [{ k: 'a', min: 0, max: p.max, paso: p.paso, et: 'agua agregada (L)' }],
    ok: (v, p) => N((p.V + v.a) * p.C2) === N(p.V * p.C), sol: p => ({ a: N(p.V * p.C / p.C2 - p.V) }), texto: p => `${N(p.V * p.C / p.C2 - p.V)} L`,
    dib(v, K, p, f) { const u = 96 / (p.V + p.max); return K.r(120, 14, 100, 96, 'fn', 3) + K.r(120, 110 - p.V * u, 100, p.V * u, 'ff', 0) + K.r(120, 110 - (p.V + v.a) * u, 100, v.a * u, 'fa', 0) + K.t(112, 114 - p.V * u / 2, `${p.V} L`, 's tm', 'end') + K.f(f, K.t(170, 132, `${N(p.V * p.C)} g ÷ ${N(p.V + v.a)} L = ${N(p.V * p.C / (p.V + v.a))} g/L`, 'b')); },
    aviso: (v, p) => (N(v.a) === N(p.V * p.C / p.C2) ? 'Ese es el volumen final: se pide el agua que se agrega.' : (p.V + v.a) * p.C2 < p.V * p.C ? 'Todavía queda muy concentrada.' : 'Quedó demasiado diluida.'), bien: (v, p) => `${N(p.V * p.C)} g en ${N(p.V + v.a)} L.`,
  });
  XG.renglones('concentracion-tabla', { w: 88, x: 276 });
  XG.renglones('mas-o-menos-concentrada', { w: 104, x: 276 });
  // ----------------------------------------------------------------------------------------------------------- circuitos
  const pila = (K, x, y, t) => K.l(x - 10, y, x + 10, y, 'gr') + K.l(x - 5, y + 8, x + 5, y + 8, 'gr') + K.t(x - 16, y + 9, t, 's tm', 'end');
  const res = (K, x, y, t, cls = 'fa') => K.r(x - 22, y - 9, 44, 18, cls, 3) + K.t(x, y + 4, t, 's');
  // Ley de Ohm.  params { V, R, max, paso }
  XG.figura('corriente-resistor', {
    ini: () => ({ i: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve la corriente.', manijas: p => [{ k: 'i', min: 0, max: p.max, paso: p.paso, et: 'corriente (A)' }],
    ok: (v, p) => N(v.i * p.R) === p.V, sol: p => ({ i: N(p.V / p.R) }), texto: p => `${N(p.V / p.R)} A`,
    dib: (v, K, p, f) => K.pl([[80, 56], [80, 20], [260, 20], [260, 100], [80, 100], [80, 64]], 'gr') + pila(K, 80, 56, `${p.V} V`) + res(K, 170, 20, `${p.R} Ω`) + Array.from({ length: 6 }, (_, j) => K.c(100 + j * 30, 100, 2 + 3 * v.i / p.max, 'fg')).join('') + K.f(f, K.t(170, 70, `${N(v.i)} · ${p.R} = ${N(v.i * p.R)} V`, 'b')),
    aviso: (v, p) => (v.i * p.R < p.V ? 'Con esa corriente sobraría voltaje.' : 'Para esa corriente haría falta más voltaje.'), bien: (v, p) => `${v.i} por ${p.R}: ${p.V} V.`,
  });
  // Dos resistencias en serie.  params { V, I, R1, max }
  XG.figura('serie-resistencia', {
    ini: () => ({ r: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve la otra resistencia.', manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: 'resistencia (Ω)' }],
    ok: (v, p) => p.I * (p.R1 + v.r) === p.V, sol: p => ({ r: p.V / p.I - p.R1 }), texto: p => `${p.V / p.I - p.R1} Ω`,
    dib: (v, K, p, f) => K.pl([[80, 56], [80, 20], [260, 20], [260, 100], [80, 100], [80, 64]], 'gr') + pila(K, 80, 56, `${p.V} V`) + res(K, 132, 20, `${p.R1} Ω`) + res(K, 208, 20, '?', 'ff') + K.t(170, 92, `${p.I} A`, 's tm') + K.f(f, K.t(170, 64, `${p.I} · (${p.R1} + ${N(v.r)}) = ${N(p.I * (p.R1 + v.r))} V`, 's')),
    aviso: (v, p) => (v.r === p.V / p.I ? 'Esa es la resistencia total: falta quitar la que ya está.' : p.I * (p.R1 + v.r) < p.V ? 'Con esa resistencia pasaría más corriente.' : 'Con esa resistencia pasaría menos corriente.'), bien: (v, p) => `${p.R1} + ${v.r} = ${p.V / p.I} Ω en total.`,
  });
  XG.renglones('paralelo-ramas', { w: 84, x: 280 });
  XG.frases('que-prende');
  XG.ascensor('sube-vatios', 100, 2, neutro);
  XG.renglones('atrae-repele', { w: 104, x: 276 });
  XG.renglones('fuerza-cambia', { w: 96, x: 278 });
})();
;
//#archivo js/games/organelos-escena.js
// Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): partes de la célula, respiración
// celular, fotosíntesis, alimento y enzimas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo
// que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js (usa sus armazones).
//   og-arma-celula     params { tipo: 'animal'|'vegetal', puntos: [parte], metas, fichas, mira, ok }         (XG.rotula)
//   og-quien-hace      params { et, metas, fichas, mira, ok }                                                 (XG.renglones)
//   og-convierte       params { piezas: [{ k, et, va, falta, sobra }], bien }              v { [k]: 0|1 }  dentro o fuera
//   og-caben           params { grande, chico, uno, otro, max }                             v { n }        cuántos caben en fila
//   og-apaga           params { organos: [k], apaga: k }                                     v { [k]: 0|1 }  cuál se apaga
//   og-tamanos         (XG.renglones)       og-bacteria  (XG.frases)
//   og-lanza-tarea     params { tiros: [{ q, r }] }   r: 1 a 4 (PARTES)
//   og-ecuacion        params { metas: [entra, entra, sale, sale], fichas, ok }   (en cualquier orden dentro de cada lado)
//   og-camino-o2       params { metas, fichas, mira, ok }                                                     (XG.rotula)
//   og-reparte-mito    (XG.renglones)
//   og-corredor        params { tabla: [[actividad, porciones por minuto]], min, total }      v { a }
//   og-mete            params { g, max }                                                      v { o, c, h }  moléculas
//   og-respiran        (XG.frases)          og-fermenta (XG.renglones)    og-sube-oxigeno (XG.ascensor)
//   og-entradas        params { metas: [hoja, hoja, raíz, raíz], fichas, ok }
//   og-cloroplastos    params { partes: [{ t, x, y, si, no }], falta, ok }                                    (XG.marca)
//   og-lampara         params { cuentas: [n, n, n] }                                          v { a, b, c }  1 cerca · 3 lejos
//   og-dia-noche       params { noche }                                                       v { o, c }     0 entra · 1 sale
//   og-ciclo           params { metas: [baja, baja, sube, sube], fichas, ok }
//   og-frases-foto     (XG.frases)          og-azucar-destino (XG.renglones)
//   og-burbujas        params { tiros: [{ q, r, c }] }
//   og-cadena          params { metas: [3 de almidón, 3 de proteína], fichas, ok }
//   og-plato           params { comidas: [{ k, et, da: [c, p, g] }], meta: [c, p, g], max }   v { [k] }  porciones
//   og-digestion       (XG.renglones)
//   og-encaja          params { enzimas: [nombre], metas: [sustancia], fichas, mira, ok }                     (XG.rotula)
//   og-temperatura     params { tubos: [{ et, l1, l2, va }] }                                 v { t0, t1, t2 }  0 nada · 1 poco · 2 normal
//   og-proteinas, og-frases-enzima  (XG.frases)
//   og-corta           params { tiros: [{ q, n, k }] }   cortes para trozos de k piezas
(() => {
  const R = Math.round, n2 = x => Math.round(x * 100) / 100, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n2(x)}" cy="${n2(y)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  const ruta = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.mira[i]; };
  // Organelos dibujados: mitocondria (con su membrana plegada), cloroplasto (con pilas verdes), núcleo y ribosomas.
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + 1 * s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');

  // ============================================================================================ 1 · las partes de la célula
  // Célula animal o vegetal con una línea desde cada parte hasta su casilla.
  const PUNTOS = {
    animal: { membrana: [150, 40], nucleo: [88, 92], mitocondria: [136, 136], citoplasma: [104, 168] },
    vegetal: { pared: [150, 22], vacuola: [96, 86], cloroplasto: [150, 140], nucleo: [66, 164] },
  };
  const celulaFondo = (K, p) => {
    let h = '';
    if (p.tipo === 'vegetal') h += K.r(14, 20, 170, 174, 'fn', 20) + ruta('M34 22 H164 Q182 22 182 40 V174 Q182 192 164 192 H34 Q16 192 16 174 V40 Q16 22 34 22 Z', 'xl lg gr') +
      K.r(26, 32, 146, 150, 'fa', 14) + el(92, 88, 48, 36, 'fc') + cloro(K, 150, 140) + cloro(K, 150, 54) + cloro(K, 44, 130, 0.9) + nucleo(K, 66, 160, 17) + mito(K, 110, 156, 0.8);
    else h += el(100, 106, 86, 82, 'fa') + `<ellipse class="xl la gr" cx="100" cy="106" rx="86" ry="82"/>` + nucleo(K, 88, 92, 28) + mito(K, 136, 136) + mito(K, 52, 140, 0.9) + ribos(K, [[140, 72], [152, 92], [60, 60], [50, 100], [100, 50]]);
    return h + p.puntos.map((q, i) => { const [x, y] = PUNTOS[p.tipo][q]; return K.l(x, y, 208, 34 + i * 48, 'lm') + K.c(x, y, 4, 'fk'); }).join('');
  };
  XG.rotula('og-arma-celula', {
    slots: p => p.puntos.map((_, i) => ({ x: 270, y: 34 + i * 48, w: 124, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.metas.join('; '), alto: () => 204, fondo: celulaFondo, aviso: avisa, bien: p => p.ok,
  });
  XG.renglones('og-quien-hace', { w: 112, x: 270 });

  // Arrastrar a la célula animal lo que le falta (o dejarlo fuera).
  const DENTRO = { pared: [170, 18], vacuola: [128, 80], cloroplasto: [222, 118], flagelo: [292, 86], nucleo2: [200, 50] };
  const bandeja = i => [34 + i * 66, 196];
  const pieza = (K, k, on) => {
    if (!on) return '';
    if (k === 'pared') return ruta('M86 14 H254 Q272 14 272 32 V148 Q272 166 254 166 H86 Q68 166 68 148 V32 Q68 14 86 14 Z', 'xl lg gr');
    if (k === 'vacuola') return el(128, 80, 36, 30, 'fc') + `<ellipse class="xl la" cx="128" cy="80" rx="36" ry="30"/>`;
    if (k === 'cloroplasto') return cloro(K, 222, 118) + cloro(K, 198, 142, 0.9) + cloro(K, 160, 38, 0.9);
    if (k === 'flagelo') return ruta('M252 90 q10 -18 20 0 t20 0 t20 0 t20 0', 'xl la gr');
    return nucleo(K, 200, 50, 16);
  };
  XG.figura('og-convierte', {
    ini: p => Object.fromEntries(p.piezas.map(q => [q.k, 0])),
    manijas: p => p.piezas.map((q, i) => ({ k: q.k, min: 0, max: 1, paso: 1, en: v => (v[q.k] > 0.5 ? DENTRO[q.k] : bandeja(i)), de: (x, y) => (y < 172 ? 1 : 0) })),
    ok: (v, p) => p.piezas.every(q => R(v[q.k]) === q.va), sol: p => Object.fromEntries(p.piezas.map(q => [q.k, q.va])),
    texto: p => `Dentro van: ${p.piezas.filter(q => q.va).map(q => q.et).join(', ')}`, alto: () => 248, ms: 1100, pie: 'Arrastra cada pieza dentro del dibujo, o déjala abajo.',
    dib(v, K, p, f) {
      let h = el(170, 90, 94, 68, 'fa') + `<ellipse class="xl la gr" cx="170" cy="90" rx="94" ry="68"/>` + nucleo(K, 164, 130, 19) + mito(K, 232, 70, 0.9) + mito(K, 104, 132, 0.8);
      h += p.piezas.map((q, i) => { const [x, y] = bandeja(i); return pieza(K, q.k, v[q.k] > 0.5) + K.c(x, y, 15, 'fn d') + K.t(x, y + (i % 2 ? 44 : 29), q.et, 's tm'); }).join('');
      const bien = p.piezas.every(q => R(v[q.k]) === q.va);
      return h + K.f(2 * f - 1, K.t(34, 94, bien ? '✓ sí' : '✗ no', bien ? 'b to' : 'b tg'));
    },
    aviso: (v, p) => { const q = p.piezas.find(q => R(v[q.k]) !== q.va); return q ? (q.va ? q.falta : q.sobra) : p.bien; },
    bien: (v, p) => p.bien,
  });

  // Cuántas cosas pequeñas caben en fila a lo ancho de una grande.
  const razon = p => p.grande / p.chico;
  XG.figura('og-caben', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: `${p.otro} en fila` }],
    ok: (v, p) => R(v.n) === razon(p), sol: p => ({ n: razon(p) }), texto: p => `$${p.grande} \\div ${p.chico} = ${razon(p)}$`, alto: () => 236, ms: 1700, pie: 'Mueve cuántos van en fila.',
    dib(v, K, p, f) {
      const n = R(v.n), W = 200, x0 = 40, uw = W * p.chico / p.grande;
      let h = K.r(x0, 28, W, 44, 'fa', 22) + K.t(x0 + W / 2, 18, `${p.uno}: ${p.grande} µm de ancho`, 's ta') + K.l(x0, 80, x0 + W, 80, 'lm') + K.l(x0, 75, x0, 85, 'lm') + K.l(x0 + W, 75, x0 + W, 85, 'lm');
      if (f <= 0) {
        h += K.t(170, 110, `${p.otro}: ${p.chico} µm cada una`, 's tg');
        for (let i = 0; i < n; i++) h += K.r(70 + (i % 8) * 26, 124 + Math.floor(i / 8) * 18, 22, 11, 'fg', 5);
        return h + K.t(170, 170, `${n} en la mano`, 's tm');
      }
      const ver = Math.ceil(n * Math.min(1, f * 1.1));
      for (let i = 0; i < Math.min(ver, n); i++) h += K.r(x0 + i * uw + 0.6, 42, Math.max(2, uw - 1.2), 16, i < razon(p) ? 'fg' : 'ff', 5);
      return h + K.f(2 * f - 1, K.t(170, 130, `${n} × ${p.chico} = ${n * p.chico} µm`, n === razon(p) ? 'b to' : 'b tg'));
    },
    aviso: (v, p) => (v.n > razon(p) ? `${v.n} en fila miden ${v.n * p.chico} µm: se salen de los ${p.grande} µm.` : `${v.n} en fila miden ${v.n * p.chico} µm: todavía sobra espacio.`),
    bien: (v, p) => `Caben ${razon(p)}: ${razon(p)} × ${p.chico} = ${p.grande} µm.`,
  });

  // Apagar un organelo: solo uno explica lo que dejó de ocurrir.
  const ORG = {
    cloroplasto: { n: 'cloroplastos', sin: 'Sin cloroplastos', hace: 'hacer azúcar con la luz', pos: [92, 46] },
    mitocondria: { n: 'mitocondrias', sin: 'Sin mitocondrias', hace: 'sacar casi toda la energía útil', pos: [246, 46] },
    ribosoma: { n: 'ribosomas', sin: 'Sin ribosomas', hace: 'fabricar proteínas', pos: [246, 94] },
    vacuola: { n: 'vacuola', sin: 'Sin vacuola', hace: 'guardar agua y sostener firme', pos: [92, 94] },
  };
  const organo = (K, k, [x, y], on) => {
    if (!on) return el(x, y, 20, 13, 'fn d') + K.l(x - 7, y - 6, x + 7, y + 6, 'lm') + K.l(x - 7, y + 6, x + 7, y - 6, 'lm');
    if (k === 'cloroplasto') return cloro(K, x, y, 1.2);
    if (k === 'mitocondria') return mito(K, x, y, 1.2);
    if (k === 'ribosoma') return ribos(K, [[x - 14, y - 4], [x - 5, y + 6], [x + 4, y - 6], [x + 13, y + 3], [x - 2, y - 1]]);
    return el(x, y, 24, 17, 'fc') + `<ellipse class="xl la" cx="${x}" cy="${y}" rx="24" ry="17"/>`;
  };
  const apagados = (v, p) => p.organos.filter(k => R(v[k]) === 0);
  XG.figura('og-apaga', {
    ini: p => Object.fromEntries(p.organos.map(k => [k, 1])),
    manijas: p => p.organos.map(k => ({ k, min: 0, max: 1, paso: 1, et: `${ORG[k].n}: ¿funciona? sí o no`, rot: v => (v[k] > 0.5 ? 'sí' : 'no') })),
    ok: (v, p) => apagados(v, p).join() === p.apaga, sol: p => Object.fromEntries(p.organos.map(k => [k, k === p.apaga ? 0 : 1])),
    texto: p => `Se apagan los de «${ORG[p.apaga].n}»`, alto: p => 152 + p.organos.length * 44, ms: 1300, pie: 'Apaga la parte que explica el daño.',
    dib(v, K, p, f) {
      let h = ruta('M30 24 H310 Q326 24 326 40 V112 Q326 128 310 128 H30 Q14 128 14 112 V40 Q14 24 30 24 Z', 'xl lg gr') + nucleo(K, 170, 76, 24) + K.t(170, 16, 'célula de una hoja', 's tm');
      h += p.organos.map(k => { const [x, y] = ORG[k].pos; return organo(K, k, [x, y], v[k] > 0.5) + K.t(x < 170 ? x - 20 : x + 20, y + 26, ORG[k].n, 's'); }).join('');
      const l = apagados(v, p), bien = l.join() === p.apaga;
      return h + K.f(2 * f - 1, K.t(170, 142, l.length === 1 ? `se detiene: ${ORG[l[0]].hace}` : l.length ? 'se detienen varias tareas' : 'todo sigue igual', bien ? 's to' : 's tg'));
    },
    aviso: (v, p) => {
      const l = apagados(v, p);
      if (!l.length) return 'Así todo sigue funcionando: apaga una parte.';
      if (l.length > 1) return 'Apaga una sola parte: las demás tareas tienen que seguir.';
      return `Al apagar «${ORG[l[0]].n}» se detiene ${ORG[l[0]].hace}, y eso no es lo que pasó.`;
    },
    bien: (v, p) => `${ORG[p.apaga].sin}, se detiene esto: ${ORG[p.apaga].hace}.`,
  });
  XG.renglones('og-tamanos', { w: 140, x: 256 });
  XG.frases('og-bacteria');

  // En movimiento: la señal vuela hasta la parte que hace la tarea.
  const PARTES = ['membrana', 'núcleo', 'mitocondria', 'ribosoma', 'pared'];
  const HACE = ['la membrana controla qué entra y sale', 'el núcleo guarda el ADN', 'la mitocondria saca energía útil', 'el ribosoma fabrica proteínas', 'la pared da forma y sostén'];
  const PX = i => 44 + i * 63;
  XG.tiros('og-lanza-tarea', {
    perilla: () => ({ et: 'hacia cuál', min: 0, max: PARTES.length, cara: v => v, lee: v => (v ? PARTES[v - 1] : 'estira y suelta') }), meta: t => t.r, alto: 168, ms: 1300,
    dib(t, v, K, p, f) {
      let h = PARTES.map((n, i) => {
        const x = PX(i), llega = v != null && f >= 1 && v === i + 1;
        return K.c(x, 56, 26, llega ? (v === t.r ? 'fo' : 'ff') : 'fc') + K.t(x, 62, i + 1, 'b') + K.t(x, i % 2 ? 114 : 98, n, 's');
      }).join('');
      if (v == null) return h + K.c(20, 150, 9, 'fA') + K.t(36, 155, 'la señal sale de aquí', 's tm', 'start');
      const x = 20 + (PX(v - 1) - 20) * f, y = 150 + (56 - 150) * f - 30 * Math.sin(Math.PI * f);
      return h + (f < 1 ? K.c(x, y, 9, 'fA') : '');
    },
    falla: (t, v) => `Ahí no: ${HACE[v - 1]}.`,
    cuenta: t => `${PARTES[t.r - 1]}`, pie: 'Estira hasta el número de la parte y suelta.',
  });

  // ================================================================================================== 2 · respiración celular
  // Dos lados que aceptan sus fichas en cualquier orden.
  const lados = (q, p) => { const v = q.map(l => l[0]); return [0, 2].flatMap(a => { const queda = p.metas.slice(a, a + 2); return [a, a + 1].map(i => { const j = queda.indexOf(v[i]); if (j < 0) return false; queda.splice(j, 1); return true; }); }); };
  XG.rotula('og-ecuacion', {
    slots: () => [{ x: 90, y: 44, w: 112, h: 38 }, { x: 250, y: 44, w: 112, h: 38 }, { x: 90, y: 134, w: 112, h: 38 }, { x: 250, y: 134, w: 112, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} → ${p.metas[2]} + ${p.metas[3]} + energía`, alto: () => 182, juzga: lados,
    fondo: K => K.t(170, 14, 'lo que la célula gasta', 's tm') + K.t(170, 50, '+', 'B') + K.ar(110, 70, 110, 108, 'la gr') + K.t(124, 94, 'respiración', 's ta', 'start') + K.t(170, 140, '+', 'B') + K.t(170, 174, 'lo que sale, además de energía', 's tm'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Hay una ficha que no es de la respiración: ¿qué gasta la célula y qué le queda?' : 'Arriba va lo que la célula gasta (el alimento y el gas que lo acompaña) y abajo lo que resulta.'),
    bien: p => p.ok,
  });
  XG.rotula('og-camino-o2', {
    slots: () => [{ x: 80, y: 46, w: 124, h: 40 }, { x: 262, y: 46, w: 124, h: 40 }, { x: 262, y: 134, w: 124, h: 40 }, { x: 80, y: 134, w: 124, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' → '), alto: () => 184, aviso: avisa, bien: p => p.ok,
    fondo: K => K.t(80, 16, '1 · empieza aquí', 's ta') + K.t(262, 16, '2', 's tm') + K.t(262, 176, '3', 's tm') + K.t(80, 176, '4 · se usa aquí', 's ta') +
      K.ar(146, 46, 196, 46, 'la gr') + K.ar(262, 70, 262, 110, 'la gr') + K.ar(196, 134, 146, 134, 'la gr') + K.t(171, 94, 'O₂', 'b tg'),
  });
  XG.renglones('og-reparte-mito', { w: 112, x: 270 });

  // El esfuerzo de quien corre: cuál actividad gasta lo que se midió.
  const meta = p => p.tabla.findIndex(([, r]) => r * p.min === p.total);
  XG.figura('og-corredor', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.tabla.length - 1, paso: 1, et: 'actividad (número de la tabla)', rot: v => String(R(v.a) + 1) }],
    ok: (v, p) => R(v.a) === meta(p), sol: p => ({ a: meta(p) }), texto: p => `$${p.total} \\div ${p.min} = ${p.total / p.min}$: ${p.tabla[meta(p)][0]}`, alto: () => 250, ms: 1500, pie: 'Mueve la actividad que hacía.',
    dib(v, K, p, f) {
      const a = R(v.a);
      let h = K.t(170, 14, 'oxígeno que gasta el músculo cada minuto', 's tm');
      p.tabla.forEach(([n, r], i) => {
        const x = 36 + i * 67;
        h += K.r(x - 31, 24, 62, 62, i === a ? 'fa' : 'fc', 10) + K.t(x, 40, i + 1, 's tm') + K.t(x, 57, r, 'b') + K.t(x, 76, n, 's');
      });
      // La persona que corre: se mueve más cuanto más intensa es la actividad elegida.
      const x = 60 + f * a * 55, y = 142;
      h += K.l(20, 164, 320, 164, 'lm') + K.c(x, y - 26, 7, 'fA') + K.l(x, y - 18, x - a * 2, y + 2, 'la gr') + K.l(x - a * 2, y + 2, x - 12 - a * 2, y + 20, 'la gr') + K.l(x - a * 2, y + 2, x + 10, y + 20, 'la gr') + K.l(x - a, y - 10, x + 13, y - 2 - a * 2, 'la gr') + K.l(x - a, y - 10, x - 14, y - 4, 'la gr');
      return h + (f < 1 ? K.t(170, 188, `midieron ${p.total} porciones en ${p.min} minutos`, 's tg') : K.t(170, 188, `${p.min} × ${p.tabla[a][1]} = ${p.min * p.tabla[a][1]} porciones`, a === meta(p) ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.tabla[R(v.a)][1] * p.min > p.total ? `En ${p.min} minutos, esa actividad gastaría más de ${p.total}. Reparte lo medido entre los minutos.` : `En ${p.min} minutos, esa actividad gastaría menos de ${p.total}. Reparte lo medido entre los minutos.`),
    bien: (v, p) => `Cada minuto gastó ${p.total / p.min} porciones: estaba en «${p.tabla[meta(p)][0]}».`,
  });

  // La mitocondria: para g glucosas, cuántas moléculas entran y salen.
  const glu = (K, x, y, r = 10) => K.p(idx(6, () => true).map(i => [x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]), 'fg');
  const monton = (K, x, y, n, cls) => idx(n, () => true).map(i => K.c(x + (i % 6) * 12.5, y + Math.floor(i / 6) * 12.5, 5, cls)).join('');
  const MOL = ['o', 'c', 'h'];
  XG.figura('og-mete', {
    ini: () => ({ o: 0, c: 0, h: 0 }),
    manijas: p => [{ k: 'o', et: 'oxígeno que entra' }, { k: 'c', et: 'CO₂ que sale' }, { k: 'h', et: 'agua que sale' }].map(m => ({ ...m, min: 0, max: p.max, paso: 1 })),
    ok: (v, p) => MOL.every(k => R(v[k]) === 6 * p.g), sol: p => ({ o: 6 * p.g, c: 6 * p.g, h: 6 * p.g }), texto: p => `Por cada glucosa son 6: $${p.g} \\cdot 6 = ${6 * p.g}$ de cada una`, alto: () => 284, ms: 1400, pie: 'Cuenta las moléculas para todas las glucosas.',
    dib(v, K, p, f) {
      let h = el(168, 72, 54, 36, 'ff') + K.pl([[128, 72], [142, 54], [156, 90], [170, 54], [184, 90], [198, 54], [208, 72]], 'lf') + K.t(168, 124, 'mitocondria', 's tf');
      h += K.t(48, 14, `glucosa: ${p.g}`, 's tg') + idx(p.g, () => true).map(i => glu(K, 24 + i * 24, 34)).join('') + K.t(48, 66, `oxígeno: ${R(v.o)}`, 's ta') + monton(K, 16, 80, R(v.o), 'fa');
      h += K.t(290, 14, `CO₂: ${R(v.c)}`, 's') + monton(K, 259, 28, R(v.c), 'fc') + K.t(290, 76, `agua: ${R(v.h)}`, 's ta') + monton(K, 259, 90, R(v.h), 'fv');
      h += K.ar(92, 72, 110, 72, 'la') + K.ar(226, 72, 246, 72, 'la');
      return h + K.f(2 * f - 1, K.t(168, 24, MOL.every(k => R(v[k]) === 6 * p.g) ? 'completo' : 'no cuadra', MOL.every(k => R(v[k]) === 6 * p.g) ? 'to' : 'tg'));
    },
    aviso: (v, p) => { if (p.g > 1 && MOL.every(k => R(v[k]) === 6)) return 'Eso es lo de una sola glucosa: mira cuántas llegaron.'; const k = MOL.find(k => R(v[k]) !== 6 * p.g); return `Revisa ${k === 'o' ? 'el oxígeno' : k === 'c' ? 'el CO₂' : 'el agua'}: piensa cuántas van por cada glucosa y cuántas glucosas hay.`; },
    bien: (v, p) => `Con ${p.g} glucosas son ${6 * p.g} de oxígeno, ${6 * p.g} de CO₂ y ${6 * p.g} de agua.`,
  });
  XG.frases('og-respiran');
  XG.renglones('og-fermenta', { w: 124, x: 266 });
  XG.ascensor('og-sube-oxigeno', 40, 1, ['Subió de más: revisa cuántas van por cada glucosa.', 'Se quedó corto: revisa cuántas van por cada glucosa.']);

  // ===================================================================================================== 3 · fotosíntesis
  const hoja = (K, x, y, w, ang = 0, cls = 'fo') => `<g transform="rotate(${ang} ${x} ${y})">${ruta(`M${x} ${y} C${x + w * 0.25} ${y - w * 0.34} ${x + w * 0.75} ${y - w * 0.34} ${x + w} ${y} C${x + w * 0.75} ${y + w * 0.34} ${x + w * 0.25} ${y + w * 0.34} ${x} ${y} Z`, `xf ${cls}`)}${K.l(x + 4, y, x + w - 6, y, 'lo')}</g>`;
  const planta = K => K.l(90, 150, 90, 38, 'lo gr') + hoja(K, 90, 62, 74, -14) + hoja(K, 90, 94, 62, 196) + hoja(K, 90, 44, 46, 218) +
    K.l(14, 150, 176, 150, 'lg gr') + [[-34, 44], [-14, 54], [4, 58], [22, 50], [40, 38]].map(([dx, dy]) => ruta(`M90 150 q${dx * 0.4} ${dy * 0.5} ${dx} ${dy}`, 'xl lg')).join('');
  XG.rotula('og-entradas', {
    slots: () => [{ x: 272, y: 46, w: 108, h: 36 }, { x: 272, y: 88, w: 108, h: 36 }, { x: 272, y: 160, w: 108, h: 36 }, { x: 272, y: 202, w: 108, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Por la hoja: ${p.metas.slice(0, 2).join(' y ')}. Por la raíz: ${p.metas.slice(2).join(' y ')}.`, alto: () => 226, juzga: lados,
    fondo: K => planta(K) + K.t(272, 18, 'por la hoja', 's to') + K.t(272, 132, 'por la raíz', 's tg') + K.l(168, 48, 214, 58, 'lm') + K.l(114, 188, 214, 180, 'lm'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Una ficha no entra: la planta la fabrica o la suelta.' : 'Piensa qué está en el aire y arriba, y qué está en el suelo.'),
    bien: p => p.ok,
  });
  XG.marca('og-cloroplastos', {
    sitios: p => p.partes.map(q => ({ x: q.x, y: q.y, w: 104, h: 40 })), cara: (K, p, i) => K.t(p.partes[i].x, p.partes[i].y + 5, p.partes[i].t, 's'), alto: () => 236,
    fondo: (K, p) => p.partes.map(q => K.l(q.x, q.y, q.a[0], q.a[1], 'lm d')).join('') + K.l(14, 150, 326, 150, 'lg gr') + K.t(318, 144, 'suelo', 's tg', 'end') + K.l(170, 150, 170, 30, 'lo gr') + hoja(K, 170, 58, 56, -20) + hoja(K, 170, 82, 56, 200) +
      [[-40, 40], [0, 66], [40, 44]].map(([dx, dy]) => ruta(`M170 150 q${dx * 0.4} ${dy * 0.5} ${dx} ${dy}`, 'xl lg')).join('') + el(212, 196, 18, 12, 'fg'),
    sol: p => idx(p.partes.length, i => p.partes[i].si), nombre: (p, i) => p.partes[i].t,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.partes[k].si); return i >= 0 ? p.partes[i].no : p.falta; },
    bien: p => p.ok, texto: p => p.partes.filter(q => q.si).map(q => q.t).join('; '), pie: 'Toca todas las partes que cumplen.',
  });

  // Tres montajes iguales con distinta cantidad de burbujas: ¿a qué distancia estaba cada lámpara?
  const LAMP = ['a', 'b', 'c'];
  const lejos = p => p.cuentas.map(n => 1 + p.cuentas.filter(m => m > n).length);
  XG.figura('og-lampara', {
    ini: () => ({ a: 2, b: 2, c: 2 }),
    manijas: () => LAMP.map(k => ({ k, min: 1, max: 3, paso: 1, et: `vaso ${k.toUpperCase()}: 1 cerca · 3 lejos` })),
    ok: (v, p) => LAMP.every((k, i) => R(v[k]) === lejos(p)[i]), sol: p => Object.fromEntries(LAMP.map((k, i) => [k, lejos(p)[i]])),
    texto: p => LAMP.map((k, i) => `${k.toUpperCase()}: distancia ${lejos(p)[i]}`).join('; '), alto: () => 304, ms: 1600, pie: 'Pon la lámpara de cada vaso a su distancia.',
    dib(v, K, p, f) {
      return LAMP.map((k, i) => {
        const x = 60 + i * 110, y = 14 + (v[k] - 1) * 18;
        let h = K.c(x, y + 8, 9, 'fG') + K.p([[x - 14, y], [x + 14, y], [x + 7, y - 9], [x - 7, y - 9]], 'fc') + K.l(x, y + 20, x, y + 27, 'lg') + K.l(x - 13, y + 18, x - 17, y + 24, 'lg') + K.l(x + 13, y + 18, x + 17, y + 24, 'lg');
        h += K.r(x - 34, 80, 68, 62, 'fa', 8) + hoja(K, x - 18, 128, 36, -30);
        for (let j = 0; j < Math.round(p.cuentas[i] / 3); j++) h += K.c(x - 24 + (j * 17) % 50, 90 + (j * 11) % 34 - (f * 6) % 5, 2.6, 'fc');
        return h + K.t(x, 160, `${p.cuentas[i]} por minuto`, 's') + K.t(x - 44, 116, k.toUpperCase(), 'ta') + K.f(2 * f - 1, K.t(x + 44, 116, R(v[k]) === lejos(p)[i] ? '✓' : '✗', R(v[k]) === lejos(p)[i] ? 'to' : 'tg'));
      }).join('');
    },
    aviso: (v, p) => { const i = LAMP.findIndex((k, i) => R(v[k]) !== lejos(p)[i]); return `Revisa el vaso ${LAMP[i].toUpperCase()}: compara sus burbujas con las de los otros dos. ¿Más luz da más o menos burbujas?`; },
    bien: () => 'Cuanto más cerca la lámpara, más luz llega y más burbujas de oxígeno salen.',
  });

  // De día con buena luz o de noche: hacia dónde van los dos gases en la hoja.
  const solGas = p => (p.noche ? { o: 0, c: 1 } : { o: 1, c: 0 });
  // lado: −1 a la izquierda de la hoja, 1 a la derecha. La flecha entra a la hoja o sale de ella.
  const flechaGas = (K, lado, v, nombre) => {
    const lejos = 170 + lado * 132, cerca = 170 + lado * 62;
    return K.t(170 + lado * 108, 152, nombre, 's ta') + (v === 0 ? K.ar(lejos, 46, cerca, 94, 'la gr') + K.t(lejos, 34, 'entra', 's')
      : v === 1 ? K.ar(cerca, 94, lejos, 46, 'lg gr') + K.t(lejos, 34, 'sale', 's') : K.t(lejos, 66, '?', 'B tm'));
  };
  XG.figura('og-dia-noche', {
    ini: () => ({ o: 2, c: 2 }),
    manijas: () => [{ k: 'o', et: 'oxígeno: ↓ entra · ↑ sale', min: 0, max: 2, paso: 1, rot: v => ['↓', '↑', '?'][R(v.o)] }, { k: 'c', et: 'CO₂: ↓ entra · ↑ sale', min: 0, max: 2, paso: 1, rot: v => ['↓', '↑', '?'][R(v.c)] }],
    ok: (v, p) => R(v.o) === solGas(p).o && R(v.c) === solGas(p).c, sol: p => solGas(p),
    texto: p => (p.noche ? 'De noche: entra oxígeno y sale CO₂' : 'Con buena luz: sale oxígeno y entra CO₂'), alto: () => 264, ms: 1300, pie: 'Apunta cada gas.',
    dib(v, K, p, f) {
      let h = p.noche ? K.c(170, 24, 15, 'fc') + K.c(178, 18, 12, 'fop') : K.c(170, 24, 13, 'fG') + idx(8, () => true).map(i => { const [x, y] = K.at(170, 24, 20, i * 45), [a, b] = K.at(170, 24, 26, i * 45); return K.l(x, y, a, b, 'lg'); }).join('');
      h += hoja(K, 102, 106, 136, 0) + K.t(170, 60, p.noche ? 'noche' : 'mucha luz', 's tm');
      h += flechaGas(K, -1, R(v.o), 'oxígeno') + flechaGas(K, 1, R(v.c), 'CO₂');
      const bien = R(v.o) === solGas(p).o && R(v.c) === solGas(p).c;
      return h + K.f(2 * f - 1, K.t(170, 160, bien ? 'así pasan los gases' : 'así no es', bien ? 'to' : 'tg'));
    },
    aviso: (v, p) => (v.o === 2 || v.c === 2 ? 'Falta apuntar un gas: muévelo.' : p.noche ? 'Sin luz no hay fotosíntesis, pero la respiración sigue. ¿Qué gasta y qué suelta al respirar?' : 'Con buena luz la fotosíntesis le gana a la respiración. ¿Qué gasta la fotosíntesis y qué suelta?'),
    bien: (v, p) => (p.noche ? 'De noche solo respira: toma oxígeno y suelta CO₂.' : 'Con buena luz toma CO₂ y suelta oxígeno.'),
  });
  XG.rotula('og-ciclo', {
    slots: () => [{ x: 64, y: 82, w: 106, h: 36 }, { x: 64, y: 126, w: 106, h: 36 }, { x: 276, y: 82, w: 106, h: 36 }, { x: 276, y: 126, w: 106, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Bajan ${p.metas[0]} y ${p.metas[1]}; suben ${p.metas[2]} y ${p.metas[3]}.`, alto: () => 208, juzga: lados,
    fondo: K => K.r(80, 6, 180, 34, 'fo', 12) + K.t(170, 28, 'cloroplasto', '') + K.r(80, 168, 180, 34, 'ff', 12) + K.t(170, 190, 'mitocondria', '') +
      K.ar(138, 46, 138, 162, 'la gr') + K.ar(202, 162, 202, 46, 'lg gr') + K.t(64, 56, 'bajan', 's ta') + K.t(276, 56, 'suben', 's tg'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Una ficha no viaja entre los dos: busca lo que uno fabrica y el otro gasta.' : 'Lo que baja sale de la fotosíntesis; lo que sube sale de la respiración.'),
    bien: p => p.ok,
  });
  XG.frases('og-frases-foto');
  XG.renglones('og-azucar-destino', { w: 112, x: 270 });
  // En movimiento: las burbujas suben desde la planta de agua.
  XG.tiros('og-burbujas', {
    perilla: () => ({ et: 'burbujas', min: 0, max: 45, cara: v => v, lee: v => `${v} burbujas` }), meta: t => t.r, alto: 176, ms: 1500,
    dib(t, v, K, p, f) {
      let h = K.r(70, 14, 200, 152, 'fa', 14) + hoja(K, 118, 146, 62, -38) + hoja(K, 152, 148, 62, -90) + hoja(K, 178, 146, 54, -140) + K.l(78, 30, 262, 30, 'la d');
      if (v != null) for (let i = 0; i < v; i++) {
        const x = 90 + (i % 9) * 20, destino = 44 + Math.floor(i / 9) * 17, y = 132 + (destino - 132) * Math.min(1, f * 1.5 - i / v * 0.5);
        if (f > i / v * 0.33) h += K.c(x, Math.min(132, y), 6, f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fc');
      }
      return h + (v != null && f >= 1 ? K.t(306, 92, v, v === t.r ? 'b to' : 'b tg') : '');
    },
    falla: (t, v) => (v > t.r ? 'Son demasiadas: calcula cuántos tramos de tiempo iguales hay.' : 'Faltan burbujas: calcula cuántos tramos de tiempo iguales hay.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta tu cuenta y suelta: suben las burbujas.',
  });

  // ================================================================================================= 4 · alimento y enzimas
  XG.rotula('og-cadena', {
    slots: () => [0, 1].flatMap(f => [0, 1, 2].map(i => ({ x: 60 + i * 110, y: 48 + f * 80, w: 100, h: 38 }))),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Almidón: ${p.metas[0]}, ${p.metas[1]}, ${p.metas[2]}. Proteína: ${p.metas[3]}, ${p.metas[4]}, ${p.metas[5]}.`, alto: () => 156,
    fondo: K => [0, 1].map(f => K.t(170, 18 + f * 80, f ? 'un trozo de proteína' : 'un trozo de almidón', f ? 's tf' : 's tg') + K.l(110, 48 + f * 80, 120, 48 + f * 80, 'gr') + K.l(220, 48 + f * 80, 230, 48 + f * 80, 'gr')).join(''),
    aviso: q => (q.slice(0, 3).some(l => l[0] !== 'glucosa') ? 'Revisa el almidón: es una cadena hecha de un solo tipo de azúcar.' : 'Revisa la proteína: sus piezas son las que llevan «amino» en el nombre.'),
    bien: p => p.ok,
  });
  // Servir el plato: las porciones deben llenar justo las tres barras.
  const NUT = [['C', 'fg', 'carbohidratos'], ['P', 'ff', 'proteínas'], ['G', 'fa', 'grasas']];
  const suma = (v, p) => [0, 1, 2].map(j => p.comidas.reduce((s, c) => s + R(v[c.k]) * c.da[j], 0));
  const solPlato = p => {
    const m = p.max + 1;
    for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) for (let c = 0; c < m; c++) {
      const v = { [p.comidas[0].k]: a, [p.comidas[1].k]: b, [p.comidas[2].k]: c };
      if (suma(v, p).join() === p.meta.join()) return v;
    }
    return null;
  };
  XG.figura('og-plato', {
    ini: p => Object.fromEntries(p.comidas.map(c => [c.k, 0])),
    manijas: p => p.comidas.map(c => ({ k: c.k, min: 0, max: p.max, paso: 1, et: `porciones de ${c.et}` })),
    ok: (v, p) => suma(v, p).join() === p.meta.join(), sol: p => solPlato(p),
    texto: p => p.comidas.map(c => `${solPlato(p)[c.k]} de ${c.et}`).join('; '), alto: () => 268, ms: 1500, pie: 'Sirve las porciones; las barras se llenan al comprobar.',
    dib(v, K, p, f) {
      let h = K.t(10, 14, 'una porción da', 's tm', 'start') + NUT.map(([n], j) => K.t(106 + j * 26, 14, n, 's')).join('');
      p.comidas.forEach((c, i) => { h += K.t(10, 36 + i * 20, c.et, 's', 'start') + c.da.map((q, j) => K.t(106 + j * 26, 36 + i * 20, q, 's')).join(''); });
      const tot = suma(v, p);
      NUT.forEach(([n, cls, nom], j) => {
        const y = 22 + j * 32, u = 9;
        h += K.t(192, y + 4, nom, 's tm', 'start') + K.r(192, y + 9, 12 * u, 11, 'fc', 5) + K.l(192 + p.meta[j] * u, y + 5, 192 + p.meta[j] * u, y + 24, 'lo gr') + K.t(318, y + 18, p.meta[j], 's to', 'start');
        if (f > 0) h += K.r(192, y + 9, Math.min(12.6, tot[j] * f) * u, 11, cls, 5);
      });
      return h + K.f(2 * f - 1, K.t(90, 102, `C ${tot[0]} · P ${tot[1]} · G ${tot[2]}`, tot.join() === p.meta.join() ? 's to' : 's tg'));
    },
    aviso: (v, p) => { const t = suma(v, p), j = [0, 1, 2].find(j => t[j] !== p.meta[j]); return `En ${NUT[j][2]} llevas ${t[j]} y la raya pide ${p.meta[j]}. Cambia las porciones que dan ${NUT[j][0]}.`; },
    bien: () => 'Las tres barras quedaron justo en su raya.',
  });
  XG.renglones('og-digestion', { w: 176, x: 224 });
  // Cada enzima tiene un hueco con su forma.
  const HUECO = [x => `L${x} -14 L${x - 16} 0 L${x} 14`, x => `L${x} -12 L${x - 18} -12 L${x - 18} 12 L${x} 12`, x => `L${x} -13 C${x - 24} -13 ${x - 24} 13 ${x} 13`];
  const enzima = (K, y, k, nombre) => `<g transform="translate(0 ${y})">${ruta(`M26 -22 H104 ${HUECO[k % 3](104)} L104 22 H26 Q12 22 12 8 V-8 Q12 -22 26 -22 Z`, 'xf fv')}</g>` + K.t(50, y + 5, nombre, 's');
  XG.rotula('og-encaja', {
    slots: p => p.enzimas.map((_, i) => ({ x: 256, y: 34 + i * 58, w: 116, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.enzimas.map((e, i) => `${e}: ${p.metas[i]}`).join('; '), alto: p => p.enzimas.length * 58 + 8, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.enzimas.map((e, i) => enzima(K, 34 + i * 58, i, e) + K.l(112, 34 + i * 58, 192, 34 + i * 58, 'lm d')).join(''),
  });
  // Tres tubos con historias distintas: cuánto trabaja la enzima ahora.
  const TUBOS = ['t0', 't1', 't2'], NIVEL = ['nada', 'poco', 'normal'];
  XG.figura('og-temperatura', {
    ini: () => ({ t0: 1, t1: 1, t2: 1 }),
    manijas: p => p.tubos.map((t, i) => ({ k: TUBOS[i], min: 0, max: 2, paso: 1, et: `tubo ${t.et}: 0 nada · 1 poco · 2 normal` })),
    ok: (v, p) => p.tubos.every((t, i) => R(v[TUBOS[i]]) === t.va), sol: p => Object.fromEntries(p.tubos.map((t, i) => [TUBOS[i], t.va])),
    texto: p => p.tubos.map(t => `${t.et}: ${NIVEL[t.va]}`).join('; '), alto: () => 320, ms: 1600, pie: 'Marca cuánto trabaja ahora la enzima de cada tubo.',
    dib(v, K, p, f) {
      return p.tubos.map((t, i) => {
        const x = 60 + i * 110, q = R(v[TUBOS[i]]), bien = q === t.va;
        let h = K.t(x, 14, `tubo ${t.et}`, 'ta') + ruta(`M${x - 17} 24 V96 Q${x - 17} 112 ${x} 112 Q${x + 17} 112 ${x + 17} 96 V24`, 'xl') + ruta(`M${x - 15} 52 V96 Q${x - 15} 110 ${x} 110 Q${x + 15} 110 ${x + 15} 96 V52 Z`, 'xf fa');
        for (let j = 0; f > 0 && j < t.va * 4; j++) h += K.f(2 * f - 1, K.c(x - 8 + (j * 9) % 18, 100 - j * 6, 2.8, 'fc'));
        return h + K.t(x, 130, t.l1, 's') + K.t(x, 147, t.l2, 's') + K.t(x, 168, NIVEL[q], f >= 1 ? (bien ? 'to' : 'tg') : 'tm');
      }).join('');
    },
    aviso: (v, p) => { const i = p.tubos.findIndex((t, i) => R(v[TUBOS[i]]) !== t.va); return `Tubo ${p.tubos[i].et}: ¿su enzima solo pasó o está en frío, o llegó a hervir y perdió la forma?`; },
    bien: () => 'El frío solo frena; hervir daña la forma, y esa enzima ya no trabaja.',
  });
  XG.frases('og-proteinas');
  XG.frases('og-frases-enzima');
  // En movimiento: las tijeras cortan la cadena tantas veces como diga la perilla.
  const cortes = t => t.n / t.k - 1;
  XG.tiros('og-corta', {
    perilla: () => ({ et: 'cortes', min: 0, max: 14, cara: v => v, lee: v => `${v} cortes` }), meta: t => cortes(t), alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const paso = 300 / t.n, X = i => 20 + paso * (i + 0.5), r = Math.min(10, paso * 0.34), hechos = v == null ? 0 : Math.min(t.n - 1, Math.ceil(v * f));
      // Los cortes caen entre trozos de k piezas; los que sobran parten un trozo.
      const buenos = idx(t.n - 1, i => (i + 1) % t.k === 0), otros = idx(t.n - 1, i => (i + 1) % t.k !== 0);
      const donde = new Set([...buenos, ...otros].slice(0, hechos));
      let h = K.t(170, 20, `cadena de ${t.n} piezas`, 's tm');
      for (let i = 0; i < t.n - 1; i++) if (!donde.has(i)) h += K.l(X(i) + r, 70, X(i + 1) - r, 70, 'gr');
      for (let i = 0; i < t.n; i++) h += K.c(X(i), 70, r, v != null && f >= 1 ? (v === cortes(t) ? 'fo' : 'ff') : 'fg');
      for (const i of donde) { const x = (X(i) + X(i + 1)) / 2; h += K.l(x, 48, x, 92, 'lf d'); }
      return h + (v != null && f >= 1 ? K.t(170, 128, `${v} cortes dejan ${Math.min(t.n, v + 1)} trozos`, v === cortes(t) ? 'to' : 'tg') : K.t(170, 128, t.k > 1 ? `se piden trozos de ${t.k} piezas` : 'se piden piezas sueltas', 's tg'));
    },
    falla: (t, v) => (v > cortes(t) ? 'Cortaste de más: cuenta cuántos trozos deben quedar. Cada corte agrega un solo trozo.' : 'Faltan cortes: cuenta cuántos trozos deben quedar. Cada corte agrega un solo trozo.'),
    cuenta: t => `$${t.n} \\div ${t.k} - 1 = ${cortes(t)}$`, pie: 'Estira hasta el número de cortes y suelta.',
  });
})();
;
//#archivo js/games/inferir-escena.js
// Ejercicios de lectura sobre la hoja · Preicfes «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir). Van por datos.
{
  const { esc, completo, hoja, zona, zonas, toca } = HOJA;
  // Dos pistas arriba y, debajo, lo que juntas permiten saber. Sobran fichas: detalles y conclusiones que se pasan.
  zonas('suma-pistas', {
    varias: true, rot: (p, i) => ['pista', 'deducción'][i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-marco"><small>dos pistas del texto</small>${zona(0, 'las pistas', '', 'las pistas')}</div><div class="hj-marco"><small>entonces se puede saber que…</small>${zona(1, 'la deducción', '', 'la deducción')}</div>${completo(p.doc)}`,
    ayuda: 'Lleva arriba las dos pistas y abajo lo que juntas permiten saber. Sobran fichas.',
  });
  // Se tachan las palabras que opinan; lo que queda es el hecho.
  const trozos = p => p.texto.split('|');
  toca('quita-opinion', {
    modo: 'tacha', claves: p => trozos(p).map((_, i) => i).filter(i => i % 2),
    texto: p => `Queda: ${trozos(p).filter((_, i) => !p.va.includes(i)).join('').replace(/\s+/g, ' ').replace(/ ([,.;])/g, '$1').trim()}`,
    ayuda: 'Toca una palabra para tacharla; otro toque la devuelve.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${trozos(p).map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.doc)}`,
  });
}
;
//#archivo js/games/ingles-base-escena.js
// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): huecos de gramática sobre la hoja y tres
// escenas que se mueven (un número, un reloj y un gato que cambia de lugar). Ninguna dice la respuesta mientras se responde.
// Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   llena-hueco    params { lineas: [[antes, después]], fichas, va, mira, doc }
//   numero-ingles  params { n }                       v { t, u }  decenas y unidades
//   reloj-ingles   params { h, m }                    v { h, m }  hora y minutos
//   pon-gato       params { meta: 'on' | 'under' | 'next' | 'in' }   v { p }
(() => {
  const { esc, completo, zona, zonas } = HOJA;
  zonas('llena-hueco', {
    rot: (p, i) => `hueco ${i + 1}`,
    escena: p => `<div class="hj-pares">${p.lineas.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '…', 'en-linea', `hueco ${i + 1}`)} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Lleva a cada hueco la palabra que completa la oración. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------------ el número
  XG.figura('numero-ingles', {
    ini: () => ({ t: 0, u: 0 }), alto: () => 236, ms: 1000, pie: 'Mueve las decenas y las unidades.',
    manijas: () => [{ k: 't', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }],
    ok: (v, p) => v.t * 10 + v.u === p.n, sol: p => ({ t: Math.floor(p.n / 10), u: p.n % 10 }), texto: p => `Es el ${p.n}`,
    dib(v, K, p, f) {
      let h = K.r(96, 12, 66, 88, 'fc', 10) + K.r(178, 12, 66, 88, 'fc', 10) + K.t(129, 70, v.t, 'B') + K.t(211, 70, v.u, 'B');
      return h + (f >= 1 ? K.t(170, 128, v.t * 10 + v.u === p.n ? 'ese es' : 'no es ese', `s ${v.t * 10 + v.u === p.n ? 'to' : 'tg'}`) : '');
    },
    lee: v => `${v.t * 10 + v.u}`,
    aviso: (v, p) => (v.t === p.n % 10 && v.u === Math.floor(p.n / 10) ? 'Las cifras quedaron al revés: en inglés se dicen primero las decenas.' : v.t !== Math.floor(p.n / 10) ? 'Revisa la primera palabra: dice las decenas.' : 'Revisa la última palabra: dice las unidades.'),
    bien: (v, p) => `Armaste el ${p.n}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el reloj
  const reloj = (K, h, m) => {
    let s = K.c(170, 96, 84, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 96, 68, 90 - i * 30); s += K.t(x, y + 4, i, 's tm'); }
    s += K.l(170, 96, ...K.at(170, 96, 40, 90 - ((h % 12) + m / 60) * 30), 'la gr') + K.l(170, 96, ...K.at(170, 96, 56, 90 - m * 6), 'lg gr');
    return s + K.c(170, 96, 4, 'fA');
  };
  const dice = v => `${v.h}:${String(v.m).padStart(2, '0')}`;
  XG.figura('reloj-ingles', {
    ini: () => ({ h: 12, m: 0 }), alto: () => 288, ms: 1200, pie: 'Mueve la hora y los minutos.',
    manijas: () => [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }],
    ok: (v, p) => v.h === p.h && v.m === p.m, sol: p => ({ h: p.h, m: p.m }), texto: p => `Son las ${dice(p)}`,
    dib(v, K, p, f) { return reloj(K, v.h, v.m) + (f >= 1 ? K.t(300, 24, v.h === p.h && v.m === p.m ? 'esa es' : 'no es esa', `s ${v.h === p.h && v.m === p.m ? 'to' : 'tg'}`, 'end') : ''); },
    lee: v => dice(v),
    aviso: (v, p) => (v.m !== p.m ? (p.m === 30 ? 'Revisa los minutos: «half» es la media hora.' : p.m === 15 ? 'Revisa los minutos: «quarter» son quince.' : 'Revisa los minutos.') : 'Los minutos están bien: revisa la hora.'),
    bien: (v, p) => `Marcaste las ${dice(p)}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el gato
  const LUGAR = ['on', 'under', 'next', 'in'];
  const SITIO = [[160, 78], [160, 150], [272, 150], [56, 134]], CASA = [170, 26];
  const sitio = i => SITIO[i] || CASA;
  const gato = (K, x, y) => K.p([[x - 13, y - 12], [x - 10, y - 24], [x - 3, y - 15]], 'fg') + K.p([[x + 13, y - 12], [x + 10, y - 24], [x + 3, y - 15]], 'fg') + K.c(x, y - 6, 14, 'fg') + K.c(x - 5, y - 9, 1.8, 'fk') + K.c(x + 5, y - 9, 1.8, 'fk') + K.l(x - 4, y - 1, x + 4, y - 1, 'lm');
  const NOMBRE = { on: 'on the table', under: 'under the table', next: 'next to the table', in: 'in the box' };
  XG.figura('pon-gato', {
    ini: () => ({ p: -1 }), alto: () => 196, ms: 1000, pie: 'Arrastra el gato a su lugar.',
    manijas: () => [{ k: 'p', min: -1, max: 3, paso: 1, r: 18, en: v => sitio(v.p).map((c, i) => c - (i ? 6 : 0)),
      de: (x, y) => { let best = -1, d = 1e9; [CASA, ...SITIO].forEach((s, i) => { const q = Math.hypot(s[0] - x, s[1] - 6 - y); if (q < d) { d = q; best = i - 1; } }); return best; } }],
    ok: (v, p) => v.p === LUGAR.indexOf(p.meta), sol: p => ({ p: LUGAR.indexOf(p.meta) }), texto: p => `The cat is ${NOMBRE[p.meta]}`,
    dib(v, K, p, f) {
      // Mesa, caja y piso; el gato va donde está la manija.
      let h = K.l(10, 168, 330, 168, 'lm') + K.r(100, 86, 120, 10, 'fa', 3) + K.l(110, 96, 110, 168, 'la gr') + K.l(210, 96, 210, 168, 'la gr');
      h += gato(K, ...sitio(v.p));
      h += K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'table', 's tm');
      return h + (f >= 1 ? K.t(330, 20, v.p === LUGAR.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === LUGAR.indexOf(p.meta) ? 'to' : 'tg'}`, 'end') : '');
    },
    lee: v => (v.p < 0 ? '' : 'gato puesto'),
    aviso: (v, p) => ({ on: '«On» es encima, tocando la superficie.', under: '«Under» es debajo.', next: '«Next to» es al lado.', in: '«In» es dentro de algo.' }[p.meta]),
    bien: (v, p) => `The cat is ${NOMBRE[p.meta]}.`,
  });
})();
;
//#archivo js/games/ingles-verbos-escena.js
// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): un verbo que cambia al mover la
// perilla, una semana para elegir la palabra de frecuencia y una línea del tiempo donde se pone la oración. Ninguna dice la
// respuesta mientras se responde. Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   pon-verbo     params { filas: [{ antes, topes, va, despues }], mira, doc }   (HOJA.regla)
//   frecuencia    params { dias: [7 marcas 0/1], meta, quien }       v { a }  never · sometimes · usually · always
//   linea-tiempo  params { frase, meta }                              v { p }  in the past · usually · right now
(() => {
  const { completo, regla } = HOJA;
  regla('pon-verbo', { tras: p => completo(p.docs || p.doc) });

  // ------------------------------------------------------------------------------------------------------ la frecuencia
  const ADV = ['never', 'sometimes', 'usually', 'always'];
  const DIAS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  XG.figura('frecuencia', {
    ini: () => ({ a: -1 }), alto: () => 200, ms: 1000, pie: 'Mueve la perilla hasta la palabra de la semana.',
    manijas: () => [{ k: 'a', min: -1, max: 3, paso: 1, et: 'qué tan seguido', rot: v => (v.a < 0 ? '?' : String(v.a + 1)) }],
    ok: (v, p) => v.a === ADV.indexOf(p.meta), sol: p => ({ a: ADV.indexOf(p.meta) }), texto: p => `La palabra es «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.t(170, 20, p.quien, 's ta');
      DIAS.forEach((d, i) => { const x = 14 + i * 45; h += K.r(x, 32, 40, 50, p.dias[i] ? 'fa' : 'fc', 8) + K.t(x + 20, 50, d, 's tm') + (p.dias[i] ? K.t(x + 20, 72, '✓', 'b') : ''); });
      h += K.t(170, 112, v.a < 0 ? '?' : ADV[v.a], 'B');
      return h + (f >= 1 ? K.t(170, 134, v.a === ADV.indexOf(p.meta) ? 'esa es' : 'no es esa', `s ${v.a === ADV.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.a < 0 ? '' : ADV[v.a]),
    aviso: (v, p) => (v.a > ADV.indexOf(p.meta) ? 'Esa palabra habla de más veces de las que muestra la semana.' : 'Esa palabra habla de menos veces de las que muestra la semana.'),
    bien: (v, p) => `Con esa semana va «${p.meta}».`,
  });

  // ------------------------------------------------------------------------------------------------------ la línea del tiempo
  const CUANDO = ['in the past', 'usually', 'right now'];
  const X = [62, 170, 278], CASA = [170, 62], sitio = i => (i < 0 ? CASA : [X[i], 112]);
  XG.figura('linea-tiempo', {
    ini: () => ({ p: -1 }), alto: () => 186, ms: 1000, pie: 'Arrastra la marca al momento de la oración.',
    manijas: () => [{ k: 'p', min: -1, max: 2, paso: 1, r: 14, en: v => sitio(v.p), de: (x, y) => { let best = -1, d = 1e9; [-1, 0, 1, 2].forEach(i => { const [a, b] = sitio(i), q = Math.hypot(a - x, b - y); if (q < d) { d = q; best = i; } }); return best; } }],
    ok: (v, p) => v.p === CUANDO.indexOf(p.meta), sol: p => ({ p: CUANDO.indexOf(p.meta) }), texto: p => `Va en «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.r(10, 8, 320, 28, 'fc', 8) + K.t(170, 27, p.frase, 's ta') + K.l(30, 112, 310, 112, 'lm');
      X.forEach((x, i) => { h += K.c(x, 112, 7, 'fa') + K.t(x, 146, CUANDO[i], 's'); });
      const [a, b] = sitio(v.p); h += K.c(a, b, 12, 'fg');
      return h + (f >= 1 ? K.t(170, 174, v.p === CUANDO.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === CUANDO.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.p < 0 ? '' : CUANDO[v.p]),
    aviso: () => 'Mira la forma del verbo y las palabras de tiempo de la oración.',
    bien: (v, p) => `La oración habla de «${p.meta}».`,
  });
})();
;
//#archivo js/explora-icf-lc.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literal-1', [
  ['Volver al texto',
    xpMira('hoja', 'Empecemos por la idea: la respuesta casi siempre **está escrita**. Hay que volver a buscarla.', { paras: [['La feria abre los jueves.', 'Desde agosto, también los domingos.'], ['Los puestos de comida cierran a las seis.']] }, [
      ['Te preguntan: ¿qué días abre la feria?', {}],
      ['De memoria dirías «los jueves».', { luz: [0] }],
      ['Pero el texto agrega algo: también los domingos.', { luz: [1], sello: { 1: 'dato' } }],
      ['Con las dos oraciones la respuesta está completa.', { luz: [0, 1] }],
      ['Recordar no es lo mismo que leer: vuelve y señala.', {}],
    ], 'La respuesta se señala con el dedo en el texto, no se recuerda.'),
    xpHaz('hoja', 'Subraya la oración que dice **por qué** cerró la biblioteca.', { modo: 'toca', meta: [2], paras: [['La biblioteca cerró el lunes.', 'Tenía doce mil libros.'], ['Una gotera dañó el techo de la sala.', 'Volverá a abrir en marzo.']], pista: 'Esa no dice la causa del cierre.' }, 'El dato que responde «por qué» es la causa.')],
  ['Qué hace cada párrafo',
    xpMira('hoja', 'Segunda idea: cada párrafo tiene un **oficio** dentro del texto.', { paras: [['Cada año se botan toneladas de ropa.'], ['Pasa porque sale muy barata y dura poco.'], ['En un barrio abrieron un taller para remendar.'], ['Reparar es la mejor manera de no comprar.']] }, [
      ['El primero muestra un problema.', { luz: [0], nota: { 0: 'problema' } }],
      ['El segundo dice por qué pasa.', { luz: [1], nota: { 1: 'causa' } }],
      ['El tercero da un ejemplo de salida.', { luz: [2], nota: { 2: 'ejemplo' } }],
      ['El último recoge todo en una idea.', { luz: [3], nota: { 3: 'conclusión' } }],
      ['Con ese mapa sabes a qué párrafo volver.', {}],
    ], 'No preguntes de qué habla un párrafo: pregunta qué hace.'),
    xpHaz('hoja', 'Pon al margen qué hace cada párrafo.', { modo: 'margen', rotulos: ['propone', 'plantea el problema', 'da un ejemplo'], meta: [1, 2, 0], paras: [['El parque está oscuro de noche.'], ['El viernes, por ejemplo, un niño se cayó.'], ['La junta debería poner tres lámparas.']], pista: 'Alguno no va ahí. Busca «por ejemplo» y «debería».' }, 'Las palabras «por ejemplo» y «debería» delatan el oficio.')],
  ['Dice, se deduce o no está',
    xpMira('hoja', 'Tercera idea: una opción puede estar **escrita**, **deducirse** o ser **inventada**.', { letras: ['1', 'a', 'b', 'c'], paras: [['El tren salió a las ocho y llegó a las once.'], ['El tren salió a las ocho.'], ['El viaje duró tres horas.'], ['El tren iba lleno.']] }, [
      ['Arriba está todo lo que sabemos.', { luz: [0] }],
      ['Que salió a las ocho está escrito.', { luz: [0, 1], nota: { 1: 'lo dice' } }],
      ['Que duró tres horas sale de juntar las dos horas.', { luz: [0, 2], nota: { 2: 'se deduce' } }],
      ['Que iba lleno no sale de ninguna parte.', { luz: [3], nota: { 3: 'no está' } }],
      ['Sonar posible no basta: hay que poder señalar de dónde sale.', {}],
    ], 'Si no puedes señalar de dónde sale, la opción es inventada.'),
    xpHaz('hoja', 'Texto: «Nora riega el jardín cada noche desde que no llueve». **Tacha** las dos inventadas.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Nora riega de noche.'], ['Nora odia el verano.'], ['Cuando llovía no regaba todas las noches.'], ['El jardín es de su abuela.']], pista: 'Alguna de las tachadas sale de «desde que no llueve».' }, 'Lo del verano y la abuela suena posible, pero nadie lo escribió.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La rana vive en el páramo, canta al amanecer y come mosquitos». De la rana se dice todo, **EXCEPTO**… Subráyala.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Dónde vive'], ['Cuándo canta'], ['Cuánto mide'], ['Qué come']], pista: 'Esa sí está en la oración. Busca la que se queda sin lugar.' }, 'En un EXCEPTO, la respuesta es la que no encuentras.')],
], 'Vuelve al texto, usa el mapa de párrafos y pide siempre la prueba escrita.');

xpLec('icf-lc-literal-2', [
  ['La palabra en su lugar',
    xpMira('hoja', 'Empecemos por la idea: una palabra vale lo que vale **en esa oración**.', { letras: ['A', 'B', 'C'], paras: [['El río', 'corre', 'hacia el sur.'], ['Ana', 'corre', 'con los gastos.'], ['El rumor', 'corre', 'por el barrio.']] }, [
      ['Tres veces la misma palabra.', { luz: [1, 4, 7] }],
      ['El río corre: fluye.', { luz: [0, 1, 2], nota: { 0: 'fluye' } }],
      ['Ana corre con los gastos: los paga.', { luz: [3, 4, 5], nota: { 1: 'paga' } }],
      ['El rumor corre: se extiende.', { luz: [6, 7, 8], nota: { 2: 'se extiende' } }],
      ['La prueba: cambia la palabra y lee la oración completa.', {}],
    ], 'Prueba cada opción en la oración: se queda la que no cambia el sentido.'),
    xpHaz('hoja', 'Pon al margen lo que significa «levantar» en cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['construir', 'alzar', 'despertar'], meta: [1, 2, 0], paras: [['Levantar la caja del piso.'], ['Levantar al niño a las seis.'], ['Levantar una casa en un año.']], pista: 'Alguna no encaja: ponla en la oración y léela.' }, 'Caja, niño y casa dicen cuál es el sentido.')],
  ['Hilos hacia atrás',
    xpMira('hoja', 'Segunda idea: palabras como «ella», «lo» o «este» **apuntan** a algo ya dicho.', { paras: [['La jardinera', 'trasplantó', 'el rosal', 'en mayo.'], ['Ella', 'sabía que', 'este', 'no aguanta el sol.']] }, [
      ['Alguien sabía algo: «Ella». ¿Quién es?', { luz: [4] }],
      ['Femenino y sabe algo: es la jardinera.', { luz: [0, 4], sello: { 4: 'jardinera' } }],
      ['Y algo no aguanta el sol: «este». ¿Qué es?', { luz: [6] }],
      ['Masculino y es una planta: el rosal.', { luz: [2, 6], sello: { 6: 'rosal' } }],
      ['Género, número y sentido: las tres pruebas.', {}],
      ['Si al ponerlo en su lugar suena absurdo, no era ese.', {}],
    ], 'Busca hacia atrás lo que concuerda en género, número y sentido.'),
    xpHaz('hoja', 'Subraya a qué apunta **«las»** en «… y las guardó en el cajón».', { modo: 'toca', meta: [2], paras: [['Pedro abrió', 'el sobre,', 'contó las monedas', 'sobre la mesa', 'y las guardó en el cajón.']], pista: 'Debe ser femenino, plural y caber en un cajón.' }, '«Las» es femenino y plural: solo las monedas.')],
  ['Bisagras y signos',
    xpMira('hoja', 'Tercera idea: conectores y signos dicen **cómo se unen** las ideas.', { paras: [['Llovió toda la noche;', 'sin embargo,', 'el río no creció.'], ['Por eso', 'nadie evacuó.'], ['Hubo un solo «héroe»:', 'el que llegó tarde a todo.']] }, [
      ['«Sin embargo» opone: se esperaba que creciera.', { luz: [1], nota: { 0: 'contraste' } }],
      ['«Por eso» trae la consecuencia.', { luz: [3], nota: { 1: 'consecuencia' } }],
      ['Las comillas de «héroe» no citan: se burlan.', { luz: [5], nota: { 2: 'ironía' } }],
      ['Y los dos puntos anuncian la explicación.', { luz: [5, 6] }],
      ['Tapa el conector y di tú qué pasa entre las dos ideas.', {}],
    ], 'El conector dice si la idea choca, resulta o suma; el signo, cómo leerla.'),
    xpHaz('hoja', 'Subraya el conector que anuncia una **consecuencia**.', { modo: 'toca', meta: [3], paras: [['Aunque', 'el bus llegó tarde,', 'nadie protestó;'], ['así que', 'salimos tranquilos', 'y además', 'cantando.']], pista: 'Ese no presenta un resultado. Busca el conector que lo anuncia.' }, '«Así que» trae lo que resulta.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La ley buscaba frenar la tala; no obstante, esta aumentó». Subraya a qué apunta **«esta»**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['la ley'], ['la tala'], ['la búsqueda']], pista: 'Ponla en su lugar: ¿qué pudo aumentar, si la ley quería frenarlo?' }, '«Esta» recoge lo más cercano, y solo la tala aumenta.')],
], 'Prueba la palabra en su oración, tira el hilo hacia atrás y lee los conectores.');
;
//#archivo js/explora-icf-lc-pasos.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero (dato, oración, párrafo, contexto, referente), sube al caso que despista y termina mostrando cómo
// lo pregunta el examen, con las trampas de cada opción. Textos breves propios.
{
  xpAmplia('icf-lc-literal-1', {
    conecta: 'icf-lc-bases-4',
    desde: [
      ['Desde cero: qué es un dato',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto** es un grupo de oraciones sobre algo. Cada **dato** es una cosa que el texto afirma.', { paras: [['La tienda de doña Rosa abre a las seis.'], ['Vende pan, leche y huevos.'], ['Los sábados les fía a los vecinos.']] }, [
          ['Ya leíste por párrafos. Ahora, más de cerca: un texto corto de tres oraciones.', { luz: [0, 1, 2] }],
          ['Cada oración afirma algo: eso es un dato.', { luz: [0], nota: { 0: 'dato' } }],
          ['Este dato dice qué vende la tienda.', { luz: [1], nota: { 1: 'dato' } }],
          ['Y este dice cuándo fía y a quién.', { luz: [2], nota: { 2: 'dato' } }],
          ['Una pregunta literal pide un dato que está escrito.', {}],
          ['Leer con lupa es buscar ese dato, palabra por palabra.', {}],
        ], 'Un dato es lo que el texto afirma; la pregunta literal lo pide tal cual.'),
        xpHaz('hoja', 'Pregunta: **¿quién** viaja gratis? Subraya la oración que lo responde.', { modo: 'toca', meta: [2], paras: [['El bus a Girardot sale cada hora.'], ['El pasaje cuesta 35 000 pesos.'], ['Los niños menores de cinco años no pagan.']], pista: 'Esa oración habla del horario o del precio. Busca la que dice quién no paga.' }, 'La respuesta está escrita: los niños menores de cinco años.')],
      ['Desde cero: oración y párrafo',
        xpMira('hoja', 'Otra pieza básica: la **oración** y el **párrafo**. Con ellas se arma todo texto.', { paras: [['Mi barrio tiene una cancha.', 'Allí juegan los niños por la tarde.'], ['El año pasado se dañó la malla.', 'Los vecinos hicieron una rifa para arreglarla.']] }, [
          ['Una oración empieza con mayúscula y termina en punto.', { luz: [0] }],
          ['Esta es otra oración: dice algo más.', { luz: [1] }],
          ['Juntas forman un párrafo: las dos hablan de la cancha.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
          ['Con el punto aparte empieza otro párrafo.', { luz: [2], nota: { 1: 'párrafo 2' } }],
          ['Este segundo párrafo cuenta un problema y su arreglo.', { luz: [2, 3] }],
        ], 'Oración: una idea con su punto. Párrafo: varias oraciones sobre lo mismo.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada párrafo.', { modo: 'margen', rotulos: ['lo que cambió', 'cómo es el lugar'], meta: [1, 0], paras: [['La biblioteca queda junto al parque.', 'Tiene dos pisos.'], ['En enero pintaron las paredes.', 'También cambiaron las sillas.']], pista: 'Alguno no va ahí: uno describe el lugar y otro cuenta lo que se hizo.' }, 'Uno describe y el otro cuenta un cambio.')],
    ],
    despues: [
      ['Más difícil: cierto, pero no está',
        xpMira('hoja', 'Un paso más: la opción más peligrosa es la que **es verdad en el mundo**, pero el texto no la dice.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El café crece mejor a la sombra de árboles altos, que lo protegen del sol fuerte.'], ['La sombra protege al café del sol fuerte.'], ['Colombia vende mucho café a otros países.'], ['El café nunca crece al sol.']] }, [
          ['Arriba, el texto. Abajo, tres opciones.', { luz: [0] }],
          ['La primera dice lo mismo con otras palabras.', { luz: [1], nota: { 1: 'lo dice' } }],
          ['La segunda es cierta en el mundo, pero el texto no la dice.', { luz: [2], tacha: [2], nota: { 2: 'no está' } }],
          ['La tercera usa «nunca»: el texto dice «mejor», no «solo».', { luz: [3], tacha: [3], nota: { 3: 'exagera' } }],
          ['Palabras como nunca, siempre y todos piden una prueba igual de fuerte.', {}],
        ], 'Que algo sea verdad en el mundo no basta: tiene que estar en el texto.'),
        xpHaz('hoja', 'Texto: «La guadua crece rápido y se usa para construir casas en el Eje Cafetero». **Tacha** las dos que el texto no dice.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1, 2], paras: [['La guadua sirve para construir.'], ['La guadua es la planta más rápida del mundo.'], ['La guadua es más barata que el ladrillo.']], pista: 'Una de las tachadas sí está en el texto, dicha de otra forma.' }, 'Lo del mundo entero y lo del ladrillo nadie lo escribió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la pregunta literal empieza con «Según el texto…». Las opciones falsas casi siempre **suenan bien**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En la vereda, la escuela tiene una sola maestra. Ella enseña a los cinco grados en el mismo salón, por turnos.'], ['La maestra enseña a varios grados en un salón.'], ['La escuela necesita más maestras.'], ['Todos los niños de la vereda estudian allí.'], ['Los cinco grados tienen salones distintos.']] }, [
        ['La pregunta: según el texto, ¿qué es cierto de la escuela?', { luz: [0] }],
        ['B puede ser verdad, pero el texto no lo dice: es una opinión.', { luz: [2], nota: { 2: 'no está' } }],
        ['C usa «todos»: el texto no habla de todos los niños.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['D usa las palabras del texto, pero dice lo contrario.', { luz: [4], nota: { 4: 'lo cambia' } }],
        ['A dice lo mismo con otras palabras: esa es.', { luz: [1], nota: { 1: 'lo dice' } }],
        ['Antes de elegir, señala en el texto la frase que la respalda.', { luz: [0, 1] }],
      ], 'La correcta se puede señalar en el texto; las trampas suenan bien, pero no.'),
      xpHaz('hoja', 'Texto: «El mercado campesino llega a la plaza cada quince días, con frutas de seis veredas». Según el texto, ¿qué es cierto?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El mercado es más barato que el supermercado.'], ['Llega todas las semanas.'], ['Trae frutas de varias veredas.'], ['Todas las frutas del pueblo vienen de ahí.']], pista: 'Esa opción suena posible, pero no la puedes señalar en el texto. Busca la que repite el dato con otras palabras.' }, 'Seis veredas son varias: el dato está escrito.')],
    cierre: 'Señala el dato en el texto, mira qué hace cada párrafo y desconfía de lo que suena bien pero no está.',
  });

  xpAmplia('icf-lc-literal-2', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: contexto y referente',
        xpMira('hoja', 'Antes de las palabras difíciles: una palabra puede tener **varios sentidos**, y algunas palabras solo **apuntan** a otras.', { paras: [['Juan', 'tomó', 'el bus.'], ['Juan', 'tomó', 'una decisión.'], ['Juan', 'lo', 'perdió por llegar tarde.']] }, [
          ['En la lección de datos del texto viste que la respuesta se señala, no se recuerda.', {}],
          ['Aquí «tomó» significa subirse al bus.', { luz: [1, 2], nota: { 0: 'se subió' } }],
          ['Aquí la misma palabra significa decidir.', { luz: [4, 5], nota: { 1: 'decidió' } }],
          ['El sentido depende de las palabras vecinas: eso es el contexto.', { luz: [1, 4] }],
          ['«Lo» no dice nada solo: apunta al bus, su referente.', { luz: [7], sello: { 7: 'el bus' } }],
          ['Contexto para el sentido; referente para lo que se apunta.', {}],
        ], 'Contexto: las palabras vecinas dan el sentido. Referente: aquello a lo que apunta un «lo» o un «ella».'),
        xpHaz('hoja', '«Marta compró una mesa y la pintó de verde». Subraya el **referente** de «la».', { modo: 'toca', meta: [2], paras: [['Marta', 'compró', 'una mesa', 'y la pintó de verde.']], pista: 'Pon cada opción en lugar de «la»: ¿qué se pinta de verde?' }, 'Lo que se pinta de verde es la mesa.')],
    ],
    despues: [
      ['Más difícil: el sinónimo que no encaja',
        xpMira('hoja', 'Un paso más: un sinónimo de diccionario puede **romper** la oración. Siempre se prueba en el texto.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El equipo', 'sufrió', 'una dura', 'derrota.'], ['El equipo sufrió una rígida derrota.'], ['El equipo sufrió una lenta derrota.'], ['El equipo sufrió una dolorosa derrota.']] }, [
          ['Te piden cambiar «dura» sin cambiar el sentido.', { luz: [2] }],
          ['«Rígida» es sinónimo de dura, pero de una piedra.', { luz: [4], tacha: [4], nota: { 1: 'otro sentido' } }],
          ['«Lenta» cabe en la oración, pero dice otra cosa.', { luz: [5], tacha: [5], nota: { 2: 'cambia' } }],
          ['En una derrota, «dura» habla de dolor, no de algo sólido.', { luz: [2] }],
          ['«Dolorosa» conserva lo que la oración quería decir.', { luz: [6], nota: { 3: 'encaja' } }],
        ], 'El sinónimo correcto es el que sirve en esa oración, no en el diccionario.'),
        xpHaz('hoja', '«La empresa **despidió** a veinte trabajadores». Subraya lo que significa en esta oración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Les dijo adiós.'], ['Los sacó del empleo.'], ['Los acompañó a la puerta.']], pista: 'Esa opción es otro sentido de «despedir», el de las visitas. Piensa en un trabajo.' }, 'Con «trabajadores» al lado, despedir es quitar el empleo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la palabra X puede reemplazarse por…» o «la expresión Y se refiere a…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La junta pidió arreglar la vía. El municipio aceptó, pero la obra se frenó por falta de plata.'], ['se detuvo'], ['se calmó'], ['se aceleró'], ['se canceló para siempre']] }, [
        ['La pregunta: ¿qué palabra puede reemplazar a «frenó»?', { luz: [0] }],
        ['B sirve para calmar a una persona brava, no para una obra.', { luz: [2], nota: { 2: 'otro sentido' } }],
        ['C dice lo contrario: sentido opuesto en la misma oración.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D exagera: el texto no dice que no vuelva a empezar.', { luz: [4], nota: { 4: 'absoluto' } }],
        ['A conserva el sentido: la obra se detuvo.', { luz: [1], nota: { 1: 'encaja' } }],
        ['Método: lee la oración con cada opción y escucha si cambia.', {}],
      ], 'Pon cada opción en la oración: la que no cambia el sentido es la buena.'),
      xpHaz('hoja', '«La rectora habló con los padres. Ellos le contaron que el bus llega tarde». Subraya a quién se refiere «ellos».', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['A la rectora'], ['A los padres'], ['Al bus'], ['A los niños del bus']], pista: '«Ellos» es masculino y plural: busca quién se nombró antes y cabe en esa forma.' }, 'Los padres son los únicos nombrados en masculino plural.')],
    cierre: 'Prueba cada palabra en su oración, busca el referente hacia atrás y no te fíes del sinónimo del diccionario.',
  });
}
;
//#archivo js/explora-icf-lc-bases.js
// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja»: el texto es la escena. Los «Tu turno»
// se hacen sobre el texto (subrayar, tachar, poner una nota al margen); solo la práctica del examen trae opciones A–D. Textos
// breves propios, distintos de los de los ejercicios (js/courses/preicfes-lc-bases.js).
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpLec('icf-lc-bases-1', [
    ['Tema e idea principal',
      xpMira('hoja', 'El **tema** dice de qué habla un texto. La **idea principal** dice qué afirma el texto sobre ese tema.', { paras: [['Las abejas visitan miles de flores al día.'], ['Al pasar de una a otra, llevan polen.'], ['Sin ese polen, muchas plantas no darían fruto.']] }, [
        ['El tema es fácil de ver: las abejas.', { luz: [0], nota: { 0: 'tema' } }],
        ['Pero ¿qué dice el texto de las abejas?', {}],
        ['Que llevan polen de una flor a otra.', { luz: [1] }],
        ['Y que sin ese polen muchas plantas no darían fruto.', { luz: [2] }],
        ['La idea principal: las abejas ayudan a que las plantas den fruto.', { luz: [1, 2], nota: { 2: 'idea principal' } }],
      ], 'El tema dice de qué habla el texto; la idea principal, qué dice de ese tema.'),
      xpHaz('hoja', 'Subraya la oración que dice la **idea principal**: las demás son ejemplos.', { modo: 'toca', meta: [0], paras: [['Los perros hacen muchos trabajos.', 'Guían a personas que no ven,', 'buscan gente bajo los escombros', 'y cuidan rebaños.']], pista: 'Esa es un ejemplo. Busca la oración que reúne a todas las demás.' }, 'Los tres trabajos son ejemplos de la primera oración: los perros hacen muchos trabajos.')],
    ['Dónde se esconde la idea',
      xpMira('hoja', 'La idea principal suele estar **al comienzo** o **al final**. Es la oración que recoge a las demás.', { paras: [['Antes, en la vereda, los niños estudiaban con velas.'], ['El año pasado llegaron paneles solares a cada casa.'], ['Ahora hay luz para leer y la tienda abre de noche.'], ['La energía del sol cambió la vida de la vereda.']] }, [
        ['A veces la idea principal va primero y después vienen los ejemplos.', {}],
        ['Otras veces llega al final, después de contar lo que pasó.', {}],
        ['Aquí las tres primeras cuentan los hechos: antes, la llegada y ahora.', { luz: [0, 1, 2] }],
        ['La última los recoge todos: esa es la idea principal.', { luz: [3], nota: { 3: 'idea principal' } }],
        ['Pregúntale a cada oración: ¿esta resume a las otras?', {}],
      ], 'La idea principal suele estar al comienzo o al final: es la oración que recoge a las demás.'),
      xpHaz('hoja', 'Subraya la oración que **recoge** a las demás.', { modo: 'toca', meta: [3], paras: [['El parque tenía basura en los prados.'], ['Los vecinos hicieron una jornada de limpieza.'], ['Sembraron flores y pintaron las bancas.'], ['Entre todos, el parque volvió a ser un lugar bonito.']], pista: 'Esa cuenta un solo hecho. Busca la que dice lo que lograron todos esos hechos juntos.' }, 'La última recoge la basura, la limpieza y las flores: el parque volvió a ser bonito.')],
    ['Ni detalle ni exageración',
      xpMira('hoja', 'Una buena idea principal tiene la **talla justa**: no se queda en un detalle ni dice más que el texto.', { letras: ['texto', '1', '2', '3'], paras: [['Las lluvias dañaron la vía y varias veredas quedaron incomunicadas una semana.'], ['La vía se dañó.'], ['Las lluvias dejaron incomunicadas varias veredas.'], ['Las lluvias destruyeron todo el país.']] }, [
        ['Arriba, el texto. Abajo, tres resúmenes.', { luz: [0] }],
        ['El primero es cierto, pero se queda en una parte: un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['El tercero dice «todo el país»: el texto habla de varias veredas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['El segundo cubre todo el texto sin agregar nada: es el justo.', { luz: [2], nota: { 2: 'justa' } }],
        ['Desconfía de palabras como «todo», «siempre» o «nunca».', {}],
      ], 'La idea justa cubre todo el texto; un detalle se queda corto y una exageración dice más de lo escrito.'),
      xpHaz('hoja', '«El colegio abrió una biblioteca con libros de las familias y los niños leen más». Pon al margen la talla de cada resumen.', { modo: 'margen', rotulos: ['justa', 'dice de más', 'se queda en un detalle'], meta: [2, 0, 1], paras: [['Las familias donaron libros.'], ['Una biblioteca nueva hizo que los niños leyeran más.'], ['Ahora todos los niños del país leen.']], pista: 'Ese resumen no tiene esa talla. Compara cuánto del texto cubre cada uno.' }, 'Los libros donados son un detalle; «todos los niños del país» exagera; la del medio es la justa.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que dice la idea principal de **todo** el texto.', { modo: 'toca', meta: [4], paras: [['Doña Inés vende empanadas en la esquina del colegio.', 'Las hace desde las cuatro de la mañana.'], ['Con ese negocio pagó el estudio de sus tres hijos.'], ['Hoy uno es enfermero y otra, profesora.'], ['Su puesto de empanadas le cambió el futuro a su familia.']], pista: 'Esa oración cuenta un hecho. Busca la que reúne todo lo que pasó.' }, 'La última oración recoge todo: el puesto de empanadas le cambió el futuro a su familia.')],
  ], 'El tema es de qué habla el texto; la idea principal, qué dice de él, con la talla justa.');

  xpAmplia('icf-lc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: de qué habla un texto',
        xpMira('hoja', 'Antes de responder nada, una pregunta sencilla: **¿de qué hablan todas las oraciones?** Eso es el tema.', { paras: [['Título: Gatos de día, gatos de noche'], ['Los gatos duermen casi todo el día.'], ['Cazan de noche, cuando hay silencio.'], ['Por eso, de día, buscan un rincón tibio.']] }, [
          ['Antes de leer, el título ya avisa de qué se va a hablar.', { luz: [0], nota: { 0: 'el aviso' } }],
          ['Tres oraciones. ¿De qué hablan todas?', { luz: [1, 2, 3] }],
          ['La primera habla de gatos que duermen; la segunda, de gatos que cazan.', { luz: [1, 2] }],
          ['La tercera, de gatos que buscan dónde dormir.', { luz: [3] }],
          ['Todas hablan de lo mismo, como anunciaba el título: los gatos. Ese es el tema.', { luz: [0, 1, 2, 3], nota: { 1: 'tema: los gatos' } }],
        ], 'El tema es de qué hablan todas las oraciones. El título suele anunciarlo antes de leer.'),
        xpHaz('hoja', 'Pon al margen el **tema** de cada grupo de oraciones.', { modo: 'margen', rotulos: ['la lluvia', 'un partido', 'las abejas'], meta: [0, 2, 1], paras: [['Ayer llovió toda la tarde.', 'Las calles se llenaron de charcos.'], ['Las abejas visitan las flores.', 'Con el néctar hacen miel.'], ['El partido terminó dos a uno.', 'El gol llegó en el último minuto.']], pista: 'Ese no es el tema de ese grupo. Mira de qué hablan sus dos oraciones.' }, 'Cada grupo habla de una sola cosa: la lluvia, las abejas y un partido.'),
        xpHaz('hoja', 'Una oración se coló. Subraya la que **no habla del tema**.', { modo: 'toca', meta: [2], paras: [['El río Magdalena es el principal río de Colombia.'], ['Atraviesa el país de sur a norte.'], ['Mi primo tiene una bicicleta roja.'], ['Desemboca en el mar Caribe, cerca de Barranquilla.']], pista: 'Esa sí habla del río. Busca la que habla de otra cosa.' }, 'Todas hablan del río Magdalena, menos la de la bicicleta.')],
    ],
    despues: [
      ['Más difícil: la idea que no está escrita',
        xpMira('hoja', 'A veces **ninguna oración** dice la idea principal. Entonces hay que armarla con lo que tienen en común todas.', { paras: [['En marzo, la quebrada se secó.'], ['En abril, se murieron los peces.'], ['En mayo, los vecinos tuvieron que comprar agua.']] }, [
          ['Ninguna de las tres resume a las otras.', {}],
          ['Hay que juntarlas: ¿qué tienen en común?', { luz: [0, 1, 2] }],
          ['Todo empezó cuando la quebrada se secó.', { luz: [0], nota: { 0: 'la causa' } }],
          ['Los peces y la compra de agua son sus consecuencias.', { luz: [1, 2] }],
          ['Idea armada: la sequía de la quebrada trajo problemas al pueblo.', { luz: [0, 1, 2] }],
        ], 'Si ninguna oración dice la idea principal, se arma juntando lo que tienen en común todas.'),
        xpHaz('hoja', '«El bus pasa cada hora. La carretera tiene huecos. El puesto de salud queda a dos horas.» **Tacha** las dos que no sirven como idea principal.', { modo: 'tacha', meta: [1, 2], paras: [['Llegar a los servicios es difícil en la vereda.'], ['El bus es amarillo.'], ['En la vereda nadie se enferma.']], pista: 'Esa sí junta las tres oraciones. Tacha las que no salen del texto.' }, 'La idea armada es que llegar a los servicios es difícil. El color del bus no está y que nadie se enferme es inventado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, la idea principal se pregunta así: «¿Cuál enunciado expresa mejor la idea principal del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La radio comunitaria transmite las noticias de la vereda, avisa cuándo llega el médico y pone la música de las fiestas. Para muchos, es la voz del pueblo.'], ['La radio pone música en las fiestas.'], ['La radio comunitaria es la voz que une al pueblo.'], ['Todas las radios del país son comunitarias.'], ['El médico llega a la vereda.']] }, [
        ['Primero, el tema: la radio comunitaria.', { luz: [0] }],
        ['La A es un detalle: la música es solo una de las tres cosas.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La C exagera: el texto habla de una radio, no de todas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['La D no habla del tema: habla del médico.', { luz: [4], nota: { 4: 'otro tema' } }],
        ['La B recoge todo el texto. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Descarta los detalles, las exageraciones y lo que habla de otro tema: queda la idea justa.'),
      xpHaz('hoja', '«Los manglares frenan las olas y son casa de peces y cangrejos. Sin ellos, la costa quedaría desprotegida.» Toca la idea principal.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Los cangrejos viven en los manglares.'], ['Los manglares protegen la costa y la vida que hay en ella.'], ['Todas las costas del mundo tienen manglares.'], ['Las olas son muy fuertes.']], pista: 'Esa opción es un detalle o dice de más. Busca la que recoge todo el texto.' }, 'Los manglares protegen la costa y a los animales: eso recoge las dos oraciones.')],
    cierre: 'El tema es de qué habla el texto; la idea principal, qué dice de él: al comienzo, al final o armada, con la talla justa.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpLec('icf-lc-bases-2', [
    ['Las pistas alrededor',
      xpMira('hoja', 'El texto deja **pistas** junto a la palabra difícil: la explica, da un ejemplo o dice lo contrario.', { paras: [['La niña era', 'tímida:', 'casi nunca hablaba en clase.'], ['Hay animales', 'nocturnos,', 'como el búho y el murciélago.'], ['El arcoíris es', 'efímero;', 'las montañas, en cambio, duran siempre.']] }, [
        ['Tímida: lo que sigue a los dos puntos la explica.', { luz: [1, 2], nota: { 0: 'explica' } }],
        ['Nocturnos: el búho y el murciélago son ejemplos.', { luz: [4, 5], nota: { 1: 'ejemplo' } }],
        ['Efímero: «en cambio» lo opone a algo que dura siempre.', { luz: [7, 8], nota: { 2: 'contraste' } }],
        ['Así se sabe que efímero es lo que dura poco.', { sello: { 7: 'dura poco' } }],
        ['Ojo: «como» también compara con algo de otra clase: «suave como una almohada».', {}],
        ['Explicación, ejemplo, comparación y contraste: pistas distintas.', {}],
      ], 'Las pistas están alrededor de la palabra: una explicación, un ejemplo o un contraste.'),
      xpHaz('hoja', 'Pon al margen qué tipo de pista ayuda en cada oración.', { modo: 'margen', rotulos: ['contrasta', 'explica', 'da un ejemplo'], meta: [1, 2, 0], paras: [['La fruta estaba', 'madura,', 'es decir, lista para comer.'], ['Hay deportes', 'acuáticos,', 'como la natación y el remo.'], ['Juan es', 'locuaz;', 'su hermano, en cambio, casi no habla.']], pista: 'Esa pista es de otro tipo. Mira la palabra que viene después: «es decir», «como» o «en cambio».' }, '«Es decir» explica, «como» da ejemplos y «en cambio» contrasta.')],
    ['Palabras que apuntan',
      xpMira('hoja', 'Palabras como **lo**, **ella**, **esos** o **uno** no dicen nada solas: **apuntan** a algo dicho antes.', { paras: [['Laura', 'encontró', 'un perro', 'en la calle.'], ['Lo', 'llevó a su casa', 'y le puso agua.']] }, [
        ['¿Qué llevó Laura a su casa? El texto dice «lo».', { luz: [4] }],
        ['Busca hacia atrás algo masculino y singular.', {}],
        ['«Un perro»: es masculino, es uno y se puede llevar.', { luz: [2, 4], sello: { 4: 'el perro' } }],
        ['Ponlo en su lugar: «llevó el perro a su casa». Tiene sentido.', {}],
      ], 'Una palabra que apunta se entiende buscando hacia atrás lo que concuerda en género, número y sentido.'),
      xpHaz('hoja', 'Subraya a qué apunta **«ella»** en «… y ella les dio la bienvenida».', { modo: 'toca', meta: [2], paras: [['Los niños', 'llegaron a la escuela.', 'La maestra', 'los esperaba en la puerta', 'y ella les dio la bienvenida.']], pista: 'Debe ser femenino, singular y poder dar la bienvenida.' }, '«Ella» es femenino y singular, y quien da la bienvenida es la maestra.')],
    ['Probar el significado',
      xpMira('hoja', 'Una palabra puede tener **varios significados**. Se queda el que encaja en la oración.', { paras: [['Me senté en el', 'banco', 'del parque.'], ['Fui al', 'banco', 'a pagar la luz.']] }, [
        ['La misma palabra, dos veces: banco.', { luz: [1, 4] }],
        ['En el parque, un banco es un asiento.', { luz: [0, 1, 2], nota: { 0: 'asiento' } }],
        ['Para pagar, un banco es una entidad de dinero.', { luz: [3, 4, 5], nota: { 1: 'entidad' } }],
        ['La prueba: cambia la palabra por el significado y lee toda la oración.', {}],
      ], 'Se prueba cada significado dentro de la oración: se queda el que no cambia el sentido.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir **«pesado»** en cada oración.', { modo: 'margen', rotulos: ['muy profundo', 'que pesa mucho', 'cansón, aburrido'], meta: [1, 2, 0], paras: [['La maleta estaba', 'pesada.'], ['El viaje fue', 'pesado', 'y largo.'], ['Tenía un sueño', 'pesado', 'y no oyó la alarma.']], pista: 'Ese significado no encaja en esa oración. Ponlo en lugar de la palabra y léela.' }, 'La maleta pesa, el viaje cansa y el sueño es profundo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'No sabes qué es **reciclar**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['En la escuela aprendimos a reciclar:', 'transformar el papel y el plástico usados en cosas nuevas', 'en vez de botarlos.']], pista: 'Ese trozo no dice qué es reciclar. Mira lo que viene justo después de los dos puntos.' }, 'Los dos puntos anuncian la explicación: reciclar es transformar lo usado en cosas nuevas.')],
  ], 'No te detengas: busca la pista alrededor, tira el hilo hacia atrás y prueba el significado en la oración.');

  xpAmplia('icf-lc-bases-2', {
    conecta: 'icf-lc-bases-1',
    desde: [
      ['Desde cero: no te detengas',
        xpMira('hoja', 'Una palabra que no conoces **no es una pared**. Sigue leyendo: casi siempre la explicación está al lado.', { paras: [['El cóndor es un ave', 'carroñera:', 'se alimenta de animales muertos.'], ['La guadua', '(una caña gigante)', 'crece en el Eje Cafetero.']] }, [
          ['En la lección anterior buscamos el tema. Ahora, una palabra rara: carroñera.', { luz: [1] }],
          ['Muchos dejan de leer aquí. No hace falta.', {}],
          ['Sigue leyendo: los dos puntos traen la explicación.', { luz: [2] }],
          ['Carroñera: que se alimenta de animales muertos.', { luz: [1, 2], sello: { 1: 'come animales muertos' } }],
          ['Los paréntesis también aclaran: la guadua es una caña gigante.', { luz: [3, 4], sello: { 4: 'aclara' } }],
        ], 'Ante una palabra rara, sigue leyendo: la explicación suele estar al lado.'),
        xpHaz('hoja', 'No sabes qué es una **vereda**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['Mi tía vive en una vereda,', 'una zona del campo con casas separadas,', 'a una hora del pueblo.']], pista: 'Ese trozo no dice qué es una vereda. Busca el que viene justo después de la palabra.' }, 'Después de la coma viene la explicación: una zona del campo con casas separadas.'),
        xpHaz('hoja', 'Subraya la palabra que el texto explica con **«es decir»**.', { modo: 'toca', meta: [1], paras: [['El río estaba', 'crecido,', 'es decir,', 'tenía mucha más agua que de costumbre.']], pista: 'Esa no es la palabra que se explica. Busca la que va justo antes de «es decir».' }, '«Es decir» explica la palabra anterior: crecido, con mucha más agua que de costumbre.')],
    ],
    despues: [
      ['Más difícil: palabras que no se dicen en serio',
        xpMira('hoja', 'A veces una expresión **no se dice en serio**: no hay que leerla al pie de la letra.', { paras: [['Esa noticia', 'cayó como un baldado de agua fría', 'en la familia.']] }, [
          ['¿Alguien echó agua fría? No.', { luz: [1] }],
          ['Es una forma de decir: la noticia llegó de golpe y dolió.', { sello: { 1: 'sorpresa triste' } }],
          ['La pista es la situación: una noticia y una familia.', { luz: [0, 2] }],
          ['Pregúntate qué sentiría alguien en esa situación.', {}],
        ], 'Si una expresión no tiene sentido al pie de la letra, piensa qué se quiere decir en esa situación.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada expresión.', { modo: 'margen', rotulos: ['lo regañó', 'es muy hábil', 'se puso muy nervioso'], meta: [1, 2, 0], paras: [['Mi abuelo tiene', 'manos de oro', 'para arreglar radios.'], ['Antes del examen,', 'se le hizo un nudo en el estómago.'], ['El profesor', 'le jaló las orejas', 'por llegar tarde.']], pista: 'Esa no es la idea de esa expresión. Piensa en la situación de la oración.' }, 'Manos de oro es ser hábil; el nudo en el estómago son los nervios; jalar las orejas es regañar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se pregunta: «En el texto, la palabra **húmedo** significa». Se prueba cada opción en la oración.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El bosque de niebla es húmedo: las nubes lo atraviesan casi todos los días.'], ['Seco'], ['Con mucha agua en el aire'], ['Muy oscuro'], ['Lleno de animales']] }, [
        ['Los dos puntos traen la pista: las nubes lo atraviesan.', { luz: [0] }],
        ['La A dice lo contrario: con nubes todos los días no es seco.', { luz: [1], nota: { 1: 'contrario' } }],
        ['La C y la D pueden ser ciertas de un bosque, pero no son lo que dice la palabra.', { luz: [3, 4], nota: { 3: 'otra idea', 4: 'otra idea' } }],
        ['La B encaja con la pista: nubes es agua en el aire. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La opción correcta encaja con la pista del texto y no cambia el sentido de la oración.'),
      xpHaz('hoja', '«Tras la sequía, el río quedó exhausto: apenas un hilo de agua bajaba entre las piedras.» Toca lo que significa **exhausto** aquí.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Muy limpio'], ['Casi sin agua'], ['Muy ruidoso'], ['Lleno de peces']], pista: 'Esa opción no encaja con «apenas un hilo de agua». Lee lo que viene después de los dos puntos.' }, 'Después de los dos puntos dice que apenas bajaba un hilo de agua: exhausto es casi sin agua.')],
    cierre: 'Ante una palabra rara, sigue leyendo: busca la pista, tira el hilo hacia atrás y prueba el significado en la oración.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpLec('icf-lc-bases-3', [
    ['Sumar y oponer',
      xpMira('hoja', 'Algunos conectores **suman** una idea y otros la **oponen**.', { paras: [['Ana estudia de día', 'y además', 'trabaja de noche.'], ['Ana estudia mucho;', 'sin embargo,', 'perdió el examen.']] }, [
        ['«Y además» suma: Ana hace las dos cosas.', { luz: [1], nota: { 0: 'suma' } }],
        ['«Sin embargo» opone: se esperaba otra cosa.', { luz: [4], nota: { 1: 'opone' } }],
        ['Quien estudia mucho debería pasar. Por eso sorprende.', { luz: [3, 5] }],
        ['Otros que suman: también, y. Otros que oponen: pero, en cambio.', {}],
      ], '«Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'),
      xpHaz('hoja', 'Pon al margen qué hace el conector de cada oración.', { modo: 'margen', rotulos: ['opone', 'suma'], meta: [1, 0], paras: [['El pan estaba caliente', 'y además', 'era barato.'], ['El pan estaba caliente,', 'pero', 'se había quemado.']], pista: 'Ese conector hace otra cosa. ¿Lo segundo se agrega a lo primero o va en contra?' }, '«Y además» agrega algo bueno; «pero» presenta algo en contra.')],
    ['Ejemplo y orden',
      xpMira('hoja', 'Hay conectores que traen un **ejemplo** y otros que ponen las cosas **en orden**.', { paras: [['Hay frutas de clima frío,', 'por ejemplo,', 'la fresa y la mora.'], ['Primero', 'se lava la fruta;', 'luego', 'se pica;', 'finalmente', 'se sirve.']] }, [
        ['«Por ejemplo» trae casos de lo que se acaba de decir.', { luz: [1, 2], nota: { 0: 'ejemplo' } }],
        ['«Primero», «luego» y «finalmente» ordenan en el tiempo.', { luz: [3, 5, 7], nota: { 1: 'orden' } }],
        ['Con ellos se sabe qué va antes y qué va después.', {}],
        ['Para ordenar razones se usa «en primer lugar» y «en segundo lugar».', {}],
      ], '«Por ejemplo» y «como» traen un caso; «primero», «luego» y «finalmente» ordenan.'),
      xpHaz('hoja', 'Subraya el conector que anuncia un **ejemplo**.', { modo: 'toca', meta: [1], paras: [['Hay deportes de equipo,', 'como', 'el fútbol,', 'y además', 'deportes individuales.']], pista: 'Ese no presenta un caso. Busca la palabra que va justo antes del fútbol.' }, '«Como» presenta el fútbol como ejemplo de deporte de equipo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué hace cada párrafo según el conector con que empieza.', { modo: 'margen', rotulos: ['muestra lo contrario', 'agrega otra razón', 'presenta una consecuencia'], meta: [1, 2, 0], paras: [['Además,', 'la bicicleta no contamina.'], ['Por eso,', 'cada vez más gente la usa.'], ['Sin embargo,', 'faltan ciclorrutas seguras.']], pista: 'Ese no es el oficio de ese conector. Léelo y di si suma, concluye u opone.' }, '«Además» agrega, «por eso» concluye y «sin embargo» opone.')],
  ], 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen, dan ejemplos u ordenan.');

  xpAmplia('icf-lc-bases-3', {
    conecta: 'icf-lc-bases-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Un **conector** es una palabra que une dos ideas y dice **cómo** se relacionan, como una bisagra.', { paras: [['Llovió mucho.', 'Por eso', 'se suspendió el partido.']] }, [
          ['Antes leímos palabras sueltas. Ahora miramos las que unen ideas.', {}],
          ['Dos ideas: llovió y se suspendió el partido.', { luz: [0, 2] }],
          ['En medio hay una bisagra: «por eso».', { luz: [1] }],
          ['Dice que lo segundo pasó a causa de lo primero.', { sello: { 1: 'consecuencia' } }],
          ['Si cambias la bisagra, cambia la relación entre las ideas.', {}],
        ], 'Un conector une dos ideas y dice cómo se relacionan.'),
        xpHaz('hoja', 'Subraya el **conector** que une estas dos ideas.', { modo: 'toca', meta: [1], paras: [['Quería ir al río,', 'pero', 'empezó a llover.']], pista: 'Ese trozo es una idea. Busca la palabra pequeña que las une.' }, '«Pero» une las dos ideas: quería ir y empezó a llover.')],
      ['Por qué y entonces: causa y consecuencia',
        xpMira('hoja', 'Otros conectores dicen **por qué** pasa algo (la causa) o **qué resulta** (la consecuencia).', { paras: [['El puente se cayó', 'porque', 'el río creció.'], ['El río creció;', 'por eso', 'el puente se cayó.']] }, [
          ['La misma historia, contada de dos maneras.', {}],
          ['«Porque» presenta la causa: el río creció.', { luz: [1, 2], nota: { 0: 'causa' } }],
          ['«Por eso» presenta la consecuencia: el puente se cayó.', { luz: [4, 5], nota: { 1: 'consecuencia' } }],
          ['Causa: porque, pues, ya que. Consecuencia: por eso, así que, por lo tanto.', {}],
        ], '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto», la consecuencia.'),
        xpHaz('hoja', 'Pon al margen qué presenta el conector en cada oración.', { modo: 'margen', rotulos: ['la consecuencia', 'la causa'], meta: [1, 0], paras: [['No salimos', 'porque', 'hacía frío.'], ['Hacía frío,', 'así que', 'no salimos.']], pista: 'Ese no es. ¿Lo que sigue al conector dice por qué pasó o qué resultó?' }, '«Porque» da la causa (el frío); «así que» da la consecuencia (no salir).')],
    ],
    despues: [
      ['Más difícil: «aunque» y lo que de verdad importa',
        xpMira('hoja', '**«Aunque»** reconoce algo, pero lo importante viene en la **otra parte** de la oración.', { paras: [['Aunque', 'el camino era largo,', 'llegamos a tiempo.']] }, [
          ['«Aunque» reconoce algo: el camino era largo.', { luz: [0, 1] }],
          ['Pero lo que importa viene después: llegamos a tiempo.', { luz: [2], sello: { 2: 'lo importante' } }],
          ['Es como decir: era largo, pero llegamos.', {}],
          ['«Sin embargo» funciona igual: lo que sigue pesa más.', {}],
        ], 'Con «aunque» o «sin embargo», lo que de verdad dice el autor está en la otra parte.'),
        xpHaz('hoja', 'Subraya la parte que dice **lo que de verdad importa** para quien escribe.', { modo: 'toca', meta: [2], paras: [['Aunque', 'la película era larga,', 'nadie se aburrió.']], pista: 'Esa parte solo se reconoce. Busca lo que viene después de la coma.' }, 'Que la película era larga se reconoce; lo importante es que nadie se aburrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué conector completa una oración o qué relación marca uno.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El café es una bebida muy popular; ___, muchas personas no lo toman de noche.'], ['por eso'], ['además'], ['sin embargo'], ['por ejemplo']] }, [
        ['Primero di tú qué hace la segunda idea: ¿suma, opone o resulta?', { luz: [0] }],
        ['Es popular, pero de noche no lo toman: las ideas chocan.', {}],
        ['La A diría que no tomarlo de noche resulta de ser popular. No.', { luz: [1], nota: { 1: 'no resulta' } }],
        ['La B y la D suman o dan un caso, y aquí las ideas chocan.', { luz: [2, 4], nota: { 2: 'no suma', 4: 'no es caso' } }],
        ['La C opone. Es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Antes de mirar las opciones, di qué hace la segunda idea frente a la primera.'),
      xpHaz('hoja', '«La carretera estaba cerrada; ___, tuvimos que dar la vuelta por el pueblo.» Toca el conector que completa la oración.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['sin embargo'], ['por lo tanto'], ['por ejemplo'], ['además']], pista: 'Ese conector no marca un resultado. ¿Dar la vuelta es consecuencia de que la vía esté cerrada?' }, 'Dar la vuelta es la consecuencia de la carretera cerrada: «por lo tanto».')],
    cierre: 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen u ordenan. Con «aunque», lo importante va después.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpLec('icf-lc-bases-4', [
    ['Primero la pregunta',
      xpMira('hoja', 'Ante un texto largo, se lee **primero la pregunta**: dice dónde buscar y qué buscar.', { paras: [['Según', 'el párrafo 2,', '¿qué hacen', 'los voluntarios', 'los sábados?']] }, [
        ['La pregunta tiene partes que guían.', {}],
        ['«El párrafo 2» dice dónde buscar.', { luz: [1], sello: { 1: 'dónde' } }],
        ['«Los voluntarios» dice de quién se habla.', { luz: [3], sello: { 3: 'de quién' } }],
        ['«Qué hacen los sábados» dice qué se busca.', { luz: [2, 4], sello: { 4: 'qué' } }],
        ['Con eso no hay que releer todo: se va directo al párrafo 2.', {}],
      ], 'Antes de leer las opciones, mira qué pide la pregunta: dónde buscar y qué buscar.'),
      xpHaz('hoja', 'Subraya el trozo de la pregunta que dice **dónde** buscar.', { modo: 'toca', meta: [1], paras: [['¿Qué dice', 'el último párrafo', 'sobre', 'los precios?']], pista: 'Ese trozo dice qué se busca, no dónde. Busca el que nombra una parte del texto.' }, '«El último párrafo» dice dónde buscar; «los precios», qué buscar.')],
    ['Resumir cada parte',
      xpMira('hoja', 'Cada etiqueta del mapa es una **idea pequeña**. Juntas, en orden, son el **resumen** del texto.', { paras: [['1 · empezó con diez mesas'], ['2 · llegaron editoriales de otras ciudades'], ['3 · hoy recibe miles de visitantes'], ['4 · quieren llevarla a los barrios']] }, [
        ['Este es el mapa de un texto sobre una feria del libro.', { luz: [0, 1, 2, 3] }],
        ['Cada etiqueta dice lo que hace un párrafo.', { luz: [0] }],
        ['Se juntan en orden: empezó pequeña y creció.', { luz: [0, 1] }],
        ['Hoy es grande y quiere ir a los barrios.', { luz: [2, 3] }],
        ['Lo que no está en el mapa, como un detalle, no va en el resumen.', {}],
      ], 'Un resumen junta las etiquetas del mapa en orden; los detalles se quedan por fuera.'),
      xpHaz('hoja', 'Este resumen tiene dos oraciones que sobran: **tacha** las dos.', { modo: 'tacha', meta: [1, 3], paras: [['El salón no tenía ventiladores.'], ['La pintura era verde.'], ['Los padres compraron tres en un bazar.'], ['Un padre llevó tamales.'], ['Ahora los niños se concentran mejor.']], pista: 'Esa oración hace falta. Tacha las que son detalles.' }, 'El problema, la compra y el resultado hacen falta; la pintura y los tamales son detalles.')],
    ['El mapa lleva a la respuesta',
      xpMira('hoja', 'Con el mapa no hay que releer todo: se va **directo** al párrafo donde está la respuesta.', { paras: [['1 · el comienzo de la feria'], ['2 · cómo creció'], ['3 · cómo es hoy'], ['4 · los planes']] }, [
        ['Pregunta: ¿qué quieren hacer los organizadores?', {}],
        ['Querer hacer algo es un plan.', {}],
        ['El mapa dice que los planes están en el párrafo 4.', { luz: [3], nota: { 3: 'aquí' } }],
        ['Se lee solo ese párrafo, con calma.', {}],
      ], 'El mapa sirve para ir directo al párrafo de la respuesta.'),
      xpHaz('hoja', 'Con este mapa, ¿en qué párrafo buscas **cuánto costaron** los ventiladores? Tócalo.', { modo: 'toca', meta: [1], paras: [['1 · el calor del salón'], ['2 · el bazar y la compra'], ['3 · los niños ahora']], pista: 'Ese párrafo no habla de comprar. Busca el que habla de la compra.' }, 'El precio está donde se cuenta la compra: el párrafo 2.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pregunta: ¿qué hizo el pueblo **después** de la inundación? Toca el párrafo donde está la respuesta.', { modo: 'toca', meta: [2], paras: [['El río se desbordó en octubre.'], ['El agua entró a cuarenta casas.'], ['Después, los vecinos sembraron árboles en la orilla.'], ['Hoy el río tiene un muro de árboles.']], pista: 'Ese párrafo no cuenta lo que hizo el pueblo. Busca el que empieza con «Después».' }, '«Después» anuncia lo que hicieron los vecinos: sembrar árboles en la orilla.')],
  ], 'Lee primero la pregunta, ponle una etiqueta a cada párrafo y usa el mapa para ir directo a la respuesta.');

  xpAmplia('icf-lc-bases-4', {
    conecta: 'icf-lc-bases-3',
    desde: [
      ['Desde cero: un párrafo a la vez',
        xpMira('hoja', 'Un texto largo asusta, pero no se lee de un tirón: se lee **un párrafo a la vez** y se le pone una etiqueta.', { paras: [['La feria del libro empezó con diez mesas en la plaza.'], ['Al año siguiente llegaron editoriales de otras ciudades.'], ['Hoy recibe miles de visitantes y tiene talleres para niños.'], ['Los organizadores quieren llevarla a los barrios.']] }, [
          ['Los conectores ya nos ayudaron a unir ideas. Ahora, párrafos enteros.', {}],
          ['Lee el primero y ponle una etiqueta: cómo empezó.', { luz: [0], nota: { 0: 'el comienzo' } }],
          ['El siguiente: cómo creció.', { luz: [1], nota: { 1: 'crece' } }],
          ['Luego, cómo es hoy.', { luz: [2], nota: { 2: 'hoy' } }],
          ['Y al final, lo que viene: los planes.', { luz: [3], nota: { 3: 'los planes' } }],
        ], 'Un texto largo se lee párrafo a párrafo, poniéndole a cada uno una etiqueta corta.'),
        xpHaz('hoja', 'Pon al margen la etiqueta de cada párrafo.', { modo: 'margen', rotulos: ['el resultado', 'el problema', 'la solución'], meta: [1, 2, 0], paras: [['El salón no tenía ventiladores y hacía mucho calor.'], ['Los padres hicieron un bazar y compraron tres.'], ['Ahora los niños se concentran mejor en las tardes.']], pista: 'Esa etiqueta no va con ese párrafo. ¿Cuenta lo que pasaba, lo que se hizo o lo que cambió?' }, 'Primero el problema, luego la solución y al final el resultado.')],
    ],
    despues: [
      ['Más difícil: las preguntas EXCEPTO',
        xpMira('hoja', 'En una pregunta **EXCEPTO** se busca cada opción en el texto. La que **no está** es la respuesta.', { paras: [['El mercado vende', 'frutas,', 'verduras', 'y queso.']] }, [
          ['La pregunta: el mercado vende todo esto, EXCEPTO… frutas, verduras, queso o pescado.', {}],
          ['Se busca cada opción. Frutas: sí está.', { luz: [1] }],
          ['Verduras: sí. Queso: también.', { luz: [2, 3] }],
          ['Pescado no aparece: esa es la respuesta.', {}],
          ['En un texto largo, el mapa dice en qué párrafo buscar cada opción.', {}],
        ], 'En una pregunta EXCEPTO se busca cada opción; la que no está en el texto es la respuesta.'),
        xpHaz('hoja', '«(1) El barrio tiene biblioteca. (2) También tiene un parque.» Pon al margen dónde está cada cosa.', { modo: 'margen', rotulos: ['no está', 'párrafo 2', 'párrafo 1'], meta: [2, 1, 0], paras: [['Una biblioteca'], ['Un parque'], ['Un cine']], pista: 'Revisa: ¿el texto nombra eso y en qué parte?' }, 'La biblioteca está en el 1 y el parque en el 2; el cine no está: en una pregunta EXCEPTO, esa sería la respuesta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Con un texto largo, el examen pregunta qué hace un párrafo o dónde está un dato. El mapa responde.', { letras: ['mapa', 'A', 'B', 'C', 'D'], paras: [['1 · cómo nació el club · 2 · quiénes van · 3 · qué leen · 4 · qué les falta'], ['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']] }, [
        ['La pregunta: para saber qué libros leen, ¿a qué párrafo vas?', { luz: [0] }],
        ['La A habla de cómo nació el club, no de los libros.', { luz: [1], nota: { 1: 'el origen' } }],
        ['La B habla de las personas, no de los libros.', { luz: [2], nota: { 2: 'las personas' } }],
        ['La D habla de lo que falta.', { luz: [4], nota: { 4: 'lo que falta' } }],
        ['«Qué leen» está en el párrafo 3. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Ponle etiqueta a cada párrafo y la pregunta te dice a cuál ir.'),
      xpHaz('hoja', 'Mapa: 1 · la idea; 2 · cómo funciona; 3 · los resultados; 4 · los problemas. ¿Dónde se habla de lo que le falta al proyecto? Tócalo.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']], pista: 'Ese párrafo habla de otra cosa. ¿Lo que falta es un resultado o un problema?' }, 'Lo que le falta al proyecto es un problema: párrafo 4.')],
    cierre: 'Lee primero la pregunta, avanza un párrafo a la vez con su etiqueta y usa el mapa para responder, también en las preguntas EXCEPTO.',
  });
}
;
//#archivo js/explora-icf-lc-inferir.js
// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja». Los «Tu turno» se hacen sobre
// el texto; solo la práctica del examen trae opciones A–D. Textos breves propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------- 1 · deducir con pistas
  xpLec('icf-lc-inferir-1', [
    ['Pista más pista',
      xpMira('hoja', 'Una pista sola deja muchas puertas abiertas. **Dos o tres juntas** dejan casi una sola.', { paras: [['El perro ladra junto a la puerta.'], ['Trae la correa en el hocico.'], ['Son las cinco, la hora de su paseo.']] }, [
        ['Un perro que ladra puede tener hambre o susto.', { luz: [0] }],
        ['Si además trae la correa, quedan menos posibilidades.', { luz: [0, 1] }],
        ['Y como es la hora del paseo, ya casi no hay duda.', { luz: [0, 1, 2] }],
        ['Deducción: el perro quiere salir a la calle.', { nota: { 2: 'quiere salir' } }],
      ], 'Varias pistas juntas hacen mucho más segura una deducción.'),
      xpHaz('hoja', 'Toca las **dos** pistas que juntas muestran que alguien acaba de cocinar.', { modo: 'toca', meta: [0, 1], paras: [['La olla todavía está caliente.'], ['En el aire huele a cilantro.'], ['La cocina tiene baldosas blancas.'], ['El reloj de la pared es antiguo.']], pista: 'Esa no cambia si alguien cocina o no. Busca lo que solo pasa cuando se acaba de cocinar.' }, 'La olla caliente y el olor muestran que hace poco se cocinó; las baldosas y el reloj no dicen nada de eso.')],
    ['Causas y sentimientos',
      xpMira('hoja', 'Los **gestos** y las **acciones** dejan ver cómo se siente alguien y por qué pasa algo.', { paras: [['Camila miró el reloj por quinta vez.'], ['Movía el pie sin parar.'], ['Cuando oyó su nombre, respiró hondo.']] }, [
        ['Ninguna oración dice cómo se siente Camila.', {}],
        ['Pero mira el reloj una y otra vez: está esperando algo.', { luz: [0] }],
        ['Mueve el pie sin parar: no está tranquila.', { luz: [1] }],
        ['Al oír su nombre respira hondo: le toca a ella.', { luz: [2] }],
        ['Deducción: Camila está nerviosa porque espera su turno.', { nota: { 1: 'nerviosa' } }],
      ], 'Los gestos y las acciones muestran sentimientos que el texto no nombra.'),
      xpHaz('hoja', 'Pon al margen cómo se siente cada persona.', { modo: 'margen', rotulos: ['siente orgullo', 'siente tristeza', 'siente miedo'], meta: [2, 0, 1], paras: [['Al ver la sombra,', 'Leo se tapó hasta la cabeza.'], ['Mostró el diploma a todos', 'y no paraba de sonreír.'], ['Guardó la foto de su abuela', 'y se quedó mirando el piso.']], pista: 'Ese sentimiento no explica lo que hace. Mira sus gestos.' }, 'Taparse muestra miedo, mostrar el diploma orgullo y mirar el piso con la foto, tristeza.')],
    ['Sin pasarse',
      xpMira('hoja', 'Una deducción dice **solo lo que las pistas permiten**. Si inventa, es una suposición.', { letras: ['texto', '1', '2'], paras: [['La vecina sale cada mañana con una caja de herramientas.'], ['Quizá su trabajo es arreglar cosas.'], ['Es la mejor electricista del país.']] }, [
        ['Hay una sola pista: la caja de herramientas.', { luz: [0] }],
        ['Se puede pensar que en su trabajo usa herramientas.', { luz: [1], nota: { 1: 'se deduce' } }],
        ['Que sea la mejor del país no sale de ninguna parte.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['Antes de aceptar una idea, señala la pista que la apoya.', { luz: [0, 1] }],
      ], 'Si no puedes señalar la pista, no es una deducción: es una suposición.'),
      xpHaz('hoja', '«El niño llegó con las rodillas raspadas y la bicicleta torcida.» **Tacha** las dos ideas que se pasan.', { modo: 'tacha', meta: [1, 2], paras: [['Parece que se cayó de la bicicleta.'], ['Nunca volverá a montar.'], ['Lo atropelló un camión rojo.']], pista: 'Esa sí tiene dos pistas que la apoyan. Tacha las que nadie puede señalar en el texto.' }, 'La caída tiene pistas; que no vuelva a montar y el camión rojo son inventos.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** pistas que muestran que esta familia se está mudando.', { modo: 'toca', meta: [0, 1], paras: [['La sala estaba llena de cajas marcadas.'], ['Los cuadros ya no colgaban en las paredes.'], ['El gato dormía junto a la ventana.'], ['Era un martes por la tarde.']], pista: 'Eso puede pasar cualquier día en cualquier casa. Busca lo que solo se ve cuando alguien se va.' }, 'Las cajas marcadas y las paredes sin cuadros apuntan a una mudanza.')],
  ], 'Deducir es saber lo que no está escrito a partir de pistas que sí lo están, sin pasarse.');

  xpAmplia('icf-lc-inferir-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: lo que no se dice',
        xpMira('hoja', 'Un texto no lo cuenta todo. A veces hay que **leer entre líneas**.', { paras: [['Juan entró a la casa empapado.'], ['Traía los zapatos llenos de barro.'], ['Dejó un paraguas roto junto a la puerta.']] }, [
          ['En la lección de las voces viste quién dice cada cosa. Hoy: lo que nadie dice.', {}],
          ['El texto no dice en ningún lado que haya llovido.', {}],
          ['Pero Juan entró empapado, con barro y con un paraguas.', { luz: [0, 1, 2] }],
          ['Con esas pistas se sabe que afuera llovió.', { nota: { 2: 'llovió' } }],
          ['Eso es deducir: saber algo no escrito gracias a pistas que sí lo están.', {}],
        ], 'Deducir es saber algo que no está escrito gracias a pistas que sí lo están.'),
        xpHaz('hoja', 'Toca las **pistas** de que van a celebrar un cumpleaños.', { modo: 'toca', meta: [0, 1, 3], paras: [['En la mesa había una torta con nueve velas.'], ['Del techo colgaban globos.'], ['La casa queda en la carrera quinta.'], ['Todos esperaban escondidos para gritar.']], pista: 'La dirección no cambia si hay fiesta o no. Toca lo que solo pasa en una celebración.' }, 'La torta, los globos y la gente escondida anuncian un cumpleaños sorpresa.'),
        xpHaz('hoja', 'Pon al margen lo que se **deduce** de cada escena.', { modo: 'margen', rotulos: ['es de madrugada', 'tiene mucho frío', 'va a viajar'], meta: [1, 0, 2], paras: [['Ana tiritaba', 'y se frotaba los brazos.'], ['Los faroles seguían encendidos', 'y empezaban a cantar los gallos.'], ['Cerró la maleta', 'y revisó el pasaje.']], pista: 'Esa idea no sale de esas pistas. Piensa en qué momento o situación pasa algo así.' }, 'Tiritar muestra frío, los gallos con faroles la madrugada y la maleta con el pasaje, un viaje.')],
    ],
    despues: [
      ['Más difícil: decir lo contrario',
        xpMira('hoja', 'A veces las pistas muestran que alguien quiere decir **lo contrario** de lo que dice.', { paras: [['Andrés llegó una hora tarde.'], ['La profesora miró el reloj y arrugó la frente.'], ['«¡Qué puntual!», le dijo.']] }, [
          ['La frase dice una cosa: que Andrés es puntual.', { luz: [2] }],
          ['Pero llegó una hora tarde.', { luz: [0] }],
          ['Y ella arruga la frente mientras mira el reloj.', { luz: [1] }],
          ['Las pistas muestran que quiso decir lo contrario.', { nota: { 2: 'al revés' } }],
          ['Es una ironía: un reclamo vestido de elogio.', {}],
        ], 'Cuando las pistas chocan con las palabras, alguien puede estar diciendo lo contrario.'),
        xpHaz('hoja', '«—Qué rico almuerzo —dijo Nico…» Toca la pista que muestra que **no** le gustó.', { modo: 'toca', meta: [1], paras: [['—Qué rico almuerzo —dijo Nico,'], ['y empujó el plato lleno hacia el centro.'], ['Era la una de la tarde.']], pista: 'Busca lo que hace con la comida, no lo que dice ni la hora.' }, 'Si le gustara, comería: empujar el plato lleno muestra lo contrario de sus palabras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta así: «De la información anterior **se puede deducir** que…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que abrieron la ciclorruta, el parqueadero de bicicletas del colegio no alcanza.'], ['Más estudiantes llegan en bicicleta.'], ['Todos los estudiantes tienen bicicleta.'], ['La ciclorruta está pintada de azul.'], ['El colegio cerró el parqueadero.']] }, [
        ['La pista: el parqueadero de bicicletas ya no alcanza.', { luz: [0] }],
        ['La B dice «todos»: la pista no llega tan lejos.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['La C habla de un color que nadie menciona.', { luz: [3], nota: { 3: 'sin pista' } }],
        ['La D choca con el texto: el parqueadero se usa.', { luz: [4], nota: { 4: 'contradice' } }],
        ['La A sale de la pista: es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Descarta lo que exagera, lo que no tiene pista y lo que contradice el texto.'),
      xpHaz('hoja', '«Don Luis ahora abre a las cinco y pone un termo de tinto en la puerta.» ¿Qué se puede deducir?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Ya no vende pan.'], ['Quiere atraer a quienes madrugan.'], ['Todo el barrio toma tinto.'], ['Va a cerrar la tienda.']], pista: 'Esa opción no tiene pista o dice de más. Piensa para quién sirve abrir temprano con tinto.' }, 'Abrir temprano y ofrecer tinto muestra que busca clientes madrugadores.')],
    cierre: 'Deducir es juntar pistas: lo que se ve en los gestos y los hechos, sin inventar ni exagerar.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · para qué se escribió
  xpLec('icf-lc-inferir-2', [
    ['La forma delata',
      xpMira('hoja', 'La **fuente**, los **verbos** y la **forma** avisan para qué se escribió.', { paras: [['Fuente: manual de la licuadora'], ['1. Desconecta el aparato antes de limpiarlo.'], ['Fuente: columna de opinión'], ['Creo que el barrio merece un parque.']] }, [
        ['La fuente avisa antes de leer: un manual enseña a usar algo.', { luz: [0] }],
        ['Sus verbos dan órdenes y los pasos van numerados.', { luz: [1] }],
        ['Una columna de opinión quiere defender una idea.', { luz: [2] }],
        ['«Creo» y «merece» delatan que busca convencer.', { luz: [3] }],
      ], 'La fuente, los verbos y la forma adelantan para qué se escribió un texto.'),
      xpHaz('hoja', 'Toca la oración que delata que este texto quiere **convencer**.', { modo: 'toca', meta: [2], paras: [['El parque mide media hectárea.'], ['Tiene dos canchas y un columpio.'], ['¡Firma para que no lo vendan!']], pista: 'Esa solo da un dato. Busca la que te pide algo.' }, '«¡Firma!» le pide al lector que actúe; las otras dos solo describen.')],
    ['Cuatro propósitos',
      xpMira('hoja', 'Casi todo texto busca una de cuatro cosas: **informar**, **contar**, **instruir** o **convencer**.', { paras: [['El dengue se transmite por la picadura de un zancudo.'], ['Mi abuelo tuvo dengue y pasó una semana en cama.'], ['Voltea las vasijas donde se acumule agua.'], ['¡Cuida hoy mismo tu patio!']] }, [
        ['Informar es dar datos sin pedirte nada.', { luz: [0], nota: { 0: 'informa' } }],
        ['Contar es narrar lo que le pasó a alguien.', { luz: [1], nota: { 1: 'cuenta' } }],
        ['Instruir es decir cómo se hace algo.', { luz: [2], nota: { 2: 'instruye' } }],
        ['Convencer es pedirte que pienses o hagas algo.', { luz: [3], nota: { 3: 'convence' } }],
      ], 'Informa quien da datos, cuenta quien narra, instruye quien da pasos y convence quien pide.'),
      xpHaz('hoja', 'Pon al margen lo que hace cada texto.', { modo: 'margen', rotulos: ['instruye', 'informa', 'cuenta'], meta: [1, 2, 0], paras: [['Las plantas fabrican su alimento en las hojas.'], ['Aquella tarde, Rita perdió su sombrero.'], ['Lava, pela y pica la fruta.']], pista: 'Ese rótulo no va ahí. ¿Da un dato, narra algo o dice qué hacer?' }, 'Las hojas son un dato, el sombrero una historia y lavar la fruta, un paso.')],
    ['La parte y el todo',
      xpMira('hoja', 'Un texto puede **contar** o **informar** en una parte para lograr **otra cosa** en conjunto.', { paras: [['Mi prima se cayó por culpa del andén roto.'], ['En la cuadra hay siete huecos más.'], ['La alcaldía tiene que arreglarlo ya.']] }, [
        ['La primera oración cuenta un caso.', { luz: [0], nota: { 0: 'cuenta' } }],
        ['La segunda da un dato.', { luz: [1], nota: { 1: 'informa' } }],
        ['La última pide algo.', { luz: [2], nota: { 2: 'pide' } }],
        ['El caso y el dato sirven para apoyar la petición.', { luz: [0, 1] }],
        ['Por eso el propósito de todo el texto es convencer.', { luz: [2] }],
      ], 'El propósito de todo el texto es aquello a lo que sirven sus partes.'),
      xpHaz('hoja', '«El caño trae basura. Mi hijo vio allí un pez muerto. ¡Limpiémoslo el sábado!» **Tacha** lo que no es el propósito.', { modo: 'tacha', meta: [0, 2], paras: [['Enseñar cómo viven los peces.'], ['Lograr que limpien el caño.'], ['Contar la vida de un niño.']], pista: 'Ese sí es lo que busca el texto. Tacha los que solo tocan un detalle.' }, 'El pez y el niño son parte del argumento: el texto quiere que limpien el caño.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que muestra **para qué** se escribió todo el texto.', { modo: 'toca', meta: [2], paras: [['Cada año, muchos perros quedan en la calle.'], ['Manchas pasó dos inviernos bajo un puente.'], ['Antes de comprar un perro, adopta uno.']], pista: 'Esa cuenta o informa. Busca la que le pide algo a quien lee.' }, 'El dato y la historia de Manchas apoyan la petición: adoptar.')],
  ], 'Para saber el propósito, mira la fuente, los verbos y, sobre todo, lo que el texto busca lograr en conjunto.');

  xpAmplia('icf-lc-inferir-2', {
    conecta: 'icf-lc-inferir-1',
    desde: [
      ['Desde cero: todo texto busca algo',
        xpMira('hoja', 'Nadie escribe porque sí: detrás de cada texto hay un **para qué**.', { paras: [['Receta: pica dos tomates.'], ['Noticia: ayer subió el río.'], ['Aviso: ¡cierra la llave!']] }, [
          ['En la lección de las pistas dedujiste lo que no estaba escrito.', {}],
          ['Hoy se deduce para qué escribió cada autor.', {}],
          ['La receta quiere que hagas algo paso a paso.', { luz: [0] }],
          ['La noticia quiere que sepas lo que pasó.', { luz: [1] }],
          ['El aviso quiere que actúes enseguida.', { luz: [2] }],
        ], 'Todo texto se escribe para algo: informar, contar, enseñar a hacer o convencer.'),
        xpHaz('hoja', 'Pon al margen qué quiere cada texto.', { modo: 'margen', rotulos: ['que lo apoyes', 'que oigas una historia', 'que sepas hacer algo'], meta: [2, 0, 1], paras: [['Corta el papel y dóblalo por la mitad.'], ['Compra en la tienda del barrio: ¡apóyala!'], ['Había una vez un sapo que quería volar.']], pista: 'Ese no es el propósito de ese texto. ¿Te enseña, te pide o te cuenta?' }, 'Doblar enseña a hacer, «apóyala» pide algo y el sapo abre una historia.'),
        xpHaz('hoja', 'Toca los textos que solo quieren **informar**.', { modo: 'toca', meta: [0, 2], paras: [['El museo abre de martes a domingo.'], ['¡No te pierdas el mejor museo!'], ['La entrada cuesta 5 000 pesos.'], ['Una noche, el celador del museo vio un dragón.']], pista: 'Ese te anima a ir o te cuenta una historia. Busca los que solo dan un dato.' }, 'El horario y el precio son datos; el otro invita y el último narra.')],
    ],
    despues: [
      ['Más difícil: el propósito disfrazado',
        xpMira('hoja', 'Un texto puede **parecer** un cuento o una noticia y querer **vender** o convencer.', { paras: [['Pedro siempre llegaba cansado al trabajo.'], ['Un día probó el colchón Nube.'], ['Hoy duerme feliz. ¡Pide el tuyo!']] }, [
          ['Al comienzo parece un cuento sobre Pedro.', { luz: [0, 1] }],
          ['Pero mira cómo termina.', { luz: [2] }],
          ['«Pide el tuyo» le habla directo a quien lee.', { nota: { 2: 'la petición' } }],
          ['Es publicidad: la historia está ahí para vender.', { nota: { 1: 'quiere vender' } }],
        ], 'Aunque empiece como cuento, mira el final: ahí se ve lo que de verdad busca.'),
        xpHaz('hoja', 'Toca la parte que delata que esta «noticia» es en realidad **publicidad**.', { modo: 'toca', meta: [1], paras: [['Expertos recuerdan la importancia de tomar agua.'], ['Por eso las botellas Manantial son su única opción.'], ['El cuerpo la necesita todos los días.']], pista: 'Eso podría salir en una noticia. Busca la parte que empuja a comprar una marca.' }, 'Nombrar una marca como «única opción» muestra que quieren vender.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es el **propósito principal** del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Lavarse las manos evita enfermedades. Moja, enjabona y frota veinte segundos. ¡Hazlo antes de comer!'], ['Contar la historia del jabón.'], ['Lograr que la gente se lave bien las manos.'], ['Vender una marca de toallas.'], ['Describir una cocina.']] }, [
        ['El texto informa, da pasos y termina pidiendo algo.', { luz: [0] }],
        ['La A habla de una historia que nadie cuenta.', { luz: [1], nota: { 1: 'no está' } }],
        ['La C y la D hablan de cosas que ni se nombran.', { luz: [3, 4] }],
        ['La B recoge el dato, los pasos y la petición.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'El propósito principal debe explicar todas las partes del texto, no solo una.'),
      xpHaz('hoja', '«El colibrí bate las alas muy rápido y puede quedarse quieto en el aire.» ¿Para qué se escribió?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['Para convencer de comprar un colibrí.'], ['Para enseñar a cazar aves.'], ['Para contar un recuerdo de infancia.'], ['Para informar cómo es el colibrí.']], pista: 'El texto no pide nada ni narra un recuerdo. ¿Qué hace con los datos?' }, 'Solo describe cómo vuela el ave: su propósito es informar.')],
    cierre: 'Informar, contar, instruir o convencer: la fuente, los verbos y el final delatan el propósito.',
  });

  // --------------------------------------------------------------------------------------------------- 3 · hecho y opinión
  xpLec('icf-lc-inferir-3', [
    ['Palabras que avisan',
      xpMira('hoja', 'Algunas palabras **avisan** que viene una opinión.', { paras: [['Para mí, el mango es la mejor fruta.'], ['Deberían sembrar más árboles.'], ['La finca produce mango en junio.']] }, [
        ['«Para mí» avisa que viene un juicio personal.', { luz: [0] }],
        ['«La mejor» califica: otra persona puede pensar distinto.', { nota: { 0: 'opinión' } }],
        ['«Deberían» dice cómo tendrían que ser las cosas.', { luz: [1], nota: { 1: 'opinión' } }],
        ['La tercera dice cuándo produce: eso se puede revisar.', { luz: [2], nota: { 2: 'hecho' } }],
      ], '«Creo», «mejor», «deberían» o «lamentablemente» suelen anunciar una opinión.'),
      xpHaz('hoja', 'Toca las **palabras que avisan** una opinión.', { modo: 'toca', meta: [1, 4], paras: [['La obra,', 'lamentablemente,', 'empezó en abril.'], ['El puente', 'debería', 'tener barandas.']], pista: 'Eso dice qué cosa es o cuándo pasó. Busca la palabra que juzga o pide.' }, '«Lamentablemente» juzga y «debería» dice cómo tendría que ser el puente.')],
    ['Lo que alguien dijo',
      xpMira('hoja', 'Que alguien opine algo **es un hecho**; lo que opina **sigue siendo opinión**.', { paras: [['El alcalde habló el lunes en la radio.'], ['«Este es el parque más lindo del país».']] }, [
        ['Que habló el lunes se puede revisar en la grabación.', { luz: [0], nota: { 0: 'hecho' } }],
        ['Las comillas guardan la voz de otra persona.', { luz: [1] }],
        ['Lo que dijo es un juicio suyo.', { luz: [1], nota: { 1: 'opinión' } }],
        ['Que lo diga una autoridad no lo vuelve un hecho.', { luz: [0, 1] }],
      ], 'Reportar una opinión no la convierte en un hecho.'),
      xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', rotulos: ['opinión citada', 'hecho que se reporta'], meta: [1, 0], paras: [['La entrenadora declaró tras el partido:'], ['«Jugamos como reinas».']], pista: 'Piensa cuál se puede comprobar con una grabación y cuál es un juicio.' }, 'Que declaró es comprobable; «como reinas» es lo que ella opina.')],
    ['Opinión con apoyo',
      xpMira('hoja', 'Los **hechos** pueden apoyar una opinión sin convertirla en hecho.', { paras: [['Conviene poner un semáforo en la esquina.'], ['En un año hubo seis choques allí.'], ['Además, la esquina es muy fea.']] }, [
        ['La primera es una opinión: dice qué conviene.', { luz: [0], nota: { 0: 'opinión' } }],
        ['La segunda es un hecho que la apoya.', { luz: [1], nota: { 1: 'apoyo' } }],
        ['La tercera es otra opinión y no apoya el semáforo.', { luz: [2], nota: { 2: 'no apoya' } }],
        ['Con buenos hechos, una opinión pesa más.', { luz: [0, 1] }],
      ], 'Una opinión con hechos pesa más, pero sigue siendo opinión.'),
      xpHaz('hoja', 'Toca el **hecho** que apoya la idea de arreglar la gotera del salón.', { modo: 'toca', meta: [1], paras: [['El salón es feísimo.'], ['Ayer se mojaron tres computadores.'], ['A nadie debería gustarle ese salón.']], pista: 'Esa es un juicio. Busca algo que se pueda contar y que muestre el daño.' }, 'Los tres computadores mojados se pueden comprobar y muestran por qué arreglarla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** oraciones que se pueden comprobar.', { modo: 'toca', meta: [0, 2], paras: [['La feria fue el sábado.'], ['Estuvo espectacular.'], ['Se vendieron 80 boletas.'], ['Ojalá la repitan pronto.']], pista: 'Esa dice cómo le pareció a alguien o qué desea. Busca fechas y cuentas.' }, 'La fecha y las boletas se revisan; «espectacular» y «ojalá» son juicios y deseos.')],
  ], 'Un hecho se comprueba; una opinión se juzga. Las palabras que califican o piden la delatan.');

  xpAmplia('icf-lc-inferir-3', {
    conecta: 'icf-lc-inferir-2',
    desde: [
      ['Desde cero: se comprueba o se juzga',
        xpMira('hoja', 'Hay oraciones que se **comprueban** y oraciones que se **discuten**.', { paras: [['La cancha mide 28 metros de largo.'], ['La cancha es la más bonita.']] }, [
          ['En la lección del propósito viste textos que informan y textos que convencen.', {}],
          ['Esta oración se revisa con un metro.', { luz: [0], nota: { 0: 'hecho' } }],
          ['Esta otra depende del gusto de cada quien.', { luz: [1], nota: { 1: 'opinión' } }],
          ['Si ninguna medida o registro puede decidirlo, es una opinión.', { luz: [1] }],
          ['Los hechos sirven para informar; las opiniones suelen querer convencer.', {}],
        ], 'Un hecho se puede comprobar; una opinión dice lo que alguien juzga o prefiere.'),
        xpHaz('hoja', 'Toca las oraciones que son **hechos**.', { modo: 'toca', meta: [0, 2], paras: [['El colegio tiene 12 salones.'], ['Las clases de arte son aburridas.'], ['El recreo dura 30 minutos.'], ['El uniforme es horrible.']], pista: 'Esa depende de quién la diga. Busca lo que se puede contar o medir.' }, 'Los salones se cuentan y el recreo se mide con un reloj.'),
        xpHaz('hoja', 'Ahora **tacha** las opiniones.', { modo: 'tacha', meta: [1, 3], paras: [['El bus pasa a las 6:15.'], ['Es el peor bus de la ciudad.'], ['El pasaje cuesta 2 900 pesos.'], ['Viajar en él es un fastidio.']], pista: 'Eso se puede revisar con un reloj o un recibo. Tacha lo que juzga.' }, '«El peor» y «un fastidio» juzgan; la hora y el pasaje se comprueban.')],
    ],
    despues: [
      ['Más difícil: la opinión disfrazada',
        xpMira('hoja', 'Algunas opiniones se **visten de hecho** para que nadie las discuta.', { paras: [['Es un hecho que el fútbol es el mejor deporte.'], ['En el curso, 18 de 30 prefieren el fútbol.'], ['Todo el mundo sabe que es el más emocionante.']] }, [
          ['Empezar con «es un hecho» no vuelve hecho un juicio.', { luz: [0], nota: { 0: 'opinión' } }],
          ['Los 18 de 30 sí se pueden contar en el curso.', { luz: [1], nota: { 1: 'hecho' } }],
          ['«Todo el mundo sabe» presiona, pero no prueba nada.', { luz: [2], nota: { 2: 'opinión' } }],
          ['Y ojo: algo comprobable puede resultar falso; por eso se revisa.', { luz: [1] }],
        ], 'Una opinión puede vestirse de hecho: pregunta qué cuenta o registro la probaría.'),
        xpHaz('hoja', 'Toca el único **hecho**.', { modo: 'toca', meta: [1], paras: [['Sin duda, es la canción más bella.'], ['La canción dura tres minutos.'], ['Cualquiera sabe que su letra es genial.']], pista: 'Esa suena segura, pero juzga. Busca lo que se puede medir.' }, 'La duración se mide; «sin duda» y «cualquiera sabe» no prueban nada.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál de los siguientes enunciados es una **opinión**?».', { letras: ABCD, paras: [['La biblioteca abrió en 2019.'], ['Tiene tres mil libros.'], ['Es el lugar más agradable del pueblo.'], ['Cierra los domingos.']] }, [
        ['La A se revisa en un documento: es un hecho.', { luz: [0] }],
        ['La B se puede contar libro por libro.', { luz: [1] }],
        ['La D se comprueba yendo un domingo.', { luz: [3] }],
        ['La C juzga con «más agradable»: es la opinión.', { luz: [2], nota: { 2: 'opinión' } }],
      ], 'Descarta lo que se puede contar, medir o revisar: lo que queda juzgando es la opinión.'),
      xpHaz('hoja', '¿Cuál de estos enunciados es un **hecho**? Tócalo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Cada empanada cuesta 2 000 pesos.'], ['Comer empanada alegra la tarde.'], ['Deberían hacerlas más grandes.'], ['Son las más ricas del barrio.']], pista: 'Esa depende del gusto o dice cómo deberían ser. Busca lo que se comprueba.' }, 'El precio se revisa al pagar; las demás son gustos o deseos.')],
    cierre: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.',
  });
}
;
//#archivo js/explora-icf-lc-2.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-estructura-1', [
  ['El oficio de un párrafo',
    xpMira('hoja', 'Empecemos por la idea: un párrafo se entiende por lo que **hace** frente al anterior.', { paras: [['El semáforo dura doce segundos.'], ['Una persona mayor necesita veinte para cruzar.'], ['Se podría alargar solo de día.'], ['Quienes manejan dirán que habrá trancón.'], ['Pero un trancón se espera; una vida, no.']] }, [
      ['El primero da un dato.', { luz: [0], nota: { 0: 'dato' } }],
      ['El segundo muestra por qué es un problema.', { luz: [1], nota: { 1: 'problema' } }],
      ['El tercero propone algo.', { luz: [2], nota: { 2: 'propuesta' } }],
      ['El cuarto deja hablar a quien no está de acuerdo.', { luz: [3], nota: { 3: 'objeción' } }],
      ['Y el último le responde.', { luz: [4], nota: { 4: 'respuesta' } }],
    ], 'Dato, problema, propuesta, objeción, respuesta: cada uno trabaja para el otro.'),
    xpHaz('hoja', 'Pon al margen el oficio de cada párrafo.', { modo: 'margen', rotulos: ['objeción', 'propuesta', 'problema'], meta: [2, 1, 0], paras: [['El patio se inunda cada mes.'], ['Conviene abrir un desagüe.'], ['Algunos creen que es muy costoso.']], pista: 'Alguno no va ahí: busca «conviene» y «algunos creen».' }, '«Conviene» propone y «algunos creen» objeta.')],
  ['Las primeras palabras',
    xpMira('hoja', 'Segunda idea: los **comienzos** anuncian lo que viene.', { paras: [['La primera causa', 'es el ruido.'], ['Por ejemplo,', 'un taladro a medianoche.'], ['En conclusión,', 'hay que fijar un horario.']] }, [
      ['«La primera causa»: espera otra más.', { luz: [0], nota: { 0: 'vendrá otra' } }],
      ['«Por ejemplo»: un caso de lo dicho.', { luz: [2], nota: { 1: 'ejemplo' } }],
      ['«En conclusión»: lo que resulta de todo.', { luz: [4], nota: { 2: 'cierre' } }],
      ['Con solo los comienzos ya tienes el mapa.', { luz: [0, 2, 4] }],
      ['Si un comienzo no encaja con el anterior, el orden está mal.', {}],
    ], 'Lee los comienzos: ahí está el mapa del texto.'),
    xpHaz('hoja', 'Subraya el comienzo que anuncia una **segunda** razón.', { modo: 'toca', meta: [2], paras: [['Hay que sembrar árboles.', 'Dan sombra.'], ['Además,', 'sus raíces detienen la lluvia.'], ['Por eso', 'la plaza los necesita.']], pista: 'Ese no suma otra razón. Busca la palabra que agrega.' }, '«Además» suma otra razón a la anterior.')],
  ['Sostener o adornar',
    xpMira('hoja', 'Tercera idea: no todo **sostiene** la idea; algo solo la adorna.', { letras: ['idea', 'a', 'b', 'c'], paras: [['La feria ayuda al barrio.'], ['Da trabajo a cuarenta familias.'], ['Las carpas son azules.'], ['Los arriendos se pagan con sus ventas.']] }, [
      ['Arriba está la idea.', { luz: [0] }],
      ['El trabajo la sostiene.', { luz: [1], nota: { 1: 'sostiene' } }],
      ['El color de las carpas no cambia nada.', { luz: [2], tacha: [2], nota: { 2: 'adorna' } }],
      ['Pagar arriendos también la sostiene.', { luz: [3], nota: { 3: 'sostiene' } }],
      ['La prueba: quítala y mira si la idea sigue igual de firme.', {}],
    ], 'Si al quitarla la idea no pierde fuerza, era un adorno.'),
    xpHaz('hoja', 'Idea: «La bicicleta ahorra dinero». **Tacha** las dos que no la sostienen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['No usa gasolina.'], ['Es roja.'], ['Repararla cuesta poco.'], ['Se inventó hace dos siglos.']], pista: 'Alguna de las tachadas habla de gastar menos.' }, 'El color y la fecha no hablan de dinero.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Los peces mueren. Primero se pensó en un veneno. Sin embargo, el agua estaba limpia». Subraya la función de la última.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Da un ejemplo de veneno.'], ['Concluye que hubo veneno.'], ['Descarta lo que se pensó.']], pista: 'Mira qué hace «Sin embargo» con la idea anterior.' }, '«Sin embargo» tumba la explicación del veneno.')],
], 'Oficio, comienzos y sostén: así se arma un texto.');

xpLec('icf-lc-estructura-2', [
  ['Oponer y limitar',
    xpMira('hoja', 'Empecemos por la idea: hay conectores que **chocan** y otros que **ponen un tope**.', { paras: [['Estudió mucho;', 'sin embargo,', 'perdió.'], ['El carro es rápido;', 'ahora bien,', 'gasta demasiado.'], ['Aunque', 'llovía,', 'salimos.']] }, [
      ['«Sin embargo»: pasó lo contrario de lo esperado.', { luz: [1], nota: { 0: 'choca' } }],
      ['«Ahora bien»: no lo niega, le pone un tope.', { luz: [4], nota: { 1: 'limita' } }],
      ['«Aunque»: hay un obstáculo que no bastó.', { luz: [6], nota: { 2: 'no bastó' } }],
      ['También: pero, no obstante, en cambio.', {}],
      ['Tapa el conector: ¿las ideas van al mismo lado o no?', {}],
    ], 'Sin embargo opone, ahora bien limita y aunque reconoce un obstáculo.'),
    xpHaz('hoja', 'Subraya la oración en la que dos ideas **chocan**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Además, trajo pan.'], ['Prometió venir, pero no llegó.'], ['Llegó, así que comimos.']], pista: 'En esa las ideas se suman o una resulta de la otra.' }, '«Pero» opone la promesa y lo que pasó.')],
  ['Causa y consecuencia',
    xpMira('hoja', 'Segunda idea: mira si el conector trae la **causa** o el **resultado**.', { paras: [['El río creció', 'ya que', 'llovió tres días.'], ['Llovió tres días;', 'por lo tanto,', 'el río creció.']] }, [
      ['Los mismos dos hechos.', { luz: [0, 2] }],
      ['Después de «ya que» viene la causa.', { luz: [1, 2], nota: { 0: 'trae la causa' } }],
      ['Después de «por lo tanto», el resultado.', { luz: [4, 5], nota: { 1: 'trae el resultado' } }],
      ['Con la causa: porque, puesto que, debido a.', {}],
      ['Con el resultado: por eso, así que, de modo que.', {}],
    ], 'Ya que y porque: causa. Por lo tanto y por eso: resultado.'),
    xpHaz('hoja', 'Subraya la **causa**: «La tienda cerró puesto que nadie compraba».', { modo: 'toca', meta: [2], paras: [['La tienda cerró', 'puesto que', 'nadie compraba.']], pista: 'Pregunta por qué cerró. La respuesta es la causa.' }, 'Va después de «puesto que».')],
  ['Sumar, ejemplificar, recoger',
    xpMira('hoja', 'Tercera idea: otros conectores **agregan**, **muestran** o **resumen**.', { paras: [['Además,', 'da empleo.'], ['Por ejemplo,', 'a diez panaderos.'], ['Es decir,', 'mueve la economía.'], ['En resumen,', 'conviene cuidarlo.']] }, [
      ['«Además» agrega otra idea del mismo lado.', { luz: [0], nota: { 0: 'suma' } }],
      ['«Por ejemplo» muestra un caso.', { luz: [2], nota: { 1: 'caso' } }],
      ['«Es decir» lo dice de otra manera.', { luz: [4], nota: { 2: 'repite distinto' } }],
      ['«En resumen» recoge lo dicho.', { luz: [6], nota: { 3: 'recoge' } }],
      ['Si cambias uno por otro de su familia, el sentido sigue.', {}],
    ], 'Además suma, por ejemplo muestra, es decir aclara, en resumen recoge.'),
    xpHaz('hoja', 'Pon al margen lo que hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['aclara', 'suma', 'muestra un caso'], meta: [1, 2, 0], paras: [['Incluso, …'], ['Así, en mi barrio, …'], ['O sea, …']], pista: 'Alguno no va ahí: prueba con una frase tuya.' }, '«Incluso» suma, «en mi barrio» es un caso y «o sea» aclara.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La cosecha fue buena. ___, los precios bajaron y nadie ganó». Subraya el conector.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Por ejemplo'], ['Es decir'], ['No obstante'], ['Además de eso, por suerte']], pista: 'Con una buena cosecha se esperaba ganar. ¿Qué pasó?' }, 'Se esperaba lo contrario: hace falta oponer.')],
], 'Choca, limita, causa, resultado, suma o recoge: di qué hace y escoge.');

xpLec('icf-lc-estructura-3', [
  ['¿Quién habla?',
    xpMira('hoja', 'Empecemos por la idea: en un texto pueden sonar **varias voces**.', { paras: [['Llegué al muelle de noche.'], ['«Ese barco no vuelve»,', 'dijo el pescador.'], ['Según la capitanía,', 'había salido el martes.'], ['Pienso que', 'nadie quería preocuparse.']] }, [
      ['«Llegué»: habla el narrador.', { luz: [0], nota: { 0: 'narrador' } }],
      ['Las comillas traen la voz del pescador.', { luz: [1, 2], nota: { 1: 'pescador' } }],
      ['«Según» trae la voz de la capitanía.', { luz: [3], nota: { 2: 'capitanía' } }],
      ['«Pienso que» vuelve al narrador: es su opinión.', { luz: [5], nota: { 3: 'opina el narrador' } }],
      ['Una idea sin marca es de quien escribe.', {}],
    ], 'Comillas, «según» y «pienso» dicen de quién es cada idea.'),
    xpHaz('hoja', 'Subraya la oración que **no** es del narrador.', { modo: 'toca', meta: [1], paras: [['El parque estaba vacío.', '«Aquí espantan», advirtió la niña.', 'Yo me senté en la banca.']], pista: 'Esa la cuenta quien narra. Busca las comillas.' }, 'Las comillas son de la niña.')],
  ['Directa o indirecta',
    xpMira('hoja', 'Segunda idea: se puede **citar** con las palabras exactas o **contar** lo que otro dijo.', { paras: [['«No tengo miedo»,', 'dijo Ana.'], ['Ana dijo que', 'no tenía miedo.'], ['Ana negó', 'tener miedo.']] }, [
      ['Con comillas: sus palabras exactas.', { luz: [0], nota: { 0: 'directa' } }],
      ['Con «dijo que»: las cuenta otro.', { luz: [2], nota: { 1: 'indirecta' } }],
      ['El verbo cambia: «tengo» pasa a «tenía».', { luz: [0, 3] }],
      ['«Negó» ya interpreta lo que dijo.', { luz: [4], nota: { 2: 'interpreta' } }],
      ['El verbo de decir puede traer un juicio: confesó, insistió.', {}],
    ], 'Comillas: exacta. «Que»: contada. Y el verbo puede juzgar.'),
    xpHaz('hoja', 'Subraya la cita **indirecta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«Cierro a las ocho», avisó Leo.'], ['Leo avisó que cerraba a las ocho.'], ['Leo cierra a las ocho.']], pista: 'Esa trae las palabras exactas o no cita a nadie.' }, '«Avisó que» cuenta lo que Leo dijo.')],
  ['Voces que no coinciden',
    xpMira('hoja', 'Tercera idea: dos voces pueden contar **lo mismo** y sonar distinto.', { paras: [['El alcalde habla de una «reubicación».'], ['Los vendedores la llaman desalojo.'], ['El periódico dice que se movieron los puestos.']] }, [
      ['Los tres hablan del mismo hecho.', { luz: [0, 1, 2] }],
      ['El alcalde escoge una palabra suave.', { luz: [0], nota: { 0: 'la suaviza' } }],
      ['Los vendedores, una dura.', { luz: [1], nota: { 1: 'la denuncia' } }],
      ['El periódico intenta no juzgar.', { luz: [2], nota: { 2: 'neutral' } }],
      ['La palabra escogida muestra el interés de cada uno.', {}],
    ], 'Cada voz escoge sus palabras según lo que quiere mostrar.'),
    xpHaz('hoja', 'Pon al margen cómo cuenta cada voz la misma multa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['se queja', 'informa', 'la celebra'], meta: [1, 2, 0], paras: [['Le cobraron cien mil pesos.'], ['Por fin hicieron justicia.'], ['Me robaron cien mil pesos.']], pista: 'Alguno no va ahí: mira qué palabra juzga.' }, '«Por fin» celebra y «robaron» se queja.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Según la directora, el coro mejoró. A mí me sonó igual». Subraya quién cree que mejoró.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La directora'], ['Quien escribe'], ['El coro']], pista: 'Busca de quién es la idea que va después de «según».' }, '«Según» le da la idea a la directora.')],
], 'Marca de voz, manera de citar y palabra escogida.');
;
//#archivo js/explora-icf-lc-2-pasos.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): función de un
// fragmento, conector y voz definidos desde cero; luego el caso que despista y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-estructura-1', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: el texto es un equipo',
        xpMira('hoja', 'Antes de las palabras difíciles: un texto es como un equipo de fútbol. Cada **párrafo** juega en una posición distinta.', { paras: [['La cancha del barrio no tiene luz.'], ['Por eso nadie juega después de las seis.'], ['Si se ponen dos lámparas, se podría jugar de noche.']] }, [
          ['En la lección de datos del texto viste que cada párrafo tiene un oficio.', {}],
          ['Como en un equipo: uno defiende, otro arma y otro ataca.', {}],
          ['Este párrafo presenta la situación.', { luz: [0], nota: { 0: 'situación' } }],
          ['Este cuenta lo que pasa por esa situación.', { luz: [1], nota: { 1: 'consecuencia' } }],
          ['Y este propone una salida.', { luz: [2], nota: { 2: 'propuesta' } }],
          ['A ese papel de cada parte se le llama su función.', {}],
        ], 'La función de un párrafo es el papel que cumple dentro del texto.'),
        xpHaz('hoja', 'Pon al margen la función de cada párrafo.', { modo: 'margen', rotulos: ['propuesta', 'situación', 'consecuencia'], meta: [1, 2, 0], paras: [['El puesto de salud abre solo los martes.'], ['Así que muchos enfermos viajan dos horas.'], ['Abrirlo tres días evitaría esos viajes.']], pista: 'Alguno no va ahí: busca «así que» y lo que «evitaría».' }, '«Así que» trae la consecuencia y «evitaría» propone.')],
    ],
    despues: [
      ['Más difícil: función no es tema',
        xpMira('hoja', 'Un paso más: preguntar por la función **no** es preguntar de qué habla, sino **para qué está** ese fragmento.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Las motos deberían pagar menos peaje: ocupan menos vía. Mi primo, por ejemplo, paga lo mismo que un camión.'], ['Habla de un primo y un camión.'], ['Da un caso que apoya la propuesta.'], ['Concluye el texto.']] }, [
          ['Te preguntan por la oración del primo.', { luz: [0] }],
          ['La a dice de qué habla, no qué hace.', { luz: [1], tacha: [1], nota: { 1: 'solo el tema' } }],
          ['La c no sirve: va al final, pero no recoge nada.', { luz: [3], tacha: [3], nota: { 3: 'no cierra' } }],
          ['«Por ejemplo» delata su oficio: muestra un caso.', { luz: [0] }],
          ['Y ese caso apoya lo que se propone.', { luz: [2], nota: { 2: 'su función' } }],
        ], 'Función es para qué está. Se responde con un verbo: muestra, apoya, objeta, concluye.'),
        xpHaz('hoja', '«Hay que proteger a las abejas. Sin ellas, el café daría menos fruto». ¿Qué función cumple la segunda oración?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Habla del café.'], ['Da una razón para la primera.'], ['Cambia de tema.']], pista: 'Esa dice de qué habla o no mira la primera oración. Pregunta para qué está.' }, 'Responde por qué hay que protegerlas: es una razón.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la oración 3 cumple la función de…». Mira qué hace frente a lo anterior.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['(1) Muchos creen que leer en el celular no es leer. (2) Sin embargo, los mensajes y las noticias también son textos. (3) Claro, un libro pide más atención que un chat.'], ['presentar una idea que el autor comparte'], ['reconocer un límite de lo que el autor defiende'], ['dar un ejemplo de un libro'], ['concluir que los libros sobran']] }, [
        ['La pregunta: ¿qué función cumple la oración 3?', { luz: [0] }],
        ['A falla: el autor no comparte la idea del comienzo, la discute.', { luz: [1], nota: { 1: 'al revés' } }],
        ['C repite la palabra «libro», pero la oración no da un ejemplo.', { luz: [3], nota: { 3: 'misma palabra' } }],
        ['D dice algo que el texto nunca afirma.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Claro» concede: el autor acepta una parte del otro lado.', { luz: [2], nota: { 2: 'concede' } }],
      ], 'La función se ve en la palabra que abre el fragmento y en su relación con lo anterior.'),
      xpHaz('hoja', '«Que el mercado abra de noche: así comprarán los que trabajan. Mi vecina sale a las siete y no alcanza». ¿Qué función cumple la última oración?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Propone abrir de noche.'], ['Muestra un caso que apoya la propuesta.'], ['Presenta una objeción.'], ['Concluye que el mercado debe cerrar.']], pista: 'Esa confunde lo que propone el texto con lo que hace esta oración. Mira si da un caso.' }, 'La vecina es un caso que apoya abrir de noche.')],
    cierre: 'Pregunta para qué está cada parte: dato, problema, propuesta, objeción o ejemplo.',
  });

  xpAmplia('icf-lc-estructura-2', {
    conecta: 'icf-lc-literal-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Antes de las palabras difíciles: un **conector** es una palabra que une dos ideas, como una bisagra une la puerta y la pared.', { paras: [['Hizo sol', 'y', 'fuimos al río.'], ['Hizo sol,', 'pero', 'no fuimos al río.'], ['Hizo sol,', 'por eso', 'fuimos al río.']] }, [
          ['En la lección de palabras y referencias viste que «sin embargo» opone.', {}],
          ['Las tres oraciones empiezan igual: hizo sol.', { luz: [0, 3, 6] }],
          ['«Y» solo suma: pasó una cosa y otra.', { luz: [1], nota: { 0: 'suma' } }],
          ['«Pero» avisa que pasó algo inesperado.', { luz: [4], nota: { 1: 'opone' } }],
          ['«Por eso» dice que una cosa llevó a la otra.', { luz: [7], nota: { 2: 'consecuencia' } }],
          ['Cambia el conector y cambia la relación entre las ideas.', {}],
        ], 'El conector dice la relación entre dos ideas: suma, opone, causa o resultado.'),
        xpHaz('hoja', 'Pon al margen qué relación hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['opone', 'suma', 'resultado'], meta: [1, 0, 2], paras: [['Llegó temprano y saludó a todos.'], ['Llegó temprano, pero la puerta estaba cerrada.'], ['Llegó temprano, así que consiguió puesto.']], pista: 'Alguno no va ahí: tapa el conector y di qué pasa entre las dos ideas.' }, '«Y» suma, «pero» opone y «así que» trae el resultado.')],
    ],
    despues: [
      ['Más difícil: mismas palabras, otra relación',
        xpMira('hoja', 'Un paso más: la trampa favorita usa **las mismas palabras** del texto y les cambia la relación.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El pueblo creció porque llegó la carretera.'], ['La carretera llegó porque el pueblo creció.'], ['Llegó la carretera y, por eso, el pueblo creció.'], ['El pueblo creció, aunque llegó la carretera.']] }, [
          ['En el texto, la carretera es la causa.', { luz: [0], nota: { 0: 'causa: carretera' } }],
          ['La a usa las mismas palabras, pero voltea causa y efecto.', { luz: [1], tacha: [1], nota: { 1: 'al revés' } }],
          ['La b dice lo mismo con otro conector de la misma familia.', { luz: [2], nota: { 2: 'mismo sentido' } }],
          ['La c pone «aunque»: como si la carretera estorbara.', { luz: [3], tacha: [3], nota: { 3: 'otra relación' } }],
          ['Antes de elegir, di en voz baja qué causa qué.', {}],
        ], 'Revisa la flecha: qué causa qué y qué se opone a qué. Las palabras iguales engañan.'),
        xpHaz('hoja', 'Texto: «Bajaron las ventas, ya que subió el precio». **Tacha** las dos que cambian la relación.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Subió el precio porque bajaron las ventas.'], ['Subió el precio; por eso bajaron las ventas.'], ['Bajaron las ventas, aunque subió el precio.']], pista: 'Alguna de las tachadas dice lo mismo que el texto. Busca cuál pone el precio como causa.' }, 'Solo una deja el precio como causa de las ventas bajas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué conector completa el texto?» o «¿qué relación hay entre las dos oraciones?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La tienda bajó los precios. ___, vendió menos que el mes pasado.'], ['Por lo tanto'], ['Sin embargo'], ['Es decir'], ['Por ejemplo']] }, [
        ['Lee lo que se espera: bajar precios debería subir las ventas.', { luz: [0] }],
        ['Pero vendió menos: pasó lo contrario de lo esperado.', { luz: [0], nota: { 0: 'choque' } }],
        ['A trae un resultado: diría que bajar precios hizo vender menos.', { luz: [1], nota: { 1: 'resultado' } }],
        ['C aclara y D da un caso: ninguna opone.', { luz: [3, 4], nota: { 3: 'aclara', 4: 'un caso' } }],
        ['B opone: es la que marca el choque.', { luz: [2], nota: { 2: 'opone' } }],
      ], 'Primero di qué relación hay entre las ideas; después busca el conector que la nombra.'),
      xpHaz('hoja', '«Ese año llovió muy poco. ___, la cosecha de papa fue pequeña». Subraya el conector que completa el texto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En cambio'], ['Aun así'], ['Por eso'], ['O sea']], pista: 'Ese conector opone o aclara. Aquí la segunda idea resulta de la primera.' }, 'La cosecha pequeña resulta de la poca lluvia.')],
    cierre: 'Di qué relación hay entre las ideas y escoge el conector que la nombra, sin dejarte llevar por palabras iguales.',
  });

  xpAmplia('icf-lc-estructura-3', {
    conecta: 'icf-lc-estructura-2',
    desde: [
      ['Desde cero: qué es una voz',
        xpMira('hoja', 'Antes de las palabras difíciles: la **voz** es quien dice cada idea. No siempre es quien escribe.', { paras: [['Escribo esto desde la tienda de mi papá.'], ['Él dice: «Los clientes ya no fían».'], ['La radio informa que subió el arroz.']] }, [
          ['En la lección de conectores viste que las palabras pequeñas marcan relaciones.', {}],
          ['Ahora la pregunta es otra: ¿quién dice cada cosa?', {}],
          ['«Escribo» es la voz de quien escribe el texto.', { luz: [0], nota: { 0: 'quien escribe' } }],
          ['Las comillas traen la voz del papá, con sus palabras.', { luz: [1], nota: { 1: 'el papá' } }],
          ['«Informa que» trae la voz de la radio, contada por otro.', { luz: [2], nota: { 2: 'la radio' } }],
          ['Un texto puede tener varias voces: hay que separarlas.', {}],
        ], 'Voz: quien dice cada idea. Las comillas y verbos como «dice» o «informa» la marcan.'),
        xpHaz('hoja', 'Subraya la idea que es de **quien escribe**, no de otra voz.', { modo: 'toca', meta: [1], paras: [['El médico dice que caminar ayuda.', 'Yo creo que bailar también ayuda.', 'Mi tía asegura que el café da energía.']], pista: 'Esa idea tiene otro dueño: mira el verbo «dice» o «asegura».' }, '«Yo creo» marca la voz de quien escribe.')],
    ],
    despues: [
      ['Más difícil: para qué se cita a alguien',
        xpMira('hoja', 'Un paso más: el autor cita a alguien **para algo**: apoyarse, discutirle o mostrar otra mirada.', { paras: [['«Las bibliotecas sobran», dijo un concejal.', 'Yo pienso lo contrario.'], ['«Aquí hice mis tareas», cuenta una exalumna.', 'Por eso hay que cuidarla.']] }, [
          ['Aquí cita al concejal para discutirle.', { luz: [0, 1], nota: { 0: 'para discutirle' } }],
          ['Cuidado: la idea de que sobran no es del autor.', { luz: [0], sello: { 0: 'del concejal' } }],
          ['Aquí cita a la exalumna para apoyarse.', { luz: [2, 3], nota: { 1: 'para apoyarse' } }],
          ['La cita da un caso que sostiene lo que el autor pide.', { luz: [3] }],
          ['Pregunta siempre: ¿el autor está de acuerdo con quien cita?', {}],
        ], 'Citar no es estar de acuerdo: mira si el autor se apoya en la cita o la discute.'),
        xpHaz('hoja', '«Un vecino dijo: “El parque es peligroso”. Pero desde que hay luces, juegan ahí cien niños». ¿Para qué se cita al vecino?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Para apoyar que el parque es peligroso.'], ['Para presentar una idea que el autor discute.'], ['Para contar quién cuida el parque.']], pista: 'Mira qué viene después de «pero».' }, 'El «pero» muestra que el autor no está de acuerdo con el vecino.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Según el autor…» en un texto con varias voces. La trampa es darle al autor la idea de otro.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Para algunos padres, el celular en el colegio distrae. La rectora, en cambio, dice que bien usado ayuda a investigar. Yo creo que lo importante es enseñar a usarlo.'], ['el celular distrae'], ['el celular ayuda a investigar'], ['hay que enseñar a usar el celular'], ['hay que prohibir el celular']] }, [
        ['La pregunta: según el autor, ¿qué es lo importante?', { luz: [0] }],
        ['A es la idea de algunos padres, no del autor.', { luz: [1], nota: { 1: 'de los padres' } }],
        ['B es de la rectora: «dice que» se la da a ella.', { luz: [2], nota: { 2: 'de la rectora' } }],
        ['D no la dice nadie en el texto.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Yo creo» marca la voz del autor: es la C.', { luz: [3], nota: { 3: 'del autor' } }],
      ], 'Antes de responder «según el autor», busca la marca de su voz: yo creo, pienso, considero.'),
      xpHaz('hoja', '«El entrenador asegura que el equipo está listo. Los hinchas dudan. Yo pienso que falta un buen arquero». Según el autor, ¿qué pasa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El equipo está listo.'], ['Nadie confía en el equipo.'], ['Al equipo le falta un buen arquero.'], ['El equipo va a perder la final.']], pista: 'Esa idea es de otra voz o no la dice nadie. Busca la marca «yo pienso».' }, '«Yo pienso» es la voz del autor: falta un arquero.')],
    cierre: 'Separa las voces, pregunta para qué se cita a cada una y dale al autor solo lo que él dice.',
  });
}
;
//#archivo js/explora-icf-lc-3.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-argumento-1', [
  ['Tema y tesis',
    xpMira('hoja', 'Empecemos por la idea: el **tema** es de qué se habla; la **tesis**, lo que se quiere que aceptes.', { letras: ['A', 'B', 'C', 'D'], paras: [['Los perros en los parques'], ['Hay doce perros en el parque.'], ['Los perros deberían ir con correa.'], ['¿Van con correa?']] }, [
      ['Esto es un tema: no afirma nada.', { luz: [0], nota: { 0: 'tema' } }],
      ['Esto es un dato: se cuenta.', { luz: [1], nota: { 1: 'dato' } }],
      ['Esto se puede discutir: es la tesis.', { luz: [2], nota: { 2: 'tesis' } }],
      ['Y esto pregunta, no defiende.', { luz: [3], nota: { 3: 'pregunta' } }],
      ['La prueba: ¿alguien podría decir que no está de acuerdo?', { luz: [2] }],
    ], 'Tesis: una afirmación que se defiende y se puede discutir.'),
    xpHaz('hoja', 'Subraya la **tesis**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Las tareas de vacaciones'], ['Duran tres semanas.'], ['¿Quién las revisa?'], ['Las tareas de vacaciones no enseñan.']], pista: 'Esa no se puede discutir: es un tema, un dato o una pregunta.' }, 'Con esa alguien podría no estar de acuerdo.')],
  ['Razones y adornos',
    xpMira('hoja', 'Segunda idea: una **razón** responde «¿por qué?».', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Hay que cerrar esa calle los domingos.'], ['Los niños no tienen dónde jugar.'], ['Es la calle novena.'], ['En otro barrio bajaron los accidentes.']] }, [
      ['La tesis: cerrar la calle.', { luz: [0] }],
      ['¿Por qué? No hay dónde jugar.', { luz: [1], nota: { 1: 'razón' } }],
      ['El número de la calle no responde por qué.', { luz: [2], tacha: [2], nota: { 2: 'adorno' } }],
      ['¿Por qué? Porque funcionó en otra parte.', { luz: [3], nota: { 3: 'razón con prueba' } }],
      ['Une la razón y la tesis con «porque»: si suena, sirve.', {}],
    ], 'Prueba: tesis + porque + razón. Si no une, no es una razón.'),
    xpHaz('hoja', 'Tesis: «El colegio debe abrir la biblioteca el sábado». **Tacha** las dos que no son razones.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Tiene puertas azules.'], ['Muchos no tienen dónde estudiar.'], ['El sábado va después del viernes.'], ['En semana está llena.']], pista: 'Alguna de las tachadas sí responde por qué.' }, 'Las puertas y el calendario no responden por qué.')],
  ['El otro lado',
    xpMira('hoja', 'Tercera idea: un buen argumento trae **lo que dirían otros** y lo contesta.', { paras: [['Propongo huertas en los techos.'], ['Se dirá que pesan mucho.'], ['Es cierto en techos de zinc.'], ['Pero en placas de cemento resisten.']] }, [
      ['Primero, lo que se propone: la tesis.', { luz: [0], nota: { 0: 'se propone algo' } }],
      ['«Se dirá» trae la objeción.', { luz: [1], nota: { 1: 'contraargumento' } }],
      ['«Es cierto» le reconoce una parte.', { luz: [2], nota: { 2: 'concesión' } }],
      ['Y «pero» responde a la objeción.', { luz: [3], nota: { 3: 'respuesta' } }],
      ['Nombrar una objeción no es estar de acuerdo con ella.', { luz: [1] }],
    ], '«Se dirá» objeta, «es cierto» concede y «pero» responde.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['respuesta', 'tesis', 'contraargumento'], meta: [1, 2, 0], paras: [['Conviene reducir el uniforme.'], ['Algunos dirán que así habrá burlas por la ropa.'], ['Sin embargo, donde se hizo no aumentaron.']], pista: 'Alguna no va ahí: busca «conviene», «dirán» y «sin embargo».' }, 'Se propone, se objeta y se responde.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El puente está viejo. Hay que cerrarlo: tiene grietas, aunque sea bonito». Subraya la **tesis**.', { modo: 'toca', meta: [1], paras: [['El puente está viejo.', 'Hay que cerrarlo:', 'tiene grietas,', 'aunque sea bonito.']], pista: 'Esa es un dato, una razón o una concesión.' }, '«Hay que» pide algo que otros pueden discutir.')],
], 'Tema no es tesis; la razón responde por qué; y la objeción se contesta.');

xpLec('icf-lc-argumento-2', [
  ['Más firme o más débil',
    xpMira('hoja', 'Empecemos por la idea: un dato nuevo **fortalece** o **debilita** si cambia lo que crees.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Leer de noche ayuda a dormir.'], ['Quienes leyeron se durmieron antes.'], ['Quienes leyeron también apagaron el celular.'], ['Los libros eran de pasta dura.']] }, [
      ['Arriba está la tesis que se defiende.', { luz: [0] }],
      ['Se durmieron antes: la hace más creíble.', { luz: [1], nota: { 1: 'fortalece' } }],
      ['Apagaron el celular: quizá fue eso.', { luz: [2], nota: { 2: 'debilita' } }],
      ['La pasta no cambia nada.', { luz: [3], nota: { 3: 'no pesa' } }],
      ['Pregunta: con este dato, ¿creo más, menos o igual?', {}],
    ], 'Otra causa posible es una de las maneras más fuertes de debilitar.'),
    xpHaz('hoja', 'Tesis: «El nuevo semáforo redujo los choques». Subraya el dato que la **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hubo la mitad de choques.'], ['Ese mes cerraron la avenida por obras.'], ['El semáforo tiene tres luces.']], pista: 'Ese la apoya o no pesa. Busca otra causa posible.' }, 'Con la avenida cerrada habría menos choques de todos modos.')],
  ['De pocos a todos',
    xpMira('hoja', 'Segunda idea: de **pocos casos** no se concluye sobre **todos**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Tres vecinos míos madrugan y son alegres.'], ['Esos tres madrugan y son alegres.'], ['Todo el que madruga es alegre.'], ['Madrugar da alegría.']] }, [
      ['Esto es lo que se vio.', { luz: [0] }],
      ['Esta dice justo lo visto.', { luz: [1], nota: { 1: 'alcance justo' } }],
      ['Esta salta a todos.', { luz: [2], nota: { 2: 'generaliza' } }],
      ['Esta además inventa una causa.', { luz: [3], nota: { 3: 'inventa causa' } }],
      ['Cuidado con todos, siempre, nunca y porque.', {}],
    ], 'La conclusión no puede ser más grande que la prueba.'),
    xpHaz('hoja', 'En dos colegios visitados la huerta bajó la basura. **Tacha** las dos que dicen de más.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['La huerta baja la basura en todos los colegios.'], ['En esos dos, bajó la basura.'], ['Sin huerta, la basura siempre sube.']], pista: 'Alguna de las tachadas dice justo lo que se vio.' }, '«Todos» y «siempre» van más allá de dos colegios.')],
  ['Dato, ejemplo o imagen',
    xpMira('hoja', 'Tercera idea: no todo lo que **convence** prueba.', { paras: [['De 50 casas, 30 ahorraron agua.'], ['Mi tía ahorró agua.'], ['El agua es como la paciencia: se acaba.'], ['Un experto lo recomienda.']] }, [
      ['Un conteo prueba bastante.', { luz: [0], nota: { 0: 'dato' } }],
      ['Un caso muestra, pero es uno solo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Una comparación hace ver, no prueba.', { luz: [2], nota: { 2: 'imagen' } }],
      ['Una autoridad pesa si sabe de eso.', { luz: [3], nota: { 3: 'autoridad' } }],
      ['Un texto los mezcla; tú debes separarlos.', {}],
    ], 'Dato, ejemplo, imagen y autoridad no pesan lo mismo.'),
    xpHaz('hoja', 'Pon al margen con qué convence cada una.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['imagen', 'dato', 'ejemplo'], meta: [1, 2, 0], paras: [['Ocho de cada diez lo usan.'], ['En mi cuadra, don Luis lo usa.'], ['Es un paraguas para el alma.']], pista: 'Alguna no va ahí: ¿cuenta, muestra un caso o compara?' }, 'Contar, mostrar un caso y comparar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Tesis: «Los grupos pequeños aprenden más». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los salones son verdes.'], ['Un grupo grande sacó la mejor nota.'], ['Con los mismos profesores, los grupos pequeños subieron más.']], pista: 'Ese no pesa o va en contra.' }, 'Con todo lo demás igual, subieron más.')],
], 'Pesa cada dato, cuida el alcance y separa lo que prueba de lo que adorna.');
;
//#archivo js/explora-icf-lc-3-pasos.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): argumento, tesis,
// premisa y peso de una razón definidos desde cero; luego la tesis que llega al final, lo que fortalece sin parecerlo y las trampas
// del examen (tema frente a tesis, lo que habla del tema pero no pesa). Textos breves propios.
{
  xpAmplia('icf-lc-argumento-1', {
    conecta: 'icf-lc-inferir-3',
    desde: [
      ['Desde cero: qué es argumentar',
        xpMira('hoja', 'Antes de las palabras difíciles: **argumentar** es dar razones para que otro acepte una idea. Lo haces cuando pides permiso para salir.', { paras: [['Ma, déjame ir al paseo.'], ['Ya hice las tareas.'], ['Va la profesora y volvemos a las cinco.']] }, [
          ['En la lección de hecho y opinión viste que una opinión se puede discutir.', {}],
          ['Argumentar es defenderla para convencer a alguien.', {}],
          ['Lo que se quiere lograr es la tesis: ir al paseo.', { luz: [0], nota: { 0: 'tesis' } }],
          ['Lo que se da para lograrlo son las razones.', { luz: [1, 2], nota: { 1: 'razón', 2: 'razón' } }],
          ['Tesis más razones forman un argumento.', { luz: [0, 1, 2] }],
          ['Si nadie pudiera estar en desacuerdo, no haría falta argumentar.', {}],
        ], 'Argumento: una tesis (lo que se quiere que aceptes) y las razones que la apoyan.'),
        xpHaz('hoja', 'Subraya la **tesis**: lo que se quiere que aceptes.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El parque necesita canecas.'], ['La gente bota la basura en el pasto.'], ['Los perros riegan las bolsas.']], pista: 'Esa es una razón: responde por qué. Busca lo que se pide.' }, 'Las otras dos responden por qué hacen falta las canecas.')],
    ],
    despues: [
      ['Más difícil: la tesis que llega al final',
        xpMira('hoja', 'Un paso más: las razones también se llaman **premisas**. Y la tesis no siempre va al comienzo: a veces llega de última.', { paras: [['Los buses pasan llenos a las seis.'], ['Muchos estudiantes llegan tarde a primera hora.'], ['A las seis y media pasa un bus vacío.'], ['Por eso, el colegio debería entrar media hora después.']] }, [
          ['Premisa: una afirmación que sirve de base a otra.', {}],
          ['Estas tres son premisas: dan datos.', { luz: [0, 1, 2], nota: { 0: 'premisa', 1: 'premisa', 2: 'premisa' } }],
          ['«Por eso» anuncia lo que se concluye de ellas.', { luz: [3] }],
          ['Esa es la tesis, aunque llegue de última.', { luz: [3], nota: { 3: 'tesis' } }],
          ['Busca lo que se pide; no te fíes del lugar.', {}],
        ], 'Premisa: la base. Tesis: lo que se concluye y se pide, esté donde esté.'),
        xpHaz('hoja', 'Subraya la **tesis** de este texto.', { modo: 'toca', meta: [2], paras: [['En la vereda no hay señal.', 'Los niños no pueden hacer tareas en línea.', 'La alcaldía debería poner una antena.', 'Ya lo hizo el pueblo vecino.']], pista: 'Esa es una premisa: da un dato. Busca la que pide algo que se puede discutir.' }, '«Debería» pide algo: esa es la tesis, aunque no esté al final.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es la tesis del texto?». La trampa más común es una opción que dice **el tema**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Las ciclorrutas se llenan de motos. Los ciclistas tienen que bajarse a la calle. La ciudad debe multar a las motos que las usen.'], ['las ciclorrutas de la ciudad'], ['las motos ocupan las ciclorrutas'], ['la ciudad debe multar a las motos que usan las ciclorrutas'], ['las motos deben desaparecer']] }, [
        ['La pregunta: ¿cuál es la tesis del texto?', { luz: [0] }],
        ['A es el tema: de qué se habla, sin afirmar nada.', { luz: [1], nota: { 1: 'tema' } }],
        ['B es una premisa: un dato que sostiene la tesis.', { luz: [2], nota: { 2: 'premisa' } }],
        ['D exagera: el texto no pide eso.', { luz: [4], nota: { 4: 'exagera' } }],
        ['C es lo que se pide y se puede discutir: la tesis.', { luz: [3], nota: { 3: 'tesis' } }],
      ], 'Tesis: lo que el autor defiende. No es el tema ni un dato de apoyo.'),
      xpHaz('hoja', '«En el pueblo no hay dónde reciclar. Las bolsas terminan en la quebrada. El municipio debe poner puntos de reciclaje». ¿Cuál es la tesis?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El reciclaje en el pueblo.'], ['Las bolsas terminan en la quebrada.'], ['El municipio debe poner puntos de reciclaje.'], ['Nadie en el pueblo recicla.']], pista: 'Esa es el tema, un dato o una exageración. Busca lo que se pide.' }, 'Lo que se pide al municipio es la tesis.')],
    cierre: 'La tesis es lo que se defiende; las premisas la sostienen; el tema solo dice de qué se habla.',
  });

  xpAmplia('icf-lc-argumento-2', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: un argumento se puede pesar',
        xpMira('hoja', 'Antes de las palabras difíciles: un argumento es como una mesa. Las razones son las patas, y unas sostienen más que otras.', { letras: ['tesis', 'a', 'b'], paras: [['Esta tienda es la más barata del barrio.'], ['Comparé diez productos y aquí costaban menos.'], ['Me lo dijo el dueño.']] }, [
          ['En la lección de tesis y razones viste que la razón responde «por qué».', {}],
          ['Arriba está la tesis que se defiende.', { luz: [0] }],
          ['Comparar diez productos es una pata firme.', { luz: [1], nota: { 1: 'firme' } }],
          ['Que lo diga el dueño es una pata débil: a él le conviene.', { luz: [2], nota: { 2: 'débil' } }],
          ['Fortalecer es poner una pata más firme; debilitar, aflojar una.', {}],
        ], 'Una razón pesa más si se puede comprobar y si quien la da no gana nada.'),
        xpHaz('hoja', 'Tesis: «La nueva cancha sintética atrae más gente». Subraya la razón más **firme**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El entrenador dice que se ve bonita.'], ['Antes iban 40 personas al mes; ahora van 120.'], ['La cancha es verde.']], pista: 'Esa no se puede comprobar o no responde por qué. Busca algo que se cuente.' }, 'Contar a la gente antes y después es una pata firme.')],
    ],
    despues: [
      ['Más difícil: descartar la otra causa',
        xpMira('hoja', 'Un paso más: también **fortalece** descartar otra causa. Si quitas la duda, la tesis queda más firme.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Las clases de música subieron las notas de matemáticas.'], ['Los de música también tenían más horas de tutoría.'], ['Los dos grupos tenían las mismas tutorías.'], ['La profesora de música es nueva.']] }, [
          ['Arriba está la tesis.', { luz: [0] }],
          ['La a trae otra causa posible: debilita.', { luz: [1], nota: { 1: 'debilita' } }],
          ['La b quita esa duda: los grupos eran iguales en tutorías.', { luz: [2], nota: { 2: 'fortalece' } }],
          ['Sin otra diferencia, la música queda como explicación.', { luz: [0, 2] }],
          ['La c no cambia nada: no pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ], 'Debilita lo que trae otra causa; fortalece lo que la descarta.'),
        xpHaz('hoja', 'Tesis: «El nuevo horario de la ruta bajó las llegadas tarde». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ese mes abrieron un puente que acorta el camino.'], ['En ese tiempo no cambió nada más en el colegio ni en las vías.'], ['La ruta es amarilla.']], pista: 'Ese dato trae otra causa o no pesa. Busca el que descarta otras explicaciones.' }, 'Si nada más cambió, el horario queda como explicación.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál afirmación **debilita** el argumento?». La trampa es la opción que habla del tema pero no pesa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que el barrio tiene cámaras, bajaron los robos. Las cámaras evitan el delito.'], ['Las cámaras son costosas.'], ['Ese mismo año llegó una patrulla fija al barrio.'], ['Los vecinos están contentos con las cámaras.'], ['Las cámaras nunca fallan.']] }, [
        ['La pregunta: ¿qué debilita la idea de que las cámaras evitan robos?', { luz: [0] }],
        ['A habla de las cámaras, pero el precio no cambia la causa.', { luz: [1], nota: { 1: 'no pesa' } }],
        ['C habla de gusto, no de robos: tampoco pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ['D más bien apoya, y además es un absoluto.', { luz: [4], nota: { 4: 'apoya' } }],
        ['B trae otra causa posible: la patrulla. Esa debilita.', { luz: [2], nota: { 2: 'debilita' } }],
      ], 'Para debilitar una causa, busca otra explicación del mismo resultado.'),
      xpHaz('hoja', '«Los que desayunan bien sacan mejores notas. Desayunar mejora el estudio». ¿Qué debilita el argumento?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El desayuno tiene frutas.'], ['Los que desayunan bien también duermen más horas.'], ['Muchos colegios dan desayuno.'], ['Todos los que desayunan ganan el año.']], pista: 'Esa opción habla del desayuno, pero no cambia la causa. Busca otra explicación de las notas.' }, 'Dormir más es otra causa posible de las buenas notas.')],
    cierre: 'Pesa cada razón: lo comprobable sostiene, otra causa debilita y descartarla fortalece.',
  });
}
;
//#archivo js/explora-icf-lc-4.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literario-1', [
  ['¿Quién cuenta?',
    xpMira('hoja', 'Empecemos por la idea: el **narrador** es la voz que cuenta, no quien firma el libro.', { letras: ['A', 'B', 'C'], paras: [['Yo vi caer el árbol y corrí.'], ['Él vio caer el árbol y corrió.'], ['Ella temía, aunque nadie lo supo nunca.']] }, [
      ['«Yo vi»: quien cuenta está dentro de la historia.', { luz: [0], nota: { 0: 'primera persona' } }],
      ['«Él vio»: lo cuenta alguien desde afuera.', { luz: [1], nota: { 1: 'tercera persona' } }],
      ['Si sabe lo que nadie supo, lo sabe todo.', { luz: [2], nota: { 2: 'sabe todo' } }],
      ['Un narrador niño puede tener un autor de ochenta años.', {}],
      ['Por eso no digas «el autor» cuando habla el narrador.', {}],
    ], 'Yo: dentro. Él o ella: desde afuera. El autor inventa esa voz.'),
    xpHaz('hoja', 'Subraya la que cuenta alguien **de adentro** de la historia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Marta abrió la carta y lloró.'], ['El viejo pensaba en el mar.'], ['Mi hermana abrió la carta y no quiso leérmela.']], pista: 'Busca «mi», «me» o «yo».' }, '«Mi hermana» y «leérmela»: quien cuenta es un personaje.')],
  ['Por lo que hacen',
    xpMira('hoja', 'Segunda idea: un personaje se conoce por **sus actos**, más que por lo que le dicen.', { paras: [['Todos decían que Elías era tacaño.'], ['Cada mes dejaba pan en la puerta de la viuda.'], ['Golpeaba y se iba antes de que abriera.']] }, [
      ['Esto es lo que otros dicen de él.', { luz: [0], nota: { 0: 'lo que dicen' } }],
      ['Esto es lo que hace de verdad.', { luz: [1], nota: { 1: 'lo que hace' } }],
      ['Y lo hace sin que lo vean: no busca aplausos.', { luz: [2], nota: { 2: 'sin ser visto' } }],
      ['Conclusión: es generoso, aunque digan otra cosa.', { luz: [1, 2] }],
      ['El texto nunca usó esa palabra: la dedujiste.', {}],
    ], 'Mira lo que hace y di qué muestra: eso se deduce.'),
    xpHaz('hoja', '«Revisó tres veces la cerradura, se acostó y volvió a levantarse». Subraya lo que muestra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tiene mucho sueño.'], ['Está intranquilo.'], ['Es cerrajero.']], pista: '¿Por qué alguien revisa tantas veces lo mismo?' }, 'Revisar y levantarse otra vez muestran inquietud.')],
  ['Lo que cambia',
    xpMira('hoja', 'Tercera idea: un cuento vive de **un cambio**.', { paras: [['Iris le temía al perro de la esquina.'], ['Una noche de lluvia lo oyó llorar.'], ['Salió con una toalla.'], ['Hoy duerme a los pies de su cama.']] }, [
      ['Al comienzo hay una situación: le teme.', { luz: [0], nota: { 0: 'comienzo' } }],
      ['Algo la rompe: lo oye llorar.', { luz: [1], nota: { 1: 'conflicto' } }],
      ['El personaje decide y actúa.', { luz: [2], nota: { 2: 'decisión' } }],
      ['Al final, algo ya no es igual.', { luz: [3], nota: { 3: 'final' } }],
      ['Compara el principio con el final y tendrás el tema.', { luz: [0, 3] }],
    ], 'Comienzo, conflicto, decisión y final: el tema está en el cambio.'),
    xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['final', 'comienzo', 'conflicto'], meta: [1, 2, 0], paras: [['Joel nunca cantaba en público.'], ['Un día enfermó el solista y nadie más sabía la letra.'], ['Ahora le piden otra.']], pista: 'Alguna no va ahí: busca «nunca», «un día» y «ahora».' }, '«Nunca» abre, «un día» rompe y «ahora» cierra.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Mi abuelo no sabía leer. Cada noche abría el periódico, pasaba las hojas despacio y me decía: “Hoy no hay nada”». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Al abuelo le aburrían las noticias.'], ['Al abuelo le daba pena no saber leer.'], ['El periódico venía en blanco.']], pista: 'Junta que no sabía leer con lo que hacía cada noche.' }, 'Finge leer ante su nieto: le daba pena no saber.')],
], 'Di quién cuenta, mira lo que hacen y compara el comienzo con el final.');

xpLec('icf-lc-literario-2', [
  ['Como y es',
    xpMira('hoja', 'Empecemos por la idea: una **imagen** dice una cosa con otra.', { paras: [['Sus manos eran ásperas.'], ['Sus manos eran como corteza.'], ['Sus manos, dos raíces viejas.']] }, [
      ['Esto es literal: describe tal cual.', { luz: [0], nota: { 0: 'literal' } }],
      ['Con «como» se comparan dos cosas.', { luz: [1], nota: { 1: 'símil' } }],
      ['Sin «como», una cosa pasa a ser la otra.', { luz: [2], nota: { 2: 'metáfora' } }],
      ['Las tres hablan de manos gastadas por el trabajo.', { luz: [0, 1, 2] }],
      ['Pregunta siempre en qué se parecen las dos cosas.', {}],
    ], 'Símil: con «como». Metáfora: una cosa es la otra.'),
    xpHaz('hoja', 'Subraya la **metáfora**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La noche es un pozo.'], ['La noche es como un pozo.'], ['La noche es oscura.']], pista: 'Una compara con «como» y otra es literal.' }, 'Dice que la noche **es** un pozo, sin «como».')],
  ['Dar vida y exagerar',
    xpMira('hoja', 'Segunda idea: se puede **dar vida** a las cosas o **exagerar** para que se sienta.', { paras: [['La puerta se quejó al abrir.'], ['Esperé mil años en esa fila.'], ['Qué puntual: llegaste dos horas tarde.']] }, [
      ['Una puerta no se queja: le dieron rasgos de persona.', { luz: [0], nota: { 0: 'personificación' } }],
      ['Nadie espera mil años: es una exageración.', { luz: [1], nota: { 1: 'hipérbole' } }],
      ['Y aquí se dice lo contrario de lo que se piensa.', { luz: [2], nota: { 2: 'ironía' } }],
      ['Ninguna quiere engañar: quieren que sientas algo.', {}],
      ['Traduce: ¿qué pasó de verdad?', {}],
    ], 'Dar vida, exagerar o decir lo contrario: traduce a lo que pasó.'),
    xpHaz('hoja', 'Pon al margen la figura de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ironía', 'personificación', 'hipérbole'], meta: [1, 2, 0], paras: [['El viento leía los periódicos de la plaza.'], ['Tengo un millón de tareas.'], ['¡Qué silencio!, dijo en medio del ruido.']], pista: 'Alguna no va ahí: ¿da vida, exagera o dice lo contrario?' }, 'El viento lee, un millón exagera y el silencio es ironía.')],
  ['Objetos que cargan algo',
    xpMira('hoja', 'Tercera idea: un **símbolo** es un objeto que carga con algo más.', { paras: [['En la mesa siempre había un plato de más.'], ['Nadie lo usaba, nadie lo quitaba.'], ['El día que llegó la carta, mamá lo guardó.']] }, [
      ['Un plato de más no es solo loza.', { luz: [0], nota: { 0: 'objeto' } }],
      ['Que nadie lo quite muestra que alguien falta.', { luz: [1], nota: { 1: 'espera' } }],
      ['Guardarlo es dejar de esperar.', { luz: [2], nota: { 2: 'cambio' } }],
      ['El plato es la espera de esa familia.', { luz: [0, 2] }],
      ['Un símbolo se nota porque vuelve y porque algo le pasa.', {}],
    ], 'Símbolo: un objeto que vuelve y cambia con los personajes.'),
    xpHaz('hoja', 'Al comienzo la ventana está clausurada; al final ella la abre y entra el sol. Subraya lo que representa abrirla.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que hace calor.'], ['Que la ventana es nueva.'], ['Que vuelve a vivir hacia afuera.']], pista: '¿Qué cambió en ella, además de la ventana?' }, 'Pasa de encerrada a abierta: la ventana es ella.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El reloj de la sala se murió el mismo día que el abuelo, y nadie quiso darle cuerda». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El reloj era de mala calidad.'], ['La familia detuvo su vida por la pérdida.'], ['Nadie sabía darle cuerda.']], pista: 'Mira qué personifica y qué significa no querer darle cuerda.' }, 'El reloj detenido representa a la familia en duelo.')],
], 'Reconoce la figura, tradúcela y pregunta qué carga el objeto.');

xpLec('icf-lc-literario-3', [
  ['La voz del poema',
    xpMira('hoja', 'Empecemos por la idea: en un poema habla **una voz**, que no es el poeta.', { paras: [['Soy la silla del patio,'], ['guardo el peso de los que se fueron.'], ['Nadie me pregunta por mis piernas.']] }, [
      ['¿Quién habla? Una silla, no una persona.', { luz: [0], nota: { 0: 'la voz' } }],
      ['Nos cuenta lo que siente: guarda ausencias.', { luz: [1], nota: { 1: 'lo que siente' } }],
      ['Y se queja con un poco de humor.', { luz: [2], nota: { 2: 'el tono' } }],
      ['El poeta la inventó para decir algo suyo.', {}],
      ['Pregunta primero quién habla y a quién.', {}],
    ], 'La voz poética habla; el poeta la inventa.'),
    xpHaz('hoja', '«Río, llévame la pena / que no la quiero contar». Subraya a quién le habla la voz.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Al río'], ['A la pena'], ['A los lectores']], pista: '¿A quién nombra antes de pedir algo?' }, 'Nombra al río y le pide que se lleve la pena.')],
  ['Repetir y sonar',
    xpMira('hoja', 'Segunda idea: en un poema se **repite** para que algo pese.', { paras: [['Vuelvo a la casa,'], ['vuelvo a la puerta,'], ['vuelvo a tu nombre.'], ['Y no estás.']] }, [
      ['«Vuelvo» empieza tres versos: es una anáfora.', { luz: [0, 1, 2], nota: { 0: 'anáfora' } }],
      ['Cada vuelta lo acerca más a alguien.', { luz: [2] }],
      ['El cuarto verso rompe la repetición.', { luz: [3], nota: { 3: 'se rompe' } }],
      ['Ahí está el golpe: la persona no está.', { luz: [3] }],
      ['Donde se rompe el ritmo suele estar lo importante.', {}],
    ], 'La repetición pesa; donde se rompe, está el golpe.'),
    xpHaz('hoja', 'Subraya el verso que **rompe** la repetición.', { modo: 'toca', letras: ['1', '2', '3', '4'], meta: [3], paras: [['Nadie apagó la luz,'], ['nadie cerró la puerta,'], ['nadie lloró en la sala.'], ['Solo el perro lo supo.']], pista: 'Tres versos empiezan igual.' }, '«Solo el perro» rompe la serie de «nadie».')],
  ['Tema y tono',
    xpMira('hoja', 'Tercera idea: el **tema** es de qué habla en el fondo; el **tono**, con qué sentimiento.', { paras: [['Cosía mi abuela botones,'], ['cosía la tarde al mantel,'], ['y una noche, sin hilo,'], ['se nos descosió.']] }, [
      ['En la superficie, una abuela que cose.', { luz: [0], nota: { 0: 'superficie' } }],
      ['Coser la tarde: unía a la familia.', { luz: [1] }],
      ['Sin hilo y descosida: murió.', { luz: [2, 3], nota: { 3: 'lo que pasó' } }],
      ['Tema: la pérdida de quien une a una familia.', { luz: [1, 3] }],
      ['Tono: tierno y triste, sin gritar.', {}],
    ], 'Superficie, fondo y sentimiento: tema y tono.'),
    xpHaz('hoja', '«Mi escuela tiene goteras, / tiene un balde por pupitre, / y aun así me sé de memoria / el color de su campana». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Furioso'], ['Cariñoso, a pesar de todo'], ['Indiferente']], pista: 'Mira qué viene después de «aun así».' }, '«Aun así» cambia la queja por cariño.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El mar no tiene memoria, / por eso canta. / Yo, que sí tengo, / lo escucho». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El mar olvida a los pescadores.'], ['La voz sabe cantar mejor.'], ['Recordar le impide a la voz estar alegre.']], pista: 'Compara por qué canta uno y por qué el otro solo escucha.' }, 'Quien recuerda no canta: escucha. La memoria pesa.')],
], 'Quién habla, qué se repite, de qué trata y con qué sentimiento.');
;
//#archivo js/explora-icf-lc-4-pasos.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): texto literario,
// narrador, personaje, sentido figurado, verso, estrofa y voz poética definidos desde cero; luego el narrador que sabe poco, la
// figura que cambia con el contexto, el tono que choca con las palabras y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-literario-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: qué es un texto literario',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto literario** inventa un mundo con palabras: un cuento, una novela, un poema.', { paras: [['Una noticia: «El martes llovió en Pasto».'], ['Un cuento: «Esa tarde la lluvia llegó a Pasto buscando a alguien».']] }, [
          ['En la lección de voces viste que no siempre habla quien escribe.', {}],
          ['La noticia informa un hecho real.', { luz: [0], nota: { 0: 'informa' } }],
          ['El cuento inventa: la lluvia busca a alguien.', { luz: [1], nota: { 1: 'inventa' } }],
          ['En un cuento, la voz que cuenta se llama narrador.', { luz: [1] }],
          ['Los seres a quienes les pasa la historia son los personajes.', {}],
          ['Y lo que les pasa, en orden, es la trama.', {}],
        ], 'Literatura: un mundo inventado. Narrador: quien cuenta. Personajes: a quienes les pasa.'),
        xpHaz('hoja', 'Pon al margen qué es cada parte del cuento.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['personaje', 'narrador', 'trama'], meta: [1, 0, 2], paras: [['«Yo lo vi todo desde la ventana».'], ['Don Tulio, el zapatero del barrio.'], ['Perdió su martillo, lo buscó y lo encontró.']], pista: 'Alguno no va ahí: ¿quién cuenta, a quién le pasa y qué pasa?' }, 'El «yo» cuenta, don Tulio vive la historia y lo que pasa es la trama.')],
    ],
    despues: [
      ['Más difícil: el narrador que sabe poco',
        xpMira('hoja', 'Un paso más: un narrador puede **equivocarse** o saber poco. Lo que él cree no siempre es lo que pasó.', { paras: [['Yo tenía seis años y estaba seguro:'], ['papá se iba cada lunes porque le gustaba el bus.'], ['Volvía cansado, con olor a cemento y las manos rotas.']] }, [
          ['Narra un niño de seis años.', { luz: [0], nota: { 0: 'narrador niño' } }],
          ['Él cree que el papá viaja por gusto.', { luz: [1], nota: { 1: 'lo que cree' } }],
          ['Pero las pistas dicen otra cosa: cemento y manos rotas.', { luz: [2], nota: { 2: 'las pistas' } }],
          ['El lector entiende más que el narrador: el papá trabaja duro.', { luz: [1, 2] }],
          ['No confundas lo que cree el narrador con lo que muestra el texto.', {}],
        ], 'Si el narrador sabe poco, las pistas dicen más que sus palabras.'),
        xpHaz('hoja', '«Mi hermana dice que ya no le gusta bailar. Cada noche, con la puerta cerrada, se oye música y el piso cruje». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Odia la música.'], ['Sigue bailando a escondidas.'], ['El piso está dañado.']], pista: 'Junta lo que dice la hermana con lo que se oye cada noche.' }, 'Lo que hace contradice lo que dice: sigue bailando.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Del personaje se puede afirmar que…». La buena sale de **lo que hace**, no de lo que dicen de él.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Todos llamaban a Rubiela «la brava». Pero cuando el perro del vecino se enfermó, ella pasó la noche cuidándolo y nunca lo contó.'], ['Es brava, como dicen todos.'], ['Es cariñosa, aunque no lo muestre.'], ['Es veterinaria.'], ['Odia a los vecinos.']] }, [
        ['La pregunta: ¿qué se puede afirmar de Rubiela?', { luz: [0] }],
        ['A repite lo que dicen otros, no lo que ella hace.', { luz: [1], nota: { 1: 'lo que dicen' } }],
        ['C inventa un oficio que el texto no menciona.', { luz: [3], nota: { 3: 'no está' } }],
        ['D contradice lo que hizo por el perro del vecino.', { luz: [4], nota: { 4: 'al revés' } }],
        ['B sale de sus actos: cuida y no lo cuenta.', { luz: [2], nota: { 2: 'se deduce' } }],
      ], 'El personaje se conoce por sus actos; las opiniones de otros pueden ser la trampa.'),
      xpHaz('hoja', '«Mi abuela guardaba las cartas del abuelo en una caja. Nunca la abría, pero la limpiaba cada día». Subraya lo que se deduce de la abuela.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Tenía muchas cajas.'], ['Las cartas no le importaban.'], ['Cuidaba un recuerdo valioso.'], ['El abuelo vivía con ella.']], pista: 'Junta las dos acciones: no abrirla y limpiarla cada día.' }, 'Limpiar la caja cada día muestra que el recuerdo le importa.')],
    cierre: 'Distingue autor y narrador, mira lo que hacen los personajes y compara el comienzo con el final.',
  });

  xpAmplia('icf-lc-literario-2', {
    conecta: 'icf-lc-literario-1',
    desde: [
      ['Desde cero: literal y figurado',
        xpMira('hoja', 'Antes de las palabras difíciles: el **sentido literal** es lo que dicen las palabras tal cual; el **figurado**, lo que quieren decir.', { paras: [['Me muero de hambre.'], ['Ese examen fue un hueso.'], ['Mi mamá tiene un corazón de oro.']] }, [
          ['En la lección del narrador viste que las pistas dicen más que las palabras.', {}],
          ['Nadie se muere por almorzar tarde: es una manera de hablar.', { luz: [0], nota: { 0: 'mucha hambre' } }],
          ['Un examen no es un hueso: se dice que fue difícil.', { luz: [1], nota: { 1: 'difícil' } }],
          ['Un corazón de oro no brilla: habla de bondad.', { luz: [2], nota: { 2: 'bondad' } }],
          ['Las usas a diario: se llaman figuras.', {}],
          ['Leer una figura es traducirla a lo que de verdad pasa.', {}],
        ], 'Literal: lo que dicen las palabras. Figurado: lo que quieren decir. Las figuras se traducen.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['está muy cansado', 'es muy pequeño', 'está muy bravo'], meta: [1, 2, 0], paras: [['Ese apartamento es una caja de fósforos.'], ['Juan echa humo por las orejas.'], ['Llegué muerto del trabajo.']], pista: 'Alguno no va ahí: traduce cada frase a lo que pasa de verdad.' }, 'Una caja diminuta, humo de rabia y un cansancio enorme.')],
    ],
    despues: [
      ['Más difícil: la figura cambia con el contexto',
        xpMira('hoja', 'Un paso más: una figura no tiene un sentido fijo. El **contexto** de la historia decide qué quiere decir.', { paras: [['Cuando el hijo se fue, la casa quedó en invierno.'], ['Cuando nació la niña, se acabó el invierno de la casa.'], ['En Bogotá el invierno trae aguaceros.']] }, [
          ['Aquí «invierno» no habla del clima: habla de tristeza.', { luz: [0], nota: { 0: 'tristeza' } }],
          ['Aquí la misma imagen se cierra: volvió la alegría.', { luz: [1], nota: { 1: 'fin de la tristeza' } }],
          ['Y aquí «invierno» es literal: la temporada de lluvias.', { luz: [2], nota: { 2: 'literal' } }],
          ['La palabra es la misma; el contexto cambia el sentido.', { luz: [0, 2] }],
          ['Pregunta qué pasó en la historia cuando aparece la figura.', {}],
        ], 'El sentido de una figura sale de lo que pasa en la historia, no del diccionario.'),
        xpHaz('hoja', '«Después de la pelea, entre los dos hermanos se levantó un muro». Subraya lo que significa el muro.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Construyeron una pared en la casa.'], ['Dejaron de hablarse.'], ['Se volvieron más fuertes.']], pista: 'Esa lectura es literal o no sale de la pelea. ¿Qué pasa entre dos personas después de pelear?' }, 'El muro es la distancia que dejó la pelea.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «La expresión X tiene el mismo sentido que…». Hay que traducir la figura sin quedarse en sus palabras.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Desde que cerró la fábrica, el pueblo es un reloj parado».'], ['el pueblo tiene un reloj dañado'], ['en el pueblo la vida se detuvo'], ['el pueblo llega tarde a todo'], ['el pueblo desapareció']] }, [
        ['La pregunta: ¿qué quiere decir «un reloj parado»?', { luz: [0] }],
        ['A lo toma literal: la trampa de las mismas palabras.', { luz: [1], nota: { 1: 'literal' } }],
        ['C usa la idea de tiempo, pero cambia el sentido.', { luz: [3], nota: { 3: 'otro sentido' } }],
        ['D exagera: el pueblo sigue ahí, solo quieto.', { luz: [4], nota: { 4: 'exagera' } }],
        ['B traduce la figura: sin la fábrica, nada se mueve.', { luz: [2], nota: { 2: 'mismo sentido' } }],
      ], 'Traduce la figura a lo que pasó en la historia y busca la opción que lo diga.'),
      xpHaz('hoja', '«Cuando le dieron la noticia, a Marina se le vino el mundo encima». ¿Qué expresión tiene el mismo sentido?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Marina se cayó.'], ['Marina sintió un dolor enorme.'], ['Hubo un temblor.'], ['Marina se puso contenta.']], pista: 'Esa opción toma la frase al pie de la letra o le cambia el sentimiento.' }, 'Que el mundo se le venga encima es sentir un golpe enorme.')],
    cierre: 'Traduce cada figura a lo que pasa en la historia: el contexto decide su sentido.',
  });

  xpAmplia('icf-lc-literario-3', {
    conecta: 'icf-lc-literario-2',
    desde: [
      ['Desde cero: verso, estrofa y voz poética',
        xpMira('hoja', 'Antes de las palabras difíciles: un **poema** se escribe en renglones cortos, los **versos**. Un grupo de versos es una **estrofa**.', { paras: [['La lluvia toca el techo,', 'cuenta los días que faltan.'], ['Yo, desde la cama,', 'le contesto con mi calma.']] }, [
          ['En la lección de figuras viste que una imagen dice una cosa con otra.', {}],
          ['Cada renglón corto es un verso.', { luz: [0], nota: { 0: 'verso' } }],
          ['Los versos juntos forman una estrofa.', { luz: [0, 1], nota: { 0: 'estrofa 1' } }],
          ['Quien habla en el poema es la voz poética: aquí, un «yo».', { luz: [2], nota: { 1: 'voz poética' } }],
          ['La voz no es el poeta: es alguien que él inventa.', {}],
        ], 'Verso: un renglón. Estrofa: un grupo de versos. Voz poética: quien habla en el poema.'),
        xpHaz('hoja', '«Soy el bus de la última ruta, / llevo cansancio y canciones». Subraya quién es la **voz poética**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El poeta'], ['Un bus'], ['Los pasajeros']], pista: 'Busca quién dice «soy».' }, 'Habla un bus: el poeta le prestó la voz.')],
    ],
    despues: [
      ['Más difícil: el tono que choca con las palabras',
        xpMira('hoja', 'Un paso más: un poema puede hablar de algo alegre con un **tono** triste. En ese choque está el sentido.', { paras: [['Qué bonita la fiesta,'], ['todos bailan en la sala;'], ['yo cuido tu silla vacía'], ['por si vuelves a la casa.']] }, [
          ['Empieza alegre: una fiesta bonita.', { luz: [0, 1], nota: { 0: 'alegría' } }],
          ['El tercer verso cambia todo: una silla vacía.', { luz: [2], nota: { 2: 'ausencia' } }],
          ['La voz no baila: espera a alguien que no está.', { luz: [2, 3] }],
          ['El tono final es triste, aunque haya fiesta.', { luz: [3], nota: { 3: 'tono triste' } }],
          ['Tema: la ausencia en medio de la alegría de otros.', { luz: [0, 2] }],
        ], 'Cuando la alegría de afuera choca con la voz, el tono está en lo que siente la voz.'),
        xpHaz('hoja', '«Me regalaron un balcón frente al mar, / y yo, que no sé nadar, / lo miro de lejos, con miedo». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Feliz'], ['Temeroso'], ['Burlón']], pista: 'Mira cómo dice la voz que mira el mar.' }, 'El regalo es bonito, pero la voz mira «con miedo».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el poema, la voz poética…» o «el tono del poema es…». Las trampas confunden la voz con el poeta.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana».'], ['El poeta vive junto a una quebrada.'], ['La quebrada reprocha el daño, pero sigue dando.'], ['La quebrada está feliz con su basura.'], ['El poema enseña a reciclar llantas.']] }, [
        ['La pregunta: ¿qué expresa la voz poética?', { luz: [0] }],
        ['A confunde la voz con el poeta: aquí habla la quebrada.', { luz: [1], nota: { 1: 'no es el poeta' } }],
        ['C ignora el reproche: nadie está feliz con llantas encima.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D convierte el poema en una lección que no da.', { luz: [4], nota: { 4: 'no está' } }],
        ['B junta la queja y el «aun así»: esa es.', { luz: [2], nota: { 2: 'sí' } }],
      ], 'Pregunta quién habla, de qué se queja y qué cambia después de palabras como «aun así».'),
      xpHaz('hoja', '«Me fui del campo a la ciudad grande; / tengo luz, tengo ruido, tengo prisa, / y cada noche sueño con gallinas». ¿Qué expresa la voz?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Odia el campo.'], ['Extraña la vida del campo.'], ['Le encanta la prisa.'], ['El poeta cría gallinas.']], pista: 'Mira con qué sueña cada noche y qué viene después de tanto «tengo».' }, 'Tiene de todo, pero sueña con el campo: lo extraña.')],
    cierre: 'En un poema, pregunta quién habla, con qué tono y qué cambia cuando se rompe lo que se repite.',
  });
}
;
//#archivo js/explora-icf-lc-5.js
// Preicfes · Lectura Crítica, mundo 5 «Textos Filosóficos» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-filosofico-1', [
  ['Una pregunta distinta',
    xpMira('hoja', 'Empecemos por la idea: una pregunta **filosófica** no se cierra con más datos.', { letras: ['A', 'B', 'C', 'D'], paras: [['¿Cuánto mide esta mesa?'], ['¿Qué hace que algo sea una mesa?'], ['¿Quién ganó el partido?'], ['¿Qué es ganar justamente?']] }, [
      ['Esta se contesta con un metro.', { luz: [0], nota: { 0: 'con datos' } }],
      ['Esta no: hay que pensar qué entendemos por mesa.', { luz: [1], nota: { 1: 'filosófica' } }],
      ['Esta se contesta mirando el marcador.', { luz: [2], nota: { 2: 'con datos' } }],
      ['Esta pregunta qué significa una idea.', { luz: [3], nota: { 3: 'filosófica' } }],
      ['La prueba: ¿un dato nuevo cerraría la discusión?', { luz: [1, 3] }],
    ], 'Si un dato la cierra, no es filosófica.'),
    xpHaz('hoja', 'Subraya la pregunta **filosófica**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['¿Cuántos años vive un perro?'], ['¿Dónde se inventó el ajedrez?'], ['¿Tienen derechos los animales?']], pista: 'Busca la que no se cierra averiguando un dato.' }, 'Hay que pensar qué es un derecho y quién lo tiene.')],
  ['Probar y objetar',
    xpMira('hoja', 'Segunda idea: el filósofo **prueba** una respuesta y le **busca problemas**.', { paras: [['¿Qué es un amigo?'], ['Alguien que siempre está de acuerdo conmigo.'], ['Pero entonces un adulador sería el mejor amigo.'], ['Un amigo es quien quiere mi bien, aunque me contradiga.']] }, [
      ['Primero, se hace la pregunta.', { luz: [0], nota: { 0: 'pregunta' } }],
      ['Después, una respuesta que suena bien.', { luz: [1], nota: { 1: 'se prueba' } }],
      ['Y un caso que la pone en problemas.', { luz: [2], nota: { 2: 'objeción' } }],
      ['Por eso la cambia por una mejor.', { luz: [3], tacha: [1], nota: { 3: 'nueva respuesta' } }],
      ['Lo que se descarta no es lo que el autor defiende.', { luz: [1], tacha: [1] }],
    ], 'Pregunta, intento, objeción y nueva respuesta.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['objeción', 'lo que defiende', 'se prueba'], meta: [2, 0, 1], paras: [['Ser valiente sería no sentir miedo.'], ['Pero quien no conoce el peligro no es valiente: es imprudente.'], ['Ser valiente es actuar bien a pesar del miedo.']], pista: 'Alguna no va ahí: busca «sería», «pero» y la que queda al final.' }, 'Se prueba, se objeta y se defiende otra.')],
  ['Imaginar para pensar',
    xpMira('hoja', 'Tercera idea: un **experimento mental** imagina un caso para probar una idea.', { paras: [['Idea: ser feliz es sentir placer.'], ['Supongamos una máquina que da placer para siempre.'], ['Habría que vivir conectado, sin amigos ni proyectos.'], ['¿Aceptarías? Si no, la felicidad es más que placer.']] }, [
      ['Esta es la idea que se quiere probar.', { luz: [0], nota: { 0: 'idea' } }],
      ['«Supongamos» abre un caso imaginado.', { luz: [1], nota: { 1: 'caso imaginado' } }],
      ['El caso se lleva hasta el final.', { luz: [2] }],
      ['Y se pregunta si aceptamos el resultado.', { luz: [3], nota: { 3: 'prueba' } }],
      ['No importa si la máquina existe: prueba la idea.', { luz: [1] }],
    ], '«Supongamos que…»: un caso para poner a prueba una idea.'),
    xpHaz('hoja', '«Supongamos que un anillo te hace invisible. ¿Seguirías siendo honesto?». Subraya para qué sirve el caso.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Para pensar si somos honestos solo porque nos ven.'], ['Para probar que hay anillos mágicos.'], ['Para contar un cuento de fantasía.']], pista: 'Pregunta qué idea se pone a prueba.' }, 'Prueba si la honestidad depende de que nos vean.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Dicen que toda ley es justa. Pero hubo leyes que permitían esclavos. Sostengo que la justicia es la medida de la ley». Subraya lo que **defiende** el autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que toda ley es justa.'], ['Que hubo esclavitud.'], ['Que las leyes se juzgan según la justicia.']], pista: 'Busca lo que viene después de «sostengo».' }, 'La primera se descarta, la segunda es el ejemplo y la tercera es la tesis.')],
], 'Reconoce la pregunta, sigue los intentos y encuentra lo que queda en pie.');

xpLec('icf-lc-filosofico-2', [
  ['Definir y distinguir',
    xpMira('hoja', 'Empecemos por la idea: el autor le pone **nombre** a una idea y la **separa** de otra.', { paras: [['Llamaré «información» a un dato suelto.'], ['Llamaré «saber» a un dato que sé usar.'], ['Tener mil datos no es saber.']] }, [
      ['«Llamaré» anuncia una definición.', { luz: [0], nota: { 0: 'definición' } }],
      ['Y otra: son dos ideas distintas.', { luz: [1], nota: { 1: 'definición' } }],
      ['La diferencia: una se usa y la otra no.', { luz: [0, 1] }],
      ['Con la distinción saca una consecuencia.', { luz: [2], nota: { 2: 'consecuencia' } }],
      ['Usa sus palabras como él las definió, no como siempre.', {}],
    ], 'Busca «llamaré», «entiendo por» y qué separa una idea de otra.'),
    xpHaz('hoja', 'Según esas definiciones, subraya un caso de **saber**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Recitar la fórmula sin entenderla'], ['Usar la fórmula para arreglar una bomba'], ['Guardar la fórmula en el celular']], pista: 'Saber, aquí, es poder usar el dato.' }, 'Usarla para algo es saber; tenerla, información.')],
  ['Ejemplo y analogía',
    xpMira('hoja', 'Segunda idea: un **ejemplo** es un caso; una **analogía** compara con otra cosa.', { paras: [['La costumbre nos vuelve ciegos.'], ['Por ejemplo, ya no oigo el tren que pasa por mi casa.'], ['Es como unas gafas: terminas por no verlas.']] }, [
      ['Esta es la idea general.', { luz: [0], nota: { 0: 'idea' } }],
      ['El tren es un caso de esa idea: ejemplo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Las gafas no son una costumbre: se comparan.', { luz: [2], nota: { 2: 'analogía' } }],
      ['El ejemplo muestra; la analogía ayuda a imaginar.', { luz: [1, 2] }],
      ['Pregunta en qué se parecen las dos cosas.', { luz: [0, 2] }],
    ], 'Ejemplo: un caso. Analogía: otra cosa que se le parece.'),
    xpHaz('hoja', 'Idea: «Una promesa nos ata». Pon al margen qué es cada oración.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['analogía', 'ejemplo'], meta: [1, 0], paras: [['Dije que iría y fui, aunque llovía.'], ['Es un nudo que uno mismo aprieta.']], pista: 'Mira cuál es un caso de prometer y cuál es otra cosa.' }, 'Ir aunque llueva es un caso; el nudo es una comparación.')],
  ['Objetar y precisar',
    xpMira('hoja', 'Tercera idea: una buena objeción **obliga a precisar**.', { paras: [['Mentir siempre está mal.'], ['Se objetará: ¿y una fiesta sorpresa?'], ['Es cierto.'], ['Preciso: está mal engañar para aprovecharse.']] }, [
      ['Esta es la primera versión: muy amplia.', { luz: [0], nota: { 0: 'primera versión' } }],
      ['La objeción trae un caso que no encaja.', { luz: [1], nota: { 1: 'objeción' } }],
      ['El autor la acepta: es honesto.', { luz: [2], nota: { 2: 'acepta' } }],
      ['Y ajusta su idea para que resista.', { luz: [3], nota: { 3: 'precisa' } }],
      ['Aceptar una objeción no es abandonar la idea.', { luz: [0, 3] }],
    ], 'Objeción, reconocimiento y una idea más precisa.'),
    xpHaz('hoja', '«Todo el que trabaja merece pago. Dirán: ¿y quien ayuda a su madre? Preciso: hablo del trabajo hecho para un desconocido». Subraya lo que cambió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Ya no cree que haya que pagar.'], ['Cree que la madre debe pagar.'], ['Redujo los casos a los que se aplica su idea.']], pista: 'Compara la idea antes y después de «preciso».' }, 'Sigue siendo su idea, pero para menos casos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un autor dice: «Respeto es tomar en serio al otro; miedo, evitarlo». Subraya el caso de **respeto**, según el autor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Callar para que no se enoje'], ['Discutirle con razones lo que dijo'], ['Cruzar la calle para no verlo']], pista: 'Usa la definición del autor, no la de siempre.' }, 'Discutir con razones es tomarlo en serio; lo demás es evitarlo.')],
], 'Usa las palabras como el autor las define y sigue cómo las ajusta.');
;
//#archivo js/explora-icf-lc-5-pasos.js
// Preicfes · Lectura Crítica, mundo 5 «Textos Filosóficos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): filosofía, concepto,
// definición y contraejemplo desde cero; luego lo que el autor expone para tumbarlo, la palabra que redefine y las trampas del examen
// (estrategia argumentativa, sinónimo de siempre frente a la definición del autor). Textos breves propios.
{
  xpAmplia('icf-lc-filosofico-1', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: qué es la filosofía',
        xpMira('hoja', 'Antes de las palabras difíciles: la **filosofía** se pregunta por lo que damos por hecho: qué es justo, qué es verdad, qué es un amigo.', { paras: [['¿Cuánto cuesta el pasaje del bus?'], ['¿Es justo que el pasaje cueste igual para todos?']] }, [
          ['En la lección de tesis viste que un argumento defiende una idea con razones.', {}],
          ['La primera pregunta se responde mirando la tarifa.', { luz: [0], nota: { 0: 'con un dato' } }],
          ['La segunda no: hay que pensar qué es justo.', { luz: [1], nota: { 1: 'filosófica' } }],
          ['Un texto filosófico responde esas preguntas con argumentos.', {}],
          ['Por eso tiene tesis, razones y objeciones, como ya viste.', {}],
        ], 'La filosofía pregunta por lo que damos por hecho y responde con argumentos, no con datos.'),
        xpHaz('hoja', '**Tacha** las dos preguntas que se cierran con un dato.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['¿A qué hora abre el banco?'], ['¿Qué hace que una promesa obligue?'], ['¿Cuántos habitantes tiene Neiva?'], ['¿Es bueno decir siempre la verdad?']], pista: 'Alguna de las tachadas no se cierra averiguando un dato.' }, 'La hora y los habitantes se averiguan; las otras se piensan.')],
    ],
    despues: [
      ['Más difícil: lo que el autor expone para tumbarlo',
        xpMira('hoja', 'Un paso más: el filósofo expone ideas **para tumbarlas**. Un **contraejemplo** es el caso que muestra que una idea general falla.', { paras: [['Se dice que lo que hace la mayoría es lo correcto.'], ['Pero una vez la mayoría del salón se burló de un compañero.'], ['Entonces, que muchos lo hagan no lo vuelve correcto.']] }, [
          ['Primero, una idea general que el autor expone.', { luz: [0], nota: { 0: 'se expone' } }],
          ['Luego un caso que no encaja: el contraejemplo.', { luz: [1], nota: { 1: 'contraejemplo' } }],
          ['Con ese caso, la idea general cae.', { luz: [0], tacha: [0] }],
          ['Lo que el autor defiende está al final.', { luz: [2], nota: { 2: 'tesis' } }],
          ['Trampa: elegir la idea expuesta como si fuera del autor.', { luz: [0] }],
        ], 'Un contraejemplo tumba una idea general; lo que se expone para tumbarlo no es la tesis.'),
        xpHaz('hoja', '«Dicen que quien estudia mucho siempre gana. Mi hermano estudió noches enteras y perdió». Subraya el **contraejemplo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Quien estudia mucho siempre gana.'], ['El hermano estudió mucho y perdió.'], ['Estudiar de noche cansa.']], pista: 'Busca el caso que no cumple la idea general.' }, 'Un solo caso que no cumple basta para tumbar un «siempre».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué estrategia usa el autor?». Hay que nombrar **cómo** argumenta: caso imaginado, contraejemplo, definición.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Imagina que pudieras saber todo lo que piensan los demás. ¿Seguirías teniendo amigos? Tal vez la amistad necesita que no lo sepamos todo».'], ['Cita a un experto en amistad.'], ['Plantea un caso imaginado para probar una idea.'], ['Da los datos de una encuesta.'], ['Cuenta una historia real de su vida.']] }, [
        ['La pregunta: ¿qué estrategia usa el autor?', { luz: [0] }],
        ['A falla: no hay ninguna cita de nadie.', { luz: [1], nota: { 1: 'no está' } }],
        ['C falla: no hay ningún número ni encuesta.', { luz: [3], nota: { 3: 'no está' } }],
        ['D falla: «imagina» no cuenta algo que pasó.', { luz: [4], nota: { 4: 'no es real' } }],
        ['B: «imagina que» abre un experimento mental.', { luz: [2], nota: { 2: 'estrategia' } }],
      ], 'Nombra la estrategia por sus marcas: «imagina» es un caso pensado; «por ejemplo», un caso real.'),
      xpHaz('hoja', '«Dicen que mentir siempre daña. Pero si miento para esconder a un amigo de quien lo persigue, lo salvo». ¿Qué estrategia usa el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Usa un contraejemplo.'], ['Cita una autoridad.'], ['Da una estadística.'], ['Define la palabra amigo.']], pista: 'Esa estrategia no aparece en el texto. Mira qué hace el caso del amigo con la idea general.' }, 'El caso del amigo tumba el «siempre»: es un contraejemplo.')],
    cierre: 'Reconoce la pregunta filosófica, sigue lo que se prueba y se descarta, y nombra la estrategia.',
  });

  xpAmplia('icf-lc-filosofico-2', {
    conecta: 'icf-lc-filosofico-1',
    desde: [
      ['Desde cero: qué es un concepto',
        xpMira('hoja', 'Antes de las palabras difíciles: un **concepto** es la idea que hay detrás de una palabra. «Silla» junta a todas las sillas, aunque sean distintas.', { paras: [['Una silla de madera, una de plástico y una de ruedas.'], ['Las tres sirven para que se siente una persona.'], ['Una piedra donde me siento no es una silla.']] }, [
          ['En la lección de la pregunta filosófica viste que se piensa qué es algo.', {}],
          ['Estas cosas se ven muy distintas.', { luz: [0] }],
          ['Pero tienen algo en común: eso es el concepto.', { luz: [1], nota: { 1: 'lo común' } }],
          ['Definir es decir ese algo común en una frase.', {}],
          ['Y la definición sirve para dejar casos por fuera.', { luz: [2], nota: { 2: 'queda por fuera' } }],
        ], 'Concepto: la idea común detrás de una palabra. Definir es decirla y marcar sus límites.'),
        xpHaz('hoja', 'Definición: «Un juego es una actividad con reglas que se hace por gusto». Subraya lo que **no** es un juego, según ella.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Parqués con los primos.'], ['Lavar la loza porque toca.'], ['Fútbol en el recreo.']], pista: 'Mira las dos condiciones: reglas y por gusto.' }, 'Lavar la loza no se hace por gusto: queda por fuera.')],
    ],
    despues: [
      ['Más difícil: la palabra que el autor redefine',
        xpMira('hoja', 'Un paso más: el autor puede usar una palabra común con un sentido **suyo**. Si respondes con el sentido de siempre, caes.', { paras: [['En este ensayo, «pobreza» no es solo falta de dinero.'], ['Llamo pobreza a no poder elegir cómo vivir.'], ['Así, alguien con plata pero sin libertad es pobre.']] }, [
          ['Primero avisa que la palabra no tiene su sentido de siempre.', { luz: [0], nota: { 0: 'aviso' } }],
          ['«Llamo» trae la definición del autor.', { luz: [1], nota: { 1: 'su definición' } }],
          ['Con ella, un rico puede ser pobre.', { luz: [2], nota: { 2: 'consecuencia' } }],
          ['Eso suena raro solo si usas el sentido común de pobreza.', { luz: [2] }],
          ['En filosofía, las palabras significan lo que el autor definió.', {}],
        ], 'Si el autor define una palabra, responde con su definición, no con la de todos los días.'),
        xpHaz('hoja', 'Con esa definición de pobreza, subraya el caso de una persona **pobre**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Gana poco, pero eligió su oficio y su lugar.'], ['Tiene dinero, pero no puede salir ni decidir nada.'], ['Compra lo que quiere y viaja.']], pista: 'Usa la definición del autor: no poder elegir cómo vivir.' }, 'Según el autor, es pobre quien no puede elegir, aunque tenga plata.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Para el autor, X significa…». La trampa es el sentido de diccionario que el autor no usa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Entiendo por generosidad no dar lo que sobra, sino dar tiempo a quien lo necesita».'], ['dar las cosas que sobran'], ['regalar mucho dinero'], ['dedicar tiempo a quien lo necesita'], ['nunca pensar en uno mismo']] }, [
        ['La pregunta: para el autor, ¿qué es generosidad?', { luz: [0] }],
        ['A es justo lo que el autor dice que no es.', { luz: [1], nota: { 1: 'descartado' } }],
        ['B usa el sentido de siempre, no el del autor.', { luz: [2], nota: { 2: 'sentido común' } }],
        ['D exagera con un absoluto: «nunca».', { luz: [4], nota: { 4: 'absoluto' } }],
        ['C repite la definición con otras palabras.', { luz: [3], nota: { 3: 'su definición' } }],
      ], 'Busca «entiendo por» o «llamo» y responde con esa definición, no con la de siempre.'),
      xpHaz('hoja', '«Llamo disciplina no a obedecer, sino a cumplir lo que uno mismo se propuso». Según el autor, ¿qué caso es disciplina?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Hacer lo que manda el profesor sin pensar.'], ['Terminar el curso que uno decidió hacer.'], ['Hacer lo que todos hacen.'], ['No tener ninguna obligación.']], pista: 'Esa opción usa el sentido de siempre. Aplica la definición: cumplir lo que uno se propuso.' }, 'Terminar lo que uno mismo decidió es disciplina para el autor.')],
    cierre: 'Busca cómo define el autor cada concepto, úsalo así y separa el ejemplo de la analogía.',
  });
}
;
//#archivo js/explora-icf-lc-6.js
// Preicfes · Lectura Crítica, mundo 6 «Textos Discontinuos» (Explora, escena «hoja»). Piezas cortas propias, dibujadas
// (spec 2026-11-30-discontinuos-dibujados): `paras` describe cada pieza para quien no la ve.
const DIS = (() => {
  const pz = (t, f, o = {}) => ({ t, f, ...o });
  const fig = (t, f, alt, o = {}) => pz(t, f, { alt, ...o });
  const vi = (esc, g = [], f = [], o = {}) => pz('vineta', f, { esc, g, ...o });
  const perro = [pz('titular', ['¿Cuánto duerme tu perro?'], { esc: 'perro' }), pz('dato', ['Cachorro: 18 horas.', 'Adulto: 13.']), pz('flecha', ['Más juego', 'Mejor sueño']), pz('menuda', ['Datos de 60 perros de ciudad.'])];
  return { pz, fig, vi, perro };
})();

xpLec('icf-lc-discontinuo-1', [
  ['Cada parte hace algo',
    xpMira('hoja', 'Empecemos por la idea: una infografía no se lee en fila; **cada parte** hace algo.', { letras: ['título', 'tabla', 'flecha', 'nota'], piezas: DIS.perro, paras: [['¿Cuánto duerme tu perro?'], ['Cachorro: 18 horas. Adulto: 13.'], ['Más juego → mejor sueño'], ['Datos de 60 perros de ciudad.']] }, [
      ['El título pregunta y dice el tema.', { luz: [0], nota: { 0: 'tema' } }],
      ['La tabla da las cantidades.', { luz: [1], nota: { 1: 'cuánto' } }],
      ['La flecha une dos cosas.', { luz: [2], nota: { 2: 'qué lleva a qué' } }],
      ['La nota dice de dónde salen los datos.', { luz: [3], nota: { 3: 'de dónde' } }],
      ['Con eso sabes dónde buscar cada respuesta.', {}],
    ], 'Título, tabla, flecha y nota: cada una responde algo distinto.'),
    xpHaz('hoja', '¿Dónde buscarías si los datos valen para perros de finca? Subráyalo.', { modo: 'toca', letras: ['título', 'tabla', 'flecha', 'nota'], meta: [3], piezas: DIS.perro, paras: [['¿Cuánto duerme tu perro?'], ['Cachorro: 18 horas. Adulto: 13.'], ['Más juego → mejor sueño'], ['Datos de 60 perros de ciudad.']], pista: 'Busca la parte que dice a quiénes se midió.' }, 'La nota aclara que son perros de ciudad.')],
  ['Tamaño y color',
    xpMira('hoja', 'Segunda idea: la **forma** también habla.', { piezas: [DIS.pz('enorme', ['¡Gratis!']), DIS.pz('rojo', ['Solo hoy']), DIS.pz('menuda', ['Aplican condiciones.'])], paras: [['LETRA ENORME: «¡Gratis!»'], ['Fondo rojo: «Solo hoy»'], ['letra pequeña: aplican condiciones']] }, [
      ['Lo enorme se ve primero.', { luz: [0], nota: { 0: 'se destaca' } }],
      ['El rojo hace sentir urgencia.', { luz: [1], nota: { 1: 'apura' } }],
      ['Lo pequeño se lee de último, o no se lee.', { luz: [2], nota: { 2: 'se esconde' } }],
      ['Y a veces es lo más importante.', { luz: [2] }],
      ['Pregunta qué se destaca y qué se esconde.', { luz: [0, 2] }],
    ], 'Grande y rojo atraen; lo pequeño también dice.'),
    xpHaz('hoja', 'Mira el envase de este yogur. Subraya lo que busca el diseño.', { modo: 'toca', figura: DIS.fig('yogur', ['0 % grasa', '22 g de azúcar'], 'Envase de yogur con «0 % grasa» en letras enormes y «22 g de azúcar» en letra pequeña y gris.'), letras: ['A', 'B', 'C'], meta: [1], paras: [['Que se note el azúcar.'], ['Que parezca saludable.'], ['Que se lea todo por igual.']], pista: '¿Qué ves primero?' }, 'Destaca lo que conviene y disimula el azúcar.')],
  ['Números con nota',
    xpMira('hoja', 'Tercera idea: un número necesita su **total** y su **nota**.', { paras: [['Barrio A: 30 robos. Barrio B: 20.'], ['A: 60 000 personas. B: 10 000.'], ['A: 1 por cada 2 000. B: 1 por cada 500.']] }, [
      ['Parece que A está peor.', { luz: [0] }],
      ['Pero A tiene mucha más gente.', { luz: [1], nota: { 1: 'el total' } }],
      ['Por persona, B está peor.', { luz: [2], nota: { 2: 'comparado' } }],
      ['El mismo dato cambia con su total.', { luz: [0, 2] }],
      ['Antes de comparar, busca de cuántos se habla.', {}],
    ], 'Compara con el total: no solo cuenta cuántos, sino de cuántos.'),
    xpHaz('hoja', 'Curso A: 6 perdieron de 30. Curso B: 5 perdieron de 20. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Le fue peor a A, porque son 6.'], ['Les fue igual.'], ['Le fue peor a B: uno de cada cuatro.']], pista: 'Saca la parte de cada curso.' }, '6 de 30 es un quinto; 5 de 20, un cuarto.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira la etiqueta del jugo. Subraya lo que se concluye.', { modo: 'toca', figura: DIS.fig('jugo', ['Jugo de mora', 'Contenido de fruta: 8 %'], 'Etiqueta con una foto enorme de moras, el nombre «Jugo de mora» y, en letra pequeña, «Contenido de fruta: 8 %».'), letras: ['A', 'B', 'C'], meta: [0], paras: [['La imagen sugiere más fruta de la que hay.'], ['Es casi todo mora.'], ['La etiqueta miente sobre el porcentaje.']], pista: 'Compara la foto con el número.' }, 'El dato está, pero la foto da otra idea.')],
], 'Mira qué hace cada parte, qué se destaca y con qué total se compara.');

xpLec('icf-lc-discontinuo-2', [
  ['Globos y cartelas',
    xpMira('hoja', 'Empecemos por la idea: en un cómic, el **borde** y el lugar del texto dicen quién habla y cómo.', { letras: ['1', '2', '3', '4'], piezas: [DIS.pz('globo', ['Ya voy.'], { g: 'liso' }), DIS.pz('globo', ['Qué pereza…'], { g: 'nube' }), DIS.pz('globo', ['¡YA VOY!'], { g: 'grito' }), DIS.pz('globo', ['Dos horas después…'], { g: 'cartela' })], paras: [['Globo liso: «Ya voy».'], ['Globo de nube: «Qué pereza».'], ['Globo con puntas: «¡YA VOY!»'], ['Cartela: «Dos horas después…»']] }, [
      ['Liso: lo dice en voz normal.', { luz: [0], nota: { 0: 'habla' } }],
      ['Nube: lo piensa y nadie lo oye.', { luz: [1], nota: { 1: 'piensa' } }],
      ['Con puntas: lo grita.', { luz: [2], nota: { 2: 'grita' } }],
      ['La cartela es la voz que narra.', { luz: [3], nota: { 3: 'narra' } }],
      ['Lo que dice y lo que piensa no coinciden: ahí está el chiste.', { luz: [0, 1] }],
    ], 'Liso habla, nube piensa, puntas grita, cartela narra.'),
    xpHaz('hoja', 'Pon al margen qué hace cada texto.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['grita', 'narra', 'piensa'], meta: [2, 0, 1], piezas: [DIS.pz('globo', ['Ojalá no me vea.'], { g: 'nube' }), DIS.pz('globo', ['¡CUIDADO!'], { g: 'grito' }), DIS.pz('globo', ['Esa noche…'], { g: 'cartela' })], paras: [['Nube: «Ojalá no me vea».'], ['Puntas: «¡CUIDADO!»'], ['Recuadro: «Esa noche…»']], pista: 'Alguna no va ahí: mira el borde de cada uno.' }, 'La nube piensa, las puntas gritan y el recuadro narra.')],
  ['Planos y color',
    xpMira('hoja', 'Segunda idea: el **plano** y el **color** cambian lo que sientes.', { piezas: [DIS.vi('nina-patio', [], [], { bn: true }), DIS.vi('ojos', [], [], { bn: true }), DIS.vi('mano')], paras: [['Plano general: una niña diminuta en un patio enorme.'], ['Primer plano: sus ojos.'], ['Última viñeta, de repente a color: alguien le da la mano.']] }, [
      ['Verla diminuta la hace ver sola.', { luz: [0], nota: { 0: 'soledad' } }],
      ['Acercarse a los ojos muestra lo que siente.', { luz: [1], nota: { 1: 'emoción' } }],
      ['El color aparece con la compañía.', { luz: [2], nota: { 2: 'cambio' } }],
      ['Nadie dijo «estaba triste».', { luz: [0, 1] }],
      ['El dibujo lo dijo.', { luz: [2] }],
    ], 'Lejos empequeñece, cerca emociona, el color marca un cambio.'),
    xpHaz('hoja', 'Mira cómo está dibujado el jefe. Subraya lo que sugiere.', { modo: 'toca', figura: DIS.fig('vineta', [], 'Un jefe gigante, visto desde abajo, con las manos en la cintura, junto a un empleado diminuto.', { esc: 'jefe', g: [] }), letras: ['A', 'B', 'C'], meta: [0], paras: [['El poder que tiene sobre el otro'], ['Que el empleado es un niño'], ['Que el edificio es alto']], pista: '¿Qué sientes al ver a alguien desde abajo?' }, 'El ángulo hace sentir el poder.')],
  ['Entre viñetas',
    xpMira('hoja', 'Tercera idea: lo que **no se dibuja** lo completas tú.', { piezas: [DIS.vi('jarron'), DIS.vi('barre'), DIS.vi('mira-mesa')], paras: [['Viñeta 1: un jarrón en la mesa; un balón en el aire.'], ['Viñeta 2: un niño barre, con cara inocente.'], ['Viñeta 3: la mamá mira la mesa vacía.']] }, [
      ['Aquí el jarrón está entero.', { luz: [0] }],
      ['Aquí ya se está limpiando algo.', { luz: [1] }],
      ['¿Qué pasó en medio? El balón lo rompió.', { luz: [0, 1], nota: { 1: 'lo completas tú' } }],
      ['No se ve, pero se deduce.', {}],
      ['El humor está en lo que todos sabemos.', { luz: [2] }],
    ], 'Une una viñeta con la siguiente: lo que falta se deduce.'),
    xpHaz('hoja', 'Mira las dos viñetas. Subraya lo que se deduce.', { modo: 'toca', figura: [DIS.fig('vineta', [], 'Primera viñeta: un gato mira una pecera con un pez.', { esc: 'gato', g: [] }), DIS.fig('vineta', [], 'Segunda viñeta: el gato está mojado y el pez sigue en la pecera.', { esc: 'gato-mojado', g: [] })], letras: ['A', 'B', 'C'], meta: [2], paras: [['El gato se comió el pez.'], ['Llovió en la sala.'], ['El gato intentó sacarlo y no pudo.']], pista: 'Une las dos viñetas.' }, 'Está mojado y el pez sigue: lo intentó sin éxito.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira la viñeta. Subraya lo que critica.', { modo: 'toca', figura: DIS.fig('vineta', ['Al menos usted me escucha.'], 'En una mesa todos miran el celular, y el abuelo le sirve sopa a una silla vacía mientras le habla.', { esc: 'sopa', g: ['liso:der'] }), letras: ['A', 'B', 'C'], meta: [1], paras: [['La comida del abuelo'], ['Que la familia está, pero no se atiende'], ['Que falta una persona en la mesa']], pista: 'Compara a quién le habla con quienes están presentes.' }, 'Prefiere una silla a quienes no lo oyen.')],
], 'Lee el borde, el plano, el color y lo que ocurre entre viñetas.');

xpLec('icf-lc-discontinuo-3', [
  ['Varias piezas, un tema',
    xpMira('hoja', 'Empecemos por la idea: una página puede mezclar **titular, dato, voz y foto** sobre lo mismo.', { letras: ['titular', 'dato', 'voz', 'foto'], piezas: [DIS.pz('titular', ['El río volvió a tener peces']), DIS.pz('dato', ['De 3 especies a 11 en cinco años']), DIS.pz('voz', ['Yo no pescaba desde niño, dice Luis.']), DIS.pz('foto', ['La orilla, antes y ahora'], { esc: 'rio' })], paras: [['«El río volvió a tener peces»'], ['De 3 especies a 11 en cinco años'], ['«Yo no pescaba desde niño», dice Luis'], ['Pie de foto: la orilla, antes y ahora']] }, [
      ['El titular da la noticia.', { luz: [0], nota: { 0: 'qué pasó' } }],
      ['El dato dice cuánto.', { luz: [1], nota: { 1: 'cuánto' } }],
      ['La voz dice qué significó para alguien.', { luz: [2], nota: { 2: 'para quién' } }],
      ['La foto deja comparar.', { luz: [3], nota: { 3: 'cómo se ve' } }],
      ['Cada una aporta lo que las otras no tienen.', {}],
    ], 'Pregunta qué se sabría solo con cada pieza.'),
    xpHaz('hoja', 'Subraya la pieza que dice **cuánto** cambió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], piezas: [DIS.pz('voz', ['Nos cambió la vida, cuenta Rosa.']), DIS.pz('dato', ['La basura bajó de 40 a 12 toneladas.']), DIS.pz('foto', ['La cuadra, hoy'], { esc: 'cuadra' })], paras: [['«Nos cambió la vida», cuenta Rosa.'], ['La basura bajó de 40 a 12 toneladas.'], ['Foto: una cuadra limpia.']], pista: 'Busca números.' }, 'La voz y la foto no dicen cuánto.')],
  ['Completan o contradicen',
    xpMira('hoja', 'Segunda idea: una pieza puede **completar** a otra o **contradecirla**.', { piezas: [DIS.pz('dato', ['Encuesta: 9 de cada 10 exalumnos que contestaron tienen empleo.']), DIS.pz('mensaje', ['No contesté porque me dio pena no tener.']), null, null], paras: [['Encuesta: 9 de cada 10 exalumnos que contestaron tienen empleo.'], ['Mensaje: «No contesté porque me dio pena no tener».'], ['Conclusión posible: casi todos tienen empleo.'], ['Conclusión justa: casi todos los que contestaron lo tienen.']] }, [
      ['La encuesta muestra una parte.', { luz: [0] }],
      ['El mensaje trae a quien falta.', { luz: [1], nota: { 1: 'falta en la encuesta' } }],
      ['Con ese mensaje, la primera ya no se sostiene.', { luz: [2], tacha: [2] }],
      ['Esta conclusión usa las dos piezas.', { luz: [3], nota: { 3: 'justa' } }],
      ['Busca siempre quién no respondió.', { luz: [1] }],
    ], 'Una pieza puede mostrar lo que otra deja por fuera.'),
    xpHaz('hoja', 'Mira esta encuesta de una página web. Subraya lo que falta.', { modo: 'toca', figura: [DIS.fig('dato', ['El 95 % usa internet a diario.'], 'Cifra grande de una encuesta publicada en una página web.'), DIS.fig('menuda', ['Nota: se respondió por internet.'], 'Debajo, una nota en letra pequeña y gris.')], letras: ['A', 'B', 'C'], meta: [2], paras: [['Un dibujo más grande'], ['El color de la página'], ['Quienes no tienen internet']], pista: '¿Quién no pudo responder?' }, 'Sin ellos, el 95 % dice de más.')],
  ['Concluir con todo',
    xpMira('hoja', 'Tercera idea: la mejor conclusión **cabe en todas las piezas**.', { piezas: [DIS.pz('tabla', ['Basura recogida', 'Parque: bajó', 'Río: subió'], { n: 2 }), DIS.pz('voz', ['Da gusto jugar aquí, dice un niño del parque.']), null, null], paras: [['Tabla: menos basura en el parque, más en el río.'], ['Voz: «Da gusto jugar aquí», dice un niño del parque.'], ['«La basura se acabó».'], ['«La basura bajó en el parque y subió en el río».']] }, [
      ['La tabla muestra los dos lugares.', { luz: [0] }],
      ['La voz habla de uno solo.', { luz: [1], nota: { 1: 'una parte' } }],
      ['Esta conclusión se olvida del río.', { luz: [2], tacha: [2] }],
      ['Esta cabe en la tabla y en la voz.', { luz: [3], nota: { 3: 'cabe en las dos' } }],
      ['Revisa tu conclusión con cada pieza.', {}],
    ], 'Si una pieza la contradice, la conclusión dice de más.'),
    xpHaz('hoja', 'Mira la tabla y la voz. Subraya la conclusión que cabe en **las dos**.', { modo: 'toca', figura: [DIS.fig('tabla', ['Resultados del curso', 'Pasaron: 8', 'No pasaron: 2'], 'Tabla con cuántos estudiantes de diez pasaron.', { n: 2 }), DIS.fig('voz', ['A mí nadie me explicó.'], 'Un estudiante habla en un globo.', { cara: 'triste' })], letras: ['A', 'B', 'C'], meta: [0], paras: [['La mayoría pasó, pero a alguien le faltó apoyo.'], ['A todos les fue bien.'], ['El curso fue un fracaso.']], pista: 'Prueba cada una con la tabla y con la voz.' }, 'Solo la primera respeta el dato y la voz.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Mira el titular, la gráfica y la foto. Subraya la crítica **justa** al titular.', { modo: 'toca', figura: [DIS.fig('titular', ['Ciudad feliz'], 'Titular de periódico en letras grandes.'), DIS.fig('barras', ['¿Cómo se sienten? (de cada 10)', 'Bien: 6', 'No tan bien: 4'], 'Gráfica de barras con dos grupos de personas.', { v: [6, 4], c: ['bien', 'gris'], tope: 10 }), DIS.fig('foto', [], 'Foto de un parque lleno de gente.', { esc: 'parque-lleno' })], letras: ['A', 'B', 'C'], meta: [1], paras: [['Es mentira: nadie está bien.'], ['Generaliza: 4 de cada 10 no se sienten bien.'], ['La foto debería ser más grande.']], pista: 'Compara la palabra del titular con el dato.' }, 'El titular dice de toda la ciudad lo que vale para seis de diez.')],
], 'Qué aporta cada pieza, quién falta y qué conclusión cabe en todas.');
;
//#archivo js/explora-icf-lc-6-pasos.js
// Preicfes · Lectura Crítica, mundo 6 «Textos Discontinuos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): texto continuo y
// discontinuo, viñeta, globo, caricatura, ironía y texto mixto desde cero (con piezas dibujadas de XLAB: periódico y cartel); luego
// la gráfica que no dice la causa, la ironía de la caricatura, la foto que no prueba y las trampas del examen. Piezas breves propias.
{
  const X = XLAB;
  // Una hoja de periódico (se lee en fila) junto a un cartel de precios (se lee por partes).
  const dosTextos = v => X.foto(X.periodico(18, 26, 140, 124, 'Sube el pan', { nombre: 'EL BARRIO' }) +
    X.aviso(182, 26, 140, 124, ['PRECIOS DE HOY', 'Pan: 500', 'Leche: 4 000', 'Huevo: 700'], 'papel') +
    (v.a ? X.rot(88, 182, 'en fila') : '') + (v.b ? X.rot(252, 182, 'por partes') : '') + (v.c ? X.flecha(330, 8, 306, 44, '#ffd23f') : ''), 200, 'mesa');
  // Una página de periódico con titular, foto y columnas; rótulos opcionales.
  const pagina = v => X.foto(X.periodico(40, 14, 260, 150, 'Vuelven las ranas', { foto: 1, nombre: 'EL VECINO' }) +
    (v.t ? X.rot(250, 46, 'titular', 'oscuro') : '') + (v.f ? X.rot(87, 104, 'foto', 'oscuro') : '') + (v.c ? X.rot(220, 132, 'texto', 'oscuro') : ''), 200, 'mesa');

  xpAmplia('icf-lc-discontinuo-1', {
    conecta: 'icf-lc-estructura-1',
    desde: [
      ['Desde cero: en fila o por partes',
        xpMira('dibujo', 'Antes de las palabras difíciles: hay textos que se leen **en fila** y textos que se leen **por partes**.', { dib: dosTextos, v: {}, alto: 200 }, [
          ['En la lección de la función del párrafo viste que cada parte tiene un oficio.', {}],
          ['Una noticia se lee en fila: renglón tras renglón.', { a: 1 }],
          ['A eso se le llama texto continuo.', { a: 1 }],
          ['Un cartel de precios no se lee en fila: se salta de un dato a otro.', { a: 1, b: 1 }],
          ['Es un texto discontinuo, como tablas, avisos, gráficas y cómics.', { a: 1, b: 1 }],
          ['Cada pedazo cumple un oficio: el título dice de qué trata.', { a: 1, b: 1, c: 1 }],
        ], 'Continuo: se lee en fila. Discontinuo: por partes, como un cartel, una tabla o un cómic.'),
        xpHaz('hoja', 'Subraya los dos textos **discontinuos**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Una carta a la abuela.'], ['El horario de buses de la terminal.'], ['Un cuento de terror.'], ['La tabla de posiciones del torneo.']], pista: 'Alguno se lee en fila, renglón tras renglón. Busca los que se leen saltando.' }, 'El horario y la tabla se leen saltando de casilla en casilla.')],
    ],
    despues: [
      ['Más difícil: lo que la tabla no dice',
        xpMira('hoja', 'Un paso más: una tabla muestra **cuánto**, pero no siempre **por qué**. La trampa es leer una causa que no está.', { letras: ['tabla', 'a', 'b', 'c'], piezas: [DIS.pz('tabla', ['Enero y abril en el barrio', 'Sombrillas vendidas, enero: 100', 'Sombrillas vendidas, abril: 300', 'Gripas en el colegio, enero: 10', 'Gripas en el colegio, abril: 30'], { n: 4 }), null, null, null], paras: [['Sombrillas vendidas: enero 100, abril 300. Gripas en el colegio: enero 10, abril 30.'], ['En abril se vendió el triple de sombrillas.'], ['Las sombrillas causan gripa.'], ['En abril llovió más.']] }, [
          ['La tabla da cuatro números.', { luz: [0] }],
          ['La a solo lee los números: está bien.', { luz: [1], nota: { 1: 'lo dice' } }],
          ['La b inventa una causa: suben juntas, pero eso no prueba nada.', { luz: [2], tacha: [2], nota: { 2: 'causa inventada' } }],
          ['La c puede ser cierta, pero la tabla no habla de lluvia.', { luz: [3], tacha: [3], nota: { 3: 'no está' } }],
          ['Que dos cosas suban juntas no dice que una cause la otra.', {}],
        ], 'Lee lo que muestran los números; la causa y lo que no aparece, no.'),
        xpHaz('hoja', 'Mira la infografía de la biblioteca. Subraya lo que **sí** dice.', { modo: 'toca', figura: DIS.fig('barras', ['Visitas a la biblioteca', 'Lunes: 20', 'Sábado: 80'], 'Dos barras: la del sábado es mucho más larga que la del lunes.', { v: [20, 80], c: ['gris', 'bien'] }), letras: ['A', 'B', 'C'], meta: [0], paras: [['El sábado fueron cuatro veces más personas.'], ['El sábado la gente lee más libros.'], ['Los lunes la biblioteca está cerrada.']], pista: 'Esa opción va más allá de los números. Busca la que solo los compara.' }, '80 es cuatro veces 20: eso es todo lo que dice.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Según la tabla, es correcto afirmar que…». Compara con el **total**, no solo con el número grande.', { letras: ['tabla', 'A', 'B', 'C', 'D'], piezas: [DIS.pz('tabla', ['¿Cómo llegas al colegio?', 'Grado 6 (40 estudiantes): 20 a pie', 'Grado 11 (100 estudiantes): 30 a pie'], { n: 2 }), null, null, null, null], paras: [['¿Cómo llegas al colegio? Grado 6 (40 estudiantes): 20 a pie. Grado 11 (100 estudiantes): 30 a pie.'], ['En grado 11 caminan más, porque son 30.'], ['En grado 6 camina la mitad; en grado 11, menos de un tercio.'], ['Los de grado 11 son perezosos.'], ['Nadie en grado 11 llega en bus.']] }, [
        ['La pregunta: ¿qué es correcto afirmar según la tabla?', { luz: [0] }],
        ['A mira el número grande y olvida el total: trampa.', { luz: [1], nota: { 1: 'sin total' } }],
        ['C es una opinión que la tabla no da.', { luz: [3], nota: { 3: 'opinión' } }],
        ['D usa «nadie»: la tabla no habla del bus.', { luz: [4], nota: { 4: 'no está' } }],
        ['B compara cada número con su total: 20 de 40 y 30 de 100.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'En una tabla, compara cada cantidad con su total y no leas lo que no aparece.'),
      xpHaz('hoja', 'Según la tabla, ¿qué es correcto?', { modo: 'toca', figura: DIS.fig('tabla', ['Casas sin luz', 'Barrio A (50 casas): 10 sin luz', 'Barrio B (20 casas): 8 sin luz'], 'Tabla de dos barrios, con sus casas y cuántas están sin luz.', { n: 2 }), letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['A está peor, porque son 10 casas.'], ['B está peor: 4 de cada 10 casas no tienen luz.'], ['En B la luz es más cara.'], ['Todas las casas de A tienen luz.']], pista: 'Esa opción olvida el total o dice algo que la tabla no trae. Saca la parte de cada barrio.' }, '10 de 50 son 2 de cada 10; 8 de 20 son 4 de cada 10.')],
    cierre: 'En un texto discontinuo, mira qué hace cada parte, compara con el total y no leas causas que no están.',
  });

  xpAmplia('icf-lc-discontinuo-2', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: cómo se lee un cómic',
        xpMira('hoja', 'Antes de las palabras difíciles: un **cómic** cuenta con dibujos en cuadros, las **viñetas**. Se leen de izquierda a derecha y de arriba abajo.', { letras: ['1', '2', '3'], piezas: [DIS.vi('lluvia'), DIS.vi('botas'), DIS.vi('charco')], paras: [['Viñeta 1: una niña mira la lluvia por la ventana.'], ['Viñeta 2: busca sus botas debajo de la cama.'], ['Viñeta 3: salta en un charco, feliz.']] }, [
          ['En la lección de voces viste que un texto puede tener varias voces.', {}],
          ['En un cómic, cada cuadro es una viñeta.', { luz: [0], nota: { 0: 'viñeta' } }],
          ['Se leen en orden, como los renglones.', { luz: [0, 1, 2] }],
          ['El orden cuenta una historia: mira, busca, salta.', { luz: [1, 2], nota: { 1: 'luego', 2: 'al final' } }],
          ['Las voces de los personajes van en globos; el narrador, en recuadros.', {}],
        ], 'Viñeta: cada cuadro. Globos: las voces de los personajes. Recuadro: el narrador.'),
        xpHaz('hoja', 'Pon al margen qué es cada elemento del cómic.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['globo', 'viñeta', 'recuadro'], meta: [1, 0, 2], paras: [['El cuadro donde está dibujada una escena.'], ['El espacio donde va lo que dice un personaje.'], ['La caja donde habla el narrador.']], pista: 'Alguno no va ahí: ¿dibujo, voz del personaje o voz del narrador?' }, 'Viñeta para la escena, globo para el personaje, recuadro para el narrador.')],
    ],
    despues: [
      ['Más difícil: la ironía de la caricatura',
        xpMira('hoja', 'Un paso más: una **caricatura** critica con humor. Muchas usan **ironía**: dicen lo contrario de lo que muestran.', { piezas: [DIS.vi('alcalde'), DIS.pz('globo', ['¡Nuestras vías son un ejemplo!'], { g: 'liso', c: '#33415f', calvo: true }), DIS.pz('globo', ['Inauguración de obras'], { g: 'cartela' })], paras: [['Dibujo: una calle llena de huecos y un carro hundido hasta el techo.'], ['Globo del alcalde: «¡Nuestras vías son un ejemplo!».'], ['Recuadro: «Inauguración de obras».']] }, [
          ['El dibujo muestra un desastre.', { luz: [0], nota: { 0: 'lo que se ve' } }],
          ['El globo dice que todo está perfecto.', { luz: [1], nota: { 1: 'lo que dice' } }],
          ['El choque entre lo que se ve y lo que se dice es la ironía.', { luz: [0, 1] }],
          ['La caricatura no elogia al alcalde: lo critica.', { luz: [1] }],
          ['Trampa: creer que el autor piensa lo que dice el personaje.', {}],
        ], 'Ironía: lo dicho choca con lo mostrado. El autor critica; no comparte la frase del personaje.'),
        xpHaz('hoja', 'Mira la caricatura. Subraya lo que critica.', { modo: 'toca', figura: DIS.fig('vineta', ['¡Qué agua tan pura!'], 'Un pez con tapabocas habla en medio de un río lleno de basura.', { esc: 'rio-pez', g: ['liso:centro'] }), letras: ['A', 'B', 'C'], meta: [1], paras: [['Que los peces usen tapabocas.'], ['La contaminación del río.'], ['Que el agua esté limpia.']], pista: 'Compara lo que dice el pez con lo que se ve en el dibujo.' }, 'El pez dice lo contrario de lo que se ve: es ironía.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En la viñeta, la frase del personaje…» o «¿qué critica la caricatura?». Separa la voz del personaje de la del autor.', { letras: ['viñeta', 'A', 'B', 'C', 'D'], piezas: [DIS.vi('bolsas', ['liso:der'], ['Yo sí cuido el planeta: traje mi termo.']), null, null, null, null], paras: [['Un señor carga diez bolsas plásticas. Globo: «Yo sí cuido el planeta: traje mi termo».'], ['El señor cuida el planeta, como él dice.'], ['Critica a quien dice cuidar el planeta y no lo hace.'], ['Los termos dañan el planeta.'], ['El autor vende bolsas plásticas.']] }, [
        ['La pregunta: ¿qué critica la caricatura?', { luz: [0] }],
        ['A le cree al personaje: confunde su voz con la del autor.', { luz: [1], nota: { 1: 'cree al personaje' } }],
        ['C toma una palabra del dibujo y le cambia el sentido.', { luz: [3], nota: { 3: 'misma palabra' } }],
        ['D inventa algo sobre el autor.', { luz: [4], nota: { 4: 'no está' } }],
        ['B ve el choque entre las bolsas y lo que dice.', { luz: [2], nota: { 2: 'ironía' } }],
      ], 'En un cómic, compara lo que dice el personaje con lo que muestra el dibujo.'),
      xpHaz('hoja', 'Mira la viñeta del hospital. ¿Qué expresa?', { modo: 'toca', figura: DIS.fig('vineta', ['Atención cinco estrellas.'], 'Pacientes en el piso del pasillo de un hospital; el gerente, sonriente, habla en un globo.', { esc: 'hospital', g: ['liso:der'] }), letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El hospital atiende muy bien.'], ['Una crítica a la mala atención del hospital.'], ['El gerente es médico.'], ['Todos los hospitales del país son malos.']], pista: 'Esa opción le cree al personaje o generaliza. Compara el globo con el dibujo.' }, 'Lo que dice el gerente choca con lo que se ve: es una crítica.')],
    cierre: 'En un cómic, lee las viñetas en orden, separa la voz del personaje de la del autor y busca la ironía.',
  });

  xpAmplia('icf-lc-discontinuo-3', {
    conecta: 'icf-lc-discontinuo-1',
    desde: [
      ['Desde cero: una página con muchas piezas',
        xpMira('dibujo', 'Antes de las palabras difíciles: una página de periódico mezcla **piezas**: titular, foto y texto. Cada una aporta algo.', { dib: pagina, v: {}, alto: 200 }, [
          ['En la lección de infografías viste que cada parte responde algo distinto.', {}],
          ['El titular resume la noticia en pocas palabras.', { t: 1 }],
          ['La foto deja ver lo que pasó.', { t: 1, f: 1 }],
          ['El texto explica con detalle y da los datos.', { t: 1, f: 1, c: 1 }],
          ['Juntas forman un texto mixto: parte continua y parte discontinua.', { t: 1, f: 1, c: 1 }],
        ], 'Un texto mixto junta piezas en fila (el texto) y piezas sueltas (titular, foto, tabla).'),
        xpHaz('hoja', 'Pon al margen la pieza que responde cada pregunta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['la foto', 'el titular', 'la tabla'], meta: [1, 2, 0], paras: [['¿Qué pasó, en pocas palabras?'], ['¿Cuántos hubo cada año?'], ['¿Cómo se veía el lugar?']], pista: 'Alguna no va ahí: ¿resume, cuenta o muestra?' }, 'El titular resume, la tabla cuenta y la foto muestra.')],
    ],
    despues: [
      ['Más difícil: la foto que no prueba',
        xpMira('hoja', 'Un paso más: una foto muestra **un momento y un lugar**. No prueba lo que pasa en todas partes ni todo el tiempo.', { letras: ['pieza', 'a', 'b', 'c'], piezas: [DIS.pz('foto', ['Domingo en el barrio Las Flores'], { esc: 'cancha' }), null, null, null], paras: [['Foto: una cancha llena de niños jugando. Pie: «Domingo en el barrio Las Flores».'], ['Ese domingo había niños jugando en esa cancha.'], ['En la ciudad los niños juegan mucho.'], ['La cancha siempre está llena.']] }, [
          ['La foto muestra un domingo, en un barrio.', { luz: [0], nota: { 0: 'un momento' } }],
          ['La a se queda en lo que se ve.', { luz: [1], nota: { 1: 'alcanza' } }],
          ['La b salta de un barrio a toda la ciudad.', { luz: [2], tacha: [2], nota: { 2: 'generaliza' } }],
          ['La c salta de un día a siempre.', { luz: [3], tacha: [3], nota: { 3: 'absoluto' } }],
          ['El pie de foto dice el cuándo y el dónde: úsalo.', { luz: [0] }],
        ], 'Una foto vale para su momento y su lugar; lo demás dice de más.'),
        xpHaz('hoja', 'Mira la foto y su pie. **Tacha** las dos que dicen de más.', { modo: 'tacha', figura: DIS.fig('foto', ['Ruta 12, martes a las 3 de la tarde'], 'Foto de un bus vacío en la calle.', { esc: 'bus' }), letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Nadie usa la ruta 12.'], ['Ese martes, a esa hora, el bus iba vacío.'], ['Los buses de la ciudad andan vacíos.']], pista: 'Alguna de las tachadas se queda en lo que muestra la foto.' }, '«Nadie» y «los buses de la ciudad» van más allá de una foto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «De la noticia y la gráfica se puede concluir…». La buena **cabe en todas las piezas** a la vez.', { letras: ['piezas', 'A', 'B', 'C', 'D'], piezas: [DIS.pz('grupo', [], { partes: [DIS.pz('titular', ['Más turistas en el pueblo']), DIS.pz('barras', ['Turistas al año', 'Antes: 2 000', 'Ahora: 5 000'], { v: [2000, 5000], c: ['gris', 'bien'] }), DIS.pz('voz', ['Vendo más, pero el arriendo se me duplicó, dice una vendedora.'])] }), null, null, null, null], paras: [['Titular: «Más turistas en el pueblo». Gráfica: de 2 000 a 5 000 turistas en un año. Una vendedora: «Vendo más, pero el arriendo se me duplicó».'], ['A todos en el pueblo les fue mejor.'], ['La vendedora vende menos que antes.'], ['Llegaron más turistas, aunque no todo fue ganancia.'], ['Los turistas subieron el arriendo a propósito.']] }, [
        ['La pregunta: ¿qué se concluye de las tres piezas juntas?', { luz: [0] }],
        ['A choca con la voz de la vendedora: generaliza.', { luz: [1], nota: { 1: 'generaliza' } }],
        ['B dice lo contrario de lo que ella cuenta.', { luz: [2], nota: { 2: 'al revés' } }],
        ['D inventa una intención que nadie mencionó.', { luz: [4], nota: { 4: 'no está' } }],
        ['C cabe en el titular, en la gráfica y en la voz.', { luz: [3], nota: { 3: 'cabe en todo' } }],
      ], 'Prueba cada conclusión contra cada pieza: si una la contradice, descártala.'),
      xpHaz('hoja', 'Mira el titular, la foto y la voz. ¿Qué se concluye?', { modo: 'toca', figura: [DIS.fig('titular', ['El parque se renovó'], 'Titular de periódico en letras grandes.'), DIS.fig('foto', [], 'Foto del parque con juegos nuevos; a un lado, un abuelo de pie con bastón.', { esc: 'parque-nuevo' }), DIS.fig('voz', ['Quitaron las bancas y no tengo dónde sentarme, dice un abuelo.'], 'El abuelo habla en un globo.', { cara: 'triste' })], letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El parque quedó perfecto para todos.'], ['Hubo cambios que no sirvieron a todos.'], ['Al abuelo no le gustan los parques.'], ['El parque sigue igual.']], pista: 'Esa opción choca con alguna pieza. Pruébala con el titular, la foto y la voz.' }, 'Hay juegos nuevos, pero el abuelo perdió su banca.')],
    cierre: 'En un texto mixto, pregunta qué aporta cada pieza y escoge la conclusión que cabe en todas.',
  });
}
;
//#archivo js/explora-icf-lc-7.js
// Preicfes · Lectura Crítica, mundo 7 «Evaluar un Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-evalua-1', [
  ['Lo que se da por hecho',
    xpMira('hoja', 'Empecemos por la idea: un **supuesto** no se escribe, pero la idea lo necesita.', { letras: ['idea', 'a', 'b', 'c'], paras: [['Hay que poner más buses para que la gente deje el carro.'], ['Si hay más buses, la gente los usará.'], ['Los buses son grandes.'], ['La gente deja el carro por gusto.']] }, [
      ['Esta es la idea escrita.', { luz: [0], nota: { 0: 'lo dice' } }],
      ['Si esto no fuera cierto, la idea se cae.', { luz: [1], nota: { 1: 'lo supone' } }],
      ['Esto es cierto, pero la idea no lo necesita.', { luz: [2], tacha: [2] }],
      ['Esto tampoco hace falta para que funcione.', { luz: [3], tacha: [3] }],
      ['La prueba: niégalo y mira si la idea aguanta.', { luz: [0, 1] }],
    ], 'Supuesto: si lo niegas, la idea se cae.'),
    xpHaz('hoja', '«Regalen libros y los niños leerán más». Subraya el **supuesto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los libros son de papel.'], ['Los niños no leen porque no tienen libros.'], ['Los niños son pequeños.']], pista: 'Niega cada uno y mira cuál tumba la idea.' }, 'Si no leyeran por otra razón, regalar no bastaría.')],
  ['Para qué escribe',
    xpMira('hoja', 'Segunda idea: la **intención** es lo que el autor busca en ti.', { paras: [['«Vuelva a mirar su plato antes de botarlo».'], ['«En 2020 se botaron mil toneladas».'], ['«Ese plato lo sembró alguien como su abuelo».']] }, [
      ['Aquí invita a hacer algo.', { luz: [0], nota: { 0: 'mover a actuar' } }],
      ['Aquí informa con un dato.', { luz: [1], nota: { 1: 'informar' } }],
      ['Aquí busca que sientas.', { luz: [2], nota: { 2: 'conmover' } }],
      ['Todo junto: que no desperdicies comida.', { luz: [0, 1, 2] }],
      ['La intención es del texto completo, no de una frase.', {}],
    ], 'Pregunta qué haría un lector convencido.'),
    xpHaz('hoja', 'Un texto cuenta tres accidentes y termina: «¿Y usted, se abrochó?». Subraya la intención.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Narrar historias tristes'], ['Vender carros'], ['Que el lector use el cinturón']], pista: 'Mira a quién va dirigida la última pregunta.' }, 'Los relatos sirven para mover al lector.')],
  ['Recursos y honestidad',
    xpMira('hoja', 'Tercera idea: mira **con qué** convence y si **reconoce límites**.', { paras: [['Una anécdota de su vecina'], ['Una ironía: «claro, la culpa es del perro»'], ['«No sé si fue por eso»']] }, [
      ['La anécdota muestra un caso, no prueba todos.', { luz: [0], nota: { 0: 'muestra' } }],
      ['La ironía critica diciendo lo contrario.', { luz: [1], nota: { 1: 'critica' } }],
      ['Reconocer una duda da confianza.', { luz: [2], nota: { 2: 'honesto' } }],
      ['Quien nunca duda merece más revisión.', {}],
      ['El recurso no hace verdadera la idea.', { luz: [0, 1] }],
    ], 'Caso, ironía, duda: cada recurso tiene su efecto.'),
    xpHaz('hoja', 'Subraya la frase que **reconoce un límite**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Está probado sin discusión.'], ['Puede que influyera también el clima.'], ['Todos lo saben.']], pista: 'Busca la que deja una duda.' }, '«Puede que» admite otra explicación.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Desde que cerramos la ventana nadie se resfrió. La ventana era la culpable». Subraya el supuesto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Nada más cambió en ese tiempo.'], ['La ventana era de vidrio.'], ['Hacía calor.']], pista: 'Si otra cosa hubiera cambiado, ¿seguiría siendo la ventana?' }, 'Si cambió algo más, la ventana podría no ser la causa.')],
], 'Busca lo que supone, para qué escribe y con qué convence.');

xpLec('icf-lc-evalua-2', [
  ['¿Alcanza para decir eso?',
    xpMira('hoja', 'Empecemos por la idea: un enunciado es válido si su **respaldo alcanza**.', { letras: ['dato', 'a', 'b'], paras: [['12 personas tomaron té y 9 durmieron mejor.'], ['El té hace dormir a todo el mundo.'], ['En ese grupo, la mayoría durmió mejor.']] }, [
      ['Este es el respaldo: doce personas.', { luz: [0] }],
      ['«Todo el mundo» va mucho más allá.', { luz: [1], tacha: [1], nota: { 1: 'dice de más' } }],
      ['Esto es justo lo que se vio.', { luz: [2], nota: { 2: 'alcanza' } }],
      ['Y falta comparar con quien no tomó té.', { luz: [0] }],
      ['Pregunta: ¿cuántos, quiénes y comparados con qué?', {}],
    ], 'Cuántos, quiénes y comparados con qué.'),
    xpHaz('hoja', 'Se probó un champú en 8 amigas del fabricante. Subraya lo que **sí** se puede decir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Sirve para todas las mujeres.'], ['Es el mejor del mercado.'], ['Esas ocho personas dieron su opinión.']], pista: 'Busca lo que no va más allá de las ocho.' }, 'Pocas y elegidas: no alcanza para más.')],
  ['Trampas con nombre',
    xpMira('hoja', 'Segunda idea: hay **trampas** que parecen razones.', { paras: [['«Siempre se ha hecho así».'], ['«¿Qué va a saber ese muchacho?».'], ['«Si no es blanco, es negro».'], ['«Lo natural no daña».']] }, [
      ['La costumbre no prueba que sea bueno.', { luz: [0], nota: { 0: 'costumbre' } }],
      ['Atacar a quien habla no responde la idea.', { luz: [1], nota: { 1: 'ataque' } }],
      ['Hay más de dos opciones.', { luz: [2], nota: { 2: 'falsa elección' } }],
      ['El veneno de víbora es natural.', { luz: [3], nota: { 3: 'generaliza' } }],
      ['Con nombre se reconocen más rápido.', {}],
    ], 'Costumbre, ataque, falsa elección y generalización.'),
    xpHaz('hoja', 'Pon al margen la trampa de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ataque', 'costumbre', 'falsa elección'], meta: [1, 2, 0], paras: [['Mi abuelo lo hacía y vivió noventa.'], ['O compras este celular o te quedas atrás.'], ['Usted ni siquiera terminó el colegio.']], pista: 'Alguna no va ahí: ¿mira al pasado, deja dos salidas o ataca a alguien?' }, 'Pasado, dos salidas y ataque.')],
  ['¿Quién habla?',
    xpMira('hoja', 'Tercera idea: revisa más a quien **tiene un interés**.', { letras: ['1', '2', '3'], paras: [['Vendedor: «Nuestro colchón cura la espalda».'], ['Estudio: «Se probó en 30; no se comparó».'], ['Letra gris: «Resultados pueden variar».']] }, [
      ['Quien vende gana si le crees.', { luz: [0], nota: { 0: 'interés' } }],
      ['Quien investiga dice sus límites.', { luz: [1], nota: { 1: 'límites' } }],
      ['La letra gris confiesa lo que la grande calla.', { luz: [2], nota: { 2: 'confiesa' } }],
      ['Tener interés no es mentir, pero exige revisar.', { luz: [0] }],
      ['Busca otra voz sin ese interés.', {}],
    ], 'Interés, límites y letra pequeña.'),
    xpHaz('hoja', 'Subraya la fuente que conviene revisar con **más** cuidado sobre una bebida.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La empresa que la fabrica'], ['Una nutricionista sin relación con ella'], ['Un estudio con grupo de comparación']], pista: '¿Quién gana si le creen?' }, 'La empresa tiene interés en que se venda.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nadie ha probado que no funcione; entonces funciona». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ataca a una persona.'], ['Que no se haya refutado no lo prueba.'], ['Usa la costumbre.']], pista: 'No tener prueba en contra no es tener prueba a favor.' }, 'La falta de prueba no es una prueba.')],
], 'Mide el respaldo, nombra la trampa y mira quién habla.');

xpLec('icf-lc-evalua-3', [
  ['Valores',
    xpMira('hoja', 'Empecemos por la idea: detrás de una postura hay un **valor**.', { letras: ['1', '2', '3'], paras: [['«Primero los que llegaron primero».'], ['«Primero los que más lo necesitan».'], ['«Que cada uno decida».']] }, [
      ['Aquí se valora el orden de llegada.', { luz: [0], nota: { 0: 'orden' } }],
      ['Aquí se valora la necesidad.', { luz: [1], nota: { 1: 'solidaridad' } }],
      ['Aquí, la libertad de cada quien.', { luz: [2], nota: { 2: 'libertad' } }],
      ['Nadie dijo la palabra: se nota en lo que pide.', {}],
      ['Dos personas pueden valorar cosas distintas sin mentir.', { luz: [0, 1] }],
    ], 'Mira qué pone primero: ese es su valor.'),
    xpHaz('hoja', '«Que paguen más los que más ganan». Subraya el valor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Libertad individual'], ['Justicia en el reparto'], ['Respeto a la tradición']], pista: '¿Qué quiere igualar?' }, 'Busca que la carga se reparta según lo que se tiene.')],
  ['Imágenes que delatan',
    xpMira('hoja', 'Segunda idea: una **comparación** muestra cómo se ve el mundo.', { paras: [['«La escuela es una fábrica».'], ['«La escuela es un jardín».'], ['«La escuela es una cancha».']] }, [
      ['Fábrica: produce cosas iguales.', { luz: [0], nota: { 0: 'resultados' } }],
      ['Jardín: cada uno crece a su paso.', { luz: [1], nota: { 1: 'cuidado' } }],
      ['Cancha: alguien gana y alguien pierde.', { luz: [2], nota: { 2: 'competencia' } }],
      ['La misma escuela, tres miradas.', { luz: [0, 1, 2] }],
      ['Pregunta qué destaca y qué esconde la imagen.', {}],
    ], 'La imagen destaca algo y esconde lo demás.'),
    xpHaz('hoja', '«El bosque es un banco de madera». Subraya lo que **esconde** esa imagen.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que se puede vender'], ['Que tiene madera'], ['Que es hogar de seres vivos']], pista: 'Un banco guarda algo para gastar: ¿qué queda por fuera?' }, 'Lo muestra como dinero y calla la vida.')],
  ['Acuerdos y choques',
    xpMira('hoja', 'Tercera idea: dos textos pueden **coincidir** en un hecho y **chocar** en lo que proponen.', { paras: [['Uno: «Hubo injusticia. Pongan una placa».'], ['Otro: «Hubo injusticia. Quiten el busto».'], ['Coinciden en el hecho.'], ['Chocan en la salida.']] }, [
      ['El primero reconoce algo y propone.', { luz: [0] }],
      ['El segundo reconoce lo mismo.', { luz: [1] }],
      ['Ninguno niega el hecho.', { luz: [2], nota: { 2: 'acuerdo' } }],
      ['La diferencia está en qué hacer.', { luz: [3], nota: { 3: 'choque' } }],
      ['Antes de decir que se oponen, busca en qué están de acuerdo.', {}],
    ], 'Separa el hecho, el valor y la propuesta.'),
    xpHaz('hoja', 'Uno: «Hay ruido; multen». Otro: «Hay ruido; eduquen». Subraya en qué **coinciden**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['En que hay un problema'], ['En multar'], ['En educar']], pista: 'Mira la primera parte de cada frase.' }, 'Los dos ven el ruido; difieren en la salida.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Esos edificios viejos son arrugas: se ven mal, pero cuentan quién eres». Subraya lo que valora.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo nuevo'], ['La memoria de la ciudad'], ['El ahorro']], pista: '¿Qué dice que cuentan las arrugas?' }, 'Compara lo viejo con lo que cuenta la propia historia.')],
], 'Qué pone primero, qué imagen usa y en qué coincide con otros.');
;
//#archivo js/explora-icf-lc-7-pasos.js
// Preicfes · Lectura Crítica, mundo 7 «Evaluar un Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): supuesto, enunciado
// válido, muestra, valor y visión del mundo desde cero; luego supuesto frente a premisa, la muestra que no representa, la palabra que
// delata una mirada y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-evalua-1', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: lo que se da por hecho',
        xpMira('hoja', 'Antes de las palabras difíciles: al hablar damos cosas **por hecho**. Si digo «lleva sombrilla», doy por hecho que va a llover.', { paras: [['«Lleva sombrilla».'], ['Lo que se da por hecho: va a llover.'], ['«Apúrate, que cierran».'], ['Lo que se da por hecho: el lugar cierra pronto.']] }, [
          ['En la lección de tesis viste que una tesis se apoya en razones.', {}],
          ['Algunas razones no se escriben: se dan por hechas.', {}],
          ['Nadie dijo «va a llover», pero el consejo lo necesita.', { luz: [0, 1], nota: { 1: 'supuesto' } }],
          ['Aquí tampoco se dice la hora, pero se supone que es pronto.', { luz: [2, 3], nota: { 3: 'supuesto' } }],
          ['Eso que se da por hecho y no se escribe es un supuesto.', {}],
        ], 'Supuesto: una idea que no se escribe, pero que la frase necesita para tener sentido.'),
        xpHaz('hoja', '«Ponte la chaqueta, que vamos a la finca de la abuela en el páramo». Subraya lo que se **supone**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La finca es grande.'], ['Allá hace frío.'], ['La chaqueta es azul.']], pista: 'Pregunta por qué alguien diría eso: ¿qué tiene que ser cierto?' }, 'Sin frío, el consejo de la chaqueta no tendría sentido.')],
    ],
    despues: [
      ['Más difícil: supuesto frente a premisa',
        xpMira('hoja', 'Un paso más: el supuesto **no está escrito**. Si la opción ya aparece en el texto, no es el supuesto: es una premisa.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El colegio debe tener psicóloga, porque muchos estudiantes están tristes.'], ['Muchos estudiantes están tristes.'], ['Una psicóloga puede ayudar a quien está triste.'], ['Las psicólogas ganan poco.']] }, [
          ['Arriba está el argumento completo.', { luz: [0] }],
          ['La a ya está escrita: es la premisa, no el supuesto.', { luz: [1], nota: { 1: 'premisa' } }],
          ['La b no está escrita, y sin ella la idea no tiene sentido.', { luz: [2], nota: { 2: 'supuesto' } }],
          ['Niégala: si no ayudara, ¿para qué pedirla?', { luz: [2] }],
          ['La c no hace falta para que la idea funcione.', { luz: [3], tacha: [3], nota: { 3: 'no hace falta' } }],
        ], 'El supuesto no está escrito; la premisa sí. Niega la opción: si la idea se cae, era el supuesto.'),
        xpHaz('hoja', '«Hay que poner más policías en la plaza, porque ahí roban mucho». Subraya el **supuesto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['En la plaza roban mucho.'], ['Con más policías robarían menos.'], ['La plaza es bonita.']], pista: 'Esa ya está escrita o no hace falta. Niega cada una y mira cuál tumba la idea.' }, 'Si más policías no cambiaran nada, la propuesta se caería.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «El autor da por sentado que…». La trampa es la opción que **ya está escrita** o la que es cierta pero no hace falta.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Para que los jóvenes lean más, la biblioteca debe prestar libros por celular».'], ['La biblioteca tiene libros.'], ['Los jóvenes usan el celular y leerían en él.'], ['Los jóvenes deben leer más.'], ['Todos los jóvenes odian los libros de papel.']] }, [
        ['La pregunta: ¿qué da por sentado el autor?', { luz: [0] }],
        ['A es cierta, pero no es lo que la propuesta necesita.', { luz: [1], nota: { 1: 'no hace falta' } }],
        ['C ya está escrita: es la meta del texto.', { luz: [3], nota: { 3: 'ya está' } }],
        ['D exagera con «todos» y «odian».', { luz: [4], nota: { 4: 'absoluto' } }],
        ['B: si no leyeran en el celular, la propuesta se cae.', { luz: [2], nota: { 2: 'supuesto' } }],
      ], 'Niega cada opción: la que tumba la idea es el supuesto.'),
      xpHaz('hoja', '«Si el colegio vende fruta en la tienda, los estudiantes comerán más sano». ¿Qué da por sentado el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['La tienda del colegio es pequeña.'], ['Todos los estudiantes odian la fruta.'], ['El colegio tiene tienda.'], ['Si hay fruta a la venta, los estudiantes la comprarán.']], pista: 'Esa opción no hace falta, exagera o ya está escrita. Niega cada una: ¿cuál tumba la idea?' }, 'Si nadie la comprara, vender fruta no cambiaría nada.')],
    cierre: 'Busca lo que el texto da por hecho, para qué escribe y con qué recursos convence.',
  });

  xpAmplia('icf-lc-evalua-2', {
    conecta: 'icf-lc-argumento-2',
    desde: [
      ['Desde cero: qué es un enunciado válido',
        xpMira('hoja', 'Antes de las palabras difíciles: un **enunciado** es una frase que afirma algo. Es **válido** si lo que lo sostiene alcanza.', { paras: [['Enunciado: «Esta panadería hace el mejor pan del barrio».'], ['Respaldo 1: «Me gusta».'], ['Respaldo 2: «Diez vecinos probaron el pan de las cinco panaderías del barrio y ganó esta».']] }, [
          ['En la lección de fortalecer y debilitar viste que unas razones pesan más.', {}],
          ['Este es el enunciado: afirma algo.', { luz: [0], nota: { 0: 'enunciado' } }],
          ['«Me gusta» es un gusto: no alcanza para decir «el mejor».', { luz: [1], nota: { 1: 'no alcanza' } }],
          ['Comparar todas con varios vecinos sí se acerca.', { luz: [2], nota: { 2: 'alcanza más' } }],
          ['Válido no es lo mismo que cierto: es bien sostenido.', {}],
        ], 'Un enunciado es válido cuando su respaldo alcanza para lo que afirma.'),
        xpHaz('hoja', 'Enunciado: «El río más largo del país es el Magdalena». Subraya el respaldo que **alcanza**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo dijo un amigo.'], ['Un mapa oficial compara el largo de todos los ríos del país.'], ['Es un río muy famoso.']], pista: 'Ese respaldo es un rumor o una fama. Busca el que compara.' }, 'Para decir «el más largo» hay que comparar con todos.')],
    ],
    despues: [
      ['Más difícil: la muestra que no representa',
        xpMira('hoja', 'Un paso más: para hablar de **todos**, los que se preguntan deben parecerse a todos. Si no, la **muestra** no representa.', { paras: [['Se preguntó a 200 personas a la salida de un gimnasio.'], ['El 90 % dijo hacer ejercicio cada semana.'], ['Titular: «Casi todo el país hace ejercicio».']] }, [
          ['Muestra: el grupo al que se le pregunta.', { luz: [0], nota: { 0: 'muestra' } }],
          ['¿Dónde se preguntó? A la salida de un gimnasio.', { luz: [0] }],
          ['Ahí casi todos hacen ejercicio: el resultado era de esperar.', { luz: [1] }],
          ['El titular salta de ese grupo a todo el país.', { luz: [2], tacha: [2], nota: { 2: 'no representa' } }],
          ['Pregunta siempre a quién se preguntó y dónde.', {}],
        ], 'Una muestra representa si se parece al grupo completo; si no, la conclusión dice de más.'),
        xpHaz('hoja', 'Una encuesta hecha en un concierto de rock concluye que el rock es la música favorita de la ciudad. Subraya el problema.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hubo muchas preguntas.'], ['Solo se preguntó a gente que ya escogió ir al rock.'], ['El rock es ruidoso.']], pista: '¿A quién le preguntaron, y se parece a toda la ciudad?' }, 'Quien va a un concierto de rock no representa a toda la ciudad.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Por qué el enunciado no es válido?». Mira **cuántos**, **quiénes** y con qué se comparó.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Un estudiante usó una aplicación de inglés un mes y subió su nota. Concluye: «La aplicación mejora el inglés de cualquiera».'], ['Porque las aplicaciones son caras.'], ['Porque un solo caso no alcanza para hablar de cualquiera.'], ['Porque el inglés es difícil.'], ['Porque el estudiante mintió.']] }, [
        ['La pregunta: ¿por qué la conclusión no es válida?', { luz: [0] }],
        ['A habla del precio: no toca el respaldo.', { luz: [1], nota: { 1: 'no pesa' } }],
        ['C es una opinión sobre el inglés, no sobre la prueba.', { luz: [3], nota: { 3: 'no pesa' } }],
        ['D acusa sin pruebas: el texto no dice que mintiera.', { luz: [4], nota: { 4: 'no está' } }],
        ['B: de un solo caso no se salta a cualquiera.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Un enunciado no es válido si dice de más: pocos casos, muestra rara o sin comparar.'),
      xpHaz('hoja', '«En mi cuadra, tres familias compraron perro y están más felices. Tener perro hace feliz a toda familia». ¿Por qué no es válido?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque los perros comen mucho.'], ['Porque tres familias de una cuadra no alcanzan para toda familia.'], ['Porque las familias mienten.'], ['Porque los gatos son mejores.']], pista: 'Esa razón no toca el respaldo. Mira cuántos casos hay y a quiénes se aplica la conclusión.' }, 'Tres casos de una cuadra no sostienen un «toda familia».')],
    cierre: 'Mide el respaldo: cuántos, quiénes y comparados con qué. Si no alcanza, el enunciado dice de más.',
  });

  xpAmplia('icf-lc-evalua-3', {
    conecta: 'icf-lc-evalua-1',
    desde: [
      ['Desde cero: qué es un valor',
        xpMira('hoja', 'Antes de las palabras difíciles: un **valor** es algo que una persona considera importante: la salud, la familia, la libertad, el dinero.', { paras: [['Ana rechazó un trabajo mejor pagado para cuidar a su mamá.'], ['Pedro cambió de trabajo porque le pagaban el doble.']] }, [
          ['En la lección de supuestos viste que no todo se escribe.', {}],
          ['Los valores casi nunca se escriben: se notan en lo que se elige.', {}],
          ['Ana pone primero a su familia.', { luz: [0], nota: { 0: 'la familia' } }],
          ['Pedro pone primero el ingreso.', { luz: [1], nota: { 1: 'el dinero' } }],
          ['Ninguno miente: valoran cosas distintas.', { luz: [0, 1] }],
        ], 'Valor: lo que alguien pone primero. Se descubre mirando lo que elige.'),
        xpHaz('hoja', '«Prefiero un barrio con árboles, aunque quede lejos del trabajo». Subraya el valor que pone primero.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La cercanía'], ['La naturaleza'], ['El ahorro']], pista: '¿Qué escoge, aunque le cueste otra cosa?' }, 'Acepta quedar lejos con tal de tener árboles.')],
    ],
    despues: [
      ['Más difícil: la palabra que delata una mirada',
        xpMira('hoja', 'Un paso más: una sola palabra puede delatar cómo ve el mundo el autor: su **visión del mundo**.', { paras: [['Uno: «El gasto en bibliotecas es muy alto».'], ['Otro: «La inversión en bibliotecas es muy alta».']] }, [
          ['Los dos hablan de la misma plata.', { luz: [0, 1] }],
          ['«Gasto» hace pensar en plata que se va.', { luz: [0], nota: { 0: 'se pierde' } }],
          ['«Inversión» hace pensar en plata que vuelve con ganancia.', { luz: [1], nota: { 1: 'da fruto' } }],
          ['El primero ve las bibliotecas como una carga.', { luz: [0] }],
          ['El segundo, como algo que deja beneficios.', { luz: [1] }],
        ], 'La palabra escogida delata la visión del mundo: qué ve el autor como carga y qué como valor.'),
        xpHaz('hoja', 'Pon al margen cómo ve cada uno a los vendedores del andén.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['como un problema', 'como trabajadores'], meta: [0, 1], paras: [['«Los invasores del andén volvieron».'], ['«Los vendedores volvieron a su sitio de trabajo».']], pista: 'Alguno no va ahí: mira qué palabra usa cada uno para nombrarlos.' }, '«Invasores» los ve como problema; «sitio de trabajo», como trabajadores.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué valor defiende el autor?». La trampa es un valor bonito que el texto **no** pone primero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Construir el estadio en el humedal sería un error. Las aves y el agua que guarda ese lugar no se reponen con ninguna obra».'], ['La diversión de los hinchas.'], ['La protección de la naturaleza.'], ['El progreso económico de la ciudad.'], ['La justicia entre ricos y pobres.']] }, [
        ['La pregunta: ¿qué valor defiende el autor?', { luz: [0] }],
        ['A habla del estadio, pero el autor no la defiende.', { luz: [1], nota: { 1: 'no la pone primero' } }],
        ['C es lo que el autor está dispuesto a dejar de lado.', { luz: [3], nota: { 3: 'lo deja de lado' } }],
        ['D es un valor importante, pero el texto no habla de eso.', { luz: [4], nota: { 4: 'no está' } }],
        ['B: lo que no se repone es lo que más le importa.', { luz: [2], nota: { 2: 'su valor' } }],
      ], 'El valor del autor es lo que prefiere cuando hay que escoger. Un valor bonito ajeno al texto es trampa.'),
      xpHaz('hoja', '«No quiero que mi hijo sea el mejor del salón; quiero que ayude al que se queda atrás». ¿Qué valor defiende el autor?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['La competencia'], ['La solidaridad'], ['La obediencia'], ['La riqueza']], pista: 'Esa opción es lo que el autor deja en segundo lugar o algo que no menciona.' }, 'Ayudar al que se queda atrás vale más que ganar.')],
    cierre: 'Mira qué pone primero el autor, qué palabras escoge y en qué coincide o choca con otros.',
  });
}
;
//#archivo js/explora-icf-lc-8.js
// Preicfes · Lectura Crítica, mundo 8 «Comparar Textos» (Explora, escena «hoja»). Parejas cortas propias.
xpLec('icf-lc-comparar-1', [
  ['Lo que comparten',
    xpMira('hoja', 'Empecemos por la idea: primero busca qué **comparten** dos textos.', { letras: ['1', '2', 'sí', 'no'], paras: [['Las bicicletas reducen el ruido y el humo.'], ['Mi bicicleta cruje, pero me lleva.'], ['Los dos hablan de bicicletas.'], ['Los dos hablan del humo.']] }, [
      ['El primero informa un efecto.', { luz: [0] }],
      ['El segundo cuenta algo personal.', { luz: [1] }],
      ['El tema es común.', { luz: [0, 1, 2], nota: { 2: 'vale en los dos' } }],
      ['El humo solo está en uno.', { luz: [3], tacha: [3] }],
      ['Para decir «los dos», debe estar en los dos.', {}],
    ], '«Los dos» exige encontrarlo en cada uno.'),
    xpHaz('hoja', 'T1: «Leer en voz alta une a la familia». T2: «Mi papá leía y todos callábamos». Subraya lo que vale en **los dos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Leer es obligatorio.'], ['Leer en voz alta reúne a la gente.'], ['El papá lee mal.']], pista: 'Busca la idea que puedas señalar en ambos.' }, 'Uno lo afirma y el otro lo muestra.')],
  ['Propósito y tono',
    xpMira('hoja', 'Segunda idea: el mismo tema puede tener **otro propósito** y **otro tono**.', { paras: [['«Hierva el agua cinco minutos».'], ['«Esa agua, dice mi tía, tiene más bichos que el circo».'], ['«El 30 % de los pozos no es potable».']] }, [
      ['Aquí se dan instrucciones.', { luz: [0], nota: { 0: 'instruir' } }],
      ['Aquí, en cambio, se bromea.', { luz: [1], nota: { 1: 'humor' } }],
      ['Aquí se informa con un dato.', { luz: [2], nota: { 2: 'informar' } }],
      ['Las tres hablan del agua.', { luz: [0, 1, 2] }],
      ['Pregunta qué busca cada uno en ti.', {}],
    ], 'Instruir, informar, divertir, convencer, conmover.'),
    xpHaz('hoja', 'Pon al margen el propósito de cada texto sobre un volcán.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['advertir', 'informar', 'conmover'], meta: [1, 2, 0], paras: [['Mide 5 321 metros y está activo.'], ['Abuela, tu casa quedó debajo de la ceniza.'], ['Si oye la sirena, salga de inmediato.']], pista: 'Alguna no va ahí: ¿da datos, hace sentir o avisa?' }, 'Datos, emoción y aviso.')],
  ['Cómo se relacionan',
    xpMira('hoja', 'Tercera idea: un texto puede **ejemplificar**, **ampliar**, **matizar** o **contradecir** a otro.', { letras: ['T1', 'a', 'b', 'c'], paras: [['Caminar hace bien.'], ['Doña Inés camina y ya no usa bastón.'], ['Caminar hace bien, salvo con calor extremo.'], ['Caminar no sirve para nada.']] }, [
      ['Esta es la idea del primero.', { luz: [0] }],
      ['Un caso la muestra.', { luz: [1], nota: { 1: 'ejemplifica' } }],
      ['Una condición la limita.', { luz: [2], nota: { 2: 'matiza' } }],
      ['Y esta la niega.', { luz: [3], nota: { 3: 'contradice' } }],
      ['Matizar no es contradecir: pone un límite.', { luz: [2] }],
    ], 'Ejemplifica, amplía, matiza o contradice.'),
    xpHaz('hoja', 'T1: «Las redes informan rápido». T2: «Rápido no siempre es cierto: verifique». Subraya la relación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['T2 ejemplifica a T1.'], ['T2 matiza a T1.'], ['T2 repite a T1.']], pista: '¿Niega que informen rápido o le pone un límite?' }, 'No lo niega: agrega una condición.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'T1: «El mural cubre una pared rota». T2: «Pintar no arregla grietas». Subraya lo que T2 le **objetaría** a T1.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que taparla no resuelve el daño'], ['Que los murales son feos'], ['Que no hay paredes rotas']], pista: 'Usa la idea de T2 sobre lo que cuenta T1.' }, 'Cubrir no es reparar.')],
], 'Qué comparten, qué busca cada uno y cómo se relacionan.');

xpLec('icf-lc-comparar-2', [
  ['La tesis de cada uno',
    xpMira('hoja', 'Empecemos por la idea: di en una frase **qué propone** cada uno.', { letras: ['T1', 'T2', 'mal', 'bien'], paras: [['Cierren la pista: hace ruido.'], ['No la cierren: pónganle horario.'], ['T1 habla de ruido y T2 de horas.'], ['T1 pide cerrar; T2, regular.']] }, [
      ['El primero propone cerrar.', { luz: [0], nota: { 0: 'cerrar' } }],
      ['El segundo, poner horario.', { luz: [1], nota: { 1: 'regular' } }],
      ['Esto nombra temas, no tesis.', { luz: [2], tacha: [2] }],
      ['Esto sí compara lo que proponen.', { luz: [3], nota: { 3: 'compara tesis' } }],
      ['El ruido lo reconocen los dos.', { luz: [0, 1] }],
    ], 'Tesis contra tesis, no tema contra tema.'),
    xpHaz('hoja', 'T1: «Más tareas, más disciplina». T2: «Más juego, más curiosidad». Subraya la mejor comparación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los dos hablan de niños.'], ['T1 es largo y T2 corto.'], ['T1 valora la disciplina y T2, la curiosidad.']], pista: 'Busca la que dice qué defiende cada uno.' }, 'Compara lo que cada uno pone primero.')],
  ['Cómo responde',
    xpMira('hoja', 'Segunda idea: un texto puede **conceder**, **refutar** o **atacar**.', { paras: [['«Es cierto que cuesta».'], ['«Pero ahorra en dos años».'], ['«Usted qué va a saber».'], ['«Su propio dato dice seis años».']] }, [
      ['Reconoce algo del otro.', { luz: [0], nota: { 0: 'concede' } }],
      ['Y responde con una razón.', { luz: [1], nota: { 1: 'refuta' } }],
      ['Esto habla de la persona.', { luz: [2], tacha: [2], nota: { 2: 'ataca' } }],
      ['Esto usa el dato del otro.', { luz: [3], nota: { 3: 'usa su dato' } }],
      ['Usar el dato del otro suele ser lo más fuerte.', { luz: [3] }],
    ], 'Conceder, refutar, atacar o usar su propio dato.'),
    xpHaz('hoja', 'Pon al margen qué hace cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['refuta', 'ataca', 'concede'], meta: [2, 0, 1], paras: [['Tiene razón en que es lejos.'], ['Pero el bus llega en diez minutos.'], ['Usted siempre se queja.']], pista: 'Alguna no va ahí: ¿acepta, responde o habla de la persona?' }, 'Acepta, responde y habla de la persona.')],
  ['Lo que nadie contestó',
    xpMira('hoja', 'Tercera idea: mira qué argumento **quedó sin respuesta**.', { letras: ['A1', 'A2', 'B'], paras: [['A: la obra da empleo.'], ['A: y acorta el viaje.'], ['B: el viaje se acorta solo seis años.']] }, [
      ['A dio dos razones.', { luz: [0, 1] }],
      ['B respondió la del viaje.', { luz: [2, 1], nota: { 1: 'respondida' } }],
      ['La del empleo sigue en pie.', { luz: [0], nota: { 0: 'sin respuesta' } }],
      ['Eso no prueba que A tenga razón en todo.', {}],
      ['Pero señala qué le falta a B.', { luz: [0] }],
    ], 'Pon cada razón con su respuesta: mira cuál quedó sola.'),
    xpHaz('hoja', 'A: «El perro cuida y acompaña». B: «Una alarma cuida igual». Subraya lo que B **no** respondió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que cuida'], ['Que acompaña'], ['Que ladra']], pista: 'Empareja cada razón con su respuesta.' }, 'La alarma no acompaña: esa razón quedó en pie.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'T1: «El zoológico educa: vienen mil niños». T2: «Vienen, comen helado y se van». Subraya qué hace T2.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Acepta el dato y niega lo que T1 concluye.'], ['Niega que vengan niños.'], ['Apoya la conclusión de T1.']], pista: '¿Discute que vengan o que aprendan?' }, 'Reconoce que vienen, pero no que eso eduque.')],
], 'Tesis, respuesta y lo que quedó sin contestar.');
;
//#archivo js/explora-icf-lc-8-pasos.js
// Preicfes · Lectura Crítica, mundo 8 «Comparar Textos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): comparar, propósito y
// postura desde cero; luego ampliar frente a ejemplificar, qué le respondería un autor al otro y las trampas del examen (matizar no
// es contradecir, invertir las posturas, darle a uno la idea del otro). Parejas breves propias.
{
  xpAmplia('icf-lc-comparar-1', {
    conecta: 'icf-lc-evalua-3',
    desde: [
      ['Desde cero: leer dos textos a la vez',
        xpMira('hoja', 'Antes de las palabras difíciles: comparar dos textos es como comparar dos fotos del mismo sitio: qué se repite y qué cambia.', { letras: ['T1', 'T2'], paras: [['«La plaza de mercado abre a las cinco y vende frutas de la región».'], ['«Desde niña voy a la plaza con mi abuela; huele a guayaba y a café».']] }, [
          ['En la lección de valores viste que dos textos pueden coincidir y chocar.', {}],
          ['Primero busca el tema: los dos hablan de la plaza.', { luz: [0, 1], nota: { 0: 'la plaza', 1: 'la plaza' } }],
          ['T1 informa: horarios y productos.', { luz: [0], nota: { 0: 'informa' } }],
          ['T2 cuenta un recuerdo: olores y la abuela.', { luz: [1], nota: { 1: 'recuerda' } }],
          ['Mismo tema, distinto propósito: eso ya es comparar.', {}],
        ], 'Comparar es buscar el tema común y ver qué hace distinto cada texto.'),
        xpHaz('hoja', 'T1: «El café colombiano se vende en muchos países». T2: «El tinto de mi papá a las cinco despierta la casa». Subraya lo que comparten.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Hablan del café.'], ['Dan cifras.'], ['Hablan del papá.']], pista: 'Esa solo está en uno. Busca lo que puedas señalar en los dos.' }, 'El café está en los dos; el papá, solo en uno.')],
    ],
    despues: [
      ['Más difícil: ampliar o ejemplificar',
        xpMira('hoja', 'Un paso más: cuando dos textos van del mismo lado, mira si el segundo **muestra un caso** o **agrega algo nuevo**.', { letras: ['T1', 'a', 'b', 'c'], paras: [['«Caminar media hora al día protege el corazón».'], ['«Mi tío camina cada mañana y su médico lo felicitó».'], ['«Además, caminar mejora el ánimo».'], ['«Caminar media hora es bueno para el corazón».']] }, [
          ['Arriba está la idea de T1.', { luz: [0] }],
          ['La a es un caso de lo que dice T1: ejemplifica.', { luz: [1], nota: { 1: 'ejemplifica' } }],
          ['La b suma un beneficio nuevo: amplía.', { luz: [2], nota: { 2: 'amplía' } }],
          ['La c solo repite T1 con otras palabras.', { luz: [3], nota: { 3: 'repite' } }],
          ['Ninguna contradice: todas van del mismo lado.', { luz: [1, 2, 3] }],
        ], 'Ejemplificar: un caso de lo mismo. Ampliar: algo nuevo del mismo lado. Repetir: lo mismo dicho distinto.'),
        xpHaz('hoja', 'T1: «Leer en voz alta mejora la pronunciación». Pon al margen qué hace cada texto con T1.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['repite', 'ejemplifica', 'amplía'], meta: [1, 2, 0], paras: [['«Mi hija lee cuentos en voz alta y ya no se traba».'], ['«Además, leer en voz alta ayuda a recordar».'], ['«Leer en voz alta hace que uno pronuncie mejor».']], pista: 'Alguno no va ahí: ¿es un caso, algo nuevo o lo mismo?' }, 'La hija es un caso, recordar es algo nuevo y la última repite.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué relación hay entre el texto 1 y el texto 2?». Las trampas confunden **matizar** con contradecir.', { letras: ['textos', 'A', 'B', 'C', 'D'], paras: [['T1: «Las vacunas protegen a los niños». T2: «Las vacunas protegen, pero hay que ponerlas a tiempo».'], ['T2 contradice a T1.'], ['T2 matiza a T1: le agrega una condición.'], ['T2 repite a T1.'], ['T2 no habla del mismo tema.']] }, [
        ['La pregunta: ¿qué relación hay entre T1 y T2?', { luz: [0] }],
        ['A falla: T2 no niega que las vacunas protejan.', { luz: [1], nota: { 1: 'no niega' } }],
        ['C falla: T2 agrega algo que T1 no dice.', { luz: [3], nota: { 3: 'agrega' } }],
        ['D falla: los dos hablan de vacunas.', { luz: [4], nota: { 4: 'mismo tema' } }],
        ['B: «pero hay que…» pone una condición. Eso es matizar.', { luz: [2], nota: { 2: 'matiza' } }],
      ], 'Contradecir niega; matizar acepta y pone un límite; ampliar agrega; ejemplificar muestra un caso.'),
      xpHaz('hoja', 'T1: «El reciclaje reduce la basura». T2: «En mi conjunto separamos todo y el camión ya lleva la mitad de bolsas». ¿Qué relación hay?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['T2 contradice a T1.'], ['T2 matiza a T1.'], ['T2 da un caso que ejemplifica a T1.'], ['T2 cambia de tema.']], pista: 'Esa relación no encaja: ¿T2 niega, pone un límite o muestra un caso?' }, 'El conjunto es un caso de lo que dice T1.')],
    cierre: 'Busca el tema común, el propósito de cada uno y si uno ejemplifica, amplía, matiza o contradice al otro.',
  });

  xpAmplia('icf-lc-comparar-2', {
    conecta: 'icf-lc-comparar-1',
    desde: [
      ['Desde cero: qué es una postura',
        xpMira('hoja', 'Antes de las palabras difíciles: una **postura** es el lado en que se pone alguien frente a un asunto: a favor, en contra o con condiciones.', { paras: [['Asunto: ¿uniforme obligatorio en el colegio?'], ['Laura: «Sí, así nadie se fija en la ropa».'], ['Tomás: «No, cada uno debe vestirse como quiera».'], ['Sara: «Sí, pero solo para las salidas».']] }, [
          ['En la lección de dos textos viste que uno puede matizar al otro.', {}],
          ['Este es el asunto que se discute.', { luz: [0], nota: { 0: 'asunto' } }],
          ['Laura está a favor y da su razón.', { luz: [1], nota: { 1: 'a favor' } }],
          ['Tomás está en contra.', { luz: [2], nota: { 2: 'en contra' } }],
          ['Sara acepta, con una condición: matiza.', { luz: [3], nota: { 3: 'con condición' } }],
          ['Cada postura tiene su tesis y sus razones.', {}],
        ], 'Postura: el lado de cada uno frente al asunto. Puede ser a favor, en contra o con condiciones.'),
        xpHaz('hoja', 'Asunto: ¿cerrar la calle los sábados para el mercado? Pon al margen la postura de cada voz.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['con condición', 'en contra', 'a favor'], meta: [2, 0, 1], paras: [['«Sí, se mueve la economía».'], ['«Sí, pero solo hasta mediodía».'], ['«No, la ambulancia no podría pasar».']], pista: 'Alguno no va ahí: busca «sí», «sí, pero» y «no».' }, '«Sí» apoya, «sí, pero» pone condición y «no» se opone.')],
    ],
    despues: [
      ['Más difícil: qué le respondería uno al otro',
        xpMira('hoja', 'Un paso más: a veces hay que imaginar **qué le diría** un autor al otro. Usa la idea del primero contra lo que dice el segundo.', { letras: ['T1', 'T2', 'a', 'b'], paras: [['«Hay que construir más vías para acabar el trancón».'], ['«Más vías atraen más carros; el trancón vuelve».'], ['T2 le diría a T1: las vías nuevas se llenarán pronto.'], ['T2 le diría a T1: hay que hacer vías más anchas.']] }, [
          ['T1 propone una salida: más vías.', { luz: [0], nota: { 0: 'propone' } }],
          ['T2 da una razón que choca con esa salida.', { luz: [1], nota: { 1: 'su idea' } }],
          ['La a usa la idea de T2 contra la propuesta de T1.', { luz: [2], nota: { 2: 'responde' } }],
          ['La b le da la razón a T1: invierte la postura de T2.', { luz: [3], tacha: [3], nota: { 3: 'al revés' } }],
          ['Primero di la tesis de cada uno; después, cómo chocan.', {}],
        ], 'Para saber qué respondería un autor, aplica su idea a lo que propone el otro.'),
        xpHaz('hoja', 'T1: «Multar a quien bote basura limpiará el río». T2: «La gente bota basura porque el camión no pasa». ¿Qué le diría T2 a T1?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Que sin camión, las multas no bastan.'], ['Que las multas deben ser más altas.'], ['Que el río es muy largo.']], pista: 'Esa respuesta no usa la idea de T2. ¿Qué dice T2 que causa la basura?' }, 'Si la causa es el camión, multar no resuelve el problema.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿En qué coinciden los dos autores?» o «¿qué diría el autor 2 del autor 1?». Hay trampas que invierten las posturas.', { letras: ['textos', 'A', 'B', 'C', 'D'], paras: [['T1: «El festival del río debe cancelarse: deja toneladas de basura». T2: «La basura es un problema, sí; pongamos canecas en vez de cancelarlo».'], ['Los dos quieren cancelar el festival.'], ['Coinciden en que hay un problema de basura, no en la salida.'], ['T2 niega que haya basura.'], ['T1 propone poner canecas.']] }, [
        ['La pregunta: ¿en qué coinciden y en qué no?', { luz: [0] }],
        ['A invierte la postura de T2: él no quiere cancelar.', { luz: [1], nota: { 1: 'invierte' } }],
        ['C contradice el «sí» de T2: él acepta el problema.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D le da a T1 la propuesta de T2.', { luz: [4], nota: { 4: 'cambia el dueño' } }],
        ['B separa el hecho común de las salidas distintas.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Separa en cada texto el hecho, la postura y la salida: así ves en qué coinciden y en qué chocan.'),
      xpHaz('hoja', 'T1: «Madrugar a entrenar forma el carácter». T2: «Forma el carácter, sí, pero entrenar cansado causa lesiones». ¿En qué coinciden?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['En que hay que madrugar.'], ['En que entrenar puede formar el carácter.'], ['En que entrenar siempre causa lesiones.'], ['En que el carácter no importa.']], pista: 'Esa opción le da a uno la idea del otro o exagera. Busca lo que aceptan los dos.' }, 'El «sí» de T2 acepta lo del carácter; difieren en lo demás.')],
    cierre: 'Di la tesis de cada uno, cómo responde el otro y qué quedó sin contestar.',
  });
}
;
//#archivo js/explora-icf-sc.js
// Preicfes · Sociales y Ciudadanas, mundo 1 «Constitución y Estado» (Explora, escena «hoja»). Casos cortos propios.
xpLec('icf-sc-constitucion-1', [
  ['Estado social de derecho',
    xpMira('hoja', 'Empecemos por la idea: el artículo 1 dice que Colombia es un Estado **social** y **de derecho**.', { paras: [['Un gobernador quiere cerrar una emisora que lo critica.'], ['Ninguna ley se lo permite.'], ['En un pueblo no hay agua potable.'], ['El Estado tiene que buscar cómo llevarla.']] }, [
      ['El gobernador quiere hacer su voluntad.', { luz: [0] }],
      ['No puede: todos, también él, están bajo la ley.', { luz: [0, 1], nota: { 1: 'de derecho' } }],
      ['Ahora otro caso: falta algo básico para vivir.', { luz: [2] }],
      ['No basta con no estorbar: el Estado debe garantizarlo.', { luz: [2, 3], nota: { 3: 'social' } }],
      ['De derecho pone límites; social pone deberes.', {}],
    ], 'De derecho: todos bajo la ley. Social: el Estado garantiza vida digna.'),
    xpHaz('hoja', 'Pon al margen qué parte de la definición se ve en cada caso.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['social', 'de derecho'], meta: [1, 0], paras: [['Una ministra debe obedecer un fallo.'], ['Se crea un subsidio para ancianos pobres.']], pista: 'Pregunta si el caso pone un límite al poder o atiende una necesidad.' }, 'Obedecer el fallo es un límite; el subsidio, un deber social.')],
  ['Tres ramas',
    xpMira('hoja', 'Segunda idea: el poder se **divide** para que nadie lo tenga todo.', { paras: [['El Congreso aprueba una ley de bosques.'], ['El presidente la hace cumplir.'], ['Un juez resuelve la pelea por un bosque.']] }, [
      ['Hacer las leyes: rama legislativa.', { luz: [0], nota: { 0: 'legislativa' } }],
      ['Gobernar y hacerlas cumplir: rama ejecutiva.', { luz: [1], nota: { 1: 'ejecutiva' } }],
      ['Resolver conflictos según la ley: rama judicial.', { luz: [2], nota: { 2: 'judicial' } }],
      ['Gobernadores y alcaldes también son de la ejecutiva.', { luz: [1] }],
      ['Si uno hiciera las tres cosas, nadie podría frenarlo.', {}],
    ], 'Legislativa hace leyes, ejecutiva gobierna, judicial decide conflictos.'),
    xpHaz('hoja', 'Pon al margen la rama de cada uno.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['judicial', 'legislativa', 'ejecutiva'], meta: [2, 0, 1], paras: [['Una alcaldesa abre un centro de salud.'], ['Un magistrado niega una demanda.'], ['Una senadora propone una ley.']], pista: 'Mira el verbo: ¿gobierna, decide un conflicto o propone leyes?' }, 'El verbo de cada oración dice la rama.')],
  ['Los que vigilan',
    xpMira('hoja', 'Tercera idea: fuera de las ramas hay **órganos de control** que vigilan.', { paras: [['¿Se gastó bien el dinero público?'], ['¿Un funcionario incumplió su deber?'], ['¿Quién ayuda a un ciudadano a reclamar?']] }, [
      ['La Contraloría sigue el dinero público.', { luz: [0], nota: { 0: 'Contraloría' } }],
      ['La Procuraduría investiga la conducta de los funcionarios.', { luz: [1], nota: { 1: 'Procuraduría' } }],
      ['La Defensoría y las personerías acompañan al ciudadano.', { luz: [2], nota: { 2: 'Defensoría' } }],
      ['No hacen leyes ni gobiernan: vigilan a quienes lo hacen.', {}],
      ['Dinero, conducta y derechos: tres preguntas distintas.', { luz: [0, 1, 2] }],
    ], 'Contraloría: dinero. Procuraduría: conducta. Defensoría: derechos.'),
    xpHaz('hoja', 'Subraya el caso que le toca a la **Contraloría**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un inspector maltrata a una usuaria.'], ['Se pagó una cancha que no existe.'], ['Una vecina no sabe cómo pedir una cita.']], pista: 'Busca el caso donde se siguió mal el rastro del dinero.' }, 'El rastro del dinero público es de la Contraloría.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Un alcalde quiere contratar una obra sin permiso del concejo. Subraya la **mejor** razón para impedirlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['La obra es fea.'], ['El concejo es más popular.'], ['Nadie debe decidir solo sobre el dinero público.']], pista: 'Esa es un gusto o una comparación. Busca la razón que habla de repartir el poder.' }, 'La división del poder es lo que está en juego.')],
], 'Todos bajo la ley, con deberes sociales, poder dividido y alguien que vigile.');

xpLec('icf-sc-constitucion-2', [
  ['¿De quién es el derecho?',
    xpMira('hoja', 'Empecemos por la idea: antes de escoger la herramienta, mira **de quién** es el derecho.', { paras: [['A Luis no le entregan su medicina.'], ['Le niegan la matrícula por su religión.'], ['Una fábrica envenena el aire del barrio.'], ['Privatizan el andén de una calle.']] }, [
      ['La salud y la vida de una persona: derecho fundamental.', { luz: [0], nota: { 0: 'fundamental' } }],
      ['La igualdad y la educación también.', { luz: [1], nota: { 1: 'fundamental' } }],
      ['El aire es de todos a la vez: derecho colectivo.', { luz: [2], nota: { 2: 'colectivo' } }],
      ['El espacio público también es de todos.', { luz: [3], nota: { 3: 'colectivo' } }],
      ['Si al resolverlo ganan todos por igual, es colectivo.', {}],
    ], 'Fundamental: de cada persona. Colectivo: de todos a la vez.'),
    xpHaz('hoja', 'Subraya los **dos** casos de derechos colectivos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 3], paras: [['Talan el único bosque del municipio.'], ['A Eva la despiden por enfermarse.'], ['Detienen a Iván sin orden.'], ['Cierran la plaza para un negocio.']], pista: 'Alguno le pasa a una sola persona. Busca lo que es de todos.' }, 'El bosque y la plaza son de todos.')],
  ['Las herramientas',
    xpMira('hoja', 'Segunda idea: cada problema tiene su **mecanismo**.', { paras: [['Pedir una respuesta a una autoridad.'], ['Proteger un derecho fundamental.'], ['Proteger un derecho colectivo.'], ['Exigir que se cumpla una norma.'], ['Defender la libertad de un detenido.']] }, [
      ['Para pedir respuesta: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
      ['Para lo fundamental: acción de tutela.', { luz: [1], nota: { 1: 'tutela' } }],
      ['Para lo de todos: acción popular.', { luz: [2], nota: { 2: 'popular' } }],
      ['Si la norma existe y la ignoran: acción de cumplimiento.', { luz: [3], nota: { 3: 'cumplimiento' } }],
      ['Si alguien está preso ilegalmente: habeas corpus.', { luz: [4], nota: { 4: 'habeas corpus' } }],
    ], 'Respuesta, derecho fundamental, derecho de todos, norma o libertad.'),
    xpHaz('hoja', 'Pon al margen el mecanismo de cada caso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['acción popular', 'derecho de petición', 'tutela'], meta: [2, 0, 1], paras: [['Le niegan una operación urgente.'], ['Botan escombros en la laguna.'], ['Quiere saber cuánto costó una obra.']], pista: 'Pregunta si es de una persona, de todos o si solo busca una respuesta.' }, 'Vida de alguien, laguna de todos y una pregunta.')],
  ['La tutela y su condición',
    xpMira('hoja', 'Tercera idea: la tutela es rápida, pero **no sirve para todo**.', { paras: [['La pone cualquier persona, sin abogado.'], ['El juez decide en diez días como máximo.'], ['Procede si no hay otro medio eficaz.'], ['O para evitar un daño que no se puede reparar.']] }, [
      ['La puede poner cualquiera: no necesita abogado.', { luz: [0], nota: { 0: 'quién' } }],
      ['Y el juez la decide en diez días, a lo sumo.', { luz: [1], nota: { 1: 'cuándo' } }],
      ['Pero solo si no hay otro camino eficaz.', { luz: [2], nota: { 2: 'condición' } }],
      ['O si el daño no da espera y hay que actuar ya.', { luz: [3] }],
      ['Cobrar una deuda, por ejemplo, tiene otro camino.', {}],
    ], 'Tutela: derecho fundamental en juego y ningún otro medio eficaz.'),
    xpHaz('hoja', '**Tacha** los dos casos en los que la tutela **no** es el camino.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Le suspenden una quimioterapia.'], ['Un amigo no le paga un préstamo.'], ['El vecino le vendió un carro dañado.'], ['No dejan entrar a un niño al colegio por su pelo.']], pista: 'Alguna de las tachadas toca la vida, la salud o la igualdad.' }, 'Deudas y compras tienen otros jueces y otros caminos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Una ley ordena publicar los contratos y la alcaldía no lo hace. Subraya el mecanismo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Habeas corpus'], ['Acción de tutela'], ['Acción de cumplimiento'], ['Derecho al voto']], pista: 'Ya hay una norma: lo que falta no es un derecho nuevo.' }, 'La norma existe; se exige que se cumpla.')],
], 'De quién es el derecho, qué se reclama y si hay otro camino: ahí sale la herramienta.');
;
//#archivo js/explora-icf-sc-pasos.js
// Preicfes · Sociales y Ciudadanas, mundo 1 «Constitución y Estado», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  // Plaza de una ciudad: capitolio, la Constitución en papel viejo y gente; v elige qué aparece.
  const plaza = v => X.foto((v.cap ? X.edificio(262, 166, 120, 'capitolio') : '') +
    (v.doc ? X.documento(14, 14, 132, 92, ['Art. 1: Estado social', 'Art. 113: ramas'], { titulo: 'Constitución', sello: '1991' }) : '') +
    (v.gente ? X.persona(56, 178, 0.8, '#3f6fb5') + X.persona(96, 180, 0.85, '#3f9b6a') + X.persona(172, 178, 0.82, '#b5493f', v.cartel ? { cartel: v.cartel } : {}) : '') +
    (v.r ? X.rot(170, 194, v.r, 'oscuro') : ''), 204, 'ciudad');
  // Un hospital, una persona que reclama y la carta con que reclama.
  const reclamo = v => X.foto((v.hosp ? X.edificio(250, 166, 130, 'hospital') : '') +
    (v.pers ? X.persona(120, 180, 0.9, '#7a4fb5', v.cartel ? { cartel: v.cartel } : {}) : '') +
    (v.doc ? X.documento(12, 18, 96, 84, ['Señores:', 'pido mi', 'medicina.'], { titulo: 'Carta' }) : '') +
    (v.r ? X.rot(170, 194, v.r, 'oscuro') : ''), 204, 'ciudad');

  xpAmplia('icf-sc-constitucion-1', {
    conecta: 'icf-sc-bases-3',
    desde: [
      ['Desde cero: el Estado y su Constitución',
        xpMira('dibujo', 'Antes de las palabras difíciles: un **Estado** es un país organizado, y la **Constitución**, su reglamento más alto.', { dib: plaza, v: {}, alto: 204 }, [
          ['En la lección anterior viste que un Estado junta territorio, gente y autoridades.', { cap: 1 }],
          ['La gente vive en el territorio y elige a muchas de esas autoridades.', { cap: 1, gente: 1 }],
          ['Las reglas más altas del país están escritas en un papel: la Constitución.', { cap: 1, gente: 1, doc: 1 }],
          ['La de Colombia es de 1991 y reemplazó a la de 1886.', { cap: 1, gente: 1, doc: 1, r: 'Constitución de 1991' }],
          ['Es como el reglamento de un torneo: obliga a jugadores y también a árbitros.', { cap: 1, gente: 1, doc: 1, cartel: 'Reglas' }],
        ], 'Estado: territorio, gente y autoridades. Constitución: las reglas más altas, que obligan a todos.'),
        xpHaz('hoja', 'Subraya lo que la **Constitución** sí hace.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fija reglas que obligan a todos, también a los gobernantes.'], ['Dice cuál es el mejor equipo de fútbol del país.'], ['Cambia sola cada vez que llega un presidente nuevo.']], pista: 'Piensa en el reglamento del torneo: ¿a quién obliga y quién lo cambia a su antojo?' }, 'Las reglas más altas obligan a todos y no cambian al gusto de nadie.')],
    ],
    despues: [
      ['Más difícil: ramas y control en un mismo caso',
        xpMira('hoja', 'Un paso más: en un caso real aparecen **varios** actores a la vez, y cada uno hace solo su parte.', { paras: [['El Congreso aprueba dinero para computadores de colegios.'], ['El Ministerio firma el contrato y los reparte.'], ['La Contraloría encuentra que se pagaron caros.'], ['Un juez condena al contratista por fraude.']] }, [
          ['Primero se aprueba el gasto: eso lo hace la rama legislativa.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['Firmar y repartir es gobernar: rama ejecutiva.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['Revisar si el dinero rindió es del órgano de control.', { luz: [2], nota: { 2: 'control' } }],
          ['Castigar un delito lo decide un juez: rama judicial.', { luz: [3], nota: { 3: 'judicial' } }],
          ['Trampa común: creer que la Contraloría castiga delitos. Ella revisa el dinero.', { luz: [2] }],
        ], 'En un mismo caso, cada actor hace solo su parte: aprobar, ejecutar, vigilar o juzgar.'),
        xpHaz('hoja', 'Un gobernador firma un decreto que choca con una ley. Subraya quién puede **anularlo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La Contraloría, porque vigila el dinero.'], ['Un juez, porque decide si el decreto respeta las normas de arriba.'], ['Otro gobernador, porque tiene el mismo cargo.']], pista: 'Anular por chocar con una norma es resolver un conflicto según la ley. ¿Qué rama hace eso?' }, 'Decidir si una norma choca con otra es tarea de los jueces.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'El examen no pide recitar el artículo: te da una **propuesta** y pregunta qué principio se afecta.', { letras: ['A', 'B', 'C', 'D'], paras: [['La separación de poderes, porque el gobierno controlaría a los jueces.'], ['El Estado social, porque los jueces ganarían menos.'], ['La descentralización, porque hay jueces en las regiones.'], ['Ninguno, porque el presidente fue elegido por la mayoría.']] }, [
          ['La propuesta: el presidente nombra y retira jueces cuando quiera.', {}],
          ['Esta usa una palabra real, pero el sueldo no es lo que cambia. Trampa.', { luz: [1], nota: { 1: 'no responde' } }],
          ['Esta suena técnica y no tiene nada que ver con el caso.', { luz: [2], nota: { 2: 'fuera de tema' } }],
          ['Esta acepta todo por venir de la mayoría: ni ella está sobre la Constitución.', { luz: [3], nota: { 3: 'autoridad' } }],
          ['Si el que gobierna también manda a los jueces, nadie lo frena.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'Busca qué cambia de verdad en la propuesta y descarta lo que solo suena bien.'),
      xpHaz('hoja', 'Un concejo aprueba que el alcalde gaste sin rendir cuentas a nadie. Subraya lo que más se **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La rama judicial, porque los jueces trabajarían menos.'], ['La democracia, porque el concejo fue elegido.'], ['El control, porque nadie revisaría el gasto público.'], ['El Estado social, porque el alcalde ayuda a los pobres.']], pista: 'Pregunta qué deja de pasar si nadie pide cuentas del dinero. Una opción dice algo cierto que no responde.' }, 'Sin rendir cuentas, nadie vigila el dinero público.')],
    cierre: 'Estado bajo la ley y con deberes sociales; tres ramas que se reparten el poder y órganos que vigilan.',
  });

  xpAmplia('icf-sc-constitucion-2', {
    conecta: 'icf-sc-constitucion-1',
    desde: [
      ['Desde cero: qué es un derecho',
        xpMira('dibujo', 'Desde el principio: un **derecho** no es un favor. Es algo que te deben respetar o garantizar.', { dib: reclamo, v: {}, alto: 204 }, [
          ['En la lección de las ramas viste que todos, también el Estado, están bajo la ley.', { hosp: 1 }],
          ['Esa ley te reconoce derechos: cosas que te deben dar o respetar.', { hosp: 1 }],
          ['Si no te entregan la medicina que necesitas, se afecta tu derecho a la salud.', { hosp: 1, pers: 1 }],
          ['Un mecanismo es la herramienta para reclamarlo, como una carta o una demanda corta.', { hosp: 1, pers: 1, doc: 1 }],
          ['Es como la garantía de un celular: dice a dónde ir si algo falla.', { hosp: 1, pers: 1, doc: 1, cartel: 'Mi salud', r: 'derecho + mecanismo' }],
        ], 'Derecho: lo que te deben respetar o dar. Mecanismo: la herramienta para reclamarlo.'),
        xpHaz('hoja', 'Subraya lo que es un **derecho**, no un favor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Que el alcalde te salude en la calle.'], ['Estudiar la primaria gratis en un colegio del Estado.'], ['Que te inviten a la fiesta de la cuadra.']], pista: 'Un favor depende del gusto de otro. Busca lo que el Estado te debe aunque no le caigas bien.' }, 'La educación básica en colegios del Estado es un derecho, no un regalo.')],
    ],
    despues: [
      ['Más difícil: una herramienta lleva a otra',
        xpMira('hoja', 'Un paso más: a veces una herramienta **no funciona** y se pasa a otra.', { paras: [['Ana pide por escrito copia de su historia clínica.'], ['Pasan tres semanas y nadie le responde.'], ['Sin esa copia no le programan una cirugía.'], ['Pone una tutela por su derecho de petición y su salud.']] }, [
          ['Primero usa el derecho de petición: pide algo por escrito.', { luz: [0], nota: { 0: 'petición' } }],
          ['La ley da un plazo corto para responder, y ese plazo ya pasó.', { luz: [1], nota: { 1: 'sin respuesta' } }],
          ['Ahora, además, su salud está en riesgo.', { luz: [2] }],
          ['Que no respondan una petición viola un derecho fundamental: cabe la tutela.', { luz: [3], nota: { 3: 'tutela' } }],
          ['Trampa común: pensar que la petición y la tutela son lo mismo. Una pide; la otra protege.', {}],
        ], 'Si una petición no recibe respuesta, se puede pedir protección con una tutela.'),
        xpHaz('hoja', 'El ruido de una discoteca afecta a todo un barrio, y un bebé enfermo no puede dormir. Subraya la lectura **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Solo cabe el habeas corpus, porque nadie descansa.'], ['No hay mecanismo: el ruido no afecta ningún derecho.'], ['El ruido de todos va por acción popular; si la salud del bebé corre riesgo grave, cabe la tutela.']], pista: 'Hay dos problemas a la vez: uno es de todos y otro de una persona. ¿Cuál opción los separa?' }, 'Lo colectivo va por acción popular; el riesgo grave de una persona, por tutela.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Formato que sale mucho: **«Sí/No, porque…»**. Decide primero tú y luego mira la razón.', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque están en juego su educación y su igualdad, y no hay otro medio tan rápido.'], ['Sí, porque la tutela sirve para cualquier problema.'], ['No, porque solo los colombianos tienen derechos.'], ['No, porque primero debe poner una acción popular.']] }, [
          ['El caso: a Pedro le niegan un cupo escolar por ser extranjero. ¿Procede la tutela?', {}],
          ['Esta dice Sí, pero con una razón absoluta: la tutela no sirve para todo.', { luz: [1], nota: { 1: 'absoluto' } }],
          ['Esta es falsa: los extranjeros también tienen derechos en Colombia.', { luz: [2], nota: { 2: 'prejuicio' } }],
          ['Esta cambia la herramienta: la acción popular es para lo de todos.', { luz: [3], nota: { 3: 'herramienta' } }],
          ['Derecho fundamental en juego y sin otro camino eficaz: esa es la razón.', { luz: [0], nota: { 0: 'sirve' } }],
        ], 'En el Sí/No, la conclusión puede ser buena y la razón falsa: revisa las dos.'),
      xpHaz('hoja', 'Una empresa rellena el humedal de un barrio. Un vecino quiere frenarlo. Subraya el mecanismo y su razón.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Tutela, porque el humedal es propiedad del vecino.'], ['Habeas corpus, porque se están llevando algo.'], ['Acción popular, porque el humedal es un derecho colectivo.'], ['Derecho de petición, porque obliga a la empresa a parar.']], pista: 'Pregunta de quién es el humedal. Ojo: pedir información no obliga a nadie a detener una obra.' }, 'El ambiente es de todos: acción popular.')],
    cierre: 'Mira de quién es el derecho, qué se reclama y si hay otro camino: ahí sale la herramienta.',
  });
}
