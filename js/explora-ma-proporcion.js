// Preicfes · Matemáticas · mundo icf-ma-proporcion: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos. Cuatro puestas en escena:
// 1 · la mesa del cartógrafo (grupos, recetas, cintas, planos y la baldosa que se agranda), 2 · la tienda (cuadrícula de cien, piezas,
// factores y el ahorro que crece), 3 · la obra (cuadernos, jugos, máquinas, llaves y la recta del precio), 4 · la carretera (lancha,
// cambio de moneda, tramos, persecución, minutos y la gráfica distancia–tiempo).
const PRX = (() => {
  const texMil = x => simMil(x).replace(/ /g, '\\,');
  const ejes = (K, x0, y0, w, h, ex, ey) => K.l(x0, y0, x0 + w, y0, 'lm') + K.l(x0, y0, x0, y0 - h, 'lm') + K.t(x0 + w, y0 + 16, ex, 's tm', 'end') + K.t(x0 + 4, y0 - h - 4, ey, 's tm', 'start');
  return { texMil, ejes };
})();

// ═══════════════════════════════════════════════════════ Lección 1 · la mesa del cartógrafo ═══════════════════════════════════
SIM.modelos['pr-grupos'] = {
  alto: 140, v: { a: 12, b: 18, g: 1 },
  mandos: { g: { min: 1, max: 6, paso: 1, et: 'Tamaño de cada grupo' } },
  calc: v => ({ ok: v.a % v.g === 0 && v.b % v.g === 0 }),
  dib(v, K, c) {
    let h = K.t(170, 18, 'grupos iguales en las dos filas', 's tm');
    [[v.a, 52, 'fA'], [v.b, 104, 'fG']].forEach(([n, y, cls]) => {
      const llenos = Math.floor(n / v.g);
      for (let q = 0; q < llenos; q++) h += K.r(26 + q * v.g * 16 - 7, y - 11, v.g * 16 - 2, 22, 'fc', 6);
      for (let i = 0; i < n; i++) h += K.c(26 + i * 16, y, 5, i < llenos * v.g ? cls : 'fM');
    });
    return h + K.t(170, 134, c.ok ? `${v.a / v.g} : ${v.b / v.g}` : 'sobran puntos', c.ok ? 'ta' : 'tf');
  },
  lee: (v, c) => (c.ok ? `$${v.a} : ${v.b} = ${v.a / v.g} : ${v.b / v.g}$` : `$${v.a} \\div ${v.g}$ o $${v.b} \\div ${v.g}$ no da exacto`),
  dice: (v, c) => (v.g === 6 ? 'Grupos de 6 caben exactos en las dos: 12 : 18 = 2 : 3, la forma más corta.'
    : c.ok ? `Grupos de ${v.g} caben exactos: queda ${v.a / v.g} : ${v.b / v.g}. ¿Sirve un grupo más grande?` : `Con grupos de ${v.g} sobran puntos: ese tamaño no parte las dos filas.`),
};

SIM.modelos['pr-receta'] = {
  alto: 140, v: { k: 1 },
  mandos: { k: { min: 1, max: 5, paso: 1, et: 'Veces la receta' } },
  calc: v => ({ ha: 2 * v.k, le: 3 * v.k }),
  dib(v, K, c) {
    let h = K.t(12, 46, 'harina', 's', 'start') + K.t(12, 96, 'leche', 's', 'start');
    for (let i = 0; i < c.ha; i++) h += K.r(64 + i * 17, 32, 13, 20, 'fz', 3);
    for (let i = 0; i < c.le; i++) h += K.r(64 + i * 17, 82, 13, 20, 'fg', 3);
    return h + K.t(170, 128, `diferencia ${c.le - c.ha} · razón ${c.ha} : ${c.le}`, 's tm');
  },
  lee: (v, c) => `$${c.ha} : ${c.le} = 2 : 3$`,
  dice: (v, c) => `${c.ha} de harina y ${c.le} de leche: la leche lleva ${c.le - c.ha} más, pero la razón sigue en 2 : 3.`,
};

SIM.modelos['pr-cinta'] = {
  alto: 130, v: { m: 0 },
  mandos: { m: { min: 0, max: 5, paso: 0.5, et: 'Metros de cinta' } },
  calc: v => ({ cm: Math.round(v.m * 100) }),
  dib(v, K, c) {
    let h = K.r(26, 54, 56 * v.m, 22, 'fg', 2) + K.l(26, 54, 306, 54, 'lm') + K.l(26, 76, 306, 76, 'lm');
    for (let k = 0; k <= 50; k++) h += K.l(26 + k * 5.6, 54, 26 + k * 5.6, k % 10 === 0 ? 70 : k % 5 === 0 ? 64 : 59, 'lm');
    for (let m = 0; m <= 5; m++) h += K.t(26 + m * 56, 94, `${m} m`, 's tm') + K.t(26 + m * 56, 44, `${m * 100}`, 's tm');
    return h + K.t(26, 18, 'centímetros', 's tm', 'start') + K.t(26 + 56 * v.m, 118, `${simV(v.m)} m`, 's ta');
  },
  lee: (v, c) => `$${simX(v.m)}\\ \\text{m} = ${c.cm}\\ \\text{cm}$`,
  dice: (v, c) => `${simV(v.m)} m de cinta son ${c.cm} cm: cada metro tiene 100 cm.`,
};

SIM.modelos['pr-reparto'] = {
  alto: 140, v: { a: 1, b: 4, T: 60, c: 0 },
  mandos: { c: { min: 0, max: 100, paso: 1, et: 'Dónde va el corte' } },
  calc: v => { const parte = v.T / (v.a + v.b); return { parte, meta: v.a * parte, sale: v.c > v.T }; },
  dib(v, K, c) {
    const X = n => 30 + Math.min(n, v.T) / v.T * 280;
    let h = K.r(30, 58, X(v.c) - 30, 28, 'fA', 3) + K.r(X(v.c), 58, 310 - X(v.c), 28, 'fG', 3);
    for (let i = 1; i < v.a + v.b; i++) h += K.l(30 + i * 280 / (v.a + v.b), 52, 30 + i * 280 / (v.a + v.b), 92, 'lm d');
    h += K.l(X(v.c), 44, X(v.c), 100, 'la gr') + K.t(30, 40, `${Math.min(v.c, v.T)}`, 's ta', 'start') + K.t(310, 40, `${Math.max(0, v.T - v.c)}`, 's tg', 'end');
    return h + K.t(170, 124, `${v.T} en razón ${v.a} : ${v.b}: los trazos marcan ${v.a + v.b} partes`, 's tm');
  },
  lee: (v, c) => `$${Math.min(v.c, v.T)} : ${Math.max(0, v.T - v.c)}$${v.c === c.meta ? ` $= ${v.a} : ${v.b}$` : ''}`,
  dice: (v, c) => (c.sale ? `El corte se salió: la barra solo tiene ${v.T}.` : v.c === c.meta ? `Una parte vale ${c.parte}: ${v.a} ${v.a === 1 ? 'parte es' : 'partes son'} ${c.meta} y ${v.b} partes son ${v.T - c.meta}.`
    : `Queda ${v.c} : ${v.T - v.c}; a la izquierda van ${v.a} de las ${v.a + v.b} partes iguales.`),
};

SIM.modelos['pr-plano'] = {
  alto: 160, v: { esc: 50, real: 200, cm: 0 },
  mandos: { cm: { min: 0, max: 8, paso: 0.5, et: 'Alto de la puerta en el plano (cm)' } },
  calc: v => ({ m: v.cm * v.esc / 100 }),
  dib(v, K, c) {
    let h = K.r(16, 12, 180, 140, 'fc', 4);
    for (let y = 148; y > 14; y -= 16) h += K.l(16, y, 196, y, 'lr');
    h += K.r(84, 148 - v.cm * 16, 40, v.cm * 16, 'fz', 1) + K.t(24, 28, `plano 1 : ${v.esc}`, 's tm', 'start');
    h += K.t(270, 24, 'de verdad', 's tm') + K.r(252, 148 - v.real / 100 * 56, 36, v.real / 100 * 56, 'fG', 2) + K.c(306, 148 - 92, 7, 'fA') + K.r(300, 148 - 84, 12, 84, 'fA', 4);
    return h + K.t(270, 158, `${simV(v.real / 100)} m`, 's tg');
  },
  lee: (v, c) => `$${simX(v.cm)} \\cdot ${v.esc} = ${simX(v.cm * v.esc)}\\ \\text{cm} = ${simX(c.m)}\\ \\text{m}$`,
  dice: (v, c) => `En el plano mide ${simV(v.cm)} cm; de verdad serían ${simV(c.m)} m. La puerta mide ${simV(v.real / 100)} m.`,
};

SIM.modelos['pr-maqueta'] = {
  alto: 150, v: { k: 1 },
  mandos: { k: { min: 1, max: 4, paso: 1, et: 'Veces que crece cada lado' } },
  calc: v => ({ area: v.k * v.k }),
  dib(v, K, c) {
    let h = K.r(24, 60, 24, 24, 'fg', 2) + K.t(36, 104, 'baldosa', 's tm');
    for (let i = 0; i < v.k; i++) for (let j = 0; j < v.k; j++) h += K.r(130 + i * 24, 18 + j * 24, 23, 23, i === 0 && j === 0 ? 'fg' : 'fa', 2);
    return h + K.t(250, 60, `lado × ${v.k}`, 's ta', 'start') + K.t(250, 82, `área × ${c.area}`, 's tg', 'start') + K.t(178, 140, c.area === 1 ? 'cabe 1 baldosa' : `caben ${c.area} baldosas`, 's tm');
  },
  lee: (v, c) => `$\\text{lado} \\cdot ${v.k} \\;\\Rightarrow\\; \\text{área} \\cdot ${v.k}^2 = ${c.area}$`,
  dice: (v, c) => (v.k === 1 ? 'Lado por 1: la baldosa grande es igual a la pequeña.' : `El lado creció ${v.k} veces y caben ${v.k} filas de ${v.k}: el área creció ${c.area} veces.`),
};

