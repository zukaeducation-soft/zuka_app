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
