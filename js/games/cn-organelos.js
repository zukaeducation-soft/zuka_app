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
