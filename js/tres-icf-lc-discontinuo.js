// Maqueta 3D del mundo «Textos discontinuos» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: una infografía armada por piezas, dos barrios de casas para comparar con el total, una escena de cómic con
// su globo y una plaza para el plano, una página de periódico con piezas sueltas y una ciudad con la luz de una foto.
// Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    g.userData.cuerpo = T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-discontinuo'] = {
    titulo: 'Textos por partes en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 3, max: 24 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- infografía de pie: título, tabla, flecha y nota. Cada pieza responde algo distinto.
      const info = nuevo('info');
      T.caja({ t: [7, 4.2, 0.15], c: 'blanco', en: [0, 2.2, -1.6], dentro: info, redondo: 0.03 });
      c.piezas = [
        { n: 'título', hace: 'El título pregunta y dice el tema.', obj: T.caja({ t: [5, 0.6, 0.2], c: 'a', en: [0, 3.7, -1.4], dentro: info, etq: '¿Cuánto duermen los perros?', etqOff: [0, 0, 0.3] }) },
        { n: 'tabla', hace: 'La tabla da las cantidades.', obj: T.grupo({ en: [-1.6, 2.2, -1.45], dentro: info }) },
        { n: 'flecha', hace: 'La flecha une dos cosas: más edad, menos horas de sueño.', obj: T.flecha([0.6, 2.6, -1.4], [2.8, 1.8, -1.4], { c: 'c', r: 0.09, dentro: info }) },
        { n: 'nota', hace: 'La nota dice de dónde salen los datos: perros de ciudad.', obj: T.caja({ t: [5.6, 0.35, 0.2], c: 'gris', en: [0, 0.6, -1.4], dentro: info, etq: 'Nota: se midieron perros que viven en la ciudad.', etqOff: [0, 0, 0.3] }) },
      ];
      [['cachorro', 1.6], ['joven', 1.2], ['adulto', 0.9]].forEach(([t, h], k) => T.caja({ t: [0.7, h, 0.25], c: 'b', en: [-0.9 + k * 0.9, h / 2 - 0.6, 0], dentro: c.piezas[1].obj, etq: t, etqOff: [0, -h / 2 - 0.2, 0.3] }));
      c.tocadas = new Set();
      c.pintaInfo = () => c.piezas.forEach((p, k) => T.brillo(p.obj, c.tocadas.has(k), 'd'));

      // --- dos barrios: casas con y sin agua. A: 6 de 60; B: 4 de 20.
      const bar = nuevo('barrios');
      c.barrios = [
        { n: 'Barrio A', cols: 10, filas: 6, sin: 6, x: -2.4 },
        { n: 'Barrio B', cols: 5, filas: 4, sin: 4, x: 2.8 },
      ].map(b => {
        const g = T.grupo({ en: [b.x, 0, 0], dentro: bar });
        let k = 0;
        for (let f = 0; f < b.filas; f++) for (let i = 0; i < b.cols; i++, k++) {
          T.caja({ t: [0.32, 0.32, 0.32], c: k < b.sin ? 'd' : 'b', en: [(i - (b.cols - 1) / 2) * 0.45, 0.16, (f - (b.filas - 1) / 2) * 0.45 - 0.2], dentro: g, redondo: 0.2 });
        }
        T.etiqueta(`${b.n}: ${b.sin} casas sin agua`, { obj: g, off: [0, 1.6, -1.6], cls: 'eje' });
        return { ...b, g, cuenta: T.etiqueta('', { obj: g, off: [0, 0.9, 1.7], cls: 'num' }) };
      });
      c.bandera = T.grupo({ en: [0.2, 0, 2.4], dentro: bar });
      T.cilindro({ r: 0.04, h: 1.4, c: 'gris', en: [0, 0.7, 0], dentro: c.bandera });
      T.caja({ t: [0.6, 0.38, 0.02], c: 'd', en: [0.3, 1.2, 0], dentro: c.bandera });
      c.donde = 0;   // 0 = en medio; 1 = barrio A; 2 = barrio B
      c.pintaBarrios = () => c.barrios.forEach((b, k) => b.cuenta.texto(c.donde === k + 1 ? `${b.sin} de ${b.filas * b.cols} casas` : ''));

      // --- cómic: un empleado frente a su jefe y el globo del empleado, que cambia de borde.
      const comic = nuevo('comic');
      T.caja({ t: [8.4, 4.6, 0.12], c: 'blanco', en: [0, 2.3, -2.2], dentro: comic, redondo: 0.02, opac: 0.9 });
      c.empleado = persona(T, { en: [-1.4, 0, 0], dentro: comic, c: 'c' });
      c.jefe = persona(T, { en: [1.6, 0, 0], dentro: comic, c: 'n' });
      T.etiqueta('jefe', { obj: c.jefe, off: [0, 2.1, 0], cls: 'eje' });
      T.etiqueta('«¡Claro, jefe, con gusto!» (sonríe)', { obj: c.empleado, off: [0, 2.1, 0.4] });
      c.globo = T.grupo({ en: [-2.6, 3, -0.4], dentro: comic });
      c.formas = [
        T.esfera({ r: 0.9, c: 'blanco', esc: [1.4, 0.8, 0.4], dentro: c.globo }),
        T.grupo({ dentro: c.globo }),
        T.grupo({ dentro: c.globo }),
      ];
      [[-0.6, 0, 0.55], [0.1, 0.25, 0.6], [0.7, 0, 0.5], [0, -0.3, 0.55]].forEach(([x, y, r]) => T.esfera({ r, c: 'blanco', en: [x, y, 0], esc: [1, 1, 0.5], dentro: c.formas[1] }));
      [[0.9, -0.9, 0.18], [1.2, -1.3, 0.11]].forEach(([x, y, r]) => T.esfera({ r, c: 'blanco', en: [x, y, 0], dentro: c.formas[1] }));   // las burbujas del pensamiento
      T.esfera({ r: 0.75, c: 'blanco', esc: [1.3, 0.8, 0.4], dentro: c.formas[2] });
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; T.cono({ r: 0.16, h: 0.5, c: 'blanco', en: [Math.cos(a) * 1.05, Math.sin(a) * 0.7, 0], rot: [0, 0, a - Math.PI / 2], dentro: c.formas[2] }); }
      c.etqGlobo = T.etiqueta('Este jefe me tiene harto.', { obj: c.globo, off: [0, 0, 0.6] });
      c.forma = 0;
      c.FORMA = ['liso: lo dice', 'nube: lo piensa', 'puntas: lo grita'];
      c.pintaComic = () => c.formas.forEach((f, k) => T.ver(f, k === c.forma));

      // --- plaza grande con una muchacha sola; una amiga espera al fondo. La cámara es el plano.
      const plaza = nuevo('plaza');
      T.cilindro({ r: 4.6, h: 0.06, c: 'gris', en: [0, 0.03, 0], dentro: plaza, opac: 0.5 });
      [[-3, -2], [3, -2], [-3, 2], [3, 2]].forEach(([x, z]) => T.caja({ t: [1.2, 0.3, 0.4], c: 'n', en: [x, 0.15, z], dentro: plaza }));
      c.ella = persona(T, { en: [0, 0, 0], dentro: plaza, c: 'gris' });
      c.amiga = persona(T, { en: [3.6, 0, -2.6], dentro: plaza, c: 'gris' });
      c.camPlano = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.8], dentro: plaza });
      c.PLANO = [[0, 15, 15], [0, 7, 9.5], [0, 3.2, 5], [0, 2.2, 2.8]];
      c.plano = 0; c.acompanada = false;
      c.pintaPlaza = () => {
        T.color(c.ella.userData.cuerpo, c.acompanada ? 'c' : 'gris');
        T.color(c.amiga.userData.cuerpo, c.acompanada ? 'd' : 'gris');
        T.anima(c.amiga, { en: c.acompanada ? [0.9, 0, 0.2] : [3.6, 0, -2.6] }, 1200);
      };

      // --- página de periódico: titular, dato, voz y foto sobre lo mismo.
      const pag = nuevo('pagina');
      T.caja({ t: [8.4, 0.08, 5.4], c: 'blanco', en: [0, 0.05, 0], dentro: pag, redondo: 0.02 });
      c.piezasP = [
        { n: 'titular', hace: 'El titular da la noticia.', obj: T.caja({ t: [7, 0.25, 0.8], c: 'a', en: [0, 0.2, -2.1], dentro: pag, etq: 'Abre la biblioteca del barrio', etqOff: [0, 0.35, 0] }) },
        { n: 'dato', hace: 'El dato dice cuánto.', obj: T.caja({ t: [2.4, 0.25, 1.4], c: 'b', en: [-2.6, 0.2, -0.4], dentro: pag, etq: '1 200 libros nuevos', etqOff: [0, 0.35, 0] }) },
        { n: 'voz', hace: 'La voz dice qué significó para alguien.', obj: T.caja({ t: [2.4, 0.25, 1.4], c: 'c', en: [-2.6, 0.2, 1.4], dentro: pag, redondo: 0.5, etq: '«Ahora mi hija lee cada tarde», dice una vecina', etqOff: [0, 0.35, 0] }) },
        { n: 'foto', hace: 'La foto deja ver el lugar.', obj: T.grupo({ en: [1.6, 0.12, 0.6], dentro: pag }) },
      ];
      T.caja({ t: [4, 0.12, 2.8], c: 'n', dentro: c.piezasP[3].obj });
      T.caja({ t: [1.6, 0.9, 1], c: 'b', en: [-0.6, 0.5, 0], dentro: c.piezasP[3].obj });
      T.cono({ r: 1.1, h: 0.6, c: 'a', en: [-0.6, 1.25, 0], rot: [0, Math.PI / 4, 0], dentro: c.piezasP[3].obj });
      T.esfera({ r: 0.45, c: 'c', en: [1.1, 0.6, 0.4], dentro: c.piezasP[3].obj });
      c.pregP = T.etiqueta('¿Qué significó la biblioteca para una vecina?', { en: [0, 2.4, -1.6], cls: 'grande' });
      c.elegidaP = -1;
      c.pintaPag = () => c.piezasP.forEach((p, k) => T.brillo(p.obj, c.elegidaP === k, k === 2 ? 'd' : 'b'));

      // --- ciudad de nueve manzanas: la foto alumbra una sola, un solo día. Cada conclusión pinta lo que afirma.
      const ciudad = nuevo('ciudad');
      c.manzanas = [];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) c.manzanas.push(T.caja({ t: [1.8, 0.5, 1.4], c: 'gris', en: [i * 2.4, 0.25, j * 1.8], dentro: ciudad, redondo: 0.1 }));
      c.dias = [];
      for (let d = 1; d <= 6; d++) c.dias.push(T.caja({ t: [1.8, 0.08, 1.4], c: 'd', en: [0, 0.5 + d * 0.22, 0], dentro: ciudad, opac: 0.7 }));
      T.cono({ r: 1.2, h: 3.4, c: 'oro', en: [0, 2.2, 0], dentro: ciudad, opac: 0.22, sombra: false });
      T.caja({ t: [0.7, 0.5, 0.5], c: 'n', en: [0, 4.1, 0], dentro: ciudad, etq: 'la foto: un domingo, en este barrio', etqOff: [0, 0.6, 0] });
      c.CONCL = [
        'Este domingo, en este barrio, la calle estaba llena.',
        'En toda la ciudad las calles están llenas.',
        'En este barrio la calle está llena siempre.',
      ];
      c.etqConcl = T.etiqueta('', { en: [0, 5.2, -1.4], cls: 'grande' });
      c.mandoC = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 2.8], dentro: ciudad });
      c.concl = 1;
      c.pintaCiudad = () => {
        c.manzanas.forEach((m, k) => T.color(m, c.concl === 1 || k === 4 ? 'd' : 'gris'));
        c.dias.forEach(d => T.ver(d, c.concl === 2));
        c.etqConcl.texto(c.CONCL[c.concl]);
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.pregP.ver(cual === 'pagina'); c.etqConcl.ver(cual === 'ciudad');
      };
      c.vista('info');
      return c;
    },

    actos: {
      'icf-lc-discontinuo-1': {
        2: {
          invita: 'Esta infografía no se lee en fila. Toca cada una de sus cuatro piezas y mira qué responde cada una.',
          pon(T, c) {
            c.vista('info'); c.tocadas = new Set(); c.pintaInfo();
            T.camara([0, 3.4, 9], [0, 2, -1.4], 700);
            c.piezas.forEach((p, k) => T.toca(p.obj, () => { c.tocadas.add(k); c.pintaInfo(); T.dice(p.hace); }));
          },
          meta: {
            cumple: c => c.tocadas.size === 4,
            bien: 'Título, tabla, flecha y nota: cada pieza responde algo distinto. Así sabes dónde buscar cada respuesta.',
            resuelve(c) { c.tocadas = new Set([0, 1, 2, 3]); c.pintaInfo(); },
          },
        },
        6: {
          invita: 'Las casas de color lima no tienen agua. Mira cuántas son y de cuántas casas. Mueve la bandera al barrio donde a una casa le toca peor.',
          pon(T, c) {
            c.vista('barrios'); c.donde = 0; c.pintaBarrios();
            T.camara([0, 8, 7], [0.2, 0, 0], 700);
            T.arrastra(c.bandera, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Bandera en', texto: v => ['en medio', 'Barrio A', 'Barrio B'][v], mapa: v => [0.2, -2.4, 2.8][v], al: v => {
              c.donde = v; c.pintaBarrios();
              if (v === 1) T.dice('Seis parece más, pero son seis de sesenta: una de cada diez.');
            } });
          },
          meta: {
            cumple: c => c.donde === 2,
            bien: 'En A son 6 de 60, una de cada diez. En B son 4 de 20, una de cada cinco: por casa, B está peor. El mismo dato cambia con su total.',
            resuelve(c) { c.donde = 2; c.pintaBarrios(); },
          },
        },
      },
      'icf-lc-discontinuo-2': {
        2: {
          invita: 'El empleado le sonríe al jefe, pero por dentro está harto. Toca su globo para cambiarle el borde hasta que lo que dice quede solo en su cabeza.',
          pon(T, c) {
            c.vista('comic'); c.forma = 0; c.pintaComic();
            T.camara([0, 3.4, 9.5], [0, 2, -0.6], 700);
            T.toca(c.globo, () => { c.forma = (c.forma + 1) % 3; c.pintaComic(); T.dice(`Borde ${c.FORMA[c.forma]}.`); });
          },
          meta: {
            cumple: c => c.forma === 1,
            bien: 'La nube es pensamiento: nadie lo oye. Lo que dice en voz alta y lo que piensa no coinciden, y ahí está el chiste.',
            resuelve(c) { c.forma = 1; c.pintaComic(); },
          },
        },
        4: {
          invita: 'Nadie dice cómo se siente la muchacha. Acerca la cámara con el mando hasta verle la cara y luego toca a la amiga del fondo. Mira qué cambia.',
          pon(T, c) {
            c.vista('plaza'); c.plano = 0; c.acompanada = false; c.pintaPlaza();
            T.camara(c.PLANO[0], [0, 1.2, 0], 700);
            T.arrastra(c.camPlano, { eje: 'z', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Cámara', texto: v => ['muy lejos', 'lejos', 'cerca', 'muy cerca'][v], mapa: v => 2.8 - v * 0.5, al: v => {
              c.plano = v; T.camara(c.PLANO[v], [0, 1.2, 0], 900);
              T.dice(['Diminuta en una plaza enorme: se ve sola.', 'Todavía pequeña entre tanto espacio.', 'Ya se le ve la postura.', 'Tan cerca se ve lo que siente.'][v]);
            } });
            T.toca(c.amiga, () => { c.acompanada = true; c.pintaPlaza(); T.dice('Llega la compañía y aparece el color.'); });
          },
          meta: {
            cumple: c => c.plano === 3 && c.acompanada,
            bien: 'Lejos, se ve sola; cerca, se ve lo que siente; con la amiga llega el color. Nadie dijo «estaba triste»: lo dijo el dibujo.',
            resuelve(c) { c.plano = 3; c.acompanada = true; c.pintaPlaza(); },
          },
        },
      },
      'icf-lc-discontinuo-3': {
        2: {
          invita: 'Esta página mezcla titular, dato, voz y foto sobre lo mismo. Toca la pieza que responde la pregunta de arriba.',
          pon(T, c) {
            c.vista('pagina'); c.elegidaP = -1; c.pintaPag();
            T.camara([0, 8, 6], [0, 0, 0], 700);
            c.piezasP.forEach((p, k) => T.toca(p.obj, () => { c.elegidaP = k; c.pintaPag(); T.dice(k === 2 ? p.hace : `${p.hace} Pero no dice qué significó para alguien.`); }));
          },
          meta: {
            cumple: c => c.elegidaP === 2,
            bien: 'Solo la voz dice qué significó para alguien. El titular da la noticia, el dato dice cuánto y la foto deja ver: cada pieza aporta lo suyo.',
            resuelve(c) { c.elegidaP = 2; c.pintaPag(); },
          },
        },
        8: {
          invita: 'La foto alumbra un barrio, un domingo. Mueve el mando entre las conclusiones: cada una pinta lo que afirma. Deja la que cabe dentro de la luz.',
          pon(T, c) {
            c.vista('ciudad'); c.concl = 1; c.pintaCiudad();
            T.camara([0, 8.5, 8.5], [0, 1, 0], 700);
            T.arrastra(c.mandoC, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Conclusión', texto: v => ['este domingo, aquí', 'toda la ciudad', 'siempre'][v], mapa: v => -1.5 + v * 1.5, al: v => {
              c.concl = v; c.pintaCiudad();
              if (v === 1) T.dice('Salta de un barrio a toda la ciudad: la luz no alcanza.');
              if (v === 2) T.dice('Salta de un día a siempre: la foto es de un solo domingo.');
            } });
          },
          meta: {
            cumple: c => c.concl === 0,
            bien: 'Una foto vale para su momento y su lugar. Lo que salta a toda la ciudad o a siempre dice de más; el pie de foto dice el cuándo y el dónde.',
            resuelve(c) { c.concl = 0; c.pintaCiudad(); },
          },
        },
      },
    },
  };
})();
