// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/ma-proporcion.js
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
;
//#archivo js/games/ma-potencias.js
// Preicfes · Matemáticas · mundo icf-ma-potencias: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Tres ambientes:
//   1 · Cuadrado y raíz: el taller de baldosas (pilas, patios que se enchapan, semilla de pasto que alcanza o no).
//   2 · Potencias de diez: el microscopio y el telescopio (una lente que salta de × 10 en × 10, vasos que se diluyen).
//   3 · El plano cartesiano: la ciudad en cuadrícula (un dron que se programa, un taxi con taxímetro, un lago que refleja).
// Nada dice la respuesta mientras se arma: lo que se ve es lo que el estudiante construye; los números que faltan salen al
// comprobar o al correr la escena.
const MAPOT = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const N = x => String(r2(x)).replace('-', '−');
  const T = x => String(r2(x));                                         // en TeX
  const SUP = n => [...String(Math.round(n))].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = f => 1 - (1 - f) * (1 - f);
  const arrastra = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  // Escribe las cifras D por diez a la X, sin errores de coma flotante: escribe('72', -5) = '0.00072'.
  const escribe = (D, X) => {
    D = String(D).replace(/^0+(?=\d)/, '');
    X = Math.round(X);
    if (X >= 0) return mil(D + '0'.repeat(X));
    const pos = D.length + X;
    const s = pos > 0 ? `${D.slice(0, pos)}.${D.slice(pos)}` : `0.${'0'.repeat(-pos)}${D}`;
    const [e, d] = s.replace(/0+$/, '').replace(/\.$/, '').split('.');
    return mil(e) + (d ? `.${d}` : '');
  };

  // ================================================================== 1 · Cuadrado y raíz cuadrada: el taller de baldosas
  // Una pila de baldosas: lajas apiladas en un huacal; `n` cuántas quedan, `tope` cuántas había.
  const pila = (K, x, yb, n, tope) => {
    const capas = Math.ceil(Math.max(0, Math.min(n, tope)) / Math.max(1, tope) * 14);
    let s = K.pl([[x - 4, yb - 112], [x - 4, yb], [x + 78, yb], [x + 78, yb - 112]], 'lm');
    for (let i = 0; i < capas; i++) s += K.r(x + 1 + (i % 2) * 2, yb - 7 - i * 7, 70, 5.5, 'fg', 1.5);
    return s + K.t(x + 37, yb - 124, mil(Math.max(0, Math.round(n))), 'b') + K.t(x + 37, yb + 16, 'baldosas', 's tm');
  };
  // Cuadrícula fina dentro de un cuadrado de lado s (en celdas de u píxeles).
  const rejilla = (K, x0, y0, s, u, cls = 'ls') => {
    let h = '';
    for (let i = 1; i < s; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + s * u, cls) + K.l(x0, y0 + i * u, x0 + s * u, y0 + i * u, cls);
    return h;
  };

  // 1 · El patio que se enchapa: con una pila de n baldosas, el patio cuadrado más grande que queda completo. Al lanzar, las
  // baldosas vuelan de la pila al patio fila por fila: sobran o faltan. La raíz no exacta queda entre dos cuadrados.
  const PB = { x0: 116, y0: 18, L: 196 };
  const pbLogra = (v, p) => v.s * v.s <= p.n && (v.s + 1) * (v.s + 1) > p.n;
  XG.ensayo('patio-baldosas', {
    guia: arrastra('Arrastra la esquina del patio y toca ▶: las baldosas salen de la pila y lo enchapan.'),
    pie: 'Arrastra la esquina del patio y lanza las baldosas.', alto: () => 240, ms: 2200, intentos: 3,
    lanza: () => [54, 36],
    ini: p => ({ s: p.min }),
    asas: p => { const u = PB.L / p.max; return [{ k: 's', min: p.min, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [PB.x0 + v.s * u, PB.y0 + v.s * u], de: (x, y) => ((x - PB.x0) + (y - PB.y0)) / 2 / u }]; },
    logra: pbLogra,
    resultado: (v, p) => {
      const a = v.s * v.s;
      if (a > p.n) return `Con lado ${N(v.s)} hacían falta ${mil(a)} baldosas: faltaron ${N(a - p.n)}.`;
      if (!pbLogra(v, p)) return `Con lado ${N(v.s)} sobraron ${N(p.n - a)}: alcanzaba para un patio más grande.`;
      return `Con lado ${N(v.s)} el patio quedó completo y sobraron ${N(p.n - a)}.`;
    },
    sol: p => ({ s: Math.floor(Math.sqrt(p.n)) }),
    texto: p => `lado ${Math.floor(Math.sqrt(p.n))}`,
    aviso: (v, p) => `Busca dos cuadrados seguidos: uno que no pase de ${mil(p.n)} y el siguiente, que ya se pasa.`,
    bien: (v, p) => `${v.s} · ${v.s} = ${v.s * v.s} no pasa de ${mil(p.n)}, y con lado ${v.s + 1} harían falta ${(v.s + 1) * (v.s + 1)}: faltarían ${(v.s + 1) * (v.s + 1) - p.n}.`,
    lee: v => `$${T(v.s)}^2 = ${T(v.s * v.s)}$`,
    dib(v, K, p, t, mem) {
      const u = PB.L / p.max, s = Math.round(v.s), a = s * s, pon = Math.min(p.n, a), k = t > 0 ? Math.floor(pon * Math.min(1, t * 1.15)) : 0;
      let h = K.r(PB.x0, PB.y0, PB.L, PB.L, 'fn d', 2);
      mem.rastros.forEach(r => { const q = Math.round(r.v.s) * u; h += K.r(PB.x0, PB.y0, q, q, 'fn d rastro', 1) + K.t(PB.x0 + q + 4, PB.y0 + q + 4, Math.round(r.v.s), 's tm rastro', 'start'); });
      for (let q = 0; q < k; q++) h += K.r(PB.x0 + (q % s) * u + 1, PB.y0 + Math.floor(q / s) * u + 1, u - 2, u - 2, 'fg', 2);
      if (t >= 1 && a > p.n) for (let q = p.n; q < a; q++) h += K.r(PB.x0 + (q % s) * u + 1.5, PB.y0 + Math.floor(q / s) * u + 1.5, u - 3, u - 3, 'mal', 2);
      h += rejilla(K, PB.x0, PB.y0, s, u) + K.r(PB.x0, PB.y0, s * u, s * u, 'fn', 2);
      h += pila(K, 18, 214, p.n - k, p.n);
      if (t >= 1) h += K.t(PB.x0 + PB.L / 2, PB.y0 + PB.L + 18, a > p.n ? `faltan ${a - p.n}` : `sobran ${p.n - a}`, a > p.n ? 's tf' : 's tg');
      return h;
    },
  });

  // 2 · El contraejemplo: «si dos números tienen el mismo cuadrado, son el mismo número». Dos puntos, uno en cada recta; al
  // comprobar crece el cuadrado de cada uno.
  const CC = { ya: 90, yb: 180 };
  const ccX = (p, k) => 34 + (k - p.min) / (p.max - p.min) * 272;
  const recta = (K, p, y, et) => {
    let s = K.l(30, y, 310, y, 'lm') + K.t(14, y + 5, et, 'b ta');
    for (let k = p.min; k <= p.max; k++) s += K.l(ccX(p, k), y - 5, ccX(p, k), y + 5, 'lm') + K.t(ccX(p, k), y + 21, N(k), 's tm');
    return s;
  };
  const cuadroSobre = (K, x, y, k, f, u = 8) => {
    const l = Math.abs(k) * u * f;
    return l < 0.5 ? '' : K.r(x - l / 2, y - 10 - l, l, l, k < 0 ? 'ff' : 'fa', 2) + (f >= 1 ? K.t(x + l / 2 + 6, y - 14, `${N(k)}² = ${N(k * k)}`, 's tg', 'start') : '');
  };
  XG.tacto('contra-cuadrado', {
    guia: arrastra('Arrastra los dos puntos hasta que la afirmación falle.'),
    pie: 'Mueve los dos puntos hasta que la afirmación falle.', alto: () => 214,
    ini: () => ({ a: 2, b: 2 }),
    asas: p => [['a', CC.ya], ['b', CC.yb]].map(([k, y]) => ({ k, min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [ccX(p, v[k]), y], de: x => p.min + (x - 34) / 272 * (p.max - p.min) })),
    ok: v => v.a * v.a === v.b * v.b && v.a !== v.b,
    sol: () => ({ a: 3, b: -3 }), texto: () => 'un número y su opuesto, como 3 y −3',
    vivo: v => `$a = ${T(v.a)}$, $b = ${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, '¿el mismo cuadrado y dos números distintos?', 's tm') + recta(K, p, CC.ya, 'a') + recta(K, p, CC.yb, 'b');
      if (f > 0) s += cuadroSobre(K, ccX(p, v.a), CC.ya, v.a, ease(f)) + cuadroSobre(K, ccX(p, v.b), CC.yb, v.b, ease(f));
      return s + K.c(ccX(p, v.a), CC.ya, 6, 'fA') + K.c(ccX(p, v.b), CC.yb, 6, 'fA');
    },
    aviso: v => (v.a === v.b ? 'Así los dos son el mismo número y la afirmación se cumple: busca dos números distintos con el mismo cuadrado.'
      : `${N(v.a)}² = ${N(v.a * v.a)} y ${N(v.b)}² = ${N(v.b * v.b)}: no tienen el mismo cuadrado, así que no la contradicen.`),
    bien: v => `${N(v.a)}² y ${N(v.b)}² dan ${N(v.a * v.a)}, pero ${N(v.a)} y ${N(v.b)} son distintos: un número y su opuesto tienen el mismo cuadrado.`,
    lee: v => `$(${T(v.a)})^2 = (${T(v.b)})^2 = ${T(v.a * v.a)}$`,
  });

  // 3 · Dos patios con dos condiciones: entre los dos usan justo la pila y el grande tiene `dif` baldosas más de lado.
  const DP = { b0: 206, xa: 24, xb: 186, u: 8 };
  const dpSol = p => { for (let a = 1; a <= p.max; a++) if (a * a + (a + p.dif) ** 2 === p.total) return { a, b: a + p.dif }; return { a: 1, b: 1 }; };
  XG.tacto('dos-patios', {
    guia: arrastra('Arrastra la esquina de cada patio: los dos crecen por separado.'),
    pie: 'Arrastra la esquina de cada patio.', alto: () => 228,
    ini: () => ({ a: 3, b: 4 }),
    asas: p => [['a', DP.xa], ['b', DP.xb]].map(([k, x0]) => ({ k, min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [x0 + v[k] * DP.u, DP.b0 - v[k] * DP.u], de: (x, y) => ((x - x0) + (DP.b0 - y)) / 2 / DP.u })),
    ok: (v, p) => v.a * v.a + v.b * v.b === p.total && v.b - v.a === p.dif,
    sol: dpSol, texto: p => `lados ${dpSol(p).a} y ${dpSol(p).b}`,
    vivo: v => `lados $${T(v.a)}$ y $${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `${mil(p.total)} baldosas en total`, 's tm') + K.l(14, DP.b0, 326, DP.b0, 'lm');
      [['a', DP.xa, 'chico'], ['b', DP.xb, 'grande']].forEach(([k, x0, et]) => {
        const n = Math.round(v[k]), l = v[k] * DP.u;
        s += K.r(x0, DP.b0 - l, l, l, 'fg', 1) + rejilla(K, x0, DP.b0 - l, n, DP.u) + K.t(x0 + 64, DP.b0 + 16, et, 's tm');
        if (f > 0) s += K.f(f, K.t(x0 + l / 2, DP.b0 - l / 2 + 6, N(v[k] * v[k]), 'b'));
      });
      return s + K.f(f, K.t(170, 44, `${N(v.a * v.a)} + ${N(v.b * v.b)} = ${N(v.a * v.a + v.b * v.b)}`, 'ta'));
    },
    aviso: (v, p) => (v.b - v.a !== p.dif ? `El grande debe tener ${p.dif} baldosas más de lado que el chico: ahora le lleva ${N(v.b - v.a)}.`
      : `Con lados ${N(v.a)} y ${N(v.b)} se usan ${N(v.a * v.a)} + ${N(v.b * v.b)} = ${N(v.a * v.a + v.b * v.b)} baldosas, no ${mil(p.total)}.`),
    bien: (v, p) => `${v.a}² + ${v.b}² = ${v.a * v.a} + ${v.b * v.b} = ${mil(p.total)}, y el grande le lleva ${p.dif} de lado al chico.`,
    lee: v => `$${T(v.a)}^2 + ${T(v.b)}^2 = ${T(v.a * v.a + v.b * v.b)}$`,
  });

  // 4 · La semilla de pasto: alcanza para n m². El jardín cuadrado más grande, en décimas de metro, que queda sembrado entero.
  const RS = { x0: 40, y0: 18, u: 20, ry: 214 };
  const t10 = s => Math.round(s * 10);
  const rsLogra = (v, p) => t10(v.s) ** 2 <= p.n * 100 && (t10(v.s) + 1) ** 2 > p.n * 100;
  const rsSol = p => { let t = Math.floor(Math.sqrt(p.n * 100)); while (t * t > p.n * 100) t--; return { s: t / 10 }; };
  XG.ensayo('raiz-semillas', {
    guia: arrastra('Arrastra el borde del jardín sobre la regla y toca ▶: la semilla se riega.'),
    pie: 'Arrastra el lado del jardín sobre la regla y riega la semilla.', alto: () => 244, ms: 2000, intentos: 3,
    lanza: () => [292, 210],
    ini: p => ({ s: p.min }),
    asas: p => [{ k: 's', min: p.min, max: p.max, paso: 0.1, cara: XG.asa.h, en: v => [RS.x0 + v.s * RS.u, RS.ry], de: x => (x - RS.x0) / RS.u }],
    logra: rsLogra,
    resultado: (v, p) => {
      const a = r2(v.s * v.s);
      if (a > p.n) return `Con lado ${N(v.s)} m el jardín pide ${N(a)} m²: faltó semilla.`;
      if (!rsLogra(v, p)) return `Con lado ${N(v.s)} m sobraron ${N(p.n - a)} m² de semilla: cabía un jardín más grande.`;
      return `Con lado ${N(v.s)} m se siembran ${N(a)} m² y sobra muy poco.`;
    },
    sol: rsSol, texto: p => `lado ${N(rsSol(p).s)} m`,
    aviso: (v, p) => `Encierra la raíz de ${p.n} entre dos enteros, prueba el punto medio y afina de décima en décima.`,
    bien: (v, p) => `${N(v.s)} · ${N(v.s)} = ${N(v.s * v.s)} no pasa de ${p.n}; con ${N(v.s + 0.1)} serían ${N((v.s + 0.1) ** 2)}, que ya se pasa.`,
    lee: v => `$${T(v.s)}^2 = ${T(v.s * v.s)}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u, ry } = RS, L = v.s * u, a = v.s * v.s, sembrado = Math.min(p.n, a) * Math.min(1, t * 1.1), alto = a ? sembrado / a * L : 0;
      let h = '';
      mem.rastros.forEach(r => { h += K.r(x0, y0, r.v.s * u, r.v.s * u, 'fn d rastro', 1); });
      h += K.r(x0, y0, L, L, 'fc', 2);
      if (t > 0) h += K.r(x0, y0, L, alto, 'su', 2);
      if (t >= 1 && a > p.n) h += K.r(x0, y0 + alto, L, L - alto, 'mal', 2) + K.t(x0 + L / 2, y0 + alto + (L - alto) / 2 + 5, `faltan ${N(a - p.n)} m²`, 's tf');
      for (let m = 1; m < v.s; m++) h += K.l(x0 + m * u, y0, x0 + m * u, y0 + L, 'lr') + K.l(x0, y0 + m * u, x0 + L, y0 + m * u, 'lr');
      // La regla en metros.
      h += K.l(x0, ry, x0 + 9 * u, ry, 'lm');
      for (let m = 0; m <= 9; m++) h += K.l(x0 + m * u, ry - 5, x0 + m * u, ry + 5, 'lm') + K.t(x0 + m * u, ry + 20, m, 's tm');
      for (let m = 0.5; m < 9; m += 1) h += K.l(x0 + m * u, ry - 2, x0 + m * u, ry + 2, 'lm');
      h += K.t(x0 + 9 * u + 6, ry + 20, 'm', 's tm', 'start');
      // La bolsa de semilla.
      const queda = Math.max(0, p.n - sembrado), bx = 244;
      h += K.p([[bx, 72], [bx + 72, 72], [bx + 64, 168], [bx + 8, 168]], 'fc') + K.r(bx + 10, 168 - 92 * queda / p.n, 52, 92 * queda / p.n, 'su', 2);
      h += K.t(bx + 36, 60, 'semilla', 's tm') + K.t(bx + 36, 188, `${N(queda)} m²`, 's');
      return h;
    },
  });

  // 5 · Reacomodar el piso: las baldosas de un rectángulo se vuelven un cuadrado. Al comprobar, vuelan a su sitio.
  const RB = { rx: 18, ry: 40, rc: 5, sx: 186, sy: 30, sc: 8 };
  XG.tacto('reacomoda-baldosas', {
    guia: arrastra('Arrastra la esquina del cuadrado: al comprobar, las baldosas del rectángulo vuelan a él.'),
    pie: 'Arrastra la esquina del piso cuadrado.', alto: () => 196, vive: true, ms: 1800,
    ini: () => ({ s: 4 }),
    asas: p => [{ k: 's', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [RB.sx + v.s * RB.sc, RB.sy + v.s * RB.sc], de: (x, y) => ((x - RB.sx) + (y - RB.sy)) / 2 / RB.sc }],
    ok: (v, p) => v.s * v.s === p.a * p.b,
    sol: p => ({ s: Math.round(Math.sqrt(p.a * p.b)) }), texto: p => `lado ${Math.round(Math.sqrt(p.a * p.b))}`,
    vivo: v => `lado $${T(v.s)}$`,
    dib(v, K, p, f, mem) {
      const s = Math.max(1, Math.round(v.s)), n = p.a * p.b, e = ease(f), rel = mem.reloj || 0;
      let h = K.t(RB.rx + p.b * RB.rc / 2, RB.ry - 12, `${p.a} filas de ${p.b}`, 's tm');
      h += K.r(RB.sx, RB.sy, s * RB.sc, s * RB.sc, 'fc', 2) + rejilla(K, RB.sx, RB.sy, s, RB.sc);
      for (let q = 0; q < n; q++) {
        const x1 = RB.rx + (q % p.b) * RB.rc, y1 = RB.ry + Math.floor(q / p.b) * RB.rc, dentro = q < s * s;
        const x2 = dentro ? RB.sx + (q % s) * RB.sc : 20 + ((q - s * s) % 30) * 5, y2 = dentro ? RB.sy + Math.floor(q / s) * RB.sc : 120 + Math.floor((q - s * s) / 30) * 5;
        const x = x1 + (x2 - x1) * e, y = y1 + (y2 - y1) * e, w = RB.rc - 1 + (dentro ? (RB.sc - RB.rc) * e : 0);
        const op = f > 0 ? 1 : 0.72 + 0.28 * Math.sin(rel * 2.2 - (q % p.b) * 0.35);
        h += K.f(op, K.r(x + 0.5, y + 0.5, w, w, 'fg', 1));
      }
      if (f >= 1 && s * s > n) for (let q = n; q < s * s; q++) h += K.r(RB.sx + (q % s) * RB.sc + 1, RB.sy + Math.floor(q / s) * RB.sc + 1, RB.sc - 2, RB.sc - 2, 'mal', 1);
      if (f >= 1 && s * s < n) h += K.t(170, 182, `quedan ${n - s * s} por fuera`, 's tf');
      return h + K.r(RB.sx, RB.sy, s * RB.sc, s * RB.sc, 'fn', 2);
    },
    aviso: (v, p) => (v.s * v.s < p.a * p.b ? `Con lado ${N(v.s)} caben ${N(v.s * v.s)} baldosas y quedan ${N(p.a * p.b - v.s * v.s)} por fuera.`
      : `Con lado ${N(v.s)} hacen falta ${N(v.s * v.s)} baldosas y solo hay ${p.a * p.b}.`),
    bien: (v, p) => `${p.a} · ${p.b} = ${p.a * p.b} baldosas, y ${v.s} · ${v.s} = ${p.a * p.b}: el mismo piso, ahora cuadrado.`,
    lee: (v, p) => `$\\sqrt{${p.a} \\cdot ${p.b}} = \\sqrt{${p.a * p.b}} = ${T(v.s)}$`,
  });

  // 6 · El contraejemplo de los números pequeños: «al elevar al cuadrado, el número siempre crece». Al comprobar, el lado y el
  // área se estiran en dos barras, una junto a la otra.
  const SC = { o: [40, 196], u: 60, bu: 30 };
  XG.tacto('siempre-crece', {
    guia: arrastra('Arrastra la esquina del cuadrado hasta que la afirmación falle.'),
    pie: 'Arrastra la esquina del cuadrado.', alto: () => 262,
    ini: () => ({ x: 2 }),
    asas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.xy, en: v => [SC.o[0] + v.x * SC.u, SC.o[1] - v.x * SC.u], de: (x, y) => ((x - SC.o[0]) + (SC.o[1] - y)) / 2 / SC.u }],
    ok: v => v.x * v.x <= v.x + 1e-9,
    sol: () => ({ x: 0.5 }), texto: () => 'un número entre 0 y 1, como 0.5',
    vivo: v => `lado $${T(v.x)}$`,
    dib(v, K, p, f) {
      const [ox, oy] = SC.o, { u, bu } = SC, l = v.x * u;
      let s = '';
      for (let i = 0; i <= 3; i++) s += K.l(ox + i * u, oy, ox + i * u, oy - 3 * u, 'ls') + K.l(ox, oy - i * u, ox + 3 * u, oy - i * u, 'ls') + K.t(ox + i * u, oy + 16, i, 's tm') + (i ? K.t(ox - 8, oy - i * u + 4, i, 's tm', 'end') : '');
      s += K.r(ox, oy - l, l, l, 'fa', 2) + K.r(ox + 3 * u + 14, 40, 26, 26, 'fc', 2) + K.t(ox + 3 * u + 46, 50, 'un cuadrito', 's tm', 'start') + K.t(ox + 3 * u + 46, 64, 'de 1 por 1', 's tm', 'start');
      if (f > 0) {
        const e = ease(f), y1 = oy + 34, y2 = oy + 54;
        s += K.l(ox, y1, ox + v.x * bu, y1, 'la gr') + K.t(ox - 6, y1 + 4, 'lado', 's tm', 'end') + K.f(e, K.t(ox + v.x * bu + 6, y1 + 4, N(v.x), 's ta', 'start'));
        s += K.l(ox, y2, ox + v.x * v.x * bu * e, y2, 'lg gr') + K.t(ox - 6, y2 + 4, 'área', 's tm', 'end') + K.f(e, K.t(ox + v.x * v.x * bu * e + 6, y2 + 4, N(v.x * v.x), 's tg', 'start'));
      }
      return s;
    },
    aviso: v => `${N(v.x)}² = ${N(v.x * v.x)}, que es mayor que ${N(v.x)}: con ese número la afirmación se cumple.`,
    bien: v => `${N(v.x)}² = ${N(v.x * v.x)}, que no es mayor que ${N(v.x)}: entre 0 y 1, elevar al cuadrado no hace crecer.`,
    lee: v => `$${T(v.x)}^2 = ${T(v.x * v.x)}$`,
  });

  // 7 · En movimiento: se estira el lado de una baldosa y, al soltar, el área nueva se llena con copias de la vieja.
  const AB = { x0: 30, b0: 206, u: 14 };
  const veces = t => (t.d === 1 ? `${t.n} veces` : `la ${t.d === 4 ? 'cuarta' : t.d === 9 ? 'novena' : `1/${t.d}`} parte`);
  XG.suelta('ampliar-baldosa', {
    guia: [['fling', 'Estira el lado de la baldosa y suelta: el área nueva se llena con copias de la vieja.', {}]],
    alto: 236, ms: 1500, pie: 'Estira el lado y suelta.',
    asa: t => ({ min: 1, max: 14, paso: 1, ini: t.l, cara: XG.asa.h, en: x => [AB.x0 + x * AB.u, AB.b0 + 12], de: px => (px - AB.x0) / AB.u }),
    meta: t => t.l * Math.sqrt(t.n / t.d),
    dib(t, x, K, p, f) {
      const { x0, b0, u } = AB, L = x * u, l = t.l * u, k = x / t.l;
      let s = K.t(326, 26, `área: ${veces(t)}`, 'b ta', 'end') + K.l(14, b0, 326, b0, 'lm');
      s += K.r(x0, b0 - L, L, L, f > 0 ? 'fc' : 'fn', 2);
      if (f > 0) {
        for (let i = 0; i < Math.ceil(k); i++) for (let j = 0; j < Math.ceil(k); j++) {
          const w = Math.min(l, L - i * l), hh = Math.min(l, L - j * l), q = i * 7 + j;
          if (w > 0.5 && hh > 0.5) s += K.f(lim(f * 2.4 - q * 0.06, 0, 1), K.r(x0 + i * l + 1, b0 - j * l - hh + 1, w - 2, hh - 2, 'fg', 2));
        }
        if (f >= 1) s += K.t(x0 + L + 8, b0 - L / 2, `× ${N(k * k)}`, `b ${Math.abs(k * k - t.n / t.d) < 1e-9 ? 'to' : 'tf'}`, 'start');
      }
      s += K.r(x0, b0 - l, l, l, 'fa d', 1) + K.t(x0 + l / 2, b0 - l - 6, 'antes', 's tm');
      return s + K.r(x0, b0 - L, L, L, 'fn', 2) + (f ? '' : K.t(lim(x0 + L + 18, 40, 300), b0 - 8, `lado ${x}`, 's ta', 'start'));
    },
    falla: (t, x) => `Con lado ${x} el área queda × ${N((x / t.l) ** 2)}, no ${veces(t)}: el área cambia con el lado al cuadrado.`,
    cuenta: t => { const k = Math.sqrt(t.n / t.d), kt = t.d === 1 ? T(k) : `\\tfrac{1}{${Math.round(Math.sqrt(t.d))}}`; return `$\\sqrt{${t.d === 1 ? t.n : `\\tfrac{1}{${t.d}}`}} = ${kt}$: lado $${t.l} \\cdot ${kt} = ${T(t.l * k)}$`; },
  });

  // ================================================================= 2 · Potencias de diez: el microscopio y el telescopio
  // La lente: un círculo con el cuerpo del aparato alrededor (anillo opaco).
  const lente = (K, cx, cy, R) => `<path class="xf fop" fill-rule="evenodd" d="M${cx - R - 64} ${cy} a${R + 64} ${R + 64} 0 1 0 ${2 * R + 128} 0 a${R + 64} ${R + 64} 0 1 0 ${-2 * R - 128} 0 Z M${cx - R} ${cy} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0 Z"/>`
    + `<circle class="xl la" cx="${cx}" cy="${cy}" r="${R}" style="stroke-width:4"/><circle class="xl lm" cx="${cx}" cy="${cy}" r="${R + 9}"/>`;
  // Una célula: membrana, citoplasma y núcleo; con diámetro D. Si es diminuta, un puntito.
  const celula = (K, x, y, D, cls = 'fA') => (D < 3 ? K.c(x, y, 1.6, cls) : K.c(x, y, D / 2, cls === 'fA' ? 'fa' : 'fg') + K.c(x + D * 0.12, y - D * 0.08, D * 0.16, cls));

  // 1 · El zoom que salta: la vista mide 10^−j m. Se elige cuántos saltos de ÷ 10 y se lanza: la lente baja salto a salto y
  // se ve si el objeto cabe entero y la llena, si se sale o si queda como un puntito.
  const ZM = { cx: 150, cy: 106, R: 84, dx: 308, dy0: 26, dp: 19 };
  const zFrac = (p, j) => p.m * 10 ** (p.e + j);   // qué parte del ancho de la vista ocupa el objeto
  const zLogra = (v, p) => zFrac(p, v.j) >= 0.1 - 1e-12 && zFrac(p, v.j) < 1;
  XG.ensayo('zoom-de-diez', {
    guia: arrastra('Sube o baja la perilla del zoom y toca ▶: la lente salta de diez en diez.'),
    pie: 'Mueve la perilla del zoom y lanza.', alto: () => 236, ms: 2600, vive: true, intentos: 3,
    lanza: () => [42, 210],
    ini: () => ({ j: 0 }),
    asas: p => [{ k: 'j', min: 0, max: p.max, paso: 1, cara: XG.asa.v, inv: true, en: v => [ZM.dx, ZM.dy0 + v.j * ZM.dp], de: (x, y) => (y - ZM.dy0) / ZM.dp }],
    logra: zLogra,
    resultado: (v, p) => { const r = zFrac(p, v.j), w = `Con ${N(v.j)} saltos la vista mide 10${SUP(-v.j)} m`; return r >= 1 ? `${w}: ${p.obj} no cabe entero.` : r < 0.1 ? `${w}: ${p.obj} se ve como un puntito.` : `${w}: ${p.obj} la llena.`; },
    sol: p => ({ j: -(p.e + 1) }), texto: p => `${-(p.e + 1)} saltos: una vista de 10${SUP(p.e + 1)} m`,
    aviso: (v, p) => `${p.txt} es ${p.m} · 10${SUP(p.e)} m. Cabe entero en la primera potencia de diez que es más grande que él.`,
    bien: (v, p) => `${p.m} · 10${SUP(p.e)} m cabe en una vista de 10${SUP(p.e + 1)} m y ocupa ${p.m} de sus diez partes.`,
    lee: v => `$\\text{vista: } 10^{${-Math.round(v.j)}}\\ \\text{m}$`,
    dib(v, K, p, t, mem) {
      const { cx, cy, R, dx, dy0, dp } = ZM, jv = t > 0 ? v.j * ease(t) : 0, r = p.m * 10 ** (p.e + jv), D = 2 * R * 0.9 * r, rel = mem.reloj || 0;
      let h = K.c(cx, cy, R, 'fc');
      // Motas que flotan en la lente (la escena vive) y anillos que pasan al saltar.
      for (let i = 0; i < 9; i++) { const a = i * 2.1 + rel * 0.35, rr = 18 + (i * 23) % 60; h += K.c(cx + rr * Math.cos(a), cy + rr * Math.sin(a * 1.3), 1.6 + (i % 3), 'fM'); }
      if (t > 0 && t < 1) { const fr = (v.j * ease(t)) % 1; h += `<circle class="xl lr" cx="${cx}" cy="${cy}" r="${K.n(R * (1 - fr))}"/>`; }
      if (t > 0) h += celula(K, cx, cy, Math.min(D, 3 * R), 'fA');
      h += lente(K, cx, cy, R);
      h += K.l(cx - R, cy + R + 16, cx + R, cy + R + 16, 'lm') + K.l(cx - R, cy + R + 11, cx - R, cy + R + 21, 'lm') + K.l(cx + R, cy + R + 11, cx + R, cy + R + 21, 'lm');
      h += K.t(cx, cy + R + 34, `la vista mide 10${SUP(Math.round(-jv))} m`, 's');
      // La perilla del zoom, con sus saltos.
      h += K.l(dx, dy0, dx, dy0 + p.max * dp, 'lm gr') + K.t(dx, dy0 - 12, 'zoom', 's tm');
      for (let j = 0; j <= p.max; j++) h += K.l(dx - 6, dy0 + j * dp, dx + 6, dy0 + j * dp, 'lm') + K.t(dx - 12, dy0 + j * dp + 4, `10${SUP(-j)}`, 's tm', 'end');
      mem.rastros.forEach(q => { const y = dy0 + q.v.j * dp; h += K.l(dx + 9, y - 4, dx + 17, y + 4, 'lf') + K.l(dx + 17, y - 4, dx + 9, y + 4, 'lf'); });
      if (t >= 1) h += K.t(cx, 14, zLogra(v, p) ? 'cabe entero y llena la vista' : r >= 1 ? 'no cabe: se sale' : 'apenas un puntito', `s ${zLogra(v, p) ? 'to' : 'tf'}`);
      return h;
    },
  });

  // 2 · El rótulo de la muestra: se corre el punto entre las cifras y se sube o baja el exponente. Dos condiciones a la vez:
  // el número de adelante entre 1 y 10, y el mismo valor de la muestra.
  const RM = { x0: 52, w: 32, y: 96, ex: 300, ey0: 24, ep: 10 };
  const rmMant = (p, q) => escribe(p.dig, q - p.dig.length);
  XG.tacto('rotula-muestra', {
    guia: arrastra('Corre el punto entre las cifras y sube o baja el exponente.'),
    pie: 'Arrastra el punto y el exponente.', alto: () => 214,
    ini: p => ({ q: p.dig.length, k: 0 }),
    asas: p => [
      { k: 'q', min: 0, max: p.dig.length + 2, paso: 1, cara: XG.asa.h, en: v => [RM.x0 + v.q * RM.w, RM.y + 34], de: x => (x - RM.x0) / RM.w },
      { k: 'k', min: p.lo, max: p.hi, paso: 1, cara: XG.asa.v, en: v => [RM.ex, RM.ey0 + (p.hi - v.k) * RM.ep], de: (x, y) => p.hi - (y - RM.ey0) / RM.ep },
    ],
    ok: (v, p) => v.q === 1 && v.q - p.dig.length + v.k === p.E,
    sol: p => ({ q: 1, k: p.E + p.dig.length - 1 }), texto: p => `${rmMant(p, 1)} · 10${SUP(p.E + p.dig.length - 1)}`,
    vivo: (v, p) => `$${rmMant(p, Math.round(v.q)).replace(/ /g, '\\,')} \\cdot 10^{${Math.round(v.k)}}$`,
    dib(v, K, p, f) {
      const q = Math.round(v.q), k = Math.round(v.k), n = p.dig.length;
      let s = K.t(20, 30, `muestra: ${p.txt}`, 'b ta', 'start');
      for (let i = 0; i < n + 2; i++) {
        const x = RM.x0 + i * RM.w + 3, c = i < n ? p.dig[i] : i < q ? '0' : '';
        s += K.r(x, RM.y - 24, RM.w - 6, 36, i < n ? 'fg' : c ? 'fc' : 'fc d', 5) + (c ? K.t(x + (RM.w - 6) / 2, RM.y + 2, c, `b${i < n ? '' : ' tm'}`) : '');
      }
      s += K.c(RM.x0 + q * RM.w, RM.y + 8, 4.5, 'fA');
      s += K.t(232, RM.y + 2, '· 10', 'b', 'end') + K.t(236, RM.y - 12, N(k), 'b ta', 'start');
      s += K.l(RM.ex, RM.ey0, RM.ex, RM.ey0 + (p.hi - p.lo) * RM.ep, 'lm') + K.t(RM.ex, RM.ey0 - 10, 'exponente', 's tm');
      for (let e = p.lo; e <= p.hi; e += 2) s += K.l(RM.ex + 5, RM.ey0 + (p.hi - e) * RM.ep, RM.ex + 10, RM.ey0 + (p.hi - e) * RM.ep, 'lm') + K.t(RM.ex + 14, RM.ey0 + (p.hi - e) * RM.ep + 4, N(e), 's tm', 'start');
      if (f > 0) {
        const igual = q - n + k === p.E;
        s += K.f(f, K.t(20, 176, `= ${escribe(p.dig, q - n + k)}`, `b ${igual ? 'to' : 'tf'}`, 'start') + K.t(20, 198, igual ? (q === 1 ? 'el mismo número, bien escrito' : 'el mismo número, pero no está entre 1 y 10') : 'otro número', 's tm', 'start'));
      }
      return s;
    },
    aviso: (v, p) => (v.q !== 1 ? `Con el punto ahí, el número de adelante es ${rmMant(p, v.q)}: tiene que quedar entre 1 y 10.`
      : `Así escribiste ${escribe(p.dig, v.q - p.dig.length + v.k)}, no ${p.txt.replace(/ m$/, '')}: el exponente dice cuántos lugares corre el punto.`),
    bien: (v, p) => `${rmMant(p, 1)} · 10${SUP(v.k)} = ${escribe(p.dig, p.E)}: el punto corre ${Math.abs(v.k)} lugares${v.k < 0 ? ' a la izquierda' : ' a la derecha'}.`,
    lee: (v, p) => `$${rmMant(p, 1)} \\cdot 10^{${v.k}}$`,
  });

  // 3 · Diluir: cada vaso recibe un poco del anterior y agua, y queda diez veces más claro. Se arma la fila de vasos y se vierte.
  const DG = { x0: 26, w: 32, y0: 120, y1: 172 };
  const dgVaso = (K, x, cls) => K.p([[x - 12, DG.y0], [x + 12, DG.y0], [x + 9, DG.y1], [x - 9, DG.y1]], cls);
  XG.ensayo('diluye-gotas', {
    guia: arrastra('Arrastra el último vaso para poner más o menos vasos y toca ▶: el colorante se diluye.'),
    pie: 'Arrastra el último vaso de la fila y vierte.', alto: () => 212, ms: 2400, intentos: 3,
    lanza: () => [312, 40],
    ini: () => ({ j: 1 }),
    asas: p => [{ k: 'j', min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [DG.x0 + v.j * DG.w, DG.y0 - 16], de: x => (x - DG.x0) / DG.w }],
    logra: (v, p) => p.c[1] - v.j === p.meta[1],
    resultado: (v, p) => { const e = p.c[1] - Math.round(v.j); return `Tras ${N(v.j)} diluciones quedó ${escribe(p.c[0], e)} ${p.u}${e > p.meta[1] ? ': todavía muy concentrado.' : e < p.meta[1] ? ': demasiado diluido.' : ', justo.'}`; },
    sol: p => ({ j: p.c[1] - p.meta[1] }), texto: p => `${p.c[1] - p.meta[1]} diluciones`,
    aviso: (v, p) => `Cada vaso divide entre 10: cuenta cuántos lugares corre el punto de ${escribe(p.c[0], p.c[1])} a ${escribe(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${escribe(p.c[0], p.c[1])} ÷ 10${SUP(v.j)} = ${escribe(p.meta[0], p.meta[1])}: ${v.j} saltos de ÷ 10.`,
    lee: (v, p) => `$${p.c[0]} \\cdot 10^{${p.c[1]}} \\div 10^{${v.j}} = ${p.c[0]} \\cdot 10^{${p.c[1] - v.j}}$`,
    dib(v, K, p, t) {
      const j = Math.round(v.j), va = t > 0 ? t * j : 0;
      let h = K.t(150, 30, `meta: ${escribe(p.meta[0], p.meta[1])} ${p.u}`, 'b ta') + K.l(8, DG.y1 + 2, 332, DG.y1 + 2, 'lm');
      for (let i = 0; i <= p.max; i++) {
        const x = DG.x0 + i * DG.w, en = i <= j;
        if (en && (i === 0 || va >= i)) h += K.f(Math.max(0.07, 0.9 * 0.6 ** i), K.p([[x - 11, DG.y0 + 12], [x + 11, DG.y0 + 12], [x + 8.5, DG.y1 - 1], [x - 8.5, DG.y1 - 1]], 'fA sn'));
        h += dgVaso(K, x, en ? 'fn' : 'fn d');
      }
      if (t > 0 && t < 1) { const i = Math.floor(va), fr = va - i, xa = DG.x0 + i * DG.w, xb = xa + DG.w; h += K.c(xa + (xb - xa) * fr, DG.y0 - 20 * Math.sin(Math.PI * fr), 3.4, 'fA'); }
      h += K.t(DG.x0 - 12, DG.y1 + 18, escribe(p.c[0], p.c[1]), 's tm', 'start');
      if (t >= 1) h += K.t(lim(DG.x0 + j * DG.w, 60, 290), DG.y1 + 34, `${escribe(p.c[0], p.c[1] - j)} ${p.u}`, `s ${p.c[1] - j === p.meta[1] ? 'to' : 'tf'}`);
      return h;
    },
  });

  // 4 · La regla de tamaños del museo: tres cosas colgadas en la potencia de diez equivocada. Se cuelga cada una de la suya
  // (su orden de magnitud: el exponente de su notación científica).
  const RT = { y: 200, x0: 30, w: 280 };
  const rtX = (p, e) => RT.x0 + (e - p.lo) / (p.hi - p.lo) * RT.w;
  XG.tacto('regla-de-tamanos', {
    guia: arrastra('Arrastra el hilo de cada cartel hasta la potencia de diez donde va.'),
    pie: 'Arrastra el hilo de cada cartel sobre la regla.', alto: () => 236,
    ini: p => Object.fromEntries(p.cosas.map((c, i) => [`e${i}`, c.ini])),
    asas: p => p.cosas.map((c, i) => ({ k: `e${i}`, min: p.lo, max: p.hi, paso: 1, cara: XG.asa.h, en: v => [rtX(p, v[`e${i}`]), 52 + i * 56], de: x => p.lo + (x - RT.x0) / RT.w * (p.hi - p.lo) })),
    ok: (v, p) => p.cosas.every((c, i) => v[`e${i}`] === c.e),
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`e${i}`, c.e])), texto: p => p.cosas.map(c => `${c.t}: 10${SUP(c.e)}`).join('; '),
    dib(v, K, p, f) {
      let s = K.l(RT.x0 - 6, RT.y, RT.x0 + RT.w + 6, RT.y, 'la gr') + K.t(RT.x0 + RT.w, RT.y + 32, 'metros', 's tm', 'end');
      for (let e = p.lo; e <= p.hi; e++) s += K.l(rtX(p, e), RT.y - 6, rtX(p, e), RT.y + 6, 'la') + (e % 2 ? '' : K.t(rtX(p, e), RT.y + 20, `10${SUP(e)}`, 's tm'));
      p.cosas.forEach((c, i) => {
        const x = rtX(p, v[`e${i}`]), y = 8 + i * 56, cx = lim(x, 64, 276);
        s += K.l(x, y + 30, x, RT.y, 'lm d') + K.r(cx - 58, y, 116, 30, i === 0 ? 'fg' : 'fc', 6) + K.t(cx, y + 13, c.t, 's') + K.t(cx, y + 26, c.txt, 's tm');
        if (f > 0) s += K.f(f, K.t(cx > 200 ? cx - 64 : cx + 64, y + 22, `${c.m} · 10${SUP(c.e)}`, `s ${v[`e${i}`] === c.e ? 'to' : 'tf'}`, cx > 200 ? 'end' : 'start'));
      });
      return s;
    },
    aviso: (v, p) => { const c = p.cosas.find((q, i) => v[`e${i}`] !== q.e); return `${c.t} (${c.txt}) no va ahí: escríbelo como un número entre 1 y 10 por una potencia de diez y mira el exponente.`; },
    bien: (v, p) => `${p.cosas.map(c => `${c.txt} = ${c.m} · 10${SUP(c.e)}`).join('; ')}.`,
  });

  // 5 · La pila de hojas: varias resmas de hojas muy delgadas. Se sube la pila hasta la altura que tiene (en centímetros).
  const PH = { x0: 96, w: 132, b0: 222, u: 5, rx: 58 };
  const phAlto = p => p.resmas * p.hojas * p.g[0] * 10 ** p.g[1] * 100;   // en cm
  XG.tacto('pila-de-hojas', {
    guia: arrastra('Arrastra la hoja de arriba: la pila sube o baja junto a la regla.'),
    pie: 'Arrastra la hoja de arriba de la pila.', alto: () => 240, vive: true,
    ini: () => ({ h: 10 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [PH.x0 + PH.w / 2, PH.b0 - v.h * PH.u - 6], de: (x, y) => (PH.b0 - y - 6) / PH.u }],
    ok: (v, p) => Math.abs(v.h - phAlto(p)) < 1e-9,
    sol: p => ({ h: Math.round(phAlto(p)) }), texto: p => `${N(phAlto(p))} cm`,
    dib(v, K, p, f, mem) {
      const { x0, w, b0, u, rx } = PH, top = b0 - v.h * u, rel = mem.reloj || 0, una = phAlto(p) / p.resmas;
      let s = K.l(rx, b0, rx, b0 - p.max * u, 'lm');
      for (let c = 0; c <= p.max; c++) s += K.l(rx - (c % 5 ? 3 : 7), b0 - c * u, rx, b0 - c * u, 'lm') + (c % 10 ? '' : K.t(rx - 10, b0 - c * u + 4, c, 's tm', 'end'));
      s += K.t(rx - 10, b0 - p.max * u - 10, 'cm', 's tm', 'end');
      s += K.r(x0, top, w, v.h * u, 'fc', 2);
      for (let y = b0 - 3; y > top + 2; y -= 3) s += K.l(x0 + 2, y, x0 + w - 2, y, 'ls');
      const ola = Math.sin(rel * 2.6) * 2.5;
      s += `<path class="xl lm" d="M${x0} ${K.n(top)} Q${x0 + w / 2} ${K.n(top - 4 - ola)} ${x0 + w} ${K.n(top + ola * 0.4)}"/>`;
      if (f > 0) for (let r = 1; r < p.resmas; r++) s += K.f(f, K.l(x0 - 6, b0 - r * una * u, x0 + w + 6, b0 - r * una * u, 'lg'));
      s += K.r(244, 40, 88, 82, 'fc', 8) + K.t(288, 60, `${p.resmas} resmas`, 's') + K.t(288, 78, `de ${p.hojas} hojas`, 's') + K.t(288, 102, `hoja: 10${SUP(p.g[1])} m`, 's ta');
      return s + K.f(f, K.t(288, 150, `${N(una)} cm cada resma`, 's tg') + K.t(288, 170, `${N(phAlto(p))} cm en total`, 's to'));
    },
    aviso: (v, p) => `Con ${N(v.h)} cm cada resma mediría ${N(v.h / p.resmas)} cm. Calcula una resma: ${p.hojas} hojas por el grosor de una, y pásalo a centímetros.`,
    bien: (v, p) => { const n = p.resmas * p.hojas, m = r2(phAlto(p) / 100); return `${p.resmas} · ${p.hojas} = ${mil(n)} hojas; ${mil(n)} · 10${SUP(p.g[1])} m = ${N(m)} m = ${N(phAlto(p))} cm.`; },
    lee: (v, p) => `$${p.resmas} \\cdot ${p.hojas}\\ \\text{hojas: } ${T(v.h)}\\ \\text{cm}$`,
  });

  // 6 · La regla de Ana: cree que al multiplicar potencias de diez los exponentes se multiplican. Casi siempre falla; hay que
  // encontrar los exponentes con que acierta de casualidad. Cada potencia es un tren de ceros.
  const RA = { x0: 26, w: 22, ya: 62, yb: 122 };
  const tren = (K, x0, y, ceros, cls, tope = 11) => {
    let s = K.r(x0, y - 14, RA.w - 3, 24, 'fg', 4) + K.t(x0 + (RA.w - 3) / 2, y + 3, '1', 's');
    for (let i = 1; i <= Math.min(ceros, tope); i++) s += K.r(x0 + i * RA.w, y - 14, RA.w - 3, 24, cls, 4) + K.t(x0 + i * RA.w + (RA.w - 3) / 2, y + 3, '0', 's');
    return s + (ceros > tope ? K.t(x0 + (tope + 1) * RA.w - 2, y + 26, `${ceros} ceros`, 's tm', 'end') : '');
  };
  XG.tacto('regla-de-ana', {
    guia: arrastra('Arrastra el final de cada tren para ponerle o quitarle ceros.'),
    pie: 'Arrastra el final de cada tren de ceros.', alto: () => 244,
    ini: () => ({ a: 3, b: 1 }),
    asas: p => [['a', RA.ya], ['b', RA.yb]].map(([k, y]) => ({ k, min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [RA.x0 + 40 + (v[k] + 1) * RA.w + 8, y + 24], de: x => (x - 8 - 40 - RA.x0) / RA.w - 1 })),
    ok: v => v.a + v.b === v.a * v.b,
    sol: () => ({ a: 2, b: 2 }), texto: () => '10² · 10²: 2 + 2 = 2 · 2',
    vivo: v => `$10^{${T(v.a)}} \\cdot 10^{${T(v.b)}}$`,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b);
      let s = K.t(RA.x0, RA.ya + 4, `10${SUP(a)}`, 'b ta', 'start') + tren(K, RA.x0 + 40, RA.ya, a, 'fc') + K.t(RA.x0, RA.yb + 4, `10${SUP(b)}`, 'b ta', 'start') + tren(K, RA.x0 + 40, RA.yb, b, 'fc');
      if (f > 0) s += K.f(f, K.t(RA.x0, 186, 'bien', 's to', 'start') + tren(K, RA.x0 + 40, 182, a + b, 'fo') + K.t(RA.x0, 222, 'Ana', 's tf', 'start') + tren(K, RA.x0 + 40, 218, a * b, a * b === a + b ? 'fo' : 'ff'));
      return s;
    },
    aviso: v => `Con 10${SUP(v.a)} · 10${SUP(v.b)} salen ${N(v.a + v.b)} ceros y Ana diría ${N(v.a * v.b)}: aquí su regla falla. Busca exponentes que sumados y multiplicados den igual.`,
    bien: () => '2 + 2 = 4 y 2 · 2 = 4: coinciden de casualidad. Con cualquier otro par la regla de Ana falla: los exponentes se suman.',
    lee: v => `$${T(v.a)} + ${T(v.b)} = ${T(v.a + v.b)}$ y $${T(v.a)} \\cdot ${T(v.b)} = ${T(v.a * v.b)}$`,
  });

  // 7 · En movimiento: el telescopio. Se saca el tubo, un tramo por cada × 10; al soltar, la vista se abre salto a salto.
  const TS = { x0: 30, y: 206, w: 27, vx: 40, vy: 18, vw: 260, vh: 150 };
  XG.suelta('telescopio-saltos', {
    guia: [['fling', 'Saca el tubo del telescopio, un tramo por cada × 10, y suelta: la vista se abre.', {}]],
    alto: 236, ms: 1800, pie: 'Saca el tubo y suelta.',
    asa: () => ({ min: 0, max: 9, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TS.x0 + 24 + x * TS.w, TS.y], de: px => (px - TS.x0 - 24) / TS.w }),
    meta: t => t.b - t.a,
    dib(t, x, K, p, f) {
      const { vx, vy, vw, vh } = TS, e = t.a + x * (f > 0 ? ease(f) : 0), cx = vx + vw / 2, cy = vy + vh / 2, B = vh * 0.9 * 10 ** (t.b - e);
      let s = K.r(vx, vy, vw, vh, 'fc', 12);
      if (f > 0) {
        s += B > vh * 1.6 ? K.r(vx + 2, vy + 2, vw - 4, vh - 4, 'fa', 10) + K.t(cx, cy + 5, `${t.tb}: no cabe`, 's') : celula(K, cx, cy, B, 'fG') + (B > 30 ? K.t(cx, Math.min(vy + vh - 8, cy + B / 2 + 14), t.tb, 's tg') : '');
        s += K.c(vx + 18, vy + vh - 18, Math.max(1.4, 14 * 10 ** (t.a - e)), 'fA');
      } else s += K.c(cx, cy, 14, 'fA') + K.t(cx, cy + 32, t.ta, 's ta');
      s += K.t(vx + vw - 8, vy + vh - 8, `vista: 10${SUP(Math.round(e))} m`, 's tm', 'end');
      // El telescopio: la base y un tramo por cada salto.
      s += K.r(TS.x0 - 6, TS.y - 13, 30, 26, 'fz', 4);
      for (let i = 0; i < x; i++) s += K.r(TS.x0 + 24 + i * TS.w, TS.y - 10 + i * 0.5, TS.w - 2, 20 - i, 'fc', 3);
      return s + (f ? '' : K.t(lim(TS.x0 + 24 + x * TS.w + 20, 40, 300), TS.y + 26, `${x} × 10`, 's ta'));
    },
    falla: (t, x) => `Con ${x} saltos la vista mide 10${SUP(t.a + x)} m: ${x < t.b - t.a ? `${t.tb} todavía no cabe` : `${t.tb} se ve muy pequeño`}.`,
    cuenta: t => `$10^{${t.b}} \\div 10^{${t.a}} = 10^{${t.b} - (${t.a})} = 10^{${t.b - t.a}}$`,
  });

  // ===================================================================== 3 · El plano cartesiano: la ciudad en cuadrícula
  // La ciudad: manzanas entre las calles, dos avenidas que son los ejes y la plaza en el origen.
  const geo = (cx, cy, u, n) => ({ cx, cy, u, n, X: x => cx + x * u, Y: y => cy - y * u, dx: px => (px - cx) / u, dy: py => (cy - py) / u });
  const ciudad = (K, g, marca = 2) => {
    const { X, Y, n, u } = g;
    let s = '';
    for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) s += K.r(X(i) + 2.5, Y(j + 1) + 2.5, u - 5, u - 5, 'fc', 3);
    s += K.l(X(-n) - 4, Y(0), X(n) + 4, Y(0), 'la') + K.l(X(0), Y(-n) - 4, X(0), Y(n) + 4, 'la');
    for (let k = -n; k <= n; k++) if (k && k % marca === 0) s += K.t(X(k), Y(0) + 14, N(k), 's tm') + K.t(X(0) - 6, Y(k) + 4, N(k), 's tm', 'end');
    return s + K.t(X(n) + 4, Y(0) - 6, 'x', 's ta', 'start') + K.t(X(0) + 6, Y(n) - 2, 'y', 's ta', 'start');
  };
  const casa = (K, x, y, cls = 'fg') => K.p([[x - 7, y + 6], [x - 7, y - 2], [x, y - 9], [x + 7, y - 2], [x + 7, y + 6]], cls);
  const dron = (K, x, y) => K.l(x - 8, y - 8, x + 8, y + 8, 'lm gr') + K.l(x - 8, y + 8, x + 8, y - 8, 'lm gr') + [[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([a, b]) => K.c(x + a, y + b, 4, 'fc')).join('') + K.c(x, y, 5, 'fA');
  const par = (x, y) => `(${N(x)}, ${N(y)})`;
  const xyAsa = (g, kx, ky) => ({ k: [kx, ky], min: [-g.n, -g.n], max: [g.n, g.n], paso: [1, 1], cara: XG.asa.xy, en: v => [g.X(v[kx]), g.Y(v[ky])], de: (px, py) => [g.dx(px), g.dy(py)] });

  // 1 · El dron programado: dos perillas del tablero dicen las coordenadas; al lanzar, el dron vuela primero de lado y después
  // de alto. Las casas no tienen nombre: la de la entrega solo la describe el enunciado.
  const DR = geo(170, 118, 20, 5), DRP = { y1: 250, y2: 278 };
  const drLogra = (v, p) => v.x === p.meta[0] && v.y === p.meta[1];
  XG.ensayo('dron-programa', {
    guia: arrastra('Mueve las dos perillas del tablero y toca ▶: el dron vuela de lado y después de alto.'),
    pie: 'Programa las coordenadas con las perillas y lanza el dron.', alto: () => 300, ms: 2400, intentos: 3,
    lanza: () => [314, 264],
    ini: () => ({ x: 0, y: 0 }),
    asas: () => [['x', DRP.y1], ['y', DRP.y2]].map(([k, y]) => ({ k, min: -5, max: 5, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [DR.X(v[k]), y], de: px => DR.dx(px) })),
    logra: drLogra,
    resultado: (v, p) => { const hay = p.casas.some(c => c[0] === v.x && c[1] === v.y); return `El dron llegó a ${par(v.x, v.y)}: ${drLogra(v, p) ? 'es la casa de la entrega.' : hay ? 'es otra casa.' : 'ahí no hay casa.'}`; },
    sol: p => ({ x: p.meta[0], y: p.meta[1] }), texto: p => par(...p.meta),
    aviso: (v, p) => p.mira, bien: (v, p) => p.ok,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const g = DR;
      let s = ciudad(K, g);
      p.casas.forEach(([x, y]) => { s += casa(K, g.X(x), g.Y(y), t >= 1 && x === v.x && y === v.y ? (drLogra(v, p) ? 'fo' : 'ff') : 'fg'); });
      s += K.c(g.X(0), g.Y(0), 6, 'fk');
      const ruta = (q, f) => { const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1); return [[g.X(0), g.Y(0)], [g.X(q.x * a), g.Y(0)], [g.X(q.x * a), g.Y(q.y * b)]]; };
      mem.rastros.forEach(r => { s += K.pl(ruta(r.v, 1), 'lm d rastro') + K.c(g.X(r.v.x), g.Y(r.v.y), 4, 'fM rastro'); });
      if (t > 0) { const R = ruta(v, t); s += K.pl(R, 'la gr') + dron(K, R[2][0], R[2][1]); } else s += dron(K, g.X(0), g.Y(0));
      // El tablero del dron.
      s += K.r(8, 232, 290, 62, 'fc', 10);
      [['x', DRP.y1], ['y', DRP.y2]].forEach(([k, y]) => {
        s += K.l(g.X(-5), y, g.X(5), y, 'lm') + K.t(22, y + 5, k, 'b ta', 'start');
        for (let i = -5; i <= 5; i++) s += K.l(g.X(i), y - 3, g.X(i), y + 3, 'lm');
        s += K.t(g.X(-5) - 6, y + 4, '−5', 's tm', 'end') + K.t(g.X(5) + 6, y + 4, '5', 's tm', 'start');
      });
      return s;
    },
  });

  // 2 · El lote con condiciones: una esquina fija y la opuesta se arrastra. Largo, área y lado del eje: tres condiciones.
  const LT = geo(170, 140, 20, 6);
  XG.tacto('lote-esquinas', {
    guia: arrastra('Arrastra la esquina suelta: el lote se estira desde la esquina fija.'),
    pie: 'Arrastra la esquina suelta del lote.', alto: () => 290,
    ini: () => ({ x: 0, y: 0 }),
    asas: () => [xyAsa(LT, 'x', 'y')],
    ok: (v, p) => Math.abs(v.x - p.A[0]) === p.w && Math.abs(v.y - p.A[1]) * p.w === p.area && Math.max(v.y, p.A[1]) <= 0,
    sol: p => ({ x: p.A[0] + p.w, y: p.A[1] - p.area / p.w }), texto: p => par(p.A[0] + p.w, p.A[1] - p.area / p.w),
    dib(v, K, p, f) {
      const g = LT, [ax, ay] = p.A, x1 = Math.min(ax, v.x), x2 = Math.max(ax, v.x), y1 = Math.min(ay, v.y), y2 = Math.max(ay, v.y);
      let s = ciudad(K, g) + K.r(g.X(x1), g.Y(y2), (x2 - x1) * g.u, (y2 - y1) * g.u, 'fa', 2);
      [[ax, ay], [v.x, ay], [ax, v.y], [v.x, v.y]].forEach(([x, y]) => { s += K.c(g.X(x), g.Y(y), 3.5, 'fk'); });
      s += K.c(g.X(ax), g.Y(ay), 6, 'fG') + K.t(g.X(ax) - 8, g.Y(ay) - 8, 'A', 'b tg', 'end');
      if (f > 0) s += K.f(f, K.t((g.X(x1) + g.X(x2)) / 2, g.Y(y2) - 8, N(x2 - x1), 'b ta') + K.t(g.X(x2) + 8, (g.Y(y1) + g.Y(y2)) / 2 + 5, N(y2 - y1), 'b ta', 'start') + K.t(170, 282, `área ${N((x2 - x1) * (y2 - y1))}`, 's tg'));
      return s;
    },
    aviso: (v, p) => { const w = Math.abs(v.x - p.A[0]), h = Math.abs(v.y - p.A[1]); return `Tu lote mide ${N(w)} de oriente a occidente y ${N(h)} de alto: área ${N(w * h)}${Math.max(v.y, p.A[1]) > 0 ? ', y se sube por encima del eje x' : ''}.`; },
    bien: (v, p) => `De ${N(p.A[0])} a ${N(v.x)} hay ${p.w} cuadras; ${p.area} ÷ ${p.w} = ${p.area / p.w} de alto, hacia abajo: la esquina queda en ${par(v.x, v.y)}.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
  });

  // 3 · Repara la copia: un triángulo se trasladó, pero la esquina C' quedó mal puesta. Se arrastra a su sitio.
  const RP = geo(170, 132, 20, 6);
  const rpC = p => [p.T[2][0] + p.v[0], p.T[2][1] + p.v[1]];
  XG.tacto('repara-traslado', {
    guia: arrastra('Arrastra la esquina mal puesta de la copia hasta su lugar.'),
    pie: 'Arrastra la esquina mal puesta de la copia.', alto: () => 266,
    ini: p => ({ x: p.mal[0], y: p.mal[1] }),
    asas: () => [xyAsa(RP, 'x', 'y')],
    ok: (v, p) => v.x === rpC(p)[0] && v.y === rpC(p)[1],
    sol: p => ({ x: rpC(p)[0], y: rpC(p)[1] }), texto: p => par(...rpC(p)),
    dib(v, K, p, f) {
      const g = RP, P = q => [g.X(q[0]), g.Y(q[1])], A2 = [p.T[0][0] + p.v[0], p.T[0][1] + p.v[1]], B2 = [p.T[1][0] + p.v[0], p.T[1][1] + p.v[1]];
      let s = ciudad(K, g) + K.p(p.T.map(P), 'fg d') + K.p([A2, B2, [v.x, v.y]].map(P), 'fa');
      ['A', 'B', 'C'].forEach((et, i) => { const [x, y] = P(p.T[i]); s += K.t(x + (i === 1 ? 8 : -8), y - 8, et, 's tg', i === 1 ? 'start' : 'end'); });
      [[A2, 'A′'], [B2, 'B′'], [[v.x, v.y], 'C′']].forEach(([q, et], i) => { const [x, y] = P(q); s += K.t(x + (i === 1 ? 8 : -8), y + 16, et, 's ta', i === 1 ? 'start' : 'end'); });
      if (f > 0) [[p.T[0], A2], [p.T[1], B2], [p.T[2], [v.x, v.y]]].forEach(([a, b], i) => { const [x1, y1] = P(a), [x2, y2] = P(b); s += K.f(f, K.ar(x1, y1, x1 + (x2 - x1) * ease(f), y1 + (y2 - y1) * ease(f), i < 2 ? 'lg' : 'la')); });
      return s;
    },
    aviso: (v, p) => `Así C caminó ${N(v.x - p.T[2][0])} de lado y ${N(v.y - p.T[2][1])} de alto, y A y B caminaron otra cosa. En una traslación todo se mueve igual.`,
    bien: (v, p) => `Todo se movió ${N(p.v[0])} de lado y ${N(p.v[1])} de alto: C′ = ${par(...rpC(p))}.`,
    lee: v => `$C' = (${T(v.x)}, ${T(v.y)})$`,
  });

  // 4 · El doble espejo: una cometa se refleja en el lago (eje x) y ese reflejo en la pared de vidrio (eje y). Se ve la última
  // imagen y se reconstruye dónde estaba la cometa.
  const DE = geo(170, 132, 20, 6);
  const refleja = (q, eje) => (eje === 'x' ? [q[0], -q[1]] : [-q[0], q[1]]);
  const final = (q, p) => p.orden.reduce(refleja, q);
  const deSol = p => [...p.orden].reverse().reduce(refleja, p.Q);
  const cometa = (K, x, y, cls) => K.p([[x, y - 11], [x + 7, y], [x, y + 11], [x - 7, y]], cls) + K.l(x, y + 11, x - 4, y + 20, 'lm');
  XG.tacto('doble-espejo', {
    guia: arrastra('Arrastra la cometa: al comprobar se refleja en el lago y en el vidrio.'),
    pie: 'Arrastra la cometa hasta donde estaba.', alto: () => 266,
    ini: p => ({ x: p.Q[0], y: p.Q[1] }),
    asas: () => [xyAsa(DE, 'x', 'y')],
    ok: (v, p) => { const q = final([v.x, v.y], p); return q[0] === p.Q[0] && q[1] === p.Q[1]; },
    sol: p => ({ x: deSol(p)[0], y: deSol(p)[1] }), texto: p => par(...deSol(p)),
    dib(v, K, p, f) {
      const g = DE, P = q => [g.X(q[0]), g.Y(q[1])];
      let s = ciudad(K, g) + K.r(g.X(-g.n) - 4, g.Y(0) - 3, 2 * g.n * g.u + 8, 6, 'fa', 3) + K.r(g.X(0) - 3, g.Y(g.n) - 4, 6, 2 * g.n * g.u + 8, 'fv', 3);
      s += K.t(g.X(-g.n) + 2, g.Y(0) - 8, 'lago', 's ta', 'start') + K.t(g.X(0) + 8, g.Y(-g.n) + 2, 'vidrio', 's ta', 'start');
      const [qx, qy] = P(p.Q);
      s += cometa(K, qx, qy, 'fn d') + K.t(qx + (qx > 230 ? -10 : 10), qy - 12, 'la última imagen', 's tm', qx > 230 ? 'end' : 'start');
      if (f > 0) {
        const a = [v.x, v.y], b = refleja(a, p.orden[0]), c = refleja(b, p.orden[1]), f1 = lim(f * 2, 0, 1), f2 = lim(f * 2 - 1, 0, 1);
        const [ax, ay] = P(a), [bx, by] = P(b), [cx, cy] = P(c), ok = c[0] === p.Q[0] && c[1] === p.Q[1];
        s += K.l(ax, ay, ax + (bx - ax) * f1, ay + (by - ay) * f1, 'lm d') + K.f(f1, cometa(K, bx, by, 'fg'));
        if (f2 > 0) s += K.l(bx, by, bx + (cx - bx) * f2, by + (cy - by) * f2, 'lm d') + K.f(f2, cometa(K, cx, cy, ok ? 'fo' : 'ff'));
      }
      return s + cometa(K, g.X(v.x), g.Y(v.y), 'fA');
    },
    aviso: (v, p) => `Desde ${par(v.x, v.y)} la cometa terminaría en ${par(...final([v.x, v.y], p))}: cada espejo cambia el signo de una coordenada.`,
    bien: (v, p) => `${par(v.x, v.y)} pasa a ${par(...refleja([v.x, v.y], p.orden[0]))} en el ${p.orden[0] === 'x' ? 'lago' : 'vidrio'} y a ${par(...final([v.x, v.y], p))} en el ${p.orden[1] === 'x' ? 'lago' : 'vidrio'}: los dos signos cambian.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
  });

  // 5 · El punto de encuentro: dos amigos caminan hacia la bandera, a la misma velocidad. Si uno llega primero, espera; si
  // llegan a la vez pero dan un rodeo, tampoco. Se logra cuando se encuentran a mitad del camino recto.
  const PE = geo(160, 140, 19, 6);
  const largo = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mitad = p => [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2];
  const persona = (K, x, y, cls) => K.c(x, y - 9, 4.5, cls) + K.l(x, y - 4, x, y + 6, 'la') + K.l(x - 5, y + 13, x, y + 6, 'la') + K.l(x + 5, y + 13, x, y + 6, 'la');
  const peLogra = (v, p) => v.x === mitad(p)[0] && v.y === mitad(p)[1];
  XG.ensayo('punto-de-encuentro', {
    guia: arrastra('Arrastra la bandera y toca ▶: los dos caminan hacia ella a la misma velocidad.'),
    pie: 'Pon la bandera y haz que caminen.', alto: () => 286, ms: 2600, intentos: 3,
    lanza: () => [314, 262],
    ini: p => ({ x: p.F[0], y: p.F[1] }),
    asas: () => [xyAsa(PE, 'x', 'y')],
    logra: peLogra,
    resultado: (v, p) => {
      const F = [v.x, v.y], da = largo(p.A, F), db = largo(p.B, F);
      if (Math.abs(da - db) > 1e-9) return `${da < db ? p.na : p.nb} llegó primero y esperó: la bandera le quedó más cerca.`;
      if (!peLogra(v, p)) return 'Llegaron a la vez, pero cada uno dio un rodeo: la bandera no está en el camino recto.';
      return `Se encontraron justo en la bandera, en ${par(v.x, v.y)}.`;
    },
    sol: p => ({ x: mitad(p)[0], y: mitad(p)[1] }), texto: p => par(...mitad(p)),
    aviso: (v, p) => `A mitad de camino: promedia las x de ${p.na} y ${p.nb} y, aparte, sus y.`,
    bien: (v, p) => `x: (${N(p.A[0])} + ${N(p.B[0])}) ÷ 2 = ${N(v.x)}; y: (${N(p.A[1])} + ${N(p.B[1])}) ÷ 2 = ${N(v.y)}.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const g = PE, F = [v.x, v.y], P = q => [g.X(q[0]), g.Y(q[1])], da = largo(p.A, F), db = largo(p.B, F), lado = Math.max(da, db) || 1;
      let s = ciudad(K, g);
      mem.rastros.forEach(r => { const [x, y] = P([r.v.x, r.v.y]); s += K.l(x, y, x, y - 18, 'lm rastro') + K.p([[x, y - 18], [x + 10, y - 14], [x, y - 10]], 'fM rastro'); });
      const [fx, fy] = P(F);
      s += K.l(fx, fy, fx, fy - 20, 'la gr') + K.p([[fx, fy - 20], [fx + 13, fy - 15], [fx, fy - 10]], 'fG');
      const anda = (O, d) => { const k = t > 0 ? Math.min(1, t * lado / (d || 1)) : 0; return [O[0] + (F[0] - O[0]) * k, O[1] + (F[1] - O[1]) * k]; };
      const a = anda(p.A, da), b = anda(p.B, db);
      if (t > 0) s += K.l(...P(p.A), ...P(a), 'la d') + K.l(...P(p.B), ...P(b), 'lg d');
      s += K.t(g.X(p.A[0]) - 8, g.Y(p.A[1]) + 18, p.na, 's ta', 'end') + K.t(g.X(p.B[0]) + 8, g.Y(p.B[1]) - 12, p.nb, 's tg', 'start');
      return s + persona(K, ...P(a), 'fA') + persona(K, ...P(b), 'fG');
    },
  });

  // 6 · La pista del tesoro: tres condiciones sobre el punto (signo, distancias a los ejes y distancia por las calles).
  const PT = geo(170, 136, 20, 6);
  XG.tacto('pista-del-tesoro', {
    guia: arrastra('Arrastra el cofre hasta un lugar que cumpla las tres pistas.'),
    pie: 'Arrastra el cofre.', alto: () => 274,
    ini: () => ({ x: 3, y: 3 }),
    asas: () => [xyAsa(PT, 'x', 'y')],
    ok: v => v.x < 0 && Math.abs(v.y) === 2 * Math.abs(v.x) && Math.abs(v.x) + Math.abs(v.y) === 6,
    sol: () => ({ x: -2, y: 4 }), texto: () => '(−2, 4) o (−2, −4)',
    dib(v, K, p, f) {
      const g = PT, x = g.X(v.x), y = g.Y(v.y);
      let s = ciudad(K, g) + K.c(g.X(0), g.Y(0), 6, 'fk');
      if (f > 0) s += K.f(f, K.pl([[g.X(0), g.Y(0)], [x, g.Y(0)], [x, y]], 'lg gr') + K.t((g.X(0) + x) / 2, g.Y(0) + (v.y > 0 ? 16 : -8), N(Math.abs(v.x)), 'b tg') + K.t(x + (v.x < 0 ? -8 : 8), (g.Y(0) + y) / 2 + 5, N(Math.abs(v.y)), 'b tg', v.x < 0 ? 'end' : 'start'));
      return s + K.r(x - 9, y - 7, 18, 13, 'fG', 3) + K.l(x - 9, y - 1, x + 9, y - 1, 'lm');
    },
    aviso: v => (v.x >= 0 ? 'La primera pista pide x negativa: el cofre va a la izquierda del eje y.'
      : Math.abs(v.y) !== 2 * Math.abs(v.x) ? `Está a ${N(Math.abs(v.x))} del eje y y a ${N(Math.abs(v.y))} del eje x: no es el doble.`
        : `Por las calles está a ${N(Math.abs(v.x) + Math.abs(v.y))} cuadras de la plaza, no a 6.`),
    bien: v => `x = ${N(v.x)} es negativa, ${N(Math.abs(v.y))} es el doble de ${N(Math.abs(v.x))} y ${N(Math.abs(v.x))} + ${N(Math.abs(v.y))} = 6 cuadras.`,
    lee: v => `$|${T(v.x)}| + |${T(v.y)}| = ${T(Math.abs(v.x) + Math.abs(v.y))}$`,
  });

  // 7 · En movimiento: el taxi. Se gira el taxímetro hasta las cuadras del viaje y, al soltar, el taxi recorre la ciudad: de
  // lado y después de alto. Se queda corto o se pasa si la cuenta no cruzó bien el cero.
  const TX = geo(170, 118, 20, 5), TXO = { x0: 44, w: 256, y: 254, max: 16 };
  const txMeta = t => Math.abs(t.B[0] - t.A[0]) + Math.abs(t.B[1] - t.A[1]);
  const txRuta = (t, d) => {
    const dx = t.B[0] - t.A[0], dy = t.B[1] - t.A[1], sx = Math.sign(dx), sy = Math.sign(dy) || 1;
    const a = Math.min(d, Math.abs(dx)), b = d - a, pts = [t.A, [t.A[0] + sx * a, t.A[1]]];
    if (b > 0) pts.push(dy || !dx ? [t.A[0] + sx * a, t.A[1] + sy * b] : [t.A[0] + sx * (a + b), t.A[1]]);
    return pts.map(([x, y]) => [lim(x, -5.6, 5.6), lim(y, -5.6, 5.6)]);
  };
  XG.suelta('taxi-odometro', {
    guia: [['fling', 'Gira el taxímetro hasta las cuadras del viaje y suelta: el taxi arranca.', {}]],
    alto: 290, ms: 2000, pie: 'Marca las cuadras en el taxímetro y suelta.',
    asa: () => ({ min: 0, max: TXO.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TXO.x0 + x / TXO.max * TXO.w, TXO.y], de: px => (px - TXO.x0) / TXO.w * TXO.max }),
    meta: txMeta,
    dib(t, x, K, p, f) {
      const g = TX, P = q => [g.X(q[0]), g.Y(q[1])], d = x * (f > 0 ? ease(f) : 0), R = txRuta(t, d), fin = R[R.length - 1];
      let s = ciudad(K, g) + K.c(...P(t.A), 6, 'fk') + casa(K, ...P(t.B), f >= 1 && x === txMeta(t) ? 'fo' : 'fg');
      if (f > 0) s += K.pl(R.map(P), 'la gr');
      const [cx, cy] = P(fin);
      s += K.r(cx - 9, cy - 6, 18, 12, 'fG', 3) + K.c(cx - 5, cy + 6, 2.5, 'fk') + K.c(cx + 5, cy + 6, 2.5, 'fk');
      // El taxímetro.
      s += K.r(16, TXO.y - 24, 308, 50, 'fc', 10) + K.l(TXO.x0, TXO.y, TXO.x0 + TXO.w, TXO.y, 'lm');
      for (let i = 0; i <= TXO.max; i++) s += K.l(TXO.x0 + i / TXO.max * TXO.w, TXO.y - (i % 4 ? 3 : 6), TXO.x0 + i / TXO.max * TXO.w, TXO.y + (i % 4 ? 3 : 6), 'lm') + (i % 4 ? '' : K.t(TXO.x0 + i / TXO.max * TXO.w, TXO.y + 19, i, 's tm'));
      return s + K.t(318, TXO.y - 10, 'cuadras', 's tm', 'end');
    },
    falla: (t, x) => `Con ${x} cuadras el taxi ${x < txMeta(t) ? 'se queda corto' : 'se pasa'}: cuenta el tramo de lado y el de alto, pasando por el cero.`,
    cuenta: t => `$|${t.B[0]} - (${t.A[0]})| + |${t.B[1]} - (${t.A[1]})| = ${Math.abs(t.B[0] - t.A[0])} + ${Math.abs(t.B[1] - t.A[1])} = ${txMeta(t)}$`,
  });

  return { N, T, SUP, mil, escribe, geo, ciudad, casa, rejilla, celula, lente };
})();
;
//#archivo js/games/ma-medida.js
// Preicfes · Matemáticas · mundo icf-ma-medida: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el jardín de Perímetro y área (huertas, canteros, corrales), la pista y la plaza de Figuras compuestas y
// círculos (carriles, fuentes, ventanas en arco) y los tanques de Volumen y capacidad (grifos, peceras, cajas). Nada dice el
// resultado mientras se responde: la escena muestra lo que se arma y al comprobar (o al lanzar) se ve lo que pasa de verdad.
const MAMED = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const piT = k => (k === 1 ? '\\pi' : `${N(k)}\\pi`);           // en TeX
  const piS = k => (k === 1 ? 'π' : `${N(k)}π`);                 // en pantalla
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const n2 = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  const at = (x, y, r, g) => [x + r * Math.cos(g * GR), y - r * Math.sin(g * GR)];
  // XG.tacto y XG.ensayo no pasan `vive` al juego registrado: aquí se marca, para que la escena que se mueve sola cuente como dinámica.
  const tacto = (name, d) => { XG.tacto(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ensayo = (name, d) => { XG.ensayo(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ola = (K, x0, x1, y, amp, ph, cls = 'lr', paso = 12) => { const pts = []; for (let x = x0; x <= x1 + 0.1; x += paso) pts.push([x, y + amp * Math.sin(x / 22 + ph)]); return K.pl(pts, cls); };
  const elip = (cx, cy, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  const elipL = (cx, cy, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  // Cilindro de pie: base en yb, alto H (px), radio horizontal rx; `lleno` px de agua desde abajo.
  const cil = (K, cx, yb, rx, H, cls = 'fc', lleno = 0, ry = 8) => {
    let s = elip(cx, yb, rx, ry, cls) + K.r(cx - rx, yb - H, 2 * rx, H, cls, 0);
    if (lleno > 0.5) s += elip(cx, yb, rx, ry, 'ag2') + K.r(cx - rx, yb - lleno, 2 * rx, lleno, 'ag2', 0) + elip(cx, yb - lleno, rx, ry, 'ag');
    return s + K.l(cx - rx, yb - H, cx - rx, yb) + K.l(cx + rx, yb - H, cx + rx, yb) + elipL(cx, yb - H, rx, ry, '');
  };
  const DRAG = { tile: '●', slot: 'ahí' };

  // ============================================================================ Lección 1 · Perímetro y área (el jardín)
  // 1 · La huerta doble: se arma un rectángulo que cumpla a la vez la cerca (borde) y la tierra (superficie).
  const HD = { x0: 56, y0: 200, u: 16 };
  const solHD = p => { for (let w = p.wm; w >= 1; w--) for (let h = 1; h <= p.hm; h++) if (2 * (w + h) === p.P && w * h === p.A) return { w, h }; return { w: 1, h: 1 }; };
  tacto('huerta-doble', {
    guia: [['drag', 'Arrastra la esquina de la huerta: cambian su frente y su fondo.', DRAG]],
    pie: 'Arrastra la esquina de la huerta.', alto: () => 236,
    ini: () => ({ w: 1, h: 1 }),
    asas: p => [{ k: ['w', 'h'], min: [1, 1], max: [p.wm, p.hm], paso: [1, 1], cara: XG.asa.xy, en: v => [HD.x0 + v.w * HD.u, HD.y0 - v.h * HD.u], de: (x, y) => [(x - HD.x0) / HD.u, (HD.y0 - y) / HD.u] }],
    ok: (v, p) => 2 * (v.w + v.h) === p.P && v.w * v.h === p.A,
    sol: solHD,
    texto: p => { const s = solHD(p); return `${s.w} m por ${s.h} m`; },
    vivo: v => `$${N(v.w)}$ m de frente y $${N(v.h)}$ m de fondo`,
    dib(v, K, p, f) {
      const { x0, y0, u } = HD, W = v.w * u, H = v.h * u;
      let s = K.l(x0, y0, x0 + p.wm * u + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - p.hm * u - 8, 'lm');
      for (let i = 0; i <= p.wm; i++) s += K.l(x0 + i * u, y0, x0 + i * u, y0 + 4, 'lm') + (i % 2 === 0 ? K.t(x0 + i * u, y0 + 17, i, 's tm') : '');
      for (let j = 1; j <= p.hm; j += 2) s += K.l(x0 - 4, y0 - j * u, x0, y0 - j * u, 'lm') + K.t(x0 - 8, y0 - j * u + 4, j, 's tm', 'end');
      s += K.t(x0 + p.wm * u + 10, y0 + 4, 'm', 's tm', 'start');
      // El letrero con lo que pide la huerta (los datos del enunciado, no la respuesta).
      s += K.r(214, 14, 112, 44, 'fc', 6) + K.t(270, 31, `cerca: ${p.P} m`, 's tg') + K.t(270, 49, `tierra: ${p.A} m²`, 's ta');
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      for (let y = y0 - u / 2; y > y0 - H + 1; y -= u / 2) s += K.l(x0 + 4, y, x0 + W - 4, y, 'lr');   // surcos
      let g = '';
      for (let i = 1; i < v.w; i++) g += K.l(x0 + i * u, y0 - H, x0 + i * u, y0, 'ls');
      for (let j = 1; j < v.h; j++) g += K.l(x0, y0 - j * u, x0 + W, y0 - j * u, 'ls');
      const ty = Math.max(4, y0 - H - 44);
      s += K.f(f, g + K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr')
        + K.r(x0 + W / 2 - 46, ty, 92, 36, 'fc', 5) + K.t(x0 + W / 2, ty + 14, `cerca ${N(2 * (v.w + v.h))} m`, 's tg') + K.t(x0 + W / 2, ty + 30, `tierra ${N(v.w * v.h)} m²`, 's ta'));
      return s;
    },
    aviso: v => `Tu huerta lleva ${N(2 * (v.w + v.h))} m de cerca y ${N(v.w * v.h)} m² de tierra. La cerca suma los cuatro lados; la tierra es frente por fondo.`,
    bien: (v, p) => `${v.w} por ${v.h}: cerca 2 · (${v.w} + ${v.h}) = ${p.P} m y tierra ${v.w} · ${v.h} = ${p.A} m². Cumple las dos cosas a la vez.`,
    lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
  });

  // 2 · La cometa del listón: un listón se corta en dos y cada pedazo es una diagonal. El papel es la mitad de la caja.
  const CM = { x0: 44, y: 216, u: 18, cx: 170, cy: 100, s: 6 };
  const solCM = p => { for (let c = 2; c <= p.L - 2; c++) if (c * (p.L - c) === 2 * p.A) return { c }; return { c: 2 }; };
  tacto('cometa-liston', {
    guia: [['drag', 'Arrastra el corte del listón: cada pedazo es una varilla de la cometa.', DRAG]],
    pie: 'Arrastra el corte del listón.', alto: () => 240, vive: true,
    ini: () => ({ c: 3 }),
    asas: p => [{ k: 'c', min: 2, max: p.L - 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CM.x0 + v.c * CM.u, CM.y], de: x => (x - CM.x0) / CM.u }],
    ok: (v, p) => v.c * (p.L - v.c) === 2 * p.A,
    sol: solCM,
    texto: p => { const c = solCM(p).c; return `varillas de ${c} y ${p.L - c}`; },
    vivo: (v, p) => `varillas de $${N(v.c)}$ y $${N(p.L - v.c)}$`,
    dib(v, K, p, f, mem) {
      const { x0, y, u, cx, cy, s: e } = CM, c = v.c, d = p.L - c, hx = c * e, hy = d * e, r = mem.reloj || 0, bob = Math.sin(r * 1.6) * 2;
      let s = `<g transform="translate(0 ${n2(bob)})">`;
      s += K.f(f, K.r(cx - hx, cy - hy, 2 * hx, 2 * hy, 'fn d', 0) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => K.p([[cx + a * hx, cy + b * hy], [cx, cy + b * hy], [cx + a * hx, cy]], 'fg')).join(''));
      s += K.p([[cx - hx, cy], [cx, cy - hy], [cx + hx, cy], [cx, cy + hy]], 'fa');
      s += K.l(cx - hx, cy, cx + hx, cy, 'lg gr') + K.l(cx, cy - hy, cx, cy + hy, 'la gr');
      // La cola, que se mece con el viento.
      const cola = [[cx, cy + hy]];
      for (let i = 1; i <= 5; i++) cola.push([cx - 14 * i, Math.min(196, cy + hy + 4 * i + Math.sin(r * 2.2 + i) * 5)]);
      s += K.pl(cola, 'lm') + cola.slice(1).map(([a, b]) => K.p([[a - 4, b - 3], [a + 4, b + 3], [a + 4, b - 3], [a - 4, b + 3]], 'fF sn')).join('');
      s += K.f(f, K.t(cx + hx + 8, cy - hy + 14, `caja ${N(c * d)}`, 's tm', 'start') + K.t(cx + hx + 8, cy - hy + 30, `papel ${N(c * d / 2)}`, 's ta', 'start'));
      s += '</g>';
      // El listón partido: el pedazo dorado es la varilla acostada; el otro, la parada.
      s += K.r(x0, y - 5, c * u, 10, 'fg', 3) + K.r(x0 + c * u, y - 5, d * u, 10, 'fa', 3);
      s += K.t(x0 + c * u / 2, y - 12, N(c), 's tg') + K.t(x0 + c * u + d * u / 2, y - 12, N(d), 's ta');
      return s + K.t(x0, y + 20, `listón de ${p.L} dm`, 's tm', 'start');
    },
    aviso: (v, p) => { const d = p.L - v.c; return `Con varillas de ${N(v.c)} y ${N(d)}, la caja vale ${N(v.c * d)} y la cometa, la mitad: ${N(v.c * d / 2)} de papel.`; },
    bien: (v, p) => { const d = p.L - v.c; return `Varillas de ${v.c} y ${d}: la caja vale ${v.c} · ${d} = ${v.c * d} y la cometa, la mitad: ${p.A}.`; },
    lee: (v, p) => `$\\tfrac{${v.c} \\cdot ${p.L - v.c}}{2} = ${N(v.c * (p.L - v.c) / 2)}$`,
  });

  // 3 · El cantero y el camino: dos esquinas en la cerca y la tercera, una estaca sobre el camino de piedras.
  const EC = { x0: 30, y0: 196, u: 20 };
  const enCamino = (v, p) => v.y === v.x - p.k;
  tacto('estaca-camino', {
    guia: [['drag', 'Arrastra la estaca: el cantero cambia con ella.', DRAG]],
    pie: 'Arrastra la estaca del cantero.', alto: () => 226, vive: true,
    ini: () => ({ x: 2, y: 1 }),
    asas: () => [{ k: ['x', 'y'], min: [0, 1], max: [14, 8], paso: [1, 1], cara: XG.asa.xy, en: v => [EC.x0 + v.x * EC.u, EC.y0 - v.y * EC.u], de: (x, y) => [(x - EC.x0) / EC.u, (EC.y0 - y) / EC.u] }],
    ok: (v, p) => enCamino(v, p) && p.b * v.y === 2 * p.A,
    sol: p => { const y = 2 * p.A / p.b; return { x: y + p.k, y }; },
    texto: p => `la estaca a ${2 * p.A / p.b} m de la cerca, sobre el camino`,
    vivo: (v, p) => (enCamino(v, p) ? 'La estaca está sobre el camino.' : 'La estaca no está sobre el camino.'),
    dib(v, K, p, f, mem) {
      const { x0, y0, u } = EC, X = g => x0 + g * u, Y = g => y0 - g * u, r = mem.reloj || 0;
      let s = '';
      for (let i = 0; i <= 14; i++) s += K.l(X(i), Y(0), X(i), Y(8.6), 'ls');
      for (let j = 1; j <= 8; j++) s += K.l(X(0), Y(j), X(14), Y(j), 'ls');
      for (let g = p.k + 1; g <= 14; g++) if (g - p.k <= 8) s += elip(X(g), Y(g - p.k), 9, 6, 'fz');   // el camino de piedras
      s += K.p([[X(1), Y(0)], [X(1 + p.b), Y(0)], [X(v.x), Y(v.y)]], 'su');
      s += K.l(X(0) - 6, y0, X(14) + 6, y0, 'gr');
      for (let i = 0; i <= 14; i += 2) s += K.r(X(i) - 2, y0 - 6, 4, 12, 'fz', 1);   // la cerca
      s += K.c(X(1), y0, 5, 'fG') + K.c(X(1 + p.b), y0, 5, 'fG') + K.t(X(1 + p.b / 2), y0 + 18, `${p.b} m`, 's tg');
      s += K.l(X(v.x), Y(v.y), X(v.x), Y(v.y) - 14, 'gr');   // la estaca
      // Una mariposa que va y viene sobre el jardín.
      const mx = 268 + 26 * Math.sin(r * 0.9), my = 30 + 8 * Math.sin(r * 2.3), a = 4 + 2 * Math.sin(r * 9);
      s += K.p([[mx, my], [mx - 7, my - a], [mx - 7, my + a]], 'fF sn') + K.p([[mx, my], [mx + 7, my - a], [mx + 7, my + a]], 'fF sn');
      s += K.f(f, K.l(X(v.x), Y(v.y), X(v.x), y0, 'lf d') + K.t(X(v.x) + 6, (Y(v.y) + y0) / 2 + 4, `${N(v.y)} m`, 's tf', 'start')
        + K.t((X(1) + X(1 + p.b) + X(v.x)) / 3, (2 * y0 + Y(v.y)) / 3 + 4, `${N(p.b * v.y / 2)} m²`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Tu cantero tiene base ${p.b} y altura ${N(v.y)} (la distancia de la estaca a la cerca): ${N(p.b * v.y / 2)} m².${enCamino(v, p) ? '' : ' Y la estaca no quedó en el camino.'}`,
    bien: (v, p) => `La altura es la distancia de la estaca a la cerca: ${p.b} · ${v.y} ÷ 2 = ${p.A}. Correr la estaca de lado no cambia el área.`,
    lee: (v, p) => `$\\tfrac{${p.b} \\cdot ${v.y}}{2} = ${N(p.b * v.y / 2)}$`,
  });

  // 4 · Las baldosas del patio: se ve una sola baldosa; al comprobar se cubre el patio entero.
  const BP = { x0: 50, y0: 40, k: 0.8 };
  tacto('baldosa-patio', {
    guia: [['drag', 'Arrastra la esquina de la baldosa: cambia su tamaño.', DRAG]],
    pie: 'Arrastra la esquina de la baldosa.', alto: () => 222,
    ini: () => ({ L: 50 }),
    asas: () => [{ k: 'L', min: 10, max: 60, paso: 5, cara: XG.asa.xy, en: v => [BP.x0 + v.L * BP.k, BP.y0 + v.L * BP.k], de: (x, y) => ((x - BP.x0) + (y - BP.y0)) / (2 * BP.k) }],
    ok: (v, p) => Math.abs((p.W / v.L) * (p.H / v.L) - p.n) < 1e-9,
    sol: p => ({ L: Math.sqrt(p.W * p.H / p.n) }),
    texto: p => `baldosas de ${Math.sqrt(p.W * p.H / p.n)} cm`,
    vivo: v => `baldosa de $${v.L}$ cm de lado`,
    dib(v, K, p, f) {
      const { x0, y0, k } = BP, W = p.W * k, H = p.H * k, l = v.L * k;
      let s = K.r(x0, y0, W, H, 'fc', 2);
      for (let m = 1; m <= p.W / 100; m++) s += K.l(x0 + m * 80, y0 - 10, x0 + m * 80, y0 - 4, 'lm') + K.t(x0 + m * 80, y0 - 14, `${m} m`, 's tm');
      for (let m = 1; m <= p.H / 100; m++) s += K.l(x0 - 10, y0 + m * 80, x0 - 4, y0 + m * 80, 'lm') + K.t(x0 - 12, y0 + m * 80 + 4, `${m} m`, 's tm', 'end');
      for (let c = 10; c < p.W; c += 10) s += K.l(x0 + c * k, y0 - 4, x0 + c * k, y0 - 1, 'lm');
      let g = '';
      for (let x = l; x < W - 0.5; x += l) g += K.l(x0 + x, y0, x0 + x, y0 + H, 'lr');
      for (let y = l; y < H - 0.5; y += l) g += K.l(x0, y0 + y, x0 + W, y0 + y, 'lr');
      s += K.f(f, g) + K.r(x0, y0, l, l, 'fa', 1);
      s += K.f(f, K.r(x0 + W / 2 - 52, y0 + H / 2 - 13, 104, 26, 'fc', 6) + K.t(x0 + W / 2, y0 + H / 2 + 5, `${N(p.W * p.H / v.L / v.L)} baldosas`, 's ta'));
      return s + K.t(x0 + W / 2, y0 + H + 20, `patio de ${p.W / 100} m por ${p.H / 100} m`, 's tm');
    },
    aviso: (v, p) => `Con baldosas de ${v.L} cm caben ${N(p.W / v.L)} por fila y ${N(p.H / v.L)} filas: ${N(p.W * p.H / v.L / v.L)} baldosas.`,
    bien: (v, p) => { const m2 = p.W * p.H / 10000, por = p.n / m2; return `${p.n} baldosas en ${N(m2)} m² son ${N(por)} por metro cuadrado: ${N(Math.sqrt(por))} por cada metro de lado, de 100 ÷ ${N(Math.sqrt(por))} = ${v.L} cm.`; },
    lee: (v, p) => `$\\tfrac{${p.W}}{${v.L}} \\cdot \\tfrac{${p.H}}{${v.L}} = ${N(p.W * p.H / v.L / v.L)}$`,
  });

  // 5 · El corral contra el río (ensayo): la cerca no cambia; se lanza y el pasto dice cuánto encierra.
  const CR = { cx: 170, top: 58, u: 11 };
  const frente = (v, p) => p.cerca - 2 * v.h;
  ensayo('corral-rio', {
    guia: [['drag', 'Arrastra la esquina del corral y toca ▶: se llena de pasto.', DRAG]],
    pie: 'Arrastra la esquina del corral y lánzalo.', alto: () => 236, ms: 1900, vive: true, intentos: 4,
    lanza: () => [312, 214],
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.cerca / 2 - 1, paso: 1, cara: XG.asa.v, en: v => [CR.cx + frente(v, p) * CR.u / 2, CR.top + v.h * CR.u], de: (x, y) => (y - CR.top) / CR.u }],
    logra: (v, p) => v.h === p.cerca / 4,
    resultado: (v, p) => `Ese corral encierra ${N(frente(v, p) * v.h)} m² de pasto.`,
    sol: p => ({ h: p.cerca / 4 }),
    texto: p => `fondo ${p.cerca / 4} m y frente ${p.cerca / 2} m`,
    aviso: (v, p) => `Si el fondo es h, el frente es ${p.cerca} − 2h: no siempre gana el cuadrado. Prueba fondos vecinos y compara.`,
    bien: (v, p) => `Fondo ${v.h} y frente ${frente(v, p)}: ${frente(v, p) * v.h} m², el máximo. No es un cuadrado: el río ahorra un lado de cerca.`,
    lee: (v, p) => `$${N(frente(v, p))} \\cdot ${N(v.h)} = ${N(frente(v, p) * v.h)}$`,
    dib(v, K, p, t, mem) {
      const { cx, top, u } = CR, r = mem.reloj || 0, caja = (w, h) => [cx - w * u / 2, cx + w * u / 2, top + h * u];
      let s = K.r(0, 14, 340, top - 14, 'ag', 0) + ola(K, 0, 340, 28, 3, r * 2) + ola(K, 0, 340, 42, 2.5, r * 2 + 2) + K.l(0, top, 340, top, 'lm');
      s += K.t(18, 34, 'río', 's tm', 'start');
      mem.rastros.forEach(q => {
        const [a, b, y] = caja(frente(q.v, p), q.v.h);
        s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lm d rastro') + K.t(b + 4, y - 4, `${N(frente(q.v, p) * q.v.h)} m²`, 's tm rastro', 'start');
      });
      const w = frente(v, p), [a, b, y] = caja(w, v.h);
      if (t > 0) {
        const hh = (y - top) * t;
        s += K.r(a, top, b - a, hh, 'su', 0);
        if (t > 0.6) for (let k = 0; k < Math.min(6, Math.floor(w * v.h / 10)); k++) { const ox = a + 8 + (b - a - 16) * ((k * 37) % 100) / 100, oy = top + 8 + Math.max(0, hh - 16) * ((k * 61) % 100) / 100; s += elip(ox, oy, 6, 4, 'fc'); }
      }
      s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lg gr');
      for (let k = 0; k <= v.h; k += 2) s += K.r(a - 2, top + k * u - 3, 4, 6, 'fz', 1) + K.r(b - 2, top + k * u - 3, 4, 6, 'fz', 1);
      s += K.t(a - 6, (top + y) / 2 + 4, N(v.h), 's tg', 'end') + K.t(cx, y + 16, N(w), 's tg');
      if (t >= 1) s += K.r(cx - 38, (top + y) / 2 - 12, 76, 24, 'fc', 6) + K.t(cx, (top + y) / 2 + 5, `${N(w * v.h)} m²`, 'ta');
      s += K.c(30, 214, 12, 'fn') + K.c(30, 214, 7, 'fn') + K.t(48, 218, `${p.cerca} m de cerca`, 's tm', 'start');
      return s;
    },
  });

  // 6 · La huerta a escala (ensayo): la misma forma con más abono. Se lanza y el abono y la cerca se cuentan.
  const HE = { x0: 150, y0: 214, u: 13 };
  const mismaForma = (v, p) => v.w * p.b === v.h * p.a || v.w * p.a === v.h * p.b;
  ensayo('huerta-escala', {
    guia: [['drag', 'Arrastra la esquina de la huerta nueva y toca ▶ para abonarla.', DRAG]],
    pie: 'Arma la huerta nueva y lánzala.', alto: () => 240, ms: 1900,
    lanza: () => [312, 30],
    ini: () => ({ w: 1, h: 1 }),
    asas: () => [{ k: ['w', 'h'], min: [1, 1], max: [12, 10], paso: [1, 1], cara: XG.asa.xy, en: v => [HE.x0 + v.w * HE.u, HE.y0 - v.h * HE.u], de: (x, y) => [(x - HE.x0) / HE.u, (HE.y0 - y) / HE.u] }],
    logra: (v, p) => v.w * v.h === p.a * p.b * p.k && mismaForma(v, p),
    resultado: (v, p) => `Tu huerta pidió ${N(v.w * v.h)} sacos de abono y ${N(2 * (v.w + v.h))} m de cerca${mismaForma(v, p) ? '' : ', y no tiene la forma de la de antes'}.`,
    sol: p => { const q = Math.sqrt(p.k); return { w: p.a * q, h: p.b * q }; },
    texto: p => { const q = Math.sqrt(p.k); return `${p.a * q} m por ${p.b * q} m`; },
    aviso: () => 'Misma forma quiere decir que los dos lados crecen por igual. Si cada lado se multiplica por un número, el abono se multiplica por ese número dos veces.',
    bien: (v, p) => `Lados por ${N(Math.sqrt(p.k))}: ${v.w} por ${v.h}. El abono se multiplica por ${p.k} (${v.w * v.h} sacos) y la cerca solo por ${N(Math.sqrt(p.k))} (${2 * (v.w + v.h)} m).`,
    lee: v => `$${N(v.w)} \\cdot ${N(v.h)} = ${N(v.w * v.h)}$ sacos`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = HE;
      let s = K.l(18, y0, 330, y0, 'lm');
      // La huerta de antes, con lo que pidió.
      s += K.r(26, y0 - p.b * u, p.a * u, p.b * u, 'su', 2) + K.pl([[26, y0], [26, y0 - p.b * u], [26 + p.a * u, y0 - p.b * u], [26 + p.a * u, y0]], 'lg');
      s += K.t(26 + p.a * u / 2, y0 + 16, p.a, 's tm') + K.t(22, y0 - p.b * u / 2 + 4, p.b, 's tm', 'end');
      s += K.t(22, y0 - p.b * u - 30, `antes: ${p.a * p.b} sacos`, 's tg', 'start') + K.t(22, y0 - p.b * u - 14, `y ${2 * (p.a + p.b)} m de cerca`, 's tg', 'start');
      mem.rastros.forEach(q => { s += K.r(x0, y0 - q.v.h * u, q.v.w * u, q.v.h * u, 'fn d rastro', 0) + K.t(x0 + q.v.w * u - 3, y0 - q.v.h * u + 12, `${N(q.v.w * q.v.h)}`, 's tm rastro', 'end'); });
      const W = v.w * u, H = v.h * u, cw = Math.round(v.w), ch = Math.round(v.h);
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      if (t > 0) {
        const ver = Math.floor(cw * ch * t);
        for (let k = 0; k < ver; k++) { const i = k % cw, j = Math.floor(k / cw); s += K.c(x0 + (i + 0.5) * u, y0 - (j + 0.5) * u, 3, 'fz sn'); }
        s += K.f(cl(t * 2 - 1), K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr'));
      } else s += K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0]], 'la');
      s += K.t(x0 + W / 2, y0 + 16, N(v.w), 's ta') + K.t(x0 - 4, y0 - H / 2 + 4, N(v.h), 's ta', 'end');
      if (t >= 1) { const ty = Math.max(14, y0 - H - 34); s += K.r(x0 + W / 2 - 54, ty, 108, 26, 'fc', 6) + K.t(x0 + W / 2, ty + 18, `${N(v.w * v.h)} sacos · ${N(2 * (v.w + v.h))} m`, 's ta'); }
      return s;
    },
  });

  // 7 · El abono justo (suelta): se sube la cantidad de sacos y, al soltar, el abono cae sobre el cantero.
  const AB = { gx: 304, g0: 206, gu: 4, cx: 140, cy: 120, u: 17 };
  const forma = t => {
    const { cx, cy, u } = AB;
    if (t.f === 'tri') return [[cx - t.b * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy + t.h * u / 2], [cx - t.b * u / 2 + t.b * u * 0.65, cy - t.h * u / 2]];
    if (t.f === 'trap') return [[cx - t.B * u / 2, cy + t.h * u / 2], [cx + t.B * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy - t.h * u / 2], [cx - t.b * u / 2, cy - t.h * u / 2]];
    return [[cx - t.d * u / 2, cy], [cx, cy - t.D * u / 2], [cx + t.d * u / 2, cy], [cx, cy + t.D * u / 2]];
  };
  const areaDe = t => (t.f === 'tri' ? t.b * t.h / 2 : t.f === 'trap' ? (t.B + t.b) / 2 * t.h : t.d * t.D / 2);
  XG.suelta('abono-lanza', {
    guia: [['drag', 'Sube el saco hasta los sacos que van y suéltalo: el abono cae.', DRAG]],
    pie: 'Sube los sacos y suelta.', alto: 236, ms: 1700,
    asa: () => ({ min: 0, max: 40, paso: 1, ini: 0, cara: XG.asa.v, en: x => [AB.gx, AB.g0 - x * AB.gu], de: (px, py) => (AB.g0 - py) / AB.gu }),
    meta: t => areaDe(t),
    dib(t, x, K, p, f) {
      const { gx, g0, gu, u, cx, cy } = AB, pts = forma(t), m = areaDe(t);
      let s = K.p(pts, 'su');
      if (f > 0) {
        const cub = cl(x / m) * cl(f * 1.4);
        s += `<polygon class="xf fz sn" opacity="${n2(0.7 * cub)}" points="${pts.map(q => q.map(n2).join(',')).join(' ')}"/>`;
        if (x > m && f > 0.5) for (let k = 0; k < Math.min(12, x - m); k++) s += K.c(250 + (k % 4) * 8, 200 - Math.floor(k / 4) * 8, 4, 'fz sn');
      }
      s += K.p(pts, 'fn');
      if (t.f === 'tri') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.b} m`, 's tg') + K.l(pts[2][0], pts[2][1], pts[2][0], pts[0][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else if (t.f === 'trap') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.B} m`, 's tg') + K.t(cx, cy - t.h * u / 2 - 8, `${t.b} m`, 's tg') + K.l(cx, cy - t.h * u / 2, cx, cy + t.h * u / 2, 'lf d') + K.t(cx + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else s += K.l(pts[0][0], cy, pts[2][0], cy, 'lg d') + K.l(cx, pts[1][1], cx, pts[3][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.d} m`, 's tg', 'start') + K.t(cx + 6, pts[1][1] + 12, `${t.D} m`, 's tf', 'start');
      // La regla de los sacos.
      s += K.l(gx, g0, gx, g0 - 40 * gu, 'lm gr');
      for (let k = 0; k <= 40; k += 5) s += K.l(gx - 5, g0 - k * gu, gx + 5, g0 - k * gu, 'lm') + (k % 10 === 0 ? K.t(gx - 10, g0 - k * gu + 4, k, 's tm', 'end') : '');
      s += K.r(gx - 6, g0 - x * gu, 12, x * gu, 'fz', 2) + K.t(gx, g0 + 18, 'sacos', 's tm');
      return s + K.t(18, 226, 'un saco por metro cuadrado', 's tm', 'start');
    },
    falla: (t, x) => { const m = areaDe(t), e = (t.e || {})[x]; return `${x < m ? `Con ${x} sacos queda tierra sin abono.` : 'Sobran sacos: el abono se sale del cantero.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => `${t.c} = ${areaDe(t)}`,
  });

  // ============================================================== Lección 2 · Figuras compuestas y círculos (pista y plaza)
  // 1 · La salida escalonada (ensayo): el carril de afuera es más largo en las curvas. Se adelanta su salida y corren.
  const PS = { cx: 170, cy: 112, xa: 95, xb: 245, R1: 48, R2: 64, xs: 110 };
  const vuelta = R => 2 * (PS.xb - PS.xa) + 2 * Math.PI * R;
  // Punto del carril de radio R a d px de la salida (sentido: por la recta de abajo hacia la derecha).
  const enCarril = (R, d) => {
    const { cy, xa, xb, xs } = PS, P = vuelta(R); let q = ((d % P) + P) % P;
    const tr = [xb - xs, Math.PI * R, xb - xa, Math.PI * R];
    if (q <= tr[0]) return [xs + q, cy + R]; q -= tr[0];
    if (q <= tr[1]) return at(xb, cy, R, -90 + q / R / GR); q -= tr[1];
    if (q <= tr[2]) return [xb - q, cy - R]; q -= tr[2];
    if (q <= tr[3]) return at(xa, cy, R, 90 + q / R / GR); q -= tr[3];
    return [xa + q, cy + R];
  };
  const pistaReal = p => ({ L1: 2 * p.recta + 2 * Math.PI * p.r, L2: 2 * p.recta + 2 * Math.PI * (p.r + p.g) });
  const marcaPi = p => Math.PI * vuelta(PS.R2) / pistaReal(p).L2;   // px que mide π metros en el carril de afuera
  ensayo('pista-escalonada', {
    guia: [['drag', 'Adelanta al corredor de afuera y toca ▶: corren la vuelta.', DRAG]],
    pie: 'Adelanta la salida del carril de afuera y lanza la carrera.', alto: () => 236, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PS.xs + v.s * marcaPi(p), PS.cy + PS.R2], de: x => (x - PS.xs) / marcaPi(p) }],
    logra: (v, p) => v.s === 2 * p.g,
    resultado: (v, p) => { const d = 2 * p.g - v.s; return d > 0 ? `El de afuera llegó ${piS(d)} m detrás del de adentro.` : d < 0 ? `El de afuera llegó ${piS(-d)} m antes: le diste de más.` : 'Llegaron juntos a la meta.'; },
    sol: p => ({ s: 2 * p.g }),
    texto: p => `${piS(2 * p.g)} m de ventaja`,
    aviso: (v, p) => `Las rectas miden lo mismo. Las dos curvas de cada carril forman un círculo entero, y el de afuera tiene un radio ${p.g} m mayor.`,
    bien: (v, p) => `2π · ${p.r + p.g} − 2π · ${p.r} = 2π · ${p.g} = ${piS(2 * p.g)} m, unos ${N(2 * p.g * Math.PI)} m: con esa ventaja llegan juntos.`,
    lee: (v, p) => `$2\\pi \\cdot ${p.r + p.g} - 2\\pi \\cdot ${p.r} = ${piT(2 * p.g)}$`,
    dib(v, K, p, t, mem) {
      const { cx, cy, xa, xb, R1, R2, xs } = PS, r = mem.reloj || 0, mk = marcaPi(p), { L1, L2 } = pistaReal(p);
      const carril = (R, cls) => K.l(xa, cy + R, xb, cy + R, cls) + K.l(xa, cy - R, xb, cy - R, cls) + K.arc(xb, cy, R, -90, 90, cls) + K.arc(xa, cy, R, 90, 270, cls);
      let s = K.r(xa, cy - R1 + 8, xb - xa, 2 * R1 - 16, 'su sn', 0) + K.c(xa, cy, R1 - 8, 'su sn') + K.c(xb, cy, R1 - 8, 'su sn');
      s += carril(R2 + 8, 'lm') + carril(R1 - 8, 'lm') + carril((R1 + R2) / 2, 'ls');
      s += K.l(xs, cy + R1 - 8, xs, cy + R2 + 8, 'gr');   // salida y meta
      for (let k = 1; k <= p.max; k++) s += K.l(xs + k * mk, cy + R2 + 8, xs + k * mk, cy + R2 + (k % 4 ? 11 : 14), 'lm') + (k % 4 === 0 ? K.t(xs + k * mk, cy + R2 + 26, piS(k), 's tm') : '');
      // La bandera de la meta, que ondea.
      const fy = cy + R1 - 30, o = Math.sin(r * 4) * 3;
      s += K.l(xs, cy + R1 - 8, xs, fy, 'lm') + K.p([[xs, fy], [xs + 16, fy + 4 + o], [xs, fy + 10]], 'fF sn');
      mem.rastros.forEach(q => { const [x, y] = enCarril(R2, q.v.s * mk); s += K.c(x, y, 6, 'fA rastro'); });
      const T2 = L2 - v.s * Math.PI, tau = t * Math.max(L1, T2);
      const d1 = Math.min(tau, L1) / L1 * vuelta(R1), d2 = (v.s * Math.PI + Math.min(tau, T2)) / L2 * vuelta(R2);
      const [x1, y1] = enCarril(R1, d1), [x2, y2] = enCarril(R2, d2);
      s += K.c(x1, y1, 7, 'fG') + K.c(x2, y2, 7, 'fA');
      if (t >= 1) {
        const dif = 2 * p.g - v.s;
        s += K.r(cx - 70, cy - 14, 140, 28, 'fc', 6) + K.t(cx, cy + 5, dif === 0 ? 'empate' : dif > 0 ? `afuera: −${piS(dif)} m` : `afuera: +${piS(-dif)} m`, 's ta');
      }
      return s + K.t(18, 228, `carril de afuera: ${p.g} m más lejos del centro`, 's tm', 'start');
    },
  });

  // 2 · La plaza y la fuente: el borde decide el radio grande; el andén, lo que queda al quitar la fuente.
  const PF = { cx: 170, cy: 120, u: 10 };
  tacto('plaza-fuente', {
    guia: [['drag', 'Arrastra el borde de la plaza y el de la fuente.', DRAG]],
    pie: 'Arrastra el borde de la plaza (derecha) y el de la fuente (izquierda).', alto: () => 240, vive: true,
    ini: () => ({ R: 9, r: 1 }),
    asas: () => [
      { k: 'R', min: 1, max: 10, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx + v.R * PF.u, PF.cy], de: x => (x - PF.cx) / PF.u, limita: v => v.r < v.R },
      { k: 'r', min: 1, max: 9, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx - v.r * PF.u, PF.cy], de: x => (PF.cx - x) / PF.u, limita: v => v.r < v.R }],
    ok: (v, p) => 2 * v.R === p.borde && v.R * v.R - v.r * v.r === p.anden,
    sol: p => ({ R: p.borde / 2, r: Math.sqrt(p.borde * p.borde / 4 - p.anden) }),
    texto: p => `plaza de radio ${p.borde / 2} y fuente de radio ${Math.sqrt(p.borde * p.borde / 4 - p.anden)}`,
    vivo: v => `plaza de radio $${N(v.R)}$ y fuente de radio $${N(v.r)}$`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u } = PF, R = v.R * u, r = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, R, 'fz');
      for (let g = 0; g < 360; g += 30) { const [a, b] = at(cx, cy, r, g), [c, d] = at(cx, cy, R, g); s += K.l(a, b, c, d, 'lr'); }
      [45, 135, 225, 315].forEach(g => { const [a, b] = at(cx, cy, (R + r) / 2, g); if (R - r > 14) s += K.c(a, b, 3, 'fG sn'); });
      s += K.c(cx, cy, r, 'ag');
      for (let k = 0; k < 3; k++) s += K.c(cx, cy, r * (0.25 + ((t * 0.45 + k / 3) % 1) * 0.7), 'fn lr');
      s += K.c(cx, cy, 3, 'fk') + K.l(cx, cy, cx + R, cy, 'lg d') + K.l(cx, cy, cx - r, cy, 'la d');
      const ty = cy - R - 8 < 14 ? cy + R + 16 : cy - R - 8;
      s += K.f(f, K.c(cx, cy, R, 'fn lg gr') + K.t(cx, ty, `borde ${piS(2 * v.R)}`, 's tg')
        + K.r(cx - 44, cy + (R + r) / 2 - 10, 88, 20, 'fc', 5) + K.t(cx, cy + (R + r) / 2 + 5, `andén ${piS(v.R * v.R - v.r * v.r)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu plaza tiene ${piS(2 * v.R)} de borde y su andén mide ${piS(v.R * v.R - v.r * v.r)}: el andén es la plaza menos la fuente.`,
    bien: (v, p) => `Borde ${piS(p.borde)}: radio ${v.R}. Plaza ${piS(v.R * v.R)} menos fuente ${piS(v.r * v.r)} deja ${piS(p.anden)} de andén.`,
    lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot ${v.r}^2 = ${piT(v.R * v.R - v.r * v.r)}$`,
  });

  // 3 · El aspersor: un sector que moja un área y tiene un borde curvo; dos manijas, el ángulo y el alcance.
  const AS = { cx: 170, cy: 126, u: 11, dial: 114 };
  const angDe = (x, y) => { let g = Math.atan2(AS.cy - y, x - AS.cx) / GR; if (g <= 0.0001) g += 360; return g; };
  tacto('aspersor-sector', {
    guia: [['drag', 'Gira el aspersor por el borde y arrastra su alcance.', DRAG]],
    pie: 'Arrastra el ángulo por el borde y el alcance por dentro.', alto: () => 246, vive: true,
    ini: () => ({ t: 60, r: 2 }),
    asas: () => [
      { k: 't', min: 15, max: 360, paso: 15, en: v => at(AS.cx, AS.cy, AS.dial, v.t), de: (x, y) => angDe(x, y) },
      { k: 'r', min: 1, max: 10, paso: 1, cara: XG.asa.xy, en: v => at(AS.cx, AS.cy, v.r * AS.u, v.t / 2), de: (x, y) => Math.hypot(x - AS.cx, y - AS.cy) / AS.u }],
    ok: (v, p) => v.t * v.r === 180 * p.arco && v.t * v.r * v.r === 360 * p.area,
    sol: p => { const r = 2 * p.area / p.arco; return { t: 180 * p.arco / r, r }; },
    texto: p => { const r = 2 * p.area / p.arco; return `${180 * p.arco / r}° y ${r} m de alcance`; },
    vivo: v => `abierto $${v.t}^\\circ$ y alcance $${N(v.r)}$ m`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u, dial } = AS, R = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, dial, 'fn ls');
      for (let g = 0; g < 360; g += 45) { const [a, b] = at(cx, cy, dial - 5, g), [c, d] = at(cx, cy, dial + 5, g); s += K.l(a, b, c, d, 'lm'); }
      s += K.sec(cx, cy, R, 0, v.t, 'ag');
      for (let k = 0; k < 3; k++) { const rr = R * ((t * 0.5 + k / 3) % 1); if (rr > 4) s += K.arc(cx, cy, rr, 0, v.t, 'la d'); }
      s += K.l(cx, cy, cx + R, cy, 'lm') + K.l(cx, cy, ...at(cx, cy, R, v.t), 'lm');
      s += K.l(cx, cy, ...at(cx, cy, dial, v.t), 'ls d') + K.c(cx, cy, 6, 'fk');
      const [ax, ay] = at(cx, cy, R / 2, v.t / 2), [bx, by] = at(cx, cy, R + 16, v.t / 2);
      s += K.f(f, K.arc(cx, cy, R, 0, v.t, 'lg gr') + K.t(ax, ay + 4, piS(n2(v.t * v.r * v.r / 360)), 's ta') + K.t(bx, by + 4, piS(n2(v.t * v.r / 180)), 's tg'));
      return s;
    },
    aviso: v => `Ese riego moja ${piS(n2(v.t * v.r * v.r / 360))} m² y su borde curvo mide ${piS(n2(v.t * v.r / 180))} m.`,
    bien: (v, p) => `Área entre arco da r ÷ 2, así que r = ${v.r}. El círculo entero mide ${piS(v.r * v.r)}; ${v.t}° es la parte que deja ${piS(p.area)} de área y ${piS(p.arco)} de borde.`,
    lee: v => `$\\tfrac{${v.t}}{360} \\cdot \\pi \\cdot ${v.r}^2 = ${piT(n2(v.t * v.r * v.r / 360))}$`,
  });

  // 4 · La cabra y el granero (ensayo): amarrada a la esquina, el granero le tapa un cuarto de vuelta.
  const CB = { px: 150, py: 104, u: 12 };
  ensayo('cabra-cuerda', {
    guia: [['drag', 'Estira la cuerda de la cabra y toca ▶: sale a comer.', DRAG]],
    pie: 'Ajusta la cuerda y suelta a la cabra.', alto: () => 236, ms: 2400, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ L: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.lado, paso: 1, cara: XG.asa.xy, en: v => [CB.px + v.L * CB.u * Math.SQRT1_2, CB.py + v.L * CB.u * Math.SQRT1_2], de: (x, y) => Math.hypot(x - CB.px, y - CB.py) / CB.u }],
    logra: (v, p) => 3 * v.L * v.L === 4 * p.area,
    resultado: v => `La cabra comió ${piS(n2(0.75 * v.L * v.L))} m² de pasto.`,
    sol: p => ({ L: Math.sqrt(4 * p.area / 3) }),
    texto: p => `una cuerda de ${Math.sqrt(4 * p.area / 3)} m`,
    aviso: () => 'El granero le tapa a la cabra un cuarto de vuelta: come tres cuartos de un círculo cuyo radio es la cuerda.',
    bien: (v, p) => `¾ · π · ${v.L}² = ¾ · ${v.L * v.L}π = ${piS(p.area)}. Sin el granero comería ${piS(v.L * v.L)}.`,
    lee: v => `$\\tfrac34 \\cdot \\pi \\cdot ${N(v.L)}^2 = ${piT(n2(0.75 * v.L * v.L))}$`,
    dib(v, K, p, t, mem) {
      const { px, py, u } = CB, r = mem.reloj || 0, L = v.L * u, side = p.lado * u;
      let s = '';
      for (let k = 0; k < 6; k++) { const xx = 214 + (k * 19) % 100, yy = 30 + (k * 23) % 60, o = Math.sin(r * 2 + k) * 2; s += K.l(xx, yy, xx + o, yy - 7, 'lo'); }
      mem.rastros.forEach(q => { s += K.arc(px, py, q.v.L * u, 180, 450, 'lm d rastro'); });
      if (t > 0) s += K.sec(px, py, L, 180, 180 + 270 * t, 'su');
      s += K.r(px - side, py - side, side, side, 'fc', 2) + K.l(px - side, py - side, px, py, 'lm') + K.l(px, py - side, px - side, py, 'lm');
      s += K.t(px - side / 2, py - side / 2 + 4, 'granero', 's tm');
      const g = t > 0 ? 180 + 270 * t : -45, [gx, gy] = at(px, py, L, g), bob = t > 0 ? 0 : Math.sin(r * 3) * 1.5;
      s += K.l(px, py, gx, gy + bob, 'lg') + K.c(px, py, 4, 'fk');
      s += elip(gx, gy + bob, 9, 6, 'fc') + K.c(gx + 7, gy - 4 + bob, 4, 'fc') + K.l(gx + 9, gy - 8 + bob, gx + 12, gy - 12 + bob, 'lm');
      if (t >= 1) s += K.r(px + 14, py + 20, 80, 24, 'fc', 6) + K.t(px + 54, py + 37, `${piS(n2(0.75 * v.L * v.L))} m²`, 's ta');
      return s + K.t(18, 226, `granero de ${p.lado} m de lado`, 's tm', 'start');
    },
  });

  // 5 · El marco de la ventana: rectángulo y medio círculo. Solo el borde de afuera lleva varilla.
  const MV = { cx: 170, y0: 232, u: 11 };
  tacto('marco-ventana', {
    guia: [['drag', 'Arrastra la esquina de la ventana: cambian su ancho y su alto.', DRAG]],
    pie: 'Arrastra la esquina de la ventana.', alto: () => 250,
    ini: () => ({ w: 2, h: 2 }),
    asas: () => [{ k: ['w', 'h'], min: [2, 1], max: [12, 10], paso: [2, 1], cara: XG.asa.xy, en: v => [MV.cx + v.w * MV.u / 2, MV.y0 - v.h * MV.u], de: (x, y) => [(x - MV.cx) * 2 / MV.u, (MV.y0 - y) / MV.u] }],
    ok: (v, p) => v.w + 2 * v.h === p.recto && v.w === 2 * p.curvo,
    sol: p => ({ w: 2 * p.curvo, h: (p.recto - 2 * p.curvo) / 2 }),
    texto: p => `${2 * p.curvo} de ancho y ${(p.recto - 2 * p.curvo) / 2} de alto`,
    vivo: v => `$${N(v.w)}$ de ancho y $${N(v.h)}$ de alto (sin el arco)`,
    dib(v, K, p, f) {
      const { cx, y0, u } = MV, W = v.w * u, H = v.h * u, R = W / 2, yt = y0 - H;
      let s = '';
      for (let y = y0, row = 0; y > 10; y -= 16, row++) { s += K.l(10, y, 330, y, 'ls'); for (let x = 10 + (row % 2) * 24; x < 330; x += 48) s += K.l(x, y, x, y - 16, 'ls'); }
      s += K.r(cx - W / 2, yt, W, H, 'ag', 0) + K.sec(cx, yt, R, 0, 180, 'ag');
      s += K.l(cx - W / 2, yt, cx + W / 2, yt, 'lm d') + K.l(cx, yt - R, cx, y0, 'lm');
      s += K.pl([[cx - W / 2, yt], [cx - W / 2, y0], [cx + W / 2, y0], [cx + W / 2, yt]], 'lg gr') + K.arc(cx, yt, R, 0, 180, 'lg gr');
      s += K.t(cx + W / 2 + 8, yt + H / 2 + 4, N(v.h), 's tg', 'start');
      const ty = yt - R - 34 < 4 ? y0 - 30 : yt - R - 34;
      s += K.f(f, K.r(cx - 70, ty, 140, 24, 'fc', 6) + K.t(cx, ty + 17, `varilla ${N(v.w + 2 * v.h)} + ${piS(v.w / 2)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu marco lleva ${N(v.w + 2 * v.h)} de varilla recta y ${piS(v.w / 2)} de curva: el arco es media vuelta de radio ${N(v.w / 2)}, y la línea bajo el arco no lleva varilla.`,
    bien: (v, p) => `Media vuelta de radio ${v.w / 2} mide ${piS(p.curvo)}; lo recto: ${v.w} + ${v.h} + ${v.h} = ${p.recto}. El lado bajo el arco no se cuenta.`,
    lee: v => `$${v.w} + 2 \\cdot ${v.h} + \\pi \\cdot ${N(v.w / 2)}$`,
  });

  // 6 · El patio de la casa: el patio quita piso, pero sus dos paredes de fondo agregan contorno.
  const PP = { x0: 60, x1: 280, y0: 30, y1: 206, cx: 170, u: 22 };
  const solPP = p => { const d = (p.contorno - 2 * (p.W + p.H)) / 2; return { a: (p.W * p.H - p.piso) / d, d }; };
  tacto('plano-patio', {
    guia: [['drag', 'Arrastra la esquina del patio: cambian su ancho y su fondo.', DRAG]],
    pie: 'Arrastra la esquina del patio.', alto: () => 236,
    ini: () => ({ a: 2, d: 1 }),
    asas: () => [{ k: ['a', 'd'], min: [2, 1], max: [8, 6], paso: [1, 1], cara: XG.asa.xy, en: v => [PP.cx + v.a * PP.u / 2, PP.y1 - v.d * PP.u], de: (x, y) => [(x - PP.cx) * 2 / PP.u, (PP.y1 - y) / PP.u] }],
    ok: (v, p) => p.W * p.H - v.a * v.d === p.piso && 2 * (p.W + p.H) + 2 * v.d === p.contorno,
    sol: solPP,
    texto: p => { const s = solPP(p); return `patio de ${s.a} m por ${s.d} m`; },
    vivo: v => `patio de $${N(v.a)}$ m por $${N(v.d)}$ m`,
    dib(v, K, p, f) {
      const { x0, x1, y0, y1, cx, u } = PP, a = v.a * u / 2, d = v.d * u;
      const casa = [[x0, y0], [x1, y0], [x1, y1], [cx + a, y1], [cx + a, y1 - d], [cx - a, y1 - d], [cx - a, y1], [x0, y1]];
      let s = K.p(casa, 'fc') + K.l(x0, 100, 132, 100, 'lm') + K.l(214, y0, 214, 100, 'lm');
      s += K.r(cx - a, y1 - d, 2 * a, d, 'su', 0) + K.c(cx, y1 - d / 2, Math.min(12, d / 2.6), 'fo');
      s += K.pl(casa.concat([casa[0]]), 'gr');
      s += K.t((x0 + x1) / 2, y0 - 8, `${p.W} m`, 's tm') + K.t(x1 + 8, (y0 + y1) / 2 + 4, `${p.H} m`, 's tm', 'start');
      s += K.f(f, K.pl(casa.concat([casa[0]]), 'lg gr') + K.r(x0 + 10, 44, 116, 42, 'fc', 6) + K.t(x0 + 68, 61, `piso ${N(p.W * p.H - v.a * v.d)} m²`, 's ta') + K.t(x0 + 68, 78, `contorno ${N(2 * (p.W + p.H) + 2 * v.d)} m`, 's tg'));
      return s;
    },
    aviso: (v, p) => `Ese plano tiene ${N(p.W * p.H - v.a * v.d)} m² de piso y ${N(2 * (p.W + p.H) + 2 * v.d)} m de contorno: el patio quita piso, pero sus dos paredes de fondo agregan contorno.`,
    bien: (v, p) => `Contorno ${2 * (p.W + p.H)} + 2 · ${v.d} = ${p.contorno} (las dos paredes del patio). Piso ${p.W * p.H} − ${v.a} · ${v.d} = ${p.piso}.`,
    lee: (v, p) => `$${p.W * p.H} - ${v.a} \\cdot ${v.d} = ${p.W * p.H - v.a * v.d}$`,
  });

  // 7 · La rueda de medir (suelta): se marcan las vueltas y, al soltar, la rueda rueda por el camino curvo.
  const OD = { cx: 170, cy: 104, R: 70, x0: 40, y: 214, u: 22 };
  XG.suelta('odometro-rueda', {
    guia: [['drag', 'Corre la marca hasta las vueltas que necesita y suelta la rueda.', DRAG]],
    pie: 'Marca las vueltas y suelta la rueda.', alto: 236, ms: 2200,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: n => [OD.x0 + n * OD.u, OD.y], de: px => (px - OD.x0) / OD.u }),
    meta: t => t.L / t.c,
    dib(t, n, K, p, f) {
      const { cx, cy, R, x0, y, u } = OD, a0 = -90, a1 = -90 + 360 * t.frac, rw = 13;
      let s = K.c(cx, cy, R - 10, 'su') + K.arc(cx, cy, R, a0, a1, 'lg gr');
      const [fx, fy] = at(cx, cy, R, a1);
      s += K.l(fx, fy, fx, fy - 22, 'lm') + K.p([[fx, fy - 22], [fx + 14, fy - 18], [fx, fy - 13]], 'fF sn');
      const avance = f > 0 ? cl(f) * n * t.c / t.L : 0, g = a0 + 360 * t.frac * avance, [wx, wy] = at(cx, cy, R + rw, g), giro = f > 0 ? n * 360 * cl(f) : 0;
      s += K.c(wx, wy, rw, 'fc') + K.c(wx, wy, 2.5, 'fk');
      for (let k = 0; k < 3; k++) { const [a, b] = at(wx, wy, rw, giro + k * 120); s += K.l(wx, wy, a, b, 'lm'); }
      s += K.l(x0, y, x0 + 12 * u, y, 'lm gr');
      for (let k = 0; k <= 12; k++) s += K.l(x0 + k * u, y - 4, x0 + k * u, y + 4, 'lm') + (k % 2 === 0 ? K.t(x0 + k * u, y + 19, k, 's tm') : '');
      s += K.r(x0, y - 3, n * u, 6, 'fa', 2) + K.t(x0 + 12 * u + 6, y - 8, 'vueltas', 's tm', 'end');
      return s;
    },
    falla: (t, n) => { const m = t.L / t.c, e = (t.e || {})[n]; return `Con ${n} vueltas ${n < m ? 'se quedó corta' : 'se pasó'}. Compara lo que avanza una vuelta (el borde de la rueda) con lo que mide el camino.${e ? ` ${e}` : ''}`; },
    cuenta: t => `\\dfrac{${piT(t.L)}}{${piT(t.c)}} = ${t.L / t.c}`,
  });

  // ==================================================================== Lección 3 · Volumen y capacidad (tanques y piscinas)
  // 1 · El grifo y la alarma (ensayo): se da la altura del tanque y se abre el grifo; la alarma suena a su hora.
  const GA = { cx: 160, yb: 218, u: 13, rx: 14 };
  ensayo('grifo-alarma', {
    guia: [['drag', 'Sube el borde del tanque y toca ▶: se abre el grifo.', DRAG]],
    pie: 'Dale la altura al tanque y abre el grifo.', alto: () => 244, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 222],
    ini: () => ({ h: 1 }),
    asas: () => [{ k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => [GA.cx, GA.yb - v.h * GA.u], de: (x, y) => (GA.yb - y) / GA.u }],
    logra: (v, p) => v.h * p.r * p.r === p.caudal * p.min,
    resultado: (v, p) => { const lleno = v.h * p.r * p.r / p.caudal; return lleno < p.min ? `Se llenó a los ${N(lleno)} minutos y siguió botando agua hasta la alarma.` : lleno > p.min ? `Sonó la alarma con el agua a ${N(p.caudal * p.min / (p.r * p.r))} dm de ${N(v.h)}: le faltó.` : 'Se llenó justo cuando sonó la alarma.'; },
    sol: p => ({ h: p.caudal * p.min / (p.r * p.r) }),
    texto: p => `${p.caudal * p.min / (p.r * p.r)} dm de alto`,
    aviso: (v, p) => `La base mide π · ${p.r}² = ${piS(p.r * p.r)}; en ${p.min} minutos entran ${p.min} · ${piS(p.caudal)} = ${piS(p.min * p.caudal)}. La altura es cuántas capas de ${piS(p.r * p.r)} caben.`,
    bien: (v, p) => `${piS(p.min * p.caudal)} ÷ ${piS(p.r * p.r)} = ${v.h} dm: el tanque se llena justo con la alarma.`,
    lee: (v, p) => `$\\pi \\cdot ${p.r}^2 \\cdot ${N(v.h)} = ${piT(n2(p.r * p.r * v.h))}$`,
    dib(v, K, p, t, mem) {
      const { cx, yb, u, rx } = GA, R = p.r * rx, H = v.h * u, r = mem.reloj || 0, nivel = p.caudal * p.min * t / (p.r * p.r), lleno = Math.min(nivel, v.h) * u, bota = nivel > v.h;
      let s = K.l(20, yb + 8, 250, yb + 8, 'lm');
      mem.rastros.forEach(q => { s += elipL(cx, yb - q.v.h * u, R, 8, 'lm d rastro'); });
      s += cil(K, cx, yb, R, H, 'fc', t > 0 ? lleno : 0);
      if (bota && t > 0) s += K.l(cx - R, yb - H, cx - R - 6, yb + 6, 'la d xv-fluye') + K.l(cx + R, yb - H, cx + R + 6, yb + 6, 'la d xv-fluye') + elip(cx, yb + 10, R + 30 * cl((nivel - v.h) / 4), 4, 'ag');
      // El grifo y su chorro (solo corre al lanzar; antes gotea).
      s += K.r(50, 30, 70, 10, 'fz', 3) + K.r(110, 30, 10, 22, 'fz', 2);
      if (t > 0 && t < 1) s += `<line class="xl la xv-fluye" x1="115" y1="52" x2="115" y2="${n2(yb - lleno)}" style="stroke-width:4"/>`;
      else s += K.c(115, 56 + ((r * 40) % 30), 2.5, 'fA sn');
      s += K.t(52, 22, `${piS(p.caudal)} L por minuto`, 's tm', 'start');
      s += K.t(cx, yb + 24, `radio ${p.r} dm`, 's tm') + K.t(cx + R + 8, yb - H / 2 + 4, N(v.h), 's ta', 'start');
      // El reloj: la manecilla va de 0 a la alarma.
      const kx = 286, ky = 70, kr = 30;
      s += K.c(kx, ky, kr, 'fc') + K.t(kx, ky + kr + 16, `alarma: ${p.min} min`, 's tm');
      for (let k = 0; k < 12; k++) { const [a, b] = at(kx, ky, kr - 4, 90 - k * 30), [c, d] = at(kx, ky, kr, 90 - k * 30); s += K.l(a, b, c, d, 'lm'); }
      s += K.l(kx, ky, ...at(kx, ky, kr - 8, 90 - 360 * t), 'la gr');
      if (t >= 1) for (let k = 0; k < 3; k++) s += K.arc(kx, ky, kr + 6 + k * 5, 30 + k * 6, 150 - k * 6, 'lf');
      return s;
    },
  });

  // 2 · Dos conos y un vaso: se vacían los dos conos; el vaso debe quedar justo lleno.
  const CV = { yb: 210, u: 8, rx: 22 };
  tacto('conos-vaso', {
    guia: [['drag', 'Sube el borde del vaso hasta la altura que te parezca.', DRAG]],
    pie: 'Dale al vaso su altura.', alto: () => 236,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.a + p.b, paso: 1, cara: XG.asa.v, en: v => [250, CV.yb - v.h * CV.u], de: (x, y) => (CV.yb - y) / CV.u }],
    ok: (v, p) => 3 * v.h === p.a + p.b,
    sol: p => ({ h: (p.a + p.b) / 3 }),
    texto: p => `un vaso de ${(p.a + p.b) / 3} de alto`,
    vivo: v => `vaso de $${N(v.h)}$ de alto`,
    dib(v, K, p, f) {
      const { yb, u, rx } = CV, cono = (cx, H, frac) => {
        const top = yb - H * u, q = Math.cbrt(cl(frac));   // el agua que queda: un cono pequeño en la punta
        let s = K.p([[cx - rx, top], [cx + rx, top], [cx, yb]], 'fc');
        if (q > 0.01) s += K.p([[cx - rx * q, yb - H * u * q], [cx + rx * q, yb - H * u * q], [cx, yb]], 'ag2');
        return s + elipL(cx, top, rx, 6, '') + K.l(cx - 8, yb + 6, cx + 8, yb + 6, 'gr') + K.t(cx, top - 10, N(H), 's tg');
      };
      const vaciar = cl(f * 1.3), sube = (p.a + p.b) / 3 * vaciar, nivel = Math.min(sube, v.h), sobra = sube - v.h;
      let s = K.l(16, yb + 10, 324, yb + 10, 'lm');
      s += cono(52, p.a, 1 - vaciar) + cono(122, p.b, 1 - vaciar);
      s += cil(K, 250, yb, rx, v.h * u, 'fc', nivel * u, 6);
      if (sobra > 0.01 && f > 0.3) s += K.l(250 + rx, yb - v.h * u, 250 + rx + 6, yb + 8, 'la d') + elip(250, yb + 12, rx + 4 + sobra * 3, 3, 'ag');
      s += K.t(250 + rx + 8, yb - v.h * u / 2 + 4, N(v.h), 's ta', 'start') + K.t(87, yb + 26, 'conos de igual base', 's tm') + K.t(250, yb + 26, 'vaso', 's tm');
      return s;
    },
    aviso: (v, p) => `Cada cono llena la tercera parte de un vaso de su misma base y su misma altura. Tu vaso mide ${N(v.h)}: mira si los dos conos lo llenan, lo dejan corto o lo rebosan.`,
    bien: (v, p) => `${p.a} ÷ 3 = ${p.a / 3} y ${p.b} ÷ 3 = ${p.b / 3}: el agua sube ${v.h} y el vaso de ${v.h} queda justo lleno.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{3} + \\tfrac{${p.b}}{3} = ${N((p.a + p.b) / 3)}$`,
  });

  // 3 · La piedra en la pecera: se ajusta la piedra cúbica; al comprobar baja y el agua sube (o no) hasta la marca.
  const PZ = { x0: 26, yb: 230, u: 6, kx: 266, ky: 44 };
  tacto('piedra-pecera', {
    guia: [['drag', 'Arrastra la esquina de la piedra: cambia su tamaño.', DRAG]],
    pie: 'Ajusta el tamaño de la piedra.', alto: () => 244, vive: true, ms: 1800,
    ini: () => ({ a: 4 }),
    asas: () => [{ k: 'a', min: 2, max: 14, paso: 1, cara: XG.asa.xy, en: v => [PZ.kx + v.a * PZ.u / 2, PZ.ky + v.a * PZ.u], de: (x, y) => ((x - PZ.kx) / (PZ.u / 2) + (y - PZ.ky) / PZ.u) / 2 }],
    ok: (v, p) => v.a * v.a * v.a === p.A * p.B * p.sube,
    sol: p => ({ a: Math.round(Math.cbrt(p.A * p.B * p.sube)) }),
    texto: p => `una piedra de ${Math.round(Math.cbrt(p.A * p.B * p.sube))} cm de arista`,
    vivo: v => `piedra de $${N(v.a)}$ cm de arista`,
    dib(v, K, p, f, mem) {
      const { x0, yb, u, kx, ky } = PZ, W = p.A * u, Ht = 30 * u, r = mem.reloj || 0, lado = v.a * u;
      const baja = cl(f * 2), hunde = cl(f * 2 - 1), sube = v.a * v.a * v.a / (p.A * p.B) * hunde, nivel = Math.min(p.agua + sube, 30), ys = yb - nivel * u;
      const pxC = kx + (x0 + W / 2 - kx) * baja, pyTop = ky + ((yb - lado) - ky) * hunde;
      let s = K.r(x0, ys, W, yb - ys, 'ag', 0) + ola(K, x0, x0 + W, ys, 1.6, r * 2.4, 'la', 10);
      const fx = x0 + 16 + ((r * 18) % (W - 34));
      s += elip(fx, yb - 30, 7, 4, 'fG sn') + K.p([[fx - 7, yb - 30], [fx - 13, yb - 35], [fx - 13, yb - 25]], 'fG sn');
      s += K.pl([[x0, yb - Ht], [x0, yb], [x0 + W, yb], [x0 + W, yb - Ht]], 'gr');
      const ym = yb - (p.agua + p.sube) * u;
      s += K.l(x0 + W - 14, ym, x0 + W + 8, ym, 'lf gr') + K.t(x0 + W + 10, ym + 4, 'marca', 's tf', 'start');
      s += K.t(x0 + W / 2, yb + 14, `fondo ${p.A} por ${p.B} cm`, 's tm');
      // La grúa y la piedra.
      s += K.l(190, 18, 330, 18, 'lm gr') + K.l(pxC, 18, pxC, pyTop, 'lm');
      s += K.r(pxC - lado / 2, pyTop, lado, lado, 'fz', 3);
      s += K.f(f > 0.95 ? 1 : 0, K.t(x0 + W / 2, ys - 8, `sube ${N(sube)} cm`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Una piedra de ${v.a} cm ocupa ${mil(v.a ** 3)} cm³: en un fondo de ${p.A * p.B} cm² el agua sube ${N(v.a ** 3 / (p.A * p.B))} cm.`,
    bien: (v, p) => `La franja que sube mide ${p.A} · ${p.B} · ${p.sube} = ${mil(p.A * p.B * p.sube)} cm³. Un cubo de ${v.a} · ${v.a} · ${v.a} la ocupa justo.`,
    lee: v => `$${N(v.a)}^3 = ${mil(v.a ** 3).replace(' ', '\\,')}$ cm³`,
  });

  // 4 · Forrar la caja: guardar lo pedido y gastar el papel pedido, a la vez.
  const FC = { o: [140, 222], u: 12 };
  const iso = (x, y, z) => XPK.iso(FC.o, FC.u, x, y, z);
  const solFC = p => { for (let a = 1; a <= 6; a++) for (let h = 1; h <= 12; h++) if (a * a * h === p.V && 2 * a * a + 4 * a * h === p.S) return { a, h }; return { a: 1, h: 1 }; };
  tacto('forra-caja', {
    guia: [['drag', 'Arrastra la esquina de la base y la tapa de la caja.', DRAG]],
    pie: 'Arrastra el borde de la base (derecha) y la tapa (arriba).', alto: () => 240,
    ini: () => ({ a: 2, h: 2 }),
    asas: () => [
      { k: 'a', min: 1, max: 6, paso: 1, cara: XG.asa.h, teclaH: true, en: v => iso(v.a, 0, 0), de: x => (x - FC.o[0]) / (FC.u * 0.866) },
      { k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => iso(0, v.a, v.h), de: (x, y, v) => (FC.o[1] - v.a * FC.u * 0.4 - y) / FC.u }],
    ok: (v, p) => v.a * v.a * v.h === p.V && 2 * v.a * v.a + 4 * v.a * v.h === p.S,
    sol: solFC,
    texto: p => { const s = solFC(p); return `base de ${s.a} por ${s.a} y alto ${s.h}`; },
    vivo: v => `base $${N(v.a)}$ por $${N(v.a)}$ y alto $${N(v.h)}$`,
    dib(v, K, p, f) {
      let s = K.l(20, FC.o[1] + 6, 320, FC.o[1] + 6, 'lm') + K.caja(FC.o, FC.u, v.a, v.a, v.h, 'fa', f > 0.5);
      s += K.r(232, 18, 96, 42, 'fc', 6) + K.t(280, 35, `guardar ${p.V}`, 's ta') + K.t(280, 53, `papel ${p.S}`, 's tg');
      s += K.f(f, K.r(232, 70, 96, 42, 'fc', 6) + K.t(280, 87, `cabe ${N(v.a * v.a * v.h)}`, 's ta') + K.t(280, 105, `piel ${N(2 * v.a * v.a + 4 * v.a * v.h)}`, 's tg'));
      return s;
    },
    aviso: v => `Esa caja guarda ${N(v.a * v.a * v.h)} cubitos y su piel mide ${N(2 * v.a * v.a + 4 * v.a * v.h)}: dos tapas de ${N(v.a * v.a)} y cuatro costados de ${N(v.a * v.h)}.`,
    bien: (v, p) => `Base ${v.a} por ${v.a} y alto ${v.h}: ${v.a * v.a} · ${v.h} = ${p.V} por dentro; tapas 2 · ${v.a * v.a} y costados 4 · ${v.a * v.h}: ${p.S} de papel.`,
    lee: v => `$${v.a}^2 \\cdot ${v.h} = ${v.a * v.a * v.h}$ y $2 \\cdot ${v.a * v.a} + 4 \\cdot ${v.a * v.h} = ${2 * v.a * v.a + 4 * v.a * v.h}$`,
  });

  // 5 · La caja de las esquinas (ensayo): se cortan cuadrados en las esquinas y se doblan; ¿qué corte guarda más?
  const CE = { x0: 24, y0: 42, u: 13 };
  const volCaja = (c, p) => (p.L - 2 * c) * (p.W - 2 * c) * c;
  const mejorCorte = p => { let b = 0.5; for (let c = 0.5; c < p.W / 2; c += 0.5) if (volCaja(c, p) > volCaja(b, p)) b = c; return b; };
  ensayo('caja-esquinas', {
    guia: [['drag', 'Arrastra el corte de la esquina y toca ▶: la caja se dobla y se llena.', DRAG]],
    pie: 'Elige el corte de las esquinas y arma la caja.', alto: () => 240, ms: 2200, intentos: 4,
    lanza: () => [312, 222],
    ini: () => ({ c: 0.5 }),
    asas: p => [{ k: 'c', min: 0.5, max: p.W / 2 - 0.5, paso: 0.5, cara: XG.asa.xy, en: v => [CE.x0 + v.c * CE.u, CE.y0 + v.c * CE.u], de: (x, y) => ((x - CE.x0) + (y - CE.y0)) / (2 * CE.u) }],
    logra: (v, p) => v.c === mejorCorte(p),
    resultado: (v, p) => `Con cortes de ${N(v.c)} cm, la caja guarda ${N(volCaja(v.c, p))} cm³.`,
    sol: p => ({ c: mejorCorte(p) }),
    texto: p => `cortes de ${mejorCorte(p)} cm`,
    aviso: () => 'Cortar poco deja la caja bajita; cortar mucho, la deja angosta. Compara las corridas: la que más guarda queda en medio.',
    bien: (v, p) => `Con cortes de ${v.c}: ${p.L - 2 * v.c} · ${p.W - 2 * v.c} · ${v.c} = ${volCaja(v.c, p)} cm³, más que con ${v.c - 0.5} (${N(volCaja(v.c - 0.5, p))}) o con ${v.c + 0.5} (${N(volCaja(v.c + 0.5, p))}).`,
    lee: (v, p) => `$${N(p.L - 2 * v.c)} \\cdot ${N(p.W - 2 * v.c)} \\cdot ${N(v.c)} = ${N(volCaja(v.c, p))}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = CE, W = p.L * u, H = p.W * u, c = v.c * u;
      let s = K.r(x0, y0, W, H, 'fg', 2);
      [[x0, y0], [x0 + W - c, y0], [x0, y0 + H - c], [x0 + W - c, y0 + H - c]].forEach(([a, b]) => { s += K.r(a, b, c, c, 'fop', 0) + K.r(a, b, c, c, 'fn d', 0); });
      s += K.l(x0 + c, y0 + c, x0 + W - c, y0 + c, 'lm d') + K.l(x0 + c, y0 + H - c, x0 + W - c, y0 + H - c, 'lm d') + K.l(x0 + c, y0 + c, x0 + c, y0 + H - c, 'lm d') + K.l(x0 + W - c, y0 + c, x0 + W - c, y0 + H - c, 'lm d');
      s += K.t(x0 + W / 2, y0 - 8, `${p.L} cm`, 's tm') + K.t(x0 + W + 6, y0 + H / 2 + 4, `${p.W}`, 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.r(x0, y0, q.v.c * u, q.v.c * u, 'fn d rastro', 0) + K.t(x0 + W + 24, y0 + 6 + j * 15, `${N(q.v.c)} → ${N(volCaja(q.v.c, p))} cm³`, 's tm rastro', 'start'); });
      if (t > 0) {
        const z = v.c * cl(t / 0.55), o = [250, 206], a = p.L - 2 * v.c, b = p.W - 2 * v.c, q = 5;
        s += K.caja(o, q, a, b, z, 'fc', false);
        if (t > 0.55) s += K.caja(o, q, a, b, z * cl((t - 0.55) / 0.45), 'ag2', false);
        if (t >= 1) s += K.t(250, 228, `${N(volCaja(v.c, p))} cm³`, 's ta');
      }
      return s;
    },
  });

  // 6 · El tanque de la casa: el agua tiene que alcanzar para los días pedidos.
  const TD = { x0: 40, x1: 160, yb: 150, u: 60 };
  tacto('tanque-dias', {
    guia: [['drag', 'Sube o baja el nivel del agua del tanque.', DRAG]],
    pie: 'Arrastra el nivel del agua.', alto: () => 236, vive: true,
    ini: () => ({ h: 0.2 }),
    asas: () => [{ k: 'h', min: 0.1, max: 2, paso: 0.1, cara: XG.asa.v, en: v => [(TD.x0 + TD.x1) / 2, TD.yb - v.h * TD.u], de: (x, y) => (TD.yb - y) / TD.u }],
    ok: (v, p) => Math.abs(v.h * p.a * p.b * 1000 - p.diario * p.dias) < 1e-6,
    sol: p => ({ h: Math.round(p.diario * p.dias / (p.a * p.b * 1000) * 1000) / 1000 }),
    texto: p => `${N(p.diario * p.dias / (p.a * p.b * 1000))} m de agua`,
    vivo: v => `agua hasta $${N(v.h)}$ m`,
    dib(v, K, p, f, mem) {
      const { x0, x1, yb, u } = TD, r = mem.reloj || 0, ys = yb - v.h * u, dias = v.h * p.a * p.b * 1000 / p.diario;
      let s = K.l(x0 + 10, yb, x0 - 4, 226, 'lm gr') + K.l(x1 - 10, yb, x1 + 4, 226, 'lm gr') + K.l(x0 + 4, 190, x1 - 4, 190, 'lm');
      s += K.r(x0, yb - 2 * u, x1 - x0, 2 * u, 'fc', 3) + K.r(x0, ys, x1 - x0, yb - ys, 'ag', 0) + ola(K, x0, x1, ys, 1.4, r * 2.2, 'la', 10);
      s += K.pl([[x0, yb - 2 * u], [x0, yb], [x1, yb], [x1, yb - 2 * u]], 'gr');
      s += K.r((x0 + x1) / 2 - 54, yb + 5, 108, 16, 'fc', 4) + K.t((x0 + x1) / 2, yb + 16, `fondo ${N(p.a)} m por ${N(p.b)} m`, 's tm');
      // La casa y su llave que gotea.
      s += K.pl([[x1, yb - 20], [236, yb - 20], [236, 150]], 'lm') + K.p([[200, 150], [262, 120], [324, 150]], 'fz') + K.r(206, 150, 112, 76, 'fc', 2) + K.r(270, 188, 22, 38, 'fz', 2);
      s += K.r(228, 162, 14, 6, 'fz', 2) + K.c(235, 172 + ((r * 30) % 16), 2.2, 'fA sn');
      s += K.t(262, 110, `${p.diario} L al día`, 's tm');
      // El calendario: al comprobar se pintan los días que alcanza.
      for (let k = 0; k < 8; k++) {
        const x = 182 + k * 18;
        s += K.r(x, 24, 16, 18, 'fc', 3) + K.t(x + 8, 37, k + 1, 's tm');
        if (f > 0) { const q = cl(dias * cl(f) - k); if (q > 0) s += K.r(x, 24 + 18 * (1 - q), 16, 18 * q, 'ag2', 2); }
      }
      s += K.t(182, 58, `meta: ${p.dias} días`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con el agua a ${N(v.h)} m hay ${N(v.h * p.a * p.b)} m³, o sea ${mil(v.h * p.a * p.b * 1000)} litros: alcanzan para ${N(v.h * p.a * p.b * 1000 / p.diario)} días.`,
    bien: (v, p) => `${p.dias} · ${p.diario} = ${mil(p.dias * p.diario)} L = ${N(p.dias * p.diario / 1000)} m³; en un fondo de ${N(p.a)} · ${N(p.b)} = ${N(p.a * p.b)} m² el agua sube ${N(v.h)} m.`,
    lee: (v, p) => `$${N(v.h)} \\cdot ${N(p.a * p.b)} = ${N(v.h * p.a * p.b)}$ m³`,
  });

  // 7 · ¿Hasta dónde llega? (suelta): se pone la marca y, al soltar, se vierte el agua (o la arena).
  const NV = { x0: 128, x1: 228, yb: 214, u: 11 };
  const nivelDe = t => (t.k === 'caja' ? t.vol / t.base : t.k === 'cil' ? t.vol / (t.r * t.r) : t.H / 3);
  XG.suelta('nivel-predice', {
    guia: [['drag', 'Pon la marca donde crees que llega y suelta: se vierte.', DRAG]],
    pie: 'Pon la marca y suelta.', alto: 236, ms: 1800,
    asa: () => ({ min: 0, max: 15, paso: 1, ini: 0, cara: XG.asa.v, en: x => [NV.x1 + 16, NV.yb - x * NV.u], de: (px, py) => (NV.yb - py) / NV.u }),
    meta: t => nivelDe(t),
    dib(t, x, K, p, f) {
      const { x0, x1, yb, u } = NV, lvl = nivelDe(t) * cl(f), top = yb - 15 * u;
      let s = K.l(16, yb + 6, 324, yb + 6, 'lm');
      if (t.k === 'cil') s += cil(K, (x0 + x1) / 2, yb, (x1 - x0) / 2, 15 * u, 'fc', lvl * u, 7);
      else s += K.r(x0, top, x1 - x0, 15 * u, 'fc', 0) + (lvl > 0 ? K.r(x0, yb - lvl * u, x1 - x0, lvl * u, t.k === 'pir' ? 'fg' : 'ag2', 0) : '') + K.pl([[x0, top], [x0, yb], [x1, yb], [x1, top]], 'gr');
      for (let k = 0; k <= 15; k++) s += K.l(x1 + 2, yb - k * u, x1 + (k % 5 ? 6 : 9), yb - k * u, 'lm');
      s += K.l(x0, yb - x * u, x1, yb - x * u, 'lf d');
      if (t.k === 'pir') {
        const q = 1 - cl(f * 1.2), H = t.H * u, cx = 64, w = 46;
        s += K.p([[cx - w, yb], [cx + w, yb], [cx, yb - H]], 'fc');
        if (q > 0.01) { const k = Math.cbrt(q); s += K.p([[cx - w * k, yb - H * (1 - k)], [cx + w * k, yb - H * (1 - k)], [cx, yb - H]], 'fg'); }
        s += K.t(cx, yb - H - 8, `altura ${t.H}`, 's tg') + K.t(cx, yb + 20, 'misma base', 's tm');
      } else s += K.t((x0 + x1) / 2, yb + 22, t.k === 'cil' ? `radio ${t.r}` : `fondo ${t.base} dm²`, 's tm');
      return s;
    },
    falla: (t, x) => { const m = nivelDe(t), e = (t.e || {})[x]; return `${x > m ? 'No llegó hasta tu marca.' : 'Pasó tu marca.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => t.c,
  });

  return { N, mil, piS, piT, cil, ola, at };
})();
;
//#archivo js/games/ma-espacio.js
// Preicfes · Matemáticas · mundo icf-ma-espacio: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Lección 1 · estudio de espejos: el espejo que se coloca, el clavo del giro, el caleidoscopio, el proyector, el orden de dos
//     movimientos, el vitral que se amplía y la veleta.
//   Lección 2 · taller de cajas: el molde que se dobla en vivo, las sombras de una torre, la mesa que gira, la carpa que cierra,
//     la etiqueta que se enrolla, el molde que se repara y el dado que rueda. Trae su propio motor 3D mínimo (V3) y el plegado de
//     moldes de cubo (MOLDE), que el armazón no tenía.
//   Lección 3 · radar y coordenadas: el barco del radar, la estaca del cuadrado, el contraejemplo del radio, el dron atado al
//     rincón, la antena entre dos pueblos, el regreso en la niebla y el faro.
const MAESP = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const ease = t => 1 - (1 - t) * (1 - t);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mismo = (A, B) => A.length === B.length && A.every(p => B.some(q => casi(p[0], q[0]) && casi(p[1], q[1])));
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const gira = ([x, y], [cx, cy], g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [r6(cx + dx * c - dy * s), r6(cy + dx * s + dy * c)]; };
  const ang = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;   // en pantalla, contra el reloj
  const vuelta = g => (g > 352.5 ? 0 : g);
  // Plano cartesiano en pantalla.
  const plano = G => ({ ...G, X: x => G.ox + x * G.u, Y: y => G.oy - y * G.u, gx: sx => (sx - G.ox) / G.u, gy: sy => (G.oy - sy) / G.u });
  const red = (K, G, num = true) => {
    let s = K.r(G.X(G.x0) - 6, G.Y(G.y1) - 6, (G.x1 - G.x0) * G.u + 12, (G.y1 - G.y0) * G.u + 12, 'fc', 8);
    for (let i = G.x0; i <= G.x1; i++) s += K.l(G.X(i), G.Y(G.y0), G.X(i), G.Y(G.y1), i === 0 ? 'lm' : 'lr');
    for (let j = G.y0; j <= G.y1; j++) s += K.l(G.X(G.x0), G.Y(j), G.X(G.x1), G.Y(j), j === 0 ? 'lm' : 'lr');
    if (num) {
      if (G.y0 <= 0 && G.y1 >= 0) for (let i = G.x0; i <= G.x1; i++) if (i && i % 2 === 0) s += K.t(G.X(i), G.Y(0) + 13, N(i), 's tm');
      if (G.x0 <= 0 && G.x1 >= 0) for (let j = G.y0; j <= G.y1; j++) if (j && j % 2 === 0) s += K.t(G.X(0) - 4, G.Y(j) + 4, N(j), 's tm', 'end');
    }
    return s;
  };
  const pts = (G, P) => P.map(([x, y]) => [G.X(x), G.Y(y)]);
  const lado = (dx, dy) => [dx > 0 ? `${N(dx)} a la derecha` : dx < 0 ? `${N(-dx)} a la izquierda` : '', dy > 0 ? `${N(dy)} hacia arriba` : dy < 0 ? `${N(-dy)} hacia abajo` : ''].filter(Boolean).join(' y ');
  const G1 = plano({ x0: -6, x1: 6, y0: -4, y1: 4, u: 24, ox: 170, oy: 120 });
  const enRed = v => [G1.X(v.x), G1.Y(v.y)];
  const deRed = (x, y) => [G1.gx(x), G1.gy(y)];

  // ───────────────────────────── Lección 1 · estudio de espejos ─────────────────────────────

  // 1 · El espejo que se coloca: se corre y se gira un espejo; al comprobar, la figura se dobla sobre él y cae (o no) en la silueta.
  // El error típico, reflejar en el eje equivocado o en una recta que no pasa por la mitad, se ve al doblarse.
  const NORM = { 0: [0, 1], 45: [-1, 1], 90: [1, 0], 135: [1, 1] };
  const A4 = a => [0, 45, 90, 135].reduce((b, c) => (Math.abs(c - a) < Math.abs(b - a) ? c : b), 0);
  const refleja = (P, a, d) => { const [nx, ny] = NORM[A4(a)], k = (nx * P[0] + ny * P[1] - d) / (nx * nx + ny * ny); return [r6(P[0] - 2 * k * nx), r6(P[1] - 2 * k * ny)]; };
  const pie = (a, d) => { const [nx, ny] = NORM[A4(a)], q = nx * nx + ny * ny; return [d * nx / q, d * ny / q]; };
  const recta = (a, d, tex) => {
    const A = A4(a), m = tex ? '-' : '−', s = Math.abs(d) < 1e-9 ? '' : d > 0 ? ` + ${T(d)}` : ` ${m} ${T(-d)}`, v = tex ? T(d) : N(d);
    return A === 0 ? `y = ${v}` : A === 90 ? `x = ${v}` : A === 45 ? `y = x${s}` : `y = ${m}x${s}`;
  };
  const recorta = (F, t, G) => {
    let lo = -1e9, hi = 1e9;
    [[F[0], t[0], G.x0, G.x1], [F[1], t[1], G.y0, G.y1]].forEach(([f, d, a, b]) => {
      if (Math.abs(d) < 1e-9) { if (f < a - 1e-9 || f > b + 1e-9) { lo = 1; hi = 0; } } else { const s1 = (a - f) / d, s2 = (b - f) / d; lo = Math.max(lo, Math.min(s1, s2)); hi = Math.min(hi, Math.max(s1, s2)); }
    });
    return lo > hi ? null : [[F[0] + lo * t[0], F[1] + lo * t[1]], [F[0] + hi * t[0], F[1] + hi * t[1]]];
  };
  const espejo = (K, a, d) => {
    const [nx, ny] = NORM[A4(a)], seg = recorta(pie(a, d), [-ny, nx], G1);
    if (!seg) return '';
    const [[x1, y1], [x2, y2]] = pts(G1, seg), L = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / L * 3, oy = (x2 - x1) / L * 3;
    return `<line class="xl lr" x1="${K.n(x1 + ox)}" y1="${K.n(y1 + oy)}" x2="${K.n(x2 + ox)}" y2="${K.n(y2 + oy)}" style="stroke-width:5"/>` + K.l(x1, y1, x2, y2, 'la gr');
  };
  const silEsp = p => p.fig.map(P => refleja(P, p.a, p.d));
  XG.tacto('espejo-silueta', {
    guia: [['drag', 'Corre el espejo y gíralo con su otra asa; al comprobar, la figura se dobla sobre él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca el espejo: una asa lo corre y la otra lo gira.', alto: () => 236,
    ini: p => ({ a: p.ini[0], d: p.ini[1] }),
    asas: () => [
      { k: 'd', min: -4, max: 4, paso: 0.5, cara: XG.asa.xy, en: v => { const F = pie(v.a, v.d); return [G1.X(F[0]), G1.Y(F[1])]; }, de: (x, y, v) => { const [nx, ny] = NORM[A4(v.a)]; return nx * G1.gx(x) + ny * G1.gy(y); } },
      { k: 'a', min: 0, max: 135, paso: 45, cara: XG.asa.punto, en: v => { const F = pie(v.a, v.d); return XPK.at(G1.X(F[0]), G1.Y(F[1]), 72, A4(v.a)); }, de: (x, y, v) => { const F = pie(v.a, v.d), g = ang(x, y, G1.X(F[0]), G1.Y(F[1])) % 180; return g > 157.5 ? 0 : g; } },
    ],
    ok: (v, p) => mismo(p.fig.map(P => refleja(P, v.a, v.d)), silEsp(p)),
    sol: p => ({ a: p.a, d: p.d }), texto: p => `el espejo sobre la recta ${recta(p.a, p.d)}`,
    vivo: v => `$\\text{espejo: } ${recta(v.a, v.d, true)}$`,
    dib(v, K, p, f) {
      const sil = silEsp(p), img = p.fig.map(P => refleja(P, v.a, v.d));
      let s = red(K, G1) + K.p(pts(G1, sil), 'fn d') + K.p(pts(G1, p.fig), 'fa') + espejo(K, v.a, v.d);
      if (f > 0) {
        const e = suave(f), mid = p.fig.map((P, i) => [P[0] + (img[i][0] - P[0]) * e, P[1] + (img[i][1] - P[1]) * e]);
        s += K.f(Math.min(1, f * 2), p.fig.map((P, i) => K.l(G1.X(P[0]), G1.Y(P[1]), G1.X(img[i][0]), G1.Y(img[i][1]), 'lm d')).join(''));
        s += K.p(pts(G1, mid), f >= 1 ? (mismo(img, sil) ? 'fo' : 'ff') : 'fg');
      }
      return s;
    },
    aviso: (v, p) => (A4(v.a) === A4(p.a)
      ? 'La dirección del espejo va bien, pero no pasa por la mitad entre cada punto y su silueta: cada uno debe quedar igual de lejos del espejo.'
      : 'Al doblarse, la figura cayó volteada hacia otro lado: la línea que une cada punto con su silueta debe cruzar el espejo en ángulo recto.'),
    bien: () => 'Cada vértice y su copia quedan igual de lejos del espejo, y la línea que los une lo cruza en ángulo recto.',
    lee: v => `$${recta(v.a, v.d, true)}$`,
  });

  // 2 · El clavo del giro (ensayo): se clava el centro y la figura gira un cuarto de vuelta; cada intento deja su huella.
  const silGiro = p => p.fig.map(P => gira(P, p.c, p.g));
  const caeGiro = (v, p) => mismo(p.fig.map(P => gira(P, [v.x, v.y], p.g)), silGiro(p));
  XG.ensayo('centro-giro', {
    guia: [['drag', 'Arrastra el clavo y toca ▶: la figura gira alrededor de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava el centro del giro y lánzalo.', alto: () => 236, ms: 1900,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: caeGiro,
    resultado: (v, p) => (caeGiro(v, p) ? 'Giró un cuarto de vuelta y cayó justo sobre la silueta.' : `Giró alrededor de (${N(v.x)}, ${N(v.y)}), pero cayó corrida de la silueta.`),
    sol: p => ({ x: p.c[0], y: p.c[1] }), texto: p => `el clavo en (${N(p.c[0])}, ${N(p.c[1])})`,
    aviso: () => 'El centro queda a la misma distancia de cada vértice y de su copia, y los ve formar un ángulo recto: gira a mano un vértice un cuarto de vuelta.',
    bien: () => 'Desde el clavo, cada vértice y su copia quedan a la misma distancia y forman un ángulo recto.',
    lee: v => `$\\text{centro} = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const C = [v.x, v.y], e = suave(t);
      let s = red(K, G1) + K.p(pts(G1, silGiro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, p.fig.map(P => gira(P, [r.v.x, r.v.y], p.g))), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fk rastro'); });
      if (t > 0) p.fig.forEach(P => { const d = Math.hypot(P[0] - C[0], P[1] - C[1]); if (d > 0.01) { const a0 = Math.atan2(P[1] - C[1], P[0] - C[0]) * 180 / Math.PI; s += K.arc(G1.X(C[0]), G1.Y(C[1]), d * G1.u, a0, a0 + p.g * e, 'lm d'); } });
      const ahora = p.fig.map(P => gira(P, C, p.g * e));
      s += K.p(pts(G1, ahora), t >= 1 ? (caeGiro(v, p) ? 'fo' : 'ff') : 'fa');
      return s + K.c(G1.X(C[0]), G1.Y(C[1]), 5, 'fk') + K.c(G1.X(C[0]), G1.Y(C[1]), 2, 'fc');
    },
  });

  // 3 · El caleidoscopio: dos espejos con bisagra. La figura se refleja en el fijo y luego en el que se gira; se busca la abertura
  // con que el doble reflejo la deja girada lo pedido (dos reflejos = un giro del doble del ángulo entre los espejos).
  const KO = { x: 170, y: 136, R: 112 };
  const KM = [[40, 12], [80, 12], [80, 22], [56, 22], [56, 36], [40, 36]];
  const enK = ([x, y]) => [KO.x + x, KO.y - y];
  const refK = ([x, y], th) => { const c = Math.cos(2 * th * Math.PI / 180), s = Math.sin(2 * th * Math.PI / 180); return [x * c + y * s, x * s - y * c]; };
  XG.tacto('caleidoscopio', {
    guia: [['turn', 'Gira el segundo espejo; al comprobar, la figura se refleja en los dos.', {}]],
    pie: 'Gira el espejo móvil del caleidoscopio.', alto: () => 270,
    ini: p => ({ t: p.ini }),
    asas: () => [{ k: 't', min: 15, max: 165, paso: 15, cara: XG.asa.xy, en: v => XPK.at(KO.x, KO.y, 98, v.t), de: (x, y) => { const g = ang(x, y, KO.x, KO.y); return g > 270 ? 0 : g > 180 ? 180 : g; } }],
    ok: (v, p) => (2 * v.t) % 360 === p.g % 360,
    sol: p => ({ t: p.g / 2 }), texto: p => `los espejos abiertos ${N(p.g / 2)}°`,
    vivo: v => `$\\text{abertura: } ${T(v.t)}^\\circ$`,
    dib(v, K, p, f) {
      const th = v.t, sil = KM.map(P => gira(P, [0, 0], p.g));
      let s = K.c(KO.x, KO.y, KO.R, 'fc') + K.arc(KO.x, KO.y, KO.R - 6, 0, 359.95, 'lr') + K.sec(KO.x, KO.y, 66, 0, th, 'fa');
      s += K.p(sil.map(enK), 'fn d') + K.p(KM.map(enK), 'fa');
      const m1 = XPK.at(KO.x, KO.y, KO.R, 0), m2 = XPK.at(KO.x, KO.y, KO.R, th);
      s += K.l(KO.x, KO.y, m1[0], m1[1], 'la gr') + K.l(KO.x, KO.y, m2[0], m2[1], 'la gr') + K.c(KO.x, KO.y, 5, 'fk');
      if (f > 0) {
        const r1 = KM.map(P => [P[0], -P[1]]), r2 = r1.map(P => refK(P, th)), bien = (2 * th) % 360 === p.g % 360;
        s += K.f(Math.min(1, f * 2.2), K.p(r1.map(enK), 'fg'));
        s += K.f(Math.max(0, f * 2.2 - 1.1), K.p(r2.map(enK), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg'));
        if (f >= 1) s += K.t(KO.x, KO.y + KO.R + 18, `giró ${N((2 * th) % 360)}°`, bien ? 'to' : 'tf');
      }
      return s;
    },
    aviso: v => `Con los espejos abiertos ${N(v.t)}°, la figura quedó girada ${N((2 * v.t) % 360)}°: dos reflejos seguidos giran el doble del ángulo entre los espejos.`,
    bien: v => `Abiertos ${N(v.t)}°: un espejo la voltea, el otro la vuelve a voltear, y entre los dos la giran ${N(2 * v.t)}°.`,
  });

  // 4 · El proyector (ensayo): se pone la lámpara y el factor; al lanzar, la luz amplía la figura desde la lámpara.
  const RAIL = { x: 70, w: 180, y: 246 };
  const silPro = p => p.fig.map(([x, y]) => [p.o[0] + p.k * (x - p.o[0]), p.o[1] + p.k * (y - p.o[1])]);
  const imgPro = (v, p, m) => p.fig.map(([x, y]) => [v.x + m * (x - v.x), v.y + m * (y - v.y)]);
  XG.ensayo('proyector-homotecia', {
    guia: [['drag', 'Pon la lámpara, elige el factor en la regla y toca ▶: la luz amplía la figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca la lámpara y el factor del proyector.', alto: () => 272, ms: 1800,
    ini: p => ({ x: p.ini[0], y: p.ini[1], k: 1 }),
    asas: () => [
      { k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed },
      { k: 'k', min: 1, max: 4, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RAIL.x + (v.k - 1) / 3 * RAIL.w, RAIL.y], de: x => 1 + (x - RAIL.x) / RAIL.w * 3 },
    ],
    logra: (v, p) => mismo(imgPro(v, p, v.k), silPro(p)),
    resultado: (v, p) => {
      if (mismo(imgPro(v, p, v.k), silPro(p))) return 'La imagen cayó justo sobre la pantalla.';
      const k = v.k === p.k, o = v.x === p.o[0] && v.y === p.o[1];
      return k ? 'El tamaño quedó bien, pero la imagen cayó corrida.' : o ? 'Salió del lugar correcto, pero con otro tamaño.' : 'Ni el tamaño ni el lugar coinciden con la pantalla.';
    },
    sol: p => ({ x: p.o[0], y: p.o[1], k: p.k }), texto: p => `la lámpara en (${N(p.o[0])}, ${N(p.o[1])}) y factor ${N(p.k)}`,
    aviso: () => 'Las rectas que unen cada vértice con su copia pasan todas por la lámpara, y la copia queda tantas veces más lejos como dice el factor.',
    bien: (v, p) => `Las rectas de cada vértice a su copia se cruzan en la lámpara, y cada copia queda ${N(p.k)} veces más lejos que el original.`,
    lee: v => `$\\text{lámpara } (${T(v.x)}, ${T(v.y)}),\\ k = ${T(v.k)}$`,
    dib(v, K, p, t, mem) {
      const e = suave(t), m = 1 + (v.k - 1) * e, img = imgPro(v, p, m), L = [G1.X(v.x), G1.Y(v.y)];
      let s = red(K, G1) + K.p(pts(G1, silPro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, imgPro(r.v, p, r.v.k)), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fG rastro'); });
      if (t > 0) s += K.f(Math.min(1, t * 3), img.map(Q => K.l(L[0], L[1], G1.X(Q[0]), G1.Y(Q[1]), 'lg d')).join(''));
      s += K.p(pts(G1, p.fig), 'fa');
      if (t > 0) s += K.p(pts(G1, img), t >= 1 ? (mismo(imgPro(v, p, v.k), silPro(p)) ? 'fo' : 'ff') : 'fg');
      s += K.c(L[0], L[1], 11, 'fn') + K.c(L[0], L[1], 7, 'fG');
      // La regla del factor.
      s += K.t(14, RAIL.y + 4, 'factor', 's tm', 'start') + K.l(RAIL.x, RAIL.y, RAIL.x + RAIL.w, RAIL.y, 'lm gr');
      for (let q = 1; q <= 4; q++) s += K.l(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y - 5, RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 5, 'lm') + K.t(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 20, `×${q}`, 's tm');
      return s;
    },
  });

  // 5 · Dos movimientos en orden (ensayo): la figura se refleja en el eje y y luego se corre con la flecha que se arma.
  const silOrd = p => p.fig.map(([x, y]) => [-x + p.w[0], y + p.w[1]]);
  const finOrd = (v, p) => p.fig.map(([x, y]) => [-x + v.x, y + v.y]);
  XG.ensayo('orden-movimientos', {
    guia: [['drag', 'Arrastra la punta de la flecha y toca ▶: primero se refleja y luego se corre.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la flecha del corrimiento y lanza los dos movimientos.', alto: () => 236, ms: 2200,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: (v, p) => mismo(finOrd(v, p), silOrd(p)),
    resultado: (v, p) => (mismo(finOrd(v, p), silOrd(p)) ? 'Primero se volteó y luego se corrió: cayó justo en la silueta.' : `Quedó ${[v.x > p.w[0] ? 'a la derecha' : v.x < p.w[0] ? 'a la izquierda' : '', v.y > p.w[1] ? 'arriba' : v.y < p.w[1] ? 'abajo' : ''].filter(Boolean).join(' y ')} de la silueta. El orden importa: la flecha se mide desde la figura ya volteada.`),
    sol: p => ({ x: p.w[0], y: p.w[1] }), texto: p => `la flecha (${N(p.w[0])}, ${N(p.w[1])})`,
    aviso: () => 'Haz los movimientos en su orden: refleja primero la figura en el eje y (la x cambia de signo) y mide la flecha desde esa figura volteada hasta la silueta.',
    bien: () => 'Al reflejar, cada x cambia de signo; luego la flecha suma lo mismo a todos los puntos y la figura cae en la silueta.',
    lee: v => `$\\vec w = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      let s = red(K, G1) + `<line class="xl lr" x1="${G1.X(0) + 3}" y1="${G1.Y(G1.y0)}" x2="${G1.X(0) + 3}" y2="${G1.Y(G1.y1)}" style="stroke-width:5"/>` + K.l(G1.X(0), G1.Y(G1.y0), G1.X(0), G1.Y(G1.y1), 'la gr') + K.t(G1.X(0) + 8, G1.Y(G1.y1) + 12, 'espejo', 's ta', 'start');
      s += K.p(pts(G1, silOrd(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, finOrd(r.v, p)), 'fa rastro'); });
      const a = suave(Math.min(1, t / 0.5)), b = suave(Math.max(0, (t - 0.5) / 0.5));
      const ahora = p.fig.map(([x, y]) => [x * (1 - 2 * a) + v.x * b, y + v.y * b]);
      s += K.p(pts(G1, ahora), t >= 1 ? (mismo(finOrd(v, p), silOrd(p)) ? 'fo' : 'ff') : 'fa');
      if (t === 0 && (v.x || v.y)) s += K.ar(G1.X(0), G1.Y(0), G1.X(v.x), G1.Y(v.y), 'lg gr');
      return s;
    },
  });

  // 6 · El vitral que se amplía: homotecia desde la esquina marcada; la copia debe gastar tantas veces el vidrio del original.
  const VI = { x: 40, y: 228, u: 11 };
  XG.tacto('pintura-ampliada', {
    guia: [['drag', 'Arrastra la esquina de la copia; al comprobar, se llena de vitrales como el original.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la copia del vitral.', alto: () => 250,
    ini: () => ({ k: 1.5 }),
    asas: p => { const vx = p.w * VI.u, vy = p.h * VI.u; return [{ k: 'k', min: 1, max: 9, paso: 0.5, cara: XG.asa.xy, en: v => [VI.x + vx * v.k, VI.y - vy * v.k], de: (x, y) => ((x - VI.x) * vx + (VI.y - y) * vy) / (vx * vx + vy * vy) }]; },
    ok: (v, p) => casi(v.k * v.k, p.veces), sol: p => ({ k: Math.sqrt(p.veces) }), texto: p => `factor ${N(Math.sqrt(p.veces))}`,
    vivo: v => `$\\text{factor } k = ${T(v.k)}$`,
    dib(v, K, p, f) {
      const W = p.w * VI.u, H = p.h * VI.u, k = v.k, lim = Math.min(9.6, (330 - VI.x) / W, (VI.y - 8) / H);
      let s = K.r(VI.x, VI.y - H * k, W * k, H * k, 'fa', 0) + K.l(VI.x, VI.y, VI.x + W * lim, VI.y - H * lim, 'lm d');
      if (f > 0) {
        let g = '';
        for (let i = 1; i < k - 1e-9; i++) g += K.l(VI.x + i * W, VI.y, VI.x + i * W, VI.y - H * k, 'lr') + K.l(VI.x, VI.y - i * H, VI.x + W * k, VI.y - i * H, 'lr');
        const bien = casi(k * k, p.veces);
        s += K.f(f, g + K.t(326, 30, `${N(k)} × ${N(k)} = ${N(k * k)} vitrales`, bien ? 'to' : 'tf', 'end'));
      }
      s += K.r(VI.x, VI.y - H, W, H, 'fg', 0) + K.c(VI.x, VI.y, 4, 'fk') + K.t(VI.x + W + 6, VI.y - 4, 'original', 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con factor ${N(v.k)} el vidrio crece ${N(v.k)} × ${N(v.k)} = ${N(v.k * v.k)} veces, y debía crecer ${p.veces}: los lados y el área no crecen lo mismo.`,
    bien: (v, p) => `Los lados crecieron ${N(v.k)} veces y el vidrio ${N(v.k)} × ${N(v.k)} = ${p.veces} veces: caben ${p.veces} vitrales como el original.`,
    lee: v => `$k^2 = ${T(v.k * v.k)}$`,
  });

  // 7 · La veleta (suelta): se lleva la manivela al giro y, al soltar, la veleta gira contra el reloj alrededor del clavo.
  const VE = { x: 112, y: 128, dx: 262, dy: 120, dr: 50 };
  const VELA = [[-3, 0], [3, 0], [3, 50], [40, 60], [3, 70], [-3, 72]];
  const vela = (b, g) => VELA.map(P => gira(P, [0, 0], b - 90 + g)).map(([x, y]) => [VE.x + x, VE.y - y]);
  XG.suelta('gira-bandera', {
    guia: [['turn', 'Lleva la manivela al ángulo y suéltala: la veleta gira contra el reloj.', {}]],
    alto: 236, ms: 1500, pie: 'Gira la manivela y suelta.',
    asa: () => ({ min: 0, max: 315, paso: 45, ini: 0, cara: XG.asa.xy, en: x => XPK.at(VE.dx, VE.dy, VE.dr, x), de: (px, py) => vuelta(ang(px, py, VE.dx, VE.dy)) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.p(vela(t.b, t.g), 'fn d');
      if (f > 0) s += K.arc(VE.x, VE.y, 30, t.b, t.b + x * f, 'lg gr');
      s += K.p(vela(t.b, x * f), f >= 1 ? (x === t.g ? 'fo' : 'ff') : 'fa') + K.c(VE.x, VE.y, 5, 'fk');
      // La manivela: una rueda con sus marcas, contra el reloj desde la derecha.
      s += K.c(VE.dx, VE.dy, VE.dr + 8, 'fc') + K.c(VE.dx, VE.dy, 4, 'fk');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(VE.dx, VE.dy, VE.dr + 8, g), b = XPK.at(VE.dx, VE.dy, VE.dr + 2, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, e]) => { const q = XPK.at(VE.dx, VE.dy, VE.dr + 21, g); s += K.t(q[0], q[1] + 4, e, 's tm'); });
      const q = XPK.at(VE.dx, VE.dy, VE.dr, x);
      s += K.l(VE.dx, VE.dy, q[0], q[1], 'la gr') + (x ? K.arc(VE.dx, VE.dy, 18, 0, x, 'la') : '');
      return s + K.t(VE.x, 222, 'clavo', 's tm');
    },
    falla: (t, x) => (x === 360 - t.g ? 'Ese giro va con el reloj: contra el reloj se sube desde la derecha hacia arriba.' : `Con ${x}° la veleta no cae sobre la punteada: mira hacia dónde apuntaba el mástil antes y después.`),
    cuenta: t => `$\\text{giró } ${t.g}^\\circ$`,
  });

  // ───────────────────────────── Lección 2 · taller de cajas ─────────────────────────────
  // Un motor 3D mínimo: cámara que gira (yaw) y se inclina (pitch); se pintan las caras de atrás hacia adelante.
  const V3 = {
    cam(C, [x, y, z]) {
      const cy = Math.cos(C.yaw), sy = Math.sin(C.yaw), x1 = x * cy - y * sy, y1 = x * sy + y * cy, cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
      return [C.cx + C.s * x1, C.cy - C.s * (z * cp + y1 * sp), y1 * cp - z * sp];
    },
    ve: (C, [nx, ny, nz]) => -(nx * Math.sin(C.yaw) + ny * Math.cos(C.yaw)) * Math.cos(C.pitch) + nz * Math.sin(C.pitch) > 1e-6,
    pinta(K, C, caras) {
      return caras.map(c => { const q = c.p.map(P => V3.cam(C, P)); return { ...c, q, d: q.reduce((a, b) => a + b[2], 0) / q.length }; })
        .sort((a, b) => b.d - a.d)
        .map(c => K.p(c.q.map(z => [z[0], z[1]]), c.cls) + (c.et ? K.t(c.q.reduce((a, b) => a + b[0], 0) / c.q.length, c.q.reduce((a, b) => a + b[1], 0) / c.q.length + 5, c.et, c.tcls || 'b') : '')).join('');
    },
    rotZ: ([x, y, z], g, [cx, cy]) => { const c = Math.cos(g), s = Math.sin(g), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c, z]; },
  };
  // Cubo unidad: sus seis caras con su normal.
  const CARAS = [[[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 1, 0], [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]];
  // Construcción de cubos (lista [x, y, z]) girada g radianes alrededor de c, sin las caras escondidas.
  const torre = (cubos, g, c, C, cls) => {
    const hay = new Set(cubos.map(q => q.join(','))), out = [];
    cubos.forEach(([x, y, z]) => CARAS.forEach(([n, P]) => {
      if (hay.has([x + n[0], y + n[1], z + n[2]].join(','))) return;
      if (!V3.ve(C, V3.rotZ(n, g, [0, 0]))) return;
      out.push({ p: P.map(([a, b, e]) => V3.rotZ([x + a, y + b, z + e], g, c)), cls: n[2] === 1 ? `${cls} b` : cls });
    }));
    return out;
  };

  // Moldes de cubo que se doblan en vivo. Columna → x, fila → −y; cada cara gira 90° sobre la arista que la une con su madre.
  const MOLDE = (() => {
    const k = (c, r) => `${c},${r}`;
    function arbol(cel, raiz) {
      const idx = new Map(cel.map((q, i) => [k(q[0], q[1]), i])), padre = cel.map(() => -2), cola = [raiz];
      padre[raiz] = -1;
      while (cola.length) {
        const i = cola.shift(), [c, r] = cel[i];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const j = idx.get(k(c + dc, r + dr)); if (j != null && padre[j] === -2) { padre[j] = i; cola.push(j); } });
      }
      return padre;
    }
    const esquinas = ([c, r]) => [[c, -r, 0], [c + 1, -r, 0], [c + 1, -r - 1, 0], [c, -r - 1, 0]];
    const bisagra = (P, Q) => { const o = [Q[0] - P[0], -(Q[1] - P[1]), 0]; return { A: [P[0] + 0.5 + o[0] * 0.5, -P[1] - 0.5 + o[1] * 0.5, 0], o, d: [-o[1], o[0], 0] }; };
    // Gira X alrededor de la bisagra b: la parte que salía en la dirección o se levanta hacia +z.
    const giraB = (X, b, th) => {
      const r = [X[0] - b.A[0], X[1] - b.A[1], X[2]], a = r[0] * b.o[0] + r[1] * b.o[1], e = r[0] * b.d[0] + r[1] * b.d[1], c = Math.cos(th), s = Math.sin(th), a2 = a * c - r[2] * s;
      return [b.A[0] + b.d[0] * e + b.o[0] * a2, b.A[1] + b.d[1] * e + b.o[1] * a2, a * s + r[2] * c];
    };
    function pliega(cel, raiz, th) {
      const padre = arbol(cel, raiz);
      return cel.map((q, i) => {
        const cadena = [];
        for (let j = i; padre[j] >= 0; j = padre[j]) cadena.push(bisagra(cel[padre[j]], cel[j]));
        return esquinas(q).map(X => cadena.reduce((Y, b) => giraB(Y, b, th), X));
      });
    }
    const centros = (cel, raiz) => pliega(cel, raiz, Math.PI / 2).map(P => [0, 1, 2].map(j => Math.round(P.reduce((a, b) => a + b[j], 0) / 4 * 1000) / 1000));
    const bloque = cel => cel.some(([c, r]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => cel.some(q => q[0] === c + a && q[1] === r + b)));
    function cierra(cel, raiz = 0) {
      if (cel.length !== 6 || bloque(cel) || arbol(cel, raiz).some(x => x === -2)) return false;
      return new Set(centros(cel, raiz).map(q => q.join(','))).size === 6;
    }
    const opuesta = (cel, raiz, i) => { const C = centros(cel, raiz); return C.findIndex((q, j) => j !== i && Math.abs(Math.hypot(q[0] - C[i][0], q[1] - C[i][1], q[2] - C[i][2]) - 1) < 1e-3); };
    return { pliega, centros, cierra, opuesta };
  })();
  // Cámara para un molde: la raíz queda quieta y el molde entero se ve centrado.
  const camMolde = (cel, raiz, s, cx, cy, yaw = 0) => {
    const xs = cel.map(q => q[0]), ys = cel.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs) + 1) / 2, my = -(Math.min(...ys) + Math.max(...ys) + 1) / 2;
    const rc = [cel[raiz][0] + 0.5, -cel[raiz][1] - 0.5], pitch = 0.95;
    return { rc, C: { yaw, pitch, s, cx: cx - s * (mx - rc[0]), cy: cy + s * Math.sin(pitch) * (my - rc[1]) } };
  };
  const enCelda = (M, c, r) => { const P = V3.cam(M.C, [c + 0.5 - M.rc[0], -r - 0.5 - M.rc[1], 0]); return [P[0], P[1]]; };
  const deCelda = (M, x, y) => { const X = (x - M.C.cx) / M.C.s + M.rc[0], Y = (M.C.cy - y) / (M.C.s * Math.sin(M.C.pitch)) + M.rc[1]; return [X - 0.5, -Y - 0.5]; };
  const dibMolde = (K, cel, raiz, th, M, cls) => V3.pinta(K, M.C, MOLDE.pliega(cel, raiz, th).map((P, i) => ({ p: P.map(q => [q[0] - M.rc[0], q[1] - M.rc[1], q[2]]), ...cls(i) })));

  // 1 · El molde que se dobla (ensayo, predice y mira): se pone la moneda en la cara que quedará enfrente de la estrella; al lanzar,
  // el molde se dobla en vivo y se ve dónde quedó.
  const DC = { s: 44, cx: 170, cy: 112 };
  const celEn = (cel, c, r) => cel.findIndex(q => q[0] === Math.round(c) && q[1] === Math.round(r));
  XG.ensayo('dobla-caja', {
    guia: [['drag', 'Pon la moneda en la cara que crees opuesta a la estrella y toca ▶: el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la moneda y dobla el molde.', alto: () => 236, ms: 2600, intentos: 2,
    ini: p => ({ c: p.cel[p.ini][0], r: p.cel[p.ini][1] }),
    asas: p => { const M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy), xs = p.cel.map(q => q[0]), ys = p.cel.map(q => q[1]); return [{ k: ['c', 'r'], min: [Math.min(...xs), Math.min(...ys)], max: [Math.max(...xs), Math.max(...ys)], paso: 1, r: 11, cara: XG.asa.punto, limita: v => celEn(p.cel, v.c, v.r) >= 0 && celEn(p.cel, v.c, v.r) !== p.est, en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    logra: (v, p) => celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est),
    resultado: (v, p) => (celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est) ? 'La moneda quedó justo enfrente de la estrella.' : 'La moneda quedó en una cara vecina de la estrella, no enfrente.'),
    sol: p => { const j = MOLDE.opuesta(p.cel, p.raiz, p.est); return { c: p.cel[j][0], r: p.cel[j][1] }; },
    texto: () => 'la cara que no toca a la estrella',
    aviso: () => 'Dos caras en línea recta con una sola en medio quedan opuestas; si el molde da un giro, sigue la cara que se dobla sobre la estrella.',
    bien: () => 'La cara opuesta es la única que no comparte arista con la estrella: al doblar, quedan una frente a la otra.',
    dib(v, K, p, t, mem) {
      const yaw = 0.55 * ease(Math.max(0, (t - 0.68) / 0.32)), th = Math.PI / 2 * suave(Math.min(1, t / 0.68)), M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy, yaw);
      const i = celEn(p.cel, v.c, v.r), bien = i >= 0 && i === MOLDE.opuesta(p.cel, p.raiz, p.est);
      let s = dibMolde(K, p.cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : t >= 1 && j === i ? (bien ? 'fo' : 'ff') : 'fa', et: j === p.est ? '★' : j === i ? '●' : '', tcls: j === p.est ? 'b tg' : 'b' }));
      if (t === 0) mem.rastros.forEach(r => { const [x, y] = enCelda(M, r.v.c, r.v.r); s += K.l(x - 7, y - 7, x + 7, y + 7, 'lf rastro') + K.l(x - 7, y + 7, x + 7, y - 7, 'lf rastro'); });
      return s;
    },
  });

  // 2 · Las sombras de la torre: se suben las torres en el plano; al encender las lámparas, sus sombras deben llenar las dos
  // siluetas pedidas, con la menor cantidad de cubos.
  const ST = { x: 50, w: 52, g: 6, tops: [140, 206], u: 10.5 };
  const KS = [['a0', 'a1', 'a2'], ['b0', 'b1', 'b2']];
  const alturas = v => KS.map(f => f.map(k => v[k]));
  const frente = h => [0, 1, 2].map(c => Math.max(h[0][c], h[1][c]));
  const ladoV = h => h.map(f => Math.max(...f));
  const suma = v => KS.flat().reduce((a, k) => a + v[k], 0);
  const cumpleST = (v, p) => { const h = alturas(v); return frente(h).join() === p.cols.join() && ladoV(h).join() === p.filas.join(); };
  const todasST = () => Array.from({ length: 15625 }, (_, n) => { const v = {}; KS.flat().forEach(k => { v[k] = n % 5; n = Math.floor(n / 5); }); return v; });
  const MINIMO = {};
  const minimo = p => { const key = p.cols.join() + '|' + p.filas.join(); if (MINIMO[key] == null) MINIMO[key] = Math.min(99, ...todasST().filter(v => cumpleST(v, p)).map(suma)); return MINIMO[key]; };
  XG.tacto('sombras-torre', {
    guia: [['slide', 'Sube o baja cada torre en el plano; al comprobar, las lámparas proyectan sus sombras.', { vert: true }]],
    pie: 'Sube las torres del plano.', alto: () => 276,
    ini: () => ({ a0: 1, a1: 1, a2: 1, b0: 1, b1: 1, b2: 1 }),
    asas: () => KS.flatMap((f, r) => f.map((k, c) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [ST.x + c * (ST.w + ST.g) + ST.w / 2, ST.tops[r] + 50 - v[k] * ST.u], de: (x, y) => (ST.tops[r] + 50 - y) / ST.u }))),
    ok: (v, p) => cumpleST(v, p) && suma(v) === minimo(p),
    sol: p => todasST().find(v => cumpleST(v, p) && suma(v) === minimo(p)),
    texto: p => `${minimo(p)} cubos, con cada sombra hecha por la torre más alta de su columna o de su fila`,
    vivo: v => `$${suma(v)}\\ \\text{cubos}$`,
    dib(v, K, p, f) {
      const h = alturas(v), F = frente(h), L = ladoV(h), bienF = F.join() === p.cols.join(), bienL = L.join() === p.filas.join();
      let s = K.t(14, 82, 'sombra de frente', 's tm', 'start') + K.l(ST.x - 4, 130, ST.x + 3 * (ST.w + ST.g), 130, 'lm');
      [0, 1, 2].forEach(c => {
        const x = ST.x + c * (ST.w + ST.g) + ST.w / 2 - 15;
        s += K.f(f, K.r(x, 130 - F[c] * 11, 30, F[c] * 11, bienF ? 'fo' : 'ff', 0));
        s += K.r(x, 130 - p.cols[c] * 11, 30, p.cols[c] * 11, 'fn d', 0);
      });
      const xl = ST.x + 3 * (ST.w + ST.g) + 6;
      s += K.t(xl, ST.tops[0] - 8, 'sombra de lado', 's tm', 'start') + K.l(xl, ST.tops[0], xl, ST.tops[1] + 56, 'lm');
      [0, 1].forEach(r => {
        const y = ST.tops[r] + 13;
        s += K.f(f, K.r(xl, y, L[r] * 12, 30, bienL ? 'fo' : 'ff', 0));
        s += K.r(xl, y, p.filas[r] * 12, 30, 'fn d', 0);
      });
      ['atrás', 'adelante'].forEach((e, r) => { s += K.t(ST.x - 6, ST.tops[r] + 32, e, 's tm', 'end'); });
      KS.forEach((fila, r) => fila.forEach((k, c) => {
        const x = ST.x + c * (ST.w + ST.g), y = ST.tops[r];
        s += K.r(x, y, ST.w, 56, 'fc', 6);
        for (let i = 0; i < Math.floor(v[k] + 1e-9); i++) s += K.r(x + 11, y + 50 - (i + 1) * ST.u + 1.5, 30, ST.u - 2, 'cu', 2);
      }));
      // La torre en perspectiva, viva.
      const o = [282, 76], u = 11, cubos = [];
      KS.forEach((fila, r) => fila.forEach((k, c) => { for (let z = 0; z < Math.floor(v[k] + 1e-9); z++) cubos.push([c, r === 0 ? 1 : 0, z]); }));
      cubos.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
      if (f > 0) s += K.f(f, K.t(14, 22, `${suma(v)} cubos`, cumpleST(v, p) && suma(v) === minimo(p) ? 'to' : 'tf', 'start'));
      return s;
    },
    aviso: (v, p) => {
      const h = alturas(v);
      if (frente(h).join() !== p.cols.join()) return 'La sombra de frente no coincide: en cada columna se ve solamente su torre más alta.';
      if (ladoV(h).join() !== p.filas.join()) return 'La sombra de lado no coincide: en cada fila se ve solamente su torre más alta.';
      return `Las dos sombras coinciden, pero sobran cubos (${suma(v)}): busca una torre que haga de las dos sombras a la vez.`;
    },
    bien: (v, p) => `Cada sombra la hace la torre más alta de su columna o de su fila; con ${minimo(p)} cubos no sobra ninguno.`,
  });

  // 3 · La mesa giratoria (ensayo, predice y mira): se dibuja en la tarjeta la silueta que verá el ojo de la izquierda; al lanzar,
  // la mesa gira un cuarto de vuelta (con el ojo encima) y el lado del ojo queda de frente.
  const MG = { x: 26, base: 250, u: 13, C: { yaw: -0.6, pitch: 0.62, s: 25, cx: 214, cy: 150 } };
  const izq = p => p.h.map(f => Math.max(...f));
  XG.ensayo('mesa-giratoria', {
    guia: [['slide', 'Sube las tres barras de la tarjeta y toca ▶: la mesa gira y muestra lo que ve el ojo.', { vert: true }]],
    pie: 'Dibuja en la tarjeta la silueta que verá el ojo y gira la mesa.', alto: () => 270, ms: 2600,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [MG.x + i * 32 + 13, MG.base - v[k] * MG.u], de: (x, y) => (MG.base - y) / MG.u })),
    logra: (v, p) => [v.a, v.b, v.c].join() === izq(p).join(),
    resultado: (v, p) => ([v.a, v.b, v.c].join() === izq(p).join() ? 'Desde la izquierda se ve justo lo que dibujaste.' : 'Desde la izquierda se ve otra silueta: compárala con tu tarjeta.'),
    sol: p => { const [a, b, c] = izq(p); return { a, b, c }; },
    texto: p => `las alturas ${izq(p).join(', ')}, de atrás hacia adelante`,
    aviso: () => 'Desde la izquierda cada fila se ve como una sola torre, la más alta; la fila de atrás queda a la izquierda del ojo.',
    bien: () => 'Cada barra es la torre más alta de su fila; la fila de atrás aparece a la izquierda del ojo y la de adelante, a la derecha.',
    lee: v => `$${v.a},\\ ${v.b},\\ ${v.c}$`,
    dib(v, K, p, t, mem) {
      const g = Math.PI / 2 * suave(t), C = MG.C, cubos = [];
      p.h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < n; z++) cubos.push([c - 1.5, 0.5 - r, z]); }));
      const disco = Array.from({ length: 28 }, (_, k) => V3.cam(C, [2.5 * Math.cos(k * Math.PI / 14), 2.5 * Math.sin(k * Math.PI / 14), 0])).map(q => [q[0], q[1]]);
      let s = K.p(disco, 'fc');
      const marca = V3.cam(C, V3.rotZ([0, -2.3, 0], g, [0, 0])); s += K.c(marca[0], marca[1], 3, 'fM');
      const ojo = V3.cam(C, V3.rotZ([-2.9, 0, 0.6], g, [0, 0]));
      s += V3.pinta(K, C, torre(cubos, g, [0, 0], C, 'cu'));
      s += K.c(ojo[0], ojo[1], 9, 'fc') + K.c(ojo[0], ojo[1], 4, 'fk') + K.t(ojo[0], ojo[1] - 14, 'ojo', 's tm');
      // La tarjeta.
      s += K.r(MG.x - 10, MG.base - 84, 116, 98, 'fc', 8) + K.t(MG.x + 48, MG.base - 68, 'lo que verá el ojo', 's tm') + K.l(MG.x - 4, MG.base, MG.x + 94, MG.base, 'lm');
      const real = izq(p), bien = [v.a, v.b, v.c].join() === real.join();
      if (t >= 1) real.forEach((n, i) => { s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, bien ? 'fo' : 'ff', 0); });
      mem.rastros.forEach(r => ['a', 'b', 'c'].forEach((k, i) => { s += K.l(MG.x + i * 32, MG.base - r.v[k] * MG.u, MG.x + i * 32 + 26, MG.base - r.v[k] * MG.u, 'lf rastro'); }));
      ['a', 'b', 'c'].forEach((k, i) => { const n = Math.max(0, v[k]); s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, t >= 1 ? 'fn d' : 'fa', 0); });
      return s;
    },
  });

  // 4 · La carpa que cierra: se estira la cara triangular del molde; al comprobar, las cuatro caras se levantan y la punta debe
  // tocar la argolla del poste (altura, media base y cara forman un triángulo rectángulo).
  const PC = { yaw: 0, pitch: 0.95, s: 13, cx: 170, cy: 124 };
  const altoPunta = (sl, b) => (sl > b / 2 ? Math.sqrt(sl * sl - b * b / 4) : 0);
  XG.tacto('cierra-piramide', {
    guia: [['drag', 'Estira la cara del molde; al comprobar, las cuatro caras se levantan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira las caras de la carpa.', alto: () => 262,
    ini: () => ({ sl: 2 }),
    asas: p => [{ k: 'sl', min: 1, max: 8, paso: 0.5, cara: XG.asa.v, en: v => [PC.cx, PC.cy + PC.s * Math.sin(PC.pitch) * (p.b / 2 + v.sl)], de: (x, y) => (y - PC.cy) / (PC.s * Math.sin(PC.pitch)) - p.b / 2 }],
    ok: (v, p) => casi(altoPunta(v.sl, p.b), p.h), sol: p => ({ sl: Math.sqrt(p.h * p.h + p.b * p.b / 4) }), texto: p => `caras de ${N(Math.sqrt(p.h * p.h + p.b * p.b / 4))} m de alto`,
    dib(v, K, p, f) {
      const m = p.b / 2, sl = v.sl, aT = sl > m ? Math.acos(m / sl) : Math.PI / 2, a = aT * suave(f), hp = altoPunta(sl, p.b), bien = casi(hp, p.h);
      const tri = g => [[-m, -m, 0], [m, -m, 0], [0, -m - sl * Math.cos(a), sl * Math.sin(a)]].map(q => V3.rotZ(q, g, [0, 0]));
      const caras = [{ p: [[-m, -m, 0], [m, -m, 0], [m, m, 0], [-m, m, 0]], cls: 'fc' }, ...[0, 1, 2, 3].map(k => ({ p: tri(k * Math.PI / 2), cls: f >= 1 ? (bien ? 'fo' : 'ff') : k === 0 ? 'fg' : 'fa' }))];
      let s = V3.pinta(K, PC, caras);
      const b0 = V3.cam(PC, [0, 0, 0]), b1 = V3.cam(PC, [0, 0, p.h]);
      s += K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + `<ellipse class="xl lg" cx="${K.n(b1[0])}" cy="${K.n(b1[1])}" rx="7" ry="3"/>` + K.t(b1[0] + 12, b1[1] + 4, `argolla a ${p.h} m`, 's tg', 'start');
      const e = V3.cam(PC, [m, m, 0]), e2 = V3.cam(PC, [-m, m, 0]);
      s += K.t((e[0] + e2[0]) / 2, e[1] - 6, `base ${p.b} m`, 's tm');
      if (f >= 1) { const q = V3.cam(PC, [0, 0, hp]); s += K.t(q[0] - 12, q[1] - 8, sl > m ? `punta a ${N(hp)} m` : 'no se juntan', bien ? 'to' : 'tf', 'end'); }
      return s;
    },
    aviso: (v, p) => (v.sl <= p.b / 2 ? 'Con caras tan cortas, las puntas no alcanzan a juntarse sobre el centro.' : `Con caras de ${N(v.sl)} m la punta queda a ${N(altoPunta(v.sl, p.b))} m: la cara es la hipotenusa de un triángulo con la altura y media base.`),
    bien: (v, p) => `Altura ${p.h} y media base ${N(p.b / 2)}: ${p.h * p.h} + ${N(p.b * p.b / 4)} = ${N(v.sl * v.sl)}, y la cara mide ${N(v.sl)} m.`,
    lee: (v, p) => `$h = \\sqrt{${T(v.sl)}^2 - ${T(p.b / 2)}^2}$`,
  });

  // 5 · La etiqueta de la lata (ensayo): se corta la tira de un largo y, al lanzar, se enrolla sobre la tapa.
  const EL = { x: 70, y: 96, u: 6 };
  const vueltaL = p => 2 * 3.14 * p.r;
  XG.ensayo('enrolla-etiqueta', {
    guia: [['drag', 'Corta la tira a un largo y toca ▶: se enrolla sobre la tapa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la etiqueta y enróllala.', alto: () => 210, ms: 2200, lanza: () => [312, 40],
    ini: () => ({ L: 10 }),
    asas: () => [{ k: 'L', min: 5, max: 40, paso: 0.2, teclaH: true, cara: XG.asa.h, en: v => [EL.x + v.L * EL.u, EL.y + 64], de: x => (x - EL.x) / EL.u }],
    logra: (v, p) => casi(v.L, vueltaL(p)),
    resultado: (v, p) => { const d = Math.round((v.L - vueltaL(p)) * 10) / 10; return casi(d, 0) ? 'Cerró justo: sin hueco y sin montarse.' : d < 0 ? `Faltaron ${N(-d)} cm para cerrar la vuelta.` : `Sobraron ${N(d)} cm: se montó sobre sí misma.`; },
    sol: p => ({ L: Math.round(vueltaL(p) * 10) / 10 }), texto: p => `${N(vueltaL(p))} cm`,
    aviso: () => 'La etiqueta da una vuelta completa a la tapa: mide lo mismo que su circunferencia, 2 por 3.14 por el radio, y no el diámetro.',
    bien: (v, p) => `Una vuelta completa: 2 × 3.14 × ${p.r} = ${N(vueltaL(p))} cm.`,
    lee: v => `$L = ${T(v.L)}\\ \\text{cm}$`,
    dib(v, K, p, t, mem) {
      const R = p.r * EL.u, cx = EL.x, cy = EL.y - 20, L = v.L, s0 = L * suave(t), a0 = -90, aE = a0 + s0 / p.r * 180 / Math.PI, Cv = vueltaL(p);
      let s = K.c(cx, cy, R, 'fc') + K.l(cx, cy, cx + R, cy, 'lm d') + K.t(cx + R / 2, cy - 5, `${p.r} cm`, 's tm') + K.c(cx, cy, 2.5, 'fk');
      if (s0 > 0.01) {
        s += K.arc(cx, cy, R + 4, a0, a0 + Math.min(aE - a0, 359.9), 'lg gr');
        if (aE - a0 > 360) s += K.arc(cx, cy, R + 9, a0, aE - 360, 'lf gr');
      }
      // Lo que queda suelto sale tangente desde donde va el enrollado.
      const q = XPK.at(cx, cy, R + 4, aE), ta = (aE + 90) * Math.PI / 180, resto = (L - s0) * EL.u;
      if (resto > 0.5 && t > 0) s += `<line class="xl lg" x1="${K.n(q[0])}" y1="${K.n(q[1])}" x2="${K.n(q[0] + resto * Math.cos(ta))}" y2="${K.n(q[1] - resto * Math.sin(ta))}" style="stroke-width:8"/>`;
      if (t >= 1) {
        const bien = casi(L, Cv);
        if (!bien && L < Cv) s += K.arc(cx, cy, R + 4, aE, a0 + 360, 'lf gr') + K.t(cx + R + 30, cy + 4, 'hueco', 'tf', 'start');
        else s += K.t(cx + R + 30, cy + 4, bien ? 'cierra' : 'se monta', bien ? 'to' : 'tf', 'start');
      }
      // La regla y la tira que se corta.
      const y = EL.y + 76;
      if (t === 0) s += `<line class="xl lg" x1="${EL.x}" y1="${EL.y + 64}" x2="${K.n(EL.x + L * EL.u)}" y2="${EL.y + 64}" style="stroke-width:8"/>`;
      s += K.l(EL.x, y, EL.x + 40 * EL.u, y, 'lm');
      for (let c = 0; c <= 40; c++) s += K.l(EL.x + c * EL.u, y, EL.x + c * EL.u, y + (c % 5 ? 3 : 7), 'lm') + (c % 10 || !c ? '' : K.t(EL.x + c * EL.u, y + 20, c, 's tm'));
      s += K.t(EL.x - 6, y + 4, 'cm', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.l(EL.x + r.v.L * EL.u, y - 8, EL.x + r.v.L * EL.u, y + 8, 'lf rastro'); });
      return s;
    },
  });

  // 6 · El molde que se repara: falta la tapa; se pega donde el molde cierre la caja y la tapa quede con su bisagra en la cara de la
  // estrella (la cara que falta tiene cuatro lugares donde cierra, uno por cada arista; solo uno la cuelga de la estrella).
  const RM = { s: 40, cx: 170, cy: 110 };
  const celRM = (p, v) => [...p.fijas, [Math.round(v.c), Math.round(v.r)]];
  const pegada = (p, v) => Math.abs(p.fijas[p.est][0] - v.c) + Math.abs(p.fijas[p.est][1] - v.r) === 1;
  const vale = (p, v) => MOLDE.cierra(celRM(p, v), p.raiz) && pegada(p, v);
  const vecina = (p, v) => !p.fijas.some(q => q[0] === v.c && q[1] === v.r) && p.fijas.some(q => Math.abs(q[0] - v.c) + Math.abs(q[1] - v.r) === 1);
  const camRM = p => camMolde([...p.fijas, p.marco[0], p.marco[1]], p.raiz, RM.s, RM.cx, RM.cy);
  XG.tacto('repara-molde', {
    guia: [['drag', 'Arrastra la tapa a un borde del molde; al comprobar, el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pega la tapa en un borde del molde.', alto: () => 240,
    ini: p => ({ c: p.ini[0], r: p.ini[1] }),
    asas: p => { const M = camRM(p); return [{ k: ['c', 'r'], min: p.marco[0], max: p.marco[1], paso: 1, r: 12, cara: XG.asa.xy, limita: v => vecina(p, v), en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    ok: (v, p) => vale(p, v),
    sol: p => { for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) if (vecina(p, { c, r }) && vale(p, { c, r })) return { c, r }; return { c: 0, r: 0 }; },
    texto: () => 'la tapa pegada a la estrella, en el único borde donde el molde cierra',
    dib(v, K, p, f) {
      const M = camRM(p), cel = celRM(p, v), cierra = MOLDE.cierra(cel, p.raiz), bien = vale(p, v);
      let s = '';
      for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) { if (!vecina(p, { c, r })) continue; const [x, y] = enCelda(M, c, r); s += K.c(x, y, 2.5, 'fM'); }
      const th = Math.PI / 2 * suave(cierra ? f : Math.min(f, 0.7));
      s += dibMolde(K, cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : j === 5 ? (f >= 1 ? (bien ? 'fo' : 'ff') : 'fA') : 'fa', et: j === p.est ? '★' : j === 5 ? 'tapa' : '', tcls: j === p.est ? 'b tg' : 's tc' }));
      if (f >= 1) s += K.t(170, 230, cierra ? (bien ? 'cierra, y la tapa cuelga de la estrella' : 'cierra, pero la tapa no cuelga de la estrella') : 'no cierra: dos caras chocan', bien ? 'to' : 'tf');
      return s;
    },
    aviso: (v, p) => (MOLDE.cierra(celRM(p, v), p.raiz) ? 'El molde cierra, pero la bisagra de la tapa quedó en otra cara: la tapa debe ir pegada a un borde de la estrella.' : pegada(p, v) ? 'La tapa está pegada a la estrella, pero así el molde no cierra: al doblarlo, la tapa cae sobre una cara que ya está.' : 'Así el molde no cierra: al doblarlo, dos caras caen en el mismo lado de la caja.'),
    bien: () => 'Ese es el único borde de la estrella donde la tapa cae en el lado vacío de la caja: el molde cierra y la tapa cuelga de la estrella.',
  });

  // 7 · El dado que rueda (suelta): se elige el número que quedará arriba y, al soltar, el dado rueda de verdad.
  const DD = { C: { yaw: -0.5, pitch: 0.5, s: 46, cx: 120, cy: 118 }, y: 210, x0: 86, dx: 40 };
  const rodar = (et, dir) => (dir === 'adelante' ? { T: et.B, F: et.T, D: et.F, B: et.D, R: et.R, L: et.L } : { T: et.L, R: et.T, D: et.R, L: et.D, F: et.F, B: et.B });
  const etDado = t => ({ T: t.T, F: t.F, R: t.R, D: 7 - t.T, B: 7 - t.F, L: 7 - t.R });
  const arriba = t => { let e = etDado(t); for (let i = 0; i < t.n; i++) e = rodar(e, t.dir); return e.T; };
  const CARAD = [['T', [0, 0, 1], [[-0.5, -0.5, 1], [0.5, -0.5, 1], [0.5, 0.5, 1], [-0.5, 0.5, 1]]], ['D', [0, 0, -1], [[-0.5, -0.5, 0], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0.5, -0.5, 0]]], ['F', [0, -1, 0], [[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, -0.5, 1], [-0.5, -0.5, 1]]], ['B', [0, 1, 0], [[-0.5, 0.5, 0], [-0.5, 0.5, 1], [0.5, 0.5, 1], [0.5, 0.5, 0]]], ['L', [-1, 0, 0], [[-0.5, -0.5, 0], [-0.5, -0.5, 1], [-0.5, 0.5, 1], [-0.5, 0.5, 0]]], ['R', [1, 0, 0], [[0.5, -0.5, 0], [0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, -0.5, 1]]]];
  const dado = (K, t, f, x) => {
    const C = DD.C, n = t.n, fin = f >= 1, w = Math.min(n - 1e-9, f * n), k = fin ? n : Math.floor(w), th = fin ? 0 : suave(w - k) * Math.PI / 2;
    let e = etDado(t); for (let i = 0; i < k; i++) e = rodar(e, t.dir);
    const ad = t.dir === 'adelante';
    const mueve = P => {
      const Q = ad ? [P[0], P[1] - k, P[2]] : [P[0] + k, P[1], P[2]];
      if (ad) { const y0 = -k - 0.5, dy = Q[1] - y0; return [Q[0], y0 + dy * Math.cos(th) - Q[2] * Math.sin(th), dy * Math.sin(th) + Q[2] * Math.cos(th)]; }
      const x0 = k + 0.5, dx = Q[0] - x0; return [x0 + dx * Math.cos(th) + Q[2] * Math.sin(th), Q[1], -dx * Math.sin(th) + Q[2] * Math.cos(th)];
    };
    const giraN = nn => (ad ? [nn[0], nn[1] * Math.cos(th) - nn[2] * Math.sin(th), nn[1] * Math.sin(th) + nn[2] * Math.cos(th)] : [nn[0] * Math.cos(th) + nn[2] * Math.sin(th), nn[1], -nn[0] * Math.sin(th) + nn[2] * Math.cos(th)]);
    const caras = CARAD.filter(([, nn]) => V3.ve(C, giraN(nn))).map(([q, , P]) => ({ p: P.map(mueve), cls: fin && q === 'T' ? (e.T === x ? 'fo' : 'ff') : q === 'T' ? 'fc b' : 'fc', et: String(e[q]) }));
    return V3.pinta(K, C, caras);
  };
  XG.suelta('dado-vuelca', {
    guia: [['drag', 'Lleva la ficha al número que quedará arriba y suelta: el dado rueda.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Elige el número y suelta para que el dado ruede.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 1, cara: (px, py, x) => `<g class="xp-tok"><circle cx="${XPK.n(px)}" cy="${XPK.n(py)}" r="14"/><text x="${XPK.n(px)}" y="${XPK.n(py + 5)}">${x}</text></g>`, en: x => [DD.x0 + (x - 1) * DD.dx, DD.y], de: px => 1 + (px - DD.x0) / DD.dx }),
    meta: t => arriba(t),
    dib(t, x, K, p, f) {
      let s = dado(K, t, f, x);
      const fl = t.dir === 'adelante' ? (t.n > 1 ? `rueda ${t.n} veces hacia ti` : 'rueda una vez hacia ti') : 'rueda una vez a la derecha';
      s += K.t(326, 26, fl, 's ta', 'end');
      for (let n = 1; n <= 6; n++) s += K.r(DD.x0 + (n - 1) * DD.dx - 15, DD.y - 15, 30, 30, 'fc', 7) + K.t(DD.x0 + (n - 1) * DD.dx, DD.y + 5, n, 's tm');
      return s + K.t(DD.x0 - 22, DD.y + 5, 'arriba:', 's tm', 'end');
    },
    falla: (t, x) => { const e = etDado(t), ad = t.dir === 'adelante'; return x === (ad ? e.F : e.R) ? 'Ese número estaba a la vista y se va hacia donde rueda el dado: arriba sube la cara del lado contrario.' : x === (ad ? e.R : e.F) ? 'Esa cara está de lado: al rodar en esa dirección no se mueve de su sitio. Arriba sube la cara del lado contrario.' : 'Arriba no queda ese: piensa qué cara viene desde el lado contrario al que rueda; las opuestas suman 7.'; },
    cuenta: t => `$\\text{arriba: } ${arriba(t)}$`,
  });

  // ───────────────────────────── Lección 3 · radar y coordenadas ─────────────────────────────

  // 1 · El radar (ensayo): el barco da vueltas alrededor de la isla; se fija el ángulo y la distancia de la sonda para que llegue
  // al mismo tiempo que el barco. La estela dice cuánto avanza el barco en un minuto.
  const RD = { x: 170, y: 140, u: 13, rim: 124 };
  const metaR = p => ({ g: (p.g0 + p.w * p.min) % 360, r: p.r0 });
  const barco = (K, x, y, g, cls) => K.p([[-9, -4], [7, -4], [11, 0], [7, 4], [-9, 4]].map(q => gira(q, [0, 0], g + 90)).map(([a, b]) => [x + a, y - b]), cls);
  XG.ensayo('radar-barco', {
    guia: [['turn', 'Gira el rayo desde el borde, corre la sonda sobre él y toca ▶ para lanzarla.', {}]],
    pie: 'Fija el ángulo y la distancia de la sonda del radar.', alto: () => 290, ms: 2600, vive: true,
    ini: () => ({ g: 0, r: 2 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(RD.x, RD.y, RD.rim, v.g), de: (x, y) => vuelta(ang(x, y, RD.x, RD.y)) },
      { k: 'r', min: 1, max: 7, paso: 1, cara: XG.asa.punto, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
    ],
    logra: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r ? 'La sonda y el barco llegaron juntos.' : v.g === m.g ? 'Buen rumbo, pero la sonda no cayó en el anillo del barco.' : 'Cuando la sonda llegó, el barco estaba en otro lugar.'; },
    sol: p => metaR(p), texto: p => { const m = metaR(p); return `${m.r} anillos a ${m.g}°`; },
    aviso: () => 'El barco no cambia de anillo: solo cambia su ángulo. Mira cuánto avanzó entre las marcas de la estela y súmale eso por cada minuto que tarda la sonda.',
    bien: (v, p) => `En ${p.min} minutos el barco avanza ${p.w * p.min}°: de ${p.g0}° pasa a ${metaR(p).g}°, siempre en el anillo ${p.r0}.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      const { x, y, u } = RD;
      let s = K.c(x, y, 8 * u + 6, 'fc');
      for (let r = 1; r <= 8; r++) s += K.arc(x, y, r * u, 0, 359.95, r % 2 ? 'lr' : 'lm');
      for (let g = 0; g < 360; g += 30) { const a = XPK.at(x, y, 8 * u + 6, g), b = XPK.at(x, y, 8 * u - 2, g), q = XPK.at(x, y, 8 * u + 18, g); s += K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(q[0], q[1] + 4, `${g}°`, 's tm'); }
      // El barrido que gira solo.
      if (t === 0 && mem.reloj) { const b = (mem.reloj * 50) % 360; s += `<g opacity=".28">${K.sec(x, y, 8 * u, b - 24, b, 'fo')}</g>`; }
      // El barco: estela de los minutos anteriores y su lugar.
      const gb = p.g0 + p.w * p.min * suave(t), P = XPK.at(x, y, p.r0 * u, gb);
      [2, 1].forEach(k => { const q = XPK.at(x, y, p.r0 * u, p.g0 - p.w * k); s += K.c(q[0], q[1], 3.5, k === 2 ? 'fM rastro' : 'fM'); });
      s += K.arc(x, y, p.r0 * u, p.g0 - 2 * p.w, gb, 'lm d');
      mem.rastros.forEach(r => { const q = XPK.at(x, y, r.v.r * u, r.v.g); s += K.l(q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, 'lf rastro') + K.l(q[0] - 6, q[1] + 6, q[0] + 6, q[1] - 6, 'lf rastro'); });
      const m = metaR(p), bien = v.g === m.g && v.r === m.r;
      s += barco(K, P[0], P[1], gb, t >= 1 && bien ? 'fo' : 'fG');
      // El rayo y la sonda.
      const R = XPK.at(x, y, 8 * u, v.g), S = XPK.at(x, y, v.r * u * suave(t), v.g), D = XPK.at(x, y, v.r * u, v.g);
      s += K.l(x, y, R[0], R[1], 'la') + K.c(x, y, 4, 'fk');
      if (t > 0) s += K.c(S[0], S[1], 5, t >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
      if (t >= 1 && !bien) s += K.c(D[0], D[1], 9, 'fn d');
      return s;
    },
  });

  // 2 · La estaca del cuadrado: con A y B ya clavadas, se ponen C y D para cerrar una cerca cuadrada hacia el lago.
  const GQ = plano({ x0: 0, x1: 7, y0: -2, y1: 7, u: 22, ox: 93, oy: 214 });
  const esqCD = p => { const [a, b] = p.A, [c, d] = p.B, wx = c - a, wy = d - b; return { cx: c - wy, cy: d + wx, dx: a - wy, dy: b + wx }; };
  XG.tacto('estaca-cuadrada', {
    guia: [['drag', 'Arrastra las estacas C y D hasta cerrar la cerca; al comprobar, se miden lados y esquinas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava las estacas C y D.', alto: () => 264,
    ini: p => ({ cx: p.ini[0], cy: p.ini[1], dx: p.ini[2], dy: p.ini[3] }),
    asas: () => [
      { k: ['cx', 'cy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.cx), GQ.Y(v.cy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
      { k: ['dx', 'dy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.dx), GQ.Y(v.dy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
    ],
    ok: (v, p) => { const m = esqCD(p); return v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy; },
    sol: p => esqCD(p), texto: p => { const m = esqCD(p); return `C en (${m.cx}, ${m.cy}) y D en (${m.dx}, ${m.dy})`; },
    vivo: v => `$C(${T(v.cx)}, ${T(v.cy)})\\quad D(${T(v.dx)}, ${T(v.dy)})$`,
    dib(v, K, p, f) {
      let s = K.r(GQ.X(0), 4, 7 * GQ.u, 16, 'fa', 8) + K.t(GQ.X(3.5), 16, 'lago', 's ta') + red(K, GQ);
      const Q = [p.A, p.B, [v.cx, v.cy], [v.dx, v.dy]], S = pts(GQ, Q), m = esqCD(p), bien = v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy;
      s += K.p(S, f >= 1 ? (bien ? 'fo' : 'ff') : 'fn') + K.pl([...S, S[0]], 'lg d');
      ['A', 'B'].forEach((e, i) => { s += K.c(S[i][0], S[i][1], 6, 'fG') + K.t(S[i][0] + (i ? 10 : -10), S[i][1] + 16, e, 'b tg'); });
      s += K.t(S[2][0] + 14, S[2][1] - 8, 'C', 'b ta') + K.t(S[3][0] - 14, S[3][1] - 8, 'D', 'b ta');
      if (f > 0) {
        let r = '';
        for (let i = 0; i < 4; i++) { const P = Q[i], Q2 = Q[(i + 1) % 4], L2 = (Q2[0] - P[0]) ** 2 + (Q2[1] - P[1]) ** 2; r += K.t((S[i][0] + S[(i + 1) % 4][0]) / 2 + 8, (S[i][1] + S[(i + 1) % 4][1]) / 2 - 6, `√${L2}`, 's tm', 'start'); }
        s += K.f(f, r);
      }
      return s;
    },
    aviso: () => 'Gira la flecha de A a B un cuarto de vuelta, contra el reloj: lo que avanzaba a la derecha ahora sube y lo que subía ahora va a la izquierda. Esa flecha lleva de B a C y de A a D.',
    bien: (v, p) => { const [a, b] = p.A, [c, d] = p.B; return `De A a B se avanza (${N(c - a)}, ${N(d - b)}); girada un cuarto de vuelta queda (${N(-(d - b))}, ${N(c - a)}): los cuatro lados miden √${(c - a) ** 2 + (d - b) ** 2} y las esquinas son rectas.`; },
  });

  // 3 · El contraejemplo del radio: alguien dice que a cierta distancia del origen solo están los puntos sobre los ejes; se
  // arrastra un punto que le lleve la contraria. Al comprobar, el compás traza todos los que están a esa distancia.
  const GR = plano({ x0: -10, x1: 10, y0: -10, y1: 10, u: 11, ox: 170, oy: 122 });
  XG.tacto('otro-radio', {
    guia: [['drag', 'Arrastra el punto; al comprobar, el compás traza todos los que están a esa distancia.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto por la cuadrícula.', alto: () => 246,
    ini: p => ({ x: p.d, y: 0 }),
    asas: () => [{ k: ['x', 'y'], min: [GR.x0, GR.y0], max: [GR.x1, GR.y1], paso: 1, cara: XG.asa.xy, en: v => [GR.X(v.x), GR.Y(v.y)], de: (x, y) => [GR.gx(x), GR.gy(y)] }],
    ok: (v, p) => v.x !== 0 && v.y !== 0 && v.x * v.x + v.y * v.y === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo (${p.sol[0]}, ${p.sol[1]})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, f) {
      let s = red(K, GR);
      const P = [GR.X(v.x), GR.Y(v.y)], O = [GR.X(0), GR.Y(0)], d2 = v.x * v.x + v.y * v.y, bien = v.x !== 0 && v.y !== 0 && d2 === p.d * p.d;
      s += K.l(O[0], O[1], P[0], P[1], 'la d') + K.c(O[0], O[1], 4, 'fk');
      if (f > 0) s += K.f(f, K.arc(O[0], O[1], p.d * GR.u * Math.min(1, f * 1.2), 0, 359.95, 'lg gr') + K.pl([O, [P[0], O[1]], P], 'lm d') + K.t(P[0] + 10, P[1] - 10, `√${N(d2)}`, bien ? 'to' : 'tf', 'start'));
      return s + K.c(P[0], P[1], 5, f >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Ese punto está sobre un eje: es justo de los que él ya nombró. Busca uno que no esté sobre los ejes.' : `Ese punto está a √${v.x * v.x + v.y * v.y} del origen; para estar a ${p.d}, los cuadrados de sus dos coordenadas deben sumar ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: ese punto está a ${p.d} del origen y no está sobre los ejes. La afirmación era falsa.`,
  });

  // 4 · El dron atado al rincón: el cable debe quedar tenso y el dron, sobre la línea pintada del piso. Una asa mueve su sombra en
  // el piso y la otra, su altura.
  const DR = { ox: 170, oy: 124, u: 12 };
  const iso3 = (x, y, z) => [DR.ox + (x - y) * DR.u * 0.866, DR.oy + (x + y) * DR.u * 0.4 - z * DR.u];
  XG.tacto('dron-rincon', {
    guia: [['drag', 'Mueve la sombra del dron en el piso y súbelo con la otra asa; al comprobar, el cable se tensa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el dron: su sombra y su altura.', alto: () => 262,
    ini: () => ({ x: 2, y: 4, z: 6 }),
    asas: p => [
      { k: ['x', 'y'], min: [0, 0], max: [p.lado, p.lado], paso: 1, r: 11, cara: XG.asa.xy, en: v => iso3(v.x, v.y, 0), de: (sx, sy) => { const a = (sx - DR.ox) / (DR.u * 0.866), b = (sy - DR.oy) / (DR.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
      { k: 'z', min: 1, max: p.alto, paso: 1, r: 11, cara: XG.asa.v, en: v => iso3(v.x, v.y, v.z), de: (sx, sy, v) => (iso3(v.x, v.y, 0)[1] - sy) / DR.u },
    ],
    ok: (v, p) => v.x === v.y && v.x * v.x + v.y * v.y + v.z * v.z === p.cable * p.cable,
    sol: p => ({ x: p.sol[0], y: p.sol[1], z: p.sol[2] }), texto: p => `el dron en (${p.sol.join(', ')})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)}, ${T(v.z)})$`,
    dib(v, K, p, f) {
      const L = p.lado, Hh = p.alto, P = iso3;
      let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc') + K.p([P(0, 0, 0), P(0, 0, Hh), P(0, L, Hh), P(0, L, 0)], 'fa') + K.p([P(0, 0, 0), P(0, 0, Hh), P(L, 0, Hh), P(L, 0, 0)], 'fa');
      for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
      const E = P(L, L, 0);
      s += K.l(...P(0, 0, 0), ...E, 'lg gr') + K.t(E[0], E[1] + 18, 'línea pintada', 's tg');
      const D = P(v.x, v.y, Math.max(1, v.z)), Sh = P(v.x, v.y, 0), O = P(0, 0, 0), c2 = v.x * v.x + v.y * v.y + v.z * v.z, bien = v.x === v.y && c2 === p.cable * p.cable;
      s += `<ellipse class="xf fM" cx="${K.n(Sh[0])}" cy="${K.n(Sh[1])}" rx="9" ry="4"/>` + K.l(Sh[0], Sh[1], D[0], D[1], 'lm d');
      s += K.c(O[0], O[1], 4, 'fk') + K.t(O[0], O[1] - 8, 'rincón', 's tm');
      if (f > 0) s += K.f(f, K.l(O[0], O[1], D[0], D[1], bien ? 'lo gr' : 'lf gr') + K.t((O[0] + D[0]) / 2 - 10, (O[1] + D[1]) / 2, `√${c2}`, bien ? 'to' : 'tf', 'end'));
      else { const M = [(O[0] + D[0]) / 2, Math.max(O[1], D[1]) + 26]; s += `<path class="xl lm d" d="M${K.n(O[0])} ${K.n(O[1])} Q${K.n(M[0])} ${K.n(M[1])} ${K.n(D[0])} ${K.n(D[1])}"/>`; }
      s += K.r(D[0] - 12, D[1] - 4, 24, 8, 'fA', 4) + K.l(D[0] - 15, D[1] - 7, D[0] - 5, D[1] - 7, 'la') + K.l(D[0] + 5, D[1] - 7, D[0] + 15, D[1] - 7, 'la');
      return s;
    },
    aviso: (v, p) => (v.x !== v.y ? 'El dron debe ir sobre la línea pintada: ahí sus dos coordenadas del piso son iguales.' : `En (${v.x}, ${v.y}, ${v.z}) el cable mediría √${v.x * v.x + v.y * v.y + v.z * v.z}: para medir ${p.cable}, los tres cuadrados deben sumar ${p.cable * p.cable}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} + ${v.z * v.z} = ${p.cable * p.cable}: el cable de ${p.cable} m queda tenso y el dron vuela sobre la línea.`,
  });

  // 5 · La antena entre dos pueblos (ensayo): se pone la antena en la carretera y, al lanzar, la señal sale en ondas; debe llegar a
  // los dos pueblos al mismo tiempo.
  const GA = plano({ x0: 0, x1: 10, y0: 0, y1: 7, u: 26, ox: 40, oy: 216 });
  const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
  XG.ensayo('antena-pueblos', {
    guia: [['drag', 'Corre la antena por la carretera y toca ▶: la señal sale en ondas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la antena en la carretera y enciéndela.', alto: () => 250, ms: 2400, lanza: () => [44, 22],
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 9, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [GA.X(v.x), GA.Y(0)], de: x => GA.gx(x) }],
    logra: (v, p) => casi(dist([v.x, 0], p.A) ** 2, dist([v.x, 0], p.B) ** 2),
    resultado: (v, p) => { const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B); return casi(a * a, b * b) ? 'La señal llegó a los dos pueblos al mismo tiempo.' : `La señal llegó primero a ${a < b ? 'A' : 'B'}: ese pueblo quedó más cerca.`; },
    sol: p => ({ x: p.sol }), texto: p => `la antena en (${N(p.sol)}, 0)`,
    aviso: () => 'La antena debe quedar igual de lejos de A y de B. Con Pitágoras, cada distancia sale de lo que se avanza de lado y de lo que se sube.',
    bien: (v, p) => `Desde (${N(v.x)}, 0): ${N((v.x - p.A[0]) ** 2)} + ${p.A[1] ** 2} = ${N((v.x - p.B[0]) ** 2)} + ${p.B[1] ** 2}, y las dos distancias son iguales.`,
    lee: (v, p) => `$\\sqrt{${T((v.x - p.A[0]) ** 2 + p.A[1] ** 2)}}\\ \\text{y}\\ \\sqrt{${T((v.x - p.B[0]) ** 2 + p.B[1] ** 2)}}$`,
    dib(v, K, p, t, mem) {
      let s = red(K, GA) + K.r(GA.X(0) - 6, GA.Y(0) - 5, 10 * GA.u + 12, 10, 'fz', 4) + K.t(GA.X(10), GA.Y(0) + 22, 'carretera', 's tm', 'end');
      const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B), R = Math.max(a, b) * 1.08 * suave(t), Q = [GA.X(v.x), GA.Y(0)];
      mem.rastros.forEach(r => { s += K.l(GA.X(r.v.x), GA.Y(0) - 10, GA.X(r.v.x), GA.Y(0) + 10, 'lf rastro'); });
      if (t > 0) for (let k = 0; k < 3; k++) { const rr = R - k * 0.9; if (rr > 0.1) s += K.arc(Q[0], Q[1], rr * GA.u, 0, 180, k ? 'lr' : 'lg'); }
      [['A', p.A, a], ['B', p.B, b]].forEach(([e, P, d]) => {
        const S = [GA.X(P[0]), GA.Y(P[1])], luz = t > 0 && R >= d - 1e-9;
        s += K.p([[S[0] - 10, S[1] + 8], [S[0] + 10, S[1] + 8], [S[0] + 10, S[1] - 3], [S[0], S[1] - 11], [S[0] - 10, S[1] - 3]], luz ? 'fG' : 'fc') + K.t(S[0] + 15, S[1] + 4, e, 'b', 'start');
        if (t >= 1) s += K.l(Q[0], Q[1], S[0], S[1], 'lm d') + K.t((Q[0] + S[0]) / 2 + 6, (Q[1] + S[1]) / 2, `√${N(d * d)}`, casi(a * a, b * b) ? 's to' : 's tf', 'start');
      });
      return s + K.l(Q[0], Q[1], Q[0], Q[1] - 22, 'la gr') + K.c(Q[0], Q[1] - 24, 4, 'fA');
    },
  });

  // 6 · El regreso en la niebla (ensayo): el puerto no se ve; con la bitácora del viaje de ida se fija el rumbo y la distancia del
  // regreso. Al lanzar, el barco navega y la niebla se abre.
  const NB = { x: 170, y: 136, u: 13, ring: 30 };
  const metaN = p => ({ g: (p.g0 + 180) % 360, r: p.r0 });
  const puerto = p => XPK.at(NB.x, NB.y, p.r0 * NB.u, (p.g0 + 180) % 360);
  XG.ensayo('niebla-puerto', {
    guia: [['turn', 'Gira el rumbo en la rosa, corre la distancia y toca ▶: el barco navega en la niebla.', {}]],
    pie: 'Fija el rumbo y la distancia del regreso.', alto: () => 270, ms: 2400, vive: true,
    ini: () => ({ g: 0, r: 4 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, en: v => XPK.at(NB.x, NB.y, NB.ring, v.g), de: (x, y) => vuelta(ang(x, y, NB.x, NB.y)) },
      { k: 'r', min: 4, max: 9, paso: 1, cara: XG.asa.xy, en: v => XPK.at(NB.x, NB.y, v.r * NB.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - NB.x) * Math.cos(a) - (y - NB.y) * Math.sin(a)) / NB.u; } },
    ],
    logra: (v, p) => { const m = metaN(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const E = XPK.at(NB.x, NB.y, v.r * NB.u, v.g), P = puerto(p), d = Math.hypot(E[0] - P[0], E[1] - P[1]) / NB.u; return d < 1e-6 ? 'Llegó al puerto: la niebla se abrió sobre el faro.' : `El barco quedó a ${N(Math.round(d * 10) / 10)} millas del puerto.`; },
    sol: p => metaN(p), texto: p => { const m = metaN(p); return `${m.r} millas a ${m.g}°`; },
    aviso: () => 'Para volver se hace el mismo viaje al revés: la misma distancia y el rumbo opuesto, que es media vuelta (180°) más.',
    bien: (v, p) => `${p.g0}° + 180° = ${metaN(p).g}°: misma distancia, rumbo opuesto, y el barco vuelve al puerto.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      let s = '';
      const E = XPK.at(NB.x, NB.y, v.r * NB.u * suave(t), v.g), Pt = puerto(p), m = metaN(p), bien = v.g === m.g && v.r === m.r, r = mem.reloj || 0;
      mem.rastros.forEach(q => { const F = XPK.at(NB.x, NB.y, q.v.r * NB.u, q.v.g); s += K.l(NB.x, NB.y, F[0], F[1], 'lm d rastro') + K.c(F[0], F[1], 4, 'fM rastro'); });
      if (t >= 1) s += K.c(Pt[0], Pt[1], 16, bien ? 'fo' : 'fg') + K.p([[Pt[0] - 4, Pt[1] + 8], [Pt[0] + 4, Pt[1] + 8], [Pt[0] + 2, Pt[1] - 10], [Pt[0] - 2, Pt[1] - 10]], 'fG') + K.t(Pt[0] + 20, Pt[1] + 4, 'puerto', 's tg', 'start');
      // La niebla, que se mueve sola.
      let n = '';
      [[40, 70, 70], [270, 90, 80], [110, 220, 80], [280, 230, 70], [200, 170, 60], [60, 170, 50]].forEach(([x, y, w], k) => { n += `<ellipse class="xf fc sn" cx="${K.n(x + Math.sin(r * 0.4 + k) * 8)}" cy="${y}" rx="${w}" ry="${K.n(w * 0.42)}"/>`; });
      s += `<g opacity=".62">${n}</g>`;
      if (t > 0) s += K.l(NB.x, NB.y, E[0], E[1], 'la gr');
      // La rosa del rumbo alrededor del barco.
      s += K.arc(NB.x, NB.y, NB.ring, 0, 359.95, 'lm');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(NB.x, NB.y, NB.ring + 4, g), b = XPK.at(NB.x, NB.y, NB.ring - 3, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      const z = XPK.at(NB.x, NB.y, NB.ring + 10, 0); s += K.t(z[0], z[1] - 6, '0°', 's tm', 'start');
      if (t === 0) { const R2 = XPK.at(NB.x, NB.y, v.r * NB.u, v.g); s += K.l(NB.x, NB.y, R2[0], R2[1], 'la d'); }
      s += barco(K, E[0], E[1], v.g - 90, 'fG');
      s += K.r(8, 6, 216, 36, 'fc', 8) + K.t(16, 21, 'bitácora de la ida:', 's tm', 'start') + K.t(16, 36, `${p.r0} millas a ${p.g0}° desde el puerto`, 's ta', 'start');
      return s;
    },
  });

  // 7 · El faro (suelta): el bote pide ayuda desde un punto del plano; se apunta el haz y, al soltar, el faro barre hasta ahí.
  const GF = plano({ x0: -6, x1: 6, y0: -6, y1: 6, u: 16, ox: 170, oy: 120 });
  const angF = t => (Math.atan2(t.y, t.x) * 180 / Math.PI + 360) % 360;
  XG.suelta('haz-del-faro', {
    guia: [['turn', 'Gira el haz del faro hacia el bote y suelta: el faro barre hasta ahí.', {}]],
    alto: 236, ms: 1600, pie: 'Apunta el haz del faro y suelta.',
    asa: () => ({ min: 0, max: 345, paso: 15, ini: 0, cara: XG.asa.xy, en: x => XPK.at(GF.ox, GF.oy, 76, x), de: (px, py) => vuelta(ang(px, py, GF.ox, GF.oy)) }),
    meta: t => Math.round(angF(t)),
    dib(t, x, K, p, f) {
      let s = red(K, GF);
      const a = x * suave(f), B = [GF.X(t.x), GF.Y(t.y)], ga = Math.round(angF(t)), H = XPK.at(GF.ox, GF.oy, 104, a);
      s += `<g opacity=".45">${K.sec(GF.ox, GF.oy, 104, a - 7, a + 7, 'fg')}</g>` + K.l(GF.ox, GF.oy, H[0], H[1], 'lg');
      const visto = f > 0 && Math.abs(((a - ga) % 360 + 540) % 360 - 180) < 8;
      if (visto || f >= 1) s += barco(K, B[0], B[1], 0, f >= 1 ? (x === ga ? 'fo' : 'fF') : 'fG');
      s += K.r(GF.ox - 6, GF.oy - 6, 12, 12, 'fk', 2) + K.c(GF.ox, GF.oy - 9, 4, 'fG');
      return s;
    },
    falla: (t, x) => { const cuad = g => Math.floor((((g % 360) + 360) % 360) / 90); return cuad(x) !== cuad(Math.round(angF(t))) ? 'El haz apuntó a otro cuadrante: mira los signos de x y de y para saber hacia dónde está el bote.' : 'El cuadrante va bien, pero el ángulo no: compara cuánto se va de lado con cuánto sube o baja.'; },
    cuenta: t => `$(${t.x}, ${t.y})\\ \\to\\ ${Math.round(angF(t))}^\\circ$`,
  });

  return { N, mismo, gira, refleja, MOLDE, V3, minimo };
})();
;
//#archivo js/games/ma-frecuencias.js
// Preicfes · Matemáticas · mundo icf-ma-frecuencias: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes, uno por lección: la jornada electoral del colegio (urnas, papeletas, torniquete), la pista de atletismo
// (cronómetros, histogramas de tiempos y la línea de las semanas) y la sala de redacción del periódico escolar (gráficas que
// engañan y se reparan). La escena nunca escribe la respuesta mientras se arma.
const MAFR = (() => {
  const n2 = x => Math.round(x * 100) / 100;
  const N = x => String(n2(x)).replace('-', '−');
  const suma = a => a.reduce((x, y) => x + y, 0);
  const rx = (r, v) => r.x0 + (v - r.min) / (r.max - r.min) * (r.x1 - r.x0);
  const dx = (r, px) => r.min + (px - r.x0) / (r.x1 - r.x0) * (r.max - r.min);
  const riel = (K, r, et) => {
    let s = K.l(r.x0, r.y, r.x1, r.y, 'lm gr');
    const k = Math.round((r.max - r.min) / (r.paso || 1));
    if (k <= 45) for (let i = 0; i <= k; i++) { const x = r.x0 + i / k * (r.x1 - r.x0); s += K.l(x, r.y - 3, x, r.y + 3, 'lm'); }
    return s + (et ? K.t(14, r.y - 9, et, 's tm', 'start') : '');
  };
  const asaRiel = (k, r, extra = {}) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => dx(r, x), ...extra });
  const COL = ['fa', 'fg', 'ff'], TCOL = ['ta', 'tg', 'tf'];
  const pap = (K, x, y, cls, w = 14, h = 9) => K.r(x - w / 2, y - h / 2, w, h, cls, 2) + K.l(x - w / 2 + 3, y, x + w / 2 - 3, y, 'lm');
  const mezcla = (n, semilla = 7) => {
    const a = Array.from({ length: n }, (_, i) => i);
    let s = semilla;
    for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ease = t => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const persona = (K, x, y, cls) => K.c(x, y - 9, 3.6, cls) + K.r(x - 4, y - 5, 8, 6, cls, 2);
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 's to' : 's tf');

  // ═════════════ Lección 1 · la jornada electoral ═════════════

  // 1 · El escrutinio (ensayo, construye con condiciones: suma 100 %). La urna de vidrio deja ver las papeletas de tres
  // colores; se corta la barra del 100 % en tres pedazos y se abre la urna: cada papeleta vuela a su pedazo. Si el pedazo
  // es pequeño, las papeletas no caben; si es grande, sobra espacio. No se dice cuántas son de cada color.
  const EU = { x0: 30, x1: 310, y: 158, h: 26, ry: 214 };
  const euUrna = i => [40 + (i % 7) * 19, 44 + Math.floor(i / 7) * 15];
  const euPaso = p => 100 / suma(p.k);
  XG.ensayo('escrutinio-urna', {
    guia: [['drag', 'Corre los dos cortes de la barra y toca ▶: la urna se abre y cada papeleta vuela a su pedazo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la barra del cien por ciento en tres pedazos y abre la urna.', alto: () => 250, ms: 2600,
    lanza: () => [316, 26],
    ini: () => ({ a: 0, b: 100 }),
    asas: p => { const r = { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }; return ['a', 'b'].map(k => asaRiel(k, r, { limita: v => v.a <= v.b })); },
    logra: (v, p) => v.a === p.k[0] * euPaso(p) && v.b === (p.k[0] + p.k[1]) * euPaso(p),
    resultado: (v, p) => {
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x / euPaso(p))), d = p.k.map((k, i) => cap[i] - k);
      if (d.every(x => x === 0)) return 'Cada papeleta cayó en su pedazo: los tres cuadran.';
      return d.map((x, i) => `${p.nom[i]}: ${x === 0 ? 'cuadra' : x > 0 ? `sobró sitio para ${x}` : `no cupieron ${-x}`}`).join('. ') + '.';
    },
    sol: p => ({ a: p.k[0] * euPaso(p), b: (p.k[0] + p.k[1]) * euPaso(p) }),
    texto: p => `cortes en ${p.k[0] * euPaso(p)} % y ${(p.k[0] + p.k[1]) * euPaso(p)} %`,
    aviso: (v, p) => `Son ${suma(p.k)} papeletas y la barra entera es el 100 %: cada papeleta ocupa 100 ÷ ${suma(p.k)} = ${euPaso(p)} %. Cuenta las de cada color antes de cortar.`,
    bien: (v, p) => `${p.k.map((k, i) => `${p.nom[i]}: ${k} de ${suma(p.k)} = ${k * euPaso(p)} %`).join('; ')}. Juntos, 100 %.`,
    lee: v => `$${v.a}\\,\\% + ${v.b - v.a}\\,\\% + ${100 - v.b}\\,\\% = 100\\,\\%$`,
    dib(v, K, p, t, mem) {
      const U = suma(p.k), w = (EU.x1 - EU.x0) / U, X = q => EU.x0 + q / 100 * (EU.x1 - EU.x0);
      const orden = mezcla(U, 11), color = [];
      p.k.forEach((k, i) => { for (let j = 0; j < k; j++) color.push(i); });
      let s = K.r(26, 30, 146, 80, 'fc', 8) + K.r(76, 26, 46, 6, 'fk', 2) + K.t(99, 124, 'la urna', 's tm');
      p.nom.forEach((nm, i) => { s += pap(K, 200, 52 + i * 24, COL[i]) + K.t(214, 56 + i * 24, nm, 's', 'start'); });
      const cortes = [0, v.a, v.b, 100];
      s += K.t(EU.x0, EU.y - 8, '0 %', 's tm', 'start') + K.t(EU.x1, EU.y - 8, '100 %', 's tm', 'end');
      for (let i = 0; i < 3; i++) {
        const x1 = X(cortes[i]), x2 = X(cortes[i + 1]);
        s += K.r(x1, EU.y, x2 - x1, EU.h, COL[i], 2);
        if (x2 - x1 > 40 && t === 0) s += K.t((x1 + x2) / 2, EU.y + 17, p.nom[i], 's');
      }
      for (let q = 0; q <= U; q++) s += K.l(EU.x0 + q * w, EU.y + EU.h, EU.x0 + q * w, EU.y + EU.h + 3, 'lm');
      (mem.rastros || []).forEach(r => { [r.v.a, r.v.b].forEach(c => { s += K.l(X(c), EU.y - 6, X(c), EU.y, 'lf rastro'); }); });
      if (t === 0) s += riel(K, { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }) + K.l(X(v.a), EU.y + EU.h, X(v.a), EU.ry - 12, 'lm d') + K.l(X(v.b), EU.y + EU.h, X(v.b), EU.ry - 12, 'lm d');
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x * U / 100)), cuenta = [0, 0, 0];
      const destino = orden.map(oi => {
        const c = color[oi], j = cuenta[c]++;
        if (j < cap[c]) return { c, x: X(cortes[c]) + (j + 0.5) * w, y: EU.y + EU.h / 2, ok: true };
        return { c, x: X(cortes[c + 1]) - w / 2, y: EU.y - 14 - (j - cap[c]) * 10, ok: false };
      });
      orden.forEach((oi, gi) => {
        const [ux, uy] = euUrna(gi), d = destino[gi], u = ease((t - gi / U * 0.72) / 0.28);
        const x = ux + (d.x - ux) * u, y = uy + (d.y - uy) * u - Math.sin(Math.PI * u) * 34;
        s += pap(K, x, y, u >= 1 && !d.ok ? 'mal' : COL[d.c], u > 0 ? Math.min(14, w - 1.5) : 14);
      });
      if (t >= 1) {
        for (let i = 0; i < 3; i++) {
          const x1 = X(cortes[i]), x2 = X(cortes[i + 1]), dd = cap[i] - p.k[i];
          for (let j = p.k[i]; j < cap[i]; j++) s += K.r(x1 + j * w + 1, EU.y + 2, w - 2, EU.h - 4, 'fc d', 2);
          if (x2 - x1 > 14 || dd) s += K.t(Math.max(EU.x0 + 8, Math.min(EU.x1 - 8, (x1 + x2) / 2)), EU.y + EU.h + 18, dd === 0 ? '✓' : dd > 0 ? `+${dd}` : `−${-dd}`, dd === 0 ? 's to' : 's tf');
        }
      }
      return s;
    },
  });

  // 2 · Arma la encuesta (tacto, construye con condiciones): cuatro columnas de personas; las condiciones del enunciado
  // («como máximo», «el doble», «más de») solo se revisan al comprobar.
  const AE = { y0: 220, dy: 13, x: i => 70 + i * 67 };
  const aeCumple = (r, F) => (r[0] === 'suma' ? suma(r[1].map(i => F[i])) === r[2] : F[r[1][0]] === 2 * F[r[1][1]]);
  XG.tacto('arma-encuesta', {
    guia: [['drag', 'Sube o baja cada columna de personas; las condiciones se revisan al comprobar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las cuatro columnas de la encuesta.', alto: () => 250,
    ini: () => ({ f0: 0, f1: 0, f2: 0, f3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `f${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [AE.x(i), AE.y0 - v[`f${i}`] * AE.dy - 14], de: (x, y) => (AE.y0 - 14 - y) / AE.dy })),
    ok: (v, p) => p.f.every((f, i) => v[`f${i}`] === f),
    sol: p => Object.fromEntries(p.f.map((f, i) => [`f${i}`, f])),
    texto: p => p.f.map((f, i) => `${p.val[i]}: ${f}`).join(', '),
    aviso: (v, p) => {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      for (const r of p.reglas) if (!aeCumple(r, F)) return r[0] === 'suma' ? `«${r[3]}» pide ${r[2]} personas y tus columnas dan ${suma(r[1].map(i => F[i]))}.` : `«${r[2]}»: revisa esas dos columnas.`;
      return `En la gráfica hay ${suma(F)} personas y la encuesta fue a ${p.n}.`;
    },
    bien: (v, p) => `${p.f.map((f, i) => `${p.val[i]}: ${f}`).join(' · ')}. Cumple todas las condiciones y suma ${p.n}.`,
    vivo: v => `En la gráfica hay ${v.f0 + v.f1 + v.f2 + v.f3} personas.`,
    lee: v => `$${v.f0} + ${v.f1} + ${v.f2} + ${v.f3} = ${v.f0 + v.f1 + v.f2 + v.f3}$`,
    dib(v, K, p, f) {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      let s = K.t(170, 22, p.titulo, 's tm') + K.l(30, AE.y0 + 2, 310, AE.y0 + 2, 'lm');
      F.forEach((h, i) => {
        for (let j = 0; j < h; j++) s += persona(K, AE.x(i), AE.y0 - j * AE.dy, 'fa');
        s += K.t(AE.x(i), AE.y0 + 18, p.val[i], 's tm') + K.t(AE.x(i) + 22, AE.y0 - h * AE.dy - 4, h, 's ta', 'start');
      });
      if (f > 0) {
        const lin = p.reglas.map(r => [aeCumple(r, F), r[0] === 'suma' ? r[3] : r[2]]);
        lin.push([suma(F) === p.n, `en total, ${p.n}`]);
        s += K.f(f, K.r(14, 32, 312, 16 * lin.length + 6, 'fc', 6) + lin.map(([ok, t], i) => marca(K, 26, 47 + i * 16, ok) + K.t(38, 47 + i * 16, t, 's', 'start')).join(''));
      }
      return s;
    },
  });

  // 3 · El voto tardío (ensayo, predice y mira): ya se contaron unos votos y llegan más para un solo candidato. Antes de
  // echarlos, se mueven las agujas de dos medidores a los porcentajes que quedarán. Al correr, cada aguja se convierte en
  // papeletas (su parte del total nuevo) y se pone junto a la urna real: si no coinciden, se ve.
  const VT = { g: [[92, 178], [248, 178]], r: 56 };
  const vtPunto = (i, val) => { const a = (180 - 1.8 * val) * Math.PI / 180, [cx, cy] = VT.g[i]; return [cx + VT.r * Math.cos(a), cy - VT.r * Math.sin(a)]; };
  const vtVal = (i, x, y) => { const [cx, cy] = VT.g[i]; let a = Math.atan2(cy - y, x - cx) * 180 / Math.PI; if (a < -90) a = 180; a = Math.max(0, Math.min(180, a)); return (180 - a) / 1.8; };
  const vtNuevo = p => p.k.map((k, i) => k + (i === p.para ? p.llegan : 0));
  XG.ensayo('voto-tardio', {
    guia: [['drag', 'Gira las dos agujas a los porcentajes que crees que quedarán y toca ▶: llegan los votos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice con las agujas y echa los votos que llegan.', alto: () => 244, ms: 3000, intentos: 2,
    lanza: () => [170, 222],
    ini: p => { const T = suma(p.k); return { pa: p.k[0] * 100 / T, pb: p.k[1] * 100 / T }; },
    asas: p => { const ps = 100 / (suma(p.k) + p.llegan); return ['pa', 'pb'].map((k, i) => ({ k, min: 0, max: 100, paso: ps, en: v => vtPunto(i, v[k]), de: (x, y) => vtVal(i, x, y) })); },
    logra: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return v.pa === nv[0] * 100 / T && v.pb === nv[1] * 100 / T; },
    resultado: (v, p) => { const T = suma(vtNuevo(p)); return `Tus agujas piden ${N(v.pa * T / 100)} papeletas para ${p.nom[0]} y ${N(v.pb * T / 100)} para ${p.nom[1]}, de ${T}.`; },
    sol: p => { const nv = vtNuevo(p), T = suma(nv); return { pa: nv[0] * 100 / T, pb: nv[1] * 100 / T }; },
    texto: p => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0] * 100 / T} %, ${p.nom[1]}: ${nv[1] * 100 / T} %`; },
    aviso: (v, p) => `${p.nom[0]} sigue con ${p.k[0]} votos, pero el total ya no es ${suma(p.k)}: todas las partes se calculan otra vez con el total nuevo.`,
    bien: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0]} de ${T} = ${nv[0] * 100 / T} %; ${p.nom[1]}: ${nv[1]} de ${T} = ${nv[1] * 100 / T} %. Nadie le quitó votos a ${p.nom[0]} y su parte bajó.`; },
    lee: (v, p) => `$\\text{${p.nom[0]}: } ${v.pa}\\,\\% \\qquad \\text{${p.nom[1]}: } ${v.pb}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const T0 = suma(p.k), nv = vtNuevo(p), T = suma(nv), u1 = Math.min(1, t / 0.5), u2 = ease((t - 0.5) / 0.45);
      const sx = i => 44 + i * 58, alto = j => 92 - j * 6;
      const llego = Math.floor(u1 * p.llegan + 1e-9);
      let s = K.l(20, 95, 200, 95, 'lm');
      p.nom.forEach((nm, i) => {
        const extra = i === p.para ? llego : 0;
        for (let j = 0; j < p.k[i] + extra; j++) s += K.r(sx(i) - 9, alto(j) - 5, 18, 4.6, COL[i], 1);
        s += K.t(sx(i), 110, nm, 's tm');
        if (u2 > 0) {
          const pr = [v.pa, v.pb, 100 - v.pa - v.pb][i], g = Math.max(0, Math.round(pr * T / 100)), ok = g === nv[i] && pr >= 0, gg = Math.round(g * u2);
          s += K.r(sx(i) + 11, alto(gg) + 1, 10, gg * 6, u2 >= 1 ? (ok ? 'bien' : 'mal') : 'fc d', 1);
        }
      });
      s += K.t(268, 22, `llegan ${p.llegan} para ${p.nom[p.para]}`, 's');
      for (let j = 0; j < p.llegan - llego; j++) s += pap(K, 232 + j * 18, 42, COL[p.para]);
      [['pa', 0], ['pb', 1]].forEach(([k, i]) => {
        const [cx, cy] = VT.g[i], antes = p.k[i] * 100 / T0;
        s += K.arc(cx, cy, VT.r, 0, 180, 'lm gr') + K.t(cx - VT.r, cy + 16, '0', 's tm') + K.t(cx + VT.r, cy + 16, '100 %', 's tm');
        for (let q = 0; q <= 100; q += 10) { const [ax, ay] = vtPunto(i, q); s += K.l(ax, ay, cx + (ax - cx) * 0.88, cy + (ay - cy) * 0.88, 'lm'); }
        const [ax, ay] = vtPunto(i, antes);
        s += K.c(cx + (ax - cx) * 0.8, cy + (ay - cy) * 0.8, 2.6, 'fM') + K.t(cx + (ax - cx) * 0.6, cy + (ay - cy) * 0.6 + 4, 'antes', 's tm');
        (mem.rastros || []).forEach(r => { const [qx, qy] = vtPunto(i, r.v[k]); s += K.l(cx, cy, qx, qy, 'lf rastro'); });
        const [nx, ny] = vtPunto(i, v[k]);
        s += K.l(cx, cy, nx, ny, 'la gr') + K.c(cx, cy, 4, 'fk') + K.t(cx, cy + 34, p.nom[i], `s ${TCOL[i]}`);
      });
      return s;
    },
  });

  // 4 · El torniquete (ensayo, de acumulados a frecuencias): el torniquete de la entrada solo cuenta acumulado y sus
  // lecturas están en los tableros de cada hora. Se arma cuánta gente entró en cada hora y se abre la puerta: el contador
  // corre y sella cada tablero con lo que de verdad marcó.
  const TQ = { x: i => 60 + i * 70, base: 233, u: 3 };
  const tqAcu = f => f.reduce((a, x) => [...a, (a.length ? a[a.length - 1] : 0) + x], []);
  const tqF = v => [0, 1, 2, 3].map(i => v[`h${i}`]);
  XG.ensayo('torniquete', {
    guia: [['drag', 'Sube cada barra con la gente que entró en esa hora y toca ▶: el torniquete cuenta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma cuántas personas entraron en cada hora y abre la puerta.', alto: () => 262, ms: 3200, vive: true,
    lanza: () => [318, 100],
    ini: () => ({ h0: 0, h1: 0, h2: 0, h3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `h${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TQ.x(i), TQ.base - v[`h${i}`] * TQ.u], de: (x, y) => (TQ.base - y) / TQ.u })),
    logra: (v, p) => tqAcu(tqF(v)).every((x, i) => x === p.acu[i]),
    resultado: (v, p) => {
      const a = tqAcu(tqF(v)), mal = a.findIndex((x, i) => x !== p.acu[i]);
      return `El torniquete marcó ${a.join(', ')}: ${mal < 0 ? 'igual que los tableros' : `a las ${p.horas[mal]} no coincide`}.`;
    },
    sol: p => Object.fromEntries(p.acu.map((x, i) => [`h${i}`, x - (i ? p.acu[i - 1] : 0)])),
    texto: p => p.acu.map((x, i) => x - (i ? p.acu[i - 1] : 0)).join(', '),
    aviso: () => 'El torniquete suma todo lo de antes: lo que entró en una hora es lo que marcaba al final de esa hora menos lo que marcaba al empezarla.',
    bien: (v, p) => p.acu.map((x, i) => (i ? `${x} − ${p.acu[i - 1]} = ${x - p.acu[i - 1]}` : `${x}`)).join('; ') + '. Las barras son las diferencias de los tableros.',
    lee: v => `$${v.h0} + ${v.h1} + ${v.h2} + ${v.h3} = ${v.h0 + v.h1 + v.h2 + v.h3}$`,
    dib(v, K, p, t, mem) {
      const f = tqF(v), a = tqAcu(f);
      let s = '';
      p.horas.forEach((h, i) => {
        s += K.r(TQ.x(i) - 30, 10, 60, 40, 'fc', 6) + K.t(TQ.x(i), 25, h, 's tm') + K.t(TQ.x(i), 44, p.acu[i], 'b');
        (mem.rastros || []).forEach((r, j) => { s += K.t(TQ.x(i), 76 + j * 11, tqAcu(tqF(r.v))[i], 's tm rastro'); });
      });
      const hora = Math.min(3, Math.floor(t * 4)), fr = t >= 1 ? 1 : t * 4 - hora, cont = t > 0 ? Math.round((hora ? a[hora - 1] : 0) + f[hora] * fr) : 0;
      const giro = Math.sin((mem.reloj || 0) * 2 + t * 30) * 6;
      s += K.l(14, 116, 330, 116, 'ls') + K.r(26, 100, 6, 22, 'fk', 1) + K.l(29, 111, 42, 106 + giro, 'la gr');
      s += K.r(232, 96, 66, 22, 'fc', 4) + K.t(265, 112, cont, 's ta');
      if (t > 0 && t < 1) for (let j = 0; j < 3; j++) { const x = 14 + ((t * 40 + j / 3) % 1) * 210; s += persona(K, x, 116, 'fA'); }
      p.horas.forEach((h, i) => { if (t > 0 && (hora > i || t >= 1)) s += K.t(TQ.x(i), 64, a[i], a[i] === p.acu[i] ? 's to' : 's tf'); });
      s += K.l(30, TQ.base, 300, TQ.base, 'lm');
      f.forEach((x, i) => {
        s += K.r(TQ.x(i) - 18, TQ.base - x * TQ.u, 36, x * TQ.u, 'fa', 2) + K.t(TQ.x(i) + 24, TQ.base - x * TQ.u + 4, x, 's ta', 'start');
        s += K.t(TQ.x(i), TQ.base + 12, 'antes de', 's tm') + K.t(TQ.x(i), TQ.base + 24, p.horas[i], 's tm');
      });
      return s;
    },
  });

  // 5 · Urnas gemelas (tacto): dos sedes de distinto tamaño; se corre la marca del sí en la urna grande hasta que el sí sea
  // la misma parte en las dos. Las urnas tienen distinto alto: igualar alturas no sirve, hay que pensar en la parte.
  const UG = { u: 18, g: 3, base: 204 };
  const ugUrna = (K, x0, cols, total, si) => {
    const filas = Math.ceil(total / cols);
    let s = K.r(x0 - 5, UG.base - filas * 15 - 5, cols * (UG.u + UG.g) + 7, filas * 15 + 9, 'fc', 6);
    for (let i = 0; i < total; i++) { const c = i % cols, r = Math.floor(i / cols); s += K.r(x0 + c * (UG.u + UG.g), UG.base - (r + 1) * 15, UG.u, 12, i < si ? 'fa' : 'fc', 2); }
    return s;
  };
  const ugY = s => UG.base - s * 4;
  XG.tacto('urnas-gemelas', {
    guia: [['drag', 'Sube o baja la marca del sí de la urna grande; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la marca del sí en la urna grande.', alto: () => 246,
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.b[1], paso: 1, cara: XG.asa.v, en: v => [320, ugY(v.s)], de: (x, y) => (UG.base - y) / 4 }],
    ok: (v, p) => v.s * p.a[1] === p.a[2] * p.b[1],
    sol: p => ({ s: p.a[2] * p.b[1] / p.a[1] }),
    texto: p => `${p.a[2] * p.b[1] / p.a[1]} votos por el sí en ${p.b[0]}`,
    aviso: (v, p) => `${v.s} de ${p.b[1]} es una parte ${v.s / p.b[1] > p.a[2] / p.a[1] ? 'mayor' : 'menor'} que ${p.a[2]} de ${p.a[1]}. Mira cuántos de cada grupo pequeño dijeron sí en ${p.a[0]} y repítelo en ${p.b[0]}.`,
    bien: (v, p) => `${p.a[2]} de ${p.a[1]} = ${N(100 * p.a[2] / p.a[1])} %; ${v.s} de ${p.b[1]} = ${N(100 * v.s / p.b[1])} %. Distinta cantidad, la misma parte.`,
    vivo: (v, p) => `${p.b[0]}: ${v.s} votos por el sí de ${p.b[1]}.`,
    lee: (v, p) => `$\\tfrac{${p.a[2]}}{${p.a[1]}} \\text{ y } \\tfrac{${v.s}}{${p.b[1]}}$`,
    dib(v, K, p, f) {
      const ca = 34 + p.cols[0] * 10.5, cb = 150 + p.cols[1] * 10.5;
      let s = ugUrna(K, 34, p.cols[0], p.a[1], p.a[2]) + ugUrna(K, 150, p.cols[1], p.b[1], v.s);
      s += K.t(ca, 24, `${p.a[0]}: ${p.a[1]} votos`, 's') + K.t(cb, 24, `${p.b[0]}: ${p.b[1]} votos`, 's') + K.r(30, 44, 10, 8, 'fa', 2) + K.t(44, 52, 'sí', 's ta', 'start');
      s += K.l(320, UG.base, 320, ugY(p.b[1]), 'lm gr') + K.t(320, UG.base + 16, 'sí', 's tm');
      if (f > 0) {
        const ok = v.s * p.a[1] === p.a[2] * p.b[1];
        s += K.f(f, K.t(ca, 230, `${N(100 * p.a[2] / p.a[1])} %`, 's ta') + K.t(cb, 230, `${N(100 * v.s / p.b[1])} %`, ok ? 's to' : 's tf'));
      }
      return s;
    },
  });

  // 6 · El colegio entero (tacto): de la parte en una muestra a la parte en todo el colegio. Se pinta el colegio (bloques
  // de 20) con la misma frecuencia relativa de la muestra.
  const CE = { x0: 22, x1: 312, y: 200 };
  XG.tacto('colegio-entero', {
    guia: [['drag', 'Corre la pintura por los bloques del colegio; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta en el colegio a los que esperas que respondan igual.', alto: () => 240,
    ini: () => ({ c: 0 }),
    asas: p => [asaRiel('c', { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 10 })],
    ok: (v, p) => v.c * p.m === p.k * p.N,
    sol: p => ({ c: p.k * p.N / p.m }),
    texto: p => `${p.k * p.N / p.m} estudiantes`,
    aviso: (v, p) => `${v.c} de ${p.N} no es la misma parte que ${p.k} de ${p.m}. Halla qué parte de la muestra respondió así y toma esa misma parte del colegio.`,
    bien: (v, p) => `${p.k} de ${p.m} = ${N(100 * p.k / p.m)} %, y el ${N(100 * p.k / p.m)} % de ${p.N} son ${v.c}.`,
    vivo: (v, p) => `Pintaste ${v.c} de ${p.N}.`,
    lee: v => `$${v.c}$`,
    dib(v, K, p, f) {
      let s = K.t(30, 22, `la muestra: ${p.m}`, 's tm', 'start');
      for (let i = 0; i < p.m; i++) s += K.c(36 + (i % 20) * 12, 36 + Math.floor(i / 20) * 12, 4, i < p.k ? 'fA' : 'fc');
      s += K.t(22, 82, `el colegio: ${p.N} (cada bloque, 20)`, 's tm', 'start');
      for (let b = 0; b < p.N / 20; b++) {
        const x = 22 + (b % 10) * 29, y = 92 + Math.floor(b / 10) * 21, lleno = Math.max(0, Math.min(1, (v.c - b * 20) / 20));
        s += K.r(x, y, 26, 16, 'fc', 3) + (lleno > 0 ? K.r(x, y, 26 * lleno, 16, 'fa', 3) : '');
      }
      s += riel(K, { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 20 });
      if (f > 0) s += K.f(f, K.t(90, 230, `muestra: ${N(100 * p.k / p.m)} %`, 's ta') + K.t(250, 230, `colegio: ${N(100 * v.c / p.N)} %`, v.c * p.m === p.k * p.N ? 's to' : 's tf'));
      return s;
    },
  });

  // 7 · La urna del total (suelta): se conoce una parte y su porcentaje; se arrastra el tamaño de la urna y, al soltar,
  // las papeletas conocidas se ponen y el puntero dice qué parte son.
  const UT = { x0: 40, x1: 300, y: 214, min: 10, max: 80 };
  XG.suelta('urna-total', {
    guia: [['drag', 'Arrastra el tamaño de la urna y suéltalo: se ve qué parte son los votos conocidos.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700,
    asa: () => ({ min: UT.min, max: UT.max, paso: 2, ini: UT.min, cara: XG.asa.h, en: x => [rx(UT, x), UT.y], de: px => dx(UT, px) }),
    meta: t => t.k * 100 / t.pc,
    falla: (t, x) => `Con ${x} votos, los ${t.k} serían el ${N(100 * t.k / x)} %, no el ${t.pc} %.`,
    cuenta: t => `$${t.pc}\\,\\% \\text{ de } ${t.k * 100 / t.pc} = ${t.k}$`,
    dib(t, x, K, p, f) {
      let s = K.r(84, 24, 172, Math.ceil(x / 10) * 11 + 8, 'fc', 6) + K.t(170, 16, `urna de ${x} votos`, 's tm');
      for (let i = 0; i < x; i++) {
        const lleno = f > 0 && i < Math.round(t.k * Math.min(1, f / 0.5));
        s += K.r(90 + (i % 10) * 16.4, 30 + Math.floor(i / 10) * 11, 14, 8, lleno ? 'fa' : 'fc d', 2);
      }
      const X = q => 40 + q / 100 * 260;
      s += K.r(40, 130, 260, 14, 'fc', 3) + K.l(X(t.pc), 124, X(t.pc), 150, 'lg gr') + K.t(X(t.pc), 120, `${t.pc} %`, 's tg');
      s += K.t(40, 162, '0 %', 's tm') + K.t(300, 162, '100 %', 's tm');
      if (f > 0.5) { const q = Math.min(100, 100 * t.k / x) * ease((f - 0.5) / 0.4); s += K.r(40, 130, X(q) - 40, 14, 'fa', 3) + K.p([[X(q), 150], [X(q) - 5, 158], [X(q) + 5, 158]], 'fk'); }
      return s + riel(K, { ...UT, paso: 10 }) + K.t(UT.x0, UT.y + 18, UT.min, 's tm') + K.t(UT.x1, UT.y + 18, UT.max, 's tm');
    },
  });

  // ═════════════ Lección 2 · la pista de atletismo ═════════════

  // 1 · El dato borroso (tacto, con varias respuestas): el tablero oficial muestra el histograma; en la planilla un tiempo
  // quedó borroso. Se arrastra a un tiempo que cuadre: cualquiera del intervalo que falta (el borde de la derecha no).
  const DP = { x0: 36, x1: 300, y: 196 };
  const dpX = (p, x) => DP.x0 + (x - p.desde) / (p.ancho * p.n) * (DP.x1 - DP.x0);
  const dpBin = (p, x) => Math.floor((x - p.desde) / p.ancho);
  const dpCuenta = (p, x) => { const h = Array(p.n).fill(0); [...p.datos, x].forEach(d => { const j = dpBin(p, d); if (j >= 0 && j < p.n) h[j]++; }); return h; };
  const dpFalta = p => { const h = Array(p.n).fill(0); p.datos.forEach(d => { h[dpBin(p, d)]++; }); return h.findIndex((x, i) => x < p.h[i]); };
  XG.tacto('dato-perdido', {
    guia: [['drag', 'Arrastra el tiempo borroso por la recta; al comprobar se arma su histograma junto al oficial.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el tiempo borroso.', alto: () => 250,
    ini: p => ({ x: p.ini }),
    asas: p => [{ k: 'x', min: p.desde, max: p.desde + p.ancho * p.n - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [dpX(p, v.x), 232], de: px => p.desde + (px - DP.x0) / (DP.x1 - DP.x0) * p.ancho * p.n }],
    ok: (v, p) => dpCuenta(p, v.x).every((h, i) => h === p.h[i]),
    sol: p => ({ x: p.sol }),
    texto: p => { const a = p.desde + dpFalta(p) * p.ancho; return `un tiempo de ${a} a ${a + p.ancho - 1} ${p.uni}`; },
    aviso: (v, p) => {
      const j = dpBin(p, v.x), a = p.desde + j * p.ancho, borde = v.x === a && j > 0;
      return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}): esa barra quedaría con ${dpCuenta(p, v.x)[j]} y el tablero dice ${p.h[j]}.${borde ? ` El ${a} es el comienzo de ese intervalo, no el final del anterior.` : ''}`;
    },
    bien: (v, p) => { const a = p.desde + dpBin(p, v.x) * p.ancho; return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}) y esa barra llega a ${p.h[dpBin(p, v.x)]}, como el tablero. Sirve cualquier tiempo de ${a} a ${a + p.ancho - 1}; el ${a + p.ancho} no.`; },
    vivo: (v, p) => `El tiempo borroso está en ${v.x} ${p.uni}.`,
    lee: (v, p) => `$${v.x}\\ \\text{${p.uni}}$`,
    dib(v, K, p, f) {
      const bw = (DP.x1 - DP.x0) / p.n, hy = 64 / (Math.max(...p.h) + 1);
      let s = K.r(18, 8, 304, 106, 'fc', 8) + K.t(28, 24, 'tablero oficial', 's tm', 'start');
      p.h.forEach((h, i) => { s += K.r(DP.x0 + i * bw, 94 - h * hy, bw, h * hy, 'fa', 0); });
      if (f > 0) { const c = dpCuenta(p, v.x); s += K.f(f, c.map((h, i) => K.r(DP.x0 + i * bw + 8, 94 - h * hy, bw - 16, h * hy, h === p.h[i] ? 'bien' : 'mal', 0)).join('')); }
      for (let i = 0; i <= p.n; i++) s += K.t(DP.x0 + i * bw, 108, p.desde + i * p.ancho, 's tm');
      s += K.l(DP.x0, DP.y, DP.x1, DP.y, 'lm');
      for (let x = p.desde; x <= p.desde + p.ancho * p.n; x++) { const big = (x - p.desde) % p.ancho === 0; s += K.l(dpX(p, x), DP.y, dpX(p, x), DP.y + (big ? 7 : 3), 'lm') + (big ? K.t(dpX(p, x), DP.y + 19, x, 's tm') : ''); }
      const pila = {};
      p.datos.forEach(d => { const j = pila[d] = (pila[d] || 0) + 1; s += K.c(dpX(p, d), DP.y - 6 - (j - 1) * 9, 3.8, 'fA'); });
      s += K.c(dpX(p, v.x), DP.y - 6 - (pila[v.x] || 0) * 9, 4.6, 'fc d') + K.l(dpX(p, v.x), DP.y + 2, dpX(p, v.x), 220, 'lm d');
      return s + K.t(DP.x1 + 8, DP.y + 4, p.uni, 's tm', 'start');
    },
  });

  // 2 · Funde los intervalos (ensayo, predice y mira): el histograma pasa a intervalos del doble de ancho. Se predice con
  // tres marcos la altura de cada barra nueva; al correr, las barras vecinas se montan una sobre otra.
  const FI = { x0: 50, base: 206, u: 10 };
  const fiSuma = (p, i) => p.h[2 * i] + p.h[2 * i + 1];
  XG.ensayo('funde-intervalos', {
    guia: [['drag', 'Sube cada marco a la altura que crees que tendrá la barra nueva y toca ▶: las barras se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice la altura de las tres barras nuevas y júntalas.', alto: () => 250, ms: 2600, intentos: 2,
    lanza: () => [318, 28],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => [0, 1, 2].map(i => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [FI.x0 + 40 * (2 * i + 1), FI.base - v[`n${i}`] * FI.u], de: (x, y) => (FI.base - y) / FI.u })),
    logra: (v, p) => [0, 1, 2].every(i => v[`n${i}`] === fiSuma(p, i)),
    resultado: (v, p) => { const b = [0, 1, 2].filter(i => v[`n${i}`] === fiSuma(p, i)).length; return b === 3 ? 'Los tres marcos quedaron justos.' : `Quedaron justos ${b} de los 3 marcos.`; },
    sol: p => ({ n0: fiSuma(p, 0), n1: fiSuma(p, 1), n2: fiSuma(p, 2) }),
    texto: p => [0, 1, 2].map(i => fiSuma(p, i)).join(', '),
    aviso: () => 'Una barra nueva cubre el tramo de dos barras viejas vecinas: los datos no cambian, solo se juntan.',
    bien: (v, p) => [0, 1, 2].map(i => `${p.h[2 * i]} + ${p.h[2 * i + 1]} = ${fiSuma(p, i)}`).join('; ') + '. Con el doble de ancho, cada barra suma dos vecinas.',
    lee: (v, p) => `$${[0, 1, 2].map(i => `[${p.desde + i * 2 * p.ancho},\\ ${p.desde + (i + 1) * 2 * p.ancho}):\\ ${v[`n${i}`]}`).join('\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.7);
      let s = K.t(170, 22, `de ${p.ancho} ${p.uni} a ${2 * p.ancho} ${p.uni}`, 's tm') + K.l(30, FI.base, 310, FI.base, 'lm');
      for (let i = 0; i <= 6; i++) s += K.l(FI.x0 + 40 * i, FI.base, FI.x0 + 40 * i, FI.base + (i % 2 ? 4 : 8), 'lm') + K.t(FI.x0 + 40 * i, FI.base + 20, p.desde + i * p.ancho, i % 2 ? 's tm' : 's');
      p.h.forEach((h, i) => {
        const izq = i % 2 === 0, x = FI.x0 + 40 * i - (izq ? 0 : 40 * u), y = FI.base - h * FI.u - (izq ? 0 : p.h[i - 1] * FI.u * u);
        s += K.r(x, y, 40, h * FI.u, t >= 0.7 ? 'fa' : 'fc', 0) + (t === 0 ? K.t(x + 20, y - 4, h, 's tm') : '');
      });
      (mem.rastros || []).forEach(r => { [0, 1, 2].forEach(i => { const y = FI.base - r.v[`n${i}`] * FI.u; s += K.l(FI.x0 + 80 * i + 4, y, FI.x0 + 80 * i + 76, y, 'lf rastro'); }); });
      [0, 1, 2].forEach(i => {
        const h = v[`n${i}`], ok = h === fiSuma(p, i);
        s += K.r(FI.x0 + 80 * i + 2, FI.base - h * FI.u, 76, h * FI.u, t >= 0.7 ? (ok ? 'bien' : 'mal') : 'fn d', 0);
        if (t === 0) s += K.t(FI.x0 + 80 * i + 62, FI.base - h * FI.u - 4, h, 's ta');
      });
      return s;
    },
  });

  // 3 · El ancho justo (ensayo): los tiempos vienen de dos grupos. Se escoge el ancho de los intervalos: con poco ancho hay
  // muchas barras; con mucho, las dos montañas se funden. Se busca el más ancho que todavía muestra los dos grupos.
  const AJ = { x0: 30, x1: 312, y: 168, min: 20, max: 46 };
  const ajX = x => rx(AJ, x);
  const ajBarras = (p, w) => { const nb = Math.floor((Math.max(...p.datos) - p.desde) / w) + 1; return Array.from({ length: nb }, (_, k) => p.datos.filter(x => x >= p.desde + k * w && x < p.desde + (k + 1) * w).length); };
  const ajPicos = h => { const c = h.filter((x, i) => i === 0 || x !== h[i - 1]); let n = 0; for (let i = 0; i < c.length; i++) { const l = i ? c[i - 1] : -1, r = i < c.length - 1 ? c[i + 1] : -1; if (c[i] > l && c[i] > r) n++; } return n; };
  const ajMejor = p => { let m = 0; for (let w = p.wmin; w <= p.wmax; w++) if (ajPicos(ajBarras(p, w)) >= 2) m = w; return m; };
  XG.ensayo('ancho-justo', {
    guia: [['drag', 'Corre el primer corte para escoger el ancho y toca ▶: los tiempos caen en sus barras.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el ancho de los intervalos y arma el histograma.', alto: () => 236, ms: 2400,
    lanza: () => [318, 26],
    ini: p => ({ w: p.wmin }),
    asas: p => [{ k: 'w', min: p.wmin, max: p.wmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ajX(p.desde + v.w), 212], de: x => dx(AJ, x) - p.desde }],
    logra: (v, p) => v.w === ajMejor(p),
    resultado: (v, p) => { const h = ajBarras(p, v.w), m = ajPicos(h); return `Con ancho ${v.w} salieron ${h.length} barras y ${m >= 2 ? 'se ven las dos montañas' : 'las dos montañas se fundieron en una'}.${m >= 2 && v.w < ajMejor(p) ? ' Aún cabe un ancho mayor.' : ''}`; },
    sol: p => ({ w: ajMejor(p) }),
    texto: p => `ancho de ${ajMejor(p)} ${p.uni}`,
    aviso: () => 'Con intervalos angostos hay muchas barras y la forma se ve rota; si son demasiado anchos, un intervalo se traga el hueco entre los dos grupos.',
    bien: (v, p) => `Con ${v.w} ${p.uni} quedan ${ajBarras(p, v.w).join(', ')}: dos montañas y un valle. Un ancho más y el valle desaparece.`,
    lee: (v, p) => `$\\text{ancho } ${v.w}\\ \\text{${p.uni}}$`,
    dib(v, K, p, t, mem) {
      const h = ajBarras(p, v.w), u = ease(t / 0.75), bu = 9;
      let s = K.t(150, 20, `${p.datos.length} tiempos de la carrera`, 's tm') + K.l(AJ.x0, AJ.y, AJ.x1, AJ.y, 'lm');
      for (let x = AJ.min; x <= AJ.max; x += 2) s += K.l(ajX(x), AJ.y, ajX(x), AJ.y + 4, 'lm') + ((x - AJ.min) % 6 === 0 ? K.t(ajX(x), AJ.y + 17, x, 's tm') : '');
      for (let c = p.desde; c <= AJ.max; c += v.w) s += K.l(ajX(c), 34, ajX(c), AJ.y, 'lr');
      (mem.rastros || []).forEach(r => { s += K.l(ajX(p.desde + r.v.w), AJ.y + 22, ajX(p.desde + r.v.w), AJ.y + 30, 'lf rastro'); });
      const pila = {}, alt = Array(h.length).fill(0);
      p.datos.forEach(d => {
        const j = pila[d] = (pila[d] || 0) + 1, b = Math.floor((d - p.desde) / v.w), k = alt[b]++;
        const x0 = ajX(d), y0 = 140 - (j - 1) * 8, x1 = ajX(p.desde + b * v.w + v.w / 2), y1 = AJ.y - 5 - k * bu;
        s += t === 0 ? K.c(x0, y0, 3.4, 'fA') : K.r(x0 + (x1 - x0) * u - 5, y0 + (y1 - y0) * u - 4, 10, 8, 'fA', 1);
      });
      if (t >= 0.75) h.forEach((q, i) => { s += K.r(ajX(p.desde + i * v.w), AJ.y - q * bu, ajX(p.desde + (i + 1) * v.w) - ajX(p.desde + i * v.w), q * bu, 'fa', 0); });
      return s + K.t(AJ.x1, AJ.y + 17, p.uni, 's tm', 'end');
    },
  });

  // 4 · Lo que el histograma calla (tacto): un corte cae dentro de una barra; se corre la franja con lo menos y lo más
  // que pueden ser. Al comprobar, los datos escondidos de esa barra se ven a un lado y a otro.
  const CH = { x0: 40, x1: 220, base: 190, u: 11, rx: 280, ry0: 200, ry1: 40 };
  const chY = (p, c) => CH.ry0 - c / p.max * (CH.ry0 - CH.ry1);
  const chLim = p => { const j = p.bordes.findIndex((b, i) => p.corte > b && p.corte < p.bordes[i + 1]); return { j, lo: suma(p.h.slice(0, j)), hi: suma(p.h.slice(0, j + 1)) }; };
  XG.tacto('cota-histograma', {
    guia: [['drag', 'Corre los dos extremos de la franja: lo menos y lo más que pueden ser.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre lo menos y lo más de la franja.', alto: () => 240,
    ini: p => ({ lo: 0, hi: p.max }),
    asas: p => [['lo', CH.rx - 16], ['hi', CH.rx + 16]].map(([k, x]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, limita: v => v.lo <= v.hi, en: v => [x, chY(p, v[k])], de: (px, py) => (CH.ry0 - py) / (CH.ry0 - CH.ry1) * p.max })),
    ok: (v, p) => { const L = chLim(p); return v.lo === L.lo && v.hi === L.hi; },
    sol: p => { const L = chLim(p); return { lo: L.lo, hi: L.hi }; },
    texto: p => { const L = chLim(p); return `de ${L.lo} a ${L.hi}`; },
    aviso: (v, p) => (v.lo !== chLim(p).lo ? `Lo menos: cuenta solo las barras que quedan enteras antes de ${p.corte}.` : `Lo más: la barra que corta el ${p.corte} podría tener todos sus datos antes del corte.`),
    bien: (v, p) => { const L = chLim(p), a = p.bordes[L.j], b = p.bordes[L.j + 1]; return `Seguro: ${L.lo}. La barra [${a}, ${b}) tiene ${p.h[L.j]} y pueden caer de 0 a ${p.h[L.j]} antes de ${p.corte}: de ${L.lo} a ${L.hi}.`; },
    vivo: v => `Tu franja va de ${v.lo} a ${v.hi}.`,
    lee: v => `$${v.lo} \\le \\text{cuántos} \\le ${v.hi}$`,
    dib(v, K, p, f) {
      const n = p.h.length, bw = (CH.x1 - CH.x0) / n, X = x => CH.x0 + (x - p.bordes[0]) / (p.bordes[n] - p.bordes[0]) * (CH.x1 - CH.x0), L = chLim(p);
      let s = K.l(CH.x0 - 6, CH.base, CH.x1 + 6, CH.base, 'lm');
      p.h.forEach((h, i) => { s += K.r(CH.x0 + i * bw, CH.base - h * CH.u, bw, h * CH.u, i === L.j ? 'fg' : 'fa', 0) + K.t(CH.x0 + i * bw + bw / 2, CH.base - h * CH.u - 5, h, 's'); });
      p.bordes.forEach(b => { s += K.t(X(b), CH.base + 16, b, 's tm'); });
      s += K.l(X(p.corte), 40, X(p.corte), CH.base + 4, 'lf d') + K.t(X(p.corte), 34, `${p.corte} ${p.uni}`, 's tf');
      s += K.t(CH.x0 - 20, 18, `¿cuántos ${p.que} ${p.corte} ${p.uni}?`, 's tm', 'start');
      if (f > 0) {
        const x0 = CH.x0 + L.j * bw;
        let q = '';
        for (let k = 0; k < p.h[L.j]; k++) { const yy = CH.base - 8 - Math.floor(k / 3) * 9; q += K.c(x0 + 6 + (k % 3) * 6, yy, 2.6, 'fk') + K.c(x0 + bw - 18 + (k % 3) * 6, yy, 2.6, 'fM'); }
        s += K.f(f, q + K.t(x0 + bw / 2, CH.base - p.h[L.j] * CH.u - 18, '¿dónde?', 's tg'));
      }
      s += K.l(CH.rx, CH.ry0, CH.rx, CH.ry1, 'lm gr');
      for (let c = 0; c <= p.max; c++) s += K.l(CH.rx - (c % 5 ? 3 : 6), chY(p, c), CH.rx + (c % 5 ? 3 : 6), chY(p, c), 'lm') + (c % 5 === 0 ? K.t(CH.rx + 32, chY(p, c) + 4, c, 's tm', 'start') : '');
      s += K.r(CH.rx - 5, chY(p, v.hi), 10, chY(p, v.lo) - chY(p, v.hi), 'fA', 2);
      if (f > 0) s += K.f(f, K.r(CH.rx - 3, chY(p, L.hi), 6, chY(p, L.lo) - chY(p, L.hi), 'bien', 2));
      return s;
    },
  });

  // 5 · La lupa de los tramos (ensayo): la gráfica de líneas de las semanas. Se pone la lupa sobre un tramo y se marca
  // cuánto subió; al correr, la lupa mide de verdad ese tramo.
  const LT = { x: i => 72 + i * 34, y: v => 178 - (v - 10) * 4, ry: 238, rx0: 60, rx1: 300 };
  const ltSube = p => p.val.slice(1).map((x, i) => x - p.val[i]);
  const ltMax = p => { const d = ltSube(p); return { k: d.indexOf(Math.max(...d)), m: Math.max(...d) }; };
  XG.ensayo('lupa-tramos', {
    guia: [['drag', 'Pon la lupa sobre un tramo, marca en la regla cuánto subió y toca ▶: la lupa lo mide.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la lupa sobre un tramo y marca cuánto subió.', alto: () => 262, ms: 2200,
    lanza: () => [318, 26],
    ini: () => ({ k: 0, m: 0 }),
    asas: p => [
      { k: 'k', min: 0, max: p.val.length - 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LT.x(v.k + 0.5), 207], de: x => (x - 72) / 34 - 0.5 },
      asaRiel('m', { x0: LT.rx0, x1: LT.rx1, y: LT.ry, min: 0, max: p.max, paso: 1 })],
    logra: (v, p) => { const M = ltMax(p); return v.k === M.k && v.m === M.m; },
    resultado: (v, p) => { const r = ltSube(p)[v.k]; return `En ese tramo ${r > 0 ? `subió ${r}` : r < 0 ? `bajó ${-r}` : 'no cambió'}; tu regla marcaba ${v.m}.${r === ltMax(p).m ? '' : ' Hay un tramo que sube más.'}`; },
    sol: p => ltMax(p),
    texto: p => { const M = ltMax(p); return `de la semana ${M.k + 1} a la ${M.k + 2}: subió ${M.m}`; },
    aviso: () => 'Lo que sube un tramo es el valor de llegada menos el de salida. El punto más alto no es lo mismo que la mayor subida.',
    bien: (v, p) => { const M = ltMax(p); return `De ${p.val[M.k]} a ${p.val[M.k + 1]}: sube ${M.m}, más que cualquier otro tramo. El punto más alto, ${Math.max(...p.val)}, no es donde más sube.`; },
    lee: v => `$\\text{subió } ${v.m}$`,
    dib(v, K, p, t, mem) {
      const R = { x0: LT.rx0, x1: LT.rx1, min: 0, max: p.max };
      let s = '';
      for (let g = 10; g <= 40; g += 5) s += K.l(30, LT.y(g), 316, LT.y(g), 'ls') + (g % 10 === 0 ? K.t(26, LT.y(g) + 4, g, 's tm', 'end') : '');
      s += K.pl(p.val.map((x, i) => [LT.x(i), LT.y(x)]), 'la gr');
      p.val.forEach((x, i) => { s += K.c(LT.x(i), LT.y(x), 3.6, 'fA') + K.t(LT.x(i), LT.y(x) - 9, x, 's') + K.t(LT.x(i), 196, i + 1, 's tm'); });
      s += K.t(10, 196, p.et, 's tm', 'start');
      (mem.rastros || []).forEach(r => { const q = Math.round(r.v.k); s += K.c(LT.x(q + 0.5), (LT.y(p.val[q]) + LT.y(p.val[q + 1])) / 2, 15, 'fn rastro'); });
      const kk = Math.round(v.k), cx = LT.x(v.k + 0.5), cy = (LT.y(p.val[kk]) + LT.y(p.val[kk + 1])) / 2;
      s += K.c(cx, cy, 17, 'fn') + K.l(cx + 12, cy + 12, cx + 20, cy + 22, 'lm gr') + K.l(cx, 186, cx, 200, 'lm d');
      s += riel(K, { ...R, y: LT.ry, paso: 1 }) + K.t(LT.rx0, LT.ry - 10, 'cuánto subió', 's tm', 'start');
      for (let q = 0; q <= p.max; q += 4) s += K.t(rx(R, q), LT.ry + 17, q, 's tm');
      if (t > 0) {
        const a = p.val[kk], r = p.val[kk + 1] - a, u = ease(t / 0.6);
        s += K.ar(LT.x(kk + 1) + 8, LT.y(a), LT.x(v.k + 1) + 8, LT.y(a + r * u), r >= 0 ? 'lo gr' : 'lf gr');
        if (t >= 0.6 && r > 0) s += K.r(LT.rx0, LT.ry - 5, rx(R, Math.min(r, p.max)) - LT.rx0, 10, r === v.m ? 'bien' : 'mal', 2);
      }
      return s;
    },
  });

  // 6 · La última semana (tacto, con varias respuestas): se pone el punto de la semana nueva para que sea la mayor subida
  // de todas sin pasar de un tope. Las subidas se escriben al comprobar.
  const US = { x: i => 40 + i * 52, y: v => 200 - v * 8 / 3 };
  XG.tacto('ultima-semana', {
    guia: [['drag', 'Sube o baja el punto de la última semana; al comprobar se escriben las subidas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el punto de la última semana.', alto: () => 232,
    ini: p => ({ v: p.val[p.val.length - 1] }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [US.x(p.val.length), US.y(v.v)], de: (x, y) => (200 - y) * 3 / 8 }],
    ok: (v, p) => v.v - p.val[p.val.length - 1] > Math.max(...ltSube(p)) && v.v <= p.tope,
    sol: p => ({ v: p.sol }),
    texto: p => `más de ${p.val[p.val.length - 1] + Math.max(...ltSube(p))} y hasta ${p.tope} km`,
    aviso: (v, p) => (v.v > p.tope ? `Se pasa del tope de ${p.tope}.` : `La subida de la semana ${p.val.length + 1} sería ${N(v.v - p.val[p.val.length - 1])}; ya hubo una subida de ${Math.max(...ltSube(p))}.`),
    bien: (v, p) => `Sube ${v.v - p.val[p.val.length - 1]} desde ${p.val[p.val.length - 1]}: más que cualquier otra semana, y no pasa de ${p.tope}.`,
    vivo: (v, p) => `Semana ${p.val.length + 1}: ${v.v} km.`,
    lee: v => `$${v.v}\\ \\text{km}$`,
    dib(v, K, p, f) {
      let s = '';
      for (let g = 0; g <= p.max; g += 10) s += K.l(30, US.y(g), 320, US.y(g), 'ls') + K.t(26, US.y(g) + 4, g, 's tm', 'end');
      s += K.l(30, US.y(p.tope), 320, US.y(p.tope), 'lf d') + K.t(320, US.y(p.tope) - 5, `tope ${p.tope}`, 's tf', 'end');
      const pts = [...p.val, v.v];
      s += K.pl(pts.map((x, i) => [US.x(i), US.y(x)]), 'la gr');
      pts.forEach((x, i) => { s += K.c(US.x(i), US.y(x), 3.6, 'fA') + (i < p.val.length ? K.t(US.x(i), US.y(x) - 9, x, 's') : '') + K.t(US.x(i), 218, `sem ${i + 1}`, 's tm'); });
      if (f > 0) s += K.f(f, pts.slice(1).map((x, i) => { const d = x - pts[i]; return K.t(US.x(i + 0.5), Math.max(US.y(x), US.y(pts[i])) + 16, d > 0 ? `+${d}` : N(d), i === pts.length - 2 ? 's tg' : 's tm'); }).join(''));
      return s;
    },
  });

  // 7 · ¿En qué barra cae? (suelta): un tiempo cae justo en un borde; según el corchete o el paréntesis, va en una barra o
  // en la otra. Se lleva la bola sobre una barra y, al soltarla, cae.
  const CB = { x: i => 74 + i * 48, base: 200 };
  const cbInt = (t, i) => (t.izq ? `[${t.bordes[i]}, ${t.bordes[i + 1]})` : `(${t.bordes[i]}, ${t.bordes[i + 1]}]`);
  const cbMeta = t => t.bordes.slice(0, -1).findIndex((a, i) => (t.izq ? t.dato >= a && t.dato < t.bordes[i + 1] : t.dato > a && t.dato <= t.bordes[i + 1]));
  const bola = (x, y, txt) => `<g class="xp-tok"><circle cx="${n2(x)}" cy="${n2(y)}" r="16"/><text x="${n2(x)}" y="${n2(y + 4)}" style="font-size:11px">${txt}</text></g>`;
  XG.suelta('cae-en-barra', {
    guia: [['drag', 'Lleva la bola sobre la barra donde va ese tiempo y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1400,
    asa: t => ({ min: 0, max: 5, paso: 1, ini: 5, en: x => [CB.x(x), 52], de: px => (px - 74) / 48, cara: (px, py) => bola(px, py, t.dato) }),
    meta: t => cbMeta(t),
    falla: (t, x) => {
      if (x > 4) return 'La bola no cayó en ninguna barra.';
      const a = t.bordes[x], b = t.bordes[x + 1];
      if ((t.dato === a && !t.izq) || (t.dato === b && t.izq)) return `El ${t.dato} es un borde que ${cbInt(t, x)} deja afuera: el paréntesis no lo incluye.`;
      return `El ${t.dato} no está entre ${a} y ${b}.`;
    },
    cuenta: t => `$${t.dato} \\in ${cbInt(t, cbMeta(t)).replace(', ', ',\\ ')}$`,
    dib(t, x, K, p, f) {
      let s = K.l(40, CB.base, 312, CB.base, 'lm') + K.t(40, 20, `tiempos en ${p.uni}`, 's tm', 'start');
      t.h.forEach((h, i) => {
        s += K.r(CB.x(i) - 22, CB.base - h * 14, 44, h * 14, 'fa', 0) + (f >= 0.7 && i === x ? K.r(CB.x(i) - 22, CB.base - (h + 1) * 14, 44, 14, 'fA', 0) : '');
        s += K.t(CB.x(i), CB.base + 16, cbInt(t, i), 's tm');
      });
      s += K.r(300, 70, 28, 6, 'fz', 2) + K.l(314, 76, 314, 92, 'lm');
      if (f > 0 && f < 0.7) { const j = Math.min(4, x), y = 52 + (CB.base - t.h[j] * 14 - 18 - 52) * ease(f / 0.7); s += bola(CB.x(x), y, t.dato); }
      return s;
    },
  });

  // ═════════════ Lección 3 · la sala de redacción ═════════════

  // 1 · Estira al cien (ensayo, predice y mira): dos barras de cantidades de distinto tamaño. Se predice el corte de las
  // barras del 100 %; al correr, las barras de cantidades se estiran hasta el mismo alto.
  const EC = { base: 210, top: 60, fx: [190, 262], cu: 1.6 };
  const ecPc = g => 100 * g[1] / g[2];
  XG.ensayo('estira-al-cien', {
    guia: [['drag', 'Sube el corte de cada barra del 100 % adonde crees que quedará y toca ▶: las barras se estiran.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice los cortes de las barras del cien por ciento.', alto: () => 240, ms: 2400, intentos: 2,
    lanza: () => [318, 26],
    ini: () => ({ c0: 0, c1: 0 }),
    asas: p => [0, 1].map(i => ({ k: `c${i}`, min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [EC.fx[i] + 22, EC.base - v[`c${i}`] * 1.5], de: (x, y) => (EC.base - y) / 1.5 })),
    logra: (v, p) => p.g.every((g, i) => v[`c${i}`] === ecPc(g)),
    resultado: (v, p) => { const b = p.g.filter((g, i) => v[`c${i}`] === ecPc(g)).length; return b === 2 ? 'Los dos cortes quedaron justos.' : `Quedó justo ${b} de los 2 cortes.`; },
    sol: p => ({ c0: ecPc(p.g[0]), c1: ecPc(p.g[1]) }),
    texto: p => p.g.map(g => `${g[0]}: ${ecPc(g)} %`).join(', '),
    aviso: (v, p) => `Cada barra del 100 % mide su sede contra su propio total: divide los que ${p.que} entre el total de esa sede.`,
    bien: (v, p) => p.g.map(g => `${g[0]}: ${g[1]} de ${g[2]} = ${ecPc(g)} %`).join('. ') + '. Más personas no siempre es una parte mayor.',
    lee: (v, p) => `$\\text{${p.g[0][0]}: } ${v.c0}\\,\\% \\qquad \\text{${p.g[1][0]}: } ${v.c1}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.65);
      let s = K.l(24, EC.base, 316, EC.base, 'lm') + K.t(70, 22, 'cantidades', 's tm') + K.t(240, 22, 'del 100 %', 's tm');
      p.g.forEach((g, i) => {
        const x0 = 40 + i * 60, H = g[2] * EC.cu, h = g[1] * EC.cu, x = x0 + (EC.fx[i] + 2 - x0) * u, sc = 1 + ((EC.base - EC.top) / H - 1) * u;
        s += K.r(x, EC.base - H * sc, 40, H * sc, 'fc', 2) + K.r(x, EC.base - h * sc, 40, h * sc, 'fa', 2);
        if (t === 0) s += K.t(x0 + 20, EC.base - H - 6, g[2], 's') + K.t(x0 + 20, EC.base - h / 2 + 4, g[1], 's ta') + K.t(x0 + 20, EC.base + 16, g[0], 's tm');
        s += K.r(EC.fx[i], EC.top, 44, EC.base - EC.top, 'fn d', 2) + K.t(EC.fx[i] + 22, EC.base + 16, g[0], 's tm');
        (mem.rastros || []).forEach(r => { const y = EC.base - r.v[`c${i}`] * 1.5; s += K.l(EC.fx[i], y, EC.fx[i] + 44, y, 'lf rastro'); });
        const y = EC.base - v[`c${i}`] * 1.5, ok = v[`c${i}`] === ecPc(g);
        s += K.l(EC.fx[i] - 4, y, EC.fx[i] + 48, y, t >= 0.65 ? (ok ? 'lo gr' : 'lf gr') : 'la gr');
      });
      return s + K.t(184, EC.top + 4, '100 %', 's tm', 'end') + K.t(184, EC.base, '0 %', 's tm', 'end');
    },
  });

  // 2 · El eje cortado (tacto, repara la escena): el periódico cortó el eje y una barra parece varias veces otra. Se corre
  // el comienzo y el tope del eje; las barras reaccionan en vivo.
  const EJ = { top: 34, base: 176, R1: { x0: 92, x1: 300, y: 214, min: 0, max: 100, paso: 20 }, R2: { x0: 92, x1: 300, y: 252, min: 100, max: 300, paso: 20 } };
  const ejTope = p => Math.ceil(Math.max(...p.val) / 20) * 20;
  XG.tacto('eje-cortado', {
    guia: [['drag', 'Corre dónde empieza y dónde termina el eje; las barras cambian en vivo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Repara el comienzo y el tope del eje.', alto: () => 272,
    ini: () => ({ b: 100, t: 300 }),
    asas: () => [asaRiel('b', EJ.R1, { limita: v => v.t > v.b }), asaRiel('t', EJ.R2, { limita: v => v.t > v.b })],
    ok: (v, p) => v.b === 0 && v.t === ejTope(p),
    sol: p => ({ b: 0, t: ejTope(p) }),
    texto: p => `eje de 0 a ${ejTope(p)}`,
    aviso: (v, p) => (v.b !== 0 ? `Con el eje desde ${v.b}, la barra de ${p.nom[2]} parece muchas veces la de ${p.nom[0]}: en barras, la altura entera es el dato, desde cero.`
      : v.t < Math.max(...p.val) ? `La barra de ${p.nom[2]} se sale del tope.` : 'Cabe, pero sobra espacio arriba: busca el tope más bajo, de 20 en 20, que alcance todas las barras.'),
    bien: (v, p) => `Desde 0, la barra de ${p.nom[2]} mide ${N(p.val[2] / p.val[0])} veces la de ${p.nom[0]}, como los datos; ${ejTope(p)} es el primer tope de 20 en 20 que la contiene.`,
    vivo: v => `El eje va de ${v.b} a ${v.t}.`,
    lee: v => `$${v.b} \\to ${v.t}$`,
    dib(v, K, p, f) {
      const H = EJ.base - EJ.top, Y = q => EJ.base - (q - v.b) / (v.t - v.b) * H, salto = (v.t - v.b) / 20 > 8 ? 40 : 20;
      let s = K.l(64, EJ.top, 64, EJ.base, 'lm') + K.l(64, EJ.base, 310, EJ.base, 'lm');
      for (let q = v.b; q <= v.t; q += salto) s += K.l(60, Y(q), 310, Y(q), 'ls') + K.t(56, Y(q) + 4, q, 's tm', 'end');
      p.val.forEach((q, i) => {
        const x = 96 + i * 72, yt = Math.max(EJ.top - 10, Y(q));
        s += K.r(x, yt, 46, EJ.base - yt, 'fa', 0) + (Y(q) < EJ.top - 10 ? K.t(x + 23, EJ.top - 14, '↑ se sale', 's tf') : '');
        s += K.t(x + 23, EJ.base + 16, p.nom[i], 's');
      });
      if (v.b > 0) s += K.pl([[58, EJ.base - 6], [64, EJ.base - 10], [70, EJ.base - 2]], 'lf');
      s += riel(K, EJ.R1, 'empieza en') + riel(K, EJ.R2, 'tope');
      if (f > 0) {
        const ver = Math.max(0, EJ.base - Y(p.val[2])) / Math.max(1, EJ.base - Y(p.val[0]));
        s += K.f(f, K.r(140, 6, 180, 34, 'fc', 6) + K.t(230, 20, `${p.nom[2]} parece ${N(ver)} veces ${p.nom[0]}`, 's') + K.t(230, 34, `y es ${N(p.val[2] / p.val[0])} veces`, 's ta'));
      }
      return s;
    },
  });

  // 3 · La torta al revés (tacto, reconstruye la causa): se ven los ángulos de la torta y una sola cantidad; se arman las
  // otras columnas de personas.
  const TR = { c: [90, 116], r: 58, x: [190, 240, 290], base: 206, u: 4 };
  const trTotal = p => p.k * 360 / p.sec[p.fijo][1];
  const trLibres = p => [0, 1, 2].filter(i => i !== p.fijo);
  XG.tacto('torta-al-reves', {
    guia: [['drag', 'Sube o baja las columnas que faltan; al comprobar se comparan con la torta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las columnas que faltan.', alto: () => 240,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => trLibres(p).map((i, j) => ({ k: 'ab'[j], min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TR.x[i], TR.base - v['ab'[j]] * TR.u - 12], de: (x, y) => (TR.base - 12 - y) / TR.u })),
    ok: (v, p) => trLibres(p).every((i, j) => v['ab'[j]] === trTotal(p) * p.sec[i][1] / 360),
    sol: p => Object.fromEntries(trLibres(p).map((i, j) => ['ab'[j], trTotal(p) * p.sec[i][1] / 360])),
    texto: p => p.sec.map(s => `${s[0]}: ${trTotal(p) * s[1] / 360}`).join(', '),
    aviso: (v, p) => `En la torta, ${p.sec[p.fijo][0]} ocupa ${p.sec[p.fijo][1]}° de 360°: esa misma parte del total son ${p.k} personas. Halla primero el total.`,
    bien: (v, p) => { const T = trTotal(p); return `${p.sec[p.fijo][1]}° de 360° es ${p.k} de ${T}. ${p.sec.filter((s, i) => i !== p.fijo).map(s => `${s[0]}: ${s[1]}° son ${T * s[1] / 360}`).join('; ')}.`; },
    vivo: (v, p) => `En las columnas hay ${v.a + v.b + p.k} personas.`,
    lee: (v, p) => `$${v.a} + ${p.k} + ${v.b} = ${v.a + v.b + p.k}$`,
    dib(v, K, p, f) {
      const [cx, cy] = TR.c;
      let a0 = 90, s = '';
      p.sec.forEach((q, i) => {
        s += K.sec(cx, cy, TR.r, a0 - q[1], a0, COL[i]);
        const m = K.at(cx, cy, TR.r * 0.6, a0 - q[1] / 2); s += K.t(m[0], m[1] + 4, `${q[1]}°`, 's');
        const e = K.at(cx, cy, TR.r + 16, a0 - q[1] / 2); s += K.t(e[0], e[1] + 4, q[0], `s ${TCOL[i]}`);
        a0 -= q[1];
      });
      for (let g = 0; g < 360; g += 30) { const [x1, y1] = K.at(cx, cy, TR.r, g), [x2, y2] = K.at(cx, cy, TR.r + 4, g); s += K.l(x1, y1, x2, y2, 'lm'); }
      const cnt = [0, 0, 0];
      cnt[p.fijo] = p.k; trLibres(p).forEach((i, j) => { cnt[i] = v['ab'[j]]; });
      s += K.l(170, TR.base, 316, TR.base, 'lm');
      cnt.forEach((c, i) => {
        for (let j = 0; j < c; j++) s += K.r(TR.x[i] - 14, TR.base - (j + 1) * TR.u + 0.6, 28, TR.u - 1.2, COL[i], 0);
        s += K.t(TR.x[i], TR.base + 16, p.sec[i][0], 's tm') + K.t(TR.x[i] + 17, TR.base - c * TR.u - 2, c, `s ${TCOL[i]}`, 'start');
      });
      if (f > 0) { const T = suma(cnt) || 1; s += K.f(f, cnt.map((c, i) => K.t(TR.x[i], TR.base + 30, `${N(c / T * 360)}°`, Math.abs(c / T * 360 - p.sec[i][1]) < 1e-6 ? 's to' : 's tf')).join('')); }
      return s;
    },
  });

  // 4 · El titular (ensayo, contraejemplo): los porcentajes de la gráfica no cambian; se corre el tamaño de la otra sede
  // hasta que, con esos mismos porcentajes, el titular quede falso. Al correr, la gente que recicla sale de cada patio.
  const TP = { x0: 96, b: 18, R: { x0: 96, x1: 312, y: 192, min: 50, max: 600, paso: 50 } };
  const tpCuenta = (p, S) => [p.a[1] * p.a[2] / 100, S * p.b[1] / 100];
  XG.ensayo('titular-personas', {
    guia: [['drag', 'Corre el tamaño del patio de la otra sede y toca ▶: sale la gente que recicla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre el tamaño de la otra sede y cuenta quiénes reciclan.', alto: () => 250, ms: 2400,
    lanza: () => [318, 26],
    ini: () => ({ S: 50 }),
    asas: () => [asaRiel('S', TP.R)],
    logra: (v, p) => { const [a, b] = tpCuenta(p, v.S); return b > a && tpCuenta(p, v.S - TP.R.paso)[1] <= a && v.S <= p.tope; },   // el menor tamaño que lo deja falso
    resultado: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S} en ${p.b[0]} reciclan ${b}; en ${p.a[0]}, ${a}.${v.S > p.tope ? ` Pero ${p.b[0]} pasó de ${p.tope}.` : b > a && tpCuenta(p, v.S - TP.R.paso)[1] > a ? ' Falso, pero con menos ya bastaba.' : ''}`; },
    sol: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return { S }; },
    texto: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return `${p.b[0]} con ${S} estudiantes`; },
    aviso: (v, p) => `Los porcentajes no cambian; cambia de cuántas personas es cada parte. Busca cuántos estudiantes necesita ${p.b[0]} para que su ${p.b[1]} % supere al ${p.a[2]} % de ${p.a[1]}.`,
    bien: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S}, el ${p.b[1]} % son ${b}, más que los ${a} de ${p.a[0]}: la parte es menor, pero las personas son más.`; },
    lee: (v, p) => `$${p.b[1] / 100} \\cdot ${v.S} = ${tpCuenta(p, v.S)[1]}$`,
    dib(v, K, p, t, mem) {
      const [ca, cb] = tpCuenta(p, v.S), u = ease(t / 0.6), u2 = ease((t - 0.55) / 0.4);
      let s = K.r(14, 10, 220, 76, 'fc', 6) + K.t(24, 26, p.titular, 's', 'start');
      [p.a, p.b].forEach((g, i) => {
        const pc = i ? g[1] : g[2], y = 40 + i * 22;
        s += K.t(24, y + 11, g[0], 's tm', 'start') + K.r(70, y, 120, 14, 'fc', 2) + K.r(70, y, 1.2 * pc, 14, 'fa', 2) + K.t(196, y + 11, `${pc} %`, 's', 'start');
      });
      const fila = (y, n, pc, nm) => {
        let q = K.t(14, y + 12, nm, 's tm', 'start');
        for (let b = 0; b < n / 50; b++) q += K.r(TP.x0 + b * TP.b, y, TP.b - 3, 16, 'fc', 2) + (t > 0 ? K.r(TP.x0 + b * TP.b, y, (TP.b - 3) * pc / 100 * u, 16, 'fA', 2) : '');
        return q;
      };
      s += fila(102, p.a[1], p.a[2], `${p.a[0]} ${p.a[1]}`) + fila(136, v.S, p.b[1], `${p.b[0]} ${v.S}`);
      s += K.l(rx(TP.R, p.tope) + 1, 130, rx(TP.R, p.tope) + 1, 158, 'lf d');
      (mem.rastros || []).forEach(r => { s += K.l(rx(TP.R, r.v.S), TP.R.y - 8, rx(TP.R, r.v.S), TP.R.y + 8, 'lf rastro'); });
      s += riel(K, TP.R) + K.t(rx(TP.R, p.tope), TP.R.y + 20, p.tope, 's tf');
      if (u2 > 0) {
        s += K.t(14, 228, 'reciclan', 's tm', 'start');
        s += K.r(84, 216, ca * 0.5 * u2, 9, 'fa', 2) + K.r(84, 230, cb * 0.5 * u2, 9, cb > ca ? 'bien' : 'mal', 2);
        if (t >= 1) s += K.t(90 + ca * 0.5, 224, ca, 's', 'start') + K.t(90 + cb * 0.5, 238, cb, 's', 'start');
      }
      return s;
    },
  });

  // 5 · La bolsa del dibujo (tacto, repara la escena): el periódico agrandó la bolsa en alto y en ancho a la vez. Se corre
  // la esquina hasta que el área (lo que ve el ojo) guarde la razón de los kilos.
  const BA = { x0: 130, base: 210, w: 28, h: 34 };
  const bolsa = (K, x, y, w, h, cls) => K.r(x, y + h * 0.14, w, h * 0.86, cls, Math.min(10, w / 4)) + K.p([[x + w * 0.3, y + h * 0.15], [x + w * 0.5, y], [x + w * 0.7, y + h * 0.15]], cls);
  XG.tacto('bolsa-area', {
    guia: [['drag', 'Arrastra la esquina de la bolsa grande: crece o se encoge sin deformarse.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la bolsa grande.', alto: () => 236,
    ini: () => ({ k: 4 }),
    asas: () => [{ k: 'k', min: 1, max: 4, paso: 0.25, cara: XG.asa.xy, en: v => [BA.x0 + BA.w * v.k, BA.base - BA.h * v.k], de: (x, y) => ((x - BA.x0) * BA.w + (BA.base - y) * BA.h) / (BA.w * BA.w + BA.h * BA.h) }],
    ok: (v, p) => Math.abs(v.k * v.k - p.b[1] / p.a[1]) < 1e-9,
    sol: p => ({ k: Math.sqrt(p.b[1] / p.a[1]) }),
    texto: p => `${Math.sqrt(p.b[1] / p.a[1])} veces más alta y más ancha`,
    aviso: (v, p) => (v.k * v.k > p.b[1] / p.a[1] ? `Así el área de ${p.b[0]} es ${N(v.k * v.k)} veces la de ${p.a[0]}: el ojo ve el área, no solo el alto.` : `Ahora el área de ${p.b[0]} es solo ${N(v.k * v.k)} veces la de ${p.a[0]}.`),
    bien: v => `${v.k} veces más alta y ${v.k} más ancha: ${v.k} · ${v.k} = ${v.k * v.k} veces el área, como los kilos.`,
    vivo: (v, p) => `${p.b[0]}: ${v.k} veces más alta y ${v.k} veces más ancha.`,
    lee: v => `$${v.k} \\times ${v.k}$`,
    dib(v, K, p, f) {
      let s = K.t(20, 22, 'reciclaje en el periódico', 's tm', 'start') + K.l(16, BA.base, 324, BA.base, 'lm');
      s += bolsa(K, 50, BA.base - BA.h, BA.w, BA.h, 'fg') + K.t(64, BA.base + 16, `${p.a[0]}: ${p.a[1]} kg`, 's');
      const W = BA.w * v.k, H = BA.h * v.k;
      s += bolsa(K, BA.x0, BA.base - H, W, H, 'fa') + K.t(BA.x0 + W / 2, BA.base + 16, `${p.b[0]}: ${p.b[1]} kg`, 's');
      if (f > 0) {
        let q = '';
        for (let i = 0; i < Math.ceil(v.k - 1e-9); i++) for (let j = 0; j < Math.ceil(v.k - 1e-9); j++) {
          const w = BA.w * Math.min(1, v.k - i), h = BA.h * Math.min(1, v.k - j);
          q += K.r(BA.x0 + i * BA.w, BA.base - j * BA.h - h, w, h, 'fn d', 0);
        }
        s += K.f(f, q + K.t(258, 54, `área: ${N(v.k * v.k)} bolsas`, 's') + K.t(258, 70, `kilos: ${p.b[1] / p.a[1]} veces`, 's ta'));
      }
      return s;
    },
  });

  // 6 · El eje estirado (tacto, repara la escena): las rayas del eje están igual de separadas pero dicen números que no
  // avanzan igual. Se corren las rayas a su sitio honesto; las barras se redibujan con el eje del estudiante.
  const EE = { x: 70, y0: 210, u: 9 };
  const eeAlto = (v, val, p) => { const t = [[0, 0], ...p.ticks.map((q, i) => [q, v[`t${i}`]]), [p.top, 20]]; for (let i = 1; i < t.length; i++) if (val <= t[i][0]) return t[i - 1][1] + (val - t[i - 1][0]) / (t[i][0] - t[i - 1][0]) * (t[i][1] - t[i - 1][1]); return 20; };
  XG.tacto('eje-estirado', {
    guia: [['drag', 'Sube o baja cada raya del eje; las barras se redibujan con tu eje.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre las rayas del eje a su sitio.', alto: () => 236,
    ini: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, (i + 1) * 5])),
    asas: p => p.ticks.map((q, i) => ({ k: `t${i}`, min: 1, max: 19, paso: 1, cara: XG.asa.v, limita: v => p.ticks.every((z, j) => j === 0 || v[`t${j}`] > v[`t${j - 1}`]), en: v => [EE.x, EE.y0 - v[`t${i}`] * EE.u], de: (x, y) => (EE.y0 - y) / EE.u })),
    ok: (v, p) => p.ticks.every((q, i) => v[`t${i}`] === q / p.top * 20),
    sol: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, q / p.top * 20])),
    texto: p => p.ticks.map(q => `${q}: a ${q}/${p.top} de la altura`).join(', '),
    aviso: (v, p) => { const i = Math.max(0, p.ticks.findIndex((q, j) => v[`t${j}`] !== q / p.top * 20)); return `La raya del ${p.ticks[i]} debe quedar a la misma parte de la altura que ${p.ticks[i]} es de ${p.top}.`; },
    bien: (v, p) => `${p.ticks.map(q => `${q} es ${q}/${p.top} de ${p.top}`).join(', ')}: cada raya a esa parte de la altura. Ahora cada barra mide lo que debe.`,
    lee: (v, p) => `$${p.ticks.map((q, i) => `${q}\\!:\\ ${v[`t${i}`]}`).join(',\\ ')}$`,
    dib(v, K, p, f) {
      let s = K.l(EE.x, EE.y0, EE.x, EE.y0 - 20 * EE.u, 'lm gr') + K.l(EE.x, EE.y0, 320, EE.y0, 'lm');
      s += K.t(EE.x - 18, EE.y0 + 4, '0', 's tm', 'end') + K.l(EE.x, EE.y0 - 20 * EE.u, 320, EE.y0 - 20 * EE.u, 'ls') + K.t(EE.x - 18, EE.y0 - 20 * EE.u + 4, p.top, 's tm', 'end');
      p.ticks.forEach((q, i) => { const y = EE.y0 - v[`t${i}`] * EE.u; s += K.l(EE.x, y, 320, y, 'ls') + K.t(EE.x - 18, y + 4, q, 's', 'end'); });
      p.val.forEach(([nm, val], i) => {
        const x = 106 + i * 54, h = eeAlto(v, val, p) * EE.u;
        s += K.r(x, EE.y0 - h, 36, h, 'fa', 0) + K.t(x + 18, EE.y0 + 16, nm, 's') + K.t(x + 18, EE.y0 - h - 5, val, 's ta');
      });
      if (f > 0) { let q = ''; for (let z = 10; z < p.top; z += 10) q += K.l(EE.x, EE.y0 - z / p.top * 20 * EE.u, EE.x + 10, EE.y0 - z / p.top * 20 * EE.u, 'lo'); s += K.f(f, q); }
      return s;
    },
  });

  // 7 · El abanico (suelta): se abre un sector de la torta arrastrando su borde por el círculo; al soltar se rellena.
  const AB = { c: [170, 120], r: 82 };
  const abMeta = t => (t.pc ? t.pc * 3.6 : t.k ? t.k / t.n * 360 : t.fr[0] / t.fr[1] * 360);
  const abPunto = g => [AB.c[0] + AB.r * Math.sin(g * Math.PI / 180), AB.c[1] - AB.r * Math.cos(g * Math.PI / 180)];
  XG.suelta('abanico-grados', {
    guia: [['drag', 'Arrastra el borde del sector alrededor del círculo y suéltalo.', { tile: '●', slot: 'ahí' }]],
    alto: 228, ms: 1500,
    asa: () => ({ min: 9, max: 351, paso: 9, ini: 9, cara: XG.asa.xy, en: x => abPunto(x), de: (px, py) => { let g = Math.atan2(px - AB.c[0], AB.c[1] - py) * 180 / Math.PI; if (g < 0) g += 360; return g; } }),
    meta: t => abMeta(t),
    falla: (t, x) => `Abriste ${x}°: es el ${N(x / 3.6)} % del círculo y se pedía el ${N(abMeta(t) / 3.6)} %.`,
    cuenta: t => '$' + (t.pc ? `${t.pc / 100} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : t.k ? `\\tfrac{${t.k}}{${t.n}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : `\\tfrac{${t.fr[0]}}{${t.fr[1]}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ`) + '$',
    dib(t, x, K, p, f) {
      const [cx, cy] = AB.c;
      let s = K.c(cx, cy, AB.r, 'fc');
      for (let g = 0; g < 360; g += 9) { const [a, b] = K.at(cx, cy, AB.r, 90 - g), [c2, d2] = K.at(cx, cy, AB.r - (g % 45 ? 4 : 9), 90 - g); s += K.l(a, b, c2, d2, 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, tx]) => { const [a, b] = K.at(cx, cy, AB.r + 15, 90 - g); s += K.t(a, b + 4, tx, 's tm'); });
      s += K.sec(cx, cy, AB.r, 90 - x, 90, f > 0 ? 'fA' : 'fa') + K.l(cx, cy, cx, cy - AB.r, 'lm');
      if (f > 0.5) s += K.f((f - 0.5) * 2, K.t(cx, cy + 5, `${x}°`, 'b'));
      return s;
    },
  });

  return { suma, N };
})();
;
//#archivo js/games/ma-datos.js
// Preicfes · Matemáticas · mundo icf-ma-datos: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: datos-1 la redacción del periódico «El Vigía» (Marta revisa las gráficas antes de imprimir), datos-2 el estadio
// del club juvenil (la entrenadora Paola y sus estadísticas) y datos-3 la encuestadora (Laura y los sondeos del municipio).
const MADAT = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const suma = a => a.reduce((s, x) => s + x, 0);
  const media = a => suma(a) / a.length;
  const mediana = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  const moda = a => {   // la moda única, o null si hay empate
    const c = {}; a.forEach(x => { c[x] = (c[x] || 0) + 1; });
    const mx = Math.max(...Object.values(c)), ks = Object.keys(c).filter(k => c[k] === mx);
    return ks.length === 1 && mx > 1 ? +ks[0] : null;
  };
  const DRAG = { tile: '●', slot: 'ahí' };
  // Riel horizontal de una palanca (como el tablero del taxímetro).
  const riel = (K, y, a, w, mn, mx, ps, et, val) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(a, y, a + w, y, 'lm gr');
    const n = Math.round((mx - mn) / ps);
    for (let i = 0; i <= n; i += Math.max(1, Math.round(n / 10))) s += K.l(a + i / n * w, y - 3, a + i / n * w, y + 3, 'lm');
    return s + K.t(a + w + 8, y + 4, val, 's ta', 'start');
  };
  const enR = (a, w, mn, mx, x) => a + (x - mn) / (mx - mn) * w;
  const deR = (a, w, mn, mx, px) => mn + (px - a) / w * (mx - mn);

  // ══════════════ icf-ma-datos-1 · Leer tablas y gráficas (la redacción de «El Vigía») ══════════════

  // La tinta se corrió y la gráfica perdió los números del eje. Con dos datos de la libreta del periodista se reconstruye la
  // escala: dónde empieza el eje (el piso) y cuánto vale cada raya. Al lanzar, la rotativa imprime los números.
  const RE = { base: 176, L: 22, bx: i => 64 + i * 34, a: 84, w: 150, y1: 206, y2: 228 };
  const reLee = (v, u) => v.b + v.p * u;
  const reSol = p => { const [[i, x], [j, y]] = p.saben, ui = p.barras[i][1], uj = p.barras[j][1], m = (y - x) / (uj - ui); return { b: x - m * ui, p: m }; };
  XG.ensayo('rotula-eje', {
    guia: [['drag', 'Ajusta el piso del eje y lo que vale cada raya, y toca ▶: la rotativa imprime los números.', DRAG]],
    pie: 'Reconstruye la escala del eje y lanza la rotativa.', alto: () => 244, ms: 2400,
    lanza: () => [314, 150],
    ini: p => ({ b: p.bmin, p: p.pmin }),
    asas: p => [['b', p.bmin, p.bmax, p.bpaso, RE.y1], ['p', p.pmin, p.pmax, p.ppaso, RE.y2]].map(([k, mn, mx, ps, y]) => ({ k, min: mn, max: mx, paso: ps, teclaH: true, cara: XG.asa.h, en: v => [enR(RE.a, RE.w, mn, mx, v[k]), y], de: x => deR(RE.a, RE.w, mn, mx, x) })),
    logra: (v, p) => p.saben.every(([i, x]) => casi(reLee(v, p.barras[i][1]), x)),
    resultado: (v, p) => `Con piso ${v.b} y ${v.p} por raya, ${p.saben.map(([i]) => `${p.barras[i][0]} marcaría ${r2(reLee(v, p.barras[i][1]))}`).join(' y ')}.`,
    sol: p => reSol(p), texto: p => { const s = reSol(p); return `el eje empieza en ${s.b} y cada raya vale ${s.p}`; },
    aviso: (v, p) => { const [[i, x], [j, y]] = p.saben; return `Entre ${p.barras[i][0]} y ${p.barras[j][0]} hay ${p.barras[j][1] - p.barras[i][1]} rayas y ${y - x} de diferencia: eso dice cuánto vale cada raya. Luego bájate hasta la raya de abajo.`; },
    bien: (v, p) => { const s = reSol(p); return `Cada raya vale ${s.p} y el eje no empieza en 0, sino en ${s.b}: por eso las barras se ven más distintas de lo que son.`; },
    lee: v => `$\\text{valor} = ${v.b} + ${v.p} \\cdot \\text{rayas}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(10, 10, 214, 184, 'fc', 2) + K.t(117, 26, 'VENTAS DE LA SEMANA', 's tm');
      for (let i = 0; i <= 6; i++) {
        const y = RE.base - i * RE.L;
        s += K.l(44, y, 216, y, i ? 'ls' : 'lm');
        s += t > 0 ? K.f(t, K.t(40, y + 4, r2(reLee(v, i)), 's', 'end')) : K.c(30, y, 5, 'fM rastro');
      }
      p.barras.forEach(([et, u], i) => {
        const x = RE.bx(i), top = RE.base - u * RE.L;
        s += K.r(x - 12, top, 24, RE.base - top, p.saben.some(q => q[0] === i) ? 'fg' : 'fa', 2) + K.t(x, RE.base + 14, et, 's tm');
        if (t > 0) s += K.f(t, K.t(x, top - 5, r2(reLee(v, u)), 's'));
      });
      // La libreta del periodista.
      s += K.r(232, 30, 96, 92, 'fc', 4) + K.t(280, 46, 'libreta', 's tm');
      p.saben.forEach(([i, x], k) => {
        s += K.t(240, 68 + k * 22, p.barras[i][0], 's', 'start') + K.t(320, 68 + k * 22, x, 's tg', 'end');
        if (t >= 1) s += K.r(236, 54 + k * 22, 88, 20, casi(reLee(v, p.barras[i][1]), x) ? 'bien' : 'mal', 4);
      });
      mem.rastros.forEach((r, k) => { s += K.t(280, 136 + k * 12, `${r.v.b} y ${r.v.p}`, 's tm rastro'); });
      return s + riel(K, RE.y1, RE.a, RE.w, p.bmin, p.bmax, p.bpaso, 'piso', v.b) + riel(K, RE.y2, RE.a, RE.w, p.pmin, p.pmax, p.ppaso, 'por raya', v.p);
    },
  });

  // La tabla manchada: dos casillas se borraron con la tinta. Una se recupera por su fila y la otra por su columna; al comprobar,
  // la tabla entera se llena y cuadran todos los totales.
  const TM = { x: [8, 64, 110, 156, 202, 248], y: [40, 64, 94, 124, 154], g: [282, 320], g0: 196, gh: 140 };
  const tmY = (p, x) => TM.g0 - x / p.max * TM.gh;
  XG.tacto('tabla-manchada', {
    guia: [['drag', 'Sube o baja las dos reglas de tinta hasta el número que va en cada casilla manchada.', DRAG]],
    pie: 'Arrastra las dos reglas de tinta.', alto: () => 222,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TM.g[i], tmY(p, v[k])], de: (x, y) => (TM.g0 - y) / TM.gh * p.max })),
    ok: (v, p) => v.a === p.ver[p.a[0]][p.a[1]] && v.b === p.ver[p.b[0]][p.b[1]],
    sol: p => ({ a: p.ver[p.a[0]][p.a[1]], b: p.ver[p.b[0]][p.b[1]] }),
    texto: p => `a = ${p.ver[p.a[0]][p.a[1]]} y b = ${p.ver[p.b[0]][p.b[1]]}`,
    vivo: v => `$a = ${v.a}, \\; b = ${v.b}$`,
    dib(v, K, p, f) {
      let s = K.t(124, 26, 'LECTORES DE EL VIGÍA', 's tm');
      p.cols.forEach((c, j) => { s += K.t((TM.x[j + 1] + TM.x[j + 2]) / 2, 58, c, 's tm'); });
      for (let i = 0; i < 4; i++) s += K.l(TM.x[0], TM.y[i + 1], TM.x[5], TM.y[i + 1], i === 2 ? 'lm' : 'ls');
      s += K.l(TM.x[4], TM.y[0] + 10, TM.x[4], TM.y[4], 'lm');
      p.filas.forEach((fi, i) => {
        s += K.t(TM.x[0] + 2, TM.y[i + 1] + 20, fi, 's', 'start');
        p.ver[i].forEach((x, j) => {
          const cx = (TM.x[j + 1] + TM.x[j + 2]) / 2, cy = TM.y[i + 1] + 20, es = q => q[0] === i && q[1] === j;
          if (es(p.a) || es(p.b)) {
            const k = es(p.a) ? 'a' : 'b', bien = v[k] === x;
            s += K.r(cx - 19, cy - 15, 38, 22, f ? (bien ? 'fo' : 'ff') : 'fg', 8) + K.t(cx, cy, f ? x : `${k}: ${v[k]}`, 's');
          } else if (p.ocultos.some(q => q[0] === i && q[1] === j)) s += f ? K.f(f, K.t(cx, cy, x, 's to')) : K.c(cx, cy - 4, 9, 'fM rastro');
          else s += K.t(cx, cy, x, 's');
        });
      });
      ['a', 'b'].forEach((k, i) => {
        s += K.l(TM.g[i], TM.g0, TM.g[i], TM.g0 - TM.gh, 'lm gr') + K.t(TM.g[i], 214, k, 'b tg');
        for (let x = 0; x <= p.max; x += 10) s += K.l(TM.g[i] - 4, tmY(p, x), TM.g[i] + 4, tmY(p, x), 'lm');
      });
      return s;
    },
    aviso: (v, p) => (v.a !== p.ver[p.a[0]][p.a[1]] ? `La casilla a está en la fila de ${p.filas[p.a[0]]}: esa fila tiene su total completo. Quítale lo que ya se ve.`
      : `La casilla b está en la columna de ${p.cols[p.b[1]]}: esa columna tiene su total. Quítale lo que ya se ve.`),
    bien: () => 'Una casilla sale de su fila y la otra de su columna: en una tabla de doble entrada los totales mandan en las dos direcciones.',
    lee: (v, p) => `$${p.ver[p.a[0]].slice(0, 3).join(' + ')} = ${p.ver[p.a[0]][3]}$`,
  });

  // De las barras a la torta: la gráfica de barras tiene su escala; con ella se lee cada categoría y se abren los sectores de la
  // torta (360° es el total, que no está escrito: hay que sumar).
  const TB = { x0: 34, base: 186, h: 140, cx: 252, cy: 104, r: 66 };
  const tbAng = (x, y) => { let a = Math.atan2(x - TB.cx, TB.cy - y) * 180 / Math.PI; if (a < 0) a += 360; return a; };
  const tbEn = (a, r = TB.r) => [TB.cx + r * Math.sin(a * Math.PI / 180), TB.cy - r * Math.cos(a * Math.PI / 180)];
  const tbSol = p => { const T = suma(p.vals); return { a: p.vals[0] / T * 360, b: (p.vals[0] + p.vals[1]) / T * 360 }; };
  const TBC = ['fa', 'fg', 'fo'];
  XG.tacto('torta-desde-barras', {
    guia: [['drag', 'Gira los dos bordes de la torta hasta que cada sector tenga su parte de la vuelta.', DRAG]],
    pie: 'Arrastra los dos bordes de los sectores.', alto: () => 232,
    ini: () => ({ a: 120, b: 240 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 6, max: 354, paso: 6, limita: v => v.a < v.b, en: v => tbEn(v[k]), de: (x, y) => tbAng(x, y) })),
    ok: (v, p) => { const s = tbSol(p); return casi(v.a, s.a) && casi(v.b, s.b); },
    sol: p => tbSol(p), texto: p => { const s = tbSol(p); return `${p.cats[0]} hasta ${s.a}° y ${p.cats[1]} hasta ${s.b}°`; },
    dib(v, K, p, f) {
      let s = K.t(90, 22, p.titulo, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(TB.x0, TB.base - y / p.ym * TB.h, 148, TB.base - y / p.ym * TB.h, y ? 'ls' : 'lm') + K.t(TB.x0 - 4, TB.base - y / p.ym * TB.h + 4, y, 's tm', 'end');
      p.vals.forEach((x, i) => { const bx = 56 + i * 34, top = TB.base - x / p.ym * TB.h; s += K.r(bx - 12, top, 24, TB.base - top, TBC[i], 2) + K.t(bx, TB.base + 14, p.cats[i], 's tm'); });
      const ang = [0, v.a, v.b, 360];
      for (let i = 0; i < 3; i++) s += K.sec(TB.cx, TB.cy, TB.r, 90 - ang[i + 1], 90 - ang[i], TBC[i]);
      s += K.l(TB.cx, TB.cy, TB.cx, TB.cy - TB.r, 'lm');
      if (f) {
        const T = suma(p.vals), sol = tbSol(p), sa = [0, sol.a, sol.b, 360];
        p.vals.forEach((x, i) => { const [tx, ty] = tbEn((sa[i] + sa[i + 1]) / 2, TB.r * 0.6); s += K.f(f, K.t(tx, ty + 4, `${r2(x / T * 100)} %`, 's')); });
        s += K.f(f, K.l(TB.cx, TB.cy, ...tbEn(sol.a, TB.r + 8), 'lo d') + K.l(TB.cx, TB.cy, ...tbEn(sol.b, TB.r + 8), 'lo d'));
      }
      return s + p.cats.map((c, i) => K.r(186 + i * 50, 200, 10, 10, TBC[i], 2) + K.t(199 + i * 50, 209, c, 's', 'start')).join('');
    },
    aviso: (v, p) => `Lee cada barra con la escala (las rayas van de ${p.sy} en ${p.sy}), súmalas para el total y piensa qué fracción de la vuelta le toca a cada una.`,
    bien: (v, p) => { const T = suma(p.vals); return `En total son ${T}: ${p.vals.map((x, i) => `${p.cats[i]} ${x} de ${T}`).join(', ')}. Cada fracción del total es la misma fracción de 360°.`; },
    lee: (v, p) => { const T = suma(p.vals); return `$\\tfrac{${p.vals[0]}}{${T}} \\cdot 360^\\circ = ${r2(p.vals[0] / T * 360)}^\\circ$`; },
  });

  // El precio que sube y vuelve: el café subió un porcentaje en enero; ¿cuánto debe bajar en febrero para volver a lo de diciembre?
  // La palanca pone la bajada y la gráfica corre. El error típico: bajar el mismo porcentaje que subió.
  const VP = { X: [84, 166, 248], a: 100, w: 140, ry: 222 };
  const vpY = (p, x) => 196 - (x - p.lo) / (p.hi - p.lo) * 140;
  const vpFin = (v, p) => p.antes * (1 + p.sube / 100) * (1 - v.q / 100);
  XG.ensayo('vuelve-precio', {
    guia: [['drag', 'Mueve la palanca de la bajada de febrero y toca ▶: la gráfica del precio corre.', DRAG]],
    pie: 'Pon la bajada de febrero y lanza la gráfica.', alto: () => 240, ms: 2400, vive: true,
    lanza: () => [314, 110],
    ini: () => ({ q: 0 }),
    asas: p => [{ k: 'q', min: 0, max: p.qmax, paso: p.qpaso, teclaH: true, cara: XG.asa.h, en: v => [enR(VP.a, VP.w, 0, p.qmax, v.q), VP.ry], de: x => deR(VP.a, VP.w, 0, p.qmax, x) }],
    logra: (v, p) => casi(vpFin(v, p), p.antes),
    resultado: (v, p) => { const f = vpFin(v, p); return `Bajando ${v.q} % en febrero, el café cerró en ${mil(f)}: ${casi(f, p.antes) ? 'igual que en diciembre.' : f > p.antes ? 'más caro que en diciembre.' : 'más barato que en diciembre.'}`; },
    sol: p => ({ q: r2(100 - 100 / (1 + p.sube / 100)) }), texto: p => `bajar ${r2(100 - 100 / (1 + p.sube / 100))} %`,
    aviso: (v, p) => `La subida se calculó sobre ${mil(p.antes)}; la bajada se calcula sobre el precio de enero, que es mayor. Quitar el mismo porcentaje quita más pesos.`,
    bien: (v, p) => { const e = p.antes * (1 + p.sube / 100); return `En enero vale ${mil(e)}; para volver hay que quitarle ${mil(e - p.antes)}, que de ${mil(e)} es el ${r2((e - p.antes) / e * 100)} %.`; },
    lee: (v, p) => `$${p.antes} \\cdot ${r2(1 + p.sube / 100)} \\cdot ${r2(1 - v.q / 100)} = ${r2(vpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const Y = x => vpY(p, Math.max(p.lo, x)), e = p.antes * (1 + p.sube / 100), fin = vpFin(v, p);
      // La cinta de la bolsa que corre arriba.
      const off = t > 0 ? 0 : ((mem.reloj || 0) * 30) % 170;
      let s = K.r(10, 10, 320, 20, 'fz', 3);
      for (let k = -1; k < 2; k++) s += K.t(20 + k * 170 + off, 25, `CAFÉ ▲ ${p.sube} %  ARROZ ▼ 3 %`, 's tc', 'start');
      s += K.r(0, 8, 10, 24, 'fc sn', 0) + K.r(330, 8, 10, 24, 'fc sn', 0);
      for (let x = p.lo; x <= p.hi; x += p.sy) s += K.l(54, vpY(p, x), 280, vpY(p, x), x === p.lo ? 'lm' : 'ls') + K.t(50, vpY(p, x) + 4, mil(x), 's tm', 'end');
      ['diciembre', 'enero', 'febrero'].forEach((m, i) => { s += K.t(VP.X[i], 210, m, 's tm'); });
      s += K.l(54, Y(p.antes), 280, Y(p.antes), 'lg d') + K.c(VP.X[0], Y(p.antes), 5, 'fG') + K.c(VP.X[1], Y(e), 5, 'fA') + K.l(VP.X[0], Y(p.antes), VP.X[1], Y(e), 'la gr');
      mem.rastros.forEach(r => { s += K.l(VP.X[1], Y(e), VP.X[2], Y(vpFin(r.v, p)), 'lm rastro'); });
      if (t > 0) { const yy = e + (fin - e) * t, xx = VP.X[1] + (VP.X[2] - VP.X[1]) * t; s += K.l(VP.X[1], Y(e), xx, Y(yy), 'la gr') + K.c(xx, Y(yy), 5, 'fF'); }
      if (t >= 1) s += K.r(258, Y(fin) + 8, 62, 20, casi(fin, p.antes) ? 'bien' : 'mal', 4) + K.t(289, Y(fin) + 23, mil(fin), 's');
      return s + riel(K, VP.ry, VP.a, VP.w, 0, p.qmax, p.qpaso, 'baja feb.', `${v.q} %`);
    },
  });

  // El titular contra su gráfica: «si en marzo la línea sube más que en febrero, marzo creció más en porcentaje». Se arrastra el
  // punto de marzo hasta un caso que lo desmienta: sube más suscriptores, pero crece menos en porcentaje.
  const TC = { X: [80, 170, 260], base: 196, h: 130 };
  const tcY = (p, x) => TC.base - x / p.ym * TC.h;
  const tcOk = (v, p) => { const [a, b] = p.vals; return v.m - b > b - a && (v.m - b) / b < (b - a) / a; };
  XG.tacto('titular-contra', {
    guia: [['drag', 'Sube o baja el punto de marzo hasta un valor que desmienta el titular.', DRAG]],
    pie: 'Arrastra el punto de marzo.', alto: () => 222,
    ini: p => ({ m: p.vals[1] }),
    asas: p => [{ k: 'm', min: p.min, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [TC.X[2], tcY(p, v.m)], de: (x, y) => (TC.base - y) / TC.h * p.ym }],
    ok: (v, p) => tcOk(v, p),
    sol: p => { let m = p.vals[1] * 2 - p.vals[0] + p.paso; while (!tcOk({ m }, p) && m < p.ym) m += p.paso; return { m }; },
    texto: p => { const [a, b] = p.vals; return `más de ${2 * b - a} y menos de ${b + b * (b - a) / a}`; },
    vivo: v => `marzo: ${v.m} suscriptores`,
    dib(v, K, p, f) {
      let s = K.r(10, 10, 320, 46, 'fc', 2) + K.r(10, 10, 320, 5, 'fz', 0) + K.t(170, 32, '«Marzo sube más que febrero:', 's') + K.t(170, 49, 'creció más en porcentaje»', 's');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(40, tcY(p, y), 300, tcY(p, y), y ? 'ls' : 'lm') + K.t(36, tcY(p, y) + 4, y, 's tm', 'end');
      const pts = [...p.vals, v.m].map((y, i) => [TC.X[i], tcY(p, y)]);
      s += K.pl(pts, 'la gr') + pts.slice(0, 2).map(([x, y]) => K.c(x, y, 5, 'fG')).join('');
      ['enero', 'febrero', 'marzo'].forEach((m, i) => { s += K.t(TC.X[i], 212, m, 's tm'); });
      if (f) {
        const [a, b] = p.vals;
        s += K.f(f, K.t(120, tcY(p, (a + b) / 2) + 18, `+${b - a} (${r2((b - a) / a * 100)} %)`, 's to') + K.t(206, tcY(p, (b + v.m) / 2) - 14, `+${v.m - b} (${r2((v.m - b) / b * 100)} %)`, `s ${tcOk(v, p) ? 'to' : 'tf'}`, 'end'));
      }
      return s;
    },
    aviso: (v, p) => { const [a, b] = p.vals; return v.m - b <= b - a ? `Así marzo no sube más que febrero, que subió ${b - a}. Primero tiene que subir más.` : `Así marzo sí crece más en porcentaje y el titular quedaría bien. El porcentaje de marzo se calcula sobre ${b}, no sobre ${a}.`; },
    bien: (v, p) => { const [a, b] = p.vals; return `Marzo sube ${v.m - b}, más que ${b - a}, pero sobre ${b} es solo el ${r2((v.m - b) / b * 100)} %, menos que el ${r2((b - a) / a * 100)} % de febrero. El titular se cae.`; },
    lee: (v, p) => `$\\tfrac{${v.m} - ${p.vals[1]}}{${p.vals[1]}} = ${r2((v.m - p.vals[1]) / p.vals[1] * 100)}\\,\\%$`,
  });

  // Dos gráficas con escalas distintas: se lee la de un municipio y se sube la barra del otro hasta lo que le toca (unas veces más).
  const DE = { base: 186, h: 136, xa: 90, xb: 250 };
  const deVal = p => p.a * p.veces;
  XG.tacto('dos-escalas', {
    guia: [['drag', 'Sube la barra de la gráfica de la derecha hasta lo que le toca, leyendo bien cada escala.', DRAG]],
    pie: 'Arrastra la barra de la derecha.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.bm, paso: p.paso, cara: XG.asa.v, en: v => [DE.xb, DE.base - v.b / p.bm * DE.h], de: (x, y) => (DE.base - y) / DE.h * p.bm }],
    ok: (v, p) => casi(v.b, deVal(p)),
    sol: p => ({ b: deVal(p) }), texto: p => `${deVal(p)} mm`,
    dib(v, K, p, f) {
      let s = '';
      [[p.ca, DE.xa, p.am, p.as], [p.cb, DE.xb, p.bm, p.bs]].forEach(([et, x, m, st], i) => {
        const x0 = x - 50;
        s += K.r(x - 82, 12, 156, 204, 'fc', 2) + K.t(x - 4, 30, et, 's tm');
        for (let y = 0; y <= m; y += st) s += K.l(x0, DE.base - y / m * DE.h, x0 + 110, DE.base - y / m * DE.h, y ? 'ls' : 'lm') + K.t(x0 - 4, DE.base - y / m * DE.h + 4, y, 's tm', 'end');
        const val = i ? v.b : p.a, top = DE.base - val / m * DE.h;
        s += K.r(x - 16, top, 32, DE.base - top, i ? 'fg' : 'fa', 2) + K.t(x - 4, DE.base + 18, 'mm de lluvia', 's tm');
        if (f) s += K.f(f, K.t(x, top - 6, val, 's'));
      });
      return s;
    },
    aviso: (v, p) => `Primero lee la barra de ${p.ca}: sus rayas van de ${p.as} en ${p.as}. Después mira que en ${p.cb} cada raya vale ${p.bs}, no lo mismo.`,
    bien: (v, p) => `${p.ca} marca ${p.a} mm; ${p.veces} veces eso son ${deVal(p)} mm, que en la otra escala queda en otro lugar aunque las barras se parezcan.`,
    lee: (v, p) => `$${p.a} \\cdot ${p.veces} = ${deVal(p)}$`,
  });

  // En movimiento (al gimnasio): la rotativa. Se sube la barra nueva hasta su valor y, al soltarla, el rodillo la imprime.
  const PB = { base: 186, h: 140, max: 150, xa: 120, xb: 200 };
  const pbY = x => PB.base - x / PB.max * PB.h;
  XG.suelta('prensa-barra', {
    guia: [['drag', 'Sube la barra nueva hasta su valor y suéltala: la rotativa la imprime.', DRAG]],
    alto: 214, ms: 1800, pie: 'Sube la barra y suéltala.',
    asa: () => ({ min: 0, max: PB.max, paso: 2, ini: 0, cara: XG.asa.v, en: x => [PB.xb, pbY(x)], de: (px, py) => (PB.base - py) / PB.h * PB.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(10, 10, 320, 196, 'fc', 2) + K.t(290, 34, 'EL VIGÍA', 's tm');
      for (let y = 0; y <= PB.max; y += 30) s += K.l(56, pbY(y), 250, pbY(y), y ? 'ls' : 'lm') + K.t(52, pbY(y) + 4, y, 's tm', 'end');
      if (t.antes) s += K.r(PB.xa - 18, pbY(t.antes[1]), 36, PB.base - pbY(t.antes[1]), 'fa', 2) + K.t(PB.xa, PB.base + 14, t.antes[0], 's tm') + K.t(PB.xa, pbY(t.antes[1]) - 6, t.antes[1], 's');
      if (t.torta) { const [g] = t.torta; s += K.c(PB.xa, 90, 30, 'fc') + K.sec(PB.xa, 90, 30, 90 - g, 90, 'fg') + K.t(PB.xa, 140, `${g}°`, 's tm'); }
      s += K.r(PB.xb - 18, pbY(x), 36, PB.base - pbY(x), 'fg', 2) + K.t(PB.xb, PB.base + 14, t.nuevo, 's tm');
      if (f > 0) {
        const rx = 40 + 260 * Math.min(1, f);
        s += K.r(rx - 8, 18, 16, 176, 'fz', 8);
        if (f >= 1) s += K.r(PB.xb - 26, pbY(x) - 26, 52, 20, casi(x, t.r) ? 'bien' : 'mal', 4) + K.t(PB.xb, pbY(x) - 11, x, 's');
      }
      return s;
    },
    falla: (t, x) => (t.antes ? `Con ${x} el cambio sería de ${r2(x - t.antes[1])}, el ${r2((x - t.antes[1]) / t.antes[1] * 100)} % de ${t.antes[1]}.` : `Con ${x} serían ${r2(x / t.torta[1] * 360)}° de la torta, no ${t.torta[0]}°.`),
    cuenta: t => (t.antes ? `$${t.antes[1]} \\cdot ${r2(t.r / t.antes[1])} = ${t.r}$` : `$\\tfrac{${t.torta[0]}}{360} \\cdot ${t.torta[1]} = ${t.r}$`),
  });

  // ══════════════ icf-ma-datos-2 · Promedio, mediana y moda (el estadio del club juvenil) ══════════════

  // El balancín: los datos son pesas sobre una regla y el promedio es el punto de equilibrio. Un dato extremo cambia; antes de
  // verlo, se predice dónde quedará el equilibrio y dónde la mediana. El error típico: creer que la mediana se mueve igual.
  const BL = { x: u => 20 + u * 10, y: 128 };
  const blDatos = p => p.datos.map((d, i) => (i === p.cambia[0] ? p.cambia[1] : d));
  XG.ensayo('balancin-datos', {
    guia: [['drag', 'Pon el triángulo en el nuevo equilibrio y la bandera en la nueva mediana; toca ▶ y mira.', DRAG]],
    pie: 'Predice el nuevo equilibrio y la nueva mediana, y lanza.', alto: () => 226, ms: 3000,
    lanza: () => [314, 34],
    ini: p => ({ f: media(p.datos), m: mediana(p.datos) }),
    asas: () => [
      { k: 'f', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.f), 172], de: x => (x - 20) / 10 },
      { k: 'm', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.m), 64], de: x => (x - 20) / 10 },
    ],
    logra: (v, p) => casi(v.f, media(blDatos(p))) && casi(v.m, mediana(blDatos(p))),
    resultado: (v, p) => {
      const M = media(blDatos(p)), lado = v.f < M ? 'derecha' : v.f > M ? 'izquierda' : '';
      return `${lado ? `Sobre tu triángulo el balancín se fue a la ${lado}` : 'El balancín quedó quieto sobre tu triángulo'}; tu bandera ${casi(v.m, mediana(blDatos(p))) ? 'sí' : 'no'} quedó en el dato del centro.`;
    },
    sol: p => ({ f: media(blDatos(p)), m: mediana(blDatos(p)) }),
    texto: p => `equilibrio en ${r2(media(blDatos(p)))} y mediana en ${mediana(blDatos(p))}`,
    aviso: (v, p) => `El dato que cambió suma ${p.cambia[1] - p.datos[p.cambia[0]]} más al total: repártelo entre los ${p.datos.length} datos. Y la mediana solo mira quién queda en el centro de la fila.`,
    bien: (v, p) => { const d = blDatos(p); return `Suman ${suma(d)}: el equilibrio pasa a ${r2(media(d))}. El dato del centro sigue siendo ${mediana(d)}: a la mediana no le importa cuán lejos se fue el extremo.`; },
    lee: (v, p) => { const d = blDatos(p); return `$\\bar{x} = \\tfrac{${suma(d)}}{${d.length}} = ${r2(media(d))}, \\; \\text{Me} = ${mediana(d)}$`; },
    dib(v, K, p, t, mem) {
      const d0 = p.datos, d1 = blDatos(p), i = p.cambia[0], M = media(d1);
      const mov = Math.min(1, t * 2), pos = d0.map((x, k) => (k === i ? x + (d1[k] - x) * (t > 0 ? mov : 0) : x));
      const tilt = t > 0.5 ? Math.max(-9, Math.min(9, (M - v.f) * 1.4)) * Math.min(1, (t - 0.5) * 2) : 0, piv = t > 0.5 ? v.f : media(d0);
      const rot = (x, y) => { const a = tilt * Math.PI / 180, dx = x - BL.x(piv), dy = y - BL.y; return [BL.x(piv) + dx * Math.cos(a) - dy * Math.sin(a), BL.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
      let s = K.t(20, 22, `antes: equilibrio en ${r2(media(d0))}, mediana ${mediana(d0)}`, 's tm', 'start');
      s += K.t(20, 38, `cambia: ${d0[i]} → ${d1[i]}`, 's tf', 'start');
      s += K.l(20, 198, 320, 198, 'lm');
      for (let u = 0; u <= 30; u += 2) s += K.l(BL.x(u), 194, BL.x(u), 202, 'lm') + (u % 6 ? '' : K.t(BL.x(u), 216, u, 's tm'));
      const [a1, a2] = [rot(BL.x(0), BL.y), rot(BL.x(30), BL.y)];
      s += K.l(a1[0], a1[1], a2[0], a2[1], 'la gr');
      pos.forEach((x, k) => { const [cx, cy] = rot(BL.x(x), BL.y - 9); s += K.r(cx - 7, cy - 7, 14, 14, k === i ? 'fF' : 'fA', 3); });
      s += K.p([[BL.x(piv), BL.y + 2], [BL.x(piv) - 9, BL.y + 18], [BL.x(piv) + 9, BL.y + 18]], 'fz');
      mem.rastros.forEach(r => { s += K.c(BL.x(r.v.f), 186, 3, 'fM rastro') + K.c(BL.x(r.v.m), 50, 3, 'fM rastro'); });
      s += K.l(BL.x(v.f), 150, BL.x(v.f), 186, 'lm d') + K.t(BL.x(v.f), 160, 'promedio', 's tm') + K.l(BL.x(v.m), 72, BL.x(v.m), 104, 'lg d') + K.t(BL.x(v.m) + 14, 68, 'mediana', 's tg', 'start');
      if (t >= 0.75) { const Md = mediana(d1); s += K.f((t - 0.75) * 4, K.p([[BL.x(Md), 88], [BL.x(Md) + 12, 93], [BL.x(Md), 98]], 'fG')); }
      return s;
    },
  });

  // Cinco notas que cumplen a la vez el promedio, la mediana y la moda pedidos: los cinco jueces suben sus paletas. La fila de abajo
  // las ordena sola; los resúmenes solo salen al comprobar.
  const CN = { x: i => 60 + i * 54, y0: 186, h: 130 };
  const cnY = (p, x) => CN.y0 - (x - p.lo) / (p.hi - p.lo) * CN.h;
  const cnVals = v => [0, 1, 2, 3, 4].map(i => v[`n${i}`]);
  const cnOk = (v, p) => { const a = cnVals(v), mo = moda(a); return casi(media(a), p.media) && casi(mediana(a), p.mediana) && mo !== null && casi(mo, p.moda); };
  XG.tacto('cinco-notas', {
    guia: [['drag', 'Sube o baja la paleta de cada juez hasta que las cinco notas cumplan las tres condiciones.', DRAG]],
    pie: 'Arrastra la paleta de cada juez.', alto: () => 236,
    ini: p => Object.fromEntries([0, 1, 2, 3, 4].map(i => [`n${i}`, p.lo])),
    asas: p => [0, 1, 2, 3, 4].map(i => ({ k: `n${i}`, min: p.lo, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [CN.x(i), cnY(p, v[`n${i}`])], de: (x, y) => p.lo + (CN.y0 - y) / CN.h * (p.hi - p.lo) })),
    ok: (v, p) => cnOk(v, p),
    sol: p => Object.fromEntries(p.ejemplo.map((x, i) => [`n${i}`, x])), texto: p => p.ejemplo.join(', '),
    dib(v, K, p, f) {
      let s = K.t(170, 20, `promedio ${p.media} · mediana ${p.mediana} · moda ${p.moda}`, 's tg');
      for (let x = p.lo; x <= p.hi; x += 1) s += K.l(30, cnY(p, x), 300, cnY(p, x), 'ls') + K.t(26, cnY(p, x) + 4, x, 's tm', 'end');
      [0, 1, 2, 3, 4].forEach(i => { const x = CN.x(i), y = cnY(p, v[`n${i}`]); s += K.l(x, y, x, CN.y0 + 4, 'lm gr') + K.r(x - 16, y - 12, 32, 24, 'fc', 6) + K.t(x, y + 4, v[`n${i}`], 's') + K.t(x, CN.y0 + 18, `juez ${i + 1}`, 's tm'); });
      // La fila ordenada (sin resúmenes).
      const ord = cnVals(v).sort((a, b) => a - b), X = x => 40 + (x - p.lo) / (p.hi - p.lo) * 260;
      s += K.l(40, 226, 300, 226, 'lm');
      const vistos = {};
      ord.forEach(x => { vistos[x] = (vistos[x] || 0) + 1; s += K.c(X(x), 222 - (vistos[x] - 1) * 8, 3.5, 'fA'); });
      if (f) { const a = cnVals(v); s += K.f(f, K.l(30, cnY(p, media(a)), 300, cnY(p, media(a)), 'lo d') + K.t(304, cnY(p, media(a)) + 4, `${r2(media(a))}`, 's to', 'start')); }
      return s;
    },
    aviso: (v, p) => {
      const a = cnVals(v), mo = moda(a);
      if (!casi(mediana(a), p.mediana)) return 'Ordénalas de menor a mayor: la del medio tiene que ser la mediana pedida.';
      if (mo === null || !casi(mo, p.moda)) return 'La moda debe repetirse más que cualquier otra nota, y sin empates.';
      return `Las cinco deben sumar ${r2(p.media * 5)}: así el promedio da lo pedido.`;
    },
    bien: (v, p) => `Suman ${r2(p.media * 5)}, la del centro es ${p.mediana} y la que más se repite es ${p.moda}: las tres condiciones a la vez.`,
    lee: v => `$${cnVals(v).sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El estadio con dos tribunas: la norte tiene su número de hinchas y su edad promedio; la sur, otra edad promedio. Se elige
  // cuántos llegan a la sur para que la edad promedio de todo el estadio sea la pedida. El error típico: promediar los dos promedios.
  const EP = { a: 84, w: 150, ry: 230 };
  const epEdad = (v, p) => (p.n1 * p.e1 + v.n * p.e2) / (p.n1 + v.n);
  XG.ensayo('estadio-promedio', {
    guia: [['drag', 'Mueve los hinchas de la tribuna sur y toca ▶: entran y el tablero calcula la edad promedio.', DRAG]],
    pie: 'Elige cuántos entran a la tribuna sur y lanza.', alto: () => 246, ms: 2600, vive: true,
    lanza: () => [316, 118],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(EP.a, EP.w, 0, p.max, v.n), EP.ry], de: x => deR(EP.a, EP.w, 0, p.max, x) }],
    logra: (v, p) => casi(epEdad(v, p), p.meta),
    resultado: (v, p) => `Con ${v.n} hinchas en la sur, la edad promedio del estadio fue ${r2(epEdad(v, p))} años.`,
    sol: p => ({ n: p.n1 * (p.meta - p.e1) / (p.e2 - p.meta) }), texto: p => `${p.n1 * (p.meta - p.e1) / (p.e2 - p.meta)} hinchas`,
    aviso: (v, p) => `Cada hincha de la sur tiene ${p.e2 - p.meta} años de más y cada uno de la norte ${p.meta - p.e1} de menos frente a la meta: los de más tienen que compensar justo a los de menos.`,
    bien: (v, p) => { const n = p.n1 * (p.meta - p.e1) / (p.e2 - p.meta); return `${p.n1} · ${p.meta - p.e1} = ${n} · ${p.e2 - p.meta}: lo que falta abajo lo llenan los de arriba. Con grupos de distinto tamaño, el promedio no queda en la mitad.`; },
    lee: (v, p) => `$\\tfrac{${p.n1} \\cdot ${p.e1} + ${v.n} \\cdot ${p.e2}}{${p.n1} + ${v.n}} = ${r2(epEdad(v, p))}$`,
    dib(v, K, p, t, mem) {
      const ola = k => (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4 + k) * 3);
      let s = K.r(60, 66, 220, 108, 'fo', 10) + K.l(170, 66, 170, 174, 'lm') + K.c(170, 120, 22, 'fn') + K.r(60, 102, 20, 36, 'fn', 0) + K.r(260, 102, 20, 36, 'fn', 0);
      // Tribunas y banderas.
      s += K.r(60, 24, 220, 36, 'fz', 4) + K.r(60, 180, 220, 36, 'fz', 4);
      [[52, 24], [288, 24], [52, 180], [288, 180]].forEach(([x, y], k) => { s += K.l(x, y, x, y + 26, 'lm') + K.p([[x, y], [x + 12 * (x < 170 ? -1 : 1) + ola(k), y + 5], [x, y + 10]], 'fF'); });
      const nN = Math.round(p.n1 / p.cada), nS = Math.round(v.n / p.cada * (t > 0 ? Math.min(1, t * 1.4) : 0));
      for (let k = 0; k < nN; k++) s += K.c(68 + (k % 21) * 10, 32 + Math.floor(k / 21) * 10, 3.5, 'fc');
      for (let k = 0; k < Math.min(nS, 63); k++) s += K.c(68 + (k % 21) * 10, 188 + Math.floor(k / 21) * 10, 3.5, 'fG');
      s += K.t(8, 80, `norte`, 's tm', 'start') + K.t(8, 94, `${p.n1}`, 's tm', 'start') + K.t(8, 108, `${p.e1} años`, 's tm', 'start') + K.t(8, 160, 'sur', 's tm', 'start') + K.t(8, 174, `${p.e2} años`, 's tm', 'start');
      mem.rastros.forEach((r, k) => { s += K.t(334, 150 + k * 13, `${r.v.n}`, 's tm rastro', 'end'); });
      if (t > 0) s += K.r(124, 106, 92, 28, t >= 1 ? (casi(epEdad(v, p), p.meta) ? 'bien' : 'mal') : 'fc', 6) + K.t(170, 125, `${r2(p.e1 + (epEdad(v, p) - p.e1) * Math.min(1, t))} años`, 's');
      else s += K.t(170, 156, `meta: ${p.meta} años`, 's tg');
      return s + riel(K, EP.ry, EP.a, EP.w, 0, p.max, p.paso, 'en la sur', v.n);
    },
  });

  // El marcador dañado: un partido quedó mal digitado. La liga publicó el promedio y la mediana de verdad. Se arregla moviendo una
  // sola barra: el promedio dice cuánto sobra en total y la mediana decide cuál de las barras es la culpable.
  const MD = { x: i => 50 + i * 38, base: 190, h: 120 };
  const mdY = (p, x) => MD.base - x / p.max * MD.h;
  const mdVals = (v, p) => p.impreso.map((_, i) => v[`g${i}`]);
  const mdOk = (v, p) => { const a = mdVals(v, p); return a.filter((x, i) => x !== p.impreso[i]).length === 1 && casi(media(a), p.media) && casi(mediana(a), p.mediana); };
  XG.tacto('marcador-danado', {
    guia: [['drag', 'Sube o baja la barra del partido mal digitado; solo una está mal.', DRAG]],
    pie: 'Arrastra la barra que está mal.', alto: () => 222,
    ini: p => Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])),
    asas: p => p.impreso.map((_, i) => ({ k: `g${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MD.x(i), mdY(p, v[`g${i}`])], de: (x, y) => (MD.base - y) / MD.h * p.max })),
    ok: (v, p) => mdOk(v, p),
    sol: p => { const s = Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])); s[`g${p.malo}`] = p.bueno; return s; },
    texto: p => `el partido ${p.malo + 1} era ${p.bueno}`,
    dib(v, K, p, f) {
      let s = K.r(184, 8, 146, 40, 'fz', 6) + K.t(257, 24, 'LA LIGA PUBLICÓ', 's tc') + K.t(257, 41, `promedio ${p.media} · mediana ${p.mediana}`, 's tc');
      s += K.t(14, 26, 'goles por partido', 's tm', 'start');
      for (let x = 0; x <= p.max; x += 2) s += K.l(30, mdY(p, x), 314, mdY(p, x), x ? 'ls' : 'lm') + K.t(26, mdY(p, x) + 4, x, 's tm', 'end');
      p.impreso.forEach((x0, i) => {
        const x = MD.x(i), y = v[`g${i}`], cambio = y !== x0;
        s += K.r(x - 13, mdY(p, y), 26, MD.base - mdY(p, y), cambio ? 'fg' : 'fa', 2) + K.t(x, MD.base + 14, `P${i + 1}`, 's tm');
        if (cambio) s += K.l(x - 15, mdY(p, x0), x + 15, mdY(p, x0), 'lm d');
      });
      if (f) { const a = mdVals(v, p); s += K.f(f, K.l(30, mdY(p, media(a)), 314, mdY(p, media(a)), 'lo d') + K.t(318, mdY(p, media(a)) + 4, r2(media(a)), 's to', 'start') + K.t(170, 216, `mediana ${mediana(a)}`, 's to')); }
      return s;
    },
    aviso: (v, p) => {
      const a = mdVals(v, p), n = a.filter((x, i) => x !== p.impreso[i]).length;
      if (n !== 1) return 'Solo un partido quedó mal: deja las demás barras como estaban y cambia una sola.';
      if (!casi(media(a), p.media)) return `Con promedio ${p.media} en ${a.length} partidos, el total tiene que ser ${p.media * a.length}: mira cuánto sobra ahora.`;
      return 'El promedio ya cuadra, pero la mediana no: hay otra barra que, al bajar, deja el dato correcto en el centro.';
    },
    bien: (v, p) => `Con ${p.media} de promedio en ${p.impreso.length} partidos debían ser ${p.media * p.impreso.length} goles: sobraban ${suma(p.impreso) - p.media * p.impreso.length}. Dos barras podían perderlos, pero solo una deja la mediana en ${p.mediana}.`,
    lee: (v, p) => `$${[...mdVals(v, p)].sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El boletín de la escuela de fútbol: tres notas con peso. Se sube la del partido hasta lo justo y, al lanzar, los tres tubos
  // (anchos como su peso) vacían su nota en el de la nota final.
  const BP = { y0: 190, h: 130, x: [40, 100, 168], w: [36, 36, 48], fx: 262, fw: 50 };
  const bpY = x => BP.y0 - (x - 1) / 4 * BP.h;
  const bpFin = (v, p) => (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1] + v.x * p.pesos[2]) / 100;
  const bpSol = p => r2((p.meta * 100 - p.notas[0] * p.pesos[0] - p.notas[1] * p.pesos[1]) / p.pesos[2]);
  XG.ensayo('boletin-ponderado', {
    guia: [['drag', 'Sube la nota del partido y toca ▶: los tres tubos llenan el de la nota final.', DRAG]],
    pie: 'Ajusta la nota del partido y lanza el boletín.', alto: () => 222, ms: 2400,
    lanza: () => [314, 30],
    ini: () => ({ x: 1 }),
    asas: () => [{ k: 'x', min: 1, max: 5, paso: 0.1, cara: XG.asa.v, en: v => [BP.x[2] + BP.w[2] / 2, bpY(v.x)], de: (x, y) => 1 + (BP.y0 - y) / BP.h * 4 }],
    logra: (v, p) => Math.abs(bpFin(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => `Con ${r2(v.x)} en el partido, la nota final quedó en ${r2(bpFin(v, p))}.`,
    sol: p => ({ x: bpSol(p) }), texto: p => `${bpSol(p)} en el partido`,
    aviso: () => 'No es el promedio simple de las tres: cada nota pesa su porcentaje. Calcula lo que ya aportan las dos primeras y lo que le falta a la meta.',
    bien: (v, p) => { const ya = (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1]) / 100; return `Las dos primeras aportan ${r2(ya)}; faltan ${r2(p.meta - ya)}, y entre ${r2(p.pesos[2] / 100)} eso da ${bpSol(p)} en el partido.`; },
    lee: (v, p) => `$${p.notas[0]} \\cdot ${r2(p.pesos[0] / 100)} + ${p.notas[1]} \\cdot ${r2(p.pesos[1] / 100)} + ${r2(v.x)} \\cdot ${r2(p.pesos[2] / 100)} = ${r2(bpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const notas = [p.notas[0], p.notas[1], v.x];
      let s = '';
      for (let x = 1; x <= 5; x++) s += K.l(28, bpY(x), 326, bpY(x), 'ls') + K.t(24, bpY(x) + 4, x, 's tm', 'end');
      p.cats.forEach((c, i) => {
        const x = BP.x[i], w = BP.w[i], lv = 1 + (notas[i] - 1) * (t > 0 ? 1 - 0.3 * Math.min(1, t) : 1);
        s += K.r(x, bpY(5), w, BP.h, 'fc', 3) + K.r(x, bpY(lv), w, BP.y0 - bpY(lv), i === 2 ? 'fg' : 'fa', 3) + K.t(x + w / 2, BP.y0 + 14, c, 's tm') + K.t(x + w / 2, BP.y0 + 28, `${p.pesos[i]} %`, 's tm');
        if (i < 2) s += K.t(x + w / 2, bpY(notas[i]) - 5, notas[i], 's');
        if (t > 0 && t < 1) s += K.c(x + w + 4 + (BP.fx - x - w) * t, bpY(4.6) + 10 * Math.sin(t * 6 + i), 3, 'fA');
      });
      const fin = 1 + (bpFin(v, p) - 1) * Math.min(1, t);
      s += K.r(BP.fx, bpY(5), BP.fw, BP.h, 'fc', 3) + (t > 0 ? K.r(BP.fx, bpY(fin), BP.fw, BP.y0 - bpY(fin), 'fA', 3) : '') + K.t(BP.fx + BP.fw / 2, BP.y0 + 14, 'final', 's tm');
      s += K.l(BP.fx - 6, bpY(p.meta), BP.fx + BP.fw + 6, bpY(p.meta), 'lg gr') + K.t(BP.fx - 8, bpY(p.meta) + 4, `meta ${p.meta}`, 's tg', 'end');
      mem.rastros.forEach(r => { s += K.l(BP.fx, bpY(bpFin(r.v, p)), BP.fx + BP.fw, bpY(bpFin(r.v, p)), 'lm rastro'); });
      if (t >= 1) s += K.r(BP.fx - 2, bpY(fin) - 24, BP.fw + 4, 20, Math.abs(bpFin(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(BP.fx + BP.fw / 2, bpY(fin) - 9, r2(bpFin(v, p)), 's');
      return s;
    },
  });

  // Las tallas del uniforme: un diagrama de puntos (cuántos jugadores por talla) que se arma con condiciones a la vez.
  const TL = { x: i => 70 + i * 50, base: 192, d: 22 };
  const tlDatos = (v, p) => p.tallas.flatMap((t, i) => Array(Math.round(v[`c${i}`])).fill(t));
  XG.tacto('talla-camisetas', {
    guia: [['drag', 'Sube o baja cada columna de puntos (jugadores de esa talla) hasta cumplir todas las condiciones.', DRAG]],
    pie: 'Arrastra la cima de cada columna.', alto: () => 226,
    ini: p => Object.fromEntries(p.tallas.map((_, i) => [`c${i}`, 0])),
    asas: p => p.tallas.map((_, i) => ({ k: `c${i}`, min: 0, max: 5, paso: 1, cara: XG.asa.v, en: v => [TL.x(i), TL.base - v[`c${i}`] * TL.d], de: (x, y) => (TL.base - y) / TL.d })),
    ok: (v, p) => { const d = tlDatos(v, p); return d.length === p.n && moda(d) === p.moda && casi(mediana(d), p.mediana) && casi(media(d), p.media); },
    sol: p => Object.fromEntries(p.sol.map((x, i) => [`c${i}`, x])), texto: p => p.tallas.map((t, i) => `${p.sol[i]} de la ${t}`).join(', '),
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fz', 6) + K.t(170, 28, `${p.n} jugadores · moda ${p.moda} · mediana ${p.mediana} · promedio ${p.media}`, 's tc');
      s += K.l(40, TL.base + 10, 300, TL.base + 10, 'lm');
      p.tallas.forEach((t, i) => {
        for (let k = 0; k < v[`c${i}`]; k++) s += K.c(TL.x(i), TL.base - k * TL.d, 8, 'fA');
        s += K.t(TL.x(i), TL.base + 26, `talla ${t}`, 's tm');
      });
      s += K.t(330, 64, `${tlDatos(v, p).length}`, 'b', 'end') + K.t(330, 80, 'jugadores', 's tm', 'end');
      if (f) { const d = tlDatos(v, p); s += K.f(f, K.t(170, 56, d.length ? `moda ${moda(d) ?? '—'} · mediana ${mediana(d)} · promedio ${r2(media(d))}` : 'sin jugadores', 's to')); }
      return s;
    },
    aviso: (v, p) => { const d = tlDatos(v, p); return d.length !== p.n ? `Tienen que ser ${p.n} jugadores en total.` : moda(d) !== p.moda ? `La talla ${p.moda} debe tener más jugadores que cualquier otra, sin empate.` : !casi(mediana(d), p.mediana) ? 'Cuenta desde la talla más pequeña: el jugador del centro tiene que caer en la mediana pedida.' : `Las ${p.n} tallas deben sumar ${p.n * p.media} para que el promedio dé ${p.media}.`; },
    bien: (v, p) => `La moda puede quedar lejos del centro: la talla ${p.moda} es la más repetida, aunque la mediana y el promedio sean ${p.mediana}.`,
    lee: (v, p) => `$\\tfrac{${tlDatos(v, p).join(' + ') || 0}}{${p.n}}$`,
  });

  // En movimiento (al gimnasio): la línea de nivel. Se lleva la línea a la altura del promedio y, al soltarla, las barras se
  // emparejan: lo que sobra arriba llena lo que falta abajo.
  const NT = { base: 186, h: 140 };
  XG.suelta('nivel-tribuna', {
    guia: [['drag', 'Lleva la línea a la altura del promedio y suéltala: las barras se emparejan.', DRAG]],
    alto: 214, ms: 2000, pie: 'Lleva la línea de nivel y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: 0.5, ini: 0, cara: XG.asa.v, en: x => [306, NT.base - x / t.max * NT.h], de: (px, py) => (NT.base - py) / NT.h * t.max }),
    meta: t => media(t.d),
    dib(t, x, K, p, f) {
      const Y = y => NT.base - y / t.max * NT.h, M = media(t.d), n = t.d.length, w = 230 / n;
      let s = K.t(20, 22, t.et, 's tm', 'start');
      for (let y = 0; y <= t.max; y += t.max / 4) s += K.l(34, Y(y), 290, Y(y), y ? 'ls' : 'lm') + K.t(30, Y(y) + 4, r2(y), 's tm', 'end');
      t.d.forEach((d, i) => { const h = d + (M - d) * Math.min(1, f), bx = 44 + i * w; s += K.r(bx, Y(h), w - 8, NT.base - Y(h), 'fa', 2) + (f > 0 ? '' : K.t(bx + (w - 8) / 2, NT.base + 14, d, 's tm')); });
      s += K.l(34, Y(x), 300, Y(x), 'lg gr d');
      if (f >= 1) s += K.r(240, Y(x) - 26, 54, 20, casi(x, M) ? 'bien' : 'mal', 4) + K.t(267, Y(x) - 11, r2(x), 's');
      return s;
    },
    falla: (t, x) => `Con la línea en ${x}, las barras juntarían ${r2(x * t.d.length)}, pero entre todas suman ${suma(t.d)}.`,
    cuenta: t => `$\\tfrac{${t.d.join(' + ')}}{${t.d.length}} = ${r2(media(t.d))}$`,
  });

  // ══════════════ icf-ma-datos-3 · Muestras y conclusiones (la encuestadora del municipio) ══════════════

  // La encuesta del estadio: se hizo solo a la salida del partido. Se repara repartiendo las entrevistas por zonas con la misma
  // mezcla del municipio; al lanzar, la camioneta recorre las zonas y sale la composición de la muestra.
  const EE = { x: [68, 172, 276], base: 190, h: 110, z: [[14, 122], [126, 218], [222, 326]] };
  const eeY = (p, x) => EE.base - x / p.n * EE.h;
  const eeSol = p => Object.fromEntries(p.pct.map((q, i) => [`z${i}`, p.n * q / 100]));
  XG.ensayo('encuesta-estadio', {
    guia: [['drag', 'Sube las entrevistas de cada zona y toca ▶: la camioneta recorre el municipio.', DRAG]],
    pie: 'Reparte las entrevistas por zona y lanza la camioneta.', alto: () => 240, ms: 2800,
    lanza: () => [314, 220],
    ini: p => Object.fromEntries(p.pct.map((_, i) => [`z${i}`, 0])),
    asas: p => p.pct.map((_, i) => ({ k: `z${i}`, min: 0, max: p.n, paso: p.paso, cara: XG.asa.v, en: v => [EE.x[i], eeY(p, v[`z${i}`])], de: (x, y) => (EE.base - y) / EE.h * p.n })),
    logra: (v, p) => p.pct.every((q, i) => casi(v[`z${i}`], p.n * q / 100)),
    resultado: (v, p) => { const T = suma(p.pct.map((_, i) => v[`z${i}`])); return T ? `Tu muestra: ${T} entrevistas, ${p.zonas.map((z, i) => `${z} ${r2(v[`z${i}`] / T * 100)} %`).join(', ')}.` : 'La camioneta volvió sin entrevistas.'; },
    sol: p => eeSol(p), texto: p => p.zonas.map((z, i) => `${z} ${p.n * p.pct[i] / 100}`).join(', '),
    aviso: (v, p) => `Son ${p.n} entrevistas en total y cada zona lleva su parte: el porcentaje de la zona, pero de las ${p.n} entrevistas, no de la población.`,
    bien: (v, p) => `${p.zonas.map((z, i) => `${p.pct[i]} % de ${p.n} = ${p.n * p.pct[i] / 100}`).join('; ')}. La muestra ya se parece al municipio, no solo a quien va al estadio.`,
    lee: (v, p) => `$${p.pct.map((_, i) => v[`z${i}`]).join(' + ')} = ${suma(p.pct.map((_, i) => v[`z${i}`]))}$`,
    dib(v, K, p, t, mem) {
      let s = '';
      EE.z.forEach(([a, b], i) => {
        s += K.r(a, 24, b - a, 176, ['fa', 'fg', 'fo'][i], 10) + K.t((a + b) / 2, 42, p.zonas[i], 's') + K.t((a + b) / 2, 58, `${p.pct[i]} % del pueblo`, 's tm');
        const x = EE.x[i], y = eeY(p, v[`z${i}`]);
        s += K.l(x, EE.base, x, EE.base - EE.h, 'lm') + K.r(x - 9, y, 18, EE.base - y, 'fc', 3) + K.t(x + 16, y + 4, v[`z${i}`], 's', 'start');
        mem.rastros.forEach(r => { s += K.l(x - 12, eeY(p, r.v[`z${i}`]), x + 12, eeY(p, r.v[`z${i}`]), 'lm rastro'); });
      });
      // El estadio de la primera encuesta, tachado.
      s += K.r(24, 168, 26, 16, 'fc', 8) + K.l(20, 164, 54, 188, 'lf') + K.t(37, 196, 'estadio', 's tm');
      const T = suma(p.pct.map((_, i) => v[`z${i}`]));
      s += K.t(14, 224, `entrevistas: ${T} de ${p.n}`, 's tm', 'start');
      if (t > 0) { const k = Math.min(2.99, t * 3), i = Math.floor(k), x = EE.z[i][0] + (EE.z[i][1] - EE.z[i][0]) * (k - i); s += K.r(x - 12, 202, 24, 10, 'fF', 4) + K.c(x - 6, 214, 3, 'fk') + K.c(x + 6, 214, 3, 'fk'); }
      return s;
    },
  });

  // ¿En cada barrio gana la mayoría? Un porcentaje de la muestra prefiere el parque. Se pinta cuántos lo prefieren en cada barrio
  // hasta un caso que desmienta «en cada barrio la mayoría prefiere el parque».
  const MB = { g: [[22, 6], [184, 4]], c: 15, ry: 186, w: 136 };
  const mbOk = (v, p) => v.a + v.b === p.si && (2 * v.a < p.n[0] || 2 * v.b < p.n[1]);
  XG.tacto('mayoria-barrios', {
    guia: [['drag', 'Mueve el pincel de cada barrio para pintar cuántos prefieren el parque.', DRAG]],
    pie: 'Arrastra el pincel bajo cada barrio.', alto: () => 214,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.n[i], paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [MB.g[i][0] + v[k] / p.n[i] * MB.w, MB.ry], de: x => (x - MB.g[i][0]) / MB.w * p.n[i] })),
    ok: (v, p) => mbOk(v, p),
    sol: p => { for (let a = 0; a <= p.n[0]; a += p.paso) if (p.si - a >= 0 && p.si - a <= p.n[1] && mbOk({ a, b: p.si - a }, p)) return { a, b: p.si - a }; return { a: 0, b: 0 }; },
    texto: p => `que en algún barrio menos de la mitad prefiera el parque y que en total sean ${p.si}`,
    vivo: (v, p) => `en total: ${v.a + v.b} de ${p.n[0] + p.n[1]}`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«En cada barrio la mayoría quiere el parque»', 's');
      ['a', 'b'].forEach((k, i) => {
        const [x0, filas] = MB.g[i], n = p.n[i], per = n / filas, w = MB.w / per;
        s += K.t(x0 + MB.w / 2, 56, `${p.barrios[i]}: ${n}`, 's tm');
        for (let j = 0; j < n; j++) s += K.c(x0 + (j % per) * w + w / 2, 70 + Math.floor(j / per) * MB.c, 4.5, j < v[k] ? 'fG' : 'fc');
        s += K.l(x0, MB.ry, x0 + MB.w, MB.ry, 'lm gr');
        if (f) s += K.f(f, K.t(x0 + MB.w / 2, 206, `${r2(v[k] / n * 100)} %`, `s ${2 * v[k] < n ? 'tf' : 'to'}`));
      });
      return s;
    },
    aviso: (v, p) => (v.a + v.b !== p.si ? `En total tienen que ser ${p.si} de ${p.n[0] + p.n[1]}: así la muestra completa da el porcentaje del enunciado.` : 'Así en los dos barrios gana el parque. Carga más votos en un barrio para que en el otro queden menos de la mitad.'),
    bien: (v, p) => `En total ${p.si} de ${p.n[0] + p.n[1]}, pero en ${2 * v.a < p.n[0] ? p.barrios[0] : p.barrios[1]} no llega a la mitad. Un porcentaje global no dice lo que pasa en cada grupo.`,
    lee: (v, p) => `$\\tfrac{${v.a}}{${p.n[0]}} = ${r2(v.a / p.n[0] * 100)}\\,\\%, \\; \\tfrac{${v.b}}{${p.n[1]}} = ${r2(v.b / p.n[1] * 100)}\\,\\%$`,
  });

  // El lago de los peces marcados: con la proporción de marcados en la pesca se estima cuántos peces hay. Se pone el tamaño del
  // lago (los peces se redibujan con esa proporción) y la red saca su pesca.
  const LM = { a: 84, w: 150, ry: 222 };
  const lmSol = p => p.marcados * p.pesca / p.conMarca;
  XG.ensayo('lago-marcados', {
    guia: [['drag', 'Mueve la palanca del tamaño del lago y toca ▶: la red saca una pesca.', DRAG]],
    pie: 'Estima cuántos peces hay y lanza la red.', alto: () => 240, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ N: p.min }),
    asas: p => [{ k: 'N', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(LM.a, LM.w, p.min, p.max, v.N), LM.ry], de: x => deR(LM.a, LM.w, p.min, p.max, x) }],
    logra: (v, p) => casi(v.N, lmSol(p)),
    resultado: (v, p) => `En un lago de ${v.N} con ${p.marcados} marcados, una pesca de ${p.pesca} traería unos ${r2(p.pesca * p.marcados / v.N)} marcados; salieron ${p.conMarca}.`,
    sol: p => ({ N: lmSol(p) }), texto: p => `unos ${lmSol(p)} peces`,
    aviso: (v, p) => `En la pesca, ${p.conMarca} de ${p.pesca} tenían marca. En el lago entero, los ${p.marcados} marcados deben ser esa misma fracción del total.`,
    bien: (v, p) => `${p.conMarca} de ${p.pesca} es la fracción ${r2(p.conMarca / p.pesca)}; si ${p.marcados} son esa fracción del lago, hay ${p.marcados} ÷ ${r2(p.conMarca / p.pesca)} = ${lmSol(p)} peces.`,
    lee: (v, p) => `$\\tfrac{${p.marcados}}{${v.N}} \\overset{?}{=} \\tfrac{${p.conMarca}}{${p.pesca}}$`,
    dib(v, K, p, t, mem) {
      const R = (mem.reloj || 0), n = Math.round(v.N / 10), mk = Math.round(p.marcados / 10);
      let s = `<ellipse class="xf fa" cx="160" cy="108" rx="150" ry="80"/>`;
      for (let k = 0; k < n; k++) {
        const fi = k * 2.399, rad = 0.2 + 0.72 * ((k * 37) % 100) / 100, ang = fi + (t > 0 ? 0 : R * 0.3 * (k % 2 ? 1 : -1));
        const x = 160 + 132 * rad * Math.cos(ang), y = 108 + 64 * rad * Math.sin(ang);
        s += `<ellipse class="xf ${k < mk ? 'fG' : 'fc'}" cx="${K.n(x)}" cy="${K.n(y)}" rx="5" ry="2.6"/>`;
      }
      s += K.t(334, 20, `marcados: ${p.marcados}`, 's tg', 'end') + K.t(334, 36, `pesca: ${p.conMarca} de ${p.pesca}`, 's', 'end');
      mem.rastros.forEach((r, k) => { s += K.t(6, 20 + k * 13, `${r.v.N}`, 's tm rastro', 'start'); });
      if (t > 0) {
        const x = 30 + 250 * Math.min(1, t);
        s += K.l(x, 36, x, 180, 'lm gr') + K.r(x - 30, 36, 30, 144, 'fn d', 4);
        if (t >= 1) { const esp = p.pesca * p.marcados / v.N; s += K.r(104, 90, 112, 36, casi(esp, p.conMarca) ? 'bien' : 'mal', 6) + K.t(160, 106, `${r2(esp)} marcados`, 's') + K.t(160, 120, `esperados en ${p.pesca}`, 's tm'); }
      }
      return s + riel(K, LM.ry, LM.a, LM.w, p.min, p.max, p.paso, 'peces', v.N);
    },
  });

  // El afiche de campaña: con el eje cortado, una diferencia pequeña se ve enorme. Se sube el piso del eje hasta que la barra de
  // una candidata se vea las veces pedidas la del otro; el afiche solo se imprime al comprobar.
  const AP = { base: 190, h: 150 };
  const apY = (p, x) => AP.base - x / p.top * AP.h;
  const apSol = p => (p.k * p.b - p.a) / (p.k - 1);
  XG.tacto('afiche-piso', {
    guia: [['drag', 'Sube el piso del eje en la regla; el afiche se imprime al comprobar.', DRAG]],
    pie: 'Arrastra el piso del eje.', alto: () => 222,
    ini: () => ({ piso: 0 }),
    asas: p => [{ k: 'piso', min: 0, max: p.b - 1, paso: 1, cara: XG.asa.v, en: v => [44, apY(p, v.piso)], de: (x, y) => (AP.base - y) / AP.h * p.top }],
    ok: (v, p) => casi(p.a - v.piso, p.k * (p.b - v.piso)),
    sol: p => ({ piso: apSol(p) }), texto: p => `el eje empieza en ${apSol(p)} %`,
    vivo: v => `el eje empieza en ${v.piso} %`,
    dib(v, K, p, f) {
      // La regla con el piso y los datos reales, a escala desde 0.
      let s = K.t(44, 26, 'regla', 's tm');
      for (let x = 0; x <= p.top; x += 10) s += K.l(38, apY(p, x), 50, apY(p, x), 'lm') + K.t(32, apY(p, x) + 4, x, 's tm', 'end');
      s += K.l(44, AP.base, 44, apY(p, p.top), 'lm') + K.l(34, apY(p, v.piso), 126, apY(p, v.piso), 'lg d');
      s += K.r(68, apY(p, p.a), 18, AP.base - apY(p, p.a), 'fa', 2) + K.r(98, apY(p, p.b), 18, AP.base - apY(p, p.b), 'fc', 2) + K.t(77, AP.base + 14, p.nom[0], 's tm') + K.t(107, AP.base + 14, p.nom[1], 's tm');
      // El afiche.
      s += K.r(150, 14, 180, 198, 'fc', 4) + K.r(150, 14, 180, 22, 'fz', 4) + K.t(240, 30, '¡VOTA BIEN!', 's tc');
      if (!f) return s + K.t(240, 120, 'se imprime', 's tm') + K.t(240, 136, 'al comprobar', 's tm');
      const top = Math.max(p.a, p.b), Y = x => 184 - (x - v.piso) / (top - v.piso) * 124;
      s += K.f(f, K.r(186, Y(p.a), 40, 184 - Y(p.a), 'fA', 2) + K.r(254, Y(p.b), 40, 184 - Y(p.b), 'fM', 2) + K.t(206, Y(p.a) - 6, `${p.a} %`, 's') + K.t(274, Y(p.b) - 6, `${p.b} %`, 's') + K.l(170, 184, 310, 184, 'lm') + K.t(166, 188, v.piso, 's tm', 'end') + K.t(206, 202, p.nom[0], 's tm') + K.t(274, 202, p.nom[1], 's tm'));
      return s;
    },
    aviso: (v, p) => `En el afiche cada barra mide lo que su dato sobresale del piso: ${p.a} − piso y ${p.b} − piso. La primera tiene que ser ${p.k} veces la segunda.`,
    bien: (v, p) => `Desde ${apSol(p)}, ${p.nom[0]} sobresale ${p.a - apSol(p)} y ${p.nom[1]} ${p.b - apSol(p)}: se ve ${p.k} veces más alta, aunque la diferencia real es de ${p.a - p.b} puntos.`,
    lee: (v, p) => `$${p.a} - ${v.piso} = ${p.k} \\cdot (${p.b} - ${v.piso})$`,
  });

  // Juntar dos sondeos: el del centro y el de la vereda tienen tamaños distintos. Se sube el porcentaje de la vereda hasta que,
  // juntos, den lo publicado. Los tubos son anchos como su muestra: el más ancho pesa más.
  const JS = { base: 186, h: 140 };
  const jsY = x => JS.base - x / 100 * JS.h;
  const jsSol = p => (p.total * (p.n1 + p.n2) - p.p1 * p.n1) / p.n2;
  XG.tacto('junta-sondeos', {
    guia: [['drag', 'Sube o baja el nivel del sondeo de la vereda hasta que los dos juntos den lo publicado.', DRAG]],
    pie: 'Arrastra el nivel del tubo de la vereda.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [184, jsY(v.x)], de: (x, y) => (JS.base - y) / JS.h * 100 }],
    ok: (v, p) => casi(v.x, jsSol(p)),
    sol: p => ({ x: jsSol(p) }), texto: p => `${jsSol(p)} % en la vereda`,
    dib(v, K, p, f) {
      let s = K.t(14, 24, '% que dice sí', 's tm', 'start');
      for (let x = 0; x <= 100; x += 20) s += K.l(34, jsY(x), 320, jsY(x), x ? 'ls' : 'lm') + K.t(30, jsY(x) + 4, `${x}`, 's tm', 'end');
      const tubo = (x, w, lv, cls, et) => K.r(x, jsY(100), w, JS.h, 'fc', 4) + K.r(x, jsY(lv), w, JS.base - jsY(lv), cls, 4) + K.t(x + w / 2, JS.base + 16, et, 's tm');
      s += tubo(50, p.n1 / 2, p.p1, 'fa', `${p.lugares[0]} (${p.n1})`) + K.t(50 + p.n1 / 4, jsY(p.p1) - 6, `${p.p1} %`, 's');
      s += tubo(184 - p.n2 / 4, p.n2 / 2, v.x, 'fg', `${p.lugares[1]} (${p.n2})`);
      s += K.r(254, jsY(100), 56, JS.h, 'fc', 4) + K.l(248, jsY(p.total), 316, jsY(p.total), 'lg gr') + K.t(282, jsY(p.total) - 6, `${p.total} %`, 's tg') + K.t(282, JS.base + 16, 'publicado', 's tm');
      if (f) { const j = (p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2); s += K.f(f, K.r(254, jsY(j), 56, JS.base - jsY(j), 'fo', 4) + K.t(282, jsY(j) + 16, `${r2(j)} %`, 's')); }
      return s;
    },
    aviso: (v, p) => `No es el punto medio entre ${p.p1} % y lo de la vereda: el centro tiene ${p.n1} encuestados y la vereda ${p.n2}. Cuenta personas: ${p.total} % de ${p.n1 + p.n2} dicen sí.`,
    bien: (v, p) => `${p.total} % de ${p.n1 + p.n2} son ${p.total * (p.n1 + p.n2) / 100}; el centro aporta ${p.p1 * p.n1 / 100}; quedan ${(p.total * (p.n1 + p.n2) - p.p1 * p.n1) / 100} de ${p.n2}: el ${jsSol(p)} %.`,
    lee: (v, p) => `$\\tfrac{${p.p1 * p.n1 / 100} + ${r2(v.x * p.n2 / 100)}}{${p.n1 + p.n2}} = ${r2((p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2))}\\,\\%$`,
  });

  // Más, pero menos: el colegio con más estudiantes que reciclan no es por fuerza el de mayor porcentaje. Se arma el colegio B
  // (su tamaño y cuántos reciclan) hasta un caso que lo demuestre.
  const MP = { base: 192, h: 140, max: 200 };
  const mpY = x => MP.base - x / MP.max * MP.h;
  const mpOk = (v, p) => v.R > p.a[0] && v.R * p.a[1] < p.a[0] * v.T;
  XG.tacto('mas-pero-menos', {
    guia: [['drag', 'Arrastra el tamaño del colegio B (asa derecha) y cuántos reciclan (asa izquierda).', DRAG]],
    pie: 'Arrastra las dos asas del colegio B.', alto: () => 222,
    ini: () => ({ T: 20, R: 0 }),
    asas: () => [
      { k: 'T', min: 20, max: MP.max, paso: 20, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [268, mpY(v.T)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
      { k: 'R', min: 0, max: MP.max, paso: 5, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [206, mpY(v.R)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
    ],
    ok: (v, p) => mpOk(v, p),
    sol: p => { for (let T = 20; T <= MP.max; T += 20) for (let R = 0; R <= T; R += 5) if (mpOk({ T, R }, p)) return { T, R }; return { T: 20, R: 0 }; },
    texto: p => `más de ${p.a[0]} que reciclan y menos del ${r2(p.a[0] / p.a[1] * 100)} %`,
    vivo: v => `B: ${v.R} de ${v.T} reciclan`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«Donde más reciclan, mayor porcentaje»', 's');
      for (let x = 0; x <= MP.max; x += 50) s += K.l(34, mpY(x), 300, mpY(x), x ? 'ls' : 'lm') + K.t(30, mpY(x) + 4, x, 's tm', 'end');
      const edif = (x, T, R, et) => K.r(x, mpY(T), 50, MP.base - mpY(T), 'fc', 2) + K.r(x, mpY(R), 50, MP.base - mpY(R), 'fo', 2) + K.t(x + 25, MP.base + 16, et, 's tm');
      s += edif(80, p.a[1], p.a[0], 'colegio A') + K.t(105, mpY(p.a[1]) - 6, `${p.a[0]} de ${p.a[1]}`, 's') + edif(212, v.T, v.R, 'colegio B');
      if (f) s += K.f(f, K.t(105, mpY(p.a[1]) - 22, `${r2(p.a[0] / p.a[1] * 100)} %`, 's to') + K.t(237, Math.max(52, mpY(v.T) - 8), `${r2(v.R / v.T * 100)} %`, `s ${mpOk(v, p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.R <= p.a[0] ? `Primero B necesita más estudiantes que reciclan que A: más de ${p.a[0]}.` : 'Así B también gana en porcentaje. Haz el colegio B más grande sin que reciclen tantos.'),
    bien: (v, p) => `B tiene ${v.R} que reciclan, más que los ${p.a[0]} de A, pero sobre ${v.T} es el ${r2(v.R / v.T * 100)} %: contar y comparar proporciones no es lo mismo.`,
    lee: (v, p) => `$\\tfrac{${v.R}}{${v.T}} = ${r2(v.R / v.T * 100)}\\,\\% \\;\\text{y}\\; \\tfrac{${p.a[0]}}{${p.a[1]}} = ${r2(p.a[0] / p.a[1] * 100)}\\,\\%$`,
  });

  // En movimiento (al gimnasio): de la muestra a la ciudad. Se lleva el contador hasta la estimación y, al soltarlo, la ciudad se
  // ilumina en esa proporción.
  const EC = { x0: 30, w: 270, y: 168 };
  XG.suelta('estima-ciudad', {
    guia: [['drag', 'Lleva el contador hasta tu estimación para toda la ciudad y suéltalo.', DRAG]],
    alto: 214, ms: 1900, pie: 'Lleva el contador y suéltalo.',
    asa: t => ({ min: 0, max: t.pob / 1000, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [EC.x0 + x / (t.pob / 1000) * EC.w, EC.y], de: px => (px - EC.x0) / EC.w * t.pob / 1000 }),
    meta: t => t.pob * t.si / t.n / 1000,
    dib(t, x, K, p, f) {
      const M = t.pob / 1000, ed = 12;
      let s = K.t(20, 22, `muestra al azar: ${t.si} de ${t.n}`, 's tg', 'start');
      for (let i = 0; i < ed; i++) {
        const h = 40 + ((i * 53) % 70), bx = EC.x0 + i * (EC.w / ed), luz = f > 0 && i < Math.round(ed * (x / M) * Math.min(1, f));
        s += K.r(bx + 2, 140 - h, EC.w / ed - 4, h, luz ? 'fG' : 'fz', 2);
      }
      s += K.l(EC.x0, EC.y, EC.x0 + EC.w, EC.y, 'lm gr');
      for (let k = 0; k <= 4; k++) s += K.l(EC.x0 + k * EC.w / 4, EC.y + 6, EC.x0 + k * EC.w / 4, EC.y + 12, 'lm') + K.t(EC.x0 + k * EC.w / 4, EC.y + 26, mil(t.pob * k / 4), 's tm');
      if (f >= 1) { const cx = Math.max(40, Math.min(300, EC.x0 + x / M * EC.w)); s += K.r(cx - 34, 144, 68, 18, casi(x, t.pob * t.si / t.n / 1000) ? 'bien' : 'mal', 4) + K.t(cx, 158, mil(x * 1000), 's'); }
      return s;
    },
    falla: (t, x) => `${mil(x * 1000)} de ${mil(t.pob)} es el ${r2(x * 1000 / t.pob * 100)} %, y en la muestra fue el ${r2(t.si / t.n * 100)} %.`,
    cuenta: t => `$\\tfrac{${t.si}}{${t.n}} \\cdot ${t.pob} = ${t.pob * t.si / t.n}$`,
  });

  return { r2, casi, mil, media, mediana, moda };
})();
;
//#archivo js/games/ma-azar.js
// Preicfes · Matemáticas · mundo icf-ma-azar: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Cuatro ambientes: la heladería de la feria (sumar o multiplicar), la carpa de premios (orden o no), la ruleta nocturna
// (probabilidad simple) y la libreta de doble entrada (tablas y eventos que dependen). Nada dice la respuesta mientras se
// arma: los números que la delatan salen al comprobar o al correr la escena con lo que armó el estudiante.
const MAZAR = (() => {
  const R = Math.round;
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / (fact(k) * fact(n - k)));
  const P = (n, k) => (k < 0 || k > n ? 0 : fact(n) / fact(n - k));
  // Busca en una rejilla de valores enteros la primera combinación que cumple.
  const busca = (rangos, ok) => {
    const ks = Object.keys(rangos);
    const va = (i, v) => {
      if (i === ks.length) return ok(v) ? v : null;
      const [a, b] = rangos[ks[i]];
      for (let x = a; x <= b; x++) { const r = va(i + 1, { ...v, [ks[i]]: x }); if (r) return r; }
      return null;
    };
    return va(0, {});
  };
  // Palanca del tablero (como el taxímetro): se arrastra a lo largo de un riel.
  const lev = (k, y, x0, w, min, max, paso = 1) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h,
    en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const riel = (K, y, x0, w, min, max, paso, et, val) => {
    let s = K.t(12, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    for (let q = min; q <= max + 1e-9; q += paso) s += K.l(x0 + (q - min) / (max - min) * w, y - 3, x0 + (q - min) / (max - min) * w, y + 3, 'lm');
    return s + K.t(x0 + w + 10, y + 4, val, 's ta', 'start');
  };
  const ticket = (K, x, y, w, l1, l2) => K.r(x, y, w, l2 ? 40 : 24, 'fg', 6) + K.t(x + w / 2, y + 16, l1, 's tg') + (l2 ? K.t(x + w / 2, y + 32, l2, 's tg') : '');
  const caja = (K, x, y, w, txt, bien) => K.r(x, y, w, 22, bien ? 'bien' : 'mal', 5) + K.t(x + w / 2, y + 15, txt, 's');
  const fr = (a, b) => `${a}/${b}`;
  const rastros = (K, mem, x, y, f, a = 'end') => (mem.rastros.length ? K.t(x, y, mem.rastros.map(r => f(r.v)).join('   '), 's tm rastro', a) : '');

  // ══════════════════════════ Lección 1 · la heladería de la feria: ¿se suma o se multiplica? ══════════════════════════

  // 1 · Ensayo: se arma la vitrina (sabores y toppings) y la máquina enumera las copas; deben salir las copas pedidas y,
  // a la vez, los pedidos de una sola cosa. El error de sumar cuando se multiplica sale en la misma corrida.
  const vitrina = p => v => v.a * v.b === p.copas && v.a + v.b === p.sueltos && v.b > v.a;
  XG.ensayo('heladeria-copas', {
    guia: [['drag', 'Mueve las palancas de sabores y toppings y toca ▶: la máquina arma todas las copas posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la vitrina con las dos palancas y pon a correr la máquina.', alto: () => 252, ms: 2400, vive: true,
    lanza: () => [314, 222],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [lev('a', 208, 92, 150, 1, 9), lev('b', 236, 92, 150, 1, 9)],
    logra: (v, p) => vitrina(p)(v),
    resultado: v => `Tu vitrina dio ${v.a * v.b} copas de sabor y topping, y ${v.a + v.b} pedidos de una sola cosa.`,
    sol: p => busca({ a: [1, 9], b: [1, 9] }, vitrina(p)),
    texto: p => { const s = busca({ a: [1, 9], b: [1, 9] }, vitrina(p)); return `${s.a} sabores y ${s.b} toppings`; },
    aviso: (v, p) => `Una copa es un sabor y además un topping: se multiplica. Un pedido suelto es una cosa o la otra: se suma. Busca dos números que den ${p.copas} al multiplicarlos y ${p.sueltos} al sumarlos.`,
    bien: v => `${v.a} · ${v.b} = ${v.a * v.b} copas (sabor y topping) y ${v.a} + ${v.b} = ${v.a + v.b} pedidos de una sola cosa.`,
    lee: v => `$${v.a} \\cdot ${v.b} = ${v.a * v.b} \\qquad ${v.a} + ${v.b} = ${v.a + v.b}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), n = a * b, hechas = t > 0 ? Math.floor(t * n + 1e-9) : 0, bob = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4) * 1.5;
      let s = '';
      for (let i = 0; i < 10; i++) s += K.r(i * 34, 0, 34, 10, i % 2 ? 'fc' : 'ff', 0);
      s += K.t(12, 32, 'sabores', 's tm', 'start') + K.t(12, 74, 'toppings', 's tm', 'start');
      for (let i = 0; i < a; i++) s += K.c(82 + i * 16, 28 + (i % 2 ? bob : -bob), 6.5, 'fA');
      for (let j = 0; j < b; j++) s += K.r(66, 66 + j * 13, 9, 9, 'ff', 2);
      if (t > 0) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const k = j * a + i;
        s += K.p([[76 + i * 16, 66 + j * 13], [88 + i * 16, 66 + j * 13], [85 + i * 16, 76 + j * 13], [79 + i * 16, 76 + j * 13]], k < hechas ? 'fA' : 'fc');
      }
      s += ticket(K, 232, 20, 98, `pedido: ${p.copas} copas`, `y ${p.sueltos} sueltos`);
      if (t > 0) s += K.t(281, 82, `copas: ${hechas}`, 's ta');
      if (t >= 1) s += caja(K, 232, 92, 98, `${n} copas`, n === p.copas) + caja(K, 232, 120, 98, `${a + b} sueltos`, a + b === p.sueltos);
      s += rastros(K, mem, 330, 168, r => `${R(r.a)}·${R(r.b)}`);
      return s + riel(K, 208, 92, 150, 1, 9, 1, 'sabores', a) + riel(K, 236, 92, 150, 1, 9, 1, 'toppings', b);
    },
  });

  // 2 · Puentes y lanchas: tramos que se recorren seguidos (se multiplican) y la ruta aparte (se suma), dos condiciones a la vez.
  const viaB = (v, p) => p.ab * R(v.x);
  const puentes = p => v => p.ab * v.x + v.y === p.total && p.ab * v.x === p.veces * v.y;
  XG.tacto('puentes-ruta', {
    guia: [['drag', 'Sube o baja el asa del río para poner puentes y corre la de abajo para poner lanchas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 1, y: 1 }), alto: () => 222, pie: 'Arrastra los puentes del río y las lanchas de abajo.',
    asas: () => [{ k: 'x', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [240, 150 - v.x * 14], de: (x, y) => (150 - y) / 14 },
      { k: 'y', min: 1, max: 8, paso: 1, cara: XG.asa.h, en: v => [60 + v.y * 22, 206], de: x => (x - 60) / 22 }],
    ok: (v, p) => puentes(p)(v),
    sol: p => busca({ x: [1, 8], y: [1, 8] }, puentes(p)),
    texto: p => { const s = busca({ x: [1, 8], y: [1, 8] }, puentes(p)); return `${s.x} puentes y ${s.y} lanchas`; },
    vivo: v => `${R(v.x)} puentes · ${R(v.y)} lanchas`,
    dib(v, K, p, f) {
      const x = R(v.x), y = R(v.y);
      let s = K.r(226, 8, 28, 210, 'fa', 6);
      for (let i = 0; i < p.ab; i++) { const o = (i - (p.ab - 1) / 2) * 9; s += K.pl([[40, 110], [96 + o, 70 + o], [170, 44]], 'lm'); }
      for (let i = 0; i < x; i++) { const o = (i - (x - 1) / 2) * 8; s += K.pl([[170, 44], [236, 62 + o], [300, 110]], 'la gr'); }
      for (let j = 0; j < y; j++) s += K.pl([[40, 110], [80, 150 + j * 6], [262, 150 + j * 6], [300, 110]], 'lg d');
      [[40, 110, 'A'], [170, 44, 'B'], [300, 110, 'C']].forEach(([cx, cy, n]) => { s += K.c(cx, cy, 13, 'fz') + K.t(cx, cy + 5, n, 'b'); });
      s += K.t(40, 140, 'feria', 's tm') + K.t(300, 140, 'parqueo', 's tm') + K.t(240, 196, 'río', 's tm');
      return s + K.f(f, K.r(8, 4, 150, 50, 'fc', 6) + K.t(83, 22, `por B: ${p.ab} · ${x} = ${p.ab * x}`, 's ta') + K.t(83, 42, `directo: ${y}`, 's tg'));
    },
    aviso: (v, p) => `Por B hay ${p.ab} · ${R(v.x)} = ${viaB(v, p)} rutas y directo ${R(v.y)}: en total ${viaB(v, p) + R(v.y)}. Por B debe haber ${p.veces} veces lo de directo.`,
    bien: (v, p) => `Tramos seguidos se multiplican: ${p.ab} · ${v.x} = ${viaB(v, p)}. Ir por B o directo se suma: ${viaB(v, p)} + ${v.y} = ${p.total}.`,
    lee: (v, p) => `$${p.ab} \\cdot ${v.x} + ${v.y} = ${viaB(v, p) + v.y}$`,
  });

  // 3 · Los carnés de la feria: se corre un círculo sobre el otro hasta que el cruce cuente bien a toda la gente.
  const cxB = x => 250 - x * 5.2;
  XG.tacto('carnet-feria', {
    guia: [['drag', 'Corre el círculo de la derecha sobre el otro: lo que queda adentro de los dos es el cruce.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 222, pie: 'Arrastra el círculo de la derecha.',
    asas: p => [{ k: 'x', min: 0, max: p.b, paso: 1, cara: XG.asa.h, en: v => [cxB(v.x), 190], de: x => (250 - x) / 5.2 }],
    ok: (v, p) => p.a + p.b - v.x + p.nin === p.tot, sol: p => ({ x: p.a + p.b + p.nin - p.tot }), texto: p => `${p.a + p.b + p.nin - p.tot} compraron las dos cosas`,
    dib(v, K, p, f) {
      const x = R(v.x), c = cxB(v.x);
      let s = K.c(110, 108, 72, 'fa') + K.c(c, 108, 66, 'fg');
      s += K.t(110, 26, p.ea, 's ta') + K.t(Math.min(c, 290), 32, p.eb, 's tg') + K.t(330, 214, `ninguno: ${p.nin}`, 's tm', 'end');
      const der = Math.min(182, c + 66), izq = Math.max(c - 66, 38);
      s += K.t((38 + Math.min(izq, 182)) / 2, 114, p.a - x, 'b') + K.t((Math.max(der, 182) + c + 66) / 2, 114, p.b - x, 'b');
      if (x > 0) s += K.t((izq + der) / 2, 114, x, 'b tf');
      return s + K.f(f, K.t(150, 214, `${p.a - x} + ${x} + ${p.b - x} + ${p.nin} = ${p.a + p.b - x + p.nin}`, 's ta'));
    },
    aviso: (v, p) => `Así quedan ${p.a - R(v.x)} + ${R(v.x)} + ${p.b - R(v.x)} + ${p.nin} = ${p.a + p.b - R(v.x) + p.nin} personas, y en la feria hubo ${p.tot}.`,
    bien: (v, p) => `${p.a} + ${p.b} cuenta dos veces a los del cruce: ${p.a + p.b} + ${p.nin} − ${p.tot} = ${v.x} compraron las dos cosas.`,
    lee: (v, p) => `$${p.a} + ${p.b} - ${v.x} + ${p.nin} = ${p.tot}$`,
  });

  // 4 · Ensayo: el panel de luces. Se escoge cuántos interruptores y la máquina recorre todos los diseños: cada interruptor
  // duplica. Se logra con el menor número que alcanza lo pedido.
  const dis = n => 2 ** R(n);
  const minLuces = p => { let n = 1; while (dis(n) < p.min) n++; return n; };
  XG.ensayo('panel-patrones', {
    guia: [['drag', 'Corre la palanca para poner interruptores y toca ▶: el panel muestra todos sus diseños.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos interruptores tiene el panel y ponlo a correr.', alto: () => 228, ms: 2600,
    lanza: () => [314, 206],
    ini: () => ({ n: 1 }),
    asas: () => [lev('n', 206, 70, 180, 1, 10)],
    logra: (v, p) => dis(v.n) >= p.min && dis(v.n - 1) < p.min,
    resultado: (v, p) => `Con ${v.n} interruptores salieron ${dis(v.n)} diseños. ${dis(v.n) < p.min ? 'No alcanzan.' : dis(v.n - 1) >= p.min ? 'Alcanzan, pero sobra al menos un interruptor.' : 'Justo.'}`,
    sol: p => ({ n: minLuces(p) }),
    texto: p => `${minLuces(p)} interruptores`,
    aviso: (v, p) => `Con 1 interruptor hay 2 diseños y cada interruptor nuevo duplica los que había. Busca el primero que llegue a ${p.min}.`,
    bien: (v, p) => `${v.n - 1} interruptores dan ${dis(v.n - 1)}, que no alcanzan; ${v.n} dan ${dis(v.n)}, que sí llegan a ${p.min}.`,
    lee: v => `$2^{${v.n}} = ${dis(v.n)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), tot = 2 ** n, k = t > 0 ? Math.min(tot - 1, Math.floor(t * tot)) : 0, w = 28, x0 = 170 - n * w / 2;
      let s = K.r(12, 14, 316, 96, 'fc', 10);
      for (let i = 0; i < n; i++) {
        const on = t > 0 && ((k >> (n - 1 - i)) & 1), x = x0 + i * w + 5;
        s += K.r(x, 30, 18, 40, 'fz', 5) + K.c(x + 9, on ? 40 : 60, 7, on ? 'fG' : 'fM') + K.c(x + 9, 88, 5, on ? 'fG' : 'fc');
      }
      s += ticket(K, 20, 124, 150, `pedido: al menos ${p.min}`, 'con los menos posibles');
      if (t > 0) s += K.t(250, 140, `diseño ${k + 1}`, 'b ta');
      if (t >= 1) s += caja(K, 194, 150, 112, `${tot} diseños`, tot >= p.min && tot / 2 < p.min);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${dis(r.n)}`);
      return s + riel(K, 206, 70, 180, 1, 10, 1, 'luces', n);
    },
  });

  // 5 · La carta de sándwiches con dos combinaciones prohibidas: se alarga la carta de rellenos.
  XG.tacto('menu-veto', {
    guia: [['drag', 'Corre el borde derecho de la carta para poner más o menos rellenos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ r: 2 }), alto: () => 210, pie: 'Arrastra el borde de la carta de rellenos.',
    asas: () => [{ k: 'r', min: 2, max: 10, paso: 1, cara: XG.asa.h, en: v => [84 + v.r * 24, 186], de: x => (x - 84) / 24 }],
    ok: (v, p) => p.panes * v.r - p.veta === p.total, sol: p => ({ r: (p.total + p.veta) / p.panes }), texto: p => `${(p.total + p.veta) / p.panes} rellenos`,
    dib(v, K, p, f) {
      const r = R(v.r), panes = ['integral', 'blanco', 'maíz'];
      let s = '';
      for (let j = 0; j < r; j++) s += K.t(96 + j * 24, 26, j + 1, 's tm');
      panes.forEach((nm, i) => {
        s += K.t(80, 56 + i * 44, nm, 's', 'end');
        for (let j = 0; j < r; j++) {
          const vet = i === 0 && j < p.veta, x = 85 + j * 24, y = 36 + i * 44;
          s += K.r(x, y, 22, 34, vet ? 'fc' : 'fa', 5);
          if (vet) s += K.l(x + 4, y + 4, x + 18, y + 30, 'lf') + K.l(x + 18, y + 4, x + 4, y + 30, 'lf');
        }
      });
      s += K.l(84 + r * 24, 30, 84 + r * 24, 172, 'lm d');
      return s + K.f(f, K.t(200, 206, `${p.panes} · ${r} − ${p.veta} = ${p.panes * r - p.veta}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.r)} rellenos hay ${p.panes} · ${R(v.r)} = ${p.panes * R(v.r)} parejas, menos las ${p.veta} prohibidas: ${p.panes * R(v.r) - p.veta}.`,
    bien: (v, p) => `Cada pan va con cada relleno: ${p.panes} · ${v.r} = ${p.panes * v.r}; sin las ${p.veta} prohibidas quedan ${p.total}.`,
    lee: (v, p) => `$${p.panes} \\cdot ${v.r} - ${p.veta} = ${p.total}$`,
  });

  // 6 · El código de la taquilla: dos letras distintas y un dígito. Se arma cuántas letras hay en la rueda.
  const letras = p => busca({ k: [2, 10] }, v => v.k * (v.k - 1) * 10 === p.total);
  XG.tacto('codigo-casillas', {
    guia: [['drag', 'Sube o baja la pila de letras: la segunda casilla tiene las mismas menos la que ya se usó.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 2 }), alto: () => 214, pie: 'Arrastra la pila de letras.',
    asas: () => [{ k: 'k', min: 2, max: 10, paso: 1, cara: XG.asa.v, en: v => [96, 186 - v.k * 15], de: (x, y) => (186 - y) / 15 }],
    ok: (v, p) => v.k * (v.k - 1) * 10 === p.total, sol: p => letras(p), texto: p => `${letras(p).k} letras`,
    dib(v, K, p, f) {
      const k = R(v.k), L = 'ABCDEFGHIJ';
      let s = K.t(60, 206, '1.ª letra', 's tm') + K.t(150, 206, '2.ª letra', 's tm') + K.t(250, 206, 'dígito', 's tm');
      for (let i = 0; i < k; i++) {
        s += K.r(42, 178 - i * 15, 36, 13, 'fa', 3) + K.t(60, 189 - i * 15, L[i], 's');
        s += K.r(132, 178 - i * 15, 36, 13, i === 0 ? 'fc' : 'fa', 3) + K.t(150, 189 - i * 15, L[i], 's' + (i === 0 ? ' tm' : ''));
      }
      s += K.l(134, 190, 166, 178, 'lf');
      for (let d = 0; d < 10; d++) s += K.r(232, 178 - d * 15, 36, 13, 'fg', 3) + K.t(250, 189 - d * 15, d, 's');
      return s + K.f(f, K.t(170, 18, `${k} · ${k - 1} · 10 = ${k * (k - 1) * 10}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.k)} letras salen ${R(v.k)} · ${R(v.k) - 1} · 10 = ${R(v.k) * (R(v.k) - 1) * 10} códigos, y deben ser ${p.total}.`,
    bien: (v, p) => `La segunda letra no puede repetir la primera: ${v.k} · ${v.k - 1} · 10 = ${p.total} códigos.`,
    lee: v => `$${v.k} \\cdot ${v.k - 1} \\cdot 10 = ${v.k * (v.k - 1) * 10}$`,
  });

  // 7 · En movimiento: se apilan copas hasta el número que responde y, al soltar, se sirven una por una.
  XG.suelta('torre-copas', {
    guia: [['drag', 'Sube la torre de copas hasta el número que responde y suelta: se sirven una por una.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1600, pie: 'Apila las copas y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [150, 214 - x * 6], de: (px, py) => (214 - py) / 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), llenas = f > 0 ? Math.floor(f * n + 1e-9) : 0;
      let s = K.r(60, 216, 220, 8, 'fz', 3);
      for (let q = 0; q <= 30; q += 5) s += K.l(104, 214 - q * 6, 112, 214 - q * 6, 'lm') + K.t(98, 218 - q * 6, q, 's tm', 'end');
      for (let i = 0; i < n; i++) { const y = 214 - (i + 1) * 6; s += K.p([[132, y], [168, y], [164, y + 6], [136, y + 6]], i < llenas ? 'fA' : 'fc'); }
      if (f >= 1) s += K.t(200, 214 - n * 6 + 4, `${n} copas`, 'ta', 'start');
      return s + K.c(260, 60, 22, 'fg') + K.t(260, 66, '?', 'b tg');
    },
    falla: (t, x) => `Apilaste ${x} copas. ${(t.e && t.e[x]) || 'Si se hace una cosa y además otra, se multiplica; si se lleva una sola, se suma.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 2 · la carpa de premios: ¿importa el orden? ══════════════════════════

  // 1 · Ensayo: candidatos y puestos. La máquina cuenta los podios (con orden) y los agrupa en comités (sin orden).
  const podio = p => v => v.k <= v.n && P(v.n, v.k) === p.podios && C(v.n, v.k) === p.comites;
  XG.ensayo('podio-o-comite', {
    guia: [['drag', 'Mueve las palancas de candidatos y puestos y toca ▶: los podios se juntan en comités.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma los candidatos y los puestos y pon a contar.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [{ ...lev('n', 212, 92, 150, 3, 10), limita: v => v.k <= v.n }, { ...lev('k', 240, 92, 150, 1, 5), limita: v => v.k <= v.n }],
    logra: (v, p) => podio(p)(v),
    resultado: v => `Con ${v.n} candidatos y ${v.k} puestos salieron ${P(v.n, v.k)} podios y ${C(v.n, v.k)} comités.`,
    sol: p => busca({ n: [3, 10], k: [1, 5] }, podio(p)),
    texto: p => { const s = busca({ n: [3, 10], k: [1, 5] }, podio(p)); return `${s.n} candidatos y ${s.k} puestos`; },
    aviso: (v, p) => `En un podio importa quién queda en cada puesto; en un comité no. Cada comité aparece en tantos podios como órdenes tienen sus miembros: ${p.podios} ÷ ${p.comites} dice cuántos órdenes.`,
    bien: v => `Con orden salen ${P(v.n, v.k)} podios; cada comité aparece ${fact(v.k)} veces, así que ${P(v.n, v.k)} ÷ ${fact(v.k)} = ${C(v.n, v.k)} comités.`,
    lee: v => `$${P(v.n, v.k)} \\div ${v.k}! = ${C(v.n, v.k)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), k = Math.min(R(v.k), n), pod = P(n, k), com = C(n, k);
      let s = '';
      for (let i = 0; i < n; i++) s += K.c(40 + i * 30, 26, 10, i < k && t > 0 ? 'fA' : 'fc') + K.t(40 + i * 30, 30, i + 1, 's');
      for (let i = 0; i < k; i++) { const h = 50 - i * 8; s += K.r(20 + i * 26, 150 - h, 24, h, i === 0 ? 'fg' : 'fa', 3) + K.t(32 + i * 26, 166, `${i + 1}.º`, 's tm'); }
      s += K.t(20, 92, 'podio', 's tm', 'start') + K.r(176, 120, 130, 30, 'fc', 8) + K.t(241, 166, 'comité', 's tm');
      for (let i = 0; i < k; i++) s += K.c(191 + i * 25, 112, 8, 'fa');
      s += ticket(K, 160, 50, 170, `pedido: ${p.podios} podios`, `y ${p.comites} comités`);
      if (t > 0) s += K.t(70, 186, `podios: ${Math.floor(Math.min(1, t * 2) * pod + 1e-9)}`, 's ta') + K.t(241, 186, `comités: ${t > 0.5 ? Math.floor((t - 0.5) * 2 * com + 1e-9) : 0}`, 's tg');
      if (t >= 1) s += K.t(156, 186, pod === p.podios && com === p.comites ? '✓' : '✗', pod === p.podios && com === p.comites ? 'b to' : 'b tf');
      s += rastros(K, mem, 330, 102, r => `${R(r.n)},${R(r.k)}`);
      return s + riel(K, 212, 92, 150, 3, 10, 1, 'candidatos', n) + riel(K, 240, 92, 150, 1, 5, 1, 'puestos', R(v.k));
    },
  });

  // 2 · Fichas iguales: se corre la raya que dice cuántas fichas son la misma letra; los órdenes que se ven distintos bajan.
  const iguales = p => busca({ a: [1, p.len] }, v => fact(p.len) / fact(v.a) === p.total);
  XG.tacto('fichas-iguales', {
    guia: [['drag', 'Corre la raya: las fichas de la izquierda son la misma letra repetida.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 1 }), alto: () => 190, pie: 'Arrastra la raya de las fichas iguales.',
    asas: p => [{ k: 'a', min: 1, max: p.len, paso: 1, cara: XG.asa.h, en: v => [37 + v.a * 46, 146], de: x => (x - 37) / 46 }],
    ok: (v, p) => fact(p.len) / fact(v.a) === p.total, sol: p => iguales(p), texto: p => `la A está ${iguales(p).a} veces`,
    dib(v, K, p, f) {
      const a = R(v.a), L = 'BCDEFGH';
      let s = K.t(170, 30, `una palabra de ${p.len} letras`, 's tm');
      for (let i = 0; i < p.len; i++) { const x = 40 + i * 46, ig = i < a; s += K.r(x, 60, 40, 48, ig ? 'fg' : 'fa', 8) + K.t(x + 20, 92, ig ? 'A' : L[i - a], 'b'); }
      s += K.l(37 + a * 46, 50, 37 + a * 46, 128, 'lf d');
      return s + K.f(f, K.t(170, 180, `${fact(p.len)} ÷ ${a}! = ${fact(p.len)} ÷ ${fact(a)} = ${fact(p.len) / fact(a)}`, 's ta'));
    },
    aviso: (v, p) => `Con la A ${R(v.a)} veces, los ${fact(p.len)} órdenes se dividen entre ${R(v.a)}! = ${fact(R(v.a))}: quedan ${fact(p.len) / fact(R(v.a))}.`,
    bien: (v, p) => `Las ${v.a} A se ordenan entre sí de ${fact(v.a)} maneras que se ven iguales: ${fact(p.len)} ÷ ${fact(v.a)} = ${p.total}.`,
    lee: (v, p) => `$\\dfrac{${p.len}!}{${v.a}!} = ${fact(p.len) / fact(v.a)}$`,
  });

  // 3 · Ensayo: el torneo todos contra todos. Se escoge cuántos equipos y el calendario dibuja cada partido.
  const equipos = p => busca({ n: [3, 14] }, v => v.n * (v.n - 1) / 2 === p.partidos);
  XG.ensayo('torneo-cruces', {
    guia: [['drag', 'Corre la palanca para poner equipos y toca ▶: se dibuja una línea por cada partido.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos equipos y arma el calendario.', alto: () => 236, ms: 2600,
    lanza: () => [314, 214],
    ini: () => ({ n: 3 }),
    asas: () => [lev('n', 214, 70, 170, 3, 14)],
    logra: (v, p) => v.n * (v.n - 1) / 2 === p.partidos,
    resultado: v => `Con ${v.n} equipos, el calendario tuvo ${v.n * (v.n - 1) / 2} partidos.`,
    sol: p => equipos(p), texto: p => `${equipos(p).n} equipos`,
    aviso: (v, p) => `Cada equipo juega con todos los demás, pero A contra B es el mismo partido que B contra A: cuenta con orden y divide entre 2 hasta llegar a ${p.partidos}.`,
    bien: v => `${v.n} · ${v.n - 1} = ${v.n * (v.n - 1)} con orden; cada partido salió dos veces: ${v.n * (v.n - 1) / 2}.`,
    lee: v => `$\\dfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), E = n * (n - 1) / 2, m = t > 0 ? Math.floor(t * E + 1e-9) : 0, pt = i => K.at(124, 100, 80, 90 + i * 360 / n);
      let s = '', c = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (c < m) { const [a, b] = [pt(i), pt(j)]; s += K.l(a[0], a[1], b[0], b[1], 'la'); } c++; }
      for (let i = 0; i < n; i++) { const [x, y] = pt(i); s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, i + 1, 's'); }
      s += ticket(K, 236, 20, 96, `${p.partidos} partidos`);
      if (t > 0) s += K.t(284, 70, `partidos: ${m}`, 's ta');
      if (t >= 1) s += caja(K, 236, 80, 96, `${E} partidos`, E === p.partidos);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${R(r.n) * (R(r.n) - 1) / 2}`);
      return s + riel(K, 214, 70, 170, 3, 14, 1, 'equipos', n);
    },
  });

  // 4 · El jurado mixto: dos elecciones sin orden que se hacen a la vez. Se alarga la banca de los profesores.
  const banca = p => busca({ h: [2, 9] }, v => C(p.m, 2) * C(v.h, 2) === p.total);
  XG.tacto('jurado-bancas', {
    guia: [['drag', 'Corre el final de la banca de abajo para sentar más o menos profesores.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ h: 2 }), alto: () => 210, pie: 'Arrastra el final de la banca de abajo.',
    asas: () => [{ k: 'h', min: 2, max: 9, paso: 1, cara: XG.asa.h, en: v => [56 + v.h * 30, 150], de: x => (x - 56) / 30 }],
    ok: (v, p) => C(p.m, 2) * C(v.h, 2) === p.total, sol: p => banca(p), texto: p => `${banca(p).h} profesores`,
    dib(v, K, p, f) {
      const h = R(v.h);
      let s = K.t(16, 36, 'profesoras', 's tm', 'start') + K.r(40, 70, 36 * p.m + 10, 8, 'fz', 3);
      for (let i = 0; i < p.m; i++) s += K.c(63 + i * 36, 58, 11, 'fa');
      s += K.t(16, 120, 'profesores', 's tm', 'start') + K.r(40, 162, h * 30 + 4, 8, 'fz', 3);
      for (let i = 0; i < h; i++) s += K.c(60 + i * 30, 150, 10, 'fg');
      return s + K.f(f, K.t(170, 198, `${C(p.m, 2)} parejas · ${C(h, 2)} parejas = ${C(p.m, 2) * C(h, 2)} jurados`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.h)} profesores hay ${C(R(v.h), 2)} parejas de ellos; por ${C(p.m, 2)} parejas de profesoras dan ${C(p.m, 2) * C(R(v.h), 2)} jurados.`,
    bien: (v, p) => `De ${p.m} profesoras salen ${C(p.m, 2)} parejas y de ${v.h} profesores, ${C(v.h, 2)}: se escogen las dos cosas, ${C(p.m, 2)} · ${C(v.h, 2)} = ${p.total}.`,
    lee: (v, p) => `$\\tfrac{${p.m} \\cdot ${p.m - 1}}{2} \\cdot \\tfrac{${v.h} \\cdot ${v.h - 1}}{2} = ${p.total}$`,
  });

  // 5 · Lleva o deja: escoger los que se llevan es escoger los que se quedan. Se corre la raya del estante.
  const lleva = p => busca({ k: [0, p.n] }, v => C(p.n, v.k) === p.maneras && v.k > p.n / 2);
  XG.tacto('lleva-o-deja', {
    guia: [['drag', 'Corre la raya del estante: los libros de la izquierda se van en la maleta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 0 }), alto: () => 210, pie: 'Arrastra la raya del estante.',
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [36 + v.k * 34, 180], de: x => (x - 36) / 34 }],
    ok: (v, p) => C(p.n, v.k) === p.maneras && v.k > p.n / 2, sol: p => lleva(p), texto: p => `se lleva ${lleva(p).k} libros`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(26, 150, 290, 8, 'fz', 2);
      for (let i = 0; i < p.n; i++) { const h = 70 + (i * 37 % 5) * 8, x = 40 + i * 34, va = i < k; s += K.r(x, 150 - h - (va ? 14 : 0), 26, h, va ? 'fA' : 'fc', 3); }
      s += K.l(36 + k * 34, 40, 36 + k * 34, 166, 'lf d') + K.t(28, 24, 'se lleva', 's ta', 'start') + K.t(312, 24, 'se queda', 's tm', 'end');
      return s + K.f(f, K.t(170, 204, `escoger ${k} = dejar ${p.n - k}: ${C(p.n, k)} maneras`, 's ta'));
    },
    aviso: (v, p) => `Llevar ${R(v.k)} da ${C(p.n, R(v.k))} maneras. Escoger los que te llevas es lo mismo que escoger los que dejas.`,
    bien: (v, p) => `Llevarse ${v.k} es dejar ${p.n - v.k}: los dos dan ${p.maneras} maneras, y ${v.k} es más de la mitad.`,
    lee: (v, p) => `$\\binom{${p.n}}{${v.k}} = \\binom{${p.n}}{${p.n - v.k}} = ${p.maneras}$`,
  });

  // 6 · Dos libros amarrados: se amarran como un solo bloque que se ordena por dentro.
  const estante = p => busca({ n: [3, 8] }, v => 2 * fact(v.n - 1) === p.total);
  XG.tacto('libros-amarrados', {
    guia: [['drag', 'Corre el final del estante para poner más o menos libros; los dos amarrados van juntos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 3 }), alto: () => 200, pie: 'Arrastra el final del estante.',
    asas: () => [{ k: 'n', min: 3, max: 8, paso: 1, cara: XG.asa.h, en: v => [40 + v.n * 34, 172], de: x => (x - 40) / 34 }],
    ok: (v, p) => 2 * fact(v.n - 1) === p.total, sol: p => estante(p), texto: p => `${estante(p).n} libros`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.r(26, 150, Math.max(60, n * 34 + 20), 8, 'fz', 2);
      for (let i = 0; i < n; i++) s += K.r(40 + i * 34, 76, 26, 74, i < 2 ? 'fg' : 'fa', 3);
      s += K.r(36, 104, 64, 10, 'ff', 4) + K.t(70, 64, 'amarrados', 's tf');
      return s + K.f(f, K.t(170, 194, `2 · ${n - 1}! = 2 · ${fact(n - 1)} = ${2 * fact(n - 1)}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.n)} libros, el bloque y los demás son ${R(v.n) - 1} cosas: ${R(v.n) - 1}! = ${fact(R(v.n) - 1)} órdenes, por 2 dentro del bloque.`,
    bien: (v, p) => `El bloque cuenta como un libro: ${v.n - 1}! = ${fact(v.n - 1)} órdenes, y por dentro se ordena de 2 maneras: ${p.total}.`,
    lee: v => `$2 \\cdot ${v.n - 1}! = ${2 * fact(v.n - 1)}$`,
  });

  // 7 · En movimiento: el martillo de la feria. Se sube el disco hasta el número que responde y, al soltar, sube de verdad.
  XG.suelta('martillo-feria', {
    guia: [['drag', 'Sube el disco hasta el número que responde y suelta: el martillo lo lanza.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Sube el disco y suelta.',
    asa: () => ({ min: 0, max: 45, paso: 1, ini: 0, cara: XG.asa.v, en: x => [200, 214 - x * 4], de: (px, py) => (214 - py) / 4 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), e = f > 0 ? 1 - (1 - f) ** 2 : 0, y = 214 - (f > 0 ? n * e : n) * 4, da = f >= 1 && n === t.r;
      let s = K.r(186, 26, 28, 194, 'fc', 6) + K.c(200, 20, 12, da ? 'fG' : 'fz');
      for (let q = 0; q <= 45; q += 5) s += K.l(214, 214 - q * 4, 222, 214 - q * 4, 'lm') + K.t(228, 218 - q * 4, q, 's tm', 'start');
      s += K.r(60, 206, 110, 14, 'fz', 4) + K.r(84, 170, 16, 40, 'fa', 3) + K.r(64, 160, 56, 18, 'ff', 4);
      s += K.r(188, y - 5, 24, 10, 'fA', 4);
      if (f >= 1) s += K.t(262, y + 4, n, 'b ta', 'start');
      return s;
    },
    falla: (t, x) => `Subió hasta ${x}. ${(t.e && t.e[x]) || 'Pregunta si cambiar el orden da otra cosa: si sí, no se divide; si no, se divide entre los órdenes.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 3 · la ruleta nocturna: favorables entre posibles ══════════════════════════

  // Giros de prueba: una sucesión fija (la misma cada vez) para que la frecuencia se acerque a la probabilidad.
  const giros = (seed, n, m) => { let s = seed % 2147483646 + 1; const r = []; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; r.push(Math.floor((s - 1) / 2147483646 * m)); } return r; };
  const color = (q, o, c) => (q < o ? 0 : q < o + c ? 1 : 2);
  const pinta = p => v => v.o + v.c <= p.n && v.o * p.oroDe === p.n && v.c === p.veces * (p.n - v.o - v.c);

  // 1 · Ensayo, dos mundos: se pinta la ruleta (oro y coral) para que cumpla dos probabilidades; al girar 120 veces, las
  // barras de frecuencia se acercan a lo que se pintó.
  XG.ensayo('ruleta-pintada', {
    guia: [['drag', 'Pinta la ruleta con las dos palancas (oro y coral) y toca ▶: gira 120 veces y las barras cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las casillas de la ruleta y ponla a girar.', alto: () => 262, ms: 3000, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ o: 0, c: 0 }),
    asas: p => [{ ...lev('o', 220, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }, { ...lev('c', 248, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }],
    logra: (v, p) => pinta(p)(v),
    resultado: (v, p) => { const g = giros(v.o * 13 + v.c * 7 + 5, 120, p.n).map(q => color(q, v.o, v.c)); return `En 120 giros salió oro ${g.filter(x => !x).length}, coral ${g.filter(x => x === 1).length} y gris ${g.filter(x => x === 2).length} veces.`; },
    sol: p => busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)),
    texto: p => { const s = busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)); return `${s.o} de oro, ${s.c} coral y ${p.n - s.o - s.c} grises`; },
    aviso: (v, p) => `Oro debe ser una de cada ${p.oroDe} casillas. Con las que queden, coral tiene que tener ${p.veces} veces las casillas grises: reparte el resto en partes de 1 + ${p.veces}.`,
    bien: (v, p) => `${v.o} de ${p.n} es 1/${p.oroDe}; quedan ${p.n - v.o}: ${v.c} coral y ${p.n - v.o - v.c} grises, y el coral sale el doble de fácil.`,
    lee: (v, p) => `$P(\\text{oro}) = \\tfrac{${v.o}}{${p.n}} \\quad P(\\text{coral}) = \\tfrac{${v.c}}{${p.n}} \\quad P(\\text{gris}) = \\tfrac{${p.n - v.o - v.c}}{${p.n}}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = Math.max(0, Math.min(R(v.c), p.n - o)), ang = t > 0 ? (1 - (1 - t) ** 3) * 2160 : Math.sin((mem.reloj || 0) * 1.5) * 4;
      let s = '';
      for (let i = 0; i < p.n; i++) { const a = 90 - i * 360 / p.n - ang, cl = ['fG', 'ff', 'fc'][color(i, o, c)]; s += K.sec(96, 112, 80, a - 360 / p.n, a, cl); }
      s += K.c(96, 112, 10, 'fz') + K.p([[90, 20], [102, 20], [96, 36]], 'fk');
      const g = giros(o * 13 + c * 7 + 5, 120, p.n), hasta = t > 0 ? Math.floor(t * 120) : 0, cnt = [0, 0, 0];
      for (let i = 0; i < hasta; i++) cnt[color(g[i], o, c)]++;
      ['oro', 'coral', 'gris'].forEach((nm, i) => {
        const x = 206 + i * 42, h = hasta ? cnt[i] / hasta * 150 : 0;
        s += K.l(x - 4, 180, x + 34, 180, 'lm') + K.r(x, 180 - h, 30, h, ['fG', 'ff', 'fc'][i], 3) + K.t(x + 15, 196, nm, 's tm');
        if (hasta) s += K.t(x + 15, 174 - h, cnt[i], 's');
      });
      if (t > 0) s += K.t(268, 16, `giro ${hasta}`, 's ta');
      return s + riel(K, 220, 92, 150, 0, p.n, 1, 'oro', o) + riel(K, 248, 92, 150, 0, p.n, 1, 'coral', c);
    },
  });

  // 2 · Dos urnas parejas: a la urna B se le echan verdes hasta que sacar naranja sea igual de probable que en A.
  XG.tacto('urnas-parejas', {
    guia: [['drag', 'Sube el asa de la urna B para echarle bolas verdes.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ v: 0 }), alto: () => 222, pie: 'Arrastra el asa de la urna B.',
    asas: () => [{ k: 'v', min: 0, max: 20, paso: 1, cara: XG.asa.v, en: v => [322, 196 - v.v * 7.5], de: (x, y) => (196 - y) / 7.5 }],
    ok: (v, p) => p.b * p.ta === p.a * (p.b + v.v), sol: p => ({ v: p.b * p.ta / p.a - p.b }), texto: p => `${p.b * p.ta / p.a - p.b} verdes`,
    dib(v, K, p, f) {
      const n = R(v.v);
      let s = K.pl([[14, 60], [14, 206], [146, 206], [146, 60]], 'gr') + K.t(80, 46, 'urna A', 's tm');
      for (let i = 0; i < p.ta; i++) s += K.c(34 + (i % 5) * 23, 192 - Math.floor(i / 5) * 23, 9.5, i < p.a ? 'ff' : 'fo');
      s += K.pl([[164, 46], [164, 206], [308, 206], [308, 46]], 'gr') + K.t(236, 32, 'urna B', 's tm');
      for (let i = 0; i < p.b + n; i++) s += K.c(180 + (i % 6) * 23, 192 - Math.floor(i / 6) * 23, 9.5, i < p.b ? 'ff' : 'fo');
      return s + K.f(f, K.t(80, 24, `${p.a}/${p.ta}`, 'b ta') + K.t(236, 16, `${p.b}/${p.b + n}`, 'b ta'));
    },
    aviso: (v, p) => `En B quedaron ${p.b} naranjas de ${p.b + R(v.v)} bolas. En A son ${p.a} de ${p.ta}: compara qué parte del total es naranja en cada una.`,
    bien: (v, p) => `${p.b} de ${p.b + v.v} es la misma parte que ${p.a} de ${p.ta}: las dos urnas dan naranja igual de fácil.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{${p.ta}} = \\tfrac{${p.b}}{${p.b + v.v}}$`,
  });

  // 3 · La tabla de dos dados: se arrastra la suma por su regla y se iluminan sus parejas.
  const pares = s => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) c++; return c; };
  const suma = p => busca({ s: [2, 12] }, v => pares(v.s) * p.den === 36 && v.s > p.mayor);
  XG.tacto('dados-suma', {
    guia: [['drag', 'Corre la ficha por la regla de las sumas: se encienden las parejas que dan esa suma.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 2 }), alto: () => 222, pie: 'Arrastra la ficha de la suma.',
    asas: () => [{ k: 's', min: 2, max: 12, paso: 1, cara: XG.asa.h, en: v => [30 + (v.s - 2) * 16.8, 206], de: x => (x - 30) / 16.8 + 2 }],
    ok: (v, p) => pares(v.s) * p.den === 36 && v.s > p.mayor, sol: p => suma(p), texto: p => `la suma ${suma(p).s}`,
    dib(v, K, p, f) {
      const s0 = R(v.s);
      let s = '';
      for (let a = 1; a <= 6; a++) { s += K.t(20, 35 + (a - 1) * 28, a, 's tm') + K.t(44 + (a - 1) * 28, 12, a, 's tm'); }
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += K.r(31 + (b - 1) * 28, 17 + (a - 1) * 28, 26, 26, a + b === s0 ? 'fA' : 'fc', 4);
      s += K.l(30, 206, 198, 206, 'lm gr');
      for (let q = 2; q <= 12; q++) s += K.t(30 + (q - 2) * 16.8, 192, q, 's tm');
      s += K.t(268, 60, '36 parejas', 's tm') + K.t(268, 80, 'igual de probables', 's tm');
      return s + K.f(f, K.t(268, 124, `${pares(s0)}/36`, 'B ta'));
    },
    aviso: (v, p) => `La suma ${R(v.s)} sale en ${pares(R(v.s))} de las 36 parejas; 1/${p.den} de 36 son ${36 / p.den} parejas. Y la suma debe pasar de ${p.mayor}.`,
    bien: (v, p) => `La suma ${v.s} sale en ${pares(v.s)} parejas: ${pares(v.s)}/36 = 1/${p.den}, y es mayor que ${p.mayor}.`,
    lee: v => `$\\tfrac{${pares(v.s)}}{36}$`,
  });

  // 4 · Ensayo: la chinche. Con la proporción vista en una muestra, se escoge cuántos lanzamientos hacer para esperar cierto
  // número de puntas arriba; la máquina lanza y cuenta.
  const arriba = (N, p) => Math.floor(N * p.k / p.n + 1e-9);
  const sube = (i, p) => Math.floor((i + 1) * p.k / p.n) > Math.floor(i * p.k / p.n);
  XG.ensayo('chinche-mil', {
    guia: [['drag', 'Corre la palanca para decidir cuántas chinches lanzar y toca ▶: caen y se cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos lanzamientos hacer y lanza.', alto: () => 230, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ N: 0 }),
    asas: () => [lev('N', 208, 70, 200, 0, 300, 10)],
    logra: (v, p) => v.N * p.k === p.meta * p.n,
    resultado: (v, p) => `En ${v.N} lanzamientos cayeron ${arriba(v.N, p)} con la punta arriba.`,
    sol: p => ({ N: p.meta * p.n / p.k }),
    texto: p => `${p.meta * p.n / p.k} lanzamientos`,
    aviso: (v, p) => `En la muestra cayeron ${p.k} de ${p.n} con la punta arriba. Con esa misma proporción, busca cuántos lanzamientos dan ${p.meta}.`,
    bien: (v, p) => `${p.k} de ${p.n} es la proporción; ${v.N} lanzamientos dan ${v.N} · ${p.k}/${p.n} = ${p.meta} con la punta arriba.`,
    lee: (v, p) => `$\\tfrac{${p.k}}{${p.n}} \\cdot ${v.N} = ${arriba(v.N, p)}$`,
    dib(v, K, p, t, mem) {
      const N = R(v.N / 10) * 10, hay = t > 0 ? Math.floor(t * N) : 0;
      const pin = (x, y, up, cl) => (up ? K.l(x, y + 3, x, y - 3, cl) + K.c(x, y + 3, 1.8, 'fk') : K.l(x - 3, y, x + 3, y, cl) + K.c(x - 3, y, 1.8, 'fk'));
      let s = K.t(16, 18, `muestra: ${p.n} lanzamientos`, 's tm', 'start');
      for (let i = 0; i < p.n; i++) s += pin(20 + i * 7.6, 34, sube(i, p), 'la');
      let up = 0;
      for (let i = 0; i < hay; i++) { const u = sube(i, p); if (u) up++; s += pin(22 + (i % 30) * 10, 58 + Math.floor(i / 30) * 12, u, u ? 'lg' : 'lm'); }
      s += ticket(K, 196, 2, 140, `queremos ${p.meta} arriba`);
      if (t > 0) s += K.t(170, 186, `arriba: ${up} de ${hay}`, 's ta');
      s += rastros(K, mem, 330, 186, r => `${R(r.N)}→${arriba(R(r.N), p)}`);
      return s + riel(K, 208, 70, 200, 0, 300, 10, 'lanzar', N);
    },
  });

  // 5 · La rifa más tacaña: la menor cantidad de premios con la que la rifa B ya es más probable que la A.
  const rifa = p => busca({ q: [0, p.nb] }, v => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb);
  XG.tacto('rifa-minima', {
    guia: [['drag', 'Corre la raya de la rifa B: las boletas de la izquierda tienen premio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ q: 0 }), alto: () => 206, pie: 'Arrastra la raya de los premios de la rifa B.',
    asas: p => [{ k: 'q', min: 0, max: p.nb, paso: 1, cara: XG.asa.h, en: v => [18 + v.q * 25, 188], de: x => (x - 18) / 25 }],
    ok: (v, p) => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb, sol: p => rifa(p), texto: p => `${rifa(p).q} premios`,
    dib(v, K, p, f) {
      const q = R(v.q), bol = (x, y, w, pr) => K.r(x, y, w, 34, pr ? 'fg' : 'fc', 4) + (pr ? K.t(x + w / 2, y + 23, '★', 's tg') : '');
      let s = K.t(16, 30, 'rifa A', 's tm', 'start');
      for (let i = 0; i < p.na; i++) s += bol(30 + i * 28, 40, 24, i < p.ka);
      s += K.t(16, 112, 'rifa B', 's tm', 'start');
      for (let i = 0; i < p.nb; i++) s += bol(20 + i * 25, 122, 21, i < q);
      s += K.l(18 + q * 25, 116, 18 + q * 25, 166, 'lf d');
      return s + K.f(f, K.t(326, 30, `A: ${(p.ka / p.na).toFixed(2)}`, 's ta', 'end') + K.t(326, 112, `B: ${(q / p.nb).toFixed(2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => `B con ${R(v.q)} premios da ${R(v.q)}/${p.nb}; A da ${p.ka}/${p.na}. Pásalas a decimal y compara; con un premio menos, B ya no debe ganar.`,
    bien: (v, p) => `${v.q}/${p.nb} ≈ ${(v.q / p.nb).toFixed(2)} supera ${p.ka}/${p.na} = ${(p.ka / p.na).toFixed(2)}, y con ${v.q - 1} premios (${((v.q - 1) / p.nb).toFixed(2)}) no alcanzaba.`,
    lee: (v, p) => `$\\tfrac{${v.q}}{${p.nb}} > \\tfrac{${p.ka}}{${p.na}}$`,
  });

  // 6 · El frasco de caramelos: lo contrario completa 1. Se pintan los de menta.
  XG.tacto('caramelos-menta', {
    guia: [['drag', 'Corre el asa bajo el frasco: los caramelos de la izquierda se vuelven de menta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 210, pie: 'Arrastra el asa bajo el frasco.',
    asas: p => [{ k: 'm', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [64 + v.m * 10, 192], de: x => (x - 64) / 10 }],
    ok: (v, p) => (p.n - v.m) * p.no[1] === p.no[0] * p.n, sol: p => ({ m: p.n - p.no[0] * p.n / p.no[1] }), texto: p => `${p.n - p.no[0] * p.n / p.no[1]} de menta`,
    dib(v, K, p, f) {
      const m = R(v.m);
      let s = K.pl([[90, 34], [90, 172], [250, 172], [250, 34]], 'gr') + K.r(82, 22, 176, 12, 'fz', 4);
      for (let i = 0; i < p.n; i++) s += K.c(108 + (i % 6) * 25, 156 - Math.floor(i / 6) * 28, 10, i < m ? 'fo' : 'ff');
      s += K.l(64, 192, 304, 192, 'lm') + K.t(270, 60, 'menta', 's to', 'start') + K.t(270, 80, 'fresa', 's tf', 'start');
      return s + K.f(f, K.t(170, 14, `no menta: ${p.n - m}/${p.n}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.m)} de menta, los que no son de menta son ${p.n - R(v.m)} de ${p.n}. Lo que pasa y lo que no completan 1.`,
    bien: (v, p) => `No menta: ${p.n - v.m}/${p.n} = ${p.no[0]}/${p.no[1]}; menta: ${v.m}/${p.n}, lo que falta para 1.`,
    lee: (v, p) => `$1 - \\tfrac{${p.no[0]}}{${p.no[1]}} = \\tfrac{${v.m}}{${p.n}}$`,
  });

  // 7 · En movimiento: el dardo sobre la escala de 0 a 1. Se apunta y, al soltar, vuela.
  XG.suelta('dardo-escala', {
    guia: [['drag', 'Apunta la mira sobre la escala de 0 a 1 y suelta: el dardo vuela hasta ahí.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1300, pie: 'Apunta y suelta el dardo.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 50, cara: XG.asa.h, en: x => [30 + x * 2.8, 150], de: px => (px - 30) / 2.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x * 2.8, da = f >= 1 && x === t.r;
      let s = K.r(20, 70, 300, 50, 'fc', 8) + K.l(30, 95, 310, 95, 'lm gr');
      [[0, '0'], [25, '1/4'], [50, '1/2'], [75, '3/4'], [100, '1']].forEach(([q, et]) => { s += K.l(30 + q * 2.8, 84, 30 + q * 2.8, 106, 'lm') + K.t(30 + q * 2.8, 62, et, 's tm'); });
      for (let q = 5; q < 100; q += 5) if (q % 25) s += K.l(30 + q * 2.8, 90, 30 + q * 2.8, 100, 'lr');
      if (f > 0) { const px = 170 + (X - 170) * f, py = 190 - 95 * f - Math.sin(Math.PI * f) * 40; s += K.l(px, py, px, py + 18, 'la gr') + K.p([[px - 4, py], [px + 4, py], [px, py - 8]], 'fA'); }
      else s += K.l(X, 106, X, 140, 'la d');
      if (f >= 1) s += K.c(X, 95, 6, da ? 'fG' : 'fA') + K.t(X, 136, String(x / 100), 'b ta');
      return s;
    },
    falla: (t, x) => `El dardo cayó en ${x / 100}. ${(t.e && t.e[x]) || 'Cuenta los casos que sirven y divídelos entre todos los casos posibles.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 4 · la libreta de doble entrada: lo que depende ══════════════════════════

  // 1 · Ensayo: la urna de la que se sacan dos bolas sin devolver. Se arma para que la primera roja salga una parte de las
  // veces y las dos rojas, otra; al correr se dibuja el árbol con lo que salió de esa urna.
  const dosRojas = p => v => { const t = v.r + v.b; return t >= 2 && v.r * p.pri[1] === p.pri[0] * t && v.r * (v.r - 1) * p.dos[1] === p.dos[0] * t * (t - 1); };
  XG.ensayo('urna-dos-rojas', {
    guia: [['drag', 'Mete bolas rojas y blancas con las dos palancas y toca ▶: se sacan dos, sin devolver la primera.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la urna con las dos palancas y saca dos bolas.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ r: 0, b: 0 }),
    asas: () => [lev('r', 212, 92, 150, 0, 10), lev('b', 240, 92, 150, 0, 10)],
    logra: (v, p) => dosRojas(p)(v),
    resultado: v => { const t = v.r + v.b; return t < 2 ? 'Con menos de dos bolas no se pueden sacar dos.' : `Tu urna: primera roja ${fr(v.r, t)}; después, otra roja ${fr(Math.max(0, v.r - 1), t - 1)}.`; },
    sol: p => busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)),
    texto: p => { const s = busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)); return `${s.r} rojas y ${s.b} blancas`; },
    aviso: (v, p) => `La primera roja debe salir ${fr(p.pri[0], p.pri[1])} de las veces; para la segunda hay una roja menos y una bola menos. Multiplica las dos ramas: debe dar ${fr(p.dos[0], p.dos[1])}.`,
    bien: v => `${fr(v.r, v.r + v.b)} · ${fr(v.r - 1, v.r + v.b - 1)} = ${fr(v.r * (v.r - 1), (v.r + v.b) * (v.r + v.b - 1))}: la segunda rama ya cambió porque no se devolvió la primera.`,
    lee: v => `$\\tfrac{${v.r}}{${v.r + v.b}} \\cdot \\tfrac{${Math.max(0, v.r - 1)}}{${Math.max(1, v.r + v.b - 1)}}$`,
    dib(v, K, p, t, mem) {
      const r = R(v.r), b = R(v.b), n = r + b, sale = t > 0.2 && n >= 2 && r >= 1;
      let s = K.pl([[16, 20], [16, 120], [128, 120], [128, 20]], 'gr') + K.t(72, 140, 'urna', 's tm');
      for (let i = 0; i < n; i++) s += K.c(32 + (i % 5) * 20, 108 - Math.floor(i / 5) * 20, 8, (i < r ? 'ff' : 'fc') + (sale && i === 0 ? ' rastro' : ''));
      s += ticket(K, 150, 156, 176, `1.ª roja: ${fr(p.pri[0], p.pri[1])}`, `las dos rojas: ${fr(p.dos[0], p.dos[1])}`);
      if (t > 0 && n >= 2) {
        s += K.c(160, 72, 5, 'fz') + K.f(Math.min(1, t * 2), K.l(160, 72, 236, 40, 'la gr') + K.c(236, 40, 8, 'ff') + K.t(194, 46, fr(r, n), 's ta') + K.l(160, 72, 236, 104, 'lm') + K.c(236, 104, 8, 'fc') + K.t(194, 106, fr(b, n), 's tm'));
        s += K.f(Math.max(0, t * 2 - 1), K.l(244, 40, 316, 40, 'la gr') + K.c(316, 40, 8, 'ff') + K.t(280, 32, fr(Math.max(0, r - 1), n - 1), 's ta'));
      }
      if (t >= 1 && n >= 2) s += caja(K, 150, 126, 176, `dos rojas: ${fr(r * Math.max(0, r - 1), n * (n - 1))}`, dosRojas(p)({ r, b }));
      s += rastros(K, mem, 16, 160, q => `${R(q.r)}R ${R(q.b)}B`, 'start');
      return s + riel(K, 212, 92, 150, 0, 10, 1, 'rojas', r) + riel(K, 240, 92, 150, 0, 10, 1, 'blancas', b);
    },
  });

  // 2 · La tabla del bus: se llena la casilla que falta para que, entre quienes usan bus, la probabilidad de la mañana cumpla.
  XG.tacto('tabla-bus', {
    guia: [['drag', 'Alarga la barra de la casilla «mañana · bus»: la de al lado se ajusta sola.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 210, pie: 'Arrastra la barra de la casilla que falta.',
    asas: p => [{ k: 'x', min: 0, max: p.m, paso: 1, cara: XG.asa.h, en: v => [118 + v.x * 5, 86], de: x => (x - 118) / 5 }],
    ok: (v, p) => v.x * p.cond[1] === p.cond[0] * (v.x + p.bt), sol: p => ({ x: p.cond[0] * p.bt / (p.cond[1] - p.cond[0]) }), texto: p => `${p.cond[0] * p.bt / (p.cond[1] - p.cond[0])} de la mañana usan bus`,
    dib(v, K, p, f) {
      const x = R(v.x);
      let s = K.t(165, 30, 'bus', 's ta') + K.t(275, 30, 'sin bus', 's tm');
      s += K.t(18, 90, `mañana (${p.m})`, 's', 'start') + K.t(18, 140, `tarde (${p.t})`, 's', 'start');
      s += K.l(112, 40, 112, 170, 'lm') + K.l(222, 40, 222, 170, 'lm') + K.l(14, 112, 330, 112, 'lm') + K.l(14, 40, 330, 40, 'lm');
      s += K.r(118, 78, x * 5, 16, 'fA', 3) + K.t(165, 70, x, 's');
      s += K.r(228, 78, (p.m - x) * 5, 16, 'fc', 3) + K.t(275, 70, p.m - x, 's tm');
      s += K.r(118, 128, p.bt * 5, 16, 'fA', 3) + K.t(165, 122, p.bt, 's') + K.r(228, 128, (p.t - p.bt) * 5, 16, 'fc', 3) + K.t(275, 122, p.t - p.bt, 's tm');
      s += K.t(165, 190, `usan bus: ${x + p.bt}`, 's ta');
      return s + K.f(f, K.t(278, 190, `mañana: ${x}/${x + p.bt}`, 's ta'));
    },
    aviso: (v, p) => `Entre los que usan bus hay ${R(v.x) + p.bt}, y de ellos ${R(v.x)} son de la mañana: ${R(v.x)}/${R(v.x) + p.bt}. Abajo va solo el total de los que usan bus.`,
    bien: (v, p) => `Entre los ${v.x + p.bt} que usan bus, ${v.x} son de la mañana: ${v.x}/${v.x + p.bt} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${v.x} + ${p.bt}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 3 · Ensayo: las dos alarmas en 100 noches. Se ajusta cada probabilidad de falla y la cuadrícula se llena noche a noche:
  // las dos fallan en el rectángulo que comparten (por eso se multiplica).
  const alarmas = p => v => v.a * v.b === p.ambas && v.b === p.veces * v.a;
  XG.ensayo('noches-alarma', {
    guia: [['drag', 'Ajusta cuánto falla cada alarma con las palancas y toca ▶: se llenan 100 noches.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos alarmas y corre las 100 noches.', alto: () => 262, ms: 3000,
    lanza: () => [314, 228],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [lev('a', 214, 92, 150, 0, 10), lev('b', 242, 92, 150, 0, 10)],
    logra: (v, p) => alarmas(p)(v),
    resultado: v => `En 100 noches fallaron las dos en ${v.a * v.b}; A falló en ${v.a * 10} y B en ${v.b * 10}.`,
    sol: p => busca({ a: [0, 10], b: [0, 10] }, alarmas(p)),
    texto: p => { const s = busca({ a: [0, 10], b: [0, 10] }, alarmas(p)); return `A falla ${s.a / 10} y B ${s.b / 10}`; },
    aviso: (v, p) => `Que fallen las dos es el rectángulo común: (falla A) · (falla B) de las 100 noches. Busca dos décimas, B igual a ${p.veces} veces A, cuyo producto dé ${p.ambas} de 100.`,
    bien: v => `${v.a / 10} · ${v.b / 10} = ${v.a * v.b / 100}: ${v.a * v.b} de 100 noches fallan las dos, y B falla el doble que A.`,
    lee: v => `$${v.a / 10} \\cdot ${v.b / 10} = ${v.a * v.b / 100}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), hay = t > 0 ? Math.floor(t * 100) : 0;
      let s = K.r(30, 20, 140, 140, 'fc', 2);
      s += K.r(30, 164, a * 14, 6, 'ff', 2) + K.r(174, 20, 6, b * 14, 'fg', 2) + K.t(30, 186, 'falla A', 's tf', 'start') + K.t(186, 16, 'falla B', 's tg', 'start');
      let dos = 0;
      for (let k = 0; k < hay; k++) {
        const i = k % 10, j = Math.floor(k / 10), fa = i < a, fb = j < b;
        if (fa && fb) dos++;
        s += K.r(31 + i * 14, 21 + j * 14, 12, 12, fa && fb ? 'fF' : fa ? 'ff' : fb ? 'fg' : 'fa', 2);
      }
      s += ticket(K, 194, 40, 138, 'B falla el doble que A', `y las dos en ${p.ambas} de 100`);
      if (t > 0) s += K.t(263, 110, `noche ${hay}`, 's ta') + K.t(263, 128, `las dos: ${dos}`, 's tf');
      s += rastros(K, mem, 330, 186, r => `${R(r.a) / 10}·${R(r.b) / 10}`);
      return s + riel(K, 214, 92, 150, 0, 10, 1, 'falla A', a / 10) + riel(K, 242, 92, 150, 0, 10, 1, 'falla B', b / 10);
    },
  });

  // 4 · La bolsa antes y después: sale una dorada y no se devuelve. Se echan azules para que la segunda cumpla.
  XG.tacto('bolsa-segunda', {
    guia: [['drag', 'Corre el asa para echar azules; la segunda bolsa es la misma sin la dorada que salió.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0 }), alto: () => 214, pie: 'Arrastra el asa bajo la bolsa de la izquierda.',
    asas: () => [{ k: 'a', min: 0, max: 15, paso: 1, cara: XG.asa.h, en: v => [24 + v.a * 8.5, 196], de: x => (x - 24) / 8.5 }],
    ok: (v, p) => (p.d - 1) * p.cond[1] === p.cond[0] * (p.d - 1 + v.a), sol: p => ({ a: (p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1) }), texto: p => `${(p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1)} azules`,
    dib(v, K, p, f) {
      const a = R(v.a), bolsa = (x0, d) => {
        let s = K.p([[x0 + 10, 60], [x0 + 140, 60], [x0 + 130, 176], [x0 + 20, 176]], 'fc');
        for (let i = 0; i < d + a; i++) s += K.c(x0 + 34 + (i % 5) * 21, 162 - Math.floor(i / 5) * 21, 8.5, i < d ? 'fG' : 'fa');
        return s;
      };
      let s = bolsa(10, p.d) + bolsa(186, p.d - 1) + K.t(85, 50, 'antes', 's tm') + K.t(261, 50, 'después', 's tm');
      s += K.ar(150, 100, 196, 100, 'lg') + K.c(173, 82, 8.5, 'fG') + K.t(173, 26, 'sale una dorada', 's tg');
      s += K.l(24, 196, 152, 196, 'lm');
      return s + K.f(f, K.t(261, 202, `otra dorada: ${p.d - 1}/${p.d - 1 + a}`, 's ta'));
    },
    aviso: (v, p) => `Después de sacar la dorada quedan ${p.d - 1} doradas de ${p.d - 1 + R(v.a)} bolas. La segunda se mide en la bolsa de después.`,
    bien: (v, p) => `Quedan ${p.d - 1} doradas de ${p.d - 1 + v.a}: ${p.d - 1}/${p.d - 1 + v.a} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${p.d - 1}}{${p.d - 1 + v.a}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 5 · Contraejemplo de dependencia: se ajustan los días tarde con lluvia hasta que la lluvia ya no cambie la probabilidad.
  XG.tacto('lluvia-tarde', {
    guia: [['drag', 'Corre el asa de los días con lluvia: los de la izquierda son días en que el bus llegó tarde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 214, pie: 'Arrastra el asa de los días con lluvia.',
    asas: p => [{ k: 'x', min: 0, max: p.ll, paso: 1, cara: XG.asa.h, en: v => [30 + v.x * 12, 100], de: x => (x - 30) / 12 }],
    ok: (v, p) => v.x * p.sec === p.st * p.ll, sol: p => ({ x: p.st * p.ll / p.sec }), texto: p => `${p.st * p.ll / p.sec} días tarde con lluvia`,
    dib(v, K, p, f) {
      const x = R(v.x), dia = (cx, cy, tarde, lluvia) => K.r(cx, cy, 20, 18, tarde ? 'ff' : 'fc', 4) + (lluvia ? K.l(cx + 6, cy + 5, cx + 4, cy + 13, 'la') + K.l(cx + 13, cy + 5, cx + 11, cy + 13, 'la') : K.c(cx + 10, cy + 9, 4, 'fg'));
      let s = K.t(16, 24, `${p.ll} días con lluvia`, 's ta', 'start');
      for (let i = 0; i < p.ll; i++) s += dia(30 + (i % 10) * 24, 34 + Math.floor(i / 10) * 24, i < x, true);
      s += K.l(30, 100, 270, 100, 'lm') + K.t(16, 128, `${p.sec} días secos`, 's tm', 'start');
      for (let i = 0; i < p.sec; i++) s += dia(30 + (i % 10) * 24, 138 + Math.floor(i / 10) * 22, i < p.st, false);
      s += K.r(290, 34, 14, 14, 'ff', 3) + K.t(288, 64, 'tarde', 's tf', 'start');
      return s + K.f(f, K.t(330, 120, `${x}/${p.ll}`, 's ta', 'end') + K.t(330, 210, `${p.st}/${p.sec}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Con lluvia llegó tarde ${R(v.x)} de ${p.ll} días; sin lluvia, ${p.st} de ${p.sec}. Para que la lluvia no cambie nada, las dos partes deben ser iguales.`,
    bien: (v, p) => `${v.x}/${p.ll} = ${p.st}/${p.sec}: llueva o no, el bus llega tarde con la misma probabilidad. Los dos hechos son independientes.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${p.ll}} = \\tfrac{${p.st}}{${p.sec}}$`,
  });

  // 6 · Dos semáforos seguidos: el cuadrado de área. Se baja el borde del verde del segundo.
  XG.tacto('dos-semaforos', {
    guia: [['drag', 'Baja el borde del verde del segundo semáforo: el rectángulo común es pasar los dos en verde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ b: 0 }), alto: () => 210, pie: 'Arrastra el borde del verde del segundo semáforo.',
    asas: () => [{ k: 'b', min: 0, max: 8, paso: 1, cara: XG.asa.v, en: v => [202, 24 + v.b * 20], de: (x, y) => (y - 24) / 20 }],
    ok: (v, p) => p.a[0] * v.b * p.meta[1] === p.a[1] * 8 * p.meta[0], sol: p => ({ b: p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1]) }), texto: p => `el segundo en verde ${p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1])}/8 del tiempo`,
    dib(v, K, p, f) {
      const b = R(v.b), wa = 160 * p.a[0] / p.a[1];
      let s = K.r(30, 24, 160, 160, 'fc', 2) + K.r(30, 24, wa, 160, 'fo', 2) + K.r(30, 24, 160, b * 20, 'fg', 2) + K.r(30, 24, wa, b * 20, 'fA', 2);
      for (let i = 1; i < 8; i++) s += K.l(30, 24 + i * 20, 190, 24 + i * 20, 'lr');
      for (let i = 1; i < p.a[1]; i++) s += K.l(30 + i * 160 / p.a[1], 24, 30 + i * 160 / p.a[1], 184, 'lr');
      s += K.t(30 + wa / 2, 202, `1.º en verde: ${fr(p.a[0], p.a[1])}`, 's to') + K.t(226, 40, '2.º en verde', 's tg', 'start');
      return s + K.f(f, K.t(274, 120, `${fr(p.a[0], p.a[1])} · ${b}/8`, 's ta') + K.t(274, 140, `= ${fr(p.a[0] * b, p.a[1] * 8)}`, 's ta'));
    },
    aviso: (v, p) => `El rectángulo común ocupa ${fr(p.a[0], p.a[1])} · ${R(v.b)}/8 del cuadrado, y debe ocupar ${fr(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${fr(p.a[0], p.a[1])} · ${v.b}/8 = ${fr(p.a[0] * v.b, p.a[1] * 8)} = ${fr(p.meta[0], p.meta[1])}: dos cosas que no se afectan se multiplican.`,
    lee: (v, p) => `$\\tfrac{${p.a[0]}}{${p.a[1]}} \\cdot \\tfrac{${v.b}}{8} = \\tfrac{${p.meta[0]}}{${p.meta[1]}}$`,
  });

  // 7 · En movimiento: la canica que rueda y cae en el vaso del porcentaje que responde.
  XG.suelta('canica-vasos', {
    guia: [['drag', 'Corre la mira sobre el vaso del porcentaje que responde y suelta: la canica rueda y cae.', { tile: '●', slot: 'ahí' }]],
    alto: 210, ms: 1600, pie: 'Apunta al vaso y suelta la canica.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 60, cara: XG.asa.h, en: x => [30 + x / 5 * 23, 120], de: px => (px - 30) / 23 * 5 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x / 5 * 23, da = f >= 1 && x === t.r;
      let s = K.l(14, 30, 120, 70, 'lm gr') + K.l(120, 70, 320, 70, 'lm');
      for (let i = 0; i <= 12; i++) { const cx = 30 + i * 23; s += K.p([[cx - 9, 150], [cx + 9, 150], [cx + 7, 178], [cx - 7, 178]], da && i * 5 === x ? 'fo' : 'fc') + K.t(cx, 196, i * 5, 's tm'); }
      if (f > 0) {
        let bx, by;
        if (f * 1.6 < 1) { bx = 14 + (X - 14) * f * 1.6; by = bx < 120 ? 30 + (bx - 14) * 40 / 106 : 70; } else { bx = X; by = 70 + 98 * Math.min(1, (f * 1.6 - 1) / 0.6) ** 2; }
        s += K.c(bx, by - 7, 7, 'fA');
      } else s += K.c(20, 24, 7, 'fA') + K.l(X, 106, X, 144, 'la d');
      if (f >= 1) s += K.t(X, 142, `${x} %`, 'b ta');
      return s;
    },
    falla: (t, x) => `Cayó en el vaso de ${x} %. ${(t.e && t.e[x]) || 'Seguidos se multiplican; mira si la primera vez cambia lo que queda.'}`,
    cuenta: t => `$${t.c}$`,
  });

  return { fact, C, P, pares };
})();
;
//#archivo js/games/espacio-escena.js
// Ejercicios de «Movimientos y Vistas» (Preicfes, icf-ma-espacio; spec 2026-11-25-preicfes-estructura): movimientos en el plano y
// coordenadas. Armazones en figura-kit, conteo-escena y proposiciones-escena. La imagen completa aparece al comprobar.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], M = 6, U = 17, X = x => 170 + x * U, Y = y => 112 - y * U;
  const red = K => { let h = ''; for (let i = -M; i <= M; i++) h += K.l(X(i), Y(-M), X(i), Y(M), i ? 'lr' : 'lm') + K.l(X(-M), Y(i), X(M), Y(i), i ? 'lr' : 'lm'); for (const i of [-4, -2, 2, 4]) h += K.t(X(i), Y(0) + 14, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end'); return h; };
  const poli = (K, ps, cls) => K.p(ps.map(([x, y]) => [X(x), Y(y)]), cls);
  // Un punto de la figura y su imagen: se arrastra la imagen de A.  T(q, p) lleva cada punto a su imagen.
  const imagen = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1100, pie: 'Arrastra el punto a donde queda A.',
    manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.T(p.A, p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.T(p.A, p); return { x, y }; }, texto: p => `(${d.T(p.A, p).join(', ')})`,
    dib: (v, K, p, f) => red(K) + (d.fondo?.(K, p) || '') + poli(K, [p.A, ...p.otros], 'fa') + K.t(X(p.A[0]), Y(p.A[1]) - 8, 'A', 'b ta') + K.f(f, poli(K, [p.A, ...p.otros].map(q => d.T(q, p)), 'fg')),
    aviso: (v, p) => d.aviso?.(v, p) || 'A no queda ahí.', bien: (v, p) => `A queda en (${d.T(p.A, p).join(', ')}).`,
  });
  imagen('traslada-punto', { T: ([x, y], p) => [x + p.v[0], y + p.v[1]], aviso: (v, p) => (v.x === p.A[0] + p.v[0] ? 'El movimiento de lado está bien: mira cuánto sube o baja.' : v.y === p.A[1] + p.v[1] ? 'La altura está bien: mira cuánto va de lado.' : 'Cuenta los cuadros desde A, no desde el origen.') });
  imagen('refleja-punto', { T: ([x, y], p) => (p.eje === 'y' ? [-x, y] : p.eje === 'x' ? [x, -y] : [y, x]), fondo: (K, p) => (p.eje === 'y' ? K.l(X(0), Y(-M), X(0), Y(M), 'lg gr') : p.eje === 'x' ? K.l(X(-M), Y(0), X(M), Y(0), 'lg gr') : K.l(X(-M), Y(-M), X(M), Y(M), 'lg gr')), aviso: () => 'La imagen queda igual de lejos de la línea, justo al frente.' });
  imagen('rota-punto', { T: ([x, y], p) => (p.g === 90 ? [-y || 0, x] : p.g === 180 ? [-x, -y] : [y, -x || 0]), fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (Math.abs(v.x ** 2 + v.y ** 2 - p.A[0] ** 2 - p.A[1] ** 2) < 1e-9 ? 'Está a la misma distancia del centro, pero no es ese giro.' : 'Al girar no cambia la distancia al centro.') });
  imagen('homotecia-punto', { T: ([x, y], p) => [x * p.k, y * p.k], fondo: K => K.c(X(0), Y(0), 5, 'fF'), aviso: (v, p) => (p.k < 0 && v.x === p.A[0] * -p.k && v.y === p.A[1] * -p.k ? 'Con factor negativo pasa al otro lado del centro.' : 'Multiplica la distancia desde el centro, en la misma recta.') });
  XG.renglones('que-movimiento', { w: 108, x: 274 });
  XG.frases('que-se-conserva');
  XG.ascensor('sube-movimiento', 100, 2, neutro);

  // ---------------------------------------------------------------------------------------------------------- coordenadas
  const libre = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 900, pie: d.pie, manijas: () => [{ k: ['x', 'y'], min: [-M, -M], max: [M, M], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok(v, p) { const [x, y] = d.meta(p); return v.x === x && v.y === y; }, sol(p) { const [x, y] = d.meta(p); return { x, y }; }, texto: p => `(${d.meta(p).join(', ')})`, dib: (v, K, p, f) => red(K) + d.dib(v, K, p, f), aviso: d.aviso, bien: d.bien,
  });
  // Cuarto vértice de un paralelogramo ABCD: D = A + C − B.
  const cuarto = p => [p.A[0] + p.C[0] - p.B[0], p.A[1] + p.C[1] - p.B[1]];
  libre('cuarto-vertice', { pie: 'Arrastra el vértice D.', meta: cuarto, dib: (v, K, p, f) => K.pl([p.A, p.B, p.C].map(([x, y]) => [X(x), Y(y)]), 'la gr') + [['A', p.A], ['B', p.B], ['C', p.C]].map(([t, [x, y]]) => K.c(X(x), Y(y), 4, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.pl([p.C, [v.x, v.y], p.A].map(([x, y]) => [X(x), Y(y)]), 'lg gr')),
    aviso: () => 'Los lados opuestos deben ir igual: lo que se camina de B a A, se camina de C a D.', bien: (v) => `D = (${v.x}, ${v.y}).` });
  // Punto del segmento AB que lo parte en dos.
  libre('punto-medio', { pie: 'Arrastra el punto medio.', meta: p => [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], dib: (v, K, p, f) => [['A', p.A], ['B', p.B]].map(([t, [x, y]]) => K.c(X(x), Y(y), 5, 'fa') + K.t(X(x) + 9, Y(y) - 7, t, 'b ta')).join('') + K.f(f, K.l(X(p.A[0]), Y(p.A[1]), X(p.B[0]), Y(p.B[1]), 'la gr')),
    aviso: (v, p) => (2 * v.x === p.A[0] + p.B[0] ? 'La x está bien; promedia las y.' : 2 * v.y === p.A[1] + p.B[1] ? 'La y está bien; promedia las x.' : 'Promedia las x y promedia las y.'), bien: v => `(${v.x}, ${v.y}) está a igual distancia de A y de B.` });
  // Coordenadas polares de un punto sobre un eje.  params { P: [x, y], r, g }
  XG.figura('polar-gira', {
    ini: () => ({ g: 0, r: 1 }), alto: () => 312, ms: 1000, pie: 'Mueve el giro y los pasos.', manijas: () => [{ k: 'g', min: 0, max: 345, paso: 15, et: 'giro (°)' }, { k: 'r', min: 1, max: 6, paso: 1, et: 'pasos' }],
    ok: (v, p) => v.g === p.g && v.r === p.r, sol: p => ({ g: p.g, r: p.r }), texto: p => `${p.r} pasos a ${p.g}°`,
    dib(v, K, p, f) { const q = K.at(X(0), Y(0), 70, v.g); return red(K) + K.c(X(p.P[0]), Y(p.P[1]), 6, 'fa') + K.l(X(0), Y(0), ...q, 'lg gr') + K.c(X(0), Y(0), 4, 'fF') + K.f(f, K.c(...K.at(X(0), Y(0), v.r * U, v.g), 8, 'fg')); },
    aviso: (v, p) => (v.g !== p.g ? 'No mira hacia el punto: el giro empieza a la derecha y va contra el reloj.' : 'Mira bien, pero camina otra distancia.'), bien: (v, p) => `(${p.P.join(', ')}) es ${p.r} pasos a ${p.g}°.`,
  });
  XG.renglones('polar-a-cartesiana', { w: 92, x: 274 });
  XG.frases('mismo-polar');
  XG.rotula('caja-coordenadas', {
    slots: p => p.metas.map((_, i) => ({ x: 262, y: 34 + i * 48, w: 112, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => Math.max(190, 34 + p.metas.length * 48 - 18),
    fondo(K, p) { const o = [84, 156], u = 22, c = (x, y, z) => K.iso(o, u, x, y, z), L = (a, b) => K.l(...c(...a), ...c(...b), 'gr'), [a, b, h] = p.d, V = [[0, 0, 0], [a, 0, 0], [0, b, 0], [0, 0, h], [a, b, 0], [a, 0, h], [0, b, h], [a, b, h]]; return [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7]].map(([i, j]) => L(V[i], V[j])).join('') + p.ver.map(([t, q], i) => { const [x, y] = c(...q); return K.c(x, y, 5, 'fF') + K.t(x + 8, y - 6, t, 'b ta', 'start'); }).join('') + K.t(c(a + 0.6, 0, 0)[0], c(a + 0.6, 0, 0)[1] + 10, 'x', 's tm') + K.t(c(0, b + 0.6, 0)[0], c(0, b + 0.6, 0)[1], 'y', 's tm') + K.t(c(0, 0, h + 0.5)[0], c(0, 0, h + 0.5)[1], 'z', 's tm') + p.ver.map(([t], i) => K.t(196, 39 + i * 48, t, 'b', 'end')).join(''); },
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.ascensor('sube-distancia', 60, 1, neutro);
})();
;
//#archivo js/games/medir-escena.js
// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): instrumentos de medida y gráficas de
// dos ejes sobre XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
// Va después de conteo-escena.js, proposiciones-escena.js y espacio-escena.js (usa sus armazones).
//   regla-mide       params { a, b, max, et }            v { l }  largo en cm (a y b en mm, el objeto va de a a b)
//   probeta-desplaza params { antes, despues, max, paso } v { v }  volumen de la piedra en mL
//   llena-probeta    params { meta, max, paso, pide }     v { v }  mL que se llenan
//   balanza-masa     params { pesas: [g…], max, paso }    v { g }  masa del objeto en gramos
//   peso-planeta     params { m, g, lugar, max, paso }    v { w }  peso en newtons (m en kg)
//   pon-dato         params { xm, ym, sx, sy, ex, ey, x, y, otros } v { x, y }  el punto del dato
//   caida-cuadrado   params { k, t, max, paso }           v { d }  distancia caída: k · t²
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------------ la regla
  const RX = (mm, p) => 30 + mm / p.max * 280;
  XG.figura('regla-mide', {
    ini: () => ({ l: 0 }),
    manijas: p => [{ k: 'l', min: 0, max: p.max / 10, paso: 0.1, et: 'largo (cm)' }],
    ok: (v, p) => R(v.l * 10) === p.b - p.a, sol: p => ({ l: (p.b - p.a) / 10 }),
    texto: p => `$${N(p.b / 10)} - ${N(p.a / 10)} = ${N((p.b - p.a) / 10)}$ cm`,
    alto: () => 200, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 96;
      let h = K.r(RX(p.a, p), 30, RX(p.b, p) - RX(p.a, p), 22, 'fa', 6) + K.t((RX(p.a, p) + RX(p.b, p)) / 2, 22, p.et, 's ta');
      h += K.l(RX(p.a, p), 52, RX(p.a, p), y, 'lm d') + K.l(RX(p.b, p), 52, RX(p.b, p), y, 'lm d');
      h += K.r(22, y, 296, 46, 'fc', 4);
      for (let mm = 0; mm <= p.max; mm++) {
        const big = mm % 10 === 0, med = mm % 5 === 0;
        h += K.l(RX(mm, p), y, RX(mm, p), y + (big ? 18 : med ? 13 : 8), big ? 'la' : 'lm');
        if (big) h += K.t(RX(mm, p), y + 34, mm / 10, 's');
      }
      h += K.t(170, y + 62, 'cm', 's tm');
      if (f > 0) {
        const x2 = RX(p.a + R(v.l * 10) * Math.min(1, f), p), ok = R(v.l * 10) === p.b - p.a;
        h += K.l(RX(p.a, p), 70, x2, 70, `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t((RX(p.a, p) + x2) / 2, 66, `${N(v.l)} cm`, `s ${ok ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `$${N(v.l)}$ cm`,
    aviso: (v, p) => (R(v.l * 10) === p.b && p.a ? 'Esa es la marca donde termina: el objeto no empieza en el cero.' : R(v.l * 10) > p.b - p.a ? 'Quedó más largo que el objeto.' : 'Quedó más corto que el objeto.'),
    bien: (v, p) => `Mide ${N((p.b - p.a) / 10)} cm.`,
  });

  // ------------------------------------------------------------------------------------------------------ la probeta
  // Una probeta: marcas cada (max/10); nivel en mL; piedra opcional dentro.
  const probeta = (K, x, mL, p, cls, rotulo, piedra) => {
    const Y = v => 188 - v / p.max * 150;
    let h = K.r(x - 26, 36, 52, 154, 'fc', 6) + K.r(x - 24, Y(mL), 48, 188 - Y(mL), cls, 3);
    for (let i = 1; i <= 10; i++) h += K.l(x - 26, Y(p.max * i / 10), x - (i % 5 ? 18 : 12), Y(p.max * i / 10), 'lm');
    for (const i of [5, 10]) h += K.t(x - 30, Y(p.max * i / 10) + 4, mil(p.max * i / 10), 's tm', 'end');
    if (piedra) h += K.c(x, 176, 11, 'fF');
    return h + K.t(x, 206, rotulo, 's tm');
  };
  XG.figura('probeta-desplaza', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'volumen de la piedra (mL)' }],
    ok: (v, p) => v.v === p.despues - p.antes, sol: p => ({ v: p.despues - p.antes }),
    texto: p => `$${p.despues} - ${p.antes} = ${p.despues - p.antes}$ mL`,
    alto: () => 240, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = probeta(K, 92, p.antes, p, 'fa', 'antes') + probeta(K, 248, p.despues, p, 'fa', 'con la piedra', true);
      h += K.t(92, Y(p.antes) - 6, `${p.antes} mL`, 's ta') + K.t(248, Y(p.despues) - 6, `${p.despues} mL`, 's ta');
      if (f > 0) {
        const alto = Math.min(1, f) * v.v, ok = v.v === p.despues - p.antes;
        h += K.l(290, Y(p.antes), 290, Y(p.antes + alto), `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(296, Y(p.antes + v.v / 2) + 4, `${v.v}`, `s ${ok ? 'to' : 'tg'}`, 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ mL`,
    aviso: (v, p) => (v.v === p.despues ? 'Ese es el nivel con la piedra: falta quitar el agua que ya había.' : v.v > p.despues - p.antes ? 'La piedra subió menos que eso.' : 'La piedra hizo subir más el agua.'),
    bien: (v, p) => `La piedra ocupa ${v.v} mL.`,
  });
  XG.figura('llena-probeta', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros' }],
    ok: (v, p) => v.v === p.meta, sol: p => ({ v: p.meta }),
    texto: p => `${p.pide} son $${mil(p.meta)}$ mL`,
    alto: () => 240, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = K.r(100, 8, 140, 22, 'fc', 8) + K.t(170, 24, `Pide: ${p.pide}`, 's ta') + probeta(K, 170, v.v, p, 'fa', `${mil(v.v)} mL`);
      if (f >= 1) h += K.l(140, Y(p.meta), 200, Y(p.meta), `${v.v === p.meta ? 'lo' : 'lg'} d gr`) + K.t(208, Y(p.meta) + 4, 'la raya buena', 's tm', 'start');
      return h;
    },
    lee: v => `$${mil(v.v)}$ mL`,
    aviso: (v, p) => (v.v > p.meta ? 'Pasaste la cantidad pedida: revisa cuántos mililitros tiene un litro.' : 'Falta líquido: revisa cuántos mililitros tiene un litro.'),
    bien: (v, p) => `${p.pide}: ${mil(v.v)} mL.`,
  });

  // ------------------------------------------------------------------------------------------------------ la balanza
  XG.figura('balanza-masa', {
    ini: () => ({ g: 0 }),
    manijas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, et: 'masa del objeto (g)' }],
    ok: (v, p) => v.g === p.pesas.reduce((a, b) => a + b, 0), sol: p => ({ g: p.pesas.reduce((a, b) => a + b, 0) }),
    texto: p => `$${p.pesas.join(' + ')} = ${mil(p.pesas.reduce((a, b) => a + b, 0))}$ g`,
    alto: () => 206, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      // Mientras se responde, la balanza está derecha. Al comprobar, a la izquierda va la masa dicha: el lado pesado baja.
      const total = p.pesas.reduce((a, b) => a + b, 0), g = f >= 1 ? (v.g === total ? 0 : v.g < total ? -12 : 12) : 0, yl = 112 + g, yr = 112 - g;
      let h = K.p([[150, 188], [190, 188], [170, 130]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(24, yl - 46, 72, 44, 'fa', 8) + K.t(60, yl - 19, '?', 'B') + K.t(60, yl - 52, 'objeto', 's tm');
      const w = Math.min(34, 110 / p.pesas.length);
      p.pesas.forEach((m, i) => { const x = 252 - p.pesas.length * w / 2 + i * w; h += K.r(x + 1, yr - 24 - (i % 2) * 28, w - 2, 22, 'fg', 4) + K.t(x + w / 2, yr - 8 - (i % 2) * 28, m, 's'); });
      if (f >= 1) h += K.t(170, 204, v.g === total ? 'quedó derecha' : 'se inclinó', `s ${v.g === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${mil(v.g)}$ g`,
    aviso: (v, p) => (v.g > p.pesas.reduce((a, b) => a + b, 0) ? 'Ese objeto tendría más masa que las pesas: la balanza bajaría de su lado.' : 'Faltan gramos: suma todas las pesas.'),
    bien: v => `El objeto tiene ${mil(v.g)} g.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dinamómetro
  XG.figura('peso-planeta', {
    ini: () => ({ w: 0 }),
    manijas: p => [{ k: 'w', min: 0, max: p.max, paso: p.paso, et: 'peso (newtons)' }],
    ok: (v, p) => Math.abs(v.w - p.m * p.g) < 1e-6, sol: p => ({ w: R(p.m * p.g * 100) / 100 }),
    texto: p => `$P = m \\cdot g = ${p.m} \\cdot ${p.g} = ${N(p.m * p.g)}$ N`,
    alto: () => 220, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const total = p.m * p.g, y = 60 + (f >= 1 ? Math.min(70, 70 * v.w / p.max) : 40) * 1;
      let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, `${p.lugar}: g = ${p.g} N por cada kg`, 's ta') + K.l(110, 44, 230, 44, 'la gr') + K.l(170, 44, 170, 56, 'lm');
      let zig = []; for (let i = 0; i <= 10; i++) zig.push([170 + (i % 2 ? 12 : -12), 56 + (y - 56) * i / 10]);
      h += K.pl(zig, 'lm') + K.r(130, y, 80, 46, 'fa', 8) + K.t(170, y + 28, `${p.m} kg`, 'b');
      if (f >= 1) h += K.t(170, 214, v.w === total ? `el resorte marca ${N(total)} N` : 'el resorte marca otra cosa', `s ${v.w === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${N(v.w)}$ N`,
    aviso: (v, p) => (v.w === p.m ? 'Esa es la masa en kilogramos: el peso es la masa multiplicada por g.' : v.w > p.m * p.g ? 'Quedó más peso del que corresponde.' : 'Quedó menos peso del que corresponde.'),
    bien: (v, p) => `${p.m} kg pesan ${N(v.w)} N allí.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dato en el plano
  const PX = (x, p) => 52 + x / p.xm * 262, PY = (y, p) => 172 - y / p.ym * 142;
  XG.figura('pon-dato', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1200, pie: 'Arrastra el punto.',
    manijas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.xm, p.ym], paso: [p.sx, p.sy], r: 10, en: v => [PX(v.x, p), PY(v.y, p)], de: (a, b) => [(a - 52) / 262 * p.xm, (172 - b) / 142 * p.ym] }],
    ok: (v, p) => v.x === p.x && v.y === p.y, sol: p => ({ x: p.x, y: p.y }),
    texto: p => `${p.ex} $${p.x}$ y ${p.ey} $${p.y}$`,
    dib(v, K, p, f) {
      let h = '';
      for (let x = 0; x <= p.xm; x += p.sx) h += K.l(PX(x, p), 30, PX(x, p), 172, x ? 'lr' : 'lm') + K.t(PX(x, p), 188, x, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) h += K.l(52, PY(y, p), 314, PY(y, p), y ? 'lr' : 'lm') + K.t(46, PY(y, p) + 4, y, 's tm', 'end');
      h += K.t(188, 206, p.ex, 's ta') + K.t(54, 20, p.ey, 's ta', 'start');
      h += (p.otros || []).map(([a, b]) => K.c(PX(a, p), PY(b, p), 4.5, 'fa')).join('');
      if (f >= 1) h += K.l(PX(p.x, p), PY(0, p), PX(p.x, p), PY(p.y, p), 'lo d') + K.l(PX(0, p), PY(p.y, p), PX(p.x, p), PY(p.y, p), 'lo d');
      return h;
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.y && v.y === p.x ? 'Quedaron cambiados: el primer valor va en el eje de abajo.' : v.x !== p.x ? `Revisa el eje de abajo: ${p.ex}.` : `Revisa el eje de la izquierda: ${p.ey}.`),
    bien: (v, p) => `Ese dato va en ${p.ex} ${v.x} y ${p.ey} ${v.y}.`,
  });

  // ------------------------------------------------------------------------------------------------------ al cuadrado
  XG.figura('caida-cuadrado', {
    ini: () => ({ d: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'metros caídos' }],
    ok: (v, p) => v.d === p.k * p.t * p.t, sol: p => ({ d: p.k * p.t * p.t }),
    texto: p => `$${p.k} \\cdot ${p.t}^2 = ${p.k * p.t * p.t}$ m`,
    alto: () => 246, ms: 1700, pie: 'Mueve la perilla. Al comprobar, la pelota cae.',
    dib(v, K, p, f) {
      const top = 34, H = 170, Y = m => top + m / p.max * H;
      let h = K.t(84, 22, 'segundos → metros', 's tm') + K.l(190, top, 190, top + H, 'lm');
      for (let t = 1; t < p.t; t++) h += K.c(190, Y(p.k * t * t), 5, 'fa') + K.t(206, Y(p.k * t * t) + 4, `${t} s: ${p.k * t * t} m`, 's', 'start');
      h += K.c(190, Y(0), 5, 'fa') + K.t(174, Y(0) + 4, '0 s: 0 m', 's', 'end') + K.t(206, top + H + 22, `${p.t} s: ¿cuántos metros?`, 's ta', 'middle');
      const d = f > 0 ? v.d * Math.min(1, f) : 0;
      h += K.c(190, Y(d), 9, 'fF');
      if (f >= 1) h += K.l(160, Y(p.k * p.t * p.t), 220, Y(p.k * p.t * p.t), `${v.d === p.k * p.t * p.t ? 'lo' : 'lg'} d gr`);
      return h;
    },
    lee: v => `$${v.d}$ m`,
    aviso: (v, p) => { const k = p.k, t = p.t; return v.d === k * (t - 1) ** 2 + k * (2 * t - 3) ? 'No suma lo mismo cada segundo: las diferencias van creciendo.' : v.d === k * t * (t - 1) || v.d === k * t ? 'No es proporcional al tiempo: crece con el tiempo al cuadrado.' : v.d > k * t * t ? 'Cayó menos que eso.' : 'Cayó más que eso.'; },
    bien: (v, p) => `En ${p.t} segundos cae ${v.d} m.`,
  });

  // ------------------------------------------------------------------------------------------------------ renglones, frases y cuenta
  XG.renglones('convierte-unidades', { w: 84, x: 270 });
  XG.renglones('que-mide', { w: 112, x: 264 });
  XG.renglones('tipo-relacion', { w: 100, x: 270 });
  XG.frases('elige-unidad', 'Toca todas las medidas razonables.');
  XG.frases('toca-ejes', 'Toca todas las oraciones correctas.');
  XG.cuenta('escalera-unidades', 108, (K, p, f) => {
    const w = 320 / p.escalones.length;
    return p.escalones.map((t, i) => K.r(10 + i * w + 3, 16 + i * 14, w - 6, 34, i === 0 ? 'fa' : 'fc', 8) + K.t(10 + (i + 0.5) * w, 38 + i * 14, t, 'b') + (i ? K.t(10 + (i + 0.5) * w, 66 + i * 14, p.por[i - 1], 's ta') : '')).join('');
  });
  XG.ascensor('sube-medida', 400, 10, ['Subió de más: revisa por cuánto se multiplica o se divide.', 'Se quedó corto: revisa por cuánto se multiplica o se divide.']);
  XG.ascensor('sube-dato', 60, 1, ['Te pasaste: vuelve a leer los datos.', 'Te quedaste corto: vuelve a leer los datos.']);
})();
;
//#archivo js/games/dispersion-escena.js
// Ejercicios de «Dispersión y Comparación», «Números y Sucesiones» y «Ciencia y Sociedad» (Preicfes; spec
// 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena, logica-kit y proposiciones-escena. La escena no dice el
// resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100, sum = d => d.reduce((a, b) => a + b, 0);
  const EJE = (K, hi, y, paso = 1, lo = 0) => { const X = x => 24 + (x - lo) / (hi - lo) * 292; let h = K.l(24, y, 316, y, 'lm'); for (let i = lo; i <= hi; i += paso) h += K.l(X(i), y - 4, X(i), y + 4, 'lm') + K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  const puntos = (K, d, X, y, cls = 'fa') => { const n = {}; return d.map(x => { n[x] = (n[x] || 0) + 1; return K.c(X(x), y - 4 - n[x] * 13, 6, cls); }).join(''); };
  // ---------------------------------------------------------------------------------------------- rango, varianza, desviación
  // Punto de equilibrio: las desviaciones suman 0.  params { d, hi }
  XG.figura('desvios-cero', {
    ini: () => ({ m: 0 }), alto: () => 210, ms: 1000, pie: 'Mueve el punto de apoyo.', manijas: p => [{ k: 'm', min: 0, max: p.hi, paso: 1, et: 'apoyo' }], ok: (v, p) => v.m * p.d.length === sum(p.d), sol: p => ({ m: sum(p.d) / p.d.length }), texto: p => `${sum(p.d) / p.d.length}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1), s = sum(p.d.map(x => x - v.m)); return h + puntos(K, p.d, X, 92) + K.l(X(v.m), 92, X(v.m), 70, 'lg d') + K.p([[X(v.m), 115], [X(v.m) - 8, 129], [X(v.m) + 8, 129]], 'fg') + K.f(f, K.t(170, 148, `desviaciones: ${s > 0 ? '+' : ''}${N(s)}`, 'b')); },
    aviso: (v, p) => (v.m * p.d.length < sum(p.d) ? 'Las desviaciones de la derecha pesan más.' : 'Las desviaciones de la izquierda pesan más.'), bien: (v) => `Alrededor de ${v.m} las desviaciones suman 0: es el promedio.`,
  });
  // Cambia el dato mayor hasta un rango pedido.  params { d (sin el mayor), rango, hi }
  XG.figura('mueve-rango', {
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, ms: 900, pie: 'Mueve el dato mayor.', manijas: p => [{ k: 'x', min: Math.max(...p.d), max: p.hi, paso: 1, et: 'dato mayor' }], ok: (v, p) => v.x - Math.min(...p.d) === p.rango, sol: p => ({ x: Math.min(...p.d) + p.rango }), texto: p => `${Math.min(...p.d) + p.rango}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1); return h + puntos(K, p.d, X, 92) + K.c(X(v.x), 75, 6, 'ff') + K.f(f, K.l(X(Math.min(...p.d)), 120, X(v.x), 120, 'la gr') + K.t(170, 138, `${N(v.x)} − ${Math.min(...p.d)} = ${N(v.x - Math.min(...p.d))}`, 'b')); },
    aviso: (v, p) => (v.x === p.rango ? 'Ese es el rango: falta contarlo desde el dato menor.' : v.x - Math.min(...p.d) < p.rango ? 'Con ese dato el rango es menor.' : 'Con ese dato el rango es mayor.'), bien: (v, p) => `De ${Math.min(...p.d)} a ${v.x} hay ${p.rango}.`,
  });
  XG.renglones('varianza-pasos', { w: 80, x: 280 });
  XG.frases('mas-disperso');
  XG.renglones('suma-igual', { w: 84, x: 278 });
  XG.renglones('elige-regular', { w: 92, x: 276 });
  XG.ascensor('sube-varianza', 60, 1, neutro);
  // --------------------------------------------------------------------------------------------------- percentiles y cajas
  const mediana = d => (d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2), cuart = d => { const m = Math.floor(d.length / 2); return [mediana(d.slice(0, m)), mediana(d), mediana(d.slice(-m))]; };
  // Arma la caja de unos datos ordenados.  params { d, hi }
  XG.figura('arma-caja', {
    ini: () => ({ a: 0, b: 0, c: 0 }), alto: () => 300, ms: 1000, pie: 'Mueve los tres cortes.', manijas: p => [['a', 'primer cuartil'], ['b', 'mediana'], ['c', 'tercer cuartil']].map(([k, et]) => ({ k, min: 0, max: p.hi, paso: 1, et })),
    ok(v, p) { const q = cuart(p.d); return v.a === q[0] && v.b === q[1] && v.c === q[2]; }, sol(p) { const [a, b, c] = cuart(p.d); return { a, b, c }; }, texto: p => cuart(p.d).join(', '),
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 84, p.hi > 12 ? 2 : 1), lo = Math.min(...p.d), hi = Math.max(...p.d); return h + puntos(K, p.d, X, 84) + K.f(f, K.l(X(lo), 124, X(hi), 124, 'gr') + K.r(X(Math.min(v.a, v.c)), 110, Math.abs(X(v.c) - X(v.a)), 28, 'fa', 2) + K.l(X(v.b), 110, X(v.b), 138, 'lg gr')); },
    aviso(v, p) { const q = cuart(p.d); return v.b !== q[1] ? 'La mediana deja la misma cantidad de datos a cada lado.' : v.a !== q[0] ? 'El primer cuartil es la mediana de la mitad de abajo.' : 'El tercer cuartil es la mediana de la mitad de arriba.'; }, bien: (v) => `Cuartiles ${v.a}, ${v.b} y ${v.c}.`,
  });
  const caja = (K, q, X, y, cls) => K.l(X(q[0]), y, X(q[4]), y, 'gr') + K.l(X(q[0]), y - 8, X(q[0]), y + 8, 'gr') + K.l(X(q[4]), y - 8, X(q[4]), y + 8, 'gr') + K.r(X(q[1]), y - 12, X(q[3]) - X(q[1]), 24, cls, 2) + K.l(X(q[2]), y - 12, X(q[2]), y + 12, 'lg gr');
  XG.renglones('lee-caja', { w: 72, x: 282, y0: 118, fondo(K, p) { const [X, h] = EJE(K, p.hi, 58, p.paso); return h + caja(K, p.q, X, 26, 'fa'); } });
  XG.renglones('compara-cajas', { w: 72, x: 282, y0: 148, fondo(K, p) { const [X, h] = EJE(K, p.hi, 92, p.paso); return h + caja(K, p.A, X, 20, 'fa') + caja(K, p.B, X, 60, 'ff') + K.t(10, 24, 'A', 'b ta', 'start') + K.t(10, 64, 'B', 'b tf', 'start'); } });
  // Cuántos quedan por debajo de un percentil.  params { n, pc, max }
  XG.figura('percentil-puesto', {
    ini: () => ({ k: 0 }), alto: () => 190, ms: 900, pie: 'Mueve cuántos quedan por debajo.', manijas: p => [{ k: 'k', min: 0, max: p.n, paso: p.paso || 1, et: 'por debajo' }], ok: (v, p) => v.k * 100 === p.n * p.pc, sol: p => ({ k: p.n * p.pc / 100 }), texto: p => `${p.n * p.pc / 100}`,
    dib(v, K, p, f) { const w = 292 * v.k / p.n; return K.r(24, 40, 292, 34, 'fc', 3) + K.r(24, 40, w, 34, 'fa', 3) + K.t(24, 30, '0', 's tm') + K.t(316, 30, `${p.n} personas`, 's tm', 'end') + K.f(f, K.t(170, 104, `${N(v.k)} de ${p.n}: ${N(v.k / p.n * 100)} %`, 'b')); },
    aviso: (v, p) => (v.k === p.pc ? 'El percentil es un porcentaje, no el número de personas.' : v.k * 100 < p.n * p.pc ? 'Son menos que ese porcentaje.' : 'Son más que ese porcentaje.'), bien: (v, p) => `${v.k} de ${p.n} es el ${p.pc} %.`,
  });
  XG.frases('dice-la-caja');
  XG.ascensor('sube-percentil', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------------ correlación
  // Predice con la tendencia.  params { pts, m, b, x, tol, hx, hy }
  XG.figura('predice-nube', {
    ini: () => ({ y: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve la predicción.', manijas: p => [{ k: 'y', min: 0, max: p.hy, paso: 1, et: 'predicción' }], ok: (v, p) => Math.abs(v.y - (p.m * p.x + p.b)) <= p.tol, sol: p => ({ y: p.m * p.x + p.b }), texto: p => `cerca de ${p.m * p.x + p.b}`,
    dib(v, K, p, f) { const X = x => 36 + x / p.hx * 280, Y = y => 140 - y / p.hy * 124; return K.l(36, 140, 320, 140, 'lm') + K.l(36, 10, 36, 140, 'lm') + p.pts.map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('') + K.l(X(p.x), 140, X(p.x), 12, 'lm d') + K.t(X(p.x), 156, p.x, 's tm') + K.c(X(p.x), Y(v.y), 7, 'ff') + [p.hy / 2, p.hy].map(y => K.t(30, Y(y) + 4, y, 's tm', 'end')).join('') + K.f(f, K.l(X(0), Y(p.b), X(p.hx), Y(p.m * p.hx + p.b), 'lg d')); },
    aviso: (v, p) => (v.y < p.m * p.x + p.b ? 'Queda por debajo de la tendencia.' : 'Queda por encima de la tendencia.'), bien: (v, p) => `La tendencia pasa cerca de ${p.m * p.x + p.b}.`,
  });
  // El punto que se sale de la tendencia.  params { pts: [[x, y]], raro, hx, hy }
  const PX = (p, q) => [40 + q[0] / p.hx * 264, 150 - q[1] / p.hy * 130];
  XG.marca('punto-raro', {
    sitios: p => p.pts.map(q => ({ x: PX(p, q)[0], y: PX(p, q)[1], w: 24, h: 24 })), cara: (K, p, i) => K.c(...PX(p, p.pts[i]), 5, 'fa'), alto: () => 176, nombre: (p, i) => `punto ${i + 1}`, fondo: K => K.l(30, 160, 320, 160, 'lm') + K.l(30, 8, 30, 160, 'lm'),
    sol: p => [p.raro], aviso: () => 'Ese sigue la tendencia de los demás, o falta uno: busca el que está lejos del grupo.', bien: p => p.ok, texto: p => `(${p.pts[p.raro].join(', ')})`, pie: 'Toca el punto que se sale.',
  });
  XG.renglones('signo-correlacion', { w: 92, x: 276 });
  XG.renglones('fuerza-r', { w: 116, x: 270 });
  XG.renglones('tercer-factor', { w: 130, x: 262 });
  XG.frases('causa-o-no');
  XG.ascensor('sube-nube', 60, 1, neutro);

  // ===================================================================================== Números y Sucesiones
  // Punto de una fracción en la recta.  params { n, d, hi }
  XG.figura('fraccion-recta', {
    ini: () => ({ k: 0 }), alto: () => 180, ms: 900, pie: 'Mueve el punto.', manijas: p => [{ k: 'k', min: 0, max: p.hi * p.partes, paso: 1, et: 'marcas' }], ok: (v, p) => v.k * p.d === p.n * p.partes, sol: p => ({ k: p.n * p.partes / p.d }), texto: p => `${p.n * p.partes / p.d} marcas`,
    dib(v, K, p, f) { const T = p.hi * p.partes, X = k => 30 + k / T * 280; let h = K.l(30, 60, 310, 60, 'gr'); for (let i = 0; i <= T; i++) h += K.l(X(i), i % p.partes ? 55 : 50, X(i), i % p.partes ? 65 : 70, 'lm') + (i % p.partes ? '' : K.t(X(i), 86, i / p.partes, 's')); return h + K.c(X(v.k), 60, 7, 'ff') + K.t(170, 24, p.et, 'b') + K.f(f, K.t(170, 110, `${N(v.k)} de ${p.partes}: ${N(v.k / p.partes)}`, 'b')); },
    aviso: (v, p) => (v.k * p.d < p.n * p.partes ? 'Ese punto vale menos.' : 'Ese punto vale más.'), bien: (v, p) => `${v.k} marcas de ${p.partes} por unidad.`,
  });
  // Exponente de una notación científica.  params { m, et, e, lo, hi }
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  XG.figura('coma-cientifica', {
    ini: () => ({ e: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el exponente.', manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente' }], ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }), texto: p => `${p.m} · 10${SUP(p.e)}`,
    dib(v, K, p, f) { const e = Math.round(v.e); return K.t(170, 40, p.et, 'B') + K.t(170, 84, `${p.m} · 10${SUP(e)}`, 'B ta') + K.f(f, K.t(170, 112, e === p.e ? 'son iguales' : 'no son iguales', 's tm')); },
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1.' : Math.abs(v.e) > Math.abs(p.e) ? 'Corriste la coma de más.' : 'A la coma le faltó correr.'), bien: (v, p) => `La coma corre ${Math.abs(p.e)} lugares.`,
  });
  XG.renglones('fraccion-decimal', { w: 76, x: 280 });
  XG.renglones('opera-cientifica', { w: 96, x: 272 });
  XG.frases('entre-los-dos');
  XG.renglones('a-que-conjunto', { w: 112, x: 270 });
  XG.ascensor('sube-fraccion', 100, 2, neutro);
  // Cuánto se cruzan dos grupos.  params { a, b, total, A, B, fuera }
  XG.figura('cruce-grupos', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1000, pie: 'Mueve los que están en los dos.', manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'en los dos' }], ok: (v, p) => p.a + p.b - v.k + p.fuera === p.total, sol: p => ({ k: p.a + p.b + p.fuera - p.total }), texto: p => `${p.a + p.b + p.fuera - p.total}`,
    dib(v, K, p, f) { return K.r(20, 10, 300, 126, 'fn', 6) + K.c(130, 74, 50, 'fa') + K.c(210, 74, 50, 'fg') + K.t(28, 26, `${p.A}: ${p.a}`, 's ta', 'start') + K.t(312, 26, `${p.B}: ${p.b}`, 's tg', 'end') + K.t(170, 79, Math.round(v.k), 'b') + K.t(300, 128, p.fuera, 's tm') + K.f(f, K.t(112, 79, p.a - Math.round(v.k), 'b') + K.t(228, 79, p.b - Math.round(v.k), 'b')); },
    aviso(v, p) { const t = p.a + p.b - v.k + p.fuera; return t > p.total ? 'Así habría más personas que el total: se están contando dos veces.' : 'Así sobrarían personas sin ubicar.'; }, bien: (v, p) => `${p.a} + ${p.b} − ${v.k} + ${p.fuera} = ${p.total}.`,
  });
  // Zonas de dos conjuntos.  params { pide, zonas, mira: [por zona], ok }
  const ZN = [[104, 84, 'solo A'], [170, 84, 'A y B'], [236, 84, 'solo B'], [298, 146, 'fuera']];
  XG.marca('pinta-zona', {
    sitios: () => ZN.map(([x, y]) => ({ x, y, w: 44, h: 40 })), cara: (K, p, i, on) => K.t(ZN[i][0], ZN[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 176, nombre: (p, i) => ZN[i][2], fondo: K => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(70, 30, 'A', 'b ta') + K.t(270, 30, 'B', 'b tg'),
    sol: p => p.zonas, aviso(on, p) { const i = on.findIndex((x, k) => x !== p.zonas.includes(k)); return p.mira[i]; }, bien: p => p.ok, texto: p => p.zonas.map(i => ZN[i][2]).join('; '), pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('llena-zonas', {
    slots: () => [{ x: 102, y: 84, w: 50, h: 38 }, { x: 170, y: 84, w: 46, h: 38 }, { x: 238, y: 84, w: 50, h: 38 }, { x: 290, y: 146, w: 50, h: 34 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${ZN[i][2]}: ${m}`).join('; '), alto: () => 176, fondo: (K, p) => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(66, 28, p.A, 's ta') + K.t(274, 28, p.B, 's tg'),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.renglones('cuantos-conjunto', { w: 64, x: 284 });
  XG.frases('verdad-conjuntos');
  XG.ascensor('sube-conjunto', 60, 1, neutro);
  // Qué término vale lo pedido.  params { a, d (suma) | r (razón), meta, max }
  const term = (p, n) => (p.r ? p.a * p.r ** (n - 1) : p.a + p.d * (n - 1)), cual = p => { let n = 1; while (n < p.max && Math.abs(term(p, n) - p.meta) > 1e-9) n++; return n; };
  XG.figura('que-termino', {
    ini: () => ({ n: 1 }), alto: () => 176, ms: 900, pie: 'Mueve el lugar.', manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'lugar' }], ok: (v, p) => Math.abs(term(p, v.n) - p.meta) < 1e-9, sol: p => ({ n: cual(p) }), texto: p => `el lugar ${cual(p)}`,
    dib(v, K, p, f) { const n = Math.round(v.n); return [1, 2, 3].map(i => K.r(28 + (i - 1) * 62, 30, 54, 38, 'fa', 5) + K.t(55 + (i - 1) * 62, 55, N(term(p, i)), 'b')).join('') + K.t(224, 55, '…', 'b') + K.r(246, 30, 66, 38, 'ff', 5) + K.t(279, 55, p.meta, 'b') + K.t(279, 84, `lugar ${n}`, 's tm') + K.f(f, K.t(170, 110, `en el lugar ${n} está ${N(term(p, n))}`, 's')); },
    aviso(v, p) { return `En el lugar ${v.n} está ${N(term(p, v.n))}.`; }, bien: (v, p) => `En el lugar ${v.n} está ${p.meta}.`,
  });
  XG.renglones('suma-o-multiplica', { w: 108, x: 272 });
  XG.renglones('se-acerca-a', { w: 76, x: 280 });
  XG.renglones('lugar-lejano', { w: 76, x: 280 });
  XG.frases('tiene-limite');
  // Cuántas mitades hasta que falte a lo sumo 1/tope.  params { tope, max }
  XG.figura('mitades-faltan', {
    ini: () => ({ n: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve cuántos pasos.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'pasos' }], ok: (v, p) => v.n === Math.ceil(Math.log2(p.tope)), sol: p => ({ n: Math.ceil(Math.log2(p.tope)) }), texto: p => `${Math.ceil(Math.log2(p.tope))} pasos`,
    dib(v, K, p, f) { const n = Math.round(v.n); return K.l(30, 60, 310, 60, 'lm') + K.t(30, 84, '0', 's') + K.t(310, 84, 'meta', 's') + [1, 2, 3].map(i => K.c(30 + 280 * (1 - 0.5 ** i), 60, 4, 'fa')).join('') + K.f(f, K.r(30, 54, 280 * (1 - 0.5 ** n), 12, 'fg', 2) + K.t(170, 110, n ? `falta 1/${2 ** n}` : 'falta todo', 'b')); },
    aviso: (v, p) => (2 ** v.n < p.tope ? `Con ${v.n} todavía falta ${v.n ? `1/${2 ** v.n}` : 'todo'}.` : 'Ya alcanzaba con menos pasos.'), bien: (v) => `Falta 1/${2 ** v.n}.`,
  });
  XG.ascensor('sube-sucesion', 100, 2, neutro);

  // ======================================================================================== Ciencia y Sociedad
  XG.renglones('riesgo-grupos', { w: 84, x: 278 });
  XG.renglones('solida-o-no', { w: 100, x: 276 });
  XG.frases('buena-evidencia');
  // Huella: cuántos para compensar.  params { gasta, cada, max, et, u }
  XG.figura('compensa-justo', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve la cantidad.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => v.n * p.cada === p.gasta, sol: p => ({ n: p.gasta / p.cada }), texto: p => `${p.gasta / p.cada} ${p.et}`,
    dib(v, K, p, f) { const u = 270 / (p.max * p.cada), n = Math.round(v.n), w = p.cada * u; return K.r(30, 22, p.gasta * u, 26, 'ff', 2) + K.t(34, 40, `${p.gasta} ${p.u}`, 's', 'start') + Array.from({ length: n }, (_, i) => K.r(30 + i * (f ? w : 5), 58, f ? Math.max(2, w - 1) : 4, 26, 'fa', 1)).join('') + K.f(f, K.t(170, 104, `${n} · ${p.cada} = ${n * p.cada} ${p.u}`, 'b')); },
    aviso: (v, p) => (v.n * p.cada < p.gasta ? 'No alcanza.' : 'Sobra: se puede con menos.'), bien: (v, p) => `${v.n} por ${p.cada}: ${p.gasta} ${p.u}.`,
  });
  XG.ascensor('sube-evidencia', 100, 2, neutro);
})();
;
//#archivo js/games/conjuntos-escena.js
// Ejercicios de «Conjuntos» (pu-cj-1 y pu-cj-2) con las escenas de la explicación: los círculos y sus zonas, y las barras que se solapan.
// Armazones en figura-kit, logica-kit, conteo-escena (XG.cuenta, XG.ascensor) y proposiciones-escena (XG.renglones, XG.frases).
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó: algo se contó dos veces o de sobra.', 'Le faltó: algo quedó sin contar.'];
  // Dos círculos: a = solo A, i = los dos, b = solo B, o = afuera.  Centro (x, y), radio r, separados d a cada lado.
  const zona = (k, x, y, r, d) => { const h = Math.sqrt(r * r - d * d), u = y - h, v = y + h, A = `A${r} ${r} 0`; return k === 'a' ? `M${x} ${u} ${A} 1 0 ${x} ${v} ${A} 0 1 ${x} ${u} Z` : k === 'i' ? `M${x} ${u} ${A} 0 0 ${x} ${v} ${A} 0 0 ${x} ${u} Z` : `M${x} ${u} ${A} 1 1 ${x} ${v} ${A} 0 0 ${x} ${u} Z`; };
  const pz = (k, cls, ...g) => `<path class="xf ${cls}" d="${zona(k, ...g)}"/>`;
  const mini = (K, ks, x, y) => K.r(x - 62, y - 30, 124, 60, ks.includes('o') ? 'fa' : 'fc', 6) + ['a', 'i', 'b'].map(k => pz(k, ks.includes(k) ? 'fa' : 'fop', x, y, 23, 13)).join('') + K.c(x - 13, y, 23, 'fn') + K.c(x + 13, y, 23, 'fn') + K.t(x - 50, y - 14, 'A', 's') + K.t(x + 50, y - 14, 'B', 's');
  const venn = K => K.r(16, 8, 308, 168, 'fc', 10) + K.c(130, 92, 66, 'fa') + K.c(210, 92, 66, 'fg');

  // ----------------------------------------------------------------------------------------------------- pu-cj-1 · operaciones y Venn
  const DON = (x, y) => { if (x < 16 || x > 324 || y < 8 || y > 176) return -1; const a = Math.hypot(x - 130, y - 92) <= 66, b = Math.hypot(x - 210, y - 92) <= 66; return a && b ? 1 : a ? 0 : b ? 2 : 3; };
  const SITIO = [[[92, 68], [92, 112]], [[170, 70], [170, 114]], [[248, 68], [248, 112]], [[46, 152], [294, 152]]], NZ = ['solo en A', 'en los dos', 'solo en B', 'afuera'];
  XG.figura('ubica-cada', {
    ini: p => Object.assign({}, ...p.els.map((_, i) => ({ [`x${i}`]: 50 + i * 60, [`y${i}`]: 206 }))),
    manijas: p => p.els.map((e, i) => ({ k: [`x${i}`, `y${i}`], min: [20, 16], max: [320, 206], paso: 2, rot: () => e.t, en: v => [v[`x${i}`], v[`y${i}`]], de: (x, y) => [x, y] })),
    ok: (v, p) => p.els.every((e, i) => DON(v[`x${i}`], v[`y${i}`]) === e.z),
    sol: p => { const n = [0, 0, 0, 0]; return Object.assign({}, ...p.els.map((e, i) => { const [x, y] = SITIO[e.z][n[e.z]++]; return { [`x${i}`]: x, [`y${i}`]: y }; })); },
    texto: p => p.els.map(e => `${e.t} ${NZ[e.z]}`).join('; '), alto: () => 226, ms: 500, pie: 'Arrastra cada número a su zona.',
    dib: (v, K, p, f) => venn(K) + K.t(60, 30, p.a, 's ta') + K.t(280, 30, p.b, 's tg') + (f ? p.els.map((e, i) => { const x = v[`x${i}`], y = v[`y${i}`]; return K.f(f, K.c(x, y, 16, DON(x, y) === e.z ? 'fo' : 'ff') + K.t(x, y + 5, e.t, 'b')); }).join('') : ''),
    aviso(v, p) { const f = p.els.find((e, i) => DON(v[`x${i}`], v[`y${i}`]) < 0); if (f) return `El ${f.t} quedó fuera del recuadro: todos van en alguna zona.`; const i = p.els.findIndex((e, k) => DON(v[`x${k}`], v[`y${k}`]) !== e.z); return `El ${p.els[i].t} quedó ${NZ[DON(v[`x${i}`], v[`y${i}`])]}: ${p.pr}`; }, bien: (v, p) => 'Cada número cayó en una sola zona.',
  });
  const ORD = ['o', 'a', 'i', 'b'], PZ = { o: [46, 152], a: [100, 92], i: [170, 92], b: [240, 92] };
  XG.marca('pinta-operacion', {
    sitios: () => ORD.map(k => ({ x: PZ[k][0], y: PZ[k][1], w: 36, h: 34 })), alto: () => 184, nombre: (p, i) => ['afuera', 'solo A', 'los dos', 'solo B'][i],
    cara: (K, p, i, on) => { const k = ORD[i]; return (k === 'o' ? K.r(16, 8, 308, 168, on ? 'fa' : 'fc', 10) : pz(k, 'fop', 170, 92, 66, 40) + pz(k, on ? 'fa' : 'fn', 170, 92, 66, 40)) + (k === 'b' ? K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') : '') + `<rect class="caja" x="${PZ[k][0] - 18}" y="${PZ[k][1] - 17}" width="36" height="34" rx="10"/>` + K.t(PZ[k][0], PZ[k][1] + 6, on ? '✓' : '·', 'b'); },   // la caja va encima: la zona la taparía
    sol: p => idx(4, i => p.zonas.includes(ORD[i])), aviso(on, p) { return p.mira[ORD[on.findIndex((x, i) => x !== p.zonas.includes(ORD[i]))]]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las zonas.',
  });
  XG.rotula('nombra-dibujo', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 88 + (i % 2) * 164, y: 84 + Math.floor(i / 2) * 100, w: 92, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 204, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.ks.map((ks, i) => mini(K, ks, 88 + (i % 2) * 164, 34 + Math.floor(i / 2) * 100)).join(''),
  });
  XG.cuenta('zonas-y-total', 66, K => K.c(150, 32, 30, 'fa') + K.c(190, 32, 30, 'fg') + K.t(112, 20, 'A', 's ta', 'end') + K.t(228, 20, 'B', 's tg', 'start'));
  XG.frases('ciertas-siempre');
  XG.marca('elementos-de', {
    sitios: p => p.nums.map((_, i) => ({ x: 38 + (i % 5) * 66, y: 34 + Math.floor(i / 5) * 60, w: 56, h: 48 })), cara: (K, p, i) => K.t(38 + (i % 5) * 66, 41 + Math.floor(i / 5) * 60, p.nums[i], 'b'), alto: () => 128,
    sol: p => idx(p.nums.length, i => p.si(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.si(p.nums[k])); return i < 0 ? 'Falta otro: recorre los de A uno por uno.' : !p.A.includes(p.nums[i]) ? `El ${p.nums[i]} no está en A, y de A se parte.` : `El ${p.nums[i]} está en A, pero es de los que se quitan.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.si).join(', '), pie: 'Toca los elementos que quedan.',
  });
  XG.frases('misma-zona');
  XG.ascensor('sube-union', 40, 1, neutro);

  // -------------------------------------------------------------------------------------------------------------- pu-cj-2 · encuestas
  XG.rotula('llena-encuesta', {
    slots: () => [{ x: 98, y: 92, w: 46 }, { x: 170, y: 92, w: 44 }, { x: 242, y: 92, w: 46 }, { x: 46, y: 154, w: 46, h: 34 }].map(s => ({ h: 40, ...s })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 184, fondo: (K, p) => venn(K) + K.t(60, 28, p.a, 's ta') + K.t(280, 28, p.b, 's tg'),
    aviso: (q, p) => { const i = [1, 0, 2, 3].find(k => q[k][0] !== p.metas[k]); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,   // se llena desde el centro
  });
  XG.figura('corre-solape', {
    ini: () => ({ s: 0 }), manijas: p => [{ k: 's', min: 0, max: p.b, paso: 1, rot: v => R(v.s), en: v => [24 + (p.a + p.b - v.s) * 290 / (p.a + p.b), 118], de: x => p.a + p.b - (x - 24) * (p.a + p.b) / 290 }], ok: (v, p) => p.a + p.b - v.s + p.n === p.T, sol: p => ({ s: p.a + p.b + p.n - p.T }), texto: p => `${p.a + p.b + p.n - p.T}`, alto: () => 168, ms: 900, pie: 'Corre la barra de abajo: la ficha dice cuántos se solapan.',
    dib(v, K, p, f) { const u = 290 / (p.a + p.b), xb = 24 + (p.a - v.s) * u; return K.r(24, 40, p.a * u, 34, 'fa') + K.t(30, 62, `${p.na}: ${p.a}`, 's', 'start') + K.r(xb, 84, p.b * u, 34, 'fg') + K.t(xb + 8, 106, `${p.nb}: ${p.b}`, 's', 'start') + (v.s > 0.3 ? K.r(xb, 40, v.s * u, 78, 'ff d') : '') + K.f(f, K.l(24 + (p.T - p.n) * u, 26, 24 + (p.T - p.n) * u, 128, 'lo gr') + K.t(24 + (p.T - p.n) * u, 20, `${p.T - p.n} hacen alguna`, 's')); },
    aviso: (v, p) => `Así harían algo ${p.a + p.b - v.s}, y con los ${p.n} que no hacen ninguna serían ${p.a + p.b - v.s + p.n} personas.`, bien: (v, p) => `${p.a} + ${p.b} − ${v.s} = ${p.T - p.n}.`,
  });
  const C3 = [[138, 66], [202, 66], [170, 120]], tres = (K, p) => K.c(...C3[0], 54, 'fa') + K.c(...C3[1], 54, 'fg') + K.c(...C3[2], 54, 'ff') + K.t(76, 22, p.e[0], 's ta', 'end') + K.t(264, 22, p.e[1], 's tg', 'start') + K.t(232, 164, p.e[2], 's tf', 'start');
  const Z3 = [[170, 46], [133, 102], [207, 102], [104, 54], [236, 54], [170, 152], [170, 80], [40, 140]];
  XG.rotula('tres-circulos', {
    slots: () => Z3.slice(0, 6).map(([x, y]) => ({ x, y, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 178, fondo: (K, p) => tres(K, p) + K.t(170, 87, p.c, 'b'), aviso: avisa, bien: p => p.ok,
  });
  XG.marca('pinta-tres', {
    sitios: () => Z3.map(([x, y]) => ({ x, y, w: 32, h: 30 })), cara: (K, p, i, on) => K.t(Z3[i][0], Z3[i][1] + 6, on ? '✓' : '·', 'b'), alto: () => 180, nombre: (p, i) => ['A y B', 'A y C', 'B y C', 'solo A', 'solo B', 'solo C', 'los tres', 'ninguno'][i], fondo: (K, p) => tres(K, p),
    sol: p => p.zonas, aviso(on, p) { return p.mira[on.findIndex((x, i) => x !== p.zonas.includes(i))]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('lee-encuesta', {
    slots: p => p.metas.map((_, i) => ({ x: 306, y: 26 + i * 48, w: 52, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '), alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.r(4, 34, 156, 130, 'fc', 8) + K.c(62, 94, 42, 'fa') + K.c(102, 94, 42, 'fg') + K.t(24, 52, 'A', 's ta') + K.t(140, 52, 'B', 's tg') + [[40, 94], [82, 94], [124, 94], [24, 152]].map(([x, y], i) => K.t(x, y + (i < 3 ? 6 : 0), p.z[i], 'b')).join('') + p.et.map((t, i) => K.t(274, 31 + i * 48, t, 's', 'end')).join(''),
  });
  XG.cuenta('desde-los-totales', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.cuenta('porciento-comun', 62, (K, p) => K.c(150, 30, 28, 'fa') + K.c(190, 30, 28, 'fg') + K.t(112, 35, p.a, 's ta', 'end') + K.t(228, 35, p.b, 's tg', 'start'));
  XG.ascensor('sube-encuesta', 60, 1, neutro);
})();
;
//#archivo js/games/numeros-escena.js
// Ejercicios de «Teoría de números» (pu-nu-1 a pu-nu-3) con las escenas de la explicación: el árbol de primos, los criterios, los saltos que
// coinciden, las baldosas y los residuos. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const divisor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return 0; }, primo = n => n > 1 && !divisor(n);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a hacer la cuenta.', 'Le faltó. Vuelve a hacer la cuenta.'];
  const G3 = i => [62 + (i % 3) * 108, 34 + Math.floor(i / 3) * 60], G5 = i => [38 + (i % 5) * 66, 34 + Math.floor(i / 5) * 60];

  // ------------------------------------------------------------------------------------------------- pu-nu-1 · primos y divisibilidad
  XG.marca('toca-primos', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 92, h: 48 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 7, p.nums[i], 'b'), alto: () => 128, sol: p => idx(p.nums.length, i => primo(p.nums[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !primo(p.nums[k])), n = p.nums[i]; return i < 0 ? 'Falta otro que solo se acomoda en una fila.' : n === 1 ? 'El 1 tiene un solo divisor: no es primo.' : `El ${n} se acomoda en filas: ${divisor(n)} · ${n / divisor(n)}.`; }, bien: p => p.ok, texto: p => p.nums.filter(primo).join(', '), pie: 'Toca todos los primos.',
  });
  XG.rotula('arbol-primos', {
    slots: () => [[84, 58], [178, 58], [132, 108], [226, 108], [180, 158], [274, 158]].map(([x, y]) => ({ x, y, w: 48, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.filter((_, i) => i !== 1 && i !== 3).join(' · '), alto: () => 180, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(131, 26, p.n, 'B ta') + [[131, 30, 58], [178, 76, 108], [226, 126, 158]].map(([x, a, y]) => K.l(x - 8, a, x - 38, y - 20, 'lm') + K.l(x + 8, a, x + 38, y - 20, 'lm')).join(''),
  });
  XG.cuenta('opciones-divisor', 56, (K, p) => K.t(170, 38, p.s, 'B ta'));
  XG.marca('cifra-que-falta', {
    sitios: () => Array.from({ length: 10 }, (_, i) => ({ x: G5(i)[0], y: G5(i)[1] + 40, w: 56, h: 44 })), cara: (K, p, i) => K.t(G5(i)[0], G5(i)[1] + 46, i, 'b'), alto: () => 162, fondo: (K, p) => K.t(170, 30, `${p.a} _`, 'B ta'), nombre: (p, i) => `cifra ${i}`,
    sol: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0), aviso(on, p) { const n = d => p.a.replace(/\D/g, '') * 10 + d, i = on.findIndex((x, d) => x && n(d) % p.by); return i < 0 ? 'Falta otra cifra que también sirve.' : i % 2 ? `Con ${i} queda impar.` : `Con ${i} las cifras suman ${cifras(n(i))}, que no es múltiplo de 3.`; }, bien: p => p.ok, texto: p => idx(10, d => (p.a.replace(/\D/g, '') * 10 + d) % p.by === 0).join(' y '), pie: 'Toca todas las cifras que sirven.',
  });
  const CX = j => 130 + j * 56, CY = i => 60 + i * 50;
  XG.marca('tabla-criterios', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((_, j) => ({ x: CX(j), y: CY(i), w: 48, h: 42 }))), cara: (K, p, k, on) => K.t(CX(k % p.c.length), CY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'), alto: p => CY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} entre ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(50, 22, 'entre', 's tm') + p.c.map((c, j) => K.t(CX(j), 24, c, 'b ta')).join('') + p.f.map((n, i) => K.t(84, CY(i) + 6, n, 'b', 'end')).join(''),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] % p.c[k % p.c.length] === 0), aviso(on, p) { const m = p.c.length, k = on.findIndex((x, k) => x !== (p.f[Math.floor(k / m)] % p.c[k % m] === 0)), n = p.f[Math.floor(k / m)], d = p.c[k % m]; return d === 3 || d === 9 ? `Las cifras de ${n} suman ${cifras(n)}: ¿es múltiplo de ${d}?` : d === 4 ? `Las dos últimas cifras de ${n} son ${String(n % 100).padStart(2, '0')}: ¿es múltiplo de 4?` : `Mira en qué termina ${n}.`; }, bien: p => p.ok, texto: p => p.f.map(n => `${n} entre ${p.c.filter(d => n % d === 0).join(', ')}`).join('; '), pie: 'Toca las casillas en las que la división es exacta.',
  });
  XG.frases('siempre-multiplo'); XG.frases('basta-con');
  XG.ascensor('sube-divisores', 40, 1, neutro);

  // ------------------------------------------------------------------------------------------------------------- pu-nu-2 · MCM y MCD
  XG.figura('saltos-cada-una', {
    ini: () => ({ x: 1, y: 1 }), manijas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.a}` }, { k: 'y', min: 1, max: p.max, paso: 1, et: `saltos de la que avanza ${p.b}` }], ok: (v, p) => { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return v.x * p.a === t && v.y * p.b === t; }, sol(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return { x: t / p.a, y: t / p.b }; }, texto(p) { for (let t = p.a; ; t += p.a) if (t % p.b === 0) return `${t / p.a} y ${t / p.b} saltos, en el ${t}`; }, alto: () => 206, ms: 1100, pie: 'Mueve los saltos de cada rana.',
    dib(v, K, p, f) { const M = Math.max(p.a, p.b) * p.max, X = t => 20 + t * 300 / M; return [[p.a, v.x, 40, 'la', 'fA', 'ta'], [p.b, v.y, 86, 'lg', 'fG', 'tg']].map(([m, n, y, l, c, tc]) => { let h = K.l(X(0), y, X(M), y, 'lm') + K.c(X(0), y, 5, c) + K.t(X(M), y - 24, `de ${m} en ${m}`, `s ${tc}`, 'end'), k = f * n; for (let i = 0; i < Math.floor(k + 1e-6); i++) h += `<path class="xl ${l}" d="M${K.n(X(i * m))} ${y} Q${K.n(X((i + 0.5) * m))} ${y - 20} ${K.n(X((i + 1) * m))} ${y}"/>`; return h + (f >= 1 ? K.c(X(R(n) * m), y, 5, c) + K.t(X(R(n) * m), y + 18, R(n) * m, 's') : ''); }).join(''); },
    aviso: (v, p) => (v.x * p.a === v.y * p.b ? `Coinciden en el ${v.x * p.a}, pero ya habían coincidido antes.` : `Una llega al ${v.x * p.a} y la otra al ${v.y * p.b}: no es el mismo lugar.`), bien: (v, p) => `Las dos llegan al ${v.x * p.a}, y antes no coinciden.`,
  });
  XG.cuenta('paquetes-iguales', 56, K => Array.from({ length: 9 }, (_, i) => K.r(30 + i * 32, 4, 24, 18, 'fa', 5) + K.c(42 + i * 32, 38, 9, 'fg')).join(''));
  XG.rotula('exponentes-mcd', {
    slots: () => [[150, 118], [214, 118], [150, 178], [214, 178]].map(([x, y]) => ({ x, y: y - 14, w: 36, h: 32 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 192, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(170, 28, p.n[0], 'b ta') + K.t(170, 60, p.n[1], 'b tg') + [['MCD =', 122, ''], ['MCM =', 182, p.r]].map(([t, y, r]) => K.t(96, y, t, 'b', 'end') + K.t(122, y, '2', 'b') + K.t(176, y, '·', 'b') + K.t(189, y, '3', 'b') + K.t(240, y, r, 'b', 'start')).join(''),
  });
  XG.renglones('cual-de-los-dos', { w: 60, x: 306 });
  XG.figura('baldosa-mayor', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'lado de la baldosa' }], ok: (v, p) => p.a % v.s === 0 && p.b % v.s === 0 && !idx(p.a + 1, d => d > v.s && p.a % d === 0 && p.b % d === 0).length, sol(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return { s: m }; }, texto(p) { let m = 1; for (let d = 1; d <= p.a; d++) if (p.a % d === 0 && p.b % d === 0) m = d; return `lado ${m}`; }, alto: () => 192, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) { const u = Math.min(260 / p.b, 112 / p.a), x0 = 170 - p.b * u / 2, y0 = 12, s = R(v.s), nx = Math.floor(p.b / s), ny = Math.floor(p.a / s); let h = K.r(x0, y0, p.b * u, p.a * u, f >= 1 && (p.a % s || p.b % s) ? 'ff' : 'fc', 0); const n = f ? Math.ceil(f * nx * ny) : 1; for (let i = 0; i < n; i++) h += K.r(x0 + (i % nx) * s * u, y0 + Math.floor(i / nx) * s * u, s * u, s * u, 'fa', 0); return h + K.t(x0 - 8, y0 + p.a * u / 2 + 5, p.a, 's', 'end') + K.t(170, y0 + p.a * u + 16, p.b, 's'); },
    aviso: (v, p) => (p.b % v.s ? `A lo largo sobran ${p.b % v.s}.` : p.a % v.s ? `A lo ancho sobran ${p.a % v.s}.` : 'Cabe exacta, pero hay otra más grande que también.'), bien: (v, p) => `${p.b / v.s} por ${p.a / v.s} baldosas, sin cortar ninguna.`,
  });
  XG.cuenta('producto-mcd', 56, (K, p) => K.t(170, 36, p.s, 'b ta'));
  XG.cuenta('hora-del-cruce', 60, (K, p) => [[110, p.a, 'fa'], [230, p.b, 'fg']].map(([x, t, c]) => K.r(x - 46, 10, 92, 34, c, 8) + K.c(x - 24, 46, 7, 'fk') + K.c(x + 24, 46, 7, 'fk') + K.t(x, 32, t, 's')).join(''));
  XG.ascensor('sube-mcm', 120, 2, neutro);

  // -------------------------------------------------------------------------------------- pu-nu-3 · paridad, residuos y última cifra
  XG.frases('siempre-par');
  XG.figura('dos-residuos', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número' }], ok: (v, p) => p.c.every(([d, r]) => v.n % d === r), sol(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return { n }; return null; }, texto(p) { for (let n = p.min; n <= p.max; n++) if (p.c.every(([d, r]) => n % d === r)) return `${n}`; return ''; }, alto: () => 182, ms: 900, pie: 'Mueve el número.',
    dib(v, K, p, f) { const n = R(v.n); return p.c.map(([d, r], k) => { const y = 14 + k * 58, q = Math.floor(n / d), g = Math.min(8, 300 / (n + q + 2)); let h = K.t(20, y, `en grupos de ${d}`, 's tm', 'start'), x = 24; for (let i = 0; i < n; i++) { if (f && i && i % d === 0) x += g * 0.9 * Math.min(1, f); h += K.c(x, y + 18, g * 0.4, f >= 1 && i >= q * d ? 'fF' : 'fA'); x += g; } return h + (f >= 1 ? K.t(320, y + 38, `sobran ${n % d}`, n % d === r ? 's to' : 's tf', 'end') : ''); }).join(''); },
    aviso: (v, p) => `El ${v.n} deja ${v.n % p.c[0][0]} entre ${p.c[0][0]} y ${v.n % p.c[1][0]} entre ${p.c[1][0]}.`, bien: (v, p) => `${v.n} cumple las dos condiciones.`,
  });
  XG.cuenta('opera-residuos', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.rotula('ciclo-ultima', {
    slots: p => p.metas.map((_, i) => ({ x: 84 + i * 56, y: 78, w: 48, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 112, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.et.map((t, i) => K.t(28 + i * 56, 36, t, 'b ta')).join('') + K.t(28, 84, p.a, 'b') + K.l(6, 48, 336, 48, 'lm'),
  });
  const DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], ang = k => 90 - k * 360 / 7;
  XG.figura('rueda-semana', {
    ini: p => ({ k: p.hoy }), manijas: () => [{ k: 'k', min: 0, max: 6, paso: 1, r: 12, en: v => { const a = ang(v.k) * Math.PI / 180; return [170 + 46 * Math.cos(a), 104 - 46 * Math.sin(a)]; }, de: (x, y) => { const g = Math.atan2(104 - y, x - 170) * 180 / Math.PI; return Math.round(((90 - g + 360) % 360) / (360 / 7)) % 7; } }], ok: (v, p) => v.k === (p.hoy + p.n) % 7, sol: p => ({ k: (p.hoy + p.n) % 7 }), texto: p => DIAS[(p.hoy + p.n) % 7], alto: () => 208, ms: 1300, pie: 'Gira la aguja hasta el día.',
    dib(v, K, p, f) { const k = R(v.k); return K.c(170, 104, 94, 'fc') + DIAS.map((d, i) => { const [x, y] = K.at(170, 104, 74, ang(i)); return K.c(x, y, 19, i === p.hoy ? 'fg' : f >= 1 && i === k ? (k === (p.hoy + p.n) % 7 ? 'fo' : 'ff') : 'fn') + K.t(x, y + 4, d, 's'); }).join('') + K.l(170, 104, ...K.at(170, 104, 46, ang(v.k)), 'la gr') + K.c(170, 104, 6, 'fA') + K.t(20, 20, 'hoy', 's tg', 'start') + K.c(12, 16, 5, 'fG'); },
    aviso: (v, p) => `De ${DIAS[p.hoy]} a ${DIAS[v.k]} se avanzan ${(v.k - p.hoy + 7) % 7} días, además de las semanas completas.`, bien: p => 'Las semanas completas no cambian el día: solo cuenta lo que sobra.',
  });
  XG.cuenta('ultima-por-partes', 50, (K, p) => K.t(170, 34, p.s, 'B ta'));
  XG.cuenta('arma-dividendo', 50, (K, p) => K.t(170, 34, p.s, 'b ta'));
  XG.ascensor('sube-sobrante', 30, 1, neutro);
})();
;
//#archivo js/games/icf-cuentas-escena.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): lo anterior a «Operar sin Miedo».
// Valor posicional, las cuatro operaciones por partes y múltiplos, divisores y primos. Ninguno dice el resultado mientras se
// responde; al comprobar, la escena ejecuta lo que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js.
//   mc-bloques       params { c, d, u, et, metas, fichas, mira, ok }            (XG.cuenta: bloques de cien, de diez y sueltos)
//   mc-ruedas        params { meta, frase, n }                                  v { m?, c, d, u }
//   mc-ubica         params { min, max, paso, rotulos, meta }                   v { x }
//   mc-redondea      params { n, a, min, max }                                  v { r }  el redondeo de n a la unidad a
//   mc-canjea        params { c, d, u }                                         v { a, b }  canjes de unidades y de decenas
//   mc-vale          params { n, et, metas, fichas, mira, ok }                  (XG.renglones)
//   mc-mayores       params { ref, nums, ok }
//   mc-lanza-redondeo params { tiros: [{ q, n, a, lo, hi }] }
//   mc-areas         params { a, b, metas: [diez…, unidades, total], fichas, mira, ok }
//   mc-billetes      params { total, n }                                        v { d, u }  billetes de 10 y de 1 para cada uno
//   mc-resta         params { a, b, et, metas, fichas, mira, trampas?, ok }     (XG.cuenta)
//   mc-empaca        params { n, k, max, uno, paq }                             v { q }  paquetes llenos
//   mc-area-pedida   params { a, meta, max }                                    v { b }
//   mc-tabla         params { f, c, meta, ok }
//   mc-suma          params { a, b, metas: [llevaC, llevaD, C, D, U], fichas, mira, trampas?, ok }
//   mc-sube-reparto  params { tiros }                                           (XG.ascensor)
//   mc-rectangulos   params { n, anchos, ok }
//   mc-criba         params { nums, ok }
//   mc-cintas        params { a, b, max }                                       v { s }  largo del trozo
//   mc-primas        params { n, metas, fichas, ok }                            (en cualquier orden)
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const miles = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const primo = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ====================================================================================== 1 · valor posicional
  // Bloques: placas de 100 (10 × 10), barras de 10 y cubitos sueltos.
  XG.cuenta('mc-bloques', 70, (K, p) => {
    let h = '';
    for (let i = 0; i < p.c; i++) { const x = 12 + i * 50; h += K.r(x, 12, 44, 44, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 4.4, 12, x + j * 4.4, 56, 'lr') + K.l(x, 12 + j * 4.4, x + 44, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.d; i++) { const x = 172 + i * 10; h += K.r(x, 12, 7, 44, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 12 + j * 4.4, x + 7, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.u; i++) h += K.r(272 + (i % 4) * 15, 14 + Math.floor(i / 4) * 15, 10, 10, 'ff', 1);
    return h;
  });

  // Ruedas de cifras: en cada columna se sube o baja la perilla de 0 a 9.
  const COL = ['m', 'c', 'd', 'u'], NOM = { m: 'millar', c: 'centena', d: 'decena', u: 'unidad' }, PLU = { m: 'miles', c: 'centenas', d: 'decenas', u: 'unidades' };
  const POT = { m: 1000, c: 100, d: 10, u: 1 };
  const cols = p => COL.slice(4 - p.n), RX = (p, i) => 170 + (i - (p.n - 1) / 2) * 76, RY = v => 198 - v * 13.4;
  const valor = (v, p) => cols(p).reduce((s, k) => s + R(v[k]) * POT[k], 0);
  const digito = (n, k) => Math.floor(n / POT[k]) % 10;
  XG.figura('mc-ruedas', {
    ini: p => Object.fromEntries(cols(p).map(k => [k, 0])),
    manijas: p => cols(p).map((k, i) => ({ k, min: 0, max: 9, paso: 1, rot: v => String(R(v[k])), en: v => [RX(p, i), RY(v[k])], de: (x, y) => (198 - y) / 13.4 })),
    ok: (v, p) => valor(v, p) === p.meta, sol: p => Object.fromEntries(cols(p).map(k => [k, digito(p.meta, k)])),
    texto: p => `El número es ${miles(p.meta)}`, alto: () => 244, ms: 900, pie: 'Sube o baja cada perilla.',
    dib(v, K, p, f) {
      let h = '';
      cols(p).forEach((k, i) => {
        const x = RX(p, i);
        h += K.t(x, 16, NOM[k], 's tm') + K.l(x, RY(9), x, RY(0), 'lm');
        for (let d = 0; d <= 9; d++) h += K.l(x - 4, RY(d), x + 4, RY(d), 'lm');
        h += K.t(x - 24, RY(9) + 4, '9', 's tm') + K.t(x - 24, RY(0) + 4, '0', 's tm') + K.r(x - 22, 24, 44, 34, 'fc', 8) + K.t(x, 49, R(v[k]), 'B');
      });
      return h + K.f(f, K.t(170, 232, `se formó ${miles(valor(v, p))}`, valor(v, p) === p.meta ? 'to' : 'tg'));
    },
    lee: (v, p) => `$\\text{se formó ${miles(valor(v, p))}}$`,
    aviso: (v, p) => { const k = cols(p).find(q => R(v[q]) !== digito(p.meta, q)) || cols(p)[0]; return `Revisa las ${PLU[k]}: ¿cuántas dice la frase? Si no las nombra, ahí va un 0.`; },
    bien: (v, p) => `${miles(p.meta)}: ${cols(p).map(k => `${digito(p.meta, k)} en ${PLU[k]}`).join(', ')}.`,
  });

  // Ubicar un número en una recta que solo tiene escritos algunos rótulos.
  const UX = (n, p) => 26 + (n - p.min) / (p.max - p.min) * 288;
  XG.figura('mc-ubica', {
    ini: p => ({ x: p.min }), manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, r: 12, en: v => [UX(v.x, p), 96], de: x => p.min + (x - 26) / 288 * (p.max - p.min) }],
    ok: (v, p) => R(v.x) === p.meta, sol: p => ({ x: p.meta }), texto: p => `${miles(p.meta)} queda ${(p.meta - p.min) / p.paso} rayitas después de ${miles(p.min)}`, alto: () => 168, ms: 1100, pie: 'Arrastra el punto por la recta.',
    dib(v, K, p, f) {
      let h = K.t(170, 28, `Ubica el ${miles(p.meta)}`, 'ta') + K.l(18, 96, 322, 96, 'lm');
      for (let n = p.min; n <= p.max; n += p.paso) { const g = p.rotulos.includes(n); h += K.l(UX(n, p), 96 - (g ? 9 : 5), UX(n, p), 96 + (g ? 9 : 5), g ? '' : 'lm') + (g ? K.t(UX(n, p), 126, miles(n), 's') : ''); }
      if (f > 0) { const x = p.min + (v.x - p.min) * f; h += K.l(UX(p.min, p), 66, UX(x, p), 66, 'la gr'); }
      return h + K.f(2 * f - 1, K.t(Math.max(40, Math.min(300, UX(v.x, p))), 56, miles(v.x), R(v.x) === p.meta ? 'to' : 'tg')) + K.t(170, 154, `cada rayita vale lo mismo`, 's tm');
    },
    aviso: (v, p) => (v.x > p.meta ? 'Quedaste a la derecha. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.' : 'Quedaste a la izquierda. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.'),
    bien: (v, p) => `Cada rayita vale ${miles(p.paso)}: ${miles(p.meta)} está en su sitio.`,
  });

  // Redondear: entre qué dos marcas grandes está el número y cuál queda más cerca.
  const redondeo = p => R(p.n / p.a) * p.a, RDX = (n, p) => 34 + (n - p.min) / (p.max - p.min) * 272;
  XG.figura('mc-redondea', {
    ini: p => ({ r: p.min }), manijas: p => [{ k: 'r', min: p.min, max: p.max, paso: p.a, r: 12, en: v => [RDX(v.r, p), 152], de: x => p.min + (x - 34) / 272 * (p.max - p.min) }],
    ok: (v, p) => R(v.r) === redondeo(p), sol: p => ({ r: redondeo(p) }), texto: p => `${miles(p.n)} se redondea a ${miles(redondeo(p))}`, alto: () => 196, ms: 1200, pie: 'Arrastra el punto de abajo hasta la marca grande.',
    dib(v, K, p, f) {
      const y = 110, lo = Math.floor(p.n / p.a) * p.a, hi = lo + p.a, xn = RDX(p.n, p);
      let h = K.l(26, y, 314, y, 'lm');
      for (let n = p.min; n <= p.max + 1e-9; n += p.a / 10) h += K.l(RDX(n, p), y - 3, RDX(n, p), y + 3, 'ls');
      for (let n = p.min; n <= p.max; n += p.a) h += K.l(RDX(n, p), y - 8, RDX(n, p), y + 8) + K.t(RDX(n, p), y + 26, miles(n), 's');
      h += K.l(xn, 40, xn, y, 'lg') + K.c(xn, y, 4.5, 'fG') + K.t(Math.max(36, Math.min(304, xn)), 30, miles(p.n), 'tg');
      if (f > 0) h += K.l(RDX(lo, p), 66, RDX(lo, p) + (xn - RDX(lo, p)) * f, 66, 'la gr') + K.l(RDX(hi, p), 80, RDX(hi, p) - (RDX(hi, p) - xn) * f, 80, 'lf gr');
      return h + K.f(2 * f - 1, K.t(Math.max(60, RDX(lo, p) - 4), 60, `a ${p.n - lo}`, 's ta') + K.t(Math.min(290, RDX(hi, p) + 4), 74, `a ${hi - p.n}`, 's tf')) + K.t(170, 188, 'tu redondeo', 's tm');
    },
    aviso: (v, p) => { const lo = Math.floor(p.n / p.a) * p.a; return v.r !== lo && v.r !== lo + p.a ? `El ${miles(v.r)} no es vecino de ${miles(p.n)}: mira entre qué dos marcas grandes está.` : `De ${miles(p.n)} a ${miles(v.r)} hay ${Math.abs(p.n - v.r)}: la otra vecina queda más cerca.`; },
    bien: (v, p) => `${miles(p.n)} queda a ${Math.abs(p.n - redondeo(p))} de ${miles(redondeo(p))}: es su marca más cercana.`,
  });

  // Canjear: diez unidades por una decena y diez decenas por una centena.
  const queda = (v, p) => [p.c + R(v.b), p.d + R(v.a) - 10 * R(v.b), p.u - 10 * R(v.a)];
  XG.figura('mc-canjea', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 3, paso: 1, et: '10 unidades → 1 decena' }, { k: 'b', min: 0, max: 3, paso: 1, et: '10 decenas → 1 centena' }],
    ok: (v, p) => { const [, d, u] = queda(v, p); return d >= 0 && u >= 0 && d <= 9 && u <= 9; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), [c, d, u] = queda({ a, b }, p); return `${c} centenas, ${d} decenas y ${u} unidades: ${miles(100 * c + 10 * d + u)}`; },
    alto: () => 246, ms: 900, pie: 'Mueve los canjes hasta que ninguna columna pase de 9.',
    dib(v, K, p, f) {
      const q = queda(v, p);
      let h = '';
      ['centenas', 'decenas', 'unidades'].forEach((t, i) => {
        const x = 8 + i * 110;
        h += K.t(x + 52, 15, f >= 1 ? `${t}: ${q[i]}` : t, 's tm') + K.r(x, 22, 104, 108, 'fc', 8);
        for (let k = 0; k < q[i]; k++) h += K.c(x + 14 + (k % 5) * 19, 36 + Math.floor(k / 5) * 19, 7.5, ['fa', 'fg', 'ff'][i]);
      });
      return h;
    },
    aviso: (v, p) => (queda(v, p).some(x => x < 0) ? 'No hay suficientes piezas para tantos canjes: baja uno.' : queda(v, p)[2] > 9 ? 'En las unidades quedan 10 o más: junta otras 10 y cámbialas por una decena.' : 'En las decenas quedan 10 o más: 10 decenas hacen una centena.'),
    bien: (v, p) => { const [c, d, u] = queda(v, p); return `Quedan ${c}, ${d} y ${u}: el número es ${miles(100 * c + 10 * d + u)}.`; },
  });

  XG.renglones('mc-vale', { w: 120, x: 250, y0: 78, fondo: (K, p) => K.t(170, 34, p.n, 'B ta') });

  const G3 = i => [62 + (i % 3) * 108, 62 + Math.floor(i / 3) * 56];
  XG.marca('mc-mayores', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 96, h: 46 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 6, miles(p.nums[i]), 'b'), alto: p => 34 + Math.ceil(p.nums.length / 3) * 56,
    fondo: (K, p) => K.t(170, 24, `¿Cuáles pasan de ${miles(p.ref)}?`, 'ta'), sol: p => idx(p.nums.length, i => p.nums[i] > p.ref), nombre: (p, i) => miles(p.nums[i]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.nums[k] <= p.ref); return i < 0 ? 'Falta otro mayor: cuenta primero las cifras y luego compara de izquierda a derecha.' : `El ${miles(p.nums[i])} no pasa de ${miles(p.ref)}: compáralos cifra por cifra desde la izquierda.`; },
    bien: p => p.ok, texto: p => p.nums.filter(n => n > p.ref).map(miles).join('; '), pie: 'Toca todos los números mayores.',
  });

  // En movimiento: la bola salta desde el comienzo de la recta hasta el redondeo.
  XG.tiros('mc-lanza-redondeo', {
    perilla: t => ({ et: 'redondeo', min: 0, max: (t.hi - t.lo) / t.a, cara: v => t.lo + v * t.a, lee: v => miles(t.lo + v * t.a) }), meta: t => (R(t.n / t.a) * t.a - t.lo) / t.a, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const X = n => 28 + (n - t.lo) / (t.hi - t.lo) * 284, y = 104, meta = R(t.n / t.a) * t.a;
      let h = K.l(18, y, 322, y, 'lm');
      for (let n = t.lo; n <= t.hi; n += t.a) h += K.l(X(n), y - 6, X(n), y + 6) + K.t(X(n), y + 24, miles(n), 's tm');
      h += K.l(X(t.n), 30, X(t.n), y, 'lg d') + K.c(X(t.n), y, 4, 'fG') + K.t(Math.max(32, Math.min(308, X(t.n))), 22, miles(t.n), 'tg');
      if (v == null) return h + K.c(X(t.lo), y - 9, 8, 'fA');
      const fin = t.lo + v * t.a, x = t.lo + (fin - t.lo) * f;
      return h + K.c(X(x), y - 9 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (fin === meta ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const x = t.lo + v * t.a, d = Math.abs(t.n - x); return d * 2 === t.a ? 'Justo en la mitad se redondea hacia arriba.' : `De ${miles(t.n)} a ${miles(x)} hay ${d}: hay una marca más cercana.`; },
    cuenta: t => `$${t.n} \\approx ${R(t.n / t.a) * t.a}$`, pie: 'Estira hasta el redondeo y suelta.',
  });

  // ====================================================================================== 2 · operar por partes
  // El rectángulo a × b partido en decenas y unidades de b: cada pedazo es un producto fácil.
  XG.rotula('mc-areas', {
    slots: () => [{ x: 132, y: 78, w: 84, h: 38 }, { x: 274, y: 78, w: 66, h: 38 }, { x: 214, y: 156, w: 96, h: 40 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}`, alto: () => 184,
    fondo: (K, p) => { const d = p.b - p.b % 10; return K.t(132, 22, d, 'ta') + K.t(274, 22, p.b % 10, 'tg') + K.t(18, 83, p.a, 'b') + K.r(36, 34, 192, 88, 'fa', 3) + K.r(232, 34, 84, 88, 'fg', 3) + K.t(158, 162, `${p.a} × ${p.b} =`, 'b', 'end'); },
    aviso: avisa, bien: p => p.ok,
  });

  // Repartir dinero: billetes de 10 mil y de mil; los de 10 que sobran se cambian.
  const rotos = (v, p) => Math.max(0, Math.ceil((p.n * R(v.u) - p.total % 10) / 10));
  XG.figura('mc-billetes', {
    ini: () => ({ d: 0, u: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: 5, paso: 1, et: 'billetes de 10 mil a cada uno' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'billetes de mil a cada uno' }],
    ok: (v, p) => p.n * (10 * v.d + v.u) === p.total, sol: p => { const c = p.total / p.n; return { d: Math.floor(c / 10), u: c % 10 }; },
    texto: p => `$${p.total} \\div ${p.n} = ${p.total / p.n}$`, alto: () => 262, ms: 900, pie: 'Reparte con las dos perillas hasta que no sobre nada.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), k = rotos(v, p), diez = Math.max(0, Math.floor(p.total / 10) - p.n * d - k), uno = Math.max(0, p.total % 10 + 10 * k - p.n * u);
      let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
      for (let i = 0; i < diez; i++) h += K.r(14 + i * 22, 22, 19, 18, 'fa', 3) + K.t(23.5 + i * 22, 35, '10', 's');
      for (let i = 0; i < uno; i++) h += K.r(14 + diez * 22 + 8 + i * 12, 22, 10, 18, 'fg', 2);
      if (!diez && !uno) h += K.t(170, 35, 'no sobra nada', 's to');
      const w = 320 / p.n;
      for (let j = 0; j < p.n; j++) {
        const x = 10 + j * w;
        h += K.r(x + 3, 50, w - 6, 94, 'fc', 8) + K.c(x + w / 2, 60, 6, 'fk');
        for (let i = 0; i < d; i++) h += K.r(x + 10, 71 + i * 14, 24, 11, 'fa', 2);
        for (let i = 0; i < u; i++) h += K.r(x + w - 38 + (i % 3) * 10, 71 + Math.floor(i / 3) * 14, 8, 11, 'fg', 1);
      }
      return h + K.f(f, K.t(170, 162, `a cada uno: ${10 * d + u} mil`, p.n * (10 * d + u) === p.total ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.n * (10 * v.d + v.u) > p.total ? `No alcanza: así se necesitan ${p.n * (10 * v.d + v.u)} mil y solo hay ${p.total}.` : `Falta repartir ${p.total - p.n * (10 * v.d + v.u)} mil. Un billete de 10 que sobre se cambia por 10 de mil.`),
    bien: (v, p) => `Cada uno recibe ${p.total / p.n} mil: ${p.n} × ${p.total / p.n} = ${p.total}.`,
  });

  // Restar prestando: las cuatro casillas de la cuenta en columna.
  XG.cuenta('mc-resta', 112, (K, p) => {
    const [a, b] = [String(p.a), String(p.b)];
    return K.t(150, 18, 'D', 's tm') + K.t(192, 18, 'U', 's tm') + K.t(150, 42, a[0], 'b') + K.t(192, 42, a[1], 'b') + K.t(112, 70, '−', 'b') + K.t(150, 70, b[0], 'b') + K.t(192, 70, b[1], 'b') + K.l(100, 80, 214, 80) +
      K.t(89, 106, 'tras prestar, arriba', 's ta') + K.t(251, 106, 'resultado', 's tg') + K.l(170, 94, 170, 112, 'lm');
  });

  // Empacar: se escoge cuántos paquetes llenos salen; lo que no cabe queda suelto.
  XG.figura('mc-empaca', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `número de ${p.paq}` }],
    ok: (v, p) => v.q === Math.floor(p.n / p.k), sol: p => ({ q: Math.floor(p.n / p.k) }), texto: p => `$${p.n} = ${p.k} \\cdot ${Math.floor(p.n / p.k)} + ${p.n % p.k}$`, alto: () => 226, ms: 900, pie: 'Mueve la cantidad de paquetes llenos.',
    dib(v, K, p, f) {
      const q = R(v.q), sueltos = Math.max(0, p.n - q * p.k), porFila = Math.ceil(p.k / 2);
      let h = '';
      for (let i = 0; i < q; i++) {
        const x = 12 + (i % 5) * 64, y = 8 + Math.floor(i / 5) * 40;
        h += K.r(x, y, 58, 34, 'fn', 6);
        for (let j = 0; j < p.k; j++) h += K.c(x + 29 + (j % porFila - (porFila - 1) / 2) * 12, y + 10 + Math.floor(j / porFila) * 14, 4.6, i * p.k + j < p.n ? 'fa' : 'fc d');
      }
      h += K.t(14, 102, f >= 1 ? `paquetes: ${q}; sin empacar: ${sueltos}` : 'sin empacar', f >= 1 ? (q === Math.floor(p.n / p.k) ? 'to' : 'tg') : 's tm', 'start');
      for (let i = 0; i < sueltos; i++) h += K.c(18 + (i % 16) * 20, 114 + Math.floor(i / 16) * 13, 4.6, 'fg');
      return h;
    },
    aviso: (v, p) => (v.q * p.k > p.n ? `No alcanza: ${v.q} ${p.paq} piden ${v.q * p.k} ${p.uno} y solo hay ${p.n}.` : `Quedan ${p.n - v.q * p.k} sin empacar: todavía alcanza para otro paquete.`),
    bien: (v, p) => `${v.q} ${p.paq} de ${p.k} son ${v.q * p.k} y sobran ${p.n - v.q * p.k}, menos de ${p.k}.`,
  });

  // El factor que falta: con las filas fijas, cuántas columnas dan el área pedida.
  XG.figura('mc-area-pedida', {
    ini: () => ({ b: 1 }), manijas: p => [{ k: 'b', min: 1, max: p.max, paso: 1, et: 'columnas' }],
    ok: (v, p) => p.a * v.b === p.meta, sol: p => ({ b: p.meta / p.a }), texto: p => `$${p.a} \\cdot ${p.meta / p.a} = ${p.meta}$`, alto: () => 214, ms: 900, pie: 'Mueve las columnas.',
    dib(v, K, p, f) {
      const b = R(v.b), s = Math.min(280 / p.max, 118 / p.a), x0 = 170 - p.max * s / 2;
      let h = K.t(170, 18, `${p.a} filas · la meta: ${p.meta} cuadritos`, 's ta');
      for (let i = 0; i < p.a; i++) for (let j = 0; j < p.max; j++) h += K.r(x0 + j * s + 1, 28 + i * s + 1, s - 2, s - 2, j < b ? (f >= 1 ? (p.a * b === p.meta ? 'fo' : 'ff') : 'fa') : 'fn d', 2);
      return h + K.f(f, K.t(170, 158, `${p.a} × ${b} = ${p.a * b}`, p.a * b === p.meta ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.a * v.b > p.meta ? `Así hay ${p.a * v.b} cuadritos: se pasa de ${p.meta}.` : `Así hay ${p.a * v.b} cuadritos: todavía no se llega a ${p.meta}.`),
    bien: (v, p) => `${p.a} × ${v.b} = ${p.meta}, y por eso ${p.meta} ÷ ${p.a} = ${v.b}.`,
  });

  // Un pedazo de las tablas: se tocan las casillas que dan el producto pedido.
  const TX = j => 100 + j * 50, TY = i => 66 + i * 46;
  XG.marca('mc-tabla', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((__, j) => ({ x: TX(j), y: TY(i), w: 44, h: 40 }))), cara: (K, p, k, on) => K.t(TX(k % p.c.length), TY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'),
    alto: p => TY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} por ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(48, 30, `da ${p.meta}`, 'ta') + p.c.map((c, j) => K.t(TX(j), 30, c, 'b tg')).join('') + p.f.map((n, i) => K.t(48, TY(i) + 6, n, 'b tg')).join('') + K.l(72, 14, 72, TY(p.f.length - 1) + 22, 'lm') + K.l(20, 40, 322, 40, 'lm'),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] * p.c[k % p.c.length] === p.meta),
    aviso(on, p) { const m = p.c.length, k = on.findIndex((x, i) => x && p.f[Math.floor(i / m)] * p.c[i % m] !== p.meta); if (k < 0) return 'Falta otra casilla: revisa fila por fila.'; const a = p.f[Math.floor(k / m)], b = p.c[k % m]; return `${a} × ${b} da ${a * b}, no ${p.meta}.`; },
    bien: p => p.ok, texto: p => p.f.flatMap(a => p.c.filter(b => a * b === p.meta).map(b => `${a} × ${b}`)).join('; '), pie: 'Cruza fila y columna: toca las casillas que dan ese número.',
  });

  // Sumar llevando: lo que se lleva arriba y las tres cifras del resultado.
  const SX = [130, 190, 250];
  XG.rotula('mc-suma', {
    slots: () => [{ x: 190, y: 26, w: 38, h: 34 }, { x: 130, y: 26, w: 38, h: 34 }, { x: 130, y: 164, w: 44, h: 38 }, { x: 190, y: 164, w: 44, h: 38 }, { x: 250, y: 164, w: 44, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 188, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(58, 31, 'se lleva', 's tm') + ['C', 'D', 'U'].map((t, i) => K.t(SX[i], 62, t, 's tm') + K.t(SX[i], 92, String(p.a)[i], 'b') + K.t(SX[i], 120, String(p.b)[i], 'b')).join('') + K.t(78, 120, '+', 'b') + K.l(64, 134, 278, 134),
  });

  XG.ascensor('mc-sube-reparto', 14, 1, ['Subió de más: haz la multiplicación para comprobar y verás que se pasa.', 'Le faltó: comprueba multiplicando; todavía queda por repartir.']);

  // ====================================================================================== 3 · múltiplos, divisores y primos
  const AX = i => [50 + (i % 4) * 80, 86 + Math.floor(i / 4) * 54];
  XG.marca('mc-rectangulos', {
    sitios: p => p.anchos.map((_, i) => ({ x: AX(i)[0], y: AX(i)[1], w: 70, h: 44 })), cara: (K, p, i) => K.t(AX(i)[0], AX(i)[1] + 6, `de a ${p.anchos[i]}`, 'b'), alto: p => 62 + Math.ceil(p.anchos.length / 4) * 54,
    fondo: (K, p) => K.t(170, 18, `${p.n} baldosas`, 'ta') + Array.from({ length: p.n }, (_, i) => { const f = Math.min(18, p.n - Math.floor(i / 18) * 18); return K.r(170 - f * 8.5 + (i % 18) * 17 + 1, 28 + Math.floor(i / 18) * 17, 15, 15, 'fa', 3); }).join(''),
    sol: p => idx(p.anchos.length, i => p.n % p.anchos[i] === 0), nombre: (p, i) => `filas de ${p.anchos[i]}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.n % p.anchos[k]); if (i < 0) return 'Falta otro ancho que también llena el rectángulo sin sobrar.'; const w = p.anchos[i]; return `De a ${w} salen filas completas: ${Math.floor(p.n / w)}. Quedan baldosas sueltas: ${p.n % w}.`; },
    bien: p => p.ok, texto: p => p.anchos.filter(w => p.n % w === 0).map(w => `${p.n / w} filas de ${w}`).join('; '), pie: 'Toca todos los anchos con los que se arma un rectángulo completo.',
  });

  const CXY = i => [38 + (i % 5) * 66, 60 + Math.floor(i / 5) * 48];
  XG.marca('mc-criba', {
    sitios: p => p.nums.map((_, i) => ({ x: CXY(i)[0], y: CXY(i)[1], w: 58, h: 40 })), cara: (K, p, i) => K.t(CXY(i)[0], CXY(i)[1] + 6, p.nums[i], 'b'), alto: p => 36 + Math.ceil(p.nums.length / 5) * 48,
    fondo: K => K.t(170, 22, 'Ya se tacharon las tablas del 2 y del 3', 's ta'), sol: p => idx(p.nums.length, i => !primo(p.nums[i])), nombre: (p, i) => `número ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && primo(p.nums[k]));
      if (i >= 0) return `El ${p.nums[i]} solo se divide exacto entre 1 y entre él mismo: es primo, se queda.`;
      return p.nums.some((n, k) => n === 1 && !on[k]) ? 'Piensa en el 1: ¿cuántos divisores tiene?' : 'Falta tachar uno: recorre las tablas del 5 y del 7.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => !primo(n)).join(', '), pie: 'Toca los que todavía hay que tachar para que queden solo primos.',
  });

  // Dos cintas que se cortan en trozos iguales, los más largos posibles.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.figura('mc-cintas', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'largo de cada trozo (cm)' }],
    ok: (v, p) => v.s === mcd(p.a, p.b), sol: p => ({ s: mcd(p.a, p.b) }), texto: p => `trozos de ${mcd(p.a, p.b)} cm`, alto: () => 208, ms: 1100, pie: 'Mueve el largo del trozo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 300 / Math.max(p.a, p.b);
      return [p.a, p.b].map((n, i) => {
        const y = 36 + i * 68, q = Math.floor(n / s), r = n % s;
        let h = K.t(20, y - 10, `cinta de ${n} cm`, 's tm', 'start');
        const hasta = f > 0 ? Math.ceil(f * q) : q;
        for (let j = 0; j < q; j++) h += K.r(20 + j * s * u + 0.8, y, s * u - 1.6, 26, j < hasta ? (i ? 'fg' : 'fa') : 'fc', 3);
        if (r) h += K.r(20 + q * s * u + 0.8, y, r * u - 1.6, 26, 'ff', 3);
        return h + K.f(2 * f - 1, K.t(320, y - 10, r ? `resto: ${r} cm` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end'));
      }).join('');
    },
    aviso: (v, p) => (p.a % v.s ? `En la cinta de ${p.a} cm queda un resto de ${p.a % v.s} cm.` : p.b % v.s ? `En la cinta de ${p.b} cm queda un resto de ${p.b % v.s} cm.` : 'Las dos quedan exactas, pero se pueden cortar trozos más largos.'),
    bien: (v, p) => `${v.s} cm: salen ${p.a / v.s} y ${p.b / v.s} trozos, sin sobrar nada.`,
  });

  // Armar un número solo con factores primos, en cualquier orden.
  const producto = l => l.reduce((a, x) => a * +x, 1);
  const PX = (p, i) => 170 + (i - (p.metas.length - 1) / 2) * 70;
  XG.rotula('mc-primas', {
    slots: p => p.metas.map((_, i) => ({ x: PX(p, i), y: 92, w: 50, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.n} = ${p.metas.join(' \\cdot ')}$`, alto: () => 124,
    fondo: (K, p) => K.t(170, 36, `${p.n} =`, 'B ta') + p.metas.slice(1).map((_, i) => K.t(PX(p, i) + 35, 99, '·', 'b')).join(''),
    juzga(q, p) {
      const v = q.map(l => l[0]);
      if (v.every(x => x != null && primo(+x)) && producto(v) === p.n) return v.map(() => true);
      const resto = [...p.metas];
      return v.map(x => { const i = resto.indexOf(x); if (i < 0) return false; resto.splice(i, 1); return true; });
    },
    aviso: (q, p) => { const v = q.map(l => l[0]), mala = v.find(x => !primo(+x)); return mala ? `El ${mala} no es primo: se puede partir en factores más pequeños.` : `Esas fichas multiplican ${producto(v)}, no ${p.n}.`; },
    bien: p => p.ok,
  });
})();
;
//#archivo js/games/icf-frecuencias-escena.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): variables y frecuencias, histogramas
// y líneas, escoger y comparar gráficas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que
// armó el estudiante. Va después de logica-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones).
//   fr-apila         params { datos, cats, max }                    v { c0, c1, … }  altura de cada columna
//   fr-cuantitativas params { casos: [{ t, si, no }], falta, ok }
//   fr-muestra       params { r, k, pc }                            v { n }          tamaño de la encuesta
//   fr-tabla         params { cab, filas: [[nombre, abs|null, rel|null]], metas, fichas, mira, ok }
//   fr-corta         params { nom: [3], k: [3] }                    v { a, b }       cortes de la barra del 100 %
//   fr-peldanos      params { et, val, f, max, cada }               v { c0, … }      acumulado de cada escalón
//   fr-acumulada     params { val, acu, et, metas, fichas, mira, ok }                (XG.renglones)
//   fr-tiro-parte    params { tiros: [{ q, f, n }] }
//   fr-intervalo     params { lo, hi, nums, uni, ok }
//   fr-histograma    params { datos, desde, ancho, n, max, uni }    v { c0, … }
//   fr-ancho         params { datos, anchos, meta, max, uni }       v { k }          cuál ancho de la lista
//   fr-linea         params { rot, nom, val, max }                  v { y0, … }
//   fr-corchete      params { rot, nom, val }                       v { a, b }       extremos del corchete
//   fr-lee-histo     params { h, desde, ancho, uni, et, metas, fichas, mira, ok }    (XG.cuenta)
//   fr-baja          params { rot, val, ok }
//   fr-tiro-cuantos  params { tiros: [{ q, h, a, b }] }             intervalos de 10 desde 0; se suman las barras a … b−1
//   fr-elige         params { et, metas, fichas, mira, ok }                          (XG.renglones)
//   fr-porcientos    params { grupos: [[nombre, k, n]], que, et, metas, fichas, mira, trampas?, ok }   (XG.cuenta)
//   fr-eje           params { paso, vals, metas, fichas, mira, ok }
//   fr-apilada       params { a: { nom, k }, b: { nom, k }, cats }  v { a1, b1, a2, b2 }
//   fr-sostiene      params { a: [personas, %], b: [personas, %], casos, falta, ok }
//   fr-pastel        params { nom: [3], k: [3] }                    v { a, b }       grados donde terminan el 1.º y el 2.º sector
//   fr-mismos        params { k: [3], figs: [{ tipo, v, si, no }], falta, ok }
//   fr-tiro-puntos   params { tiros: [{ q, a: [k, n], b: [k, n] }] }
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f), suma = l => l.reduce((a, b) => a + b, 0);
  const N = x => String(R(x * 10) / 10);
  const TONO = ['fa', 'fg', 'ff'];
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Piezas comunes: rayas con su número, una tabla en renglones y barras pegadas.
  const FR = {
    rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
    tabla: (K, filas, y0, x0, paso) => filas.map(([t, vs], r) => K.t(x0 - 28, y0 + r * 24, t, 's tm', 'end') + vs.map((v, i) => K.t(x0 + i * paso, y0 + r * 24, v, 's')).join('')).join(''),
    histo: (K, h, x0, w, base, u, cls) => h.map((n, i) => (n > 0 ? K.r(x0 + i * w, base - n * u, w, n * u, cls?.(i) || 'fa', 0) : '')).join(''),
    // Frases o fichas que se tocan, con un dibujo arriba.  params { casos: [{ t, si, no }], falta, ok }
    frases(name, y0, fondo, pie) {
      const si = p => idx(p.casos.length, i => p.casos[i].si);
      XG.marca(name, {
        sitios: p => p.casos.map((_, i) => ({ x: 170, y: y0 + 22 + i * 44, w: 330, h: 38 })), cara: (K, p, i) => K.t(170, y0 + 27 + i * 44, p.casos[i].t, 's'), alto: p => y0 + p.casos.length * 44 + 6, fondo,
        sol: si, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : p.falta; }, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie,
      });
    },
  };

  // ====================================================================================== 1 · variables y frecuencias
  // Apilar las respuestas: una columna por categoría.
  const cuantas = p => p.cats.map(c => p.datos.filter(d => d === c).length);
  const AX = (p, i) => 44 + (i + 0.5) * 282 / p.cats.length;
  XG.figura('fr-apila', {
    ini: p => Object.fromEntries(p.cats.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.cats.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [AX(p, i), 240 - v[`c${i}`] * 130 / p.max], de: (x, y) => (240 - y) * p.max / 130 })),
    ok: (v, p) => cuantas(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(cuantas(p).map((n, i) => [`c${i}`, n])),
    texto: p => cuantas(p).map((n, i) => `${p.cats[i]}: ${n}`).join('; '), alto: () => 268, ms: 900, pie: 'Sube cada columna hasta lo que cuentas en la lista.',
    dib(v, K, p, f) {
      let h = p.datos.map((d, i) => { const x = 8 + (i % 5) * 66, y = 6 + Math.floor(i / 5) * 24; return K.r(x, y, 60, 20, 'fc', 6) + K.t(x + 30, y + 14, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 240, 130 / p.max, p.max, 1);
      return h + p.cats.map((c, i) => {
        const n = v[`c${i}`], x = AX(p, i);
        return K.r(x - 28, 240 - n * 130 / p.max, 56, n * 130 / p.max, TONO[i % 3], 0) + K.t(x, 262, c, 's') + K.f(f, K.t(x + 40, 240 - n * 130 / p.max + 14, R(n), n === cuantas(p)[i] ? 'to' : 'tg'));
      }).join('');
    },
    aviso(v, p) { const i = cuantas(p).findIndex((n, k) => v[`c${k}`] !== n); return `Cuenta otra vez «${p.cats[i]}» en la lista, de a una: tu columna llega a ${v[`c${i}`]}.`; },
    bien: p => 'Cada columna es la frecuencia de su respuesta, y juntas suman todos los datos.',
  });

  FR.frases('fr-cuantitativas', 4, null, 'Toca las preguntas cuya respuesta es una cantidad.');

  // Cuántas personas respondieron: una parte fija y un porcentaje.
  const parte = (k, n) => N(100 * k / n);
  XG.figura('fr-muestra', {
    ini: () => ({ n: 10 }), manijas: () => [{ k: 'n', min: 10, max: 80, paso: 5, et: 'personas encuestadas' }],
    ok: (v, p) => 100 * p.k === p.pc * v.n, sol: p => ({ n: 100 * p.k / p.pc }), texto: p => `${p.k} de ${100 * p.k / p.pc} son el ${p.pc} %`, alto: () => 244, ms: 900, pie: 'Mueve el tamaño de la encuesta.',
    dib(v, K, p, f) {
      const n = R(v.n);
      let h = K.t(170, 18, `${p.k} dijeron «${p.r}»: son el ${p.pc} %`, 's ta');
      for (let i = 0; i < n; i++) h += K.c(98 + (i % 10) * 16, 38 + Math.floor(i / 10) * 15, 5.5, i < p.k ? 'fg' : 'fc');
      return h + K.f(f, K.t(170, 172, `${p.k} de ${n} es el ${parte(p.k, n)} %`, 100 * p.k === p.pc * n ? 'to' : 'tg'));
    },
    aviso: (v, p) => `Con ${v.n} personas, ${p.k} son el ${parte(p.k, v.n)} %: ${100 * p.k > p.pc * v.n ? 'falta gente en la encuesta' : 'sobra gente en la encuesta'}.`,
    bien: (v, p) => `${p.k} de ${v.n} es el ${p.pc} %: la parte no cambia, cambia el total.`,
  });

  // La tabla de frecuencias con casillas vacías.
  const vacios = p => p.filas.flatMap((q, r) => [1, 2].filter(c => q[c] == null).map(c => [r, c]));
  const TX = [58, 178, 280], TY = r => 62 + r * 46;
  XG.rotula('fr-tabla', {
    slots: p => vacios(p).map(([r, c]) => ({ x: TX[c], y: TY(r), w: 76, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => TY(p.filas.length - 1) + 28,
    texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.cab.map((t, i) => K.t(TX[i], 22, t, 's tm')).join('') + K.l(8, 32, 332, 32, 'lm') +
      p.filas.map((q, r) => (r ? K.l(8, TY(r) - 23, 332, TY(r) - 23, 'ls') : '') + q.map((c, i) => (c == null ? '' : K.t(TX[i], TY(r) + 5, c, i ? '' : 's'))).join('')).join(''),
  });

  // Partir la barra del 100 % en tres categorías.
  const cortes = p => { const t = suma(p.k); return { a: 100 * p.k[0] / t, b: 100 * (p.k[0] + p.k[1]) / t }; };
  const CX = q => 24 + q * 2.92;
  XG.figura('fr-corta', {
    ini: () => ({ a: 5, b: 95 }),
    manijas: () => [{ k: 'a', min: 5, max: 95, paso: 5, rot: v => `${R(v.a)}`, en: v => [CX(v.a), 56], de: x => (x - 24) / 2.92, limita: v => v.a < v.b },
      { k: 'b', min: 5, max: 95, paso: 5, rot: v => `${R(v.b)}`, en: v => [CX(v.b), 136], de: x => (x - 24) / 2.92, limita: v => v.a < v.b }],
    ok: (v, p) => v.a === cortes(p).a && v.b === cortes(p).b, sol: cortes, texto: p => `cortes en ${cortes(p).a} y en ${cortes(p).b}`, alto: () => 206, ms: 900, pie: 'Arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = K.t(170, 16, p.nom.map((n, i) => `${n}: ${p.k[i]}`).join(' · '), 's') + K.t(170, 32, `${suma(p.k)} personas en total`, 's tm');
      const q = [0, v.a, v.b, 100];
      for (let i = 0; i < 3; i++) h += K.r(CX(q[i]), 74, CX(q[i + 1]) - CX(q[i]), 44, TONO[i], 3);
      h += K.l(CX(v.a), 56, CX(v.a), 118, 'gr') + K.l(CX(v.b), 74, CX(v.b), 136, 'gr');
      for (let n = 0; n <= 100; n += 10) h += K.l(CX(n), 154, CX(n), n % 50 ? 158 : 162, 'lm');
      h += [0, 50, 100].map(n => K.t(CX(n), 175, `${n} %`, 's tm')).join('');
      h += p.nom.map((n, i) => K.r(46 + i * 100, 186, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 196, n, 's', 'start')).join('');
      return h + K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((CX(q[i]) + CX(q[i + 1])) / 2, 101, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
    },
    aviso: (v, p) => (v.a !== cortes(p).a ? `El primer corte deja la parte de «${p.nom[0]}»: ¿qué porcentaje de ${suma(p.k)} son ${p.k[0]}?` : `El segundo corte junta «${p.nom[0]}» y «${p.nom[1]}»: calcula qué porcentaje son esas dos juntas.`),
    bien: () => 'Cada pedazo ocupa la misma parte de la barra que su grupo ocupa del total.',
  });

  // La escalera de acumulados.
  const acumula = f => f.map((_, i) => suma(f.slice(0, i + 1)));
  const EX = i => 92 + i * 68;
  XG.figura('fr-peldanos', {
    ini: p => Object.fromEntries(p.f.map((_, i) => [`c${i}`, 0])),
    manijas: p => p.f.map((_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 12, rot: v => `${R(v[`c${i}`])}`, en: v => [EX(i), 250 - v[`c${i}`] * 150 / p.max], de: (x, y) => (250 - y) * p.max / 150 })),
    ok: (v, p) => acumula(p.f).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(acumula(p.f).map((n, i) => [`c${i}`, n])),
    texto: p => `acumulados: ${acumula(p.f).join(', ')}`, alto: () => 276, ms: 900, pie: 'Sube cada escalón hasta su acumulado.',
    dib(v, K, p, f) {
      let h = FR.tabla(K, [[p.et, p.val], ['cuántos', p.f]], 18, 92, 68) + FR.rayas(K, 40, 330, 250, 150 / p.max, p.max, p.cada);
      return h + p.f.map((_, i) => {
        const n = v[`c${i}`], bien = n === acumula(p.f)[i];
        return K.r(EX(i) - 26, 250 - n * 150 / p.max, 52, n * 150 / p.max, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 0) + K.t(EX(i), 270, `hasta ${p.val[i]}`, 's tm');
      }).join('');
    },
    aviso(v, p) { const i = acumula(p.f).findIndex((n, k) => v[`c${k}`] !== n); return i === 0 ? 'El primer escalón solo cuenta su propia fila.' : `El escalón «hasta ${p.val[i]}» junta esa fila con todas las anteriores.`; },
    bien: p => 'El último escalón llega al total de datos.',
  });

  XG.renglones('fr-acumulada', { w: 92, x: 266, y0: 118, fondo: (K, p) => FR.tabla(K, [['visitas', p.val], ['acumulada', p.acu]], 26, 142, 52) + K.l(16, 70, 324, 70, 'ls') });

  // En movimiento: la barra crece hasta el porcentaje lanzado.
  XG.tiros('fr-tiro-parte', {
    perilla: () => ({ et: 'porcentaje', min: 0, max: 20, cara: v => v * 5, lee: v => `${v * 5} %` }), meta: t => 20 * t.f / t.n, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = K.t(170, 28, `${t.f} de ${t.n}`, 'b ta') + K.r(20, 56, 300, 36, 'fc', 6);
      if (v != null) h += K.r(20, 56, 15 * v * f, 36, f >= 1 ? (v === 20 * t.f / t.n ? 'fo' : 'ff') : 'fa', 6) + K.f(f, K.t(170, 140, `lanzaste ${v * 5} %`, 's'));
      for (let n = 0; n <= 100; n += 25) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm') + K.t(20 + 3 * n, 116, n, 's tm');
      return h;
    },
    falla: (t, v) => `El ${v * 5} % de ${t.n} son ${N(v * 5 * t.n / 100)}, y aquí son ${t.f}.`,
    cuenta: t => `$${t.f} \\div ${t.n} = ${100 * t.f / t.n}\\,\\%$`, pie: 'Estira hasta el porcentaje y suelta: la barra crece.',
  });

  // ====================================================================================== 2 · histogramas y líneas
  const IX = i => 62 + (i % 3) * 108, IY = i => 68 + Math.floor(i / 3) * 54;
  XG.marca('fr-intervalo', {
    sitios: p => p.nums.map((_, i) => ({ x: IX(i), y: IY(i), w: 96, h: 44 })), cara: (K, p, i) => K.t(IX(i), IY(i) + 6, p.nums[i], 'b'), alto: p => 40 + Math.ceil(p.nums.length / 3) * 54,
    fondo: (K, p) => K.t(170, 24, `[${p.lo}, ${p.hi}) ${p.uni}`, 'b ta'), sol: p => idx(p.nums.length, i => p.nums[i] >= p.lo && p.nums[i] < p.hi), nombre: (p, i) => `dato ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !(p.nums[k] >= p.lo && p.nums[k] < p.hi));
      if (i >= 0) return p.nums[i] === p.hi ? `El ${p.hi} es el borde derecho: con el paréntesis no entra.` : `El ${p.nums[i]} queda fuera de esos dos bordes.`;
      return p.nums.some((n, k) => n === p.lo && !on[k]) ? 'Falta uno: revisa el borde izquierdo, el del corchete.' : 'Falta un dato que sí está entre los dos bordes.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => n >= p.lo && n < p.hi).join(', '), pie: 'Toca los datos que caen en el intervalo.',
  });

  // Armar el histograma: una barra por intervalo, pegadas.
  const porTramo = p => Array.from({ length: p.n }, (_, i) => p.datos.filter(d => d >= p.desde + i * p.ancho && d < p.desde + (i + 1) * p.ancho).length);
  const HW = p => 288 / p.n;
  XG.figura('fr-histograma', {
    ini: p => Object.fromEntries(Array.from({ length: p.n }, (_, i) => [`c${i}`, 0])),
    manijas: p => Array.from({ length: p.n }, (_, i) => ({ k: `c${i}`, min: 0, max: p.max, paso: 1, r: 11, en: v => [40 + (i + 0.5) * HW(p), 224 - v[`c${i}`] * 112 / p.max], de: (x, y) => (224 - y) * p.max / 112 })),
    ok: (v, p) => porTramo(p).every((n, i) => v[`c${i}`] === n), sol: p => Object.fromEntries(porTramo(p).map((n, i) => [`c${i}`, n])),
    texto: p => porTramo(p).map((n, i) => `[${p.desde + i * p.ancho}, ${p.desde + (i + 1) * p.ancho}): ${n}`).join('; '), alto: () => 270, ms: 900, pie: 'Sube cada barra hasta los datos de su intervalo.',
    dib(v, K, p, f) {
      const w = HW(p), por = Math.ceil(p.datos.length / 2);
      let h = p.datos.map((d, i) => { const x = 170 + (i % por - (por - 1) / 2) * Math.min(46, 330 / por), y = 6 + Math.floor(i / por) * 25; return K.r(x - 19, y, 38, 21, 'fc', 6) + K.t(x, y + 15, d, 's'); }).join('');
      h += FR.rayas(K, 40, 330, 224, 112 / p.max, p.max, 1);
      for (let i = 0; i < p.n; i++) { const n = v[`c${i}`]; h += K.r(40 + i * w, 224 - n * 112 / p.max, w, n * 112 / p.max, f >= 1 ? (n === porTramo(p)[i] ? 'fo' : 'ff') : 'fa', 0); }
      for (let i = 0; i <= p.n; i++) h += K.l(40 + i * w, 224, 40 + i * w, 232, 'lm') + K.t(40 + i * w, 248, p.desde + i * p.ancho, 's');
      return h + K.t(184, 265, p.uni, 's tm');
    },
    aviso(v, p) { const i = porTramo(p).findIndex((n, k) => v[`c${k}`] !== n), a = p.desde + i * p.ancho; return `Revisa [${a}, ${a + p.ancho}): el ${a} entra ahí y el ${a + p.ancho} pasa al siguiente.`; },
    bien: () => 'Las barras van pegadas porque donde termina un intervalo empieza el otro.',
  });

  // Mover el ancho de los intervalos: la forma cambia, los datos no.
  const conAncho = (p, w) => Array.from({ length: Math.ceil(p.max / w) }, (_, i) => p.datos.filter(d => d >= i * w && d < (i + 1) * w).length);
  const WX = (p, n) => 22 + n * 296 / p.max;
  XG.figura('fr-ancho', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.anchos.length - 1, paso: 1, et: 'ancho de cada intervalo', rot: v => `${p.anchos[R(v.k)]}` }],
    ok: (v, p) => Math.max(...conAncho(p, p.anchos[R(v.k)])) === p.meta, sol: p => ({ k: p.anchos.findIndex(w => Math.max(...conAncho(p, w)) === p.meta) }),
    texto: p => `intervalos de ${p.anchos.find(w => Math.max(...conAncho(p, w)) === p.meta)} ${p.uni}`, alto: () => 214, ms: 1200, pie: 'Mueve el ancho y cuenta los puntos entre dos cortes.',
    dib(v, K, p, f) {
      const w = p.anchos[R(v.k)], c = conAncho(p, w), m = Math.max(...c);
      let h = K.t(170, 16, `meta: el intervalo más lleno con ${p.meta}`, 's ta') + K.l(14, 116, 326, 116, 'lm');
      for (let n = 0; n <= p.max; n += w) h += K.l(WX(p, n), 40, WX(p, n), 124, 'lm d');
      for (let n = 0; n <= p.max; n += 10) h += K.t(WX(p, n), 140, n, 's tm');
      h += p.datos.map(d => K.c(WX(p, d) + 1.5, 108, 3.2, 'fG')).join('');
      if (f > 0) h += c.map((n, i) => (n ? K.f(f, K.r(WX(p, i * w) + 1, 98 - n * 5, WX(p, w) - 23, n * 5, n === m ? (m === p.meta ? 'fo' : 'ff') : 'fa', 1) + K.t((WX(p, i * w) + WX(p, (i + 1) * w)) / 2, 94 - n * 5, n, 's')) : '')).join('');
      return h + K.t(170, 154, p.uni, 's tm');
    },
    aviso(v, p) { const w = p.anchos[R(v.k)], m = Math.max(...conAncho(p, w)); return `Con ancho ${w}, el intervalo más lleno tiene ${m}: ${m < p.meta ? 'junta más datos en cada intervalo' : 'parte más fino'}.`; },
    bien: (v, p) => `Con ancho ${p.anchos[R(v.k)]}, el intervalo más lleno reúne ${p.meta} datos.`,
  });

  // Levantar los puntos de una serie.
  const LX = (p, i) => 84 + i * 216 / (p.val.length - 1);
  XG.figura('fr-linea', {
    ini: p => Object.fromEntries(p.val.map((_, i) => [`y${i}`, 0])),
    manijas: p => p.val.map((_, i) => ({ k: `y${i}`, min: 0, max: p.max, paso: 5, r: 10, en: v => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max], de: (x, y) => (240 - y) * p.max / 140 })),
    ok: (v, p) => p.val.every((n, i) => v[`y${i}`] === n), sol: p => Object.fromEntries(p.val.map((n, i) => [`y${i}`, n])),
    texto: p => p.val.map((n, i) => `${p.rot} ${i + 1}: ${n}`).join('; '), alto: () => 266, ms: 900, pie: 'Sube cada punto hasta el número de la tabla.',
    dib(v, K, p, f) {
      const pts = p.val.map((_, i) => [LX(p, i), 240 - v[`y${i}`] * 140 / p.max]);
      let h = p.val.map((n, i) => K.t(LX(p, i), 18, i + 1, 's tm') + K.t(LX(p, i), 42, n, 's')).join('') + K.t(58, 18, p.rot, 's tm', 'end') + K.t(58, 42, p.nom, 's tm', 'end') + K.l(6, 52, 334, 52, 'ls');
      h += FR.rayas(K, 58, 320, 240, 140 / p.max, p.max, 10) + K.pl(pts, f >= 1 ? (p.val.every((n, i) => v[`y${i}`] === n) ? 'lo gr' : 'lf gr') : 'la gr');
      return h + p.val.map((_, i) => K.t(LX(p, i), 258, i + 1, 's tm')).join('');
    },
    aviso(v, p) { const i = p.val.findIndex((n, k) => v[`y${k}`] !== n); return `Revisa ${p.rot} ${i + 1}: busca su número en la tabla y lleva el punto a esa altura.`; },
    bien: () => 'La línea une los puntos en orden y deja ver cuándo sube y cuándo baja.',
  });

  // El corchete sobre el tramo en que la línea sube sin parar.
  const racha = val => { let m = [0, 0], a = 0; for (let i = 1; i < val.length; i++) { if (val[i] <= val[i - 1]) a = i; if (i - a > m[1] - m[0]) m = [a, i]; } return { a: m[0], b: m[1] }; };
  const QX = (p, i) => 36 + i * 268 / (p.val.length - 1), QY = n => 150 - n * 2.4;
  XG.figura('fr-corchete', {
    ini: () => ({ a: 0, b: 1 }),
    manijas: p => ['a', 'b'].map(k => ({ k, min: 0, max: p.val.length - 1, paso: 1, r: 12, rot: v => `${R(v[k]) + 1}`, en: v => [QX(p, v[k]), 190], de: x => (x - 36) * (p.val.length - 1) / 268, limita: v => v.a < v.b })),
    ok: (v, p) => v.a === racha(p.val).a && v.b === racha(p.val).b, sol: p => racha(p.val), texto: p => `de ${p.rot} ${racha(p.val).a + 1} a ${p.rot} ${racha(p.val).b + 1}`, alto: () => 212, ms: 900, pie: 'Arrastra los dos extremos del corchete.',
    dib(v, K, p, f) {
      const pts = p.val.map((n, i) => [QX(p, i), QY(n)]), a = R(v.a), b = R(v.b), s = racha(p.val), bien = a === s.a && b === s.b;
      let h = K.t(170, 14, `${p.nom} por ${p.rot}`, 's ta') + K.l(20, 150, 320, 150, 'lm') + K.pl(pts, 'la');
      h += K.pl(pts.slice(Math.min(a, b), Math.max(a, b) + 1), f >= 1 ? (bien ? 'lo gr' : 'lf gr') : 'lg gr');
      h += pts.map(([x, y], i) => K.c(x, y, 3.5, 'fA') + K.t(x, y - 9, p.val[i], 's') + K.t(x, 166, i + 1, 's tm')).join('');
      return h + K.l(QX(p, v.a), 190, QX(p, v.b), 190, 'lg gr') + K.l(QX(p, v.a), 172, QX(p, v.a), 190, 'lg d') + K.l(QX(p, v.b), 172, QX(p, v.b), 190, 'lg d');
    },
    aviso(v, p) { const t = p.val.slice(v.a, v.b + 1); return t.some((n, i) => i && n <= t[i - 1]) ? 'Dentro de tu corchete hay un paso en el que la línea no sube.' : 'Todo lo que encierras sube, pero la subida es más larga: llega hasta donde empieza y hasta donde termina.'; },
    bien: (v, p) => `Sube sin parar de ${p.rot} ${v.a + 1} a ${p.rot} ${v.b + 1}.`,
  });

  // Reconstruir la tabla desde el histograma.
  XG.cuenta('fr-lee-histo', 150, (K, p) => {
    const max = Math.max(8, ...p.h), u = 96 / max, w = 272 / p.h.length;
    let h = FR.rayas(K, 34, 320, 122, u, max, 1) + FR.histo(K, p.h, 40, w, 122, u) + K.t(320, 14, p.uni, 's tm', 'end');
    for (let i = 0; i <= p.h.length; i++) h += K.t(40 + i * w, 141, p.desde + i * p.ancho, 's');
    return h;
  });

  const BX = (p, i) => 36 + i * 268 / (p.val.length - 1), BY = (p, n) => 128 - n * 90 / Math.max(...p.val);
  const bajan = p => idx(p.val.length - 1, i => p.val[i + 1] < p.val[i]);
  XG.marca('fr-baja', {
    sitios: p => p.val.slice(1).map((_, i) => ({ x: 42 + i * 64, y: 182, w: 58, h: 40 })), cara: (K, p, i) => K.t(42 + i * 64, 188, `${i + 1}→${i + 2}`, 's'), alto: () => 208,
    fondo: (K, p) => K.t(170, 18, `producción por ${p.rot}`, 's ta') + K.l(20, 132, 320, 132, 'lm') + K.pl(p.val.map((n, i) => [BX(p, i), BY(p, n)]), 'la gr') +
      p.val.map((n, i) => K.c(BX(p, i), BY(p, n), 3.5, 'fA') + K.t(BX(p, i), BY(p, n) - 9, n, 's') + K.t(BX(p, i), 150, i + 1, 's tm')).join(''),
    sol: bajan, nombre: (p, i) => `tramo ${i + 1} a ${i + 2}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.val[k + 1] >= p.val[k]); if (i < 0) return 'Falta un tramo en el que la línea va hacia abajo.'; return p.val[i + 1] === p.val[i] ? `En ${i + 1}→${i + 2} la línea quedó plana: ahí no bajó.` : `En ${i + 1}→${i + 2} la línea va hacia arriba.`; },
    bien: p => p.ok, texto: p => bajan(p).map(i => `${i + 1}→${i + 2}`).join(', '), pie: 'Toca los tramos en los que bajó.',
  });

  // En movimiento: cuántos datos junta una condición.
  const meta = t => suma(t.h.slice(t.a, t.b));
  XG.tiros('fr-tiro-cuantos', {
    perilla: () => ({ et: 'datos', min: 0, max: 24, cara: v => v, lee: v => `${v}` }), meta, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      let h = FR.rayas(K, 30, 262, 120, 10, 10, 2);
      h += FR.histo(K, t.h, 36, 55, 120, 10, i => (v != null && f >= 1 && v === meta(t) && i >= t.a && i < t.b ? 'fo' : 'fa'));
      for (let i = 0; i <= t.h.length; i++) h += K.t(36 + i * 55, 139, i * 10, 's');
      return h + K.t(304, 28, 'minutos', 's tm') + (v == null ? '' : K.t(304, 78 - 14 * Math.sin(Math.PI * f), Math.round(v * f), f >= 1 ? (v === meta(t) ? 'B to' : 'B tg') : 'B ta'));
    },
    falla: (t, v) => (v > meta(t) ? 'Contaste de más: suma solo las barras que cumplen la condición.' : 'Faltan datos: suma todas las barras que cumplen la condición.'),
    cuenta: t => `$${t.h.slice(t.a, t.b).join(' + ')} = ${meta(t)}$`, pie: 'Suma las barras que sirven, estira y suelta.',
  });

  // ====================================================================================== 3 · escoger y comparar gráficas
  XG.renglones('fr-elige', { w: 104, x: 266, y0: 30 });

  XG.cuenta('fr-porcientos', 96, (K, p) => p.grupos.map(([n, k, t], i) => K.r(12, 8 + i * 44, 316, 36, 'fc', 8) + K.t(170, 31 + i * 44, `${n}: ${k} de ${t} ${p.que}`, 's')).join(''));

  // Completar el eje: de una raya a la siguiente se avanza siempre lo mismo.
  const JY = k => 166 - k * 28;
  XG.rotula('fr-eje', {
    slots: () => [1, 3, 5].map(k => ({ x: 42, y: JY(k), w: 46, h: 28 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `rayas: 0, ${[1, 2, 3, 4, 5].map(k => k * p.paso).join(', ')}`, alto: () => 184, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.l(72, 10, 72, JY(0)) + [0, 1, 2, 3, 4, 5].map(k => K.l(68, JY(k), 326, JY(k), k ? 'ls' : 'lm') + (k % 2 ? '' : K.t(42, JY(k) + 5, k * p.paso, ''))).join('') +
      p.vals.map((n, i) => K.r(112 + i * 72, JY(0) - n * 28 / p.paso, 40, n * 28 / p.paso, TONO[i % 3], 0)).join(''),
  });

  // Dos barras del 100 %, una por grupo.
  const GX = q => 20 + q * 3;
  const metas2 = p => { const [a, b] = [p.a, p.b].map(g => cortes(g)); return { a1: a.a, b1: a.b, a2: b.a, b2: b.b }; };
  XG.figura('fr-apilada', {
    ini: () => ({ a1: 5, b1: 95, a2: 5, b2: 95 }),
    manijas: () => [['a1', 38], ['b1', 98], ['a2', 158], ['b2', 218]].map(([k, y]) => ({ k, min: 5, max: 95, paso: 5, r: 12, rot: v => `${R(v[k])}`, en: v => [GX(v[k]), y], de: x => (x - 20) / 3, limita: v => v.a1 < v.b1 && v.a2 < v.b2 })),
    ok: (v, p) => Object.entries(metas2(p)).every(([k, n]) => v[k] === n), sol: metas2, texto: p => { const m = metas2(p); return `${p.a.nom}: ${m.a1} y ${m.b1}; ${p.b.nom}: ${m.a2} y ${m.b2}`; },
    alto: () => 272, ms: 1000, pie: 'En cada barra, arrastra los dos cortes.',
    dib(v, K, p, f) {
      let h = '';
      [[p.a, v.a1, v.b1, 52], [p.b, v.a2, v.b2, 172]].forEach(([g, a, b, y]) => {
        const q = [0, a, b, 100];
        h += K.t(170, y - 36, `${g.nom}: ${g.k.map((n, i) => `${p.cats[i]} ${n}`).join(', ')}`, 's');
        for (let i = 0; i < 3; i++) h += K.r(GX(q[i]), y, GX(q[i + 1]) - GX(q[i]), 32, TONO[i], 3);
        h += K.l(GX(a), y - 14, GX(a), y + 32, 'gr') + K.l(GX(b), y, GX(b), y + 46, 'gr');
        h += K.f(f, [0, 1, 2].map(i => (q[i + 1] - q[i] >= 14 ? K.t((GX(q[i]) + GX(q[i + 1])) / 2, y + 21, `${R(q[i + 1] - q[i])} %`, 's') : '')).join(''));
      });
      h += [0, 50, 100].map(n => K.t(GX(n), 244, `${n} %`, 's tm')).join('');
      return h + p.cats.map((c, i) => K.r(46 + i * 100, 254, 12, 12, TONO[i], 3) + K.t(64 + i * 100, 264, c, 's', 'start')).join('');
    },
    aviso(v, p) { const m = metas2(p), g = v.a1 !== m.a1 || v.b1 !== m.b1 ? p.a : p.b; return `En «${g.nom}», halla qué porcentaje de sus ${suma(g.k)} es cada parte; el segundo corte junta las dos primeras.`; },
    bien: () => 'Las dos barras miden igual, así que los pedazos se comparan como porcentajes.',
  });

  FR.frases('fr-sostiene', 104, (K, p) => [[p.a, 'A', 6], [p.b, 'B', 54]].map(([[n, pc], g, y]) => K.t(20, y + 12, `grupo ${g}: ${n} personas`, 's', 'start') +
    K.r(20, y + 18, 300, 22, 'fc', 5) + K.r(20, y + 18, 3 * pc, 22, 'fa', 5) + K.t(20 + 1.5 * pc, y + 33, `${pc} % sí`, 's')).join(''), 'Toca lo que la figura y sus datos permiten afirmar.');

  // La torta de tres sectores.
  const grados = p => { const t = suma(p.k); return { a: 360 * p.k[0] / t, b: 360 * (p.k[0] + p.k[1]) / t }; };
  const PC = [170, 112], borde = g => [PC[0] + 78 * Math.sin(g * Math.PI / 180), PC[1] - 78 * Math.cos(g * Math.PI / 180)];
  XG.figura('fr-pastel', {
    ini: () => ({ a: 45, b: 90 }),
    manijas: () => ['a', 'b'].map(k => ({ k, min: 15, max: 345, paso: 15, r: 11, en: v => borde(v[k]), limita: v => v.a < v.b,
      de: (x, y, v) => { const g = (Math.atan2(x - PC[0], PC[1] - y) * 180 / Math.PI + 360) % 360; return Math.abs(g - v[k]) > 180 ? (v[k] > 180 ? 345 : 15) : g; } })),
    ok: (v, p) => v.a === grados(p).a && v.b === grados(p).b, sol: grados, texto: p => { const g = grados(p); return `sectores de ${g.a}°, ${g.b - g.a}° y ${360 - g.b}°`; }, alto: () => 230, ms: 1000, pie: 'Arrastra los dos bordes de los sectores.',
    dib(v, K, p, f) {
      const q = [0, v.a, v.b, 360];
      let h = K.t(170, 16, p.nom.map((n, i) => `${n} ${p.k[i]}`).join(' · '), 's');
      for (let i = 0; i < 3; i++) h += K.sec(PC[0], PC[1], 78, 90 - q[i + 1], 90 - q[i], TONO[i]);
      for (let i = 0; i < 3; i++) { const m = K.at(PC[0], PC[1], 48, 90 - (q[i] + q[i + 1]) / 2); if (q[i + 1] - q[i] >= 30) h += K.t(m[0], m[1] + 4, `${R(q[i + 1] - q[i])}°`, 's'); }
      h += p.nom.map((n, i) => K.r(22 + i * 106, 208, 12, 12, TONO[i], 3) + K.t(40 + i * 106, 218, n, 's', 'start')).join('');
      return h + K.f(f, K.c(PC[0], PC[1], 3, 'fk'));
    },
    aviso: (v, p) => (v.a !== grados(p).a ? `El primer sector es «${p.nom[0]}»: ¿qué parte de ${suma(p.k)} son ${p.k[0]}? Toma esa parte de 360°.` : `Revisa el segundo sector, «${p.nom[1]}»: su parte del total, aplicada a 360°.`),
    bien: () => 'Cada sector es la misma fracción de la vuelta que su dato es del total.',
  });

  // Los mismos datos en figuras distintas.
  const MX = i => (i % 2 ? 253 : 87), MY = i => 84 + Math.floor(i / 2) * 100;
  XG.marca('fr-mismos', {
    sitios: p => p.figs.map((_, i) => ({ x: MX(i), y: MY(i), w: 160, h: 92 })), alto: p => 34 + Math.ceil(p.figs.length / 2) * 100,
    fondo: (K, p) => K.t(170, 20, `tabla: A ${p.k[0]}, B ${p.k[1]}, C ${p.k[2]}`, 'ta'), nombre: (p, i) => `figura ${i + 1}`,
    cara(K, p, i) {
      const { tipo, v } = p.figs[i], x = MX(i), y = MY(i), L = 'ABC';
      if (tipo === 'barras') return v.map((n, j) => { const bx = x + (j - 1) * 44, alto = n * 44 / Math.max(...v); return K.r(bx - 13, y + 24 - alto, 26, alto, TONO[j], 0) + K.t(bx, y + 20 - alto, n, 's') + K.t(bx, y + 39, L[j], 's tm'); }).join('');
      if (tipo === 'torta') {
        let g = 0, h = '';
        v.forEach((n, j) => { const a = g, b = g + n * 3.6; g = b; const m = K.at(x - 24, y, 24, 90 - (a + b) / 2); h += K.sec(x - 24, y, 39, 90 - b, 90 - a, TONO[j]) + K.t(m[0], m[1] + 4, n, 's'); });
        return h + [0, 1, 2].map(j => K.r(x + 32, y - 28 + j * 18, 11, 11, TONO[j], 2) + K.t(x + 50, y - 18 + j * 18, L[j], 's', 'start')).join('') + K.t(x + 48, y + 38, 'en %', 's tm');
      }
      let a = x - 70, h = K.t(x, y - 24, 'en %', 's tm');
      v.forEach((n, j) => { const w = n * 1.4; h += K.r(a, y - 12, w, 28, TONO[j], 0) + K.t(a + w / 2, y + 7, n, 's') + K.t(a + w / 2, y + 34, L[j], 's tm'); a += w; });
      return h;
    },
    sol: p => idx(p.figs.length, i => p.figs[i].si), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.figs[k].si); return i >= 0 ? p.figs[i].no : p.falta; },
    bien: p => p.ok, texto: p => idx(p.figs.length, i => p.figs[i].si).map(i => `figura ${i + 1}`).join(', '), pie: 'Toca todas las figuras que cuentan lo mismo que la tabla.',
  });

  // En movimiento: la distancia entre dos porcentajes.
  const pct = ([k, n]) => 100 * k / n, dif = t => pct(t.a) - pct(t.b);
  XG.tiros('fr-tiro-puntos', {
    perilla: () => ({ et: 'diferencia', min: 0, max: 12, cara: v => v * 5, lee: v => `${v * 5} puntos` }), meta: t => dif(t) / 5, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const bien = v != null && f >= 1 && v * 5 === dif(t);
      let h = [[t.a, 'A', 8], [t.b, 'B', 58]].map(([g, n, y]) => K.t(20, y + 12, `${n}: ${g[0]} de ${g[1]}`, 's', 'start') + K.r(20, y + 18, 300, 22, 'fc', 5) +
        (bien ? K.r(20, y + 18, 3 * pct(g), 22, 'fo', 5) + K.t(320, y + 12, `${pct(g)} %`, 's to', 'end') : '')).join('');
      if (v != null) h += K.l(20, 118, 20 + 15 * v * f, 118, bien ? 'lo gr' : f >= 1 ? 'lf gr' : 'la gr') + K.f(f, K.t(170, 142, `${v * 5} puntos porcentuales`, 's'));
      return h;
    },
    falla: (t, v) => (v * 5 > dif(t) ? 'Esa distancia es muy grande: halla el porcentaje de cada grupo y resta.' : 'Falta distancia: halla el porcentaje de cada grupo y resta.'),
    cuenta: t => `$${pct(t.a)}\\,\\% - ${pct(t.b)}\\,\\% = ${dif(t)} \\text{ puntos}$`, pie: 'Estira hasta la diferencia en puntos y suelta.',
  });
})();
;
//#archivo js/games/probabilidad-escena.js
// Ejercicios de «Probabilidad» (pu-pb-1 y pu-pb-2) con las escenas de la explicación: la ruleta, las urnas, la tabla de dos dados, la escala
// de 0 a 1, el cuadro de casillas y la bolsa que cambia. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100), idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a contar.', 'Le faltó. Vuelve a contar.'];
  const bolas = (K, n, k, x, y, cols, cls) => Array.from({ length: R(n) }, (_, i) => K.c(x + (i % cols) * 22, y + Math.floor(i / cols) * 22, 9, i < k ? 'fF' : cls || 'fA')).join('');

  // -------------------------------------------------------------------------------------------- pu-pb-1 · espacio muestral y Laplace
  const RU = (i, n, r) => { const a = (90 - (i + 0.5) * 360 / n) * Math.PI / 180; return [170 + r * Math.cos(a), 104 - r * Math.sin(a)]; };
  XG.marca('ruleta-favorables', {
    sitios: p => p.nums.map((_, i) => { const [x, y] = RU(i, p.nums.length, 70); return { x, y, w: 36, h: 36, red: true }; }), cara: (K, p, i) => { const [x, y] = RU(i, p.nums.length, 70); return K.t(x, y + 6, p.nums[i], 'b'); }, alto: () => 208,
    fondo: (K, p) => K.c(170, 104, 100, 'fc') + p.nums.map((_, i) => K.l(170, 104, ...K.at(170, 104, 100, 90 - i * 360 / p.nums.length), 'lm')).join(''),
    sol: p => idx(p.nums.length, i => p.f(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.f(p.nums[k])); return i < 0 ? 'Falta otro: basta con que cumpla una de las dos cosas.' : `El ${p.nums[i]} no cumple ninguna de las dos cosas.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.f).join(', '), pie: 'Toca todos los favorables.',
  });
  XG.figura('iguala-urnas', {
    ini: () => ({ x: 0 }), manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'verdes en la urna B' }], ok: (v, p) => p.b * p.t === p.a * (p.b + v.x), sol: p => ({ x: p.b * p.t / p.a - p.b }), texto: p => `${p.b * p.t / p.a - p.b} verdes`, alto: () => 196, ms: 900, pie: 'Echa verdes en la urna B.',
    dib: (v, K, p, f) => K.r(12, 24, 148, 98, 'fn', 14) + K.r(180, 24, 148, 98, 'fn', 14) + K.t(86, 16, 'urna A', 's tm') + K.t(254, 16, 'urna B', 's tm') + bolas(K, p.t, p.a, 30, 42, 6) + bolas(K, p.b + R(v.x), p.b, 198, 42, 6) + K.f(f, K.t(86, 140, `${p.a}/${p.t}`, 'b') + K.t(254, 140, `${p.b}/${p.b + R(v.x)}`, 'b')),
    aviso: (v, p) => `En la B quedan ${p.b} naranjas de ${p.b + v.x}, y esa parte es ${p.b * p.t > p.a * (p.b + v.x) ? 'mayor' : 'menor'} que ${p.a} de ${p.t}.`, bien: (v, p) => `${p.a} de ${p.t} es la misma parte que ${p.b} de ${p.b + v.x}.`,
  });
  const DX = j => 64 + j * 48, DY = i => 42 + i * 32;
  XG.marca('tabla-diferencia', {
    sitios: () => idx(36, () => true).map(k => ({ x: DX(k % 6), y: DY(Math.floor(k / 6)), w: 44, h: 30 })), cara: (K, p, k, on) => K.t(DX(k % 6), DY(Math.floor(k / 6)) + 5, on ? '✓' : '·', 'b'), alto: () => 220, nombre: (p, k) => `${Math.floor(k / 6) + 1} y ${k % 6 + 1}`,
    fondo: K => [1, 2, 3, 4, 5, 6].map(n => K.t(DX(n - 1), 20, n, 's ta') + K.t(24, DY(n - 1) + 5, n, 's tg')).join(''),
    sol: p => idx(36, k => p.f(Math.floor(k / 6) + 1, k % 6 + 1)), aviso(on, p) { const k = on.findIndex((x, i) => x && !p.f(Math.floor(i / 6) + 1, i % 6 + 1)); return k < 0 ? 'Faltan parejas: recuerda que cada una sale también al revés.' : `Con ${Math.floor(k / 6) + 1} y ${k % 6 + 1} la diferencia es ${Math.abs(Math.floor(k / 6) - k % 6)}.`; }, bien: p => p.ok, texto: p => p.texto, pie: 'Fila: primer dado. Columna: segundo dado.',
  });
  XG.renglones('cuantas-parejas', { w: 64, x: 270 });
  XG.renglones('cero-a-uno', { w: 60, x: 274 });
  XG.figura('punto-escala', {
    ini: () => ({ x: 0 }), manijas: () => [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 12, en: v => [30 + v.x * 280, 112], de: x => (x - 30) / 280 }], ok: (v, p) => Math.abs(v.x - p.k / p.n) < 1e-9, sol: p => ({ x: p.k / p.n }), texto: p => `${p.k}/${p.n} = ${N(p.k / p.n)}`, alto: () => 152, ms: 900, pie: 'Arrastra el punto.',
    dib: (v, K, p, f) => bolas(K, p.n, p.k, 170 - (p.n - 1) * 11, 24, 20) + K.l(30, 112, 310, 112, 'gr') + [['0', 0], ['1/2', 0.5], ['1', 1]].map(([t, x]) => K.l(30 + x * 280, 106, 30 + x * 280, 118) + K.t(30 + x * 280, 142, t)).join('') + Array.from({ length: 21 }, (_, i) => K.l(30 + i * 14, 109, 30 + i * 14, 115, 'lm')).join('') + K.t(30, 84, 'imposible', 's tm') + K.t(306, 84, 'seguro', 's tm') + K.f(f, K.t(Math.max(30, Math.min(300, 30 + v.x * 280)), 66, N(v.x), 'b')),
    aviso: (v, p) => `Pusiste ${N(v.x)}: así sería más ${v.x > p.k / p.n ? 'fácil' : 'difícil'} de lo que es. Compara las naranjas con todas las bolas.`, bien: (v, p) => `${p.k} de ${p.n} es ${N(v.x)}.`,
  });
  XG.cuenta('grupo-gafas', 62, (K, p) => Array.from({ length: p.n }, (_, i) => { const m = i < p.m, g = m ? i < p.mg : i - p.m < p.hg, x = 34 + (i % 15) * 19.4, y = 12 + Math.floor(i / 15) * 32; return K.c(x, y, 8, m ? 'fa' : 'fg') + (g ? K.l(x - 6, y - 1, x + 6, y - 1, 'gr') : ''); }).join(''));
  XG.ascensor('sube-favorables', 40, 1, neutro);

  // ----------------------------------------------------------------------------------------- pu-pb-2 · complemento e independencia
  XG.renglones('lo-que-falta', { w: 64, x: 284 });
  const GX = j => 84 + j * 50, GY = i => 52 + i * 42;
  XG.marca('cruce-sin-b', {
    sitios: p => idx(p.c * p.f, () => true).map(k => ({ x: GX(k % p.c), y: GY(Math.floor(k / p.c)), w: 46, h: 38 })), cara: (K, p, k, on) => K.t(GX(k % p.c), GY(Math.floor(k / p.c)) + 6, on ? '✓' : '·', 'b'), alto: p => GY(p.f - 1) + 26, nombre: (p, k) => `${k % p.c < p.a ? 'A' : 'no A'} y ${Math.floor(k / p.c) < p.b ? 'B' : 'no B'}`,
    fondo: (K, p) => idx(p.c, () => true).map(j => K.t(GX(j), 24, j < p.a ? 'A' : 'no A', j < p.a ? 's ta' : 's tm')).join('') + idx(p.f, () => true).map(i => K.t(50, GY(i) + 5, i < p.b ? 'B' : 'no B', i < p.b ? 's tg' : 's tm', 'end')).join(''),
    sol: p => idx(p.c * p.f, k => k % p.c < p.a && Math.floor(k / p.c) >= p.b), aviso(on, p) { const k = on.findIndex((x, i) => x && !(i % p.c < p.a && Math.floor(i / p.c) >= p.b)); return k < 0 ? 'Faltan casillas que están en A y no en B.' : k % p.c >= p.a ? 'Marcaste una columna en la que A no pasa.' : 'Marcaste una fila en la que B sí pasa.'; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca las casillas.',
  });
  XG.cuenta('fallan-todos', 52, (K, p) => [[110, p.x, 'fa'], [230, p.y, 'fg']].map(([x, t, c]) => K.r(x - 50, 8, 100, 36, c, 8) + K.t(x, 31, t, 's')).join(''));
  XG.frases('no-se-afectan');
  XG.rotula('arbol-bolsa', {
    slots: () => [36, 80, 126, 170].map(y => ({ x: 236, y, w: 56, h: 36 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 198, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => bolas(K, p.n + p.v, p.n, 18, 88, 3) + K.l(82, 103, 126, 58, 'lm') + K.l(82, 103, 126, 148, 'lm') + K.c(138, 58, 11, 'fF') + K.c(138, 148, 11, 'fA') + K.t(96, 70, p.p1[0], 's', 'end') + K.t(96, 144, p.p1[1], 's', 'end') + [[58, 36, 'fF'], [58, 80, 'fA'], [148, 126, 'fF'], [148, 170, 'fA']].map(([a, b, c]) => K.l(150, a, 206, b, 'lm') + K.c(290, b, 11, c)).join('') + K.t(138, 16, '1.ª', 's tm') + K.t(290, 16, '2.ª', 's tm'),
  });
  XG.renglones('devuelve-o-no', { w: 64, x: 290 });
  XG.figura('falla-cuadrado', {
    ini: () => ({ q: 0.9 }), manijas: () => [{ k: 'q', min: 0.02, max: 1, paso: 0.02, et: 'probabilidad de que falle uno' }], ok: (v, p) => Math.abs(1 - v.q * v.q - p.al) < 1e-9, sol: p => ({ q: Math.sqrt(1 - p.al) }), texto: p => N(Math.sqrt(1 - p.al)), alto: () => 208, ms: 900, pie: 'Mueve la probabilidad de fallar.',
    dib(v, K, p, f) { const L = 130, s = v.q * L; return K.r(105, 14, L, L, 'fa', 2) + K.r(105, 14, s, s, 'ff', 2) + K.t(105 + s / 2, 18 + s / 2, s > 92 ? 'fallan los dos' : '', 's') + K.f(f, K.t(96, 60, N(v.q * v.q), 'b tf', 'end') + K.t(244, 130, N(1 - v.q * v.q), 'b ta', 'start')); },
    aviso: (v, p) => `Fallarían los dos con probabilidad ${N(v.q * v.q)}, y acertaría al menos uno con ${N(1 - v.q * v.q)}.`, bien: (v, p) => `${N(v.q)} · ${N(v.q)} = ${N(v.q * v.q)}, y 1 − ${N(v.q * v.q)} = ${N(p.al)}.`,
  });
  XG.ascensor('sube-por-ciento', 100, 2, neutro);
})();
;
//#archivo js/games/hoja-kit.js
// Kit de los ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Va después de
// explora-kit.js y lectura-kit.js. Armazones sobre XG.juego (estado puro; nada dice si va bien hasta comprobar):
//   HOJA.toca(nombre, d)    se tocan trozos del texto (subrayar, tachar).            estado { m: [claves] }
//   HOJA.zonas(nombre, d)   fichas que van al margen o a huecos de la escena.        estado { en: [zona por ficha, −1 = bandeja] }
//   HOJA.pinta(nombre, d)   se pintan oraciones con marcadores.                      estado { c: [marcador por línea, −1] }
//   HOJA.regla(nombre, d)   perillas que recorren palabras que miden.                   estado { v: [tope por fila] }
//   HOJA.hilos(nombre, d)   se tira un hilo de cada tarjeta a un punto del texto.    estado { a: [destino por tarjeta, −1] }
//   HOJA.ordena(nombre, d)  tiras que se mueven hasta que el orden tiene sentido.    estado { o: [índices], t: ya se movió }
// `p.mira[i]` es el aviso de la ficha o tarjeta i cuando quedó mal: cierto en cualquier sitio equivocado y sin dar la respuesta.
// `p.luz` = [[párrafo, trozo literal]]: las palabras que lo prueban, que se encienden al final.
const HOJA = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const luzDe = (t, n, luz = []) => luz.filter(l => l[0] === n).reduce((h, l) => h.replace(esc(l[1]), m => `<mark class="hj-luz">${m}</mark>`), fmt(t));
  // Un texto dibujado (discontinuo-kit.js, `doc.piezas`) tiene por oraciones los letreros de cada pieza.
  const oraciones = (p, n) => (p.trozos?.[n] ? p.trozos[n].split('|') : p.doc.piezas?.[n - 1]?.f || LEC.sentences(p.doc.paras[n - 1]));
  const parr = (n, dentro, o = {}) => `<div class="hj-p ${o.cls || ''}${o.dib ? ' hj-dib' : ''}" data-p="${n}" ${o.attr || ''}><b class="hj-n" aria-label="párrafo ${n}">${n}</b>${o.antes || ''}${o.dib ? dentro : `<p>${dentro}</p>`}</div>`;
  const cabeza = d => `<header class="hj-cab"><h4 data-b="titulo">${esc(d.title)}</h4>${d.ficha ? `<p>${['autor', 'fuente', 'fecha'].map(k => `<span data-b="${k}">${esc(d.ficha[k])}</span>`).join('<i>·</i>')}</p>` : ''}</header>`;
  // La hoja: título y párrafos (todos, o los `nums`). `trozo(n, i, t)` envuelve cada oración.
  function hoja(p, o = {}) {
    const d = p.doc, nums = o.nums || d.paras.map((_, i) => i + 1);
    const parrafo = n => {
      const z = d.piezas?.[n - 1];
      if (z) return parr(n, DIB.pieza(z, i => (o.trozo ? o.trozo(n, i, z.f[i]) : luzDe(z.f[i], n, p.luz)), { luz: DIB.deLuz(p.luz, n) }), { ...o.parr?.(n), dib: true });
      return parr(n, o.trozo ? oraciones(p, n).map((t, i) => o.trozo(n, i, t)).join(p.trozos?.[n] ? '' : ' ') : luzDe(d.paras[n - 1], n, p.luz), o.parr?.(n));
    };
    return `<article class="hj-hoja ${d.piezas ? 'dibujada ' : ''}${o.cls || ''}" ${o.attr || ''}>${o.cab ?? cabeza(d)}${nums.map(parrafo).join('')}</article>`;
  }
  // El texto entero, plegado: en el examen siempre se puede volver a él.
  const completo = (d, luz) => (Array.isArray(d) ? d.map((x, i) => completo(x, i ? [] : luz).replace('Ver el texto completo', `Ver el Texto ${['Uno', 'Dos'][i]}`)).join('') : `<details class="hj-todo"><summary>Ver el texto completo</summary>${hoja({ doc: d, luz })}</details>`);
  // Los juegos que preguntan por el dibujo sin escribir el texto lo dejan a un toque (solo si está dibujado).
  const dibujo = p => (p.doc?.piezas ? completo(p.docs || p.doc) : '');
  // El número de un trozo cuando se cuentan seguidos los de los párrafos `p.nums`.
  const indice = (p, n, i) => p.nums.slice(0, p.nums.indexOf(n)).reduce((s, k) => s + oraciones(p, k).length, 0) + i;
  // Lo tapado tampoco se lee con lector de pantalla hasta que se destapa.
  const tapa = (root, si) => root.querySelectorAll('.hj-hoja.cortina .hj-p, .hj-velo, .hj-queda').forEach(x => (si ? x.setAttribute('aria-hidden', 'true') : x.removeAttribute('aria-hidden')));
  const prende = root => tapa(root, false) || root.querySelectorAll('.hj-luz').forEach((m, i) => { m.style.setProperty('--d', `${i * 260}ms`); m.classList.add('on'); if (!i) aVer(root, m); });
  // En un texto largo, lo primero que se enciende queda a la vista (el aviso tapa la mitad de abajo en el celular).
  const aVer = (root, m) => setTimeout(() => {
    const s = root.isConnected && quienRueda(root); if (!s) return;
    const r = s.getBoundingClientRect(), y = m.getBoundingClientRect().top, fb = document.querySelector('.feedback.show')?.getBoundingClientRect();
    const abajo = fb && fb.left < r.right && fb.right > r.left ? Math.min(r.bottom, fb.top) : r.bottom;
    if (y < r.top + 10 || y > abajo - 30) s.scrollBy({ top: (y - r.top - (abajo - r.top) / 3) / zk(), behavior: quieto() ? 'auto' : 'smooth' });
  }, 700);
  const quieto = () => typeof xpStill === 'function' && xpStill();
  const tactil = () => { if (typeof xpTick === 'function') xpTick(); };

  // Se arrastra la ficha, o se toca la ficha y luego el sitio (dedo, ratón o teclado). Cerca del borde, la hoja se desplaza sola.
  function manos(ui, root, pon) {
    let sel = null;
    const elige = el => { root.querySelectorAll('.hj-sel').forEach(x => x.classList.remove('hj-sel')); sel = el ? el.dataset.f : null; el?.classList.add('hj-sel'); root.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === el)); root.classList.toggle('hj-lleva', !!el); };
    XG.arrastra(ui, root, '[data-f]', {
      onDrop: (el, z) => { elige(null); pon(+el.dataset.f, +z.dataset.drop); },
      onTap: el => {
        const z = el.closest('[data-drop]');
        if (sel === el.dataset.f) { elige(null); return pon(+el.dataset.f, -1); }
        if (sel != null && z && z.dataset.drop !== '-1') { const f = +sel; elige(null); return pon(f, +z.dataset.drop); }
        elige(el); XS.tick(2);
      },
    });
    root.addEventListener('click', e => {
      if (ui.locked || root.dataset.dragged || sel == null || e.target.closest('[data-f]')) return;
      const z = e.target.closest('[data-drop]');
      if (z && root.contains(z)) { const f = +sel; elige(null); pon(f, +z.dataset.drop); }
    });
    root.addEventListener('keydown', e => {
      if (ui.locked || e.target.dataset?.drop == null || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.stopPropagation(); e.preventDefault(); e.target.click();
    });
    desplaza(ui, root);
  }
  const quienRueda = root => { const h = root.querySelector('.hj-esc'); return h && h.scrollHeight > h.clientHeight + 6 && getComputedStyle(h).overflowY === 'auto' ? h : root.closest('.lesson-body'); };
  function desplaza(ui, root, llevando = () => !!document.querySelector('.exq-ghost')) {
    let y = 0, t = 0;
    const paso = () => {
      t = 0;
      if (!llevando()) return;
      const s = quienRueda(root); if (!s) return;
      const r = s.getBoundingClientRect(), m = root.querySelector('.hj-mesa')?.getBoundingClientRect();
      const abajo = m && m.top > r.top + 120 && m.left < r.left + 20 && m.top < r.bottom ? m.top : r.bottom;
      const v = y < r.top + 54 ? -7 : y > abajo - 54 && y < abajo ? 7 : 0;
      if (v) s.scrollTop += v;
      t = requestAnimationFrame(paso);
    };
    const mueve = e => { y = e.clientY; if (!t && llevando()) t = requestAnimationFrame(paso); };
    window.addEventListener('pointermove', mueve);
    ui.limpia(() => { window.removeEventListener('pointermove', mueve); cancelAnimationFrame(t); });
  }
  // Se revisa marca por marca: `lista` = [[elemento, si va bien]].
  function revisa(ui, lista, fin) {
    let i = 0;
    const cada = quieto() ? 0 : Math.max(160, Math.min(420, 2200 / Math.max(1, lista.length)));
    (function sig() {
      if (i >= lista.length) return ui.espera(quieto() ? 0 : 380, fin);
      const [el, ok] = lista[i++];
      if (el) { el.classList.add(ok ? 'hj-bien' : 'hj-mal'); if (ok) XS.pop(); else XS.nope(); }
      ui.espera(cada, sig);
    })();
  }
  // Lo que pasa al comprobar, igual en todos: revisar, decir, y si falló mostrar la buena.
  function cierra(ui, ok, { lista, aviso, bien, buena, final }) {
    ui.nota('');
    revisa(ui, lista(), () => {
      if (ok) { final(); return ui.nota(bien); }
      ui.nota(aviso, true);
      ui.espera(2400, () => { buena(); final(); ui.nota(bien); });
    });
  }
  const igual = (c, z) => (c == null ? z === -1 : Array.isArray(c) ? c.includes(z) : c === z);
  const base = c => (c == null ? -1 : Array.isArray(c) ? c[0] : c);

  // ------------------------------------------------------------------------------------------------ fichas a zonas o huecos
  // d: { escena(p) → html con HOJA.zona(i, rótulo); varias; minimo(p); vivo(root, p, s); final(root, p); rot(p, i); cara(p, k) }
  // Con `cara` la ficha se dibuja (un dibujo y su nombre) y p.fichas[k] es como se llama.
  // p: { fichas, va: [zona | [zonas] | null por ficha], mira, bien, luz }
  const zona = (i, rot = '', cls = '', nombre = '') => `<span class="hj-z ${cls}" data-drop="${i}" tabindex="0" role="button" data-nom="${esc(nombre || rot || `lugar ${i + 1}`)}" aria-label="${esc(nombre || rot || `lugar ${i + 1}`)}"><span class="hj-dentro" data-z="${i}" data-rot="${esc(rot)}"></span></span>`;
  function zonas(nombre, d) {
    XG.juego(nombre, {
      tipo: 'zonas', varias: !!d.varias, ini: p => ({ en: p.fichas.map(() => -1) }), ok: (s, p) => p.va.every((c, f) => igual(c, s.en[f])),
      listo: (s, p) => s.en.filter(z => z >= 0).length >= p.va.filter(c => c != null).length,
      sol: p => ({ en: p.va.map(base) }), rot: (p, i) => d.rot(p, i),
      texto: p => p.va.map((c, f) => (c == null ? '' : `${d.rot(p, base(c))} → ${p.fichas[f]}`)).filter(Boolean).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre}"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-band" data-drop="-1" aria-label="fichas"></div></div></div>`;
        const root = stage.firstChild, band = root.querySelector('.hj-band'), orden = LEC.mix(p.fichas);
        tapa(root, true);
        const pinta = () => {
          const s = ui.s, foco = document.activeElement?.dataset?.f;
          const ficha = k => (d.cara ? `<button type="button" class="hj-f hj-dibujo" data-f="${k}" aria-label="${esc(p.fichas[k])}">${d.cara(p, k)}</button>` : `<button type="button" class="hj-f" data-f="${k}">${esc(p.fichas[k])}</button>`);
          band.innerHTML = orden.filter(k => s.en[k] < 0).map(ficha).join('');
          root.classList.toggle('hj-vacia', !band.innerHTML);
          root.querySelectorAll('[data-z]').forEach(z => {
            const l = orden.filter(k => s.en[k] === +z.dataset.z);
            z.innerHTML = l.map(ficha).join('') || (z.dataset.rot ? `<em>${esc(z.dataset.rot)}</em>` : '');
            z.parentElement.classList.toggle('hj-llena', l.length > 0);
            z.parentElement.setAttribute('aria-label', `${z.parentElement.dataset.nom}${l.length ? `: ${l.map(k => p.fichas[k]).join(', ')}` : ''}`);
          });
          if (foco != null) root.querySelector(`[data-f="${foco}"]`)?.focus({ preventScroll: true });
          d.vivo?.(root, p, s);
        };
        pinta();
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada ficha, o tócala y luego toca su lugar.');
        manos(ui, root, (f, z) => {
          const en = [...ui.s.en], antes = en[f];
          if (z >= 0 && !d.varias) { const otra = en.findIndex((q, k) => q === z && k !== f); if (otra >= 0) en[otra] = antes; }
          en[f] = z; ui.set({ en }); XS.pop(); tactil(); pinta();
        });
        const el = f => root.querySelector(`[data-f="${f}"]`);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, f) => (igual(c, s.en[f]) ? -1 : f)).filter(f => f >= 0);
          cierra(ui, okk, {
            lista: () => s.en.map((z, f) => [z, f]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(([, f]) => [el(f), !malas.includes(f)]),
            aviso: p.mira?.[malas.find(f => s.en[f] >= 0) ?? malas[0]] || '', bien: p.bien,
            buena() { ui.muestra({ en: p.va.map(base) }); pinta(); p.va.forEach((c, f) => c != null && el(f)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tocar trozos
  // d: { escena(p, T) con T(clave, texto) → trozo; claves(p); texto(p); modo: 'subraya' | 'tacha'; ayuda; final }
  // p: { va: [claves], n, mira: { clave: aviso }, falta }
  function toca(nombre, d) {
    XG.juego(nombre, {
      tipo: 'toca', ini: () => ({ m: [] }), claves: p => d.claves(p).map(String),
      listo: (s, p) => (p.n ? s.m.length === p.n : s.m.length > 0),
      ok: (s, p) => [...s.m].sort().join() === p.va.map(String).sort().join(),
      sol: p => ({ m: p.va.map(String) }), texto: p => d.texto(p),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-toca hj-${d.modo}"><div class="hj-esc">${d.escena(p, (k, t) => `<span class="hj-t" data-k="${k}" role="button" tabindex="0" aria-pressed="false">${fmt(t)}</span>`)}</div></div>`;
        const root = stage.firstChild, q = k => root.querySelector(`.hj-t[data-k="${k}"]`), va = p.va.map(String);
        const pinta = () => {
          root.querySelectorAll('.hj-t').forEach(t => { const on = ui.s.m.includes(t.dataset.k); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); });
          d.vivo?.(root, p, ui.s);
        };
        const pon = k => {
          if (ui.locked) return;
          const m = ui.s.m.includes(k) ? ui.s.m.filter(x => x !== k) : p.n && ui.s.m.length >= p.n ? [...ui.s.m.slice(1), k] : [...ui.s.m, k];
          ui.set({ m }); XS.pop(); tactil(); pinta();
        };
        root.addEventListener('click', e => { const t = e.target.closest('.hj-t'); if (t) pon(t.dataset.k); });
        root.addEventListener('keydown', e => { const t = e.target.closest?.('.hj-t'); if (t && !ui.locked && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(t.dataset.k); } });
        ui.nota((p.ayuda || d.ayuda || 'Toca una oración para subrayarla; otro toque la suelta.') + (p.n > 1 ? ` Son ${p.n}.` : ''));
        pinta();
        return okk => {
          const m = ui.s.m; root.classList.add('hj-fin');
          const mala = m.find(k => !va.includes(k));
          cierra(ui, okk, {
            lista: () => [...root.querySelectorAll('.hj-t')].filter(t => m.includes(t.dataset.k)).map(t => [t, va.includes(t.dataset.k)]),
            aviso: (mala != null && p.mira?.[mala]) || p.falta || '', bien: p.bien,
            buena() { ui.muestra({ m: va }); pinta(); root.querySelectorAll('.hj-mal').forEach(t => t.classList.remove('hj-mal')); va.forEach(k => q(k)?.classList.add('hj-bien')); },
            final() { prende(root); d.final?.(root, p, ui); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ pintar con marcadores
  // Se escoge un marcador y se tocan oraciones (o se arrastra el marcador hasta la oración).
  // d: { escena(p, T) }   p: { lineas, plumas, va: [pluma por línea], mira }    estado { c: [pluma por línea, −1 sin pintar] }
  function pinta(nombre, d) {
    XG.juego(nombre, {
      tipo: 'pinta', ini: p => ({ c: p.lineas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
      ok: (s, p) => s.c.join() === p.va.join(), sol: p => ({ c: [...p.va] }),
      texto: p => p.lineas.map((t, i) => `${t.length > 34 ? `«${t.split(' ').slice(0, 4).join(' ')}…»` : `«${t}»`} → ${p.plumas[p.va[i]]}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-pinta"><div class="hj-esc">${d.escena(p, (i, t) => `<p class="hj-linea" data-drop="${i}" data-l="${i}" tabindex="0" role="button"><span>${fmt(t)}</span><small></small></p>`)}</div><div class="hj-mesa"><div class="hj-band">${p.plumas.map((t, k) => `<button type="button" class="hj-f hj-pluma m${k}" data-f="${k}" aria-pressed="${!k}"><i></i>${esc(t)}</button>`).join('')}</div></div></div>`;
        const root = stage.firstChild, L = i => root.querySelector(`[data-l="${i}"]`);
        let pluma = 0;
        const draw = () => {
          p.lineas.forEach((t, i) => {
            const k = ui.s.c[i], el = L(i);
            el.className = `hj-linea${k >= 0 ? ` m${k}` : ''}`; el.lastChild.textContent = k >= 0 ? p.plumas[k] : '';
            el.setAttribute('aria-label', `${t} ${k >= 0 ? p.plumas[k] : 'sin pintar'}`);
          });
          root.querySelectorAll('.hj-pluma').forEach((b, k) => { b.classList.toggle('hj-sel', k === pluma); b.setAttribute('aria-pressed', k === pluma); });
        };
        const pon = (i, k) => { const c = [...ui.s.c]; c[i] = c[i] === k ? -1 : k; ui.set({ c }); XS.pop(); tactil(); draw(); };
        XG.arrastra(ui, root, '[data-f]', { onDrop: (el, z) => { pluma = +el.dataset.f; if (ui.s.c[+z.dataset.drop] !== pluma) pon(+z.dataset.drop, pluma); else draw(); }, onTap: el => { pluma = +el.dataset.f; XS.tick(pluma * 3); draw(); } });
        const linea = e => (ui.locked || root.dataset.dragged ? null : e.target.closest?.('.hj-linea'));
        root.addEventListener('click', e => { const x = linea(e); if (x) pon(+x.dataset.l, pluma); });
        root.addEventListener('keydown', e => { const x = linea(e); if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); pon(+x.dataset.l, pluma); } });
        desplaza(ui, root);
        draw();
        ui.nota('Escoge un marcador y toca las oraciones; con otro toque se borra.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = s.c.findIndex((k, i) => k !== p.va[i]);
          cierra(ui, okk, {
            lista: () => s.c.map((k, i) => [L(i), k === p.va[i]]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ c: [...p.va] }); draw(); p.va.forEach((_, i) => L(i).classList.add('hj-bien')); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------ ajustar con perillas
  // Cada perilla recorre palabras que miden (algunos … todos) y la oración se escribe sola.
  // d: { tras(p) }   p: { filas: [{ antes, topes, despues, va, ini }], mira }    estado { v: [tope por fila, −1 sin tocar] }
  function regla(nombre, d) {
    const ini = f => f.ini ?? (f.va === 0 ? f.topes.length - 1 : 0);
    XG.juego(nombre, {
      tipo: 'regla', ini: p => ({ v: p.filas.map(ini), t: false }), inicio: ini, listo: s => s.t,
      ok: (s, p) => p.filas.every((f, i) => s.v[i] === f.va), sol: p => ({ v: p.filas.map(f => f.va), t: true }),
      texto: p => p.filas.map(f => `${f.antes} ${f.topes[f.va]}${f.despues ? ` ${f.despues}` : ''}`).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre} hj-reglas"><div class="hj-esc">${d.cabeza?.(p) || ''}${p.filas.map((f, i) => `<section class="hj-regla" data-i="${i}"><p>${esc(f.antes)} <b></b> ${esc(f.despues || '')}</p><div></div></section>`).join('')}${d.tras(p)}</div></div>`;
        const root = stage.firstChild, S1 = i => root.querySelector(`.hj-regla[data-i="${i}"]`);
        const di = () => p.filas.forEach((f, i) => { S1(i).querySelector('b').textContent = f.topes[ui.s.v[i]]; });
        const ps = p.filas.map((f, i) => XG.perilla(ui, S1(i).lastElementChild, { et: '', min: 0, max: f.topes.length - 1, v: ini(f), cara: () => '', lee: v => f.topes[v], on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q, t: true }); di(); } }));
        di(); ui.nota('Mueve las perillas: la oración cambia sola.');
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const mala = p.filas.findIndex((f, i) => s.v[i] !== f.va);
          cierra(ui, okk, {
            lista: () => p.filas.map((f, i) => [S1(i), s.v[i] === f.va]), aviso: p.mira[mala] || '', bien: p.bien,
            buena() { ui.muestra({ v: p.filas.map(f => f.va), t: true }); p.filas.forEach((f, i) => { ps[i].set(f.va); S1(i).classList.remove('hj-mal'); S1(i).classList.add('hj-bien'); }); di(); }, final() { prende(root); },
          });
        };
      },
    });
  }

  // ------------------------------------------------------------------------------------------------------- tirar hilos
  // d: { escena(p) con [data-t="i"] en los destinos; destinos(p) → cuántos; rot(p, i) }   p: { tarjetas, va: [destino | [destinos]], mira }
  function hilos(nombre, d) {
    XG.juego(nombre, {
      tipo: 'hilos', ini: p => ({ a: p.tarjetas.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
      ok: (s, p) => p.va.every((c, i) => igual(c, s.a[i])), sol: p => ({ a: p.va.map(base) }), destinos: p => d.destinos(p),
      texto: p => p.tarjetas.map((t, i) => `${t} → ${d.rot(p, base(p.va[i]))}`).join(' · '),
      monta(stage, p, ui) {
        const orden = LEC.mix(p.tarjetas);
        stage.innerHTML = `<div class="hj hj-${nombre} hj-hilos"><div class="hj-esc">${d.escena(p)}</div><div class="hj-mesa"><div class="hj-orig">${orden.map((k, n) => `<button type="button" class="hj-o c${n % 4}" data-o="${k}"><i class="hj-nudo"></i><span>${esc(p.tarjetas[k])}</span></button>`).join('')}</div></div><svg class="hj-svg" aria-hidden="true"></svg></div>`;
        const root = stage.firstChild, svg = root.lastElementChild, escena = root.firstChild, ver = {};
        let dedo = null, sel = null, guia = null;
        tapa(root, true);
        const T = i => root.querySelector(`[data-t="${i}"]`), O = i => root.querySelector(`[data-o="${i}"]`), color = k => `c${orden.indexOf(k) % 4}`;
        const curva = (a, b) => { const m = (a[1] + b[1]) / 2; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} C${a[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${m.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
        function pinta() {
          const b = root.getBoundingClientRect(), e = escena.getBoundingClientRect(), dentro = escena.scrollHeight > escena.clientHeight + 6;
          const nudo = k => { const r = O(k).querySelector('.hj-nudo').getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top]; };
          svg.setAttribute('viewBox', `0 0 ${Math.max(1, b.width)} ${Math.max(1, b.height)}`);
          let g = '';
          p.tarjetas.forEach((_, k) => {
            const t = ui.s.a[k];
            O(k).classList.toggle('on', t >= 0);
            O(k).setAttribute('aria-label', `${p.tarjetas[k]}${t >= 0 ? `, atada a ${d.rot(p, t)}` : ''}`);
            if (t < 0 || !T(t)) return;
            // El hilo llega a la primera línea del destino.
            const r = (T(t).getClientRects()[0] || T(t).getBoundingClientRect()), bloque = getComputedStyle(T(t)).display !== 'inline', rango = orden.indexOf(k);
            const w = bloque ? [r.right - 16 - rango * 18 - b.left, r.top + Math.min(r.height / 2, 16) - b.top] : [r.left + 4 - b.left, r.top + 3 - b.top];   // en los bloques, a la derecha y en abanico: no tapa las letras
            if (dentro) w[1] = XG.clamp(w[1], e.top - b.top + 4, e.bottom - b.top - 4);
            if (!bloque) w[0] += ui.s.a.slice(0, k).filter(x => x === t).length * 14;
            g += `<path class="hj-hilo ${color(k)} ${ver[k] || ''}" d="${curva(nudo(k), w)}"/><circle class="hj-pin ${color(k)} ${ver[k] || ''}" cx="${w[0].toFixed(1)}" cy="${w[1].toFixed(1)}" r="5"/>`;
          });
          if (guia) g += `<path class="hj-hilo vivo" d="${curva(nudo(guia.k), guia.q)}"/>`;
          svg.innerHTML = g;
          root.querySelectorAll('[data-t]').forEach(t => t.classList.toggle('hj-atada', ui.s.a.includes(+t.dataset.t)));
        }
        const pon = (k, t) => { const a = [...ui.s.a]; a[k] = t; ui.set({ a }); XS.pop(); tactil(); pinta(); };
        const elige = k => { sel = k; root.querySelectorAll('.hj-o').forEach(o => { const on = k != null && +o.dataset.o === k; o.classList.toggle('hj-sel', on); o.setAttribute('aria-pressed', on); }); root.classList.toggle('hj-lleva', k != null); };
        const meta = e => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]'); return t && root.contains(t) ? t : null; };
        root.addEventListener('pointerdown', e => { const o = e.target.closest('.hj-o'); if (!o || ui.locked || dedo) return; dedo = { id: e.pointerId, k: +o.dataset.o, x: e.clientX, y: e.clientY, mov: false }; });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          if (!dedo.mov && Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
          dedo.mov = true; e.preventDefault();
          const b = root.getBoundingClientRect(), t = meta(e);
          guia = { k: dedo.k, q: [e.clientX - b.left, e.clientY - b.top] };
          root.querySelectorAll('.over').forEach(o => o !== t && o.classList.remove('over'));
          t?.classList.add('over');
          pinta();
        };
        const deja = e => {
          if (!dedo || e.pointerId !== dedo.id) return;
          const g = dedo; dedo = null; guia = null;
          root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
          if (!g.mov) return;
          root.dataset.dragged = '1'; setTimeout(() => { delete root.dataset.dragged; }, 60);
          const t = e.type === 'pointerup' && !ui.locked && meta(e);
          if (t) { elige(null); pon(g.k, +t.dataset.t); } else pinta();
        };
        const oye = [[window, 'pointermove', mueve, { passive: false }], [window, 'pointerup', deja], [window, 'pointercancel', deja], [window, 'resize', pinta], [document, 'scroll', pinta, true], [root, 'toggle', pinta, true]];
        oye.forEach(([o, t, f, c]) => o.addEventListener(t, f, c));
        ui.limpia(() => oye.forEach(([o, t, f, c]) => o.removeEventListener(t, f, c)));
        desplaza(ui, root, () => !!dedo?.mov);
        root.addEventListener('click', e => {
          if (ui.locked || root.dataset.dragged) return;
          const o = e.target.closest('.hj-o'), t = e.target.closest('[data-t]');
          if (o) { XS.tick(2); return elige(sel === +o.dataset.o ? null : +o.dataset.o); }
          if (t && sel != null) { const k = sel; elige(null); pon(k, +t.dataset.t); }
        });
        root.addEventListener('keydown', e => { if (ui.locked || e.target.dataset?.t == null || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); e.target.click(); });
        ui.nota(p.ayuda || d.ayuda || 'Tira un hilo desde cada tarjeta hasta el texto, o toca la tarjeta y luego el texto.');
        ui.espera(60, pinta);
        return okk => {
          const s = ui.s; root.classList.add('hj-fin');
          const malas = p.va.map((c, k) => (igual(c, s.a[k]) ? -1 : k)).filter(k => k >= 0);
          let i = 0;
          const marca = (k, bien) => { ver[k] = bien ? 'good' : 'bad'; O(k).classList.remove('hj-mal'); O(k).classList.add(bien ? 'hj-bien' : 'hj-mal'); };
          const cierre = () => { prende(root); d.final?.(root, p, ui); ui.nota(p.bien); ui.espera(80, pinta); ui.espera(700, pinta); };
          ui.nota('');
          (function sig() {
            if (i < orden.length) { const k = orden[i++], bien = !malas.includes(k); marca(k, bien); if (bien) XS.pop(); else XS.nope(); pinta(); return ui.espera(quieto() ? 0 : 420, sig); }
            if (okk) return cierre();
            ui.nota(p.mira?.[malas[0]] || '', true);
            ui.espera(2400, () => { ui.muestra({ a: p.va.map(base) }); orden.forEach(k => marca(k, true)); pinta(); cierre(); });
          })();
        };
      },
    });
  }

  // -------------------------------------------------------------------------------------------------------- mover tiras
  // d: { tiras(p) en el orden bueno; cabeza(p) }   p: { ini: permutación, fija: las primeras n no se mueven, mira, bien }
  function ordena(nombre, d) {
    XG.juego(nombre, {
      tipo: 'ordena', ini: p => ({ o: [...p.ini], t: false }), listo: s => s.t, ok: (s, p) => s.o.join() === p.ini.map((_, i) => i).join(),
      sol: p => ({ o: p.ini.map((_, i) => i), t: true }), tiras: p => d.tiras(p),
      texto: p => d.tiras(p).map((t, i) => `${i + 1}. ${t.length > 60 ? `${t.split(' ').slice(0, 7).join(' ')}…` : t}`).join(' '),
      monta(stage, p, ui) {
        const tiras = d.tiras(p), fija = p.fija || 0;
        stage.innerHTML = `<div class="hj hj-${nombre} hj-ordena"><div class="hj-esc">${d.cabeza?.(p) || ''}<ol class="hj-tiras"></ol></div></div>`;
        const root = stage.firstChild, ol = root.querySelector('ol');
        ol.innerHTML = tiras.map((t, i) => `<li class="hj-tira" data-i="${i}"><button type="button" class="hj-asa" aria-label="Mover: ${esc(t.split(' ').slice(0, 5).join(' '))}"><i></i></button><span>${luzDe(t, i + 1, p.luz)}</span></li>`).join('');
        const li = i => ol.querySelector(`[data-i="${i}"]`);
        // Cambia el orden y cada tira se desliza hasta su nuevo puesto.
        const acomoda = (ms = 220, menos = null) => {
          const antes = new Map([...ol.children].map(x => [x, x.getBoundingClientRect().top]));
          ui.s.o.forEach(i => ol.appendChild(li(i)));
          [...ol.children].forEach((x, n) => {
            x.classList.toggle('fija', n < fija);
            const dy = (antes.get(x) - x.getBoundingClientRect().top) / zk();
            if (!dy || x === menos || quieto() || !x.animate) return;
            x.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });
          });
        };
        acomoda(0);
        const lleva = (i, a) => { a = XG.clamp(a, fija, tiras.length - 1); const o = ui.s.o.filter(x => x !== i); o.splice(a, 0, i); if (o.join() === ui.s.o.join()) return false; ui.set({ o, t: true }); XS.tick(a); tactil(); return true; };
        let dedo = null;
        ol.addEventListener('pointerdown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || dedo || x.classList.contains('fija')) return;
          if (e.pointerType !== 'mouse' && !e.target.closest('.hj-asa')) return;   // con el dedo, del asa: el resto deja desplazar
          dedo = { id: e.pointerId, x, i: +x.dataset.i }; x.classList.add('lift'); e.preventDefault(); x.querySelector('.hj-asa').focus({ preventScroll: true });
        });
        const mueve = e => {
          if (!dedo || e.pointerId !== dedo.id || ui.locked) return;
          e.preventDefault();
          const n = [...ol.children].filter(x => x !== dedo.x).filter(x => { const r = x.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; }).length;
          if (lleva(dedo.i, n)) acomoda();
        };
        const deja = e => { if (!dedo || e.pointerId !== dedo.id) return; dedo.x.classList.remove('lift'); dedo = null; };
        window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
        ui.limpia(() => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); });
        desplaza(ui, root, () => !!dedo);
        ol.addEventListener('keydown', e => {
          const x = e.target.closest('.hj-tira'); if (!x || ui.locked || !['ArrowUp', 'ArrowDown'].includes(e.key) || x.classList.contains('fija')) return;
          e.preventDefault(); e.stopPropagation();
          const i = +x.dataset.i;
          if (lleva(i, ui.s.o.indexOf(i) + (e.key === 'ArrowUp' ? -1 : 1))) { acomoda(); x.querySelector('.hj-asa').focus({ preventScroll: true }); }
        });
        ui.nota(p.ayuda || d.ayuda || 'Arrastra cada tira de su asa, o usa las flechas del teclado.');
        return okk => {
          root.classList.add('hj-fin');
          const s = ui.s;
          cierra(ui, okk, {
            lista: () => s.o.map((i, n) => [li(i), i === n]).slice(fija),
            aviso: p.mira?.[s.o.find((i, n) => i !== n)] || '', bien: p.bien,
            buena() { ui.muestra({ o: p.ini.map((_, i) => i), t: true }); root.querySelectorAll('.hj-mal').forEach(x => x.classList.remove('hj-mal')); acomoda(700); },
            final() { [...ol.children].forEach(x => x.classList.add('hj-bien')); prende(root); },
          });
        };
      },
    });
  }

  return { esc, fmt, hoja, completo, dibujo, indice, cabeza, parr, zona, zonas, toca, pinta, regla, hilos, ordena, oraciones, prende, luzDe, igual, base };
})();
;
//#archivo js/games/discontinuo-kit.js
// Textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados): infografías, viñetas, tablas, cartas, mapas y fotos
// que se ven, en vez de describirse. Va después de hoja-kit.js. Solo escribe HTML y SVG (sin DOM): se prueba en Node.
//   pieza = { t: tipo, f: [letreros], alt: 'qué se ve', … }      una por párrafo del documento (doc.piezas)
//   DIB.pieza(pieza, F?, o?)   F(i) → HTML del letrero i (para subrayarlo, atarlo o taparlo); o = { alt: false, luz: [marcas] }
//   DIB.marcas(pieza)          las partes dibujadas que se pueden encender con luz: [párrafo, '#marca']
// Las palabras van en HTML (se ajustan al ancho y no bajan de 12 px); los dibujos son «imágenes» con colores propios, iguales en
// los dos temas. Cada letrero se escribe exactamente una vez.
const DIB = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // Una parte dibujada que se puede encender: K('gotas') → data-m="gotas" class="dib-m" (y hj-luz si se pidió).
  const marcador = (luz = []) => (m, cls = '') => `data-m="${m}" class="${cls ? `${cls} ` : ''}dib-m${luz.includes(m) ? ' hj-luz' : ''}"`;
  const SIN = marcador();

  // ------------------------------------------------------------------------------------------------------- primitivas SVG
  const R = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const O = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const E = (x, y, rx, ry, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const P = (d, f = 'none', s = '', w = 2, e = '') => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ''} ${e}/>`;
  const G = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const svg = (w, h, dentro, cls = 'dib-art') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true" focusable="false">${dentro}</svg>`;
  const T = '#2a2f45', T0 = T, PIEL = '#e0a880', BLANCO = '#ffffff';   // T0: la misma tinta donde T es el letrero

  // Una persona de pie con los pies en (x, y). o: pelo 'corto' | 'largo' | 'canas' | 'calvo'; cara; gafas; delantal; brazos [mano, mano].
  function persona(x, y, s, o = {}) {
    const c = o.c || '#4f7fd1', pc = o.pelo === 'canas' ? '#c9ccd6' : o.pc || '#4a3222', cara = o.cara || 'feliz';
    const [mi, md] = o.brazos || [[-22, -18], [22, -18]];
    let g = (o.sentado ? '' : P('M-8 -12 L-9 0 M8 -12 L9 0', 'none', T, 5)) +
      P(`M-17 -8 L-13 -46 Q0 -55 13 -46 L17 -8 Z`, c, T, 1.5) + (o.delantal ? P('M-9 -34 H9 L11 -9 H-11 Z', '#f7f3ea', T, 1.2) : '');
    g += O(0, -64, 15, o.piel || PIEL, `stroke="${T}" stroke-width="1.5"`);
    if (o.pelo === 'canas') g += O(0, -83, 6, pc) + P('M-15 -66 Q-16 -82 0 -80 Q16 -82 15 -66 Q8 -76 0 -73 Q-8 -76 -15 -66 Z', pc, T, 1);
    else if (o.pelo === 'largo') g += P('M-15 -60 Q-20 -82 0 -81 Q20 -82 15 -60 L19 -44 L12 -46 L13 -66 Q0 -74 -13 -66 L-12 -46 L-19 -44 Z', pc);
    else if (o.pelo !== 'calvo') g += P('M-15 -66 Q-15 -82 0 -80 Q15 -82 15 -66 Q6 -75 -15 -66 Z', pc);
    if (!o.espalda) {
      g += cara === 'cerrados' ? P('M-8 -65 h5 M3 -65 h5', 'none', T, 1.5) : cara === 'abajo' ? P('M-9 -64 h7 M2 -64 h7', 'none', T, 1.4) + O(-5.5, -61.5, 1.8, T) + O(5.5, -61.5, 1.8, T) : O(-5.5, -65, 1.8, T) + O(5.5, -65, 1.8, T);
      g += cara === 'feliz' ? P('M-6 -58 Q0 -52 6 -58', 'none', T, 1.6) : cara === 'triste' ? P('M-6 -55 Q0 -60 6 -55', 'none', T, 1.6)
        : cara === 'sorpresa' ? O(0, -56, 3, T) : cara === 'grita' ? E(0, -56, 6, 5, '#7a1f2b') : P('M-5 -56 h10', 'none', T, 1.6);
      if (o.gafas) g += O(-6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + O(6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + P('M-1 -65 h2', 'none', T, 1.2);
    }
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 12 : -12} -42 Q${(m[0] + (i ? 16 : -16)) / 2} ${(m[1] - 38) / 2} ${m[0]} ${m[1]}`, 'none', c, 6) + O(m[0], m[1], 3.6, o.piel || PIEL);
    return G(x, y, s, g);
  }
  // El robot del cómic, con los pies en (x, y).
  function robot(x, y, s, o = {}) {
    const [mi, md] = o.brazos || [[-30, -22], [30, -22]];
    let g = P('M-10 -14 V0 M10 -14 V0', 'none', '#6c7787', 6) + R(-18, -48, 36, 36, '#9fb4c9', 8, `stroke="${T}" stroke-width="1.5"`) + O(0, -30, 5, '#ffd23f');
    g += o.abierto ? R(-20, -76, 40, 26, '#cdd9e5', 8, `stroke="${T}" stroke-width="1.5"`) + P('M-20 -76 L-4 -96 L36 -86 L20 -76 Z', '#b8c8d8', T, 1.5) + O(-6, -76, 6, '#ffb020') + O(8, -78, 4, '#7d8ea3')
      : P('M0 -86 v-9', 'none', T, 2) + O(0, -98, 3.5, '#ff6b5e') + R(-22, -86, 44, 36, '#cdd9e5', 10, `stroke="${T}" stroke-width="1.5"`);
    if (!o.abierto) g += O(-9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(-9, -71, 2.6, T) + O(9, -71, 2.6, T) + P('M-11 -60 Q0 -52 11 -60', 'none', '#d8465a', 2.4);
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 17 : -17} -40 L${m[0]} ${m[1]}`, 'none', '#7d8ea3', 6) + O(m[0], m[1], 4.5, '#cdd9e5', `stroke="${T}" stroke-width="1.2"`);
    return G(x, y, s, g);
  }
  const fondo = (pared = '#fdf3dc', piso = '#e6c99a', y = 128, h = 150) => R(0, 0, 320, h, pared) + R(0, y, 320, h - y, piso) + P(`M0 ${y} H320`, 'none', '#b4936a', 1.5);
  const mesa = (x, y, w, h = 40) => R(x, y, w, 7, '#a96f43', 2, `stroke="${T}" stroke-width="1.2"`) + R(x + 7, y + 7, 6, h - 7, '#8a5a34') + R(x + w - 13, y + 7, 6, h - 7, '#8a5a34');
  const arepa = (x, y, rx = 11, ry = 4.5, c = '#f6d98a') => E(x, y, rx, ry, c, `stroke="#a8761f" stroke-width="1"`);
  function reloj(x, y, r, h, m) {
    const a = (v, de, largo) => { const t = (v / de) * 2 * Math.PI - Math.PI / 2; return `M${x} ${y} l${(Math.cos(t) * largo).toFixed(1)} ${(Math.sin(t) * largo).toFixed(1)}`; };
    return O(x, y, r, BLANCO, `stroke="${T}" stroke-width="2"`) + P(`M${x} ${y - r + 2} v3 M${x} ${y + r - 2} v-3 M${x - r + 2} ${y} h3 M${x + r - 2} ${y} h-3`, 'none', T, 1.2) +
      P(a(h + m / 60, 12, r * 0.5), 'none', T, 2.4) + P(a(m, 60, r * 0.78), 'none', T, 1.6) + O(x, y, 1.8, T);
  }
  const taza = (x, y, s = 1, c = '#4f9fd1') => G(x, y, s, P('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', c, T, 1.2) + P('M8 -9 q7 0 5 6 q-2 3 -5 2', 'none', T, 1.4) + P('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 'none', '#9aa3b5', 1.4));
  const canasto = (x, y, s = 1) => G(x, y, s, P('M-10 -10 Q0 -24 10 -10', 'none', '#8a5a2a', 2) + P('M-13 -10 H13 L9 2 H-9 Z', '#c8914c', T, 1.2));
  const corazonRoto = (x, y, s = 1) => G(x, y, s, P('M0 10 C-18 -2 -10 -16 0 -6 C10 -16 18 -2 0 10 Z', '#e8506a', T, 1) + P('M0 -6 L-4 -1 L3 3 L-1 9', 'none', BLANCO, 2));
  const nubeDe = (x, y, w, h) => E(x, y, w / 2, h / 2, BLANCO, `stroke="${T}" stroke-width="1.6"`) + [[-0.36, -0.34], [0, -0.46], [0.36, -0.34], [-0.4, 0.28], [0.38, 0.3], [0, 0.44]].map(([a, b]) => O(x + a * w, y + b * h, h * 0.2, BLANCO)).join('');
  const cabeza = (x, y, r, pc = '#4a3222', cara = 'serio', piel = PIEL) => O(x, y, r, piel, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - r} ${y - 1} Q${x} ${y - r * 2} ${x + r} ${y - 1} Q${x} ${y - r * 0.7} ${x - r} ${y - 1} Z`, pc) +
    O(x - r * 0.35, y + 1, 1.2, T) + O(x + r * 0.35, y + 1, 1.2, T) + P(cara === 'feliz' ? `M${x - 3} ${y + r * 0.5} q3 3 6 0` : cara === 'triste' ? `M${x - 4} ${y + r * 0.65} q4 -4 8 0` : `M${x - 3} ${y + r * 0.55} h6`, 'none', T, 1.2);
  const gota = (x, y, s = 1, c = '#38a3dd') => G(x, y, s, P('M0 -14 C6 -5 10 0 10 5 A10 10 0 0 1 -10 5 C-10 0 -6 -5 0 -14 Z', c, '#1d6f9e', 1) + P('M-5 4 q0 5 5 6', 'none', BLANCO, 1.6));
  const pez = (x, y, s = 1, c = '#ff9f43') => G(x, y, s, E(0, 0, 14, 8, c, `stroke="${T}" stroke-width="1.2"`) + P('M12 0 L23 -8 V8 Z', c, T, 1.2) + O(-6, -2, 2, T));
  const lluvia = (n, w = 320, h = 110) => Array.from({ length: n }, (_, i) => P(`M${(i * 53) % w} ${(i * 31) % h} l-4 11`, 'none', '#6fb1e0', 1.6)).join('');
  const gato = (x, y, s = 1) => G(x, y, s, E(0, -16, 17, 17, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + O(0, -40, 13, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + P('M-12 -46 L-12 -60 L-2 -52 Z M12 -46 L12 -60 L2 -52 Z', '#e99a45', T, 1.2) + O(-5, -41, 2.2, T) + O(5, -41, 2.2, T) + P('M-3 -35 q3 3 6 0 M-14 -36 h-9 M14 -36 h9', 'none', T, 1) + P('M15 -8 q20 4 16 -20', 'none', '#e99a45', 6));
  const pecera = (x, y) => P(`M${x - 22} ${y - 34} Q${x - 34} ${y} ${x - 14} ${y} H${x + 14} Q${x + 34} ${y} ${x + 22} ${y - 34} Z`, '#cdeefd', '#3c7f9e', 1.8) + pez(x - 2, y - 13, 0.75);
  const arbol = (x, y, s = 1) => G(x, y, s, R(-4, -26, 8, 26, '#8a5a34') + O(0, -40, 19, '#3e9b55') + O(-13, -30, 11, '#4fae63') + O(13, -30, 11, '#4fae63'));
  const casa = (x, y, w, h, c) => R(x, y - h, w, h, c, 2, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - 5} ${y - h} L${x + w / 2} ${y - h - 18} L${x + w + 5} ${y - h} Z`, '#b4532f', T, 1.2) + R(x + w / 2 - 7, y - 20, 14, 20, '#7a4f2c') + R(x + 8, y - h + 8, 12, 11, '#cdeefd') + R(x + w - 20, y - h + 8, 12, 11, '#cdeefd');

  // ------------------------------------------------------------------------------------------------- escenas de las viñetas y fotos
  const lienzo = dentro => svg(320, 150, dentro);
  const ESCENAS = {
    regalo: () => lienzo(fondo() + reloj(34, 30, 17, 6, 0) + R(236, 24, 70, 104, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(242, 30, 58, 98, '#cfe6f5') +
      persona(100, 130, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'serio', brazos: [[-18, -26], [18, -26]] }) + mesa(52, 100, 100, 40) + [70, 94, 118].map(x => arepa(x, 98)).join('') + arepa(135, 98, 14, 6, '#fff3cf') +
      persona(268, 138, 0.82, { pelo: 'corto', c: '#2f9e8f', brazos: [[-26, -34], [6, -22]] }) + R(206, 80, 46, 40, '#ff6b5e', 3, `stroke="${T}" stroke-width="1.5"`) + R(225, 80, 8, 40, '#ffd23f') + R(206, 96, 46, 7, '#ffd23f') + P('M229 80 q-18 -18 -20 -4 q0 8 20 4 q18 -18 20 -4 q0 8 -20 4', '#ffd23f', T, 1.2)),
    robot: () => lienzo(fondo('#e8f1fb', '#e6c99a', 132) + robot(140, 196, 1.72, { brazos: [[-44, -50], [44, -50]] }) + persona(262, 134, 0.62, { pelo: 'canas', c: '#8c5aa8', brazos: [[-22, -40], [26, -92]] }) + P('M266 82 L292 70', 'none', '#a96f43', 9) + P('M261 84 l6 -3 M292 70 l6 -3', 'none', T, 3)),
    amasa: () => lienzo(fondo() + robot(70, 134, 0.98, { brazos: [[-4, -24], [40, -28]] }) + mesa(22, 106, 112, 34) + arepa(70, 104, 16, 6, '#fff3cf') +
      `<g class="dib-mov">${P('M10 44 h30 M6 58 h26 M8 74 h22 M120 56 h28 M124 72 h20 M116 88 h30 M16 94 l24 -4 M112 40 l24 -8', 'none', T, 2)}</g>` +
      Array.from({ length: 17 }, (_, i) => arepa(194, 124 - i * 7.4, 19, 5)).join('') + R(170, 128, 48, 5, '#8a5a34') +
      R(256, 108, 34, 7, '#a96f43', 2) + P('M262 115 v22 M284 115 v22', 'none', '#8a5a34', 4) + persona(272, 126, 0.88, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'triste', sentado: true, brazos: [[-4, -20], [4, -20]] })),
    ventana: () => lienzo(fondo('#e9e4da', '#bdb6a8') + R(112, 16, 190, 104, '#cfe3ef', 4, `stroke="${T}" stroke-width="2.5"`) + R(112, 104, 190, 16, '#c3bda9') +
      [[148, 'largo', '#b4532f'], [202, 'corto', '#3e7a55'], [258, 'canas', '#4f6fa8']].map(([x, pelo, c], i) => persona(x, 116, 0.72, { pelo, c, brazos: i === 1 ? [[-22, -16], [28, -92]] : [[-22, -16], [20, -16]] }) + canasto(x - 17, 108, 0.8)).join('') +
      P('M207 16 V120 M112 62 H302', 'none', T, 1.2, 'opacity=".35"') + R(106, 120, 202, 7, '#a96f43') + reloj(32, 32, 17, 6, 1) + persona(66, 142, 1.1, { pelo: 'canas', c: '#8c5aa8', delantal: true, espalda: true, brazos: [[-18, -18], [18, -18]] })),
    fila: K => lienzo(fondo('#f6ead2') + R(8, 20, 58, 108, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(14, 26, 46, 102, '#fbf3df') +
      robot(46, 136, 0.9, { brazos: [[-14, -20], [44, -34]] }) + [0, 1, 2].map(i => arepa(88, 100 - i * 6, 15, 5)).join('') +
      [[132, '#b4532f', 'largo'], [204, '#3e7a55', 'corto'], [276, '#4f6fa8', 'largo']].map(([x, c, pelo], i) => `<g opacity="${i ? 0.35 : 1}">${persona(x + (i ? 10 : 0), 138, 0.86, { pelo, c, cara: 'triste', brazos: [[-28, -30], [18, -16]] })}</g>${i ? `<g class="dib-mov">${persona(x - 8, 138, 0.86, { pelo, c, cara: 'triste' }).replace('<g ', '<g opacity=".2" ')}${P(`M${x - 40} 90 h20 M${x - 44} 104 h24 M${x - 38} 118 h16`, 'none', T, 1.6)}</g>` : ''}`).join('') +
      `<g ${(K || SIN)('tazas')}>${O(150, 66, 4, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${O(163, 54, 6, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${nubeDe(222, 33, 112, 56)}${corazonRoto(193, 30, 1.15)}${taza(224, 46, 1.1)}${taza(252, 46, 1.1, '#e8845a')}</g>`),
    noche: () => lienzo(fondo('#27304f', '#3a3046') + R(16, 16, 62, 48, '#10162c', 3, `stroke="#8a93b8" stroke-width="2"`) + O(52, 34, 11, '#f5e9b0') + O(58, 30, 10, '#10162c') + P('M180 0 V26', 'none', '#8a93b8', 2) + P('M162 40 Q180 18 198 40 Z', '#ffd23f') + E(170, 98, 96, 54, '#ffe27a', 'opacity=".16"') +
      persona(100, 136, 1.05, { pelo: 'canas', c: '#8c5aa8', gafas: true, brazos: [[-20, -22], [42, -44]] }) + mesa(68, 108, 160, 34) + robot(190, 108, 0.72, { abierto: true, brazos: [[-38, -4], [38, -4]] }) + P('M142 62 l22 -4', 'none', '#e8ecf5', 3) + R(132, 59, 14, 8, '#ff6b5e', 2) +
      `<g opacity=".75">${persona(276, 140, 0.92, { pelo: 'corto', c: '#1d5a55', piel: '#8d6a58', cara: 'cerrados', brazos: [[-18, -16], [0, -54]] })}</g>` + R(240, 0, 80, 150, '#0b0f1f', 0, 'opacity=".4"')),
    conversa: K => lienzo(fondo() + reloj(30, 28, 15, 6, 0) + `<g ${(K || SIN)('amasa')}>${persona(72, 132, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, brazos: [[-12, -28], [22, -28]] })}${mesa(26, 102, 108, 38)}${arepa(78, 100, 17, 6, '#fff3cf')}</g>` +
      arepa(40, 99, 8, 4) + P('M104 100 q4 -9 15 -5 q12 3 7 8 Z', '#f6d98a', '#a8761f', 1) + arepa(112, 92, 7, 5.5) + robot(162, 136, 0.92, { brazos: [[-22, -18], [38, -42]] }) + `<g ${(K || SIN)('taza')}>${taza(202, 94, 1.5)}</g>` +
      persona(272, 138, 0.96, { pelo: 'largo', pc: '#7a6a62', c: '#c2517a', brazos: [[-30, -36], [18, -16]] })),
    reunion: () => lienzo(fondo('#eef0f6', '#cfd3df') + [76, 122, 168, 214].map((x, i) => R(x - 13, 56, 26, 30, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a'][i], 8) + cabeza(x, 48, 11, ['#4a3222', '#1f1a17', '#7a5230', '#2e2e3a'][i])).join('') +
      persona(284, 128, 1, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-30, -30], [20, -16]] }) + P('M284 82 l-3 12 3 6 3 -6 Z', '#d8465a') + R(46, 82, 200, 20, '#a96f43', 8, `stroke="${T}" stroke-width="1.5"`) + persona(24, 128, 0.8, { pelo: 'largo', c: '#7a62c2', cara: 'serio' }) +
      [70, 112, 154, 196].map((x, i) => R(x - 15, 116, 30, 34, ['#5b6a8f', '#8f5b6a', '#5b8f74', '#8f7d5b'][i], 9) + O(x, 106, 12, ['#3b2a1f', '#1f1a17', '#6b4a2b', '#33333f'][i])).join('')),
    tapa: () => lienzo(fondo('#eef0f6', '#cfd3df') + persona(72, 136, 1.05, { pelo: 'largo', c: '#7a62c2', cara: 'sorpresa', brazos: [[-20, -16], [32, -98]] }) + persona(250, 138, 1.24, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'grita', brazos: [[-44, -52], [20, -18]] }) + P('M250 79 l-4 15 4 8 4 -8 Z', '#d8465a') + mesa(20, 112, 280, 36)),
    nube: () => lienzo(fondo('#eef0f6', '#cfd3df') + nubeDe(124, 46, 150, 66) + reloj(124, 46, 23, 4, 50) + [26, 56, 86, 116, 146, 176, 206, 236, 266, 296].map((x, i) => R(x - 12, 122, 24, 28, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a', '#7a62c2'][i % 5], 8) + cabeza(x, 114 - (i % 2) * 4, 10, ['#4a3222', '#1f1a17', '#7a5230'][i % 3])).join('') + [[80, 90], [128, 94], [182, 90]].map(([x, y]) => O(x, y, 4, BLANCO, `stroke="${T}"`)).join('')),

    lluvia: () => lienzo(fondo('#f6ead2') + R(126, 14, 150, 100, '#b9d3e6', 4, `stroke="${T}" stroke-width="2.5"`) + G(126, 14, 1, lluvia(26, 148, 86)) + P('M201 14 V114', 'none', T, 2) + persona(86, 138, 1, { pelo: 'largo', c: '#ffb020', cara: 'triste', brazos: [[-18, -16], [44, -34]] })),
    botas: () => lienzo(fondo('#f6ead2') + R(120, 56, 180, 40, '#7aa7d8', 8, `stroke="${T}" stroke-width="1.5"`) + R(266, 36, 34, 22, BLANCO, 8) + P('M128 96 v38 M292 96 v38', 'none', '#8a5a34', 6) + P('M170 106 h14 v18 h12 q6 0 6 8 h-32 Z M214 106 h14 v18 h12 q6 0 6 8 h-32 Z', '#ffd23f', T, 1.4) + persona(80, 134, 0.92, { pelo: 'largo', c: '#ffb020', cara: 'sorpresa', brazos: [[-10, -10], [48, -14]] })),
    charco: () => lienzo(fondo('#cfe6f5', '#8f9aa6', 120) + lluvia(16) + E(160, 134, 96, 11, '#5fa8d3') + persona(160, 112, 1, { pelo: 'largo', c: '#ffb020', brazos: [[-34, -62], [34, -62]] }) + P('M96 128 l-18 -20 M104 122 l-8 -24 M224 128 l18 -20 M216 122 l8 -24', 'none', '#5fa8d3', 4)),
    'nina-patio': () => lienzo(R(0, 0, 320, 150, '#dcdfe4') + P('M0 40 H320 M0 74 H320 M0 112 H320 M160 12 L20 150 M160 12 L110 150 M160 12 L210 150 M160 12 L300 150', 'none', '#aab0ba', 1.4) + R(0, 0, 320, 18, '#8f96a3') + persona(160, 90, 0.32, { pelo: 'largo', c: '#555d6b', cara: 'triste' }) + E(160, 92, 12, 3, '#9aa0ab')),
    ojos: () => lienzo(R(0, 0, 320, 150, '#e0a880') + [100, 220].map((x, i) => E(x, 82, 46, 28, BLANCO, `stroke="${T}" stroke-width="3"`) + O(x, 88, 18, '#6b4a2b') + O(x, 88, 8, T) + O(x + 6, 80, 5, BLANCO) + P(i ? `M${x - 46} 30 Q${x} 34 ${x + 46} 52` : `M${x - 46} 52 Q${x} 34 ${x + 46} 30`, 'none', '#4a3222', 8)).join('') + gota(118, 128, 1.1)),
    mano: () => lienzo(R(0, 0, 320, 150, '#ffe9a8') + O(268, 34, 22, '#ffb020') + R(0, 118, 320, 32, '#7fc46a') + P('M0 96 Q70 70 128 82', 'none', '#4f7fd1', 30) + P('M320 100 Q250 76 196 84', 'none', '#e8506a', 30) + P('M124 66 q34 -8 52 12 q6 8 -4 12 q10 4 2 12 q4 8 -8 9 q-4 8 -16 4 q-22 -4 -30 -18 Z', PIEL, T, 2) + P('M200 70 q-30 -6 -46 16 q-4 12 10 11 l18 -8', '#c98b66', T, 2)),
    jefe: () => lienzo(R(0, 0, 320, 150, '#dbe4f2') + P('M96 150 L122 66 H206 L236 150 H190 L164 98 L140 150 Z', '#33415f', T, 2) + P('M126 70 L136 26 H192 L204 70 Z', '#3f4f73', T, 2) + P('M158 32 l-5 22 11 14 9 -14 -4 -22 Z', '#d8465a') + cabeza(164, 17, 12, '#2e2e3a') + P('M136 34 L112 76 M192 34 L220 76', 'none', '#33415f', 12) + persona(46, 144, 0.46, { pelo: 'corto', c: '#c2803a', cara: 'sorpresa' })),
    jarron: () => lienzo(fondo() + mesa(150, 92, 110, 44) + P('M196 92 q-18 -14 -6 -32 v-16 h26 v16 q12 18 -6 32 Z', '#5f8fd1', T, 1.6) + P('M203 44 q-8 -18 -18 -18 M206 44 q2 -22 14 -24', 'none', '#3e9b55', 2) + O(185, 25, 5, '#e8506a') + O(221, 19, 5, '#ffb020') + O(82, 44, 20, BLANCO, `stroke="${T}" stroke-width="2"`) + P('M70 34 q14 8 24 0 M68 54 q14 -8 28 0', 'none', '#d8465a', 2) + `<g class="dib-mov">${P('M20 24 h34 M12 40 h40 M22 58 h30', 'none', T, 2)}</g>`),
    barre: () => lienzo(fondo() + mesa(196, 92, 100, 44) + persona(110, 134, 0.98, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[24, -42], [34, -26]] }) + P('M130 84 L184 134', 'none', '#a96f43', 5) + P('M174 128 l22 -4 8 16 -30 2 Z', '#e8c15a', T, 1.2) + [[210, 132], [224, 126], [236, 136], [252, 130]].map(([x, y]) => P(`M${x} ${y} l10 -3 -4 9 Z`, '#5f8fd1', T, 0.8)).join('') + O(40, 124, 12, BLANCO, `stroke="${T}" stroke-width="2"`)),
    'mira-mesa': () => lienzo(fondo() + mesa(150, 92, 120, 44) + persona(84, 134, 1.08, { pelo: 'largo', c: '#c2517a', cara: 'sorpresa', brazos: [[-16, -30], [30, -50]] }) + P('M188 70 l-8 -12 M210 66 v-14 M232 70 l8 -12', 'none', T, 2)),
    gato: () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + gato(88, 138, 1.15) + P('M118 74 h26', 'none', T, 1.4, 'stroke-dasharray="3 5"')),
    'gato-mojado': () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + E(86, 138, 54, 7, '#7ec3e8') + gato(86, 136, 1.15) + [[54, 62], [66, 94], [112, 60], [124, 92], [96, 48], [188, 56], [236, 52]].map(([x, y]) => gota(x, y, 0.45)).join('') + P('M74 90 l-5 -9 M98 92 l6 -10', 'none', T, 1.4)),
    sopa: () => lienzo(fondo('#f6ead2', '#d9bd8c') + [60, 116].map((x, i) => persona(x, 124, 0.9, { pelo: i ? 'largo' : 'corto', c: i ? '#7a62c2' : '#2f9e8f', cara: 'abajo', brazos: [[-10, -42], [10, -42]] }) + E(x, 78, 17, 13, '#7fd0ff', 'opacity=".35"') + R(x - 10, 78, 20, 27, T, 4) + R(x - 7, 81, 14, 19, '#bfe9ff', 2)).join('') +
      R(262, 66, 34, 62, '#8a5a34', 4) + R(252, 108, 54, 8, '#a96f43', 2) + P('M258 116 v26 M300 116 v26', 'none', '#8a5a34', 5) + persona(204, 134, 0.98, { pelo: 'calvo', c: '#8f7d5b', gafas: true, brazos: [[-18, -18], [44, -40]] }) + mesa(24, 106, 262, 36) + P('M236 100 h28 q-4 12 -14 12 t-14 -12 Z', BLANCO, T, 1.4) + P('M244 94 q-3 -5 1 -9 M254 94 q3 -5 -1 -9', 'none', '#9aa3b5', 1.5)),
    rio: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 62, 158, 88, '#8a7350') + R(162, 62, 158, 88, '#4aa3d8') + R(0, 54, 158, 12, '#a89a72') + R(162, 54, 158, 12, '#5cae5a') + R(158, 0, 4, 150, BLANCO) +
      [[28, 90], [90, 122], [128, 84], [54, 132]].map(([x, y], i) => R(x, y, 18, 10, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i], 3, `transform="rotate(${i * 27} ${x} ${y})"`)).join('') + arbol(200, 58, 0.8) + arbol(284, 58, 0.9) + pez(204, 92, 0.9) + pez(268, 112, 1, '#ffd23f') + pez(226, 134, 0.7, '#e8506a')),
    cuadra: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(18, 116, 66, 56, '#f3d9a4') + casa(100, 116, 72, 62, '#c7e0b4') + casa(190, 116, 60, 52, '#f1c1b0') + arbol(286, 116, 1.1) + R(0, 116, 320, 34, '#c9ccd4') + R(0, 132, 320, 18, '#8f949e') + R(260, 96, 18, 22, '#3e9b55', 3, `stroke="${T}" stroke-width="1.2"`) + R(257, 92, 24, 5, '#2f7d44')),
    'parque-lleno': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 74, 320, 76, '#7fc46a') + arbol(26, 82) + arbol(296, 84, 1.1) + P('M0 150 Q150 80 320 104', 'none', '#e6d3a8', 16) +
      [[62, 104, 0.5], [100, 132, 0.62], [134, 98, 0.48], [168, 124, 0.6], [206, 100, 0.52], [238, 136, 0.62], [276, 118, 0.52], [40, 138, 0.55]].map(([x, y, s], i) => persona(x, y, s, { pelo: ['corto', 'largo', 'canas'][i % 3], c: ['#e8506a', '#4f7fd1', '#c2803a', '#7a62c2'][i % 4], brazos: i % 2 ? [[-30, -60], [20, -16]] : undefined })).join('') + O(186, 90, 7, BLANCO, `stroke="${T}"`)),
    'parque-nuevo': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 100, 320, 50, '#7fc46a') + P('M40 112 L70 40 H96 V112 M96 44 Q130 56 150 112', 'none', '#e8506a', 6) + P('M60 62 h36 M52 82 h44', 'none', '#e8506a', 4) + P('M180 112 L202 36 H268 L290 112', 'none', '#4f7fd1', 6) + P('M218 36 V88 M236 36 V88', 'none', T, 2) + R(210, 88, 34, 7, '#ffb020', 2) + arbol(18, 106, 0.8) + persona(306, 146, 0.72, { pelo: 'calvo', c: '#8f7d5b', cara: 'triste', gafas: true, brazos: [[-26, -14], [12, -14]] }) + P('M286 146 l-8 -30', 'none', '#8a5a34', 3)),
    alcalde: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(14, 82, 48, 38, '#f3d9a4') + R(0, 82, 320, 68, '#8f949e') + E(208, 122, 70, 18, '#4a4038') + P('M162 116 q8 -30 46 -30 t46 30 Z', '#d8465a', T, 2) + P('M180 112 q6 -16 26 -16 v16 Z M214 96 q18 0 24 16 h-24 Z', '#cdeefd', T, 1.2) + E(208, 122, 52, 8, '#5c4e42') + E(112, 134, 26, 8, '#4a4038') + E(292, 140, 20, 6, '#4a4038') + persona(86, 118, 0.92, { pelo: 'calvo', c: '#33415f', cara: 'feliz', brazos: [[-18, -16], [30, -62]] }) + P('M72 78 L92 112', 'none', '#ffd23f', 6)),
    'rio-pez': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 44, 320, 106, '#8a7350') + [[22, 74], [70, 112], [250, 70], [284, 122], [208, 134], [118, 62], [40, 134]].map(([x, y], i) => R(x, y, 22, 12, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i % 4], 4, `transform="rotate(${i * 33} ${x} ${y})"`)).join('') + pez(160, 100, 2.4) + R(125, 99, 26, 17, '#eef7fb', 5, `stroke="${T}" stroke-width="1.4"`) + P('M129 105 h18 M129 111 h18 M151 102 Q166 92 176 96', 'none', '#6f9fb8', 1.4)),
    bolsas: () => lienzo(fondo('#e8f1fb', '#c9ccd4') + persona(160, 138, 1.2, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[-52, -34], [52, -34]] }) +
      [[70, 96], [90, 108], [108, 94], [80, 122], [100, 128], [212, 96], [232, 108], [248, 92], [222, 124], [244, 128]].map(([x, y]) => P(`M${x - 11} ${y - 6} h22 l3 22 q-14 7 -28 0 Z`, '#f2f5f9', '#6c7787', 1.2) + P(`M${x - 7} ${y - 6} q0 -9 5 -9 M${x + 7} ${y - 6} q0 -9 -5 -9`, 'none', '#6c7787', 1.2)).join('') +
      R(152, 92, 16, 34, '#4f7fd1', 5, `stroke="${T}" stroke-width="1.5"`) + R(154, 85, 12, 8, '#33415f', 2)),
    hospital: () => lienzo(fondo('#e7f2f0', '#c3d3d4', 96) + R(18, 20, 44, 76, '#9fc4c2', 2, `stroke="${T}"`) + R(250, 14, 34, 34, BLANCO, 5, `stroke="${T}"`) + P('M267 20 v22 M256 31 h22', 'none', '#d8465a', 7) +
      [[44, 118], [140, 132], [70, 144]].map(([x, y], i) => R(x - 8, y - 4, 84, 8, '#d9dde6', 3) + R(x + 8, y - 17, 52, 15, ['#7aa7d8', '#c2803a', '#7a62c2'][i], 7, `stroke="${T}"`) + cabeza(x + 2, y - 12, 9) + P(`M${x + 60} ${y - 8} h14`, 'none', T, 5)).join('') +
      persona(270, 140, 1.05, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-32, -58], [16, -16]] }) + P('M270 88 l-3 13 3 7 3 -7 Z', '#d8465a')),
    cancha: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 66, 320, 84, '#5cae5a') + P('M16 78 H304 V142 H16 Z M160 78 V142', 'none', BLANCO, 2) + O(160, 110, 20, 'none', `stroke="${BLANCO}" stroke-width="2"`) + P('M16 94 H2 V128 H16 M304 94 h14 V128 h-14', 'none', BLANCO, 3) +
      [[52, 114, '#e8506a'], [94, 136, '#4f7fd1'], [124, 104, '#e8506a'], [196, 130, '#4f7fd1'], [232, 108, '#e8506a'], [272, 134, '#4f7fd1']].map(([x, y, c], i) => persona(x, y, 0.5, { c, pelo: i % 2 ? 'largo' : 'corto', brazos: [[-28, -44], [28, -30]] })).join('') + O(164, 128, 7, BLANCO, `stroke="${T}" stroke-width="1.5"`)),
    bus: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 124, 320, 26, '#8f949e') + R(30, 26, 256, 94, '#ffb020', 14, `stroke="${T}" stroke-width="2"`) + [46, 94, 142, 190].map(x => R(x, 40, 40, 38, '#dff2fb', 5, `stroke="${T}"`) + R(x + 9, 60, 22, 18, '#5b6a8f', 5)).join('') + R(242, 40, 32, 74, '#dff2fb', 5, `stroke="${T}"`) + P('M258 40 v74 M30 92 h206', 'none', T, 1.4) + [80, 236].map(x => O(x, 122, 16, T) + O(x, 122, 6, '#c9ccd4')).join('') + reloj(300, 28, 14, 3, 0)),
    perro: () => lienzo(R(0, 0, 320, 150, '#e8f1fb') + E(150, 128, 120, 16, '#7aa7d8') + E(148, 104, 66, 30, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + O(214, 94, 28, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + P('M196 74 q-22 6 -14 38 q16 2 18 -30 Z', '#8a5a34', T, 1.4) + P('M214 90 q7 5 14 0', 'none', T, 2) + O(240, 100, 5, T) + P('M86 100 q-30 -8 -22 -28', 'none', '#c68a52', 10) + P('M254 52 h14 l-14 14 h14 M280 24 h18 l-18 18 h18', 'none', '#4f6fa8', 3)),
    'libro-lluvia': () => svg(320, 130, R(0, 0, 320, 130, '#22385f') + lluvia(30, 320, 112) + E(160, 118, 120, 8, '#3a5a8a') + P('M142 96 L134 114 h-10 M180 96 L188 114 h10', 'none', '#f5e9d0', 6) + R(124, 20, 74, 78, '#d8465a', 6, `stroke="${T}" stroke-width="2"`) + R(134, 20, 64, 70, '#fbf3df', 3, `stroke="${T}"`) + R(124, 20, 14, 78, '#a82f44', 4) + O(152, 48, 4, T) + O(180, 48, 4, T) + P('M154 68 q12 -10 24 0', 'none', T, 2.4) + P('M196 62 Q222 70 228 84', 'none', '#f5e9d0', 5) + R(212, 82, 44, 30, '#c68a52', 5, `stroke="${T}" stroke-width="2"`) + P('M224 82 q0 -12 20 0', 'none', T, 2.6) + R(212, 94, 44, 5, '#8a5a34')),
    'libro-ventana': () => svg(320, 120, R(0, 0, 320, 120, '#f6ead2') + R(150, 10, 130, 82, '#bfe3fb', 4, `stroke="${T}" stroke-width="2.5"`) + O(252, 34, 14, '#ffb020') + P('M215 10 V92', 'none', T, 2) + R(40, 92, 258, 9, '#a96f43', 2) + R(78, 28, 56, 62, '#d8465a', 5, `stroke="${T}" stroke-width="2"`) + R(86, 28, 48, 56, '#fbf3df', 3, `stroke="${T}"`) + O(100, 50, 3.4, T) + O(120, 50, 3.4, T) + P('M100 64 q10 9 20 0', 'none', T, 2.4) + P('M94 90 q-4 14 -14 18 M118 90 q4 14 14 18', 'none', T, 5)),
  };

  // ---------------------------------------------------------------------------------------------------------------- piezas
  // Cada tipo recibe (pieza, T(i) → letrero, K(marca)) y devuelve el cuerpo; `clase` añade variantes a la raíz.
  const p = (cls, t) => `<p class="${cls}">${t}</p>`;
  const resto = (z, desde, T, cls) => z.f.slice(desde).map((_, i) => p(cls, T(i + desde))).join('');
  const num = h => h.replace(/: (\d[\d ]*)(?![^<>]*>)(?=<|$)/, ': <b class="dib-num">$1</b>');
  const litros = () => svg(40, 40, gota(20, 22, 1.1), 'dib-gota');
  const TIPOS = {
    // Infografía: la casa partida, con una gota por cuarto.
    casa: (z, T, K) => p('dib-tit', T(0)) + `<div class="dib-techo" aria-hidden="true"></div><div ${K('gotas', 'dib-cuartos')} aria-hidden="true">${z.cuartos.map(([n, l], i) => `<span class="dib-cuarto c${i}" style="--g:${Math.min(100, Math.round(20 + l * 0.82))}%">${litros()}<small>${esc(n)}</small></span>`).join('')}</div>` + p('dib-cifra', T(1)) + resto(z, 2, T, 'dib-txt'),
    tabla: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-filas">${z.f.slice(1, 1 + z.n).map((_, i) => `<li>${num(T(i + 1))}</li>`).join('')}</ul>` +
      (z.escala ? `<div class="dib-escala" aria-hidden="true">${[...'ABCDEFG'].map((l, i) => `<span class="e${i}${l === z.escala ? ' on' : ''}">${l}</span>`).join('')}</div>` : '') + resto(z, 1 + z.n, T, 'dib-nota'),
    barras: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-medidas">${z.v.map((v, i) => `<li><span>${T(i + 1)}</span><i class="dib-barra ${z.c?.[i] || 'bien'}" style="--w:${Math.round(100 * v / Math.max(...z.v, z.tope || 0))}%" aria-hidden="true"></i></li>`).join('')}</ul>` + resto(z, 1 + z.v.length, T, 'dib-nota'),
    ducha: (z, T) => svg(320, 96, R(0, 0, 320, 96, '#e3f2fb', 10) + P('M20 96 V16 H62 v8', 'none', '#6c7787', 6) + P('M40 36 q22 -20 44 0 Z', '#9aa7b8', T0, 1.4) + [46, 54, 62, 70, 78].map((x, i) => P(`M${x} ${42 + i % 2 * 4} l${i - 2} 14 M${x + (i - 2) * 1.8} ${66 + i % 2 * 4} l${i - 2} 14`, 'none', '#38a3dd', 3)).join('') +
      P('M146 20 h44 M146 76 h44 M150 20 q0 20 18 28 q-18 8 -18 28 M186 20 q0 20 -18 28 q18 8 18 28', 'none', T0, 3) + P('M157 30 h22 l-11 14 Z M154 76 q14 -20 28 0 Z', '#ffb020') + O(262, 48, 28, '#ffd23f', `stroke="${T0}" stroke-width="2"`) + O(252, 40, 3.5, T0) + O(272, 40, 3.5, T0) + P('M246 56 q16 18 32 0', 'none', T0, 3)) +
      p('dib-tit', T(0)) + p('dib-txt', T(1)) + p('dib-txt', T(2)) + svg(320, 46, P('M134 0 h52 v18 h26 L160 46 108 18 h26 Z', '#2f86d6'), 'dib-art dib-flechota') +
      `<div class="dib-balde">${svg(70, 62, P('M10 18 Q35 -6 60 18', 'none', T0, 3) + P('M8 18 H62 L54 60 H16 Z', '#7aa7d8', T0, 2) + E(35, 18, 27, 5, '#38a3dd', `stroke="${T0}"`))}${p('dib-cifra', T(3))}</div>`,
    alerta: (z, T) => svg(320, 90, R(0, 0, 320, 90, '#fdecea', 10) + P('M24 28 H84 q14 0 14 16 v6', 'none', '#7d8ea3', 14) + R(50, 8, 8, 18, '#7d8ea3') + R(36, 4, 36, 8, '#33415f', 3) + gota(98, 70, 0.8) +
      R(180, 10, 112, 74, BLANCO, 6, `stroke="${T0}" stroke-width="1.6"`) + R(180, 10, 112, 16, '#b4232c', 6) + Array.from({ length: 21 }, (_, i) => { const x = 190 + (i % 7) * 15, y = 36 + Math.floor(i / 7) * 16; return R(x - 5, y - 6, 11, 12, '#eef0f6', 2) + P(`M${x - 4} ${y - 5} l9 10 M${x + 5} ${y - 5} l-9 10`, 'none', '#b4232c', 1.8); }).join('')) +
      p('dib-grito', T(0)) + resto(z, 1, T, 'dib-grande'),
    etiqueta: (z, T) => `<div class="dib-aparato">${svg(100, 110, R(0, 0, 100, 110, '#eef3f8', 10) + R(26, 12, 48, 34, BLANCO, 5, `stroke="${T0}" stroke-width="2"`) + R(44, 7, 12, 6, '#9aa7b8', 2) + P('M20 50 H80 Q80 78 60 82 V96 H40 V82 Q20 78 20 50 Z', BLANCO, T0, 2) + E(50, 51, 30, 6, '#cdeefd', `stroke="${T0}" stroke-width="1.5"`))}<div class="dib-sticker">${p('dib-tit', T(0))}${z.f.slice(1).map((_, i) => p('dib-txt', z.lupa ? T(i + 1).replace(z.lupa, `<span class="dib-lupa">${z.lupa}</span>`) : T(i + 1))).join('')}</div></div>`,
    pie: (z, T) => `<div class="dib-marca">${svg(40, 40, O(20, 20, 19, '#0f6fb5') + gota(20, 20, 0.95, '#bfe9ff'))}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>` + resto(z, 2, T, 'dib-gris'),
    qr: (z, T) => p('dib-tit', T(0)) + `<div class="dib-movil">${svg(90, 90, R(0, 0, 90, 90, BLANCO, 6) + [[6, 6], [60, 6], [6, 60]].map(([x, y]) => R(x, y, 24, 24, '#111') + R(x + 4, y + 4, 16, 16, BLANCO) + R(x + 8, y + 8, 8, 8, '#111')).join('') + Array.from({ length: 121 }, (_, i) => { const x = i % 11, y = Math.floor(i / 11); return (x < 5 && y < 5) || (x > 5 && y < 5) || (x < 5 && y > 5) || (i * 7 + x * y) % 3 ? '' : R(6 + x * 7.1, 6 + y * 7.1, 6, 6, '#111'); }).join('') + [[38, 8], [38, 22], [46, 34], [8, 40], [22, 46], [74, 40], [60, 52], [40, 62], [52, 74], [70, 66], [76, 78], [38, 48]].map(([x, y]) => R(x, y, 7, 7, '#111')).join(''), 'dib-codigo')}` +
      `<div class="dib-tel" aria-hidden="true"><span style="--h:78%"><i></i><small>tú</small></span><span style="--h:52%"><i></i><small>tu cuadra</small></span></div></div>` + resto(z, 1, T, 'dib-txt'),
    // Cómic: cartelas arriba, globos, el dibujo y encima las onomatopeyas y los letreros de la pared.
    vineta: (z, T, K) => {
      const de = re => z.f.map((_, i) => i).filter(i => re.test(z.g[i]));
      const globo = i => { const [k, lado = 'izq'] = z.g[i].split(':'); return `<p ${z.tapa === i ? K('tapa', `dib-g ${k} ${lado} encima`) : `class="dib-g ${k} ${lado}"`}>${T(i)}</p>`; };
      const cartela = i => p('dib-cartela', T(i));
      return de(/^cartela(?!:abajo)/).map(cartela).join('') + (de(/^(liso|cuadrado|redondo|grito|nube)/).length ? `<div class="dib-globos">${de(/^(liso|cuadrado|redondo|grito|nube)/).map(globo).join('')}</div>` : '') +
        `<div class="dib-escena">${ESCENAS[z.esc](K)}${de(/^ono/).map(i => p(`dib-ono ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}${de(/^letrero/).map(i => p(`dib-letrero ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}</div>` + de(/^cartela:abajo/).map(cartela).join('');
    },
    portada: (z, T) => `<div class="dib-cabecera" aria-hidden="true"><span>${esc(z.medio)}</span></div>` + p('dib-cabeza', T(0)) +
      svg(320, 74, R(0, 0, 320, 74, '#cfe6f5', 8) + casa(14, 52, 44, 28, '#f3d9a4') + casa(258, 52, 44, 28, '#f1c1b0') + R(0, 52, 320, 22, '#8f949e') + persona(96, 66, 0.46, { c: '#e8506a' }) + persona(228, 68, 0.5, { c: '#7a62c2', pelo: 'largo' }) + [140, 178].map(x => O(x, 60, 10, 'none', `stroke="${T0}" stroke-width="2.4"`)).join('') + P('M140 60 L152 44 H170 L178 60 M152 44 l8 16 H140 M170 44 l-3 -7 h6', 'none', '#b4232c', 2.6)) + `<p class="dib-columna">${z.f.slice(1).map((_, i) => T(i + 1)).join(' ')}</p>`,
    opinion: (z, T) => `<figure class="dib-retrato">${svg(320, 108, R(0, 0, 320, 108, '#f6ead2', 8) + R(168, 14, 136, 94, '#c8553d', 4) + R(180, 40, 44, 68, '#7a4f2c') + R(234, 40, 60, 38, '#cdeefd', 3, `stroke="${T0}"`) + [246, 264, 282].map(x => arepa(x, 68, 8, 4)).join('') + P('M164 30 H308 L300 16 H172 Z', '#ffd23f', T0, 1.4) + persona(70, 108, 1.1, { pelo: 'largo', c: '#2f9e8f', delantal: true, brazos: [[-20, -18], [24, -30]] }) + [122, 150].map(x => R(x - 13, 82, 26, 4, '#a96f43') + P(`M${x} 86 v20 M${x - 8} 106 h16`, 'none', '#8a5a34', 3) + taza(x, 81, 0.6)).join(''))}<figcaption>${T(z.f.length - 1)}</figcaption></figure>` + `<blockquote>${z.f.slice(0, -1).map((_, i) => T(i)).join(' ')}</blockquote>`,
    // Carta o nota pegada. v: 'papel' | 'corcho' | 'azul' | 'redaccion'; cab: el primer letrero es el encabezado; firma: el último firma.
    carta: (z, T) => {
      const ini = z.cab ? 1 : 0, fin = z.firma ? z.f.length - 1 : z.f.length;
      return `<div class="dib-hojita">${z.v === 'corcho' ? '<i class="dib-pin" aria-hidden="true"></i>' : ''}${z.mancha ? '<i class="dib-mancha" aria-hidden="true"></i>' : ''}${z.cab ? p('dib-tit', T(0)) : ''}<p class="dib-cuerpo">${z.f.slice(ini, fin).map((_, i) => T(i + ini)).join(' ')}</p>${z.firma ? p('dib-firma', T(z.f.length - 1)) : ''}</div>`;
    },
    mapa: (z, T, K) => {
      const autos = n => svg(120, 30, Array.from({ length: n }, (_, i) => R(4 + i * 29, 10, 22, 11, ['#e8506a', '#4f7fd1', '#ffb020', '#7a62c2'][i % 4], 4, `stroke="${T0}"`) + O(9 + i * 29, 22, 3, T0) + O(21 + i * 29, 22, 3, T0)).join(''), 'dib-autos');
      const nubeR = svg(70, 40, `<g fill="#9aa0ab">${O(22, 24, 13, '#9aa0ab')}${O(38, 18, 15, '#9aa0ab')}${O(52, 26, 12, '#9aa0ab')}${R(20, 24, 34, 14, '#9aa0ab', 7)}</g>`, 'dib-nube');
      const manzanas = '<i class="dib-manzanas" aria-hidden="true"></i>';
      return `<div class="dib-plano"><div ${K('roja', 'dib-calle roja')}>${autos(4)}${p('dib-txt', T(2))}</div>${manzanas}<div ${K('verde', 'dib-calle verde')}>${svg(46, 52, arbol(23, 50, 0.85), 'dib-arbolito')}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>${manzanas}<div class="dib-calle roja">${nubeR}${p('dib-txt', T(3))}</div></div>`;
    },
    cartel: (z, T) => `<div class="dib-poster">${p('dib-g liso centro', T(0))}${ESCENAS['libro-lluvia']()}${resto(z, 1, T, 'dib-amarillo')}</div>`,
    linea: (z, T) => {
      const tope = Math.max(...z.v), pts = z.v.map((v, i) => [40 + i * 80, 108 - 92 * v / tope]);
      return p('dib-tit', T(0)) + p('dib-aviso', T(1 + z.v.length)) + svg(320, 120, R(0, 0, 320, 120, '#ffffff', 8) + P('M12 108 H308', 'none', '#9aa3b5', 1.5) + pts.map(([x]) => P(`M${x} 108 V14`, 'none', '#e4e7ef', 1)).join('') + P(`M${pts.map(q => q.join(' ')).join(' L')}`, 'none', '#1d6fd0', 3.5) + pts.map(([x, y]) => O(x, y, 5, '#1d6fd0', `stroke="${BLANCO}" stroke-width="2"`)).join('') + P('M200 4 V44 M193 35 L200 45 L207 35', 'none', '#b4232c', 3)) +
        `<ul class="dib-semanas">${z.v.map((_, i) => `<li>${T(i + 1)}</li>`).join('')}</ul>` + resto(z, 2 + z.v.length, T, 'dib-grande');
    },
    notita: (z, T) => `<div class="dib-hojita mano">${p('dib-cuerpo', `${T(0)} ${T(1)}`)}${ESCENAS['libro-ventana']()}${p('dib-nino', T(2))}<div class="dib-respuesta">${p('dib-tit', T(3))}${svg(150, 46, P('M4 26 H100 M90 16 L102 26 L90 36', 'none', '#b4232c', 4) + R(112, 4, 30, 40, '#9c6b43', 3, `stroke="${T0}" stroke-width="1.5"`) + O(136, 25, 2, '#ffd23f') + P('M52 20 C40 12 44 3 52 9 C60 3 64 12 52 20 Z', '#e8506a'))}</div></div>`,
    anuncio: (z, T) => p('dib-enormidad', T(0)) + svg(320, 90, R(0, 0, 320, 90, '#fff3c4', 10) + E(160, 52, 52, 30, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + O(206, 46, 18, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + E(222, 50, 9, 7, '#e87898', `stroke="${T0}"`) + O(208, 38, 2.6, T0) + P('M196 56 q8 7 16 1', 'none', T0, 2) + P('M192 28 l8 -12 8 14 Z', '#f59ab5', T0, 1.6) + P('M130 76 v10 M150 80 v8 M172 80 v8 M190 76 v10', 'none', '#e87898', 8) + R(146, 20, 24, 5, T0, 2) + O(158, 8, 8, '#ffd23f', `stroke="${T0}" stroke-width="1.5"`) + P('M70 30 l12 8 M66 52 h14 M250 30 l-12 8 M256 52 h-14', 'none', '#ffb020', 4)),
    menuda: (z, T) => resto(z, 0, T, 'dib-gris'),
    // ---- piezas cortas de la explicación ----
    titular: (z, T) => p('dib-cabeza', T(0)) + (z.esc ? ESCENAS[z.esc]() : '') + resto(z, 1, T, 'dib-txt'),
    dato: (z, T) => resto(z, 0, T, 'dib-cifra'),
    voz: (z, T) => `<div class="dib-quien">${svg(44, 48, R(7, 30, 30, 18, z.c || '#7a62c2', 8) + cabeza(22, 20, 15, '#4a3222', z.cara || 'feliz'))}<div>${resto(z, 0, T, 'dib-g liso izq')}</div></div>`,
    foto: (z, T) => `<figure class="dib-marco">${ESCENAS[z.esc]()}${z.f?.length ? `<figcaption>${z.f.map((_, i) => T(i)).join(' ')}</figcaption>` : ''}</figure>`,
    enorme: (z, T) => resto(z, 0, T, 'dib-enormidad'),
    rojo: (z, T) => resto(z, 0, T, 'dib-grande'),
    globo: (z, T) => (z.g === 'cartela' ? p('dib-cartela', T(0)) : `<div class="dib-quien ${z.g}">${svg(44, 48, R(7, 30, 30, 18, z.c || '#2f9e8f', 8) + cabeza(22, 20, 15, z.calvo ? 'none' : '#4a3222', z.g === 'grito' ? 'serio' : 'feliz') + (z.g === 'grito' ? E(22, 28, 6, 5, '#7a1f2b') : ''))}<div>${p(`dib-g ${z.g} izq`, T(0))}</div></div>`),
    mensaje: (z, T) => resto(z, 0, T, 'dib-chat'),
    flecha: (z, T) => `<div class="dib-causa">${p('dib-txt', T(0))}${svg(60, 24, P('M2 12 H46 M36 3 L48 12 L36 21', 'none', '#2f86d6', 5))}${p('dib-txt', T(1))}</div>`,
    yogur: (z, T) => `<div class="dib-envase">${p('dib-enormidad', T(0))}${svg(160, 74, R(0, 0, 160, 74, '#e8f1fb', 8) + P('M52 14 H108 L100 68 H60 Z', BLANCO, T0, 2) + R(48, 7, 64, 9, '#4f7fd1', 4, `stroke="${T0}"`) + O(80, 42, 12, '#e8506a') + P('M80 30 q4 -8 10 -7', 'none', '#3e9b55', 3))}${resto(z, 1, T, 'dib-gris')}</div>`,
    jugo: (z, T) => `<div class="dib-envase">${svg(320, 108, R(0, 0, 320, 108, '#f3e4f2', 8) + [[70, 52, 30], [128, 40, 36], [196, 56, 34], [252, 40, 28], [160, 78, 24], [96, 82, 20]].map(([x, y, r]) => Array.from({ length: 9 }, (_, i) => O(x + [0, -1, 1, -1, 1, 0, 0, -1.4, 1.4][i] * r * 0.45, y + [0, -0.7, -0.7, 0.7, 0.7, -1.1, 1.1, 0, 0][i] * r * 0.45, r * 0.36, i % 2 ? '#5b1f6b' : '#7a2f8f', 'stroke="#3a1046"')).join('') + P(`M${x} ${y - r * 0.8} q8 -12 18 -9`, 'none', '#3e9b55', 4)).join(''))}${p('dib-tit', T(0))}${resto(z, 1, T, 'dib-gris')}</div>`,
    grupo: z => z.partes.map(q => pieza(q, null, { alt: false })).join(''),
  };

  function pieza(z, F, o = {}) {
    const T = i => (F ? F(i) : fmt(z.f[i])), K = marcador(o.luz);
    const alt = o.alt === false || !z.alt ? '' : `<span class="dib-alt">${esc(z.alt)}</span>`;
    return `<div class="dib dib-${z.t}${z.bn ? ' bn' : ''}${z.t === 'carta' ? ` ${z.v}` : ''}">${alt}${TIPOS[z.t](z, T, K)}</div>`;
  }
  const marcas = z => [...pieza(z).matchAll(/data-m="([\w-]+)"/g)].map(m => m[1]);
  // De la luz de un ejercicio, las partes dibujadas del párrafo n.
  const deLuz = (luz, n) => (luz || []).filter(l => l[0] === n && l[1][0] === '#').map(l => l[1].slice(1));

  return { TIPOS, ESCENAS, pieza, marcas, deLuz };
})();
;
//#archivo js/games/lectura-escena.js
// Ejercicios de lectura en los que el texto es la escena (spec 2026-11-24-lectura-explora). Mundo 1, «Estrategias de lectura».
// Van por datos: cada lección pone su texto (`doc`), así que sirven para los demás mundos. Piezas en hoja-kit.js.
{
  const { esc, fmt, hoja, completo, cabeza, zona, zonas, toca, hilos, ordena, oraciones } = HOJA;
  const primera = (p, n) => oraciones(p, n)[0];
  const hueco = (t, rot) => esc(t).replace(/\[(\d)\]/g, (_, i) => zona(+i, rot?.[+i] || '', 'en-linea'));
  const tarjeta = (t, i, attr, dentro = '') => `<section class="hj-portada" ${attr}><h5>${esc(t[0])}</h5><p>${esc(t[1])}</p>${dentro}</section>`;

  // --------------------------------------------------------------------------------------------------------- prelectura
  // Se apuesta con los bordes; al comprobar se levanta la cortina y se enciende lo que lo prueba.
  zonas('antes-de-leer', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja({ ...p, trozos: null }, { cls: 'cortina' })}<p class="hj-frase">${hueco(p.frase, p.rot)}</p>`,
    final: root => root.querySelector('.hj-hoja').classList.remove('cortina'),
  });
  // De cada pregunta, un hilo al borde que la responde.
  hilos('hilo-bordes', {
    destinos: () => 4, rot: (p, i) => ['título', 'autor', 'fuente', 'fecha'][i],
    escena: p => `<article class="hj-hoja hj-bordes"><h4 data-t="0" tabindex="0" role="button">${esc(p.doc.title)}</h4>${['autor', 'fuente', 'fecha'].map((k, i) => `<p data-t="${i + 1}" tabindex="0" role="button"><small>${k}</small>${esc(p.doc.ficha[k])}</p>`).join('')}</article>`,
    ayuda: 'Tira un hilo desde cada pregunta hasta el borde que la responde, o toca la pregunta y luego el borde.',
  });
  // Solo se ve el comienzo de cada párrafo; al comprobar se abren los párrafos.
  zonas('donde-mirar', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => `<article class="hj-hoja velada${p.doc.piezas ? ' dibujada' : ''}">${cabeza(p.doc)}${p.doc.paras.map((t, i) => {
      const n = i + 1, l = p.luz.find(x => x[0] === n), antes = `<span class="hj-marg">${zona(i, '', '', `párrafo ${n}`)}</span>`, z = p.doc.piezas?.[i];
      // En una pieza dibujada se ven la forma y su primer letrero; los demás quedan tapados.
      if (z) return HOJA.parr(n, DIB.pieza(z, k => { const h = HOJA.luzDe(z.f[k], n, l ? [l] : []); return k ? `<span class="hj-velo">${h}</span>` : h; }, { alt: false, luz: DIB.deLuz(l ? [l] : [], n) }), { antes, dib: true });
      const a = primera(p, n);
      return HOJA.parr(n, `${fmt(a)} <span class="hj-velo">${HOJA.luzDe(t.slice(a.length).trim(), n, l ? [l] : [])}</span>`, { antes });
    }).join('')}</article>`,
    ayuda: 'Solo se ven los comienzos. Lleva cada pregunta al margen del párrafo donde la buscarías.',
    final: root => root.querySelector('.hj-hoja').classList.remove('velada'),
  });
  // Cuatro portadas sin abrir: para qué se escribió cada texto.
  zonas('portadas', {
    rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, '', zona(i, 'va a…'))).join('')}</div>`,
  });
  // Una frase suelta de cada texto: de qué fuente salió.
  hilos('voz-de-la-fuente', {
    destinos: p => p.portadas.length, rot: (p, i) => p.portadas[i][0],
    escena: p => `<div class="hj-estante">${p.portadas.map((t, i) => tarjeta(t, i, `data-t="${i}" tabindex="0" role="button"`)).join('')}</div>${HOJA.dibujo(p)}`,
    ayuda: 'Tira un hilo desde cada frase hasta la fuente de donde salió, o toca la frase y luego la fuente.',
  });
  const suya = (p, n, T) => hoja(p, { nums: n, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  const claves = p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`));
  const dicho = p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · ');
  toca('comprueba-apuesta', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `<p class="hj-apuesta"><small>la apuesta</small>${esc(p.apuesta)}</p>${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  const lista = (p, T) => `<ul class="hj-lista">${p.lineas.map((t, i) => `<li>${T(i, t)}</li>`).join('')}</ul>`;
  const encoge = root => { const l = root.querySelector('.hj-lista'); l.classList.add('corta'); };
  toca('preguntas-previas', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Se tachan: ${p.va.map(i => p.lineas[i]).join(' · ')}`, final: encoge,
    ayuda: 'Toca una pregunta para tacharla; otro toque la devuelve.', escena: (p, T) => `<article class="hj-hoja">${cabeza(p.doc)}</article>${lista(p, T)}` });
  ordena('orden-fuentes', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>lo que necesitas saber</small>${esc(p.busca)}</p>` });

  // ---------------------------------------------------------------------------------------------- idea central y mapa
  ordena('ordena-texto', { tiras: p => p.tiras, cabeza: p => `<article class="hj-hoja">${cabeza(p.doc)}</article>` });
  zonas('mapa-margen', {
    rot: (p, i) => `párrafo ${i + 1}`,
    escena: p => hoja(p, { parr: n => ({ antes: `<span class="hj-marg">${zona(n - 1, '¿qué hace?')}</span>` }) }),
    ayuda: 'Lleva cada nota al margen de su párrafo. Sobra una.',
  });
  zonas('talla-idea', {
    rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: [p.p] })}<div class="hj-tallas">${p.rot.map((t, i) => `<div class="t${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  toca('tacha-resumen', { modo: 'tacha', claves: p => p.lineas.map((_, i) => i), texto: p => `Queda: ${p.lineas.filter((_, i) => !p.va.includes(i)).join(' ')}`, final: encoge,
    ayuda: 'Toca una oración para tacharla; otro toque la devuelve.', escena: (p, T) => `${lista(p, T)}${completo(p.docs || p.doc)}` });
  toca('subraya-tesis', { modo: 'subraya', claves, texto: dicho, escena: (p, T) => `${suya(p, p.nums, T)}${completo(p.docs || p.doc)}` });
  zonas('bisagras', {
    rot: (p, i) => p.pares[i][1].slice(0, 28) + '…',
    escena: p => `<div class="hj-pares">${p.pares.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '¿…?', 'en-linea')} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.',
  });
  zonas('arma-titulo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<h4 class="hj-titulo">${p.rot.map((r, i) => zona(i, r, 'en-linea')).join(' ')}</h4>${hoja(p, { nums: [1, 2], cab: '' })}${completo(p.docs || p.doc)}`,
    ayuda: 'Arma el título que diga la idea central. Sobran fichas.',
  });
  // El techo es la idea central: lo que la sostiene son columnas; lo demás, adornos que se caen al final.
  zonas('pilares', {
    varias: true, rot: (p, i) => ['sostiene', 'adorna'][i],
    escena: p => `<div class="hj-casa"><div class="hj-techo">${esc(p.idea)}</div><div class="hj-cols">${zona(0, 'lo que la sostiene')}</div></div><div class="hj-patio">${zona(1, 'lo que solo adorna')}</div>${completo(p.docs || p.doc)}`,
    vivo: (root, p, s) => root.querySelector('.hj-casa').style.setProperty('--falta', Math.max(0, 1 - s.en.filter(z => z === 0).length / p.va.filter(z => z === 0).length)),
    final: root => root.querySelector('.hj-patio').classList.add('cae'),
    ayuda: 'Lleva cada oración: ¿sostiene la idea o solo la adorna?',
  });

  // ------------------------------------------------------------------------------------------------- tiempo y EXCEPTO
  toca('lee-la-orden', { modo: 'subraya', claves: p => p.orden.split('|').map((_, i) => i).filter(i => i % 2), texto: p => p.va.map(i => p.orden.split('|')[i]).join(' · '),
    ayuda: 'Toca un trozo para subrayarlo; otro toque lo suelta.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${p.orden.split('|').map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.docs || p.doc)}` });
  // EXCEPTO: cada opción busca su párrafo; la que no lo encuentra va a «no está».
  hilos('sella-parrafo', {
    destinos: p => p.doc.paras.length + 1, rot: (p, i) => (i === p.doc.paras.length ? 'no está' : `párrafo ${i + 1}`),
    escena: p => hoja(p, { parr: n => ({ attr: `data-t="${n - 1}" tabindex="0" role="button"` }) }) + `<p class="hj-no" data-t="${p.doc.paras.length}" tabindex="0" role="button">No está en el texto</p>`,
    ayuda: 'Tira un hilo desde cada opción hasta el párrafo que la prueba, o hasta «No está en el texto».',
  });
  zonas('dentro-fuera', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-marco"><small>${esc(p.rot[0])}</small>${hoja(p, { nums: [p.p], cab: '' })}${zona(0, 'sí está aquí')}</div><div class="hj-dos"><div><small>${esc(p.rot[1])}</small>${zona(1)}</div><div><small>${esc(p.rot[2])}</small>${zona(2)}</div></div>${completo(p.docs || p.doc)}`,
  });
  zonas('dice-deduce', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-escalera">${p.rot.map((t, i) => `<div class="e${i}"><small>${esc(t)}</small>${zona(i)}</div>`).join('')}</div>${completo(p.docs || p.doc)}`,
  });
  // Cada opción falsa cae cuando se ata a la oración que la desmiente; queda en pie la respuesta.
  hilos('descarta-prueba', {
    destinos: p => p.nums.reduce((n, k) => n + oraciones(p, k).length, 0), rot: (p, i) => `«${p.nums.flatMap(n => oraciones(p, n))[i].split(' ').slice(0, 7).join(' ')}…»`,
    escena: p => `${hoja(p, { nums: p.nums, trozo: (n, i, t) => `<span class="hj-t2" data-t="${HOJA.indice(p, n, i)}" tabindex="0" role="button">${fmt(t)}</span>` })}<p class="hj-queda"><small>${esc(p.pregunta)}</small><span>${esc(p.queda)}</span></p>`,
    ayuda: 'Tira un hilo desde cada opción falsa hasta la oración que la desmiente.',
    final: root => root.querySelector('.hj-queda').classList.add('on'),
  });
  XG.conPerillas('reparte-tiempo', {
    campos: p => [{ k: 'l', et: 'leer', min: 0, max: 12, ini: 1, lee: v => `${v} min` }, { k: 'q', et: 'responder', min: 0, max: 18, ini: 4, lee: v => `${v} min` }],
    listo: s => s.l !== 1 || s.q !== 4, ok: (s, p) => s.l >= p.leer && s.q >= p.resp && s.l + s.q <= p.total - p.rep,
    sol: p => ({ l: p.leer, q: p.total - p.rep - p.leer }), texto: p => `leer ${p.leer}, responder ${p.total - p.rep - p.leer} y repasar ${p.rep} (minutos)`, alto: 150, ms: 1500,
    quieta: p => XPK.r(24, 60, 292, 44, 'fn', 8) + XPK.t(170, 40, `${p.total} minutos`, 's ta') + Array.from({ length: p.total + 1 }, (_, k) => XPK.l(24 + 292 * k / p.total, 108, 24 + 292 * k / p.total, k % 5 ? 113 : 118, 'lm') + (k % 5 ? '' : XPK.t(24 + 292 * k / p.total, 134, k, 's tm'))).join(''),
    cuadro(s, p, f) {
      const X = m => 24 + 292 * Math.min(p.total * 1.06, m) / p.total, t = f * p.total, tr = (a, b, cls, et) => (t > a && b > a ? XPK.r(X(a), 60, X(Math.min(b, t)) - X(a), 44, cls, 6) + (t >= b && X(b) - X(a) > 46 ? XPK.t((X(a) + X(b)) / 2, 87, et, 's') : '') : '');
      return GAMES['reparte-tiempo'].quieta(p) + tr(0, s.l, 'fa', 'leer') + tr(s.l, s.l + s.q, 'fg', 'responder') + tr(s.l + s.q, p.total, 'fA', 'repasar') + (s.l + s.q > p.total && f === 1 ? XPK.t(316, 50, 'no cabe', 's ta', 'end') : '');
    },
    aviso: (s, p) => (s.l + s.q > p.total - p.rep ? `Minutos que sobran para repasar: ${Math.max(0, p.total - s.l - s.q)}. No alcanza para volver a las marcadas.` : s.l < p.leer ? 'Con tan poca lectura tocaría releer en cada pregunta.' : 'A las preguntas les falta tiempo: se responderían sin volver al texto.'),
    bien: (s, p) => `Quedan ${p.total - s.l - s.q} min para volver a las marcadas.`,
  });
  ordena('ruta-preguntas', { tiras: p => p.tiras });
}
;
//#archivo js/games/lectura-tipos-escena.js
// Ejercicios de lectura sobre la hoja · mundo 2, «Tipos de texto y géneros» (spec 2026-11-24-lectura-explora). Van por datos.
{
  const { esc, fmt, hoja, completo, zona, zonas, toca, hilos, ordena, pinta, oraciones } = HOJA;
  const lineas = (p, T) => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => T(i, t)).join('')}</article>`;
  const cajas = p => `<div class="hj-dos alto">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>`;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Marcadores de colores: cada oración se pinta con lo que hace o con quién habla.
  for (const n of ['pinta-tipos', 'pinta-voces', 'pinta-preguntas']) pinta(n, { escena: (p, T) => lineas(p, T) + doc(p) });

  // La pista se ata a la oración que la tiene.
  const atada = p => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => `<p class="hj-linea" data-t="${i}" tabindex="0" role="button">${fmt(t)}</p>`).join('')}</article>${doc(p)}`;
  const corta = t => (t.length > 46 ? `«${t.split(' ').slice(0, 6).join(' ')}…»` : `«${t}»`);
  hilos('pista-tipo', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pista hasta la oración donde está.' });
  hilos('pieza-argumento', { destinos: p => p.lineas.length, rot: (p, i) => corta(p.lineas[i]), escena: atada, ayuda: 'Tira un hilo desde cada pieza hasta la oración que cumple ese papel.' });

  // La misma idea, escrita con otro propósito.
  zonas('cambia-tipo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<p class="hj-apuesta"><small>${esc(p.de)}</small>${esc(p.antes)}</p><p class="hj-frase">${esc(p.frase).replace(/\[(\d)\]/g, (_, i) => zona(+i, p.rot[+i], 'en-linea'))}</p>`,
    ayuda: 'Llena los huecos de la oración nueva. Sobran fichas.',
  });
  zonas('todo-o-parte', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  zonas('genero-o-cita', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  ordena('pasos-del-proceso', { tiras: p => p.tiras, cabeza: p => `<p class="hj-apuesta"><small>${esc(p.que)}</small>${esc(p.de)}</p>${HOJA.dibujo(p)}` });

  // Signos y referentes: el hilo llega al lugar exacto del texto. `texto` va en trozos con «|»; los impares se pueden tocar.
  const trozos = p => p.texto.split('|');
  const pieza = p => `<article class="hj-hoja"><p class="hj-frase corta">${trozos(p).map((t, i) => (i % 2 ? `<span class="hj-t2" data-t="${(i - 1) / 2}" tabindex="0" role="button">${esc(t)}</span>` : esc(t))).join('')}</p></article>${doc(p)}`;
  const rotPieza = (p, i) => `«${trozos(p)[2 * i + 1].trim()}»`, cuantas = p => (trozos(p).length - 1) / 2;
  hilos('signo-oficio', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada oficio hasta el signo que lo hace.' });
  hilos('tira-referente', { destinos: cuantas, rot: rotPieza, escena: pieza, ayuda: 'Tira un hilo desde cada palabra hasta aquello a lo que apunta.' });

  // La vida que se cuenta: antes, el momento del cambio y después.
  zonas('linea-vida', {
    varias: true, rot: (p, i) => p.rot[i],
    escena: p => `<div class="hj-vida">${p.rot.map((t, i) => `<div><i></i><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva cada ficha a su lugar de la línea.',
  });
  const suya = (p, T) => hoja(p, { nums: p.nums, trozo: (k, i, t) => T(`${k}.${i}`, t) });
  toca('subraya-rasgo', { modo: 'subraya', claves: p => p.nums.flatMap(n => oraciones(p, n).map((_, i) => `${n}.${i}`)), texto: p => p.va.map(k => { const [n, i] = k.split('.'); return `«${oraciones(p, +n)[+i]}»`; }).join(' · '), escena: (p, T) => suya(p, T) + doc(p) });
}
;
//#archivo js/games/lectura-explicita-escena.js
// Ejercicios de lectura sobre la hoja · mundo 3, «Información explícita» (spec 2026-11-24-lectura-explora). Van por datos.
{
  const { esc, completo, zona, zonas, regla } = HOJA;
  // Paráfrasis: la perilla recorre palabras que miden hasta que la oración dice lo mismo que el texto.
  regla('ajusta-alcance', { tras: p => completo(p.docs || p.doc, p.luz) });
  // La palabra tachada se cambia por otra que dice lo mismo en esa oración.
  zonas('cambia-palabra', {
    rot: (p, i) => `«${p.frases[i][2]}»`,
    escena: p => `<div class="hj-pares">${p.frases.map(([n, a, w, b], i) => `<p><small>párrafo ${n}</small>${esc(a)}<s>${esc(w)}</s> ${zona(i, '¿…?', 'en-linea', `en vez de ${w}`)}${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Pon cada ficha en vez de la palabra tachada.',
  });
}
;
//#archivo js/games/lectura-argumento-escena.js
// Ejercicios de lectura sobre la hoja · balanza de una tesis (spec 2026-11-24-lectura-explora). Va por datos.
{
  const { esc, completo, zona, zonas } = HOJA;
  // La tesis está en el fiel: lo que se pone a cada lado solo pesa por cuánto hay (no dice si va bien).
  zonas('balanza-tesis', {
    varias: true, rot: (p, i) => ['la apoya', 'la debilita', 'no pesa'][i],
    escena: p => `<div class="hj-balanza"><p class="hj-tesis"><small>la tesis</small>${esc(p.tesis)}</p><div class="hj-brazo"></div><div class="hj-platos"><div><small>la apoya</small>${zona(0, '', '', 'la apoya')}</div><div><small>la debilita</small>${zona(1, '', '', 'la debilita')}</div></div></div><div class="hj-suelo"><small>no pesa</small>${zona(2, '', '', 'no pesa')}</div>${p.doc?.paras ? completo(p.docs || p.doc) : ''}`,
    vivo(root, p, s) { const n = z => s.en.filter(x => x === z).length; root.querySelector('.hj-balanza').style.setProperty('--g', Math.max(-2, Math.min(2, n(1) - n(0)))); },
    ayuda: 'Supón que cada dato es cierto y llévalo a su plato.',
  });
}
;
//#archivo js/games/icf-palabras-escena.js
// Preicfes · Inglés · mundo «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): comida y compras, cuerpo y salud, ropa y
// clima, pueblo, viaje y ratos libres. Se arrastra, se toca o se mueve una escena dibujada; los rótulos van en español y lo
// que se lee, en inglés. Ninguna escena dice la respuesta mientras se responde. Va después de hoja-kit.js y conteo-escena.js.
//   ew-canasta  { items: [[dibujo, nombre]], meta: [cuántos de cada uno], mira }        c [cantidad por producto]
//   ew-precios  { productos: [[dibujo, nombre]], fichas, va, mira }                      (HOJA.zonas)
//   ew-pedido, ew-nevera, ew-maleta, ew-atiende  { lugares: [[dibujo, rótulo]], fichas, pics, va, mira }   (HOJA.zonas varias)
//   ew-frase    { globos: [{ es, huecos: [índices], fin }], fichas, va, mira }           (HOJA.zonas)
//   ew-silueta, ew-duele  { puntos: [parte], fichas, va, mira }                          (HOJA.zonas sobre la figura)
//   ew-viste    { puntos: [lugar del cuerpo], fichas, pics, va, mira }                   (HOJA.zonas sobre la figura)
//   ew-letreros { n, fichas, va, mira }                                                  (HOJA.zonas)
//   ew-tiquete  { campos: [rótulo], fichas, va, mira }                                   (HOJA.zonas)
//   ew-agenda   { momentos: [rótulo], fichas, pics, va, mira }                           (HOJA.zonas)
//   ew-oficios  { destinos: [[dibujo, nombre]], tarjetas, va, mira }                     (HOJA.hilos)
//   ew-pastillas { inicio, cada, meta: [b, c] }     v { a, b }   horas de las otras dos tomas
//   ew-muneco    { meta: { i, d, r } }              v { i, d, r } brazo izquierdo, brazo derecho, rodilla izquierda
//   ew-clima     { frase, meta: { t, c } }          v { t, c }    temperatura y cielo
//   ew-pinta     { prendas: [[dibujo, nombre]], meta: [color], mira }                    c [color por prenda, −1 sin pintar]
//   ew-mapa      { meta: { x, y } }                 v { x, y }    la esquina donde queda el lugar
const EW = (() => {
  const { esc, completo, zona, zonas, hilos, prende } = HOJA;

  // ------------------------------------------------------------------------------------------------- dibujos de 48 × 48
  const P = (d, cls = '') => `<path class="${cls}" d="${d}"/>`;
  const C = (x, y, r, cls = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  const DIB = {
    apple: P('M24 15c9-6 18 1 16 12-2 10-9 17-16 14-7 3-14-4-16-14-2-11 7-18 16-12z', 'ew-rojo') + P('M24 15q0-6 4-9') + P('M27 9q7-3 9 1-5 4-9-1z', 'ew-verde'),
    banana: P('M9 14q3 24 28 25 5-1 4-5-19-1-25-21-3-4-7 1z', 'ew-amarillo'),
    milk: P('M19 6h10v6l4 6v24H15V18l4-6z', 'ew-blanco') + P('M15 24h18M15 33h18'),
    eggs: P('M14 18c5 0 8 8 8 13a8 8 0 0 1-16 0c0-5 3-13 8-13z', 'ew-crema') + P('M32 11c6 0 10 9 10 15a10 10 0 0 1-20 0c0-6 4-15 10-15z', 'ew-crema'),
    rice: P('M14 12h20l-4 6q12 12 8 22-14 5-28 0-4-10 8-22z', 'ew-crema') + P('M20 28l2 3M28 27l-1 3M24 33l2 3'),
    potato: P('M10 28q-2-13 13-15 17-3 18 11 0 13-17 14-13 1-14-10z', 'ew-cafe') + C(18, 24, 1.2) + C(29, 20, 1.2) + C(31, 30, 1.2),
    bread: P('M6 26q0-12 18-12t18 12q0 5-4 6v7H10v-7q-4-1-4-6z', 'ew-cafe') + P('M18 17l-3 8M27 17l-3 8M36 19l-3 7'),
    tomato: C(24, 28, 15, 'ew-rojo') + P('M24 13l-6-5 6 2 3-5 1 6 6-1-6 5z', 'ew-verde'),
    soup: P('M6 24h36q-2 17-18 17T6 24z', 'ew-amarillo') + P('M16 18q-4-4 0-8M25 18q-4-4 0-8M34 18q-4-4 0-8'),
    juice: P('M13 14h22l-4 28H17z', 'ew-blanco') + P('M15 23h18l-3 19H18z', 'ew-naranja') + P('M28 23l6-17h6'),
    fish: P('M6 24q10-14 26-6l10-8v28l-10-8Q16 38 6 24z', 'ew-azul') + C(14, 21, 1.6),
    coffee: P('M10 20h24v10q0 11-12 11T10 30z', 'ew-cafe') + P('M34 23q9 0 7 6t-8 5M17 15q-3-4 0-8M26 15q-3-4 0-8'),
    salad: P('M6 26h36q-3 15-18 15T6 26z', 'ew-blanco') + P('M10 26q0-11 10-8 2-9 11-5 9 2 7 13z', 'ew-verde'),
    onion: P('M24 12q18 8 14 20-3 9-14 9t-14-9q-4-12 14-20z', 'ew-morado') + P('M24 12V5M19 17q-8 12 0 23M29 17q8 12 0 23'),
    tshirt: P('M16 8l-12 8 5 8 5-3v21h20V21l5 3 5-8-12-8q-3 4-8 4t-8-4z', 'ew-fill'),
    shorts: P('M12 10h24l4 24H27l-3-14-3 14H8z', 'ew-fill'),
    sandals: P('M8 30q-1-16 8-16t8 16q0 10-8 10t-8-10zM26 24q-1-16 8-16t8 16q0 10-8 10t-8-10z', 'ew-fill') + P('M10 24l6-5 6 5M28 18l6-5 6 5'),
    cap: P('M8 30q0-18 16-18t16 18z', 'ew-fill') + P('M8 30h36q2 6-8 6H8z', 'ew-fill') + C(24, 11, 2),
    sweater: P('M17 8L7 14 3 36l8 2 3-13v17h20V25l3 13 8-2-4-22-10-6q-3 4-7 4t-7-4z', 'ew-fill') + P('M14 37h20'),
    jacket: P('M17 7L7 13 4 37l8 2 2-14v17h20V25l2 14 8-2-3-24-10-6-7 7z', 'ew-fill') + P('M24 14v28M18 28h2M28 28h2'),
    coat: P('M18 5L9 10 5 36l7 2 2-14-2 20h24l-2-20 2 14 7-2-4-26-9-5-6 7z', 'ew-fill') + P('M24 12v32M18 22h1M18 30h1'),
    dress: P('M18 6h12l-2 11 12 25H8l12-25z', 'ew-fill') + P('M20 17h8'),
    raincoat: P('M16 12q0-9 8-9t8 9l8 5 4 19-7 2-2-14 2 20H11l2-20-2 14-7-2 4-19z', 'ew-fill') + P('M24 16v28M18 12q6 6 12 0'),
    boots: P('M8 8h11v22l9 4q3 2 2 8H8zM26 8h10v20l8 4q3 2 2 6H34', 'ew-fill'),
    socks: P('M10 6h11v22l-8 12q-6 4-9-2t6-12zM27 6h11v22l-8 12q-6 4-9-2t6-12z', 'ew-fill') + P('M10 12h11M27 12h11'),
    trousers: P('M14 6h20l4 36H27l-3-26-3 26H10z', 'ew-fill') + P('M14 12h20'),
    shirt: P('M17 7L7 13 4 28l8 2 2-9v21h20V21l2 9 8-2-3-15-10-6-7 6z', 'ew-fill') + P('M17 7l7 6 7-6M24 13v29'),
    shoes: P('M4 22h10q6 8 18 10 5 2 4 8H4zM22 10h8q5 7 14 8 3 2 2 7H33', 'ew-fill'),
    umbrella: P('M5 25q2-18 19-19 17 1 19 19-5-5-10 0-4-5-9 0-5-5-9 0-5-5-10 0z', 'ew-fill') + P('M24 24v14q0 5-6 4'),
    football: C(24, 24, 17, 'ew-blanco') + P('M24 15l9 7-3 10H18l-3-10zM24 7v8M33 22l8-2M30 32l5 7M18 32l-5 7M15 22l-8-2'),
    book: P('M24 12q-8-6-19-3v28q11-3 19 3 8-6 19-3V9q-11-3-19 3z', 'ew-blanco') + P('M24 12v28M10 17h9M10 24h9M29 17h9M29 24h9'),
    cinema: P('M6 10h36v22H6z', 'ew-azul') + P('M20 15l11 6-11 6zM10 42h8v-4h-8zM30 42h8v-4h-8z'),
    bike: C(12, 32, 9) + C(36, 32, 9) + P('M12 32l8-14h12l4 14M20 18l6 14h10M18 13h6M32 18l-2-7h6'),
    guitar: P('M19 25q-8-2-12 5t2 12q7 5 13-1t3-10l16-18-4-5z', 'ew-cafe') + C(17, 33, 3.5) + P('M37 8l6 5'),
    tray: P('M4 30h40l-4 8H8z', 'ew-azul') + P('M16 30V16h8v14M30 30q0-10 7-10v10'),
    books: P('M8 10h9v32H8z', 'ew-rojo') + P('M17 16h9v26h-9z', 'ew-verde') + P('M28 14l9-2 7 29-9 2z', 'ew-azul'),
    tractor: C(14, 34, 9) + C(37, 37, 6) + P('M12 25V10h15l4 15h12v8M23 34h8M36 25V15', 'ew-verde'),
    bus: P('M5 12h38v24H5z', 'ew-amarillo') + P('M9 17h8v8H9zM20 17h8v8h-8zM31 17h8v8h-8z') + C(13, 38, 4) + C(35, 38, 4),
    pan: P('M5 22h28v10q0 6-14 6T5 32z', 'ew-azul') + P('M33 25h12M12 17q-3-4 0-8M24 17q-3-4 0-8'),
    fridge: P('M13 4h22v40H13z', 'ew-blanco') + P('M13 18h22M18 9v5M18 23v9'),
    cupboard: P('M7 6h34v36H7z', 'ew-cafe') + P('M24 6v36M7 20h34M19 12v3M29 12v3M19 30v3M29 30v3'),
    table: P('M5 16h38v6H5z', 'ew-cafe') + P('M10 22v20M38 22v20'),
    suitcase: P('M7 16h34v26H7z', 'ew-azul') + P('M17 16v-7h14v7M15 16v26M33 16v26'),
    house: P('M5 23L24 7l19 16M10 20v22h28V20', 'ew-blanco') + P('M20 42V29h8v13'),
    tray2: P('M4 28h40l-3 10H7z', 'ew-cafe') + P('M8 33h32'),
    doctor: C(24, 13, 8) + P('M10 44V31q0-9 14-9t14 9v13', 'ew-blanco') + P('M20 23v9a6 6 0 0 0 12 0v-3M24 36v6M21 39h6'),
    dentist: P('M14 9q5-4 10 0 5-4 10 0 7 7 1 18l-3 15q-4 4-5-4l-3-8-3 8q-1 8-5 4l-3-15Q7 16 14 9z', 'ew-blanco'),
    pharmacist: P('M8 8h32v34H8z', 'ew-blanco') + P('M20 15h8v7h7v8h-7v7h-8v-7h-7v-8h7z', 'ew-verde'),
  };
  const pic = (k, cls = '') => `<svg class="ew-pic ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${DIB[k] || ''}</svg>`;
  // Ficha con dibujo y su nombre en español (lo que se lee en inglés está en el texto o en el enunciado).
  const cara = (p, k) => `${pic(p.pics[k][0], p.pics[k][1] || '')}<small>${esc(p.fichas[k])}</small>`;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc, p.luz) : '');

  // ------------------------------------------------------------------------------------------------- productos y precios
  zonas('ew-precios', {
    rot: (p, i) => p.productos[i][1],
    escena: p => `<div class="ew-estante">${p.productos.map(([k, n], i) => `<section>${pic(k)}<small>${esc(n)}</small>${zona(i, 'precio', '', `precio de: ${n}`)}</section>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva cada precio a su producto. Sobra uno.',
  });
  // Varias fichas en cada lugar dibujado: la bandeja, la nevera, la maleta, el consultorio.
  const lugares = (nombre, ayuda, fichas = true) => zonas(nombre, {
    varias: true, rot: (p, i) => p.lugares[i][1], ...(fichas ? { cara } : {}),
    escena: p => `<div class="ew-lugares n${p.lugares.length}">${p.lugares.map(([k, t], i) => `<section>${pic(k)}<small>${esc(t)}</small>${zona(i, '', '', t)}</section>`).join('')}</div>${doc(p)}`,
    ayuda,
  });
  lugares('ew-pedido', 'Sirve en cada bandeja lo que pidió esa persona. Algo se queda sin servir.');
  lugares('ew-nevera', 'Guarda cada cosa donde dice el texto.');
  lugares('ew-maleta', 'Pon cada prenda en la maleta o déjala en casa, según el texto.');
  lugares('ew-atiende', 'Lleva a cada paciente donde lo atienden.', false);

  zonas('ew-frase', {
    rot: (p, i) => `pedazo ${i + 1}`,
    escena: p => `${p.globos.map((g, n) => `<div class="ew-globo${n % 2 ? ' der' : ''}"><small>Quieres decir: ${esc(g.es)}</small><p>${g.huecos.map(i => zona(i, `${i + 1}`, 'en-linea', `pedazo ${i + 1}`)).join(' ')} <b>${esc(g.fin)}</b></p></div>`).join('')}${doc(p)}`,
    ayuda: 'Arma cada frase en orden. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- sobre una figura
  // Los puntos del muñeco (en un lienzo de 340 × 300) y de qué lado va su casilla.
  const PUNTO = {
    head: [170, 34, 'cabeza'], mouth: [170, 52, 'boca'], shoulder: [200, 82, 'hombro'], stomach: [170, 132, 'estómago'], hand: [111, 164, 'mano'],
    knee: [188, 216, 'rodilla'], foot: [150, 272, 'pie'], ear: [194, 40, 'oreja'], neck: [170, 68, 'cuello'], arm: [214, 118, 'brazo'],
    top: [170, 112, 'pecho'], legs: [170, 205, 'piernas'], feet: [170, 270, 'pies'], hair: [170, 24, 'cabeza'],
  };
  const MUNECO = () => `<circle cx="170" cy="40" r="26"/><circle class="ew-ojo" cx="161" cy="36" r="2.4"/><circle class="ew-ojo" cx="179" cy="36" r="2.4"/><path d="M161 52q9 7 18 0M170 66v14M140 82h60l-6 84h-48zM140 82l-18 42-12 42M200 82l18 42 12 42M154 166l-4 52-2 54h-14M186 166l4 52 2 54h14"/>`;
  // Cada casilla va a un lado del muñeco, a la altura de su punto, con una línea que las une.
  function figura(p, rotulo) {
    const orden = p.puntos.map((k, i) => [i, PUNTO[k]]).sort((a, b) => a[1][1] - b[1][1]);
    const sitios = orden.map(([i, [x, y]], n) => ({ i, x, y, lado: n % 2 }));
    for (const lado of [0, 1]) {
      const l = sitios.filter(s => s.lado === lado), paso = 280 / l.length;
      l.forEach((s, n) => { s.cy = 10 + paso * n + paso / 2; });
    }
    const lineas = sitios.map(s => `<path class="ew-guia" d="M${s.lado ? 238 : 102} ${s.cy.toFixed(1)}L${s.x} ${s.y}"/><circle class="ew-punto" cx="${s.x}" cy="${s.y}" r="4.5"/>`).join('');
    return `<div class="ew-figura"><svg viewBox="0 0 340 300" aria-hidden="true"><g class="ew-muneco">${MUNECO()}</g>${lineas}</svg>${sitios.map(s => `<div class="ew-sitio ${s.lado ? 'der' : 'izq'}" style="top:${(s.cy / 3).toFixed(2)}%">${zona(s.i, rotulo(p, s.i), '', `punto: ${PUNTO[p.puntos[s.i]][2]}`)}</div>`).join('')}</div>`;
  }
  const parte = (p, i) => PUNTO[p.puntos[i]][2];
  zonas('ew-silueta', { rot: parte, escena: p => figura(p, () => '?') + doc(p), ayuda: 'Lleva cada palabra al punto del cuerpo que nombra. Sobra una.' });
  zonas('ew-duele', { rot: parte, escena: p => figura(p, () => '?') + doc(p), ayuda: 'Lleva cada nombre a la parte que le duele a esa persona. Sobran puntos.' });
  zonas('ew-viste', { rot: parte, cara, escena: p => figura(p, parte) + doc(p), ayuda: 'Viste a Elena: una prenda en cada lugar. Sobran prendas.' });

  // ------------------------------------------------------------------------------------------------- calle, tiquete y agenda
  const EDIFICIO = n => `<svg class="ew-edif" viewBox="0 0 64 70" aria-hidden="true"><path class="ew-blanco" d="M6 ${18 + (n % 2) * 6}h52V68H6z"/><path d="M2 68h60M14 ${30 + (n % 2) * 4}h10v10H14zM40 ${30 + (n % 2) * 4}h10v10H40zM26 68V52h12v16"/></svg>`;
  zonas('ew-letreros', {
    rot: (p, i) => `edificio ${i + 1}`,
    escena: p => `<div class="ew-calle">${Array.from({ length: p.n }, (_, i) => `<section>${zona(i, 'letrero', '', `letrero del edificio ${i + 1}`)}${EDIFICIO(i)}<small>${i + 1}</small></section>`).join('')}</div><p class="ew-pie">Green Street · el edificio 1 es el de la izquierda</p>${doc(p)}`,
    ayuda: 'Ponle letrero a cada edificio. Sobra uno.',
  });
  zonas('ew-tiquete', {
    rot: (p, i) => p.campos[i],
    escena: p => `<div class="ew-tiquete"><header>${pic('bus')}<b>Bus ticket</b></header>${p.campos.map((c, i) => `<div><span>${esc(c)}</span>${zona(i, '…', '', c)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Llena el tiquete con los datos del texto. Sobran fichas.',
  });
  zonas('ew-agenda', {
    rot: (p, i) => p.momentos[i], cara,
    escena: p => `<div class="ew-agenda">${p.momentos.map((m, i) => `<div><span>${esc(m)}</span>${zona(i, '…', '', m)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Pon cada actividad en su momento. Sobra una.',
  });
  hilos('ew-oficios', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i][1],
    escena: p => `<div class="ew-objetos">${p.destinos.map(([k, n], i) => `<div class="ew-objeto" data-t="${i}" tabindex="0" role="button" aria-label="${esc(n)}">${pic(k)}<span>${esc(n)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada oración hasta la cosa con la que trabaja esa persona.',
  });

  // ------------------------------------------------------------------------------------------------- la canasta
  const MAX = 6;
  XG.juego('ew-canasta', {
    ini: p => ({ c: p.items.map(() => 0) }), listo: s => s.c.some(n => n > 0),
    ok: (s, p) => s.c.join() === p.meta.join(), sol: p => ({ c: [...p.meta] }),
    texto: p => p.items.map(([, n], i) => (p.meta[i] ? `${n}: ${p.meta[i]}` : '')).filter(Boolean).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj ew-super"><div class="hj-esc"><div class="ew-repisa">${p.items.map(([k, n], i) => `<button type="button" class="ew-prod" data-i="${i}" aria-label="Echar ${esc(n)}">${pic(k)}<small>${esc(n)}</small></button>`).join('')}</div><div class="ew-canasta"><b>Tu canasta</b><div></div></div>${doc(p)}</div></div>`;
      const root = stage.firstChild, cesta = root.querySelector('.ew-canasta > div');
      const pinta = () => {
        cesta.innerHTML = p.items.map(([k, n], i) => (ui.s.c[i] ? `<button type="button" class="ew-lleva" data-s="${i}" aria-label="Sacar uno: ${esc(n)}, hay ${ui.s.c[i]}">${pic(k)}<span>${esc(n)}</span><i>× ${ui.s.c[i]}</i></button>` : '')).join('') || '<em>vacía</em>';
      };
      const pon = (i, d) => { const c = [...ui.s.c]; c[i] = Math.max(0, Math.min(MAX, c[i] + d)); if (c[i] === ui.s.c[i]) return XS.nope(); ui.set({ c }); XS.pop(); pinta(); };
      root.addEventListener('click', e => {
        if (ui.locked) return;
        const a = e.target.closest('[data-i]'), s = e.target.closest('[data-s]');
        if (a) pon(+a.dataset.i, 1); else if (s) pon(+s.dataset.s, -1);
      });
      pinta(); ui.nota('Toca un producto para echar uno. Tócalo en la canasta para sacar uno.');
      return ok => {
        const marca = () => root.querySelectorAll('[data-i]').forEach((b, i) => { b.classList.remove('hj-bien', 'hj-mal'); if (ui.s.c[i] || p.meta[i]) b.classList.add(ui.s.c[i] === p.meta[i] ? 'hj-bien' : 'hj-mal'); });
        marca();
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope();
        ui.nota(p.mira[ui.s.c.findIndex((n, i) => n !== p.meta[i])] || '', true);
        ui.espera(2400, () => { ui.muestra({ c: [...p.meta] }); pinta(); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- pintar la ropa
  const COLOR = { red: 'rojo', blue: 'azul', green: 'verde', yellow: 'amarillo', black: 'negro', white: 'blanco', brown: 'café', grey: 'gris', pink: 'rosado' };
  const TINTAS = Object.keys(COLOR);
  XG.juego('ew-pinta', {
    ini: p => ({ c: p.prendas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
    ok: (s, p) => s.c.every((x, i) => x === TINTAS.indexOf(p.meta[i])), sol: p => ({ c: p.meta.map(m => TINTAS.indexOf(m)) }),
    texto: p => p.prendas.map(([, n], i) => `${n}: ${COLOR[p.meta[i]]}`).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj ew-ropero"><div class="hj-esc"><div class="ew-prendas">${p.prendas.map(([, n], i) => `<button type="button" class="ew-prenda" data-drop="${i}" data-g="${i}"></button>`).join('')}</div><div class="ew-tarros" role="group" aria-label="colores">${TINTAS.map((t, k) => `<button type="button" class="ew-tarro ew-t-${t}" data-f="${k}" aria-label="${COLOR[t]}" aria-pressed="false"><i></i></button>`).join('')}</div>${doc(p)}</div></div>`;
      const root = stage.firstChild;
      let tinta = -1;
      const pinta = () => {
        p.prendas.forEach(([k, n], i) => {
          const el = root.querySelector(`[data-g="${i}"]`), c = ui.s.c[i];
          el.innerHTML = `${pic(k, c >= 0 ? `ew-t-${TINTAS[c]}` : '')}<small>${esc(n)}</small>`;
          el.setAttribute('aria-label', `${n}: ${c >= 0 ? COLOR[TINTAS[c]] : 'sin pintar'}`);
        });
        root.querySelectorAll('[data-f]').forEach((b, k) => { b.classList.toggle('hj-sel', k === tinta); b.setAttribute('aria-pressed', k === tinta); });
      };
      const pon = (i, k) => { if (k < 0) return XS.nope(); const c = [...ui.s.c]; c[i] = k; ui.set({ c }); XS.pop(); pinta(); };
      XG.arrastra(ui, root, '[data-f]', { onDrop: (el, z) => { tinta = +el.dataset.f; pon(+z.dataset.drop, tinta); }, onTap: el => { tinta = +el.dataset.f; XS.tick(tinta); pinta(); } });
      root.addEventListener('click', e => { if (ui.locked || root.dataset.dragged) return; const g = e.target.closest('[data-g]'); if (g) pon(+g.dataset.g, tinta); });
      pinta(); ui.nota('Toca un color y después la prenda, o arrastra el color hasta ella.');
      return ok => {
        const bien = i => ui.s.c[i] === TINTAS.indexOf(p.meta[i]);
        const marca = () => root.querySelectorAll('[data-g]').forEach((el, i) => { el.classList.remove('hj-bien', 'hj-mal'); el.classList.add(bien(i) ? 'hj-bien' : 'hj-mal'); });
        marca(); prende(root);
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope();
        ui.nota(p.mira[p.meta.findIndex((_, i) => !bien(i))] || '', true);
        ui.espera(2400, () => { ui.muestra({ c: p.meta.map(m => TINTAS.indexOf(m)) }); pinta(); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- las tomas del día
  const horas = h => `${h}:00`;
  XG.figura('ew-pastillas', {
    ini: () => ({ a: 0, b: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve las dos pastillas a sus horas.',
    manijas: () => [{ k: 'a', min: 0, max: 23, paso: 1, et: 'segunda toma (hora)' }, { k: 'b', min: 0, max: 23, paso: 1, et: 'tercera toma (hora)' }],
    ok: (v, p) => [v.a, v.b].sort((x, y) => x - y).join() === p.meta.join(), sol: p => ({ a: p.meta[0], b: p.meta[1] }),
    texto: p => `Las tomas: ${[p.inicio, ...p.meta].map(horas).join(' · ')}`,
    dib(v, K, p, f) {
      const X = h => 20 + h / 24 * 300;
      let s = K.r(X(0), 54, 300, 14, 'fc', 7);
      for (let h = 0; h <= 24; h += 6) s += K.l(X(h), 50, X(h), 72, 'lm') + K.t(X(h), 90, h, 's tm');
      const toma = (h, y, cls, et) => K.l(X(h), y + 8, X(h), 54, 'lm') + K.c(X(h), y, 9, cls) + K.t(X(h), y + 4, et, 's');
      s += toma(p.inicio, 36, 'fo', '1') + toma(v.a, 20, 'fa', '2') + toma(v.b, 36, 'fg', '3');
      s += K.t(170, 108, `1: ${horas(p.inicio)}   2: ${horas(v.a)}   3: ${horas(v.b)}`, 's ta');
      const bien = [v.a, v.b].sort((x, y) => x - y).join() === p.meta.join();
      return s + (f >= 1 ? K.t(170, 126, bien ? 'así es' : 'así no es', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => `Desde una pastilla hasta la siguiente pasan ${p.cada} horas. Cuenta desde la primera.`,
    bien: p => 'Las tres tomas quedan separadas por el mismo tiempo.',
  });

  // ------------------------------------------------------------------------------------------------- el muñeco que obedece
  // Visto de espaldas: su izquierda es la izquierda de quien mira. Brazo: 0 abajo, 1 al lado, 2 mano en la cabeza, 3 arriba.
  const BRAZO = ['abajo', 'estirado al lado', 'mano en la cabeza', 'arriba'];
  const brazo = (K, lado, pos) => {
    const s = lado < 0 ? -1 : 1, h = [170 + 28 * s, 76];
    const [codo, mano] = [[[48, 112], [56, 146]], [[66, 78], [104, 78]], [[62, 52], [16, 34]], [[40, 40], [46, 4]]][pos].map(([dx, y]) => [170 + dx * s, y]);
    return K.pl([h, codo, mano], 'gr la') + K.c(mano[0], mano[1], 6, 'fa');
  };
  const pierna = (K, s, doblada) => (doblada
    ? K.pl([[170 + 14 * s, 140], [170 + 46 * s, 166], [170 + 22 * s, 190]], 'gr lg') + K.c(170 + 22 * s, 190, 6, 'fg')
    : K.pl([[170 + 14 * s, 140], [170 + 18 * s, 174], [170 + 20 * s, 210]], 'gr') + K.c(170 + 20 * s, 210, 6, 'fc'));
  XG.figura('ew-muneco', {
    ini: () => ({ i: 0, d: 0, r: 0 }), alto: () => 366, ms: 1000, pie: 'Mueve los brazos y la rodilla hasta cumplir las tres órdenes.',
    manijas: () => [{ k: 'i', min: 0, max: 3, paso: 1, et: 'brazo izquierdo' }, { k: 'd', min: 0, max: 3, paso: 1, et: 'brazo derecho' }, { k: 'r', min: 0, max: 1, paso: 1, et: 'rodilla izquierda (0 recta, 1 doblada)' }],
    ok: (v, p) => v.i === p.meta.i && v.d === p.meta.d && v.r === p.meta.r, sol: p => ({ ...p.meta }),
    texto: p => `Brazo izquierdo ${BRAZO[p.meta.i]}, brazo derecho ${BRAZO[p.meta.d]} y rodilla izquierda ${p.meta.r ? 'doblada' : 'recta'}`,
    dib(v, K, p, f) {
      let s = K.c(170, 40, 22, 'fz') + K.r(142, 68, 56, 72, 'fc', 10) + K.t(170, 108, 'espalda', 's tm');
      s += brazo(K, -1, v.i) + brazo(K, 1, v.d) + pierna(K, -1, v.r) + pierna(K, 1, 0);
      s += K.t(40, 222, 'izquierda', 's tm') + K.t(300, 222, 'derecha', 's tm');
      const bien = v.i === p.meta.i && v.d === p.meta.d && v.r === p.meta.r;
      return s + (f >= 1 ? K.t(170, 224, bien ? 'obedeció' : 'no es así', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => (v.i !== p.meta.i ? 'Revisa el brazo izquierdo: busca la orden que dice «left hand».' : v.d !== p.meta.d ? 'Revisa el brazo derecho: busca la orden que dice «right arm».' : 'Revisa la rodilla: «bend» es doblar.'),
    bien: () => 'El muñeco cumplió las tres órdenes.',
  });

  // ------------------------------------------------------------------------------------------------- el clima
  const TEMP = ['frío', 'fresco', 'tibio', 'caliente'], CIELO = ['sol', 'nubes', 'lluvia', 'viento'];
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo = (K, c) => {
    if (c < 0) return K.t(150, 70, '?', 'B tm');
    if (c === 0) return K.c(150, 62, 26, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(150, 62, 34, g), ...K.at(150, 62, 46, g), 'lg')).join('');
    if (c === 1) return nube(K, 120, 56) + nube(K, 188, 78);
    if (c === 2) return nube(K, 150, 50) + [120, 140, 160, 180].map(x => K.l(x, 84, x - 8, 108, 'la')).join('');
    return [38, 62, 86].map((y, i) => K.pl([[80 + i * 12, y], [190, y], [206, y - 8], [196, y - 16]], 'la')).join('') + K.c(220, 90, 5, 'fo');
  };
  XG.figura('ew-clima', {
    ini: () => ({ t: -1, c: -1 }), alto: () => 236, ms: 1000, pie: 'Mueve la temperatura y el cielo hasta que el dibujo diga lo mismo que la frase.',
    manijas: () => [{ k: 't', min: -1, max: 3, paso: 1, et: 'temperatura (el termómetro)' }, { k: 'c', min: -1, max: 3, paso: 1, et: 'cielo' }],
    ok: (v, p) => v.t === p.meta.t && v.c === p.meta.c, sol: p => ({ ...p.meta }), texto: p => `El clima: ${TEMP[p.meta.t]} y con ${CIELO[p.meta.c]}`,
    dib(v, K, p, f) {
      const alto = (v.t + 1) * 21;
      let s = K.r(8, 4, 324, 24, 'fc', 8) + K.t(170, 21, p.frase, 's ta') + cielo(K, v.c);
      s += K.r(284, 38, 16, 90, 'fc', 8) + K.r(287, 124 - alto, 10, alto, 'fF', 4) + K.c(292, 130, 12, v.t >= 0 ? 'fF' : 'fc');
      s += K.t(292, 150, v.t < 0 ? '?' : TEMP[v.t], 's');
      s += K.t(150, 134, v.c < 0 ? '?' : CIELO[v.c], 's');
      const bien = v.t === p.meta.t && v.c === p.meta.c;
      return s + (f >= 1 ? K.t(44, 128, bien ? 'así es' : 'no es', `s ${bien ? 'to' : 'tg'}`) : '');
    },
    lee: () => '',
    aviso: (v, p) => (v.t !== p.meta.t ? 'Revisa la temperatura: busca la palabra de la frase que dice cómo se siente el aire.' : 'La temperatura está bien: revisa la palabra de la frase que habla del cielo.'),
    bien: () => 'El dibujo dice lo mismo que la frase.',
  });

  // ------------------------------------------------------------------------------------------------- el mapa
  // Tres calles verticales y tres horizontales. Se sale del terminal (abajo, al centro) mirando hacia arriba.
  const MX = x => 80 + x * 90, MY = y => 214 - y * 62;
  XG.figura('ew-mapa', {
    ini: () => ({ x: 1, y: 0 }), alto: () => 262, ms: 1100, pie: 'Arrastra al viajero hasta la esquina donde queda el lugar.',
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [2, 3], paso: [1, 1], r: 13, en: v => [MX(v.x), MY(v.y)], de: (x, y) => [(x - 80) / 90, (214 - y) / 62] }],
    ok: (v, p) => v.x === p.meta.x && v.y === p.meta.y, sol: p => ({ ...p.meta }), texto: p => `${p.lugar} queda en la esquina marcada`,
    dib(v, K, p, f) {
      let s = '';
      for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++) s += K.r(MX(x) + 14, MY(y + 1) + 12, 62, 38, 'fc', 6);
      for (let x = 0; x < 3; x++) s += K.l(MX(x), MY(0), MX(x), MY(3), 'ls gr');
      for (let y = 0; y < 4; y++) s += K.l(MX(0), MY(y), MX(2), MY(y), 'ls gr');
      s += K.c(MX(1), MY(0), 6, 'fo') + K.t(MX(1), 240, 'bus station: sales hacia arriba', 's to');
      const bien = v.x === p.meta.x && v.y === p.meta.y;
      if (f >= 1) s += K.c(MX(p.meta.x), MY(p.meta.y), 20, 'fn') + K.t(170, 256, bien ? 'ahí es' : 'ahí no es', `s ${bien ? 'to' : 'tg'}`);
      return s;
    },
    lee: () => '',
    aviso: () => 'Sigue las indicaciones una por una: cuenta las esquinas y mira hacia qué lado giras.',
    bien: (v, p) => `Llegaste: ahí queda ${p.lugar}.`,
  });

  return { pic, DIB, PUNTO, TINTAS, COLOR };
})();
;
//#archivo js/games/icf-modales-escena.js
// Preicfes · Inglés · mundo «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): consejo y obligación, condición y
// resultado, y voz pasiva. Se mueve un medidor, se encienden causas, se escoge un camino, se abren puertas o se arrastran
// piezas. Los rótulos van en español y lo que se lee, en inglés. Ninguna escena dice la respuesta mientras se responde.
// Va después de hoja-kit.js.
//   md-medidor     { oraciones, meta: [1..4], mira }                     v [tope por oración, 0 sin poner]
//   md-seguridad   { oraciones con ___, meta: [1..3], mira }             v [tope por oración, 0 sin poner]
//   md-letrero, md-aviso  { letreros: [{ dib, antes, despues }], fichas, va, mira }             (HOJA.zonas)
//   md-consejo     { personas: [[nombre, lo que dice]], fichas, va, mira }                      (HOJA.zonas)
//   md-puertas     { casos: [oración], va: [1 abre | 0 cierra], mira }                a [−1 | 0 | 1]
//   md-interruptor { interruptores: [{ si, efecto }], quiero: [efecto], mira }        on [0 | 1]
//   md-mitades     { destinos: [texto], tarjetas, va, mira }                                    (HOJA.hilos)
//   md-camino      { cruces: [{ antes, ramas: [a, b], va }], mira }                   c [−1 | 0 | 1]
//   md-frente      { activas: [{ quien, hace, que }], fichas, va, mira }   tres huecos por oración (HOJA.zonas)
//   md-tapa        { lineas: [[pedazos]], va: ['fila.pedazo'], n, mira, falta }                 (HOJA.toca)
//   md-fabrica     { estaciones: n, fichas, va, mira }                                          (HOJA.zonas)
const MD = (() => {
  const { esc, completo, zona, zonas, hilos, toca } = HOJA;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Lo común a las escenas propias: se marca cada pieza, se dice el aviso de la primera que falla y se muestra la buena.
  function califica(ui, p, ok, piezas, bienes, buena) {
    const marca = () => { const b = bienes(); piezas.forEach((el, i) => { el.classList.remove('hj-bien', 'hj-mal'); el.classList.add(b[i] ? 'hj-bien' : 'hj-mal'); }); };
    const primera = bienes().indexOf(false);
    marca();
    if (ok) { XS.merge(); return ui.nota(p.bien); }
    XS.nope(); ui.nota(p.mira?.[primera] || '', true);
    ui.espera(2600, () => { buena(); marca(); ui.nota(p.bien); });
  }

  // ------------------------------------------------------------------------------------------------- los medidores
  const NIVELES = ['prohibido', 'no hace falta', 'conviene', 'obligatorio'];
  const SEGURO = ["won't", 'might', 'will'];
  const SEGURO_ES = ['seguro que no', 'quizá', 'seguro que sí'];
  function medidor(nombre, d) {
    XG.juego(nombre, {
      ini: p => ({ v: p.oraciones.map(() => 0) }), listo: s => s.v.every(x => x > 0),
      ok: (s, p) => s.v.join() === p.meta.join(), sol: p => ({ v: [...p.meta] }),
      texto: p => p.oraciones.map((t, i) => d.dice(t, p.meta[i])).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj md-medidores ${nombre}"><div class="hj-esc">${p.oraciones.map((t, i) => `<section class="md-med"><p></p><div class="md-barra n${d.n}" aria-hidden="true">${'<i></i>'.repeat(d.n)}</div><div class="md-per"></div></section>`).join('')}${doc(p)}</div></div>`;
        const root = stage.firstChild, secs = [...root.querySelectorAll('.md-med')];
        const pinta = () => secs.forEach((el, i) => {
          const v = ui.s.v[i];
          el.querySelector('p').innerHTML = d.frase(p.oraciones[i], v);
          el.querySelectorAll('.md-barra i').forEach((b, k) => b.classList.toggle('on', k < v));
          el.querySelector('.md-barra').dataset.v = v;
        });
        const ps = secs.map((el, i) => XG.perilla(ui, el.querySelector('.md-per'), { et: `oración ${i + 1}`, min: 0, max: d.n, v: 0, cara: () => '', lee: v => (v ? d.nivel(v) : 'sin poner'), on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q }); pinta(); } }));
        pinta(); ui.nota(d.ayuda);
        return ok => califica(ui, p, ok, secs, () => ui.s.v.map((v, i) => v === p.meta[i]), () => { ui.muestra({ v: [...p.meta] }); ps.forEach((x, i) => x.set(p.meta[i])); pinta(); });
      },
    });
  }
  medidor('md-medidor', {
    n: 4, nivel: v => NIVELES[v - 1], frase: t => esc(t), dice: (t, v) => `${t} ${NIVELES[v - 1]}`,
    ayuda: 'Mueve cada medidor: de «prohibido» a «obligatorio».',
  });
  medidor('md-seguridad', {
    n: 3, nivel: v => SEGURO_ES[v - 1], frase: (t, v) => esc(t).replace('___', v ? `<b>${esc(SEGURO[v - 1])}</b>` : '<b>___</b>'), dice: (t, v) => t.replace('___', SEGURO[v - 1]),
    ayuda: 'Mueve cada medidor: la palabra cambia dentro de la oración.',
  });

  // ------------------------------------------------------------------------------------------------- letreros y avisos
  const L = d => `<path d="${d}"/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const DIB = {
    carne: L('M6 11h36v26H6z') + C(16, 21, 4) + L('M10 31q6-7 12 0M27 19h10M27 26h10'),
    correr: C(30, 9, 4) + L('M28 15l-8 12 9 5-3 11M20 27l-10 4M26 18l11 7 6-3'),
    moneda: C(24, 24, 17) + C(24, 24, 11) + L('M24 18v12M21 21h5M21 27h5'),
    cama: L('M6 12v28M6 30h36v10M42 30v-7q0-4-5-4H18v11') + C(12, 23, 4),
    barra: L('M11 6h26v36H11zM11 18h26M11 30h26M24 6v36'),
    perro: L('M10 20l6-9 5 7h8l9-3v9l-6 3v13h-5l-2-9h-8l-2 9h-5V25z') + C(32, 19, 1.4),
    puerta: L('M12 6h24v36H12zM8 42h32') + C(30, 25, 2),
    mapa: L('M5 10l12-4 14 5 12-4v31l-12 4-14-5-12 4zM17 6v31M31 11v31'),
  };
  const dib = k => `<svg class="md-dib" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${DIB[k] || ''}</svg>`;
  const letreros = (nombre, ayuda) => zonas(nombre, {
    rot: (p, i) => `${p.letreros[i].antes} … ${p.letreros[i].despues}`,
    escena: p => `<div class="md-letreros">${p.letreros.map((l, i) => `<section>${dib(l.dib)}<p>${esc(l.antes)} ${zona(i, '…', 'en-linea', `letrero ${i + 1}`)} ${esc(l.despues)}</p></section>`).join('')}</div>${doc(p)}`,
    ayuda,
  });
  letreros('md-letrero', 'Lleva a cada letrero la expresión que le falta. Sobra una.');
  letreros('md-aviso', 'Completa cada aviso con una palabra. Sobran dos.');

  // ------------------------------------------------------------------------------------------------- consejos
  const cara = () => '<svg class="md-cara" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="19"/><circle class="md-ojo" cx="17" cy="20" r="2.2"/><circle class="md-ojo" cx="31" cy="20" r="2.2"/><path class="md-igual" d="M17 32h14"/><path class="md-feliz" d="M15 29q9 10 18 0"/><path class="md-triste" d="M15 35q9-9 18 0"/></svg>';
  zonas('md-consejo', {
    rot: (p, i) => p.personas[i][0],
    escena: p => `<div class="md-gente">${p.personas.map(([n, t], i) => `<section class="md-persona">${cara()}<div><small>${esc(n)}</small><q>${esc(t)}</q></div>${zona(i, 'consejo', '', `consejo para ${n}`)}</section>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva a cada persona su consejo: su cara cambia al comprobar. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- las puertas
  const PUERTA = e => (e === 1 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ab" d="M8 6l14 6v38L8 44z"/>'
    : e === 0 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ce" d="M12 10h24v34H12z"/><circle class="md-perno" cx="31" cy="27" r="2.4"/>'
      : '<path class="md-marco md-guiones" d="M8 6h32v38H8z"/><text x="24" y="32">?</text>');
  const ESTADO = e => (e === 1 ? 'abierta' : e === 0 ? 'cerrada' : 'sin decidir');
  XG.juego('md-puertas', {
    ini: p => ({ a: p.casos.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
    ok: (s, p) => s.a.join() === p.va.join(), sol: p => ({ a: [...p.va] }),
    texto: p => p.casos.map((t, i) => `${t.split(' ')[0]}: ${ESTADO(p.va[i])}`).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-puertas"><div class="hj-esc">${p.casos.map((t, i) => `<button type="button" class="md-puerta" data-i="${i}"><svg viewBox="0 0 48 54" aria-hidden="true" focusable="false"></svg><span>${esc(t)}</span><i></i></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-puerta')];
      const pinta = () => bs.forEach((b, i) => {
        const e = ui.s.a[i];
        b.querySelector('svg').innerHTML = PUERTA(e); b.querySelector('i').textContent = ESTADO(e);
        b.setAttribute('aria-label', `${p.casos[i]} Puerta ${ESTADO(e)}`);
      });
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-puerta'); if (!b || ui.locked) return;
        const a = [...ui.s.a], i = +b.dataset.i; a[i] = a[i] === 1 ? 0 : 1; ui.set({ a }); XS.pop(); pinta();
      });
      pinta(); ui.nota('Toca una puerta para abrirla; otro toque la cierra.');
      return ok => califica(ui, p, ok, bs, () => ui.s.a.map((x, i) => x === p.va[i]), () => { ui.muestra({ a: [...p.va] }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- las causas
  const buenas = p => p.interruptores.map(x => (p.quiero.includes(x.efecto) ? 1 : 0));
  const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
  XG.juego('md-interruptor', {
    ini: p => ({ on: p.interruptores.map(() => 0) }), listo: s => s.on.some(Boolean),
    ok: (s, p) => s.on.join() === buenas(p).join(), sol: p => ({ on: buenas(p) }),
    texto: p => p.interruptores.filter(x => p.quiero.includes(x.efecto)).map(x => `If ${x.si}, ${x.efecto}.`).join(' '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-causas"><div class="hj-esc"><div class="md-quiero"><small>Queremos que pase:</small>${p.quiero.map(q => `<p data-q="${esc(q)}"><i></i>${esc(mayus(q))}.</p>`).join('')}</div>${p.interruptores.map((x, i) => `<button type="button" class="md-llave" role="switch" aria-checked="false" data-i="${i}"><b aria-hidden="true"><i></i></b><span>If ${esc(x.si)}…</span><em></em></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-llave')], metas = [...root.querySelectorAll('[data-q]')];
      const pinta = (revela = false) => {
        bs.forEach((b, i) => { b.setAttribute('aria-checked', !!ui.s.on[i]); b.querySelector('em').textContent = revela && ui.s.on[i] ? `→ ${p.interruptores[i].efecto}` : ''; });
        metas.forEach(m => m.classList.toggle('on', revela && p.interruptores.some((x, i) => ui.s.on[i] && x.efecto === m.dataset.q)));
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-llave'); if (!b || ui.locked) return;
        const on = [...ui.s.on], i = +b.dataset.i; on[i] = on[i] ? 0 : 1; ui.set({ on }); XS.tick(i * 3); pinta();
      });
      pinta(); ui.nota('Toca un interruptor para encender o apagar esa causa.');
      return ok => {
        const bien = () => ui.s.on.map((x, i) => x === buenas(p)[i]);
        pinta(true);
        // Solo se marcan las llaves que importan: las encendidas y las que debían estarlo.
        const marca = () => bs.forEach((b, i) => { b.classList.remove('hj-bien', 'hj-mal'); if (ui.s.on[i] || buenas(p)[i]) b.classList.add(bien()[i] ? 'hj-bien' : 'hj-mal'); });
        marca();
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope(); ui.nota(p.mira[bien().indexOf(false)], true);
        ui.espera(2600, () => { ui.muestra({ on: buenas(p) }); pinta(true); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- las mitades
  hilos('md-mitades', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i],
    escena: p => `<div class="md-finales">${p.destinos.map((t, i) => `<div class="md-final" data-t="${i}" tabindex="0" role="button">… ${esc(t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada condición hasta su resultado.',
  });

  // ------------------------------------------------------------------------------------------------- el camino
  // Las dos oraciones que se van armando: cada cruce pone su pedazo; un punto cierra la oración.
  const frase = (p, c) => p.cruces.map((x, i) => `${x.antes} ${c[i] >= 0 ? x.ramas[c[i]] : '___'}`.trim()).join(' ');
  XG.juego('md-camino', {
    ini: p => ({ c: p.cruces.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
    ok: (s, p) => s.c.every((x, i) => x === p.cruces[i].va), sol: p => ({ c: p.cruces.map(x => x.va) }),
    texto: p => frase(p, p.cruces.map(x => x.va)),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-camino"><div class="hj-esc"><p class="md-frase" aria-live="polite"></p><ol>${p.cruces.map((x, i) => `<li data-i="${i}"><small>cruce ${i + 1}${x.antes ? ` · ${esc(x.antes)} …` : ''}</small><div>${x.ramas.map((r, k) => `<button type="button" class="md-rama" data-i="${i}" data-k="${k}" aria-pressed="false">${esc(r)}</button>`).join('')}</div></li>`).join('')}</ol>${doc(p)}</div></div>`;
      const root = stage.firstChild, lis = [...root.querySelectorAll('li')];
      const pinta = () => {
        root.querySelector('.md-frase').textContent = frase(p, ui.s.c);
        root.querySelectorAll('.md-rama').forEach(b => { const on = ui.s.c[+b.dataset.i] === +b.dataset.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        lis.forEach((li, i) => { li.classList.toggle('izq', ui.s.c[i] === 0); li.classList.toggle('der', ui.s.c[i] === 1); });
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-rama'); if (!b || ui.locked) return;
        const c = [...ui.s.c]; c[+b.dataset.i] = +b.dataset.k; ui.set({ c }); XS.tick(+b.dataset.i * 3); pinta();
      });
      pinta(); ui.nota('En cada cruce, toca el pedazo por donde sigue la oración.');
      return ok => califica(ui, p, ok, lis, () => ui.s.c.map((x, i) => x === p.cruces[i].va), () => { ui.muestra({ c: p.cruces.map(x => x.va) }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- al frente
  zonas('md-frente', {
    rot: (p, i) => `oración ${Math.floor(i / 3) + 1}, hueco ${i % 3 + 1}`,
    escena: p => `${p.activas.map((a, n) => `<div class="md-giro"><p class="md-activa"><span><small>quién</small>${esc(a.quien)}</span><span><small>hace</small>${esc(a.hace)}</span><span><small>qué</small>${esc(a.que)}</span></p><div class="md-pasiva">${[0, 1, 2].map(k => zona(n * 3 + k, String(k + 1), '', `oración ${n + 1}, hueco ${k + 1}`)).join('')}</div></div>`).join('')}${doc(p)}`,
    ayuda: 'Debajo de cada oración arma la misma idea en pasiva. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- tapar a quien actúa
  toca('md-tapa', {
    modo: 'tacha', claves: p => p.lineas.flatMap((l, i) => l.map((_, k) => `${i}.${k}`)),
    texto: p => `Quien actúa: ${p.va.map(c => { const [i, k] = c.split('.'); return p.lineas[+i][+k].replace(/\.$/, ''); }).join(' · ')}`,
    escena: (p, T) => `<ul class="md-tapas">${p.lineas.map((l, i) => `<li>${l.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</li>`).join('')}</ul>${doc(p)}`,
    ayuda: 'Toca un pedazo para taparlo; otro toque lo destapa.',
  });

  // ------------------------------------------------------------------------------------------------- la fábrica
  const MAQ = n => `<svg class="md-maq" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M7 16h34v24H7zM14 16V8h12v8"/><circle cx="24" cy="28" r="7"/><text x="24" y="32">${n}</text></svg>`;
  zonas('md-fabrica', {
    rot: (p, i) => `máquina ${i + 1}`,
    escena: p => `<ol class="md-banda">${Array.from({ length: p.estaciones }, (_, i) => `<li>${MAQ(i + 1)}${zona(i, 'paso', '', `máquina ${i + 1}`)}</li>`).join('')}</ol>${doc(p)}`,
    ayuda: 'La banda va de la máquina 1 hacia abajo. Pon en cada una su paso.',
  });

  return { DIB, dib, NIVELES, SEGURO, frase };
})();
;
//#archivo js/games/marca-mueve.js
// Lo que pasa en los ejercicios de tocar al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, la escena se mueve»). Se carga
// después de las escenas y lo usa XG.marca (logica-kit.js):
//   XG.MUEVE[nombre](K, p, on, f, st)  dibujo encima de la escena que ejecuta lo marcado; f va de 0 a 1.   st: los sitios
//   XG.PRUEBA[nombre](p, i)            la cuenta de ese sitio, que aparece debajo de su dato al revisarlo.
// Las dos son puras. Sin ellas, cada sitio marcado salta o se sacude al revisarse.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100).replace('-', '−'), si = on => on.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
  const paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));      // el turno k de n
  const mezcla = (a, b, f) => a + (b - a) * f, div = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
  const onda = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = paso(f, k * 0.25, l.length * 0.25 + 0.75); return q > 0 && q < 1 ? K.f(1 - q, K.c(st[i].x, st[i].y, 8 + q * 30, 'fn gr')) : ''; }).join('');
  onda.corta = true;   // no se repite con la respuesta buena
  // Una línea que crece por varios puntos.
  const crece = (K, P, f, cls) => { const L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let r = f * T; const out = [P[0]]; for (let i = 0; i < L.length && r > 0; i++) { const k = Math.min(1, r / (L[i] || 1)); out.push([mezcla(P[i][0], P[i + 1][0], k), mezcla(P[i][1], P[i + 1][1], k)]); r -= L[i]; } return out.length > 1 ? K.pl(out, cls) : ''; };
  const cae = (K, p, on, f, st) => si(on).map((i, k, l) => { const q = Math.min(1, paso(f, k * 0.6, l.length * 0.6 + 1)); return q > 0 && q < 1 ? K.f(q, K.r(st[i].x - st[i].w / 2, st[i].y - st[i].h / 2 - (1 - q) * 46, st[i].w, st[i].h, 'fa', 6)) : ''; }).join('');
  // Las seis caras de un molde: hacia dónde mira cada celda al doblar, y el orden en que se doblan.
  const neg = a => a.map(x => -x || 0);
  function dobla(cel) {
    const en = new Map(cel.map((c, i) => [c.join(), i])), out = Array(cel.length).fill(null), q = [0], orden = [];
    out[0] = { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] };
    while (q.length) { const i = q.shift(), [c, g] = cel[i], { n, r, d } = out[i]; orden.push(i); for (const [dx, dy, o] of [[1, 0, { n: r, r: neg(n), d }], [-1, 0, { n: neg(r), r: n, d }], [0, 1, { n: d, r, d: neg(n) }], [0, -1, { n: neg(d), r, d: n }]]) { const j = en.get([c + dx, g + dy].join()); if (j != null && !out[j]) { out[j] = o; q.push(j); } } }
    return { n: out.map(x => x && x.n.join()), orden };
  }

  XG.MUEVE = {
    // La corriente avanza por lo que está cerrado; si llega, el bombillo prende.
    'prende-circuito'(K, p, on, f) {
      const rama = y => [[60, 86], [60, y], [178, y], [178, 86]], a = [on[0] && 46, on[1] && 126].filter(Boolean), pasa = a.length > 0;
      let h = crece(K, [[10, 86], [60, 86]], Math.min(1, f * 4), 'la gr');
      if (f > 0.25) for (const y of a) h += crece(K, rama(y), Math.min(1, (f - 0.25) * 2.5), 'la gr');
      if (pasa && f > 0.65) h += crece(K, [[178, 86], on[2] ? [284, 86] : [202, 86]], Math.min(1, (f - 0.65) * 4), 'la gr');
      const llega = pasa && on[2];
      return h + (f >= 0.9 ? (llega ? K.c(304, 86, 20, 'fop') + K.c(304, 86, 20, 'fo') + [0, 45, 90, 270, 315].map(g => K.l(...K.at(304, 86, 24, g), ...K.at(304, 86, 30, g), 'lo gr')).join('') : pasa ? K.t(212, 66, '✗', 'tf') : K.t(60, 70, '✗', 'tf')) : '');
    },
    // La aguja da dos vueltas y al final se lee cuántos favorables marcó.
    'ruleta-favorables': (K, p, on, f) => K.l(170, 104, ...K.at(170, 104, 48, 90 - f * 720), 'lf gr') + K.c(170, 104, f >= 1 ? 22 : 8, 'fc') + (f >= 1 ? K.t(170, 110, `${si(on).length}/${p.nums.length}`, 'b') : ''),
    'mayor-tramo'(K, p, on, f) { const x = i => 40 + i * 260 / (p.v.length - 1), y = n => 136 - n * 2.8; return si(on).map(i => crece(K, [[x(i), y(p.v[i])], [x(i + 1), y(p.v[i])], [x(i + 1), y(p.v[i + 1])]], f, 'lf gr d') + K.f(f, K.l(x(i), y(p.v[i]), x(i + 1), y(p.v[i + 1]), 'lf gr'))).join(''); },
    'prende-focos'(K, p, on, f) { const l = si(on), B = [16, 8, 4, 2, 1]; let s = 0; const h = l.map((i, k) => { const q = paso(f, k, l.length); s += q >= 1 ? B[i] : 0; return q > 0 ? [20, 60, 120, 160].map(g => K.l(...K.at(50 + i * 60, 60, 21, g), ...K.at(50 + i * 60, 60, 21 + 7 * q, g), 'lg')).join('') : ''; }).join(''); return h + K.t(330, 22, `van ${s}`, s === p.n ? 'b to' : 'b', 'end'); },
    'pinta-operacion': onda, 'pinta-negacion': onda, 'donde-alguien': onda, 'zonas-posibles': onda, 'pinta-tres': onda, 'cruce-sin-b': onda, 'rejilla-permitida': onda, 'ruletas-alguno': onda, 'cruce-numeros': onda, 'donde-pintura': onda,
    'vecinas-cara': (K, p, on, f, st) => { const a = st[p.letras.indexOf(p.de)]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'vista-frente': cae, 'vista-izquierda': cae, 'escalera-cuatro': cae,
    // La mitad dada se voltea sobre el espejo.
    'espejo-vertical': (K, p, on, f) => p.dada.map(i => { const c = i % p.c, r = Math.floor(i / p.c), x0 = 162 - (p.c - c) * 36 + 16, x1 = 178 + (p.c - 1 - c + 0.5) * 36, g = Math.cos(Math.PI * f), w = Math.max(1, 32 * Math.abs(g)), x = (x0 + x1) / 2 + (x0 - x1) / 2 * g; return K.r(x - w / 2, 14 + r * 36 + 2, w, 32, 'fn gr', 4); }).join(''),
    // La hoja se abre, primero hacia abajo y después hacia la derecha.
    'papel-abierto'(K, p, on, f) { const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1), X = c => 190 + (c + 0.5) * 36, Y = c => 30 + (c + 0.5) * 36, y2 = mezcla(Y(p.f), Y(3 - p.f), a), x2 = mezcla(X(p.c), X(3 - p.c), b); return K.r(190, 30, 72 + 72 * b, 72 + 72 * a, 'fn gr', 2) + K.c(X(p.c), Y(p.f), 9, 'fn gr') + (a > 0.05 ? K.c(X(p.c), y2, 9, 'fn gr') : '') + (b > 0.05 ? K.c(x2, Y(p.f), 9, 'fn gr') + K.c(x2, Y(3 - p.f), 9, 'fn gr') : ''); },
    // Cada molde marcado se dobla cara por cara; si dos caen en el mismo sitio, se ve.
    'cierra-cubo': (K, p, on, f) => si(on).map(i => { const m = p.moldes[i], u = 19, w = Math.max(...m.map(c => c[0])) + 1, h = Math.max(...m.map(c => c[1])) + 1, x = 62 + (i % 3) * 108 - w * u / 2, y = 60 + Math.floor(i / 3) * 112 - h * u / 2, D = dobla(m), choca = k => D.n.some((z, j) => j !== k && z === D.n[k]), cierra = !D.n.some((_, k) => choca(k)); return D.orden.slice(0, Math.ceil(f * m.length)).map(k => K.r(x + m[k][0] * u, y + m[k][1] * u, u, u, f >= 1 ? (cierra ? 'fo' : choca(k) ? 'ff' : 'fa') : 'fa', 2)).join(''); }).join(''),
    // El modelo, girado hasta que coincide (o no) con cada mesa marcada.
    'misma-mesa': (K, p, on, f) => si(on).map(i => { const n = p.modelo.length, k = p.mesas[i].indexOf(p.modelo[0]), x = 90 + (i % 2) * 160, y = 170 + Math.floor(i / 2) * 106; return p.modelo.map((t, j) => { const [a, b] = K.at(x, y, 13, 90 - (j + k * f) * 360 / n); return K.t(a, b + 4, t, f >= 1 ? (p.mesas[i][(j + k) % n] === t ? 's to' : 's tf') : 's'); }).join(''); }).join(''),
    'giro-o-espejo': (K, p, on, f) => si(on).map(i => { const [g, v] = p.figs[i], u = 19, a = g * f * Math.PI / 180, cx = 62 + (i % 3) * 108, cy = 152 + Math.floor(i / 3) * 96, mx = (Math.max(...p.cel.map(c => c[0])) + 1) / 2, my = (Math.max(...p.cel.map(c => c[1])) + 1) / 2; return p.cel.map(([c, r]) => K.p([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]].map(([x, y]) => { const X = (x - mx) * u * 0.96, Y = (y - my) * u * 0.96; return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)]; }), f >= 1 ? (v ? 'ff' : 'fo') : 'fn gr')).join(''); }).join(''),
    // Los caminos que se marcaron, de a uno.
    'palabra-camino'(K, p, on, f) { const u = 30, x0 = 170 - p.e * u / 2, y0 = 92, l = si(on); return l.map((i, k) => { let x = x0, y = y0; const P = [[x, y]]; for (const c of p.fichas[i]) { if (c === 'E') x += u; else y -= u; P.push([x, y]); } const q = paso(f, k, l.length); return q > 0 ? crece(K, P, q, `${['la', 'lg', 'lf', 'lo'][k % 4]} gr`) + (q >= 1 ? K.c(x, y, 5, x === x0 + p.e * u && y === y0 - p.n * u ? 'fo' : 'ff') : '') : ''; }).join(''); },
    'rombo-cuadras': (K, p, on, f, st) => { const A = st[p.A[1] * (p.c + 1) + p.A[0]]; return si(on).map(i => crece(K, [[A.x, A.y], [st[i].x, A.y], [st[i].x, st[i].y]], f, 'la')).join(''); },
    'dos-lados': (K, p, on, f, st) => si(on).map((i, k) => { const a = p.de - 1, d = (i - a + p.n) % p.n, s = d <= p.n / 2 ? 1 : -1, m = Math.min(d, p.n - d); return m ? crece(K, Array.from({ length: m + 1 }, (_, j) => { const q = st[(a + s * j + p.n * 2) % p.n]; return [170 + (q.x - 170) * 0.68, 108 + (q.y - 108) * 0.68]; }), f, k ? 'lg gr' : 'la gr') : ''; }).join(''),
    'piezas-diez'(K, p, on, f) { const s = si(on).reduce((a, i) => a + p.piezas[i], 0), w = Math.min(290, 290 * s * f / p.total); return K.r(25, 22, w, 16, 'fa') + K.t(330, 16, N(s * f), 's', 'end') + (f >= 1 ? K.l(25 + 2.9 * p.pct, 18, 25 + 2.9 * p.pct, 42, 'lo gr') + K.t(25 + 2.9 * p.pct, 54, `${p.pct} %`, 's to') : ''); },
    'donde-cabe'(K, p, on, f, st) { const u = st[1].x - st[0].x, l = si(on), k = Math.min(l.length - 1, Math.floor(f * l.length)), i = l[k], c = i % p.cols, r = Math.floor(i / p.cols), cabe = c + p.s <= p.cols && r + p.s <= p.filas; return f >= 1 ? '' : K.r(st[i].x - u / 2, st[i].y - u / 2, p.s * u, p.s * u, cabe ? 'fo' : 'ff', 4); },
    'tacha-cruz': (K, p, on, f, st) => { const a = st[p.si[0] * p.cols.length + p.si[1]]; return si(on).map(i => crece(K, [[a.x, a.y], [st[i].x, st[i].y]], f, 'lf d')).join(''); },
    'hueco-unico': (K, p, on, f, st) => { const n = p.cols.length, m = p.filas.length; return si(on).map(i => { const r = Math.floor(i / n), c = i % n, s = st[i]; return [st[r * n], st[r * n + n - 1], st[c], st[(m - 1) * n + c]].map(q => crece(K, [[s.x, s.y], [q.x, q.y]], f, 'lg d')).join(''); }).join(''); },
    // Cada letra viaja a su reflejo en la diagonal.
    'tabla-desigual': (K, p, on, f, st) => { const n = p.letras.length; return si(on).map(k => { const i = Math.floor(k / n), j = k % n, a = st[k], b = st[j * n + i]; return i === j || f >= 1 ? '' : K.t(mezcla(a.x, b.x, f), mezcla(a.y, b.y, f) + 6, p.tab[i][j], 'b tf'); }).join(''); },
  };

  const orden = t => [...t].sort().join(''), CAR = { promedio: d => N(d.reduce((a, b) => a + b, 0) / d.length), mediana: d => N([...d].sort((a, b) => a - b)[(d.length - 1) / 2]), moda: d => N([...d].sort((a, b) => d.filter(x => x === b).length - d.filter(x => x === a).length)[0]), suma: d => N(d.reduce((a, b) => a + b, 0)) };
  const fin = ms => ms.reduce(([x, y], [d, n]) => [x + ({ E: n, O: -n }[d] || 0), y + ({ N: n, S: -n }[d] || 0)], [0, 0]);
  XG.PRUEBA = {
    'toca-primos': (p, i) => { const n = p.nums[i]; return n === 1 ? 'un divisor' : div(n) === n ? `1 · ${n}` : `${div(n)} · ${n / div(n)}`; },
    'siete-veces': (p, i) => { const n = p.nums[i], s = Math.floor(n / 10) + n % 10; return `${p.k} · ${s} = ${p.k * s}`; },
    'x-consigo': (p, i) => `da ${N(p.f(p.nums[i], p.nums[i]))}`,
    'tumba-todos': (p, i) => `${p.a}: ${p.nums[i] % p.a ? 'no' : 'sí'} · ${p.b}: ${p.nums[i] % p.b ? 'no' : 'sí'}`,
    'enteros-entre': (p, i) => `da ${N(p.g(p.nums[i]))}`,
    'precio-posible': (p, i) => { const n = p.nums[i], m = (p.a + p.b) / 2; return n <= p.a || n >= p.b ? 'no está entre' : n === m ? 'igual de los dos' : n < m ? 'más del barato' : 'más del caro'; },
    'cifra-que-falta': (p, i) => { const n = p.a.replace(/\D/g, '') * 10 + i; return n % p.by ? `sobra ${n % p.by}` : 'exacta'; },
    'tabla-criterios': (p, i) => { const m = p.c.length, n = p.f[Math.floor(i / m)], d = p.c[i % m]; return n % d ? `sobra ${n % d}` : `da ${n / d}`; },
    'tabla-desigual': (p, i) => { const n = p.letras.length, a = p.tab[Math.floor(i / n)][i % n], b = p.tab[i % n][Math.floor(i / n)]; return a === b ? `${a} = ${b}` : `${a} ≠ ${b}`; },
    'tabla-diferencia': (p, i) => String(Math.abs(Math.floor(i / 6) - i % 6)),
    'mismo-residuo': (p, i) => `deja ${((p.nums[i] % p.c) + p.c) % p.c}`,
    'regla-todos': (p, i) => p.e.map(([a]) => `${a} → ${N(p.casos[i].f(a))}`).join(' · '),
    'mismo-sabor': (p, i) => { const a = p.jarras[i][0] * p.modelo[1], b = p.jarras[i][1] * p.modelo[0]; return `${a} ${a === b ? '=' : '≠'} ${b}`; },
    'compara-porciento': (p, i) => `${N(p.grupos[i][0] / p.grupos[i][1] * 100)} %`,
    'pasan-porciento': (p, i) => { const [a, b] = p.fichas[i].match(/\d+/g); return `${N(a / b * 100)} %`; },
    'mismo-final': (p, i) => { const v = [100]; p.caminos[i].forEach(k => v.push(v.at(-1) * (1 + k / 100))); return v.map(N).join(' → '); },
    'mayor-tramo': (p, i) => { const c = (p.v[i + 1] - p.v[i]) / p.v[i] * 100; return `${c >= 0 ? '+' : ''}${N(R(c * 10) / 10)} %`; },
    'mismo-destino': (p, i) => { const [x, y] = fin(p.listas[i]), l = [x && `${Math.abs(x)}${x > 0 ? 'E' : 'O'}`, y && `${Math.abs(y)}${y > 0 ? 'N' : 'S'}`].filter(Boolean); return `queda en ${l.join(' y ') || 'A'}`; },
    'palabras-distintas': (p, i) => orden(p.fichas[i]), 'mismo-grupo': (p, i) => orden(p.fichas[i]),
    'dato-exagerado': (p, i) => `${CAR[p.fichas[i]](p.d)} → ${CAR[p.fichas[i]](p.e)}`,
    'donde-pintura': (p, i) => String(1 + [Math.floor(i / p.n), i % p.n].filter(k => k === 0 || k === p.n - 1).length),
  };
})();
;
//#archivo js/games/rotula-mueve.js
// Lo que pasa en los ejercicios de arrastrar fichas al comprobar (spec 2026-11-24-ejercicios-explora, «Al comprobar, las fichas se mueven»).
// Lo usa XG.rotula (figura-kit.js):
//   XG.ROTULA[nombre](K, p, v, f)   dibujo encima de la escena que ejecuta lo puesto; v: la ficha de cada lugar; f de 0 a 1
//   XG.ORDEN[nombre]                en qué orden se revisan los lugares, si no es el de siempre
//   XG.cadena(ops, v)               lo que da la cuenta con las fichas puestas («9», «·», «8», «=»), o null si no hay cuenta
// Todo es puro.
(() => {
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const num = s => { const m = /^(−?\d+(?:\.\d+)?)(?:\/(\d+))?$/.exec(String(s).replace('-', '−')); if (!m) return null; const a = +m[1].replace('−', '-'), b = +(m[2] || 1); return Number.isInteger(a) ? [a, b] : [Math.round(a * 1000), 1000 * b]; };
  const red = ([a, b]) => { const g = mcd(a, b) || 1; return b / g < 0 ? [-a / g, -b / g] : [a / g, b / g]; };
  const esc = r => { const [a, b] = red(r); return (b === 1 ? String(a) : `${a}/${b}`).replace('-', '−'); };
  XG.cadena = (ops, v) => {
    const k = ops?.indexOf('=') ?? -1; if (k < 1 || ops.slice(0, k).some(o => !['·', '+', '−', '÷'].includes(o)) || (ops.slice(0, k).some(o => '·÷'.includes(o)) && ops.slice(0, k).some(o => '+−'.includes(o)))) return null;
    const n = v.slice(0, k + 1).map(num); if (n.some(x => !x)) return null;
    let r = n[0];
    for (let i = 0; i < k; i++) { const [a, b] = r, [c, d] = n[i + 1], o = ops[i]; if (o === '÷' && !c) return null; r = red(o === '·' ? [a * c, b * d] : o === '÷' ? [a * d, b * c] : o === '+' ? [a * d + c * b, b * d] : [a * d - c * b, b * d]); }
    const tx = s => String(s).replace('−', '-').replace(/^(-?\d+)\/(\d+)$/, '\\tfrac{$1}{$2}'), par = s => (s.startsWith('-') ? `(${s})` : s);
    return { en: k + 1, t: esc(r), tex: `$${v.slice(0, k + 1).map((x, i) => (i ? ` ${{ '·': '\\cdot', '÷': '\\div', '−': '-', '+': '+' }[ops[i - 1]]} ${par(tx(x))}` : tx(x))).join('')} = ${tx(esc(r))}$` };
  };
  const mezcla = (a, b, f) => a + (b - a) * f, paso = (f, k, n) => Math.max(0, Math.min(1, f * n - k));
  const crece = (K, [a, b], [c, d], f, cls) => (f > 0 ? K.l(a, b, mezcla(a, c, f), mezcla(b, d, f), cls) : '');
  const marco = (K, x, q) => (q > 0 && q < 1 ? K.r(x - 28, 38, 56, 138 * Math.min(1, q * 1.4), 'fn gr', 10) : '');
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−'), V = s => +String(s).replace('−', '-');

  XG.ORDEN = { 'desde-el-final': [1, 0], 'deshace-operador': [1, 0], 'llena-encuesta': [1, 0, 2, 3], 'arbol-operador': [0, 1, 2], 'suma-con-letras': [0, 1, 2] };
  XG.ROTULA = {
    // Los resultados suben por el árbol.
    'arbol-operador': (K, p, v, f) => [[90, 1], [250, 1]].map(([x]) => crece(K, [x - 32, 140], [x - 10, 116], paso(f, 0, 2), 'la gr') + crece(K, [x + 32, 140], [x + 10, 116], paso(f, 0, 2), 'la gr')).join('') + crece(K, [100, 76], [150, 48], paso(f, 1, 2), 'lg gr') + crece(K, [240, 76], [190, 48], paso(f, 1, 2), 'lg gr'),
    'arbol-primos': (K, p, v, f) => { const l = [[131, 30, 58], [178, 76, 108], [226, 126, 158]], d = [+p.n, V(v[1]), V(v[3])]; return l.map(([x, a, y], i) => { const q = paso(f, i, 3), ok = V(v[2 * i]) * V(v[2 * i + 1]) === d[i]; return crece(K, [x - 8, a], [x - 38, y - 20], q, 'la gr') + crece(K, [x + 8, a], [x + 38, y - 20], q, 'la gr') + (q >= 1 ? K.t(i < 2 ? [215, 263][i] : 148, [62, 112, 162][i], `${v[2 * i]} · ${v[2 * i + 1]} ${ok ? '=' : '≠'} ${d[i]}`, ok ? 's to' : 's tf', i < 2 ? 'start' : 'end') : ''); }).join(''); },
    'arbol-bolsa': (K, p, v, f) => crece(K, [82, 103], [126, 58], paso(f, 0, 2), 'lf gr') + crece(K, [82, 103], [126, 148], paso(f, 0, 2), 'la gr') + [[58, 36], [58, 80], [148, 126], [148, 170]].map(([a, b], i) => crece(K, [150, a], [206, b], paso(f, 1, 2), i % 2 ? 'la gr' : 'lf gr')).join(''),
    // Cada círculo suma lo que tiene adentro.
    'tres-circulos'(K, p, v, f) { const [ab, ac, bc, a, b, c] = v.map(V), z = V(p.c), s = [a + ab + ac + z, b + ab + bc + z, c + ac + bc + z]; return [[138, 66, 'la'], [202, 66, 'lg'], [170, 120, 'lf']].map(([x, y, l], i) => K.arc(x, y, 54, 90, 90 + 359 * paso(f, i, 3), `${l} gr`)).join('') + [[76, 40, 'end'], [264, 40, 'start'], [232, 178, 'start']].map(([x, y, q], i) => (paso(f, i, 3) >= 1 ? K.t(x, y, `suma ${s[i]}`, 's', q) : '')).join(''); },
    'llena-encuesta': (K, p, v, f) => [1, 0, 2, 3].map((i, k) => { const q = paso(f, k, 4), [x, y] = [[98, 92], [170, 92], [242, 92], [46, 154]][i]; return q > 0 && q < 1 ? K.f(1 - q, K.c(x, y, 14 + 30 * q, 'fn gr')) : ''; }).join('') + K.t(316, 168, `van ${[1, 0, 2, 3].reduce((s, i, k) => s + (paso(f, k, 4) >= 1 ? V(v[i]) : 0), 0)}`, 's', 'end'),
    // La fila del primero y la columna del segundo se cruzan.
    'lee-operacion'(K, p, v, f) { const L = p.letras, par = [['q', 's'], ['s', 'q'], ['r', v[2]]], n = L.length; return par.map(([a, b], k) => { const q = paso(f, k, 3); if (q <= 0 || (q >= 1 && k < 2)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 34; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.95 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    'cadena-en-tabla'(K, p, v, f) { const L = p.letras, o = (a, b) => p.tab[L.indexOf(a)][L.indexOf(b)], par = [['t', 'u'], [o('t', 'u'), 'v'], ['u', 'v'], ['t', o('u', 'v')], [v[2], 'u']]; return par.map(([a, b], k) => { const q = paso(f, k, 5); if (q <= 0 || (q >= 1 && k < 4)) return ''; const x = 46 + L.indexOf(b) * 32, y = 46 + L.indexOf(a) * 38; return crece(K, [30, y], [x, y], Math.min(1, q * 2), 'lg gr') + crece(K, [x, 28], [x, y], Math.max(0, q * 2 - 1), 'la gr') + (q > 0.9 ? K.c(x, y, 13, 'fn gr') : ''); }).join(''); },
    // Las columnas se operan con las cifras puestas.
    'suma-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${10 * V(v[2]) + 8 + 40 + V(v[0])}`, 'b', 'end') : ''),
    'resta-con-letras': (K, p, v, f) => marco(K, 206, paso(f, 0, 2)) + marco(K, 146, paso(f, 1, 2)) + (f >= 1 ? K.t(330, 158, `da ${N(70 + V(v[0]) - 10 * V(v[1]) - 8)}`, 'b', 'end') : ''),
    'producto-con-letras': (K, p, v, f) => crece(K, [140, 80], [100, 80], paso(f, 0, 2), 'lg gr') + crece(K, [140, 72], [62, 72], paso(f, 1, 2), 'la gr') + (f >= 1 ? K.t(330, 64, `${v[1]}${p.u} × ${p.k} = ${(10 * V(v[1]) + V(p.u)) * p.k}`, 's', 'end') : ''),
    // Se comprueba hacia adelante con lo que puso.
    'desde-el-final'(K, p, v, f) { const g = p.s.map(t => { const [a, b] = t.match(/(\d+)\/(\d+)/).slice(1).map(Number); return (b - a) / b; }), r = [V(v[0]) * g[0], V(v[1]) * g[1]]; return [[46, 170], [170, 297]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 70, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 92, `da ${N(r[i])}`, r[i] === (i ? V(p.queda) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    'deshace-operador'(K, p, v, f) { const k = p.s.map(t => +t.match(/\d+/)[0]), r = [V(v[0]) * k[0] + 3, V(v[1]) * k[1] + 3]; return [[44, 170], [170, 298]].map(([a, b], i) => { const q = paso(f, i, 2), x = mezcla(a, b, q); return q > 0 && q < 1 ? K.c(x, 62, 7, 'fA') : q >= 1 ? K.t((a + b) / 2, 86, `da ${N(r[i])}`, r[i] === (i ? V(p.sale) : V(v[1])) ? 's to' : 's tf') : ''; }).join(''); },
    // Se tachan parejas desde los extremos hasta el del medio.
    'ordena-centro'(K, p, v, f) { const n = p.d.length, m = (n - 1) / 2, X = i => 170 + (i - m) * 47; let h = ''; for (let k = 0; k < m; k++) { const q = paso(f, k, m); for (const i of [k, n - 1 - k]) h += crece(K, [X(i) - 17, 92], [X(i) + 17, 60], q, 'lf gr'); } return h + (f >= 1 ? K.c(X(m), 76, 25, 'fn gr') + K.l(170, 102, 170, 116, 'lo gr') : ''); },
    'tabla-edades': (K, p, v, f) => [66, 120].map((y, i) => [196, 290].map((x, j) => crece(K, [130, y + 24], [x, y + 24], paso(f, i * 2 + j, 4), j ? 'lg' : 'la')).join('')).join(''),
    'cadena-todos': (K, p, v, f) => [[148, 46, 'lf'], [126, 74, 'la'], [106, 100, 'lg']].map(([y, r, l], k) => K.arc(130, y, r, 90, 90 + 359 * paso(f, k, 3), `${l} gr`)).join(''),
    'suma-letras'(K, p, v, f) { const n = p.w.length, s = v.slice(0, n).reduce((a, x, i) => a + (paso(f, i, n) >= 1 ? V(x) : 0), 0); return Array.from({ length: n }, (_, i) => { const q = paso(f, i, n); return q > 0 && q < 1 ? K.c(mezcla(40 + i * 62, 40 + n * 62 + 12, q), 60, 6, 'fA') : ''; }).join('') + K.t(40 + n * 62 + 12, 26, `van ${s}`, 's'); },
    'pasos-despeje': (K, p, v, f) => [0, 1, 2].map(i => crece(K, [282, 30 + i * 50], [282, 66 + i * 50], paso(f, i, 3), 'la gr')).join(''),
    'ciclo-ultima': (K, p, v, f) => [0, 1, 2, 3].map(i => { const q = paso(f, i, 4), a = 28 + i * 56; return q > 0 && q < 1 ? K.t(mezcla(a, a + 56, q), 58 - 14 * Math.sin(Math.PI * q), '× 2', 's ta') : ''; }).join(''),
  };
})();
;
//#archivo js/games/geo-kit.js
// Piezas de dibujo de los juegos de geometría del Preuniversitario UdeA (spec 2026-11-18-preuda-geometria). Va después
// de kit.js. Los ángulos van en grados, en sentido antihorario desde la derecha, como en el cuaderno.
const GEO = (() => {
  const rad = d => d * Math.PI / 180;
  // Punto a distancia r de (x, y) en la dirección d.
  const at = (x, y, r, d) => [x + r * Math.cos(rad(d)), y - r * Math.sin(rad(d))];
  // Dirección (0 a 360) en la que queda (x, y) visto desde (x0, y0).
  const angOf = (x0, y0, x, y) => (Math.atan2(y0 - y, x - x0) * 180 / Math.PI + 360) % 360;
  const snap = (v, s) => Math.round(v / s) * s;
  // Sector de a0 a a1 (a0 < a1) con su medida escrita afuera: así se «ve» un ángulo.
  function wedge(p, C, x, y, r, a0, a1, col, label, lr) {
    if (a1 - a0 < 0.5) return;
    const c = p.color(col); c.setAlpha(80);
    p.noStroke(); p.fill(c); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0), p.PIE);
    p.noFill(); p.stroke(col); p.strokeWeight(2); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0));
    if (label != null) { const [lx, ly] = at(x, y, lr ?? r + 15, (a0 + a1) / 2); TK.label(p, C, String(label), lx, ly, col, 13, 64); }
  }
  // Recta que pasa por (x, y) con dirección d, de largo 2·len.
  function line(p, x, y, len, d, col, w = 3) { const [a, b] = at(x, y, len, d), [c, e] = at(x, y, len, d + 180); p.stroke(col); p.strokeWeight(w); p.line(a, b, c, e); }
  // Manija para arrastrar: un punto con aro.
  function knob(p, C, x, y, col) { p.stroke(col); p.strokeWeight(3); p.fill(C.cream); p.circle(x, y, 22); }
  return { rad, at, angOf, snap, wedge, line, knob };
})();
;
//#archivo js/games/tijera-angulos.js
// Tijera de ángulos (Preuniversitario UdeA, pu-ge-1; spec 2026-11-18-preuda-geometria): dos rectas que se cruzan
// forman cuatro ángulos. Una recta está quieta; la otra se gira arrastrando su punta. El ángulo azul (el que se abre)
// muestra su medida en vivo; el ángulo por el que pregunta la ronda dice «?» hasta comprobar: hay que deducirlo.
//   'opp'  : el opuesto por el vértice debe medir `given`      → el azul mide lo mismo
//   'sup'  : el vecino (suplementario) debe medir `given`      → azul = 180 − given
//   'comp' : entre la recta y la vertical debe haber `given`   → azul = 90 − given (complementarios)
//   'ratio': el vecino debe ser `k` veces el azul              → azul = 180 / (k + 1)
// params = { rounds: [{ kind, given?, k? }] }   state = { rounds: [{ a }] }   (a de 5° en 5°, entre 5° y 175°)
GAMES['tijera-angulos'] = (() => {
  const want = r => (r.kind === 'opp' ? r.given : r.kind === 'sup' ? 180 - r.given : r.kind === 'comp' ? 90 - r.given : 180 / (r.k + 1));
  const PROMPT = {
    opp: r => `Abre la tijera: el ángulo opuesto al azul debe medir ${r.given}°`,
    sup: r => `Abre la tijera: el ángulo vecino del azul debe medir ${r.given}°`,
    comp: r => `El ángulo verde, hasta la vertical, debe medir ${r.given}°`,
    ratio: r => `El ángulo vecino debe ser ${r.k === 2 ? 'el doble' : r.k === 3 ? 'el triple' : `${r.k} veces`} del azul`,
  };
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ a: 100 }),
    ok: (s, r) => s.a === want(r),
    solution: r => `azul = ${want(r)}°`,
    prompt: r => PROMPT[r.kind](r),
    foot: r => (r.kind === 'opp' ? 'Los opuestos por el vértice son iguales' : r.kind === 'comp' ? 'Complementarios: suman 90°' : 'Los vecinos son suplementarios: suman 180°'),
    layout(G) { G.ox = G.W / 2; G.oy = (112 + G.H - 30) / 2 + 8; G.R = Math.min(G.W * 0.4, (G.H - 170) / 2); },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, ox, oy, R } = G, a = s.a, show = G.locked, q = v => (show ? `${v}°` : '?');
      // Los cuatro ángulos: azul y su opuesto, el vecino y su opuesto.
      GEO.wedge(p, C, ox, oy, 46, 0, a, C.sky, `${a}°`);
      if (r.kind === 'comp') {
        p.stroke(C.mute); p.strokeWeight(2); p.drawingContext.setLineDash([5, 5]); p.line(ox, oy, ox, oy - R); p.drawingContext.setLineDash([]);
        if (a < 90) GEO.wedge(p, C, ox, oy, 62, a, 90, C.mint, q(90 - a), 78);
        p.noFill(); p.stroke(C.mute); p.strokeWeight(1.5); p.rect(ox, oy - 12, 12, 12);
      } else {
        GEO.wedge(p, C, ox, oy, 38, a, 180, C.coral, r.kind === 'opp' ? null : q(180 - a));
        GEO.wedge(p, C, ox, oy, 46, 180, 180 + a, C.sky, r.kind === 'opp' ? q(a) : null);
        GEO.wedge(p, C, ox, oy, 38, 180 + a, 360, C.coral, null);
      }
      GEO.line(p, ox, oy, R, 0, C.ink);
      GEO.line(p, ox, oy, R, a, G.locked ? (a === want(r) ? C.ok : C.bad) : C.ink);
      drawDot(p, C, ox, oy, 9, C.ink);
      const [kx, ky] = GEO.at(ox, oy, R, a); G.kx = kx; G.ky = ky;
      GEO.knob(p, C, kx, ky, C.sky);
    },
    press(G, x, y) { if (Math.hypot(x - G.ox, y - G.oy) < 24 || y < 96 || y > G.H - 26) return false; G.dragging = true; game.turn(G, x, y); return true; },
    drag(G, x, y) { if (!G.dragging) return false; game.turn(G, x, y); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.kx, y: G.ky }, to: (([x, y]) => ({ x, y }))(GEO.at(G.ox, G.oy, G.R, G.s.a > 90 ? 50 : 130)), text: 'Arrastra la punta para girar la recta', ty: G.H - 44 }),
    peek: G => ({ o: [G.ox, G.oy], R: G.R, want: want(G.r) }),
  });
  // El dedo fija la dirección de la recta (una recta no tiene «lado»: 200° es lo mismo que 20°).
  game.turn = (G, x, y) => { let a = GEO.snap(GEO.angOf(G.ox, G.oy, x, y) % 180, 5); a = Math.max(5, Math.min(175, a)); if (a !== G.s.a || !G.touched[G.cur]) { G.s.a = a; G.touch(); } };
  return Object.assign(game, { want });
})();
;
//#archivo js/games/apice-triangulo.js
// Mueve el vértice (Preuniversitario UdeA, pu-ge-1 y pu-ge-2; spec 2026-11-18-preuda-geometria): un triángulo con la
// base quieta y el vértice de arriba suelto. Al arrastrarlo cambian los tres ángulos, pero su suma no: siempre 180°.
//   mode 'falta': se piden el ángulo A y el de arriba, C. El de arriba muestra «?»: hay que deducir B = 180 − A − C.
//   mode 'tipo' : hay que dejar el triángulo del tipo pedido (isósceles, rectángulo, equilátero u obtusángulo) con el
//                 ángulo A dado; los lados iguales se marcan con rayitas y el ángulo recto con su cuadrito.
// Los ángulos de la base saltan de 5° en 5°.
// params = { rounds: [{ mode: 'falta', A, C } | { mode: 'tipo', tipo, A }] }   state = { rounds: [{ A, B }] }
GAMES['apice-triangulo'] = (() => {
  const C3 = s => 180 - s.A - s.B;
  const TIPO = {
    isosceles: s => s.A === s.B || s.A === C3(s) || s.B === C3(s),
    rectangulo: s => s.A === 90 || s.B === 90 || C3(s) === 90,
    equilatero: s => s.A === 60 && s.B === 60,
    obtusangulo: s => Math.max(s.A, s.B, C3(s)) > 90,
  };
  const NOMBRE = { isosceles: 'isósceles', rectangulo: 'rectángulo', equilatero: 'equilátero', obtusangulo: 'obtusángulo' };
  const okOf = (s, r) => (r.mode === 'falta' ? s.A === r.A && C3(s) === r.C : s.A === r.A && TIPO[r.tipo](s) && (!r.y || TIPO[r.y](s)));
  // Una respuesta que sirve (para la solución y las pruebas).
  function answer(r) {
    if (r.mode === 'falta') return { A: r.A, B: 180 - r.A - r.C };
    for (let B = 10; B <= 160 - r.A; B += 5) if (okOf({ A: r.A, B }, r)) return { A: r.A, B };
    return null;
  }
  const game = roundsGame({
    aspect: 1.28,
    init: () => ({ A: 50, B: 25 }),
    ok: okOf,
    solution: r => { const a = answer(r); return `${a.A}°, ${a.B}° y ${180 - a.A - a.B}°`; },
    prompt: r => (r.mode === 'falta' ? `Arma un triángulo con A = ${r.A}° y C = ${r.C}°` : `Arma un triángulo ${NOMBRE[r.tipo]}${r.y ? ` y ${NOMBRE[r.y]}` : ''} con A = ${r.A}°`),
    foot: (r, s) => (r.mode === 'falta' ? 'Los tres ángulos siempre suman 180°' : `${s.A}° + ${s.B}° + ${C3(s)}° = 180°`),
    layout(G) { G.ax = 36; G.bx = G.W - 36; G.by = G.H - 78; },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, ax, bx, by } = G, c = C3(s), base = bx - ax;
      // El vértice de arriba sale de los dos ángulos de la base.
      const ta = Math.tan(GEO.rad(s.A)), tb = Math.tan(GEO.rad(s.B));
      let x = s.A === 90 ? 0 : s.B === 90 ? base : base * tb / (ta + tb), h = s.A === 90 ? base * tb : x * ta;
      // Si el triángulo es muy alto, se dibuja a escala para que quepa.
      const k = Math.min(1, (by - 118) / h), sx = ax + (base * (1 - k)) / 2, A = [sx, by], B = [sx + base * k, by], V = [sx + x * k, by - h * k];
      G.A = A; G.B = B; G.V = V;
      const col = G.locked ? (okOf(s, r) ? C.ok : C.bad) : C.ink, c3 = p.color(C.sun); c3.setAlpha(40);
      p.fill(c3); p.stroke(col); p.strokeWeight(3); p.triangle(A[0], A[1], B[0], B[1], V[0], V[1]);
      const dirAV = GEO.angOf(A[0], A[1], V[0], V[1]), dirBV = GEO.angOf(B[0], B[1], V[0], V[1]), dirVA = (dirAV + 180) % 360, dirVB = (dirBV + 180) % 360;
      GEO.wedge(p, C, A[0], A[1], 26, 0, dirAV, C.sky, `${s.A}°`, 42);
      GEO.wedge(p, C, B[0], B[1], 26, dirBV, 180, C.coral, `${s.B}°`, 42);
      GEO.wedge(p, C, V[0], V[1], 22, dirVA, dirVB, C.mint, r.mode === 'falta' && !G.locked ? '?' : `${c}°`, 38);
      // El cuadrito del ángulo recto.
      p.noFill(); p.stroke(C.ink); p.strokeWeight(1.5);
      if (s.A === 90) p.rect(A[0], A[1] - 10, 10, 10); if (s.B === 90) p.rect(B[0] - 10, B[1] - 10, 10, 10);
      if (c === 90) { p.push(); p.translate(V[0], V[1]); p.rotate(-GEO.rad(dirVA)); p.rect(0, -10, 10, 10); p.pop(); }
      TK.label(p, C, 'A', A[0] - 12, A[1] + 14, C.mute, 13, 20); TK.label(p, C, 'B', B[0] + 12, B[1] + 14, C.mute, 13, 20); TK.label(p, C, 'C', V[0], V[1] - 26, C.mute, 13, 20);
      // Rayitas en los lados iguales (frente a ángulos iguales).
      const tick = (P, Q) => { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, d = GEO.angOf(P[0], P[1], Q[0], Q[1]) + 90, [a, b] = GEO.at(mx, my, 7, d), [e, f] = GEO.at(mx, my, 7, d + 180); p.stroke(C.ink); p.strokeWeight(2.5); p.line(a, b, e, f); };
      if (r.mode === 'tipo') { if (s.A === s.B) { tick(A, V); tick(B, V); } if (s.A === c) { tick(B, V); tick(A, B); } if (s.B === c) { tick(A, V); tick(A, B); } }
      GEO.knob(p, C, V[0], V[1], C.mint);
    },
    press(G, x, y) { if (y < 96 || y > G.by + 6) return false; G.dragging = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.dragging) return false; game.move(G, x, y); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.V[0], y: G.V[1] }, to: { x: G.W / 2 + (G.V[0] > G.W / 2 ? -50 : 50), y: Math.max(140, G.V[1] - 30) }, text: 'Arrastra el vértice de arriba', ty: G.H - 44 }),
    peek: G => ({ A: G.A, B: G.B, V: G.V }),
  });
  // El dedo fija los dos ángulos de la base (de 5° en 5°); el de arriba es lo que falta para 180°.
  game.move = (G, x, y) => {
    const a = GEO.angOf(G.ax, G.by, x, y), b = 180 - GEO.angOf(G.bx, G.by, x, y);
    let A = Math.max(10, Math.min(150, GEO.snap(a > 180 ? 10 : a, 5))), B = Math.max(10, Math.min(150, GEO.snap(b < 0 || b > 180 ? 10 : b, 5)));
    if (A + B > 170) B = 170 - A;
    if (A !== G.s.A || B !== G.s.B || !G.touched[G.cur]) { G.s.A = A; G.s.B = B; G.touch(); }
  };
  return Object.assign(game, { okOf, answer });
})();
;
//#archivo js/games/escalera-pared.js
// La escalera y la pared (Preuniversitario UdeA, pu-ge-2; spec 2026-11-18-preuda-geometria): una escalera de largo
// fijo apoyada en una pared. Se arrastra su pie por el piso: la punta sube o baja sola, porque el largo no cambia.
// Hay que dejar la punta justo en la ventana. La distancia del pie, la altura y el largo forman un triángulo
// rectángulo: d² + h² = L². El juego muestra d y h mientras se arrastra.
// params = { rounds: [{ L, h }] }   (h: altura de la ventana; d sale entero)   state = { rounds: [{ d }] }
GAMES['escalera-pared'] = (() => {
  const need = r => Math.sqrt(r.L * r.L - r.h * r.h);
  const game = roundsGame({
    aspect: 1.4,
    init: r => ({ d: 1 }),
    ok: (s, r) => s.d === need(r),
    solution: r => `pie a ${need(r)} m de la pared`,
    prompt: r => `La escalera mide ${r.L} m. Llévala hasta la ventana, a ${r.h} m`,
    foot: (r, s) => `pie² + altura² = ${s.d * s.d} + ${(r.L * r.L - s.d * s.d)} = ${r.L * r.L}`,
    layout(G) { G.wx = 44; G.fy = G.H - 70; },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, wx, fy } = G, u = G.u = Math.min((G.W - 80) / r.L, (fy - 124) / r.L), h = Math.sqrt(r.L * r.L - s.d * s.d), ok = !VELO.on && s.d === need(r);
      // Pared con marcas de metro, piso y ventana.
      p.stroke(C.ink); p.strokeWeight(4); p.line(wx, fy, wx, fy - r.L * u - 8); p.line(wx - 8, fy, G.W - 14, fy);
      p.strokeWeight(1.5); p.stroke(C.line); for (let i = 1; i <= r.L; i++) { p.line(wx - 5, fy - i * u, wx, fy - i * u); p.line(wx + i * u, fy, wx + i * u, fy + 5); }
      const wy = fy - r.h * u;
      p.noFill(); p.stroke(C.ok); p.strokeWeight(2.5); p.rect(wx - 22, wy - 12, 18, 24, 3); p.line(wx - 13, wy - 12, wx - 13, wy + 12);
      TK.label(p, C, `${r.h} m`, wx - 13, wy - 22, C.ok, 11, 40);
      // La escalera: dos largueros y peldaños.
      const fx = wx + s.d * u, ty = fy - h * u, col = G.locked ? (ok ? C.ok : C.bad) : ok ? C.ok : C.sun;
      p.stroke(col); p.strokeWeight(5); p.line(fx, fy, wx, ty);
      p.stroke(C.bg); p.strokeWeight(2); for (let i = 1; i < r.L; i++) { const k = i / r.L, x = fx + (wx - fx) * k, y = fy + (ty - fy) * k, a = Math.atan2(ty - fy, wx - fx) + Math.PI / 2; p.line(x - 3 * Math.cos(a), y - 3 * Math.sin(a), x + 3 * Math.cos(a), y + 3 * Math.sin(a)); }
      TK.label(p, C, `${r.L} m`, (fx + wx) / 2 + 18, (fy + ty) / 2 - 10, C.N, 13, 50);
      // Las dos medidas, en vivo.
      p.stroke(C.sky); p.strokeWeight(3); p.line(wx, fy + 14, fx, fy + 14);
      TK.label(p, C, `pie: ${s.d} m`, (wx + fx) / 2 + 10, fy + 30, C.sky, 13, 110);
      p.stroke(C.coral); p.strokeWeight(3); p.line(wx + 9, fy, wx + 9, ty);
      TK.label(p, C, `altura: ${Number.isInteger(h) ? h : h.toFixed(1)} m`, wx + 62, Math.min(fy - 16, Math.max(ty + 14, 132)), C.coral, 13, 110);
      G.fx = fx; GEO.knob(p, C, fx, fy, C.sky);
    },
    press(G, x, y) { if (Math.abs(y - G.fy) > 34) return false; G.dragging = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.dragging) return false; game.move(G, x); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.fx, y: G.fy }, to: { x: G.fx + 4 * G.u, y: G.fy }, text: 'Arrastra el pie de la escalera', ty: 106 }),
    peek: G => ({ wx: G.wx, fy: G.fy, u: G.u, need: need(G.r) }),
  });
  game.move = (G, x) => { const d = Math.max(0, Math.min(G.r.L, Math.round((x - G.wx) / G.u))); if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/toca-lados.js
// Toca los lados (Trigonometría, trig-1; con csc, sec y cot en trig-42c): el triángulo sale girado o volteado y hay que mirar desde θ.
// Se toca primero el lado de arriba de la fracción y luego el de abajo. item = { fn, t (0–7: volteos), len: [op, ady, hip] }
GAMES['toca-lados'] = (() => {
  const PAIR = { sen: [0, 2], cos: [1, 2], tan: [0, 1], csc: [2, 0], sec: [2, 1], cot: [1, 0] };
  return questGame({
    aspect: 1.3,
    init: () => ({ pick: [] }),
    ok: (s, it) => s.pick.join() === PAIR[it.fn].join(),
    answer: it => ({ pick: [...PAIR[it.fn]] }),
    solution: it => `$${TK.FN[it.fn]}\\theta = \\tfrac{${it.len[PAIR[it.fn][0]]}}{${it.len[PAIR[it.fn][1]]}}$`,
    prompt: it => `Arma $${TK.FN[it.fn]}\\theta$: toca el lado de arriba y luego el de abajo`,
    foot: () => 'Mira desde θ: el opuesto queda al frente; la hipotenusa, frente al ángulo recto',
    no: () => 'Esos dos lados forman otra razón',
    retry: G => { G.s.pick = []; },
    layout(G) {
      const it = G.item, t = it.t || 0, k = Math.max(0.4, Math.min(1, it.len[0] / it.len[1])), kx = Math.max(0.4, Math.min(1, it.len[1] / it.len[0]));
      const w = Math.min(G.W - 110, G.bottom - G.top - 96, 180), h = w, x0 = (G.W - w) / 2, y0 = G.top + 58;
      const P = ([u, v]) => { if (t & 4) [u, v] = [v, u]; if (t & 1) u = 1 - u; if (t & 2) v = 1 - v; return [x0 + u * w, y0 + v * h]; };
      const A = P([(1 - kx) / 2, 1]), B = P([(1 + kx) / 2, 1]), T = P([(1 + kx) / 2, 1 - k]);
      G.A = A; G.B = B; G.T = T; G.seg = [[B, T], [A, B], [A, T]]; G.cen = [(A[0] + B[0] + T[0]) / 3, (A[1] + B[1] + T[1]) / 3];
    },
    draw(G) {
      const { p, C, s, item: it, A, B, T, seg, cen } = G, col = i => (s.pick[0] === i ? C.sky : s.pick[1] === i ? C.coral : C.ink);
      const show = i => (s.pick[i] == null ? '\\square' : it.len[s.pick[i]]);
      TK.label(p, C, `$${TK.FN[it.fn]}\\theta = \\tfrac{${show(0)}}{${show(1)}}$`, G.W / 2, G.top + 26, G.solved ? C.ok : C.ink, 22, G.W - 40);
      p.noStroke(); p.fill(C.card); p.triangle(...A, ...B, ...T);
      seg.forEach(([a, b], i) => { p.stroke(col(i)); p.strokeWeight(s.pick.includes(i) ? 6 : 3); p.line(...a, ...b); });
      // Ángulo recto y θ.
      const u = (a, b, d) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) / n * d, a[1] + (b[1] - a[1]) / n * d]; };
      const q1 = u(B, A, 12), q2 = u(B, T, 12); p.noFill(); p.stroke(C.mute); p.strokeWeight(1.5); p.quad(...B, ...q1, q1[0] + q2[0] - B[0], q1[1] + q2[1] - B[1], ...q2);
      const th = u(A, cen, 30); drawDot(p, C, A[0], A[1], 9, C.N); TK.label(p, C, 'θ', th[0], th[1], C.N, 17, 30);
      seg.forEach(([a, b], i) => TK.sideLabel(p, C, it.len[i], a, b, cen, col(i)));
    },
    press(G, x, y) {
      const s = G.s, i = TK.hitSeg(G.seg, x, y);
      if (i < 0 || s.pick.includes(i)) return i >= 0;
      s.pick.push(i); G.api.sfx?.tap?.();
      if (s.pick.length === 2) G.submit();
      return true;
    },
    peek: G => ({ solve: PAIR[G.item.fn].filter(i => !G.s.pick.includes(i) || G.s.pick.length === 0).map(i => TK.mid(...G.seg[i])) }),
  });
})();
// Juego con `questGame` y las ayudas `TK` del kit (spec 2026-11-22-trigonometria-juegos).   params = { rounds: [{ title, items }], lives? }   state = { done: [n] }
;
//#archivo js/games/ari-kit.js
// Guías de los juegos de los mundos propios de Aritmética (spec 2026-12-01-aritmetica-mundos). Un juego nuevo llama
// ariGuia(nombre, armazón) con 'figura', 'rotula', 'tiros' o 'marca' (GUIDE_ARMAZON, js/guia.js). Suelto, el juego se
// carga antes que guia.js y la guía queda anotada en ARI_GUIAS; en la app publicada llega después y se pone de una vez.
const ARI_GUIAS = {};
const ariGuia = (nombre, armazon) => {
  if (typeof GUIDES !== 'undefined' && typeof GUIDE_ARMAZON !== 'undefined') GUIDES[nombre] = GUIDE_ARMAZON[armazon];
  else ARI_GUIAS[nombre] = armazon;
};
;
//#archivo js/games/ari-escena-conjuntos.js
// Aritmética · mundo «Conjuntos» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura, XG.rotula,
// XG.marca y XG.tiros. Valeria organiza su lonchera, la tienda del barrio, su equipo de fútbol y las encuestas del colegio.
// Ninguno dice el resultado mientras se responde; al comprobar, la escena muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const par = n => 2 * R(n / 2);
  const elip = (K, x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${K.n(rx)}" ry="${K.n(ry)}"/>`;
  const pill = (K, x, y, t, cls = 'fc') => { const w = Math.max(26, String(t).length * 7 + 12); return K.r(x - w / 2, y - 12, w, 24, cls, 12) + K.t(x, y + 4, t, 's'); };
  // Valeria: cabeza, cola de caballo, cuerpo y piernas.
  const vale = (K, x, y) => K.c(x + 8, y - 6, 5, 'fg') + K.c(x, y, 10, 'fc') + K.r(x - 11, y + 13, 22, 27, 'fa', 9) + K.l(x - 6, y + 40, x - 7, y + 54) + K.l(x + 6, y + 40, x + 7, y + 54);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Lugares que aceptan las fichas en cualquier orden (los elementos de un conjunto no tienen orden).
  const enSet = (q, p) => { const r = [...p.metas]; return q.map(l => { const k = r.indexOf(l[0]); if (k < 0) return false; r.splice(k, 1); return true; }); };
  const avisaSet = (q, p) => {
    const i = enSet(q, p).indexOf(false), f = q[i][0];
    if (p.metas.includes(f)) return `${f} ya está puesto: en un conjunto nada se repite. ${p.mira}`;
    return p.trampas?.[f] || p.mira;
  };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };

  // Fichas que se arrastran a cualquier sitio de la escena; cada una vale por la zona donde queda.
  // params { els: [{ t, z, por }], ok }.  d = { alto, zona(x, y, p) → zona (−1 = bandeja), sitios[zona], nz(p), fondo(K, p, f), lee, pie }
  const casa = (p, i, H) => { const n = p.els.length, g = Math.min(56, 280 / Math.max(1, n - 1)); return [par(170 + (i - (n - 1) / 2) * g), par(H - 22)]; };
  const arrastra = (nombre, d) => figura(nombre, {
    ini: p => Object.assign({}, ...p.els.map((_, i) => { const [x, y] = casa(p, i, d.alto); return { [`x${i}`]: x, [`y${i}`]: y }; })),
    manijas: p => p.els.map((e, i) => ({ k: [`x${i}`, `y${i}`], min: [20, 14], max: [320, d.alto - 14], paso: 2, rot: () => e.t, en: v => [v[`x${i}`], v[`y${i}`]], de: (x, y) => [x, y] })),
    ok: (v, p) => p.els.every((e, i) => d.zona(v[`x${i}`], v[`y${i}`], p) === e.z),
    sol: p => { const n = {}; return Object.assign({}, ...p.els.map((e, i) => { const k = n[e.z] || 0; n[e.z] = k + 1; const [x, y] = d.sitios[e.z][k]; return { [`x${i}`]: x, [`y${i}`]: y }; })); },
    texto: p => p.els.map(e => `${e.t}: ${d.nz(p)[e.z]}`).join('; '), alto: () => d.alto, ms: 1100, pie: d.pie,
    dib(v, K, p, f) {
      const fichas = f ? K.f(f, p.els.map((e, i) => { const x = v[`x${i}`], y = v[`y${i}`]; return K.c(x, y, 16, d.zona(x, y, p) === e.z ? 'fo' : 'ff') + K.t(x, y + 4, e.t, 's'); }).join('')) : '';
      return d.fondo(K, p, f) + fichas;
    },
    lee: (v, p) => (d.lee ? d.lee(p) : ''),
    aviso(v, p) {
      const z = i => d.zona(v[`x${i}`], v[`y${i}`], p), i = p.els.findIndex((e, k) => z(k) !== e.z), e = p.els[i];
      return z(i) < 0 ? `${e.t} sigue en la bandeja: todo tiene su lugar, también afuera.` : `${e.t} no va en «${d.nz(p)[z(i)]}»: ${e.por}`;
    },
    bien: (v, p) => p.ok,
  });
  const lista = (p, z) => p.els.filter(e => z.includes(e.z)).map(e => `\\text{${e.t}}`).join(', ');

  // ============================================================================== 1 · qué es un conjunto
  // Las frases que sí forman un conjunto.  params { casos: [{ t: [renglón, renglón], si, no }] }
  const sit2 = (n, y0, h = 50) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * 58, w: 158, h }));
  marca('cj-bien-definido', {
    sitios: p => sit2(p.casos.length, 62), alto: p => 40 + Math.ceil(p.casos.length / 2) * 58,
    fondo: (K, p) => K.r(4, 4, 332, 40 + Math.ceil(p.casos.length / 2) * 58 - 8, 'fc', 10) + vale(K, 26, 14) + K.t(52, 30, 'El tablero de Vale', 'ta', 'start'),
    cara: (K, p, i) => { const s = sit2(p.casos.length, 62)[i], [a, b] = p.casos[i].t; return b ? K.t(s.x, s.y - 3, a, 's') + K.t(s.x, s.y + 13, b, 's') : K.t(s.x, s.y + 5, a, 's'); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i].si),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : 'Falta alguna: busca las que cualquier persona decidiría igual.'; },
    bien: () => 'En esas, ante cualquier cosa se sabe sin discutir si entra o no.', texto: p => p.casos.filter(c => c.si).map(c => c.t.join(' ').trim()).join('; '), pie: 'Toca todas las que forman un conjunto.',
  });

  // La lonchera solo lleva lo que cumple la regla.  params { els, regla, nombre, ok }   zonas: 0 adentro, 1 en la mesa
  arrastra('cj-lonchera', {
    alto: 226, pie: 'Arrastra a la lonchera lo que cumple la regla.',
    zona: (x, y) => (x >= 92 && x <= 248 && y >= 40 && y <= 132 ? 0 : 1),
    sitios: [[[126, 74], [214, 74], [170, 104], [170, 64]], [[30, 204], [86, 204], [254, 204], [310, 204]]], nz: () => ['dentro de la lonchera', 'en la mesa'],
    fondo(K, p, f) {
      let h = K.l(8, 182, 332, 182, 'lm') + vale(K, 40, 70) + K.r(256, 52, 76, 26, 'fc', 10) + K.t(294, 70, p.nota, 's');
      h += K.arc(170, 40, 24, 0, 180, 'gr') + K.r(92, 40, 156, 92, 'fc', 16) + K.r(92, 40, 156, 18, 'fa', 9) + K.t(170, 54, `${p.nombre}: ${p.regla}`, 's');
      return h + K.f(f, K.t(170, 160, `${p.nombre} = {${p.els.filter(e => !e.z).map(e => e.t).join(', ')}}`, 'to'));
    },
    lee: p => `$${p.nombre} = \\{${lista(p, [0])}\\}$`,
  });

  // ∈ o ∉ en cada renglón; al comprobar, el conjunto muestra sus elementos.  params { nombre, rows, set, metas, fichas, mira, trampas, ok }
  rotula('cj-pertenece', {
    slots: p => p.rows.map((_, i) => ({ x: 148, y: 34 + i * 44, w: 40, h: 34 })), alto: p => 34 + p.rows.length * 44 + 2,
    fondo(K, p, f) {
      let h = p.rows.map((t, i) => K.t(120, 40 + i * 44, t, '', 'end') + K.t(184, 40 + i * 44, p.nombre, 'b')).join('');
      h += elip(K, 270, 104, 62, 80, 'fa') + K.t(270, 46, p.nombre, 'b ta');
      h += f ? K.f(f, p.set.map((t, i) => K.t(270, 116 + (i - (p.set.length - 1) / 2) * 22, t, 's')).join('')) : K.t(270, 120, '?', 'B tm');
      return h;
    },
  });

  // De la regla a la lista: los elementos entre llaves, en cualquier orden.  params { nombre, metas, fichas, mira, trampas, hi, paso, ok }
  rotula('cj-extension', {
    slots: p => p.metas.map((_, i) => ({ x: 170 + (i - (p.metas.length - 1) / 2) * 52, y: 44, w: 44, h: 38 })), alto: () => 158, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      const n = p.metas.length, x0 = 170 - (n - 1) / 2 * 52 - 30, x1 = 170 + (n - 1) / 2 * 52 + 30;
      let h = K.t(x0 - 34, 52, `${p.nombre} =`, 'b', 'end') + K.t(x0, 54, '{', 'B') + K.t(x1, 54, '}', 'B');
      for (let i = 1; i < n; i++) h += K.t(170 + (i - n / 2) * 52, 60, ',', 'b');
      const X = k => 26 + k * 288 / p.hi;
      let g = K.l(20, 118, 320, 118, 'gr');
      for (let k = 0; k <= p.hi; k++) g += K.l(X(k), k % p.paso ? 114 : 110, X(k), k % p.paso ? 122 : 126, k % p.paso ? 'lm' : '') + (k % p.paso ? '' : K.t(X(k), 144, k, 's'));
      for (let k = 0; k + p.paso <= p.hi; k += p.paso) g += K.arc(X(k + p.paso / 2), 112, X(p.paso / 2) - X(0), 0, 180, 'lg');
      return h + K.f(f, g + p.metas.map(m => K.c(X(+m), 118, 6, 'fG')).join(''));
    },
  });

  // Cada regla con su lista.  params { rows, metas, fichas, mira, trampas, ok }
  rotula('cj-traduce', {
    slots: p => p.rows.map((_, i) => ({ x: 268, y: 32 + i * 56, w: 104, h: 38 })), alto: p => 32 + p.rows.length * 56 - 6,
    fondo: (K, p, f) => p.rows.map((t, i) => K.r(6, 14 + i * 56, 196, 36, 'fc', 10) + K.t(104, 37 + i * 56, `{x : ${t}}`, 's') + K.f(f, K.t(209, 38 + i * 56, '=', 'b to'))).join(''),
  });

  // Por comprensión: armar la regla que da exactamente el conjunto.  params { meta: [..], N, maxK }   v { k, t }
  const regla = (v, p) => rango(p.N).map(i => i + 1).filter(x => x % v.k === 0 && x <= v.t);
  const mismo = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  figura('cj-regla', {
    ini: () => ({ k: 1, t: 1 }), alto: () => 220, ms: 1500, pie: 'Mueve las dos perillas.',
    manijas: p => [{ k: 'k', min: 1, max: p.maxK, paso: 1, et: 'múltiplos de' }, { k: 't', min: 1, max: p.N, paso: 1, et: 'sin pasar de' }],
    ok: (v, p) => mismo(regla(v, p), p.meta), sol: p => ({ k: p.meta[0], t: p.meta.at(-1) }),
    texto: p => `múltiplos de ${p.meta[0]} que no pasan de ${p.meta.at(-1)} (sirve cualquier tope menor que ${p.meta.at(-1) + p.meta[0]})`,
    dib(v, K, p, f) {
      const k = R(v.k), t = R(v.t), mio = regla({ k, t }, p), col = 20, w = 300 / col;
      let h = '';
      for (const i of rango(p.N)) {
        const x = 20 + (i % col) * w, y = 18 + Math.floor(i / col) * 28, n = i + 1, en = mio.includes(n), meta = p.meta.includes(n);
        h += K.r(x + 1, y, w - 2, 24, en ? 'fa' : 'fc', 4) + K.t(x + w / 2, y + 16, n, 's');
        if (f && meta) h += K.f(f, K.r(x - 1, y - 2, w + 2, 28, 'fn lo gr', 5));
      }
      h += K.t(170, 92, `{x : x es múltiplo de ${k}, x ≤ ${t}}`, 's tm');
      return h + K.f(f, K.t(170, 114, mismo(mio, p.meta) ? `da justo {${p.meta.join(', ')}}` : `da {${mio.slice(0, 8).join(', ')}${mio.length > 8 ? ', …' : ''}}`, mismo(mio, p.meta) ? 'to' : 'tf'));
    },
    lee: v => `$\\{x : x \\text{ es múltiplo de } ${R(v.k)},\\ x \\le ${R(v.t)}\\}$`,
    aviso(v, p) {
      const s = regla(v, p), extra = s.find(x => !p.meta.includes(x)), falta = p.meta.find(x => !s.includes(x));
      if (!s.length) return 'Con ese tope no entra ningún número: súbelo.';
      if (v.k !== p.meta[0]) return extra != null ? `Con múltiplos de ${v.k} entra el ${extra}, que no está en el conjunto.` : `Con múltiplos de ${v.k} falta el ${falta}: el salto es más corto.`;
      return falta != null ? `El tope deja afuera al ${falta}.` : `El tope deja entrar al ${extra}, que no está en el conjunto.`;
    },
    bien: (v, p) => `Múltiplos de ${p.meta[0]} sin pasar de ${R(v.t)}: justo los ${p.meta.length} del conjunto.`,
  });

  // Letras de un letrero: el cardinal no cuenta las repetidas.  params { w, nombre, max }   v { n }
  const distintas = w => [...new Set(w.split(''))];
  figura('cj-sin-repetir', {
    ini: () => ({ n: 0 }), alto: () => 212, ms: 1800, pie: 'Mueve la perilla hasta el cardinal.',
    manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'elementos distintos' }],
    ok: (v, p) => v.n === distintas(p.w).length, sol: p => ({ n: distintas(p.w).length }),
    texto: p => `$${p.nombre} = \\{${distintas(p.w).map(c => c.toLowerCase()).join(', ')}\\}$, $n(${p.nombre}) = ${distintas(p.w).length}$`,
    dib(v, K, p, f) {
      const L = p.w.split(''), d = distintas(p.w), n = R(v.n), tw = Math.min(30, 300 / L.length), D = c => 170 + (d.indexOf(c) - (d.length - 1) / 2) * 34;
      let h = K.r(170 - L.length * tw / 2 - 8, 8, L.length * tw + 16, 42, 'fg', 8);
      h += elip(K, 170, 106, 140, 34, 'fa') + K.t(24, 84, p.nombre, 'b ta', 'start');
      if (!f) h += rango(n).map(i => K.r(170 + (i - (n - 1) / 2) * 30 - 11, 95, 22, 22, 'fn d', 6)).join('');
      L.forEach((c, j) => {
        const x0 = 170 + (j - (L.length - 1) / 2) * tw, y0 = 34, x1 = D(c), y1 = 111, rep = L.indexOf(c) !== j;
        const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f;
        h += K.t(x0, y0, c, 'b');
        if (f) h += K.f(rep ? 1 - f : 1, pill(K, x, y - 4, c.toLowerCase(), rep ? 'ff' : 'fc'));
      });
      return h + K.f(f, K.t(170, 160, `${L.length} letras, ${d.length} distintas`, n === d.length ? 'to' : 'tf'));
    },
    lee: (v, p) => `$n(${p.nombre}) = ${R(v.n)}$`,
    aviso(v, p) { const d = distintas(p.w).length; return v.n === p.w.length ? `Contaste las ${p.w.length} letras: las repetidas son un solo elemento.` : v.n > d ? 'Hay menos letras distintas: busca las que se repiten.' : 'Te faltó alguna letra distinta: recorre el letrero de una en una.'; },
    bien: (v, p) => `${p.w.length} letras en el letrero, pero solo ${v.n} distintas.`,
  });

  // En movimiento: cuántos elementos tiene.  params { tiros: [{ q, ver, nombre, els, tot }] }
  tiros('cj-tiro-cardinal', {
    perilla: () => ({ et: 'Elementos', min: 0, max: 10, lee: v => `${v} ${v === 1 ? 'elemento' : 'elementos'}` }), meta: t => t.els.length, alto: 176, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, m = t.els.length;
      let h = K.t(170, 24, t.ver, 'b ta') + elip(K, 170, 88, 140, 36, 'fa') + K.t(22, 64, t.nombre, 'b', 'start');
      for (const i of rango(Math.ceil(k))) { const q = Math.min(1, k - i), x = 170 + (i - ((v || 0) - 1) / 2) * 26; h += K.c(x, 40 + 48 * q, 9, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fG'); }
      return h + K.f(f >= 1 ? 1 : 0, t.els.map((e, i) => pill(K, 170 + (i - (m - 1) / 2) * 46, 150, e)).join(''));
    },
    falla: (t, v) => (v === t.tot ? 'Contaste todo, también lo repetido: cada elemento va una sola vez.' : v > t.els.length ? 'Te pasaste: algo se repite o no cumple la regla.' : 'Te quedaste corto: falta algún elemento distinto.'),
    cuenta: t => `$n(${t.nombre}) = ${t.els.length}$`, pie: 'Estira hasta el cardinal y suelta.',
  });

  // ============================================================================== 2 · tipos de conjuntos y relaciones
  // Cuántos elementos tiene cada conjunto.  params { cards, metas, fichas, mira, trampas, ok }
  rotula('cj-cuantos', {
    slots: p => p.cards.map((_, i) => ({ x: 284, y: 28 + i * 46, w: 92, h: 36 })), alto: p => 28 + p.cards.length * 46 - 6,
    fondo(K, p, f) {
      return p.cards.map((t, i) => {
        const y = 28 + i * 46, m = p.metas[i];
        let h = K.t(8, y + 5, t, 's', 'start') + elip(K, 206, y, 26, 17, 'fc');
        const n = m === 'infinitos' ? 5 : +m;
        const dentro = m === '0' ? K.t(206, y + 6, '∅', 'b') : rango(Math.min(n, 5)).map(j => K.c(206 + (j - (Math.min(n, 5) - 1) / 2) * 9, y, 3, 'fG')).join('') + (m === 'infinitos' ? K.t(234, y + 4, '…', 's') : '');
        return h + K.f(f, dentro);
      }).join('');
    },
  });

  // Camisetas en la cancha: el conjunto de los que hicieron gol está dentro del equipo.  params { els, ok }   zonas 0 A, 1 B sin A, 2 afuera
  const inA2 = (x, y) => Math.hypot(x - 130, y - 98) <= 44, inB2 = (x, y) => ((x - 180) / 132) ** 2 + ((y - 98) / 80) ** 2 <= 1;
  arrastra('cj-camisetas', {
    alto: 248, pie: 'Arrastra cada camiseta a su zona.',
    zona: (x, y) => (inA2(x, y) ? 0 : inB2(x, y) ? 1 : 2),
    sitios: [[[118, 86], [142, 112]], [[230, 70], [256, 110], [220, 138]], [[36, 160], [300, 168]]], nz: p => [`A: ${p.na}`, `B sin A`, 'fuera del equipo'],
    fondo(K, p, f) {
      let h = K.r(14, 10, 312, 176, 'fc', 8) + K.l(170, 10, 170, 186, 'ls') + K.c(170, 98, 26, 'fn ls');
      h += elip(K, 180, 98, 132, 80, 'fg') + K.c(130, 98, 44, 'fa') + K.t(230, 40, `B: ${p.nb}`, 's tg') + K.t(130, 156, `A: ${p.na}`, 's ta');
      return h + K.f(f, K.t(54, 34, 'A ⊆ B', 'b to'));
    },
  });

  // Cuáles caben en B.  params { B: 'texto', casos: [{ t, si, no }], falta }
  marca('cj-cabe-en', {
    sitios: p => sit2(p.casos.length, 96, 48), alto: p => 70 + Math.ceil(p.casos.length / 2) * 58,
    fondo: (K, p) => elip(K, 170, 38, 130, 26, 'fa') + K.t(170, 45, p.B, 'b'),
    cara: (K, p, i) => { const s = sit2(p.casos.length, 96, 48)[i]; return K.t(s.x, s.y + 6, p.casos[i].t, 'b'); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i].si),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); if (i >= 0) return p.casos[i].no; const j = p.casos.findIndex((c, k) => c.si && !on[k]); return p.casos[j].falta || 'Falta otro: revisa cada elemento contra B.'; },
    bien: () => 'Todos sus elementos están en B: el vacío y B mismo también cuentan.', texto: p => p.casos.filter(c => c.si).map(c => c.t).join('; '), pie: 'Toca todos los que son subconjuntos.',
  });

  // ∈, ⊆ o ⊄ entre cada pareja.  params { B, rows, metas, fichas, mira, trampas, ok }
  rotula('cj-simbolos', {
    slots: p => p.rows.map((_, i) => ({ x: 150, y: 30 + i * 44, w: 40, h: 34 })), alto: p => 30 + p.rows.length * 44 - 4,
    fondo(K, p, f) {
      let h = p.rows.map((t, i) => K.t(122, 37 + i * 44, t, 'b', 'end') + K.t(184, 37 + i * 44, 'B', 'b') + K.f(f, K.t(14, 37 + i * 44, t.startsWith('{') || t === '∅' ? 'conjunto' : 'elemento', 's tm', 'start'))).join('');
      return h + elip(K, 270, 30 + (p.rows.length - 1) * 22, 56, 62, 'fa') + K.t(270, 36 + (p.rows.length - 1) * 22, p.B, 'b') + K.t(270, 12 + 6, 'B', 's ta');
    },
  });

  // Completar B para que sea igual a A.  params { A: [..], fijas: [..], palabra, metas, fichas, mira, trampas, ok }
  rotula('cj-gemelo', {
    slots: () => [{ x: 232, y: 104, w: 40, h: 36 }, { x: 278, y: 104, w: 40, h: 36 }], alto: () => 172, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      const PA = p.A.map((_, i) => [90 + (i % 2 ? 22 : -22), 62 + Math.floor(i / 2) * 42]);
      let h = elip(K, 90, 84, 72, 58, 'fa') + elip(K, 255, 84, 72, 58, 'fg') + K.t(24, 22, 'A', 'b ta') + K.t(322, 22, 'B', 'b tg', 'end');
      h += p.A.map((c, i) => K.t(PA[i][0], PA[i][1] + 6, c, 'b')).join('') + p.fijas.map((c, i) => K.t(232 + i * 46, 66, c, 'b')).join('');
      h += K.t(90, 162, `A: letras de ${p.palabra}`, 's tm');
      const B = [...p.fijas, ...p.metas], PB = B.map((_, i) => [232 + (i % 2) * 46, 60 + Math.floor(i / 2) * 44]);
      return h + K.f(f, p.A.map((c, i) => { const j = B.indexOf(c); return j < 0 ? '' : K.l(PA[i][0] + 8, PA[i][1], PB[j][0] - 12, PB[j][1], 'lo d'); }).join('') + K.t(255, 162, 'A = B', 's to'));
    },
  });

  // Todos los subconjuntos: un plato por cada uno, en cualquier orden.  params { a, b, na, nb, metas, fichas, mira, trampas, ok }
  rotula('cj-arma-partes', {
    slots: p => p.metas.map((_, i) => ({ x: 50 + i * 80, y: 62, w: 72, h: 36 })), alto: () => 150, juzga: enSet, aviso: avisaSet,
    fondo(K, p, f) {
      let h = p.metas.map((_, i) => elip(K, 50 + i * 80, 70, 38, 22, 'fc')).join('') + K.t(170, 22, `${p.a} = ${p.na}   ·   ${p.b} = ${p.nb}`, 's tm');
      return h + K.f(f, K.t(170, 118, `${p.na}: sí o no · ${p.nb}: sí o no`, 's') + K.t(170, 140, '2 · 2 = 4 subconjuntos', 'to'));
    },
  });

  // Cuántos elementos comparten: los círculos se acercan.  params { A, B, na, nb, k0, por }   v { k }
  const comunes = p => p.A.filter(x => p.B.includes(x));
  figura('cj-traslapa', {
    ini: p => ({ k: p.k0 }), alto: () => 230, ms: 1500, pie: 'Mueve la perilla: los círculos se acercan.',
    manijas: p => [{ k: 'k', min: 0, max: Math.min(p.A.length, p.B.length), paso: 1, et: 'elementos en común' }],
    ok: (v, p) => v.k === comunes(p).length, sol: p => ({ k: comunes(p).length }),
    texto: p => (comunes(p).length ? `comparten ${comunes(p).join(', ')}` : '$A \\cap B = \\varnothing$: son disjuntos'),
    dib(v, K, p, f) {
      const k = v.k, m = Math.min(p.A.length, p.B.length), d = 56 - 44 * k / m;
      let h = K.t(12, 22, `A: ${p.A.join(', ')}`, 's ta', 'start') + K.t(328, 22, `B: ${p.B.join(', ')}`, 's tg', 'end');
      h += K.c(170 - d, 98, 50, 'fa') + K.c(170 + d, 98, 50, 'fg') + K.t(170 - d - 30, 60, p.na, 's ta') + K.t(170 + d + 30, 60, p.nb, 's tg');
      if (!f) h += rango(R(k)).map(i => K.r(159, 98 + (i - (R(k) - 1) / 2) * 20 - 8, 22, 16, 'fn d', 5)).join('');
      const c = comunes(p);
      return h + K.f(f, K.t(170, 172, c.length ? `en común: ${c.join(', ')}` : 'en común: ninguno', k === c.length ? 'to' : 'tf'));
    },
    lee: (v, p) => `$n(${'A \\cap B'}) = ${R(v.k)}$`,
    aviso: (v, p) => (comunes(p).length === 0 ? p.por : v.k > comunes(p).length ? 'Comparten menos: revisa cada uno de A en la lista de B.' : 'Comparten más: revisa cada uno de A en la lista de B.'),
    bien: p => 'Cuentas hechas sobre las listas, no sobre el dibujo.',
  });

  // En movimiento: cuántos subconjuntos.  params { tiros: [{ q, n, c }] }
  tiros('cj-tiro-partes', {
    perilla: () => ({ et: 'Subconjuntos', min: 0, max: 40, lee: v => `${v}` }), meta: t => 2 ** t.n, alto: 176, ms: 1700,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, m = 2 ** t.n;
      let h = K.t(170, 20, t.ver, 'b ta');
      for (const i of rango(Math.ceil(k))) { const q = Math.min(1, k - i), x = 26 + (i % 10) * 32, y = 46 + Math.floor(i / 10) * 30; h += K.f(q, K.r(x - 11, y - 11 + (1 - q) * -16, 22, 22, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg', 6)); }
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 170, `${t.n} elementos: 2 elevado a ${t.n} = ${m}`, v === m ? 's to' : 's tf'));
    },
    falla: (t, v) => (v === 2 * t.n ? 'Sumaste 2 por elemento: cada elemento nuevo duplica, se multiplica.' : v === 2 ** t.n - 1 ? 'Te faltó uno: el vacío también es subconjunto.' : v > 2 ** t.n ? 'Te pasaste: cada elemento solo da dos caminos, va o no va.' : 'Te quedaste corto: cada elemento duplica lo que había.'),
    cuenta: t => `$2^{${t.n}} = ${2 ** t.n}$`, pie: 'Estira hasta el número de subconjuntos y suelta.',
  });

  // ============================================================================== 3 · operaciones
  // Dos círculos dentro del universo: a = solo A, i = los dos, b = solo B, o = afuera.
  const zonaP = (k, x, y, r, d) => { const hh = Math.sqrt(r * r - d * d), u = y - hh, w = y + hh, A = `A${r} ${r} 0`; return k === 'a' ? `M${x} ${u} ${A} 1 0 ${x} ${w} ${A} 0 1 ${x} ${u} Z` : k === 'i' ? `M${x} ${u} ${A} 0 0 ${x} ${w} ${A} 0 0 ${x} ${u} Z` : `M${x} ${u} ${A} 1 1 ${x} ${w} ${A} 0 0 ${x} ${u} Z`; };
  const pz = (k, cls, ...g) => `<path class="xf ${cls}" d="${zonaP(k, ...g)}"/>`;
  const mini = (K, ks, x, y) => K.r(x - 30, y - 16, 60, 32, ks.includes('o') ? 'fa' : 'fc', 5) + ['a', 'i', 'b'].map(k => pz(k, ks.includes(k) ? 'fa' : 'fop', x, y, 13, 7)).join('') + K.c(x - 7, y, 13, 'fn') + K.c(x + 7, y, 13, 'fn');

  // Frutas de dos jugos en el diagrama.  params { els, na, nb, ok }   zonas 0 solo A, 1 los dos, 2 solo B, 3 afuera
  arrastra('cj-jugos', {
    alto: 228, pie: 'Arrastra cada fruta a su zona.',
    zona: (x, y) => { if (y > 176) return -1; const a = Math.hypot(x - 130, y - 90) <= 64, b = Math.hypot(x - 210, y - 90) <= 64; return a && b ? 1 : a ? 0 : b ? 2 : 3; },
    sitios: [[[88, 70], [88, 112]], [[170, 70], [170, 112]], [[252, 70], [252, 112]], [[296, 152], [44, 152]]], nz: p => [`solo ${p.na}`, 'en los dos', `solo ${p.nb}`, 'en la nevera, fuera de los dos'],
    fondo: (K, p, f) => K.r(14, 8, 312, 168, 'fc', 10) + K.c(130, 90, 64, 'fa') + K.c(210, 90, 64, 'fg') + K.t(20, 24, `A: ${p.na}`, 's ta', 'start') + K.t(170, 168, 'U: frutas de la nevera', 's tm') + K.t(320, 24, `B: ${p.nb}`, 's tg', 'end') +
      K.f(f, pz('i', 'fo sn', 170, 90, 64, 40) + K.t(170, 50, 'A ∩ B', 's to')),
    lee: p => `$A \\cap B = \\{${lista(p, [1])}\\}$`,
  });

  // Resultado de cada operación con las letras de dos palabras.  params { wa, wb, ops: [[rótulo, zonas]], metas, fichas, mira, trampas, ok }
  rotula('cj-opera', {
    slots: p => p.ops.map((_, i) => ({ x: 236, y: 50 + i * 44, w: 176, h: 36 })), alto: p => 50 + p.ops.length * 44 - 6,
    fondo: (K, p, f) => K.t(170, 18, `A: letras de ${p.wa}     B: letras de ${p.wb}`, 's ta') +
      p.ops.map(([t, ks], i) => K.t(14, 56 + i * 44, t, 'b', 'start') + K.f(f, mini(K, ks, 104, 50 + i * 44))).join(''),
  });

  // Elegir la operación de la frase; la escena pinta la que se elige.  params { els: [{ t, z }], op, na, nb, ok, mira }   v { o }
  const OPS = [['∪', ['a', 'i', 'b']], ['∩', ['i']], ['A−B', ['a']], ['B−A', ['b']], ['△', ['a', 'b']]];
  const SZ = { a: [[90, 70], [90, 110]], i: [[170, 90]], b: [[250, 70], [250, 110]], o: [[34, 156], [306, 156]] };
  figura('cj-elige-op', {
    ini: () => ({ o: 0 }), alto: () => 238, ms: 1400, pie: 'Arrastra la ficha a la operación.',
    manijas: () => [{ k: 'o', min: 0, max: 4, paso: 1, rot: v => OPS[R(v.o)][0], en: v => [50 + v.o * 60, 210], de: x => (x - 50) / 60 }],
    ok: (v, p) => v.o === p.op, sol: p => ({ o: p.op }), texto: p => `$${['A \\cup B', 'A \\cap B', 'A - B', 'B - A', 'A \\triangle B'][p.op]}$`,
    dib(v, K, p, f) {
      const o = R(v.o), zs = OPS[o][1], n = { a: 0, i: 0, b: 0, o: 0 };
      let h = K.r(14, 8, 312, 170, 'fc', 10) + ['a', 'i', 'b'].map(k => pz(k, zs.includes(k) ? 'fa sn' : 'fop', 170, 90, 60, 40)).join('') + K.c(130, 90, 60, 'fn') + K.c(210, 90, 60, 'fn');
      h += K.t(20, 24, `A: ${p.na}`, 's ta', 'start') + K.t(320, 24, `B: ${p.nb}`, 's tg', 'end') + K.l(50, 210, 290, 210, 'lm') + rango(5).map(i => K.c(50 + i * 60, 210, 3, 'fM')).join('');
      h += p.els.map(e => { const [x, y] = SZ[e.z][n[e.z]++]; const sale = zs.includes(e.z); return pill(K, x, y, e.t, f && sale ? (o === p.op ? 'fo' : 'ff') : 'fc'); }).join('');
      const toca = p.els.filter(e => zs.includes(e.z)).map(e => e.t);
      return h + K.f(f, K.t(170, 194, `reciben: ${toca.join(', ') || 'nadie'}`, o === p.op ? 's to' : 's tf'));
    },
    lee: v => `$${['A \\cup B', 'A \\cap B', 'A - B', 'B - A', 'A \\triangle B'][R(v.o)]}$`,
    aviso: (v, p) => p.mira[R(v.o)], bien: (v, p) => p.ok,
  });

  // El complemento: tocar los casilleros que no están en A.  params { n, A: [..], regla, falta1 }
  const loc = i => ({ x: 34 + (i % 6) * 54, y: 70 + Math.floor(i / 6) * 70, w: 46, h: 60 });
  marca('cj-casilleros', {
    sitios: p => rango(p.n).map(loc), alto: p => 44 + Math.ceil(p.n / 6) * 70,
    fondo: (K, p) => K.t(170, 20, `U: casilleros del 1 al ${p.n}   ·   A: ${p.regla}`, 's ta'),
    cara: (K, p, i) => { const s = loc(i); return K.r(s.x - 17, s.y - 24, 34, 48, 'fc', 4) + K.c(s.x + 11, s.y + 4, 2, 'fM') + K.l(s.x - 10, s.y - 16, s.x + 10, s.y - 16, 'lm') + K.t(s.x, s.y + 2, i + 1, 'b'); },
    sol: p => rango(p.n).filter(i => !p.A.includes(i + 1)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.A.includes(k + 1)); if (i >= 0) return `El ${i + 1} está en A, y A' son los que no están en A.`; const j = rango(p.n).find(k => !on[k] && !p.A.includes(k + 1)); return j + 1 === 1 && p.falta1 ? p.falta1 : `Falta el ${j + 1}: no está en A, así que va en A'.`; },
    bien: () => "A' reúne todo lo del universo que se quedó fuera de A.", texto: p => `$A' = \\{${rango(p.n).map(i => i + 1).filter(x => !p.A.includes(x)).join(', ')}\\}$`, pie: "Toca todos los casilleros de A'.",
  });

  // Tres conjuntos: cada número a su zona.  params { els: [{ t, z (bits A=1, B=2, C=4), por }], ea, eb, ec, ok }
  const C3 = [[138, 74], [202, 74], [170, 128]];
  const S3 = [[[40, 140]], [[104, 54]], [[236, 54]], [[170, 46]], [[170, 152]], [[134, 102]], [[206, 102]], [[170, 80]]];
  const NZ3 = p => ['ninguno de los tres', `solo ${p.ea}`, `solo ${p.eb}`, `${p.ea} y ${p.eb}, no ${p.ec}`, `solo ${p.ec}`, `${p.ea} y ${p.ec}, no ${p.eb}`, `${p.eb} y ${p.ec}, no ${p.ea}`, 'los tres'];
  arrastra('cj-tres-zonas', {
    alto: 252, pie: 'Arrastra cada número a su zona.',
    zona: (x, y) => (y > 200 ? -1 : C3.reduce((s, [a, b], k) => s + (Math.hypot(x - a, y - b) <= 54 ? 1 << k : 0), 0)),
    sitios: S3, nz: NZ3,
    fondo: (K, p, f) => K.r(10, 8, 320, 192, 'fc', 10) + K.c(...C3[0], 54, 'fa') + K.c(...C3[1], 54, 'fg') + K.c(...C3[2], 54, 'ff') +
      K.t(80, 30, `A: ${p.ea}`, 's ta', 'end') + K.t(262, 30, `B: ${p.eb}`, 's tg', 'start') + K.t(232, 180, `C: ${p.ec}`, 's tf', 'start') + K.t(16, 194, p.u, 's tm', 'start') +
      K.f(f, K.t(170, 85, '', 's')),
  });

  // Encuesta: cuántos hacen las dos cosas.  params { T, a, b, n, na, nb }   v { k }
  figura('cj-encuesta', {
    ini: () => ({ k: 0 }), alto: () => 232, ms: 1500, pie: 'Mueve la perilla: el cruce crece.',
    manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'hacen las dos cosas' }],
    ok: (v, p) => p.a + p.b - v.k + p.n === p.T, sol: p => ({ k: p.a + p.b + p.n - p.T }),
    texto: p => { const k = p.a + p.b + p.n - p.T; return `$${p.a} + ${p.b} - ${k} + ${p.n} = ${p.T}$: ${k} hacen las dos`; },
    dib(v, K, p, f) {
      const k = R(v.k), m = Math.min(p.a, p.b), d = 62 - 48 * k / m, tot = p.a + p.b - k + p.n;
      let h = K.r(14, 6, 312, 160, 'fc', 10) + K.c(170 - d, 94, 56, 'fa') + K.c(170 + d, 94, 56, 'fg');
      h += K.t(22, 24, `${p.na}: ${p.a}`, 's ta', 'start') + K.t(318, 24, `${p.nb}: ${p.b}`, 's tg', 'end') + K.t(318, 158, `ninguno: ${p.n}`, 's tm', 'end');
      h += K.t(170 - d - 28, 100, p.a - k, 'b') + K.t(170 + d + 28, 100, p.b - k, 'b') + (k ? K.t(170, 100, k, 'b ta') : '');
      return h + K.f(f, K.t(170, 186, `${p.a - k} + ${k} + ${p.b - k} + ${p.n} = ${tot}`, tot === p.T ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.a} + ${p.b} - ${R(v.k)} + ${p.n} = ${p.a + p.b - R(v.k) + p.n}$`,
    aviso(v, p) { const t = p.a + p.b - v.k + p.n; return t > p.T ? `Con ${v.k} en el cruce la suma da ${t}, más que ${p.T}: hay más gente en el medio.` : `Con ${v.k} en el cruce la suma da ${t}, menos que ${p.T}: hay menos gente en el medio.`; },
    bien: (v, p) => `${p.a - v.k} + ${v.k} + ${p.b - v.k} + ${p.n} = ${p.T}: cada persona contada una vez.`,
  });

  // La tienda: llenar las cuatro zonas desde el centro.  params { T, na, nb, a, b, metas: [solo A, los dos, solo B, ninguno], fichas, mira, trampas, ok }
  rotula('cj-zonas-tienda', {
    slots: () => [{ x: 96, y: 112, w: 46, h: 38 }, { x: 170, y: 112, w: 44, h: 38 }, { x: 244, y: 112, w: 46, h: 38 }, { x: 52, y: 172, w: 46, h: 30 }], alto: () => 192,
    aviso: (q, p) => { const i = [1, 0, 2, 3].find(k => q[k][0] !== p.metas[k]); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    fondo(K, p, f) {
      let h = rango(9).map(i => K.r(16 + i * 34.7, 4, 34.7, 16, i % 2 ? 'fc' : 'ff', 2)).join('');
      h += K.r(16, 24, 308, 164, 'fc', 8) + K.c(132, 112, 62, 'fa') + K.c(208, 112, 62, 'fg');
      h += K.t(64, 44, `${p.na}: ${p.a}`, 's ta') + K.t(276, 44, `${p.nb}: ${p.b}`, 's tg') + K.t(318, 182, `${p.T} clientes`, 's tm', 'end');
      return h + K.f(f, K.t(234, 166, `${p.metas.join(' + ')} = ${p.T}`, 's to'));
    },
  });

  // En movimiento: contar sin repetir.  params { tiros: [{ q, a, b, i, u?, pide: 'union' | 'cruce', c }] }
  const res = t => (t.pide === 'cruce' ? t.a + t.b - t.u : t.a + t.b - t.i);
  tiros('cj-tiro-union', {
    perilla: () => ({ et: 'Personas', min: 0, max: 40, lee: v => `${v}` }), meta: res, alto: 170, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, U = 7.2, i = t.pide === 'cruce' ? res(t) : t.i, ok = f >= 1 && v === res(t);
      let h = K.c(130, 52, 40, 'fa') + K.c(186, 52, 40, 'fg') + K.t(70, 24, `${t.na} ${t.a}`, 's ta', 'end') + K.t(246, 24, `${t.nb} ${t.b}`, 's tg', 'start');
      h += K.t(158, 58, t.pide === 'cruce' ? '?' : i, 'b') + K.t(318, 58, t.pide === 'cruce' ? `en total ${t.u}` : 'en total ?', 's tm', 'end');
      h += K.r(24, 112, k * U, 22, f >= 1 ? (ok ? 'fo' : 'ff') : 'fA', 4) + K.l(24, 106, 24, 140, '');
      return h + K.f(f >= 1 ? 1 : 0, K.t(24 + Math.max(k * U, 30), 160, `${v}`, 'b', 'end'));
    },
    falla: (t, v) => (t.pide === 'cruce' ? (v === t.a + t.b ? 'Esa es la suma de los dos grupos: al total le falta restarle los repetidos.' : 'Suma los dos grupos y mira cuánto se pasa del total: eso es el cruce.') : v === t.a + t.b ? 'Contaste dos veces a los que están en los dos.' : v === t.a + t.b - 2 * t.i ? 'Quitaste el cruce dos veces: se resta una sola vez.' : 'Suma los dos grupos y resta una vez los que están en los dos.'),
    cuenta: t => (t.pide === 'cruce' ? `$${t.a} + ${t.b} - ${t.u} = ${res(t)}$` : `$${t.a} + ${t.b} - ${t.i} = ${res(t)}$`), pie: 'Estira hasta tu número y suelta.',
  });
}
;
//#archivo js/explora-angulo.js
// Explora · escena «angulo» (spec 2026-11-23-explora-leccion-interactiva, lección trig-41a): una rueda donde el lado terminal
// se arrastra con el dedo. Se puede girar más de una vuelta y hacia atrás; una espiral muestra el giro (positivo, color del
// curso; negativo, naranja). En las explicaciones, cada momento puede mostrar el radio (`radio`), el arco sobre la
// circunferencia (`arco`), radios de un radián puestos uno tras otro (`radios`) o un rótulo propio (`etiqueta`).
// Va después de js/explora.js (usa XP, XPD, XS, xpSpring, xpTick, xpMenos, xpClamp).

const xpGcd = (a, b) => (b ? xpGcd(b, a % b) : a);
// Grados enteros → radianes con π (en TeX y en texto plano).
function xpRad(deg, tex = true) {
  if (!deg) return '0';
  const g = xpGcd(Math.abs(deg), 180), n = Math.abs(deg / g), d = 180 / g, sg = deg < 0 ? (tex ? '-' : '−') : '';
  const pi = tex ? '\\pi' : 'π', num = n === 1 ? pi : `${n}${pi}`;
  if (d === 1) return `${sg}${num}`;
  return tex ? `${sg}\\tfrac{${num}}{${d}}` : `${sg}${num}/${d}`;
}
const xpGiro = x => ((x % 360) + 540) % 360 - 180;   // diferencia de ángulos en [−180, 180)

// Ángulo: `meta` (grados) o, con `cot`, cualquier coterminal de `cot` distinto de él. `etq`: 'grados', 'rad' o 'ambos'.
XP.angulo = {
  ini: p => ({ deg: p.desde ?? 0 }),
  ok: (s, p) => (p.cot != null ? s.deg !== p.cot && ((s.deg - p.cot) % 360 + 360) % 360 === 0 : s.deg === p.meta),
  sol: p => ({ deg: p.cot != null ? p.cot + 360 : p.meta }),
  lee(s, p) {
    const g = `${s.deg}^\\circ`, r = xpRad(s.deg);
    return `$\\theta = ${p.etq === 'rad' ? r : p.etq === 'grados' ? g : `${g} = ${r}`}$`;
  },
  dice(s, p = {}) {
    const d = s.deg, a = Math.abs(d), v = Math.floor(a / 360), r = a % 360;
    if (!d) return p.pista || 'Arrastra el lado terminal para girar.';
    if (v) return `${v === 1 ? 'Una vuelta' : `${v} vueltas`}${r ? ` y ${r}° más` : v === 1 ? ' exacta' : ' exactas'}, ${d > 0 ? 'hacia adelante' : 'hacia atrás'}.`;
    return `Giraste ${a}° ${d > 0 ? 'contra las agujas del reloj: positivo' : 'como las agujas del reloj: negativo'}.`;
  },
};

XPD.angulo = (stage, p, s, api) => {
  const W = 340, H = 236, CX = 170, CY = 116, R = 82, lo = p.min ?? -720, hi = p.max ?? 720, paso = p.paso || 15;
  stage.innerHTML = `<svg class="xp-svg xa" viewBox="0 0 ${W} ${H}" role="slider" tabindex="0" aria-label="Ángulo: flechas para girar ${paso}°, Re Pág y Av Pág para un cuarto de vuelta" aria-valuemin="${lo}" aria-valuemax="${hi}">
    <line class="xa-ax" x1="${CX - R - 40}" y1="${CY}" x2="${CX + R + 40}" y2="${CY}"/>
    <line class="xa-ax" x1="${CX}" y1="${CY - R - 26}" x2="${CX}" y2="${CY + R + 26}"/>
    <circle class="xa-circ" cx="${CX}" cy="${CY}" r="${R}"/><g class="xp-dyn"></g></svg>`;
  const svg = stage.firstChild, dyn = svg.lastChild;
  let c = s.deg, touched = false, stop = null, lastD = s.deg, flags = {}, prev = 0;
  const P = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY - r * Math.sin(deg * Math.PI / 180)];
  const camino = (a, b, rf) => {
    const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)), pts = [];
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(P(t, rf(t)).map(v => v.toFixed(1)).join(' ')); }
    return 'M' + pts.join(' L');
  };
  function draw() {
    const d = Math.round(c), neg = c < 0, RAD = 180 / Math.PI;
    if (d !== lastD) {
      if (Math.round(d / paso) !== Math.round(lastD / paso)) XS.tick(d / 24);
      if (Math.trunc(d / 360) !== Math.trunc(lastD / 360)) XS.pop();   // una vuelta completa
      lastD = d;
    }
    let h = '';
    // Sobre la circunferencia: radios de un radián, uno tras otro, o el arco que recorre el ángulo.
    if (flags.radios && Math.abs(c) > 0.5) {
      const sg = Math.sign(c);
      for (let k = 0; k * RAD < Math.abs(c); k++) {
        h += `<path class="xa-rad${k % 2 ? ' b' : ''}" d="${camino(sg * k * RAD, sg * Math.min((k + 1) * RAD, Math.abs(c)), () => R)}"/>`;
        if ((k + 1) * RAD <= Math.abs(c)) { const m = P(sg * (k + 0.5) * RAD, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">${k + 1}</text>`; }
      }
    } else if (flags.arco && Math.abs(c) > 0.5) {
      h += `<path class="xa-rad" d="${camino(0, c, () => R)}"/>`;
      if (Math.abs(Math.abs(c) - RAD) < 1.5) { const m = P(c / 2, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">r</text>`; }
    }
    if (flags.radio) h += `<line class="xa-r" x1="${CX}" y1="${CY}" x2="${CX + R}" y2="${CY}"/><text class="xa-rl" x="${CX + R / 2}" y="${CY + 18}">r</text>`;
    // El giro: una espiral que se abre con cada vuelta, con su flecha.
    if (Math.abs(c) > 1) {
      const rf = t => 20 + 9 * Math.abs(t) / 360, e = P(c, rf(c)), e0 = P(c - Math.sign(c) * 8, rf(c - Math.sign(c) * 8));
      const ang = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
      h += `<path class="xa-spin${neg ? ' neg' : ''}" d="${camino(0, c, rf)}"/>`
        + `<path class="xa-spin${neg ? ' neg' : ''}" d="M${e[0] - 9 * Math.cos(ang - 0.5)} ${e[1] - 9 * Math.sin(ang - 0.5)} L${e[0]} ${e[1]} L${e[0] - 9 * Math.cos(ang + 0.5)} ${e[1] - 9 * Math.sin(ang + 0.5)}"/>`;
    }
    const t = P(c, R + 14), lb = P(c, R + 50);
    h += `<line class="xa-ini" x1="${CX}" y1="${CY}" x2="${CX + R + 14}" y2="${CY}"/>`
      + `<line class="xa-term${neg ? ' neg' : ''}" x1="${CX}" y1="${CY}" x2="${t[0]}" y2="${t[1]}"/>`
      + `<circle class="xa-o" cx="${CX}" cy="${CY}" r="3.5"/>`;
    if (!touched) h += `<circle class="xp-halo" cx="${t[0]}" cy="${t[1]}" r="12"/>`;
    h += `<g class="xp-tok${neg ? ' flip' : ''}"><circle cx="${t[0]}" cy="${t[1]}" r="11"/></g>`;
    const etq = p.etq || 'ambos';
    const calc = etq === 'rad' ? xpRad(d, false) : etq === 'grados' ? `${xpMenos(d)}°` : `${xpMenos(d)}° = ${xpRad(d, false)}`;
    const txt = flags.etiqueta != null ? (Math.abs(c - (flags.a ?? c)) < 0.5 ? flags.etiqueta : '') : calc;
    const w = txt.length * 8, sn = Math.sin(c * Math.PI / 180);
    if (Math.abs(sn) > 0.8) {   // arriba o abajo: al lado de la manija
      const der = t[0] + 20 + w <= W - 4;
      h += `<text class="xa-lab" text-anchor="${der ? 'start' : 'end'}" x="${der ? t[0] + 20 : t[0] - 20}" y="${t[1] + 5}">${txt}</text>`;
    } else h += `<text class="xa-lab" x="${xpClamp(lb[0], w / 2 + 4, W - w / 2 - 4)}" y="${xpClamp(lb[1] + 5, 16, H - 6)}">${txt}</text>`;
    dyn.innerHTML = h;
    svg.setAttribute('aria-valuenow', String(d));
    svg.setAttribute('aria-valuetext', `${d} grados`);
  }
  const raw = e => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - CX, y = (e.clientY - r.top) * H / r.height - CY;
    return Math.atan2(-y, x) * 180 / Math.PI;
  };
  const fija = () => { const d = xpClamp(Math.round(c / paso) * paso, lo, hi); if (d !== s.deg) { s = { deg: d }; xpTick(); api.set(s, true); } };
  let dedo = null;
  const lejos = e => { const r = svg.getBoundingClientRect(); return Math.hypot((e.clientX - r.left) * W / r.width - CX, (e.clientY - r.top) * H / r.height - CY) > 18; };
  svg.onpointerdown = e => {
    if (dedo != null || !lejos(e)) return;
    dedo = e.pointerId; touched = true; stop?.();
    try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
    svg.classList.add('drag');
    prev = raw(e); c = xpClamp(c + xpGiro(prev - c), lo, hi);   // el lado terminal salta al dedo por el camino más corto
    fija(); draw();
    svg.onpointermove = ev => {
      if (ev.pointerId !== dedo) return;
      const a = raw(ev);
      if (lejos(ev)) { c = xpClamp(c + xpGiro(a - prev), lo, hi); fija(); draw(); }
      prev = a;
    };
  };
  svg.onpointerup = svg.onpointercancel = e => {
    if (!svg.onpointermove || e.pointerId !== dedo) return;
    dedo = null; svg.onpointermove = null; svg.classList.remove('drag');
    api.set(s);   // la meta cuenta donde se suelta
    stop = xpSpring(c, s.deg, x => { c = x; draw(); });
  };
  svg.onkeydown = e => {
    const k = { ArrowRight: paso, ArrowUp: paso, ArrowLeft: -paso, ArrowDown: -paso, PageUp: 90, PageDown: -90 }[e.key];
    if (k == null && e.key !== 'Home') return;
    e.preventDefault(); touched = true; stop?.();
    c = e.key === 'Home' ? 0 : xpClamp(s.deg + k, lo, hi);
    s = { deg: Math.round(c) }; xpTick(); api.set(s); draw();
  };
  draw();
  return Object.assign(() => stop?.(), { mover(x, m) { touched = true; if (m) flags = m; c = x; s = { deg: Math.round(x) }; draw(); } });
};
;
//#archivo js/explora-numeros.js
// Explora · escenas de números (Preuniversitario, mundo 1 «Cálculo mental»; spec 2026-11-23-explora-leccion-interactiva):
//   barras    fracciones: una barra que se corta en partes iguales (regla de abajo) y se llena arrastrando; al cortar, lo
//             tomado conserva su tamaño (1/2 = 2/4 = 4/8 se ve). Con `total`, cada parte muestra cuánto vale.
//   cien      porcentajes: una cuadrícula de 100 que se pinta arrastrando; `quita` marca las casillas que se quitan.
//   potencia  potencias y raíces: factores en fichas y puntos que se multiplican al arrastrar el exponente; con modo 'lado',
//             un cuadrado que crece al arrastrar el lado.
// En las explicaciones (`muestra`) cada escena tiene `anima(m, done)` y `salta(momentos)`. Va después de js/explora.js.

const xpGcd2 = (a, b) => (b ? xpGcd2(b, a % b) : Math.abs(a));
const xpNum = x => String(Math.round(x * 1000) / 1000).replace('-', '−');                 // 0.8, 12, 2.5 (sin ceros de más)
const xpNumTex = x => String(Math.round(x * 1000) / 1000);
const xpFrac = (n, d) => (d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`);
// Miles con espacio (la app usa el punto como decimal): 100 000 en texto y 100\,000 en TeX.
const xpMiles = (v, tex) => String(v).replace(/\B(?=(\d{3})+$)/g, tex ? '\\,' : ' ');

// ---------------------------------------------------------------------------------------------------------------- barras
// Práctica: meta [n, d] (la fracción pedida), d inicial, cortar (se puede cambiar el número de partes), dpide (con cuántas
// partes debe quedar), total (cantidad).
XP.barras = {
  ini: p => ({ d: p.d ?? (p.meta ? p.meta[1] : 4), n: p.n ?? 0 }),
  ok: (s, p) => s.n > 0 && s.n * p.meta[1] === p.meta[0] * s.d && (!p.dpide || s.d === p.dpide),   // dpide: con ese número de partes
  sol: p => {
    const d = p.dpide ?? (p.cortar ? p.meta[1] : (p.d ?? p.meta[1]));
    return { d, n: p.meta[0] * d / p.meta[1] };
  },
  lee(s, p) {
    if (!s.n) return p.total ? `$\\text{cada parte} = ${xpNumTex(p.total / s.d)}$` : '';
    if (p.total) return `$${xpFrac(s.n, s.d)} \\text{ de } ${p.total} = ${xpNumTex(s.n * p.total / s.d)}$`;
    const g = xpGcd2(s.n, s.d);
    return `$${xpFrac(s.n, s.d)}${g > 1 ? ` = ${xpFrac(s.n / g, s.d / g)}` : ''}$`;
  },
  dice(s, p) {
    if (!s.n) return `Arrastra sobre la barra para tomar partes.${p.cortar ? ' Con la regla de abajo eliges en cuántas cortar.' : ''}`;
    if (s.d === 1) return `La barra está entera: ${s.n ? 'la tomaste toda' : 'córtala con la regla de abajo'}.`;
    return `Cortaste en ${s.d} partes iguales y tomaste ${s.n}.${p.total ? ` Cada parte vale ${xpNum(p.total / s.d)}.` : ''}`;
  },
};

XPD.barras = (stage, p, s, api) => {
  const W = 340, X0 = 20, BW = 300;
  let vis = p.meta ? [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }] : [];   // en una explicación, las barras las pone cada momento
  let stop = null, arr = null;
  stage.innerHTML = `<svg class="xp-svg xb" viewBox="0 0 ${W} 150" role="img" aria-label="Barras de fracciones"></svg>`;
  const svg = stage.firstChild;
  const maxB = Math.max(1, ...(p.momentos || []).map(m => (m.barras || []).length));
  const conTotal = p.total != null || (p.momentos || []).some(m => (m.barras || []).some(b => b.total != null));
  const alto = () => (p.meta ? (p.cortar ? 150 : 104) + (p.total != null && !p.cortar ? 16 : 0) : maxB * 62 + 12 + (conTotal ? 20 : 0));
  function draw() {
    const H = alto(); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const conEt = vis.some(b => b.label), x0 = conEt ? 64 : X0, bw = conEt ? 256 : BW, bh = maxB > 1 ? 30 : 44;
    let h = '';
    vis.forEach((b, i) => {
      const y = p.meta ? 18 : 16 + i * 62, pw = bw / b.d;
      if (b.label) h += `<text class="xb-lab" x="${x0 - 12}" y="${y + bh / 2 + 6}">${b.label}</text>`;
      h += `<rect class="xb-out" x="${x0}" y="${y}" width="${bw}" height="${bh}" rx="7"/>`;
      if (b.f > 0.001) h += `<rect class="xb-fill" x="${x0}" y="${y}" width="${bw * Math.min(1, b.f)}" height="${bh}" rx="7"/>`;
      for (let k = 1; k < b.d; k++) h += `<line class="xb-cut" x1="${x0 + k * pw}" y1="${y}" x2="${x0 + k * pw}" y2="${y + bh}"/>`;
      if (b.total != null && b.d <= 10 && Number.isInteger(b.total / b.d)) {
        for (let k = 0; k < b.d; k++) h += `<text class="xb-val${k < b.n ? ' on' : ''}" x="${x0 + (k + 0.5) * pw}" y="${y + bh + 16}">${xpNum(b.total / b.d)}</text>`;
      }
    });
    if (p.meta && p.cortar) {   // regla de cortes: de 1 a 12 partes
      const y = 118, X = k => X0 + (k - 1) / 11 * BW;
      h += `<line class="xb-rule" x1="${X0}" y1="${y}" x2="${X0 + BW}" y2="${y}"/>`;
      for (let k = 1; k <= 12; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${y - 4}" x2="${X(k)}" y2="${y + 4}"/>`;
      h += `<text class="xb-rl" x="${X0}" y="${y - 12}" text-anchor="start">partes</text>`
        + `<g class="xp-tok"><circle cx="${X(s.d)}" cy="${y}" r="13"/><text x="${X(s.d)}" y="${y + 5}">${s.d}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta) {
    const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * alto() / r.height]; };
    const mueve = e => {
      const [x, y] = at(e);
      if (arr === 'cortar') {
        const d = xpClamp(Math.round((x - X0) / BW * 11) + 1, 1, 12);
        if (d !== s.d) { s = { d, n: Math.round(f0 * d) }; XS.tick(d); xpTick(); api.set(s, true); }   // lo tomado conserva su tamaño
      } else {
        const n = x < X0 ? 0 : xpClamp(Math.ceil((x - X0) / BW * s.d), 0, s.d);   // la parte que toca el dedo
        if (n !== s.n) { s = { d: s.d, n }; XS.tick(n); xpTick(); api.set(s, true); }
      }
      vis = [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }]; draw();
    };
    let f0 = 0, dedo = null;
    svg.onpointerdown = e => {
      if (dedo != null) return;
      dedo = e.pointerId;
      const [, y] = at(e);
      arr = p.cortar && y > 96 ? 'cortar' : 'llenar'; f0 = s.n / s.d;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = null; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  const aplica = m => (m.barras || []).map((b, i) => ({ ...b, f0: vis[i]?.f ?? 0, f: b.n / b.d }));
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const nuevas = aplica(m);
      if (!nuevas.length) { const t = setTimeout(done, 300); return () => clearTimeout(t); }
      if (nuevas.length !== vis.length || nuevas.some((b, i) => b.d !== vis[i]?.d)) XS.pop();
      vis = nuevas.map(b => ({ ...b, f: b.f0 }));
      stop = xpTween(0, 1, m.ms || 1100, t => { vis = nuevas.map(b => ({ ...b, f: b.f0 + (b.f - b.f0) * t })); draw(); }, done);
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.barras); if (u) { vis = aplica(u); draw(); } },
  });
};

// ------------------------------------------------------------------------------------------------------------------ cien
XP.cien = {
  ini: p => ({ k: p.k ?? 0 }),
  ok: (s, p) => s.k === p.meta,
  sol: p => ({ k: p.meta }),
  lee(s, p) {
    const k = s.k;
    let t = `${k}\\,\\% = \\tfrac{${k}}{100} = ${xpNumTex(k / 100)}`;
    if (p.total) t += ` \\quad ${k}\\,\\% \\text{ de } ${p.total} = ${xpNumTex(k * p.total / 100)}`;
    return `$${t}$`;
  },
  dice(s, p) {
    if (!s.k) return 'Arrastra sobre la cuadrícula para pintar casillas.';
    return `${s.k} de cada 100 casillas.${p.total ? ` Cada casilla vale ${xpNum(p.total / 100)}.` : ''}`;
  },
};

XPD.cien = (stage, p, s, api) => {
  const C = 19, G = 3, S = 10 * C + 9 * G, W = 340, X0 = (W - S) / 2, Y0 = 6;
  let vis = { k: s.k, quita: 0 }, stop = null, arr = false, lastK = s.k;
  stage.innerHTML = `<svg class="xp-svg xc100" viewBox="0 0 ${W} ${S + 12}" role="img" aria-label="Cuadrícula de 100 casillas"></svg>`;
  const svg = stage.firstChild;
  function draw() {
    const k = Math.round(vis.k), q = vis.quita || 0;
    if (k !== lastK) { if (Math.abs(k - lastK) <= 3 || k % 5 === 0) XS.tick(k / 6); lastK = k; }
    let h = '';
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const cls = i < k - q ? 'on' : i < k ? 'quita' : '';
      h += `<rect class="xc-cell ${cls}" x="${X0 + c * (C + G)}" y="${Y0 + r * (C + G)}" width="${C}" height="${C}" rx="4"/>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    const celda = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - X0, y = (e.clientY - r.top) * (S + 12) / r.height - Y0;
      const c = xpClamp(Math.floor(x / (C + G)), 0, 9), f = xpClamp(Math.floor(y / (C + G)), 0, 9);
      return y < -6 ? 0 : f * 10 + c + 1;
    };
    const mueve = e => { const k = celda(e); if (k !== s.k) { s = { k }; xpTick(); api.set(s, true); } vis = { k: s.k, quita: 0 }; draw(); };
    svg.onpointerdown = e => { if (arr) return; arr = e.pointerId; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } mueve(e); svg.onpointermove = ev => { if (ev.pointerId === arr) mueve(ev); }; };
    svg.onpointerup = svg.onpointercancel = e => { if (arr === false || e.pointerId !== arr) return; arr = false; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const k0 = Math.round(vis.k) - (vis.quita || 0), k1 = m.k ?? vis.k, q = m.quita || 0;
      vis = { k: k0, quita: 0 };
      stop = xpTween(k0, k1, m.ms || Math.min(1800, 300 + Math.abs(k1 - k0) * 22), x => { vis = { k: x, quita: 0 }; draw(); }, () => {
        if (!q) return done();
        XS.nope(); vis = { k: k1, quita: q }; draw(); const t = setTimeout(done, 500); stop = () => clearTimeout(t);
      });
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.k != null); if (u) { vis = { k: u.k, quita: u.quita || 0 }; draw(); } },
  });
};

// -------------------------------------------------------------------------------------------------------------- potencia
// modo 'exp' (por defecto): base b, se arrastra el exponente e (0..max), meta = e pedido.
// modo 'lado': se arrastra el lado s de un cuadrado (1..max), meta = lado pedido.
XP.potencia = {
  ini: p => (p.modo === 'lado' ? { s: p.desde ?? 1 } : { e: p.desde ?? 1 }),
  ok: (s, p) => (p.modo === 'lado' ? s.s === p.meta : s.e === p.meta),
  sol: p => (p.modo === 'lado' ? { s: p.meta } : { e: p.meta }),
  lee(s, p) {
    if (p.modo === 'lado') return `$${s.s}^2 = ${s.s * s.s} \\quad\\Rightarrow\\quad \\sqrt{${s.s * s.s}} = ${s.s}$`;
    const b = p.base, e = s.e;
    if (e === 0) return `$${b}^0 = 1$`;
    if (e === 1) return `$${b}^1 = ${b}$`;
    return e > 5 && b >= 10 ? `$${b}^{${e}} = ${xpMiles(b ** e, true)}$` : `$${b}^{${e}} = ${Array(e).fill(b).join(' \\cdot ')} = ${xpMiles(b ** e, true)}$`;
  },
  dice(s, p) {
    if (p.modo === 'lado') return s.s === 1 ? 'Un cuadrado de lado 1 tiene una sola casilla.' : `Un cuadrado de lado ${s.s} tiene ${s.s * s.s} casillas.`;
    const e = s.e;
    return e === 0 ? 'Ningún factor: la potencia vale 1.' : `${e} ${e === 1 ? 'factor' : 'factores'} de ${p.base}: ${xpMiles(p.base ** e)}.`;
  },
};

XPD.potencia = (stage, p, s, api) => {
  const W = 340, H = 214, TY = 196, X0 = 30, TW = 280, max = p.max ?? (p.modo === 'lado' ? 10 : 6), min = p.modo === 'lado' ? 1 : 0;
  let vis = p.modo === 'lado' ? { s: s.s ?? 1 } : { e: s.e ?? 1, base: p.base }, arr = false, stop = null;
  stage.innerHTML = `<svg class="xp-svg xpw" viewBox="0 0 ${W} ${H}" role="img" aria-label="Potencias"></svg>`;
  const svg = stage.firstChild;
  // Puntos: b^e en un rectángulo de b^⌈e/2⌉ × b^⌊e/2⌋, agrupados de b en b; o el cuadrado de lado s.
  function puntos(cols, rows, grp, y0, y1) {
    if (cols * rows > 400) return '';
    const gw = Math.max(0, Math.ceil(cols / grp) - 1), gh = Math.max(0, Math.ceil(rows / grp) - 1);
    const st = Math.min((TW - gw * 6) / cols, (y1 - y0 - gh * 6) / rows, 22), r = Math.max(1.6, st * 0.36);
    const w = cols * st + gw * 6, hh = rows * st + gh * 6, x0 = (W - w) / 2, yy = y0 + (y1 - y0 - hh) / 2;
    let h = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      h += `<circle class="xpw-dot" cx="${x0 + i * st + Math.floor(i / grp) * 6 + st / 2}" cy="${yy + j * st + Math.floor(j / grp) * 6 + st / 2}" r="${r}"/>`;
    }
    return h;
  }
  function draw() {
    let h = '';
    if (p.modo === 'lado' || vis.s != null) {
      const n = Math.round(vis.s ?? 1);
      h += puntos(n, n, 100, 8, 160) + `<text class="xpw-big" x="${W / 2}" y="${p.meta != null ? 182 : 196}">lado ${n} · ${n * n} ${n === 1 ? 'casilla' : 'casillas'}</text>`;
    } else if (vis.grupos) {   // las leyes: grupos de factores que se cuentan
      const b = vis.base; let x = 0;
      const fichas = vis.grupos.map((g, gi) => Array(g).fill(0).map((_, k) => ({ gi, k })));
      const todas = fichas.flat(), cw = Math.min(34, (TW - (vis.grupos.length - 1) * 14) / todas.length);
      const tw = todas.length * cw + (vis.junta ? 0 : (vis.grupos.length - 1) * 14), x0 = (W - tw) / 2;
      fichas.forEach((g, gi) => {
        g.forEach(() => { h += `<g class="xpw-chip g${gi % 3}"><rect x="${x0 + x}" y="60" width="${cw - 4}" height="34" rx="7"/><text x="${x0 + x + (cw - 4) / 2}" y="83">${b}</text></g>`; x += cw; });
        if (!vis.junta) { h += `<text class="xpw-sub" x="${x0 + x - g.length * cw / 2 - 2}" y="120">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[g.length] || ''}</text>`; x += 14; }
      });
      if (vis.junta) h += `<text class="xpw-big" x="${W / 2}" y="130">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[todas.length] || ''} · ${todas.length} factores</text>`;
    } else {
      const b = vis.base, e = Math.round(vis.e);
      const n = Math.min(e, 8), cw = Math.min(36, TW / Math.max(1, n));
      for (let k = 0; k < n; k++) h += `<g class="xpw-chip g0"><rect x="${(W - n * cw) / 2 + k * cw}" y="8" width="${cw - 4}" height="30" rx="7"/><text x="${(W - n * cw) / 2 + k * cw + (cw - 4) / 2}" y="29">${b}</text></g>`;
      const v = b ** e, c = b ** Math.ceil(e / 2), r = b ** Math.floor(e / 2);
      h += v <= 400 ? puntos(c, r, b, 46, p.meta != null ? 170 : 186) : `<text class="xpw-big" x="${W / 2}" y="112">${xpMiles(v)}</text>`;
    }
    if (p.meta != null) {   // control: el exponente (o el lado) se arrastra
      const X = k => X0 + (k - min) / (max - min) * TW, cur = p.modo === 'lado' ? s.s : s.e;
      h += `<line class="xb-rule" x1="${X0}" y1="${TY}" x2="${X0 + TW}" y2="${TY}"/>`;
      for (let k = min; k <= max; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${TY - 4}" x2="${X(k)}" y2="${TY + 4}"/>`;
      h += `<g class="xp-tok"><circle cx="${X(cur)}" cy="${TY}" r="12"/><text x="${X(cur)}" y="${TY + 5}">${cur}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    let dedo = null;
    const mueve = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
      const v = xpClamp(Math.round((x - X0) / TW * (max - min)) + min, min, max);
      const cur = p.modo === 'lado' ? s.s : s.e;
      if (v !== cur) { s = p.modo === 'lado' ? { s: v } : { e: v }; XS.hop(v); xpTick(); api.set(s, true); }
      vis = p.modo === 'lado' ? { s: s.s } : { e: s.e, base: p.base }; draw();
    };
    // Solo la franja de la regla mueve el control: sobre los puntos se puede desplazar la página.
    svg.onpointerdown = e => {
      const r = svg.getBoundingClientRect();
      if (dedo != null || (e.clientY - r.top) * H / r.height < 165) return;
      dedo = e.pointerId; arr = true; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = false; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      if (m.grupos) { vis = { base: m.base ?? vis.base ?? p.base, grupos: m.grupos, junta: !!m.junta }; XS.pop(); draw(); const t = setTimeout(done, 700); return () => clearTimeout(t); }
      if (m.s != null) {
        const a = vis.s ?? 1; vis = { s: a };
        stop = xpTween(a, m.s, m.ms || 1200, x => { const n = Math.round(x); if (n !== Math.round(vis.s)) XS.hop(n); vis = { s: x }; draw(); }, done);
        return () => stop?.();
      }
      const base = m.base ?? vis.base ?? p.base, a = base === vis.base ? (vis.e ?? 0) : 0;   // otra base: se empieza de cero
      vis = { base, e: a };
      stop = xpTween(a, m.e ?? a, m.ms || 1300, x => { const n = Math.round(x); if (n !== Math.round(vis.e)) XS.hop(n); vis = { base, e: x }; draw(); }, done);
      return () => stop?.();
    },
    salta(ms) {
      const u = ms[ms.length - 1];
      vis = u.grupos ? { base: u.base ?? p.base, grupos: u.grupos, junta: !!u.junta } : u.s != null ? { s: u.s } : { base: u.base ?? p.base, e: u.e ?? 1 };
      draw();
    },
  });
};
;
//#archivo js/explora-alg-mundos-1-2.js
// Álgebra · mundos 1 (Teoría de Conjuntos: alg-0b y alg-0c) y 2 (La Recta Real), Explora. Ejemplos propios, que no salen en los ejercicios.
{
  const bola = (K, x, y, r, t, cls, tx = 'b') => K.c(x, y, r, cls) + K.t(x, y - r + 20, t, tx);
  // ---------------------------------------------------------------------------------------------------------- alg-0b
  const dentro = (v, K) => K.r(14, 8, 312, 160, 'fc', 10) + K.c(150 + 40 * (1 - v.in), 92, 66, 'fa') + K.t(150 + 40 * (1 - v.in) - 44, 46, 'B', 'b ta') + K.c(60 + 90 * v.in, 104, 30, 'fg') + K.t(60 + 90 * v.in, 110, 'A', 'b tg') + (v.p ? K.t(170, 190, v.p, 'ta') : '');
  const partes = (v, K) => {
    const n = Math.round(v.n), N = 2 ** n, e = ['t', 'c', 'm', 'q', 'n'], w = Math.min(58, 310 / Math.min(N, 8)); let h = K.t(170, 24, `{${e.slice(0, n).join(', ')}}`, 'b ta');
    for (let i = 0; i < N; i++) { const s = e.filter((_, k) => i >> k & 1).join(''); const f = Math.floor(i / 8), c = i % 8, x = 170 + (c - (Math.min(N, 8) - 1) / 2) * w; h += K.r(x - w / 2 + 2, 40 + f * 30, w - 4, 26, 'fa', 6) + K.t(x, 57 + f * 30, s || '∅', 's'); }
    return h;
  };
  // Árbol de las partes: cada elemento nuevo abre dos caminos (no llevarlo o llevarlo).
  const vPartes = (v, K) => {
    const el = ['a', 'b', 'c'], X = (k, i) => 340 * (i + 0.5) / 2 ** k, Y = k => 24 + k * 54; let s = '', nodos = '';
    for (let k = 0; k <= 3; k++) {
      const vis = Math.max(0, Math.min(1, v.n - k + 1)); if (vis < 0.02) continue;
      let a = '', b = '';
      for (let i = 0; i < 2 ** k; i++) {
        const t = el.filter((_, j) => j < k && (i >> (k - 1 - j)) & 1).join('') || '∅';
        if (k) a += K.l(X(k - 1, i >> 1), Y(k - 1) + 13, X(k, i), Y(k) - 13, i % 2 ? 'lg gr' : 'lm');
        b += K.r(X(k, i) - 17, Y(k) - 13, 34, 26, i % 2 ? 'fg' : k ? 'fc' : 'fa', 13) + K.t(X(k, i), Y(k) + 4, t, 's');
      }
      s += K.f(vis, a); nodos += K.f(vis, b);
      if (k) nodos += K.f(v.f, K.t(334, Y(k) - 24, '× 2', 's tg', 'end'));
    }
    const N = 2 ** Math.round(v.n);
    return s + nodos + K.f(v.n, K.t(12, 20, 'oro: se lleva', 's tg', 'start')) + K.t(170, 214, v.f > 0.5 ? '2 · 2 · 2 … = 2ⁿ' : `${N} ${N > 1 ? 'subconjuntos' : 'subconjunto'}`, 'b ta');
  };
  xpLec('alg-0b', [
    ['Estar contenido', xpMira('dibujo', 'Empecemos por la idea: un conjunto puede estar **dentro** de otro.', { dib: dentro, v: { in: 0, p: '' }, alto: 200 }, [
      ['A son los perros callejeros del barrio; B, todos los perros del barrio.', {}],
      ['Cada elemento de A también está en B: A cabe entero dentro.', { in: 1 }, '$A \\subseteq B$'],
      ['Se dice que A es **subconjunto** de B. Basta un solo elemento afuera para que no lo sea.', {}, '$A \\subseteq B$'],
      ['Además, B tiene perros con dueño, que no están en A: es un subconjunto propio.', {}, '$A \\subset B$'],
      ['Ojo: ∈ une un elemento con un conjunto; ⊆ une dos conjuntos.', {}, '$x \\in A, \\quad A \\subseteq B$'],
    ], '$A \\subseteq B$: todo elemento de A está en B. El elemento usa $\\in$; el conjunto, $\\subseteq$.'),
    xpHaz('fichas', 'Deja en A solo letras que hagan cierto $A \\subseteq B$, con B = {r, i, o, s}. Son tres.', { slots: [{ x: 170, y: 50, w: 220, h: 56, n: 3 }], fichas: ['r', 'a', 's', 'm', 'o'], meta: [['r', 's', 'o']], alto: 90, pista: 'Alguna de tus letras no está en B.' }, 'r, s y o están en B: $\\{r, s, o\\} \\subseteq B$.')],
    ['El vacío y los iguales', xpMira('dibujo', 'Segunda idea: el **vacío** cabe en todos, y dos iguales caben uno en el otro.', { dib: (v, K) => K.c(90, 84, 54, 'fa') + K.t(90, 90, v.a, 's') + K.c(250, 84, 54, 'fg') + K.t(250, 90, v.b, 's') + K.t(170, 92, v.m, 'b'), v: { a: 'a, m, o, r', b: 'r, o, m, a', m: '?' }, alto: 160 }, [
      ['Letras de AMOR y letras de ROMA. ¿Son conjuntos distintos?', {}],
      ['Cada uno está dentro del otro: son el mismo conjunto.', { m: '=' }, '$A \\subseteq B \\text{ y } B \\subseteq A$'],
      ['Ahora A son los triángulos de cuatro lados. No hay ninguno.', { a: '∅', b: 'figuras', m: '⊆' }, '$A = \\varnothing$'],
      ['El vacío no tiene elementos que se salgan: está contenido en todo conjunto.', {}, '$\\varnothing \\subseteq B$'],
      ['Pero {∅} no está vacío: es una caja con una caja vacía adentro.', { a: '{∅}', b: '1 cosa', m: '→' }, '$\\{\\varnothing\\} \\neq \\varnothing$'],
    ], 'Iguales: cada uno contenido en el otro. El vacío está contenido en todos.'),
    xpFila('Pon entre cada pareja el símbolo que va: 3 □ {1, 3}; {3} □ {1, 3}; {3, 1} □ {1, 3}.', ['3 □ {1, 3}', '{3} □ {1, 3}', '{3, 1} □ {1, 3}'], ['∈', '⊂', '='], ['∉'], 'Elemento con conjunto: pertenece. Uno menor que el otro: contenido. Los mismos: iguales.', 'Elemento, subconjunto propio e iguales.')],
    ['Todos los subconjuntos', xpMira('dibujo', 'Tercera idea: el **conjunto de partes** reúne todos los subconjuntos.', { dib: vPartes, v: { n: 0, f: 0 }, alto: 222 }, [
      ['El vacío tiene un solo subconjunto: él mismo.', {}, '$2^0 = 1$'],
      ['Con un elemento hay dos: no llevarlo o llevarlo.', { n: 1 }, '$2^1 = 2$'],
      ['Con dos, cuatro: cada subconjunto anterior sin el nuevo y con el nuevo.', { n: 2 }, '$2^2 = 4$'],
      ['Con tres, ocho. Cada elemento nuevo duplica.', { n: 3 }, '$2^3 = 8$'],
      ['Con n elementos: dos opciones por cada uno.', { f: 1 }, '$2^n$'],
    ], 'Un conjunto de n elementos tiene $2^n$ subconjuntos.'),
    xpMueve('¿Cuántos elementos hacen falta para tener **32** subconjuntos?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'elementos')], { n: 5 }, partes, '$2^5 = 32$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
    ['Ahora sí, un problema', xpMueve('Una hamburguesería cobra lo mismo por cualquier combinación de salsas, incluso ninguna. Quiere ofrecer **16** combinaciones. ¿Cuántas salsas necesita?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'salsas')], { n: 4 }, partes, 'Cada salsa se pone o no: $2^4 = 16$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
  ], 'Contenido es «todos los de uno están en el otro»; y hay $2^n$ subconjuntos.');

  // ---------------------------------------------------------------------------------------------------------- alg-0c
  const R = 62, h0 = Math.sqrt(R * R - 1444), T = 92 - h0, U = 92 + h0, ar = `A${R} ${R} 0`;
  const Z = { a: `M170 ${T} ${ar} 1 0 170 ${U} ${ar} 0 1 170 ${T} Z`, i: `M170 ${T} ${ar} 0 0 170 ${U} ${ar} 0 0 170 ${T} Z`, b: `M170 ${T} ${ar} 1 1 170 ${U} ${ar} 0 0 170 ${T} Z` };
  const pz = (k, c) => `<path class="xf ${c} sn" d="${Z[k]}"/>`;
  const venn = (v, K) => K.r(14, 10, 312, 164, v.o > 0.5 ? 'fa' : 'fc', 10) + ['a', 'i', 'b'].map(k => pz(k, v[k] > 0.5 ? 'fa' : 'fop')).join('') + K.c(132, 92, R, 'fn') + K.c(208, 92, R, 'fn') + K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') + [['ta', 102], ['ti', 170], ['tb', 238]].map(([k, x]) => K.t(x, 98, v[k] || '', 's')).join('') + (v.p ? K.t(170, 196, v.p, 'ta') : '');
  const num = (v, K) => { const i = v.i, a = v.A - i, b = v.B - i; return venn({ a: 1, i: 1, b: 1 }, K) + K.t(102, 98, K.sig(a), 'b') + K.t(170, 98, K.sig(i), 'b') + K.t(238, 98, K.sig(b), 'b') + K.t(170, 194, `en total ${K.sig(a + i + b)}`, 's'); };
  xpLec('alg-0c', [
    ['Unir y cruzar', xpMira('dibujo', 'Empecemos por la idea: la **unión** junta y la **intersección** deja lo común.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0, ta: 'bus', ti: 'a pie', tb: 'bici' }, alto: 180 }, [
      ['A: como llega Lina al trabajo, en bus o a pie. B: como llega Óscar, en bici o a pie.', {}],
      ['La unión toma lo que está en A, en B o en los dos, sin repetir.', { a: 1, i: 1, b: 1 }, '$A \\cup B$'],
      ['La intersección, solo lo que está en los dos: a pie.', { a: 0, b: 0 }, '$A \\cap B$'],
      ['«O» une y «y» cruza.', {}, '$A \\cap B$'],
      ['Si no comparten nada, la intersección es el vacío: son disjuntos.', { i: 0, ti: '' }, '$A \\cap B = \\varnothing$'],
    ], '$\\cup$: en uno o en el otro. $\\cap$: en los dos.'),
    xpFila('A = {lun, mié, vie}; B = {mié, jue}. ¿Cuántos elementos hay?', ['A ∪ B', 'A ∩ B', 'A'], ['4', '1', '3'], ['5', '2'], 'El miércoles está en los dos: en la unión se cuenta una sola vez.', 'La unión tiene 4, porque mié no se repite.')],
    ['Quitar', xpMira('dibujo', 'Segunda idea: la **diferencia** quita y el **complemento** toma lo de afuera.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0 }, alto: 180 }, [
      ['A menos B: lo de A que no está en B.', { a: 1 }, '$A - B$'],
      ['B menos A es otra zona: el orden importa.', { a: 0, b: 1 }, '$B - A$'],
      ['Las dos a la vez: en uno o en otro, pero no en ambos.', { a: 1 }, '$A \\triangle B$'],
      ['El complemento de A es todo lo del universo que no está en A.', { a: 0, b: 1, o: 1 }, "$A'$"],
      ['Afuera de la unión: ni en A ni en B.', { b: 0 }, "$(A \\cup B)' = A' \\cap B'$"],
    ], 'La diferencia parte de uno y quita el otro; el complemento necesita el universo.'),
    xpFila('U = {1, …, 8}; A = {2, 3, 5, 7}; B = {3, 6}. ¿Cuántos elementos?', ['A − B', 'B − A', 'A△B', "A'"], ['3', '1', '4', '4'], ['2', '8'], 'Empieza por lo común, el 3. La diferencia simétrica junta las dos diferencias.', 'A − B = {2, 5, 7}; B − A = {6}; juntas, cuatro.')],
    ['Contar sin repetir', xpMira('dibujo', 'Tercera idea: al sumar A y B, lo común se cuenta **dos veces**.', { dib: num, v: { A: 9, B: 7, i: 0 }, alto: 205 }, [
      ['9 personas tocan tambor y 7 cantan. Si nadie hace las dos cosas, son 16.', {}, '$9 + 7 = 16$'],
      ['Si una hace las dos, va en la zona del medio y el total baja.', { i: 1 }, '$9 + 7 - 1 = 15$'],
      ['Con cuatro comunes, baja cuatro.', { i: 4 }, '$9 + 7 - 4 = 12$'],
      ['Se suma todo y se resta una vez lo común.', {}, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
    ], '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.'),
    xpMueve('11 personas tienen moto y 8, bicicleta. En total son **14**. Mueve cuántas tienen las dos.', 270, { A: 11, B: 8, i: 0 }, [xpRegla('i', 0, 8, 'tienen las dos')], { i: 5 }, num, '$11 + 8 - 5 = 14$.', { lee: v => `$11 + 8 - ${v.i} = ${19 - v.i}$` })],
    ['Ahora sí, un problema', xpFila('De 40 viajeros, 22 llevan mapa, 17 brújula y 8 las dos. Llena las cuatro zonas.', ['solo mapa', 'las dos', 'solo brújula', 'nada'], ['14', '8', '9', '9'], ['22', '17', '1'], 'Empieza por las dos y réstalo a cada total; lo que falte para 40 no lleva nada.', '$14 + 8 + 9 = 31$ y quedan 9 sin nada.')],
  ], 'Unir, cruzar, quitar y mirar afuera: cada operación es una zona.');

  // ---------------------------------------------------------------------------------------------------------- alg-11
  const recta = (v, K) => { const L = XM.linea(K, -6, 6, 110); return L.s + K.c(L.X(v.x), 110, 8, 'fA') + (v.q > 0.5 ? K.ar(L.X(v.d), 84, L.X(v.x), 84, 'la gr') : '') + (v.e > 0.5 ? K.c(L.X(-v.x), 110, 8, 'fF') + K.l(L.X(0), 60, L.X(0), 140, 'lm d') : '') + (v.p ? K.t(170, 40, v.p, 'b ta') : ''); };
  xpLec('alg-11', [
    ['Contar y deber', xpMira('dibujo', 'Empecemos por la idea: los **naturales** cuentan; los **enteros** también pueden deber.', { dib: recta, v: { x: 3, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['1, 2, 3… sirven para contar: son los naturales.', {}, '$\\mathbb{N}$'],
      ['Un buzo está 3 metros sobre el agua y baja 5. ¿Dónde queda?', { d: 3, q: 1, x: -2 }, '$3 - 5 = -2$'],
      ['No hay natural para eso: hacen falta los negativos.', { q: 0 }, '$-2$'],
      ['Con el cero y los negativos se arman los enteros.', {}, '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$'],
      ['Todo natural es entero, pero no al revés.', {}, '$\\mathbb{N} \\subset \\mathbb{Z}$'],
    ], '$\\mathbb{N} \\subset \\mathbb{Z}$: los enteros suman el cero y los negativos.'),
    xpMueve('Un ascensor está en el piso 4 y baja 7. Llévalo a donde queda.', 220, { x: 4, d: 4, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'piso')], { x: -3 }, recta, '$4 - 7 = -3$: tercer sótano.', { lee: v => `$${v.x}$` })],
    ['El espejo del cero', xpMira('dibujo', 'Segunda idea: cada entero tiene un **opuesto**, a la misma distancia del cero.', { dib: recta, v: { x: 4, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['El 4 está a cuatro pasos del cero.', {}],
      ['Al otro lado, a los mismos pasos, está su opuesto: −4.', { e: 1 }, '$4 + (-4) = 0$'],
      ['El opuesto de −5 es 5: dos cambios de lado.', { x: -5 }, '$-(-5) = 5$'],
      ['Juntos siempre dan cero.', {}, '$a + (-a) = 0$'],
      ['El cero es su propio opuesto.', { x: 0 }, '$-0 = 0$'],
    ], 'El opuesto está a la misma distancia del cero y juntos dan 0.'),
    xpMueve('Mueve el punto hasta que su opuesto (el otro color) quede en **5**.', 220, { x: 2, d: 0, q: 0, e: 1 }, [xpRegla('x', -6, 6, 'punto')], { x: -5 }, recta, 'El opuesto de $-5$ es 5.', { lee: v => `$-(${v.x}) = ${-v.x}$` })],
    ['Restar es sumar el opuesto', xpMira('dibujo', 'Tercera idea: restar un negativo **quita una deuda**.', { dib: recta, v: { x: -2, d: -2, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['Tienes −2: debes dos.', {}, '$-2$'],
      ['Te quitan una deuda de 5: quedas mejor.', { q: 1, x: 3, p: '−2 − (−5)' }, '$-2 - (-5)$'],
      ['Es lo mismo que sumar 5.', { p: '−2 + 5 = 3' }, '$-2 + 5 = 3$'],
      ['Siempre: restar es sumar el opuesto.', {}, '$a - b = a + (-b)$'],
    ], '$a - b = a + (-b)$.'),
    xpMueve('Lleva el punto al resultado de $-3 - (-7)$.', 220, { x: -3, d: -3, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'resultado')], { x: 4 }, recta, '$-3 + 7 = 4$.', { lee: v => `$${v.x}$` })],
    ['Ahora sí, un problema', xpFila('A las 6 a. m. hay −5 °C; sube 9 y luego baja 7. Pon la temperatura después de cada cambio.', ['sube 9', 'baja 7'], ['4', '−3'], ['14', '3', '−4'], 'Desde −5, nueve pasos a la derecha; y desde ahí, siete a la izquierda.', '$-5 + 9 = 4$ y $4 - 7 = -3$.')],
  ], 'Los enteros tienen opuestos, y restar es sumar el opuesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-11b
  const frac = (v, K) => { const d = Math.round(v.d), n = Math.round(v.n); return Array.from({ length: d }, (_, i) => K.r(20 + i * 300 / d, 50, 300 / d, 50, i < n ? 'fa' : 'fc')).join('') + K.t(170, 34, `${n}/${d}`, 'b ta') + (v.m > 0.5 ? XM.barra(K, 112, [[v.mn, '', 'fg'], [v.md - v.mn, '', 'fc']], { h: 26 }) : ''); };
  // La división como un recorrido de residuos: llega a 0 y para, o vuelve a uno anterior y se repite.
  const vDecimal = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const nodo = (x, y, s, t = 'fa') => K.c(x, y, 15, t) + K.t(x, y + 5, s);
    let h = K.t(14, 22, '3 ÷ 4', 'b', 'start') + K.f(c(v.e), VV.arista([46, 54], [122, 54], 15, 15, 'la') + VV.arista([122, 54], [198, 54], 15, 15, 'lo') +
      nodo(46, 54, '3') + nodo(122, 54, '2') + nodo(198, 54, '0', 'fo') + K.t(84, 44, '7', 'tg') + K.t(160, 44, '5', 'tg') + K.t(326, 60, '0.75', 'b to', 'end'));
    h += K.f(c(v.e - 1), K.t(14, 100, '2 ÷ 11', 'b', 'start') + K.arc(130, 130, 40, 165, 15, 'lg gr') + K.arc(130, 130, 40, 345, 195, 'lg gr') +
      K.ar(165, 116, 168, 122, 'lg gr') + K.ar(95, 144, 92, 138, 'lg gr') + nodo(90, 130, '2') + nodo(170, 130, '9') + K.t(130, 84, '1', 'tg') + K.t(130, 188, '8', 'tg') +
      `<g class="xv-orbita" style="transform-origin:130px 130px;--t:2.4s">${VV.punto(130, 90, 'fG', 4)}</g>` + K.t(326, 134, '0.18 18…', 'b tg', 'end'));
    let fila = K.t(170, 205, 'solo hay residuos de 0 a 10', 's tm');
    for (let r = 0; r <= 10; r++) fila += K.c(30 + r * 28, 226, 11, r === 2 || r === 9 ? 'fg' : 'fc') + K.t(30 + r * 28, 230, r, 's');
    return h + K.f(c(1 - Math.abs(v.e - 3) * 1.5), fila) + K.f(c((v.e - 3.4) * 2), VV.chip(170, 218, '0.18 18… = 18/99 = 2/11', 'fa'));
  };
  xpLec('alg-11b', [
    ['Partes iguales', xpMira('dibujo', 'Empecemos por la idea: un **racional** es un reparto en partes iguales.', { dib: frac, v: { d: 1, n: 1 }, alto: 130 }, [
      ['Una cinta entera, sin cortes.', {}],
      ['Se parte en 5 pedazos iguales: cada uno es un quinto.', { d: 5, n: 1 }, '$\\tfrac15$'],
      ['Tomamos tres: tres quintos.', { n: 3 }, '$\\tfrac35$'],
      ['Abajo, en cuántas partes; arriba, cuántas se toman.', {}, '$\\tfrac{a}{b}, \\ b \\neq 0$'],
      ['Abajo no puede ir 0: no se puede partir en cero pedazos.', {}, '$b \\neq 0$'],
    ], 'Racional: un cociente de enteros con denominador distinto de 0.'),
    xpMueve('Arma $\\tfrac{4}{7}$ de la cinta.', 240, { d: 2, n: 1 }, [xpRegla('d', 2, 9, 'partes'), xpRegla('n', 0, 9, 'tomadas')], { d: 7, n: 4 }, frac, 'Siete partes y cuatro tomadas.', { lee: v => `$\\tfrac{${v.n}}{${v.d}}$` })],
    ['El mismo pedazo', xpMira('dibujo', 'Segunda idea: fracciones distintas pueden valer **lo mismo**.', { dib: frac, v: { d: 3, n: 2, m: 1, mn: 2, md: 3 }, alto: 150 }, [
      ['Arriba, dos tercios. Abajo, la misma cantidad sin cortes.', {}, '$\\tfrac23$'],
      ['Cortamos cada tercio en dos: seis pedazos, cuatro tomados.', { d: 6, n: 4 }, '$\\tfrac46$'],
      ['El largo no cambió: se multiplicó arriba y abajo por 2.', {}, '$\\tfrac23 = \\tfrac46$'],
      ['Al revés, dividir arriba y abajo simplifica.', { d: 3, n: 2 }, '$\\tfrac46 = \\tfrac23$'],
    ], 'Multiplicar o dividir arriba y abajo por lo mismo no cambia el valor.'),
    xpMueve('Con **12** partes, toma las que valen lo mismo que la barra de abajo, $\\tfrac34$.', 230, { d: 12, n: 2, m: 1, mn: 3, md: 4 }, [xpRegla('n', 0, 12, 'tomadas')], { n: 9 }, frac, '$\\tfrac34 = \\tfrac{9}{12}$.', { lee: v => `$\\tfrac{${v.n}}{12}$` })],
    ['Decimales que paran o se repiten', xpMira('dibujo', 'Tercera idea: al dividir, el decimal **se detiene** o **se repite**.', { dib: vDecimal, v: { e: 0 }, alto: 242 }, [
      ['3 ÷ 4: el residuo llega a cero y se detiene.', { e: 1 }, '$\\tfrac34 = 0.75$'],
      ['2 ÷ 11: los residuos se repiten y las cifras también.', { e: 2 }, '$\\tfrac{2}{11} = 0.\\overline{18}$'],
      ['Solo hay unos pocos residuos posibles: tarde o temprano vuelve alguno.', { e: 3 }],
      ['Y al revés: todo decimal que para o se repite viene de una fracción.', { e: 4 }, '$0.\\overline{18} = \\tfrac{18}{99} = \\tfrac{2}{11}$'],
    ], 'Racional = decimal que termina o que se repite.'),
    xpFila('Pon cada decimal bajo su fracción.', ['1/4', '4/9', '7/20'], ['0.25', '0.444…', '0.35'], ['0.4', '0.14', '0.49'], 'Los novenos se repiten; los cuartos y veinteavos se vuelven centésimos.', 'Dos se detienen y los novenos se repiten.')],
    ['Ahora sí, un problema', xpMueve('De una pista de 1 km, Iván corrió $\\tfrac25$. Con marcas cada **décimo**, ¿cuántas marcas pasó?', 230, { d: 10, n: 0, m: 1, mn: 2, md: 5 }, [xpRegla('n', 0, 10, 'décimos')], { n: 4 }, frac, '$\\tfrac25 = \\tfrac{4}{10} = 0.4$.', { lee: v => `$\\tfrac{${v.n}}{10}$` })],
  ], 'Un racional es un reparto: muchas fracciones lo nombran y su decimal para o se repite.');

  // ---------------------------------------------------------------------------------------------------------- alg-11c
  const diag = (v, K) => K.p([[40, 150], [40 + v.l * 40, 150], [40 + v.l * 40, 150 - v.l * 40], [40, 150 - v.l * 40]], 'fa') + K.l(40, 150, 40 + v.l * 40, 150 - v.l * 40, 'lf gr') + K.f(v.g, K.ar(40, 170, 40 + v.l * 56.57, 170, 'lf gr') + K.t(50 + v.l * 56.57, 176, v.t || '√2', 'b tf', 'start'));
  const lupa = (v, K) => { const a = Math.round(v.a * 10) / 10, L = XM.linea(K, 0, 6, 90); return L.s + K.r(L.X(v.a), 70, L.X(v.a + v.w) - L.X(v.a), 40, 'fa') + K.t(170, 40, `${K.sig(a * a)}  y  ${K.sig((a + v.w) ** 2)}`, 'b ta'); };
  xpLec('alg-11c', [
    ['Un largo sin fracción', xpMira('dibujo', 'Empecemos por la idea: hay largos que **ninguna fracción** mide.', { dib: diag, v: { l: 2, g: 0 }, alto: 190 }, [
      ['Un cuadrado de lado 1. Su diagonal parte la figura en dos triángulos.', {}],
      ['Por Pitágoras, la diagonal al cuadrado es 1 + 1.', {}, '$d^2 = 1^2 + 1^2 = 2$'],
      ['La diagonal mide raíz de dos.', { g: 1 }, '$d = \\sqrt2$'],
      ['Su decimal ni para ni se repite: 1.41421356…', {}, '$1.41421356\\ldots$'],
      ['No es racional: se llama **irracional**. π es otro.', {}, '$\\sqrt2, \\pi \\in \\mathbb{I}$'],
    ], 'Irracional: su decimal no termina ni se repite.'),
    xpFila('Pon cada número en su familia más pequeña.', ['√9', '−2.5', '√5'], ['natural', 'racional', 'irracional'], ['entero'], 'Primero calcula la raíz si es exacta. −2.5 es una división de enteros.', '$\\sqrt9 = 3$ es natural; $\\sqrt5$ no es exacta.')],
    ['Encerrar una raíz', xpMira('dibujo', 'Segunda idea: una raíz se **encierra** entre dos números que sí conocemos.', { dib: lupa, v: { a: 2, w: 1 }, alto: 130 }, [
      ['¿Dónde está raíz de siete? Probemos entre 2 y 3.', {}],
      ['Dos al cuadrado es 4 y tres al cuadrado, 9. El 7 queda en medio.', {}, '$2 < \\sqrt7 < 3$'],
      ['Se angosta: 2.5 al cuadrado es 6.25.', { a: 2.5, w: 0.5 }, '$2.5 < \\sqrt7 < 3$'],
      ['Y 2.6 al cuadrado es 6.76; 2.7, 7.29.', { a: 2.6, w: 0.1 }, '$2.6 < \\sqrt7 < 2.7$'],
      ['Nunca se llega exacto, pero se puede acercar cuanto se quiera.', {}, '$\\sqrt7 \\approx 2.65$'],
    ], 'Si $a^2 < n < b^2$, entonces $a < \\sqrt{n} < b$.'),
    xpMueve('Mueve la ventana de ancho 1 hasta encerrar $\\sqrt{20}$.', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 4, 'empieza en')], { a: 4 }, lupa, '$4^2 = 16$ y $5^2 = 25$.', { lee: v => `$${v.a}^2 = ${v.a ** 2}, \\ ${v.a + 1}^2 = ${(v.a + 1) ** 2}$` })],
    ['La recta llena', xpMira('dibujo', 'Tercera idea: racionales e irracionales juntos llenan la recta: los **reales**.', { dib: (v, K) => { const L = XM.linea(K, -2, 4, 80); return L.s + [[-1.5, 'fa', 1], [0.75, 'fa', 1], [2, 'fa', 1], [1.414, 'fF', 2], [3.1416, 'fF', 2]].map(([x, c, k]) => K.f(v.n - k + 1, K.c(L.X(x), 80, 6, c))).join('') + K.f(v.n - 2, K.r(L.X(-2), 76, 292, 8, 'fo')); }, v: { n: 0 }, alto: 120 }, [
      ['Primero, algunos racionales en la recta.', { n: 1 }, '$\\mathbb{Q}$'],
      ['Entre dos racionales cualquiera siempre hay otro.', {}, '$\\tfrac{a+b}{2}$'],
      ['Aun así quedan huecos: ahí están los irracionales.', { n: 2 }, '$\\mathbb{I}$'],
      ['Juntos, sin huecos, son los reales.', { n: 3 }, '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$'],
    ], '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$ y $\\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$.'),
    xpFila('Ordena de menor a mayor.', ['1.º', '2.º', '3.º'], ['1.4', '√2', '3/2'], [], 'Raíz de dos vale 1.414…', '$1.4 < 1.414\\ldots < 1.5$.')],
    ['Ahora sí, un problema', xpMueve('Un jardín cuadrado tiene **30** m² de área. ¿Entre qué enteros está su lado? Mueve la ventana (hasta 6).', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 5, 'empieza en')], { a: 5 }, lupa, '$5^2 = 25 < 30 < 36 = 6^2$.', { lee: v => `$${v.a ** 2} \\ \\text{y} \\ ${(v.a + 1) ** 2}$` })],
  ], 'Los irracionales llenan los huecos; juntos con los racionales son los reales.');

  // ---------------------------------------------------------------------------------------------------------- alg-12b
  const rec = (v, K) => XM.reja(K, 40, 30, v.b, v.a, 26, 'fa') + XM.reja(K, 40 + v.b * 26 + v.s * 24, 30, v.c, v.a, 26, 'fg');
  xpLec('alg-12b', [
    ['Cambiar y agrupar', xpMira('dibujo', 'Empecemos por la idea: sumar y multiplicar dejan **cambiar el orden** y **agrupar**.', { dib: (v, K) => K.f(1 - v.g, XM.reja(K, 60, 20, 5, 3, 30)) + K.f(v.g, XM.reja(K, 120, 20, 3, 5, 26, 'fg')), v: { g: 0 }, alto: 165 }, [
      ['Una bandeja de 3 filas con 5 panes.', {}, '$3 \\cdot 5$'],
      ['Se gira: 5 filas de 3. Son los mismos panes.', { g: 1 }, '$5 \\cdot 3$'],
      ['Es la propiedad **conmutativa**: vale para sumar y para multiplicar.', {}, '$a \\cdot b = b \\cdot a$'],
      ['La **asociativa** deja escoger qué se hace primero.', {}, '$(a + b) + c = a + (b + c)$'],
      ['Restar y dividir no dejan: 8 − 3 no es 3 − 8.', {}, '$8 - 3 \\neq 3 - 8$'],
    ], 'Conmutativa cambia el orden; asociativa, la agrupación. Solo suma y producto.'),
    xpFila('Agrupa para calcular fácil: $25 \\cdot 7 \\cdot 4$. Pon la pareja y el resultado.', ['25 · 4', 'por 7'], ['100', '700'], ['175', '28', '107'], 'Cambia el orden: multiplica 25 por 4 antes.', '$(25 \\cdot 4) \\cdot 7 = 700$.')],
    ['Repartir', xpMira('dibujo', 'Segunda idea: la **distributiva** une la suma con el producto.', { dib: rec, v: { a: 3, b: 4, c: 3, s: 1 }, alto: 120 }, [
      ['Dos bloques de 3 filas: uno de 4 y otro de 3.', {}, '$3 \\cdot 4 + 3 \\cdot 3$'],
      ['Se juntan: un solo bloque de 3 filas y 7 columnas.', { s: 0 }, '$3 \\cdot (4 + 3)$'],
      ['Son los mismos cuadros: 12 y 9, o 21 de una vez.', {}, '$3(4 + 3) = 12 + 9$'],
      ['Separar es distribuir; juntar es sacar factor común.', { s: 1 }, '$a(b + c) = ab + ac$'],
    ], '$a(b + c) = ab + ac$: se lee en los dos sentidos.'),
    xpMueve('Haz que los dos bloques sumen **32** cuadros con 4 filas y el primero de 5 columnas.', 260, { a: 4, b: 5, c: 1, s: 0.5 }, [xpRegla('c', 1, 6, 'columnas del segundo')], { c: 3 }, rec, '$4(5 + 3) = 32$.', { lee: v => `$4(5 + ${v.c}) = ${4 * (5 + v.c)}$` })],
    ['Neutros e inversos', xpMira('dibujo', 'Tercera idea: hay números que **no cambian nada** y otros que **deshacen**.', { dib: (v, K) => { const L = XM.linea(K, -4, 4, 60); return L.s + K.c(L.X(v.x), 60, 8, 'fA') + K.t(170, 116, v.p, 'b ta'); }, v: { x: 3, p: '3 + 0 = 3' }, alto: 140 }, [
      ['Sumar 0 deja igual: es el neutro de la suma.', {}, '$a + 0 = a$'],
      ['Su inverso aditivo lo lleva a 0.', { x: 0, p: '3 + (−3) = 0' }, '$a + (-a) = 0$'],
      ['Multiplicar por 1 deja igual.', { x: 4, p: '4 · 1 = 4' }, '$a \\cdot 1 = a$'],
      ['El recíproco lo lleva a 1.', { x: 1, p: '4 · 1/4 = 1' }, '$a \\cdot \\tfrac1a = 1$'],
      ['El 0 no tiene recíproco: nada por 0 da 1.', { x: 0, p: '0 · ? = 1' }, '$a \\neq 0$'],
    ], 'Neutros: 0 y 1. Inversos: el opuesto lleva a 0; el recíproco, a 1.'),
    xpFila('Pon lo que deshace cada cosa.', ['+ (−6)', '· 5/3', '· (−2)'], ['+ 6', '· 3/5', '· (−1/2)'], ['· 2', '− 6', '· 5/3'], 'A una suma la deshace el opuesto; a un producto, el recíproco, que conserva el signo.', 'Opuesto para la suma; recíproco para el producto.')],
    ['Ahora sí, un problema', xpFila('6 cajas con 18 limas y 6 con 12 limones. Saca el 6 y calcula.', ['18 + 12', 'por 6'], ['30', '180'], ['108', '72', '36'], 'Es $6 \\cdot 18 + 6 \\cdot 12$: junta primero.', '$6(18 + 12) = 6 \\cdot 30 = 180$.')],
  ], 'Cambiar, agrupar, repartir y deshacer: con eso se mueve todo el álgebra.');

  // ---------------------------------------------------------------------------------------------------------- alg-12c
  const giro = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.ar(L.X(0), 78, L.X(v.x), 78, 'la gr') + K.t(170, 40, v.p || '', 'b ta'); };
  // Restar es caminar con la flecha opuesta; dividir es contar con el recíproco.
  const vDisfraz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), L = XM.linea(K, 0, 12, 54, { p: 2 }), x = 10 - 4 * c(v.e);
    let h = L.s + K.c(L.X(10), 54, 5, 'fM') + K.ar(L.X(10), 34, L.X(x), 34, 'lf gr') + K.c(L.X(x), 54, 7, 'fA') + K.f(c(v.e), K.t(L.X(8), 22, '10 + (−4) = 6', 'tf'));
    h += K.f(c(v.e - 1), XM.barra(K, 96, [[1, '4', 'fa'], [1, '', 'fc'], [1, '', 'fc']], { h: 28 }) + K.t(170, 140, '12 ÷ 3 = 12 · ⅓ = 4', 's'));
    let quintos = '';
    for (let i = 0; i < 5; i++) quintos += K.r(20 + i * 60, 154, 60, 26, i < 2 ? 'fa' : i < 4 ? 'fg' : 'ff') + K.t(50 + i * 60, 171, '⅕', 's');
    h += K.f(c(v.e - 2), quintos + K.t(170, 198, 'en 1 caben 2½ de ⅖ · en 12, caben 30', 's'));
    return h + K.f(c(v.e - 3), VV.chip(170, 224, '÷ 0: no existe', 'ff'));
  };
  // El área y la balanza: cuándo un producto da cero y qué se puede cancelar.
  const vCero = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), h0 = 90 * (1 - c(v.e));
    let s = K.f(c((1.5 - v.e) * 2), K.r(70, 150 - h0, 200, h0, 'fa', 2) + K.l(70, 150, 270, 150, 'la gr') + K.t(170, 170, 'ancho a', 's tm') +
      K.t(62, 150 - h0 / 2 + 4, h0 > 6 ? 'alto b' : 'alto 0', 's tm', 'end') + VV.num(170, 40, `área = ${Math.round(h0 / 30)} · a`, '', 'ta'));
    s += K.f(ver(2), K.l(40, 110, 150, 110, 'la gr') + K.t(95, 134, 'b = 0', 'ta') + K.l(250, 50, 250, 150, 'lg gr') + K.t(250, 170, 'a = 0', 'tg') + K.t(170, 110, 'o', 'b tm') + K.t(170, 30, 'sin área', 'b'));
    // Balanza: tres x contra tres sietes; se quitan dos grupos a cada lado.
    let bal = K.l(30, 140, 150, 140, '') + K.l(190, 140, 310, 140, '') + K.l(90, 140, 90, 156) + K.l(250, 140, 250, 156) + K.l(90, 156, 250, 156) + K.p([[170, 156], [152, 184], [188, 184]], 'fc');
    for (let k = 0; k < 3; k++) {
      const op = k ? c(1 - v.q * 1.4) + 0.12 : 1, y = 140 - 30 * (k + 1);
      bal += K.f(op, K.r(70, y + 2, 40, 26, 'fa', 6) + K.t(90, y + 20, 'x') + K.r(230, y + 2, 40, 26, 'fg', 6) + K.t(250, y + 20, '7'));
    }
    s += K.f(ver(3), bal + K.t(170, 30, v.q > 0.5 ? 'x = 7' : '3x = 3 · 7', 'b ta') + K.t(170, 214, 'quitar lo mismo no la inclina', 's tm'));
    return s + K.f(c((v.e - 3.5) * 2), K.l(90, 150, 90, 124, 'la gr') + K.l(250, 150, 250, 40, 'lg gr') + K.l(40, 150, 300, 150, 'lm') + K.t(90, 170, 'alto 2', 'ta') + K.t(250, 170, 'alto 9', 'tg') +
      K.t(170, 196, 'ancho 0: las dos áreas son 0', 's') + K.t(170, 218, 'pero 2 ≠ 9', 'tf'));
  };
  xpLec('alg-12c', [
    ['Restar y dividir se deshacen', xpMira('dibujo', 'Empecemos por la idea: restar y dividir son **sumar y multiplicar disfrazados**.', { dib: vDisfraz, v: { e: 0 }, alto: 240 }, [
      ['Restar 4 es sumar su opuesto.', { e: 1 }, '$a - b = a + (-b)$'],
      ['Dividir entre 3 es multiplicar por su recíproco.', { e: 2 }, '$a \\div b = a \\cdot \\tfrac1b$'],
      ['Por eso, dividir entre dos quintos es multiplicar por cinco medios.', { e: 3 }, '$12 \\cdot \\tfrac52 = 30$'],
      ['Y por eso no se divide entre 0: no tiene recíproco.', { e: 4 }, '$a \\div 0 \\ \\text{no existe}$'],
    ], 'Restar: sumar el opuesto. Dividir: multiplicar por el recíproco.'),
    xpFila('Pon cada resultado.', ['8 ÷ 1/2', '6 ÷ 3/4', '−5 − (−9)'], ['16', '8', '4'], ['4.5', '−14', '2'], 'Multiplica por el recíproco; y quitar −9 es sumar 9.', '$8 \\cdot 2$, $6 \\cdot \\tfrac43$ y $-5 + 9$.')],
    ['Por qué menos por menos es más', xpMira('dibujo', 'Segunda idea: multiplicar por −1 **voltea** la flecha.', { dib: giro, v: { x: 3, p: '3' }, alto: 140 }, [
      ['Una flecha de 3 hacia la derecha.', {}],
      ['Por 2: el doble de larga, misma dirección.', { x: 6, p: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
      ['Por −2: el doble de larga y volteada.', { x: -6, p: '−2 · 3 = −6' }, '$-2 \\cdot 3 = -6$'],
      ['Otra vez por −1: se voltea y vuelve a la derecha.', { x: 6, p: '(−1)(−6) = 6' }, '$(-1)(-6) = 6$'],
      ['Dos vueltas dejan la flecha como estaba.', {}, '$(-a)(-b) = ab$'],
    ], 'Cada factor negativo voltea; dos vueltas se anulan.'),
    xpMueve('Lleva la flecha a $(-2)(-4)$.', 200, { x: -4, p: '' }, [xpRegla('x', -8, 8, 'flecha', 2)], { x: 8 }, giro, 'Dos negativos: $8$.', { lee: v => `$${v.x}$` })],
    ['El cero y cancelar', xpMira('dibujo', 'Tercera idea: si un producto da 0, **algún factor es 0**; y se cancela lo que no es 0.', { dib: vCero, v: { e: 0, q: 0 }, alto: 228 }, [
      ['Cero veces cualquier cosa es cero.', { e: 1 }, '$a \\cdot 0 = 0$'],
      ['Si el producto da cero, alguno de los factores lo es.', { e: 2 }, '$ab = 0 \\Rightarrow a = 0 \\text{ o } b = 0$'],
      ['Un factor que no es 0 se puede cancelar a ambos lados.', { e: 3, q: 1 }, '$3x = 3 \\cdot 7$'],
      ['El 0 no se cancela: borraría números distintos.', { e: 4 }, '$0 \\cdot 2 = 0 \\cdot 9$'],
    ], 'Producto 0: algún factor es 0. Se cancela solo lo que no es 0.'),
    xpFila('$(x - 3)(x + 8) = 0$. Pon los valores de x, de menor a mayor.', ['menor', 'mayor'], ['−8', '3'], ['8', '−3', '0'], 'Cada paréntesis puede ser el que vale 0.', '$x = -8$ o $x = 3$.')],
    ['Ahora sí, un problema', xpMueve('Un submarino baja 2 m por minuto: velocidad −2. ¿A qué altura, respecto de ahora, estaba **hace 3 minutos**?', 200, { x: 0, p: '' }, [xpRegla('x', -8, 8, 'altura', 2)], { x: 6 }, giro, '$(-2)(-3) = 6$: seis metros más arriba.', { lee: v => `$${v.x}$` })],
  ], 'Los signos y el cero salen de los axiomas: no hay que creerlos, se deducen.');

  // ---------------------------------------------------------------------------------------------------------- alg-12d
  const ord = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.c(L.X(v.a), 100, 8, 'fA') + K.t(L.X(v.a), 82, 'a', 'ta') + K.c(L.X(v.b), 100, 8, 'fF') + K.t(L.X(v.b), 82, 'b', 'tf') + K.t(170, 40, v.p || '', 'b'); };
  const tramo = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.r(L.X(v.c - v.r), 94, L.X(v.c + v.r) - L.X(v.c - v.r), 12, 'fa') + K.c(L.X(v.c), 100, 5, 'fF') + K.l(L.X(v.c), 70, L.X(v.c + v.r), 70, 'lf') + K.t(L.X(v.c + v.r / 2), 62, `${K.sig(v.r)}`, 's tf'); };
  xpLec('alg-12d', [
    ['Quién va a la izquierda', xpMira('dibujo', 'Empecemos por la idea: **menor** es estar a la izquierda.', { dib: ord, v: { a: -4, b: 1, p: 'a < b' }, alto: 140 }, [
      ['a está a la izquierda de b: a es menor.', {}, '$a < b$'],
      ['Sumar lo mismo a los dos los corre juntos: el orden sigue.', { a: -1, b: 4, p: 'a + 3 < b + 3' }, '$a + c < b + c$'],
      ['Por un positivo, se estiran: el orden sigue.', { a: -2, b: 8, p: '' }, '$c > 0: \\ ac < bc$'],
      ['Por un negativo, se voltean como en un espejo: ¡cambia el orden!', { a: 2, b: -8, p: '−a > −b' }, '$c < 0: \\ ac > bc$'],
    ], 'Al multiplicar por un negativo, la desigualdad se voltea.'),
    xpFila('Pon el signo que va.', ['−7 □ −2', '(−1)(−7) □ (−1)(−2)', '−7 + 10 □ −2 + 10'], ['<', '>', '<'], ['='], 'El −1 voltea; sumar no.', 'Solo el producto por un negativo cambia el sentido.')],
    ['La distancia', xpMira('dibujo', 'Segunda idea: el **valor absoluto** es una distancia, y nunca es negativa.', { dib: tramo, v: { c: 0, r: 5 }, alto: 130 }, [
      ['El valor absoluto de −5 es 5: su distancia al cero.', {}, '$|-5| = 5$'],
      ['El de 5 también: están igual de lejos.', {}, '$|5| = 5$'],
      ['La distancia entre dos números es el valor absoluto de su resta.', { c: 2, r: 4 }, '$|6 - 2| = 4$'],
      ['Los que están a 4 del 2 son dos: 6 y −2.', {}, '$|x - 2| = 4$'],
    ], '$|x - c|$ es la distancia de x a c.'),
    xpMueve('Mueve la distancia hasta que los bordes queden en **−7 y 3**.', 200, { c: -2, r: 1 }, [xpRegla('r', 1, 6, 'distancia')], { r: 5 }, tramo, '$|x + 2| = 5$: $-7$ y $3$.', { lee: v => `$|x + 2| = ${v.r}$` })],
    ['Cerca o lejos', xpMira('dibujo', 'Tercera idea: «menor que» es **cerca**; «mayor que» es **lejos**.', { dib: tramo, v: { c: 1, r: 0 }, alto: 130 }, [
      ['Los números a menos de 3 del 1: crece desde el 1.', { r: 3 }, '$|x - 1| < 3$'],
      ['Es un solo tramo: entre −2 y 4.', {}, '$-2 < x < 4$'],
      ['Lejos es lo demás: dos pedazos.', {}, '$|x - 1| > 3: \\ x < -2 \\text{ o } x > 4$'],
      ['Y una distancia menor que −1 no existe.', {}, '$|x| < -1: \\ \\varnothing$'],
    ], 'Cerca: un tramo. Lejos: dos pedazos.'),
    xpMueve('Arma $|x - 2| \\le 4$: pon el centro y la distancia.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro'), xpRegla('r', 1, 4, 'distancia')], { c: 2, r: 4 }, tramo, 'Centro 2 y distancia 4: de $-2$ a $6$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
    ['Ahora sí, un problema', xpMueve('Un horno trabaja bien entre −1 y 7 unidades de su escala. Escríbelo como $|x - c| \\le r$: halla c y r.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro c'), xpRegla('r', 1, 4, 'distancia r')], { c: 3, r: 4 }, tramo, 'El medio es 3 y los bordes están a 4: $|x - 3| \\le 4$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
  ], 'Orden es izquierda o derecha; valor absoluto es distancia.');
}
;
//#archivo js/explora-alg-mundos-3-5.js
// Álgebra · mundos 3 (Escalas y Proporciones), 4 (Exponentes y Radicales) y 5 (Sucesiones y Series), Explora. Ejemplos propios.
{
  // ---------------------------------------------------------------------------------------------------------- alg-12
  const dosB = (v, K) => XM.bolas(K, 40, 50, v.a, 'fa', 24, 10) + XM.bolas(K, 40, 90, v.b, 'fg', 24, 10) + (v.p ? K.t(170, 136, v.p, 'b ta') : '');
  const parte = (v, K) => XM.barra(K, 50, [...Array.from({ length: Math.round(v.a) }, () => [1, '', 'fa']), ...Array.from({ length: Math.round(v.b) }, () => [1, '', 'fg'])], { h: 44 }) + K.t(170, 34, `${Math.round(v.a)} : ${Math.round(v.b)}`, 'b ta');
  xpLec('alg-12', [
    ['Comparar dividiendo', xpMira('dibujo', 'Empecemos por la idea: una **razón** compara dividiendo.', { dib: dosB, v: { a: 8, b: 4, p: '' }, alto: 150 }, [
      ['Un arroz con 8 tazas de agua y 4 de arroz.', {}],
      ['Restando, hay 4 más de agua. Dividiendo, hay el doble.', { p: '8 : 4' }, '$\\tfrac84 = 2$'],
      ['Con 4 de agua y 2 de arroz sabe igual: la razón es la misma.', { a: 4, b: 2, p: '4 : 2 = 2 : 1' }, '$\\tfrac42 = 2$'],
      ['La resta cambió; la razón, no.', {}, '$8 : 4 = 4 : 2$'],
      ['El orden importa: agua a arroz no es arroz a agua.', { p: '2 : 1 ≠ 1 : 2' }, '$2 : 1 \\neq 1 : 2$'],
    ], 'La razón de a a b es $\\tfrac{a}{b}$; se conserva al agrandar las dos partes por igual.'),
    xpMueve('Con **9** tazas de agua, pon el arroz para conservar la razón 3 : 1.', 220, { a: 9, b: 1, p: '' }, [xpRegla('b', 1, 8, 'tazas de arroz')], { b: 3 }, dosB, '$9 : 3 = 3 : 1$.', { lee: v => `$9 : ${v.b}$` })],
    ['Parte y todo', xpMira('dibujo', 'Segunda idea: de una razón salen las **fracciones del todo**.', { dib: parte, v: { a: 2, b: 3 }, alto: 120 }, [
      ['Una pintura lleva 2 partes de rojo por 3 de blanco.', {}, '$2 : 3$'],
      ['Son 5 partes en total.', {}, '$2 + 3 = 5$'],
      ['El rojo es dos quintos del total, no dos tercios.', {}, '$\\tfrac25$'],
      ['Dos tercios compara rojo con blanco.', {}, '$\\tfrac23$'],
    ], 'Si la razón es a : b, la primera parte es $\\tfrac{a}{a+b}$ del todo.'),
    xpFila('La razón de gatos a perros es 3 : 5 y hay 40 animales. Completa.', ['una parte', 'gatos', 'perros'], ['5', '15', '25'], ['8', '24', '16'], 'Son ocho partes iguales.', '$40 \\div 8 = 5$: $15$ gatos y $25$ perros.')],
    ['Por cada uno', xpMira('dibujo', 'Tercera idea: la **tasa** dice cuánto por cada uno.', { dib: (v, K) => XM.barra(K, 50, Array.from({ length: Math.round(v.k) }, () => [1, v.t, 'fa']), { h: 44, T: 4 }) + K.t(170, 34, v.p, 'b ta'), v: { k: 4, t: '', p: '240 km en 4 h' }, alto: 120 }, [
      ['Un tren hace 240 km en 4 horas.', {}, '$\\tfrac{240}{4}$'],
      ['Se reparte en cuatro horas iguales: 60 por hora.', { t: '60' }, '$60 \\ \\tfrac{\\text{km}}{\\text{h}}$'],
      ['En una hora, 60.', { k: 1, p: '60 km en 1 h' }, '$60$'],
      ['En tres horas, tres veces eso.', { k: 3, p: '180 km en 3 h' }, '$3 \\cdot 60 = 180$'],
    ], 'La tasa por unidad permite comparar y calcular cualquier cantidad.'),
    xpFila('A: 6 libras por 24 mil. B: 4 libras por 18 mil. Pon el precio por libra (en miles) y la más barata.', ['A', 'B', 'barata'], ['4', '4.5', 'tienda A'], ['tienda B', '6'], 'Divide pesos entre libras en cada una.', '$24 \\div 6 = 4$ y $18 \\div 4 = 4.5$.')],
    ['Ahora sí, un problema', xpFila('Una mezcla lleva 3 partes de té por 1 de miel. Para 20 vasos, ¿cuántos de cada una?', ['té', 'miel'], ['15', '5'], ['60', '10', '4'], 'Son cuatro partes: ¿de cuántos vasos cada una?', '$20 \\div 4 = 5$: 15 y 5.')],
  ], 'Razón: comparar dividiendo. Se conserva al escalar y reparte el todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-12e
  const rayo = (v, K) => { const P = XM.plano(K, 0, 6, 0, 12, { H: 170, gy: 2 }); return P.s + XM.curva(K, P, x => v.k * x) + K.c(P.X(v.x), P.Y(v.k * v.x), 6, 'fA') + K.t(P.X(v.x) - 10, P.Y(v.k * v.x) - 8, `(${K.sig(v.x)}, ${K.sig(v.k * v.x)})`, 's', 'end'); };
  const hip = (v, K) => { const P = XM.plano(K, 0, 12, 0, 12, { H: 190, g: 2 }); const y = 24 / v.x; return P.s + XM.curva(K, P, x => 24 / x) + `<rect class="xf fa" x="${P.X(0)}" y="${P.Y(y)}" width="${P.X(v.x) - P.X(0)}" height="${P.Y(0) - P.Y(y)}"/>` + K.c(P.X(v.x), P.Y(y), 6, 'fA') + K.t(Math.min(P.X(v.x) + 8, 236), Math.max(18, P.Y(y) - 8), `${K.sig(v.x)} · ${K.sig(y)} = 24`, 's', 'start'); };
  // Dos barras iguales y, en cruz, dos rectángulos de la misma área.
  const vCruz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const barra = (y, d, n, tono, rot) => { let s = ''; for (let i = 0; i < d; i++) s += K.r(20 + i * 270 / d, y, 270 / d, 26, i < n && v.e > 0.5 ? tono : 'fc', 2); return s + K.t(298, y + 18, rot, '', 'start'); };
    const reja = (x, y, a, b, tono) => { let s = K.r(x, y, a * 7, b * 7, tono, 2); for (let i = 1; i < a; i++) s += K.l(x + i * 7, y, x + i * 7, y + b * 7, 'lr'); for (let j = 1; j < b; j++) s += K.l(x, y + j * 7, x + a * 7, y + j * 7, 'lr'); return s; };
    let h = barra(14, 6, 4, 'fa', '4/6') + barra(50, 15, 10, 'fg', '10/15') + K.f(c(v.e), K.l(200, 8, 200, 82, 'lf d') + K.t(200, 96, '⅔ las dos', 's tf'));
    h += K.f(c(v.e - 1), reja(30, 130, 15, 4, 'fa') + reja(214, 116, 10, 6, 'fg') + K.t(82, 118, '4 · 15', 'ta') + K.t(249, 108, '6 · 10', 'tg'));
    h += K.f(c(v.e - 2) * c((3.6 - v.e) * 2), K.t(82, 180, '60 cuadros', 's') + K.t(249, 180, '60 cuadros', 's') + K.t(174, 150, '=', 'B'));
    return h + K.f(c((v.e - 3.4) * 2), VV.chip(170, 196, 'a/b = c/d  ⇔  a·d = b·c', 'fa'));
  };
  xpLec('alg-12e', [
    ['Dos razones iguales', xpMira('dibujo', 'Empecemos por la idea: una **proporción** son dos razones iguales.', { dib: vCruz, v: { e: 0 }, alto: 214 }, [
      ['Cuatro sextos y diez quinceavos: las dos valen dos tercios.', { e: 1 }, '$\\tfrac46 = \\tfrac{10}{15}$'],
      ['En cruz: 4 por 15 y 6 por 10.', { e: 2 }, '$4 \\cdot 15 = 6 \\cdot 10$'],
      ['Dan lo mismo. Siempre pasa si las razones son iguales.', { e: 3 }, '$60 = 60$'],
      ['Con eso se halla el que falte.', { e: 4 }, '$\\tfrac{a}{b} = \\tfrac{c}{d} \\Leftrightarrow ad = bc$'],
    ], '$\\tfrac{a}{b} = \\tfrac{c}{d}$ cuando $ad = bc$.'),
    xpFila('Completa: $\\tfrac{6}{9} = \\tfrac{14}{x}$.', ['9 · 14', 'x'], ['126', '21'], ['84', '17', '20'], 'Seis por x es lo mismo que nueve por catorce.', '$x = \\tfrac{126}{6} = 21$.')],
    ['Crecen juntas', xpMira('dibujo', 'Segunda idea: en la **directa**, el cociente no cambia y la gráfica es una recta por el origen.', { dib: rayo, v: { k: 2, x: 1 }, alto: 180 }, [
      ['Cada metro de cinta vale 2 mil: un metro, dos mil.', {}, '$\\tfrac21 = 2$'],
      ['Al doble de metros, el doble de pesos.', { x: 2 }, '$\\tfrac42 = 2$'],
      ['Con 5 metros, 10 mil. El cociente sigue en 2.', { x: 5 }, '$\\tfrac{10}{5} = 2$'],
      ['Todos los puntos caen en una recta que sale del cero.', {}, '$y = 2x$'],
    ], 'Directa: $\\tfrac{y}{x} = k$; si una se multiplica, la otra también.'),
    xpMueve('Mueve la constante hasta que con 4 metros se paguen **6** mil.', 260, { k: 2.5, x: 4 }, [xpRegla('k', 0.5, 2.5, 'miles por metro', 0.5)], { k: 1.5 }, rayo, '$\\tfrac64 = 1.5$.', { lee: v => `$4 \\cdot ${v.k} = ${4 * v.k}$` })],
    ['Una sube y la otra baja', xpMira('dibujo', 'Tercera idea: en la **inversa**, lo que no cambia es el **producto**.', { dib: hip, v: { x: 2 }, alto: 200 }, [
      ['2 pintores tardan 12 horas: 24 horas de trabajo.', {}, '$2 \\cdot 12 = 24$'],
      ['Con el doble de pintores, la mitad del tiempo.', { x: 4 }, '$4 \\cdot 6 = 24$'],
      ['Con 8, tres horas. El área del rectángulo no cambia.', { x: 8 }, '$8 \\cdot 3 = 24$'],
      ['La gráfica baja y nunca toca los ejes.', {}, '$y = \\tfrac{24}{x}$'],
    ], 'Inversa: $x \\cdot y = k$; si una se duplica, la otra queda en la mitad.'),
    xpMueve('El trabajo son 24 horas. ¿Cuántos pintores para terminar en **4** horas?', 280, { x: 2 }, [xpRegla('x', 2, 12, 'pintores')], { x: 6 }, hip, '$24 \\div 4 = 6$.', { lee: v => `$${v.x} \\cdot ${Math.round(2400 / v.x) / 100}$` })],
    ['Ahora sí, un problema', xpFila('Una reserva alcanza para 10 caballos durante 18 días. ¿Cuántas raciones hay y cuánto dura con 12 caballos?', ['raciones', 'días'], ['180', '15'], ['120', '21.6', '20'], 'Más caballos, menos días: se conserva el producto.', '$10 \\cdot 18 = 180$; $180 \\div 12 = 15$.')],
  ], 'Directa conserva el cociente; inversa conserva el producto.');

  // ---------------------------------------------------------------------------------------------------------- alg-12f
  const tabla = (f, v, K) => f.map((r, i) => r.map((t, j) => K.f(v.n - i, K.r(22 + j * 100, 24 + i * 42, 96, 36, i ? 'fc' : 'fa', 6) + K.t(70 + j * 100, 47 + i * 42, t, i ? 'b' : 's'))).join('')).join('');
  // Frascos: de seis a uno y de uno a diez.
  const vFrascos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.round(v.n);
    const frasco = (x, y) => `<path class="xf fa" d="M${x - 17} ${y + 9} Q${x - 17} ${y} ${x - 9} ${y} L${x + 9} ${y} Q${x + 17} ${y} ${x + 17} ${y + 9} L${x + 17} ${y + 40} Q${x + 17} ${y + 46} ${x + 11} ${y + 46} L${x - 11} ${y + 46} Q${x - 17} ${y + 46} ${x - 17} ${y + 40} Z"/>` + K.r(x - 11, y - 9, 22, 7, 'fg', 2) + K.f(c(v.e), K.t(x, y + 29, '45', 's'));
    let h = '';
    for (let i = 0; i < n; i++) { const fila = Math.min(5, n - 5 * Math.floor(i / 5)); h += frasco(170 + (i % 5 - (fila - 1) / 2) * 56, (n > 5 ? 56 : 84) + Math.floor(i / 5) * 62); }
    h += VV.num(170, 32, n * 45, 'gramos', 'ta') + K.t(14, 32, `${n} ${n > 1 ? 'frascos' : 'frasco'}`, 's tm', 'start');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(170, 190, '270 ÷ 6 = 45', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 196, '10 · 45 = 450', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), VV.chip(170, 196, 'x = 10 · 270 ÷ 6', 'fg'));
  };
  // Grifos y minutos: el área (grifos × minutos) no cambia.
  const vGrifos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), g = Math.round(v.g), m = Math.round(60 / v.g);
    let h = K.l(20, 70, 20, 196, '') + K.l(20, 196, 160, 196, '') + K.l(160, 196, 160, 70, '') + K.r(22, 150, 136, 44, 'fa', 2) + VV.particulas(24, 154, 132, 36, 8, { r: 2.5, a: 8 });
    for (let i = 0; i < 5; i++) { const x = 34 + i * 28; h += K.r(x - 8, 36, 16, 12, i < g ? 'fg' : 'fc', 3) + K.l(x, 28, x, 36, 'lm'); if (i < g) h += `<line class="xl la gr xv-fluye" x1="${x}" y1="52" x2="${x}" y2="146"/>`; }
    h += K.t(90, 214, `${g} ${g > 1 ? 'grifos' : 'grifo'}`, 'ta') + VV.num(254, 30, m, 'minutos', 'tg');
    const alto = Math.min(144, v.e >= 0 ? 60 / v.g * 2.4 : 0), ancho = v.g * 22;
    return h + K.f(c(v.e), K.r(192, 196 - alto, ancho, alto, 'fg', 3) + K.t(192, 214, 'grifos × minutos = 60', 's tm', 'start'));
  };
  // Doce días de obrero: la cuadrícula cambia de forma y el muro es el mismo.
  const vObra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), W = 44, H = 24, a = c(v.a);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = K.lerp(104 + (i % 3) * W, 126 + (i % 2) * W, a), y = K.lerp(36 + Math.floor(i / 3) * H, 24 + Math.floor(i / 2) * H, a);
      h += K.r(x, y, W - 4, H - 3, v.e > 2.5 && i === 0 ? 'fg' : 'fa', 5) + (v.e > 1.5 ? K.t(x + 20, y + 15, '5 m', 's') : '');
    }
    const x0 = K.lerp(104, 126, a), y0 = K.lerp(36, 24, a), cols = K.lerp(3, 2, a), filas = K.lerp(4, 6, a);
      h += K.l(x0, y0 - 6, x0 + cols * W - 4, y0 - 6, 'lm') + K.l(x0 - 8, y0, x0 - 8, y0 + filas * H - 3, 'lm') + K.t(x0 - 16, y0 + filas * H / 2 + 4, a > 0.5 ? '6 obreros' : '4 obreros', 's tm', 'end') + K.t(x0 + cols * W / 2, y0 - 11, a > 0.5 ? '2 días' : '3 días', 's tm');
    h += K.f(c(v.e), XM.barra(K, 180, Array.from({ length: 12 }, () => [1, '', 'fg']), { h: 20, x: 20, W: 300 }) + VV.num(170, 222, 60, 'metros de muro', 'tg'));
    return h + K.f(c(v.e - 2), K.t(272, 62, 'uno, en', 's tg') + K.t(272, 78, 'un día: 5 m', 's tg'));
  };
  xpLec('alg-12f', [
    ['Pasar por uno', xpMira('dibujo', 'Empecemos por la idea: la **regla de tres** pasa por uno.', { dib: vFrascos, v: { n: 6, e: 0 }, alto: 212 }, [
      ['Seis frascos traen 270 gramos. ¿Cuánto traen diez?', {}, '$6 \\to 270$'],
      ['Uno solo trae la sexta parte: 45.', { n: 1, e: 1 }, '$270 \\div 6 = 45$'],
      ['Diez, diez veces eso.', { n: 10, e: 2 }, '$10 \\cdot 45 = 450$'],
      ['Es lo mismo que la cruz: diez por 270 entre seis.', { e: 3 }, '$x = \\tfrac{10 \\cdot 270}{6}$'],
    ], 'Primero cuánto toca a uno; luego, a los que pidan.'),
    xpFila('8 m de tela valen 56 mil. ¿Cuánto vale 1 m y cuánto 5 m (en miles)?', ['1 m', '5 m'], ['7', '35'], ['40', '8', '30'], 'Reparte 56 en ocho.', '$56 \\div 8 = 7$ y $7 \\cdot 5 = 35$.')],
    ['Primero, ¿directa o inversa?', xpMira('dibujo', 'Segunda idea: antes de la cuenta se pregunta **qué pasa con más**.', { dib: vGrifos, v: { g: 3, e: 0 }, alto: 224 }, [
      ['Tres grifos llenan un tanque en 20 minutos. ¿Y cinco?', {}, '$3 \\to 20$'],
      ['Más grifos, **menos** tiempo: es inversa.', { e: 1 }, '$3 \\cdot 20 = 60$'],
      ['Uno solo tardaría el triple.', { g: 1 }, '$60$'],
      ['Entre cinco, la quinta parte.', { g: 5 }, '$60 \\div 5 = 12$'],
    ], 'Si más trae menos, se multiplica primero: es inversa.'),
    xpFila('4 tractores aran en 15 h. ¿Cuánto tarda 1 y cuánto tardan 6?', ['1 tractor', '6 tractores'], ['60', '10'], ['22.5', '90', '2.5'], 'Más tractores, menos horas.', '$4 \\cdot 15 = 60$; $60 \\div 6 = 10$.')],
    ['Más de dos cantidades', xpMira('dibujo', 'Tercera idea: en la **compuesta** se lleva todo a uno, paso a paso.', { dib: vObra, v: { a: 0, e: 0 }, alto: 234 }, [
      ['Cuatro obreros en 3 días hacen 60 m de muro.', { e: 1 }, '$4 \\cdot 3 = 12$'],
      ['Son doce días de obrero: cada uno vale 5 metros.', { e: 2 }, '$60 \\div 12 = 5$'],
      ['Seis obreros en 2 días son otra vez doce.', { a: 1 }, '$6 \\cdot 2 \\cdot 5 = 60$'],
      ['Cada cantidad se mira por aparte con lo que se pide.', { e: 3 }, '$\\text{uno, en un día}$'],
    ], 'Compuesta: halla lo que hace uno en una unidad y vuelve a armar.'),
    xpFila('3 máquinas en 4 h llenan 240 frascos. ¿Cuántos llena una en 1 h? ¿Y 5 en 2 h?', ['una en 1 h', '5 en 2 h'], ['20', '200'], ['60', '80', '400'], 'Son doce horas de máquina.', '$240 \\div 12 = 20$ y $5 \\cdot 2 \\cdot 20 = 200$.')],
    ['Ahora sí, un problema', xpFila('6 personas comen 36 panes en 3 días. ¿Cuántos panes por persona y día? ¿Cuántos comen 5 en 4 días?', ['por día', 'total'], ['2', '40'], ['6', '30', '24'], 'Son 18 raciones.', '$36 \\div 18 = 2$; $5 \\cdot 4 \\cdot 2 = 40$.')],
  ], 'Directa o inversa primero; después, pasar por uno.');

  // ---------------------------------------------------------------------------------------------------------- alg-13
  const cien = (v, K) => { const n = Math.round(v.k); let h = ''; for (let i = 0; i < 100; i++) h += K.r(80 + (i % 10) * 18, 12 + Math.floor(i / 10) * 14, 16, 12, i < n ? 'fa' : 'fc', 2); return h + (v.p ? K.t(170, 174, v.p, 'ta') : ''); };
  const doble = (v, K) => XM.barra(K, 60, [[v.k, `${K.sig(v.k)} %`, 'fa'], [100 - v.k, '', 'fc']], { h: 40 }) + K.t(20, 48, '0', 's tm') + K.t(320, 48, v.T, 's tm') + K.t(20 + v.k * 3, 120, K.sig(v.k * v.T / 100), 'b ta');
  xpLec('alg-13', [
    ['De cada cien', xpMira('dibujo', 'Empecemos por la idea: **por ciento** es «de cada cien».', { dib: cien, v: { k: 0, p: '' }, alto: 185 }, [
      ['Cien semillas. Germinan 35.', { k: 35 }, '$35\\,\\%$'],
      ['Es la fracción 35 sobre 100.', {}, '$\\tfrac{35}{100} = 0.35$'],
      ['La mitad es 50 de cada cien.', { k: 50 }, '$50\\,\\% = \\tfrac12$'],
      ['El total completo, cien.', { k: 100 }, '$100\\,\\% = 1$'],
      ['Se puede pasar de 100: 150 % es una vez y media.', {}, '$150\\,\\% = 1.5$'],
    ], '$p\\,\\%$ es $\\tfrac{p}{100}$.'),
    xpMueve('Pinta el porcentaje que equivale a $\\tfrac{3}{20}$.', 250, { k: 50, p: '' }, [xpRegla('k', 0, 60, 'por ciento', 5)], { k: 15 }, cien, '$\\tfrac{3}{20} = \\tfrac{15}{100}$.', { lee: v => `$${v.k}\\,\\%$` })],
    ['El porcentaje de algo', xpMira('dibujo', 'Segunda idea: el **10 %** y la **mitad** sirven para casi todo.', { dib: doble, v: { k: 10, T: 80 }, alto: 140 }, [
      ['De 80 sillas, el 10 % son 8.', {}, '$80 \\div 10 = 8$'],
      ['El 30 %, tres veces eso.', { k: 30 }, '$3 \\cdot 8 = 24$'],
      ['El 5 %, la mitad del 10 %.', { k: 5 }, '$4$'],
      ['El 35 %: 30 más 5.', { k: 35 }, '$24 + 4 = 28$'],
      ['O de una: 0.35 por 80.', {}, '$0.35 \\cdot 80 = 28$'],
    ], '$p\\,\\%$ de T es $\\tfrac{p}{100} \\cdot T$; se arma con el 10 % y el 5 %.'),
    xpMueve('Mueve la barra hasta que la parte sea **33** de 60.', 210, { k: 10, T: 60 }, [xpRegla('k', 0, 100, 'por ciento', 5)], { k: 55 }, doble, '50 % son 30 y 5 % son 3.', { lee: v => `$${v.k}\\,\\% \\to ${v.k * 0.6}$` })],
    ['Qué porcentaje y cuál era el todo', xpMira('dibujo', 'Tercera idea: hay tres preguntas con la misma barra.', { dib: doble, v: { k: 20, T: 150 }, alto: 140 }, [
      ['Parte: el 20 % de 150 es 30.', {}, '$0.2 \\cdot 150 = 30$'],
      ['Porcentaje: 60 de 150. Se divide.', { k: 40 }, '$\\tfrac{60}{150} = 40\\,\\%$'],
      ['Todo: si 45 es el 30 %, el 10 % es 15…', { k: 30 }, '$45 \\div 3 = 15$'],
      ['…y el total, diez veces eso.', { k: 100 }, '$150$'],
    ], 'Parte = porcentaje · todo; las otras dos se despejan.'),
    xpFila('18 es el 24 % de un número. Pon el 1 % y el número.', ['1 %', 'el número'], ['0.75', '75'], ['4.32', '43', '0.24'], 'Reparte 18 en veinticuatro.', '$18 \\div 24 = 0.75$ y $100 \\cdot 0.75 = 75$.')],
    ['Ahora sí, un problema', xpFila('De 250 boletas, se vendió el 64 %. ¿Cuántas se vendieron y cuántas faltan?', ['vendidas', 'faltan'], ['160', '90'], ['64', '186', '100'], 'El 1 % son 2.5 boletas; o la mitad (125) más el 14 %.', '$0.64 \\cdot 250 = 160$.')],
  ], 'Un porcentaje es una razón sobre cien: siempre di de qué todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-13c
  const sube = (v, K) => XM.barra(K, 40, [[100, 'antes: 100', 'fa']], { h: 34, W: 200, T: 100 }) + K.r(20, 96, 2 * v.f, 34, 'fg') + K.t(30, 118, `ahora: ${K.sig(v.f)}`, 's', 'start') + K.l(220, 30, 220, 140, 'lm d');
  // Deshacer una rebaja: 48 son cuatro de cinco partes.
  const vVuelta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    let h = K.t(20, 24, 'precio antes', 's tm', 'start') + VV.num(320, 26, v.e > 2.5 ? 60 : 'x', 'mil', 'ta', 'end');
    h += K.r(20, 40, 300, 38, 'fn', 6) + `<rect class="xf fc d" x="260" y="40" width="60" height="38" rx="6"/>`;
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.r(20, 40, 240, 38, 'fa', 6) + K.t(140, 64, '48 mil', 'b'));
    let p = ''; for (let i = 0; i < 4; i++) p += K.r(20 + i * 60, 40, 58, 38, 'fa', 6) + K.t(49 + i * 60, 64, '12', 'b');
    h += K.f(c(v.e - 1), p) + K.f(c((v.e - 1) * c((2.6 - v.e) * 2)), K.t(290, 64, '?', 'b tm')) + K.f(c(v.e - 2), K.r(262, 40, 58, 38, 'fg', 6) + K.t(291, 64, '12', 'b'));
    h += K.t(140, 96, '80 % · se pagó', 's ta') + K.t(290, 96, '20 %', 's tm');
    return h + K.f(c(v.e - 3), K.r(20, 128, 240, 30, 'fa', 6) + K.r(260, 128, 48, 30, 'ff', 6) + K.t(140, 148, '48', '') + K.t(284, 148, '9.6', 's') +
      K.l(320, 120, 320, 168, 'lg d') + K.t(170, 188, '48 · 1.2 = 57.6: no llega a 60', 'tf'));
  };
  xpLec('alg-13c', [
    ['Un solo factor', xpMira('dibujo', 'Empecemos por la idea: subir o bajar es **multiplicar** por un factor.', { dib: sube, v: { f: 100 }, alto: 150 }, [
      ['El precio de antes es el 100 %.', {}, '$100\\,\\%$'],
      ['Sube 30 %: queda el 130 %, o 1.3 veces.', { f: 130 }, '$1 + 0.3 = 1.3$'],
      ['Baja 30 %: queda el 70 %, o 0.7 veces.', { f: 70 }, '$1 - 0.3 = 0.7$'],
      ['Lo que se paga es lo que queda, no lo que se quita.', {}, '$0.7 \\cdot \\text{precio}$'],
    ], 'Subir p %: $\\cdot (1 + \\tfrac{p}{100})$. Bajar p %: $\\cdot (1 - \\tfrac{p}{100})$.'),
    xpMueve('Pon el nuevo valor de 100 después de **bajar 15 %**.', 230, { f: 100 }, [xpRegla('f', 50, 150, 'de cada 100', 5)], { f: 85 }, sube, 'Queda el 85 %: factor $0.85$.', { lee: v => `$\\cdot ${v.f / 100}$` })],
    ['Cuánto cambió', xpMira('dibujo', 'Segunda idea: el cambio se compara con lo **de antes**.', { dib: (v, K) => XM.barra(K, 40, [[v.a, K.sig(v.a), 'fa']], { h: 34, T: 100 }) + XM.barra(K, 90, [[v.b, K.sig(v.b), 'fg']], { h: 34, T: 100 }), v: { a: 50, b: 50 }, alto: 140 }, [
      ['Un club pasó de 50 socios…', {}],
      ['…a 70. Subió 20.', { b: 70 }, '$70 - 50 = 20$'],
      ['De los 50 que había, 20 es el 40 %.', {}, '$\\tfrac{20}{50} = 40\\,\\%$'],
      ['Si vuelve de 70 a 50, baja 20 de 70: menos del 29 %.', { a: 70, b: 50 }, '$\\tfrac{20}{70} \\approx 28.6\\,\\%$'],
    ], 'Cambio porcentual: $\\tfrac{\\text{nuevo} - \\text{viejo}}{\\text{viejo}}$.'),
    xpFila('De 80 a 92. Pon lo que subió y el porcentaje.', ['subió', 'por ciento'], ['12', '15 %'], ['12 %', '13 %', '172'], 'Compara con el 80.', '$\\tfrac{12}{80} = 0.15$.')],
    ['Volver al precio', xpMira('dibujo', 'Tercera idea: para volver atrás se **divide** entre el factor.', { dib: vVuelta, v: { e: 0 }, alto: 200 }, [
      ['Con 20 % de rebaja un libro quedó en 48 mil.', { e: 1 }, '$x \\cdot 0.8 = 48$'],
      ['48 es el 80 %, no el 100 %.', { e: 2 }, '$x = 48 \\div 0.8$'],
      ['Antes del descuento valía 60.', { e: 3 }, '$60$'],
      ['Sumarle el 20 % a 48 da 57.6: no es lo mismo.', { e: 4 }, '$48 \\cdot 1.2 = 57.6$'],
    ], 'El precio anterior es el nuevo dividido entre el factor.'),
    xpFila('Tras subir 25 %, un arriendo quedó en 900 mil. Pon el factor y el valor de antes.', ['factor', 'antes'], ['1.25', '720'], ['0.75', '675', '0.25'], '900 es el 125 %.', '$900 \\div 1.25 = 720$.')],
    ['Ahora sí, un problema', xpFila('Una silla de 160 mil baja 35 %. Pon el factor y lo que se paga.', ['factor', 'se paga'], ['0.65', '104'], ['0.35', '56', '125'], 'Queda el 65 %.', '$160 \\cdot 0.65 = 104$.')],
  ], 'Un cambio es un factor; volver es dividir; comparar, con lo de antes.');

  // ---------------------------------------------------------------------------------------------------------- alg-13d
  const casc = (v, K) => [100, 100 * v.f, 100 * v.f * v.g].map((x, i) => K.r(40 + i * 95, 160 - x * 0.75, 70, x * 0.75, ['fa', 'fg', 'ff'][i]) + K.t(75 + i * 95, 152 - x * 0.75, K.sig(Math.round(x * 10) / 10), 'b')).join('');
  xpLec('alg-13d', [
    ['Los factores se multiplican', xpMira('dibujo', 'Empecemos por la idea: cambios seguidos **se multiplican**, no se suman.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['El precio empieza en 100.', {}, '$100 \\text{ al principio}$'],
      ['Baja 20 %: quedan 80.', { f: 0.8 }, '$100 \\cdot 0.8 = 80$'],
      ['Baja otro 50 %, pero de 80: quedan 40.', { g: 0.5 }, '$80 \\cdot 0.5 = 40$'],
      ['En total bajó 60 %, no 70 %.', {}, '$0.8 \\cdot 0.5 = 0.4$'],
    ], 'Factor total = producto de los factores.'),
    xpMueve('El primero sube 20 % (120). Mueve el segundo hasta que termine en **90**.', 250, { f: 1.2, g: 1.5 }, [xpRegla('g', 0.5, 1.5, 'segundo factor', 0.25)], { g: 0.75 }, casc, '$1.2 \\cdot 0.75 = 0.9$.', { lee: v => `$1.2 \\cdot ${v.g} = ${Math.round(120 * v.g) / 100}$` })],
    ['Subir y bajar lo mismo', xpMira('dibujo', 'Segunda idea: subir p % y bajar p % **no** deja igual.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['Sube 30 %: de 100 a 130.', { f: 1.3 }, '$\\cdot 1.3$'],
      ['Baja 30 %, pero de 130: son 39.', { g: 0.7 }, '$\\cdot 0.7$'],
      ['Queda 91: se perdió 9 %.', {}, '$1.3 \\cdot 0.7 = 0.91$'],
      ['El orden no importa: multiplicar es conmutativo.', { f: 0.7, g: 1.3 }, '$0.7 \\cdot 1.3 = 0.91$'],
    ], '$(1 + r)(1 - r) = 1 - r^2$: siempre menos de 1.'),
    xpFila('Sube 10 % y luego baja 10 %. Pon el factor total y el cambio.', ['factor', 'cambio'], ['0.99', '−1 %'], ['1', '0 %', '1.01'], '$1.1 \\cdot 0.9$.', 'Se pierde el 1 %.')],
    ['Repetir el mismo cambio', xpMira('dibujo', 'Tercera idea: el mismo cambio muchas veces es una **potencia**.', { dib: (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => K.r(22 + i * 50, 170 - 20 * 1.5 ** i, 40, 20 * 1.5 ** i, 'fa') + K.t(42 + i * 50, 162 - 20 * 1.5 ** i, K.sig(Math.round(20 * 1.5 ** i)), 's')).join(''), v: { n: 0 }, alto: 180 }, [
      ['20 abejas; cada mes hay 50 % más.', {}, '$20 \\text{ abejas}$'],
      ['Un mes: por 1.5.', { n: 1 }, '$20 \\cdot 1.5$'],
      ['Dos meses: por 1.5 otra vez.', { n: 2 }, '$20 \\cdot 1.5^2$'],
      ['A los cuatro meses ya pasan de 100.', { n: 4 }, '$20 \\cdot 1.5^4 \\approx 101$'],
    ], 'n veces el factor f: $\\cdot f^n$.'),
    xpFila('Un valor baja a la mitad tres veces. Pon el factor total y la baja en por ciento.', ['factor', 'baja'], ['1/8', '87.5 %'], ['1/6', '150 %', '12.5 %'], 'Un medio por un medio por un medio.', '$\\tfrac18 = 12.5\\,\\%$ queda.')],
    ['Ahora sí, un problema', xpFila('«20 % de descuento más otro 25 %». De 100, ¿cuánto se paga y de cuánto fue el descuento?', ['se paga', 'descuento'], ['60', '40 %'], ['55', '45 %', '80'], '$0.8 \\cdot 0.75$.', 'No es 45 %: el segundo se toma sobre 80.')],
  ], 'Cambios en cadena: multiplica factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-21a
  const torre = (v, K) => { const b = v.b, e = Math.round(v.e), N = Math.round(b ** e); const c = N > 32 ? 16 : Math.max(1, Math.round(Math.sqrt(N))), u = N > 32 ? 13 : 24; return Array.from({ length: Math.min(N, 130) }, (_, i) => K.r(170 - c * u / 2 + (i % c) * u, 40 + Math.floor(i / c) * u, u - 2, u - 2, 'fa', 2)).join('') + K.t(170, 26, `${b}${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][e]} = ${N}`, 'b ta'); };
  // Cada escalón divide entre 5: del cuadrado de 25 a la veinticincoava parte.
  const vBaja = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 10;
    const celdas = (x, y, a, b, u, tono) => { let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += K.r(x + i * u, y + j * u, u - 1, u - 1, tono, 1); return s; };
    const parte = (x, y, n) => { let s = K.r(x, y, 40, 40, 'fc', 3); if (n === 5) { s += K.r(x, y, 8, 40, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls'); } else { s += K.r(x, y, 8, 8, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls') + K.l(x, y + 8 * i, x + 40, y + 8 * i, 'ls'); } return s; };
    const dib = [celdas(8, 40, 5, 5, U, 'fa'), celdas(76, 62, 5, 1, U, 'fa'), celdas(162, 88, 1, 1, U, 'fa'), parte(212, 96, 5), parte(284, 124, 25)];
    const rot = [['5²', '25', 33], ['5¹', '5', 101], ['5⁰', '1', 167], ['5⁻¹', '1/5', 232], ['5⁻²', '1/25', 304]];
    let h = K.f(c(v.n - 2), K.l(171, 88, 212, 96, 'lm d') + K.l(171, 97, 212, 136, 'lm d') + K.t(268, 84, 'la celda 1, con lupa', 's tm'));
    rot.forEach(([e, val, x], k) => {
      h += K.f(c(v.n - k + 1), dib[k] + K.t(x, 184, e, k > 2 ? 'tg' : 'ta') + K.t(x, 204, `= ${val}`, 's'));
      if (k) h += K.f(c(v.n - k + 1), VV.chip((x + rot[k - 1][2]) / 2, 20 + k * 6, '÷5', 'fc', 'tm'));
    });
    return h + K.f(v.f, K.t(170, 226, 'a⁻ⁿ = 1/aⁿ: invierte, no es negativo', 'tg'));
  };
  xpLec('alg-21a', [
    ['Multiplicar repetido', xpMira('dibujo', 'Empecemos por la idea: una **potencia** cuenta factores iguales.', { dib: torre, v: { b: 3, e: 1 }, alto: 190 }, [
      ['Empecemos con un solo factor: el 3.', {}, '$3^1 = 3$'],
      ['Dos factores de 3.', { e: 2 }, '$3^2 = 3 \\cdot 3 = 9$'],
      ['Tres factores: 27, no 9.', { e: 3 }, '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$'],
      ['La base se repite; el exponente dice cuántas veces.', {}, '$a^n$'],
      ['Bajar un exponente divide entre 3. Por eso a la cero da 1.', { e: 0 }, '$3^0 = 1$'],
    ], '$a^n$: n factores iguales a a. Y $a^0 = 1$ si $a \\neq 0$.'),
    xpMueve('¿Qué exponente hace que 2 llegue a **64**?', 240, { b: 2, e: 1 }, [xpRegla('e', 0, 6, 'exponente')], { e: 6 }, torre, '$2^6 = 64$.', { lee: v => `$2^{${v.e}}$` })],
    ['El signo', xpMira('dibujo', 'Segunda idea: con base negativa manda la **cantidad** de factores.', { dib: (v, K) => { const e = Math.round(v.e); return Array.from({ length: e }, (_, i) => K.c(50 + i * 50, 60, 20, 'ff') + K.t(50 + i * 50, 66, v.q > 0.5 ? '2' : '−2', 'b')).join('') + K.t(170, 130, v.q > 0.5 ? '−(2 · 2 · 2 · 2) = −16' : e % 2 ? 'sobra uno: negativo' : 'en parejas: positivo', 'ta'); }, v: { e: 1, q: 0 }, alto: 150 }, [
      ['Un factor −2: negativo.', {}, '$(-2)^1 = -2$'],
      ['Dos: una pareja da positivo.', { e: 2 }, '$(-2)^2 = 4$'],
      ['Con tres factores sobra uno.', { e: 3 }, '$(-2)^3 = -8$'],
      ['Con cuatro hay dos parejas.', { e: 4 }, '$(-2)^4 = 16$'],
      ['Sin paréntesis, el menos no entra en la potencia.', { q: 1 }, '$-2^4 = -16$'],
    ], 'Exponente par: positivo; impar: negativo. Sin paréntesis el signo queda afuera.'),
    xpFila('Pon cada resultado.', ['(−3)²', '−3²', '(−1)⁷'], ['9', '−9', '−1'], ['1', '6', '−6'], '¿El menos está dentro del paréntesis? ¿Cuántos factores hay?', 'El paréntesis mete el signo.')],
    ['Exponentes negativos', xpMira('dibujo', 'Tercera idea: bajar más allá de cero **divide**.', { dib: vBaja, v: { n: 0, f: 0 }, alto: 232 }, [
      ['Cada escalón divide entre 5.', { n: 1 }, '$25 \\div 5 = 5$'],
      ['El siguiente es 1.', { n: 2 }, '$5^0 = 1$'],
      ['Uno más: un quinto.', { n: 3 }, '$5^{-1} = \\tfrac15$'],
      ['Y otro: uno sobre 25.', { n: 4 }, '$5^{-2} = \\tfrac{1}{25}$'],
      ['El exponente negativo no hace negativo: invierte.', { f: 1 }, '$a^{-n} = \\tfrac{1}{a^n}$'],
    ], '$a^{-n} = \\tfrac{1}{a^n}$: invierte, no cambia el signo.'),
    xpFila('Pon cada resultado.', ['2⁻³', '10⁻²', '(1/4)⁻¹'], ['1/8', '1/100', '4'], ['−8', '−4', '1/6'], 'El negativo voltea la fracción.', 'Invertir: $\\tfrac18$, $\\tfrac1{100}$ y 4.')],
    ['Ahora sí, un problema', xpMueve('Una hoja se corta en 3 y cada pedazo otra vez en 3. ¿Cuántas rondas para tener **81** pedazos?', 240, { b: 3, e: 0 }, [xpRegla('e', 0, 4, 'rondas')], { e: 4 }, torre, '$3^4 = 81$.', { lee: v => `$3^{${v.e}}$` })],
  ], 'El exponente cuenta factores; el cero da 1 y el negativo invierte.');

  // ---------------------------------------------------------------------------------------------------------- alg-21b
  const fac = (K, x, y, n, t, c) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + i * 30, y, 26, 26, c, 5) + K.t(x + 13 + i * 30, y + 19, t, 's')).join('');
  // Paquetes de factores: el exponente de afuera repite el paquete.
  const vPaq = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const ficha = (x, y, s, tono) => K.r(x - 15, y - 15, 30, 30, tono, 8) + K.t(x, y + 5, s);
    let xs = '';
    for (let f = 0; f < 3; f++) {
      const op = f ? c(v.e * 1.5) : 1, y = 44 + f * 46;
      xs += K.f(op, K.f(c(2 - v.e), `<rect class="xf fn d" x="78" y="${y - 21}" width="184" height="42" rx="12"/>`) + [0, 1, 2, 3].map(i => ficha(107 + i * 42, y, 'x', 'fa')).join(''));
    }
    const llave = K.f(c(v.e) * c((1.6 - v.e) * 2), K.pl([[272, 26], [282, 26], [282, 154], [272, 154]], 'lg') + K.t(290, 95, '× 3', 'tg', 'start'));
      let h = K.f(c((2.5 - v.e) * 2), llave + xs + K.t(170, 190, v.e < 0.5 ? 'x⁴: cuatro factores' : v.e < 1.5 ? '(x⁴)³: tres paquetes' : '3 · 4 = 12 factores', 'b ta')) + K.f(ver(2), `<rect class="xf fn" x="70" y="16" width="200" height="148" rx="16" style="stroke:var(--gold)"/>`);
    let ab = '';
    for (let i = 0; i < 6; i++) { const esA = i % 2 === 0, k = Math.floor(i / 2), x = K.lerp(62 + i * 43, esA ? 62 + k * 38 : 202 + k * 38, v.q); ab += ficha(x, 88, esA ? 'a' : 'b', esA ? 'fa' : 'fg'); }
    h += K.f(ver(3), ab + K.t(170, 40, '(ab)³', 'b') + K.t(170, 150, v.q > 0.5 ? 'a³ · b³' : 'ab · ab · ab', 'b ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.r(100, 30, 90, 90, 'fa', 2) + K.r(190, 120, 50, 50, 'fa', 2) + K.r(190, 30, 50, 90, 'ff', 2) + K.r(100, 120, 90, 50, 'ff', 2) +
      K.t(145, 80, 'a²') + K.t(215, 150, 'b²') + K.t(215, 80, 'ab', 'tf') + K.t(145, 150, 'ab', 'tf') + K.t(170, 194, '(a + b)² tiene dos piezas más', 'tf'));
  };
  // La coma salta: cada puesto es una potencia de 10.
  const vComa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const cifras = (l, x0) => l.map((d, i) => K.r(x0 + i * 40 - 16, 52, 32, 44, 'fc', 8) + K.t(x0 + i * 40, 82, d, 'b')).join('');
    let h = '';
    const x45 = 270 - 40 * v.p;
    h += K.f(ver(0), cifras(['4', '5', '0', '0', '0'], 90) + K.c(x45, 98, 6, 'fG') + Array.from({ length: Math.floor(v.p + 0.01) }, (_, k) => K.arc(250 - 40 * k, 108, 20, 360, 180, 'lg')).join('') +
      K.t(170, 164, v.p > 3.5 ? '4.5 · 10⁴' : '45 000', 'B ta') + K.f(c(v.p - 3), K.t(170, 188, '4 puestos a la izquierda', 's tm')));
    h += K.f(ver(1), cifras(['0', '0', '5'], 130) + K.c(150 + 40 * v.q, 98, 6, 'fG') + Array.from({ length: Math.floor(v.q + 0.01) }, (_, k) => K.arc(170 + 40 * k, 108, 20, 180, 360, 'lg')).join('') +
      K.t(170, 164, v.q > 1.5 ? '5 · 10⁻²' : '0.05', 'B ta') + K.f(c(v.q - 1), K.t(170, 188, '2 puestos a la derecha', 's tm')));
    let dieces = '';
    for (let i = 0; i < 8; i++) dieces += VV.bola(58 + i * 32 + (i > 2 ? 0 : -14 * (1 - v.r)) + (i > 2 ? 14 * (1 - v.r) : 0), 96, 13, i < 3 ? 'fa' : 'fg', '10');
    return h + K.f(c((v.e - 1.5) * 2), dieces + K.t(170, 46, '(2 · 10³)(4 · 10⁵)', 'b') + K.t(84, 134, '3 dieces', 's ta') + K.t(228, 134, '5 dieces', 's tg') + K.t(170, 176, '8 · 10⁸', 'B'));
  };
  xpLec('alg-21b', [
    ['Juntar y quitar', xpMira('dibujo', 'Empecemos por la idea: las leyes solo **cuentan factores**.', { dib: (v, K) => fac(K, 40, 40, v.a, 'x', 'fa') + fac(K, 40 + v.a * 30 + 6 * v.s, 40, v.b, 'x', 'fg') + K.f(v.d, K.l(30, 80, 300, 80) + fac(K, 40, 90, v.c, 'x', 'ff')), v: { a: 3, b: 2, s: 5, d: 0, c: 2 }, alto: 130 }, [
      ['Tres factores de x y otros dos.', {}, '$x^3 \\cdot x^2$'],
      ['Juntos son cinco: los exponentes se suman.', { s: 0 }, '$x^{3+2} = x^5$'],
      ['Si abajo hay dos, se cancelan dos de arriba.', { d: 1 }, '$\\tfrac{x^5}{x^2}$'],
      ['Quedan tres: los exponentes se restan.', { b: 0, c: 0 }, '$x^{5-2} = x^3$'],
    ], '$x^m x^n = x^{m+n}$ y $\\tfrac{x^m}{x^n} = x^{m-n}$.'),
    xpFila('Pon cada exponente.', ['x⁴ · x³', 'x⁹ ÷ x²', 'x ÷ x⁴'], ['7', '7', '−3'], ['12', '4', '11'], 'Suma al multiplicar y resta al dividir. x es x a la 1.', '$4+3$, $9-2$ y $1-4$.')],
    ['Potencia de potencia', xpMira('dibujo', 'Segunda idea: repetir un paquete **multiplica** exponentes.', { dib: vPaq, v: { e: 0, q: 0 }, alto: 204 }, [
      ['Un paquete de cuatro x.', {}, '$x^4 = x \\cdot x \\cdot x \\cdot x$'],
      ['El cubo son tres paquetes.', { e: 1 }, '$(x^4)^3$'],
      ['Tres por cuatro: doce factores.', { e: 2 }, '$x^{4 \\cdot 3} = x^{12}$'],
      ['El exponente entra a cada factor de un producto.', { e: 3, q: 1 }, '$(ab)^n = a^n b^n$'],
      ['Pero no a una suma.', { e: 4 }, '$(a + b)^2 \\neq a^2 + b^2$'],
    ], '$(x^m)^n = x^{mn}$ y $(ab)^n = a^n b^n$.'),
    xpFila('$(2x^3)^4$: pon el número y el exponente.', ['número', 'exponente'], ['16', '12'], ['8', '7', '2'], 'El 4 entra al 2 y a la x.', '$2^4 x^{12} = 16x^{12}$.')],
    ['Notación científica', xpMira('dibujo', 'Tercera idea: el 10 elevado **corre la coma**.', { dib: vComa, v: { e: 0, p: 0, q: 0, r: 0 }, alto: 200 }, [
      ['Este es un número grande.', {}, '$45\\,000$'],
      ['La coma corre cuatro puestos a la izquierda.', { p: 4 }, '$4.5 \\cdot 10^4$'],
      ['Uno pequeño la corre a la derecha: exponente negativo.', { e: 1, q: 2 }, '$5 \\cdot 10^{-2}$'],
      ['Al multiplicar, se suman los exponentes del 10.', { e: 2, r: 1 }, '$8 \\cdot 10^8$'],
    ], 'El exponente del 10 dice cuántos puestos corre la coma.'),
    xpFila('Pon el exponente del 10.', ['7 200 000', '0.00006', '(3·10⁴)(2·10⁻⁷)'], ['6', '−5', '−3'], ['5', '−4', '−28'], 'Cuenta los puestos hasta dejar una sola cifra antes de la coma.', '$7.2 \\cdot 10^6$, $6 \\cdot 10^{-5}$ y $6 \\cdot 10^{-3}$.')],
    ['Ahora sí, un problema', xpFila('Un cubo tiene arista $3a^2$. Su volumen es $(3a^2)^3$: pon el número y el exponente.', ['número', 'exponente'], ['27', '6'], ['9', '5', '8'], 'Tres veces el paquete.', '$27a^6$.')],
  ], 'Juntar suma, quitar resta, repetir multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-22a
  const cuad = (v, K) => { const s = v.s * 20; return XM.reja(K, 90, 14, v.s, v.s, 20) + K.t(90 + s / 2, 30 + s, `lado ${K.sig(v.s)}`, 's') + K.t(300, 60, `área ${K.sig(v.s * v.s)}`, 'ta', 'end'); };
  // Medio exponente es el lado del cuadrado.
  const vMedio = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), X = t => 50 + 240 * t;
    let h = K.l(X(0), 50, X(1), 50, 'lm') + [0, 1].map(t => K.l(X(t), 44, X(t), 56) + K.t(X(t), 72, `x^${t}`.replace('x^0', '1').replace('x^1', 'x'), 's tm')).join('');
    h = K.f(c((2.6 - v.e) * 2), h);
    h += K.f(c(v.e) * c((2.6 - v.e) * 2), `<path class="xl la gr" d="M${X(0)} 50 Q${X(0.25)} 8 ${X(0.5)} 50"/><path class="xl lg gr" d="M${X(0.5)} 50 Q${X(0.75)} 8 ${X(1)} 50"/>` + K.c(X(0.5), 50, 5, 'fA') + K.t(X(0.25), 20, '½', 'b ta') + K.t(X(0.75), 20, '½', 'b tg'));
    h += K.f(c(v.e - 1) * c((2.6 - v.e) * 2), K.r(115, 90, 110, 110, 'fa', 4) + K.t(170, 150, 'área x', 'b') + K.l(115, 210, 225, 210, 'lg gr') + K.t(170, 228, 'lado x^½ = √x', 'tg'));
    let n = ''; for (let i = 0; i < 3; i++) n += K.r(40 + i * 88, 100, 84, 40, i < 2 ? 'fa' : 'fc', 6);
    h += K.f(ver(3), n + K.t(170, 66, 'x^(m/n)', 'B ta') + K.t(170, 168, 'abajo: la raíz, en 3 partes', 's tm') + K.t(170, 190, 'arriba: la potencia, 2 de ellas', 's ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.caja([110, 178], 40, 2, 2, 2, 'fa') + K.t(250, 100, 'volumen 8', '', 'start') + K.t(250, 130, 'arista 2', 'tg', 'start') + K.t(250, 160, 'cara 4', 'b ta', 'start') + K.t(170, 222, '8^(⅔) = 2² = 4', 'b'));
  };
  // En un producto la raíz se reparte; en una suma, no: el atajo es la hipotenusa.
  const vEntra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    let cu = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cu += K.r(108 + i * 62, 30 + j * 62, 60, 60, (i + j) % 2 ? 'fg' : 'fa', 4) + K.t(138 + i * 62, 65 + j * 62, '25', 's');
    let h = K.f(c((1.5 - v.e) * 2), cu + K.cota(108, 164, 230, 164, 'lado 10 = 2 · 5', 'ta') + K.t(170, 204, '√(4 · 25) = √4 · √25', 'b'));
    const A = [90, 150], B = [210, 150], C = [210, 60];   // catetos 4 (abajo) y 3 (lado)
    h += K.f(c((v.e - 1.5) * 2) * c((3.5 - v.e) * 2), K.p([A, B, C], 'fa') + K.t(150, 170, '√16 = 4', 's tg') + K.t(220, 110, '√9 = 3', 's tg', 'start') + K.l(A[0], A[1], C[0], C[1], 'la gr') + K.t(132, 94, '5', 'B ta') +
      K.t(170, 30, '√(9 + 16) = √25 = 5', 'b') + K.f(c(v.e - 2), K.pl([A, B, C], 'lf gr d') + K.t(170, 200, 'por los lados son 7: no es igual', 'tf')));
    let q = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += K.r(116 + i * 36, 36 + j * 36, 34, 34, i < 2 && j > 0 ? 'fa' : 'fc', 3);
    return h + K.f(c((v.e - 3.5) * 2), q + K.cota(116, 150, 186, 150, '⅔', 'ta') + K.t(170, 190, '√(4/9) = √4 / √9 = ⅔', 'b') + K.t(170, 214, 'con una resta tampoco se reparte', 's tm'));
  };
  xpLec('alg-22a', [
    ['Deshacer la potencia', xpMira('dibujo', 'Empecemos por la idea: la **raíz** pregunta por el lado.', { dib: cuad, v: { s: 2 }, alto: 190 }, [
      ['Un cuadrado de lado 2 tiene área 4.', {}, '$2^2 = 4$'],
      ['Con área 25, el lado es 5.', { s: 5 }, '$\\sqrt{25} = 5$'],
      ['La raíz cúbica pregunta por la arista de un cubo.', {}, '$\\sqrt[3]{27} = 3$'],
      ['El cuadrado borra el signo: raíz de x² es |x|.', {}, '$\\sqrt{x^2} = |x|$'],
      ['De un negativo no hay raíz cuadrada real; cúbica sí.', {}, '$\\sqrt[3]{-8} = -2$'],
    ], '$\\sqrt[n]{a} = b$ si $b^n = a$ (con índice par, $b \\ge 0$).'),
    xpMueve('Halla $\\sqrt{49}$: mueve el lado.', 250, { s: 3 }, [xpRegla('s', 1, 8, 'lado')], { s: 7 }, cuad, '$7^2 = 49$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
    ['El exponente fracción', xpMira('dibujo', 'Segunda idea: la raíz es un **exponente partido**.', { dib: vMedio, v: { e: 0 }, alto: 236 }, [
      ['¿Qué exponente, sumado consigo mismo, da 1? Un medio.', { e: 1 }, '$x^{1/2} \\cdot x^{1/2} = x$'],
      ['Por eso elevar a un medio es sacar raíz cuadrada.', { e: 2 }, '$x^{1/2} = \\sqrt{x}$'],
      ['Abajo va el índice; arriba, la potencia.', { e: 3 }, '$x^{m/n} = \\sqrt[n]{x^m}$'],
      ['Ocho a los dos tercios: raíz cúbica y luego al cuadrado.', { e: 4 }, '$8^{2/3} = 2^2 = 4$'],
    ], '$x^{m/n} = \\sqrt[n]{x^m}$: abajo el índice.'),
    xpFila('Pon cada resultado.', ['81^½', '27^⅔', '16^¾'], ['9', '9', '8'], ['40', '18', '12'], 'Primero la raíz que dice abajo; luego la potencia.', '$9$, $3^2 = 9$ y $2^3 = 8$.')],
    ['La raíz de un producto', xpMira('dibujo', 'Tercera idea: la raíz **entra en productos**, no en sumas.', { dib: vEntra, v: { e: 0 }, alto: 222 }, [
      ['Raíz de 4 por 25: se puede separar.', { e: 1 }, '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$'],
      ['Con una suma, primero se suma.', { e: 2 }, '$\\sqrt{9 + 16} = 5$'],
      ['Separarla daría 7: no es igual.', { e: 3 }, '$\\sqrt{9} + \\sqrt{16} = 7$'],
      ['Lo mismo con cocientes: sí; con restas: no.', { e: 4 }, '$\\sqrt{\\tfrac{a}{b}} = \\tfrac{\\sqrt a}{\\sqrt b}$'],
    ], 'La raíz se reparte en productos y cocientes, nunca en sumas.'),
    xpFila('Pon cada resultado.', ['√(36 · 4)', '√(100/25)', '√(64 + 36)'], ['12', '2', '10'], ['14', '4', '20'], 'Solo la última no se separa.', '$6 \\cdot 2$, $10 \\div 5$ y $\\sqrt{100}$.')],
    ['Ahora sí, un problema', xpMueve('Un mosaico cuadrado usa **36** baldosas. ¿Cuántas van en cada lado?', 250, { s: 2 }, [xpRegla('s', 1, 8, 'por lado')], { s: 6 }, cuad, '$\\sqrt{36} = 6$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
  ], 'La raíz deshace la potencia y es un exponente fraccionario.');

  // ---------------------------------------------------------------------------------------------------------- alg-22b
  const sacar = (v, K) => XM.pasos(K, v, v.l || [], 44, 38);
  // Del techo de la raíz sale uno por cada grupo completo.
  const vSale = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), cubo = c((v.e - 2.5) * 2), techo = x => `<path class="xl gr" d="M${x} 96 L${x + 10} 92 L${x + 22} 122 L${x + 40} 48 L318 48"/>`;
    const bola = (x, y, s, t) => VV.bola(x, y, 19, t, s);
    let h = techo(80) + K.f(cubo, K.t(78, 68, '3', 'tg'));
    let a = K.f(c(1 - 3 * v.e), bola(200, 88, '50', 'fa'));
    a += K.f(c(v.e), bola(164, 88, '2', 'fc') + [0, 1].map(i => K.f(i ? 1 - v.p * 1.2 : 1, bola(K.lerp(214 + i * 48, 44, v.p), 88, '5', 'fg'))).join(''));
    h += K.f(1 - cubo, a + K.f(c(v.p * 2 - 1), K.t(44, 130, 'pareja', 's tg')) + K.f(c(v.e - 1), K.t(170, 168, '√50 = 5√2', 'B ta')));
    let b = bola(150, 88, '2', 'fc') + [0, 1, 2].map(i => K.f(i ? 1 - v.r * 1.2 : 1, bola(K.lerp(194 + i * 44, 38, v.r), 88, '3', 'fg'))).join('');
    return h + K.f(cubo, b + K.f(c(v.r * 2 - 1), K.t(40, 130, 'trío', 's tg') + K.t(170, 168, '∛54 = 3 · ∛2', 'B ta')));
  };
  // Raíces iguales por dentro son barras del mismo pedazo.
  const vJunta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 30, R = Math.sqrt(3) * U, ver = c((3.6 - v.e) * 2);
    const trozos = (x, y, n, tono) => Array.from({ length: n }, (_, i) => K.r(x + i * R, y, R - 2, 30, tono, 5) + K.t(x + i * R + R / 2, y + 20, '√3', 's')).join('');
    const x2 = K.lerp(20, 20 + 2 * R, v.q), y2 = K.lerp(104, 48, v.q);
    let h = K.f(c(2 - v.e), K.r(20, 48, 2 * R - 2, 30, 'fa', 5) + K.t(20 + R, 68, '√12') + K.r(20, 104, 3 * R - 2, 30, 'fg', 5) + K.t(20 + 1.5 * R, 124, '√27'));
    h += K.f(c(v.e - 1) * ver, trozos(20, 48, 2, 'fa') + trozos(x2, y2, 3, 'fg') + K.t(170, 172, v.q > 0.5 ? '5√3' : '2√3 + 3√3', 'B ta'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(20, 40, 1.414 * U * 1.6, 28, 'fa', 5) + K.t(20 + 1.13 * U, 59, '√2', 's') + K.r(20 + 2.263 * U, 40, 1.732 * U * 1.6, 28, 'fg', 5) + K.t(20 + 3.65 * U, 59, '√3', 's') +
      K.r(20, 100, 2.236 * U * 1.6, 28, 'ff', 5) + K.t(20 + 1.79 * U, 119, '√5', 's') + K.l(20 + 5.034 * U, 30, 20 + 5.034 * U, 140, 'lm d') + K.t(170, 172, '√2 + √3 ≠ √5', 'b tf'));
  };
  // Multiplicar por el conjugado: del cuadrado de área 5 se quita el de área 4.
  const vConj = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 56, A = Math.sqrt(5) * U, B = 2 * U, d = A - B, x0 = 70, y0 = 40;
    let h = K.f(c(v.e) * c((1.6 - v.e) * 2), Array.from({ length: 2 }, (_, i) => K.r(36 + i * 104, 74, 102, 36, 'fa', 6) + K.t(87 + i * 104, 98, '√3')).join('') + K.cota(36, 128, 244, 128, '6 ÷ √3 = 2√3', 'ta') + K.t(170, 44, 'arriba y abajo por √3', 's tm'));
    const q = c(v.q);
    let fig = K.f(1 - q, `<rect class="xf fn d" x="${x0}" y="${y0}" width="${K.n(A)}" height="${K.n(A)}" rx="2"/>`) + K.f(1 - q, K.r(x0, y0 + d, B, B, 'fc', 2) + K.t(x0 + B / 2, y0 + d + B / 2, 'quitar 4', 's tm'));
    const L = K.lerp;
    fig += K.r(L(x0, 50, q), L(y0, 190, q), A, d + 3, 'fa', 1) + K.r(L(x0 + B, 50 + A, q), L(y0 + d + 3, 190, q), L(d, B, q), L(B - 3, d + 3, q), 'fg', 1);
    h += K.f(c(v.e - 1) * c((3.6 - v.e) * 2), fig + K.f(1 - q, K.t(170, 24, 'de un área 5…', 's ta')) + K.f(q, K.t(170, 160, '(√5 − 2)(√5 + 2)', 'b') + K.t(170, 222, 'área 5 − 4 = 1', 'tg')));
    return h + K.f(c((v.e - 3.4) * 2), K.r(60, 70, 220, 34, 'fg', 8) + K.t(170, 92, '√5 + 2') + K.l(50, 118, 290, 118, 'gr') + K.r(60, 132, 220, 34, 'fg', 8) + K.t(170, 154, '√5 + 2') + K.t(170, 204, '= 1: el valor no cambia', 'b ta'));
  };
  xpLec('alg-22b', [
    ['Sacar del radical', xpMira('dibujo', 'Empecemos por la idea: de una raíz cuadrada sale **uno por cada pareja**.', { dib: vSale, v: { e: 0, p: 0, r: 0 }, alto: 184 }, [
      ['Se parte 50 en factores primos.', { e: 1 }, '$50 = 2 \\cdot 5 \\cdot 5$'],
      ['Los dos cincos hacen pareja: sale uno.', { p: 1 }, '$\\sqrt{5 \\cdot 5} = 5$'],
      ['El 2 no tiene pareja: se queda.', { e: 2 }, '$5\\sqrt2$'],
      ['En la raíz cúbica salen de a tríos.', { e: 3, r: 1 }, '$\\sqrt[3]{54} = 3\\sqrt[3]{2}$'],
    ], 'Índice n: sale uno por cada grupo de n factores iguales.'),
    xpFila('$\\sqrt{72}$ simplificada al máximo: pon lo que sale y lo que queda.', ['afuera', 'adentro'], ['6', '2'], ['3', '8', '9'], '72 es 36 por 2.', '$\\sqrt{72} = 6\\sqrt2$.')],
    ['Sumar raíces', xpMira('dibujo', 'Segunda idea: solo se suman raíces **iguales por dentro**.', { dib: vJunta, v: { e: 1, q: 0 }, alto: 188 }, [
      ['Parecen distintas. Simplifiquemos cada una.', {}, '$\\sqrt{12} + \\sqrt{27}$'],
      ['Las dos traen raíz de tres.', { e: 2 }, '$2\\sqrt3 + 3\\sqrt3$'],
      ['Dos y tres de lo mismo: cinco.', { e: 3, q: 1 }, '$5\\sqrt3$'],
      ['Raíz de 2 más raíz de 3 no se junta.', { e: 4 }, '$\\sqrt2 + \\sqrt3 \\neq \\sqrt5$'],
    ], 'Simplifica y suma los de la misma raíz.'),
    xpFila('$\\sqrt{8} + \\sqrt{18}$: simplifica cada una y suma.', ['√8', '√18', 'suma'], ['2√2', '3√2', '5√2'], ['√26', '6√2', '4√2'], '8 es 4 por 2; 18 es 9 por 2.', 'Cinco de $\\sqrt2$.')],
    ['Racionalizar', xpMira('dibujo', 'Tercera idea: se multiplica por **un uno bien escogido** para limpiar el denominador.', { dib: vConj, v: { e: 0, q: 0 }, alto: 232 }, [
      ['Con una sola raíz, por ella misma.', { e: 1 }, '$\\tfrac{6}{\\sqrt3} = 2\\sqrt3$'],
      ['Con una resta, por su conjugado: la misma con más.', { e: 2 }, '$(a - b)(a + b) = a^2 - b^2$'],
      ['Los cuadrados borran la raíz.', { e: 3, q: 1 }, '$5 - 4 = 1$'],
      ['El valor no cambió: se multiplicó por 1.', { e: 4 }, '$\\tfrac{\\sqrt5 + 2}{\\sqrt5 + 2} = 1$'],
    ], 'Una raíz: por ella. Suma o resta: por el conjugado.'),
    xpFila('$\\tfrac{4}{\\sqrt7 - \\sqrt3}$: pon el denominador que queda y el resultado.', ['abajo', 'resultado'], ['4', '√7 + √3'], ['10', '√7 − √3', '16'], 'Por el conjugado: $7 - 3$.', 'El 4 se cancela.')],
    ['Ahora sí, un problema', xpFila('Un lote cuadrado mide 80 m². Pon su lado simplificado y su perímetro.', ['lado', 'perímetro'], ['4√5', '16√5'], ['8√10', '20√5', '2√20'], '80 es 16 por 5.', '$\\sqrt{80} = 4\\sqrt5$; por cuatro lados, $16\\sqrt5$.')],
  ], 'Sacar grupos, sumar iguales y limpiar el denominador.');

  // ---------------------------------------------------------------------------------------------------------- alg-14
  const esc = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a + v.d * i; return K.r(24 + i * 50, 170 - x * 6, 40, Math.max(2, x * 6), 'fa') + K.t(44 + i * 50, 162 - x * 6, K.sig(x), 'b'); }).join('');
  xpLec('alg-14', [
    ['La diferencia', xpMira('dibujo', 'Empecemos por la idea: en una **aritmética** se suma siempre lo mismo.', { dib: esc, v: { a: 4, d: 3, n: 1 }, alto: 180 }, [
      ['El primero es 4.', {}, '$a_1 = 4$'],
      ['Se suma 3: 7, 10, 13…', { n: 4 }, '$d = 3$'],
      ['Para llegar al sexto se dan cinco saltos.', { n: 6 }, '$a_6 = 4 + 5 \\cdot 3 = 19$'],
      ['Siempre un salto menos que el puesto.', {}, '$a_n = a_1 + (n - 1)d$'],
    ], '$a_n = a_1 + (n-1)d$.'),
    xpMueve('El primero es 5. Mueve la diferencia hasta que el **quinto** sea 21.', 250, { a: 5, d: 1, n: 5 }, [xpRegla('d', 1, 5, 'diferencia')], { d: 4 }, esc, '$5 + 4 \\cdot 4 = 21$.', { lee: v => `$5 + 4 \\cdot ${v.d} = ${5 + 4 * v.d}$` })],
    ['Con dos términos basta', xpMira('dibujo', 'Segunda idea: dos términos y los **saltos que los separan** dan la diferencia.', { dib: (v, K) => { const L = XM.linea(K, 3, 8, 110, {}); return L.s + K.t(L.X(3), 80, '11', 'b ta') + K.t(L.X(8), 80, '31', 'b ta') + Array.from({ length: Math.round(v.k) }, (_, i) => K.pl([[L.X(3 + i), 100], [L.X(3.5 + i), 86], [L.X(4 + i), 100]], 'la')).join(''); }, v: { k: 0 }, alto: 150 }, [
      ['El tercero es 11 y el octavo, 31.', {}, '$a_3 = 11, \\ a_8 = 31$'],
      ['Del 3 al 8 hay cinco saltos.', { k: 5 }, '$8 - 3 = 5$'],
      ['Subió 20 en cinco saltos: 4 cada uno.', {}, '$d = \\tfrac{20}{5} = 4$'],
      ['Hacia atrás dos saltos: el primero es 3.', {}, '$11 - 2 \\cdot 4 = 3$'],
    ], '$d = \\tfrac{a_m - a_k}{m - k}$.'),
    xpFila('$a_4 = 17$ y $a_{10} = 47$. Pon los saltos, d y $a_1$.', ['saltos', 'd', 'primero'], ['6', '5', '2'], ['30', '7', '10'], 'De 4 a 10; luego, tres saltos hacia atrás.', '$30 \\div 6 = 5$; $17 - 15 = 2$.')],
    ['¿Está en la lista?', xpMira('dibujo', 'Tercera idea: un número está si cae en un **salto entero**.', { dib: (v, K) => { const L = XM.linea(K, 0, 40, 100, { p: 5 }); return L.s + [0, 1, 2, 3, 4, 5].map(i => K.c(L.X(2 + 7 * i), 100, 6, 'fa')).join('') + K.c(L.X(v.x), 70, 7, 'fF'); }, v: { x: 30 }, alto: 140 }, [
      ['2, 9, 16, 23, 30, 37…: suma 7.', {}, '$a_n = 2 + 7(n-1)$'],
      ['¿El 30? Faltan 28: cuatro saltos justos.', {}, '$28 \\div 7 = 4$'],
      ['¿El 33? Faltan 31: no son saltos enteros.', { x: 33 }, '$31 \\div 7 = 4.4\\ldots$'],
      ['Entonces 33 no está en la lista.', {}],
    ], 'Está si $\\tfrac{x - a_1}{d}$ es un entero no negativo.'),
    xpFila('En 6, 11, 16, … ¿cuántos saltos hay hasta 91 y qué puesto ocupa?', ['saltos', 'puesto'], ['17', '18'], ['16', '91', '15'], 'Faltan 85, de a cinco.', '$85 \\div 5 = 17$; puesto 18.')],
    ['Ahora sí, un problema', xpMueve('Un sendero tiene 3 farolas en la primera cuadra y en cada una siguiente suma las mismas. En la **sexta** hay 18. ¿Cuántas suma?', 250, { a: 3, d: 1, n: 6 }, [xpRegla('d', 1, 4, 'suma')], { d: 3 }, esc, '$3 + 5 \\cdot 3 = 18$.', { lee: v => `$3 + 5 \\cdot ${v.d}$` })],
  ], 'Primero más los saltos: un salto menos que el puesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14b
  const par = (v, K) => { const n = 6; let h = ''; for (let i = 0; i < n; i++) { const a = 2 + i * 2, b = 2 + (n - 1 - i) * 2; h += K.r(50 + i * 42, 160 - a * 8, 34, a * 8, 'fa') + K.f(v.g, K.r(50 + i * 42, 160 - (a + b) * 8, 34, b * 8, 'fg')); } return h; };
  // Los saltos de 4 en 4: uno menos que los términos.
  const vSaltos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 20 + k * 30;
    let h = K.l(10, 104, 330, 104, 'lm');
    for (let k = 0; k <= 10; k++) {
      const op = c(v.j - k + 1) + (k === 10 && v.j < 9 ? 1 : 0);
      h += K.f(op, K.c(X(k), 104, 7, v.e > 0.5 ? 'fA' : 'fa') + K.t(X(k), 128, 7 + 4 * k, 's') + K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(X(k), 148, k + 1, 's tg')));
      if (k) h += K.f(c(v.j - k + 1), K.arc(X(k) - 15, 104, 15, 180, 0, 'lg gr') + (k === 1 ? K.t(X(k) - 15, 78, '+4', 's tg') : ''));
    }
    h += K.f(c(v.j - 8) * c((0.6 - v.e) * 2), K.t(170, 40, '(47 − 7) ÷ 4 = 10 saltos', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 40, '11 términos: un puesto más', 'b ta') + K.t(170, 174, 'términos contados abajo', 's tm'));
    return h + K.f(c((v.e - 1.4) * 2), [0, 1, 2, 3, 4].map(k => `<path class="xl ${k % 2 ? 'la' : 'lf'}" d="M${X(k)} 94 Q170 ${-4 + k * 22} ${X(10 - k)} 94"/>`).join('') + K.t(170, 174, '11 · 54 ÷ 2 = 297', 'B ta'));
  };
  xpLec('alg-14b', [
    ['La escalera doble', xpMira('dibujo', 'Empecemos por la idea: dos escaleras iguales hacen **un rectángulo**.', { dib: par, v: { g: 0 }, alto: 175 }, [
      ['Sumar 2 + 4 + 6 + 8 + 10 + 12: una escalera.', {}, '$S$'],
      ['Se pone otra igual, volteada, encima.', { g: 1 }, '$2S$'],
      ['Todas las columnas miden lo mismo: 14.', {}, '$2 + 12 = 14$'],
      ['Seis columnas de 14 son dos escaleras.', {}, '$S = \\tfrac{6 \\cdot 14}{2} = 42$'],
      ['Cuántos, por primero más último, sobre dos.', {}, '$S_n = \\tfrac{n(a_1 + a_n)}{2}$'],
    ], '$S_n = \\tfrac{n(a_1 + a_n)}{2}$.'),
    xpFila('$5 + 8 + 11 + \\cdots + 32$ tiene 10 términos. Pon el primero más el último y la suma.', ['1.º + último', 'suma'], ['37', '185'], ['370', '27', '160'], 'Diez columnas de ese alto, la mitad.', '$\\tfrac{10 \\cdot 37}{2} = 185$.')],
    ['Contar los términos', xpMira('dibujo', 'Segunda idea: antes de sumar hay que saber **cuántos son**.', { dib: vSaltos, v: { j: 2, e: 0 }, alto: 190 }, [
      ['De 7 a 47, de cuatro en cuatro.', {}, '$d = 4$'],
      ['Son 40 de diferencia: diez saltos.', { j: 10 }, '$40 \\div 4 = 10$'],
      ['Y un término más que saltos.', { e: 1 }, '$n = 11$'],
      ['Ahora sí, la suma.', { e: 2 }, '$\\tfrac{11 \\cdot 54}{2} = 297$'],
    ], 'Términos = saltos + 1.'),
    xpFila('$10 + 13 + \\cdots + 40$. Pon los saltos, los términos y la suma.', ['saltos', 'términos', 'suma'], ['10', '11', '275'], ['30', '250', '12'], 'De 10 a 40, de a tres.', '$\\tfrac{11 \\cdot 50}{2} = 275$.')],
    ['El promedio', xpMira('dibujo', 'Tercera idea: la suma es el **promedio** por cuántos hay.', { dib: (v, K) => [3, 5, 7, 9, 11].map((a, i) => { const y = K.lerp(a, 7, v.t); return K.r(60 + i * 46, 160 - y * 11, 38, y * 11, 'fa') + K.t(79 + i * 46, 152 - y * 11, K.sig(Math.round(y)), 's'); }).join(''), v: { t: 0 }, alto: 170 }, [
      ['3, 5, 7, 9, 11: cinco barras.', {}, '$n = 5$'],
      ['Se emparejan: lo que sobra a las altas cubre las bajas.', { t: 1 }, '$\\tfrac{3 + 11}{2} = 7$'],
      ['Quedan cinco de siete.', {}, '$5 \\cdot 7 = 35$'],
      ['El promedio es la mitad del primero y el último.', {}, '$\\tfrac{a_1 + a_n}{2}$'],
    ], 'Suma = promedio de los extremos · cantidad.'),
    xpFila('9 términos que van de 4 a 36 en aritmética. Pon el promedio y la suma.', ['promedio', 'suma'], ['20', '180'], ['40', '360', '16'], 'La mitad de 4 más 36.', '$9 \\cdot 20 = 180$.')],
    ['Ahora sí, un problema', xpFila('Un coro tiene 12 filas: la primera con 8 sillas y cada una suma 2. Pon la última fila y el total.', ['última', 'total'], ['30', '228'], ['32', '240', '456'], 'Once saltos de dos; luego, doce columnas.', '$8 + 22 = 30$; $\\tfrac{12 \\cdot 38}{2} = 228$.')],
  ], 'Dos escaleras hacen un rectángulo: $n$ por primero más último, la mitad.');

  // ---------------------------------------------------------------------------------------------------------- alg-14c
  const geo = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => { const x = v.a * v.r ** i, h = Math.min(140, x * v.u); return K.r(24 + i * 50, 170 - h, 40, h, 'fa') + K.t(44 + i * 50, 162 - h, K.sig(x), 's'); }).join('');
  // Del segundo al quinto: tres saltos multiplican por 8.
  const vRaiz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 44 + k * 63, val = [5, 10, 20, 40, 80], H = n => n * 1.1;
    let h = K.l(10, 172, 330, 172, 'lm');
    val.forEach((n, k) => {
      const op = k === 1 || k === 4 ? 1 : k === 0 ? c(v.e - 3) : c(v.e - 2);
      h += K.f(op, K.r(X(k) - 20, 172 - H(n), 40, H(n), k === 0 ? 'fg' : 'fa', 5) + K.t(X(k), 166 - H(n), n, 's')) + K.t(X(k), 190, `a${'₁₂₃₄₅'[k]}`, 's tm');
      if (k === 2 || k === 3) h += K.f(c(3 - v.e), K.t(X(k), 150, '?', 'b tm'));
    });
    const salto = (a, b, y, rot, cls) => `<path class="xl ${cls} gr" d="M${X(a)} ${y} Q${(X(a) + X(b)) / 2} ${y - 36} ${X(b)} ${y}"/>` + K.t((X(a) + X(b)) / 2, y - 24, rot, cls.replace('l', 't'));
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '?', 'la')).join(''));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), salto(1, 4, 54, '× 8', 'lg'));
    h += K.f(c((v.e - 2.4) * 2), [1, 2, 3].map(k => salto(k, k + 1, 54, '× 2', 'lg')).join(''));
    return h + K.f(c(v.e - 3), salto(1, 0, 138, '÷ 2', 'lf'));
  };
  xpLec('alg-14c', [
    ['La razón', xpMira('dibujo', 'Empecemos por la idea: en una **geométrica** se multiplica siempre por lo mismo.', { dib: geo, v: { a: 2, r: 3, n: 1, u: 0.8 }, alto: 180 }, [
      ['El primer término es 2.', {}, '$a_1 = 2 \\text{ primero}$'],
      ['Por 3 cada vez: 6, 18, 54…', { n: 4 }, '$r = 3$'],
      ['El quinto: cuatro veces por 3.', { n: 5 }, '$2 \\cdot 3^4 = 162$'],
      ['Un salto menos que el puesto, pero ahora en el exponente.', {}, '$a_n = a_1 r^{n-1}$'],
    ], '$a_n = a_1 \\cdot r^{\\,n-1}$.'),
    xpMueve('Empieza en 3. ¿Qué razón lleva al **cuarto** a 24?', 250, { a: 3, r: 1, n: 4, u: 1 }, [xpRegla('r', 1, 3, 'razón')], { r: 2 }, geo, '$3 \\cdot 2^3 = 24$.', { lee: v => `$3 \\cdot ${v.r}^3 = ${3 * v.r ** 3}$` })],
    ['Crecer, encoger y alternar', xpMira('dibujo', 'Segunda idea: la **razón** decide cómo se mueve.', { dib: (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = v.a * v.r ** i; return Math.abs(y) <= 8 ? K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la') : ''; }).join(''); }, v: { a: 1, r: 1.5 }, alto: 190 }, [
      ['Razón mayor que 1: crece.', {}, '$r > 1$'],
      ['Entre 0 y 1: se encoge hacia cero.', { a: 8, r: 0.5 }, '$0 < r < 1$'],
      ['Negativa: salta de un lado a otro.', { a: 8, r: -0.75 }, '$r < 0$'],
      ['Igual a 1: no se mueve.', { a: 5, r: 1 }, '$r = 1$'],
    ], 'El tamaño de r dice si crece; su signo, si alterna.'),
    xpMueve('Mueve la razón para que, desde 8, los puntos **alternen y se encojan** a la cuarta parte.', 270, { a: 8, r: 1 }, [xpRegla('r', -1, 1, 'razón', 0.25)], { r: -0.25 }, (v, K) => { const P = XM.plano(K, 0, 6, -8, 8, { H: 180, gy: 4 }); return P.s + [0, 1, 2, 3, 4, 5].map(i => { const y = 8 * v.r ** i; return K.c(P.X(i + 0.3), P.Y(y), 6, 'fA') + K.l(P.X(i + 0.3), P.Y(0), P.X(i + 0.3), P.Y(y), 'la'); }).join(''); }, '$r = -\\tfrac14$.', { lee: v => `$r = ${v.r}$` })],
    ['Con dos términos', xpMira('dibujo', 'Tercera idea: entre dos términos se **divide** y se saca la raíz de los saltos.', { dib: vRaiz, v: { e: 0 }, alto: 200 }, [
      ['Del segundo al quinto hay tres saltos.', { e: 1 }, '$5 - 2 = 3$'],
      ['Se multiplicó por 8 en tres saltos.', { e: 2 }, '$r^3 = 8$'],
      ['Cada salto es por 2.', { e: 3 }, '$r = \\sqrt[3]{8} = 2$'],
      ['Un salto atrás, el primero.', { e: 4 }, '$a_1 = 5$'],
    ], '$r^{\\,m-k} = \\tfrac{a_m}{a_k}$.'),
    xpFila('$a_2 = 12$ y $a_4 = 108$, con razón positiva. Pon $r^2$, r y $a_1$.', ['r²', 'r', 'primero'], ['9', '3', '4'], ['96', '48', '6'], 'Divide 108 entre 12.', '$r = 3$ y $12 \\div 3 = 4$.')],
    ['Ahora sí, un problema', xpMueve('Un rumor empieza con 4 personas y cada hora se multiplica igual. A las 2 horas lo saben **36** (tercer término). ¿Por cuánto?', 250, { a: 4, r: 1, n: 3, u: 1 }, [xpRegla('r', 1, 4, 'razón')], { r: 3 }, geo, '$4 \\cdot 3^2 = 36$.', { lee: v => `$4 \\cdot ${v.r}^2 = ${4 * v.r ** 2}$` })],
  ], 'Se multiplica por la razón en cada salto.');

  // ---------------------------------------------------------------------------------------------------------- alg-14d
  const cinta = (v, K) => { let x = 20, h = '', w = 150; for (let i = 0; i < Math.round(v.n); i++) { h += K.r(x, 60, w, 50, ['fa', 'fg', 'ff', 'fo'][i % 4]) + (w > 30 ? K.t(x + w / 2, 90, `1/${2 ** (i + 1)}`, 's') : ''); x += w; w /= 2; } return h + K.r(20, 60, 300, 50, 'fn') + K.t(170, 140, v.p, 'b ta'); };
  // S y 3S corrida un puesto: al restar quedan las puntas.
  const vCorre = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = k => 70 + k * 56;
    const ficha = (x, y, s, t) => K.r(x - 25, y - 17, 50, 34, t, 8) + K.t(x, y + 5, s);
    let h = K.t(24, 49, 'S', 'b ta') + [2, 6, 18, 54].map((n, k) => ficha(X(k), 44, n, 'fa')).join('');
    h += K.f(c(v.e - 1), K.t(24, 109, '3S', 'b tg') + [6, 18, 54, 162].map((n, k) => ficha(X(k + v.q), 104, n, 'fg') + K.ar(X(k), 64, X(k + v.q), 84, 'lm')).join(''));
    h += K.f(c(v.e - 2), [1, 2, 3].map(k => K.l(X(k) - 24, 122, X(k) + 24, 26, 'lf gr')).join('') + K.c(X(0), 44, 29, 'fn') + K.c(X(4), 104, 29, 'fn'));
    return h + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 164, '3S − S = 162 − 2', 'b')) + K.f(c(1 - 2 * Math.abs(v.e - 4)), K.t(170, 164, '2S = 160 → S = 80', 'b to')) +
      K.f(c((v.e - 4.4) * 2), VV.chip(170, 164, 'Sₙ = a₁ (rⁿ − 1) / (r − 1)', 'fa'));
  };
  // Cada acercamiento repite el 27 % de la ventana.
  const vZoom = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), filas = [[30, '0 a 1', '27/100'], [86, 'de 0.27 a 0.28', '27/10 000'], [142, 'de 0.27 27 a 0.27 28', '27/1 000 000']];
    let h = '';
    filas.forEach(([y, rango, val], k) => {
      h += K.f(c(v.e - k + 1), K.t(20, y - 6, rango, 's tm', 'start') + K.r(20, y, 300, 22, 'fc', 4) + K.r(20, y, 81, 22, k % 2 ? 'fg' : 'fa', 4) + K.t(320, y - 6, `+ ${val}`, 's ta', 'end') +
        (k ? K.l(101, y - 34, 20, y - 18, 'lm d') + K.l(104, y - 34, 320, y - 18, 'lm d') : ''));
    });
    return K.f(c((3.6 - v.e) * 2), h) + K.f(c(v.e - 1) * c((3.6 - v.e) * 2), K.t(170, 200, 'cada vez, 100 veces más pequeño', 's tg')) +
      K.f(c((v.e - 3.4) * 2), Array.from({ length: 11 }, (_, i) => K.r(20 + i * 300 / 11, 70, 300 / 11 - 2, 40, i < 3 ? 'fa' : 'fc', 4)).join('') + K.t(170, 48, '0.27 27 27… = 27/99 = 3/11', 'b ta') + K.t(170, 140, 'tres de once partes', 's tm'));
  };
  xpLec('alg-14d', [
    ['Multiplicar y restar', xpMira('dibujo', 'Empecemos por la idea: si se multiplica por r y se resta, **casi todo se cancela**.', { dib: vCorre, v: { e: 1, q: 0 }, alto: 186 }, [
      ['Una suma geométrica de razón 3.', {}, '$S$'],
      ['Por 3, cada término se corre un puesto.', { e: 2, q: 1 }, '$3S$'],
      ['Al restar solo sobreviven los de las puntas.', { e: 3 }, '$2S = 162 - 2$'],
      ['Y de ahí se despeja.', { e: 4 }, '$S = 80$'],
      ['Con letras, la fórmula.', { e: 5 }, '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$'],
    ], '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$, si $r \\neq 1$.'),
    xpFila('$S = 2 + 8 + 32 + 128$. Pon el término que sobra al hacer 4S, la resta y S.', ['sobra', '3S', 'S'], ['512', '510', '170'], ['128', '168', '126'], 'El siguiente sería 128 por 4; menos 2.', '$510 \\div 3 = 170$.')],
    ['Infinitos y una suma finita', xpMira('dibujo', 'Segunda idea: si cada pedazo se encoge, infinitos pedazos **caben**.', { dib: cinta, v: { n: 0, p: '' }, alto: 160 }, [
      ['Una cinta de largo 1. Se pinta la mitad.', { n: 1 }, '$\\tfrac12$'],
      ['Luego la mitad de lo que falta.', { n: 2 }, '$\\tfrac12 + \\tfrac14$'],
      ['Y así. Siempre falta, pero cada vez menos.', { n: 6 }, '$\\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots$'],
      ['El total al que se acerca es 1.', { n: 8, p: '→ 1' }, '$S = 1$'],
      ['Si la razón está entre −1 y 1, hay suma.', {}, '$S = \\tfrac{a_1}{1 - r}$'],
    ], 'Si $|r| < 1$: $S = \\tfrac{a_1}{1 - r}$.'),
    xpFila('$12 + 3 + \\tfrac34 + \\cdots$ Pon r, $1 - r$ y la suma.', ['r', '1 − r', 'suma'], ['1/4', '3/4', '16'], ['4', '9', '48'], 'Cada uno es un cuarto del anterior.', '$12 \\div \\tfrac34 = 16$.')],
    ['Decimales periódicos', xpMira('dibujo', 'Tercera idea: un decimal periódico es una **suma infinita**.', { dib: vZoom, v: { e: 0 }, alto: 212 }, [
      ['Cero punto 27 que se repite.', { e: 1 }, '$0.\\overline{27}$'],
      ['Es 27 centésimas, más 27 diezmilésimas…', { e: 2 }, '$\\tfrac{27}{100} + \\tfrac{27}{10\\,000} + \\cdots$'],
      ['Geométrica de razón un centésimo.', { e: 3 }, '$r = \\tfrac{1}{100}$'],
      ['La suma es 27 sobre 99.', { e: 4 }, '$\\tfrac{27}{99} = \\tfrac{3}{11}$'],
    ], 'El período sobre tantos nueves como cifras.'),
    xpFila('Pon cada fracción simplificada.', ['0.555…', '0.3636…'], ['5/9', '4/11'], ['55/100', '36/90', '5/10'], 'Cinco novenos y treinta y seis noventa y nueveavos.', '$\\tfrac59$ y $\\tfrac{36}{99} = \\tfrac{4}{11}$.')],
    ['Ahora sí, un problema', xpFila('Un péndulo recorre 20 cm y cada vez el 80 % del anterior. Pon $1 - r$ y el recorrido total (cm).', ['1 − r', 'total'], ['0.2', '100'], ['0.8', '25', '36'], 'La razón es 0.8.', '$20 \\div 0.2 = 100$ cm.')],
  ], 'Multiplicar y restar cancela; con $|r| < 1$ hay suma infinita.');

  // ---------------------------------------------------------------------------------------------------------- alg-15
  // Sigma: una barra por cada k y al final se apilan.
  const vSigma = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 6, base = 186, val = [2, 5, 8, 11], j = v.j > 0.5 ? 'j' : 'k';
    let h = K.t(46, 120, 'Σ', 'B ta') + K.t(46, 88, '4', 's tg') + K.t(46, 142, `${j} = 1`, 's tg') + K.t(46, 170, `3${j} − 1`, '');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.ar(98, 74, 62, 84, 'lg') + K.t(102, 74, 'hasta aquí', 's tg', 'start') + K.ar(110, 152, 76, 140, 'lg') + K.t(114, 160, 'desde aquí', 's tg', 'start'));
    let acum = 0;
    val.forEach((n, i) => {
      const op = c(v.n - i), x = K.lerp(114 + i * 48, 292, v.s), y = K.lerp(base - n * U, base - (acum + n) * U, v.s);
      h += K.f(op, K.r(x, y, 36, n * U - 1, i % 2 ? 'fg' : 'fa', 4) + (v.s < 0.5 ? K.t(x + 18, y - 6, n, '') + K.t(x + 18, base + 16, `${j}=${i + 1}`, 's tm') : ''));
      acum += n;
    });
    return h + K.f(c(v.s * 2 - 1), VV.num(196, 120, 26, '', 'ta') + K.t(196, 142, '2 + 5 + 8 + 11', 's tm'));
  };
  // Cada término es 2k y 5: se separan las dos familias.
  const vParte = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 4.6, base = 150;
    let h = '';
    for (let k = 1; k <= 10; k++) {
      const x = 18 + (k - 1) * 31, a = 2 * k * U;
      h += K.r(x, base - a, 24, a - 1, 'fa', 3) + K.r(x, K.lerp(base - a - 5 * U, base + 14, v.q), 24, 5 * U - 1, 'fg', 3) + K.t(x + 12, base + (v.q > 0.5 ? 52 : 16), k, 's tm');
    }
    h = K.f(c((3.6 - v.e) * 2), h);
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(18, 22, v.q > 0.5 ? '2 · Σk  +  Σ5' : 'Σ (2k + 5)', 'b ta', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(18, 22, '2 · 55 = 110', 'b ta', 'start') + K.t(18, 46, '10 · 5 = 50', 'b tg', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(18, 30, '110 + 50 = 160', 'B', 'start'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(40, 60, 30, 30, 'fa', 2) + K.r(80, 60, 60, 60, 'fa', 2) + K.t(90, 144, '1·1 + 2·2 = 5', '') + K.r(200, 36, 90, 90, 'fg', 2) + K.l(230, 36, 230, 126, 'lm') + K.l(200, 66, 290, 66, 'lm') +
      K.t(245, 144, '(1+2)(1+2) = 9', '') + K.t(170, 186, 'un producto no se parte', 'b tf'));
  };
  // Los pedazos se encadenan y solo quedan las puntas; Π multiplica.
  const vCancela = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = t => 20 + 300 * t, A = c((2.6 - v.e) * 2);
    let h = K.l(X(0), 100, X(1), 100, 'lm') + K.t(X(0), 124, '0', 's tm') + K.t(X(1), 124, '1', 's');
    [[0.5, 1, 'fa', '1 − ½'], [1 / 3, 0.5, 'fg', '½ − ⅓'], [0.25, 1 / 3, 'ff', '']].forEach(([a, b, t, rot], i) => {
      h += K.f(c(v.n - i), K.r(X(a), 88, X(b) - X(a), 24, t, 3) + (rot ? K.t(X((a + b) / 2), 72, rot, 's') : ''));
    });
    h += K.f(c(v.n - 2), K.t(X(0.29), 54, '⅓ − ¼', 's tf'));
    h += K.t(X(0.5), 128, '½', 's tm') + K.t(X(1 / 3) + 4, 128, '⅓', 's tm') + K.t(X(0.25) - 6, 128, '¼', 's');
    h += K.f(c(v.e - 1), K.c(X(1), 100, 8, 'fA') + K.c(X(0.25), 100, 8, 'fG') + K.t(170, 164, 'quedan las puntas: 1 − ¼', 'b ta'));
    h = K.f(A, h);
    let cad = '';
    [1, 1, 2, 6, 24, 120].forEach((n, i) => {
      const x = 26 + i * 57.6;
      cad += VV.nodo(x, 90, 21, n, i ? 'fa' : v.e > 3.5 ? 'fg' : 'fc') + (i ? VV.flecha(x - 34, 90, x - 24, 90, 'lm') + K.t(x - 29, 62, `×${i}`, 's tg') : '');
    });
    h += K.f(c((v.e - 2.4) * 2), cad + K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 160, '∏ de 1 a 5 = 5! = 120', 'b ta')));
    return h + K.f(c((v.e - 3.4) * 2), K.t(26, 130, '0!', 'tg') + K.t(170, 160, 'sin factores queda 1: 0! = 1', 'b tg'));
  };
  xpLec('alg-15', [
    ['Sumar con instrucciones', xpMira('dibujo', 'Empecemos por la idea: **sigma** es una orden de sumar.', { dib: vSigma, v: { e: 0, n: 0, s: 0, j: 0 }, alto: 210 }, [
      ['Abajo dice dónde empieza k; arriba, dónde acaba.', { e: 1 }, '$\\sum_{k=1}^{4}(3k - 1)$'],
      ['k vale 1: el término es 2.', { n: 1, e: 2 }, '$3 \\cdot 1 - 1 = 2$'],
      ['k vale 2, 3 y 4: 5, 8 y 11.', { n: 4 }, '$5, 8, 11$'],
      ['Al final se suman todos.', { s: 1 }, '$2 + 5 + 8 + 11 = 26$'],
      ['La letra k no importa: puede ser cualquiera.', { j: 1 }, '$\\sum_{j=1}^{4}(3j - 1)$'],
    ], 'Sigma: pon cada k en la receta y suma.'),
    xpFila('$\\sum_{k=2}^{4} k^2$: pon los términos y la suma.', ['k = 2', 'k = 3', 'k = 4', 'suma'], ['4', '9', '16', '29'], ['30', '6', '8'], 'Empieza en 2, no en 1.', '$4 + 9 + 16 = 29$.')],
    ['Partir y sacar', xpMira('dibujo', 'Segunda idea: la suma se **parte** y el número sale.', { dib: vParte, v: { e: 0, q: 0 }, alto: 208 }, [
      ['Diez términos, cada uno con un 2k y un 5.', { e: 0.01 }, '$\\sum_{k=1}^{10}(2k + 5)$'],
      ['Se agrupan: el 2 sale y los cincos se suman aparte.', { e: 1, q: 1 }, '$2\\sum k + \\sum 5$'],
      ['La suma de 1 a 10 es 55; diez cincos, 50.', { e: 2 }, '$\\sum_{k=1}^{n} k = \\tfrac{n(n+1)}{2}$'],
      ['En total son 160.', { e: 3 }, '$110 + 50$'],
      ['Un producto no se parte: solo sumas.', { e: 4 }, '$\\sum ab \\neq \\sum a \\sum b$'],
    ], '$\\sum (ca_k + d) = c\\sum a_k + nd$.'),
    xpFila('$\\sum_{k=1}^{8}(3k + 2)$: pon $\\sum k$, la suma de los 2 y el total.', ['Σ k', 'los 2', 'total'], ['36', '16', '124'], ['52', '2', '110'], 'De 1 a 8; ocho veces 2; y tres por la primera.', '$3 \\cdot 36 + 16 = 124$.')],
    ['Telescopios y productos', xpMira('dibujo', 'Tercera idea: a veces los de en medio **se cancelan**; y con Π se multiplica.', { dib: vCancela, v: { e: 0, n: 0 }, alto: 188 }, [
      ['Cada pedazo quita lo que el siguiente pone.', { n: 3 }, '$\\sum (\\tfrac1k - \\tfrac{1}{k+1})$'],
      ['Sobreviven el primero y el último.', { e: 2 }, '$1 - \\tfrac14$'],
      ['La letra pi mayúscula manda a multiplicar.', { e: 3 }, '$\\prod_{k=1}^{5} k = 5!$'],
      ['El factorial de 0 es 1, por acuerdo.', { e: 4 }, '$0! = 1$'],
    ], 'Telescópica: quedan las puntas. $\\prod$ multiplica.'),
    xpFila('$\\sum_{k=1}^{9}(\\tfrac1k - \\tfrac{1}{k+1})$: pon el primero, lo que se resta al final y la suma.', ['queda', 'se resta', 'suma'], ['1', '1/10', '9/10'], ['1/9', '8/9', '0'], 'El último término lleva 1/(9 + 1).', '$1 - \\tfrac{1}{10}$.')],
    ['Ahora sí, un problema', xpFila('Un taller paga 4k + 1 miles el día k, durante 6 días. Pon $\\sum k$, la suma de los 1 y el pago total.', ['Σ k', 'los 1', 'total'], ['21', '6', '90'], ['25', '85', '24'], 'De 1 a 6 la suma es 21.', '$4 \\cdot 21 + 6 = 90$.')],
  ], 'Sigma ordena sumar: se parte, se saca el número y a veces se cancela.');
}
;
//#archivo js/explora-lectura.js
// Explora · escena «hoja» para las lecciones de comprensión lectora (spec 2026-11-24-lectura-explora): el texto es la escena.
//   { cab: [título, autor, fuente, fecha], paras: [[trozos…]…], tapa, unidos }   trozos: 't','a','f','d' los bordes; 0, 1, 2… el texto
//   piezas: [pieza | null por párrafo] dibuja ese párrafo (discontinuo-kit.js): la pieza entera es su único trozo y `paras` la describe.
//   figura: pieza (o lista) que se mira encima de los párrafos; no se toca.
// En las explicaciones cada momento cambia la hoja (y lo demás se queda como estaba):
//   luz [trozos] (solo ese momento) · tacha [trozos] · nota { párrafo: rótulo } · tapa true | false · sello { trozo: rótulo }
// En la práctica: modo 'toca' (subrayar los que cumplen; meta [trozos]), 'tacha' (igual, pero se quitan) o 'margen'
// (arrastrar o tocar rótulos al margen de cada párrafo; rotulos, meta [rótulo por párrafo]). Va después de explora-escenas.js.
XP.hoja = {
  ini: p => (p.modo === 'margen' ? { n: p.paras.map(() => -1) } : { m: [] }),
  ok(s, p) {
    if (p.modo === 'margen') return s.n.join() === p.meta.join();
    return [...s.m].map(String).sort().join() === p.meta.map(String).sort().join();
  },
  sol: p => (p.modo === 'margen' ? { n: [...p.meta] } : { m: p.meta.map(String) }),
  lee: () => '',
  dice(s, p) {
    if (p.modo === 'margen') { const f = s.n.filter(x => x < 0).length; return f === s.n.length ? 'Arrastra cada rótulo a su párrafo, o tócalo y luego toca el párrafo.' : f ? `${f === 1 ? 'Falta un párrafo' : `Faltan ${f} párrafos`}.` : XP.hoja.ok(s, p) ? 'Cada uno con su rótulo.' : 'Todos con rótulo: mira si cada uno corresponde.'; }
    const n = s.m.length, v = p.modo === 'tacha' ? ['Toca lo que sobra para tacharlo.', 'tachada', 'tachadas'] : ['Toca un trozo para subrayarlo; otro toque lo suelta.', 'subrayada', 'subrayadas'];
    return !n ? v[0] : `${n} de ${p.meta.length} ${n === 1 ? 'marca' : 'marcas'}.`;
  },
};

XPD.hoja = (stage, p, s, api) => {
  const mira = !!p.momentos, toca = !mira && p.modo !== 'margen';
  let k = 0, v = { luz: [], tacha: [], nota: {}, sello: {}, tapa: !!p.tapa }, sel = null, timer = 0, dedo = null, tecla = null;
  const tr = (id, t, cls = '') => `<span class="hj-t ${cls}" data-k="${id}"${toca && !p.quietos?.includes(id) ? ' role="button" tabindex="0"' : ''}>${HOJA.fmt(t)}</span>`;
  const cab = p.cab ? `<header class="hj-cab"><h4>${tr('t', p.cab[0])}</h4><p>${['a', 'f', 'd'].map((id, i) => tr(id, p.cab[i + 1])).join('<i>·</i>')}</p></header>` : '';
  const figura = p.figura ? `<div class="hj-fig">${[].concat(p.figura).map(z => DIB.pieza(z)).join('')}</div>` : '';
  const dibujada = (z, l) => { const id = k++; return `<div class="hj-t dib-t" data-k="${id}" ${toca && !p.quietos?.includes(id) ? 'role="button" tabindex="0"' : 'role="img"'} aria-label="${HOJA.esc(l.join(' ').replace(/\*\*/g, ''))}">${DIB.pieza(z, null, { alt: false })}</div>`; };
  const parrafo = (l, i) => { const z = p.piezas?.[i]; return `<div class="hj-p${z ? ' hj-dib' : ''}" data-p="${i}"><b class="hj-n">${p.letras?.[i] || i + 1}</b><span class="hj-marg"></span>${z ? dibujada(z, l) : `<p>${l.map(t => tr(k++, t)).join(p.unidos ? '' : ' ')}</p>`}</div>`; };
  stage.innerHTML = `<div class="hj hj-mira ${toca ? `hj-toca hj-${p.modo === 'tacha' ? 'tacha' : 'subraya'}` : ''}"><article class="hj-hoja${p.piezas || p.figura ? ' dibujada' : ''}">${cab}${figura}${p.paras.map(parrafo).join('')}</article>${p.modo === 'margen' ? '<div class="hj-band"></div>' : ''}</div>`;
  const root = stage.firstChild, T = id => root.querySelector(`.hj-t[data-k="${id}"]`), P = i => root.querySelector(`.hj-p[data-p="${i}"]`);
  const chip = (i, en) => `<button type="button" class="hj-f${sel === i ? ' hj-sel' : ''}" data-r="${i}" data-en="${en}">${HOJA.esc(p.rotulos[i])}</button>`;

  function pintaMira() {
    root.querySelectorAll('.hj-t').forEach(t => {
      const id = t.dataset.k, en = l => l.map(String).includes(id);
      t.classList.toggle('on', en(v.luz)); t.classList.toggle('tachado', en(v.tacha));
      t.dataset.sello = v.sello[id] || ''; t.classList.toggle('con-sello', !!v.sello[id]);
    });
    root.classList.toggle('foco', v.luz.length > 0);
    root.classList.toggle('tapada', v.tapa);
    p.paras.forEach((_, i) => { const m = P(i).querySelector('.hj-marg'), t = v.nota[i] || ''; if (m.textContent !== t) m.innerHTML = t ? `<em class="hj-nota">${HOJA.esc(t)}</em>` : ''; });
  }
  function pinta() {
    if (mira) return pintaMira();
    if (toca) return root.querySelectorAll('.hj-t').forEach(t => { const on = s.m.includes(t.dataset.k); t.classList.toggle('on', on); if (t.getAttribute('role')) t.setAttribute('aria-pressed', on); });
    root.querySelector('.hj-band').innerHTML = p.rotulos.map((_, i) => (s.n.includes(i) ? '' : chip(i, -1))).join('');
    p.paras.forEach((_, i) => { P(i).querySelector('.hj-marg').innerHTML = s.n[i] >= 0 ? chip(s.n[i], i) : '<em class="hj-hueco">?</em>'; });
    root.querySelectorAll('[data-r]').forEach(b => { b.onkeydown = tecla; });
    root.classList.toggle('hj-lleva', sel != null);
  }
  // Al completar las marcas sin cumplir, se avisa (sin decir cuál).
  const fin = lleno => { XS.pop(); xpTick(); api.nota(''); api.set(s); pinta(); if (lleno && !XP.hoja.ok(s, p)) { XS.nope(); api.nota(p.pista || 'Casi: algo no cumple. Vuelve a leer y cambia una marca.'); } };
  if (toca) {
    const pon = t => {
      const id = t.dataset.k, l = s.m.includes(id) ? s.m.filter(x => x !== id) : s.m.length >= p.meta.length ? [...s.m.slice(1), id] : [...s.m, id];
      s = { m: l }; fin(l.length === p.meta.length);
    };
    const cual = e => e.target.closest?.('.hj-t[role=button]');
    root.onclick = e => { const t = cual(e); if (t) pon(t); };
    root.querySelectorAll('.hj-t[role=button]').forEach(t => { t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pon(t); } }; });
  }
  if (p.modo === 'margen' && !mira) {
    const pon = (r, i) => {
      const n = s.n.map(x => (x === r ? -1 : x)), de = s.n.indexOf(r);
      if (i >= 0) { if (n[i] >= 0 && de >= 0) n[de] = n[i]; n[i] = r; }
      sel = null; s = { n }; fin(n.every(x => x >= 0));
    };
    // Un toque elige el rótulo y otro en el párrafo lo pone; arrastrar hace lo mismo.
    root.onpointerdown = e => { const b = e.target.closest('[data-r]'); if (!b || dedo) return; dedo = { id: e.pointerId, r: +b.dataset.r, en: +b.dataset.en, b, x: e.clientX, y: e.clientY, g: null }; };
    const mueve = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      if (!dedo.g) {
        if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 7) return;
        const r = dedo.b.getBoundingClientRect();
        dedo.g = dedo.b.cloneNode(true); dedo.g.classList.add('exq-ghost'); Object.assign(dedo.g.style, { width: `${r.width / zk()}px`, left: `${r.left / zk()}px`, top: `${r.top / zk()}px` });
        dedo.ox = e.clientX - r.left; dedo.oy = e.clientY - r.top; document.body.appendChild(dedo.g); dedo.b.classList.add('lift');
      }
      e.preventDefault();
      dedo.g.style.left = `${(e.clientX - dedo.ox) / zk()}px`; dedo.g.style.top = `${(e.clientY - dedo.oy) / zk()}px`;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      root.querySelectorAll('.over').forEach(o => o !== q && o.classList.remove('over'));
      if (q && root.contains(q)) q.classList.add('over');
      const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
      if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
    };
    const deja = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      const d = dedo; dedo = null; d.g?.remove(); d.b.classList.remove('lift');
      root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
      if (e.type === 'pointercancel') return;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      if (d.g) { if (q && root.contains(q)) pon(d.r, +q.dataset.p); else if (d.en >= 0) pon(d.r, -1); return; }
      if (sel != null && d.en >= 0 && sel !== d.r) return pon(sel, d.en);
      sel = sel === d.r ? null : d.r; XS.tick(2); pinta();
    };
    root.onclick = e => { const q = e.target.closest('.hj-p'); if (q && sel != null && !e.target.closest('[data-r]')) pon(sel, +q.dataset.p); };
    tecla = e => {   // la explicación solo deja pasar las teclas al manejador del propio botón
      const b = e.currentTarget; if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); const r = +b.dataset.r, en = +b.dataset.en;   // con teclado: de la bandeja al primer párrafo libre, y de vuelta
      pon(r, en >= 0 ? -1 : Math.max(0, s.n.indexOf(-1)));
      (root.querySelector('.hj-band [data-r]') || root.querySelector('[data-r]'))?.focus({ preventScroll: true });
    };
    window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
    timer = () => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); dedo?.g?.remove(); };
  }
  pinta();
  const aplica = m => {
    v = { luz: m.luz || [], tacha: [...v.tacha, ...(m.tacha || [])], nota: { ...v.nota, ...m.nota }, sello: { ...v.sello, ...m.sello }, tapa: m.tapa ?? v.tapa };
    if (m.limpia) v = { ...v, tacha: m.tacha || [], nota: m.nota || {}, sello: m.sello || {} };
  };
  let t = 0;
  return Object.assign(() => { clearTimeout(t); if (typeof timer === 'function') timer(); }, {
    anima(m, done) {
      aplica(m); pinta();
      if (m.tacha) XS.tick(-6); else if (m.luz || m.nota || m.sello) XS.pop();
      const q = m.luz?.length ? T(m.luz[0]) : m.nota ? P(Object.keys(m.nota)[0]) : null, st = root.closest('.xp-step');
      // En pantallas pequeñas la hoja puede ser más alta que el paso: lo que se nombra queda a la vista.
      if (q && st && st.scrollHeight > st.clientHeight + 4) { const a = q.getBoundingClientRect(), b = st.getBoundingClientRect(); if (a.bottom > b.bottom - 10 || a.top < b.top + 10) st.scrollBy({ top: (a.top - b.top - b.height * 0.45) / zk(), behavior: xpStill() ? 'auto' : 'smooth' }); }
      t = setTimeout(done, xpStill() ? 0 : 750);
      return () => clearTimeout(t);
    },
    salta(l) { l.forEach(aplica); v.luz = []; pinta(); },
  });
};
;
//#archivo js/explora-voces.js
// GENERADO por tools/subir-voz.js: no editar a mano. Lecciones narradas → su lista de audios en Bunny (EXPLORA_VOZ).
const EXPLORA_VOCES = {
  "icf-ma-base-1": "voz-4cfaec6adebd.json",
  "icf-ma-base-2": "voz-af56e86d3cb8.json",
  "icf-ma-base-3": "voz-ae2545a52dd4.json",
  "icf-ma-cuentas-1": "voz-8bf5c99ec0e8.json",
  "icf-ma-cuentas-2": "voz-36b0c5eaa005.json",
  "icf-ma-cuentas-3": "voz-fc2b83fb154e.json",
  "icf-ma-datos-1": "voz-731e1dfbbf53.json",
  "icf-ma-datos-2": "voz-bcff10db21d7.json",
  "icf-ma-datos-3": "voz-a5a8fb7e3bc1.json",
  "pu-cm-1": "voz-05c26a14b48f.json",
  "pu-cm-2": "voz-d32f237d2c4f.json",
  "pu-cm-3": "voz-a5cfb42918fa.json",
  "pu-cm-4": "voz-cd3065d83bd1.json"
};
;
//#archivo js/explora-pu-cm-2.js
// Preuniversitario · pu-cm-2 «Fracciones»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva; escena «barras»
// en js/explora-numeros.js). Cada capítulo abre explicando, sigue «tu turno» y el problema va al final. Los ejemplos no son los
// de los ejercicios de la lección (tabla de quintos, 6/9, entre 1/2 y 3/5, 11/12, 7/8 − 1/2, 1/3 de 3/4, 3/5 = 21, 1/4 + 2/3…).
EXPLORA['pu-cm-2'] = {
  caps: ['Partes iguales', 'Fracciones equivalentes', 'Comparar y sumar', 'La fracción de una cantidad', 'Ahora sí, un problema'],
  pasos: [
    // ---- Partes iguales ----
    { cap: 0, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Mira esta barra: con ella vas a descubrir **qué es una fracción**.',
      momentos: [
        { barras: [{ n: 0, d: 1 }], dice: 'Está entera, todavía sin cortar. Una fracción aparece cuando la partimos en pedazos iguales.' },
        { barras: [{ n: 0, d: 8 }], dice: 'Aquí la cortamos en 8. Ese número se escribe abajo y se llama **denominador**.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Si tomamos 3 pedazos, el 3 va arriba: es el **numerador**. Tenemos tres octavos.' },
        { barras: [{ n: 8, d: 8 }], cuenta: '$\\tfrac88 = 1$', dice: '¿Y si los tomamos todos? Volvemos a la barra completa: ocho octavos son 1.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Eso sí, los pedazos deben ser iguales; con uno más grande, no sabríamos cuánto es tres octavos.' },
      ],
      idea: 'El denominador dice en cuántas partes **iguales** se corta; el numerador, cuántas se toman.' },
    { cap: 0, tipo: 'barras', meta: [4, 7], d: 7,
      texto: '**Tu turno.** Esta barra viene cortada en séptimos. Arrastra sobre ella hasta tomar cuatro.',
      idea: 'Cuatro de siete partes iguales: $\\tfrac47$.' },

    // ---- Fracciones equivalentes ----
    { cap: 1, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Dos fracciones pueden verse muy distintas y valer **la misma cantidad**. Fíjate.',
      momentos: [
        { barras: [{ n: 1, d: 2, label: '1/2' }], cuenta: '$\\tfrac12$', dice: 'Aquí tenemos media barra, o sea, un medio.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }], cuenta: '$\\tfrac12 = \\tfrac24$',
          dice: 'Cortamos cada mitad en dos. Ahora son dos cuartos, pero ¡mide exactamente lo mismo!' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }], cuenta: '$\\tfrac12 = \\tfrac24 = \\tfrac48$',
          dice: 'Otro corte más y quedan cuatro octavos. Multiplicar arriba y abajo por lo mismo no cambia el valor.' },
        { barras: [{ n: 10, d: 12, label: '10/12' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac{10}{12} = \\tfrac56$',
          dice: 'Simplificar es devolverse: si dividimos arriba y abajo entre 2, diez doceavos se vuelven cinco sextos.' },
      ],
      idea: 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción **equivalente**: la misma cantidad.' },
    { cap: 1, tipo: 'barras', meta: [1, 3], d: 3, cortar: true, dpide: 12,
      texto: '**Tu turno.** ¿Cómo se vería un tercio en una barra de 12 pedazos? Córtala con la regla de abajo y llénala.',
      idea: 'Un tercio son cuatro doceavos: $\\tfrac13 = \\tfrac{4}{12}$.' },

    // ---- Comparar y sumar ----
    { cap: 2, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Para comparar o sumar fracciones hay un truco: usar **partes del mismo tamaño**.',
      momentos: [
        { barras: [{ n: 5, d: 6, label: '5/6' }, { n: 4, d: 5, label: '4/5' }], dice: '¿Cuál es mayor, 5/6 o 4/5? A simple vista cuesta decidir, porque los pedazos no miden igual.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 = \\tfrac{25}{30} \\quad \\tfrac45 = \\tfrac{24}{30}$',
          dice: 'Cortemos las dos barras en treinta partes iguales. Ahora basta con contar: 25 contra 24.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 > \\tfrac45$',
          dice: 'Gana 5/6, por muy poquito. Un atajo es multiplicar en cruz: 5 por 5 da 25, y 4 por 6 da 24.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 1, d: 3, label: '1/3' }], cuenta: '$\\tfrac12 + \\tfrac13$',
          dice: 'Con la suma ocurre igual: un medio y un tercio no se pueden juntar así, porque son pedazos distintos.' },
        { barras: [{ n: 3, d: 6, label: '3/6' }, { n: 2, d: 6, label: '2/6' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac36 + \\tfrac26 = \\tfrac56$',
          dice: 'En sextos sale fácil: tres más dos, cinco sextos. Sumar arriba y abajo daría 2/5, y eso está mal.' },
      ],
      idea: 'Para comparar o sumar, primero partes del mismo tamaño (el mismo denominador); luego se cuentan.' },
    { cap: 2, tipo: 'barras', meta: [7, 10], d: 2, cortar: true,
      texto: '**Tu turno.** Suma un medio y un quinto. Busca un corte en el que quepan los dos y llena el resultado.',
      idea: 'En décimos: $\\tfrac12 + \\tfrac15 = \\tfrac{5}{10} + \\tfrac{2}{10} = \\tfrac{7}{10}$.' },

    // ---- La fracción de una cantidad ----
    { cap: 3, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Ahora la barra va a valer algo. Así se calcula **la fracción de una cantidad**.',
      momentos: [
        { barras: [{ n: 0, d: 1, total: 20 }], dice: 'Imagina que son 20 dulces y quieres tres cuartos. ¿Cuántos te tocan?' },
        { barras: [{ n: 0, d: 4, total: 20 }], cuenta: '$20 \\div 4 = 5$', dice: 'Los repartimos en 4 grupos iguales: quedan 5 en cada uno.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\text{ de } 20 = 3 \\cdot 5 = 15$',
          dice: 'Tomas 3 grupos: son 15 dulces. Dividimos entre el de abajo y multiplicamos por el de arriba.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\cdot 20 = \\tfrac{60}{4} = 15$',
          dice: 'Si prefieres, multiplica primero y divide después: llegas al mismo resultado.' },
      ],
      idea: 'La fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador.' },
    { cap: 3, tipo: 'barras', meta: [5, 6], d: 6, total: 42,
      texto: '**Tu turno.** En un viaje de 42 km ya recorriste cinco sextos. Marca esa parte y descubre cuántos kilómetros llevas.',
      idea: 'Cada sexto son 7 km: $\\tfrac56 \\text{ de } 42 = 35$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'barras', meta: [2, 3], d: 1, cortar: true, total: 24,
      texto: 'Ana se lleva dos tercios de una cinta de 24 m. Corta la cinta y toma su parte: ¿cuántos metros le tocan?',
      idea: 'Cada tercio son 8 m: Ana se lleva $\\tfrac23 \\text{ de } 24 = 16$ m.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-2', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Partes iguales, fracciones equivalentes, comparar y sumar con el mismo denominador, y la fracción de una cantidad.' },
  ],
};
;
//#archivo js/explora-pu-cm-3.js
// Preuniversitario · pu-cm-3 «Decimales y porcentajes»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva;
// escena «cien» en js/explora-numeros.js). Los ejemplos no son los de los ejercicios de la lección (2/5, 0.625, 5/6, 21 de 60,
// 75 % de 16, 15 % de 40, 25 % de 120, 3/5, el 80 % y el 45 % de una elección, el tanque con 14 litros…).
EXPLORA['pu-cm-3'] = {
  caps: ['De cada 100', 'Fracción, decimal y porcentaje', 'El porcentaje de una cantidad', 'Subir y bajar', 'Ahora sí, un problema'],
  pasos: [
    // ---- De cada 100 ----
    { cap: 0, tipo: 'muestra', escena: 'cien', en: {},
      texto: '¿Qué significa **por ciento**? Significa «de cada 100», y aquí lo vas a ver.',
      momentos: [
        { k: 0, dice: 'Esta cuadrícula tiene 100 casillas y todas juntas forman el total.' },
        { k: 30, cuenta: '$30\\,\\%$', dice: 'Si pintamos 30, tenemos el 30 por ciento. Así de simple.' },
        { k: 100, cuenta: '$100\\,\\% = 1$', dice: 'Cuando se pintan todas llegamos al 100 %, que es el total completo.' },
        { k: 50, cuenta: '$50\\,\\% = \\tfrac12$', dice: 'Y con 50 casillas pintadas queda justo la mitad: el 50 %.' },
      ],
      idea: 'Por ciento es «de cada 100»: el $100\\,\\%$ es el total.' },
    { cap: 0, tipo: 'cien', meta: 45,
      texto: '**Tu turno.** Ahora pinta el 45 %, arrastrando sobre la cuadrícula.',
      idea: '45 de cada 100 casillas: $45\\,\\%$.' },

    // ---- Fracción, decimal y porcentaje ----
    { cap: 1, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Lo curioso es que una misma cantidad se puede escribir de **tres formas**.',
      momentos: [
        { k: 20, cuenta: '$\\tfrac15 = \\tfrac{20}{100} = 20\\,\\%$', dice: 'Un quinto de la cuadrícula ocupa 20 casillas, o sea, el 20 %.' },
        { k: 20, cuenta: '$20\\,\\% = 0.20$', dice: 'También son 20 centésimas. Con decimales se escribe 0.20, que es lo mismo que 0.2.' },
        { k: 36, cuenta: '$\\tfrac{9}{25} = \\tfrac{36}{100} = 36\\,\\%$', dice: '¿Y si son 9 de cada 25? Multiplicamos los dos números por 4 y quedan 36 de cada 100: el 36 %.' },
        { k: 36, cuenta: '$9 \\div 25 = 0.36$', dice: 'Dividir también sirve: 9 entre 25 da 0.36. Corremos el punto dos lugares y sale 36 %.' },
      ],
      idea: 'Fracción, decimal y porcentaje son tres formas de lo mismo: $\\tfrac15 = 0.2 = 20\\,\\%$.' },
    { cap: 1, tipo: 'cien', meta: 65,
      texto: '**Tu turno.** Intenta pintar 13 de cada 20 casillas de la cuadrícula. ¿Qué porcentaje es?',
      idea: '$\\tfrac{13}{20} = \\tfrac{65}{100} = 65\\,\\%$.' },

    // ---- El porcentaje de una cantidad ----
    { cap: 2, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Veamos cómo sacar **el porcentaje de una cantidad**. Digamos que la cuadrícula vale 50 000 pesos.',
      momentos: [
        { k: 100, cuenta: '$50\\,000 \\div 100 = 500$', dice: 'Repartimos ese dinero entre las 100 casillas, y a cada una le tocan 500 pesos.' },
        { k: 10, cuenta: '$10\\,\\% \\text{ de } 50\\,000 = 5\\,000$', dice: 'Para el 10 % tomamos 10 casillas: 5 000 pesos. Es la décima parte del total.' },
        { k: 15, cuenta: '$15\\,\\% = 5\\,000 + 2\\,500 = 7\\,500$', dice: 'Con eso armamos el 15 %: al 10 % le sumamos su mitad, el 5 %. Son 7 500 pesos.' },
        { k: 15, cuenta: '$0.15 \\cdot 50\\,000 = 7\\,500$', dice: 'Hay un camino directo: escribir el porcentaje como decimal y multiplicarlo por la cantidad.' },
        { k: 25, cuenta: '$12 \\div 48 = 0.25 = 25\\,\\%$', dice: 'Al revés también funciona. ¿Qué porcentaje es 12 de 48? Dividimos 12 entre 48: da 0.25, el 25 %.' },
      ],
      idea: 'El porcentaje de una cantidad: el porcentaje en decimal por la cantidad. El $10\\,\\%$ corre el punto.' },
    { cap: 2, tipo: 'cien', meta: 30, total: 240,
      texto: '**Tu turno.** Esta vez la cuadrícula vale 240. Pinta el 30 % y mira cuánto es.',
      idea: '$0.30 \\cdot 240 = 72$.' },

    // ---- Subir y bajar ----
    { cap: 3, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Los precios suben y bajan todo el tiempo. Vas a ver que **subir y bajar** un porcentaje es multiplicar.',
      momentos: [
        { k: 100, dice: 'Unos tenis cuestan 200 000 pesos y les hacen un descuento del 20 %.' },
        { k: 100, quita: 20, cuenta: '$200\\,000 \\cdot 0.8 = 160\\,000$', dice: 'Quitamos 20 casillas y queda el 80 %. Por eso, bajar un 20 % es multiplicar por 0.8.' },
        { k: 80, cuenta: '$\\times 1.1$', dice: 'Después, el precio sube un 10 %. Ojo: ese 10 % sale del precio rebajado, no del original.' },
        { k: 88, cuenta: '$0.8 \\cdot 1.1 = 0.88$', dice: 'El 10 % de 80 son 8 casillas, y quedamos en 88 %. ¡No es lo mismo que bajar 10!' },
        { k: 80, cuenta: '$160\\,000 \\div 0.8 = 200\\,000$', dice: '¿Cómo volver al precio original? Si 160 000 es el 80 %, dividimos entre 0.8.' },
        { k: 100, cuenta: '$80 \\cdot 1.25 = 100$', dice: 'Y para volver de 80 a 100 se suben 20, la cuarta parte de 80: un 25 %, ¡no un 20 %!' },
      ],
      idea: 'Bajar un porcentaje es multiplicar por menos de 1; subir, por más de 1. Los cambios seguidos se multiplican.' },
    { cap: 3, tipo: 'cien', meta: 60, k: 100,
      texto: '**Tu turno.** Una batería llena pierde el 40 % de su carga. Deja pintado solo lo que queda.',
      idea: 'Perder el $40\\,\\%$ deja el $60\\,\\%$: se multiplica por $0.6$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'cien', meta: 55, total: 600,
      texto: 'De 600 hinchas en el estadio, el 55 % llevaba la camiseta local. La cuadrícula representa a los 600: pinta ese porcentaje. ¿Cuántos son?',
      idea: 'Cada casilla son 6 hinchas: $0.55 \\cdot 600 = 330$.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-3', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'De cada 100, las tres formas de escribirlo, el porcentaje de una cantidad y subir o bajar multiplicando.' },
  ],
};