// ═══════════════════════════════════════════════════════ Lección 2 · la tienda ═══════════════════════════════════════════════
SIM.modelos['pr-cien'] = {
  alto: 140, v: { p: 0 },
  mandos: { p: { min: 0, max: 100, paso: 5, et: 'Cuadritos pintados de cada cien' } },
  calc: v => ({ d: v.p / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k < 100; k++) h += K.r(24 + (k % 10) * 12, 14 + Math.floor(k / 10) * 12, 11, 11, k < v.p ? 'fg' : 'fc', 1);
    return h + K.t(240, 44, `${v.p} %`, 'ta') + K.t(240, 74, `${v.p}/100`, 's') + K.t(240, 104, simV(c.d), 's tg');
  },
  lee: (v, c) => `$${v.p}\\% = \\tfrac{${v.p}}{100} = ${simX(c.d)}$`,
  dice: (v, c) => `${v.p} de cada 100 cuadritos: como decimal, ${simV(c.d)}.`,
};

SIM.modelos['pr-piezas'] = {
  alto: 130, v: { T: 900, d: 0, u: 0 },
  mandos: { d: { min: 0, max: 9, paso: 1, et: 'Piezas del 10 %' }, u: { min: 0, max: 9, paso: 1, et: 'Piezas del 1 %' } },
  calc: v => ({ pct: 10 * v.d + v.u, val: (10 * v.d + v.u) * v.T / 100 }),
  dib(v, K, c) {
    let h = K.r(30, 34, 280, 26, 'fc', 3);
    for (let i = 0; i < v.d; i++) h += K.r(30 + i * 28, 34, 27, 26, 'fA', 2);
    for (let i = 0; i < v.u; i++) h += K.r(30 + v.d * 28 + i * 2.8, 34, 2.4, 26, 'fG', 0);
    return h + K.t(30, 24, `${v.T} en total`, 's tm', 'start') + K.t(30, 88, `una del 10 % = ${v.T / 10}`, 's ta', 'start') + K.t(30, 110, `una del 1 % = ${v.T / 100}`, 's tg', 'start') + K.t(310, 99, `${c.pct} % = ${simV(c.val)}`, 's', 'end');
  },
  lee: (v, c) => `$${v.d} \\cdot ${v.T / 10} + ${v.u} \\cdot ${v.T / 100} = ${simX(c.val)}$`,
  dice: (v, c) => `${v.d} piezas del 10 % y ${v.u} del 1 %: el ${c.pct} % de ${v.T} es ${simV(c.val)}.`,
};

