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
