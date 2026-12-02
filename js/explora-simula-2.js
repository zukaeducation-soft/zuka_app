// Explora · segunda tanda de modelos del kit SIM (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.

// Mezclar agua caliente (80 °C) con fría (20 °C): la mezcla queda en el promedio que pesa cada cantidad.
SIM.modelos.mezcla = {
  alto: 160, v: { a: 2, b: 2 },
  mandos: { a: { min: 1, max: 4, paso: 1, et: 'Vasos de agua caliente (80 °C)' }, b: { min: 1, max: 4, paso: 1, et: 'Vasos de agua fría (20 °C)' } },
  calc: v => ({ T: (80 * v.a + 20 * v.b) / (v.a + v.b) }),
  dib(v, K, c) {
    const vaso = (x, n, cls, t) => K.r(x - 26, 132 - n * 22, 52, n * 22, `${cls} sn`, 0) + K.pl([[x - 26, 34], [x - 26, 132], [x + 26, 132], [x + 26, 34]]) + K.t(x, 150, t, 's tm');
    const f = (c.T - 20) / 60;
    let h = vaso(52, v.a, 'ff', '80 °C') + vaso(130, v.b, 'fa', '20 °C') + VV.flecha(166, 90, 206, 90, 'lm');
    h += K.r(222, 132 - (v.a + v.b) * 11, 96, (v.a + v.b) * 11, 'fa sn', 0) + `<rect class="xf ff sn" x="222" y="${K.n(132 - (v.a + v.b) * 11)}" width="96" height="${(v.a + v.b) * 11}" opacity="${K.n(f)}"/>`;
    return h + K.pl([[222, 34], [222, 132], [318, 132], [318, 34]]) + VV.num(270, 28, simV(c.T), '°C') + K.t(270, 150, 'la mezcla', 's tm');
  },
  lee: (v, c) => `$\\dfrac{${v.a} \\cdot 80 + ${v.b} \\cdot 20}{${v.a} + ${v.b}} = ${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
  dice: (v, c) => (v.a === v.b ? 'Cantidades iguales: queda justo en la mitad, 50 °C.' : `Hay más agua ${v.a > v.b ? 'caliente' : 'fría'}: la mezcla queda más cerca de ${v.a > v.b ? 80 : 20} °C.`),
};

// Ósmosis: una célula con 5 de sal por dentro. El agua va hacia donde hay más sal.
SIM.modelos.osmosis = {
  alto: 160, v: { fuera: 1 },
  mandos: { fuera: { min: 0, max: 10, paso: 1, et: 'Sal en el agua de afuera' } },
  calc: v => ({ neto: 5 - v.fuera, r: 34 + (5 - v.fuera) * 3.2 }),
  dib(v, K, c) {
    let h = K.r(20, 14, 200, 136, 'fc', 10) + VV.particulas(26, 20, 188, 124, v.fuera * 2, { r: 2.6, a: 4, t: 3, tono: 'fF', semilla: 5 });
    h += K.c(120, 82, c.r, 'fa') + VV.particulas(120 - c.r * 0.6, 82 - c.r * 0.6, c.r * 1.2, c.r * 1.2, 10, { r: 2.6, a: 3, t: 3, tono: 'fF', semilla: 9 });
    if (c.neto > 0) h += VV.flecha(34, 82, 120 - c.r - 4, 82, 'la') + VV.flecha(206, 82, 120 + c.r + 4, 82, 'la');
    if (c.neto < 0) h += VV.flecha(120 - c.r - 2, 82, 30, 82, 'la') + VV.flecha(120 + c.r + 2, 82, 210, 82, 'la');
    h += K.t(280, 40, 'sal adentro', 's tm') + VV.num(280, 68, '5') + K.t(280, 100, 'sal afuera', 's tm') + VV.num(280, 128, v.fuera, '', 'tf');
    return h;
  },
  lee: (v, c) => (c.neto === 0 ? 'Igual de salado adentro y afuera' : `El agua ${c.neto > 0 ? 'entra' : 'sale'}: hay más sal ${c.neto > 0 ? 'adentro' : 'afuera'}`),
  dice: (v, c) => (c.neto === 0 ? 'Entra tanta agua como sale: la célula conserva su tamaño.' : c.neto > 0 ? 'Afuera hay menos sal: el agua entra y la célula se hincha.' : 'Afuera hay más sal: el agua sale y la célula se arruga.'),
};

// Un rayo de luz llega a una superficie: se refleja con el mismo ángulo y, si abajo hay otro material, se dobla al entrar.
SIM.modelos.rayo = {
  alto: 170, v: { i: 30, n: 1 },
  mandos: { i: { min: 10, max: 80, paso: 10, et: 'Ángulo con que llega (grados)' }, n: { min: 1, max: 2, paso: 0.5, et: 'Cuánto frena la luz el material de abajo' } },
  calc: v => ({ refl: v.i, refr: v.n === 1 ? v.i : Math.round(Math.asin(Math.sin(v.i * Math.PI / 180) / v.n) * 18000 / Math.PI) / 100 }),
  dib(v, K, c) {
    const O = [170, 86], L = 74, g = a => a * Math.PI / 180;
    const P = (a, s) => [O[0] + s * L * Math.sin(g(a)), O[1] - L * Math.cos(g(a))];   // punto arriba, a `a` grados de la normal
    const A = P(v.i, -1), B = P(c.refl, 1), C = [O[0] + L * Math.sin(g(c.refr)), O[1] + L * Math.cos(g(c.refr))];
    let h = K.r(20, 86, 300, 80, v.n > 1 ? 'fa sn' : 'fc sn', 0) + K.l(20, 86, 320, 86) + K.l(170, 8, 170, 164, 'lm d');
    h += VV.flecha(A[0], A[1], O[0], O[1], 'lg') + K.t(A[0] - 6, A[1] + 4, 'llega', 's tm', 'end');
    if (v.n > 1) h += VV.flecha(O[0], O[1], B[0], B[1], 'lg') + K.t(B[0] + 6, B[1] + 4, `rebota a ${simV(c.refl)}°`, 's', 'start');   // sin cambio de material no hay superficie que refleje
    h += VV.flecha(O[0], O[1], C[0], C[1], v.n > 1 ? 'la' : 'lm') + K.t(Math.min(C[0] + 8, 250), Math.min(162, C[1] + 2), `sigue a ${Math.round(c.refr)}°`, 's', 'start');
    return h + K.t(28, 104, v.n > 1 ? (v.n > 1.5 ? 'cristal denso' : 'vidrio') : 'aire', 's tm', 'start') + K.t(28, 78, 'aire', 's tm', 'start') + K.t(164, 162, 'normal', 's tm', 'end');
  },
  lee: (v, c) => (v.n === 1 ? `Llega a $${v.i}^{\\circ}$ y sigue derecho` : '') || `Llega a $${v.i}^{\\circ}$ · rebota a $${v.i}^{\\circ}$ · entra a $${Math.round(c.refr)}^{\\circ}$`,
  dice: v => (v.n === 1 ? 'Abajo también hay aire: no hay superficie que la refleje ni la doble, y la luz sigue derecho.' : 'Al entrar a un material que la frena, la luz se acerca a la normal.'),
};

// Un átomo: los protones dicen qué elemento es; los neutrones, su masa; los electrones, su carga.
const SIM_ELEM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
const SIM_ELEMN = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón'];
SIM.modelos.atomo = {
  alto: 160, v: { p: 1, n: 0, e: 1 },
  mandos: { p: { min: 1, max: 10, paso: 1, et: 'Protones' }, n: { min: 0, max: 10, paso: 1, et: 'Neutrones' }, e: { min: 0, max: 10, paso: 1, et: 'Electrones' } },
  calc: v => ({ sim: SIM_ELEM[v.p], nombre: SIM_ELEMN[v.p], masa: v.p + v.n, carga: v.p - v.e }),
  dib(v, K, c) {
    const cx = 110, cy = 80, pos = (k, r0) => { const a = k * 2.4, r = r0 * Math.sqrt((k + 0.5) / 20); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let h = `<circle class="xl lm d" cx="${cx}" cy="${cy}" r="46"/><circle class="xl lm d" cx="${cx}" cy="${cy}" r="66"/>`;
    for (let k = 0; k < v.p + v.n; k++) { const q = pos(k, 30); h += K.c(q[0], q[1], 5.5, k < v.p ? 'fF' : 'fz'); }
    for (let k = 0; k < v.e; k++) { const dentro = k < 2, m = dentro ? Math.min(2, v.e) : v.e - 2, a = (dentro ? k : k - 2) / m * 2 * Math.PI - 1.2, r = dentro ? 46 : 66; h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 'fA'); }
    const carga = c.carga === 0 ? '' : `${Math.abs(c.carga) > 1 ? Math.abs(c.carga) : ''}${c.carga > 0 ? '+' : '−'}`;
    h += VV.num(268, 62, c.sim) + K.t(240, 44, c.masa, 's', 'end') + K.t(296, 44, carga, 's tf', 'start') + K.t(268, 86, c.nombre, 's tm');
    return h + K.t(268, 112, `masa ${c.masa}`, 's') + K.t(268, 132, c.carga === 0 ? 'neutro' : `ion ${carga}`, `s${c.carga ? ' tf' : ''}`);
  },
  lee: (v, c) => `$^{${c.masa}}\\text{${c.sim}}$ · masa $${v.p} + ${v.n} = ${c.masa}$ · carga $${v.p} - ${v.e} = ${c.carga}$`,
  dice: (v, c) => `Con ${v.p} ${v.p === 1 ? 'protón' : 'protones'} es ${c.nombre}. ${c.carga === 0 ? 'Tantos electrones como protones: neutro.' : c.carga > 0 ? 'Le faltan electrones: ion positivo.' : 'Le sobran electrones: ion negativo.'}`,
};

// Diluir: los gramos de soluto no cambian; al agregar agua baja la concentración.
SIM.modelos.diluye = {
  alto: 160, v: { g: 40, V: 2 },
  mandos: { g: { min: 10, max: 60, paso: 10, et: 'Soluto (g)' }, V: { min: 1, max: 6, paso: 1, et: 'Volumen de la disolución (L)' } },
  calc: v => ({ conc: v.g / v.V }),
  dib(v, K, c) {
    const top = 140 - v.V * 17;
    let h = K.r(60, top, 110, v.V * 17, 'fc sn', 0) + `<rect class="xf fA sn" x="60" y="${top}" width="110" height="${v.V * 17}" opacity="${K.n(Math.min(0.9, 0.08 + c.conc / 70))}"/>`;
    h += VV.particulas(64, top + 4, 102, v.V * 17 - 8, v.g / 5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[60, 30], [60, 140], [170, 140], [170, 30]]);
    for (let k = 1; k <= 6; k++) h += K.l(170, 140 - k * 17, 178, 140 - k * 17, 'lm') + (k % 2 ? '' : K.t(182, 144 - k * 17, `${k} L`, 's tm', 'start'));
    return h + K.t(270, 50, 'concentración', 's tm') + VV.num(270, 82, simV(c.conc)) + K.t(270, 102, 'g por litro', 's tm') + K.t(115, 156, `${v.g} g de soluto`, 's');
  },
  lee: (v, c) => `$C = \\dfrac{\\text{soluto}}{\\text{volumen}} = \\dfrac{${v.g}}{${v.V}} = ${simX(c.conc)}\\ \\text{g/L}$`,
  dice: v => `Los ${v.g} g siguen ahí: con más agua quedan más repartidos, y con menos, más juntos.`,
};

// Inflación: un salario de 10 canastas. Si los precios suben más que el salario, alcanza para menos.
SIM.modelos.precios = {
  alto: 160, v: { s: 0, i: 10 },
  mandos: { s: { min: 0, max: 20, paso: 5, et: 'Cuánto sube el salario (%)' }, i: { min: 0, max: 20, paso: 5, et: 'Cuánto suben los precios (%)' } },
  calc: v => ({ alcanza: Math.round(1000 * (100 + v.s) / (100 + v.i)) / 100 }),
  dib(v, K, c) {
    let h = VV.barra(30, 34, 170, 14, (100 + v.s) / 125, 'fA', 'Salario', `${100 + v.s}`) + VV.barra(30, 78, 170, 14, (100 + v.i) / 125, 'fF', 'Precio de 10 canastas', `${100 + v.i}`);
    for (let k = 0; k < 12; k++) { const lleno = xpClamp(c.alcanza - k, 0, 1), x = 34 + k * 14.5; h += K.r(x, 118, 11, 22, 'fc', 3) + (lleno > 0 ? `<rect class="xf fG sn" x="${x}" y="${K.n(140 - 22 * lleno)}" width="11" height="${K.n(22 * lleno)}" rx="2"/>` : ''); }
    return h + K.t(30, 110, 'Canastas que alcanzas a comprar', 's tm', 'start') + VV.num(272, 82, simV(c.alcanza), '', c.alcanza < 10 ? 'tf' : 'ta') + K.t(272, 102, 'canastas', 's tm') + K.t(272, 124, 'antes: 10', 's tm');
  },
  lee: (v, c) => `$10 \\times \\dfrac{${100 + v.s}}{${100 + v.i}} = ${simX(c.alcanza)}$ canastas`,
  dice: (v, c) => (c.alcanza < 10 ? 'Los precios subieron más que el salario: hay más plata, pero alcanza para menos.' : c.alcanza > 10 ? 'El salario subió más que los precios: alcanza para más.' : 'Subieron igual: alcanza para lo mismo que antes.'),
};

// Interés: 100 mil pesos a una tasa anual. El simple suma lo mismo cada año; el compuesto multiplica.
SIM.modelos.interes = {
  alto: 180, v: { r: 10, t: 0 },
  mandos: { t: { min: 0, max: 10, paso: 1, et: 'Años' }, r: { min: 5, max: 20, paso: 5, et: 'Tasa anual (%)' } },
  calc: v => ({ simple: 100 + v.r * v.t, comp: Math.round(100 * (1 + v.r / 100) ** v.t * 10) / 10 }),
  dib(v, K) {
    const E = VV.ejes(46, 158, 200, 132, { xmax: 10, ymax: 700, xl: 'años' }), f = t => 100 * (1 + v.r / 100) ** t, s = t => 100 + v.r * t;
    const S = [], C = []; for (let t = 0; t <= 10; t++) { S.push([E.px(t), E.py(s(t))]); C.push([E.px(t), E.py(f(t))]); }
    let h = E.h + K.pl(S, 'lm d') + K.pl(C, 'lm d') + VV.curva(S.slice(0, v.t + 1), 'lg gr') + VV.curva(C.slice(0, v.t + 1), 'la gr');
    h += K.c(E.px(v.t), E.py(s(v.t)), 5, 'fG') + K.c(E.px(v.t), E.py(f(v.t)), 5, 'fA') + K.l(46, E.py(200), 246, E.py(200), 'ls') + K.t(40, E.py(200) + 4, '200', 's tm', 'end') + K.t(40, E.py(100) + 4, '100', 's tm', 'end');
    return h + K.t(294, 44, 'compuesto', 's ta') + VV.num(294, 72, simV(Math.round(f(v.t)))) + K.t(294, 108, 'simple', 's tg') + VV.num(294, 136, simV(s(v.t)), '', 'tg');
  },
  lee: (v, c) => `Simple: $100 + ${v.r} \\cdot ${v.t} = ${c.simple}$ · compuesto: $100 \\cdot ${simX(1 + v.r / 100)}^{${v.t}} = ${simX(c.comp)}$`,
  dice: (v, c) => (v.t === 0 ? 'Año cero: los dos empiezan en 100 mil. Avanza los años.' : v.t === 1 ? 'El primer año ganan lo mismo. La diferencia aparece después.' : `El compuesto ya le lleva ${simV(Math.round((c.comp - c.simple) * 10) / 10)} mil al simple: gana interés sobre el interés.`),
};

// Cinco datos en una recta: cuatro quietos (4, 5, 6, 7) y uno que se mueve. La media se deja jalar; la mediana, casi no.
SIM.modelos.media = {
  alto: 150, v: { x: 8 },
  mandos: { x: { min: 0, max: 20, paso: 1, et: 'El quinto dato' } },
  calc(v) { const d = [4, 5, 6, 7, v.x].sort((a, b) => a - b); return { media: (22 + v.x) / 5, mediana: d[2] }; },
  dib(v, K, c) {
    const X = x => 30 + x * 14;
    let h = K.l(30, 100, 310, 100, 'lm');
    for (let x = 0; x <= 20; x += 5) h += K.l(X(x), 96, X(x), 104, 'lm') + K.t(X(x), 120, x, 's tm');
    for (const x of [4, 5, 6, 7]) h += K.c(X(x), 88, 7, 'fz');
    h += K.c(X(v.x), [4, 5, 6, 7].includes(v.x) ? 72 : 88, 7, 'fF');
    h += K.l(X(c.media), 36, X(c.media), 100, 'la') + K.t(xpClamp(X(c.media), 60, 280), 28, `media ${simV(c.media)}`, 's ta');
    return h + K.l(X(c.mediana), 52, X(c.mediana), 100, 'lg d') + K.t(xpClamp(X(c.mediana), 60, 280), 144, `mediana ${c.mediana}`, 's tg');
  },
  lee: (v, c) => `$\\dfrac{4 + 5 + 6 + 7 + ${v.x}}{5} = ${simX(c.media)}$ · el del centro: $${c.mediana}$`,
  dice: (v, c) => (v.x > 9 ? 'Un dato lejano jala la media hacia él; la mediana sigue en el centro del grupo.' : v.x < 3 ? 'Un dato muy bajo también jala la media; la mediana casi no se entera.' : 'Con los datos juntos, la media y la mediana quedan cerca.'),
};