SIM.modelos['pr-total'] = {
  alto: 130, v: { parte: 9, pct: 30, T: 10 },
  mandos: { T: { min: 10, max: 60, paso: 1, et: 'Total que supones' } },
  calc: v => ({ sale: v.pct * v.T / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.r(30 + i * 28, 44, 27, 28, i < v.pct / 10 ? 'fg' : 'fc', 2);
    h += K.t(30 + v.pct / 10 * 14, 36, `${v.pct} % = ${simV(c.sale)}`, 's ta') + K.t(310, 36, `total ${v.T}`, 's tm', 'end');
    return h + K.r(100, 96, 140, 26, 'fz', 6) + K.t(170, 114, `${v.parte} son el ${v.pct} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.pct}}{100} \\cdot ${v.T} = ${simX(c.sale)}$`,
  dice: (v, c) => (simCasi(c.sale, v.parte) ? `El ${v.pct} % de ${v.T} es ${v.parte}: el 10 % vale ${simV(v.parte * 10 / v.pct)} y el total, 10 veces eso.` : `Si el total fuera ${v.T}, el ${v.pct} % sería ${simV(c.sale)}, no ${v.parte}.`),
};

SIM.modelos['pr-factor'] = {
  alto: 120, v: { P: 50, f: 1 },
  mandos: { f: { min: 0.5, max: 1.5, paso: 0.05, et: 'Factor que multiplica el precio' } },
  calc: v => ({ n: v.P * v.f, cambio: Math.round(Math.abs(1 - v.f) * 100) }),
  dib(v, K, c) {
    return K.t(20, 26, 'antes', 's tm', 'start') + K.r(80, 12, v.P * 3.2, 22, 'fg', 3) + K.t(86 + v.P * 3.2, 28, `${v.P}`, 's', 'start')
      + K.t(20, 76, 'ahora', 's tm', 'start') + K.r(80, 62, c.n * 3.2, 22, 'fA', 3) + K.t(Math.min(300, 86 + c.n * 3.2), 78, simV(c.n), 's', c.n * 3.2 > 214 ? 'end' : 'start') + K.t(170, 112, `× ${simV(v.f)}`, 'ta');
  },
  lee: (v, c) => `$${v.P} \\cdot ${simX(v.f)} = ${simX(c.n)}$`,
  dice: (v, c) => (simCasi(v.f, 1) ? 'Por 1 el precio no cambia.' : `× ${simV(v.f)}: el precio ${v.f < 1 ? 'baja' : 'sube'} ${c.cambio} % y queda en ${simV(c.n)} mil.`),
};

SIM.modelos['pr-cortes'] = {
  alto: 150, v: { N: 400, a: 25, b: 40, o: 0 },
  mandos: { o: { min: 0, max: 100, paso: 5, et: 'Los de once que juegan fútbol' } },
  calc: v => { const F = v.N * v.a / 100; return { F, pct: v.o / F * 100, meta: F * v.b / 100 }; },
  dib(v, K, c) {
    const w = v.a / 100 * 280;
    let h = K.t(30, 22, `colegio: ${v.N}`, 's tm', 'start') + K.r(30, 30, 280, 22, 'fc', 3) + K.r(30, 30, w, 22, 'fA', 3) + K.t(30 + w / 2, 46, `${c.F}`, 's');
    h += K.l(30, 52, 30, 92, 'lm d') + K.l(30 + w, 52, 310, 92, 'lm d') + K.t(310, 82, 'los de fútbol, en grande', 's tm', 'end');
    h += K.r(30, 94, 280, 24, 'fA', 3) + K.r(30, 94, Math.min(1, v.o / c.F) * 280, 24, 'fG', 3);
    return h + K.t(170, 140, `${v.o} de ${c.F}: el ${simV(c.pct)} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.o}}{${c.F}} = ${simX(c.pct)}\\%$`,
  dice: (v, c) => (v.o === c.meta ? `El ${v.b} % de los ${c.F} de fútbol son ${c.meta}: se saca del grupo, no del colegio.` : `${v.o} de los ${c.F} de fútbol son el ${simV(c.pct)} %; deben ser el ${v.b} %.`),
};

SIM.modelos['pr-ahorro'] = {
  alto: 160, v: { C: 100, r: 10, n: 0 },
  mandos: { n: { min: 0, max: 5, paso: 1, et: 'Años que pasan' } },
  calc: v => ({ S: v.C * (1 + v.r / 100) ** v.n }),
  dib(v, K, c) {
    let h = K.l(26, 140, 320, 140, 'lm');
    for (let k = 0; k <= v.n; k++) {
      const s = v.C * (1 + v.r / 100) ** k, hh = s * 0.75;
      h += K.r(40 + k * 52, 140 - hh, 32, hh, k === v.n ? 'fg' : 'fa', 3) + K.t(56 + k * 52, 136 - hh, simV(Math.round(s * 10) / 10), 's tm') + K.t(56 + k * 52, 156, `año ${k}`, 's tm');
    }
    return h;
  },
  lee: (v, c) => `$${v.C} \\cdot ${simX(1 + v.r / 100)}^{${v.n}} = ${simX(c.S)}$`,
  dice: (v, c) => (v.n === 0 ? `Hoy hay ${v.C}: mueve los años y mira cuánto crece.` : `En ${v.n} años hay ${simV(c.S)}: un ${simV((c.S / v.C - 1) * 100)} % más. Cada año se gana sobre lo ganado.`),
};

// ═══════════════════════════════════════════════════════ Lección 3 · la obra ═════════════════════════════════════════════════
SIM.modelos['pr-unitario'] = {
  alto: 140, v: { k: 6, P: 21000, n: 1 },
  mandos: { n: { min: 1, max: 10, paso: 1, et: 'Cuadernos' } },
  calc: v => ({ u: v.P / v.k, tot: v.P / v.k * v.n }),
  dib(v, K, c) {
    let h = K.t(20, 22, `${v.k} cuadernos cuestan ${simMil(v.P)}`, 's tm', 'start');
    for (let i = 0; i < v.n; i++) h += K.r(20 + i * 30, 40, 24, 40, i < v.k ? 'fa' : 'fg', 3) + K.l(24 + i * 30, 48, 40 + i * 30, 48, 'lm');
    return h + K.r(90, 98, 160, 30, 'fz', 6) + K.t(170, 118, `${simMil(c.tot)} pesos`, 's');
  },
  lee: (v, c) => `$${v.n} \\cdot ${PRX.texMil(c.u)} = ${PRX.texMil(c.tot)}$`,
  dice: (v, c) => `Uno vale ${simMil(v.P)} ÷ ${v.k} = ${simMil(c.u)}: ${v.n} cuestan ${simMil(c.tot)} pesos.`,
};

SIM.modelos['pr-tabla'] = {
  alto: 160, v: { j: 2, P: 7, n: 0 },
  mandos: { n: { min: 0, max: 10, paso: 1, et: 'Jugos' } },
  calc: v => ({ u: v.P / v.j, tot: v.P / v.j * v.n }),
  dib(v, K, c) {
    const X = n => 40 + n * 26, Y = p => 140 - p * 3.4;
    let h = PRX.ejes(K, 40, 140, 280, 126, 'jugos', 'mil');
    for (let n = 1; n <= 10; n++) h += K.c(X(n), Y(n * c.u), 2.5, n <= v.n ? 'fA' : 'fM');
    h += K.l(X(0), Y(0), X(v.n), Y(c.tot), 'la') + K.l(X(v.n), 140, X(v.n), Y(c.tot), 'lm d');
    return h + K.t(X(v.n), Y(c.tot) - 8, simV(c.tot), 's ta');
  },
  lee: (v, c) => `$${v.n} \\cdot ${simX(c.u)} = ${simX(c.tot)}$`,
  dice: (v, c) => `Un jugo vale ${v.P} ÷ ${v.j} = ${simV(c.u)} mil: ${v.n} jugos valen ${simV(c.tot)} mil.`,
};

SIM.modelos['pr-maquinas'] = {
  alto: 150, v: { u: 5, m: 1, h: 1 },
  mandos: { m: { min: 1, max: 6, paso: 1, et: 'Máquinas' }, h: { min: 1, max: 8, paso: 1, et: 'Horas' } },
  calc: v => ({ p: v.m * v.h * v.u }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < v.m; i++) h += K.r(20 + i * 50, 24, 40, 34, 'fz', 5) + K.c(40 + i * 50, 41, 9, 'fc');
    h += K.t(20, 82, `${v.h} h`, 's tm', 'start') + K.r(30, 96, 280, 18, 'fc', 3) + K.r(30, 96, c.p / 240 * 280, 18, 'fg', 3);
    return h + K.l(30 + 120 / 240 * 280, 90, 30 + 120 / 240 * 280, 120, 'lf d') + K.t(170, 140, `${c.p} piezas`, 's');
  },
  lee: (v, c) => `$${v.m} \\cdot ${v.h} \\cdot ${v.u} = ${c.p}$`,
  dice: (v, c) => `${v.m} máquinas en ${v.h} horas sacan ${c.p} piezas; una máquina saca ${v.u} por hora.`,
};

SIM.modelos['pr-inversa'] = {
  alto: 150, v: { W: 180, q: 6 },
  mandos: { q: { min: 3, max: 30, paso: 3, et: 'Litros por minuto de la llave' } },
  calc: v => ({ t: v.W / v.q }),
  dib(v, K, c) {
    const w = v.q * 8, hh = c.t * 2;
    return K.l(40, 144, 320, 144, 'lm') + K.l(40, 144, 40, 18, 'lm') + K.r(40, 144 - hh, w, hh, 'ag2', 0) + K.t(40 + w / 2, 140 - hh, `${simV(c.t)} min`, 's ta')
      + K.t(316, 136, 'litros por minuto', 's tm', 'end') + K.t(320, 30, `área = ${v.W}`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.q} \\cdot ${simX(c.t)} = ${v.W}$`,
  dice: (v, c) => `A ${v.q} litros por minuto tarda ${simV(c.t)} min: el producto siempre da ${v.W}.`,
};

SIM.modelos['pr-recta'] = {
  alto: 150, v: { u: 1 },
  mandos: { u: { min: 1, max: 6, paso: 1, et: 'Precio de un kilo (mil)' } },
  calc: v => ({ fin: 5 * v.u }),
  dib(v, K, c) {
    const X = k => 40 + k * 52, Y = p => 136 - p * 3.9;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'kilos', 'mil');
    for (let k = 1; k <= 5; k++) h += K.c(X(k), Y(k * v.u), 3, 'fA') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(5), Y(c.fin), 'la gr') + K.t(X(5), Y(c.fin) - 8, `${c.fin}`, 's ta');
  },
  lee: v => `$\\text{precio} = ${v.u} \\cdot \\text{kilos}$`,
  dice: v => `Cada kilo suma ${v.u} mil: la recta sale del cero y sube ${v.u} por cada paso.`,
};

// ═══════════════════════════════════════════════════════ Lección 4 · la carretera ═══════════════════════════════════════════
SIM.modelos['pr-viaje'] = {
  alto: 120, v: { vel: 40, t: 0 },
  mandos: { t: { min: 0, max: 4, paso: 0.25, et: 'Horas de viaje' } },
  calc: v => ({ d: v.vel * v.t }),
  dib(v, K, c) {
    const X = km => 20 + km / 160 * 300;
    let h = K.r(14, 44, 312, 30, 'ag', 4);
    for (let k = 0; k <= 160; k += 20) h += K.l(X(k), 78, X(k), 84, 'lm') + K.t(X(k), 98, k, 's tm');
    return h + K.p([[X(c.d) - 16, 54], [X(c.d) + 12, 54], [X(c.d) + 18, 46], [X(c.d) - 10, 46]], 'fA') + K.t(170, 114, 'kilómetros', 's tm') + K.t(320, 26, `${v.vel} km/h`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.vel} \\cdot ${simX(v.t)} = ${simX(c.d)}\\ \\text{km}$`,
  dice: (v, c) => `En ${simV(v.t)} h a ${v.vel} km/h la lancha lleva ${simV(c.d)} km.`,
};

SIM.modelos['pr-cambio'] = {
  alto: 140, v: { tasa: 4000, d: 0 },
  mandos: { d: { min: 0, max: 60, paso: 5, et: 'Dólares' } },
  calc: v => ({ p: v.d * v.tasa }),
  dib(v, K, c) {
    let h = K.t(20, 22, `1 dólar = ${simMil(v.tasa)} pesos`, 's tm', 'start');
    for (let i = 0; i < v.d / 5; i++) h += K.r(24 + i * 22, 44, 18, 40, 'fa', 2);
    return h + K.r(70, 100, 200, 30, 'fz', 6) + K.t(170, 120, `${simMil(c.p)} pesos`, 's');
  },
  lee: (v, c) => `$${v.d} \\cdot ${PRX.texMil(v.tasa)} = ${PRX.texMil(c.p)}$`,
  dice: (v, c) => `${v.d} dólares son ${simMil(c.p)} pesos: cada dólar vale ${simMil(v.tasa)}.`,
};

SIM.modelos['pr-media'] = {
  alto: 140, v: { d: 240, v1: 80, v2: 40 },
  mandos: { v2: { min: 20, max: 120, paso: 10, et: 'Velocidad del segundo tramo (km/h)' } },
  calc: v => { const t1 = v.d / v.v1, t2 = v.d / v.v2; return { t1, t2, m: 2 * v.d / (t1 + t2) }; },
  dib(v, K, c) {
    return K.t(20, 22, 'horas de cada tramo', 's tm', 'start') + K.r(60, 34, c.t1 * 20, 22, 'fA', 3) + K.t(24, 50, `${v.v1}`, 's', 'start')
      + K.r(60, 66, c.t2 * 20, 22, 'fG', 3) + K.t(24, 82, `${v.v2}`, 's', 'start') + K.t(66 + c.t1 * 20, 50, `${simV(c.t1)} h`, 's tm', 'start')
      + K.t(Math.min(300, 66 + c.t2 * 20), 82, `${simV(c.t2)} h`, 's tm', c.t2 * 20 > 230 ? 'end' : 'start') + K.t(170, 124, `media: ${simV(c.m)} km/h`, 's ta');
  },
  lee: (v, c) => `$\\dfrac{${2 * v.d}}{${simX(c.t1)} + ${simX(c.t2)}} = ${simX(c.m)}$`,
  dice: (v, c) => (v.v2 === v.v1 ? `Los dos tramos a ${v.v1}: la media es ${v.v1} km/h.` : `Tramo 2 en ${simV(c.t2)} h: media de ${simV(c.m)} km/h, no el promedio ${simV((v.v1 + v.v2) / 2)}.`),
};

SIM.modelos['pr-alcance'] = {
  alto: 130, v: { vent: 75, va: 40, vb: 65, t: 0 },
  mandos: { t: { min: 0, max: 6, paso: 0.5, et: 'Horas' } },
  calc: v => { const a = v.vent + v.va * v.t, b = v.vb * v.t; return { a, b, gap: a - b }; },
  dib(v, K, c) {
    const X = km => 20 + Math.min(km, 400) / 400 * 300;
    let h = K.r(14, 40, 312, 50, 'fz', 4) + K.l(20, 65, 320, 65, 'ls d');
    h += K.r(X(c.a) - 12, 46, 24, 12, 'fG', 3) + K.r(X(c.b) - 12, 72, 24, 12, 'fA', 3);
    for (let k = 0; k <= 400; k += 100) h += K.t(X(k), 108, k, 's tm');
    return h + K.t(20, 26, `adelante: ${v.va} km/h`, 's tg', 'start') + K.t(320, 26, `atrás: ${v.vb} km/h`, 's ta', 'end');
  },
  lee: (v, c) => `$${v.vent} - ${v.vb - v.va} \\cdot ${simX(v.t)} = ${simX(c.gap)}$`,
  dice: (v, c) => (simCasi(c.gap, 0) ? `A las ${simV(v.t)} h lo alcanza: ${v.vent} km entre ${v.vb - v.va} por hora.` : c.gap > 0 ? `A las ${simV(v.t)} h le faltan ${simV(c.gap)} km: descuenta ${v.vb - v.va} por hora.` : `Ya lo pasó: va ${simV(-c.gap)} km adelante.`),
};

SIM.modelos['pr-minutos'] = {
  alto: 130, v: { km: 9, h: 2, m: 0 },
  mandos: { m: { min: 0, max: 55, paso: 5, et: 'Minutos de más' } },
  calc: v => { const dec = v.h + v.m / 60; return { dec, vel: v.km / dec }; },
  dib(v, K, c) {
    const a = (90 - v.m * 6) * Math.PI / 180;
    let h = K.c(70, 64, 46, 'fc');
    for (let k = 0; k < 12; k++) { const b = (90 - k * 30) * Math.PI / 180; h += K.l(70 + 40 * Math.cos(b), 64 - 40 * Math.sin(b), 70 + 46 * Math.cos(b), 64 - 46 * Math.sin(b), 'lm'); }
    h += K.sec(70, 64, 34, 90 - v.m * 6, 90, 'ag') + K.l(70, 64, 70 + 38 * Math.cos(a), 64 - 38 * Math.sin(a), 'la gr') + K.c(70, 64, 3, 'fk');
    return h + K.t(220, 44, `${v.h} h ${v.m} min`, 's') + K.t(220, 72, `= ${simV(c.dec)} h`, 's ta') + K.t(220, 104, `${simV(c.vel)} km/h`, 's tg');
  },
  lee: (v, c) => `$${v.h} + \\tfrac{${v.m}}{60} = ${simX(c.dec)}\\ \\text{h}$`,
  dice: (v, c) => `${v.h} h ${v.m} min son ${simV(c.dec)} h: ${v.km} km en ese tiempo dan ${simV(c.vel)} km/h.`,
};

SIM.modelos['pr-grafica'] = {
  alto: 150, v: { vel: 20 },
  mandos: { vel: { min: 20, max: 100, paso: 10, et: 'Velocidad (km/h)' } },
  calc: v => ({ fin: 4 * v.vel }),
  dib(v, K, c) {
    const X = h => 40 + h * 65, Y = km => 136 - km * 0.3;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 136, X(k), 140, 'lm') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(4), Y(c.fin), 'la gr') + K.t(X(4) - 4, Y(c.fin) - 6, `${c.fin} km`, 's ta', 'end');
  },
  lee: v => `$\\text{pendiente} = ${v.vel}\\ \\text{km/h}$`,
  dice: v => `A ${v.vel} km/h la recta sube ${v.vel} km por cada hora: más rápido, más empinada.`,
};

// La persecución en la gráfica distancia–tiempo: el camión sale con ventaja y el carro del cero; se cruzan donde lo alcanza.
SIM.modelos['pr-persigue'] = {
  alto: 170, v: { vent: 30, va: 40, vb: 20, T: 3, c: 1, a: 1, m: 1, x: 1, s: 0 },
  mandos: { vb: { min: 20, max: 100, paso: 5, et: 'Velocidad del carro (km/h)' } },
  calc: v => { const km = v.vent + v.va * v.T; return { km, t: v.vb > v.va ? v.vent / (v.vb - v.va) : Infinity, junto: simCasi(v.vb * v.T, km) }; },
  dib(v, K, c) {
    const X = h => 40 + h * 66, Y = km => 146 - km / 300 * 128, fin = Math.min(4, 300 / v.vb);
    let h = PRX.ejes(K, 40, 146, 280, 132, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 146, X(k), 150, 'lm') + (k < 4 ? K.t(X(k), 162, k, 's tm') : '');   // el 4 queda bajo el rótulo «horas»
    for (let km = 100; km <= 300; km += 100) h += K.l(36, Y(km), 40, Y(km), 'lm') + K.t(34, Y(km) + 4, km, 's tm', 'end');
    if (v.c) h += K.l(X(0), Y(v.vent), X(4), Y(v.vent + 4 * v.va), 'lg gr') + K.t(X(0) + 6, Y(v.vent + v.va * 0.7) - 15, 'camión', 's tg', 'start');
    if (v.m) h += K.l(X(v.T), 146, X(v.T), Y(c.km), 'lm d') + K.c(X(v.T), Y(c.km), 4, 'fG') + K.t(X(v.T) - 8, Y(c.km) - 8, `${c.km} km`, 's tg', 'end');
    if (v.a) h += K.l(X(0), Y(0), X(fin), Y(v.vb * fin), 'la gr') + K.t(X(fin) - 4, Y(v.vb * fin) + 17, v.s ? `carro: ${v.vb} km/h` : 'carro', 's ta', 'end');
    if (v.x && c.t <= 4) h += K.c(X(c.t), Y(v.vb * c.t), 6, 'fo') + K.t(X(c.t), Y(v.vb * c.t) - 12, 'lo alcanza', 's to');
    return h;
  },
  lee: (v, c) => `$${v.vent} + ${v.va} \\cdot ${v.T} = ${c.km}$, carro: $${v.vb} \\cdot ${v.T} = ${v.vb * v.T}$`,
  dice: (v, c) => (c.junto ? `A las ${v.T} h los dos están en el km ${c.km}: las rectas se cruzan ahí.`
    : v.vb * v.T < c.km ? `A las ${v.T} h el carro va en ${v.vb * v.T} km y el camión en ${c.km}: le falta.` : `A las ${v.T} h el carro ya va en ${v.vb * v.T} km: lo pasó antes de esa hora.`),
};

// Dos llaves a la vez: el tanque partido en cuadritos; cada hora A llena los suyos y B los suyos, y se suman.
const prMcd = (a, b) => (b ? prMcd(b, a % b) : a);
SIM.modelos['pr-llaves'] = {
  alto: 160, v: { a: 10, b: 15, h: 0, s: 1, f: 0 },
  mandos: { h: { min: 0, max: 8, paso: 1, et: 'Horas abiertas las dos' } },
  calc: v => { const N = v.a * v.b / prMcd(v.a, v.b), pa = N / v.a, pb = N / v.b, echan = (pa + pb) * v.h; return { N, pa, pb, echan, llenos: Math.min(N, echan) }; },
  dib(v, K, c) {
    const cols = c.N <= 12 ? c.N : 10, filas = Math.ceil(c.N / cols), u = Math.min(26, 220 / cols), x0 = 170 - cols * u / 2, base = 132;
    let h = K.t(20, 18, `A sola: ${v.a} h`, 's ta', 'start') + K.t(320, 18, `B sola: ${v.b} h`, 's tg', 'end');
    if (!v.s) h += K.r(x0, base - filas * u, cols * u, filas * u, 'fc', 3);
    else for (let i = 0; i < c.N; i++) {
      const hora = i % (c.pa + c.pb), cls = i >= c.llenos ? 'fc' : hora < c.pa ? 'fA' : 'fG';
      h += K.r(x0 + (i % cols) * u, base - (Math.floor(i / cols) + 1) * u, u - 2, u - 2, cls, 2);
    }
    if (v.f) h += K.t(170, 38, `juntas: ${c.N / (c.pa + c.pb)} h, no ${v.a + v.b} h`, 's to');
    return h + K.t(170, 152, v.s ? `${Math.round(v.h)} h: ${Math.round(c.llenos)} de ${c.N} cuadritos${c.echan > c.N ? ', se rebosa' : ''}` : 'el tanque', 's');
  },
  lee: (v, c) => `$\\tfrac{1}{${v.a}} + \\tfrac{1}{${v.b}} = \\tfrac{${c.pa}}{${c.N}} + \\tfrac{${c.pb}}{${c.N}} = \\tfrac{${c.pa + c.pb}}{${c.N}}$`,
  dice: (v, c) => (v.h === 0 ? `Cada hora A llena ${c.pa} de ${c.N} cuadritos y B, ${c.pb}. Pasa las horas.`
    : c.echan > c.N ? `En ${v.h} h echarían ${c.echan} cuadritos y el tanque tiene ${c.N}: se rebosó.`
      : c.echan === c.N ? `En ${v.h} h llenan los ${c.N} cuadritos: el tanque entero.` : `En ${v.h} h llevan ${c.llenos} de ${c.N} cuadritos: falta.`),
};

// La pintura de una pared ampliada: la pequeña (2 cuadros) gasta 1 tarro; la grande se mide por cuántas pequeñas caben.
const prPared = (v0, K) => {
  const v = { ...v0, w: Math.round(v0.w), h: Math.round(v0.h) };
  const u = 20, cols = 2 * v.w, x0 = 120, base = 140;
  let h = K.t(46, 22, 'pequeña', 's tm') + K.t(46, base + 18, '1 tarro', 's tg');
  for (let i = 0; i < 2; i++) h += K.r(26 + i * u, base - u, u - 2, u - 2, 'fa', 2);
  for (let i = 0; i < cols; i++) for (let j = 0; j < v.h; j++) h += K.r(x0 + i * u, base - (j + 1) * u, u - 2, u - 2, (Math.floor(i / 2) + j * v.w) % 2 ? 'fA' : 'fa', 2);
  h += K.t(x0 + cols * u / 2, 22, 'grande', 's tm') + K.t(x0 + cols * u / 2, base + 18, `ancho × ${v.w}`, 's ta') + K.t(x0 + cols * u + 8, base - v.h * u / 2 + 4, `alto × ${v.h}`, 's ta', 'start');
  if (v.t) { for (let k = 0; k < v.w * v.h; k++) h += K.r(278 + (k % 2) * 22, 34 + Math.floor(k / 2) * 26, 16, 20, 'fG', 3); h += K.t(298, 104, `${v.w * v.h} tarros`, 's tg'); }
  return h;
};

// Un capítulo nuevo detrás de otro de una lección ya detallada: los pasos de los capítulos siguientes corren un número.
const prCapitulo = (id, tras, titulo, pasos) => {
  const L = EXPLORA[id], c = L ? L.caps.indexOf(tras) : -1;
  if (c < 0) return void XP_CAMBIA_FALLA.push(`${id} no tiene el capítulo «${tras}»`);
  L.caps.splice(c + 1, 0, titulo);
  L.pasos = L.pasos.map(p => (p.cap > c ? { ...p, cap: p.cap + 1 } : p));
  const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
  L.pasos.splice(fin + 1, 0, ...pasos.map(p => ({ ...p, cap: c + 1 })));
  if (XP_DETALLE[id]) XP_DETALLE[id] = L.caps.length;
};

// ═══════════════════════════════════════════════════════ los cambios a cada explicación ══════════════════════════════════════
xpCambia('icf-ma-proporcion-1', {
  'Simplifica cada pareja': {
    ...simHaz('pr-grupos', 'En **Fracciones con barras** viste que 12/18 y 2/3 son la misma barra. Aquí igual: busca el grupo más grande que parte **12 : 18** exacto.', { mueve: ['g'], hasta: (c, v) => v.g === 6, sol: { g: 6 } }, 'Una razón se simplifica partiendo las dos cantidades en grupos iguales, como una fracción.'),
    conecta: 'icf-ma-base-2' },
  'En un salón hay 12 niñas': simHaz('pr-receta', 'Una receta lleva **2** tazas de harina por **3** de leche. Hazla para **8** tazas de harina y mira qué cambia y qué no.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Si multiplicas la receta, ¿qué se mantiene igual?', ops: ['La diferencia entre leche y harina', 'La razón harina : leche', 'Las dos cosas'], bien: 1, porque: 'La diferencia creció de 1 a 4 tazas; la razón siguió en 2 : 3.' } },
    'Multiplicar las dos cantidades cambia la diferencia, pero conserva la razón.'),
  'Mueve el punto y escribe': simHaz('pr-cinta', 'Multiplicar por 100 corre el punto dos lugares. Estira la cinta hasta **2.5 m** y mira los centímetros.', { mueve: ['m'], hasta: (c, v) => v.m === 2.5, sol: { m: 2.5 } }, 'Por 10, por 100 o por 1 000: el punto corre a la derecha tantos lugares como ceros.'),
  'Pasa **3.5 m**': simHaz('pr-cinta', 'El cartógrafo mide con una cinta. Estírala hasta que marque **350 cm** y mira cuántos metros son.', { mueve: ['m'], hasta: (c, v) => v.m === 3.5, sol: { m: 3.5 } }, 'Un metro tiene 100 cm: de metros a centímetros se multiplica por 100.'),
  'Reparte 60 en razón 1 : 4': simHaz('pr-reparto', 'Reparte **60** en razón **1 : 4**: pon el corte de la barra.', { v: { a: 1, b: 4, T: 60, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 12, sol: { c: 12 } }, 'Para repartir en razón a : b se cuentan a + b partes iguales y se halla cuánto vale una.'),
  'Una limonada lleva **6** vasos': simHaz('pr-reparto', 'Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos. Corta: agua a la izquierda.', { v: { a: 6, b: 5, T: 55, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 30, sol: { c: 30 },
    predice: { q: 'Con 55 vasos en razón 6 : 5, cada parte vale…', ops: ['5 vasos', '11 vasos', '6 vasos'], bien: 0, porque: 'Son 6 + 5 = 11 partes iguales: 55 ÷ 11 = 5 vasos cada una, y el agua lleva 6 partes.' } }, 'Con el total se cuentan las partes: 55 entre 11 partes da 5 por parte.'),
  'Se reparten **70** kilómetros': simHaz('pr-reparto', 'Con tres partes el primer corte separa una de las otras dos. Reparte **70** en **2 : 3 : 5**: la primera contra las demás va **2 : 8**.', { v: { a: 2, b: 8, T: 70, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 14, sol: { c: 14 },
    predice: { q: 'Para repartir 70 en razón 2 : 3 : 5, una parte vale…', ops: ['7', '35', '10'], bien: 0, porque: 'Son 2 + 3 + 5 = 10 partes iguales: cada una vale 70 ÷ 10 = 7.' } }, 'Con tres partes se cuentan todas (2 + 3 + 5 = 10) y cada corte cae en múltiplos de una parte.'),
  '**Fer** puso **20** mil': simHaz('pr-receta', 'La receta va **2** de harina por **3** de leche. Ya echaste **10** tazas de harina: multiplica la receta hasta igualarlas y lee la leche.', { mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 } }, 'Si conoces una parte, cuentas cuántas veces cabe su número de la razón y multiplicas las otras.'),
  'Plano 1 : 50': simHaz('pr-plano', 'Plano a escala **1 : 50**. Una puerta mide **2 m** de alto: dibújala con su altura en el plano.', { mueve: ['cm'], hasta: (c, v) => v.cm === 4, sol: { cm: 4 } }, 'En escala 1 : 50, cada centímetro del plano son 50 cm de verdad: medio metro.'),
  'Escala **1 : 40 000**': simHaz('pr-plano', 'Otro plano, ahora a escala **1 : 25**. La misma puerta de **2 m**: dibújala con su altura en este plano.', { v: { esc: 25, real: 200, cm: 0 }, mueve: ['cm'], hasta: (c, v) => v.cm === 8, sol: { cm: 8 } }, 'Medida real = medida del dibujo × la escala; al revés se divide: 200 ÷ 25 = 8 cm.'),
  'Resuelve sin caer en las trampas': simHaz('pr-reparto', 'La trampa: dividir entre uno de los números. Reparte **45** en razón **4 : 5**, sin dividir entre 4 ni entre 5.', { v: { a: 4, b: 5, T: 45, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 20, sol: { c: 20 }, predice: { q: 'Para repartir 45 en razón 4 : 5, primero…', ops: ['45 ÷ 4', '45 ÷ 9', '45 ÷ 5'], bien: 1, porque: 'Son 4 + 5 = 9 partes iguales: cada una vale 5.' } }, 'En un reparto se divide entre la suma de las partes, nunca entre una sola.'),
  $: { ...simHaz('pr-maqueta', 'Lo que sigue: en **Cuadrado y raíz** el área crece con el cuadrado. Triplica el lado de la baldosa y mira cuántas veces crece su área.',
    { mueve: ['k'], hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: 'Si cada lado de una baldosa se triplica, su área…', ops: ['se triplica', 'se multiplica por 9', 'crece 3 unidades'], bien: 1, porque: 'Caben 3 filas de 3 baldosas: el área se multiplica por 3 × 3 = 9.' } },
    'Si cada medida se multiplica por k, el área se multiplica por k · k.'), prepara: 'icf-ma-potencias-1' },
});

xpCambia('icf-ma-proporcion-2', {
  'Escribe el **40 %**': { ...simHaz('pr-cien', 'En **Decimales y el porcentaje como factor** el 40 % ya era 0.4. Pinta el **40 %** de la cuadrícula y mira sus tres escrituras.', { mueve: ['p'], hasta: (c, v) => v.p === 40, sol: { p: 40 } }, 'Un porcentaje es una razón contra 100: 40 % = 40/100 = 0.4.'), conecta: 'icf-ma-base-3' },
  'Pon las **cuatro** piezas': simHaz('pr-piezas', 'Arma el **13 %** de **900** con piezas del 10 % y del 1 %.', { mueve: ['d', 'u'], hasta: c => c.pct === 13, sol: { d: 1, u: 3 } }, 'El 10 % y el 1 % se sacan corriendo el punto; con ellos se arma cualquier porcentaje.'),
  'Nueve son el 30 %': simHaz('pr-total', '**9** son el **30 %** de un grupo. Mueve el total hasta que su 30 % sea justo 9.', { mueve: ['T'], hasta: (c, v) => v.T === 30, sol: { T: 30 } }, 'Si 9 son el 30 %, el 10 % es 3 y el total, 10 veces 3.'),
  '**22** niños son el **55 %**': simHaz('pr-total', '**18** son el **45 %** de un grupo. Mueve el total hasta que su 45 % sea justo 18.', { v: { parte: 18, pct: 45, T: 10 }, mueve: ['T'], hasta: (c, v) => v.T === 40, sol: { T: 40 } }, 'Para el total, la parte se divide entre el porcentaje escrito como decimal: 18 ÷ 0.45 = 40.'),
  'Escribe el factor que corresponde': simHaz('pr-factor', 'Una camisa de **50** mil **baja 20 %**. Busca el factor que deja el precio nuevo.',
    { mueve: ['f'], hasta: (c, v) => simCasi(v.f, 0.8), sol: { f: 0.8 }, predice: { q: 'Bajar 20 % es multiplicar por…', ops: ['0.2', '0.8', '1.2'], bien: 1, porque: 'Queda el 80 % del precio: el factor es 0.8, no 0.2.' } },
    'Bajar un porcentaje es multiplicar por 1 menos ese porcentaje; subirlo, por 1 más.'),
  'En un colegio de 400': simHaz('pr-cortes', 'En un colegio de **400**, el **25 %** juega fútbol y, de esos, el **40 %** es de once. Pon cuántos son de once.',
    { mueve: ['o'], hasta: (c, v) => v.o === 40, sol: { o: 40 }, predice: { q: 'El 40 %, ¿de quiénes se saca?', ops: ['De los 400 del colegio', 'De los que juegan fútbol', 'De los que no juegan fútbol'], bien: 1, porque: 'Se saca del grupo de fútbol: el 40 % de 100 son 40, no 160.' } },
    'Un porcentaje de un porcentaje se saca del grupo que quedó, no del total.'),
  'Un mueble de **400** mil': simHaz('pr-factor', 'Ya rebajado, un pedido queda en **60** mil y el envío le suma **15 %**. Busca el factor que da el precio final.', { v: { P: 60, f: 1 }, mueve: ['f'], hasta: (c, v) => simCasi(v.f, 1.15), sol: { f: 1.15 } }, 'Cada cambio se aplica sobre el precio que dejó el anterior: el envío multiplica el rebajado por 1.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-cortes', 'La trampa: sacar el segundo porcentaje del total. En un colegio de **200**, la mitad juega fútbol y de esos el **30 %** es de once.', { v: { N: 200, a: 50, b: 30, o: 0 }, mueve: ['o'], hasta: (c, v) => v.o === 30, sol: { o: 30 } }, 'El 30 % se saca de los 100 que juegan, no de los 200: son 30.'),
  $: { ...simHaz('pr-ahorro', 'Lo que sigue: en **finanzas** el interés de cada año se gana sobre lo ya ganado. Mueve los años de un ahorro al **10 %** hasta dos.',
    { mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: 'Con 10 % cada año, en dos años el ahorro crece…', ops: ['20 %', '21 %', '19 %'], bien: 1, porque: 'El segundo 10 % se saca de 110: crece 21 %.' } },
    'Dos aumentos seguidos se multiplican: 1.1 · 1.1 = 1.21.'), prepara: 'icf-ma-finanzas-1' },
});

xpCambia('icf-ma-proporcion-3', {
  '6 cuadernos cuestan 21 000': { ...simHaz('pr-unitario', 'Como en **Razones y escalas**, todo sale de cuánto vale **una** parte. **6** cuadernos cuestan **21 000**: lleva la pila a **10**.',
    { mueve: ['n'], hasta: (c, v) => v.n === 10, sol: { n: 10 }, predice: { q: 'Si 6 cuadernos cuestan 21 000, 10 cuestan…', ops: ['25 000: son 4 más', '35 000', 'Más de 40 000'], bien: 1, porque: 'Uno vale 3 500 y 10 valen 35 000: se multiplica, no se suma la diferencia.' } },
    'En una directa se halla lo que vale uno y se multiplica.'), conecta: 'icf-ma-proporcion-1' },
  '**8** litros de pintura': simHaz('pr-unitario', '**4** cuadernos cuestan **10 000**. Uno sale con punto en miles: lleva la pila a **6**.', { v: { k: 4, P: 10000, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'El valor de uno puede tener punto: 2.5 mil son 2 500 pesos.'),
  '3 boletas cuestan 24 mil': simHaz('pr-tabla', '**3** jugos cuestan **12** mil. Mueve los jugos hasta **7** y mira la recta.', { v: { j: 3, P: 12, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 7, sol: { n: 7 } }, 'Si una crece, la otra crece en la misma razón: el doble de jugos, el doble de precio.'),
  'Los jugos tienen precio fijo': simHaz('pr-tabla', '**2** jugos cuestan **7** mil. Mueve los jugos hasta los que se pagan con **21** mil.', { mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'Con precio fijo, cada jugo suma lo mismo: los puntos quedan en una recta que sale del cero.'),
  '5 vacas en 2 días': simHaz('pr-maquinas', 'Una máquina saca **5** piezas por hora. Con **3** máquinas, ¿cuántas horas para **120** piezas?', { mueve: ['m', 'h'], hasta: (c, v) => v.m === 3 && c.p === 120, sol: { m: 3, h: 8 } }, 'Con tres cantidades se baja a lo que hace una máquina en una hora.'),
  '**4** recolectores llenan': simHaz('pr-maquinas', 'Una máquina saca **4** piezas por hora. Pon **5** máquinas y busca las horas para **120** piezas.', { v: { u: 4, m: 1, h: 1 }, mueve: ['m', 'h'], hasta: (c, v) => v.m === 5 && c.p === 120, sol: { m: 5, h: 6 } }, 'Del equipo se baja a uno en una hora y de ahí se sube al tiempo pedido.'),
  'Una llave de **12** litros por minuto': simHaz('pr-inversa', 'Un tanque de **180** litros. Busca la llave que lo llena en **10** minutos.',
    { mueve: ['q'], hasta: (c, v) => v.q === 18, sol: { q: 18 }, predice: { q: 'Si la llave echa el doble de litros por minuto, el tiempo…', ops: ['se duplica', 'se vuelve la mitad', 'no cambia'], bien: 1, porque: 'El producto no cambia: el doble de caudal, la mitad de tiempo.' } },
    'En una inversa el producto no cambia: el rectángulo cambia de forma, no de área.'),
  'Resuelve sin caer en las trampas': simHaz('pr-inversa', 'La trampa: tratar una inversa como directa. Un tanque de **240** litros: busca la llave que lo llena en **20** minutos.', { v: { W: 240, q: 6 }, mueve: ['q'], hasta: (c, v) => v.q === 12, sol: { q: 12 }, predice: { q: 'Con 6 L/min tarda 40 min. Con 12 L/min tardará…', ops: ['80 min', '20 min', '46 min'], bien: 1, porque: 'Es inversa: el doble de caudal, la mitad de tiempo.' } }, 'Antes de la cuenta se pregunta: si una sube, ¿la otra sube o baja?'),
  'Es una proporción **directa**': simHaz('pr-tabla', '**5** jugos cuestan **20** mil. Mueve los jugos hasta **8**: es la x de la regla de tres.', { v: { j: 5, P: 20, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 8, sol: { n: 8 } }, 'En la directa, x = 8 · 20 ÷ 5: se multiplica en cruz y se divide por el que queda.'),
  $: { ...simHaz('pr-recta', 'Lo que sigue: en **Pendiente**, una directa es una recta que sale del cero y su inclinación es el valor de uno. Sube el precio del kilo a **4** mil.',
    { mueve: ['u'], hasta: (c, v) => v.u === 4, sol: { u: 4 }, predice: { q: 'Si el kilo sube de precio, la recta de precios…', ops: ['se empina más', 'se corre hacia arriba sin girar', 'no cambia'], bien: 0, porque: 'Sigue saliendo del cero, pero cada kilo suma más: se empina.' } },
    'El valor de uno es la inclinación de la recta de una proporción directa.'), prepara: 'icf-ma-lineal-1' },
});

xpCambia('icf-ma-proporcion-4', {
  'Una lancha va a **40 km/h**': { ...simHaz('pr-viaje', 'Como en la **Regla de tres**, distancia y tiempo son directas si la velocidad no cambia. Mueve el reloj hasta que la lancha lleve **100 km**.',
    { mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Distancia = velocidad × tiempo: a 40 km/h, cada hora suma 40 km.'), conecta: 'icf-ma-proporcion-3' },
  'Un ciclista hace 36 km': simHaz('pr-viaje', 'Una tasa dice cuánto por cada uno. La lancha lenta va a **20** km por cada hora: mueve el reloj hasta que lleve **30 km**.', { v: { vel: 20, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 1.5, sol: { t: 1.5 } }, 'Una tasa compara dos magnitudes distintas: kilómetros por cada hora, pesos por cada kilo.'),
  '40 dólares son 160 000': simHaz('pr-cambio', '**40** dólares son **160 000** pesos. ¿Cuántos dólares son **100 000** pesos? Mueve la pila de billetes.', { mueve: ['d'], hasta: (c, v) => v.d === 25, sol: { d: 25 } }, 'Primero la tasa, lo que vale un dólar; luego se divide o se multiplica por ella.'),
  'Un bus recorre 100 km a 80': simHaz('pr-viaje', 'Ahora va a **60** km/h. Mueve el reloj hasta que lleve **150 km** y mira el tiempo con punto.', { v: { vel: 60, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Tiempo = distancia ÷ velocidad: 150 ÷ 60 = 2.5 h, que son 2 horas y media.'),
  'Dos tramos de **240** km': simHaz('pr-media', 'Dos tramos de **240** km: el primero a **80** km/h. Pon el segundo a **120** y mira la velocidad media.',
    { mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La velocidad media será el promedio de 80 y 120?', ops: ['Sí, 100 km/h', 'No, menos de 100', 'No, más de 100'], bien: 1, porque: 'Se pasa más tiempo en el tramo lento: la media es 96 km/h.' } },
    'La velocidad media es toda la distancia entre todo el tiempo.'),
  'Uno va a 40 y otro lo sigue a 65': simHaz('pr-alcance', 'Uno va a **40** km/h con **75** km de ventaja y otro lo sigue a **65**. Mueve el reloj hasta el alcance.',
    { mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 3 }, predice: { q: 'Cada hora, el de atrás descuenta…', ops: ['65 km', '25 km', '105 km'], bien: 1, porque: 'Detrás, las velocidades se restan: 65 − 40 = 25 km por hora.' } },
    'Para alcanzar, la ventaja se divide entre la diferencia de velocidades.'),
  'Una bicicleta sale a **18** km/h': simHaz('pr-alcance', 'Un camión sale a **20** km/h y, cuando ya lleva **30** km, sale una moto a **50**. Mueve el reloj hasta que lo alcance.', { v: { vent: 30, va: 20, vb: 50, t: 0 }, mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 1 } }, 'Salir más tarde es dar ventaja: los kilómetros que ya lleva el primero se descuentan con la diferencia.'),
  'Una llave echa 12 litros por minuto': simHaz('pr-minutos', 'Una caminata de **6** km dura 1 hora y unos minutos. Pon **30** minutos y mira la hora con punto y la velocidad en km/h.', { v: { km: 6, h: 1, m: 0 }, mueve: ['m'], hasta: (c, v) => v.m === 30, sol: { m: 30 } }, 'Antes de dividir, las dos unidades deben casar: 30 minutos son 0.5 h.'),
  'Supón que un dólar vale **4 100**': simHaz('pr-cambio', 'Si un dólar vale **3 800** pesos, ¿cuántos dólares compras con **57 000**? Mueve la pila de billetes.', { v: { tasa: 3800, d: 0 }, mueve: ['d'], hasta: (c, v) => v.d === 15, sol: { d: 15 } }, 'De pesos a dólares se divide entre la tasa; de dólares a pesos se multiplica.'),
  'Una caminata de **9** km': simHaz('pr-minutos', 'Una caminata de **9** km dura 2 horas y 15 minutos. Pon los minutos y mira la hora con punto y la velocidad.', { mueve: ['m'], hasta: (c, v) => v.m === 15, sol: { m: 15 } }, '15 minutos son un cuarto de hora: 0.25, no 0.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-media', 'La trampa: promediar velocidades. Dos tramos de **90** km: el primero a **40** km/h. Pon el segundo a **120**.', { v: { d: 90, v1: 40, v2: 40 }, mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La media será 80, el promedio de 40 y 120?', ops: ['Sí, 80 km/h', 'No, menos de 80', 'No, más de 80'], bien: 1, porque: 'El tramo lento dura 2.25 h y el rápido 0.75 h: la media es 60.' } }, 'La velocidad media se saca con la distancia total y el tiempo total.'),
  $: { ...simHaz('pr-grafica', 'Lo que sigue: en **Pendiente** la velocidad es la inclinación de la recta distancia–tiempo. Sube la velocidad a **80** km/h.',
    { mueve: ['vel'], hasta: (c, v) => v.vel === 80, sol: { vel: 80 }, predice: { q: 'Un carro más rápido deja en la gráfica una recta…', ops: ['más empinada', 'más plana', 'igual'], bien: 0, porque: 'En cada hora sube más kilómetros: la recta se empina.' } },
    'La velocidad es la pendiente de la recta distancia–tiempo.'), prepara: 'icf-ma-lineal-1' },
});

// Lo que los ejercicios piden y la explicación aún no enseñaba en su sitio: el área al ampliar (maqueta-pintura), la persecución
// en la gráfica (grafica-persecucion) y sumar lo que llena cada llave en una hora (llaves-juntas y la evaluación).
prCapitulo('icf-ma-proporcion-1', 'Paso a paso: del mapa a los kilómetros', 'Escala y área', [
  xpMira('dibujo', 'Cuando un dibujo se amplía, ¿cuánta **pintura** más gasta? La pintura cubre el **área**, y el área no crece igual que el lado.',
    { dib: prPared, v: { w: 1, h: 1, t: 0 }, alto: 170 }, [
      ['Una pared pequeña de dos cuadros se pinta con un tarro. Vamos a copiarla en grande.', {}],
      ['Si solo el ancho crece al doble, caben dos paredes pequeñas: dos tarros.', { w: 2 }],
      ['Pero en una ampliación crecen las dos medidas: el doble de ancho y el doble de alto.', { h: 2 }],
      ['Ahora caben dos filas de dos paredes pequeñas: son cuatro, no dos.', { t: 1 }, '$2 \\cdot 2 = 4$'],
      ['La pintura cubre el área, así que crece dos por dos: cuatro tarros.', {}, '$1 \\cdot 2^2 = 4$'],
    ], 'Si cada medida se multiplica por k, el área (y la pintura que la cubre) se multiplica por k · k.'),
  simHaz('pr-maqueta', '**Tu turno.** Una baldosa se amplía hasta que su **área** es **16** veces mayor. Mueve cuántas veces crece cada lado.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Para que el área crezca 16 veces, cada lado crece…', ops: ['16 veces', '8 veces', '4 veces'], bien: 2, porque: 'Caben 4 filas de 4 baldosas: el lado crece 4 veces y el área 4 · 4 = 16.' } },
    'Área 16 veces mayor: el lado crece 4 veces, porque 4 · 4 = 16.'),
]);
xpCambia('icf-ma-proporcion-4', {
  'Hay **120 km** de ventaja': viejo => [viejo,
    simMira('pr-persigue', 'La persecución también se **dibuja**: el tiempo va abajo, los kilómetros a la izquierda y cada vehículo es una **recta**.',
      { vent: 30, va: 40, vb: 50, T: 3, c: 0, a: 0, m: 0, x: 0, s: 0 }, [
        ['El tiempo va abajo, en horas, y la distancia a la izquierda, en kilómetros.', {}],
        ['El camión lleva 30 km de ventaja: su recta arranca en el 30 y sube 40 por hora.', { c: 1 }],
        ['A las 3 horas el camión va en 30 más 3 por 40: 150 km.', { m: 1 }, '$30 + 3 \\cdot 40 = 150$'],
        ['El carro sale del cero. Para alcanzarlo a las 3 h, su recta debe llegar a ese punto.', { a: 1 }],
        ['Donde las dos rectas se cruzan, los dos están en el mismo kilómetro a la misma hora.', { x: 1 }],
        ['La inclinación del carro es su velocidad: 150 entre 3, 50 km por cada hora.', { s: 1 }, '$150 \\div 3 = 50$'],
      ], 'En la gráfica distancia–tiempo, alcanzar es cruzarse; la velocidad es lo que sube la recta en una hora.'),
    simHaz('pr-persigue', '**Tu turno.** Un camión lleva **40 km** de ventaja a **50** km/h. Sube la velocidad del carro hasta que su recta corte la del camión a las **2** h.',
      { v: { vent: 40, va: 50, vb: 20, T: 2, c: 1, a: 1, m: 1, x: 1, s: 1 }, mueve: ['vb'], hasta: c => c.junto, sol: { vb: 70 } },
      'La recta del carro pasa por el punto del camión: 40 + 2 · 50 = 140 km, y 140 ÷ 2 = 70 km/h.')],
});
prCapitulo('icf-ma-proporcion-4', 'Paso a paso: salir más tarde', 'Trabajar juntas: sumar lo de una hora', [
  simMira('pr-llaves', 'Dos llaves llenan un tanque. Para saber cuánto tardan **juntas** no se suman las horas: se suma la **parte** del tanque que llena cada una en **una hora**.',
    { a: 10, b: 15, h: 0, s: 0, f: 0 }, [
      ['La llave A sola llena el tanque en 10 horas y la B sola, en 15. ¿Y abiertas las dos?', {}],
      ['Partimos el tanque en 30 cuadritos iguales, porque 30 se divide entre 10 y entre 15.', { s: 1 }],
      ['En una hora A llena la décima parte, 3 cuadritos, y B la quinceava parte, 2.', { h: 1 }, '$30 \\div 10 = 3,\\ 30 \\div 15 = 2$'],
      ['Juntas, en una hora llenan 3 más 2: 5 de 30, la sexta parte del tanque.', {}, '$\\tfrac{1}{10} + \\tfrac{1}{15} = \\tfrac{5}{30} = \\tfrac{1}{6}$'],
      ['Cada hora suman otros 5 cuadritos. A las 6 horas hay 30: el tanque está lleno.', { h: 6 }, '$30 \\div 5 = 6$'],
      ['Juntas tardan 6 horas, menos que la más rápida sola. Se suman las partes, no las horas.', { f: 1 }],
    ], 'Juntas llenan en una hora la suma de lo que llena cada una; el tanque entero tarda 1 entre esa suma.'),
  simHaz('pr-llaves', '**Tu turno.** Una llave sola llena un tanque en **3** horas y otra en **6**. Pasa las horas hasta que, abiertas las dos, quede lleno.',
    { v: { a: 3, b: 6, h: 0, s: 1, f: 0 }, mueve: ['h'], hasta: (c, v) => v.h === 2, sol: { h: 2 },
      predice: { q: 'Abiertas las dos, ¿cuánto tardan?', ops: ['9 horas: 3 + 6', 'Menos de 3 horas', '4.5 horas: el promedio'], bien: 1, porque: 'En una hora llenan 1/3 + 1/6 = 1/2 del tanque: tardan 2 horas.' } },
    'En una hora llenan $\\tfrac13 + \\tfrac16 = \\tfrac12$ del tanque: el tanque entero, en 2 horas.'),
]);

// «Así lo pregunta el examen»: la figura del problema en la hoja (figura.dib(K, n)), con las piezas de las escenas del mundo. Muestra
// los datos del enunciado; en la muestra, `fig` en un momento resalta el dato del que habla. En «Tu turno» no delata la opción.
const PRF = (() => {
  const gente = (K, x, y, cls = 'fA') => K.c(x, y - 15, 4, cls) + K.r(x - 4, y - 10, 8, 10, cls, 3);
  const carro = (K, x, y, cls = 'fA') => K.r(x - 15, y - 9, 30, 10, cls, 3) + K.r(x - 8, y - 15, 16, 7, cls, 3) + K.c(x - 8, y + 2, 3.5, 'fk') + K.c(x + 8, y + 2, 3.5, 'fk');
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 26, '') + K.p([[x, y - 26], [x + 15, y - 21], [x, y - 15]], cls);
  const regla = (K, X, y, n) => { let s = K.l(X(0), y, X(n), y, 'lm'); for (let c = 0; c <= n; c++) s += K.l(X(c), y - 6, X(c), y, 'lm') + K.t(X(c), y + 15, c, 's tm'); return s + K.t(X(n) + 10, y + 15, 'cm', 's tm', 'start'); };
  // Lección 1, muestra: dos parques en el mapa, la regla y la escala. 1 · un centímetro del mapa; 2 · la escalera de unidades.
  const mapa = (K, n) => {
    const X = c => 52 + c * 38;
    let s = K.r(8, 6, 324, 122, 'fc', 6) + K.pl([[184, 8], [174, 40], [190, 70], [182, 90]], 'la d') + K.t(22, 28, 'escala 1 : 20 000', 's ta', 'start');
    s += K.l(X(0), 70, X(6), 70, 'lm d') + [0, 6].map(c => K.c(X(c), 70, 9, 'fG') + K.t(X(c), 52, 'parque', 's tg')).join('');
    s += regla(K, X, 104, 6);
    if (n === 1) s += K.l(X(0), 99, X(1), 99, 'la gr') + K.t(170, 150, '1 cm del mapa = 20 000 cm de verdad', 's ta');
    if (n === 2) s += K.t(60, 154, 'cm', 's ta') + K.ar(76, 150, 150, 150, 'lm') + K.t(113, 142, '÷ 100', 's tm') + K.t(170, 154, 'm', 's ta')
      + K.ar(184, 150, 262, 150, 'lm') + K.t(223, 142, '÷ 1 000', 's tm') + K.t(280, 154, 'km', 's ta');
    return s;
  };
  // Lección 1, «Tu turno»: el plano de una pieza a escala 1 : 200 y la pared que mide 4.5 cm en la regla.
  const plano = K => {
    const X = c => 40 + c * 40;
    let s = K.r(X(0), 30, X(4.5) - X(0), 70, 'fc', 0) + K.pl([[X(0), 30], [X(4.5), 30], [X(4.5), 100], [X(0), 100], [X(0), 30]], 'gr');
    s += K.l(X(0), 100, X(4.5), 100, 'la gr') + K.t((X(0) + X(4.5)) / 2, 90, '4.5 cm', 's ta') + K.t(236, 26, 'plano 1 : 200', 's tm', 'start');
    return s + regla(K, X, 124, 5);
  };
  // Lección 2: tres barras de precio (o de salario). n = 1 · los valores de verdad; 2 · lo que daría sumar los porcentajes.
  const barras = (K, filas, vals, n) => {
    const x0 = 40, w = x => x * 2.2;
    let s = '';
    filas.forEach((et, i) => {
      const y = 28 + i * 42;
      s += K.t(x0, y - 6, et, 's tm', 'start');
      if (!i || (n && vals)) s += K.r(x0, y, w(i ? vals[i] : 100), 20, i ? 'fa' : 'fG', 3) + (vals && n ? K.t(x0 + w(i ? vals[i] : 100) + 6, y + 15, `${simMil(vals[i] * 1000)}`, 's', 'start') : '');
      else s += K.r(x0, y, w(100), 20, 'fc', 3) + K.t(x0 + w(50), y + 15, '?', 's tm');
    });
    if (n === 2) s += K.l(x0 + w(50), 68, x0 + w(50), 92, 'lf d') + K.l(x0 + w(50), 110, x0 + w(50), 134, 'lf d') +K.t(x0 + w(50), 150, 'si se sumaran: 50 000', 's tf');
    return s;
  };
  // Lección 3, muestra: 4 pintores en 6 horas y 8 pintores en ? horas. 1 · las 12 horas de Sofía; 2 · el mismo trabajo, en 3 horas.
  const pintores = (K, n) => {
    const u = 13, x0 = 140, celdas = (y, k, cls) => Array.from({ length: k }, (_, i) => K.r(x0 + i * u, y, u - 2, 14, cls, 2)).join('');
    let s = K.t(20, 22, '4 pintores', 's tm', 'start') + K.t(20, 80, '8 pintores', 's tm', 'start');
    for (let i = 0; i < 4; i++) s += gente(K, 26 + i * 14, 58);
    for (let i = 0; i < 8; i++) s += gente(K, 26 + i * 14, 116, 'fG');
    s += celdas(44, 6, 'fg') + K.t(x0 + 6 * u + 4, 55, '6 h', 's ta', 'start');
    if (n === 1) s += celdas(102, 12, 'fc') + K.t(x0 + 12 * u + 4, 113, '12 h', 's tf', 'start') + K.t(170, 146, 'con más pintores, ¿más horas?', 's tf');
    else if (n === 2) s += celdas(102, 3, 'fg') + K.t(x0 + 3 * u + 4, 113, '3 h', 's to', 'start') + K.t(170, 146, '4 · 6 = 24 = 8 · 3', 's ta');
    else s += K.t(x0 + 4, 113, '? h', 's tm', 'start');
    return s;
  };
  // Lección 3, «Tu turno»: el mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.
  const camino = K => [[50, 'fA', '60 km/h · 3 h'], [112, 'fG', '90 km/h · ? h']].map(([y, cls, et]) =>
    K.t(30, y - 24, et, 's tm', 'start') + K.r(24, y - 4, 286, 16, 'fz', 4) + K.l(30, y + 4, 304, y + 4, 'ls d') + carro(K, 46, y + 2, cls) + bandera(K, 312, y + 12)).join('');
  // Lección 4, muestra: el bus de A a B a 60 km/h, que sale a las 6:00. 1 · lo que no se sabe: cuántos km hay.
  const bus = (K, n) => {
    let s = K.r(30, 70, 280, 24, 'fz', 4) + K.l(36, 82, 304, 82, 'ls d') + K.c(30, 82, 7, 'fG') + K.c(310, 82, 7, 'fG') + K.t(30, 112, 'A', 's') + K.t(310, 112, 'B', 's');
    s += carro(K, 66, 84, 'fA') + K.t(66, 60, '60 km/h', 's ta') + K.c(170, 34, 13, 'fc') + K.l(170, 34, 170, 43, 'la') + K.l(170, 34, 170, 24, 'lm') + K.c(170, 34, 1.6, 'fk') + K.t(190, 38, 'sale a las 6:00', 's tm', 'start');
    if (n === 1) s += K.cota(30, 126, 310, 126, '¿cuántos km hay de A a B?', 'tf');
    return s;
  };
  // Lección 4, «Tu turno»: 500 000 pesos de un lado y los dólares que se reciben del otro.
  const billetes = K => {
    let s = '';
    for (let i = 0; i < 6; i++) s += K.r(34, 92 - i * 10, 84, 9, 'fg', 2);
    for (let i = 0; i < 3; i++) s += K.r(226, 92 - i * 10, 76, 9, 'fc', 2);
    return s + K.t(76, 120, '500 000 pesos', 's tg') + K.ar(132, 70, 208, 70, 'lm') + K.t(264, 52, '?', 'b tm') + K.t(264, 120, '¿cuántos dólares?', 's ta');
  };
  return { mapa, plano, barras, pintores, camino, bus, billetes };
})();
// Pone la figura en la muestra (en `en`) y marca los momentos que la redibujan; en «Tu turno», en el paso.
const prFig = (figura, fig = {}) => viejo => (viejo.tipo === 'muestra'
  ? { ...viejo, en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (fig[i] ? { ...m, fig: fig[i] } : m)) }
  : { ...viejo, figura });
xpCambia('icf-ma-proporcion-1', {
  'dos parques quedan a 6 cm': prFig({ alto: 164, alt: 'Mapa con dos parques a 6 cm en la regla y la escala 1 : 20 000.', dib: PRF.mapa }, { 0: 1, 3: 2 }),
  'una pared mide 4.5 cm': prFig({ alto: 148, alt: 'Plano a escala 1 : 200 con una pared que mide 4.5 cm en la regla.', dib: PRF.plano }),
});
xpCambia('icf-ma-proporcion-2', {
  'Pedro dice que en total': prFig({ alto: 158, alt: 'El precio, el precio después de rebajar 30 % y después de rebajar otro 20 %.',
    dib: (K, n) => PRF.barras(K, ['precio', 'después de − 30 %', 'después de − 20 % del rebajado'], [100, 70, 56], n) }, { 1: 1, 3: 2, 5: 1 }),
  'Juan dice que en total': prFig({ alto: 130, alt: 'El salario, después de subir 10 % un año y después de subir otro 10 %.',
    dib: K => PRF.barras(K, ['salario', 'año 1: + 10 %', 'año 2: + 10 % más'], null, 0) }),
});
xpCambia('icf-ma-proporcion-3', {
  'Sofía calcula para 8': prFig({ alto: 156, alt: 'Cuatro pintores tardan 6 horas; ocho pintores, ? horas.', dib: PRF.pintores }, { 1: 1, 4: 2 }),
  'Leo calcula a 90': prFig({ alto: 136, alt: 'El mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.', dib: PRF.camino }),
});
xpCambia('icf-ma-proporcion-4', {
  'cuánto tarda un bus de A a B': prFig({ alto: 152, alt: 'Un bus en la vía de A a B, a 60 km/h, que sale a las 6:00.', dib: PRF.bus }, { 1: 1 }),
  'cuántos dólares se reciben por 500 000': prFig({ alto: 132, alt: 'Billetes de 500 000 pesos y una pila de dólares que no se sabe.', dib: PRF.billetes }),
});

// Los ejercicios nuevos, cada uno detrás del capítulo que lo prepara.
EXPLORA['icf-ma-proporcion-1'].practica = {
  'Paso a paso: ¿saben igual?': ['jarra-sabor'], 'Paso a paso: partir de una parte': ['foto-marco'],
  'Paso a paso: del mapa a los kilómetros': ['pueblo-mapa', 'plano-repara'], 'Escala y área': ['maqueta-pintura'],
  'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-2'].practica = {
  'Paso a paso: hallar el total': ['salon-sillas'], 'Paso a paso: un precio que sube': ['etiqueta-lista'], 'Los cambios multiplican': ['dos-rebajas'],
  'Más difícil: el porcentaje de un porcentaje': ['salario-canasta'], 'Paso a paso: rebaja y envío': ['factura-cadena', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-3'].practica = {
  'Paso a paso: el unitario con punto': ['bascula-mango'], 'Paso a paso: repartir el mismo trabajo': ['despensa-expedicion'], 'Paso a paso: del equipo a las horas': ['hornos-pan'],
  'Paso a paso: la prueba del doble': ['prueba-doble'], 'Paso a paso: resolver una inversa': ['cuadrilla-plazo', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-4'].practica = {
  'Paso a paso: la velocidad media': ['media-carrera'], 'Paso a paso: dos que se acercan': ['bandera-encuentro'], 'Paso a paso: uno persigue a otro': ['grafica-persecucion'],
  'Paso a paso: salir más tarde': ['salida-justa'], 'Paso a paso: comprar con otra moneda': ['balanza-divisas', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
