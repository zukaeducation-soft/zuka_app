// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-cn-electrico.js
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
;
//#archivo js/explora-det-icf-cn-energia.js
// Lecciones muy detalladas del mundo «icf-cn-energia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Energía y Calor», para quien no sabe nada de física: el julio, m·g·h y ½·m·v·v letra por letra, a dónde va la
// energía con roce, los tres caminos del calor, aislantes, el enfriamiento que se aplana y el color. Ejemplos propios.
// Tres modelos de simulación nuevos (kit SIM): `energia-roce`, `energia-vaso` y `energia-cajas`.
{
  const R = Math.round, r1 = x => Math.round(x * 10) / 10;
  const ve = x => String(r1(x)).replace('-', '−');   // un decimal, en pantalla
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;

  // ------------------------------------------------------------------------------------------------ modelos de simulación
  // Un carro de 2 kg baja desde 10 m por una rampa recta de 30° (g = 10): por cada metro que baja recorre 2 m de pista. El
  // roce (una fuerza de f newtons) convierte f × distancia en calor; lo demás de la potencial perdida se vuelve cinética.
  SIM.modelos['energia-roce'] = {
    alto: 176, v: { h: 10, f: 0 },
    mandos: { h: { min: 0, max: 10, paso: 1, et: 'Altura del carro (m)' }, f: { min: 0, max: 5, paso: 1, et: 'Roce de la pista (N)' } },
    calc(v) {
      const Ep = 20 * v.h, Q = v.f * 2 * (10 - v.h), Ec = 200 - Ep - Q;
      return { Ep, Q, Ec, vel: Math.sqrt(Math.max(0, Ec)) };   // con 2 kg, ½·2·v² = Ec
    },
    dib(v, K, c) {
      const X = h => 22 + (10 - h) * 16.5, Y = h => 150 - h * 11;
      let h = K.l(X(10), Y(10), X(0), Y(0), 'gr') + K.l(14, 152, 200, 152, 'lm') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d');
      for (let i = 1; i <= 9 && v.f; i++) h += K.l(X(i), Y(i) + 4, X(i) - v.f * 1.2, Y(i) + 4 + v.f * 1.8, 'lf');   // pista áspera
      h += VV.bola(X(v.h) + 5, Y(v.h) - 9, 9, 'fA') + K.t(Math.min(168, X(v.h) + 18), Math.max(16, Y(v.h) - 22), `${simV(v.h)} m`, 's', 'start');
      h += VV.barra(214, 34, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 74, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
      h += VV.barra(214, 114, 112, 12, c.Q / 200, 'fF', 'Calor', `${simV(c.Q)} J`);
      return h + K.t(214, 148, 'Total: 200 J', 's tm', 'start') + K.t(214, 168, `Rapidez: ${ve(c.vel)} m/s`, 's', 'start');
    },
    lee: (v, c) => `$E_p + E_c + \\text{calor} = ${simX(c.Ep)} + ${simX(c.Ec)} + ${simX(c.Q)} = 200\\ \\text{J}$`,
    dice: (v, c) => (v.h === 10 ? 'Arriba y quieto: los 200 J son potencial y el roce aún no ha hecho nada.'
      : !v.f ? 'Sin roce, todo lo que pierde la potencial lo gana la cinética.'
        : `El roce ya convirtió ${simV(c.Q)} J en calor: por eso la cinética es menor que sin roce.`),
  };

  // Chocolate a 90 °C en un cuarto a 20 °C: se enfría más rápido cuanto mayor es la diferencia con el cuarto (ley de
  // enfriamiento de Newton, T = 20 + 70·e^(−k·t)); k depende del material del vaso: icopor 0.015, vidrio 0.04, metal 0.08 por minuto.
  SIM.modelos['energia-vaso'] = {
    alto: 176, v: { m: 3, t: 0 },
    mandos: { m: { min: 1, max: 3, paso: 1, et: 'Vaso: 1 icopor · 2 vidrio · 3 metal' }, t: { min: 0, max: 60, paso: 5, et: 'Minutos sobre la mesa' } },
    calc(v) {
      const i = xpClamp(R(v.m), 1, 3) - 1, k = [0.015, 0.04, 0.08][i], T = t => 20 + 70 * Math.exp(-k * t);
      return { T: T(v.t), dif: T(v.t) - 20, baja10: v.t >= 10 ? T(v.t - 10) - T(v.t) : null, i, nombre: ['icopor', 'vidrio', 'metal'][i] };
    },
    dib(v, K, c) {
      const M = SIM.modelos['energia-vaso'], T = t => M.calc({ m: v.m, t }).T, tono = ['fc', 'fa', 'fz'][c.i];
      const g = VV.ejes(168, 136, 150, 100, { xmax: 60, ymax: 100, xp: 20, yp: 50, xl: 'minutos' });
      let h = K.r(26, 50, 68, 84, tono, 8) + K.r(22, 44, 76, 10, tono, 4) + K.r(34, 62, 52, 64, 'fa sn', 0);
      h += `<rect class="xf ff sn" x="34" y="62" width="52" height="64" opacity="${K.n(xpClamp(c.dif / 70, 0, 1))}"/>`;   // más rojo, más caliente
      h += VV.num(60, 30, R(c.T), '°C') + K.t(60, 154, `vaso de ${c.nombre}`, 's');
      h += K.l(168, g.py(20), 318, g.py(20), 'lo d') + K.t(318, g.py(20) + 14, 'cuarto: 20 °C', 's to', 'end') + g.h;
      const todo = [], hecho = [];
      for (let t = 0; t <= 60; t += 2.5) { todo.push([g.px(t), g.py(T(t))]); if (t <= v.t) hecho.push([g.px(t), g.py(T(t))]); }
      h += K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(g.px(v.t), g.py(c.T), 'fA');
      return h + (c.baja10 == null ? K.t(322, 22, 'temperatura (°C)', 's tm', 'end') : K.t(322, 22, `últimos 10 min: −${ve(c.baja10)} °C`, 's tg', 'end'));
    },
    lee: (v, c) => `$${simX(r1(c.T))}\\ ^{\\circ}\\text{C}$ · le faltan ${ve(c.dif)} °C para igualar al cuarto`,
    dice: (v, c) => (v.t === 0 ? 'Recién servido: 90 °C en un cuarto a 20 °C.'
      : c.dif < 1 ? 'Ya casi está a 20 °C: en equilibrio con el cuarto, el calor deja de pasar.'
        : c.baja10 == null ? 'Empieza a enfriarse: el calor pasa del chocolate al aire del cuarto.'
          : `En los últimos 10 minutos bajó ${ve(c.baja10)} °C: cada vez baja más despacio.`),
  };

  // Dos cajas iguales al sol, con el aire a 25 °C. Cada una sube hacia 25 + 40·a (a: la parte de la radiación que absorbe:
  // negra 0.9, gris 0.55, blanca 0.2) con el mismo ritmo: T = 25 + 40·a·(1 − e^(−t/15)).
  SIM.modelos['energia-cajas'] = {
    alto: 170, v: { t: 0, g: 1 },
    mandos: { t: { min: 0, max: 40, paso: 5, et: 'Minutos al sol' }, g: { min: 1, max: 3, paso: 1, et: 'Caja 2: 1 blanca · 2 gris · 3 negra' } },
    calc(v) {
      const i = xpClamp(R(v.g), 1, 3) - 1, k = 1 - Math.exp(-v.t / 15), a = [0.2, 0.55, 0.9][i], Tn = 25 + 36 * k, T2 = 25 + 40 * a * k;
      return { Tn, T2, a, dif: Tn - T2, nombre: ['blanca', 'gris', 'negra'][i] };
    },
    dib(v, K, c) {
      // Los únicos colores escritos del archivo: el de las cajas mismas (negro, gris y blanco reales, iguales en los dos temas).
      const pintura = { negra: '#15171c', gris: '#8a8f98', blanca: '#ffffff' };
      const caja = (x, s, nombre, a, T) => `<rect class="xl lm" x="${x - 38}" y="92" width="76" height="46" rx="5" style="fill:${pintura[nombre]}"/>`
        + K.t(x + s * 24, 84, nombre, 's tm') + K.t(x, 160, `${ve(T)} °C`, 'b')
        + VV.flecha(170 + s * 12, 34, x - s * 36, 86, 'lg')                                                           // la radiación que llega
        + VV.flecha(x - s * 28, 88, x - s * 28 + s * 0.55 * 46 * (1 - a), 88 - 0.83 * 46 * (1 - a), 'lm');            // la que rebota
      let h = K.c(170, 24, 13, 'fG') + K.l(14, 139, 326, 139, 'lm') + caja(76, -1, 'negra', 0.9, c.Tn) + caja(264, 1, c.nombre, c.a, c.T2);
      if (c.dif > 0.05) h += K.t(170, 106, 'diferencia', 's tm') + K.t(170, 124, `${ve(c.dif)} °C`, 's tg');
      return h;
    },
    lee: (v, c) => `negra: $${simX(r1(c.Tn))}\\ ^{\\circ}\\text{C}$ · ${c.nombre}: $${simX(r1(c.T2))}\\ ^{\\circ}\\text{C}$`,
    dice: (v, c) => (v.t === 0 ? 'Todavía no les ha dado el sol: las dos están a 25 °C, como el aire.'
      : c.nombre === 'negra' ? 'Dos cajas negras absorben lo mismo: se calientan igual.'
        : `La negra absorbe más radiación: ya le lleva ${ve(c.dif)} °C a la ${c.nombre}.`),
  };

  // ============================================================================================ 1 · energía mecánica
  {
    // El julio, el milijulio y el decímetro.
    const julio = (v, K) => {
      const y = 122 - 50 * v.s;
      let h = K.l(18, 132, 116, 132, 'lm') + K.f(v.a, K.c(56, y - 10, 11, 'ff') + K.l(56, y - 21, 60, y - 28, 'lo gr') + K.t(60, 152, 'manzana: 100 g', 's'));
      h += K.f(v.s, K.cota(88, 122, 88, 72, '1 m'));
      h += K.f(v.b, K.t(232, 34, 'subirla 1 m pide 1 J', '') + K.t(232, 54, 'J: julio, la unidad de energía', 's tm'));
      h += K.f(v.c, K.r(150, 72, 164, 14, 'fc', 7) + K.r(150, 72, 164 * (v.d ? 0.5 : 1), 14, 'fA', 7) + K.t(232, 104, v.d ? '0.5 J = 500 mJ' : '1 J = 1 000 mJ', 'ta'));
      h += K.f(v.c, K.t(232, 124, 'mJ: milijulio, la milésima', 's tm'));
      h += K.f(v.e, K.t(170, 180, '1 m = 10 dm · 1 m/s = 10 dm/s', 's tg'));
      return h + K.f(v.f, K.t(170, 202, 'mili: entre mil · deci: entre diez', 's to'));
    };
    // m · g · h, letra por letra.
    const mgh = (v, K) => {
      const y = 160 - 30 * v.h;
      let h = K.l(18, 160, 134, 160, 'lm') + VV.bloque(64, y, 46, 30, '4 kg', 'fa') + K.cota(104, 160, 104, y, `${ve(v.h)} m`);
      h += K.t(236, 26, 'potencial = m · g · h', '');
      h += K.f(v.a, K.t(236, 52, 'm: masa, en kilogramos', 's ta')) + K.f(v.b, K.t(236, 72, 'g: unos 10 N por cada kg', 's tg')) + K.f(v.c, K.t(236, 92, 'h: altura, en metros', 's to'));
      h += K.f(v.d, K.t(236, 124, '4 × 10 × 2 = 80 J', 'ta')) + K.f(v.e, K.t(236, 148, 'doble altura: 160 J', 's tg'));
      return h + K.f(v.f, K.t(236, 170, 'en el piso: 0 J', 's tm'));
    };
    // ½ · m · v · v, paso por paso.
    const cin = (v, K) => {
      const x = 40 + 200 * v.x;
      let h = K.l(18, 64, 322, 64, 'lm') + VV.bola(x, 52, 12, 'fA') + VV.flecha(x + 16, 52, x + 52, 52, 'lg') + K.t(170, 20, 'balón: 0.4 kg, a 10 m/s', 's tm');
      h += K.t(170, 92, 'cinética = ½ · m · v · v', '');
      h += K.f(v.a, K.t(88, 116, 'm: masa, en kg', 's ta')) + K.f(v.b, K.t(250, 116, 'v: rapidez, en m/s', 's tg'));
      h += K.f(v.c, K.t(170, 142, 'v · v = 10 × 10 = 100', 's')) + K.f(v.d, K.t(170, 162, 'por la masa: 0.4 × 100 = 40', 's'));
      h += K.f(v.e, K.t(170, 188, 'la mitad: 20 J', 'b ta'));
      return h + K.f(v.f, K.t(170, 210, 'quieto: rapidez 0, cinética 0 J', 's tm'));
    };
    // De la energía a la rapidez.
    const despeja = (v, K) => {
      let h = '';
      [8, 54, 100, 146].forEach(y => { h += K.r(8, y, 324, 40, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 33, 'arriba: 4 × 10 × 1.8 = 72 J', 'tg'));
      h += K.f(v.b, K.t(170, 79, 'abajo: ½ × 4 × v × v = 72', 'ta'));
      h += K.f(v.c, K.t(170, 125, '2 × v × v = 72 · v × v = 36', ''));
      h += K.f(v.d, K.t(170, 171, 'v = 6 m/s, porque 6 × 6 = 36', 'to'));
      h += K.f(v.e, K.t(170, 206, 'raíz cuadrada de 36: 6', 's tg'));
      return h + K.f(v.f, K.t(170, 226, 'con 8 kg: 144 ÷ 4 = 36, igual rapidez', 's tm'));
    };
    // Doble masa y doble altura.
    const dobles = (v, K) => {
      const col = (x, alt, r, f, masa, e, vel, fe, fv) => {
        const y = 126 - alt * 8;
        return K.f(f, K.l(x - 26, y, x + 26, y, 'gr') + K.l(x, y, x, 126, 'lm') + VV.bola(x, y - r - 2, r, 'fA') + K.t(x, 148, masa, 's'))
          + K.f(fe, K.t(x, 168, e, 's tg')) + K.f(fv, K.t(x, 190, vel, ''));
      };
      let h = K.l(14, 126, 326, 126, 'lm');
      h += col(60, 5, 8, v.a, '1 kg · 5 m', '50 J', '10 m/s', v.a, v.a) + col(170, 5, 12, v.b, '2 kg · 5 m', '100 J', '10 m/s', v.b, v.c) + col(280, 10, 8, v.d, '1 kg · 10 m', '100 J', '14.1 m/s', v.d, v.e);
      return h + K.f(v.e * (1 - v.f), K.t(170, 216, 'doble energía no es doble rapidez', 's to')) + K.f(v.f, K.t(170, 216, 'doble rapidez: 4 veces la altura', 's to'));
    };
    // Tres ideas equivocadas, cada una en su situación.
    const erroresE = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · un balón que rebota cada vez menos
      const arcos = [[34, 98, 84], [98, 158, 56], [158, 210, 36], [210, 254, 22], [254, 290, 12]], pts = [];
      arcos.forEach(([a, b, alt], i) => { for (let u = i ? 0 : 0.5; u <= 1.001; u += 0.1) pts.push([a + (b - a) * u, 132 - alt * 4 * u * (1 - u)]); });
      let h = K.f(op(1), K.t(170, 20, '«la energía se gastó»', 's tf') + K.l(18, 134, 322, 134, 'lm') + K.pl(pts, 'la') + VV.bola(66, 42, 8, 'fA')
        + K.f(v.r, [98, 158, 210, 254].map(x => K.c(x, 134, 4, 'fF')).join('') + K.t(170, 162, 'pasó a calor y a sonido en cada rebote', 's to')));
      // 2 · un camión y una moto igual de rápidos
      h += K.f(op(2), K.t(170, 20, '«igual rapidez, igual energía»', 's tf') + K.l(18, 112, 322, 112, 'lm') + VV.carro(100, 112, { w: 110, tono: 'fz' }) + VV.carro(262, 112, { w: 44 })
        + K.t(100, 132, '2 000 kg · 10 m/s', 's') + K.t(262, 132, '200 kg · 10 m/s', 's') + K.f(v.r, K.t(100, 158, '100 000 J', 'tg') + K.t(262, 158, '10 000 J', 'tg')));
      // 3 · frenar al doble de rapidez
      h += K.f(op(3), K.t(170, 20, '«doble rapidez, doble frenada»', 's tf') + VV.carro(36, 70, { w: 36 }) + K.r(60, 58, 55, 10, 'fa', 3) + K.t(124, 68, '30 km/h: frena en 5 m', 's', 'start')
        + VV.carro(36, 122, { w: 36 }) + K.f(1 - v.r, K.r(60, 110, 110, 10, 'ff', 3) + K.t(180, 120, '¿10 m?', 's tf', 'start'))
        + K.f(v.r, K.r(60, 110, 220, 10, 'fg', 3) + K.t(170, 146, '60 km/h: frena en 20 m', 's tg')));
      return h + K.f(v.e, K.t(170, 188, '¿de qué depende? ¿a dónde va?', 's to'));
    };

    xpDetalla('icf-cn-energia-1', {
      luego: {
        'Desde cero: qué es la energía': [['El julio y el milijulio',
          xpMira('dibujo', 'La energía se cuenta en **julios**. Antes de calcular nada, mira cuánto es un julio y qué son un **milijulio** y un **decímetro**.', { dib: julio, v: { a: 0, s: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 212 }, [
            ['En Movimiento y Fuerzas viste que la Tierra jala cada kilo con unos 10 newtons.', {}],
            ['Una manzana de 100 gramos pesa entonces cerca de 1 newton.', { a: 1 }],
            ['Subirla un metro pide 1 julio de energía. Se escribe 1 J.', { s: 1, b: 1 }, '$1 \\text{ N} \\times 1 \\text{ m} = 1 \\text{ J}$'],
            ['Para energías pequeñas se usa el milijulio, mJ: la milésima parte de un julio.', { c: 1 }],
            ['Así, 1 julio son 1 000 milijulios, y medio julio son 500.', { d: 1 }, '$0.5 \\text{ J} = 500 \\text{ mJ}$'],
            ['«Deci» es la décima parte: 1 metro son 10 decímetros, y 1 m/s son 10 dm/s.', { e: 1 }],
            ['Mili divide entre mil y deci entre diez: mira la unidad antes de comparar dos datos.', { f: 1 }],
          ], 'Julio (J): la unidad de energía. 1 J = 1 000 mJ. Y 1 m = 10 dm, así que 1 m/s = 10 dm/s.'),
          xpHaz('dibujo', 'Una canica que rueda lleva **0.35 J**. Pon esa misma energía en **milijulios**.', { dib: (v, K) => K.t(170, 34, `${R(v.e)} mJ`, 'b ta') + VV.barra(34, 70, 272, 16, v.e / 1000, 'fA', '0 J', '1 J = 1 000 mJ')
            + K.l(129.2, 62, 129.2, 96, 'lg gr') + K.t(129.2, 114, '0.35 J', 's tg'), v: { e: 100 }, metas: { e: 350 }, alto: 190,
            manijas: [{ k: 'e', min: 0, max: 1000, paso: 50, et: 'energía (mJ)', rot: () => '' }], pista: 'Cada julio trae mil milijulios: toma 35 centésimas de esos mil.' }, '$0.35 \\times 1\\,000 = 350$ mJ.')]],
        'Dos formas': [
          ['Paso a paso: la potencial, m · g · h',
            xpMira('dibujo', 'La energía **potencial** se calcula multiplicando tres números. Mira qué es cada **letra** antes de usar la fórmula.', { dib: mgh, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, h: 0 }, alto: 186 }, [
              ['La energía potencial es la que guarda un objeto por estar en alto.', { h: 1 }],
              ['Depende de tres cosas. La primera es la masa, m, en kilogramos.', { a: 1 }],
              ['La segunda es g: la Tierra jala cada kilo con unos 10 newtons.', { b: 1 }],
              ['La tercera es la altura, h, en metros, medida desde el piso.', { c: 1, h: 2 }],
              ['Se multiplican: una caja de 4 kg a 2 m de altura guarda 80 julios.', { d: 1 }, '$4 \\times 10 \\times 2 = 80$'],
              ['Si sube al doble de altura, guarda el doble: 160 julios.', { h: 4, e: 1 }, '$4 \\times 10 \\times 4 = 160$'],
              ['En el piso la altura es cero: su energía potencial también es cero.', { h: 0, f: 1 }],
            ], 'Potencial = masa × 10 × altura. Más masa o más altura, más energía guardada; en el piso, cero.'),
            xpHaz('dibujo', 'Sube la maleta de **5 kg** hasta la repisa donde guarda **150 J** de energía potencial.', { dib: (v, K) => {
              const y = 178 - 34 * v.h; let h = K.l(52, 178, 200, 178, 'lm');
              for (let k = 1; k <= 4; k++) h += K.l(52, 178 - 34 * k, 200, 178 - 34 * k, 'ls') + K.t(44, 182 - 34 * k, `${k} m`, 's tm', 'end');
              return h + VV.bloque(116, y, 52, 30, '', 'fa') + K.t(152, y - 10, '5 kg', 's', 'start') + K.t(262, 70, `5 × 10 × ${ve(v.h)}`, 's tm') + K.t(262, 96, `${R(50 * v.h)} J`, 'b ta') + K.t(262, 120, 'se buscan 150 J', 's tg');
            }, v: { h: 1 }, metas: { h: 3 }, alto: 190,
            manijas: [{ k: 'h', min: 0, max: 4, paso: 0.5, cara: 'v', en: v => [116, 163 - 34 * v.h], de: (x, y) => (163 - y) / 34 }], pista: 'Multiplica la masa por 10 y mira cuántos metros hacen falta para completar la energía.' }, '$5 \\times 10 \\times 3 = 150$ J.'),
            simHaz('energia', 'El carro es de 2 kg. Baja su **altura** hasta que le queden **60 J** de energía potencial.', { v: { h: 10 }, mueve: ['h'], hasta: c => cerca(c.Ep, 60), sol: { h: 3 } }, 'Con 2 kg, cada metro de altura guarda $2 \\times 10 = 20$ J: a 3 m quedan 60 J.')],
          ['Paso a paso: la cinética, ½ · m · v · v',
            xpMira('dibujo', 'La energía **cinética** también tiene su cuenta. La rapidez entra **dos veces**: eso quiere decir «al cuadrado».', { dib: cin, v: { x: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 220 }, [
              ['La energía cinética es la que tiene un objeto por estar en movimiento.', { x: 0.25 }],
              ['Depende de la masa, m, en kilogramos: a más masa, más energía.', { a: 1, x: 0.5 }],
              ['Y de la rapidez, v, en metros por segundo. La rapidez entra dos veces.', { b: 1, x: 0.75 }],
              ['Un balón de 0.4 kg va a 10 m/s. Primero, la rapidez por sí misma.', { c: 1 }, '$10 \\times 10 = 100$'],
              ['Después se multiplica por la masa: 0.4 por 100 son 40.', { d: 1 }, '$0.4 \\times 100 = 40$'],
              ['Y al final se saca la mitad: el balón lleva 20 julios.', { e: 1 }, '$\\tfrac12 \\times 40 = 20$'],
              ['Algo quieto tiene rapidez cero: su energía cinética es cero.', { f: 1, x: 1 }],
            ], 'Cinética = la mitad de masa × rapidez × rapidez. «v al cuadrado» es v por v.'),
            xpHaz('dibujo', 'Una patineta de **4 kg** rueda sola. Pon la **rapidez** con la que lleva **50 J** de energía cinética.', { dib: (v, K) => {
              const x = 50 + v.v * 22;
              return K.l(18, 72, 322, 72, 'lm') + K.r(x - 24, 56, 48, 8, 'fa', 4) + K.c(x - 15, 68, 4, 'fz') + K.c(x + 15, 68, 4, 'fz') + (v.v ? VV.flecha(x + 28, 60, x + 28 + v.v * 3, 60, 'lg') : '')
                + K.t(170, 24, 'patineta: 4 kg', 's tm') + K.t(170, 104, `½ × 4 × ${R(v.v)} × ${R(v.v)} = ${R(2 * v.v * v.v)} J`, 'b ta') + K.t(170, 126, 'se buscan 50 J', 's tg');
            }, v: { v: 2 }, metas: { v: 5 }, alto: 200,
            manijas: [{ k: 'v', min: 0, max: 10, paso: 1, et: 'rapidez (m/s)' }], pista: 'Saca primero la mitad de la masa; después busca qué número, por sí mismo, completa los 50.' }, '$\\tfrac12 \\times 4 \\times 5 \\times 5 = 50$ J.')],
        ],
        'Con roce': [['La pista con roce',
          simMira('energia-roce', 'Mira la bajada con tres barras: **potencial**, **cinética** y **calor**. Primero sin roce y después con una pista áspera.', { h: 10, f: 0 }, [
            ['Un carro de 2 kg está quieto a 10 m: guarda 200 julios de potencial.', {}],
            ['Sin roce, a mitad de camino tiene 100 de potencial y 100 de cinética.', { h: 5 }],
            ['Abajo, los 200 julios son cinética. La barra de calor sigue vacía.', { h: 0 }],
            ['Ahora la pista roza con 3 newtons. Arriba todavía no ha pasado nada.', { h: 10, f: 3 }],
            ['A mitad de camino el roce ya convirtió 30 julios en calor.', { h: 5 }, '$100 + 70 + 30 = 200$'],
            ['Abajo llega con 140 de cinética: los otros 60 calentaron la pista y las ruedas.', { h: 0 }, '$200 - 60 = 140$'],
            ['Con más roce hay más calor, pero las tres barras siempre suman 200.', { f: 5 }, '$0 + 100 + 100 = 200$'],
          ], 'Con roce, parte de la energía mecánica pasa a calor. Potencial + cinética + calor da siempre el total.'),
          simHaz('energia-roce', 'El carro ya llegó abajo. Sube el **roce** de la pista hasta que llegue con solo **120 J** de cinética.', { v: { h: 0, f: 0 }, mueve: ['f'], hasta: c => cerca(c.Ec, 120), sol: { f: 4 },
            predice: { q: 'Si la pista roza más, la energía total al llegar abajo…', ops: ['sigue siendo 200 J', 'es menor de 200 J', 'es mayor de 200 J'], bien: 0, porque: 'El roce no borra energía: la pasa a calor. Cinética más calor siguen sumando 200 J.' } },
          'Con 4 N de roce, 80 J pasan a calor y quedan 120 J de cinética: $120 + 80 = 200$.')]],
        'El cuadrado': [['Paso a paso: de la energía a la rapidez',
          xpMira('dibujo', 'Si conoces la **energía**, puedes hallar la **rapidez**: se devuelve la cuenta de la cinética, paso por paso.', { dib: despeja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 236 }, [
            ['Si no hay roce, la potencial de arriba es la cinética de abajo.', {}],
            ['Una matera de 4 kg cae desde 1.8 m: arriba guarda 72 julios.', { a: 1 }, '$4 \\times 10 \\times 1.8 = 72$'],
            ['Abajo esos 72 julios son cinética: la mitad de 4, por v, por v.', { b: 1 }],
            ['La mitad de 4 es 2. Entonces v por v vale 72 entre 2: 36.', { c: 1 }, '$72 \\div 2 = 36$'],
            ['Busca el número que por sí mismo da 36: es 6. Llega a 6 m/s.', { d: 1 }, '$6 \\times 6 = 36$'],
            ['Ese último paso se llama raíz cuadrada: la raíz de 36 es 6.', { e: 1 }, '$\\sqrt{36} = 6$'],
            ['Con 8 kg habría 144 julios, pero v por v seguiría en 36: la misma rapidez.', { f: 1 }, '$144 \\div 4 = 36$'],
          ], 'Iguala m·10·h con ½·m·v·v, despeja v·v y busca qué número por sí mismo lo da.'),
          xpHaz('casillas', 'Un coco de **2 kg** cae sin roce desde **3.2 m**. Completa el camino hasta su rapidez.', { filas: [{ tex: 'potencial arriba', r: '64 J' }, { tex: '$v \\times v$ abajo', r: '64' }, { tex: 'rapidez al llegar', r: '8 m/s' }], fichas: ['64 J', '64', '8 m/s', '32', '6.4 J', '32 m/s'], pista: 'Abajo toda la energía es cinética, y la mitad de la masa del coco es 1.' }, '$2 \\times 10 \\times 3.2 = 64$, $v \\times v = 64$ y $v = 8$ m/s.')]],
        'Más difícil: dónde va más rápido': [['Doble altura, doble masa: ¿doble rapidez?',
          xpMira('dibujo', 'Tres bolas caen **sin roce**. Cambia la **masa** en una y la **altura** en otra: mira qué le pasa a la rapidez de llegada.', { dib: dobles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 226 }, [
            ['Una bola de 1 kg cae desde 5 m: guarda 50 julios y llega a 10 m/s.', { a: 1 }, '$\\tfrac12 \\times 1 \\times 10 \\times 10 = 50$'],
            ['Otra bola, de 2 kg, cae desde la misma altura: guarda el doble, 100 julios.', { b: 1 }],
            ['Pero llega también a 10 m/s: la masa no cambia la rapidez de la caída.', { c: 1 }, '$\\tfrac12 \\times 2 \\times 10 \\times 10 = 100$'],
            ['Esa energía extra se nota al chocar: la bola pesada empuja el doble.', {}],
            ['Ahora la bola de 1 kg cae desde 10 m: también guarda 100 julios.', { d: 1 }],
            ['Llega a 14.1 m/s y no a 20: la rapidez crece solo 1.4 veces.', { e: 1 }, '$14.1 \\times 14.1 \\approx 200$'],
            ['Para llegar al doble de rapidez haría falta cuatro veces la altura.', { f: 1 }, '$2 \\times 2 = 4$'],
          ], 'Misma altura, misma rapidez, pese lo que pese. Doble altura: doble energía, rapidez solo 1.4 veces.'),
          xpHaz('dibujo', 'Una pelota de 1 kg llega al piso a **6 m/s**. Pon la rapidez con que llega una de **3 kg** soltada desde la **misma altura**, sin roce.', { dib: (v, K) => K.l(18, 118, 322, 118, 'lm') + K.l(40, 44, 300, 44, 'gr')
            + VV.bola(100, 34, 8, 'fa') + VV.bola(240, 30, 12, 'fA') + VV.flecha(100, 52, 100, 100, 'lm') + VV.flecha(240, 52, 240, 100, 'lg')
            + K.t(100, 138, '1 kg: 6 m/s', 's') + K.t(240, 138, `3 kg: ${R(v.u)} m/s`, 'ta') + K.t(170, 20, 'la misma altura', 's tm'), v: { u: 18 }, metas: { u: 6 }, alto: 208,
            manijas: [{ k: 'u', min: 0, max: 18, paso: 2, et: 'rapidez de la de 3 kg (m/s)' }], pista: 'La pesada guarda más energía, pero también tiene más masa que mover: recuerda las dos primeras bolas.' }, 'Sin roce, la rapidez de llegada depende de la altura y no de la masa: también 6 m/s.')]],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre la energía',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresE, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la energía se gasta y desaparece».', { p: 1 }],
            ['Un balón rebota cada vez menos, pero su energía sigue ahí: calentó el piso y sonó.', { r: 1 }],
            ['Segunda: «si dos cosas van igual de rápido, llevan la misma energía».', { p: 2, r: 0 }],
            ['A 10 m/s, un camión de 2 000 kg lleva diez veces la energía de una moto de 200 kg.', { r: 1 }, '$\\tfrac12 \\times 2\\,000 \\times 10 \\times 10 = 100\\,000$'],
            ['Tercera: «al doble de rapidez, el doble de distancia para frenar».', { p: 3, r: 0 }],
            ['Al doble de rapidez hay cuatro veces la energía: frenar pide cuatro veces la distancia.', { r: 1 }, '$2 \\times 2 = 4$'],
            ['Ante cualquier caso pregunta de qué depende la energía y a dónde va.', { e: 1 }],
          ], 'La energía no se gasta: cambia de forma. Depende de la masa y, sobre todo, de la rapidez al cuadrado.'),
          xpHaz('dibujo', 'A **30 km/h** un carro frena en **6 m**. Pon la distancia que necesita, con los mismos frenos, a **60 km/h**.', { dib: (v, K) => VV.carro(36, 60, { w: 36 }) + K.r(60, 48, 42, 10, 'fa', 3) + K.t(110, 58, '30 km/h: 6 m', 's', 'start')
            + VV.carro(36, 112, { w: 36 }) + K.r(60, 100, v.d * 7, 10, 'fg', 3) + K.t(170, 136, `60 km/h: ${R(v.d)} m`, 'ta') + K.t(170, 20, 'cada metro de frenada vuelve calor la misma energía', 's tm'), v: { d: 12 }, metas: { d: 24 }, alto: 204,
            manijas: [{ k: 'd', min: 6, max: 36, paso: 6, et: 'distancia para frenar a 60 km/h (m)' }], pista: 'La rapidez se duplicó. ¿Por cuánto se multiplica la energía que los frenos deben volver calor?' }, 'Doble rapidez: $2 \\times 2 = 4$ veces la energía y 4 veces la distancia: $6 \\times 4 = 24$ m.')]],
      },
      practica: {
        'Con roce': ['energia-pendulo'],
        'La pista con roce': ['energia-barras', 'energia-lomo'],
        'El cuadrado': ['energia-velocimetro'],
        'Doble altura, doble masa: ¿doble rapidez?': ['energia-tres-bolas'],
        'Errores sobre la energía': ['completa-solucion', 'caza-error'],
      },
      cierre: 'Potencial = m·10·h y cinética = ½·m·v·v. Sin roce su suma no cambia; con roce, una parte pasa a calor.',
    });
  }

  // ========================================================================================= 2 · calor y temperatura
  {
    // Una taza y una olla a la misma temperatura.
    const gradosJ = (v, K) => {
      let h = K.l(18, 112, 322, 112, 'lm') + K.r(50, 78, 40, 34, 'fa', 5) + K.r(184, 52, 112, 60, 'fa', 6) + K.t(70, 130, 'taza', 's tm') + K.t(240, 130, 'olla', 's tm');
      h += K.f(v.a, K.t(70, 68, '60 °C', '') + K.t(240, 42, '60 °C', ''));
      h += K.f(v.b, K.t(137, 86, 'igual', 's ta') + K.t(137, 102, 'temperatura', 's ta'));
      h += K.f(v.c, K.t(70, 150, 'poca energía', 's tg') + K.t(240, 150, 'mucha más energía', 's tg'));
      h += K.f(v.d, K.t(170, 176, 'temperatura: se tiene, en °C', 's ta')) + K.f(v.e, K.t(170, 196, 'calor: energía que pasa, en julios', 's to'));
      return h + K.f(v.f, VV.flecha(40, 76, 22, 52, 'lf') + VV.flecha(210, 48, 210, 14, 'lf') + VV.flecha(270, 48, 270, 14, 'lf'));
    };
    // Una cuchara en la sopa y la sopa en el cuarto.
    const equil = (v, K) => {
      const col = (x, T, nombre, tono) => K.r(x - 22, 150 - T * 1.2, 44, T * 1.2, tono, 5) + K.t(x, 142 - T * 1.2, `${R(T)} °C`, '') + K.t(x, 168, nombre, 's tm');
      let h = K.l(18, 150, 322, 150, 'lm') + col(90, v.s, 'sopa', 'ff') + col(250, v.c, v.der, 'fa');
      h += Math.abs(v.s - v.c) > 1 ? VV.flecha(124, 110, 216, 110, 'lf') + K.t(170, 100, 'calor', 's tf') : K.t(170, 114, 'equilibrio', 'to');
      h += K.f(v.q, K.t(170, 190, 'iguales: el calor deja de pasar', 's to'));
      return h + K.f(v.w, K.t(170, 210, 'el cuarto es enorme: casi no cambia', 's tm'));
    };
    // Los tres caminos, uno a la vez.
    const caminos = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // conducción: una varilla con la punta en la llama
      let h = K.f(op(1), K.r(50, 66, 250, 16, 'fz', 5) + K.p([[28, 96], [40, 62], [52, 96]], 'fF')
        + Array.from({ length: 8 }, (_, i) => K.c(74 + i * 30, 74, 6, i < v.n ? 'fF' : 'fc')).join('')
        + K.t(170, 124, 'conducción: por contacto', 'ta') + K.t(170, 146, 'se empujan; ninguna viaja', 's tm'));
      // convección: el agua de una olla da vueltas
      h += K.f(op(2), K.pl([[110, 44], [110, 104], [230, 104], [230, 44]], 'gr') + K.r(112, 56, 116, 46, 'fa sn', 0) + K.p([[158, 122], [170, 106], [182, 122]], 'fF')
        + VV.flecha(170, 98, 170, 62, 'lf') + VV.flecha(132, 62, 132, 96, 'la') + VV.flecha(208, 62, 208, 96, 'la')
        + K.t(170, 146, 'convección: lo caliente sube', 'ta') + K.f(v.c, K.t(170, 166, 'el fluido viaja y reparte el calor', 's tm')));
      // radiación: ondas del Sol a la mano
      h += K.f(op(3), K.c(54, 80, 20, 'fG') + VV.onda(82, 80, 176, 9, 26, v.o, 'lg') + VV.persona(288, 84, '', 'fa')
        + K.t(170, 124, 'radiación: en ondas, sin tocar', 'ta') + K.f(v.s, K.t(170, 146, 'cruza incluso el espacio vacío', 's tm')));
      return h + K.f(v.e, K.t(170, 190, '¿contacto, fluido que sube u ondas?', 's to'));
    };
    // Conductores y aislantes.
    const conduce = (v, K) => {
      const varilla = (y, nombre, f, tono) => K.t(48, y + 10, nombre, 's', 'end') + K.r(70, y, 220, 12, tono, 4) + K.r(70, y, 220 * f, 12, 'fF', 4) + K.p([[52, y + 22], [62, y - 4], [72, y + 22]], 'fF');
      let h = K.t(170, 18, 'la misma llama en la punta', 's tm') + varilla(34, 'metal', v.m, 'fz') + varilla(74, 'madera', v.w, 'fc');
      h += K.f(v.a, K.t(180, 62, 'conductor: el calor pasa rápido', 's tf')) + K.f(v.b, K.t(180, 104, 'aislante: pasa muy despacio', 's ta'));
      h += K.f(v.c, K.r(90, 118, 160, 34, 'fc', 8) + Array.from({ length: 14 }, (_, i) => K.c(104 + (i % 7) * 22, 128 + Math.floor(i / 7) * 14, 5, 'fn')).join('') + K.t(170, 170, 'icopor, lana, plumas: aire quieto', 's to'));
      h += K.f(v.t, K.t(170, 192, 'frena el calor: entre o salga', 's tm'));
      return h + K.f(v.d, K.t(170, 214, 'el metal se siente frío: roba calor', 's tg'));
    };
    // Tres ideas equivocadas sobre el calor.
    const erroresC = (v, K) => {
      const op = k => Math.max(0, 1 - Math.abs(v.p - k));
      // 1 · dos hielos: uno al aire y otro envuelto en lana
      const s1 = 36 - 24 * v.r, s2 = 36 - 6 * v.r;
      let h = K.f(op(1), K.t(170, 20, '«la lana da calor»', 's tf') + K.l(18, 112, 322, 112, 'lm') + K.r(100 - s1 / 2, 112 - s1, s1, s1, 'fa', 4) + K.r(74, 109, 52 * v.r, 3, 'fa sn', 1)
        + K.r(212, 58, 56, 54, 'fg d', 14) + K.r(240 - s2 / 2, 110 - s2, s2, s2, 'fa', 4) + K.t(100, 132, 'hielo al aire', 's') + K.t(240, 132, 'envuelto en lana', 's')
        + K.f(v.r, K.t(170, 160, 'la lana frena el calor que entra', 's to')));
      // 2 · una ventana abierta en una noche fría
      h += K.f(op(2), K.t(170, 20, '«por la ventana entra el frío»', 's tf') + K.pl([[190, 62], [190, 36], [40, 36], [40, 132], [190, 132], [190, 106]], 'gr') + K.t(112, 90, 'cuarto: 22 °C', '') + K.t(276, 132, 'calle: 8 °C', 's tm')
        + K.f(1 - v.r, VV.flecha(250, 76, 198, 76, 'la') + K.t(262, 66, '¿frío?', 's ta')) + K.f(v.r, VV.flecha(180, 92, 244, 92, 'lf') + K.t(262, 96, 'calor', 's tf', 'start') + K.t(170, 160, 'sale calor: de lo caliente a lo frío', 's to')));
      // 3 · una chispa y una olla
      h += K.f(op(3), K.t(170, 20, '«más temperatura quema más»', 's tf') + K.c(90, 70, 4, 'fF') + K.l(90, 60, 90, 54, 'lf') + K.l(100, 70, 106, 70, 'lf') + K.l(80, 70, 74, 70, 'lf') + K.t(90, 100, 'chispa: 1 000 °C', 's')
        + K.r(196, 50, 88, 46, 'fa', 6) + K.t(240, 78, '80 °C', '') + K.t(240, 116, 'olla de agua', 's')
        + K.f(v.r, K.t(90, 142, 'muy poca energía', 's tm') + K.t(240, 142, 'mucha energía: quema', 's tg')));
      return h + K.f(v.e, K.t(170, 188, 'el calor va de lo caliente a lo frío', 's to'));
    };

    xpDetalla('icf-cn-energia-2', {
      luego: {
        'Desde cero: qué mide un termómetro': [['Grados y julios',
          xpMira('dibujo', 'La temperatura va en **grados** y el calor en **julios**. Una taza y una olla muestran por qué no son la misma cosa.', { dib: gradosJ, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 206 }, [
            ['En De Qué Está Hecho Todo viste que la temperatura dice qué tan agitadas están las partículas.', {}],
            ['Una taza y una olla llenas de agua están las dos a 60 grados Celsius.', { a: 1 }],
            ['Tienen la misma temperatura: sus partículas se agitan igual, en promedio.', { b: 1 }],
            ['Pero la olla tiene muchas más partículas: guarda mucha más energía.', { c: 1 }],
            ['La temperatura se tiene y se mide en grados, con un termómetro.', { d: 1 }],
            ['El calor es energía que pasa de un cuerpo a otro: se mide en julios.', { e: 1 }],
            ['Por eso la olla tarda más en enfriarse: tiene más energía para entregar.', { f: 1 }],
          ], 'Temperatura: agitación promedio, en °C. Calor: energía que pasa, en julios. No son lo mismo.'),
          xpHaz('hoja', 'Toca las **dos** frases que hablan de **calor**, es decir, de energía que pasa.', { modo: 'toca', meta: [1, 3], paras: [['La sopa está a 70 °C'], ['La estufa le entregó 8 000 J a la sopa'], ['Las partículas del hielo se agitan muy poco'], ['La sopa le pasa energía a la cuchara']], pista: 'Busca dónde algo pasa de un cuerpo a otro, o dónde se cuenta en julios.' }, 'Los grados y la agitación son temperatura; lo que se entrega o pasa es calor.')]],
        'No son lo mismo': [['Equilibrio térmico',
          xpMira('dibujo', 'El calor pasa hasta que las temperaturas se **igualan**. A ese final se le llama **equilibrio térmico**.', { dib: equil, v: { s: 70, c: 20, der: 'cuchara', q: 0, w: 0 }, alto: 220 }, [
            ['Una cuchara a 20 grados entra en una sopa que está a 70 grados.', {}],
            ['El calor pasa de la sopa a la cuchara: una se enfría un poco y la otra se calienta.', { s: 68, c: 50 }],
            ['Cuando las dos marcan lo mismo, el calor deja de pasar.', { s: 66, c: 66, q: 1 }],
            ['Eso es el equilibrio térmico: igual temperatura, aunque no igual energía.', {}],
            ['Ahora la sopa queda sobre la mesa, en un cuarto a 22 grados.', { der: 'aire del cuarto', c: 22, q: 0 }],
            ['Le entrega calor al aire hasta llegar a 22: el cuarto es tan grande que casi no cambia.', { s: 22, w: 1 }],
            ['Sola nunca baja de 22: sin diferencia de temperatura no pasa calor.', { q: 1 }],
          ], 'Equilibrio térmico: el calor pasa hasta que las temperaturas se igualan; después ya no pasa.'),
          simHaz('mezcla', 'Hay **3 vasos** de agua a 80 °C. Cambia los vasos de agua **fría** hasta que la mezcla quede justo a **50 °C**.', { v: { a: 3, b: 1 }, mueve: ['b'], hasta: c => cerca(c.T, 50), sol: { b: 3 } },
            'Con cantidades iguales de la misma sustancia, el equilibrio queda en el punto medio: 50 °C.')]],
        'Tres caminos': [
          ['Paso a paso: reconocer el camino',
            xpMira('dibujo', 'Cada camino del calor tiene una **señal** que lo delata: contacto, un fluido que sube u ondas. Míralos uno por uno.', { dib: caminos, v: { p: 0, n: 0, c: 0, o: 0, s: 0, e: 0 }, alto: 198 }, [
              ['Conducción: el calor pasa por contacto, de una partícula a su vecina.', { p: 1, n: 2 }],
              ['Las partículas no viajan: se agitan y empujan a las de al lado, a lo largo de la varilla.', { n: 8 }],
              ['Convección: en un líquido o en un gas, lo caliente sube y lo frío baja.', { p: 2 }],
              ['Ahí el material sí viaja: el agua da vueltas dentro de la olla y reparte el calor.', { c: 1 }],
              ['Radiación: el calor viaja en ondas, sin tocar y sin nada en medio.', { p: 3, o: 1 }],
              ['Así llega el calor del Sol por el espacio vacío, y el de una plancha que no tocas.', { o: 2, s: 1 }],
              ['Para reconocer el camino pregunta: ¿hay contacto, un fluido que sube o solo ondas?', { e: 1 }],
            ], 'Conducción: contacto. Convección: un fluido caliente que sube. Radiación: ondas, aun en el vacío.'),
            xpHaz('hoja', 'Pon al margen el camino por el que viaja el calor en cada caso.', { modo: 'margen', rotulos: ['radiación', 'conducción', 'convección'], meta: [1, 0, 2], paras: [['El mango de metal de una olleta se calienta aunque no toca la llama'], ['Una lámpara mantiene tibios a los pollitos sin tocarlos, desde un lado'], ['El humo de una fogata sube arrastrado por el aire caliente']], pista: 'Mira si el calor recorre un sólido, si algo caliente sube o si llega sin nada en medio.' }, 'El mango conduce, la lámpara radia y el aire caliente sube por convección.')],
          ['Conductores y aislantes',
            xpMira('dibujo', 'No todos los materiales dejan pasar el calor igual. Los **conductores** lo dejan pasar rápido; los **aislantes**, muy despacio.', { dib: conduce, v: { m: 0, w: 0, a: 0, b: 0, c: 0, t: 0, d: 0 }, alto: 224 }, [
              ['Dos varillas, una de metal y otra de madera, con la punta en la misma llama.', {}],
              ['En el metal el calor recorre la varilla en segundos: es un buen conductor.', { m: 1, w: 0.06, a: 1 }],
              ['En la madera casi no avanza: es un aislante, deja pasar el calor muy despacio.', { w: 0.14, b: 1 }],
              ['Los mejores aislantes atrapan aire quieto: icopor, lana, plumas, cartón.', { c: 1 }],
              ['Un aislante no calienta ni enfría: solo frena el paso del calor, entre o salga.', { t: 1 }],
              ['Por eso un termo conserva caliente el tinto y también fría la limonada.', {}],
              ['Y una reja de metal se siente fría: le quita rápido el calor a tu mano.', { d: 1 }],
            ], 'Conductor: el calor pasa rápido (metales). Aislante: pasa despacio (aire quieto, icopor, lana, madera).'),
            simHaz('energia-vaso', 'Sirve chocolate a 90 °C y pon el reloj en **30 minutos**. Elige el **vaso** donde sigue por encima de **60 °C**.', { v: { m: 3, t: 0 }, hasta: (c, v) => v.t === 30 && c.T > 60, sol: { m: 1, t: 30 },
              predice: { q: '¿En cuál vaso se enfría más despacio el chocolate?', ops: ['en el de metal', 'en el de vidrio', 'en el de icopor'], bien: 2, porque: 'El icopor está lleno de aire quieto: es aislante y deja salir el calor muy despacio.' } },
            'A los 30 minutos, en icopor sigue cerca de 65 °C; en vidrio va por 41 °C y en metal por 26 °C.')],
          ['Cada vez más despacio',
            simMira('energia-vaso', 'Una bebida no se enfría parejo: al comienzo baja **rápido** y después cada vez **más despacio**. Mira la curva del vaso de vidrio.', { m: 2, t: 0 }, [
              ['Chocolate a 90 grados en un vaso de vidrio, en un cuarto a 20 grados.', {}],
              ['En los primeros 10 minutos baja 23 grados: hay mucha diferencia con el cuarto.', { t: 10 }, '$90 - 67 = 23$'],
              ['En los 10 siguientes baja cerca de 15: la diferencia con el cuarto ya es menor.', { t: 20 }],
              ['Entre más parecidas son las dos temperaturas, menos calor pasa en cada minuto.', { t: 30 }],
              ['Por eso la curva se va acostando al acercarse a los 20 grados.', { t: 50 }],
              ['Nunca cruza esa línea: al llegar al equilibrio el calor deja de pasar.', { t: 60 }],
              ['En metal la curva cae más rápido, pero termina en el mismo lugar: 20 grados.', { m: 3 }],
            ], 'El calor pasa más rápido cuanto mayor es la diferencia de temperatura: la curva se aplana al final.'),
            simHaz('energia-vaso', 'Con el vaso de vidrio, avanza los **minutos** hasta que en los últimos 10 el chocolate baje **menos de 5 °C**.', { v: { m: 2, t: 0 }, mueve: ['t'], hasta: c => c.baja10 != null && c.baja10 < 5, sol: { t: 50 } },
              'Cerca del equilibrio casi no hay diferencia de temperatura: el calor pasa muy despacio.')],
          ['El color y la radiación',
            simMira('energia-cajas', 'Dos cajas iguales al sol, una **negra** y otra **blanca**. Reciben la misma radiación: ¿se calientan lo mismo?', { t: 0, g: 1 }, [
              ['Las dos cajas empiezan a 25 grados, la temperatura del aire.', {}],
              ['El Sol les manda la misma radiación a las dos.', { t: 5 }],
              ['La negra absorbe casi toda esa radiación: se calienta rápido.', { t: 15 }],
              ['La blanca refleja la mayor parte: absorbe poco y se calienta poco.', { t: 25 }],
              ['A los 40 minutos la negra pasa de 58 grados y la blanca apenas llega a 32.', { t: 40 }],
              ['Una caja gris queda en medio: entre más oscuro el color, más radiación absorbe.', { g: 2 }],
              ['Por eso en clima caliente se usa ropa clara y los techos se pintan de blanco.', { g: 1 }],
            ], 'Lo oscuro absorbe más radiación y se calienta más; lo claro la refleja y se calienta menos.'),
            simHaz('energia-cajas', 'Deja las dos cajas al sol. Avanza los **minutos** hasta que la negra esté **20 °C** más caliente que la blanca.', { v: { t: 0, g: 1 }, mueve: ['t'], hasta: c => c.dif >= 20, sol: { t: 20 },
              predice: { q: 'Una caja negra y una blanca, iguales, al sol. ¿Cuál se calienta más?', ops: ['la blanca', 'la negra', 'las dos igual'], bien: 1, porque: 'El negro absorbe casi toda la radiación que le llega; el blanco refleja la mayor parte.' } },
            'A los 20 minutos la negra ya le lleva más de 20 °C a la blanca: absorbe mucha más radiación.')],
        ],
      },
      previo: {
        'Así lo pregunta el examen': [['Errores sobre el calor',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** sobre el calor. Mira cada una en una situación y lo que pasa de verdad.', { dib: erroresC, v: { p: 0, r: 0, e: 0 }, alto: 198 }, [
            ['Primera idea equivocada: «la lana da calor».', { p: 1 }],
            ['Un hielo envuelto en lana se derrite más despacio: la lana solo frena el calor que entra.', { r: 1 }],
            ['Segunda: «por la ventana abierta entra el frío».', { p: 2, r: 0 }],
            ['El frío no viaja. Lo que pasa es que el calor del cuarto sale hacia la calle.', { r: 1 }],
            ['Tercera: «lo que tiene más temperatura siempre entrega más calor».', { p: 3, r: 0 }],
            ['Una chispa a 1 000 grados casi no quema; una olla de agua a 80 sí: tiene mucha más energía.', { r: 1 }],
            ['Pregunta siempre qué está más caliente y hacia dónde pasa el calor.', { e: 1 }],
          ], 'Un aislante no produce calor, el frío no viaja y una temperatura alta no es mucha energía.'),
          xpHaz('dibujo', 'Una baldosa y un tapete llevan toda la noche en un cuarto a **18 °C**. Pon la temperatura de la **baldosa**.', { dib: (v, K) => K.t(170, 22, 'aire del cuarto: 18 °C', 's tm') + K.l(18, 104, 322, 104, 'lm')
            + K.r(40, 92, 110, 12, 'fz', 2) + K.r(190, 88, 110, 16, 'fg', 7) + K.t(95, 124, 'baldosa', 's tm') + K.t(245, 124, 'tapete', 's tm') + K.t(95, 76, `${R(v.b)} °C`, 'b ta') + K.t(245, 72, '18 °C', 'b'), v: { b: 12 }, metas: { b: 18 }, alto: 196,
            manijas: [{ k: 'b', min: 10, max: 26, paso: 2, et: 'temperatura de la baldosa (°C)' }], pista: 'Llevan horas en el mismo cuarto: piensa en el equilibrio térmico, no en cómo se sienten al pisarlas.' }, 'Están en equilibrio con el cuarto: 18 °C las dos. La baldosa se siente fría porque conduce mejor.')]],
      },
      practica: {
        'Paso a paso: reconocer el camino': ['energia-caminos-cocina'],
        'Cada vez más despacio': ['energia-curva-enfria'],
        'El color y la radiación': ['energia-termo'],
        'Unos cuestan más': ['energia-arena-agua'],
        'Más difícil: mezclar cantidades distintas': ['energia-mezcla-tina', 'completa-solucion'],
        'Errores sobre el calor': ['caza-error'],
      },
      cierre: 'El calor va de lo caliente a lo frío hasta el equilibrio, por conducción, convección o radiación; un aislante lo frena.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-energia-1', 'icf-cn-energia-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-gases.js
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
;
//#archivo js/explora-det-icf-cn-herencia.js
// Lecciones muy detalladas del mundo «icf-cn-herencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Herencia y Evolución», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Trae cuatro modelos de simulación propios: `herencia-flores`, `herencia-ligada`, `herencia-divide` y `herencia-poblacion`.
{
  const { el, aro, via } = OGX;
  const R = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const pie = (v, K, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cromosoma sencillo (bastón) o ya copiado (dos bastones cruzados, en X).
  const baston = (K, x, y, h, cls) => K.r(x - 3, y - h / 2, 6, h, cls, 3);
  const doble = (K, x, y, h, cls) => K.l(x - 4, y - h / 2, x + 4, y + h / 2, `${cls} gr`) + K.l(x + 4, y - h / 2, x - 4, y + h / 2, `${cls} gr`);
  // Cromosomas dentro de una célula redonda: n bastones o n equis, en una fila centrada.
  const nucleoCon = (K, x, y, r, n, dup, par) => {
    let h = K.c(x, y, r, 'fc') + aro(x, y, r, r, 'lm');
    const paso = Math.min(9, (r * 1.5) / Math.max(1, n)), alto = Math.min(16, r * 0.8);
    for (let i = 0; i < n; i++) {
      const cx = x + (i - (n - 1) / 2) * paso, tono = par ? (i % 2 ? 'v' : 'a') : 'a';
      h += dup ? doble(K, cx, y, alto, `l${tono === 'v' ? 'g' : 'a'}`) : baston(K, cx, y, alto, `f${tono === 'v' ? 'G' : 'A'}`);
    }
    return h;
  };
  // Los seres vivos son las ilustraciones naturalistas de BIO (js/explora-bio.js). Estos ayudantes conservan el sitio, el tamaño
  // y el sentido de los tonos que usaban las escenas (roja, rosada y blanca; verde y pardo; rojo y amarillo…).
  const VAR = { flor: { fF: 'roja', ff: 'rosada', fc: 'blanca' }, tomate: { fF: 'rojo', fG: 'amarillo' }, salta: { fo: 'verde', fg: 'pardo' },
    caracol: { fg: 'dorado', ff: 'rojizo', fv: 'morado', fo: 'verde' }, liebre: { fc: 'blanca', fg: 'parda' } };
  // Flor de cinco pétalos con su tallo.
  const flor = (K, x, y, cls, s = 1) => BIO.en(x, y, 1.3 * s, 'flor', { v: VAR.flor[cls], tallo: 18 });
  // Tomate con su cáliz.
  const tomate = (K, x, y, r, cls) => BIO.en(x, y, r / 12, 'tomate', VAR.tomate[cls]);
  // Saltamontes de perfil.
  const salta = (K, x, y, cls, s = 1) => BIO.en(x + s, y - s, 0.64 * s, 'saltamontes', VAR.salta[cls]);
  // Ave pequeña que caza.
  const ave = (K, x, y) => BIO.en(x, y, 1, 'pajaro');
  // Caracol: concha en espiral y cuerpo.
  const caracol = (K, x, y, r, cls) => BIO.en(x + r * 0.5, y + r * 0.15, r / 10, 'caracol', VAR.caracol[cls]);
  // Liebre sentada.
  const liebre = (K, x, y, cls) => BIO.en(x + 1, y - 6.5, 1.18, 'liebre', VAR.liebre[cls]);
  // Pez, con patas si hace falta, y anfibio.
  const pez = (K, x, y, patas) => BIO.en(x - 4, y, 1.3, 'pez', { v: 'azul', patas });
  const anfibio = (K, x, y) => BIO.en(x - 3, y - 1, 1.3, 'anfibio');
  // Lo que se cree frente a lo que pasa: cuatro situaciones dibujadas, que aparecen de una en una (v.k).
  const casos = lista => (v, K) => lista.map(([cree, pasa, dib], i) => {
    const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 108, cx = x0 + 81;
    return K.f((v.k || 0) - i, K.r(x0, y0, 162, 102, 'fn', 10) + K.t(cx, y0 + 19, cree, 's tf') + K.l(cx - cree.length * 3.1, y0 + 15, cx + cree.length * 3.1, y0 + 15, 'lf') + dib(K, cx, y0 + 52) + K.t(cx, y0 + 92, pasa, 's to'));
  }).join('') + (v.e ? K.t(170, 234, v.e, 's ta') : '');
  // Fila de casillas con letras (una tira de ADN).
  const tira = (K, letras, y, x0 = 26, w = 24, marca = []) => [...letras].map((c, i) => K.r(x0 + i * w, y, w - 3, 26, marca.includes(i) ? 'ff' : 'fc', 5) + K.t(x0 + i * w + (w - 3) / 2, y + 18, c, marca.includes(i) ? 'tf' : '')).join('');
  // Puntos en rejilla: los primeros n1 de una clase y el resto de otra.
  const puntos = (K, x0, y0, n1, n2, c1, c2, cols = 10, d = 13) => Array.from({ length: n1 + n2 }, (_, i) => K.c(x0 + (i % cols) * d, y0 + Math.floor(i / cols) * d, 4.6, i < n1 ? c1 : c2)).join('');

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // Entre un momento y otro la escena pasa por valores intermedios: los mandos se leen redondeados.
  const ent = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
  // Dominancia incompleta: flores RR rojas, RB rosadas y BB blancas.
  const GF = ['RR', 'RB', 'BB'], CF = { RR: 'fF', RB: 'ff', BB: 'fc' }, NF = { RR: 'roja', RB: 'rosada', BB: 'blanca' };
  SIM.modelos['herencia-flores'] = {
    alto: 176, v: { a: 0, b: 2 },
    mandos: { a: { min: 0, max: 2, paso: 1, et: 'Planta 1', rot: v => `${GF[v.a]} · ${NF[GF[v.a]]}` }, b: { min: 0, max: 2, paso: 1, et: 'Planta 2', rot: v => `${GF[v.b]} · ${NF[GF[v.b]]}` } },
    calc(v0) {
      const v = ent(v0), hijos = [...GF[v.a]].flatMap(x => [...GF[v.b]].map(y => (x === 'B' && y === 'R' ? 'RB' : x + y)));
      const n = g => hijos.filter(h => h === g).length, roja = n('RR'), rosada = n('RB'), blanca = n('BB');
      return { hijos, roja, rosada, blanca, colores: [roja, rosada, blanca].filter(Boolean).length };
    },
    dib(v0, K, c) {
      const v = ent(v0), x0 = 62, y0 = 40, w = 64, hh = 62, A = [...GF[v.a]], B = [...GF[v.b]];
      let h = K.t(x0 - 34, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 12, 'P2', 's tm');
      B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 8, g, 'b'); });
      A.forEach((g, i) => { h += K.t(x0 - 14, y0 + (i + 0.5) * hh + 6, g, 'b'); });
      c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2, cx = x0 + (j + 0.5) * w, cy = y0 + i * hh; h += K.r(x0 + j * w + 2, cy + 2, w - 4, hh - 4, 'fn', 8) + flor(K, cx - 12, cy + 20, CF[g], 0.8) + K.t(cx + 14, cy + 36, g, ''); });
      [['RR', c.roja], ['RB', c.rosada], ['BB', c.blanca]].forEach(([g, q], i) => { const y = 40 + i * 46; h += K.c(226, y, 9, CF[g]) + aro(226, y, 9, 9, 'lm') + K.t(242, y + 5, `${NF[g]}: ${q} de 4`, 's', 'start'); });
      return h;
    },
    lee: (v, c) => `$\\text{${GF[v.a]}} \\times \\text{${GF[v.b]}}$ · rojas $\\tfrac{${c.roja}}{4}$ · rosadas $\\tfrac{${c.rosada}}{4}$ · blancas $\\tfrac{${c.blanca}}{4}$`,
    dice: (v, c) => (c.colores === 3 ? 'Salen los tres colores: 1 roja, 2 rosadas y 1 blanca de cada 4.' : c.colores === 1 ? `Todas las hijas salen iguales: ${NF[c.hijos[0]]}s.`
      : `Salen dos colores: la mitad ${NF[c.hijos[0]]}s y la mitad ${NF[c.hijos[3]]}s.`),
  };

  // Herencia ligada al X: la madre tiene dos X y el padre un X y un Y. D ve bien; d, daltonismo.
  const MA = ['DD', 'Dd', 'dd'], PA = ['D', 'd'], NM = ['ve bien', 'portadora', 'daltónica'], NP = ['ve bien', 'daltónico'];
  const equis = (K, x, y, a) => K.t(x, y, 'X', 'b') + K.c(x + 11, y - 12, 7, a === 'd' ? 'ff' : 'fo') + K.t(x + 11, y - 8, a, 's');
  const ye = (K, x, y) => K.t(x, y, 'Y', 'b tm');
  SIM.modelos['herencia-ligada'] = {
    alto: 196, v: { m: 1, p: 0 },
    mandos: { m: { min: 0, max: 2, paso: 1, et: 'Madre', rot: v => NM[v.m] }, p: { min: 0, max: 1, paso: 1, et: 'Padre', rot: v => NP[v.p] } },
    calc(v0) {
      const v = ent(v0), hijas = [...MA[v.m]].map(x => (x + PA[v.p] === 'dD' ? 'Dd' : x + PA[v.p])), hijos = [...MA[v.m]];
      return { hijas, hijos, hijasDal: hijas.filter(g => g === 'dd').length, hijasPort: hijas.filter(g => g === 'Dd').length, hijosDal: hijos.filter(g => g === 'd').length };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.t(96, 14, 'madre', 's tm') + equis(K, 80, 44, MA[v.m][0]) + equis(K, 112, 44, MA[v.m][1]) + K.t(244, 14, 'padre', 's tm') + equis(K, 228, 44, PA[v.p]) + ye(K, 260, 44);
      h += K.l(20, 62, 320, 62, 'lm d') + K.t(88, 80, 'hijas', 's tm') + K.t(252, 80, 'hijos', 's tm');
      c.hijas.forEach((g, i) => { const x = 50 + i * 76, mal = g === 'dd', por = g === 'Dd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : por ? 'fg' : 'fc', 9) + equis(K, x - 14, 128, g[0]) + equis(K, x + 12, 128, g[1]) + K.t(x, 162, mal ? 'daltónica' : por ? 'portadora' : 've bien', 's'); });
      c.hijos.forEach((g, i) => { const x = 214 + i * 76, mal = g === 'd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : 'fc', 9) + equis(K, x - 14, 128, g) + ye(K, x + 14, 128) + K.t(x, 162, mal ? 'daltónico' : 've bien', 's'); });
      return h;
    },
    lee: (v, c) => `hijas daltónicas $\\tfrac{${c.hijasDal}}{2}$ · hijas portadoras $\\tfrac{${c.hijasPort}}{2}$ · hijos daltónicos $\\tfrac{${c.hijosDal}}{2}$`,
    dice: (v, c) => (c.hijasDal ? `Hay hijas daltónicas: recibieron una d de la madre y otra del padre.` : c.hijosDal === 2 ? 'Todos los hijos varones salen daltónicos: la madre solo tiene X con d.'
      : c.hijosDal === 1 ? 'La mitad de los hijos varones sale daltónica: depende de cuál X les dé la madre.' : c.hijasPort ? 'Nadie es daltónico, pero las hijas quedan portadoras por el X del padre.' : 'Nadie recibe una d: ni hijas ni hijos son daltónicos.'),
  };

  // Mitosis y meiosis lado a lado: cuántas células hay y cuántos cromosomas lleva cada una en cada etapa.
  const ETAPA = ['inicio', 'copia del ADN', '1.ª división', 'final'];
  SIM.modelos['herencia-divide'] = {
    alto: 172, v: { n: 4, e: 0 },
    mandos: { n: { min: 2, max: 8, paso: 2, et: 'Cromosomas de la célula inicial' }, e: { min: 0, max: 3, paso: 1, et: 'Etapa', rot: v => ETAPA[v.e] } },
    calc(v0) {
      const v = ent(v0);
      return { mit: { cel: v.e < 2 ? 1 : 2, crom: v.n, dup: v.e === 1 }, mei: { cel: v.e < 2 ? 1 : v.e === 2 ? 2 : 4, crom: v.e < 2 ? v.n : v.n / 2, dup: v.e === 1 || v.e === 2 } };
    },
    dib(v, K, c) {
      const lado = (cx, nombre, q) => {
        const r = q.cel === 1 ? 34 : q.cel === 2 ? 26 : 17, sep = q.cel === 2 ? 60 : 39;
        let h = K.t(cx, 16, nombre, 's tm');
        for (let i = 0; i < q.cel; i++) h += nucleoCon(K, cx + (i - (q.cel - 1) / 2) * sep, 76, r, q.crom, q.dup, true);
        return h + K.t(cx, 136, `${q.cel} ${q.cel === 1 ? 'célula' : 'células'}`, 's') + K.t(cx, 156, `${q.crom} cromosomas${q.cel > 1 ? ' c/u' : ''}${q.dup ? ', dobles' : ''}`, 's ta');
      };
      return lado(86, 'mitosis', c.mit) + K.l(170, 8, 170, 164, 'lm d') + lado(254, 'meiosis', c.mei);
    },
    lee: (v, c) => `mitosis: $${c.mit.cel}$ de $${c.mit.crom}$ · meiosis: $${c.mei.cel}$ de $${c.mei.crom}$`,
    dice: (v, c) => (v.e === 0 ? `Las dos empiezan igual: una célula con ${v.n} cromosomas.` : v.e === 1 ? 'Las dos copian su ADN: cada cromosoma queda doble, en forma de X.'
      : v.e === 2 ? `La mitosis ya terminó: 2 células de ${v.n}. La meiosis separó los pares: 2 de ${v.n / 2}.` : `Mitosis: 2 células de ${v.n}. Meiosis: 4 gametos de ${v.n / 2}, la mitad.`),
  };

  // Una población de 20 saltamontes, 4 pardos y 16 verdes, que cambia por generaciones según el pasto y las aves.
  const SITIO = Array.from({ length: 20 }, (_, i) => [34 + (i % 5) * 42 + ((i * 7) % 3) * 5, 28 + Math.floor(i / 5) * 28 + ((i * 5) % 4) * 3]);
  SIM.modelos['herencia-poblacion'] = {
    alto: 160, v: { f: 0, d: 0, g: 0 },
    mandos: { f: { min: 0, max: 1, paso: 1, et: 'Pasto', rot: v => (v.f ? 'seco, pardo' : 'verde') }, d: { min: 0, max: 1, paso: 1, et: 'Aves que cazan', rot: v => (v.d ? 'hay' : 'no hay') }, g: { min: 0, max: 6, paso: 1, et: 'Generaciones' } },
    calc(v0) {
      const v = ent(v0);
      let p = 0.2;
      for (let i = 0; i < v.g; i++) if (v.d) p = v.f ? 2 * p / (2 * p + 1 - p) : p / (p + 2 * (1 - p));
      const par = Math.round(20 * p);
      return { par, ver: 20 - par, pct: Math.round(par * 5) };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.r(10, 10, 226, 122, v.f ? 'fg' : 'fo', 12);
      SITIO.forEach(([x, y], i) => { h += salta(K, x, y, (i * 7) % 20 < c.par ? 'fg' : 'fo', 0.85); });
      if (v.d) h += ave(K, 196, 26);
      return h + K.t(124, 150, `generación ${v.g} · pasto ${v.f ? 'seco' : 'verde'}`, 's tm') + VV.num(290, 50, c.par, '', 'tg') + K.t(290, 68, 'pardos', 's tm') + VV.num(290, 108, c.ver, '', 'to') + K.t(290, 126, 'verdes', 's tm');
    },
    lee: (v, c) => `pardos $\\tfrac{${c.par}}{20} = ${c.pct}\\,\\%$ · verdes $\\tfrac{${c.ver}}{20} = ${100 - c.pct}\\,\\%$`,
    dice: (v, c) => (!v.d ? 'Sin aves ningún color tiene ventaja: la proporción se queda como estaba.' : !v.g ? 'Hay aves, pero todavía no ha pasado ninguna generación.'
      : v.f ? `En pasto seco el pardo se esconde mejor: ya son ${c.par} de 20.` : `En pasto verde el pardo se ve más: quedan ${c.par} de 20.`),
  };

  // ------------------------------------------------------------------------------------------------- escenas, lección 1
  // De la persona al gen: cinco pasos de acercamiento.
  const zoom = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(34, 46, 9, 'fa') + K.r(22, 58, 24, 34, 'fa', 9) + K.t(34, 116, 'tú', 's'));
    h += K.f(k - 1, K.ar(54, 66, 76, 66, 'lm') + K.c(104, 66, 24, 'fc') + aro(104, 66, 24, 24, 'lm') + K.c(104, 66, 9, 'fv') + K.t(104, 116, 'célula', 's'));
    h += K.f(k - 2, K.ar(132, 66, 150, 66, 'lm') + K.c(176, 66, 22, 'fv') + via('M164 62 C170 50 176 78 182 64 C186 56 190 70 188 74', 'xl la') + K.t(176, 116, 'núcleo', 's'));
    h += K.f(k - 3, K.ar(202, 66, 220, 66, 'lm') + doble(K, 244, 66, 40, 'la') + K.t(244, 116, 'cromosoma', 's'));
    h += K.f(k - 4, K.ar(262, 66, 278, 66, 'lm') + K.l(294, 44, 294, 88, 'lm') + K.l(318, 44, 318, 88, 'lm') + [48, 56, 64, 72, 80].map((y, i) => K.l(294, y, 318, y, i === 1 || i === 2 ? 'lf gr' : 'lm')).join('') + K.t(306, 116, 'gen', 's tf'));
    return h + pie(v, K, 150);
  };
  // La receta del pigmento: C funciona, c está dañada. Tres plantas de tomate.
  const tarjetas = (K, x, y, g) => [...g].map((a, i) => K.r(x - 24 + i * 26, y, 22, 26, a === 'C' ? 'fo' : 'fc', 5) + K.t(x - 13 + i * 26, y + 18, a, a === 'C' ? '' : 'tm')).join('');
  const receta = (v, K) => [['CC', 60], ['Cc', 170], ['cc', 280]].map(([g, x], i) => K.f((v.k || 0) - i, tomate(K, x, 50, 24, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, x, 86, g) + K.t(x, 132, g === 'cc' ? 'amarillo' : 'rojo', 's'))).join('') + pie(v, K, 158);
  const unaMata = (v, K) => { const g = ['CC', 'Cc', 'cc'][Math.round(v.n)]; return tomate(K, 110, 60, 34, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, 230, 34, g) + K.t(230, 82, `genotipo: ${g}`, 's') + K.t(230, 102, `recetas buenas: ${2 - Math.round(v.n)}`, 's tm') + K.t(110, 122, g === 'cc' ? 'amarillo' : 'rojo', 'ta'); };
  // Tres pares de cromosomas con sus alelos: homocigotos y heterocigoto.
  const pares = (v, K) => [['CC', 60, 'a', 'homocigoto', 'dominante'], ['cc', 280, 'b', 'homocigoto', 'recesivo'], ['Cc', 170, 'c', 'heterocigoto', 'un alelo de cada uno']].map(([g, x, f, n1, n2]) => K.f(v[f],
    [...g].map((a, i) => { const cx = x - 12 + i * 24; return baston(K, cx, 60, 62, 'fc') + aro(cx, 60, 3, 31, 'lm') + K.r(cx - 5, 50, 10, 14, a === 'C' ? 'fF' : 'fG', 3) + K.t(cx, 108, a, 'b'); }).join('') + K.t(x, 130, n1, 's') + K.t(x, 146, n2, 's tm'))).join('') + pie(v, K, 172);
  // El cuadro de Punnett que se arma paso a paso: maíz morado (P) o amarillo (pp).
  const arma = (g1, g2) => (v, K) => {
    const k = v.k || 0, x0 = 122, y0 = 58, w = 62, hh = 46, orden = (a, b) => (a < b ? a + b : b + a);
    let h = K.f(k, K.t(170, 20, `${g1} × ${g2}`, 'b'));
    h += K.f(k - 1, [...g1].map((a, j) => K.c(x0 + (j + 0.5) * w, y0 - 16, 11, 'fa') + K.t(x0 + (j + 0.5) * w, y0 - 11, a, '')).join(''));
    h += K.f(k - 2, [...g2].map((a, i) => K.c(x0 - 18, y0 + (i + 0.5) * hh, 11, 'fg') + K.t(x0 - 18, y0 + (i + 0.5) * hh + 5, a, '')).join(''));
    [...g2].forEach((b, i) => [...g1].forEach((a, j) => { const g = orden(a, b), mor = g.includes('P'); h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, k >= 4 ? (mor ? 'fv' : 'fG') : 'fn', 8) + K.f(k - 3, K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b')); }));
    return h + pie(v, K, 174);
  };
  // Dos plantas, roja y blanca, y su hija rosada.
  const rosadas = (v, K) => K.f(v.k, flor(K, 90, 36, 'fF', 1.2) + K.t(90, 96, 'RR · roja', 's') + flor(K, 250, 36, 'fc', 1.2) + K.t(250, 96, 'BB · blanca', 's') + K.t(170, 50, '×', 'b tm'))
    + K.f((v.k || 0) - 1, K.ar(110, 104, 150, 124, 'lm') + K.ar(230, 104, 190, 124, 'lm') + flor(K, 170, 136, 'ff', 1.2) + K.t(170, 196, 'RB · rosada', 's tf')) + pie(v, K, 216);
  // Glóbulos rojos con sus marcas: grupos A, B, AB y O.
  const globulo = (K, x, y, a, b) => {
    let h = K.c(x, y, 26, 'fF') + aro(x, y, 26, 26, 'lm') + el(x, y, 12, 9, 'ff');
    [30, 150, 270].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (a) h += K.p([[px, py - 6], [px - 5, py + 4], [px + 5, py + 4]], 'fA'); });
    [90, 210, 330].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (b) h += K.r(px - 4.5, py - 4.5, 9, 9, 'fG', 2); });
    return h;
  };
  const sangre = (v, K) => [['grupo A', 1, 0], ['grupo B', 0, 1], ['grupo AB', 1, 1], ['grupo O', 0, 0]].map(([n, a, b], i) => K.f((v.k || 0) - i, globulo(K, 46 + i * 83, 58, a, b) + K.t(46 + i * 83, 118, n, 's'))).join('')
    + K.p([[30, 138], [25, 148], [35, 148]], 'fA') + K.t(42, 148, 'marca A', 's tm', 'start') + K.r(196, 139, 9, 9, 'fG', 2) + K.t(212, 148, 'marca B', 's tm', 'start') + pie(v, K, 174);
  // Los cromosomas sexuales: la madre da X; el padre, X o Y.
  const sexo = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(46, 10, 96, 46, 'fa', 10) + K.t(94, 28, 'madre', 's') + K.t(94, 48, 'X X', 'b') + K.r(198, 10, 96, 46, 'fg', 10) + K.t(246, 28, 'padre', 's') + K.t(246, 48, 'X Y', 'b'));
    h += K.f(k - 1, K.ar(78, 58, 68, 82, 'lm') + K.ar(110, 58, 120, 82, 'lm') + K.c(64, 98, 14, 'fa') + K.t(64, 104, 'X', '') + K.c(124, 98, 14, 'fa') + K.t(124, 104, 'X', '') + K.t(94, 128, 'óvulos', 's tm'));
    h += K.f(k - 2, K.ar(230, 58, 220, 82, 'lm') + K.ar(262, 58, 272, 82, 'lm') + K.c(216, 98, 14, 'fg') + K.t(216, 104, 'X', '') + K.c(276, 98, 14, 'fg') + K.t(276, 104, 'Y', '') + K.t(246, 128, 'espermatozoides', 's tm'));
    h += K.f(k - 3, K.r(60, 142, 100, 40, 'fc', 10) + K.t(110, 160, 'X + X', '') + K.t(110, 176, 'niña', 's ta'));
    h += K.f(k - 4, K.r(180, 142, 100, 40, 'fc', 10) + K.t(230, 160, 'X + Y', '') + K.t(230, 176, 'niño', 's tg'));
    return h + pie(v, K, 202);
  };
  // El gen de ver colores va en el X: portadora, daltónico y daltónica.
  const ligada = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, equis(K, 40, 38, 'D') + K.t(66, 34, 'X: lleva el gen de ver colores', 's', 'start')) + K.f(k - 1, ye(K, 40, 70) + K.t(66, 66, 'Y: no tiene ese gen', 's tm', 'start'));
    h += K.f(k - 2, K.r(14, 88, 100, 84, 'fg', 10) + equis(K, 46, 128, 'D') + equis(K, 76, 128, 'd') + K.t(64, 150, 'mujer', 's tm') + K.t(64, 166, 'portadora', 's'));
    h += K.f(k - 3, K.r(120, 88, 100, 84, 'ff', 10) + equis(K, 152, 128, 'd') + ye(K, 186, 128) + K.t(170, 150, 'hombre', 's tm') + K.t(170, 166, 'daltónico', 's'));
    h += K.f(k - 4, K.r(226, 88, 100, 84, 'ff', 10) + equis(K, 258, 128, 'd') + equis(K, 288, 128, 'd') + K.t(276, 150, 'mujer', 's tm') + K.t(276, 166, 'daltónica', 's'));
    return h + pie(v, K, 190);
  };
  const gente = (K, x, y, n, raro) => Array.from({ length: n }, (_, i) => K.c(x - (n - 1) * 7 + i * 14, y, 5.5, i === raro ? 'fF' : 'fc')).join('');
  const errores1 = casos([
    ['dominante = más común', 'puede ser muy raro', (K, x, y) => gente(K, x, y, 9, 4) + K.t(x, y + 22, 'seis dedos: 1 entre miles', 's tm')],
    ['el hijo sale igual', 'Aa × Aa puede dar aa', (K, x, y) => tomate(K, x - 46, y, 11, 'fF') + tomate(K, x - 18, y, 11, 'fF') + K.ar(x, y, x + 22, y, 'lm') + tomate(K, x + 42, y, 11, 'fG')],
    ['de 4 hijos, 1 exacto', 'es probabilidad, no cuota', (K, x, y) => [0, 1, 2, 3].map(i => tomate(K, x - 39 + i * 26, y, 10, 'fF')).join('')],
    ['papá da el X al hijo', 'al hijo le da el Y', (K, x, y) => K.t(x - 40, y + 6, 'X Y', 'b') + K.ar(x - 14, y, x + 14, y, 'lg') + K.c(x + 34, y, 15, 'fg') + K.t(x + 34, y + 6, 'Y', 'b')],
  ]);

  // ================================================================================================== 1 · genes y cruces
  xpDetalla('icf-cn-herencia-1', {
    antes: [
      ['Desde cero: del ADN al gen',
        xpMira('dibujo', 'Te pareces a tus padres porque heredaste sus **instrucciones**. Vamos a buscarlas, de lo grande a lo pequeño.', { dib: zoom, v: { k: 1, t: '' }, alto: 162 }, [
          ['En «Célula y Organismos» viste que el ADN guarda las instrucciones del cuerpo.', { k: 2 }],
          ['Casi todas tus células tienen un núcleo, y ahí adentro está el ADN.', { k: 3 }],
          ['El ADN es larguísimo: va enrollado en paquetes llamados cromosomas.', { k: 4 }],
          ['Un gen es un trozo de ese ADN con la instrucción para un rasgo.', { k: 5 }],
          ['Tienes 46 cromosomas: 23 vinieron de tu madre y 23 de tu padre.', { t: '46 = 23 + 23' }],
          ['Por eso de cada gen tienes dos copias: una de cada progenitor.', { t: 'dos copias de cada gen' }],
        ], 'Célula, núcleo, cromosoma, gen: de cada gen tienes dos copias, una de la madre y otra del padre.'),
        xpHaz('fichas', 'Ordena del más **grande** al más **pequeño**.', { slots: fila('el más grande', 'en medio', 'el más pequeño'), fichas: ['gen', 'núcleo', 'cromosoma', 'tejido'], meta: ['núcleo', 'cromosoma', 'gen'], alto: 96, pista: 'El gen es un trozo de ADN, y el ADN va enrollado dentro de algo que está en el núcleo.' }, 'El núcleo guarda los cromosomas y cada cromosoma lleva muchos genes.')],
    ],
    luego: {
      'Desde cero: qué se hereda': [['Dominante y recesivo: cuál se nota',
        xpMira('dibujo', 'Un mismo gen puede venir en **versiones** distintas, los alelos. ¿Cuál de las dos se nota?', { dib: receta, v: { k: 0, t: '' }, alto: 170 }, [
          ['Imagina que el gen del color del tomate es una receta para fabricar pigmento rojo.', { k: 1 }],
          ['El alelo C es la receta que funciona. El alelo c está dañado: no fabrica nada.', { t: 'C: funciona · c: no funciona' }],
          ['Con una sola receta buena alcanza: la mata Cc también da tomates rojos.', { k: 2, t: '' }],
          ['Solo la mata cc, sin ninguna receta buena, da tomates amarillos.', { k: 3 }],
          ['Dominante es el alelo que se nota con una sola copia. Recesivo, el que necesita dos.', { t: 'dominante: basta una copia' }],
          ['Dominante no significa más común: un alelo dominante puede ser muy raro.', { t: 'dominante no es «el más frecuente»' }],
        ], 'Dominante: se nota con una copia. Recesivo: solo se nota con dos. Dominante no es «más común».'),
        xpHaz('dibujo', 'Cambia cuántos alelos **c** tiene la mata hasta que el tomate salga **amarillo**.', { dib: unaMata, v: { n: 0 }, metas: { n: 2 }, alto: 190,
          manijas: [{ k: 'n', min: 0, max: 2, paso: 1, et: 'alelos c, la receta dañada', rot: v => ['CC', 'Cc', 'cc'][Math.round(v.n)] }], pista: 'Mientras quede una receta buena, el pigmento rojo se sigue fabricando.' }, 'El rasgo recesivo solo aparece cuando los dos alelos son recesivos: cc.')]],
      'Dos alelos': [['Homocigoto y heterocigoto',
        xpMira('dibujo', 'Dos palabras largas que solo dicen si los dos alelos son **iguales** o **distintos**.', { dib: pares, v: { a: 0, b: 0, c: 0, t: '' }, alto: 184 }, [
          ['Cada cromosoma del par lleva su copia del gen: son los dos alelos.', { a: 1 }],
          ['Si los dos alelos son iguales, el individuo es homocigoto. Homo significa igual.', { t: 'CC: dos iguales' }],
          ['También es homocigoto el que tiene dos recesivos: cc.', { b: 1, t: '' }],
          ['Si los alelos son distintos, es heterocigoto. Hetero significa diferente.', { c: 1 }],
          ['El heterocigoto muestra el rasgo dominante, pero guarda escondido el recesivo.', { t: 'Cc: se ve rojo y guarda una c' }],
          ['Las letras son el genotipo. Lo que se ve, como el color, es el fenotipo.', { t: 'genotipo: letras · fenotipo: aspecto' }],
        ], 'Homocigoto: dos alelos iguales (CC o cc). Heterocigoto: dos distintos (Cc).'),
        xpHaz('casillas', 'Un gen tiene los alelos **G** y **g**. Pon el genotipo que corresponde a cada nombre.', { filas: [{ tex: 'Homocigoto dominante', r: 'GG' }, { tex: 'Heterocigoto', r: 'Gg' }, { tex: 'Homocigoto recesivo', r: 'gg' }], fichas: ['Gg', 'gg', 'GG', 'G', 'g'], pista: 'Homo es «igual» y hetero es «diferente». La mayúscula es el alelo dominante.' }, 'GG y gg son homocigotos; Gg es heterocigoto.')]],
      'Lo que se espera': [['Ni dominante ni recesivo: mezcla y codominancia',
        xpMira('dibujo', 'No siempre un alelo tapa al otro. A veces el heterocigoto sale con un aspecto **intermedio**.', { dib: rosadas, v: { k: 0, t: '' }, alto: 226 }, [
          ['En la flor boca de dragón, una planta roja se cruza con una blanca.', { k: 1 }],
          ['La roja es RR y la blanca es BB: cada una solo puede dar un tipo de alelo.', { t: 'RR × BB' }],
          ['Todas las hijas son RB y salen rosadas: un color a medio camino.', { k: 2, t: '' }],
          ['Se llama dominancia incompleta: ningún alelo domina y el heterocigoto queda intermedio.', { t: 'dominancia incompleta' }],
          ['Aquí cada genotipo tiene su propio aspecto: el rosado delata al heterocigoto.', { t: 'RR roja · RB rosada · BB blanca' }],
        ], 'Dominancia incompleta: el heterocigoto muestra un rasgo intermedio, como la flor rosada.'),
        simHaz('herencia-flores', 'Cruza dos plantas para que entre las hijas salgan flores de los **tres colores**.', { v: { a: 0, b: 2 }, hasta: c => c.colores === 3, sol: { a: 1, b: 1 },
          predice: { q: 'Si cruzas dos plantas rosadas, RB × RB, las hijas…', ops: ['salen de tres colores', 'salen todas rosadas', 'salen rojas y blancas'], bien: 0, porque: 'Cada rosada puede dar R o B: se esperan 1 roja, 2 rosadas y 1 blanca.' } },
          'Dos rosadas dan 1 roja, 2 rosadas y 1 blanca: proporción 1 : 2 : 1.'),
        xpMira('dibujo', 'Otro caso: los dos alelos se muestran **completos a la vez**. Pasa con los grupos de sangre.', { dib: sangre, v: { k: 0, t: '' }, alto: 186 }, [
          ['Los glóbulos rojos de la sangre pueden llevar marcas en su superficie.', { k: 1 }],
          ['El alelo A pone la marca A. El alelo B pone la marca B.', { k: 2 }],
          ['Quien hereda A de un progenitor y B del otro tiene las dos marcas: grupo AB.', { k: 3 }],
          ['Eso es codominancia: los dos alelos se muestran completos, sin mezclarse.', { t: 'codominancia: se ven los dos' }],
          ['El alelo O no pone ninguna marca y es recesivo: solo se nota en quien es OO.', { k: 4, t: '' }],
          ['Por eso AO es grupo A, BO es grupo B y solo OO es grupo O.', { t: 'AO → A · BO → B · OO → O' }],
        ], 'Codominancia: se expresan los dos alelos a la vez, como en el grupo de sangre AB.'),
        xpHaz('casillas', 'Pon el **grupo de sangre** de una persona con cada pareja de alelos.', { filas: [{ tex: 'Alelos A y B', r: 'AB' }, { tex: 'Alelos B y O', r: 'B' }, { tex: 'Alelos O y O', r: 'O' }], fichas: ['B', 'O', 'AB', 'A', 'BO'], pista: 'A y B se muestran siempre. O es recesivo: solo se nota cuando no hay nada más.' }, 'A con B da AB; B con O da B; solo O con O da O.')],
      ['Cromosomas sexuales: XX y XY',
        xpMira('dibujo', 'Un par de cromosomas es especial: decide si nace una **niña** o un **niño**.', { dib: sexo, v: { k: 0, t: '' }, alto: 212 }, [
          ['De los 23 pares de cromosomas, uno decide el sexo: los cromosomas sexuales.', { k: 1 }],
          ['Las mujeres tienen dos cromosomas X. Los hombres, un X y un Y, más pequeño.', { t: 'mujer: XX · hombre: XY' }],
          ['La madre solo tiene X: todos sus óvulos llevan un X.', { k: 2, t: '' }],
          ['El padre reparte: la mitad de sus espermatozoides lleva X y la otra mitad, Y.', { k: 3 }],
          ['Si el espermatozoide trae X, nace una niña. Si trae Y, nace un niño.', { k: 5 }],
          ['Conclusión: el X de todo varón viene de su madre; el padre le dio el Y.', { t: 'varón: X de mamá, Y de papá' }],
        ], 'Mujer XX, hombre XY. El varón recibe siempre el X de la madre y el Y del padre.'),
        xpHaz('fichas', 'Nació un **niño**. ¿Qué cromosoma sexual le dio cada progenitor?', { slots: fila('de la madre', 'del padre'), fichas: ['Y', 'X', 'XX', 'XY'], meta: ['X', 'Y'], alto: 96, pista: 'La madre no tiene Y para dar. Y cada progenitor entrega uno solo.' }, 'La madre le dio un X y el padre el Y: por eso es XY.')],
      ['Herencia ligada al X: la portadora',
        xpMira('dibujo', 'Algunos genes viajan en el cromosoma **X**. Por eso ciertos rasgos se ven más en hombres.', { dib: ligada, v: { k: 0, t: '' }, alto: 200 }, [
          ['Un gen que sirve para distinguir colores está en el cromosoma X.', { k: 1 }],
          ['El Y es pequeño y no tiene ese gen. Eso cambia las cuentas entre hombres y mujeres.', { k: 2 }],
          ['El alelo d, recesivo, causa daltonismo: confundir el rojo con el verde.', { t: 'D: ve bien · d: daltonismo' }],
          ['Una mujer con un D y un d ve bien, pero lleva el alelo escondido: es portadora.', { k: 3, t: '' }],
          ['Un hombre tiene un solo X. Si trae d, no hay otro alelo que lo tape: es daltónico.', { k: 4 }],
          ['Una mujer solo es daltónica si sus dos X traen d. Por eso es menos común en ellas.', { k: 5 }],
        ], 'Portadora: mujer sana con un alelo recesivo en un X. Al hombre le basta un X con d.'),
        simMira('herencia-ligada', 'Paso a paso: madre **portadora** y padre que ve bien. Mira a las hijas y a los hijos por separado.', { m: 0, p: 0 }, [
          ['Empieza con una madre sin ningún d y un padre que ve bien: nadie es daltónico.', {}],
          ['Ahora la madre es portadora: tiene un X con D y otro con d.', { m: 1 }],
          ['Cada hija recibe el X del padre, que trae D. Ninguna hija es daltónica.', {}],
          ['Cada hijo recibe el Y del padre y un X de la madre: la mitad sale daltónica.', {}],
          ['Padre daltónico y madre sin d: él pasa su X solo a las hijas, que quedan portadoras.', { m: 0, p: 1 }],
          ['Ese padre no le pasa el daltonismo a ningún hijo varón: a ellos les da el Y.', {}],
        ], 'En lo ligado al X, el hijo varón depende solo del X de la madre.'),
        simHaz('herencia-ligada', 'Elige una madre y un padre para que pueda nacer una **hija daltónica**.', { v: { m: 0, p: 0 }, hasta: c => c.hijasDal >= 1, sol: { m: 1, p: 1 },
          predice: { q: 'Para que una hija sea daltónica, el alelo d le debe llegar…', ops: ['de los dos progenitores', 'solo de la madre', 'solo del padre'], bien: 0, porque: 'La hija necesita d en sus dos X: uno se lo da la madre y el otro, el padre.' } },
          'Una hija daltónica necesita un padre daltónico y una madre al menos portadora.')]],
      'Más difícil: el cruce de prueba': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro ideas equivocadas sobre la herencia, cada una frente a **lo que de verdad pasa**.', { dib: errores1, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: el rasgo dominante es el que más gente tiene. No: tener seis dedos es dominante y rarísimo.', { k: 1 }],
          ['Creencia: dos padres con el rasgo dominante no tienen hijos recesivos. Sí pueden, si ambos son Aa.', { k: 2 }],
          ['Creencia: si se espera 1 de cada 4, en cuatro hijos sale uno exacto. No: es una probabilidad.', { k: 3 }],
          ['Creencia: un padre daltónico se lo pasa a su hijo varón. No: al varón le entrega el Y.', { k: 4 }],
          ['Antes de marcar, pregúntate qué alelos tiene cada uno y cuál entrega.', { e: '¿qué alelos tiene? ¿cuál entrega?' }],
        ], 'Dominante no es frecuente, dos Aa pueden tener un aa y el padre da el Y al varón.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un alelo dominante puede ser poco común'], ['El padre le da su X al hijo varón'], ['Dos heterocigotos pueden tener un hijo recesivo'], ['El fenotipo son las letras del genotipo']], pista: 'Piensa en qué entrega cada progenitor y en qué significa «dominante».' }, 'Dominante no es común, y de Aa × Aa puede salir un aa.')]],
    },
    previo: {
      'El cuadro': [['Paso a paso: armar el cuadro',
        xpMira('dibujo', 'El **cuadro de Punnett** es una tabla para ver qué hijos pueden salir de un cruce. Se arma en orden.', { dib: arma('Pp', 'Pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['En este maíz, el alelo P da granos morados y es dominante. El amarillo es pp.', { k: 1 }],
          ['Cada progenitor entrega uno solo de sus dos alelos a cada hijo.', { k: 2 }],
          ['Arriba van los alelos que puede dar el primero; a la izquierda, los del segundo.', { k: 3 }],
          ['Cada casilla junta el alelo de su columna con el de su fila.', { k: 4 }],
          ['Tres casillas tienen al menos una P: granos morados. Una es pp: amarillo.', { k: 5, t: '3 morados : 1 amarillo' }],
          ['Es la proporción 3 a 1: tres cuartos dominantes y un cuarto recesivo.', { t: '3 : 1 → 75 % y 25 %' }],
        ], 'Heterocigoto por heterocigoto: 3 dominantes por cada recesivo.'),
        xpMira('dibujo', 'Otro cruce muy preguntado: un **heterocigoto** con un **homocigoto recesivo**.', { dib: arma('Pp', 'pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['Ahora se cruza un maíz Pp con uno amarillo, pp.', { k: 1 }],
          ['El primero puede dar P o p. El segundo solo tiene p para dar.', { k: 3 }],
          ['Se llena igual que antes: columna con fila.', { k: 4 }],
          ['Dos casillas quedan Pp, moradas, y dos quedan pp, amarillas.', { k: 5, t: '2 morados : 2 amarillos' }],
          ['Es la proporción 1 a 1: mitad y mitad.', { t: '1 : 1 → 50 % y 50 %' }],
        ], 'Heterocigoto por recesivo: mitad dominantes y mitad recesivos.'),
        simHaz('punnett', 'Elige dos progenitores para que **todos** los hijos salgan heterocigotos, Aa.', { v: { a: 1, b: 1 }, hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0, b: 2 } },
          'De AA × aa todos salen Aa: uno solo da A y el otro solo da a.')]],
    },
    practica: {
      'El cuadro': ['herencia-cuadro-reparar'],
      'Lo que se espera': ['herencia-cruce-conejos'],
      'Ni dominante ni recesivo: mezcla y codominancia': ['herencia-flores-rosadas'],
      'Herencia ligada al X: la portadora': ['herencia-daltonismo-familia'],
      'Más difícil: el cruce de prueba': ['herencia-prueba-acuario', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Dos alelos por gen, uno de cada progenitor: el cuadro dice qué hijos se esperan y en qué proporción.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 2
  const cuatroFormas = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, el(44, 50, 14, 8, 'fg') + aro(44, 50, 14, 8, 'lm') + K.ar(64, 50, 80, 50, 'lm') + el(98, 50, 12, 7, 'fg') + aro(98, 50, 12, 7, 'lm') + el(128, 50, 12, 7, 'fg') + aro(128, 50, 12, 7, 'lm') + K.t(88, 88, 'bipartición: bacteria', 's'));
    h += K.f(k - 1, K.c(244, 52, 17, 'fG') + aro(244, 52, 17, 17, 'lm') + K.c(264, 38, 9, 'fG') + aro(264, 38, 9, 9, 'lm') + K.t(252, 88, 'gemación: levadura', 's'));
    h += K.f(k - 2, K.l(48, 146, 48, 124, 'lo gr') + el(40, 122, 9, 5, 'fo') + el(57, 118, 9, 5, 'fo') + via('M48 146 C70 134 96 158 120 146', 'xl lo') + K.l(120, 146, 120, 132, 'lo gr') + el(114, 130, 6, 3.5, 'fo') + el(127, 128, 6, 3.5, 'fo')
      + K.l(20, 148, 150, 148, 'lm') + K.t(88, 176, 'estolón: fresa', 's'));
    h += K.f(k - 3, el(214, 138, 22, 7, 'fv') + aro(214, 138, 22, 7, 'lm') + K.l(214, 124, 214, 152, 'lf d') + K.ar(242, 138, 256, 138, 'lm') + el(284, 128, 16, 6, 'fv') + aro(284, 128, 16, 6, 'lm') + el(284, 148, 16, 6, 'fv') + aro(284, 148, 16, 6, 'lm')
      + K.t(252, 176, 'fragmentos: planaria', 's'));
    return h + pie(v, K, 200);
  };
  const colonia = (v, K) => { const n = 2 ** Math.round(v.t / 20); return Array.from({ length: n }, (_, i) => el(22 + (i % 16) * 19.6, 22 + Math.floor(i / 16) * 20, 7, 4, 'fg')).join('') + K.t(170, 124, `${n} ${n === 1 ? 'bacteria' : 'bacterias'}`, 'b ta'); };
  const esperma = (K, x, y) => el(x, y, 7, 4.5, 'fa') + via(`M${x - 7} ${y} C${x - 14} ${y - 7} ${x - 20} ${y + 7} ${x - 28} ${y}`, 'xl la');
  const fecunda = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(46, 60, 24, 'fg') + aro(46, 60, 24, 24, 'lm') + K.c(46, 60, 8, 'fG') + K.t(46, 106, 'óvulo', 's'));
    h += K.f(k - 1, esperma(K, 120, 60) + K.t(112, 106, 'espermatozoide', 's'));
    h += K.f(k - 2, K.ar(132, 60, 160, 60, 'lm') + K.t(146, 46, 'se unen', 's tm'));
    h += K.f(k - 3, K.c(190, 60, 24, 'fg') + aro(190, 60, 24, 24, 'lm') + K.c(184, 60, 7, 'fG') + K.c(197, 60, 6, 'fA') + K.t(190, 106, 'cigoto', 's ta'));
    h += K.f(k - 4, K.ar(220, 60, 244, 60, 'lm') + [[-10, -10], [10, -10], [-10, 10], [10, 10], [0, 0]].map(([dx, dy]) => K.c(282 + dx, 60 + dy, 11, 'fg') + aro(282 + dx, 60 + dy, 11, 11, 'lm')).join('') + K.t(282, 106, 'embrión', 's'));
    return h + pie(v, K, 136);
  };
  const bola = (K, x, y, n, cls) => K.c(x, y, 19, cls) + K.t(x, y + 5, n, '');
  const mitad = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, bola(K, 50, 44, 24, 'fa') + K.t(84, 49, '+', 'b tm') + bola(K, 118, 44, 24, 'fg') + K.t(66, 82, 'si llevaran todo', 's tm'));
    h += K.f(k - 1, K.ar(142, 44, 170, 44, 'lm') + bola(K, 196, 44, 48, 'ff') + K.ar(220, 44, 248, 44, 'lm') + bola(K, 274, 44, 96, 'ff') + K.t(236, 82, 'se duplica cada vez', 's tf'));
    h += K.f(k - 2, bola(K, 50, 128, 12, 'fa') + K.t(84, 133, '+', 'b tm') + bola(K, 118, 128, 12, 'fg') + K.t(84, 166, 'gametos: la mitad', 's tm'));
    h += K.f(k - 3, K.ar(142, 128, 170, 128, 'lm') + bola(K, 196, 128, 24, 'fo') + K.t(240, 166, 'cigoto: completo', 's to'));
    return h + pie(v, K, 192);
  };
  const rana = (v, K) => { const g = Math.round(v.g); return K.c(70, 62, 30, 'fg') + aro(70, 62, 30, 30, 'lm') + K.t(70, 68, g, 'b') + K.t(70, 112, 'óvulo', 's') + K.t(124, 68, '+', 'b tm') + esperma(K, 176, 44) + K.t(166, 76, g, 'b') + K.t(166, 112, 'espermatozoide', 's')
    + K.ar(216, 62, 240, 62, 'lm') + K.c(282, 62, 30, 'fo') + aro(282, 62, 30, 30, 'lm') + K.t(282, 68, 2 * g, 'b') + K.t(282, 112, 'cigoto', 's') + K.t(170, 138, 'la rana necesita 26', 's tm'); };
  // Mitosis o meiosis en cuatro cuadros, con una célula de 6 cromosomas.
  const etapas = tipo => (v, K) => {
    const mei = tipo === 'mei', xs = [46, 128, 212, 294], nom = mei ? ['1 · inicio', '2 · copia', '3 · pares', '4 · gametos'] : ['1 · inicio', '2 · copia', '3 · separa', '4 · dos hijas'];
    const cuenta = mei ? ['6', '6 dobles', '3 dobles c/u', '3 cada una'] : ['6', '6 dobles', '6 dobles', '6 cada una'];
    const cel = [
      x => nucleoCon(K, x, 62, 32, 6, false, true),
      x => nucleoCon(K, x, 62, 32, 6, true, true),
      x => (mei ? nucleoCon(K, x, 40, 19, 3, true, false) + nucleoCon(K, x, 84, 19, 3, true, false) : nucleoCon(K, x, 62, 32, 6, true, true) + K.l(x - 32, 62, x + 32, 62, 'lf d') + K.ar(x, 50, x, 34, 'lf') + K.ar(x, 74, x, 90, 'lf')),
      x => (mei ? [[-17, 42], [17, 42], [-17, 82], [17, 82]].map(([dx, y]) => nucleoCon(K, x + dx, y, 15, 3, false, false)).join('') : nucleoCon(K, x, 40, 19, 6, false, true) + nucleoCon(K, x, 84, 19, 6, false, true)),
    ];
    return xs.map((x, i) => K.f((v.k || 0) - i, cel[i](x) + K.t(x, 122, nom[i], 's') + K.t(x, 138, cuenta[i], 's ta') + (i ? K.ar(x - 48, 62, x - 38, 62, 'lm') : ''))).join('') + pie(v, K, 164);
  };
  const baraja = (v, K) => {
    const k = v.k || 0, g = (x, largo, corto) => K.c(x, 122, 22, 'fc') + aro(x, 122, 22, 22, 'lm') + baston(K, x - 6, 122, 26, largo) + baston(K, x + 7, 124, 14, corto);
    let h = K.f(k, K.c(170, 44, 30, 'fc') + aro(170, 44, 30, 30, 'lm') + baston(K, 152, 44, 30, 'fA') + baston(K, 162, 44, 30, 'fG') + baston(K, 178, 46, 16, 'fA') + baston(K, 188, 46, 16, 'fG') + K.t(248, 40, 'azul: de la madre', 's ta') + K.t(250, 58, 'dorado: del padre', 's tg'));
    h += K.f(k - 1, g(50, 'fA', 'fA') + g(130, 'fA', 'fG') + g(210, 'fG', 'fA') + g(290, 'fG', 'fG') + [50, 130, 210, 290].map(x => K.ar(170 + (x - 170) * 0.2, 78, 170 + (x - 170) * 0.8, 96, 'lm')).join(''));
    return h + pie(v, K, 172);
  };
  const combos = (v, K) => { const p = Math.round(v.p); return Array.from({ length: p }, (_, i) => baston(K, 170 + (i - (p - 1) / 2) * 34 - 6, 40, 34, 'fA') + baston(K, 170 + (i - (p - 1) / 2) * 34 + 6, 40, 34, 'fG')).join('')
    + K.t(170, 86, Array(p).fill(2).join(' × '), 's tm') + K.t(170, 118, `${2 ** p} gametos distintos`, 'b ta'); };
  const mata = (K, x, alto) => K.r(x - 11, 96, 22, 18, 'fg', 3) + K.l(x, 96, x, 96 - alto, 'lo gr') + el(x - 6, 96 - alto * 0.6, 6, 3, 'fo') + el(x + 6, 96 - alto * 0.85, 6, 3, 'fo');
  const experimento = (v, K) => {
    const k = v.k || 0, medido = k >= 4;
    let h = K.f(k, K.t(86, 18, 'grupo 1', 's tm') + K.t(254, 18, 'grupo 2', 's tm') + [50, 86, 122].map(x => mata(K, x, medido ? 30 : 18)).join('') + [218, 254, 290].map(x => mata(K, x, medido ? 52 : 18)).join('') + K.l(170, 10, 170, 150, 'lm d'));
    h += K.f(k - 1, K.r(204, 122, 100, 22, 'ff', 8) + K.t(254, 138, 'con abono', 's'));
    h += K.f(k - 2, K.r(36, 122, 100, 22, 'fc', 8) + K.t(86, 138, 'sin abono: control', 's'));
    h += K.f(k - 3, K.l(316, 44, 316, 96, 'la') + K.l(311, 44, 321, 44, 'la') + K.l(311, 96, 321, 96, 'la') + K.t(86, 54, 'altura: 30 cm', 's ta') + K.t(254, 34, 'altura: 52 cm', 's ta'));
    h += K.f(k - 4, K.t(170, 166, 'igual: agua, luz, maceta y tierra', 's tg'));
    return h + pie(v, K, 186);
  };
  const crece = (v, K) => {
    const k = v.k || 0, B = [[10, 70, 'hora 0'], [15, 170, 'hora 1'], [21, 270, 'hora 2']];
    let h = K.l(20, 140, 320, 140, 'lm') + B.map(([q, x, n], i) => K.f(k - i, K.r(x - 25, 140 - q * 5, 50, q * 5, i ? 'fa' : 'fc', 5) + K.t(x, 132 - q * 5, `${q} mil`, 's') + K.t(x, 158, n, 's tm'))).join('');
    h += K.f(v.a, K.ar(98, 76, 142, 62, 'lf') + K.t(118, 54, '+5 mil', 's tf')) + K.f(k - 2, K.ar(198, 50, 242, 36, 'lf') + K.t(218, 28, '+6 mil', 's tf'));
    return h + pie(v, K, 182);
  };
  const cultivo = (v, K) => { const q = R(20 * (1 + v.p / 100)); return K.l(30, 112, 310, 112, 'lm') + K.r(70, 112 - 40, 60, 40, 'fc', 5) + K.t(100, 64, '20', '') + K.t(100, 130, 'antes', 's tm') + K.r(200, 112 - q * 2, 60, q * 2, 'fa', 5) + K.t(230, 104 - q * 2, q, 'ta')
    + K.t(230, 130, 'después', 's tm') + K.l(190, 112 - 50, 270, 112 - 50, 'lf d') + K.t(296, 112 - 46, '25', 's tf') + K.t(170, 152, `20 + ${Math.round(v.p)} % = ${q}`, 's'); };
  const errores2 = casos([
    ['la mitosis hace gametos', 'los hace la meiosis', (K, x, y) => nucleoCon(K, x - 44, y, 13, 2, false, false) + K.ar(x - 26, y, x - 10, y, 'lm') + [0, 1, 2, 3].map(i => nucleoCon(K, x + 4 + i * 17, y, 7.5, 1, false, false)).join('')],
    ['el cigoto tiene la mitad', 'tiene el número completo', (K, x, y) => K.t(x, y + 7, '12 + 12 = 24', 'b')],
    ['sin pareja: siempre peor', 'rápida si nada cambia', (K, x, y) => el(x - 50, y, 10, 6, 'fg') + K.ar(x - 34, y, x - 18, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => el(x - 4 + (i % 3) * 22, y - 9 + Math.floor(i / 3) * 18, 9, 5, 'fg')).join('')],
    ['hermanos: mismo ADN', 'cada gameto es distinto', (K, x, y) => K.c(x - 22, y, 13, 'fa') + K.c(x + 22, y, 13, 'fg') + K.t(x, y + 6, '≠', 'b tm')],
  ]);

  // ================================================================================================== 2 · reproducción
  xpDetalla('icf-cn-herencia-2', {
    luego: {
      'Desde cero: copiar o mezclar': [['Formas de copiarse sin pareja',
        xpMira('dibujo', 'Muchos seres vivos se reproducen **solos**. Hay varias maneras de hacerlo y todas dan copias.', { dib: cuatroFormas, v: { k: 0, t: '' }, alto: 210 }, [
          ['En la reproducción asexual un solo progenitor hace copias de sí mismo.', { t: 'un solo progenitor' }],
          ['Una bacteria crece, copia su ADN y se parte en dos: bipartición.', { k: 1, t: '' }],
          ['A la levadura le sale un brote que crece y se suelta: gemación.', { k: 2 }],
          ['La fresa echa un tallo rastrero, el estolón, y de él nace otra mata.', { k: 3 }],
          ['A la planaria, un gusano plano, le crece el cuerpo completo desde un pedazo.', { k: 4 }],
          ['En todos los casos los hijos son clones: tienen el mismo ADN del progenitor.', { t: 'clones: el mismo ADN' }],
        ], 'Asexual: un progenitor, hijos idénticos a él (clones). Es rápida y no necesita pareja.'),
        xpHaz('dibujo', 'Una bacteria se parte en dos cada **20 minutos**. Mueve el tiempo hasta que haya **16**.', { dib: colonia, v: { t: 0 }, metas: { t: 80 }, alto: 196,
          manijas: [{ k: 't', min: 0, max: 120, paso: 20, et: 'tiempo (min)' }], pista: 'Cada 20 minutos la cantidad se multiplica por 2.' }, '1, 2, 4, 8, 16: cuatro divisiones, 80 minutos.')]],
      'Uno o dos progenitores': [['Gametos, fecundación y cigoto',
        xpMira('dibujo', 'En la reproducción sexual se **juntan** dos células, una de cada progenitor. Cada cosa tiene su nombre.', { dib: fecunda, v: { k: 0, t: '' }, alto: 148 }, [
          ['Cada progenitor aporta una célula especial para reproducirse: un gameto.', { k: 1 }],
          ['El gameto de la hembra es el óvulo, grande. El del macho es el espermatozoide, con cola.', { k: 2 }],
          ['Cuando un espermatozoide entra al óvulo, sus núcleos se unen: eso es la fecundación.', { k: 3 }],
          ['La célula que resulta se llama cigoto: es la primera célula del nuevo ser.', { k: 4 }],
          ['El cigoto se divide una y otra vez y forma un embrión.', { k: 5 }],
          ['En las plantas con flor pasa igual: el polen lleva el gameto masculino hasta el óvulo.', { t: 'polen + óvulo → semilla' }],
        ], 'Gametos: óvulo y espermatozoide. Fecundación: se unen. Cigoto: la primera célula del hijo.'),
        xpHaz('casillas', 'Ponle su nombre a cada cosa.', { filas: [{ tex: 'La unión de los dos gametos', r: 'fecundación' }, { tex: 'La primera célula del hijo', r: 'cigoto' }, { tex: 'El gameto de la hembra', r: 'óvulo' }], fichas: ['cigoto', 'óvulo', 'fecundación', 'embrión', 'clon'], pista: 'Una palabra nombra un suceso, otra una célula que resulta y otra una célula que se aporta.' }, 'Óvulo y espermatozoide se unen en la fecundación y forman el cigoto.')],
      ['Por qué los gametos llevan la mitad',
        xpMira('dibujo', 'Las células del tomate tienen **24** cromosomas. ¿Cuántos debe llevar cada gameto?', { dib: mitad, v: { k: 0, t: '' }, alto: 202 }, [
          ['Supón que cada gameto llevara los 24 cromosomas completos.', { k: 1 }],
          ['El cigoto tendría 48, el doble. Y sus hijos, 96. El número se dispararía.', { k: 2 }],
          ['Por eso cada gameto lleva solo la mitad: 12, uno de cada par.', { k: 3 }],
          ['Al unirse, 12 más 12 vuelven a dar 24: el número de la especie se mantiene.', { k: 4 }],
          ['Regla: gameto, la mitad. Cigoto y células del cuerpo, el número completo.', { t: 'gameto: mitad · cuerpo: completo' }],
        ], 'Los gametos llevan la mitad de cromosomas; al unirse, el cigoto recupera el número completo.'),
        xpHaz('dibujo', 'Las células del cuerpo de una rana tienen **26** cromosomas. Pon cuántos lleva cada gameto.', { dib: rana, v: { g: 26 }, metas: { g: 13 }, alto: 200,
          manijas: [{ k: 'g', min: 1, max: 26, paso: 1, et: 'cromosomas en cada gameto' }], pista: 'Los dos gametos juntos deben sumar lo que tiene una célula del cuerpo.' }, '$13 + 13 = 26$: cada gameto lleva la mitad.')]],
      'Dos divisiones': [['Paso a paso: la mitosis',
        xpMira('dibujo', 'La **mitosis** es la división con la que el cuerpo crece y se repara. Síguela con una célula de 6 cromosomas.', { dib: etapas('mit'), v: { k: 0, t: '' }, alto: 174 }, [
          ['Así cicatriza una herida y así crece un niño: células que se dividen por mitosis.', { k: 1 }],
          ['Esta célula tiene 6 cromosomas. Antes de dividirse copia cada uno.', { k: 2 }],
          ['Cada cromosoma queda doble, con forma de X: dos copias idénticas pegadas.', { t: '6 cromosomas dobles' }],
          ['Los cromosomas se alinean en el centro y las copias se separan hacia lados opuestos.', { k: 3, t: '' }],
          ['La célula se parte. Cada hija recibe una copia de cada cromosoma: 6 y 6.', { k: 4 }],
          ['Resultado: dos células idénticas a la original, con el mismo número de cromosomas.', { t: '2 células · el mismo número' }],
        ], 'Mitosis: una copia y una división. Dos células idénticas con el mismo número de cromosomas.'),
        xpHaz('casillas', 'Una célula de **14** cromosomas hace **mitosis**.', { filas: [{ tex: 'Células que resultan', r: '2' }, { tex: 'Cromosomas en cada una', r: '14' }], fichas: ['14', '2', '7', '4', '28'], pista: 'La mitosis hace copias fieles: no cambia el número de cromosomas.' }, 'Salen 2 células y cada una conserva los 14 cromosomas.')],
      ['Paso a paso: la meiosis',
        xpMira('dibujo', 'La **meiosis** fabrica los gametos. Empieza igual que la mitosis, pero divide **dos veces**.', { dib: etapas('mei'), v: { k: 0, t: '' }, alto: 174 }, [
          ['La meiosis solo ocurre en los órganos reproductores, donde se forman los gametos.', { k: 1 }],
          ['Empieza igual: la célula de 6 cromosomas copia cada uno.', { k: 2 }],
          ['Primera división: se separan los pares. Cada célula se queda con uno de cada par.', { k: 3 }],
          ['Ya tienen 3 cromosomas, la mitad, aunque todavía dobles.', { t: '3 cromosomas dobles' }],
          ['Segunda división: ahora sí se separan las copias, como en la mitosis.', { k: 4, t: '' }],
          ['Resultado: cuatro células con la mitad de cromosomas y distintas entre sí.', { t: '4 gametos · la mitad' }],
        ], 'Meiosis: una copia y dos divisiones. Cuatro células con la mitad de cromosomas.'),
        simHaz('herencia-divide', 'Lleva las dos divisiones hasta el **final** y logra que cada gameto quede con **3** cromosomas.', { v: { n: 4, e: 0 }, hasta: (c, v) => v.e === 3 && c.mei.crom === 3, sol: { n: 6, e: 3 },
          predice: { q: 'Comparada con la célula inicial, cada célula final de la meiosis tiene…', ops: ['la mitad de cromosomas', 'los mismos cromosomas', 'el doble de cromosomas'], bien: 0, porque: 'La meiosis copia una vez y divide dos: cada gameto queda con la mitad.' } },
          'De una célula de 6: la mitosis da 2 de 6 y la meiosis da 4 de 3.')],
      ['Barajar: por qué cada gameto es distinto',
        xpMira('dibujo', 'La meiosis no solo reduce: también **baraja**. Míralo con una célula de solo 2 pares.', { dib: baraja, v: { k: 0, t: '' }, alto: 182 }, [
          ['De cada par, un cromosoma te llegó de tu madre y el otro de tu padre.', { k: 1 }],
          ['En la meiosis cada par se reparte al azar, sin importar de quién vino.', { k: 2 }],
          ['Con solo 2 pares ya salen 4 gametos distintos.', { t: '2 pares → 4 combinaciones' }],
          ['Cada par más duplica las posibilidades: con 3 pares son 8; con 4, 16.', { t: '2 × 2 × 2 × …' }],
          ['Con 23 pares hay más de 8 millones de gametos distintos por persona.', { t: '23 pares → 8 388 608' }],
          ['Además, los cromosomas del par intercambian trozos antes de separarse: más variedad.', { t: 'y además intercambian trozos' }],
        ], 'Cada par se reparte al azar: por eso dos hermanos no reciben la misma combinación.'),
        xpHaz('dibujo', 'Cada par duplica las combinaciones. Mueve los pares hasta que haya **32** gametos distintos.', { dib: combos, v: { p: 1 }, metas: { p: 5 }, alto: 190,
          manijas: [{ k: 'p', min: 1, max: 8, paso: 1, et: 'pares de cromosomas' }], pista: 'Ve duplicando: 2, 4, 8… y cuenta cuántas veces duplicaste.' }, '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$: cinco pares.')]],
      'El seguro de la variedad': [['Paso a paso: leer un experimento',
        xpMira('dibujo', 'Muchas preguntas describen un **experimento**. Aprende a reconocer sus cuatro piezas.', { dib: experimento, v: { k: 0, t: '' }, alto: 196 }, [
          ['Para saber si un abono hace crecer más unas matas clonadas, se arman dos grupos.', { k: 1 }],
          ['A un grupo se le pone abono. Eso es lo que se cambia a propósito.', { k: 2 }],
          ['El otro grupo no recibe abono: es el control, sirve para comparar.', { k: 3 }],
          ['Después de un mes se mide la altura: eso es lo que se observa.', { k: 4 }],
          ['Todo lo demás debe ser igual en los dos: agua, luz, maceta y tierra.', { k: 5 }],
          ['Si solo cambió el abono, la diferencia de altura se debe al abono.', { t: 'una sola cosa cambia' }],
        ], 'Un experimento: lo que se cambia, lo que se mide, el control y lo que se deja igual.'),
        xpHaz('casillas', 'Se prueba si la **música** hace germinar más rápido unos fríjoles.', { filas: [{ tex: 'Lo que se cambia', r: 'la música' }, { tex: 'Lo que se mide', r: 'días en germinar' }, { tex: 'Lo que se deja igual', r: 'el agua' }], fichas: ['el agua', 'días en germinar', 'la música', 'el precio'], pista: 'Lo que se cambia es lo que se quiere probar; lo que se mide es el resultado.' }, 'Se cambia la música, se miden los días y el agua se deja igual.')],
      ['Paso a paso: crecer en porcentaje',
        xpMira('dibujo', '¿En qué tramo **creció más rápido** una colonia? Se compara cada aumento con lo que había antes.', { dib: crece, v: { k: 0, a: 0, t: '' }, alto: 192 }, [
          ['Una colonia tenía 10 mil bacterias y una hora después tiene 15 mil.', { k: 2 }],
          ['Aumentó 5 mil. Para el porcentaje se compara ese aumento con lo que había antes.', { a: 1 }],
          ['Cinco entre diez es 0.5, o sea, 50 %.', { t: '5 ÷ 10 = 0.50 → 50 %' }],
          ['En la hora siguiente pasa de 15 mil a 21 mil: aumentó 6 mil.', { k: 3, t: '' }],
          ['Seis entre quince es 0.4: creció 40 %. Más bacterias, pero menor porcentaje.', { t: '6 ÷ 15 = 0.40 → 40 %' }],
          ['Siempre se divide entre el valor de antes, no entre el de después.', { t: 'aumento ÷ lo de antes' }],
        ], 'Porcentaje de crecimiento: el aumento dividido entre el valor de antes.'),
        xpHaz('dibujo', 'Un cultivo pasó de **20** a **25** levaduras. Pon el porcentaje en que creció.', { dib: cultivo, v: { p: 0 }, metas: { p: 25 }, alto: 206,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'creció (%)' }], pista: 'Halla cuánto aumentó y compáralo con lo que había al comienzo.' }, 'Aumentó 5 y $5 \\div 20 = 0.25$: creció 25 %.')]],
      'Más difícil: contar cromosomas en cada paso': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro confusiones típicas sobre la reproducción, cada una frente a **lo que de verdad pasa**.', { dib: errores2, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: la mitosis fabrica óvulos y espermatozoides. No: los gametos salen de la meiosis.', { k: 1 }],
          ['Creencia: el cigoto tiene la mitad de cromosomas. No: junta dos mitades y queda completo.', { k: 2 }],
          ['Creencia: reproducirse sin pareja siempre es peor. No: es rápida y sirve si el ambiente no cambia.', { k: 3 }],
          ['Creencia: dos hermanos reciben el mismo ADN. No: cada gameto lleva una combinación distinta.', { k: 4 }],
          ['Pregunta siempre: cuántos progenitores, qué división y cuántos cromosomas quedan.', { e: '¿cuántos progenitores? ¿qué división?' }],
        ], 'Mitosis: crecer y reparar. Meiosis: gametos con la mitad. El cigoto vuelve al número completo.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La meiosis produce cuatro células'], ['La mitosis reduce los cromosomas a la mitad'], ['El cigoto tiene el número completo'], ['Los clones son muy distintos entre sí']], pista: 'Recuerda qué división reduce el número y qué pasa cuando dos gametos se juntan.' }, 'La meiosis da cuatro células y el cigoto recupera el número completo.')]],
    },
    practica: {
      'Paso a paso: la meiosis': ['herencia-fabrica-gametos'],
      'Barajar: por qué cada gameto es distinto': ['herencia-baraja-gameto'],
      'El seguro de la variedad': ['herencia-parcela-hongo'],
      'Paso a paso: leer un experimento': ['herencia-malla-justa'],
      'Más difícil: contar cromosomas en cada paso': ['herencia-ciclo-cebolla', 'completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Asexual: copias rápidas. Sexual: gametos con la mitad que se unen en un cigoto y dan variedad.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 3
  const variacion = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, [[36, 10, 'fg'], [96, 15, 'ff'], [160, 11, 'fv'], [218, 17, 'fg'], [284, 12, 'fo']].map(([x, r, c]) => caracol(K, x, 48 - r * 0.9 + 12, r, c)).join(''));
    h += K.f(k - 1, caracol(K, 214, 122, 14, 'ff') + K.ar(246, 124, 262, 124, 'lm') + caracol(K, 280, 128, 8, 'ff') + K.t(250, 162, 'color: sí se hereda', 's to'));
    h += K.f(k - 2, caracol(K, 66, 122, 14, 'fg') + K.pl([[58, 110], [64, 118], [59, 124], [66, 132]], 'lf gr') + K.t(84, 162, 'concha rota: no se hereda', 's tf'));
    return h + pie(v, K, 188);
  };
  const mutacion = (v, K) => {
    const k = v.k || 0, o = 'ATGCCATG', c = k >= 3 ? 'ATGCTATG' : o;
    return K.t(170, 18, 'ADN original', 's tm') + tira(K, o, 26, 36, 34) + K.f(k - 1, K.ar(170, 58, 170, 72, 'lm') + K.t(206, 70, 'copia', 's tm') + tira(K, c, 80, 36, 34, k >= 3 ? [4] : [])) + pie(v, K, 136);
  };
  const lupa = (v, K) => { const x = Math.round(v.x), o = 'GATTCAGC', c = 'GATTCTGC', cx = 36 + (x - 1) * 34 + 15.5; return K.t(170, 14, 'original', 's tm') + tira(K, o, 20, 36, 34) + K.t(170, 68, 'copia', 's tm') + tira(K, c, 74, 36, 34)
    + K.r(cx - 18, 16, 36, 88, 'fn', 8) + K.l(cx + 14, 104, cx + 24, 116, 'la gr') + K.t(170, 136, `posición ${x}: ${o[x - 1]} arriba, ${c[x - 1]} abajo`, 's ta'); };
  const cuatro = (v, K) => {
    const k = v.k || 0, caja = (i, titulo, dib) => { const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 100; return K.f(k - i, K.r(x0, y0, 162, 94, 'fn', 10) + K.t(x0 + 81, y0 + 20, titulo, 's ta') + dib(x0 + 81, y0 + 56)); };
    return caja(0, '1 · hay variación', (x, y) => salta(K, x - 48, y, 'fo') + salta(K, x - 16, y, 'fg') + salta(K, x + 16, y, 'fo') + salta(K, x + 48, y, 'fo'))
      + caja(1, '2 · se hereda', (x, y) => salta(K, x - 40, y, 'fg', 1.2) + K.ar(x - 18, y, x, y, 'lm') + salta(K, x + 20, y - 10, 'fg', 0.7) + salta(K, x + 20, y + 10, 'fg', 0.7) + salta(K, x + 48, y, 'fg', 0.7))
      + caja(2, '3 · nacen de sobra', (x, y) => Array.from({ length: 12 }, (_, i) => salta(K, x - 55 + (i % 6) * 22, y - 8 + Math.floor(i / 6) * 18, i % 4 === 1 ? 'fg' : 'fo', 0.6)).join(''))
      + caja(3, '4 · unos sobreviven más', (x, y) => K.r(x - 72, y - 16, 144, 34, 'fg', 8) + salta(K, x - 46, y, 'fg') + salta(K, x - 10, y, 'fg') + salta(K, x + 28, y, 'fo') + K.l(x + 18, y - 9, x + 42, y + 9, 'lf gr') + K.l(x + 42, y - 9, x + 18, y + 9, 'lf gr'))
      + pie(v, K, 222);
  };
  const adapta = (v, K) => {
    const k = v.k || 0, lado = (x, cls, nombre, m) => K.r(x - 78, 26, 156, 104, cls, 12) + K.t(x, 18, nombre, 's tm') + liebre(K, x - 38, 86, 'fc') + liebre(K, x + 34, 86, 'fg')
      + K.f(m, K.t(x - 36, 122, cls === 'fc' ? 'se esconde' : 'se ve', `s ${cls === 'fc' ? 'to' : 'tf'}`) + K.t(x + 38, 122, cls === 'fc' ? 'se ve' : 'se esconde', `s ${cls === 'fc' ? 'tf' : 'to'}`));
    return K.f(k, lado(88, 'fc', 'nieve', k - 1)) + K.f(k - 2, lado(252, 'fg', 'bosque sin nieve', k - 3)) + pie(v, K, 152);
  };
  const arbolito = (K, x, y) => K.pl([[x, y + 18], [x, y], [x - 26, y - 18]], 'lm gr') + K.pl([[x, y], [x + 26, y - 18]], 'lm gr') + K.c(x, y + 18, 4, 'fM') + K.c(x - 26, y - 18, 5, 'fA') + K.c(x + 26, y - 18, 5, 'fG');
  const errores3 = casos([
    ['un individuo evoluciona', 'cambia la población', (K, x, y) => salta(K, x - 46, y, 'fo', 1.2) + K.ar(x - 24, y, x - 6, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => salta(K, x + 12 + (i % 3) * 22, y - 8 + Math.floor(i / 3) * 16, i < 4 ? 'fg' : 'fo', 0.6)).join('')],
    ['muta porque lo necesita', 'la variación ya estaba', (K, x, y) => salta(K, x - 44, y, 'fo') + salta(K, x - 12, y, 'fg') + salta(K, x + 20, y, 'fo') + salta(K, x + 50, y, 'fo') + aro(x - 11, y - 1, 17, 11, 'lf d')],
    ['evolucionar es mejorar', 'no hay meta ni perfección', (K, x, y) => K.ar(x - 50, y + 10, x - 14, y - 12, 'lm') + K.t(x + 30, y + 6, 'meta', 's tf') + K.l(x + 12, y + 2, x + 48, y + 2, 'lf')],
    ['venimos del chimpancé', 'un antepasado en común', (K, x, y) => arbolito(K, x, y)],
  ]);
  const artificial = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(8, 24, 150, 96, 'fo', 12) + salta(K, 40, 70, 'fo') + salta(K, 80, 94, 'fg') + salta(K, 112, 62, 'fo') + ave(K, 112, 44) + K.t(83, 16, 'natural', 's tm') + K.t(83, 138, 'escoge: el ambiente', 's'));
    h += K.f(k - 1, K.t(252, 16, 'artificial', 's tm') + tomate(K, 206, 48, 7, 'fF') + tomate(K, 248, 46, 10, 'fF') + tomate(K, 296, 44, 14, 'fF') + K.t(252, 138, 'escoge: una persona', 's'));
    h += K.f(k - 2, aro(296, 43, 19, 19, 'lf d') + K.ar(296, 64, 270, 82, 'lf'));
    h += K.f(k - 3, tomate(K, 206, 100, 12, 'fF') + tomate(K, 250, 100, 14, 'fF') + tomate(K, 298, 100, 15, 'fF'));
    return h + pie(v, K, 164);
  };
  const capasRoca = (K, k) => [['fc', 20], ['fg', 54], ['ff', 88], ['fv', 122]].map(([c, y]) => K.r(40, y, 190, 34, c, 4)).join('') + K.f(k, pez(K, 138, 138, false)) + K.f(k - 1, pez(K, 138, 102, true)) + K.f(k - 2, anfibio(K, 134, 70));
  const capas = (v, K) => capasRoca(K, v.k || 0) + K.f(v.f, K.ar(262, 150, 262, 28, 'lm') + K.t(290, 34, 'reciente', 's tm') + K.t(290, 152, 'antiguo', 's tm')) + pie(v, K, 178);
  // Tres extremidades con los mismos huesos: brazo, aleta y ala.
  const extremidad = (K, x, forma, h) => {
    const [l1, l2, sep, dedos] = { brazo: [34, 34, 5, 12], aleta: [16, 22, 8, 34], ala: [22, 40, 4, 50] }[forma], c1 = h ? 'fA' : 'fc', c2 = h ? 'fG' : 'fc', c3 = h ? 'lf' : 'lm';
    let s = K.r(x - 5, 20, 10, l1, c1, 5) + K.r(x - sep - 3, 22 + l1, 6, l2, c2, 3) + K.r(x + sep - 3, 22 + l1, 6, l2, c2, 3);
    for (let i = 0; i < 5; i++) s += K.l(x + (i - 2) * 3, 24 + l1 + l2, x + (i - 2) * (forma === 'brazo' ? 4 : forma === 'aleta' ? 5 : 11), 24 + l1 + l2 + dedos * (forma === 'ala' && i === 0 ? 0.3 : 1), `${c3} gr`);
    return s;
  };
  const huesos = (v, K) => [['brazo', 60, 'persona'], ['aleta', 170, 'ballena'], ['ala', 280, 'murciélago']].map(([f, x, n], i) => K.f((v.k || 0) - i, extremidad(K, x, f, v.h) + K.t(x, 156, n, 's'))).join('') + pie(v, K, 180);
  const SEC = ['GATTCAGCTA', 'GATTCAGCTT', 'GTTTCGGCAT'];
  const dif = (a, b) => [...a].map((c, i) => (c === b[i] ? -1 : i)).filter(i => i >= 0);
  const adn = (v, K) => SEC.map((s, i) => K.f((v.k || 0) - i, K.t(12, 40 + i * 40, `${'ABC'[i]}`, 'b', 'start') + tira(K, s, 22 + i * 40, 36, 27, v.d && i ? dif(SEC[0], s) : [])
    + (v.n && i ? K.t(322, 40 + i * 40, dif(SEC[0], s).length, 'b tf') : ''))).join('') + pie(v, K, 164);
  const SEQ = ['ATGGCATTCAGA', 'ATGGCTTTCAGC', 'TTGACATGCTGG'];
  const cuentaAdn = (v, K) => { const b = Math.round(v.b), c = Math.round(v.c); return SEQ.map((s, i) => K.t(10, 36 + i * 32, i + 1, '', 'start') + tira(K, s, 18 + i * 32, 30, 25)).join('')
    + K.t(170, 122, b === c ? 'pon cuántas letras cambian en cada una' : `más cercana a la 1: la especie ${b < c ? 2 : 3}`, 's ta'); };
  const antesDespues = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.t(78, 16, 'antes', 's tm') + puntos(K, 20, 30, 10, 40, 'fF', 'fc') + K.f(v.a, K.t(78, 108, '10 de 50 = 20 %', 's')));
    h += K.f(k - 1, K.ar(152, 56, 180, 56, 'lm') + K.t(254, 16, 'después', 's tm') + puntos(K, 196, 30, 8, 12, 'fF', 'fc') + K.f(v.b, K.t(254, 108, '8 de 20 = 40 %', 's')));
    return h + K.c(96, 132, 4.6, 'fF') + K.t(106, 136, 'rayado', 's tm', 'start') + K.c(196, 132, 4.6, 'fc') + K.t(206, 136, 'liso', 's tm', 'start') + pie(v, K, 162);
  };
  const ranasPct = (v, K) => puntos(K, 68, 24, 6, 18, 'fG', 'fo', 12, 18) + K.c(96, 76, 4.6, 'fG') + K.t(106, 80, 'cafés: 6', 's tm', 'start') + K.c(196, 76, 4.6, 'fo') + K.t(206, 80, 'verdes: 18', 's tm', 'start')
    + K.t(170, 112, `${Math.round(v.p)} % de 24 = ${R(24 * v.p / 100)} ranas`, 'ta');

  // ================================================================================================== 3 · selección natural
  xpDetalla('icf-cn-herencia-3', {
    luego: {
      'Desde cero: una población que cambia': [['Variación: nadie es igual a nadie',
        xpMira('dibujo', 'Todo empieza con algo sencillo: dentro de una misma especie **no hay dos iguales**.', { dib: variacion, v: { k: 0, t: '' }, alto: 198 }, [
          ['Mira un grupo de caracoles de la misma especie: ninguno es idéntico a otro.', { k: 1 }],
          ['Cambia el color de la concha, el tamaño, el grosor. Eso es la variación.', { t: 'variación: diferencias en el grupo' }],
          ['Parte de esa variación viene en los genes y pasa de padres a hijos.', { k: 2, t: '' }],
          ['Otra parte se adquiere en la vida, como una concha rota. Esa no se hereda.', { k: 3 }],
          ['Para la evolución solo cuenta la variación heredable: la que va en el ADN.', { t: 'solo cuenta lo heredable' }],
        ], 'Variación: diferencias entre individuos de una especie. Solo importa la que se hereda.'),
        xpHaz('hoja', 'Decide si cada diferencia **se hereda** o no.', { modo: 'margen', rotulos: ['se hereda', 'no se hereda'], meta: [1, 0], paras: [['Un perro con una cicatriz en la pata'], ['Un perro con el pelo rizado de nacimiento']], pista: 'Lo que le pasó al cuerpo durante la vida no cambia el ADN que va a los hijos.' }, 'La cicatriz no pasa a las crías; el pelo rizado de nacimiento va en los genes.')],
      ['Mutación: un cambio en el ADN',
        xpMira('dibujo', '¿De dónde salen los alelos **nuevos**? De errores al copiar el ADN.', { dib: mutacion, v: { k: 1, t: '' }, alto: 148 }, [
          ['Antes de dividirse, la célula copia su ADN letra por letra.', { k: 2 }],
          ['Casi siempre la copia sale perfecta. A veces se cuela un error.', { k: 3 }],
          ['Ese cambio en el ADN se llama mutación. Ocurre al azar, no porque haga falta.', { t: 'mutación: cambio al azar' }],
          ['Muchas mutaciones no cambian nada, algunas dañan y unas pocas ayudan.', { t: 'neutras · dañinas · útiles' }],
          ['Solo se hereda la mutación que queda en un óvulo o un espermatozoide.', { t: 'se hereda si va en un gameto' }],
          ['Las mutaciones son la fuente de los alelos nuevos: sin ellas no habría variación.', { t: 'mutación → alelo nuevo' }],
        ], 'Mutación: cambio al azar en el ADN. Es el origen de los alelos nuevos.'),
        xpHaz('dibujo', 'Compara letra por letra y lleva la lupa hasta la **mutación** de la copia.', { dib: lupa, v: { x: 1 }, metas: { x: 6 }, alto: 206,
          manijas: [{ k: 'x', min: 1, max: 8, paso: 1, et: 'posición de la lupa' }], pista: 'Avanza casilla por casilla: busca dónde la letra de arriba y la de abajo no coinciden.' }, 'En la posición 6 la A quedó copiada como T: esa es la mutación.')]],
      'La población cambia': [['Paso a paso: los cuatro pasos de la selección',
        xpMira('dibujo', 'La **selección natural** no es magia: son cuatro pasos que se repiten en cada generación.', { dib: cuatro, v: { k: 0, t: '' }, alto: 232 }, [
          ['Primero: en la población hay variación. Unos saltamontes son verdes y otros pardos.', { k: 1 }],
          ['Segundo: esa variación es heredable. Los hijos se parecen a sus padres.', { k: 2 }],
          ['Tercero: nacen más crías de las que el ambiente puede sostener. No todas sobreviven.', { k: 3 }],
          ['Cuarto: quienes tienen un rasgo que ayuda en ese ambiente sobreviven y se reproducen más.', { k: 4 }],
          ['Así, generación tras generación, ese rasgo se vuelve más común en la población.', { t: 'el rasgo útil se vuelve común' }],
          ['Nadie escoge: el ambiente filtra lo que ya existía.', { t: 'el ambiente filtra' }],
        ], 'Variación, herencia, más crías de las que caben y supervivencia desigual: eso es selección natural.'),
        simHaz('herencia-poblacion', 'De 20 saltamontes, 4 son pardos. Cambia el ambiente hasta que los **pardos** sean **16 o más**.', { v: { f: 0, d: 0, g: 0 }, hasta: c => c.par >= 16, sol: { f: 1, d: 1, g: 4 },
          predice: { q: 'Si no hay aves que se los coman, al pasar las generaciones los pardos…', ops: ['siguen siendo pocos', 'se vuelven mayoría', 'desaparecen'], bien: 0, porque: 'Sin un filtro ningún color tiene ventaja. Con aves y pasto seco, el pardo se esconde mejor.' } },
          'Con pasto seco y aves, los pardos sobreviven más y en pocas generaciones son mayoría.')]],
      'Al azar y escogido': [['Adaptación: sirve aquí, no en todas partes',
        xpMira('dibujo', 'Una **adaptación** no es buena en sí misma: es buena **para un ambiente**.', { dib: adapta, v: { k: 0, t: '' }, alto: 162 }, [
          ['Una adaptación es un rasgo heredable que ayuda a sobrevivir en un ambiente concreto.', { k: 1 }],
          ['En la nieve, la liebre blanca casi no se ve. La parda queda al descubierto.', { k: 2 }],
          ['Ahora lleva las mismas liebres a un bosque sin nieve.', { k: 3 }],
          ['Aquí la blanca es la que resalta y la parda es la que se esconde.', { k: 4 }],
          ['Ningún rasgo es mejor en todas partes: depende del ambiente.', { t: 'depende del ambiente' }],
          ['Si el ambiente cambia, lo que antes ayudaba puede volverse una desventaja.', { t: 'si el ambiente cambia, cambia la ventaja' }],
        ], 'Adaptación: rasgo heredable que ayuda en un ambiente. Si el ambiente cambia, puede dejar de servir.'),
        simHaz('herencia-poblacion', 'El pasto está **verde** y hay aves. Avanza las generaciones hasta que quede **1 pardo o menos**.', { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par <= 1, sol: { g: 2 },
          predice: { q: 'En pasto verde y con aves, los saltamontes pardos…', ops: ['van quedando menos', 'van quedando más', 'no cambian'], bien: 0, porque: 'Sobre el pasto verde el pardo se ve más: las aves se lo comen primero.' } },
          'El mismo color pardo que ayuda en pasto seco estorba en pasto verde.')],
      ['Errores comunes: la evolución no tiene propósito',
        xpMira('dibujo', 'Las cuatro ideas equivocadas que más se cuelan en las opciones, frente a **lo que de verdad pasa**.', { dib: errores3, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: un animal evoluciona durante su vida. No: el individuo no cambia sus genes; cambia la población.', { k: 1 }],
          ['Creencia: las mutaciones aparecen porque hacen falta. No: la variación ya estaba antes del cambio.', { k: 2 }],
          ['Creencia: evolucionar es volverse mejor. No: no hay meta; solo queda lo que funciona aquí y ahora.', { k: 3 }],
          ['Creencia: los humanos venimos del chimpancé. No: los dos venimos de un antepasado común.', { k: 4 }],
          ['Ojo con frases como «para poder» o «con el fin de»: la evolución no planea.', { e: 'la evolución no planea' }],
        ], 'Evoluciona la población, no el individuo; la variación ya existía y no hay propósito.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La población cambia a lo largo de generaciones'], ['El insecto mutó para resistir el veneno'], ['Los resistentes ya existían antes del veneno'], ['Evolucionar siempre es mejorar']], pista: 'Desconfía de las frases donde un ser vivo cambia «para» lograr algo.' }, 'Cambia la población, y los resistentes ya estaban antes del veneno.')],
      ['Natural o artificial: quién escoge',
        xpMira('dibujo', 'El mismo mecanismo puede tener **dos filtros** distintos: el ambiente o una persona.', { dib: artificial, v: { k: 0, t: '' }, alto: 174 }, [
          ['En la selección natural quien filtra es el ambiente: depredadores, clima, comida.', { k: 1 }],
          ['En la selección artificial quien escoge es una persona, según lo que le conviene.', { k: 2 }],
          ['Un agricultor guarda semillas solo de sus tomates más grandes y las siembra.', { k: 3 }],
          ['Tras muchas cosechas, casi todos sus tomates son grandes.', { k: 4 }],
          ['Así se obtuvieron las razas de perros, las vacas lecheras y el maíz de mazorca grande.', { t: 'perros, vacas lecheras, maíz' }],
          ['El mecanismo es el mismo: variación heredable y unos que dejan más hijos.', { t: 'mismo mecanismo, distinto filtro' }],
        ], 'Natural: filtra el ambiente. Artificial: escoge una persona qué individuos se reproducen.'),
        xpHaz('fichas', '¿Quién **escoge** a los que se reproducen en cada caso?', { slots: fila('cría de gallinas', 'ranas y garzas'), fichas: ['el azar', 'ambiente', 'personas', 'nadie'], meta: ['personas', 'ambiente'], alto: 96, pista: 'En uno hay alguien que decide a propósito; en el otro, un depredador que caza lo que ve.' }, 'En la cría escogen las personas; entre ranas y garzas filtra el ambiente.')]],
      'Las pruebas': [['Paso a paso: leer las capas de roca',
        xpMira('dibujo', 'Las rocas guardan la historia de la vida **en orden**: hay que saber leerlas.', { dib: capas, v: { k: 0, f: 0, t: '' }, alto: 188 }, [
          ['Un fósil es el resto o la huella de un ser vivo, conservado en la roca.', { t: 'fósil: resto en la roca' }],
          ['Las capas se depositan una sobre otra: la de abajo es la más antigua.', { f: 1, t: '' }],
          ['En la capa más honda hay peces con aletas.', { k: 1 }],
          ['Más arriba aparece un pez cuyas aletas ya tienen huesos de pata.', { k: 2 }],
          ['Y más arriba, un anfibio con cuatro patas completas.', { k: 3 }],
          ['Las capas muestran el orden del cambio, con formas intermedias entre un grupo y otro.', { t: 'de abajo hacia arriba: el cambio' }],
        ], 'En las capas de roca, lo de abajo es más antiguo; los fósiles intermedios muestran el cambio.'),
        xpHaz('fichas', 'Pon cada fósil en su capa: **abajo** va el más antiguo.', { slots: [{ x: 216, y: 28, w: 168, h: 36, et: 'arriba', ex: -150, ey: 5 }, { x: 216, y: 74, w: 168, h: 36, et: 'en medio', ex: -150, ey: 5 }, { x: 216, y: 120, w: 168, h: 36, et: 'abajo', ex: -150, ey: 5 }],
          fichas: ['reptil con plumas', 'ave', 'reptil'], meta: ['ave', 'reptil con plumas', 'reptil'], alto: 146, pista: 'La forma intermedia va entre el grupo del que viene y el grupo al que se parece.' }, 'Reptil abajo, reptil con plumas en medio y ave arriba: la forma intermedia queda entre los dos.')],
      ['Huesos y ADN: medir el parentesco',
        xpMira('dibujo', 'Segunda prueba: **comparar cuerpos**. Fíjate en los huesos, no en la forma de afuera.', { dib: huesos, v: { k: 0, h: 0, t: '' }, alto: 190 }, [
          ['Compara el brazo de una persona, la aleta de una ballena y el ala de un murciélago.', { k: 3 }],
          ['Por fuera no se parecen y sirven para cosas distintas.', { t: 'agarrar · nadar · volar' }],
          ['Por dentro tienen los mismos huesos en el mismo orden: uno, luego dos, luego los dedos.', { h: 1, t: '' }],
          ['Eso se explica si los tres heredaron ese esqueleto de un antepasado común.', { t: 'mismo plan: antepasado común' }],
          ['Son estructuras homólogas: mismo origen, aunque hoy tengan usos distintos.', { t: 'homólogas: mismo origen' }],
        ], 'Estructuras homólogas: mismos huesos con usos distintos. Señalan un antepasado común.'),
        xpMira('dibujo', 'Tercera prueba: **comparar el ADN**. Entre más parecido, más cercano el parentesco.', { dib: adn, v: { k: 0, d: 0, n: 0, t: '' }, alto: 174 }, [
          ['El ADN también guarda la historia. Se compara el mismo gen en tres especies.', { k: 3 }],
          ['Se marcan las letras distintas respecto a la especie A.', { d: 1 }],
          ['Entre A y B solo cambia una letra. Entre A y C cambian cuatro.', { n: 1 }],
          ['Menos diferencias: se separaron hace menos tiempo y son parientes más cercanos.', { t: 'menos diferencias: más cercanas' }],
          ['Fósiles, huesos y ADN son pruebas independientes y cuentan la misma historia.', { t: 'tres pruebas, una historia' }],
        ], 'Entre menos diferencias en el ADN, más reciente el antepasado común de dos especies.'),
        xpHaz('dibujo', 'Cuenta cuántas letras de las especies **2** y **3** son distintas de las de la especie **1**.', { dib: cuentaAdn, v: { b: 0, c: 0 }, metas: { b: dif(SEQ[0], SEQ[1]).length, c: dif(SEQ[0], SEQ[2]).length }, alto: 232,
          manijas: [{ k: 'b', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 2' }, { k: 'c', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 3' }], pista: 'Recorre cada fila casilla por casilla comparándola con la primera.' }, 'La especie 2 difiere en menos letras: es la pariente más cercana de la 1.')]],
      'Más difícil: leer la gráfica del cambio': [['Paso a paso: el porcentaje antes y después',
        xpMira('dibujo', 'Para saber si un rasgo **se volvió más común**, se compara su porcentaje antes y después.', { dib: antesDespues, v: { k: 0, a: 0, b: 0, t: '' }, alto: 172 }, [
          ['En una playa hay 50 caracoles: 10 son rayados y 40 son lisos.', { k: 1 }],
          ['Los rayados son 10 de 50. Diez entre cincuenta es 0.2: el 20 %.', { a: 1 }],
          ['Llegan aves que ven mejor a los lisos. Quedan 8 rayados y 12 lisos.', { k: 2 }],
          ['Ahora el total es 20. Ocho entre veinte es 0.4: el 40 %.', { b: 1 }],
          ['Hay menos rayados que antes, pero son una parte mayor del grupo.', { t: 'menos individuos, mayor porcentaje' }],
          ['El porcentaje siempre se saca con el total de ese momento.', { t: 'parte ÷ total de ese momento' }],
        ], 'Porcentaje de un rasgo: los que lo tienen entre el total de ese momento.'),
        xpHaz('dibujo', 'Después de la sequía quedaron **6** ranas cafés y **18** verdes. Pon el porcentaje de cafés.', { dib: ranasPct, v: { p: 0 }, metas: { p: 25 }, alto: 176,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'ranas cafés (%)' }], pista: 'Primero suma para saber cuántas ranas hay en total.' }, '$6 \\div 24 = 0.25$: las cafés son el 25 %.')]],
    },
    practica: {
      'Paso a paso: los cuatro pasos de la selección': ['herencia-caracoles-playa'],
      'Errores comunes: la evolución no tiene propósito': ['herencia-antibiotico-dias'],
      'Natural o artificial: quién escoge': ['herencia-seleccion-tomates'],
      'Paso a paso: leer las capas de roca': ['herencia-capas-fosiles'],
      'Huesos y ADN: medir el parentesco': ['herencia-adn-parentesco'],
      'Paso a paso: el porcentaje antes y después': ['completa-solucion'],
      'Así lo pregunta el examen': ['caza-error'],
    },
    cierre: 'La variación heredable ya existe; el ambiente filtra y, con las generaciones, cambia la población.',
  });

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-herencia-1', 'icf-cn-herencia-2', 'icf-cn-herencia-3']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
;
//#archivo js/explora-det-icf-cn-indaga.js
// Lecciones muy detalladas del mundo «icf-cn-indaga» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Indagación Científica», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Una rampa con un carrito arriba. `alt` = alto en cm (10 a 30); `d` = lo que ya rodó por el piso, en píxeles.
  const rampa = (K, alt, d, y0 = 160) => {
    const top = y0 - alt * 2.4;
    return K.p([[20, y0], [20, top], [130, y0]], 'fa') + K.l(14, y0, 328, y0, 'lm') +
      (d > 1 ? VV.carro(130 + d, y0, { w: 34, tono: 'fg' }) : VV.carro(40, top + 0.18 * (y0 - top), { w: 30, tono: 'fg' }));
  };
  // Un clavo parado dentro de un vaso; `ox` manchas de óxido (0 a 3).
  const clavo = (K, x, y, ox) => K.r(x - 2, y, 4, 40, 'fM', 1) + K.r(x - 6, y - 4, 12, 4, 'fM', 1) +
    [0, 1, 2].slice(0, ox).map(i => K.c(x, y + 8 + i * 12, 4, 'fF')).join('');
  // Tarjetas apiladas a la derecha: [título, contenido]; v.k dice cuántas van.
  const pila = (K, lista, k, x, w, alto = 40, paso = 46, y0 = 14, marca = 0) => lista.map(([t, c], i) => {
    const y = y0 + i * paso;
    return K.r(x, y, w, alto, 'fc d', 8) + K.f(k - i, K.r(x, y, w, alto, marca > 0.5 ? 'fa' : 'fc', 8) + K.t(x + w / 2, y + 16, t, 's ta') + K.t(x + w / 2, y + 33, c, 's'));
  }).join('');

  // ================================================================================== 1 · preguntas, variables y control
  {
    // Dos balones soltados desde la misma altura.
    const rebote = (v, K) => {
      let h = VV.suelo(150) + K.c(80, 48, 13, 'fn d') + K.c(260, 48, 13, 'fn d');
      h += K.f(v.a, K.l(80, 62, 80, 112, 'lm d') + K.c(80, 126, 13, 'ff') + K.t(80, 174, 'balón blando', 's tf'));
      h += K.f(v.b, K.c(260, 70, 13, 'fo') + K.ar(284, 136, 284, 72, 'lo') + K.t(260, 174, 'balón inflado', 's to'));
      h += K.f(v.q, K.t(170, 20, '¿el aire cambia el rebote?', 'ta'));
      h += K.f(v.e, K.r(112, 88, 116, 28, 'fg', 8) + K.t(170, 107, 'experimento', ''));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Tres plántulas de lenteja: germinar, promedio y masa seca.
    const plantulas = (v, K) => {
      let h = K.r(30, 12, 280, 30, 'fc', 8) + K.t(170, 32, 'informe: pregunta, prueba y resultado', 's');
      h += VV.suelo(150);
      [[70, 32, '4 cm'], [170, 40, '5 cm'], [270, 72, '9 cm']].forEach(([x, alto, et], i) => {
        const a = alto * Math.min(1, v.g), tono = v.d > 0.5 ? 'fg' : 'fo';
        h += K.c(x, 146, 5, 'fG');
        h += K.f(v.g, K.l(x, 146, x, 146 - a, v.d > 0.5 ? 'lg gr' : 'lo gr') + K.c(x - 9, 146 - a, 7, tono) + K.c(x + 9, 146 - a, 7, tono));
        h += K.f(v.m, K.t(x, 146 - alto - 13, et, 's ta'));
        h += K.t(x, 173, `planta ${i + 1}`, 's tm');
      });
      return h + K.t(170, 192, v.u || '', 'ta') + K.t(170, 211, v.t || '', 's tg');
    };
    // La rampa: qué se cambia, qué se mide y qué queda igual.
    const papeles = (v, K) => {
      let h = rampa(K, v.h, v.d);
      h += K.f(v.c, K.t(170, 20, 'cambia: la altura (10, 20, 30 cm)', 's tf') + K.cota(10, 160 - v.h * 2.4, 10, 160, '', 'tf'));
      h += K.t(170, 44, v.p || '', 's tm');
      h += K.f(v.m, K.ar(134, 176, 134 + Math.max(4, v.d), 176, 'la') + K.t(220, 193, 'se mide: la distancia', 's ta'));
      return h + K.f(v.g, K.t(170, 214, 'igual: el carrito y el piso', 's to'));
    };
    // El informe de los clavos: cuatro partes.
    const partes = (v, K) => {
      let h = '';
      [[36, 'con sal', 3], [86, 'sin sal', 1]].forEach(([x, n, ox]) => {
        h += K.r(x - 21, 60, 42, 70, 'fa', 6) + clavo(K, x, 76, v.c > 0.5 ? ox : 0) + K.t(x, 150, n, 's');
      });
      return h + pila(K, [['pregunta', '¿la sal adelanta el óxido?'], ['hipótesis', 'con sal aparecerá antes'], ['resultado', 'día 2: 5 con sal, 1 sin sal'], ['conclusión', 'la sal adelantó el óxido']], v.k, 118, 214, 40, 46, 12, v.h);
    };
    // Tres oraciones de un informe y una frase falsa que choca con una de ellas.
    const desmentir = (v, K) => {
      let h = '';
      ['1. ocho aguacates: 4 en bolsa', '2. todos en la misma cocina', '3. al día 3: maduros los de bolsa'].forEach((s, i) => {
        const y = 10 + i * 40;
        h += K.r(20, y, 300, 32, 'fc d', 8) + K.f(v.k - i, K.r(20, y, 300, 32, R(v.t) === i + 1 ? 'fo' : 'fc', 8) + K.t(170, y + 21, s, 's'));
      });
      if (v.f) h += K.r(20, 150, 300, 48, 'ff', 8) + K.t(170, 170, 'frase falsa', 's tf') + K.t(170, 189, v.f, 's');
      return h + K.f(v.t, K.t(170, 140, 'la oración marcada la desmiente', 's to'));
    };
    // Tres escalones: lo dice, se deduce, no se sabe.
    const escalones = (v, K) => {
      let h = K.t(48, 24, 'altura', 's ta') + K.t(112, 24, 'rodó', 's ta');
      [['10 cm', '40 cm'], ['20 cm', '80 cm'], ['30 cm', '120 cm']].forEach(([a, b], i) => {
        const y = 34 + i * 34;
        h += K.r(16, y, 130, 28, i === 1 && v.a > 0.5 && v.b < 0.5 ? 'fo' : 'fc', 6) + K.f(v.t, K.t(48, y + 19, a, 's') + K.t(112, y + 19, b, 's'));
      });
      [['lo dice', 'desde 20: rodó 80', 'fo'], ['se deduce', 'más alto, más lejos', 'fa'], ['no se sabe', v.n || '¿y un carro pesado?', 'ff']].forEach(([n, ej, cls], i) => {
        const y = 12 + i * 62;
        h += K.r(164, y, 168, 52, 'fc d', 8) + K.f([v.a, v.b, v.c][i], K.r(164, y, 168, 52, cls, 8) + K.t(248, y + 21, n, '') + K.t(248, y + 41, ej, 's'));
      });
      return h;
    };
    // Una balanza para pesar datos.
    const balanza = (v, K) => {
      const yl = 74 + v.t, yr = 74 - v.t;
      let h = K.t(170, 18, 'conclusión: más aire, rebota más', 's ta') + K.p([[150, 160], [190, 160], [170, 74]], 'fa') + K.l(70, yl, 270, yr, 'la gr');
      h += K.l(70, yl, 70, yl + 22, 'lm') + K.l(270, yr, 270, yr + 22, 'lm') + K.l(20, yl + 52, 120, yl + 52, 'gr') + K.l(220, yr + 52, 320, yr + 52, 'gr');
      h += K.f(v.a, K.r(22, yl + 24, 96, 26, 'fo', 6) + K.t(70, yl + 41, '90 contra 50', 's'));
      h += K.f(v.b, K.r(218, yr + 24, 104, 26, 'ff', 6) + K.t(270, yr + 41, 'otro: al revés', 's'));
      h += K.t(70, 180, 'a favor', 's to') + K.t(270, 180, 'en contra', 's tf');
      h += K.f(v.c, K.r(76, 188, 188, 26, 'fc', 6) + K.t(170, 205, 'comprado un lunes: no pesa', 's tm'));
      return h + K.f(v.q, K.t(170, 38, 'si es cierto, ¿creo más o menos?', 's tg'));
    };
    // El plan de una prueba con tres pisos.
    const plan = (v, K) => {
      const piso = R(v.f);
      let h = K.p([[14, 130], [14, 80], [70, 130]], 'fa') + VV.carro(28, 94, { w: 24, tono: 'fg' });
      h += K.r(14, 130, 100, 14, ['fc', 'fg', 'ff'][piso] || 'fc', 3) + K.t(64, 164, ['baldosa', 'madera', 'tapete'][piso] || '', 's');
      h += K.t(170, 18, v.q ? '¿el piso cambia lo que rueda?' : '', 'ta');
      [['cambio', 'el piso'], ['mido', 'los cm que rueda'], ['dejo igual', 'carro, rampa y altura'], ['repito', '4 veces en cada piso']].forEach(([a, b], i) => {
        const y = 32 + i * 42;
        h += K.r(130, y, 202, 36, 'fc d', 8) + K.f(v.k - i, K.r(130, y, 202, 36, i === 3 ? 'fo' : 'fc', 8) + K.t(231, y + 15, a, 's ta') + K.t(231, y + 31, b, 's'));
      });
      return h + K.f(v.x, K.t(64, 188, '¿salió raro?', 's tf'));
    };

    xpDetalla('icf-cn-indaga-1', {
      antes: [
        ['Desde cero: observar, preguntar, probar',
          xpMira('dibujo', 'Empecemos por lo más simple: **observar**, hacerse una **pregunta** y buscar la forma de probarla.', { dib: rebote, v: { a: 0, b: 0, q: 0, e: 0, r: 'observar: mirar con atención' }, alto: 210 }, [
            ['Observar es mirar con atención algo que pasa.', {}],
            ['Valeria suelta un balón blando: casi no rebota.', { a: 1, r: 'rebota poco' }],
            ['Después suelta uno bien inflado: sube mucho más.', { b: 1, r: 'rebota mucho' }],
            ['De ahí sale una pregunta: ¿el aire del balón cambia cuánto rebota?', { q: 1, r: 'una pregunta' }],
            ['Preparar una prueba para responderla se llama hacer un experimento.', { e: 1, r: 'una prueba' }],
            ['El aire sería la causa; el rebote, el efecto: lo que pasa por esa causa.', { r: 'causa: aire. efecto: rebote' }],
          ], 'Se observa, se pregunta y se prueba: un experimento averigua si una causa produce un efecto.'),
          xpHaz('hoja', 'Santiago estudia un balón en el parque. Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['observación', 'pregunta', 'experimento'], meta: [2, 1, 0], paras: [['Lo suelto sobre pasto y sobre cemento desde 1 m y mido'], ['¿El tipo de suelo cambia el rebote?'], ['Noté que en el pasto el balón salta poco']], pista: 'Una frase cuenta algo que se vio, otra duda y otra describe una prueba.' }, 'Primero se nota algo, luego se pregunta y después se arma la prueba.')],
      ],
      luego: {
        'Desde cero: qué es investigar': [['Desde cero: palabras de un informe',
          xpMira('dibujo', 'Lo que se investiga se cuenta en un **informe**. Vas a leer palabras nuevas: vamos una por una.', { dib: plantulas, v: { g: 0, m: 0, d: 0, u: '', t: '' }, alto: 216 }, [
            ['Un informe cuenta qué se preguntó, qué se hizo y qué salió.', {}],
            ['Germinar es que la semilla brote. La planta recién nacida es una plántula.', { g: 1 }],
            ['Estas tres plántulas de lenteja miden 4, 5 y 9 centímetros.', { m: 1 }],
            ['El promedio resume las tres. Primero se suman: 4 más 5 más 9 son 18.', { u: '4 + 5 + 9 = 18' }],
            ['Luego se reparte entre cuántas son: 18 entre 3 son 6 centímetros.', { t: '18 ÷ 3 = 6 cm: el promedio' }],
            ['La masa seca es lo que pesa la planta después de quitarle toda el agua.', { d: 1, u: 'masa seca: sin el agua', t: '' }],
            ['Una variedad es otra clase de la misma planta, como otra clase de lenteja.', { t: 'otra variedad: otra clase' }],
          ], 'El promedio resume varias medidas: se suman y se reparte la suma entre cuántas son.'),
          xpHaz('casillas', 'Tres plántulas miden **7, 8 y 12** cm.', { filas: [{ tex: 'suma de las tres', r: '27 cm' }, { tex: 'promedio', r: '9 cm' }], fichas: ['27 cm', '9 cm', '12 cm', '3 cm', '8 cm'], pista: 'Primero junta las tres medidas; después reparte esa suma entre el número de plántulas.' }, '$7 + 8 + 12 = 27$ y $27 \\div 3 = 9$ cm.')]],
        'Los nombres de las variables': [['Paso a paso: repartir los papeles',
          xpMira('dibujo', 'Repartamos los **tres papeles** en un experimento nuevo: un carrito que baja por una **rampa**, una tabla inclinada.', { dib: papeles, v: { h: 20, c: 0, d: 0, m: 0, g: 0, p: '' }, alto: 224 }, [
            ['Nicolás pregunta: ¿la altura de la rampa cambia lo lejos que rueda un carro?', {}],
            ['Primero: ¿qué cambia él a propósito? La altura: 10, 20 y 30 centímetros.', { c: 1, h: 30 }],
            ['Segundo: ¿qué mide después de soltarlo? La distancia que rueda.', { d: 150, m: 1 }],
            ['También puede contar otro resultado: los segundos que tarda en parar.', { p: 'también se mide: los segundos' }],
            ['Tercero: ¿qué deja igual? El mismo carrito y el mismo piso.', { g: 1 }],
            ['Truco: lo que se escoge antes, se cambia; lo que se lee después, se mide.', { h: 10, d: 50 }],
          ], 'Se cambia a propósito una cosa; lo que resulta se mide; lo demás se deja igual.'),
          xpHaz('hoja', '¿El largo de las alas de un avión de papel cambia lo lejos que vuela? Pon cada papel.', { modo: 'margen', rotulos: ['la cambia', 'la mide', 'la deja igual'], meta: [2, 1, 0], paras: [['La clase de papel de los aviones'], ['Los metros que vuela cada avión'], ['El largo de las alas']], pista: 'Mira qué se quiere probar, qué se averigua al lanzar y qué no debe estorbar.' }, 'Las alas se cambian, los metros se miden y el papel queda igual.')]],
        'Una hipótesis se puede tumbar': [['Paso a paso: las partes del informe',
          xpMira('dibujo', 'Un informe tiene **cuatro partes** que no se deben confundir. Probemos con clavos de hierro que se **oxidan**.', { dib: partes, v: { k: 0, c: 0, h: 0 }, alto: 206 }, [
            ['Oxidarse es cubrirse de esa capa café que le sale al hierro.', {}],
            ['La pregunta abre el trabajo: todavía no afirma nada.', { k: 1 }],
            ['La hipótesis es lo que se espera. Se escribe antes de probar.', { k: 2 }],
            ['El resultado es lo que se vio y se contó: un dato.', { c: 1, k: 3 }],
            ['La conclusión se piensa al final, mirando los resultados.', { k: 4 }],
            ['Pistas: pregunta con signos, hipótesis en futuro, resultado con números.', { h: 1 }],
          ], 'La pregunta abre, la hipótesis predice, el resultado es lo medido y la conclusión lo interpreta.'),
          xpHaz('hoja', 'Otro informe, de un carrito y una rampa. Pon al margen qué parte es cada oración.', { modo: 'margen', rotulos: ['resultado', 'conclusión', 'hipótesis', 'pregunta'], meta: [0, 3, 1, 2], paras: [['Desde 30 cm el carrito rodó 150 cm'], ['¿La altura cambia lo que rueda?'], ['En esta prueba, más alto fue más lejos'], ['Si subo la rampa, rodará más']], pista: 'Una trae signos de pregunta, otra una medida, otra habla en futuro y otra resume lo visto.' }, 'Medida: resultado. Signos: pregunta. Resumen: conclusión. Futuro: hipótesis.')],
        ['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es mostrar que es falsa con algo que **sí está escrito** en el informe.', { dib: desmentir, v: { k: 0, f: '', t: 0 }, alto: 204 }, [
            ['Vamos a revisar un informe sobre aguacates, oración por oración.', {}],
            ['Primera: se guardaron 8 aguacates verdes, 4 de ellos en bolsa de papel.', { k: 1 }],
            ['Segunda y tercera: la cocina era la misma y los de bolsa maduraron antes.', { k: 3 }],
            ['Alguien afirma que estaban en cocinas distintas. ¿Será cierto?', { f: '«estaban en cocinas distintas»' }],
            ['Busca su tema, la cocina. La segunda dice que era la misma: desmentida.', { t: 2 }],
            ['Otra: «ninguno maduró». La desmiente la tercera, que habla de madurar.', { f: '«ningún aguacate maduró»', t: 3 }],
          ], 'Toma la palabra clave de la afirmación, busca la oración que habla de eso y mira si dice lo contrario.'),
          xpHaz('hoja', 'Frase falsa: «La rampa se cambió en cada lanzamiento». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El carrito se lanzó tres veces desde cada altura'], ['Siempre se usó la misma tabla como rampa'], ['Desde más alto, el carrito rodó más'], ['La distancia se midió con una cinta']], pista: 'La palabra clave es la rampa: busca la oración que habla de ella.' }, 'Si siempre se usó la misma tabla, la rampa no cambió.')]],
        'Más difícil: el grupo de control': [['Paso a paso: lo dice o se deduce',
          xpMira('dibujo', 'Con un informe, una afirmación puede estar en **tres escalones**. **Deducir** es sacar algo que no está escrito, uniendo datos.', { dib: escalones, v: { t: 0, a: 0, b: 0, c: 0, n: '' }, alto: 200 }, [
            ['Usemos la tabla de un carrito: altura de la rampa y lo que rodó.', {}],
            ['Desde 10, 20 y 30 centímetros rodó 40, 80 y 120 centímetros.', { t: 1 }],
            ['Lo dice: «desde 20 rodó 80». Está en la tabla tal cual.', { a: 1 }],
            ['Se deduce: «a más altura, más lejos». Nadie lo escribió, pero se ve.', { b: 1 }],
            ['Ni lo dice ni se deduce: «un carro pesado llega más lejos». El peso no se cambió.', { c: 1 }],
            ['Tampoco se sabe qué pasa desde 3 metros: nadie probó tan alto.', { n: '¿y desde 3 metros?' }],
          ], 'Lo dice: está escrito. Se deduce: sale de juntar datos. Lo que no se probó, no se sabe.'),
          xpHaz('hoja', 'Clavos, día 2: había óxido en **5** clavos con sal y en **1** sin sal. Pon el escalón de cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no se sabe'], meta: [2, 0, 1], paras: [['En agua caliente se oxidarían igual'], ['Un clavo sin sal ya tenía óxido'], ['Con sal hubo más clavos oxidados']], pista: 'Mira si está escrito, si sale de comparar los dos números o si nadie lo probó.' }, 'El agua caliente no se probó; el clavo sin sal está escrito; «más con sal» sale de comparar.')],
        ['Paso a paso: pesar cada dato',
          xpMira('dibujo', 'Una conclusión se pone a prueba **pesando datos**, como en una balanza: unos la apoyan, otros la debilitan y otros no cuentan.', { dib: balanza, v: { t: 0, a: 0, b: 0, c: 0, q: 0 }, alto: 218 }, [
            ['La conclusión que vamos a pesar es: con más aire, el balón rebota más.', {}],
            ['Con más aire subió 90 cm y con menos, 50. Apoya: pesa a favor.', { a: 1, t: 16 }],
            ['Otro balón con más aire rebotó menos. Debilita: pesa en contra.', { b: 1, t: 4 }],
            ['El balón se compró un lunes. No habla del aire ni del rebote: no pesa.', { c: 1 }],
            ['Truco: imagina que el dato es cierto. ¿Crees más, menos o igual?', { q: 1 }],
          ], 'Apoya si te hace creer más, debilita si te hace creer menos y no pesa si no cambia nada.'),
          xpHaz('hoja', 'Conclusión: «la sal hace que el hierro se oxide antes». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El informe se escribió a lápiz'], ['En otros 20 clavos, los de sal fueron primero'], ['Con otro hierro, la sal no adelantó nada']], pista: 'Supón que cada dato es cierto y mira si la conclusión queda más firme o más débil.' }, 'El lápiz no importa; los 20 clavos apoyan; el otro hierro debilita.')],
        ['Paso a paso: diseñar y repetir',
          xpMira('dibujo', '**Diseñar** es decidir el plan **antes** de empezar. Armemos uno para saber si el **piso** cambia lo que rueda un carrito.', { dib: plan, v: { f: 0, k: 0, q: 0, x: 0 }, alto: 200 }, [
            ['La pregunta: ¿el piso cambia lo que rueda el carrito?', { q: 1 }],
            ['Cambio el piso, baldosa, madera o tapete, y mido los centímetros.', { k: 2, f: 1 }],
            ['Dejo igual el carrito, la rampa y la altura desde donde lo suelto.', { k: 3, f: 2 }],
            ['Una sola prueba puede salir rara: un empujón sin querer la daña.', { x: 1 }],
            ['Por eso en cada piso se prueba 4 veces y se saca el promedio.', { k: 4, x: 0 }],
            ['Si algo más cambiara entre pisos, no sabrías a qué se debe la diferencia.', { f: 0 }],
            ['Disolverse es deshacerse en el agua hasta no verse, como el azúcar en el tinto.', {}],
          ], 'El plan: una cosa que cambio, una que mido, las demás iguales y cada prueba repetida.'),
          xpHaz('casillas', '¿Un paracaídas de juguete más **grande** tarda más en caer? Arma el plan.', { filas: [{ tex: 'lo que cambio', r: 'el tamaño' }, { tex: 'lo que mido', r: 'el tiempo' }, { tex: 'lo que dejo igual', r: 'la altura' }], fichas: ['el tamaño', 'el tiempo', 'la altura', 'mi opinión', 'el gusto'], pista: 'Una cosa la escoges distinta, otra la lees en el reloj y otra no debe estorbar.' }, 'Cambia el tamaño, se mide el tiempo y todos caen desde la misma altura.')],
        ['Errores al armar experimentos',
          xpMira('dibujo', 'Antes del examen, mira **tres errores** que dañan un experimento. Búscalos paso por paso.', { dib: malBien([['cambiar piso y altura', 'cambiar solo el piso'], ['solo con bolsa', 'con bolsa y sin ella'], ['medir una sola vez', 'repetir y promediar']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: cambiar dos cosas a la vez, como el piso y también la altura.', { f1: 1 }],
            ['Así no se sabe cuál de las dos movió el resultado.', {}],
            ['Error 2: no tener con qué comparar, como guardar todo en bolsa.', { f2: 1 }],
            ['Error 3: medir una sola vez y creerle sin revisar.', { f3: 1 }],
            ['Para cazarlos, mira en cada paso en qué se diferencian los grupos.', {}],
          ], 'Entre los grupos solo puede ser distinto lo que se prueba; además hay que comparar y repetir.'),
          xpHaz('hoja', '¿La bolsa de papel madura antes el aguacate? Toca el paso que **daña** la prueba.', { modo: 'toca', meta: [2], paras: [['Compra 6 aguacates verdes el mismo día'], ['Mete 3 en bolsa de papel y deja 3 afuera'], ['Pone la bolsa junto a la estufa y los otros en la nevera'], ['Cada día anota cuáles están blandos']], pista: 'Busca el paso donde los dos grupos dejan de ser iguales en algo que no es la bolsa.' }, 'El lugar también cambiaría: no se sabría si fue la bolsa o el calor.')]],
      },
      practica: {
        'Cambiar una sola cosa': ['indaga-macetas-justas'],
        'Paso a paso: repartir los papeles': ['indaga-vasos-pastilla'],
        'Más difícil: el grupo de control': ['indaga-reparte-grupos'],
        'Paso a paso: lo dice o se deduce': ['indaga-zona-probada'],
        'Paso a paso: pesar cada dato': ['indaga-dato-debilita'],
        'Paso a paso: diseñar y repetir': ['completa-solucion'],
        'Errores al armar experimentos': ['caza-error'],
      },
      cierre: 'Pregunta e hipótesis antes de medir; cambia una sola cosa, compara, repite y concluye solo lo que los datos muestran.',
    });
  }

  // ============================================================================================= 2 · datos y conclusiones
  {
    // Tres baldes que se llenan con una llave.
    const baldes = (v, K) => {
      const llave = R(v.m);
      let h = K.t(170, 20, llave ? 'cambio cuánto abro la llave' : 'cambio el color del balde', 'ta');
      [[60, v.a, v.x, 'ff'], [170, v.b, v.y, 'fa'], [280, v.c, v.z, 'fo']].forEach(([x, t, et, cls], i) => {
        h += K.p([[x - 34, 64], [x + 34, 64], [x + 26, 130], [x - 26, 130]], llave ? 'fc' : cls) + K.r(x - 24, 96, 48, 32, 'fa', 3);
        if (llave) h += K.r(x - 3 - i * 2, 34, 6 + i * 4, 30, 'fa', 2);
        h += K.t(x, 150, et, 's') + K.t(x, 172, t, 'b ta');
      });
      return h + K.t(170, 200, v.r || '', 's to');
    };
    // Bloques: una base de 3 y sus múltiplos.
    const veces = (v, K) => {
      let h = K.t(170, 18, v.r || '', 'ta') + K.l(20, 162, 320, 162, 'lm');
      [3, 6, 9, 12].forEach((n, i) => {
        const x = 56 + i * 76;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(x - 20, 152 - j * 9, 40, 8, i ? 'fg' : 'fa', 2);
        h += K.f(v.n - i, g + K.t(x, 180, n, '') + (i ? K.t(x, 152 - n * 9 + 2, `× ${i + 1}`, 's tg') : ''));
      });
      return h;
    };
    // Reloj de arena y sus dos series de datos.
    const arena = (v, K) => {
      const arenas = ['fG', 'fF', 'fo'][R(v.c)] || 'fG';
      let h = K.p([[28, 34], [86, 34], [57, 90]], 'fc') + K.p([[57, 90], [86, 146], [28, 146]], 'fc') + K.p([[40, 56], [74, 56], [57, 88]], arenas) + K.p([[57, 118], [74, 144], [40, 144]], arenas);
      [[v.a, 12, 'serie 1: color de la arena', 'amarilla, roja y verde', '30, 30 y 30 s'], [v.b, 90, 'serie 2: gramos de arena', '50, 100 y 150 g', '15, 30 y 45 s']].forEach(([f, y, t, d, r]) => {
        h += K.r(108, y, 226, 66, 'fc d', 8) + K.f(f, K.r(108, y, 226, 66, 'fc', 8) + K.t(221, y + 18, t, 's ta') + K.t(221, y + 38, d, 's') + K.t(221, y + 57, r, 's tg'));
      });
      return h + K.t(170, 180, v.t || '', 's to') + K.t(170, 200, v.u || '', 's to');
    };
    // Tres columnas: antes de medir, al medir y después.
    const momentos = (v, K) => {
      let h = K.ar(14, 28, 326, 28, 'lm');
      [['antes de medir', v.a, ['la gruesa', 'tardará', 'más'], 'hipótesis', 'fg'], ['al medir', v.b, ['fina: 28 s', 'gruesa:', '41 s'], 'dato', 'fa'], ['después', v.c, ['el grosor', 'cambia el', 'tiempo'], 'conclusión', 'fo']].forEach(([t, f, l, n, cls], i) => {
        const x = 62 + i * 108;
        h += K.t(x, 18, t, 's tm') + K.r(x - 50, 42, 100, 78, 'fc d', 8);
        h += K.f(f, K.r(x - 50, 42, 100, 78, cls, 8) + l.map((s, j) => K.t(x, 63 + j * 21, s, 's')).join('') + K.t(x, 142, n, ''));
      });
      return h + K.f(v.p, K.t(170, 172, '«tardará», futuro: es hipótesis', 's tg'));
    };
    // La sombra de un palo a lo largo del día y los cinco pasos.
    const sombra = (v, K) => {
      let h = K.l(8, 146, 172, 146, 'lm') + K.c(v.x, 28 + Math.abs(v.x - 95) * 0.35, 13, 'fG') + K.r(92, 84, 6, 62, 'fa', 2);
      h += K.l(95, 149, 95 + v.l, 149, 'lg gr') + K.t(90, 172, v.t || '', 's tg');
      ['1. pregunta', '2. hipótesis', '3. diseño', '4. medir', '5. concluir'].forEach((s, i) => {
        const y = 10 + i * 34;
        h += K.r(190, y, 140, 28, 'fc d', 8) + K.f(v.k - i, K.r(190, y, 140, 28, R(v.k) === i + 1 ? 'fa' : 'fc', 8) + K.t(260, y + 19, s, 's'));
      });
      return h;
    };
    // «Nada influye» frente a tres relojes.
    const tumbar = (v, K) => {
      let h = K.r(8, 12, 164, 38, 'fc', 14) + K.t(90, 36, '«nada influye»', '') + K.f(v.o, K.l(20, 18, 160, 44, 'lf gr'));
      [[v.x, 'repite: «casi igual»', 'ff'], [v.y, 'un dato: «50 g, 15 s»', 'ff'], [v.z, 'la tumba: «sube»', 'fo']].forEach(([f, s, cls], i) => {
        const y = 64 + i * 36;
        h += K.f(f, K.r(8, y, 164, 30, cls, 8) + K.t(90, y + 20, s, 's'));
      });
      h += K.l(188, 150, 330, 150, 'lm');
      [['50 g', 15], ['100 g', 30], ['150 g', 45]].forEach(([g, s], i) => {
        const x = 210 + i * 50, alto = s * 2 * v.a;
        h += K.r(x - 16, 150 - alto, 32, alto, 'fg', 3) + K.t(x, 168, g, 's') + K.f(v.a, K.t(x, 142 - alto, `${s} s`, 's ta'));
      });
      return h;
    };
    // Dos pares de relojes: cuántas cosas cambian.
    const pares = (v, K) => {
      let h = '';
      [[6, 'par A', v.a, [['fina', 'gruesa', 1], ['100 g', '100 g', 0], ['chico', 'chico', 0]], '1 diferencia: sirve'], [174, 'par B', v.b, [['gruesa', 'fina', 1], ['100 g', '100 g', 0], ['grande', 'chico', 1]], '2 diferencias: no']].forEach(([x, t, f, filas, fin], i) => {
        h += K.r(x, 6, 160, 112, 'fc d', 10) + K.t(x + 80, 24, t, 'ta');
        ['arena', 'cantidad', 'hueco'].forEach((n, j) => {
          const y = 50 + j * 26, [a, b, d] = filas[j];
          h += K.f(f, (v.c > 0.5 && d ? K.r(x + 58, y - 16, 98, 23, i ? 'ff' : 'fo', 6) : '') + K.t(x + 6, y, n, 's tm', 'start') + K.t(x + 82, y, a, 's') + K.t(x + 130, y, b, 's'));
        });
        h += K.f(v.c, K.t(x + 80, 138, fin, i ? 's tf' : 's to'));
      });
      return h + K.t(170, 162, v.r || '', 's ta');
    };
    // Un tanque que se llena a ritmo parejo.
    const tanque = (v, K) => {
      const alto = v.l / 55 * 130;
      let h = K.r(20, 20, 80, 130, 'fc', 6) + K.r(22, 150 - alto, 76, alto, 'fa', 3) + K.t(60, 170, `${R(v.l)} L`, 'ta');
      h += K.f(v.o, K.l(14, 20, 106, 20, 'lf gr') + K.t(60, 14, 'cabe 55 L', 's tf'));
      ['0 min: 15 L', '1 min: 19 L', '2 min: 23 L', '3 min: 27 L'].forEach((s, i) => { h += K.f(v.k - i, K.t(150, 36 + i * 22, s, 's', 'start')); });
      return h + K.t(220, 134, v.r || '', 's ta') + K.t(220, 156, v.s || '', 's tg') + K.t(220, 178, v.u || '', 's to');
    };
    // Una máquina que llena botellas: tiempo proporcional.
    const botellas = (v, K) => {
      let h = '';
      [3, 6, 9, 15].forEach((n, i) => {
        const y = 14 + i * 30;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(16 + j * 13, y + 5, 9, 18, 'fa', 3) + K.r(18 + j * 13, y, 5, 6, 'fa', 1);
        h += K.f(v.k - i, g + K.t(326, y + 18, `${n * 2} s`, i === 3 ? 'tg' : 'ta', 'end') + (n < 15 ? K.t(240, y + 18, `${n} botellas`, 's tm') : K.t(240, y + 18, '15', 's tm')));
      });
      return h + K.t(170, 150, v.r || '', 's ta') + K.t(170, 174, v.q || '', 's to');
    };

    xpDetalla('icf-cn-indaga-2', {
      antes: [
        ['Desde cero: ¿influye o no influye?',
          xpMira('dibujo', 'Una **variable** es algo que puede **cambiar**: un color, un largo, un tiempo. Se dice que **influye** si al moverla cambia el resultado.', { dib: baldes, v: { m: 0, a: '', b: '', c: '', x: 'rojo', y: 'azul', z: 'verde', r: '' }, alto: 208 }, [
            ['Vamos a cronometrar cuánto tarda en llenarse un balde.', {}],
            ['Primero cambio solo el color. Tarda 40, 40 y 40 segundos.', { a: '40 s', b: '40 s', c: '40 s' }],
            ['El tiempo quedó igual: el color no influye en el llenado.', { r: 'el color no influye' }],
            ['Ahora abro más la llave cada vez: 40, 30 y 20 segundos.', { m: 1, x: 'poco', y: 'medio', z: 'mucho', b: '30 s', c: '20 s', r: '' }],
            ['El tiempo bajó cada vez: abrir la llave sí influye. El tiempo disminuye.', { r: 'abrir más: el tiempo disminuye' }],
            ['Si el resultado creciera cada vez, se diría que aumenta.', { r: 'si creciera: aumenta' }],
          ], 'Influye si el resultado cambia cuando mueves la variable; si queda igual, no influye.'),
          xpHaz('casillas', 'Cada lista es un resultado mientras una variable iba **subiendo**. ¿Qué le pasó?', { filas: [{ tex: '7, 7 y 7', r: 'no cambia' }, { tex: '12, 15 y 19', r: 'aumenta' }, { tex: '50, 41 y 33', r: 'disminuye' }], fichas: ['no cambia', 'aumenta', 'disminuye', 'se duplica'], pista: 'Lee cada lista de izquierda a derecha: ¿los números suben, bajan o siguen iguales?' }, 'Iguales: no cambia. Cada vez más: aumenta. Cada vez menos: disminuye.')],
      ],
      luego: {
        'Desde cero: qué es un dato': [['Desde cero: doble, triple y cuádruple',
          xpMira('dibujo', 'Para comparar dos datos también se pregunta **cuántas veces** creció uno. Hay palabras para eso.', { dib: veces, v: { n: 1, r: '¿cuántas veces creció?' }, alto: 190 }, [
            ['No basta decir que creció: a veces importa cuántas veces.', {}],
            ['Partimos de un dato base: una torre de 3 bloques.', { r: 'base: 3' }],
            ['Duplicar es multiplicar por 2: de 3 se pasa a 6.', { n: 2, r: 'duplicar: 3 × 2 = 6' }],
            ['Triplicar es multiplicar por 3: de 3 se pasa a 9.', { n: 3, r: 'triplicar: 3 × 3 = 9' }],
            ['Cuadruplicar es multiplicar por 4: de 3 se pasa a 12.', { n: 4, r: 'cuadruplicar: 3 × 4 = 12' }],
            ['Para saber las veces, divide el nuevo entre el viejo: 12 entre 3 son 4.', { r: '12 ÷ 3 = 4 veces' }],
          ], 'Duplicar: por 2. Triplicar: por 3. Cuadruplicar: por 4. Las veces = dato nuevo ÷ dato viejo.'),
          xpHaz('casillas', 'Compara el número nuevo con el viejo y pon qué le pasó.', { filas: [{ tex: 'de $6$ a $12$', r: 'se duplicó' }, { tex: 'de $5$ a $15$', r: 'se triplicó' }, { tex: 'de $2$ a $8$', r: 'se cuadruplicó' }], fichas: ['se duplicó', 'se triplicó', 'se cuadruplicó', 'sumó 6'], pista: 'Divide el segundo número entre el primero y mira cuántas veces salió.' }, '$12 \\div 6 = 2$, $15 \\div 5 = 3$ y $8 \\div 2 = 4$.')]],
        'Leer la tendencia': [['Paso a paso: leer dos series',
          xpMira('dibujo', 'Una **serie** es un grupo de pruebas donde se mueve **una sola variable**. Mira un **reloj de arena** casero.', { dib: arena, v: { a: 0, b: 0, c: 0, t: '', u: '' }, alto: 208 }, [
            ['La arena cae por un hueco y se cronometra cuánto tarda.', {}],
            ['Serie 1: se cambia el color. Tarda 30, 30 y 30 segundos.', { a: 1, c: 1 }],
            ['Conclusión 1: al cambiar el color, el tiempo no cambia.', { t: 'otro color: el tiempo no cambia', c: 2 }],
            ['Serie 2: se echan 50, 100 y 150 g. Tarda 15, 30 y 45 segundos.', { b: 1, c: 0 }],
            ['Conclusión 2: al echar más arena, el tiempo aumenta.', { u: 'más arena: el tiempo aumenta' }],
            ['De 50 a 150 g es el triple, y de 15 a 45 s también. Haz las dos cuentas.', { t: '150 ÷ 50 = 3', u: '45 ÷ 15 = 3' }],
          ], 'Lee cada serie por separado y, para decir cuántas veces creció algo, haz su propia división.'),
          xpHaz('casillas', 'En una olla, **200, 400 y 600** mL de agua tardan **4, 6 y 8** minutos en hervir.', { filas: [{ tex: 'agua: de 200 a 600', r: '× 3' }, { tex: 'tiempo: de 4 a 8', r: '× 2' }, { tex: 'con más agua, el tiempo', r: 'aumenta' }], fichas: ['× 3', '× 2', 'aumenta', '× 4', 'no cambia'], pista: 'Divide cada dato final entre el inicial: el agua por un lado y el tiempo por el otro.' }, '$600 \\div 200 = 3$ y $8 \\div 4 = 2$: el tiempo aumenta, pero no igual que el agua.')]],
        'Qué se puede concluir': [['Paso a paso: dato, hipótesis, conclusión',
          xpMira('dibujo', 'En un informe hay tres clases de oración. Se distinguen preguntando **cuándo** se pudo decir cada una.', { dib: momentos, v: { a: 0, b: 0, c: 0, p: 0 }, alto: 184 }, [
            ['Ahora se compara arena fina con arena gruesa en el mismo reloj.', {}],
            ['Antes de medir: «la gruesa tardará más». Es una hipótesis.', { a: 1 }],
            ['Al medir: «la fina tardó 28 s y la gruesa 41». Son datos.', { b: 1 }],
            ['Después: «el grosor del grano cambia el tiempo». Es una conclusión.', { c: 1 }],
            ['Palabras como «tardará» o «debería» delatan una hipótesis.', { p: 1 }],
            ['Un número leído en un aparato es dato; la idea que junta datos, conclusión.', {}],
          ], 'Antes de medir: hipótesis. Lo leído en el aparato: dato. La idea que junta los datos: conclusión.'),
          xpHaz('hoja', 'Se estudia la sombra de un palo. Pon qué clase de oración es cada una.', { modo: 'margen', rotulos: ['dato', 'hipótesis', 'conclusión'], meta: [1, 2, 0], paras: [['Al mediodía la sombra debería ser más corta'], ['En general, la hora cambia el largo de la sombra'], ['A las 12 la sombra midió 20 cm']], pista: 'Mira cuál se dijo antes de medir, cuál trae una medida y cuál resume todo.' }, '«Debería» es hipótesis; la idea general es conclusión; los 20 cm son un dato.')],
        ['Paso a paso: el orden del método',
          xpMira('dibujo', 'Una investigación sigue un **orden**, llamado **método**: cada paso necesita lo que dejó el anterior.', { dib: sombra, v: { k: 0, x: 45, l: 55, t: '' }, alto: 184 }, [
            ['El tema de hoy: la sombra que hace un palo clavado en el patio.', {}],
            ['Uno, la pregunta: ¿la hora cambia el largo de la sombra?', { k: 1 }],
            ['Dos, la hipótesis: al mediodía la sombra será más corta.', { k: 2, x: 95, l: 8 }],
            ['Tres, el diseño: el mismo palo, en el mismo sitio, a varias horas.', { k: 3 }],
            ['Cuatro, medir: se anota la sombra por la mañana, al mediodía y de tarde.', { k: 4, x: 45, l: 55, t: '9 a. m.' }],
            ['Cinco, concluir: se comparan las medidas y se responde la pregunta.', { k: 5, x: 145, l: -50, t: '3 p. m.' }],
          ], 'Preguntar, suponer, diseñar, medir y concluir: no se puede medir sin saber antes qué se cambia.'),
          xpHaz('hoja', 'Estudio: ¿el piso cambia el rebote de una pelota? Pon el **orden** de cada acción.', { modo: 'margen', rotulos: ['1.º', '2.º', '3.º', '4.º'], meta: [2, 0, 3, 1], paras: [['Soltar la pelota en cada piso y medir'], ['Preguntarse si el piso cambia el rebote'], ['Comparar las alturas y responder'], ['Decidir que siempre se suelta desde 1 m']], pista: 'Piensa qué necesitas tener antes de poder medir y antes de poder comparar.' }, 'Preguntar, diseñar la prueba, medir y comparar para responder.')],
        ['Paso a paso: responder «nada influye»',
          xpMira('dibujo', 'A veces alguien concluye que **nada influye**. Para mostrarle que se equivoca, hay que escoger bien la frase.', { dib: tumbar, v: { a: 0, x: 0, y: 0, z: 0, o: 0 }, alto: 178 }, [
            ['Mateo mira el reloj de arena y dice: «aquí nada influye».', {}],
            ['Miremos los datos: con 50, 100 y 150 g tardó 15, 30 y 45 s.', { a: 1 }],
            ['Repetir lo que dijo Mateo no sirve: eso no lo desmiente.', { x: 1 }],
            ['Un dato suelto, «con 50 g tardó 15 s», no compara nada: tampoco lo desmiente.', { y: 1 }],
            ['Lo tumba un cambio claro: «con más arena, siempre tardó más».', { z: 1 }],
            ['Basta una variable que cambie el resultado siempre hacia el mismo lado.', { o: 1 }],
          ], 'Para tumbar «nada influye», muestra una variable que cambie el resultado siempre en el mismo sentido.'),
          xpHaz('hoja', 'Juan dice: «el sol no cambia nada al secar ropa». Toca la frase que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['Juan está seguro de que el sol no cambia nada'], ['Toda la ropa se lavó con el mismo jabón'], ['Los cuatro días, la ropa al sol secó antes que a la sombra'], ['Toda la ropa tendida era de algodón']], pista: 'Busca la frase donde, al cambiar el sol, el resultado cambia.' }, 'Al sol siempre secó antes: el sol sí influye.')]],
        'Repetir y medir bien': [['Paso a paso: una prueba que aísla',
          xpMira('dibujo', '**Aislar** una variable es lograr que sea **la única** que cambia entre las pruebas que comparas.', { dib: pares, v: { a: 0, b: 0, c: 0, r: '' }, alto: 170 }, [
            ['Quiero probar solamente si el grosor de la arena cambia el tiempo.', {}],
            ['Par A: igual cantidad e igual hueco; una arena fina y otra gruesa.', { a: 1 }],
            ['Par B: arena gruesa por un hueco grande y fina por uno chico.', { b: 1 }],
            ['Cuenta las diferencias de cada par: en A hay una; en B hay dos.', { c: 1 }],
            ['En B, si cambia el tiempo, no se sabe si fue la arena o el hueco.', { r: 'B mezcla dos variables' }],
          ], 'Una prueba sirve para estudiar una variable solo si esa es la única distinta.'),
          xpHaz('hoja', 'Quieres probar solo la **hora** en el largo de una sombra. Toca las **dos** pruebas que sirven.', { modo: 'toca', meta: [0, 2], paras: [['Mismo palo y mismo patio, a las 8 y a las 11'], ['Palo largo a las 8 y palo corto a las 12'], ['Un palo en un solo sitio, a cuatro horas distintas'], ['A las 9 en el patio y a las 4 sobre un techo inclinado']], pista: 'En cada prueba cuenta qué cambia además de la hora.' }, 'Sirven las que dejan igual el palo y el sitio, y solo cambian la hora.')]],
        'Más difícil: ir juntos no es causar': [['Paso a paso: predecir a ritmo parejo',
          xpMira('dibujo', '**Predecir** es calcular un dato que aún no se mide. Sirve si el cambio es **constante**: lo mismo cada vez.', { dib: tanque, v: { l: 15, k: 0, o: 0, r: '', s: '', u: '' }, alto: 188 }, [
            ['Un tanque tenía 15 litros cuando abrieron la llave.', {}],
            ['En los minutos 0, 1, 2 y 3 tenía 15, 19, 23 y 27 litros.', { k: 4, l: 27 }],
            ['Restas: sube 4, 4 y 4. Es constante; si fuera irregular, sería variable.', { r: 'sube 4 L cada minuto' }],
            ['Minuto 6: al comienzo súmale 6 veces 4. Primero 6 por 4, que es 24.', { s: '6 × 4 = 24', r: '¿y en el minuto 6?' }],
            ['Después 15 más 24: en el minuto 6 habrá 39 litros.', { l: 39, s: '15 + 24 = 39 L' }],
            ['El ritmo tiene límite: con 55 litros se llena y no sube más.', { o: 1, l: 55, r: 'tope: 55 L', s: '' }],
            ['En la estufa pasa igual: junto al mar, el agua hierve cerca de 100 °C y no se calienta más.', { r: 'el agua hierve', s: 'cerca de 100 °C', u: 'y ahí se queda' }],
          ], 'Ritmo parejo: al dato inicial súmale minutos × cambio por minuto. Y mira hasta dónde puede seguir.'),
          xpHaz('casillas', 'Una vela mide **18 cm** al encenderla y pierde **2 cm** cada hora.', { filas: [{ tex: 'altura a las 4 horas', r: '10 cm' }, { tex: 'se acaba a las', r: '9 horas' }], fichas: ['10 cm', '9 horas', '8 cm', '26 cm', '18 horas'], pista: 'Calcula cuánto pierde en 4 horas y réstalo. Para el final, mira cuántas veces caben 2 en 18.' }, 'En 4 horas pierde $4 \\times 2 = 8$ cm y quedan $18 - 8 = 10$. Dura $18 \\div 2 = 9$ horas.')],
        ['Paso a paso: ¿es proporcional?',
          xpMira('dibujo', 'Ya viste la relación **directa**: si una cantidad se **duplica**, la otra también. A eso se le llama ser **proporcional**.', { dib: botellas, v: { k: 0, r: '', q: '' }, alto: 186 }, [
            ['Una máquina llena botellas. Medimos cuántos segundos tarda.', { r: 'botellas y segundos' }],
            ['Llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s.', { k: 3 }],
            ['Doble de botellas, doble de tiempo: siempre son 2 s por botella.', { r: 'siempre 2 s por botella' }],
            ['Para 15 botellas: 15 es 5 veces 3, así que son 5 veces 6 s: 30 s.', { k: 4, r: '15 = 5 × 3, y 5 × 6 = 30 s' }],
            ['No sumes de a ojo: de 9 a 15 hay 6 botellas más, que piden 12 s más.', { q: '18 + 12 = 30 s' }],
            ['El tanque no era así: a los 3 min tenía 27 L y a los 6, 39 L, no el doble.', { r: 'el tanque no es proporcional' }],
          ], 'Si es proporcional, halla cuántas veces creció una cantidad y multiplica la otra por lo mismo.'),
          xpHaz('casillas', 'Una llave da **5 L en 2 minutos**, de forma proporcional.', { filas: [{ tex: 'tiempo para 20 L', r: '8 min' }, { tex: 'litros en 6 min', r: '15 L' }], fichas: ['8 min', '15 L', '17 min', '9 L', '24 min'], pista: 'Mira cuántas veces creció el dato que te dan y haz crecer el otro igual.' }, '20 L son 4 veces 5: $4 \\times 2 = 8$ min. 6 min son 3 veces 2: $3 \\times 5 = 15$ L.')],
        ['Errores al sacar conclusiones',
          xpMira('dibujo', 'Antes del examen, **tres errores** que se repiten al calcular y al concluir.', { dib: malBien([['8 cuadernos: 12 000', '4 × 6 000 = 24 000'], ['el tanque no se llena', 'vale hasta llenarse'], ['siempre pasa así', 'pasó en lo medido']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', {}],
            ['Error 1: sumar 6 000 una sola vez más y decir 12 000, sin mirar cuántas veces creció.', { f1: 1 }],
            ['8 es 4 veces 2: se paga 4 veces 6 000, o sea 24 000.', {}],
            ['Error 2: alargar una tendencia sin límite, como un tanque sin fondo.', { f2: 1 }],
            ['Error 3: decir «siempre» cuando solo se midieron unos casos.', { f3: 1 }],
          ], 'Revisa cuántas veces creció, hasta dónde vale la tendencia y qué se midió de verdad.'),
          xpHaz('hoja', 'Una impresora sacó **10** hojas en 30 s y **30** hojas en 90 s. Toca las **dos** conclusiones bien hechas.', { modo: 'toca', meta: [0, 2], paras: [['Para 20 hojas gastaría unos 60 s'], ['Dentro de diez años seguirá igual de rápida'], ['En lo medido, gastó 3 s por hoja'], ['Es rápida porque es nueva']], pista: 'Descarta lo que habla del futuro lejano o de una causa que nadie probó.' }, 'Son 3 s por hoja y $20 \\times 3 = 60$ s; los años y la causa no se midieron.')]],
      },
      practica: {
        'Desde cero: ¿influye o no influye?': ['indaga-barras-dicen'],
        'Paso a paso: leer dos series': ['indaga-pendulo-doble'],
        'Paso a paso: una prueba que aísla': ['indaga-secado-aisla'],
        'Más difícil: ir juntos no es causar': ['indaga-calor-detras'],
        'Paso a paso: predecir a ritmo parejo': ['indaga-carro-cuerda'],
        'Paso a paso: ¿es proporcional?': ['completa-solucion'],
        'Errores al sacar conclusiones': ['caza-error'],
      },
      cierre: 'Lee cada serie, compara cuántas veces cambió, concluye solo lo medido y revisa hasta dónde vale la tendencia.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-materia.js
// Lecciones muy detalladas del mundo «icf-cn-materia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Materia y Mezclas», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color, segundo renglón?].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 34, alto = paso - 6, y0 = o.y || 8;
    let h = '';
    filas.forEach(([k, s, f, s2], i) => {
      const y = y0 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8);
      h += K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + (s2 ? K.t(170, y + alto / 2 - 3, s, 's') + K.t(170, y + alto / 2 + 12, s2, 's') : K.t(170, y + alto / 2 + 4, s, 's')));
    });
    return h;
  };
  // Un vaso: borde, líquido, puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0, fondo = 0, tono = 'fa') => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, tono, 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 24), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };

  // ================================================================================== 1 · estados y propiedades
  {
    // Balanza, cubito y termómetro.
    const tresMedidas = (v, K) => {
      let h = '';
      [[10, 'masa'], [120, 'volumen'], [230, 'temperatura']].forEach(([x, s]) => { h += K.r(x, 10, 100, 142, 'fc d', 10) + K.t(x + 50, 30, s, 'ta'); });
      h += K.f(v.m, K.r(36, 62, 48, 28, 'fg', 5) + K.r(22, 92, 76, 8, 'fz', 3) + K.r(34, 100, 52, 20, 'fa', 5) + K.t(60, 142, 'gramos: g', 's'));
      h += K.f(v.u, K.p([[150, 70], [180, 70], [180, 100], [150, 100]], 'fa') + K.p([[150, 70], [162, 58], [192, 58], [180, 70]], 'fa') + K.p([[180, 70], [192, 58], [192, 88], [180, 100]], 'fa') + K.t(170, 142, 'cm³', 's'));
      h += K.f(v.u - 1, K.t(170, 120, 'lado: 1 cm', 's tm'));
      h += K.f(v.t, K.r(273, 46, 14, 62, 'fc', 7) + K.r(276, 76, 8, 38, 'fF', 3) + K.c(280, 116, 11, 'fF') + K.t(280, 142, 'grados: °C', 's'));
      return h + K.f(v.r, K.t(170, 176, 'masa, espacio y qué tan caliente', 's tg'));
    };
    // Los tres estados y una olla que hierve.
    const estados = (v, K) => {
      let h = '';
      [[10, 'sólido'], [120, 'líquido'], [230, 'gas']].forEach(([x, s], i) => {
        h += K.r(x, 28, 100, 80, 'fn', 8) + K.t(x + 50, 18, s, 'ta');
        let d = '';
        if (i === 0) for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) d += K.c(x + 26 + a * 12, 72 + b * 12, 5.5, 'fA');
        if (i === 1) d += VV.particulas(x + 5, 66, 90, 40, 18, { r: 5.5, a: 8, t: 1.6, semilla: 4, tono: 'fA' });
        if (i === 2) d += VV.particulas(x + 5, 33, 90, 70, 8, { r: 5.5, a: 28, t: 0.7, semilla: 9, tono: 'fA' });
        h += K.f(v.k - i, d);
      });
      h += K.f(v.d, K.r(100, 120, 140, 78, 'fn', 8) + K.t(52, 156, 'olla que', 's') + K.t(52, 172, 'hierve', 's') + VV.particulas(108, 168, 124, 28, 14, { r: 5, a: 7, semilla: 2, tono: 'fA' }));
      return h + K.f(v.d - 1, VV.particulas(108, 124, 124, 36, 4, { r: 5, a: 18, t: 0.7, semilla: 8, tono: 'fG' }) + K.t(290, 156, 'líquido', 's ta') + K.t(290, 172, 'y gas', 's tg'));
    };
    // Dos columnas de cambios: físico y químico.
    const cambios = (v, K) => {
      let h = K.r(8, 8, 158, 42, 'fc d', 8) + K.r(174, 8, 158, 42, 'fc d', 8);
      h += K.f(v.a, K.r(8, 8, 158, 42, 'fa', 8) + K.t(87, 25, 'físico', 's') + K.t(87, 42, 'la misma sustancia', 's'));
      h += K.f(v.c, K.r(174, 8, 158, 42, 'ff', 8) + K.t(253, 25, 'químico', 's') + K.t(253, 42, 'sustancias nuevas', 's'));
      h += K.f(v.b, `<path class="xl la gr" d="M46 90 Q87 56 128 90"/>` + K.t(87, 110, 'estirar un caucho', 's') + K.t(87, 127, 'sigue siendo caucho', 's ta'));
      h += K.f(v.d, `<ellipse class="xf fc" cx="253" cy="76" rx="40" ry="17"/>` + K.c(253, 76, 10, 'fG') + K.t(253, 110, 'fritar un huevo', 's') + K.t(253, 127, 'ya son otras', 's tf'));
      return h + K.f(v.e, K.p([[46, 150], [78, 144], [70, 168]], 'fa') + K.p([[90, 146], [118, 158], [88, 170]], 'fa') + K.t(224, 155, 'vidrio roto: sigue', 's') + K.t(224, 171, 'siendo vidrio', 's'));
    };
    // Tres oraciones de un párrafo y el oficio de cada una.
    const porque = (v, K) => {
      let h = '';
      [['Al salir del río, Ana sintió frío.', '', 'b', 'dato'], ['El agua de su piel, al evaporarse,', 'toma energía de la piel.', 'c', 'causa'], ['Por eso un trapo húmedo refresca', 'una frente caliente.', 'd', 'otro caso']].forEach(([a, b, k, r], i) => {
        const y = 8 + i * 52;
        h += K.r(8, y, 254, 44, 'fc d', 8) + K.f(v.a, b ? K.t(135, y + 19, a, 's') + K.t(135, y + 35, b, 's') : K.t(135, y + 27, a, 's'));
        h += K.f(v[k], K.r(268, y + 8, 68, 28, k === 'c' ? 'fo' : 'fz', 8) + K.t(302, y + 27, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 184, '¿por qué? busca la causa', 's tg'));
    };
    // Tres datos y la palabra que sale de cada comparación.
    const ajustar = (v, K) => {
      let h = '';
      [8, 72, 136].forEach(y => { h += K.r(8, y, 324, 56, 'fc d', 10); });
      h += K.f(v.a, K.t(112, 30, 'sopa: 20 °C, luego 60 °C', 's') + K.t(112, 50, '4 minutos después', 's tm') + K.r(232, 20, 92, 32, 'ff', 8) + K.t(278, 40, 'subió', 's'));
      h += K.f(v.b, K.t(112, 94, 'miel, 10 cm³: 14 g', 's tg') + K.t(112, 114, 'agua, 10 cm³: 10 g', 's ta'));
      h += K.f(v.c, K.r(232, 84, 92, 32, 'fg', 8) + K.t(278, 104, 'más densa', 's'));
      h += K.f(v.d, K.t(112, 158, 'hielo al sol: 50 g', 's') + K.t(112, 178, 'luego quedan 20 g', 's tm') + K.r(232, 148, 92, 32, 'fa', 8) + K.t(278, 168, 'bajó', 's'));
      return h + K.f(v.e, K.t(170, 212, 'cada palabra sale de comparar', 's to'));
    };
    // Dos jeringas tapadas: aire y agua.
    const jeringas = (v, K) => {
      const jeringa = (x, baja, gas) => {
        const top = 66 + baja;
        let s = K.r(x - 30, 46, 60, 104, 'fn', 6) + K.r(x - 27, top + 8, 54, 139 - top, gas ? 'fc' : 'fa', 3) + K.r(x - 27, top, 54, 8, 'fz', 2) + K.r(x - 4, top - 28, 8, 28, 'fz', 2) + K.r(x - 20, top - 36, 40, 8, 'fz', 3) + K.r(x - 10, 150, 20, 8, 'fF', 3);
        if (gas) s += VV.particulas(x - 24, top + 10, 48, 135 - top, 8, { r: 4, a: 8, semilla: 5, tono: 'fA' });
        else for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) s += K.c(x - 20 + i * 10, top + 15 + j * 10, 4.5, 'fA');
        return s;
      };
      let h = K.f(v.a, K.t(170, 18, '¿se aprietan igual?', 's tg'));
      h += K.f(v.b, jeringa(90, 44 * v.c, true) + jeringa(250, 3 * v.d, false) + K.t(90, 176, 'aire', '') + K.t(250, 176, 'agua', ''));
      h += K.f(v.c, K.t(90, 195, 'baja bastante', 's tg')) + K.f(v.d, K.t(250, 195, 'casi no baja', 's tf'));
      return h + K.f(v.e, K.t(170, 216, 'la frase queda desmentida', 's to'));
    };
    // 45 g repartidos en 50 cubitos.
    const vela = (v, K) => {
      let h = K.f(v.a, K.t(170, 20, 'vela: 45 g en 50 cm³', 'tg'));
      for (let k = 0; k < 50; k++) {
        const x = 51 + (k % 10) * 24, y = 32 + Math.floor(k / 10) * 18;
        h += K.r(x, y, 22, 16, 'fc', 3) + K.r(x, y + 16 - 14.4 * v.b, 22, 14.4 * v.b, 'fg', 2);
      }
      h += K.f(v.c, K.t(170, 140, 'en cada cm³: 0.9 g', 's tg'));
      h += K.f(v.d, K.r(40, 150, 260, 54, 'fn', 8) + K.r(43, 168, 254, 33, 'fa', 5) + K.t(236, 190, 'agua: 1 g/cm³', 's'));
      return h + K.f(v.e, K.r(70, 160, 56, 18, 'fg', 6) + K.t(170, 222, '0.9 es menor que 1: flota', 's to'));
    };

    xpDetalla('icf-cn-materia-1', {
      antes: [
        ['Desde cero: masa, volumen y temperatura',
          xpMira('dibujo', 'Antes de empezar, tres palabras que se usan para medir las cosas: **masa**, **volumen** y **temperatura**.', { dib: tresMedidas, v: { m: 0, u: 0, t: 0, r: 0 }, alto: 188 }, [
            ['A una misma cosa se le pueden hacer tres preguntas muy distintas.', {}],
            ['Masa: cuánta cosa hay en un objeto. Se mide con una balanza, en gramos, g.', { m: 1 }],
            ['Volumen: cuánto espacio ocupa. Se puede medir en centímetros cúbicos, cm³.', { u: 1 }],
            ['Un centímetro cúbico es el espacio de un cubito de 1 cm de lado.', { u: 2 }],
            ['Temperatura: qué tan caliente está algo. Se mide en grados Celsius, °C.', { t: 1 }],
            ['Una no reemplaza a otra: algo grande y frío puede tener poca masa.', { r: 1 }],
          ], 'Masa en gramos, volumen en cm³ y temperatura en °C: tres medidas distintas.'),
          xpHaz('hoja', 'Pon al margen qué se está midiendo en cada frase.', { modo: 'margen', rotulos: ['volumen', 'masa', 'temperatura'], meta: [1, 2, 0], paras: [['Una panela marca 450 g en la balanza'], ['Un jarabe está a 18 °C'], ['Una caja ocupa 300 cm³']], pista: 'Mira la unidad que acompaña a cada número.' }, 'Gramos: masa. Grados: temperatura. Centímetros cúbicos: volumen.')],
      ],
      luego: {
        'Partículas': [
          ['Paso a paso: cada estado y sus partículas',
            xpMira('dibujo', 'Una misma materia puede estar **sólida**, **líquida** o **gaseosa**: son sus **estados**. Míralos despacio.', { dib: estados, v: { k: 0, d: 0 }, alto: 206 }, [
              ['Los círculos son partículas: así se dibujan, porque son demasiado pequeñas para verlas.', {}],
              ['Sólido: están juntas y cada una vibra en su puesto. Conserva su forma.', { k: 1 }],
              ['Líquido: siguen juntas, pero resbalan. Toma la forma del vaso.', { k: 2 }],
              ['Gas: están lejos y libres. Se riega por todo el recipiente.', { k: 3 }],
              ['A veces hay dos estados a la vez. En una olla que hierve hay líquido.', { d: 1 }],
              ['Y también gas: unas resbalan juntas y otras ya vuelan separadas.', { d: 2 }],
            ], 'Sólido: vibran en su puesto. Líquido: resbalan. Gas: libres. En un cambio pueden convivir dos.'),
            xpHaz('hoja', 'Pon al margen el estado de cada cosa.', { modo: 'margen', rotulos: ['gas', 'líquido', 'sólido'], meta: [2, 0, 1], paras: [['Un anillo guardado en un cajón'], ['El aire encerrado en un balón'], ['La leche quieta en una jarra']], pista: 'Pregunta cuál conserva su forma, cuál toma la del recipiente y cuál lo llena todo.' }, 'El anillo es sólido, el aire es gas y la leche es líquida.')],
          ['Paso a paso: cambio físico o químico',
            xpMira('dibujo', 'Las cosas cambian de dos maneras: con un cambio **físico** o con un cambio **químico**.', { dib: cambios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 182 }, [
              ['Una sustancia es una clase de materia, como el agua, la sal o el cobre.', {}],
              ['Cambio físico: cambia la forma o el estado, pero la sustancia sigue siendo la misma.', { a: 1 }],
              ['Estiras un caucho: cambia de forma y sigue siendo caucho. Es físico.', { b: 1 }],
              ['Cambio químico: aparecen sustancias nuevas, distintas de las del comienzo.', { c: 1 }],
              ['Al fritar un huevo, sus sustancias se transforman en otras. Es químico.', { d: 1 }],
              ['No basta que se vea distinto: un vidrio roto sigue siendo vidrio.', { e: 1 }],
            ], 'Pregunta decisiva: al final, ¿es la misma sustancia? Sí: físico. No, hay otras: químico.'),
            xpHaz('hoja', 'Toca los **dos** cambios **químicos**.', { modo: 'toca', meta: [1, 3], paras: [['Una olla de aluminio se abolla'], ['La leche olvidada fuera de la nevera se agria'], ['Se moldea una figura de plastilina'], ['La masa de un pan se hornea y se dora']], pista: 'En cada caso pregunta si al final hay una sustancia distinta o solo otra forma.' }, 'La leche agria y el pan dorado tienen sustancias nuevas; abollar y moldear solo cambian la forma.')],
        ],
        'El tramo plano': [['Paso a paso: la oración que dice por qué',
          xpMira('dibujo', 'Un **párrafo** es un bloque de texto y cada **oración** termina en punto. No todas hacen lo mismo.', { dib: porque, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 194 }, [
            ['A veces piden la oración que explica por qué pasa algo.', {}],
            ['Mira este párrafo corto, de tres oraciones, sobre una tarde en el río.', { a: 1 }],
            ['La primera cuenta lo que pasó. Es un dato: no dice la causa.', { b: 1 }],
            ['La segunda dice la causa: para evaporarse, o sea pasar a gas, toma energía.', { c: 1 }],
            ['La tercera lleva la idea a otro caso. Tampoco es la explicación.', { d: 1 }],
            ['Pregunta «¿por qué?» y quédate con la oración que responde.', { e: 1 }],
          ], 'La oración que explica da la causa; las otras cuentan un dato o aplican la idea.'),
          xpHaz('hoja', 'Toca la oración que explica **por qué** se infló el globo.', { modo: 'toca', meta: [1], paras: [['Una botella con un globo en la boca se metió en agua caliente'], ['El aire caliente se mueve más, ocupa más espacio y empuja el globo'], ['El globo era rojo y quedó inflado un rato']], pista: 'Descarta lo que solo cuenta qué se hizo o cómo se veía.' }, 'La causa es el aire caliente, que necesita más espacio.')]],
        'Densidad': [['Paso a paso: ajustar una frase a los datos',
          xpMira('dibujo', 'Una frase sobre un experimento solo puede decir lo que sus **datos** muestran. Vamos a completar tres.', { dib: ajustar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Primero se leen los datos; después se escoge la palabra que encaja.', {}],
            ['Una sopa marca 20 °C y luego 60: la temperatura subió.', { a: 1 }],
            ['Para comparar densidades, toma el mismo volumen: 10 cm³ de cada líquido.', { b: 1 }],
            ['La miel tiene 14 g y el agua 10: la miel es más densa.', { c: 1 }],
            ['Un hielo al sol pasa de 50 g a 20 g: la cantidad de hielo bajó.', { d: 1 }],
            ['Subió, más densa, bajó: cada palabra salió de comparar dos datos.', { e: 1 }],
          ], 'Compara dos datos y elige la palabra: subió, bajó o no cambió; más, igual o menos.'),
          xpHaz('hoja', 'En 10 cm³: alcohol 8 g y agua 10 g. Un agua pasó de 15 a 40 °C. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [1, 2], paras: [['El alcohol es más denso que el agua'], ['La temperatura del agua subió 25 grados'], ['En igual volumen, el alcohol tiene menos masa'], ['El agua llegó a hervir junto al mar']], pista: 'Resta las temperaturas y compara los gramos de los dos líquidos.' }, '$40 - 15 = 25$, y 8 g son menos que 10 g en el mismo volumen.')]],
        'Más difícil: evaporar no es hervir': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar con un hecho que una frase es falsa. Probemos con dos **jeringas**.', { dib: jeringas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Vamos a poner a prueba una frase y buscar un hecho que choque con ella.', {}],
              ['Frase: «el aire y el agua se aprietan igual». La palabra clave es apretar.', { a: 1 }],
              ['Dos jeringas tapadas, con aire y con agua. Se empuja el émbolo, la parte móvil.', { b: 1 }],
              ['Con aire, el émbolo baja: entre las partículas del gas queda mucho espacio.', { c: 1 }],
              ['Con agua casi no se mueve: sus partículas ya están muy juntas.', { d: 1 }],
              ['El hecho «el agua casi no se deja apretar» tumba la frase.', { e: 1 }],
            ], 'Para desmentir: toma la palabra clave y busca un hecho sobre eso que diga lo contrario.'),
            xpHaz('hoja', 'Frase falsa: «un sólido toma la forma del vaso». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El jugo se puede pasar de un vaso a otro'], ['Una piedra conserva su forma al meterla en un vaso'], ['Hay vasos de vidrio y de plástico']], pista: 'Busca el hecho que no puede ser cierto al mismo tiempo que la frase.' }, 'La piedra es un sólido y no tomó la forma del vaso.')],
          ['Paso a paso: calcular una densidad',
            xpMira('dibujo', 'La **densidad** es la masa que le toca a cada cm³. Se calcula **dividiendo**: masa entre volumen.', { dib: vela, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 230 }, [
              ['Su unidad es g/cm³, que se lee gramos por cada centímetro cúbico.', {}],
              ['Una vela tiene 45 g de masa y ocupa 50 cm³.', { a: 1 }],
              ['Dividir es repartir en partes iguales: 45 gramos entre 50 cubitos.', { b: 1 }],
              ['A cada cubito le tocan 0.9 gramos: su densidad es 0.9 g/cm³.', { c: 1 }, '$45 \\div 50 = 0.9$'],
              ['El agua tiene 1 g/cm³: contra ese número se compara.', { d: 1 }],
              ['0.9 es menor que 1, así que flota. Lo que pasa de 1 se hunde.', { e: 1 }],
            ], 'Densidad: masa entre volumen. Menor que la del agua, flota; mayor, se hunde.'),
            xpHaz('dibujo', 'Un bloque ocupa **40 cm³**. Pon la **masa** que le da una densidad de **2 g/cm³**.', { dib: (v, K) => K.r(110, 24, 120, 74, 'fa', 8) + K.t(170, 56, '40 cm³', 'b') + K.t(170, 84, `${R(v.m)} g`, 'b tg') + K.r(90, 102, 160, 8, 'fz', 3) + K.t(170, 134, 'densidad que se busca: 2 g/cm³', 's tm'), v: { m: 10 }, metas: { m: 80 }, alto: 200,
              manijas: [{ k: 'm', min: 10, max: 150, paso: 10, et: 'masa (g)' }], pista: 'Cada uno de los 40 cubitos debe recibir los mismos gramos que pide la densidad.' }, '$80 \\div 40 = 2$ g/cm³, más que el agua: ese bloque se hunde.')],
          ['Errores sobre la materia',
            xpMira('dibujo', 'Antes del final, mira **cuatro errores** muy comunes sobre la materia y sus cambios.', { dib: (v, K) => malBien([['la partícula crece', 'cambia la separación'], ['el vapor desaparece', 'pasa al aire'], ['más espacio, más masa', 'son cosas distintas'], ['tapado gana materia', 'nada entra ni sale']])(v, K) + K.f(v.w, K.t(170, 196, 'el agua, al congelarse, ocupa más', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, w: 0 }, alto: 208 }, [
              ['Error 1: creer que al calentar cada partícula crece. Cambia la separación.', { f1: 1 }],
              ['Error 2: creer que lo evaporado desaparece. Pasó al aire como gas.', { f2: 1 }],
              ['Error 3: creer que ocupar más es tener más masa. Una almohada esponjada pesa igual.', { f3: 1 }],
              ['Error 4: creer que un frasco tapado gana materia al calentarlo. Nada entra ni sale.', { f4: 1 }],
              ['Un dato especial: el agua, al congelarse, ocupa un poco más de espacio.', { w: 1 }],
            ], 'Masa y volumen son distintos: sin que nada entre ni salga, la masa se queda igual.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una bolsa cerrada con 200 g de mantequilla sigue en 200 g al derretirse'], ['Al calentar un clavo, cada partícula se agranda'], ['Cuando un trapo se seca, su agua sigue existiendo, repartida en el aire'], ['Calentar un frasco tapado le agrega materia']], pista: 'Revisa si algo entra o sale, y qué les pasa de verdad a las partículas.' }, 'Cerrada, la masa no cambia; lo evaporado sigue existiendo en el aire.')],
        ],
      },
      practica: {
        'Paso a paso: cada estado y sus partículas': ['materia-frascos-estado'],
        'Paso a paso: cambio físico o químico': ['materia-vela-balanza'],
        'El tramo plano': ['materia-curva-calor'],
        'Densidad': ['materia-flota-capas'],
        'Más difícil: evaporar no es hervir': ['materia-olla-altura'],
        'Paso a paso: calcular una densidad': ['completa-solucion'],
        'Errores sobre la materia': ['caza-error'],
      },
      cierre: 'El estado depende del movimiento; en lo físico la sustancia sigue; al cambiar de estado hay tramo plano; densidad: masa entre volumen.',
    });
  }

  // ====================================================================================== 2 · mezclas y separación
  {
    // Un vinagre y un bronce parejos, y dos mezclas con partes.
    const parejas = (v, K) => {
      let h = '';
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 92, 'fc d', 10) + K.f(f, K.r(x, y, 158, 92, 'fc', 10) + dib + K.t(x + 79, y + 82, rot, 's'));
      h += caja(8, 8, v.a, 'vinagre: homogénea', vaso(K, 54, 16, 66, 50, 0.75));
      h += caja(174, 8, v.b, 'bronce: homogénea', K.r(224, 20, 58, 44, 'fg', 6));
      let ar = vaso(K, 54, 112, 66, 52, 0.75, 0, 0);
      [[68, 138], [84, 150], [100, 134], [74, 154], [104, 152]].forEach(([x, y]) => { ar += K.c(x, y, 5, 'fo'); });
      h += caja(8, 106, v.c, 'caldo con arvejas', ar);
      let gr = '';
      for (let i = 0; i < 12; i++) gr += i % 2 ? K.c(210 + (i % 6) * 17, 128 + Math.floor(i / 6) * 24, 7, 'fz') : K.r(204 + (i % 6) * 17, 122 + Math.floor(i / 6) * 24, 12, 12, 'fg', 4);
      h += caja(174, 106, v.d, 'café y maíz en grano', gr);
      return h + K.f(v.e, K.t(170, 216, 'pareja no quiere decir pura', 's tg'));
    };
    // Cada método con la diferencia que usa.
    const metodoProp = (v, K) => {
      let h = K.t(68, 18, 'mezcla', 's tm') + K.t(172, 18, 'diferencia', 's tm') + K.t(274, 18, 'método', 's tm');
      [['a', 'hierro en harina', 'lo atrae', 'imán'], ['b', 'semillas en jugo', 'tamaño', 'filtro o colador'], ['c', 'vinagre y aceite', 'densidad', 'decantación'], ['d', 'agua y metanol', 'hervor', 'destilación']].forEach(([k, caso, dif, met], i) => {
        const y = 26 + i * 40;
        h += K.r(8, y, 120, 32, 'fc d', 8) + K.r(134, y, 76, 32, 'fc d', 8) + K.r(216, y, 116, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 120, 32, 'fc', 8) + K.t(68, y + 20, caso, 's') + K.r(134, y, 76, 32, 'fg', 8) + K.t(172, y + 20, dif, 's') + K.r(216, y, 116, 32, 'fo', 8) + K.t(274, y + 20, met, 's'));
      });
      return h + K.f(v.e, K.t(170, 204, 'metanol: 65 °C · agua: 100 °C', 's ta'));
    };
    // Un relato con palabras guía.
    const relato = (v, K) => {
      let h = '';
      [['a', 'Primero', 'se cuela: salen las piedras'], ['b', 'Después', 'reposa: el barro baja'], ['c', 'Luego', 'el agua clara pasa a otro balde'], ['d', 'Al final', 'esa agua se hierve']].forEach(([k, g, s], i) => {
        const y = 10 + i * 42;
        h += K.r(8, y, 78, 34, 'fc d', 8) + K.r(92, y, 240, 34, 'fc d', 8) + K.f(v[k], K.r(8, y, 78, 34, 'fg', 8) + K.t(47, y + 22, g, 's') + K.r(92, y, 240, 34, 'fa', 8) + K.t(212, y + 22, s, 's'));
        if (i) h += K.f(v[k], K.ar(47, y - 8, 47, y, 'lg'));
      });
      return h + K.f(v.e, K.t(170, 196, 'cada paso necesita el anterior', 's to'));
    };
    // Tres escalones.
    const escalones = (v, K) => {
      let h = K.r(8, 8, 324, 46, 'fc d', 10) + K.f(v.a, K.t(170, 27, 'había 100 g de mezcla', 's') + K.t(170, 45, 'el imán sacó 30 g de hierro', 's'));
      [['b', 'lo dice', '«salieron 30 g de hierro»', 'fo'], ['c', 'se deduce', '«quedaron 70 g»', 'fg'], ['d', 'ni dice ni deja ver', '«el hierro era nuevo»', 'ff']].forEach(([k, r, s, f], i) => {
        const y = 64 + i * 46;
        h += K.r(8, y, 132, 38, 'fc d', 8) + K.r(146, y, 186, 38, 'fc d', 8) + K.f(v[k], K.r(8, y, 132, 38, f, 8) + K.r(146, y, 186, 38, 'fc', 8) + K.t(239, y + 24, s, 's')) + K.t(74, y + 24, r, 's');
      });
      return h + K.f(v.e, K.t(170, 216, 'deducir no es imaginar', 's to'));
    };
    // Balanza de una idea con tres datos.
    const balanzaAceite = (v, K) => {
      const g = v.d * 4 - v.c * 10;   // el contraejemplo pesa más que un caso a favor
      let h = K.f(v.b, K.r(30, 8, 280, 30, 'fg', 8) + K.t(170, 28, '«el aceite siempre queda debajo»', 's'));
      h += K.l(80, 82 + g, 260, 82 - g, 'gr') + K.p([[156, 122], [184, 122], [170, 84]], 'fz');
      h += K.f(v.a, K.t(80, 60 + g, 'apoya', 's to') + K.t(260, 60 - g, 'debilita', 's tf'));
      h += K.f(v.c, K.r(180, 130, 152, 40, 'ff', 8) + K.t(256, 147, 'el aceite de cocina', 's') + K.t(256, 163, 'quedó arriba', 's'));
      h += K.f(v.d, K.r(8, 130, 152, 40, 'fo', 8) + K.t(84, 147, 'el aceite de clavo', 's') + K.t(84, 163, 'quedó debajo', 's'));
      return h + K.f(v.e, K.r(70, 180, 200, 30, 'fc', 8) + K.t(170, 200, '«era amarillo»: no pesa', 's tm'));
    };
    // 15 g de azúcar en 285 g de agua.
    const parte = (v, K) => {
      let h = K.f(v.a, K.r(20, 40, 15, 40, 'fg', 3) + K.r(35, 40, 285, 40, 'fa', 3) + K.t(20, 30, 'azúcar: 15 g', 's tg', 'start') + K.t(220, 30, 'agua: 285 g', 's ta'));
      h += K.f(v.b, K.cota(20, 98, 320, 98, 'en total: 300 g', 'to'));
      h += K.f(v.c, K.t(170, 146, '15 ÷ 300 = 0.05', 'b tg'));
      h += K.f(v.d, K.t(170, 176, '0.05 × 100 = 5 %', 'b to'));
      return h + K.f(v.e, K.t(170, 204, '5 g en cada 100 g de mezcla', 's tm'));
    };

    xpDetalla('icf-cn-materia-2', {
      antes: [
        ['Desde cero: las propiedades son pistas',
          xpMira('dibujo', 'Para separar cosas revueltas hay que conocer sus **propiedades**: lo que se puede observar o medir de cada una.', { dib: renglones([['a', 'color y olor: se notan sin aparatos', 'fc'], ['b', 'imán: atrae el hierro, no la madera', 'fz'], ['c', 'densidad: decide qué queda encima', 'fg'], ['d', 'ebullición: a qué temperatura hierve', 'ff'], ['e', 'disolverse: repartirse sin verse', 'fa']], { paso: 38 }), v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Una propiedad es una seña que ayuda a distinguir una sustancia de otra.', { a: 1 }],
            ['Otra seña: un imán atrae el hierro, pero no atrae la madera.', { b: 1 }],
            ['Densidad es la masa de cada cm³: lo menos denso tiende a quedar arriba.', { c: 1 }],
            ['Temperatura de ebullición: a la que hierve. El agua, a 100 °C junto al mar.', { d: 1 }],
            ['Disolverse es repartirse en un líquido hasta no ver granos, como la sal.', { e: 1 }],
          ], 'Cada sustancia tiene sus señas: color, imán, densidad, hervor y si se disuelve.'),
          xpHaz('hoja', 'Pon al margen lo que le pasa a cada cosa.', { modo: 'margen', rotulos: ['se disuelve', 'lo atrae el imán', 'flota en agua'], meta: [1, 2, 0], paras: [['Una puntilla de hierro'], ['Un corcho'], ['Una cucharada de azúcar revuelta en agua']], pista: 'Imagina cada cosa cerca de un imán y dentro de un vaso de agua.' }, 'La puntilla es atraída, el corcho flota y el azúcar se disuelve.')],
      ],
      luego: {
        'Mezcla o compuesto': [['Paso a paso: pareja o con partes',
          xpMira('dibujo', 'Una mezcla es **homogénea** si se ve igual en todas partes, y **heterogénea** si se distinguen sus partes.', { dib: parejas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Una sola pregunta decide: mirando de cerca, ¿todo se ve igual?', {}],
            ['Vinagre: agua y ácido acético. Se ve igual en todas partes: homogénea.', { a: 1 }],
            ['Bronce: cobre y estaño fundidos juntos. También se ve parejo: homogénea.', { b: 1 }],
            ['Un caldo con arvejas deja ver las arvejas aparte: heterogénea.', { c: 1 }],
            ['Granos de café y de maíz revueltos se distinguen uno por uno: heterogénea.', { d: 1 }],
            ['Homogénea no quiere decir pura: puede llevar varias sustancias.', { e: 1 }],
          ], 'Si todo se ve igual, homogénea; si se distinguen partes, heterogénea.'),
          xpHaz('hoja', 'Toca las **dos** mezclas **heterogéneas**.', { modo: 'toca', meta: [1, 3], paras: [['Alcohol antiséptico: alcohol y agua'], ['Una mazamorra con granos de maíz'], ['Agua de panela colada, con todo disuelto'], ['Una caja con tornillos y tuercas']], pista: 'Pregunta en cuáles podrías señalar una parte distinta de otra.' }, 'En la mazamorra y en la caja se ven las partes; las otras dos se ven parejas.')]],
        'Busca la diferencia': [['Paso a paso: cada método y su propiedad',
          xpMira('dibujo', 'Cada método usa **una diferencia** entre las sustancias. Primero la encuentras y después eliges el método.', { dib: metodoProp, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['La pregunta es siempre: ¿en qué se diferencia una cosa de la otra?', {}],
            ['Limaduras de hierro en harina: al hierro lo atrae el imán.', { a: 1 }],
            ['Semillas en un jugo: son grandes y no se disuelven. Se filtran o cuelan.', { b: 1 }],
            ['Vinagre y aceite no se mezclan: quedan en capas según su densidad. Se decantan.', { c: 1 }],
            ['Agua y metanol hierven a temperaturas distintas: se destilan.', { d: 1 }],
            ['Al destilar, el primer vapor trae sobre todo lo que hierve antes: metanol.', { e: 1 }],
          ], 'Imán: atracción. Filtro: tamaño. Decantación: densidad. Destilación: temperatura de ebullición.'),
          xpHaz('hoja', 'Pon al margen la **diferencia** que usarías para separar cada mezcla.', { modo: 'margen', rotulos: ['densidad', 'atracción del imán', 'tamaño de los trozos'], meta: [2, 1, 0], paras: [['Cáscaras sueltas en una aromática'], ['Grapas de acero regadas entre granos de arroz'], ['Petróleo que flota sobre el agua de un tanque']], pista: 'Imagina cómo sacarías una cosa sin la otra.' }, 'Las cáscaras se cuelan por tamaño, las grapas salen con imán y el petróleo flota.')]],
        'Más difícil: separar en varios pasos': [
          ['Paso a paso: seguir el orden de un relato',
            xpMira('dibujo', 'Un relato de laboratorio marca el orden con **palabras guía**: primero, después, luego y al final.', { dib: relato, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Hay un balde con agua, piedras y barro, y se limpia por pasos.', {}],
              ['«Primero» abre la historia: se cuela y salen las piedras.', { a: 1 }],
              ['«Después»: se deja quieto el balde y el barro baja al fondo.', { b: 1 }],
              ['«Luego»: con cuidado se pasa el agua clara a otro balde.', { c: 1 }],
              ['«Al final»: esa agua se hierve para matar microbios.', { d: 1 }],
              ['Revisa la lógica: no se pasa el agua clara antes de que repose.', { e: 1 }],
            ], 'Busca las palabras guía y comprueba que cada paso se pueda hacer solo después del anterior.'),
            xpHaz('hoja', 'Pon al margen el orden para preparar un café colado.', { modo: 'margen', rotulos: ['primero', 'segundo', 'tercero'], meta: [2, 0, 1], paras: [['Se bota el residuo que quedó en el filtro'], ['Se muele el grano tostado'], ['Se pasa agua caliente por el café molido']], pista: 'Pregunta qué se necesita tener antes de hacer cada cosa.' }, 'Moler, pasar el agua y, de último, botar el residuo.')],
          ['Paso a paso: lo dice o se deduce',
            xpMira('dibujo', 'Hay tres escalones: lo que un texto **dice**, lo que **se deduce** de él, y lo que **ni dice ni deja deducir**.', { dib: escalones, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
              ['Texto: había 100 g de mezcla y el imán sacó 30 g de hierro.', { a: 1 }],
              ['«Salieron 30 g de hierro» está escrito en el texto: lo dice.', { b: 1 }],
              ['«Quedaron 70 g» no está escrito, pero sale de restar 30 a 100.', { c: 1 }, '$100 - 30 = 70$'],
              ['De la edad del hierro no hay nada: ni está escrito ni se puede calcular.', { d: 1 }],
              ['Se deduce solo lo que los datos obligan a pensar. Imaginar no cuenta.', { e: 1 }],
            ], 'Dice: está escrito. Deduce: sale de unir datos. Ni lo uno ni lo otro: no hay de dónde.'),
            xpHaz('hoja', 'Texto: «En 10 cm³, un aceite tiene 9 g y el agua, 10 g». Pon cada frase en su escalón.', { modo: 'margen', rotulos: ['se deduce', 'lo dice', 'ni lo uno ni lo otro'], meta: [1, 0, 2], paras: [['En 10 cm³, el agua tiene 10 g'], ['El aceite es menos denso que el agua'], ['El aceite era de girasol']], pista: 'Mira cuál se puede señalar en el texto y cuál sale de comparar.' }, 'La primera está escrita, la segunda sale de comparar 9 con 10 y la tercera no aparece.')],
          ['Paso a paso: apoya, debilita o no pesa',
            xpMira('dibujo', 'Un dato **apoya** una afirmación si la hace más creíble, la **debilita** si va en contra, o **no pesa**.', { dib: balanzaAceite, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
              ['Imagina una balanza: cada dato inclina un lado o ninguno.', { a: 1 }],
              ['Afirmación a prueba: «el aceite siempre queda debajo del agua».', { b: 1 }],
              ['«El aceite de cocina quedó arriba»: va en contra, la debilita.', { c: 1 }],
              ['«El aceite de clavo quedó debajo»: es un caso a favor, la apoya algo.', { d: 1 }],
              ['Un caso a favor no la prueba entera: ya hubo otro en contra.', {}],
              ['«El aceite era amarillo»: no dice dónde quedó. No pesa.', { e: 1 }],
            ], 'Supón que el dato es cierto y pregunta: ¿la afirmación gana, pierde o queda igual?'),
            xpHaz('hoja', 'Afirmación: «todos los metales se pegan al imán». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El trozo de hierro medía 5 cm'], ['Diez puntillas de hierro se pegaron'], ['Un alambre de cobre no se pegó']], pista: 'Pregunta si cada dato habla de pegarse o no pegarse.' }, 'El largo no pesa; las puntillas la apoyan y el cobre la debilita.')],
          ['Paso a paso: qué parte del total',
            xpMira('dibujo', 'Un **porcentaje**, %, dice cuántos gramos de cada **100 gramos de mezcla** son de una sustancia.', { dib: parte, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Se calcula en tres pasos: total, división y multiplicar por cien.', {}],
              ['Se disuelven 15 g de azúcar en 285 g de agua.', { a: 1 }],
              ['Paso 1, el total: 15 más 285 son 300 gramos.', { b: 1 }, '$15 + 285 = 300$'],
              ['Paso 2: la parte entre el total. 15 entre 300 es 0.05.', { c: 1 }, '$15 \\div 300 = 0.05$'],
              ['Paso 3: por cien. 0.05 por 100 son 5: hay un 5 % de azúcar.', { d: 1 }, '$0.05 \\times 100 = 5$'],
              ['Compruébalo: 5 g por cada 100, tres veces, son los 15 g.', { e: 1 }],
            ], 'Porcentaje: la parte dividida entre el total de la mezcla, por cien.'),
            xpHaz('dibujo', 'Prepara **60 g** de mezcla con **30 %** de sal. Pon cuántos gramos de **sal** lleva.', { dib: (v, K) => K.r(30, 50, 280, 44, 'fa', 3) + K.r(30, 50, v.s * 280 / 60, 44, 'fg', 3) + K.t(30, 38, `sal: ${R(v.s)} g`, 'tg', 'start') + K.t(310, 38, `agua: ${60 - R(v.s)} g`, 'ta', 'end') + K.cota(30, 112, 310, 112, 'mezcla: 60 g', 'tm'), v: { s: 30 }, metas: { s: 18 }, alto: 210,
              manijas: [{ k: 's', min: 0, max: 60, paso: 3, et: 'sal (g)' }], pista: 'Busca primero cuánto es el 10 % de la mezcla y repítelo las veces que haga falta.' }, '$18 \\div 60 = 0.3$, o sea 30 %: lleva 18 g de sal y 42 g de agua.')],
          ['Errores al separar mezclas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes con las mezclas y su separación.', { dib: malBien([['parejo es puro', 'puede ser mezcla'], ['todo metal se pega', 'no todos'], ['dividir entre el agua', 'entre el total'], ['evaporar da agua', 'enfriar el vapor']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo que se ve parejo es una sola sustancia.', { f1: 1 }],
              ['Error 2: creer que cualquier metal se pega. El aluminio y el cobre no.', { f2: 1 }],
              ['Error 3: sacar el porcentaje dividiendo entre el agua y no entre el total.', { f3: 1 }],
              ['Error 4: evaporar a olla abierta y esperar guardar el agua.', { f4: 1 }],
              ['El vapor se va al aire: solo se recupera si se enfría y se recoge.', {}],
            ], 'Revisa qué hay dentro, qué atrae el imán, cuál es el total y adónde va el vapor.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un imán no sirve para sacar alambres de cobre de la arena'], ['Toda mezcla homogénea es una sustancia pura'], ['Con 9 g de sal y 51 g de agua, la sal es el 15 %'], ['Hervir a olla abierta sirve para guardar el agua']], pista: 'Piensa qué atrae el imán y, en la cuenta, suma primero las dos masas.' }, '$9 \\div 60 = 0.15$, que es 15 %, y el cobre no es atraído.')],
        ],
      },
      practica: {
        'Paso a paso: pareja o con partes': ['materia-lupa-mezcla'],
        'Busca la diferencia': ['materia-embudo-llave'],
        'Paso a paso: cada método y su propiedad': ['materia-destila-vapor'],
        'El orden y la masa': ['materia-filtro-pasa'],
        'Más difícil: separar en varios pasos': ['materia-cadena-separa'],
        'Paso a paso: qué parte del total': ['completa-solucion'],
        'Errores al separar mezclas': ['caza-error'],
      },
      cierre: 'Busca la diferencia entre las sustancias, elige el método, cuida el orden y calcula la parte sobre el total.',
    });
  }

  // ============================================================================================== 3 · solubilidad
  {
    // Los tres datos de un vaso.
    const datos = (v, K) => {
      let h = vaso(K, 118, 42, 104, 100, 0.68, 0, 0);
      h += K.f(v.a, K.r(8, 20, 92, 46, 'fg', 8) + K.t(54, 39, 'polvo', 's') + K.t(54, 57, '4 g', 's') + K.ar(100, 46, 130, 64, 'lg'));
      h += K.f(v.b, K.r(120, 150, 100, 28, 'fa', 8) + K.t(170, 169, 'agua: 100 g', 's'));
      h += K.f(v.c, K.r(284, 30, 14, 92, 'fc', 7) + K.r(287, 74, 8, 52, 'fF', 3) + K.c(291, 128, 11, 'fF') + K.t(291, 160, '20 °C', 's tf'));
      h += K.f(v.d, K.t(58, 100, 'máximo:', 's tg') + K.t(58, 118, 'lo más', 's tg') + K.t(58, 136, 'que cabe', 's tg'));
      return h + K.f(v.e, K.t(170, 200, 'comparar justo: mismos datos', 's to'));
    };
    // Comienzos de párrafo y preguntas.
    const comienzos = (v, K) => {
      let h = K.t(105, 18, 'comienzo de cada párrafo', 's tm') + K.t(284, 18, 'pregunta', 's tm');
      ['«El bicarbonato se usa…»', '«Para fabricarlo se parte…»', '«Hace un siglo se vendía…»'].forEach((s, i) => {
        const y = 28 + i * 46;
        h += K.r(8, y, 196, 36, 'fc d', 8) + K.f(v.a, K.r(8, y, 196, 36, 'fa', 8) + K.t(106, y + 23, s, 's'));
      });
      h += K.f(v.b, K.r(236, 74, 96, 36, 'fg', 8) + K.t(284, 97, '¿se hace?', 's') + K.ar(232, 92, 208, 92, 'lg gr'));
      h += K.f(v.c, K.r(236, 120, 96, 36, 'fo', 8) + K.t(284, 143, '¿antes?', 's') + K.ar(232, 138, 208, 138, 'lo gr'));
      h += K.f(v.d, K.t(170, 176, '«fabricarlo» responde «¿se hace?»', 's tg'));
      return h + K.f(v.e, K.t(170, 198, 'después se lee el párrafo entero', 's to'));
    };
    // Un vaso que pasa por varios nombres (polvo A: caben 60 g).
    const nombres = (v, K) => {
      const s = R(v.s);
      const [echado, disuelto, fondo, rot] = [['', 0, 0, ''], ['25 g', 5, 0, 'insaturada'], ['60 g', 12, 0, 'saturada'], ['70 g', 12, 2, 'saturada con sobrante'], ['70 g', 14, 0, 'ya fría, sigue todo disuelto'], ['70 g', 12, 2, 'estaba sobresaturada']][s];
      let h = K.r(50, 8, 240, 28, 'fc', 8) + K.t(170, 27, 'polvo A a 20 °C: caben 60 g', 's');
      h += vaso(K, 112, 50, 116, 104, 0.8, disuelto, fondo);
      if (s) h += K.t(54, 94, 'echados', 's tm') + K.t(54, 116, echado, 'b tg') + K.t(170, 176, rot, 'ta');
      if (s === 3) h += K.t(286, 100, 'abajo', 's tm') + K.t(286, 120, '10 g', 'tg');
      if (s === 5) h += K.p([[286, 52], [296, 66], [286, 80], [276, 66]], 'fG') + K.t(286, 100, 'un cristal', 's tg') + K.t(286, 116, 'y cae', 's tg') + K.t(286, 132, 'el exceso', 's tg');
      return h + K.f(v.s - 3, K.t(170, 200, 'antes se calentó y se dejó enfriar', 's tm'));
    };
    // Dos pruebas con datos: ¿cambió el tiempo o lo que sobra?
    const pruebas = (v, K) => {
      let h = K.t(120, 18, 'polvo A en el vaso', 's tm') + K.t(236, 18, 'tarda', 's tm') + K.t(302, 18, 'sobran', 's tm');
      [['a', 'en grumos', '90 s', '5 g', 'fc'], ['b', 'molido fino', '20 s', '5 g', 'fc'], ['d', 'con el doble de agua', '90 s', '0 g', 'fc']].forEach(([k, s, t, q, f], i) => {
        const y = 28 + i * 40 + (i === 2 ? 36 : 0);
        h += K.r(8, y, 196, 32, 'fc d', 8) + K.r(210, y, 56, 32, 'fc d', 8) + K.r(272, y, 60, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 196, 32, f, 8) + K.t(106, y + 20, s, 's') + K.r(210, y, 56, 32, f, 8) + K.t(238, y + 20, t, 's') + K.r(272, y, 60, 32, f, 8) + K.t(302, y + 20, q, 's'));
      });
      h += K.f(v.c, K.t(170, 122, 'cambió el tiempo: más rápido', 's ta'));
      return h + K.f(v.e, K.t(170, 188, 'cambió lo que sobra: cabe más', 's tg'));
    };
    // Una frase, su palabra clave y la prueba.
    const grasa = renglones([['a', 'frase: «el agua sola quita la grasa»', 'fg'], ['b', 'texto: «la grasa casi no se', 'fa', 'disuelve en el agua»'], ['c', 'no pueden ser ciertas las dos', 'fo'], ['d', '«la sal se disuelve»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']], { paso: 40 });
    // Tabla de un gas y un polvo.
    const series = (v, K) => {
      let h = '';
      [['10 °C', 118], ['40 °C', 192], ['70 °C', 266]].forEach(([s, x]) => { h += K.t(x, 20, s, 's tm'); });
      h += K.t(44, 52, 'polvo Y', 's tg') + K.t(44, 100, 'gas G', 's ta');
      [[118, '20 g', '12 mg'], [192, '40 g', '8 mg'], [266, '80 g', '5 mg']].forEach(([x, a, b]) => {
        h += K.r(x - 33, 32, 66, 32, 'fc d', 6) + K.r(x - 33, 80, 66, 32, 'fc d', 6);
        h += K.f(v.a, K.r(x - 33, 32, 66, 32, 'fg', 6) + K.t(x, 53, a, '')) + K.f(v.c, K.r(x - 33, 80, 66, 32, 'fa', 6) + K.t(x, 101, b, ''));
      });
      h += K.f(v.b, K.t(170, 134, 'Y: 80 es cuatro veces 20', 's tg'));
      h += K.f(v.c, K.t(170, 152, 'G: de 12 a 5, baja', 's ta'));
      h += K.f(v.d, K.r(20, 164, 300, 28, 'ff', 8) + K.t(170, 183, '30 g de Y a 40 °C: caben 40, sobra 0', 's'));
      return h + K.f(v.e, K.t(170, 214, 'mira qué sustancia y qué temperatura', 's to'));
    };
    // El máximo crece con el agua.
    const triple = (v, K) => {
      let h = K.f(v.a, vaso(K, 34, 34, 56, 50, 0.8, 6, 0) + K.t(62, 102, '100 g de agua', 's') + K.t(62, 118, 'caben 60 g', 's tg'));
      h += K.f(v.b, [0, 1, 2].map(i => vaso(K, 134 + i * 64, 34, 56, 50, 0.8, 5, 0)).join('') + K.t(226, 102, '300 g de agua', 's') + K.t(226, 118, 'caben 3 × 60 = 180 g', 's tg'));
      h += K.f(v.c, K.r(30, 130, 280, 28, 'ff', 8) + K.t(170, 149, 'echas 130 g: aún caben 180 − 130 = 50', 's'));
      h += K.f(v.d, K.t(170, 180, 'aún cabe más: está insaturada', 's to'));
      return h + K.f(v.e, K.t(170, 202, 'siempre a la misma temperatura', 's tm'));
    };

    xpDetalla('icf-cn-materia-3', {
      antes: [
        ['Desde cero: pesar, medir y calentar',
          xpMira('dibujo', 'Antes de hablar de **disolver**, tres datos que se anotan en un vaso: cuánto polvo, cuánta agua y qué temperatura.', { dib: datos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 210 }, [
            ['Todo pasa en un vaso, y de ese vaso se toman medidas.', {}],
            ['El polvo se mide en gramos, g. Una cucharadita de azúcar tiene unos 4 g.', { a: 1 }],
            ['El agua también. 100 g de agua llenan cerca de medio vaso corriente.', { b: 1 }],
            ['La temperatura se mide en grados Celsius, que se escriben °C.', { c: 1 }],
            ['Máximo quiere decir lo más que se puede: el tope de lo que cabe.', { d: 1 }],
            ['Para comparar dos sustancias, usa la misma agua y la misma temperatura.', { e: 1 }],
          ], 'Gramos de polvo, gramos de agua y grados: con esos tres datos se compara.'),
          xpHaz('hoja', 'Vas a comparar cuánta sal y cuánta azúcar caben revueltas en agua. Toca las **dos** cosas que deben ser **iguales** en ambos vasos.', { modo: 'toca', meta: [0, 2], paras: [['La cantidad de agua'], ['La sustancia que se echa'], ['La temperatura del agua'], ['El color de la cuchara']], pista: 'Debe cambiar solo lo que quieres comparar; iguala lo demás que sí influye.' }, 'Misma agua y misma temperatura; la sustancia es justo lo que cambia.')],
      ],
      luego: {
        'Desde cero: qué es disolver': [['Paso a paso: a qué párrafo ir',
          xpMira('dibujo', 'Un texto largo se divide en **párrafos**, y casi siempre las **primeras palabras** de cada uno anuncian su tema.', { dib: comienzos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['A veces solo se pide dónde buscar, sin responder todavía.', {}],
            ['Antes de leerlo todo, mira cómo empieza cada párrafo.', { a: 1 }],
            ['Pregunta «¿cómo se hace?»: busca el comienzo que habla de fabricar.', { b: 1 }],
            ['Pregunta «¿cómo era antes?»: va al comienzo que habla del pasado.', { c: 1 }],
            ['La palabra no tiene que ser idéntica: basta que hable de lo mismo.', { d: 1 }],
            ['Ya elegido el párrafo, léelo entero para hallar la respuesta.', { e: 1 }],
          ], 'Saca la palabra clave de la pregunta y búscala en los comienzos de los párrafos.'),
          xpHaz('hoja', 'Pon a cada comienzo de párrafo la pregunta que ayuda a responder.', { modo: 'margen', rotulos: ['¿quién lo usa?', '¿dónde se consigue?', '¿qué riesgos tiene?'], meta: [2, 0, 1], paras: [['«Cuidado: en gran cantidad puede hacer daño…»'], ['«Panaderos y enfermeras lo emplean a diario…»'], ['«Se vende en tiendas y droguerías…»']], pista: 'Fíjate en de qué habla cada comienzo: de personas, de lugares o de peligros.' }, 'Cuidado es riesgo; panaderos son quienes lo usan; en tiendas se consigue.')]],
        'Hasta cuánto cabe': [['Paso a paso: el nombre de cada vaso',
          xpMira('dibujo', 'Según cuánto tenga disuelto frente a su **máximo**, una **disolución** (o solución) recibe un nombre. Sigue este vaso.', { dib: nombres, v: { s: 0 }, alto: 212 }, [
            ['En 100 g de agua a 20 °C caben, como máximo, 60 g del polvo A.', {}],
            ['Con 25 g disueltos todavía cabe más: está insaturada.', { s: 1 }],
            ['Con 60 g justos ya no cabe más y no sobra: está saturada.', { s: 2 }],
            ['Si echas 70 g, quedan 10 en el fondo: saturada con sobrante.', { s: 3 }],
            ['Caliente se disuelven los 70; al enfriar sin moverla, a veces siguen disueltos.', { s: 4 }],
            ['Ahí tenía de más: sobresaturada. Un cristal hace caer el exceso.', { s: 5 }],
          ], 'Insaturada: cabe más. Saturada: llegó al máximo. Sobresaturada: tiene disuelto más que el máximo.'),
          xpHaz('dibujo', 'En 100 g de agua caben **45 g**. Pon cuánto **echar** para que quede saturada con **8 g** en el fondo.', { dib: (v, K) => vaso(K, 112, 20, 116, 108, 0.8, Math.min(v.e, 45) / 4, 0) + (v.e > 45 ? K.p([[130, 125], [170, 125 - (v.e - 45) * 0.9], [210, 125]], 'fG') : '') + K.t(54, 70, 'echados', 's tm') + K.t(54, 94, `${R(v.e)} g`, 'b tg') + K.t(284, 70, 'caben', 's tm') + K.t(284, 94, '45 g', 'b'), v: { e: 20 }, metas: { e: 53 }, alto: 210,
            manijas: [{ k: 'e', min: 0, max: 75, paso: 1, et: 'polvo que echas (g)' }], pista: 'Primero llena hasta el tope y después añade lo que quieres ver sobrar.' }, '$45 + 8 = 53$ g: se disuelven 45 y 8 quedan abajo.')]],
        'Más rápido o más': [['Paso a paso: rapidez o capacidad',
          xpMira('dibujo', 'Dos efectos distintos: disolver **más rápido** o lograr que **quepa más**. Se descubren comparando dos pruebas.', { dib: pruebas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Para saber qué logra un cambio, mide el tiempo y lo que sobra.', {}],
            ['Vaso 1: polvo en grumos. Tarda 90 s y quedan 5 g sin disolver.', { a: 1 }],
            ['Vaso 2: igual, pero molido fino. Tarda 20 s y quedan los mismos 5 g.', { b: 1 }],
            ['Solo cambió el tiempo: moler logró que fuera más rápido, no que cupiera más.', { c: 1 }],
            ['Vaso 3: en grumos, con el doble de agua. Ya no sobra nada.', { d: 1 }],
            ['Cambió lo que queda sin disolver: con más agua cabe más.', { e: 1 }],
          ], 'Si solo cambia el tiempo que tarda, es rapidez; si cambia lo que alcanza a disolverse, cabe más.'),
          xpHaz('hoja', 'Antes de cada cambio sobraban 8 g y tardaba 60 s. Toca los **dos** cambios que logran que **quepa más**.', { modo: 'toca', meta: [1, 3], paras: [['Cambio P: tarda 10 s y sobran 8 g'], ['Cambio Q: tarda 60 s y no sobra nada'], ['Cambio R: tarda 45 s y sobran 8 g'], ['Cambio S: tarda 70 s y sobran 2 g']], pista: 'No te guíes por el reloj: mira cuánto queda sin disolver.' }, 'Con Q y con S sobra menos: se disolvió más. P y R solo cambian el tiempo.')]],
        'Gases y semejantes': [['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es hallar una oración que no permite que sea cierta. Se busca por su **palabra clave**.', { dib: grasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Frase para revisar: «el agua sola quita la grasa».', { a: 1 }],
            ['La palabra clave es grasa. En un texto aparece esta oración.', { b: 1 }],
            ['Las dos no pueden ser ciertas a la vez: la frase queda desmentida.', { c: 1 }],
            ['Una oración sobre la sal habla de otra cosa: no sirve de prueba.', { d: 1 }],
            ['La prueba debe tocar el mismo asunto y decir lo contrario.', { e: 1 }],
          ], 'Busca la oración que habla de lo mismo que la frase falsa y la contradice.'),
          xpHaz('hoja', 'Frase falsa: «el alcohol y el agua no se mezclan». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [0], paras: [['El alcohol antiséptico trae alcohol y agua bien repartidos'], ['El alcohol se evapora pronto sobre la piel'], ['El agua hierve a 100 °C junto al mar']], pista: 'Pregunta cuál de los hechos choca de frente con la frase.' }, 'Si vienen bien repartidos en un mismo frasco, sí se mezclan.')]],
        'Más difícil: leer la curva y enfriar': [
          ['Paso a paso: comparar dos series',
            xpMira('dibujo', 'Una **serie** es la misma medida repetida en varias condiciones. Aquí: cuánto cabe en 100 g de agua.', { dib: series, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Hay un polvo Y y un gas G, medidos a tres temperaturas.', {}],
              ['Del polvo Y caben 20 g a 10 °C, 40 a 40 y 80 a 70.', { a: 1 }],
              ['Compara el primero con el último: 80 es cuatro veces 20.', { b: 1 }, '$80 \\div 20 = 4$'],
              ['Del gas G caben 12, 8 y 5 mg, milésimas de gramo: al calentar, baja.', { c: 1 }],
              ['Si a 40 °C echas 30 g de Y, caben 40: se disuelve todo.', { d: 1 }],
              ['Antes de afirmar, mira de qué sustancia y de qué temperatura se habla.', { e: 1 }],
            ], 'Compara extremos para ver cómo cambia, y compara lo que echas con el máximo de esa temperatura.'),
            xpHaz('casillas', 'Del polvo C caben **50 g** a 10 °C y **90 g** a 40 °C, en 100 g de agua.', { filas: [{ tex: 'de 10 a 40 °C, sube', r: '40 g' }, { tex: 'echas 100 g a 40 °C, sobran', r: '10 g' }], fichas: ['40 g', '10 g', '50 g', '90 g', '140 g'], pista: 'Resta los dos máximos; para lo que sobra, usa el máximo de esa temperatura.' }, '$90 - 50 = 40$ g y $100 - 90 = 10$ g.')],
          ['Paso a paso: cambia la cantidad de agua',
            xpMira('dibujo', 'El máximo que cabe crece con el **agua**: con el doble de agua, el doble; con el triple, el triple.', { dib: triple, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Las tablas hablan de 100 g de agua, pero puedes tener otra cantidad.', {}],
              ['En 100 g de agua caben 60 g de un polvo.', { a: 1 }],
              ['Con 300 g de agua, tres veces más, caben tres veces 60: 180 g.', { b: 1 }, '$3 \\times 60 = 180$'],
              ['Si echas 130 g, se disuelven todos y todavía caben 50.', { c: 1 }, '$180 - 130 = 50$'],
              ['Como aún cabe más, esa disolución está insaturada.', { d: 1 }],
              ['Todo vale a la misma temperatura: si cambia, cambia el máximo.', { e: 1 }],
            ], 'Ajusta el máximo a la cantidad de agua y después compáralo con lo que echaste.'),
            xpHaz('dibujo', 'En **100 g** de agua caben **80 g** de un polvo. Pon cuánto cabe en **25 g** de agua.', { dib: (v, K) => vaso(K, 40, 14, 90, 80, 0.8, 16, 0) + K.t(85, 114, '100 g de agua', 's') + K.t(85, 132, 'caben 80 g', 's tg') + vaso(K, 232, 52, 56, 42, 0.8, v.c / 8, 0) + K.t(260, 114, '25 g de agua', 's') + K.t(260, 132, `¿${R(v.c)} g?`, 's tg'), v: { c: 80 }, metas: { c: 20 }, alto: 210,
              manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'lo que cabe en 25 g (g)' }], pista: 'Mira qué parte de 100 es 25 y toma esa misma parte del polvo.' }, '25 g es la cuarta parte del agua: cabe la cuarta parte de 80, que son 20 g.')],
          ['Errores sobre disoluciones',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre lo que se disuelve.', { dib: malBien([['lo disuelto se va', 'sigue ahí y pesa'], ['agitar sube el tope', 'solo apura'], ['igual con poca agua', 'cabe menos'], ['saturar exige sobra', 'puede no sobrar']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo disuelto desaparece. Sigue ahí y suma masa.', { f1: 1 }],
              ['Error 2: creer que agitar mucho hace caber más. Solo apura.', { f2: 1 }],
              ['Error 3: usar el mismo máximo aunque haya menos agua.', { f3: 1 }],
              ['Error 4: pensar que saturada exige algo en el fondo.', { f4: 1 }],
              ['Si tiene justo el máximo ya está saturada, aunque no se vea sobrante.', {}],
            ], 'Lo disuelto sigue ahí, el máximo depende de agua y temperatura, y agitar no lo cambia.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Si en 100 g de agua caben 60 g, en 50 g de agua caben 30 g'], ['Un vaso sin nada en el fondo nunca puede estar saturado'], ['Al disolver 8 g de sal, la masa del vaso sube 8 g'], ['Agitar sin parar aumenta el máximo que cabe']], pista: 'Piensa de qué depende el máximo, qué quiere decir saturado y adónde va lo disuelto.' }, 'Con la mitad del agua cabe la mitad, y lo disuelto sigue pesando.')],
        ],
      },
      practica: {
        'Paso a paso: el nombre de cada vaso': ['materia-vaso-saturado'],
        'Paso a paso: rapidez o capacidad': ['materia-agita-calienta'],
        'Gases y semejantes': ['materia-gas-reves'],
        'Más difícil: leer la curva y enfriar': ['materia-curva-solub'],
        'Paso a paso: cambia la cantidad de agua': ['materia-enfria-cristal', 'completa-solucion'],
        'Errores sobre disoluciones': ['caza-error'],
      },
      cierre: 'El máximo que cabe depende del agua y la temperatura; agitar solo apura; en frío cabe más gas.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-medir.js
// Lecciones muy detalladas del mundo «icf-cn-medir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Medir y Leer Datos», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Plano de una gráfica: eje de abajo de xmin a xm (marcas cada sx), eje izquierdo de 0 a ym (cada sy).
  const plano = (K, o) => {
    const x0 = 56, y0 = 160, W = 250, H = 118, xmin = o.xmin || 0;
    const px = a => x0 + (a - xmin) / (o.xm - xmin) * W, py = b => y0 - b / o.ym * H;
    let h = '';
    for (let a = xmin; a <= o.xm; a += o.sx) h += K.l(px(a), y0, px(a), y0 - H, 'ls') + K.t(px(a), y0 + 16, a, 's tm');
    for (let b = 0; b <= o.ym; b += o.sy) h += K.l(x0, py(b), x0 + W, py(b), 'ls') + K.t(x0 - 8, py(b) + 4, b, 's tm', 'end');
    h += K.l(x0, y0, x0 + W + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - H - 6, 'lm');
    h += K.t(x0 + W / 2, y0 + 36, o.ex, 's ta') + K.t(10, y0 - H - 14, o.ey, 's tf', 'start');
    return { h, px, py };
  };
  // Línea quebrada que se va dibujando: k = cuántos tramos van (admite partes).
  const tramos = (K, g, pts, k, cls = 'la gr') => {
    let h = K.c(g.px(pts[0][0]), g.py(pts[0][1]), 4.5, 'fa');
    for (let i = 1; i < pts.length; i++) {
      const f = Math.max(0, Math.min(1, k - (i - 1)));
      if (f <= 0) break;
      const [a, b] = pts[i - 1], [c, d] = pts[i], x = a + (c - a) * f, y = b + (d - b) * f;
      h += K.l(g.px(a), g.py(b), g.px(x), g.py(y), cls) + K.c(g.px(x), g.py(y), 4.5, 'fa');
    }
    return h;
  };

  // ================================================================================================ 1 · unidades y prefijos
  {
    // Una mesa medida con una mano grande (5 veces) y con una pequeña (7 veces).
    const manos = (v, K) => {
      let h = K.r(30, 100, 280, 14, 'fa', 3) + K.r(40, 114, 10, 34, 'fc', 2) + K.r(290, 114, 10, 34, 'fc', 2);
      for (let i = 0; i < R(v.a); i++) h += K.r(32 + i * 56, 70, 52, 24, 'fg', 8) + K.t(58 + i * 56, 87, i + 1, 's');
      for (let i = 0; i < R(v.b); i++) h += K.r(32 + i * 40, 40, 36, 24, 'ff', 8) + K.t(50 + i * 40, 57, i + 1, 's');
      if (v.a >= 0.5) h += K.t(310, 24, `mano grande: ${R(v.a)}`, 's tg', 'end');
      if (v.b >= 0.5) h += K.t(30, 24, `mano pequeña: ${R(v.b)}`, 's tf', 'start');
      h += K.f(v.c, K.l(30, 164, 310, 164, 'lo gr') + K.l(30, 156, 30, 172, 'lo') + K.l(310, 156, 310, 172, 'lo') + K.t(170, 190, 'una unidad igual para todos', 's to'));
      return h + K.f(v.m, K.t(170, 214, 'magnitud: largo · unidad: metro', 's ta'));
    };
    // Un cuaderno y los borradores que caben a lo largo.
    const borradores = (v, K) => {
      let h = K.r(50, 34, 240, 40, 'fa', 6) + K.t(170, 59, 'cuaderno', '');
      h += K.l(50, 74, 50, 116, 'lm d') + K.l(290, 74, 290, 116, 'lm d');
      for (let i = 0; i < R(v.n); i++) h += K.r(52 + i * 40, 86, 36, 24, 'fg', 5) + K.t(70 + i * 40, 103, i + 1, 's');
      return h;
    };
    // Las cuatro magnitudes con su unidad.
    const cuatro = (v, K) => {
      const k = v.k;
      let h = K.t(170, 18, '¿qué se puede medir?', 'ta');
      const nom = (x, y, m, u) => K.t(x, y, m, '') + K.t(x, y + 19, u, v.s > 0.5 ? 'tg' : 's tm');
      let a = K.r(30, 36, 110, 18, 'fg', 3);
      for (let i = 1; i < 11; i++) a += K.l(30 + i * 10, 36, 30 + i * 10, i % 5 ? 43 : 48, 'lm');
      h += K.f(k, a + nom(85, 74, 'largo', 'metro: m'));
      h += K.f(k - 1, K.r(230, 30, 50, 26, 'ff', 6) + K.l(214, 59, 296, 59, 'gr') + nom(255, 78, 'masa', 'gramo: g'));
      h += K.f(k - 2, K.r(79, 112, 12, 12, 'fc', 2) + K.r(68, 124, 34, 40, 'fa', 8) + K.r(71, 140, 28, 21, 'fA', 5) + nom(85, 184, 'volumen', 'litro: L'));
      h += K.f(k - 3, K.c(255, 138, 25, 'fc') + K.l(255, 138, 255, 120, 'gr') + K.l(255, 138, 269, 144, 'la gr') + K.c(255, 138, 3, 'fk') + nom(255, 184, 'tiempo', 'segundo: s'));
      return h;
    };
    // Regla ampliada de 0 a 3 cm (10 px por milímetro).
    const lupa = (v, K) => {
      const X = mm => 20 + mm * 10;
      let h = K.r(X(0), 52, Math.max(0, v.l) * 10, 24, 'ff', 5);
      h += K.r(10, 90, 320, 42, 'fc', 4);
      for (let mm = 0; mm <= 30; mm++) {
        h += K.l(X(mm), 90, X(mm), mm % 10 ? (mm % 5 ? 100 : 105) : 111, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm), 127, mm / 10, 's');
      }
      h += K.t(170, 148, 'cm', 's tm');
      h += K.f(v.z, K.l(X(0), 156, X(10), 156, 'lg gr') + K.t(X(5) + 8, 175, '10 mm = 1 cm', 's tg'));
      if (v.p >= 0.5) h += K.l(X(0), 40, X(20), 40, 'la gr') + K.t(X(10), 28, '2 cm', 's ta');
      if (v.p >= 1.5) h += K.l(X(20) + 2, 40, X(24), 40, 'lg gr') + K.t(X(24) + 8, 28, '4 mm', 's tg', 'start');
      if (v.p >= 2.5) h += K.t(250, 176, 'largo: 2.4 cm', 'to');
      if (v.p >= 3.5) h += K.t(170, 198, '0.4 cm = 4 décimas de cm', 's to');
      return h;
    };
    // Restar con decimales sobre la regla: de 1.3 a 5.8 cm.
    const resta = (v, K) => {
      const X = c => 30 + c * 40;
      let h = K.r(X(1.3), 34, X(5.8) - X(1.3), 20, 'ff', 5) + K.r(20, 72, 300, 36, 'fc', 4);
      for (let mm = 0; mm <= 70; mm++) {
        h += K.l(X(mm / 10), 72, X(mm / 10), mm % 10 ? (mm % 5 ? 78 : 83) : 89, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm / 10), 103, mm / 10, 's');
      }
      if (v.p >= 0.5) h += K.l(X(1.3), 28, X(1.3), 72, 'la d') + K.t(X(1.3), 20, '1.3', 'ta');
      if (v.p >= 1.5) h += K.l(X(5.8), 28, X(5.8), 72, 'lg d') + K.t(X(5.8), 20, '5.8', 'tg');
      if (v.p >= 2.5) h += K.t(200, 134, '5.8', 'b tg', 'end') + K.t(200, 158, '− 1.3', 'b ta', 'end') + K.l(140, 167, 204, 167, 'gr');
      if (v.p >= 3.5) h += K.t(200, 190, '4.5', 'b to', 'end') + K.t(210, 190, 'cm', 's to', 'start');
      if (v.p >= 4.5) h += K.ar(X(1.3), 63, X(5.8), 63, 'lo gr') + K.t(170, 214, 'comprobar: 1.3 + 4.5 = 5.8', 's to');
      return h;
    };
    // Referencias conocidas para saber si una medida tiene sentido.
    const referencias = (v, K) => {
      let h = '';
      [['largo', 'uña: 1 cm', 'paso: 1 m'], ['masa', 'billete: 1 g', 'azúcar: 1 kg'], ['volumen', 'cucharadita: 5 mL', 'leche: 1 L'], ['tiempo', 'latido: 1 s', 'minuto: 60 s']].forEach(([m, a, b], i) => {
        const y = 28 + i * 42;
        h += K.t(10, y + 5, m, 'ta', 'start') + K.f(v.k - i, K.r(78, y - 16, 128, 32, 'fc', 8) + K.t(142, y + 4, a, 's') + K.r(210, y - 16, 124, 32, 'fc', 8) + K.t(272, y + 4, b, 's'));
      });
      h += K.f(v.km, K.r(60, 188, 220, 32, 'fa', 8) + K.t(170, 209, '1 km = 1 000 m', ''));
      return h + K.f(v.q, K.r(30, 188, 280, 32, 'ff', 8) + K.t(170, 209, 'cuaderno de 30 kg: imposible', 's'));
    };
    // Las cifras se corren por las casillas al multiplicar o dividir por 10, 100, 1 000.
    const casillas = (v, K) => {
      const X = i => 34 + i * 44 + (i > 3 ? 14 : 0), Xf = i => { const a = Math.floor(i); return X(a) + (X(a + 1) - X(a)) * (i - a); };
      let h = '';
      ['1 000', '100', '10', '1', '0.1', '0.01', '0.00<tspan>1</tspan>'].forEach((t, i) => { h += K.t(X(i), 40, t, 's tm') + K.r(X(i) - 19, 52, 38, 42, 'fc', 6); });
      h += K.c(195, 88, 4.5, 'fA') + K.t(195, 112, 'punto', 's ta');
      h += K.t(Xf(3 - v.k), 80, '3', 'b') + K.t(Xf(4 - v.k), 80, '5', 'b');
      const k = R(v.k);
      if (Math.abs(v.k - k) < 0.02) for (let j = 0; j < 7; j++) if ((k > 0 && j > 4 - k && j <= 3) || (k < 0 && j >= 3 && j < 3 - k)) h += K.t(X(j), 80, '0', 'b tg');
      return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 20, 'cada casilla vale 10 veces la siguiente', 's tm');
    };
    // Escalera de unidades con los valores de 7 km.
    const escalera = (v, K) => {
      const val = v.val.split('|'), por = ['× 1 000', '× 100', '× 10'];
      let h = '';
      ['km', 'm', 'cm', 'mm'].slice(0, R(v.k)).forEach((u, i) => {
        const x = 14 + i * 80, y = 30 + i * 28;
        h += K.r(x, y, 68, 30, i ? 'fc' : 'fg', 7) + K.t(x + 34, y + 21, u, '');
        if (i) h += K.t(x + 34, y - 7, por[i - 1], 's tf');
        if (val[i]) h += K.t(x + 34, y + 49, val[i], 's ta');
      });
      return h + K.t(170, 190, v.t, 'b');
    };
    // El punto decimal corre por las casillas; v.p lugares (+ derecha). d: las cifras; n: cuántas van antes del punto.
    const punto = (d, n) => (v, K) => {
      const X = i => 50 + i * 40;
      let h = K.t(170, 28, v.t, 'b ta');
      for (let i = 0; i < 7; i++) {
        const c = d[i], cero = c == null && i < n + R(v.p);
        h += K.r(X(i) - 17, 52, 34, 40, c != null ? 'fa' : 'fc d', 6) + (c != null ? K.t(X(i), 79, c, 'b') : cero ? K.t(X(i), 79, '0', 'b tg') : '');
      }
      const base = X(n - 1) + 20, p = R(v.p);
      for (let j = 0; j < Math.abs(p); j++) {
        const a = base + Math.sign(p) * j * 40, b = a + Math.sign(p) * 40;
        h += `<path class="xl lg" d="M${K.n(a)} 112 Q ${K.n((a + b) / 2)} 134 ${K.n(b)} 112"/>`;
      }
      return h + K.c(X(n - 1) + 20 + v.p * 40, 102, 5, 'fA') + K.t(170, 152, v.r || '', 'to');
    };
    // De la unidad pequeña a la grande (y una de vuelta).
    const subir = (v, K) => {
      let h = '';
      [['380 cm', '÷ 100', '3.8 m'], ['650 g', '÷ 1 000', '0.65 kg'], ['5 kg', '× 1 000', '5 000 g']].forEach(([a, op, b], i) => {
        const y = 36 + i * 50;
        h += K.f(v.k - i, K.r(14, y - 18, 96, 36, 'fg', 8) + K.t(62, y + 5, a, '') + K.ar(118, y + 8, 218, y + 8, 'la') + K.t(166, y - 2, op, 's tf'));
        h += K.f(v.r - i, K.r(226, y - 18, 100, 36, 'fo', 8) + K.t(276, y + 5, b, ''));
      });
      return h + K.t(170, 192, v.t, 's ta');
    };
    // 300 cm cortados en trozos de 50 cm.
    const cortar = (v, K) => {
      let h = K.t(170, 26, v.t, 'ta') + K.r(20, 56, 300, 34, 'fc', 4);
      for (let i = 0; i < R(v.c); i++) h += K.r(21 + i * 50, 58, 48, 30, 'fa', 4) + K.t(45 + i * 50, 78, i + 1, 's');
      h += K.cota(20, 104, 320, 104, v.q, 'tm') + K.t(170, 154, v.r, 'b to');
      return h + K.f(v.x, K.r(40, 168, 260, 30, 'ff', 8) + K.t(170, 188, '3 ÷ 50 = 0.06 : sin sentido', 's'));
    };

    xpDetalla('icf-cn-medir-1', {
      antes: [
        ['Desde cero: ¿qué es medir?',
          xpMira('dibujo', 'Empecemos desde el principio. **Medir** es averiguar cuántas veces cabe una cosa conocida en lo que quieres saber.', { dib: manos, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 224 }, [
            ['Quiero contarle a alguien qué tan larga es mi mesa.', {}],
            ['Pongo la mano abierta una y otra vez a lo largo: cabe 5 veces.', { a: 5 }],
            ['Un niño usa su mano, que es más pequeña: le caben 7.', { b: 7 }],
            ['La mesa no cambió, pero salieron dos números distintos.', {}],
            ['Por eso se usa una medida igual para todos. Se llama unidad: por ejemplo, el metro.', { c: 1 }],
            ['Lo que se mide, aquí el largo, se llama magnitud.', { m: 1 }],
          ], 'Medir es comparar con una unidad. La magnitud es lo que se mide; la unidad, con qué se compara.'),
          xpHaz('dibujo', 'Mide el cuaderno usando borradores: arrastra hasta que lo cubran justo de punta a punta.', { dib: borradores, v: { n: 0 }, metas: { n: 6 }, alto: 180,
            manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'borradores en fila' }], lee: v => `$${R(v.n)}$ borradores` }, 'El cuaderno mide 6 borradores: el borrador sirvió de unidad.')],
        ['Desde cero: cuatro magnitudes',
          xpMira('dibujo', 'En ciencias vas a medir sobre todo **cuatro cosas**. Cada una tiene su unidad y un símbolo corto.', { dib: cuatro, v: { k: 0, s: 0 }, alto: 212 }, [
            ['Una magnitud es algo que se puede medir con un número.', {}],
            ['El largo dice cuánto hay de punta a punta. Su unidad es el metro.', { k: 1 }],
            ['La masa dice cuánta materia tiene algo. Se mide en gramos.', { k: 2 }],
            ['El volumen dice cuánto espacio ocupa algo. Para líquidos se usa el litro.', { k: 3 }],
            ['El tiempo dice cuánto dura algo. Su unidad es el segundo.', { k: 4 }],
            ['El símbolo es la forma corta: m, g, L y s. Va sin punto al final.', { s: 1 }],
          ], 'Largo: metro (m). Masa: gramo (g). Volumen: litro (L). Tiempo: segundo (s).'),
          xpHaz('hoja', 'Pon al margen la magnitud que se está preguntando.', { modo: 'margen', rotulos: ['largo', 'tiempo', 'volumen'], meta: [1, 2, 0], paras: [['¿Cuánto dura una canción?'], ['¿Cuánto jugo cabe en un termo?'], ['¿Qué tan alto es un poste?']], pista: 'Pregunta si se habla de duración, de espacio ocupado o de punta a punta.' }, 'Duración: tiempo. Lo que cabe: volumen. Altura: largo.')],
      ],
      luego: {
        'Desde cero: medir es comparar': [['Paso a paso: centímetros y milímetros',
          xpMira('dibujo', 'Miremos la regla **con lupa**. Un **centímetro** (cm) se divide en 10 partes iguales llamadas **milímetros** (mm).', { dib: lupa, v: { l: 0, z: 0, p: 0 }, alto: 206 }, [
            ['Acercamos la regla. Los números grandes marcan los centímetros.', {}],
            ['Entre el 0 y el 1 hay diez espacios iguales: cada uno es un milímetro.', { z: 1 }],
            ['La barra pasa del 2 y no llega al 3. Primero: 2 centímetros completos.', { l: 24, p: 1 }],
            ['Después cuenta los espacios de más, desde el 2: son 4 milímetros.', { p: 2 }],
            ['Se escribe 2.4 cm. El punto separa los centímetros de sus partes.', { p: 3 }],
            ['Cada parte es una décima: el 4 son 4 de las 10 partes de un centímetro.', { p: 4 }],
          ], 'Antes del punto van los centímetros completos; después, los milímetros sobrantes: $2.4$ cm.'),
          xpHaz('casillas', 'Escribe cada largo como un solo número en centímetros.', { filas: [{ tex: '$3$ cm y $5$ mm', r: '3.5 cm' }, { tex: '$0$ cm y $8$ mm', r: '0.8 cm' }], fichas: ['3.5 cm', '0.8 cm', '35 cm', '8 cm', '5.3 cm'], pista: 'Los centímetros completos van antes del punto y los milímetros, después.' }, '$3$ cm y $5$ mm son $3.5$ cm; $8$ mm son $0.8$ cm, porque no completan un centímetro.')]],
        'Desde cero: cuando no empieza en cero': [['Paso a paso: restar para saber el largo',
          xpMira('dibujo', 'Ahora con decimales. Para **restar** dos marcas se escribe un número debajo del otro, con el punto alineado.', { dib: resta, v: { p: 0 }, alto: 224 }, [
            ['Esta barra empieza en 1.3 y termina en 5.8. Vamos despacio.', {}],
            ['Primero anota la marca donde empieza: 1.3 centímetros.', { p: 1 }],
            ['Ahora anota la marca donde termina: 5.8 centímetros.', { p: 2 }],
            ['Pon el final arriba y el comienzo abajo, punto debajo de punto.', { p: 3 }],
            ['Resta: 8 décimas menos 3 son 5; 5 enteros menos 1 son 4. Mide 4.5 cm.', { p: 4 }],
            ['Comprueba: desde 1.3, avanzar 4.5 centímetros te deja en 5.8.', { p: 5 }],
          ], 'Largo = marca final − marca inicial. Se restan primero las décimas y luego los enteros.'),
          xpHaz('casillas', 'Cada objeto va de una marca a otra de la regla. Pon cuánto mide.', { filas: [{ tex: 'de $3.1$ a $8.4$ cm', r: '5.3 cm' }, { tex: 'de $2.7$ a $4.9$ cm', r: '2.2 cm' }], fichas: ['5.3 cm', '2.2 cm', '8.4 cm', '11.5 cm', '7.6 cm'], pista: 'Resta la marca donde empieza de la marca donde termina.' }, '$8.4 - 3.1 = 5.3$ cm y $4.9 - 2.7 = 2.2$ cm.')]],
        'Elegir la unidad': [['Paso a paso: ¿esa medida tiene sentido?',
          xpMira('dibujo', 'Para saber si una medida es **razonable**, compárala con cosas que ya conoces. Guarda estas referencias.', { dib: referencias, v: { k: 0, q: 0, km: 0 }, alto: 226 }, [
            ['Antes de creer una medida, compárala con algo conocido.', {}],
            ['Largo: una uña tiene cerca de 1 cm de ancho; un paso largo mide cerca de 1 m.', { k: 1 }],
            ['Para distancias grandes está el kilómetro, km: son 1 000 metros.', { km: 1 }],
            ['Masa: un billete tiene cerca de 1 g; una bolsa de azúcar, 1 kg, que son 1 000 g.', { k: 2, km: 0 }],
            ['Volumen: una cucharadita son 5 mililitros, mL. En 1 litro caben 1 000 mL.', { k: 3 }],
            ['Tiempo: un latido dura cerca de 1 segundo; un minuto son 60 segundos.', { k: 4 }],
            ['Un cuaderno de 30 kg es imposible: esa es la masa de un niño.', { q: 1 }],
          ], 'Una medida es razonable si se parece a lo que ya conoces. Revisa el número y también la unidad.'),
          xpHaz('hoja', 'Toca las **dos** medidas que son imposibles.', { modo: 'toca', meta: [1, 3], paras: [['Un perro mediano de 20 kg'], ['Un celular de 40 kg'], ['Una cucharada de sopa de 15 mL'], ['Un bus largo que mide 12 cm']], pista: 'Compara cada una con la bolsa de azúcar, la cucharadita o el ancho de la uña.' }, 'Un celular de 40 kg pesaría como 40 bolsas de azúcar, y un bus no mide 12 cm, sino unos 12 m.')]],
        'Convertir sin enredos': [['Paso a paso: bajar varios escalones',
          xpMira('dibujo', '**Convertir** es escribir la misma medida con otra unidad. A veces hay que bajar **varios escalones**, de uno en uno.', { dib: escalera, v: { k: 1, val: '7', t: '7 km' }, alto: 200 }, [
            ['Pregunta: ¿cuánto son 7 km en metros, en centímetros y en milímetros?', {}],
            ['Primer escalón: 1 km son 1 000 m. Entonces 7 km son 7 000 m.', { k: 2, val: '7|7 000', t: '7 × 1 000 = 7 000' }],
            ['Segundo escalón: 1 m son 100 cm. Los 7 000 m son 700 000 cm.', { k: 3, val: '7|7 000|700 000', t: '7 000 × 100' }],
            ['Tercer escalón: 1 cm son 10 mm. Salen 7 000 000 mm.', { k: 4, val: '7|7 000|700 000|7 000 000', t: '700 000 × 10' }],
            ['Cada escalón usa el resultado del anterior, no el 7 del comienzo.', { t: 'de escalón en escalón' }],
            ['Es la misma distancia: unidad más pequeña, número más grande.', { t: 'la distancia no cambia' }],
          ], 'km a m: por 1 000. m a cm: por 100. cm a mm: por 10. Cada paso sale del anterior.'),
          xpHaz('casillas', 'Una viga mide **8 m**. Baja la escalera.', { filas: [{ tex: '$8$ m en cm', r: '800' }, { tex: '$8$ m en mm', r: '8 000' }], fichas: ['800', '8 000', '80', '80 000', '108'], pista: 'Primero pasa a centímetros y usa ese resultado para pasar a milímetros.' }, '$8 \\cdot 100 = 800$ cm y $800 \\cdot 10 = 8\\,000$ mm.')],
        ['Paso a paso: correr el punto',
          xpMira('dibujo', 'Hay un atajo para multiplicar por 10, 100 o 1 000: **correr el punto** tantos lugares como ceros haya.', { dib: punto('236', 1), v: { p: 0, t: '2.36 L → mL', r: '' }, alto: 170 }, [
            ['¿Cuántos mililitros son 2.36 litros? Un litro tiene 1 000 mL.', {}],
            ['Vamos a una unidad más pequeña: hay que multiplicar por 1 000.', { t: '2.36 × 1 000' }],
            ['El 1 000 tiene tres ceros: el punto correrá tres lugares a la derecha.', { r: '3 ceros: 3 lugares' }],
            ['Con dos saltos el punto ya pasó todas las cifras: vamos en 236.', { p: 2, r: 'van 2 saltos: 236' }],
            ['Falta un salto. En la casilla vacía se escribe un cero: 2 360.', { p: 3, r: '2.36 L = 2 360 mL' }],
            ['Si tocara dividir, el punto correría hacia la izquierda.', { r: 'dividir: a la izquierda' }],
          ], 'Por 1 000: tres lugares a la derecha. Entre 1 000: tres lugares a la izquierda.'),
          xpHaz('dibujo', 'Pasa **2 700 mL** a litros. Eso es dividir entre 1 000: mueve el punto con la perilla.', { dib: punto('2700', 4), v: { p: 0, t: '2 700 mL → L' }, metas: { p: -3 }, alto: 210,
            manijas: [{ k: 'p', min: -3, max: 3, paso: 1, et: 'lugares (negativo: izquierda)' }] }, '$2\\,700 \\div 1\\,000 = 2.7$ L: el punto corrió tres lugares a la izquierda.')],
        ['Paso a paso: subir dividiendo',
          xpMira('dibujo', 'Antes de calcular, pregunta: ¿la unidad nueva es **más grande** o **más pequeña**? Eso decide si divides o multiplicas.', { dib: subir, v: { k: 0, r: 0, t: '¿la unidad nueva es más grande?' }, alto: 204 }, [
            ['Ahora el viaje puede ir al revés: de una unidad pequeña a una grande.', {}],
            ['Para pasar 380 cm a metros: el metro es más grande, así que se divide.', { k: 1 }],
            ['Un metro tiene 100 cm. 380 entre 100 es 3.8: dos lugares a la izquierda.', { r: 1 }],
            ['650 g en kilogramos: 1 kg son 1 000 g. 650 entre 1 000 es 0.65.', { k: 2, r: 2 }],
            ['Pero 5 kg en gramos va a una unidad pequeña: 5 por 1 000 son 5 000 g.', { k: 3, r: 3 }],
            ['Revisa: unidad más grande, número más pequeño. Y al contrario.', { t: 'unidad grande, número pequeño' }],
          ], 'Hacia una unidad más grande se divide; hacia una más pequeña se multiplica.'),
          xpHaz('casillas', 'Decide si se multiplica o se divide y pon cada resultado.', { filas: [{ tex: '$720$ cm en m', r: '7.2' }, { tex: '$6$ L en mL', r: '6 000' }, { tex: '$900$ g en kg', r: '0.9' }], fichas: ['7.2', '6 000', '0.9', '72', '600', '9 000'], pista: 'Metro y kilogramo son unidades grandes; el mililitro es pequeña.' }, '$720 \\div 100 = 7.2$; $6 \\cdot 1\\,000 = 6\\,000$; $900 \\div 1\\,000 = 0.9$.')]],
        'Más difícil: el tiempo va de sesenta en sesenta': [['Paso a paso: convertir antes de repartir',
          xpMira('dibujo', '**Dividir** también es preguntar cuántas veces cabe un trozo en un total. Las dos medidas deben tener la **misma unidad**.', { dib: cortar, v: { c: 0, t: '¿cuántos trozos caben?', q: 'el total', r: '', x: 0 }, alto: 204 }, [
            ['Repartir es preguntar cuántas veces cabe un trozo en el total.', {}],
            ['Una cuerda de 3 m se corta en trozos de 50 cm. Hay dos unidades.', { t: 'trozos de 50 cm', q: '3 m' }],
            ['Primero se igualan: 3 m por 100 son 300 cm.', { q: '300 cm' }],
            ['Ahora se corta: un trozo, dos, tres.', { c: 3 }],
            ['Cuatro, cinco y seis. Se escribe 300 entre 50 igual a 6.', { c: 6, r: '300 ÷ 50 = 6 trozos' }],
            ['Si divides 3 entre 50 sin convertir, sale 0.06: ni un trozo.', { x: 1 }],
          ], 'Primero la misma unidad en las dos medidas; después se divide.'),
          xpHaz('casillas', 'Una tira de **4 m** se corta en trozos de **80 cm**.', { filas: [{ tex: 'la tira, en cm', r: '400' }, { tex: 'trozos que salen', r: '5' }], fichas: ['400', '5', '40', '20', '80'], pista: 'Convierte los metros y después mira cuántas veces cabe el trozo.' }, '$4$ m $= 400$ cm y $400 \\div 80 = 5$ trozos.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes al medir. Míralos con calma para no repetirlos.', { dib: malBien([['5 ÷ 20 = 0.25', '500 ÷ 20 = 25'], ['240 cm = 24 000 m', '240 cm = 2.4 m'], ['de 3 a 9: mide 9', 'de 3 a 9: mide 6'], ['la tiza mide 8', 'la tiza mide 8 cm']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: dividir sin tener la misma unidad. Aquí eran 5 m en trozos de 20 cm.', { f1: 1 }],
            ['5 m son 500 cm. Ahora sí: 500 entre 20 son 25 trozos.', {}],
            ['Error 2: multiplicar cuando la unidad nueva es más grande.', { f2: 1 }],
            ['El metro es más grande: 240 entre 100 son 2.4 m. Eso sí tiene sentido.', {}],
            ['Error 3: leer solo la marca final cuando el objeto no empieza en cero.', { f3: 1 }],
            ['Error 4: dar un número sin unidad. Un 8 solo no dice 8 de qué.', { f4: 1 }],
          ], 'Misma unidad antes de operar, pensar si divides o multiplicas, restar marcas y escribir la unidad.'),
          xpHaz('hoja', 'Toca las **dos** igualdades que están bien.', { modo: 'toca', meta: [0, 2], paras: [['60 cm = 0.6 m'], ['4 km = 40 m'], ['800 mL = 0.8 L'], ['2 kg = 0.002 g']], pista: 'Si la unidad de la derecha es más grande, su número debe ser más pequeño. Cuenta los lugares.' }, '$60 \\div 100 = 0.6$ m y $800 \\div 1\\,000 = 0.8$ L. En cambio, 4 km son 4 000 m y 2 kg son 2 000 g.')]],
      },
      previo: {
        'Los prefijos': [['Desde cero: por 10, 100 y 1 000',
          xpMira('dibujo', 'Para cambiar de unidad hay que **multiplicar** o **dividir** por 10, 100 o 1 000. Mira cómo se mueven las cifras.', { dib: casillas, v: { k: 0, t: '3.5' }, alto: 158 }, [
            ['Este número es 3.5: tres unidades y cinco décimas.', {}],
            ['Multiplicar por 10 corre cada cifra una casilla a la izquierda: 35.', { k: 1, t: '3.5 × 10 = 35' }],
            ['Por 100 son dos casillas. El hueco se llena con un cero: 350.', { k: 2, t: '3.5 × 100 = 350' }],
            ['Por 1 000 son tres casillas: 3 500. Tantas casillas como ceros.', { k: 3, t: '3.5 × 1 000 = 3 500' }],
            ['Dividir va al revés: entre 10, una casilla a la derecha: 0.35.', { k: -1, t: '3.5 ÷ 10 = 0.35' }],
            ['Entre 100, dos casillas: 0.035. Multiplicar agranda y dividir achica.', { k: -2, t: '3.5 ÷ 100 = 0.0<tspan>35</tspan>' }],
            ['Una centésima es 1 de 100 partes iguales; una milésima, 1 de 1 000.', { t: '0.01 y 0.00<tspan>1</tspan>' }],
          ], 'Por 10, 100, 1 000 las cifras suben 1, 2 o 3 casillas; al dividir, bajan esas mismas.'),
          xpHaz('casillas', 'Corre las cifras en tu cabeza y pon cada resultado.', { filas: [{ tex: '$6.2 \\times 100$', r: '620' }, { tex: '$47 \\div 100$', r: '0.47' }], fichas: ['620', '0.47', '62', '4.7', '6 200'], pista: 'El 100 tiene dos ceros: son dos casillas. Mira si el número debe crecer o achicarse.' }, '$6.2 \\times 100 = 620$ y $47 \\div 100 = 0.47$.')]],
      },
      practica: {
        'Paso a paso: restar para saber el largo': ['medir-regla-rota'],
        'Paso a paso: ¿esa medida tiene sentido?': ['medir-unidad-sensata'],
        'Paso a paso: subir dividiendo': ['medir-punto-corre', 'medir-podio-unidades'],
        'Paso a paso: convertir antes de repartir': ['medir-rollo-pedazos', 'completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Medir es comparar con una unidad. Resta las marcas, revisa que la medida tenga sentido y usa la misma unidad antes de operar.',
    });
  }

  // =============================================================================================== 2 · masa, volumen y peso
  {
    // Cinco cosas: cuáles son materia.
    const materia = (v, K) => {
      const X = i => 40 + i * 65;
      let h = K.t(170, 20, v.t, 'ta');
      const cosa = [
        () => K.p([[X(0) - 24, 96], [X(0) - 16, 70], [X(0) + 4, 62], [X(0) + 22, 76], [X(0) + 24, 96]], 'fz'),
        () => K.r(X(1) - 8, 48, 16, 12, 'fc', 2) + K.r(X(1) - 17, 60, 34, 38, 'fa', 8),
        () => K.c(X(2), 68, 23, 'ff') + K.l(X(2), 91, X(2) - 6, 108, 'lm'),
        () => `<ellipse class="xf fn d" cx="${X(3)}" cy="92" rx="26" ry="8"/>`,
        () => K.t(X(4), 90, '♪', 'B tg'),
      ];
      ['piedra', 'agua', 'aire', 'sombra', 'música'].forEach((n, i) => {
        h += K.f(v.k - i, cosa[i]() + K.t(X(i), 132, n, 's')) + K.f(v.s - i, K.t(X(i), 158, i < 3 ? 'sí' : 'no', i < 3 ? 'to' : 'tf'));
      });
      return h;
    };
    // Pesas de 100 g que completan un kilogramo.
    const pesas = (v, K) => {
      let h = '';
      for (let i = 0; i < 10; i++) {
        const x = 40 + (i % 5) * 56, y = 24 + Math.floor(i / 5) * 54;
        h += i < R(v.n) ? K.r(x + 14, y, 12, 8, 'fg', 2) + K.r(x - 2, y + 8, 44, 36, 'fg', 6) + K.t(x + 20, y + 31, '100 g', 's') : K.r(x - 2, y + 8, 44, 36, 'fc d', 6);
      }
      return h + K.t(170, 164, v.r, 'b ta');
    };
    // Balanza de dos platos. v.w: pesas disponibles «200,200»; v.n: cuántas van puestas; v.t: inclinación.
    const balanza = (v, K) => {
      const yl = 112 + v.t, yr = 112 - v.t, w = v.w.split(',');
      let h = K.p([[150, 176], [190, 176], [170, 114]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(44, yl - 48, 62, 46, 'ff', 8) + K.t(75, yl - 20, 'bolsa', 's') + K.l(40, yl - 1, 110, yl - 1, 'gr') + K.l(228, yr - 1, 312, yr - 1, 'gr');
      w.slice(0, R(v.n)).forEach((m, i) => { const x = 236 + (i % 2) * 36, y = yr - 26 - Math.floor(i / 2) * 27; h += K.r(x, y, 32, 23, 'fg', 4) + K.t(x + 16, y + 16, m, 's'); });
      return h + K.t(170, 26, 'balanza de dos platos', 's tm') + K.t(170, 200, v.r || '', 'ta');
    };
    // Un cubito de 1 cm³ y un cubo de un litro.
    const espacio = (v, K) => K.t(170, 22, v.t, 'ta') +
      K.f(v.a, K.caja([70, 150], 24, 1, 1, 1, 'fg') + K.t(72, 176, '1 cm³', '')) + K.f(v.b, K.t(72, 200, '= 1 mL', 'tg')) +
      K.f(v.c, K.caja([236, 190], 7, 10, 10, 10, 'fa') + K.t(236, 214, '1 000 cm³ = 1 L', 's ta'));
    // Probeta ampliada: de v.b a v.b + 10, con 5 espacios de 2 mL.
    const rayas = (v, K) => {
      const Y = m => 164 - (m - v.b) * 11.4, y = Y(v.n);
      let h = K.p([[121, y - 7], [136, y - 2], [170, y], [204, y - 2], [219, y - 7], [219, 186], [121, 186]], 'fa');
      h += K.l(120, 24, 120, 187, 'gr') + K.l(220, 24, 220, 187, 'gr') + K.l(120, 187, 220, 187, 'gr');
      for (let i = 0; i <= 5; i++) h += K.l(120, Y(v.b + i * 2), i % 5 ? 138 : 150, Y(v.b + i * 2), i % 5 ? 'lm' : 'lg');
      h += K.t(112, Y(v.b) + 5, v.b, '', 'end') + K.t(112, Y(v.b + 10) + 5, v.b + 10, '', 'end') + K.t(170, 18, 'mL', 's tm');
      h += K.f(v.m, K.t(40, 112, 'menisco', 's tf') + K.l(68, 108, 160, y, 'lf'));
      h += K.f(v.e, `<ellipse class="xf fc" cx="296" cy="${K.n(y)}" rx="17" ry="9"/>` + K.c(292, y, 4, 'fk') + K.l(276, y, 226, y, 'lg d') + K.t(284, y + 28, 'ojo al nivel', 's tg'));
      return h + K.t(170, 212, v.r || '', 's ta');
    };
    // Dos probetas: el agua sola y con un candado hundido.
    const candado = (v, K) => {
      const tubo = (x, mL, hay) => {
        const Y = m => 176 - m * 2.8;
        let h = K.r(x - 30, 30, 60, 150, 'fc', 6) + K.r(x - 28, Y(mL), 56, 178 - Y(mL), 'fa', 3);
        for (let i = 1; i <= 10; i++) h += K.l(x - 30, Y(i * 5), x - (i % 2 ? 22 : 17), Y(i * 5), 'lm');
        if (hay) h += K.arc(x, 156, 8, 0, 180, 'lg gr') + K.r(x - 13, 156, 26, 18, 'fg', 4);
        return h;
      };
      let h = tubo(90, v.a, false) + K.t(90, 198, 'agua sola', 's tm');
      h += K.f(v.l, K.t(90, 176 - v.a * 2.8 - 8, `${R(v.a)} mL`, 'ta'));
      h += K.f(v.w, tubo(250, v.d, true) + K.t(250, 176 - v.d * 2.8 - 8, `${R(v.d)} mL`, 'tg') + K.t(250, 198, 'con el candado', 's tm'));
      return h + K.t(170, 220, v.r, 's to');
    };
    // Una caja que se llena por capas de cubitos.
    const capas = (a, b, u, cuenta) => (v, K) => {
      let h = K.caja([150, 180], u, a, b, Math.max(0.001, v.c), 'fa');
      h += K.t(284, 60, `capas: ${R(v.c)}`, 'ta');
      if (cuenta) h += K.t(284, 86, `cubitos: ${a * b * R(v.c)}`, 's tg');
      return h + K.t(170, 208, v.r || '', 's to');
    };
    // Empujar, jalar y la gravedad.
    const fuerzas = (v, K) => K.t(170, 20, 'fuerza: un empujón o un jalón', 'ta') +
      K.f(v.a, K.r(60, 70, 40, 40, 'fa', 5) + K.ar(16, 90, 56, 90, 'lf gr') + K.t(58, 142, 'empujón', 's')) +
      K.f(v.b, K.r(124, 62, 52, 60, 'fc', 5) + K.r(146, 80, 42, 22, 'fg', 4) + K.ar(190, 91, 228, 91, 'lf gr') + K.t(174, 142, 'jalón', 's')) +
      K.f(v.c, K.c(286, 58, 13, 'ff') + K.l(286, 45, 292, 38, 'lo') + K.ar(286, 76, 286, 112, 'lf gr') + K.l(250, 120, 322, 120, 'lg gr') + K.t(286, 142, 'gravedad', 's')) +
      K.f(v.n, K.t(170, 174, 'unidad de fuerza: newton (N)', 'tg')) + K.f(v.m, K.t(170, 200, 'sostener 100 g: cerca de 1 N', 's to'));
    // Balanza, probeta y dinamómetro.
    const tres = (v, K) => {
      let h = K.p([[48, 116], [72, 116], [60, 82]], 'fa') + K.l(20, 82, 100, 82, 'la gr') + K.r(22, 62, 24, 18, 'ff', 3) + K.r(74, 66, 22, 14, 'fg', 3);
      h += K.r(154, 44, 32, 74, 'fc', 4) + K.r(156, 78, 28, 38, 'fA', 2);
      for (let i = 1; i < 6; i++) h += K.l(154, 118 - i * 12, 164, 118 - i * 12, 'lm');
      const largo = 40 + 24 * v.s, zig = [];
      for (let i = 0; i <= 8; i++) zig.push([280 + (i === 0 || i === 8 ? 0 : i % 2 ? 9 : -9), 30 + largo * i / 8]);
      h += K.l(254, 30, 306, 30, 'gr') + K.pl(zig, 'lm') + K.r(266, 30 + largo, 28, 24, 'fg', 4);
      [[60, 'balanza', 'masa', 'g o kg'], [170, 'probeta', 'volumen', 'mL o L'], [280, 'dinamómetro', 'peso', 'newtons: N']].forEach(([x, n, m, u], i) => {
        h += K.t(x, 144, n, 's') + K.f(v.k - i, K.t(x, 166, m, 'ta') + K.t(x, 186, u, 's tm'));
      });
      return h + K.f(v.e, K.t(170, 212, 'regla: longitud · reloj: tiempo', 's tg'));
    };
    // El peso de la misma maleta en la Tierra y en la Luna (flechas a escala).
    const maleta = (v, K) => {
      const col = (x, lugar, g, largo, n, ver) => K.t(x, 48, lugar, '') + K.f(v.g, K.t(x, 66, g, 's tg')) +
        K.r(x - 30, 78, 60, 30, 'fa', 6) + K.t(x, 98, '20 kg', 's') + K.ar(x, 110, x, 110 + largo, 'lf gr') + K.f(ver, K.t(x, 196, n, 'b tf'));
      let h = K.t(170, 22, 'peso = masa × g', 'b ta');
      h += K.f(v.t, col(86, 'Tierra', 'g: unos 10 N/kg', 64, '200 N', 1));
      h += K.f(v.l, col(254, 'Luna', 'g: 1.6 N/kg', 11, '32 N', v.v));
      return h + K.t(170, 220, v.r || '', 's to');
    };
    // Una persona de 45 kg en dos lugares.
    const dos = (v, K) => K.t(86, 22, 'Tierra: g = 10', 'ta') + K.t(254, 22, 'Luna: g = 1.6', 'tg') +
      VV.persona(86, 62, '45 kg', 'fa') + VV.persona(254, 62, '45 kg', 'fg') + K.l(170, 36, 170, 168, 'ls d') +
      K.f(v.a, K.t(86, 118, '45 × 10', '') + K.t(86, 142, '= 450 N', 'b ta')) +
      K.f(v.b, K.t(254, 112, '45 × 1 = 45', 's')) + K.f(v.c, K.t(254, 132, '45 × 0.6 = 27', 's')) + K.f(v.d, K.t(254, 158, '45 + 27 = 72 N', 'tg')) +
      K.f(v.e, K.r(50, 178, 240, 30, 'fo', 8) + K.t(170, 198, 'masa: 45 kg en los dos', 's'));

    xpDetalla('icf-cn-medir-2', {
      antes: [
        ['Desde cero: ¿qué es la materia?',
          xpMira('dibujo', 'Esta lección habla de las cosas que te rodean. En ciencias, aquello de lo que están hechas se llama **materia**.', { dib: materia, v: { k: 0, s: 0, t: '¿qué es materia?' }, alto: 172 }, [
            ['Materia es todo lo que ocupa un espacio y tiene masa.', {}],
            ['Una piedra es materia: ocupa un lugar y cuesta levantarla.', { k: 1, s: 1 }],
            ['El agua también: llena una botella y la hace más difícil de cargar.', { k: 2, s: 2 }],
            ['El aire es materia aunque no se vea: al inflar un balón ocupa su interior.', { k: 3, s: 3 }],
            ['Una sombra no es materia: no ocupa espacio ni tiene masa. La música tampoco.', { k: 5, s: 5 }],
            ['A la materia se le pueden medir cosas distintas. Vamos una por una.', { t: '¿qué se le puede medir?' }],
          ], 'Materia es lo que ocupa espacio y tiene masa, aunque sea un gas que no se ve.'),
          xpHaz('hoja', 'Toca las **dos** cosas que son materia.', { modo: 'toca', meta: [1, 3], paras: [['El eco de un grito'], ['La arena de una playa'], ['La sombra de un poste'], ['El gas guardado en una pipeta de cocina']], pista: 'Pregunta si ocupa un espacio y si tiene masa, aunque no se vea.' }, 'La arena y el gas ocupan espacio y tienen masa; el eco y la sombra, no.')],
        ['Desde cero: gramos y kilogramos',
          xpMira('dibujo', 'La **masa** de algo se escribe en **gramos** o en **kilogramos**. Antes de usar la balanza, repasemos cómo se juntan.', { dib: pesas, v: { n: 0, r: 'g y kg' }, alto: 176 }, [
            ['La masa se mide en gramos, g, y en kilogramos, kg.', {}],
            ['Esta pesa pequeña tiene una masa de 100 gramos.', { n: 1, r: '100 g' }],
            ['Cinco pesas iguales juntan 500 gramos.', { n: 5, r: '5 × 100 = 500 g' }],
            ['Diez pesas juntan 1 000 gramos.', { n: 10, r: '10 × 100 = 1 000 g' }],
            ['A 1 000 gramos se les llama 1 kilogramo. Es la misma masa.', { r: '1 000 g = 1 kg' }],
          ], 'Las masas se suman. 1 kg = 1 000 g.'),
          xpHaz('casillas', 'Junta las masas.', { filas: [{ tex: '$3$ pesas de $200$ g', r: '600 g' }, { tex: '$2$ kg en gramos', r: '2 000 g' }], fichas: ['600 g', '2 000 g', '200 g', '203 g', '500 g'], pista: 'Repite la pesa tantas veces como haya. Cada kilogramo trae mil gramos.' }, '$3 \\cdot 200 = 600$ g y $2$ kg $= 2\\,000$ g.')],
      ],
      previo: {
        'El volumen y la probeta': [['Desde cero: el espacio que ocupa',
          xpMira('dibujo', 'Segunda pregunta sobre la materia: ¿cuánto **espacio** ocupa? Eso es el **volumen**. Tiene dos tipos de unidades.', { dib: espacio, v: { a: 0, b: 0, c: 0, t: 'volumen: espacio ocupado' }, alto: 226 }, [
            ['Volumen es cuánto espacio ocupa algo.', {}],
            ['Este dado mide 1 cm por cada lado: ocupa 1 centímetro cúbico, 1 cm³.', { a: 1 }],
            ['El 3 pequeño recuerda que cuentan tres medidas: largo, ancho y alto.', { t: 'largo, ancho y alto' }],
            ['Ese mismo espacio, lleno de líquido, se llama 1 mililitro: 1 mL.', { b: 1, t: '1 cm³ = 1 mL' }],
            ['Un cubo de 10 cm de lado guarda 1 000 dados pequeños: es 1 litro.', { c: 1, t: '1 000 mL = 1 L' }],
          ], '1 cm³ = 1 mL, y 1 000 cm³ = 1 000 mL = 1 L.'),
          xpHaz('casillas', 'El mismo espacio con otro nombre.', { filas: [{ tex: '$250$ cm³ en mL', r: '250' }, { tex: '$3$ L en cm³', r: '3 000' }], fichas: ['250', '3 000', '25', '300', '2 500'], pista: 'Un centímetro cúbico es igual a un mililitro, y un litro trae mil.' }, '$250$ cm³ $= 250$ mL y $3$ L $= 3\\,000$ cm³.')],
        ['Paso a paso: leer la probeta',
          xpMira('dibujo', 'La **probeta** es un tubo de vidrio o plástico con rayas. Antes de leerla, averigua **cuánto vale cada raya**.', { dib: rayas, v: { b: 20, n: 20, m: 0, e: 0, r: '' }, alto: 220 }, [
            ['La probeta sirve para medir el volumen de un líquido.', {}],
            ['Entre 20 y 30 mL hay 5 espacios iguales: cada raya vale 2 mL.', { r: '10 ÷ 5 = 2 mL por raya' }],
            ['El agua forma una curva llamada menisco. Se lee en su punto más bajo.', { n: 26, m: 1, r: 'se lee el fondo de la curva' }],
            ['Pon los ojos a la altura del agua, no la mires desde arriba.', { e: 1 }],
            ['El fondo de la curva está 3 rayas sobre el 20: son 20 más 6, o sea 26 mL.', { r: '20 + 3 × 2 = 26 mL' }],
          ], 'Halla cuánto vale cada raya y lee el punto más bajo del menisco, con los ojos a su altura.'),
          xpHaz('dibujo', 'Llena esta probeta hasta que marque **38 mL**.', { dib: rayas, v: { b: 30, n: 30, m: 0, e: 0, r: '' }, metas: { n: 38 }, alto: 260,
            manijas: [{ k: 'n', min: 30, max: 40, paso: 2, et: 'echa agua', rot: () => '' }] }, 'Cada raya vale 2 mL: 38 mL son cuatro rayas por encima del 30.')]],
        'El peso y la gravedad': [['Desde cero: fuerza y gravedad',
          xpMira('dibujo', 'Tercera pregunta: **con qué fuerza** cae algo. Antes hay que saber qué es una **fuerza** y qué es la **gravedad**.', { dib: fuerzas, v: { a: 0, b: 0, c: 0, n: 0, m: 0 }, alto: 210 }, [
            ['Una fuerza es un empujón o un jalón.', {}],
            ['Cuando empujas una caja, le haces una fuerza.', { a: 1 }],
            ['Cuando abres un cajón, lo jalas: también es una fuerza.', { b: 1 }],
            ['La Tierra jala hacia abajo todo lo que tiene masa. Ese jalón es la gravedad.', { c: 1 }],
            ['Las fuerzas se miden en newtons, que se escriben con una N.', { n: 1 }],
            ['Para sostener algo de 100 gramos haces cerca de 1 newton de fuerza.', { m: 1 }],
          ], 'La gravedad es el jalón de un planeta o luna. Las fuerzas se miden en newtons (N).'),
          xpHaz('hoja', 'Pon al margen qué clase de fuerza actúa.', { modo: 'margen', rotulos: ['gravedad', 'empujón', 'jalón'], meta: [1, 0, 2], paras: [['Cierras una gaveta desde afuera, hacia adentro'], ['Un mango se suelta y cae de la rama'], ['Arrastras un trineo con una cuerda']], pista: 'Mira si algo empuja, si algo tira o si nadie toca y aun así cae.' }, 'Empujar la gaveta es un empujón; el mango cae por la gravedad; la cuerda jala.')]],
      },
      luego: {
        'La masa y la balanza': [['Paso a paso: sumar las pesas',
          xpMira('dibujo', 'La **balanza de dos platos** compara dos masas. Cuando queda **derecha**, a cada lado hay la misma masa.', { dib: balanza, v: { w: '200,200,200,100', n: 0, t: 16, r: '' }, alto: 210 }, [
            ['A un lado va la bolsa; al otro se ponen pesas de masa conocida.', {}],
            ['Con 200 g el plato de las pesas sigue arriba: la bolsa tiene más masa.', { n: 1, t: 12, r: '200 g: faltan pesas' }],
            ['Con dos y tres pesas de 200 g la barra se va enderezando.', { n: 3, t: 3, r: '600 g: falta poco' }],
            ['Al sumar una de 100 g, la barra queda derecha.', { n: 4, t: 0, r: 'quedó derecha' }],
            ['Derecha quiere decir masas iguales. Entonces se suman las pesas.', { r: '200+200+200+100 = 700 g' }],
            ['En la Luna se equilibraría con las mismas pesas: compara materia.', { r: 'en la Luna: también 700 g' }],
          ], 'Balanza derecha: la masa del objeto es la suma de todas las pesas del otro plato.'),
          xpHaz('dibujo', 'Esta bolsa equilibra las pesas que ves. Arrastra **su masa**.', { dib: balanza, v: { w: '400,400,100,50', n: 4, t: 0, g: 0 }, metas: { g: 950 }, alto: 244,
            manijas: [{ k: 'g', min: 0, max: 1200, paso: 50, et: 'masa de la bolsa (g)' }], lee: v => `$${v.g}$ g` }, '$400 + 400 + 100 + 50 = 950$ g.')]],
        'El volumen y la probeta': [['Paso a paso: restar para saber el volumen',
          xpMira('dibujo', 'Un objeto de forma rara se mide **hundiéndolo** en agua. Lo que **sube** el nivel es el volumen del objeto.', { dib: candado, v: { a: 24, d: 24, l: 0, w: 0, r: '' }, alto: 228 }, [
            ['Un candado tiene curvas y huecos: con una regla no se mide su volumen.', {}],
            ['Primero se anota el agua sola: 24 mL.', { l: 1 }],
            ['Se mete el candado, que se hunde del todo: el agua sube a 39 mL.', { w: 1, d: 39 }],
            ['No hay más agua que antes: el candado la empujó hacia arriba.', { r: 'el candado empuja el agua' }],
            ['Se resta: 39 menos 24 son 15 mL. Ese es el volumen del candado.', { r: '39 − 24 = 15 mL' }],
            ['Cuidado: 39 mL es hasta dónde llega el agua, no lo que ocupa el candado.', { r: '39 es el nivel, no el objeto' }],
          ], 'Volumen del objeto = nivel con el objeto − nivel del agua sola.'),
          xpHaz('casillas', 'Al hundir dos objetos, el agua subió así. Pon el **volumen** de cada objeto.', { filas: [{ tex: 'de $55$ a $78$ mL', r: '23 mL' }, { tex: 'de $12$ a $20$ mL', r: '8 mL' }], fichas: ['23 mL', '8 mL', '78 mL', '32 mL', '133 mL'], pista: 'Quita del nivel final el agua que ya estaba antes.' }, '$78 - 55 = 23$ mL y $20 - 12 = 8$ mL.')],
        ['Paso a paso: contar cubitos por capas',
          xpMira('dibujo', 'Una caja también tiene volumen. Se cuenta cuántos **cubitos de 1 cm³** caben, **capa por capa**.', { dib: capas(4, 3, 22, true), v: { c: 0, r: '' }, alto: 214 }, [
            ['Esta caja se llena con cubitos de 1 cm³, uno junto a otro.', {}],
            ['En el piso caben 4 a lo largo y 3 a lo ancho: 4 por 3 son 12.', { r: 'piso: 4 × 3 = 12 cubitos' }],
            ['Al llenar ese piso queda una capa: 12 cm³.', { c: 1, r: '1 capa = 12 cm³' }],
            ['Con tres capas iguales son 12, 24 y 36 cm³.', { c: 3, r: '3 capas = 36 cm³' }],
            ['¿Cuántas capas dan 60 cm³? Se divide el total entre una capa.', { r: '60 ÷ 12 = ?' }],
            ['60 entre 12 son 5: hacen falta cinco capas.', { c: 5, r: '5 capas = 60 cm³' }],
          ], 'Volumen = cubitos de una capa × número de capas. Capas = volumen ÷ una capa.'),
          xpHaz('dibujo', 'El piso de esta caja es de **3 por 3** cubitos. Apila capas hasta tener **36 cm³**.', { dib: capas(3, 3, 18, false), v: { c: 1 }, metas: { c: 4 }, alto: 240,
            manijas: [{ k: 'c', min: 1, max: 7, paso: 1, et: 'capas' }] }, 'Cada capa tiene 9 cm³ y $36 \\div 9 = 4$ capas.')]],
        'El peso y la gravedad': [['Paso a paso: cada instrumento',
          xpMira('dibujo', 'Repasemos despacio los **instrumentos**: cada uno mide una magnitud y usa sus propias unidades.', { dib: tres, v: { k: 0, s: 0, e: 0 }, alto: 220 }, [
            ['Cada instrumento sirve para medir una magnitud distinta.', {}],
            ['En la balanza, un queso queda parejo con pesas conocidas: eso da su masa.', { k: 1 }],
            ['En la probeta, el jugo sube hasta una raya: dice cuánto espacio ocupa.', { k: 2 }],
            ['El dinamómetro es un resorte con gancho que se estira según el jalón.', { s: 1 }],
            ['Ese jalón de la Tierra es el peso, y se escribe en newtons.', { k: 3 }],
            ['Para el largo, o longitud, está la regla; para el tiempo, el reloj.', { e: 1 }],
          ], 'Antes de escoger aparato, di qué buscas: materia, espacio, fuerza, largo o tiempo.'),
          xpHaz('hoja', 'Pon al margen el instrumento que usarías.', { modo: 'margen', rotulos: ['balanza', 'probeta', 'dinamómetro'], meta: [1, 2, 0], paras: [['Saber cuánta leche hay en un frasco'], ['Saber con qué fuerza cuelga una sandía'], ['Saber cuánta materia hay en un paquete de café']], pista: 'Primero di la magnitud de cada caso: espacio, fuerza o materia.' }, 'La leche en la probeta, la sandía en el dinamómetro y el café en la balanza.')],
        ['Paso a paso: calcular el peso',
          xpMira('dibujo', 'El peso se puede **calcular** sin resorte: se multiplica la masa por la **gravedad** del lugar, que se escribe **g**.', { dib: maleta, v: { g: 0, t: 0, l: 0, v: 0, r: '' }, alto: 228 }, [
            ['Peso es igual a masa multiplicada por g.', {}],
            ['g dice cuántos newtons jalan a cada kilogramo. Esta g no es el gramo.', { g: 1, r: 'g: newtons por cada kg' }],
            ['Una maleta de 20 kg en la Tierra: 20 por 10 son 200 N.', { t: 1, r: '20 × 10 = 200 N' }],
            ['En la Luna g es 1.6. Para 20 por 1.6, parte el 1.6 en 1 y 0.6.', { l: 1, r: '1.6 = 1 + 0.6' }],
            ['20 por 1 es 20. Para 20 por 0.6: 20 por 6 son 120, y corre el punto: 12.', { r: '20 y 12' }],
            ['Se suman: 20 más 12 son 32 N. Pesa mucho menos allá, con igual masa.', { v: 1, r: '20 + 12 = 32 N' }],
          ], 'Peso (N) = masa (kg) × g (N por cada kg). Con 1.6: la masa más 0.6 veces la masa.'),
          xpHaz('casillas', 'Un bulto de **25 kg**. En la Tierra g = 10 N por kg; en la Luna, 1.6.', { filas: [{ tex: 'peso en la Luna', r: '40 N' }, { tex: 'peso en la Tierra', r: '250 N' }], fichas: ['40 N', '250 N', '25 N', '2.5 N', '400 N'], pista: 'Multiplica los 25 kg por la g de cada lugar. Para 1.6, parte en 1 y 0.6.' }, '$25 \\cdot 1.6 = 25 + 15 = 40$ N y $25 \\cdot 10 = 250$ N.')]],
        'Más difícil: la misma masa, distinto peso': [['Paso a paso: dos lugares, una persona',
          xpMira('dibujo', 'Resolvamos un problema completo: **cuánto pesa** alguien en dos lugares y **qué pasa con su masa**.', { dib: dos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Una joven de 45 kg quiere saber su peso en la Tierra y en la Luna.', {}],
            ['En la Tierra: 45 por 10 son 450 N.', { a: 1 }],
            ['En la Luna es 45 por 1.6. Primero 45 por 1: son 45.', { b: 1 }],
            ['Luego 45 por 0.6: 45 por 6 es 270 y, corriendo el punto, 27.', { c: 1 }],
            ['Se suma: 45 más 27 son 72 N en la Luna.', { d: 1 }],
            ['¿Y su masa allá? Sigue siendo 45 kg: no perdió materia.', { e: 1 }],
          ], 'Calcula cada peso con su g. La masa se copia igual: no depende del lugar.'),
          xpHaz('casillas', 'Un niño de **15 kg** viaja a la Luna, donde g = 1.6 N por kg.', { filas: [{ tex: 'su peso allá', r: '24 N' }, { tex: 'su masa allá', r: '15 kg' }], fichas: ['24 N', '15 kg', '150 N', '9 N', '24 kg'], pista: 'Para el peso, multiplica por 1.6. Para la masa, piensa si cambió su materia.' }, 'Peso: $15 \\cdot 1.6 = 15 + 9 = 24$ N. Masa: los mismos 15 kg.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Tres **errores** que se repiten mucho. Casi siempre vienen de mezclar las palabras masa, peso y volumen.', { dib: malBien([['su peso es 3 kg', 'masa 3 kg, peso 30 N'], ['allá pierde materia', 'igual masa, menos peso'], ['volumen: 75 mL', '75 − 54 = 21 mL']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: decir en ciencias que algo «pesa 3 kilos».', { f1: 1 }],
            ['Los kilos miden la masa. El peso va en newtons: en la Tierra, unos 30 N.', {}],
            ['Error 2: creer que un ladrillo llevado a Marte tiene menos materia.', { f2: 1 }],
            ['La materia es la misma. Lo que cambia es el jalón de la gravedad: el peso.', {}],
            ['Como pesa menos, allá cuesta menos levantarlo con los mismos brazos.', {}],
            ['Error 3: tomar el nivel final de la probeta como volumen del objeto.', { f3: 1 }],
            ['Hay que restar el agua que ya estaba: 75 menos 54 son 21 mL.', {}],
          ], 'Kilos: masa. Newtons: peso. La masa no cambia al viajar y un volumen hundido es una resta.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['En Marte una roca tiene menos masa'], ['La masa de una roca es igual en Marte'], ['En la Luna una roca pesa menos'], ['El peso se mide en kilogramos']], pista: 'Separa la materia de la roca de la fuerza con que la jalan.' }, 'La masa se conserva y el peso baja donde la gravedad es menor; el peso va en newtons.')]],
      },
      practica: {
        'Paso a paso: sumar las pesas': ['medir-balanza-pesas'],
        'Paso a paso: leer la probeta': ['medir-dos-probetas'],
        'Paso a paso: restar para saber el volumen': ['medir-piedra-sube'],
        'Paso a paso: contar cubitos por capas': ['medir-caja-capas'],
        'Paso a paso: dos lugares, una persona': ['medir-roca-viaja', 'completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Masa es materia (balanza, kg), volumen es espacio (probeta, mL) y peso es fuerza (N): masa por g.',
    });
  }

  // =============================================================================================== 3 · gráficas de dos ejes
  {
    // Tabla de datos de una mata de fríjol.
    const tabla = (cab, filas) => (v, K) => {
      const alto = filas.length > 4 ? 26 : 32;
      let h = K.r(56, 12, 228, 28, v.c > 0.5 ? 'fg' : 'fa', 6) + K.t(110, 31, cab[0], '') + K.t(222, 31, cab[1], '');
      filas.forEach(([a, b], i) => {
        const y = 44 + i * alto;
        h += K.f(v.k - i, K.r(56, y, 228, alto - 4, R(v.h) === i + 1 ? 'fo' : 'fc', 5) + K.t(110, y + alto / 2 + 3, a, '') + K.t(222, y + alto / 2 + 3, b, ''));
      });
      return h + K.t(170, 194, v.r || '', 's to');
    };
    // Una recta con marcas cada v.s.
    const regleta = (v, K) => {
      let h = K.t(170, 24, 'una recta con marcas', 'ta') + K.l(20, 80, 322, 80, 'gr');
      for (let i = 0; i <= 6; i++) {
        const x = 30 + i * 46.5;
        h += K.l(x, 72, x, 88, 'lm') + K.f(v.o, K.t(x, 108, R(i * v.s), 's'));
      }
      h += K.f(v.p, K.c(216, 80, 7, 'fF'));
      h += K.f(v.o, K.t(170, 136, `cada paso vale ${R(v.s)}`, 'b tg'));
      return h + K.f(v.b, K.t(216, 56, `punto: ${R(4 * v.s)}`, 'tf'));
    };
    // Armar los ejes de una gráfica: la estatura según la edad.
    const arma = (v, K) => {
      const px = e => 70 + e / 10 * 240, py = c => 150 - c / 140 * 100;
      let h = K.l(70, 150, 318, 150, 'lm') + K.l(70, 150, 70, 46, 'lm');
      h += K.f(v.t, K.t(170, 18, 'La estatura según la edad', 'b'));
      h += K.f(v.x, K.t(200, 188, 'edad (años)', 'ta'));
      h += K.f(v.y, K.t(10, 38, 'estatura (cm)', 'tf', 'start'));
      h += K.f(v.n, [2, 4, 6, 8].map(e => K.l(px(e), 150, px(e), 155, 'lm') + K.t(px(e), 168, e, 's tm')).join('') + [40, 80, 120].map(c => K.l(70, py(c), 318, py(c), 'ls') + K.t(62, py(c) + 4, c, 's tm', 'end')).join(''));
      h += K.f(v.p, [[2, 86], [4, 101], [6, 115], [8, 127]].map(([e, c]) => K.c(px(e), py(c), 5, 'fa')).join(''));
      return h + K.f(v.k, VV.persona(300, 96, '', 'fg') + K.l(278, 66, 322, 112, 'lf gr') + K.l(322, 66, 278, 112, 'lf gr') + K.t(210, 94, 'no va en un eje', 's tf'));
    };
    // Poner un punto: primero a lo largo, después hacia arriba.
    const cometa = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 25, sy: 5, ex: 'segundo', ey: 'altura (m)' });
      let h = g.h;
      h += K.l(g.px(0), g.py(0), g.px(v.a), g.py(0), 'lg gr') + K.l(g.px(v.a), g.py(0), g.px(v.a), g.py(v.b), 'la gr');
      if (v.o > 0.5) h += K.c(g.px(v.a), g.py(v.b), 6.5, 'fF');
      return h + K.t(220, 18, v.r || '', 'b to');
    };
    const libre = (g) => (v, K) => {
      const q = plano(K, g);
      return q.h + K.l(q.px(v.x), q.py(0), q.px(v.x), q.py(v.y), 'la d') + K.l(q.px(0), q.py(v.y), q.px(v.x), q.py(v.y), 'la d');
    };
    const arrastra = (xm, ym, sx, sy) => [{ k: ['x', 'y'], min: [0, 0], max: [xm, ym], paso: [sx, sy], r: 11, en: v => [56 + v.x / xm * 250, 160 - v.y / ym * 118], de: (a, b) => [(a - 56) / 250 * xm, (160 - b) / 118 * ym] }];
    // Barras con líneas de 40 en 40.
    const lineas = (v, K) => {
      const Y = m => 165 - m / 120 * 130;
      let h = '';
      for (let m = 0; m <= 120; m += 40) h += K.l(48, Y(m), 320, Y(m), m ? 'ls' : 'lm') + K.t(40, Y(m) + 4, m, 's', 'end');
      [['enero', v.a], ['febrero', v.b], ['marzo', v.c]].forEach(([m, val], i) => {
        const x = 96 + i * 80;
        h += K.r(x - 22, Y(val), 44, 165 - Y(val), i === 1 ? 'fg' : 'fa', 3) + K.t(x, 182, m, 's');
        if (v.k >= i + 0.5) h += K.t(x, Y(val) - 7, [40, 60, 110][i], 'to');
      });
      return h + K.t(180, 16, v.r || '', 'ta');
    };
    // De la tabla a las barras (líneas de 10 en 10).
    const aBarras = (v, K) => {
      const Y = m => 165 - m * 2.4;
      let h = K.t(48, 44, 'botellas', 's tm');
      [['rojo', 35], ['azul', 20], ['verde', 45]].forEach(([n, q], i) => { h += K.r(8, 54 + i * 32, 82, 28, 'fc', 6) + K.t(49, 73 + i * 32, `${n}: ${q}`, 's'); });
      for (let m = 0; m <= 50; m += 10) h += K.l(142, Y(m), 326, Y(m), v.h > 0.5 && m ? 'lg' : m ? 'ls' : 'lm') + K.t(134, Y(m) + 4, m, 's', 'end');
      [['rojo', v.a, 'ff'], ['azul', v.b, 'fa'], ['verde', v.c, 'fo']].forEach(([n, val, cls], i) => {
        const x = 174 + i * 60;
        h += K.r(x - 18, Y(val), 36, 165 - Y(val), cls, 3) + K.t(x, 182, n, 's');
      });
      return h + K.t(170, 20, v.r || '', 'ta');
    };
    // Una sola barra para subir (líneas de 20 en 20).
    const unaBarra = (v, K) => {
      const Y = m => 150 - m * 1.1;
      let h = '';
      for (let m = 0; m <= 120; m += 20) h += K.l(60, Y(m), 300, Y(m), m ? 'ls' : 'lm') + K.t(50, Y(m) + 4, m, 's', 'end');
      return h + K.r(150, Y(v.h), 60, 150 - Y(v.h), 'ff', 3);
    };
    // La temperatura de una nevera: baja, se queda y sube.
    const nevera = (v, K) => {
      const g = plano(K, { xm: 6, sx: 1, ym: 12, sy: 2, ex: 'horas', ey: '°C' });
      return g.h + tramos(K, g, [[0, 10], [2, 4], [4, 4], [6, 8]], v.k) + K.t(200, 20, v.r || '', 'b ta');
    };
    // Dos restas: cuánto cambió y cuánto duró.
    const restas = (v, K) => {
      const tanque = (x, litros, hora, ver) => K.r(x - 34, 36, 68, 84, 'fc', 6) + K.f(ver, K.r(x - 32, 118 - litros * 3.4, 64, litros * 3.4, 'fa', 3) + K.t(x, 140, `${hora}: ${R(litros)} L`, ''));
      let h = tanque(90, v.a, '7 h', v.u) + tanque(250, v.b, '11 h', v.w) + K.ar(138, 80, 202, 80, 'lm');
      h += K.f(v.e, K.t(170, 20, 'final − comienzo', 'b tg'));
      return h + K.f(v.c, K.t(170, 170, 'cambió: 22 − 10 = 12 L', 'ta')) + K.f(v.d, K.t(170, 196, 'duró: 11 − 7 = 4 h', 'tg'));
    };
    // El estanque: cuánto sube en cada hora.
    const estanque = (v, K) => {
      const g = plano(K, { xmin: 2, xm: 7, sx: 1, ym: 4, sy: 1, ex: 'hora (p. m.)', ey: 'metros' });
      let h = g.h + K.l(g.px(2), g.py(1.4), g.px(7), g.py(3.4), 'la gr') + K.c(g.px(2), g.py(1.4), 5, 'fa') + K.c(g.px(7), g.py(3.4), 5, 'fa');
      h += K.f(v.v, K.l(g.px(7) + 4, g.py(1.4), g.px(7) + 4, g.py(3.4), 'lf gr') + K.t(g.px(7) - 4, g.py(2.1), '2 m', 'tf', 'end'));
      h += K.f(v.h, K.l(g.px(2), g.py(1.4), g.px(7), g.py(1.4), 'lg gr') + K.t(g.px(4.5), g.py(1.4) + 18, '5 horas', 's tg'));
      for (let i = 0; i < R(v.s); i++) h += K.l(g.px(2 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * i), 'lo d') + K.l(g.px(3 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * (i + 1)), 'lo gr');
      return h + K.t(210, 16, v.r || '', 's to');
    };

    xpDetalla('icf-cn-medir-3', {
      antes: [
        ['Desde cero: datos en una tabla',
          xpMira('dibujo', 'Empecemos por lo que se va a dibujar: los **datos**. Lo primero suele ser anotarlos en una **tabla** de filas y columnas.', { dib: tabla(['día', 'altura (cm)'], [[1, 3], [2, 5], [3, 6], [4, 9]]), v: { k: 0, h: 0, c: 0, r: '' }, alto: 200 }, [
            ['Un dato es algo que se anota al observar o al medir.', {}],
            ['Ana mide su mata de fríjol cada día y lo apunta en una tabla.', { k: 2 }],
            ['La primera columna dice el día; la segunda, la altura en centímetros.', { c: 1 }],
            ['Cada fila junta dos datos: el día 3 va con 6 cm.', { k: 4, c: 0, h: 3 }],
            ['La tabla sirve, pero un dibujo deja ver el cambio de un solo vistazo.', { h: 0, r: 'ahora: dibujar esos datos' }],
          ], 'En una tabla, cada fila une dos datos que van juntos.'),
          xpHaz('dibujo', 'Una tienda anotó las arepas vendidas. Marca la fila del **día en que se vendieron 21**.', { dib: tabla(['día', 'arepas'], [['lunes', 12], ['martes', 18], ['miércoles', 9], ['jueves', 21], ['viernes', 15]]), v: { k: 5, h: 1, c: 0, r: '' }, metas: { h: 4 }, alto: 244,
            manijas: [{ k: 'h', min: 1, max: 5, paso: 1, et: 'mueve la marca' }] }, 'La fila del jueves une ese día con 21 arepas.')],
        ['Desde cero: la escala',
          xpMira('dibujo', 'Una gráfica usa rectas con **marcas**. La **escala** es lo que vale cada paso de una marca a la siguiente.', { dib: regleta, v: { s: 1, o: 0, p: 0, b: 0 }, alto: 150 }, [
            ['En una gráfica hay rectas con marcas igual de separadas.', {}],
            ['Si cada paso vale 1, las marcas dicen 0, 1, 2, 3.', { o: 1 }],
            ['Pongamos un punto sobre la cuarta marca después del 0.', { p: 1 }],
            ['El mismo dibujo puede ir de 5 en 5: 0, 5, 10, 15.', { s: 5 }],
            ['O de 20 en 20. A lo que vale cada paso se le llama escala.', { s: 20 }],
            ['El punto no se movió, pero ahora vale 80 en vez de 4.', { b: 1 }],
          ], 'Antes de leer una gráfica, averigua cuánto vale cada paso.'),
          xpHaz('casillas', 'La primera marca es el 0. Pon el número que se pide, contando pasos después del 0.', { filas: [{ tex: 'de $10$ en $10$, paso $3$', r: '30' }, { tex: 'de $4$ en $4$, paso $5$', r: '20' }], fichas: ['30', '20', '13', '9', '25'], pista: 'Multiplica lo que vale un paso por los pasos que diste desde el cero.' }, '$3 \\cdot 10 = 30$ y $5 \\cdot 4 = 20$.')],
      ],
      luego: {
        'Desde cero: dos ejes': [['Paso a paso: armar los ejes',
          xpMira('dibujo', 'Armemos una gráfica completa. Las dos rectas que la sostienen se llaman **ejes**, y cada una lleva algo distinto.', { dib: arma, v: { t: 0, x: 0, y: 0, k: 0, n: 0, p: 0 }, alto: 196 }, [
            ['Vamos a dibujar la estatura de un niño según su edad.', {}],
            ['Arriba va el título: dice de qué trata la gráfica.', { t: 1 }],
            ['Abajo va lo que se escoge para medir: la edad, en años.', { x: 1 }],
            ['A la izquierda va lo que resulta al medir: la estatura, en centímetros.', { y: 1 }],
            ['El niño no es un número con unidad: no va en ninguno de los ejes.', { k: 1 }],
            ['Al final se ponen números en pasos iguales y los puntos de los datos.', { k: 0, n: 1, p: 1 }],
          ], 'Título arriba; abajo lo que se escoge, a la izquierda lo que se mide; cada eje con su unidad.'),
          xpHaz('hoja', 'Vas a graficar una caminata. Pon al margen dónde va cada cosa.', { modo: 'margen', rotulos: ['en ningún eje', 'eje de abajo', 'eje de la izquierda'], meta: [2, 1, 0], paras: [['Los kilómetros que lleva recorridos'], ['Las horas que han pasado'], ['El nombre de la persona que camina']], pista: 'Una cosa la escoges para saber cuándo medir, otra la mides y otra no es una cantidad.' }, 'Las horas abajo, los kilómetros a la izquierda y el nombre en ningún eje.')]],
        'Leer un punto y una barra': [['Paso a paso: poner un punto',
          xpMira('dibujo', 'Ahora al revés: tienes un **dato** y quieres **ubicarlo**. Son dos movimientos, siempre en el mismo orden.', { dib: cometa, v: { a: 0, b: 0, o: 0, r: '' }, alto: 204 }, [
            ['Dato: a los 3 segundos, una cometa va a 15 metros de altura.', {}],
            ['Empezamos en la esquina, donde los dos ejes marcan 0.', { o: 1 }],
            ['Primero caminamos por el eje de abajo hasta el 3.', { a: 3 }],
            ['Después subimos. Cada línea vale 5: una es 5 y dos son 10.', { b: 10 }],
            ['La tercera línea es 15. Allí queda el punto.', { b: 15 }],
            ['Se escribe (3, 15): primero el de abajo y después el de la izquierda.', { r: '(3, 15)' }],
          ], 'Primero a lo largo del eje de abajo, después hacia arriba. Se escribe (abajo, izquierda).'),
          xpHaz('dibujo', 'En el segundo **7**, un ave volaba a **10 m** de altura. Arrastra el punto a ese dato.', { dib: libre({ xm: 8, sx: 1, ym: 16, sy: 2, ex: 'segundo', ey: 'altura (m)' }), v: { x: 0, y: 0 }, metas: { x: 7, y: 10 }, alto: 204,
            manijas: arrastra(8, 16, 1, 2) }, 'Siete a lo largo y diez hacia arriba: el punto (7, 10).')],
        ['Paso a paso: leer entre líneas',
          xpMira('dibujo', 'Muchas barras no terminan justo en una línea. Hay que mirar **qué parte del paso** alcanzan.', { dib: lineas, v: { a: 0, b: 0, c: 0, k: 0, r: '' }, alto: 190 }, [
            ['Aquí las líneas van de 40 en 40: 0, 40, 80 y 120.', { r: 'pasos de 40' }],
            ['La barra de enero toca justo una línea: vale 40.', { a: 40, k: 1, r: 'enero: 40' }],
            ['La de febrero queda a mitad de camino entre 40 y 80.', { b: 60, r: 'a mitad entre 40 y 80' }],
            ['La mitad de un paso de 40 es 20: febrero vale 40 más 20, o sea 60.', { k: 2, r: '40 + 20 = 60' }],
            ['Un cuarto es 1 de 4 partes iguales del paso: aquí 10. Marzo sube tres cuartos.', { c: 110, r: 'tres cuartos: 3 × 10 = 30' }],
            ['Marzo vale 80 más 30: son 110.', { k: 3, r: '80 + 30 = 110' }],
            ['¿Cuánto más es marzo que enero? Se resta: 110 menos 40 son 70.', { r: '110 − 40 = 70 más' }],
          ], 'Línea de abajo + la parte del paso que falta. «Cuánto más» se responde restando.'),
          xpHaz('casillas', 'Un **cuarto** es una de cuatro partes iguales del paso. Pon cada lectura.', { filas: [{ tex: 'a mitad entre $30$ y $40$', r: '35' }, { tex: 'a un cuarto, de $200$ a $300$', r: '225' }], fichas: ['35', '225', '70', '250', '275'], pista: 'Calcula cuánto mide el paso, parte esa cantidad y súmala a la línea de abajo.' }, '$30 + 5 = 35$; y un cuarto de 100 son 25: $200 + 25 = 225$.')],
        ['Paso a paso: de la tabla a las barras',
          xpMira('dibujo', 'También se hace el camino contrario: de una **tabla** a una gráfica de **barras**. La altura de cada barra es su número.', { dib: aBarras, v: { a: 0, b: 0, c: 0, h: 0, r: '' }, alto: 190 }, [
            ['La tabla trae las botellas que recogió cada grupo.', { r: 'de la tabla a la gráfica' }],
            ['Antes de dibujar, mira las líneas: aquí van de 10 en 10.', { h: 1, r: 'cada línea vale 10' }],
            ['El grupo rojo juntó 35: la barra llega a mitad entre 30 y 40.', { a: 35, h: 0 }],
            ['El azul juntó 20: su barra toca justo la línea del 20.', { b: 20 }],
            ['El verde juntó 45: mitad de camino entre 40 y 50.', { c: 45 }],
            ['Al final revisa barra por barra contra la tabla.', { r: 'tabla y barras coinciden' }],
          ], 'Mira cuánto vale cada línea y sube cada barra hasta su número, aunque quede entre dos líneas.'),
          xpHaz('dibujo', 'El grupo naranja juntó **90** botellas. Sube su barra hasta ese número.', { dib: unaBarra, v: { h: 0 }, metas: { h: 90 }, alto: 230,
            manijas: [{ k: 'h', min: 0, max: 120, paso: 5, et: 'altura de la barra', rot: () => '' }] }, '90 queda a mitad de camino entre las líneas de 80 y 100.')]],
        'Sube, quieto o baja': [['Paso a paso: contar la historia',
          xpMira('dibujo', 'Con la **forma** de la línea se cuenta qué pasó, **tramo por tramo**. Un tramo es un pedazo de la línea.', { dib: nevera, v: { k: 0, r: '' }, alto: 204 }, [
            ['Una gráfica se lee de izquierda a derecha, como una historia.', {}],
            ['Esta es la temperatura dentro de una nevera durante seis horas.', { r: 'una nevera' }],
            ['Primer tramo: la línea baja. La temperatura disminuye: se enfría.', { k: 1, r: 'baja: se enfría' }],
            ['Segundo tramo: va horizontal. Pasa el tiempo y la temperatura no cambia.', { k: 2, r: 'horizontal: no cambia' }],
            ['Tercer tramo: sube. La temperatura aumenta: algo la calienta.', { k: 3, r: 'sube: se calienta' }],
            ['Horizontal no quiere decir cero: aquí se quedó en 4 grados.', { r: 'se quedó en 4 °C' }],
          ], 'Mira primero qué mide el eje izquierdo; luego di si en cada tramo sube, baja o no cambia.'),
          xpHaz('hoja', 'La gráfica muestra los **litros** de un tanque. Pon qué pasa en cada tramo.', { modo: 'margen', rotulos: ['se vacía', 'se llena', 'no entra ni sale'], meta: [2, 1, 0], paras: [['Tramo 1: la línea va horizontal'], ['Tramo 2: la línea sube'], ['Tramo 3: la línea baja']], pista: 'El eje izquierdo son litros: piensa qué les pasa a los litros en cada forma.' }, 'Horizontal: los litros no cambian. Sube: se llena. Baja: se vacía.')]],
        'Qué tan rápido': [['Paso a paso: cuánto sube por hora',
          xpMira('dibujo', 'Hagamos la cuenta completa con **decimales**: cuánto subió el agua, cuánto tiempo pasó y cuánto sube **en cada hora**.', { dib: estanque, v: { v: 0, h: 0, s: 0, r: '' }, alto: 204 }, [
            ['Un estanque marca 1.4 m a las 2 p. m. y 3.4 m a las 7 p. m.', {}],
            ['Cuánto subió: 3.4 menos 1.4 son 2 metros.', { v: 1, r: '3.4 − 1.4 = 2 m' }],
            ['Cuánto tiempo pasó: 7 menos 2 son 5 horas.', { h: 1, r: '7 − 2 = 5 horas' }],
            ['Para saber lo de una hora, se reparten los 2 metros en 5 partes iguales.', { s: 5, r: '2 ÷ 5' }],
            ['2 metros son 20 décimas, y 20 entre 5 son 4 décimas: 0.4 m.', { r: '20 décimas ÷ 5 = 4 décimas' }],
            ['El agua sube 0.4 m cada hora. Comprueba: 5 veces 0.4 son 2.', { r: '0.4 m por hora' }],
          ], 'Rapidez = lo que sube ÷ el tiempo que pasó. Las dos cantidades salen de restar final menos comienzo.'),
          xpHaz('casillas', 'Un río pasa de **1 m** a **2.5 m** entre las 3 y las 6 de la tarde.', { filas: [{ tex: 'cuánto subió', r: '1.5 m' }, { tex: 'cuánto sube por hora', r: '0.5 m' }], fichas: ['1.5 m', '0.5 m', '3.5 m', '4.5 m', '0.2 m'], pista: 'Resta los niveles, cuenta las horas y reparte. Piensa en décimas.' }, '$2.5 - 1 = 1.5$ m en 3 horas: $1.5 \\div 3 = 0.5$ m por hora.')]],
        'Más difícil: comparar dos líneas': [['Errores al leer gráficas',
          xpMira('dibujo', 'Antes del examen, mira los **errores** más comunes al leer una gráfica. Casi todos vienen de leer con afán.', { dib: malBien([['mirar abajo otra vez', 'mirar a la izquierda'], ['horizontal = cero', 'horizontal = no cambia'], ['cada línea vale 1', 'mirar los números'], ['subió 6 en 3 h: 6', '6 ÷ 3 = 2 por hora']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: entrar por abajo y volver a leer la respuesta en ese mismo eje.', { f1: 1 }],
            ['Se entra por abajo, se sube hasta la línea y se lee a la izquierda.', {}],
            ['Error 2: creer que un tramo horizontal vale cero.', { f2: 1 }],
            ['Horizontal solo dice que el valor no cambia durante ese rato.', {}],
            ['Error 3: suponer que cada línea vale 1 sin mirar los números.', { f3: 1 }],
            ['Error 4: dar todo lo que subió como rapidez, sin repartirlo en el tiempo.', { f4: 1 }],
          ], 'Entra por un eje y sal por el otro, mira la escala y, para la rapidez, divide entre el tiempo.'),
          xpHaz('hoja', 'Una gráfica muestra las ventas de cada mes. Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El mes se busca abajo y lo vendido se lee a la izquierda'], ['Un tramo horizontal indica que no se vendió nada'], ['Cada eje dice qué muestra y en qué unidad'], ['El mes se lee en el eje de la izquierda']], pista: 'Recuerda qué va en cada eje y qué cuenta una línea que no sube ni baja.' }, 'El mes va abajo y las ventas a la izquierda; cada eje se rotula. Horizontal es igual venta, no cero.')]],
      },
      practica: {
        'Paso a paso: poner un punto': ['medir-punto-corrido', 'medir-cruce-lineas'],
        'Paso a paso: leer entre líneas': ['medir-lluvia-barras'],
        'Paso a paso: contar la historia': ['medir-tanque-historia'],
        'Paso a paso: cuánto sube por hora': ['medir-globo-doble', 'completa-solucion'],
        'Errores al leer gráficas': ['caza-error'],
      },
      previo: {
        'Qué tan rápido': [['Desde cero: dos restas',
          xpMira('dibujo', 'Para saber **qué tan rápido** cambia algo hay que saber dos cosas: **cuánto cambió** y **cuánto tiempo** pasó.', { dib: restas, v: { a: 0, b: 0, u: 0, w: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Miremos un tanque de agua en dos momentos del día.', {}],
            ['A las 7 tenía 10 litros.', { u: 1, a: 10 }],
            ['A las 11 tenía 22 litros.', { w: 1, b: 22 }],
            ['Primera resta, cuánto cambió: 22 menos 10 son 12 litros.', { c: 1 }],
            ['Segunda resta, cuánto duró: 11 menos 7 son 4 horas.', { d: 1 }],
            ['En las dos restas va primero el final y después el comienzo.', { e: 1 }],
          ], 'Cambio = valor final − valor inicial. Tiempo = hora final − hora inicial.'),
          xpHaz('casillas', 'Resta final menos comienzo.', { filas: [{ tex: 'subió de $14$ a $23$ m', r: '9 m' }, { tex: 'duró de las $2$ a las $8$', r: '6 h' }], fichas: ['9 m', '6 h', '37 m', '10 h', '4 h'], pista: 'En cada caso, quita el valor del comienzo al del final.' }, '$23 - 14 = 9$ m y $8 - 2 = 6$ horas.')]],
      },
      cierre: 'Abajo lo que se escoge y a la izquierda lo que se mide. Mira la escala; la forma cuenta la historia y la rapidez se reparte.',
    });
  }

  // ====================================================================================== 4 · directa, inversa y al cuadrado
  {
    // Boletas de cine y lo que cuestan.
    const boletas = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += K.r(26 + i * 74, 48, 66, 40, 'fg', 8) + K.t(59 + i * 74, 73, 'boleta', 's');
      if (n) h += K.t(170, 124, `${n} ${n === 1 ? 'boleta' : 'boletas'}`, '') + K.t(170, 158, `${n * 8} mil pesos`, 'B ta');
      return h;
    };
    // Antes y después: cuántas veces.
    const veces = (v, K) => {
      const col = (x, n, val, cls) => K.r(x - 36, 150 - val * 3.6, 72, val * 3.6, cls, 5) + K.t(x, 142 - val * 3.6, R(val), 'b') + K.t(x, 170, n, 's tm');
      return K.t(170, 18, v.r, 'ta') + col(100, 'antes', v.a, 'fa') + col(240, 'después', v.b, 'fg') + K.l(40, 150, 300, 150, 'lm') + K.ar(148, 120, 192, 120, 'lm');
    };
    // Tabla de lapiceros y precios.
    const lapiceros = (v, K) => {
      let h = K.t(8, 73, 'lapiceros', 's ta', 'start') + K.t(8, 117, 'miles', 's tg', 'start');
      [[4, '10', 1, 1], [1, '2.5', 2, 2], [6, '15', 3, 3], [8, '20', 4, 4]].forEach(([n, p, kn, kp], i) => {
        const x = 108 + i * 58;
        h += K.r(x - 26, 50, 52, 36, 'fa', 6) + K.r(x - 26, 94, 52, 36, 'fg', 6) + K.f(v.k - kn + 1, K.t(x, 74, n, '')) + K.f(v.k - kp + 1, K.t(x, 118, p, ''));
      });
      return h + K.t(170, 24, 'tabla de precios', 's tm') + K.t(170, 164, v.r || '', 'b to');
    };
    // Gráfica de una relación directa: kilos de yuca.
    const yuca = (v, K) => {
      const g = plano(K, { xm: 10, sx: 1, ym: 30, sy: 5, ex: 'kilos', ey: 'miles' });
      const pt = (a, b, f) => K.f(f, K.l(g.px(a), g.py(0), g.px(a), g.py(b), 'lm d') + K.l(g.px(0), g.py(b), g.px(a), g.py(b), 'lm d') + K.c(g.px(a), g.py(b), 6, 'fF'));
      return g.h + K.f(v.l, K.l(g.px(0), g.py(0), g.px(10), g.py(30), 'la gr')) + pt(5, 15, v.a) + pt(1, 3, v.b) + pt(9, 27, v.c) + K.t(210, 18, v.r || '', 's to');
    };
    const precioLibre = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 35, sy: 7, ex: 'kilos', ey: 'miles' });
      return g.h + K.c(g.px(4), g.py(14), 6, 'fa') + K.t(g.px(4) - 10, g.py(14) - 8, '4 kg: 14', 's ta', 'end') + K.l(g.px(6), g.py(0), g.px(6), g.py(35), 'lg d');
    };
    // Un total fijo que se reparte entre n personas.
    const taxi = (v, K) => {
      const n = Math.max(1, R(v.n)), w = 288 / n;
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += VV.persona(26 + w * (i + 0.5), 56, '', 'fa') + K.r(26 + i * w + 1, 80, w - 2, 36, 'fg', 5) + K.t(26 + w * (i + 0.5), 104, `${R(24 / n)} mil`, 's');
      return h + K.cota(26, 130, 314, 130, 'total fijo: 24 mil', 'tm') + K.t(170, 172, v.e || '', 'b to');
    };
    // El trabajo como un rectángulo de casillas: máquinas × horas.
    const trabajo = (v, K) => {
      const a = R(v.a), alto = 60 / a;
      let h = '';
      for (let c = 0; c < a; c++) for (let r = 0; r < alto; r++) h += K.r(24 + c * 28, 14 + r * 11, 25, 9, v.k >= 0.5 ? (v.k >= 1.5 && !c && !r ? 'fF' : 'fa') : 'fc', 2);
      h += K.t(108, 192, 'máquinas →', 's tm');
      h += K.f(v.k, K.t(268, 52, `máquinas: ${a}`, 'ta') + K.t(268, 80, a === 6 || v.k >= 3.5 ? `horas: ${alto}` : 'horas: ?', 'tg'));
      return h + K.f(v.k - 2, K.t(268, 120, 'total: 60', 'b to'));
    };
    // Un número al cuadrado como un cuadrado de puntos.
    const puntos = (v, K) => {
      const n = Math.max(1, R(v.n)), c = Math.min(22, 128 / n);
      let h = '';
      for (let i = 0; i < n * n; i++) h += K.c(40 + (i % n) * c + c / 2, 24 + Math.floor(i / n) * c + c / 2, Math.min(7, c * 0.34), 'fa');
      h += K.t(254, 62, `${n}² = ${n} × ${n}`, 'b ta');
      h += K.f(v.k, K.t(254, 94, `= ${n * n}`, 'B to'));
      if (R(v.k) === 2) h += K.t(254, 128, '5 × 2 = 10: el doble', 's tf');
      return h + K.t(104, 172, n === 1 ? '1 fila de 1' : `${n} filas de ${n}`, 's tm');
    };
    // La canica que baja por una rampa: 2 · t².
    const rampa = (v, K) => {
      const P = d => [30 + d / 32 * 288, 44 + d / 32 * 120];
      let h = K.l(30, 54, 318, 174, 'gr') + K.l(30, 174, 318, 174, 'lm') + K.c(30, 44, 7, 'fc');
      [[2, '1 s: 2 m', 'start', 8, -8], [8, '2 s: 8 m', 'start', 8, -8], [18, '3 s: 18 m', 'start', 8, -8], [32, '4 s: 32 m', 'end', -4, 32]].forEach(([d, t, a, dx, dy], i) => {
        const [x, y] = P(d);
        h += K.f(v.k - i, K.c(x, y, 7, 'fa') + (i < 3 ? K.t(x + dx, y + dy, t, 's', a) : ''));
      });
      const [x, y] = P(v.b);
      return h + K.c(x, y, 8, 'fF') + K.t(14, 200, v.r || '', 'to', 'start');
    };
    // La frenada de una moto a dos rapideces.
    const frenar = (v, K) => {
      let h = K.t(10, 24, 'a 30 km/h', 's ta', 'start') + K.t(10, 86, 'a 90 km/h', 's tf', 'start');
      h += VV.carro(46, 62, { w: 44, tono: 'fa' }) + VV.carro(46, 124, { w: 44, tono: 'ff' }) + K.l(78, 62, 320, 62, 'ls') + K.l(78, 124, 320, 124, 'ls');
      h += K.f(v.a, K.r(78, 48, 25, 12, 'fa', 3) + K.t(110, 58, '6 m', '', 'start'));
      h += K.f(v.b, K.r(78, 110, 225, 12, 'ff', 3) + K.t(190, 104, '54 m', 'tf'));
      h += K.f(v.u, K.l(153, 100, 153, 134, 'lg d gr') + K.t(153, 144, '18 m: no', 's tg'));
      return h + K.f(v.k, K.t(170, 164, 'rapidez: 90 ÷ 30 = 3 veces', 's')) + K.f(v.k - 1, K.t(170, 182, 'distancia: 3² = 9 veces', 's')) + K.f(v.b, K.t(170, 200, '9 × 6 = 54 m', 'to'));
    };

    xpDetalla('icf-cn-medir-4', {
      antes: [
        ['Desde cero: cantidades que van juntas',
          xpMira('dibujo', 'Una **cantidad** es algo que se cuenta o se mide. En ciencias interesa saber cómo **dos** de ellas cambian **juntas**.', { dib: boletas, v: { n: 0, r: 'dos cantidades' }, alto: 176 }, [
            ['Por ejemplo: las boletas de cine, los kilos de arroz o las horas de estudio.', {}],
            ['Muchas veces dos van juntas. Una boleta de cine cuesta 8 mil pesos.', { n: 1 }],
            ['Dos boletas cuestan 16 mil.', { n: 2 }],
            ['Cuatro boletas cuestan 32 mil: cambia una y cambia la otra.', { n: 4 }],
            ['A esa manera de ir juntas se le llama relación.', { r: 'boletas y pesos: una relación' }],
          ], 'Una relación dice qué le pasa a una cantidad cuando cambia la otra.'),
          xpHaz('casillas', 'Un pasaje de bus vale **3 mil** pesos. Pon lo que se paga.', { filas: [{ tex: '$3$ pasajes', r: '9 mil' }, { tex: '$5$ pasajes', r: '15 mil' }], fichas: ['9 mil', '15 mil', '6 mil', '8 mil', '12 mil'], pista: 'Se paga el valor de un pasaje tantas veces como pasajes haya.' }, '$3 \\cdot 3 = 9$ mil y $5 \\cdot 3 = 15$ mil.')],
        ['Desde cero: doble, mitad y veces',
          xpMira('dibujo', 'Para describir un cambio se usan palabras como **doble**, **mitad** o **triple**. Todas dicen **por cuánto** se multiplicó o dividió.', { dib: veces, v: { a: 6, b: 6, r: 'comparar antes y después' }, alto: 180 }, [
            ['El doble es dos veces: se multiplica por 2. Ese 2 se llama factor.', { b: 12, r: '6 × 2 = 12: el doble' }],
            ['La mitad es partir en dos: se divide entre 2.', { a: 12, b: 6, r: '12 ÷ 2 = 6: la mitad' }],
            ['El triple es tres veces: se multiplica por 3.', { a: 5, b: 15, r: '5 × 3 = 15: el triple' }],
            ['La tercera parte es dividir entre 3.', { a: 15, b: 5, r: '15 ÷ 3 = 5: un tercio' }],
            ['Para saber cuántas veces creció algo, divide el nuevo entre el de antes.', { a: 7, b: 28, r: 'de 7 a 28, ¿cuántas veces?' }],
            ['28 entre 7 es 4: creció 4 veces.', { r: '28 ÷ 7 = 4 veces' }],
            ['El resultado de dividir se llama cociente; el de multiplicar, producto.', { r: 'cociente (÷) y producto (×)' }],
          ], 'Veces que creció = valor nuevo ÷ valor de antes.'),
          xpHaz('casillas', 'Usa doble, mitad y división.', { filas: [{ tex: 'el doble de $35$', r: '70' }, { tex: 'la mitad de $90$', r: '45' }, { tex: 'veces: de $6$ a $30$', r: '5' }], fichas: ['70', '45', '5', '24', '180', '37'], pista: 'Doble multiplica, mitad divide y para las veces divide el nuevo entre el de antes.' }, '$35 \\cdot 2 = 70$, $90 \\div 2 = 45$ y $30 \\div 6 = 5$ veces.')],
      ],
      luego: {
        'Directa': [['Paso a paso: completar una tabla',
          xpMira('dibujo', 'En una relación **directa** con precios, la llave es saber cuánto vale **una sola** unidad. Con eso se llena toda la tabla.', { dib: lapiceros, v: { k: 0, r: '' }, alto: 176 }, [
            ['La tabla pone arriba cuántos lapiceros y abajo cuántos miles de pesos.', {}],
            ['Dato conocido: 4 lapiceros cuestan 10 mil.', { k: 1 }],
            ['Primero, el precio de uno: 10 entre 4 es 2.5 mil.', { k: 2, r: '10 ÷ 4 = 2.5' }],
            ['Para 6 lapiceros: 6 veces 2.5 son 15 mil.', { k: 3, r: '6 × 2.5 = 15' }],
            ['Al revés, ¿cuántos compro con 20 mil? Cuántas veces cabe 2.5 en 20.', { r: '20 ÷ 2.5 = ?' }],
            ['Cabe 8 veces: con 20 mil se compran 8 lapiceros.', { k: 4, r: '20 ÷ 2.5 = 8' }],
          ], 'Precio de uno = precio ÷ cantidad. Para hallar el precio multiplicas; para hallar la cantidad, divides.'),
          xpHaz('casillas', '**5** cuadernos iguales cuestan **30 mil**. Completa.', { filas: [{ tex: 'un cuaderno cuesta', r: '6 mil' }, { tex: '$8$ cuadernos cuestan', r: '48 mil' }, { tex: 'cuadernos con $12$ mil', r: '2' }], fichas: ['6 mil', '48 mil', '2', '5 mil', '38 mil', '4'], pista: 'Halla primero el precio de uno. Después decide si toca multiplicar o dividir.' }, '$30 \\div 5 = 6$; $8 \\cdot 6 = 48$; $12 \\div 6 = 2$.')],
        ['Paso a paso: primero una unidad',
          xpMira('dibujo', 'La misma idea vista en una **gráfica**. Para un precio nuevo se dan dos pasos: **uno** y luego **todos**.', { dib: yuca, v: { a: 0, b: 0, c: 0, l: 0, r: '' }, alto: 204 }, [
            ['En una relación directa, el precio de un kilo nunca cambia.', { r: 'mismo precio por kilo' }],
            ['5 kilos de yuca cuestan 15 mil pesos.', { a: 1, r: '5 kg: 15 mil' }],
            ['Paso uno, el valor de un kilo: 15 entre 5 son 3 mil.', { b: 1, r: '15 ÷ 5 = 3' }],
            ['Paso dos, para 9 kilos: 9 veces 3 mil, o sea 27 mil.', { c: 1, r: '9 × 3 = 27' }],
            ['En la gráfica, esos puntos quedan en una recta que sale del 0.', { l: 1, r: 'recta que sale de (0, 0)' }],
            ['La recta sirve de control: un precio bien calculado cae sobre ella.', { r: 'todos sobre la recta' }],
          ], 'Dos pasos: divide para hallar el valor de uno y multiplica por la cantidad que quieres.'),
          xpHaz('dibujo', '**4** kilos de papaya cuestan **14 mil**. Sube el punto al precio de **6** kilos.', { dib: precioLibre, v: { y: 7 }, metas: { y: 21 }, alto: 204,
            manijas: [{ k: 'y', min: 0, max: 35, paso: 0.5, r: 11, rot: v => String(v.y), en: v => [56 + 6 / 8 * 250, 160 - v.y / 35 * 118], de: (a, b) => (160 - b) / 118 * 35 }] }, 'Un kilo: $14 \\div 4 = 3.5$ mil. Seis kilos: $6 \\cdot 3.5 = 21$ mil.')]],
        'Inversa': [['Paso a paso: ¿hay algo fijo que repartir?',
          xpMira('dibujo', 'Para **reconocer** una relación inversa, busca un **total que no cambia** y que se reparte.', { dib: taxi, v: { n: 1, r: 'un taxi cuesta 24 mil', e: '' }, alto: 184 }, [
            ['La pregunta clave es: ¿hay un total fijo que se reparte?', {}],
            ['Si viaja 1 persona, paga los 24 mil completos.', { e: '1 × 24 = 24' }],
            ['Si viajan 2, cada una paga 12 mil.', { n: 2, e: '2 × 12 = 24' }],
            ['Si viajan 4, cada una paga 6 mil: más gente, parte más pequeña.', { n: 4, e: '4 × 6 = 24' }],
            ['Personas por parte siempre da 24: esa relación es inversa.', { r: 'producto fijo: inversa' }],
            ['Boletas y dinero no reparten nada fijo: crecen juntos. No es inversa.', { r: '¿crecen juntas? no es inversa' }],
          ], 'Inversa: al duplicar una, la otra queda a la mitad, porque se reparte algo fijo.'),
          xpHaz('hoja', 'Toca las **dos** parejas inversas.', { modo: 'toca', meta: [0, 2], paras: [['Grifos iguales abiertos y minutos para llenar una alberca'], ['Mangos comprados y dinero que se paga'], ['Páginas leídas cada día y días para acabar un libro'], ['Pasos dados y distancia caminada']], pista: 'Duplica la primera cosa e imagina si la segunda sube o baja.' }, 'Con el doble de grifos o de páginas diarias se tarda la mitad: la alberca y el libro son fijos.')],
        ['Paso a paso: el trabajo total',
          xpMira('dibujo', 'En problemas de **obras** y **tiempos**, lo fijo es el **trabajo total**: trabajadores multiplicados por tiempo.', { dib: trabajo, v: { a: 6, k: 0 }, alto: 196 }, [
            ['Un trabajo se puede ver como un rectángulo lleno de casillas.', {}],
            ['6 máquinas iguales trabajan 10 horas: 6 columnas de 10 casillas.', { k: 1 }],
            ['Cada casilla es lo que hace una máquina durante una hora.', { k: 2 }],
            ['En total son 6 por 10: 60 casillas de trabajo.', { k: 3 }],
            ['Con 4 máquinas, las mismas 60 casillas se acomodan en 4 columnas.', { a: 4 }],
            ['60 entre 4 son 15 horas: menos máquinas, más horas.', { k: 4 }],
          ], 'Trabajo total = cantidad × tiempo. El tiempo nuevo = trabajo total ÷ cantidad nueva.'),
          xpHaz('casillas', '**3** bombas iguales vacían un pozo en **8** horas.', { filas: [{ tex: 'trabajo total', r: '24' }, { tex: 'horas con $6$ bombas', r: '4 h' }], fichas: ['24', '4 h', '16 h', '11', '48 h'], pista: 'Multiplica bombas por horas y reparte ese total entre las bombas nuevas.' }, '$3 \\cdot 8 = 24$ y $24 \\div 6 = 4$ horas: el doble de bombas, la mitad del tiempo.')]],
        'Al cuadrado': [['Paso a paso: una caída al cuadrado',
          xpMira('dibujo', 'Hay distancias que crecen con el **cuadrado del tiempo**: se multiplica el tiempo por sí mismo y luego por un número fijo.', { dib: rampa, v: { k: 0, b: 0, r: '' }, alto: 208 }, [
            ['Una canica se suelta desde arriba en una rampa larga y pareja.', {}],
            ['Al cabo de 1 segundo ha avanzado 2 metros.', { k: 1, b: 2, r: '2 × 1² = 2' }],
            ['A los 2 segundos no lleva 4: lleva 8, porque 2² es 4 y 2 por 4 es 8.', { k: 2, b: 8, r: '2 × 2² = 8' }],
            ['A los 3 segundos: 3² es 9, y 2 por 9 son 18 metros.', { k: 3, b: 18, r: '2 × 3² = 18' }],
            ['A los 4 segundos: 2 por 16, o sea 32 metros.', { k: 4, b: 32, r: '4 s: 2 × 4² = 32 m' }],
            ['Cada segundo avanza más que el anterior: 2, luego 6, 10 y 14 metros.', { r: 'tramos: 2, 6, 10, 14 m' }],
          ], 'Distancia = número fijo × tiempo². El número fijo se saca del caso de 1 segundo.'),
          xpHaz('casillas', 'En otra rampa, la canica avanza **3 m** en 1 s y la distancia crece con el cuadrado del tiempo.', { filas: [{ tex: 'en $2$ s', r: '12 m' }, { tex: 'en $4$ s', r: '48 m' }], fichas: ['12 m', '48 m', '6 m', '24 m', '9 m'], pista: 'Primero el tiempo por sí mismo; después, por los metros del primer segundo.' }, '$3 \\cdot 2^2 = 12$ m y $3 \\cdot 4^2 = 48$ m.')]],
        'Más difícil: reconocer sin saber el tema': [['Paso a paso: cuántas veces creció',
          xpMira('dibujo', 'A veces no dan la fórmula: dan **un caso** y piden **otro**. Se resuelve mirando **cuántas veces** creció la primera cantidad.', { dib: frenar, v: { a: 0, k: 0, b: 0, u: 0 }, alto: 206 }, [
            ['A 30 km/h, o 30 kilómetros por hora, una moto frena en 6 m. ¿Y a 90?', { a: 1 }],
            ['Dato clave: la distancia de frenado crece con el cuadrado de la rapidez.', {}],
            ['Paso 1: ¿cuántas veces creció la rapidez? 90 entre 30 es 3.', { k: 1 }],
            ['Paso 2: la distancia crece ese número al cuadrado: 3² es 9.', { k: 2 }],
            ['Paso 3: multiplica la distancia conocida: 9 por 6 son 54 m.', { b: 1 }],
            ['Si fuera directa serían solo 18 m. Por eso importa saber el tipo.', { u: 1 }],
          ], 'Al cuadrado: halla las veces, elévalas al cuadrado y multiplica la cantidad conocida.'),
          xpHaz('casillas', 'Otra moto frena en **3 m** a 20 km/h. Ahora va a **100 km/h**.', { filas: [{ tex: 'veces la rapidez', r: '5' }, { tex: 'ahora frena en', r: '75 m' }], fichas: ['5', '75 m', '15 m', '25', '80 m'], pista: 'Divide las rapideces, multiplica ese número por sí mismo y úsalo con los 3 metros.' }, '$100 \\div 20 = 5$ veces; $5^2 = 25$ y $25 \\cdot 3 = 75$ m.')],
        ['Errores al reconocer relaciones',
          xpMira('dibujo', 'Tres **errores** que cambian por completo la respuesta. Antes de calcular, pregúntate qué **tipo** de relación es.', { dib: malBien([['mitad: 9 ÷ 2 días', 'mitad: 9 × 2 = 18 días'], ['todo lo que sube', 'directa: doble y doble'], ['6² = 12', '6² = 36']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: con la mitad de la gente, dividir también el tiempo.', { f1: 1 }],
            ['10 obreros tardan 9 días. Con 5, la mitad, tardan el doble: 18 días.', {}],
            ['Error 2: creer que todo lo que crece es directo.', { f2: 1 }],
            ['Un taxi cobra 5 mil fijos y 2 mil por km: 1 km vale 7 mil y 2 km, 9 mil.', {}],
            ['9 no es el doble de 7: crece, pero no es una relación directa.', {}],
            ['Error 3: tomar el cuadrado como si fuera el doble.', { f3: 1 }],
            ['6 al cuadrado es 6 por 6: da 36, no 12.', {}],
          ], 'Duplica y compara: doble es directa, mitad es inversa, cuatro veces es al cuadrado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Con la mitad de grifos, la alberca tarda el doble'], ['Si el lado de un cuadrado se triplica, su área también se triplica'], ['Si el doble de kilos cuesta el doble, es directa'], ['Con más máquinas, el mismo trabajo tarda más']], pista: 'Revisa en cada una si la respuesta tiene sentido y si hay un cuadrado.' }, 'Menos grifos, más tiempo; doble y doble es directa. El área sería 9 veces y con más máquinas se tarda menos.')]],
      },
      previo: {
        'Al cuadrado': [['Desde cero: elevar al cuadrado',
          xpMira('dibujo', 'Antes de la tercera relación, una operación: **elevar al cuadrado**. Se escribe con un **2** pequeño arriba del número.', { dib: puntos, v: { n: 1, k: 0 }, alto: 180 }, [
            ['Un número al cuadrado es ese número multiplicado por sí mismo.', {}],
            ['Se escribe 5² y se lee «cinco al cuadrado».', { n: 5 }],
            ['Son 5 filas de 5 puntos: 25. Forman un cuadrado, de ahí el nombre.', { k: 1 }],
            ['No es el doble: 5 por 2 sería 10, y 5² es 25.', { k: 2 }],
            ['Otro: 4² es 4 por 4, que da 16.', { n: 4, k: 1 }],
            ['Y 7² es 7 por 7: da 49.', { n: 7 }],
          ], '$5^2 = 5 \\cdot 5 = 25$. El 2 pequeño no multiplica: dice cuántas veces se repite el número.'),
          xpHaz('casillas', 'Calcula. Cuando hay un número delante, primero se hace el cuadrado.', { filas: [{ tex: '$8^2$', r: '64' }, { tex: '$2 \\cdot 3^2$', r: '18' }], fichas: ['64', '18', '16', '36', '12'], pista: 'Multiplica el número por sí mismo; en la segunda, multiplica por 2 al final.' }, '$8^2 = 8 \\cdot 8 = 64$ y $2 \\cdot 3^2 = 2 \\cdot 9 = 18$.')]],
      },
      practica: {
        'Paso a paso: completar una tabla': ['medir-directa-recta'],
        'Paso a paso: primero una unidad': ['medir-resorte-pesas'],
        'Paso a paso: el trabajo total': ['medir-llaves-piscina', 'medir-curva-inversa'],
        'Paso a paso: una caída al cuadrado': ['medir-patio-pintura'],
        'Paso a paso: cuántas veces creció': ['completa-solucion'],
        'Errores al reconocer relaciones': ['caza-error'],
      },
      cierre: 'Duplica una y mira la otra: doble es directa, mitad es inversa y cuatro veces es al cuadrado. Calcula según el tipo.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-movimiento.js
// Lecciones muy detalladas del mundo «icf-cn-movimiento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Movimiento y Fuerzas», para quien casi no sabe nada: cada palabra, unidad y cuenta se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 38, alto = paso - 6;
    let h = '';
    filas.forEach(([k, s, f], i) => {
      const y = 8 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8) + K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + K.t(170, y + alto / 2 + 4, s, 's'));
    });
    return h;
  };

  // ======================================================================= 1 · posición, velocidad y aceleración
  {
    // Las tres cuentas.
    const cuentas = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 184, 'm: metro · s: segundo', 's ta'));
      h += K.f(v.b, K.t(58, 36, 'restar', 's tm') + K.t(200, 36, '19 m − 7 m = 12 m', 'tg'));
      h += K.f(v.c, K.t(58, 90, 'multiplicar', 's tm') + K.t(200, 90, '3 veces 4 m = 12 m', 'ta'));
      h += K.f(v.d, K.t(58, 144, 'dividir', 's tm') + K.t(200, 144, '32 m ÷ 8 = 4 m', 'to'));
      return h + K.f(v.e, K.t(170, 206, 'cambiar, juntar y repartir', 's tg'));
    };
    // Velocidad y aceleración en un bus.
    const velAc = (v, K) => {
      let h = K.t(170, 20, 'velocidad: metros cada segundo, m/s', 's ta');
      h += K.f(v.a, K.t(170, 40, 'también km/h: kilómetros cada hora', 's tg'));
      h += K.f(v.b, K.r(20, 50, 300, 28, 'ff', 8) + K.t(170, 69, 'aceleración: cambio de velocidad', 's'));
      [[62, 'antes', '4 m/s', 'c'], [170, '1 s después', '6 m/s', 'c'], [278, 'al frenar', '3 m/s', 'd']].forEach(([x, r, s, k], i) => {
        h += K.f(k === 'c' ? v.c - i : v.d, VV.carro(x, 130, { w: 54, tono: i === 2 ? 'ff' : 'fa' }) + K.t(x, 150, r, 's tm') + K.t(x, 170, s, ''));
      });
      h += K.l(14, 130, 326, 130, 'lm');
      return h + K.f(v.e, K.t(170, 196, '¿avanza, o cambia su rapidez?', 's to'));
    };
    // Dos patinadoras.
    const patines = (v, K) => {
      let h = '';
      [0, 1, 2, 3].forEach(i => { h += K.t(100 + i * 68, 18, `${i} s`, 's tm'); });
      const fila = (y, nom, datos, saltos, f, g, tono) => {
        let s = K.t(34, y + 19, nom, 's');
        datos.forEach((d, i) => { s += K.r(72 + i * 68, y, 56, 28, 'fc d', 6) + K.f(f, K.r(72 + i * 68, y, 56, 28, tono, 6) + K.t(100 + i * 68, y + 19, `${d} m`, 's')); });
        saltos.forEach((d, i) => { s += K.f(g, K.t(134 + i * 68, y + 46, `+${d}`, 's tg')); });
        return s;
      };
      h += fila(28, 'Pili', [0, 12, 20, 24], [12, 8, 4], v.a, v.a, 'fa');
      h += fila(90, 'Queta', [0, 5, 10, 15], [5, 5, 5], v.b, v.b, 'fg');
      h += K.f(v.c, K.t(170, 160, 'Pili: cada salto baja 4 m', 's tg'));
      h += K.f(v.d, K.t(170, 182, 'media: Pili 8 m/s · Queta 5 m/s', 's ta'));
      return h + K.f(v.e, K.t(170, 206, 'mira la media y cada segundo', 's to'));
    };
    // Distancia, velocidad y tiempo.
    const dvt = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'distancia = velocidad × tiempo', 's tm') + K.t(170, 47, '4 m/s × 7 s = 28 m', 'ta'));
      h += K.f(v.c, K.t(170, 81, 'tiempo = distancia ÷ velocidad', 's tm') + K.t(170, 101, '45 m ÷ 9 m/s = 5 s', 'tg'));
      h += K.f(v.d, K.t(170, 135, 'velocidad = distancia ÷ tiempo', 's tm') + K.t(170, 155, '84 km ÷ 1.5 h = 56 km/h', 'to'));
      h += K.f(v.b * (1 - v.c), K.t(170, 92, '¿cuántas veces cabe?', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'km con horas: km/h; m con s: m/s', 's ta'));
    };
    // Un robot sobre una regla.
    const robot = (v, K) => {
      const X = c => 30 + c * 18;
      let h = K.l(X(0), 100, X(15.6), 100, 'lm') + [0, 3, 6, 9, 12, 15].map(c => K.l(X(c), 95, X(c), 105, 'lm') + K.t(X(c), 124, c, 's tm')).join('') + K.t(316, 142, 'cm', 's tm');
      [0, 3, 6, 9].forEach((c, i) => { h += K.f(v.a, K.c(X(c), 100, 8, 'fa') + K.t(X(c), 78, `${i} s`, 's')); });
      h += K.f(v.b, K.c(X(6), 100, 10, 'fG') + K.t(X(6), 56, '6 cm', 's tg'));
      h += K.f(v.c, K.c(X(12), 100, 8, 'fo') + K.t(X(12), 78, '4 s', 's to') + K.ar(X(9), 40, X(12), 40, 'lo') + K.t(X(12), 28, 'si sigue igual: +3', 's to'));
      h += K.f(v.d, K.t(170, 164, '«si sigue igual»: una condición', 's ta'));
      return h + K.f(v.e, K.t(170, 188, '¿de qué color es? no se puede saber', 's tf'));
    };
    // Tres gráficas de posición, una a la vez.
    const grafica = (v, K) => {
      const g = VV.ejes(56, 160, 200, 118, { xmax: 3, ymax: 30, xp: 1, yp: 10, xl: 'segundos', yl: 'posición (m)' });
      const P = (a, b) => [g.px(a), g.py(b)], op = k => Math.max(0, 1 - Math.abs(v.p - k));
      let h = g.h;
      h += K.f(op(1), K.pl([P(0, 0), P(3, 30)], 'la gr') + K.pl([P(0, 14), P(3, 23)], 'lg gr') + K.c(...P(2, 20), 6, 'fo') + K.t(264, g.py(30) + 4, 'Lola', 's ta', 'start') + K.t(264, g.py(23) + 4, 'Beto', 's tg', 'start'));
      h += K.f(op(1) * v.n, K.t(298, 110, 'Lola: más', 's ta') + K.t(298, 126, 'inclinada', 's ta'));
      h += K.f(op(2), K.pl([P(0, 15), P(3, 15)], 'lg gr') + K.t(298, g.py(15) + 4, 'quieto', 's tg'));
      h += K.f(op(3), K.pl([P(0, 25), P(3, 4)], 'lf gr') + K.t(298, 118, 'regresa', 's tf'));
      return h + K.f(v.e, K.t(170, 218, 'signo: sentido; número: rapidez', 's to'));
    };
    // Una aceleración en dos pasos.
    const acelera = (v, K) => {
      let h = '';
      [6, 12, 18, 24, 30].forEach((s, i) => {
        const x = 14 + i * 64, punta = i === 0 || i === 4, f = punta ? v.a : v.e;
        h += K.t(x + 28, 20, `${i} s`, 's tm') + K.r(x, 30, 56, 36, 'fc d', 8) + K.f(f, K.r(x, 30, 56, 36, punta ? 'fa' : 'fo', 8) + K.t(x + 28, 53, s, ''));
      });
      h += K.t(170, 86, 'velocidad en m/s', 's tm');
      h += K.f(v.b, K.t(170, 116, 'cambio: 30 − 6 = 24 m/s', 'tg'));
      h += K.f(v.c, K.t(170, 144, 'en 4 s: 24 ÷ 4 = 6', 'ta'));
      h += K.f(v.d, K.t(170, 176, '6 m/s²: gana 6 m/s cada segundo', 's to'));
      return h + K.f(v.e, K.t(170, 200, 'comprobado: sube de 6 en 6', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-1', {
      antes: [
        ['Desde cero: restar, multiplicar y repartir',
          xpMira('dibujo', 'Para describir un viaje bastan **metros**, **segundos** y tres cuentas: **restar**, **multiplicar** y **dividir**.', { dib: cuentas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
            ['Metro, m: más o menos un paso largo. Segundo, s: lo que dura un latido.', { a: 1 }],
            ['Restar dice cuánto cambió algo: de 7 m a 19 m se avanzaron 12 m.', { b: 1 }, '$19 - 7 = 12$'],
            ['Multiplicar junta partes iguales: tres tramos de 4 m son 12 m.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Dividir reparte en partes iguales: 32 m en 8 tramos dan 4 m cada uno.', { d: 1 }, '$32 \\div 8 = 4$'],
            ['Con esas tres cuentas se resuelve todo lo que sigue.', { e: 1 }],
          ], 'Restar: cuánto cambió. Multiplicar: juntar partes iguales. Dividir: repartir.'),
          xpHaz('casillas', 'Pon el resultado de cada cuenta.', { filas: [{ tex: 'de $5$ m a $26$ m', r: '21 m' }, { tex: '$6$ tramos de $7$ m', r: '42 m' }, { tex: '$40$ m en $5$ partes', r: '8 m' }], fichas: ['21 m', '42 m', '8 m', '31 m', '13 m', '35 m'], pista: 'Decide en cada fila si hay que ver un cambio, juntar o repartir.' }, '$26 - 5 = 21$, $6 \\times 7 = 42$ y $40 \\div 5 = 8$.')],
      ],
      luego: {
        'Más rápido o más lento': [['Paso a paso: velocidad o aceleración',
          xpMira('dibujo', '**Velocidad** y **aceleración** suenan parecido y no son lo mismo. Mira un bus segundo a segundo.', { dib: velAc, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Velocidad: cuánto cambia la posición en cada segundo. Se mide en m/s.', {}],
            ['El velocímetro usa km/h, kilómetros cada hora: también es velocidad.', { a: 1 }],
            ['Aceleración: cuánto cambia la velocidad en cada segundo.', { b: 1 }],
            ['Un bus va a 4 m/s y un segundo después a 6: ganó 2 m/s.', { c: 2 }],
            ['Frenar también es acelerar: si baja a 3 m/s, su velocidad cambió.', { d: 1 }],
            ['Pregunta: ¿hablan de avanzar, o de ganar o perder rapidez?', { e: 1 }],
          ], 'Velocidad: qué tan rápido va. Aceleración: cómo va cambiando esa rapidez.'),
          xpHaz('dibujo', 'Un tren va a **8 m/s** y gana **3 m/s** cada segundo. Pon su velocidad a los **4 s**.', { dib: (v, K) => { let h = K.l(20, 84, 320, 84, 'lm') + VV.carro(170, 84, { w: 70 }) + K.t(170, 24, 'al comienzo: 8 m/s', 's tm') + K.t(170, 44, 'cada segundo: 3 m/s más', 's tg'); return h + K.t(170, 118, `a los 4 s: ${R(v.v)} m/s`, 'b ta'); }, v: { v: 8 }, metas: { v: 20 }, alto: 190,
            manijas: [{ k: 'v', min: 0, max: 32, paso: 1, et: 'velocidad a los 4 s (m/s)' }], pista: 'Suma la ganancia una vez por cada segundo que pasa.' }, '$8 + 4 \\times 3 = 20$ m/s.')]],
        'Media y signo': [
          ['Paso a paso: comparar dos movimientos',
            xpMira('dibujo', 'Dos patinadoras anotan **dónde van** cada segundo. Para compararlas se **resta** cada posición con la anterior.', { dib: patines, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Arriba de cada columna está el segundo en que se miró.', {}],
              ['Pili: 0, 12, 20 y 24 m. Avanza 12, luego 8 y luego 4.', { a: 1 }],
              ['Queta: 0, 5, 10 y 15 m. Avanza 5 en cada segundo: velocidad constante.', { b: 1 }],
              ['Pili avanza cada segundo 4 m menos que en el anterior: va frenando.', { c: 1 }],
              ['La media es todo entre todo: Pili, 24 entre 3; Queta, 15 entre 3.', { d: 1 }, '$24 \\div 3 = 8$ y $15 \\div 3 = 5$'],
              ['Compara las dos cosas: la media y lo que pasa en cada segundo.', { e: 1 }],
            ], 'Resta posiciones seguidas: saltos iguales, velocidad constante; saltos que cambian, hay aceleración.'),
            xpHaz('casillas', 'Una ciclista va en **0, 5, 15 y 30 m** en los segundos 0, 1, 2 y 3.', { filas: [{ tex: 'cuánto crece cada salto', r: '5 m' }, { tex: 'avance del último segundo', r: '15 m' }, { tex: 'velocidad media', r: '10 m/s' }], fichas: ['5 m', '15 m', '10 m/s', '30 m', '7.5 m', '15 m/s'], pista: 'Primero resta las posiciones vecinas; para la media usa todo el recorrido y todo el tiempo.' }, 'Saltos de 5, 10 y 15 m; media $30 \\div 3 = 10$ m/s.')],
          ['Paso a paso: distancia, tiempo o velocidad',
            xpMira('dibujo', 'En un viaje a velocidad constante van juntos tres datos. Con **dos** de ellos se calcula el **tercero**.', { dib: dvt, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Los tres datos son distancia, velocidad y tiempo.', {}],
              ['Distancia: velocidad por tiempo. A 4 m/s durante 7 s son 28 m.', { a: 1 }, '$4 \\times 7 = 28$'],
              ['Si falta el tiempo, pregunta cuántas veces cabe la velocidad en la distancia.', { b: 1 }],
              ['45 m a 9 m/s: 45 entre 9 son 5 segundos.', { c: 1 }, '$45 \\div 9 = 5$'],
              ['Si falta la velocidad, reparte: 84 km en 1.5 h son 56 km/h.', { d: 1 }, '$84 \\div 1.5 = 56$'],
              ['Las unidades se acompañan: kilómetros con horas, metros con segundos.', { e: 1 }],
            ], 'Distancia = velocidad × tiempo. Para el tiempo o la velocidad, divide la distancia.'),
            xpHaz('casillas', 'Completa el dato que falta en cada viaje.', { filas: [{ tex: '$6$ m/s por $11$ s: distancia', r: '66 m' }, { tex: '$54$ m a $6$ m/s: tiempo', r: '9 s' }, { tex: '$130$ km en $2$ h: velocidad', r: '65 km/h' }], fichas: ['66 m', '9 s', '65 km/h', '17 m', '324 s', '260 km/h'], pista: 'La distancia se halla multiplicando; las otras dos, repartiendo la distancia.' }, '$6 \\times 11 = 66$, $54 \\div 6 = 9$ y $130 \\div 2 = 65$.')],
          ['Paso a paso: sacar un dato de una serie',
            xpMira('dibujo', 'Una **serie** de posiciones tiene datos escritos y otros que se pueden **deducir**, si se cuentan bien los segundos.', { dib: robot, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['La primera posición es la de salida: corresponde al segundo 0.', {}],
              ['Un robot va en 0, 3, 6 y 9 cm en los segundos 0, 1, 2 y 3.', { a: 1 }],
              ['A los 2 s estaba en 6 cm: sale de emparejar cada dato con su segundo.', { b: 1 }],
              ['Suma 3 cada segundo: a los 4 s estaría en 12 cm.', { c: 1 }, '$9 + 3 = 12$'],
              ['Eso vale «si sigue igual»: es una deducción con una condición.', { d: 1 }],
              ['El color del robot no está escrito ni sale de esos números.', { e: 1 }],
            ], 'Empieza a contar en el segundo 0; deducir es calcular con los datos, no imaginar.'),
            xpHaz('dibujo', 'Una tortuga de juguete va en **0, 4, 8 y 12 cm** (segundos 0 a 3). Si sigue igual, ¿dónde está a los **6 s**?', { dib: (v, K) => { const X = c => 30 + c * 7; let h = K.l(X(0), 78, X(40), 78, 'lm') + [0, 10, 20, 30, 40].map(c => K.l(X(c), 73, X(c), 83, 'lm') + K.t(X(c), 102, c, 's tm')).join(''); [0, 4, 8, 12].forEach((c, i) => { h += K.c(X(c), 78, 6, 'fa') + K.t(X(c), 60, i, 's'); }); return h + K.c(X(v.d), 78, 8, 'fG') + K.t(170, 26, `a los 6 s: ${R(v.d)} cm`, 'b tg') + K.t(170, 124, 'puntos: segundos 0 a 3 · regla en cm', 's tm'); }, v: { d: 12 }, metas: { d: 24 }, alto: 196,
              manijas: [{ k: 'd', min: 12, max: 40, paso: 2, et: 'posición a los 6 s (cm)' }], pista: 'Halla cuánto suma cada segundo y cuenta cuántos segundos faltan desde el 3.' }, '$12 + 3 \\times 4 = 24$ cm.')],
        ],
        'Más difícil: la gráfica de velocidad': [
          ['Paso a paso: leer sin engañarse',
            xpMira('dibujo', 'Una gráfica de **posición** no es un dibujo del camino. Practica con tres situaciones que suelen confundir.', { dib: grafica, v: { p: 0, n: 0, e: 0 }, alto: 226 }, [
              ['En posición contra tiempo, cada punto dice dónde estaba en ese instante.', {}],
              ['Las líneas de Lola y Beto se cruzan a los 2 s: mismo lugar, 20 m.', { p: 1 }],
              ['La de Lola está más inclinada: iba más rápido, aunque estuvieran juntos.', { n: 1 }],
              ['Una línea horizontal dice que la posición no cambia. No muestra la forma del piso.', { p: 2 }],
              ['Una línea que baja es un regreso: la velocidad lleva signo menos.', { p: 3 }],
              ['El signo dice el sentido; qué tan rápido va lo dice el número.', { e: 1 }],
            ], 'Cruce: mismo lugar. Inclinación: rapidez. Horizontal: quieto. Signo menos: sentido de regreso.'),
            xpHaz('hoja', 'En una gráfica de posición, una línea recta baja de 30 m a 10 m en 4 s. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Se devuelve, acercándose al punto cero'], ['Baja por una loma'], ['Cada segundo se acerca 5 m al cero'], ['Va frenando, porque la línea baja']], pista: 'Resta las dos posiciones y fíjate en que la línea es recta.' }, '$30 - 10 = 20$ m en 4 s: 5 m cada segundo, de regreso.')],
          ['Paso a paso: calcular una aceleración',
            xpMira('dibujo', 'La **aceleración** se halla en dos pasos: cuánto **cambió** la velocidad y en cuántos **segundos**.', { dib: acelera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Solo se necesitan la velocidad del comienzo, la del final y el tiempo.', {}],
              ['Una moto pasa de 6 m/s a 30 m/s en 4 segundos.', { a: 1 }],
              ['Paso 1, restar: de 6 a 30 la velocidad cambió 24 m/s.', { b: 1 }, '$30 - 6 = 24$'],
              ['Paso 2, repartir ese cambio en los 4 segundos: 6 en cada uno.', { c: 1 }, '$24 \\div 4 = 6$'],
              ['Se escribe 6 m/s², que se lee metros por segundo al cuadrado.', { d: 1 }],
              ['Comprueba sumando de 6 en 6: 6, 12, 18, 24 y 30.', { e: 1 }],
            ], 'Aceleración = (velocidad final − inicial) ÷ tiempo; m/s² quiere decir m/s en cada segundo.'),
            xpHaz('casillas', 'Un bus pasa de **4 m/s** a **18 m/s** en **7 s**.', { filas: [{ tex: 'cambio de velocidad', r: '14 m/s' }, { tex: 'aceleración', r: '2 m/s²' }], fichas: ['14 m/s', '2 m/s²', '22 m/s', '7 m/s²', '98 m/s²'], pista: 'Primero resta las dos velocidades; después reparte en los segundos.' }, '$18 - 4 = 14$ y $14 \\div 7 = 2$.')],
          ['Errores al describir un movimiento',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes al describir un viaje.', { dib: malBien([['rápido es acelerar', 'acelerar es cambiar'], ['metro 30: va rápido', '30 m es un lugar'], ['tiempo ÷ distancia', 'distancia ÷ tiempo'], ['signo menos: lento', 'menos: el sentido']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que ir rápido es acelerar. Rápido y parejo: aceleración cero.', { f1: 1 }],
              ['Error 2: confundir posición con velocidad. «En 30 m» no dice qué tan rápido va.', { f2: 1 }],
              ['Error 3: calcular la velocidad dividiendo el tiempo entre la distancia.', { f3: 1 }],
              ['Error 4: creer que una velocidad con signo menos es lenta.', { f4: 1 }],
              ['Antes de responder, di qué mide cada número y mira su unidad.', {}],
            ], 'Distingue lugar, velocidad y cambio de velocidad; el signo menos solo señala el sentido.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un ciclista que pasa de 3 m/s a 9 m/s está acelerando'], ['Quien está en el metro 90 va más rápido que quien está en el 10'], ['40 m en 8 s son 5 m cada segundo'], ['A −7 m/s se va más lento que a 2 m/s']], pista: 'Separa lugar, rapidez y sentido en cada frase.' }, 'Cambiar de velocidad es acelerar, y $40 \\div 8 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: velocidad o aceleración': ['movimiento-viaje-grafica'],
        'Paso a paso: comparar dos movimientos': ['movimiento-estrobo'],
        'Paso a paso: distancia, tiempo o velocidad': ['movimiento-encuentro'],
        'Paso a paso: sacar un dato de una serie': ['movimiento-media-ciclista'],
        'Paso a paso: leer sin engañarse': ['movimiento-cruce-no-es'],
        'Paso a paso: calcular una aceleración': ['completa-solucion'],
        'Errores al describir un movimiento': ['caza-error'],
      },
      cierre: 'Posición es lugar; velocidad, cuánto cambia el lugar; aceleración, cuánto cambia la velocidad. Lee siempre los ejes.',
    });
  }

  // ====================================================================================== 2 · fuerzas y equilibrio
  {
    // Flechas, newtons, kilogramos y roce.
    const palabrasF = (v, K) => {
      let h = '';
      [[8, 8], [174, 8], [8, 100], [174, 100]].forEach(([x, y]) => { h += K.r(x, y, 158, 84, 'fc d', 10); });
      h += K.f(v.a, K.ar(30, 32, 80, 32, 'la gr') + K.ar(30, 56, 140, 56, 'lg gr') + K.t(87, 80, 'más larga, más fuerza', 's'));
      h += K.f(v.b, K.c(253, 40, 15, 'ff') + K.l(253, 25, 258, 16, 'lo gr') + K.t(253, 80, 'manzana: cerca de 1 N', 's'));
      h += K.f(v.c, K.p([[66, 118], [108, 118], [120, 154], [54, 154]], 'fg') + K.t(87, 142, '2 kg', 's') + K.t(87, 172, 'masa: kilogramos', 's'));
      h += K.f(v.d, K.l(190, 146, 316, 146, 'lm') + K.r(242, 120, 42, 26, 'fa', 4) + K.ar(242, 133, 194, 133, 'lf gr') + K.t(263, 112, 'resbala →', 's tm') + K.t(253, 172, 'roce: va en contra', 's tf'));
      return h + K.f(v.e, K.t(170, 208, 'm/s²: m/s que cambian cada segundo', 's ta'));
    };
    // ¿Cambia el movimiento?
    const cambia = renglones([['a', 'sigue quieto: fuerza neta cero', 'fo'], ['b', 'recto y siempre igual: neta cero', 'fo'], ['c', 'arranca o frena: neta distinta de cero', 'ff'], ['d', 'toma una curva: neta distinta de cero', 'ff'], ['e', 'pregunta: ¿cambia su movimiento?', 'fa']]);
    // Un caso y una regla.
    const regla = (v, K) => {
      let h = '';
      [['a', 'b', '«Sara arrastró un cajón de 15 kg.»', 'caso', 'fz'], ['a', 'c', '«Su cajón apenas avanzó.»', 'caso', 'fz'], ['a', 'd', '«Un piso rugoso frena más.»', 'regla', 'fo']].forEach(([k, k2, s, r, f], i) => {
        const y = 10 + i * 50;
        h += K.r(8, y, 250, 40, 'fc d', 8) + K.f(v[k], K.t(133, y + 25, s, 's')) + K.f(v[k2], K.r(266, y + 6, 68, 28, f, 8) + K.t(300, y + 25, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 182, 'regla: vale para cualquiera', 's to'));
    };
    // Una canica en dos pisos.
    const canica = (v, K) => {
      let h = K.f(v.a, K.r(30, 8, 280, 28, 'fg', 8) + K.t(170, 27, '«el piso rugoso frena más»', 's'));
      h += K.t(44, 66, 'baldosa', 's tm') + K.l(84, 72, 320, 72, 'lm gr') + K.t(44, 110, 'tapete', 's tm') + K.pl(Array.from({ length: 48 }, (_, i) => [84 + i * 5, 116 + (i % 2) * 5]), 'lm');
      h += K.c(96 + 190 * v.b, 64, 7, 'fA') + K.c(96 + 70 * v.b + 120 * v.c, 108, 7, 'fA');
      h += K.f(v.b * (1 - v.c), K.t(170, 144, 'más lejos en baldosa: apoya', 's to'));
      h += K.f(v.c, K.t(170, 144, 'igual en los dos: debilita', 's tf'));
      h += K.f(v.d, K.t(170, 166, 'la canica era azul: no pesa', 's tm'));
      return h + K.f(v.e, K.ar(250, 188, 196, 188, 'lf gr') + K.t(100, 192, 'roce, en contra', 's tf'));
    };
    // Restar, triplicar, pesar.
    const pesar = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'empujón 90 N, roce 25 N en contra', 's') + K.t(170, 47, 'neta: 90 − 25 = 65 N', 'ta'));
      h += K.f(v.b, K.t(170, 81, 'la neta pasa de 20 N a 60 N', 's') + K.t(170, 101, 'aceleración: 3 veces', 'tg'));
      h += K.f(v.c, K.t(90, 135, 'Tierra: 1 kg', 's') + K.t(90, 155, 'pesa 10 N', 'to'));
      h += K.f(v.d, K.t(250, 135, 'Luna: 1 kg', 's') + K.t(250, 155, 'cerca de 1.6 N', 'tf'));
      return h + K.f(v.e, K.t(170, 188, 'la masa sigue siendo 1 kg', 's ta'));
    };
    // Cuatro ideas con su caso.
    const ideas = renglones([['a', 'masa y aceleración: morral lleno', 'fa'], ['b', 'pares: tú y la patineta se empujan', 'fg'], ['c', 'roce: la alfombra frena la ficha', 'ff'], ['d', 'peso y masa: en la Luna pesa menos', 'fo'], ['e', '¿rapidez, par, piso o lugar?', 'fc']]);
    // De dos fuerzas a la aceleración.
    const carrito = (v, K) => {
      let h = K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '50 kg', 's');
      h += K.f(v.a, K.ar(200, 74, 304, 74, 'lg gr') + K.t(262, 52, '260 N', 's tg') + K.ar(140, 74, 90, 74, 'lf gr') + K.t(106, 52, '60 N', 's tf'));
      h += K.f(v.b, K.t(170, 122, 'neta: 260 − 60 = 200 N', 'tg'));
      h += K.f(v.c, K.t(170, 150, '200 ÷ 50 = 4', 'ta'));
      h += K.f(v.d, K.t(170, 178, 'acelera 4 m/s²', 'to'));
      return h + K.f(v.e, K.t(170, 202, 'primero se juntan las fuerzas', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-2', {
      antes: [
        ['Desde cero: flechas, kilos y newtons',
          xpMira('dibujo', 'Para hablar de fuerzas usarás **flechas**, la unidad **newton**, la **masa** en kilogramos y la palabra **roce**.', { dib: palabrasF, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
            ['Una fuerza se dibuja con una flecha: la punta dice hacia dónde.', {}],
            ['Una flecha más larga representa una fuerza más grande.', { a: 1 }],
            ['Se mide en newtons, N. Sostener una manzana pide cerca de 1 N.', { b: 1 }],
            ['La masa es cuánta materia tiene algo y se mide en kilogramos, kg.', { c: 1 }],
            ['El roce es una fuerza que se opone a que una cosa resbale sobre otra.', { d: 1 }],
            ['Acelerar es cambiar la velocidad. La aceleración se mide en m/s².', { e: 1 }],
          ], 'Flecha: dirección y tamaño. Newtons para la fuerza, kilogramos para la masa.'),
          xpHaz('dibujo', 'Dibuja sobre la caja una fuerza de **30 N hacia la izquierda**. Cada marca vale 10 N.', { dib: (v, K) => { let h = K.l(20, 96, 320, 96, 'ls'); for (let k = 1; k <= 6; k++) h += K.l(200 + k * 20, 90, 200 + k * 20, 102, 'lm') + K.l(140 - k * 20, 90, 140 - k * 20, 102, 'lm'); h += K.r(140, 52, 60, 44, 'fa', 6); if (v.f > 0) h += K.ar(200, 74, 200 + v.f * 2, 74, 'lg gr'); if (v.f < 0) h += K.ar(140, 74, 140 + v.f * 2, 74, 'lg gr'); return h + K.t(170, 28, 'la flecha es la fuerza', 's tm') + K.t(170, 124, 'cada marca: 10 N', 's tm'); }, v: { f: 20 }, metas: { f: -30 }, alto: 190,
            manijas: [{ k: 'f', min: -60, max: 60, paso: 10, et: 'arrastra: punta de la flecha', rot: () => '' }], pista: 'Primero decide hacia qué lado apunta y después cuenta las marcas desde la caja.' }, 'La flecha sale hacia la izquierda y llega a la tercera marca: 30 N.')],
      ],
      luego: {
        'Juntar las fuerzas': [
          ['Paso a paso: ¿cambia el movimiento?',
            xpMira('dibujo', 'La **fuerza neta** es cero justo cuando el movimiento **no cambia**: ni su rapidez ni su dirección.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Un movimiento cambia si cambia la rapidez o cambia la dirección.', {}],
              ['Una maleta que sigue quieta no cambia: fuerza neta cero.', { a: 1 }],
              ['Si algo va recto y siempre igual de rápido, tampoco cambia: neta cero.', { b: 1 }],
              ['Si arranca o frena, cambia la rapidez: la neta no es cero.', { c: 1 }],
              ['En una curva a igual rapidez cambia la dirección: tampoco es cero.', { d: 1 }],
              ['No preguntes si se mueve: pregunta si su movimiento está cambiando.', { e: 1 }],
            ], 'Quieto o recto y parejo: neta cero. Arrancar, frenar o girar: neta distinta de cero.'),
            xpHaz('hoja', 'Toca los **dos** casos en que la fuerza neta **no** es cero.', { modo: 'toca', meta: [0, 2], paras: [['Una silla de la rueda de la feria da vueltas siempre igual de rápido'], ['Un cuadro cuelga quieto de una puntilla'], ['Una pelota lanzada hacia arriba sube cada vez más lento'], ['Un avión vuela recto y siempre igual de rápido']], pista: 'Busca dónde cambia la rapidez o la dirección.' }, 'La silla cambia de dirección todo el tiempo y la pelota cambia de rapidez.')],
          ['Paso a paso: la regla y el caso',
            xpMira('dibujo', 'En un texto, una oración puede contar un **caso** o dar una **regla** que sirve para cualquiera.', { dib: regla, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 192 }, [
              ['Un caso cuenta lo que le pasó a una persona o a un objeto.', {}],
              ['Mira tres oraciones sobre una tarde de trasteo.', { a: 1 }],
              ['«Sara arrastró un cajón de 15 kg» nombra a Sara y a su cajón: caso.', { b: 1 }],
              ['«Su cajón apenas avanzó» sigue hablando de ese cajón: caso.', { c: 1 }],
              ['«Un piso rugoso frena más» vale en general, no solo para Sara: regla.', { d: 1 }],
              ['La regla no usa nombres ni medidas del cuento: habla de cualquiera.', { e: 1 }],
            ], 'Caso: lo que pasó aquí. Regla: lo que vale para cualquier objeto en esa situación.'),
            xpHaz('hoja', 'Toca la oración que es una **regla**.', { modo: 'toca', meta: [2], paras: [['La bicicleta de Juan tiene las llantas bajas'], ['Juan tardó 20 minutos en llegar al colegio'], ['Cuanta más masa tiene un objeto, más fuerza cuesta arrancarlo igual de rápido']], pista: 'Busca la que no habla de una persona ni de un día en particular.' }, 'Habla de cualquier objeto: es una regla.')],
          ['Paso a paso: el roce frena',
            xpMira('dibujo', 'Sin fuerzas en contra, lo que se mueve **sigue**. En la vida diaria casi siempre hay **roce**, y por eso algo se frena.', { dib: canica, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Vamos a poner a prueba una idea con una canica en dos pisos.', {}],
              ['Idea: «el piso rugoso frena más». La canica sale con igual empujón.', { a: 1 }],
              ['Si llega más lejos en la baldosa que en el tapete, la idea gana apoyo.', { b: 1 }],
              ['Si llegara igual de lejos en los dos, la idea quedaría debilitada.', { c: 1 }],
              ['Que la canica sea azul no dice nada sobre el freno: no pesa.', { d: 1 }],
              ['Lo que la frena es el roce, una fuerza que va contra su movimiento.', { e: 1 }],
            ], 'Un dato apoya, debilita o no pesa; el roce es la fuerza que frena lo que resbala o rueda.'),
            xpHaz('hoja', 'Idea: «con más empujón neto, la misma caja acelera más». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['La caja era de cartón café'], ['Con el doble de empujón neto aceleró más'], ['Con empujones netos distintos aceleró siempre igual']], pista: 'Supón cierto cada dato y mira si la idea sale ganando.' }, 'El color no pesa, acelerar más la apoya y acelerar igual la debilita.')],
        ],
        'Fuerza, masa y aceleración': [['Paso a paso: restar, triplicar y pesar',
          xpMira('dibujo', 'Tres cuentas frecuentes: **restar** fuerzas contrarias, ver qué pasa si la fuerza **crece** y no confundir **peso** con **masa**.', { dib: pesar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Cada tarjeta muestra una de las tres ideas.', {}],
            ['Con 90 N de empujón y 25 N de roce en contra, la neta es 65 N.', { a: 1 }, '$90 - 25 = 65$'],
            ['Misma masa y neta tres veces mayor: la aceleración también se triplica.', { b: 1 }, '$60 \\div 20 = 3$'],
            ['El peso es la fuerza con que la Tierra atrae algo: unos 10 N por kilogramo.', { c: 1 }],
            ['En la Luna ese jalón es unas seis veces menor: el peso baja.', { d: 1 }],
            ['La masa, la materia que tiene, no cambia al viajar.', { e: 1 }],
          ], 'La aceleración crece como la fuerza neta; el peso depende del lugar y la masa no.'),
          xpHaz('casillas', 'A una caja de **18 kg** la empujan con **75 N** y el roce es de **30 N**.', { filas: [{ tex: 'fuerza neta', r: '45 N' }, { tex: 'su peso en la Tierra', r: '180 N' }, { tex: 'su masa en la Luna', r: '18 kg' }], fichas: ['45 N', '180 N', '18 kg', '105 N', '3 kg', '30 N'], pista: 'Resta las fuerzas contrarias, usa 10 N por kilogramo y piensa qué no cambia al viajar.' }, '$75 - 30 = 45$, $18 \\times 10 = 180$ y la masa sigue en 18 kg.')]],
        'Fuerzas por pares': [['Paso a paso: cada idea con su caso',
          xpMira('dibujo', 'Cuatro ideas explican casi todos los casos de fuerzas. Aprende a **reconocer** cada una en una situación.', { dib: ideas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Lee la situación y busca qué es lo que cambia o quién actúa.', {}],
            ['Un morral lleno cuesta más arrancarlo que vacío: masa y aceleración.', { a: 1 }],
            ['Al saltar de una patineta la empujas y ella te empuja: fuerzas en pares.', { b: 1 }],
            ['Una ficha desliza menos en alfombra que en vidrio: es el roce.', { c: 1 }],
            ['La misma piedra marca menos en un resorte en la Luna: peso, no masa.', { d: 1 }],
            ['Fíjate si hablan de rapidez, de dos cuerpos, del piso o del lugar.', { e: 1 }],
          ], 'Rapidez con distinta masa, dos cuerpos que se empujan, un piso que frena o un peso que cambia.'),
          xpHaz('hoja', 'Pon al margen la idea que explica cada caso.', { modo: 'margen', rotulos: ['pares de fuerzas', 'roce', 'masa y aceleración'], meta: [2, 0, 1], paras: [['Un carrito lleno de mercado arranca más despacio con el mismo empujón'], ['Una nadadora empuja la pared y sale impulsada'], ['Los frenos aprietan el aro y la bicicleta se detiene']], pista: 'Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.' }, 'Carga: masa y aceleración. Pared: par de fuerzas. Frenos: roce.')]],
        'Más difícil: equilibrio no es acción y reacción': [
          ['Paso a paso: de las fuerzas a la aceleración',
            xpMira('dibujo', 'Para hallar una **aceleración** con dos fuerzas: primero la **neta** y después se **divide** entre la masa.', { dib: carrito, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['La cuenta final es la fuerza neta dividida entre la masa.', {}],
              ['Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás.', { a: 1 }],
              ['Van en sentidos contrarios, así que se restan: quedan 200 N.', { b: 1 }, '$260 - 60 = 200$'],
              ['Esa neta se reparte en la masa: 200 entre 50 son 4.', { c: 1 }, '$200 \\div 50 = 4$'],
              ['Acelera 4 m/s²: cada segundo gana 4 m/s.', { d: 1 }],
              ['No dividas una sola fuerza: antes junta todas las que actúan.', { e: 1 }],
            ], 'Aceleración = fuerza neta ÷ masa; las fuerzas contrarias se restan primero.'),
            xpHaz('dibujo', 'Un carro de **40 kg** recibe **150 N** hacia adelante. Pon el **roce** que lo deja acelerando a **2 m/s²**.', { dib: (v, K) => K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '40 kg', 's') + K.ar(200, 74, 290, 74, 'lg gr') + K.t(262, 52, '150 N', 's tg') + K.ar(140, 74, 140 - v.r * 0.6, 74, 'lf gr') + K.t(84, 52, `roce: ${R(v.r)} N`, 's tf') + K.t(170, 124, 'aceleración que se busca: 2 m/s²', 's tm'), v: { r: 20 }, metas: { r: 70 }, alto: 200,
              manijas: [{ k: 'r', min: 0, max: 100, paso: 10, et: 'roce (N)' }], pista: 'Halla primero qué fuerza neta necesita esa aceleración y luego cuánto hay que restarle a la de adelante.' }, '$40 \\times 2 = 80$ N de neta, y $150 - 80 = 70$ N de roce.')],
          ['Errores sobre las fuerzas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre las fuerzas.', { dib: malBien([['neta cero: quieto', 'quieto o parejo'], ['contrarias se suman', 'se restan'], ['masa ÷ fuerza', 'fuerza ÷ masa'], ['peso en kilogramos', 'peso en newtons']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que neta cero es estar quieto. También puede ir parejo.', { f1: 1 }],
              ['Error 2: sumar fuerzas contrarias. Las que van al revés se restan.', { f2: 1 }],
              ['Error 3: dividir la masa entre la fuerza. Es la fuerza entre la masa.', { f3: 1 }],
              ['Error 4: dar el peso en kilogramos. Es una fuerza y va en newtons.', { f4: 1 }],
              ['Antes de calcular, dibuja las flechas y di sobre qué objeto actúa cada una.', {}],
            ], 'Dibuja las flechas, di sobre quién actúa cada una y usa la unidad correcta.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sobre un barco que avanza recto y parejo, la fuerza neta es de 0 N'], ['50 N a la derecha y 20 N a la izquierda dan una neta de 70 N'], ['Si 6 kg reciben una neta de 30 N, aceleran 5 m/s²'], ['Un paquete de arroz tiene un peso de 5 kg']], pista: 'Revisa el sentido de las fuerzas, el orden de la división y las unidades.' }, 'Recto y parejo es neta cero, y $30 \\div 6 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿cambia el movimiento?': ['movimiento-contra-neta'],
        'Fuerza, masa y aceleración': ['movimiento-doble-masa'],
        'Paso a paso: restar, triplicar y pesar': ['movimiento-ascensor'],
        'Fuerzas por pares': ['movimiento-pares'],
        'Paso a paso: cada idea con su caso': ['movimiento-roce-oculto'],
        'Paso a paso: de las fuerzas a la aceleración': ['completa-solucion'],
        'Errores sobre las fuerzas': ['caza-error'],
      },
      cierre: 'Junta las fuerzas: neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares actúan en cuerpos distintos.',
    });
  }

  // ================================================================================================= 3 · gravedad
  {
    // Cinco palabras.
    const palabrasG = renglones([['a', 'masa: la materia de algo, en kg', 'fa'], ['b', 'fuerza: empujón o jalón, en N', 'fg'], ['c', 'velocidad: metros cada segundo, m/s', 'fo'], ['d', 'vacío: un lugar sin aire', 'fz'], ['e', 'el aire frena lo que pasa por él', 'ff']]);
    // De qué depende la atracción.
    const depende = (v, K) => {
      let h = '';
      const par = (y, r, d, grosor, rot, tono) => K.c(60, y, r, tono) + K.c(60 + d, y, 7, 'fa') + K.ar(60 + d - 10, y, 60 + r + 5, y, grosor) + K.t(284, y + 4, rot, 's');
      h += K.f(v.a, par(34, 24, 110, 'lg gr', 'más masa: más', 'fg'));
      h += K.f(v.a, par(80, 11, 110, 'lm', 'menos masa', 'fg'));
      h += K.f(v.b, par(122, 11, 170, 'ls', 'más lejos', 'fg'));
      h += K.f(v.c, K.r(8, 142, 324, 34, 'fc', 8) + K.t(170, 163, '«Medimos cuánto tarda en caer…»', 's'));
      h += K.f(v.d, K.t(170, 196, '¿quién midió? mira ese comienzo', 's tg'));
      return h + K.f(v.e, K.t(170, 216, '«medimos» y «midió»: lo mismo', 's ta'));
    };
    // Una piedra en dos lugares: datos para una tesis.
    const luna = renglones([['a', 'tesis: en la Luna se tarda más en caer', 'fg'], ['b', 'tardó más en la Luna: apoya', 'fo'], ['c', 'tardó igual en los dos: debilita', 'ff'], ['d', 'la piedra era gris: no pesa', 'fz'], ['e', 'supón el dato y mira la balanza', 'fa']]);
    // Un bulto en un resorte.
    const bulto = (v, K) => {
      const col = (x, lugar, peso, largo, f, g) => K.l(x - 30, 14, x + 30, 14, 'gr') + K.pl([[x, 14], [x - 8, 14 + largo * 0.25], [x + 8, 14 + largo * 0.5], [x - 8, 14 + largo * 0.75], [x, 14 + largo]], 'lm') +
        K.f(f, K.r(x - 34, 14 + largo, 68, 38, 'fg', 8) + K.t(x, 14 + largo + 24, '25 kg', 's')) + K.f(g, K.t(x, 144, peso, 'b ta')) + K.t(x, 166, lugar, 's tm');
      let h = col(90, 'Tierra', '250 N', 58, v.a, v.b) + col(250, 'Luna', 'cerca de 42 N', 22, v.c, v.d);
      return h + K.f(v.e, K.t(170, 196, 'ciencias: 25 kg es la masa', 's to'));
    };
    // Tres chorros de una manguera sostenida de lado.
    const manguera = (v, K) => {
      let h = K.r(14, 44, 46, 12, 'fz', 4) + K.l(36, 56, 36, 170, 'lm') + K.l(10, 170, 326, 170, 'lm');
      const chorro = (largo, cls, f) => {
        const n = Math.max(0.001, Math.min(1, f)), pts = [];
        for (let i = 0; i <= 20; i++) { const q = n * i / 20; pts.push([62 + largo * q, 50 + 115 * q * q]); }
        return K.f(f * 4, K.pl(pts, cls) + K.c(pts[20][0], pts[20][1], 5, 'fA'));
      };
      h += chorro(60, 'lm gr', v.a) + chorro(130, 'lg gr', v.b) + chorro(225, 'la gr', v.c);
      h += K.f(v.a, K.t(122, 190, '2 m/s', 's tm')) + K.f(v.b, K.t(192, 190, '4 m/s', 's tg')) + K.f(v.c, K.t(287, 190, '7 m/s', 's ta'));
      h += K.f(v.d, K.t(230, 30, 'la gravedad baja los tres', 's tf'));
      return h + K.f(v.e, K.t(170, 212, 'más velocidad de lado: más lejos', 's to'));
    };
    // Una frase, un hecho.
    const frase = renglones([['a', '«solo hay gravedad sobre lo que cae»', 'fg'], ['b', 'un libro quieto en la mesa pesa', 'fa'], ['c', 'peso es gravedad: la frase es falsa', 'fo'], ['d', '«el libro es de papel»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']]);
    // La velocidad crece parejo.
    const caida = (v, K) => {
      let h = K.l(34, 150, 320, 150, 'lm') + K.t(40, 16, 'velocidad (m/s)', 's tm', 'start');
      for (let i = 0; i <= 6; i++) {
        const x = 50 + i * 42, alto = i * 17;
        h += K.t(x, 168, `${i} s`, 's tm');
        h += K.f(v.a, K.r(x - 13, 150 - alto * v.a, 26, alto * v.a, 'fa', 3));
        if (i === 0 || i === 6) h += K.f(v.b, K.t(x, 142 - alto, i * 10, 's tg'));
      }
      h += K.f(v.d, K.l(34, 99, 320, 99, 'lg d') + K.t(100, 90, 'media: 30', 's tg'));
      h += K.f(v.c, K.t(170, 190, '(0 + 60) ÷ 2', 'ta'));
      return h + K.f(v.e, K.t(170, 212, 'sin contar el freno del aire', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-3', {
      antes: [
        ['Desde cero: las palabras de la caída',
          xpMira('dibujo', 'Para entender por qué caen las cosas se necesitan unas pocas palabras: **masa**, **fuerza**, **velocidad**, **vacío** y **aire**.', { dib: palabrasG, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Estas cinco palabras te van a acompañar en toda la lección.', {}],
            ['Masa es la materia que tiene algo. Se mide en kilogramos, kg.', { a: 1 }],
            ['Fuerza es un empujón o un jalón. Se mide en newtons, N.', { b: 1 }],
            ['Velocidad es cuántos metros avanza algo en cada segundo: m/s.', { c: 1 }],
            ['Vacío es un lugar sin aire, como un tubo al que una bomba se lo sacó.', { d: 1 }],
            ['El aire estorba: empuja contra las cosas que lo atraviesan.', { e: 1 }],
          ], 'Masa en kg, fuerza en N, velocidad en m/s; vacío es sin aire.'),
          xpHaz('hoja', 'Pon al margen qué se está diciendo en cada frase.', { modo: 'margen', rotulos: ['velocidad', 'masa', 'fuerza'], meta: [1, 0, 2], paras: [['Un bulto de cemento tiene 50 kg'], ['Una piedra baja 15 metros cada segundo'], ['Halas una cuerda con 80 N']], pista: 'Mira la unidad de cada número.' }, 'Kilogramos: masa. Metros cada segundo: velocidad. Newtons: fuerza.')],
      ],
      luego: {
        'Desde cero: qué es la gravedad': [['Paso a paso: de qué depende',
          xpMira('dibujo', 'La gravedad es más fuerte o más débil según **dos cosas**. Y en un texto, esas ideas se buscan por los **comienzos**.', { dib: depende, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['La atracción entre dos cuerpos depende de sus masas y de la distancia.', {}],
            ['Con más masa, la atracción es mayor: la Tierra jala más que un cerro.', { a: 1 }],
            ['Si los cuerpos se alejan, la atracción se debilita.', { b: 1 }],
            ['En un texto, las primeras palabras de un párrafo anuncian su tema.', { c: 1 }],
            ['Si preguntan quién midió, busca el comienzo que habla de medir.', { d: 1 }],
            ['No tiene que ser la palabra exacta: basta que hable de lo mismo.', { e: 1 }],
          ], 'Más masa, más atracción; más distancia, menos. En un texto, empieza por los comienzos.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre la gravedad.', { modo: 'toca', meta: [0, 2], paras: [['Entre dos libros hay atracción, aunque no se note'], ['Cuanto más lejos están dos cuerpos, más fuerte se atraen'], ['A igual distancia, un planeta con más masa que la Tierra atraería más'], ['Solo la Tierra puede atraer cosas']], pista: 'Piensa en las dos cosas de las que depende y en quiénes se atraen.' }, 'Todo lo que tiene masa atrae, y más cuanta más masa tiene.')]],
        'Caer igual': [['Paso a paso: pruebas a favor y en contra',
          xpMira('dibujo', 'Una **tesis** es una idea que se defiende. Cada dato puede **apoyarla**, **debilitarla** o **no pesar**.', { dib: luna, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Imagina que se suelta una piedra en la Luna y otra igual en la Tierra.', {}],
            ['Tesis: desde la misma altura, en la Luna se tarda más en caer.', { a: 1 }],
            ['Dato: la piedra tardó más en la Luna que en la Tierra. Apoya.', { b: 1 }],
            ['Dato: tardó lo mismo en los dos lugares. Eso la debilita.', { c: 1 }],
            ['Dato: la piedra era gris. No dice nada de la caída: no pesa.', { d: 1 }],
            ['Para decidir, supón que el dato es cierto y mira a qué lado empuja.', { e: 1 }],
          ], 'Apoya si confirma lo que la tesis anuncia; debilita si muestra lo contrario.'),
          xpHaz('hoja', 'Tesis: «el aire frena a las hojas que caen». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [1, 2, 0], paras: [['La hoja tardó igual con aire que sin aire'], ['La hoja era de un árbol de mango'], ['En un tubo sin aire, la hoja cayó más rápido']], pista: 'Si el aire frena, piensa qué debería pasar al quitarlo.' }, 'Igual con aire y sin aire la debilita, el mango no pesa y caer más rápido sin aire la apoya.')]],
        'Masa y peso': [['Paso a paso: ¿masa o peso?',
          xpMira('dibujo', 'Para separar **masa** y **peso** haz dos preguntas: ¿en qué **unidad** va? y ¿**cambia** con el lugar?', { dib: bulto, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Vamos a colgar un bulto de arroz de un resorte.', {}],
            ['El bulto tiene 25 kg. Kilogramos: es su masa.', { a: 1 }],
            ['En la Tierra el resorte marca 250 N. Newtons: es su peso.', { b: 1 }, '$25 \\times 10 = 250$'],
            ['En la Luna el bulto sigue teniendo 25 kg.', { c: 1 }],
            ['Pero el resorte marcaría cerca de 42 N, la sexta parte.', { d: 1 }, '$250 \\div 6 \\approx 42$'],
            ['En casa se dice «pesa 25 kilos», pero en ciencias esa es su masa.', { e: 1 }],
          ], 'Masa: kilogramos, igual en todas partes. Peso: newtons, cambia con la gravedad.'),
          xpHaz('casillas', 'Una mochila tiene **8 kg**. En la Luna, escoge el número entero más cercano.', { filas: [{ tex: 'su peso en la Tierra', r: '80 N' }, { tex: 'su masa en la Luna', r: '8 kg' }, { tex: 'su peso en la Luna', r: '13 N' }], fichas: ['80 N', '8 kg', '13 N', '48 kg', '480 N', '1.3 kg'], pista: 'Usa 10 N por kilogramo en la Tierra y recuerda cuántas veces menor es el jalón en la Luna.' }, '$8 \\times 10 = 80$ N y $80 \\div 6$ es cerca de 13 N; la masa no cambia.')]],
        'Orbitar es caer': [['Paso a paso: ordenar lanzamientos',
          xpMira('dibujo', 'Lo que sale **de lado** desde cierta altura también cae. Su velocidad de salida decide **qué tan lejos** llega.', { dib: manguera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Se sostiene una manguera de lado, siempre a la misma altura.', {}],
            ['Con el agua saliendo a 2 m/s, el chorro toca el piso cerca.', { a: 1 }],
            ['Si sale a 4 m/s, alcanza más distancia antes de tocar el piso.', { b: 1 }],
            ['A 7 m/s llega todavía más lejos.', { c: 1 }],
            ['La gravedad baja los tres chorros; cambia cuánto avanzan de lado.', { d: 1 }],
            ['Para ordenar, pregunta qué salió con más velocidad de lado.', { e: 1 }],
          ], 'A más velocidad de lado, cae más lejos; ninguno deja de caer.'),
          xpHaz('hoja', 'Tres piedras se lanzan de lado desde la misma roca. Pon dónde cae cada una.', { modo: 'margen', rotulos: ['la más cerca', 'en el medio', 'la más lejos'], meta: [2, 0, 1], paras: [['Sale a 12 m/s'], ['Sale a 3 m/s'], ['Sale a 8 m/s']], pista: 'Ordena primero las tres velocidades.' }, 'La de 3 cae más cerca, la de 8 en medio y la de 12 más lejos.')]],
        'Más difícil: con aire, la forma importa': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar un hecho que choca de frente con una frase. Así se descubre que es falsa.', { dib: frase, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Toma la frase y fíjate en su palabra más fuerte.', {}],
              ['Frase: «la gravedad solo actúa sobre lo que va cayendo».', { a: 1 }],
              ['Hecho: un libro quieto sobre la mesa tiene peso.', { b: 1 }],
              ['El peso es gravedad, y el libro no cae: la frase es falsa.', { c: 1 }],
              ['«El libro es de papel» es verdad, pero no toca lo que dice la frase.', { d: 1 }],
              ['Una buena prueba habla del mismo asunto y dice lo contrario.', { e: 1 }],
            ], 'Busca un hecho sobre el mismo asunto que no pueda ser cierto junto con la frase.'),
            xpHaz('hoja', 'Frase falsa: «lo que cae lleva siempre la misma velocidad». Toca el hecho que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['La piedra que soltaron era gris'], ['Una piedra soltada baja cada vez más rápido'], ['La piedra cayó en el patio']], pista: 'Pregunta cuál de los hechos no deja que la frase sea cierta.' }, 'Si baja cada vez más rápido, su velocidad no es siempre la misma.')],
          ['Paso a paso: velocidad final y media',
            xpMira('dibujo', 'Si algo **se suelta** y el aire no cuenta, parte de **0** y gana unos **10 m/s** cada segundo.', { dib: caida, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['Una roca se suelta desde un acantilado y cae durante 6 segundos.', {}],
              ['Cada barra es su velocidad: sube de 10 en 10.', { a: 1 }],
              ['Empieza en 0 y llega a 6 veces 10: 60 m/s.', { b: 1 }, '$6 \\times 10 = 60$'],
              ['Si crece parejo, la velocidad media está justo entre la primera y la última.', { c: 1 }],
              ['Se suman las dos y se divide entre 2: la media es 30 m/s.', { d: 1 }, '$(0 + 60) \\div 2 = 30$'],
              ['Esto no cuenta el aire, que en caídas largas sí frena.', { e: 1 }],
            ], 'Velocidad final: 10 por los segundos. Media, si crece parejo: (inicial + final) ÷ 2.'),
            xpHaz('casillas', 'En un tubo muy alto y sin aire, una moneda se suelta y cae **7 segundos**.', { filas: [{ tex: 'velocidad al soltarla', r: '0 m/s' }, { tex: 'velocidad al final', r: '70 m/s' }, { tex: 'velocidad media', r: '35 m/s' }], fichas: ['0 m/s', '70 m/s', '35 m/s', '7 m/s', '17 m/s', '10 m/s'], pista: 'Piensa cómo empieza, cuánto gana por segundo y qué número queda a mitad de camino.' }, 'Parte de 0, llega a $7 \\times 10 = 70$ y la media es $70 \\div 2 = 35$.')],
          ['Errores sobre la gravedad',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre la gravedad.', { dib: malBien([['en órbita no hay', 'hay, y se orbita'], ['lo pesado gana', 'en vacío, empatan'], ['peso en kilogramos', 'peso en newtons'], ['sale ya con rapidez', 'soltado, parte de 0']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que arriba, en órbita, no hay gravedad. Sin ella no habría órbita.', { f1: 1 }],
              ['Error 2: creer que en el vacío gana lo más pesado. Llegan al tiempo.', { f2: 1 }],
              ['Error 3: escribir el peso en kilogramos. Es una fuerza: newtons.', { f3: 1 }],
              ['Error 4: creer que algo soltado sale ya con velocidad. Empieza en cero.', { f4: 1 }],
              ['Y distingue siempre la caída sin aire de la caída con aire.', {}],
            ], 'Hay gravedad en órbita; sin aire todo cae igual; el peso va en newtons.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una llave soltada, sin contar el aire, va a cerca de 10 m/s al cumplir 1 s'], ['Un satélite ya no siente la gravedad de la Tierra'], ['En un tubo sin aire, una tuerca y un corcho soltados juntos llegan a la par'], ['El peso de un perro es de 12 kg']], pista: 'Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.' }, 'Parte de cero y gana 10 m/s por segundo; sin aire la masa no cambia la caída.')],
        ],
      },
      practica: {
        'Paso a paso: ¿masa o peso?': ['movimiento-bascula-luna'],
        'Orbitar es caer': ['movimiento-cabina-cae'],
        'Paso a paso: ordenar lanzamientos': ['movimiento-canon-orbita'],
        'Más difícil: con aire, la forma importa': ['movimiento-pluma-moneda'],
        'Paso a paso: velocidad final y media': ['movimiento-pozo', 'completa-solucion'],
        'Errores sobre la gravedad': ['caza-error'],
      },
      cierre: 'La gravedad atrae según masa y distancia; sin aire todo cae igual; la masa no cambia, el peso sí; orbitar es caer.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-ondas.js
// Lecciones muy detalladas del mundo «icf-cn-ondas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ondas, Luz y Sonido», para quien no sabe nada de física: cada palabra (cresta, λ, hercio, normal, foco…) se
// dibuja antes de usarse, cada cuenta se resuelve despacio antes del ejercicio que la pide y los errores típicos se ven como
// situaciones. Tres simulaciones propias: el sonido que se ve, el eco que se lanza y la lente que enfoca. Ejemplos propios.
{
  const R = Math.round, PI2 = 2 * Math.PI;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const num = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Aire visto de lado como rayitas: quedan juntas donde está apretado y separadas donde está suelto. `lam`: de un apretón al
  // siguiente (px); `mod` (0 a 0.9): qué tanto se aprieta; `g`: fase en vueltas (la onda avanza al crecer); `hasta`: el frente.
  const aire = (K, x0, x1, y0, y1, lam, mod, g = 0, hasta = x1, cls = 'la') => {
    const a = mod * lam / PI2;
    let h = '';
    for (let x = x0; x <= x1 + 0.01; x += 6.5) {
      const q = x + a * Math.cos(PI2 * ((x - x0) / lam - g)) * Math.max(0, Math.min(1, (hasta - x) / 24));
      h += K.l(Math.max(x0, Math.min(x1, q)), y0, Math.max(x0, Math.min(x1, q)), y1, cls);
    }
    return h;
  };
  const parlante = K => K.r(14, 54, 12, 28, 'fz', 2) + `<g class="xv-vibra">${K.p([[26, 54], [46, 36], [46, 100], [26, 82]], 'fg')}</g>`;
  // Lo que se cree frente a lo que pasa: cada fila es una situación dibujada dos veces. La de la izquierda aparece con
  // v.f1, v.f2…; la de la derecha, con v.g1, v.g2… filas: [dibujo(K, x, y), rótulo, dibujo(K, x, y), rótulo].
  const frente = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([izq, ti, der, td], i) => {
      const y = 24 + i * 66;
      h += K.r(8, y, 158, 60, 'fc d', 8) + K.r(174, y, 158, 60, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], izq(K, 8, y) + K.t(87, y + 53, ti, 's tf'));
      h += K.f(v[`g${i + 1}`], K.r(174, y, 158, 60, 'fo', 8) + der(K, 174, y) + K.t(253, y + 53, td, 's'));
    });
    return h;
  };
  const F0 = { f1: 0, f2: 0, f3: 0, g1: 0, g2: 0, g3: 0 };

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // El sonido que se ve: un parlante aprieta y suelta el aire. En el aire todo sonido va a 340 m/s, así que de un apretón al
  // siguiente hay λ = 340 ÷ f. El volumen cambia cuánto se aprieta el aire (la amplitud), no esa distancia.
  SIM.modelos['ondas-sonido'] = {
    alto: 160, v: { f: 340, A: 2 },
    mandos: { f: { min: 170, max: 680, paso: 170, et: 'Frecuencia del parlante (Hz)' }, A: { min: 1, max: 4, paso: 1, et: 'Volumen (amplitud)' } },
    calc: v => ({ lam: 340 / v.f, tono: v.f < 255 ? 'grave' : v.f < 425 ? 'medio' : v.f < 595 ? 'agudo' : 'muy agudo', vol: ['suave', 'suave', 'medio', 'fuerte', 'muy fuerte'][R(v.A)] }),
    dib(v, K, c) {
      const L = c.lam * 65, a = 60 + L / 4;
      let h = parlante(K) + K.r(56, 32, 268, 72, 'fc', 6) + aire(K, 60, 320, 40, 96, L, 0.2 * v.A);
      h += K.l(a, 114, a + L, 114, 'lm') + K.l(a, 109, a, 119, 'lm') + K.l(a + L, 109, a + L, 119, 'lm');
      h += K.t(14, 20, `${R(v.f)} Hz: ${c.tono}`, 's', 'start') + K.t(326, 20, `volumen: ${c.vol}`, 's', 'end');
      return h + K.t(190, 134, `de un apretón al siguiente: ${num(c.lam)} m`, 's ta') + K.t(190, 154, 'en el aire: 340 m/s', 's tm');
    },
    lee: (v, c) => `$\\lambda = \\dfrac{340}{${v.f}} = ${num(c.lam)}\\ \\text{m}$`,
    dice: (v, c) => `A ${v.f} Hz suena ${c.tono}. El volumen aprieta más el aire, pero no cambia la distancia.`,
  };
  // El eco que se lanza: el sonido va hasta la pared y vuelve. Recorre 2 · d y tarda 2 · d ÷ 340. `p` (0 a 1) es por dónde
  // va el viaje, para la explicación que corre sola.
  SIM.modelos['ondas-eco'] = {
    alto: 170, v: { d: 170, p: 1 },
    mandos: { d: { min: 85, max: 680, paso: 85, et: 'Distancia a la pared (m)' } },
    calc: v => ({ rec: 2 * v.d, t: 2 * v.d / 340 }),
    dib(v, K, c) {
      const xw = 60 + v.d / 680 * 250, ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = VV.suelo(120) + VV.persona(36, 110) + K.r(xw, 34, 12, 86, 'fz', 2);
      h += VV.flecha(54, 66, 54 + (xw - 58) * ida, 66, 'la') + VV.flecha(xw - 4, 88, xw - 4 - (xw - 58) * vue, 88, 'lg');
      if (xw > 150) h += K.f(ida, K.t((54 + xw) / 2, 58, 'ida', 's ta')) + K.f(vue, K.t((54 + xw) / 2, 106, 'vuelta', 's tg'));
      h += K.cota(36, 132, xw, 132, `${R(v.d)} m`);
      return h + K.f(vue, K.t(14, 24, `recorre ${mil(c.rec)} m`, 's', 'start') + VV.num(300, 26, num(c.t), 's', 'ta', 'end'));
    },
    lee: (v, c) => `$2 \\cdot ${v.d} = ${c.rec}\\ \\text{m}$ · $\\dfrac{${c.rec}}{340} = ${num(c.t)}\\ \\text{s}$`,
    dice: (v, c) => `El sonido va y vuelve: recorre ${mil(c.rec)} m y el eco tarda ${num(c.t)} s.`,
  };
  // La lente que enfoca: una lente delgada de vidrio (índice 1.5) con dos caras de radio R tiene el foco a f = R
  // (1/f = (n − 1) · 2/R). La pantalla está a 6 cm: solo se ve nítido cuando el foco cae en ella.
  SIM.modelos['ondas-lente'] = {
    alto: 170, v: { R: 12 },
    mandos: { R: { min: 4, max: 12, paso: 2, et: 'Radio de las caras (cm): menos, más curva' } },
    calc: v => ({ f: v.R, en: Math.abs(v.R - 6) < 0.05 }),
    dib(v, K, c) {
      const Rp = K.n(18 * v.R), F = 100 + 18 * c.f, man = 30 * Math.abs(1 - 6 / c.f);
      let h = K.l(14, 85, 326, 85, 'lm d') + `<path class="xf fa" d="M100 33 A${Rp} ${Rp} 0 0 1 100 137 A${Rp} ${Rp} 0 0 1 100 33 Z"/>`;
      for (const d of [-30, -15, 15, 30]) {
        const ye = 85 + d * (1 - 6 / c.f);
        h += VV.flecha(14, 85 + d, 60, 85 + d, 'lg') + K.l(60, 85 + d, 100, 85 + d, 'lg') + K.l(100, 85 + d, 208, ye, 'lg');
        if (c.f > 6.05) h += K.l(208, ye, F, 85, 'lm d');
      }
      h += K.l(208, 30, 208, 140, 'gr') + K.t(208, 22, 'pantalla a 6 cm', 's tm');
      h += c.en ? VV.punto(208, 85, 'fG') : K.l(208, 85 - man, 208, 85 + man, 'lf gr') + K.c(F, 85, 4, 'fG');
      return h + K.t(14, 160, `foco a ${num(c.f)} cm de la lente`, 's', 'start') + K.t(326, 160, c.en ? 'imagen nítida' : 'imagen borrosa', `s ${c.en ? 'to' : 'tf'}`, 'end');
    },
    lee: (v, c) => `Foco a $${num(c.f)}$ cm de la lente · pantalla a $6$ cm`,
    dice: (v, c) => (c.en ? 'Los rayos se juntan justo en la pantalla: la imagen queda nítida.'
      : c.f > 6 ? 'Lente poco curva: dobla poco la luz y los rayos aún no se juntan al llegar a la pantalla.'
        : 'Lente muy curva: los rayos se cruzan antes de la pantalla y llegan otra vez abiertos.'),
  };

  // =============================================================================== 1 · frecuencia y longitud de onda
  {
    // Una cuerda (vibra atravesada) y un resorte (vibra hacia adelante y atrás).
    const lados = (v, K) => {
      const g = v.g, ym = 52 - 18 * Math.sin(PI2 * (130 / 90 - g)), xr = 170 + 9 * Math.cos(PI2 * (130 / 60 - g));
      let h = K.f(v.a, K.c(24, 52, 8, 'fz') + VV.onda(40, 52, 264, 18, 90, g, 'la gr') + K.l(308, 26, 308, 78, 'gr') + K.c(170, ym, 6, 'fF'));
      h += K.f(v.c, K.ar(196, 66, 196, 34, 'lf') + K.ar(196, 38, 196, 70, 'lf') + K.ar(226, 16, 286, 16, 'lm') + K.t(170, 100, 'transversal: vibra atravesada', 's tf'));
      h += K.f(v.b, K.c(24, 150, 8, 'fz') + aire(K, 40, 300, 132, 168, 60, 0.75, g, 300, 'la') + K.l(308, 124, 308, 176, 'gr') + K.l(xr, 128, xr, 172, 'lf gr'));
      h += K.f(v.d, K.ar(186, 120, 154, 120, 'lf') + K.ar(158, 120, 190, 120, 'lf') + K.ar(226, 120, 286, 120, 'lm'));
      return h + K.f(v.e, K.t(170, 196, 'longitudinal: va y viene al avanzar', 's tf'));
    };
    // Las partes de una onda congelada.
    const partes = (v, K) => {
      const y = x => 96 - 34 * Math.sin(PI2 * (x - 30) / 160);
      let h = K.pl(Array.from({ length: 146 }, (_, i) => [30 + 2 * i, y(30 + 2 * i)]), 'la gr');
      h += K.f(v.a, K.l(30, 96, 320, 96, 'lm d') + K.t(150, 88, 'equilibrio', 's tm'));
      h += K.f(v.b, K.c(70, 62, 5, 'fG') + K.c(230, 62, 5, 'fG') + K.t(230, 50, 'cresta', 's tg') + K.c(150, 130, 5, 'fF') + K.t(150, 152, 'valle', 's tf'));
      h += K.f(v.c, K.l(70, 96, 70, 62, 'lo gr') + K.t(70, 114, 'amplitud', 's to'));
      h += K.f(v.d, K.l(70, 32, 230, 32, 'lg') + K.l(70, 26, 70, 38, 'lg') + K.l(230, 26, 230, 38, 'lg') + K.t(150, 24, 'longitud de onda', 's tg'));
      return h + K.f(v.e, K.t(170, 182, 'longitud de onda: letra λ («lambda»)', 's ta') + K.t(170, 202, 'se mide en metros', 's tm'));
    };
    // Medir una longitud de onda con dos marcas sobre una regla en metros.
    const marca = (v, K) => {
      const X = m => 30 + m * 35, y = m => 70 - 30 * Math.cos(PI2 * (m - 1) / 3);
      let h = K.pl(Array.from({ length: 161 }, (_, i) => [X(i / 20), y(i / 20)]), 'la gr') + K.l(X(0), 134, X(8), 134, 'lm');
      for (let m = 0; m <= 8; m++) h += K.l(X(m), 130, X(m), 138, 'lm') + K.t(X(m), 154, m, 's tm');
      h += K.l(X(1), 30, X(1), 134, 'lg d') + K.l(X(v.d), 30, X(v.d), 134, 'lf d') + K.c(X(1), y(1), 5, 'fG') + K.c(X(v.d), y(v.d), 5, 'fF');
      return h + K.l(X(1), 116, X(v.d), 116, 'lf') + K.t(X(8), 20, `entre las marcas: ${num(v.d - 1)} m`, 's tf', 'end') + K.t(X(0), 20, 'regla en metros', 's tm', 'start');
    };
    // Un corcho sube y baja: contar vibraciones y mirar el reloj.
    const cuenta = (v, K) => {
      const n = v.n, fin = 40 + 32.5 * n;
      let h = K.l(40, 64, 304, 64, 'lm d') + K.l(40, 100, 304, 100, 'lm');
      [0, 1, 2].forEach(s => { h += K.l(40 + 130 * s, 96, 40 + 130 * s, 104, 'lm') + K.t(40 + 130 * s, 120, `${s} s`, 's tm'); });
      h += K.pl(Array.from({ length: Math.max(2, R((fin - 40) / 1.3) + 1) }, (_, i) => { const x = Math.min(fin, 40 + 1.3 * i); return [x, 64 - 22 * Math.sin(PI2 * (x - 40) / 32.5)]; }), 'la gr');
      h += K.c(fin, 64 - 22 * Math.sin(PI2 * (fin - 40) / 32.5), 6, 'fF');
      for (let k = 1; k <= 8; k++) h += K.f(v.a * (n >= k - 0.5 ? 1 : 0), K.t(40 + 32.5 * (k - 0.75), 32, k, 's tg'));
      h += K.f(v.a, K.t(170, 144, '8 vibraciones en 2 s', 's'));
      h += K.f(v.b, K.t(170, 164, 'frecuencia: 8 ÷ 2 = 4 Hz', 'tg'));
      h += K.f(v.e, K.t(170, 184, 'Hz, hercio: vibraciones cada segundo', 's tm'));
      h += K.f(v.c, K.t(170, 206, 'periodo: 1 ÷ 4 = 0.25 s', 'to'));
      return h + K.f(v.d, K.t(170, 226, 'más frecuencia, menos periodo', 's ta'));
    };
    // Ondas en fila: en un segundo salen f ondas de largo λ.
    const fila = (v, K) => {
      const fr = 40 + 88 * v.n;
      let h = `<g class="xv-vibra">${K.c(24, 60, 9, 'ff')}</g>` + K.l(40, 60, 310, 60, 'lm d');
      h += K.pl(Array.from({ length: Math.max(2, R(88 * v.n / 2) + 1) }, (_, i) => { const x = Math.min(fr, 40 + 2 * i); return [x, 60 - 20 * Math.sin(PI2 * (fr - x) / 88)]; }), 'la gr');
      [0, 1, 2].forEach(k => { h += K.f(v.a * (v.n >= k + 0.9 ? 1 : 0), K.cota(40 + 88 * k, 92, 128 + 88 * k, 92, '4 m', 'tg')); });
      h += K.f(v.b, K.t(170, 140, 'en 1 s salen 3 ondas: 3 Hz', 's'));
      h += K.f(v.c, K.t(170, 162, '3 × 4 m = 12 m en un segundo', 'tg'));
      h += K.f(v.d, K.t(170, 186, 'rapidez = λ × f = 12 m/s', 'ta'));
      return h + K.f(v.e, K.t(170, 210, 'longitud: λ = rapidez ÷ frecuencia', 's to'));
    };
    // Un parlante aprieta y suelta el aire.
    const sonido = (v, K) => {
      const fr = 56 + 228 * v.fr, a = 0.7 * 76 / PI2, xm = 170 + a * Math.cos(PI2 * (114 / 76 - v.g)) * Math.max(0, Math.min(1, (fr - 170) / 24));
      let h = parlante(K) + K.r(52, 30, 240, 76, 'fc', 6) + aire(K, 56, 284, 38, 98, 76, 0.7, v.g, fr) + VV.persona(314, 76);
      h += K.f(v.a, K.t(170, 18, 'juntas: apretado · separadas: suelto', 's tm'));
      h += K.f(v.c, K.l(xm, 34, xm, 102, 'lf gr') + K.t(170, 128, 'cada parte del aire solo va y viene', 's tf'));
      h += K.f(v.d, K.t(170, 150, 'avanza unos 340 m en cada segundo', 's ta'));
      return h + K.f(v.e, K.t(170, 172, 'sin aire (vacío): no hay sonido', 's tg'));
    };
    // Tono y volumen, cada uno con su par de tiras de aire.
    const tono = (v, K) => {
      const tira = (x, y, lam, mod, rot, f) => K.r(x - 4, y - 4, 148, 42, 'fc d', 6) + K.f(f, K.r(x - 4, y - 4, 148, 42, 'fc', 6) + aire(K, x, x + 140, y, y + 34, lam, mod) + K.t(x + 70, y + 54, rot, 's'));
      let h = K.t(170, 16, 'el tono es la frecuencia', 's tg') + K.t(170, 104, 'el volumen es la amplitud', 's to');
      h += tira(20, 28, 78, 0.6, 'grave: 110 Hz', v.a) + tira(180, 28, 26, 0.6, 'agudo: 880 Hz', v.b);
      h += tira(20, 116, 39, 0.2, 'suave: poca amplitud', v.c) + tira(180, 116, 39, 0.85, 'fuerte: mucha amplitud', v.d);
      return h + K.f(v.e, K.t(170, 196, 'en el mismo aire, todos: 340 m/s', 's ta')) + K.f(v.h, K.t(170, 216, 'oímos de 20 a 20 000 Hz', 's tm'));
    };
    // Un timbre y un bombillo en un frasco al que se le saca el aire. v.aire va de 100 a 0.
    const medios = (v, K) => {
      const q = v.aire / 100;
      let h = K.l(92, 152, 248, 152, 'gr') + K.r(112, 28, 116, 124, 'fc', 34) + VV.particulas(122, 40, 96, 104, R(26 * q), { r: 3, a: 10 });
      h += K.c(150, 104, 15, 'fg') + K.l(150, 119, 150, 150, 'lm') + `<g class="xv-vibra">${K.c(169, 96, 4, 'fz')}</g>`;
      h += K.c(196, 92, 11, 'fG') + K.r(191, 102, 10, 9, 'fz', 2) + K.l(196, 111, 196, 150, 'lm');
      h += K.f(v.s * q, [16, 28, 40].map(r => K.arc(104, 100, r, 150, 210, 'la')).join(''));
      h += VV.persona(40, 100, q > 0.05 ? 'lo oye' : 'silencio') + K.f(v.l, VV.flecha(232, 94, 274, 98, 'lg')) + VV.persona(300, 100, 've la luz');
      h += K.f(v.c, K.t(170, 18, 'luz, radio, microondas, rayos X', 's tg'));
      h += K.f(v.a, K.t(170, 178, 'mecánica: necesita un medio', 's ta'));
      h += K.f(v.b, K.t(170, 198, 'electromagnética: cruza el vacío', 's tg'));
      return h + K.f(v.d, K.t(170, 218, 'en el vacío: 300 000 km por segundo', 's tm'));
    };
    // El rayo y el trueno.
    const nube = (K, x) => K.c(x - 14, 36, 12, 'fz') + K.c(x + 2, 28, 13, 'fz') + K.c(x + 16, 38, 12, 'fz') + K.pl([[x + 4, 48], [x - 6, 76], [x + 8, 76], [x - 2, 110]], 'lg gr');
    const trueno = (v, K) => {
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, 280);
      h += K.f(v.l, VV.flecha(258, 60, 60, 80, 'lg') + K.t(14, 22, 'la luz llega casi al instante', 's tg', 'start'));
      for (let r = 30; r <= 230 * v.s + 0.01; r += 28) h += K.arc(280, 92, r, 172, 184, 'la');
      h += K.f(v.s, K.t(170, 136, `trueno: ${R(v.t)} s después`, 'ta'));
      h += K.f(v.a, K.t(170, 158, 'cada segundo avanza 340 m', 's'));
      h += K.f(v.b, K.t(170, 180, '340 × 4 = 1 360 m', 'tg'));
      return h + K.f(v.c, K.t(170, 202, 'casi 1.4 km', 's to'));
    };
    const tormenta = (v, K) => {
      const X = m => 40 + m * 280 / 3400, xr = X(2040), rec = 340 * v.t, xf = Math.max(14, xr - rec * 280 / 3400);
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, xr) + VV.flecha(xr - 8, 84, xf, 84, 'la gr');
      h += K.cota(40, 124, xr, 124, '2 040 m') + K.t(326, 141, `340 × ${R(v.t)} = ${mil(rec)} m`, 's ta', 'end');
      return h + K.t(14, 20, rec < 2040 ? 'el trueno aún no llega' : rec > 2040 ? 'ya pasó de largo' : 'llega justo ahora', 's', 'start');
    };
    // Tres ideas equivocadas, cada una frente a lo que pasa.
    const errores = frente([
      [(K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 21.5, y + 14, 5, 'fn d') + VV.flecha(x + 32, y + 10, x + 102, y + 10, 'lf') + K.c(x + 113.5, y + 14, 5, 'fF'), 'el corcho viaja',
        (K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 67.5, y + 14, 5, 'fG') + K.ar(x + 88, y + 30, x + 88, y + 6, 'lo') + K.ar(x + 88, y + 10, x + 88, y + 34, 'lo'), 'sube, baja y se queda'],
      [(K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lf') + VV.onda(x + 20, y + 32, 70, 5, 35, 0, 'lm'), 'el agudo llega antes',
        (K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lo') + VV.onda(x + 20, y + 32, 118, 5, 35, 0, 'lo'), 'llegan a la vez'],
      [(K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + [20, 38, 56, 74, 92].map(r => K.arc(x + 22, y + 22, r, -20, 20, 'lf')).join('') + K.c(x + 136, y + 22, 6, 'fz'), 'se oye en el espacio',
        (K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + VV.flecha(x + 36, y + 22, x + 124, y + 22, 'lg') + K.c(x + 136, y + 22, 6, 'fz'), 'solo llega la luz'],
    ]);

    xpDetalla('icf-cn-ondas-1', {
      luego: {
        'Viaja la energía': [['Paso a paso: atravesada o hacia adelante',
          xpMira('dibujo', 'El medio puede vibrar de **dos maneras** mientras la onda avanza. Compara una **cuerda** con un **resorte**.', { dib: lados, v: { g: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Toda onda avanza, pero las partes del medio pueden moverse de dos maneras.', {}],
            ['En una cuerda, la onda avanza hacia el poste y cada trozo sube y baja.', { a: 1, g: 0.5 }],
            ['El trozo vibra atravesado al avance: es una onda transversal.', { c: 1, g: 1 }],
            ['En un resorte largo, empujas y jalas una punta: viajan zonas apretadas.', { b: 1, g: 1.5 }],
            ['Cada vuelta va y viene en la misma dirección en que avanza la onda.', { d: 1, g: 2 }],
            ['Esa es una onda longitudinal. El sonido es de esta clase.', { e: 1, g: 2.5 }],
          ], 'Transversal: el medio vibra atravesado al avance. Longitudinal: vibra en la misma dirección del avance.'),
          xpHaz('hoja', 'Pon al margen cómo vibra el medio en cada onda.', { modo: 'margen', rotulos: ['transversal', 'longitudinal'], meta: [0, 1, 0, 1], paras: [['La cuerda de una guitarra que tiembla de lado a lado'], ['Un resorte de juguete al que le empujan una punta'], ['«La ola» del estadio: la gente se para y se sienta'], ['El sonido de un tambor que viaja por el aire']], pista: 'Compara hacia dónde se mueve cada parte con la dirección en que avanza la onda.' }, 'De lado frente al avance: transversal. En la misma dirección del avance: longitudinal.')],
        ['Paso a paso: cresta, valle y la letra λ',
          xpMira('dibujo', 'Para medir una onda primero hay que **nombrar sus partes**. Aquí aparece una letra nueva: **λ**.', { dib: partes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
            ['Congela una onda, como en una foto, para ponerle nombre a sus partes.', {}],
            ['La línea del medio es donde estaría la cuerda quieta: el equilibrio.', { a: 1 }],
            ['El punto más alto es la cresta y el más bajo, el valle.', { b: 1 }],
            ['La amplitud va del equilibrio a la cresta. No es de valle a cresta.', { c: 1 }],
            ['La longitud de onda es la distancia entre dos crestas seguidas.', { d: 1 }],
            ['Se escribe con la letra griega lambda, λ, y se mide en metros.', { e: 1 }],
          ], 'Amplitud: del equilibrio a la cresta. Longitud de onda, λ: de una cresta a la siguiente.'),
          xpHaz('dibujo', 'Una marca está en una cresta. Arrastra la **otra marca** hasta que entre las dos haya **una longitud de onda**.', { dib: marca, v: { d: 2.5 }, metas: { d: 4 }, alto: 226,
            manijas: [{ k: 'd', min: 1.5, max: 8, paso: 0.5, et: 'marca de la derecha (m)' }], pista: 'Busca el siguiente punto que esté igual de alto que el primero.' }, 'De la cresta en 1 m a la cresta siguiente, en 4 m: $\\lambda = 3$ m.')]],
        'Medir una onda': [['Paso a paso: contar vibraciones',
          xpMira('dibujo', '**Frecuencia** y **periodo** salen de contar vibraciones y mirar el reloj. Mira un corcho en el agua.', { dib: cuenta, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 236 }, [
            ['Una vibración completa es subir, bajar y volver al punto de partida.', { n: 1 }],
            ['Este corcho hizo 8 vibraciones completas mientras pasaban 2 segundos.', { n: 8, a: 1 }],
            ['La frecuencia reparte: cuántas vibraciones tocan en cada segundo.', { b: 1 }, '$8 \\div 2 = 4$'],
            ['Su unidad es el hercio, Hz: 4 Hz son 4 vibraciones cada segundo.', { e: 1 }],
            ['El periodo es al revés: cuánto tiempo tarda una sola vibración.', { c: 1 }, '$1 \\div 4 = 0.25$'],
            ['Son inversos: si la frecuencia sube, el periodo baja.', { d: 1 }],
          ], 'Frecuencia = vibraciones ÷ segundos, en hercios (Hz). Periodo = 1 ÷ frecuencia, en segundos.'),
          xpHaz('casillas', 'Un colibrí bate las alas **200 veces** en **4 s**.', { filas: [{ tex: 'frecuencia del aleteo', r: '50 Hz' }, { tex: 'periodo: lo que tarda un aleteo', r: '0.02 s' }], fichas: ['50 Hz', '0.02 s', '800 Hz', '0.5 s', '4 Hz'], pista: 'Reparte los aleteos entre los segundos; el periodo es 1 entre ese resultado.' }, '$200 \\div 4 = 50$ Hz y $1 \\div 50 = 0.02$ s.')],
        ['Paso a paso: la cuenta de la rapidez',
          xpMira('dibujo', 'La fórmula **v = λ · f** no se memoriza a ciegas: sale de **poner ondas en fila**.', { dib: fila, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['Cada vez que la mano vibra una vez, sale una onda completa.', { n: 1 }],
            ['Esa onda mide una longitud de onda: aquí λ vale 4 metros.', { a: 1 }],
            ['La mano vibra 3 veces por segundo: en un segundo salen 3 ondas.', { n: 3, b: 1 }],
            ['Puestas en fila, la primera ya va en 12 metros: 3 veces 4.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Recorrió 12 metros en un segundo: su rapidez es 12 m/s.', { d: 1 }, '$v = \\lambda \\cdot f$'],
            ['Al revés: la longitud es la rapidez dividida entre la frecuencia.', { e: 1 }, '$\\lambda = v \\div f$'],
          ], 'En un segundo salen f ondas de largo λ: rapidez = λ × f. Para la longitud, rapidez ÷ frecuencia.'),
          simHaz('onda', 'Esta onda viaja a 8 m/s. Mueve la **frecuencia** hasta que cada onda mida **1 m**.', { v: { f: 2, A: 2 }, mueve: ['f'], hasta: c => c.lam === 1, sol: { f: 8 } }, 'Para que $\\lambda \\cdot f$ dé 8 con $\\lambda = 1$ m, hacen falta 8 ondas por segundo.')]],
        'La rapidez': [['El sonido: aire que se aprieta',
          xpMira('dibujo', 'El **sonido** también es una onda, pero no se ve. Mira qué le hace un parlante al **aire**.', { dib: sonido, v: { fr: 0, g: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
            ['Un parlante vibra: su cono empuja el aire de adelante y luego lo suelta.', { fr: 0.2, g: 0.25 }],
            ['El aire empujado queda apretado y empuja al aire que sigue.', { fr: 0.55, g: 1, a: 1 }],
            ['Así viajan zonas apretadas y zonas sueltas: eso es el sonido.', { fr: 1, g: 2 }],
            ['El aire no viaja hasta tu oído: cada parte solo va y viene.', { g: 2.5, c: 1 }],
            ['En el aire avanza unos 340 metros cada segundo: más de tres canchas de fútbol.', { g: 3, d: 1 }],
            ['Sin aire no hay qué apretar: en el vacío el sonido no viaja.', { g: 3.5, e: 1 }],
          ], 'El sonido: zonas de aire apretado y suelto que viajan a unos 340 m/s. Sin un medio no hay sonido.'),
          simHaz('ondas-sonido', 'Sube la **frecuencia** del parlante hasta que de un apretón al siguiente haya **0.5 m**.', { v: { f: 170, A: 2 }, mueve: ['f'], hasta: c => c.lam === 0.5, sol: { f: 680 },
            predice: { q: 'Si el parlante vibra más veces por segundo, los apretones de aire quedan…', ops: ['más juntos', 'más separados', 'igual'], bien: 0, porque: 'El aire lleva todos los sonidos a 340 m/s: más apretones por segundo van más juntos.' } }, 'En el mismo aire, más frecuencia da menos longitud de onda: $340 \\div 680 = 0.5$ m.')],
        ['Agudo o fuerte: tono y volumen',
          xpMira('dibujo', 'Subir el **volumen** y cantar más **agudo** no son lo mismo. Cada uno cambia una medida distinta de la onda.', { dib: tono, v: { a: 0, b: 0, c: 0, d: 0, e: 0, h: 0 }, alto: 226 }, [
            ['Dos cosas distintas cambian en un sonido: el tono y el volumen.', {}],
            ['Un bajo vibra pocas veces por segundo: suena grave.', { a: 1 }],
            ['Un pito vibra muchas veces por segundo: suena agudo. El tono es la frecuencia.', { b: 1 }],
            ['Si tocas suave, el aire se aprieta poco: la amplitud es pequeña.', { c: 1 }],
            ['Si tocas fuerte, se aprieta mucho. El volumen es la amplitud.', { d: 1 }],
            ['Grave o agudo, suave o fuerte: en el mismo aire todos viajan igual de rápido.', { e: 1 }],
            ['El oído humano capta de unos 20 a 20 000 Hz; más arriba es ultrasonido.', { h: 1 }],
          ], 'Tono (grave o agudo): frecuencia. Volumen (suave o fuerte): amplitud. La rapidez no depende de ellos.'),
          simHaz('ondas-sonido', 'Este pito suena agudo y suave. Déjalo lo **más grave** y lo **más fuerte** que permitan los mandos.', { v: { f: 680, A: 1 }, hasta: (c, v) => v.f === 170 && v.A === 4, sol: { f: 170, A: 4 } }, 'Grave: menos frecuencia. Fuerte: más amplitud. Son dos mandos que no dependen uno del otro.')],
        ['Con medio o sin medio',
          xpMira('dibujo', 'Hay ondas que **necesitan un medio** y ondas que **no**. Un timbre y un bombillo en un frasco lo muestran.', { dib: medios, v: { aire: 100, s: 0, l: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
            ['Dentro de un frasco con aire hay un timbre que suena y un bombillo encendido.', { s: 1, l: 1 }],
            ['El sonido necesita un medio que vibre: aire, agua, una pared. Es una onda mecánica.', { a: 1 }],
            ['Una bomba saca el aire del frasco: poco a poco el timbre deja de oírse.', { aire: 40 }],
            ['Sin aire, adentro queda vacío: el timbre sigue golpeando, pero no se oye.', { aire: 0 }],
            ['El bombillo se sigue viendo: la luz no necesita ningún medio.', { b: 1 }],
            ['La luz es una onda electromagnética, como la radio y los rayos X.', { c: 1 }],
            ['En el vacío, toda la luz va a unos 300 000 km cada segundo, sea del color que sea.', { d: 1 }],
          ], 'Mecánicas (sonido, olas, temblores): necesitan medio. Electromagnéticas (luz, radio): cruzan el vacío.'),
          xpHaz('dibujo', 'Saca el **aire** del frasco hasta que el timbre **ya no se oiga**. Fíjate en qué pasa con la luz.', { dib: medios, v: { aire: 100, s: 1, l: 1, a: 0, b: 0, c: 0, d: 0 }, metas: { aire: 0 }, alto: 226,
            manijas: [{ k: 'aire', min: 0, max: 100, paso: 25, et: 'aire que queda en el frasco (%)' }], pista: 'El sonido necesita algo que vibre entre el timbre y tu oído.' }, 'Sin aire el sonido no pasa, pero la luz del bombillo sigue llegando: no necesita medio.')]],
        'Más difícil: cuando la onda cambia de medio': [['Paso a paso: del trueno a la distancia',
          xpMira('dibujo', 'Se ve el **rayo** y un rato después suena el **trueno**. Con ese tiempo se saca **a qué distancia** cayó.', { dib: trueno, v: { l: 0, s: 0, t: 0, a: 0, b: 0, c: 0 }, alto: 212 }, [
            ['En una tormenta, el rayo produce luz y sonido en el mismo instante.', {}],
            ['La luz viaja tan rápido que te llega casi de inmediato: ves el destello.', { l: 1 }],
            ['El sonido va mucho más lento: el trueno viene en camino mientras cuentas.', { s: 0.5, t: 2 }],
            ['Llega a los 4 segundos. Cada segundo, el sonido avanzó 340 metros.', { s: 1, t: 4, a: 1 }],
            ['Multiplica la rapidez por el tiempo: 340 por 4 son 1 360 metros.', { b: 1 }, '$340 \\times 4 = 1\\,360$'],
            ['Mil metros hacen un kilómetro: el rayo cayó a casi 1.4 km.', { c: 1 }, '$1\\,360 \\div 1\\,000 = 1.36$'],
          ], 'Distancia del rayo = 340 m/s × los segundos que tarda el trueno. Entre 1 000 para pasar a km.'),
          xpHaz('dibujo', 'Otro rayo cayó a **2 040 m**. Pon cuántos **segundos** tarda en llegarte su trueno.', { dib: tormenta, v: { t: 2 }, metas: { t: 6 }, alto: 200,
            manijas: [{ k: 't', min: 1, max: 10, paso: 1, et: 'segundos entre el rayo y el trueno' }], pista: 'Busca cuántas veces caben 340 m en esa distancia.' }, '$2\\,040 \\div 340 = 6$ s.')],
        ['Errores sobre las ondas',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes, cada una frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una creencia y, al lado, lo que ocurre en realidad.', {}],
            ['Se cree que la ola arrastra al corcho hasta la orilla, como una banda que lo lleva.', { f1: 1 }],
            ['En realidad el corcho sube, baja y se queda. Lo que viaja es la energía.', { g1: 1 }],
            ['Se cree que un sonido agudo viaja más rápido que uno grave.', { f2: 1 }],
            ['En el mismo aire todos van a 340 m/s: la rapidez la pone el medio.', { g2: 1 }],
            ['En las películas, las naves explotan con estruendo en el espacio.', { f3: 1 }],
            ['En el vacío no hay medio que vibre: se vería la luz, pero no se oiría nada.', { g3: 1 }],
          ], 'Viaja la energía, no la materia; la rapidez la pone el medio; sin medio no hay sonido, pero sí luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En una cuerda, la cinta amarrada en la mitad viaja hasta el poste con la onda'], ['Un trueno grave y un pito agudo recorren 340 m de aire en el mismo tiempo'], ['Si gritas más fuerte, tu voz llega antes al otro lado de la cancha'], ['Un astronauta ve la explosión de un cohete lejano, pero no la oye']], pista: 'Revisa en cada una qué es lo que viaja y quién decide la rapidez.' }, 'La rapidez la pone el aire, no el tono ni el volumen; y sin medio no hay sonido, pero sí luz.')]],
      },
      practica: {
        'Medir una onda': ['ondas-mide-cuerda'],
        'Paso a paso: contar vibraciones': ['ondas-destello-corcho'],
        'Paso a paso: la cuenta de la rapidez': ['ondas-cresta-orilla'],
        'Agudo o fuerte: tono y volumen': ['ondas-pito-pantalla'],
        'Más difícil: cuando la onda cambia de medio': ['ondas-dos-cuerdas'],
        'Paso a paso: del trueno a la distancia': ['completa-solucion'],
        'Errores sobre las ondas': ['caza-error'],
      },
      cierre: 'Una onda lleva energía, no materia. El medio pone la rapidez, $v = \\lambda f$; el tono es frecuencia y el volumen, amplitud.',
    });
  }

  // ====================================================================================== 2 · reflexión y refracción
  {
    // El rayo y el ángulo con la mesa. Con v.q se marca lo que falta para la perpendicular; con v.m no se rotula el rayo.
    const rayos = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 180 - v.g);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'mesa', 's tm', 'end');
      h += K.f(v.p, K.l(170, 150, 170, 30, 'lm d') + K.t(178, 24, 'perpendicular: 90°', 's tm', 'start'));
      h += K.f(v.q, K.ang(O, P, [170, 30], 60, '?', 'fa', 'ta'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 38, `${R(v.g)}°`, 'fg', 'tg'));
      h += K.f(v.r, VV.flecha(P[0], P[1], 170, 150, 'la gr') + (v.m ? '' : K.c(P[0], P[1], 7, 'fG') + K.t(P[0] - 12, P[1] - 12, 'rayo', 's', 'end')));
      return h + K.f(v.e, K.t(170, 190, 'de la mesa a la perpendicular: 90°', 's ta'));
    };
    // Tres destinos de la luz: pasar, rebotar o quedarse.
    const destinos = (v, K) => {
      const llega = cx => VV.flecha(cx - 34, 40, cx - 3, 93, 'la gr');
      let h = K.f(v.d, K.t(170, 20, 'absorber: quedarse con la energía', 's tf'));
      h += K.f(v.a, llega(60) + K.r(20, 96, 80, 10, 'fa', 2) + VV.flecha(63, 109, 86, 150, 'la gr') + VV.flecha(63, 93, 94, 40, v.a > 1.5 ? 'lg gr' : 'lm') + K.t(60, 172, 'vidrio', '') + K.t(60, 190, 'casi toda pasa', 's tm'));
      h += K.f(v.b, llega(170) + K.r(130, 96, 80, 10, 'fz', 2) + VV.flecha(173, 93, 204, 40, 'la gr') + K.t(170, 172, 'espejo', '') + K.t(170, 190, 'casi toda rebota', 's tm'));
      h += K.f(v.c, llega(280) + K.c(280, 101, 17, 'ff sn') + K.r(240, 96, 80, 10, 'fk', 2) + K.t(280, 172, 'tela negra', '') + K.t(280, 190, 'se absorbe', 's tm'));
      return h + K.f(v.e, K.t(170, 212, 'casi siempre: un poco de cada una', 's ta'));
    };
    // Del ángulo con el espejo al ángulo con la normal.
    const normal = (v, K) => {
      const O = [170, 150], e = v.e, P = K.at(170, 150, 105, 180 - e), Q = K.at(170, 150, 105, e), N = [170, 36];
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end');
      h += K.f(v.n, K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 40, `${R(e)}°`, 'fg', 'tg'));
      h += K.f(v.b, K.ang(O, P, N, 56, `${R(90 - e)}°`, 'fa', 'ta'));
      h += K.f(v.s, K.ang(O, Q, N, 56, `${R(90 - e)}°`, 'fo', 'to') + VV.flecha(170, 150, Q[0], Q[1], 'lo gr'));
      h += VV.flecha(P[0], P[1], 170, 150, 'la gr');
      return h + K.f(v.t, K.t(170, 190, 'con el espejo + con la normal = 90°', 's ta'));
    };
    // Un brazo que se abre desde la normal hasta quedar encima del rayo.
    const brazo = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 160), B = K.at(170, 150, 96, 90 + v.n);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end') + K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm');
      h += K.ang(O, P, [30, 150], 62, '20°', 'fg', 'tg') + K.sec(170, 150, 40, 90, 90 + v.n, 'fa') + K.l(170, 150, B[0], B[1], 'lf');
      return h + VV.flecha(P[0], P[1], 170, 150, 'la gr') + K.t(326, 96, `desde la normal: ${R(v.n)}°`, 's ta', 'end');
    };
    // Ruedas que pasan del pavimento a la arena: la que entra primero se frena y el eje gira.
    const frena = (v, K) => {
      const g1 = 45 * Math.PI / 180, g2 = 28 * Math.PI / 180, s = v.s;
      const A = [150 - 100 * Math.sin(g1), 100 - 100 * Math.cos(g1)], B = [150 + 100 * Math.sin(g2), 100 + 100 * Math.cos(g2)];
      const C = s <= 1 ? [K.lerp(A[0], 150, s), K.lerp(A[1], 100, s)] : [K.lerp(150, B[0], s - 1), K.lerp(100, B[1], s - 1)];
      const th = g1 + (g2 - g1) * Math.max(0, Math.min(1, (s - 0.85) / 0.3)), ex = 17 * Math.cos(th), ey = -17 * Math.sin(th);
      let h = K.r(14, 100, 312, 100, 'fa sn', 0) + K.l(14, 100, 326, 100) + K.t(326, 22, 'pavimento: rápido', 's tm', 'end') + K.t(326, 192, 'arena: lento', 's tm', 'end');
      h += K.f(v.n, K.l(150, 16, 150, 196, 'lm d') + K.t(156, 44, 'normal', 's tm', 'start'));
      h += K.f(v.r, K.pl([A, [150, 100], B], 'lg gr'));
      h += K.f(s > 0.01 ? 1 : 0, K.l(C[0] - ex, C[1] - ey, C[0] + ex, C[1] + ey, 'gr') + K.c(C[0] - ex, C[1] - ey, 6, 'fz') + K.c(C[0] + ex, C[1] + ey, 6, 'fz'));
      h += K.f(v.a, K.t(326, 90, 'aire: 300 000 km/s', 's ta', 'end') + K.t(326, 118, 'agua: 225 000 km/s', 's ta', 'end'));
      return h + K.f(v.e, K.t(14, 192, 'de frente: no se quiebra', 's tg', 'start'));
    };
    // La moneda en la taza. La línea de mirada roza el borde (50° con la vertical) y, con agua hasta h, se quiebra en la
    // superficie (ley de Snell con 1.33): xb es el punto del fondo que el ojo alcanza a ver. La moneda va de 128 a 148.
    const T50 = Math.tan(50 * Math.PI / 180), TW = Math.tan(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33));
    const xb = h => 230 - (100 - h) * T50 - h * TW;
    const moneda = (v, K) => {
      const a = v.h, ys = 170 - a, xs = 230 - (100 - a) * T50, b = xb(a);
      let h = K.r(110, ys, 120, a, 'fa sn', 0) + K.pl([[110, 62], [110, 170], [230, 170], [230, 70]], 'gr') + K.r(128, 164, 20, 6, 'fG', 2);
      h += K.c(288, 22, 7, 'fz') + K.c(285.5, 24, 2.5, 'fk') + K.t(326, 46, 'ojo', 's tm', 'end');
      h += K.f(v.r, K.pl([[283, 26], [230, 70], [xs, ys], [b, 170]], 'la'));
      h += K.f(v.b, K.l(140, 164, 230, 78, 'lf') + K.t(14, 22, 'recta: choca con la pared', 's tf', 'start'));
      h += K.f(v.n, K.l(xs, ys - 28, xs, ys + 34, 'lm d') + K.t(xs - 6, ys - 18, 'normal', 's tm', 'end'));
      h += K.f(v.g, K.l(xs, ys, 138, ys + (xs - 138) / T50, 'lm d') + K.r(128, ys + (xs - 138) / T50 - 3, 20, 6, 'fn d', 2));
      h += K.f(v.m, K.t(100, 150, 'se ve aquí', 's tg', 'end') + K.t(100, 174, 'está aquí', 's tm', 'end'));
      h += K.f(v.k, K.t(14, 22, b >= 148 ? 'ya la ve entera' : b >= 128 ? 'ya ve un pedazo' : 'el borde la tapa', 's', 'start'));
      return h + K.f(v.e, K.t(170, 200, 'parece menos honda de lo que es', 's ta'));
    };
    // Un prisma separa la luz blanca.
    const prisma = (v, K) => {
      let h = K.p([[150, 40], [100, 140], [200, 140]], 'fc') + K.f(v.w, K.l(20, 112, 125, 90, 'gr'));
      h += K.f(v.p, K.l(125, 90, 175, 90, 'lm'));
      [['lf', 96, 'rojo', 'tf'], ['lo', 116, 'verde', 'to'], ['la', 136, 'azul', 'ta']].forEach(([l, y, s, t]) => { h += K.f(v.c, K.l(175, 90, 288, K.lerp(104, y, Math.min(1, v.c)), `${l} gr`) + K.t(294, y + 4, s, `s ${t}`, 'start')); });
      h += K.f(v.o, K.t(170, 22, 'rojo: se dobla menos · azul: más', 's tm'));
      h += K.f(v.a, K.t(170, 180, 'cada color se dobla distinto', 's ta'));
      h += K.f(v.b, K.c(52, 158, 9, 'fa') + K.t(170, 200, 'una gota de lluvia: prisma diminuto', 's tg'));
      return h + K.f(v.g, K.arc(52, 168, 40, 20, 160, 'lf') + K.arc(52, 168, 34, 20, 160, 'lo') + K.arc(52, 168, 28, 20, 160, 'la'));
    };
    // Un barco mide el fondo con un eco.
    const sonar = (v, K) => {
      const ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = K.r(14, 44, 312, 110, 'fa sn', 0) + K.p([[56, 30], [132, 30], [120, 44], [66, 44]], 'fz') + K.l(94, 30, 94, 12, 'lm') + K.pl(Array.from({ length: 40 }, (_, i) => [14 + i * 8, 154 + (i % 2) * 5]), 'lm');
      h += VV.flecha(84, 48, 84, 48 + 100 * ida, 'la') + VV.flecha(104, 148, 104, 148 - 100 * vue, 'lg');
      h += K.f(v.a, K.t(232, 72, 'recorrido: 1 500 × 1.2', 's')) + K.f(v.b, K.t(232, 92, '= 1 800 m, ida y vuelta', 's tg'));
      h += K.f(v.c, K.t(232, 116, 'profundidad: 1 800 ÷ 2', 's')) + K.f(v.d, K.t(232, 138, '= 900 m', 'to'));
      h += K.f(v.e, K.t(170, 182, 'en el agua: 1 500 m/s, no 340', 's ta'));
      return h + K.f(v.f, K.t(170, 204, 'así trabajan el sonar y la ecografía', 's tm'));
    };
    // Tres errores, cada uno frente a lo que pasa.
    const espejito = (K, x, y, g, cls) => K.l(x + 20, y + 40, x + 138, y + 40, 'gr') + K.l(x + 79, y + 40, x + 79, y + 4, 'lm d') + K.l(...K.at(x + 79, y + 40, 36, 150), x + 79, y + 40, 'la') + K.ar(x + 79, y + 40, ...K.at(x + 79, y + 40, 36, g), cls);
    const pared = (K, x, y) => K.c(x + 18, y + 24, 6, 'fz') + K.r(x + 134, y + 6, 8, 36, 'fz', 2);
    const vaso = (K, x, y) => K.r(x + 56, y + 20, 46, 22, 'fa sn', 0) + K.pl([[x + 56, y + 6], [x + 56, y + 42], [x + 102, y + 42], [x + 102, y + 6]], '');
    const errores = frente([
      [(K, x, y) => espejito(K, x, y, 60, 'lf'), '«sale a 30°»', (K, x, y) => espejito(K, x, y, 30, 'lo'), 'sale a 60° de la normal'],
      [(K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 24, x + 130, y + 24, 'lf'), '340 × 4 = 1 360 m',
        (K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 16, x + 130, y + 16, 'lo') + VV.flecha(x + 130, y + 32, x + 28, y + 32, 'lo'), 'la mitad: 680 m'],
      [(K, x, y) => vaso(K, x, y) + K.pl([[x + 98, y + 2], [x + 86, y + 20], [x + 64, y + 40]], 'lf gr'), 'el pitillo se dobla',
        (K, x, y) => vaso(K, x, y) + K.l(x + 92, y + 2, x + 66, y + 40, 'lo gr') + K.pl([[x + 68, y + 38], [x + 96, y + 20], [x + 140, y + 8]], 'lg') + K.c(x + 146, y + 7, 4, 'fz'), 'se dobla la luz'],
    ]);

    xpDetalla('icf-cn-ondas-2', {
      antes: [
        ['Desde cero: rayos y ángulos',
          xpMira('dibujo', 'Para seguir a la luz hacen falta dos ideas de dibujo: el **rayo** y el **ángulo**, que se mide en **grados**.', { dib: rayos, v: { g: 30, r: 0, a: 0, p: 0, e: 0, q: 0, m: 0 }, alto: 200 }, [
            ['En la lección pasada viste que la luz es una onda que cruza hasta el vacío.', {}],
            ['Su camino se dibuja con una línea recta con flecha, llamada rayo.', { r: 1 }],
            ['Un ángulo mide la abertura entre dos líneas. Se cuenta en grados.', { a: 1 }],
            ['Si el rayo se levanta, el ángulo con la mesa crece: de 30° a 60°.', { g: 60 }],
            ['A 90° el rayo cae derecho, como la esquina de una hoja: es perpendicular.', { g: 90, p: 1 }],
            ['De la mesa a la perpendicular siempre hay 90°: recuérdalo para lo que viene.', { e: 1 }],
          ], 'Rayo: el camino recto de la luz. Ángulo: abertura en grados. Perpendicular: forma 90°.'),
          xpHaz('dibujo', 'Arrastra la punta del **rayo** hasta que le falten **20°** para quedar perpendicular a la mesa.', { dib: (v, K) => rayos({ g: v.g, r: 1, a: 1, p: 1, e: 0, q: 1, m: 1 }, K), v: { g: 30 }, metas: { g: 70 }, alto: 200,
            manijas: [{ k: 'g', min: 10, max: 90, paso: 10, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 112, 180 - v.g), de: (x, y) => Math.atan2(150 - y, 170 - x) * 180 / Math.PI }], pista: 'Perpendicular es 90°. Réstale lo que le falta.' }, '$90 - 20 = 70°$ con la mesa.')],
      ],
      luego: {
        'Desde cero: la luz cambia de camino': [['Tres destinos: rebotar, pasar o quedarse',
          xpMira('dibujo', 'Antes de los ángulos: al llegar a un material, una onda puede **rebotar**, **pasar** o ser **absorbida**.', { dib: destinos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Cuando la luz, o el sonido, llega a una superficie puede tener tres destinos.', {}],
            ['En un vidrio limpio casi toda pasa al otro lado; una parte pequeña rebota.', { a: 1 }],
            ['Por eso de noche te ves en la ventana: es esa parte pequeña que rebota.', { a: 2 }],
            ['En un espejo casi toda rebota: eso es reflejar.', { b: 1 }],
            ['Una tela negra se queda con casi toda la luz: la absorbe y se calienta.', { c: 1 }],
            ['Absorber es quedarse con la energía de la onda. Las cortinas absorben el sonido.', { d: 1 }],
            ['Casi siempre pasan las tres cosas a la vez, en distinta cantidad.', { e: 1 }],
          ], 'Reflejar: rebota. Transmitir: pasa. Absorber: se queda y calienta. Suelen ocurrir las tres a la vez.'),
          xpHaz('hoja', 'Pon al margen a dónde va a parar **casi toda** la onda en cada caso.', { modo: 'margen', rotulos: ['rebota', 'pasa', 'se absorbe'], meta: [0, 2, 1, 2], paras: [['Te miras en una cuchara brillante'], ['Una camiseta oscura se calienta mucho al sol'], ['Ves la calle a través de la ventana del bus'], ['En un cuarto con alfombra y cojines casi no retumba la voz']], pista: 'Pregunta si la onda vuelve, sigue al otro lado o se queda en el material.' }, 'Cuchara: rebota. Ventana: pasa. Camiseta y alfombra: absorben.')],
        ['Paso a paso: del espejo a la normal',
          xpMira('dibujo', 'En los problemas, el ángulo a veces se da **con el espejo** y a veces **con la normal**. Aprende a pasar de uno a otro.', { dib: normal, v: { e: 40, a: 0, n: 0, b: 0, s: 0, t: 0 }, alto: 200 }, [
            ['Un rayo llega a un espejo. Hay dos maneras de medir qué tan inclinado viene.', {}],
            ['Una es el ángulo con el espejo: aquí, 40°.', { a: 1 }],
            ['La normal es una línea imaginaria perpendicular al espejo: forma 90° con él.', { n: 1 }],
            ['El otro ángulo va del rayo a la normal. Entre los dos completan esos 90°.', { b: 1 }, '$90 - 40 = 50$'],
            ['La ley de la reflexión usa siempre el de la normal: sale a 50° de ella.', { s: 1 }],
            ['Si te dan el ángulo con el espejo, primero réstalo de 90°.', { t: 1 }],
            ['Más acostado sobre el espejo: menos con el espejo y más con la normal.', { e: 30 }],
          ], 'Ángulo con la normal = 90° − ángulo con el espejo. La reflexión se mide desde la normal.'),
          xpHaz('dibujo', 'El rayo forma **20° con el espejo**. Abre el **brazo** desde la normal hasta dejarlo encima del rayo.', { dib: brazo, v: { n: 25 }, metas: { n: 70 }, alto: 200,
            manijas: [{ k: 'n', min: 0, max: 90, paso: 5, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 96, 90 + v.n), de: (x, y) => Math.atan2(170 - x, 150 - y) * 180 / Math.PI }], pista: 'Entre el espejo y la normal hay 90°: quítale lo que ya ocupa el rayo.' }, '$90 - 20 = 70°$ con la normal.')]],
        'El eco': [['Paso a paso: lanzar un eco',
          simMira('ondas-eco', 'Ahora **lanza tú el eco**. El sonido hace dos viajes: uno de **ida** y otro de **vuelta**.', { d: 425, p: 0 }, [
            ['Lanzas un grito frente a un cerro que está a 425 metros.', {}],
            ['El sonido viaja hasta el cerro: es la ida, 425 metros.', { p: 0.5 }],
            ['Rebota y regresa: es la vuelta, otros 425. Lo que oyes es el eco.', { p: 1 }],
            ['En total recorrió 850 metros. A 340 m/s tarda 2.5 segundos.', {}, '$850 \\div 340 = 2.5$'],
            ['Si el cerro estuviera más cerca, el eco volvería más pronto.', { d: 170 }],
            ['Al revés: con el tiempo sacas el recorrido, y la distancia es la mitad.', { d: 425 }],
          ], 'Tiempo del eco = (2 × distancia) ÷ rapidez. Distancia = (rapidez × tiempo) ÷ 2.'),
          simHaz('ondas-eco', 'Mueve la **pared** hasta que el eco tarde **3.5 s** en volver.', { v: { d: 170 }, mueve: ['d'], hasta: c => Math.abs(c.t - 3.5) < 1e-9, sol: { d: 595 },
            predice: { q: 'Si alejas la pared al doble de distancia, el eco tarda…', ops: ['lo mismo', 'el doble', 'la mitad'], bien: 1, porque: 'Doble distancia es doble ida y doble vuelta: el sonido recorre el doble.' } }, '$340 \\cdot 3.5 = 1\\,190$ m de ida y vuelta: la pared está a 595 m.')],
        ['Paso a paso: por qué se quiebra el pitillo',
          xpMira('dibujo', 'El pitillo se ve quebrado porque la luz **cambia de rapidez** al cambiar de material. Mira por qué eso la hace **girar**.', { dib: frena, v: { s: 0, r: 0, n: 0, a: 0, e: 0 }, alto: 204 }, [
            ['La luz cambia de rapidez según el material: en el agua va más lento que en el aire.', {}],
            ['Imagina dos ruedas unidas por un eje que pasan del pavimento a la arena.', { s: 0.8 }],
            ['Entran inclinadas: una rueda toca la arena primero y se frena antes que la otra.', { s: 1 }],
            ['Mientras la otra sigue rápido, el eje gira. Ya adentro, avanza en otra dirección.', { s: 1.6 }],
            ['Con la luz pasa igual: al frenarse, su camino se quiebra hacia la normal.', { r: 1, n: 1 }],
            ['En el aire va a unos 300 000 km/s; en el agua, a 225 000; en el vidrio, a 200 000.', { a: 1 }],
            ['Si entran de frente, las dos ruedas frenan a la vez: no hay giro.', { e: 1 }],
          ], 'Al entrar inclinada a un medio más lento, la luz gira hacia la normal; de frente, no se desvía.'),
          simHaz('rayo', 'Abajo hay vidrio. Mueve el **ángulo de llegada** hasta que el rayo de adentro quede a **13°** de la normal.', { v: { i: 60, n: 1.5 }, mueve: ['i'], hasta: c => Math.round(c.refr) === 13, sol: { i: 20 } }, 'Menos inclinado llega, menos inclinado entra; y en el vidrio siempre queda más cerca de la normal.')]],
        Doblarse: [['La moneda que aparece',
          xpMira('dibujo', 'La refracción **engaña al ojo**: una moneda escondida aparece cuando se echa agua. Sigue el camino de la luz.', { dib: moneda, v: { h: 0, r: 0, b: 0, n: 0, g: 0, m: 0, k: 0, e: 0 }, alto: 212 }, [
            ['Una moneda en el fondo de una taza. Desde donde miras, el borde la tapa.', { r: 1 }],
            ['La luz de la moneda viaja recta y choca contra la pared: no llega al ojo.', { b: 1 }],
            ['Alguien echa agua. Al salir del agua al aire, la luz va más rápido y se quiebra.', { h: 80, b: 0 }],
            ['Ese quiebre la aleja de la normal y la hace pasar por encima del borde.', { n: 1 }],
            ['El ojo supone que la luz vino en línea recta, y ve la moneda más arriba.', { g: 1, m: 1 }],
            ['Por eso una piscina parece menos honda y un pitillo parece partido.', { e: 1 }],
          ], 'Al salir del agua la luz se aleja de la normal; el ojo la cree recta y ve los objetos más arriba.'),
          xpHaz('dibujo', 'Echa **agua** en la taza hasta que el ojo alcance a ver la moneda **entera**.', { dib: moneda, v: { h: 0, r: 1, b: 0, n: 0, g: 0, m: 0, k: 1, e: 0 }, cumple: v => xb(v.h) >= 148, sol: { h: 80 }, alto: 236,
            manijas: [{ k: 'h', min: 0, max: 100, paso: 10, et: 'agua en la taza (%)' }], pista: 'Con más agua, la luz se quiebra más arriba y alcanza a pasar sobre el borde.' }, 'Con agua suficiente, la luz de la moneda se quiebra en la superficie y libra el borde.')],
        ['Lentes: la lupa y las gafas',
          simMira('ondas-lente', 'Una **lente** usa la refracción a propósito. Así funcionan la **lupa**, las **gafas** y tu propio ojo.', { R: 12 }, [
            ['Una lente es un vidrio de caras curvas. La luz se refracta al entrar y al salir.', {}],
            ['Si es más gruesa en el centro, dobla los rayos hacia adentro y los junta.', { R: 8 }],
            ['El punto donde se juntan se llama foco. Con una lupa al sol, ahí se quema el papel.', { R: 6 }],
            ['Más curva la lente, más dobla la luz: el foco queda más cerca.', { R: 4 }],
            ['Tu ojo tiene una lente propia; la pantalla del fondo es la retina.', { R: 6 }],
            ['Si tu ojo enfoca antes o después de la retina, ves borroso.', { R: 10 }],
            ['Las gafas son otra lente que corrige el camino para que el foco caiga en la retina.', { R: 6 }],
          ], 'Una lente curva refracta los rayos y los junta en el foco; más curva, foco más cerca. Las gafas lo ajustan.'),
          simHaz('ondas-lente', 'Cambia la **curvatura** de la lente hasta que los rayos se junten justo en la **pantalla**.', { v: { R: 12 }, hasta: c => c.en, sol: { R: 6 },
            predice: { q: 'Para acercar el foco a la lente, sus caras deben ser…', ops: ['más planas', 'más curvas', 'más anchas'], bien: 1, porque: 'Una cara más curva desvía más cada rayo, y se cruzan más cerca de la lente.' } }, 'Con caras de 6 cm de radio, esta lente de vidrio tiene el foco a 6 cm: justo en la pantalla.')],
        ['El prisma y el arcoíris',
          xpMira('dibujo', 'Un **prisma** de vidrio separa la luz blanca en colores. La misma idea explica el **arcoíris**.', { dib: prisma, v: { w: 0, p: 0, c: 0, o: 0, a: 0, b: 0, g: 0 }, alto: 212 }, [
            ['La luz blanca del Sol parece de un solo color, pero es una mezcla de todos.', { w: 1 }],
            ['Al entrar a un prisma de vidrio se refracta, como ya viste.', { p: 1 }],
            ['Cada color se frena un poco distinto en el vidrio, y por eso se dobla distinto.', { c: 1, a: 1 }],
            ['El rojo es el que menos se desvía; el azul y el violeta, los que más.', { o: 1 }],
            ['Una gota de lluvia hace lo mismo: refracta la luz y separa sus colores.', { b: 1 }],
            ['Millones de gotas, con el Sol a tu espalda, dibujan el arcoíris.', { g: 1 }],
          ], 'La luz blanca mezcla todos los colores; cada uno se refracta distinto, y un prisma o una gota los separa.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La luz blanca está hecha de muchos colores mezclados'], ['El prisma pinta la luz: le añade colores que no tenía'], ['El arcoíris aparece porque las gotas refractan la luz del Sol y separan sus colores'], ['Todos los colores se desvían exactamente lo mismo al cruzar un vidrio inclinado']], pista: 'Pregunta de dónde salen los colores y por qué quedan en lugares distintos.' }, 'Los colores ya venían en la luz blanca; el vidrio y las gotas solo los separan.')]],
        'Más difícil: la luz atrapada': [['Paso a paso: el eco bajo el agua',
          xpMira('dibujo', 'El eco también sirve **bajo el agua**. La cuenta es la misma, pero cambia la **rapidez** del sonido.', { dib: sonar, v: { p: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 214 }, [
            ['Un barco quiere saber qué tan hondo está el fondo. Envía un sonido hacia abajo.', { p: 0.5 }],
            ['El sonido rebota en el fondo y vuelve al barco 1.2 segundos después.', { p: 1 }],
            ['Ojo con el medio: en el agua el sonido va a 1 500 m/s, no a 340.', { e: 1 }],
            ['Paso 1: rapidez por tiempo da todo lo que recorrió: 1 800 metros.', { a: 1, b: 1 }, '$1\\,500 \\times 1.2 = 1\\,800$'],
            ['Paso 2: eso fue ida y vuelta. El fondo está a la mitad: 900 metros.', { c: 1, d: 1 }, '$1\\,800 \\div 2 = 900$'],
            ['Con ecos de ultrasonido trabajan el sonar, los murciélagos y la ecografía.', { f: 1 }],
          ], 'Recorrido = rapidez del medio × tiempo; como fue ida y vuelta, la distancia es la mitad.'),
          xpHaz('casillas', 'Un pesquero recibe el eco de un banco de peces **0.8 s** después. En el agua el sonido va a **1 500 m/s**.', { filas: [{ tex: 'recorrido total del sonido', r: '1 200 m' }, { tex: 'distancia a los peces', r: '600 m' }], fichas: ['1 200 m', '600 m', '272 m', '2 400 m', '1 875 m'], pista: 'Multiplica la rapidez del agua por el tiempo y recuerda que el sonido hizo dos viajes.' }, '$1\\,500 \\cdot 0.8 = 1\\,200$ m en total; la mitad, 600 m.')],
        ['Errores sobre la luz y el eco',
          xpMira('dibujo', 'Antes del final, **tres errores** típicos de este tema, cada uno frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una respuesta equivocada y, al lado, la situación bien resuelta.', {}],
            ['Te dan 30° con el espejo y respondes que sale a 30°. Falta pasar a la normal.', { f1: 1 }],
            ['Con la normal son 60°, y el rayo sale a 60° de ella, al otro lado.', { g1: 1 }, '$90 - 30 = 60$'],
            ['El eco vuelve en 4 s y se toma todo el recorrido como distancia.', { f2: 1 }],
            ['Esos 1 360 m son ida y vuelta: la pared está a la mitad, 680 m.', { g2: 1 }, '$1\\,360 \\div 2 = 680$'],
            ['Se dice que el agua dobla el pitillo. El pitillo sigue recto: se dobla la luz.', { f3: 1, g3: 1 }],
            ['Revisa siempre: ¿desde dónde se mide?, ¿fue ida y vuelta?, ¿qué es lo que cambia?', {}],
          ], 'Mide desde la normal, parte en dos el recorrido del eco y recuerda que lo que se dobla es la luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un rayo que llega a 10° del espejo sale a 80° de la normal'], ['Si el eco tarda 6 s en el aire, la pared está a 2 040 m'], ['Una cuchara metida en un vaso con agua parece partida, pero sigue entera'], ['La luz entra al agua y se aleja de la normal porque allí va más rápido']], pista: 'En cada una revisa desde dónde se mide, si el sonido fue y volvió y qué le pasa a la luz.' }, 'A 10° del espejo son 80° de la normal, y la cuchara solo se ve partida por la refracción.')]],
      },
      practica: {
        Rebotar: ['ondas-laser-espejo'],
        'Paso a paso: lanzar un eco': ['ondas-eco-canon'],
        Doblarse: ['ondas-tres-rayos'],
        'La moneda que aparece': ['ondas-arpon-pez'],
        'El prisma y el arcoíris': ['ondas-prisma-pantalla'],
        'Paso a paso: el eco bajo el agua': ['completa-solucion'],
        'Errores sobre la luz y el eco': ['caza-error'],
      },
      cierre: 'Mide desde la normal: la luz rebota con el mismo ángulo y se dobla si cambia de rapidez. El eco es ida y vuelta.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-ondas-1', 'icf-cn-ondas-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
;
//#archivo js/explora-det-icf-cn-particulas.js
// Lecciones muy detalladas del mundo «icf-cn-particulas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «De Qué Está Hecho Todo», para quien casi no sabe nada: cada palabra y cada símbolo se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Un átomo: bolita con su símbolo (cada clase, un tono).
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Cl: 'fo', Ne: 'fv', He: 'fg', Fe: 'fz' };
  const at = (K, x, y, s, r = 14) => K.c(x, y, r, TONO[s] || 'fa') + K.t(x, y + 4, s, 's');
  // Moléculas planas, centradas en (x, y).
  const dos = (K, x, y, a, b, r = 12) => at(K, x - r * 0.85, y, a, r) + at(K, x + r * 0.85, y, b, r);
  const angulo = (K, x, y, centro, otro, r = 13) => at(K, x - r * 1.45, y + r * 0.9, otro, r) + at(K, x + r * 1.45, y + r * 0.9, otro, r) + at(K, x, y, centro, r);
  const metano = (K, x, y, r = 11) => [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'C', r + 1);
  const amoniaco = (K, x, y, r = 11) => [[-1.7, 0.3], [1.7, 0.3], [0, 1.75]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'N', r + 1);
  const frasco = (K, x, y, w, h) => K.r(x + w * 0.22, y - 12, w * 0.56, 14, 'fa', 4) + K.r(x, y, w, h, 'fc', 14);

  // =============================================================================================== 1 · átomo y molécula
  {
    // Un papel de aluminio que se parte hasta llegar al átomo.
    const partir = (v, K) => {
      const k = R(v.k), n = [1, 2, 4][k] || 1, hueco = k ? 6 : 0, lado = (110 - hueco * (n - 1)) / n;
      let h = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(24 + i * (lado + hueco), 30 + j * (lado + hueco), lado, lado, 'fz', 3);
      h += K.t(80, 166, 'papel de aluminio', 's');
      let lupa = K.c(256, 86, 62, 'fc');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) lupa += K.c(224 + i * 16, 54 + j * 16, 7, 'fa');
      h += K.f(v.z, K.ar(142, 86, 188, 86, 'la') + lupa + K.t(256, 166, 'átomos de aluminio', 's ta'));
      h += K.f(v.o, K.c(240, 54, 12, 'ff') + K.c(272, 118, 12, 'fg'));
      return h + K.t(170, 196, v.n || '', 's tg');
    };
    // Fichas de símbolos con su nombre.
    const simbolos = (v, K) => {
      let h = '';
      const ficha = (x, y, s, n, f) => K.r(x, y, 74, 52, 'fc d', 8) + K.f(f, K.r(x, y, 74, 52, 'fa', 8) + K.t(x + 37, y + 24, s, 'b') + K.t(x + 37, y + 43, n, 's'));
      [['P', 'fósforo'], ['I', 'yodo'], ['B', 'boro'], ['K', 'potasio']].forEach(([s, n], i) => { h += ficha(10 + i * 82, 10, s, n, v.a); });
      h += ficha(10, 74, 'He', 'helio', v.b) + ficha(92, 74, 'Ca', 'calcio', v.c) + ficha(174, 74, 'Cl', 'cloro', v.c) + ficha(256, 74, 'S', 'azufre', v.d);
      h += ficha(92, 138, 'Na', 'sodio', v.d) + ficha(174, 138, 'Fe', 'hierro', v.d);
      return h + K.t(170, 210, v.r || '', 's tg');
    };
    // Armar SO₂ y N₂O.
    const armar = (v, K) => {
      let h = K.t(170, 32, v.f, 'B ta');
      if (v.f === 'SO₂') h += K.f(v.s, at(K, 170, 90, 'S', 24)) + K.f(v.o, at(K, 128, 122, 'O', 24) + at(K, 212, 122, 'O', 24));
      else h += at(K, 126, 104, 'N', 24) + at(K, 170, 104, 'N', 24) + at(K, 214, 104, 'O', 24);
      return h + K.t(170, 176, v.t || '', 'tg');
    };
    // Contar todos los átomos de una molécula.
    const total = (v, K) => {
      let h = K.t(170, 28, v.f, 'B ta');
      [['C', v.a, 'carbono'], ['H', v.b, 'hidrógeno'], ['O', v.c, 'oxígeno']].forEach(([s, n, nom], i) => {
        const x = 70 + i * 100;
        h += K.r(x - 38, 44, 76, 76, TONO[s], 10) + K.t(x, 66, s, 'b') + K.t(x, 84, nom, 's') + K.f(v.k - i, K.t(x, 110, R(n), 'b tg'));
      });
      return h + K.t(170, 148, v.s || '', 'b to');
    };
    // Cuatro moléculas de SO₂.
    const cuatro = (v, K) => {
      let h = '';
      for (let i = 0; i < R(v.n); i++) h += angulo(K, 46 + i * 83, 42, 'S', 'O', 13);
      h += K.t(170, 94, `${R(v.n)} SO₂`, 'ta');
      h += K.f(v.s, K.t(170, 118, 'azufre: 4 × 1 = 4', 'tg'));
      h += K.f(v.o, K.t(170, 142, 'oxígeno: 4 × 2 = 8', 'tf'));
      return h + K.t(170, 170, v.r || '', 's to');
    };
    // Juzgar frases: átomo, molécula, varias moléculas y quién está hecho de quién.
    const juzgar = (v, K) => {
      let h = K.r(8, 8, 90, 102, 'fc d', 10) + K.r(108, 8, 110, 102, 'fc d', 10) + K.r(228, 8, 104, 102, 'fc d', 10);
      h += K.f(v.a, at(K, 53, 52, 'Ne', 20) + K.t(53, 98, 'Ne: átomo', 's'));
      h += K.f(v.b, dos(K, 163, 52, 'Cl', 'Cl', 20) + K.t(163, 98, 'Cl₂: molécula', 's'));
      let cinco = '';
      [[255, 28], [305, 28], [255, 53], [305, 53], [280, 76]].forEach(([x, y]) => { cinco += K.c(x - 7, y, 9, 'fo') + K.c(x + 7, y, 9, 'fo'); });
      h += K.f(v.c, cinco + K.t(280, 102, '5 Cl₂', 's'));
      h += K.f(v.d, K.r(60, 122, 220, 56, 'fa', 28) + dos(K, 110, 150, 'Cl', 'Cl', 18) + K.t(205, 146, 'molécula, hecha', 's') + K.t(205, 163, 'de átomos', 's'));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Propano en dos pasos.
    const propano = (v, K) => {
      let h = '';
      [120, 170, 220].forEach(x => { h += at(K, x, 38, 'H', 12) + at(K, x, 106, 'H', 12); });
      h += at(K, 88, 72, 'H', 12) + at(K, 252, 72, 'H', 12);
      [120, 170, 220].forEach(x => { h += at(K, x, 72, 'C', 21); });
      for (let i = 0; i < R(v.n); i++) h += K.r(14 + i * 82, 126, 66, 28, 'fg', 8) + K.t(47 + i * 82, 145, 'C₃H₈', 's');
      return h + K.t(170, 176, v.r || '', 'ta') + K.t(170, 200, v.s || '', 'tg');
    };

    xpDetalla('icf-cn-particulas-1', {
      antes: [
        ['Desde cero: partir hasta lo más pequeño',
          xpMira('dibujo', 'Todo lo que ocupa espacio y tiene masa es **materia**. ¿Qué pasa si la partes en pedazos **cada vez más pequeños**?', { dib: partir, v: { k: 0, z: 0, o: 0, n: '' }, alto: 206 }, [
            ['Toma un cuadro de papel de aluminio: es materia, se ve y se toca.', {}],
            ['Lo cortas en cuatro: cada pedazo sigue siendo aluminio.', { k: 1 }],
            ['Cortas otra vez y quedan trocitos. Todavía son aluminio.', { k: 2 }],
            ['Si siguieras muchísimo más, llegarías a la pieza más pequeña que aún es aluminio: un átomo.', { z: 1, n: 'átomo: aún es aluminio' }],
            ['Son diminutos: en el ancho de un cabello caben cientos de miles en fila.', { n: 'invisibles a simple vista' }],
            ['Hay distintas clases: un átomo de oxígeno no es igual a uno de aluminio.', { o: 1, n: 'cada clase es distinta' }],
          ], 'La materia está hecha de átomos: piezas diminutas, de distintas clases, que no se ven.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre los átomos.', { modo: 'toca', meta: [1, 3], paras: [['Con buena luz, un átomo se ve a simple vista'], ['El aire de una llanta está hecho de átomos'], ['Todos los átomos son de la misma clase'], ['Una moneda tiene muchísimos átomos']], pista: 'Piensa en su tamaño, en cuántas clases hay y en que el aire también es materia.' }, 'El aire y la moneda están hechos de átomos, que son diminutos y de varias clases.')],
      ],
      luego: {
        'Desde cero: todo está hecho de átomos': [['Paso a paso: símbolos y nombres',
          xpMira('dibujo', 'Cada clase de átomo tiene un **nombre** y un **símbolo**: una o dos letras. Hay una regla para leerlos.', { dib: simbolos, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 218 }, [
            ['Un símbolo es la forma corta de escribir una clase de átomo.', {}],
            ['Unos tienen una sola mayúscula: P fósforo, I yodo, B boro y K potasio.', { a: 1 }],
            ['Otros tienen dos: la primera grande y la segunda pequeña. He es helio.', { b: 1, r: 'He es un solo átomo' }],
            ['Ca es calcio, el de los huesos, y Cl es cloro. Empiezan por C, pero no son C.', { c: 1, r: 'Ca y Cl no son carbono' }],
            ['Na es sodio y Fe es hierro: sus letras vienen del latín. S es azufre.', { d: 1, r: '' }],
            ['Una minúscula nunca va sola: pertenece a la mayúscula de antes.', { r: 'cada mayúscula abre un símbolo' }],
          ], 'Un símbolo empieza con mayúscula y puede seguir con una minúscula: He es un solo átomo.'),
          xpHaz('casillas', 'Cada mayúscula abre un símbolo. ¿Cuántas **clases** de átomo hay en cada escritura?', { filas: [{ tex: 'Ne', r: '1' }, { tex: 'HCl', r: '2' }, { tex: 'NaOH', r: '3' }], fichas: ['1', '2', '3', '4'], pista: 'Cuenta solo las letras mayúsculas; las minúsculas acompañan a la de antes.' }, 'Ne tiene un símbolo; HCl, dos: H y Cl; NaOH, tres: Na, O y H.')]],
        'El numerito de la fórmula': [['Paso a paso: armar una molécula',
          xpMira('dibujo', '**Armar** una molécula es juntar exactamente los átomos que pide su **fórmula**. Vamos con dos nuevas.', { dib: armar, v: { f: 'SO₂', s: 0, o: 0, t: '' }, alto: 188 }, [
            ['Esta fórmula es SO₂, un gas que sale de los volcanes.', {}],
            ['La S es azufre y no lleva numerito: va un solo átomo de azufre.', { s: 1, t: '1 azufre' }],
            ['La O lleva un 2 pequeño abajo: van dos oxígenos.', { o: 1, t: '2 oxígenos' }],
            ['En total, 1 más 2: tres bolitas unidas.', { t: '1 + 2 = 3 átomos' }],
            ['En N₂O el 2 está junto a la N: dos nitrógenos y un oxígeno.', { f: 'N₂O', t: '2 de N y 1 de O' }],
            ['El numerito vale solo para el símbolo que tiene justo antes.', { t: 'el numerito mira hacia atrás' }],
          ], 'El numerito cuenta los átomos del símbolo que está antes; sin numerito, hay uno.'),
          xpHaz('dibujo', 'Arma una molécula de **N₂O₄**: arrastra cuántos átomos de cada clase lleva.', { dib: (v, K) => { let h = K.t(170, 26, 'N₂O₄', 'B ta'); for (let i = 0; i < R(v.n); i++) h += at(K, 170 + (i - (R(v.n) - 1) / 2) * 38, 62, 'N', 16); for (let i = 0; i < R(v.o); i++) h += at(K, 170 + (i - (R(v.o) - 1) / 2) * 38, 108, 'O', 16); return h; }, v: { n: 0, o: 0 }, metas: { n: 2, o: 4 }, pista: 'Mira qué numerito va justo después de cada letra.', alto: 240,
            manijas: [{ k: 'n', min: 0, max: 5, paso: 1, et: 'átomos de N' }, { k: 'o', min: 0, max: 6, paso: 1, et: 'átomos de O' }] }, 'El 2 va con la N y el 4 con la O: dos nitrógenos y cuatro oxígenos.')],
        ['Paso a paso: contar todos los átomos',
          xpMira('dibujo', 'El **total** de átomos de una molécula se halla **sumando** los de cada símbolo.', { dib: total, v: { f: 'C₂H₆O', a: 2, b: 6, c: 1, k: 0, s: '' }, alto: 162 }, [
            ['El alcohol antiséptico tiene esta fórmula: C₂H₆O.', {}],
            ['Primero el carbono: su numerito es 2.', { k: 1, s: '2' }],
            ['Luego el hidrógeno, con un 6. Van 2 más 6, que son 8.', { k: 2, s: '2 + 6 = 8' }],
            ['El oxígeno no tiene numerito: vale 1. Total: 8 más 1 son 9 átomos.', { k: 3, s: '8 + 1 = 9 átomos' }],
            ['La glucosa, un azúcar de la sangre, es C₆H₁₂O₆. El 12 se lee entero.', { f: 'C₆H₁₂O₆', a: 6, b: 12, c: 6, s: '6, 12 y 6' }],
            ['Se suman: 6 más 12 más 6 son 24 átomos.', { s: '6 + 12 + 6 = 24' }],
          ], 'Total de átomos: suma los numeritos de todos los símbolos y cuenta 1 donde no haya.'),
          xpHaz('casillas', 'Pon cuántos átomos **en total** tiene cada molécula.', { filas: [{ tex: 'HCl', r: '2' }, { tex: 'HNO₃', r: '5' }, { tex: 'C₄H₁₀', r: '14' }], fichas: ['2', '5', '14', '3', '4', '11'], pista: 'Anota cuántos hay de cada símbolo, sin olvidar los que valen 1, y súmalos.' }, '$1 + 1 = 2$; $1 + 1 + 3 = 5$ y $4 + 10 = 14$.')]],
        'Varias moléculas': [['Paso a paso: multiplicar los átomos',
          xpMira('dibujo', 'Con varias moléculas iguales no hace falta contar bolita por bolita: se **multiplica**.', { dib: cuatro, v: { n: 1, s: 0, o: 0, r: '' }, alto: 182 }, [
            ['Una molécula de SO₂ trae 1 azufre y 2 oxígenos.', {}],
            ['El número grande de 4 SO₂ pide cuatro moléculas separadas.', { n: 4 }],
            ['Multiplicar es sumar lo mismo varias veces: 4 × 2 es 2 + 2 + 2 + 2.', { r: '4 × 2 = 2 + 2 + 2 + 2' }],
            ['Azufre: 4 moléculas con 1 cada una. 4 por 1 son 4.', { s: 1, r: '' }],
            ['Oxígeno: 4 moléculas con 2 cada una. 4 por 2 son 8.', { o: 1 }],
            ['El número grande vale para toda la molécula; el pequeño, para su símbolo.', { r: 'grande: toda. pequeño: su símbolo' }],
          ], 'Átomos de una clase = número de moléculas × átomos de esa clase en cada una.'),
          xpHaz('casillas', 'Hay **5 moléculas de NO₂**. ¿Cuántos átomos de cada clase hay?', { filas: [{ tex: 'átomos de N', r: '5' }, { tex: 'átomos de O', r: '10' }], fichas: ['5', '10', '7', '2', '15'], pista: 'Mira cuántos de cada clase trae una molécula y repítelo cinco veces.' }, '$5 \\times 1 = 5$ de nitrógeno y $5 \\times 2 = 10$ de oxígeno.')]],
        'Átomo o molécula': [['Paso a paso: juzgar una frase',
          xpMira('dibujo', 'Para saber si una frase de química es **cierta**, revísala con cuatro preguntas.', { dib: juzgar, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 210 }, [
            ['Vamos a usar neón, que se escribe Ne, y cloro, que se escribe Cl.', {}],
            ['Uno: ¿cuántas bolitas van unidas? El neón anda solo: es un átomo.', { a: 1 }],
            ['Dos: Cl₂ une dos átomos. Es una sola molécula, no dos.', { b: 1 }],
            ['Tres: el número grande cuenta moléculas. 5 Cl₂ son cinco.', { c: 1 }],
            ['Cuatro: ¿qué está dentro de qué? Los átomos son las piezas de las moléculas.', { d: 1 }],
            ['Nunca al revés: la pared se hace de ladrillos, no el ladrillo de paredes.', { r: 'la pieza pequeña es el átomo' }],
          ], 'Una molécula está hecha de átomos unidos; el número grande dice cuántas moléculas hay.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En 2 NH₃ hay una sola molécula'], ['En 6 N₂ hay seis moléculas'], ['En CO hay dos moléculas'], ['Una molécula de HCl tiene dos átomos']], pista: 'Separa el número grande, el pequeño y las dos letras de un mismo símbolo.' }, '2 NH₃ son dos moléculas y CO es una sola; las otras dos son ciertas.')]],
        'Más difícil: lo que se acaba primero': [['Paso a paso: contar en dos pasos',
          xpMira('dibujo', 'A veces piden **todos** los átomos de muchas moléculas. Se resuelve en **dos pasos**.', { dib: propano, v: { n: 0, r: '', s: '' }, alto: 210 }, [
            ['El gas de las pipetas de cocina trae propano, C₃H₈.', {}],
            ['Queremos todos los átomos que hay en 4 moléculas.', { n: 4 }],
            ['Paso 1, una sola molécula: 3 de carbono y 8 de hidrógeno.', { r: 'una: 3 de C y 8 de H' }],
            ['Sumados: 3 más 8 son 11 átomos en cada molécula.', { r: 'una: 3 + 8 = 11' }],
            ['Paso 2: son 4 moléculas, así que 4 por 11 son 44 átomos.', { s: 'cuatro: 4 × 11 = 44' }],
            ['Comprueba por clases: 12 de carbono y 32 de hidrógeno suman 44.', { r: 'C: 12 y H: 32', s: '12 + 32 = 44' }],
          ], 'Primero los átomos de una molécula; después multiplica por el número de moléculas.'),
          xpHaz('casillas', 'Hay **3 moléculas de C₂H₆**.', { filas: [{ tex: 'átomos en una molécula', r: '8' }, { tex: 'átomos en las tres', r: '24' }], fichas: ['8', '24', '11', '6', '18'], pista: 'Suma los dos numeritos y repite ese resultado tres veces.' }, '$2 + 6 = 8$ y $3 \\times 8 = 24$.')],
        ['Errores al contar átomos',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes al leer fórmulas.', { dib: malBien([['6 NH₃: H = 6 + 3', 'H = 6 × 3 = 18'], ['N₂O: dos oxígenos', 'dos nitrógenos'], ['CO₂: cero carbonos', 'un carbono'], ['Co: dos átomos', 'Co: un átomo']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: sumar el número grande en vez de multiplicar por él.', { f1: 1 }],
            ['Son 6 moléculas con 3 hidrógenos cada una: 18 hidrógenos.', {}],
            ['Error 2: pasarle el numerito a la letra equivocada.', { f2: 1 }],
            ['Error 3: contar cero cuando un símbolo no tiene numerito. Vale 1.', { f3: 1 }],
            ['Error 4: confundir Co, un átomo de cobalto, con CO, que une C y O.', { f4: 1 }],
          ], 'Multiplica por el número grande, mira de quién es el numerito y cuenta 1 si no hay.'),
          xpHaz('hoja', 'Toca las **dos** cuentas correctas.', { modo: 'toca', meta: [1, 3], paras: [['4 NO₂ tienen 4 + 2 = 6 oxígenos'], ['4 NO₂ tienen 4 × 2 = 8 oxígenos'], ['Una molécula de SO₃ tiene 3 azufres'], ['4 NO₂ tienen 4 nitrógenos']], pista: 'Cada molécula repite sus átomos: revisa qué número acompaña a cada letra.' }, '$4 \\times 2 = 8$ oxígenos y $4 \\times 1 = 4$ nitrógenos.')]],
      },
      practica: {
        'Paso a paso: multiplicar los átomos': ['particulas-escribe-caja', 'particulas-rompe-moleculas'],
        'Paso a paso: juzgar una frase': ['particulas-mas-no-es-mas'],
        'Más difícil: lo que se acaba primero': ['particulas-gasta-todo'],
        'Paso a paso: contar en dos pasos': ['particulas-iguala-atomos', 'completa-solucion'],
        'Errores al contar átomos': ['caza-error'],
      },
      cierre: 'Los átomos forman moléculas. El numerito cuenta átomos de un símbolo y el número grande, moléculas: se multiplican.',
    });
  }

  // ====================================================================================== 2 · elemento, compuesto y mezcla
  {
    // Dos frascos, dos sustancias: hierro y cloro.
    const sustancias = (v, K) => {
      let h = frasco(K, 24, 34, 130, 110) + frasco(K, 186, 34, 130, 110);
      let fe = '';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) fe += at(K, 41 + i * 24, 84 + j * 24, 'Fe', 12);
      h += K.f(v.a, fe + K.t(89, 166, 'hierro', ''));
      h += K.f(v.b, dos(K, 220, 62, 'Cl', 'Cl') + dos(K, 280, 78, 'Cl', 'Cl') + dos(K, 228, 114, 'Cl', 'Cl') + dos(K, 282, 124, 'Cl', 'Cl') + K.t(251, 166, 'cloro', ''));
      h += K.f(v.c, K.t(89, 184, 'gris y sólido', 's tm') + K.t(251, 184, 'gas verdoso', 's tm'));
      return h + K.t(170, 210, v.r || '', 's ta');
    };
    // Dos revisiones para saber si un frasco guarda un solo elemento.
    const revisar = (v, K) => {
      const m = R(v.m);
      let h = frasco(K, 90, 26, 160, 112);
      if (m < 2) h += dos(K, 130, 52, 'H', 'H') + dos(K, 206, 62, 'H', 'H') + dos(K, 142, 110, 'H', 'H') + (m === 0 ? at(K, 214, 108, 'Ne', 15) + at(K, 166, 80, 'Ne', 15) : dos(K, 214, 108, 'H', 'H'));
      else h += amoniaco(K, 130, 52) + amoniaco(K, 206, 58) + amoniaco(K, 170, 100);
      return h + K.t(170, 164, v.u || '', 's ta') + K.t(170, 188, v.w || '', 's to');
    };
    // Elemento o no, solo con la fórmula.
    const formulas = (v, K) => {
      let h = K.t(170, 20, 'cuenta las mayúsculas distintas', 's tm');
      [['Cl₂', '1 símbolo', 'elemento', 'fo'], ['CH₄', '2 símbolos', 'no lo es', 'ff'], ['Fe', '1 símbolo', 'elemento', 'fo']].forEach(([f, n, r, cls], i) => {
        const x = 12 + i * 110;
        h += K.r(x, 32, 96, 92, 'fc d', 10) + K.f(v.k - i, K.r(x, 32, 96, 92, cls, 10) + K.t(x + 48, 62, f, 'B') + K.t(x + 48, 90, n, 's') + K.t(x + 48, 114, r, ''));
      });
      return h + K.t(170, 148, v.r || '', 's tg');
    };
    // Hierro y azufre: revueltos o unidos.
    const polvos = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.l(50, 156, 290, 156, 'lm');
      const sitios = [[70, 144], [108, 138], [146, 146], [184, 136], [222, 145], [260, 139]];
      if (v.u < 0.5) {
        sitios.forEach(([x, y], i) => {
          if (i % 2) h += at(K, x, y, 'S', 12);
          else h += at(K, x + (90 + i * 22 - x) * v.i, y + (84 - y) * v.i, 'Fe', 12);
        });
      } else sitios.slice(0, 5).forEach(([x, y]) => { h += dos(K, x + 8, y, 'Fe', 'S', 11); });
      h += K.f(Math.max(v.i, v.g), K.r(74, 42, 156, 22, 'ff', 6) + K.t(152, 58, 'imán', 's'));
      return h + K.t(170, 180, v.s || '', 's to');
    };
    // Árbol de decisión.
    const arbol = (v, K) => {
      let h = K.r(76, 6, 188, 30, 'fa', 8) + K.t(170, 26, '¿varias sustancias?', 's');
      h += K.f(v.a, K.l(110, 36, 68, 68, 'lm') + K.t(66, 52, 'sí', 's to') + K.r(14, 70, 108, 32, 'fg', 8) + K.t(68, 91, 'mezcla', ''));
      h += K.f(v.b, K.t(68, 122, 'vinagre', 's tm'));
      h += K.f(v.c, K.l(224, 36, 240, 68, 'lm') + K.t(256, 52, 'no', 's tf') + K.r(142, 70, 190, 32, 'fa', 8) + K.t(237, 91, '¿varias clases de átomo?', 's'));
      h += K.f(v.d, K.l(204, 102, 186, 132, 'lm') + K.t(176, 120, 'no', 's tf') + K.r(138, 134, 90, 32, 'fg', 8) + K.t(183, 155, 'elemento', 's') + K.t(183, 186, 'cobre', 's tm'));
      return h + K.f(v.e, K.l(278, 102, 286, 132, 'lm') + K.t(306, 120, 'sí', 's to') + K.r(238, 134, 96, 32, 'fg', 8) + K.t(286, 155, 'compuesto', 's') + K.t(286, 186, 'sal pura', 's tm'));
    };
    // Contar clases de partícula y de átomo en una caja.
    const caja = (v, K) => {
      let h = K.r(14, 8, 312, 124, 'fc', 12);
      [[46, 36], [292, 36], [56, 102], [266, 104]].forEach(([x, y]) => { h += at(K, x, y, 'He', 12); });
      h += dos(K, 120, 40, 'C', 'O', 11) + dos(K, 188, 106, 'C', 'O', 11) + metano(K, 214, 42, 9) + metano(K, 118, 98, 9);
      return h + K.t(170, 154, v.r || '', 's ta') + K.t(170, 178, v.s || '', 's tg');
    };
    // Cuatro formas de separar.
    const separar = (v, K) => {
      let h = '';
      const panel = (x, y, f, rot, dib) => K.r(x, y, 158, 94, 'fc d', 10) + K.f(f, K.r(x, y, 158, 94, 'fc', 10) + dib + K.t(x + 79, y + 84, rot, 's'));
      h += panel(8, 8, v.k, 'colar: arroz y agua', K.p([[42, 28], [132, 28], [108, 60], [66, 60]], 'fa') + K.c(72, 36, 5, 'fg') + K.c(90, 40, 5, 'fg') + K.c(108, 35, 5, 'fg') + K.l(76, 62, 76, 70, 'la d') + K.l(98, 62, 98, 70, 'la d'));
      h += panel(174, 8, v.k - 1, 'filtrar: café molido', K.p([[210, 24], [296, 24], [262, 62], [244, 62]], 'fc') + K.c(240, 34, 4, 'fF') + K.c(253, 40, 4, 'fF') + K.c(268, 33, 4, 'fF') + K.l(253, 64, 253, 72, 'lg d'));
      h += panel(8, 110, v.k - 2, 'evaporar: panela', K.r(52, 148, 70, 28, 'fa', 6) + K.r(58, 168, 58, 6, 'fG', 2) + `<path class="xl lm d" d="M68 142 Q 60 132 68 122 M88 142 Q 80 132 88 122 M108 142 Q 100 132 108 122"/>`);
      h += panel(174, 110, v.k - 3, 'imán: clavos y aserrín', K.r(228, 120, 50, 18, 'ff', 5) + K.l(240, 140, 240, 154, 'gr') + K.l(254, 140, 254, 158, 'gr') + K.l(268, 140, 268, 152, 'gr') + K.c(212, 170, 4, 'fg') + K.c(232, 174, 4, 'fg') + K.c(280, 171, 4, 'fg') + K.c(298, 175, 4, 'fg'));
      return h + K.t(170, 224, v.r || '', 's ta');
    };
    // Un filtro: lo disuelto pasa y la arena se queda.
    const filtro = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.p([[104, 38], [236, 38], [184, 110], [156, 110]], 'fc') + K.r(128, 128, 84, 54, 'fa', 6) + K.l(170, 110, 170, 128, 'lm d');
      [[134, 52], [156, 66], [178, 50], [200, 64], [170, 82]].forEach(([x, y], i) => { h += K.c(x + (142 + i * 14 - x) * v.p, y + (150 + (i % 2) * 16 - y) * v.p, 5, 'fF'); });
      h += K.f(v.e, `<path class="xl lm d" d="M138 124 Q 126 114 138 102 M206 124 Q 194 114 206 102"/>` + K.t(272, 122, 'vapor', 's tm'));
      h += K.f(v.a, K.c(152, 60, 7, 'fG') + K.c(188, 76, 7, 'fG') + K.c(170, 96, 7, 'fG') + K.t(280, 66, 'arena', 's tg'));
      return h + K.t(170, 204, v.s || '', 's to');
    };

    xpDetalla('icf-cn-particulas-2', {
      antes: [
        ['Desde cero: partículas y sustancias',
          xpMira('dibujo', 'Una **partícula** es cada pedacito diminuto que forma una cosa: puede ser un **átomo** o una **molécula**.', { dib: sustancias, v: { a: 0, b: 0, c: 0, r: '' }, alto: 218 }, [
            ['Imagina dos frascos y una lupa capaz de ver sus partículas.', {}],
            ['En el hierro, las partículas son átomos de hierro, Fe, muy juntos.', { a: 1 }],
            ['En el gas cloro, las partículas son moléculas Cl₂, de a dos átomos.', { b: 1 }],
            ['Una sustancia es una clase de materia con partículas y propiedades propias.', { r: 'sustancia: una clase de materia' }],
            ['El hierro y el cloro son sustancias distintas: se ven y actúan distinto.', { c: 1 }],
            ['La pregunta de hoy: ¿hay una sola sustancia o varias revueltas?', { r: '¿una sustancia o varias?' }],
          ], 'Cada sustancia tiene su clase de partícula: átomos sueltos o moléculas.'),
          xpHaz('casillas', 'Según la fórmula, ¿cómo son las partículas de cada gas?', { filas: [{ tex: 'gas neón, Ne', r: 'átomos sueltos' }, { tex: 'gas hidrógeno, H₂', r: 'moléculas de 2' }, { tex: 'gas metano, CH₄', r: 'moléculas de 5' }], fichas: ['átomos sueltos', 'moléculas de 2', 'moléculas de 5', 'moléculas de 4'], pista: 'Cuenta todos los átomos que escribe cada fórmula.' }, 'Ne anda suelto, H₂ une 2 átomos y CH₄ une 5: un carbono y cuatro hidrógenos.')],
      ],
      luego: {
        'Elemento': [['Paso a paso: armar un solo elemento',
          xpMira('dibujo', 'Un frasco guarda **un solo elemento** si pasa **dos revisiones**. Vamos a hacerlas.', { dib: revisar, v: { m: 0, u: '', w: '' }, alto: 200 }, [
            ['Este frasco tiene moléculas de hidrógeno, H₂, y átomos de neón, Ne.', {}],
            ['Revisión 1: ¿todas las partículas son iguales? Aquí no: hay dos clases.', { u: '1. ¿todas iguales? no' }],
            ['Sacamos el neón y quedan solo moléculas H₂. Ahora sí son iguales.', { m: 1, u: '1. ¿todas iguales? sí' }],
            ['Revisión 2: ¿cada partícula tiene una sola clase de átomo? H y H: sí.', { w: '2. ¿una clase de átomo? sí' }],
            ['Probemos puro amoniaco, NH₃: las partículas son todas iguales.', { m: 2, u: '1. ¿todas iguales? sí', w: '' }],
            ['Pero cada una une N con H. Es una sustancia, pero no es un elemento.', { w: '2. ¿una clase de átomo? no' }],
          ], 'Un solo elemento: partículas iguales y, dentro de ellas, una sola clase de átomo.'),
          xpHaz('dibujo', 'Deja en el frasco **4** moléculas de un **elemento** y nada más.', { dib: (v, K) => { let h = frasco(K, 58, 18, 268, 118); [['Cl₂', v.a, 42], ['HCl', v.b, 76], ['CH₄', v.c, 114]].forEach(([n, q, y]) => { h += K.t(8, y + 4, n, 's', 'start'); for (let i = 0; i < R(q); i++) { const x = 88 + i * 52; h += y < 50 ? dos(K, x, y - 4, 'Cl', 'Cl', 11) : y < 100 ? dos(K, x, y - 4, 'H', 'Cl', 11) : metano(K, x, y - 4, 9); } }); return h; }, v: { a: 1, b: 2, c: 2 }, metas: { a: 4, b: 0, c: 0 }, alto: 290,
            manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'moléculas Cl₂' }, { k: 'b', min: 0, max: 5, paso: 1, et: 'moléculas HCl' }, { k: 'c', min: 0, max: 5, paso: 1, et: 'moléculas CH₄' }], pista: 'Cuenta las clases de átomo de cada molécula: solo sirve la que tiene una.' }, 'Solo Cl₂ tiene una única clase de átomo: HCl y CH₄ unen dos clases.')],
        ['Paso a paso: leer la fórmula',
          xpMira('dibujo', 'Sin ver las bolitas, la **fórmula** basta para saber si algo es un **elemento**.', { dib: formulas, v: { k: 0, r: '' }, alto: 158 }, [
            ['Cada mayúscula abre un símbolo, o sea una clase de átomo.', {}],
            ['Cl₂ tiene un solo símbolo, Cl: es un elemento, aunque lleve un 2.', { k: 1 }],
            ['CH₄ tiene dos símbolos, C y H: no es un elemento.', { k: 2 }],
            ['Fe es un símbolo de dos letras: una clase de átomo. Elemento.', { k: 3 }],
            ['El numerito dice cuántos átomos hay, no cuántas clases.', { r: 'numerito: cuántos, no qué clases' }],
          ], 'Un solo símbolo: elemento, tenga uno o varios átomos. Dos o más símbolos: no es elemento.'),
          xpHaz('hoja', 'Toca las **dos** sustancias que son **elementos**.', { modo: 'toca', meta: [1, 3], paras: [['Dióxido de azufre: SO₂'], ['Cobre: Cu'], ['Monóxido de carbono: CO'], ['Gas hidrógeno: H₂']], pista: 'Cuenta las mayúsculas de cada fórmula: solo puede haber una.' }, 'Cu y H₂ tienen un símbolo; SO₂ y CO tienen dos.')]],
        'Compuesto': [['Paso a paso: unidos o solo revueltos',
          xpMira('dibujo', 'Los mismos dos materiales pueden estar **revueltos** o **unidos**, y no es lo mismo. Mira hierro y azufre.', { dib: polvos, v: { i: 0, u: 0, g: 0, r: '', s: '' }, alto: 190 }, [
            ['Dos polvos: granitos grises de hierro y granitos amarillos de azufre.', { r: 'hierro (Fe) y azufre (S)' }],
            ['Revueltos son una mezcla: el imán levanta el hierro y deja el azufre.', { i: 1, s: 'el imán los separa' }],
            ['Si se calientan con fuerza, los átomos de hierro y azufre se unen.', { i: 0, u: 1, r: 'se unen: FeS', s: '' }],
            ['Nace el sulfuro de hierro, FeS: un compuesto, una sustancia nueva.', { s: 'una sustancia nueva' }],
            ['Ahora el imán no saca el hierro solo: habría que romper la unión.', { g: 1, s: 'el imán ya no los separa' }],
            ['Unidos, forman un compuesto; solo juntos, forman una mezcla.', { s: 'unidos o juntos: no es igual' }],
          ], 'En un compuesto los átomos quedan unidos y la sustancia es otra; en una mezcla cada una sigue igual.'),
          xpHaz('hoja', 'Pon al margen qué es cada muestra.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [0, 2, 1], paras: [['Granos de carbón y gas oxígeno, sin unirse'], ['Un alambre con solo átomos de cobre'], ['Carbono y oxígeno unidos en moléculas CO₂']], pista: 'Pregunta si hay una o varias clases de átomo y, si hay varias, si están unidas.' }, 'Sin unirse: mezcla. Una sola clase de átomo: elemento. Unidos: compuesto.')]],
        'Mezcla': [['Paso a paso: tres cajas para clasificar',
          xpMira('dibujo', 'Toda muestra cabe en una de tres cajas: **elemento**, **compuesto** o **mezcla**. Se decide con dos preguntas.', { dib: arbol, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 198 }, [
            ['Primera pregunta: ¿la muestra tiene varias sustancias?', {}],
            ['Si las tiene, es una mezcla, y ahí termina el trabajo.', { a: 1 }],
            ['El vinagre lleva agua y ácido acético, dos sustancias: mezcla.', { b: 1 }],
            ['Si hay una sola, segunda pregunta: ¿tiene varias clases de átomo?', { c: 1 }],
            ['El cobre solo tiene átomos de cobre: es un elemento.', { d: 1 }],
            ['La sal pura une sodio y cloro, siempre uno por uno: es un compuesto.', { e: 1 }],
          ], 'Primero cuenta sustancias; si es una sola, cuenta sus clases de átomo.'),
          xpHaz('hoja', 'Pon cada muestra en su caja.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [2, 1, 0], paras: [['Aluminio puro: Al'], ['Amoniaco puro: NH₃'], ['Una limonada']], pista: 'Di primero cuántas sustancias lleva cada una.' }, 'El aluminio es elemento, el amoniaco compuesto y la limonada mezcla.')],
        ['Paso a paso: contar clases en una caja',
          xpMira('dibujo', 'En una caja se pueden contar **dos cosas distintas**: clases de **partícula** y clases de **átomo**.', { dib: caja, v: { r: '', s: '' }, alto: 188 }, [
            ['La caja tiene helio, monóxido de carbono, CO, y metano, CH₄.', {}],
            ['Clases de partícula: grupos distintos. He, CO y CH₄ son 3.', { r: 'partículas: He, CO y CH₄, son 3' }],
            ['No importa cuántas haya de cada una: cuatro helios son una sola clase.', { r: 'repetidas cuentan una vez' }],
            ['Clases de átomo: símbolos distintos dentro de todas. He, C, O y H.', { s: 'átomos: He, C, O y H' }],
            ['El C está en dos clases de molécula, pero se cuenta una sola vez: son 4.', { s: 'clases de átomo: 4' }],
            ['Como hay varias sustancias juntas, esta caja es una mezcla.', { r: '3 de partícula y 4 de átomo' }],
          ], 'Clases de partícula: formas distintas. Clases de átomo: símbolos distintos. Nada se cuenta dos veces.'),
          xpHaz('casillas', 'Otra caja tiene **5 H₂**, **3 N₂** y **2 NH₃**.', { filas: [{ tex: 'clases de partícula', r: '3' }, { tex: 'clases de átomo', r: '2' }], fichas: ['3', '2', '10', '5', '4'], pista: 'Para lo primero, mira las fórmulas distintas; para lo segundo, las letras distintas.' }, 'Hay tres fórmulas distintas, pero solo dos símbolos: H y N.')],
        ['Paso a paso: separar sin romper',
          xpMira('dibujo', '**Separar** una mezcla es dejar cada sustancia aparte **sin romper** sus partículas. Hay varias herramientas.', { dib: separar, v: { k: 0, r: '' }, alto: 232 }, [
            ['Cada método aprovecha una diferencia entre las sustancias.', {}],
            ['Colar: el colador deja pasar el agua y retiene el arroz, que es grande.', { k: 1 }],
            ['Filtrar: un papel de huecos muy finos retiene el café molido.', { k: 2 }],
            ['Evaporar: el agua se vuelve vapor y la panela disuelta se queda.', { k: 3 }],
            ['Imán: atrae los clavitos de hierro y deja quieto el aserrín.', { k: 4 }],
            ['Para elegir, mira si difieren en tamaño, si algo se disolvió o si es de hierro.', { r: 'busca la diferencia' }],
          ], 'Tamaños distintos: colar o filtrar. Algo disuelto: evaporar. Hierro: imán.'),
          xpHaz('hoja', 'Pon el método más sencillo para cada mezcla.', { modo: 'margen', rotulos: ['colar', 'evaporar', 'imán'], meta: [1, 2, 0], paras: [['Azúcar disuelta en agua: quieres el azúcar'], ['Puntillas de hierro entre bolitas de plástico'], ['Lentejas remojando en agua']], pista: 'Pregunta si algo está disuelto, si es de hierro o si los pedazos son grandes.' }, 'El azúcar sale al evaporar, el hierro con imán y las lentejas colando.')]],
        'Más difícil: parecen iguales': [['Paso a paso: lo disuelto pasa el filtro',
          xpMira('dibujo', '**Disolver** es repartir una sustancia en partículas tan pequeñas que **ya no se ven**. ¿Un filtro la detiene?', { dib: filtro, v: { p: 0, e: 0, a: 0, r: '', s: '' }, alto: 212 }, [
            ['Echamos en agua un polvo de color para hacer un refresco.', { r: 'polvo de color en agua' }],
            ['Se disuelve: sus partículas se reparten entre las del agua.', { r: 'ya no se ven granitos' }],
            ['No nace una sustancia nueva: el agua sigue siendo agua.', { s: 'siguen siendo las mismas' }],
            ['Si la pasas por papel de filtro, el color atraviesa junto con el agua.', { p: 1, r: 'el color pasa el filtro', s: '' }],
            ['Para recuperar el polvo hay que dejar ir el agua, calentando hasta evaporar.', { e: 1, s: 'se va el agua, queda el color' }],
            ['La arena, en cambio, no se disuelve: esa sí se queda en el papel.', { a: 1, e: 0, s: 'la arena no pasa' }],
          ], 'Lo disuelto sigue en la mezcla y cruza el filtro; evaporando el agua vuelve a aparecer.'),
          xpHaz('hoja', 'Toca las **dos** cosas que un papel de filtro **sí** detiene en el agua.', { modo: 'toca', meta: [0, 2], paras: [['La tierra que enturbia el agua'], ['El azúcar ya disuelta'], ['El aserrín que cayó en el agua'], ['La sal ya disuelta']], pista: 'El papel solo detiene pedazos que no se han disuelto.' }, 'La tierra y el aserrín son pedazos; el azúcar y la sal disueltas pasan.')],
        ['Errores al clasificar',
          xpMira('dibujo', 'Antes del examen, **tres errores** muy comunes al clasificar sustancias.', { dib: malBien([['O₃: es compuesto', 'O₃: es elemento'], ['parejo: es puro', 'mirar partículas'], ['CH₄: C y H revueltos', 'C y H unidos']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: creer que el ozono es compuesto porque tiene tres átomos.', { f1: 1 }],
            ['Se cuentan clases, no átomos: solo hay oxígeno. Es un elemento.', {}],
            ['Error 2: creer que lo transparente y parejo es una sola sustancia.', { f2: 1 }],
            ['Error 3: llamar «revueltos» a átomos que van unidos en una molécula.', { f3: 1 }],
            ['Unidos dentro de una partícula es una cosa; partículas vecinas, otra.', {}],
          ], 'Cuenta clases de átomo, no átomos, y distingue lo unido de lo que solo está al lado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['El gas HCl puro es una mezcla de hidrógeno y cloro'], ['El fósforo blanco, P₄, es un elemento'], ['El agua de panela es un compuesto'], ['El aire es una mezcla de gases']], pista: 'En cada frase pregunta: ¿cuántas sustancias hay y cuántas clases de átomo?' }, 'P₄ tiene una sola clase de átomo y el aire varias sustancias; el HCl es un compuesto.')]],
      },
      practica: {
        'Mezcla': ['particulas-dos-cajas'],
        'Paso a paso: tres cajas para clasificar': ['particulas-caja-rara'],
        'Paso a paso: contar clases en una caja': ['particulas-mapa-cajas'],
        'Paso a paso: separar sin romper': ['particulas-balanza-salmuera'],
        'Paso a paso: lo disuelto pasa el filtro': ['particulas-cadena-separa', 'completa-solucion'],
        'Errores al clasificar': ['caza-error'],
      },
      cierre: 'Una clase de átomo: elemento. Átomos distintos unidos: compuesto. Varias sustancias juntas sin unirse: mezcla.',
    });
  }

  // ======================================================================== 3 · calor y temperatura en las partículas
  {
    // Un termómetro grande y una bola que se mueve.
    const termo = (v, K) => {
      const Y = t => 158 - t * 1.26;
      let h = K.r(60, 22, 20, 146, 'fc', 10) + K.r(65, Y(v.t), 10, 170 - Y(v.t), 'fF', 4) + K.c(70, 176, 17, 'fF');
      h += K.f(v.m, K.l(80, Y(0), 92, Y(0), 'lm') + K.t(96, Y(0) + 4, '0 °C: el hielo se derrite', 's', 'start') + K.l(80, Y(100), 92, Y(100), 'lm') + K.t(96, Y(100) + 4, '100 °C: hierve junto al mar', 's', 'start'));
      h += K.f(v.p, K.l(80, Y(37), 92, Y(37), 'lg') + K.t(96, Y(37) + 4, '37 °C: tu cuerpo', 's tg', 'start'));
      if (v.e > 0.5) { h += K.c(296, 86, 14, 'fa'); for (let i = 0; i < R(v.e) * 2; i++) h += K.l(272 - i * 12, 76 + (i % 2) * 18, 262 - i * 12, 76 + (i % 2) * 18, 'la'); }
      return h + K.t(204, 202, v.r || '', 's ta');
    };
    // Un vaso con partículas que se agitan según su temperatura.
    const vaso = (K, x, y, w, alto, t, sem) => K.r(x - w / 2, y, w, alto, 'fa', 8) +
      VV.particulas(x - w / 2 + 4, y + 6, w - 8, alto - 12, 9, { t: Math.max(0.35, 2.6 - t * 0.027), a: 4 + t * 0.22, r: 4, semilla: sem, tono: 'fA' });
    const tres = (v, K) => {
      let h = K.t(170, 20, v.f || '', 'ta');
      h += vaso(K, 62, 40, 84, 90, 10, 1) + K.t(62, 152, '10 °C', '') + vaso(K, 278, 40, 84, 90, 80, 3) + K.t(278, 152, '80 °C', '');
      h += v.s > 0.5 ? vaso(K, 170, 40, 84, 90, R(v.m), 2) + K.t(170, 152, `${R(v.m)} °C`, 'tg') : K.r(128, 40, 84, 90, 'fc d', 8) + K.t(170, 92, '?', 'B tg');
      return h + K.t(170, 174, v.u || '', 's to');
    };
    // Tres bebidas para ordenar.
    const bebidas = (v, K) => {
      let h = '';
      [[60, 'leche', 8, 1], [170, 'chocolate', 68, 2], [280, 'avena', 35, 3]].forEach(([x, n, t, s]) => {
        const g = n === 'leche' ? v.g : 0;
        h += v.k > 0.5 ? vaso(K, x, 38 - g * 18, 76 + g * 14, 66 + g * 18, t, s) : K.r(x - 38, 38, 76, 66, 'fc d', 8);
        h += K.t(x, 124, n, 's') + K.f(v.k, K.t(x, 142, `${t} °C`, 'ta'));
      });
      ['1. chocolate: se agita más', '2. avena: queda en medio', '3. leche: se agita menos'].forEach((s, i) => { h += K.f(v.o - i, K.t(170, 164 + i * 20, s, 's tg')); });
      return h + K.t(170, 14, v.r || '', 's to');
    };
    // Calor entre dos cuerpos.
    const hacia = (v, K) => {
      const s = R(v.s);
      const [a, ta, b, tb] = s ? ['bolsa tibia', '45 °C', 'espalda', '33 °C'] : ['bolsa de hielo', '0 °C', 'rodilla', '32 °C'];
      let h = K.r(14, 40, 110, 80, s ? 'ff' : 'fa', 14) + K.r(216, 40, 110, 80, s ? 'fa' : 'ff', 26);
      h += K.t(69, 26, a, 's') + K.t(271, 26, b, 's') + K.f(v.a, K.t(69, 86, ta, 'b') + K.t(271, 86, tb, 'b'));
      if (v.d > 0.5) h += s ? VV.flecha(132, 80, 208, 80, 'lf gr', { fluye: true }) : VV.flecha(208, 80, 132, 80, 'lf gr', { fluye: true });
      return h + K.f(v.d, K.t(170, 66, 'calor', 's tf')) + K.t(170, 152, v.r || '', 's ta') + K.t(170, 174, v.u || '', 's to');
    };
    // Dos vasos iguales que se juntan: la mitad del camino.
    const mitad = (v, K) => {
      const X = t => 40 + (t - 12) / 36 * 260;
      let h = vaso(K, 76, 14, 76, 54, 12, 4) + vaso(K, 264, 14, 76, 54, 48, 5) + K.t(76, 86, '12 °C', 'ta') + K.t(264, 86, '48 °C', 'tf');
      h += K.l(40, 120, 300, 120, 'lm') + [12, 48].map(t => K.l(X(t), 113, X(t), 127, 'lm') + K.t(X(t), 142, t, 's tm')).join('');
      const m = 30 + v.g * 8;
      h += K.f(v.s, K.c(X(m), 120, 8, 'fG') + K.t(X(m), 108, v.h > 0.5 && v.g < 0.5 ? `${R(m)} °C` : '?', 'tg'));
      h += K.f(v.q, K.ar(X(12), 154, X(29), 154, 'la') + K.ar(X(48), 154, X(31), 154, 'lf') + K.t(104, 170, 'sube 18', 's ta') + K.t(236, 170, 'baja 18', 's tf'));
      return h + K.t(170, 192, v.r || '', 's to');
    };
    // Una casa tibia en una noche fría.
    const casa = (v, K) => {
      let h = K.p([[20, 70], [100, 18], [180, 70]], 'fz') + K.r(30, 70, 140, 90, 'ff', 4) + K.c(306, 34, 15, 'fG') + K.c(298, 28, 13, 'fop');
      h += VV.particulas(36, 100, 128, 54, 10, { t: 0.8 + v.c * 1.6, a: 18 - v.c * 10, r: 4, semilla: 6, tono: 'fF' });
      h += K.t(100, 92, 'adentro: 20 °C', 's') + K.t(266, 74, 'afuera: 8 °C', 's ta');
      h += K.f(v.a, VV.flecha(174, 112, 252, 112, 'lf gr', { fluye: true }) + K.t(214, 100, 'calor', 's tf'));
      h += K.f(v.e, K.r(212, 128, 44, 34, 'fa', 6) + K.r(268, 128, 44, 34, 'fa', 6) + K.t(234, 150, '15°', 's') + K.t(290, 150, '15°', 's'));
      return h + K.t(170, 184, v.r || '', 's to');
    };
    // Un huevo caliente en una taza de agua.
    const huevo = (v, K) => {
      const caliente = v.h > v.a + 2;
      let h = K.r(100, 56, 140, 112, 'fa', 14) + `<ellipse class="xf ${caliente ? 'ff' : 'fg'}" cx="170" cy="118" rx="27" ry="35"/>`;
      h += K.t(58, 24, 'huevo', 's tm') + K.t(58, 44, `${R(v.h)} °C`, 'b tf') + K.t(282, 24, 'agua', 's tm') + K.t(282, 44, `${R(v.a)} °C`, 'b ta');
      h += K.f(v.k, VV.flecha(198, 108, 234, 90, 'lf gr', { fluye: true }) + VV.flecha(142, 108, 106, 90, 'lf gr', { fluye: true }));
      return h + K.t(170, 192, v.r || '', 's to');
    };

    xpDetalla('icf-cn-particulas-3', {
      antes: [
        ['Desde cero: grados y energía',
          xpMira('dibujo', 'Dos palabras para empezar: los **grados**, con los que se escribe qué tan caliente está algo, y la **energía**.', { dib: termo, v: { t: 20, m: 0, p: 0, e: 0, r: '' }, alto: 212 }, [
            ['Un termómetro sirve para medir qué tan caliente está algo.', {}],
            ['El número se da en grados Celsius, que se escriben °C.', { r: '°C: grados Celsius' }],
            ['El hielo se derrite a 0 °C y, junto al mar, el agua hierve a 100 °C.', { m: 1, t: 100, r: '' }],
            ['Por dentro, tu cuerpo está cerca de 37 °C.', { p: 1, t: 37 }],
            ['Energía es lo que permite producir cambios. Lo que se mueve la tiene.', { e: 1, r: 'lo que se mueve tiene energía' }],
            ['Entre más rápido se mueve algo, más energía de movimiento tiene.', { e: 3, r: 'más rápido, más energía' }],
          ], 'La temperatura se escribe en grados Celsius y todo lo que se mueve tiene energía.'),
          xpHaz('dibujo', 'Un amanecer en la montaña está a **14 °C**. Pon el termómetro en esa temperatura.', { dib: (v, K) => { const Y = t => 138 - t * 2.9; let h = K.r(150, 14, 20, 138, 'fc', 10) + K.r(155, Y(v.t), 10, 150 - Y(v.t), 'fF', 4) + K.c(160, 156, 16, 'fF'); [0, 10, 20, 30, 40].forEach(t => { h += K.l(170, Y(t), 180, Y(t), 'lm') + K.t(186, Y(t) + 4, t, 's tm', 'start'); }); return h + K.t(250, 90, `${R(v.t)} °C`, 'B ta'); }, v: { t: 30 }, metas: { t: 14 }, alto: 240,
            manijas: [{ k: 't', min: 0, max: 40, paso: 2, et: 'temperatura (°C)' }], pista: 'Busca las marcas de 10 y de 20 y sube de 2 en 2 desde el 10.' }, '14 °C está entre las marcas de 10 y de 20.')],
      ],
      luego: {
        'Desde cero: partículas inquietas': [['Paso a paso: entre dos temperaturas',
          xpMira('dibujo', 'A veces se pide una temperatura que dé una agitación **intermedia**: entre la de otros dos vasos.', { dib: tres, v: { s: 0, m: 45, f: '', u: '' }, alto: 184 }, [
            ['Hay dos vasos de agua: uno a 10 °C y otro a 80 °C.', {}],
            ['A más temperatura, las partículas se agitan más rápido.', { f: 'más grados, más agitación' }],
            ['Queremos un vaso del medio: más agitado que uno y menos que el otro.', { s: 1, f: 'el del medio' }],
            ['Con 5 °C no sirve: sería el menos agitado de los tres.', { m: 5, u: '5 °C: queda por debajo' }],
            ['Con 90 °C tampoco: se agitaría más que el de la derecha.', { m: 90, u: '90 °C: queda por encima' }],
            ['Sirve cualquier valor entre 10 y 80, como 45. Hay muchas respuestas.', { m: 45, u: 'entre 10 y 80: sí sirve' }],
          ], 'Una agitación intermedia necesita una temperatura intermedia: por encima de la menor y por debajo de la mayor.'),
          xpHaz('dibujo', 'El vaso del medio debe agitarse más que a **40 °C** y menos que a **50 °C**.', { dib: (v, K) => vaso(K, 62, 20, 84, 90, 40, 1) + K.t(62, 132, '40 °C', '') + vaso(K, 170, 20, 84, 90, R(v.m), 2) + K.t(170, 132, `${R(v.m)} °C`, 'tg') + vaso(K, 278, 20, 84, 90, 50, 3) + K.t(278, 132, '50 °C', ''), v: { m: 30 }, cumple: v => v.m > 40 && v.m < 50, sol: { m: 45 }, alto: 220,
            manijas: [{ k: 'm', min: 30, max: 60, paso: 1, et: 'temperatura del vaso del medio' }], pista: 'La del medio debe quedar por encima de una y por debajo de la otra.' }, 'Cualquier valor mayor que 40 y menor que 50 sirve.')]],
        'Desde cero: qué marca el termómetro': [['Paso a paso: ordenar por agitación',
          xpMira('dibujo', 'Para **ordenar** muestras según cuánto se agitan sus partículas, basta ordenar sus **temperaturas**.', { dib: bebidas, v: { k: 0, o: 0, g: 0, r: '' }, alto: 216 }, [
            ['Tres bebidas sobre la mesa: leche, chocolate y avena.', {}],
            ['La leche está a 8 °C, el chocolate a 68 y la avena a 35.', { k: 1 }],
            ['Primero el número más grande: en el chocolate se agitan más.', { o: 1 }],
            ['Después el que sigue, 35: la avena queda en el medio.', { o: 2 }],
            ['El número más pequeño es 8: en la leche se agitan menos.', { o: 3 }],
            ['Aunque haya más leche, su agitación no sube: manda la temperatura.', { g: 1, r: 'más cantidad, igual temperatura' }],
          ], 'Mayor temperatura, mayor agitación, sin importar cuánta cantidad haya.'),
          xpHaz('hoja', 'Pon al margen cómo se agitan sus partículas, comparando las tres.', { modo: 'margen', rotulos: ['las que más', 'las del medio', 'las que menos'], meta: [1, 2, 0], paras: [['El aire de la sala: 24 °C'], ['Agua muy fría, casi helada: 1 °C'], ['El aceite de una sartén: 150 °C']], pista: 'Ordena primero los tres números de mayor a menor.' }, '150 °C es la mayor, 24 °C la del medio y 1 °C la menor.')]],
        'El calor viaja': [['Paso a paso: hacia dónde pasa',
          xpMira('dibujo', 'Para saber **hacia dónde** va el calor, compara las dos temperaturas: sale de la **más alta**.', { dib: hacia, v: { s: 0, a: 0, d: 0, r: '', u: '' }, alto: 184 }, [
            ['Sobre una rodilla golpeada se pone una bolsa de hielo.', {}],
            ['La bolsa está a 0 °C y la piel de la rodilla, cerca de 32 °C.', { a: 1 }],
            ['La rodilla está más caliente: el calor sale de ella y entra al hielo.', { d: 1, r: 'de la rodilla al hielo' }],
            ['Sientes frío porque tu piel está entregando energía.', { u: 'sentir frío: tu piel entrega calor' }],
            ['Otro caso: una bolsa de agua a 45 °C sobre la espalda a 33 °C.', { s: 1, d: 0, r: '', u: '' }],
            ['Ahora la bolsa está más caliente: el calor entra a la espalda.', { d: 1, r: 'de la bolsa a la espalda', u: 'sentir tibio: tu piel recibe calor' }],
          ], 'El calor pasa de lo que tiene más temperatura a lo que tiene menos.'),
          xpHaz('dibujo', 'Tus pies, a **31 °C**, pisan una baldosa a **17 °C**. Arrastra el sentido del calor.', { dib: (v, K) => K.r(14, 30, 110, 74, 'ff', 22) + K.t(69, 62, 'pies', '') + K.t(69, 88, '31 °C', 'b') + K.r(216, 30, 110, 74, 'fa', 6) + K.t(271, 62, 'baldosa', '') + K.t(271, 88, '17 °C', 'b') + (R(v.d) > 0 ? K.ar(134, 68, 206, 68, 'lf gr') : R(v.d) < 0 ? K.ar(206, 68, 134, 68, 'lf gr') : K.t(170, 74, '?', 'B tg')) + K.t(170, 128, R(v.d) > 0 ? 'de los pies a la baldosa' : R(v.d) < 0 ? 'de la baldosa a los pies' : 'sin paso de calor', 's ta'), v: { d: 0 }, metas: { d: 1 }, alto: 200,
            manijas: [{ k: 'd', min: -1, max: 1, paso: 1, et: 'sentido de la flecha', rot: v => (v.d > 0 ? '→' : v.d < 0 ? '←' : '0') }], pista: 'Compara las dos temperaturas: el calor sale de la más alta.' }, 'Los pies están más calientes: el calor sale de ellos hacia la baldosa.')]],
        'Hasta empatar': [['Paso a paso: la mitad del camino',
          xpMira('dibujo', 'Si juntas **cantidades iguales** de agua y no escapa calor, quedan justo en la **mitad** de las dos temperaturas.', { dib: mitad, v: { s: 0, h: 0, q: 0, g: 0, r: '' }, alto: 200 }, [
            ['Dos vasos iguales de agua, a 12 y 48 °C, se vierten en una jarra.', {}],
            ['Como hay la misma cantidad de cada uno, el final queda en la mitad.', { s: 1 }],
            ['Para hallarla, primero se suman: 12 más 48 son 60.', { r: '12 + 48 = 60' }],
            ['Después se reparte entre 2: 60 entre 2 son 30 °C.', { h: 1, r: '60 ÷ 2 = 30 °C' }],
            ['Comprueba: el frío sube 18 grados y el caliente baja 18.', { q: 1 }],
            ['Con más agua del vaso caliente, el final quedaría más cerca de 48.', { g: 1, q: 0, r: 'cantidades distintas: no es la mitad' }],
          ], 'Con cantidades iguales de agua: suma las dos temperaturas y divide entre 2.'),
          xpHaz('casillas', 'Mezclas dos vasos iguales de agua, a **16 °C** y **58 °C**, sin que escape calor.', { filas: [{ tex: 'las dos sumadas', r: '74' }, { tex: 'temperatura final', r: '37 °C' }], fichas: ['74', '37 °C', '42', '21 °C', '58 °C'], pista: 'Primero junta las dos temperaturas y después saca la mitad.' }, '$16 + 58 = 74$ y $74 \\div 2 = 37$ °C.')]],
        'Temperatura no es calor': [['Paso a paso: el frío no viaja',
          xpMira('dibujo', 'Decimos «cierra, que se entra el frío». En ciencias pasa otra cosa: lo que se mueve es el **calor**.', { dib: casa, v: { a: 0, c: 0, e: 0, r: '' }, alto: 192 }, [
            ['En una noche fría, la casa está a 20 °C y afuera hay 8.', {}],
            ['No existe una cosa llamada frío que camine. Frío es poca temperatura.', { r: 'frío: poca temperatura' }],
            ['Lo que ocurre es que sale calor de la casa hacia afuera.', { a: 1, r: 'sale calor' }],
            ['Si nada la calienta, sus partículas pierden energía y se agitan menos.', { c: 1, r: 'adentro se agitan menos' }],
            ['Dos bloques a igual temperatura, 15 y 15, no se pasan calor.', { e: 1, r: 'iguales: no pasa calor' }],
            ['Por sí solo, el calor nunca pasa de lo frío a lo caliente.', { r: 'solo de caliente a frío' }],
          ], 'No viaja el frío: viaja el calor, desde lo caliente, y solo si hay diferencia de temperatura.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['El frío del metal se sube por tu mano'], ['Tu mano le entrega calor a una baranda fría'], ['Entre dos bloques a 30 °C no pasa calor'], ['Un hielo le pasa calor a tu mano']], pista: 'Mira qué viaja, desde cuál sale y si hay diferencia de temperatura.' }, 'Sale calor de lo caliente, y con temperaturas iguales no pasa.')]],
        'Más difícil: igual temperatura, distinta energía': [['Paso a paso: contar el encuentro',
          xpMira('dibujo', 'Contar un paso de calor es responder tres cosas: **de dónde a dónde**, **qué le pasa** a cada uno y **hasta cuándo**.', { dib: huevo, v: { h: 85, a: 18, k: 0, r: '' }, alto: 202 }, [
            ['Un huevo recién cocido, a 85 °C, se mete en una taza de agua a 18.', {}],
            ['De dónde a dónde: del huevo, más caliente, hacia el agua.', { k: 1, r: 'del huevo al agua' }],
            ['Qué le pasa a cada uno: el huevo baja de temperatura y el agua sube.', { h: 58, a: 28, r: 'uno baja, el otro sube' }],
            ['Hasta cuándo: hasta que los dos marquen la misma temperatura.', { h: 36, a: 36, r: 'hasta quedar iguales' }],
            ['Ahí deja de pasar calor del uno al otro.', { k: 0, r: 'iguales: se detiene' }],
            ['No son cantidades iguales de lo mismo: el final no tiene que ser la mitad.', { r: '36 no es la mitad de camino' }],
          ], 'El calor va de lo caliente a lo frío, uno baja, el otro sube y se detiene cuando se igualan.'),
          xpHaz('casillas', 'Metes en un río a **16 °C** una botella de jugo a **28 °C** y la dejas un buen rato.', { filas: [{ tex: 'quién entrega calor', r: 'el jugo' }, { tex: 'su temperatura', r: 'baja' }, { tex: 'queda cerca de', r: '16 °C' }], fichas: ['el jugo', 'el río', 'baja', 'sube', '16 °C', '22 °C'], pista: 'Compara las temperaturas y piensa cuál de los dos es muchísimo más grande.' }, 'El jugo entrega calor y baja; el río es tan grande que casi no cambia: quedan cerca de 16 °C.')],
        ['Errores al hablar del calor',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes sobre calor y temperatura.', { dib: malBien([['el frío se mete', 'el calor sale'], ['manda el más grande', 'manda la temperatura'], ['calor = grados', 'calor: lo que pasa'], ['siempre la mitad', 'solo si son iguales']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: decir que el frío se mete en las cosas calientes.', { f1: 1 }],
            ['Error 2: creer que lo grande siempre le da calor a lo pequeño.', { f2: 1 }],
            ['Una chispa muy caliente le entrega calor a un balde tibio, no al revés.', {}],
            ['Error 3: confundir los grados de algo con la energía que pasa.', { f3: 1 }],
            ['Error 4: sacar la mitad cuando las cantidades de agua no son iguales.', { f4: 1 }],
          ], 'El calor sale de lo de mayor temperatura; no es lo mismo que los grados ni viaja ningún frío.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Una vela le entrega calor al aire de la sala'], ['La nevera le manda frío a la comida'], ['Una piscina a 24 °C le pasa calor a una taza a 70 °C'], ['Una taza a 70 °C le pasa calor a una piscina a 24 °C']], pista: 'En cada frase mira quién tiene más temperatura y qué es lo que viaja.' }, 'El calor sale de la vela y de la taza, que son las más calientes.')]],
      },
      practica: {
        'Paso a paso: ordenar por agitación': ['particulas-lee-agitacion'],
        'Hasta empatar': ['particulas-predice-contacto'],
        'Paso a paso: la mitad del camino': ['particulas-calienta-olla'],
        'Más difícil: igual temperatura, distinta energía': ['particulas-misma-temperatura'],
        'Paso a paso: contar el encuentro': ['particulas-curvas-rio', 'completa-solucion'],
        'Errores al hablar del calor': ['caza-error'],
      },
      cierre: 'A más temperatura, más agitación. El calor va de lo caliente a lo frío hasta igualar; con vasos iguales, quedan en la mitad.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-reacciones.js
// Lecciones muy detalladas del mundo «icf-cn-reacciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Reacciones y Cantidades», para quien no sabe nada de química: cada palabra (fórmula, subíndice, coeficiente, mol,
// ion…) se explica antes de usarse, hay un ejemplo resuelto despacio antes de cada cuenta y los ejercicios van entre un
// concepto y otro (`practica`). Trae tres familias de simulaciones propias (balanza de átomos, reactivo límite e indicador).
{
  const R = Math.round;
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = f => f.replace(/\d/g, d => SUB[d]);                                                    // Fe2O3 → Fe₂O₃
  const texF = f => f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => `\\text{${e}}${n ? `_${n}` : ''}`);   // Fe2O3 → TeX

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', Cl: 'fo' };   // los metales, dorados
  const bola = (K, x, y, el, r = 10) => K.c(x, y, r, TONO[el] || 'fg') + K.t(x, y + 4, el, 's');
  const mol = (K, x, y, els, r = 10) => els.map((e, i) => bola(K, x + (i - (els.length - 1) / 2) * r * 1.75, y, e, r)).join('');
  const ion = (K, x, y, s, t, r = 15) => K.c(x, y, r, t) + K.t(x, y + 4, s, /^f[A-Z]$/.test(t) ? 's tc' : 's');
  const llama = (K, x, y) => K.p([[x - 8, y + 10], [x + 8, y + 10], [x + 5, y - 2], [x, y - 12], [x - 5, y - 2]], 'fF') + K.p([[x - 4, y + 10], [x + 4, y + 10], [x, y - 1]], 'fG');
  // Un vaso con líquido; `dentro(x, y, w, h)` dibuja lo que lleva.
  const vasito = (K, x, y, w, h, tono = 'fa') => K.r(x + 2, y + h * 0.3, w - 4, h * 0.7 - 2, `${tono} sn`, 0) + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);
  // La tira del pH, de 0 a 14, con su número en cada casilla.
  const tira = (K, y) => { let h = ''; for (let k = 0; k <= 14; k++) h += K.r(20 + k * 20, y, 19, 18, k < 7 ? 'ff' : k > 7 ? 'fa' : 'fo', 3) + K.t(29.5 + k * 20, y + 13, k, 's'); return h; };
  // Lo que se cree frente a lo que pasa: tres situaciones dibujadas, cada una en dos tarjetas que aparecen con v.aN y v.bN.
  // filas: [dibujo de lo que se cree (K, cx, cy), su rótulo, dibujo de lo que pasa, su rótulo].
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([d1, s1, d2, s2], i) => {
      const y = 24 + i * 64;
      h += K.r(8, y, 158, 58, 'fc d', 10) + K.r(174, y, 158, 58, 'fc d', 10);
      h += K.f(v[`a${i + 1}`], K.r(8, y, 158, 58, 'ff', 10) + d1(K, 87, y + 22) + K.t(87, y + 50, s1, 's'));
      h += K.f(v[`b${i + 1}`], K.r(174, y, 158, 58, 'fo', 10) + d2(K, 253, y + 22) + K.t(253, y + 50, s2, 's'));
    });
    return h;
  };
  const CREE = { a1: 0, b1: 0, a2: 0, b2: 0, a3: 0, b3: 0 };

  // ------------------------------------------------------------------------------------------- simulaciones del mundo
  // Balanza de átomos: se mueven los coeficientes y se ve, átomo por átomo, cuántos hay antes y después de la flecha.
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', Cl: 'cloro', Fe: 'hierro', Al: 'aluminio' };
  const cuenta = (lado, co) => { const t = {}; lado.forEach(([, at], i) => { for (const e in at) t[e] = (t[e] || 0) + at[e] * co[i]; }); return t; };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const balanza = (izq, der) => {
    const todas = [...izq, ...der], ks = ['a', 'b', 'c', 'd'].slice(0, todas.length), els = Object.keys(cuenta(izq, izq.map(() => 1)));
    const xs = { 2: [96, 244], 3: [60, 170, 280], 4: [46, 128, 212, 294] }[todas.length];
    return {
      alto: 84 + els.length * 28, v: Object.fromEntries(ks.map(k => [k, 1])),
      mandos: Object.fromEntries(ks.map((k, i) => [k, { min: 1, max: 6, paso: 1, et: `Coeficiente de ${sub(todas[i][0])}` }])),
      calc(v) {
        const co = ks.map(k => R(v[k])), L = cuenta(izq, co), D = cuenta(der, co.slice(izq.length)), mal = els.filter(e => L[e] !== D[e]);
        return { co, L, D, mal, ok: !mal.length, min: co.reduce(mcd) === 1 };
      },
      dib(v, K, c) {
        let h = '';
        todas.forEach(([f], i) => {
          const x = xs[i];
          h += K.t(x, 26, `${c.co[i]} ${sub(f)}`, 'b');
          for (let j = 0; j < c.co[i]; j++) h += K.r(x - c.co[i] * 5 + j * 10 + 1, 34, 8, 8, i < izq.length ? 'fa' : 'fg', 2);
          if (i) h += K.t((xs[i - 1] + x) / 2, 26, i === izq.length ? '→' : '+', 'tm');
        });
        const tope = Math.max(1, ...els.map(e => Math.max(c.L[e], c.D[e])));
        els.forEach((e, i) => {
          const y = 60 + i * 28, igual = c.L[e] === c.D[e];
          h += K.r(150 - c.L[e] / tope * 96, y, c.L[e] / tope * 96, 16, igual ? 'fo' : 'fa', 4) + K.r(190, y, c.D[e] / tope * 96, 16, igual ? 'fo' : 'fg', 4);
          h += K.t(170, y + 13, e, '') + K.t(46, y + 13, c.L[e], igual ? 'to' : 'ta', 'end') + K.t(294, y + 13, c.D[e], igual ? 'to' : 'tg', 'start');
        });
        return h + K.t(170, 74 + els.length * 28, c.ok ? (c.min ? 'balanceada' : 'cuadra, pero se puede reducir') : 'antes · todavía no cuadra · después', c.ok ? 's to' : 's tm');
      },
      lee: (v, c) => `$${todas.map(([f], i) => `${i === izq.length ? '\\to ' : i ? '+ ' : ''}${c.co[i]}\\,${texF(f)}`).join(' ')}$`,
      dice(v, c) {
        if (c.ok) return c.min ? 'Los mismos átomos antes y después: está balanceada con los números más pequeños.' : 'Cuadra, pero todos los números se dejan dividir entre lo mismo: busca los más pequeños.';
        const e = c.mal[0];
        return `De ${NOMBRE[e]} hay ${c.L[e]} antes y ${c.D[e]} después: todavía no cuadra.`;
      },
    };
  };
  SIM.modelos['reacciones-balanza-fe'] = balanza([['Fe', { Fe: 1 }], ['Cl2', { Cl: 2 }]], [['FeCl3', { Fe: 1, Cl: 3 }]]);
  SIM.modelos['reacciones-balanza-al'] = balanza([['Al', { Al: 1 }], ['O2', { O: 2 }]], [['Al2O3', { Al: 2, O: 3 }]]);
  SIM.modelos['reacciones-balanza-propano'] = balanza([['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-eteno'] = balanza([['C2H4', { C: 2, H: 4 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-nh3'] = balanza([['NH3', { N: 1, H: 3 }]], [['N2', { N: 2 }], ['H2', { H: 2 }]]);
  SIM.modelos['reacciones-balanza-alumina'] = balanza([['Al2O3', { Al: 2, O: 3 }]], [['Al', { Al: 1 }], ['O2', { O: 2 }]]);

  // Reactivo límite: a de A con b de B dan c de C. Se mueve cuánto hay de cada uno; se ve cuántas recetas salen y qué sobra.
  const limite = (A, a, B, b, C, c) => ({
    alto: 164, v: { nA: 4, nB: 4 },
    mandos: { nA: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(A)}` }, nB: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(B)}` } },
    calc(v) {
      const x = R(v.nA), y = R(v.nB), rec = Math.min(Math.floor(x / a), Math.floor(y / b));
      return { rec, prod: rec * c, sobA: x - rec * a, sobB: y - rec * b, lim: x / a < y / b ? A : y / b < x / a ? B : '' };
    },
    dib(v, K, k) {
      const fila = (y, f, n, usados, tono) => { let h = K.t(8, y + 4, sub(f), 's', 'start'); for (let i = 0; i < n; i++) h += K.c(64 + i * 22, y, 8, i < usados ? 'fn d' : tono); return h; };
      const n = x => (x > 1 ? `${x} ` : '');
      let h = K.t(170, 16, `receta: ${n(a)}${sub(A)} + ${n(b)}${sub(B)} → ${n(c)}${sub(C)}`, 's tm');
      h += fila(38, A, R(v.nA), k.rec * a, 'fa') + fila(64, B, R(v.nB), k.rec * b, 'fg');
      h += K.ar(170, 78, 170, 94, 'lm') + K.t(184, 91, `${k.rec} ${k.rec === 1 ? 'receta' : 'recetas'}`, 's tm', 'start') + fila(112, C, k.prod, 0, 'fo');
      return h + K.t(170, 148, k.sobA || k.sobB ? `sobran: ${k.sobA} de ${sub(A)} y ${k.sobB} de ${sub(B)}` : k.rec ? 'no sobra nada' : 'todavía no hay recetas', 's');
    },
    lee: (v, k) => `$${k.rec}\\ \\text{recetas} \\to ${k.prod}\\,${texF(C)}$`,
    dice(v, k) {
      if (!k.rec) return 'Con tan poco de alguno de los dos no se completa ni una receta.';
      if (!k.sobA && !k.sobB) return 'Los dos se acaban a la vez: no sobra nada.';
      return k.lim ? `El ${sub(k.lim)} limita: no alcanza para otra receta. Del otro queda exceso.` : 'Alcanzan para las mismas recetas, pero queda un resto que no completa otra.';
    },
  });
  SIM.modelos['reacciones-limite-co'] = limite('CO', 2, 'O2', 1, 'CO2', 2);
  SIM.modelos['reacciones-limite-al'] = limite('Al', 2, 'Cl2', 3, 'AlCl3', 2);

  // Indicador: se escoge una sustancia de la casa y un indicador; el color delata si es ácida, neutra o básica.
  const SUST = [['jugo de limón', 2], ['vinagre', 3], ['jugo de tomate', 4], ['agua pura', 7], ['clara de huevo', 9], ['agua con jabón', 10], ['limpiador con amoníaco', 11], ['destapacañerías', 14]];
  const tornasol = pH => (pH < 7 ? ['rojo', 'fF'] : pH > 7 ? ['azul', 'fA'] : ['no cambia', 'fv']);
  const repollo = pH => (pH <= 2 ? ['rojo', 'fF'] : pH < 7 ? ['rosado', 'ff'] : pH === 7 ? ['morado', 'fv'] : pH <= 9 ? ['azul', 'fA'] : pH <= 12 ? ['verde', 'fo'] : ['amarillo', 'fG']);
  SIM.modelos['reacciones-indicador'] = {
    alto: 156, v: { s: 3, ind: 0 },
    mandos: { s: { min: 0, max: 7, paso: 1, et: 'Sustancia: de más ácida a más básica', rot: () => '' }, ind: { min: 0, max: 1, paso: 1, et: 'Indicador: T tornasol · R repollo morado', rot: v => (R(v.ind) ? 'R' : 'T') } },
    calc(v) {
      const [nombre, pH] = SUST[R(v.s)], rep = R(v.ind) === 1, [color, tono] = (rep ? repollo : tornasol)(pH);
      return { nombre, pH, rep, color, tono, lado: pH < 7 ? 'ácida' : pH > 7 ? 'básica' : 'neutra' };
    },
    dib(v, K, c) {
      let h = c.rep ? K.r(52, 60, 86, 74, `${c.tono} sn`, 0) : K.r(52, 60, 86, 74, 'fc sn', 0) + K.r(86, 20, 18, 80, 'fc', 2) + K.r(86, 62, 18, 38, c.tono, 2);
      h += K.pl([[50, 28], [50, 136], [140, 136], [140, 28]]);
      h += K.t(240, 34, c.nombre, '') + K.t(240, 54, `pH cerca de ${c.pH}`, 's tm') + K.t(240, 84, c.rep ? 'con jugo de repollo morado' : 'con papel tornasol', 's tm');
      return h + K.t(240, 114, c.color, 'b') + K.t(240, 136, c.lado, 's');
    },
    lee: (v, c) => `$\\text{pH} \\approx ${c.pH}$`,
    dice: (v, c) => (c.lado === 'neutra' ? `${c.rep ? 'El repollo sigue morado' : 'El tornasol no cambia'}: la sustancia es neutra.`
      : `${c.rep ? 'El repollo morado' : 'El tornasol'} queda ${c.color}: la sustancia es ${c.lado}.`),
  };

  // ============================================================================== 1 · reacciones y conservación
  {
    // Átomo, molécula y fórmula; el subíndice.
    const formula = (v, K) => {
      let h = K.f(v.a, bola(K, 50, 36, 'O', 14) + K.t(50, 70, 'un átomo', 's'));
      h += K.f(v.b, mol(K, 170, 36, ['H', 'O', 'H'], 13) + K.t(170, 70, 'una molécula', 's'));
      h += K.f(v.c, K.t(285, 46, 'H₂O', 'B ta') + K.t(285, 70, 'su fórmula', 's'));
      h += K.r(20, 84, 300, 30, 'fc d', 8) + K.f(v.d, K.r(20, 84, 300, 30, 'fg', 8) + K.t(170, 104, 'el 2 pequeño: dos átomos de H', 's'));
      h += K.r(20, 120, 300, 30, 'fc d', 8) + K.f(v.e, K.r(20, 120, 300, 30, 'fa', 8) + K.t(170, 140, 'sin número: un solo átomo de O', 's'));
      return h + K.f(v.g, mol(K, 80, 178, ['O', 'C', 'O'], 12) + K.t(220, 174, 'CO₂', 'b') + K.t(220, 194, '1 carbono y 2 oxígenos', 's'));
    };
    // Se arma una molécula con átomos de carbono y de hidrógeno.
    const arma = (v, K) => {
      const c = R(v.c), n = R(v.h), f = (c ? `C${c > 1 ? SUB[c] : ''}` : '') + (n ? `H${n > 1 ? SUB[n] : ''}` : '');
      let h = K.t(170, 26, f || 'vacío', 'b ta') + K.t(170, 46, 'la fórmula de lo que armaste', 's tm');
      for (let i = 0; i < c; i++) h += bola(K, 170 + (i - (c - 1) / 2) * 30, 76, 'C', 13);
      for (let i = 0; i < n; i++) h += bola(K, 170 + (i - (n - 1) / 2) * 24, 108, 'H', 10);
      return h;
    };
    // Cuatro señales de una reacción.
    const senales = (v, K) => {
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 78, 'fc d', 10) + K.f(f, K.r(x, y, 158, 78, 'fc', 10) + dib + K.t(x + 79, y + 70, rot, 's'));
      let gas = vasito(K, 62, 16, 50, 40);
      [[76, 40, 4], [90, 30, 5], [98, 44, 3], [82, 18, 5], [96, 10, 4]].forEach(([x, y, r]) => { gas += K.c(x, y, r, 'fc'); });
      let h = caja(8, 8, v.a, 'sale un gas', gas);
      h += caja(174, 8, v.b, 'cambia el color', K.c(222, 36, 16, 'fc') + K.ar(244, 36, 262, 36, 'lm') + K.c(284, 36, 16, 'fz'));
      let sol = vasito(K, 62, 102, 50, 40);
      for (let i = 0; i < 5; i++) sol += K.r(67 + i * 8, 134, 6, 6, 'fG', 1);
      h += caja(8, 94, v.c, 'aparece un sólido', sol);
      h += caja(174, 94, v.d, 'sale calor o luz', llama(K, 253, 124) + K.l(228, 110, 236, 116, 'lg') + K.l(278, 110, 270, 116, 'lg') + K.l(253, 100, 253, 106, 'lg'));
      return h + K.f(v.e, K.t(170, 192, 'hervir burbujea y es cambio físico', 's tg'));
    };
    // Coeficiente (cuántas moléculas) y subíndice (cuántos átomos en cada una).
    const coefSub = (v, K) => {
      let h = K.f(v.a, K.t(170, 34, '3 H₂O₂', 'B'));
      h += K.f(v.b, K.t(62, 22, 'coeficiente', 's tg') + K.ar(98, 24, 126, 28, 'lg'));
      h += K.f(v.c, [70, 170, 270].map(x => mol(K, x, 66, ['H', 'O', 'O', 'H'], 8)).join('') + K.t(170, 94, 'tres moléculas iguales', 's tm'));
      h += K.f(v.d, K.t(282, 22, 'subíndices', 's ta') + K.ar(250, 24, 214, 36, 'la'));
      h += K.f(v.e, K.r(20, 104, 146, 30, 'fg', 8) + K.t(93, 124, 'H: 3 × 2 = 6', 's') + K.r(174, 104, 146, 30, 'fg', 8) + K.t(247, 124, 'O: 3 × 2 = 6', 's'));
      return h + K.f(v.g, K.t(70, 170, '2 KNO₃', 'b') + K.r(126, 146, 194, 38, 'fa', 8) + K.t(223, 162, 'K: 2 · N: 2', 's') + K.t(223, 178, 'O: 2 × 3 = 6', 's'));
    };
    // n moléculas de amoníaco y la cuenta de sus átomos.
    const amoniacos = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 30, `${n} NH₃`, 'B');
      for (let i = 0; i < n; i++) {
        const x = 170 + (i - (n - 1) / 2) * 52;
        h += K.c(x - 14, 82, 6, 'fc') + K.c(x, 88, 6, 'fc') + K.c(x + 14, 82, 6, 'fc') + bola(K, x, 68, 'N', 11);
      }
      return h + K.t(170, 122, `nitrógenos: ${n} · hidrógenos: ${3 * n}`, 's');
    };
    // Tres clases de reacción y dos palabras sobre el calor.
    const clases = (v, K) => {
      const fila = (y, f, dib, s) => K.r(8, y, 324, 38, 'fc d', 8) + K.f(f, K.r(8, y, 324, 38, 'fc', 8) + dib + K.t(224, y + 23, s, 's'));
      let h = fila(8, v.a, K.c(28, 27, 9, 'fa') + K.t(45, 31, '+', 's tm') + K.c(62, 27, 9, 'fg') + K.ar(76, 27, 92, 27, 'lm') + K.c(104, 27, 9, 'fa') + K.c(120, 27, 9, 'fg'), 'síntesis: varias forman una');
      h += fila(52, v.b, K.c(26, 71, 9, 'fa') + K.c(42, 71, 9, 'fg') + K.ar(56, 71, 72, 71, 'lm') + K.c(86, 71, 9, 'fa') + K.t(103, 75, '+', 's tm') + K.c(120, 71, 9, 'fg'), 'descomposición: una da varias');
      h += fila(96, v.c, K.c(26, 115, 9, 'fz') + K.t(43, 119, '+', 's tm') + K.t(62, 119, 'O₂', 's') + K.ar(76, 115, 92, 115, 'lm') + llama(K, 108, 115), 'combustión: con O₂, calor y luz');
      h += K.r(8, 144, 158, 50, 'fc d', 10) + K.f(v.d, K.r(8, 144, 158, 50, 'ff', 10) + K.t(87, 165, 'exotérmica', '') + K.t(87, 184, 'suelta calor', 's'));
      return h + K.r(174, 144, 158, 50, 'fc d', 10) + K.f(v.e, K.r(174, 144, 158, 50, 'fa', 10) + K.t(253, 165, 'endotérmica', '') + K.t(253, 184, 'absorbe calor', 's'));
    };
    // Tres ideas equivocadas, como situaciones.
    const olla = (K, x, y) => K.pl([[x - 22, y - 8], [x - 22, y + 14], [x + 22, y + 14], [x + 22, y - 8]]) + K.c(x - 10, y + 4, 4, 'fc') + K.c(x + 4, y - 2, 5, 'fc') + K.c(x + 12, y + 7, 3, 'fc');
    const errores = creePasa([
      [(K, x, y) => K.t(x, y + 6, 'H₂O → H₂O₂', 'b'), 'cambiar el número pequeño', (K, x, y) => mol(K, x, y, ['H', 'O', 'O', 'H'], 9), 'eso es agua oxigenada'],
      [(K, x, y) => K.r(x - 34, y - 12, 20, 26, 'fc', 2) + K.ar(x - 6, y + 2, x + 12, y + 2, 'lm') + K.c(x + 24, y + 10, 3, 'fz') + K.c(x + 31, y + 11, 3, 'fz') + K.c(x + 28, y + 6, 3, 'fz'), 'la masa se destruye',
        (K, x, y) => K.c(x - 4, y + 11, 3, 'fz') + K.c(x + 4, y + 11, 3, 'fz') + [[-22, 2], [-8, -8], [6, 0], [20, -10], [30, 4]].map(([a, b]) => K.c(x + a, y + b, 5, 'fa')).join(''), 'se fue al aire como gases'],
      [(K, x, y) => olla(K, x, y), 'burbujas: hubo reacción', (K, x, y) => olla(K, x - 16, y) + K.t(x + 34, y + 8, 'H₂O', 'ta'), 'hervir: sigue siendo agua'],
    ]);

    xpDetalla('icf-cn-reacciones-1', {
      antes: [
        ['Desde cero: leer una fórmula',
          xpMira('dibujo', 'Antes de las reacciones hay que saber leer una **fórmula**: el nombre corto de una sustancia, escrito con letras y números.', { dib: formula, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
            ['En Átomo y Enlaces viste que los átomos se unen entre sí por medio de enlaces.', { a: 1 }],
            ['Varios átomos unidos forman una molécula. Esta es la molécula del agua.', { b: 1 }],
            ['La fórmula la resume: cada letra mayúscula es un elemento, una clase de átomo.', { c: 1 }],
            ['El número pequeño de abajo se llama subíndice: cuenta los átomos de la letra anterior.', { d: 1 }],
            ['Si una letra no lleva número, hay un solo átomo de ese elemento.', { e: 1 }],
            ['Lee esta: CO₂ tiene un carbono y dos oxígenos. Es el dióxido de carbono.', { g: 1 }],
          ], 'Fórmula: las letras dicen qué átomos hay; el subíndice, cuántos de cada uno.'),
          xpHaz('dibujo', 'El metano, el gas de la estufa, es **CH₄**. Arma su molécula: pon cuántos átomos de cada clase lleva.', { dib: arma, v: { c: 3, h: 1 }, metas: { c: 1, h: 4 }, alto: 232,
            manijas: [{ k: 'c', min: 0, max: 4, paso: 1, et: 'átomos de carbono, C' }, { k: 'h', min: 0, max: 6, paso: 1, et: 'átomos de hidrógeno, H' }], pista: 'Lee la fórmula letra por letra: mira cuál lleva número pequeño y cuál no.' }, 'CH₄: un carbono, porque no lleva número, y cuatro hidrógenos, por el subíndice 4.')],
      ],
      luego: {
        'Físico o químico': [['Paso a paso: las señales de una reacción',
          xpMira('dibujo', 'Una reacción no se ve átomo por átomo, pero deja **señales**. Aprende a reconocer las cuatro más comunes.', { dib: senales, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Hay cuatro señales que hacen sospechar que ocurrió una reacción química.', {}],
            ['Uno: sale un gas que antes no estaba, como al echar limón sobre una cáscara de huevo.', { a: 1 }],
            ['Dos: cambia el color, como la manzana partida que se oscurece.', { b: 1 }],
            ['Tres: aparece un sólido dentro de un líquido. Ese sólido se llama precipitado.', { c: 1 }],
            ['Cuatro: sale calor o luz sin que nadie caliente, como en una fogata.', { d: 1 }],
            ['Son pistas, no pruebas: el agua que hierve burbujea y sigue siendo agua.', { e: 1 }],
          ], 'Gas, color, sólido nuevo, calor o luz: señales. La prueba es que haya una sustancia nueva.'),
          xpHaz('hoja', 'Toca las **dos** situaciones donde la señal sí viene de una **reacción**.', { modo: 'toca', meta: [0, 2], paras: [['Una reja a la intemperie se cubre de un polvo rojizo'], ['Una gaseosa recién destapada suelta burbujas'], ['Al mezclar dos líquidos transparentes aparece un polvo blanco'], ['Un charco se seca al sol']], pista: 'Pregunta en cada caso si al final hay una sustancia que antes no estaba.' }, 'El óxido y el polvo blanco son sustancias nuevas; el gas de la gaseosa ya estaba disuelto.')]],
        'Los átomos se reacomodan': [
          ['Paso a paso: coeficiente y subíndice',
            xpMira('dibujo', 'En una ecuación hay números grandes y números pequeños. El grande se llama **coeficiente** y el pequeño, **subíndice**.', { dib: coefSub, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 194 }, [
              ['En una ecuación aparecen dos clases de números. No hacen lo mismo.', { a: 1 }],
              ['El número grande de adelante es el coeficiente: dice cuántas moléculas hay.', { b: 1 }],
              ['Aquí hay tres moléculas de agua oxigenada, H₂O₂, completas e iguales.', { c: 1 }],
              ['El subíndice vive dentro de la fórmula: cuenta los átomos de cada molécula.', { d: 1 }],
              ['Para contar átomos se multiplican: tres moléculas por dos hidrógenos son seis.', { e: 1 }, '$3 \\times 2 = 6$'],
              ['En 2KNO₃ hay dos potasios, dos nitrógenos y seis oxígenos.', { g: 1 }, '$2 \\times 3 = 6$'],
            ], 'Coeficiente: cuántas moléculas. Subíndice: cuántos átomos en cada una. Para contar, se multiplican.'),
            xpHaz('dibujo', 'El amoníaco es **NH₃**. Mueve el **coeficiente** hasta que haya **12 átomos de hidrógeno** en total.', { dib: amoniacos, v: { n: 1 }, metas: { n: 4 }, alto: 196,
              manijas: [{ k: 'n', min: 1, max: 6, paso: 1, et: 'coeficiente' }], pista: 'Cada molécula trae los hidrógenos que dice su subíndice: mira cuántas moléculas hacen falta.' }, '$4 \\times 3 = 12$: cuatro moléculas con tres hidrógenos cada una. El subíndice no se tocó.')],
          ['Paso a paso: balancear contando átomos',
            simMira('reacciones-balanza-fe', '**Balancear** una ecuación es buscar los coeficientes que dejan los mismos átomos antes y después. Mira cómo se hace.', {}, [
              ['Balancear es poner coeficientes hasta tener los mismos átomos a los dos lados.', {}],
              ['Cuenta primero. Hierro: uno y uno. Cloro: dos antes y tres después. No cuadra.', {}],
              ['Dos y tres caben ambos en seis. Con tres Cl₂ hay seis cloros antes.', { b: 3 }],
              ['Con dos FeCl₃ también hay seis cloros después. El cloro ya cuadra.', { c: 2 }],
              ['Pero ahora hay dos hierros después y uno solo antes. Falta ajustar el hierro.', {}],
              ['Con dos Fe todo queda igual: dos hierros y seis cloros en cada lado.', { a: 2 }],
              ['Solo se cambian coeficientes. Tocar un subíndice cambiaría la sustancia.', {}],
            ], 'Cuenta cada átomo a los dos lados, ajusta un coeficiente a la vez y vuelve a contar.'),
            simHaz('reacciones-balanza-al', 'El aluminio se une al oxígeno: Al + O₂ → Al₂O₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños.',
              { hasta: c => c.ok && c.min, sol: { a: 4, b: 3, c: 2 } }, 'Seis oxígenos a cada lado piden 3 O₂ y 2 Al₂O₃; eso deja cuatro aluminios: 4 Al.')],
        ],
        'Más difícil: abierto o cerrado': [
          ['Paso a paso: las clases de reacción',
            xpMira('dibujo', 'Las reacciones se clasifican. Aquí están las tres **clases** más preguntadas y las dos palabras sobre el **calor**.', { dib: clases, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Las reacciones se agrupan en familias según lo que entra y lo que sale.', {}],
              ['Síntesis: varias sustancias se juntan en una sola. Hierro y azufre dan sulfuro de hierro.', { a: 1 }],
              ['Descomposición: una sola se separa en varias. La electricidad separa el agua en dos gases.', { b: 1 }],
              ['Combustión: algo se une con oxígeno muy rápido y suelta calor y luz, como una fogata.', { c: 1 }],
              ['Exotérmica es la reacción que suelta calor: el recipiente se calienta solo.', { d: 1 }],
              ['Endotérmica es la que absorbe calor: toma energía de afuera para ocurrir.', { e: 1 }],
              ['Toda combustión es exotérmica. Hornear un pan, en cambio, pide calor todo el tiempo.', {}],
            ], 'Síntesis: varias dan una. Descomposición: una da varias. Combustión: con oxígeno. Exo suelta calor; endo lo absorbe.'),
            xpHaz('hoja', 'Pon al margen la clase de cada reacción.', { modo: 'margen', rotulos: ['síntesis', 'descomposición', 'combustión'], meta: [2, 0, 1], paras: [['El gas propano arde en un asador y da llama azul'], ['El magnesio y el cloro se unen y forman un solo compuesto'], ['Al calentar piedra caliza sale un gas y queda cal']], pista: 'Cuenta cuántas sustancias entran y cuántas salen, y mira si algo arde con oxígeno.' }, 'Arder con oxígeno es combustión; dos que dan una, síntesis; una que da dos, descomposición.')],
          ['Paso a paso: cuatro sustancias, el oxígeno al final',
            simMira('reacciones-balanza-propano', 'Cuando algo se quema hay **cuatro sustancias** y el oxígeno sale repartido. El orden que ayuda: carbono, hidrógeno y, al final, oxígeno.', {}, [
              ['El propano de la pipeta arde: C₃H₈ más O₂ da CO₂ y agua. Hay tres clases de átomos.', {}],
              ['Truco: deja de último el oxígeno, porque aparece en dos productos a la vez.', {}],
              ['Carbono: hay tres antes. Se ponen tres CO₂ para tener tres después.', { c: 3 }],
              ['Hidrógeno: hay ocho antes. Cuatro moléculas de agua traen ocho.', { d: 4 }],
              ['Ahora el oxígeno: seis en los CO₂ y cuatro en las aguas. Son diez.', {}, '$3 \\times 2 + 4 = 10$'],
              ['Diez oxígenos antes son cinco moléculas de O₂. Todo queda igual a los dos lados.', { b: 5 }],
            ], 'En una combustión: primero el carbono, luego el hidrógeno y de último el oxígeno, que está en dos productos.'),
            simHaz('reacciones-balanza-eteno', 'El eteno, el gas que madura las frutas, arde: C₂H₄ + O₂ → CO₂ + H₂O. Mueve los **coeficientes** hasta balancearla.',
              { mueve: ['b', 'c', 'd'], hasta: c => c.ok && c.min, sol: { b: 3, c: 2, d: 2 } }, 'Dos carbonos: 2 CO₂. Cuatro hidrógenos: 2 H₂O. Oxígenos: $4 + 2 = 6$, o sea 3 O₂.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre las reacciones. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: para cuadrar los átomos, cambiar el número pequeño de la fórmula.', { a1: 1 }],
              ['No se puede: H₂O con otro oxígeno es H₂O₂, agua oxigenada, otra sustancia.', { b1: 1 }],
              ['Segunda: creer que al quemar un papel su masa se destruye, porque queda poca ceniza.', { a2: 1 }],
              ['La masa no se pierde: se fue al aire como gases. Encerrados, la balanza no cambia.', { b2: 1 }],
              ['Tercera: creer que toda burbuja o todo cambio de color es una reacción.', { a3: 1 }],
              ['El agua que hierve burbujea y sigue siendo agua. La prueba es una sustancia nueva.', { b3: 1 }],
            ], 'Se cambian coeficientes, nunca subíndices; la masa no se destruye, se va como gas; una señal no es prueba.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Para balancear se ajusta el número que va delante de cada fórmula'], ['Si a CO se le cambia el subíndice y queda CO₂, sigue siendo la misma sustancia'], ['Al quemar una hoja en un frasco sellado, el frasco pesa lo mismo al final'], ['Si un líquido burbujea, con seguridad hubo una reacción']], pista: 'Revisa qué número se puede tocar y si en cada caso algo entra o sale del recipiente.' }, 'Los coeficientes se ajustan y, con todo encerrado, la masa se conserva. CO y CO₂ son sustancias distintas.')],
        ],
      },
      practica: {
        'Paso a paso: las señales de una reacción': ['reacciones-misma-o-nueva'],
        'Paso a paso: coeficiente y subíndice': ['reacciones-cuenta-atomos'],
        'Paso a paso: balancear contando átomos': ['reacciones-balanza-atomos'],
        'Más difícil: abierto o cerrado': ['reacciones-humo-pesa'],
        'Paso a paso: cuatro sustancias, el oxígeno al final': ['reacciones-quemador-propano', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Sustancias nuevas con los mismos átomos: se cuentan con coeficiente y subíndice, se balancea y la masa se conserva.',
    });
  }

  // ================================================================================================ 2 · estequiometría
  {
    // Las masas de la tabla periódica y la suma de una fórmula.
    const masaMolar = (v, K) => {
      let h = '', hu = '', sa = '';
      [['H', 1], ['C', 12], ['N', 14], ['O', 16]].forEach(([e, m], i) => { h += K.f(v.a, K.r(24 + i * 78, 8, 58, 44, 'fc', 8) + K.t(53 + i * 78, 28, e, 'b') + K.t(53 + i * 78, 45, m, 's tg')); });
      for (let i = 0; i < 12; i++) { hu += K.c(36 + (i % 6) * 12, 70 + Math.floor(i / 6) * 12, 4, 'fc'); sa += K.c(196 + (i % 6) * 17, 68 + Math.floor(i / 6) * 17, 7.5, 'fo'); }
      h += K.f(v.b, hu + K.t(66, 108, 'doce huevos', 's tm') + sa + K.t(238, 108, 'doce sandías', 's tm'));
      h += K.f(v.c, K.c(26, 148, 6, 'fc') + K.c(40, 154, 6, 'fc') + K.c(54, 148, 6, 'fc') + bola(K, 40, 136, 'N', 11) + K.t(190, 140, 'NH₃: 14 + 3 × 1 = 17', ''));
      h += K.f(v.d, K.t(190, 160, 'un mol de amoníaco: 17 g', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'CaCO₃: 40 + 12 + 3 × 16 = 100', '') + K.t(170, 208, 'un mol de caliza: 100 g', 's tg'));
    };
    // Una molécula de O₂ sobre una balanza.
    const pesaO2 = (v, K) => bola(K, 152, 44, 'O', 18) + bola(K, 188, 44, 'O', 18) + K.t(152, 82, '16', 's tm') + K.t(188, 82, '16', 's tm') + K.r(90, 90, 160, 8, 'fz', 3) + K.r(120, 100, 100, 30, 'fc', 6) + K.t(170, 121, `${R(v.g)} g`, 'b tg');
    // De gramos a moles (repartir en paquetes) y de moles a gramos (juntar paquetes).
    const gramosMoles = (v, K) => {
      let h = K.f(v.a, K.r(14, 14, 96, 60, 'fa', 10) + K.t(62, 40, 'agua', 's') + K.t(62, 62, '90 g', 'b'));
      h += K.f(v.b, K.t(62, 92, 'cada mol: 18 g', 's tg'));
      let p = '', q = '';
      for (let i = 0; i < 5; i++) p += K.r(126 + i * 42, 24, 36, 36, 'fg', 6) + K.t(144 + i * 42, 47, '18', 's');
      for (let i = 0; i < 3; i++) q += K.r(20 + i * 42, 118, 36, 36, 'fo', 6) + K.t(38 + i * 42, 141, '40', 's');
      h += K.f(v.c, p) + K.f(v.d, K.t(228, 92, '90 ÷ 18 = 5 moles', ''));
      h += K.f(v.e, q + K.t(80, 174, 'NaOH: 3 moles', 's tm'));
      return h + K.f(v.g, K.t(238, 142, '3 × 40 = 120 g', 'b to'));
    };
    const paquetes = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, 'meta: 132 g', 's tm');
      for (let i = 0; i < n; i++) h += K.r(37 + i * 46, 32, 40, 40, 'fg', 6) + K.t(57 + i * 46, 57, '44 g', 's');
      return h + K.t(170, 104, `${n} × 44 = ${n * 44} g`, 'b');
    };
    // Una fábrica de bicicletas: dos ruedas y un marco por bicicleta.
    const bicis = (v, K) => {
      const k = R(v.k);
      let h = K.f(v.a, K.t(170, 20, 'receta: 2 ruedas + 1 marco → 1 bici', 's tm')), b = '';
      for (let i = 0; i < 10; i++) b += K.c(35 + i * 30, 46, 9, i < 2 * k ? 'fn d' : 'fz');
      for (let i = 0; i < 7; i++) b += K.p([[26 + i * 30, 86], [44 + i * 30, 86], [35 + i * 30, 68]], i < k ? 'fn d' : 'fa');
      h += K.f(v.b, b);
      for (let i = 0; i < k; i++) { const x = 50 + i * 60; h += K.c(x - 13, 122, 9, 'fz') + K.c(x + 13, 122, 9, 'fz') + K.p([[x - 13, 122], [x + 13, 122], [x, 104]], 'fa'); }
      h += K.f(v.d, K.r(14, 142, 312, 24, 'ff', 8) + K.t(170, 159, 'ruedas: se acabaron · reactivo límite', 's'));
      return h + K.f(v.e, K.r(14, 172, 312, 24, 'fo', 8) + K.t(170, 189, 'marcos: sobran 2 · están en exceso', 's'));
    };
    // Gramos → moles → receta → gramos, con el magnesio.
    const cadena = (v, K) => {
      const caja = (x, f, a, b, t) => K.r(x, 38, 66, 52, 'fc d', 8) + K.f(f, K.r(x, 38, 66, 52, t, 8) + K.t(x + 33, 60, a, '') + K.t(x + 33, 79, b, 's'));
      let h = K.t(170, 22, '2 Mg + O₂ → 2 MgO', 'b');
      h += caja(8, v.a, '48 g', 'de Mg', 'fg') + caja(94, v.b, '2 mol', 'de Mg', 'fa') + caja(180, v.c, '2 mol', 'de MgO', 'fa') + caja(266, v.d, '80 g', 'de MgO', 'fo');
      h += K.f(v.b, K.ar(76, 64, 92, 64, 'lg') + K.t(84, 110, '÷ 24', 's tg')) + K.f(v.c, K.ar(162, 64, 178, 64, 'la') + K.t(170, 110, 'receta 2 : 2', 's ta')) + K.f(v.d, K.ar(248, 64, 264, 64, 'lo') + K.t(256, 110, '× 40', 's to'));
      h += K.t(170, 134, 'Mg: 24 · O: 16 · MgO: 40', 's tm');
      return h + K.f(v.e, K.r(30, 146, 280, 28, 'fo', 8) + K.t(170, 165, '48 g de Mg + 32 g de O₂ = 80 g', 's'));
    };
    // Lo esperado y lo obtenido.
    const rinde = (v, K) => {
      let h = K.f(v.a, K.t(30, 28, 'esperado: 50 g', 's tm', 'start') + K.r(30, 36, 250, 24, 'fc', 6));
      h += K.f(v.b, K.t(30, 86, 'obtenido: 40 g', 's to', 'start') + K.r(30, 94, 200 * Math.min(1, v.b), 24, 'fo', 6));
      h += K.f(v.c, K.t(170, 146, '40 ÷ 50 = 0.8', 'b tg')) + K.f(v.d, K.t(170, 172, '0.8 × 100 = 80 %', 'b to'));
      return h + K.f(v.e, K.t(170, 196, 'algo se pega, se riega o no reacciona', 's tm'));
    };
    const obtenido = (v, K) => {
      const o = R(v.o);
      return K.t(30, 24, 'esperado: 20 g', 's tm', 'start') + K.r(30, 32, 260, 22, 'fc', 6) + K.t(30, 78, `obtenido: ${o} g`, 's to', 'start') + K.r(30, 86, 13 * o, 22, 'fo', 6) + K.t(170, 132, `rendimiento: ${o * 5} %`, 'b');
    };
    // Tres ideas equivocadas, como situaciones.
    const errores = creePasa([
      [(K, x, y) => K.r(x - 44, y - 12, 32, 26, 'fz', 4) + K.t(x, y + 6, '=', 'b') + K.r(x + 12, y - 12, 32, 26, 'fz', 4), 'todo mol pesa lo mismo',
        (K, x, y) => K.r(x - 48, y - 6, 36, 20, 'fz', 4) + K.t(x - 30, y + 8, '12 g', 's') + K.r(x + 4, y - 14, 46, 28, 'fg', 4) + K.t(x + 27, y + 5, '56 g', 's'), 'pesan 12 g y 56 g'],
      [(K, x, y) => K.t(x, y + 6, '2 g + 1 g', 'b'), 'los coeficientes: gramos', (K, x, y) => K.t(x, y + 6, '2 mol + 1 mol', 'b'), 'son moles, no gramos'],
      [(K, x, y) => [0, 1, 2, 3, 4, 5].map(i => K.c(x - 35 + i * 14, y - 6, 5, 'fa')).join('') + [0, 1, 2, 3].map(i => K.c(x - 21 + i * 14, y + 9, 5, 'fg')).join(''), 'limita: menos moles',
        (K, x, y) => K.t(x, y + 6, '6 ÷ 3 = 2 · 4 ÷ 1 = 4', ''), 'limita: menos recetas'],
    ]);

    xpDetalla('icf-cn-reacciones-2', {
      luego: {
        'Desde cero: contar por paquetes': [
          ['Paso a paso: la masa molar, sumando átomos',
            xpMira('dibujo', 'Un mol de cada sustancia pesa distinto. Ese peso se llama **masa molar** y se calcula sumando los átomos de la fórmula.', { dib: masaMolar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Una docena de huevos y una de sandías tienen doce cosas, pero no pesan igual.', { b: 1 }],
              ['Con los moles pasa lo mismo: igual número de partículas, distinta masa.', {}],
              ['La tabla periódica trae la masa de cada átomo: hidrógeno 1, carbono 12, nitrógeno 14, oxígeno 16.', { a: 1 }],
              ['Ese número, puesto en gramos, es lo que pesa un mol de esos átomos.', {}],
              ['Para una molécula se suman sus átomos. Amoníaco, NH₃: catorce más tres por uno.', { c: 1 }, '$14 + 3 \\times 1 = 17$'],
              ['Un mol de amoníaco pesa 17 gramos. Eso se llama su masa molar.', { d: 1 }],
              ['La piedra caliza, CaCO₃, con calcio de 40: su masa molar es 100 gramos.', { e: 1 }, '$40 + 12 + 3 \\times 16 = 100$'],
            ], 'Masa molar: suma las masas de los átomos de la fórmula; cada subíndice multiplica la de su átomo.'),
            xpHaz('dibujo', 'El gas oxígeno es **O₂** y cada átomo de O vale 16. Pon en la balanza los **gramos** que pesa un mol de O₂.', { dib: pesaO2, v: { g: 10 }, metas: { g: 32 }, alto: 200,
              manijas: [{ k: 'g', min: 0, max: 60, paso: 2, et: 'masa de un mol de O₂ (g)' }], pista: 'Mira cuántos átomos trae la molécula y cuánto vale cada uno.' }, '$2 \\times 16 = 32$ g: el subíndice 2 dice que la molécula lleva dos átomos de oxígeno.')],
          ['Paso a paso: de gramos a moles y de vuelta',
            xpMira('dibujo', 'Las balanzas dan **gramos**, pero las recetas de la química van en **moles**. Hay que saber pasar de unos a otros.', { dib: gramosMoles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 188 }, [
              ['Pasar de gramos a moles es preguntar cuántos paquetes caben.', { a: 1 }],
              ['Hay 90 gramos de agua, y cada mol de agua pesa 18 gramos.', { b: 1 }],
              ['Se reparten los 90 gramos en paquetes de 18: caben cinco.', { c: 1 }],
              ['Gramos entre masa molar: 90 entre 18 son 5 moles.', { d: 1 }, '$90 \\div 18 = 5$'],
              ['Al revés se multiplica. Tres moles de soda cáustica, NaOH, de 40 gramos cada uno.', { e: 1 }],
              ['Moles por masa molar: 3 por 40 son 120 gramos.', { g: 1 }, '$3 \\times 40 = 120$'],
            ], 'De gramos a moles se divide entre la masa molar; de moles a gramos se multiplica por ella.'),
            xpHaz('dibujo', 'Hay **132 g** de dióxido de carbono, y cada mol de CO₂ pesa **44 g**. Pon cuántos **moles** son.', { dib: paquetes, v: { n: 1 }, metas: { n: 3 }, alto: 190,
              manijas: [{ k: 'n', min: 0, max: 6, paso: 1, et: 'moles de CO₂' }], pista: 'Ve agregando paquetes de un mol hasta juntar la masa que hay.' }, '$132 \\div 44 = 3$ moles: caben tres paquetes de 44 g.')],
        ],
        'La receta': [['Paso a paso: balancear antes de usar la receta',
          simMira('reacciones-balanza-nh3', 'Los coeficientes son la receta, pero solo valen si la ecuación está **balanceada**. Mira un caso donde un lado trae 3 y el otro 2.', {}, [
            ['Una receta solo sirve con la ecuación balanceada. Primero se balancea; después se calcula.', {}],
            ['El amoníaco se separa en nitrógeno e hidrógeno. Hay tres hidrógenos antes y dos después.', {}],
            ['Tres y dos caben ambos en seis: se ponen dos NH₃, que traen seis hidrógenos.', { a: 2 }],
            ['Y tres H₂, que también traen seis. El hidrógeno ya cuadra.', { c: 3 }],
            ['Nitrógeno: dos antes y dos después. No hay que tocar nada más.', {}],
            ['La receta quedó lista: dos de amoníaco dan una de nitrógeno y tres de hidrógeno.', {}],
          ], 'Si un átomo aparece de a 3 y de a 2, llévalos ambos a 6. Con la ecuación balanceada ya hay receta.'),
          simHaz('reacciones-balanza-alumina', 'El aluminio de las latas se saca separando su óxido con electricidad: Al₂O₃ → Al + O₂. Mueve los **coeficientes** hasta balancearla.',
            { hasta: c => c.ok && c.min, sol: { a: 2, b: 4, c: 3 } }, 'Seis oxígenos a cada lado: 2 Al₂O₃ y 3 O₂. Dos Al₂O₃ traen cuatro aluminios: 4 Al.')]],
        'El que limita': [['Paso a paso: el reactivo límite y el exceso',
          xpMira('dibujo', 'El reactivo que se acaba primero se llama **reactivo límite**; el que sobra está en **exceso**. Míralo en una fábrica de bicicletas.', { dib: bicis, v: { a: 0, b: 0, k: 0, d: 0, e: 0 }, alto: 204 }, [
            ['Una fábrica arma bicicletas: cada una lleva dos ruedas y un marco.', { a: 1 }],
            ['En la bodega hay diez ruedas y siete marcos. ¿Cuántas bicicletas salen?', { b: 1 }],
            ['Se arman una por una. Cada bicicleta gasta dos ruedas y un marco.', { k: 2 }],
            ['Con la quinta se acaban las ruedas. Ya no se puede armar otra.', { k: 5 }],
            ['Lo que se acaba primero es el reactivo límite: decide cuánto producto sale.', { d: 1 }],
            ['Lo que queda sin usar está en exceso: aquí sobran dos marcos.', { e: 1 }],
            ['Ojo: había más ruedas que marcos y, aun así, las ruedas limitaron.', {}],
          ], 'Reactivo límite: el que se acaba primero y fija el producto. El otro queda en exceso.'),
          simHaz('reacciones-limite-co', 'Receta: 2CO + O₂ → 2CO₂. Hay **4** moléculas de O₂. Mueve el **CO** hasta que no sobre nada de ninguno.',
            { v: { nA: 2, nB: 4 }, mueve: ['nA'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nA: 8 },
              predice: { q: 'Hay 4 de O₂. Para que no sobre nada, de CO hacen falta…', ops: ['2', '4', '8'], bien: 2, porque: 'Cada O₂ gasta dos CO: para 4 de O₂ van 8 de CO.' } },
            'Para gastar 4 de O₂ hacen falta 8 de CO: salen 4 recetas y 8 moléculas de CO₂.')]],
        'Más difícil: de gramos a gramos': [
          ['Paso a paso: gramos, moles, receta y gramos',
            xpMira('dibujo', 'De gramos de un reactivo a gramos de producto hay **tres pasos**. Míralos despacio con el magnesio, que arde con luz blanca.', { dib: cadena, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
              ['El magnesio arde y forma óxido de magnesio. Hay 48 gramos de magnesio.', { a: 1 }],
              ['Paso uno, a moles: cada mol de magnesio pesa 24 gramos. Son 2 moles.', { b: 1 }, '$48 \\div 24 = 2$'],
              ['Paso dos, la receta: dos de magnesio dan dos de óxido. Salen 2 moles.', { c: 1 }],
              ['Paso tres, a gramos: cada mol de óxido pesa 40. Son 80 gramos.', { d: 1 }, '$2 \\times 40 = 80$'],
              ['Compruébalo con la masa: 48 de magnesio más 32 de oxígeno dan 80.', { e: 1 }, '$48 + 32 = 80$'],
              ['Nunca se pasa directo de gramos a gramos: en la mitad siempre van los moles.', {}],
            ], 'Tres pasos: gramos a moles (dividir), receta en moles, y moles a gramos (multiplicar).'),
            xpHaz('casillas', 'La piedra caliza se descompone: CaCO₃ → CaO + CO₂. Hay **200 g** de CaCO₃ (100 g por mol); el CO₂ pesa 44 g por mol.', { filas: [{ tex: 'moles de $CaCO_3$', r: '2' }, { tex: 'gramos de $CO_2$ que salen', r: '88 g' }, { tex: 'gramos de $CaO$ que quedan', r: '112 g' }], fichas: ['2', '88 g', '112 g', '200 g', '44 g', '4.5'], pista: 'Divide los gramos entre la masa molar; la receta es uno a uno; al final multiplica y resta.' }, '$200 \\div 100 = 2$ moles; $2 \\times 44 = 88$ g de CO₂ y quedan $200 - 88 = 112$ g de CaO.')],
          ['Paso a paso: el rendimiento',
            xpMira('dibujo', 'El **rendimiento** dice qué parte de lo que se esperaba se obtuvo de verdad. Se da en porcentaje.', { dib: rinde, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
              ['La cuenta con la receta dice cuánto producto debería salir: lo esperado.', { a: 1 }],
              ['En el laboratorio casi siempre sale menos: eso es lo obtenido.', { b: 1 }],
              ['El rendimiento compara los dos: lo obtenido entre lo esperado.', { c: 1 }, '$40 \\div 50 = 0.8$'],
              ['Por cien, queda en porcentaje: el rendimiento fue del 80 %.', { d: 1 }, '$0.8 \\times 100 = 80$'],
              ['Sale menos porque algo se queda pegado, se riega o no alcanza a reaccionar.', { e: 1 }],
              ['Nunca pasa de 100 %: no puede salir más de lo que permite la receta.', {}],
            ], 'Rendimiento: lo obtenido entre lo esperado, por cien. Nunca supera el 100 %.'),
            xpHaz('dibujo', 'La receta prometía **20 g** de jabón. Pon cuántos gramos se **obtuvieron** si el rendimiento fue del **90 %**.', { dib: obtenido, v: { o: 8 }, metas: { o: 18 }, alto: 200,
              manijas: [{ k: 'o', min: 0, max: 20, paso: 1, et: 'gramos obtenidos' }], lee: v => `$${R(v.o)} \\div 20 = ${XPK.sig(R(v.o) / 20)}$`, pista: 'Busca primero cuánto es el 10 % de lo esperado.' }, '$18 \\div 20 = 0.9$, o sea 90 %: de cada 10 g esperados salieron 9.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre los moles. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un mol de cualquier sustancia pesa lo mismo.', { a1: 1 }],
              ['Un mol tiene igual número de partículas, pero el de hierro pesa más que el de carbono.', { b1: 1 }],
              ['Segunda: leer los coeficientes como gramos. Dos gramos con un gramo, y listo.', { a2: 1 }],
              ['Los coeficientes cuentan moles. Para usar gramos, primero se pasa a moles.', { b2: 1 }],
              ['Tercera: creer que limita el reactivo que tiene menos cantidad.', { a3: 1 }],
              ['Limita el que da menos recetas: seis entre tres son dos; cuatro entre uno, cuatro.', { b3: 1 }],
            ], 'Un mol no pesa igual en todo; los coeficientes son moles; limita el que da menos recetas.'),
            simHaz('reacciones-limite-al', 'Receta: 2Al + 3Cl₂ → 2AlCl₃. Hay 6 de cada uno. Sube el **cloro** hasta que no sobre **nada**.',
              { v: { nA: 6, nB: 6 }, mueve: ['nB'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nB: 9 },
                predice: { q: 'Receta: 2Al + 3Cl₂. Hay 6 de cada uno. ¿Cuál se acaba primero?', ops: ['el Al', 'el Cl₂', 'ninguno'], bien: 1, porque: 'Cada receta gasta 3 de Cl₂ y solo 2 de Al: el cloro se va más rápido.' } },
              'Con 6 de Al salen 3 recetas, y 3 recetas gastan $3 \\times 3 = 9$ de Cl₂.')],
        ],
      },
      practica: {
        'Paso a paso: la masa molar, sumando átomos': ['reacciones-masa-molar'],
        'Paso a paso: de gramos a moles y de vuelta': ['reacciones-gramos-moles'],
        'Paso a paso: balancear antes de usar la receta': ['reacciones-receta-oxido'],
        'Paso a paso: el reactivo límite y el exceso': ['reacciones-limite-tanques'],
        'Paso a paso: gramos, moles, receta y gramos': ['reacciones-electrolisis-gramos'],
        'Paso a paso: el rendimiento': ['completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Masa molar, de gramos a moles, la receta balanceada, el reactivo límite y el rendimiento: siempre pasando por moles.',
    });
  }

  // ============================================================================================ 3 · ácidos, bases y pH
  {
    // Los dos iones, el vaso de un ácido y el de una base.
    const iones = (v, K) => {
      const vaso = (x, s, t) => { let q = vasito(K, x, 78, 100, 72, 'fc'); [[22, 114], [56, 108], [80, 126], [38, 136], [68, 138]].forEach(([a, b]) => { q += ion(K, x + a, b, s, t, 11); }); return q; };
      let h = K.f(v.a, ion(K, 60, 30, 'H⁺', 'fF') + K.t(60, 62, 'ion hidrógeno', 's'));
      h += K.f(v.b, ion(K, 170, 30, 'OH⁻', 'fA') + K.t(170, 62, 'ion hidróxido', 's'));
      h += K.f(v.c, K.c(280, 30, 17, 'fo') + K.t(280, 34, 'H₂O', 's') + K.t(280, 62, 'agua', 's'));
      h += K.f(v.d, vaso(30, 'H⁺', 'fF') + K.t(80, 168, 'ácido: suelta H⁺', 's tf'));
      h += K.f(v.e, vaso(210, 'OH⁻', 'fA') + K.t(260, 168, 'base: suelta OH⁻', 's ta'));
      return h + K.f(v.g, K.t(170, 196, 'H⁺ + OH⁻ → H₂O', 'b'));
    };
    // Ácidos y bases de la casa, suaves y fuertes.
    const casa = (v, K) => {
      let h = K.t(87, 18, 'ácidos', 'tf') + K.t(253, 18, 'bases', 'ta') + K.l(170, 8, 170, 130, 'ls');
      h += K.f(v.a, VV.chip(48, 42, 'limón') + VV.chip(122, 42, 'vinagre') + VV.chip(87, 74, 'jugo de naranja'));
      h += K.f(v.b, VV.chip(87, 112, 'ácido de batería', 'ff'));
      h += K.f(v.c, VV.chip(204, 42, 'jabón') + VV.chip(282, 42, 'bicarbonato') + VV.chip(253, 74, 'leche de magnesia'));
      h += K.f(v.d, VV.chip(253, 112, 'destapacañerías', 'fa'));
      h += K.f(v.e, VV.chip(170, 152, 'agua pura: neutra', 'fo'));
      return h + K.f(v.g, K.t(170, 186, 'los fuertes queman: ni tocar ni probar', 's tm'));
    };
    // Contar los pasos entre dos pH: un diez por cada paso.
    const salto = (K, a, b, y, cls, tcls) => { const x1 = 29.5 + a * 20, x2 = 29.5 + b * 20; return `<path class="xl ${cls}" d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 22} ${x2} ${y}"/>` + K.t((x1 + x2) / 2, y - 20, '×10', `s ${tcls}`); };
    const dieces = (v, K) => {
      const k = R(v.k), m = R(v.m);
      let h = K.f(v.a, tira(K, 50));
      for (let i = 0; i < k; i++) h += salto(K, 5 - i, 4 - i, 46, 'lf', 'tf');
      for (let i = 0; i < m; i++) h += salto(K, 9 + i, 10 + i, 46, 'la', 'ta');
      h += K.f(k, K.t(100, 92, `${k} ${k === 1 ? 'paso' : 'pasos'} hacia abajo`, 's tf'));
      h += K.f(v.c, K.r(20, 104, 300, 30, 'ff', 8) + K.t(170, 124, '10 × 10 × 10 = 1 000 veces más H⁺', 's'));
      h += K.f(m, K.t(250, 92, `${m} ${m === 1 ? 'paso' : 'pasos'} hacia arriba`, 's ta'));
      return h + K.f(v.e, K.r(20, 142, 300, 30, 'fa', 8) + K.t(170, 162, '10 × 10 = 100 veces menos H⁺', 's'));
    };
    // Un ácido y una base: el H⁺ y el OH⁻ hacen agua; los otros dos iones, una sal.
    const sal = (v, K) => {
      let h = K.f(v.a, K.t(75, 16, 'ácido: HCl', 's tf') + ion(K, 50, 40, 'Cl⁻', 'fo') + ion(K, 100, 40, 'H⁺', 'fF'));
      h += K.f(v.b, K.t(265, 16, 'base: NaOH', 's ta') + ion(K, 240, 40, 'OH⁻', 'fA') + ion(K, 290, 40, 'Na⁺', 'fg'));
      h += K.f(v.c, K.ar(108, 54, 153, 98, 'lm') + K.ar(232, 54, 187, 98, 'lm') + K.c(170, 112, 19, 'fa') + K.t(170, 116, 'H₂O', 's') + K.t(170, 146, 'agua', 's'));
      h += K.f(v.d, K.ar(46, 58, 138, 170, 'lm') + K.ar(294, 58, 202, 170, 'lm') + ion(K, 156, 180, 'Cl⁻', 'fo', 14) + ion(K, 184, 180, 'Na⁺', 'fg', 14) + K.t(170, 212, 'sal: NaCl, la de cocina', 's'));
      return h + K.f(v.e, K.t(170, 234, 'ácido + base → sal + agua', ''));
    };
    // Corregir un pH: una base lo sube, un ácido lo baja y el agua sola lo acerca a 7.
    const corrige = (v, K) => {
      const x1 = 29.5 + v.p1 * 20, x2 = 29.5 + v.p2 * 20;
      let h = K.f(v.a, tira(K, 78) + K.p([[x1 - 7, 62], [x1 + 7, 62], [x1, 75]], 'fF') + K.t(x1, 54, 'lago', 's tf'));
      h += K.f(v.b, K.t(170, 20, 'lago ácido: se le agrega cal, una base', 's') + K.ar(126, 34, 160, 34, 'lf'));
      h += K.f(v.c, K.p([[x2 - 7, 112], [x2 + 7, 112], [x2, 99]], 'fA') + K.t(x2, 126, 'piscina', 's ta'));
      h += K.f(v.d, K.ar(206, 138, 172, 138, 'la') + K.t(170, 156, 'piscina básica: se le agrega un ácido', 's'));
      return h + K.f(v.e, K.r(20, 168, 300, 30, 'fo', 8) + K.t(170, 188, 'solo agua: se acerca a 7, no lo cruza', 's'));
    };
    // Tres ideas equivocadas, como situaciones. La tira pequeña lleva una marca en un pH y, si hace falta, una flecha a otro.
    const mini = (p, q) => (K, cx, cy) => {
      const x = k => cx - 66 + k * 9;
      let h = '';
      for (let k = 0; k <= 14; k++) h += K.r(x(k), cy - 8, 8, 10, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 2);
      h += K.p([[x(p), cy - 18], [x(p) + 8, cy - 18], [x(p) + 4, cy - 10]], 'fk');
      return h + (q == null ? '' : K.ar(x(p) + 4, cy + 9, x(q) + 4, cy + 9, 'la'));
    };
    const errores = creePasa([
      [mini(12), 'pH 12: «muy ácido»', mini(2), 'ácido es pH bajo: 2'],
      [(K, x, y) => K.t(x, y + 6, 'pH 6 → pH 3: × 2', 'b'), 'apenas el doble de ácido', (K, x, y) => K.t(x, y + 6, '10 × 10 × 10', 'b'), 'mil veces más ácido'],
      [mini(3, 10), 'con agua pasa a ser base', mini(3, 6), 'se acerca a 7 y ahí queda'],
    ]);

    // Esta lección ya lleva dos simulaciones puestas con xpSuma (js/explora-sim-icf-cn.js), que cuenta en XP_SUMA cuántos pasos
    // `simula` tiene. Las cuatro de aquí se anotan en la misma cuenta.
    XP_SUMA['icf-cn-reacciones-3'] = (XP_SUMA['icf-cn-reacciones-3'] || 0) + 4;

    xpDetalla('icf-cn-reacciones-3', {
      luego: {
        'Desde cero: ácido, básico y neutro': [
          ['Paso a paso: los iones H⁺ y OH⁻',
            xpMira('dibujo', 'Detrás de lo agrio y lo resbaloso hay dos **iones**: el H⁺ y el OH⁻. Con ellos se explica todo lo que sigue.', { dib: iones, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['En Átomo y Enlaces viste que un ion es un átomo, o un grupo, con carga eléctrica.', { a: 1 }],
              ['El H⁺ es un hidrógeno que perdió su electrón: quedó con carga positiva.', {}],
              ['El OH⁻ es un oxígeno con un hidrógeno y un electrón de más: carga negativa.', { b: 1 }],
              ['Un ácido es una sustancia que, puesta en agua, suelta iones H⁺.', { d: 1 }],
              ['Una base es la que suelta iones OH⁻, o atrapa los H⁺ que encuentra.', { e: 1 }],
              ['Cuando un H⁺ y un OH⁻ se encuentran, se unen y forman agua.', { c: 1, g: 1 }],
            ], 'Ácido: suelta H⁺ en agua. Base: suelta OH⁻. Un H⁺ con un OH⁻ forman agua.'),
            simHaz('neutraliza', 'En el vaso hay 3 gotas de ácido: 3 H⁺. Agrega **base** hasta que sobren **2 OH⁻**.',
              { v: { ac: 3, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === -2, sol: { ba: 5 } }, 'Tres OH⁻ se unen con los tres H⁺ y forman agua; los otros dos sobran: queda básica.')],
          ['Paso a paso: ácidos y bases de la casa',
            xpMira('dibujo', 'Los ácidos y las bases no son cosa de laboratorio: están en la **cocina** y en el **baño**. Unos son suaves y otros, peligrosos.', { dib: casa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 196 }, [
              ['En la cocina hay ácidos suaves: el limón, el vinagre y el jugo de naranja.', { a: 1 }],
              ['También hay ácidos fuertes, como el de las baterías de carro. Esos queman la piel.', { b: 1 }],
              ['Bases suaves: el jabón, el bicarbonato y la leche de magnesia para la acidez.', { c: 1 }],
              ['Y bases fuertes, como la soda cáustica del destapacañerías. También queman.', { d: 1 }],
              ['El agua pura no es ácida ni básica: es neutra.', { e: 1 }],
              ['Ácido no significa peligroso, ni base significa seguro: depende de qué tan fuerte sea.', { g: 1 }],
            ], 'Ácidos: limón, vinagre. Bases: jabón, bicarbonato. Neutra: agua pura. Los fuertes de ambos lados queman.'),
            xpHaz('hoja', 'Pon al margen qué es cada cosa de la casa.', { modo: 'margen', rotulos: ['ácido', 'base', 'neutra'], meta: [1, 2, 0], paras: [['Leche de magnesia para la acidez del estómago'], ['Agua destilada, sin nada disuelto'], ['Salsa de tomate con vinagre']], pista: 'Piensa si sabe agrio, si se usa para calmar un ácido o si no tiene nada disuelto.' }, 'La leche de magnesia es base, el agua destilada es neutra y el vinagre de la salsa es ácido.')],
          ['Paso a paso: los indicadores',
            simMira('reacciones-indicador', 'Nunca se prueba una sustancia con la lengua. Para saber si es ácida o básica se usa un **indicador**, que avisa con su color.', { s: 3, ind: 0 }, [
              ['Un indicador es una sustancia que cambia de color según sea ácido o base lo que toca.', {}],
              ['El papel tornasol se pone rojo con un ácido, como el jugo de limón.', { s: 0 }],
              ['Y se pone azul con una base, como el agua con jabón.', { s: 5 }],
              ['El jugo de repollo morado es otro indicador: con el limón queda rojo.', { ind: 1, s: 0 }],
              ['Con agua pura sigue morado, su color natural. Así se ve lo neutro.', { s: 3 }],
              ['Con una base, como el agua con jabón, el repollo se vuelve verde.', { s: 5 }],
              ['Y con una base muy fuerte, como el destapacañerías, llega hasta amarillo.', { s: 7 }],
            ], 'Tornasol: rojo con ácido, azul con base. Repollo morado: rojo, morado si es neutro, verde con base.'),
            simHaz('reacciones-indicador', 'Cambia a jugo de **repollo morado** y busca una sustancia que lo ponga **verde**.',
              { v: { s: 1, ind: 0 }, hasta: c => c.rep && c.color === 'verde', sol: { s: 5, ind: 1 } }, 'El repollo morado se pone verde con las bases, como el agua con jabón o el limpiador.')],
        ],
        'Por diez': [['Paso a paso: contar los dieces',
          xpMira('dibujo', 'Cada paso de pH es **por diez**. Para comparar dos sustancias se cuentan los pasos y se multiplica un diez por cada uno.', { dib: dieces, v: { a: 0, k: 0, c: 0, m: 0, e: 0 }, alto: 182 }, [
            ['Para comparar dos pH se cuentan los pasos que hay entre ellos.', { a: 1 }],
            ['De pH 5 a pH 4 hay un paso: diez veces más H⁺.', { k: 1 }],
            ['Hasta pH 2 son tres pasos. Por cada paso, otro diez.', { k: 3 }],
            ['Se multiplican: diez por diez por diez. Mil veces más H⁺, mil veces más ácida.', { c: 1 }, '$10 \\times 10 \\times 10 = 1\\,000$'],
            ['Hacia arriba es al revés: de pH 9 a pH 11 hay dos pasos.', { m: 2 }],
            ['Cien veces más básica, que es lo mismo que cien veces menos H⁺.', { e: 1 }, '$10 \\times 10 = 100$'],
          ], 'Cuenta los pasos y multiplica un 10 por cada uno. Al bajar el pH hay más H⁺; al subir, menos.'),
          simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **100 veces más básica**.',
            { v: { pH: 7 }, hasta: (c, v) => v.pH === 9, sol: { pH: 9 },
              predice: { q: 'Cien veces más básica que el agua pura es pH…', ops: ['5', '9', '107'], bien: 1, porque: 'Cien es 10 · 10: dos pasos hacia el lado básico, de 7 a 9.' } },
            'Dos pasos por encima de 7: pH 9. Hacia arriba, más básica; hacia abajo, más ácida.')]],
        'Neutralizar y diluir': [['Paso a paso: ácido más base da sal y agua',
          xpMira('dibujo', 'Cuando un ácido se encuentra con una base ocurre una **neutralización**. Siempre salen dos cosas: **agua** y una **sal**.', { dib: sal, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 242 }, [
            ['El ácido clorhídrico, HCl, en agua se separa en H⁺ y un ion cloruro, Cl⁻.', { a: 1 }],
            ['La soda cáustica, NaOH, se separa en OH⁻ y un ion sodio, Na⁺.', { b: 1 }],
            ['El H⁺ y el OH⁻ se unen y forman agua: eso es neutralizar.', { c: 1 }],
            ['Los dos iones que quedan, sodio y cloruro, forman una sal: NaCl, la de cocina.', { d: 1 }],
            ['En química, sal es todo compuesto que queda al unir un ácido con una base.', { e: 1 }],
            ['Por eso un antiácido calma la acidez: es una base que gasta el ácido del estómago.', {}],
          ], 'Ácido + base → sal + agua. El H⁺ y el OH⁻ hacen el agua; los otros dos iones, la sal.'),
          simHaz('neutraliza', 'En el vaso hay **8 gotas de base**. Mueve el **ácido** hasta que todo quede convertido en agua y sal.',
            { v: { ac: 3, ba: 8 }, mueve: ['ac'], hasta: c => c.sobra === 0, sol: { ac: 8 } }, 'Ocho H⁺ para ocho OH⁻: se forman ocho aguas y no sobra ninguno. Queda neutra.')]],
        'Más difícil: la curva de una neutralización': [
          ['Paso a paso: subir o bajar el pH',
            xpMira('dibujo', 'Muchas veces hay que **corregir** un pH. Para subirlo, una base; para bajarlo, un ácido; y con agua sola, apenas se acerca a 7.', { dib: corrige, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p1: 5, p2: 9 }, alto: 206 }, [
              ['Muchas cosas necesitan un pH justo: un cultivo, una piscina, el agua de un lago.', { a: 1 }],
              ['La lluvia ácida dejó un lago en pH 5. Para subirlo se le agrega cal, que es una base.', { b: 1, p1: 6.5 }],
              ['El agua de una piscina con pH 9 está básica. Para bajarlo se agrega un ácido.', { c: 1 }],
              ['Con el ácido baja hacia 7. Siempre se usa lo contrario de lo que sobra.', { d: 1, p2: 7 }],
              ['Agregar solo agua diluye: acerca el pH a 7, pero nunca lo pasa al otro lado.', { e: 1 }],
              ['Y siempre de a poco y midiendo, porque cerca de 7 unas gotas lo cambian mucho.', {}],
            ], 'pH muy bajo: agrega una base. pH muy alto: agrega un ácido. El agua sola acerca a 7 sin cruzarlo.'),
            xpHaz('hoja', 'Pon al margen qué conviene agregar en cada caso.', { modo: 'margen', rotulos: ['una base suave', 'un ácido suave', 'nada: ya está bien'], meta: [1, 2, 0], paras: [['Un jabón líquido salió con pH 11 y debe quedar cerca de 7'], ['Un estanque de peces está en pH 7, justo lo que necesitan'], ['Un jugo quedó con pH 2 y se quiere menos agrio']], pista: 'Mira de qué lado del 7 está cada uno y hacia dónde debe moverse.' }, 'El jabón está muy básico: ácido. El jugo, muy ácido: base. El estanque ya está en su punto.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre el pH. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un pH más alto significa más ácido.', { a1: 1 }],
              ['Es al revés: los ácidos están por debajo de 7. Entre más bajo, más ácido.', { b1: 1 }],
              ['Segunda: creer que pH 3 es apenas el doble de ácido que pH 6.', { a2: 1 }],
              ['Son tres pasos, y cada paso es por diez: mil veces más ácido.', { b2: 1 }],
              ['Tercera: creer que, con mucha agua, un ácido termina convertido en base.', { a3: 1 }],
              ['El agua solo lo diluye: el pH se acerca a 7 y ahí se queda.', { b3: 1 }],
            ], 'pH bajo es ácido; cada paso vale por diez; diluir acerca a 7 pero no cambia de lado.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una sustancia de pH 2 es más ácida que una de pH 5'], ['Entre pH 8 y pH 10 hay el doble de H⁺'], ['Un vinagre muy aguado sigue por debajo de pH 7'], ['Todo lo que tiene pH mayor que 7 es seguro para la piel']], pista: 'Recuerda de qué lado están los ácidos, cuánto vale cada paso y qué hace el agua.' }, 'Menor pH, más ácido; y un ácido diluido se acerca a 7 sin pasar. Las bases fuertes también queman.')],
        ],
      },
      practica: {
        'Paso a paso: los indicadores': ['reacciones-repollo-tubos'],
        'Paso a paso: contar los dieces': ['reacciones-dieces-escala'],
        'Neutralizar y diluir': ['reacciones-diluye-limon'],
        'Paso a paso: ácido más base da sal y agua': ['reacciones-antiacido-justo'],
        'Paso a paso: subir o bajar el pH': ['reacciones-acuario-ajusta', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Ácido suelta H⁺ y base OH⁻; el indicador los delata; cada paso de pH es por diez; ácido más base da sal y agua.',
    });
  }
}
;
//#archivo js/explora-det-icf-en-avisos.js
// Lecciones muy detalladas del mundo «icf-en-avisos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés (solo lo del mundo «Primeros Pasos»): la explicación va en español, cada palabra en inglés está a la
// vista cuando se nombra, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ====================================================================================================== 1 · Signs and notices
  xpDetalla('icf-en-avisos-1', {
    antes: [
      ['Desde cero: cómo se lee un letrero',
        mira('Empecemos desde cero. Casi todo letrero tiene un **título** grande y, debajo, el **mensaje**. Mira cómo se llaman en inglés.', [['sign', 'notice'], ['title', 'message'], 'CAR PARK', 'Visitors only'], [
          ['«Sign» es letrero o señal y «notice», aviso. Suenan «sáin» y «nóutis».', [0, 1]],
          ['«Title» es el título: la línea grande que va arriba.', [2]],
          ['«Message» es el mensaje: lo que el aviso quiere decirte.', [3]],
          ['«Car park» es parqueadero. Es el título: dice de qué lugar se habla.', [4], { 2: 'título' }],
          ['«Only» quiere decir solamente: aquí solo parquean los visitantes.', [5], { 3: 'mensaje' }],
          ['Primero se lee el título y después el mensaje, sin afán.', [4, 5]],
        ], 'El título dice el lugar o el asunto; el mensaje, lo que hay que hacer o saber.'),
        mira('Los avisos usan **muy pocas palabras**: se saltan las pequeñas, como en un mensaje corto de celular.', ['STAFF ONLY', 'This door is for staff only.', 'OUT OF ORDER', 'The machine does not work.'], [
          ['«Staff», que suena «staf», es el personal: quienes trabajan en ese lugar.', [0]],
          ['«Staff only» quiere decir solo personal. Es la versión corta.', [0]],
          ['La frase completa dice: esta puerta es solo para el personal.', [1]],
          ['«Out of order» quiere decir dañado: no está funcionando.', [2]],
          ['«The machine does not work» lo explica: la máquina no sirve.', [3]],
          ['«Members» son los socios y «kitchen», la cocina.', []],
          ['Un aviso corto se entiende mejor si lo completas en tu cabeza.', [0, 2]],
        ], 'Los avisos cortos se entienden completándolos en la cabeza.'),
        margen('Pon al margen lo que quiere decir cada aviso.', ['está dañado', 'solo para socios', 'solo para quien trabaja ahí'], [1, 2, 0],
          ['MEMBERS ONLY', 'KITCHEN: STAFF ONLY', 'PHONE OUT OF ORDER'], 'Busca primero la palabra que dice quién puede o cómo está la cosa.',
          '«Members» son los socios, «staff» quienes trabajan ahí y «out of order», dañado.')],
      ['Desde cero: los lugares con avisos',
        mira('Cada aviso vive en un **lugar**. Aprende cómo se llaman en inglés los lugares que más salen.', [['library', 'museum', 'park'], ['bus station', 'airport', 'planes'], ['hospital', 'restaurant', 'classroom'], ['gym', 'office', 'theatre', 'swimming pool']], [
          ['«Library» es biblioteca y «museum», museo. Este suena «miusíam».', [0, 1]],
          ['«Park» es parque: un lugar al aire libre.', [2]],
          ['«Bus station» es la terminal de buses.', [3]],
          ['«Airport» es el aeropuerto, de donde salen los «planes», los aviones.', [4, 5]],
          ['«Hospital» es hospital, «restaurant», restaurante, y «classroom», salón de clase.', [6, 7, 8]],
          ['«Gym», que suena «yim», es gimnasio, y «office», oficina.', [9, 10]],
          ['«Theatre», que suena «zíater», es teatro, y «swimming pool», piscina: allí se nada, «swim».', [11, 12]],
        ], 'Muchos lugares se parecen al español, como hospital o restaurant; otros hay que aprenderlos.'),
        margen('Pon al margen en qué lugar pasa cada cosa.', ['airport', 'museum', 'classroom'], [1, 2, 0],
          ['Aquí se miran cuadros antiguos.', 'Aquí la profesora explica la lección.', 'Aquí aterrizan los aviones.'],
          'Piensa dónde pondrías cada escena y busca su nombre en inglés.', 'Cuadros: museum. Lección: classroom. Aviones: airport.')],
    ],
    luego: {
      '¿Dónde está el aviso?': [
        ['Paso a paso: la palabra que delata el lugar',
          mira('Cuando el aviso no dice dónde está, busca la **palabra delatora**: la que solo cabe en un lugar.', ['Do not feed the monkeys.', 'zoo', 'Collect your medicine here.', 'Fasten your life jacket.', 'boat'], [
            ['«Do not feed the monkeys» quiere decir: no les des comida a los micos.', [0]],
            ['La palabra delatora es «monkeys», micos: eso pasa en un «zoo», un zoológico.', [0, 1], { 0: 'zoo' }],
            ['«Collect» es recoger y «medicine», remedios: eso pasa en una droguería.', [2], { 2: 'droguería' }],
            ['«Fasten your life jacket»: abróchate el chaleco salvavidas.', [3]],
            ['Un chaleco salvavidas se usa en un «boat», un bote.', [3, 4], { 3: 'boat' }],
            ['«Jacket» sola es chaqueta: hay que leer las dos palabras juntas.', [3]],
          ], 'Busca la palabra que solo cabe en un lugar: monkeys, zoo; medicine, droguería; life jacket, bote.'),
          mira('Estas palabras de **personas y cosas** también delatan lugares. Aprende cada una antes de usarla.', [['patient', 'doctor'], ['waiter', 'menu'], ['board', 'lesson'], ['shower', 'get in the water'], ['turn off', 'near'], ['clean', 'after'], ['nurse', 'soup', 'lifeguard']], [
            ['«Patient», que suena «péishent», es paciente: la persona que atiende el «doctor».', [0, 1]],
            ['«Waiter» es mesero y «menu», la carta con los platos.', [2, 3]],
            ['«Board» es el tablero y «lesson», la clase o lección.', [4, 5]],
            ['«Shower» es ducharse y «get in the water», meterse al agua.', [6, 7]],
            ['«Turn off» es apagar y «near», cerca de.', [8, 9]],
            ['«Clean» es limpiar y «after», después de.', [10, 11]],
            ['«Nurse» es enfermera, «soup», sopa, y «lifeguard», salvavidas: cuida a quien nada.', [12, 13, 14]],
          ], 'patient paciente, waiter mesero, board tablero, shower ducharse, turn off apagar, clean limpiar.'),
          margen('Pon al margen dónde verías cada aviso.', ['in a restaurant', 'in a swimming pool', 'in a hospital'], [2, 0, 1],
            ['The nurse will call your name.', 'Soup of the day: chicken.', 'Swim only when the lifeguard is here.'],
            'En cada línea hay una persona o una cosa que solo cabe en un sitio.', 'Nurse: hospital. Soup: restaurante. Lifeguard: piscina.')],
        ['Paso a paso: una pregunta, un aviso',
          mira('Te hacen una pregunta y tienes varios avisos. Primero entiende la **pregunta**; luego busca el título que sirva.', [['Where', 'When', 'What'], ['go in', 'ride a bike', 'leave'], ['ZOO', 'SWIMMING POOL', 'THEATRE'], 'When does the show start?'], [
            ['«Where» pregunta dónde, «When» cuándo y «What» qué.', [0, 1, 2]],
            ['«Go in» es entrar y «ride a bike», montar en bicicleta.', [3, 4]],
            ['«Leave» es irse o salir: así se dice que un bus sale.', [5]],
            ['Lee la pregunta de abajo: «show» es función. Preguntan cuándo empieza.', [9]],
            ['En un «zoo» o en una «swimming pool» no suele haber funciones: fuera.', [6, 7], undefined, [6, 7]],
            ['Una función se ve en el «theatre»: en ese aviso buscarías la respuesta.', [8], { 2: 'aquí se busca' }],
          ], 'Entiende qué preguntan (where, when, what), halla su palabra clave y escoge el título que sirva.'),
          margen('Solo ves los títulos. Pon cada pregunta junto al aviso donde la buscarías.', ['Can I swim at night?', 'Where are the monkeys?', 'When does the plane leave?'], [1, 2, 0],
            ['ZOO', 'AIRPORT', 'SWIMMING POOL'], 'En cada pregunta hay una palabra que solo cabe en uno de los tres títulos.',
            '«Monkeys»: zoo. «Plane»: airport. «Swim»: swimming pool.')],
      ],
      '¿Ordena o informa?': [
        ['Paso a paso: rule o information',
          mira('Un aviso puede traer una **rule**, una regla que debes cumplir, o solo **information**, un dato.', [['rule', 'information'], 'Wear your helmet.', 'The office is on the second floor.', 'Lifts are closed today.'], [
            ['«Rule», que suena «rul», es regla: algo que te piden cumplir.', [0]],
            ['«Information» es información: un dato que solo te cuentan.', [1]],
            ['«Wear your helmet» empieza con un verbo: ponte el casco. Es regla.', [2], { 1: 'rule' }],
            ['«The office is on the second floor» dice que la oficina está en el segundo piso.', [3], { 2: 'information' }],
            ['«Lifts are closed today»: hoy los ascensores están cerrados. Solo informa.', [4], { 3: 'information' }],
          ], 'Rule: te pide hacer o no hacer algo. Information: te cuenta un dato, como un lugar o una hora.'),
          mira('Cada grupo tiene sus **señales**: unas palabras mandan y otras solo cuentan.', [['must', 'No + -ing', 'Please'], 'No talking in the lab.', ['opens', 'is closed', 'is cancelled'], 'The match is cancelled.'], [
            ['«Must» obliga, «No» con un verbo en «-ing» prohíbe y «Please» pide.', [0, 1, 2]],
            ['«No talking in the lab»: no hablar en el laboratorio. Es regla.', [3], { 1: 'rule' }],
            ['«Opens» es abre e «is closed», está cerrado: cuentan cómo está algo.', [4, 5]],
            ['«Is cancelled» quiere decir se canceló: ya no se va a hacer.', [6]],
            ['«The match is cancelled»: se canceló el partido. Solo informa.', [7], { 3: 'information' }],
            ['Pregúntate siempre: ¿me piden hacer algo o me cuentan algo?', [0, 4]],
          ], 'must, no + -ing y please mandan o piden; opens, is closed e is cancelled solo informan.'),
          toca('Toca las **reglas**: las que te piden hacer o no hacer algo.', [0, 2], ['Please close the door.', 'The shop is closed on Mondays.', 'No eating in the lab.', 'The first train leaves at five.'],
            'Mira cómo empieza cada una y si te pide algo a ti.', '«Please close» y «No eating» piden; las otras dos solo dan datos.')],
        ['Paso a paso: biblioteca y parque',
          mira('Los avisos largos usan palabras de **plazos**: cuándo se devuelve algo y qué pasa si te demoras.', [['borrow', 'return'], ['late', 'on time'], 'by Monday', 'If you are late, you pay a fine.', ['need', 'more', 'date']], [
            ['«Borrow» es pedir prestado y «return», devolver lo prestado.', [0, 1]],
            ['«Late» es tarde o con retraso; «on time», a tiempo.', [2, 3]],
            ['«By Monday» quiere decir a más tardar el lunes: antes también vale.', [4]],
            ['«If you are late, you pay a fine»: si te atrasas, pagas una multa.', [5]],
            ['«If» es si, la condición, y «fine», en esta frase, es multa.', [5], { 3: 'if: si' }],
            ['«Need» es necesitar, «more», más, y «date», la fecha.', [6, 7, 8]],
          ], 'borrow pedir prestado, return devolver, late tarde, by a más tardar, if si, need necesitar.'),
          mira('En un **parque** salen estas palabras sobre bicicletas, caminos y mascotas.', [['cycling', 'ride a bike'], ['grass', 'path'], ['on a lead', 'stay'], 'at all times', 'from May to July'], [
            ['«Cycling» es montar en bicicleta: dice lo mismo que «ride a bike».', [0, 1]],
            ['«Grass» es el pasto y «path», que suena «paz», el sendero.', [2, 3]],
            ['«Lead», que suena «lid», es correa: «on a lead» es con correa.', [4]],
            ['«Stay» es quedarse: así se pide no salirse de un sitio.', [5]],
            ['«At all times» quiere decir en todo momento, sin excepción.', [6]],
            ['«From May to July» es desde mayo hasta julio.', [7]],
          ], 'cycling montar en bici, grass pasto, path sendero, on a lead con correa, stay quedarse.'),
          margen('Lee estos avisos nuevos y pon qué quiere decir cada uno.', ['Devuelve la llave a más tardar a las seis.', 'No te salgas del sendero.', 'Las mascotas van con correa.'], [1, 0, 2],
            ['Please stay on the path.', 'Return the key by six.', 'Pets must be on a lead.'], '«Pets» son mascotas y «key», llave: busca de qué habla cada aviso.',
            '«Stay on the path», «return by six» y «on a lead»: tres reglas distintas.')],
        ['Paso a paso: museo, piso mojado y objetos',
          mira('Más palabras de avisos: las de un **museo** y las de un **piso mojado**.', [['free entry', 'enter', 'show your card'], ['ticket office', 'book a visit'], ['group', 'more than six people'], ['DANGER', 'wet floor'], ['stairs', 'until', 'dry'], ['the old ticket', 'more expensive']], [
            ['«Free entry» es entrada gratis, «enter», entrar, y «show your card», muestra tu carné.', [0, 1, 2]],
            ['«Ticket office» es la taquilla y «book a visit», reservar una visita.', [3, 4]],
            ['«Group» es grupo y «more than six people», más de seis personas.', [5, 6]],
            ['«Danger» es peligro y «wet floor», piso mojado.', [7, 8]],
            ['«Stairs» son las escaleras, «until», hasta que, y «dry», seco.', [9, 10, 11]],
            ['«The old ticket» es el tiquete anterior y «more expensive», más caro.', [12, 13]],
          ], 'free entry gratis, show mostrar, book reservar, danger peligro, until hasta que, dry seco.'),
          mira('La oficina de **objetos perdidos** tiene sus propias palabras.', ['LOST AND FOUND', ['lose', 'find'], ['describe', 'collect'], ['get it back', 'nobody'], 'give to charity', ['after one week', 'for ever']], [
            ['«Lost and found» es objetos perdidos: lo que se perdió y se halló.', [0]],
            ['«Lose», que suena «luz», es perder, y «find», encontrar.', [1, 2]],
            ['«Describe» es decir cómo es algo y «collect», recogerlo.', [3, 4]],
            ['«Get it back» es recuperarlo y «nobody», nadie.', [5, 6]],
            ['«Give to charity» es donarlo a quien lo necesita.', [7]],
            ['«After one week» es después de una semana y «for ever», para siempre.', [8, 9]],
          ], 'lose perder, find encontrar, collect recoger, nobody nadie, give to charity donar, for ever siempre.'),
          toca('Perdiste un paraguas. Toca el aviso que dice que **no** lo guardan para siempre.', [0], ['After two weeks, we give things to charity.', 'You can collect your things at the office.', 'Please describe your umbrella.'],
            'Busca el que habla de un plazo y de lo que pasa después.', 'Pasadas dos semanas se dona: no se guarda para siempre.')],
      ],
      'Decirlo con otras palabras': [
        ['Paso a paso: cambiar una palabra',
          mira('Dos palabras distintas pueden decir **lo mismo**. Se llaman sinónimos.', [['start', 'begin'], ['big', 'large'], ['talk', 'speak'], ['finish', 'end']], [
            ['«Start» y «begin» quieren decir lo mismo: empezar.', [0, 1]],
            ['«Big» y «large» son grande.', [2, 3]],
            ['«Talk» y «speak» son hablar.', [4, 5]],
            ['«Finish» y «end» son terminar.', [6, 7]],
            ['Para probar un sinónimo, ponlo en la oración y vuelve a leerla.', [0, 1]],
          ], 'Sinónimos: start y begin, big y large, talk y speak, finish y end.'),
          mira('Hay verbos de **dos palabras**: la palabrita de atrás cambia el sentido del verbo.', [['give', 'give back'], 'pick up', 'shut', ['turn on', 'pay for'], 'Please pick up your litter.'], [
            ['«Give» es dar y «give back», dar de vuelta: entregar lo que es de otro.', [0, 1]],
            ['«Pick up» es recoger algo, como lo que está en el piso.', [2]],
            ['«Shut», que suena «shat», es cerrar una puerta o una tienda.', [3]],
            ['«Turn on» es encender y «pay for», pagar algo.', [4, 5]],
            ['«Please pick up your litter»: recoge tu basura. «Litter» es basura botada.', [6]],
          ], 'give back entregar de vuelta, pick up recoger, shut cerrar, turn on encender, pay for pagar.'),
          margen('Pon junto a cada oración la palabra que sirve **en lugar** de la que va entre comillas.', ['large', 'begins', 'speak'], [1, 2, 0],
            ['The class «starts» at seven.', 'Do not «talk» loudly.', 'We need a «big» box.'], 'Prueba cada palabra en el sitio de la que está entre comillas.',
            '«Starts» es «begins», «talk» es «speak» y «big» es «large».')],
        ['Paso a paso: todas menos una',
          mira('**EXCEPT** quiere decir «excepto». Todas las frases salen en los avisos, **menos una**.', ['EXCEPT', 'A: The lift is broken. Go another way: use the stairs.', 'B: Call this number if you lose your card.', 'Take the stairs because the lift is broken.', 'Phone us about a lost card.', 'Buy a new card online.'], [
            ['«EXCEPT», que suena «iksépt», pide la frase que no está en ningún aviso.', [0]],
            ['«Because» es porque. La frase de las escaleras repite el aviso A.', [3, 1], { 3: 'está en A' }],
            ['«Broken» es dañado y «another way», otro camino: por eso las escaleras.', [1]],
            ['«Phone» como verbo es llamar: dice lo mismo que el aviso B.', [4, 2], { 4: 'está en B' }],
            ['«Buy a new card online» es comprar otra por internet: ningún aviso lo dice.', [5], { 5: 'no está' }],
            ['Gana la frase que no tiene aviso, aunque suene muy lógica.', [5]],
          ], 'EXCEPT: busca el aviso de cada frase; la que ningún aviso dice es la respuesta.'),
          toca('Aviso: «Painting class in room 4. Wear old clothes and bring a towel.» Toca la frase que **no** sale de él.', [2], ['Come in old clothes.', 'Take a towel with you.', 'Pay at the door.', 'Go to room 4.'],
            'Busca cada frase dentro del aviso, una por una.', 'La ropa vieja, la toalla y el salón 4 están; de pagar no se dice nada.')],
        ['Paso a paso: lo dice, se deduce o no está',
          mira('Con avisos vale la idea que ya conoces: algo **está escrito**, **se deduce** o **no aparece**.', ['BANK: Closed on Monday for repairs. Use the cash machine outside.', ['it says so', 'you can deduce it', 'it does not say'], 'The cash machine is outside.', 'You cannot go into the bank on Monday.', 'The bank is very old.', 'This card is good for one visit.'], [
            ['El banco está cerrado por «repairs», arreglos. «Cash machine» es cajero.', [0]],
            ['«It says so» es lo dice. Está escrito: el cajero queda «outside», afuera.', [1, 4], { 2: 'it says so' }],
            ['«You can deduce it»: se deduce. Eso pasa cuando sale de pensar con las pistas.', [2]],
            ['No poder entrar el lunes no está escrito, pero un banco cerrado lo deja ver.', [0, 5], { 3: 'you can deduce it' }],
            ['De la edad del banco nadie habla: «it does not say», no aparece.', [3, 6], { 4: 'it does not say' }],
            ['Ojo: «good for» es sirve para. «Good for one visit»: sirve para una visita.', [7]],
          ], 'it says so: está escrito; you can deduce it: sale de las pistas; it does not say: no hay pista.'),
          margen('Aviso: «Dogs can go into the garden, but not into the café.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['If you come with your dog, you must stay in the garden.', 'The café sells dog food.', 'Dogs cannot go into the café.'],
            'Una repite el aviso casi igual, otra hay que pensarla y de otra no hay pista.',
            'Lo del café está escrito; quedarse en el jardín con el perro se deduce; de la comida no se dice nada.')],
        ['Paso a paso: probar que es falso',
          mira('Si una frase es **falsa**, en los avisos hay una oración que la **desmiente**. Búscala por su palabra clave.', [['Wear safety glasses.', 'Food is not allowed.', 'We close at five.'], 'You can eat in the lab.', 'The lab is open all night.', ['true', 'false']], [
            ['«True» es verdad y «false», falso. «Safety glasses» son gafas de protección.', [5, 6, 0]],
            ['La primera frase dice que puedes comer. La palabra clave es «eat».', [3]],
            ['«Food is not allowed»: no se permite comida. Esa la desmiente.', [1, 3], { 1: 'false' }, [3]],
            ['La segunda dice que abre toda la noche. Busca la hora de cierre.', [4]],
            ['«We close at five»: cerramos a las cinco. Esa la desmiente.', [2, 4], { 2: 'false' }, [4]],
            ['Basta una sola oración: la que dice lo contrario, casi siempre con otras palabras.', [1, 2]],
          ], 'Saca la palabra clave de la frase falsa, búscala y halla la oración que dice lo contrario.'),
          toca('Es falso que «You can use your phone in room 2». Toca la oración que lo demuestra.', [1], ['Room 2 is next to the stairs.', 'No phones in room 2.', 'The toilets are on the left.'],
            'Saca la palabra clave de la frase falsa y búscala.', '«No phones in room 2» prohíbe el celular allí.')],
        ['Errores que quitan puntos',
          mira('Antes de seguir, mira los **errores** más comunes con los avisos. Se tacha lo malo y queda lo bueno.', [['exit = éxito', 'exit = salida'], ['push = halar', 'push = empujar; pull = halar'], ['book = solo libro', 'book = libro y reservar'], ['No running = no hay carreras', 'No running = no corras']], [
            ['«Exit» no es éxito: es la salida.', [1], undefined, [0]],
            ['«Push» no es halar: es empujar. Halar es «pull».', [3], undefined, [2]],
            ['«Book» no siempre es libro: como verbo es reservar.', [5], undefined, [4]],
            ['«No running» no habla de un torneo: te prohíbe correr.', [7], undefined, [6]],
            ['Y no escojas una opción solo porque repite palabras del aviso.', [1, 3, 5, 7]],
          ], 'Exit es salida, push es empujar, book también es reservar y No con -ing prohíbe.'),
          toca('Toca las explicaciones **correctas**.', [1, 3], ['«Entrance» es la salida.', '«Please wait» pide esperar.', '«Free» nunca quiere decir gratis.', '«No touching» prohíbe tocar.'],
            'Revisa una por una: una confunde dos puertas y otra niega de más.', '«Please wait» pide esperar y «No touching» prohíbe tocar.')],
      ],
    },
    practica: {
      'Desde cero: cómo se lee un letrero': ['en-parejas'],
      'Desde cero: los lugares con avisos': ['en-parejas'],
      'Paso a paso: la palabra que delata el lugar': ['en-lee'],
      'Paso a paso: una pregunta, un aviso': ['en-lee'],
      'Paso a paso: rule o information': ['en-arma'],
      'Paso a paso: biblioteca y parque': ['en-hueco'],
      'Paso a paso: museo, piso mojado y objetos': ['en-hueco'],
      'Paso a paso: cambiar una palabra': ['en-arma'],
      'Paso a paso: todas menos una': ['en-arma'],
      'Paso a paso: lo dice, se deduce o no está': ['en-dialogo'],
      'Paso a paso: probar que es falso': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Títulos, lugares, reglas y datos, sinónimos, plazos y cómo probar si una frase sale del aviso.',
  });

  // ====================================================================================================== 2 · Words and meanings
  xpDetalla('icf-en-avisos-2', {
    antes: [
      ['Desde cero: un texto y sus bordes',
        mira('Empecemos desde cero. Un texto son varias oraciones juntas y alrededor lleva datos: sus **bordes**.', [['title', 'author'], ['source', 'date'], 'Our new library', ['Mrs. Ortiz', 'school website', 'March']], [
          ['«Title» es el título: dice de qué se va a hablar.', [0]],
          ['«Author», que suena «ózor», es quien escribe.', [1]],
          ['«Source» es la fuente, de dónde sale el texto, y «date», la fecha.', [2, 3]],
          ['«Our new library» quiere decir nuestra biblioteca nueva: ese es un título.', [4], { 2: 'title' }],
          ['La autora es «Mrs. Ortiz» y la fuente, el «school website», la página del colegio.', [5, 6], { 3: 'bordes' }],
          ['La fecha es «March», marzo.', [7]],
        ], 'Antes de leer mira title, author, source y date: ya te dicen mucho del texto.'),
        mira('Según la fuente cambia la **clase de texto** y su **para qué**.', [['magazine article', 'poem', 'advertisement'], ['to describe', 'to sell', 'to invite'], ['topic', 'about'], ['a place', 'a person', 'a sport']], [
          ['«Magazine» es revista y «article», artículo: un texto que informa.', [0]],
          ['«Poem» es un poema y «advertisement», un anuncio de publicidad.', [1, 2]],
          ['«To describe» es para describir y «to sell», para vender.', [3, 4]],
          ['«To invite» es para invitar a alguien a algo.', [5]],
          ['«Topic» es el tema y «about» quiere decir sobre: de qué trata.', [6, 7]],
          ['«A place» es un lugar, «a person», una persona, y «a sport», un deporte.', [8, 9, 10]],
        ], 'topic tema, about sobre, article artículo, advertisement anuncio, describe describir, sell vender.'),
        margen('Lee cada caso y pon qué clase de texto es.', ['advertisement', 'poem', 'magazine article'], [0, 2, 1],
          ['Una tienda quiere que compres sus zapatos.', 'Una revista de ciencia explica un tema.', 'Alguien escribe versos sobre la luna.'],
          'Pregúntate quién escribe y qué quiere lograr.', 'Vender: advertisement. Revista: magazine article. Versos: poem.')],
      ['Desde cero: las palabras de un mercado',
        mira('Imagina una **plaza de mercado** un sábado. Así se llama en inglés lo que ves.', [['market', 'square', 'stall'], ['farm', 'farmer', 'mountains'], ['truck', 'basket', 'table'], ['potatoes', 'oranges', 'cheese', 'fresh flowers']], [
          ['«Market» es mercado, «square», plaza, y «stall», un puesto de venta.', [0, 1, 2]],
          ['«Farm» es finca y «farmer», campesino: quien cultiva la tierra.', [3, 4]],
          ['«Mountains», que suena «máuntens», son las montañas.', [5]],
          ['«Truck» es camión, «basket», canasta, y «table», mesa.', [6, 7, 8]],
          ['«Potatoes» son papas, «oranges», naranjas, y «cheese», queso.', [9, 10, 11]],
          ['«Fresh flowers» son flores frescas, recién cortadas.', [12]],
        ], 'market mercado, square plaza, stall puesto, farmer campesino, truck camión, basket canasta.'),
        mira('Y algunas cosas más: lo que se **come**, el **pueblo** y el **clima**.', [['bread', 'corn', 'coffee'], ['vegetables', 'fruit', 'baker'], ['town', 'city', 'town council'], ['road', 'rain'], ['smell', 'voices', 'band']], [
          ['«Bread» es pan, «corn», maíz, y «coffee», café.', [0, 1, 2]],
          ['«Vegetables» son verduras, «fruit», fruta, y «baker», panadero.', [3, 4, 5]],
          ['«Town» es pueblo, «city», ciudad, y «town council», el concejo del pueblo.', [6, 7, 8]],
          ['«Road» es carretera y «rain», lluvia o llover.', [9, 10]],
          ['«Smell» es olor y «voices», voces: lo que se huele y se oye.', [11, 12]],
          ['«Band» es una banda de músicos.', [13]],
        ], 'bread pan, corn maíz, baker panadero, town pueblo, road carretera, rain lluvia, smell olor.'),
        margen('Pon al margen la palabra que va con cada cosa.', ['truck', 'stall', 'road', 'farm'], [3, 2, 0, 1],
          ['Allí vive quien siembra la tierra.', 'Por ella pasan los carros.', 'Lleva muchas cajas pesadas.', 'Es la mesa donde alguien vende.'],
          'Piensa qué es cada cosa en español y busca su nombre.', 'Finca: farm. Carretera: road. Camión: truck. Puesto: stall.')],
      ['Desde cero: comprar, vender y pagar',
        mira('En un mercado se mueve **plata**. Mira cómo se dice comprar, vender y pagar.', [['buy', 'sell', 'pay'], ['customer', 'price'], ['cash', 'coins', 'notes'], ['phone', 'take payments'], ['cheap', 'expensive', 'free']], [
          ['«Buy» es comprar, «sell», vender, y «pay», pagar.', [0, 1, 2]],
          ['«Customer», que suena «cástomer», es cliente, y «price», precio.', [3, 4]],
          ['«Cash» es efectivo: la plata que se puede tocar.', [5]],
          ['«Coins» son las monedas y «notes», aquí, los billetes.', [6, 7]],
          ['«Take payments» es recibir pagos, por ejemplo con un «phone», un celular.', [9, 8]],
          ['«Cheap» es barato, «expensive», caro, y «free», gratis.', [10, 11, 12]],
        ], 'buy comprar, sell vender, pay pagar, customer cliente, cash efectivo, cheap barato.'),
        toca('Toca las oraciones donde alguien **vende**.', [0, 2], ['She sells eggs on Fridays.', 'I buy fruit for my family.', 'He sells cheese in the square.', 'They pay with coins.'],
          'Busca el verbo de cada una y recuerda su sentido.', '«Sells» es vende; «buy» es comprar y «pay», pagar.')],
    ],
    luego: {
      'Desde cero: describir sin decir la palabra': [
        ['Paso a paso: leer los bordes',
          mira('Te tapan el texto y solo ves los **bordes**. Con ellos apuesta de qué trata.', ['Title: Rivers in danger', 'Author: a group of scientists', 'Source: a nature magazine', 'It is about …, to …. It is ….', ['a river problem', 'warn people', 'a magazine article']], [
            ['«Rivers in danger» es ríos en peligro: el título te da el tema.', [0], { 0: 'topic' }],
            ['Escriben unos «scientists», científicos, en una revista de naturaleza.', [1, 2]],
            ['El esquema dice: trata de…, para…, y es… Se llena en orden.', [3]],
            ['«About» pregunta el tema: aquí, un problema de los ríos.', [4]],
            ['«Warn people» es alertar a la gente de un peligro: ese es el para qué.', [5]],
            ['La fuente es una revista: el texto es un artículo, «a magazine article».', [6, 2]],
          ], 'El título da el tema, quien escribe sugiere el para qué y la fuente dice la clase de texto.'),
          margen('Título: «Come to our book fair». Fuente: un afiche del colegio. Pon a qué pregunta responde cada ficha.', ['what topic?', 'what for?', 'what kind of text?'], [2, 0, 1],
            ['an invitation', 'a book fair', 'to invite families'], '«Topic» pregunta el tema; «what for», el para qué; «kind», la clase.',
            'Tema: la feria del libro. Para qué: invitar. Clase: una invitación.')],
      ],
      '¿Persona, lugar o cosa?': [
        ['Paso a paso: los verbos del mercado',
          mira('Los **verbos** cuentan lo que hace la gente. Primero conoce su sentido.', [['arrive', 'grow', 'carry'], ['help', 'use', 'know'], ['bake', 'meet'], ['need', 'have to'], ['get together', 'begin', 'began']], [
            ['«Arrive» es llegar, «grow», cultivar o crecer, y «carry», llevar cargado.', [0, 1, 2]],
            ['«Help» es ayudar, «use», usar, y «know», saber o conocer.', [3, 4, 5]],
            ['«Bake» es hornear y «meet», verse o reunirse con alguien.', [6, 7]],
            ['«Need» es necesitar y «have to», tener que: algo obligatorio.', [8, 9]],
            ['«Get together» es juntarse varias personas.', [10]],
            ['«Begin» es empezar, y su pasado es «began», empezó.', [11, 12]],
          ], 'Cada verbo dice lo que hace alguien en el mercado; se aprenden de a uno.'),
          margen('Pon al margen qué hace cada uno.', ['hornea', 'cultiva', 'llega', 'se juntan'], [1, 3, 2, 0],
            ['The farmers grow potatoes.', 'My cousins get together on Sundays.', 'The truck arrives at five.', 'Mr. Peña bakes cakes.'],
            'El verbo va justo después de quien hace la acción.', '«Grow» cultiva, «get together» se juntan, «arrives» llega y «bakes» hornea.')],
        ['Paso a paso: unir descripción y palabra',
          mira('Una descripción dice **qué clase** de cosa es y para qué sirve. Resuélvela despacio.', ['This person fixes cars.', ['mechanic', 'garage', 'wheel'], ['a person', 'a place', 'a thing'], 'A thing that you ride to school.', ['You carry … in it', 'an open place', 'in the middle']], [
            ['«This person» avisa que buscas una persona, «a person».', [0, 4], { 0: 'persona' }],
            ['«Fixes cars» es arregla carros: eso hace el «mechanic», el mecánico.', [1, 0]],
            ['«Garage» es un lugar y «wheel», una llanta: ninguna es persona.', [2, 3], undefined, [2, 3]],
            ['«A thing that you ride to school» es una cosa que montas: una bicicleta.', [7], { 3: 'bicycle' }],
            ['«You carry … in it» es llevas algo adentro: se busca una cosa.', [8, 6]],
            ['«An open place» es un lugar abierto: se busca un lugar.', [9, 5]],
            ['«In the middle» quiere decir en el centro de algo.', [10]],
          ], 'This person: persona. A place: lugar. You carry … in it: cosa. Luego mira el detalle.'),
          margen('Pon al margen la palabra de cada descripción.', ['truck', 'baker', 'stall', 'city'], [1, 3, 0, 2],
            ['A person who makes bread.', 'A big place with many streets.', 'A thing that takes boxes along the road.', 'A small shop in the market.'],
            'Mira primero si es persona, lugar o cosa, y después el detalle.', 'Pan: baker. Calles: city. Cajas: truck. Puesto del mercado: stall.')],
        ['Paso a paso: la palabra que dice lo mismo',
          mira('Para cambiar una palabra sin cambiar la idea, **léela en su oración** y prueba la nueva.', [['She', 'starts', 'work at seven.'], ['begins', 'finishes'], ['The children', 'enjoy', 'the music.'], ['like', 'sell'], 'He finished in May.'], [
            ['La oración dice que ella empieza a trabajar a las siete. Cambiemos «starts».', [1]],
            ['«Finishes» es termina: voltea la idea, así que se descarta.', [4], undefined, [4]],
            ['«Begins» es empieza: la oración sigue diciendo lo mismo.', [3, 1], { 1: 'begins' }],
            ['«Enjoy» es disfrutar. Entre vender y gustar, sirve «like».', [6, 8], { 3: 'like' }, [9]],
            ['Ojo con el tiempo: «finished» ya pasó y pide un pasado.', [10]],
            ['Para ese sirve «ended», terminó, y no «end».', [10], { 4: 'ended' }],
          ], 'Prueba la palabra en la oración: debe decir lo mismo y en el mismo tiempo.'),
          toca('Piensa en «The class finishes at one.» Toca la oración que dice **lo mismo**.', [1], ['The class begins at one.', 'The class ends at one.', 'The class meets at one.'],
            'Recuerda las parejas de palabras que dicen lo mismo.', '«Ends» quiere decir termina, igual que «finishes».')],
      ],
      'Las pistas del verbo': [
        ['Paso a paso: antes, ahora y después',
          mira('Todo hecho cae en un momento: **before** (antes), **now** (ahora) o **the future** (el futuro).', [['before', 'now', 'the future'], 'Mateo had a small shop.', 'Now he has two shops.', 'He will open a third shop.'], [
            ['«Before» es antes, «now», ahora, y «the future», el futuro.', [0, 1, 2]],
            ['«Had» es tenía o tuvo: es el pasado de tener. Va en antes.', [3], { 1: 'before' }],
            ['«Now he has two shops»: ahora tiene dos. «Has» es tiene.', [4], { 2: 'now' }],
            ['«Will open» es abrirá: «will» anuncia el futuro.', [5], { 3: 'the future' }],
            ['«Third» es tercera: es la tienda que todavía no existe.', [5]],
          ], 'had y -ed: antes. Presente y now: ahora. will + verbo: el futuro.'),
          mira('Hay **palabras de tiempo** que soplan el momento, además del verbo.', [['two years ago', 'last year'], ['now', 'every week', 'usually'], ['tomorrow', 'next year'], 'She worked there two years ago.', 'He usually walks to the farm.', ['everything', 'disappear']], [
            ['«Ago» es hace tiempo y «last year», el año pasado: son de antes.', [0, 1]],
            ['«Now», «every week», cada semana, y «usually» hablan de lo de ahora.', [2, 3, 4]],
            ['«Tomorrow» es mañana y «next year», el año que viene: futuro.', [5, 6]],
            ['«She worked there two years ago»: trabajó allí hace dos años.', [7], { 3: 'before' }],
            ['«He usually walks to the farm» es una costumbre de ahora.', [8], { 4: 'now' }],
            ['«Everything» es todo y «disappear», desaparecer.', [9, 10]],
          ], 'ago y last: antes. now, every y usually: ahora. tomorrow, next y will: futuro.'),
          margen('Pon cada hecho en su momento.', ['now', 'the future', 'before'], [2, 1, 0],
            ['They moved to Neiva ten years ago.', 'The team will play on Sunday.', 'She sells eggs every day.'],
            'Busca en cada oración la palabra de tiempo o el verbo que la delata.', '«Ago»: before. «Will»: the future. «Every day»: now.')],
      ],
      'Palabras que apuntan': [
        ['Paso a paso: seguir la flecha',
          mira('Para saber a qué apunta un pronombre, **devuélvete** y prueba el nombre en su lugar.', ['Next to the truck, a florist sells roses.', ['She', 'wraps', 'them', 'in paper.'], ['he', 'she', 'it', 'they', 'them']], [
            ['La «florist», la florista, vende «roses», rosas, junto al camión.', [0]],
            ['Sigue «She». ¿Quién es? La única mujer nombrada: la florista.', [1, 0], { 0: 'she' }],
            ['Prueba el nombre: la florista envuelve. «Wraps» es envuelve.', [2]],
            ['«Them» son varias cosas: las rosas. Las envuelve en papel.', [3, 4], { 1: 'them: roses' }],
            ['«He» es él, «she», ella, e «it», una cosa o un animal.', [5, 6, 7]],
            ['«They» va antes del verbo y «them», después: ellos y a ellos.', [8, 9]],
          ], 'Pon el nombre donde está el pronombre y relee: debe cuadrar en número y en sentido.'),
          mira('Cuando hay varios nombres, mira cuál **tiene sentido** con el verbo.', ['Sara has a cake and a knife.', 'She cuts it.', 'She cuts the knife.', 'She cuts the cake.'], [
            ['Sara tiene una torta, «cake», y un cuchillo, «knife».', [0]],
            ['«She cuts it»: ella lo corta. ¿Qué es «it»?', [1]],
            ['Prueba el cuchillo: con él se corta, nadie lo corta. No cuadra.', [2], undefined, [2]],
            ['Prueba la torta: Sara corta la torta. Tiene sentido.', [3], { 3: 'it: cake' }],
            ['Gana el nombre que puede recibir la acción del verbo.', [1, 3]],
          ], 'Entre dos nombres posibles, gana el que puede recibir la acción del verbo.'),
          margen('«Sara and Iván found a box. They opened it.» Pon a qué apunta cada palabra.', ['la caja', 'Sara e Iván'], [1, 0], ['They', 'it'],
            'Una apunta a varios y la otra a una sola cosa.', '«They» son Sara e Iván; «it» es la caja.')],
        ['Paso a paso: palabras que unen ideas',
          mira('Algunas palabras **anuncian** lo que viene: un contraste, una razón o algo más.', [['However', 'but'], ['because', 'that is why'], ['not only', 'also'], ['special', 'most important'], ['problem', 'solution', 'help']], [
            ['«However», que suena «jauéver», es sin embargo, parecido a «but», pero.', [0, 1]],
            ['«Because» es porque y «that is why», por eso.', [2, 3]],
            ['«Not only» es no solo: avisa que todavía hay algo más.', [4]],
            ['«Also» es también y «special», especial.', [5, 6]],
            ['«Most important» es lo más importante de todo.', [7]],
            ['«Problem» es problema, «solution», solución, y «help», ayuda.', [8, 9, 10]],
          ], 'however marca contraste, because una razón, that is why una consecuencia y not only algo más.'),
          margen('Pon qué anuncia la palabra de unión de cada oración.', ['una razón', 'un contraste', 'algo más'], [1, 2, 0],
            ['It is cold. However, we swim.', 'She sings and she also dances.', 'He is happy because it is Friday.'],
            'Busca en cada una la palabra que une las dos ideas.', '«However» contrasta, «also» agrega y «because» da la razón.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo tiene un **trabajo**. Dilo con una nota corta al margen.', ['At four, the lights of the fish market are on.', 'Don Héctor is a fisherman. He sells here.', 'On Sundays it is special: children paint here.', 'However, the old roof is broken.', ['shows how the day begins', 'presents a fisherman', 'says why it is special', 'explains a problem', 'tells a joke']], [
            ['«Shows how the day begins»: una hora temprana muestra cómo empieza el día.', [0, 4], { 0: 'begins' }],
            ['«Presents» es presenta: aparece Héctor, un «fisherman» o pescador.', [1, 5], { 1: 'presents' }],
            ['«Says why» es dice por qué: aquí cuenta lo que lo hace especial.', [2, 6], { 2: 'special' }],
            ['«However» abre un problema: el «roof», el techo, está dañado.', [3, 7], { 3: 'problem' }],
            ['«Tells a joke» sería contar un chiste: ningún párrafo lo hace.', [8]],
          ], 'Hora temprana: el comienzo. Nombre y oficio: presenta. However: un problema.'),
          margen('Pon qué hace cada párrafo.', ['explains a problem', 'presents a person', 'shows how the day begins'], [1, 0, 2],
            ['Mrs. Lina sells cheese. She is very friendly.', 'However, there is no water in the square.', 'At five in the morning, the first truck arrives.'],
            'Mira cómo empieza cada párrafo: un nombre, un contraste o una hora.', 'Lina: presenta. «However»: problema. La madrugada: comienzo.')],
        ['Paso a paso: hora, opinión o problema',
          mira('Una oración puede dar **una hora**, **una opinión**, **un problema** o **una solución**.', [['a time', 'an opinion', 'a problem', 'a solution'], 'By noon, the bread is gone.', 'I think it is the best café.', 'The water is dirty.', 'Now the city cleans the river.'], [
            ['«Time» es hora o momento, «opinion», opinión, y «solution», solución.', [0, 1, 3]],
            ['«By noon» es para el mediodía: antes de las doce ya no hay pan.', [4], { 1: 'a time' }],
            ['«I think» es yo creo y «best», el mejor: es una opinión.', [5], { 2: 'an opinion' }],
            ['«Dirty» es sucio: el agua sucia es un «problem».', [6, 2], { 3: 'a problem' }],
            ['«Cleans the river»: limpiar el río arregla algo. Es una solución.', [7], { 4: 'a solution' }],
            ['Las opiniones usan palabras de gusto, como «best».', [5]],
          ], 'Hora: a time. Gusto de alguien: an opinion. Lo que complica: a problem. La ayuda: a solution.'),
          margen('Pon qué da cada oración.', ['a time', 'an opinion', 'a problem', 'a solution'], [3, 1, 0, 2],
            ['The school now gives free lunch to hungry children.', 'Many people think the park is beautiful.', 'The bank opens at ten.', 'The road is broken.'],
            'Pregunta: ¿dice una hora, un gusto, algo malo o una ayuda?', 'El almuerzo gratis ayuda; «think» opina; «at ten» es hora; la vía rota es problema.')],
        ['Errores que quitan puntos',
          mira('Unas palabras **se parecen** al español y engañan. Se tacha lo malo y queda lo bueno.', [['arm = arma', 'arm = brazo'], ['carpet = carpeta', 'carpet = tapete'], ['square = solo cuadrado', 'square = también plaza'], ['sell = comprar', 'sell = vender; buy = comprar'], ['library = librería', 'library = biblioteca']], [
            ['«Arm» no es arma: es brazo.', [1], undefined, [0]],
            ['«Carpet» no es carpeta: es tapete o alfombra.', [3], undefined, [2]],
            ['«Square» es cuadrado, pero en un pueblo también es la plaza.', [5], undefined, [4]],
            ['«Sell» es vender; comprar es «buy». No los cruces.', [7], undefined, [6]],
            ['«Library» no es librería: allí prestan libros, es biblioteca.', [9], undefined, [8]],
          ], 'Ojo: arm brazo, carpet tapete, square plaza, sell vender y library biblioteca.'),
          toca('Toca las explicaciones **correctas**.', [1, 2], ['«Cash» quiere decir cajón.', '«Town» quiere decir pueblo.', 'En el mercado, «notes» son billetes.', '«Cheap» quiere decir caro.'],
            'Dos son trampas: una por parecido y otra por decir lo contrario.', '«Town» es pueblo y «notes», billetes; «cash» es efectivo y «cheap», barato.')],
      ],
    },
    practica: {
      'Desde cero: las palabras de un mercado': ['en-parejas'],
      'Desde cero: comprar, vender y pagar': ['en-arma'],
      '¿Persona, lugar o cosa?': ['en-lee'],
      'Paso a paso: los verbos del mercado': ['en-arma'],
      'Paso a paso: unir descripción y palabra': ['en-lee'],
      'Paso a paso: antes, ahora y después': ['en-arma'],
      'Paso a paso: seguir la flecha': ['en-hueco'],
      'Paso a paso: palabras que unen ideas': ['en-hueco', 'en-arma'],
      'Paso a paso: hora, opinión o problema': ['en-lee'],
      'Errores que quitan puntos': ['en-dialogo'],
      'Paso a paso: qué hace cada párrafo': ['en-habla'],
    },
    cierre: 'Bordes, descripciones, sinónimos, tiempos del verbo, pronombres y el trabajo de cada párrafo.',
  });
}
;
//#archivo js/explora-det-icf-en-base.js
// Lecciones muy detalladas del mundo «icf-en-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su significado (y cómo suena),
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Bolitas para contar: v.n bolitas y la palabra v.w.
  const bolitas = (v, K) => {
    let h = '';
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(60 + (i % 6) * 44, 34 + Math.floor(i / 6) * 42, 14, 'fa');
    return h + K.t(170, 124, Math.round(v.n), 'b ta') + K.t(170, 150, v.w || '', 'b tg');
  };
  // Un número en barras de diez (v.d) y cuadritos de uno (v.u).
  const bloques = (v, K) => {
    const d = Math.round(v.d), u = Math.round(v.u);
    let h = K.t(86, 18, 'decenas', 's tm') + K.t(214, 18, 'unidades', 's tm');
    for (let i = 0; i < d; i++) {
      const x = 14 + i * 15;
      h += K.r(x, 28, 11, 100, 'fa', 2);
      for (let k = 1; k < 10; k++) h += K.l(x, 28 + k * 10, x + 11, 28 + k * 10, 'lm');
    }
    for (let j = 0; j < u; j++) h += K.r(188 + (j % 3) * 20, 114 - Math.floor(j / 3) * 20, 14, 14, 'fg', 2);
    return h + K.t(298, 86, d * 10 + u, 'b ta') + K.t(170, 154, v.w || '', 'b tg');
  };
  // El reloj: v { h, m, r }.
  const reloj = (v, K) => {
    let h = K.c(170, 80, 68, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 80, 54, 90 - i * 30); h += K.t(x, y + 4, i, 's tm'); }
    h += K.l(170, 80, ...K.at(170, 80, 32, 90 - ((v.h % 12) + v.m / 60) * 30), 'la gr') + K.l(170, 80, ...K.at(170, 80, 52, 90 - v.m * 6), 'lg gr');
    return h + K.c(170, 80, 4, 'fa') + K.t(170, 170, v.r || '', 'b tg');
  };
  // El sol recorre el día: v.p 0 mañana, 1 tarde, 2 final de la tarde, 3 noche.
  const SOL = [[60, 96], [190, 52], [282, 108], [170, 52]];
  const DIA = ['in the morning', 'in the afternoon', 'in the evening', 'at night'];
  const dia = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SOL[a][0], SOL[b][0], f), y = K.lerp(SOL[a][1], SOL[b][1], f), noche = p > 2.5;
    let h = K.l(16, 130, 324, 130, 'lm') + K.c(x, y, 18, noche ? 'fn' : 'fg');
    if (noche) h += K.c(60, 50, 3, 'fa') + K.c(100, 90, 3, 'fa') + K.c(260, 70, 3, 'fa') + K.c(290, 36, 3, 'fa');
    return h + K.t(170, 20, v.r || '', 's ta') + K.t(170, 162, DIA[Math.round(p)], 'b tg');
  };
  // La casa por dentro: v.c es el cuarto encendido.
  const CUARTOS = [['bedroom', 80, 42, 88], ['bathroom', 172, 42, 88], ['living room', 80, 106, 88], ['kitchen', 172, 106, 88], ['garden', 268, 106, 66], ['garage', 6, 106, 68]];
  const casa = (v, K) => {
    const c = Math.round(v.c);
    let h = K.p([[74, 38], [170, 8], [266, 38]], 'fn');
    CUARTOS.forEach(([t, x, y, w], i) => { h += K.r(x, y, w, 58, i === c ? 'fa' : 'fn', 6) + K.t(x + w / 2, y + 34, t, i === c ? 's' : 's tm'); });
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Carro, caja y balón: v.p 0 encima, 1 debajo, 2 al lado, 3 dentro de la caja.
  const SITIO = [[160, 44], [160, 154], [262, 154], [56, 130]];
  const balon = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SITIO[a][0], SITIO[b][0], f), y = K.lerp(SITIO[a][1], SITIO[b][1], f);
    let h = K.l(10, 168, 330, 168, 'lm') + K.r(130, 58, 60, 30, 'fa', 8) + K.r(98, 86, 124, 40, 'fa', 10) + K.c(112, 148, 19, 'fn') + K.c(208, 148, 19, 'fn');
    h += K.c(x, y, 13, 'fg') + K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'car', 's tm');
    return h + K.t(170, 18, v.r || '', 'b tg');
  };
  // Letrero en un poste: muestra el texto número v.i de la lista.
  const cartel = lista => (v, K) => K.r(160, 112, 20, 52, 'fn', 2) + K.r(24, 26, 292, 92, 'ff', 12) + K.r(34, 36, 272, 72, 'fc', 8)
    + K.t(170, 78, lista[Math.round(v.i)], 'b') + K.t(170, 188, v.r || '', 'b tg');

  const mDib = (dib, texto, v, momentos, idea, alto = 180) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const hDib = (dib, texto, v, metas, manijas, alto, pista, idea, lee) => xpHaz('dibujo', texto, { dib, v, metas, manijas, alto, pista, ...(lee ? { lee } : {}) }, idea);
  const hora = v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}`;
  const AGUJAS = [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }];

  // ====================================================================================================== 1 · I am, you are
  xpDetalla('icf-en-base-1', {
    antes: [
      ['Desde cero: palabras y oraciones',
        mira('Empecemos desde cero. El inglés se escribe con **oraciones**, como el español. Mira un saludo.', ['Hello!', ['I', 'am', 'Diego.']], [
          ['«Hello» quiere decir hola. Suena «jelóu», con una jota muy suave.', [0]],
          ['«I» quiere decir yo y suena «ai». Siempre se escribe con mayúscula.', [1], { 1: 'yo' }],
          ['«Am» es soy. La oración completa dice: yo soy Diego.', [2]],
          ['«Diego» es un nombre propio, y los nombres no se traducen.', [3]],
          ['En español basta decir «soy Diego». En inglés, el «I» no se puede quitar.', [1, 2]],
        ], '«Hello» es hola e «I am» es yo soy. En inglés siempre se dice quién.'),
        mira('Casi toda oración tiene dos piezas: el **sujeto**, de quién se habla, y el **verbo**, que dice qué es o qué pasa.', [['Diego', 'is', 'happy.'], ['Laura', 'is', 'here.']], [
          ['El sujeto dice de quién se habla. En la primera oración es Diego.', [0], { 0: 'sujeto' }],
          ['«Is», que suena «iz», es el verbo: une a Diego con lo que se cuenta.', [1]],
          ['«Happy», que suena «jápi», quiere decir feliz. Diego está feliz.', [2]],
          ['En la segunda, el sujeto es Laura. «Here» quiere decir aquí.', [3, 5], { 1: 'sujeto' }],
          ['Para entender una oración, busca primero el sujeto y después el verbo.', [0, 1, 3, 4]],
        ], 'Sujeto: de quién se habla. Verbo: qué es, cómo está o qué hace. En inglés van en ese orden.'),
        toca('Toca el **sujeto** de cada oración: la palabra que dice de quién se habla.', [0, 3], [['Rosa', 'is', 'here.'], ['Andrés', 'is', 'happy.']],
          'Pregúntate de quién se cuenta algo en cada línea.', 'Rosa y Andrés son los sujetos: de ellos se habla.')],
      ['Desde cero: las personas',
        mira('Para hablar de alguien hace falta su **palabra**. Empecemos por las de la gente.', [['man', 'woman'], ['boy', 'girl'], ['friend', 'teacher', 'student']], [
          ['«Man» es hombre y «woman», mujer. Suenan «man» y «wúman».', [0, 1]],
          ['«Boy» es niño o muchacho y «girl», niña o muchacha: «bói» y «guerl».', [2, 3]],
          ['«Friend», que suena «frend», es amigo o amiga: la palabra no cambia.', [4]],
          ['«Teacher», que suena «tícher», es profesor. «English teacher» es profesor de inglés.', [5]],
          ['«Student» es estudiante. Suena «stiúdent», sin una «e» al comienzo.', [6]],
          ['Para hablar de varios se añade una «s»: «two boys» son dos muchachos.', [2], { 1: '+ s: varios' }],
        ], 'man hombre, woman mujer, boy y girl muchacho y muchacha, friend amigo, teacher profesor.'),
        mira('Ahora la **familia** y algunos oficios. Ojo: «parents» no quiere decir parientes.', [['mother', 'father', 'parents'], ['brother', 'sister', 'cousin', 'aunt'], ['driver', 'doctor', 'nurse', 'baker']], [
          ['«Mother» es mamá y «father», papá. Suenan «máder» y «fáder».', [0, 1]],
          ['«Parents» son los papás, o sea, la mamá y el papá juntos.', [2]],
          ['«Brother» es hermano y «sister», hermana. «Brothers», con «s», son hermanos.', [3, 4]],
          ['«Cousin» es primo o prima, y «aunt», que suena «ant», es tía.', [5, 6]],
          ['«Driver» es conductor y «doctor», médico o médica.', [7, 8]],
          ['«Nurse» es enfermero o enfermera, y «baker», panadero o panadera.', [9, 10]],
        ], 'mother, father, parents (los papás), brother, sister, cousin, aunt; driver, doctor, nurse, baker.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['hermana', 'profesor', 'papás'], [2, 0, 1], ['parents', 'sister', 'teacher'],
          'Una habla de dos personas, otra de la familia y otra del colegio.', '«Parents» son los papás, «sister» la hermana y «teacher» el profesor.'),
        toca('Toca las palabras que hablan de **varias** personas.', [1, 3], ['girl', 'brothers', 'man', 'friends'],
          'Mira cómo termina cada palabra.', 'La «s» del final dice que son varios: brothers y friends.')],
    ],
    luego: {
      'Desde cero: quién es quién': [
        ['Paso a paso: de nombre a pronombre',
          mira('Vamos a cambiar un nombre por su pronombre con **dos preguntas**: ¿cuántos son? y ¿quién es?', ['Diego', 'Mrs. Gómez', 'Laura and Rosa', 'Pablo and I'], [
            ['Primera pregunta: ¿es una persona o varias? Diego es una sola.', [0]],
            ['Segunda pregunta: es un muchacho. Un solo hombre es «he», que suena «ji».', [0], { 0: 'he' }],
            ['«Mrs.» quiere decir señora. Una sola mujer es «she», que suena «shi».', [1], { 1: 'she' }],
            ['«And» quiere decir y. Laura y Rosa son dos: les toca «they».', [2], { 2: 'they' }],
            ['«Pablo and I» es Pablo y yo. Si yo estoy en el grupo, es «we».', [3], { 3: 'we' }],
            ['Si hay varios y yo no estoy, siempre es «they», hombres o mujeres.', [2]],
          ], 'Varios: they (we si estoy yo). Uno solo: he si es hombre y she si es mujer.'),
          mira('¿Y las **cosas** y los animales? Una sola es «it»; varias son «they».', ['the book', 'the books', 'my dog', 'Mr. Rojas'], [
            ['«The book» es el libro. «The» sirve para decir el, la, los y las.', [0]],
            ['Es una sola cosa, así que su pronombre es «it».', [0], { 0: 'it' }],
            ['«The books», con «s», son los libros: varias cosas, «they».', [1], { 1: 'they' }],
            ['«My dog» es mi perro: «my» es mi. Un animal suele ser «it».', [2], { 2: 'it' }],
            ['«Mr.» suena «míster» y quiere decir señor.', [3]],
            ['El señor Rojas es un hombre: su pronombre es «he».', [3], { 3: 'he' }],
          ], 'Una cosa o un animal: it. Varias cosas o personas: they. Mr. es señor y Mrs., señora.'),
          margen('Cambia cada nombre por su pronombre.', ['it', 'she', 'they', 'he'], [3, 0, 1, 2], ['Andrés', 'the pencil (lápiz)', 'Rosa', 'my parents'],
            'Cuenta primero; después mira si es hombre, mujer o cosa.', 'Andrés he, el lápiz it, Rosa she y mis papás they.')],
        ['Desde cero: ser o estar',
          mira('En español hay **ser** y **estar**. El inglés usa **un solo verbo** para los dos: «to be».', [['I am', 'Rosa.'], ['I am', 'at home.'], ['I am', 'from Tunja.'], ['I am', 'eleven years old.']], [
            ['«I am Rosa» es: yo soy Rosa. Aquí «am» quiere decir soy.', [0, 1], { 0: 'soy' }],
            ['«At home» es en casa. Entonces «I am at home» es: estoy en casa.', [2, 3], { 1: 'estoy' }],
            ['«From» es de, para decir el origen: soy de Tunja.', [4, 5], { 2: 'soy de' }],
            ['La edad también usa este verbo. «Years old» son años de edad.', [7]],
            ['«I am eleven years old» es: tengo once años. «Eleven» es once.', [6, 7], { 3: 'mi edad' }],
            ['Para la edad no se usa «have», que quiere decir tener.', [6]],
            ['«Be» es solo el nombre del verbo: en la oración cambia de forma.', [0, 2, 4, 6]],
          ], '«To be» es ser o estar, y en inglés también se usa para decir la edad.'),
          mira('Estas frases de **lugar** y de **tiempo** salen en todas partes.', [['at home', 'at school', 'at work'], ['at the park', 'here'], ['today', 'new']], [
            ['«At home» es en casa y «at school», en el colegio.', [0, 1]],
            ['«At work» es en el trabajo. «Work» suena «uerk».', [2]],
            ['«At the park» es en el parque y «here» es aquí.', [3, 4]],
            ['«Today» quiere decir hoy y suena «tudéi».', [5]],
            ['«New», que suena «niu», es nuevo o nueva.', [6]],
            ['«A new friend» es un amigo nuevo: «a» quiere decir un o una.', [6]],
          ], 'at home en casa, at school en el colegio, at work en el trabajo, today hoy, new nuevo.'),
          margen('Pon al margen qué quiere decir cada oración.', ['soy de aquí', 'estoy en el trabajo', 'tengo nueve años'], [2, 0, 1],
            ['I am nine (9) years old.', 'I am from here.', 'I am at work.'], 'Fíjate en «years old», «from» y «at».', '«Years old» es la edad, «from» el origen y «at work» el lugar.')],
      ],
      'To be: soy y estoy': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar un hueco: **primero** busca el sujeto, **después** cuéntalo y **al final** elige la forma.', [['I', '___', 'a student.'], ['My book', '___', 'red.'], ['Andrés and Julia', '___', 'at home.']], [
            ['Primera: el sujeto es «I», yo. Con «I» solo puede ir «am».', [0, 1], { 0: 'am' }],
            ['Queda «I am a student»: soy estudiante. Se pone «a» antes de «student».', [0, 1, 2]],
            ['Segunda: el sujeto es «my book», mi libro. Es una sola cosa.', [3]],
            ['Una sola cosa pide «is»: mi libro es rojo. «Red» es rojo.', [4, 5], { 1: 'is' }],
            ['Tercera: Andrés y Julia son dos personas. Entonces va «are».', [6, 7], { 2: 'are' }],
            ['«Are» también va con «you» y «we», aunque «you» sea una persona.', [7]],
          ], 'Sujeto I: am. Una persona o cosa: is. Varios, you y we: are.'),
          mira('El sujeto puede ser **largo**. Mira si en total es uno o son varios.', [['My new teacher', 'is', 'at school.'], ['The new students', 'are', 'here.'], ['My mother and I', 'are', 'ready.']], [
            ['«My new teacher» son tres palabras, pero una sola persona: «is».', [0, 1]],
            ['«The new students» termina en «s»: varios estudiantes, así que «are».', [3, 4]],
            ['«My mother and I» es mi mamá y yo, o sea nosotros: «are».', [6, 7]],
            ['«Ready», que suena «rédi», quiere decir listo o lista.', [8]],
            ['Truco: cambia el sujeto largo por un pronombre.', [0, 3, 6], { 0: 'he / she', 1: 'they', 2: 'we' }],
            ['Con el pronombre puesto, la forma de «to be» sale sola.', [1, 4, 7]],
          ], 'Cambia el sujeto largo por he, she, it, we o they y elige la forma de to be.'),
          margen('Escoge la forma de «to be» que le falta a cada oración.', ['am', 'are', 'is'], [1, 0, 2],
            ['Pablo and Elena ___ at school.', 'I ___ from Ibagué.', 'The park ___ new.'], 'Cuenta el sujeto de cada línea.', 'Dos personas: are. Yo: am. Un parque: is.')],
        ['Paso a paso: cómo es y cómo está',
          mira('Las palabras que **describen** dicen cómo es o cómo está alguien. Van después de «to be».', [['happy', 'sad', 'tired'], ['hungry', 'ready', 'nervous'], ['tall', 'short', 'big']], [
            ['«Happy» es feliz, «sad» es triste y «tired», que suena «táierd», cansado.', [0, 1, 2]],
            ['«Hungry» es con hambre. «I am hungry» quiere decir tengo hambre.', [3]],
            ['«Ready» es listo y «nervous», nervioso.', [4, 5]],
            ['«Tall» es alto, «short» es bajito y «big», grande.', [6, 7, 8]],
            ['No cambian: la misma palabra sirve para hombre, mujer o varios.', [0], { 0: 'sin «s»' }],
            ['«Very» es muy y «a little» es un poco: «very tall», muy alto.', [6]],
          ], 'happy, sad, tired, hungry, ready, nervous, tall, short, big: no cambian en femenino ni en plural.'),
          mira('Estas dicen cómo es una persona **con los demás**. Salen en muchas presentaciones.', [['friendly', 'quiet', 'talkative'], ['together', 'different'], ['good at', 'great at'], ['and', 'but', 'too']], [
            ['«Friendly» es amable. Viene de «friend», que es amigo.', [0]],
            ['«Quiet», que suena «cuáiet», es callado o tranquilo.', [1]],
            ['«Talkative» es lo contrario: conversador, alguien que habla mucho.', [2]],
            ['«Together» es juntos y «different», diferente.', [3, 4]],
            ['«Good at» es bueno en algo y «great at», muy bueno en algo.', [5, 6]],
            ['«And» es y, «but» es pero, y «too» es también.', [7, 8, 9]],
          ], 'friendly es amable, quiet callado, talkative conversador, together juntos y good at bueno en.'),
          margen('Pon al margen qué quiere decir cada oración.', ['Él es callado.', 'Ella es conversadora.', 'Tengo hambre.', 'Estamos cansados.'], [3, 1, 0, 2],
            ['We are tired.', 'She is talkative.', 'He is quiet.', 'I am hungry.'], 'Mira primero el sujeto y luego la palabra que describe.', 'We es nosotros, she ella, he él e I yo.')],
        ['Paso a paso: a quién señala el pronombre',
          mira('En un texto, el pronombre **señala hacia atrás**: a alguien que ya se nombró.', [['Julia is a nurse.', 'She is at work.'], ['Pablo is my cousin.', 'He is tall.'], ['The books are new.', 'They are here.']], [
            ['La primera oración dice que Julia es enfermera. Hay una mujer nombrada.', [0]],
            ['Después dice «She». ¿Quién es? Julia, la mujer de la que se hablaba.', [1], { 0: 'she: Julia' }],
            ['Pablo es mi primo. Luego dice «He»: ese «he» es Pablo.', [2, 3], { 1: 'he: Pablo' }],
            ['Aquí «they» no son personas: son los libros, que son varios.', [4, 5], { 2: 'they: books' }],
            ['Mira si el pronombre pide un hombre, una mujer, una cosa o varios.', [1, 3, 5]],
          ], 'El pronombre reemplaza a alguien nombrado antes: búscalo por número y por hombre o mujer.'),
          mira('Con **varias personas** en el texto, el pronombre te ayuda a descartar.', ['Mr. Rojas is a driver.', 'Marta and Elena are doctors.', 'My sister is at home.', ['He is tired,', 'they are at work', 'and she is happy.']], [
            ['Hay un hombre, dos mujeres juntas y mi hermana: tres grupos.', [0, 1, 2]],
            ['«He» pide un hombre solo. El único es el señor Rojas.', [3, 0], { 0: 'he' }],
            ['«They» pide varios. Solo Marta y Elena van de a dos.', [4, 1], { 1: 'they' }],
            ['«She» pide una sola mujer: mi hermana.', [5, 2], { 2: 'she' }],
            ['Para comprobar, pon el nombre donde está el pronombre y relee.', [3, 4, 5]],
          ], 'He: un hombre. She: una mujer. They: varios. Comprueba poniendo el nombre en su lugar.'),
          margen('«Rosa and Tomás are cousins. Mrs. Gómez is a teacher. Andrés is sad.» ¿Quién es cada pronombre?', ['Andrés', 'Mrs. Gómez', 'Rosa and Tomás'], [2, 0, 1],
            ['they', 'he', 'she'], 'Uno pide varios, otro un hombre y otro una mujer.', 'They son Rosa y Tomás, he es Andrés y she, la señora Gómez.')],
        ['Paso a paso: de quién es',
          mira('Para decir **de quién** es algo, el inglés pone una palabra antes de la cosa.', [['my book', 'your book'], ['his book', 'her book'], ['our book', 'their book']], [
            ['«My book» es mi libro y «your book», tu libro. «My» suena «mai».', [0, 1]],
            ['«His book» es el libro de él: se usa cuando el dueño es hombre.', [2], { 1: 'él / ella' }],
            ['«Her book» es el libro de ella: el dueño es una mujer.', [3]],
            ['«Our book» es nuestro libro. «Our» suena «áuer».', [4]],
            ['«Their book» es el libro de ellos o de ellas. Suena «der».', [5]],
            ['Para escoger «his» o «her» se mira al dueño, no a la cosa.', [2, 3]],
          ], 'my mi, your tu, his de él, her de ella, our nuestro, their de ellos. Manda el dueño.'),
          mira('Dos formas más: un **nombre** seguido de «\'s» y la frase «His name is».', ["Laura's bag", "the doctor's car", 'His name is Tomás.', 'Their father is a baker.'], [
            ['«Laura\'s bag» es la maleta de Laura. «Bag» es maleta o bolso.', [0]],
            ['El apóstrofo con «s» marca al dueño, que en español va al final.', [0]],
            ['«The doctor\'s car» es el carro del médico. «Car» es carro.', [1]],
            ['«Name» es nombre. La frase dice: el nombre de él es Tomás.', [2]],
            ['«Their father» es el papá de ellos: es panadero.', [3]],
          ], 'El nombre con apóstrofo y s marca al dueño; «His name is…» dice cómo se llama él.'),
          margen('¿De quién es? Pon el sentido de cada grupo.', ['la mamá de ellos', 'la amiga de ella', 'nuestro profesor', 'el colegio de él'], [3, 2, 0, 1],
            ['his school', 'our teacher', 'their mother', 'her friend'], 'La primera palabra dice quién es el dueño.', 'His de él, our nuestro, their de ellos y her de ella.')],
      ],
      'Decir que no': [
        ['Paso a paso: en el salón de clase',
          mira('Un texto sobre un colegio nombra estas **cosas**. Apréndelas antes de leer.', [['room', 'desk', 'table', 'window'], ['bag', 'book', 'dog'], ['maths', 'art', 'football']], [
            ['«Room» es salón o cuarto, «desk» es pupitre y «table», mesa.', [0, 1, 2]],
            ['«Window» es ventana y suena «uíndou».', [3]],
            ['«Bag» es maleta, «book» es libro y «dog», perro.', [4, 5, 6]],
            ['«Maths» son las matemáticas y «art», la materia de arte.', [7, 8]],
            ['«Football» es fútbol: casi igual, pero con dos «o».', [9]],
          ], 'room salón, desk pupitre, table mesa, window ventana, bag maleta, maths matemáticas, art arte.'),
          mira('Estas palabras **presentan** gente y dicen **dónde** está.', [['This is', 'my coach.'], ['The girl', 'next to me'], ['Those two', 'girls'], ['under', 'near', 'every']], [
            ['«This is» quiere decir este es o esta es. «Coach» es entrenador.', [0, 1]],
            ['«Next to me» es al lado mío: la muchacha que está junto a mí.', [2, 3]],
            ['«Those two girls» son esas dos muchachas, que están un poco lejos.', [4, 5]],
            ['«Under» es debajo de y «near» es cerca de.', [6, 7]],
            ['«Every» es cada: «every day» quiere decir todos los días.', [8]],
          ], 'This is presenta a alguien; next to al lado, under debajo, near cerca y every cada.'),
          mira('Unas palabras más de las **presentaciones** de colegio.', [['singer', 'team', 'subject'], ['favourite', 'first day', 'school nurse'], ['also', 'who', 'welcome']], [
            ['«Singer» es cantante, «team» es equipo y «subject», materia.', [0, 1, 2]],
            ['«Favourite» es favorito: «my favourite subject», mi materia favorita.', [3, 2]],
            ['«First day» es el primer día; «day» quiere decir día.', [4]],
            ['«School nurse» es la enfermera o el enfermero del colegio.', [5]],
            ['«Also» es también, «who» es quién y «welcome», bienvenido.', [6, 7, 8]],
          ], 'singer cantante, team equipo, subject materia, favourite favorito, who quién, welcome bienvenido.'),
          mira('Y las palabras **pequeñas** que completan casi todas esas oraciones.', [['in', 'of', 'class'], ['good', 'always'], ['blue', 'full of'], ['yes', 'no']], [
            ['«In» es en y «of» es de.', [0, 1]],
            ['«Class» es clase: «in class» quiere decir en clase.', [2, 0]],
            ['«Good» es bueno y «always», siempre.', [3, 4]],
            ['«Blue» es azul y «full of», lleno de.', [5, 6]],
            ['«Yes» es sí. «No» se escribe igual que en español y suena «nóu».', [7, 8]],
          ], 'in es en, of es de, class clase, good bueno, always siempre, blue azul y yes es sí.'),
          margen('Pon al margen qué quiere decir cada grupo de palabras.', ['cerca de la mesa', 'debajo del pupitre', 'esta es mi materia'], [0, 2, 1],
            ['near the table', 'This is my subject.', 'under the desk'], 'Mira la primera palabra de cada grupo.', '«Near» es cerca, «This is» presenta y «under» es debajo.')],
      ],
      'Preguntar y contestar': [
        ['Paso a paso: pregunta y respuesta corta',
          mira('Vamos a volver **pregunta** una afirmación y a contestarla, una cosa a la vez.', [['Diego', 'is', 'tall.'], ['Is', 'Diego', 'tall?'], 'Yes, he is.', "No, he isn't."], [
            ['Empezamos con la afirmación: Diego es alto.', [0, 1, 2]],
            ['Para preguntar, «is» pasa adelante: «Is Diego tall?», ¿Diego es alto?', [3, 4]],
            ['Lo demás se queda igual. En inglés solo va el signo del final.', [5]],
            ['La respuesta corta cambia el nombre por «he»: «Yes, he is».', [6]],
            ['Si no es verdad: «No, he isn\'t», que es «is not» junto.', [7]],
            ['No repitas «Diego» ni «tall»: bastan el pronombre y el verbo.', [6, 7]],
          ], 'Pregunta: verbo, sujeto y lo demás. Respuesta corta: yes o no, el pronombre y el verbo.'),
          mira('Con **varias** personas la pregunta empieza con «Are», y la respuesta también cambia.', ['Are Rosa and Elena sisters?', "No, they aren't.", 'Is Marta a baker?', "No, she isn't."], [
            ['Rosa y Elena son dos, así que la pregunta empieza con «Are».', [0]],
            ['La respuesta cambia los dos nombres por «they».', [1]],
            ['«Aren\'t» es «are not» pegado y suena «arnt».', [1]],
            ['Para una sola mujer: «Is Marta a baker?», ¿Marta es panadera?', [2]],
            ['Su respuesta usa «she»: no, ella no lo es.', [3]],
            ['Cuenta las personas para escoger «Is» o «Are» y el pronombre.', [0, 2]],
          ], 'Una persona: se pregunta con Is y se niega con isn\'t. Varias: con Are y aren\'t.'),
          margen('Todas las respuestas dicen que no. Pon la que va con cada pregunta.', ["No, they aren't.", "No, I'm not.", "No, he isn't."], [2, 1, 0],
            ['Is Tomás sad?', 'Are you a doctor?', 'Are your friends at home?'], 'Mira de quién se pregunta: un hombre, tú o varios.', 'Tomás es he; si te preguntan a ti, respondes con I; tus amigos son they.'),
          toca('Elena está lista y quieres preguntarlo. Toca la pregunta **bien hecha**.', [1], ['Elena is ready?', 'Is Elena ready?', 'Are Elena ready?'],
            'El verbo va primero y debe servir para una sola persona.', 'Elena es una sola: la pregunta empieza con «Is».')],
      ],
      'Más difícil: las formas cortas': [
        ['Paso a paso: encontrar una oración',
          mira('A veces te piden **hallar** la oración que dice algo. Hagámoslo despacio.', ['Look at the photo.', 'This is Mr. Rojas.', 'Is he a doctor?', "No, he isn't.", 'He is a baker.'], [
            ['«Look at the photo» quiere decir mira la foto.', [0]],
            ['«This is Mr. Rojas»: este es el señor Rojas. Presenta a alguien.', [1]],
            ['«Is he a doctor?» solo pregunta si es médico: todavía no responde.', [2]],
            ['«No, he isn\'t» responde que no: esta dice que no es médico.', [3], { 3: 'dice que no' }],
            ['«He is a baker» cuenta que es panadero. No niega nada.', [4]],
            ['Si te piden el «no», busca la oración que niega, no la que pregunta.', [2, 3]],
          ], 'Una respuesta corta se entiende junto con la pregunta de antes: lee las dos.'),
          toca('Subraya la oración que dice que Julia **no** está en casa.', [2], ['Julia is at the park.', 'Is she at home?', "No, she isn't.", 'Her brother is at home.'],
            'Busca una respuesta y mira qué pregunta tiene justo antes.', '«No, she isn\'t» responde a «Is she at home?».')],
        ['Paso a paso: leer una presentación',
          mira('Una presentación suele hablar de **alguien distinto en cada párrafo**. El comienzo dice de quién.', [['Hi! I am Daniela.', 'I am from Montería.'], ['This is my coach.', 'Her name is Elena.'], ['Pablo is my cousin.', 'He is very friendly.'], ['Those two girls are sisters.', 'They are great at football.']], [
            ['«Hi» es otra forma de decir hola. «I am»: habla quien escribe, Daniela.', [0], { 0: 'Daniela' }],
            ['«This is my coach»: ahora presenta a su entrenadora.', [2], { 1: 'entrenadora' }],
            ['«Pablo is my cousin»: este habla de su primo, que es amable.', [4, 5], { 2: 'primo' }],
            ['«Those two girls are sisters»: este párrafo habla de dos hermanas.', [6], { 3: 'hermanas' }],
            ['No hace falta traducir todo: busca el nombre o la palabra de persona.', [0, 2, 4, 6]],
          ], 'Para saber de quién habla un párrafo, mira su comienzo: ahí suele estar la persona.'),
          margen('Pon de quién habla cada párrafo.', ['la mamá', 'el perro', 'dos primos'], [2, 0, 1],
            ['Pablo and Andrés are cousins. They are quiet.', 'This is my mother. She is a baker.', 'My dog is Max. He is very big.'],
            'En cada párrafo busca la palabra de persona o de animal.', '«Cousins» son primos, «mother» es mamá y «dog», perro.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Hay frases que el texto **dice**, otras que **se deducen** y otras que **no aparecen**.', [['Mr. Rojas is a driver.', 'Today he is at home.'], 'He is a driver.', 'He is not at work today.', 'He is tall.'], [
            ['Primero lee el texto: Rojas es conductor y hoy está en casa.', [0, 1], { 0: 'texto' }],
            ['«He is a driver» está escrito casi igual: el texto lo dice.', [2], { 1: 'lo dice' }],
            ['«He is not at work today»: hoy no está trabajando. Eso no está escrito.', [3]],
            ['Pero si hoy está en casa, no está en el trabajo: se deduce.', [1, 3], { 2: 'se deduce' }],
            ['«He is tall», él es alto: nada habla de su estatura. No aparece.', [4], { 3: 'no aparece' }],
            ['Que algo sea posible no basta: tiene que salir del texto.', [4]],
          ], 'Lo dice: está escrito. Se deduce: sale de pensar con las pistas. No aparece: no se habla de eso.'),
          mira('Palabras que sirven para estas frases: **hijos**, **gemelos** y **tiene**.', [['son', 'daughter', 'child'], ['twins', 'married'], ['has', 'not']], [
            ['«Son», que suena «san», es hijo, y «daughter», hija.', [0, 1]],
            ['«Sons» son hijos varones. «Child» es niño o niña.', [0, 2]],
            ['«Twins» son gemelos o mellizos: hermanos que nacen en el mismo parto.', [3]],
            ['«Has» es tiene: «Elena has a dog», Elena tiene un perro.', [5]],
            ['«Not» niega: «not married» quiere decir que no está casado.', [4, 6]],
          ], 'son hijo, daughter hija, child niño, twins gemelos, married casado, has tiene, not niega.'),
          margen('«Julia is my sister. She is five (5) years old.» Pon qué pasa con cada frase.', ['lo dice', 'no aparece', 'se deduce'], [2, 1, 0],
            ['Julia is a child.', 'Julia is quiet.', 'Julia is my sister.'], 'Busca cada idea en el texto; si no está, piensa qué se sabe por la edad.',
            'Con cinco años es una niña; de si es callada no se dice nada; que es mi hermana está escrito.')],
        ['Errores que quitan puntos',
          mira('Antes del examen, mira los **errores** más comunes. Se tacha lo malo y queda lo bueno.', [['I is ready.', 'I am ready.'], ['Is happy.', 'He is happy.'], ['I have nine years.', 'I am nine years old.'], ['They are talls.', 'They are tall.']], [
            ['Con «I» nunca va «is»: se dice «I am ready».', [1], null, [0]],
            ['No quites el sujeto: para decir él es feliz hace falta «He».', [3], null, [2]],
            ['La edad no usa «have», que es tener: usa «to be».', [5], null, [4]],
            ['«Tall» no lleva «s», aunque sean varias personas.', [7], null, [6]],
            ['Revisa siempre tres cosas: sujeto, forma del verbo y palabra que describe.', [1, 3, 5, 7]],
          ], 'I va con am, el sujeto no se quita, la edad va con to be y las descripciones no llevan s.'),
          mira('Tres errores al **negar**, **preguntar** y **contestar**.', [['He not is here.', 'He is not here.'], ['Tomás is sad?', 'Is Tomás sad?'], ["Yes, he's.", 'Yes, he is.']], [
            ['«Not» va después de «is», nunca antes.', [1], null, [0]],
            ['En la pregunta, «Is» va primero: «Is Tomás sad?».', [3], null, [2]],
            ['La respuesta corta con «yes» no se junta: va completa.', [5], null, [4]],
            ['La respuesta con «no» sí se puede juntar: «No, he isn\'t».', [5]],
          ], 'El «not» va después del verbo, la pregunta empieza con él y «Yes, he is» va completo.'),
          toca('Toca las oraciones que están **bien escritas**.', [1, 3], ['We is cousins.', 'She is not ready.', 'I have ten (10) years.', 'Are they at work?'],
            'Revisa el verbo de cada una con su sujeto, y la edad.', 'Con we va are, y la edad se dice con to be, no con have.')],
      ],
    },
    practica: {
      'Desde cero: las personas': ['en-parejas'],
      'Paso a paso: de nombre a pronombre': ['en-hueco'],
      'Paso a paso: elegir am, is o are': ['en-hueco', 'en-arma'],
      'Paso a paso: cómo es y cómo está': ['en-imagen', 'en-arma'],
      'Paso a paso: de quién es': ['en-arma'],
      'Decir que no': ['en-arma'],
      'Paso a paso: pregunta y respuesta corta': ['en-dialogo'],
      'Paso a paso: encontrar una oración': ['en-lee'],
      'Paso a paso: leer una presentación': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Personas y pronombres, am, is y are, descripciones, posesivos, negar, preguntar y leer presentaciones.',
  });

  // ================================================================================================ 2 · Numbers, time and days
  xpDetalla('icf-en-base-2', {
    antes: [
      ['Desde cero: contar del 0 al 12',
        mDib(bolitas, 'Empecemos desde cero: **contar**. Cada número tiene su palabra en inglés.', { n: 0, w: '' }, [
          ['«Zero» quiere decir cero. Suena «zírou», con la «z» zumbada.', { n: 0, w: 'zero' }],
          ['«One, two, three» son uno, dos y tres: «uán», «tu», «zri».', { n: 3, w: 'one, two, three' }],
          ['«Four, five, six» son cuatro, cinco y seis: «for», «fáiv», «siks».', { n: 6, w: 'four, five, six' }],
          ['«Seven, eight, nine» son siete, ocho y nueve: «séven», «éit», «náin».', { n: 9, w: 'seven, eight, nine' }],
          ['«Ten» es diez, «eleven» es once y «twelve», doce.', { n: 12, w: 'ten, eleven, twelve' }],
        ], 'Del 0 al 12 cada número tiene palabra propia: hay que aprenderlas una por una.'),
        hDib(bolitas, 'Mueve el control hasta que haya **eight** bolitas.', { n: 0, w: '' }, { n: 8 },
          [{ k: 'n', min: 0, max: 12, paso: 1, et: 'cantidad' }], 200, 'Cuenta en inglés desde «one» hasta la palabra pedida.', '«Eight» es ocho.'),
        margen('Pon al margen la cifra de cada palabra.', ['4', '11', '2', '9'], [2, 3, 0, 1], ['two', 'nine', 'four', 'eleven'],
          'Recita en orden desde «one» y cuenta con los dedos.', 'Two 2, nine 9, four 4 y eleven 11.')],
    ],
    previo: {
      'Días y meses': [
        ['Desde cero: la semana',
          mira('«Day» es **día** y «week», **semana**. Una semana tiene siete días.', [['Monday', 'Tuesday'], ['Wednesday', 'Thursday', 'Friday'], ['Saturday', 'Sunday'], ['today', 'tomorrow']], [
            ['«Monday» es lunes y suena «mándei». «Tuesday» es martes: «tiúsdei».', [0, 1], { 0: 'inicio' }],
            ['«Wednesday» es miércoles: suena «uénsdei», sin la primera «d».', [2]],
            ['«Thursday» es jueves, «zérsdei», y «Friday» es viernes, «fráidei».', [3, 4]],
            ['«Saturday» es sábado y «Sunday», domingo.', [5, 6], { 2: 'descanso' }],
            ['Sábado y domingo forman el fin de semana.', [5, 6]],
            ['«Today» es hoy y «tomorrow», mañana, o sea el día siguiente.', [7, 8]],
          ], 'La semana va de Monday a Sunday; today es hoy y tomorrow es mañana.'),
          toca('Toca los días del **fin de semana**.', [0, 2], ['Sunday', 'Friday', 'Saturday', 'Monday'],
            'Son los dos días en que casi no hay colegio.', 'Saturday es sábado y Sunday, domingo.')],
      ],
      'Desde cero: los números': [
        ['Paso a paso: del 13 al 19',
          mDib(bloques, 'Una **barra** vale diez y un **cuadrito**, uno. Así se ven los números del 13 al 19.', { d: 1, u: 0, w: 'ten' }, [
            ['Del 13 al 19 las palabras terminan en «teen», que suena «tin» largo.', { u: 3, w: 'thirteen' }],
            ['«Thirteen» es trece: viene de «three», tres, más «teen».', { u: 3, w: 'thirteen' }],
            ['«Fourteen» es catorce y «fifteen», quince: cinco es «five», pero aquí «fif».', { u: 5, w: 'fifteen' }],
            ['«Sixteen» es dieciséis y «seventeen», diecisiete.', { u: 7, w: 'seventeen' }],
            ['«Eighteen» es dieciocho y «nineteen», diecinueve.', { u: 9, w: 'nineteen' }],
            ['Siempre es una barra de diez y algo más: eso dice «teen».', { u: 4, w: 'fourteen' }],
          ], 'Del 13 al 19: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen y nineteen.'),
          margen('Pon al margen la cifra de cada palabra.', ['13', '18', '15', '17'], [1, 2, 3, 0], ['eighteen', 'fifteen', 'seventeen', 'thirteen'],
            'Quita «teen» y reconoce el número que queda.', 'Eighteen 18, fifteen 15, seventeen 17 y thirteen 13.')],
        ['Paso a paso: las decenas',
          mDib(bloques, 'Las **decenas** son grupos de diez: aquí son solo barras.', { d: 1, u: 0, w: 'ten' }, [
            ['Las decenas casi siempre terminan en «ty», que suena «ti» corto.', { d: 2, w: 'twenty' }],
            ['«Twenty» es veinte y «thirty», treinta: «tuénti» y «zérti».', { d: 3, w: 'thirty' }],
            ['«Forty» es cuarenta, sin la «u» de «four». «Fifty» es cincuenta.', { d: 5, w: 'fifty' }],
            ['«Sixty» es sesenta y «seventy», setenta.', { d: 7, w: 'seventy' }],
            ['«Eighty» es ochenta y «ninety», noventa.', { d: 9, w: 'ninety' }],
            ['Diez barras son «one hundred», que quiere decir cien.', { d: 10, w: 'one hundred' }],
          ], 'Las decenas son twenty, thirty, forty, fifty, sixty, seventy, eighty y ninety; cien es one hundred.'),
          hDib(bloques, 'Mueve las barras hasta formar **forty**.', { d: 0, u: 0, w: '' }, { d: 4 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }], 210, '«Forty» se parece a «four».', '«Forty» es cuarenta: son cuatro decenas.')],
      ],
      'La hora': [
        ['Desde cero: leer el reloj',
          mDib(reloj, 'Antes de decir la hora en inglés, miremos bien un **reloj**.', { h: 1, m: 0, r: '' }, [
            ['El reloj tiene dos agujas: la corta marca la hora.', { h: 2, r: 'hour = hora' }],
            ['La larga marca los minutos. «It\'s two» quiere decir son las dos.', { h: 2, r: "It's two" }],
            ['«O\'clock» es en punto: la aguja larga está arriba, en el 12.', { h: 5, r: "five o'clock" }],
            ['Una vuelta completa de la aguja larga son sesenta minutos.', { h: 6, r: '60 minutos' }],
            ['«Half» es la mitad: media vuelta, treinta minutos, aguja en el 6.', { m: 30, r: 'half = 30 minutos' }],
            ['«Quarter» es un cuarto: quince minutos, con la aguja en el 3.', { m: 15, r: 'quarter = 15 minutos' }],
          ], "O'clock es en punto, half son 30 minutos y quarter son 15.", 184),
          hDib(reloj, "Marca en el reloj **eleven o'clock**.", { h: 3, m: 30, r: '' }, { h: 11, m: 0 }, AGUJAS, 262,
            "«O'clock» dice dónde va la aguja larga.", "«Eleven o'clock» son las 11 en punto.", hora)],
      ],
      'In, on, at': [
        ['Paso a paso: las palabras de un horario',
          mira('Un **horario** es el aviso que dice cuándo se puede ir. Usa estas palabras.', [['open', 'closed'], ['starts', 'finishes'], ['class', 'office', 'holidays'], ['visit', 'call', 'bring']], [
            ['«Open» es abierto o abrir, y «closed», cerrado.', [0, 1]],
            ['«Starts» quiere decir empieza y «finishes», termina.', [2, 3]],
            ['«Class» es clase, «office» es oficina y «holidays», vacaciones.', [4, 5, 6]],
            ['«Visit» es visitar, «call» es llamar y «bring», traer.', [7, 8, 9]],
            ['«You can» es puedes: «You can visit» quiere decir puedes visitar.', [7]],
          ], 'open es abierto, closed cerrado, starts empieza, finishes termina y holidays son vacaciones.'),
          mira('Un **club** donde se hace deporte usa además estas.', [['door', 'café', 'shop'], ['swimming', 'football', 'dance'], ['coach', 'players', 'members', 'visitors'], ['water', 'towel', 'cap'], ['ticket', 'costs']], [
            ['«Door» es puerta, «café» es cafetería y «shop», tienda.', [0, 1, 2]],
            ['«Swimming» es natación, «football» es fútbol y «dance», baile.', [3, 4, 5]],
            ['«Coach» es entrenador o entrenadora y «players», jugadores.', [6, 7]],
            ['«Members» son los socios y «visitors», los visitantes.', [8, 9]],
            ['«Water» es agua, «towel» es toalla y «cap», gorro o gorra.', [10, 11, 12]],
            ['«Ticket» es boleta y «costs», cuesta: sirven para hablar de precios.', [13, 14]],
          ], 'swimming natación, dance baile, coach entrenador, players jugadores, visitors visitantes.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['cerrado', 'vacaciones', 'empieza', 'toalla'], [2, 3, 0, 1], ['starts', 'towel', 'closed', 'holidays'],
            'Una habla de la hora de inicio, otra de un descanso largo.', 'Starts empieza, towel toalla, closed cerrado y holidays vacaciones.')],
      ],
    },
    luego: {
      'Desde cero: los números': [
        ['Paso a paso: armar un número de dos cifras',
          mDib(bloques, 'Juntemos decenas y unidades para decir **cualquier número** hasta 99.', { d: 2, u: 0, w: 'twenty' }, [
            ['Para el 23 se dice primero la decena, «twenty», y luego «three».', { u: 3, w: 'twenty-three' }],
            ['Entre las dos palabras va un guion, que las une en un solo número.', { u: 4, w: 'twenty-four' }],
            ['En el 58, la decena es «fifty» y la unidad, «eight».', { d: 5, u: 8, w: 'fifty-eight' }],
            ['En el 36, se junta «thirty» con «six».', { d: 3, u: 6, w: 'thirty-six' }],
            ['Al revés: «ninety-four» son nueve barras y cuatro cuadritos, 94.', { d: 9, u: 4, w: 'ninety-four' }],
            ['Del 13 al 19 no hay guion: son una sola palabra.', { d: 1, u: 6, w: 'sixteen' }],
          ], 'Primero la decena terminada en -ty y luego la unidad, unidas con un guion.'),
          hDib(bloques, 'Arma con barras y cuadritos el número **sixty-two**.', { d: 0, u: 0, w: '' }, { d: 6, u: 2 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }], 262,
            'La primera palabra manda las barras y la segunda, los cuadritos.', '«Sixty-two» son 6 decenas y 2 unidades: 62.'),
          margen('Pon al margen cada número en cifras.', ['27', '72', '51'], [1, 2, 0], ['seventy-two', 'fifty-one', 'twenty-seven'],
            'La palabra antes del guion son las decenas.', 'Seventy-two 72, fifty-one 51 y twenty-seven 27.')],
      ],
      'La hora': [
        ['Paso a paso: past y to',
          mDib(reloj, 'Cuando no es en punto, se usan **past** (pasadas) y **to** (para).', { h: 6, m: 0, r: "six o'clock" }, [
            ['«Past» es pasadas: «half past six» son las seis y media.', { m: 30, r: 'half past six' }],
            ['El orden es al revés: primero los minutos y después la hora.', { m: 30, r: 'minutos + past + hora' }],
            ['«Quarter past eleven»: pasó un cuarto de hora de las once, 11:15.', { h: 11, m: 15, r: 'quarter past eleven' }],
            ['Con otros minutos igual: «five past two» son las 2:05.', { h: 2, m: 5, r: 'five past two' }],
            ['«To» es para: «quarter to five» es un cuarto para las cinco, 4:45.', { h: 4, m: 45, r: 'quarter to five' }],
            ['Con «to», la aguja corta todavía no llega a la hora nombrada.', { h: 4, m: 45, r: 'aún no son las 5' }],
          ], 'Past cuenta minutos después de la hora nombrada; to, los minutos que faltan para ella.', 184),
          hDib(reloj, 'Marca en el reloj **half past ten**.', { h: 12, m: 0, r: '' }, { h: 10, m: 30 }, AGUJAS, 262,
            'La palabra antes de «past» da los minutos; la de después, la hora.', '«Half past ten» son las 10:30.', hora),
          hDib(reloj, 'Ahora con «to»: marca **quarter to eight**.', { h: 12, m: 0, r: '' }, { h: 7, m: 45 }, AGUJAS, 262,
            'Todavía no son las ocho: faltan quince minutos.', '«Quarter to eight» son las 7:45.', hora)],
      ],
      'Días y meses': [
        ['Paso a paso: los doce meses',
          mira('«Month» es **mes** y «year», **año**. Un año tiene doce meses.', [['January', 'February', 'March'], ['April', 'May', 'June'], ['July', 'August', 'September'], ['October', 'November', 'December']], [
            ['Enero, febrero y marzo: «January», «February» y «March».', [0, 1, 2]],
            ['«January» suena «yánueri» y «February», «fébrueri».', [0, 1]],
            ['Abril, mayo y junio: «April», «May» y «June», que suena «yun».', [3, 4, 5]],
            ['Julio es «July», que suena «yulái», y agosto, «August».', [6, 7]],
            ['Septiembre y octubre son «September» y «October».', [8, 9]],
            ['Noviembre y diciembre son «November» y «December».', [10, 11]],
            ['Todos se escriben con mayúscula, aunque vayan en medio de la oración.', [0, 3, 6, 9]],
          ], 'Los meses se parecen a los nuestros, de January a December, y llevan mayúscula.'),
          margen('Pon al margen qué mes es.', ['junio', 'enero', 'agosto', 'marzo'], [2, 3, 0, 1], ['August', 'March', 'June', 'January'],
            'Compara las primeras letras con el nombre en español.', 'August agosto, March marzo, June junio y January enero.')],
        ['Paso a paso: ¿día, mes u hora?',
          mira('Con una **pista** en la palabra sabes si es un día, un mes o una hora.', ['Thursday', 'April', 'half past nine', "two o'clock", 'June'], [
            ['Primera pista: si termina en «day», es un día de la semana.', [0], { 0: 'día' }],
            ['Segunda: si es uno de los doce nombres, como «April», es un mes.', [1], { 1: 'mes' }],
            ['Tercera: si dice «half» o «past», habla del reloj: es una hora.', [2], { 2: 'hora' }],
            ['Cuarta: «o\'clock» es en punto, así que también es una hora.', [3], { 3: 'hora' }],
            ['Quinta: «June» no termina en «day» ni habla del reloj: es mes.', [4], { 4: 'mes' }],
          ], 'Termina en -day: día. Nombre del calendario: mes. Past, half u o\'clock: hora.'),
          margen('¿Qué es cada una?', ['mes', 'hora', 'día'], [2, 1, 0], ['Saturday', 'quarter past one', 'November'],
            'Busca «day», o las palabras del reloj.', 'Saturday es un día, quarter past one una hora y November un mes.')],
      ],
      'In, on, at': [
        ['Paso a paso: elegir on, at, in y from',
          mira('Para llenar el hueco, mira **lo que viene después**: un día, una hora, un mes o una pareja.', [['The party is', 'on', 'Thursday.'], ['The film starts', 'at', "two o'clock."], ['My birthday is', 'in', 'June.'], ['I study', 'from', 'Monday to Wednesday.']], [
            ['«Party» es fiesta. Después viene un día: va «on».', [1, 2]],
            ['«Film» es película. Después viene una hora: va «at».', [4, 5]],
            ['«Birthday» es cumpleaños. Después viene un mes: va «in».', [7, 8]],
            ['«I study» es yo estudio. Si más adelante hay «to», va «from».', [10, 11]],
            ['«From … to …» quiere decir desde … y hasta.', [10, 11]],
            ['«Of» quiere decir de, y no sirve para decir cuándo.', [2, 5, 8]],
          ], 'Día: on. Hora: at. Mes: in. Desde y hasta: from … to.'),
          xpHaz('fichas', 'Completa: ___ April, ___ half past one y ___ Wednesday to Friday.', { slots: [{ x: 60, y: 46, w: 90, et: 'April' }, { x: 170, y: 46, w: 100, et: 'half past one' }, { x: 280, y: 46, w: 100, et: '… to Friday' }], fichas: ['on', 'at', 'from', 'in'], meta: ['in', 'at', 'from'], alto: 96, pista: 'Mira si es un mes, una hora o una pareja con «to».' },
            'Mes con in, hora con at y la pareja con from … to.')],
        ['Paso a paso: la parte del día',
          mDib(dia, 'El día se parte en **momentos**. Sigue al sol.', { p: 0, r: '' }, [
            ['«Morning» es la mañana, hasta el mediodía: «in the morning».', { p: 0, r: 'la mañana' }],
            ['«Afternoon» es la tarde, después del mediodía.', { p: 1, r: 'la tarde' }],
            ['«Evening» es el final de la tarde y el comienzo de la noche.', { p: 2, r: 'al anochecer' }],
            ['«Night» es la noche. Aquí no se usa «in»: «at night».', { p: 3, r: 'la noche' }],
            ['«A.m.» marca las horas de antes del mediodía.', { p: 0, r: 'a.m.: antes del mediodía' }],
            ['«P.m.» marca las de después: «2 p.m.» son las dos de la tarde.', { p: 1, r: 'p.m.: después del mediodía' }],
          ], 'In the morning, in the afternoon, in the evening y at night.'),
          mira('Para saber **cuándo** pasa algo, halla la actividad y su palabra de tiempo.', ['The shop opens at nine in the morning.', 'The chess class is in the afternoon.', 'On Wednesday evening there is a film.'], [
            ['«The shop opens» es la tienda abre: a las nueve de la mañana.', [0], { 0: 'mañana' }],
            ['«Chess» es ajedrez: la clase de ajedrez es por la tarde.', [1], { 1: 'tarde' }],
            ['«Wednesday evening» es el miércoles al anochecer.', [2], { 2: 'anochecer' }],
            ['«There is» quiere decir hay: ese miércoles hay una película.', [2]],
            ['Primero encuentra la actividad y después «morning», «afternoon» o «evening».', [0, 1, 2]],
          ], 'Busca la actividad y lee la palabra de tiempo que la acompaña.'),
          margen('¿En qué parte del día cae cada hora?', ['in the evening', 'in the morning', 'in the afternoon'], [1, 0, 2], ['8 a.m.', '7 p.m.', '3 p.m.'],
            'Mira primero si es a.m. o p.m. y después el número.', '8 a.m. es de mañana, 7 p.m. al anochecer y 3 p.m. de tarde.')],
      ],
      'Más difícil: -teen o -ty': [
        ['Paso a paso: cuánto cuesta',
          mira('Para leer un **precio** hay que saber quién paga y cuánto.', ['A ticket costs twenty thousand pesos.', 'Children pay twelve thousand.', 'The museum is free on Sunday.', 'Students pay ten thousand a month.', 'The first visit is free.'], [
            ['«Ticket» es boleta y «costs», cuesta: veinte mil pesos.', [0]],
            ['«Pay» es pagar. «Children» son los niños: pagan doce mil.', [1]],
            ['«Free» es gratis: el museo es gratis el domingo.', [2]],
            ['«Students» son estudiantes y «month», mes: pagan diez mil al mes.', [3]],
            ['«First» quiere decir primero o primera: la primera visita es gratis.', [4]],
            ['Para saber cuánto paga un grupo, busca su nombre y el verbo «pay».', [1]],
          ], 'costs cuesta, pay pagar, free gratis, thousand mil. Busca primero quién paga.'),
          toca('Subraya la oración que dice cuánto pagan los **jugadores**.', [2], ['A uniform costs eighteen thousand.', 'Adults pay fifteen thousand.', 'Players pay nine thousand.', 'The water is free.'],
            'Busca la palabra que significa jugadores.', '«Players» son los jugadores: pagan nueve mil.')],
        ['Paso a paso: ¿dónde está la respuesta?',
          mira('Cada pregunta se responde en **un párrafo**, o en ninguno.', ['The library opens on Monday.', 'Readers are between eight and twelve years old.', 'Guests pay five thousand pesos.'], [
            ['«Library» es biblioteca. Si preguntan cuándo abre, mira días y horas.', [0], { 0: 'cuándo' }],
            ['«Readers» son lectores y «between», entre: aquí está la edad.', [1], { 1: 'edad' }],
            ['«Guests» son invitados. Si preguntan cuánto se paga, busca «pay».', [2], { 2: 'cuánto' }],
            ['Si preguntan dónde queda, busca un lugar. Ningún párrafo lo dice.', [0, 1, 2]],
            ['Entonces la respuesta es que no está: no se inventa.', []],
          ], 'Escoge la palabra clave de la pregunta y búscala; si ningún párrafo responde, no está.'),
          margen('Pon qué pregunta responde cada párrafo.', ['¿cuánto vale?', '¿qué edad?', '¿cuándo es?'], [2, 0, 1],
            ['The painting (pintura) class is on Tuesday.', 'It costs ten thousand pesos.', 'It is for (para) children between six and nine.'],
            'Busca un día, un precio o unas edades.', 'El día responde cuándo, los pesos cuánto y «between» la edad.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes con números, horas y fechas.', [['in Friday', 'on Friday'], ['at March', 'in March'], ['half past nine = 8:30', 'half past nine = 9:30'], ['thirteen = 30', 'thirteen = 13'], ['monday', 'Monday']], [
            ['Con un día va «on», no «in»: «on Friday».', [1], null, [0]],
            ['Con un mes va «in», no «at»: «in March».', [3], null, [2]],
            ['«Half past nine» ya pasó las nueve: son las 9:30.', [5], null, [4]],
            ['«Thirteen» es 13; para treinta se dice «thirty».', [7], null, [6]],
            ['Los días van siempre con mayúscula: «Monday».', [9], null, [8]],
          ], 'On con días, in con meses, past es después, -teen no es -ty y los días llevan mayúscula.'),
          toca('Toca lo que está **bien escrito**.', [1, 3], ['on August', "at five o'clock", 'in Saturday', 'in September'],
            'Mira en cada uno si es un mes, una hora o un día.', 'La hora va con at y el mes con in; un día pide on.')],
      ],
    },
    practica: {
      'Paso a paso: las decenas': ['en-parejas'],
      'Paso a paso: armar un número de dos cifras': ['en-arma'],
      'Desde cero: leer el reloj': ['en-imagen'],
      'Paso a paso: past y to': ['en-hueco', 'en-arma'],
      'Desde cero: la semana': ['en-arma'],
      'Paso a paso: ¿día, mes u hora?': ['en-arma'],
      'Paso a paso: elegir on, at, in y from': ['en-hueco'],
      'Paso a paso: la parte del día': ['en-arma'],
      'Paso a paso: cuánto cuesta': ['en-dialogo'],
      'Paso a paso: ¿dónde está la respuesta?': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Números, reloj, días, meses, on, at e in, partes del día, precios y cómo buscar una respuesta.',
  });

  // ============================================================================================================== 3 · My world
  xpDetalla('icf-en-base-3', {
    antes: [
      ['Desde cero: las cosas que te rodean',
        mira('Empecemos desde cero, con los **nombres** de las cosas que ves cada día.', [['table', 'chair', 'bed'], ['door', 'window', 'wall'], ['clock', 'lamp', 'piano'], ['book', 'ball', 'box']], [
          ['«Table» es mesa, «chair» es silla y «bed», cama.', [0, 1, 2]],
          ['«Door» es puerta, «window» es ventana y «wall», pared.', [3, 4, 5]],
          ['«Clock» es reloj de pared, «lamp» es lámpara y «piano», piano.', [6, 7, 8]],
          ['«Book» es libro, «ball» es balón y «box», caja.', [9, 10, 11]],
          ['«This is a chair» quiere decir esto es una silla.', [1]],
          ['«The» es el o la: «the door» es la puerta.', [3]],
        ], 'table es mesa, chair silla, bed cama, door puerta, window ventana, wall pared y box caja.'),
        mira('Ahora cosas que **llevas** o tienes en casa.', [['bag', 'keys', 'shoes'], ['egg', 'apple', 'umbrella'], ['cat', 'plants', 'desk']], [
          ['«Bag» es bolso o maleta, «keys» son llaves y «shoes», zapatos.', [0, 1, 2]],
          ['«Egg» es huevo y «apple», manzana.', [3, 4]],
          ['«Umbrella», que suena «ambréla», es paraguas o sombrilla.', [5]],
          ['«Cat» es gato y «plants» son plantas.', [6, 7]],
          ['«Desk» es escritorio o pupitre: una mesa para estudiar.', [8]],
        ], 'bag es bolso, keys llaves, shoes zapatos, egg huevo, umbrella paraguas y desk escritorio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['cama', 'pared', 'silla', 'ventana'], [3, 0, 1, 2], ['window', 'bed', 'wall', 'chair'],
          'Dos son para descansar el cuerpo y dos son partes de un cuarto.', 'Window ventana, bed cama, wall pared y chair silla.')],
      ['Desde cero: la familia',
        mira('«Family» es **familia**. Cada persona tiene su palabra.', [['mother', 'father', 'parents'], ['sister', 'brother', 'little'], ['grandmother', 'grandfather', 'uncle'], ['live', 'with', 'people']], [
          ['«Mother» es mamá, «father» es papá y «parents», los dos juntos.', [0, 1, 2]],
          ['«Sister» es hermana y «brother», hermano.', [3, 4]],
          ['«Little» es pequeño: «my little brother», mi hermanito.', [5, 4]],
          ['«Grandmother» es abuela y «grandfather», abuelo.', [6, 7]],
          ['«Uncle», que suena «ánkol», es tío. La tía es «aunt».', [8]],
          ['«I live with my uncle» es: vivo con mi tío.', [9, 10, 8]],
          ['«People» quiere decir personas: en una casa viven varias.', [11]],
        ], 'mother, father, parents, sister, brother, grandmother, grandfather, uncle; live vivir y with con.'),
        toca('Toca las palabras que nombran a una **mujer**.', [1, 3], ['grandfather', 'sister', 'uncle', 'grandmother'],
          'Piensa quién es cada persona en una familia.', 'Sister es hermana y grandmother, abuela.')],
    ],
    luego: {
      'Desde cero: tu gente y tu casa': [
        ['Paso a paso: dentro de la casa',
          mDib(casa, '«House» es **casa**. Cada cuarto, o «room», tiene su nombre.', { c: -1, r: '' }, [
            ['«Bedroom» es la habitación: el cuarto donde está la cama.', { c: 0, r: 'habitación' }],
            ['«Bathroom» es el baño, donde te bañas.', { c: 1, r: 'baño' }],
            ['«Living room» es la sala, donde la familia se sienta a charlar.', { c: 2, r: 'sala' }],
            ['«Kitchen» es la cocina. Ahí se prepara la «food», la comida.', { c: 3, r: 'cocina' }],
            ['«Garden» es el jardín, con «flowers», flores, y un «tree», árbol.', { c: 4, r: 'jardín' }],
            ['«Garage» es el garaje, donde se guarda el carro.', { c: 5, r: 'garaje' }],
          ], 'bedroom habitación, bathroom baño, living room sala, kitchen cocina, garden jardín.', 196),
          hDib(casa, 'Mueve la luz hasta el cuarto donde se **cocina**.', { c: 0, r: '' }, { c: 3 },
            [{ k: 'c', min: 0, max: 5, paso: 1, et: 'cuarto' }], 240, 'Recuerda el nombre del cuarto de la comida.', 'La comida se prepara en la «kitchen».'),
          margen('Pon al margen qué parte de la casa es.', ['sala', 'jardín', 'habitación'], [2, 0, 1], ['bedroom', 'living room', 'garden'],
            'Una tiene cama, otra sillones y otra flores.', 'Bedroom habitación, living room sala y garden jardín.')],
        ['Paso a paso: en la calle',
          mira('Fuera de la casa está la «street», la **calle**, con sus lugares.', [['street', 'near', 'opposite'], ['bakery', 'drugstore'], ['park', 'school', 'hospital'], ['bank', 'market', 'cinema', 'library']], [
            ['«Bakery» es panadería: allí venden «bread», que es pan.', [3]],
            ['«Drugstore» es droguería: allí venden «medicine», o sea remedios.', [4]],
            ['«Park» es parque, «school» es colegio y «hospital», hospital.', [5, 6, 7]],
            ['«Bank» es banco, «market» es mercado y «cinema», cine.', [8, 9, 10]],
            ['«Library» es biblioteca. No es una librería.', [11]],
            ['«Near» es cerca y «opposite», enfrente: «opposite the bank».', [1, 2]],
            ['En una tienda uno compra, que en inglés es «buy»: «buy bread».', [3]],
          ], 'bakery panadería, drugstore droguería, library biblioteca, near cerca y opposite enfrente.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['biblioteca', 'panadería', 'enfrente', 'droguería'], [3, 2, 0, 1], ['drugstore', 'opposite', 'library', 'bakery'],
            'Dos son tiendas, una es un lugar de libros y otra dice dónde.', 'Drugstore droguería, opposite enfrente, library biblioteca y bakery panadería.')],
        ['Paso a paso: ¿familia, casa o calle?',
          mira('Para ordenar una palabra, hazte **tres preguntas** en este orden.', ['grandfather', 'living room', 'bank', 'brother', 'garage', 'cinema'], [
            ['¿Es una persona de tu hogar? Abuelo: va en familia.', [0], { 0: 'familia' }],
            ['¿Es una parte de la casa? La sala: va en casa.', [1], { 1: 'casa' }],
            ['¿Es un lugar de afuera? El banco: va en calle.', [2], { 2: 'calle' }],
            ['«Brother» es hermano: una persona, así que es familia.', [3], { 3: 'familia' }],
            ['«Garage» es el garaje: un espacio de la casa.', [4], { 4: 'casa' }],
            ['«Cinema» es el cine: un lugar de la calle.', [5], { 5: 'calle' }],
          ], 'Persona: familia. Cuarto o espacio del hogar: casa. Tienda o lugar de afuera: calle.'),
          margen('¿A qué grupo va cada palabra?', ['calle', 'casa', 'familia'], [0, 2, 1], ['market', 'uncle', 'garden'],
            'Primero piensa qué quiere decir cada una.', 'Market es de la calle, uncle de la familia y garden de la casa.')],
        ['Paso a paso: él, ella y ellos',
          mira('Un **pronombre** reemplaza a algo ya nombrado: «he» él, «she» ella, «they» ellos.', [['My uncle is a driver.', 'He is in his car.'], ['My aunt is a nurse.', 'She is very happy.'], ['The keys are old.', 'They are in my bag.'], ['cook', 'restaurant', 'ill', 'go', 'when']], [
            ['Mi tío es conductor. «He» es él: señala a mi tío.', [0, 1], { 0: 'he: uncle' }],
            ['«Nurse» es enfermera. «She» señala a mi tía, la única mujer.', [2, 3], { 1: 'she: aunt' }],
            ['«The keys» son las llaves, varias cosas: por eso «they».', [4, 5], { 2: 'they: keys' }],
            ['«Cook» es cocinero. Como verbo, «to cook» es cocinar.', [6]],
            ['«Restaurant» es restaurante y «ill», que suena «il», enfermo.', [7, 8]],
            ['«Go» quiere decir ir y «when», cuando.', [9, 10]],
          ], 'He señala a un hombre, she a una mujer y they a varias personas o cosas.'),
          margen('«My grandfather is at home. The books are new. My sister is little.» ¿A quién señala cada pronombre?', ['sister', 'grandfather', 'books'], [2, 1, 0], ['they', 'he', 'she'],
            'Uno pide varios, otro un hombre y otro una mujer.', 'They son los libros, he es el abuelo y she, la hermana.')],
      ],
      'A, an y el plural': [
        ['Paso a paso: uno o varios',
          mira('«Singular» es **uno** y «plural», **varios**. En inglés se nota en la palabra.', [['a bank', 'an egg'], ['a nurse', 'an engineer'], ['two beds', 'three boxes'], ['one child', 'two children'], ['any']], [
            ['«A» y «an» quieren decir un o una: van solo con uno.', [0, 1]],
            ['Antes de un sonido de vocal va «an»; antes de consonante, «a».', [1, 0]],
            ['Con oficios igual: «a nurse» y «an engineer», un ingeniero.', [2, 3]],
            ['Si son varios se añade «s» y se quita la «a».', [4]],
            ['«Box» termina en «x» y recibe «es»: «three boxes».', [5]],
            ['Unas pocas cambian: «child», niño, en plural es «children».', [6, 7]],
            ['«Any» quiere decir ningún cuando se niega: pronto lo verás.', [8]],
          ], 'A y an solo para uno; an antes de sonido de vocal; plural con -s o -es.'),
          xpHaz('fichas', 'Pon cada palabra en su lugar. «Orange» quiere decir naranja.', { slots: [{ x: 60, y: 46, w: 100, et: 'a …' }, { x: 170, y: 46, w: 100, et: 'an …' }, { x: 280, y: 46, w: 100, et: 'two …' }], fichas: ['shoes', 'cinema', 'orange'], meta: ['cinema', 'orange', 'shoes'], alto: 96, pista: 'Mira cuál está en plural y cuál empieza con vocal.' },
            '«A cinema», «an orange» y «two shoes».')],
      ],
      'There is, there are': [
        ['Paso a paso: contar lo que hay',
          mira('Para decir que **hay** algo, primero cuenta: ¿es uno o son varios?', [['There is', 'a ball.'], ['There are', 'four chairs.'], ['There is', 'an apple.'], ["There aren't", 'any shoes.'], ["There isn't", 'a clock.']], [
            ['Un balón es uno solo: «There is a ball», hay un balón.', [0, 1]],
            ['Cuatro sillas son varias: se dice «There are four chairs».', [2, 3]],
            ['Una manzana es una: «There is», y «an» porque suena a vocal.', [4, 5]],
            ['«There aren\'t any shoes» quiere decir no hay ningún zapato.', [6, 7]],
            ['«Any» acompaña a lo que está en plural cuando se niega.', [7]],
            ['«There isn\'t a clock» es: no hay reloj.', [8, 9]],
          ], 'Uno: there is. Varios: there are. No hay: there isn\'t, o there aren\'t any.'),
          margen('Completa cada oración. La última dice que no hay.', ["There isn't", 'There are', 'There is'], [1, 2, 0],
            ['___ two cats.', '___ a bed.', '___ a television. (no hay televisor)'], 'Cuenta las cosas y mira si se niega.', 'Dos gatos: there are; una cama: there is; sin televisor: there isn\'t.')],
      ],
      'Dónde está': [
        ['Paso a paso: dónde queda cada cosa',
          mDib(balon, '«Where is the ball?» pregunta **dónde está** el balón. Responde una palabra de lugar.', { p: 0, r: '' }, [
            ['«On» es encima y tocando: el balón está sobre el «car», el carro.', { p: 0, r: 'on the car' }],
            ['«Under» es debajo: ahora está bajo el carro.', { p: 1, r: 'under the car' }],
            ['«Next to» son dos palabras y quieren decir al lado de.', { p: 2, r: 'next to the car' }],
            ['«In» es dentro: el balón está en la caja.', { p: 3, r: 'in the box' }],
            ['«Where» es dónde. Mira siempre la palabra que va antes del lugar.', { p: 0, r: 'Where is the ball?' }],
          ], 'On encima, under debajo, next to al lado e in dentro.', 196),
          margen('Pon al margen dónde está cada cosa.', ['debajo de la silla', 'encima de la cama', 'dentro de la maleta', 'al lado de la puerta'], [2, 3, 0, 1],
            ['in the bag', 'next to the door', 'under the chair', 'on the bed'], 'Mira la primera palabra o las dos primeras de cada línea.', 'In dentro, next to al lado, under debajo y on encima.')],
        ['Paso a paso: completar oraciones de una casa',
          mira('Para llenar un hueco, mira **lo que viene** antes y después.', ['___ three beds.', '___ a big window.', 'My aunt is ___ doctor.', 'The keys are ___ the table.', ['small', 'sleeps']], [
            ['Después dice tres camas. Son varias: va «There are».', [0], { 0: 'There are' }],
            ['Aquí hay una sola ventana: va «There is».', [1], { 1: 'There is' }],
            ['«Big» quiere decir grande y «small», pequeño.', [1, 4]],
            ['Antes de un oficio, cuando es una persona, va «a».', [2], { 2: 'a' }],
            ['Las llaves están encima de la mesa: va «on».', [3], { 3: 'on' }],
            ['«Sleeps» es duerme: «The cat sleeps», el gato duerme.', [5]],
          ], 'Varias: there are. Una: there is. Antes del oficio: a. Encima: on.'),
          margen('Escoge lo que le falta a cada oración.', ['under', 'There is', 'There are'], [2, 1, 0],
            ['___ five plants in the garden.', '___ a lamp on my desk.', 'The bag is ___ the desk. (debajo)'],
            'Cuenta las cosas; en la última te dicen el lugar.', 'Cinco plantas: there are; una lámpara: there is; debajo: under.')],
        ['Paso a paso: comprobar dónde está',
          mira('Para saber si una frase es **falsa**, busca el mismo objeto en el texto y compara.', ['In the living room there is a sofa (sofá).', 'The cat is on the sofa.', 'The ball is under the piano.', 'The keys are next to the lamp.'], [
            ['Alguien dice «The ball is on the piano». Busca «ball».', [2]],
            ['El texto dice «under», debajo: la frase es falsa.', [2], { 2: 'no es «on»' }],
            ['Otra frase: «The cat is under the sofa». El texto dice «on».', [1], { 1: 'es «on»' }],
            ['Otra: «The keys are in the lamp». Están al lado, no dentro.', [3], { 3: 'es «next to»' }],
            ['Método: halla el objeto y compara solo la palabra de lugar.', [1, 2, 3]],
          ], 'Busca el mismo objeto y compara la palabra de lugar: si cambia, la frase es falsa.'),
          toca('Es falso que «The book is under the chair». Toca la oración que lo demuestra.', [1], ['The chair is new.', 'The book is on the chair.', 'The bag is under the chair.'],
            'Busca la oración que habla del libro.', 'El libro está encima de la silla, no debajo.')],
      ],
      'Más difícil: oficios y lugares': [
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Una idea puede estar **escrita**, salir de **pensar** con las pistas o **no aparecer**.', [['My aunt is a teacher.', 'She works at a school near our house.'], 'The school is near our house.', 'My aunt works with students.', 'The school is big.', ['sell', 'cake']], [
            ['«Works» es trabaja: mi tía es profesora en un colegio cercano.', [0, 1], { 0: 'texto' }],
            ['El colegio está cerca de la casa: está escrito. Lo dice.', [2], { 1: 'lo dice' }],
            ['¿Trabaja con estudiantes? El texto no lo escribe así.', [3]],
            ['Pero es profesora en un colegio: se deduce que trabaja con estudiantes.', [0, 3], { 2: 'se deduce' }],
            ['Del tamaño del colegio nadie habla: no aparece.', [4], { 3: 'no aparece' }],
            ['Dos palabras que sirven aquí: «sell» es vender y «cake», torta.', [5, 6]],
          ], 'Lo dice: está escrito. Se deduce: sale de las pistas. No aparece: no se habla de eso.'),
          margen('«There is a bakery opposite our house.» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ['Our house is near a bakery.', 'The bread is cheap. (barato)', 'The bakery is opposite our house.'],
            'Una repite el texto, otra sale de pensarlo y de otra no se habla.', 'Si está enfrente, está cerca; del precio no se dice nada; lo otro está escrito.')],
        ['Paso a paso: mirar solo el comienzo',
          mira('La primera oración de un párrafo suele **anunciar** de qué trata.', ['My name is Rosa.', 'In my house there are two floors.', 'My uncle has a job: he is a driver.', 'Our neighbourhood is quiet.', ['what', 'nice']], [
            ['«Name» es nombre: el primer párrafo presenta a quien escribe.', [0], { 0: 'quién' }],
            ['«Floors» son pisos: el segundo habla de la casa por dentro.', [1], { 1: 'la casa' }],
            ['«Job» es oficio: la pregunta por el trabajo del tío va al tercero.', [2], { 2: 'un oficio' }],
            ['«Neighbourhood» es barrio: allí estarían las tiendas y la calle.', [3], { 3: 'el barrio' }],
            ['«What» es qué o cuál, y «nice», agradable o bonito.', [4, 5]],
            ['«Is there…?» pregunta si hay algo: piensa en qué párrafo cabría.', [1, 3]],
          ], 'Mira la palabra principal de la pregunta y busca el comienzo que promete ese tema.'),
          margen('¿Qué pregunta buscarías en cada comienzo?', ['Is there a market?', 'What is your name?', 'Is there a bathroom?'], [2, 0, 1],
            ['In our house there are four rooms.', 'Near us there are many shops. (cerca hay muchas tiendas)', 'Hi! I am a new student.'],
            'Un comienzo habla de la casa, otro de afuera y otro de quien escribe.', 'El baño es de la casa, el mercado está afuera y el nombre, en la presentación.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes: se tacha lo malo y queda lo bueno.', [['a apple', 'an apple'], ['two chair', 'two chairs'], ['There is two beds.', 'There are two beds.'], ['on the box (dentro)', 'in the box'], ['a keys', 'keys']], [
            ['Antes de un sonido de vocal va «an»: «an apple».', [1], null, [0]],
            ['Si son dos, la palabra lleva «s»: «two chairs».', [3], null, [2]],
            ['Con dos camas se usa «There are», no «There is».', [5], null, [4]],
            ['Para decir dentro se usa «in»; «on» sería encima.', [7], null, [6]],
            ['«A» nunca acompaña a un plural: «keys», sin «a».', [9], null, [8]],
          ], 'An antes de vocal, -s en plural, there are para varios, in para dentro y sin a en plural.'),
          toca('Toca las que están **bien escritas**.', [0, 2], ['an umbrella', 'a eggs', 'There are three cats.', 'two table'],
            'Revisa si es uno o son varios, y la primera letra.', '«An umbrella» y «There are three cats» están bien.')],
      ],
    },
    practica: {
      'Paso a paso: dentro de la casa': ['en-parejas'],
      'Paso a paso: en la calle': ['en-parejas'],
      'Paso a paso: uno o varios': ['en-arma'],
      'Paso a paso: contar lo que hay': ['en-hueco', 'en-arma'],
      'Paso a paso: dónde queda cada cosa': ['en-hueco', 'en-arma'],
      'Paso a paso: completar oraciones de una casa': ['en-arma'],
      'Paso a paso: comprobar dónde está': ['en-dialogo'],
      'Paso a paso: lo dice, se deduce o no aparece': ['en-lee'],
      'Paso a paso: mirar solo el comienzo': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: 'Cosas, familia, casa y calle; a, an y plural; there is y there are; el lugar y cómo leer sobre tu mundo.',
  });

  // ================================================================================================== 4 · Do it, don't do it
  const PROHIBIDOS = cartel(['NO SMOKING', 'NO JUMPING', 'NO SWIMMING', 'NO EATING']);
  const COMPLETOS = cartel(['WASH YOUR HANDS', 'YOU CAN SIT HERE', 'PLAYERS MUST COME EARLY', 'NO EATING']);
  xpDetalla('icf-en-base-4', {
    antes: [
      ['Desde cero: las primeras acciones',
        mira('«Sign» es **letrero** o señal. Casi siempre pide hacer o no hacer una acción.', [['sit', 'stand'], ['open', 'close'], ['read', 'listen'], ['wait', 'stop']], [
          ['Las acciones son verbos. «Sit down» es sentarse y «stand up», pararse.', [0, 1]],
          ['«Open» es abrir y «close», cerrar.', [2, 3]],
          ['«Read», que suena «rid», es leer, y «listen», escuchar.', [4, 5]],
          ['«Wait» es esperar y «stop», detenerse.', [6, 7]],
          ['Se usan con cosas: «door» puerta, «window» ventana y «box» caja.', [2, 3]],
        ], 'sit es sentarse, open abrir, close cerrar, read leer, listen escuchar y wait esperar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['cerrar', 'esperar', 'leer', 'abrir'], [3, 2, 0, 1], ['open', 'read', 'close', 'wait'],
          'Dos son contrarios entre sí: los de una puerta.', 'Open abrir, read leer, close cerrar y wait esperar.')],
      ['Desde cero: moverse y cuidarse',
        mira('Más **verbos** que aparecen en las reglas de un lugar.', [['run', 'walk', 'jump'], ['push', 'touch', 'shout'], ['wash', 'eat', 'talk'], ['swim', 'pay', 'smoke']], [
          ['«Run» es correr, «walk» es caminar y «jump», saltar.', [0, 1, 2]],
          ['«Push» es empujar, «touch» es tocar y «shout», gritar.', [3, 4, 5]],
          ['«Wash» es lavar, «eat» es comer y «talk», hablar.', [6, 7, 8]],
          ['«Swim» es nadar, «pay» es pagar y «smoke», fumar.', [9, 10, 11]],
          ['«Hands» son las manos: «wash your hands», lava tus manos.', [6]],
          ['«Slowly» es despacio: «walk slowly», camina despacio.', [1]],
        ], 'run es correr, walk caminar, jump saltar, push empujar, shout gritar, swim nadar y smoke fumar.'),
        toca('Toca las acciones que te llevan **de un lado a otro con los pies**.', [0, 2], ['walk', 'talk', 'run', 'wash'],
          'Piensa en cuáles se hacen para desplazarse.', 'Walk es caminar y run, correr.')],
      ['Desde cero: traer, usar y dejar',
        mira('Estos **verbos** hablan de lo que llevas contigo y de cómo comportarte.', [['take', 'bring', 'leave'], ['wear', 'ask', 'come'], ['park', 'turn off', 'return'], ['shoes', 'map', 'phone']], [
          ['«Take» es tomar o llevar, «bring» es traer y «leave», dejar.', [0, 1, 2]],
          ['«Wear» es usar puesto: «wear a uniform», usa uniforme.', [3]],
          ['«Ask» es preguntar o pedir y «come», venir.', [4, 5]],
          ['Como verbo, «park» es parquear, y «turn off», apagar.', [6, 7]],
          ['«Return» es devolver: lo prestado vuelve a su dueño.', [8]],
          ['«Shoes» son zapatos, «map» es mapa y «phone», celular.', [9, 10, 11]],
        ], 'take es llevar, bring traer, leave dejar, wear usar puesto, ask preguntar y turn off apagar.'),
        mira('Unas palabras más que aparecen en **reglas** y letreros.', [['play', 'dance'], ['helmet', 'photo'], ['on time', 'now'], ['bus stop', 'stadium']], [
          ['«Play» es jugar y también tocar un instrumento; «dance», bailar.', [0, 1]],
          ['«Helmet» es casco y «photo», foto.', [2, 3]],
          ['«On time» quiere decir a tiempo y «now», ahora.', [4, 5]],
          ['«Bus stop» es paradero de bus y «stadium», estadio.', [6, 7]],
        ], 'play es jugar o tocar, helmet casco, on time a tiempo y bus stop paradero.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['apagar', 'dejar', 'traer', 'usar puesto'], [2, 3, 0, 1], ['bring', 'wear', 'turn off', 'leave'],
          'Uno se hace con la ropa y otro con un aparato.', 'Bring traer, wear usar puesto, turn off apagar y leave dejar.')],
    ],
    luego: {
      'Desde cero: poder y deber': [
        ['Paso a paso: las cosas de una piscina',
          mira('Una **piscina** tiene sus propias reglas. Primero, sus palabras.', [['pool', 'shower', 'floor'], ['towel', 'cap', 'hair'], ['bottle', 'glass', 'plastic bag'], ['pets', 'food', 'lifeguard'], ['children', 'adult', 'wet']], [
            ['«Swimming pool», o «pool», es piscina; «shower», ducha; «floor», piso.', [0, 1, 2]],
            ['«Towel» es toalla, «cap» es gorro y «hair», cabello.', [3, 4, 5]],
            ['«Bottle» es botella, «glass» es vidrio y «plastic bag», bolsa plástica.', [6, 7, 8]],
            ['«Pets» son mascotas, «food» es comida y «lifeguard», salvavidas.', [9, 10, 11]],
            ['«Children» son niños, «adult» es adulto y «wet», mojado.', [12, 13, 14]],
            ['En inglés la ducha se «toma»: se usa el verbo «take».', [1]],
            ['«Tied back» es recogido: así se dice del cabello amarrado atrás.', [5]],
          ], 'pool es piscina, shower ducha, towel toalla, cap gorro, pets mascotas y lifeguard salvavidas.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['salvavidas', 'mascotas', 'toalla', 'vidrio'], [3, 2, 0, 1], ['glass', 'towel', 'lifeguard', 'pets'],
            'Una es una persona, otra un material, otra animales y otra sirve para secarse.', 'Glass vidrio, towel toalla, lifeguard salvavidas y pets mascotas.')],
      ],
      "Don't: prohibido": [
        ['Paso a paso: ¿hazlo o no lo hagas?',
          mira('Para decidirlo basta mirar **cómo empieza** el aviso.', ['Close your eyes.', "Don't close your eyes.", 'Please sit here.', "Don't sit here.", 'Bring your bag.'], [
            ['«Close your eyes», cierra los ojos: empieza con el verbo, hazlo.', [0], { 0: 'hazlo' }],
            ['Con «Don\'t» delante, la misma frase pide no hacerlo.', [1], { 1: 'no' }],
            ['«Don\'t» es «do not» junto y suena «dóunt».', [1]],
            ['«Please» es por favor: «Please sit here» sigue pidiendo hacerlo.', [2], { 2: 'hazlo' }],
            ['«Don\'t sit here» prohíbe sentarse en ese sitio.', [3], { 3: 'no' }],
            ['«Bring your bag», trae tu maleta: sin «Don\'t», es hazlo.', [4], { 4: 'hazlo' }],
          ], 'Si empieza con el verbo, hazlo. Si empieza con Don\'t, no lo hagas.'),
          toca('Toca los avisos que piden **hacer** algo.', [1, 3], ["Don't eat here.", 'Walk, please.', "Don't touch the box.", 'Read the rules. (reglas)'],
            'Mira la primera palabra de cada aviso.', 'Los que empiezan con el verbo piden hacerlo: walk y read.')],
      ],
      "Must y mustn't": [
        ['Paso a paso: cuatro clases de frase',
          mira('Cada frase hace una cosa: **manda**, **prohíbe**, **permite** o **informa**.', ['Dry your hands.', "You can't eat here.", 'You can sit on the grass.', 'The door is open.'], [
            ['Orden: empieza con el verbo. «Dry your hands», sécate las manos.', [0], { 0: 'orden' }],
            ['Prohibición: dice que no, con «can\'t», «mustn\'t» o «Don\'t».', [1], { 1: 'prohibición' }],
            ['Permiso: lleva «can» sin «not». «Grass» es el pasto.', [2], { 2: 'permiso' }],
            ['Información: cuenta cómo está algo y no pide nada.', [3], { 3: 'información' }],
            ['Pregúntate: ¿me manda, me frena, me deja o solo me cuenta?', [0, 1, 2, 3]],
          ], 'Verbo: orden. Can\'t: prohibición. Can: permiso. Solo describe: información.'),
          margen('¿Qué hace cada frase?', ['permiso', 'información', 'orden', 'prohibición'], [3, 2, 1, 0],
            ["You can't swim today.", 'Pay here.', 'The shop is closed.', 'You can use this chair. (usar)'],
            'Busca «can», «can\'t» o un verbo al comienzo.', 'No poder prohíbe, el verbo manda, describir informa y can permite.')],
      ],
      'Más difícil: letreros sin verbo': [
        ['Paso a paso: No y una acción',
          mDib(PROHIBIDOS, 'Muchos letreros juntan **No** con un verbo que termina en **-ing**.', { i: 0, r: '' }, [
            ['«No smoking» prohíbe fumar. Suena «nóu smóukin».', { i: 0, r: 'no fumar' }],
            ['«Smoke» pierde su «e» final y recibe «ing».', { i: 0, r: 'smoke: smoking' }],
            ['«No jumping» es no saltar: «jump» más «ing».', { i: 1, r: 'no saltar' }],
            ['«No swimming» es no nadar: la «m» se repite antes de «ing».', { i: 2, r: 'no nadar' }],
            ['«No eating» es no comer. La acción es la misma, ahora prohibida.', { i: 3, r: 'no comer' }],
          ], '«No» seguido de un verbo con -ing prohíbe esa acción.', 196),
          margen('Pon al margen qué prohíbe cada letrero.', ['no tocar', 'no hablar', 'no gritar'], [2, 0, 1], ['NO SHOUTING', 'NO TOUCHING', 'NO TALKING'],
            'Quita «ing» y reconoce el verbo.', 'Shouting es gritar, touching tocar y talking hablar.')],
        ['Paso a paso: leer un letrero completo',
          mDib(COMPLETOS, 'En un letrero, busca primero la **palabra que manda** y después el resto.', { i: 0, r: '' }, [
            ['«Wash your hands» empieza con un verbo: lávate las manos.', { i: 0, r: 'una orden' }],
            ['«You can sit here»: «can» permite, puedes sentarte aquí.', { i: 1, r: 'un permiso' }],
            ['«Players» son los jugadores y «early» es temprano.', { i: 2, r: 'quién y cuándo' }],
            ['«Must» obliga: los jugadores deben llegar temprano.', { i: 2, r: 'una obligación' }],
            ['«No eating»: el «No» prohíbe comer.', { i: 3, r: 'una prohibición' }],
            ['Palabras que mandan: un verbo, «can», «must», «No» o «Don\'t».', { i: 3, r: 'mira quién manda' }],
          ], 'Halla la palabra que manda (verbo, can, must, No) y luego traduce quién y qué.', 196),
          margen('Pon en cada letrero lo que quiere decir.', ['Puedes traer comida', 'Los visitantes deben esperar', 'Cierra la puerta', 'No empujes'], [3, 2, 0, 1],
            ['NO PUSHING', 'CLOSE THE DOOR', 'YOU CAN BRING FOOD', 'VISITORS MUST WAIT'], 'Empieza por la palabra que manda en cada uno.',
            'No prohíbe, el verbo ordena, can permite y must obliga.')],
        ['Paso a paso: completar una regla',
          mira('Para llenar el hueco, decide primero si la regla **permite**, **prohíbe** u **obliga**.', ['You ___ use this table. (se permite)', 'You ___ smoke here. (no se permite)', 'The door ___ be closed. (obligatorio)', '___ shout. (se prohíbe)'], [
            ['Si se permite, va «can»: puedes usar esta mesa.', [0], { 0: 'can' }],
            ['Si no se permite, va «can\'t»: aquí no puedes fumar.', [1], { 1: "can't" }],
            ['Si es obligatorio, va «must»: la puerta debe estar cerrada.', [2], { 2: 'must' }],
            ['Después de «must», «be» va así, sin cambiar: significa ser o estar.', [2]],
            ['Si se prohíbe y falta el comienzo, va «Don\'t»: no grites.', [3], { 3: "Don't" }],
          ], 'Permite: can. No permite: can\'t. Obliga: must. Prohibición al comienzo: Don\'t.'),
          margen('Escoge la palabra que le falta a cada regla.', ['can', "Don't", 'must', "can't"], [1, 2, 3, 0],
            ['___ push the chair. (se prohíbe)', 'Players ___ wear a uniform. (obligatorio)', 'You ___ eat in the library. (no se permite)', 'You ___ take this book. (se permite)'],
            'Lee primero lo que va entre paréntesis.', "Prohibir al comienzo: Don't; obligar: must; no poder: can't; permitir: can.")],
        ['Paso a paso: encontrar el permiso',
          mira('Si piden lo que **sí** se puede, busca «can» sin «not» ni «n\'t».', ['There are rules at the library.', "You can't eat at the tables.", 'You can use the computers.', 'Visitors must speak quietly.'], [
            ['«Rules» son reglas: la primera solo anuncia que las hay.', [0]],
            ['«Can\'t eat» es no puedes comer: no es un permiso.', [1], { 1: 'no' }],
            ['«Can use» es puedes usar los «computers», computadores: es un permiso.', [2], { 2: 'sí' }],
            ['«Speak quietly» es hablar en voz baja; con «must», es obligación.', [3], { 3: 'deber' }],
            ['«Can» y «can\'t» se parecen mucho: mira bien el final.', [1, 2]],
          ], 'El permiso lleva can sin n\'t; con n\'t es prohibición y con must, obligación.'),
          toca('Subraya lo que **sí** puedes hacer en este cine.', [2], ["You can't talk now.", 'You must turn off your phone.', 'You can eat popcorn. (crispetas)'],
            'Descarta la que niega y la que obliga.', 'La frase «You can eat popcorn» da permiso.')],
        ['Paso a paso: ¿en qué parte está la regla?',
          mira('En un texto largo, cada regla vive en **un párrafo**. Búscala por su palabra clave.', ['First, wash your hands before you eat.', "Don't touch the animals or other people's food.", "Children under six need an adult: hold hands.", 'The farm closes at five.'], [
            ['«Before» es antes de: lávate las manos antes de comer.', [0]],
            ['También verás «first», que quiere decir primero.', [0]],
            ['No toques los animales. «Other» quiere decir otro: «other people».', [1]],
            ['«Under six» son menores de seis, «need» es necesitar y «hold», tomar.', [2]],
            ['«Farm» es finca y «closes», cierra: cierra a las cinco.', [3]],
            ['Si ninguna oración habla de una regla, esa regla no está en el texto.', [0, 1, 2, 3]],
          ], 'Busca la palabra clave de la regla en cada párrafo; si no aparece, no está en el texto.'),
          margen('¿De qué habla cada párrafo?', ['la comida', 'el mapa', 'los zapatos'], [1, 2, 0],
            ['Read the map before you walk.', 'Leave your shoes at the door.', "Don't give (dar) food to the animals."],
            'Busca en cada oración una cosa que conozcas.', '«Map» es mapa, «shoes» zapatos y «food», comida.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Separa lo que está **escrito**, lo que **se deduce** y lo que **no aparece**.', [['The bakery is closed on Sunday.', 'It opens on Monday.'], 'The bakery is closed on Sunday.', "You can't buy bread there on Sunday.", 'The bread is very good.', ['there', 'dangerous', 'cold', 'red']], [
            ['Lee el texto: la panadería cierra el domingo y abre el lunes.', [0, 1], { 0: 'texto' }],
            ['Si la frase repite lo escrito, el texto la dice.', [2], { 1: 'lo dice' }],
            ['«No puedes comprar pan allí el domingo»: eso no está escrito.', [3]],
            ['Pero sale de que está cerrada: entonces se deduce.', [0, 3], { 2: 'se deduce' }],
            ['Nadie habla de si el pan es bueno: no aparece.', [4], { 3: 'no aparece' }],
            ['«There» es allí, «dangerous» peligroso, «cold» frío y «red», rojo.', [5, 6, 7, 8]],
          ], 'Escrito: lo dice. Sale de una pista: se deduce. Nadie habla de eso: no aparece.'),
          margen('«The park is closed today because (porque) there is a storm (tormenta).» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ["You can't play there today.", 'The park has a lake. (lago)', 'The park is closed today.'],
            'Una repite el texto y otra sale de pensar qué pasa si está cerrado.', 'Cerrado significa que no se puede jugar; del lago no se habla; lo otro está escrito.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes en las reglas.', [["Don't to run.", "Don't run."], ['You can to sit.', 'You can sit.'], ['No smoke.', 'No smoking.'], ['can: no puedes', "can't: no puedes"], ['You must to pay.', 'You must pay.']], [
            ['Después de «Don\'t» el verbo va solo, sin «to».', [1], null, [0]],
            ['Lo mismo después de «can»: «You can sit».', [3], null, [2]],
            ['En un letrero con «No», el verbo lleva «ing».', [5], null, [4]],
            ['«Can» es puedes; para no puedes se dice «can\'t».', [7], null, [6]],
            ['«Must» tampoco lleva «to»: se dice «You must pay».', [9], null, [8]],
          ], "Don't, can y must van con el verbo solo; con No, el verbo lleva -ing."),
          toca('Toca las reglas que están **bien escritas**.', [0, 2], ["You mustn't shout.", "Don't to eat.", 'No parking.', 'You can to wait.'],
            'Fíjate si sobra la palabra «to».', "«You mustn't shout» y «No parking» están bien.")],
      ],
    },
    practica: {
      'Desde cero: traer, usar y dejar': ['en-parejas'],
      'Desde cero: el verbo manda': ['en-arma'],
      "Don't: prohibido": ['en-arma'],
      'Paso a paso: ¿hazlo o no lo hagas?': ['en-arma'],
      "Can y can't": ['en-hueco'],
      "Must y mustn't": ['en-arma'],
      'Paso a paso: cuatro clases de frase': ['en-hueco'],
      'Más difícil: letreros sin verbo': ['en-parejas'],
      'Paso a paso: leer un letrero completo': ['en-lee'],
      'Paso a paso: completar una regla': ['en-arma'],
      'Paso a paso: encontrar el permiso': ['en-dialogo'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: "Verbos, órdenes, don't, can, must, letreros con No y cómo leer las reglas de un lugar.",
  });
}
;
//#archivo js/explora-det-icf-en-corto.js
// Lecciones muy detalladas del mundo «icf-en-corto» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Este mundo aún no tiene versión detallada; mientras tanto, sus ejercicios de idioma (spec 2026-12-05-ingles-idiomas) se
// intercalan entre los capítulos de la explicación ampliada (`practica`, como en xpDetalla).
{
  const practica = {
    'icf-en-corto-1': {
      'Desde cero: qué es un mensaje corto': ['en-parejas', 'en-arma'],
      '¿Quién le escribe a quién?': ['en-lee', 'en-arma'],
      '¿Para qué?': ['en-lee', 'en-hueco'],
      'Los datos y lo que se entiende': ['en-dialogo', 'en-arma'],
      'Más difícil: el dato que cambia': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
    'icf-en-corto-2': {
      'Desde cero: tema, idea y detalle': ['en-parejas', 'en-arma'],
      'La idea de todo el texto': ['en-lee', 'en-arma'],
      'Correct, wrong, doesn\'t say': ['en-lee', 'en-dialogo'],
      'La palabra por el contexto': ['en-hueco', 'en-arma'],
      'Más difícil: lo cierto que el texto no dice': ['en-lee', 'en-hueco'],
      'Así lo pregunta el examen': ['en-lee', 'en-habla'],
    },
  };
  for (const [id, p] of Object.entries(practica)) {
    const L = EXPLORA[id];
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`${id}: practica en un capítulo que no existe: «${t}»`);
    L.practica = p;
  }
}
;
//#archivo js/explora-det-icf-en-dialogos.js
// Lecciones muy detalladas del mundo «icf-en-dialogos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cómo se contesta en cada situación, en español y con
// la frase inglesa a la vista; los ejercicios van intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Everyday replies
  xpDetalla('icf-en-dialogos-1', {
    antes: [
      ['Desde cero: saludar y pedir paso',
        mira('Empecemos desde cero. Una **conversación** es un ir y venir: alguien dice algo y otro **contesta**.', [['Hello!', 'Good morning!'], ['How are you?'], ['Fine, thanks.', 'Not very well.'], ['Excuse me.', 'Don’t worry.'], ['Of course.', 'Thank you.'], ['Finally,']], [
          ['«Hello» es hola y «good morning», buenos días.', [0, 1]],
          ['«How are you?» quiere decir: ¿cómo estás?', [2]],
          ['«Fine, thanks» es bien, gracias; «not very well», no muy bien.', [3, 4]],
          ['«Excuse me», disculpe, se dice antes de preguntarle algo a alguien.', [5]],
          ['«Don’t worry» es no te preocupes.', [6]],
          ['«Of course» es claro que sí, y «thank you», gracias.', [7, 8]],
          ['«Finally» quiere decir finalmente: el último paso de una historia.', [9]],
        ], 'hello hola, how are you cómo estás, excuse me disculpe, don’t worry no te preocupes.'),
        toca('Un amigo dañó sin querer tu lápiz y te pide perdón. Toca cómo lo **tranquilizas**.', [1], ['Excuse me.', 'Don’t worry.', 'Good morning!', 'How are you?'],
          'Busca la que le quita la preocupación.', 'Con «don’t worry» le dices que no se preocupe.')],
      ['Desde cero: el paradero y el colegio',
        mira('Estas son las **cosas** de la historia de esta lección. Léelas despacio.', [['bus stop', 'umbrella', 'rain'], ['shoes', 'wet', 'dry'], ['test', 'subject', 'teacher'], ['notebook', 'key', 'student'], ['week', 'class', 'room'], ['full', 'late', 'early'], ['new', 'nervous', 'across the street']], [
          ['«Bus stop» es paradero, «umbrella», sombrilla, y «rain», lluvia o llover.', [0, 1, 2]],
          ['«Shoes» son zapatos, «wet», mojado, y «dry», seco.', [3, 4, 5]],
          ['«Test» es una prueba, «subject», la materia, y «teacher», quien enseña.', [6, 7, 8]],
          ['«Notebook» es cuaderno, «key», llave, y «student», estudiante.', [9, 10, 11]],
          ['«Week» es semana, «class», clase, y «room», salón o espacio libre.', [12, 13, 14]],
          ['«Full» es lleno, «late», tarde o retrasado, y «early», temprano.', [15, 16, 17]],
          ['«New» es nuevo, «nervous», nervioso, y «across the street», al otro lado de la calle.', [18, 19, 20]],
        ], 'umbrella sombrilla, wet mojado, subject materia, full lleno, late tarde, early temprano.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['mojado', 'materia', 'llave', 'sombrilla'], [2, 3, 0, 1],
          ['key', 'umbrella', 'wet', 'subject'], 'Piensa cuáles son objetos y cuál dice cómo quedó algo con la lluvia.',
          'key llave, umbrella sombrilla, wet mojado y subject materia.')],
      ['Desde cero: las acciones de la mañana',
        mira('Y estos son los **verbos**, o sea lo que hacen las personas de la historia.', [['forget', 'forgot'], ['remember', 'study', 'start'], ['wait', 'arrive', 'need'], ['run', 'come', 'take'], ['sit', 'stand', 'get off'], ['open', 'laugh', 'stop'], ['help', 'thank', 'leave']], [
          ['«Forget» es olvidar y su pasado es «forgot», olvidó.', [0, 1]],
          ['«Remember» es recordar, «study», estudiar, y «start», empezar.', [2, 3, 4]],
          ['«Wait» es esperar, «arrive», llegar, y «need», necesitar.', [5, 6, 7]],
          ['«Run» es correr, «come», venir, y «take», tomar o demorarse.', [8, 9, 10]],
          ['«Sit» es sentarse, «stand», estar de pie, y «get off», bajarse del bus.', [11, 12, 13]],
          ['«Open» es abrir, «laugh», reírse, y «stop», parar.', [14, 15, 16]],
          ['«Help» es ayudar, «thank», dar las gracias, y «leave», salir de un lugar.', [17, 18, 19]],
        ], 'forget olvidar, wait esperar, stand estar de pie, get off bajarse, take demorarse.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['olvidar', 'estar de pie', 'bajarse', 'empezar'], [2, 0, 3, 1],
          ['get off', 'forget', 'start', 'stand'], 'Imagina cada acción en el bus o antes de la prueba.',
          'get off bajarse, forget olvidar, start empezar y stand estar de pie.')],
      ['Desde cero: decir la hora',
        mira('En los diálogos preguntan mucho por la **hora**. Se dice distinto que en español.', [['five o’clock'], ['half past two'], ['ten to nine'], ['at noon', 'at night'], ['minutes', 'hours', 'about'], ['at last', 'on time'], ['What time is it?']], [
          ['«O’clock» marca la hora en punto: «five o’clock», las cinco.', [0]],
          ['«Half past two» es media hora pasadas las dos: las 2:30.', [1]],
          ['«Ten to nine» es diez para las nueve, o sea las 8:50.', [2]],
          ['«At» es a: «at noon», al mediodía, y «at night», de noche.', [3, 4]],
          ['«Minutes» son minutos, «hours», horas, y «about», más o menos.', [5, 6, 7]],
          ['«At last» es por fin, y «on time», a la hora justa.', [8, 9]],
          ['«What time is it?» pregunta: ¿qué hora es?', [10]],
        ], 'O’clock: en punto. Half past: y media. Ten to: diez para. About: más o menos.'),
        margen('Pon al margen la hora que dice cada frase.', ['3:30', '3:50', '9:00'], [2, 0, 1],
          ['nine o’clock', 'half past three', 'ten to four'], 'Mira si la frase dice en punto, media o minutos que faltan.',
          'Las 9:00, las 3:30 y diez para las cuatro, que son las 3:50.')],
    ],
    luego: {
      'El auxiliar se repite': [
        ['Paso a paso: qué clase de dato piden',
          mira('Las **primeras palabras** de la pregunta dicen qué dato debe traer la respuesta.', [['What time is lunch?', 'At half past twelve.'], ['How long is the trip?', 'Three days.'], ['Which bag is yours?', 'The blue one.'], ['Does the shop sell milk?', 'Yes, it does.']], [
            ['«What time» pide una hora: la respuesta suena a reloj.', [0, 1], { 0: 'hora' }],
            ['«How long» pide duración: cuánto tiempo toma algo.', [2, 3], { 1: 'duración' }],
            ['«Which» es cuál: pide escoger una cosa entre varias.', [4], { 2: 'escoger' }],
            ['«The blue one» es la azul: «one» evita repetir «bag».', [5, 4]],
            ['«Yours» quiere decir la tuya o el tuyo.', [4]],
            ['Si empieza con «Does», se responde sí o no, repitiendo «does».', [6, 7], { 3: 'sí o no' }],
            ['Antes de responder, di en español qué dato te están pidiendo.', [0, 2, 4, 6]],
          ], 'What time: hora. How long: duración. Which: cuál. Does: sí o no, con does.'),
          margen('Pon al margen la respuesta de cada pregunta.', ['At six.', 'Two weeks.', 'The small one.', 'No, he doesn’t.'], [1, 3, 0, 2],
            ['How long is the course?', 'Does Pedro drive?', 'What time is dinner?', 'Which house is yours?'], 'Nombra en cada pregunta el dato: tiempo que dura, sí o no, hora o elección.',
            'La duración son dos semanas, «does» pide sí o no, la hora es a las seis y la casa, la pequeña.')],
        ['Paso a paso: invitar o pedir un favor',
          mira('Algunas preguntas **invitan** a hacer algo; otras **piden ayuda**.', [['Why don’t you stay?'], ['Let’s play cards.'], ['Would you like to dance?'], ['Can you carry this?'], ['Could you speak slowly?']], [
            ['«Why don’t you stay?», ¿por qué no te quedas?, es una invitación.', [0], { 0: 'invitation' }],
            ['«Let’s», que junta «let us», propone: juguemos cartas.', [1], { 1: 'invitation' }],
            ['«Would you like to dance?», ¿te gustaría bailar?, también invita.', [2], { 2: 'invitation' }],
            ['«Can you carry this?», ¿puedes cargar esto?, pide ayuda.', [3], { 3: 'request' }],
            ['«Could you speak slowly?» pide con más suavidad que hables despacio.', [4], { 4: 'request' }],
            ['«Invitation» es invitación y «request for help», pedido de ayuda.', [0, 3]],
            ['Pregunta clave: ¿ofrece un plan o necesita que le hagan algo?', [2, 4]],
          ], 'Why don’t you, let’s y would you like invitan; can you y could you piden un favor.'),
          margen('Pon al margen qué hace cada frase.', ['invitation', 'request for help'], [1, 0],
            ['Could you lend (prestar) me a ruler?', 'Why don’t you join (unirte a) our team?'], 'Mira cómo empieza cada una y quién gana con lo que se pide.',
            'Prestar una regla es un favor; unirse al equipo es una invitación.')],
        ['Paso a paso: quién está hablando',
          mira('En una historia, las **comillas** encierran lo que se dice. Falta saber **quién** lo dice.', [['“I’m hungry,” says Rosa.'], ['“Me too,” answers Juan.'], ['“Do you have bread?” asks Rosa.'], ['Juan smiles. “Here you are.”']], [
            ['Las comillas muestran las palabras exactas que alguien pronuncia.', [0]],
            ['Detrás va el verbo de decir y el nombre: «says Rosa», dice Rosa.', [0], { 0: 'Rosa' }],
            ['«Answers» es contesta: ahora habla Juan.', [1], { 1: 'Juan' }],
            ['«Asks» es pregunta: vuelve a hablar Rosa.', [2], { 2: 'Rosa' }],
            ['Sin verbo de decir, mira quién actúa justo antes de las comillas.', [3], { 3: 'Juan' }],
            ['«Me too» es yo también y «here you are», aquí tienes.', [1, 3]],
          ], 'Busca says, asks o answers junto a las comillas: el nombre de al lado es quien habla.'),
          margen('«“Stop!” says Clara. “Sure,” answers the driver (conductor). Mario waves: “Bye!”» ¿Quién la dice?', ['Mario', 'Clara', 'the driver'], [2, 0, 1],
            ['“Sure.”', '“Bye!”', '“Stop!”'], 'Vuelve al texto y busca el nombre pegado a cada frase.',
            'Clara pide parar, el conductor acepta y Mario se despide.')],
      ],
      'La trampa de la palabra repetida': [
        ['Paso a paso: él, ella y la cosa',
          mira('**He**, **she** e **it** reemplazan nombres. Hay que saber **a quién** o **a qué**.', [['Camilo', 'has', 'a kite.'], ['Rita', 'has', 'a ball.'], ['He', 'flies', 'it.'], ['She', 'kicks', 'it.']], [
            ['«He» es un hombre o un niño: aquí, Camilo.', [6, 0]],
            ['«Flies» es hace volar. ¿Qué vuela? La cometa, «kite».', [7, 2]],
            ['Entonces «it», en esa línea, es la cometa.', [8, 2]],
            ['«She» es Rita, y «kicks» quiere decir patea.', [9, 10, 3]],
            ['Lo que se patea es el balón: ahí «it» es «a ball».', [11, 5]],
            ['La acción te dice cuál de las cosas puede ser «it».', [7, 10]],
          ], 'He y she son personas; it es una cosa: escoge la que encaja con la acción.'),
          toca('«Hugo has a chair and a guitar. He plays it.» Toca lo que es **it**.', [2], ['Hugo', 'a chair', 'a guitar'],
            'Mira con cuál cosa tiene sentido la acción.', 'Lo que se toca como música es la guitarra.')],
        ['Paso a paso: buscar por el comienzo',
          mira('Para saber **en qué párrafo** buscar, lee solo el **comienzo** de cada uno.', [['Marta is at the market.'], ['She talks with a seller about prices.'], ['The street is very noisy.'], ['At noon she goes home.']], [
            ['«Where is Marta?», ¿dónde está?: «at the market», en el mercado.', [0], { 0: 'lugar' }],
            ['«What do they talk about?», ¿de qué hablan?: de «prices», precios.', [1], { 1: 'tema' }],
            ['«Why» es por qué: pide un motivo.', [2]],
            ['«Why can’t she hear?», ¿por qué no oye?: «noisy», ruidoso, en el tercero.', [2], { 2: 'ruido' }],
            ['«When does she leave?», ¿cuándo se va?: el cuarto, que trae la hora.', [3], { 3: 'hora' }],
            ['Si dudas, busca una palabra del mismo tema, aunque no sea la idéntica.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y une su tema con el comienzo de un párrafo.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['What game do they play?', 'Who arrives late?', 'Where is Julián?'], [2, 0, 1],
            ['Julián is in the park.', 'His friends start a basketball match.', 'His cousin comes after the others.'], 'Piensa qué pide cada pregunta: un juego, una persona o un lugar.',
            'El lugar está en el uno, el juego en el dos y quién llega tarde en el tres.')],
        ['Paso a paso: otra forma de decirlo',
          mira('Para reemplazar una palabra, **prueba cada opción** dentro de la oración.', [['I am', 'glad', 'to see you.'], ['happy', 'angry'], ['Please', 'shut', 'the window.'], ['close', 'paint'], ['huge', '=', 'enormous']], [
            ['La pregunta es: ¿la opción cuenta la misma escena?', [1, 6]],
            ['«Glad» es contento, como «happy»; «huge» y «enormous», enorme.', [1, 3, 10, 12]],
            ['«Angry», bravo, voltea la idea: se tacha.', [], undefined, [4]],
            ['«Shut» es cerrar, y «close», como acción, también.', [6, 8]],
            ['«Paint» es pintar: es otra acción y no sirve.', [], undefined, [9]],
            ['El reemplazo puede tener varias palabras, no solamente una.', [1]],
            ['Y debe contar el mismo tiempo que la palabra que cambia.', [3, 8]],
          ], 'Sirve la opción que deja la oración con la misma idea, aunque use más palabras.'),
          toca('«Marta has a huge bag.» Toca lo que dice **lo mismo** que «huge».', [1], ['very small', 'very big', 'very old'],
            '«Huge» habla del tamaño: decide hacia qué lado.', '«Huge» es enorme, o sea muy grande.')],
        ['Paso a paso: lo contrario',
          mira('Muchas frases **falsas** dicen justo lo **contrario** de lo que cuenta el texto.', [['The café is closed today.'], ['The soup was cold.'], ['“The café is open.”'], ['“The soup was hot.”']], [
            ['Las frases entre comillas son las falsas: busca la prueba.', [2, 3]],
            ['La primera dice que el café está abierto, «open».', [2]],
            ['El texto dice «closed», cerrado: esa es la prueba.', [0], { 0: 'prueba' }, [2]],
            ['La segunda dice que la sopa estaba caliente, «hot».', [3]],
            ['El texto dice «cold», fría: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['Parejas contrarias: «open» y «closed», «hot» y «cold», «near» y «far».', [0, 1]],
          ], 'Busca la oración del mismo tema y mira si trae la palabra contraria.'),
          toca('Es falso que «Pablo is sad (triste)». Toca la oración que lo **desmiente**.', [1], ['Pablo has a dog.', 'Pablo is smiling (sonriendo) and happy.', 'Pablo lives near me.'],
            'Busca la que habla de cómo se siente.', 'Si sonríe y está feliz, no está triste.')],
        ['Errores que quitan puntos al contestar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['How long is it? — At five.', '— About an hour.'], ['Does she cook? — Yes, she is.', '— Yes, she does.'], ['Are you ready? — Yes, I do.', '— Yes, I am.'], ['Where is it? — On Monday.', '— On the table.'], ['What time is it? — It is a clock.', '— It is two o’clock.']], [
            ['«How long» pide duración: una hora de reloj no responde.', [1], undefined, [0]],
            ['La pregunta usa «does»: la respuesta también.', [3], undefined, [2]],
            ['«Are you…?» se contesta con «am», no con «do».', [5], undefined, [4]],
            ['«Where» pide un lugar, no un día.', [7], undefined, [6]],
            ['«What time» pide la hora; «clock», reloj, solo repite la idea.', [9], undefined, [8]],
            ['Mira la primera palabra y el auxiliar antes de escoger.', [1, 3, 5, 7, 9]],
          ], 'Responde el dato que se pide y usa el mismo auxiliar de la pregunta.'),
          toca('Toca los **dos** diálogos bien contestados.', [1, 2], ['Can you swim? — Yes, I do.', 'Can you swim? — Yes, I can.', 'Is he here? — No, he isn’t.', 'Is he here? — No, he doesn’t.'],
            'Compara el primer verbo de la pregunta con el de la respuesta.', '«Can» se contesta con «can» e «is» con «isn’t».')],
      ],
    },
    practica: {
      'Desde cero: el paradero y el colegio': ['en-parejas'],
      'Desde cero: decir la hora': ['en-arma'],
      'La palabra que pregunta': ['en-hueco'],
      'El auxiliar se repite': ['en-dialogo'],
      'Paso a paso: qué clase de dato piden': ['en-arma'],
      'Paso a paso: invitar o pedir un favor': ['en-dialogo', 'en-arma'],
      'La trampa de la palabra repetida': ['en-dialogo'],
      'Paso a paso: él, ella y la cosa': ['en-hueco'],
      'Paso a paso: buscar por el comienzo': ['en-lee'],
      'Paso a paso: lo contrario': ['en-lee'],
      'Errores que quitan puntos al contestar': ['en-habla'],
    },
    cierre: 'Mira cómo empieza la pregunta, qué dato pide y qué auxiliar usa; luego contesta como una persona.',
  });

  // ============================================================================================================ 2 · Polite answers
  xpDetalla('icf-en-dialogos-2', {
    antes: [
      ['Desde cero: la tienda de ropa',
        mira('Empecemos desde cero con las **cosas** y la **gente** de una tienda de ropa.', [['shop', 'boss', 'rule'], ['customer', 'tourist', 'boy'], ['shirt', 'boots', 'jacket'], ['hole', 'pair', 'photo'], ['money', 'price', 'dollars'], ['Saturday', 'afternoon', 'exam']], [
          ['«Shop» es tienda, «boss», jefe, y «rule», regla o norma.', [0, 1, 2]],
          ['«Customer» es cliente, «tourist», turista, y «boy», muchacho.', [3, 4, 5]],
          ['«Shirt» es camisa, «boots», botas, y «jacket», chaqueta.', [6, 7, 8]],
          ['«Hole» es hueco o roto, «pair», par, y «photo», foto.', [9, 10, 11]],
          ['«Money» es plata, «price», precio, y «dollars», dólares.', [12, 13, 14]],
          ['«Saturday» es sábado, «afternoon», tarde, y «exam», examen.', [15, 16, 17]],
        ], 'shop tienda, boss jefe, rule regla, customer cliente, hole hueco, price precio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['jefe', 'cliente', 'regla', 'hueco'], [2, 3, 0, 1],
          ['rule', 'hole', 'boss', 'customer'], 'Separa primero las que son personas.',
          'rule regla, hole hueco, boss jefe y customer cliente.')],
      ['Desde cero: lo que pasa en la tienda',
        mira('Ahora los **verbos**: lo que hacen quien vende y quien compra.', [['work', 'cost', 'forget'], ['remember', 'speak', 'expect'], ['show', 'buy', 'smile'], ['arrive', 'close', 'think'], ['follow', 'take a photo', 'get'], ['go home', 'come in', 'answer']], [
          ['«Work» es trabajar, «cost», costar, y «forget», olvidar.', [0, 1, 2]],
          ['«Remember» es recordar, «speak», hablar, y «expect», contar con que algo pase.', [3, 4, 5]],
          ['«Show» es mostrar, «buy», comprar, y «smile», sonreír.', [6, 7, 8]],
          ['«Arrive» es llegar, «close», cerrar, y «think», pensar.', [9, 10, 11]],
          ['«Follow» es seguir o cumplir, «take a photo», tomar una foto, y «get», conseguir.', [12, 13, 14]],
          ['«Go home» es irse a casa, «come in», entrar, y «answer», contestar.', [15, 16, 17]],
        ], 'expect contar con que pase, show mostrar, follow cumplir, get conseguir.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['mostrar', 'contar con que pase', 'cumplir'], [1, 2, 0],
          ['expect', 'follow', 'show'], 'Piensa en una regla, en una sorpresa y en una vitrina.',
          'expect contar con que pase, follow cumplir y show mostrar.')],
      ['Desde cero: cómo se siente o cómo es',
        mira('Estas palabras dicen **cómo está** alguien o **cómo es** algo.', [['angry', 'soft', 'softer'], ['expensive', 'cheap', 'a bit'], ['tiring', 'nice', 'strange'], ['kind', 'polite', 'broken'], ['foreign', 'robbery', 'hungry'], ['annoyed', 'high', 'exhausting']], [
          ['«Angry» es bravo; «soft», suave, y «softer», más suave.', [0, 1, 2]],
          ['«Expensive» es caro, «cheap», barato, y «a bit», un poco.', [3, 4, 5]],
          ['«Tiring» es cansón, que cansa; «nice», agradable, y «strange», raro.', [6, 7, 8]],
          ['«Kind» es amable, «polite», cortés, y «broken», roto o dañado.', [9, 10, 11]],
          ['«Foreign» es extranjero, «robbery», robo, y «hungry», con hambre.', [12, 13, 14]],
          ['«Annoyed» es molesto, «high», alto, y «exhausting», que deja sin fuerzas.', [15, 16, 17]],
        ], 'angry bravo, hungry con hambre, expensive caro, strange raro, kind amable.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['amable', 'raro', 'suave', 'extranjero'], [1, 2, 3, 0],
          ['strange', 'soft', 'foreign', 'kind'], 'Piensa en cómo trata alguien, en una voz y en un visitante.',
          'strange raro, soft suave, foreign extranjero y kind amable.')],
    ],
    luego: {
      'Do you mind?': [
        ['Paso a paso: ofrecer, pedir permiso o rechazar',
          mira('Pregunta **quién** va a hacer la acción y **qué busca** la frase.', [['Would you like a chair?'], ['Can I get you a taxi?'], ['May I sit down?'], ['Do you mind if I turn on the fan?'], ['I’d love to, but I’m busy.']], [
            ['«Would you like a chair?» ofrece algo: ¿quieres una silla?', [0], { 0: 'offers' }],
            ['«Can I get you…?» también ofrece: ¿te consigo un taxi?', [1], { 1: 'offers' }],
            ['«May I sit down?» pide permiso para algo que voy a hacer yo.', [2], { 2: 'permission' }],
            ['«Do you mind if I…?» pide permiso: ¿te molesta si prendo el ventilador?', [3], { 3: 'permission' }],
            ['«I’d love to, but…» rechaza con cariño: me encantaría, pero estoy ocupado.', [4], { 4: 'refuses' }],
            ['«Offers» es ofrece, «asks permission», pide permiso, y «refuses», rechaza.', [0, 2, 4]],
            ['Ojo: «Can I get you» da algo al otro; «Can I sit» pide para mí.', [1, 2]],
          ], 'Ofrecer es dar algo al otro; pedir permiso es querer hacer algo yo; rechazar es decir que no.'),
          margen('Pon al margen qué hace cada frase.', ['offers', 'asks permission', 'refuses'], [1, 2, 0],
            ['May I try these on (medírmelos)?', 'Sorry, I can’t. I’m working.', 'Would you like some help?'], 'En cada una pregunta quién haría algo y si lo acepta.',
            'Probarse algo pide permiso, «I can’t» rechaza y «would you like» ofrece.')],
        ['Paso a paso: la respuesta dice sí o no',
          mira('Una respuesta cortés rara vez dice solo **sí** o **no**. Hay que leerla completa.', [['May I borrow a chair?', 'Sure.'], ['Do you mind if I sing?', 'No, of course not.'], ['Is there a free table?', 'I’m afraid we’re full.'], ['Can you come?', 'I wish I could, but I’m ill.']], [
            ['«Borrow» es pedir prestado; «Sure» es claro: la respuesta es sí.', [0, 1], { 0: 'sí' }],
            ['Con «Do you mind», decir «no» significa: no me molesta, hazlo.', [2, 3], { 1: 'sí' }],
            ['«I’m afraid» aquí no habla de miedo: suaviza una mala noticia.', [5]],
            ['«We’re full», estamos llenos: no hay mesa, es un no.', [4, 5], { 2: 'no' }],
            ['«I wish I could» es ojalá pudiera, «ill», enfermo; tras «but» va el motivo.', [6, 7], { 3: 'no' }],
            ['«Says yes» es dice que sí; «says no», dice que no.', [1, 5]],
          ], 'Sure y of course not aceptan; I’m afraid y but suelen anunciar un no.'),
          margen('Pon al margen si la respuesta dice sí o no.', ['says yes', 'says no'], [1, 0],
            ['Can I pay later? — I’m sorry, you can’t.', 'May I wait inside? — Please do (adelante).'], 'Lee la respuesta entera y mira si deja o no deja.',
            '«You can’t» niega; «please do» invita a hacerlo.')],
      ],
      'Quejas, gracias y disculpas': [
        ['Paso a paso: la situación y su respuesta',
          mira('Antes de contestar, **nombra la situación**: gracias, un reto, una queja o un permiso.', [['Thanks for the ride!', 'My pleasure.'], ['I’m going to sing on stage tonight.', 'Good luck!'], ['This soup has a fly!', 'I’m very sorry.'], ['May I open the window?', 'Sure.']], [
            ['Agradece que lo llevaron, «ride»: «My pleasure» es con mucho gusto.', [0, 1], { 0: 'gracias' }],
            ['Va a cantar en un escenario, «stage»: «Good luck» es buena suerte.', [2, 3], { 1: 'reto' }],
            ['Una mosca, «fly», en la sopa es una queja: se pide disculpa.', [4, 5], { 2: 'queja' }],
            ['Pide abrir la ventana: «Sure» le da permiso.', [6, 7], { 3: 'permiso' }],
            ['«Thank you for…» agradece; «You’re welcome», de nada, lo responde.', [0]],
            ['«Good luck» se dice antes de algo difícil, no después.', [3]],
          ], 'Gracias: my pleasure. Reto: good luck. Queja: sorry. Permiso: sure.'),
          margen('Pon al margen la respuesta de cada frase.', ['Good luck!', 'I’m sorry about that.', 'My pleasure.'], [2, 0, 1],
            ['Thanks for the cake!', 'Tomorrow I play the final.', 'My food is cold!'], 'Di en español qué hace la persona: agradece, avisa o se queja.',
            'Las gracias, «my pleasure»; la final, «good luck»; la queja, una disculpa.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo de una historia **hace un trabajo**: presentar, contar un caso o cerrar.', [['Our library asks everyone to speak softly.'], ['A little girl cried because she lost a book.'], ['Then an old man wanted a newspaper.'], ['Mrs. Lara said bye and went home.']], [
            ['El primero presenta cómo portarse en la biblioteca, «library».', [0], { 0: 'presenta' }],
            ['El segundo cuenta un caso: «a sad child», una niña triste.', [1], { 1: 'caso' }],
            ['El tercero trae a otra persona: «an old reader», un lector mayor.', [2], { 2: 'caso' }],
            ['El último es la despedida, «the goodbye»: ahí se cierra.', [3], { 3: 'cierre' }],
            ['«Presents» es presenta, y «a question about…», una pregunta sobre algo.', [0]],
            ['Una etiqueta sobre algo que no pasa en ningún párrafo, sobra.', [0, 1, 2, 3]],
          ], 'Resume cada párrafo con pocas palabras y busca la etiqueta que diga lo mismo.'),
          margen('Pon al margen qué hace cada parte del viaje.', ['the arrival (la llegada)', 'the start (el comienzo)', 'a problem', 'a wedding (boda)'], [1, 2, 0],
            ['We left Cali early.', 'Then the bus broke down (se varó).', 'At night we reached (llegamos a) Pasto.'], 'Pregunta qué momento del viaje cuenta cada línea.',
            'Salir es el comienzo, vararse es un problema y llegar es la llegada.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de una pista o **no aparecer**.', [['Mr. Gil has a small bakery.'], ['This morning he sang and whistled while he worked.'], ['“He has a bakery.”', '“He is in a good mood.”', '“He is forty years old.”']], [
            ['«Bakery» es panadería. Lee primero lo que está escrito.', [0]],
            ['La primera frase está en el texto: «it says so», así lo dice.', [2, 0], { 0: 'escrito' }],
            ['Cantó y silbó, «whistled», mientras trabajaba.', [1]],
            ['Que está de buen ánimo, «in a good mood», se deduce: «you can deduce it».', [3, 1], { 1: 'pista' }],
            ['Nadie cuenta su edad: «it does not say», no lo dice.', [4]],
            ['Las acciones y el tono de voz son pistas de cómo se siente alguien.', [1]],
          ], 'Escrito: it says so. Sale de una pista: you can deduce it. Sin pistas: it does not say.'),
          margen('«Nina yawns (bosteza) and closes her eyes in class.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Nina is sleepy (tiene sueño).', 'Nina has a brother.', 'Nina closes her eyes.'], 'Compara cada frase con lo escrito y con las pistas.',
            'Cerrar los ojos está escrito; el sueño se deduce; del hermano no se habla.')],
        ['Paso a paso: otra palabra, misma idea',
          mira('Cambiar una palabra está bien si la oración **sigue contando lo mismo**.', [['The puppy is', 'tiny.'], ['very small', 'very strong'], ['The room is', 'quiet.'], ['quite', 'calm']], [
            ['«Tiny» es diminuto: busca una opción que diga lo mismo.', [1]],
            ['«Very small», muy pequeño, cuenta lo mismo.', [2, 1]],
            ['«Very strong» es muy fuerte: es otra idea.', [], undefined, [3]],
            ['«Quiet», tranquilo, se parece en la forma a «quite», bastante.', [5, 6]],
            ['No te guíes por la forma: sirve «calm», tranquilo.', [7, 5], undefined, [6]],
            ['Prueba la opción en la oración completa antes de decidir.', [4, 7]],
          ], 'Escoge por el sentido, no porque las palabras se parezcan.'),
          toca('«The test was easy.» Toca la que dice **lo mismo**.', [0], ['It was not difficult.', 'It was not easy.', 'It was very expensive.'],
            'Piensa en contrarios: qué no fue la prueba.', 'Si fue fácil, no fue difícil.')],
        ['Paso a paso: la prueba que desmiente',
          mira('La frase falsa **cambia un detalle**: la cosa, el lugar, la cantidad o el deseo.', [['Eva wants to visit the museum.'], ['She pays with her card.'], ['“Eva wants to visit the zoo.”'], ['“She pays in cash.”']], [
            ['La primera falsa cambió el lugar: habla del zoológico, «zoo».', [2]],
            ['El texto dice «the museum»: queda desmentida.', [0], { 0: 'prueba' }, [2]],
            ['«Cash» es efectivo: billetes y monedas.', [3]],
            ['Ella paga con tarjeta, «card»: la otra frase también es falsa.', [1], { 1: 'prueba' }, [3]],
            ['La prueba es una sola oración: la que habla del mismo detalle.', [0, 1]],
          ], 'Halla el detalle cambiado y la oración del texto que dice lo correcto.'),
          toca('Es falso que «Tom works in the morning». Toca la oración que lo **desmiente**.', [1], ['Tom works at a bakery.', 'He starts at nine at night.', 'He likes warm bread.'],
            'Busca la que habla de a qué hora trabaja.', 'Si empieza a las nueve de la noche, no trabaja de mañana.')],
        ['Errores que quitan puntos al ser cortés',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“Do you mind?” — “Yes, go ahead.”', '— “No, go ahead.”'], ['“Some tea?” — “Yes, I like.”', '— “Yes, please.”'], ['“Thank you!” — “Please.”', '— “You’re welcome.”'], ['“I’m so sorry!” — “You’re welcome.”', '— “That’s OK.”'], ['You step on someone’s foot: “Thank you.”', '“Sorry!”']], [
            ['«Yes, go ahead» se contradice: «yes» dice que sí molesta.', [1], undefined, [0]],
            ['A «Some tea?» se contesta «Yes, please», no «Yes, I like».', [3], undefined, [2]],
            ['«Please» sirve para pedir; a las gracias, «You’re welcome».', [5], undefined, [4]],
            ['A una disculpa se tranquiliza: «That’s OK», está bien.', [7], undefined, [6]],
            ['Si pisas a alguien, «step on», lo que va es «Sorry».', [9], undefined, [8]],
            ['«No problem», sin problema, sirve ante unas gracias o una disculpa.', [5, 7]],
          ], 'Cada situación tiene su fórmula: no cruces la de las gracias con la de la disculpa.'),
          toca('Toca los **dos** intercambios bien contestados.', [0, 2], ['“Thanks!” — “My pleasure.”', '“Thanks!” — “Yes, please.”', '“Some bread?” — “No, thanks.”', '“Some bread?” — “You’re welcome.”'],
            'Di qué pasa en cada uno: unas gracias o un ofrecimiento.', 'A las gracias, «my pleasure»; a un ofrecimiento, «no, thanks».')],
      ],
    },
    practica: {
      'Desde cero: la tienda de ropa': ['en-parejas'],
      'Desde cero: ser amable en inglés': ['en-arma'],
      'Pedir y ofrecer': ['en-dialogo'],
      'Do you mind?': ['en-hueco'],
      'Paso a paso: ofrecer, pedir permiso o rechazar': ['en-arma'],
      'Paso a paso: la respuesta dice sí o no': ['en-dialogo'],
      'Quejas, gracias y disculpas': ['en-hueco'],
      'Paso a paso: la situación y su respuesta': ['en-arma'],
      'Paso a paso: qué hace cada párrafo': ['en-lee'],
      'Paso a paso: dicho, deducido o ausente': ['en-dialogo'],
      'Paso a paso: la prueba que desmiente': ['en-lee'],
      'Errores que quitan puntos al ser cortés': ['en-habla'],
    },
    cierre: 'Nombra la situación, mira quién hace la acción y escoge la fórmula amable que le toca.',
  });

  // ============================================================================================================ 3 · Feelings and plans
  xpDetalla('icf-en-dialogos-3', {
    antes: [
      ['Desde cero: un viaje del curso',
        mira('Empecemos desde cero con las **cosas** de un paseo que organiza un curso.', [['class', 'trip', 'desert'], ['meeting', 'plane', 'bus'], ['money', 'family', 'fair'], ['food', 'juice', 'ticket'], ['speaker', 'pillow', 'museum'], ['floor', 'silence', 'month']], [
          ['«Class» es el curso o la clase, «trip», viaje, y «desert», desierto.', [0, 1, 2]],
          ['«Meeting» es reunión, «plane», avión, y «bus», bus.', [3, 4, 5]],
          ['«Money» es plata, «family», familia, y «fair», feria.', [6, 7, 8]],
          ['«Food» es comida, «juice», jugo, y «ticket», pasaje o boleta.', [9, 10, 11]],
          ['«Speaker» es parlante, «pillow», almohada, y «museum», museo.', [12, 13, 14]],
          ['«Floor» es piso, «silence», silencio, y «month», mes.', [15, 16, 17]],
        ], 'trip viaje, meeting reunión, plane avión, fair feria, pillow almohada.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['reunión', 'feria', 'almohada', 'avión'], [3, 2, 0, 1],
          ['plane', 'pillow', 'meeting', 'fair'], 'Piensa cuál vuela y cuál se usa para dormir.',
          'plane avión, pillow almohada, meeting reunión y fair feria.')],
      ['Desde cero: las acciones del plan',
        mira('Los **verbos** para hacer planes. Al final, tres pasados que cambian mucho.', [['dream', 'decide', 'listen'], ['agree', 'answer', 'suggest'], ['fly', 'pay', 'sell'], ['count', 'sing', 'laugh'], ['leave', 'bring', 'visit'], ['say → said', 'sell → sold', 'think → thought']], [
          ['«Dream» es soñar, «decide», decidir, y «listen», escuchar.', [0, 1, 2]],
          ['«Agree» es estar de acuerdo, «answer», contestar, y «suggest», proponer.', [3, 4, 5]],
          ['«Fly» es volar o ir en avión, «pay», pagar, y «sell», vender.', [6, 7, 8]],
          ['«Count» es contar números, «sing», cantar, y «laugh», reírse.', [9, 10, 11]],
          ['«Leave» es salir, «bring», llevar o traer, y «visit», visitar.', [12, 13, 14]],
          ['En pasado: «said», dijo; «sold», vendió; «thought», pensó.', [15, 16, 17]],
        ], 'suggest proponer, fly ir en avión, sell vender, leave salir, bring llevar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['proponer', 'vender', 'salir'], [1, 2, 0],
          ['sell', 'leave', 'suggest'], 'Imagina cada uno en la reunión, en la feria o el día del viaje.',
          'sell vender, leave salir y suggest proponer.')],
      ['Desde cero: más palabras de ánimo',
        mira('Para entender a la gente hacen falta más palabras de **sentimiento**.', [['proud', 'excited', 'disappointed'], ['exhausted', 'worried'], ['calm', 'comfortable', 'ready'], ['brilliant', 'enough', 'almost'], ['quietly', 'at the beginning'], ['for the first time'], ['everybody', 'nobody', 'ill']], [
          ['«Proud» es orgulloso, «excited», emocionado, y «disappointed», decepcionado.', [0, 1, 2]],
          ['«Exhausted» es agotado y «worried», preocupado.', [3, 4]],
          ['«Calm» es tranquilo, «comfortable», cómodo, y «ready», listo.', [5, 6, 7]],
          ['«Brilliant» es brillante, «enough», suficiente, y «almost», casi.', [8, 9, 10]],
          ['«Quietly» es en voz baja, y «at the beginning», al comienzo.', [11, 12]],
          ['«For the first time» quiere decir por primera vez.', [13]],
          ['«Everybody» es todos, «nobody», nadie, e «ill», enfermo.', [14, 15, 16]],
        ], 'proud orgulloso, disappointed decepcionado, worried preocupado, calm tranquilo.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['orgulloso', 'decepcionado', 'cómodo', 'suficiente'], [2, 3, 0, 1],
          ['comfortable', 'enough', 'proud', 'disappointed'], 'Piensa en una silla, en una cuenta de plata y en dos maneras de sentirse.',
          'comfortable cómodo, enough suficiente, proud orgulloso y disappointed decepcionado.')],
    ],
    luego: {
      'Cómo se siente': [
        ['Paso a paso: la noticia y su reacción',
          mira('Primero nombra la noticia: ¿es **triste**, **buena**, un **problema** o una **despedida**?', [['I lost my wallet.', 'What a pity!'], ['I got the job!', 'That’s great news! Congratulations!'], ['My suitcase is too heavy.', 'Let me help you, I’ll do it.'], ['We’re leaving. Bye!', 'Enjoy your day!']], [
            ['Perder la billetera es triste: «What a pity», qué lástima.', [0, 1], { 0: 'triste' }],
            ['«I got the job», conseguí el empleo: «great news», gran noticia.', [2, 3], { 1: 'logro' }],
            ['A un logro también se dice «Congratulations!», felicitaciones.', [3]],
            ['Una maleta muy pesada es un problema: «Let me help you», te ayudo.', [4, 5], { 2: 'problema' }],
            ['Quien se va recibe un buen deseo: «Enjoy your day», disfruta tu día.', [6, 7], { 3: 'despedida' }],
            ['«Have a nice…» desea algo bueno: «Have a nice weekend».', [7]],
            ['«I’ll» junta «I will»: «I’ll call you» es yo te llamo.', [5]],
          ], 'Triste: lamenta. Logro: celebra. Problema: ofrece ayuda. Despedida: desea algo bueno.'),
          margen('Pon al margen la reacción de cada noticia.', ['What a pity!', 'Let me help you.', 'That’s great news!', 'Enjoy the party!'], [2, 3, 1, 0],
            ['I passed the exam!', 'I’m going to a party now.', 'My bike has a flat tyre (pinchada).', 'My team lost again.'], 'Di en cada línea si es logro, salida, problema o mala noticia.',
            'Pasar se celebra, la fiesta se disfruta, la llanta pide ayuda y perder da lástima.')],
        ['Paso a paso: cuando el ánimo cambia',
          mira('Para ver un **cambio** de ánimo, mira cómo estaba alguien **antes** y cómo **después**.', [['Hugo was nervous before the play.'], ['His friends told him a joke.'], ['After that, he felt calm.'], ['The play started at seven.']], [
            ['«Nervous before the play»: antes de la obra estaba nervioso.', [0], { 0: 'antes' }],
            ['Contarle un chiste, «joke», es un hecho: aún no dice cómo se siente.', [1]],
            ['«He felt calm», se sintió tranquilo: ahí aparece el cambio.', [2], { 2: 'cambio' }],
            ['La hora de la obra no dice nada sobre Hugo.', [3]],
            ['«After that», después de eso, y «felt», se sintió, suelen anunciarlo.', [2]],
            ['La apuesta es una idea; la prueba es la oración que la demuestra.', [2]],
          ], 'La prueba de un cambio es la oración con el sentimiento nuevo.'),
          toca('Toca la oración que muestra que Lía **cambió** de ánimo.', [2], ['Lía was bored (aburrida) at home.', 'Her cousin (prima) brought a game.', 'Soon (pronto) she was very excited.', 'The game had dice (dados).'],
            'Primero mira cómo estaba al comienzo y busca un sentimiento distinto.', 'De aburrida pasó a estar muy emocionada.')],
      ],
      'Planes y promesas': [
        ['Paso a paso: ubicar cada hecho',
          mira('Cada hecho tiene su **momento**. Mira el **verbo** y las palabras de tiempo.', [['On Monday we chose a song.'], ['On Wednesday we practised.'], ['On Friday we will sing.']], [
            ['«Chose», escogimos, es pasado: ocurrió el lunes.', [0], { 0: 'primero' }],
            ['«Practised», ensayamos: también es pasado, el miércoles.', [1], { 1: 'después' }],
            ['«Will sing», cantaremos, todavía no pasa.', [2], { 2: 'falta' }],
            ['«On» con un día lo ubica: el viernes es «on Friday».', [2]],
            ['Un texto puede nombrar el momento: una reunión, una feria o un viaje.', [0, 1, 2]],
            ['Lo que lleva «will» va en el momento que aún no llega.', [2]],
          ], 'Los pasados se ordenan con las palabras de tiempo; will queda para lo que viene.'),
          margen('Pon al margen cuándo pasa cada cosa.', ['primero', 'después', 'en el futuro'], [2, 0, 1],
            ['Tomorrow we will paint the wall.', 'Last Sunday we bought the paint.', 'Yesterday we cleaned the wall.'], 'Compara las palabras de tiempo: cuál queda más lejos de hoy.',
            'El domingo pasado fue antes que ayer, y mañana todavía no llega.')],
      ],
      '¿De acuerdo?': [
        ['Paso a paso: de acuerdo o no',
          mira('Alguien **propone** algo. La respuesta lo **apoya** o prefiere **otra cosa**.', [['Let’s eat pizza.'], ['I agree.'], ['That’s true.'], ['I don’t agree.'], ['I’d prefer soup.']], [
            ['La propuesta: comamos pizza. Mira qué contesta cada uno.', [0]],
            ['«I agree» es estoy de acuerdo.', [1], { 1: 'agrees' }],
            ['«That’s true», eso es cierto, también apoya.', [2], { 2: 'agrees' }],
            ['«I don’t agree» es no estoy de acuerdo: el «don’t» lo voltea.', [3], { 3: 'disagrees' }],
            ['«I’d prefer», preferiría, propone otra cosa.', [4], { 4: 'disagrees' }],
            ['«Agrees» es está de acuerdo; «disagrees», no lo está.', [1, 3]],
            ['Pregunta si quien habla seguiría con la misma idea.', [0]],
          ], 'Apoyar es seguir la misma idea; preferir otra o negarla es no estar de acuerdo.'),
          margen('Pon al margen si cada respuesta apoya o no.', ['agrees', 'disagrees'], [1, 0],
            ['I’m not sure that’s a good plan.', 'Yes, I think the same.'], 'Mira si la persona se une a la idea o la pone en duda.',
            'Dudar del plan es no apoyar; pensar igual es estar de acuerdo.')],
        ['Paso a paso: quién dijo qué',
          mira('Cada intervención trae **las palabras**, un **verbo de decir** y un **nombre**.', [['“Let’s paint it yellow,” suggested Iris.'], ['“No way,” replied Beto.'], ['“Why not white?” asked Gina quietly.']], [
            ['«Suggested», propuso: la idea del amarillo es de Iris.', [0], { 0: 'Iris' }],
            ['«Replied» es respondió, y «No way», de ninguna manera: habla Beto.', [1], { 1: 'Beto' }],
            ['«Asked», preguntó: Gina lo dijo en voz baja, «quietly».', [2], { 2: 'Gina' }],
            ['«Why not…?», ¿por qué no…?, propone otra opción.', [2]],
            ['También verás «said», dijo, y «answered», contestó.', [0, 1]],
            ['Una idea contada con otras palabras sigue siendo de quien la dijo.', [0]],
          ], 'Busca el nombre pegado al verbo de decir: said, asked, answered o suggested.'),
          margen('«“I’m cold,” said Sami. “Take my coat,” answered Lola. “Let’s go in,” suggested Ramiro.» ¿Quién?', ['Sami', 'Lola', 'Ramiro'], [1, 2, 0],
            ['offers a coat (abrigo)', 'wants to go inside', 'feels cold'], 'Vuelve al texto: une cada idea con las palabras y su nombre.',
            'Lola ofrece el abrigo, Ramiro propone entrar y Sami siente frío.')],
        ['Paso a paso: el sentimiento con otras palabras',
          mira('Antes de cambiar una palabra de ánimo, piensa **qué pasó** para sentirse así.', [['I am', 'glad', 'today.'], ['happy', 'sad'], ['The child is', 'scared.'], ['afraid', 'proud']], [
            ['«Glad» es contento, y «happy» dice lo mismo.', [1, 3]],
            ['«Sad», triste, es lo contrario: no sirve.', [], undefined, [4]],
            ['«Scared» es asustado; «afraid» cuenta lo mismo.', [6, 7]],
            ['«Proud», orgulloso, es otro sentimiento: se descarta.', [], undefined, [8]],
            ['Una opción puede ser «not» con un adjetivo: dice lo que alguien no está.', [1]],
            ['Prueba la opción en la oración y mira si la historia sigue igual.', [5, 7]],
          ], 'Sirve la opción que cuenta el mismo sentimiento, a veces con dos palabras.'),
          toca('«Leo is not well.» Toca la que dice **lo mismo**.', [0], ['Leo is ill.', 'Leo is proud.', 'Leo is ready.'],
            '«Not well» habla de la salud.', 'No estar bien de salud es estar «ill», enfermo.')],
        ['Paso a paso: la oración que desmiente',
          mira('Cada frase **falsa** cambia un detalle: el día, la hora, el transporte o el plan.', [['The team travels on Sunday.'], ['They will go by train.'], ['“The team travels on Friday.”'], ['“They will go by boat.”']], [
            ['La primera falsa habla del día: ¿viernes o domingo?', [2]],
            ['El texto dice «on Sunday»: esa oración la desmiente.', [0], { 0: 'prueba' }, [2]],
            ['La segunda habla de cómo viajan: en barco, «boat».', [3]],
            ['«By train», en tren: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['La prueba habla del mismo tema, aunque use otras palabras.', [0, 1]],
          ], 'Mira qué detalle cambió la frase falsa y busca la oración que lo dice bien.'),
          toca('Es falso que «The concert is free (gratis)». Toca la oración que lo **desmiente**.', [1], ['The concert is in the park.', 'Each ticket costs ten dollars.', 'Many people will go.'],
            'Busca la que habla de pagar.', 'Si la boleta cuesta, el concierto no es gratis.')],
        ['Errores que quitan puntos al reaccionar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“I lost my keys.” — “Congratulations!”', '— “Oh, I’m so sorry.”'], ['I am agree.', 'I agree.'], ['The class is long. I’m boring.', 'I’m bored.'], ['I will to help you.', 'I will help you.'], ['I’d rather to walk.', 'I’d rather walk.']], [
            ['A una mala noticia no se felicita: se lamenta.', [1], undefined, [0]],
            ['«Agree» ya es verbo: va sin «am».', [3], undefined, [2]],
            ['«Boring» es que aburre a otros; si tú lo sientes, «bored».', [5], undefined, [4]],
            ['Después de «will» el verbo va solo, sin «to».', [7], undefined, [6]],
            ['Después de «I’d rather» tampoco va «to».', [9], undefined, [8]],
            ['Revisa el sentimiento primero y luego cómo está armada la frase.', [1, 3, 5, 7, 9]],
          ], 'I agree sin am; bored para lo que sientes; will y I’d rather sin to.'),
          toca('Toca las **dos** frases bien escritas.', [1, 2], ['He will to come.', 'He will come.', 'She’d rather stay.', 'She’d rather to stay.'],
            'Fíjate en si sobra una palabra antes del verbo.', '«Will come» y «she’d rather stay» van sin «to».')],
      ],
    },
    practica: {
      'Desde cero: palabras para sentir': ['en-parejas'],
      'Cómo se siente': ['en-arma'],
      'Paso a paso: la noticia y su reacción': ['en-dialogo'],
      'Paso a paso: cuando el ánimo cambia': ['en-arma'],
      'Planes y promesas': ['en-hueco', 'en-dialogo'],
      'Paso a paso: ubicar cada hecho': ['en-arma'],
      '¿De acuerdo?': ['en-hueco'],
      'Paso a paso: de acuerdo o no': ['en-dialogo'],
      'Paso a paso: quién dijo qué': ['en-lee'],
      'Paso a paso: la oración que desmiente': ['en-lee'],
      'Errores que quitan puntos al reaccionar': ['en-habla'],
    },
    cierre: 'Nombra la emoción, mira el plan y el auxiliar, y contesta como lo haría alguien que escucha.',
  });
}
;
//#archivo js/explora-det-icf-en-gramatica.js
// Lecciones muy detalladas del mundo «icf-en-gramatica» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cada idea de gramática en español con la palabra
// inglesa a la vista, y los ejercicios intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Verbs and tenses
  xpDetalla('icf-en-gramatica-1', {
    antes: [
      ['Desde cero: cuándo pasa algo',
        mira('Empecemos desde cero. Un **verbo** dice la acción, y su **forma** cuenta **cuándo** pasa.', [['yesterday', 'now', 'tomorrow'], ['I cooked.', 'I cook.', 'I will cook.'], ['the past', 'the present', 'the future'], ['last', 'ago', 'next', 'tonight', 'this afternoon']], [
          ['«Yesterday» es ayer, «now», ahora, y «tomorrow», mañana.', [0, 1, 2]],
          ['«The past» es el pasado, «the present», el presente, y «the future», lo que viene.', [6, 7, 8]],
          ['«I cooked» es cociné: la terminación «-ed» manda la acción al pasado.', [3, 0]],
          ['«I cook» es yo cocino: el verbo sin nada habla del presente.', [4, 1]],
          ['«I will cook» es cocinaré: la palabra «will» anuncia el futuro.', [5, 2]],
          ['«Last» es pasado o último, como «last year», el año pasado; «ago», hace: «a week ago».', [9, 10]],
          ['«Next» es próximo, «tonight», esta noche, y «this afternoon», esta tarde.', [11, 12, 13]],
        ], 'El verbo cambia de forma según cuándo pasa; las palabras de tiempo ayudan a saberlo.'),
        toca('Toca las frases que hablan de algo que **ya pasó**.', [0, 2], ['last Monday', 'next week', 'two days ago', 'tomorrow night'],
          'Dos miran hacia atrás y dos hacia adelante.', '«Last Monday», el lunes pasado, y «two days ago», hace dos días.')],
      ['Desde cero: la gente y las cosas',
        mira('Las historias de esta lección usan estas **palabras**. Léelas en voz alta, sin afán.', [['grandfather', 'grandmother', 'uncle'], ['factory', 'river', 'garage'], ['blanket', 'box', 'spider'], ['wheel', 'chain', 'brake'], ['pedal', 'spoke', 'bicycle'], ['knee', 'hand', 'stomach']], [
          ['«Grandfather» es abuelo, «grandmother», abuela, y «uncle», tío.', [0, 1, 2]],
          ['«Factory» es fábrica, «river», río, y «garage», el cuarto del carro.', [3, 4, 5]],
          ['«Blanket» es cobija, «box», caja, y «spider», araña.', [6, 7, 8]],
          ['«Wheel» es rueda, «chain», cadena, y «brake», freno.', [9, 10, 11]],
          ['«Pedal» es pedal, «spoke», el radio de una rueda, y «bicycle», bicicleta.', [12, 13, 14]],
          ['«Knee» es rodilla, «hand», mano, y «stomach», estómago.', [15, 16, 17]],
        ], 'grandfather abuelo, factory fábrica, blanket cobija, wheel rueda, knee rodilla.'),
        mira('Y las palabras que dicen **cómo** es algo, o cómo y cuándo pasa.', [['weak', 'difficult', 'empty'], ['old', 'young', 'sad', 'afraid'], ['piece', 'sandwich', 'car'], ['together', 'slowly', 'too'], ['first time', 'one day', 'someone'], ['because of', 'still'], ['stay', 'must', 'how much']], [
          ['«Weak» es débil, «difficult», difícil, y «empty», vacío.', [0, 1, 2]],
          ['«Old» es viejo, «young», joven, «sad», triste, y «afraid», asustado.', [3, 4, 5, 6]],
          ['«Piece» es pieza, «sandwich», sánduche, y «car», carro.', [7, 8, 9]],
          ['«Together» es juntos, «slowly», despacio, y «too», también.', [10, 11, 12]],
          ['«First time» es primera vez, «one day», algún día, y «someone», alguien.', [13, 14, 15]],
          ['«Because of» es por o a causa de una cosa, y «still», todavía.', [16, 17]],
          ['«Stay» es quedarse, «must», tener que, y «how much», cuánto.', [18, 19, 20]],
        ], 'weak débil, together juntos, too también, still todavía, stay quedarse.'),
        margen('Pon al margen qué quiere decir cada grupo de palabras.', ['una caja vacía', 'una cobija vieja', 'manos débiles'], [2, 0, 1],
          ['weak hands', 'an empty box', 'an old blanket'], 'En cada grupo, la última palabra dice de qué cosa se habla.',
          '«Weak hands», manos débiles; «empty box», caja vacía; «old blanket», cobija vieja.')],
      ['Desde cero: las acciones y su pasado',
        mira('Algunos verbos **cambian** en el pasado: son irregulares y se aprenden en parejas.', [['buy', 'bought'], ['take', 'took'], ['ride', 'rode'], ['cost', 'cost'], ['find', 'found'], ['choose', 'chose'], ['tell', 'told']], [
          ['«Buy» es comprar y su pasado es «bought», compró.', [0, 1]],
          ['«Take» es llevar; en pasado es «took», llevó.', [2, 3]],
          ['«Ride» es montar en bicicleta y su pasado es «rode».', [4, 5]],
          ['«Cost», costar, no cambia: el pasado también se escribe «cost».', [6, 7]],
          ['«Find» es encontrar y pasa a «found», encontró.', [8, 9]],
          ['«Choose» es escoger y pasa a «chose», escogió.', [10, 11]],
          ['«Tell» es contar o decirle algo a alguien: en pasado, «told».', [12, 13]],
        ], 'bought, took, rode, cost, found, chose y told son pasados que no siguen la regla de -ed.'),
        mira('Y los demás **verbos** de las historias.', [['repair', 'ask', 'watch'], ['smile', 'stop', 'learn'], ['finish', 'paint', 'look for'], ['turn on', 'turn off', 'hurt'], ['know', 'bring', 'come'], ['give', 'break', 'run away'], 'look sad'], [
          ['«Repair» es arreglar, «ask», preguntar o pedir, y «watch», mirar.', [0, 1, 2]],
          ['«Smile» es sonreír, «stop», parar o dejar de, y «learn», aprender.', [3, 4, 5]],
          ['«Finish» es terminar, «paint», pintar, y «look for», buscar.', [6, 7, 8]],
          ['«Turn on» es prender, «turn off», apagar, y «hurt», doler.', [9, 10, 11]],
          ['«Know» es saber o conocer, «bring», traer, y «come», venir.', [12, 13, 14]],
          ['«Give» es dar, «break», dañarse o romper, y «run away», escaparse.', [15, 16, 17]],
          ['Cuando alguien «looks sad», se ve triste: «look» con un adjetivo es verse.', [18]],
        ], 'repair arreglar, turn off apagar, hurt doler, know saber, bring traer.'),
        margen('Vuelve a los irregulares: pon al margen qué quiere decir cada pasado.', ['compró', 'encontró', 'contó', 'montó'], [3, 2, 1, 0],
          ['rode', 'told', 'found', 'bought'], 'Recuerda primero de qué verbo en presente sale cada forma.',
          'rode montó, told contó, found encontró y bought compró.')],
    ],
    luego: {
      'Desde cero: el verbo cambia con el tiempo': [
        ['Paso a paso: ¿antes, hoy o después?',
          mira('Para saber **cuándo** pasa, mira primero **solo el verbo**.', [['My aunt', 'sold', 'her car.'], ['My aunt', 'sells', 'cars.'], ['My aunt', 'will sell', 'her car.'], ['The ticket', 'cost', 'a lot.'], ['The ticket', 'costs', 'a lot.']], [
            ['«Sold» es el pasado de «sell», vender: eso fue antes, «before».', [1], { 0: 'before' }],
            ['«Sells», con -s, habla de hoy, «now»: ella vende carros.', [4], { 1: 'now' }],
            ['«Will sell» es venderá: todavía no pasa, está en «the future».', [7], { 2: 'the future' }],
            ['Un solo tiquete y «cost» sin -s: es pasado, costó.', [9, 10], { 3: 'before' }],
            ['Para decir cuesta, hoy, haría falta la -s: «costs».', [12, 13], { 4: 'now' }],
            ['Cada frase tiene su pista dentro del verbo, aunque no diga la fecha.', [1, 4, 7, 10, 13]],
          ], 'Antes: -ed o irregular. Hoy: forma normal o con -s. Futuro: will.'),
          margen('Pon al margen el momento de cada oración.', ['before', 'now', 'the future'], [2, 0, 1],
            ['She will call me.', 'He drank (tomó) his juice (jugo).', 'Juan speaks French (francés).'], 'Mira cada verbo: ¿lleva un ayudante, una -s o cambió su forma?',
            '«Will call» es futuro, «drank» ya pasó y «speaks» es de hoy.')],
      ],
      '¿Terminó o llega hasta hoy?': [
        ['Paso a paso: have, has y el participio',
          mira('Para unir el pasado con hoy se usan **have** o **has** y una tercera forma del verbo.', [['I, you, we, they', 'have'], ['he, she, it', 'has'], ['work → worked', 'live → lived'], ['be → been', 'see → seen', 'eat → eaten'], ['Everybody', 'has', 'left.']], [
            ['Con «I», «you», «we» y «they» va «have».', [0, 1]],
            ['Con «he», «she», «it» y una sola persona o cosa va «has».', [2, 3]],
            ['La tercera forma se llama participio: en los regulares termina en -ed.', [4, 5]],
            ['Hay irregulares: «been», estado; «seen», visto; «eaten», comido.', [6, 7, 8]],
            ['Juntos cuentan algo que llega hasta hoy: «I have eaten», he comido.', [1, 8]],
            ['«Everybody», todos, también cuenta como uno: «Everybody has left».', [9, 10, 11]],
          ], 'Have o has + participio. El participio regular lleva -ed; los irregulares se aprenden.'),
          toca('Toca las oraciones **bien armadas**.', [1, 2], ['My cousins has arrived.', 'Marta has danced.', 'We have eaten.', 'The dog have slept.'],
            'En cada una cuenta el sujeto: ¿uno solo o varios?', '«Marta has» porque es una; «we have» porque somos varios.')],
        ['Paso a paso: ¿terminó o sigue?',
          mira('Ahora decide: la acción **terminó** (finished) o **llega hasta hoy** (until now).', [['We', 'moved', 'in 2008.'], ['Last Friday', 'I', 'danced.'], ['They', 'have sold', 'fruit', 'since May.'], ['Rosa', 'has studied', 'English', 'for two months.'], ['since then']], [
            ['«We moved in 2008», nos mudamos en 2008: un año cerrado, terminó.', [1, 2], { 0: 'finished' }],
            ['«Last Friday», el viernes pasado, también cierra el momento.', [3, 5], { 1: 'finished' }],
            ['«Since May», desde mayo: todavía venden fruta, llega hasta hoy.', [7, 9], { 2: 'until now' }],
            ['«For two months», dos meses ya, con «has»: Rosa sigue estudiando.', [11, 13], { 3: 'until now' }],
            ['«Since then» quiere decir desde entonces: también llega hasta ahora.', [14], { 4: 'until now' }],
            ['Cuidado: no mires solo «for»; mira si la oración lleva «have» o «has».', [11, 13]],
          ], 'Año cerrado, yesterday o last: terminó. Have o has con since o for: llega hasta hoy.'),
          margen('Pon al margen si cada oración terminó o llega hasta hoy.', ['finished', 'until now'], [1, 0],
            ['I have worked here since June.', 'My uncle sang at a party last night.'], 'Busca en cada línea las palabras de tiempo y el verbo.',
            '«Have worked… since» sigue hasta hoy; «sang… last night» ya terminó.')],
      ],
      'Mañana': [
        ['Paso a paso: will, won’t y los planes',
          mira('El futuro también se **niega**, y a veces se anuncia con un verbo en **-ing**.', [['will', 'go'], ['will not', '=', 'won’t'], ['I', 'won’t', 'be', 'late.'], ['She', 'is coming', 'today.'], ['He', 'is bringing', 'bread.']], [
            ['«Will» va antes del verbo para hablar de lo que viene: «will go», irá.', [0, 1]],
            ['«Won’t» junta «will not» y suena «uóunt».', [2, 3, 4]],
            ['«I won’t be late» quiere decir: no llegaré tarde.', [5, 6, 7, 8]],
            ['Con «is» y -ing se anuncia un plan cercano: «She is coming today».', [9, 10, 11]],
            ['«He is bringing bread»: él va a traer pan.', [12, 13, 14]],
            ['La palabra de tiempo y el sentido dicen si es ahora o más tarde.', [11]],
          ], 'Will y won’t hablan del futuro; am, is o are con -ing pueden anunciar un plan.'),
          toca('Toca las oraciones que hablan del **futuro**.', [0, 2], ['We won’t leave early.', 'I lost (perdí) my keys (llaves).', 'She will travel (viajar) soon.', 'He cooks every day.'],
            'Busca la palabra que anuncia lo que todavía no pasa.', '«Won’t leave» y «will travel» miran hacia adelante.')],
        ['Paso a paso: reconocer cada tiempo',
          mira('Cuatro formas del mismo verbo. El **ayudante** que va antes te dice cuál es.', [['She', 'sang', 'a song.'], ['She', 'was singing', 'at noon.'], ['She', 'has sung', 'many songs.'], ['She', 'won’t sing', 'tomorrow.']], [
            ['«Sang», cantó, es una acción terminada: en inglés, «a finished action».', [1], { 0: 'terminada' }],
            ['«Was singing», estaba cantando: «an action in progress», en curso.', [4], { 1: 'en curso' }],
            ['La señal de lo que estaba en curso es «was» o «were» con -ing.', [4]],
            ['«Has sung» es «something until now»: algo que llega hasta hoy.', [7], { 2: 'hasta hoy' }],
            ['«Won’t sing», no cantará, es «something about the future».', [10], { 3: 'futuro' }],
            ['«In the past» es en el pasado: así se completan esas etiquetas.', [1, 4]],
          ], 'Pasado simple: terminado. Was -ing: en curso. Has: hasta hoy. Will o won’t: futuro.'),
          margen('Pon al margen qué cuenta cada oración.', ['a finished action', 'in progress in the past', 'something until now', 'about the future'], [1, 3, 0, 2],
            ['We were eating rice.', 'It will be cold.', 'My dad repaired the door.', 'I have found my pen.'], 'En cada línea busca el ayudante; si no hay, mira la forma del verbo.',
            '«Were eating» en curso, «will be» futuro, «repaired» terminado, «have found» hasta hoy.')],
        ['Paso a paso: he, him y it',
          mira('Los **pronombres** son palabras cortas que evitan repetir un nombre.', [['Iván', 'has', 'an apple.'], ['He', 'washes it.'], ['Lucía', 'sees', 'Iván.'], ['She', 'talks to him.']], [
            ['«He» reemplaza a un hombre: en la segunda línea, a Iván.', [3, 0]],
            ['«It» reemplaza a una cosa o a un animal: aquí, a la manzana.', [4, 2]],
            ['«Washes it» es la lava: ¿qué se lava aquí? La manzana.', [4, 2]],
            ['«She» es Lucía, la mujer que habla en la última línea.', [8, 5]],
            ['«Him» también es él, cuando recibe la acción: habla con él.', [9, 7]],
            ['Prueba: pon el nombre en lugar del pronombre y mira si tiene sentido.', [3, 9]],
            ['Entre dos cosas, escoge la que sí puede recibir esa acción.', [4]],
          ], 'He y him: un hombre; she: una mujer; it: una cosa. Prueba cuál encaja con la acción.'),
          toca('«Sofía has a pencil and a book. She reads it.» Toca lo que reemplaza **it**.', [2], ['Sofía', 'a pencil', 'a book'],
            'Mira la acción y pregunta con cuál cosa tiene sentido.', 'Lo que se lee es el libro: ahí «it» es «a book».')],
        ['Paso a paso: decir lo mismo con otras palabras',
          mira('Dos expresiones pueden contar **casi lo mismo**. Primero hay que saber qué dice cada una.', [['big', '=', 'large'], ['begin', '=', 'start'], ['quick', '=', 'fast'], ['I do not live there any more.'], ['He stopped smoking.'], ['discover', 'complete', 'lose'], ['little', '=', 'small'], ['end', '=', 'finish'], ['glad', '=', 'happy']], [
            ['«Big» y «large» quieren decir grande: son sinónimos.', [0, 2]],
            ['«Begin» y «start» son empezar; «quick» y «fast», rápido.', [3, 5, 6, 8]],
            ['«Not any more» es ya no: ya no vivo allá.', [9]],
            ['«Stopped smoking» es dejó de fumar: «stop» con -ing es dejar de.', [10]],
            ['«Discover» es descubrir, «complete», completar, y «lose», perder: «lost».', [11, 12, 13]],
            ['«Little» y «small» son pequeño; «end» y «finish», terminar; «glad» y «happy», contento.', [14, 16, 17, 19, 20, 22]],
            ['El reemplazo va en el mismo tiempo: si una está en pasado, la otra también.', [3, 5]],
          ], 'Sinónimo: otra forma de decir la misma idea, en el mismo tiempo.'),
          margen('Pon al margen la palabra que puede reemplazar a una de cada oración.', ['small', 'finish', 'happy'], [2, 0, 1],
            ['She is glad today.', 'It is a little dog.', 'We end at two.'], 'En cada línea hay una palabra que tiene un sinónimo.',
            '«Glad» equivale a «happy», «little» a «small» y «end» a «finish».')],
        ['Paso a paso: ordenar una historia',
          mira('Para ordenar lo que pasó, busca **edades, años** y palabras de tiempo.', [['As a child,', 'Rosa planted a tree.'], ['Later,', 'her family moved away.'], ['Ten years later,', 'she saw the tree again.'], ['Yesterday,', 'she cleaned the garden.'], ['Tomorrow', 'she will pick the fruit.']], [
            ['«As a child», de niña, es lo más antiguo: sembró un árbol.', [0, 1], { 0: '1' }],
            ['«Later», más tarde, su familia se fue a otro lugar.', [2, 3], { 1: '2' }],
            ['«Ten years later», diez años después, volvió a ver el árbol.', [4, 5], { 2: '3' }],
            ['«Yesterday», ayer, ya está muy cerca de hoy.', [6, 7], { 3: '4' }],
            ['«Tomorrow», con «will», va de último: todavía no pasa.', [8, 9], { 4: '5' }],
            ['Orden: lo antiguo, lo que vino después, lo reciente y al final los planes.', [0, 2, 4, 6, 8]],
          ], 'Las palabras de tiempo ordenan la historia; lo que lleva will queda al final.'),
          margen('Pon el orden en que pasa: 1, 2 o 3.', ['1', '2', '3'], [2, 0, 1],
            ['Tonight Leo will play.', 'As a boy (de niño), he learned the guitar.', 'Last week he practised a lot.'], 'Compara las palabras de tiempo y fíjate cuál lleva «will».',
            'Primero la infancia, luego la semana pasada y al final esta noche.')],
        ['Paso a paso: la oración que desmiente',
          mira('Una frase **falsa** se desmiente con la oración del texto que cuenta **otra cosa**.', [['The shop opens at nine.'], ['Mrs. Díaz sells flowers.'], ['She never works on Mondays.'], ['“The shop opens at seven.”'], ['“She sells bread.”']], [
            ['Las comillas de abajo son frases falsas. Hay que cazar la prueba.', [3, 4]],
            ['La primera falsa habla de una hora: busca la hora en el texto.', [3]],
            ['«At nine», a las nueve: esa oración desmiente lo de las siete.', [0], { 0: 'prueba' }, [3]],
            ['La otra falsa habla de lo que se vende: pan, «bread».', [4]],
            ['«Sells flowers», vende flores: esa es la prueba.', [1], { 1: 'prueba' }, [4]],
            ['Ojo con «not», «never» y los números: pueden voltear la idea.', [2]],
          ], 'Mira de qué habla la frase falsa y busca la oración del texto sobre ese mismo tema.'),
          toca('Es falso que «Lalo walks to school». Toca la oración que lo **desmiente**.', [1], ['Lalo gets up early.', 'He takes the bus to school.', 'His school is big.'],
            'Busca la oración que cuenta cómo llega.', 'Si toma el bus, no va caminando.')],
        ['Errores que quitan puntos con los tiempos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['I have seen him yesterday.', 'I saw him yesterday.'], ['She has went home.', 'She has gone home.'], ['If it will rain, we stay.', 'If it rains, we will stay.'], ['They was playing.', 'They were playing.'], ['He didn’t came.', 'He didn’t come.']], [
            ['«Yesterday» cierra el momento: va pasado simple, «I saw him».', [1], undefined, [0]],
            ['«Has» pide participio: «gone», ido. «Went» no sirve ahí.', [3], undefined, [2]],
            ['Tras «if» va el presente; «will» pasa a la otra parte.', [5], undefined, [4]],
            ['«They» son varios: van con «were».', [7], undefined, [6]],
            ['Después de «didn’t», el verbo vuelve a su forma normal: «come».', [9], undefined, [8]],
            ['Antes de escoger, mira la palabra de tiempo y el ayudante.', [1, 3, 5, 7, 9]],
          ], 'Yesterday sin have; has + participio; if sin will; they were; didn’t + forma normal.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['We have visit the museum.', 'We have visited the museum.', 'Last year we have gone there.', 'Last year we went there.'],
            'Revisa qué va después de «have» y qué pide «last year».', '«Have visited» usa participio y «last year» pide pasado simple.')],
      ],
    },
    practica: {
      'Desde cero: la gente y las cosas': ['en-parejas'],
      'Desde cero: las acciones y su pasado': ['en-arma'],
      'Paso a paso: ¿antes, hoy o después?': ['en-arma'],
      'Paso a paso: have, has y el participio': ['en-hueco'],
      'Paso a paso: ¿terminó o sigue?': ['en-lee'],
      'Lo que estaba pasando': ['en-hueco'],
      'Mañana': ['en-dialogo'],
      'Paso a paso: will, won’t y los planes': ['en-dialogo'],
      'Paso a paso: reconocer cada tiempo': ['en-arma'],
      'Paso a paso: he, him y it': ['en-hueco'],
      'Paso a paso: la oración que desmiente': ['en-lee'],
      'Errores que quitan puntos con los tiempos': ['en-habla'],
    },
    cierre: 'Mira el verbo y la palabra de tiempo: así sabes si terminó, estaba pasando, llega hasta hoy o viene.',
  });

  // ============================================================================================================ 2 · Small words that matter
  xpDetalla('icf-en-gramatica-2', {
    antes: [
      ['Desde cero: la finca de café',
        mira('Empecemos desde cero con las **cosas** de una finca de café.', [['coffee', 'farm', 'farmer'], ['mountain', 'plant', 'tree'], ['banana', 'sun', 'shade'], ['fruit', 'bean', 'harvest'], ['basket', 'bag', 'cup'], ['red', 'green', 'white']], [
          ['«Coffee» es café, «farm», finca, y «farmer», quien la trabaja.', [0, 1, 2]],
          ['«Mountain» es montaña, «plant», mata o planta, y «tree», árbol.', [3, 4, 5]],
          ['«Banana» es banano, «sun», sol, y «shade», sombra.', [6, 7, 8]],
          ['«Fruit» es fruto, «bean», grano, y «harvest», cosecha.', [9, 10, 11]],
          ['«Basket» es canasto, «bag», bolsa o costal, y «cup», taza.', [12, 13, 14]],
          ['«Red» es rojo, «green», verde, y «white», blanco.', [15, 16, 17]],
        ], 'farm finca, shade sombra, bean grano, harvest cosecha, basket canasto.'),
        mira('Y las palabras de las **personas** que visitan la finca.', [['visitor', 'family', 'tour'], ['house', 'space', 'money'], ['shoes', 'hat', 'lunch'], ['photo', 'postcard', 'machine'], ['metre', 'above', 'sea level'], ['region', 'city']], [
          ['«Visitor» es visitante, «family», familia, y «tour», recorrido guiado.', [0, 1, 2]],
          ['«House» es casa, «space», espacio, y «money», plata.', [3, 4, 5]],
          ['«Shoes» son zapatos, «hat», sombrero, y «lunch», almuerzo.', [6, 7, 8]],
          ['«Photo» es foto, «postcard», tarjeta postal, y «machine», máquina.', [9, 10, 11]],
          ['«Above sea level» es sobre el nivel del mar, y se mide en «metres».', [12, 13, 14]],
          ['«Region» es región, la zona de la que se habla, y «city», ciudad.', [15, 16]],
        ], 'visitor visitante, space espacio, money plata, machine máquina, region región.'),
        margen('Vuelve a las cosas de la finca: pon al margen cada significado.', ['sombra', 'cosecha', 'canasto', 'taza'], [3, 0, 1, 2],
          ['cup', 'shade', 'harvest', 'basket'], 'Piensa en el camino del café: la mata, la recogida y la bebida.',
          'cup taza, shade sombra, harvest cosecha y basket canasto.')],
      ['Desde cero: lo que se hace en la finca',
        mira('Ahora los **verbos**: las acciones que verás en el texto del café.', [['grow', 'need', 'pick'], ['fill', 'wash', 'dry'], ['move', 'cover', 'sell'], ['pay', 'get', 'choose'], ['learn', 'walk', 'drink'], ['book', 'bring', 'wear'], ['ask', 'include', 'taste']], [
          ['«Grow» es crecer, «need», necesitar, y «pick», recoger frutos.', [0, 1, 2]],
          ['«Fill» es llenar, «wash», lavar, y «dry», secar.', [3, 4, 5]],
          ['«Move» es mover, «cover», tapar, y «sell», vender; su pasado es «sold».', [6, 7, 8]],
          ['«Pay» es pagar, «get», recibir, y «choose», escoger.', [9, 10, 11]],
          ['«Learn» es aprender, «walk», caminar, y «drink», tomar.', [12, 13, 14]],
          ['«Book» como verbo es reservar; «bring», traer, y «wear», llevar puesto.', [15, 16, 17]],
          ['«Ask» es preguntar o pedir, «include», incluir, y «taste», saber a algo.', [18, 19, 20]],
        ], 'pick recoger, dry secar, cover tapar, book reservar, wear llevar puesto, taste saber a.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['tapar la mesa', 'llenar un costal', 'reservar un cuarto', 'vender el café'], [3, 2, 1, 0],
          ['sell the coffee', 'book a room', 'fill a bag', 'cover the table'], 'Empieza por el primer verbo de cada grupo.',
          'sell vender, book reservar, fill llenar y cover tapar.')],
      ['Desde cero: cómo, cuándo y cuánto',
        mira('Estas palabras pequeñas dicen **cómo** es algo, **cuándo** pasa o **cuánto** hay.', [['ready', 'bitter', 'sweet'], ['easy', 'difficult', 'hard'], ['every few hours', 'finally', 'at once'], ['too much', 'a lot of', 'only'], ['less than', 'even', 'half'], ['should', 'must', 'by hand']], [
          ['«Ready» es listo, «bitter», amargo, y «sweet», dulce.', [0, 1, 2]],
          ['«Easy» es fácil y «difficult», difícil: son contrarios.', [3, 4]],
          ['«Hard» es duro; si hablas de un oficio, es pesado, de mucho esfuerzo.', [5]],
          ['«Every few hours» es cada pocas horas, «finally», por último, y «at once», ya mismo.', [6, 7, 8]],
          ['«Too much» es demasiado, «a lot of», mucho, y «only», solamente.', [9, 10, 11]],
          ['«Less than» es menos de, «half», la mitad, y «even», incluso; con «not», ni siquiera.', [12, 13, 14]],
          ['«Should» es conviene, «must», hay que, y «by hand», a mano.', [15, 16, 17]],
        ], 'ready listo, bitter amargo, at once ya mismo, half la mitad, should conviene.'),
        mira('Unas pocas más y quedas listo para leer.', [['select', 'throw away'], ['immediately'], ['among', 'between'], ['about five', 'most people'], ['before']], [
          ['«Select» es seleccionar y «throw away», botar a la basura.', [0, 1]],
          ['«Immediately» es enseguida, sin esperar nada.', [2]],
          ['«Among» es en medio de muchos; «between», entre dos límites o por en medio de un camino.', [3, 4]],
          ['«About five» es más o menos cinco.', [5]],
          ['«Most people» es la mayoría de la gente.', [6]],
          ['«Before» quiere decir antes de, o antes de que.', [7]],
        ], 'select seleccionar, throw away botar, among entre, most la mayoría.'),
        margen('Vuelve a la primera tanda: pon el significado de cada palabra.', ['solamente', 'la mitad', 'amargo', 'listo'], [2, 3, 0, 1],
          ['bitter', 'ready', 'only', 'half'], 'Piensa en un café sin azúcar y en las cantidades.',
          'bitter amargo, ready listo, only solamente y half la mitad.')],
    ],
    luego: {
      'In, on, at': [
        ['Paso a paso: from, for, during y before',
          mira('Cuatro palabras de **tiempo**. La clave está en lo que viene **después**.', [['from', 'Monday', 'to', 'Friday'], ['for', 'two', 'weeks'], ['during', 'the match'], ['Wash your hands', 'before', 'you eat.']], [
            ['«From… to» marca dónde empieza y dónde acaba: de lunes a viernes.', [0, 1, 2, 3]],
            ['«For» mide cuánto dura algo: por dos semanas.', [4, 5, 6]],
            ['Detrás de «for» suele venir un número con horas, días o semanas.', [5, 6]],
            ['«During» va con algo que ocurre: durante el partido, «the match».', [7, 8]],
            ['«Before» pone una cosa antes de otra: lávate las manos antes de comer.', [9, 10, 11]],
            ['Detrás de «before» puede venir una acción completa: «you eat».', [10, 11]],
          ], 'From… to: de un punto a otro. For: cuánto dura. During: un evento. Before: antes de algo.'),
          toca('«She stayed with us ___ six days.» Toca la palabra que completa.', [2], ['from', 'during', 'for', 'to'],
            'Fíjate en lo que sigue al hueco: hay un número.', 'Con una cantidad de días se usa «for».'),
          margen('Pon al margen la palabra de cada hueco.', ['from… to', 'during', 'before'], [1, 2, 0],
            ['We heard thunder (truenos) ___ the storm.', 'Close the door ___ you leave.', 'We study ___ eight ___ ten.'], 'Mira qué viene después: un evento, una acción o dos horas.',
            '«During the storm», «before you leave» y «from eight to ten».')],
      ],
      '¿Se puede contar?': [
        ['Paso a paso: contar o medir',
          mira('La prueba es sencilla: ¿se puede poner un **número** delante de la palabra?', [['one chair', 'two chairs'], ['rice', 'bread', 'milk'], ['a kilo of rice', 'two glasses of milk'], ['many chairs', 'a few chairs'], ['much rice', 'a little rice']], [
            ['«One chair», «two chairs», una silla, dos sillas: se cuentan.', [0, 1]],
            ['«Rice», «bread» y «milk» son arroz, pan y leche: no se dice «two rices».', [2, 3, 4]],
            ['Se miden con kilos o vasos, pero la palabra sola no se cuenta.', [5, 6]],
            ['Para lo que se cuenta: «many», muchas, o «a few», unas pocas.', [7, 8]],
            ['Para lo que no se cuenta: «much», mucho, o «a little», un poco.', [9, 10]],
            ['Lo que se cuenta tiene plural; lo que se mide, casi nunca.', [1, 2]],
          ], 'Si admite número y plural: many o a few. Si se mide: much o a little.'),
          margen('Pon al margen qué palabras le sirven a cada una.', ['many / a few', 'much / a little'], [1, 0],
            ['sugar (azúcar)', 'pencils (lápices)'], 'Intenta poner «two» delante de cada palabra en inglés.',
            '«Sugar» se mide; «pencils» se cuentan.')],
      ],
      'Unir ideas': [
        ['Paso a paso: resultado, causa o sorpresa',
          mira('Lee **las dos ideas** por separado y pregunta qué hace la segunda con la primera.', [['The road was closed,', 'so', 'we walked.'], ['We stayed inside', 'because', 'it was cold.'], ['She ran fast,', 'although', 'her leg hurt.'], ['Call me', 'before', 'you leave.'], ['Tea', 'or', 'coffee?']], [
            ['El camino estaba cerrado y por eso caminamos: «so» trae el resultado.', [0, 1, 2], { 0: 'resultado' }],
            ['Nos quedamos adentro; el frío lo explica: «because» trae la causa.', [3, 4, 5], { 1: 'causa' }],
            ['Corrió rápido aunque le dolía la pierna: nadie lo esperaba, «although».', [6, 7, 8], { 2: 'sorpresa' }],
            ['«Before» habla de orden en el tiempo: llámame antes de irte.', [9, 10, 11], { 3: 'tiempo' }],
            ['«Or» es o: sirve para escoger entre dos cosas.', [12, 13, 14], { 4: 'escoger' }],
            ['Si cambias una palabra por otra, la oración puede quedar sin sentido.', [1, 4, 7]],
          ], 'So: resultado. Because: causa. Although: lo que no se esperaba. Before: antes. Or: escoger.'),
          margen('Pon la palabra que une cada pareja de ideas.', ['so', 'because', 'although'], [0, 2, 1],
            ['I was thirsty (con sed), ___ I drank water.', 'He passed, ___ he did not study.', 'They are happy ___ they won.'], 'Pregunta si la segunda idea es lo que pasó después, el motivo o algo raro.',
            'Tener sed lleva a tomar agua; pasar sin estudiar sorprende; ganar explica la alegría.')],
        ['Paso a paso: they, them e it',
          mira('Para no repetir, el inglés usa **pronombres**. Primero cuenta: ¿uno o varios?', [['The cats', 'are hungry.'], ['Feed', 'them.'], ['The lamp', 'is new.'], ['Do not break', 'it.']], [
            ['«Them» reemplaza a varios que reciben la acción.', [3]],
            ['«Feed them» es aliméntalos. ¿A quiénes? A los gatos.', [2, 3, 0]],
            ['«It» reemplaza a una sola cosa o a un animal.', [7]],
            ['«Do not break it»: no la rompas. Se habla de la lámpara.', [6, 7, 4]],
            ['«They» también son varios, pero ellos hacen la acción: «They are hungry».', [0, 1]],
            ['Comprueba con el verbo: ¿qué cosa puede recibir esa acción?', [2, 6]],
          ], 'They y them: varios. It: uno. Comprueba que la acción tenga sentido.'),
          toca('«I have a window and two chairs. I carry them.» Toca lo que reemplaza **them**.', [2], ['I', 'a window', 'two chairs'],
            'Esa palabra solo sirve cuando son varios.', '«Them» son las dos sillas.')],
        ['Paso a paso: encontrar el párrafo',
          mira('No hace falta releer todo: el **comienzo** de cada párrafo anuncia su tema.', [['My town is high in the mountains.'], ['Every Sunday there is a market.'], ['In the evening, bands play in the square.'], ['The old church needs new windows.']], [
            ['Pregunta «Where is the town?», ¿dónde queda?: es un lugar, párrafo uno.', [0], { 0: 'lugar' }],
            ['«What can you buy?», ¿qué se puede comprar?: el mercado, párrafo dos.', [1], { 1: 'compras' }],
            ['«Who plays at night?», ¿quién toca de noche?: las bandas, párrafo tres.', [2], { 2: 'música' }],
            ['«What does the church need?», ¿qué necesita la iglesia?: el cuatro.', [3], { 3: 'iglesia' }],
            ['«When» es cuándo: pide un momento o una hora.', [3]],
            ['«What happens?» es ¿qué pasa?: busca el comienzo que cuenta ese hecho.', [0, 1, 2, 3]],
            ['Une una palabra de la pregunta con la misma idea del comienzo.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y busca el comienzo que habla de ese tema.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['When does it close?', 'Where is the school?', 'What do children learn?'], [1, 2, 0],
            ['Our school is next to the river.', 'There, children learn to swim.', 'The doors close at two.'], 'Fíjate en la palabra con que empieza cada pregunta.',
            'El lugar está en el uno, lo que aprenden en el dos y la hora en el tres.')],
        ['Paso a paso: cambiar sin cambiar la idea',
          mira('Para reemplazar una palabra, **pon cada opción** en el hueco y lee la oración entera.', [['The coffee is', 'bitter.'], ['not sweet', 'sweet'], ['Come', 'at once.'], ['immediately', 'tomorrow']], [
            ['Hay que cambiar «bitter», amargo, sin cambiar lo que se cuenta.', [1]],
            ['«Not sweet», no dulce, deja la idea igual.', [2, 1]],
            ['«Sweet», dulce, es lo contrario: se tacha.', [], undefined, [3]],
            ['«At once» es ya mismo, y «immediately» dice lo mismo.', [5, 6]],
            ['«Tomorrow», mañana, cuenta otra cosa: no sirve.', [], undefined, [7]],
            ['La trampa: el contrario cabe en la gramática, pero cambia la idea.', [1, 2]],
          ], 'Prueba cada opción: debe contar lo mismo, no lo contrario.'),
          toca('«The homework is ready.» Toca lo que dice **lo mismo** que «ready».', [0], ['finished', 'empty (vacía)', 'not ready'],
            'Descarta la contraria y la que habla de otra cosa.', '«Ready», listo, aquí cuenta lo mismo que «finished», terminado.')],
        ['Paso a paso: la prueba que desmiente',
          mira('Ante una frase **falsa**, busca en el texto su **tema** y compara los detalles.', [['The museum opens only on weekends.'], ['Children enter for free.'], ['The guides speak slowly.'], ['“It opens every day.”'], ['“Children buy a ticket.”']], [
            ['La primera frase falsa habla de los días en que abre.', [3]],
            ['El texto dice «only on weekends», solo los fines de semana.', [0], { 0: 'prueba' }],
            ['«Only», solamente, desmiente «every day», todos los días.', [0], undefined, [3]],
            ['La otra habla de niños y de boleta, «ticket»: busca «children».', [4, 1]],
            ['«For free» es gratis: entonces no compran boleta.', [1], { 1: 'prueba' }, [4]],
            ['Mira bien palabras como «only», «not», «never» y «free».', [0, 1]],
          ], 'Busca el mismo tema en el texto y mira la palabra que voltea la idea.'),
          toca('Es falso que «The park is empty at night». Toca la oración que lo **desmiente**.', [1], ['The park is next to the church.', 'Many people walk there at night.', 'It has tall trees.'],
            'Busca la oración que habla de la misma hora del día.', 'Si mucha gente camina allí de noche, no está vacío.')],
        ['Errores que quitan puntos con las palabras cortas',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['in Monday', 'on Monday'], ['many rice', 'a lot of rice'], ['because of it rained', 'because it rained'], ['for Monday to Friday', 'from Monday to Friday'], ['Although it rained, but we went.', 'Although it rained, we went.']], [
            ['Los días van con «on»: «on Monday».', [1], undefined, [0]],
            ['El arroz no se cuenta: nada de «many»; sirve «a lot of».', [3], undefined, [2]],
            ['Antes de una oración con verbo va «because», sin «of».', [5], undefined, [4]],
            ['La pareja es «from… to», no «for… to».', [7], undefined, [6]],
            ['Con «although» no se pone además «but»: sobra uno.', [9], undefined, [8]],
            ['Revisa la palabra corta y lo que viene justo después.', [1, 3, 5, 7, 9]],
          ], 'On con días, much o a lot of con lo que se mide, from… to, y nunca although con but.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['I have much books.', 'I have many books.', 'The class is in nine.', 'The class is at nine.'],
            'Revisa si la cosa se cuenta y qué palabra va con una hora.', 'Los libros llevan «many» y las horas llevan «at».')],
      ],
    },
    practica: {
      'Desde cero: la finca de café': ['en-parejas'],
      'Desde cero: lo que se hace en la finca': ['en-arma'],
      'In, on, at': ['en-hueco'],
      'Paso a paso: from, for, during y before': ['en-lee'],
      '¿Se puede contar?': ['en-arma'],
      'Paso a paso: contar o medir': ['en-hueco'],
      'Unir ideas': ['en-hueco'],
      'Paso a paso: resultado, causa o sorpresa': ['en-dialogo'],
      'Paso a paso: they, them e it': ['en-arma'],
      'Paso a paso: encontrar el párrafo': ['en-lee'],
      'Paso a paso: la prueba que desmiente': ['en-dialogo'],
      'Errores que quitan puntos con las palabras cortas': ['en-habla'],
    },
    cierre: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.',
  });

  // ============================================================================================================ 3 · Comparing things
  xpDetalla('icf-en-gramatica-3', {
    antes: [
      ['Desde cero: dos hermanas, dos ciudades',
        mira('Empecemos desde cero con las **cosas** que se comparan en esta lección.', [['sister', 'mother', 'father'], ['city', 'town', 'capital'], ['museum', 'concert', 'traffic'], ['sea', 'fish', 'food'], ['trip', 'month', 'weekend'], ['jacket', 'internet', 'service']], [
          ['«Sister» es hermana, «mother», mamá, y «father», papá.', [0, 1, 2]],
          ['«City» es ciudad, «town», pueblo, y «capital», la ciudad principal del país.', [3, 4, 5]],
          ['«Museum» es museo, «concert», concierto, y «traffic», tráfico.', [6, 7, 8]],
          ['«Sea» es mar, «fish», pescado, y «food», comida.', [9, 10, 11]],
          ['«Trip» es viaje o trayecto, «month», mes, y «weekend», fin de semana.', [12, 13, 14]],
          ['«Jacket» es chaqueta, «internet» es internet, y «service», servicio.', [15, 16, 17]],
        ], 'city ciudad, town pueblo, sea mar, trip trayecto, jacket chaqueta.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['pueblo', 'comida', 'trayecto', 'mar'], [2, 0, 3, 1],
          ['trip', 'town', 'sea', 'food'], 'Piensa cuáles son lugares y cuáles no.',
          'trip trayecto, town pueblo, sea mar y food comida.')],
      ['Desde cero: cómo es cada cosa',
        mira('Los **adjetivos** dicen cómo es algo. Estos son los que vas a comparar.', [['big', 'small', 'tiny'], ['hot', 'cold', 'high'], ['cheap', 'expensive'], ['near', 'far'], ['quiet', 'loud', 'relaxed'], ['lazy', 'tired', 'stubborn'], ['bored', 'exciting', 'terrible']], [
          ['«Big» es grande, «small», pequeño, y «tiny», diminuto.', [0, 1, 2]],
          ['«Hot» es caliente o caluroso, «cold», frío, y «high», alto.', [3, 4, 5]],
          ['«Cheap» es barato y «expensive», caro.', [6, 7]],
          ['«Near» es cerca y «far», lejos.', [8, 9]],
          ['«Quiet» es callado o tranquilo, «loud», ruidoso, y «relaxed», relajado.', [10, 11, 12]],
          ['«Lazy» es perezoso, «tired», cansado, y «stubborn», terco.', [13, 14, 15]],
          ['«Bored» es aburrido, así se siente alguien; «exciting», emocionante; «terrible», espantoso.', [16, 17, 18]],
        ], 'tiny diminuto, high alto, quiet tranquilo, loud ruidoso, stubborn terco.'),
        margen('Pon al margen qué quiere decir cada adjetivo.', ['terco', 'diminuto', 'ruidoso', 'perezoso'], [2, 0, 1, 3],
          ['loud', 'stubborn', 'tiny', 'lazy'], 'Piensa primero cuál habla de tamaño y cuál de sonido.',
          'loud ruidoso, stubborn terco, tiny diminuto y lazy perezoso.')],
      ['Desde cero: lo que hacen y dicen',
        mira('Y los **verbos** y expresiones de la historia de las dos hermanas.', [['grow up', 'visit', 'wear'], ['laugh at', 'leave', 'arrive'], ['argue', 'say', 'think'], ['listen', 'wait', 'spend'], ['on foot', 'close', 'everything'], ['never', 'however', 'on the other hand'], ['I can’t wait', 'earn', 'whole']], [
          ['«Grow up» es criarse, «visit», visitar, y «wear», llevar puesto.', [0, 1, 2]],
          ['«Laugh at» es reírse de, «leave», salir, y «arrive», llegar.', [3, 4, 5]],
          ['«Argue» es discutir, «say», decir (pasado «said»), y «think», creer.', [6, 7, 8]],
          ['«Listen» es escuchar, «wait», esperar, y «spend», pasar un tiempo.', [9, 10, 11]],
          ['«On foot» es a pie, «close», cercano, y «everything», todo.', [12, 13, 14]],
          ['«Never» es nunca; «however», sin embargo; «on the other hand», por otro lado.', [15, 16, 17]],
          ['«I can’t wait» es no veo la hora, «earn», ganar plata, y «whole», entero.', [18, 19, 20]],
        ], 'argue discutir, spend pasar tiempo, on foot a pie, never nunca, however sin embargo.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['discutir', 'salir', 'pasar un tiempo'], [2, 0, 1],
          ['spend', 'argue', 'leave'], 'Recuerda en qué grupo salió cada uno: pelear, irse o quedarse un rato.',
          'spend pasar un tiempo, argue discutir y leave salir.')],
    ],
    luego: {
      'Igual o menos': [
        ['Paso a paso: la misma idea con otras palabras',
          mira('Una comparación se puede decir de **otra forma**. Primero mira quién tiene **más**.', [['My bag is not as heavy as yours.'], ['Your bag is heavier.'], ['My bag is heavier.'], ['huge', '=', 'very big'], ['great', '=', 'very good']], [
            ['Mi bolso no es tan pesado, «heavy», como el tuyo.', [0]],
            ['Entonces el tuyo pesa más: «heavier» cuenta lo mismo.', [1], { 1: 'sirve' }],
            ['La que dice que el mío pesa más lo voltea: se tacha.', [], undefined, [2]],
            ['Una palabra puede valer por dos: «huge» es muy grande.', [3, 4, 5]],
            ['Lo mismo pasa con «great», que es muy bueno.', [6, 7, 8]],
            ['Antes de escoger, di en español quién tiene más y quién menos.', [0, 1]],
          ], 'Dos frases dicen lo mismo si dejan arriba y abajo a las mismas cosas.'),
          toca('Toca la que dice **lo mismo** que «Pablo is not as old as Rita».', [1], ['Pablo is older than Rita.', 'Rita is older than Pablo.', 'They are the same age.'],
            'Primero decide quién tiene menos años.', 'Si Pablo no llega a la edad de Rita, ella es mayor.')],
      ],
      'El más de todos': [
        ['Paso a paso: ¿dos o el primero de todos?',
          mira('Hay dos tareas distintas: **comparar dos** o **escoger el primero** de un grupo.', [['Lima is', 'warmer than', 'Tunja.'], ['This is', 'the cheapest', 'shop.'], ['Eva is', 'as clever as', 'her aunt.'], ['It was', 'the most boring', 'day of my life.']], [
            ['«Than», que, avisa que se comparan dos: Lima es más cálida que Tunja.', [1, 0, 2], { 0: 'dos' }],
            ['«The cheapest», la más barata: se escoge una entre todas las tiendas.', [4, 5], { 1: 'el primero' }],
            ['«As… as», tan como, compara dos: Eva es tan lista, «clever», como su tía.', [7, 8], { 2: 'dos' }],
            ['«The most boring», el más aburrido: es el primero de todos los días.', [10], { 3: 'el primero' }],
            ['«Of my life», de mi vida, confirma que se escoge entre muchos.', [11]],
            ['En inglés: «comparing two» es comparar dos y «the top one», el primero.', [1, 4]],
          ], 'Than y as… as comparan dos; the con -est o the most escoge el primero de un grupo.'),
          margen('Pon al margen qué hace cada frase.', ['comparing two', 'the top one'], [1, 0],
            ['the oldest house in town', 'taller than my dad'], 'Mira las palabras que rodean al adjetivo: ¿cuántos entran en juego?',
            'La casa gana entre todas las del pueblo; la estatura se compara solo con papá.')],
        ['Paso a paso: voltear la comparación',
          mira('Si cambias **quién va primero**, la palabra que compara tiene que **voltearse**.', [['The tower is taller than the church.'], ['The church is shorter than the tower.'], ['My town has fewer parks than Cali.'], ['In my town the number of parks is lower.'], ['This road is better.', 'The other road is worse.']], [
            ['La torre es más alta, «taller», que la iglesia.', [0]],
            ['Visto desde la iglesia, ella es más baja, «shorter».', [1], { 1: 'volteada' }],
            ['«Fewer parks» es menos parques: se cuentan cosas.', [2]],
            ['«The number is lower» dice que la cantidad es menor; «higher», que es mayor.', [3]],
            ['«Better», mejor, y «worse», peor, también son una pareja de contrarios.', [4, 5]],
            ['Si ninguno tiene ventaja se dice «the same», lo mismo.', [0, 1]],
          ], 'Al cambiar el sujeto se usa la palabra contraria; con cantidades, higher o lower.'),
          toca('«A plane (avión) is faster than a boat.» Toca cómo es el **barco** frente al avión.', [1], ['faster', 'slower', 'as fast'],
            'Si el avión gana en velocidad, piensa qué le queda al barco.', 'El barco es «slower», más lento.'),
          margen('En la finca A hay diez perros y en la B, dos. En A hay un gato y en B, nueve. Compara la B.', ['higher', 'lower'], [1, 0],
            ['In B, the number of dogs is ___.', 'In B, the number of cats is ___.'], 'Compara en cada línea la cantidad de B con la de A.',
            'En B hay menos perros, «lower», y más gatos, «higher».')],
        ['Paso a paso: ¿de cuál de las dos habla?',
          mira('Cuando un texto habla de **dos lugares**, cada dato es de uno, del otro o de **both**, los dos.', [['My cousin lives in Tunja and I live in Neiva.'], ['Tunja is higher than my city.'], ['In Neiva, people drink more juice.'], ['Each city has a big park.']], [
            ['Primero mira quién vive dónde: yo, «I», en Neiva; mi primo en Tunja.', [0]],
            ['Para saber cuál es más alta, busca «higher»: habla de Tunja.', [1], { 1: 'Tunja' }],
            ['«My city», mi ciudad, es la de quien escribe: Neiva.', [1, 0]],
            ['Lo de tomar más jugo, «juice», está junto a Neiva.', [2], { 2: 'Neiva' }],
            ['«Each city» es cada ciudad: ese dato vale para las dos, «both».', [3], { 3: 'both' }],
          ], 'Busca la oración del dato y mira a qué lugar pertenece; si vale para ambos, es both.'),
          margen('«Cali is warm (cálida). Pasto is cool (fresca). People in both love music.» ¿De cuál habla?', ['Cali', 'Pasto', 'both'], [1, 2, 0],
            ['It is cooler.', 'People love music.', 'It is warmer.'], 'Vuelve a las tres oraciones y busca cada idea.',
            'Pasto es más fresca, Cali más cálida y la música es de las dos.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de lo escrito o **no aparecer**.', [['Mía never eats meat.'], ['Today her aunt cooked chicken and rice.'], ['Mía had only rice.'], ['“Mía ate rice.”', '“Mía did not eat the chicken.”', '“Mía likes dogs.”']], [
            ['«It says so» es el texto lo dice: que comió arroz está escrito.', [2, 3]],
            ['«You can deduce it» es se deduce: no está igual, pero sale de las pistas.', [4]],
            ['Pistas: nunca come carne, «meat», y el pollo, «chicken», es carne.', [0, 1]],
            ['Además solo comió arroz: entonces no comió pollo.', [2, 4]],
            ['De los perros nadie habla: «it does not say», no lo dice.', [5]],
            ['No inventes: sin una pista en el texto, un dato no vale.', [0, 1, 2]],
          ], 'Escrito: it says so. Sale de pistas: you can deduce it. Sin pistas: it does not say.'),
          margen('«The pool (piscina) opens in June. It is May now.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['The pool is closed now.', 'The water is warm.', 'The pool opens in June.'], 'Compara cada frase con las dos oraciones y piensa en los meses.',
            'Abrir en junio está escrito; estar cerrada en mayo se deduce; del agua no se habla.')],
        ['Paso a paso: quién lo dijo',
          mira('Para saber de quién es una idea, busca el **verbo de decir** y su sujeto.', [['My friend Sol says that I talk a lot.'], ['I think that Sol is very funny.'], ['Our teacher said, “Sit down, please.”'], ['“You talk a lot.”']], [
            ['«Sol says», Sol dice: la idea que sigue es de Sol.', [0], { 0: 'Sol' }],
            ['Dice que yo hablo mucho: en el texto, «I» es quien escribe.', [0]],
            ['Dicho por Sol en voz alta sonaría «You talk a lot», tú hablas mucho.', [3, 0]],
            ['«I think», yo creo: esa idea es de quien escribe.', [1], { 1: 'writer' }],
            ['«Said», dijo, y las comillas muestran las palabras de la profesora.', [2], { 2: 'teacher' }],
            ['En «Sol says that I…», el «you» de Sol se vuelve «I» al contarlo.', [0, 3]],
          ], 'El sujeto de say, said o think es el dueño de la idea; fíjate cómo cambian I y you.'),
          margen('«Rafa says I sing badly (mal). I think Rafa dances well. Dad said, “Eat!”» ¿Quién lo diría?', ['Rafa', 'the writer', 'Dad'], [0, 2, 1],
            ['You sing badly.', 'Eat your food!', 'Rafa dances well.'], 'Busca en el texto el verbo de decir que acompaña cada idea.',
            'La crítica al canto es de Rafa, la orden es de papá y el elogio, de quien escribe.')],
        ['Paso a paso: la oración que dice que no',
          mira('Para mostrar que una frase es **falsa**, halla la oración que habla de lo mismo.', [['The library is the quietest place in town.'], ['My brother goes there twice a week.'], ['“The library is very loud.”'], ['“He goes there once a month.”']], [
            ['La primera falsa dice que la biblioteca es muy ruidosa, «loud».', [2]],
            ['El texto dice que es el lugar más tranquilo, «the quietest».', [0], { 0: 'prueba' }, [2]],
            ['La segunda falsa habla de cada cuánto va: «once a month».', [3]],
            ['«Once» es una vez y «twice», dos veces.', [1, 3]],
            ['«Twice a week», dos veces por semana, la desmiente.', [1], { 1: 'prueba' }, [3]],
            ['Compara adjetivos, números y palabras como «never» o «always», siempre.', [0, 1]],
          ], 'La prueba habla del mismo tema y trae un dato que no puede ser cierto a la vez.'),
          toca('Es falso que «Nora is the youngest in her class». Toca lo que lo **desmiente**.', [1], ['Nora likes her class.', 'Many classmates (compañeros) are younger than Nora.', 'Her class has thirty students.'],
            'Busca la oración que habla de edades.', 'Si muchos son menores que ella, no es la más joven.')],
        ['Errores que quitan puntos al comparar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['more big', 'bigger'], ['the most cheap', 'the cheapest'], ['as taller as', 'as tall as'], ['more good than', 'better than'], ['smaller that mine', 'smaller than mine']], [
            ['«Big» es corta: lleva -er, no «more».', [1], undefined, [0]],
            ['«Cheap» es corta: «the cheapest», sin «most».', [3], undefined, [2]],
            ['Entre «as» y «as» el adjetivo va sin -er.', [5], undefined, [4]],
            ['«Good» cambia entero: «better than».', [7], undefined, [6]],
            ['Después de la comparación va «than», no «that».', [9], undefined, [8]],
            ['Revisa el largo del adjetivo y la palabra que lo acompaña.', [1, 3, 5, 7, 9]],
          ], 'Corta: -er o -est. Nunca dos marcas a la vez. Than, con a: no that.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 2], ['She is more fast than me.', 'She is faster than me.', 'It is the most expensive car.', 'It is the expensivest car.'],
            'Cuenta si cada adjetivo es corto o largo.', '«Fast» es corto y lleva -er; «expensive» es largo y lleva «most».')],
      ],
    },
    practica: {
      'Desde cero: cómo es cada cosa': ['en-parejas'],
      'Más que': ['en-arma', 'en-arma'],
      'Igual o menos': ['en-hueco'],
      'Paso a paso: la misma idea con otras palabras': ['en-lee'],
      'El más de todos': ['en-hueco'],
      'Paso a paso: ¿dos o el primero de todos?': ['en-dialogo'],
      'Paso a paso: voltear la comparación': ['en-arma'],
      'Paso a paso: ¿de cuál de las dos habla?': ['en-lee'],
      'Paso a paso: quién lo dijo': ['en-dialogo'],
      'Paso a paso: la oración que dice que no': ['en-habla'],
      'Errores que quitan puntos al comparar': ['en-hueco'],
    },
    cierre: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.',
  });
}
;
//#archivo js/explora-det-icf-en-inferencia.js
// Lecciones muy detalladas del mundo «icf-en-inferencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-inferencia-1', {
    'Desde cero: qué es inferir': ['en-parejas'],
    'Unir dos datos': ['en-lee', 'en-arma'],
    'Los gestos': ['en-dialogo', 'en-arma'],
    "Must, might, can't": ['en-hueco', 'en-arma'],
    'Más difícil: la inferencia que se pasa': ['en-lee', 'en-hueco'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-inferencia-2', {
    'Desde cero: qué es opinar': ['en-parejas', 'en-dialogo'],
    'Fact or opinion': ['en-arma', 'en-hueco'],
    'Opinion + reason': ['en-arma', 'en-lee'],
    'Agree, disagree, change': ['en-hueco', 'en-arma'],
    'Más difícil: de quién es la opinión': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
;
//#archivo js/explora-det-icf-en-largo.js
// Lecciones muy detalladas del mundo «icf-en-largo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ejercicios de idioma (spec 2026-12-05-ingles-idiomas): `practica` dice qué ejercicio va tras cada capítulo de la explicación
// (xpReparte, js/explora.js); un nombre repetido es el siguiente ejercicio de ese tipo, en el orden de la lección.
{
  const practica = (id, p) => {
    const L = EXPLORA[id];
    if (!L) throw new Error(`practica: ${id} no tiene explicación`);
    for (const t of Object.keys(p)) if (!L.caps.includes(t)) throw new Error(`practica: ${id} no tiene el capítulo «${t}»`);
    L.practica = p;
  };

  practica('icf-en-largo-1', {
    'Desde cero: un texto largo sin miedo': ['en-parejas'],
    'Primero, de qué trata': ['en-lee', 'en-arma'],
    'La misma idea, otras palabras': ['en-hueco', 'en-arma'],
    'Detalle o idea': ['en-dialogo', 'en-lee'],
    'Más difícil: la respuesta en otro párrafo y con otras palabras': ['en-hueco', 'en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });

  practica('icf-en-largo-2', {
    'Desde cero: quién escribe y para quién': ['en-parejas', 'en-lee'],
    '¿Para qué escribe?': ['en-arma', 'en-hueco'],
    'Hecho u opinión': ['en-dialogo', 'en-arma'],
    'Aceptar y limitar': ['en-hueco', 'en-arma'],
    'Más difícil: el tono': ['en-lee'],
    'Así lo pregunta el examen': ['en-lee', 'en-arma'],
    'Ahora sí, un problema': ['en-habla'],
  });
}
