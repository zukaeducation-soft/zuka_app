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
