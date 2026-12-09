// Maqueta 3D del mundo «Participación y control» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: una plaza con urna, treinta vecinos (cada uno vale mil inscritos) y la alcaldía. Lección 2: la obra de un puente
// con su dinero, el funcionario y las entidades que lo vigilan. Lección 3: la pirámide de las normas, tres caminos para
// reformar la Constitución y la escalera de los debates. Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  // Un edificio con columnas y techo.
  const edificio = (T, en, col, dentro) => {
    const g = T.grupo({ en, dentro });
    T.caja({ t: [1.6, 0.2, 1], c: col, en: [0, 0.1, 0], dentro: g });
    [-0.5, 0, 0.5].forEach(x => T.cilindro({ r: 0.09, h: 0.8, c: 'blanco', en: [x, 0.6, 0], dentro: g }));
    T.cono({ r: 0.95, h: 0.45, c: col, en: [0, 1.22, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-participacion'] = {
    titulo: 'Participar y vigilar en 3D: arrastra para girar, toca la urna y las entidades y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { modos: {}, meses: 0, votantes: 0, ent: {}, probadas: {}, sanciones: {}, cayo: false, pisos: {}, caminos: {}, debates: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- plaza: treinta vecinos en filas, la urna y la alcaldía ---
      const plaza = c.plaza = T.grupo();
      c.vecinos = [];
      for (let f = 0; f < 3; f++) for (let k = 0; k < 10; k++) c.vecinos.push(persona(T, [-4.2 + k * 0.62, 0, 0.6 + f * 0.7], 'n1', plaza));
      c.urna = T.caja({ t: [0.9, 0.9, 0.9], c: 'a1', en: [2.8, 0.45, -1.4], dentro: plaza, redondo: 0.2 });
      T.caja({ t: [0.45, 0.05, 0.08], c: 'n', en: [0, 0.46, 0], dentro: c.urna, sombra: false });
      T.etiqueta('urna', { obj: c.urna, off: [0, 0.85, 0] });
      c.alcaldia = edificio(T, [-1.8, 0, -1.5], 'n1', plaza);
      T.etiqueta('alcaldía', { obj: c.alcaldia, off: [0, 1.9, 0] });

      // --- obra: un puente a medio hacer sobre un río ---
      const obra = c.obra = T.grupo();
      T.tubo([[-1.2, 0.05, -2.6], [-0.6, 0.05, 0], [-1.1, 0.05, 2.6]], { r: 0.35, c: 'b', dentro: obra });
      T.caja({ t: [1.4, 0.4, 1], c: 'gris', en: [-2.4, 0.2, -0.2], dentro: obra });
      T.caja({ t: [1.4, 0.4, 1], c: 'gris', en: [1.2, 0.2, -0.2], dentro: obra });
      T.caja({ t: [1.6, 0.15, 0.9], c: 'gris', en: [-1.6, 0.48, -0.2], rot: [0, 0, 0.12], dentro: obra });
      c.monedas = T.grupo({ en: [3, 0, -1.5], dentro: obra });
      for (let k = 0; k < 4; k++) T.cilindro({ r: 0.32, h: 0.1, c: 'd', en: [0, 0.06 + k * 0.11, 0], dentro: c.monedas });
      c.func = persona(T, [3, 0, 0], 'a', obra);
      c.candado = T.grupo({ en: [3, 0, 1.5], dentro: obra });
      T.caja({ t: [0.6, 0.5, 0.25], c: 'n1', en: [0, 0.25, 0], dentro: c.candado });
      T.toro({ r: 0.2, grosor: 0.06, c: 'gris', en: [0, 0.55, 0], dentro: c.candado });
      T.etiqueta('dinero', { obj: c.monedas, off: [0.8, 0.4, 0] });
      T.etiqueta('conducta', { obj: c.func, off: [0.9, 0.6, 0] });
      T.etiqueta('delito', { obj: c.candado, off: [0.9, 0.4, 0] });

      c.muestra = cual => { T.ver(plaza, cual === 'plaza'); T.ver(obra, cual === 'obra'); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-participacion-1': {
        0: {
          invita: 'Toca la urna dos veces: una para elegir a una persona y otra para votar el asunto mismo. Compara quién decide al final en cada caso.',
          pon(T, c) {
            c.muestra('plaza'); c.modos = {};
            c.vecinos.forEach(v => T.color(v, 'n1')); T.color(c.urna, 'a1');
            const elegida = persona(T, [2.8, 0, 0.2], 'd');
            T.ver(elegida, false);
            const letrero = T.caja({ t: [2.4, 0.9, 0.12], c: 'blanco', en: [2.8, 2.1, -1.4], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: letrero, off: [0, 0, 0.2], cls: 'grande' });
            T.ver(letrero, false);
            let vez = 0;
            T.toca(c.urna, () => {
              vez++;
              c.vecinos.forEach((v, k) => T.anima(v, { en: [v.position.x, 0.25, v.position.z] }, 200 + k * 10).then?.(() => T.anima(v, { en: [v.position.x, 0, v.position.z] }, 300)));
              if (vez % 2) {
                c.modos.rep = true; T.ver(letrero, false); T.ver(elegida, true); elegida.position.set(2.8, 0, 0.2);
                T.anima(elegida, { en: [-1.8, 0.2, -0.6] }, 1200);
                T.dice('Votaron por una persona: ella entra a la alcaldía y desde ahí decide por todos.');
              } else {
                c.modos.dir = true; T.ver(elegida, false); T.ver(letrero, true);
                lee.texto('¿Se hace el parque? · Sí gana');
                T.dice('Votaron el asunto mismo: la gente decidió el parque, sin intermediario.');
              }
            });
            T.camara([1, 6.5, 8], [0.5, 0.6, -0.2], 700);
          },
          meta: { cumple: c => !!(c.modos.rep && c.modos.dir), bien: 'Si eliges a quien decide por ti, es democracia representativa; si la gente vota el asunto mismo, es participación directa. La Constitución combina las dos.', resuelve(c) { c.modos = { rep: true, dir: true }; } },
        },
        6: {
          invita: 'Hay descontento con la alcaldesa. Arrastra el mando del tiempo desde el día en que llegó al cargo y busca desde cuándo se abre la puerta para revocarla.',
          pon(T, c) {
            c.muestra('plaza'); c.meses = 3;
            c.vecinos.forEach(v => T.color(v, 'n1')); T.color(c.urna, 'a1');
            const puerta = T.caja({ t: [0.7, 0.9, 0.1], c: 'n', en: [-1.8, 0.65, -0.95], redondo: 0.1 });
            const alc = persona(T, [-0.6, 0, -1.2], 'd');
            T.etiqueta('alcaldesa', { obj: alc, off: [0, 1.2, 0] });
            const reloj = T.cilindro({ r: 0.5, h: 0.12, c: 'blanco', en: [3, 0.1, 2.7] });
            const lee = T.etiqueta('', { en: [0, 3, -1], cls: 'grande' });
            c.pintaL = () => {
              const abre = c.meses >= 12;
              T.anima(puerta, { rot: [0, abre ? -1.3 : 0, 0], en: [abre ? -2.1 : -1.8, 0.65, abre ? -0.7 : -0.95] }, 400);
              T.color(puerta, abre ? 'ok' : 'n');
              lee.texto(`${c.meses} meses en el cargo · ${abre ? 'ya se puede pedir la revocatoria' : 'todavía no se puede revocar'}`);
            };
            T.camara([-0.5, 5.5, 7], [-1, 0.6, -0.6], 700);
            T.arrastra(reloj, { eje: 'x', de: 0, a: 24, paso: 1, valor: 3, nombre: 'Meses en el cargo', texto: v => `${v} meses`, mapa: v => -3 + v * 0.3, al: v => { c.meses = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.meses >= 12, bien: 'La revocatoria del mandato solo es para alcaldes y gobernadores, y después de un año en el cargo. Al presidente y a los congresistas no se les revoca.', resuelve(c) { c.meses = 12; c.pintaL?.(); } },
        },
        8: {
          invita: 'Aquí hay 30 000 inscritos (cada vecino vale mil) y el Sí gana de lejos. Arrastra el mando de votantes y busca desde cuántos la consulta obliga.',
          pon(T, c) {
            c.muestra('plaza'); c.votantes = 8;
            const raya = T.caja({ t: [0.06, 0.04, 2.3], c: 'blanco', en: [-4.2 + 9.5 * 0.62, 0.03, 1.3], sombra: false });
            T.etiqueta('un tercio', { obj: raya, off: [0, 0.2, 1.4], cls: 'num' });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4.2, 0.2, 2.6] });
            const lee = T.etiqueta('', { en: [0, 3, -0.6], cls: 'grande' });
            c.pintaL = () => {
              c.vecinos.forEach((v, k) => T.color(v, k < c.votantes ? 'b' : 'n1'));
              const ok = c.votantes >= 10;
              lee.texto(`votaron ${c.votantes} 000 de 30 000 · el Sí saca 9 de cada 10 · ${ok ? 'la consulta obliga' : 'no llega al mínimo'}`);
              T.color(c.urna, ok ? 'ok' : 'a1');
            };
            T.camara([0, 6.5, 8], [0, 0.4, 0.6], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 30, paso: 1, valor: 8, nombre: 'Votantes (miles)', texto: v => `${v} 000`, mapa: v => -4.4 + v * 0.3, al: v => { c.votantes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.votantes >= 10, bien: 'Un tercio de 30 000 son 10 000. Con menos votantes, aunque el Sí arrase, la consulta no obliga: ganar no basta, también tiene que votar bastante gente.', resuelve(c) { c.votantes = 10; c.pintaL?.(); } },
        },
      },
      'icf-sc-participacion-2': {
        2: {
          invita: 'En la obra del puente se perdió dinero. Toca cada entidad y mira a qué parte de la falta se acerca: el dinero, la conducta o el delito.',
          pon(T, c) {
            c.muestra('obra'); c.ent = {};
            const ents = [['Contraloría', c.monedas, 'dinero: ¿qué pasó con la plata pública?'], ['Procuraduría', c.func, 'conducta: ¿el funcionario cumplió su deber?'], ['Fiscalía', c.candado, 'delito: ¿alguien cometió un delito?']];
            ents.forEach(([n, blanco, que], k) => {
              const lupa = T.grupo({ en: [-4.3, 0, -1.6 + k * 1.6] });
              T.toro({ r: 0.32, grosor: 0.07, c: ['a', 'c', 'b'][k], en: [0, 0.9, 0], dentro: lupa });
              T.cilindro({ r: 0.05, h: 0.6, c: 'gris', en: [0, 0.35, 0], dentro: lupa });
              T.etiqueta(n, { obj: lupa, off: [0, 1.5, 0] });
              T.toca(lupa, () => {
                c.ent[k] = true;
                T.anima(lupa, { en: [blanco.position.x - 0.9, 0, blanco.position.z] }, 900, { resorte: true });
                T.dice(`${n} pregunta por el ${que}`);
              });
            });
            T.camara([0, 6.5, 8], [0.5, 0.4, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.ent).length === 3, bien: 'La Contraloría pregunta por el dinero, la Procuraduría por la conducta del funcionario y la Fiscalía por el delito. Una respuesta no reemplaza a las otras.', resuelve(c) { c.ent = { 0: true, 1: true, 2: true }; } },
        },
        6: {
          invita: 'Unos vecinos arman una veeduría para mirar la obra. Toca cada herramienta de su mesa y descubre cuál no les pertenece.',
          pon(T, c) {
            c.muestra('obra'); c.probadas = {};
            const vec = [-4, -3.4, -4.4].map((x, k) => persona(T, [x, 0, 1.4 + k * 0.5], 'b'));
            T.etiqueta('veeduría ciudadana', { obj: vec[0], off: [0, 1.3, 0] });
            T.caja({ t: [3.4, 0.5, 1], c: 'n1', en: [-2.6, 0.25, -1.6] });
            const hs = [['pedir información', T.caja({ t: [0.5, 0.06, 0.7], c: 'blanco', en: [-3.8, 0.55, -1.6] }), true],
              ['mirar y comparar', T.toro({ r: 0.2, grosor: 0.05, c: 'c', en: [-3, 0.75, -1.6] }), true],
              ['denunciar', T.cono({ r: 0.22, h: 0.5, c: 'a', en: [-2.2, 0.75, -1.6], rot: [0, 0, Math.PI / 2] }), true],
              ['multar', T.caja({ t: [0.5, 0.22, 0.22], c: 'gris', en: [-1.4, 0.65, -1.6] }), false]];
            hs.forEach(([n, obj, si]) => {
              const e = T.etiqueta('?', { obj, off: [0, 0.55, 0] });
              T.toca(obj, () => {
                c.probadas[n] = true; e.texto(n); T.color(obj, si ? 'ok' : 'bad');
                T.dice(si ? `${n[0].toUpperCase()}${n.slice(1)}: sí puede hacerlo la veeduría.` : 'Multar no: sancionar le toca al Estado, no a los vecinos.');
              });
            });
            T.camara([-1.5, 5.5, 7], [-2, 0.5, -0.6], 700);
          },
          meta: { cumple: c => Object.keys(c.probadas).length === 4, bien: 'La veeduría pide información, mira y denuncia: es control social. Multar o sancionar es del Estado.', resuelve(c) { c.probadas = { a: 1, b: 1, c: 1, d: 1 }; } },
        },
        8: {
          invita: 'La veeduría denunció al funcionario. Toca las tres entidades, una por una, y mira si la sanción de una borra la de las otras.',
          pon(T, c) {
            c.muestra('obra'); c.sanciones = {};
            const ss = [['Procuraduría', 'disciplinaria: puede destituirlo', 'c'], ['Fiscalía', 'penal: persigue el delito', 'b'], ['Contraloría', 'fiscal: recuperar el dinero', 'a']];
            ss.forEach(([n, que, col], k) => {
              const b = T.caja({ t: [1.2, 0.6, 0.6], c: col, en: [-3.6 + k * 1.5, 0.3, 1.8], redondo: 0.2 });
              T.etiqueta(n, { obj: b, off: [0, 0.65, 0] });
              T.toca(b, () => {
                if (c.sanciones[k]) return; c.sanciones[k] = true;
                const n2 = Object.keys(c.sanciones).length;
                const ficha = T.caja({ t: [1.1, 0.25, 0.7], c: col, en: [3, 2.5, 0], redondo: 0.3 });
                T.anima(ficha, { en: [3, 0.75 + (n2 - 1) * 0.28 + 0.6, 0] }, 700, { resorte: true });
                T.dice(`Sanción ${que}. Las otras siguen en pie.`);
              });
            });
            T.camara([0, 5.5, 8], [0.5, 0.6, 0.4], 700);
          },
          meta: { cumple: c => Object.keys(c.sanciones).length === 3, bien: 'Una sola falta puede traer las tres: disciplinaria, penal y fiscal. Cada una responde una pregunta distinta y ninguna impide las otras.', resuelve(c) { c.sanciones = { 0: true, 1: true, 2: true }; } },
        },
      },
      'icf-sc-participacion-3': {
        2: {
          invita: 'Esta pirámide ordena las normas. Toca cada piso para ver cuál es, y luego toca la ficha suelta, que contradice al piso de arriba, para intentar encajarla.',
          pon(T, c) {
            c.muestra('nada'); c.pisos = {}; c.cayo = false;
            const nombres = ['reglamento del colegio', 'acuerdo del concejo', 'ley del Congreso', 'Constitución'];
            nombres.forEach((n, k) => {
              const w = 5.2 - k * 1.2, p = T.caja({ t: [w, 0.55, 2.4 - k * 0.4], c: ['n1', 'b', 'a', 'c'][k], en: [-1, 0.28 + k * 0.58, -0.4], redondo: 0.15 });
              const e = T.etiqueta('?', { obj: p, off: [0, 0, 1.4 - k * 0.2] });
              T.toca(p, () => { c.pisos[k] = true; e.texto(n); T.anima(p, { esc: 1.04 }, 250, { resorte: true }); });
            });
            const ficha = T.caja({ t: [1.4, 0.4, 0.8], c: 'gris', en: [3.4, 0.2, 1.2], redondo: 0.2 });
            T.etiqueta('acuerdo que contradice la Constitución', { obj: ficha, off: [0, 0.6, 0] });
            T.toca(ficha, () => {
              c.cayo = true; T.color(ficha, 'bad');
              T.anima(ficha, { en: [0.8, 1.6, -0.4] }, 600).then?.(() => T.anima(ficha, { en: [3.4, 0.2, 1.6], rot: [0, 0, 1.2] }, 700));
              T.dice('No encaja: una norma de abajo que contradice a la Constitución no vale.');
            });
            T.camara([1.5, 5, 8], [0, 1.1, -0.2], 700);
          },
          meta: { cumple: c => Object.keys(c.pisos).length === 4 && c.cayo, bien: 'Arriba está la Constitución, y debajo las leyes, los acuerdos y los reglamentos. Ninguna norma de abajo puede contradecir a la de arriba.', resuelve(c) { c.pisos = { 0: 1, 1: 1, 2: 1, 3: 1 }; c.cayo = true; } },
        },
        4: {
          invita: 'Tres caminos llevan hasta la Constitución. Toca la puerta de cada camino para ver quién la abre.',
          pon(T, c) {
            c.muestra('nada'); c.caminos = {};
            const libro = T.caja({ t: [1.4, 0.3, 1], c: 'c', en: [0, 0.5, -1.8], redondo: 0.2 });
            T.etiqueta('Constitución', { obj: libro, off: [0, 0.5, 0] });
            const quien = ['el Congreso, con un acto legislativo', 'el pueblo, votando un referendo', 'una asamblea constituyente elegida para eso'];
            [-3, 0, 3].forEach((x, k) => {
              T.linea([[x, 0.03, 2], [x * 0.3, 0.03, -1.4]], { r: 0.12, c: 'n1' });
              const puerta = T.caja({ t: [0.9, 1.3, 0.15], c: ['a', 'b', 'd'][k], en: [x, 0.65, 2], redondo: 0.1 });
              const e = T.etiqueta(['camino 1', 'camino 2', 'camino 3'][k], { obj: puerta, off: [0, 1, 0] });
              T.toca(puerta, () => {
                c.caminos[k] = true; e.texto(quien[k]);
                T.anima(puerta, { rot: [0, -1.3, 0] }, 500);
                if (k === 0) edificio(T, [x, 0, 2.9], 'a');
                if (k === 1) T.caja({ t: [0.6, 0.6, 0.6], c: 'b', en: [x, 0.3, 2.9], redondo: 0.2 });
                if (k === 2) [-0.5, 0, 0.5].forEach(d => persona(T, [x + d, 0, 2.9], 'd'));
              });
            });
            T.camara([0, 6, 8.5], [0, 0.6, 0.3], 700);
          },
          meta: { cumple: c => Object.keys(c.caminos).length === 3, bien: 'La Constitución se reforma con un acto legislativo del Congreso, con un referendo del pueblo o con una asamblea constituyente.', resuelve(c) { c.caminos = { 0: 1, 1: 1, 2: 1 }; } },
        },
        8: {
          invita: 'Una reforma por el Congreso empieza abajo. Arrastra la ficha escalón por escalón, cuenta cuántos debates necesita y mira qué pasa al llegar arriba.',
          pon(T, c) {
            c.muestra('nada'); c.debates = 0;
            const X = k => -4 + k * 0.85, Y = k => 0.15 + k * 0.28;
            for (let k = 1; k <= 8; k++) T.caja({ t: [0.85, Y(k), 1.6], c: k <= 4 ? 'a' : 'b', en: [X(k), Y(k) / 2, 0], redondo: 0.1 });
            T.etiqueta('primer periodo', { en: [X(2.5), 0.2, 1.2], cls: 'num' });
            T.etiqueta('segundo periodo', { en: [X(6.5), 0.2, 1.2], cls: 'num' });
            const corte = edificio(T, [3.6, 0, -0.6], 'c');
            T.etiqueta('Corte Constitucional', { obj: corte, off: [0, 1.9, 0] });
            const ficha = T.caja({ t: [0.5, 0.3, 0.5], c: 'd', en: [X(0), 0.15, 0], redondo: 0.3 });
            const lee = T.etiqueta('', { en: [0, 3.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              ficha.position.y = (c.debates ? Y(c.debates) : 0) + 0.15;
              T.brillo(corte, c.debates === 8, 'blanco');
              lee.texto(c.debates === 8 ? '8 debates · ahora la Corte revisa que el camino se respetó' : `${c.debates} debates aprobados`);
            };
            T.camara([0, 4.5, 8.5], [0, 1, 0], 700);
            T.arrastra(ficha, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Debates', texto: v => `${v}`, mapa: X, al: v => { c.debates = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.debates === 8, bien: 'Ocho debates en dos periodos, para que haya tiempo de pensarlo; después, la Corte revisa que el camino se haya respetado.', resuelve(c) { c.debates = 8; c.pintaL?.(); } },
        },
      },
    },
  };
})();
