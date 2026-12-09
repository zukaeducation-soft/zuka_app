// Maqueta 3D del mundo «Energía y Calor» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa:
// una rampa de 10 m con un carro de 2 kg y tres barras de energía (potencial, cinética y calor, 200 J en total), un vaso de
// agua con sus partículas que se agitan según la temperatura, dos bloques que se juntan y se pasan calor, y una mezcla de
// vasos de agua caliente y fría. Cada acto va antes de un paso de la explicación y muestra un solo montaje.
TRES.escenas['icf-cn-energia'] = {
  titulo: 'Rampa con barras de energía y vasos de agua en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { modo: 'rampa', h: 10, roce: 0, v: 2, Tv: 20, T1: 90, T2: 30, juntos: false, frios: 1 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = g => T.caja({ t: [10.4, 0.3, 5], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- rampa: altura h (0 a 10 m) → y = 0.3·h; la bajada mide 20 m de pista ---
    const rampa = c.rampa = T.grupo();
    mesa(rampa);
    const ang = Math.atan2(3, 3.7);
    T.caja({ t: [4.9, 0.14, 1.2], c: 'n1', en: [-2.35, 1.45, 0], rot: [0, 0, -ang], dentro: rampa, redondo: 0.3 });
    T.caja({ t: [5.2, 0.14, 1.2], c: 'n1', en: [2.0, -0.05, 0], dentro: rampa, redondo: 0.3 });
    T.caja({ t: [0.3, 3, 0.3], c: 'gris', en: [-4.2, 1.5, -0.5], dentro: rampa });
    [0, 5, 10].forEach(h => T.etiqueta(`${h} m`, { obj: ancla(rampa, [-4.7, 0.3 * h, -0.5]), cls: 'num' }));
    c.carro = T.grupo({ dentro: rampa });
    T.caja({ t: [0.8, 0.34, 0.6], c: 'a', en: [0, 0.38, 0], dentro: c.carro, redondo: 0.25 });
    [[-0.25, -0.32], [0.25, -0.32], [-0.25, 0.32], [0.25, 0.32]].forEach(([x, z]) => T.cilindro({ r: 0.13, h: 0.08, c: 'n', en: [x, 0.14, z], rot: [Math.PI / 2, 0, 0], dentro: c.carro }));
    T.etiqueta('2 kg', { obj: c.carro, off: [0, 0.9, 0], cls: 'num' });
    // tres barras: potencial, cinética y calor (1 J = 0.014 de alto); una raya marca el total
    c.barras = ['a', 'b', 'oro'].map((col, k) => T.caja({ t: [0.5, 1, 0.5], c: col, en: [2.6 + k * 0.8, 0.5, -1.8], dentro: rampa, redondo: 0.1 }));
    c.eBar = ['potencial', 'cinética', 'calor'].map((n, k) => { T.etiqueta(n, { obj: ancla(rampa, [2.6 + k * 0.8, -0.1, -1.1]), cls: 'eje' }); return T.etiqueta('', { obj: c.barras[k], off: [0, 0.75, 0], cls: 'num' }); });
    c.raya = T.caja({ t: [2.4, 0.03, 0.04], c: 'blanco', en: [3.4, 2.8, -1.55], dentro: rampa, sombra: false });
    c.eTotal = T.etiqueta('total 200 J', { obj: c.raya, off: [1.6, 0, 0], cls: 'num' });
    c.lee = T.etiqueta('', { obj: ancla(rampa, [0, 4.3, 0]), cls: 'grande' });

    // --- vaso: el agua con sus partículas; se agitan más con más temperatura ---
    const vaso = c.vaso = T.grupo();
    mesa(vaso);
    T.cilindro({ r: 1.3, h: 2.8, c: 'b1', opac: 0.18, en: [-0.8, 1.4, 0], dentro: vaso, sombra: false });
    T.cilindro({ r: 1.25, h: 2.2, c: 'b', opac: 0.22, en: [-0.8, 1.15, 0], dentro: vaso, sombra: false });
    const base = k => [-0.8 + Math.sin(k * 2.39) * 0.9 * ((k % 5) / 5 + 0.15), 0.35 + ((k * 0.618) % 1) * 1.6, Math.cos(k * 2.39) * 0.9 * ((k % 7) / 7 + 0.1)];
    T.particulas(36, { r: 0.08, c: 'b1', brillo: true, dentro: vaso, ini: base, mueve: (q, t, k) => {
      const [x, y, z] = base(k), A = 0.02 + c.Tv / 90 * 0.16, w = 2 + c.Tv / 12;
      q.set(x + Math.sin(t * w + k) * A, y + Math.sin(t * w * 1.3 + k * 2) * A, z + Math.cos(t * w * 0.9 + k) * A);
    } });
    T.cilindro({ r: 0.12, h: 3.2, c: 'blanco', opac: 0.35, en: [1.6, 1.6, 0], dentro: vaso, sombra: false });
    c.colTerm = T.cilindro({ r: 0.08, h: 1, c: 'oro', en: [1.6, 0.5, 0], dentro: vaso });
    c.eTv = T.etiqueta('', { obj: ancla(vaso, [2.5, 1.8, 0]), cls: 'grande' });

    // --- bloques: dos bloques iguales que se juntan y se pasan calor ---
    const blq = c.blq = T.grupo();
    mesa(blq);
    c.b1 = T.caja({ t: [1.4, 1.4, 1.4], c: 'oro', en: [-2.2, 0.7, 0], dentro: blq, redondo: 0.12 });
    c.b2 = T.caja({ t: [1.4, 1.4, 1.4], c: 'b', en: [2.2, 0.7, 0], dentro: blq, redondo: 0.12 });
    c.eB = [T.etiqueta('', { obj: c.b1, off: [0, 1.2, 0], cls: 'grande' }), T.etiqueta('', { obj: c.b2, off: [0, 1.2, 0], cls: 'grande' })];
    c.flCalor = null;

    // --- mezcla: 1 vaso de agua a 70 °C y varios a 10 °C (1 kg cada uno) que caen en una olla ---
    const mez = c.mez = T.grupo();
    mesa(mez);
    T.cilindro({ r: 0.45, h: 1.1, c: 'oro', opac: 0.75, en: [-3.8, 0.55, 0], dentro: mez, etq: '70 °C', etqOff: [0, 0.95, 0] });
    c.frioV = [0, 1, 2, 3].map(k => T.cilindro({ r: 0.45, h: 1.1, c: 'b', opac: 0.75, en: [-2.6 + k * 1.05, 0.55, 0], dentro: mez }));
    T.etiqueta('10 °C cada uno', { obj: ancla(mez, [-1, 1.5, 0]), cls: 'num' });
    c.olla = T.cilindro({ r: 1.1, h: 1.4, c: 'gris', opac: 0.5, en: [3.4, 0.7, 0], dentro: mez });
    c.agua = T.cilindro({ r: 1.02, h: 1, c: 'c', opac: 0.8, en: [3.4, 0.5, 0], dentro: mez });
    c.eMez = T.etiqueta('', { obj: c.olla, off: [0, 1.4, 0], cls: 'grande' });

    // Cuentas de la rampa: arriba hay 2 · 10 · 10 = 200 J; el roce actúa en la parte de pista que ya se bajó.
    c.Ep = () => 20 * c.h;
    c.Q = () => c.roce * (10 - c.h) * 2;
    c.Ec = () => (c.modo === 'plano' ? c.v * c.v : Math.max(0, 200 - c.Ep() - c.Q()));
    c.Tmez = () => (70 + 10 * c.frios) / (1 + c.frios);

    function pinta() {
      // rampa: el carro sobre la rampa (inclinado) o en el plano
      const enPlano = c.modo === 'plano' || c.h === 0;
      if (c.modo === 'rampa') { c.carro.position.set(c.h ? -0.5 - c.h / 10 * 3.7 : 0.4, 0.3 * c.h + 0.08, 0); c.carro.rotation.z = enPlano ? 0 : -ang; }
      const valores = c.modo === 'plano' ? [0, c.Ec(), 0] : [c.Ep(), c.Ec(), c.Q()];
      const esc = c.modo === 'plano' ? 0.04 : 0.014;
      c.barras.forEach((b, k) => { const alto = Math.max(0.02, valores[k] * esc); b.scale.y = alto; b.position.y = alto / 2; c.eBar[k].texto(`${+valores[k].toFixed(1)} J`); });
      T.ver(c.raya, c.modo !== 'plano');
      c.lee.texto(c.modo === 'plano' ? `$v = ${c.v}$ m/s · cinética $= \\tfrac12 \\cdot 2 \\cdot ${c.v} \\cdot ${c.v} = ${c.Ec()}$ J`
        : `altura ${c.h} m · ${c.Ep()} + ${c.Ec()}${c.roce ? ` + ${c.Q()}` : ''} = 200 J`);
      // vaso
      c.colTerm.scale.y = 0.2 + c.Tv / 100 * 2.6; c.colTerm.position.y = 0.1 + c.colTerm.scale.y / 2;
      c.eTv.texto(`${c.Tv} °C`);
      // bloques
      c.eB[0].texto(`${Math.round(c.T1)} °C`); c.eB[1].texto(`${Math.round(c.T2)} °C`);
      // mezcla
      c.frioV.forEach((v, k) => T.ver(v, k < c.frios));
      c.eMez.texto(`$\\dfrac{70 + ${c.frios} \\cdot 10}{${1 + c.frios}} = ${+c.Tmez().toFixed(1)}$ °C`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['rampa', 'vaso', 'blq', 'mez'].forEach(n => T.ver(c[n], n === cual));
    c.junta = () => {
      if (c.juntos) return;
      c.juntos = true;
      T.anima(c.b1, { en: [-0.72, 0.7, 0] }, 900); T.anima(c.b2, { en: [0.72, 0.7, 0] }, 900);
      c.flCalor = T.flecha([-0.6, 1.9, 0], [0.6, 1.9, 0], { c: 'oro', r: 0.08, dentro: c.blq });
      T.dice('Se tocan: el calor empieza a pasar.');
    };

    // Movimiento: el carro rueda por el plano según su rapidez; los bloques juntos se van igualando.
    let antes = 0, x = 0;
    T.cada(t => {
      const dt = Math.min(0.05, t - antes || 0); antes = t;
      if (c.modo === 'plano') { x = (x + dt * c.v * 0.35) % 4.4; c.carro.position.set(-0.3 + x, 0.08, 0); c.carro.rotation.z = 0; }
      if (c.juntos && c.T1 - c.T2 > 0.05) {
        const d = (c.T1 - c.T2) * dt * 0.35;
        c.T1 -= d; c.T2 += d; pinta();
        if (c.T1 - c.T2 <= 0.05) { c.T1 = c.T2 = 60; pinta(); if (c.flCalor) { T.quita(c.flCalor); c.flCalor = null; } T.dice('Las dos a 60 °C: ya no pasa calor.'); }
      }
    });
    pinta();
    return c;
  },
  actos: {
    'icf-cn-energia-1': {
      5: {
        invita: 'El carro de 2 kg está quieto arriba, a 10 m: tiene 200 J. Bájalo con el mando y mira las barras. Déjalo a la altura donde la potencial es 60 J.',
        pon(T, c) {
          c.muestra('rampa'); Object.assign(c, { modo: 'rampa', h: 10, roce: 0 }); c.pinta();
          T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4.7, 3, 0.9] });
          T.arrastra(perilla, { eje: 'y', de: 0, a: 10, paso: 1, valor: 10, nombre: 'Altura del carro', texto: v => `${v} m`, mapa: v => 0.3 * v, al: v => { c.h = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'rampa' && c.h === 3 && !c.roce, bien: 'A 3 m le quedan 60 J de potencial y ya lleva 140 J de cinética: $60 + 140 = 200$. Sin roce, lo que pierde una lo gana la otra.', resuelve(c) { c.h = 3; c.pinta(); } },
      },
      13: {
        invita: 'Ahora el carro ya bajó toda la pista, de 20 m. Sube el roce con el mando y mira la barra del calor: déjala en 40 J.',
        pon(T, c) {
          c.muestra('rampa'); Object.assign(c, { modo: 'rampa', h: 0, roce: 0 }); c.pinta();
          T.camara([1.5, 5, 8.5], [1.5, 1.2, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 1.2] });
          T.arrastra(perilla, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Roce de la pista', texto: v => `${v} N`, mapa: v => v * 0.6, al: v => { c.roce = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'rampa' && c.roce === 2, bien: 'Con 2 N de roce en 20 m, 40 J pasan a calor y llegan 160 J de cinética: $160 + 40 = 200$. Nada desapareció, cambió de forma.', resuelve(c) { c.roce = 2; c.pinta(); } },
      },
      17: {
        invita: 'En el plano, el carro de 2 kg va a 2 m/s. Sube su rapidez al doble con el mando y compara cuánto crece la barra de la cinética.',
        pon(T, c) {
          c.muestra('rampa'); Object.assign(c, { modo: 'plano', v: 2, h: 0, roce: 0 }); c.pinta();
          T.camara([2, 5, 8], [2, 1, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 1.3] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 8, paso: 1, valor: 2, nombre: 'Rapidez', texto: v => `${v} m/s`, mapa: v => (v - 1) * 0.6, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'plano' && c.v === 4, bien: 'De 4 J pasó a 16 J: con el doble de rapidez, cuatro veces la energía, porque la rapidez entra dos veces, al cuadrado.', resuelve(c) { c.v = 4; c.pinta(); } },
      },
    },
    'icf-cn-energia-2': {
      0: {
        invita: 'Este vaso tiene agua a 20 °C y ves sus partículas. Sube la temperatura con el mando hasta 80 °C y mira cómo se mueven.',
        pon(T, c) {
          c.muestra('vaso'); c.Tv = 20; c.pinta();
          T.camara([0, 4.5, 8], [0, 1.4, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [2.4, 0.3, 1.2] });
          T.arrastra(perilla, { eje: 'y', de: 10, a: 90, paso: 10, valor: 20, nombre: 'Temperatura', texto: v => `${v} °C`, mapa: v => 0.2 + v / 100 * 2.6, al: v => { c.Tv = v; c.pinta(); } });
        },
        meta: { cumple: c => c.Tv === 80, bien: 'A 80 °C las partículas se agitan mucho más. Eso mide el termómetro: qué tan agitadas están. El calor es la energía que pasa.', resuelve(c) { c.Tv = 80; c.pinta(); } },
      },
      5: {
        invita: 'Dos bloques iguales, uno a 90 °C y otro a 30 °C. Toca cualquiera para juntarlos y mira hacia dónde va la flecha del calor y dónde se detienen.',
        pon(T, c) {
          c.muestra('blq'); Object.assign(c, { T1: 90, T2: 30, juntos: false });
          if (c.flCalor) { T.quita(c.flCalor); c.flCalor = null; }
          c.b1.position.x = -2.2; c.b2.position.x = 2.2; c.pinta();
          T.camara([0, 5, 8], [0, 1, 0], 700);
          T.toca(c.b1, () => c.junta()); T.toca(c.b2, () => c.junta());
        },
        meta: { cumple: c => c.juntos, bien: 'El calor pasa del bloque caliente al frío hasta que los dos quedan en 60 °C, el punto medio. Ese final es el equilibrio térmico.', resuelve(c) { c.juntos = true; c.T1 = c.T2 = 60; c.pinta(); } },
      },
      21: {
        invita: 'Mezclas 1 kg de agua a 70 °C con agua a 10 °C. Cambia con el mando los kilos de agua fría y busca la mezcla que queda a 25 °C.',
        pon(T, c) {
          c.muestra('mez'); c.frios = 1; c.pinta();
          T.camara([0, 5, 8.5], [0, 0.8, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-2.6, 0.3, 1.3] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Agua fría', texto: v => `${v} kg`, mapa: v => -2.6 + (v - 1) * 1.05, al: v => { c.frios = v; c.pinta(); } });
        },
        meta: { cumple: c => c.frios === 3, bien: '$(70 + 3 \\cdot 10) \\div 4 = 25$ °C. El final no es el promedio simple: queda más cerca de la temperatura de la mayor cantidad.', resuelve(c) { c.frios = 3; c.pinta(); } },
      },
    },
  },
};
