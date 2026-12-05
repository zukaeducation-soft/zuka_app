// Lecciones muy detalladas del mundo «icf-cn-gases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Gases y Disoluciones», para quien casi no sabe nada: qué es la presión y en qué se mide, qué quiere decir
// proporcional e inversa, la escala kelvin, y cada forma de medir la concentración (g/L, % en masa, mol/L, ppm) con un
// ejemplo resuelto despacio antes del ejercicio que la pide (`practica`). Tres modelos de simulación propios, al comienzo.
{
  const R = Math.round;
  const L = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // El buzo: bajo el agua la presión es 1 atm del aire más 1 atm por cada 10 m. El globo (24 L arriba) sigue a Boyle.
  SIM.modelos['gases-buzo'] = {
    alto: 170, v: { d: 0 },
    mandos: { d: { min: 0, max: 50, paso: 10, et: 'Profundidad (m)' } },
    calc: v => ({ P: 1 + v.d / 10, V: 24 / (1 + v.d / 10) }),
    dib(v, K, c) {
      const yc = 60 + v.d * 1.8, r = 6 + Math.sqrt(c.V) * 3.6;
      let h = K.r(14, 34, 200, 132, 'fa sn', 0) + K.l(14, 34, 214, 34, 'la') + K.t(20, 24, 'aire: 1 atm', 's tm', 'start');
      for (let k = 0; k <= 5; k++) h += K.l(214, 60 + k * 18, 222, 60 + k * 18, 'lm') + (k % 2 ? '' : K.t(226, 64 + k * 18, `${k * 10} m`, 's tm', 'start'));
      h += K.c(84, yc, r, 'fc') + VV.particulas(84 - r * 0.6, yc - r * 0.6, r * 1.2, r * 1.2, 8, { r: 2.4, a: 3, t: 1.2, tono: 'fA', semilla: 3 });
      h += K.l(143, yc + 2, 84 + r, yc, 'lm') + K.c(150, yc - 8, 6, 'fz') + K.r(143, yc - 2, 14, 16, 'fz', 5);
      return h + K.t(294, 50, 'presión', 's tm') + VV.num(294, 78, simV(c.P), 'atm') + K.t(294, 114, 'globo', 's tm') + VV.num(294, 142, simV(c.V), 'L');
    },
    lee: (v, c) => `$P = 1 + \\dfrac{${simX(v.d)}}{10} = ${simX(c.P)}\\ \\text{atm} \\qquad V = \\dfrac{24}{${simX(c.P)}} = ${simX(c.V)}\\ \\text{L}$`,
    dice: (v, c) => (v.d === 0 ? 'En la superficie solo empuja el aire: 1 atm, y el globo ocupa sus 24 L.' : `A ${simV(v.d)} m hay ${simV(c.P)} atm: el mismo aire, más apretado, ocupa ${simV(c.V)} L.`),
  };

  // Charles: un émbolo libre con una pesa (presión fija). El volumen sigue a los kelvin: V = T / 50.
  SIM.modelos['gases-charles'] = {
    alto: 170, v: { T: 300 },
    mandos: { T: { min: 150, max: 500, paso: 50, et: 'Temperatura (K)' } },
    calc: v => ({ V: v.T / 50 }),
    dib(v, K, c) {
      const yp = 150 - c.V * 11, cal = v.T >= 350;
      let h = K.r(40, yp, 110, c.V * 11, cal ? 'ff sn' : 'fa sn', 0) + VV.particulas(44, yp + 4, 102, c.V * 11 - 8, 10, { r: 3.5, a: 12, t: K.n(1.5 * Math.sqrt(300 / v.T)), tono: cal ? 'fF' : 'fA', semilla: 6 });
      h += K.pl([[40, 26], [40, 150], [150, 150], [150, 26]]) + K.r(40, yp - 8, 110, 8, 'fz', 2) + K.r(78, yp - 22, 34, 14, 'fg', 3);
      for (let k = 2; k <= 10; k += 2) h += K.l(150, 150 - k * 11, 158, 150 - k * 11, 'lm') + K.t(162, 154 - k * 11, `${k} L`, 's tm', 'start');
      h += K.t(95, 166, 'presión fija: 1 atm', 's tm');
      return h + K.t(280, 36, 'temperatura', 's tm') + VV.num(280, 64, R(v.T), 'K', 'tg') + K.t(280, 84, `${simV(R(v.T) - 273)} °C`, 's') + K.t(280, 112, 'volumen', 's tm') + VV.num(280, 140, simV(c.V), 'L');
    },
    lee: (v, c) => `$\\dfrac{V}{T} = \\dfrac{${simX(c.V)}}{${simX(v.T)}} = 0.02\\ \\text{L/K}$`,
    dice: (v, c) => `A ${simV(R(v.T))} K ocupa ${simV(c.V)} L: los litros siguen a los kelvin y su cociente no cambia.`,
  };

  // Un vaso: gramos de soluto y gramos de agua. Porcentaje en masa = soluto entre el total, por cien; el tono lo muestra.
  SIM.modelos['gases-vaso'] = {
    alto: 170, v: { s: 5, a: 100 },
    mandos: { s: { min: 0, max: 50, paso: 5, et: 'Soluto: sal (g)' }, a: { min: 100, max: 250, paso: 10, et: 'Solvente: agua (g)' } },
    calc: v => ({ total: v.s + v.a, pct: v.s / (v.s + v.a) * 100 }),
    dib(v, K, c) {
      const hh = c.total * 0.36, top = 150 - hh;
      let h = K.r(52, top, 116, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="52" y="${K.n(top)}" width="116" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, c.pct / 40))}"/>`;
      h += VV.particulas(56, top + 4, 108, hh - 8, v.s / 2.5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[50, 34], [50, 150], [170, 150], [170, 34]]);
      h += K.t(110, 166, `${simV(v.s)} g + ${simV(v.a)} g = ${simV(c.total)} g`, 's');
      return h + K.t(262, 50, 'porcentaje en masa', 's tm') + VV.num(262, 86, simV(c.pct), '%') + K.t(262, 108, 'de soluto', 's tm');
    },
    lee: (v, c) => `$\\dfrac{${simX(v.s)}}{${simX(v.s)} + ${simX(v.a)}} \\cdot 100 = ${simX(c.pct)}\\ \\%$`,
    dice: (v, c) => (v.s === 0 ? 'Sin soluto es solo agua: 0 %. Agrega gramos de sal y mira el tono.' : `De cada 100 g de disolución, ${simV(c.pct)} g son sal. Se divide entre el total, no entre el agua.`),
  };

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un vaso: borde, líquido (con tinte de 0 a 1), puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.75, puntos = 0, fondo = 0, tinte = 0) => {
    const yl = y + h * (1 - nivel), hl = y + h - 3 - yl;
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, hl, 'fa', 4);
    if (tinte > 0.01) s += `<rect class="xf fF sn" x="${K.n(x + 3)}" y="${K.n(yl)}" width="${K.n(w - 6)}" height="${K.n(hl)}" rx="4" opacity="${K.n(tinte)}"/>`;
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, hl - 20), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };
  // Ideas equivocadas como situación: a la izquierda el dibujo (lo que se cree y, luego, lo que pasa) y a la derecha las dos
  // frases. filas: [clave, se cree, pasa, dibujo(K, x, y, f)]; con v[clave] = 1 sale la idea y con 2, lo que pasa.
  const creePasa = filas => (v, K) => {
    let h = '';
    filas.forEach(([k, cree, pasa, dib], i) => {
      const y = 6 + i * 68;
      h += K.r(6, y, 328, 62, 'fc d', 10);
      h += K.f(v[k], dib(K, 12, y + 4, v[k] - 1) + K.t(124, y + 25, cree, 's tf', 'start'));
      h += K.f(v[k] - 1, K.t(124, y + 47, pasa, 's to', 'start'));
    });
    return h;
  };
  // Cuánto simula añade este archivo a una lección (la prueba de las simulaciones lleva la cuenta en XP_SUMA).
  const detalla = (id, o) => {
    const cuenta = () => EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length, antes = cuenta();
    xpDetalla(id, o);
    XP_SUMA[id] = (XP_SUMA[id] || 0) + cuenta() - antes;
  };

  // =========================================================================================== 1 · leyes de los gases
  {
    // Un globo, una botella «vacía» y una jarra de un litro.
    const aire = (v, K) => {
      let h = K.f(v.a, K.c(64, 74, 40, 'fa') + K.p([[58, 120], [70, 120], [64, 112]], 'fa') + K.t(64, 142, 'globo inflado', 's'));
      h += K.f(v.b, VV.particulas(38, 48, 52, 52, 9, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' }));
      h += K.f(v.c, K.r(146, 58, 44, 66, 'fn', 8) + K.r(159, 36, 18, 24, 'fn', 4) + VV.particulas(150, 62, 36, 58, 6, { r: 3.5, a: 10, t: 1, semilla: 7, tono: 'fA' }) + K.t(168, 142, 'botella «vacía»', 's'));
      h += K.f(v.d, K.r(248, 50, 64, 74, 'fn', 6) + [1, 2, 3].map(k => K.l(248, 124 - k * 18.5, 258, 124 - k * 18.5, 'lm')).join('') + K.t(282, 94, '1 L', 'b ta') + K.t(280, 142, 'volumen: litros', 's'));
      return h + K.f(v.e, K.t(170, 174, 'un gas llena todo su recipiente', 's tg'));
    };
    // Una caja con partículas que chocan y la columna de aire sobre una persona.
    const presion = (v, K) => {
      let h = K.r(16, 30, 130, 96, 'fn', 6) + VV.particulas(20, 34, 122, 88, R(6 + 10 * v.n), { r: 3.5, a: 16, t: 0.9, semilla: 5, tono: 'fA' });
      h += K.f(v.a, [48, 78, 108].map(y => VV.flecha(146, y, 164, y, 'lg') + VV.flecha(16, y, 2, y, 'lg')).join(''));
      h += K.f(v.p, K.t(8, 146, 'presión: choques en la pared', 's tg', 'start'));
      h += K.f(v.n, K.t(8, 166, 'más partículas: más presión', 's ta', 'start'));
      h += K.f(v.b, K.r(236, 16, 52, 92, 'fa sn', 0) + VV.particulas(238, 18, 48, 88, 10, { r: 3, a: 10, t: 1, semilla: 2, tono: 'fA' }) + VV.persona(262, 136, '', 'fz') + K.l(206, 148, 318, 148, 'lm') + K.t(304, 60, 'aire', 's tm'));
      h += K.f(v.c, K.t(262, 168, 'junto al mar: 1 atm', 's tg'));
      return h + K.f(v.d, K.t(170, 192, 'una llanta inflada: más de 2 atm', 's'));
    };
    // Dos tablas: panes y precio (proporcional), llaves y minutos (inversa).
    const propor = (v, K) => {
      let h = K.r(6, 6, 160, 174, 'fc d', 10) + K.r(174, 6, 160, 174, 'fc d', 10);
      const tabla = (x, f, titulo, cls, tono, filas, pie) => {
        let s = K.f(f, K.t(x + 80, 28, titulo, cls));
        filas.forEach(([a, b], i) => { s += K.f(f - (i < 2 ? 1 : 2), K.r(x + 10, 38 + i * 36, 140, 30, tono, 8) + K.t(x + 44, 58 + i * 36, a, 's') + K.t(x + 106, 58 + i * 36, b, 's')); });
        return s + K.f(f - 2, K.t(x + 80, 168, pie, `s ${cls}`));
      };
      h += tabla(6, v.a, 'proporcional', 'ta', 'fa', [['2 panes', '1 000 pesos'], ['4 panes', '2 000 pesos'], ['6 panes', '3 000 pesos']], 'precio ÷ panes = 500');
      return h + tabla(174, v.b, 'inversa', 'tg', 'fg', [['1 llave', '12 min'], ['2 llaves', '6 min'], ['3 llaves', '4 min']], 'llaves × minutos = 12');
    };
    // Un cilindro con émbolo: 9 L a 2 atm que se aprietan hasta 6 atm.
    const cuentaBoyle = (v, K) => {
      const w = v.V * 26;
      let h = K.r(24, 30, 240, 60, 'fc', 4) + K.r(24, 30, w, 60, 'fa', 4) + VV.particulas(28, 34, w - 8, 52, 12, { r: 3.5, a: 12, t: 1, semilla: 3, tono: 'fA' });
      h += K.r(24 + w, 28, 10, 64, 'fz', 3) + K.l(34 + w, 60, 300, 60, 'gr');
      h += K.f(v.a, K.t(24, 20, v.c > 0.5 && v.d < 0.5 ? '¿? L' : `${simV(R(v.V * 10) / 10)} L`, 'ta', 'start') + K.t(300, 20, v.c > 0.5 ? '6 atm' : '2 atm', 'tg', 'end'));
      h += K.f(v.b, K.t(170, 122, 'presión × volumen: 2 · 9 = 18', 's tg'));
      h += K.f(v.d, K.t(170, 144, 'volumen nuevo: 18 ÷ 6 = 3 L', 's to'));
      h += K.f(v.e, K.t(170, 166, 'presión × 3 → volumen ÷ 3', 's ta'));
      return h + K.f(v.f, K.t(170, 188, 'apretar nunca da más volumen', 's tf'));
    };
    // Dos termómetros lado a lado: Celsius y kelvin.
    const kelvin = (v, K) => {
      const y = k => 168 - k * 0.36;
      let h = K.r(104, 24, 12, 150, 'fc', 6) + K.r(224, 24, 12, 150, 'fc', 6) + K.t(110, 16, '°C', 'ta') + K.t(230, 16, 'K', 'tg');
      const raya = (k, f) => K.f(f, K.l(98, y(k), 122, y(k), 'lm') + K.l(218, y(k), 242, y(k), 'lm'));
      const fila = (k, c, rot, f, cls = '') => K.f(f, K.t(92, y(k) + 4, c, 's', 'end') + K.t(170, y(k) + 4, rot, `s ${cls}`));
      const kel = (k, s, f) => K.f(f, K.t(248, y(k) + 4, s, 's tg', 'start'));
      h += raya(273, v.b) + fila(273, '0', 'hielo se funde', v.b) + raya(373, v.c) + fila(373, '100', 'agua hierve', v.c);
      h += raya(0, v.d) + fila(0, '−273', 'cero absoluto', v.d - 1, 'tf') + kel(0, '0', v.d - 1) + kel(273, '273', v.e) + kel(373, '373', v.e);
      h += K.f(v.e, VV.flecha(128, 120, 212, 120, 'lg') + K.t(170, 112, 'sumar 273', 's tg'));
      h += K.f(v.g, VV.flecha(212, 148, 128, 148, 'la') + K.t(170, 140, 'restar 273', 's ta'));
      h += K.f(v.g, K.c(110, y(310), 4, 'fF') + K.c(230, y(310), 4, 'fF') + K.t(92, y(310) + 2, '37', 's tf', 'end') + K.t(248, y(310) + 2, '310', 's tf', 'start') + K.t(170, y(310) + 2, 'tu cuerpo', 's tf'));
      return h + K.f(v.h, K.t(170, 196, 'doble de kelvin: doble de energía', 's to'));
    };
    // Un tanque rígido con manómetro: 3 atm a 250 K que se calienta a 300 K.
    const gay = (v, K) => {
      const T = R(250 + 50 * v.t), P = R((3 + 0.6 * v.p) * 10) / 10, cal = v.t > 0.5, g = Math.PI * (1 - (P - 2) / 3);
      let h = K.r(24, 52, 126, 86, cal ? 'ff' : 'fa', 14) + VV.particulas(30, 58, 114, 74, 10, { r: 3.5, a: 14, t: K.n(1.3 - 0.5 * v.t), semilla: 4, tono: cal ? 'fF' : 'fA' });
      h += K.l(87, 46, 87, 52, 'lm') + K.c(87, 30, 18, 'fc') + K.l(87, 30, 87 + 13 * Math.cos(g), 30 - 13 * Math.sin(g), 'lg gr');
      h += K.f(v.a, K.t(87, 156, 'tanque rígido', 's tm') + K.t(245, 44, `${T} K`, 'b') + K.t(245, 72, cal && v.p < 0.5 ? '¿? atm' : `${simV(P)} atm`, 'b tg'));
      h += K.f(v.b, K.t(245, 100, '300 ÷ 250 = 1.2', 's ta'));
      h += K.f(v.c, K.t(245, 120, '3 · 1.2 = 3.6 atm', 's to'));
      h += K.f(v.d, K.t(245, 140, 'no es 3 + 50', 's tf'));
      return h + K.f(v.e, K.t(58, 190, 'Boyle: T fija', 's') + K.t(163, 190, 'Charles: P fija', 's') + K.t(276, 190, 'Gay-Lussac: V fijo', 's'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const eCrece = (K, x, y, f) => {
      let s = K.c(x + 52, y + 27, 25, 'fa');
      [[-12, -8], [10, -10], [0, 6], [-10, 10], [12, 8]].forEach(([a, b]) => { s += K.c(x + 52 + a * L(0.9, 1.25, f), y + 27 + b * L(0.9, 1.25, f), L(7, 3.5, f), 'fA'); });
      return s;
    };
    const eTermo = (K, x, y, f) => {
      const a = L(10, 42, f), b = L(20, 44, f);
      return K.r(x + 28, y + 4, 12, 48, 'fc', 6) + K.r(x + 30, y + 50 - a, 8, a, 'fF', 3) + K.r(x + 64, y + 4, 12, 48, 'fc', 6) + K.r(x + 66, y + 50 - b, 8, b, 'fF', 3);
    };
    const eJeringa = (K, x, y, f) => {
      const n = R(L(12, 6, f));
      let s = K.r(x + 8, y + 12, 88, 30, 'fc', 4) + K.r(x + 8, y + 12, 44, 30, 'fa', 4) + K.r(x + 52, y + 9, 7, 36, 'fz', 2) + K.l(x + 59, y + 27, x + 98, y + 27, 'gr');
      for (let i = 0; i < n; i++) s += K.c(x + 14 + (i % 6) * 6.4, y + (n <= 6 ? 27 : 20 + Math.floor(i / 6) * 13), 2.6, 'fA');
      return s;
    };

    detalla('icf-cn-gases-1', {
      antes: [
        ['Desde cero: el aire también es materia',
          xpMira('dibujo', 'Antes de las leyes, lo más básico: el **aire** es un **gas**, ocupa espacio y está hecho de partículas que no ves.', { dib: aire, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 186 }, [
            ['En Materia y Mezclas viste tres estados: sólido, líquido y gas.', {}],
            ['El aire es un gas: no se ve, pero infla un globo porque ocupa espacio.', { a: 1 }],
            ['Por dentro son partículas sueltas, muy separadas, que vuelan en todas direcciones.', { b: 1 }],
            ['Una botella «vacía» en realidad está llena de aire: de esas mismas partículas.', { c: 1 }],
            ['El espacio que ocupa un gas es su volumen y se mide en litros, L.', { d: 1 }],
            ['Un gas no tiene tamaño propio: se riega hasta llenar el recipiente donde esté.', { e: 1 }],
          ], 'Un gas es materia: partículas sueltas que llenan todo el recipiente. Su volumen se mide en litros.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre el aire.', { modo: 'toca', meta: [0, 2], paras: [['Una botella destapada y «vacía» está llena de partículas de aire'], ['El aire no ocupa espacio, porque no se ve'], ['Un gas se riega hasta llenar su recipiente'], ['Las partículas de un gas están pegadas y quietas']], pista: 'Recuerda el globo: algo lo mantiene inflado, aunque no lo veas.' }, 'El aire es materia: ocupa espacio y llena el recipiente, aunque no se vea.')],
      ],
      luego: {
        'Desde cero: qué es un gas': [
          ['Paso a paso: la presión y la atmósfera',
            xpMira('dibujo', 'La **presión** de un gas es el empuje de sus choques sobre cada pedazo de pared. Se mide en **atmósferas**, atm.', { dib: presion, v: { a: 0, p: 0, n: 0, b: 0, c: 0, d: 0 }, alto: 202 }, [
              ['Cada partícula que choca con la pared le da un empujoncito hacia afuera.', { a: 1 }],
              ['La presión es el empuje de todos esos choques sobre cada pedazo de pared.', { p: 1 }],
              ['Si metes más partículas en la misma caja, hay más choques: sube la presión.', { n: 1 }],
              ['El aire que nos rodea también choca contra todo: contra ti y contra la mesa.', { b: 1 }],
              ['A esa presión del aire, medida junto al mar, se le llama una atmósfera: 1 atm.', { c: 1 }],
              ['Una llanta inflada guarda aire a más de 2 atm: empuja más que el aire de afuera.', { d: 1 }],
            ], 'Presión: choques contra la pared. Más partículas, más presión. El aire junto al mar empuja con 1 atm.'),
            xpHaz('dibujo', 'Un balón rígido marca 1 atm con 5 bombazos de aire. Pon los **bombazos** para que marque **3 atm**.', {
              dib: (v, K) => K.c(110, 78, 54, 'fa') + VV.particulas(74, 42, 72, 72, R(v.b * 1.2), { r: 3.2, a: 14, t: 0.9, semilla: 6, tono: 'fA' }) + K.t(250, 46, 'presión', 's tm') + VV.num(250, 78, simV(v.b / 5), 'atm') + K.t(250, 104, `${R(v.b)} bombazos`, 's'),
              v: { b: 5 }, metas: { b: 15 }, alto: 200, manijas: [{ k: 'b', min: 5, max: 25, paso: 5, et: 'bombazos de aire' }],
              pista: 'Piensa cuántas veces más choques necesitas: hacen falta esas mismas veces más partículas.' }, 'Mismo balón y misma temperatura: el triple de partículas da el triple de choques, 3 atm.')],
          ['Paso a paso: proporcional o inversa',
            xpMira('dibujo', 'Dos palabras que usan todas las leyes de los gases: **proporcional** e **inversa**. Míralas con cosas de la casa.', { dib: propor, v: { a: 0, b: 0 }, alto: 186 }, [
              ['Proporcional: dos cantidades que crecen juntas, en la misma medida.', { a: 1 }],
              ['Dos panes cuestan 1 000 pesos; cuatro panes, 2 000. Doble de panes, doble de precio.', { a: 2 }],
              ['Al dividir el precio entre los panes siempre da 500: ese cociente no cambia.', { a: 3 }, '$1\\,000 \\div 2 = 2\\,000 \\div 4 = 500$'],
              ['Inversa: cuando una cantidad crece, la otra se achica en la misma medida.', { b: 1 }],
              ['Una llave llena el tanque en 12 minutos; dos llaves, en 6. Doble de llaves, mitad de tiempo.', { b: 2 }],
              ['Al multiplicar llaves por minutos siempre da 12: ese producto no cambia.', { b: 3 }, '$1 \\cdot 12 = 2 \\cdot 6 = 3 \\cdot 4$'],
            ], 'Proporcional: crecen juntas y su cociente no cambia. Inversa: una crece, la otra baja; su producto no cambia.'),
            xpHaz('dibujo', 'Tres llaves iguales llenan un tanque en **8 min**. Pon los **minutos** que tardan **seis** llaves.', {
              dib: (v, K) => {
                let h = K.r(34, 52, 150, 70, 'fn', 6) + K.r(37, 76, 144, 43, 'fa', 4);
                for (let i = 0; i < 6; i++) h += K.r(40 + i * 24, 20, 12, 18, 'fz', 3) + K.l(46 + i * 24, 38, 46 + i * 24, 50, 'la');
                return h + K.t(262, 44, '3 llaves · 8 min = 24', 's tm') + K.t(262, 76, `6 llaves · ${R(v.m)} min`, 's') + VV.num(262, 108, 6 * R(v.m), '', 6 * R(v.m) === 24 ? 'to' : 'tf');
              },
              v: { m: 16 }, metas: { m: 4 }, alto: 200, manijas: [{ k: 'm', min: 1, max: 16, paso: 1, et: 'minutos con seis llaves' }],
              pista: 'Es una relación inversa: el producto de llaves por minutos debe quedar igual que antes.' }, 'El doble de llaves tarda la mitad: $6 \\cdot 4 = 24$, igual que $3 \\cdot 8$.')],
        ],
        Boyle: [
          ['Paso a paso: una cuenta de Boyle',
            xpMira('dibujo', 'La ley de Boyle es una relación **inversa** entre presión y volumen. Resolvamos una cuenta despacio, en dos pasos.', { dib: cuentaBoyle, v: { V: 9, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['Un gas encerrado ocupa 9 litros a 2 atmósferas. La temperatura no va a cambiar.', { a: 1 }],
              ['Paso 1: multiplica presión por volumen. Ese producto es el que no cambia.', { b: 1 }, '$2 \\cdot 9 = 18$'],
              ['Se empuja el émbolo, la tapa que se desliza, hasta que la presión sube a 6 atm.', { c: 1 }],
              ['Paso 2: divide el producto entre la presión nueva. Quedan 3 litros.', { V: 3, d: 1 }, '$18 \\div 6 = 3$'],
              ['Revisa el sentido: la presión se triplicó y el volumen quedó en la tercera parte.', { e: 1 }],
              ['Si al apretar te da un volumen más grande, multiplicaste donde era dividir.', { f: 1 }],
            ], 'Boyle en dos pasos: el producto de presión por volumen del comienzo; luego se divide entre el dato nuevo.'),
            xpHaz('hoja', 'Un fuelle guarda 15 L de aire a 2 atm. Se aprieta, sin calentarlo, hasta 5 atm. Subraya su volumen.', { modo: 'toca', meta: [1], paras: [['37.5 L, porque la presión creció 2.5 veces.'], ['6 L, porque 30 entre 5 da 6.'], ['12 L, porque la presión subió 3 atm.']], pista: 'Primero el producto del comienzo; después reparte ese producto entre la presión nueva.' }, '$2 \\cdot 15 = 30$ y $30 \\div 5 = 6$ L: más presión, menos volumen.')],
          ['Paso a paso: el globo del buzo',
            simMira('gases-buzo', 'Bajo el agua la presión crece: al aire de arriba se le suma el **peso del agua**. Mira qué le pasa a un globo.', { d: 0 }, [
              ['En la superficie solo empuja el aire de arriba: la presión es de 1 atm.', {}],
              ['El agua también pesa y aprieta: cada 10 metros de agua suman 1 atm más.', { d: 10 }],
              ['A 20 metros son 3 atm: una del aire y dos del agua. El globo queda en la tercera parte.', { d: 20 }],
              ['Es Boyle: presión por volumen da siempre 24, porque el aire del globo es el mismo.', { d: 50 }],
              ['Al subir pasa lo contrario: la presión baja y el aire del globo se expande.', { d: 10 }],
              ['Por eso un buzo nunca sube aguantando el aire: se le hincharían los pulmones.', { d: 0 }],
            ], 'Bajo el agua: 1 atm del aire más 1 atm por cada 10 m. El aire encerrado se encoge según Boyle.'),
            simHaz('gases-buzo', 'Un buzo baja con un globo de 24 L. Cambia la **profundidad** hasta que el globo ocupe **6 L**.',
              { v: { d: 0 }, hasta: c => simCasi(c.V, 6), sol: { d: 30 },
                predice: { q: 'Si el buzo baja de 10 m a 20 m, la presión sobre el globo…', ops: ['se duplica', 'pasa de 2 a 3 atm', 'no cambia'], bien: 1,
                  porque: 'Cuenta también el aire: son 2 atm a 10 m y 3 atm a 20 m. No es el doble.' } },
              'Para la cuarta parte del volumen hacen falta 4 atm: 1 del aire y 3 del agua, o sea 30 m.')],
        ],
        Charles: [
          ['Paso a paso: una cuenta de Charles',
            simMira('gases-charles', 'La ley de Charles es una relación **proporcional** entre el volumen y los kelvin, a presión fija. Una cuenta, despacio.', { T: 250 }, [
              ['Un émbolo libre, que sube y baja, encierra 5 litros de gas a −23 °C.', {}],
              ['Paso 1: pasa a kelvin. Menos 23 más 273 son 250 K.', {}, '$-23 + 273 = 250$'],
              ['Se calienta hasta 77 °C, que son 350 K. El émbolo sube: la presión sigue igual.', { T: 350 }, '$77 + 273 = 350$'],
              ['Paso 2: ¿por cuánto se multiplicaron los kelvin? 350 entre 250 da 1.4.', {}, '$350 \\div 250 = 1.4$'],
              ['Paso 3: el volumen se multiplica por lo mismo. 5 por 1.4 son 7 litros.', {}, '$5 \\cdot 1.4 = 7$'],
              ['Al enfriar pasa lo mismo al revés: a 150 K quedan apenas 3 litros.', { T: 150 }],
            ], 'Charles en tres pasos: a kelvin, cuántas veces cambiaron los kelvin, y el volumen cambia esas mismas veces.'),
            simHaz('gases-charles', 'El émbolo libre encierra 8 L de gas a 400 K. Cambia la **temperatura** hasta que el gas ocupe **6 L**.',
              { v: { T: 400 }, hasta: c => simCasi(c.V, 6), sol: { T: 300 },
                predice: { q: 'Si los kelvin bajan a la mitad, con la misma presión, el volumen…', ops: ['baja a la mitad', 'no cambia', 'se duplica'], bien: 0,
                  porque: 'A presión fija el volumen sigue a los kelvin: mitad de kelvin, mitad de litros.' } },
              'De 8 L a 6 L es quedar en tres cuartos: los kelvin también, de 400 a 300.')],
        ],
        'Recipiente rígido': [
          ['Paso a paso: Gay-Lussac con números',
            xpMira('dibujo', 'En un recipiente rígido manda la ley de **Gay-Lussac**: la presión es **proporcional** a los kelvin.', { dib: gay, v: { t: 0, p: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Un tanque de acero no puede crecer: su volumen es fijo. Marca 3 atm a 250 K.', { a: 1 }],
              ['Se calienta hasta 300 K. Las partículas van más rápido y golpean más fuerte.', { t: 1 }],
              ['Paso 1: ¿por cuánto se multiplicaron los kelvin? 300 entre 250 da 1.2.', { b: 1 }, '$300 \\div 250 = 1.2$'],
              ['Paso 2: la presión se multiplica por lo mismo. 3 por 1.2 son 3.6 atm.', { p: 1, c: 1 }, '$3 \\cdot 1.2 = 3.6$'],
              ['Ojo: subió 50 kelvin, pero a la presión no se le suman 50. Se multiplica.', { d: 1 }],
              ['Las tres leyes se distinguen por lo que queda fijo: temperatura, presión o volumen.', { e: 1 }],
            ], 'Gay-Lussac: con el volumen fijo, la presión cambia las mismas veces que los kelvin.'),
            simHaz('gas', 'Un tanque rígido de 4 L está a 4 atm. Baja la **temperatura** hasta que la presión sea de **1 atm**.',
              { v: { V: 4, T: 600 }, mueve: ['T'], hasta: c => simCasi(c.P, 1), sol: { T: 150 },
                predice: { q: 'Para bajar la presión a la cuarta parte, sin cambiar el volumen, los kelvin deben…', ops: ['bajar a la cuarta parte', 'bajar 4 K', 'quedar iguales'], bien: 0,
                  porque: 'A volumen fijo la presión sigue a los kelvin: la cuarta parte de 600 K son 150 K.' } },
              'De 600 K a 150 K los kelvin quedan en la cuarta parte, y la presión también: de 4 a 1 atm.')],
        ],
        'Más difícil: la gráfica de Boyle': [
          ['Errores con los gases',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes sobre los gases. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: las partículas crecen', 'pasa: corren y se separan', eCrece], ['b', 'idea: de 10 a 20 °C, el doble', 'pasa: 283 a 293 K, casi igual', eTermo], ['c', 'idea: aparece más gas', 'pasa: el mismo, más apretado', eJeringa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: al calentar un gas, cada partícula se infla y por eso ocupa más.', { a: 1 }],
              ['Lo que pasa: las partículas siguen del mismo tamaño; van más rápido y se separan.', { a: 2 }],
              ['Idea equivocada: pasar de 10 °C a 20 °C es duplicar la temperatura del gas.', { b: 1 }],
              ['Lo que pasa: en kelvin va de 283 a 293. Sube muy poco, menos de un 4 %.', { b: 2 }],
              ['Idea equivocada: al apretar una jeringa tapada aparece más gas adentro.', { c: 1 }],
              ['Lo que pasa: son las mismas partículas en menos espacio. Por eso chocan más.', { c: 2 }],
            ], 'Las partículas no crecen ni se multiplican: cambian su rapidez y su separación. Las cuentas van en kelvin.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Al calentar un globo, sus partículas se mueven más rápido y se separan'], ['De 50 °C a 100 °C un gas duplica su volumen, si la presión no cambia'], ['Al apretar aire en una jeringa tapada, la cantidad de aire es la misma'], ['A 0 °C las partículas de un gas ya están quietas']], pista: 'Revisa en cada una si la cuenta está en kelvin y si alguna partícula aparece, crece o se detiene.' }, 'De 323 K a 373 K no hay el doble; y a 0 °C, que son 273 K, las partículas todavía se mueven.')],
        ],
      },
      previo: {
        Charles: [
          ['Paso a paso: la escala kelvin',
            xpMira('dibujo', 'Las leyes de los gases usan la temperatura en **kelvin**, K: una escala que empieza donde el movimiento se acaba.', { dib: kelvin, v: { b: 0, c: 0, d: 0, e: 0, g: 0, h: 0 }, alto: 204 }, [
              ['El termómetro de la casa marca grados Celsius: 0 donde el hielo se funde.', { b: 1 }],
              ['Y 100 donde el agua hierve junto al mar. Pero el cero de Celsius no es «nada».', { c: 1 }],
              ['Al enfriar un gas, sus partículas van más lento. Hay un frío en que casi se detendrían.', { d: 1 }],
              ['Ese frío es −273 °C: el cero absoluto. Los kelvin empiezan a contar desde ahí.', { d: 2 }],
              ['Por eso, para pasar de Celsius a kelvin se suman 273. El hielo se funde a 273 K.', { e: 1 }, '$0 + 273 = 273$'],
              ['Y para volver se restan: tu cuerpo, a 310 K, está a 37 °C.', { g: 1 }, '$310 - 273 = 37$'],
              ['En kelvin no hay negativos, y el doble de kelvin sí es el doble de energía de movimiento.', { h: 1 }],
            ], 'Kelvin = Celsius + 273. Celsius = kelvin − 273. El cero de kelvin es el frío máximo.'),
            xpHaz('dibujo', 'Un horno de laboratorio debe quedar a **323 K**. Mueve el termómetro hasta esa temperatura, en **grados Celsius**.', {
              dib: (v, K) => K.r(40, 60, 260, 22, 'fc', 11) + K.r(40, 60, 26 + v.c * 2.34, 22, 'fF', 11) + K.c(40, 71, 18, 'fF') + VV.num(170, 40, R(v.c), '°C', 'tf') + K.t(170, 118, 'meta del horno: 323 K', 's tm'),
              v: { c: 0 }, metas: { c: 50 }, alto: 200, manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'grados Celsius' }],
              pista: 'Para volver de kelvin a Celsius se quita lo mismo que se había sumado.' }, '$323 - 273 = 50$: el horno queda a 50 °C.')],
        ],
      },
      practica: {
        'Paso a paso: la presión y la atmósfera': ['gases-balon-bombazos'],
        'Paso a paso: una cuenta de Boyle': ['gases-jeringa-manometro'],
        'Paso a paso: una cuenta de Charles': ['gases-globo-congelador'],
        'Paso a paso: Gay-Lussac con números': ['gases-lata-y-globo'],
        'Más difícil: la gráfica de Boyle': ['gases-curva-boyle'],
        'Errores con los gases': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Mira qué queda fijo. Boyle: presión por volumen no cambia. Charles y Gay-Lussac: siguen a los kelvin (°C + 273).',
    });
  }

  // ================================================================================================ 2 · concentración
  {
    // Un vaso donde el azúcar se disuelve y tres tarjetas de unidades.
    const medidas = (v, K) => {
      const dis = Math.min(1, v.b);
      let h = K.f(v.a, vaso(K, 24, 40, 84, 96, 0.75, 12 * dis, 12 * (1 - dis)) + K.t(66, 156, dis < 0.5 ? 'azúcar en el fondo' : 'azúcar disuelta', 's'));
      h += K.f(v.b - 1, K.t(72, 176, '200 g + 10 g = 210 g', 's tg'));
      h += K.f(v.c, K.r(150, 14, 182, 70, 'fg', 10) + K.t(241, 34, 'masa: gramos', 's') + K.t(241, 54, '1 g = 1 000 mg', 's') + K.t(241, 72, '1 kg = 1 000 g', 's'));
      h += K.f(v.d, K.r(150, 92, 182, 52, 'fa', 10) + K.t(241, 112, 'volumen: litros', 's') + K.t(241, 132, '1 L = 1 000 mL', 's'));
      return h + K.f(v.e, K.r(150, 152, 182, 36, 'fc', 10) + K.t(241, 175, '1 mL de agua pesa 1 g', 's'));
    };
    // 21 g en 3 L, repartidos en tres botellas de un litro.
    const gpl = (v, K) => {
      const dots = (x, y, w, hh, n) => { let s = ''; for (let i = 0; i < n; i++) s += K.c(x + 8 + (i * 29) % (w - 16), y + 8 + (i * 17) % (hh - 16), 2.8, 'fk'); return s; };
      let h = K.f(v.a, K.r(20, 34, 90, 110, 'fn', 6) + K.r(23, 54, 84, 87, 'fa', 4) + dots(23, 54, 84, 87, 21) + K.t(65, 162, '21 g en 3 L', 's'));
      h += K.f(v.b, [150, 212, 274].map(x => K.r(x, 64, 48, 80, 'fn', 6) + K.r(x + 3, 80, 42, 61, 'fa', 4) + dots(x + 3, 80, 42, 61, 7) + K.t(x + 24, 162, '1 L · 7 g', 's')).join(''));
      h += K.f(v.c, K.t(236, 30, '21 ÷ 3 = 7 g/L', 'tg'));
      h += K.f(v.d, K.t(236, 50, '«por cada litro»', 's tm'));
      h += K.f(v.e, K.t(170, 186, 'otro vaso: 10 g en 1 L = 10 g/L', 's ta'));
      return h + K.f(v.g, K.t(170, 206, 'gramos = 7 g/L · 3 L = 21 g', 's to'));
    };
    // 12 g de sal en 138 g de agua.
    const pmasa = (v, K) => {
      let h = K.f(v.a, K.r(20, 34, 24, 34, 'fg', 3) + K.r(44, 34, 276, 34, 'fa', 3) + K.t(20, 26, 'sal: 12 g', 's tg', 'start') + K.t(320, 26, 'agua: 138 g', 's ta', 'end'));
      h += K.f(v.b, K.cota(20, 80, 320, 80, 'disolución: 150 g', 'to'));
      h += K.f(v.c, K.t(96, 126, '12 ÷ 150 = 0.08', 'tg'));
      h += K.f(v.d, K.t(250, 126, '0.08 × 100 = 8 %', 'to'));
      h += K.f(v.e, K.r(70, 142, 200, 20, 'fa', 3) + K.r(70, 142, 16, 20, 'fg', 3) + K.t(170, 180, 'en cada 100 g: 8 g de sal', 's'));
      return h + K.f(v.g, K.t(170, 204, 'entre el total, no entre el agua', 's tf'));
    };
    // El mol, la masa molar y una jarra de 4 L con 2 mol.
    const molar = (v, K) => {
      const bolsa = (x, y) => K.r(x - 20, y - 16, 40, 32, 'fg', 9) + K.t(x, y + 4, '1 mol', 's');
      let h = K.f(v.a, bolsa(50, 40) + K.t(86, 36, 'un mol: un paquete de', 's', 'start') + K.t(86, 53, '6.02 × 10²³ partículas', 's ta', 'start'));
      h += K.f(v.b, K.t(170, 84, 'glucosa: 1 mol pesa 180 g', 's tg'));
      h += K.f(v.c, K.t(170, 106, '360 g ÷ 180 = 2 mol', 'tg'));
      h += K.f(v.d, K.r(40, 120, 110, 70, 'fn', 6) + K.r(43, 134, 104, 53, 'fa', 4) + bolsa(72, 162) + bolsa(118, 162) + K.t(95, 206, '4 L de disolución', 's'));
      h += K.f(v.e, K.t(244, 146, '2 mol ÷ 4 L', 's') + K.t(244, 172, '0.5 mol/L', 'b to'));
      return h + K.f(v.g, K.t(244, 196, 'se escribe 0.5 M', 's tm'));
    };
    // Un miligramo en un kilogramo, y un tanque con flúor.
    const ppm = (v, K) => {
      let h = K.f(v.a, K.r(20, 16, 84, 84, 'fa', 4) + K.c(96, 92, 2.2, 'fF') + K.t(62, 62, '1 kg', 'b') + K.t(62, 118, '= 1 000 000 mg', 's') + K.ar(126, 92, 102, 92, 'lg') + K.t(130, 96, '1 mg', 's tf', 'start'));
      h += K.f(v.b, K.t(250, 38, '1 ppm =', 'tg') + K.t(250, 58, '1 mg por cada kg', 's'));
      h += K.f(v.c, K.r(176, 74, 148, 44, 'fc', 8) + K.t(250, 92, 'flúor: 12 mg', 's') + K.t(250, 109, 'agua: 8 kg', 's'));
      h += K.f(v.d, K.t(170, 148, '12 mg ÷ 8 kg = 1.5 ppm', 'to'));
      h += K.f(v.e, K.t(170, 172, 'si viene en gramos: 1 g = 1 000 mg', 's tm'));
      return h + K.f(v.g, K.t(170, 196, 'en agua: 1 kg ≈ 1 L, o sea mg/L', 's ta'));
    };
    // Medio litro a 40 g/L que se lleva a 8 g/L: los mismos 20 puntos en más agua.
    const c1v1 = (v, K) => {
      const dots = (x, y, w, hh) => { let s = ''; for (let i = 0; i < 20; i++) s += K.c(x + 5 + (i * 13) % (w - 10), y + 4 + (i * 7) % Math.max(1, hh - 8), 2.4, 'fk'); return s; };
      const agua = (x, y, hh, op) => K.r(x, y, 66, hh, 'fa sn', 0) + `<rect class="xf fF sn" x="${x}" y="${y}" width="66" height="${hh}" opacity="${op}"/>`;
      let h = K.f(v.a, agua(32, 120, 20, 0.6) + dots(32, 120, 66, 20) + K.pl([[30, 30], [30, 140], [100, 140], [100, 30]]) + K.t(65, 158, '0.5 L a 40 g/L', 's'));
      h += K.f(v.b, K.t(65, 178, '40 · 0.5 = 20 g', 's tg'));
      h += K.f(v.c, VV.flecha(112, 100, 168, 100, 'lm') + K.t(140, 92, '+ agua', 's ta') + agua(182, 40, 100, 0.12) + dots(182, 40, 66, 100) + K.pl([[180, 30], [180, 140], [250, 140], [250, 30]]) + K.t(215, 158, v.d > 0.5 ? '2.5 L a 8 g/L' : '¿? L a 8 g/L', 's'));
      h += K.f(v.d, K.t(215, 178, '20 ÷ 8 = 2.5 L', 's to'));
      h += K.f(v.e, K.t(296, 84, 'agua:', 's tm') + K.t(296, 102, '2.5 − 0.5', 's') + K.t(296, 122, '= 2 L', 'ta'));
      return h + K.f(v.g, K.t(170, 206, 'C₁ · V₁ = C₂ · V₂: 40 · 0.5 = 8 · 2.5', 's tg'));
    };
    // Tres vasos: diluida, concentrada y saturada (con granos en el fondo).
    const tresVasos = (v, K) => {
      let h = K.f(v.a, vaso(K, 20, 32, 84, 90, 0.75, 4, 0, 0.1) + K.t(62, 142, 'diluida', 'ta'));
      h += K.f(v.b, vaso(K, 128, 32, 84, 90, 0.75, 14, 0, 0.45) + K.t(170, 142, 'concentrada', 'tg'));
      h += K.f(v.c, vaso(K, 236, 32, 84, 90, 0.75, 18, 6 * Math.min(1, v.e), 0.7) + K.f(v.d, K.t(278, 142, 'saturada', 'tf')));
      h += K.f(v.d, K.t(170, 168, 'a 20 °C: 36 g de sal en 100 g de agua', 's'));
      h += K.f(v.e, K.t(334, 22, 'lo que sobra, al fondo', 's tm', 'end'));
      return h + K.f(v.g, K.t(170, 192, 'saturada: llegó al tope', 's to'));
    };
    // Las tres ideas equivocadas, dibujadas.
    const tinte = (K, x, y, w, hh, op) => K.r(x, y, w, hh, 'fa', 4) + `<rect class="xf fF sn" x="${K.n(x)}" y="${K.n(y)}" width="${w}" height="${hh}" rx="4" opacity="${K.n(op)}"/>`;
    const eOlla = (K, x, y, f) => tinte(K, x + 4, y + 16, 62, 34, L(0.75, 0.15, f)) + tinte(K, x + 76, y + 28, 22, 22, L(0.15, 0.75, f));
    const eAgua = (K, x, y, f) => {
      const n = R(L(4, 10, f));
      let s = K.r(x + 26, y + 4, 52, 48, 'fn', 5) + K.r(x + 29, y + 12, 46, 37, 'fa', 3);
      for (let i = 0; i < n; i++) s += K.c(x + 36 + (i % 5) * 8, y + 24 + Math.floor(i / 5) * 14, 2.8, 'fk');
      return s;
    };
    const eBolsa = (K, x, y, f) => K.r(x + 16, y + 12, 72, 34, 'fg', 10) + K.t(x + 52, y + 34, f < 0.5 ? '5 g' : '5 000 mg', 's');

    detalla('icf-cn-gases-2', {
      antes: [
        ['Desde cero: disolver y medir cantidades',
          xpMira('dibujo', 'Antes de medir qué tan cargada está una bebida, repasa qué es **disolver** y en qué **unidades** se mide.', { dib: medidas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 196 }, [
            ['En Materia y Mezclas viste mezclas homogéneas: las que se ven iguales en todas partes.', { a: 1 }],
            ['Al revolver, el azúcar se disuelve: se reparte partícula por partícula y deja de verse.', { b: 1 }],
            ['No desapareció: sigue ahí. Por eso el agua queda dulce y pesa más que antes.', { b: 2 }],
            ['Las masas se miden en gramos. Un gramo tiene 1 000 miligramos; un kilogramo, 1 000 gramos.', { c: 1 }],
            ['Los líquidos se miden por su volumen: un litro tiene 1 000 mililitros.', { d: 1 }],
            ['Un dato útil: un mililitro de agua pesa un gramo; un litro, un kilogramo.', { e: 1 }],
          ], 'Disolver es repartir, no desaparecer. 1 g = 1 000 mg, 1 kg = 1 000 g, 1 L = 1 000 mL.'),
          xpHaz('hoja', 'Pon al margen la cantidad que es **igual** a cada una.', { modo: 'margen', rotulos: ['2 000 mg', '500 mL', '3 000 g'], meta: [1, 2, 0], paras: [['Medio litro de leche'], ['Tres kilogramos de arroz'], ['Dos gramos de sal']], pista: 'Cada unidad grande trae mil de la pequeña.' }, 'Medio litro son 500 mL, 3 kg son 3 000 g y 2 g son 2 000 mg.')],
      ],
      luego: {
        'Desde cero: soluto, solvente y disolución': [
          ['Paso a paso: gramos por litro',
            xpMira('dibujo', 'La forma más directa de medir la **concentración**: cuántos **gramos de soluto** le tocan a **cada litro**.', { dib: gpl, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En una jarra hay 21 gramos de panela disueltos en 3 litros de bebida.', { a: 1 }],
              ['Imagina repartir esa bebida en tres botellas de un litro: el soluto se reparte igual.', { b: 1 }],
              ['A cada litro le tocan 7 gramos. Esa es la concentración: 7 gramos por litro.', { c: 1 }, '$21 \\div 3 = 7$'],
              ['Se escribe 7 g/L. La rayita se lee «por cada»: gramos por cada litro.', { d: 1 }],
              ['Un vaso con 10 g en 1 litro tiene menos panela, pero está más cargado: 10 g/L.', { e: 1 }],
              ['Y al revés: si conoces los g/L y los litros, multiplicas para saber los gramos.', { g: 1 }, '$7 \\cdot 3 = 21$'],
            ], 'Concentración en g/L: gramos de soluto entre litros de disolución. Dice cuánto hay en cada litro.'),
            simHaz('diluye', 'Hay 2 L de agua de panela muy clara. Agrega **soluto** hasta que quede a **25 g por litro**.',
              { v: { g: 10, V: 2 }, mueve: ['g'], hasta: c => simCasi(c.conc, 25), sol: { g: 50 },
                predice: { q: 'Si se duplican los gramos de soluto en los mismos litros, la concentración…', ops: ['se duplica', 'no cambia', 'baja a la mitad'], bien: 0,
                  porque: 'El doble de gramos en los mismos litros: a cada litro le toca el doble.' } },
              'Para 25 g en cada litro, con 2 litros, hacen falta $25 \\cdot 2 = 50$ g.')],
        ],
        'Soluto y disolución': [
          ['Paso a paso: molaridad',
            xpMira('dibujo', 'En química el soluto se cuenta en **moles**. La **molaridad** dice cuántos moles hay en cada litro: mol/L.', { dib: molar, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['En Reacciones y Cantidades viste el mol: un paquete con un número fijo y enorme de partículas.', { a: 1 }],
              ['La masa molar dice cuánto pesa un mol. Un mol de glucosa, un azúcar, pesa 180 gramos.', { b: 1 }],
              ['Entonces 360 gramos de glucosa son 2 moles: divide los gramos entre la masa molar.', { c: 1 }, '$360 \\div 180 = 2$'],
              ['Esos 2 moles se disuelven en agua hasta completar 4 litros de disolución.', { d: 1 }],
              ['Molaridad: moles de soluto entre litros de disolución. 2 entre 4 da 0.5 mol/L.', { e: 1 }, '$2 \\div 4 = 0.5$'],
              ['También se escribe 0.5 M. Es la misma idea de los g/L, pero contando en moles.', { g: 1 }],
            ], 'Molaridad: moles de soluto entre litros de disolución, en mol/L. Moles: gramos entre la masa molar.'),
            xpHaz('dibujo', 'Hay **3 mol** de sal disueltos. Ajusta el **volumen** de la disolución para que quede a **1.5 mol/L**.', {
              dib: (v, K) => {
                const hh = v.V * 16;
                let s = K.r(50, 20, 110, 104, 'fn', 6) + K.r(53, 121 - hh, 104, hh, 'fa', 4);
                for (let i = 0; i < 3; i++) s += K.c(75 + i * 30, 110, 9, 'fg');
                for (let k = 2; k <= 6; k += 2) s += K.l(160, 121 - k * 16, 168, 121 - k * 16, 'lm') + K.t(172, 125 - k * 16, `${k} L`, 's tm', 'start');
                return s + K.t(262, 50, `3 mol en ${simV(v.V)} L`, 's') + VV.num(262, 84, simV(3 / v.V)) + K.t(262, 104, 'mol/L', 's tm');
              },
              v: { V: 6 }, metas: { V: 2 }, alto: 200, manijas: [{ k: 'V', min: 1, max: 6, paso: 0.5, et: 'volumen de la disolución (L)' }],
              pista: 'Busca el volumen que, al repartir los 3 moles, le deje 1.5 a cada litro.' }, '$3 \\div 2 = 1.5$ mol/L: tres moles repartidos en dos litros.')],
          ['Paso a paso: partes por millón',
            xpMira('dibujo', 'Para cantidades diminutas se usan las **partes por millón**, ppm: miligramos de soluto en cada kilogramo.', { dib: ppm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['Un kilogramo tiene un millón de miligramos. Un miligramo ahí es una parte por millón.', { a: 1 }],
              ['Por eso 1 ppm es 1 miligramo de soluto por cada kilogramo de disolución.', { b: 1 }],
              ['Un tanque tiene 12 miligramos de flúor disueltos en 8 kilogramos de agua.', { c: 1 }],
              ['Divide los miligramos entre los kilogramos: 12 entre 8 da 1.5 ppm.', { d: 1 }, '$12 \\div 8 = 1.5$'],
              ['Antes de dividir revisa las unidades: si el soluto viene en gramos, pásalo a miligramos.', { e: 1 }],
              ['En agua, un kilogramo es casi un litro: por eso también verás miligramos por litro.', { g: 1 }],
            ], 'ppm: miligramos de soluto entre kilogramos de disolución. Sirve para cantidades muy pequeñas.'),
            xpHaz('dibujo', 'Un tanque tiene **5 kg** de agua. Pon los **miligramos** de cloro para que quede a **3 ppm**.', {
              dib: (v, K) => {
                let s = K.r(40, 24, 130, 96, 'fn', 8) + K.r(43, 40, 124, 77, 'fa', 5);
                for (let i = 0; i < R(v.mg); i++) s += K.c(54 + (i % 7) * 17, 54 + Math.floor(i / 7) * 22, 2.6, 'fF');
                return s + K.t(105, 138, '5 kg de agua', 's tm') + K.t(256, 50, `${R(v.mg)} mg ÷ 5 kg`, 's') + VV.num(256, 84, simV(R(v.mg) / 5)) + K.t(256, 104, 'ppm', 's tm');
              },
              v: { mg: 0 }, metas: { mg: 15 }, alto: 200, manijas: [{ k: 'mg', min: 0, max: 20, paso: 1, et: 'miligramos de cloro' }],
              pista: 'Cada ppm es 1 mg por cada kilogramo, y en este tanque hay varios kilogramos.' }, '$15 \\div 5 = 3$ ppm: tres miligramos por cada kilogramo.')],
        ],
        Diluir: [
          ['Paso a paso: la cuenta de diluir',
            xpMira('dibujo', 'Al diluir, el soluto **no se pierde**: lo que había antes es lo que hay después. De ahí sale $C_1 \\cdot V_1 = C_2 \\cdot V_2$.', { dib: c1v1, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Hay medio litro de un jarabe muy cargado: 40 gramos por litro.', { a: 1 }],
              ['Paso 1: ¿cuánto soluto hay? Concentración por volumen: 40 por 0.5 son 20 gramos.', { b: 1 }, '$40 \\cdot 0.5 = 20$'],
              ['Se quiere bajar a 8 g/L agregando solo agua. Los 20 gramos siguen siendo 20.', { c: 1 }],
              ['Paso 2: ¿en cuántos litros quedan 20 gramos a 8 por litro? En 2.5 litros.', { d: 1 }, '$20 \\div 8 = 2.5$'],
              ['Paso 3: ya había medio litro. El agua que se agrega es la diferencia: 2 litros.', { e: 1 }, '$2.5 - 0.5 = 2$'],
              ['En una línea: concentración por volumen de antes es igual a la de después.', { g: 1 }, '$40 \\cdot 0.5 = 8 \\cdot 2.5$'],
            ], 'Al diluir, $C_1 \\cdot V_1 = C_2 \\cdot V_2$: el soluto es el mismo. El agua agregada es $V_2 - V_1$.'),
            xpHaz('dibujo', 'Hay **1 L** de tinta a **18 g/L**. Mueve el **agua que agregas** hasta dejarla a **6 g/L**.', {
              dib: (v, K) => {
                const V = 1 + v.w, hh = V * 20;
                const s = K.r(52, 123 - hh, 96, hh, 'fa sn', 0) + `<rect class="xf fA sn" x="52" y="${K.n(123 - hh)}" width="96" height="${K.n(hh)}" opacity="${K.n(Math.min(0.85, 0.05 + 0.75 / V))}"/>` + K.pl([[50, 16], [50, 124], [150, 124], [150, 16]]);
                return s + K.t(100, 142, `volumen: ${simV(V)} L`, 's tm') + K.t(256, 44, `18 g ÷ ${simV(V)} L`, 's') + VV.num(256, 78, simV(18 / V)) + K.t(256, 98, 'g por litro', 's tm');
              },
              v: { w: 0 }, metas: { w: 2 }, alto: 200, manijas: [{ k: 'w', min: 0, max: 4, paso: 0.5, et: 'agua agregada (L)' }],
              pista: 'Los 18 g no cambian. Busca en cuántos litros quedan a 6 por litro y descuenta el litro que ya había.' }, 'Los 18 g a 6 g/L llenan 3 L: como ya había 1 L, se agregan 2 L.')],
        ],
        'Otras cosas que se hacen': [
          ['Paso a paso: diluida, concentrada y saturada',
            xpMira('dibujo', 'Tres palabras describen una disolución sin dar números: **diluida**, **concentrada** y **saturada**.', { dib: tresVasos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 202 }, [
              ['Diluida: tiene poco soluto para su cantidad de solvente. Un tinto claro.', { a: 1 }],
              ['Concentrada: tiene mucho soluto en el mismo solvente. Un tinto bien cargado.', { b: 1 }],
              ['Pero no cabe soluto sin fin: hay un máximo que se puede disolver.', { c: 1 }],
              ['Saturada: ya tiene disuelto ese máximo. Para la sal, 36 g en 100 g de agua, a 20 °C.', { d: 1 }],
              ['Si echas más, no se disuelve: se queda en el fondo, y la concentración no sube.', { e: 1 }],
              ['Diluida y concentrada comparan; saturada dice que llegó al tope a esa temperatura.', { g: 1 }],
            ], 'Diluida: poco soluto. Concentrada: mucho. Saturada: tiene el máximo que se disuelve a esa temperatura.'),
            xpHaz('dibujo', 'A 20 °C caben 36 g de sal por cada 100 g de agua. Aquí hay **200 g** de agua: echa **sal** hasta saturarla, sin que sobre.', {
              dib: (v, K) => {
                const d = Math.min(v.s, 72), f = Math.max(0, v.s - 72);
                return vaso(K, 60, 20, 110, 104, 0.8, d / 4, f / 3, Math.min(0.7, d / 100)) + K.t(115, 140, '200 g de agua a 20 °C', 's tm') + K.t(256, 50, `disueltos: ${R(d)} g`, 's ta') + K.t(256, 76, `en el fondo: ${R(f)} g`, f > 0 ? 's tf' : 's tm') + K.t(256, 102, `echados: ${R(v.s)} g`, 's');
              },
              v: { s: 0 }, metas: { s: 72 }, alto: 200, manijas: [{ k: 's', min: 0, max: 90, paso: 9, et: 'sal que echas (g)' }],
              pista: 'Con el doble de agua cabe el doble de sal. Agrega mientras todo se disuelva y devuélvete si quedan granos.' }, 'En 200 g de agua caben $36 \\cdot 2 = 72$ g: con más, el resto se queda en el fondo.')],
        ],
        'Más difícil: mezclar dos disoluciones': [
          ['Errores con la concentración',
            xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre la concentración. Mira lo que se cree y lo que pasa.', { dib: creePasa([['a', 'idea: más sal, más salada', 'pasa: olla 2 g/L, taza 10 g/L', eOlla], ['b', 'idea: el agua gasta el soluto', 'pasa: mismos gramos, más litros', eAgua], ['c', 'idea: 5 g en 2 kg, 2.5 ppm', 'pasa: 5 000 mg, o sea 2 500 ppm', eBolsa]]), v: { a: 0, b: 0, c: 0 }, alto: 212 }, [
              ['Idea equivocada: la olla tiene más sal que la taza, así que su caldo sabe más salado.', { a: 1 }],
              ['Lo que pasa: la olla va a 2 g/L y la taza a 10 g/L. Cuenta el soluto por cada litro.', { a: 2 }],
              ['Idea equivocada: al agregar agua, parte del soluto se gasta o desaparece.', { b: 1 }],
              ['Lo que pasa: los gramos son los mismos, repartidos en más litros. Solo baja la concentración.', { b: 2 }],
              ['Idea equivocada: 5 gramos en 2 kilogramos son 2.5 ppm, porque 5 entre 2 da 2.5.', { c: 1 }],
              ['Lo que pasa: las ppm van en miligramos. 5 gramos son 5 000 mg: da 2 500 ppm.', { c: 2 }],
            ], 'Concentrada no es «con mucho soluto»: es mucho por litro. Diluir no gasta soluto. Y revisa las unidades.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un tanque puede tener más sal que un vaso y, aun así, estar menos salado'], ['Al agregar agua a un jugo, parte del azúcar se pierde'], ['3 g de soluto en 1 kg de disolución son 3 000 ppm'], ['Una disolución saturada disuelve todo el soluto que se le eche']], pista: 'En cada una pregunta: ¿cuánto soluto por porción?, ¿salió soluto?, ¿en qué unidad va?' }, 'Cuenta el soluto por porción; y 3 g son 3 000 mg, que en 1 kg dan 3 000 ppm.')],
        ],
      },
      previo: {
        'Soluto y disolución': [
          ['Paso a paso: porcentaje en masa',
            xpMira('dibujo', 'El **porcentaje en masa** dice cuántos gramos de soluto hay en cada **100 gramos de disolución**. Ojo: de disolución.', { dib: pmasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 214 }, [
              ['Se disuelven 12 gramos de sal en 138 gramos de agua.', { a: 1 }],
              ['Paso 1: la disolución es todo junto, soluto más solvente (o disolvente). Pesa 150 gramos.', { b: 1 }, '$12 + 138 = 150$'],
              ['Paso 2: divide el soluto entre la disolución. 12 entre 150 da 0.08.', { c: 1 }, '$12 \\div 150 = 0.08$'],
              ['Paso 3: multiplica por 100. Es una disolución al 8 % en masa.', { d: 1 }, '$0.08 \\times 100 = 8$'],
              ['Significa que en cada 100 gramos de esa agua salada hay 8 gramos de sal.', { e: 1 }],
              ['El error típico es dividir entre el agua sola. Siempre se divide entre el total.', { g: 1 }],
            ], 'Porcentaje en masa: gramos de soluto entre gramos de disolución (soluto más solvente), por 100.'),
            simHaz('gases-vaso', 'Prepara **200 g** de disolución de sal al **10 %** en masa: ajusta los gramos de soluto y los de agua.',
              { v: { s: 5, a: 100 }, hasta: c => c.total === 200 && simCasi(c.pct, 10), sol: { s: 20, a: 180 },
                predice: { q: 'Con 20 g de sal en 100 g de agua, el porcentaje en masa…', ops: ['es menor que 20 %', 'es justo 20 %', 'es mayor que 20 %'], bien: 0,
                  porque: 'El total es 120 g, no 100: 20 entre 120 da cerca de 16.7 %.' } },
              'El 10 % de 200 g son 20 g de sal; el resto, 180 g, es agua.')],
        ],
      },
      practica: {
        'Paso a paso: porcentaje en masa': ['gases-salmuera-balanza'],
        'Paso a paso: molaridad': ['gases-soda-matraz'],
        'Paso a paso: partes por millón': ['gases-cloro-tanque'],
        'Otras cosas que se hacen': ['gases-salina-evapora'],
        'Paso a paso: diluida, concentrada y saturada': ['gases-vaso-saturado'],
        'Errores con la concentración': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Concentración: soluto entre disolución (g/L, %, mol/L o ppm). Al diluir el soluto no cambia: C₁·V₁ = C₂·V₂.',
    });
  }
}
