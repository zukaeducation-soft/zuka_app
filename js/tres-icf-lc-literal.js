// Maqueta 3D del mundo «Comprensión literal» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: una hoja con un dedo que señala renglones, la escalera de «lo dice / se deduce / inventado», los hilos de
// las palabras que apuntan hacia atrás y un cambio de vía de tren para los conectores. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });

  TRES.escenas['icf-lc-literal'] = {
    titulo: 'Volver al texto en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- hoja con cuatro renglones y un dedo que los recorre: «¿Qué días abre la feria?»
      const feria = nuevo('feria');
      T.caja({ t: [7.2, 0.08, 4.6], c: 'blanco', en: [0.4, 0.05, 0], dentro: feria, redondo: 0.02 });
      c.renglones = [
        { t: 'La feria del libro llega al parque.', z: -1.5, sirve: false },
        { t: 'Abre los jueves por la tarde.', z: -0.5, sirve: true },
        { t: 'También abre los domingos.', z: 0.5, sirve: true },
        { t: 'La entrada es libre.', z: 1.5, sirve: false },
      ].map(r => ({ ...r, barra: T.caja({ t: [5.6, 0.12, 0.5], c: 'gris', en: [0.8, 0.16, r.z], dentro: feria, redondo: 0.4, etq: r.t, etqOff: [0, 0.35, 0] }) }));
      c.dedo = T.grupo({ en: [-3.4, 0.5, -2.6], dentro: feria });
      T.cilindro({ r: 0.16, h: 1.1, c: 'blanco', en: [0, 0, 0], rot: [0, 0, Math.PI / 2], dentro: c.dedo });
      T.esfera({ r: 0.17, c: 'blanco', en: [0.55, 0, 0], dentro: c.dedo });
      c.pregFeria = T.etiqueta('¿Qué días abre la feria?', { en: [0.4, 2.4, -2.2], cls: 'grande' });
      c.vistos = new Set(); c.en = 0;
      c.pintaFeria = () => c.renglones.forEach((r, k) => {
        const visto = c.vistos.has(k + 1);
        T.color(r.barra, visto ? (r.sirve ? 'd' : 'b') : 'gris'); T.brillo(r.barra, c.en === k + 1, 'b');
      });

      // --- escalera de tres escalones: lo dice (arriba), se deduce (en medio), inventado (abajo).
      const esc = nuevo('escalera');
      c.ESCALON = [{ x: -2.6, y: 0.3, t: 'inventado' }, { x: 0, y: 1.0, t: 'se deduce' }, { x: 2.6, y: 1.7, t: 'lo dice' }];
      c.ESCALON.forEach((e, k) => T.caja({ t: [2.5, e.y, 3.6], c: ['gris', 'b', 'c'][k], en: [e.x, e.y / 2, 0.4], dentro: esc, redondo: 0.06, etq: e.t, etqOff: [0, e.y / 2 + 1.5, -1.6] }));
      T.caja({ t: [6.4, 0.1, 1.1], c: 'blanco', en: [0, 2.8, -2.1], dentro: esc, etq: 'El bus salió a las ocho. Llegó a las once.', etqOff: [0, 0.5, 0] });
      c.afirm = [
        { t: 'duró tres horas', va: 1, z: -0.3 },
        { t: 'iba lleno', va: 0, z: 1.3 },
      ].map(a => ({ ...a, obj: ficha(T, a.t, { en: [2.6, 1.9, a.z], dentro: esc, c: 'd', t: [1.9, 0.3, 0.7] }) }));
      c.pon = [2, 2];
      c.pintaEsc = () => c.afirm.forEach((a, k) => { const e = c.ESCALON[c.pon[k]]; a.obj.position.set(e.x, e.y + 0.2, a.z); });

      // --- hilos hacia atrás: «Ella» y «este» buscan su nombre entre los de antes.
      const hilos = nuevo('hilos');
      c.nombres = [
        { t: 'la jardinera', x: -3.6, z: -1.6 },
        { t: 'el rosal', x: -1.2, z: -1.6 },
        { t: 'las macetas', x: 1.2, z: -1.6 },
      ].map(n => ({ ...n, obj: ficha(T, n.t, { en: [n.x, 0.2, n.z], dentro: hilos, c: 'b', t: [2, 0.35, 0.8] }) }));
      c.apuntan = [
        { t: '«Ella» sabía el secreto', x: -1.8, z: 1.8, buena: 1 },
        { t: '«Este» no aguanta el sol', x: 2.6, z: 1.8, buena: 2 },
      ].map(a => ({ ...a, obj: ficha(T, a.t, { en: [a.x, 0.2, a.z], dentro: hilos, c: 'c', t: [2.6, 0.35, 0.8] }) }));
      c.ref = [0, 0]; c.cuerdas = [null, null];
      c.pintaHilos = () => c.apuntan.forEach((a, k) => {
        if (c.cuerdas[k]) T.quita(c.cuerdas[k]);
        c.cuerdas[k] = null;
        const n = c.nombres[c.ref[k] - 1];
        if (n) c.cuerdas[k] = T.tubo([[a.x, 0.45, a.z], [(a.x + n.x) / 2, 1.5 + k * 0.4, 0.1], [n.x, 0.45, n.z]], { r: 0.05, c: k ? 'a' : 'd', dentro: hilos, tension: 0.5 });
        T.color(a.obj, c.ref[k] === a.buena ? 'd' : 'c');
      });

      // --- cambio de vía: el vagón lleva dos ideas y la aguja elige la estación del conector.
      const via = nuevo('via');
      c.ESTACION = [{ t: 'pero', z: -2 }, { t: 'así que', z: 0 }, { t: 'además', z: 2 }];
      T.linea([[-4.5, 0.08, 0], [-1.5, 0.08, 0]], { r: 0.05, c: 'gris', dentro: via });
      c.ESTACION.forEach(e => {
        T.tubo([[-1.5, 0.08, 0], [0.5, 0.08, e.z * 0.6], [3, 0.08, e.z]], { r: 0.05, c: 'gris', dentro: via, tension: 0.4 });
        T.caja({ t: [1.4, 0.9, 1.1], c: 'a', en: [4, 0.45, e.z], dentro: via, etq: e.t, etqOff: [0, 0.8, 0] });
      });
      c.vagon = T.caja({ t: [1.3, 0.55, 0.8], c: 'c', en: [-4, 0.35, 0], dentro: via, redondo: 0.2 });
      c.ideasVia = T.etiqueta('', { obj: c.vagon, off: [0, 0.9, 0], cls: 'grande' });
      c.aguja = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.4, 0], dentro: via });
      c.ramal = -1; c.buenaVia = 0;
      c.pintaVia = () => {
        const e = c.ESTACION[c.ramal];
        T.anima(c.vagon, { en: e ? [2.6, 0.35, e.z] : [-4, 0.35, 0] }, 900);
        T.color(c.vagon, c.ramal === c.buenaVia ? 'd' : 'c');
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.pregFeria.ver(cual === 'feria');
      };
      c.vista('feria');
      return c;
    },

    actos: {
      'icf-lc-literal-1': {
        8: {
          invita: 'Te preguntan qué días abre la feria. No respondas de memoria: mueve el dedo por los renglones y señala todos los que responden.',
          pon(T, c) {
            c.vista('feria'); c.vistos = new Set(); c.en = 0; c.pintaFeria();
            T.camara([0, 8, 5.5], [0.4, 0, 0], 700);
            T.arrastra(c.dedo, { eje: 'z', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Dedo en el renglón', texto: v => (v ? `renglón ${v}` : 'arriba'), mapa: v => (v ? c.renglones[v - 1].z : -2.6), al: v => {
              c.en = v; if (v) c.vistos.add(v); c.pintaFeria();
              if (v && c.renglones[v - 1].sirve) T.dice(c.vistos.has(2) && c.vistos.has(3) ? 'Con los dos renglones la respuesta está completa.' : 'Este responde. ¿Es el único?');
            } });
          },
          meta: {
            cumple: c => c.vistos.has(2) && c.vistos.has(3),
            bien: 'De memoria habrías dicho «los jueves», pero el texto agrega los domingos. La respuesta se señala con el dedo, no se recuerda.',
            resuelve(c) { c.vistos = new Set([2, 3]); c.en = 3; c.pintaFeria(); },
          },
        },
        18: {
          invita: 'Arriba está lo que sabemos del bus. Lleva cada afirmación al escalón que le toca: ¿está escrita, sale de juntar lo escrito o no sale de ninguna parte?',
          pon(T, c) {
            c.vista('escalera'); c.pon = [2, 2]; c.pintaEsc();
            T.camara([0, 6, 9.5], [0, 1.2, 0], 700);
            c.afirm.forEach((a, k) => T.arrastra(a.obj, { eje: 'x', de: 0, a: 2, paso: 1, valor: 2, nombre: `«${a.t}»`, texto: v => c.ESCALON[v].t, mapa: v => c.ESCALON[v].x, al: v => {
              c.pon[k] = v; a.obj.position.y = c.ESCALON[v].y + 0.2;
              if (v === 2) T.dice(`¿Dónde dice el texto «${a.t}»? Busca la oración que puedas señalar.`);
            } }));
          },
          meta: {
            cumple: c => c.afirm.every((a, k) => c.pon[k] === a.va),
            bien: 'De las ocho a las once hay tres horas: no está escrito, pero sale de juntar las dos horas. Que iba lleno no sale de ninguna parte: es inventado.',
            resuelve(c) { c.pon = c.afirm.map(a => a.va); c.pintaEsc(); },
          },
        },
      },
      'icf-lc-literal-2': {
        8: {
          invita: '«Ella» y «este» apuntan a algo dicho antes. Mueve cada hilo hacia atrás hasta el nombre que concuerda y que puede hacer lo que se dice.',
          pon(T, c) {
            c.vista('hilos'); c.ref = [0, 0]; c.pintaHilos();
            T.camara([0, 7, 8.5], [0, 0.4, 0], 700);
            c.apuntan.forEach((a, k) => {
              const mano = T.esfera({ r: 0.2, c: 'blanco', en: [a.x, 0.7, a.z + 0.8] });
              T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: `${k ? '«Este»' : '«Ella»'} apunta a`, texto: v => (v ? c.nombres[v - 1].t : 'nada'), mapa: v => (v ? c.nombres[v - 1].x : a.x), al: v => {
                c.ref[k] = v; c.pintaHilos();
                if (v === 3) T.dice('«Las macetas» son varias: no concuerda en número.');
                else if (v && v !== a.buena) T.dice(k ? '«La jardinera» es femenina: «este» pide algo masculino.' : '«El rosal» es masculino: «ella» pide algo femenino.');
              } });
            });
          },
          meta: {
            cumple: c => c.apuntan.every((a, k) => c.ref[k] === a.buena),
            bien: '«Ella» es la jardinera: femenina, una y puede saber algo. «Este» es el rosal: masculino, uno y es una planta. Género, número y sentido.',
            resuelve(c) { c.ref = c.apuntan.map(a => a.buena); c.pintaHilos(); },
          },
        },
        14: {
          invita: 'El vagón lleva «entrenó mucho» y «llegó de último». Antes de pensar en palabras: ¿chocan, una resulta de la otra o se suman? Mueve la aguja a esa estación.',
          pon(T, c) {
            c.vista('via'); c.ramal = -1; c.buenaVia = 0; c.ideasVia.texto('entrenó mucho · llegó de último'); c.pintaVia();
            T.camara([0, 7, 8], [0, 0.4, 0], 700);
            T.arrastra(c.aguja, { eje: 'z', de: -1, a: 2, paso: 1, valor: -1, nombre: 'Aguja hacia', texto: v => (v < 0 ? 'ninguna' : c.ESTACION[v].t), mapa: v => (v < 0 ? 0 : c.ESTACION[v].z * 0.4), al: v => {
              c.ramal = v; c.pintaVia();
              if (v === 1) T.dice('«Así que» trae un resultado. ¿Llegar de último resulta de entrenar mucho?');
              if (v === 2) T.dice('«Además» suma algo del mismo lado. ¿Estas dos ideas van al mismo lado?');
            } });
          },
          meta: {
            cumple: c => c.ramal === c.buenaVia,
            bien: 'Entrenar mucho y llegar de último chocan: se esperaba otra cosa. Va una palabra que opone, como «pero» o «sin embargo».',
            resuelve(c) { c.ramal = c.buenaVia; c.pintaVia(); },
          },
        },
      },
    },
  };
})();
