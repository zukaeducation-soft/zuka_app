// Preicfes · Matemáticas · mundo icf-ma-proporcion: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Cuatro ambientes, uno por lección: 1 · mapas y maquetas (papel de cartógrafo), 2 · la tienda (etiquetas, facturas, cajas),
// 3 · la obra (cuadrillas, hornos, engranajes), 4 · la carretera (carros, motos, relojes). Nada dice el resultado mientras se
// responde: lo que se ve en vivo es lo que armó el estudiante; la cuenta y la escena verdadera salen al comprobar o al lanzar.
const MAPRO = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const casi = (a, b) => Math.abs(a - b) < 1e-9;
  const lin = (a, b, t) => a + (b - a) * t;
  // Persona de pie (cabeza y cuerpo), carro y moto vistos de lado, bandera y reloj.
  const gente = (K, x, y, cls = 'fA', s = 1) => K.c(x, y - 15 * s, 4 * s, cls) + K.r(x - 4 * s, y - 10 * s, 8 * s, 10 * s, cls, 3);
  const carro = (K, x, y, cls = 'fA') => K.r(x - 15, y - 9, 30, 10, cls, 3) + K.r(x - 8, y - 15, 16, 7, cls, 3) + K.c(x - 8, y + 2, 3.5, 'fk') + K.c(x + 8, y + 2, 3.5, 'fk');
  const moto = (K, x, y, cls = 'fA') => K.c(x - 8, y, 5, 'fn') + K.c(x + 8, y, 5, 'fn') + K.l(x - 8, y, x + 2, y - 8, '') + K.l(x + 2, y - 8, x + 8, y, '') + K.c(x + 1, y - 13, 3.5, cls);
  const bandera = (K, x, y, cls = 'fG', ola = 0) => K.l(x, y, x, y - 26, '') + K.p([[x, y - 26], [x + 15, y - 21 + ola], [x, y - 15]], cls);
  const reloj = (K, x, y, h) => { const a = (90 - (h % 12) * 30) * Math.PI / 180; return K.c(x, y, 13, 'fc') + K.l(x, y, x + 9 * Math.cos(a), y - 9 * Math.sin(a), 'la') + K.c(x, y, 1.6, 'fk'); };
  const riel = (K, x0, x1, y, mn, mx, paso, et, fmt = N) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    const n = Math.round((mx - mn) / paso), cada = Math.max(1, Math.ceil(n / 10));
    for (let i = 0; i <= n; i += cada) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 4, x, y + 4, 'lm') + K.t(x, y + 17, fmt(mn + i * paso), 's tm'); }
    return s + (et ? K.t(x0, y - 12, et, 's tm', 'start') : '');
  };
  const enR = (x0, x1, mn, mx) => v => x0 + (v - mn) / (mx - mn) * (x1 - x0);
  const deR = (x0, x1, mn, mx) => x => mn + (x - x0) / (x1 - x0) * (mx - mn);
  const DRAG = { tile: '●', slot: 'ahí' };

  // ══════════════════════════════════════════════ Lección 1 · Razones y escalas: mapas y maquetas ══════════════════════════════

  // 1 · La maqueta que se agranda: se predice cuántos tarros pide la fachada grande y se pinta de verdad. Cada medida se
  // multiplica por k; los cuadros (el área), por k · k. El error típico (multiplicar solo por k) se puede armar.
  const MQ = { col: 262, y0: 206, y1: 40 };
  const mqY = (p, n) => MQ.y0 - (n - 1) / (p.max - 1) * (MQ.y0 - MQ.y1);
  XG.ensayo('maqueta-pintura', {
    guia: [['drag', 'Sube la pila de tarros y toca ▶: la fachada grande se pinta con lo que pusiste.', DRAG]],
    pie: 'Pon los tarros para la fachada grande y lánzala.', alto: () => 236, ms: 2400,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MQ.col, mqY(p, v.n)], de: (x, y) => 1 + (MQ.y0 - y) / (MQ.y0 - MQ.y1) * (p.max - 1) }],
    logra: (v, p) => v.n === p.t * p.k * p.k,
    resultado: (v, p) => { const c = p.a * p.b / p.t, tot = p.a * p.b * p.k * p.k, pin = v.n * c; return pin < tot ? `Alcanzó para ${N(pin)} de los ${tot} cuadros de la fachada grande.` : pin > tot ? `La fachada quedó pintada y sobraron ${N((pin - tot) / c)} tarros.` : 'La pintura alcanzó justo, sin que sobrara nada.'; },
    sol: p => ({ n: p.t * p.k * p.k }), texto: p => `${p.t * p.k * p.k} tarros`,
    aviso: (v, p) => `Cada medida se multiplicó por ${p.k}: la fachada grande no tiene ${p.k} veces más cuadros, tiene ${p.k} × ${p.k} veces más.`,
    bien: (v, p) => `Caben ${p.k} × ${p.k} = ${p.k * p.k} maquetas en la fachada grande: ${p.k * p.k} × ${p.t} = ${p.t * p.k * p.k} tarros.`,
    lee: (v, p) => `$${p.t} \\cdot ${p.k}^2 = ${p.t * p.k * p.k}$`,
    dib(v, K, p, t, mem) {
      const c = p.a * p.b / p.t, A = p.a * p.k, B = p.b * p.k, tot = A * B, u = Math.min(12, 108 / A), x0 = 80, base = 176, y0 = base - B * u;
      // La maqueta pequeña, con su pintura.
      let s = K.t(40, 70, 'maqueta', 's tm') + K.p([[16, 112 - p.b * 9], [40, 96 - p.b * 9], [64, 112 - p.b * 9]], 'fz');
      for (let i = 0; i < p.a; i++) for (let j = 0; j < p.b; j++) s += K.r(17 + i * 46 / p.a, 112 - (j + 1) * 9, 46 / p.a - 1, 8, 'fa', 1);
      s += K.t(40, 132, `${p.t} ${p.t === 1 ? 'tarro' : 'tarros'}`, 's tg') + K.l(16, 114, 64, 114, 'lm');
      // La fachada grande: cada medida por k.
      const pinta = t > 0 ? Math.min(tot, Math.floor(v.n * c * Math.min(1, t * 1.15) + 1e-9)) : 0;
      s += K.p([[x0 - 6, y0], [x0 + A * u / 2, y0 - 34], [x0 + A * u + 6, y0]], 'fz');
      for (let k = 0; k < tot; k++) { const i = k % A, j = Math.floor(k / A); s += K.r(x0 + i * u, base - (j + 1) * u, u - 1, u - 1, k < pinta ? 'fa' : 'fc', 1); }
      s += K.cota(x0, base + 12, x0 + A * u, base + 12, `× ${p.k} de ancho`) + K.t(x0 + A * u + 10, (y0 + base) / 2, `× ${p.k}`, 's tm', 'start') + K.t(x0 + A * u + 10, (y0 + base) / 2 + 14, 'de alto', 's tm', 'start');
      if (t > 0.9 && v.n * c > tot) s += K.r(x0 + A * u - 10, base - 3, 10 + Math.min(40, (v.n * c - tot) * 1.2), 6, 'fa', 3);
      // La pila de tarros: lo que puso el estudiante (y las de los intentos anteriores, tenues).
      mem.rastros.forEach(r => { const y = mqY(p, r.v.n); s += K.l(MQ.col - 16, y, MQ.col + 16, y, 'lm rastro') + K.t(MQ.col + 20, y + 4, r.v.n, 's tm rastro', 'start'); });
      const y = mqY(p, v.n), gasta = t > 0 ? Math.min(1, t * 1.15) : 0;
      s += K.r(MQ.col - 11, y, 22, MQ.y0 + 8 - y, 'fG', 3) + K.l(MQ.col - 14, MQ.y0 + 9, MQ.col + 14, MQ.y0 + 9, 'lm');
      for (let k = 1; k < v.n; k++) { const yy = mqY(p, k + 1) + (mqY(p, k) - mqY(p, k + 1)) / 2; if (v.n <= 20 || k % 2 === 0) s += K.l(MQ.col - 11, yy, MQ.col + 11, yy, 'lm'); }
      if (gasta) s += K.r(MQ.col - 11, y, 22, (MQ.y0 + 8 - y) * gasta, 'fc', 3);
      return s + K.t(MQ.col - 18, y + 4, `${N(v.n)}`, 'ta', 'end') + K.t(MQ.col, 26, 'tarros', 's tm');
    },
  });

  // 2 · La jarra de dos condiciones: el mismo sabor que el modelo y llena justo hasta la raya. El color se ve al comprobar.
  const JA = { x: 150, w: 64, base: 204, u: 6.4 };
  const jaY = h => JA.base - h * JA.u;
  XG.tacto('jarra-sabor', {
    guia: [['drag', 'Sube el jugo por la izquierda de la jarra y el agua por la derecha.', DRAG]],
    ini: () => ({ j: 0, a: 0 }), alto: () => 228, pie: 'Llena la jarra con jugo y agua.',
    asas: p => {
      const lim = v => v.j + v.a <= p.max;
      return [{ k: 'j', min: 0, max: p.max, paso: 1, cara: XG.asa.v, limita: lim, en: v => [JA.x - 18, jaY(v.j)], de: (x, y) => (JA.base - y) / JA.u },
        { k: 'a', min: 0, max: p.max, paso: 1, cara: XG.asa.v, limita: lim, en: v => [JA.x + JA.w + 18, jaY(v.j + v.a)], de: (x, y, v) => (JA.base - y) / JA.u - v.j }];
    },
    ok: (v, p) => v.j > 0 && v.j * p.m[1] === v.a * p.m[0] && v.j + v.a === p.total,
    sol: p => { const k = p.total / (p.m[0] + p.m[1]); return { j: p.m[0] * k, a: p.m[1] * k }; },
    texto: p => { const k = p.total / (p.m[0] + p.m[1]); return `${p.m[0] * k} de jugo y ${p.m[1] * k} de agua`; },
    vivo: v => `$\\text{jugo: } ${N(v.j)} \\qquad \\text{agua: } ${N(v.a)}$`,
    dib(v, K, p, f) {
      const [mj, ma] = p.m;
      let s = K.t(48, 40, 'modelo', 's tm');
      for (let i = 0; i < mj + ma; i++) s += K.r(34, 176 - i * 13, 28, 11, i < mj ? 'fg' : 'ag', 3);
      s += K.t(48, 200, `${mj} : ${ma}`, 's tg');
      const tope = jaY(p.max);
      s += K.r(JA.x, jaY(v.j), JA.w, v.j * JA.u, 'fg', 0) + K.r(JA.x, jaY(v.j + v.a), JA.w, v.a * JA.u, 'ag', 0);
      s += K.pl([[JA.x, tope - 6], [JA.x, JA.base], [JA.x + JA.w, JA.base], [JA.x + JA.w, tope - 6]], 'gr');
      for (let h = 3; h <= p.max; h += 3) s += K.l(JA.x + JA.w - 8, jaY(h), JA.x + JA.w, jaY(h), 'lm');
      s += K.l(JA.x - 4, jaY(p.total), JA.x + JA.w + 4, jaY(p.total), 'lg d') + K.t(JA.x + JA.w + 36, jaY(p.total) + 4, 'raya', 's tg', 'start');
      if (f > 0) {
        const dulce = v.j * ma > v.a * mj, agua = v.j * ma < v.a * mj, dice = dulce ? 'más dulce' : agua ? 'más aguada' : 'igual al modelo';
        s += K.f(f, K.t(JA.x + JA.w / 2, 26, dice, dulce || agua ? 'tf' : 'to'));
      }
      return s;
    },
    aviso: (v, p) => (v.j + v.a !== p.total ? `La jarra quedó con ${N(v.j + v.a)} vasos y debía llegar a la raya de ${p.total}.` : `Con ${v.j} de jugo y ${v.a} de agua no sabe igual: el modelo lleva ${p.m[0]} de jugo por cada ${p.m[1]} de agua.`),
    bien: (v, p) => `La raya tiene ${p.total} vasos, que son ${p.total / (p.m[0] + p.m[1])} veces los ${p.m[0] + p.m[1]} del modelo: ${v.j} de jugo y ${v.a} de agua.`,
    lee: (v, p) => `$${v.j} : ${v.a} = ${p.m[0]} : ${p.m[1]}$`,
  });

  // 3 · El pueblo en el mapa: la escala no se dice; se deduce de A y B. Se pone C y un ciclista recorre el camino con su odómetro.
  const PM = { x0: 30, u: 22, y: 112, regla: 170 };
  XG.ensayo('pueblo-mapa', {
    guia: [['drag', 'Corre el pueblo C por la carretera y toca ▶: el ciclista mide el camino.', DRAG]],
    pie: 'Ubica el pueblo C en la carretera y lanza al ciclista.', alto: () => 232, ms: 2200,
    ini: () => ({ c: 1 }),
    asas: p => [{ k: 'c', min: 0.5, max: p.max, paso: 0.5, cara: XG.asa.h, teclaH: true, en: v => [PM.x0 + PM.u * v.c, PM.y], de: x => (x - PM.x0) / PM.u }],
    logra: (v, p) => casi(v.c * p.ab / p.cm, p.ac),
    resultado: (v, p) => `El odómetro marcó ${N(v.c * p.ab / p.cm)} km al llegar a tu pueblo C.`,
    sol: p => ({ c: p.ac * p.cm / p.ab }), texto: p => `${N(p.ac * p.cm / p.ab)} cm del mapa`,
    aviso: (v, p) => `Entre A y B hay ${p.cm} cm del mapa para ${p.ab} km de verdad: así se sabe cuántos kilómetros vale cada centímetro.`,
    bien: (v, p) => `${p.ab} km en ${p.cm} cm son ${N(p.ab / p.cm)} km por centímetro: ${p.ac} km son ${N(p.ac * p.cm / p.ab)} cm.`,
    lee: (v, p) => `$${p.ac} \\div ${N(p.ab / p.cm)} = ${N(p.ac * p.cm / p.ab)}\\ \\text{cm}$`,
    dib(v, K, p, t, mem) {
      const X = c => PM.x0 + PM.u * c, kpc = p.ab / p.cm;
      // Curvas de nivel y un río: el papel del cartógrafo.
      let s = K.arc(270, 54, 18, 0, 360, 'lr') + K.arc(270, 54, 32, 0, 360, 'lr') + K.arc(270, 54, 46, 0, 360, 'lr') + K.arc(76, 196, 26, 0, 360, 'lr');
      s += K.pl([[150, 18], [140, 50], [160, 80], [146, 140], [162, 160]], 'la d');
      s += K.l(PM.x0, PM.y, X(p.max) + 6, PM.y, 'lm gr') + K.l(PM.x0, PM.y, X(p.max) + 6, PM.y, 'ls d');
      s += K.c(X(0), PM.y, 7, 'fz') + K.t(X(0), PM.y - 14, 'A', '') + K.c(X(p.cm), PM.y, 7, 'fz') + K.t(X(p.cm), PM.y - 14, 'B', '');
      s += K.l(X(0), PM.y - 32, X(p.cm), PM.y - 32, 'lg') + K.l(X(0), PM.y - 36, X(0), PM.y - 28, 'lg') + K.l(X(p.cm), PM.y - 36, X(p.cm), PM.y - 28, 'lg') + K.t((X(0) + X(p.cm)) / 2, PM.y - 40, `${p.ab} km de verdad`, 's tg');
      // La regla del mapa, en centímetros.
      s += K.l(PM.x0, PM.regla, X(p.max), PM.regla, 'lm');
      for (let c = 0; c <= p.max; c++) s += K.l(X(c), PM.regla - 5, X(c), PM.regla + 1, 'lm') + (c % 2 === 0 ? K.t(X(c), PM.regla + 15, c, 's tm') : '');
      s += K.t(X(p.max) + 4, PM.regla + 15, 'cm', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(X(r.v.c), PM.y + 8, X(r.v.c), PM.y + 24, 'lm rastro') + K.t(X(r.v.c), PM.y + 36, `${N(r.v.c * kpc)} km`, 's tm rastro'); });
      s += bandera(K, X(v.c), PM.y - 6, 'fG') + K.t(X(v.c) + 8, PM.y + 26, 'C', 'ta', 'start');
      if (t > 0) {
        const c = v.c * t;
        s += K.l(PM.x0, PM.y, X(c), PM.y, 'la gr') + K.c(X(c), PM.y - 4, 6, 'fA') + K.r(X(c) - 30, PM.y + 40, 60, 20, 'fc', 4) + K.t(X(c), PM.y + 54, `${N(c * kpc)} km`, 's ta');
      }
      return s;
    },
  });

  // 4 · La foto que se amplía sin deformarse y llena el marco: dos condiciones a la vez. Al comprobar se imprime la foto.
  const FM = { x: 100, y: 24, u: 14 };
  XG.tacto('foto-marco', {
    guia: [['drag', 'Arrastra la esquina de la foto: crece de ancho y de alto.', DRAG]],
    ini: p => ({ w: p.r[0], h: p.r[1] }), alto: () => 236, pie: 'Arrastra la esquina de la foto.',
    asas: () => [{ k: ['w', 'h'], min: [1, 1], max: [16, 13], paso: [0.5, 0.5], cara: XG.asa.xy, en: v => [FM.x + FM.u * v.w, FM.y + FM.u * v.h], de: (x, y) => [(x - FM.x) / FM.u, (y - FM.y) / FM.u] }],
    ok: (v, p) => casi(v.w * p.r[1], v.h * p.r[0]) && v.w <= p.W && v.h <= p.H && (v.w === p.W || v.h === p.H),
    sol: p => { const k = Math.min(p.W / p.r[0], p.H / p.r[1]); return { w: p.r[0] * k, h: p.r[1] * k }; },
    texto: p => { const k = Math.min(p.W / p.r[0], p.H / p.r[1]); return `${N(p.r[0] * k)} × ${N(p.r[1] * k)}`; },
    vivo: v => `$${N(v.w)} \\times ${N(v.h)}$`,
    dib(v, K, p, f) {
      const foto = (x, y, w, h, u) => {
        const X = a => x + a * w * u, Y = b => y + b * h * u;
        return K.r(x, y, w * u, h * u, 'fa', 2) + `<ellipse class="xf fG sn" cx="${K.n(X(0.72))}" cy="${K.n(Y(0.28))}" rx="${K.n(w * u * 0.1)}" ry="${K.n(h * u * 0.1 * p.r[0] / p.r[1])}"/>`
          + K.p([[X(0), Y(1)], [X(0.32), Y(0.42)], [X(0.55), Y(0.7)], [X(0.72), Y(0.55)], [X(1), Y(1)]], 'fz');
      };
      let s = K.t(42, 22, 'original', 's tm') + foto(14, 32, p.r[0], p.r[1], 14) + K.t(42, 32 + p.r[1] * 14 + 16, `${p.r[0]} × ${p.r[1]}`, 's tm');
      s += f > 0 ? foto(FM.x, FM.y, v.w, v.h, FM.u) : K.r(FM.x, FM.y, v.w * FM.u, v.h * FM.u, 'fc', 2) + K.l(FM.x, FM.y, FM.x + v.w * FM.u, FM.y + v.h * FM.u, 'ls d');
      s += K.r(FM.x - 4, FM.y - 4, p.W * FM.u + 8, p.H * FM.u + 8, 'fn', 4) + K.r(FM.x, FM.y, p.W * FM.u, p.H * FM.u, 'fn', 2);
      return s + K.t(FM.x + p.W * FM.u / 2, FM.y + p.H * FM.u + 22, `marco de ${p.W} × ${p.H}`, 's tg');
    },
    aviso: (v, p) => (!casi(v.w * p.r[1], v.h * p.r[0]) ? `Con ${N(v.w)} × ${N(v.h)} la foto se deforma: el ancho y el alto no crecieron por el mismo número.`
      : v.w > p.W || v.h > p.H ? `No se deforma, pero con ${N(v.w)} × ${N(v.h)} se sale del marco de ${p.W} × ${p.H}.` : 'No se deforma, pero aún puede crecer: debe tocar un borde del marco.'),
    bien: (v, p) => `El ancho pasó de ${p.r[0]} a ${N(v.w)}: se multiplicó por ${N(v.w / p.r[0])}; el alto también: ${p.r[1]} × ${N(v.w / p.r[0])} = ${N(v.h)}.`,
    lee: (v, p) => `$\\dfrac{${N(v.w)}}{${p.r[0]}} = \\dfrac{${N(v.h)}}{${p.r[1]}}$`,
  });

  // 5 · El plano que hay que reparar: cada pared lleva su medida real y la escala está escrita. Una está mal dibujada.
  const PL = { x: 30, y: 54, u: 32, alto: 96, regla: 176 };
  XG.tacto('plano-repara', {
    guia: [['drag', 'Mide cada pared con la regla y corre la que esté mal dibujada.', DRAG]],
    ini: p => ({ s: p.ini[0], a: p.ini[1] }), alto: () => 212, pie: 'Repara el plano moviendo las paredes.',
    asas: () => [{ k: 's', min: 1, max: 5, paso: 0.25, cara: XG.asa.h, teclaH: true, en: v => [PL.x + PL.u * v.s, PL.y + 37], de: x => (x - PL.x) / PL.u },
      { k: 'a', min: 1, max: 4, paso: 0.25, cara: XG.asa.h, teclaH: true, en: v => [PL.x + PL.u * (v.s + v.a), PL.y + 70], de: (x, y, v) => (x - PL.x) / PL.u - v.s }],
    ok: (v, p) => casi(v.s, p.sala * 100 / p.esc) && casi(v.a, p.alcoba * 100 / p.esc),
    sol: p => ({ s: p.sala * 100 / p.esc, a: p.alcoba * 100 / p.esc }),
    texto: p => `sala de ${N(p.sala * 100 / p.esc)} cm y alcoba de ${N(p.alcoba * 100 / p.esc)} cm`,
    dib(v, K, p, f) {
      const X = c => PL.x + PL.u * c, y0 = PL.y, y1 = PL.y + PL.alto;
      let s = K.t(PL.x, 24, `Escala 1 : ${mil(p.esc)}`, 's ta', 'start');
      s += K.r(X(0), y0, PL.u * v.s, PL.alto, 'fc', 0) + K.r(X(v.s), y0, PL.u * v.a, PL.alto, 'fc', 0);
      s += K.pl([[X(0), y0], [X(v.s + v.a), y0], [X(v.s + v.a), y1], [X(0), y1], [X(0), y0]], 'gr') + K.l(X(v.s), y0, X(v.s), y0 + 22, 'gr') + K.l(X(v.s), y0 + 52, X(v.s), y1, 'gr');
      s += K.t(X(v.s / 2), y0 + 58, 'sala', 's') + K.t(X(v.s / 2), y0 + 74, `${p.sala} m`, 's tg');
      s += K.t(X(v.s + v.a / 2), y0 + 22, 'alcoba', 's') + K.t(X(v.s + v.a / 2), y0 + 38, `${p.alcoba} m`, 's tg');
      s += K.l(PL.x, PL.regla, X(9), PL.regla, 'lm');
      for (let c = 0; c <= 9; c++) s += K.l(X(c), PL.regla - 6, X(c), PL.regla, 'lm') + K.t(X(c), PL.regla + 15, c, 's tm') + (c < 9 ? K.l(X(c + 0.5), PL.regla - 3, X(c + 0.5), PL.regla, 'lm') : '');
      s += K.t(X(9) + 6, PL.regla + 15, 'cm', 's tm', 'start');
      if (f > 0) {
        const bs = casi(v.s, p.sala * 100 / p.esc), ba = casi(v.a, p.alcoba * 100 / p.esc);
        s += K.f(f, K.l(X(0), y1 + 10, X(v.s), y1 + 10, bs ? 'lo gr' : 'lf gr') + K.l(X(v.s), y1 + 10, X(v.s + v.a), y1 + 10, ba ? 'lo gr' : 'lf gr'));
      }
      return s;
    },
    aviso: (v, p) => { const m = p.esc / 100, mal = !casi(v.s, p.sala / m) ? ['sala', v.s, p.sala] : ['alcoba', v.a, p.alcoba]; return `Cada centímetro del plano son ${N(m)} m. La pared de la ${mal[0]} mide ${N(mal[1])} cm, que serían ${N(mal[1] * m)} m y no ${mal[2]}.`; },
    bien: (v, p) => { const m = p.esc / 100; return `Un centímetro son ${N(m)} m: ${p.sala} ÷ ${N(m)} = ${N(p.sala / m)} cm y ${p.alcoba} ÷ ${N(m)} = ${N(p.alcoba / m)} cm.`; },
  });

  // 6 · La cosecha repartida: se ven los tres montones de sacos y se reconstruye la razón más simple que los produjo.
  const RC = { cols: [206, 252, 298], base: 196, u: 15 };
  const mcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const rcSol = p => { const g = mcd(mcd(p.sacos[0], p.sacos[1]), p.sacos[2]); return { a: p.sacos[0] / g, b: p.sacos[1] / g, c: p.sacos[2] / g }; };
  XG.tacto('razon-cosecha', {
    guia: [['drag', 'Sube o baja cada columna de bloques hasta armar la razón que explica los montones.', DRAG]],
    ini: () => ({ a: 1, b: 1, c: 1 }), alto: () => 226, pie: 'Arma la razón con las tres columnas.',
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 1, max: 9, paso: 1, cara: XG.asa.v, en: v => [RC.cols[i], RC.base - RC.u * v[k] - 10], de: (x, y) => (RC.base - 10 - y) / RC.u })),
    ok: (v, p) => v.a * p.sacos[1] === v.b * p.sacos[0] && v.b * p.sacos[2] === v.c * p.sacos[1],
    sol: rcSol, texto: p => { const g = rcSol(p); return `${g.a} : ${g.b} : ${g.c}`; },
    dib(v, K, p, f) {
      const grupo = p.sacos[0] / rcSol(p).a;
      let s = '';
      p.sacos.forEach((n, i) => {
        const x0 = 14 + i * 56;
        for (let k = 0; k < n; k++) s += K.r(x0 + (k % 5) * 9, 186 - Math.floor(k / 5) * 8, 8, 7, 'fg', 2);
        if (f > 0) for (let q = 0; q * grupo < n; q++) s += K.f(f, K.r(x0 - 2, 194 - (q + 1) * grupo / 5 * 8 - 1, 49, grupo / 5 * 8, 'fn', 3));
        s += K.t(x0 + 22, 212, p.nom[i], 's') + K.t(x0 + 22, 176 - Math.ceil(n / 5) * 8, `${n}`, 's tg');
      });
      s += K.t(252, 24, 'la razón', 's tm') + K.l(184, RC.base, 320, RC.base, 'lm');
      ['a', 'b', 'c'].forEach((k, i) => {
        for (let q = 0; q < Math.floor(v[k] + 1e-9); q++) s += K.r(RC.cols[i] - 14, RC.base - (q + 1) * RC.u, 28, RC.u - 2, 'fa', 3);
        s += K.t(RC.cols[i], RC.base + 16, `${N(v[k])}`, 'ta');
      });
      return s + K.t(229, RC.base + 16, ':', 'tm') + K.t(275, RC.base + 16, ':', 'tm');
    },
    aviso: v => `Con ${v.a} : ${v.b} : ${v.c} los montones no quedarían así: busca un tamaño de grupo que quepa exacto en los tres.`,
    bien: (v, p) => { const g = p.sacos[0] / v.a; return `Los tres montones se parten en grupos de ${g}: ${p.sacos.map(x => x / g).join(' : ')}.`; },
    lee: (v, p) => `$${p.sacos.join(' : ')} = ${v.a} : ${v.b} : ${v.c}$`,
  });

  // 7 · En movimiento: el dron vuela lo que se marque en el mapa. Se apunta en centímetros y, al soltar, despega.
  XG.suelta('dron-escala', {
    guia: [['drag', 'Estira el vuelo sobre el mapa y suelta: el dron despega.', DRAG]],
    alto: 206, ms: 1700, pie: 'Marca en el mapa cuánto vuela el dron y suelta.',
    asa: () => ({ min: 0.5, max: 12, paso: 0.5, ini: 0.5, cara: XG.asa.h, en: x => [36 + 24 * x, 96], de: px => (px - 36) / 24 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = c => 36 + 24 * c;
      let s = K.arc(250, 46, 16, 0, 360, 'lr') + K.arc(250, 46, 30, 0, 360, 'lr') + K.arc(80, 160, 22, 0, 360, 'lr') + K.pl([[180, 14], [196, 60], [184, 120], [204, 190]], 'la d');
      s += K.l(X(0), 150, X(12), 150, 'lm');
      for (let c = 0; c <= 12; c++) s += K.l(X(c), 145, X(c), 151, 'lm') + (c % 2 === 0 ? K.t(X(c), 166, c, 's tm') : '');
      s += K.t(X(12) + 4, 166, 'cm', 's tm', 'start') + K.r(X(0) - 9, 104, 18, 10, 'fz', 2) + K.t(X(0), 128, 'base', 's tm');
      if (f === 0) s += K.l(X(0), 96, X(x), 96, 'la d') + K.t(X(x), 76, `${N(x)} cm`, 's ta');
      else {
        const d = X(x * Math.min(1, f));
        s += K.l(X(0), 96, d, 96, 'la') + K.c(d - 6, 92, 4, 'fn') + K.c(d + 6, 92, 4, 'fn') + K.r(d - 5, 94, 10, 6, 'fA', 2);
        if (f >= 1) s += bandera(K, X(t.r), 140, casi(x, t.r) ? 'fo' : 'fG') + K.t(X(t.r), 186, `${t.km} km`, 's tg');
      }
      return s;
    },
    falla: (t, x) => `${N(x)} cm en ese mapa son ${N(x * t.k)} km de vuelo, no ${t.km}.`,
    cuenta: t => `$${t.km}\\ \\text{km} \\div ${t.k} = ${t.r}\\ \\text{cm}$`,
  });

  // ══════════════════════════════════════════════ Lección 2 · Porcentajes y cambios: la tienda ══════════════════════════════════

  // 8 · Dos rebajas seguidas contra una sola: se elige la rebaja única que deja el mismo precio y corren las dos cajas.
  const DR = { x0: 40, s: 1.08, sl: 196, sx0: 40, sx1: 268 };
  XG.ensayo('dos-rebajas', {
    guia: [['drag', 'Corre la etiqueta de la rebaja única y toca ▶: las dos cajas cobran a la vez.', DRAG]],
    pie: 'Elige la rebaja única y pon a correr las dos cajas.', alto: () => 232, ms: 2600,
    ini: () => ({ x: 0 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [enR(DR.sx0, DR.sx1, 0, p.max)(v.x), DR.sl], de: deR(DR.sx0, DR.sx1, 0, p.max) }],
    logra: (v, p) => casi(p.precio * (1 - v.x / 100), p.precio * (1 - p.d[0] / 100) * (1 - p.d[1] / 100)),
    resultado: (v, p) => `Con las dos rebajas pagas ${N(p.precio * (1 - p.d[0] / 100) * (1 - p.d[1] / 100))} mil; con una de ${v.x} %, ${N(p.precio * (1 - v.x / 100))} mil.`,
    sol: p => ({ x: Math.round((1 - (1 - p.d[0] / 100) * (1 - p.d[1] / 100)) * 100) }),
    texto: p => `una rebaja del ${Math.round((1 - (1 - p.d[0] / 100) * (1 - p.d[1] / 100)) * 100)} %`,
    aviso: (v, p) => `La segunda rebaja se saca del precio ya rebajado: no se suman ${p.d[0]} y ${p.d[1]}; se multiplican ${N(1 - p.d[0] / 100)} y ${N(1 - p.d[1] / 100)}.`,
    bien: (v, p) => { const q = (1 - p.d[0] / 100) * (1 - p.d[1] / 100); return `${N(1 - p.d[0] / 100)} × ${N(1 - p.d[1] / 100)} = ${N(q)}: queda el ${N(q * 100)} % y la rebaja única es del ${N(100 - q * 100)} %.`; },
    lee: (v, p) => `$${N(1 - p.d[0] / 100)} \\cdot ${N(1 - p.d[1] / 100)} = ${N(1 - v.x / 100)}$`,
    dib(v, K, p, t, mem) {
      const P = p.precio, w = x => x * DR.s * 250 / P, f1 = 1 - p.d[0] / 100, f2 = 1 - p.d[1] / 100;
      const a = t <= 0.5 ? P * lin(1, f1, t * 2) : P * f1 * lin(1, f2, (t - 0.5) * 2), b = P * lin(1, 1 - v.x / 100, t);
      let s = K.t(DR.x0, 22, `precio: ${P} mil`, 's tg', 'start');
      [[56, 'caja 1', `− ${p.d[0]} %, luego − ${p.d[1]} %`, a], [128, 'caja 2', `− ${v.x} % de una vez`, b]].forEach(([y, n, et, val]) => {
        s += K.t(DR.x0, y - 10, n, 's tm', 'start') + K.t(DR.x0 + 54, y - 10, et, 's ta', 'start');
        s += K.r(DR.x0, y, w(P), 24, 'fc', 4) + K.r(DR.x0, y, w(val), 24, 'fg', 4);
        if (t > 0) s += K.t(DR.x0 + w(val) + 6, y + 17, `${N(val)}`, 's', 'start');
      });
      if (t >= 1) s += K.r(DR.x0 - 6, 52, w(P) + 12, 108, casi(a, b) ? 'bien' : 'mal', 8);
      mem.rastros.forEach(r => { const x = enR(DR.sx0, DR.sx1, 0, p.max)(r.v.x); s += K.l(x, DR.sl - 10, x, DR.sl + 4, 'lm rastro'); });
      return s + riel(K, DR.sx0, DR.sx1, DR.sl, 0, p.max, 10, 'rebaja única (%)', x => x);
    },
  });

  // 9 · La etiqueta del precio de lista (la escena vive: la etiqueta se mece). En caja se rebaja; el cliente debe pagar lo dicho.
  const EL = { x: 292, y0: 200, y1: 40 };
  XG.tacto('etiqueta-lista', {
    guia: [['drag', 'Sube o baja el precio de la etiqueta en la regla de la derecha.', DRAG]],
    ini: p => ({ L: p.min }), alto: () => 224, vive: true, pie: 'Pon el precio de lista en la etiqueta.',
    asas: p => [{ k: 'L', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [EL.x, enR(EL.y0, EL.y1, p.min, p.max)(v.L)], de: (x, y) => deR(EL.y0, EL.y1, p.min, p.max)(y) }],
    ok: (v, p) => casi(v.L * (1 - p.d / 100), p.paga),
    sol: p => ({ L: p.paga / (1 - p.d / 100) }), texto: p => `${N(p.paga / (1 - p.d / 100))} mil`,
    vivo: v => `$\\text{precio de lista: } ${N(v.L)}\\ \\text{mil}$`,
    dib(v, K, p, f, mem) {
      const ang = Math.sin((mem.reloj || 0) * 2.2) * 7;
      let s = K.l(20, 30, 250, 30, 'gr') + K.l(110, 30, 110, 44, '') + K.pl([[96, 52], [110, 44], [124, 52]], '');
      s += K.p([[80, 54], [140, 54], [156, 76], [144, 82], [140, 70], [140, 150], [80, 150], [80, 70], [76, 82], [64, 76]], 'fa');
      s += K.t(110, 110, `− ${p.d} %`, 'b tg') + K.t(110, 128, 'en caja', 's tm');
      s += `<g transform="rotate(${K.n(ang)} 140 98)">` + K.l(140, 98, 176, 112, 'lm') + K.p([[172, 104], [226, 104], [236, 116], [226, 128], [172, 128]], 'fg') + K.c(178, 116, 2.5, 'fk') + K.t(204, 121, `${N(v.L)}`, 's') + '</g>';
      // La caja registradora: tapada hasta comprobar.
      s += K.r(36, 168, 104, 40, 'fz', 6) + K.r(48, 174, 80, 18, 'fc', 3);
      s += f > 0 ? K.f(f, K.t(88, 188, `paga ${N(v.L * (1 - p.d / 100))}`, `s ${casi(v.L * (1 - p.d / 100), p.paga) ? 'to' : 'tf'}`)) : K.t(88, 188, '— — —', 's tm');
      s += K.t(200, 182, 'debe pagar', 's tm') + K.t(200, 200, `${p.paga} mil`, 's tg');
      s += K.l(EL.x, EL.y0, EL.x, EL.y1, 'lm gr');
      for (let q = p.min; q <= p.max; q += 10) { const y = enR(EL.y0, EL.y1, p.min, p.max)(q); s += K.l(EL.x - 4, y, EL.x + 4, y, 'lm') + (q % 20 === 0 ? K.t(EL.x + 22, y + 4, q, 's tm', 'start') : ''); }
      return s;
    },
    aviso: (v, p) => `Con ${N(v.L)} mil en la etiqueta, el ${p.d} % son ${N(v.L * p.d / 100)} y en caja se pagan ${N(v.L * (1 - p.d / 100))}, no ${p.paga}.`,
    bien: (v, p) => `Lo que paga el cliente es el ${100 - p.d} % de la etiqueta: ${p.paga} ÷ ${N(1 - p.d / 100)} = ${N(v.L)} mil.`,
    lee: (v, p) => `$${N(v.L)} \\cdot ${N(1 - p.d / 100)} = ${p.paga}$`,
  });

  // 10 · El auditorio: se ven las sillas ocupadas; se corre la pared del fondo hasta que esas sean el porcentaje dicho.
  const SS = { x: 30, y: 58, c: 12, f: 16 };
  XG.tacto('salon-sillas', {
    guia: [['drag', 'Corre la pared del fondo: cada vez entra o sale una columna de sillas.', DRAG]],
    ini: p => ({ c: p.min }), alto: () => 206, pie: 'Corre la pared del fondo del auditorio.',
    asas: p => [{ k: 'c', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [SS.x + SS.c * v.c + 4, 166], de: x => (x - SS.x - 4) / SS.c }],
    ok: (v, p) => casi(p.ocup * 100, p.pct * p.fila * v.c),
    sol: p => ({ c: p.ocup * 100 / p.pct / p.fila }), texto: p => `${p.ocup * 100 / p.pct} sillas`,
    vivo: (v, p) => `$${N(p.fila * v.c)}\\ \\text{sillas}$`,
    dib(v, K, p, f) {
      const n = Math.round(v.c);
      let s = K.r(SS.x, 22, SS.c * p.max, 16, 'fz', 3) + K.t(SS.x + SS.c * p.max / 2, 34, 'escenario', 's');
      for (let i = 0; i < n; i++) for (let j = 0; j < p.fila; j++) { const k = i * p.fila + j; s += K.r(SS.x + i * SS.c + 1, SS.y + j * SS.f, SS.c - 3, SS.f - 4, k < p.ocup ? 'fA' : 'fc', 2); }
      s += K.l(SS.x + SS.c * v.c + 4, 46, SS.x + SS.c * v.c + 4, 150, 'gr');
      if (f > 0) { const pc = p.ocup / (p.fila * v.c) * 100; s += K.f(f, K.t(170, 196, `${p.ocup} de ${N(p.fila * v.c)}: el ${N(pc)} %`, casi(pc, p.pct) ? 'to' : 'tf')); }
      return s + K.t(SS.x, 192, `${p.ocup} ocupadas`, 's tg', 'start');
    },
    aviso: (v, p) => `Con ${N(p.fila * v.c)} sillas, las ${p.ocup} ocupadas son el ${N(p.ocup / (p.fila * v.c) * 100)} %, no el ${p.pct} %.`,
    bien: (v, p) => `Si el ${p.pct} % son ${p.ocup}, el 5 % son ${N(p.ocup * 5 / p.pct)} y el 100 % son 20 × ${N(p.ocup * 5 / p.pct)} = ${N(p.fila * v.c)} sillas.`,
    lee: (v, p) => `$${p.ocup} \\div ${N(p.pct / 100)} = ${N(p.fila * v.c)}$`,
  });

  // 11 · La factura en cadena: el rebajado alimenta el envío. Se arrastran las dos últimas líneas de la factura.
  const FC = { x: 74, s: 0.42 };
  const fcX = c => FC.x + c * FC.s;
  XG.tacto('factura-cadena', {
    guia: [['drag', 'Arrastra el final de cada línea de la factura, de arriba abajo.', DRAG]],
    ini: p => ({ r: p.p, t: p.p }), alto: () => 214, pie: 'Arrastra el final de las dos líneas de la factura.',
    asas: () => [['r', 112], ['t', 168]].map(([k, y]) => ({ k, min: 300, max: 600, paso: 5, cara: XG.asa.h, teclaH: true, en: v => [fcX(v[k]), y], de: x => (x - FC.x) / FC.s })),
    ok: (v, p) => casi(v.r, p.p * (1 - p.d / 100)) && casi(v.t, p.p * (1 - p.d / 100) * (1 + p.e / 100)),
    sol: p => ({ r: p.p * (1 - p.d / 100), t: Math.round(p.p * (1 - p.d / 100) * (1 + p.e / 100) * 1000) / 1000 }),
    texto: p => `${N(p.p * (1 - p.d / 100))} y ${N(p.p * (1 - p.d / 100) * (1 + p.e / 100))} mil`,
    dib(v, K, p, f) {
      let s = K.r(14, 18, 312, 184, 'fc', 6);
      for (let x = 22; x < 320; x += 12) s += K.l(x, 202, x + 6, 202, 'ls');
      [['precio', 56, p.p], [`− ${p.d} %`, 112, v.r], [`+ ${p.e} % de envío`, 168, v.t]].forEach(([et, y, val]) => {
        s += K.t(22, y - 16, et, 's tm', 'start') + K.r(FC.x, y - 9, fcX(val) - FC.x, 18, 'fg', 3);
      });
      s += K.t(fcX(p.p) + 6, 61, `${p.p}`, 's', 'start') + K.l(fcX(p.p), 30, fcX(p.p), 186, 'lm d');
      if (f > 0) {
        const R = p.p * (1 - p.d / 100), T = R * (1 + p.e / 100);
        s += K.f(f, K.r(fcX(R), 47, fcX(p.p) - fcX(R), 18, 'ff', 3) + K.t(fcX(v.r), 98, `${N(v.r)}`, `s ${casi(v.r, R) ? 'to' : 'tf'}`) + K.t(fcX(v.t), 154, `${N(v.t)}`, `s ${casi(v.t, T) ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => { const R = p.p * (1 - p.d / 100); return !casi(v.r, R) ? `La rebaja es el ${p.d} % de ${p.p}: el valor rebajado no es ${N(v.r)}.` : `El envío es el ${p.e} % de lo rebajado (${N(R)}), no del precio inicial: el total no es ${N(v.t)}.`; },
    bien: (v, p) => `${p.p} × ${N(1 - p.d / 100)} = ${N(v.r)}; ${N(v.r)} × ${N(1 + p.e / 100)} = ${N(v.t)}. El envío se saca de lo rebajado.`,
    lee: (v, p) => `$${p.p} \\cdot ${N(1 - p.d / 100)} \\cdot ${N(1 + p.e / 100)} = ${N(v.t)}$`,
  });

  // 12 · Salario contra canasta: se elige el aumento de cada año y corren las dos barras por dos años.
  const SC = { sl: 204, x0: 40, x1: 262, base: 150, u: 0.75 };
  XG.ensayo('salario-canasta', {
    guia: [['drag', 'Elige el aumento de cada año y toca ▶: las dos barras crecen dos años.', DRAG]],
    pie: 'Elige el aumento anual del salario y lánzalo.', alto: () => 234, ms: 2400,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.max, paso: 0.5, cara: XG.asa.h, teclaH: true, en: v => [enR(SC.x0, SC.x1, 0, p.max)(v.r), SC.sl], de: deR(SC.x0, SC.x1, 0, p.max) }],
    logra: (v, p) => Math.abs((1 + v.r / 100) ** 2 - (1 + p.sube / 100)) < 1e-9,
    resultado: (v, p) => `Con ${N(v.r)} % cada año, el salario subió ${N(((1 + v.r / 100) ** 2 - 1) * 100)} % en los dos años; la canasta, ${p.sube} %.`,
    sol: p => ({ r: Math.round((Math.sqrt(1 + p.sube / 100) - 1) * 1000) / 10 }), texto: p => `${N((Math.sqrt(1 + p.sube / 100) - 1) * 100)} % cada año`,
    aviso: () => 'Subir dos veces el mismo porcentaje no es sumarlo dos veces: el segundo aumento se calcula sobre el salario ya subido.',
    bien: (v, p) => `${N(1 + v.r / 100)} × ${N(1 + v.r / 100)} = ${N((1 + v.r / 100) ** 2)}: dos aumentos del ${N(v.r)} % dan justo el ${p.sube} %.`,
    lee: v => `$(${N(1 + v.r / 100)})^2 = ${N((1 + v.r / 100) ** 2)}$`,
    dib(v, K, p, t, mem) {
      const y1 = t <= 0.5 ? lin(1, 1 + v.r / 100, t * 2) : (1 + v.r / 100) * lin(1, 1 + v.r / 100, (t - 0.5) * 2), c = lin(1, 1 + p.sube / 100, t);
      const H = x => 100 * x * SC.u;
      let s = K.l(60, SC.base, 300, SC.base, 'lm');
      mem.rastros.forEach(r => { const h = H((1 + r.v.r / 100) ** 2); s += K.l(96, SC.base - h, 144, SC.base - h, 'lm rastro'); });
      s += K.r(100, SC.base - H(y1), 40, H(y1), 'fa', 4) + K.t(120, SC.base + 16, 'salario', 's') + K.r(210, SC.base - H(c), 40, H(c), 'fg', 4) + K.t(230, SC.base + 16, 'canasta', 's');
      s += K.l(84, SC.base - H(1), 270, SC.base - H(1), 'ls d') + K.t(276, SC.base - H(1) + 4, 'hoy', 's tm', 'start');
      if (t > 0) s += K.t(170, 24, t < 0.5 ? 'año 1' : 'año 2', 's tm') + K.t(120, SC.base - H(y1) - 6, `+${N((y1 - 1) * 100)} %`, 's ta') + K.t(230, SC.base - H(c) - 6, `+${N((c - 1) * 100)} %`, 's tg');
      if (t >= 1) s += K.r(94, SC.base - H(Math.max(y1, c)) - 22, 162, H(Math.max(y1, c)) + 24, Math.abs(y1 - c) < 1e-9 ? 'bien' : 'mal', 6);
      return s + riel(K, SC.x0, SC.x1, SC.sl, 0, p.max, 2, 'aumento de cada año (%)', x => x);
    },
  });

  // 13 · El colegio: dos cortes encadenados. El segundo porcentaje se saca del grupo que dejó el primero, no de todo el colegio.
  const CF = { x: 30, s: 0.56 };
  XG.tacto('colegio-futbol', {
    guia: [['drag', 'Corta la barra del colegio y, dentro del pedazo, corta otra vez.', DRAG]],
    ini: p => ({ f: p.n, o: 0 }), alto: () => 204, pie: 'Corta las dos barras.',
    asas: p => [{ k: 'f', min: 0, max: p.n, paso: 10, cara: XG.asa.h, teclaH: true, limita: v => v.o <= v.f, en: v => [CF.x + CF.s * v.f, 64], de: x => (x - CF.x) / CF.s },
      { k: 'o', min: 0, max: p.n / 2, paso: 5, cara: XG.asa.h, teclaH: true, limita: v => v.o <= v.f, en: v => [CF.x + CF.s * v.o, 148], de: x => (x - CF.x) / CF.s }],
    ok: (v, p) => casi(v.f, p.n * p.a / 100) && casi(v.o, p.n * p.a / 100 * p.b / 100),
    sol: p => ({ f: p.n * p.a / 100, o: p.n * p.a * p.b / 10000 }), texto: p => `${p.n * p.a / 100} juegan fútbol y ${p.n * p.a * p.b / 10000} son de once`,
    dib(v, K, p, f) {
      const X = n => CF.x + CF.s * n;
      let s = K.t(CF.x, 32, `colegio: ${p.n} estudiantes`, 's tm', 'start') + K.r(X(0), 52, CF.s * p.n, 24, 'fc', 4) + K.r(X(0), 52, CF.s * v.f, 24, 'fa', 4);
      if (v.f >= 60) s += K.t(X(v.f / 2), 68, 'fútbol', 's');
      s += K.l(X(0), 78, X(0), 134, 'lm d') + K.l(X(v.f), 78, X(v.f), 134, 'lm d');
      s += K.t(CF.x, 122, 'de los de fútbol:', 's tm', 'start') + K.r(X(0), 136, CF.s * v.f, 24, 'fa', 4) + K.r(X(0), 136, CF.s * Math.min(v.o, v.f), 24, 'fg', 4);
      if (v.o > 0) s += K.t(X(v.o) + 14, 182, 'de once', 's tg', 'start');
      if (f > 0) {
        const F = p.n * p.a / 100, O = F * p.b / 100;
        s += K.f(f, K.t(X(v.f), 46, `${N(v.f)}`, `s ${casi(v.f, F) ? 'to' : 'tf'}`) + K.t(X(v.o), 196, `${N(v.o)}`, `s ${casi(v.o, O) ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => (!casi(v.f, p.n * p.a / 100) ? `El ${p.a} % de ${p.n} no es ${N(v.f)}: halla primero el 10 %.` : `El ${p.b} % se saca de los ${N(v.f)} que juegan fútbol, no de los ${p.n} del colegio.`),
    bien: (v, p) => `${p.n} × ${N(p.a / 100)} = ${N(v.f)} juegan fútbol; de ellos, ${N(v.f)} × ${N(p.b / 100)} = ${N(v.o)} son de once.`,
    lee: (v, p) => `$${p.n} \\cdot ${N(p.a / 100)} \\cdot ${N(p.b / 100)} = ${N(v.o)}$`,
  });

  // 14 · En movimiento: el ascensor de los factores. Se lleva al factor del cambio y, al soltar, el precio sube o baja con él.
  const FA = { x: 92, y0: 206, y1: 26, mn: 0.3, mx: 1.8 };
  const faY = x => enR(FA.y0, FA.y1, FA.mn, FA.mx)(x);
  XG.suelta('factor-ascensor', {
    guia: [['drag', 'Sube o baja el ascensor hasta el factor del cambio y suéltalo.', DRAG]],
    alto: 222, ms: 1700, pie: 'Lleva el ascensor al factor y suéltalo.',
    asa: () => ({ min: FA.mn, max: FA.mx, paso: 0.05, ini: 1, cara: XG.asa.v, en: x => [FA.x, faY(x)], de: (px, py) => deR(FA.y0, FA.y1, FA.mn, FA.mx)(py) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(FA.x - 26, FA.y1 - 8, 52, FA.y0 - FA.y1 + 16, 'fc', 4);
      for (let q = 0.4; q <= FA.mx + 1e-9; q += 0.2) s += K.l(FA.x - 26, faY(q), FA.x + 26, faY(q), 'ls') + K.t(FA.x - 32, faY(q) + 4, `× ${N(q)}`, 's tm', 'end');
      s += K.l(FA.x - 30, faY(1), FA.x + 30, faY(1), 'lg') + K.t(FA.x - 32, faY(1) + 16, 'hoy', 's tg', 'end');
      const k = f > 0 ? lin(1, x, Math.min(1, f)) : x, y = faY(k);
      s += K.r(FA.x - 20, y - 12, 40, 24, 'fa', 3);
      const pr = p.base * (f > 0 ? k : 1);
      s += K.r(196, 96, 112, 46, 'fg', 8) + K.t(252, 115, 'precio', 's tm') + K.t(252, 134, `${N(pr)} mil`, '');
      if (f >= 1) s += K.r(190, 90, 124, 58, casi(x, t.r) ? 'bien' : 'mal', 10);
      else if (f === 0) s += K.t(FA.x + 34, y + 4, `× ${N(x)}`, 's ta', 'start');
      return s;
    },
    falla: (t, x, p) => `× ${N(x)} deja los ${p.base} mil en ${N(p.base * x)} mil. ${t.e}`,
    cuenta: t => `$${t.c} = ${N(t.r)}$`,
  });

  // ══════════════════════════════════════════════ Lección 3 · Regla de tres directa e inversa: la obra ══════════════════════════

  // 15 · La cuadrilla con plazo: se arma el equipo (obreros y horas por jornada) y la obra corre día por día.
  const CP = { wx: 26, wy: 34, bw: 19, bh: 12, dx: 26, dy: 128, hx: 304, hy0: 204, hy1: 124 };
  const cpSol = p => { for (let h = p.hmin; h <= p.hmax; h++) { const n = p.o * p.h * p.d / (p.plazo * h); if (Number.isInteger(n) && n <= p.nmax) return { n, h }; } return { n: 1, h: p.hmin }; };
  XG.ensayo('cuadrilla-plazo', {
    guia: [['drag', 'Corre el último obrero y sube la jornada; toca ▶ y la obra empieza.', DRAG]],
    pie: 'Arma la cuadrilla y empieza la obra.', alto: () => 236, ms: 2800, lanza: () => [312, 34],
    ini: p => ({ n: 1, h: p.hmin }),
    asas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [24 + 22 * (v.n - 1), 196], de: x => (x - 24) / 22 + 1 },
      { k: 'h', min: p.hmin, max: p.hmax, paso: 1, cara: XG.asa.v, en: v => [CP.hx, enR(CP.hy0, CP.hy1, p.hmin, p.hmax)(v.h)], de: (x, y) => deR(CP.hy0, CP.hy1, p.hmin, p.hmax)(y) }],
    logra: (v, p) => v.n * v.h * p.plazo === p.o * p.h * p.d,
    resultado: (v, p) => `Con ${v.n} obreros y jornadas de ${v.h} horas terminaron en ${N(p.o * p.h * p.d / (v.n * v.h))} días; el plazo era de ${p.plazo}.`,
    sol: cpSol, texto: p => { const s = cpSol(p); return `${s.n} obreros de ${s.h} horas`; },
    aviso: (v, p) => `El muro pide ${p.o} × ${p.h} × ${p.d} = ${p.o * p.h * p.d} horas de obrero; en ${p.plazo} días tocan ${p.o * p.h * p.d / p.plazo} horas de obrero por día.`,
    bien: (v, p) => `${p.o * p.h * p.d} ÷ ${p.plazo} = ${p.o * p.h * p.d / p.plazo} horas de obrero cada día: ${v.n} obreros × ${v.h} horas.`,
    lee: (v, p) => `$${v.n} \\cdot ${v.h} \\cdot ${p.plazo} = ${p.o * p.h * p.d}$`,
    dib(v, K, p, t, mem) {
      const W = p.o * p.h * p.d, D = W / (v.n * v.h), ver = Math.min(p.d, Math.max(D, p.plazo)), dia = t * ver, hecho = t > 0 ? Math.min(1, dia / D) : 0;
      const piezas = 40, llenas = Math.floor(piezas * hecho + 1e-9);
      let s = K.t(CP.wx, 22, 'el muro', 's tm', 'start');
      for (let k = 0; k < piezas; k++) { const i = k % 10, j = Math.floor(k / 10); s += K.r(CP.wx + i * CP.bw + (j % 2) * 4, CP.wy + 56 - j * (CP.bh + 2), CP.bw - 3, CP.bh, k < llenas ? 'fg' : 'fc', 2); }
      for (let d = 1; d <= p.d; d++) { const x = CP.dx + (d - 1) * 24; s += K.r(x, CP.dy, 20, 18, d <= dia + 1e-9 ? 'fa' : 'fc', 3) + K.t(x + 10, CP.dy + 13, d, 's'); }
      const xp = CP.dx + (p.plazo - 1) * 24 + 10;
      s += bandera(K, xp, CP.dy - 2, 'fG') + K.t(xp + 18, CP.dy - 16, 'plazo', 's tg', 'start');
      for (let i = 0; i < p.nmax; i++) s += i < v.n ? gente(K, 24 + 22 * i, 186, 'fA') : K.c(24 + 22 * i, 180, 3, 'fM');
      s += K.l(CP.hx, CP.hy0, CP.hx, CP.hy1, 'lm gr') + K.t(CP.hx, CP.hy1 - 14, 'jornada', 's tm') + K.t(CP.hx - 14, enR(CP.hy0, CP.hy1, p.hmin, p.hmax)(v.h) + 4, `${N(v.h)} h`, 's ta', 'end');
      if (mem.rastros.length) s += K.t(262, 64, mem.rastros.map(r => `${r.v.n} × ${r.v.h}`).join(' · '), 's tm rastro');
      if (t >= 1) s += K.t(175, 22, D <= p.d ? `terminaron en ${N(D)} días` : 'no alcanzaron en el calendario', `s ${casi(D, p.plazo) ? 'to' : 'tf'}`);
      return s;
    },
  });

  // 16 · La báscula del mercado (vive: la aguja respira). Se pone el mango; el precio queda tapado hasta comprobar.
  XG.tacto('bascula-mango', {
    guia: [['drag', 'Sube la pila de mangos sobre la báscula hasta lo que alcanza la plata.', DRAG]],
    ini: () => ({ k: 0.5 }), alto: () => 220, vive: true, pie: 'Pon mango en la báscula.',
    asas: p => [{ k: 'k', min: 0.5, max: p.max, paso: 0.5, cara: XG.asa.v, en: v => [132, 150 - 7 * v.k], de: (x, y) => (150 - y) / 7 }],
    ok: (v, p) => casi(v.k * p.precio / p.kg, p.paga),
    sol: p => ({ k: p.paga * p.kg / p.precio }), texto: p => `${N(p.paga * p.kg / p.precio)} kg`,
    vivo: v => `$${N(v.k)}\\ \\text{kg}$`,
    dib(v, K, p, f, mem) {
      const tiembla = Math.sin((mem.reloj || 0) * 5) * 1.5, ang = 200 - Math.min(1, v.k / p.max) * 220 + tiembla, a = ang * Math.PI / 180;
      let s = K.r(70, 150, 124, 10, 'fz', 3) + K.r(120, 160, 24, 22, 'fz', 2) + K.r(84, 182, 96, 12, 'fz', 3);
      const n = Math.max(1, Math.round(v.k * 2));
      for (let i = 0; i < n; i++) { const fila = Math.floor(i / 4), col = i % 4; s += K.c(98 + col * 22 + (fila % 2) * 8, 143 - fila * 7, 8, 'fG'); }
      s += K.c(262, 92, 44, 'fc') + K.arc(262, 92, 36, -20, 200, 'lm') + K.l(262, 92, 262 + 34 * Math.cos(a), 92 - 34 * Math.sin(a), 'la gr') + K.c(262, 92, 3, 'fk') + K.t(262, 122, `${N(v.k)} kg`, 's');
      s += K.r(214, 150, 96, 34, 'fz', 6) + K.r(222, 156, 80, 22, 'fc', 3);
      s += f > 0 ? K.f(f, K.t(262, 172, `${N(v.k * p.precio / p.kg)} mil`, `s ${casi(v.k * p.precio / p.kg, p.paga) ? 'to' : 'tf'}`)) : K.t(262, 172, '— — —', 's tm');
      return s + K.r(20, 18, 150, 40, 'fg', 6) + K.t(95, 34, `${p.kg} kg · ${p.precio} mil`, 's') + K.t(95, 50, `tienes ${p.paga} mil`, 's tg');
    },
    aviso: (v, p) => `Con ${N(v.k)} kg se pagan ${N(v.k * p.precio / p.kg)} mil, no ${p.paga}: halla cuánto vale un solo kilo.`,
    bien: (v, p) => `Un kilo vale ${p.precio} ÷ ${p.kg} = ${N(p.precio / p.kg)} mil: con ${p.paga} mil alcanzan ${p.paga} ÷ ${N(p.precio / p.kg)} = ${N(v.k)} kg.`,
    lee: (v, p) => `$${p.paga} \\div ${N(p.precio / p.kg)} = ${N(v.k)}$`,
  });

  // 17 · La prueba del doble: la primera cantidad ya se duplicó; se lleva la barra de la segunda a lo que le pasa.
  const PD = { x0: 196, ends: [222, 248, 300], base: 52, y: 26, dy: 70 };
  const pdF = [0.5, 1, 2];
  XG.tacto('prueba-doble', {
    guia: [['drag', 'En cada fila, lleva la barra de la derecha a lo que le pasa cuando la otra se duplica.', DRAG]],
    ini: p => Object.fromEntries(p.filas.map((_, i) => [`r${i}`, 1])), alto: p => 20 + p.filas.length * PD.dy, pie: 'Ajusta la barra de cada fila.',
    asas: p => p.filas.map((_, i) => ({ k: `r${i}`, min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PD.ends[v[`r${i}`]], PD.y + i * PD.dy + 27],
      de: x => { const d = PD.ends.map(e => Math.abs(e - x)); return d.indexOf(Math.min(...d)); } })),
    ok: (v, p) => p.filas.every((r, i) => pdF[v[`r${i}`]] === r.f),
    sol: p => Object.fromEntries(p.filas.map((r, i) => [`r${i}`, pdF.indexOf(r.f)])),
    texto: p => p.filas.map(r => `${r.b}: ${r.f === 2 ? 'el doble' : r.f === 1 ? 'igual' : 'la mitad'}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.filas.forEach((r, i) => {
        const y = PD.y + i * PD.dy, k = Math.max(0, Math.min(2, Math.round(v[`r${i}`]))), ok = pdF[k] === r.f;
        s += K.t(14, y, r.a, 's', 'start') + K.t(PD.x0, y, r.b, 's', 'start');
        s += K.r(14, y + 8, 40, 10, 'fc', 2) + K.r(14, y + 22, 80, 10, 'fa', 2) + K.t(100, y + 31, '× 2', 's ta', 'start');
        s += K.r(PD.x0, y + 8, PD.base, 10, 'fc', 2) + K.r(PD.x0, y + 22, PD.ends[k] - PD.x0, 10, 'fg', 2);
        ['½', 'igual', '× 2'].forEach((et, j) => { s += K.l(PD.ends[j], y + 38, PD.ends[j], y + 42, 'lm') + K.t(PD.ends[j], y + 54, et, 's tm'); });
        s += K.t(160, y + 17, 'antes', 's tm') + K.t(160, y + 31, 'después', 's tm');
        if (f > 0) s += K.f(f, K.r(PD.x0 - 4, y + 18, 112, 18, ok ? 'bien' : 'mal', 4));
      });
      return s;
    },
    aviso: (v, p) => { const r = p.filas.find((q, i) => pdF[v[`r${i}`]] !== q.f); return `Mira la fila de ${r.a} y ${r.b}: pregúntate si hay algo fijo que se reparte. Si lo hay, una crece y la otra se achica.`; },
    bien: (v, p) => p.ok,
  });

  // 18 · La despensa de la expedición: llegan excursionistas nuevos a mitad del viaje. Se elige cuántos y corren los días.
  const DE = { x0: 26, dx: 20, cy: 196, gx: 150, gy: 128, gdx: 14 };
  const deSol = p => p.g * (p.d - p.pasan) / (p.llega - p.pasan) - p.g;
  XG.ensayo('despensa-expedicion', {
    guia: [['drag', 'Corre la fila de los que llegan y toca ▶: pasan los días y se gasta la comida.', DRAG]],
    pie: 'Elige cuántos excursionistas llegan y deja correr los días.', alto: () => 236, ms: 2800,
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [DE.gx + DE.gdx * v.m, DE.gy], de: x => (x - DE.gx) / DE.gdx }],
    logra: (v, p) => v.m === deSol(p),
    resultado: (v, p) => { const R = p.g * (p.d - p.pasan), E = p.pasan + R / (p.g + v.m); return E < p.llega - 1e-9 ? `Con ${v.m} más, la comida se acabó el día ${N(E)}, antes del helicóptero.` : E > p.llega + 1e-9 ? `Con ${v.m} más, al llegar el helicóptero sobraban ${N(R - (p.g + v.m) * (p.llega - p.pasan))} raciones.` : 'La comida alcanzó justo hasta el helicóptero.'; },
    sol: p => ({ m: deSol(p) }), texto: p => `${deSol(p)} excursionistas más`,
    aviso: (v, p) => `El día ${p.pasan} quedan ${p.g} × ${p.d - p.pasan} = ${p.g * (p.d - p.pasan)} raciones, que deben durar ${p.llega - p.pasan} días más.`,
    bien: (v, p) => { const R = p.g * (p.d - p.pasan); return `${R} raciones en ${p.llega - p.pasan} días alcanzan para ${R} ÷ ${p.llega - p.pasan} = ${R / (p.llega - p.pasan)} personas: ${v.m} más.`; },
    lee: (v, p) => `$\\dfrac{${p.g * (p.d - p.pasan)}}{${p.g} + ${v.m}} = ${N(p.g * (p.d - p.pasan) / (p.g + v.m))}\\ \\text{días}$`,
    dib(v, K, p, t, mem) {
      const R0 = p.g * p.d, dias = 14, dia = t * dias;
      const queda = dia <= p.pasan ? R0 - p.g * dia : Math.max(0, R0 - p.g * p.pasan - (p.g + v.m) * (dia - p.pasan));
      const sacos = 12, llenos = Math.ceil(sacos * queda / R0 - 1e-9);
      let s = K.t(64, 22, 'despensa', 's tm');
      for (let k = 0; k < sacos; k++) s += K.r(18 + (k % 4) * 23, 32 + Math.floor(k / 4) * 22, 19, 18, k < llenos ? 'fg' : 'fc', 4);
      s += K.t(DE.gx - 4, 22, 'campamento', 's tm', 'start');
      for (let i = 0; i < p.g; i++) s += gente(K, DE.gx + 6 + (i % 8) * 20, 52 + Math.floor(i / 8) * 26, 'fA', 0.8);
      for (let i = 0; i < v.m; i++) s += gente(K, DE.gx + DE.gdx * i, DE.gy + 6, 'fG', 0.7);
      s += K.t(DE.gx - 6, DE.gy + 26, `llegan el día ${p.pasan}`, 's tm', 'start');
      for (let d = 0; d <= dias; d++) { const x = DE.x0 + d * DE.dx; s += K.l(x, DE.cy, x, DE.cy + 6, 'lm') + (d % 2 === 0 ? K.t(x, DE.cy + 20, d, 's tm') : ''); }
      const xh = DE.x0 + p.llega * DE.dx;
      s += K.l(DE.x0, DE.cy, DE.x0 + dias * DE.dx, DE.cy, 'lm') + K.t(xh + 12, DE.cy - 8, 'helicóptero', 's tg', 'start') + K.p([[xh - 7, DE.cy - 16], [xh + 7, DE.cy - 16], [xh, DE.cy - 4]], 'fG');
      mem.rastros.forEach(r => { const E = Math.min(dias, p.pasan + p.g * (p.d - p.pasan) / (p.g + r.v.m)); s += K.l(DE.x0 + E * DE.dx, DE.cy - 6, DE.x0 + E * DE.dx, DE.cy + 6, 'lf rastro'); });
      if (t > 0) s += K.c(DE.x0 + dia * DE.dx, DE.cy, 5, queda > 0 ? 'fA' : 'fF') + K.t(70, 112, `día ${Math.floor(dia)}`, 's');
      return s;
    },
  });

  // 19 · La panadería (vive: los hornos titilan). Tres cantidades: hornos, horas y panes. Se encienden los hornos que hacen falta.
  XG.tacto('hornos-pan', {
    guia: [['drag', 'Corre la fila de hornos: entra o sale uno cada vez.', DRAG]],
    ini: () => ({ n: 1 }), alto: () => 214, vive: true, pie: 'Enciende los hornos que hacen falta.',
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [26 + 33 * (v.n - 1) + 14, 146], de: x => (x - 40) / 33 + 1 }],
    ok: (v, p) => casi(v.n * p.t2 * p.p1 / (p.h1 * p.t1), p.p2),
    sol: p => ({ n: p.p2 * p.h1 * p.t1 / (p.p1 * p.t2) }), texto: p => `${p.p2 * p.h1 * p.t1 / (p.p1 * p.t2)} hornos`,
    vivo: v => `$${N(v.n)}\\ \\text{hornos}$`,
    dib(v, K, p, f, mem) {
      let s = K.r(14, 14, 214, 42, 'fg', 6) + K.t(121, 31, `${p.h1} hornos · ${p.t1} h · ${p.p1} panes`, 's') + K.t(121, 48, `hoy: ${p.p2} panes en ${p.t2} h`, 's tg');
      s += reloj(K, 266, 35, p.t2) + K.t(286, 39, `${p.t2} h`, 's tm', 'start');
      for (let i = 0; i < p.max; i++) {
        const x = 26 + 33 * i, on = i < v.n, ll = on ? 4 + Math.abs(Math.sin((mem.reloj || 0) * 6 + i)) * 4 : 0;
        s += K.r(x, 80, 28, 34, on ? 'fz' : 'fc', 6) + K.r(x + 5, 94, 18, 14, on ? 'fc' : 'fn', 3);
        if (on) s += K.p([[x + 8, 108], [x + 14, 104 - ll], [x + 20, 108]], 'fF');
      }
      s += K.l(18, 120, 322, 120, 'lm');
      if (f > 0) {
        const hecho = v.n * p.t2 * p.p1 / (p.h1 * p.t1), w = 280;
        s += K.f(f, K.r(26, 180, w, 16, 'fc', 3) + K.r(26, 180, Math.min(w, w * hecho / p.p2) * Math.min(1, f), 16, casi(hecho, p.p2) ? 'fo' : 'ff', 3) + K.t(170, 174, `${N(hecho)} panes de ${p.p2}`, 's'));
      }
      return s;
    },
    aviso: (v, p) => { const u = p.p1 / (p.h1 * p.t1); return `Un horno saca ${N(u)} panes por hora: con ${v.n} hornos en ${p.t2} horas salen ${N(v.n * u * p.t2)}, no ${p.p2}.`; },
    bien: (v, p) => { const u = p.p1 / (p.h1 * p.t1); return `Un horno saca ${p.p1} ÷ ${p.h1 * p.t1} = ${N(u)} por hora y ${N(u * p.t2)} en ${p.t2} horas: ${p.p2} ÷ ${N(u * p.t2)} = ${v.n} hornos.`; },
    lee: (v, p) => `$${v.n} \\cdot ${p.t2} \\cdot ${N(p.p1 / (p.h1 * p.t1))} = ${p.p2}$`,
  });

  // 20 · Los engranajes (vive: giran sin parar). Los dientes por vueltas no cambian: se agranda o achica el engranaje B.
  const EG = { ax: 92, y: 102, k: 2.8 };
  const rueda = (K, cx, cy, z, ang, cls) => {
    const r = EG.k * z, pts = [], n = Math.max(6, Math.round(z));
    for (let i = 0; i < 2 * n; i++) { const a = ang + i * Math.PI / n, rr = i % 2 ? r - 2 : r + 4; pts.push([cx + rr * Math.cos(a), cy - rr * Math.sin(a)]); }
    return K.p(pts, cls) + K.c(cx, cy, Math.max(4, r * 0.28), 'fc') + K.l(cx, cy, cx + r * 0.6 * Math.cos(ang), cy - r * 0.6 * Math.sin(ang), 'lm');
  };
  XG.tacto('engranaje-vueltas', {
    guia: [['drag', 'Arrastra el borde del engranaje B: crece o se achica, diente por diente.', DRAG]],
    ini: p => ({ z: p.max }), alto: () => 228, vive: true, pie: 'Cambia el tamaño del engranaje B.',
    asas: p => [{ k: 'z', min: p.min, max: p.max, paso: 1, cara: XG.asa.v, en: v => [EG.ax + EG.k * p.za + EG.k * v.z + 2, EG.y - EG.k * v.z], de: (x, y) => (EG.y - y) / EG.k }],
    ok: (v, p) => v.z * p.vb === p.za * p.va,
    sol: p => ({ z: p.za * p.va / p.vb }), texto: p => `${p.za * p.va / p.vb} dientes`,
    vivo: v => `$${N(v.z)}\\ \\text{dientes}$`,
    dib(v, K, p, f, mem) {
      const w = (mem.reloj || 0) * 0.9, bx = EG.ax + EG.k * p.za + EG.k * v.z + 2;
      let s = rueda(K, EG.ax, EG.y, p.za, w, 'fa') + rueda(K, bx, EG.y, v.z, -w * p.za / v.z + Math.PI / v.z, 'fg');
      s += K.t(EG.ax, EG.y + 5, 'A', 's') + K.t(bx, EG.y + 5, 'B', 's');
      s += K.r(10, 198, 156, 24, 'fc', 4) + K.t(88, 214, `A: ${p.za} dientes, ${p.va} vueltas`, 's') + K.r(174, 198, 156, 24, 'fc', 4);
      s += f > 0 ? K.f(f, K.t(252, 214, `B da ${N(p.za * p.va / v.z)} vueltas`, `s ${v.z * p.vb === p.za * p.va ? 'to' : 'tf'}`)) : K.t(252, 214, `B debe dar ${p.vb} vueltas`, 's tg');
      return s;
    },
    aviso: (v, p) => `Con ${N(v.z)} dientes, B da ${N(p.za * p.va / v.z)} vueltas mientras A da ${p.va}: si B es más grande, gira menos.`,
    bien: (v, p) => `Pasan ${p.za} × ${p.va} = ${p.za * p.va} dientes por el contacto: si B da ${p.vb} vueltas, cada una son ${p.za * p.va} ÷ ${p.vb} = ${v.z} dientes.`,
    lee: (v, p) => `$${p.za} \\cdot ${p.va} = ${v.z} \\cdot ${p.vb}$`,
  });

  // 21 · En movimiento: se arma la cuadrilla (o la compra) contando y, al soltar, el trabajo corre.
  const LC = { x0: 30, x1: 318, y: 196 };
  XG.suelta('lanza-cuadrilla', {
    guia: [['drag', 'Cuenta los que hacen falta corriendo la palanca y suelta: el trabajo arranca.', DRAG]],
    alto: 214, ms: 1600, pie: 'Cuenta los que hacen falta y suelta.',
    asa: () => ({ min: 1, max: 30, paso: 1, ini: 1, cara: XG.asa.h, en: x => [enR(LC.x0, LC.x1, 1, 30)(x), LC.y], de: px => deR(LC.x0, LC.x1, 1, 30)(px) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = '';
      for (let i = 0; i < 30; i++) { const cx = 34 + (i % 10) * 29, cy = 96 + Math.floor(i / 10) * 30; s += i < x ? K.c(cx, cy - 10, 7, 'fG') + K.r(cx - 6, cy - 4, 12, 10, 'fA', 3) : K.c(cx, cy - 4, 2.5, 'fM'); }
      s += K.r(30, 22, 280, 18, 'fc', 4) + K.t(30, 54, t.que, 's tm', 'start');
      if (f > 0) { const lleva = Math.min(1, x / t.r) * Math.min(1, f); s += K.r(30, 22, 280 * lleva, 18, f >= 1 && casi(x, t.r) ? 'fo' : 'fg', 4); if (f >= 1) s += K.t(310, 54, casi(x, t.r) ? 'justo' : x > t.r ? 'sobran' : 'no alcanza', `s ${casi(x, t.r) ? 'to' : 'tf'}`, 'end'); }
      s += K.l(LC.x0, LC.y, LC.x1, LC.y, 'lm gr');
      for (let k = 5; k <= 30; k += 5) { const xx = enR(LC.x0, LC.x1, 1, 30)(k); s += K.l(xx, LC.y - 4, xx, LC.y + 4, 'lm'); }
      return s + (f === 0 ? K.t(enR(LC.x0, LC.x1, 1, 30)(x), LC.y - 16, `${x}`, 's ta') : '');
    },
    falla: (t, x) => `${x} no da justo: ${x > t.r ? t.mas : t.menos}`,
    cuenta: t => `$${t.c} = ${t.r}$`,
  });

  // ══════════════════════════════════════════════ Lección 4 · Tasas: la carretera ══════════════════════════════════════════════

  // 22 · Salir a tiempo: el bus sale ya; el carro, más rápido, espera. Se ajusta su salida para que lleguen juntos.
  const SJ = { x0: 30, x1: 300, hx0: 30, hu: 56, hy: 176 };
  XG.ensayo('salida-justa', {
    guia: [['drag', 'Corre la hora de salida del carro en la línea de abajo y toca ▶.', DRAG]],
    pie: 'Elige cuándo sale el carro y lanza el viaje.', alto: () => 232, ms: 2600,
    ini: () => ({ d: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.max, paso: 0.25, cara: XG.asa.h, teclaH: true, en: v => [SJ.hx0 + SJ.hu * v.d, SJ.hy], de: x => (x - SJ.hx0) / SJ.hu }],
    logra: (v, p) => casi(v.d + p.D / p.vb, p.D / p.va),
    resultado: (v, p) => `El bus llegó a las ${N(p.D / p.va)} h de camino y tu carro, a las ${N(v.d + p.D / p.vb)} h.`,
    sol: p => ({ d: p.D / p.va - p.D / p.vb }), texto: p => `sale ${N(p.D / p.va - p.D / p.vb)} h después`,
    aviso: (v, p) => `El bus tarda ${p.D} ÷ ${p.va} horas y el carro ${p.D} ÷ ${p.vb}: lo que puede esperar el carro es la diferencia.`,
    bien: (v, p) => `El bus tarda ${N(p.D / p.va)} h y el carro ${N(p.D / p.vb)} h: el carro sale ${N(v.d)} h después y llegan juntos.`,
    lee: (v, p) => `$\\dfrac{${p.D}}{${p.va}} - \\dfrac{${p.D}}{${p.vb}} = ${N(v.d)}$`,
    dib(v, K, p, t, mem) {
      const X = km => SJ.x0 + km / p.D * (SJ.x1 - SJ.x0), Tm = Math.max(p.D / p.va, v.d + p.D / p.vb) + 0.25, T = t * Tm;
      const bus = Math.min(p.D, p.va * T), car = T < v.d ? 0 : Math.min(p.D, p.vb * (T - v.d));
      let s = K.r(SJ.x0 - 6, 44, SJ.x1 - SJ.x0 + 12, 68, 'fz', 4) + K.l(SJ.x0, 78, SJ.x1, 78, 'ls d');
      s += bandera(K, SJ.x1 + 8, 42, 'fG') + K.t(SJ.x1, 128, `${p.D} km`, 's tg') + K.t(SJ.x0, 128, 'salida', 's tm');
      s += carro(K, X(bus), 66, 'fg') + K.t(SJ.x0, 30, `bus: ${p.va} km/h`, 's tg', 'start') + carro(K, X(car), 100, 'fA') + K.t(SJ.x1 - 30, 30, `carro: ${p.vb} km/h`, 's ta', 'end');
      for (let h = 0; h <= p.max + 1; h++) s += K.l(SJ.hx0 + SJ.hu * h, SJ.hy - 4, SJ.hx0 + SJ.hu * h, SJ.hy + 4, 'lm') + K.t(SJ.hx0 + SJ.hu * h, SJ.hy + 18, `${h} h`, 's tm');
      s += K.l(SJ.hx0, SJ.hy, SJ.hx0 + SJ.hu * (p.max + 1), SJ.hy, 'lm') + K.t(SJ.hx0, SJ.hy - 18, 'el carro sale a la hora', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(SJ.hx0 + SJ.hu * r.v.d, SJ.hy - 10, SJ.hx0 + SJ.hu * r.v.d, SJ.hy + 2, 'lm rastro'); });
      if (t > 0) s += reloj(K, 300, 206, T) + K.t(280, 210, `${N(Math.round(T * 4) / 4)} h`, 's', 'end');
      if (t >= 1) s += K.r(SJ.x1 - 30, 40, 50, 76, casi(v.d + p.D / p.vb, p.D / p.va) ? 'bien' : 'mal', 6);
      return s;
    },
  });

  // 23 · El encuentro en la vía (vive: las motos esperan encendidas y la bandera ondea). Se planta la bandera donde se cruzan.
  const BE = { x0: 20, x1: 320, y: 112 };
  XG.tacto('bandera-encuentro', {
    guia: [['drag', 'Planta la bandera en la vía donde crees que se cruzan las motos.', DRAG]],
    ini: p => ({ x: p.D / 2 - 20 }), alto: () => 204, vive: true, pie: 'Corre la bandera por la vía.',
    asas: p => [{ k: 'x', min: 0, max: p.D, paso: p.paso, cara: XG.asa.h, teclaH: true, en: v => [enR(BE.x0, BE.x1, 0, p.D)(v.x), BE.y - 46], de: x => deR(BE.x0, BE.x1, 0, p.D)(x) }],
    ok: (v, p) => casi(v.x, p.D * p.va / (p.va + p.vb)),
    sol: p => ({ x: p.D * p.va / (p.va + p.vb) }), texto: p => `a ${N(p.D * p.va / (p.va + p.vb))} km de A`,
    vivo: v => `$${N(v.x)}\\ \\text{km desde A}$`,
    dib(v, K, p, f, mem) {
      const X = enR(BE.x0, BE.x1, 0, p.D), r = mem.reloj || 0, tE = p.D / (p.va + p.vb), T = f * tE, ola = Math.sin(r * 4) * 3, b = f > 0 ? 0 : Math.sin(r * 18) * 0.8;
      let s = K.r(BE.x0 - 8, BE.y - 6, BE.x1 - BE.x0 + 16, 30, 'fz', 4) + K.l(BE.x0, BE.y + 9, BE.x1, BE.y + 9, 'ls d');
      for (let k = 0; k <= p.D; k += 50) s += K.l(X(k), BE.y + 28, X(k), BE.y + 34, 'lm') + K.t(X(k), BE.y + 48, k, 's tm');
      s += K.t(BE.x0, BE.y + 66, 'km desde A', 's tm', 'start') + K.t(BE.x0, 26, `A · ${p.va} km/h`, 's ta', 'start') + K.t(BE.x1, 26, `B · ${p.vb} km/h`, 's tg', 'end');
      s += moto(K, X(p.va * T) + 4, BE.y + 2 + b, 'fA') + moto(K, X(p.D - p.vb * T) - 4, BE.y + 16 - b, 'fG');
      s += bandera(K, X(v.x), BE.y - 4, 'fF', ola);
      const xe = p.D * p.va / (p.va + p.vb);
      if (f >= 1) s += K.c(X(xe), BE.y + 9, 10, casi(v.x, xe) ? 'fo' : 'ff') + K.t(170, BE.y + 84, `se cruzan a las ${N(tE)} h`, 's');
      return s;
    },
    aviso: (v, p) => `Se acercan ${p.va} + ${p.vb} = ${p.va + p.vb} km cada hora; la moto de A, la más ${p.va > p.vb ? 'rápida' : 'lenta'}, recorre ${p.va > p.vb ? 'más' : 'menos'} de la mitad.`,
    bien: (v, p) => `${p.D} ÷ ${p.va + p.vb} = ${N(p.D / (p.va + p.vb))} h; la moto de A recorre ${p.va} × ${N(p.D / (p.va + p.vb))} = ${N(v.x)} km.`,
    lee: (v, p) => `$${p.va} \\cdot \\dfrac{${p.D}}{${p.va} + ${p.vb}} = ${N(v.x)}$`,
  });

  // 24 · La balanza de las monedas: lleva seguro hasta comprobar. Se ponen billetes de dólar hasta igualar los pesos.
  XG.tacto('balanza-divisas', {
    guia: [['drag', 'Sube la pila de billetes de dólar en el plato derecho.', DRAG]],
    ini: () => ({ d: 0 }), alto: () => 220, pie: 'Pon dólares en el plato derecho.',
    asas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [262, 150 - 1.1 * v.d / 10], de: (x, y) => (150 - y) / 1.1 * 10 }],
    ok: (v, p) => casi(v.d * p.tasa, p.pesos),
    sol: p => ({ d: p.pesos / p.tasa }), texto: p => `${N(p.pesos / p.tasa)} dólares`,
    vivo: v => `$${N(v.d)}\\ \\text{dólares}$`,
    dib(v, K, p, f) {
      const dif = v.d * p.tasa - p.pesos, g = f > 0 ? Math.sign(dif) * Math.min(1, Math.abs(dif) / 400000) * 10 * f : 0, a = g * Math.PI / 180;
      const L = [170 - 92 * Math.cos(a), 66 + 92 * Math.sin(a)], R = [170 + 92 * Math.cos(a), 66 - 92 * Math.sin(a)];
      let s = K.p([[160, 200], [180, 200], [170, 70]], 'fz') + K.r(130, 200, 80, 8, 'fz', 3) + K.l(L[0], L[1], R[0], R[1], 'gr') + K.c(170, 66, 4, 'fk');
      const plato = (x, y) => K.l(x, y, x - 26, y + 84, 'lm') + K.l(x, y, x + 26, y + 84, 'lm') + K.r(x - 34, y + 84, 68, 6, 'fz', 3);
      s += plato(L[0], L[1]) + plato(R[0], R[1]);
      for (let i = 0; i < 6; i++) s += K.r(L[0] - 26, L[1] + 74 - i * 9, 52, 8, 'fg', 2);
      s += K.t(L[0], L[1] + 108, `${mil(p.pesos)} pesos`, 's tg');
      const capas = Math.round(v.d / 10);
      for (let i = 0; i < capas; i++) s += K.r(R[0] - 22, R[1] + 83 - (i + 1) * 1.1, 44, 1.1, 'fa', 0);
      s += K.t(R[0], R[1] + 108, `${N(v.d)} dólares`, 's ta');
      if (f === 0) s += K.r(160, 80, 20, 12, 'fc', 3) + K.t(150, 26, 'con seguro', 's tm');
      return s + K.r(222, 10, 112, 30, 'fc', 6) + K.t(278, 30, `1 dólar = ${mil(p.tasa)}`, 's');
    },
    aviso: (v, p) => `${N(v.d)} dólares son ${mil(v.d * p.tasa)} pesos: la balanza se va hacia ${v.d * p.tasa > p.pesos ? 'los dólares' : 'los pesos'}.`,
    bien: (v, p) => `${mil(p.pesos)} ÷ ${mil(p.tasa)} = ${N(v.d)} dólares: cada dólar vale ${mil(p.tasa)} pesos.`,
    lee: (v, p) => `$${mil(p.pesos).replace(/ /g, '\\,')} \\div ${mil(p.tasa).replace(/ /g, '\\,')} = ${N(v.d)}$`,
  });

  // 25 · La carrera de la velocidad media: el carro A va lento y luego rápido; el B, parejo. Se elige la del B para empatar.
  const MC = { x0: 30, x1: 306, sl: 196, s0: 40, s1: 262 };
  XG.ensayo('media-carrera', {
    guia: [['drag', 'Elige la velocidad pareja del carro B y toca ▶: los dos salen juntos.', DRAG]],
    pie: 'Elige la velocidad del carro B y lanza la carrera.', alto: () => 232, ms: 2800,
    ini: p => ({ v: p.min }),
    asas: p => [{ k: 'v', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [enR(MC.s0, MC.s1, p.min, p.max)(v.v), MC.sl], de: deR(MC.s0, MC.s1, p.min, p.max) }],
    logra: (v, p) => casi(2 * p.d / v.v, p.d / p.v1 + p.d / p.v2),
    resultado: (v, p) => `El carro A llegó en ${N(p.d / p.v1 + p.d / p.v2)} h; tu carro B, en ${N(2 * p.d / v.v)} h.`,
    sol: p => ({ v: 2 * p.d / (p.d / p.v1 + p.d / p.v2) }), texto: p => `${N(2 * p.d / (p.d / p.v1 + p.d / p.v2))} km/h`,
    aviso: (v, p) => `El carro A pasa ${N(p.d / p.v1)} h en el tramo lento y ${N(p.d / p.v2)} h en el rápido: va más tiempo despacio, así que la media no es el punto medio.`,
    bien: (v, p) => `${2 * p.d} km en ${N(p.d / p.v1)} + ${N(p.d / p.v2)} = ${N(p.d / p.v1 + p.d / p.v2)} h: ${2 * p.d} ÷ ${N(p.d / p.v1 + p.d / p.v2)} = ${N(v.v)} km/h.`,
    lee: (v, p) => `$\\dfrac{${2 * p.d}}{${N(p.d / p.v1)} + ${N(p.d / p.v2)}} = ${N(v.v)}$`,
    dib(v, K, p, t, mem) {
      const TA = p.d / p.v1 + p.d / p.v2, Tm = Math.max(TA, 2 * p.d / v.v) * 1.02, T = t * Tm, X = km => MC.x0 + km / (2 * p.d) * (MC.x1 - MC.x0);
      const a = T <= p.d / p.v1 ? p.v1 * T : Math.min(2 * p.d, p.d + p.v2 * (T - p.d / p.v1)), b = Math.min(2 * p.d, v.v * T);
      let s = K.r(MC.x0 - 6, 50, MC.x1 - MC.x0 + 12, 34, 'fz', 4) + K.r(MC.x0 - 6, 112, MC.x1 - MC.x0 + 12, 34, 'fz', 4);
      s += K.l(X(p.d), 46, X(p.d), 88, 'lg d') + K.t((MC.x0 + X(p.d)) / 2, 40, `A: ${p.d} km a ${p.v1}`, 's tg') + K.t((X(p.d) + MC.x1) / 2, 40, `${p.d} km a ${p.v2}`, 's tg');
      s += K.t(MC.x0, 104, 'B: siempre la misma velocidad', 's ta', 'start') + bandera(K, MC.x1 + 10, 150, 'fG');
      s += carro(K, X(a), 72, 'fg') + carro(K, X(b), 134, 'fA');
      mem.rastros.forEach(r => { const x = enR(MC.s0, MC.s1, p.min, p.max)(r.v.v); s += K.l(x, MC.sl - 10, x, MC.sl + 4, 'lm rastro'); });
      if (t > 0) s += K.t(300, 168, `${N(Math.round(T * 4) / 4)} h`, 's', 'end');
      if (t >= 1) s += K.r(MC.x1 - 24, 46, 44, 104, casi(2 * p.d / v.v, TA) ? 'bien' : 'mal', 6);
      return s + riel(K, MC.s0, MC.s1, MC.sl, p.min, p.max, 10, 'velocidad del carro B (km/h)', x => x);
    },
  });

  // 26 · Dos mundos: la persecución en la carretera y en la gráfica distancia–tiempo. Se arrastra el final de la recta del carro.
  const GP = { x0: 52, y0: 200, w: 252, h: 136 };
  XG.tacto('grafica-persecucion', {
    guia: [['drag', 'Arrastra el final de la recta del carro hacia arriba o hacia abajo.', DRAG]],
    ini: () => ({ y: 0 }), alto: () => 236, pie: 'Arrastra el final de la recta del carro.',
    asas: p => [{ k: 'y', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [GP.x0 + GP.w, GP.y0 - v.y / p.ym * GP.h], de: (x, yy) => (GP.y0 - yy) / GP.h * p.ym }],
    ok: (v, p) => casi(v.y, (p.vent + p.vc * p.t) / p.t * p.tm),
    sol: p => ({ y: (p.vent + p.vc * p.t) / p.t * p.tm }), texto: p => `${N((p.vent + p.vc * p.t) / p.t)} km/h: a las ${p.tm} h va en ${N((p.vent + p.vc * p.t) / p.t * p.tm)} km`,
    vivo: (v, p) => `$\\text{a las ${p.tm} h: } ${N(v.y)}\\ \\text{km}$`,
    dib(v, K, p, f) {
      const X = h => GP.x0 + h / p.tm * GP.w, Y = km => GP.y0 - km / p.ym * GP.h, T = f * p.tm;
      let s = '';
      for (let h = 0; h <= p.tm; h++) s += K.l(X(h), GP.y0, X(h), GP.y0 - GP.h, h ? 'lr' : 'lm') + K.t(X(h), GP.y0 + 15, `${h}`, 's tm');
      for (let k = 0; k <= p.ym; k += 100) s += K.l(GP.x0, Y(k), GP.x0 + GP.w, Y(k), k ? 'lr' : 'lm') + K.t(GP.x0 - 6, Y(k) + 4, k, 's tm', 'end');
      s += K.t(GP.x0 + GP.w, GP.y0 + 30, 'horas', 's tm', 'end') + K.t(GP.x0 - 4, GP.y0 - GP.h - 8, 'km', 's tm', 'end');
      s += K.l(X(0), Y(p.vent), X(p.tm), Y(p.vent + p.vc * p.tm), 'lg gr') + K.l(X(0), Y(0), X(p.tm), Y(v.y), 'la gr');
      s += K.l(X(p.t), GP.y0, X(p.t), GP.y0 - GP.h, 'lm d') + K.t(X(p.t) + 4, GP.y0 - 6, 'lo alcanza aquí', 's tm', 'start');
      // La carretera arriba, con los dos vehículos en el tiempo T.
      const R = km => 30 + Math.min(km, p.ym) / p.ym * 290;
      s += K.l(30, 29, 320, 29, 'ls d') + carro(K, R(p.vent + p.vc * T), 20, 'fg') + carro(K, R(v.y / p.tm * T), 38, 'fA');
      if (f > 0) s += K.c(X(T), Y(p.vent + p.vc * T), 4, 'fG') + K.c(X(T), Y(v.y / p.tm * T), 4, 'fA');
      return s + K.t(GP.x0 + 8, Y(p.vent) - 6, 'camión', 's tg', 'start');
    },
    aviso: (v, p) => `Tu carro iría a ${N(v.y / p.tm)} km/h: a las ${p.t} h llevaría ${N(v.y / p.tm * p.t)} km y el camión estaría en ${p.vent + p.vc * p.t} km.`,
    bien: (v, p) => `A las ${p.t} h el camión va en ${p.vent} + ${p.vc} × ${p.t} = ${p.vent + p.vc * p.t} km: el carro va a ${N(v.y / p.tm)} km/h y a las ${p.tm} h está en ${N(v.y)} km.`,
    lee: (v, p) => `$\\text{pendiente} = \\dfrac{${p.vent + p.vc * p.t}}{${p.t}} = ${N(v.y / p.tm)}\\ \\text{km/h}$`,
  });

  // 27 · Dos llaves llenan juntas (vive: el agua corre). Se marca en la línea de horas cuándo se llena el tanque.
  const LJ = { x0: 30, x1: 312, y: 200 };
  XG.tacto('llaves-juntas', {
    guia: [['drag', 'Corre la marca de las horas hasta cuando crees que el tanque se llena.', DRAG]],
    ini: p => ({ t: p.max }), alto: () => 228, vive: true, pie: 'Marca la hora en que se llena el tanque.',
    asas: p => [{ k: 't', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [enR(LJ.x0, LJ.x1, 0, p.max)(v.t), LJ.y], de: x => deR(LJ.x0, LJ.x1, 0, p.max)(x) }],
    ok: (v, p) => casi(v.t * (1 / p.a + 1 / p.b), 1),
    sol: p => ({ t: Math.round(1 / (1 / p.a + 1 / p.b) * 1000) / 1000 }), texto: p => `${N(1 / (1 / p.a + 1 / p.b))} horas`,
    vivo: v => `$${N(v.t)}\\ \\text{horas}$`,
    dib(v, K, p, f, mem) {
      const lleno = Math.min(1.08, v.t * (1 / p.a + 1 / p.b)) * f, top = 56, bot = 168, r = mem.reloj || 0, nivel = bot - (bot - top) * Math.min(1, lleno);
      let s = K.r(126, 30, 30, 10, 'fz', 3) + K.r(204, 30, 30, 10, 'fz', 3) + K.t(118, 24, `sola: ${p.a} h`, 's tg', 'end') + K.t(242, 24, `sola: ${p.b} h`, 's tg', 'start');
      s += `<line class="xl la xv-fluye" x1="141" y1="40" x2="141" y2="${K.n(nivel)}" style="stroke-width:5"/><line class="xl la xv-fluye" x1="219" y1="40" x2="219" y2="${K.n(nivel)}" style="stroke-width:2.6"/>`;
      if (f > 0) s += K.r(110, nivel, 140, bot - nivel, 'ag2', 0) + (lleno > 1 ? K.r(252, bot - 4, 30, 5, 'ag2', 2) : '');
      else s += K.t(180, 124, '?', 'B tm') + K.l(112, bot - 4 - Math.sin(r * 3) * 2, 248, bot - 4 - Math.cos(r * 3) * 2, 'la');
      s += K.pl([[110, top - 6], [110, bot], [250, bot], [250, top - 6]], 'gr');
      s += riel(K, LJ.x0, LJ.x1, LJ.y, 0, p.max, 2, 'horas abiertas las dos', x => x);
      if (f > 0) s += K.f(f, K.t(180, 16, `${N(v.t * (1 / p.a + 1 / p.b) * 100)} % del tanque`, `s ${casi(v.t * (1 / p.a + 1 / p.b), 1) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `En ${N(v.t)} horas juntas llenan el ${N(v.t * (1 / p.a + 1 / p.b) * 100)} % del tanque. Juntas tardan menos que la más rápida sola.`,
    bien: (v, p) => `En una hora llenan 1/${p.a} + 1/${p.b} = 1/${N(v.t)} del tanque: tardan ${N(v.t)} horas juntas.`,
    lee: (v, p) => `$\\dfrac{1}{${p.a}} + \\dfrac{1}{${p.b}} = \\dfrac{1}{${N(v.t)}}$`,
  });

  // 28 · En movimiento: el velocímetro. Se gira la aguja a la velocidad justa y, al soltar, el carro anda el tiempo dicho.
  const AV = { cx: 84, cy: 120, r: 62, mn: 20, mx: 120 };
  const avAng = x => 210 - (x - AV.mn) / (AV.mx - AV.mn) * 240;
  XG.suelta('acelera-tasa', {
    guia: [['turn', 'Gira la aguja del velocímetro y suéltala: el carro anda ese tiempo.', { tile: '●', slot: 'ahí' }]],
    alto: 214, ms: 1900, pie: 'Gira la aguja del velocímetro y suéltala.',
    asa: () => ({ min: AV.mn, max: AV.mx, paso: 2, ini: AV.mn, cara: XG.asa.punto, en: x => { const a = avAng(x) * Math.PI / 180; return [AV.cx + AV.r * Math.cos(a), AV.cy - AV.r * Math.sin(a)]; },
      de: (px, py) => { let g = Math.atan2(AV.cy - py, px - AV.cx) * 180 / Math.PI; if (g < -90) g += 360; return AV.mn + (210 - g) / 240 * (AV.mx - AV.mn); } }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.c(AV.cx, AV.cy, AV.r + 12, 'fc') + K.arc(AV.cx, AV.cy, AV.r, -30, 210, 'lm gr');
      for (let q = AV.mn; q <= AV.mx; q += 20) { const a = avAng(q) * Math.PI / 180; s += K.l(AV.cx + (AV.r - 6) * Math.cos(a), AV.cy - (AV.r - 6) * Math.sin(a), AV.cx + AV.r * Math.cos(a), AV.cy - AV.r * Math.sin(a), 'lm') + K.t(AV.cx + (AV.r - 20) * Math.cos(a), AV.cy - (AV.r - 20) * Math.sin(a) + 4, q, 's tm'); }
      const a = avAng(x) * Math.PI / 180;
      s += K.l(AV.cx, AV.cy, AV.cx + (AV.r - 8) * Math.cos(a), AV.cy - (AV.r - 8) * Math.sin(a), 'la gr') + K.c(AV.cx, AV.cy, 5, 'fk') + K.t(AV.cx, AV.cy + 34, `${x} km/h`, 's ta');
      // La vía: lo que recorre en el tiempo del tiro.
      const L = t.km * 1.3, X = km => 176 + Math.min(km, L) / L * 150, T = t.T * Math.min(1, f);
      s += K.r(170, 140, 162, 26, 'fz', 4) + K.l(176, 153, 326, 153, 'ls d') + bandera(K, X(t.km), 140, 'fG') + K.t(X(t.km), 186, `${t.km} km`, 's tg');
      if (t.vm) s += moto(K, X(t.vent + t.vm * T), 160, 'fG');
      s += carro(K, X(x * T), 150, 'fA');
      if (f > 0) s += K.t(250, 124, `${N(Math.round(T * 100) / 100)} h`, 's');
      if (f >= 1) s += K.r(166, 132, 170, 40, casi(x, t.r) ? 'bien' : 'mal', 6);
      return s;
    },
    falla: (t, x) => `A ${x} km/h, en ${N(t.T)} h se recorren ${N(x * t.T)} km${t.vm ? `, y la moto va en el kilómetro ${N(t.vent + t.vm * t.T)}` : `, no ${t.km}`}.`,
    cuenta: t => `$${t.c} = ${t.r}\\ \\text{km/h}$`,
  });

  return { N, mil, casi, gente, carro, moto, bandera };
})();
