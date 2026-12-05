// Lecciones muy detalladas del mundo «icf-cn-electrico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Electricidad y Magnetismo», para quien no sabe nada de física: cada palabra y cada unidad se explica antes de
// usarse, hay un ejemplo resuelto despacio antes de cada cuenta y casi todos los «Tu turno» se responden moviendo la escena.
// Trae cinco modelos de simulación propios (kit SIM, js/explora-simula.js). Ejemplos y cifras propios.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Un cable por el que pasa corriente (rayitas que avanzan, más rápido con más corriente) o un cable quieto.
  const hilo = (d, I) => (I > 0.01 ? `<path class="xl la xv-fluye" d="${d}" style="animation-duration:${XPK.n(Math.max(0.22, 1.5 / I))}s"/>` : `<path class="xl lm" d="${d}"/>`);
  const pila = (K, x, y, rot) => K.r(x - 14, y - 14, 28, 28, 'fop', 0) + K.l(x - 14, y - 6, x + 14, y - 6) + K.l(x - 7, y + 6, x + 7, y + 6, 'gr') + (rot ? K.t(x - 20, y + 5, rot, 's', 'end') : '');
  const foco = (K, x, y, luz) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) +
    (luz > 0.01 ? `<circle class="xf fG sn" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` : '') + K.c(x, y, 13, luz > 0.01 ? 'fg' : 'fc');
  const hueco = (K, x, y) => K.r(x - 16, y - 16, 32, 32, 'fop', 0) + K.c(x, y, 13, 'fn d');
  const zig = (K, x, y) => K.r(x - 30, y - 8, 60, 16, 'fop', 0) + K.pl([[x - 30, y], [x - 22, y - 8], [x - 10, y + 8], [x + 2, y - 8], [x + 14, y + 8], [x + 24, y - 8], [x + 30, y]], 'lf');
  const espira = (K, x, y, ry, rx = 6) => `<ellipse class="xl la" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;
  // Dos cuadros para una idea equivocada: a la izquierda lo que se cree y a la derecha lo que pasa.
  const marco = K => K.r(8, 8, 158, 150, 'fc', 10) + K.r(174, 8, 158, 150, 'fc', 10) + K.t(87, 26, 'se cree', 's tf') + K.t(253, 26, 'lo que pasa', 's to');
  const creencias = casos => (v, K) => {
    let h = marco(K);
    casos.forEach(([dib, cree, pasa], i) => {
      const op = clip(1 - Math.abs(v.p - (i + 1)));
      h += K.f(op, dib(K, 8, false) + K.t(170, 178, cree, 's') + K.f(v.r, dib(K, 174, true) + K.t(170, 198, pasa, 's to')));
    });
    return h;
  };

  // ============================================================================================ modelos de simulación
  // Dos bombillos y una pila de 12 V. El bombillo 1 es de 2 Ω; el 2 se cambia. En serie o en paralelo, y el 2 se puede quitar.
  SIM.modelos['electrico-dos'] = {
    alto: 170, v: { par: 0, R2: 2, q: 0 },
    mandos: { par: { min: 0, max: 1, paso: 1, et: 'Conexión: en serie (izq.) o en paralelo (der.)', rot: () => '' },
      R2: { min: 2, max: 10, paso: 4, et: 'Resistencia del bombillo 2 (Ω)' },
      q: { min: 0, max: 1, paso: 1, et: 'Bombillo 2: puesto (izq.) o quitado (der.)', rot: () => '' } },
    calc(v) {
      const par = v.par >= 0.5, q = v.q >= 0.5;
      if (!par) { const I = q ? 0 : 12 / (2 + v.R2); return { par, q, I1: I, I2: I, It: I, V1: I * 2, V2: I * v.R2 }; }
      const I2 = q ? 0 : 12 / v.R2;
      return { par, q, I1: 6, I2, It: 6 + I2, V1: 12, V2: q ? 0 : 12 };
    },
    dib(v, K, c) {
      const luz = (V, I) => Math.min(1, Math.sqrt(V * I / 72));
      let h = '';
      if (!c.par) {
        h += c.q ? '<path class="xl lm" d="M254 34 L300 34 L300 140 L52 140 L52 34 L226 34"/>' : hilo('M52 140 L52 34 L300 34 L300 140 Z', c.It);
        h += foco(K, 140, 34, luz(c.V1, c.I1)) + (c.q ? hueco(K, 240, 34) : foco(K, 240, 34, luz(c.V2, c.I2)));
        h += K.t(140, 70, `${simV(c.V1)} V`, 's') + K.t(140, 86, '2 Ω', 's tm') + K.t(240, 70, c.q ? 'quitado' : `${simV(c.V2)} V`, c.q ? 's tf' : 's') + K.t(240, 86, `${simV(v.R2)} Ω`, 's tm');
        h += K.t(150, 124, 'corriente', 's tm', 'end') + VV.num(196, 128, simV(c.It), 'A') + K.t(170, 162, 'en serie: un solo camino', 's tm');
      } else {
        h += hilo('M52 140 L52 34 L206 34 L206 140 Z', c.It);
        h += c.q ? '<path class="xl lm" d="M206 34 L304 34 L304 71"/><path class="xl lm" d="M304 103 L304 140 L206 140"/>' : hilo('M206 34 L304 34 L304 140 L206 140', c.I2);
        h += foco(K, 206, 87, luz(12, c.I1)) + (c.q ? hueco(K, 304, 87) : foco(K, 304, 87, luz(12, c.I2)));
        h += K.t(172, 74, '12 V', 's', 'end') + K.t(172, 90, '6 A', 's ta', 'end') + K.t(172, 106, '2 Ω', 's tm', 'end');
        h += K.t(272, 74, c.q ? 'quitado' : '12 V', c.q ? 's tf' : 's', 'end') + K.t(272, 90, `${simV(c.I2)} A`, 's ta', 'end') + K.t(272, 106, `${simV(v.R2)} Ω`, 's tm', 'end');
        h += K.t(112, 70, 'total', 's tm') + VV.num(112, 100, simV(c.It), 'A') + K.t(170, 162, 'en paralelo: un camino para cada uno', 's tm');
      }
      return h + pila(K, 52, 87, '12 V');
    },
    lee: (v, c) => (!c.par ? (c.q ? 'Camino abierto: no pasa corriente' : `$${simX(c.V1)}\\ \\text{V} + ${simX(c.V2)}\\ \\text{V} = 12\\ \\text{V}$`)
      : `$6\\ \\text{A} + ${simX(c.I2)}\\ \\text{A} = ${simX(c.It)}\\ \\text{A}$`),
    dice: (v, c) => (!c.par ? (c.q ? 'En serie, sin un bombillo el único camino queda abierto: se apagan los dos.' : 'Un solo camino: la misma corriente pasa por los dos y el voltaje se reparte.')
      : c.q ? 'El otro bombillo conserva su camino y sus 12 V: sigue encendido igual.' : 'Cada bombillo tiene su camino y recibe los 12 V; la pila entrega la suma.'),
  };

  // Un alambre de nicromo (cerca de 1 Ω por cada metro con 1 mm² de grosor) conectado a 6 V: R = largo ÷ grosor.
  SIM.modelos['electrico-alambre'] = {
    alto: 150, v: { L: 2, G: 2 },
    mandos: { L: { min: 1, max: 4, paso: 1, et: 'Largo del alambre (m)' }, G: { min: 1, max: 4, paso: 1, et: 'Grosor del alambre (mm²)' } },
    calc: v => ({ R: v.L / v.G, I: 6 * v.G / v.L }),
    dib(v, K, c) {
      const x0 = 40, w = v.L * 62, g = 5 + v.G * 4;
      let h = K.r(x0, 58 - g / 2, w, g, 'fg', g / 2) + hilo(`M${x0 + 5} 58 L${K.n(x0 + w - 5)} 58`, c.I);
      h += K.l(x0, 34, x0 + w, 34, 'lm') + K.l(x0, 29, x0, 39, 'lm') + K.l(x0 + w, 29, x0 + w, 39, 'lm') + K.t(Math.max(74, x0 + w / 2), 24, `${simV(v.L)} m de largo`, 's');
      h += K.t(x0 + w + 8, 62, `${simV(v.G)} mm²`, 's tm', 'start');
      h += K.t(92, 100, 'resistencia', 's tm') + VV.num(92, 132, simV(c.R), 'Ω', 'tf') + K.t(248, 100, 'con 6 V pasan', 's tm') + VV.num(248, 132, simV(c.I), 'A');
      return h;
    },
    lee: (v, c) => `$R = \\dfrac{\\text{largo}}{\\text{grosor}} = \\dfrac{${v.L}}{${v.G}} = ${simX(c.R)}\\ \\Omega$`,
    dice: (v, c) => (c.R >= 3 ? 'Largo y delgado: a los electrones les cuesta pasar. Resiste mucho.' : c.R <= 0.5 ? 'Corto y grueso: camino breve y ancho. Casi no resiste.'
      : 'Más largo, más resistencia; más grueso, menos resistencia.'),
  };

  // Una casa a 120 V: cada aparato enchufado (en paralelo) pide 4 A y el interruptor automático corta por encima de 15 A.
  // Un cortocircuito deja unos 0.1 Ω entre los dos cables: 120 ÷ 0.1 = 1 200 A.
  SIM.modelos['electrico-casa'] = {
    alto: 172, v: { n: 1, corto: 0 },
    mandos: { n: { min: 1, max: 5, paso: 1, et: 'Aparatos enchufados (4 A cada uno)' },
      corto: { min: 0, max: 1, paso: 1, et: 'Cables pelados: separados (izq.) o juntos (der.)', rot: () => '' } },
    calc(v) { const corto = v.corto >= 0.5, n = R(v.n), It = corto ? 1200 : 4 * n; return { corto, n, It, salta: It > 15 }; },
    dib(v, K, c) {
      const pasa = c.salta ? 0 : c.It;
      let h = hilo('M74 62 L96 62 L96 40 L310 40', pasa) + hilo('M74 98 L96 98 L96 120 L310 120', pasa);
      h += K.r(14, 50, 60, 60, 'fc', 8) + K.t(44, 66, 'caja', 's tm') + K.r(36, 74, 16, 28, c.salta ? 'ff' : 'fo', 4) + K.c(44, c.salta ? 94 : 82, 5, 'fk');
      for (let i = 0; i < 5; i++) {
        const x = 134 + i * 43, on = i < c.n;
        h += on && !c.salta ? hilo(`M${x} 40 L${x} 120`, 4) : `<path class="xl ls${on ? '' : ' d'}" d="M${x} 40 L${x} 120"/>`;
        h += K.r(x - 14, 66, 28, 28, on ? (c.salta ? 'fz' : 'fa') : 'fc d', 5) + (on ? K.t(x, 84, '4 A', 's') : '');
      }
      if (c.corto) h += K.l(110, 40, 110, 120, 'lf gr') + K.t(110, 30, 'corto', 's tf');
      h += K.t(170, 146, `piden ${simMil(c.It)} A · el cable aguanta 15 A`, 's');
      return h + K.t(170, 164, c.salta ? 'el interruptor automático cortó' : 'el interruptor deja pasar', c.salta ? 's tf' : 's to');
    },
    lee: (v, c) => (c.corto ? '$I = \\dfrac{120}{0.1} = 1\\,200\\ \\text{A}$' : `$${c.n} \\cdot 4 = ${c.It}\\ \\text{A}$`),
    dice: (v, c) => (c.corto ? 'Camino casi sin resistencia: la corriente se dispara y el interruptor corta al instante.'
      : c.salta ? 'Más de 15 A calentarían los cables: el interruptor automático corta el paso.' : `En paralelo cada aparato suma sus 4 A: van ${c.It} A de los 15 A que aguanta el cable.`),
  };

  // Ley de Coulomb con dos cargas: a 1 cuadro y con carga 1 la fuerza vale 720. F = 720 · q ÷ d².
  SIM.modelos['electrico-coulomb'] = {
    alto: 160, v: { d: 1, q: 1, s: 0 },
    mandos: { d: { min: 1, max: 4, paso: 1, et: 'Distancia entre las cargas (cuadros)' }, q: { min: 1, max: 3, paso: 1, et: 'Tamaño de la carga de la derecha' },
      s: { min: 0, max: 1, paso: 1, et: 'Signos: distintos (izq.) o iguales (der.)', rot: () => '' } },
    calc: v => ({ F: 720 * v.q / (v.d * v.d), rep: v.s >= 0.5 }),
    dib(v, K, c) {
      const x1 = 60, x2 = 60 + v.d * 56, len = 14 + 42 * Math.sqrt(c.F / 2160);
      let h = K.l(60, 96, 284, 96, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(60 + k * 56, 91, 60 + k * 56, 101, 'lm') + K.t(60 + k * 56, 116, k, 's tm')).join('') + K.t(338, 116, 'cuadros', 's tm', 'end');
      h += K.c(x1, 64, 13, 'ff') + K.t(x1, 69, '+', '') + K.c(x2, 64, 10 + v.q * 3, c.rep ? 'ff' : 'fa') + K.t(x2, 69, c.rep ? '+' : '−', '');
      h += K.t(x1, 16, 'carga 1', 's tm') + K.t(x2, 16, `carga ${simV(v.q)}`, 's tm');
      h += c.rep ? K.ar(x1, 34, x1 - len, 34, 'lg gr') + K.ar(x2, 34, x2 + len, 34, 'lg gr') : K.ar(x1, 30, x1 + len, 30, 'lg gr') + K.ar(x2, 40, x2 - len, 40, 'lg gr');
      return h + K.t(122, 146, 'fuerza', 's tm', 'end') + VV.num(170, 150, simMil(c.F), '', 'tg') + K.t(216, 146, c.rep ? 'se repelen' : 'se atraen', 's', 'start');
    },
    lee: (v, c) => `$\\dfrac{720 \\cdot ${v.q}}{${v.d} \\cdot ${v.d}} = ${simX(c.F)}$`,
    dice: v => (v.d === 1 && v.q === 1 ? 'A 1 cuadro y con carga 1, la fuerza es 720: es el punto de partida.'
      : `Distancia ${v.d}: se divide entre ${v.d * v.d}. Carga ${v.q}: se multiplica por ${v.q}.`),
  };

  // Inducción: un imán dentro de una bobina conectada a un bombillo. El brillo sigue a qué tan rápido cambia el campo:
  // rapidez del imán por su fuerza. Quieto, aunque sea fuerte: nada.
  SIM.modelos['electrico-induce'] = {
    alto: 172, v: { vel: 0, im: 1 },
    mandos: { vel: { min: 0, max: 3, paso: 1, et: 'Rapidez con que se mueve el imán (0: quieto)' }, im: { min: 1, max: 3, paso: 1, et: 'Fuerza del imán' } },
    calc: v => ({ luz: v.vel * v.im }),
    dib(v, K, c) {
      const luz = Math.min(1, c.luz / 9), g = 14 + v.im * 4, mueve = v.vel > 0.01;
      let h = `<g${mueve ? ` class="xv-vaiven" style="--a:66px;animation-duration:${K.n(1.5 / v.vel)}s"` : ''}>` + K.r(118, 70 - g / 2, 32, g, 'fa', 3) + K.r(150, 70 - g / 2, 32, g, 'ff', 3) + K.t(134, 75, 'S', 's') + K.t(166, 75, 'N', 's') + '</g>';
      for (let i = 0; i < 6; i++) h += espira(K, 150 + i * 14, 70, 28, 7);
      h += hilo('M220 42 L290 42 L290 57', c.luz) + hilo('M150 98 L150 118 L290 118 L290 83', c.luz) + foco(K, 290, 70, luz);
      h += K.t(66, 20, mueve ? 'el imán se mueve' : 'imán quieto', 's') + K.t(66, 36, `fuerza ${simV(v.im)}`, 's tm') + K.t(290, 24, c.luz > 0.01 ? 'prende' : 'apagado', c.luz > 0.01 ? 's tg' : 's tm');
      h += K.t(160, 146, 'brillo del bombillo', 's tm', 'end') + VV.num(190, 150, simV(c.luz), '', 'tg');
      return h + K.t(170, 166, mueve ? 'el campo dentro de la bobina cambia' : 'el campo dentro de la bobina no cambia', 's tm');
    },
    lee: (v, c) => (v.vel === 0 ? 'Sin cambio no hay corriente' : `Rapidez por fuerza: $${v.vel} \\cdot ${v.im} = ${simX(c.luz)}$`),
    dice: (v, c) => (v.vel === 0 ? 'El imán está quieto: el campo en la bobina no cambia y no hay corriente.'
      : c.luz >= 6 ? 'Imán fuerte y rápido: el campo cambia muchísimo y la corriente es grande.' : 'El imán se mueve: el campo en la bobina cambia y aparece corriente.'),
  };

  // =============================================================================================== 1 · circuitos
  {
    // Electrones en un cable y el agua de una tubería cerrada.
    const agua = (v, K) => {
      let h = K.r(20, 8, 300, 20, 'fc', 10);
      for (let i = 0; i < 9; i++) h += K.c(36 + i * 32 + 16 * v.m, 18, 4, 'fA');
      h += K.t(170, 44, 'cable de cobre: electrones sueltos', 's tm') + K.f(v.m, K.t(170, 60, 'si avanzan todos: corriente', 's ta'));
      h += K.f(v.a, '<path class="xl la xv-fluye" d="M60 76 L290 76 L290 136 L60 136 Z"/>' + K.c(60, 106, 15, 'fa') + K.r(280, 96, 20, 20, 'ff', 3) + K.t(175, 124, 'tubería cerrada', 's tm'));
      h += K.f(v.b, K.t(60, 158, 'bomba: empuja', 's ta') + K.t(60, 182, 'voltaje', 's ta') + K.t(60, 198, 'voltios, V', 's tm'));
      h += K.f(v.c, K.t(175, 100, 'agua que pasa', 's') + K.t(175, 182, 'corriente', 's') + K.t(175, 198, 'amperios, A', 's tm'));
      h += K.f(v.d, K.t(282, 158, 'parte estrecha', 's tf') + K.t(282, 182, 'resistencia', 's tf') + K.t(282, 198, 'ohmios, Ω', 's tm'));
      return h + K.f(v.e, K.t(170, 220, 'más empuje: más · más estrecho: menos', 's to'));
    };
    // Un circuito con un hueco donde se prueba un material.
    const COSA = [['hueco: solo aire', 0], ['alambre de cobre', 1], ['regla de plástico', 0]];
    const conduce = (v, K) => {
      const k = R(v.k), [nom, si] = COSA[k];
      let h = si ? hilo('M50 30 L290 30 L290 110 L50 110 Z', 2) : '<path class="xl lm" d="M200 30 L290 30 L290 110 L50 110 L50 30 L140 30"/>';
      h += pila(K, 50, 70) + foco(K, 290, 70, si ? 0.7 : 0) + (k === 1 ? K.r(138, 25, 64, 10, 'fg', 5) : k === 2 ? K.r(138, 23, 64, 14, 'fz', 3) : '');
      h += K.t(170, 56, nom, 's') + K.t(170, 86, si ? 'pasa corriente' : 'no pasa corriente', si ? 's to' : 's tf');
      h += K.f(v.n, K.t(170, 136, 'conductores: metales, agua con sal', 's to') + K.t(170, 154, 'aislantes: plástico, caucho, vidrio', 's tf'));
      h += K.f(v.f, K.r(60, 172, 130, 20, 'fz', 10) + K.r(48, 178, 154, 8, 'fg', 4) + K.t(212, 180, 'cobre por dentro,', 's tm', 'start') + K.t(212, 195, 'plástico por fuera', 's tm', 'start'));
      return h + K.f(v.g, K.t(170, 216, 'piel mojada: conduce. ¡Cuidado!', 's tf'));
    };
    const OBJETO = [['borrador de caucho', 0], ['pitillo de plástico', 0], ['cuchara de acero', 1], ['palo de madera seca', 0], ['botón de vidrio', 0]];
    // La ley de Ohm, una cuenta a la vez.
    const ohm = (v, K) => {
      let h = hilo('M60 20 L300 20 L300 70 L60 70 Z', 3) + pila(K, 60, 45) + zig(K, 180, 20);
      h += K.f(1 - v.a, K.t(180, 52, 'tres datos que van juntos', 's tm'));
      h += K.f(v.a, K.t(40, 50, '10 V', 's', 'end') + K.t(180, 42, '2 Ω', 's tf')) + K.f(v.b, K.t(180, 60, 'pasan 5 A', 's ta'));
      [84, 124, 164].forEach(y => { h += K.r(8, y, 324, 34, 'fc d', 10); });
      h += K.f(v.b, K.t(64, 105, 'corriente', 's tm') + K.t(214, 106, '10 V ÷ 2 Ω = 5 A', 'ta'));
      h += K.f(v.c, K.t(64, 145, 'voltaje', 's tm') + K.t(214, 146, '3 A × 4 Ω = 12 V', 'tg'));
      h += K.f(v.d, K.t(64, 185, 'resistencia', 's tm') + K.t(214, 186, '18 V ÷ 6 A = 3 Ω', 'tf'));
      return h + K.f(v.e, K.t(170, 216, 'doble resistencia: mitad de corriente', 's to'));
    };
    // En serie: el voltaje de la pila se reparte.
    const serie = (v, K) => {
      let h = hilo('M60 26 L300 26 L300 76 L60 76 Z', 2) + pila(K, 60, 51, '20 V') + zig(K, 140, 26) + zig(K, 230, 26) + K.t(140, 50, '3 Ω', 's tf') + K.t(230, 50, '7 Ω', 's tf');
      h += K.f(v.b, K.t(185, 68, 'pasan 2 A por las dos', 's ta'));
      h += K.f(v.a, K.t(170, 100, 'todo el camino: 3 + 7 = 10 Ω', 'tf')) + K.f(v.b, K.t(170, 122, 'corriente: 20 ÷ 10 = 2 A', 'ta'));
      h += K.r(40, 136, 260, 24, 'fc d', 4) + K.f(v.c, K.r(40, 136, 78, 24, 'fa', 4) + K.t(79, 153, '6 V', 's') + K.r(118, 136, 182, 24, 'fg', 4) + K.t(209, 153, '14 V', 's') + K.t(79, 176, '2 × 3', 's tm') + K.t(209, 176, '2 × 7', 's tm'));
      h += K.f(v.d, K.t(170, 196, '6 V + 14 V = 20 V: lo que da la pila', 's to'));
      return h + K.f(v.e, K.t(170, 214, 'más resistencia: más voltaje', 's tg'));
    };
    // En paralelo: cada rama recibe todo el voltaje y las corrientes se suman.
    const ramas = (v, K) => {
      let h = hilo('M60 24 L170 24 L170 94 L60 94 Z', 2) + hilo('M170 24 L290 24 L290 94 L170 94', 5) + pila(K, 60, 59, '20 V');
      h += K.r(160, 47, 20, 24, 'ff', 4) + K.t(152, 56, '10 Ω', 's tf', 'end') + K.r(280, 47, 20, 24, 'ff', 4) + K.t(272, 56, '4 Ω', 's tf', 'end');
      h += K.f(v.a, K.t(152, 74, '20 V', 's', 'end') + K.t(272, 74, '20 V', 's', 'end'));
      h += K.f(v.b, K.t(188, 64, '2 A', 's ta', 'start') + K.t(170, 120, 'rama de 10 Ω: 20 ÷ 10 = 2 A', 's'));
      h += K.f(v.c, K.t(308, 64, '5 A', 's ta', 'start') + K.t(170, 140, 'rama de 4 Ω: 20 ÷ 4 = 5 A', 's'));
      h += K.f(v.d, K.t(102, 50, 'total', 's tm') + K.t(102, 68, '7 A', 'tg') + K.t(170, 166, 'total: 2 A + 5 A = 7 A', 'tg'));
      return h + K.f(v.e, K.t(170, 192, 'otra rama: más corriente total', 's to'));
    };
    // Potencia y energía.
    const vatios = (v, K) => {
      let h = K.t(170, 20, 'potencia: energía en cada segundo', 's tm') + K.f(v.a, K.t(170, 42, 'potencia = voltaje × corriente', 'ta'));
      h += K.t(20, 69, 'nevera', 's', 'start') + K.r(84, 56, 240, 16, 'fc d', 8) + K.t(20, 97, 'estufa', 's', 'start') + K.r(84, 84, 240, 16, 'fc d', 8);
      h += K.f(v.b, K.r(84, 56, 32, 16, 'fa', 8) + K.t(124, 69, '120 V × 2 A = 240 W', 's', 'start'));
      h += K.f(v.c, K.r(84, 84, 240, 16, 'ff', 8) + K.t(204, 97, '120 V × 15 A = 1 800 W', 's'));
      h += K.f(v.d, K.t(170, 128, 'energía = potencia × tiempo', 'tg'));
      return h + K.f(v.e, K.r(50, 140, 240, 30, 'fg', 6) + K.t(170, 160, '240 W × 10 h = 2 400 Wh', 's') + K.t(170, 194, '2 400 Wh = 2.4 kWh', 'to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const mini = (K, x) => hilo(`M${x + 24} 56 L${x + 134} 56 L${x + 134} 116 L${x + 24} 116 Z`, 2) + pila(K, x + 24, 86);
    const errores = creencias([
      [(K, x, bien) => mini(K, x) + foco(K, x + 134, 86, 0.5) + K.t(x + 79, 48, 'salen 3 A', 's') + K.t(x + 79, 138, bien ? 'vuelven 3 A' : 'vuelven 0 A', bien ? 's to' : 's tf'),
        '«la corriente se gasta en el bombillo»', 'se gasta energía, no carga'],
      [(K, x, bien) => mini(K, x) + foco(K, x + 62, 56, bien ? 0.35 : 0.7) + foco(K, x + 112, 56, bien ? 0.35 : 0.1) + K.t(x + 84, 104, bien ? 'brillan igual' : 'el primero, más', bien ? 's to' : 's tf'),
        '«el más cercano a la pila brilla más»', 'en serie pasa la misma corriente'],
      [(K, x, bien) => hilo(`M${x + 24} 56 L${x + 84} 56 L${x + 84} 116 L${x + 24} 116 Z`, 2) + hilo(`M${x + 84} 56 L${x + 134} 56 L${x + 134} 116 L${x + 84} 116`, 2) + pila(K, x + 24, 86) + foco(K, x + 84, 86, 0.4) + foco(K, x + 134, 86, 0.4) +
        K.t(x + 79, 48, bien ? 'total: 12 A' : 'total: 6 A', 's') + K.t(x + 79, 138, bien ? 'cada rama: 6 A' : 'cada rama: 3 A', bien ? 's to' : 's tf'),
        '«en paralelo la corriente se reparte»', 'cada rama pide la suya: se suman'],
    ]);

    xpDetalla('icf-cn-electrico-1', {
      antes: [
        ['Desde cero: carga, corriente y agua',
          xpMira('dibujo', 'Tres palabras mandan en esta lección: **voltaje**, **corriente** y **resistencia**. Se entienden pensando en **agua**.', { dib: agua, v: { m: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
            ['En la lección del átomo viste que los electrones tienen carga negativa.', {}],
            ['En un cable de cobre hay electrones sueltos. Si avanzan todos, hay corriente.', { m: 1 }],
            ['Piénsalo como agua en una tubería cerrada: una bomba la empuja a dar la vuelta.', { a: 1 }],
            ['El empuje de la bomba es como el voltaje de la pila. Se mide en voltios.', { b: 1 }],
            ['El agua que pasa cada segundo es como la corriente. Se mide en amperios.', { c: 1 }],
            ['Una parte estrecha deja pasar menos: es la resistencia. Se mide en ohmios.', { d: 1 }],
            ['Con más empuje pasa más agua; con más estrechez pasa menos.', { e: 1 }],
          ], 'Voltaje (V): el empuje. Corriente (A): la carga que pasa cada segundo. Resistencia (Ω): lo que estorba.'),
          xpHaz('dibujo', 'Deja la llave en **estrechez 3** y busca el **empuje** con que pasan **4 litros** cada segundo.', {
            dib: (v, K) => { const q = v.E / v.S; return hilo('M60 22 L280 22 L280 86 L60 86 Z', q) + K.c(60, 54, 15, 'fa') + K.r(268, 42, 24, 24, 'ff', 3) + K.r(280 - (5 - v.S) * 2, 42, (5 - v.S) * 4, 24, 'fop', 0) + VV.num(170, 58, K.sig(q), 'L/s') + K.t(170, 76, 'agua que pasa', 's tm') + K.t(60, 106, `empuje ${v.E}`, 's ta') + K.t(280, 106, `estrechez ${v.S}`, 's tf'); },
            v: { E: 6, S: 2 }, metas: { E: 12, S: 3 }, alto: 214, lee: v => `$${v.E} \\div ${v.S} = ${simX(v.E / v.S)}$`, dice: () => 'Más empuje, más agua; más estrechez, menos agua. Con la corriente pasa igual.',
            manijas: [{ k: 'E', min: 2, max: 12, paso: 2, et: 'Empuje de la bomba' }, { k: 'S', min: 1, max: 4, paso: 1, et: 'Estrechez de la llave' }],
            pista: 'El agua que pasa es el empuje repartido entre la estrechez. Fija primero la llave.' }, '$12 \\div 3 = 4$: con más estrechez hace falta más empuje para que pase lo mismo.')],
      ],
      luego: {
        'Desde cero: qué es un circuito': [['Conductores y aislantes',
          xpMira('dibujo', 'No todos los materiales dejan pasar la carga. Los que sí son **conductores**; los que no, **aislantes**.', { dib: conduce, v: { k: 0, n: 0, f: 0, g: 0 }, alto: 224 }, [
            ['Un circuito con un hueco: el aire no deja pasar la carga y el bombillo no prende.', {}],
            ['Con un alambre de cobre en el hueco, prende. El cobre es un conductor.', { k: 1 }],
            ['Con una regla de plástico, no prende. El plástico es un aislante.', { k: 2 }],
            ['En un conductor los electrones se mueven fácil; en un aislante están amarrados.', { n: 1 }],
            ['Por eso un cable es cobre por dentro y plástico por fuera: el forro te protege.', { k: 1, f: 1 }],
            ['Tu cuerpo mojado también conduce: nunca toques un enchufe con las manos húmedas.', { g: 1 }],
          ], 'Conductores: metales y agua con sales. Aislantes: plástico, caucho, vidrio, madera seca y aire.'),
          xpHaz('dibujo', 'El circuito tiene un hueco. Prueba los objetos y deja puesto el que hace **prender** el bombillo.', {
            dib: (v, K) => { const [nom, si] = OBJETO[R(v.m)]; return (si ? hilo('M50 24 L290 24 L290 96 L50 96 Z', 2) : '<path class="xl lm" d="M200 24 L290 24 L290 96 L50 96 L50 24 L140 24"/>') + pila(K, 50, 60) + foco(K, 290, 60, si ? 0.7 : 0) + K.r(138, 17, 64, 14, si ? 'fg' : 'fz', 4) + K.t(170, 52, nom, 's') + K.t(170, 78, si ? 'el bombillo prende' : 'el bombillo no prende', si ? 's to' : 's tm'); },
            v: { m: 0 }, metas: { m: 2 }, alto: 190, dice: v => (OBJETO[R(v.m)][1] ? 'El metal deja pasar los electrones: el camino quedó cerrado.' : 'Ese material amarra sus electrones: el camino sigue abierto.'),
            manijas: [{ k: 'm', min: 0, max: 4, paso: 1, et: 'Objeto que se pone en el hueco', rot: () => '' }],
            pista: 'Busca el único objeto hecho de metal.' }, 'El acero es un metal: conduce y cierra el camino. Caucho, plástico, madera seca y vidrio son aislantes.')]],
        Ohm: [['El alambre también resiste',
          simMira('electrico-alambre', 'Todo alambre **resiste** un poco. Cuánto, depende de su **largo**, de su **grosor** y del metal.', { L: 1, G: 2 }, [
            ['Un alambre es un pasillo para los electrones: en el camino chocan con los átomos.', {}],
            ['Si el alambre es más largo, hay más choques en el camino: resiste más.', { L: 2 }],
            ['Con el doble de largo otra vez, el doble de resistencia otra vez.', { L: 4 }],
            ['Si es más grueso, hay más espacio para pasar: resiste menos.', { G: 4 }],
            ['Un alambre delgado es un pasillo angosto: resiste más.', { G: 1 }],
            ['Corto y grueso resiste muy poco; largo y delgado, mucho.', { L: 1, G: 4 }],
          ], 'Más largo: más resistencia. Más grueso: menos resistencia. El metal también cuenta.'),
          simHaz('electrico-alambre', 'Cambia el **largo** y el **grosor** hasta que el alambre resista **4 Ω**, lo máximo que puede.',
            { v: { L: 2, G: 2 }, hasta: c => simCasi(c.R, 4), sol: { L: 4, G: 1 },
              predice: { q: 'Para que resista más, el alambre debe quedar…', ops: ['largo y delgado', 'corto y grueso', 'largo y grueso'], bien: 0, porque: 'Largo: más camino con choques. Delgado: menos espacio para pasar.' } },
            'Un alambre largo y delgado resiste más que uno corto y grueso del mismo metal.')]],
        'Serie y paralelo': [
          ['Paso a paso: en serie el voltaje se reparte',
            xpMira('dibujo', 'En **serie** la pila tiene que empujar la carga por todas las resistencias, una tras otra. Su voltaje se **reparte**.', { dib: serie, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['En serie hay un solo camino: las resistencias se suman, como dos tramos estrechos seguidos.', {}],
              ['Con 3 y 7 ohmios, el camino completo resiste 10 ohmios.', { a: 1 }, '$3 + 7 = 10$'],
              ['La corriente sale de todo el camino: 20 voltios entre 10 ohmios son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['Cada resistencia gasta su parte del empuje: la corriente por su resistencia.', { c: 1 }, '$2 \\times 3 = 6$ y $2 \\times 7 = 14$'],
              ['Las partes suman lo que da la pila: 6 más 14 son 20 voltios.', { d: 1 }, '$6 + 14 = 20$'],
              ['La que más resiste se queda con más voltaje. Si son iguales, mitad y mitad.', { e: 1 }],
            ], 'En serie: resistencias que se suman, una sola corriente y un voltaje que se reparte entre todas.'),
            simHaz('electrico-dos', 'Los bombillos están **en serie** con 12 V. Cambia la **resistencia del bombillo 2** hasta que le toquen **9 V**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.V2, 9), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, su parte del voltaje…', ops: ['crece', 'no cambia', 'baja'], bien: 0, porque: 'En serie, el que más resiste se queda con más voltaje. Entre los dos suman 12 V.' } },
              'Con 2 Ω y 6 Ω pasan 1.5 A: al bombillo 1 le tocan 3 V y al 2, 9 V. Suman 12 V.')],
          ['Paso a paso: en paralelo la corriente se suma',
            xpMira('dibujo', 'En **paralelo** cada rama se calcula **por separado**, como si estuviera sola con la pila. Después se suma.', { dib: ramas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['En paralelo, cada rama va directo de un polo de la pila al otro.', {}],
              ['Por eso cada rama recibe el voltaje completo: aquí, 20 voltios cada una.', { a: 1 }],
              ['Cada rama se calcula sola con la ley de Ohm: 20 entre 10 son 2 amperios.', { b: 1 }, '$20 \\div 10 = 2$'],
              ['La otra rama resiste menos y deja pasar más: 20 entre 4 son 5 amperios.', { c: 1 }, '$20 \\div 4 = 5$'],
              ['La pila entrega las dos a la vez: 2 más 5 son 7 amperios.', { d: 1 }, '$2 + 5 = 7$'],
              ['Cada rama nueva abre otro camino: la corriente total crece.', { e: 1 }],
            ], 'En paralelo: el mismo voltaje en cada rama; cada corriente se calcula sola y la total es la suma.'),
            simHaz('electrico-dos', 'Los bombillos están **en paralelo**. Cambia la **resistencia del bombillo 2** hasta que la pila entregue **8 A** en total.',
              { v: { par: 1, R2: 2, q: 0 }, mueve: ['R2'], hasta: c => simCasi(c.It, 8), sol: { R2: 6 },
                predice: { q: 'Si el bombillo 2 resiste más, la corriente total…', ops: ['baja', 'sube', 'no cambia'], bien: 0, porque: 'Por su rama pasa menos y la del bombillo 1 no cambia: la suma baja.' } },
              'El bombillo 1 sigue con sus 6 A; el 2, con 6 Ω, deja pasar $12 \\div 6 = 2$ A. Total: 8 A.')],
          ['Quitar un bombillo',
            simMira('electrico-dos', 'Un bombillo se **quema** o se desenrosca. ¿Se apaga el otro? Depende de cómo estén conectados.', { par: 0, R2: 2, q: 0 }, [
              ['Un bombillo quemado es un hueco en el cable: por ahí ya no pasa la carga.', {}],
              ['En serie ese hueco corta el único camino: no pasa corriente por ninguno.', { q: 1 }],
              ['Así fallaban las luces de Navidad antiguas: una mala y se apagaba toda la tira.', {}],
              ['Ahora en paralelo, con los dos puestos: cada uno tiene su camino.', { par: 1, q: 0 }],
              ['Se quita uno: su rama queda abierta, pero la del otro sigue cerrada.', { q: 1 }],
              ['El que queda recibe los mismos 12 voltios y brilla igual. Así es tu casa.', {}],
            ], 'En serie, uno que falla apaga a todos. En paralelo, cada uno depende solo de su propio camino.'),
            simHaz('electrico-dos', 'Consigue que haya **un bombillo quitado** y que el otro siga **encendido**.',
              { v: { par: 0, R2: 2, q: 0 }, mueve: ['par', 'q'], hasta: (c, v) => v.q === 1 && c.I1 > 0, sol: { par: 1, q: 1 } },
              'Solo en paralelo: el bombillo que queda conserva su camino cerrado y sus 12 V.')],
        ],
        'Más difícil: agregar bombillos': [
          ['Cortocircuito e interruptor automático',
            simMira('electrico-casa', 'En una casa todo va en **paralelo**. Cada aparato suma corriente y un **interruptor automático** vigila el total.', { n: 1, corto: 0 }, [
              ['En la casa cada aparato se enchufa en paralelo: recibe 120 voltios y pide su corriente.', {}],
              ['Con dos aparatos, por el cable principal pasan las dos corrientes sumadas.', { n: 2 }],
              ['Con tres van 12 amperios. Este cable aguanta 15 sin calentarse de más.', { n: 3 }],
              ['Con cuatro pedirían 16: el interruptor automático salta y corta todo.', { n: 4 }],
              ['Un fusible hace lo mismo: es un hilo delgado que se derrite y abre el camino.', { n: 1 }],
              ['Cortocircuito: los dos cables se tocan sin pasar por un aparato. Casi no hay resistencia.', { corto: 1 }],
              ['La corriente se dispara y el interruptor corta al instante. Sin él, habría un incendio.', {}],
            ], 'Más aparatos en paralelo: más corriente total. El interruptor automático o el fusible cortan antes de que el cable se queme.'),
            simHaz('electrico-casa', 'Enchufa **aparatos** de 4 A, uno por uno, hasta que el interruptor automático **salte**.',
              { v: { n: 1, corto: 0 }, mueve: ['n'], hasta: c => c.salta, sol: { n: 4 },
                predice: { q: 'Al enchufar más aparatos, la corriente total…', ops: ['aumenta', 'se reparte y queda igual', 'disminuye'], bien: 0, porque: 'Cada aparato abre otro camino en paralelo y suma sus 4 A al total.' } },
              'Con cuatro aparatos se piden 16 A, más de los 15 A que aguanta el cable: el interruptor corta.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Tres ideas sobre los circuitos que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
              ['Primera idea: la corriente se gasta en el bombillo y por eso no vuelve.', { p: 1 }],
              ['No: por el cable de regreso vuelve la misma corriente. Lo que se gasta es energía.', { r: 1 }],
              ['Segunda idea: en serie, el bombillo más cercano a la pila brilla más.', { p: 2, r: 0 }],
              ['No: por un solo camino pasa la misma corriente. Dos bombillos iguales brillan igual.', { r: 1 }],
              ['Tercera idea: en paralelo la corriente de la pila se reparte y no aumenta.', { p: 3, r: 0 }],
              ['No: cada rama pide su propia corriente y la pila entrega la suma.', { r: 1 }],
            ], 'La corriente no se gasta: vuelve toda. En serie es la misma en todos; en paralelo, las ramas se suman.'),
            xpHaz('dibujo', 'De la pila salen **4 A** hacia el bombillo. Pon lo que marca el medidor del cable de **regreso**.', {
              dib: (v, K) => hilo('M60 24 L280 24 L280 104 L60 104 Z', 4) + pila(K, 60, 64) + foco(K, 280, 64, 0.6) + K.c(170, 24, 16, 'fc') + K.t(170, 29, '4 A', 's') + K.c(170, 104, 16, 'fc') + K.t(170, 109, `${v.r} A`, 's ta') + K.t(170, 56, 'ida', 's tm') + K.t(170, 80, 'regreso', 's tm'),
              v: { r: 2 }, metas: { r: 4 }, alto: 190, dice: v => (v.r === 4 ? 'Entra y sale la misma corriente: el bombillo se queda con energía, no con carga.' : 'Si volviera otra cantidad, la carga se amontonaría o saldría de la nada.'),
              manijas: [{ k: 'r', min: 0, max: 6, paso: 1, et: 'Corriente en el cable de regreso (A)' }],
              pista: 'La carga no se queda en el bombillo ni aparece en él: solo lo atraviesa.' }, 'Vuelven los mismos 4 A. El bombillo transforma energía en luz y calor; la carga sigue su camino.')],
        ],
      },
      previo: {
        Ohm: [['Paso a paso: la ley de Ohm despacio',
          xpMira('dibujo', 'La **ley de Ohm** une voltaje, corriente y resistencia. Con **dos** de los datos se halla el **tercero**.', { dib: ohm, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Los tres datos van juntos: el empuje, lo que pasa y lo que estorba.', {}],
            ['Una pila de 10 voltios empuja la carga por una resistencia de 2 ohmios.', { a: 1 }],
            ['Para la corriente se reparte el empuje: 10 entre 2 son 5 amperios.', { b: 1 }, '$10 \\div 2 = 5$'],
            ['Si falta el voltaje, multiplica: 3 amperios por 4 ohmios piden 12 voltios.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Si falta la resistencia, divide el voltaje entre la corriente: 18 entre 6 son 3 ohmios.', { d: 1 }, '$18 \\div 6 = 3$'],
            ['Misma pila y doble resistencia: pasa la mitad de la corriente.', { e: 1 }],
          ], 'Corriente = voltaje ÷ resistencia. Voltaje = corriente × resistencia. Resistencia = voltaje ÷ corriente.'),
          xpHaz('casillas', 'Completa el dato que falta en cada circuito.', { filas: [{ tex: '$15$ V en $3$ Ω: corriente', r: '5 A' }, { tex: '$2$ A por $8$ Ω: voltaje', r: '16 V' }, { tex: '$30$ V y $6$ A: resistencia', r: '5 Ω' }], fichas: ['5 A', '16 V', '5 Ω', '45 A', '4 V', '180 Ω'], pista: 'Para la corriente y para la resistencia se divide el voltaje; para el voltaje se multiplica.' }, '$15 \\div 3 = 5$, $2 \\times 8 = 16$ y $30 \\div 6 = 5$.')]],
        'Serie y paralelo': [['Paso a paso: un camino o dos',
          simMira('electrico-dos', 'Dos bombillos se pueden conectar de **dos maneras**. Mira qué cambia al pasar de una a la otra.', { par: 0, R2: 2, q: 0 }, [
            ['En serie los dos bombillos van uno tras otro, en un solo camino.', {}],
            ['La carga no puede desviarse: por los dos pasa la misma corriente, 3 amperios.', {}],
            ['Si el bombillo 2 resiste más, pasa menos corriente, pero sigue siendo la misma en los dos.', { R2: 6 }],
            ['En paralelo, cada bombillo tiene su propio camino de ida y vuelta a la pila.', { par: 1, R2: 2 }],
            ['Cada uno queda conectado directo a la pila: recibe los 12 voltios completos.', {}],
            ['La pila alimenta dos caminos a la vez: entrega la suma de las dos corrientes.', { R2: 6 }],
          ], 'En serie: un camino y la misma corriente. En paralelo: un camino para cada uno y el mismo voltaje.'),
          simHaz('electrico-dos', 'Pasa el circuito de serie a **paralelo** y mira cuántos voltios recibe cada bombillo.',
            { v: { par: 0, R2: 2, q: 0 }, mueve: ['par'], hasta: (c, v) => v.par === 1, sol: { par: 1 },
              predice: { q: 'Al pasar a paralelo, cada bombillo recibe…', ops: ['los 12 V completos', 'la mitad: 6 V', 'menos de 6 V'], bien: 0, porque: 'Cada rama va directo de un polo de la pila al otro: recibe todo su voltaje.' } },
            'En serie se repartían los 12 V; en paralelo cada bombillo recibe los 12 V y brilla más.')]],
        Potencia: [['Paso a paso: vatios y kilovatios hora',
          xpMira('dibujo', 'La **potencia** dice qué tan rápido gasta energía un aparato. Con el **tiempo** de uso sale lo que cobra el recibo.', { dib: vatios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['La potencia es la energía que usa un aparato en cada segundo. Se mide en vatios, W.', {}],
            ['Se calcula multiplicando el voltaje por la corriente que pide el aparato.', { a: 1 }],
            ['Una nevera pide 2 amperios a 120 voltios: 240 vatios.', { b: 1 }, '$120 \\times 2 = 240$'],
            ['Una estufa pide 15 amperios: 1 800 vatios. Usa la energía mucho más rápido.', { c: 1 }, '$120 \\times 15 = 1\\,800$'],
            ['La energía gastada es la potencia por el tiempo encendido: vatios por horas.', { d: 1 }],
            ['La nevera, en 10 horas: 2 400 vatios hora. Mil de esos son un kilovatio hora.', { e: 1 }, '$240 \\times 10 = 2\\,400$'],
          ], 'Potencia (W) = voltaje × corriente. Energía (Wh) = potencia × horas. 1 kWh = 1 000 Wh.'),
          xpHaz('dibujo', 'Un bombillo de **25 W** queda encendido. Mueve las **horas** hasta que gaste justo **1 kWh**.', {
            dib: (v, K) => { const e = 25 * v.h; return foco(K, 50, 50, 0.5) + K.t(50, 90, '25 W', 's') + K.r(100, 36, 220, 22, 'fc', 6) + K.r(100, 36, Math.min(220, e / 2500 * 220), 22, 'fg', 6) + K.l(188, 28, 188, 66, 'lf') + K.t(188, 82, '1 kWh', 's tf') + K.t(210, 108, `25 W × ${v.h} h = ${simMil(e)} Wh`, 's'); },
            v: { h: 10 }, metas: { h: 40 }, alto: 184, lee: v => `$25 \\cdot ${v.h} = ${25 * v.h}\\ \\text{Wh}$`,
            manijas: [{ k: 'h', min: 10, max: 100, paso: 10, et: 'Horas encendido' }],
            pista: 'Un kilovatio hora son mil vatios hora: busca cuántas horas hacen falta para juntarlos.' }, '$25 \\times 40 = 1\\,000$ Wh, que es 1 kWh.')]],
      },
      practica: {
        Ohm: ['electrico-pilas-ohm'],
        'El alambre también resiste': ['electrico-alambre-justo'],
        'Paso a paso: en serie el voltaje se reparte': ['electrico-serie-reparto'],
        'Paso a paso: en paralelo la corriente se suma': ['electrico-paralelo-agujas'],
        'Quitar un bombillo': ['electrico-quita-uno'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Camino cerrado y ley de Ohm; en serie se reparte el voltaje, en paralelo se suman las corrientes; energía = potencia × tiempo.',
    });
  }

  // ========================================================================================== 2 · cargas e imanes
  {
    // Un átomo de tres protones: gana o pierde electrones.
    const atomo = (v, K) => {
      const n = R(v.e), neta = 3 - n;
      let h = K.c(96, 92, 62, 'fn d') + K.c(96, 92, 24, 'ff') + K.t(96, 97, '3 +', '');
      [90, 210, 330, 30].slice(0, n).forEach(g => { const [x, y] = K.at(96, 92, 62, g); h += K.c(x, y, 9, 'fA') + K.t(x, y + 4, '−', 's tc'); });
      h += K.t(254, 40, 'protones: 3', 's tf') + K.t(254, 60, `electrones: ${n}`, 's ta');
      h += K.f(v.a, K.r(200, 74, 108, 34, neta ? 'fg' : 'fo', 8) + K.t(254, 96, neta === 0 ? 'neutro' : `carga ${neta > 0 ? '+' : '−'}${Math.abs(neta)}`, ''));
      h += K.f(v.b, K.t(96, 182, 'núcleo: no se mueve', 's tm') + K.t(254, 134, 'electrones:', 's tm') + K.t(254, 150, 'se pueden mudar', 's tm'));
      return h + K.f(v.c, K.t(170, 206, 'cargar: quitar o poner electrones', 's to'));
    };
    // Un globo y un paño de lana: tres electrones cambian de dueño.
    const frota = (v, K) => {
      let h = K.c(86, 86, 44, 'fa') + K.l(86, 130, 86, 154, 'lm') + K.t(86, 26, 'globo', 's') + K.r(206, 52, 100, 68, 'fg', 14) + K.t(256, 26, 'paño de lana', 's');
      h += K.t(86, 112, '+ − + − + −', 's tm') + K.t(256, 106, '+ − + − + −', 's tm');
      for (let i = 0; i < 3; i++) { const f = clip(v.n - i), x = K.lerp(228 + i * 28, 62 + i * 24, f), y = 72 - 26 * Math.sin(Math.PI * f); h += K.c(x, y, 7, 'fA') + K.t(x, y + 4, '−', 's tc'); }
      h += K.f(v.a, K.r(46, 162, 80, 26, 'fa', 8) + K.t(86, 180, 'carga −3', ''));
      h += K.f(v.b, K.r(216, 162, 80, 26, 'ff', 8) + K.t(256, 180, 'carga +3', ''));
      return h + K.f(v.c, K.t(170, 212, 'suma: −3 + 3 = 0. No se creó carga', 's to'));
    };
    // Un papelito neutro frente a un globo negativo: sus cargas se acomodan.
    const neutro = (v, K) => {
      const dx = -66 * v.m, x0 = 220 + dx;
      let h = K.f(v.g, K.c(70, 84, 40, 'fa') + [[52, 74], [88, 70], [60, 102], [90, 100], [72, 86]].map(([x, y]) => K.t(x, y, '−', '')).join('') + K.t(72, 144, 'globo negativo', 's ta'));
      h += K.r(x0, 60, 70, 48, 'fc', 4) + K.t(x0 + 35, 50, 'papel neutro', 's');
      [[20, 46], [46, 22], [30, 54]].forEach(([p, q], i) => { const y = 76 + i * 14; h += K.t(x0 + K.lerp(p, 11, v.s), y, '+', 's tf') + K.t(x0 + K.lerp(q, 59, v.s), y, '−', 's ta'); });
      h += K.f(v.f * (1 - v.m), K.ar(x0 - 4, 78, x0 - 50, 78, 'lo gr') + K.ar(x0 + 74, 92, x0 + 94, 92, 'lf'));
      h += K.f(v.f, K.t(170, 168, 'atracción: de cerca, fuerte', 's to') + K.t(170, 186, 'repulsión: de lejos, débil', 's tf'));
      return h + K.f(v.c, K.t(170, 208, 'el papel sigue neutro: solo se acomodó', 's tg') + K.t(170, 226, 'así se pega un globo a la pared', 's tm'));
    };
    // Un imán de barra y su campo.
    const LINEAS = ['M224 84 C250 30 90 30 116 84', 'M230 90 C310 0 30 0 110 90', 'M224 108 C250 162 90 162 116 108', 'M230 102 C310 192 30 192 110 102'];
    const barra = (K, y) => K.r(110, y, 60, 24, 'fa', 3) + K.r(170, y, 60, 24, 'ff', 3) + K.t(140, y + 17, 'S', '') + K.t(200, y + 17, 'N', '');
    const brujula = (K, x, y, g, r = 10) => K.c(x, y, r, 'fc') + K.ar(...K.at(x, y, r - 3, g + 180), ...K.at(x, y, r - 3, g), 'lf');
    const campo = (v, K) => {
      let h = K.f(v.a, '<ellipse class="xf fn d" cx="170" cy="96" rx="156" ry="84"/>' + K.t(300, 26, 'campo', 's tm'));
      h += K.f(v.b, LINEAS.map(d => `<path class="xl lm" d="${d}"/>`).join('') + K.ar(178, 43.5, 164, 43.5, 'lm') + K.ar(178, 148.5, 164, 148.5, 'lm'));
      h += K.f(v.e, LINEAS.map(d => `<path class="xl lg d gr" d="${d}"/>`).join(''));
      h += barra(K, 84) + K.f(v.c, K.t(262, 126, 'fuerte', 's tf') + K.t(78, 126, 'fuerte', 's tf'));
      h += K.f(v.d, brujula(K, 262, 96, 0) + brujula(K, 78, 96, 0) + brujula(K, 170, 22.5, 180) + brujula(K, 170, 169.5, 180));
      return h + K.f(v.e, K.t(170, 198, 'limaduras de hierro: dibujan las líneas', 's tg'));
    };
    // De Oersted al electroimán: n vueltas, c interruptor cerrado.
    const electro = (v, K) => {
      const n = R(v.n), on = v.c >= 0.5, clips = on && v.b > 0.5 ? (n >= 8 ? 6 : 3) : 0, w = on ? 2 : 0;
      let h = (v.o > 0.5 ? hilo('M20 22 L160 22', 3) : K.l(20, 22, 160, 22, 'lm gr')) + K.c(90, 46, 12, 'fc') + K.ar(...K.at(90, 46, 9, 180 - 90 * v.o), ...K.at(90, 46, 9, -90 * v.o), 'lf');
      h += K.t(250, 26, 'cable recto y brújula', 's tm') + K.f(v.o, K.t(250, 44, 'con corriente: la aguja gira', 's tg'));
      h += K.f(v.b, K.r(84, 106, 192, 12, 'fz', 4) + K.t(56, 150, 'clavo de', 's tm') + K.t(56, 164, 'hierro', 's tm'));
      let bob = '';
      for (let i = 0; i < n; i++) bob += espira(K, 112 + i * 136 / (n - 1), 112, 18);
      bob += hilo('M112 130 L112 178 L160 178', w) + hilo('M248 130 L248 150', w) + hilo('M248 166 L248 178 L180 178', w) + (on ? hilo('M248 150 L248 166', w) : K.l(248, 150, 261, 163));
      bob += K.l(160, 168, 160, 188) + K.l(180, 172, 180, 184, 'gr') + K.t(180, 86, `${n} vueltas`, 's ta') + K.t(266, 162, on ? 'cerrado' : 'abierto', on ? 's to' : 's tm', 'start');
      h += K.f(v.a, bob);
      for (let i = 0; i < clips; i++) h += K.r(280, 104 + i * 12, 8, 10, 'fg', 3);
      return h + K.f(v.b, K.t(296, 202, `${clips} clips`, 's'));
    };
    // Un generador: agua, turbina, imán que gira y bobina.
    const genera = (v, K) => {
      const gira = v.c > 0.5, luz = v.d > 0.5;
      let h = `<g${gira ? ' class="xv-gira" style="--t:1.4s"' : ''}>${K.r(190, 122, 22, 20, 'fa', 3) + K.r(212, 122, 22, 20, 'ff', 3)}</g>` + K.t(212, 168, 'imán', 's tm');
      for (let i = 0; i < 4; i++) h += espira(K, 258 + i * 10, 132, 22, 5);
      h += K.t(273, 176, 'bobina', 's tm') + hilo('M258 110 L258 44 L288 44', luz ? 3 : 0) + hilo('M288 154 L326 154 L326 44 L320 44', luz ? 3 : 0) + foco(K, 304, 44, luz ? 0.8 : 0);
      h += K.f(v.a, K.r(8, 30, 56, 50, 'fa', 4) + K.t(36, 22, 'represa', 's ta') + K.t(36, 60, 'agua', 's') + '<path class="xl la gr" d="M64 70 L92 112"/>');
      h += K.f(v.b, `<g${v.b > 0.5 ? ' class="xv-gira" style="--t:2s"' : ''}>${K.c(110, 132, 24, 'fn') + [0, 45, 90, 135].map(a => K.l(...K.at(110, 132, 24, a), ...K.at(110, 132, 24, a + 180), 'la')).join('')}</g>` + K.t(110, 176, 'turbina', 's tm'));
      h += K.f(v.c, K.l(134, 132, 190, 132, 'gr') + K.t(162, 122, 'eje', 's tm'));
      h += K.f(v.d, K.t(212, 92, 'corriente', 's to'));
      h += K.f(v.e, K.t(96, 200, 'dinamo: lo mueve la rueda', 's tg') + K.t(254, 200, 'molino: el viento', 's tg'));
      return h + K.f(v.f, K.t(170, 222, 'movimiento → imán que gira → corriente', 's to'));
    };
    // Tres ideas equivocadas, dibujadas.
    const bob4 = (K, x) => [0, 1, 2, 3].map(i => espira(K, x + 50 + i * 10, 84, 22, 5)).join('') + K.pl([[x + 50, 62], [x + 124, 62], [x + 124, 71]]) + K.pl([[x + 80, 106], [x + 124, 106], [x + 124, 97]]);
    const errores = creencias([
      [(K, x, bien) => K.c(x + 30, 58, 9, 'ff') + K.c(x + 62, 58, 9, 'fa') + K.t(x + 112, 62, 'fuerza 100', 's') + K.c(x + 30, 104, 9, 'ff') + K.c(x + 94, 104, 9, 'fa') + K.t(x + 79, 138, bien ? 'al doble: fuerza 25' : 'al doble: fuerza 50', bien ? 's to' : 's tf'),
        '«al doble de distancia, la mitad»', 'al doble: se divide entre 4'],
      [(K, x, bien) => K.r(x + 34, 76, 44, 16, 'ff', 3) + bob4(K, x) + foco(K, x + 124, 84, bien ? 0 : 0.6) + K.t(x + 79, 138, bien ? 'quieto: apagado' : 'quieto: prende', bien ? 's to' : 's tf'),
        '«un imán fuerte y quieto da corriente»', 'sin cambio no hay corriente'],
      [(K, x, bien) => K.r(x + 22, 72, 44, 22, 'ff', 3) + K.t(x + 44, 88, 'imán', 's') + K.r(bien ? x + 104 : x + 68, 64, 26, 38, 'fz', 4) + K.t(x + 79, 138, bien ? 'el aluminio no se pega' : 'el aluminio se pega', bien ? 's to' : 's tf'),
        '«un imán atrae cualquier metal»', 'solo hierro, níquel y cobalto'],
    ]);

    xpDetalla('icf-cn-electrico-2', {
      antes: [
        ['Desde cero: de qué está hecha la carga',
          xpMira('dibujo', 'Toda la materia está hecha de átomos, y en cada átomo hay cargas **positivas** y **negativas**.', { dib: atomo, v: { e: 3, a: 0, b: 0, c: 0 }, alto: 214 }, [
            ['En la lección del átomo viste protones, con carga positiva, y electrones, con carga negativa.', {}],
            ['Con tantos electrones como protones, las cargas se compensan: el átomo es neutro.', { a: 1 }],
            ['Los protones están amarrados en el núcleo. Los electrones de afuera sí se pueden mudar.', { b: 1 }],
            ['Si pierde un electrón, sobra un positivo: queda con carga positiva.', { e: 2 }],
            ['Si gana uno, sobra un negativo: queda con carga negativa.', { e: 4 }],
            ['Cargar un objeto es eso: quitarle o ponerle electrones. Los protones no se mueven.', { c: 1 }],
          ], 'Neutro: igual número de positivas y negativas. Cargado: le sobran o le faltan electrones.'),
          xpHaz('dibujo', 'Un objeto tiene **6 protones**. Mueve sus **electrones** hasta dejarlo con carga **−2**.', {
            dib: (v, K) => { let h = K.t(24, 38, 'protones', 's tm', 'start') + K.t(24, 78, 'electrones', 's tm', 'start'); for (let i = 0; i < 6; i++) h += K.c(112 + i * 24, 34, 9, 'ff') + K.t(112 + i * 24, 38, '+', 's'); for (let i = 0; i < v.e; i++) h += K.c(112 + i * 24, 74, 9, 'fA') + K.t(112 + i * 24, 78, '−', 's tc'); const q = 6 - v.e; return h + K.t(170, 116, `carga neta: ${q === 0 ? '0 (neutro)' : (q > 0 ? '+' : '−') + Math.abs(q)}`, 'b'); },
            v: { e: 6 }, metas: { e: 8 }, alto: 190, dice: v => (v.e > 6 ? 'Le sobran electrones: la carga es negativa.' : v.e < 6 ? 'Le faltan electrones: la carga es positiva.' : 'Tantos electrones como protones: neutro.'),
            manijas: [{ k: 'e', min: 3, max: 9, paso: 1, et: 'Electrones del objeto' }],
            pista: 'Carga negativa quiere decir que hay más electrones que protones. ¿Cuántos más?' }, 'Con 8 electrones y 6 protones sobran dos negativos: carga −2.')],
      ],
      luego: {
        'Desde cero: la carga eléctrica': [
          ['Cargar por frotamiento',
            xpMira('dibujo', 'Al **frotar** dos materiales, algunos electrones pasan de uno al otro. Mira un globo y un paño de lana.', { dib: frota, v: { n: 0, a: 0, b: 0, c: 0 }, alto: 222 }, [
              ['Un globo y un paño de lana empiezan neutros: cada uno con sus cargas en equilibrio.', {}],
              ['Al frotarlos se tocan muy de cerca, y un electrón salta de la lana al globo.', { n: 1 }],
              ['El globo agarra los electrones con más fuerza: por eso van en ese sentido.', { n: 3 }],
              ['El globo queda con electrones de más: carga negativa.', { a: 1 }],
              ['A la lana le faltan esos mismos electrones: queda positiva, en la misma cantidad.', { b: 1 }],
              ['No se creó carga: solo cambió de dueño. La suma sigue siendo cero.', { c: 1 }],
            ], 'Frotar no crea carga: pasa electrones de un cuerpo al otro. Uno queda negativo y el otro, igual de positivo.'),
            xpHaz('dibujo', 'Una regla se frota con un trapo y a la regla llegan **5 electrones**. Pon la carga con que queda el **trapo**.', {
              dib: (v, K) => { const s = v.t - 5, sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x); return K.r(30, 30, 130, 26, 'fa', 4) + K.t(95, 48, 'regla: −5', '') + K.r(200, 22, 100, 44, 'fg', 12) + K.t(250, 49, `trapo: ${sg(v.t)}`, '') + K.t(170, 100, `suma de las dos cargas: ${sg(s)}`, s ? 's tf' : 's to') + K.t(170, 122, 'antes de frotar, la suma era 0', 's tm'); },
              v: { t: 0 }, metas: { t: 5 }, alto: 194, dice: v => (v.t === 5 ? 'Lo que ganó la regla lo perdió el trapo: la suma sigue en cero.' : 'Antes de frotar la suma era cero. Frotar no crea ni destruye carga.'),
              manijas: [{ k: 't', min: -6, max: 6, paso: 1, et: 'Carga del trapo', rot: v => (v.t > 0 ? '+' : v.t < 0 ? '−' : '') + Math.abs(v.t) }],
              pista: 'Los electrones que llegaron a la regla salieron del trapo. ¿Qué le sobra ahora al trapo?' }, 'El trapo perdió 5 electrones: le sobran 5 positivas. Queda en +5 y la suma sigue en cero.')],
          ['Por qué atrae a lo neutro',
            xpMira('dibujo', 'Un objeto cargado atrae también a uno **neutro**, como un papelito. No es magia: las cargas del papel se **acomodan**.', { dib: neutro, v: { g: 0, s: 0, f: 0, m: 0, c: 0 }, alto: 234 }, [
              ['Un papelito es neutro: tiene igual cantidad de cargas positivas y negativas, revueltas.', {}],
              ['Se acerca un globo con carga negativa. Las cargas del papel lo sienten.', { g: 1 }],
              ['Las negativas del papel se corren hacia el lado lejano; las positivas quedan cerca.', { s: 1 }],
              ['El globo atrae a las positivas, que están cerca, y repele a las negativas, que están lejos.', { f: 1 }],
              ['Más cerca, más fuerza: la atracción gana y el papel salta hacia el globo.', { m: 1 }],
              ['El papel sigue neutro: solo se acomodó. Igual se pega a la pared un globo frotado.', { c: 1 }],
            ], 'Un objeto cargado atrae a uno neutro porque las cargas del neutro se acomodan: las contrarias quedan más cerca.'),
            xpHaz('dibujo', 'Ahora se acerca una barra **positiva** a una bolita neutra. Acomoda las cargas **negativas** de la bolita como quedan.', {
              dib: (v, K) => { const k = v.k; let h = K.r(30, 38, 26, 74, 'ff', 4) + [56, 80, 104].map(y => K.t(43, y, '+', '')).join('') + K.t(43, 26, 'barra', 's') + K.c(226, 75, 40, 'fc') + K.t(226, 26, 'bolita neutra', 's'); [0, 1, 2].forEach(i => { const y = 59 + i * 20, d = k === 0 ? (i % 2 ? 9 : -9) : 0; h += K.t(226 - 24 * k + d, y, '−', 'ta') + K.t(226 + 24 * k - d, y, '+', 'tf'); }); return h + (k === 1 ? K.ar(178, 75, 112, 75, 'lo gr') : k === -1 ? K.t(132, 81, '?', 'b tm') : ''); },
              v: { k: 0 }, metas: { k: 1 }, alto: 194, dice: v => (v.k === 1 ? 'Las negativas quedan cerca de la barra positiva: la atracción gana.' : v.k === -1 ? 'Una barra positiva no empuja a las negativas: las atrae.' : 'Cerca de una barra cargada las cargas no se quedan revueltas.'),
              manijas: [{ k: 'k', min: -1, max: 1, paso: 1, et: 'Cargas negativas: lejos (izq.) o cerca (der.)', rot: () => '' }],
              pista: 'Cargas de signo contrario se atraen: ¿hacia dónde se corren las negativas?' }, 'Las negativas se corren hacia la barra positiva. Quedan más cerca que las positivas y la bolita es atraída.')],
        ],
        Cargas: [
          ['Paso a paso: Coulomb y la distancia',
            simMira('electrico-coulomb', 'La fuerza entre dos cargas se divide entre la **distancia multiplicada por sí misma**. Es la ley de Coulomb.', { d: 1, q: 1, s: 0 }, [
              ['Dos cargas a un cuadro de distancia se atraen con una fuerza de 720.', {}],
              ['Al doble de distancia no queda la mitad: se divide entre 2 por 2. Quedan 180.', { d: 2 }, '$720 \\div 4 = 180$'],
              ['Al triple, se divide entre 3 por 3: queda la novena parte, 80.', { d: 3 }, '$720 \\div 9 = 80$'],
              ['A cuatro veces la distancia, se divide entre 4 por 4: un dieciseisavo, 45.', { d: 4 }, '$720 \\div 16 = 45$'],
              ['Al revés también: si se acercan a la mitad, la fuerza se multiplica por 4.', { d: 2 }, '$45 \\times 4 = 180$'],
              ['Con signos iguales la cuenta es idéntica; solo cambia que se repelen.', { s: 1 }],
            ], 'La distancia cuenta al cuadrado y al contrario: ×2 → ÷4, ×3 → ÷9, ×4 → ÷16.'),
            simHaz('electrico-coulomb', 'Las cargas están a 1 cuadro y la fuerza es 720. **Aléjalas** hasta que la fuerza sea la **novena parte**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d'], hasta: c => simCasi(c.F, 80), sol: { d: 3 },
                predice: { q: 'Para que quede la novena parte, la distancia debe ser…', ops: ['el triple', 'nueve veces mayor', 'cuatro veces y media mayor'], bien: 0, porque: 'La distancia se multiplica por sí misma: 3 por 3 da el 9 que divide.' } },
              'Al triple de distancia, $720 \\div 9 = 80$: la novena parte.')],
          ['Paso a paso: Coulomb con dos cambios',
            simMira('electrico-coulomb', 'La **carga** también cuenta, pero **sin cuadrado**. Si cambian dos cosas, se hace **un cambio a la vez**.', { d: 1, q: 1, s: 0 }, [
              ['Si una carga se duplica, la fuerza se duplica: la carga cuenta tal cual.', { q: 2 }, '$720 \\times 2 = 1\\,440$'],
              ['Con una carga triple, la fuerza es triple.', { q: 3 }, '$720 \\times 3 = 2\\,160$'],
              ['Ahora cambia también la distancia. Ya hiciste el cambio de la carga: por 3.', {}],
              ['Después la distancia: al doble, se divide entre 4. Quedan 540.', { d: 2 }, '$2\\,160 \\div 4 = 540$'],
              ['Con centímetros, busca primero el factor: de 3 cm a 12 cm la distancia se multiplicó por 4.', { d: 4 }, '$12 \\div 3 = 4$ y $2\\,160 \\div 16 = 135$'],
              ['Orden seguro: halla el factor; si es de distancia, multiplícalo por sí mismo; luego opera.', {}],
            ], 'Carga: la fuerza cambia igual que ella. Distancia: al cuadrado y al contrario. Un cambio a la vez.'),
            simHaz('electrico-coulomb', 'Mueve la **distancia** y la **carga** hasta que la fuerza sea exactamente **360**.',
              { v: { d: 1, q: 1, s: 0 }, mueve: ['d', 'q'], hasta: c => simCasi(c.F, 360), sol: { d: 2, q: 2 } },
              'Carga doble: $720 \\times 2 = 1\\,440$. Distancia doble: $1\\,440 \\div 4 = 360$.')],
        ],
        Imanes: [['Polos y campo de un imán',
          xpMira('dibujo', 'Un imán actúa **sin tocar**. La zona donde se siente su efecto es su **campo magnético**, y se puede dibujar.', { dib: campo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Un imán tiene dos polos, norte y sur. Ahí es donde atrae con más fuerza.', {}],
            ['Alrededor del imán hay una zona donde se siente su efecto: su campo magnético.', { a: 1 }],
            ['El campo se dibuja con líneas que salen del polo norte y entran por el sur.', { b: 1 }],
            ['Donde las líneas van más juntas, cerca de los polos, el campo es más fuerte.', { c: 1 }],
            ['Una brújula puesta en el campo gira hasta quedar a lo largo de la línea que pasa por ahí.', { d: 1 }],
            ['Las limaduras de hierro hacen lo mismo: dibujan las líneas sobre un papel.', { e: 1 }],
          ], 'El campo sale del polo norte y entra por el sur; es más fuerte cerca de los polos. La brújula sigue sus líneas.'),
          xpHaz('dibujo', 'La brújula está **encima** del centro del imán. Gira su **aguja** hasta dejarla como la pone el campo.', {
            dib: (v, K) => '<path class="xl ls" d="M224 96 C250 42 90 42 116 96"/><path class="xl ls" d="M230 102 C310 12 30 12 110 102"/>' + barra(K, 96) + brujula(K, 170, 46, v.g, 17) + K.t(170, 142, 'la flecha es el norte de la aguja', 's tm'),
            v: { g: 90 }, metas: { g: 180 }, alto: 204, dice: v => (v.g === 180 ? 'La aguja quedó a lo largo de la línea, con la punta hacia donde va el campo.' : v.g === 0 ? 'Quedó a lo largo de la línea, pero al revés: mira hacia dónde va el campo.' : 'La aguja no cruza las líneas del campo: se acuesta a lo largo de ellas.'),
            manijas: [{ k: 'g', min: 0, max: 270, paso: 90, et: 'Giro de la aguja', rot: () => '' }],
            pista: 'Fuera del imán, el campo va del polo norte al polo sur. ¿De qué lado queda el sur?' }, 'Encima del imán la línea va del norte al sur: la punta de la aguja mira hacia el lado del polo sur.')]],
        'De ida y vuelta': [
          ['El electroimán: un imán con interruptor',
            xpMira('dibujo', 'Una **corriente** produce magnetismo. Enrollando el cable en un clavo se arma un imán que se **prende y se apaga**.', { dib: electro, v: { o: 0, a: 0, b: 0, c: 0, n: 4 }, alto: 212 }, [
              ['En 1820, Oersted vio girar la aguja de una brújula cerca de un cable con corriente.', { o: 1 }],
              ['Conclusión: toda corriente eléctrica produce magnetismo a su alrededor.', {}],
              ['Si el cable se enrolla en muchas vueltas, los efectos de todas se suman.', { a: 1 }],
              ['Con un clavo de hierro adentro el efecto crece mucho: es un electroimán.', { b: 1 }],
              ['Con el interruptor cerrado pasa corriente y el clavo atrae clips.', { c: 1 }],
              ['Se abre el interruptor: sin corriente deja de ser imán y los clips caen.', { c: 0 }],
              ['Más vueltas o más corriente lo hacen más fuerte. Así trabaja la grúa de chatarra.', { c: 1, n: 8 }],
            ], 'Corriente → magnetismo. Electroimán: bobina con hierro adentro; se prende, se apaga y se gradúa.'),
            xpHaz('dibujo', 'Arma un electroimán que levante exactamente **4 clips**: elige las **vueltas** y cierra el **interruptor**.', {
              dib: (v, K) => { const on = v.on === 1, k = on ? v.n / 10 : 0, m = v.n / 5; let h = K.r(60, 40, 200, 12, 'fz', 4); for (let i = 0; i < m; i++) h += espira(K, 76 + i * 160 / (m - 1), 46, 15, 4); for (let i = 0; i < k; i++) h += K.r(264, 38 + i * 12, 8, 10, 'fg', 3); return h + K.t(160, 22, `${v.n} vueltas`, 's ta') + K.t(160, 86, on ? 'pasa corriente' : 'sin corriente', on ? 's to' : 's tm') + K.t(304, 62, `${k}`, 'b') + K.t(304, 80, 'clips', 's tm'); },
              v: { n: 20, on: 0 }, metas: { n: 40, on: 1 }, alto: 204, dice: v => (v.on === 1 ? 'Con corriente, cada 10 vueltas levantan un clip más.' : 'Sin corriente, el clavo con alambre no atrae nada.'),
              manijas: [{ k: 'n', min: 10, max: 50, paso: 10, et: 'Vueltas de alambre' }, { k: 'on', min: 0, max: 1, paso: 1, et: 'Interruptor: abierto (izq.) o cerrado (der.)', rot: () => '' }],
              pista: 'Sin corriente no hay imán. Con corriente, mira cuántos clips levanta cada grupo de vueltas.' }, 'Con el interruptor cerrado y 40 vueltas levanta 4 clips; al abrirlo, los suelta todos.')],
          ['La inducción: algo tiene que cambiar',
            simMira('electrico-induce', 'El camino de vuelta: un **imán** puede producir **corriente** en una bobina, pero solo si algo **cambia**.', { vel: 0, im: 1 }, [
              ['Una bobina conectada a un bombillo, sin pila. Dentro hay un imán quieto: nada pasa.', {}],
              ['Aunque el imán sea más fuerte, si está quieto el bombillo sigue apagado.', { im: 3 }],
              ['Al mover el imán, el campo dentro de la bobina cambia y empuja los electrones.', { im: 1, vel: 1 }],
              ['Eso es la inducción: un campo magnético que cambia produce corriente.', {}],
              ['Si se mueve más rápido, el cambio es más brusco y hay más corriente.', { vel: 3 }],
              ['Con un imán más fuerte, todavía más corriente.', { im: 3 }],
              ['En cuanto el imán se detiene, la corriente desaparece: no basta con que esté ahí.', { vel: 0 }],
            ], 'Inducción: aparece corriente mientras el campo magnético cambia. Imán quieto, aunque sea fuerte: nada.'),
            simHaz('electrico-induce', 'El imán está quieto en la bobina. Prueba con uno **más fuerte** y después consigue que el bombillo **prenda**.',
              { v: { vel: 0, im: 1 }, mueve: ['im', 'vel'], hasta: c => c.luz > 0, sol: { vel: 1 },
                predice: { q: 'Con el imán quieto, si se cambia por uno más fuerte, el bombillo…', ops: ['sigue apagado', 'prende un poco', 'prende mucho'], bien: 0, porque: 'Sin movimiento el campo en la bobina no cambia, por fuerte que sea el imán.' } },
              'Solo al mover el imán cambia el campo dentro de la bobina y aparece corriente.')],
          ['El generador: inducción en grande',
            xpMira('dibujo', 'Casi toda la electricidad que usas sale de un **generador**: un imán que gira sin parar frente a una bobina.', { dib: genera, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 230 }, [
              ['Para tener corriente todo el tiempo hay que mover un imán frente a una bobina sin parar.', {}],
              ['En una hidroeléctrica, el agua de la represa baja por una tubería con mucha fuerza.', { a: 1 }],
              ['El agua empuja las aspas de una turbina y la hace girar.', { b: 1 }],
              ['La turbina hace girar un imán que está unido a su eje.', { c: 1 }],
              ['El imán gira frente a la bobina: el campo cambia todo el tiempo y hay corriente.', { d: 1 }],
              ['Un dinamo de bicicleta hace lo mismo con la rueda, y un molino de viento, con el aire.', { e: 1 }],
              ['Siempre es igual: algo mueve el imán y el movimiento se vuelve electricidad.', { f: 1 }],
            ], 'Generador: agua, viento o vapor hacen girar un imán frente a una bobina. Es inducción sin pausa.'),
            simHaz('electrico-induce', 'En un generador el imán no para. Consigue el **mayor brillo**: sube la **rapidez** y la **fuerza del imán**.',
              { v: { vel: 1, im: 1 }, mueve: ['vel', 'im'], hasta: c => simCasi(c.luz, 9), sol: { vel: 3, im: 3 } },
              'Cuanto más rápido cambia el campo y más fuerte es el imán, más corriente se induce.')],
        ],
        'Más difícil: la brújula y la Tierra': [['Lo que se cree y lo que pasa',
          xpMira('dibujo', 'Tres ideas sobre cargas e imanes que **parecen lógicas** y están equivocadas. Mira cada una frente a lo que pasa.', { dib: errores, v: { p: 0, r: 0 }, alto: 208 }, [
            ['Primera idea: al doble de distancia, la fuerza entre dos cargas baja a la mitad.', { p: 1 }],
            ['No: la distancia cuenta al cuadrado. Al doble, queda la cuarta parte.', { r: 1 }],
            ['Segunda idea: un imán muy fuerte, quieto en una bobina, mantiene la corriente.', { p: 2, r: 0 }],
            ['No: sin movimiento el campo no cambia y el bombillo sigue apagado.', { r: 1 }],
            ['Tercera idea: como es de metal, una lata de aluminio se pega al imán.', { p: 3, r: 0 }],
            ['No: el imán atrae hierro, níquel y cobalto. Al aluminio y al cobre no.', { r: 1 }],
          ], 'La distancia va al cuadrado; la inducción necesita un cambio; el imán no atrae todos los metales.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una carga se aleja a 5 veces la distancia: la fuerza queda 25 veces menor'], ['Un imán muy fuerte y quieto junto a una bobina mantiene encendido un bombillo'], ['Al frotar una regla, la regla y el trapo quedan con cargas contrarias y del mismo tamaño'], ['Una moneda de cobre se pega a un imán porque es de metal']], pista: 'Revisa en cada frase qué va al cuadrado, qué tiene que cambiar y qué metales atrae un imán.' }, '$5 \\times 5 = 25$, y al frotar la carga solo cambia de dueño.')]],
      },
      practica: {
        'Por qué atrae a lo neutro': ['electrico-pendulos'],
        'Paso a paso: Coulomb con dos cambios': ['electrico-coulomb-doble'],
        'Polos y campo de un imán': ['electrico-anillos-flotan'],
        'El electroimán: un imán con interruptor': ['electrico-grua-clips'],
        'El generador: inducción en grande': ['electrico-induce-brillo'],
        'Lo que se cree y lo que pasa': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Frotar muda electrones; la fuerza va con la distancia al cuadrado; la corriente da imán y el imán que se mueve da corriente.',
    });
  }

  // Los pasos con simulación de estas dos lecciones cuentan como práctica añadida (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-electrico-1', 'icf-cn-electrico-2']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
