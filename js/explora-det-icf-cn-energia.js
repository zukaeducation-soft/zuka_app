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
        'Dos formas': ['genero-o-cita'],
        'Paso a paso: la cinética, ½ · m · v · v': ['voz-de-la-fuente'],
        'La pista con roce': ['lee-escala'],
        'Doble altura, doble masa: ¿doble rapidez?': ['ajusta-alcance', 'descarta-prueba'],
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
        'No son lo mismo': ['genero-o-cita'],
        'Paso a paso: reconocer el camino': ['pinta-tipos'],
        'Conductores y aislantes': ['balanza-tesis'],
        'Cada vez más despacio': ['lee-escala'],
        'Unos cuestan más': ['dice-deduce'],
        'Más difícil: mezclar cantidades distintas': ['completa-solucion'],
        'Errores sobre el calor': ['caza-error'],
      },
      cierre: 'El calor va de lo caliente a lo frío hasta el equilibrio, por conducción, convección o radiación; un aislante lo frena.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-energia-1', 'icf-cn-energia-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
