// Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Escenas con un personaje, un lugar y un objeto que reacciona: torres de
// canastos en la finca, la chiva, la balanza de los promedios, la bolsa del premio, el camión del abono, la escalera de la deuda
// y las barras de la tienda. Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const mil = n => String(N(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DUE = ['fa', 'fg', 'ff', 'fo'];
  const gente = (K, x, y, cls = 'fo', s = 1) => K.c(x, y - 30 * s, 7 * s, cls) + K.r(x - 8 * s, y - 21 * s, 16 * s, 15 * s, cls, 6 * s) +
    K.l(x - 4 * s, y - 7 * s, x - 5 * s, y, 'la') + K.l(x + 4 * s, y - 7 * s, x + 5 * s, y, 'la');
  const casa = (K, x, y, cls = 'fc') => K.r(x - 16, y - 20, 32, 20, cls, 2) + K.p([[x - 20, y - 20], [x, y - 36], [x + 20, y - 20]], cls) + K.r(x - 4, y - 10, 8, 10, 'fn', 1);
  const pie = (K, v, y = 176) => K.t(170, 18, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');

  // ------------------------------------------------------------------------------------------------ escenas del promedio
  // Torres de canastos junto a quien las llenó. v { n, a…e: alturas, lv: nivel parejo (0 = no se ve), u: píxeles por unidad, t, r }
  const torres = (v, K) => {
    const hs = ['a', 'b', 'c', 'd', 'e'].slice(0, N(v.n) || 5).map(k => Math.max(0, v[k] || 0)), n = hs.length, u = v.u || 11, yb = 150, w = 34;
    const gap = (256 - n * w) / (n + 1);
    let s = pie(K, v) + K.l(56, yb, 332, yb, 'gr') + gente(K, 30, yb, 'fo');
    hs.forEach((h, i) => {
      const x = 66 + gap + i * (w + gap);
      s += K.r(x, yb - h * u, w, h * u, DUE[i % 4], 3);
      for (let j = 1; j < h - 0.05; j++) s += K.l(x, yb - j * u, x + w, yb - j * u, 'lm');
      s += h > 0.05 ? K.t(x + w / 2, yb - h * u - 6, K.sig(h), 's') : K.t(x + w / 2, yb - 6, '?', 's tf');
    });
    if (v.lv > 0.05) s += K.l(60, yb - v.lv * u, 332, yb - v.lv * u, 'lo d') + K.t(330, yb - v.lv * u + 14, `nivel ${K.sig(v.lv)}`, 's to', 'end');
    return s;
  };
  // Las notas de un boletín, de 0 a 5 (en décimas). v { n, a…e, m: meta en décimas (0 = no se ve), t, r }
  const notas = (v, K) => {
    const ks = ['a', 'b', 'c', 'd', 'e'].slice(0, N(v.n)), n = ks.length, yb = 140, H = 2, x0 = 170 - (n * 60 - 22) / 2;
    let s = pie(K, v) + K.r(30, 28, 280, 116, 'fc', 8) + K.l(40, yb, 300, yb, 'lm') + gente(K, 324, 150, 'fo', 0.8);
    ks.forEach((k, i) => {
      const x = x0 + i * 60, h = Math.max(0, v[k] || 0);
      s += K.r(x, yb - h * H, 38, h * H, h > 0.5 ? 'fa' : 'fn d', 3) + K.t(x + 19, yb - h * H - 6, h > 0.5 ? K.sig(h / 10) : '?', h > 0.5 ? 's' : 's tf');
      s += K.t(x + 19, 158, `${i + 1}.ª`, 's tm');
    });
    if (v.m > 0.5) s += K.l(36, yb - v.m * H, 304, yb - v.m * H, 'lo d') + K.t(304, yb - v.m * H - 5, `meta ${K.sig(v.m / 10)}`, 's to', 'end');
    return s;
  };
  // La chiva con sus pasajeros y alguien que espera en la parada. v { p: pasajeros, x: 0..1 el que espera, s: rótulo de la suma, t, r }
  const chiva = (v, K) => {
    let s = pie(K, v) + K.l(10, 152, 330, 152, 'gr') + K.r(22, 44, 262, 90, 'fc', 16) + K.r(22, 44, 262, 12, 'ff', 6);
    for (const i of rango(6)) {
      const x = 34 + i * 40;
      s += K.r(x, 62, 32, 30, 'fn', 4);
      if (i < N(v.p)) s += K.c(x + 16, 72, 7, DUE[i % 4]) + K.r(x + 8, 80, 16, 12, DUE[i % 4], 4);
    }
    s += K.c(70, 138, 13, 'fk') + K.c(236, 138, 13, 'fk') + K.t(150, 118, v.s || '', 's');
    s += K.r(298, 92, 26, 6, 'fk', 2) + K.l(311, 98, 311, 152, 'lm');   // la parada
    return s + K.f(v.x, gente(K, 300, 152, 'ff'));
  };
  // Notas que pesan: el ancho de cada rectángulo es su peso; el alto, la nota. v { p1, p2, n1, n2, e: 0..1 la línea final, pm, t, r }
  const pesan = (v, K) => {
    const yb = 146, H = 20, X = 40;
    let s = pie(K, v) + K.l(30, yb, 330, yb, 'lm') + gente(K, 20, yb, 'fo', 0.8), x = X;
    [[v.p1, v.n1, 'talleres'], [v.p2, v.n2, 'examen']].forEach(([p, nt, et], i) => {
      const w = p * 2.8, h = nt * H;
      s += K.r(x, yb - h, w, h, DUE[i], 3) + K.t(x + w / 2, yb - h - 6, `${et}: ${K.sig(nt)}`, 's') + K.t(x + w / 2, yb - 8, `${N(p)} %`, 's');
      x += w;
    });
    return s + K.f(v.e, K.l(X, yb - v.pm * H, X + 280, yb - v.pm * H, 'lo d') + K.t(X + 280, yb - v.pm * H - 6, `final ${K.sig(v.pm)}`, 's to', 'end'));
  };
  // Balanza de dos grupos: cada grupo pesa según cuántos son; el apoyo va en la nota x (de 2 a 5). v { na, a, nb, b, x, t, r }
  const balanza = (v, K) => {
    const X = q => 30 + (q - 2) / 3 * 280, f = X(v.x), tq = v.na * (v.a - v.x) + v.nb * (v.b - v.x), m = clamp(tq * 0.02, -0.16, 0.16), Y = x => 96 + m * (x - f);
    let s = pie(K, v) + K.l(20, 150, 320, 150, 'gr') + K.l(X(2), Y(X(2)), X(5), Y(X(5)), 'la gr');
    for (const q of [2, 3, 4, 5]) s += K.t(X(q), 166, q, 's tm');
    [[v.na, v.a, 'fa'], [v.nb, v.b, 'fg']].forEach(([n, q, cls]) => { const r = 4 * Math.sqrt(n); s += K.c(X(q), Y(X(q)) - r - 2, r, cls) + K.t(X(q), Y(X(q)) - 2 * r - 8, `${N(n)} con ${K.sig(q)}`, 's'); });
    return s + K.p([[f, 98], [f - 12, 150], [f + 12, 150]], 'fo') + K.t(f, 140, K.sig(v.x), 's');
  };

  // ------------------------------------------------------------------------------------------------ escenas del reparto
  // La bolsa del premio partida en tajadas iguales, con quién recibe cada una. v { a, b, c: partes, tot (miles), pv: valor de una
  // parte (si se da, lo pone quien juega), k: 0..1 se ven los valores, nm: 'nombre,nombre', t, r }
  const bolsa = (v, K) => {
    const ps = [v.a, v.b, v.c].map(x => Math.max(0, x || 0)).filter(x => x > 0.01), T = ps.reduce((s, x) => s + x, 0) || 1, w = 300 / T;
    const nm = (v.nm || '').split(','), pv = v.pv != null ? v.pv : v.tot / T;
    let s = pie(K, v) + K.r(20, 32, 300, 40, 'fc', 4), x = 20;
    ps.forEach((p, i) => {
      s += K.r(x, 32, p * w, 40, DUE[i], 3);
      for (let j = 1; j < p - 0.05; j++) s += K.l(x + j * w, 32, x + j * w, 72, 'lm');
      s += K.f(v.k, rango(Math.ceil(p - 0.05)).map(j => K.t(x + (j + 0.5) * w, 57, K.sig(pv), 's')).join(''));
      s += gente(K, x + p * w / 2, 128, DUE[i], 0.9) + K.t(x + p * w / 2, 144, nm[i] || '', 's');
      s += K.f(v.k * 2 - 1, K.t(x + p * w / 2, 160, `${K.sig(p * pv)} mil`, 's ' + ['ta', 'tg', 'tf'][i]));
      x += p * w;
    });
    if (v.pv != null) s += K.t(320, 90, `reparto: ${K.sig(T * pv)} de ${K.sig(v.tot)} mil`, 's tm', 'end');
    return s;
  };
  // El camión del abono: dos fincas sobre la misma vía. v { d1, d2 (km), b1, b2 (bultos), tot (si se da, b2 = tot − b1), t, r }
  const fincas = (v, K) => {
    const X = d => 40 + d * 70, b1 = Math.max(0, v.b1 || 0), b2 = v.tot ? Math.max(0, v.tot - b1) : Math.max(0, v.b2 || 0);
    let s = pie(K, v) + K.l(20, 132, 330, 132, 'gr') + casa(K, 30, 130, 'ff') + K.t(30, 148, 'bodega', 's tm');
    s += K.r(54, 112, 30, 16, 'fo', 3) + K.r(84, 117, 12, 11, 'fo', 2) + K.c(62, 130, 4, 'fk') + K.c(88, 130, 4, 'fk');   // el camión
    [[v.d1, b1, 'fa', 'tg'], [v.d2, b2, 'fg', 'ta']].forEach(([d, b, cls], i) => {
      const x = X(d), h = b * 0.7;
      s += casa(K, x, 130, 'fc') + K.r(x - 30, 128 - h, 12, h, cls, 2) + K.t(x - 24, 122 - h, K.sig(b), 's');
      s += K.t(x, 148, `${K.sig(d)} km`, 's tm') + K.t(x, 164, `${K.sig(b)} · ${K.sig(d)} = ${K.sig(b * d)}`, 's ' + (i ? 'tg' : 'ta'));
    });
    return s;
  };

  // ------------------------------------------------------------------------------------------------ escenas del interés
  // La escalera de una deuda: el capital abajo y un escalón igual por mes; con cp, la línea del compuesto. v { m: meses, iv: interés
  // de un mes (miles), C: capital (miles), sc: píxeles por mil, mx: meses dibujados, cp: 0..1, t, r }
  const escalera = (v, K) => {
    const M = N(v.mx) || 6, sc = v.sc || 1.6, yb = 150, B = 40, sp = 270 / (M + 1), W = Math.min(28, sp - 6), m = clamp(v.m, 0, M);
    let s = pie(K, v) + K.l(40, yb, 330, yb, 'lm') + gente(K, 20, yb, 'fo', 0.8), q = [];
    for (const j of rango(M + 1)) {
      const x = 50 + j * sp, on = j <= m + 1e-6;
      s += K.r(x, yb - B, W, B, on ? 'fa' : 'fn d', 3) + K.t(x + W / 2, 164, j, 's tm');
      if (on) for (const k of rango(j)) s += K.r(x, yb - B - (k + 1) * v.iv * sc, W, v.iv * sc - 1, 'fg', 2);
      if (v.C) q.push([x + W / 2, yb - B - v.C * ((1 + v.iv / v.C) ** j - 1) * sc]);
    }
    s += v.C ? K.t(44, 40, `capital: ${mil(v.C * 1000)}`, 's ta', 'start') : '';
    if (m >= 1) s += K.t(50 + sp + W + 4, yb - B - v.iv * sc / 2 + 4, `+${K.sig(v.iv)}`, 's tg', 'start');
    s += K.t(330, 40, `interés: ${K.sig(N(m) * v.iv)} mil`, 's tg', 'end');
    return s + K.f(v.cp, K.pl(q, 'lo') + q.map(([x, y]) => K.c(x, y, 3, 'fo')).join(''));
  };
  // La máquina de la fórmula: entran el capital, la tasa y el tiempo; sale el interés. v { k: 0..5, t, r }
  const maquina = d => (v, K) => {
    let s = pie(K, v) + K.r(120, 52, 100, 70, 'fc', 10) + K.t(170, 92, 'C · r · t', 'b') + gente(K, 30, 150, 'fo') + K.l(10, 150, 330, 150, 'gr');
    [['C', d.C], ['r', d.r], ['t', d.t]].forEach(([e, x], i) => {
      s += K.f(v.k - i, K.r(48, 34 + i * 34, 62, 26, DUE[i], 6) + K.t(79, 52 + i * 34, `${e} = ${x}`, 's') + K.ar(110, 47 + i * 34, 120, 70 + i * 6, 'lm'));
    });
    return s + K.f(v.k - 3, K.ar(220, 87, 236, 87, 'lm') + K.r(238, 66, 92, 40, 'fg', 8) + K.t(284, 91, `I = ${d.I}`, 's')) +
      K.f(v.k - 4, K.t(284, 128, `monto = ${d.M}`, 's to'));
  };
  // Un año en doce cajitas: la tasa del año repartida entre los meses. v { m: meses del préstamo, ra: tasa anual, t, r }
  const anio = (v, K) => {
    const w = 296 / 12, m = N(v.m);
    let s = pie(K, v) + K.r(22, 34, 296, 18, 'ff', 4) + K.t(170, 47, `un año: ${K.sig(v.ra)} %`, 's');
    for (const i of rango(12)) s += K.r(22 + i * w + 1, 60, w - 2, 46, i < m ? 'fa' : 'fc', 3) + K.t(22 + (i + 0.5) * w, 88, K.sig(v.ra / 12), 's') + K.t(22 + (i + 0.5) * w, 120, i + 1, 's tm');
    return s + gente(K, 30, 160, 'fo', 0.7) + K.t(170, 146, m ? `${m} meses: ${K.sig(m * v.ra / 12)} %` : 'cada cajita es un mes', 's to');
  };

  // ------------------------------------------------------------------------------------------------ escenas de varios pasos
  // Un papel con la historia: cada renglón se marca como dato, dato que sobra o pregunta. v { k: renglones marcados, t, r }
  const MARCA = { d: ['fg', 'dato', 'tg'], s: ['ff', 'sobra', 'tf'], p: ['fo', 'pregunta', 'to'], e: ['ff', 'error', 'tf'], o: ['fg', 'plan', 'tg'] };
  const papel = lineas => (v, K) => {
    let s = pie(K, v) + K.r(52, 28, 276, 22 * lineas.length + 14, 'fc', 6) + gente(K, 26, 150, 'fo');
    lineas.forEach(([txt, tipo], i) => {
      const y = 36 + i * 22, [cls, et, tc] = MARCA[tipo];
      s += K.f(v.k - i, K.r(58, y, 196, 18, cls, 3) + K.t(322, y + 13, et, 's ' + tc, 'end'));
      s += K.t(62, y + 13, txt, 's', 'start');
    });
    return s;
  };
  // Barras que se comparan: A es un bloque; B, vz bloques y un pedazo ex; abajo, las dos juntas contra la marca mt.
  // v { val: valor de un bloque, sc: píxeles por unidad, vz, ex, k: 0..1 se ve «juntos», mt (0 = sin marca), sv: 1 = valor en el
  // bloque, la, lb, tot: rótulo del total, t, r }
  const barras = (v, K) => {
    const X = 76, w = Math.max(0, v.val) * v.sc, e = Math.max(0, v.ex || 0) * v.sc, lab = w > 22 && v.sv ? K.sig(v.val) : '';
    const blq = (x, y, h, n, cls) => rango(n).map(i => K.r(x + i * w, y, w, h, cls, 3) + (lab ? K.t(x + (i + 0.5) * w, y + h / 2 + 5, lab, 's') : '')).join('');
    let s = pie(K, v) + gente(K, 18, 62, 'fa', 0.6) + K.t(X - 6, 51, v.la || '', 's', 'end') + blq(X, 34, 26, 1, 'fa');
    s += gente(K, 18, 104, 'fg', 0.6) + K.t(X - 6, 93, v.lb || '', 's', 'end') + blq(X, 76, 26, N(v.vz), 'fg') + K.r(X + N(v.vz) * w, 76, e, 26, 'ff', 3);
    if (e > 16) s += K.t(X + N(v.vz) * w + e / 2, 94, `+${K.sig(v.ex)}`, 's');
    const g = blq(X, 122, 22, 1, 'fa') + blq(X + w, 122, 22, N(v.vz), 'fg') + K.r(X + (1 + N(v.vz)) * w, 122, e, 22, 'ff', 3) + K.t(X - 6, 138, 'juntos', 's tm', 'end') +
      (v.tot ? K.t(X + (1 + N(v.vz)) * w + e + 6, 138, `= ${v.tot}`, 's to', 'start') : '');
    s += K.f(v.k, g);
    if (v.mt) s += K.l(X + v.mt * v.sc, 114, X + v.mt * v.sc, 152, 'lo gr d') + K.t(X + v.mt * v.sc, 164, K.sig(v.mt), 's to');
    return s;
  };
  // De ida y de vuelta: tres cajas, las flechas de ida arriba y, de vuelta, las operaciones contrarias. v { k: 0..2, t, r }
  const vuelta = d => (v, K) => {
    const xs = [58, 170, 282];
    let s = pie(K, v) + gente(K, 22, 150, 'fo', 0.8);
    xs.forEach((x, i) => {
      const val = i === 2 ? d.vals[2] : (i === 1 ? (v.k >= 0.95 ? d.vals[1] : '?') : (v.k >= 1.95 ? d.vals[0] : '?'));
      s += K.r(x - 40, 66, 80, 34, i === 2 ? 'fg' : 'fc', 6) + K.t(x, 89, val, val === '?' ? 'b tf' : 's');
    });
    for (const i of [0, 1]) {
      s += K.ar(xs[i] + 42, 56, xs[i + 1] - 42, 56, 'lm') + K.t((xs[i] + xs[i + 1]) / 2, 46, d.ops[i], 's tm');
      s += K.f(v.k - (1 - i), K.ar(xs[i + 1] - 42, 112, xs[i] + 42, 112, 'lo') + K.t((xs[i] + xs[i + 1]) / 2, 132, d.inv[i], 's to'));
    }
    return s;
  };
  // Estimar: los precios exactos uno tras otro sobre una regla y, debajo, los redondeados. v { k: 0..1 redondeo, s: 0..1 suma, t, r }
  const estima = (items, tope) => (v, K) => {
    const X = q => 30 + q / tope * 290;
    let s = pie(K, v) + K.l(30, 150, 320, 150, 'lm'), a = 0, b = 0;
    for (let q = 0; q <= tope; q += 10000) s += K.l(X(q), 146, X(q), 154, 'lm') + K.t(X(q), 166, q / 1000, 's tm');
    items.forEach(([p, et], i) => {
      const r = Math.round(p / 1000) * 1000, w = K.lerp(p, r, clamp(v.k, 0, 1));
      s += K.r(X(a), 52, X(p) - X(0), 22, DUE[i], 3) + K.t(X(a) + (X(p) - X(0)) / 2, 44, et, 's tm') + K.t(X(a) + (X(p) - X(0)) / 2, 68, mil(p), 's');
      s += K.f(v.k, K.r(X(b), 96, X(w) - X(0), 22, DUE[i], 3) + K.t(X(b) + (X(w) - X(0)) / 2, 112, mil(Math.round(w / 100) * 100), 's'));
      a += p; b += w;
    });
    return s + K.f(v.s, K.l(X(b), 90, X(b), 124, 'lo gr') + K.t(X(b), 140, `≈ ${mil(b)}`, 's to'));
  };

  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 184) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (dib, texto, v, manijas, metas, pista, idea, alto = 256) => xpHaz('dibujo', texto, { dib, v, alto, manijas, metas, pista }, idea);
  const cas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);

  // ============================================================================================= 1 · el promedio
  xpLec('ari-problemas-1', [
    ['Desde cero: nivelar torres',
      mira(torres, 'En la finca, cuatro recolectores llenaron canastos de mora. ¿Cuánto recogió **cada uno, en parejo**?', { n: 4, a: 8, b: 2, c: 6, d: 4, lv: 0, t: '', r: '' }, [
        ['Doña Elsa armó una torre por recolector: 8, 2, 6 y 4 canastos.', { t: 'canastos de mora' }],
        ['Las torres son disparejas. Buscamos el nivel en que quedarían todas iguales.', { lv: 5, r: '¿nivel parejo?' }],
        ['La torre de 8 le pasa 3 canastos a la de 2: quedan 5 y 5.', { a: 5, b: 5, r: '8 − 3 = 5 y 2 + 3 = 5' }],
        ['La de 6 le pasa 1 a la de 4: también quedan 5 y 5.', { c: 5, d: 5, r: '6 − 1 = 5 y 4 + 1 = 5' }],
        ['Ese nivel parejo, 5, es el promedio: lo que tendría cada uno si todo se repartiera igual.', { t: 'todas en 5', r: 'promedio = 5' }],
        ['El atajo: sumar todo y repartir. 8 + 2 + 6 + 4 = 20, y 20 ÷ 4 = 5.', { r: '20 ÷ 4 = 5' }],
      ], 'Promedio: el nivel parejo. Se suma todo y se divide entre cuántos son.'),
      haz(torres, 'Tres vendedores de mazorca vendieron **3, 9 y 6** bultos. Mueve la línea hasta el **nivel parejo**.', { n: 3, a: 3, b: 9, c: 6, lv: 1, t: 'bultos de mazorca', r: '' },
        [sl('lv', 1, 10, 'nivel')], { lv: 6 }, 'Lo que le sobra a la torre alta debe alcanzar para las bajas: suma y reparte.', '3 + 9 + 6 = 18 y 18 ÷ 3 = 6.')],
    ['La suma escondida',
      mira(torres, 'Si sabes el promedio y cuántos son, puedes saber **cuánto hay en total** sin ver cada torre.', { n: 5, a: 6, b: 6, c: 6, d: 6, e: 6, lv: 6, t: '', r: '' }, [
        ['La panadería de don Luis vendió, en promedio, 6 docenas de pan por día durante 5 días.', { t: 'promedio: 6 docenas' }],
        ['Promedio 6 quiere decir: si todo se repartiera igual, cada día tendría 6.', { r: 'cinco torres de 6' }],
        ['Entonces el total son 5 torres de 6: 5 · 6 = 30 docenas.', { r: '5 · 6 = 30' }],
        ['En verdad los días fueron distintos: 9, 4, 7, 3 y 7.', { a: 9, b: 4, c: 7, d: 3, e: 7, t: '9, 4, 7, 3 y 7 docenas' }],
        ['Pero suman lo mismo: 9 + 4 + 7 + 3 + 7 = 30. El total no cambió.', { r: 'suma = 30' }],
        ['Regla: promedio por cantidad da la suma de todos.', { r: 'promedio · cantidad = suma' }],
      ], 'Promedio por cantidad = suma de todos.'),
      cas('Halla el **total** con el promedio y la cantidad.', [['$\\text{4 días, promedio de 9 docenas}$', '36'], ['$\\text{7 tiendas, promedio de 5 cajas}$', '35']],
        ['36', '35', '13', '12', '45'], 'Cada caso es como torres iguales: multiplica.', '4 · 9 = 36 y 7 · 5 = 35.')],
    ['El dato que falta',
      mira(notas, 'Andrea quiere terminar física con **3.5** de promedio. Le falta un examen. ¿Cuánto necesita sacar?', { n: 4, a: 30, b: 38, c: 31, d: 0, m: 0, t: 'notas de física', r: '' }, [
        ['Lleva tres notas: 3.0, 3.8 y 3.1. Falta la cuarta.', { r: '3.0, 3.8, 3.1 y ?' }],
        ['Quiere promedio 3.5 en cuatro notas: esa es la línea a la que quiere llegar.', { m: 35, r: 'meta: 3.5' }],
        ['Para promediar 3.5 en cuatro, las notas deben sumar 4 · 3.5 = 14.', { r: '4 · 3.5 = 14' }],
        ['Ya tiene 3.0 + 3.8 + 3.1 = 9.9 puntos.', { r: 'ya tiene 9.9' }],
        ['Le faltan 14 − 9.9 = 4.1. Esa es la nota que necesita.', { d: 41, r: '14 − 9.9 = 4.1' }],
        ['Comprobación: 9.9 + 4.1 = 14, y 14 entre 4 da 3.5.', { r: '14 ÷ 4 = 3.5' }],
        ['Si quisiera 4.5, le faltarían 18 − 9.9 = 8.1: más de 5, la nota más alta. Imposible.', { m: 45, d: 0, r: 'meta 4.5: no alcanza' }],
      ], 'Lo que falta = promedio deseado · cantidad − lo que ya hay.'),
      haz(notas, 'Felipe tiene **3.0** y **4.2**. Sube la tercera barra hasta la nota que necesita para promediar **3.8**.', { n: 3, a: 30, b: 42, c: 0, m: 38, t: 'notas de Felipe', r: '' },
        [sl('c', 0, 50, 'tercera nota (décimas)')], { c: 42 }, 'Las tres notas deben sumar tres veces el promedio que quiere.', '3 · 3.8 = 11.4 y 11.4 − 7.2 = 4.2.')],
    ['Alguien entra o sale',
      mira(chiva, 'En la chiva van pasajeros. Cuando alguien **sube o baja**, el promedio de edades cambia. ¿Cómo saber su edad?', { p: 3, x: 0, s: '', t: 'tres pasajeros, promedio 40 años', r: '' }, [
        ['Tres pasajeros tienen 40 años de promedio. Juntos suman 3 · 40 = 120 años.', { s: 'suma: 120 años' }],
        ['En la parada espera un muchacho.', { x: 1, r: 'alguien espera' }],
        ['Se sube, y ahora los cuatro promedian 35 años.', { p: 4, x: 0, t: 'cuatro pasajeros, promedio 35 años' }],
        ['La suma nueva es 4 · 35 = 140 años.', { s: 'suma: 140 años' }],
        ['La diferencia la trajo él: 140 − 120 = 20 años.', { r: 'tiene 20 años' }],
        ['Si alguien baja, se hace igual: suma de antes menos suma de después.', { r: 'se comparan las sumas' }],
        ['Si de los cuatro baja uno y los tres quedan en 30, bajó alguien de 140 − 90 = 50 años.', { p: 3, s: 'antes 140, después 90', r: 'bajó alguien de 50' }],
      ], 'Entra o sale alguien: se comparan las dos sumas.'),
      cas('Compara las sumas de antes y de después.', [['$\\text{3 promedian 20; entra uno y los 4 promedian 25}$', '40'], ['$\\text{6 promedian 10; sale uno y los 5 promedian 9}$', '15']],
        ['40', '15', '5', '25', '1'], 'Pasa cada promedio a suma: promedio por cuántos son.', '4 · 25 − 3 · 20 = 40 y 6 · 10 − 5 · 9 = 15.')],
    ['Notas que pesan más',
      mira(pesan, 'En el colegio no todas las notas valen igual: el examen final puede **pesar** más que los talleres.', { p1: 40, p2: 60, n1: 4, n2: 3, e: 0, pm: 0, t: '', r: '' }, [
        ['Cada rectángulo es una nota: el alto es la nota y el ancho, lo que pesa.', { t: 'talleres 40 %, examen 60 %' }],
        ['Talleres: 4.0 con peso 40 %. Aporta 4.0 · 0.40 = 1.6.', { r: '4.0 · 0.40 = 1.6' }],
        ['Examen: 3.0 con peso 60 %. Aporta 3.0 · 0.60 = 1.8.', { r: '3.0 · 0.60 = 1.8' }],
        ['La nota final suma los aportes: 1.6 + 1.8 = 3.4.', { e: 1, pm: 3.4, r: '1.6 + 1.8 = 3.4' }],
        ['No es 3.5, la mitad entre 3 y 4: el examen pesa más y jala la nota hacia su lado.', { r: '3.4, no 3.5' }],
        ['Los pesos suman 100 %. Si no suman eso, falta alguna nota.', { r: '40 % + 60 % = 100 %' }],
      ], 'Ponderado: cada nota por su peso en decimal, y se suman los aportes.'),
      cas('El taller vale **25 %** y el examen **75 %**. Laura sacó 4.0 y 3.0. Completa.', [['$\\text{aporte del taller}$', '1'], ['$\\text{aporte del examen}$', '2.25'], ['$\\text{nota final}$', '3.25']],
        ['1', '2.25', '3.25', '3.5', '100'], 'Pasa cada porcentaje a decimal y multiplícalo por su nota.', '4.0 · 0.25 = 1 y 3.0 · 0.75 = 2.25; suman 3.25.')],
    ['Errores comunes',
      mira(balanza, 'El error más común: **promediar promedios** de grupos de distinto tamaño. Mira la balanza.', { na: 4, a: 3, nb: 16, b: 4.5, x: 3.75, t: '', r: '' }, [
        ['A la izquierda, 4 estudiantes con promedio 3.0; a la derecha, 16 con promedio 4.5.', { t: 'dos grupos de distinto tamaño' }],
        ['Si apoyas en la mitad, 3.75, la balanza se va hacia el grupo grande.', { r: 'en 3.75 no se equilibra' }],
        ['Hay que juntar todas las notas: 4 · 3.0 + 16 · 4.5 = 12 + 72 = 84.', { r: 'suma = 84' }],
        ['Y repartir entre los 20 estudiantes: 84 ÷ 20 = 4.2.', { x: 4.2, r: '84 ÷ 20 = 4.2' }],
        ['En 4.2 la balanza queda quieta: ese es el promedio de todos.', { t: 'equilibrio en 4.2' }],
        ['Otro error: dividir mal. Se divide entre cuántos datos hay, y un 0 también cuenta.', { r: 'un 0 también es un dato' }],
      ], 'Grupos distintos: se juntan las sumas y se divide entre todos.'),
      cas('En un curso, **20** sacaron en promedio 3.0 y **5** sacaron 4.0. Completa.', [['$\\text{suma de todas las notas}$', '80'], ['$\\text{promedio de los 25}$', '3.2']],
        ['80', '3.2', '3.5', '7', '40'], 'Junta las sumas de los dos grupos antes de dividir.', '20 · 3 + 5 · 4 = 80 y 80 ÷ 25 = 3.2.')],
    ['Ahora sí, un problema',
      haz(torres, 'Una heladería vendió **13, 6 y 9** cajas en tres días. Sube la cuarta torre hasta lo que debe vender el cuarto día para que el **promedio sea 10**.', { n: 4, a: 13, b: 6, c: 9, d: 0, lv: 10, u: 8, t: 'cajas de helado por día', r: '' },
        [sl('d', 0, 15, 'cuarto día')], { d: 12 }, 'Cuatro días con promedio 10 deben sumar cuatro veces 10.', '4 · 10 = 40 y 40 − 28 = 12 cajas.')],
  ], 'Promedio: el nivel parejo; por la cantidad da la suma, y los grupos se juntan antes de dividir.');

  // ============================================================================================= 2 · repartos proporcionales
  xpLec('ari-problemas-2', [
    ['Desde cero: dar más a quien puso más',
      mira(bolsa, 'Dos hermanos compraron una rifa: Pablo puso 1 parte y Sara 2. Ganaron **90 000**. ¿Cómo lo reparten?', { a: 1, b: 2, c: 0, tot: 90, k: 0, nm: 'Pablo,Sara', t: '', r: '' }, [
        ['Por igual no es justo: Sara puso el doble que Pablo.', { t: 'premio: 90 000', r: 'por igual, no' }],
        ['Repartir en proporción: quien puso el doble recibe el doble.', { r: 'el doble para Sara' }],
        ['Partimos el premio en 1 + 2 = 3 partes iguales.', { r: '1 + 2 = 3 partes' }],
        ['Cada parte vale 90 000 ÷ 3 = 30 000.', { k: 0.6, r: 'una parte: 30 000' }],
        ['Pablo recibe 1 parte, 30 000; Sara recibe 2, 60 000.', { k: 1, r: '30 000 y 60 000' }],
        ['Y suman el premio: 30 000 + 60 000 = 90 000.', { r: 'suman 90 000' }],
      ], 'En proporción: más partes para quien puso más.'),
      haz(bolsa, 'Ana y Leo reparten **120 000** en la razón **1 : 3**. Mueve la perilla hasta lo que vale **una parte** (en miles).', { a: 1, b: 3, c: 0, tot: 120, pv: 0, k: 1, nm: 'Ana,Leo', t: '120 000 en 1 : 3', r: '' },
        [sl('pv', 0, 60, 'una parte (miles)', 5)], { pv: 30 }, 'Cuenta las partes de los dos: el premio se parte en todas ellas.', '1 + 3 = 4 partes y 120 000 ÷ 4 = 30 000.')],
    ['Por partes',
      mira(bolsa, 'Con tres personas es igual. La razón **1 : 2 : 5** dice cuántas partes iguales le tocan a cada uno.', { a: 1, b: 2, c: 5, tot: 400, k: 0, nm: 'Iris,Joel,Kevin', t: '', r: '' }, [
        ['Iris pone 1 parte, Joel 2 y Kevin 5. La ganancia es 400 000.', { t: 'ganancia: 400 000', r: '1 : 2 : 5' }],
        ['En total hay 1 + 2 + 5 = 8 partes iguales, no 3.', { r: '8 partes' }],
        ['Cada parte vale 400 000 ÷ 8 = 50 000.', { k: 0.6, r: 'una parte: 50 000' }],
        ['Iris 50 000, Joel 2 · 50 000 = 100 000 y Kevin 5 · 50 000 = 250 000.', { k: 1, r: '50, 100 y 250 mil' }],
        ['Comprobación: 50 000 + 100 000 + 250 000 = 400 000.', { r: 'suman 400 000' }],
        ['Con la razón 1 : 1 : 2 serían 4 partes de 100 000, y Kevin recibiría 200 000.', { a: 1, b: 1, c: 2, r: '4 partes de 100 000' }],
      ], 'Se suman las partes, se divide el total y cada uno toma las suyas.'),
      cas('Reparte **180 000** en la razón **4 : 5**.', [['$\\text{una parte}$', '20 000'], ['$\\text{la parte de 5}$', '100 000']],
        ['20 000', '100 000', '80 000', '90 000', '45 000'], 'Primero suma 4 + 5 para saber cuántas partes hay.', '180 000 ÷ 9 = 20 000 y 5 · 20 000 = 100 000.')],
    ['Por aportes o por horas',
      mira(bolsa, 'Si cada uno puso distinta plata o trabajó distintas horas, **cada peso o cada hora es una parte**.', { a: 4, b: 6, c: 0, tot: 50, k: 0, nm: 'Nora,Raúl', t: '', r: '' }, [
        ['Nora puso 4 000 y Raúl 6 000 para comprar frutas y venderlas.', { t: 'aportes: 4 000 y 6 000', r: 'aportes 4 : 6' }],
        ['Ganaron 50 000. Cada mil puesto es una parte: hay 4 + 6 = 10 partes.', { t: 'ganancia: 50 000', r: '10 partes' }],
        ['Una parte vale 50 000 ÷ 10 = 5 000.', { k: 0.6, r: 'una parte: 5 000' }],
        ['Nora recibe 4 · 5 000 = 20 000 y Raúl 6 · 5 000 = 30 000.', { k: 1, r: '20 000 y 30 000' }],
        ['Con horas es igual: si ella trabaja 3 horas y él 5, el pago se parte en 8.', { a: 3, b: 5, tot: 40, k: 0, t: 'horas: 3 y 5; pago: 40 000', r: '8 partes' }],
        ['Con 40 000 de pago, la hora vale 5 000: 15 000 para ella y 25 000 para él.', { k: 1, r: '15 000 y 25 000' }],
      ], 'Por aportes o por horas: cada peso o cada hora es una parte igual.'),
      cas('Mía trabajó **2** horas y Tomás **5**. Les pagan **35 000**. ¿Cuánto recibe cada uno?', [['$\\text{Mía}$', '10 000'], ['$\\text{Tomás}$', '25 000']],
        ['10 000', '25 000', '17 500', '5 000', '7 000'], 'Reparte el pago entre todas las horas trabajadas.', '35 000 ÷ 7 = 5 000 la hora: 10 000 y 25 000.')],
    ['Al revés: el reparto inverso',
      mira(fincas, 'A veces quien tiene **más** recibe **menos**: más faltas, menos bono; más lejos, menos carga.', { d1: 1, d2: 3, b1: 0, b2: 0, t: '', r: '' }, [
        ['La bodega manda 80 bultos a dos fincas, al revés de su distancia.', { t: '80 bultos para dos fincas', r: 'inverso a la distancia' }],
        ['La Palma está a 1 km y El Cedro a 3 km: tres veces más lejos.', { r: '1 km y 3 km' }],
        ['Entonces La Palma recibe tres veces lo de El Cedro: partes 3 y 1.', { r: 'partes 3 : 1' }],
        ['Son 4 partes: 80 ÷ 4 = 20. La Palma recibe 60 bultos y El Cedro 20.', { b1: 60, b2: 20, r: '60 y 20' }],
        ['Prueba del inverso: bultos por kilómetros da lo mismo. 60 · 1 = 20 · 3 = 60.', { r: '60 · 1 = 20 · 3' }],
        ['Con las faltas pasa igual: quien falta el doble recibe la mitad.', { t: 'más faltas, menos bono', r: 'doble falta, mitad' }],
      ], 'Inverso: cantidad por distancia (o por faltas) da lo mismo para todos.'),
      haz(fincas, 'Se reparten **100** bultos al revés de la distancia: una finca a **2 km** y otra a **3 km**. Mueve la perilla hasta los bultos de la **cercana**.', { d1: 2, d2: 3, b1: 0, tot: 100, t: '100 bultos', r: '' },
        [sl('b1', 0, 100, 'finca cercana', 5)], { b1: 60 }, 'Al revés de la distancia: bultos por kilómetros debe dar lo mismo en las dos.', '60 · 2 = 120 y 40 · 3 = 120.')],
    ['Comprobar el reparto',
      mira(bolsa, 'Un reparto se puede **revisar** en dos pasos, sin rehacer todas las cuentas.', { a: 3, b: 4, c: 0, tot: 140, k: 1, nm: 'Gloria,Hugo', t: '140 000 en 3 : 4', r: '' }, [
        ['Gloria y Hugo repartieron 140 000 en 3 : 4, y les dio 60 000 y 80 000.', { r: '60 000 y 80 000' }],
        ['Revisión 1: ¿suman el total? 60 000 + 80 000 = 140 000. Sí.', { r: 'suman 140 000' }],
        ['Revisión 2: ¿cada parte vale lo mismo? 60 000 ÷ 3 y 80 000 ÷ 4 dan 20 000. Sí.', { r: '20 000 por parte' }],
        ['Si cada uno recibiera 70 000, sumaría bien, pero las partes no valdrían lo mismo.', { r: '70 y 70: no' }],
        ['Y 80 000 para Gloria estaría al revés: quien tiene 3 partes recibe menos.', { r: 'el orden importa' }],
      ], 'Comprobar: suman el total y cada parte vale lo mismo.'),
      cas('Revisa: **150 000** repartidos en **2 : 3** como 60 000 y 90 000.', [['$\\text{suma de las dos partes}$', '150 000'], ['$\\text{valor de una parte}$', '30 000']],
        ['150 000', '30 000', '75 000', '50 000', '15 000'], 'Suma lo repartido y divide cada parte entre su número.', '60 000 + 90 000 = 150 000 y 60 000 ÷ 2 = 30 000.')],
    ['Errores comunes',
      mira(bolsa, 'Tres tropiezos de los repartos. Míralos una vez para **no caer** en ellos.', { a: 2, b: 2, c: 0, tot: 100, k: 1, nm: 'Ema,Iván', t: '100 000 en 1 : 4', r: '' }, [
        ['Error 1: repartir por igual. 50 000 y 50 000 no respeta la razón 1 : 4.', { r: 'por igual, no' }],
        ['Lo correcto: 5 partes de 20 000. Ema recibe 20 000 e Iván 80 000.', { a: 1, b: 4, r: '20 000 y 80 000' }],
        ['Error 2: dividir entre el número de personas y no entre la suma de las partes.', { r: 'entre 5, no entre 2' }],
        ['Error 3: en el inverso, darle más a quien está más lejos o faltó más.', { r: 'el inverso va al revés' }],
        ['Error 4: cambiar el orden. En 1 : 4, la parte pequeña es la de Ema, no la de Iván.', { a: 4, b: 1, r: 'al revés, no' }],
        ['Antes de terminar, revisa que las partes sumen el total.', { a: 1, b: 4, r: '20 000 + 80 000 = 100 000' }],
      ], 'Se divide entre la suma de las partes, no entre las personas.'),
      cas('Juan faltó **1** día y Eva **2**. Reparten **90 000** al revés de las faltas.', [['$\\text{Juan}$', '60 000'], ['$\\text{Eva}$', '30 000']],
        ['60 000', '30 000', '45 000', '90 000', '20 000'], 'Quien faltó menos recibe más: ¿cuántas veces más?', 'Partes 2 : 1, cada una de 30 000: Juan 60 000 y Eva 30 000.')],
    ['Ahora sí, un problema',
      haz(bolsa, 'Tres primos cuidaron una finca **2, 3 y 4** días y reciben **270 000** según los días. Mueve la perilla hasta lo que vale **un día** (en miles).', { a: 2, b: 3, c: 4, tot: 270, pv: 0, k: 1, nm: 'Saúl,Gina,Marco', t: '270 000 por los días', r: '' },
        [sl('pv', 0, 60, 'un día (miles)')], { pv: 30 }, 'Cada día trabajado es una parte: cuenta todos los días.', '2 + 3 + 4 = 9 días y 270 000 ÷ 9 = 30 000.')],
  ], 'Repartir en proporción: se suman las partes, se divide y se comprueba que todo cuadre.');

  // ============================================================================================= 3 · interés simple
  xpLec('ari-problemas-3', [
    ['Desde cero: prestar cuesta',
      mira(escalera, 'Don Fabio pide prestado en la cooperativa para arreglar su tienda. Prestar **cuesta**: eso es el interés.', { m: 0, iv: 6, C: 300, cp: 0, t: '', r: '' }, [
        ['Lo que le prestan, 300 000, se llama capital. Es el bloque de abajo.', { t: 'préstamo de 300 000', r: 'capital: 300 000' }],
        ['La cooperativa cobra 2 % cada mes. Ese porcentaje se llama tasa.', { r: 'tasa: 2 % mensual' }],
        ['El 2 % de 300 000 es 300 000 · 0.02 = 6 000. Eso cuesta un mes.', { m: 1, r: 'un mes: 6 000' }],
        ['Cada mes que pasa se suma otro escalón de 6 000. Los meses son el tiempo.', { m: 3, r: 'tres meses: 18 000' }],
        ['Lo que se paga por usar la plata es el interés: aquí, 18 000.', { r: 'interés: 18 000' }],
        ['Capital, tasa y tiempo: con esos tres datos se calcula todo.', { r: 'capital, tasa y tiempo' }],
      ], 'Capital: lo prestado. Tasa: el porcentaje por periodo. Tiempo: cuántos periodos.'),
      haz(escalera, 'Le prestan **400 000** al **3 %** mensual. Sube el primer escalón hasta el interés de **un mes** (en miles).', { m: 4, iv: 0, C: 400, cp: 0, t: '400 000 al 3 % mensual', r: '' },
        [sl('iv', 0, 30, 'un mes (miles)')], { iv: 12 }, 'El 3 % es 3 de cada 100: parte la deuda en 100 y toma 3.', '400 000 · 0.03 = 12 000 cada mes.')],
    ['La escalera pareja',
      mira(escalera, 'Con interés **simple**, el porcentaje siempre se saca del capital. Por eso todos los escalones son iguales.', { m: 1, iv: 5, C: 250, cp: 0, t: '250 000 al 2 % mensual', r: '' }, [
        ['Un mes: 250 000 · 0.02 = 5 000.', { r: 'mes 1: 5 000' }],
        ['El segundo mes se cobra otra vez el 2 % de 250 000: otros 5 000.', { m: 2, r: 'dos meses: 10 000' }],
        ['No se cobra sobre los 5 000 de antes: el capital no cambia.', { r: 'siempre sobre 250 000' }],
        ['En seis meses son seis escalones iguales: 6 · 5 000 = 30 000.', { m: 6, r: '6 · 5 000 = 30 000' }],
        ['Al final se paga el capital más el interés: 250 000 + 30 000 = 280 000. Eso es el monto.', { r: 'monto: 280 000' }],
      ], 'Interés simple: el mismo escalón cada periodo. Monto = capital + interés.'),
      cas('Un préstamo de **150 000** al **4 %** mensual de interés simple.', [['$\\text{interés de un mes}$', '6 000'], ['$\\text{interés de 5 meses}$', '30 000'], ['$\\text{monto a los 5 meses}$', '180 000']],
        ['6 000', '30 000', '180 000', '156 000', '60 000'], 'Primero el escalón de un mes; los demás son iguales.', '150 000 · 0.04 = 6 000; 5 · 6 000 = 30 000; 150 000 + 30 000 = 180 000.')],
    ['La fórmula',
      mira(maquina({ C: '500 000', r: '0.03', t: '4', I: '60 000', M: '560 000' }), 'Lo que hicimos con la escalera cabe en una fórmula corta: $I = C \\cdot r \\cdot t$.', { k: 0, t: '500 000 al 3 % mensual por 4 meses', r: '' }, [
        ['C es el capital: 500 000. Entra a la máquina.', { k: 1, r: 'C = 500 000' }],
        ['r es la tasa en decimal: 3 % se escribe 0.03, tres de cada cien.', { k: 2, r: 'r = 0.03' }],
        ['t es el tiempo, en la unidad de la tasa: 4 meses, porque la tasa es mensual.', { k: 3, r: 't = 4' }],
        ['Sale el interés: 500 000 · 0.03 · 4 = 60 000.', { k: 4, r: 'I = 60 000' }],
        ['El monto suma lo prestado y el interés: 500 000 + 60 000 = 560 000.', { k: 5, r: 'monto = 560 000' }],
      ], 'I = C · r · t, con la tasa en decimal y el tiempo en la unidad de la tasa.'),
      cas('Pasa cada tasa a **decimal** para usarla en la fórmula.', [['$5\\,\\%$', '0.05'], ['$12\\,\\%$', '0.12'], ['$0.5\\,\\%$', '0.005']],
        ['0.05', '0.12', '0.005', '0.5', '1.2'], 'Un porcentaje dice cuántos de cada 100: divide entre 100.', '5 ÷ 100 = 0.05, 12 ÷ 100 = 0.12 y 0.5 ÷ 100 = 0.005.')],
    ['Meses y años',
      mira(anio, 'Muchas tasas son **anuales**, pero el préstamo dura meses. Tasa y tiempo deben ir en la misma unidad.', { m: 0, ra: 24, t: 'tasa: 24 % al año', r: '' }, [
        ['Un año tiene 12 meses. La tasa del año, 24 %, se reparte entre los 12.', { r: '24 % en 12 meses' }],
        ['A cada mes le toca 24 ÷ 12 = 2 %.', { m: 1, r: '2 % por mes' }],
        ['Si el préstamo dura 5 meses, se cuentan 5 cajitas: 5 · 2 % = 10 %.', { m: 5, r: '5 meses: 10 %' }],
        ['Con un capital de 200 000, el interés es el 10 % de 200 000: 20 000.', { r: '200 000 · 0.10 = 20 000' }],
        ['Error típico: usar 24 % con 5 meses. Daría 120 %, ¡más que lo prestado!', { r: '24 · 5 = 120: no' }],
      ], 'Tasa anual entre 12 = tasa mensual. Años por 12 = meses.'),
      cas('Un préstamo de **100 000** al **12 %** anual, por **6 meses**.', [['$\\text{tasa mensual}$', '1 %'], ['$\\text{interés de los 6 meses}$', '6 000']],
        ['1 %', '6 000', '72 000', '12 000', '2 %'], 'Reparte la tasa del año entre los 12 meses.', '12 % ÷ 12 = 1 % al mes; en 6 meses, 6 % de 100 000 = 6 000.')],
    ['Hallar el tiempo o la tasa',
      mira(escalera, 'A veces se sabe el interés y se busca **cuántos meses** o **qué tasa**. La escalera responde al revés.', { m: 0, iv: 8, C: 400, cp: 0, t: '400 000 al 2 % mensual', r: '' }, [
        ['Paola prestó 400 000 al 2 % mensual. Quiere ganar 40 000.', { r: 'meta: 40 000' }],
        ['Cada escalón vale 400 000 · 0.02 = 8 000.', { m: 1, r: 'un mes: 8 000' }],
        ['¿Cuántos escalones de 8 000 hacen 40 000? 40 000 ÷ 8 000 = 5.', { m: 5, r: '5 meses' }],
        ['Al revés: si en 3 meses ganó 24 000, un mes fue 24 000 ÷ 3 = 8 000.', { m: 3, r: 'un mes: 8 000' }],
        ['Y 8 000 de 400 000 es 8 000 ÷ 400 000 = 0.02: la tasa es 2 %.', { r: 'tasa: 2 %' }],
      ], 'Tiempo: interés ÷ interés de un periodo. Tasa: interés de un periodo ÷ capital.'),
      cas('Halla lo que falta, con interés simple.', [['$\\text{meses: 200 000 al 3 \\% gana 30 000}$', '5'], ['$\\text{tasa: 400 000 gana 8 000 en un mes}$', '2 %']],
        ['5', '2 %', '10', '20 %', '6'], 'Busca primero el interés de un solo mes.', '200 000 · 0.03 = 6 000 y 30 000 ÷ 6 000 = 5; 8 000 ÷ 400 000 = 0.02.')],
    ['Simple y compuesto',
      mira(escalera, 'Hay otra forma de cobrar: el **compuesto**, que cobra interés también sobre el interés.', { m: 6, iv: 10, C: 100, sc: 0.8, cp: 0, t: '100 000 al 10 % mensual', r: '' }, [
        ['Simple: cada mes se suma el 10 % de 100 000, siempre 10 000. Escalones iguales.', { r: 'simple: +10 000 cada mes' }],
        ['Compuesto: el segundo mes se cobra el 10 % de 110 000, o sea 11 000.', { cp: 1, r: 'compuesto: +10 000, +11 000…' }],
        ['El tercer mes, el 10 % de 121 000: 12 100. Cada escalón crece.', { r: '+12 100' }],
        ['Por eso la línea del compuesto se curva hacia arriba y se separa de la escalera.', { r: 'el compuesto crece más' }],
        ['En esta lección trabajamos el simple: escalones iguales, I = C · r · t.', { cp: 0, r: 'aquí: interés simple' }],
      ], 'Simple: escalones iguales. Compuesto: interés sobre el interés, escalones que crecen.'),
      cas('**1 000** al **10 %** por periodo, durante 2 periodos.', [['$\\text{monto con interés simple}$', '1 200'], ['$\\text{monto con interés compuesto}$', '1 210']],
        ['1 200', '1 210', '1 100', '1 020', '2 000'], 'En el compuesto, el segundo periodo cobra sobre 1 100.', 'Simple: 1 000 + 100 + 100 = 1 200. Compuesto: 1 100 + 110 = 1 210.')],
    ['Errores comunes',
      mira(escalera, 'Tres tropiezos del interés. Míralos una vez para **no caer** en ellos.', { m: 4, iv: 9, C: 300, cp: 0, t: '300 000 al 3 % mensual, 4 meses', r: '' }, [
        ['Error 1: usar 3 en vez de 0.03. 300 000 · 3 daría 900 000 en un solo mes.', { r: '3 % es 0.03' }],
        ['Bien hecho: 300 000 · 0.03 = 9 000 por mes; en 4 meses, 36 000.', { r: '4 · 9 000 = 36 000' }],
        ['Error 2: mezclar unidades. Una tasa mensual va con meses; una anual, con años.', { r: 'la misma unidad' }],
        ['Error 3: confundir interés con monto. Interés: 36 000. Monto: 336 000.', { r: 'interés ≠ monto' }],
        ['Lee la pregunta: ¿pide lo que se gana o lo que se paga al final?', { r: '¿interés o monto?' }],
      ], 'Tasa en decimal, la misma unidad de tiempo y leer si piden interés o monto.'),
      cas('**500 000** al **2 %** mensual por **3** meses.', [['$\\text{interés}$', '30 000'], ['$\\text{monto}$', '530 000']],
        ['30 000', '530 000', '3 000 000', '510 000', '10 000'], 'El interés es lo que se gana; el monto le suma el capital.', '500 000 · 0.02 · 3 = 30 000 y 500 000 + 30 000 = 530 000.')],
    ['Ahora sí, un problema',
      haz(escalera, 'Camila presta **600 000** al **2 %** mensual. Mueve la perilla hasta los **meses** en que el interés llega a **60 000**.', { m: 0, iv: 12, C: 600, sc: 0.8, mx: 10, cp: 0, t: '600 000 al 2 % mensual', r: '' },
        [sl('m', 0, 10, 'meses')], { m: 5 }, 'Halla cuánto gana en un mes y mira cuántos escalones hacen 60 000.', '600 000 · 0.02 = 12 000 al mes y 60 000 ÷ 12 000 = 5 meses.')],
  ], 'Interés simple: escalones iguales, I = C · r · t, con la tasa en decimal y el tiempo en su unidad.');

  // ============================================================================================= 4 · problemas de varios pasos
  xpLec('ari-problemas-4', [
    ['Desde cero: una historia con números',
      mira(papel([['Doña Rosa compra 3 libras de arroz.', 'd'], ['Cada libra cuesta 2 500.', 'd'], ['La tienda abre a las 7 de la mañana.', 's'], ['Paga con un billete de 10 000.', 'd'], ['¿Cuánto le devuelven?', 'p']]),
        'Un problema de palabras es una **historia corta**. Cada frase trae un dato, un dato que sobra o la pregunta.', { k: 0, t: '', r: '' }, [
        ['Primero leemos la historia completa, sin hacer cuentas.', { t: 'en la tienda de don Mario' }],
        ['Primera frase: 3 libras. Es un dato.', { k: 1 }],
        ['Segunda: 2 500 cada libra. Otro dato.', { k: 2 }],
        ['La hora en que abre la tienda no cambia la cuenta: es un dato que sobra.', { k: 3 }],
        ['Paga con 10 000: dato. Y la última frase es la pregunta: las vueltas.', { k: 5 }],
        ['Plan: gasto 3 · 2 500 = 7 500; vueltas 10 000 − 7 500 = 2 500.', { r: 'vueltas: 2 500' }],
      ], 'Cada frase es un paso: datos que sirven, datos que sobran y la pregunta.'),
      cas('Andrés compra **4** empanadas de **1 500** y paga con **10 000**. Completa el plan.', [['$\\text{gasto}$', '6 000'], ['$\\text{vueltas}$', '4 000']],
        ['6 000', '4 000', '5 500', '16 000', '1 500'], 'Primero lo que gasta; después lo que le devuelven.', '4 · 1 500 = 6 000 y 10 000 − 6 000 = 4 000.')],
    ['Separar los datos',
      mira(papel([['En el torneo del barrio hay 6 equipos.', 'd'], ['Cada equipo tiene 8 jugadores.', 'd'], ['El torneo empezó en marzo.', 's'], ['Las camisetas son azules.', 's'], ['¿Cuántos jugadores hay?', 'p']]),
        'Antes de calcular se hacen tres listas: **lo que se sabe**, **lo que se pregunta** y **lo que sobra**.', { k: 0, t: '', r: '' }, [
        ['Leemos: un torneo, equipos, jugadores, un mes y un color.', { t: 'el torneo del barrio' }],
        ['6 equipos y 8 jugadores por equipo: son datos que sirven.', { k: 2 }],
        ['Marzo y el color de las camisetas no cuentan jugadores: sobran.', { k: 4 }],
        ['La pregunta pide jugadores. Sirven 6 y 8: 6 · 8 = 48.', { k: 5, r: '6 · 8 = 48 jugadores' }],
        ['Los exámenes ponen datos de más a propósito. No hay que usarlos todos.', { r: 'no todo dato se usa' }],
      ], 'Separar: qué se sabe, qué se pregunta y qué sobra.'),
      cas('**5** amigas compran **2** helados cada una a **3 000**. La heladería queda a **4** cuadras. Completa.', [['$\\text{helados}$', '10'], ['$\\text{total a pagar}$', '30 000']],
        ['10', '30 000', '12 000', '4', '7'], 'Las cuadras no cambian la cuenta: busca los datos que sí sirven.', '5 · 2 = 10 helados y 10 · 3 000 = 30 000.')],
    ['Dibujar con barras',
      mira(barras, 'Cuando un problema compara cantidades, un **dibujo con barras** muestra la cuenta sin adivinar.', { val: 12, sc: 5, vz: 2, ex: 0, k: 0, mt: 0, sv: 0, la: 'Lucas', lb: 'Marta', tot: '', t: '', r: '' }, [
        ['Marta tiene el doble de canicas que Lucas. Lucas: un bloque; Marta: dos bloques iguales.', { t: 'Marta tiene el doble' }],
        ['Entre los dos tienen 36. Abajo van juntos: tres bloques iguales.', { k: 1, tot: '36', r: '3 bloques = 36' }],
        ['Tres bloques iguales son 36: cada bloque vale 36 ÷ 3 = 12.', { sv: 1, r: '36 ÷ 3 = 12' }],
        ['Lucas tiene 12 y Marta 2 · 12 = 24. Comprobación: 12 + 24 = 36.', { r: '12 y 24' }],
        ['Si Marta tuviera 6 más que Lucas, su barra sería un bloque y un pedazo de 6.', { vz: 1, ex: 6, sv: 0, k: 0, tot: '', t: 'Marta tiene 6 más', r: 'un bloque y 6' }],
      ], 'Barras: «el doble» son dos bloques iguales; «6 más» es un bloque y un pedazo.'),
      haz(barras, 'Pía tiene el **triple** de stickers que Tomás; juntos tienen **48**. Estira el bloque de Tomás hasta que los de abajo lleguen a la marca.', { val: 2, sc: 5, vz: 3, ex: 0, k: 1, mt: 48, sv: 1, la: 'Tomás', lb: 'Pía', tot: '', t: '', r: '' },
        [sl('val', 2, 20, 'stickers de Tomás')], { val: 12 }, 'Tomás es un bloque y Pía tres: son cuatro bloques iguales.', '48 ÷ 4 = 12: Tomás 12 y Pía 36.')],
    ['Barras con «más»',
      mira(barras, 'Si uno tiene **tanto más** que el otro, se quita primero ese pedazo y quedan barras iguales.', { val: 20, sc: 4, vz: 1, ex: 10, k: 1, mt: 0, sv: 0, la: 'Ciro', lb: 'Dana', tot: '50', t: 'Dana tiene 10 000 más', r: '' }, [
        ['Ciro y Dana tienen 50 000 entre los dos, y Dana tiene 10 000 más.', { r: 'juntos: 50 000' }],
        ['Dana es un bloque como el de Ciro más un pedazo de 10 000.', { r: 'un bloque + 10 000' }],
        ['Quitamos el pedazo: 50 000 − 10 000 = 40 000 quedan en dos bloques iguales.', { ex: 0, tot: '40', r: '50 − 10 = 40' }],
        ['Cada bloque: 40 000 ÷ 2 = 20 000. Ciro tiene 20 000.', { sv: 1, r: '40 ÷ 2 = 20' }],
        ['Dana: 20 000 + 10 000 = 30 000. Comprobación: 20 000 + 30 000 = 50 000.', { ex: 10, tot: '50', r: '20 000 y 30 000' }],
      ], 'Con «más»: se quita la diferencia, se reparte en partes iguales y se devuelve.'),
      cas('Entre Sergio y Lina tienen **50** láminas; Lina tiene **8** más.', [['$\\text{Sergio}$', '21'], ['$\\text{Lina}$', '29']],
        ['21', '29', '25', '42', '58'], 'Quita primero las 8 de más y reparte lo que queda en dos.', '50 − 8 = 42, 42 ÷ 2 = 21 y 21 + 8 = 29.')],
    ['Hacia atrás',
      mira(vuelta({ ops: ['× 2', '− 6 000'], inv: ['÷ 2', '+ 6 000'], vals: ['10 000', '20 000', '14 000'] }),
        'Si conoces el **final** de la historia, puedes devolverte paso a paso hasta el comienzo.', { k: 0, t: '', r: '' }, [
        ['Simón duplicó su plata, luego gastó 6 000 y le quedaron 14 000. ¿Con cuánto empezó?', { t: 'el final: 14 000' }],
        ['De ida: comienzo, por 2, menos 6 000, final. El comienzo es lo que no sabemos.', { r: 'el comienzo es ?' }],
        ['Nos devolvemos desde el último paso, haciendo lo contrario: lo que se restó, se suma.', { k: 1, r: '14 000 + 6 000 = 20 000' }],
        ['Antes había duplicado: lo contrario de duplicar es partir en dos.', { k: 2, r: '20 000 ÷ 2 = 10 000' }],
        ['Empezó con 10 000. Comprobación: 10 000 · 2 = 20 000 y 20 000 − 6 000 = 14 000.', { r: 'empezó con 10 000' }],
      ], 'Hacia atrás: desde el final, cada paso al revés y en el orden contrario.'),
      cas('Un número se multiplicó por **3**, se le sumó **6** y dio **30**. Devuélvete.', [['$\\text{antes de sumar 6}$', '24'], ['$\\text{el número}$', '8']],
        ['24', '8', '36', '12', '10'], 'Empieza por el último paso: lo que se sumó, se resta.', '30 − 6 = 24 y 24 ÷ 3 = 8.')],
    ['Estimar y comprobar',
      mira(estima([[8900, 'cuaderno'], [21300, 'colores'], [14600, 'tijeras']], 50000), 'Antes de pagar, **una cuenta redondeada** dice si el resultado tiene sentido.', { k: 0, s: 0, t: '', r: '' }, [
        ['En la papelería, Sofía lleva un cuaderno de 8 900, colores de 21 300 y tijeras de 14 600.', { t: 'tres precios, en miles' }],
        ['Redondeamos cada precio al mil más cercano: 9 000, 21 000 y 15 000.', { k: 1, r: '9 + 21 + 15' }],
        ['La estimación es fácil de sumar: 9 000 + 21 000 + 15 000 = 45 000.', { s: 1, r: 'cerca de 45 000' }],
        ['La cuenta exacta da 44 800: muy cerca. Si diera 4 480 o 448 000, algo estaría mal.', { r: 'exacta: 44 800' }],
        ['Comprobar es otra cosa: poner la respuesta en la historia y ver si cumple todo.', { r: 'estimar y comprobar' }],
      ], 'Estimar avisa si el resultado es razonable; comprobar, si cumple la historia.'),
      cas('Estima redondeando al **mil** más cercano: **3 900** + **7 200** + **5 800**.', [['$\\text{estimación}$', '17 000'], ['$\\text{cuenta exacta}$', '16 900']],
        ['17 000', '16 900', '15 000', '169 000', '1 690'], 'Redondea cada uno antes de sumar y compara con la cuenta exacta.', '4 000 + 7 000 + 6 000 = 17 000; la exacta da 16 900.')],
    ['Errores comunes',
      mira(papel([['Usar todos los números que aparecen.', 'e'], ['Responder otra cosa que la pregunta.', 'e'], ['No comprobar al final.', 'e'], ['Datos, dibujo, cuentas y revisar.', 'o']]),
        'Tres tropiezos de los problemas largos. Míralos una vez para **no caer** en ellos.', { k: 0, t: '', r: '' }, [
        ['Error 1: meter en la cuenta un dato que sobra, como la hora o el color.', { k: 1, t: 'tropiezos de siempre' }],
        ['Error 2: hallar algo que no se pide, como el gasto cuando preguntan las vueltas.', { k: 2 }],
        ['Error 3: no revisar. Si un bebé resulta de 45 años, algo falló.', { k: 3 }],
        ['El remedio es un plan corto: separar datos, dibujar, calcular y comprobar.', { k: 4, r: 'un plan en cuatro pasos' }],
      ], 'Antes de responder: ¿usé los datos que sirven, respondí la pregunta y comprobé?'),
      cas('Un bebé de **2** años y su papá de **31** toman el bus de las **8**. ¿Cuántos años le lleva el papá?', [['$\\text{diferencia de edades}$', '29'], ['$\\text{dato que sobra}$', '8']],
        ['29', '8', '33', '2', '31'], 'La hora del bus no tiene que ver con las edades.', '31 − 2 = 29 años; la hora del bus sobra.')],
    ['Ahora sí, un problema',
      haz(barras, 'Un cuaderno y un lápiz cuestan **9 000**; el cuaderno vale **5 000** más. Estira el bloque del lápiz (en miles) hasta que los de abajo lleguen a la marca.', { val: 0, sc: 12, vz: 1, ex: 5, k: 1, mt: 9, sv: 1, la: 'lápiz', lb: 'cuaderno', tot: '', t: '', r: '' },
        [sl('val', 0, 7, 'lápiz (miles)')], { val: 2 }, 'Quita los 5 000 de más y reparte lo que queda en dos.', '9 000 − 5 000 = 4 000 y 4 000 ÷ 2 = 2 000.')],
  ], 'Varios pasos: separar datos, dibujar, plantear, calcular y comprobar.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('ari-problemas-1', {
    'Desde cero: nivelar torres': ['pb-nivela'], 'La suma escondida': ['pb-suma-total', 'pb-cual-promedio'], 'El dato que falta': ['pb-falta-dato'],
    'Alguien entra o sale': ['pb-entra-sale'], 'Notas que pesan más': ['pb-ponderado'], 'Errores comunes': ['pb-trampa-promedios'], 'Ahora sí, un problema': ['pb-tiro-promedio'],
  });
  reparte('ari-problemas-2', {
    'Desde cero: dar más a quien puso más': ['pb-bolsa-partes'], 'Por partes': ['pb-total-desde-parte'], 'Por aportes o por horas': ['pb-vaca-vuelto', 'pb-horas-cosecha'],
    'Al revés: el reparto inverso': ['pb-faltas-partes', 'pb-fincas-camino'], 'Comprobar el reparto': ['pb-reparto-revisa'], 'Ahora sí, un problema': ['pb-tiro-tajada'],
  });
  reparte('ari-problemas-3', {
    'Desde cero: prestar cuesta': ['pb-escalera-interes'], 'La escalera pareja': ['pb-cdt-anos'], 'La fórmula': ['pb-formula-interes'], 'Meses y años': ['pb-ano-en-meses'],
    'Hallar el tiempo o la tasa': ['pb-cuantos-meses', 'pb-cual-tasa'], 'Simple y compuesto': ['pb-simple-compuesto'], 'Ahora sí, un problema': ['pb-tiro-alcancia'],
  });
  reparte('ari-problemas-4', {
    'Desde cero: una historia con números': ['pb-bus-datos'], 'Separar los datos': ['pb-plan-tienda'], 'Dibujar con barras': ['pb-barras-veces'], 'Barras con «más»': ['pb-barras-mas'],
    'Hacia atrás': ['pb-hacia-atras'], 'Estimar y comprobar': ['pb-estima-mercado', 'pb-revisa-respuesta'], 'Ahora sí, un problema': ['pb-tiro-pasos'],
  });
}
