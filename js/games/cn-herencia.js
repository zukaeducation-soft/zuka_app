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
