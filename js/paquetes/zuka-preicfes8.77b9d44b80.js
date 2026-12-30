// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tres-icf-sc-ciudadania.js
// Maqueta 3D del mundo «Ciudadanía» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: bandejas de derecho, deber y favor, una balanza de derechos y deberes y dos casas para ver el límite de una
// libertad. Lección 2: tres pisos del Estado (Nación, departamento, municipio) y las torres de las altas cortes.
// Lección 3: un tablero del país con sus grupos étnicos, sus lenguas y una obra que debe consultar antes de entrar.
// Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  const casita = (T, en, c, techo, dentro) => {
    const g = T.grupo({ en, dentro });
    T.caja({ t: [0.6, 0.45, 0.6], c, en: [0, 0.23, 0], dentro: g, redondo: 0.1 });
    T.cono({ r: 0.5, h: 0.4, c: techo, en: [0, 0.65, 0], dentro: g });
    return g;
  };
  // Fichas que se pasan de un lugar a otro con cada toque; `lugares` son posiciones [x, y, z].
  const fichasQueRotan = (T, c, fichas, lugares, dice) => {
    c.lugar = fichas.map(f => f[2]); c.bien = 0;
    const cuenta = () => { c.bien = fichas.filter((f, k) => c.lugar[k] === f[1]).length; };
    fichas.forEach(([t], k) => {
      const en = l => [lugares[l][0], lugares[l][1] + k * 0.26, lugares[l][2]];
      const f = T.caja({ t: [2.1, 0.22, 0.9], c: 'blanco', en: en(c.lugar[k]), redondo: 0.3 });
      T.etiqueta(t, { obj: f, off: [0, 0.4, 0] });
      T.toca(f, () => { c.lugar[k] = (c.lugar[k] + 1) % lugares.length; cuenta(); T.anima(f, { en: en(c.lugar[k]) }, 450, { resorte: true }); dice(c.lugar[k]); });
    });
    cuenta();
  };

  TRES.escenas['icf-sc-ciudadania'] = {
    titulo: 'Derechos, Estado y diversidad en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { bien: 0, lugar: [], equilibra: false, r: 1, pisos: {}, casos: 0, vistos: {}, sitio: 0, consulta: false, via: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- tres pisos del Estado: Nación, departamento, municipio (uno dentro del otro) ---
      const pisos = c.pisos3 = T.grupo();
      c.disco = [[3.2, 'a', 'Nación'], [2.1, 'b', 'departamento'], [1.1, 'c', 'municipio']].map(([r, col, n], k) => {
        const d = T.cilindro({ r, h: 0.3, c: col, en: [-1.5, 0.15 + k * 0.32, 0], dentro: pisos });
        d.userData.e = T.etiqueta(n, { obj: d, off: [r * 0.75, 0.3, r * 0.55] });
        return d;
      });

      // --- tablero del país: tierra, mar Caribe arriba, Pacífico a la izquierda y la isla ---
      const pais = c.pais = T.grupo();
      T.caja({ t: [8.6, 0.12, 4.6], c: 'c3', en: [0.4, 0.06, 0.2], dentro: pais, redondo: 0.1 });
      T.caja({ t: [10.2, 0.04, 0.6], c: 'b', en: [0, 0.03, -2.5], dentro: pais, sombra: false });
      T.caja({ t: [0.6, 0.04, 4.6], c: 'b', en: [-4.8, 0.03, 0.2], dentro: pais, sombra: false });
      T.cilindro({ r: 0.3, h: 0.12, c: 'c3', en: [-4.5, 0.06, -2.5], dentro: pais });

      c.muestra = cual => { T.ver(pisos, cual === 'pisos'); T.ver(pais, cual === 'pais'); c.disco.forEach(d => d.userData.e.ver(cual === 'pisos')); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-ciudadania-1': {
        4: {
          invita: 'Tres bandejas y tres fichas. Toca cada ficha para pasarla de bandeja hasta que cada una quede donde va. Pregúntate: ¿alguien está obligado a hacerlo?',
          pon(T, c) {
            c.muestra('nada');
            const lug = [[-3.2, 0.42, -0.2], [0, 0.42, -0.2], [3.2, 0.42, -0.2]];
            ['derecho · se exige', 'deber · se cumple', 'favor · se agradece'].forEach((n, k) => {
              const b = T.caja({ t: [2.6, 0.2, 1.8], c: ['a', 'c', 'b'][k], en: [lug[k][0], 0.1, lug[k][2]], redondo: 0.3 });
              T.etiqueta(n, { obj: b, off: [0, 0, 1.3] });
            });
            fichasQueRotan(T, c, [['Que te atiendan en urgencias', 0, 2], ['Respetar la fila', 1, 0], ['Que te presten un cuaderno', 2, 1]], lug,
              l => T.dice(['Aquí: alguien está obligado contigo y lo puedes exigir.', 'Aquí: te toca a ti cumplirlo.', 'Aquí: nadie está obligado; si pasa, se agradece.'][l]));
            T.camara([0, 6.5, 7.5], [0, 0.4, -0.2], 700);
          },
          meta: { cumple: c => c.bien === 3, bien: 'La atención de urgencias se exige: es un derecho. Respetar la fila te toca: es un deber. Prestar el cuaderno nadie lo obliga: es un favor.', resuelve(c) { c.lugar = [0, 1, 2]; c.bien = 3; } },
        },
        18: {
          invita: 'En un plato de la balanza está tu derecho a estudiar. Toca la pesa que lo equilibra: ¿qué tiene que ir del otro lado para que ese derecho no quede suelto?',
          pon(T, c) {
            c.muestra('nada'); c.equilibra = false;
            const bal = T.grupo({ en: [0, 0, -0.6] });
            T.cilindro({ r: 0.1, h: 2.2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
            const brazo = T.grupo({ en: [0, 2.2, 0], dentro: bal });
            T.caja({ t: [4.4, 0.1, 0.12], c: 'gris', dentro: brazo });
            const izq = T.cilindro({ r: 0.7, h: 0.08, c: 'a', en: [-2.1, -0.7, 0], dentro: brazo });
            const der = T.cilindro({ r: 0.7, h: 0.08, c: 'c', en: [2.1, -0.7, 0], dentro: brazo });
            T.caja({ t: [0.9, 0.5, 0.6], c: 'a1', en: [0, 0.3, 0], dentro: izq });
            T.etiqueta('derecho a estudiar', { obj: izq, off: [0, 1, 0] });
            brazo.rotation.z = 0.25;
            const pesas = [['un favor de un vecino', false], ['el Estado da un cupo', true], ['una buena intención', false]];
            pesas.forEach(([n, ok], k) => {
              const p = T.caja({ t: [0.9, 0.5, 0.6], c: 'blanco', en: [-2.6 + k * 2.6, 0.25, 1.9], redondo: 0.25 });
              T.etiqueta(n, { obj: p, off: [0, 0.6, 0] });
              T.toca(p, () => {
                if (ok) { c.equilibra = true; T.color(p, 'c'); T.anima(p, { en: [2.1, 1.85, -0.6] }, 700); T.anima(brazo, { rot: [0, 0, 0] }, 900, { resorte: true }); T.dice('Equilibrada: el derecho tiene quien responda por él.'); }
                else { T.anima(p, { esc: 1.15 }, 200).then?.(() => T.anima(p, { esc: 1 }, 300)); T.dice('Eso no obliga a nadie: la balanza sigue caída.'); }
              });
            });
            T.camara([0, 4.5, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.equilibra, bien: 'Tu derecho a estudiar obliga al Estado a darte un cupo. No hay derechos sueltos: a cada uno le corresponde un deber de alguien.', resuelve(c) { c.equilibra = true; } },
        },
        22: {
          invita: 'Ana pone música en su casa a medianoche. Agranda la onda del sonido con el mando todo lo que puedas sin que entre a la casa del vecino, que duerme.',
          pon(T, c) {
            c.muestra('nada'); c.r = 1;
            const ana = casita(T, [-2.6, 0, 0], 'a', 'a3');
            const vec = casita(T, [2.6, 0, 0], 'c', 'c3');
            T.etiqueta('casa de Ana', { obj: ana, off: [0, 1.2, 0] });
            T.etiqueta('vecino que duerme', { obj: vec, off: [0, 1.2, 0] });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1.6, 0.2, 2.3] });
            const lee = T.etiqueta('', { en: [0, 2.6, -1], cls: 'grande' });
            let onda = null;
            c.pintaL = () => {
              if (onda) T.quita(onda);
              const pisa = c.r >= 4;
              onda = T.toro({ r: c.r, grosor: 0.06, c: pisa ? 'bad' : 'b', en: [-2.6, 0.3, 0], rot: [Math.PI / 2, 0, 0], brillo: true });
              lee.texto(pisa ? 'la música entra donde el vecino descansa: se pasó del límite' : `onda de ${c.r} m · el vecino descansa`);
            };
            T.camara([0, 7.5, 6.5], [0, 0, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Volumen', texto: v => `${v}`, mapa: v => -2.6 + v * 0.8, al: v => { c.r = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.r === 3, bien: 'Ana usa su libertad hasta donde empieza el derecho del vecino a descansar. Un derecho se usa sin pisar los derechos de los demás.', resuelve(c) { c.r = 3; c.pintaL?.(); } },
        },
      },
      'icf-sc-ciudadania-2': {
        4: {
          invita: 'País, departamento y municipio están uno dentro de otro. Toca cada piso para levantarlo y ver qué territorio abarca.',
          pon(T, c) {
            c.muestra('pisos'); c.pisos = {};
            const que = ['la Nación: lo que vale para todo el país', 'el departamento, como Antioquia o Nariño', 'el municipio: el más cercano a la gente'];
            c.disco.forEach((d, k) => {
              d.position.y = 0.15 + k * 0.32;
              T.toca(d, () => {
                c.pisos[k] = true;
                T.anima(d, { en: [-1.5, 0.15 + k * 0.32 + 0.6, 0] }, 350).then?.(() => T.anima(d, { en: [-1.5, 0.15 + k * 0.32, 0] }, 600, { resorte: true }));
                T.dice(`Este piso es ${que[k]}.`);
              });
            });
            T.camara([1, 6.5, 7.5], [-1, 0.4, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.pisos).length === 3, bien: 'La Nación abarca todo el país; dentro está cada departamento y, dentro de este, cada municipio. Tres niveles, cada uno con sus autoridades.', resuelve(c) { c.pisos = { 0: 1, 1: 1, 2: 1 }; } },
        },
        6: {
          invita: 'Tres normas sueltas: ley, ordenanza y acuerdo. Toca cada una para moverla de piso hasta que quede en el nivel de quien la expide.',
          pon(T, c) {
            c.muestra('pisos');
            c.disco.forEach((d, k) => { d.position.y = 0.15 + k * 0.32; });
            const lug = [[2.6, 0.2, -1.6], [2.6, 0.2, 0], [2.6, 0.2, 1.6]];
            [['Nación · Congreso', 'a'], ['departamento · asamblea', 'b'], ['municipio · concejo', 'c']].forEach(([n, col], k) => {
              const b = T.caja({ t: [2.4, 0.18, 1.3], c: col, en: [2.6, 0.09, lug[k][2]], redondo: 0.3 });
              T.etiqueta(n, { obj: b, off: [0, 0, 0.85] });
            });
            fichasQueRotan(T, c, [['ley', 0, 1], ['ordenanza', 1, 2], ['acuerdo', 2, 0]], lug.map(([x, y, z]) => [x, y + 0.15, z]),
              l => T.dice(['En la Nación decide el Congreso.', 'En el departamento decide la asamblea.', 'En el municipio decide el concejo.'][l]));
            T.camara([1.5, 6.5, 7.5], [0.5, 0.4, 0], 700);
          },
          meta: { cumple: c => c.bien === 3, bien: 'El Congreso hace leyes para todo el país, la asamblea ordenanzas para el departamento y el concejo acuerdos para el municipio.', resuelve(c) { c.lugar = [0, 1, 2]; c.bien = 3; } },
        },
        14: {
          invita: 'Arriba sale un caso. Toca la torre de la corte que lo decide al final; si fallas, la maqueta te dice de qué se encarga esa corte.',
          pon(T, c) {
            c.muestra('nada'); c.casos = 0;
            const cortes = [['Corte Constitucional', 'la Constitución'], ['Corte Suprema', 'lo penal, lo civil y lo laboral'], ['Consejo de Estado', 'las demandas contra las autoridades']];
            const casos = [['Una ley parece ir contra la Constitución', 0], ['Un despido llega hasta la última instancia', 1], ['Una demanda contra una alcaldía', 2]];
            const tarjeta = T.caja({ t: [6, 0.9, 0.12], c: 'blanco', en: [0, 3.4, -1.6], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: tarjeta, off: [0, 0, 0.2], cls: 'grande' });
            c.pintaL = () => lee.texto(c.casos < 3 ? casos[c.casos][0] : 'Cada caso llegó a su corte.');
            cortes.forEach(([n, tema], k) => {
              const torre = T.grupo({ en: [-3 + k * 3, 0, 0.4] });
              T.caja({ t: [1.2, 2, 1.2], c: ['c', 'a', 'b'][k], en: [0, 1, 0], dentro: torre, redondo: 0.15 });
              T.cono({ r: 0.95, h: 0.6, c: 'n1', en: [0, 2.3, 0], dentro: torre });
              T.etiqueta(n, { obj: torre, off: [0, -0.2, 1] });
              T.toca(torre, () => {
                if (c.casos >= 3) return;
                if (casos[c.casos][1] === k) { T.brillo(torre, true, 'blanco'); c.casos++; T.dice('Esa es.'); c.pintaL(); }
                else T.dice(`${k === 2 ? 'El' : 'La'} ${n} se encarga de ${tema}. ¿De qué trata este caso?`);
              });
            });
            c.pintaL();
            T.camara([0, 5, 8.5], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.casos >= 3, bien: 'Lo que choca con la Constitución va a la Corte Constitucional; lo penal, civil y laboral, a la Corte Suprema; las demandas contra autoridades, hasta el Consejo de Estado.', resuelve(c) { c.casos = 3; c.pintaL?.(); } },
        },
      },
      'icf-sc-ciudadania-3': {
        4: {
          invita: 'En este tablero del país viven cinco grupos étnicos. Toca cada caserío para saber quiénes son y dónde viven.',
          pon(T, c) {
            c.muestra('pais'); c.vistos = {};
            const grupos = [['raizales', [-4.5, -2.5], 'del archipiélago de San Andrés'], ['palenqueros', [-1.2, -1.6], 'de San Basilio de Palenque'],
              ['comunidades negras', [-3.6, 0.6], 'en muchas regiones, sobre todo en las costas'], ['pueblos indígenas', [2.2, 1.2], 'más de cien pueblos, cada uno con su historia'],
              ['pueblo Rrom', [0.6, -0.4], 'el pueblo gitano']];
            grupos.forEach(([n, [x, z], donde], k) => {
              const g = casita(T, [x, 0.12, z], ['b', 'a', 'c', 'd', 'a1'][k], 'n1');
              const e = T.etiqueta('?', { obj: g, off: [0, 1.1, 0] });
              T.toca(g, () => { c.vistos[k] = true; e.texto(n); T.anima(g, { esc: 1.25 }, 400, { resorte: true }); T.dice(`${n[0].toUpperCase()}${n.slice(1)}: ${donde}.`); });
            });
            T.camara([0, 8.5, 6], [0, 0, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.vistos).length === 5, bien: 'Pueblos indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: todos colombianos y con los mismos derechos.', resuelve(c) { c.vistos = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }; } },
        },
        10: {
          invita: 'Lleva al viajero con el mando por cinco lugares del país y lee qué lenguas son oficiales en cada uno. ¿Cuál se oye en todos?',
          pon(T, c) {
            c.muestra('pais'); c.sitio = 0; c.vistos = {};
            const lugares = [['San Andrés', [-4.5, -2.5], 'creole'], ['San Basilio de Palenque', [-1.2, -1.6], 'lengua palenquera'], ['Cauca', [-2.4, 1.4], 'nasa yuwe'],
              ['La Guajira', [1.8, -2.1], 'wayuunaiki'], ['Bogotá', [0.4, 0.4], '']];
            lugares.forEach(([n, [x, z]]) => { const p = T.cilindro({ r: 0.3, h: 0.1, c: 'a1', en: [x, 0.17, z] }); T.etiqueta(n, { obj: p, off: [0, 0.35, 0.45], cls: 'num' }); });
            const viajero = persona(T, [-4.5, 0.12, -2.5], 'd');
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.2, 2.6] });
            const lee = T.etiqueta('', { en: [0, 2.8, -1], cls: 'grande' });
            c.pintaL = () => {
              c.vistos[c.sitio] = true;
              const [n, [x, z], lengua] = lugares[c.sitio];
              T.anima(viajero, { en: [x, 0.22, z] }, 600);
              lee.texto(`${n}: castellano${lengua ? ` y ${lengua}` : ''}`);
            };
            T.camara([0, 8, 6.5], [0, 0, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Lugar', texto: v => lugares[v][0], mapa: v => -4 + v * 2, al: v => { c.sitio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => Object.keys(c.vistos).length === 5, bien: 'El castellano es oficial en todo el país; cada lengua de un grupo étnico también es oficial en su territorio.', resuelve(c) { c.vistos = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }; c.sitio = 4; c.pintaL?.(); } },
        },
        16: {
          invita: 'Una empresa quiere llevar una carretera hasta la mina, al otro lado del resguardo. Arrastra la obra hacia allá y descubre qué falta antes de entrar.',
          pon(T, c) {
            c.muestra('pais'); c.consulta = false; c.via = 0;
            const borde = T.toro({ r: 1.4, grosor: 0.06, c: 'c', en: [1.6, 0.14, 0.4], rot: [Math.PI / 2, 0, 0] });
            T.etiqueta('resguardo indígena', { obj: borde, off: [0, 0.4, 1.7] });
            const comunidad = T.grupo({ en: [1.6, 0.12, 0.4] });
            [[-0.4, 0], [0.4, 0.2], [0, -0.4]].forEach(([x, z]) => casita(T, [x, 0, z], 'd', 'n1', comunidad));
            const mina = T.cono({ r: 0.5, h: 0.8, c: 'gris', en: [4.3, 0.5, 0.4] });
            T.etiqueta('mina', { obj: mina, off: [0, 0.8, 0] });
            const maquina = T.caja({ t: [0.6, 0.4, 0.5], c: 'd', en: [-3.6, 0.35, 0.4], redondo: 0.2 });
            const lee = T.etiqueta('', { en: [0, 2.8, -1.4], cls: 'grande' });
            let via = null;
            const X = v => -3.6 + v * 0.8;
            c.pintaL = () => {
              const tope = c.consulta ? 10 : 3;   // sin consulta, la obra se detiene en el borde del resguardo
              const v = Math.min(c.via, tope);
              if (via) T.quita(via);
              via = T.caja({ t: [Math.max(0.05, v * 0.8), 0.06, 0.4], c: 'n1', en: [-3.6 + v * 0.4, 0.15, 0.4], sombra: false });
              maquina.position.x = X(v);
              lee.texto(!c.consulta && c.via > 3 ? 'alto: falta consultar a la comunidad antes' : c.consulta ? 'la comunidad fue consultada antes de la obra' : `la vía avanza ${v} tramos`);
            };
            T.toca(comunidad, () => { c.consulta = true; T.brillo(comunidad, true, 'blanco'); T.dice('Consulta previa: la comunidad conoce el proyecto y es escuchada antes de que empiece.'); c.pintaL(); });
            T.camara([0, 7, 7], [0, 0, 0.3], 700);
            T.arrastra(maquina, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Avance de la obra', texto: v => `${v} tramos`, mapa: X, al: v => { c.via = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.consulta && c.via === 10, bien: 'Antes de una obra en el territorio de un grupo étnico hay que consultarlo: la consulta previa va antes, no después. Es un derecho, no un favor.', resuelve(c) { c.consulta = true; c.via = 10; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-constitucion.js
// Maqueta 3D del mundo «La Constitución» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: un edificio del poder sobre la placa de la Constitución, con tres columnas (las ramas) y tres lámparas que
// vigilan (los órganos de control). Lección 2: una mesa de herramientas para reclamar derechos y un calendario de la tutela.
// Lo de cada acto (personas, casos, mandos) se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-constitucion'] = {
    titulo: 'El poder y los derechos en 3D: arrastra para girar, toca las columnas, las lámparas y las herramientas',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { subidos: 0, ramas: {}, lamparas: {}, vistos: {}, casos: 0, dia: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- edificio del poder: placa de la Constitución, tres columnas y techo ---
      const poder = c.poder = T.grupo();
      c.placa = T.caja({ t: [6, 0.25, 3], c: 'a1', en: [0, 0.13, -0.4], dentro: poder, redondo: 0.15 });
      T.etiqueta('Constitución de 1991', { obj: c.placa, off: [0, 0.1, 1.75] });
      c.columnas = ['legislativa', 'ejecutiva', 'judicial'].map((n, k) => {
        const col = T.cilindro({ r: 0.32, h: 2.2, c: ['a', 'b', 'c'][k], en: [-1.8 + k * 1.8, 1.35, -1.1], dentro: poder });
        T.etiqueta(n, { obj: col, off: [0, -0.4, 0.6] });
        return col;
      });
      T.caja({ t: [5, 0.3, 1.2], c: 'n1', en: [0, 2.6, -1.1], dentro: poder, redondo: 0.2 });

      // --- órganos de control: lámparas que apuntan a dinero, conducta y derechos ---
      const control = c.control = T.grupo();
      c.blancos = [];
      const monedas = T.grupo({ en: [-3, 0, 1.6], dentro: control });
      for (let k = 0; k < 4; k++) T.cilindro({ r: 0.35, h: 0.1, c: 'd', en: [0, 0.06 + k * 0.11, 0], dentro: monedas });
      T.etiqueta('dinero público', { obj: monedas, off: [0, 0.8, 0.4] });
      const func = persona(T, [0, 0, 1.6], 'n1', control);
      T.caja({ t: [0.5, 0.35, 0.1], c: 'blanco', en: [0.28, 0.35, 0.15], dentro: func });
      T.etiqueta('funcionario', { obj: func, off: [0, 1.15, 0.4] });
      const escudo = T.cilindro({ r: 0.4, h: 0.12, c: 'c', en: [3, 0.5, 1.6], rot: [Math.PI / 2, 0, 0], dentro: control });
      T.etiqueta('derechos', { obj: escudo, off: [0, 0.8, 0.4] });
      c.blancos = [[-3, 0.4, 1.6], [0, 0.6, 1.6], [3, 0.5, 1.6]];

      c.muestra = cual => { T.ver(poder, cual === 'poder' || cual === 'todo'); T.ver(control, cual === 'todo'); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-constitucion-1': {
        4: {
          invita: 'Toca a cada persona para subirla a la placa de las reglas más altas del país. ¿Queda alguien por fuera, aunque mande mucho?',
          pon(T, c) {
            c.muestra('poder'); c.subidos = 0;
            const gente = [['ciudadana', 'b'], ['alcalde', 'a'], ['jueza', 'c'], ['presidente', 'd']];
            gente.forEach(([n, col], k) => {
              const p = persona(T, [-3.6 + k * 2.4, 0, 2.2], col);
              const e = T.etiqueta(n, { obj: p, off: [0, 1.1, 0] });
              let arriba = false;
              T.toca(p, () => {
                if (arriba) return; arriba = true; c.subidos++;
                T.anima(p, { en: [-2.1 + k * 1.4, 0.26, 0.6] }, 600, { resorte: true });
                e.texto(`${n} · bajo la Constitución`);
                T.dice(c.subidos === 4 ? 'Los cuatro quedaron sobre la placa: nadie está por encima de esas reglas.' : 'Sube. Las reglas más altas también la obligan.');
              });
            });
            T.camara([0, 6, 8.5], [0, 0.6, 0.4], 700);
          },
          meta: { cumple: c => c.subidos === 4, bien: 'Todos quedan bajo la Constitución: quien vota y también quien gobierna o juzga. Es como el reglamento de un torneo, que obliga a jugadores y árbitros.', resuelve(c) { c.subidos = 4; } },
        },
        10: {
          invita: 'Este edificio se sostiene en tres columnas. Toca cada una para ver qué hace, y piensa qué pasaría si una sola persona tuviera las tres.',
          pon(T, c) {
            c.muestra('poder'); c.ramas = {};
            const tareas = ['hace las leyes', 'gobierna y hace cumplir las leyes', 'resuelve conflictos según la ley'];
            const lee = T.etiqueta('', { en: [0, 3.5, -1.1], cls: 'grande' });
            c.columnas.forEach((col, k) => {
              T.brillo(col, false);
              T.toca(col, () => {
                c.ramas[k] = true; c.columnas.forEach((o, j) => T.brillo(o, j === k, 'blanco'));
                lee.texto(`rama ${['legislativa', 'ejecutiva', 'judicial'][k]}: ${tareas[k]}`);
                if (Object.keys(c.ramas).length === 3) T.dice('Tres tareas separadas: si alguien las tuviera todas, nadie podría frenarlo.');
              });
            });
            T.camara([0, 4.5, 7.5], [0, 1.3, -0.6], 700);
          },
          meta: { cumple: c => Object.keys(c.ramas).length === 3, bien: 'La legislativa hace las leyes, la ejecutiva gobierna y la judicial resuelve conflictos. Separadas, cada una frena a las otras.', resuelve(c) { c.ramas = { 0: true, 1: true, 2: true }; } },
        },
        16: {
          invita: 'Tres lámparas vigilan el edificio sin gobernar. Toca cada una y mira hacia dónde apunta su luz: ¿qué revisa cada una?',
          pon(T, c) {
            c.muestra('todo'); c.lamparas = {};
            c.columnas.forEach(o => T.brillo(o, false));
            const nombres = ['Contraloría', 'Procuraduría', 'Defensoría'], que = ['sigue el dinero público', 'investiga la conducta del funcionario', 'acompaña al ciudadano en sus derechos'];
            nombres.forEach((n, k) => {
              const x = [-3, 0, 3][k], lam = T.grupo({ en: [x + (k - 1) * 0.6, 0, 3.4] });
              T.cilindro({ r: 0.05, h: 1.8, c: 'gris', en: [0, 0.9, 0], dentro: lam });
              const cab = T.cono({ r: 0.32, h: 0.5, c: 'oro', en: [0, 1.85, 0], rot: [-2.3, 0, 0], dentro: lam });
              T.etiqueta(n, { obj: lam, off: [0, 2.4, 0] });
              let haz = null;
              T.toca(lam, () => {
                c.lamparas[k] = true; T.brillo(cab, true, 'oro');
                if (!haz) { const [bx, by, bz] = c.blancos[k]; haz = T.linea([[x + (k - 1) * 0.6, 1.85, 3.3], [bx, by + 0.3, bz]], { r: 0.09, c: 'oro', opac: 0.45, brillo: 'oro' }); }
                T.dice(`${n}: ${que[k]}. No hace leyes ni gobierna: vigila.`);
              });
            });
            T.camara([0, 5, 9.5], [0, 0.8, 1], 700);
          },
          meta: { cumple: c => Object.keys(c.lamparas).length === 3, bien: 'La Contraloría sigue el dinero, la Procuraduría la conducta de los funcionarios y la Defensoría los derechos: tres preguntas distintas.', resuelve(c) { c.lamparas = { 0: true, 1: true, 2: true }; } },
        },
      },
      'icf-sc-constitucion-2': {
        6: {
          invita: 'Toca a la persona enferma y después al bosque del pueblo. Mira a cuántas personas alcanza el círculo de cada derecho.',
          pon(T, c) {
            c.muestra('nada'); c.vistos = {};
            T.plano({ t: [9.4, 5], c: 'c3', en: [0, 0.02, 0] });
            const gente = [[-3.5, -1], [-2, 1.5], [0.5, -1.6], [1.5, 1.2], [3.6, -0.4], [-0.6, 0.6]].map(([x, z], k) => persona(T, [x, 0, z], k ? 'b' : 'a'));
            T.etiqueta('persona enferma', { obj: gente[0], off: [0, 1.1, 0] });
            const bosque = T.grupo({ en: [2.6, 0, -1.6] });
            [[0, 0], [0.6, 0.3], [-0.5, 0.4]].forEach(([x, z]) => { T.cilindro({ r: 0.08, h: 0.5, c: 'n1', en: [x, 0.25, z], dentro: bosque }); T.cono({ r: 0.4, h: 1, c: 'c', en: [x, 1, z], dentro: bosque }); });
            T.etiqueta('bosque del pueblo', { obj: bosque, off: [0, 1.8, 0] });
            const aro = (en, r, col) => T.anima(T.toro({ r, grosor: 0.05, c: col, en, rot: [Math.PI / 2, 0, 0], esc: 0.05, brillo: true }), { esc: 1 }, 700, { resorte: true });
            T.toca(gente[0], () => { if (c.vistos.una) return; c.vistos.una = true; aro([-3.5, 0.1, -1], 0.7, 'a'); T.dice('La salud y la vida de esta persona: un derecho fundamental, suyo.'); });
            T.toca(bosque, () => { if (c.vistos.todos) return; c.vistos.todos = true; aro([0, 0.1, 0], 4.6, 'c'); T.dice('El bosque y el aire limpio son de todos a la vez: derecho colectivo.'); });
            T.camara([0, 8, 7.5], [0, 0, 0], 700);
          },
          meta: { cumple: c => !!(c.vistos.una && c.vistos.todos), bien: 'La salud de esa persona es un derecho fundamental suyo; el bosque y el aire son de todos a la vez: derecho colectivo.', resuelve(c) { c.vistos = { una: true, todos: true }; } },
        },
        10: {
          invita: 'Arriba aparece un caso. Toca la herramienta que lo protege: el escudo o el árbol. Si fallas, la maqueta te dice para qué sirve esa.',
          pon(T, c) {
            c.muestra('nada'); c.casos = 0;
            const casos = [['A una niña la sacan del colegio por su religión', 0], ['Una fábrica ensucia el río del que bebe todo el pueblo', 1], ['A un señor le niegan una cirugía urgente', 0]];
            const escudo = T.grupo({ en: [-2, 0, 0.6] });
            T.cilindro({ r: 0.8, h: 0.18, c: 'a', en: [0, 1, 0], rot: [Math.PI / 2, 0, 0], dentro: escudo });
            T.cilindro({ r: 0.06, h: 0.9, c: 'gris', en: [0, 0.45, 0.1], dentro: escudo });
            T.etiqueta('tutela', { obj: escudo, off: [0, 2.1, 0] });
            const arbol = T.grupo({ en: [2, 0, 0.6] });
            T.cilindro({ r: 0.12, h: 0.8, c: 'n1', en: [0, 0.4, 0], dentro: arbol });
            T.esfera({ r: 0.7, c: 'c', en: [0, 1.3, 0], dentro: arbol });
            T.etiqueta('acción popular', { obj: arbol, off: [0, 2.3, 0] });
            const tarjeta = T.caja({ t: [5.6, 0.9, 0.12], c: 'blanco', en: [0, 3, -1.2], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: tarjeta, off: [0, 0, 0.2], cls: 'grande' });
            c.pintaL = () => lee.texto(c.casos < casos.length ? casos[c.casos][0] : 'Los tres casos tienen su herramienta.');
            [[escudo, 0], [arbol, 1]].forEach(([obj, h]) => T.toca(obj, () => {
              if (c.casos >= casos.length) return;
              if (casos[c.casos][1] === h) { T.anima(obj, { esc: 1.15 }, 300, { resorte: true }).then?.(() => T.anima(obj, { esc: 1 }, 300)); c.casos++; T.dice('Esa es.'); c.pintaL(); }
              else T.dice(h === 0 ? 'La tutela protege el derecho fundamental de una persona. ¿Este daño es de alguien o de todos?' : 'La acción popular protege lo que es de todos. ¿Este daño es de todos a la vez?');
            }));
            c.pintaL();
            T.camara([0, 5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.casos >= 3, bien: 'El daño de una persona en un derecho fundamental se protege con tutela; lo que es de todos, como el río, con acción popular.', resuelve(c) { c.casos = 3; c.pintaL?.(); } },
        },
        20: {
          invita: 'Una persona presentó una tutela ante un juez. Arrastra el calendario día por día y busca hasta cuándo tiene el juez para decidir.',
          pon(T, c) {
            c.muestra('nada'); c.dia = 1;
            const dias = Array.from({ length: 14 }, (_, k) => {
              const d = T.caja({ t: [0.55, 0.2, 0.7], c: 'n1', en: [-4.1 + k * 0.63, 0.1, 0.4], redondo: 0.25 });
              T.etiqueta(String(k + 1), { obj: d, off: [0, 0.25, 0.55], cls: 'num' });
              return d;
            });
            const juez = persona(T, [3.6, 0, -1.4], 'c');
            const mazo = T.caja({ t: [0.5, 0.2, 0.2], c: 'gris', en: [0.4, 0.75, 0], dentro: juez });
            T.etiqueta('juez', { obj: juez, off: [0, 1.2, 0] });
            const hoy = T.cono({ r: 0.2, h: 0.45, c: 'blanco', en: [-4.1, 0.75, 0.4], rot: [Math.PI, 0, 0] });
            const lee = T.etiqueta('', { en: [0, 2.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              dias.forEach((d, k) => T.color(d, k + 1 > c.dia ? 'n1' : k + 1 <= 10 ? 'b' : 'bad'));
              lee.texto(c.dia < 10 ? `día ${c.dia}: el juez estudia el caso` : c.dia === 10 ? 'día 10: último día para decidir' : `día ${c.dia}: ya se pasó del plazo`);
              T.anima(mazo, { rot: [0, 0, c.dia === 10 ? -0.8 : 0] }, 250);
            };
            T.camara([0, 6, 7.5], [0, 0.4, 0], 700);
            T.arrastra(hoy, { eje: 'x', de: 1, a: 14, paso: 1, valor: 1, nombre: 'Día', texto: v => `día ${v}`, mapa: v => -4.1 + (v - 1) * 0.63, al: v => { c.dia = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.dia === 10, bien: 'El juez tiene máximo diez días para decidir la tutela, y su orden se cumple de inmediato, aunque alguien la impugne.', resuelve(c) { c.dia = 10; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-economia.js
// Maqueta 3D del mundo «Economía» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: una gráfica de oferta y demanda parada sobre la mesa (el precio es un punto que se mueve) y barras de ingreso
// con su impuesto. Lección 2: un billete frente a una canasta, dos barras de precio y un banco con su tasa de interés.
// Lección 3: dos países con un barco y la aduana, una cadena de cinco paradas para armar un celular y un tratado.
// Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  const miles = n => Math.round(n).toLocaleString('es-CO').replace(/[.,]/g, ' ');

  // Gráfica de mercado en el plano z = −0.5: cantidad de 0 a 8 (x) y precio de 0 a 10 (y).
  // Demanda: P = 9 − Q + d. Oferta: P = 1 + Q + s (s > 0: hay menos oferta). Equilibrio: Q = (8 + d − s)/2.
  const X = q => -3.6 + q * 0.8, Y = p => 0.2 + p * 0.33, Z = -0.5;
  const mercado = (T, c) => {
    T.flecha([X(0), Y(0), Z], [X(8.6), Y(0), Z], { c: 'gris', r: 0.025, punta: 0.3 });
    T.flecha([X(0), Y(0), Z], [X(0), Y(10.4), Z], { c: 'gris', r: 0.025, punta: 0.3 });
    T.etiqueta('cantidad', { en: [X(8.4), Y(0) - 0.35, Z], cls: 'eje' });
    T.etiqueta('precio (miles)', { en: [X(0), Y(10.9), Z], cls: 'eje' });
    const punto = T.esfera({ r: 0.2, c: 'blanco', en: [X(4), Y(5), Z] });
    const lee = T.etiqueta('', { obj: punto, off: [1.3, 0.5, 0], cls: 'grande' });
    let piezas = [], rotulos = [];
    c.pintaM = () => {
      piezas.forEach(o => T.quita(o)); rotulos.forEach(e => e.quita());
      const dem = [], ofe = [];
      for (let q = 0; q <= 8; q += 0.5) { const pd = 9 - q + c.d, po = 1 + q + c.s; if (pd >= 0 && pd <= 10.5) dem.push([X(q), Y(pd), Z]); if (po >= 0 && po <= 10.5) ofe.push([X(q), Y(po), Z]); }
      piezas = [T.linea(dem, { r: 0.05, c: 'a' }), T.linea(ofe, { r: 0.05, c: 'c' })];
      rotulos = [T.etiqueta('demanda', { en: dem[dem.length - 1], cls: 'num' }), T.etiqueta('oferta', { en: ofe[ofe.length - 1], cls: 'num' })];
      const q = (8 + c.d - c.s) / 2; c.P = 9 - q + c.d;
      T.anima(punto, { en: [X(q), Y(c.P), Z] }, 350);
      lee.texto(`precio: ${c.P} mil`);
    };
  };

  TRES.escenas['icf-sc-economia'] = {
    titulo: 'Mercado, precios y comercio en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { s: 0, d: 0, P: 5, vistos: {}, inf: 0, nuevo: 0, tasa: 4, viajes: {}, rota: -1, probo: false, arancel: 20 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-sc-economia-1': {
        2: {
          invita: 'El punto blanco es el precio del kilo de papa en la plaza. Mueve el mando de la cosecha y busca cómo hacer que el precio suba a 7 mil.',
          pon(T, c) {
            c.s = 0; c.d = 0; mercado(T, c);
            const m = T.esfera({ r: 0.2, c: 'c', en: [X(9.5), Y(1), Z] });
            T.camara([0, 3.8, 9.5], [0, 1.8, -0.5], 700);
            T.arrastra(m, { eje: 'y', de: -2, a: 4, paso: 2, valor: 0, nombre: 'Cosecha', texto: v => (v > 0 ? 'se dañó: menos papa' : v < 0 ? 'muy buena: más papa' : 'normal'), mapa: v => Y(5 + v), al: v => { c.s = v; c.pintaM(); } });
            c.pintaM();
          },
          meta: { cumple: c => c.P === 7, bien: 'Con la cosecha dañada hay menos papa para vender: la oferta se corre y el precio sube a 7 mil. Menos oferta, precio más alto.', resuelve(c) { c.s = 4; c.pintaM?.(); } },
        },
        12: {
          invita: 'Ana gana un millón al mes y Luis cinco millones. Toca el interruptor para cambiar de impuesto y compara qué parte de su ingreso se lleva a cada uno, no solo cuántos pesos.',
          pon(T, c) {
            c.vistos = {};
            const ingreso = [1000000, 5000000], tipos = [[100000, 100000], [20000, 500000]];
            const nombres = ['igual para todos: lo que pagan al comprar', 'según lo que gana cada uno'];
            const altoI = v => v / 5000000 * 3.2;
            ingreso.forEach((v, k) => {
              const x = k ? 1.6 : -1.6;
              T.caja({ t: [1.2, altoI(v), 1.2], c: 'a', en: [x, altoI(v) / 2, -0.4], redondo: 0.1 });
              persona(T, [x, 0, 1.1], k ? 'c' : 'b');
              T.etiqueta(k ? 'Luis · 5 millones' : 'Ana · 1 millón', { en: [x, 0.1, 1.9], cls: 'num' });
            });
            const lee = T.etiqueta('', { en: [0, 4.4, -0.4], cls: 'grande' });
            let tajadas = [], tipo = 0;
            const pinta = () => {
              c.vistos[tipo] = true;
              tajadas.forEach(o => o.quita ? o.quita() : T.quita(o)); tajadas = [];
              tipos[tipo].forEach((imp, k) => {
                const x = k ? 1.6 : -1.6, h = Math.max(0.06, altoI(imp)), top = altoI(ingreso[k]);
                tajadas.push(T.caja({ t: [1.3, h, 1.3], c: 'd', en: [x, top - h / 2, -0.4], opac: 0.95 }));
                tajadas.push(T.etiqueta(`${miles(imp)} · ${Math.round(imp / ingreso[k] * 100)} %`, { en: [x + (k ? 1.4 : -1.4), top, -0.4] }));
              });
              lee.texto(`impuesto ${nombres[tipo]}`);
            };
            const llave = T.caja({ t: [0.8, 0.3, 0.5], c: 'blanco', en: [4, 0.15, 1.6], redondo: 0.3 });
            T.etiqueta('interruptor', { obj: llave, off: [0, 0.5, 0] });
            T.toca(llave, () => { tipo = 1 - tipo; T.anima(llave, { rot: [0, tipo ? 1.2 : 0, 0] }, 300); pinta(); });
            pinta();
            T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => !!(c.vistos[0] && c.vistos[1]), bien: 'Pagar lo mismo en pesos le quita a Ana el 10 % y a Luis el 2 %: es regresivo. Si quien más tiene pone una parte mayor de lo que gana, es progresivo.', resuelve(c) { c.vistos = { 0: true, 1: true }; } },
        },
        18: {
          invita: 'Llegó una sequía y, al tiempo, muchos turistas que compran cebolla. Mueve los dos mandos, oferta y demanda, y busca la combinación que lleva el precio a 7 mil.',
          pon(T, c) {
            c.s = 0; c.d = 0; mercado(T, c);
            const ms = T.esfera({ r: 0.2, c: 'c', en: [X(9.3), Y(5), Z] }), md = T.esfera({ r: 0.2, c: 'a', en: [X(10.1), Y(5), Z] });
            T.camara([0.5, 3.8, 9.5], [0.4, 1.8, -0.5], 700);
            T.arrastra(ms, { eje: 'y', de: -2, a: 2, paso: 2, valor: 0, nombre: 'Oferta', texto: v => (v > 0 ? 'baja (sequía)' : v < 0 ? 'sube' : 'normal'), mapa: v => Y(5 + v), al: v => { c.s = v; c.pintaM(); } });
            T.arrastra(md, { eje: 'y', de: -2, a: 2, paso: 2, valor: 0, nombre: 'Demanda', texto: v => (v > 0 ? 'sube (turistas)' : v < 0 ? 'baja' : 'normal'), mapa: v => Y(5 + v), al: v => { c.d = v; c.pintaM(); } });
            c.pintaM();
          },
          meta: { cumple: c => c.P === 7, bien: 'Menos oferta y más demanda empujan al mismo lado: el precio sube con seguridad. Si se opusieran, dependería de cuál pesa más.', resuelve(c) { c.s = 2; c.d = 2; c.pintaM?.(); } },
        },
      },
      'icf-sc-economia-2': {
        0: {
          invita: 'Tienes un billete de 15 000 pesos y un mercado de cinco cosas. Sube la inflación con el mando hasta que el mismo mercado cueste 18 000 y mira cuántas cosas alcanzas a llevar.',
          pon(T, c) {
            c.inf = 0;
            const billete = T.caja({ t: [1.8, 0.06, 0.9], c: 'c', en: [-3.4, 0.05, 0.6], redondo: 0.2 });
            T.etiqueta('billete de 15 000', { obj: billete, off: [0, 0.4, 0] });
            const cosas = [0, 1, 2, 3, 4].map(k => T.caja({ t: [0.7, 0.7, 0.7], c: ['a', 'b', 'c', 'd', 'a1'][k], en: [-1 + k * 1, 0.35, -0.6], redondo: 0.25 }));
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1, 0.2, 2] });
            const lee = T.etiqueta('', { en: [0.8, 2.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const precio = 3000 * (1 + c.inf / 100), alcanza = Math.floor(15000 / precio + 1e-9);
              cosas.forEach((o, k) => { T.anima(o, { opac: k < alcanza ? 1 : 0.18 }, 300); });
              lee.texto(`mercado: ${miles(precio * 5)} · con 15 000 llevas ${alcanza} de 5`);
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 40, paso: 10, valor: 0, nombre: 'Inflación', texto: v => `${v} %`, mapa: v => -1 + v * 0.1, al: v => { c.inf = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.inf === 20, bien: 'De 15 000 a 18 000 el mercado subió un 20 %: con el mismo billete ya no llevas cinco cosas sino cuatro. El dinero rinde menos.', resuelve(c) { c.inf = 20; c.pintaL?.(); } },
        },
        6: {
          invita: 'Un almuerzo costaba 8 000 pesos. Arrastra la barra del precio nuevo y busca el precio con el que subió exactamente un 25 %.',
          pon(T, c) {
            c.nuevo = 8500;
            const H = p => p / 12000 * 3.4;
            const antes = T.caja({ t: [1.2, H(8000), 1.2], c: 'a', en: [-1.4, H(8000) / 2, -0.4], redondo: 0.1 });
            T.etiqueta('antes · 8 000', { obj: antes, off: [0, H(8000) / 2 + 0.35, 0] });
            const tope = T.esfera({ r: 0.2, c: 'blanco', en: [1.4, H(8500), 0.3] });
            const lee = T.etiqueta('', { en: [0, 4.3, -0.4], cls: 'grande' });
            const otra = T.etiqueta('', { en: [0, 3.7, -0.4] });
            let barra = null, sube = null;
            c.pct = () => Math.round((c.nuevo - 8000) / 8000 * 1000) / 10;
            c.pintaL = () => {
              [barra, sube].forEach(o => o && T.quita(o));
              barra = T.caja({ t: [1.2, H(8000), 1.2], c: 'a1', en: [1.4, H(8000) / 2, -0.4], redondo: 0.1 });
              const d = c.nuevo - 8000;
              if (d > 0) sube = T.caja({ t: [1.2, H(d), 1.2], c: 'd', en: [1.4, H(8000) + H(d) / 2, -0.4] });
              lee.texto(`subió ${miles(d)} · ${miles(d)} ÷ 8 000 = ${String(c.pct()).replace('.', ',')} %`);
              otra.texto(`(si divides entre el precio nuevo: ${String(Math.round(d / c.nuevo * 1000) / 10).replace('.', ',')} %)`);
            };
            T.camara([0, 4, 8.5], [0, 1.7, 0], 700);
            T.arrastra(tope, { eje: 'y', de: 8000, a: 12000, paso: 500, valor: 8500, nombre: 'Precio nuevo', texto: v => miles(v), mapa: H, al: v => { c.nuevo = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.nuevo === 10000, bien: 'Subió 2 000 sobre los 8 000 de antes: 2 000 ÷ 8 000 = 0,25, un 25 %. Siempre se divide entre el precio de antes.', resuelve(c) { c.nuevo = 10000; c.pintaL?.(); } },
        },
        8: {
          invita: 'Los precios suben muy rápido. Sube la tasa de interés del banco con el mando y mira qué les pasa a los créditos, a las compras y al empleo.',
          pon(T, c) {
            c.tasa = 4;
            const banco = T.grupo({ en: [-3.2, 0, -1] });
            T.caja({ t: [1.8, 0.2, 1.2], c: 'n1', en: [0, 0.1, 0], dentro: banco });
            [-0.6, 0, 0.6].forEach(x => T.cilindro({ r: 0.09, h: 0.9, c: 'blanco', en: [x, 0.65, 0], dentro: banco }));
            T.cono({ r: 1.05, h: 0.45, c: 'n1', en: [0, 1.32, 0], dentro: banco });
            T.etiqueta('banco', { obj: banco, off: [0, 2, 0] });
            const fila = [0, 1, 2, 3, 4, 5].map(k => persona(T, [-1.6 + k * 0.6, 0, -1], 'b'));
            const barras = [['compras', 'a'], ['subida de precios', 'd'], ['empleo', 'c']].map(([n, col], k) => {
              const b = T.caja({ t: [0.9, 1, 0.9], c: col, en: [1.4 + k * 1.3, 0.5, 1.2], redondo: 0.1 });
              b.userData.e = T.etiqueta(n, { en: [1.4 + k * 1.3, 0.1, 2], cls: 'num' });
              return b;
            });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3.2, 0.2, 1.6] });
            const lee = T.etiqueta('', { en: [0, 3.4, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const k = (c.tasa - 2) / 12;   // 0 con tasa baja, 1 con tasa alta
              fila.forEach((p, j) => T.anima(p, { opac: j < Math.round(6 - k * 5) ? 1 : 0.15 }, 300));
              [2.6 - k * 1.6, 2.8 - k * 2.2, 2.4 - k * 1.1].forEach((h, j) => T.anima(barras[j], { esc: [1, h, 1], en: [barras[j].position.x, h / 2, 1.2] }, 350));
              lee.texto(`tasa ${c.tasa} % · ${k < 0.4 ? 'crédito barato: mucha gente pide prestado' : k < 0.8 ? 'el crédito se encarece' : 'crédito caro: la gente aplaza compras'}`);
            };
            T.camara([0, 5, 8.5], [0, 0.9, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 2, a: 14, paso: 2, valor: 4, nombre: 'Tasa de interés', texto: v => `${v} %`, mapa: v => -4.2 + v * 0.18, al: v => { c.tasa = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.tasa >= 12, bien: 'Con la tasa alta el crédito se encarece, la gente aplaza compras y los precios suben más despacio. El costo: también se frenan el empleo y los negocios.', resuelve(c) { c.tasa = 12; c.pintaL?.(); } },
        },
      },
      'icf-sc-economia-3': {
        0: {
          invita: 'Toca el saco de café y después la caja de celulares. Mira hacia dónde viaja el barco en cada caso y en qué puerto le cobran al entrar.',
          pon(T, c) {
            c.viajes = {};
            const co = T.caja({ t: [3, 0.4, 3.6], c: 'c', en: [-3.4, 0.2, 0], redondo: 0.15 }), otro = T.caja({ t: [3, 0.4, 3.6], c: 'a', en: [3.4, 0.2, 0], redondo: 0.15 });
            T.etiqueta('Colombia', { obj: co, off: [0, 0.4, 2.1] }); T.etiqueta('otro país', { obj: otro, off: [0, 0.4, 2.1] });
            const aduanas = [-1.75, 1.75].map(x => T.caja({ t: [0.2, 1.1, 0.9], c: 'gris', en: [x, 0.55, 0], redondo: 0.2 }));
            const barco = T.grupo({ en: [0, 0, 0] });
            T.caja({ t: [1.1, 0.3, 0.6], c: 'blanco', en: [0, 0.15, 0], dentro: barco, redondo: 0.4 });
            T.caja({ t: [0.4, 0.3, 0.4], c: 'gris', en: [0, 0.45, 0], dentro: barco });
            const cafe = T.cilindro({ r: 0.35, h: 0.6, c: 'n1', en: [-3.8, 0.7, -0.6] });
            const cel = T.caja({ t: [0.6, 0.4, 0.6], c: 'b', en: [3.8, 0.6, -0.6], redondo: 0.2 });
            T.etiqueta('café', { obj: cafe, off: [0, 0.6, 0] }); T.etiqueta('celulares', { obj: cel, off: [0, 0.6, 0] });
            const viaje = (de, a, aduana, txt, k) => {
              c.viajes[k] = true; barco.position.set(de, 0, 0);
              T.anima(barco, { en: [a, 0, 0] }, 1600);
              T.brillo(aduanas[0], false); T.brillo(aduanas[1], false); T.brillo(aduanas[aduana], true, 'oro');
              T.dice(txt);
            };
            T.toca(cafe, () => viaje(-1.2, 1.2, 1, 'Colombia le vende café al otro país: exporta. El arancel lo cobra el país donde entra.', 'ex'));
            T.toca(cel, () => viaje(1.2, -1.2, 0, 'Colombia le compra celulares al otro país: importa. Al entrar, aquí se cobra el arancel.', 'im'));
            T.camara([0, 6.5, 7.5], [0, 0.4, 0], 700);
          },
          meta: { cumple: c => !!(c.viajes.ex && c.viajes.im), bien: 'Vender café afuera es exportar; comprar celulares afuera es importar. El arancel es un impuesto a lo que entra de afuera.', resuelve(c) { c.viajes = { ex: true, im: true }; } },
        },
        4: {
          invita: 'Un celular pasa por cinco paradas en distintos países antes de llegar a la tienda. Toca una parada para detenerla, mira qué le pasa a todo el camino y tócala otra vez para repararla.',
          pon(T, c) {
            c.rota = -1; c.probo = false;
            const nombres = ['diseño', 'chips', 'minerales de la batería', 'armado', 'tienda'];
            const pos = nombres.map((_, k) => [-4 + k * 2, 0, Math.sin(k * 0.9) * 1.2 - 0.3]);
            T.tubo(pos.map(([x, , z]) => [x, 0.05, z]), { r: 0.05, c: 'n1' });
            const paradas = nombres.map((n, k) => {
              const p = T.cilindro({ r: 0.5, h: 0.35, c: 'a', en: [pos[k][0], 0.18, pos[k][2]] });
              T.etiqueta(n, { obj: p, off: [0, 0.6, 0.6] });
              T.toca(p, () => {
                c.probo = true; c.rota = c.rota === k ? -1 : k;
                paradas.forEach((o, j) => T.color(o, j === c.rota ? 'bad' : 'a'));
                T.dice(c.rota < 0 ? 'Reparada: el camino vuelve a correr.' : `Se detuvo la parada de ${n}: todo lo que viene después espera.`);
              });
              return p;
            });
            const lee = T.etiqueta('', { en: [0, 2.8, -1.2], cls: 'grande' });
            let u = 0, antes = 0;
            const caja = T.caja({ t: [0.4, 0.3, 0.4], c: 'd', en: pos[0], redondo: 0.3 });
            T.cada(t => {
              const dt = Math.min(0.05, t - antes || 0); antes = t;
              const limite = c.rota < 0 ? 4.999 : c.rota;
              u = Math.min(limite, u + dt * 0.6); if (c.rota < 0 && u >= 4.99) u = 0;
              const i = Math.floor(u), f = u - i, a = pos[i], b = pos[Math.min(4, i + 1)];
              caja.position.set(a[0] + (b[0] - a[0]) * f, 0.6, a[2] + (b[2] - a[2]) * f);
              lee.texto(c.rota < 0 ? 'el celular avanza hacia la tienda' : 'retraso: el celular no llega');
            });
            T.camara([0, 6.5, 7.5], [0, 0.4, 0], 700);
          },
          meta: { cumple: c => c.probo && c.rota < 0, bien: 'Si una sola parada falla, el celular se retrasa en todo el mundo. Por eso se dice que está hecho en el mundo, aunque la caja nombre un solo país.', resuelve(c) { c.probo = true; c.rota = -1; } },
        },
        10: {
          invita: 'Con el tratado, los dos países bajan sus aranceles. Arrastra el mando hasta cero y mira quién gana y quién pierde ventas a cada lado.',
          pon(T, c) {
            c.arancel = 20;
            const H = v => v / 140 * 3;
            const bloques = [['zapato importado', 'a', -3], ['zapato hecho aquí', 'c', -1.4], ['café en el otro país', 'd', 1.8]].map(([n, col, x]) => {
              const b = T.caja({ t: [1.1, 1, 1.1], c: col, en: [x, 0.5, -0.4], redondo: 0.1 });
              b.userData.e = T.etiqueta(n, { en: [x, 0.1, 0.6], cls: 'num' });
              b.userData.v = T.etiqueta('', { obj: b, off: [0, 0.2, 0.7] });
              return b;
            });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.2, 2.2] });
            const lee = T.etiqueta('', { en: [0, 3.9, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const pi = 100 * (1 + c.arancel / 100), pl = 110;
              const ventasLocal = pi > pl ? 100 : pi === pl ? 60 : 25, ventasCafe = 140 - c.arancel * 2.5;
              [[pi, `precio ${pi}`], [pl * ventasLocal / 100, `vende ${ventasLocal} %`], [ventasCafe, `se venden ${Math.round(ventasCafe)}`]].forEach(([h, t], k) => {
                T.anima(bloques[k], { esc: [1, H(h), 1], en: [bloques[k].position.x, H(h) / 2, -0.4] }, 350);
                bloques[k].userData.v.texto(t);
              });
              lee.texto(`arancel ${c.arancel} % · ${c.arancel <= 5 ? 'lo importado llega más barato que lo de aquí' : 'lo importado sigue caro'}`);
            };
            T.camara([0, 4.5, 8.5], [0, 1.3, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 20, nombre: 'Arancel', texto: v => `${v} %`, mapa: v => -1.5 + v * 0.15, al: v => { c.arancel = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.arancel === 0, bien: 'Ganan los exportadores, que venden más café afuera, y los consumidores, que compran zapatos más baratos. Puede perder quien hace aquí lo mismo que ahora llega de afuera.', resuelve(c) { c.arancel = 0; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-fuentes.js
// Maqueta 3D del mundo «Fuentes y evidencias» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Un escritorio de
// investigador: bandejas para separar fuentes, una lupa que pasa sobre documentos, un afiche con su medidor de utilidad,
// barrios donde se toma una muestra, una encuesta que solo llega a quien tiene red, datos que pesan o no sobre una tesis, una
// caricatura que se exagera, un letrero irónico y una propuesta sostenida por columnas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas que se reparten en bandejas: cada toque pasa la ficha a la bandeja siguiente.
  function clasifica(T, g, items, bins, al) {
    const n = bins.length, ancho = 9 / n, bx = k => (k - (n - 1) / 2) * ancho, fx = i => (i - (items.length - 1) / 2) * 2.3;
    bins.forEach((b, k) => {
      const p = T.caja({ t: [ancho - 0.4, 0.14, 2.3], c: b.c || 'a3', en: [bx(k), 0.07, -1.25], dentro: g, redondo: 0.3 });
      T.etiqueta(b.t, { obj: p, off: [0, 0.3, -1.45], cls: 'grande' });
    });
    const est = items.map(() => -1);
    const fichas = items.map((it, i) => ficha(T, g, it.t, [fx(i), 0.3, 1.9], { c: 'b', t: [2.1, 0.3, 0.62] }));
    const coloca = () => {
      const cuenta = bins.map(() => 0);
      fichas.forEach((f, i) => {
        const k = est[i];
        T.anima(f, { en: k < 0 ? [fx(i), 0.3, 1.9] : [bx(k), 0.32, -2.05 + cuenta[k]++ * 0.78] }, 450, { resorte: true });
      });
    };
    fichas.forEach((f, i) => T.toca(f, () => { est[i] = (est[i] + 1) % n; coloca(); al?.(est); }));
    return { est, bien: () => items.every((it, i) => est[i] === it.ok), resuelve() { items.forEach((it, i) => { est[i] = it.ok; }); coloca(); al?.(est); } };
  }
  // Un papel sobre la mesa.
  const papel = (T, g, en, t = [1.6, 0.05, 2]) => T.caja({ t, c: 'blanco', en, dentro: g, redondo: 0.2 });

  TRES.escenas['icf-sc-fuentes'] = {
    titulo: 'Fuentes en 3D: arrastra para girar, toca los documentos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-fuentes-1': {
        // Primarias y secundarias en dos bandejas.
        2: {
          invita: 'Cuatro huellas hablan de una misma huelga. Toca cada una para pasarla a la bandeja de lo hecho en la época o a la de lo hecho mucho después.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { cl: clasifica(T, g, [
              { t: 'Diario de alguien que estuvo allí', ok: 0 },
              { t: 'Foto tomada ese día', ok: 0 },
              { t: 'Libro de historia de hoy', ok: 1 },
              { t: 'Película hecha 60 años después', ok: 1 },
            ], [{ t: 'De la época' }, { t: 'Hecha después', c: 'n1' }]) };
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'El diario y la foto son de la época: fuentes primarias. El libro y la película la cuentan después: secundarias. Ser primaria la hace cercana, no verdadera.', resuelve(c) { c.a.cl.resuelve(); } },
        },
        // La lupa: quién, para quién y para qué.
        4: {
          invita: 'Tres papeles hablan de un mismo lote. Arrastra la lupa sobre cada uno y lee para qué se escribió y qué dice de la tierra.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const docs = [
              { t: 'Aviso: «Tierra fértil y barata»', para: 'Para vender: le conviene decir que es buena' },
              { t: 'Carta a una hermana', para: 'Para contar: «el lote se inunda cada invierno»' },
              { t: 'Acta de gastos', para: 'Para dejar constancia: «se pagaron zanjas para secarlo»' },
            ];
            const ps = docs.map((d, k) => { const p = papel(T, g, [-3 + k * 3, 0.05, -0.6]); p.userData.e = T.etiqueta(d.t, { obj: p, off: [0, 0.3, -1.3] }); return p; });
            const lupa = T.grupo({ en: [-3, 1.2, -0.6], dentro: g });
            T.toro({ r: 0.75, grosor: 0.09, c: 'gris', rot: [Math.PI / 2, 0, 0], dentro: lupa });
            T.cilindro({ r: 0.72, h: 0.03, c: 'b1', opac: 0.35, dentro: lupa });
            T.cilindro({ r: 0.08, h: 1, c: 'gris', en: [0.9, 0, 0.6], rot: [Math.PI / 2, 0, -0.9], dentro: lupa });
            const lee = T.etiqueta('', { obj: lupa, off: [0, 1.2, 0], cls: 'grande' });
            T.arrastra(lupa, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lupa', texto: v => ['aviso', 'carta', 'acta'][v], mapa: v => -3 + v * 3, al: v => {
              a.vistos.add(v); lee.texto(docs[v].para);
              ps.forEach((p, k) => T.brillo(p, k === v, 'b'));
              if (a.vistos.size === 3) T.dice('La carta y el acta, sin interés en vender, desmienten el aviso.');
            } });
            T.camara([0, 6.5, 7], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'El aviso quería vender; la carta y el acta tenían otros fines y lo desmienten. Dos fuentes con propósitos distintos que coinciden pesan más.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // El mismo afiche, dos preguntas.
        8: {
          invita: 'Toca la perilla para cambiar la pregunta que le haces a este afiche oficial y mira cuánto sube o baja el medidor de lo que te sirve como prueba.',
          pon(T, c) {
            const a = c.a = { preg: 0, toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const afiche = T.caja({ t: [2.6, 3.2, 0.12], c: 'blanco', en: [-1.8, 1.7, -1], dentro: g, redondo: 0.1 });
            T.etiqueta('Afiche oficial: «En nuestro país nadie pasa hambre»', { obj: afiche, off: [0, 0.4, 0.2] });
            // medidor
            T.caja({ t: [0.6, 3, 0.6], c: 'gris', en: [2.2, 1.5, -1], dentro: g, opac: 0.3 });
            const barra = T.caja({ t: [0.5, 1, 0.5], c: 'b', en: [2.2, 0.5, -1], dentro: g });
            const lee = T.etiqueta('', { obj: barra, off: [0, 2.6, 0.4], cls: 'grande' });
            const perilla = T.cilindro({ r: 0.5, h: 0.3, c: 'a', en: [0.3, 0.15, 1.6], dentro: g });
            T.caja({ t: [0.1, 0.12, 0.45], c: 'blanco', en: [0, 0.2, 0.2], dentro: perilla });
            const preg = ['¿Había pobres en ese país?', '¿Qué quería mostrar el gobierno?'];
            const ePreg = T.etiqueta('', { obj: perilla, off: [0, 0.8, 0] });
            const pinta = () => {
              const h = a.preg ? 2.7 : 0.5;
              T.anima(barra, { esc: [1, h, 1], en: [2.2, h / 2, -1] }, 600, { resorte: true });
              T.anima(perilla, { rot: [0, a.preg ? -1.2 : 0, 0] }, 400);
              ePreg.texto(`Pregunta: ${preg[a.preg]}`);
              lee.texto(a.preg ? 'Sirve mucho: prueba directa' : 'Sirve poco: se hizo para convencer');
            };
            T.toca(perilla, () => { a.preg = 1 - a.preg; a.toques++; pinta(); });
            pinta();
            T.camara([0, 5.5, 8], [0, 1.3, -0.5], 800);
          },
          meta: { cumple: c => c.a.preg === 1, bien: 'El mismo afiche sirve poco para saber si había pobres y mucho para saber qué quería mostrar el gobierno: la utilidad de una fuente cambia con la pregunta.', resuelve(c) { c.a.preg = 1; c.a.toques = 1; } },
        },
      },
      'icf-sc-fuentes-2': {
        // Una cucharada de cada barrio.
        0: {
          invita: 'Una encuesta pregunta si la gente quiere más parques. Arrastra la cuchara de barrio en barrio, prueba en cada uno y compara los números que salen.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const barrios = [['Norte', 72], ['Centro', 55], ['Occidente', 46], ['Sur', 38]];
            const xs = [-3.3, -1.1, 1.1, 3.3];
            barrios.forEach(([n, p], k) => {
              const b = T.grupo({ en: [xs[k], 0, -0.8], dentro: g });
              T.caja({ t: [1.9, 0.1, 2.2], c: 'c3', en: [0, 0.05, 0], dentro: b, redondo: 0.2 });
              for (let i = 0; i < 6; i++) T.caja({ t: [0.45, 0.4 + (i % 3) * 0.25, 0.45], c: 'blanco', en: [-0.55 + (i % 3) * 0.55, 0.3, -0.5 + Math.floor(i / 3) * 0.9], dentro: b, redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.3, 1.5] });
            });
            const cuchara = T.grupo({ en: [xs[0], 1.6, -0.8], dentro: g });
            T.esfera({ r: 0.35, c: 'gris', esc: [1, 0.45, 1.3], dentro: cuchara });
            T.cilindro({ r: 0.06, h: 1.4, c: 'gris', en: [0, 0.3, 0.9], rot: [1.1, 0, 0], dentro: cuchara });
            const lee = T.etiqueta('', { obj: cuchara, off: [0, 1, 0], cls: 'grande' });
            T.arrastra(cuchara, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Barrio', texto: v => barrios[v][0], mapa: v => xs[v], al: v => {
              a.vistos.add(v); lee.texto(`${barrios[v][0]}: ${barrios[v][1]} % quiere más parques`);
              if (a.vistos.size === 4) T.dice('Cuatro barrios, cuatro números distintos.');
            } });
            T.camara([0, 6.5, 7.5], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 4, bien: 'Cada barrio dio un número distinto: una encuesta en un barrio prueba lo de ese barrio, no lo de toda la ciudad. La cucharada sirve si la sopa está revuelta.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistos.add(k)); } },
        },
        // La encuesta que solo llega a quien tiene red.
        4: {
          invita: 'Toca el botón azul para enviar por internet la pregunta «¿Tienes internet en casa?» a este barrio. Mira el resultado y después toca a alguien que no respondió.',
          pon(T, c) {
            const a = c.a = { enviada: false, fuera: false };
            const g = T.grupo(); mesa(T, g);
            const conRed = [0, 2, 3, 5, 7, 8, 10], gente = [];
            for (let k = 0; k < 12; k++) {
              const p = persona(T, g, [-3.6 + (k % 6) * 1.2, 0, -1.4 + Math.floor(k / 6) * 1.6], 'a1', 1);
              if (conRed.includes(k)) T.cono({ r: 0.1, h: 0.3, c: 'b', en: [0, 1, 0], dentro: p });
              gente.push(p);
            }
            const boton = T.cilindro({ r: 0.5, h: 0.3, c: 'b', en: [3.4, 0.15, 2], dentro: g });
            T.etiqueta('Enviar encuesta', { obj: boton, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: boton, off: [-3.4, 3, -3.2], cls: 'grande' });
            T.toca(boton, () => {
              a.enviada = true;
              gente.forEach((p, k) => { if (conRed.includes(k)) { T.color(p, 'c'); T.anima(p, { en: [p.position.x, 0.3, p.position.z] }, 400, { resorte: true }); } });
              lee.texto('Respondieron 7 · «Sí»: 100 %');
            });
            gente.forEach((p, k) => { if (!conRed.includes(k)) T.toca(p, () => { if (!a.enviada) return T.dice('Primero envía la encuesta.'); a.fuera = true; T.dice('A esta persona nunca le llegó la encuesta: no tiene red.'); T.brillo(p, true, 'gris'); }); });
            T.camara([0, 6, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.enviada && c.a.fuera, bien: 'El resultado dio cien por ciento porque solo respondieron quienes tenían red. El dato es exacto; la conclusión sobre todo el barrio, falsa.', resuelve(c) { c.a.enviada = true; c.a.fuera = true; } },
        },
        // Apoya, debilita o no pesa.
        8: {
          invita: 'Tesis: el semáforo nuevo bajó los atropellos en la esquina. Toca cada dato para llevarlo a su bandeja: apoya, debilita o no pesa. La balanza de atrás se inclina con tus datos.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            const bz = T.grupo({ en: [0, 0, -2.6], dentro: g });
            T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: bz });
            const brazo = T.grupo({ en: [0, 1.65, 0], dentro: bz });
            T.caja({ t: [3, 0.08, 0.1], c: 'blanco', dentro: brazo });
            T.etiqueta('Tesis: el semáforo bajó los atropellos', { obj: brazo, off: [0, 0.6, 0], cls: 'grande' });
            c.a = { cl: clasifica(T, g, [
              { t: 'Los atropellos bajaron de 12 a 5', ok: 0 },
              { t: 'Ese mes llegó un policía de tránsito', ok: 1 },
              { t: 'El semáforo es plateado', ok: 2 },
            ], [{ t: 'Apoya' }, { t: 'Debilita', c: 'n1' }, { t: 'No pesa', c: 'gris' }], est => {
              const peso = est.filter(k => k === 0).length - est.filter(k => k === 1).length;
              T.anima(brazo, { rot: [0, 0, peso * 0.18] }, 600, { resorte: true });
            }) };
            T.camara([0, 6.5, 8], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'Bajar de 12 a 5 apoya; el policía es otra explicación posible y la debilita; el color no dice nada de atropellos. Un dato verdadero no siempre sirve para la tesis.', resuelve(c) { c.a.cl.resuelve(); } },
        },
      },
      'icf-sc-fuentes-3': {
        // Exagerar como un caricaturista.
        0: {
          invita: 'Un político y la gente del barrio, todos del mismo tamaño. Mueve el mando de la exageración como lo haría un caricaturista y mira qué opinión empieza a decir el dibujo.',
          pon(T, c) {
            const a = c.a = { x: 1 };
            const g = T.grupo(); mesa(T, g);
            const pol = T.grupo({ en: [-1.5, 0, -0.5], dentro: g });
            T.cilindro({ r: 0.3, r2: 0.4, h: 1, c: 'a', en: [0, 0.5, 0], dentro: pol });
            T.esfera({ r: 0.28, c: 'blanco', en: [0, 1.25, 0], dentro: pol });
            T.caja({ t: [0.12, 0.1, 0.5], c: 'n1', en: [0, 0.92, 0.32], dentro: pol });   // corbata
            const gente = [[1, 0], [1.8, 0.6], [2.6, -0.3], [3.3, 0.5], [2.2, 1.4]].map(([x, z]) => persona(T, g, [x, 0, z], 'c', 1.6));
            const lee = T.etiqueta('', { obj: pol, off: [0, 0.5, 1.8], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 1, a: 4, valor: 1, nombre: 'Exageración', texto: v => `×${v}`, al: v => {
              a.x = v;
              T.anima(pol, { esc: v }, 600, { resorte: true });
              gente.forEach(p => T.anima(p, { esc: 1.6 / v }, 600));
              lee.texto(v === 4 ? 'Gigante frente a una gente diminuta' : v > 1 ? 'Se agranda…' : 'Un dibujo que todavía no opina');
            } });
            T.camara([0.5, 6, 9], [0.3, 1.6, 0], 800);
          },
          meta: { cumple: c => c.a.x === 4, bien: 'Al agrandar al político y achicar a la gente, el dibujo opina: muestra a alguien que se siente por encima de los demás. La caricatura exagera lo que critica.', resuelve(c) { c.a.x = 4; } },
        },
        // El letrero que choca con la escena.
        4: {
          invita: 'Mira este parque pelado, con troncos cortados y tierra seca. Toca el letrero para cambiar su frase y busca la que choca con lo que se ve.',
          pon(T, c) {
            const a = c.a = { frase: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8, 0.1, 4.2], c: 'gris', en: [0, 0.05, -0.2], dentro: g, redondo: 0.2 });
            [[-3, -1.2], [-1.4, 0.8], [0.4, -1.4], [1.8, 0.6], [3.2, -0.9], [-2.4, 1.5]].forEach(([x, z]) => T.cilindro({ r: 0.25, r2: 0.3, h: 0.3, c: 'n1', en: [x, 0.25, z], dentro: g }));
            T.caja({ t: [1.6, 0.2, 0.4], c: 'gris', en: [-0.5, 0.4, 1.3], dentro: g });   // una banca
            const poste = T.grupo({ en: [2.6, 0, 1.6], dentro: g });
            T.cilindro({ r: 0.07, h: 2.2, c: 'gris', en: [0, 1.1, 0], dentro: poste });
            const tabla = T.caja({ t: [2.4, 0.9, 0.1], c: 'blanco', en: [0, 2.2, 0], dentro: poste, redondo: 0.1 });
            const frases = ['Parque sin árboles', '¡Bienvenidos al pulmón verde de la ciudad!', 'Prohibido pisar la tierra'];
            const e = T.etiqueta(frases[0], { obj: tabla, off: [0, 0, 0.15] });
            T.toca(tabla, () => { a.frase = (a.frase + 1) % frases.length; e.texto(frases[a.frase]); T.anima(tabla, { rot: [0, a.frase * 0.08, 0] }, 300, { resorte: true }); });
            T.camara([0, 5.5, 8.5], [0.5, 1, 0], 800);
          },
          meta: { cumple: c => c.a.frase === 1, bien: '«Pulmón verde» sobre un parque pelado: la frase choca con la escena y el lector entiende lo contrario. Eso es ironía.', resuelve(c) { c.a.frase = 1; } },
        },
        // ¿Qué columna sostiene la propuesta?
        8: {
          invita: 'Esta propuesta descansa sobre tres columnas de un discurso. Toca una columna para quitarla o ponerla y busca cuáles puedes quitar sin que la propuesta se caiga.',
          pon(T, c) {
            const a = c.a = { col: [true, true, true] };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Cita de un famoso', 'Dato que se puede revisar', 'Ataque al rival'];
            const xs = [-2.4, 0, 2.4], altos = [2, 2.4, 2];   // solo la del dato llega hasta la plataforma
            const cols = nombres.map((n, k) => {
              const o = T.cilindro({ r: 0.32, h: altos[k], c: k === 1 ? 'b' : 'a3', en: [xs[k], altos[k] / 2, 0], dentro: g });
              o.userData.e = T.etiqueta(n, { obj: o, off: [0, -altos[k] / 2 - 0.2, 0.8] });
              T.toca(o, () => { a.col[k] = !a.col[k]; pinta(); });
              return o;
            });
            const plat = T.caja({ t: [6.4, 0.3, 1.6], c: 'blanco', en: [0, 2.55, 0], dentro: g, redondo: 0.2 });
            const lee = T.etiqueta('Propuesta: más rutas de bus al barrio', { obj: plat, off: [0, 0.7, 0], cls: 'grande' });
            function pinta() {
              cols.forEach((o, k) => T.anima(o, { en: [xs[k], altos[k] / 2, a.col[k] ? 0 : 1.6], opac: a.col[k] ? 1 : 0.3 }, 450));
              const firme = a.col[1];
              T.anima(plat, { en: [0, firme ? 2.55 : 1.2, 0], rot: [0, 0, firme ? 0 : 0.35] }, 700, { resorte: firme });
              lee.texto(firme ? 'Propuesta: más rutas de bus al barrio' : 'Sin el dato, la propuesta se cae');
            }
            T.camara([0, 5, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => !c.a.col[0] && !c.a.col[2] && c.a.col[1], bien: 'Sin la cita y sin el ataque, la propuesta sigue en pie: la sostiene el dato que se puede revisar. Citar a alguien famoso adorna, pero no prueba.', resuelve(c) { c.a.col = [false, true, false]; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-geografia.js
// Maqueta 3D del mundo «Geografía y territorio» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: un tablero con las seis regiones, una montaña con un caminante y un termómetro, un terreno a escala
// donde se cuenta la densidad, un bosque que se tala y crece, la mesa de tres patas de lo sostenible y una cuenca con un
// pueblo río abajo. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  function arbol(T, g, en, esc = 1) {
    const a = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.06, h: 0.35, c: 'gris', en: [0, 0.17, 0], dentro: a });
    T.cono({ r: 0.28, h: 0.7, c: 'c', en: [0, 0.65, 0], dentro: a });
    return a;
  }
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  TRES.escenas['icf-sc-geografia'] = {
    titulo: 'Geografía en 3D: arrastra para girar, toca las regiones y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-geografia-1': {
        // Las seis regiones naturales como piezas de un tablero.
        1: {
          invita: 'Este tablero tiene seis piezas, una por cada región natural de Colombia. Toca cada pieza para levantarla y leer su nombre y lo que la distingue.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const regiones = [
              { n: 'Caribe', d: 'llanuras calientes y ciénagas', en: [0.6, -2.1], t: [4.2, 0.3, 1.2], c: 'b' },
              { n: 'Pacífica', d: 'una de las zonas más lluviosas del planeta', en: [-2.6, 0], t: [1, 0.3, 3], c: 'c' },
              { n: 'Andina', d: 'tres cordilleras y la mayoría de la gente', en: [-0.9, 0], t: [2.2, 0.3, 3], c: 'a' },
              { n: 'Orinoquía', d: 'los Llanos: sabanas planas', en: [1.8, -0.4], t: [2.8, 0.3, 2], c: 'd' },
              { n: 'Amazonía', d: 'selva: la más grande y la menos poblada', en: [1, 1.9], t: [3.6, 0.3, 1.6], c: 'c3' },
              { n: 'Insular', d: 'San Andrés, Providencia y Santa Catalina', en: [-4, -2.4], t: [0.5, 0.3, 0.5], c: 'b' },
            ];
            const piezas = regiones.map((r, k) => {
              const p = T.grupo({ en: [r.en[0], 0, r.en[1]], dentro: g });
              T.caja({ t: r.t, c: r.c, en: [0, 0.15, 0], dentro: p, redondo: 0.2 });
              if (r.n === 'Andina') [-0.6, 0, 0.6].forEach((x, i) => T.cono({ r: 0.35, h: 0.8 + i * 0.1, c: 'gris', en: [x, 0.7, -0.8 + i * 0.8], dentro: p }));
              p.userData.e = T.etiqueta('?', { obj: p, off: [0, 1.1, 0] });
              T.toca(p, () => {
                a.vistas.add(k);
                piezas.forEach((o, j) => { T.anima(o, { en: [regiones[j].en[0], j === k ? 0.5 : 0, regiones[j].en[1]] }, 450, { resorte: true }); o.userData.e.texto(j === k ? `${regiones[j].n}: ${regiones[j].d}` : a.vistas.has(j) ? regiones[j].n : '?'); });
              });
              return p;
            });
            T.camara([0, 8, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 6, bien: 'Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular: seis regiones con relieve, clima y gente distintos. La Andina reúne las tres cordilleras.', resuelve(c) { [0, 1, 2, 3, 4, 5].forEach(k => c.a.vistas.add(k)); } },
        },
        // La montaña y el termómetro.
        4: {
          invita: 'Al pie de la montaña el termómetro marca 28 grados. Arrastra al caminante montaña arriba y mira el termómetro. Busca la altura donde marca 16 grados.',
          pon(T, c) {
            const a = c.a = { h: 0 };
            const g = T.grupo(); mesa(T, g);
            const R = 3, H = 4;
            T.cono({ r: R, h: H, c: 'c3', en: [-1, H / 2, 0], dentro: g });
            T.cono({ r: 0.6, h: 0.8, c: 'blanco', en: [-1, H - 0.4, 0], dentro: g });
            // regla de altura con su perilla
            T.cilindro({ r: 0.04, h: 4.2, c: 'gris', en: [2.6, 2.1, 1.2], dentro: g });
            for (let k = 0; k <= 4; k++) { const m = T.caja({ t: [0.3, 0.03, 0.03], c: 'gris', en: [2.6, k, 1.2], dentro: g }); T.etiqueta(`${fmt(k * 1000)} m`, { obj: m, off: [0.7, 0, 0], cls: 'num' }); }
            const pomo = T.esfera({ r: 0.2, c: 'blanco', en: [2.6, 0, 1.2], dentro: g });
            const cam = persona3(T, g);
            // termómetro
            T.cilindro({ r: 0.22, h: 3.2, c: 'blanco', en: [4, 1.7, -0.5], dentro: g, opac: 0.35 });
            T.esfera({ r: 0.32, c: 'oro', en: [4, 0.32, -0.5], dentro: g, brillo: true });
            const mercurio = T.cilindro({ r: 0.12, h: 1, c: 'oro', en: [4, 0.5, -0.5], dentro: g, brillo: true });
            const lee = T.etiqueta('', { obj: mercurio, off: [0, 2.6, 0], cls: 'grande' });
            T.arrastra(pomo, { eje: 'y', de: 0, a: 4000, paso: 500, valor: 0, nombre: 'Altura', texto: v => `${fmt(v)} m`, mapa: v => v / 1000, al: v => {
              a.h = v; const y = v / 1000, r = R * (1 - y / H) + 0.15;
              cam.position.set(-1 + r * 0.7, y, r * 0.7);
              const t = 28 - 6 * v / 1000, hm = 0.2 + t / 28 * 2.6;
              mercurio.scale.set(1, hm, 1); mercurio.position.y = 0.4 + hm / 2;
              lee.texto(`${+t.toFixed(1)} °C`);
            } });
            T.camara([1.5, 5, 9], [0.6, 1.7, 0], 800);
          },
          meta: { cumple: c => c.a.h === 2000, bien: 'Subiste 2 000 metros y bajaron 12 grados: unos seis grados menos por cada mil metros. Cerca del ecuador, el clima cambia sobre todo con la altura.', resuelve(c) { c.a.h = 2000; } },
        },
        // Escala y densidad en un terreno que se estira.
        11: {
          invita: 'Este terreno está dibujado en un mapa a escala 1 : 100 000 y en él viven 18 000 personas. Estira su ancho con el mando y busca cuándo la densidad llega a 3 000 personas por km².',
          pon(T, c) {
            const a = c.a = { w: 1 };
            const g = T.grupo(); mesa(T, g);
            const terreno = T.caja({ t: [1, 0.16, 2], c: 'c3', en: [-4 + 0.5, 0.08, 0], dentro: g, redondo: 0.1 });
            T.particulas(36, { r: 0.07, c: 'd', dentro: g, ini: () => [0, 0.2, 0], mueve: (q, t, k) => { const fx = ((k * 0.618) % 1), fz = ((k * 0.381 + 0.17) % 1); q.set(-4 + 0.1 + fx * (a.w - 0.2), 0.24, -0.9 + fz * 1.8); } });
            const lee = T.etiqueta('', { obj: terreno, off: [0, 2.2, -1.4], cls: 'grande' });
            const lado = T.etiqueta('', { obj: terreno, off: [0, 0.6, 1.5] });
            riel(T, g, { x0: -3.5, x1: 1.5, z: 2.6, de: 1, a: 5, valor: 1, nombre: 'Ancho en el mapa', texto: v => `${v} cm`, al: v => {
              a.w = v;
              terreno.scale.set(v, 1, 1); terreno.position.x = -4 + v / 2;
              lado.texto(`mapa: ${v} cm × 2 cm → real: ${v} km × 2 km`);
              lee.texto(`$\\frac{18\\,000}{${v * 2}\\text{ km}^2} = ${String(18000 / (v * 2)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')}$ por km²`);
            } });
            T.camara([0, 7, 7], [-1.2, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.w === 3, bien: 'Cada centímetro del mapa es un kilómetro: 3 km por 2 km son 6 km², y 18 000 entre 6 da 3 000 personas por km². Primero se pasa cada lado a kilómetros.', resuelve(c) { c.a.w = 3; } },
        },
      },
      'icf-sc-geografia-2': {
        // Un bosque que crece y se tala.
        2: {
          invita: 'Este bosque gana 3 árboles por año. Mueve el mando de la tala y mira cómo queda dentro de diez años. Busca la tala más grande con la que el bosque no se encoge.',
          pon(T, c) {
            const a = c.a = { tala: 5 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8.6, 0.12, 4], c: 'c3', en: [0, 0.06, -0.4], dentro: g, redondo: 0.2 });
            const arboles = Array.from({ length: 40 }, (_, k) => arbol(T, g, [-3.8 + (k % 10) * 0.85, 0.1, -2 + Math.floor(k / 10) * 0.95], 0.9));
            const lee = T.etiqueta('', { obj: arboles[4], off: [0.4, 1.6, -0.6], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.5, de: 0, a: 6, valor: 5, nombre: 'Tala por año', texto: v => `${v} árboles`, al: v => {
              a.tala = v; const n = Math.max(0, Math.min(40, 20 + 10 * (3 - v)));
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.9 : 0.01 }, 500));
              lee.texto(`Hoy 20 árboles · en 10 años: ${n}${n === 0 ? ': se acabó' : n < 20 ? ': se encoge' : ''}`);
            } });
            T.camara([0, 7, 7.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.tala === 3, bien: 'Talando lo mismo que crece, 3 por año, el bosque se mantiene. Si se saca más de lo que vuelve, se acaba, aunque sea renovable.', resuelve(c) { c.a.tala = 3; } },
        },
        // La mesa de tres patas.
        4: {
          invita: 'Esta mesa es un proyecto y sus patas son economía, sociedad y ambiente. Toca las patas para quitarlas o ponerlas y mira cuándo la mesa se sostiene derecha.',
          pon(T, c) {
            const a = c.a = { patas: [true, true, false], toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Economía', 'Sociedad', 'Ambiente'], col = ['a', 'b', 'c'];
            const tabla = T.grupo({ en: [0, 1.6, 0], dentro: g });
            T.cilindro({ r: 2, h: 0.2, c: 'blanco', en: [0, 0, 0], dentro: tabla });
            const lee = T.etiqueta('', { obj: tabla, off: [0, 1.4, 0], cls: 'grande' });
            const pos = [0, 1, 2].map(k => { const ang = -Math.PI / 2 + k * 2 * Math.PI / 3; return [Math.cos(ang) * 1.4, Math.sin(ang) * 1.4]; });
            const patas = nombres.map((n, k) => {
              const p = T.cilindro({ r: 0.16, h: 1.5, c: col[k], en: [pos[k][0], 0.75, pos[k][1]], dentro: g });
              p.userData.e = T.etiqueta(n, { obj: p, off: [0, -0.4, 0.6] });
              T.toca(p, () => { a.patas[k] = !a.patas[k]; a.toques++; pinta(); });
              return p;
            });
            function pinta() {
              patas.forEach((p, k) => T.anima(p, { en: [pos[k][0] * (a.patas[k] ? 1 : 2), 0.75, pos[k][1] * (a.patas[k] ? 1 : 2)], opac: a.patas[k] ? 1 : 0.35 }, 450));
              const falta = a.patas.findIndex(b => !b);
              const rot = falta < 0 ? [0, 0, 0] : [pos[falta][1] * 0.12, 0, -pos[falta][0] * 0.12];
              T.anima(tabla, { rot, en: [0, falta < 0 ? 1.6 : 1.45, 0] }, 600, { resorte: true });
              lee.texto(falta < 0 ? 'Se sostiene: sostenible' : `Cojea: falta ${nombres[falta].toLowerCase()}`);
            }
            pinta();
            T.camara([0, 5.5, 7.5], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.patas.every(Boolean) && c.a.toques >= 1, bien: 'Solo con las tres patas la mesa queda derecha: un proyecto es sostenible si cuida a la vez la economía, la gente y el ambiente.', resuelve(c) { c.a.patas = [true, true, true]; c.a.toques = 1; } },
        },
        // Una cuenca: lo que se tala arriba le llega al pueblo de abajo.
        8: {
          invita: 'Arriba de la cuenca hay bosque y abajo un pueblo junto al río. Mueve el mando del bosque de la parte alta hasta los dos extremos y mira cómo le llega el agua al pueblo.',
          pon(T, c) {
            const a = c.a = { bosque: 50, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [3.6, 2, 4.6], c: 'c3', en: [-3, 1, -0.3], dentro: g, redondo: 0.1 });   // la parte alta
            T.caja({ t: [3, 1, 4.6], c: 'c3', en: [-0.1, 0.5, -0.3], dentro: g, redondo: 0.1 });  // la ladera
            T.tubo([[-3.5, 2.05, -0.3], [-1.6, 1.4, -0.1], [0, 1.05, 0.2], [1.6, 0.25, 0.4], [3.6, 0.2, 0.6]], { r: 0.12, c: 'a', dentro: g });
            const arboles = Array.from({ length: 16 }, (_, k) => arbol(T, g, [-4.4 + (k % 4) * 0.85, 2, -2.1 + Math.floor(k / 4) * 1], 0.8));
            const potrero = T.caja({ t: [3.4, 0.04, 4.4], c: 'd', en: [-3, 2.02, -0.3], dentro: g, opac: 0 });
            // el pueblo y el nivel del río a su lado
            [[2.6, -1.2], [3.4, -1.5], [3.8, -0.6]].forEach(([x, z]) => { T.caja({ t: [0.6, 0.5, 0.6], c: 'blanco', en: [x, 0.25, z], dentro: g }); T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [x, 0.7, z], rot: [0, Math.PI / 4, 0], dentro: g }); });
            const agua = T.caja({ t: [2.4, 0.1, 1.2], c: 'a', en: [3, 0.1, 1], dentro: g, opac: 0.8 });
            const lee = T.etiqueta('', { obj: agua, off: [0, 2.4, -1.6], cls: 'grande' });
            T.cada(t => { const amp = (100 - a.bosque) / 100; agua.scale.y = 1 + amp * 5 * (0.5 + 0.5 * Math.sin(t * 1.1)); agua.position.y = 0.05 + agua.scale.y * 0.05; });
            riel(T, g, { x0: -4, x1: -0.5, z: 2.6, de: 0, a: 100, paso: 25, valor: 50, nombre: 'Bosque arriba', texto: v => `${v} %`, al: (v, desde) => {
              a.bosque = v; if (desde !== 'ini') a.vistos.add(v);
              const n = Math.round(16 * v / 100);
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.8 : 0.01 }, 500));
              T.anima(potrero, { opac: (100 - v) / 160 }, 500);
              lee.texto(v >= 75 ? 'Pueblo: agua pareja todo el año' : v <= 25 ? 'Pueblo: sequías y crecientes' : 'Pueblo: el río sube y baja');
            } });
            T.camara([1, 6.5, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.has(0) && c.a.vistos.has(100), bien: 'Quien tala arriba gana el potrero; el costo baja con el agua y lo paga el pueblo. Por eso se mira la cuenca entera, no solo un predio.', resuelve(c) { c.a.vistos.add(0); c.a.vistos.add(100); } },
        },
      },
    },
  };

  // Un caminante con morral.
  function persona3(T, g) {
    const p = T.grupo({ dentro: g });
    T.cilindro({ r: 0.12, r2: 0.17, h: 0.5, c: 'd', en: [0, 0.25, 0], dentro: p });
    T.esfera({ r: 0.13, c: 'blanco', en: [0, 0.62, 0], dentro: p });
    T.caja({ t: [0.2, 0.25, 0.12], c: 'a', en: [0, 0.35, -0.16], dentro: p });
    p.position.set(1.1, 0, 2.1);
    return p;
  }
})();
;
//#archivo js/tres-icf-sc-historia.js
// Maqueta 3D del mundo «Historia de Colombia» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Sobre una mesa de
// historiador, cada acto arma su propia pieza: la pirámide colonial, la marcha comunera sobre el relieve, líneas de tiempo con
// cursor, el péndulo entre federalismo y centralismo, el mapa que se encoge, los alfileres del siglo XX, la silla del Frente
// Nacional y el plebiscito de 2016. Lo que arma un acto (dentro de su grupo `g`) se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  // Riel al frente de la mesa con una perilla que se arrastra en x (y su deslizador accesible).
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  // Ficha con su letrero encima.
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  // Una persona de juguete: cuerpo y cabeza.
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  // Fichas que se reparten en bandejas: cada toque pasa la ficha a la bandeja siguiente.
  function clasifica(T, g, items, bins, al) {
    const n = bins.length, ancho = 9 / n, bx = k => (k - (n - 1) / 2) * ancho, fx = i => (i - (items.length - 1) / 2) * 2.2;
    bins.forEach((b, k) => {
      const p = T.caja({ t: [ancho - 0.4, 0.14, 2.3], c: b.c || 'a3', en: [bx(k), 0.07, -1.25], dentro: g, redondo: 0.3 });
      T.etiqueta(b.t, { obj: p, off: [0, 0.3, -1.45], cls: 'grande' });
    });
    const est = items.map(() => -1);
    const fichas = items.map((it, i) => ficha(T, g, it.t, [fx(i), 0.3, 1.9], { c: 'b', t: [2, 0.3, 0.62] }));
    const coloca = () => {
      const cuenta = bins.map(() => 0);
      fichas.forEach((f, i) => {
        const k = est[i];
        T.anima(f, { en: k < 0 ? [fx(i), 0.3, 1.9] : [bx(k), 0.32, -2.05 + cuenta[k]++ * 0.78] }, 450, { resorte: true });
      });
    };
    fichas.forEach((f, i) => T.toca(f, () => { est[i] = (est[i] + 1) % n; coloca(); al?.(est); }));
    return { est, bien: () => items.every((it, i) => est[i] === it.ok), resuelve() { items.forEach((it, i) => { est[i] = it.ok; }); coloca(); } };
  }
  // Una mesa oscura de fondo para cada acto.
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

  // --- historia 2: el país de regiones y capital ---
  function pais(T, g, en = [0, 0, 0]) {
    const p = T.grupo({ en, dentro: g });
    const cap = T.cilindro({ r: 0.55, h: 1, c: 'a', en: [0, 0.5, 0], dentro: p });
    const regs = Array.from({ length: 9 }, (_, k) => {
      const ang = (k / 9) * Math.PI * 2;
      return T.caja({ t: [0.8, 1, 0.8], c: 'c', en: [Math.cos(ang) * 2.6, 0.5, Math.sin(ang) * 1.9], dentro: p, redondo: 0.2 });
    });
    const etqCap = T.etiqueta('capital', { obj: cap, off: [0, 1.6, 0] });
    const etq = T.etiqueta('', { obj: p, off: [0, 3.3, 0], cls: 'grande' });
    // v: 0 = todo en las regiones … 4 = todo en la capital
    const pinta = v => {
      const hc = 0.4 + v * 0.55, hr = 1.7 - v * 0.35;
      T.anima(cap, { esc: [1, hc, 1], en: [0, hc / 2, 0] }, 500, { resorte: true });
      regs.forEach(r => T.anima(r, { esc: [1, hr, 1], en: [r.position.x, hr / 2, r.position.z] }, 500, { resorte: true }));
      etqCap.texto(v >= 3 ? 'la capital decide' : 'capital');
      etq.texto(v === 0 ? 'Cada estado: sus leyes y su ejército' : v === 4 ? 'Las regiones obedecen a la capital' : '');
    };
    return { p, pinta };
  }

  TRES.escenas['icf-sc-historia'] = {
    titulo: 'Historia de Colombia en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-historia-1': {
        // La pirámide colonial: cada escalón dice quién estaba ahí.
        4: {
          invita: 'Esta pirámide es la sociedad de la Colonia. Toca cada escalón para leer quién estaba ahí y busca el de quienes tenían tierras y minas, pero casi nunca mandaban.',
          pon(T, c) {
            const a = c.a = { elegido: -1 };
            const g = T.grupo(); mesa(T, g);
            const capas = [
              ['Peninsulares', 'nacidos en España: los cargos altos', 'a'],
              ['Criollos', 'hijos de españoles nacidos aquí: tierras y minas, sin cargos altos', 'b'],
              ['Mestizos', 'artesanos, campesinos, pequeños comerciantes', 'c'],
              ['Indígenas', 'tributo y resguardos', 'a1'],
              ['Africanos esclavizados', 'sin libertad: minas, haciendas y casas', 'a3'],
            ];
            const esc = capas.map(([nom, que, col], i) => {
              const w = 2 + i * 1.5, y = (capas.length - 1 - i) * 0.62 + 0.31;
              const b = T.caja({ t: [w, 0.58, 2.4], c: col, en: [0, y, 0], dentro: g, redondo: 0.15 });
              b.userData.e = T.etiqueta(nom, { obj: b, off: [w / 2 + 0.9, 0, 0] });
              T.toca(b, () => {
                a.elegido = i;
                esc.forEach((o, j) => T.anima(o, { en: [0, o.position.y, j === i ? 0.7 : 0] }, 350, { resorte: true }));
                esc.forEach((o, j) => o.userData.e.texto(j === i ? `${capas[j][0]}: ${capas[j][1]}` : capas[j][0]));
              });
              return b;
            });
            T.camara([1.5, 5.5, 8.5], [0.8, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.elegido === 1, bien: 'Los criollos: hijos de españoles nacidos aquí, con riqueza pero sin los cargos altos. Ese reclamo pesará mucho en 1810.', resuelve(c) { c.a.elegido = 1; } },
        },
        // La marcha comunera sobre el relieve, parada por parada.
        10: {
          invita: 'Este es el camino de los comuneros sobre el relieve. Arrastra la perilla para mover la marcha parada por parada, desde El Socorro, y lee qué pasó en cada lugar.',
          pon(T, c) {
            const a = c.a = { parada: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.12, 5.2], c: 'c3', en: [0, 0.06, -0.1], dentro: g, redondo: 0.2 });
            // la cordillera, al occidente del camino
            [[-3.6, -1.8, 1.3], [-2.6, -0.6, 1.6], [-3.8, 0.9, 1.2], [-2.2, 1.6, 1], [0.2, -2.2, 1.1], [-1.2, -1.6, 1.4]].forEach(([x, z, h]) => T.cono({ r: 0.9, h, c: 'gris', en: [x, h / 2 + 0.1, z], dentro: g }));
            const paradas = [
              { en: [3, 0.2, -2], t: 'El Socorro, marzo de 1781: Manuela Beltrán rompe el edicto' },
              { en: [1.5, 0.2, -0.9], t: 'Puente Real, mayo: vencen a una pequeña tropa del gobierno' },
              { en: [-0.6, 0.2, 0.9], t: 'Zipaquirá, junio: el gobierno firma y baja impuestos' },
            ];
            T.tubo([...paradas.map(p => p.en), [-1.4, 0.2, 1.8]], { r: 0.05, c: 'b', dentro: g });
            const marcas = paradas.map((p, k) => { const m = T.cilindro({ r: 0.22, h: 0.2, c: 'a', en: p.en, dentro: g }); m.userData.e = T.etiqueta(p.t, { obj: m, off: [0, 0.9, 0] }); m.userData.e.ver(k === 0); return m; });
            const sf = T.cilindro({ r: 0.26, h: 0.3, c: 'a3', en: [-1.4, 0.25, 1.8], dentro: g });
            T.etiqueta('Santafé, la capital', { obj: sf, off: [0, 0.7, 0] });
            // la marcha: un puñado de personas que crece
            const marcha = T.grupo({ en: paradas[0].en, dentro: g });
            [[0, 0], [0.35, 0.2], [-0.35, 0.2], [0.15, -0.35], [-0.2, -0.3]].forEach(([x, z]) => persona(T, marcha, [x, 0.05, z], 'd', 0.7));
            const cuenta = T.etiqueta('cientos', { obj: marcha, off: [0, 1.5, 0], cls: 'num' });
            riel(T, g, { x0: 1, x1: 4, z: 2.6, de: 0, a: 2, valor: 0, nombre: 'Marcha', texto: v => ['El Socorro', 'Puente Real', 'Zipaquirá'][v], al: v => {
              a.parada = v;
              T.anima(marcha, { en: paradas[v].en, esc: 1 + v * 0.35 }, 900);
              marcas.forEach((m, k) => m.userData.e.ver(k === v));
              cuenta.texto(v ? 'miles' : 'cientos');
            } });
            T.camara([1.5, 7, 7.5], [0.5, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.parada === 2, bien: 'En Zipaquirá el gobierno firmó para frenarlos y después anuló lo firmado. Los comuneros pedían bajar impuestos, no separarse del rey.', resuelve(c) { c.a.parada = 2; } },
        },
        // Línea de tiempo con cursor: contar años y ver lo que permanece.
        14: {
          invita: 'La línea va de 1781 a 1851. Arrastra el cursor año por año y lee cuántos años pasaron. Busca el hecho que muestra algo que siguió igual después de Boyacá.',
          pon(T, c) {
            const a = c.a = { anio: 1781 };
            const g = T.grupo(); mesa(T, g);
            const X = y => -4.5 + (y - 1781) / 70 * 9;
            T.caja({ t: [9.6, 0.16, 0.3], c: 'gris', en: [0, 0.12, 0.4], dentro: g });
            const hechos = [[1781, 'Comuneros', -1], [1810, 'Junta de Santafé', -1], [1819, 'Batalla de Boyacá', 1], [1851, 'Abolición de la esclavitud', -1]];
            const fs = hechos.map(([y, t, lado]) => { const f = ficha(T, g, `${y}: ${t}`, [X(y), 0.3, 0.4 + lado * 1.1], { t: [0.9, 0.3, 0.6], c: 'a3', off: [0, 0.5, lado * 0.5] }); T.linea([[X(y), 0.2, 0.4], [X(y), 0.2, 0.4 + lado * 0.8]], { c: 'gris', dentro: g }); return f; });
            const cursor = T.grupo({ en: [X(1781), 0, 0.4], dentro: g });
            T.cilindro({ r: 0.04, h: 1.6, c: 'blanco', en: [0, 0.8, 0], dentro: cursor });
            T.esfera({ r: 0.22, c: 'blanco', en: [0, 1.7, 0], dentro: cursor });
            const lee = T.etiqueta('', { obj: cursor, off: [0, 2.4, 0], cls: 'grande' });
            T.arrastra(cursor, { eje: 'x', de: 1781, a: 1851, paso: 1, valor: 1781, nombre: 'Año', texto: v => String(v), mapa: X, al: v => {
              a.anio = v;
              lee.texto(`${v} · ${v - 1781} años después de los comuneros${v >= 1819 ? ` · ${v - 1819} después de Boyacá` : ''}`);
              fs.forEach((f, k) => { T.brillo(f, hechos[k][0] === v); T.color(f, hechos[k][0] <= v ? 'b' : 'a3'); });
            } });
            T.camara([0, 6.5, 8], [0, 0.4, 0], 800);
          },
          meta: { cumple: c => c.a.anio === 1851, bien: 'La esclavitud siguió hasta 1851, 32 años después de Boyacá. Cambió el gobierno y eso permaneció: es una permanencia.', resuelve(c) { c.a.anio = 1851; } },
        },
        // Causas de fondo y detonante.
        16: {
          invita: 'Cuatro razones de la independencia. Toca cada ficha para llevarla a su bandeja: lo que venía de años atrás o lo que pasó de un momento a otro.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { cl: clasifica(T, g, [
              { t: 'Criollos con riqueza y sin mando', ok: 0 },
              { t: 'Ideas de libertad en secreto', ok: 0 },
              { t: 'Más impuestos de España', ok: 0 },
              { t: '1808: el rey de España, preso', ok: 1 },
            ], [{ t: 'Venía de años atrás' }, { t: 'Pasó de un momento a otro', c: 'n1' }]) };
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'Tres razones venían de lejos; la prisión del rey en 1808 fue el detonante. La independencia no tuvo una sola causa: se juntaron varias.', resuelve(c) { c.a.cl.resuelve(); } },
        },
      },
      'icf-sc-historia-2': {
        // ¿Quién manda: cada región o la capital?
        4: {
          invita: 'Nueve regiones alrededor de una capital. Mueve el mando del poder y míralas crecer o encogerse. Llévalo hasta el extremo donde cada región hace sus leyes y tiene su ejército.',
          pon(T, c) {
            const a = c.a = { v: 2 };
            const g = T.grupo(); mesa(T, g);
            const P = pais(T, g);
            riel(T, g, { x0: -2.5, x1: 2.5, de: 0, a: 4, valor: 2, nombre: 'Poder de la capital', texto: v => ['todo en las regiones', 'más en las regiones', 'repartido', 'más en la capital', 'todo en la capital'][v], al: v => { a.v = v; P.pinta(v); } });
            P.pinta(2);
            T.camara([0, 7, 8.5], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.v === 0, bien: 'Así era el país de 1863: nueve estados soberanos, cada uno con sus leyes y hasta su ejército. Eso es federalismo.', resuelve(c) { c.a.v = 0; } },
        },
        // El péndulo de 1863 a 1886.
        10: {
          invita: 'El péndulo marca 1863, cuando mandaban las regiones. Toca la pesa para soltarla y mira qué les pasa a las regiones y a la capital cuando llega al otro lado.',
          pon(T, c) {
            const a = c.a = { lado: 0, toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const P = pais(T, g, [0, 0, 0.6]);
            P.pinta(0);
            T.caja({ t: [5, 0.2, 0.2], c: 'gris', en: [0, 4.2, -2.3], dentro: g });
            const eje = T.grupo({ en: [0, 4.1, -2.3], rot: [0, 0, 0.55], dentro: g });
            T.cilindro({ r: 0.04, h: 2.4, c: 'blanco', en: [0, -1.2, 0], dentro: eje });
            const pesa = T.esfera({ r: 0.38, c: 'b', en: [0, -2.5, 0], dentro: eje });
            const izq = T.esfera({ r: 0.05, c: 'gris', en: [-1.3, 1.9, -2.3], dentro: g }), der = T.esfera({ r: 0.05, c: 'gris', en: [1.3, 1.9, -2.3], dentro: g });
            T.etiqueta('1863: Rionegro', { obj: der, off: [0.6, -0.2, 0] });
            T.etiqueta('1886: Regeneración', { obj: izq, off: [-0.7, -0.2, 0] });
            T.toca(pesa, () => {
              a.lado = 1 - a.lado; a.toques++;
              T.anima(eje, { rot: [0, 0, a.lado ? -0.55 : 0.55] }, 1400);
              P.pinta(a.lado ? 4 : 0);
              T.dice(a.lado ? '1886: los estados pasan a ser departamentos y se decide desde Bogotá.' : '1863: nueve estados soberanos.');
            });
            T.camara([0, 6, 9], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.lado === 1, bien: 'En 1886 el péndulo llegó al otro extremo: los estados pasaron a ser departamentos gobernados desde Bogotá. En veintitrés años, de un lado al otro.', resuelve(c) { c.a.lado = 1; c.a.toques = 1; } },
        },
        // El país que se encoge en el mapa.
        17: {
          invita: 'Este es el país de 1821, con cuatro pedazos. Arrastra el mando de los años hacia adelante y mira qué pedazos se van del mapa y cuándo.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 5.2], c: 'a3', en: [0, 0.05, -0.1], dentro: g, redondo: 0.2, opac: 0.6 });
            const pz = {
              pan: T.caja({ t: [1.8, 0.35, 0.7], c: 'c', en: [-3.3, 0.25, -1.5], rot: [0, 0.35, 0], dentro: g, redondo: 0.3 }),
              col: T.caja({ t: [2.6, 0.35, 3], c: 'c', en: [-0.9, 0.25, -0.2], dentro: g, redondo: 0.2 }),
              ven: T.caja({ t: [3, 0.35, 2.2], c: 'c', en: [2.1, 0.25, -1], dentro: g, redondo: 0.2 }),
              ecu: T.caja({ t: [1.9, 0.35, 1.4], c: 'c', en: [-2.6, 0.25, 2], dentro: g, redondo: 0.2 }),
            };
            const nom = { pan: 'Panamá', col: 'Colombia', ven: 'Venezuela', ecu: 'Ecuador' };
            Object.entries(pz).forEach(([k, o]) => T.etiqueta(nom[k], { obj: o, off: [0, 0.5, 0] }));
            const titulo = T.etiqueta('1821: la Gran Colombia', { obj: pz.col, off: [0, 2.4, -1], cls: 'grande' });
            const sale = (o, fuera) => T.anima(o, { en: [o.position.x, fuera ? -0.05 : 0.25, o.position.z], opac: fuera ? 0.18 : 1, c: fuera ? 'gris' : 'c' }, 700);
            riel(T, g, { x0: 0.5, x1: 4, z: 2.6, de: 0, a: 2, valor: 0, nombre: 'Año', texto: v => String([1821, 1830, 1903][v]), al: v => {
              a.i = v;
              sale(pz.ven, v >= 1); sale(pz.ecu, v >= 1); sale(pz.pan, v >= 2);
              titulo.texto(['1821: la Gran Colombia', '1830: se van Venezuela y Ecuador', '1903: Panamá se separa'][v]);
            } });
            T.camara([0, 8, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.i === 2, bien: 'Venezuela y Ecuador se fueron en 1830; Panamá, en 1903, tras la guerra y con apoyo de Estados Unidos. Son dos momentos distintos.', resuelve(c) { c.a.i = 2; } },
        },
      },
      'icf-sc-historia-3': {
        // Alfileres del siglo XX en un mapa esquemático.
        4: {
          invita: 'Cinco alfileres marcan lugares del siglo XX colombiano en este mapa de juguete. Toca cada alfiler para leer qué pasó allí y en qué año.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [5.4, 0.16, 5.4], c: 'c3', en: [0, 0.08, 0], rot: [0, 0.18, 0], dentro: g, redondo: 0.3 });
            const mapa = T.caja({ t: [2.4, 0.16, 1.2], c: 'c3', en: [0.4, 0.08, -2.6], dentro: g, redondo: 0.4 });
            T.etiqueta('mapa esquemático', { obj: mapa, off: [3.4, 0.3, 0], cls: 'eje' });
            const pines = [
              [[0.6, -2.4], '1928', 'Ciénaga: el ejército dispara contra los huelguistas de las bananeras'],
              [[0.2, 0.1], '1948', 'Bogotá: asesinan a Gaitán y la violencia se riega'],
              [[-0.5, 1.3], '1964', 'Marquetalia: un ataque a un grupo campesino armado da origen a las FARC'],
              [[-2, -0.6], '2002', 'Bojayá: mueren casi ochenta civiles en una iglesia'],
              [[0.9, 0.6], '2016', 'Bogotá: se firma la paz con las FARC'],
            ];
            const ps = pines.map(([[x, z], anio, que], k) => {
              const p = T.grupo({ en: [x, 0.16, z], dentro: g });
              T.cilindro({ r: 0.03, h: 0.8, c: 'blanco', en: [0, 0.4, 0], dentro: p });
              const cab = T.esfera({ r: 0.2, c: 'a', en: [0, 0.85, 0], dentro: p });
              const e = T.etiqueta('?', { obj: cab, off: [0, 0.45, 0] });
              T.toca(p, () => {
                a.vistos.add(k); T.color(cab, 'b');
                ps.forEach((o, j) => o.e.texto(j === k ? `${anio}, ${que}` : a.vistos.has(j) ? pines[j][1] : '?'));
              });
              return { p, e };
            });
            T.camara([0, 7.5, 6.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 5, bien: 'De la huelga de 1928 al acuerdo de 2016: cada lugar guarda una fecha. Y la mayoría de las víctimas del conflicto no llevaba armas.', resuelve(c) { [0, 1, 2, 3, 4].forEach(k => c.a.vistos.add(k)); } },
        },
        // La silla del Frente Nacional, periodo por periodo.
        11: {
          invita: 'Esta silla es la presidencia entre 1958 y 1974. Mueve el mando por los cuatro periodos y mira de qué partido queda la silla. Fíjate si las fichas grises de afuera llegan a entrar.',
          pon(T, c) {
            const a = c.a = { per: 1 };
            const g = T.grupo(); mesa(T, g);
            const silla = T.grupo({ en: [-1, 0, 0], dentro: g });
            const asiento = [T.caja({ t: [1.4, 0.25, 1.3], c: 'a', en: [0, 0.9, 0], dentro: silla }), T.caja({ t: [1.4, 1.5, 0.22], c: 'a', en: [0, 1.7, -0.55], dentro: silla })];
            [[-0.55, -0.5], [0.55, -0.5], [-0.55, 0.5], [0.55, 0.5]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 0.8, c: 'gris', en: [x, 0.4, z], dentro: silla }));
            const quien = T.etiqueta('', { obj: silla, off: [0, 3, 0], cls: 'grande' });
            // ministerios repartidos por mitades
            for (let k = 0; k < 8; k++) T.caja({ t: [0.5, 0.5, 0.5], c: k < 4 ? 'a' : 'c', en: [-3.2 + k * 0.62, 0.25, -2], dentro: g, redondo: 0.2 });
            const min = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [-1, 0.7, -2], dentro: g });
            T.etiqueta('cargos por mitades', { obj: min, off: [0, 0.4, 0] });
            // la puerta y los de afuera
            T.caja({ t: [0.25, 2.2, 3], c: 'gris', en: [2.4, 1.1, 0.4], dentro: g });
            [[3.4, -0.4], [3.9, 0.4], [3.3, 1.2]].forEach(([x, z]) => persona(T, g, [x, 0, z], 'gris', 0.9));
            const fuera = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [3.6, 1.4, 0.4], dentro: g });
            T.etiqueta('otros grupos', { obj: fuera, off: [0, 0.3, 0] });
            const periodos = ['1958–1962', '1962–1966', '1966–1970', '1970–1974'];
            riel(T, g, { x0: -3, x1: 1, de: 1, a: 4, valor: 1, nombre: 'Periodo', texto: v => periodos[v - 1], al: v => {
              a.per = v; const lib = v % 2 === 1;
              asiento.forEach(o => T.color(o, lib ? 'a' : 'c'));
              quien.texto(`${periodos[v - 1]}: ${lib ? 'liberal' : 'conservador'}`);
              T.anima(silla, { rot: [0, lib ? 0 : 0.25, 0] }, 500, { resorte: true });
            } });
            T.camara([0.5, 6, 8], [0, 0.9, 0], 800);
          },
          meta: { cumple: c => c.a.per === 4, bien: 'Cuatro periodos, dos de cada partido: dieciséis años. La guerra entre los dos partidos casi se acabó, pero quien no era de ninguno no podía ganar por las urnas.', resuelve(c) { c.a.per = 4; } },
        },
        // El plebiscito de 2016: quién votó y cómo quedó.
        17: {
          invita: 'Cada bolita es una de cada cien personas que podían votar en 2016. Toca el grupo gris de quienes no votaron y luego toca la balanza para ver cómo quedó la votación.',
          pon(T, c) {
            const a = c.a = { gris: false, balanza: false };
            const g = T.grupo(); mesa(T, g);
            const pos = k => [-4.2 + (k % 10) * 0.42, 0.18, -1.9 + Math.floor(k / 10) * 0.42];
            const votaron = T.particulas(37, { r: 0.15, c: 'b', ini: k => pos(k), dentro: g });
            const noVotaron = T.particulas(63, { r: 0.15, c: 'gris', ini: k => pos(k + 37), dentro: g });
            const e1 = T.etiqueta('votaron', { obj: votaron, off: [-2.3, 0.6, -1.6] });
            const e2 = T.etiqueta('', { obj: noVotaron, off: [-2.3, 0.6, 2.6] });
            // balanza casi pareja
            const bz = T.grupo({ en: [2.6, 0, 0], dentro: g });
            T.cilindro({ r: 0.5, r2: 0.7, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bz });
            T.cilindro({ r: 0.07, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bz });
            const brazo = T.grupo({ en: [0, 2.1, 0], dentro: bz });
            T.caja({ t: [3.2, 0.1, 0.12], c: 'blanco', en: [0, 0, 0], dentro: brazo });
            const pSi = T.cilindro({ r: 0.6, h: 0.08, c: 'c', en: [-1.5, -0.5, 0], dentro: brazo }), pNo = T.cilindro({ r: 0.6, h: 0.08, c: 'a', en: [1.5, -0.5, 0], dentro: brazo });
            const eSi = T.etiqueta('Sí', { obj: pSi, off: [0, -0.5, 0] }), eNo = T.etiqueta('No', { obj: pNo, off: [0, -0.5, 0] });
            T.toca(noVotaron, () => { a.gris = true; e2.texto('63 de cada 100 no votaron'); e1.texto('37 de cada 100 votaron'); });
            T.toca(bz, () => {
              a.balanza = true; eSi.texto('Sí: 49.8 %'); eNo.texto('No: 50.2 %');
              T.anima(brazo, { rot: [0, 0, -0.04] }, 900, { resorte: true });
              T.dice('Unos 54 000 votos de diferencia entre más de trece millones.');
            });
            T.camara([0, 7, 7.5], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.gris && c.a.balanza, bien: 'Votaron menos de cuatro de cada diez y el No ganó por menos de medio punto. El resultado dice lo que pensaban quienes votaron, no todo el país.', resuelve(c) { c.a.gris = true; c.a.balanza = true; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-modelos.js
// Maqueta 3D del mundo «Poder y modelos de sociedad» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto
// arma su pieza sobre la mesa: tres herramientas que hacen obedecer, el edificio del Estado con su balcón de gobierno, un
// tablero de legal y legítimo, la maqueta de una casa que se simplifica, un dial de cuatro lógicas que reparte y una carrera
// con líneas de salida distintas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

  TRES.escenas['icf-sc-modelos'] = {
    titulo: 'Poder y modelos en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-modelos-1': {
        // Tres maneras de lograr que alguien haga algo.
        0: {
          invita: 'Alguien quiere que esta persona cargue la caja. Toca cada herramienta, el garrote, la moneda y la insignia, y lee por qué la persona obedece en cada caso.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const caja = T.caja({ t: [0.8, 0.6, 0.8], c: 'n1', en: [2.6, 0.3, -0.8], dentro: g, redondo: 0.15 });
            const quien = persona(T, g, [0.2, 0, -0.8], 'a1', 1.3);
            const lee = T.etiqueta('', { obj: caja, off: [-1.4, 2.4, 0], cls: 'grande' });
            const herr = [
              { n: 'garrote', por: 'Obedece por miedo al castigo: fuerza', haz: gr => T.cilindro({ r: 0.1, r2: 0.2, h: 1.1, c: 'gris', en: [0, 0.2, 0], rot: [0, 0, 1.3], dentro: gr }) },
              { n: 'moneda', por: 'Lo hace porque le pagan: dinero', haz: gr => T.cilindro({ r: 0.38, h: 0.12, c: 'd', en: [0, 0.1, 0], dentro: gr }) },
              { n: 'insignia', por: 'Reconoce que quien pide tiene derecho a mandar: autoridad', haz: gr => T.toro({ r: 0.3, grosor: 0.09, c: 'b', en: [0, 0.4, 0], dentro: gr }) },
            ];
            herr.forEach((h, k) => {
              const gr = T.grupo({ en: [-3 + k * 1.6, 0, 1.5], dentro: g });
              T.cilindro({ r: 0.55, h: 0.12, c: 'a3', en: [0, 0.06, 0], dentro: gr });
              h.haz(gr);
              T.etiqueta(h.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, async () => {
                a.probadas.add(k); lee.texto(h.por);
                await T.anima(quien, { en: [2.0, 0, -0.8] }, 500);
                await T.anima(caja, { en: [2.6, 0.9, -0.8] }, 350, { resorte: true });
                await T.anima(caja, { en: [2.6, 0.3, -0.8] }, 350);
                T.anima(quien, { en: [0.2, 0, -0.8] }, 500);
              });
            });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size === 3, bien: 'Las tres logran que la persona actúe, pero la obediencia sale de lugares distintos: miedo, pago o reconocimiento. Solo la última es autoridad.', resuelve(c) { [0, 1, 2].forEach(k => c.a.probadas.add(k)); } },
        },
        // Estado, gobierno y nación.
        2: {
          invita: 'Mueve el mando del tiempo: cada cuatro años hay elecciones. Mira qué cambia en el balcón y qué sigue igual en el edificio y en la gente de la plaza.',
          pon(T, c) {
            const a = c.a = { anios: 0 };
            const g = T.grupo(); mesa(T, g);
            const ed = T.grupo({ en: [0, 0, -1.4], dentro: g });
            T.caja({ t: [5, 0.3, 2], c: 'gris', en: [0, 0.15, 0], dentro: ed });
            for (let k = 0; k < 6; k++) T.cilindro({ r: 0.15, h: 2, c: 'blanco', en: [-2 + k * 0.8, 1.3, 0.8], dentro: ed });
            T.caja({ t: [5.2, 0.35, 2.2], c: 'gris', en: [0, 2.45, 0], dentro: ed });
            T.etiqueta('Estado: ministerios, leyes y jueces', { obj: ed, off: [0, 3.3, 0] });
            const balcon = T.grupo({ en: [0, 2.6, 0.2], dentro: ed });
            const gob = [-0.6, 0, 0.6].map(x => persona(T, balcon, [x, 0, 0], 'a', 0.9));
            const eGob = T.etiqueta('', { obj: balcon, off: [0, 1.3, 0.9] });
            // la nación: gente en la plaza con su bandera
            for (let k = 0; k < 9; k++) persona(T, g, [-3.2 + (k % 5) * 1.5 + (k > 4 ? 0.7 : 0), 0, 1.1 + (k > 4 ? 0.8 : 0)], 'c', 0.8);
            const asta = T.cilindro({ r: 0.04, h: 2, c: 'gris', en: [3.9, 1, 1.4], dentro: g });
            T.caja({ t: [0.8, 0.5, 0.04], c: 'b', en: [4.3, 1.75, 1.4], dentro: g });
            T.etiqueta('Nación: historia y lengua compartidas', { obj: asta, off: [-1.5, 1.6, 0] });
            const cols = ['a', 'd', 'b', 'c1'];
            riel(T, g, { x0: -3, x1: 0, z: 2.6, de: 0, a: 12, paso: 4, valor: 0, nombre: 'Años', texto: v => `${v} años`, al: v => {
              a.anios = v; const n = v / 4;
              gob.forEach(p => T.color(p, cols[n % cols.length]));
              eGob.texto(n ? `Gobierno: cambió ${n === 1 ? 'una vez' : `${n} veces`}` : 'Gobierno: los elegidos de hoy');
              T.anima(balcon, { en: [0, 2.6, 0.2 + (n % 2) * 0.01] }, 300, { resorte: true });
            } });
            T.camara([0, 5.5, 9], [0, 1.4, -0.4], 800);
          },
          meta: { cumple: c => c.a.anios >= 8, bien: 'Cambiaron los que gobiernan y el edificio siguió en pie: el gobierno cambia con las elecciones, el Estado continúa y la nación es la gente que comparte historia.', resuelve(c) { c.a.anios = 8; } },
        },
        // El tablero de legal y legítimo.
        8: {
          invita: 'Mueve la ficha con los dos mandos: uno dice si cumplió la norma y el otro cuánta gente lo acepta. Busca la casilla de un gobierno que siguió las reglas y aun así no convence.',
          pon(T, c) {
            const a = c.a = { legal: 0, acepta: 100 };
            const g = T.grupo(); mesa(T, g);
            const cas = [
              { x: 0, z: 0, t: 'Ni legal ni legítimo: solo fuerza' }, { x: 1, z: 0, t: 'Legal, pero poco legítimo' },
              { x: 0, z: 1, t: 'Legítimo sin ser legal' }, { x: 1, z: 1, t: 'Legal y legítimo' },
            ];
            const X = l => -1.4 + l * 2.8, Z = p => 1.4 - p / 100 * 2.8;
            const placas = cas.map(k => { const p = T.caja({ t: [2.6, 0.12, 2.6], c: 'a3', en: [X(k.x), 0.06, k.z ? -1.4 : 1.4], dentro: g, redondo: 0.1 }); p.userData.e = T.etiqueta(k.t, { obj: p, off: [0, 0.2, 1] }); return p; });
            const eX = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 0.1, 3], dentro: g });
            T.etiqueta('← no cumple la norma · sí la cumple →', { obj: eX, off: [0, 0, 0], cls: 'eje' });
            const eZ = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [-3.6, 0.1, 0], dentro: g });
            T.etiqueta('↑ mucha gente lo acepta · poca ↓', { obj: eZ, off: [0, 0, 0], cls: 'eje' });
            const ficha = T.cilindro({ r: 0.45, h: 0.4, c: 'b', en: [X(0), 0.32, Z(100)], dentro: g });
            const pinta = () => {
              T.anima(ficha, { en: [X(a.legal), 0.32, Z(a.acepta)] }, 400, { resorte: true });
              const k = cas.findIndex(q => q.x === a.legal && q.z === (a.acepta >= 50 ? 1 : 0));
              placas.forEach((p, j) => T.color(p, j === k ? 'b1' : 'a3'));
            };
            // dos perillas: una a la derecha (norma) y otra al fondo (aceptación)
            const p1 = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 2], c: 'gris', en: [3.6, 0.05, 0], dentro: g });
            T.arrastra(p1, { eje: 'z', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Cumple la norma', texto: v => (v ? 'sí' : 'no'), mapa: v => 0.9 - v * 1.8, al: v => { a.legal = v; pinta(); } });
            const p2 = T.esfera({ r: 0.24, c: 'blanco', en: [4.4, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 3], c: 'gris', en: [4.4, 0.05, 0], dentro: g });
            T.arrastra(p2, { eje: 'z', de: 0, a: 100, paso: 25, valor: 100, nombre: 'Gente que lo acepta', texto: v => `${v} %`, mapa: v => 1.4 - v / 100 * 2.8, al: v => { a.acepta = v; pinta(); } });
            T.camara([0.6, 8, 6], [0.4, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.legal === 1 && c.a.acepta <= 25, bien: 'Legal, pero poco legítimo: cumplió la norma y la gente no lo acepta. Legal y legítimo no siempre van juntos, y a veces faltan los dos.', resuelve(c) { c.a.legal = 1; c.a.acepta = 0; } },
        },
      },
      'icf-sc-modelos-2': {
        // La maqueta de una casa que se simplifica.
        0: {
          invita: 'Esta maqueta trae tubos, cables y muebles. Baja el mando del detalle hasta quitarlo todo y mira si todavía puedes saber cuántos cuartos caben.',
          pon(T, c) {
            const a = c.a = { det: 3 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [6, 0.1, 4], c: 'blanco', en: [0, 0.05, -0.3], dentro: g });
            [[0, -2.3, 6, 0.15], [0, 1.7, 6, 0.15]].forEach(([x, z, w, d]) => T.caja({ t: [w, 1, d], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [[-3, -0.3], [3, -0.3]].forEach(([x, z]) => T.caja({ t: [0.15, 1, 4], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [-1, 1].forEach(x => T.caja({ t: [0.1, 0.8, 4], c: 'a1', en: [x, 0.4, -0.3], dentro: g }));
            const cuartos = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 1.4, -0.3], dentro: g });
            T.etiqueta('Tres cuartos: caben', { obj: cuartos, off: [0, 0.9, 0], cls: 'grande' });
            // capas de detalle: muebles (1), cables (2), tubos (3)
            const capas = [1, 2, 3].map(() => T.grupo({ dentro: g }));
            [[-2, -1], [0, 0.6], [2, -1.2]].forEach(([x, z]) => { T.caja({ t: [0.9, 0.35, 0.6], c: 'c', en: [x, 0.25, z], dentro: capas[0] }); T.caja({ t: [0.5, 0.5, 0.5], c: 'b', en: [x + 0.4, 0.3, z + 0.9], dentro: capas[0] }); });
            T.tubo([[-2.8, 0.85, -2.1], [-1, 0.85, -2.1], [1, 0.85, -2.1], [2.8, 0.85, -2.1], [2.8, 0.85, 1.5]], { r: 0.04, c: 'oro', dentro: capas[1] });
            T.tubo([[-2.8, 0.2, 1.5], [0, 0.2, 1.5], [0, 0.2, -0.3], [2.6, 0.2, -0.3]], { r: 0.08, c: 'a', dentro: capas[2] });
            const lee = T.etiqueta('', { obj: cuartos, off: [0, 1.7, 0] });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 3, valor: 3, nombre: 'Detalle', texto: v => ['solo paredes', 'con muebles', 'con muebles y cables', 'todo'][v], al: v => {
              a.det = v; capas.forEach((cp, k) => T.ver(cp, v > k));
              lee.texto(v ? 'Con más detalle' : 'Sin tubos ni cables');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.det === 0, bien: 'Sin tubos ni cables, la maqueta todavía deja ver si caben los cuartos. Un modelo simplifica para pensar algo mejor, y lo que deja por fuera también importa.', resuelve(c) { c.a.det = 0; } },
        },
        // El dial de las cuatro lógicas y cómo reparte cada una.
        4: {
          invita: 'Gira el dial con el mando por las cuatro lógicas sobre lo que debe hacer el Estado. Mira cómo cambia el reparto entre estas cuatro personas en cada una.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const logicas = [
              { n: 'Libertad: cada quien decide y se queda con lo que produce', b: [2.8, 1.7, 1, 0.5], comun: 0 },
              { n: 'Igualdad: el Estado reparte para acortar diferencias', b: [1.7, 1.5, 1.3, 1.1], comun: 0 },
              { n: 'Propiedad común: lo principal es de todos', b: [0.5, 0.5, 0.5, 0.5], comun: 2.4 },
              { n: 'Comunidad: el grupo y sus costumbres deciden', b: [1.2, 1.2, 1.2, 1.2], comun: 1 },
            ];
            const dial = T.grupo({ en: [-3, 0, 0.6], dentro: g });
            ['a', 'b', 'c', 'd'].forEach((col, k) => T.caja({ t: [0.9, 0.2, 0.9], c: col, en: [Math.cos(k * Math.PI / 2) * 0.7, 0.1, -Math.sin(k * Math.PI / 2) * 0.7], dentro: dial, redondo: 0.2 }));
            const aguja = T.grupo({ en: [-3, 0.35, 0.6], dentro: g });
            T.caja({ t: [1.3, 0.1, 0.14], c: 'blanco', en: [0.5, 0, 0], dentro: aguja });
            const barras = [0, 1, 2, 3].map(k => { const p = persona(T, g, [0 + k * 1.1, 0, -1.6], 'a1', 0.8); const b = T.caja({ t: [0.6, 1, 0.6], c: 'b', en: [k * 1.1, 0.5, -0.6], dentro: g }); return { p, b }; });
            const comun = T.cilindro({ r: 0.6, h: 1, c: 'd', en: [1.65, 0.5, 1.4], dentro: g });
            const eCom = T.etiqueta('de todos', { obj: comun, off: [0, 1.6, 0] });
            const lee = T.etiqueta('', { obj: comun, off: [0, 3.6, -2.4], cls: 'grande' });
            riel(T, g, { x0: -4, x1: -2, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Lógica', texto: v => ['libertad', 'igualdad', 'propiedad común', 'comunidad'][v], al: v => {
              a.vistas.add(v); const L = logicas[v];
              T.anima(aguja, { rot: [0, v * Math.PI / 2, 0] }, 500, { resorte: true });
              barras.forEach(({ b }, k) => T.anima(b, { esc: [1, L.b[k], 1], en: [k * 1.1, L.b[k] / 2, -0.6] }, 600, { resorte: true }));
              T.anima(comun, { esc: [1, Math.max(0.01, L.comun), 1], en: [1.65, Math.max(0.01, L.comun) / 2, 1.4] }, 600);
              eCom.ver(L.comun > 0); lee.texto(L.n);
            } });
            T.camara([0, 6.5, 8], [0.2, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 4, bien: 'Cada lógica responde distinto quién decide y cómo se reparte, y cada una recibe críticas serias. En la realidad casi siempre se mezclan.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistas.add(k)); } },
        },
        // Igualdad de oportunidades: la línea de salida.
        8: {
          invita: 'Tres corredores arrancan desde líneas distintas y corren igual de rápido. Mueve el mando de las becas hasta que nadie arranque con desventaja y mira qué pasa en la salida.',
          pon(T, c) {
            const a = c.a = { becas: 0 };
            const g = T.grupo(); mesa(T, g);
            const carriles = [-1.4, 0, 1.4], salida0 = [-1.4, -3, -4.4];
            carriles.forEach(z => T.caja({ t: [9.4, 0.04, 1.2], c: 'a3', en: [0, 0.02, z], dentro: g }));
            T.caja({ t: [0.1, 0.06, 4.2], c: 'blanco', en: [4.4, 0.05, 0], dentro: g });
            const meta = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [4.4, 0.5, -2.3], dentro: g });
            T.etiqueta('llegada', { obj: meta, off: [0, 0, 0] });
            const corr = carriles.map((z, k) => persona(T, g, [salida0[k], 0, z], ['b', 'c', 'd'][k], 1.1));
            const lineas = carriles.map((z, k) => T.caja({ t: [0.08, 0.05, 1.1], c: 'blanco', en: [salida0[k] - 0.3, 0.04, z], dentro: g }));
            const lee = T.etiqueta('', { obj: meta, off: [-4, 2.4, 0], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 0, a: 3, paso: 1, valor: 0, nombre: 'Becas', texto: v => ['ninguna', 'pocas', 'bastantes', 'para quien lo necesita'][v], al: v => {
              a.becas = v;
              carriles.forEach((z, k) => { const x = salida0[k] + (salida0[0] - salida0[k]) * v / 3; T.anima(corr[k], { en: [x, 0, z] }, 600); T.anima(lineas[k], { en: [x - 0.3, 0.04, z] }, 600); });
              lee.texto(v === 3 ? 'Todos salen de la misma línea' : 'Unos salen con ventaja');
            } });
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.becas === 3, bien: 'Con las becas nadie arranca con desventaja: eso es igualdad de oportunidades. La igualdad de resultados miraría la llegada, con algo como un ingreso mínimo.', resuelve(c) { c.a.becas = 3; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-mundo.js
// Maqueta 3D del mundo «Historia del mundo» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: la torre de los tres poderes, el barco de las ideas sobre el Atlántico, revoluciones que se ordenan en
// una línea, barriles de pólvora y una chispa, el dominó de 1929, las dos torres de la Guerra Fría, el tablero de las
// independencias de África, la regla que traza fronteras y el bus de Montgomery. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas revueltas que se tocan en el orden en que pasaron: la correcta salta a su casilla de la línea.
  function ordena(T, g, items, revuelto) {
    const est = { puestos: 0 };
    const sx = k => -3.6 + k * (7.2 / (items.length - 1));
    T.caja({ t: [8.6, 0.14, 0.3], c: 'gris', en: [0, 0.07, -1.4], dentro: g });
    const anios = items.map((it, k) => { const m = T.cilindro({ r: 0.12, h: 0.12, c: 'gris', en: [sx(k), 0.16, -1.4], dentro: g }); const e = T.etiqueta('', { obj: m, off: [0, 0, -0.55], cls: 'num' }); return e; });
    const fichas = revuelto.map((i, pos) => {
      const f = ficha(T, g, items[i].t, [-3.3 + pos * 2.2, 0.3, 1.5], { t: [1.95, 0.3, 0.7], c: 'a3' });
      T.toca(f, () => {
        if (f.userData.puesta) return;
        if (i !== est.puestos) { T.anima(f, { en: [f.position.x, 0.9, f.position.z] }, 260).then(() => T.anima(f, { en: [f.position.x, 0.3, f.position.z] }, 260)); T.dice('Esa todavía no: ¿qué pasó antes?'); return; }
        f.userData.puesta = true; T.color(f, 'b');
        T.anima(f, { en: [sx(i), 0.35, -0.6] }, 600, { resorte: true });
        anios[i].texto(items[i].a); est.puestos++;
      });
      return f;
    });
    est.resuelve = () => { est.puestos = items.length; fichas.forEach((f, pos) => { const i = revuelto[pos]; f.userData.puesta = true; T.anima(f, { en: [sx(i), 0.35, -0.6] }, 400); anios[i].texto(items[i].a); }); };
    return est;
  }

  TRES.escenas['icf-sc-mundo'] = {
    titulo: 'Historia del mundo en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-mundo-1': {
        // La torre del rey absoluto y los tres poderes separados.
        4: {
          invita: 'Aquí un rey tiene en una sola torre las leyes, el gobierno y los jueces. Toca cada bloque para bajarlo a su propia base y mira qué pasa con la corona.',
          pon(T, c) {
            const a = c.a = { sueltos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Hace las leyes', 'Gobierna', 'Juzga'], destino = ['Congreso', 'Presidente', 'Jueces'];
            const bases = [-3, 0, 3].map(x => T.cilindro({ r: 0.9, h: 0.2, c: 'gris', en: [x, 0.1, -0.6], dentro: g }));
            T.cilindro({ r: 0.8, h: 0.3, c: 'a3', en: [0, 0.15, 1.6], dentro: g });
            const corona = T.toro({ r: 0.4, grosor: 0.1, c: 'oro', en: [0, 2.45, 1.6], rot: [Math.PI / 2, 0, 0], dentro: g, brillo: true });
            const eRey = T.etiqueta('Rey absoluto: no rinde cuentas', { obj: corona, off: [0, 0.6, 0] });
            nombres.forEach((n, k) => {
              const b = T.caja({ t: [1.2, 0.62, 1.2], c: ['a', 'b', 'c'][k], en: [0, 0.62 + k * 0.66, 1.6], dentro: g, redondo: 0.2 });
              b.userData.e = T.etiqueta(n, { obj: b, off: [1.2, 0, 0] });
              T.toca(b, () => {
                if (a.sueltos.has(k)) return;
                a.sueltos.add(k);
                T.anima(b, { en: [bases[k].position.x, 0.52, -0.6] }, 700, { resorte: true });
                b.userData.e.texto(`${destino[k]}: ${n.toLowerCase()}`);
                if (a.sueltos.size === 3) { T.anima(corona, { esc: 0.01, opac: 0 }, 600); eRey.ver(false); T.dice('Tres poderes, tres bases: nadie manda solo.'); }
              });
              return b;
            });
            T.camara([0, 6.5, 8.5], [0, 0.9, 0.4], 800);
          },
          meta: { cumple: c => c.a.sueltos.size === 3, bien: 'Con los tres poderes en bases distintas, nadie manda solo: así lo escribieron las trece colonias en su constitución de 1787.', resuelve(c) { c.a.sueltos = new Set([0, 1, 2]); } },
        },
        // El barco de las ideas cruza el Atlántico.
        6: {
          invita: 'Las ideas viajaban en barco. Arrastra la perilla para llevar el barco de puerto en puerto, desde Filadelfia, y lee qué pasaba en cada lugar.',
          pon(T, c) {
            const a = c.a = { parada: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.8, 0.08, 5.3], c: 'a3', en: [0, 0.04, -0.1], dentro: g, redondo: 0.2, opac: 0.85 });
            T.caja({ t: [2.4, 0.3, 4.4], c: 'c3', en: [-3.9, 0.15, -0.4], dentro: g, redondo: 0.3 });   // América
            T.caja({ t: [1.8, 0.3, 2.6], c: 'c3', en: [4, 0.15, -1.2], dentro: g, redondo: 0.3 });      // Europa
            T.caja({ t: [0.8, 0.25, 0.5], c: 'c3', en: [-1.8, 0.13, 0.9], dentro: g, redondo: 0.3 });   // isla de La Española
            const puertos = [
              { en: [-3.3, 0.35, -1.6], t: '1776, Filadelfia: trece colonias dejan de obedecer al rey' },
              { en: [3.5, 0.35, -1.1], t: '1789, París: los hombres nacen libres e iguales' },
              { en: [-1.8, 0.35, 0.9], t: '1804, Haití: los antiguos esclavizados fundan una república' },
              { en: [-3.4, 0.35, 1.5], t: '1810, Nueva Granada: las juntas' },
            ];
            const marcas = puertos.map((p, k) => { const m = T.cilindro({ r: 0.18, h: 0.3, c: 'a', en: p.en, dentro: g }); m.userData.e = T.etiqueta(p.t, { obj: m, off: [0, 0.8, 0] }); m.userData.e.ver(k === 0); return m; });
            T.tubo(puertos.map(p => [p.en[0], 0.12, p.en[2]]), { r: 0.03, c: 'b', dentro: g, opac: 0.6 });
            const barco = T.grupo({ en: [puertos[0].en[0] + 0.6, 0.1, puertos[0].en[2]], dentro: g });
            T.caja({ t: [0.9, 0.25, 0.35], c: 'blanco', en: [0, 0.15, 0], dentro: barco, redondo: 0.5 });
            T.cono({ r: 0.28, h: 0.7, c: 'b', en: [0, 0.6, 0], dentro: barco });
            riel(T, g, { x0: 0, x1: 3.5, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Viaje', texto: v => ['Filadelfia', 'París', 'Haití', 'Nueva Granada'][v], al: v => {
              a.parada = v; const p = puertos[v].en;
              T.anima(barco, { en: [p[0] + 0.6, 0.1, p[2]] }, 1100);
              marcas.forEach((m, k) => m.userData.e.ver(k === v));
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.parada === 3, bien: 'De Filadelfia a París, de París a Haití y de allí a la Nueva Granada: cada revolución pudo influir en las que vinieron después, nunca en las de antes.', resuelve(c) { c.a.parada = 3; } },
        },
        // Revoluciones en cadena: ordenarlas.
        16: {
          invita: 'Cuatro revoluciones revueltas. Toca las fichas en el orden en que ocurrieron: cada una que aciertes salta a su lugar en la línea y muestra su año.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { o: ordena(T, g, [
              { t: 'Trece colonias se separan', a: '1776' },
              { t: 'Cae el privilegio en Francia', a: '1789' },
              { t: 'Haití: esclavizados libres', a: '1804' },
              { t: 'Juntas en la América española', a: '1810' },
            ], [2, 0, 3, 1]) };
            T.camara([0, 6.5, 8], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.o.puestos === 4, bien: 'Primero las trece colonias, luego Francia, después Haití y por último las juntas de 1810. Algo solo pudo influir en lo que vino después.', resuelve(c) { c.a.o.resuelve(); } },
        },
      },
      'icf-sc-mundo-2': {
        // Pólvora y chispa.
        4: {
          invita: 'Cuatro barriles de pólvora y una chispa. Toca primero la chispa sola y mira qué pasa. Luego toca los barriles para llevarlos a la pila y prueba otra vez la chispa.',
          pon(T, c) {
            const a = c.a = { pila: 0, estallo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Nacionalismo', 'Choques por colonias', 'Carrera de barcos de guerra', 'Alianzas'];
            const lugar = [[-3.6, 1.6], [-1.2, 2], [1.2, 2], [3.6, 1.6]];
            nombres.forEach((n, k) => {
              const b = T.cilindro({ r: 0.42, h: 0.9, c: 'a3', en: [lugar[k][0], 0.45, lugar[k][1]], dentro: g });
              const e = T.etiqueta(n, { obj: b, off: [0, 0.85, 0] });
              T.toca(b, () => {
                if (b.userData.en) return; b.userData.en = true; a.pila++;
                const ang = a.pila * 1.6;
                T.anima(b, { en: [Math.cos(ang) * 0.6, 0.45 + (a.pila > 2 ? 0.9 : 0), -0.8 + Math.sin(ang) * 0.6] }, 600, { resorte: true });
                e.ver(false); pila.texto(`pólvora: ${a.pila} de 4`);
              });
            });
            const base = T.cilindro({ r: 1.3, h: 0.08, c: 'gris', en: [0, 0.04, -0.8], dentro: g });
            const pila = T.etiqueta('pólvora: 0 de 4', { obj: base, off: [0, 2.6, 0], cls: 'grande' });
            T.linea([[0, 0.1, -0.8], [2.2, 0.1, -1.6], [3.4, 0.1, -1.8]], { c: 'blanco', dentro: g });
            const chispa = T.esfera({ r: 0.25, c: 'oro', en: [3.4, 0.35, -1.8], dentro: g, brillo: true });
            T.etiqueta('Sarajevo, 1914', { obj: chispa, off: [0, 0.6, 0] });
            T.particulas(40, { r: 0.12, c: 'oro', brillo: true, dentro: g, ini: () => [0, -5, -0.8], mueve: (q, t, k) => { if (!a.estallo) { q.set(0, -5, 0); return; } const ang = k * 2.4, r = 0.5 + ((t * 1.5 + k * 0.13) % 1) * 2.6; q.set(Math.cos(ang) * r, 0.6 + Math.sin(k) * 1.2 + 0.3, -0.8 + Math.sin(ang) * r * 0.6); } });
            T.toca(chispa, () => {
              if (a.pila >= 3) { a.estallo = true; pila.texto('Guerra entre muchos países'); T.dice('Con pólvora acumulada, la chispa enciende una guerra de muchos países.'); }
              else T.dice(a.pila ? 'Arde un poco y se apaga: falta pólvora.' : 'La chispa sola se apaga: sería un conflicto local.');
            });
            T.camara([0, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.estallo, bien: 'La chispa de Sarajevo prendió porque había pólvora de años: nacionalismo, choques por colonias, carrera de armas y alianzas.', resuelve(c) { c.a.pila = 4; c.a.estallo = true; } },
        },
        // El dominó de 1929.
        9: {
          invita: 'Cada ficha de este dominó es una parte de la economía en 1929. Toca la primera, la bolsa de Nueva York, y sigue con la mirada hasta dónde llega la caída.',
          pon(T, c) {
            const a = c.a = { cayo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Bolsa de Nueva York', 'Bancos', 'Fábricas: desempleo', 'Precio del café en Colombia', 'Alemania: hambre y rabia'];
            const fichas = nombres.map((n, k) => {
              const x = -4 + k * 2, z = Math.sin(k * 0.9) * 0.8;
              const f = T.grupo({ en: [x, 0, z], dentro: g });
              T.caja({ t: [0.25, 1.8, 1], c: k ? 'a' : 'b', en: [0, 0.9, 0], dentro: f, redondo: 0.2 });
              f.userData.e = T.etiqueta(n, { obj: f, off: [0, 2.3, 0] });
              return f;
            });
            T.toca(fichas[0], async () => {
              if (a.cayo) return; a.cayo = true;
              for (const f of fichas) { await T.anima(f, { rot: [0, 0, -1.2] }, 450); T.color(f, 'gris'); }
              T.dice('En Alemania, la crisis ayudó a Hitler a llegar al poder en 1933.');
            });
            T.camara([0, 5.5, 8.5], [0, 0.9, 0], 800);
          },
          meta: { cumple: c => c.a.cayo, bien: 'La caída de la bolsa tumbó bancos y fábricas, bajó el precio del café colombiano y, en Alemania, el hambre y la rabia ayudaron a Hitler a llegar al poder.', resuelve(c) { c.a.cayo = true; } },
        },
        // Dos torres que no se tocan y los puntos calientes.
        15: {
          invita: 'Dos torres: Estados Unidos y la Unión Soviética. Arrastra el mando de los años de 1947 a 1991 y mira dónde se encienden los conflictos y qué les pasa a las torres.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const eeuu = T.cilindro({ r: 0.8, h: 3, c: 'a', en: [-3.6, 1.5, -0.8], dentro: g });
            const urss = T.cilindro({ r: 0.8, h: 3, c: 'c', en: [3.6, 1.5, -0.8], dentro: g });
            T.etiqueta('Estados Unidos', { obj: eeuu, off: [0, 2, 0] });
            const eU = T.etiqueta('Unión Soviética', { obj: urss, off: [0, 2, 0] });
            const trozos = Array.from({ length: 15 }, (_, k) => T.caja({ t: [0.35, 0.35, 0.35], c: 'c', en: [2.6 + (k % 5) * 0.5, 0.18, -0.2 + Math.floor(k / 5) * 0.5], dentro: g, redondo: 0.2 }));
            trozos.forEach(t => T.ver(t, false));
            const focos = [
              { en: [-1.3, 0.3, 0.9], t: 'Corea, 1950', d: 1 },
              { en: [0.2, 0.3, -1.6], t: 'Berlín, 1961: el muro', d: 2 },
              { en: [-1.9, 0.3, -0.6], t: 'Cuba, 1962: misiles', d: 3 },
              { en: [1.1, 0.3, 1.4], t: 'Vietnam, hasta 1975', d: 4 },
            ].map(f => { const s = T.esfera({ r: 0.28, c: 'gris', en: f.en, dentro: g }); s.userData.e = T.etiqueta(f.t, { obj: s, off: [0, 0.6, 0] }); s.userData.e.ver(false); s.userData.d = f.d; return s; });
            const nunca = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 3.4, -0.8], dentro: g });
            const eN = T.etiqueta('', { obj: nunca, off: [0, 0, 0], cls: 'grande' });
            const anios = [1947, 1950, 1961, 1962, 1975, 1991];
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              focos.forEach(s => { const on = v >= s.userData.d; T.color(s, on ? 'b' : 'gris'); T.brillo(s, on, 'b'); s.userData.e.ver(on); });
              eN.texto(v >= 1 && v < 5 ? 'Nunca se atacan de frente' : '');
              T.ver(urss, v < 5); trozos.forEach(t => T.ver(t, v === 5)); eU.ver(v < 5);
              if (v === 5) T.dice('1991: la Unión Soviética se disuelve en quince países.');
            } });
            T.camara([0, 7, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.i === 5, bien: 'Las dos potencias nunca se dispararon entre ellas: pelearon en Corea, Vietnam y otros países. En 1991 la Unión Soviética se deshizo en quince países.', resuelve(c) { c.a.i = 5; } },
        },
      },
      'icf-sc-mundo-3': {
        // El tablero de las independencias de África.
        6: {
          invita: 'Hacia 1950 casi toda África era colonia: las fichas grises. Arrastra el mando de los años y mira cuándo se vuelven países. Llega hasta el año en que Portugal soltó sus colonias.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const anios = [1950, 1957, 1960, 1962, 1975, 1994];
            const piezas = [];
            const pon1 = (x, z, d, t, op = {}) => { const f = T.caja({ t: op.t || [0.9, 0.3, 0.9], c: 'gris', en: [x, 0.15, z], dentro: g, redondo: 0.2 }); f.userData.d = d; if (t) { f.userData.e = T.etiqueta(t, { obj: f, off: [0, 0.6, 0] }); } piezas.push(f); return f; };
            pon1(-3.6, -1.6, 1, 'Ghana, 1957');
            for (let k = 0; k < 17; k++) pon1(-2.2 + (k % 6) * 0.62, -1.9 + Math.floor(k / 6) * 0.62, 2, '', { t: [0.5, 0.24, 0.5] });
            const etq60 = T.etiqueta('1960: diecisiete países en un año', { obj: piezas[5], off: [0, 1.1, -0.6] });
            pon1(2.6, -1.7, 3, 'Argelia, 1962');
            pon1(1.4, 1.4, 4, 'Angola, 1975'); pon1(3.2, 1.2, 4, 'Mozambique, 1975');
            const sud = pon1(-1.6, 1.6, 5, 'Sudáfrica: apartheid');
            T.color(sud, 'a3');
            etq60.ver(false);
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              piezas.forEach(f => { const libre = v >= f.userData.d; if (f !== sud) T.color(f, libre ? 'c' : 'gris'); });
              T.color(sud, v >= 5 ? 'c' : 'a3'); sud.userData.e.texto(v >= 5 ? 'Sudáfrica, 1994: fin del apartheid' : 'Sudáfrica: apartheid');
              etq60.ver(v === 2);
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.i >= 4, bien: 'Ghana en 1957, diecisiete países en 1960, Argelia en 1962 y Angola y Mozambique en 1975: en unos treinta años casi todo el mapa cambió. Pero en Sudáfrica el apartheid siguió hasta 1994.', resuelve(c) { c.a.i = 4; } },
        },
        // Fronteras trazadas con regla.
        10: {
          invita: 'Estás en una mesa europea de 1884 con una regla. Arrastra la regla para trazar la frontera entre dos colonias y mira qué pasa con los pueblos. Pruébala en varios lugares.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 4.6], c: 'c3', en: [0, 0.05, -0.3], dentro: g, redondo: 0.2 });
            const pueblos = [{ n: 'pueblo A', x: [-4.2, -1.3], c: 'a' }, { n: 'pueblo B', x: [-1.8, 1.6], c: 'd' }, { n: 'pueblo C', x: [1.1, 4.2], c: 'b' }];
            pueblos.forEach((p, k) => {
              for (let i = 0; i < 9; i++) {
                const x = p.x[0] + 0.2 + ((i * 0.37 + k * 0.11) % 1) * (p.x[1] - p.x[0] - 0.4), z = -2.1 + ((i * 0.61 + k * 0.3) % 1) * 3.4;
                T.caja({ t: [0.32, 0.3, 0.32], c: p.c, en: [x, 0.25, z], dentro: g, redondo: 0.2 });
              }
            });
            const regla = T.caja({ t: [0.12, 0.1, 4.8], c: 'blanco', en: [0, 0.45, -0.3], dentro: g, redondo: 0.3 });
            const lee = T.etiqueta('', { obj: regla, off: [0, 1.2, -2.6], cls: 'grande' });
            T.arrastra(regla, { eje: 'x', de: -3, a: 3, paso: 1, valor: 0, nombre: 'Frontera', texto: v => `${v > 0 ? '+' : ''}${v}`, al: (v, desde) => {
              if (desde !== 'ini') a.probadas.add(v);
              const partidos = pueblos.filter(p => v > p.x[0] + 0.2 && v < p.x[1] - 0.2).map(p => p.n);
              lee.texto(partidos.length ? `Queda partido: ${partidos.join(' y ')}` : '');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size >= 3, bien: 'Por donde pases la regla, algún pueblo queda partido: las rayas se trazaron sin mirar quién vivía allí. Por eso muchas fronteras rectas cuentan una historia colonial.', resuelve(c) { [-2, 0, 2].forEach(v => c.a.probadas.add(v)); } },
        },
        // El boicot de Montgomery.
        14: {
          invita: 'Este bus vive de sus pasajeros, y la caja de monedas es lo que gana la empresa. Mueve el mando para que la gente deje de subirse y mira qué le pasa a la caja.',
          pon(T, c) {
            const a = c.a = { fuera: 0 };
            const g = T.grupo(); mesa(T, g);
            const bus = T.grupo({ en: [-1.2, 0, -0.6], dentro: g });
            T.caja({ t: [4.6, 1.5, 1.6], c: 'a', en: [0, 0.95, 0], dentro: bus, redondo: 0.15, opac: 0.55 });
            [[-1.6, 0.8], [1.6, 0.8], [-1.6, -0.8], [1.6, -0.8]].forEach(([x, z]) => T.cilindro({ r: 0.3, h: 0.25, c: 'n1', en: [x, 0.3, z], rot: [Math.PI / 2, 0, 0], dentro: bus }));
            const gente = Array.from({ length: 10 }, (_, k) => persona(T, g, [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75], 'a1', 0.8));
            const caja = T.caja({ t: [1.2, 0.2, 1.2], c: 'gris', en: [3.4, 0.1, -0.6], dentro: g });
            const monedas = Array.from({ length: 10 }, (_, k) => T.cilindro({ r: 0.35, h: 0.14, c: 'd', en: [3.4, 0.27 + k * 0.16, -0.6], dentro: g }));
            const lee = T.etiqueta('', { obj: caja, off: [0, 2.6, 0], cls: 'grande' });
            T.etiqueta('caja de la empresa', { obj: caja, off: [0, -0.4, 0.9] });
            riel(T, g, { x0: -3, x1: 1.5, z: 2.6, de: 0, a: 10, valor: 0, nombre: 'Dejan el bus', texto: v => `${v} de 10`, al: v => {
              a.fuera = v;
              gente.forEach((p, k) => T.anima(p, { en: k < v ? [-3.8 + (k % 5) * 0.9, 0, 1.2 + Math.floor(k / 5) * 0.6] : [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75] }, 700));
              monedas.forEach((m, k) => T.ver(m, k < 10 - v));
              lee.texto(v >= 8 ? 'La empresa casi no gana' : v ? `Gana ${10 - v} de 10` : 'Gana todo');
            } });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.fuera >= 8, bien: 'Sin pasajeros, la empresa se queda sin ingresos: el boicot presionó donde dolía, sin una sola arma, mientras el caso llegaba a la Corte Suprema.', resuelve(c) { c.a.fuera = 9; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-participacion.js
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
;
//#archivo js/tres-icf-sc-perspectivas.js
// Maqueta 3D del mundo «Conflictos y perspectivas» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma
// su pieza sobre la mesa: témpanos con lo que se pide arriba y el para qué abajo, una mesa de negociación junto a un río, un
// cerro visto por tres personas, tres platos con tres motivos, un barrio que se revisa casa por casa, el reparto de un
// computador, una balanza de viabilidad y el trazado de una vía junto a un sitio sagrado. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  function casa(T, g, en, c = 'blanco') {
    const h = T.grupo({ en, dentro: g });
    T.caja({ t: [0.6, 0.5, 0.6], c, en: [0, 0.25, 0], dentro: h });
    T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [0, 0.7, 0], rot: [0, Math.PI / 4, 0], dentro: h });
    return h;
  }

  TRES.escenas['icf-sc-perspectivas'] = {
    titulo: 'Conflictos y perspectivas en 3D: arrastra para girar, toca a los actores y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-perspectivas-1': {
        // Témpanos: la posición asoma, el interés está debajo.
        2: {
          invita: 'Cada témpano es lo que pide un grupo de vecinos de una discoteca. Baja el nivel del agua con el mando y mira qué hay debajo de lo que piden.',
          pon(T, c) {
            const a = c.a = { nivel: 2 };
            const g = T.grupo(); mesa(T, g);
            const xs = [-2.2, 2.2];
            const arriba = ['Vecinos: «¡Cierren la discoteca!»', 'Empleados: «¡Que siga abierta!»'], abajo = ['para poder dormir', 'para conservar el trabajo'];
            const hielos = xs.map((x, k) => {
              const t = T.grupo({ en: [x, 0, -0.3], dentro: g });
              T.cono({ r: 1.4, h: 3.2, c: 'a1', en: [0, 1.6, 0], dentro: t, opac: 0.9 });
              const base = T.esfera({ r: 0.35, c: k ? 'c' : 'b', en: [0, 0.7, 0], dentro: t });
              T.etiqueta(arriba[k], { obj: t, off: [0, 3.7, 0] });
              base.userData.e = T.etiqueta(abajo[k], { obj: base, off: [0, -0.5, 1.3] });
              return base;
            });
            const puente = T.tubo([[-2.2, 0.7, -0.3], [0, 0.4, 0.4], [2.2, 0.7, -0.3]], { r: 0.08, c: 'd', dentro: g, opac: 0 });
            const ePuente = T.etiqueta('', { obj: puente, off: [0, 0.2, 1.1], cls: 'grande' });
            const agua = T.caja({ t: [9.6, 0.1, 5], c: 'a', en: [0, 2.6, -0.2], dentro: g, opac: 0.88 });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 2, valor: 2, nombre: 'Nivel del agua', texto: v => ['bajo', 'medio', 'alto'][v], al: v => {
              a.nivel = v;
              T.anima(agua, { en: [0, [0.1, 1.3, 2.6][v], -0.2] }, 700);
              hielos.forEach(h => h.userData.e.ver(v < 2));
              T.anima(puente, { opac: v === 0 ? 1 : 0 }, 500);
              ePuente.texto(v === 0 ? 'Los dos intereses caben: bajar el volumen' : '');
            } });
            T.camara([0, 6, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.nivel === 0, bien: 'Arriba las posiciones chocan; abajo, los intereses, dormir y conservar el trabajo, caben juntos. Por ejemplo, bajar el volumen.', resuelve(c) { c.a.nivel = 0; } },
        },
        // La mesa con un actor escondido.
        8: {
          invita: 'Alrededor de esta mesa se decide una mina junto a un río. Toca a cada actor para leer qué quiere y por qué. Busca a alguien a quien le llega el efecto y no tiene silla.',
          pon(T, c) {
            const a = c.a = { hallado: false, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.tubo([[-4.8, 0.06, -2.4], [-2, 0.06, -1.6], [1, 0.06, 0.6], [3.4, 0.06, 1.6], [4.8, 0.06, 2.4]], { r: 0.25, c: 'a', dentro: g });
            const tabla = T.cilindro({ r: 1.3, h: 0.15, c: 'blanco', en: [-1.6, 0.8, 1], dentro: g });
            T.cilindro({ r: 0.15, h: 0.8, c: 'gris', en: [-1.6, 0.4, 1], dentro: g });
            const lee = T.etiqueta('', { obj: tabla, off: [1.2, 2.4, -2.6], cls: 'grande' });
            const actores = [
              { n: 'Pescadores', q: 'quieren el río limpio: de él comen', en: [-3.2, 0, 1], col: 'c' },
              { n: 'Minera', q: 'quiere sacar oro: es su negocio', en: [-1.6, 0, -0.6], col: 'gris' },
              { n: 'Alcaldía', q: 'parece neutral, pero también gana con la mina', en: [0, 0, 1], col: 'a' },
              { n: 'Familias de río abajo', q: 'beben del río y nadie las invitó', en: [3.7, 0, 1.1], col: 'd', fuera: true },
            ];
            actores.forEach((ac, k) => {
              const p = persona(T, g, ac.en, ac.col, 1.1);
              if (ac.fuera) [[0.6, 0.5], [-0.4, 0.8]].forEach(([x, z]) => casa(T, g, [ac.en[0] + x, 0, ac.en[2] - 1.4 + z]));
              p.userData.e = T.etiqueta(ac.fuera ? '?' : ac.n, { obj: p, off: [0, 1.2, 0] });
              T.toca(p, () => {
                a.vistos.add(k); lee.texto(`${ac.n}: ${ac.q}`); p.userData.e.texto(ac.n);
                if (ac.fuera) { a.hallado = true; T.dice('No tiene silla en la mesa, pero el río le lleva el efecto.'); }
              });
            });
            T.camara([0.5, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.hallado, bien: 'Las familias de río abajo no tienen silla, pero el agua sucia les llega a ellas: el actor más fácil de olvidar es quien sufre el efecto sin estar en la mesa.', resuelve(c) { c.a.hallado = true; } },
        },
      },
      'icf-sc-perspectivas-2': {
        // Un cerro, tres miradas.
        2: {
          invita: 'Tres personas miran el mismo cerro. Mueve el mando para ponerte en el lugar de cada una y lee qué ve en el cerro.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const cerro = T.cono({ r: 1.8, h: 2.8, c: 'c3', en: [0, 1.4, -0.4], dentro: g });
            T.cono({ r: 0.5, h: 0.6, c: 'blanco', en: [0, 2.5, -0.4], dentro: g });
            const lee = T.etiqueta('', { obj: cerro, off: [0, 2.2, 0], cls: 'grande' });
            const miradas = [
              { n: 'Geóloga', ve: 'Para la geóloga: un recurso, minerales que se pueden sacar', en: [-3.4, 0, 1.4], cam: [-6, 3.5, 4.5], col: 'a' },
              { n: 'Comunidad', ve: 'Para la comunidad: un ser con el que se convive', en: [0, 0, 2.4], cam: [0, 3.2, 7.5], col: 'd' },
              { n: 'Alpinista', ve: 'Para el alpinista: una meta por alcanzar', en: [3.4, 0, 1.4], cam: [6, 3.5, 4.5], col: 'b' },
            ];
            miradas.forEach(m => {
              const p = persona(T, g, m.en, m.col, 1.2);
              T.toro({ r: 0.1, grosor: 0.03, c: m.col, en: [0, 0.86, 0.12], dentro: p });
              T.etiqueta(m.n, { obj: p, off: [0, 1.3, 0] });
            });
            riel(T, g, { x0: -2, x1: 2, z: 2.8, de: 0, a: 2, valor: 1, nombre: 'Mirar desde', texto: v => miradas[v].n.toLowerCase(), al: (v, desde) => {
              a.vistas.add(v); lee.texto(miradas[v].ve);
              if (desde !== 'ini') T.camara(miradas[v].cam, [0, 1.2, -0.4], 900);
            } });
            T.camara([0, 5, 8.5], [0, 1.2, -0.2], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 3, bien: 'El cerro no cambió; cambió quién lo miraba. Cada cosmovisión sale de la fe, el oficio, la edad o lo vivido.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistas.add(k)); } },
        },
        // La misma acción, tres motivos.
        6: {
          invita: 'Estas tres personas no comen carne. Toca a cada una para leer su motivo y compara: ¿lo hacen por la misma razón?',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [7, 0.2, 1.6], c: 'blanco', en: [0, 0.9, -0.4], dentro: g });
            [-2.4, 2.4].forEach(x => T.cilindro({ r: 0.1, h: 0.9, c: 'gris', en: [x, 0.45, -0.4], dentro: g }));
            const motivos = ['Por convicción: no quiere hacerles daño a los animales', 'Por un beneficio: se lo pidió el médico', 'Por tradición: así comía su familia'];
            const lee = T.etiqueta('', { obj: g, off: [0, 3.4, -0.4], cls: 'grande' });
            motivos.forEach((m, k) => {
              const x = -2.2 + k * 2.2;
              T.cilindro({ r: 0.45, h: 0.06, c: 'blanco', en: [x, 1.04, -0.2], dentro: g });
              T.esfera({ r: 0.2, c: 'd', en: [x - 0.1, 1.15, -0.2], esc: [1, 0.5, 1], dentro: g });
              T.esfera({ r: 0.16, c: 'c', en: [x + 0.18, 1.12, -0.1], esc: [1, 0.5, 1], dentro: g });
              const p = persona(T, g, [x, 0, 0.9], ['a', 'b', 'c'][k], 1.6);
              const e = T.etiqueta('?', { obj: p, off: [0, 1.6, 0] });
              T.toca(p, () => { a.vistos.add(k); e.texto(['convicción', 'beneficio', 'tradición'][k]); lee.texto(m); });
            });
            T.camara([0, 5, 8], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'Los tres hacen lo mismo por razones distintas: convicción, beneficio y tradición. La pregunta es por el motivo que da cada persona, no solo por la acción.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // Tres casos no hablan por todo un barrio.
        8: {
          invita: 'Alguien dice que en este barrio nadie paga el agua y muestra tres casas que no pagan. Mueve el mando para revisar más casas y lee el conteo.',
          pon(T, c) {
            const a = c.a = { rev: 3 };
            const g = T.grupo(); mesa(T, g);
            // las tres primeras de la lista son las que no pagan; las demás sí
            const orden = [6, 13, 2, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19];
            const casas = Array.from({ length: 20 }, (_, k) => casa(T, g, [-3.6 + (k % 5) * 1.8, 0, -2.1 + Math.floor(k / 5) * 1.25], 'gris'));
            const cartel = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 2.6, -2.4], dentro: g });
            T.etiqueta('«En este barrio nadie paga el agua»', { obj: cartel, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: cartel, off: [0, 0, 0], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.75, de: 3, a: 20, valor: 3, nombre: 'Casas revisadas', texto: v => `${v} de 20`, al: v => {
              a.rev = v;
              orden.forEach((k, i) => { const o = casas[k].children[0]; if (o) T.color(o, i >= v ? 'gris' : i < 3 ? 'a3' : 'c'); });
              lee.texto(`Revisadas: ${v} · pagan: ${Math.max(0, v - 3)} · no pagan: 3`);
            } });
            T.camara([0, 7.5, 7], [0, 0.4, -0.3], 800);
          },
          meta: { cumple: c => c.a.rev === 20, bien: 'Al revisar las veinte, diecisiete pagan: tres casos ciertos no hablan por todo el barrio. Ese salto de unos pocos a todos delata el prejuicio.', resuelve(c) { c.a.rev = 20; } },
        },
      },
      'icf-sc-perspectivas-3': {
        // Repartir seis horas de computador.
        0: {
          invita: 'Dos hermanos comparten un computador seis horas al día y cada uno necesita al menos dos para sus tareas. Mueve el reparto de horas hasta que los dos queden atendidos.',
          pon(T, c) {
            const a = c.a = { ana: 6 };
            const g = T.grupo(); mesa(T, g);
            const pc = T.grupo({ en: [0, 0, -0.6], dentro: g });
            T.caja({ t: [1.6, 1, 0.12], c: 'n1', en: [0, 1.1, 0], dentro: pc });
            T.caja({ t: [1.4, 0.8, 0.02], c: 'b1', en: [0, 1.1, 0.07], dentro: pc });
            T.cilindro({ r: 0.06, h: 0.6, c: 'gris', en: [0, 0.3, 0], dentro: pc });
            const horas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.55, 0.25, 0.55], c: 'a', en: [-1.65 + k * 0.66, 0.13, 0.9], dentro: g, redondo: 0.2 }));
            const ana = persona(T, g, [-3.6, 0, 0.6], 'a', 1.3), beto = persona(T, g, [3.6, 0, 0.6], 'c', 1.3);
            const eA = T.etiqueta('', { obj: ana, off: [0, 1.5, 0] }), eB = T.etiqueta('', { obj: beto, off: [0, 1.5, 0] });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 6, valor: 6, nombre: 'Horas para Ana', texto: v => `Ana ${v} · Beto ${6 - v}`, al: v => {
              a.ana = v;
              horas.forEach((h, k) => T.color(h, k < v ? 'a' : 'c'));
              eA.texto(`Ana: ${v} h${v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
              eB.texto(`Beto: ${6 - v} h${6 - v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
            } });
            T.camara([0, 5.5, 8.5], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.ana >= 2 && c.a.ana <= 4, bien: 'Con un reparto así los dos ceden algo y a los dos les alcanza. Si lo acuerdan antes y lo escriben, como los turnos del televisor, se cumple más.', resuelve(c) { c.a.ana = 3; } },
        },
        // La balanza de lo viable.
        4: {
          invita: 'La vereda necesita llevar enfermos al pueblo y tiene poco dinero. Toca cada salida para ponerla en la balanza frente al presupuesto y busca la que sí se puede hacer.',
          pon(T, c) {
            const a = c.a = { elegida: -1 };
            const g = T.grupo(); mesa(T, g);
            T.cilindro({ r: 0.6, r2: 0.8, h: 0.2, c: 'gris', en: [0, 0.1, -1], dentro: g });
            T.cilindro({ r: 0.08, h: 2.2, c: 'gris', en: [0, 1.2, -1], dentro: g });
            const brazo = T.grupo({ en: [0, 2.3, -1], dentro: g });
            T.caja({ t: [4, 0.1, 0.14], c: 'blanco', dentro: brazo });
            const pIzq = T.grupo({ en: [-1.9, -0.7, 0], dentro: brazo }), pDer = T.grupo({ en: [1.9, -0.7, 0], dentro: brazo });
            T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pIzq }); T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pDer });
            const bolsa = T.esfera({ r: 0.4, c: 'd', en: [0, 0.4, 0], dentro: pIzq });
            T.etiqueta('presupuesto', { obj: bolsa, off: [0, 0.7, 0] });
            const lee = T.etiqueta('', { obj: brazo, off: [0, 1.4, 0], cls: 'grande' });
            const salidas = [
              { n: 'Hospital nuevo', peso: 0.35, dice: 'No alcanza el dinero', haz: gr => T.caja({ t: [1, 0.7, 0.8], c: 'blanco', en: [0, 0.35, 0], dentro: gr }) },
              { n: 'Lancha ambulancia', peso: -0.08, dice: 'Alcanza, llega y hay quién la maneje', haz: gr => T.caja({ t: [1, 0.3, 0.45], c: 'b', en: [0, 0.15, 0], dentro: gr, redondo: 0.5 }) },
              { n: 'Decreto que lo ordena', peso: -0.2, dice: 'Cuesta poco, pero nadie lo puede cumplir', haz: gr => T.caja({ t: [0.6, 0.04, 0.8], c: 'blanco', en: [0, 0.04, 0], dentro: gr }) },
            ];
            const objs = salidas.map((s, k) => {
              const gr = T.grupo({ en: [-3 + k * 3, 0, 1.6], dentro: g });
              s.haz(gr); T.etiqueta(s.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, () => {
                a.elegida = k;
                objs.forEach((o, j) => { if (j !== k) { g.add(o); o.position.set(-3 + j * 3, 0, 1.6); } });
                pDer.add(gr); gr.position.set(0, 0.05, 0);
                T.anima(brazo, { rot: [0, 0, -s.peso] }, 800, { resorte: true });
                lee.texto(`${s.n}: ${s.dice}`);
              });
              return gr;
            });
            T.camara([0, 5.5, 8.5], [0, 1.2, 0], 800);
          },
          meta: { cumple: c => c.a.elegida === 1, bien: 'La lancha cabe en el presupuesto, llega a tiempo y hay quién la maneje. Viable no es perfecta: es que se puede hacer.', resuelve(c) { c.a.elegida = 1; } },
        },
        // El trazado de una vía y lo que no se negocia.
        8: {
          invita: 'La vía nueva va de un pueblo al otro y hoy cruza un sitio sagrado del resguardo. Mueve el mando del trazado y busca un camino que los dos lados puedan aceptar.',
          pon(T, c) {
            const a = c.a = { desvio: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 5.2], c: 'c3', en: [0, 0.05, -0.1], dentro: g, redondo: 0.2 });
            [[-4.2, 0], [4.2, 0]].forEach(([x, z], k) => { [[0, -0.5], [0.5, 0.4], [-0.4, 0.5]].forEach(([dx, dz]) => casa(T, g, [x + dx * (k ? -1 : 1), 0.1, z + dz])); });
            const sitio = T.grupo({ en: [0, 0.1, 0], dentro: g });
            T.toro({ r: 0.9, grosor: 0.08, c: 'd', rot: [Math.PI / 2, 0, 0], en: [0, 0.1, 0], dentro: sitio, brillo: true });
            [0, 1, 2, 3, 4].forEach(k => T.cilindro({ r: 0.14, h: 0.6, c: 'gris', en: [Math.cos(k * 1.26) * 0.6, 0.3, Math.sin(k * 1.26) * 0.6], dentro: sitio }));
            T.etiqueta('sitio sagrado', { obj: sitio, off: [0, 1.1, 0] });
            const lee = T.etiqueta('', { obj: sitio, off: [0, 2.6, -1.6], cls: 'grande' });
            let via = null;
            const traza = d => {
              if (via) T.quita(via);
              const dz = d * 0.9;
              via = T.tubo([[-3.6, 0.15, 0], [-1.8, 0.15, dz * 0.6], [0, 0.15, dz], [1.8, 0.15, dz * 0.6], [3.6, 0.15, 0]], { r: 0.13, c: 'blanco', dentro: g, tension: 0.4 });
            };
            riel(T, g, { x0: -2, x1: 2, z: 2.65, de: 0, a: 3, valor: 0, nombre: 'Desvío del trazado', texto: v => ['recta', 'poco', 'rodea el sitio', 'muy lejos'][v], al: v => {
              a.desvio = v; traza(v);
              lee.texto(v < 2 ? 'Cruza el sitio sagrado: para el resguardo no tiene precio' : v === 2 ? 'Rodea el sitio y une los pueblos' : 'Lo rodea, pero sale más larga y cara');
            } });
            traza(0);
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.desvio >= 2, bien: 'El trazado que rodea el sitio sagrado sirve a quienes necesitan la vía y respeta lo que el resguardo no negocia. Eso busca la consulta previa; pagar no lo habría arreglado.', resuelve(c) { c.a.desvio = 2; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-sistemico.js
// Maqueta 3D del mundo «Problemas complejos» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: fichas de dominó (causa y consecuencia), una fogata con leña acumulada (detonante y fondo) y dos pueblos con su
// recibo del agua (juntas no es por). Lección 2: un proyecto que se gira para ver sus caras y una acera con puestos de
// venta y dos barras que chocan. Lección 3: un globo que se aprieta, ratas en la calle y en jaulas, y dos contadores de un
// cruce peligroso. Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  // Dos barras que se leen juntas (de 0 a 100): devuelve una función que las pinta.
  const barras = (T, x0, nombres, cols) => {
    const bs = nombres.map((n, k) => {
      const b = T.caja({ t: [0.9, 1, 0.9], c: cols[k], en: [x0 + k * 1.3, 0.5, 1.4], redondo: 0.1 });
      T.etiqueta(n, { en: [x0 + k * 1.3, 0.1, 2.2], cls: 'num' });
      b.userData.v = T.etiqueta('', { obj: b, off: [0, 0.2, 0.6] });
      return b;
    });
    return vals => vals.forEach((v, k) => { const h = Math.max(0.05, v / 100 * 3); T.anima(bs[k], { esc: [1, h, 1], en: [bs[k].position.x, h / 2, 1.4] }, 350); bs[k].userData.v.texto(`${Math.round(v)} %`); });
  };

  TRES.escenas['icf-sc-sistemico'] = {
    titulo: 'Causas, dimensiones e intervenciones en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { cayo: false, fondo: 0, fuego: '', comparo: false, caras: {}, puestos: 20, aprieto: 0, mes: 0, elegido: '' };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-sc-sistemico-1': {
        0: {
          invita: 'Toca la primera ficha de dominó y mira qué pasa con las demás. Fíjate cuál fue la causa y cuál la última consecuencia.',
          pon(T, c) {
            c.cayo = false;
            const fichas = [0, 1, 2, 3, 4, 5].map(k => T.caja({ t: [0.22, 1.3, 0.8], c: k ? 'a' : 'd', en: [-3.5 + k * 1.2, 0.65, 0], redondo: 0.2 }));
            T.etiqueta('la fábrica bota residuos al río', { obj: fichas[0], off: [0, 1.1, 0] });
            T.etiqueta('desaparecen los peces', { obj: fichas[5], off: [0, 1.1, 0] });
            const rio = T.tubo([[-4.8, 0.03, 1.6], [0, 0.03, 1.3], [4.8, 0.03, 1.7]], { r: 0.2, c: 'b' });
            T.toca(fichas[0], () => {
              if (c.cayo) return; c.cayo = true;
              fichas.forEach((f, k) => setTimeout(() => T.anima(f, { rot: [0, 0, -1.2], en: [f.position.x + 0.45, 0.4, 0] }, 380), k * 320));
              setTimeout(() => { T.color(rio, 'gris'); T.dice('Una ficha tumba a la siguiente: de la causa a la consecuencia, siempre en orden.'); }, 6 * 320);
            });
            T.camara([0, 4.5, 8], [0, 0.8, 0.3], 700);
          },
          meta: { cumple: c => c.cayo, bien: 'Botar residuos al río es la causa; que desaparezcan los peces, la consecuencia. Van en orden, como fichas de dominó.', resuelve(c) { c.cayo = true; } },
        },
        2: {
          invita: 'Toca el fósforo con la leña que hay. Luego suma leña con el mando y vuelve a tocarlo. ¿Qué hace grande el fuego: la chispa o lo que se venía juntando?',
          pon(T, c) {
            c.fondo = 0; c.fuego = '';
            const nombres = ['un año sin alumbrado', 'tres robos en el mes', 'nadie respondía las cartas'];
            const lenos = nombres.map((n, k) => {
              const l = T.cilindro({ r: 0.18, h: 2, c: 'n1', en: [-0.2 + k * 0.2, 0.2 + k * 0.3, 0], rot: [0, k * 1.1, Math.PI / 2] });
              l.userData.e = T.etiqueta(n, { obj: l, off: [2.2, 0.1, 0], cls: 'num' });
              return l;
            });
            const llama = T.cono({ r: 0.6, h: 1.6, c: 'oro', en: [0, 0.8, 0], brillo: 'oro', esc: 0.01 });
            const fosforo = T.grupo({ en: [3, 0, 1] });
            T.cilindro({ r: 0.05, h: 0.9, c: 'blanco', en: [0, 0.45, 0], dentro: fosforo });
            T.esfera({ r: 0.1, c: 'bad', en: [0, 0.95, 0], dentro: fosforo });
            T.etiqueta('el bombillo que se fundió', { obj: fosforo, off: [0, 1.3, 0] });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            const lee = T.etiqueta('', { en: [0, 3.2, -0.8], cls: 'grande' });
            c.pintaL = () => {
              lenos.forEach((l, k) => { T.ver(l, k < c.fondo); l.userData.e.ver(k < c.fondo); });
              if (c.fuego) { const e = c.fondo === 3 ? 1.3 : c.fondo ? 0.3 + c.fondo * 0.25 : 0.12; T.anima(llama, { esc: e }, 600, { resorte: true }); }
              lee.texto(c.fuego ? (c.fondo === 3 ? 'protesta grande: el fondo venía preparándola' : c.fondo ? 'algo de fuego: falta leña acumulada' : 'la chispa sola se apaga') : `leña acumulada: ${c.fondo} de 3`);
            };
            T.toca(fosforo, () => { c.fuego = c.fondo === 3 ? 'grande' : 'chico'; T.anima(fosforo, { en: [0.4, 0.3, 0.4] }, 500).then?.(() => T.anima(fosforo, { en: [3, 0, 1] }, 600)); c.pintaL(); });
            T.camara([0, 4.5, 8], [0, 1, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Leña acumulada', texto: v => `${v}`, mapa: v => -3 + v * 0.6, al: v => { c.fondo = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.fuego === 'grande', bien: 'El bombillo fundido fue solo el detonante. Lo que hizo grande la protesta fue lo de fondo: un año a oscuras, los robos y que nadie respondiera.', resuelve(c) { c.fondo = 3; c.fuego = 'grande'; c.pintaL?.(); } },
        },
        6: {
          invita: 'En este pueblo llegó una familia nueva el mismo mes en que subió el agua. Toca el pueblo de al lado, donde no llegó nadie, y compara su recibo del agua.',
          pon(T, c) {
            c.comparo = false;
            const pueblo = (x, nombre) => {
              const g = T.grupo({ en: [x, 0, -0.4] });
              T.caja({ t: [3, 0.15, 2.4], c: 'c3', en: [0, 0.08, 0], dentro: g, redondo: 0.2 });
              [[-0.8, -0.4], [0.2, -0.6], [0.8, 0.4]].forEach(([a, b]) => { T.caja({ t: [0.5, 0.4, 0.5], c: 'a1', en: [a, 0.35, b], dentro: g }); T.cono({ r: 0.42, h: 0.35, c: 'n1', en: [a, 0.72, b], dentro: g }); });
              T.etiqueta(nombre, { obj: g, off: [0, 0.3, 1.6], cls: 'num' });
              return g;
            };
            pueblo(-2.4, 'este pueblo'); const b = pueblo(2.4, 'pueblo vecino');
            const fam = persona(T, [-1.6, 0.15, 0.3], 'd');
            T.etiqueta('familia nueva', { obj: fam, off: [0, 1.1, 0] });
            const recibo = (x, txt) => { const r = T.caja({ t: [1, 0.06, 1.3], c: 'blanco', en: [x, 1.8, -0.4], rot: [0.9, 0, 0] }); T.etiqueta(txt, { obj: r, off: [0, 0.7, 0] }); return r; };
            recibo(-2.4, 'agua: sube');
            const tapa = T.caja({ t: [1.1, 0.1, 1.4], c: 'n1', en: [2.4, 1.8, -0.4], rot: [0.9, 0, 0] });
            T.etiqueta('¿y aquí?', { obj: tapa, off: [0, 0.7, 0] });
            T.toca(b, () => {
              if (c.comparo) return; c.comparo = true; T.quita(tapa);
              recibo(2.4, 'agua: también sube');
              T.dice('Aquí no llegó nadie y el agua subió igual. Ese mes subió en todo el país.');
            });
            T.camara([0, 5, 8], [0, 0.9, -0.3], 700);
          },
          meta: { cumple: c => c.comparo, bien: 'En el pueblo vecino el agua también subió: la familia no es la causa. Que dos cosas pasen juntas no prueba que una cause la otra.', resuelve(c) { c.comparo = true; } },
        },
      },
      'icf-sc-sistemico-2': {
        2: {
          invita: 'Una cantera llega al pueblo. Toca la maqueta para girarla y mira cada cara: ¿qué toca este proyecto además del dinero?',
          pon(T, c) {
            c.caras = {};
            const cubo = T.grupo({ en: [0, 1.3, 0] });
            T.caja({ t: [2.2, 2.2, 2.2], c: 'n1', dentro: cubo, redondo: 0.08 });
            const caras = [['económica', 'da empleo a cien personas', 'd'], ['ambiental', 'seca un humedal', 'c'], ['cultural', 'tapa un camino sagrado', 'b'], ['legal', 'le falta un permiso', 'a']];
            caras.forEach(([n, , col], k) => {
              const ang = k * Math.PI / 2;   // la cara k mira hacia afuera; al girar el cubo k cuartos de vuelta, queda al frente
              const p = T.caja({ t: [1.6, 1.6, 0.06], c: col, en: [Math.sin(ang) * 1.12, 0, Math.cos(ang) * 1.12], rot: [0, ang, 0], dentro: cubo });
              T.etiqueta(n, { obj: p, off: [0, 1, 0], cls: 'num' });
            });
            const lee = T.etiqueta('', { en: [0, 3.4, 0], cls: 'grande' });
            let giro = 0;
            const muestra = () => { const k = ((giro % 4) + 4) % 4, [n, que] = caras[k]; c.caras[k] = true; lee.texto(`${n}: ${que}`); };
            T.toca(cubo, () => { giro++; T.anima(cubo, { rot: [0, -giro * Math.PI / 2, 0] }, 600, { resorte: true }); muestra(); });
            muestra();
            T.camara([0, 4, 7.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.caras).length === 4, bien: 'Empleo (económica), un humedal (ambiental), un camino sagrado (cultural) y un permiso (legal): un mismo proyecto tiene varias dimensiones a la vez.', resuelve(c) { c.caras = { 0: 1, 1: 1, 2: 1, 3: 1 }; } },
        },
        4: {
          invita: 'Veinte familias venden en la acera. Quita puestos con el mando hasta dejarla libre y mira las dos barras: ¿mejoran las dos a la vez?',
          pon(T, c) {
            c.puestos = 20;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.6], redondo: 0.2 }));
            const gente = [0, 1, 2].map(k => persona(T, [-3 + k * 2.4, 0.12, -1.1], 'a1'));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.2, 1.6] });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              gente.forEach((g, k) => T.anima(g, { en: [-3 + k * 2.4 + (20 - c.puestos) * 0.04, 0.12, -1.1] }, 300));
              pinta([100 - 4 * c.puestos, 5 * c.puestos]);
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 20, nombre: 'Puestos en la acera', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 0, bien: 'Con la acera libre se camina mejor, pero las veinte familias pierden su ingreso: mejorar una dimensión empeoró otra. Eso es un choque.', resuelve(c) { c.puestos = 0; c.pintaL?.(); } },
        },
        6: {
          invita: 'Ninguna de las dos barras puede quedar por debajo de la mitad. Mueve el mando de los puestos por turnos y busca un arreglo que sostenga a los dos lados.',
          pon(T, c) {
            c.puestos = 0;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const franja = T.caja({ t: [8, 0.02, 0.5], c: 'a1', en: [-0.8, 0.13, -0.95], sombra: false });
            T.etiqueta('franja libre para caminar', { obj: franja, off: [-2.8, 0.2, 0.4], cls: 'num' });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.7], redondo: 0.2 }));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.2, 1.6] });
            const lee = T.etiqueta('', { en: [0, 3.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              const cam = 100 - 4 * c.puestos, ing = 5 * c.puestos;
              pinta([cam, ing]);
              lee.texto(cam >= 50 && ing >= 50 ? 'los dos lados ceden un poco y se sostienen' : 'un lado queda por debajo de la mitad');
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 0, nombre: 'Puestos por turno', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 10, bien: 'Con diez puestos por turno y una franja libre se camina y la mitad de las familias vende cada día: nadie gana todo, pero la salida se sostiene.', resuelve(c) { c.puestos = 10; c.pintaL?.(); } },
        },
      },
      'icf-sc-sistemico-3': {
        0: {
          invita: 'Aprieta el globo con el mando, poco a poco. Mira el otro lado: lo que hundes por una parte, ¿desaparece o sale por otra?',
          pon(T, c) {
            c.aprieto = 0;
            const globo = T.esfera({ r: 1.2, c: 'b', en: [0, 1.4, 0] });
            const mano = T.caja({ t: [0.5, 1.2, 1], c: 'a1', en: [-2, 1.4, 0], redondo: 0.4 });
            T.etiqueta('la medida', { obj: mano, off: [0, 1, 0] });
            const lee = T.etiqueta('', { en: [0, 3.5, 0], cls: 'grande' });
            c.pintaL = () => {
              const k = c.aprieto / 3;
              T.anima(globo, { esc: [1 - 0.3 * k, 1 + 0.2 * k, 1 + 0.2 * k], en: [0.45 * k, 1.4, 0] }, 400, { resorte: true });
              lee.texto(k ? (k === 1 ? 'se hundió de un lado y salió por el otro' : 'el lado de la derecha empieza a crecer') : 'globo quieto');
            };
            T.camara([0, 4, 7], [0, 1.3, 0], 700);
            T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Apretar', texto: v => `${v} de 3`, mapa: v => -2 + v * 0.3, al: v => { c.aprieto = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.aprieto === 3, bien: 'Lo que hundes por un lado sale por otro. Así pasa con una intervención: tiene una meta, pero la gente se acomoda y el efecto aparece en otra parte.', resuelve(c) { c.aprieto = 3; c.pintaL?.(); } },
        },
        2: {
          invita: 'La alcaldía paga por cada rata muerta. Mueve el mando de los meses y cuenta las ratas de la calle y las de las jaulas. ¿Qué hizo alguien para cobrar?',
          pon(T, c) {
            c.mes = 0;
            const calle = [12, 8, 5, 6, 8], jaula = [0, 0, 6, 14, 22];
            const jaulaG = T.grupo({ en: [3, 0, -0.6] });
            T.caja({ t: [2.4, 1.2, 1.6], c: 'gris', en: [0, 0.6, 0], dentro: jaulaG, opac: 0.25 });
            T.etiqueta('criadero', { obj: jaulaG, off: [0, 1.6, 0] });
            // 12 ratas posibles en la calle y 22 en el criadero; las que no están se esconden bajo la mesa
            const fuera = [0, -5, 0];
            const meta = Array.from({ length: 34 }, () => fuera);
            T.particulas(34, { r: 0.13, c: 'n1', mueve: (q, t, k) => q.set(...meta[k]) });
            const lee = T.etiqueta('', { en: [0, 3, -0.6], cls: 'grande' });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            c.pintaL = () => {
              const enCalle = calle[c.mes], enJaula = jaula[c.mes];
              for (let k = 0; k < 12; k++) meta[k] = k < enCalle ? [-4 + (k % 6) * 0.7, 0.15, -0.6 + Math.floor(k / 6) * 0.8] : fuera;
              for (let j = 0; j < 22; j++) meta[12 + j] = j < enJaula ? [2.1 + (j % 6) * 0.36, 0.15 + Math.floor(j / 6) * 0.26, -1.2 + (j % 3) * 0.3] : fuera;
              lee.texto(`mes ${c.mes} · en la calle ${enCalle} · criadas ${enJaula} · total ${enCalle + enJaula}`);
            };
            T.camara([0, 6, 7.5], [0, 0.4, -0.3], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -3 + v * 0.8, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.mes === 4, bien: 'Al comienzo bajan las ratas de la calle: efecto buscado. Luego alguien las cría para cobrar y al final hay más ratas que al principio: un efecto no buscado.', resuelve(c) { c.mes = 4; c.pintaL?.(); } },
        },
        6: {
          invita: 'Pusieron cámaras con multas para tener menos accidentes en este cruce. Mueve los meses y luego toca el contador que de verdad te dice si la medida funciona.',
          pon(T, c) {
            c.elegido = ''; c.mes = 0;
            T.caja({ t: [10, 0.04, 1.2], c: 'gris', en: [0, 0.03, 0.4], sombra: false });
            T.caja({ t: [1.2, 0.04, 5], c: 'gris', en: [0, 0.035, 0], sombra: false });
            const cam = T.caja({ t: [0.4, 0.3, 0.3], c: 'n1', en: [1, 1.6, -0.6] });
            T.cilindro({ r: 0.04, h: 1.5, c: 'gris', en: [1, 0.75, -0.6] });
            T.etiqueta('cámara', { obj: cam, off: [0, 0.4, 0] });
            const multas = [0, 40, 75, 110], heridos = [12, 11, 6, 4];
            const cont = [['multas puestas', 'a', -3.4], ['personas heridas', 'c', 3.4]].map(([n, col, x]) => {
              const b = T.caja({ t: [1.6, 1, 0.5], c: col, en: [x, 0.5, -1.6], redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.8, 0] });
              b.userData.v = T.etiqueta('', { obj: b, off: [0, 0, 0.35], cls: 'grande' });
              return b;
            });
            c.pintaL = () => { cont[0].userData.v.texto(String(multas[c.mes])); cont[1].userData.v.texto(String(heridos[c.mes])); };
            cont.forEach((b, k) => T.toca(b, () => {
              c.elegido = k ? 'heridos' : 'multas';
              T.color(b, k ? 'ok' : 'bad');
              T.dice(k ? 'Ese mide la meta: menos accidentes, menos heridos.' : 'Las multas dicen cuánto se castigó, no si hubo menos accidentes.');
            }));
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, 0.2, 2.3] });
            T.camara([0, 6.5, 7.5], [0, 0.4, -0.4], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -1.5 + v, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.elegido === 'heridos', bien: 'Contar heridos se acerca a la meta; contar multas solo mide cuánto se castigó. Mide lo que importa, no lo más fácil, y decide antes cuándo corregir.', resuelve(c) { c.elegido = 'heridos'; } },
        },
      },
    },
  };
})();
;
//#archivo js/explora-maqueta.js
// Explora · maqueta (spec 2026-12-27-icfes-inmersivo). Va después de explora.js; usa el escenario TRES (js/tres.js) y las
// maquetas por mundo (js/tres-<mundo>.js). Cada acto de una maqueta es un paso normal de la explicación, sin chat: una frase,
// la escena en 3D (o en vista plana si lo que se mira es un dibujo) y algo que lograr con las manos. Va DESPUÉS de la
// explicación con la que hace pareja: primero se entiende, luego se manipula.
//
// Los actos no se escriben en EXPLORA: `xpMaquetas(id)` los mete al abrir la lección y solo si el equipo puede con 3D
// (TRES.puede). Sin WebGL o con «reducir movimiento», la lección queda como estaba.
const XP_MAQUETA_ESPERA = 45000;   // quien no lo logra puede seguir después de este tiempo

function xpMaquetas(id) {
  const def = EXPLORA[id];
  if (!def || def.conMaquetas || typeof TRES === 'undefined' || !TRES.puede()) return;
  const actos = TRES.escena(id)?.actos?.[id];
  if (!actos) return;
  def.conMaquetas = true;
  delete XP_MEM[id];   // si ya se había abierto sin 3D, su avance contaba los pasos sin estos
  // El número de un acto cuenta los pasos de la lección sin los laboratorios (js/explora-inmersa.js), que se añadieron después.
  const suyos = def.pasos.filter(p => p.tipo !== 'inmersa');
  for (const k of Object.keys(actos).map(Number)) {
    const p = suyos[k];
    if (p) def.pasos.splice(def.pasos.indexOf(p) + 1, 0, xpMaquetaPaso(id, k, actos[k], p.cap));
  }
}
const xpMaquetaPaso = (id, k, a, cap) => ({ cap, tipo: 'maqueta', leccion: id, acto: k, texto: a.invita, idea: a.meta?.bien || 'Así se ve la idea en el espacio.' });

XP.maqueta = {
  ini: () => ({ ok: false }),
  ok: s => !!s.ok,
  sol: () => ({ ok: true }),
  lee: () => '',
  dice: s => (s.salto ? 'Sigue: puedes volver a esta escena cuando quieras.' : ''),
};

XPD.maqueta = (stage, p, s, api) => {
  stage.innerHTML = '<div class="mq-caja"><p class="mq-carga">Preparando la escena…</p></div><button type="button" class="mq-seguir" hidden>Seguir sin lograrlo</button>';
  const caja = stage.firstElementChild, seguir = stage.lastElementChild;
  let T = null, maq = null, muerto = false, reloj = 0, espera = 0;
  const cumplido = extra => { clearInterval(reloj); clearTimeout(espera); seguir.hidden = true; api.set({ ok: true, ...extra }); };
  seguir.onclick = () => cumplido({ salto: true });
  const falla = e => {   // la escena no abrió: la idea se lee y la lección no se detiene
    if (e) console.warn('maqueta', p.leccion, p.acto, e);
    maq?.destruye(); maq = null; T?.destruye(); T = null;
    caja.innerHTML = '<p class="mq-carga">La escena en 3D no pudo abrirse aquí. Lee la idea y sigue.</p>';
    cumplido();
  };
  TRES.listo(9000).then(ok => {
    if (muerto) return;
    if (!ok) return falla();
    try {
      caja.textContent = '';
      T = TRES.monta(caja, { titulo: TRES.escena(p.leccion).titulo });
      maq = TRES.maqueta(T, p.leccion);
      const a = maq.ve(p.acto);
      if (s.ok) return;   // ya se logró: queda para volver a jugar con ella
      if (!a.meta) return cumplido();
      reloj = setInterval(() => { let y = false; try { y = maq.cumple(p.acto); } catch (e) { return falla(e); } if (y) cumplido(); }, 200);
      espera = setTimeout(() => { seguir.hidden = false; }, XP_MAQUETA_ESPERA);
    } catch (e) { falla(e); }
  });
  const limpia = () => { muerto = true; clearInterval(reloj); clearTimeout(espera); maq?.destruye(); T?.destruye(); };
  limpia.maqueta = () => ({ T, maq, resuelve: () => TRES.escena(p.leccion).actos[p.leccion][p.acto].meta?.resuelve?.(maq.ctx) });   // para el robot
  stage._maqueta = limpia.maqueta;
  return limpia;
};
;
//#archivo js/explora-inmersa.js
// Explora · inmersa (spec 2026-12-27-icfes-inmersivo). Va después de explora-simula.js y de tres.js. Un laboratorio dentro de
// la explicación: una escena en 3D grande que se gira y se manipula, una gráfica en 2D enlazada (lo que pasa en la escena se
// dibuja al mismo tiempo, y su punto también se arrastra) y mandos con su número. Antes de mover, el estudiante predice.
//
// Un mundo son datos y dos funciones de dibujo:
//   INM.mundos['nombre'] = {
//     titulo, v: { k: valor }, mandos: { k: { n: 'Rapidez', u: 'm/s', min, max, paso, c: 'a', dec? } },
//     calc(v) → r            (puro: la ciencia; aquí no se dibuja nada)
//     lee(v, r), dice(v, r)  (la cuenta en TeX y la frase con que la escena responde)
//     datos(v, r, t) → [{ n, x, c }]   (números grandes sobre la escena)
//     camara: { en, mira }, dura?: s | (v, r) → s   (dura: el experimento corre al soltar un mando y termina en ese tiempo)
//     monta(T, K, L) → c     (las piezas), cambia(c, v, r, L) (un mando se movió), cuadro(c, v, r, t, dt, L) (cada cuadro)
//     grafs(v, r) → [{ x: { n, de, a }, y: { n, de, a }, curvas: [{ p: [[x, y]], c, cls?: 'fan'|'area', n? }],
//                      punto?(v, r, t) → [x, y, c] | [[x, y, c]…], marcas?: [{ x?, y?, t }],
//                      viva?(v, r, t) → [{ p, c }]   (una curva que cambia en cada cuadro)
//                      asas?: [{ k, en: [x, y], c, de(x, y) → valor }] }]
//   }
//   inmHaz('nombre', texto, { v, mueve: ['k'], predice: { q, ops, bien, porque }, hasta(r, v) → bool, sol: { k } }, idea)
// Sin WebGL o con «reducir movimiento» quedan la gráfica, los mandos y la meta: la lección se aprende igual.
const INM = { mundos: {} };

(() => {
  const n1 = x => String(Math.round(x * 10) / 10), W = 340, H = 168, MX = 38, MY = 26, TOP = 20, DER = 14;
  INM.num = (x, d = 1) => (+x.toFixed(d) === 0 ? '0' : String(+x.toFixed(d))).replace('-', '−').replace(/\B(?=(\d{3})+(?=$|\.))/g, m => (Math.abs(x) >= 10000 ? ' ' : m));
  INM.mapa = g => {
    const ax = (W - MX - DER) / (g.x.a - g.x.de), ay = (H - MY - TOP) / (g.y.a - g.y.de);
    return { X: x => MX + (x - g.x.de) * ax, Y: y => H - MY - (y - g.y.de) * ay, x: X => (X - MX) / ax + g.x.de, y: Y => (H - MY - Y) / ay + g.y.de };
  };
  // Paso «redondo» para las marcas de un eje: de 3 a 6 marcas.
  INM.paso = (de, a) => { const b = (a - de) / 5, p = 10 ** Math.floor(Math.log10(b)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= b * 0.999); };
  const linea = (m, pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(m.X(x))} ${n1(m.Y(y))}`).join('');

  // La parte quieta de una gráfica: ejes, marcas, curvas y asas.
  INM.graf = (g, k = 0) => {
    const m = INM.mapa(g); let s = '';
    const px = g.x.paso || INM.paso(g.x.de, g.x.a), py = g.y.paso || INM.paso(g.y.de, g.y.a), eps = 1e-6;
    for (let x = Math.ceil(g.x.de / px - eps) * px; x <= g.x.a + eps; x += px) s += `<path class="inm-rej" d="M${n1(m.X(x))} ${TOP}V${H - MY}"/><text class="inm-t" x="${n1(m.X(x))}" y="${H - MY + 13}" text-anchor="middle">${INM.num(x, 2)}</text>`;
    for (let y = Math.ceil(g.y.de / py - eps) * py; y <= g.y.a + eps; y += py) s += `<path class="inm-rej" d="M${MX} ${n1(m.Y(y))}H${W - DER}"/><text class="inm-t" x="${MX - 5}" y="${n1(m.Y(y) + 3.5)}" text-anchor="end">${INM.num(y, 2)}</text>`;
    const y0 = g.y.de < 0 && g.y.a > 0 ? m.Y(0) : H - MY;
    s += `<path class="inm-eje" d="M${MX} ${TOP - 4}V${H - MY}M${MX} ${n1(y0)}H${W - DER + 4}"/><text class="inm-n" x="${MX - 4}" y="${TOP - 9}">${esc(g.y.n)}</text><text class="inm-n" x="${W - DER + 2}" y="${H - 2}" text-anchor="end">${esc(g.x.n)}</text>`;
    s += `<clipPath id="inm-c${k}"><rect x="${MX}" y="${TOP - 6}" width="${W - MX - DER + 5}" height="${H - MY - TOP + 7}"/></clipPath><g clip-path="url(#inm-c${k})">`;
    for (const c of g.curvas || []) {
      if (!c.p.length) continue;
      if (c.cls === 'area') s += `<path class="inm-area z-${c.c}" d="${linea(m, c.p)}L${n1(m.X(c.p.at(-1)[0]))} ${n1(m.Y(Math.max(0, g.y.de)))}L${n1(m.X(c.p[0][0]))} ${n1(m.Y(Math.max(0, g.y.de)))}Z"/>`;
      else s += `<path class="inm-cur z-${c.c}${c.cls ? ' ' + c.cls : ''}" d="${linea(m, c.p)}"/>`;
    }
    s += '</g>';
    for (const c of g.curvas || []) if (c.n) { const [x, y] = c.en || c.p.at(-1); s += `<text class="inm-r z-${c.c}" x="${n1(Math.min(W - DER, m.X(x)))}" y="${n1(Math.max(TOP + 4, m.Y(y) - 6))}" text-anchor="${c.lado || 'end'}">${esc(c.n)}</text>`; }
    const izq = q => m.X(q.x) > (MX + W - DER) / 2;
    for (const q of g.marcas || []) {
      if (q.y != null) s += `<path class="inm-meta" d="M${MX} ${n1(m.Y(q.y))}H${W - DER}"/><text class="inm-r" x="${W - DER}" y="${n1(m.Y(q.y) - 5)}" text-anchor="end">${esc(q.t || '')}</text>`;
      if (q.x != null) s += `<path class="inm-meta" d="M${n1(m.X(q.x))} ${TOP}V${H - MY}"/><text class="inm-r" x="${n1(m.X(q.x) + (izq(q) ? -4 : 4))}" y="${TOP + 7}"${izq(q) ? ' text-anchor="end"' : ''}>${esc(q.t || '')}</text>`;
    }
    return s;
  };
  INM.curva = (f, de, a, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = de + (a - de) * i / n; return [x, f(x)]; });

  // ---------------------------------------------------------------------------------------------------------- piezas 3D
  // Lo que TRES no trae: superficies que ondulan, piezas torneadas, nubes de partículas de colores, rastros y luces.
  INM.piezas = T => {
    const T3 = T.THREE, col = c => new T3.Color().setStyle(T.tinta(c));
    const K = {
      col,
      // Perfil [r, y] que gira alrededor del eje: vasos, émbolos, bombillos.
      torno: (perfil, op = {}) => T.pon(new T3.Mesh(new T3.LatheGeometry(perfil.map(([r, y]) => new T3.Vector2(r, y)), op.seg || 56), T.mat(op.c || 'b', { doble: true, ...op })), op),
      varilla(a, b, r, op = {}) { const A = new T3.Vector3(...a), d = new T3.Vector3(...b).sub(A), m = new T3.Mesh(new T3.CylinderGeometry(r, r, d.length(), 14), T.mat(op.c || 'gris', op)); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()); return T.pon(m, { ...op, en: undefined }); },
      // Rejilla nx × nz de alto cambiante: `pinta(f, color?)` con f(x, z) → y y color(x, y, z) → THREE.Color.
      superficie(op) {
        const [w, d] = op.t, [nx, nz] = op.n, g = new T3.PlaneGeometry(w, d, nx, nz); g.rotateX(-Math.PI / 2);
        const cs = new Float32Array(g.attributes.position.count * 3).fill(1); g.setAttribute('color', new T3.BufferAttribute(cs, 3));
        const mt = T.mat(op.c || 'blanco', { doble: true, propia: 0, ...op }); mt.vertexColors = !!op.colores;
        const m = T.pon(new T3.Mesh(g, mt), op), P = g.attributes.position;
        m.userData.pinta = (f, color) => { for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = f(x, z, i); P.setY(i, y); if (color) { const c = color(x, y, z, i); cs[i * 3] = c.r; cs[i * 3 + 1] = c.g; cs[i * 3 + 2] = c.b; } } P.needsUpdate = true; if (color) g.attributes.color.needsUpdate = true; g.computeVertexNormals(); };
        return m;
      },
      // Muchas esferas de una vez. pon(k, x, y, z, escala?) y color(k, c); al final, `lista()`.
      nube(n, op = {}) {
        const mt = T.mat('blanco', { propia: 0.12, rugoso: 0.3, ...op }); mt.color.set(0xffffff); mt.emissive.set(op.brillo ? T.tinta(op.c || 'b') : 0x000000);
        const g = new T3.InstancedMesh(op.caja ? new T3.BoxGeometry(...op.caja) : new T3.SphereGeometry(op.r || 0.1, 18, 12), mt, n), m4 = new T3.Matrix4(), q = new T3.Quaternion(), p = new T3.Vector3(), e = new T3.Vector3();
        T.pon(g, op); g.frustumCulled = false; const c0 = col(op.c || 'b'); for (let k = 0; k < n; k++) { g.setColorAt(k, c0); g.setMatrixAt(k, m4.makeScale(0, 0, 0)); }
        const colores = {}, N = { g, n, pon(k, x, y, z, s = 1) { g.setMatrixAt(k, m4.compose(p.set(x, y, z), q, e.setScalar(s))); }, color(k, c) { g.setColorAt(k, typeof c === 'string' ? (colores[c] ||= col(c)) : c); N.pinto = true; }, lista() { g.instanceMatrix.needsUpdate = true; if (N.pinto && g.instanceColor) g.instanceColor.needsUpdate = true; N.pinto = false; } };
        return N;
      },
      // Rastro: una hilera de cuentas; `pinta(puntos, hasta)`.
      rastro(n, op = {}) { const N = K.nube(n, { r: 0.07, sombra: false, ...op }); return { ...N, pinta(pts, hasta = pts.length) { for (let k = 0; k < n; k++) k < hasta && pts[k] ? N.pon(k, ...pts[k]) : N.pon(k, 0, -99, 0, 0); N.lista(); } }; },
      luz(c, en, k = 0, d = 12) { const l = new T3.PointLight(col(c), k, d, 1.6); l.position.set(...en); T.mundo.add(l); return l; },
      // Resplandor redondo que mira a la cámara (bombillo, chispa, llama).
      halo(c, t, en) {
        const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), gr = x.createRadialGradient(32, 32, 1, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        const s = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(cv), color: col(c), transparent: true, depthWrite: false, blending: T.claro() ? T3.NormalBlending : T3.AdditiveBlending })); s.scale.setScalar(t); s.position.set(...en); T.mundo.add(s); return s;
      },
      // Mesa: la losa donde se apoya todo.
      mesa(w = 11, d = 6.5, y = 0) { T.piso({ y: y - 0.3 }); return T.caja({ t: [w, 0.3, d], c: 'n', en: [0, y - 0.15, 0], redondo: 0.3, rugoso: 0.5, propia: 0.35 }); },
    };
    return K;
  };
  INM.azar = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };   // el mismo azar siempre
  INM.zig = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };                             // rebote entre 0 y 1

  // ------------------------------------------------------------------------------------------------------------- el paso
  function inmHaz(nombre, texto, o, idea) {
    const M = INM.mundos[nombre];
    if (!M) throw new Error(`inmHaz: no hay mundo «${nombre}»`);
    return { tipo: 'inmersa', mundo: nombre, texto, idea, v: { ...M.v, ...o.v }, mueve: o.mueve || Object.keys(M.mandos), sol: o.sol, predice: o.predice || null, solo: o.solo,
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)), cumple: v => !!o.hasta(M.calc(v), v) };
  }
  globalThis.inmHaz = inmHaz;
  // Mete laboratorios en una lección ya escrita: { 'Capítulo': [pasos] }, al final del capítulo (después de su explicación).
  globalThis.inmSuma = (id, porCap) => { INM.lecciones = INM.lecciones || {}; const l = Object.values(porCap).flat(); (INM.lecciones[id] ||= []).push(...l); xpSuma(id, porCap); if (!(XP_SUMA[id] -= l.length)) delete XP_SUMA[id]; };   // XP_SUMA cuenta la otra práctica añadida; los laboratorios, INM.lecciones

  XP.inmersa = { ...XP.simula, lee: (s, p) => (p.predice && s.pred == null ? '' : p.lee(s.v)), dice: (s, p) => (p.predice && s.pred == null ? 'Primero elige qué crees que va a pasar. Después lo compruebas.' : XP.simula.dice(s, p)) };

  XPD.inmersa = (stage, p, s, api) => {
    const M = INM.mundos[p.mundo], pre = p.predice, con3d = typeof TRES !== 'undefined' && TRES.puede();
    let v = { ...s.v }, r = M.calc(v), T = null, c = null, K = null, muerto = false, reloj = 0, antes = null, m3 = {}, usado = false, sucio = true;
    const GR = M.grafs(v, r).length, dura = () => (typeof M.dura === 'function' ? M.dura(v, r) : M.dura || 0);
    let FIN = dura();
    stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <div class="inm${con3d ? '' : ' sin3d'}">
        <div class="inm-izq">${con3d ? `<div class="inm-3d" style="--asp:${Math.max(1.1, M.aspecto || 1.3)}"><p class="mq-carga">Preparando la escena…</p></div>` : ''}
          <div class="inm-mandos">${p.mueve.map(k => { const q = M.mandos[k]; return `<label class="inm-mando z-${q.c || 'a'}"><span>${esc(q.n)}</span><b></b><input type="range" data-k="${k}" min="${q.min}" max="${q.max}" step="${q.paso}" aria-label="${esc(q.n)}"></label>`; }).join('')}</div></div>
        <div class="inm-lado"><div class="inm-datos"></div>
          ${Array.from({ length: GR }, (_, k) => `<svg class="inm-graf" data-g="${k}" viewBox="0 0 ${W} ${H}" role="group"><g class="inm-fijo"></g><g class="inm-vivo"></g><g class="inm-asas"></g></svg>`).join('')}
        </div></div>`;
    const raiz = stage.lastElementChild, svgs = [...raiz.querySelectorAll('.inm-graf')], datos = raiz.querySelector('.inm-datos'), caja3 = raiz.querySelector('.inm-3d');
    const L = { get v() { return v; }, get t() { return reloj; }, reinicia() { reloj = 0; }, solo: p.solo, mueve: p.mueve,
      // Una pieza de la escena que también es un mando: se arrastra en 3D y mueve el mismo valor.
      asa3(obj, k, op) { if (!p.mueve.includes(k)) return null; const q = M.mandos[k]; return m3[k] = T.arrastra(obj, { eje: 'y', de: q.min, a: q.max, paso: q.paso, valor: v[k], nombre: q.n, ...op, al: (x, d) => { if (d === 'dedo') pon(k, x, false); }, alSoltar: x => pon(k, x, true) }); } };
    let gs = [], mapas = [];

    function quietas() {
      gs = M.grafs(v, r); mapas = gs.map(INM.mapa);
      svgs.forEach((sv, i) => {
        sv.querySelector('.inm-fijo').innerHTML = INM.graf(gs[i], i);
        sv.setAttribute('aria-label', `Gráfica de ${gs[i].y.n} según ${gs[i].x.n}. ${M.dice(v, r)}`);
        const as = (gs[i].asas || []).filter(a => p.mueve.includes(a.k)), caja = sv.querySelector('.inm-asas');
        if (caja.childElementCount !== as.length) caja.innerHTML = as.map(a => `<g class="inm-asa z-${a.c || 'd'}" data-k="${a.k}" tabindex="0" role="slider" aria-label="${esc(M.mandos[a.k].n)}" aria-valuemin="${M.mandos[a.k].min}" aria-valuemax="${M.mandos[a.k].max}"><circle class="toque" r="22"/><circle class="aro" r="11"/><circle class="bola" r="6"/></g>`).join('');
        as.forEach((a, j) => { const g = caja.children[j]; g.setAttribute('transform', `translate(${n1(mapas[i].X(a.en[0]))} ${n1(mapas[i].Y(a.en[1]))})`); g.setAttribute('aria-valuenow', v[a.k]); });
      });
      for (const inp of raiz.querySelectorAll('.inm-mando input')) { const q = M.mandos[inp.dataset.k]; inp.value = v[inp.dataset.k]; inp.style.setProperty('--v', (v[inp.dataset.k] - q.min) / (q.max - q.min) * 100 + '%'); inp.parentNode.querySelector('b').textContent = `${INM.num(v[inp.dataset.k], 2)}${q.u ? ' ' + q.u : ''}`; }
      vivas();
    }
    let datosYa = '';
    function vivas() {
      gs.forEach((g, i) => {
        if (!g.punto) return;
        const q = g.punto(v, r, reloj), l = !q ? [] : Array.isArray(q[0]) ? q : [q];
        const cur = (g.viva?.(v, r, reloj) || []).map(u => `<path class="inm-cur z-${u.c}" d="${linea(mapas[i], u.p)}"/>`).join('');
        svgs[i].querySelector('.inm-vivo').innerHTML = cur + l.map(([x, y, cl]) => `<circle class="inm-pt z-${cl || 'd'}" cx="${n1(mapas[i].X(x))}" cy="${n1(mapas[i].Y(y))}" r="5"/>`).join('');
      });
      const h = (M.datos?.(v, r, reloj) || []).map(d => `<span class="z-${d.c || 'a'}"><small>${esc(d.n)}</small><b>${esc(d.x)}</b></span>`).join('');
      if (h !== datosYa) datos.innerHTML = datosYa = h;
    }
    function pon(k, x, fin) {
      const q = M.mandos[k], val = xpClamp(+(Math.round((x - q.min) / q.paso) * q.paso + q.min).toFixed(4), q.min, q.max), cambia = val !== v[k];
      usado = true;
      if (cambia) { v = { ...v, [k]: val }; r = M.calc(v); FIN = dura(); XS.tick((val - q.min) / (q.max - q.min) * 18 - 6); xpTick(); sucio = true; if (FIN) reloj = con3d && T ? 0 : FIN; for (const j in m3) if (m3[j].valor !== v[j]) m3[j].pon(v[j], 'fuera'); quietas(); }
      if (cambia || fin) { s = { ...s, v: { ...v } }; api.set(s, !fin); if (fin) { if (FIN && T) reloj = 0; pinta(); } }
    }
    function pinta() {
      if (!pre) return;
      const fin = XP.inmersa.ok(s, p);
      stage.querySelectorAll('.xs-op').forEach((b, k) => { b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null; b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien); });
      stage.querySelector('.xs-pre').classList.toggle('dicha', s.pred != null);   // ya respondida, se recoge: el espacio es para la escena
      raiz.classList.toggle('xs-espera', s.pred == null); raiz.querySelector('.inm-lado').inert = raiz.querySelector('.inm-mandos').inert = s.pred == null;
      if (caja3) caja3.inert = s.pred == null;
    }
    // Mandos y asas de la gráfica.
    const mandos = raiz.querySelector('.inm-mandos');
    mandos.oninput = e => { if (e.target.dataset.k) pon(e.target.dataset.k, +e.target.value, false); };
    mandos.onchange = e => { if (e.target.dataset.k) pon(e.target.dataset.k, +e.target.value, true); };
    let dedo = null;
    svgs.forEach((sv, i) => {
      const lee = e => { const b = sv.getBoundingClientRect(); return [mapas[i].x((e.clientX - b.left) / b.width * W), mapas[i].y((e.clientY - b.top) / b.height * H)]; };
      const asa = k => gs[i].asas.find(a => a.k === k);
      sv.onpointerdown = e => { const g = e.target.closest('.inm-asa'); if (!g || dedo) return; dedo = { id: e.pointerId, k: g.dataset.k }; try { sv.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } sv.classList.add('drag'); e.preventDefault(); };
      sv.onpointermove = e => { if (dedo?.id === e.pointerId) pon(dedo.k, asa(dedo.k).de(...lee(e), v), false); };
      sv.onpointerup = sv.onpointercancel = e => { if (dedo?.id !== e.pointerId) return; const k = dedo.k; dedo = null; sv.classList.remove('drag'); pon(k, v[k], true); };
      sv.onkeydown = e => { const g = e.target.closest('.inm-asa'), d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!g || !d) return; e.preventDefault(); e.stopPropagation(); pon(g.dataset.k, v[g.dataset.k] + d * M.mandos[g.dataset.k].paso, true); };
    });
    stage.onclick = e => { const b = e.target.closest('.xs-op'); if (!b || s.pred != null) return; s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); reloj = con3d ? 0 : quieto(); pinta(); raiz.querySelector('.inm-mando input')?.focus({ preventScroll: true }); };
    if (!con3d) reloj = quieto();
    quietas(); pinta();

    function quieto() { return FIN || 7.99; }   // sin 3D no hay reloj: se ve el final, o la ventana de 8 s completa
    function sin3() { T?.destruye(); T = null; caja3?.remove(); raiz.classList.add('sin3d'); reloj = quieto(); vivas(); }
    if (con3d) TRES.listo(9000).then(ok => {
      if (muerto) return;
      if (!ok) return sin3();
      try {
        caja3.textContent = '';
        T = TRES.monta(caja3, { titulo: M.titulo, camara: M.camara, fijo: true, fov: M.fov || 34, orbita: { thMax: 1.5, phMin: 0.35, phMax: 1.52, min: 5, max: 40, ...M.orbita } });
        let f0 = 0;
        // Al abrir, la cámara de la escena; si después cambia el tamaño, solo la distancia: el giro del estudiante se respeta.
        const encuadra = (w, h) => { if (!w || !h) return; const f = Math.max(1, (M.aspecto || 1.3) / (w / h)), a = M.camara.en, b = M.camara.mira; if (f0) { T.aleja(f / f0); f0 = f; return; } f0 = f; T.camara(a.map((x, i) => b[i] + (x - b[i]) * f), b, 0); };
        T.alMedir = encuadra; encuadra(caja3.clientWidth, caja3.clientHeight);
        K = INM.piezas(T); c = M.monta(T, K, L, v, r) || {};
        T.cada(t => {
          const dt = antes == null ? 0 : Math.min(0.05, t - antes); antes = t;
          if (!T) return; if (sucio) { sucio = false; M.cambia?.(c, v, r, L); }
          if (!pre || s.pred != null) reloj += dt;
          const tt = FIN ? Math.min(FIN, reloj) : reloj;
          try { M.cuadro?.(c, v, r, tt, dt, L); } catch (e) { console.warn('inmersa', p.mundo, e); return sin3(); }
          if (!FIN || reloj <= FIN + 0.1) vivas();
        });
      } catch (e) { console.warn('inmersa', p.mundo, e); sin3(); }
    });
    stage._inmersa = { pon, resuelve: () => { if (pre && s.pred == null) { s = { ...s, pred: pre.bien }; api.set(s); pinta(); } for (const k in p.sol) pon(k, p.sol[k], true); }, get T() { return T; } };   // para el robot
    return () => { muerto = true; T?.destruye(); T = null; };
  };
})();
;
//#archivo js/explora-celula-3d.js
// La célula en 3D (spec 2026-12-30-celula-viva). Una sola célula hecha de piezas que cambia según un estado `v` de números:
// se abre (`abre`), pasa de animal a vegetal (`forma`), pone o quita partes, se vuelve bacteria (`bac`) o muestra el viaje de una
// proteína (`min`). CELULA3(host, o) → { pon(v), destruye(), T }, con o = { esc, v, foco, toca(parte), titulo }.
// Usa el escenario TRES (js/tres.js) y las piezas INM (js/explora-inmersa.js). Las reglas y el dibujo en 2D están en
// js/explora-celula.js; aquí solo se dibuja: nada de lo que decide si algo está bien vive en este archivo.
const CELULA3 = (host, o) => {
  const T = TRES.monta(host, { titulo: o.titulo || 'Célula en 3D: arrastra para girarla y toca sus partes', fijo: true, fov: 32,
    camara: { en: [0, 2.4, 12.4], mira: [0, 0, 0] }, orbita: { thMax: Math.PI, phMin: 0.3, phMax: 2.1, min: 2.2, max: 24 } });
  const T3 = T.THREE, K = INM.piezas(T), az = INM.azar, S = Math.sin, C = Math.cos, PI = Math.PI;
  T.renderer.localClippingEnabled = true;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const FUEGO = css('--fire') || 'orange';
  let v = { ...o.v }, vivo = true, asp = 1.2;
  const c = {};   // valores dibujados: se acercan solos a los de `v`
  const va = (k, x, dt, q = 4.5) => (c[k] = c[k] == null ? x : c[k] + (x - c[k]) * (1 - Math.exp(-dt * q)));
  const zonas = new Map();   // pieza que se toca → parte
  const luz = [];            // [material, brillo de base, parte]: la parte enfocada late
  const etqs = {};
  const parte = (obj, k, toca = true) => {
    obj.traverse(x => { if (x.material?.emissive) luz.push([x.material, x.material.emissiveIntensity, k]); });
    if (toca && o.toca) { obj.userData.alza = () => {}; obj.userData.nombre = CEL.PARTES[k]?.[0]; zonas.set(obj, k); T.toca(obj, () => o.toca(k)); }
    return obj;
  };
  const rotulo = (k, txt, obj, off, cls) => { const e = T.etiqueta(txt, { obj, off, cls, c: { mit: FUEGO, nuc: 'a', gol: 'oro', adn: 'oro', clo: 'd', par: 'd', re: 'c' }[k] || 'b' }); e.ver(false); (etqs[k] ||= []).push(e); return e; };

  // ------------------------------------------------------------------------------------------------ corte
  // Dos planos que abren una cuña hacia el frente: lo que queda entre los dos no se dibuja (y no se puede tocar).
  const planos = [new T3.Plane(), new T3.Plane()], planosN = [new T3.Plane(), new T3.Plane()];
  const corta = (ps, ang, centro) => {
    const a = ang / 2; ps[0].normal.set(-C(a), 0, -S(a)); ps[1].normal.set(C(a), 0, -S(a));
    ps.forEach(p => { p.constant = centro ? -p.normal.dot(centro) : 0; });
  };
  const conCorte = (m, ps) => {
    m.material.clippingPlanes = ps; m.material.clipIntersection = true;
    const r0 = m.raycast.bind(m);
    m.raycast = (ray, hits) => { const n = hits.length; r0(ray, hits); for (let i = hits.length - 1; i >= n; i--) if (ps.every(p => p.distanceToPoint(hits[i].point) < 0)) hits.splice(i, 1); };
    return m;
  };

  // Una bolsa que va de huevo (animal) a caja redondeada (vegetal). `k`: tamaño frente a la membrana.
  const NX = 64, NY = 40;
  const forma = (x, y, z, f) => {
    const w = 1 + 0.03 * Math.hypot(x, z) * S(3 * Math.atan2(x, z) + 1) + 0.02 * S(5 * y + 2), q = (Math.abs(x) ** 7 + Math.abs(y) ** 7 + Math.abs(z) ** 7) ** (-1 / 7);
    return [x * (3.1 * w * (1 - f) + 3.3 * q * f), y * (2.55 * w * (1 - f) + 2.5 * q * f), z * (2.75 * w * (1 - f) + 2.5 * q * f)];
  };
  const bolsa = (k, op) => {
    const g = new T3.SphereGeometry(1, NX, NY), P = g.attributes.position, u = P.array.slice(), m = T.pon(new T3.Mesh(g, T.mat(op.c, { propia: 0.22, ...op })), op);
    m.userData.sinEncuadre = true; m.castShadow = false; m.receiveShadow = false;
    m.userData.da = (f, s = 1) => {
      for (let i = 0; i < P.count; i++) { const [x, y, z] = forma(u[i * 3], u[i * 3 + 1], u[i * 3 + 2], f); P.setXYZ(i, x * k * s, y * k * s, z * k * s); }
      P.needsUpdate = true; g.computeVertexNormals();
      const N = g.attributes.normal;   // la costura de la esfera: los dos bordes comparten su normal
      for (let j = 0; j <= NY; j++) { const a = j * (NX + 1), b = a + NX; for (const q of [0, 1, 2]) { const w = (N.array[a * 3 + q] + N.array[b * 3 + q]) / 2; N.array[a * 3 + q] = N.array[b * 3 + q] = w; } }
      g.computeBoundingSphere();
    };
    return m;
  };
  // El canto del corte: una cinta entre la cara de afuera y la de adentro, en cada plano.
  const canto = (k1, k2, col) => {
    const g = new T3.BufferGeometry(), n = 72, pos = new Float32Array((n + 1) * 2 * 2 * 3), ix = [];
    for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { const a = l * (n + 1) * 2 + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setIndex(ix);
    const m = T.pon(new T3.Mesh(g, T.mat(col, { doble: true, propia: 0.45 })), {}); m.castShadow = m.receiveShadow = false; m.userData.sinEncuadre = true;
    m.userData.da = (f, ang, s = 1) => {
      let q = 0;
      for (const l of [-1, 1]) for (let i = 0; i <= n; i++) {
        const fi = i / n * PI, x = S(fi) * S(l * ang / 2), z = S(fi) * C(ang / 2), y = C(fi), p = forma(x, y, z, f);
        for (const k of [k1, k2]) { pos[q++] = p[0] * k * s; pos[q++] = p[1] * k * s; pos[q++] = p[2] * k * s; }
      }
      g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); m.visible = ang > 0.03;
    };
    return m;
  };
  // Cápsula abierta por un lado (mitocondria, bacteria): perfil torneado con una ranura.
  const capsula = (r, L, ini, giro, op) => {
    const pts = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI / 2; pts.push(new T3.Vector2(r * S(a), -L - r * C(a))); } for (let i = 0; i <= 14; i++) { const a = i / 14 * PI / 2; pts.push(new T3.Vector2(r * C(a), L + r * S(a))); }
    return T.pon(new T3.Mesh(new T3.LatheGeometry(pts, 40, ini, giro), T.mat(op.c, { doble: true, ...op })), op);
  };

  // ------------------------------------------------------------------------------------------------ piezas
  // Cada parte: una o varias copias con su sitio en la célula animal (a) y en la vegetal (p): [x, y, z, tamaño].
  const piezas = {};
  const copia = (k, a, p, arma, rot) => {
    const g = T.grupo(), dentro = T.grupo({ dentro: g, rot: rot || [0, 0, 0] }); arma(dentro);
    parte(g, k); (piezas[k] ||= []).push({ g, a, p: p || a, i: (piezas[k] || []).length }); return g;
  };
  const cel = {}, bandeja = i => [-2.8 + i * 1.4, -3.3, 1.6];
  if (o.esc !== 'membrana') {
    cel.pared = conCorte(bolsa(1.075, { c: 'd', opac: 0.42, rugoso: 0.7 }), planos); cel.paredC = canto(1.115, 1.05, 'd');
    cel.fuera = conCorte(bolsa(1, { c: 'b', opac: 0.42, rugoso: 0.25 }), planos); cel.canto = canto(1.005, 0.955, 'b1');
    cel.dentro = conCorte(bolsa(0.955, { c: 'b', rugoso: 0.8 }), planos); cel.dentro.material.side = T3.BackSide; cel.dentro.material.opacity = 0.5; cel.dentro.material.transparent = true;
    cel.gel = conCorte(bolsa(0.94, { c: 'a', opac: 0.32, rugoso: 0.9 }), planos); cel.gel.material.side = T3.BackSide;
    [cel.pared, cel.fuera, cel.dentro, cel.gel].forEach((m, i) => { m.material.depthWrite = i === 2; m.renderOrder = [6, 5, 0, 1][i]; });
    parte(cel.pared, 'par'); parte(cel.fuera, 'mem'); parte(cel.canto, 'mem'); parte(cel.gel, 'cit');
    const punto = en => T.grupo({ en });
    cel.eMem = rotulo('mem', 'membrana', punto([-2.55, 1.5, 1]), [0, 0, 0]); cel.eCit = rotulo('cit', 'citoplasma', punto([1.9, -1.55, 1]), [0, 0, 0]); rotulo('par', 'pared', punto([-3, 2.55, 1]), [0, 0, 0]);
    if (o.v.tall) {   // la pared por poner: un trozo en la bandeja
      cel.trozo = T.grupo({ en: bandeja(0) }); for (const [x, y, q, h] of [[0, 0.36, 0.86, 0.17], [0, -0.36, 0.86, 0.17], [-0.36, 0, 0.17, 0.86], [0.36, 0, 0.17, 0.86]]) T.caja({ t: [q, h, 0.4], c: 'd', en: [x, y, 0], dentro: cel.trozo });
      parte(cel.trozo, 'par');
      CEL.BANDEJA.forEach((k, i) => { const e = rotulo(k, CEL.PARTES[k][0], T.grupo({ en: bandeja(i) }), [0, i % 2 ? 0.85 : -0.8, 0], 'num'); e.tray = true; });
    }

    // núcleo: envoltura con poros, abierta, con el ADN y el nucléolo adentro
    copia('nuc', [-1.05, 0.35, -0.2, 1], [-1.95, 0.95, -0.1, 0.8], d => {
      const f = conCorte(T.esfera({ r: 0.95, c: 'a', dentro: d, rugoso: 0.45 }), planosN), i = conCorte(T.esfera({ r: 0.87, c: 'a3', dentro: d }), planosN); i.material.side = T3.BackSide;
      const poros = K.nube(46, { r: 0.05, c: 'a1', dentro: d, sombra: false }); conCorte(poros.g, planosN);
      for (let k = 0; k < 46; k++) { const y = 1 - 2 * (k + 0.5) / 46, r = Math.sqrt(1 - y * y), t = k * 2.39996; poros.pon(k, 0.955 * r * C(t), 0.955 * y, 0.955 * r * S(t)); } poros.lista();
      cel.aroN = [-1, 1].map(l => { const m = T.pon(new T3.Mesh(new T3.RingGeometry(0.86, 0.955, 48, 1, -PI / 2, PI), T.mat('a1', { doble: true, propia: 0.4 })), { dentro: d }); m.userData.l = l; m.castShadow = false; return m; });
      const hilo = s => { const p = []; for (let k = 0; k < 34; k++) { const y = 1 - 2 * az(k, s), r = Math.sqrt(Math.max(0, 1 - y * y)), t = 2 * PI * az(k, s + 3), q = 0.34 + 0.32 * az(k, s + 6); p.push([q * r * C(t), q * y, q * r * S(t)]); } return p; };
      cel.adn = T.grupo({ dentro: d }); T.tubo(hilo(1), { r: 0.026, c: 'oro', seg: 260, tension: 0.5, dentro: cel.adn, sombra: false }); T.tubo(hilo(2), { r: 0.026, c: 'd', seg: 260, tension: 0.5, dentro: cel.adn, sombra: false });
      T.esfera({ r: 0.24, c: 'a1', en: [0.12, -0.1, 0.1], dentro: d });
    });
    rotulo('nuc', 'núcleo', piezas.nuc[0].g, [-0.35, 1.2, 0]); rotulo('adn', 'ADN', piezas.nuc[0].g, [0, -0.62, 0.7]);

    // retículo: láminas curvas que abrazan el núcleo, con ribosomas pegados
    copia('re', [-1.05, 0.35, -0.2, 1], [-1.95, 0.95, -0.1, 0.72], d => {
      const pts = [];
      [1.13, 1.32, 1.51].forEach((r, l) => {
        const a0 = PI * 0.62, da = PI * (0.66 - l * 0.06), t0 = PI * (0.24 + l * 0.03), dt = PI * (0.52 - l * 0.06), g = new T3.SphereGeometry(1, 44, 26, a0, da, t0, dt), P = g.attributes.position;
        for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = r + 0.035 * S(9 * y + l * 2) + 0.03 * S(7 * Math.atan2(z, x)); P.setXYZ(i, x * q, y * q, z * q); if ((i * 7 + l) % 9 === 0) pts.push([x * (q + 0.045), y * (q + 0.045), z * (q + 0.045)]); }
        g.computeVertexNormals(); T.pon(new T3.Mesh(g, T.mat(l % 2 ? 'c1' : 'c', { doble: true, rugoso: 0.5 })), { dentro: d });
      });
      const N = K.nube(pts.length, { r: 0.04, c: 'tinta', dentro: d, sombra: false }); pts.forEach((p, k) => N.pon(k, ...p)); N.lista();
    });
    rotulo('re', 'retículo', piezas.re[0].g, [1.35, 1, 0.5]);

    // Golgi: sacos curvos apilados y vesículas que se desprenden
    copia('gol', [1.25, 0.35, 0.35, 0.82], [-0.75, 1.72, 0.55, 0.5], d => {
      for (let l = 0; l < 5; l++) {
        const R = 0.62 + l * 0.19, a = 1.05 - l * 0.09, p = []; for (let k = 0; k <= 16; k++) { const t = -a + 2 * a * k / 16; p.push([R * C(t) - 0.6, R * S(t), 0]); }
        const m = T.tubo(p, { r: 0.075, c: l % 2 ? 'oro' : 'c1', dentro: d, seg: 40 }); m.material.color.setStyle(T.tinta('oro')); if (l % 2) m.material.color.lerp(new T3.Color('white'), 0.35); m.scale.z = 5.5;
        [p[0], p[16]].forEach(q => { const b = T.esfera({ r: 0.1, c: 'oro', en: q, esc: [1, 1, 4], dentro: d }); b.material.color.copy(m.material.color); });
      }
      [[1, 0.75, 0.3], [1.15, 0.3, -0.25], [1.1, -0.35, 0.35], [0.85, -0.85, 0], [0.55, 1.1, 0]].forEach((q, k) => T.esfera({ r: 0.09 + 0.03 * az(k, 4), c: 'oro', en: q, dentro: d }));
    }, [0, -0.35, 0.12]);
    rotulo('gol', 'aparato de Golgi', piezas.gol[0].g, [0.35, 1.15, 0]);

    // mitocondrias: doble membrana, abierta, con crestas
    [[-1.35, -1.5, 0.75, 1], [1.75, -1.05, 0.85, 1.12], [0.75, 1.75, -0.5, 0.9]].forEach((a, i) => copia('mit', a, [[-2.3, -1.6, 0.7, 0.8], [2.35, -1.75, 0.8, 0.8], [1.15, 1.8, 0.2, 0.72]][i], d => {
      const g = T.grupo({ dentro: d, rot: [0, 0, PI / 2] });
      capsula(0.42, 0.5, PI * 0.42, PI * 1.45, { c: FUEGO, dentro: g, rugoso: 0.4 }); capsula(0.355, 0.5, PI * 0.42, PI * 1.45, { c: FUEGO, dentro: g, rugoso: 0.6, propia: 0.38 });
      for (let k = 0; k < 7; k++) { const e = T.cilindro({ r: 0.31, h: 0.055, c: FUEGO, dentro: g, en: [k % 2 ? 0.05 : -0.05, -0.6 + k * 0.2, -0.02], propia: 0.5 }); e.scale.z = 0.86; e.material.color.lerp(new T3.Color('white'), 0.35); }
    }, [0.25, [0.5, -0.35, 0.2][i], [0.3, -0.25, 0.12][i]]));
    rotulo('mit', 'mitocondria', piezas.mit[1].g, [0.1, -0.72, 0]);

    copia('lis', [0.3, -1.65, 1, 1], null, d => { T.esfera({ r: 0.34, c: 'bad', opac: 0.5, dentro: d }); for (let k = 0; k < 9; k++) T.esfera({ r: 0.05 + 0.03 * az(k, 1), c: 'bad', en: [0, 1, 2].map(q => (az(k, q + 2) - 0.5) * 0.36), dentro: d }); });
    copia('lis', [2.3, 0.65, -0.6, 0.75], null, d => { T.esfera({ r: 0.34, c: 'bad', opac: 0.5, dentro: d }); for (let k = 0; k < 6; k++) T.esfera({ r: 0.06, c: 'bad', en: [0, 1, 2].map(q => (az(k, q + 9) - 0.5) * 0.36), dentro: d }); });
    rotulo('lis', 'lisosoma', piezas.lis[0].g, [0, -0.58, 0]);

    // ribosomas sueltos, en grupos (un toque cerca alcanza)
    [[[0.35, -0.75, 1.55, 1], [-0.75, -0.35, 1.45, 0.9]], [[-2.2, -0.75, 1, 1], [1.95, 1.95, 0.9, 0.8]], [[0.5, 1.45, 1.15, 1], [0.75, -1.95, 0.6, 0.9]]].forEach(([a, p], i) => copia('rib', a, p, d => {
      const N = K.nube(9, { r: 0.075, c: 'tinta', dentro: d, sombra: false }); for (let k = 0; k < 9; k++) N.pon(k, -0.36 + k * 0.09, 0.14 * S(k * 1.1 + i), 0.1 * C(k * 1.7)); N.lista();
      const z = T.esfera({ r: 0.48, c: 'b', dentro: d }); z.material.visible = false; z.castShadow = false;
    }));
    rotulo('rib', 'ribosomas', piezas.rib[0].g, [0, 0.42, 0]);

    // lo propio de la planta
    copia('vac', [0.75, -0.2, -0.45, 1], [0.8, -0.1, -0.35, 1], d => {
      const g = new T3.SphereGeometry(1, 48, 32), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = (Math.abs(x) ** 3.4 + Math.abs(y) ** 3.4 + Math.abs(z) ** 3.4) ** (-1 / 3.4); P.setXYZ(i, x * q * 1.6, y * q * 1.5, z * q * 1.35); } g.computeVertexNormals();
      T.pon(new T3.Mesh(g, T.mat('b1', { opac: 0.5, rugoso: 0.08, propia: 0.3 })), { dentro: d });
    });
    piezas.vac[0].g.traverse(x => { if (x.isMesh) { x.renderOrder = 3; x.material.depthWrite = false; } });
    rotulo('vac', 'vacuola', piezas.vac[0].g, [0.2, 0, 1.4]);
    [[2.75, 1.2, 0.6, 1], [2.8, -0.15, 1, 1], [-0.9, -1.95, 0.9, 1], [-2.65, -0.35, 0.9, 0.9]].forEach((p, i) => copia('clo', p, null, d => {
      const m = T.pon(new T3.Mesh(new T3.SphereGeometry(0.46, 40, 24, PI * 0.95, PI * 1.35), T.mat('d', { doble: true, rugoso: 0.45 })), { dentro: d, esc: [1.45, 0.72, 0.85] }); m.castShadow = true;
      for (let k = 0; k < 5; k++) for (let j = 0; j < 4; j++) T.cilindro({ r: 0.095, h: 0.035, c: 'd3', dentro: d, en: [-0.44 + k * 0.22, -0.12 + j * 0.058 + 0.03 * (k % 2), 0.05 + 0.06 * (k % 2)], propia: 0.35, sombra: false });
    }, [0.25, [-0.35, -0.5, 0.15, 0.4][i], [0.2, 1.2, 0, 1.25][i]]));
    rotulo('clo', 'cloroplasto', piezas.clo[1].g, [0, -0.85, 0]);

    cel.motas = K.nube(70, { r: 0.022, c: 'b1', sombra: false, brillo: true });
    corta(planos, 0.02); corta(planosN, 0.02);
  }

  // ------------------------------------------------------------------------------------------------ bacteria
  let B = null;
  if (o.v.bac != null) {
    B = { g: T.grupo() };
    const d = T.grupo({ dentro: B.g, rot: [0, 0, PI / 2] });
    const w = capsula(1.32, 1.35, PI * 0.38, PI * 1.5, { c: 'd', opac: 0.42, dentro: d }), m = capsula(1.2, 1.35, PI * 0.38, PI * 1.5, { c: 'b', opac: 0.75, dentro: d }), i = capsula(1.14, 1.35, PI * 0.38, PI * 1.5, { c: 'a', dentro: d, rugoso: 0.85 });
    [w, m, i].forEach((x, k) => { x.renderOrder = 3 - k; }); parte(w, 'par'); parte(m, 'mem'); parte(i, 'cit');
    const p = []; for (let k = 0; k < 46; k++) { const t = k / 46 * 2 * PI; p.push([1.05 * C(t) + 0.32 * C(7 * t), 0.42 * S(t) + 0.28 * S(9 * t), 0.35 + 0.3 * S(5 * t)]); }
    B.adn = T.tubo(p, { r: 0.045, c: 'oro', cerrado: true, seg: 420, tension: 0.5, dentro: B.g }); parte(B.adn, 'adn');
    const N = K.nube(60, { r: 0.065, c: 'tinta', dentro: B.g, sombra: false }); for (let k = 0; k < 60; k++) { const a = az(k, 1) * 2 * PI, r = 0.35 + 0.65 * az(k, 2); N.pon(k, (az(k, 3) - 0.5) * 3.9, r * C(a), r * S(a) * 0.9); } N.lista(); parte(N.g, 'rib');
    B.fla = T.grupo({ dentro: B.g, en: [2.6, 0, 0] }); const h = []; for (let k = 0; k <= 60; k++) { const q = Math.min(1, k / 10); h.push([k * 0.065, 0.3 * q * C(k * 0.36), 0.3 * q * S(k * 0.36)]); } T.tubo(h, { r: 0.05, c: 'b1', dentro: B.fla, seg: 200 }); parte(B.fla, 'fla');
    for (let k = 0; k < 26; k++) { const a = az(k, 5) * PI * 1.5 + PI * 0.75, x = (az(k, 6) - 0.5) * 3; K.varilla([x, 1.3 * S(a), 1.3 * C(a)], [x + 0.05, 1.65 * S(a), 1.65 * C(a)], 0.014, { c: 'd', dentro: B.g, sombra: false }); }
    const pt = en => T.grupo({ dentro: B.g, en });
    [['mem', 'membrana', [-1.1, 1.1, 0.75]], ['par', 'pared', [1, 1.45, 0.4]], ['adn', 'ADN suelto', [0, -0.15, 1.3]], ['rib', 'ribosomas', [-1.75, -0.7, 1]], ['fla', 'flagelo', [4.4, 0.6, 0]], ['bact', 'bacteria', [0, 0, 0]]].forEach(([k, n, en]) => { const e = rotulo(k, n, pt(en), k === 'bact' ? [0, 0.55, 0] : [0, 0, 0]); e.bac = true; });
  }

  // ------------------------------------------------------------------------------------------------ el viaje de la proteína
  let viaje = null;
  if (o.v.min != null) {
    const n = 44, sitio = (k, e) => {   // e: 0 retículo, 1 Golgi, 2 gránulos junto a la membrana
      const a = az(k, 1), b = az(k, 2), d = az(k, 3);
      if (e < 1) { const t = -0.75 + 1.35 * a, y = -0.75 + 1.5 * b, r = Math.sqrt(Math.max(0.1, 1.5 - y * y)) + 0.12; return [-1.05 + r * C(t), 0.35 + y, -0.2 - r * S(t)]; }
      if (e < 2) { const t = -0.8 + 1.6 * a; return [0.78 + (0.6 + 0.6 * b) * 0.82 * C(t), 0.35 + 0.95 * S(t), 0.75 + 0.35 * (d - 0.5)]; }
      const q = k % 5, y = -0.75 + q * 0.42; return [2.42 - 0.12 * Math.abs(q - 2) + 0.2 * (a - 0.5), y + 0.2 * (b - 0.5), 0.75 + 0.24 * (d - 0.5)];
    };
    viaje = { n, N: K.nube(n, { r: 0.075, c: 'oro', brillo: true, sombra: false }), p: Array.from({ length: n }, (_, k) => new T3.Vector3(...sitio(k, 0))), sitio,
      gra: Array.from({ length: 5 }, (_, q) => { const m = T.esfera({ r: 0.25, c: 'oro', opac: 0.3, en: [2.42 - 0.12 * Math.abs(q - 2), -0.75 + q * 0.42, 0.75] }); return m; }) };
    const e = T.etiqueta('gránulos: listas para salir', { obj: viaje.gra[4], off: [0, 0.55, 0], c: 'oro' }); viaje.e = e;
  }

  // ------------------------------------------------------------------------------------------------ la membrana de cerca
  let mb = null;
  if (o.esc === 'membrana') {
    mb = {}; const nx = 27, nz = 7, N = K.nube(nx * nz * 2, { r: 0.15, c: 'b', sombra: false }), colas = new T3.InstancedMesh(new T3.CylinderGeometry(0.028, 0.028, 0.44, 6), T.mat('oro', { rugoso: 0.6 }), nx * nz * 4), m4 = new T3.Matrix4();
    T.pon(colas, { sombra: false }); mb.pinta = t => {
      let i = 0, j = 0;
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const x = (a - (nx - 1) / 2) * 0.31, z = (b - 3) * 0.31 - 0.2, hueco = Math.hypot(x - CEL.PUERTA, z + 0.2) < 0.62, y = 0.05 * S(x * 1.3 + t * 0.9) + 0.03 * S(z * 2 + t);
        for (const s of [1, -1]) { N.pon(i++, x, y + s * 0.55, z, hueco ? 0 : 1); for (const q of [-0.06, 0.06]) { m4.makeTranslation(x + q, hueco ? -99 : y + s * 0.26, z); colas.setMatrixAt(j++, m4); } }
      }
      N.lista(); colas.instanceMatrix.needsUpdate = true;
    };
    const puerta = T.pon(new T3.Mesh(new T3.LatheGeometry([[0.3, 0.78], [0.52, 0.86], [0.62, 0.5], [0.55, 0], [0.62, -0.5], [0.52, -0.86], [0.3, -0.78], [0.26, 0], [0.3, 0.78]].map(q => new T3.Vector2(...q)), 40, PI * 0.32, PI * 1.45), T.mat('c', { doble: true, rugoso: 0.4 })), { en: [CEL.PUERTA, 0, -0.2] });
    mb.puerta = T.etiqueta('proteína de la membrana', { obj: puerta, off: [0.1, -1.3, 0], c: 'c' }); T.etiqueta('afuera', { en: [-3.7, 0.98, 0], cls: 'num' }); T.etiqueta('adentro', { en: [-3.7, -0.98, 0], cls: 'num' });
    mb.m = {};
    const mol = (k, n, arma, off) => { const g = T.grupo(); arma(g); mb.m[k] = g; T.etiqueta(n, { obj: g, off: [0, off, 0] }); if (o.toca) { g.userData.alza = () => {}; T.toca(g, () => o.toca(k)); } };
    mol('oxi', 'oxígeno', g => [-0.13, 0.13].forEach(x => T.esfera({ r: 0.19, c: 'bad', en: [x, 0, 0], dentro: g })), 0.45);
    mol('glu', 'glucosa', g => { for (let k = 0; k < 6; k++) T.esfera({ r: 0.115, c: k ? 'oro' : 'bad', en: [0.19 * C(k * PI / 3), 0.19 * S(k * PI / 3), 0], dentro: g }); }, 0.52);
    mol('pro', 'proteína grande', g => { for (let k = 0; k < 16; k++) T.esfera({ r: 0.24 + 0.08 * az(k, 2), c: k % 3 ? 'a' : 'a1', en: [0, 1, 2].map(q => (az(k, q + 5) - 0.5) * 0.85), dentro: g }); }, 0.85);
    for (const k of ['oxi', 'glu', 'pro']) c[k] = o.v[k] || 0;
  }

  // ------------------------------------------------------------------------------------------------ energía y burbujas
  const chispas = o.v.luz != null ? { e: K.nube(24, { r: 0.05, c: FUEGO, brillo: true, sombra: false }), a: K.nube(30, { r: 0.055, c: 'blanco', brillo: true, sombra: false }) } : null;

  // ------------------------------------------------------------------------------------------------ cámara
  const LEJOS = { membrana: [[0.4, 1.7, 11.2], [0, 0.15, 0]], bac: [[0.3, 2.6, 13.4], [0.75, 0, 0]], viaje: [[0.8, 1.9, 8.8], [0.55, 0.15, 0]] };
  // Dónde está una parte, en el mundo.
  const lugar = k => {
    if (v.bac > 0.5) { const q = { adn: [0, 0, 0.6], fla: [3.8, 0, 0], rib: [-1.5, -0.4, 0.8], mem: [-0.6, 0.6, 0.8] }[k]; return q ? [q, k === 'fla' ? 6.5 : 5.5] : null; }
    const q = piezas[{ adn: 'nuc' }[k] || k], i = { mit: 1, clo: 1 }[k] || 0; if (!q?.[i]) return null;
    const f = v.forma || 0, r = q[i].a.map((x, j) => x + (q[i].p[j] - x) * f), des = { re: [0.95, 0, 0.6], adn: [0, 0, 0.3] }[k] || [0, 0, 0];
    return [[0, 1, 2].map(j => r[j] + des[j] * r[3]), { nuc: 5.4, adn: 3.6, re: 5, gol: 4.8, vac: 8, rib: 3.6 }[k] || 3.8];
  };
  function camara(ms) {
    const l = v.foco && lugar(v.foco), kf = Math.max(1, 1.04 / asp); let en, a;
    if (l) { a = l[0]; const d = l[1] * Math.max(1, 1.05 / asp); en = [a[0] + d * 0.16, a[1] + d * 0.26, a[2] + d * 0.95]; }
    else { const [e, m] = LEJOS[o.esc === 'membrana' ? 'membrana' : v.bac > 0.5 && !(v.comp > 0.5) ? 'bac' : v.min != null ? 'viaje' : ''] || [[0.4, 2.7, v.tall ? 15 : v.par > 0.5 ? 13.6 : 12], [0, v.tall ? -0.85 : 0, 0]]; a = m; en = e.map((x, i) => m[i] + (x - m[i]) * kf); }
    T.camara(en, a, ms);
  }
  const mide = (w, h) => { if (w > 9 && h > 9) asp = w / h; camara(0); };   // sin tamaño todavía, se queda el de siempre
  T.alMedir = mide; T.tapado = w => [{ x: w - 57, y: 28, w: 98, h: 40 }];   // el selector 3D | 2D

  mide(host.clientWidth, host.clientHeight);

  // ------------------------------------------------------------------------------------------------ cada cuadro
  const rec = { f: -1, a: -1, s: -1 }, p0 = new T3.Vector3(), nucEn = new T3.Vector3(), VER = { mem: 1, cit: 1 };
  let antes = null;
  T.cada(t => {
    if (!vivo) return;
    const dt = antes == null ? 0.016 : Math.min(0.05, t - antes); antes = t;
    if (cel.fuera) {
      const f = va('forma', v.forma || 0, dt, 3), ab = va('abre', v.abre ?? 1, dt, 2.6) * PI * 0.93, agua = va('agua', v.agua ?? 100, dt, 3) / 100, bac = va('bac', v.bac || 0, dt, 4), comp = va('comp', v.comp || 0, dt, 2.4);
      const enc = 1 - 0.13 * (1 - agua) * f, hay = bac < 0.5 || comp > 0.02, tam = bac > 0.5 ? Math.max(0.001, comp) : 1;
      T.mundo.updateMatrixWorld();
      if (Math.abs(f - rec.f) > 1e-3 || Math.abs(ab - rec.a) > 1e-3 || Math.abs(enc - rec.s) > 1e-3 || rec.t !== tam) {
        Object.assign(rec, { f, a: ab, s: enc, t: tam }); corta(planos, ab);
        cel.fuera.userData.da(f, enc * tam); cel.dentro.userData.da(f, enc * tam); cel.gel.userData.da(f, enc * tam); cel.canto.userData.da(f, ab, enc * tam);
        cel.pared.userData.da(f, (1 + 0.02 * (agua - 0.7) * f) * tam); cel.paredC.userData.da(f, ab, tam);
      }
      const par = va('par', v.par || 0, dt, 3); if (cel.trozo) cel.trozo.visible = par < 0.4;
      cel.pared.material.opacity = 0.42 * par; [cel.pared, cel.paredC].forEach(m => { m.visible = hay && par > 0.03 && (m === cel.pared || ab > 0.03); m.scale.setScalar(v.tall && par < 0.98 ? par : 1); });
      [cel.fuera, cel.dentro, cel.gel].forEach(m => { m.visible = hay; }); cel.canto.visible = hay && ab > 0.03;
      let tr = 0;
      for (const k in piezas) {
        const q = va(k, v[k] ?? VER[k] ?? 0, dt, v.tall ? 3.6 : 5), enBandeja = v.tall && CEL.BANDEJA.includes(k);
        for (const z of piezas[k]) {
          let s = q, a = z.a.map((x, j) => x + (z.p[j] - x) * f);
          if (enBandeja && z.i === 0) { const b = bandeja(CEL.BANDEJA.indexOf(k)); a = [0, 1, 2].map(j => b[j] + (a[j] - b[j]) * q).concat(0.62 + (a[3] - 0.62) * q); s = 1; }
          const lat = k === v.sel || k === v.foco ? 1 + 0.03 * S(t * 4) : 1, e = Math.max(0.0001, s * a[3] * lat * tam * (k === 'vac' ? 0.6 + 0.4 * agua : 1));
          z.g.visible = hay && s > 0.02; z.g.scale.setScalar(e);
          z.g.position.set(a[0] * tam + 0.03 * S(t * 0.7 + z.i * 2 + tr), a[1] * tam + 0.04 * S(t * 0.9 + z.i + tr * 1.7), a[2] * tam); tr += 0.8;
        }
      }
      nucEn.copy(piezas.nuc[0].g.position); corta(planosN, Math.min(ab, PI * 0.9), nucEn);
      cel.aroN.forEach(m => { m.visible = ab > 0.03; m.rotation.y = m.userData.l * Math.min(ab, PI * 0.9) / 2 - PI / 2; });
      const M = cel.motas; for (let k = 0; k < M.n; k++) { const x = (az(k, 1) - 0.5) * 4.6, y = (az(k, 2) - 0.5) * 3.4, z = (az(k, 3) - 0.3) * 1.9; M.pon(k, x + 0.12 * S(t * 0.6 + k), y + 0.12 * S(t * 0.5 + k * 2), z, hay && bac < 0.5 ? 1 : 0); } M.lista();
      if (B) {
        const s = bac * (1 - comp) + 0.115 * bac * comp; B.g.visible = bac > 0.02; B.g.scale.setScalar(Math.max(0.001, s)); B.g.position.set(3.75 * comp, -1.9 * comp + 0.06 * S(t), 1.8 * comp); B.fla.rotation.x = t * 5;
      }
      if (viaje) {
        const [ret, gol] = CEL.reparto(va('min', v.min, dt, 6)), P = viaje.p;
        for (let k = 0; k < viaje.n; k++) { const u = (k + 0.5) / viaje.n * 100, e = u < ret ? 0 : u < ret + gol ? 1 : 2, q = viaje.sitio(k, e); P[k].lerp(p0.set(...q), 1 - Math.exp(-dt * (2 + 1.5 * az(k, 8)))); viaje.N.pon(k, P[k].x + 0.02 * S(t * 3 + k), P[k].y + 0.02 * S(t * 2.6 + k * 2), P[k].z); }
        viaje.N.lista(); const g = 100 - ret - gol; viaje.gra.forEach((m, q) => { m.scale.setScalar(0.35 + 0.65 * Math.min(1, g / 45)); }); viaje.e.ver(g > 25);
      }
      if (chispas) {
        const L = va('luz', v.luz, dt, 4) / 100, m = piezas.mit, h = piezas.clo;
        for (let k = 0; k < 24; k++) { const q = m[k % m.length].g.position, u = (t * 0.45 + az(k, 1)) % 1, a = az(k, 2) * 2 * PI; chispas.e.pon(k, q.x + u * 0.8 * C(a), q.y + 0.25 + u * 0.7 * S(a), q.z + 0.45 + 0.3 * u, 1 - u); } chispas.e.lista();
        for (let k = 0; k < 30; k++) { const q = h[k % h.length].g.position, u = (t * 0.35 + az(k, 3)) % 1, a = az(k, 4) * 2 * PI; chispas.a.pon(k, q.x + u * 0.9 * C(a), q.y + 0.2 + u * 0.8, q.z + 0.4, k / 30 < L ? 1 - u : 0); } chispas.a.lista();
        h.forEach(z => z.g.traverse(x => { if (x.material?.emissive && x.isMesh) x.material.emissiveIntensity = 0.05 + 0.4 * L; }));
        T.scene.environmentIntensity = 0.12 + 0.43 * L;
      }
    }
    if (mb) {
      mb.pinta(t);
      const pasa = c.glu > 0.7; if (pasa !== mb.pasa) { mb.pasa = pasa; mb.puerta.texto(pasa ? 'proteína: una puerta' : 'proteína de la membrana'); }
      for (const k in mb.m) { const meta = v[k] || 0; c[k] = meta > c[k] ? Math.min(meta, c[k] + dt / 2.6) : meta; const [x, y] = CEL.ruta(k, c[k]); mb.m[k].position.set(x, y + 0.05 * S(t * 1.4 + x), 0.25); mb.m[k].rotation.set(0.2 * S(t), t * 0.5, 0); }
    }
    const on = v.sel || v.foco; for (const [m, b, k] of luz) if (!(chispas && k === 'clo')) m.emissiveIntensity = b + (on === k || (on === 'adn' && k === 'nuc' && !B) ? 0.3 + 0.18 * S(t * 4) : 0);
  });

  function rotulos() {
    const l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), hayB = v.bac > 0.5;
    for (const k in etqs) for (const e of etqs[k]) e.ver(v.tall ? (e.tray ? !(v[k] > 0.5) : v[k] > 0.5 || l.has(k)) : hayB && !(v.comp > 0.5) ? !!e.bac && l.has(k) : l.has(k) && (k === 'bact') === !!e.bac);
  }
  const api3 = {
    T, get v() { return v; },
    pon(n) {
      const f = `${v.foco}|${v.bac > 0.5}|${v.comp > 0.5}|${v.par > 0.5}`; v = { ...v, ...n }; T.despierta?.(); rotulos();
      if (mb) for (const k in mb.m) if (n[k] === 0) c[k] = 0;   // «tócala otra vez»: vuelve a empezar
      if (f !== `${v.foco}|${v.bac > 0.5}|${v.comp > 0.5}|${v.par > 0.5}`) camara(1300);
    },
    // Dónde quedó cada parte en la pantalla, para el robot.
    donde(k) { const q = (piezas[k] || [])[{ mit: 1, clo: 1 }[k] || 0]?.g || mb?.m[k]; if (!q) return null; q.getWorldPosition(p0); p0.project(T.camera); return [(p0.x + 1) / 2, (1 - p0.y) / 2]; },
    destruye() { vivo = false; T.destruye(); },
  };
  rotulos();
  return api3;
};
;
//#archivo js/explora-celula.js
// La célula viva (spec 2026-12-30-celula-viva): una célula que se explica en 3D (`muestra` con escena `celula`) y que el estudiante
// toca, mueve y arma (paso `celula`). Cada escena tiene dos vistas con el mismo estado `v`: 3D (js/explora-celula-3d.js) y 2D (el
// dibujo de aquí). Sin WebGL o con «reducir movimiento» queda la de 2D, que también se toca: la lección se completa igual.
//
//   celMira(texto, { esc, v }, [[frase, cambios de v]…], idea)          explicación que corre sola; se puede girar mientras tanto
//   celHaz(texto, { esc, v, …, sol }, idea)                             práctica: se mueve, se responde y solo «Comprobar» califica
//     misiones: [{ pide, es: 'nuc' | [..], bien, ayuda, no: { mem: '…' } }]   tocar la parte que cumple cada encargo
//     mandos: [{ k, n, min, max, paso, u }]        deslizadores que mueven un valor de la escena
//     arma: true                                   tocar una pieza la pone o la quita (CEL.BANDEJA)
//     falta(v) → frase | ''                        qué le falta a la escena (dice qué revisar, nunca la respuesta)
//     q: { q, ops: [3], bien, no: [por qué no] }   la pregunta que se contesta mirando la escena
//     graf(v) → gráfica de INM.graf                la misma escena en números (2D)
// v: abre (0–1 el corte), forma (0 animal, 1 vegetal), cada parte 0/1 (nuc re gol mit lis rib par vac clo), bac (bacteria),
//    comp (bacteria junto a la célula), agua, luz (0–100), min (reloj del viaje), foco (parte enfocada), l (partes con nombre).
const CEL = (() => {
  const PARTES = {
    mem: ['membrana', 'La membrana decide qué entra y qué sale de la célula.'], cit: ['citoplasma', 'El citoplasma es el gel que llena la célula.'],
    nuc: ['núcleo', 'El núcleo guarda casi todo el ADN.'], re: ['retículo', 'El retículo recibe las proteínas que van a salir de la célula.'],
    gol: ['aparato de Golgi', 'El aparato de Golgi termina y empaca las proteínas.'], mit: ['mitocondria', 'La mitocondria entrega energía útil.'],
    lis: ['lisosoma', 'El lisosoma deshace lo viejo para reciclarlo.'], rib: ['ribosomas', 'Los ribosomas arman las proteínas.'],
    par: ['pared', 'La pared le da firmeza a la célula, por fuera de la membrana.'], vac: ['vacuola', 'La vacuola guarda agua y empuja la pared.'],
    clo: ['cloroplasto', 'El cloroplasto hace azúcar con la luz.'], adn: ['ADN', 'El ADN lleva las instrucciones.'], fla: ['flagelo', 'El flagelo gira y la hace nadar.'],
  };
  const BANDEJA = ['par', 'nuc', 'mit', 'rib', 'clo'];   // las piezas del taller, en el orden en que se ofrecen
  const TODO = { nuc: 1, re: 1, gol: 1, mit: 1, lis: 1, rib: 1 };
  const PLANTA = { ...TODO, lis: 0, forma: 1, par: 1, vac: 1, clo: 1 };

  // --- la membrana de cerca: por dónde va cada molécula, de t = 0 a 1 (x de −4 a 4; y: afuera arriba, adentro abajo) ---
  const PUERTA = 1.35;
  const TRAMO = {
    oxi: [[0, -2.5, 1.9], [0.4, -2.5, 0.8], [0.7, -2.4, -0.8], [1, -2.3, -1.9]],
    glu: [[0, -0.4, 1.9], [0.22, -0.4, 0.95], [0.34, -0.3, 1.45], [0.5, 0.7, 0.98], [0.6, 0.9, 1.5], [0.72, PUERTA, 1.1], [0.88, PUERTA, -1], [1, PUERTA - 0.2, -1.9]],
    pro: [[0, 3.2, 2.05], [0.3, 3.1, 1.3], [0.42, 3, 1.6], [0.6, 2.3, 1.32], [0.72, 2.5, 1.7], [1, 3.2, 2.05]],
  };
  const ruta = (k, t) => { const p = TRAMO[k]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const u = (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]), s = u * u * (3 - 2 * u); return [p[i - 1][1] + (p[i][1] - p[i - 1][1]) * s, p[i - 1][2] + (p[i][2] - p[i - 1][2]) * s]; } return p.at(-1).slice(1); };

  // --- el viaje de la proteína: qué parte de lo marcado (en %) está en el retículo y en el Golgi en el minuto t; el resto, en
  // gránulos listos para salir. Modelo redondeado con los tiempos del experimento de Jamieson y Palade (1967). ---
  const RET = [[0, 100], [3, 90], [10, 45], [20, 35], [40, 24], [60, 16], [120, 10]], GOL = [[0, 0], [3, 8], [10, 50], [20, 55], [40, 45], [60, 34], [120, 10]];
  const linea = (p, t) => { for (let i = 1; i < p.length; i++) if (t <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p.at(-1)[1]; };
  const reparto = t => { const r = linea(RET, t), g = linea(GOL, t); return [r, g, 100 - r - g]; };

  // ---------------------------------------------------------------------------------------------------- dibujo en 2D
  const n = x => Math.round(x * 10) / 10, el = (x, y, a, b, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, a))}" ry="${n(Math.max(0, b))}"/>`, via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const az = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const ALTO = 236;
  // [x, y, tamaño] en la célula animal y en la vegetal; la primera copia lleva el nombre.
  const SITIO = {
    re: [[[112, 104, 1], [92, 84, 0.78]]], nuc: [[[112, 104, 1], [92, 84, 0.78]]], vac: [[[205, 118, 1], [206, 122, 1]]],
    gol: [[[222, 88, 1], [148, 56, 0.62]]], mit: [[[214, 156, 1], [266, 182, 0.85]], [[92, 172, 1], [76, 184, 0.8]], [[176, 44, 0.8], [206, 44, 0.75]]],
    lis: [[[152, 184, 1], [152, 184, 1]], [[262, 118, 0.8], [262, 118, 0.8]]], rib: [[[166, 150, 1], [98, 146, 1]], [[62, 134, 0.9], [150, 186, 0.8]], [[226, 48, 0.8], [186, 188, 0.8]]],
    clo: [[[290, 86, 1], [290, 86, 1]], [[288, 138, 1], [288, 138, 1]], [[258, 46, 0.9], [258, 46, 0.9]], [[124, 188, 0.9], [124, 188, 0.9]]],
  };
  const DIB = {
    nuc: K => K.c(0, 0, 32, 'fa cel-lleno') + via('M-18 6 C-14 -16 -4 -16 0 -2 C4 12 12 10 16 -6 M-12 18 C-4 6 6 24 16 12', 'xl lg cel-hilo') + K.c(-4, -14, 6.5, 'fa'),
    re: K => [40, 48, 56].map((r, i) => K.arc(0, 0, r, -58 + i * 7, 52 - i * 7, 'cel-re')).join('') + Array.from({ length: 15 }, (_, i) => { const q = K.at(0, 0, [43.5, 51.5, 59.5][i % 3], -48 + i * 6.6); return K.c(q[0], q[1], 1.9, 'fk'); }).join(''),
    gol: K => [14, 21, 28, 35].map((r, i) => K.arc(-14, 0, r, -62 + i * 5, 62 - i * 5, 'lg cel-gol')).join('') + [[30, -14], [33, 6], [26, 24]].map(q => K.c(q[0], q[1], 3.6, 'fg')).join(''),
    mit: K => el(0, 0, 25, 13.5, 'ff cel-lleno') + K.pl([[-18, 0], [-13, -8], [-8, 8], [-3, -8], [2, 8], [7, -8], [12, 8], [17, -2]], 'lf'),
    lis: K => K.c(0, 0, 11, 'cel-lis') + [[-4, -3], [3, -4], [0, 4], [5, 3]].map(q => K.c(q[0], q[1], 1.7, 'fk')).join('') + `<circle class="cel-tacto" r="24"/>`,
    rib: K => Array.from({ length: 7 }, (_, i) => K.c(-15 + i * 5, 3 * Math.sin(i * 1.3), 2.4, 'fk')).join('') + `<circle class="cel-tacto" r="19"/>`,
    clo: K => el(0, 0, 21, 12.5, 'fo cel-lleno') + [-12, -4, 4, 12].map((x, i) => [-4, 0, 4].map(y => K.l(x - 2.6, y + (i % 2), x + 2.6, y + (i % 2), 'lo')).join('')).join(''),
    vac: () => el(0, 0, 66, 54, 'cel-agua'),
    par: K => K.r(-20, -15, 40, 30, 'fo', 6) + K.r(-14, -9, 28, 18, 'fop', 4),
  };
  const grupo = (k, x, y, s, cuerpo, v, extra = '') => `<g data-parte="${k}" class="cel-p${v.sel === k ? ' sel' : ''}${v.foco === k ? ' foco' : ''}" transform="translate(${n(x)} ${n(y)}) scale(${n(s * 100) / 100})"${extra}>${cuerpo}</g>`;
  const chapa = (K, x, y, t) => { const w = t.length * 7 + 14, X = Math.max(w / 2 + 3, Math.min(337 - w / 2, x)); return `<g class="cel-chapa">${K.r(X - w / 2, y - 10, w, 20, 'cel-chf', 7)}${K.t(X, y + 4.5, t, 's')}</g>`; };
  const borde = (f, m = 0) => {   // del óvalo a la caja: un superelipse
    let d = ''; const e = 2 / (2 + 6 * f), a = 132 + m, b = 96 + m; for (let i = 0; i <= 72; i++) { const t = i / 72 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); d += `${i ? 'L' : 'M'}${n(170 + a * Math.sign(c) * Math.abs(c) ** e)} ${n(114 + b * Math.sign(s) * Math.abs(s) ** e)}`; } return d + 'Z';
  };
  function celula(v, K) {
    const f = v.forma || 0, l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), chapas = [], agua = (v.agua ?? 100) / 100, enc = -9 * (1 - agua) * f, tall = !!v.tall, par = v.par || 0;
    const pon = (k, x, y, t = PARTES[k][0]) => { if (l.has(k)) chapas.push([x, y, t]); };
    let h = '';
    if (par > 0.02 && !tall) h += K.f(par, `<g data-parte="par" class="cel-p${v.sel === 'par' ? ' sel' : ''}">${via(borde(f, 9 + 2 * (agua - 0.7) * f), 'xf cel-pared')}</g>`);
    if (tall && par > 0.02) h += K.f(par, via(borde(f, 9), 'xf cel-pared'));
    h += `<g data-parte="mem" class="cel-p${v.sel === 'mem' ? ' sel' : ''}">${via(borde(f, enc), 'xf cel-mem')}</g><g data-parte="cit" class="cel-p${v.sel === 'cit' ? ' sel' : ''}">${via(borde(f, enc - 5), 'xf cel-gel')}</g>`;
    if (v.luz != null && v.luz < 60) h += via(borde(f, enc), 'xf cel-sombra');
    for (const k of ['vac', 're', 'nuc', 'gol', 'mit', 'lis', 'rib', 'clo']) {
      const q = v[k] || 0, pieza = tall && BANDEJA.includes(k);
      if (q < 0.02 && !pieza) continue;
      SITIO[k].forEach(([a, p], i) => {
        let [x, y, s] = a.map((z, j) => z + (p[j] - z) * f), o = q;
        if (pieza && i === 0) { const bx = 34 + BANDEJA.indexOf(k) * 68; x = bx + (x - bx) * q; y = 252 + (y - 252) * q; s = 0.8 + (s - 0.8) * q; o = 1; }
        if (o < 0.02) return;
        const e = s * (k === 'vac' ? 0.55 + 0.45 * agua : 1);
        h += K.f(o, grupo(k, x, y, e, DIB[k](K), v, tall ? ` tabindex="0" role="button" aria-label="${PARTES[k][0]}"` : ''));
        if (i === 0) pon(k, x, k === 'vac' ? y : y + ({ nuc: -43, re: 58, gol: -47, clo: 25 }[k] || (k === 'mit' && f < 0.5 ? 25 : -23)) * (k === 're' || k === 'nuc' ? s : Math.max(0.8, s)), PARTES[k][0]);
        if (i === 0 && tall && q < 0.5) chapas.push([x, BANDEJA.indexOf(k) % 2 ? 303 : 282, PARTES[k][0]]);
        if (k === 'clo' && v.luz > 5) h += K.f(v.luz / 100, K.c(x + 14, y - 19, 3, 'cel-azucar') + K.c(x + 3, y - 24, 2.4, 'cel-azucar'));
        if (k === 'mit' && v.luz != null) h += K.c(x + 12, y - 19, 3, 'fF') + K.c(x + 1, y - 23, 2.2, 'fF');
      });
    }
    if (tall) { const x = 34; if (par < 0.98) h += K.f(1 - par, grupo('par', x, 252, 0.9, DIB.par(K), v, ' tabindex="0" role="button" aria-label="pared"')); else h += grupo('par', 170, 21, 1, `<rect class="cel-tacto" x="-60" y="-14" width="120" height="16"/>`, v, ' tabindex="0" role="button" aria-label="quitar la pared"'); if (par < 0.5) chapas.push([x, 282, 'pared']); }
    pon('mem', 62, 32); pon('par', 286, 14); pon('cit', 236, 196); if (l.has('adn') && v.nuc) chapas.push([112 - 20 * f, 104 - 20 * f, 'ADN']);
    if (v.min != null) {
      const [r, g] = reparto(v.min);
      for (let i = 0; i < 44; i++) {
        const u = (i + 0.5) / 44 * 100, a = az(i, 1), b = az(i, 2); let p;
        if (u < r) p = K.at(112, 104, 40 + 17 * b, -46 + 88 * a); else if (u < r + g) p = K.at(208, 88, 13 + 23 * b, -52 + 104 * a); else p = [278 + 9 * (a - 0.5), 76 + (i % 5) * 17 + 8 * (b - 0.5)];
        h += K.c(p[0], p[1], 2.7, 'fG');
      }
      for (let q = 0; q < 5; q++) h += K.f((100 - r - g) / 40, K.c(278, 76 + q * 17, 8, 'fg'));
      if (100 - r - g > 25) chapas.push([284, 168, 'gránulos']);
    }
    return h + chapas.map(q => chapa(K, ...q)).join('');
  }
  function bacteria(v, K) {
    const l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), G = (k, s) => `<g data-parte="${k}" class="cel-p${v.foco === k ? ' foco' : ''}">${s}</g>`;
    let h = Array.from({ length: 18 }, (_, i) => { const x = 74 + (i % 9) * 18, s = i < 9 ? 1 : -1; return K.l(x, 114 - s * 58, x + 4, 114 - s * 70, 'lo'); }).join('') + G('fla', via('M252 114 q10 -26 20 0 t20 0 t20 0 t18 -4', 'xl la gr'))
      + G('par', K.r(38, 56, 216, 116, 'cel-pared', 58)) + G('mem', K.r(46, 64, 200, 100, 'cel-mem', 50)) + G('cit', K.r(51, 69, 190, 90, 'cel-gel', 45))
      + G('rib', Array.from({ length: 34 }, (_, i) => K.c(68 + 156 * az(i, 1), 84 + 60 * az(i, 2), 2.3, 'fk')).join('')) + G('adn', via('M112 104 C122 74 146 132 158 98 C170 72 196 92 178 112 C164 130 190 142 160 138 C140 134 138 116 124 132 C108 146 100 122 112 104 Z', 'xl lg gr'));
    for (const [k, x, y, t] of [['par', 210, 46, 'pared'], ['mem', 92, 46, 'membrana'], ['adn', 148, 160, 'ADN suelto'], ['rib', 76, 188, 'ribosomas'], ['fla', 292, 78, 'flagelo']]) if (l.has(k)) h += chapa(K, x, y, t);
    return h;
  }
  function membrana(v, K) {
    const X = x => 170 + x * 41, Y = y => 118 - y * 44; let h = K.t(26, 64, 'afuera', 's tm') + K.t(32, 222, 'adentro', 's tm');
    for (let i = 0; i < 24; i++) { const x = 8 + i * 14.1; if (Math.abs(x - X(PUERTA)) < 28) continue; for (const s of [1, -1]) h += K.l(x - 2.4, 118 - s * 19, x - 2.4, 118 - s * 3, 'lg') + K.l(x + 2.4, 118 - s * 19, x + 2.4, 118 - s * 3, 'lg') + K.c(x, 118 - s * 25, 6.4, 'fa cel-lleno'); }
    for (const s of [-1, 1]) h += via(`M${X(PUERTA) + s * 10} 80 q${s * 16} -4 ${s * 16} 12 q-${0} 26 ${s * -3} 26 q${s * 3} 0 ${s * 3} 26 q0 16 ${s * -16} 12 q${s * 3} -38 0 -76 Z`, 'xf cel-puerta');
    h += K.t(X(PUERTA), 186, v.glu > 0.7 ? 'una proteína: la puerta' : 'proteína de la membrana', 's tm');
    const M = { oxi: ['oxígeno', K.c(-7, 0, 8, 'cel-lis') + K.c(7, 0, 8, 'cel-lis'), 24], glu: ['glucosa', K.p([0, 1, 2, 3, 4, 5].map(k => [11 * Math.cos(k * Math.PI / 3), 11 * Math.sin(k * Math.PI / 3)]), 'fg cel-lleno'), 26], pro: ['proteína', via('M-24 2 C-28 -18 -6 -26 4 -20 C20 -26 30 -6 22 6 C24 22 2 24 -6 18 C-18 22 -24 12 -24 2 Z', 'xf fa cel-lleno'), 38] };
    for (const k in M) { const [x0, y] = ruta(k, v[k] || 0), t = Math.min(1, (v[k] || 0) * 2), x = x0 - { pro: 2.25, glu: 0.65 * (1 - t), oxi: 0.55 }[k], q = M[k]; h += `<g data-parte="${k}" class="cel-p" transform="translate(${n(X(x))} ${n(Y(y))})" tabindex="0" role="button" aria-label="Empujar ${q[0]}">${q[1]}<circle class="cel-tacto" r="24"/></g>` + (k === 'pro' ? K.t(X(x), Y(y) + (Y(y) > 40 ? -30 : 40), q[0], 's') : Y(y) > 185 ? K.t(X(x) + 46, Y(y) + 5, q[0], 's') : K.t(X(x), Y(y) + (Y(y) < 118 ? -q[2] + 6 : q[2] + 6), q[0], 's')); }
    return h;
  }
  function dib(v, K, esc) {
    if (esc === 'membrana') return membrana(v, K);
    if (!(v.bac > 0)) return celula(v, K);
    const c = v.comp || 0;
    return K.f(1 - v.bac, celula(v, K)) + (c > 0.02 ? K.f(c, `<g transform="translate(-6 -10) scale(.94)">${celula({ ...v, l: '' }, K)}</g>`) : '')
      + `<g transform="translate(${n(284 * c)} ${n(196 * c)}) scale(${n((1 - 0.89 * c) * 100) / 100})" opacity="${n(v.bac)}">${bacteria({ ...v, l: c > 0.5 ? '' : v.l }, K)}</g>` + (c > 0.6 ? chapa(K, 296, 186, 'bacteria') + chapa(K, 60, 24, 'célula animal') : '');
  }
  const alto = (v, esc) => (v.tall ? 316 : ALTO);

  // ---------------------------------------------------------------------------------------------------- reglas del paso
  // Lo que pasa al tocar una parte (o una molécula): el estado nuevo. Pura.
  function toca(s, p, k) {
    if (p.esc === 'membrana') return { ...s, tocado: true, v: { ...s.v, [k]: 1 }, ult: k };
    if (p.arma) return BANDEJA.includes(k) ? { ...s, tocado: true, v: { ...s.v, [k]: s.v[k] > 0.5 ? 0 : 1 } } : s;
    if (p.misiones && !s.ok) return { ...s, tocado: true, v: { ...s.v, sel: k } };
    return { ...s, v: { ...s.v, sel: k } };
  }
  const elegida = v => (v.sel ? PARTES[v.sel][0] : '');
  // «Comprobar»: { ok } si todo está; si no, qué decir. `avanza`: la misión se cumplió y sigue otra.
  function mira(s, p) {
    if (p.misiones) {
      const M = p.misiones[s.m], k = s.v.sel;
      if (!k) return { dice: 'Toca primero una parte de la célula.' };
      if ([].concat(M.es).includes(k)) return { ok: s.m === p.misiones.length - 1, avanza: true, dice: M.bien };
      return { dice: (M.no && M.no[k]) || `${PARTES[k][1]} ${M.ayuda}` };
    }
    const falta = p.falta ? p.falta(s.v) : '';
    if (falta) return { dice: falta };
    if (p.q && s.pred == null) return { dice: 'La escena ya está. Ahora elige tu respuesta.' };
    if (p.q && s.pred !== p.q.bien) return { dice: p.q.no[s.pred] };
    return { ok: true, dice: '' };
  }
  return { PARTES, BANDEJA, TODO, PLANTA, PUERTA, ruta, reparto, RET, GOL, dib, alto, toca, mira, elegida, vista: null };
})();

const celMira = (texto, en, momentos, idea) => ({ tipo: 'muestra', escena: 'celula', texto, idea, en: { alto: CEL.alto(en.v, en.esc), ...en, dib: (v, K) => CEL.dib(v, K, en.esc) }, momentos: momentos.map(([dice, v = {}, ms]) => ({ dice, v, ...(ms ? { ms } : {}) })) });
const celHaz = (texto, o, idea) => ({ tipo: 'celula', texto, idea, alto: CEL.alto(o.v, o.esc), ...o });

XP.celula = {
  ini: p => ({ v: { ...p.v }, pred: null, m: 0, ok: false, fallos: 0, tocado: false }),
  ok: s => !!s.ok,
  sol: p => ({ v: { ...p.v, ...p.sol }, pred: p.q ? p.q.bien : null, m: 0, ok: true, fallos: 0, tocado: true }),
  lee: (s, p) => (p.lee ? p.lee(s.v) : ''),
  dice: (s, p) => (s.ok && p.misiones ? 'Sigue tocando partes: cada una te dice su oficio.' : p.dice ? p.dice(s.v, s) : ''),
};

XPD.celula = (stage, p, s, api) => {
  const mira = !!p.momentos, con3d = () => typeof TRES !== 'undefined' && typeof INM !== 'undefined' && TRES.puede();
  const quieto = typeof xpStill === 'function' && xpStill();
  if (mira) stage.removeAttribute('inert');   // la célula se gira aunque la explicación corra sola
  let vis = { ...s.v }, meta = { ...s.v }, tres = null, muerto = false, corre = null, vista = con3d() && CEL.vista !== '2d' ? '3d' : '2d';
  const W = 340, H = p.alto || 236, pre = p.q;
  stage.innerHTML = `<div class="cel${mira ? ' cel-mira' : ''}${p.graf || pre ? ' cel-con' : ''}${p.graf ? ' cel-graf' : ''}">
    <div class="cel-ver"><div class="cel-3d" hidden></div><svg class="cel-2d xp-svg xd" viewBox="0 0 ${W} ${H}" role="group" aria-label="Dibujo de la célula" hidden></svg>
      ${p.mini ? '<svg class="cel-mini xp-svg xd" viewBox="0 0 96 96" aria-hidden="true"></svg>' : ''}
      ${con3d() ? '<div class="cel-vista" role="group" aria-label="Cómo ver la escena"><button type="button" data-vista="3d">3D</button><button type="button" data-vista="2d">2D</button></div>' : ''}</div>
    ${mira ? '' : `<div class="cel-lado">
      ${p.misiones ? '<div class="cel-mision" role="status"><span></span><p></p><b></b></div>' : ''}
      ${p.graf ? '<div class="inm"><svg class="inm-graf" viewBox="0 0 340 168" role="img"></svg></div>' : ''}
      ${p.leyenda ? `<p class="cel-leyenda">${p.leyenda.map(([c, t]) => `<i class="${c}"></i>${t}`).join(' ')}</p>` : ''}
      ${(p.mandos || []).map(m => `<label class="cel-mando"><span>${m.n}</span><b></b><input type="range" data-k="${m.k}" min="${m.min}" max="${m.max}" step="${m.paso}" aria-label="${m.n}"></label>`).join('')}
      ${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}" aria-pressed="false">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <p class="cel-aviso" role="status" hidden></p>
      <div class="cel-pie"><button type="button" class="btn cel-ok" disabled>Comprobar</button><button type="button" class="cel-era" hidden>Ver cómo era</button></div></div>`}</div>`;
  const $c = q => stage.querySelector(q), svg = $c('.cel-2d'), caja = $c('.cel-3d'), aviso = $c('.cel-aviso'), okB = $c('.cel-ok'), era = $c('.cel-era'), num = x => typeof x === 'number';

  // --- las dos vistas ---
  function pinta2() {
    if (vista === '2d') { const h = p.dib ? p.dib(vis, XPK) : CEL.dib(vis, XPK, p.esc), f = document.activeElement?.closest?.('.cel-2d [data-parte]')?.dataset.parte; svg.innerHTML = h; if (p.misiones) teclas2(); if (f) svg.querySelector(`[data-parte="${f}"][tabindex]`)?.focus({ preventScroll: true }); }
    if (p.mini) $c('.cel-mini').innerHTML = p.mini(vis, XPK);
  }
  // Con teclado: la primera copia de cada parte recibe el foco (la membrana y el citoplasma también).
  function teclas2() {
    const ya = new Set();
    svg.querySelectorAll('[data-parte]').forEach(g => { const k = g.dataset.parte; if (ya.has(k)) return; ya.add(k); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', CEL.PARTES[k][0]); });
  }
  // Lleva la escena a `v`: la de 3D se acerca sola; el dibujo se interpola.
  function lleva(v, ms, done) {
    corre?.(); const a = { ...vis }, b = { ...vis, ...v }; meta = { ...meta, ...v }; tres?.pon(v);
    corre = xpTween(0, 1, ms, t => { vis = { ...b }; if (t < 1) for (const k in b) if (num(b[k]) && num(a[k])) vis[k] = a[k] + (b[k] - a[k]) * t; pinta2(); }, () => { corre = null; done?.(); });
  }
  function ve(cual) {
    vista = cual; svg.toggleAttribute('hidden', cual !== '2d'); caja.hidden = cual !== '3d';
    stage.querySelectorAll('[data-vista]').forEach(b => { const on = b.dataset.vista === cual; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    if (cual === '2d') { tres?.destruye(); tres = null; caja.textContent = ''; return pinta2(); }
    if (typeof THREE === 'undefined') caja.innerHTML = '<p class="mq-carga">Preparando la célula…</p>';
    TRES.listo(9000).then(ok => {
      if (muerto || vista !== '3d' || tres) return;
      if (!ok) return falla3();
      try { caja.textContent = ''; tres = CELULA3(caja, { esc: p.esc, v: { ...vis, ...meta }, toca: mira ? null : toca, titulo: p.titulo }); } catch (e) { console.warn('celula', e); falla3(); }
    });
    pinta2();
  }
  function falla3() { tres?.destruye?.(); tres = null; $c('.cel-vista')?.remove(); ve('2d'); }

  // --- la práctica ---
  function panel() {
    if (mira) return;
    (p.mandos || []).forEach(m => { const i = $c(`[data-k="${m.k}"]`), x = s.v[m.k]; i.value = x; i.style.setProperty('--v', (x - m.min) / (m.max - m.min) * 100 + '%'); i.parentNode.querySelector('b').textContent = m.di ? m.di(x) : `${x}${m.u ? ' ' + m.u : ''}`; });
    if (p.graf) $c('.inm-graf').innerHTML = p.graf(s.v);
    stage.querySelectorAll('.xs-op').forEach((b, k) => { b.classList.toggle('on', s.pred === k); b.setAttribute('aria-pressed', String(s.pred === k)); b.disabled = s.ok; b.classList.toggle('bien', s.ok && k === pre.bien); });
    if (p.misiones) {
      const M = p.misiones[s.m], q = $c('.cel-mision'); q.classList.toggle('hecha', s.ok);
      q.querySelector('span').textContent = s.ok ? 'Misiones cumplidas' : `Misión ${s.m + 1} de ${p.misiones.length}`;
      q.querySelector('p').innerHTML = tex(s.ok ? (s.v.sel ? CEL.PARTES[s.v.sel][1] : 'Toca cualquier parte para recordar su oficio.') : M.pide);
      q.querySelector('b').textContent = s.v.sel ? `Tocaste: ${CEL.elegida(s.v)}` : '';
    }
    okB.disabled = !s.tocado; $c('.cel-pie').hidden = s.ok; $c('.cel').classList.toggle('hecho', s.ok); era.hidden = s.ok || s.fallos < 2;
    if (s.ok && p.mandos) stage.querySelectorAll('.cel-mando input').forEach(i => { i.disabled = false; });
  }
  const di = (t, cls = '') => { aviso.hidden = !t; aviso.className = `cel-aviso ${cls}`; aviso.innerHTML = t ? tex(t) : ''; };
  const guarda = vivo => { api.set(s, vivo); panel(); };
  function toca(k) {
    if (mira) return;
    const antes = s; s = CEL.toca(s, p, k); if (s === antes) return;
    XS.pop(); xpTick(); di('');
    if (p.esc === 'membrana') { if (antes.v[k] >= 1) { vis = { ...vis, [k]: 0 }; tres?.pon({ [k]: 0 }); } lleva(s.v, 2500); } else lleva(s.v, p.arma ? 650 : 120);
    guarda(true);
  }
  function comprueba() {
    const r = CEL.mira(s, p);
    if (r.avanza && !r.ok) { XS.merge(); xpChispas(stage); s = { ...s, m: s.m + 1, tocado: false, fallos: 0, v: { ...s.v, sel: '' } }; lleva(s.v, 120); guarda(true); return di(r.dice, 'bien'); }
    if (r.ok) { s = { ...s, ok: true }; di(r.dice, 'bien'); return guarda(false); }
    XS.nope(); s = { ...s, fallos: s.fallos + 1 }; guarda(true); di(`<b>Todavía no.</b> ${r.dice}`, 'falla');
    aviso.scrollIntoView?.({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
  }
  function resuelve() {
    if (p.misiones) { s = { ...s, v: { ...s.v, sel: [].concat(p.misiones[s.m].es)[0] } }; lleva(s.v, 120); return comprueba(); }
    s = { ...s, v: { ...s.v, ...p.sol }, pred: pre ? pre.bien : null, tocado: true }; lleva(s.v, 900); comprueba();
  }
  stage.onclick = e => {
    const b = e.target.closest('button'), g = e.target.closest('.cel-2d [data-parte]');
    if (b?.dataset.vista) { if (b.dataset.vista !== vista) { CEL.vista = b.dataset.vista; xpTick(); ve(CEL.vista); } return; }
    if (mira) return;
    if (b === okB) return comprueba();
    if (b === era) return resuelve();
    if (b?.classList.contains('xs-op') && !s.ok) { s = { ...s, pred: +b.dataset.k, tocado: true }; xpTick(); XS.pop(); di(''); return guarda(true); }
    if (g) toca(g.dataset.parte);
  };
  svg.onkeydown = e => { const g = e.target.closest('[data-parte]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toca(g.dataset.parte); } };
  stage.oninput = e => {
    const k = e.target.dataset.k; if (!k || e.target.type !== 'range') return;
    s = { ...s, tocado: true, v: { ...s.v, [k]: +e.target.value } }; vis = { ...vis, [k]: s.v[k] }; meta = { ...meta, [k]: s.v[k] }; tres?.pon({ [k]: s.v[k] }); xpTick(); XS.tick((s.v[k] - e.target.min) / (e.target.max - e.target.min) * 18 - 6); di(''); pinta2(); guarda(true);
  };
  ve(vista); panel();
  stage._celula = { get tres() { return tres; }, get s() { return s; }, toca, comprueba, resuelve };   // para el robot

  return Object.assign(() => { muerto = true; corre?.(); tres?.destruye(); tres = null; }, {
    anima(m, done) { XS.pop(); lleva(m.v, m.ms || 1500, done); return () => corre?.(); },
    salta(l) { for (const m of l) vis = { ...vis, ...m.v }; meta = { ...vis }; s = { ...s, v: { ...vis } }; tres?.pon(vis); pinta2(); },
    // En el deslizador de una explicación (`recorre`): la escena en el punto u.
    pon(u) { let v = { ...p.v }; p.momentos.slice(0, Math.max(1, Math.ceil(u))).forEach(m => { v = { ...v, ...m.v }; }); if (vis.foco && !('foco' in v)) v.foco = ''; vis = { ...vis, ...v }; meta = { ...vis }; tres?.pon(vis); pinta2(); },
  });
};
;
//#archivo js/explora-inmersa-cn.js
// Laboratorios inmersivos de Ciencias del Preicfes (spec 2026-12-27-icfes-inmersivo; motor en js/explora-inmersa.js).
(() => {
  const N = INM.num, G = INM.mundos, zig = INM.zig, az = INM.azar;

  // ---- Un gas en un cilindro: émbolo, llama o hielo, manómetro. modo 0: V y T libres; 1: presión fija (Charles).
  // La cantidad de gas no cambia: a 12 L y 300 K hay 1 atm, así que P = T / (25 V).
  const gasX = { 0: 'V', 1: 'T', 2: 'T' };
  G.gas = {
    titulo: 'Un gas en un cilindro con émbolo', v: { V: 12, T: 300, modo: 0 },
    mandos: { V: { n: 'Volumen', u: 'L', min: 3, max: 18, paso: 0.5, c: 'c' }, T: { n: 'Temperatura', u: 'K', min: 150, max: 450, paso: 25, c: 'd' } },
    calc: v => { const V = v.modo === 1 ? v.T / 25 : v.V; return { V, T: v.T, P: v.T / (25 * V) }; },
    lee: (v, r) => (v.modo === 0 ? `$P \\cdot V = ${N(r.P, 2)} \\cdot ${N(r.V, 1)} = ${N(r.P * r.V, 1)}$` : v.modo === 1 ? `$V \\div T = ${N(r.V, 1)} \\div ${r.T} = 0.04$` : `$P \\div T = ${N(r.P, 2)} \\div ${r.T} = ${N(r.P / r.T, 4)}$`),
    dice: (v, r) => (v.modo === 0 ? (r.V < 12 ? 'Menos espacio: las partículas chocan más seguido y el manómetro sube.' : r.V > 12 ? 'Más espacio: los choques se demoran y la presión baja.' : 'Empuja el émbolo y mira el manómetro.')
      : v.modo === 1 ? (r.T > 300 ? 'Más rápidas: empujan el émbolo hacia arriba y ganan espacio. La presión sigue igual.' : r.T < 300 ? 'Más lentas: el émbolo baja. La presión sigue igual.' : 'El émbolo está suelto: sube o baja solo.')
        : (r.T > 300 ? 'La tapa está fija: más rapidez son más golpes, y más fuertes.' : r.T < 300 ? 'Más lentas: golpean menos y más suave.' : 'La tapa está fija. Cambia la temperatura.')),
    datos: (v, r) => [{ n: 'Presión', x: `${N(r.P, 2)} atm`, c: 'a' }, { n: 'Volumen', x: `${N(r.V, 1)} L`, c: 'c' }, { n: 'Temperatura', x: `${r.T} K`, c: 'd' }],
    aspecto: 0.95, camara: { en: [2.4, 4.6, 13], mira: [0.5, 3.1, 0] },
    monta(T, K, L, v) {
      K.mesa(8, 5);
      const c = { R: 1.55, y0: 1.35, fl: [], cho: [], u: 0 };
      // vaso de vidrio con base de metal, sobre un trípode
      K.torno([[0, 0.02], [1.7, 0.02], [1.7, 5.1], [1.76, 5.16], [1.62, 5.16], [1.62, 0.1], [0, 0.1]], { c: 'b1', opac: 0.16, en: [0, c.y0 - 0.1, 0], sombra: false });
      T.cilindro({ r: 1.85, h: 0.12, c: 'gris', metal: 0.6, en: [0, c.y0 - 0.13, 0] });
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; K.varilla([1.6 * Math.cos(a), c.y0 - 0.15, 1.6 * Math.sin(a)], [2 * Math.cos(a), 0, 2 * Math.sin(a)], 0.06, { metal: 0.6 }); }
      c.emb = T.grupo();
      K.torno([[0, 0], [1.56, 0], [1.6, 0.05], [1.6, 0.27], [1.56, 0.32], [0.2, 0.32], [0.16, 0.4], [0, 0.4]], { c: 'gris', metal: 0.7, dentro: c.emb });
      T.toro({ r: 1.585, grosor: 0.035, c: 'n', rot: [Math.PI / 2, 0, 0], en: [0, 0.16, 0], dentro: c.emb });
      if (v.modo !== 2) { T.cilindro({ r: 0.1, h: 1.5, c: 'gris', metal: 0.7, en: [0, 1.1, 0], dentro: c.emb }); T.cilindro({ r: 0.62, h: 0.16, c: v.modo ? 'n1' : 'a', en: [0, 1.88, 0], dentro: c.emb }); }
      else for (let k = 0; k < 6; k++) T.caja({ t: [0.22, 0.3, 0.22], c: 'a', en: [1.75 * Math.cos(k * 1.047), 0.15, 1.75 * Math.sin(k * 1.047)], dentro: c.emb });
      if (v.modo === 0) L.asa3(c.emb, 'V', { eje: 'y', mapa: x => c.y0 + x * 0.27 });
      // manómetro
      K.varilla([1.65, 1.75, 0], [2.7, 1.75, 0], 0.06, { metal: 0.6 }); K.varilla([2.7, 1.72, 0], [2.7, 2.6, 0], 0.06, { metal: 0.6 });
      const man = T.grupo({ en: [2.75, 3.2, 0.05] });
      T.cilindro({ r: 0.78, h: 0.24, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0], dentro: man }); T.cilindro({ r: 0.69, h: 0.02, c: 'blanco', propia: 0.6, rot: [Math.PI / 2, 0, 0], en: [0, 0, 0.13], dentro: man });
      for (let k = 0; k <= 4; k++) { const a = Math.PI * (1.25 - k * 0.375); T.caja({ t: [0.04, 0.14, 0.02], c: 'n', rot: [0, 0, a - Math.PI / 2], en: [0.56 * Math.cos(a), 0.56 * Math.sin(a), 0.15], dentro: man }); }
      c.ag = T.grupo({ en: [0, 0, 0.17], dentro: man }); T.caja({ t: [0.05, 0.52, 0.02], c: 'a', en: [0, 0.2, 0], dentro: c.ag }); T.cilindro({ r: 0.07, h: 0.05, c: 'n', rot: [Math.PI / 2, 0, 0], dentro: man, en: [0, 0, 0.18] });
      // mechero de gas (llama azul) y cubos de hielo
      T.cilindro({ r: 0.5, h: 0.22, c: 'n', metal: 0.5, en: [0, 0.11, 0] }); T.cilindro({ r: 0.16, h: 0.3, c: 'gris', metal: 0.6, en: [0, 0.35, 0] });
      for (let k = 0; k < 7; k++) { const a = k * 0.9, q = k ? 0.17 : 0; c.fl.push(T.cono({ r: 0.13, h: 0.7, c: k % 2 ? 'b' : 'a1', brillo: true, opac: 0.62, en: [q * Math.cos(a), 0.8, q * Math.sin(a)], sombra: false })); }
      c.hielo = T.grupo(); for (let k = 0; k < 7; k++) T.caja({ t: [0.42, 0.42, 0.42], c: 'b1', opac: 0.45, redondo: 0.18, rot: [0.2 * k, k, 0], en: [0.95 * Math.cos(k * 0.9), 0.22, 0.95 * Math.sin(k * 0.9)], dentro: c.hielo });
      // partículas y destellos de choque
      c.n = 46; c.p = K.nube(c.n, { r: 0.105, c: 'b' }); c.d = K.nube(18, { r: 0.2, c: 'blanco', brillo: true, opac: 0.5, sombra: false }); c.di = 0; c.dv = Array(18).fill(0); c.dp = Array(18).fill([0, 0, 0]);
      c.q = Array.from({ length: c.n }, (_, k) => { const a = az(k, 1) * 6.28, ra = 1.3 * Math.sqrt(az(k, 2)), b = Math.acos(2 * az(k, 3) - 1), g = az(k, 4) * 6.28, s = 2.1 + 1.4 * az(k, 5); return { x: ra * Math.cos(a), y: az(k, 6) * 2 + 0.2, z: ra * Math.sin(a), a: s * Math.sin(b) * Math.cos(g), b: s * Math.cos(b), c: s * Math.sin(b) * Math.sin(g) }; });
      c.y = G.gas.calc(v).V * 0.27; c.f = 0; c.pr = 1; c.fria = K.col('a1'); c.cal = K.col('d'); c.mez = K.col('b');
      return c;
    },
    cuadro(c, v, r, t, dt) {
      const k = 1 - Math.exp(-dt * 7), f = Math.max(0, (r.T - 300) / 150);
      c.y += (r.V * 0.27 - c.y) * k; c.pr += (r.P - c.pr) * k; c.f += (f - c.f) * k;
      c.emb.position.y = c.y0 + c.y;
      c.ag.rotation.z = Math.PI * 0.75 - Math.min(4, c.pr) / 4 * Math.PI * 1.5;
      c.fl.forEach((o, i) => { const s = c.f * (0.8 + 0.35 * Math.sin(t * 17 + i * 2)); o.visible = c.f > 0.04; o.scale.set(0.7 + c.f * 0.5, Math.max(0.01, s * 1.1), 0.7 + c.f * 0.5); o.position.y = 0.5 + 0.38 * s; });
      c.hielo.visible = r.T < 300; c.hielo.scale.setScalar(Math.max(0.01, Math.min(1, (300 - r.T) / 75)));
      const vel = Math.sqrt(r.T / 300), h = c.y - 0.1, lim = 1.44, u = (r.T - 150) / 300;
      c.mez.copy(c.fria).lerp(c.cal, u);
      const choque = q => { c.dp[c.di] = [q.x, c.y0 + q.y, q.z]; c.dv[c.di] = 1; c.di = (c.di + 1) % 18; };
      c.q.forEach((q, i) => {
        q.x += q.a * vel * dt; q.y += q.b * vel * dt; q.z += q.c * vel * dt;
        const rr = Math.hypot(q.x, q.z);
        if (rr > lim) { const nx = q.x / rr, nz = q.z / rr, d = q.a * nx + q.c * nz; if (d > 0) { q.a -= 2 * d * nx; q.c -= 2 * d * nz; choque(q); } q.x = nx * lim; q.z = nz * lim; }
        if (q.y > h) { q.y = h; if (q.b > 0) { q.b = -q.b; choque(q); } } else if (q.y < 0.14) { q.y = 0.14; if (q.b < 0) q.b = -q.b; }
        c.p.pon(i, q.x, c.y0 + q.y, q.z); c.p.color(i, c.mez);
      });
      c.p.lista(); c.dv.forEach((d, i) => { c.dv[i] = Math.max(0, d - dt * 5); c.d.pon(i, ...c.dp[i], c.dv[i]); }); c.d.lista();
    },
    grafs(v, r) {
      if (v.modo === 0) return [{ x: { n: 'Volumen (L)', de: 0, a: 18, paso: 3 }, y: { n: 'Presión (atm)', de: 0, a: 4, paso: 1 },
        curvas: [{ p: INM.curva(V => v.T / (25 * V), 3, 18), c: 'a' }, { p: [[0, r.P], [r.V, r.P], [r.V, 0]], c: 'c', cls: 'fan' }], asas: [{ k: 'V', en: [r.V, r.P], c: 'a', de: x => x }] }];
      const m = v.modo === 1, y = T => (m ? T / 25 : T / (25 * v.V)), top = m ? 18 : 1.5;
      return [{ x: { n: 'Temperatura (K)', de: 0, a: 450, paso: 75 }, y: { n: m ? 'Volumen (L)' : 'Presión (atm)', de: 0, a: top, paso: m ? 3 : 0.5 },
        curvas: [{ p: [[0, 0], [150, y(150)]], c: 'a', cls: 'fan' }, { p: [[150, y(150)], [450, y(450)]], c: m ? 'c' : 'a' }], asas: [{ k: 'T', en: [r.T, y(r.T)], c: m ? 'c' : 'a', de: x => x }] }];
    },
  };

  // ---- 100 g de hielo a −40 °C: energía dada contra temperatura, con los calores de verdad (en kJ).
  const E1 = 8.4, E2 = E1 + 33.4, E3 = E2 + 41.8, E4 = E3 + 226;
  const tempE = E => (E < E1 ? -40 + E / E1 * 40 : E <= E2 ? 0 : E < E3 ? (E - E2) / 41.8 * 100 : E <= E4 ? 100 : 100 + (E - E4) / 0.2);
  G.hielo = {
    titulo: 'Un vaso con hielo sobre el mechero', v: { E: 0 }, mandos: { E: { n: 'Energía que recibe', u: 'kJ', min: 0, max: 320, paso: 4, c: 'a' } },
    calc: v => ({ T: tempE(v.E), fm: xpClamp((v.E - E1) / 33.4, 0, 1), fv: xpClamp((v.E - E3) / 226, 0, 1) }),
    lee: (v, r) => `$${N(v.E, 0)}\\ \\text{kJ} \\to ${N(r.T, 0).replace('−', '-')}\\ °\\text{C}$`,
    dice: (v, r) => (r.fv >= 1 ? 'Todo es vapor: ahora sí la temperatura vuelve a subir.' : r.fv > 0 ? 'Hierve. La energía separa las partículas: el termómetro no se mueve.' : r.fm >= 1 ? 'Todo es agua líquida: la energía la calienta.' : r.fm > 0 ? 'Se derrite. La energía suelta las partículas: el termómetro no se mueve.' : 'Hielo: las partículas vibran en su puesto, cada vez más.'),
    datos: (v, r) => [{ n: 'Temperatura', x: `${N(r.T, 0)} °C`, c: 'd' }, { n: 'Derretido', x: `${N(r.fm * 100, 0)} %`, c: 'b' }, { n: 'Hecho vapor', x: `${N(r.fv * 100, 0)} %`, c: 'c' }],
    aspecto: 1.05, camara: { en: [0, 4.6, 11.6], mira: [0.7, 2.9, 0] },
    monta(T, K) {
      K.mesa(8, 5); const c = { y0: 1.35, fl: [] };
      K.torno([[0, 0], [1.85, 0], [1.95, 0.1], [1.95, 3.3], [2.05, 3.42], [1.88, 3.4], [1.84, 0.14], [0, 0.12]], { c: 'b1', opac: 0.16, en: [0, c.y0 - 0.12, 0], sombra: false });
      T.cilindro({ r: 2.05, h: 0.1, c: 'gris', metal: 0.6, en: [0, c.y0 - 0.18, 0] });
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; K.varilla([1.8 * Math.cos(a), c.y0 - 0.2, 1.8 * Math.sin(a)], [2.2 * Math.cos(a), 0, 2.2 * Math.sin(a)], 0.06, { metal: 0.6 }); }
      T.cilindro({ r: 0.55, h: 0.22, c: 'n', metal: 0.5, en: [0, 0.11, 0] }); T.cilindro({ r: 0.17, h: 0.3, c: 'gris', metal: 0.6, en: [0, 0.35, 0] });
      for (let k = 0; k < 9; k++) { const a = k * 0.78, q = k ? 0.22 : 0; c.fl.push(T.cono({ r: 0.14, h: 0.7, c: k % 2 ? 'b' : 'a1', brillo: true, opac: 0.62, en: [q * Math.cos(a), 0.8, q * Math.sin(a)], sombra: false })); }
      // el agua líquida y el termómetro
      c.agua = T.cilindro({ r: 1.82, h: 1, c: 'b', opac: 0.24, sombra: false, en: [0, 2, 0] });
      const tx = 3, ty = 1.1; T.cilindro({ r: 0.2, h: 4.1, c: 'b1', opac: 0.2, en: [tx, ty + 2.1, 0], sombra: false }); T.esfera({ r: 0.32, c: 'd', brillo: true, en: [tx, ty, 0] });
      c.col = T.cilindro({ r: 0.1, h: 1, c: 'd', brillo: true, en: [tx, ty, 0] }); c.ty = ty;
      for (const g of [-40, 0, 100]) { const y = ty + 0.5 + (g + 40) / 180 * 3.4; T.caja({ t: [0.34, 0.03, 0.03], c: 'gris', en: [tx + 0.33, y, 0.1] }); T.etiqueta(`${N(g)} °C`, { en: [tx + 0.95, y, 0.1], cls: 'num' }); }
      K.varilla([tx, 0, 0], [tx, ty - 0.2, 0], 0.07, { metal: 0.6 });
      c.o = K.nube(100, { r: 0.17, c: 'a' }); c.h = K.nube(200, { r: 0.095, c: 'blanco' });
      const ord = Array.from({ length: 100 }, (_, k) => k).sort((a, b) => az(a, 9) - az(b, 9)), pu = []; ord.forEach((k, i) => { pu[k] = i; }); c.pu = pu; c.x = Array.from({ length: 100 }, () => null); c.E = null; c.T = -40; c.fm = 0; c.fv = 0;
      return c;
    },
    cuadro(c, v, r, t, dt) {
      const s = 1 - Math.exp(-dt * 5); c.T += (Math.min(140, r.T) - c.T) * s; c.fm += (r.fm - c.fm) * s; c.fv += (r.fv - c.fv) * s;
      c.fl.forEach((o, i) => { const f = 0.85 + 0.3 * Math.sin(t * 17 + i * 2); o.scale.y = f; o.position.y = 0.5 + 0.35 * f; });
      const alto = Math.max(0.01, 0.5 + (c.T + 40) / 180 * 3.4); c.col.scale.y = alto; c.col.position.y = c.ty + alto / 2;
      const liq = Math.max(0, c.fm - c.fv), ha = 1.55 * liq; c.agua.visible = liq > 0.03; c.agua.scale.y = Math.max(0.01, ha); c.agua.position.y = c.y0 + 0.05 + ha / 2;
      const ag = 0.025 + (Math.min(0, c.T) + 40) / 40 * 0.045;
      for (let k = 0; k < 100; k++) {
        const i = k % 5, j = Math.floor(k / 5) % 5, l = Math.floor(k / 25), pu = c.pu[k] / 100, m = xpClamp((c.fm - pu * 0.92) * 12, 0, 1), g = xpClamp((c.fv - pu * 0.94) * 14, 0, 1);
        // sólido: en su puesto; líquido: juntas pero resbalando; gas: sueltas, suben y se van
        let x = (i - 2) * 0.46 + ag * Math.sin(t * 23 + k), y = 0.28 + l * 0.46 + ag * Math.sin(t * 27 + k * 2), z = (j - 2) * 0.46 + ag * Math.sin(t * 25 + k * 3);
        if (m > 0) { const a = az(k, 1) * 6.28 + t * (0.25 + 0.3 * az(k, 2)), q = 1.62 * Math.sqrt(az(k, 3)), lx = q * Math.cos(a), lz = q * Math.sin(a), ly = 0.2 + Math.max(0.05, ha - 0.25) * zig(az(k, 4) + t * 0.09 * (0.5 + az(k, 5))); x += (lx - x) * m; y += (ly - y) * m; z += (lz - z) * m; }
        if (g > 0) { const u = (t * (0.22 + 0.16 * az(k, 6)) + az(k, 7)) % 1, a = az(k, 8) * 6.28 + u * 3, q = 0.5 + u * 1.3; x += (q * Math.cos(a) - x) * g; y += (ha + 0.3 + u * (4.6 - ha) - y) * g; z += (q * Math.sin(a) - z) * g; }
        y += c.y0; const w = t * (0.4 + 2.4 * m) + k * 1.7, e = g > 0 ? 1 - 0.75 * Math.max(0, (y - 4.8) / 1.4) : 1;
        c.o.pon(k, x, y, z, e);
        for (const b of [0, 1]) { const an = w + b * 1.82; c.h.pon(k * 2 + b, x + 0.17 * Math.cos(an), y + 0.17 * Math.sin(an), z + 0.09 * Math.sin(w * 0.7), e); }
      }
      c.o.lista(); c.h.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Energía (kJ)', de: 0, a: 320, paso: 80 }, y: { n: 'Temperatura (°C)', de: -40, a: 160, paso: 40 },
      curvas: [{ p: [[0, -40], [E1, 0], [E2, 0], [E3, 100], [E4, 100], [320, tempE(320)]], c: 'gris', cls: 'fan' }, { p: [[0, -40], [E1, 0], [E2, 0], [E3, 100], [E4, 100], [320, tempE(320)]].filter(q => q[0] < v.E).concat([[v.E, r.T]]), c: 'd' }],
      asas: [{ k: 'E', en: [v.E, r.T], c: 'd', de: x => x }] }],
  };

  // ---- CO + NO₂ → CO₂ + NO: un choque sirve si lleva energía y llega bien orientado (barrera simplificada, de 0 a 10).
  G.choque = {
    titulo: 'Dos moléculas que chocan', v: { E: 4, giro: 90 }, dura: 3.6,
    mandos: { E: { n: 'Energía del choque', min: 1, max: 10, paso: 1, c: 'a' }, giro: { n: 'Giro de la molécula CO', u: '°', min: 0, max: 180, paso: 15, c: 'c' } },
    calc: v => { const fuerza = v.E >= 6, cara = v.giro <= 30; return { fuerza, cara, sirve: fuerza && cara }; },
    lee: (v, r) => (r.sirve ? '$CO + NO_2 \\to CO_2 + NO$' : '$CO + NO_2 \\to CO + NO_2$'),
    dice: (v, r) => (r.sirve ? 'Energía suficiente y el carbono de frente: el oxígeno cambia de dueño. Hay sustancias nuevas con los mismos átomos.' : r.cara ? 'Va bien orientada, pero sin energía no pasa la barrera: rebota igual que llegó.' : r.fuerza ? 'Energía hay, pero no choca el carbono con el oxígeno: rebotan enteras.' : 'Ni energía ni orientación: rebotan. No hubo reacción.'),
    datos: (v, r) => [{ n: 'Antes', x: '1 C, 1 N, 3 O', c: 'a' }, { n: 'Después', x: '1 C, 1 N, 3 O', c: 'c' }, { n: 'Reacción', x: r.sirve ? 'sí' : 'no', c: 'd' }],
    aspecto: 1.5, camara: { en: [0, 2.2, 9.6], mira: [0, 0.2, 0] }, orbita: { phMax: 2.4 },
    monta(T, K) {
      const c = {}, at = (l, r, col) => { const o = T.esfera({ r, c: col, rugoso: 0.22 }); c['e' + l] = T.etiqueta(l[0], { obj: o, cls: 'signo' }); return o; };
      c.C = at('C', 0.62, 'n1'); c.O1 = at('O1', 0.55, 'b'); c.N = at('N', 0.62, 'a'); c.O2 = at('O2', 0.55, 'b'); c.O3 = at('O3', 0.55, 'b');
      c.lz = Array.from({ length: 4 }, () => T.cilindro({ r: 0.13, h: 1, c: 'gris', metal: 0.5 }));
      c.halo = K.halo('b', 0.01, [0, 0, 0]); c.luz = K.luz('b', [0, 0, 2]); c.son = false; c.polvo = K.nube(50, { r: 0.035, c: 'b', sombra: false, opac: 0.6 });
      for (let k = 0; k < 50; k++) c.polvo.pon(k, (az(k, 1) - 0.5) * 14, (az(k, 2) - 0.5) * 8, -2 - az(k, 3) * 4); c.polvo.lista();
      c.une = (o, a, b, ver) => { o.visible = ver; const A = a.position, d = b.position.clone().sub(A); o.position.copy(A).addScaledVector(d, 0.5); o.scale.y = d.length(); o.quaternion.setFromUnitVectors(new T.THREE.Vector3(0, 1, 0), d.normalize()); };
      return c;
    },
    cuadro(c, v, r, t) {
      const t0 = 1.5, L = 1.12, vel = 0.55 + v.E * 0.17, a = v.giro * Math.PI / 180;
      // d: qué tan lejos están del punto de choque (C a la izquierda, O₂ a la derecha)
      const antes = t < t0, d = antes ? (t0 - t) * vel * 1.7 : (t - t0) * vel * (r.sirve ? 1.1 : 1.3), gira = antes ? 0 : (t - t0) * (r.sirve ? 0.35 : 0.9);
      const cx = -0.62 - d, th = a + (r.sirve ? 0 : gira);   // centro de CO: la mitad del enlace
      const ch = 0.5 * L, mx = cx - ch;
      c.C.position.set(mx + ch * Math.cos(th), ch * Math.sin(th), 0); c.O1.position.set(mx - ch * Math.cos(th), -ch * Math.sin(th), 0);
      const nx = 0.62 + L * 0.8 + d, g = r.sirve && !antes ? -gira : gira * 0.6;
      const pos = (o, x, y) => { const X = x * Math.cos(g) - y * Math.sin(g), Y = x * Math.sin(g) + y * Math.cos(g); o.position.set(nx + X, Y, 0); };
      pos(c.N, 0, 0); pos(c.O2, -L * 0.92, antes ? 0 : 0); pos(c.O3, L * 0.62, L * 0.86);
      if (r.sirve && !antes) { const k = Math.min(1, (t - t0) * 4), C = c.C.position; c.O2.position.lerpVectors(c.O2.position.clone(), C.clone().add({ x: L * Math.cos(th), y: L * Math.sin(th), z: 0 }), k); }
      c.une(c.lz[0], c.C, c.O1, true); c.une(c.lz[1], c.N, c.O3, true); c.une(c.lz[2], c.N, c.O2, !(r.sirve && !antes)); c.une(c.lz[3], c.C, c.O2, r.sirve && !antes);
      const f = Math.exp(-(((t - t0) / 0.16) ** 2)) * (r.sirve ? 1 : 0.35); c.halo.scale.setScalar(0.01 + f * 7); c.luz.intensity = f * 60;
      if (t < t0) c.son = false; else if (!c.son && t < t0 + 0.3) { c.son = true; r.sirve ? XS.merge?.() : XS.pop?.(); }
    },
    grafs(v, r) {
      const y = x => (x < 0.5 ? 1 + 5 * Math.sin(Math.PI * x) ** 2 : -1 + 7 * Math.sin(Math.PI * x) ** 2);
      return [{ x: { n: 'Avance de la reacción', de: 0, a: 1, paso: 0.5 }, y: { n: 'Energía', de: -2, a: 10, paso: 2 }, marcas: [{ y: v.E, t: 'la que lleva el choque' }], curvas: [{ p: INM.curva(y, 0, 1, 80), c: 'a', n: 'barrera: 6', en: [0.5, 6.2], lado: 'middle' }],
        punto(_, q, t) { let u = Math.min(1, t / 3); const tope = r.sirve ? 1 : r.fuerza ? 0.36 : Math.asin(Math.sqrt(Math.min(1, Math.max(0, v.E - 1) / 5))) / Math.PI; if (!r.sirve) u = tope * (1 - Math.abs(1 - 2 * u)); return [u, y(u), 'd']; } }];
    },
  };

  // ---- 2 H₂ + O₂ → 2 H₂O: cuánta agua sale y qué sobra.
  G.limite = {
    titulo: 'Una cámara con hidrógeno y oxígeno', v: { H: 4, O: 4 }, dura: 4.2, mandos: { H: { n: 'Moléculas de H₂', min: 2, max: 10, paso: 2, c: 'c' }, O: { n: 'Moléculas de O₂', min: 1, max: 6, paso: 1, c: 'b' } },
    calc: v => { const agua = Math.min(v.H, 2 * v.O); return { agua, sH: v.H - agua, sO: v.O - agua / 2 }; },   // el H₂ va de dos en dos: así ninguna queda sin pareja
    lee: (v, r) => `$${v.H}\\,H_2 + ${v.O}\\,O_2 \\to ${r.agua}\\,H_2O$`,
    dice: (v, r) => (!r.sH && !r.sO ? 'Nada sobra: están en la proporción de la receta, dos de H₂ por una de O₂.' : v.H < 2 * v.O ? `El H₂ se acaba primero: limita. ${r.sO === 1 ? 'Sobra 1 molécula' : `Sobran ${r.sO} moléculas`} de O₂.` : `El O₂ se acaba primero: limita. ${r.sH === 1 ? 'Sobra 1 molécula' : `Sobran ${r.sH} moléculas`} de H₂.`),
    datos: (v, r) => [{ n: 'Agua', x: String(r.agua), c: 'a' }, { n: 'Sobra H₂', x: String(r.sH), c: 'c' }, { n: 'Sobra O₂', x: String(r.sO), c: 'b' }],
    aspecto: 1.4, camara: { en: [2.5, 4, 10.2], mira: [0, 2.1, 0] },
    monta(T, K) {
      K.mesa(9, 5.5); T.caja({ t: [7, 4.2, 3.4], c: 'b1', opac: 0.13, en: [0, 2.15, 0], redondo: 0.08, sombra: false }); T.caja({ t: [7.2, 0.12, 3.6], c: 'gris', metal: 0.6, en: [0, 0.06, 0] });
      for (const s of [-1, 1]) K.varilla([s * 3.9, 2.2, 0], [s * 0.35, 2.2, 0], 0.05, { metal: 0.7 });
      return { h: K.nube(20, { r: 0.17, c: 'c1' }), o: K.nube(12, { r: 0.28, c: 'b' }), halo: K.halo('b', 0.01, [0, 2.2, 0]), luz: K.luz('b', [0, 2.2, 1.5]), son: false };
    },
    cuadro(c, v, r, t) {
      const caja = (k, s, q) => [(zig(az(k, s) + q * 0.06 * (0.6 + az(k, s + 1))) - 0.5) * 5.8, 0.6 + zig(az(k, s + 2) + q * 0.07) * 3.1, (zig(az(k, s + 3) + q * 0.05) - 0.5) * 2.4];
      const m = xpClamp((t - 1.3) / 1.2, 0, 1), e = m * m * (3 - 2 * m), q = t + performance.now() / 4000, mez = (a, b) => a.map((x, i) => x + (b[i] - x) * e), f = Math.exp(-(((t - 1.35) / 0.18) ** 2));
      c.halo.scale.setScalar(0.01 + f * 9); c.luz.intensity = f * 90; if (t < 1.3) c.son = false; else if (!c.son && t < 1.7) { c.son = true; XS.merge?.(); }
      const parH = i => { const p = caja(i, 1, q), a = q * 1.2 + i; return b => [p[0] + (b ? 1 : -1) * 0.14 * Math.cos(a), p[1] + (b ? 1 : -1) * 0.14 * Math.sin(a), p[2]]; };
      const agua = j => { const p = caja(j + 40, 11, q); return { p, a: q + j }; };
      for (let i = 0; i < 10; i++) for (const b of [0, 1]) { if (i >= v.H) { c.h.pon(i * 2 + b, 0, -99, 0, 0); continue; } let p = parH(i)(b); if (i < r.agua) { const w = agua(i), an = w.a + b * 1.82; p = mez(p, [w.p[0] + 0.3 * Math.cos(an), w.p[1] + 0.3 * Math.sin(an), w.p[2]]); } c.h.pon(i * 2 + b, ...p); }
      for (let i = 0; i < 6; i++) for (const b of [0, 1]) { const k = i * 2 + b; if (i >= v.O) { c.o.pon(k, 0, -99, 0, 0); continue; } const w = caja(i + 20, 5, q), an = q + i; let p = [w[0] + (b ? 1 : -1) * 0.24 * Math.cos(an), w[1] + (b ? 1 : -1) * 0.24 * Math.sin(an), w[2]]; if (k < r.agua) p = mez(p, agua(k).p); c.o.pon(k, ...p); }
      c.h.lista(); c.o.lista();
    },
    grafs: (v, r) => [{ x: { n: 'H₂ que se pone', de: 0, a: 10, paso: 2 }, y: { n: 'Agua que sale', de: 0, a: 10, paso: 2 }, curvas: [{ p: [[0, 0], [10, 10]], c: 'c', cls: 'fan' }, { p: [[0, 0], [Math.min(10, 2 * v.O), Math.min(10, 2 * v.O)], [10, Math.min(10, 2 * v.O)]], c: 'a', n: 2 * v.O < 9 ? 'tope que pone el O₂' : '' }], asas: [{ k: 'H', en: [v.H, r.agua], c: 'c', de: x => x }] }],
  };

  // ---- Montaña rusa de 500 kg, sin roce (g = 10): potencial = 5 kJ por metro de altura.
  const NUDOS = [[0, 0], [6, 1], [11, 6], [16, 1], [20, 3]];
  const pista = h0 => x => { const K = NUDOS.map((n, i) => (i ? n : [0, h0])); for (let i = 1; i < K.length; i++) if (x <= K[i][0]) { const [a, p] = K[i - 1], [b, q] = K[i]; return p + (q - p) * (1 - Math.cos(Math.PI * (x - a) / (b - a))) / 2; } return 3; };
  const viajes = {};
  // Posición en cada instante: baja con la rapidez que da la energía (½v² = g(h₀ − y)); si no alcanza, se devuelve.
  function viaje(h0) {
    if (viajes[h0]) return viajes[h0];
    const y = pista(h0), xs = [0.25]; let x = 0.25, dir = 1;
    for (let i = 0; i < 1800; i++) { const p = (y(x + 0.01) - y(x - 0.01)) / 0.02, u = 2 * 10 * (h0 - y(x)); if (u < 0.05) dir = p > 0 ? -1 : 1; x += dir * Math.sqrt(Math.max(0.3, u)) / Math.hypot(1, p) * 0.005; if (x >= 20) { xs.push(20); break; } if (x < 0.2) { x = 0.2; dir = 1; } xs.push(x); }
    return viajes[h0] = xs;
  }
  G.pista = {
    titulo: 'Una montaña rusa', v: { h: 9 }, mandos: { h: { n: 'Altura de salida', u: 'm', min: 3, max: 10, paso: 0.5, c: 'a' } }, dura: 9,
    calc: v => ({ E: 5 * v.h, pasa: v.h > 6 }),
    lee: (v, r) => `$m \\cdot g \\cdot h = 500 \\cdot 10 \\cdot ${N(v.h)} = ${N(r.E * 1000, 0).replace(' ', '\\,')}\\ \\text{J}$`,
    dice: (v, r) => (r.pasa ? `Pasa la loma de 6 m y arriba todavía le quedan ${N(r.E - 30)} kJ de movimiento.` : v.h === 6 ? 'Con 30 kJ apenas llega arriba, sin nada de movimiento: no alcanza a pasar.' : `Se devuelve: con ${N(r.E)} kJ no paga los 30 kJ que cuesta subir a 6 m.`),
    datos(v, r, t) { const xs = viaje(v.h), y = pista(v.h)(xs[Math.min(xs.length - 1, Math.floor(t / 0.005))]); return [{ n: 'Potencial', x: `${N(5 * y)} kJ`, c: 'a' }, { n: 'Cinética', x: `${N(Math.max(0, r.E - 5 * y))} kJ`, c: 'd' }, { n: 'Suma', x: `${N(r.E)} kJ`, c: 'c' }]; },
    aspecto: 1.85, camara: { en: [1.5, 4.6, 12.5], mira: [0, 1.9, 0] },
    monta(T, K) {
      K.mesa(13, 4.5); const c = { via: null, T, K };
      c.carro = T.grupo(); T.caja({ t: [0.85, 0.34, 0.6], c: 'a', en: [0, 0.4, 0], dentro: c.carro, redondo: 0.35, rugoso: 0.2 }); T.caja({ t: [0.12, 0.42, 0.55], c: 'a1', en: [-0.3, 0.66, 0], dentro: c.carro });
      for (const x of [-0.05, 0.22]) for (const z of [-0.14, 0.14]) { T.esfera({ r: 0.1, c: 'd', en: [x, 0.78, z], dentro: c.carro }); T.cilindro({ r: 0.09, h: 0.24, c: 'b', en: [x, 0.62, z], dentro: c.carro }); }
      for (const x of [-0.26, 0.26]) for (const z of [-0.3, 0.3]) T.cilindro({ r: 0.13, h: 0.08, c: 'gris', metal: 0.6, rot: [Math.PI / 2, 0, 0], en: [x, 0.18, z], dentro: c.carro });
      c.bE = T.caja({ t: [0.35, 1, 0.35], c: 'a', en: [5.6, 0, 1.5], redondo: 0.05 }); c.bC = T.caja({ t: [0.35, 1, 0.35], c: 'd', en: [5.6, 0, 1.5], redondo: 0.05 });
      T.etiqueta('6 m', { en: [0.55, 3.2, 0], cls: 'num' }); return c;
    },
    cambia(c, v) {
      const { T, K } = c; if (c.via) T.quita(c.via); const g = c.via = T.grupo(), y = pista(v.h), P = (x, z) => [x * 0.55 - 5.5, 0.12 + y(x) * 0.44, z], pts = z => Array.from({ length: 61 }, (_, i) => P(i / 3, z));
      T.tubo(pts(-0.3), { r: 0.055, c: 'gris', metal: 0.8, dentro: g, seg: 160 }); T.tubo(pts(0.3), { r: 0.055, c: 'gris', metal: 0.8, dentro: g, seg: 160 });
      for (let i = 0; i <= 40; i++) K.varilla(P(i / 2, -0.32), P(i / 2, 0.32), 0.03, { c: 'n1', dentro: g });
      for (let i = 0; i <= 10; i++) for (const z of [-0.3, 0.3]) { const p = P(i * 2, z); if (p[1] > 0.6) K.varilla(p, [p[0], 0, z * 1.8], 0.045, { c: 'n1', dentro: g }); }
    },
    cuadro(c, v, r, t) {
      const xs = viaje(v.h), x = xs[Math.min(xs.length - 1, Math.floor(t / 0.005))], y = pista(v.h), m = (y(x + 0.05) - y(x - 0.05)) / 0.1 * 0.8, h = y(x);
      c.carro.position.set(x * 0.55 - 5.5, 0.12 + h * 0.44, 0); c.carro.rotation.z = Math.atan(m);
      const e = Math.max(0.01, h * 0.4), k = Math.max(0.01, (v.h - h) * 0.4); c.bE.scale.y = e; c.bE.position.y = e / 2; c.bC.scale.y = k; c.bC.position.y = e + k / 2;
    },
    grafs(v, r) { const y = pista(v.h), xs = viaje(v.h); return [{ x: { n: 'Avance por la pista (m)', de: 0, a: 20, paso: 4 }, y: { n: 'Energía (kJ)', de: 0, a: 50, paso: 10 }, curvas: [{ p: INM.curva(x => 5 * y(x), 0, 20, 80), c: 'a', cls: 'area' }, { p: INM.curva(x => 5 * y(x), 0, 20, 80), c: 'a' }, { p: [[0, r.E], [20, r.E]], c: 'c', n: 'total' }],
      punto(_, q, t) { const x = xs[Math.min(xs.length - 1, Math.floor(t / 0.005))]; return [[x, 5 * y(x), 'a'], [x, r.E, 'c']]; } }]; },
  };

  // ---- Olas en un estanque de 12 m con un corcho en la mitad.
  const ola = (v, x, t) => v.A * Math.sin(2 * Math.PI * (v.f * t - x / v.L));
  G.ola = {
    titulo: 'Olas que pasan bajo un corcho', v: { A: 0.4, L: 3, f: 0.25 }, mandos: { A: { n: 'Amplitud', u: 'm', min: 0.2, max: 0.8, paso: 0.1, c: 'c' }, L: { n: 'Longitud de onda', u: 'm', min: 2, max: 8, paso: 1, c: 'a' }, f: { n: 'Frecuencia', u: 'Hz', min: 0.25, max: 1, paso: 0.25, c: 'd' } },
    calc: v => ({ T: 1 / v.f, vel: v.L * v.f }),
    lee: (v, r) => `$v = \\lambda \\cdot f = ${v.L} \\cdot ${N(v.f, 2)} = ${N(r.vel, 2)}\\ \\text{m/s}$`,
    dice: (v, r) => `De cresta a cresta hay ${v.L} m. El corcho sube y baja una vez cada ${N(r.T, 2)} s, sin irse con la ola.`,
    datos: (v, r) => [{ n: 'Longitud', x: `${v.L} m`, c: 'a' }, { n: 'Periodo', x: `${N(r.T, 2)} s`, c: 'd' }, { n: 'Rapidez', x: `${N(r.vel, 2)} m/s`, c: 'c' }],
    aspecto: 1.85, camara: { en: [2.5, 4.6, 11.5], mira: [0, -0.1, 0] },
    monta(T, K) {
      const c = { s: K.superficie({ t: [11, 5], n: [110, 10], c: 'b', colores: true, opac: 0.92, rugoso: 0.08, metal: 0.1, sombra: false }) };
      T.caja({ t: [11.3, 1.6, 5.3], c: 'b1', opac: 0.14, en: [0, -0.7, 0], sombra: false }); T.caja({ t: [11.5, 0.15, 5.5], c: 'n', en: [0, -1.55, 0], redondo: 0.3 }); T.piso({ y: -1.65 });
      c.hon = K.col('a3'); c.alt = K.col('b1'); c.m = K.col('b');
      c.co = T.grupo(); T.cilindro({ r: 0.32, h: 0.4, c: 'blanco', dentro: c.co, rugoso: 0.7 }); T.cilindro({ r: 0.33, h: 0.14, c: 'd', dentro: c.co }); K.varilla([0, 0.2, 0], [0, 1.1, 0], 0.03, { dentro: c.co }); T.caja({ t: [0.5, 0.3, 0.03], c: 'd', en: [0.26, 0.95, 0], dentro: c.co });
      K.varilla([0, -1.5, 1.2], [0, 2, 1.2], 0.035, { metal: 0.5 }); c.cr = [0, 1].map(() => T.cono({ r: 0.16, h: 0.35, c: 'a', brillo: true, rot: [Math.PI, 0, 0], sombra: false })); c.sep = T.caja({ t: [1, 0.05, 0.05], c: 'a', brillo: true, sombra: false }); return c;
    },
    cuadro(c, v, r, t) {
      const Y = x => ola(v, x / 11 * 12 + 6, t), tmp = c.m;
      c.s.userData.pinta(x => Y(x), (x, y) => tmp.copy(c.hon).lerp(c.alt, (y / v.A + 1) / 2));
      const m = (Y(0.1) - Y(-0.1)) / 0.2; c.co.position.set(0, Y(0) + 0.1, 1.2); c.co.rotation.z = Math.atan(m) * 0.7;
      // dos crestas seguidas, para medir la longitud de onda
      let x0 = (((v.f * t - 0.25) * v.L) % v.L + v.L) % v.L; if (x0 + v.L > 12) x0 -= v.L; const a = x0 / 12 * 11 - 5.5, b = (x0 + v.L) / 12 * 11 - 5.5, ve = a > -5.5 && b < 5.5; c.cr.forEach((o, i) => { o.visible = ve; o.position.set(i ? b : a, v.A + 0.35, 2.3); }); c.sep.visible = ve; c.sep.scale.x = b - a; c.sep.position.set((a + b) / 2, v.A + 0.6, 2.3);
    },
    grafs: v => [{ x: { n: 'Posición (m), en este instante', de: 0, a: 12, paso: 2 }, y: { n: 'Altura (m)', de: -0.8, a: 0.8, paso: 0.4 }, curvas: [], viva: (w, r, t) => [{ p: INM.curva(x => ola(w, x, t), 0, 12, 90), c: 'a' }], punto: (w, r, t) => [6, ola(w, 6, t), 'd'] },
      { x: { n: 'Tiempo (s), solo el corcho', de: 0, a: 8, paso: 2 }, y: { n: 'Altura (m)', de: -0.8, a: 0.8, paso: 0.4 }, curvas: [], viva: (w, r, t) => { const b = Math.floor(t / 8) * 8; return [{ p: INM.curva(x => ola(w, 6, b + x), 0, Math.max(0.05, t % 8), 90), c: 'd' }]; }, punto: (w, r, t) => [t % 8, ola(w, 6, t), 'd'] }],
  };

  // ---- Un circuito con electrones que se ven: I = V / R.
  G.ohm = {
    titulo: 'Un circuito con pila, resistencia y bombillo', v: { V: 3, R: 4 }, mandos: { V: { n: 'Voltaje de la pila', u: 'V', min: 1, max: 12, paso: 1, c: 'a' }, R: { n: 'Resistencia', u: 'Ω', min: 2, max: 12, paso: 1, c: 'c' } },
    calc: v => ({ I: v.V / v.R }), lee: (v, r) => `$I = V \\div R = ${v.V} \\div ${v.R} = ${N(r.I, 2)}\\ \\text{A}$`,
    dice: (v, r) => (r.I >= 3 ? 'Mucha corriente: los electrones corren y el bombillo brilla fuerte.' : r.I >= 1 ? 'Más empuje sube la corriente; más resistencia la baja.' : 'Poca corriente: el bombillo apenas alumbra.'),
    datos: (v, r) => [{ n: 'Voltaje', x: `${v.V} V`, c: 'a' }, { n: 'Resistencia', x: `${v.R} Ω`, c: 'c' }, { n: 'Corriente', x: `${N(r.I, 2)} A`, c: 'd' }],
    aspecto: 1.75, camara: { en: [0.5, 6.3, 9.4], mira: [0, 0.6, 0] },
    monta(T, K) {
      K.mesa(10.5, 6.5); const c = { u: 0, I: 0, T, K, cv: new T.THREE.CatmullRomCurve3([[-3.8, 1.9], [-3.8, -1.6], [-3.5, -1.9], [3.5, -1.9], [3.8, -1.6], [3.8, 1.6], [3.5, 1.9], [-3.5, 1.9]].map(p => new T.THREE.Vector3(p[0], 0.45, p[1])), true, 'catmullrom', 0.05) };
      T.pon(new T.THREE.Mesh(new T.THREE.TubeGeometry(c.cv, 240, 0.13, 12, true), T.mat('b1', { opac: 0.3 })), { sombra: false });
      // pila al frente, resistencia al fondo, bombillo a la derecha
      T.cilindro({ r: 0.55, h: 2.1, c: 'n1', rot: [0, 0, Math.PI / 2], en: [-0.35, 0.6, 1.9], metal: 0.4 }); T.cilindro({ r: 0.56, h: 0.75, c: 'a', rot: [0, 0, Math.PI / 2], en: [1, 0.6, 1.9] }); T.cilindro({ r: 0.2, h: 0.25, c: 'gris', metal: 0.8, rot: [0, 0, Math.PI / 2], en: [1.5, 0.6, 1.9] });
      T.etiqueta('+', { en: [1, 0.6, 2.5], cls: 'signo' }); T.etiqueta('−', { en: [-1, 0.6, 2.5], cls: 'signo' });
      c.res = T.grupo({ en: [0, 0.45, -1.9] }); K.torno([[0, -1.1], [0.4, -1.05], [0.46, -0.8], [0.34, -0.6], [0.34, 0.6], [0.46, 0.8], [0.4, 1.05], [0, 1.1]], { c: 'c1', rot: [0, 0, Math.PI / 2], dentro: c.res }); c.an = [-0.45, -0.15, 0.15, 0.45].map(x => T.cilindro({ r: 0.36, h: 0.12, c: 'n', rot: [0, 0, Math.PI / 2], en: [x, 0, 0], dentro: c.res }));
      const bo = [3.8, 0.45, 0]; T.cilindro({ r: 0.34, h: 0.5, c: 'gris', metal: 0.8, en: [bo[0], 0.7, 0] }); K.torno([[0.3, 0], [0.34, 0.2], [0.72, 0.75], [0.74, 1.05], [0.5, 1.45], [0, 1.6]], { c: 'blanco', opac: 0.2, en: [bo[0], 0.92, 0], sombra: false });
      c.fil = T.toro({ r: 0.2, grosor: 0.035, c: 'd', brillo: true, en: [bo[0], 1.75, 0] }); K.varilla([bo[0] - 0.16, 0.95, 0], [bo[0] - 0.18, 1.7, 0], 0.02); K.varilla([bo[0] + 0.16, 0.95, 0], [bo[0] + 0.18, 1.7, 0], 0.02);
      c.halo = K.halo('d1', 0.1, [bo[0], 1.75, 0]); c.luz = K.luz('d1', [bo[0], 1.9, 0.3]); c.e = K.nube(44, { r: 0.1, c: 'b', brillo: true, sombra: false }); return c;
    },
    cuadro(c, v, r, t, dt) {
      c.I += (r.I - c.I) * (1 - Math.exp(-dt * 6)); c.u += dt * c.I * 0.028;   // por el cable, los electrones van del − al +
      for (let k = 0; k < 44; k++) { const p = c.cv.getPointAt((((k / 44 + c.u) % 1) + 1) % 1); c.e.pon(k, p.x, p.y, p.z); } c.e.lista();
      const b = Math.min(1, c.I / 4); c.halo.scale.setScalar(0.4 + 5 * Math.sqrt(b)); c.halo.material.opacity = 0.15 + 0.85 * b; c.luz.intensity = 45 * b; c.fil.material && (c.fil.material.emissiveIntensity = 0.3 + 3 * b);
      const g = 0.75 + v.R / 12 * 0.55; c.res.scale.set(1, g, g);
    },
    grafs: (v, r) => [{ x: { n: 'Voltaje (V)', de: 0, a: 12, paso: 2 }, y: { n: 'Corriente (A)', de: 0, a: 6, paso: 1 }, curvas: [{ p: [[0, 0], [12, 12 / v.R]], c: 'c', n: `con ${v.R} Ω` }, { p: [[0, r.I], [v.V, r.I], [v.V, 0]], c: 'a', cls: 'fan' }], asas: [{ k: 'V', en: [v.V, r.I], c: 'd', de: x => x }] }],
  };

  // ---- Una pluma y una bola de acero en un tubo de 5 m del que se saca el aire. Se ve a la mitad de la rapidez.
  const LENTO = 0.4, plumaV = (a, t) => (a ? 10 / (4 * a) * (1 - Math.exp(-4 * a * t)) : 10 * t), plumaX = (a, t) => { if (!a) return 5 * t * t; const k = 4 * a; return 10 / k * (t - (1 - Math.exp(-k * t)) / k); };
  const llega = a => { let t = 1; while (plumaX(a, t) < 5) t += 0.005; return t; };
  G.tubo = {
    titulo: 'Un tubo con una pluma y una bola de acero', v: { aire: 100 }, mandos: { aire: { n: 'Aire dentro del tubo', u: '%', min: 0, max: 100, paso: 10, c: 'b' } }, dura: 2.6 / LENTO,
    calc: v => ({ tp: llega(v.aire / 100) }),
    lee: (v, r) => `$\\text{bola: } 1\\ \\text{s} \\qquad \\text{pluma: } ${N(r.tp, 2)}\\ \\text{s}$`,
    dice: v => (v.aire === 0 ? 'Sin aire nada frena a la pluma: caen juntas, con 10 m/s más cada segundo.' : v.aire <= 40 ? 'Con menos aire la pluma se demora menos.' : 'El aire empuja a la pluma hacia arriba: pronto deja de ganar rapidez.'),
    datos(v, r, t) { const q = t * LENTO; return [{ n: 'Tiempo', x: `${N(Math.min(q, 2.6), 1)} s`, c: 'a' }, { n: 'Bola', x: `${N(Math.min(1, q) * 10, 0)} m/s`, c: 'c' }, { n: 'Pluma', x: `${N(plumaV(v.aire / 100, Math.min(q, r.tp)), 1)} m/s`, c: 'd' }]; },
    aspecto: 0.85, camara: { en: [0, 3.9, 13.6], mira: [0.5, 3.1, 0] },
    monta(T, K) {
      K.mesa(7, 4.5); const c = {}; T.cilindro({ r: 1.95, h: 0.3, c: 'gris', metal: 0.7, en: [0, 0.15, 0] }); T.cilindro({ r: 1.95, h: 0.3, c: 'gris', metal: 0.7, en: [0, 6.2, 0] }); T.cilindro({ r: 1.8, h: 5.8, c: 'b1', opac: 0.13, en: [0, 3.2, 0], sombra: false });
      for (let k = 0; k <= 5; k++) { T.toro({ r: 1.81, grosor: 0.012, c: 'gris', rot: [Math.PI / 2, 0, 0], en: [0, 5.55 - k, 0], sombra: false }); T.etiqueta(`${k} m`, { en: [2.35, 5.55 - k, 0], cls: 'num' }); }
      c.b = T.esfera({ r: 0.36, c: 'gris', metal: 0.9, en: [-0.75, 5.5, 0] }); c.p = T.grupo(); K.varilla([-0.55, 0, 0], [0.55, 0.1, 0], 0.025, { c: 'd3', dentro: c.p });
      for (let k = 0; k < 13; k++) for (const s of [-1, 1]) { const x = -0.38 + k * 0.07, l = 0.3 * Math.sin((k + 2) / 15 * Math.PI) + 0.06; K.varilla([x, 0.02 + x * 0.06, 0], [x + 0.12, 0.05 + x * 0.06, s * l], 0.028, { c: k % 2 ? 'd' : 'd1', dentro: c.p }); }
      c.rb = K.nube(8, { r: 0.07, c: 'c', sombra: false, opac: 0.7 }); c.rp = K.nube(16, { r: 0.06, c: 'd', sombra: false, opac: 0.7 }); c.a = K.nube(90, { r: 0.045, c: 'b', opac: 0.6, sombra: false }); c.son = 0;
      K.varilla([1.9, 0.6, 0], [2.9, 0.6, 0], 0.09, { metal: 0.6 }); T.caja({ t: [1, 0.8, 0.9], c: 'a', en: [3, 0.4, 0] }); return c;
    },
    cuadro(c, v, r, t) {
      const q = t * LENTO, a = v.aire / 100, xb = Math.min(5, 5 * q * q), xp = Math.min(5, plumaX(a, Math.min(q, r.tp))), w = performance.now() / 1000;
      c.b.position.y = 5.55 - xb; const vuela = xp < 5 && a > 0; c.p.position.set(0.7 + (vuela ? 0.3 * a * Math.sin(q * 5) : 0), 5.55 - xp, 0); c.p.rotation.set(0, 0, vuela ? 0.5 * a * Math.cos(q * 5) : 0);
      for (let k = 0; k < 8; k++) { const s = k * 0.2; s <= Math.min(1, q) ? c.rb.pon(k, -1.35, 5.55 - 5 * s * s, 0) : c.rb.pon(k, 0, -99, 0, 0); } for (let k = 0; k < 16; k++) { const s = k * 0.2; s <= Math.min(r.tp, q) ? c.rp.pon(k, 1.45, 5.55 - plumaX(a, s), 0) : c.rp.pon(k, 0, -99, 0, 0); } c.rb.lista(); c.rp.lista();
      for (let k = 0; k < 90; k++) { const h = az(k, 1) * 6.28 + w * 0.2 * (az(k, 5) - 0.5), ra = 1.65 * Math.sqrt(az(k, 2)); c.a.pon(k, ra * Math.cos(h), 0.5 + 5.4 * zig(az(k, 3) + w * 0.02), ra * Math.sin(h), k < v.aire * 0.9 ? 1 : 0); } c.a.lista();
      const l = (q >= 1) + (q >= r.tp); if (l > c.son) XS.pop?.(); c.son = l;
    },
    grafs(v, r) { const a = v.aire / 100; return [{ x: { n: 'Tiempo (s)', de: 0, a: 2.5, paso: 0.5 }, y: { n: 'Rapidez (m/s)', de: 0, a: 10, paso: 2 }, curvas: [{ p: [[0, 0], [1, 10]], c: 'c', n: 'bola', en: [1, 9.6], lado: 'start' }, { p: INM.curva(t => plumaV(a, t), 0, r.tp), c: 'd', n: a ? 'pluma' : 'y pluma', en: a ? undefined : [1.32, 9.6], lado: a ? 'end' : 'start' }], punto(_, _r, t) { const q = t * LENTO, b = Math.min(1, q), p = Math.min(r.tp, q); return [[b, 10 * b, 'c'], [p, plumaV(a, p), 'd']]; } }]; },
  };

  // ---- Un viaje en carro dibujado por el estudiante: la posición a los 2, 4 y 6 segundos.
  const donde = (v, t) => { const p = [0, v.a, v.b, v.c], i = Math.min(2, Math.floor(t / 2)); return p[i] + (p[i + 1] - p[i]) * Math.min(1, (t - 2 * i) / 2); };
  const pt = (n, c) => ({ n, u: 'm', min: 0, max: 60, paso: 10, c });
  G.viaje = {
    titulo: 'Un carro en una carretera de 60 metros', v: { a: 20, b: 30, c: 50 }, dura: 6, mandos: { a: pt('Posición a los 2 s', 'a'), b: pt('Posición a los 4 s', 'c'), c: pt('Posición a los 6 s', 'd') },
    calc: v => ({ v1: v.a / 2, v2: (v.b - v.a) / 2, v3: (v.c - v.b) / 2 }),
    lee: (v, r) => `$${N(r.v1)}\\ \\text{m/s},\\quad ${N(r.v2).replace('−', '-')}\\ \\text{m/s},\\quad ${N(r.v3).replace('−', '-')}\\ \\text{m/s}$`,
    dice: (v, r) => [r.v1, r.v2, r.v3].map((x, i) => `${['Primero', 'luego', 'al final'][i]} ${x > 0 ? 'avanza' : x < 0 ? 'se devuelve' : 'está quieto'}`).join(', ') + '.',
    datos: (v, r, t) => { const i = Math.min(2, Math.floor(t / 2)); return [{ n: 'Tiempo', x: `${N(t, 1)} s`, c: 'a' }, { n: 'Posición', x: `${N(donde(v, t), 0)} m`, c: 'c' }, { n: 'Velocidad', x: `${N([r.v1, r.v2, r.v3][i], 0)} m/s`, c: 'd' }]; },
    aspecto: 2, camara: { en: [1, 4.4, 11.5], mira: [0, 0.6, 0] },
    monta(T, K) {
      const c = {}; K.mesa(12.5, 6); T.caja({ t: [12.5, 0.06, 2.2], c: 'gris', en: [0, 0.03, 0.4], redondo: 0.02, rugoso: 0.9, propia: 0.02 });
      for (let k = 0; k < 12; k++) T.caja({ t: [0.5, 0.02, 0.07], c: 'blanco', en: [-5.6 + k * 1.02, 0.075, 0.4], sombra: false });
      for (let k = 0; k <= 6; k++) { K.varilla([-5.1 + k * 1.7, 0, 1.75], [-5.1 + k * 1.7, 0.5, 1.75], 0.04, { c: 'blanco' }); T.etiqueta(`${k * 10}`, { en: [-5.1 + k * 1.7, 0.8, 1.75], cls: 'num' }); }
      for (let k = 0; k < 9; k++) { const x = -5.6 + k * 1.4, z = -1.5 - az(k, 1), h = 0.7 + az(k, 2) * 0.7; if (k % 3 === 1) { T.caja({ t: [0.95, h, 0.9], c: k % 2 ? 'b1' : 'a1', en: [x, h / 2, z] }); T.cono({ r: 0.8, h: 0.5, c: 'a3', en: [x, h + 0.24, z], rot: [0, 0.78, 0] }); } else { K.varilla([x, 0, z], [x, 0.6, z], 0.07, { c: 'd3' }); T.esfera({ r: 0.35 + 0.15 * az(k, 3), c: k % 2 ? 'c' : 'c3', en: [x, 0.95, z] }); } }
      c.k = T.grupo({ esc: 0.95 }); T.caja({ t: [1.5, 0.36, 0.76], c: 'a', en: [0, 0.38, 0], dentro: c.k, redondo: 0.35, rugoso: 0.18, metal: 0.1 }); T.caja({ t: [0.85, 0.34, 0.66], c: 'b1', en: [-0.08, 0.68, 0], dentro: c.k, redondo: 0.4, rugoso: 0.08 });
      c.r = []; for (const x of [-0.45, 0.45]) for (const z of [-0.38, 0.38]) { const w = T.grupo({ en: [x, 0.22, z], dentro: c.k }); T.cilindro({ r: 0.21, h: 0.14, c: 'n', rot: [Math.PI / 2, 0, 0], dentro: w, propia: 0.02 }); T.caja({ t: [0.26, 0.05, 0.16], c: 'gris', metal: 0.7, dentro: w }); c.r.push(w); }
      c.m = K.nube(13, { r: 0.08, c: 'd', sombra: false }); return c;
    },
    cuadro(c, v, r, t) { const X = x => -5.1 + x * 0.17, p = donde(v, t), i = Math.min(2, Math.floor(t / 2)), at = [r.v1, r.v2, r.v3][i] < 0 && t < 6; c.k.position.set(X(p), 0.06, 0.4); c.k.rotation.y += ((at ? Math.PI : 0) - c.k.rotation.y) * 0.15; c.r.forEach(w => { w.rotation.z = (at ? 1 : -1) * p * 0.17 / 0.2; }); for (let k = 0; k <= 12; k++) k * 0.5 <= t ? c.m.pon(k, X(donde(v, k * 0.5)), 0.12, 1.3) : c.m.pon(k, 0, -99, 0, 0); c.m.lista(); },
    grafs: v => [{ x: { n: 'Tiempo (s)', de: 0, a: 6, paso: 1 }, y: { n: 'Posición (m)', de: 0, a: 60, paso: 10 }, curvas: [{ p: [[0, 0], [2, v.a], [4, v.b], [6, v.c]], c: 'a' }], asas: [['a', 2, 'a'], ['b', 4, 'c'], ['c', 6, 'd']].map(([k, t, c]) => ({ k, en: [t, v[k]], c, de: (x, y) => y })), punto: (w, r, t) => [t, donde(w, t), 'd'] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  inmSuma('icf-cn-gases-1', {
    Boyle: [inmHaz('gas', 'La temperatura no cambia. Empuja el **émbolo** hasta que el manómetro marque **3 atm**.', { mueve: ['V'], hasta: r => Math.abs(r.P - 3) < 0.01, sol: { V: 4 }, predice: { q: 'Si el gas queda en la mitad del espacio, ¿qué pasa con los choques contra las paredes?', ops: ['Son la mitad', 'Son los mismos', 'Son el doble'], bien: 2, porque: 'En la mitad del espacio cada partícula llega a la pared el doble de veces: el doble de presión.' } }, '$1 \\cdot 12 = 3 \\cdot 4$: el volumen quedó en la tercera parte y la presión se triplicó.')],
    Charles: [inmHaz('gas', 'El émbolo está suelto y la presión es siempre 1 atm. Calienta el gas hasta que ocupe **18 L**.', { v: { modo: 1 }, mueve: ['T'], hasta: r => r.V === 18, sol: { T: 450 }, predice: { q: 'Calientas el gas con el émbolo suelto. ¿Qué cambia?', ops: ['Sube la presión', 'Sube el émbolo', 'Hay más partículas'], bien: 1, porque: 'Las partículas empujan más fuerte, el émbolo cede y el gas gana espacio hasta que la presión vuelve a ser la misma.' } }, '$12 \\div 300 = 18 \\div 450$: el volumen creció una vez y media, igual que los kelvin.')],
    'Recipiente rígido': [inmHaz('gas', 'Ahora la tapa está **atornillada**. Cambia la temperatura hasta que la presión baje a **la mitad**.', { v: { modo: 2 }, mueve: ['T'], hasta: r => Math.abs(r.P - 0.5) < 0.01, sol: { T: 150 } }, '$1 \\div 300 = 0.5 \\div 150$: con el volumen fijo, la mitad de los kelvin da la mitad de la presión.')],
  });
  inmSuma('icf-cn-materia-1', { 'El tramo plano': [inmHaz('hielo', 'A nivel del mar hay 100 g de hielo a −40 °C. Dales energía hasta que **la mitad** del agua se haya hecho vapor.', { hasta: r => r.fv >= 0.48 && r.fv <= 0.52, sol: { E: 196 }, predice: { q: 'El agua ya está hirviendo y el mechero sigue encendido. ¿Qué marca el termómetro?', ops: ['Sube más despacio', 'Se queda en 100 °C', 'Baja un poco'], bien: 1, porque: 'Mientras hierve, toda la energía se gasta en separar las partículas. Por eso ese tramo es plano, y es el más largo.' } }, 'Hervir cuesta mucho más que calentar: 226 kJ contra 42 kJ para llevar la misma agua de 0 a 100 °C.')] });
  inmSuma('icf-cn-reacciones-1', { 'Los átomos se reacomodan': [inmHaz('choque', 'Una molécula de CO viaja hacia una de NO₂. Ajusta la **energía** y el **giro** hasta que un oxígeno cambie de molécula.', { hasta: r => r.sirve, sol: { E: 7, giro: 0 }, predice: { q: '¿Cualquier choque entre las dos moléculas produce una reacción?', ops: ['Sí, basta con tocarse', 'No, también importa cómo chocan', 'Solo si hay más de dos'], bien: 1, porque: 'Hace falta energía para romper el enlace y que el carbono quede de frente al oxígeno que va a recibir.' } }, 'Un choque que sirve rompe un enlace y forma otro: $CO + NO_2 \\to CO_2 + NO$, con los mismos cinco átomos.')] });
  inmSuma('icf-cn-reacciones-2', { 'El que limita': [inmHaz('limite', 'La receta es $2H_2 + O_2 \\to 2H_2O$. Pon las moléculas para que salgan **8 de agua** y **no sobre nada**.', { hasta: r => r.agua === 8 && !r.sH && !r.sO, sol: { H: 8, O: 4 }, predice: { q: 'Hay 4 moléculas de H₂ y 4 de O₂. ¿Cuál se acaba primero?', ops: ['El H₂', 'El O₂', 'Las dos a la vez'], bien: 0, porque: 'Cada O₂ necesita dos H₂. Con 4 de H₂ solo se gastan 2 de O₂ y sobran otras 2.' } }, 'Al subir solo uno de los dos, el agua crece hasta un tope: ese tope lo pone el que limita.')] });
  inmSuma('icf-cn-energia-1', { 'Dos formas': [inmHaz('pista', 'El carro sale quieto y no hay roce. Sube la salida de medio en medio metro y busca la **menor** con la que pasa la loma de **6 m**.', { hasta: (r, v) => v.h === 6.5, sol: { h: 6.5 }, predice: { q: '¿Desde dónde debe salir para pasar una loma de 6 m?', ops: ['Desde 4 m: la bajada le da impulso', 'Desde más de 6 m', 'Desde cualquier altura'], bien: 1, porque: 'La bajada no crea energía: solo cambia potencial por cinética. Si sale desde 6 m o menos, no le alcanza.' } }, 'Las dos energías se turnan y la suma es una línea recta: el carro nunca sube más alto que donde salió.')] });
  inmSuma('icf-cn-ondas-1', { 'Medir una onda': [inmHaz('ola', 'Mueve los mandos hasta que haya **6 m** de cresta a cresta y el corcho suba y baje una vez cada **2 s**.', { hasta: (r, v) => v.L === 6 && r.T === 2, sol: { L: 6, f: 0.5 }, predice: { q: 'La ola avanza hacia la derecha. ¿Qué hace el corcho?', ops: ['Se va con la ola', 'Sube y baja en su sitio', 'Se queda quieto'], bien: 1, porque: 'La ola lleva energía, no agua. El corcho sube y baja donde está.' } }, 'La misma onda da dos gráficas: contra la posición se mide la longitud (6 m); contra el tiempo, el periodo (2 s).')] });
  inmSuma('icf-cn-electrico-1', { Ohm: [inmHaz('ohm', 'La pila es de 3 V y la resistencia, de 4 Ω (el bombillo casi no resiste). Pon el **doble** de voltaje y el **doble** de resistencia.', { hasta: (r, v) => v.V === 6 && v.R === 8, sol: { V: 6, R: 8 }, predice: { q: 'Si se duplican el voltaje y la resistencia, ¿qué pasa con la corriente?', ops: ['Se duplica', 'Queda igual', 'Se hace cuatro veces mayor'], bien: 1, porque: 'El doble de empuje contra el doble de estorbo: 6 entre 8 da lo mismo que 3 entre 4.' } }, 'La inclinación de la recta depende de la resistencia: más ohmios, recta más acostada.')] });
  inmSuma('icf-cn-movimiento-3', { 'Caer igual': [inmHaz('tubo', 'Una pluma y una bola de acero se sueltan a 5 m. Cambia el **aire** hasta que lleguen **al mismo tiempo**.', { hasta: (r, v) => v.aire === 0, sol: { aire: 0 }, predice: { q: 'Si se saca todo el aire del tubo, ¿cuál llega primero?', ops: ['La bola, porque pesa más', 'La pluma, porque es liviana', 'Llegan juntas'], bien: 2, porque: 'Lo que demoraba a la pluma era el aire, no su peso.' } }, 'Sin aire las dos rectas de la gráfica son la misma: ganan 10 m/s cada segundo, sin importar la masa.')] });
  inmSuma('icf-cn-movimiento-1', { 'La gráfica cuenta un viaje': [inmHaz('viaje', 'Arrastra los puntos para que el carro avance a **20 m/s** dos segundos, se quede **quieto** dos y se devuelva a **10 m/s**.', { hasta: (r, v) => v.a === 40 && v.b === 40 && v.c === 20, sol: { a: 40, b: 40, c: 20 }, predice: { q: 'En la gráfica de posición hay un tramo horizontal. ¿Qué hace el carro ahí?', ops: ['Va a velocidad constante', 'Está quieto', 'Anda por terreno plano'], bien: 1, porque: 'El tiempo corre y la posición no cambia. La gráfica no dibuja la carretera.' } }, 'Inclinada hacia arriba: avanza. Horizontal: quieto. Hacia abajo: se devuelve.')] });
})();
;
//#archivo js/explora-inmersa-cn2.js
// Laboratorios inmersivos de Ciencias del Preicfes, segunda tanda: Indagación, Medir y Partículas (spec 2026-12-27-icfes-inmersivo).
// Aquí van también las piezas que comparten las tandas -cn2 a -cn5: INM.util.
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig;
  const U = INM.util = {
    // Acerca c[k] a x sin saltos.
    va(c, k, x, dt, q = 6) { if (c[k] == null) c[k] = x; return c[k] += (x - c[k]) * (1 - Math.exp(-dt * q)); },
    // Vaso de vidrio con su líquido: `nivel(h)` pone la altura del líquido. Devuelve también la malla para teñirla.
    vaso(T, K, op = {}) {
      const { r = 1, h = 2, en = [0, 0, 0], c = 'b' } = op, g = T.grupo({ en, dentro: op.dentro });
      K.torno([[0, 0.02], [r, 0.02], [r, h], [r + 0.05, h + 0.05], [r - 0.06, h + 0.05], [r - 0.06, 0.1], [0, 0.1]], { c: 'b1', opac: 0.2, dentro: g, sombra: false });
      const l = T.cilindro({ r: r - 0.09, h: 1, c, opac: op.opac || 0.55, dentro: g, sombra: false });
      return { g, l, nivel(y) { l.visible = y > 0.01; l.scale.y = Math.max(0.01, y); l.position.y = 0.1 + y / 2; } };
    },
    // Personas de juego: cuerpo y cabeza en nubes (una sola llamada de dibujo por parte).
    gente(T, K, n, op = {}) {
      const e = op.esc || 1, b = K.nube(n, { caja: [0.34 * e, 0.55 * e, 0.24 * e] }), h = K.nube(n, { r: 0.17 * e });
      return { pon(k, x, z, y = 0) { b.pon(k, x, y + 0.3 * e, z); h.pon(k, x, y + 0.76 * e, z); }, color(k, c) { b.color(k, c); h.color(k, c); }, lista() { b.lista(); h.lista(); } };
    },
    // Una planta en su matera: `alto(h)` la hace crecer.
    planta(T, K, en, op = {}) {
      const g = T.grupo({ en, esc: op.esc || 1 }); K.torno([[0, 0], [0.32, 0], [0.45, 0.6], [0.5, 0.6], [0.5, 0.7], [0.4, 0.7], [0.36, 0.55], [0, 0.55]], { c: op.c || 'n1', dentro: g, rugoso: 0.8 });
      T.cilindro({ r: 0.4, h: 0.05, c: 'n3', en: [0, 0.6, 0], dentro: g, rugoso: 1 });
      const t = T.cilindro({ r: 0.045, h: 1, c: 'd3', dentro: g }), hs = Array.from({ length: 9 }, (_, k) => { const o = T.grupo({ dentro: g }); T.esfera({ r: 0.24, c: k % 2 ? 'c' : 'd', esc: [1, 0.16, 0.5], en: [0.24, 0, 0], dentro: o }); return o; });
      return { g, alto(h) { t.scale.y = Math.max(0.05, h); t.position.y = 0.6 + h / 2; hs.forEach((o, k) => { const y = 0.3 + k * 0.28; o.visible = y <= h + 0.05; o.position.y = 0.6 + Math.min(y, h); o.rotation.set(0, k * 2.4, 0.45); }); } };
    },
    // Columna que crece desde el piso (para comparar cantidades en la escena).
    barra(T, en, c, w = 0.6) { const m = T.caja({ t: [w, 1, w], c, redondo: 0.06 }); return h => { h = Math.max(0.02, h); m.scale.y = h; m.position.set(en[0], (en[1] || 0) + h / 2, en[2] || 0); }; },
    mezcla(K, a, b) { const A = K.col(a), B = K.col(b), M = A.clone(); return x => M.copy(A).lerp(B, Math.max(0, Math.min(1, x))); },
  };

  // ---- Dos materas: A es el control; en B se escoge qué cambiar. Solo si cambia una cosa se sabe qué la hizo crecer.
  const crece = (agua, luz, abono) => 8 + 0.06 * agua + 1.2 * luz + 0.5 * abono, sig = (d, H) => H * d * d * (60 - 2 * d) / 8000;   // d de 0 a 20 días
  G.materas = {
    titulo: 'Dos plantas: la del grupo de control y la de la prueba', v: { agua: 150, luz: 9, abono: 10 }, dura: 5,
    mandos: { agua: { n: 'Agua de B', u: 'mL', min: 50, max: 200, paso: 25, c: 'b' }, luz: { n: 'Luz de B', u: 'h', min: 3, max: 12, paso: 1, c: 'd' }, abono: { n: 'Abono de B', u: 'g', min: 0, max: 20, paso: 5, c: 'a' } },
    calc: v => ({ A: crece(100, 6, 0), B: crece(v.agua, v.luz, v.abono), n: (v.agua !== 100) + (v.luz !== 6) + (v.abono > 0) }),
    lee: (v, r) => `$${N(r.B)} - ${N(r.A)} = ${N(r.B - r.A).replace('−', '-')}\\ \\text{cm}$`,
    dice: (v, r) => (r.n === 0 ? 'Las dos materas son iguales: no se prueba nada.' : r.n > 1 ? `Cambian ${r.n} cosas a la vez: no se sabe a cuál se debe la diferencia.` : `Solo cambia ${v.abono ? 'el abono' : v.agua !== 100 ? 'el agua' : 'la luz'}: la diferencia se debe a eso.`),
    datos: (v, r, t) => { const d = Math.min(20, t * 4); return [{ n: 'Día', x: N(d, 0), c: 'c' }, { n: 'Planta A', x: `${N(sig(d, r.A))} cm`, c: 'b' }, { n: 'Planta B', x: `${N(sig(d, r.B))} cm`, c: 'a' }]; },
    aspecto: 1.45, camara: { en: [1.5, 4, 11], mira: [0, 1.7, 0] },
    monta(T, K) {
      K.mesa(8.5, 4.6); const c = {}; c.a = U.planta(T, K, [-2.1, 0, 0]); c.b = U.planta(T, K, [2.1, 0, 0], { c: 'a' });
      c.g = [-2.1, 2.1].map((x, i) => { const g = T.grupo({ en: [x, 0, 0] }); K.varilla([-1.2, 0, -0.6], [-1.2, 4.4, -0.6], 0.05, { dentro: g }); K.varilla([-1.2, 4.4, -0.6], [0, 4.4, 0], 0.05, { dentro: g }); T.cono({ r: 0.5, h: 0.5, c: 'gris', metal: 0.5, en: [0, 4.35, 0], dentro: g }); const f = T.cono({ r: 1, h: 3.4, c: 'oro', opac: 0.12, brillo: true, en: [0, 2.5, 0], dentro: g, sombra: false }); T.etiqueta(i ? 'B: prueba' : 'A: control', { en: [x, 0.25, 1.2] }); return f; });
      c.v = [-0.9, 3.3].map(x => U.vaso(T, K, { r: 0.35, h: 1.2, en: [x, 0, 1.1] })); c.v[0].nivel(0.5);
      c.ab = K.nube(40, { r: 0.05, c: 'blanco' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const d = Math.min(20, t * 4); c.a.alto(sig(d, r.A) * 0.09); c.b.alto(sig(d, r.B) * 0.09);
      c.g[0].material.opacity = 0.12; c.g[1].material.opacity = 0.02 * v.luz; c.v[1].nivel(U.va(c, 'ag', v.agua / 200, dt));
      for (let k = 0; k < 40; k++) { const a = az(k, 1) * 6.28, q = 0.36 * Math.sqrt(az(k, 2)); c.ab.pon(k, 2.1 + q * Math.cos(a), 0.66, q * Math.sin(a), k < v.abono * 2 ? 1 : 0); } c.ab.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Días', de: 0, a: 20, paso: 5 }, y: { n: 'Altura (cm)', de: 0, a: 45, paso: 15 }, curvas: [{ p: INM.curva(d => sig(d, r.A), 0, 20), c: 'b', n: 'A', en: [20, r.A - 5] }, { p: INM.curva(d => sig(d, r.B), 0, 20), c: 'a', n: 'B' }], punto: (_, q, t) => { const d = Math.min(20, t * 4); return [[d, sig(d, q.A), 'b'], [d, sig(d, q.B), 'a']]; } }],
  };

  // ---- Medir muchas veces el tiempo de una bola que baja por una rampa: el promedio se asienta.
  const RUIDO = [0.21, -0.12, 0.16, 0.05, -0.18, 0.11, -0.07, -0.14, 0.09, 0.02, -0.1, 0.13, -0.04, -0.16, 0.07, 0.03, -0.09, 0.12, -0.05, -0.04], MED = RUIDO.map(x => +(2 + x).toFixed(2));
  const prom = n => MED.slice(0, n).reduce((a, x) => a + x, 0) / n, FIN = prom(20), firme = n => { let m = 0; for (let k = n; k <= 20; k++) m = Math.max(m, Math.abs(prom(k) - FIN)); return m; };
  G.repetir = {
    titulo: 'Una bola baja por una rampa y se cronometra', v: { n: 1 }, mandos: { n: { n: 'Medidas', u: '', min: 1, max: 20, paso: 1, c: 'a' } },
    calc: v => ({ p: prom(v.n), f: firme(v.n), ult: MED[v.n - 1], min: Math.min(...MED.slice(0, v.n)), max: Math.max(...MED.slice(0, v.n)) }),
    lee: (v, r) => (v.n === 1 ? `$${N(r.ult, 2)}\\ \\text{s}$ y nada más` : `Promedio de ${v.n}: $${N(r.p, 2)}\\ \\text{s}$`),
    dice: (v, r) => (v.n === 1 ? 'Una sola medida: el dedo del cronómetro pudo adelantarse o atrasarse.' : r.f <= 0.03 ? 'Unas medidas salieron largas y otras cortas: en el promedio casi se cancelan. Ya no se mueve.' : 'El promedio todavía salta con cada medida nueva.'),
    datos: (v, r) => [{ n: 'Última medida', x: `${N(r.ult, 2)} s`, c: 'b' }, { n: 'Promedio', x: `${N(r.p, 2)} s`, c: 'a' }, { n: 'Entre', x: `${N(r.min, 2)} y ${N(r.max, 2)} s`, c: 'c' }],
    aspecto: 1.7, camara: { en: [2, 4.4, 10.5], mira: [0, 1.4, 0] },
    monta(T, K) {
      K.mesa(10, 5); const c = {}; T.caja({ t: [6.6, 0.14, 1], c: 'b1', en: [-1.2, 1.75, -1.2], rot: [0, 0, -0.32] }); T.caja({ t: [0.3, 2.8, 1], c: 'n1', en: [-4.2, 1.4, -1.2] }); T.caja({ t: [0.12, 0.9, 1.1], c: 'd', en: [2.1, 0.45, -1.2] });
      c.bola = T.esfera({ r: 0.28, c: 'a', metal: 0.5 });
      // recta de las medidas: cada una deja una ficha encima de su valor (en décimas)
      for (let k = 0; k <= 6; k++) { const x = -3 + k; T.caja({ t: [0.04, 0.04, 0.4], c: 'gris', en: [x, 0.03, 1.4] }); T.etiqueta(N(1.7 + k / 10, 1), { en: [x, 0.05, 1.95], cls: 'num' }); }
      c.f = K.nube(20, { r: 0.16, c: 'b' }); c.p = T.cono({ r: 0.16, h: 0.5, c: 'a', rot: [Math.PI, 0, 0] }); c.t0 = 0; return c;
    },
    cambia(c) { c.t0 = 0; },
    cuadro(c, v, r, t, dt) {
      c.t0 += dt; const u = Math.min(1, c.t0 / 1.1), s = u * u; c.bola.position.set(-4.1 + 5.9 * s, 2.98 - 1.955 * s, -1.2); c.bola.rotation.z = -s * 20;
      const pila = {}; MED.forEach((m, k) => { const q = Math.round((m - 1.7) * 10), h = k < v.n ? (pila[q] = (pila[q] || 0) + 1) : 0; h ? c.f.pon(k, -3 + q, h * 0.31 - 0.13, 1.4) : c.f.pon(k, 0, -99, 0, 0); c.f.color(k, k === v.n - 1 ? 'd' : 'b'); }); c.f.lista();
      c.p.position.set(U.va(c, 'x', -3 + (r.p - 1.7) * 10, dt), 2.3, 1.4);
    },
    grafs: (v, r) => [{ x: { n: 'Número de medidas', de: 0, a: 20, paso: 4 }, y: { n: 'Tiempo (s)', de: 1.7, a: 2.3, paso: 0.1 }, curvas: [{ p: MED.slice(0, v.n).map((m, k) => [k + 1, prom(k + 1)]), c: 'a' }], punto: () => [...MED.slice(0, v.n).map((m, k) => [k + 1, m, 'b']), [v.n, r.p, 'a']] }],
  };

  // ---- Un lápiz de 7.5 cm sobre una regla: el largo es la resta de las dos marcas.
  G.regla = {
    titulo: 'Un lápiz sobre una regla de 15 centímetros', v: { p: 0 }, mandos: { p: { n: 'Dónde empieza', u: 'cm', min: 0, max: 7, paso: 0.5, c: 'c' } },
    calc: v => ({ fin: v.p + 7.5 }), lee: (v, r) => `$${N(r.fin)} - ${N(v.p)} = 7.5\\ \\text{cm}$`,
    dice: v => (v.p ? 'La punta marca otro número, pero el lápiz es el mismo: el largo es la resta.' : 'Empieza en cero: solo aquí la marca de la punta es también el largo.'),
    datos: (v, r) => [{ n: 'Empieza en', x: `${N(v.p)} cm`, c: 'c' }, { n: 'La punta marca', x: `${N(r.fin)} cm`, c: 'd' }, { n: 'Largo', x: '7.5 cm', c: 'a' }],
    aspecto: 2.3, camara: { en: [0, 5, 8.5], mira: [0, 0.4, 0.2] },
    monta(T, K, L) {
      K.mesa(12, 4.4); const c = {}, X = x => -5.25 + x * 0.7; T.caja({ t: [11.4, 0.14, 1.5], c: 'blanco', en: [0, 0.07, 0.9], propia: 0.3, redondo: 0.1 });
      for (let k = 0; k <= 150; k++) { const m = k % 10 === 0, h = m ? 0.55 : k % 5 ? 0.22 : 0.38; T.caja({ t: [m ? 0.035 : 0.018, 0.01, h], c: 'n', en: [X(k / 10), 0.146, 0.18 + h / 2], sombra: false, redondo: 0 }); }
      for (let k = 0; k <= 15; k++) T.etiqueta(`${k}`, { en: [X(k), 0.15, 1.05], cls: 'num' });
      const g = c.g = T.grupo(); const w = 7.5 * 0.7; T.cilindro({ r: 0.22, h: w - 1.05, c: 'oro', rot: [0, 0, Math.PI / 2], en: [0.4 + (w - 1.05) / 2, 0, 0], dentro: g }); T.cilindro({ r: 0.23, h: 0.4, c: 'a', rot: [0, 0, Math.PI / 2], en: [0.2, 0, 0], dentro: g });
      T.cono({ r: 0.22, h: 0.65, c: 'blanco', rot: [0, 0, -Math.PI / 2], en: [w - 0.325, 0, 0], dentro: g }); T.cono({ r: 0.075, h: 0.22, c: 'n', rot: [0, 0, -Math.PI / 2], en: [w - 0.11, 0, 0], dentro: g });
      c.l = [0, w].map(x => T.caja({ t: [0.03, 0.03, 0.9], c: x ? 'd' : 'c', en: [x, -0.05, 0.6], dentro: g, brillo: true, sombra: false }));
      L.asa3(g, 'p', { eje: 'x', mapa: X }); c.X = X; g.position.set(X(0), 0.24, -0.25); return c;
    },
    cuadro(c, v, r, t, dt) { c.g.position.x = U.va(c, 'x', c.X(v.p), dt, 14); },
    grafs: (v, r) => [{ x: { n: 'Dónde empieza (cm)', de: 0, a: 7, paso: 1 }, y: { n: 'Centímetros', de: 0, a: 15, paso: 5 }, curvas: [{ p: [[0, 7.5], [7, 14.5]], c: 'd', n: 'marca de la punta' }, { p: [[0, 7.5], [7, 7.5]], c: 'a', n: 'largo' }], asas: [{ k: 'p', en: [v.p, r.fin], c: 'd', de: x => x }], punto: () => [v.p, 7.5, 'a'] }],
  };

  // ---- La misma roca en cuatro mundos: la balanza de platos (masa) y el resorte (peso).
  const LUG = [['la Luna', 1.6, 'gris'], ['Marte', 3.7, 'bad'], ['la Tierra', 10, 'a'], ['Júpiter', 25, 'oro']];
  G.pesar = {
    titulo: 'Una roca colgada de un resorte', v: { m: 10, i: 2 }, mandos: { m: { n: 'Masa', u: 'kg', min: 2, max: 20, paso: 2, c: 'c' }, i: { n: 'Lugar', u: '', min: 0, max: 3, paso: 1, c: 'a' } },
    calc: v => ({ g: LUG[v.i][1], P: v.m * LUG[v.i][1], l: LUG[v.i][0] }), lee: (v, r) => `$${v.m} \\cdot ${N(r.g)} = ${N(r.P)}\\ \\text{N}$`,
    dice: (v, r) => `En ${r.l} cada kilogramo pesa ${N(r.g)} N. La masa sigue siendo ${v.m} kg.`,
    datos: (v, r) => [{ n: 'Lugar', x: r.l[0].toUpperCase() + r.l.slice(1), c: 'a' }, { n: 'Masa', x: `${v.m} kg`, c: 'c' }, { n: 'Peso', x: `${N(r.P)} N`, c: 'd' }],
    aspecto: 1.15, camara: { en: [2.2, 3.6, 11.5], mira: [0, 2.7, 0] },
    monta(T, K, L, v) {
      const c = { s: [] }; T.piso({ y: -0.02 }); LUG.forEach(([, , col], k) => { const g = T.grupo(); T.cilindro({ r: 3.6, r2: 3.2, h: 0.4, c: col, en: [0, -0.2, 0], dentro: g, rugoso: 0.95 }); for (let j = 0; j < 16; j++) { const a = az(j, k) * 6.28, q = 1.4 + 1.9 * az(j, k + 5); T.esfera({ r: 0.1 + 0.16 * az(j, k + 9), c: col, esc: [1.4, 0.5, 1.2], en: [q * Math.cos(a), 0.02, q * Math.sin(a)], dentro: g, rugoso: 1 }); } if (k === 2) for (let j = 0; j < 40; j++) T.cono({ r: 0.05, h: 0.35, c: 'c', en: [3.1 * Math.cos(j * 0.157), 0.15, 3.1 * Math.sin(j * 0.157)], dentro: g }); c.s.push(g); });
      K.varilla([-2, 0, -0.5], [-2, 6, -0.5], 0.09, { metal: 0.6 }); K.varilla([-2.05, 6, -0.5], [0.4, 6, -0.5], 0.09, { metal: 0.6 }); T.caja({ t: [0.5, 3.9, 0.06], c: 'blanco', en: [-1, 3.95, -0.5], propia: 0.3 });
      for (let k = 0; k <= 5; k++) { T.caja({ t: [0.2, 0.03, 0.03], c: 'n', en: [-0.84, 5.1 - k * 0.6, -0.44] }); T.etiqueta(`${k * 100}`, { en: [-1.55, 5.1 - k * 0.6, -0.4], cls: 'num' }); }
      c.r = Array.from({ length: 10 }, () => T.toro({ r: 0.22, grosor: 0.035, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0] })); c.f = T.cono({ r: 0.1, h: 0.35, c: 'd', rot: [0, 0, Math.PI / 2] });
      c.roca = T.grupo(); [[0, 0, 0, 0.6], [0.35, -0.15, 0.1, 0.4], [-0.3, 0.1, -0.1, 0.45], [0.05, -0.3, 0.2, 0.42]].forEach(([x, y, z, q]) => T.esfera({ r: q, c: 'n1', en: [x, y, z], dentro: c.roca, rugoso: 1, esc: [1, 0.85, 1] })); return c;
    },
    cuadro(c, v, r, t, dt) {
      c.s.forEach((g, k) => { g.visible = k === v.i; }); const e = U.va(c, 'e', r.P, dt, 5) / 100 * 0.6, y = 5.1 - e;
      c.r.forEach((o, k) => o.position.set(0.2, 5.95 - (5.95 - y) * (k + 0.5) / 10, -0.5)); c.f.position.set(-0.35, y, -0.4); const s = 0.55 + 0.45 * Math.cbrt(v.m / 20); c.roca.scale.setScalar(s * 0.8); c.roca.position.set(0.2, y - 0.55 * s, -0.5);
    },
    grafs: (v, r) => [{ x: { n: 'Masa (kg)', de: 0, a: 20, paso: 4 }, y: { n: 'Peso (N)', de: 0, a: 500, paso: 100 }, curvas: LUG.map(([n, g], k) => ({ p: [[0, 0], [20, 20 * g]], c: k === v.i ? 'a' : 'b', cls: k === v.i ? undefined : 'fan' })), asas: [{ k: 'm', en: [v.m, r.P], c: 'c', de: x => x }] }],
  };

  // ---- Dos tanques que se llenan: A ya tenía agua, B arranca vacío. Gana la pendiente, no el arranque.
  const SEG = 0.6;   // segundos de pantalla por minuto
  G.tanques = {
    titulo: 'Dos tanques que se llenan', v: { q: 2 }, dura: 10 * SEG, mandos: { q: { n: 'Llave de B', u: 'L/min', min: 1, max: 6, paso: 0.5, c: 'a' } },
    calc: v => ({ cruce: v.q > 2 ? 12 / (v.q - 2) : null }), lee: (v, r) => (r.cruce && r.cruce <= 10 ? `$12 + 2 \\cdot ${N(r.cruce)} ${Math.abs(+(12 + 2 * +N(r.cruce)).toFixed(3) - +(v.q * +N(r.cruce)).toFixed(3)) < 1e-6 ? '=' : '\\approx'} ${N(v.q)} \\cdot ${N(r.cruce)}$` : `$B = ${N(v.q)}\\cdot t,\\quad A = 12 + 2 \\cdot t$`),
    dice: (v, r) => (v.q < 2 ? 'B sube más despacio que A: cada minuto queda más atrás.' : v.q === 2 ? 'Las dos rectas tienen la misma inclinación: la distancia no cambia.' : r.cruce > 10 ? 'B sube más rápido, pero en 10 minutos no alcanza.' : `B alcanza a A a los ${N(r.cruce)} minutos y desde ahí va arriba.`),
    datos: (v, r, t) => { const m = Math.min(10, t / SEG); return [{ n: 'Tiempo', x: `${N(m)} min`, c: 'c' }, { n: 'Tanque A', x: `${N(12 + 2 * m, 0)} L`, c: 'b' }, { n: 'Tanque B', x: `${N(v.q * m, 0)} L`, c: 'a' }]; },
    aspecto: 1.45, camara: { en: [1.2, 3.6, 10.5], mira: [0, 2.2, 0] },
    monta(T, K) {
      K.mesa(8, 4.4); const c = {}; c.t = [-1.9, 1.9].map((x, i) => { const u = U.vaso(T, K, { r: 1.15, h: 3.9, en: [x, 0, 0], c: i ? 'a' : 'b' }); K.varilla([x, 5, -1.4], [x, 5, 0], 0.13, { metal: 0.7 }); K.varilla([x, 5, 0], [x, 4.6, 0], 0.13, { metal: 0.7 }); T.toro({ r: 0.24, grosor: 0.06, c: i ? 'a' : 'b', en: [x, 5.25, -0.6] }); T.etiqueta(i ? 'B' : 'A', { en: [x, 4.4, 1.2], cls: 'grande' }); for (let k = 1; k <= 6; k++) T.caja({ t: [0.35, 0.025, 0.02], c: 'gris', en: [x + 0.95, 0.1 + k * 0.6, 0.68], sombra: false }); return u; });
      c.h = [-1.9, 1.9].map((x, i) => T.cilindro({ r: 0.09, h: 1, c: i ? 'a1' : 'b1', opac: 0.7, sombra: false })); return c;
    },
    cuadro(c, v, r, t) { const m = Math.min(10, t / SEG), n = [12 + 2 * m, v.q * m]; n.forEach((L, i) => { const y = L * 0.06; c.t[i].nivel(y); const h = c.h[i], q = i ? v.q : 2; h.visible = m < 10; h.scale.set(0.5 + q * 0.22, 4.5 - y, 0.5 + q * 0.22); h.position.set(i ? 1.9 : -1.9, 0.1 + y + (4.5 - y) / 2, 0); }); },
    grafs: v => [{ x: { n: 'Tiempo (min)', de: 0, a: 10, paso: 2 }, y: { n: 'Agua (L)', de: 0, a: 60, paso: 10 }, curvas: [{ p: [[0, 12], [10, 32]], c: 'b', n: 'A', en: [9.9, 33], }, { p: [[0, 0], [10, 10 * v.q]], c: 'a', cls: 'fan', n: 'B', en: [8.6, 8.6 * v.q + 2] }], viva: (_, r, t) => { const m = Math.min(10, t / SEG); return [{ p: [[0, 0], [m, v.q * m]], c: 'a' }]; }, punto: (_, r, t) => { const m = Math.min(10, t / SEG); return [[m, 12 + 2 * m, 'b'], [m, v.q * m, 'a']]; } }],
  };

  // ---- Una linterna y una pared de baldosas: al doble de lejos, cuatro veces el área.
  G.linterna = {
    titulo: 'Una linterna cuadrada frente a una pared', v: { d: 2 }, mandos: { d: { n: 'Distancia', u: 'm', min: 1, max: 7, paso: 1, c: 'a' } },
    calc: v => ({ A: v.d * v.d }), lee: (v, r) => `$${v.d}^2 = ${r.A}$ baldosas de 1 m²`,
    dice: v => (v.d === 2 ? 'A 2 m la luz cubre 2 por 2 baldosas.' : `La luz crece a lo ancho y a lo alto: ${v.d} por ${v.d}.`),
    datos: (v, r) => [{ n: 'Distancia', x: `${v.d} m`, c: 'a' }, { n: 'Lado con luz', x: `${v.d} m`, c: 'b' }, { n: 'Área', x: `${r.A} m²`, c: 'd' }],
    aspecto: 1.5, camara: { en: [8, 5.6, 9.5], mira: [0.2, 2.1, 0] },
    monta(T, K, L) {
      K.mesa(11, 6); const c = {}; c.b = K.nube(64, { caja: [0.07, 0.49, 0.49], c: 'n1' }); c.on = K.nube(64, { caja: [0.075, 0.49, 0.49], c: 'oro', brillo: true });
      c.l = T.grupo({ en: [0, 0.6, 0] }); T.caja({ t: [0.9, 0.42, 0.42], c: 'a', en: [0.45, 0, 0], dentro: c.l }); T.caja({ t: [0.16, 0.56, 0.56], c: 'gris', metal: 0.6, en: [-0.05, 0, 0], dentro: c.l });
      c.rayos = Array.from({ length: 4 }, () => T.cilindro({ r: 0.025, h: 1, c: 'oro', brillo: true, opac: 0.75, sombra: false })); c.h = K.halo('oro', 1.3, [0, 0, 0]); L.asa3(c.l, 'd', { eje: 'x', mapa: d => -4.4 + d * 1.25 }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const x = U.va(c, 'x', v.d, dt, 7), px = -4.4 + x * 1.25, y0 = 2.35;
      for (let k = 0; k < 64; k++) { const i = k % 8, j = k >> 3, a = Math.floor((8 - v.d) / 2), on = i >= a && i < a + v.d && j >= a && j < a + v.d; const q = [k, -4.4, 0.4 + j * 0.54, (i - 3.5) * 0.54]; c.b.pon(...q, on ? 0 : 1); c.on.pon(...q, on ? 1 : 0); } c.b.lista(); c.on.lista();
      const imp = v.d % 2 ? -0.27 : 0; c.l.position.set(px, y0 + imp, imp); c.h.position.set(px - 0.15, y0 + imp, imp);
      c.rayos.forEach((o, k) => { const s = x * 0.27, A = [px - 0.12, y0 + imp, imp], B = [-4.35, y0 + imp + (k & 1 ? s : -s), imp + (k & 2 ? s : -s)], d = B.map((q, i) => q - A[i]), n = Math.hypot(...d); o.scale.y = n; o.position.set(...A.map((q, i) => q + d[i] / 2)); o.quaternion.setFromUnitVectors(o.position.clone().set(0, 1, 0), o.position.clone().set(...d).normalize()); });
    },
    grafs: (v, r) => [{ x: { n: 'Distancia (m)', de: 0, a: 7, paso: 1 }, y: { n: 'Área (baldosas)', de: 0, a: 50, paso: 10 }, curvas: [{ p: INM.curva(d => d * d, 0, 7), c: 'a' }], asas: [{ k: 'd', en: [v.d, r.A], c: 'a', de: x => x }] }],
  };

  // ---- Bolsas de moléculas: agua y dióxido de carbono. Los numeritos se multiplican.
  const mol = (T, K, nA, cen, pun, colC, colP, ang) => { const a = K.nube(nA, { r: cen, c: colC }), b = K.nube(nA * 2, { r: pun, c: colP }); return { pon(k, x, y, z, g, s) { a.pon(k, x, y, z, s); for (const j of [0, 1]) { const w = g + (j ? ang : 0), q = cen + pun * 0.55; b.pon(2 * k + j, x + q * Math.cos(w), y + q * Math.sin(w), z + 0.1 * Math.sin(g * 2), s); } }, lista() { a.lista(); b.lista(); } }; };
  G.bolsas = {
    titulo: 'Moléculas de agua y de dióxido de carbono', v: { a: 1, b: 1 }, mandos: { a: { n: 'Moléculas de agua', u: '', min: 0, max: 8, paso: 1, c: 'b' }, b: { n: 'Moléculas de CO₂', u: '', min: 0, max: 6, paso: 1, c: 'a' } },
    calc: v => ({ H: 2 * v.a, O: v.a + 2 * v.b, C: v.b }), lee: (v, r) => `$${v.a}H_2O + ${v.b}CO_2:\\quad O = ${v.a} + 2 \\cdot ${v.b} = ${r.O}$`,
    dice: (v, r) => (v.a + v.b ? `Hay ${v.a + v.b} ${v.a + v.b === 1 ? 'molécula' : 'moléculas'} y ${r.H + r.O + r.C} átomos: cada molécula trae tres.` : 'La caja está vacía.'),
    datos: (v, r) => [{ n: 'Hidrógeno', x: `${r.H}`, c: 'b' }, { n: 'Oxígeno', x: `${r.O}`, c: 'a' }, { n: 'Carbono', x: `${r.C}`, c: 'c' }],
    aspecto: 1.4, camara: { en: [1.6, 3.6, 10], mira: [0, 2, 0] },
    monta(T, K) { K.mesa(8.5, 4.4); T.caja({ t: [6.8, 3.7, 3], c: 'b1', opac: 0.1, en: [0, 1.95, 0], sombra: false, redondo: 0.04 }); return { a: mol(T, K, 8, 0.36, 0.23, 'a', 'blanco', 1.82), b: mol(T, K, 6, 0.33, 0.36, 'n1', 'a', Math.PI), s: Array(14).fill(0) }; },
    cuadro(c, v, r, t, dt) {
      const w = t * 0.12, P = (k, h) => [-2.6 + (k * 3 % 14 % 5) * 1.3 + 0.3 * Math.sin(w * 5 + k * 2), 0.75 + Math.floor(k * 3 % 14 / 5) * 1.15 + 0.22 * Math.sin(w * 6 + k * 3), 0.7 * Math.sin(w * 4 + k * 1.7), az(k, 7) * 6 + t * (0.4 + az(k, 8)) * h];
      for (let k = 0; k < 14; k++) { const on = k < 8 ? k < v.a : k - 8 < v.b; c.s[k] += ((on ? 1 : 0) - c.s[k]) * (1 - Math.exp(-dt * 9)); k < 8 ? c.a.pon(k, ...P(k, 1), c.s[k]) : c.b.pon(k - 8, ...P(k, -1), c.s[k]); } c.a.lista(); c.b.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Moléculas de agua', de: 0, a: 8, paso: 2 }, y: { n: 'Átomos', de: 0, a: 20, paso: 5 }, curvas: [{ p: [[0, 0], [8, 16]], c: 'b', n: 'H', en: [7.7, 16] }, { p: [[0, 2 * v.b], [8, 8 + 2 * v.b]], c: 'a', n: 'O', en: [0.8, 2.5 + 2 * v.b] }], asas: [{ k: 'a', en: [v.a, r.O], c: 'a', de: x => x }], punto: () => [v.a, r.H, 'b'] }],
  };

  // ---- Agua turbia con arena, barro y sal; el filtro es un papel con poros. Lo disuelto pasa siempre.
  const ARENA = [100, 260], BARRO = [20, 60], pasa = ([a, b], p) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  G.filtro = {
    titulo: 'Un filtro de papel visto muy de cerca', v: { p: 300 }, mandos: { p: { n: 'Ancho del poro', u: 'µm', min: 5, max: 300, paso: 5, c: 'a' } },
    calc: v => ({ ar: pasa(ARENA, v.p), ba: pasa(BARRO, v.p) }), lee: (v, r) => `Pasan: arena ${N(100 * r.ar, 0)} %, barro ${N(100 * r.ba, 0)} %, sal 100 %`,
    dice: (v, r) => (r.ba === 0 ? 'Abajo solo cae agua salada, transparente. La sal está en partículas miles de veces más pequeñas que el poro.' : r.ar === 0 ? 'La arena ya se queda arriba, pero el barro todavía se cuela.' : 'El hueco es tan ancho que se cuelan granos de arena.'),
    datos: (v, r) => [{ n: 'Arena que pasa', x: `${N(100 * r.ar, 0)} %`, c: 'd' }, { n: 'Barro que pasa', x: `${N(100 * r.ba, 0)} %`, c: 'c' }, { n: 'Sal que pasa', x: '100 %', c: 'b' }],
    aspecto: 1.25, camara: { en: [2.2, 5.4, 10], mira: [0, 2.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [6, 5, 3.4], c: 'b1', opac: 0.1, en: [0, 2.5, 0], sombra: false, redondo: 0.03 }); T.piso({ y: 0 }); T.etiqueta('papel', { en: [3.3, 2.5, 1.2] });
      c.h = Array.from({ length: 21 }, () => K.varilla([0, 0, -1.7], [0, 0, 1.7], 0.11, { c: 'blanco', rugoso: 0.9 })); c.w = Array.from({ length: 13 }, () => K.varilla([-3, 0, 0], [3, 0, 0], 0.11, { c: 'blanco', rugoso: 0.9 }));
      c.ar = K.nube(12, { r: 1, c: 'oro', rugoso: 0.9 }); c.ba = K.nube(40, { r: 1, c: 'n1', rugoso: 0.9 }); c.sal = K.nube(110, { r: 0.045, c: 'b' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const p = U.va(c, 'p', v.p, dt), E = 0.0042, paso = Math.max(0.3, p * E + 0.22), n = c.h.length;   // E: unidades de escena por micrómetro
      c.h.forEach((o, k) => { const x = (k - (n - 1) / 2) * paso; o.visible = Math.abs(x) < 3; o.position.set(x, 2.5, 0); }); c.w.forEach((o, k) => { const z = (k - 6) * paso; o.visible = Math.abs(z) < 1.7; o.position.set(0, 2.5, z); });
      const cae = (nube, k, R, cabe, vel) => { const f = (az(k, 1) + t * vel) % 1, H = u => (cabe ? (Math.floor(u / paso) + 0.5) * paso : u), x = Math.max(-2.7, Math.min(2.7, H(-2.6 + 5.2 * az(k, 2)))), z = Math.max(-1.5, Math.min(1.5, H(-1.4 + 2.8 * az(k, 3)))); const y = cabe ? 4.9 - 4.7 * f : 2.5 + 0.13 + R + 0.6 * az(k, 4) * R * 4 + 0.05 * Math.sin(t * 2 + k); nube.pon(k, x, y, z, R); };
      for (let k = 0; k < 12; k++) { const D = ARENA[0] + (ARENA[1] - ARENA[0]) * (k + 0.5) / 12; cae(c.ar, k, D * E / 2, D < v.p, 0.09); } for (let k = 0; k < 40; k++) { const D = BARRO[0] + (BARRO[1] - BARRO[0]) * (k + 0.5) / 40; cae(c.ba, k, D * E / 2, D < v.p, 0.07); }
      for (let k = 0; k < 110; k++) c.sal.pon(k, -2.8 + 5.6 * az(k, 2) + 0.05 * Math.sin(t * 3 + k), 4.9 - 4.8 * ((az(k, 1) + t * 0.05) % 1), -1.6 + 3.2 * az(k, 3)); c.ar.lista(); c.ba.lista(); c.sal.lista();
    },
    grafs: v => [{ x: { n: 'Ancho del poro (µm)', de: 0, a: 300, paso: 50 }, y: { n: 'Pasa (%)', de: 0, a: 110, paso: 25 }, curvas: [{ p: [[0, 0], [100, 0], [260, 100], [300, 100]], c: 'd', n: 'arena', en: [190, 40], lado: 'start' }, { p: [[0, 0], [20, 0], [60, 100], [300, 100]], c: 'c', n: 'barro', en: [55, 60], lado: 'start' }, { p: [[0, 104], [300, 104]], c: 'b', n: 'sal', en: [300, 104] }], asas: [{ k: 'p', en: [v.p, 100 * pasa(ARENA, v.p)], c: 'd', de: x => x }], punto: (_, r) => [v.p, 100 * r.ba, 'c'] }],
  };

  // ---- Dos bloques iguales que se tocan: el calor pasa hasta empatar.
  G.empate = {
    titulo: 'Dos bloques de cobre que se tocan', v: { A: 60, B: 20 }, dura: 7, mandos: { A: { n: 'Bloque A al inicio', u: '°C', min: 0, max: 100, paso: 5, c: 'a' }, B: { n: 'Bloque B al inicio', u: '°C', min: 0, max: 100, paso: 5, c: 'c' } },
    calc: v => ({ F: (v.A + v.B) / 2, D: (v.A - v.B) / 2 }), lee: (v, r) => `$(${v.A} + ${v.B}) \\div 2 = ${N(r.F)}\\ °\\text{C}$`,
    dice: (v, r) => (v.A === v.B ? 'Están igual: ningún bloque le pasa calor neto al otro.' : `El calor pasa de ${v.A > v.B ? 'A hacia B' : 'B hacia A'} hasta que los dos quedan a ${N(r.F)} °C.`),
    datos: (v, r, t) => { const e = Math.exp(-t * 0.75); return [{ n: 'Bloque A', x: `${N(r.F + r.D * e, 0)} °C`, c: 'a' }, { n: 'Bloque B', x: `${N(r.F - r.D * e, 0)} °C`, c: 'c' }, { n: 'Diferencia', x: `${N(Math.abs(2 * r.D * e), 0)} °C`, c: 'd' }]; },
    aspecto: 1.7, camara: { en: [1.8, 4, 9.5], mira: [0, 1.4, 0] },
    monta(T, K) { K.mesa(8.5, 4.6); const c = {}; [-1.55, 1.55].forEach((x, i) => { T.caja({ t: [3.05, 2.6, 2.1], c: i ? 'c1' : 'a1', opac: 0.14, en: [x, 1.35, 0], sombra: false, redondo: 0.05 }); T.etiqueta(i ? 'B' : 'A', { en: [x, 3.1, 0], cls: 'grande' }); }); c.p = K.nube(192, { r: 0.17 }); c.m = U.mezcla(K, 'b', 'bad'); c.fr = Array.from({ length: 3 }, (_, k) => T.flecha([-0.6, 0.7 + k * 0.7, 1.35], [0.6, 0.7 + k * 0.7, 1.35], { c: 'bad', r: 0.05, brillo: true })); return c; },
    cuadro(c, v, r, t) {
      const e = Math.exp(-t * 0.75), TA = r.F + r.D * e, TB = r.F - r.D * e, w = performance.now() / 1000; let k = 0;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) for (let z = 0; z < 4; z++, k++) { const q = i < 4 ? TA : TB, a = 0.02 + q * 0.0011, x = (i < 4 ? -2.75 : 0.35) + (i % 4) * 0.8; c.p.pon(k, x + a * Math.sin(w * 23 + k * 7), 0.35 + j * 0.4 + a * Math.sin(w * 27 + k * 5), -0.75 + z * 0.5 + a * Math.cos(w * 25 + k * 3)); c.p.color(k, c.m(q / 100)); } c.p.lista();
      const d = r.D * e; c.fr.forEach((f, i) => { f.visible = Math.abs(d) > 0.8; f.scale.setScalar(Math.min(1, 0.35 + Math.abs(d) / 40)); f.rotation.set(0, 0, d > 0 ? -Math.PI / 2 : Math.PI / 2); f.position.set((d > 0 ? -0.6 : 0.6), 0.7 + i * 0.7, 1.35); });
    },
    grafs: (v, r) => [{ x: { n: 'Tiempo (min)', de: 0, a: 7, paso: 1 }, y: { n: 'Temperatura (°C)', de: 0, a: 100, paso: 20 }, curvas: [{ p: INM.curva(t => r.F + r.D * Math.exp(-t * 0.75), 0, 7), c: 'a' }, { p: INM.curva(t => r.F - r.D * Math.exp(-t * 0.75), 0, 7), c: 'c' }], asas: [{ k: 'A', en: [0, v.A], c: 'a', de: (x, y) => y }, { k: 'B', en: [0, v.B], c: 'c', de: (x, y) => y }], punto: (_, q, t) => { const e = Math.exp(-t * 0.75); return [[t, q.F + q.D * e, 'a'], [t, q.F - q.D * e, 'c']]; } }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-indaga-1', { 'Más difícil: el grupo de control': [inmHaz('materas', 'A recibe 100 mL de agua, 6 h de luz y nada de abono. Ajusta B para probar **solo el abono**.', { hasta: (r, v) => r.n === 1 && v.abono > 0, sol: { agua: 100, luz: 6 }, predice: pre('B tiene más agua, más luz y abono, y creció más. ¿Fue por el abono?', ['Sí, porque creció más', 'No, el abono no sirve', 'Con esta prueba no se sabe'], 2, 'Cambiaron tres cosas a la vez. Cualquiera de ellas, o todas juntas, pudo ser la causa.') }, 'Prueba justa: el control y la prueba son iguales en todo, menos en lo que se quiere averiguar.')] });
  inmSuma('icf-cn-indaga-2', { 'Repetir y medir bien': [inmHaz('repetir', 'Cronometra la bola más veces hasta que el **promedio** se asiente: que, aunque midas más, no se aleje más de **0.03 s**.', { hasta: r => r.f <= 0.03, sol: { n: 12 }, predice: pre('Mides el mismo recorrido veinte veces. ¿Qué pasa con los resultados?', ['Salen todos iguales', 'Salen parecidos, unos más largos y otros más cortos', 'Cada vez salen más largos'], 1, 'Toda medida trae un pequeño error. Unas veces por encima y otras por debajo.') }, 'Repetir no borra los errores: los reparte a los dos lados y el promedio se asienta.')] });
  inmSuma('icf-cn-medir-1', { 'Desde cero: cuando no empieza en cero': [inmHaz('regla', 'Corre el **lápiz** hasta que la punta marque **12 cm** y mira qué pasa con su largo.', { hasta: r => r.fin === 12, sol: { p: 4.5 }, predice: pre('Un lápiz empieza en 3 cm y su punta marca 10.5 cm. ¿Cuánto mide?', ['10.5 cm', '7.5 cm', '13.5 cm'], 1, 'Entre la marca 3 y la 10.5 hay 7.5 centímetros. Los tres primeros no son del lápiz.') }, '$12 - 4.5 = 7.5$: la marca de la punta sube, el largo no cambia.')] });
  inmSuma('icf-cn-medir-2', { 'El peso y la gravedad': [inmHaz('pesar', 'La roca es de 10 kg. Llévala a otro **lugar** o cambia su **masa** hasta que pese **37 N**.', { hasta: r => Math.abs(r.P - 37) < 0.01, sol: { i: 1 }, predice: pre('Llevas la roca de la Tierra a la Luna. ¿Qué cambia?', ['Su masa', 'Su peso', 'Las dos cosas'], 1, 'La roca tiene la misma materia en todas partes. Lo que cambia es la fuerza con que el lugar la atrae.') }, 'Cada recta es un lugar: la inclinación es su gravedad. La masa no cambió.')] });
  inmSuma('icf-cn-medir-3', { 'Más difícil: comparar dos líneas': [inmHaz('tanques', 'A ya tiene 12 L y sube 2 L por minuto. B empieza vacío: abre su **llave** hasta que alcance a A justo a los **4 minutos**.', { hasta: r => r.cruce === 4, sol: { q: 5 }, predice: pre('A empieza con más agua que B. ¿Puede B terminar con más?', ['No, A lleva ventaja', 'Sí, si su línea es más inclinada', 'Solo si A se cierra'], 1, 'La inclinación dice cuánto sube cada minuto. Con más inclinación, la ventaja se acaba.') }, 'Donde se cruzan las líneas hay la misma agua: $12 + 2 \\cdot 4 = 5 \\cdot 4 = 20$ litros.')] });
  inmSuma('icf-cn-medir-4', { 'Al cuadrado': [inmHaz('linterna', 'A 2 m la luz cubre 4 baldosas. Aleja la **linterna** hasta que cubra **9 veces más**.', { hasta: r => r.A === 36, sol: { d: 6 }, predice: pre('Si la linterna se pone al doble de distancia, ¿cuántas baldosas alumbra?', ['El doble', 'El triple', 'Cuatro veces más'], 2, 'La luz crece el doble a lo ancho y el doble a lo alto: dos por dos.') }, 'El triple de distancia, $3^2 = 9$ veces el área: de 4 a 36. La curva sube cada vez más rápido.')] });
  inmSuma('icf-cn-particulas-1', { 'Varias moléculas': [inmHaz('bolsas', 'Pon moléculas de agua y de CO₂ hasta reunir **10 átomos de hidrógeno** y **11 de oxígeno**.', { hasta: r => r.H === 10 && r.O === 11, sol: { a: 5, b: 3 }, predice: pre('En $3H_2O$, ¿cuántos átomos de hidrógeno hay?', ['2', '3', '6'], 2, 'Son tres moléculas y cada una trae dos hidrógenos: tres por dos.') }, 'El hidrógeno solo viene en el agua: 5 moléculas. Dan 5 oxígenos y los otros 6 vienen de 3 de CO₂.')] });
  inmSuma('icf-cn-particulas-2', { 'Paso a paso: lo disuelto pasa el filtro': [inmHaz('filtro', 'El agua trae arena, barro y sal disuelta. Cierra los **poros** hasta que no se cuele nada de arena **ni de barro**.', { hasta: r => r.ar === 0 && r.ba === 0, sol: { p: 20 }, predice: pre('Con un filtro de papel muy fino, ¿se puede sacar la sal disuelta?', ['Sí, si el papel es bien fino', 'No, la sal pasa con el agua', 'Se queda la mitad'], 1, 'Disuelta, la sal queda en partículas sueltas, miles de veces más pequeñas que los poros del papel.') }, 'Filtrar separa por tamaño. Para sacar lo disuelto hay que evaporar el agua.')] });
  inmSuma('icf-cn-particulas-3', { 'Hasta empatar': [inmHaz('empate', 'Los bloques son iguales. Cambia sus temperaturas para que terminen a **50 °C** y el calor pase **de B hacia A**.', { hasta: (r, v) => r.F === 50 && v.B > v.A, sol: { A: 20, B: 80 }, predice: pre('Un bloque a 60 °C toca a otro igual, a 20 °C. ¿A cuánto terminan?', ['Los dos a 80 °C', 'Los dos a 40 °C', 'Uno a 20 °C y el otro a 60 °C'], 1, 'Uno baja lo mismo que el otro sube, hasta que quedan iguales: en la mitad del camino.') }, 'Las dos curvas se acercan rápido al principio y lento al final. Cuando se juntan, ya no pasa calor.')] });
})();
;
//#archivo js/explora-inmersa-cn3.js
// Laboratorios inmersivos de Ciencias del Preicfes, tercera tanda: Dentro de la célula, La célula y Herencia (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util;

  // ---- Un microscopio que acerca: cada paso, el campo mide la mitad.
  const COSAS = [['cabello', 80], ['célula de cebolla', 50], ['glóbulo rojo', 7], ['bacteria', 2], ['virus', 0.1]];
  const campo = z => 200 / 2 ** z, um = x => `${N(x, x < 1 ? 2 : x < 10 ? 1 : 0)} µm`;
  G.microscopio = {
    titulo: 'Un microscopio que se acerca cada vez más', v: { z: 0 }, mandos: { z: { n: 'Acercamientos', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ w: campo(v.z), x: 2 ** v.z }), lee: (v, r) => `$200 \\div 2^{${v.z}} = ${N(r.w, 2)}\\ \\text{µm}$ de campo`,
    dice: (v, r) => { const q = COSAS.filter(([, d]) => d <= r.w && d >= r.w / 20).map(x => x[0]); return (q.length ? `En este campo se reconoce: ${q.join(', ')}.` : 'Lo grande ya no cabe en el campo y lo pequeño todavía es un punto.') + (v.z >= 8 ? ' Con luz ya no se ve tan pequeño: es un microscopio electrónico.' : ''); },
    datos: (v, r) => [{ n: 'Ancho del campo', x: um(r.w), c: 'a' }, { n: 'Más cerca', x: `${N(r.x, 0)} ${r.x === 1 ? 'vez' : 'veces'}`, c: 'c' }, { n: 'El virus ocupa', x: `${N(10 / r.w, r.w > 10 ? 2 : 0)} %`, c: 'd' }],
    aspecto: 1.3, camara: { en: [0, 1.4, 10.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { g: [] }; T.toro({ r: 4.1, grosor: 0.12, c: 'gris', metal: 0.6, en: [0, 0, -0.4] });
      const P = [[-0.45, 0, 0], [0.12, 0, 0], [0, 0.1, 0], [0, -0.1, 0], [0, 0, 0]];   // su lugar, en tamaños propios
      COSAS.forEach(([n, d], k) => {
        const o = T.grupo(), I = T.grupo({ dentro: o, en: P[k] });
        if (k === 0) { T.cilindro({ r: 0.5, h: 9, c: 'n1', dentro: I, rugoso: 0.9, sombra: false }); for (let j = 0; j < 16; j++) T.toro({ r: 0.505, grosor: 0.018, c: 'gris', rot: [Math.PI / 2 + 0.12, 0, 0], en: [0, -3.8 + j * 0.5, 0], dentro: I, sombra: false }); }
        if (k === 1) { T.caja({ t: [1, 0.7, 0.5], c: 'd1', opac: 0.28, dentro: I, sombra: false }); T.esfera({ r: 0.13, c: 'a', en: [-0.25, 0.1, 0.05], dentro: I }); }
        if (k === 2) K.torno([[0, 0.05], [0.2, 0.07], [0.38, 0.14], [0.48, 0.1], [0.5, 0], [0.48, -0.1], [0.38, -0.14], [0.2, -0.07], [0, -0.05]], { c: 'bad', dentro: I, rot: [1.1, 0, 0.3] });
        if (k === 3) { T.cilindro({ r: 0.2, h: 0.6, c: 'c', dentro: I, rot: [0, 0, 1.2] }); for (const s of [-1, 1]) T.esfera({ r: 0.2, c: 'c', en: [s * 0.28, -s * 0.108, 0], dentro: I }); }
        if (k === 4) { T.esfera({ r: 0.36, c: 'a', dentro: I }); for (let j = 0; j < 24; j++) { const y = 1 - 2 * (j + 0.5) / 24, q = Math.sqrt(1 - y * y), a = j * 2.4; T.esfera({ r: 0.055, c: 'b', en: [0.44 * q * Math.cos(a), 0.44 * y, 0.44 * q * Math.sin(a)], dentro: I }); } }
        o.userData.e = T.etiqueta(n, { obj: o, off: [0, 0, 0] }); c.g.push([o, d, I]);
        // Cada cosa se dibuja encima de la que es más grande, y la que ya no cabe se desvanece: así ninguna tapa a otra.
        let primera = true; c.m = c.m || []; c.m[k] = []; o.traverse(m => { if (!m.isMesh) return; m.renderOrder = k + 1; m.material.transparent = true; c.m[k].push([m.material, m.material.opacity]); if (primera) { primera = false; m.frustumCulled = false; m.onBeforeRender = q => q.clearDepth(); } });
      }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const z = U.va(c, 'z', v.z, dt, 4), w = 200 / 2 ** z;
      c.g.forEach(([o, d, I], k) => { const s = d / w * 8, op = Math.max(0, Math.min(1, (18 - s) / 9)); o.visible = s > 0.04 && op > 0; o.scale.setScalar(s); I.rotation.y = k > 1 ? t * 0.3 : 0; c.m[k].forEach(([m, x]) => { m.opacity = x * op; }); const e = o.userData.e; e.ver(s > 0.25 && s < 9); e.off = [0, Math.min(3.4, s * 0.55 + 0.25), 0]; });
    },
    grafs: (v, r) => [{ x: { n: 'Acercamientos', de: 0, a: 10, paso: 1 }, y: { n: 'Campo (µm)', de: 0, a: 200, paso: 50 }, curvas: [{ p: INM.curva(campo, 0, 10), c: 'a' }], asas: [{ k: 'z', en: [v.z, r.w], c: 'a', de: x => x }] }],
  };

  // ---- Una mitocondria trabajando: más esfuerzo, más oxígeno, más CO₂. Persona de unos 60 kg.
  const VO = [[0, 0.2], [3, 0.5], [6, 0.8], [9, 2], [12, 2.6]], gasto = s => { const i = Math.min(3, Math.floor(s / 3)), [a, p] = VO[i], [b, q] = VO[i + 1]; return p + (q - p) * (s - a) / (b - a); };
  G.mitocondria = {
    titulo: 'Una mitocondria de un músculo, por dentro', v: { s: 0 }, mandos: { s: { n: 'Rapidez del corredor', u: 'km/h', min: 0, max: 12, paso: 1, c: 'd' } },
    calc: v => ({ o: gasto(v.s), veces: gasto(v.s) / 0.2 }), lee: (v, r) => `$${N(r.o, 1)} \\div 0.2 = ${N(r.veces, 1)}$ veces el reposo`,
    dice: (v, r) => (v.s === 0 ? 'En reposo la mitocondria no para: respiras hasta dormido.' : v.s <= 6 ? 'Caminando, el músculo pide más ATP y la mitocondria gasta más oxígeno.' : 'Corriendo entra mucho más oxígeno y sale mucho más CO₂: por eso jadeas.'),
    datos: (v, r) => [{ n: 'Oxígeno', x: `${N(r.o, 1)} L/min`, c: 'b' }, { n: 'CO₂ que sale', x: `${N(r.o, 1)} L/min`, c: 'n' }, { n: 'Frente al reposo', x: `${N(r.veces, 1)} veces`, c: 'd' }],
    aspecto: 1.7, camara: { en: [0.6, 3.6, 10], mira: [0, 0.2, 0] },
    monta(T, K) {
      const c = {}; T.esfera({ r: 1, c: 'a', opac: 0.16, esc: [3.3, 1.75, 1.6], sombra: false }); T.esfera({ r: 1, c: 'c', opac: 0.2, esc: [3.05, 1.52, 1.4], sombra: false });
      for (let k = 0; k < 6; k++) { const x = -2.1 + k * 0.84, h = 1.15 * Math.sqrt(1 - (x / 3.1) ** 2), s = k % 2 ? 1 : -1; T.caja({ t: [0.24, h * 1.7, 1.5], c: 'c', opac: 0.75, en: [x, s * h * 0.38, -0.1], redondo: 0.45 }); }
      c.o = K.nube(36, { r: 0.1, c: 'b' }); c.o2 = K.nube(36, { r: 0.1, c: 'b' }); c.co = K.nube(36, { r: 0.1, c: 'gris' }); c.atp = K.nube(48, { r: 0.12, c: 'oro', brillo: true }); c.f = 0;
      T.etiqueta('O₂', { en: [-4.3, 1.3, 0] }); T.etiqueta('CO₂', { en: [4.3, 1.3, 0] }); T.etiqueta('ATP', { en: [0, -2.4, 0] }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const q = U.va(c, 'q', r.o, dt), n = Math.round(4 + q * 12); c.f += dt * (0.12 + q * 0.14);
      for (let k = 0; k < 36; k++) { const u = (az(k, 1) + c.f) % 1, y = -0.8 + 1.6 * az(k, 2), z = -0.7 + 1.4 * az(k, 3), on = k < n ? 1 : 0, x = -4.6 + 4.4 * u; c.o.pon(k, x, y, z, on); c.o2.pon(k, x + 0.15, y + 0.08, z, on); c.co.pon(k, 0.3 + 4.3 * u, -y, z, on); }
      for (let k = 0; k < 48; k++) { const u = (az(k, 4) + c.f * 1.2) % 1; c.atp.pon(k, -2.2 + 4.4 * az(k, 5), -0.4 - 2 * u, 0.9 * (az(k, 6) - 0.3), k < n * 1.33 ? 1 - 0.5 * u : 0); } for (const k of ['o', 'o2', 'co', 'atp']) c[k].lista();
    },
    grafs: (v, r) => [{ x: { n: 'Rapidez (km/h)', de: 0, a: 12, paso: 3 }, y: { n: 'Oxígeno (L/min)', de: 0, a: 3, paso: 0.5 }, curvas: [{ p: VO, c: 'b' }], asas: [{ k: 's', en: [v.s, r.o], c: 'b', de: x => x }] }],
  };

  // ---- Una planta acuática que suelta burbujas: primero manda la luz y después lo que falta (CO₂).
  const TOPE = { 1: 24, 2: 36, 3: 42 }, burb = (L, c) => Math.min(0.6 * L, TOPE[c]);
  G.burbujas = {
    titulo: 'Una planta de acuario frente a una lámpara', v: { L: 20, c: 1 }, mandos: { L: { n: 'Luz', u: '%', min: 0, max: 100, paso: 5, c: 'd' }, c: { n: 'CO₂ en el agua', u: 'veces', min: 1, max: 3, paso: 1, c: 'a' } },
    calc: v => ({ b: burb(v.L, v.c), tope: TOPE[v.c], llena: 0.6 * v.L >= TOPE[v.c] }), lee: (v, r) => `Burbujas por minuto: $${N(r.b, 0)}$ de un tope de $${r.tope}$`,
    dice: (v, r) => (v.L === 0 ? 'A oscuras no hay fotosíntesis: no salen burbujas.' : r.llena ? 'Ya sobra luz: ahora el ritmo lo pone el CO₂.' : 'Falta luz: con un poco más, más burbujas.'),
    datos: (v, r) => [{ n: 'Burbujas', x: `${N(r.b, 0)} por min`, c: 'b' }, { n: 'Luz', x: `${v.L} %`, c: 'd' }, { n: 'Lo que manda', x: r.llena ? 'el CO₂' : 'la luz', c: 'a' }],
    aspecto: 1.45, camara: { en: [1.4, 3.6, 10], mira: [0.2, 1.8, 0] },
    monta(T, K) {
      K.mesa(8.6, 4.4); const c = {}; c.v = U.vaso(T, K, { r: 1.5, h: 3.7, en: [1.3, 0, 0], opac: 0.25 }); c.v.nivel(3.3);
      for (let j = 0; j < 5; j++) { const x = 0.7 + j * 0.3, z = 0.35 * Math.sin(j * 2), h = 1.7 + 0.6 * az(j, 1); T.tubo([[x, 0.1, z], [x + 0.08, h / 2, z + 0.1], [x - 0.03, h, z]], { c: 'c3', r: 0.04 }); for (let k = 0; k < 9; k++) { const y = 0.35 + k * h / 9.5, a = k * 2.1 + j; T.esfera({ r: 0.2, c: k % 2 ? 'c' : 'd', esc: [1, 0.18, 0.38], rot: [0, a, 0.4], en: [x + 0.16 * Math.cos(a), y, z - 0.16 * Math.sin(a)] }); } }
      K.varilla([-3.2, 0, 0], [-3.2, 2.4, 0], 0.08, { metal: 0.6 }); T.cono({ r: 0.75, h: 0.9, c: 'a', en: [-2.9, 2.5, 0], rot: [0, 0, 1.75] }); c.h = K.halo('oro', 1, [-2.45, 2.4, 0]); c.haz = T.cono({ r: 1.4, h: 3.4, c: 'oro', opac: 0.1, brillo: true, en: [-0.95, 2.15, 0], rot: [0, 0, 1.65], sombra: false });
      c.b = K.nube(50, { r: 0.09, c: 'blanco' }); c.co = K.nube(36, { r: 0.055, c: 'gris' }); c.f = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      const L = U.va(c, 'L', v.L / 100, dt), b = U.va(c, 'q', r.b, dt); c.h.scale.setScalar(0.3 + 2.4 * L); c.h.visible = L > 0.02; c.haz.material.opacity = 0.2 * L; c.f += dt * 0.28;
      for (let k = 0; k < 50; k++) { const u = (az(k, 1) + c.f) % 1, x = 0.7 + 1.2 * az(k, 2), y = 1.2 + 2.2 * u; c.b.pon(k, x + 0.06 * Math.sin(u * 20 + k), y, -0.3 + 0.6 * az(k, 3), k < b * 1.15 ? 0.5 + 0.7 * u : 0); }
      for (let k = 0; k < 36; k++) { const a = az(k, 4) * 6.28 + t * 0.1, q = 1.2 * Math.sqrt(az(k, 5)); c.co.pon(k, 1.3 + q * Math.cos(a), 0.3 + 2.8 * zig(az(k, 6) + t * 0.03), q * Math.sin(a), k < v.c * 12 ? 1 : 0); } c.b.lista(); c.co.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Luz (%)', de: 0, a: 100, paso: 20 }, y: { n: 'Burbujas por minuto', de: 0, a: 50, paso: 10 }, curvas: [1, 2, 3].map(k => ({ p: [[0, 0], [TOPE[k] / 0.6, TOPE[k]], [100, TOPE[k]]], c: k === v.c ? 'a' : 'b', cls: k === v.c ? undefined : 'fan', n: `CO₂ × ${k}`, en: [100, TOPE[k] + (k === 3 ? 1.5 : 0)] })), asas: [{ k: 'L', en: [v.L, r.b], c: 'a', de: x => x }] }],
  };

  // ---- Una enzima de la saliva: su bolsillo solo encaja si no hace demasiado calor ni hay mucha acidez.
  const fT = T => (T <= 37 ? 2 ** ((T - 37) / 10) : Math.max(0, 1 - ((T - 37) / 23) ** 2)), fP = p => Math.max(0, 1 - ((p - 7) / 3) ** 2);
  G.enzima = {
    titulo: 'Una enzima de la saliva que corta almidón', v: { T: 10, p: 5 }, mandos: { T: { n: 'Temperatura', u: '°C', min: 0, max: 80, paso: 1, c: 'd' }, p: { n: 'pH', u: '', min: 3, max: 11, paso: 0.5, c: 'a' } },
    calc: v => ({ e: 100 * fT(v.T) * fP(v.p), rota: Math.min(1, Math.max(0, (v.T - 40) / 20) + Math.min(1, Math.abs(v.p - 7) / 3) ** 2) }), lee: (v, r) => `Trabaja al $${N(r.e, 0)}\\,\\%$ de su máximo`,
    dice: (v, r) => (v.T >= 60 ? 'El calor la deformó: el almidón ya no encaja. Esa ya no se arregla: cada prueba usa una enzima nueva.' : r.e >= 90 ? 'Encaja y choca seguido con el almidón: trabaja a tope.' : fP(v.p) < fT(v.T) ? `El medio está ${fP(v.p) < 0.6 ? 'muy' : 'algo'} ${v.p < 7 ? 'ácido' : 'básico'} para ella: su bolsillo cambia de forma.` : v.T < 37 ? 'Encaja bien, pero con frío todo se mueve despacio.' : 'Pasó de su punto: el bolsillo empieza a deformarse.'),
    datos: (v, r) => [{ n: 'Actividad', x: `${N(r.e, 0)} %`, c: 'c' }, { n: 'Temperatura', x: `${v.T} °C`, c: 'd' }, { n: 'pH', x: N(v.p), c: 'a' }],
    aspecto: 1.35, camara: { en: [1.2, 3, 9.5], mira: [0, 0.6, 0] },
    monta(T, K) {
      const c = { b: [] }; for (let k = 0; k < 46; k++) { const a = 0.75 + (k % 23) / 22 * 4.78, j = k >= 23, q = 1.55 + 0.35 * az(k, 1); c.b.push({ m: T.esfera({ r: 0.42 + 0.16 * az(k, 2), c: j ? 'c' : 'c3', rugoso: 0.6 }), p: [q * Math.sin(a), q * Math.cos(a) - 0.1, j ? 0.35 : -0.35], d: [az(k, 3) - 0.5, az(k, 4) - 0.5, az(k, 5) - 0.5] }); }
      c.s = K.nube(4, { r: 0.4, c: 'a' }); c.l = K.nube(24, { r: 0.24, c: 'a1' }); c.f = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      const q = U.va(c, 'q', r.rota, dt, 4); c.f += dt * (0.02 + 0.5 * r.e / 100); const tem = (0.015 + v.T * 0.0007);
      c.b.forEach((b, k) => b.m.position.set(b.p[0] * (1 - 0.32 * q) + b.d[0] * 2.3 * q + tem * Math.sin(t * 9 + k), b.p[1] * (1 - 0.32 * q) + b.d[1] * 2.3 * q + tem * Math.sin(t * 11 + k * 2), b.p[2] + b.d[2] * q));
      const u = c.f % 1, roto = r.e < 1, y = roto ? 3 + 0.2 * Math.sin(t * 2) : u < 0.4 ? 3.6 - 3.1 * (u / 0.4) : u < 0.55 ? 0.5 : 0.5 + 3.4 * ((u - 0.55) / 0.45), sep = roto || u < 0.5 ? 0 : (u - 0.5) * 3.4;
      for (let k = 0; k < 4; k++) c.s.pon(k, (k - 1.5) * 0.42 + (k < 2 ? -sep : sep), y, 0, 0.75); c.s.lista(); for (let k = 0; k < 24; k++) { const w = c.f * 0.4 + az(k, 7); c.l.pon(k, -4 + 8 * zig(w), 2.4 + 1.8 * az(k, 8), -2 + 3 * az(k, 9), 0.6); } c.l.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Temperatura (°C)', de: 0, a: 80, paso: 20 }, y: { n: 'Actividad (%)', de: 0, a: 100, paso: 25 }, curvas: [{ p: INM.curva(T => 100 * fT(T), 0, 80), c: 'd', cls: 'fan' }, { p: INM.curva(T => 100 * fT(T) * fP(v.p), 0, 80), c: 'd' }], asas: [{ k: 'T', en: [v.T, r.e], c: 'd', de: x => x }] },
      { x: { n: 'pH', de: 3, a: 11, paso: 1 }, y: { n: 'Actividad (%)', de: 0, a: 100, paso: 25 }, curvas: [{ p: INM.curva(p => 100 * fT(v.T) * fP(p), 3, 11), c: 'a' }], asas: [{ k: 'p', en: [v.p, r.e], c: 'a', de: x => x }] }],
  };

  // ---- Una célula en forma de cubo: el alimento entra por la membrana y alcanza 1.5 µm.
  const come = L => (L <= 3 ? 1 : 1 - ((L - 3) / L) ** 3);
  G.cubocelula = {
    titulo: 'Una célula en forma de cubo, cortada por la mitad', v: { L: 8 }, mandos: { L: { n: 'Lado de la célula', u: 'µm', min: 1, max: 8, paso: 1, c: 'a' } },
    calc: v => ({ A: 6 * v.L ** 2, V: v.L ** 3, q: 6 / v.L, f: come(v.L) }), lee: (v, r) => `$${r.A} \\div ${r.V} = ${N(r.q, 2)}$ de membrana por cada µm³`,
    dice: (v, r) => (r.f === 1 ? (v.L === 3 ? 'El alimento llega justo hasta el centro. Un poco más grande y el centro pasa hambre.' : 'Le sobra membrana: todo el interior se alimenta.') : `El centro queda lejos de la membrana: ${N(100 - 100 * r.f, 0)} % del interior no recibe alimento.`),
    datos: (v, r) => [{ n: 'Membrana', x: `${r.A} µm²`, c: 'c' }, { n: 'Interior', x: `${r.V} µm³`, c: 'a' }, { n: 'Alimentado', x: `${N(100 * r.f, 0)} %`, c: 'd' }],
    aspecto: 1.2, camara: { en: [5, 4.6, 9], mira: [0, 1.9, 0] },
    monta(T, K) { K.mesa(7, 6); const c = {}; c.m = T.caja({ t: [1, 1, 0.5], c: 'c', opac: 0.3, redondo: 0.02, sombra: false }); c.a = T.caja({ t: [1, 1, 0.5], c: 'd', opac: 0.55, redondo: 0.02 }); c.h = T.caja({ t: [1, 1, 0.5], c: 'n', redondo: 0.02 }); c.p = K.nube(70, { r: 0.07, c: 'oro' }); return c; },
    cuadro(c, v, r, t, dt) {
      const L = U.va(c, 'L', v.L, dt) * 0.48, d = 1.5 * 0.48, H = Math.max(0, L - 2 * d), y = 0.05 + L / 2; c.m.scale.set(L, L, L); c.m.position.set(0, y, 0); c.a.scale.set(L * 0.985, L * 0.985, L * 0.985); c.a.position.set(0, y, -0.02);
      c.h.visible = H > 0.02; c.h.scale.set(Math.max(0.01, H), Math.max(0.01, H), Math.max(0.01, H + 2 * d) * 0.5); c.h.position.set(0, y, L * 0.125 + 0.02);
      for (let k = 0; k < 70; k++) { const l = k % 4, u = (az(k, 1) + t * 0.18) % 1, s = (az(k, 2) - 0.5) * L, q = L / 2 + 0.7 - u * (0.7 + Math.min(d, L / 2)); c.p.pon(k, l === 0 ? q : l === 1 ? -q : s, y + (l === 2 ? q : l === 3 ? -Math.min(q, L / 2) : s), L * 0.25 + 0.04, l === 3 && q > L / 2 ? 0 : 1); } c.p.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Lado (µm)', de: 0, a: 8, paso: 1 }, y: { n: 'Alimentado (%)', de: 0, a: 105, paso: 25 }, curvas: [{ p: INM.curva(L => 100 * come(L), 0.5, 8), c: 'd' }], asas: [{ k: 'L', en: [v.L, 100 * r.f], c: 'd', de: x => x }] }, { x: { n: 'Lado (µm)', de: 0, a: 8, paso: 1 }, y: { n: 'Crecen distinto', de: 0, a: 550, paso: 100 }, curvas: [{ p: INM.curva(L => 6 * L * L, 0, 8), c: 'c', n: 'membrana', en: [5.4, 235] }, { p: INM.curva(L => L ** 3, 0, 8), c: 'a', n: 'interior', en: [7.3, 480] }], punto: () => [[v.L, r.A, 'c'], [v.L, r.V, 'a']] }],
  };

  // ---- Un tubo del riñón: cuánta agua devuelve a la sangre según lo que tomaste y sudaste. 25 g de urea al día.
  G.rinon = {
    titulo: 'Un tubo del riñón junto a un vaso de sangre', v: { t: 2, s: 1.5 }, mandos: { t: { n: 'Agua que tomas', u: 'L/día', min: 1, max: 5, paso: 0.25, c: 'b' }, s: { n: 'Sudor', u: 'L/día', min: 0, max: 3, paso: 0.5, c: 'd' } },
    calc: v => { const o = Math.max(0.5, v.t - v.s); return { o, falta: Math.max(0, 0.5 - (v.t - v.s)), c: 25 / o }; }, lee: (v, r) => `$25\\ \\text{g} \\div ${N(r.o, 2)}\\ \\text{L} = ${N(r.c, 1)}\\ \\text{g/L}$`,
    dice: (v, r) => (r.falta ? `Al cuerpo le ${r.falta === 1 ? 'falta' : 'faltan'} ${N(r.falta, 2)} L: el riñón ahorra al máximo, pero no puede orinar menos de medio litro.` : r.c > 25 ? 'Hay poca agua: el riñón la devuelve a la sangre y la orina sale oscura.' : 'Sobra agua: el riñón la deja salir y la orina es clara.'),
    datos: (v, r) => [{ n: 'Orina', x: `${N(r.o, 2)} L/día`, c: 'b' }, { n: 'Urea en la orina', x: `${N(r.c, 0)} g/L`, c: 'a' }, { n: 'Agua que falta', x: `${N(r.falta, 2)} L`, c: 'd' }],
    aspecto: 1.4, camara: { en: [0.8, 3, 10.5], mira: [0, 1.9, 0] },
    monta(T, K) {
      const c = {}; T.piso({ y: 0 }); const tubo = [[-3, 4.1, 0], [-1.2, 4.1, 0], [-0.8, 3.6, 0], [-0.8, 1.1, 0], [-0.3, 0.6, 0], [0.2, 1.1, 0], [0.2, 3.4, 0], [0.8, 4, 0], [1.6, 3.7, 0], [1.8, 3, 0], [1.8, 1.9, 0]]; c.k = new T.THREE.CatmullRomCurve3(tubo.map(p => new T.THREE.Vector3(...p)));
      T.tubo(tubo, { c: 'oro', opac: 0.25, r: 0.27, sombra: false }); T.tubo([[-3, 2.6, -0.9], [-1, 2.4, -0.9], [0.8, 2.6, -0.9], [3, 2.4, -0.9]], { c: 'bad', opac: 0.35, r: 0.42, sombra: false }); T.etiqueta('sangre', { en: [-3, 3, -0.9] }); T.etiqueta('tubo del riñón', { en: [-2.4, 4.6, 0] });
      c.v = U.vaso(T, K, { r: 0.75, h: 1.6, en: [1.8, 0.02, 0], c: 'oro' }); c.a = K.nube(90, { r: 0.085, c: 'b' }); c.u = K.nube(26, { r: 0.1, c: 'oro' }); c.m = U.mezcla(K, 'blanco', 'oro'); return c;
    },
    cuadro(c, v, r, t, dt) {
      const o = U.va(c, 'o', r.o, dt), P = new c.k.points[0].constructor(), sale = Math.min(1, 0.1 + o / 5); c.v.nivel(0.1 + o * 0.28); c.v.l.material.color.copy(c.m(U.va(c, 'cc', r.c / 40, dt)));
      for (let k = 0; k < 90; k++) { const u = (az(k, 1) + t * 0.07) % 1, z = 0.35 + 0.35 * az(k, 2), vuelve = az(k, 3) > sale && u > z; c.k.getPointAt(Math.min(u, vuelve ? z : 1), P); const w = vuelve ? Math.min(1, (u - z) * 6) : 0, dx = (az(k, 4) - 0.5) * 0.3, dy = (az(k, 5) - 0.5) * 0.3; c.a.pon(k, P.x + dx + w * 0.9 + (vuelve ? (u - z) * 2.4 : 0), P.y + dy + (2.5 - P.y) * w, -0.9 * w + dy * 0.6, 1); }
      for (let k = 0; k < 26; k++) { c.k.getPointAt((az(k, 6) + t * 0.07) % 1, P); c.u.pon(k, P.x + (az(k, 7) - 0.5) * 0.25, P.y + (az(k, 8) - 0.5) * 0.25, 0.1); } c.a.lista(); c.u.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Agua que tomas (L/día)', de: 1, a: 5, paso: 1 }, y: { n: 'Urea (g/L)', de: 0, a: 55, paso: 10 }, curvas: [{ p: INM.curva(x => 25 / Math.max(0.5, x - v.s), 1, 5, 100), c: 'a' }], asas: [{ k: 't', en: [v.t, r.c], c: 'a', de: x => x }] }],
  };

  // ---- La doble hélice: cuánto hay de una base dice cuánto hay de las otras tres.
  G.helice = {
    titulo: 'Un tramo de ADN de 40 pares de bases', v: { A: 10 }, mandos: { A: { n: 'Adenina', u: '%', min: 5, max: 45, paso: 5, c: 'a' } },
    calc: v => ({ T: v.A, G: 50 - v.A, C: 50 - v.A, pares: v.A * 0.8, p2: v.A * 0.8 * 2 + (40 - v.A * 0.8) * 3 }), lee: (v, r) => `$${v.A} + ${r.T} + ${r.G} + ${r.C} = 100\\,\\%$`,
    dice: (v, r) => `Hay ${N(r.pares, 0)} pares A–T y ${N(40 - r.pares, 0)} pares G–C: donde hay una, enfrente está su pareja.`,
    datos: (v, r) => [{ n: 'A y T', x: `${v.A} % y ${v.A} %`, c: 'a' }, { n: 'G y C', x: `${r.G} % y ${r.G} %`, c: 'd' }, { n: 'Puentes de H', x: `${N(r.p2, 0)}`, c: 'c' }],
    aspecto: 0.95, camara: { en: [0, 1, 13], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { T, g: T.grupo({ rot: [0, 0, 0.18] }), q: [] }, h = (k, s) => { const a = k * 0.3 + (s ? Math.PI : 0); return [1.5 * Math.cos(a), -3.9 + k * 0.2, -1.5 * Math.sin(a)]; };
      for (const s of [0, 1]) T.tubo(Array.from({ length: 40 }, (_, k) => h(k, s)), { c: s ? 'b' : 'n1', r: 0.13, dentro: c.g, seg: 200 });
      for (let k = 0; k < 40; k++) { const a = h(k, 0), b = h(k, 1), m = a.map((x, i) => (x + b[i]) / 2), P = f => a.map((x, i) => x + (b[i] - x) * f); c.q.push({ i: K.varilla(a, P(0.47), 0.085, { c: 'a', dentro: c.g }), d: K.varilla(P(0.53), b, 0.085, { c: 'b', dentro: c.g }), o: az(k, 3), m }); }
      c.or = c.q.map((_, k) => k).sort((x, y) => c.q[x].o - c.q[y].o); c.et = ['A–T', 'G–C'].map((t, i) => T.etiqueta(t, { en: [i ? 2.7 : -2.7, 3.6, 0], c: i ? 'd' : 'a' })); return c;
    },
    cambia(c, v, r) { const n = Math.round(r.pares); c.or.forEach((k, j) => { const at = j < n, giro = az(k, 5) > 0.5, q = c.q[k], [x, y] = at ? ['a', 'b'] : ['d', 'oro']; [[q.i, giro ? y : x], [q.d, giro ? x : y]].forEach(([m, t]) => { c.tin ||= {}; const z = c.tin[t] ||= new m.material.color.constructor(c.T.tinta(t)); m.material.color.copy(z); m.material.emissive.copy(z); }); }); },
    cuadro(c, v, r, t, dt) { c.g.rotation.y += dt * 0.35; },
    grafs: (v, r) => [{ x: { n: 'Adenina (%)', de: 0, a: 50, paso: 10 }, y: { n: 'Las otras (%)', de: 0, a: 50, paso: 10 }, curvas: [{ p: [[0, 0], [50, 50]], c: 'b', n: 'T', en: [47, 45] }, { p: [[0, 50], [50, 0]], c: 'd', n: 'G y C', en: [11, 45] }], asas: [{ k: 'A', en: [v.A, r.T], c: 'b', de: x => x }], punto: () => [v.A, r.G, 'd'] }],
  };

  // ---- Guisantes de un cruce Aa × Aa: con pocos, cualquier cosa; con muchos, casi una cuarta parte.
  const GUI = Array.from({ length: 400 }, (_, k) => az(k + 11, 7) < 0.25), ACU = GUI.reduce((a, x) => (a.push((a.at(-1) || 0) + x), a), []), pct = n => 100 * ACU[n - 1] / n;
  G.guisantes = {
    titulo: 'La cosecha de un cruce Aa × Aa', v: { n: 4 }, mandos: { n: { n: 'Guisantes contados', u: '', min: 4, max: 400, paso: 4, c: 'a' } },
    calc: v => { let m = 0; for (let k = v.n; k <= 400; k++) m = Math.max(m, Math.abs(pct(k) - 25)); return { v: ACU[v.n - 1], p: pct(v.n), m }; }, lee: (v, r) => `$${r.v} \\div ${v.n} = ${N(r.p, 1)}\\,\\%$ verdes`,
    dice: (v, r) => (v.n < 20 ? 'Con tan pocos, un guisante más o menos cambia todo el porcentaje.' : r.m <= 3 ? 'Ya no se aleja: ronda el 25 % del cuadro.' : 'Todavía sube y baja bastante.'),
    datos: (v, r) => [{ n: 'Amarillos', x: `${v.n - r.v}`, c: 'a' }, { n: 'Verdes (aa)', x: `${r.v}`, c: 'c' }, { n: 'Verdes', x: `${N(r.p, 1)} %`, c: 'd' }],
    aspecto: 1.5, camara: { en: [0, 7.5, 7.6], mira: [0, 0, 0.2] },
    monta(T, K) { K.mesa(9, 6.2); T.caja({ t: [8.4, 0.12, 5.6], c: 'blanco', en: [0, 0.06, 0], propia: 0.25, redondo: 0.3 }); const c = { p: K.nube(400, { r: 0.13 }), y: Array(400).fill(3) }; GUI.forEach((g, k) => c.p.color(k, g ? 'c3' : 'oro')); return c; },
    cuadro(c, v, r, t, dt) { for (let k = 0; k < 400; k++) { const on = k < v.n; c.y[k] = on ? Math.max(0.25, c.y[k] - dt * (5 + 4 * az(k, 1))) : 3; const i = k % 25, j = Math.floor(k / 25); c.p.pon(k, -3.84 + i * 0.32, c.y[k], -2.4 + j * 0.32, on ? 1 : 0); } c.p.lista(); },
    grafs: (v, r) => [{ x: { n: 'Guisantes contados', de: 0, a: 400, paso: 100 }, y: { n: 'Verdes (%)', de: 0, a: 60, paso: 20 }, curvas: [{ p: Array.from({ length: Math.ceil(v.n / 2) }, (_, k) => [2 * k + 2, Math.min(60, pct(2 * k + 2))]), c: 'c' }], marcas: [{ y: 25, t: 'lo que dice el cuadro' }], asas: [{ k: 'n', en: [v.n, Math.min(60, r.p)], c: 'c', de: x => x }] }],
  };

  // ---- Barajar cromosomas: cada par se acomoda al azar, y cada par más duplica las combinaciones.
  G.baraja = {
    titulo: 'Los pares de cromosomas antes de separarse', v: { n: 1 }, mandos: { n: { n: 'Pares de cromosomas', u: '', min: 1, max: 8, paso: 1, c: 'a' } },
    calc: v => ({ g: 2 ** v.n }), lee: (v, r) => `$2^{${v.n}} = ${r.g}$ gametos distintos`, dice: (v, r) => (v.n === 1 ? 'Un solo par tiene dos maneras de acomodarse.' : `Cada par elige lado por su cuenta: ${Array(Math.min(4, v.n)).fill(2).join(' · ')}${v.n > 4 ? ' · …' : ''} da ${r.g}.`),
    datos: (v, r) => [{ n: 'Pares', x: `${v.n}`, c: 'a' }, { n: 'Gametos distintos', x: `${r.g}`, c: 'c' }, { n: 'Humanos: 23 pares', x: '8 millones', c: 'd' }],
    aspecto: 1.35, camara: { en: [0, 2.4, 10.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { p: [], ha: [] }; T.esfera({ r: 3.9, c: 'b1', opac: 0.1, esc: [1.25, 1, 0.5], sombra: false }); for (const s of [-1, 1]) { T.esfera({ r: 0.2, c: 'oro', en: [4.3 * s, 0, 0] }); }
      for (let k = 0; k < 8; k++) { const g = T.grupo(), h = 0.62 - k * 0.035; for (const s of [-1, 1]) for (const z of [-1, 1]) { K.varilla([s * 0.42 + z * 0.12, h, 0], [s * 0.42 - z * 0.12, -h, 0], 0.105, { c: s < 0 ? 'a' : 'c', dentro: g }); for (const e of [-1, 1]) T.esfera({ r: 0.105, c: s < 0 ? 'a' : 'c', en: [s * 0.42 + z * e * 0.12, e * h, 0], dentro: g }); } c.p.push({ g, a: 0, s: k % 2 }); for (const s of [-1, 1]) c.ha.push([K.varilla([4.3 * s, 0, 0], [0.5 * s, 1, 0], 0.012, { c: 'gris', opac: 0.6, sombra: false }), s, k]); }
      T.etiqueta('azules: de la madre', { en: [-2.2, 3.8, 0], c: 'a' }); T.etiqueta('verdes: del padre', { en: [2.2, 3.8, 0], c: 'c' }); c.t = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      c.t += dt; if (c.t > 1.7) { c.t = 0; c.b = (c.b || 0) + 1; c.p.forEach((p, k) => { p.s = az(k + c.b * 9, 3) > 0.5 ? 1 : 0; }); }
      const esc = v.n > 5 ? 0.72 : 0.95, alto = v.n > 5 ? 0.86 : 1.15; c.p.forEach((p, k) => { p.a += (p.s * Math.PI - p.a) * (1 - Math.exp(-dt * 6)); p.g.visible = k < v.n; p.g.rotation.y = p.a; p.g.scale.set(esc, esc * (v.n > 5 ? 0.62 : 0.8), esc); p.g.position.y = (k - (v.n - 1) / 2) * -alto; });
      c.ha.forEach(([m, s, k]) => { m.visible = k < v.n; const y = (k - (v.n - 1) / 2) * -alto, A = m.position.clone().set(4.3 * s, 0, 0), B = m.position.clone().set(0.4 * s, y, 0), d = B.clone().sub(A), n = d.length(); m.scale.y = n / m.geometry.parameters.height; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(m.position.clone().set(0, 1, 0), d.normalize()); });
    },
    grafs: (v, r) => [{ x: { n: 'Pares de cromosomas', de: 0, a: 8, paso: 1 }, y: { n: 'Gametos distintos', de: 0, a: 260, paso: 50 }, curvas: [{ p: Array.from({ length: 9 }, (_, k) => [k, 2 ** k]), c: 'c' }], asas: [{ k: 'n', en: [v.n, r.g], c: 'c', de: x => x }] }],
  };

  // ---- Pinzones y semillas: la población cambia porque unos dejan más crías, no porque a nadie le crezca el pico.
  const pico = (s, g) => 9 + (s - 9) * (1 - 0.72 ** g), CAMP = m => x => 100 * Math.exp(-((x - m) ** 2) / 1.28) / 2.005;   // desviación 0.8 mm
  G.pinzones = {
    titulo: 'Una población de pinzones y las semillas de su isla', v: { s: 9, g: 0 }, mandos: { s: { n: 'Pico que mejor abre las semillas', u: 'mm', min: 8, max: 13, paso: 1, c: 'd' }, g: { n: 'Generaciones', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ m: pico(v.s, v.g) }), lee: (v, r) => `Pico medio: de $9$ a $${N(r.m, 1)}\\ \\text{mm}$`,
    dice: (v, r) => (v.s === 9 ? 'Las semillas son las de siempre: el pico medio se queda igual.' : v.g === 0 ? 'Cambiaron las semillas, pero todavía no han nacido crías.' : `Los de pico ${v.s > 9 ? 'grueso' : 'fino'} comieron mejor y dejaron más crías con ese pico. Ningún adulto cambió.`),
    datos: (v, r) => [{ n: 'Pico medio', x: `${N(r.m, 1)} mm`, c: 'a' }, { n: 'Generaciones', x: `${v.g}`, c: 'c' }, { n: 'Semilla pide', x: `${v.s} mm`, c: 'd' }],
    aspecto: 1.6, camara: { en: [1.6, 3.4, 10], mira: [0, 1.2, 0] },
    monta(T, K) {
      K.mesa(9.6, 5); const c = { p: [] };
      for (let k = 0; k < 9; k++) { const i = k % 5, j = k < 5 ? 0 : 1, g = T.grupo({ en: [(i - (j ? 1.5 : 2)) * 1.85, 0.75 + (j ? 0.5 : 0), j ? -1.4 : 0.1], rot: [0, -0.65 + 0.3 * az(k, 2), 0] }), col = ['n1', 'gris'][k % 2]; T.esfera({ r: 0.5, c: col, esc: [1.15, 0.95, 0.9], dentro: g }); T.esfera({ r: 0.34, c: col, en: [0.38, 0.55, 0], dentro: g }); T.esfera({ r: 0.05, c: 'blanco', en: [0.55, 0.66, 0.24], dentro: g, brillo: true }); T.caja({ t: [0.6, 0.08, 0.28], c: 'n', en: [-0.72, 0.05, 0], rot: [0, 0, -0.25], dentro: g }); for (const z of [-0.14, 0.14]) K.varilla([0, -0.4, z], [0.04, -0.75 - (j ? 0.5 : 0), z], 0.03, { c: 'oro', dentro: g }); const b = T.cono({ r: 0.2, h: 0.5, c: 'oro', rot: [0, 0, -Math.PI / 2 - 0.12], en: [0.85, 0.52, 0], dentro: g }); c.p.push({ g, b, d: (k - 4) * 0.3 }); }
      c.sem = K.nube(60, { r: 0.1, c: 'd' }); c.m = 9; c.u = 1; return c;
    },
    cuadro(c, v, r, t, dt) {   // al pasar generaciones salen unos pájaros y entran otros, con su pico ya hecho: a ninguno le crece
      const s = U.va(c, 's', v.s, dt, 4); if (c.u >= 1 && r.m !== c.m) c.u = 0; if (c.u < 1) { const a = c.u; c.u = Math.min(1, a + dt * 1.6); if (a < 0.5 && c.u >= 0.5) c.m = r.m; } const ve = Math.max(0.001, Math.abs(1 - 2 * c.u));
      c.p.forEach(p => { p.g.scale.setScalar(ve); const q = (c.m + p.d) / 9; p.b.scale.set(q ** 2.4, 1 + (q - 1) * 0.5, q ** 2.4); }); for (let k = 0; k < 60; k++) c.sem.pon(k, -4.4 + 8.8 * az(k, 1), 0.06 + 0.06 * (s / 9), 1 + 1.2 * az(k, 2), (s / 9) ** 2.2); c.sem.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Grosor del pico (mm)', de: 6, a: 15, paso: 1 }, y: { n: 'Pinzones (%)', de: 0, a: 60, paso: 20 }, curvas: [{ p: INM.curva(CAMP(9), 6, 15, 90), c: 'b', cls: 'fan', n: 'al inicio', en: [8.6, 52] }, { p: INM.curva(CAMP(r.m), 6, 15, 90), c: 'a', cls: 'area' }, { p: INM.curva(CAMP(r.m), 6, 15, 90), c: 'a' }], punto: () => [r.m, CAMP(r.m)(r.m), 'a'] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-organelos-2', { 'Más esfuerzo, más respiración': [inmHaz('mitocondria', 'En reposo se gastan 0.2 L de oxígeno por minuto. Sube la **rapidez** hasta que el gasto sea **10 veces** mayor.', { hasta: r => Math.abs(r.veces - 10) < 0.01, sol: { s: 9 }, predice: pre('Al correr entra más oxígeno a las mitocondrias. ¿Qué pasa con el CO₂ que sale?', ['También aumenta', 'Queda igual', 'Disminuye'], 0, 'La misma reacción que gasta el oxígeno produce el CO₂: si una va más rápido, la otra también.') }, 'De caminar a correr la línea se empina: el músculo pide ATP y la mitocondria responde.')] });
  inmSuma('icf-cn-organelos-3', { 'Paso a paso: contar burbujas': [inmHaz('burbujas', 'Consigue **36 burbujas por minuto o más**. Prueba primero solo con la luz.', { hasta: r => r.b >= 36, sol: { L: 60, c: 2 }, predice: pre('Ya hay mucha luz y sigues subiéndola. ¿Qué pasa con las burbujas?', ['Siguen aumentando igual', 'Llegan a un tope', 'Se acaban'], 1, 'Cuando sobra luz, falta otra cosa: el CO₂. La planta no puede ir más rápido.') }, 'La parte inclinada la manda la luz; la parte plana, el CO₂. Para subir hay que dar lo que falta.')] });
  inmSuma('icf-cn-organelos-4', { 'El calor y la acidez': [inmHaz('enzima', 'Busca la temperatura y el **pH** en que esta enzima de la saliva trabaja al **90 % o más**.', { hasta: r => r.e >= 90, sol: { T: 37, p: 7 }, predice: pre('Si calentar de 10 a 37 °C la acelera, ¿qué pasa a 80 °C?', ['Va todavía más rápido', 'Se deforma y deja de trabajar', 'Queda igual que a 37 °C'], 1, 'El calor también sacude a la enzima: pierde su forma y el almidón ya no encaja.') }, 'Cerca de 37 °C y pH 7, como en la boca. En el ácido del estómago esta enzima deja de cortar.')] });
  inmSuma('icf-cn-celula-1', { 'Difusión: de donde hay más a donde hay menos': [inmHaz('cubocelula', 'En este modelo, el alimento se difunde solo 1.5 µm hacia adentro. Busca la célula **más grande** en la que llega a **todo** el interior.', { hasta: (r, v) => v.L === 3, sol: { L: 3 }, predice: pre('Si el lado de la célula se duplica, ¿cuánto crece su interior?', ['El doble', 'Cuatro veces', 'Ocho veces'], 2, 'El interior crece dos por dos por dos. La membrana crece solo cuatro veces: no alcanza.') }, 'Al crecer, el interior le gana a la membrana. Por eso las células son pequeñas y se dividen.')] });
  inmSuma('icf-cn-celula-2', { 'Más difícil: el riñón y el agua': [inmHaz('rinon', 'Hoy sudaste 1.5 L. **Toma agua** hasta que la orina tenga **20 g de urea por litro o menos**.', { mueve: ['t'], hasta: r => r.c <= 20, sol: { t: 2.75 }, predice: pre('Sudas mucho y tomas lo mismo de siempre. ¿Cómo sale la orina?', ['Más clara', 'Más oscura y poca', 'Igual'], 1, 'El riñón devuelve agua a la sangre para no perderla. La misma urea sale en menos agua.') }, 'La urea es la misma, 25 g. Lo que el riñón ajusta es el agua, y así la sangre se mantiene estable.')] });
  inmSuma('icf-cn-celula-3', { 'Las cuatro bases y sus parejas': [inmHaz('helice', 'Mueve la **adenina** hasta que la **guanina** sea el **20 %** de las bases, casi como en el ADN humano.', { hasta: r => r.G === 20, sol: { A: 30 }, predice: pre('En un ADN la adenina es el 10 %. ¿Cuánta timina hay?', ['10 %', '40 %', 'No se puede saber'], 0, 'Frente a cada A siempre hay una T: hay las mismas de una que de la otra.') }, 'A con T y G con C: basta con saber una para conocer las cuatro. $30 + 30 + 20 + 20 = 100$.')] });
  inmSuma('icf-cn-herencia-1', { 'Lo que se espera': [inmHaz('guisantes', 'El cuadro de Aa × Aa dice 25 % de verdes. Cuenta más **guisantes** hasta que el porcentaje ya no se aleje más de **3 puntos**.', { hasta: r => r.m <= 3, sol: { n: 200 }, predice: pre('El cuadro dice 1 de cada 4. En una vaina con 4 guisantes, ¿hay siempre un verde?', ['Sí, siempre uno', 'No, puede haber ninguno, uno o varios', 'Nunca hay verdes'], 1, 'Cada guisante es un sorteo aparte. La cuarta parte se nota cuando son muchos.') }, 'El cuadro da la probabilidad de cada hijo. Con muchos, el porcentaje se acerca a ella.')] });
  inmSuma('icf-cn-herencia-2', { 'Barajar: por qué cada gameto es distinto': [inmHaz('baraja', 'Cada par se acomoda al azar. Pon los **pares** que hacen falta para tener **64 gametos distintos**.', { hasta: r => r.g === 64, sol: { n: 6 }, predice: pre('Con 3 pares hay 8 gametos distintos. ¿Cuántos hay con 4?', ['9', '12', '16'], 2, 'El par nuevo tiene dos maneras de acomodarse, y cada una va con las ocho de antes.') }, 'Cada par duplica las combinaciones: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$. Por eso los hermanos no son iguales.')] });
  inmSuma('icf-cn-herencia-3', { 'La población cambia': [inmHaz('pinzones', 'Una sequía deja semillas grandes. Cambia las **semillas** y deja pasar **generaciones** hasta que el pico medio sea de **11 mm o más**.', { hasta: r => r.m >= 11, sol: { s: 12, g: 4 }, predice: pre('Solo quedan semillas duras. ¿Qué le pasa a cada pinzón adulto?', ['El pico le crece para abrirlas', 'Su pico no cambia; unos comen mejor que otros', 'Aprende a tener el pico grueso'], 1, 'El pico viene de nacimiento. Los que ya lo tenían grueso comen mejor y dejan más crías.') }, 'La curva entera se corrió: cambió la población, no cada pinzón.')] });
})();
;
//#archivo js/explora-inmersa-cn4.js
// Laboratorios inmersivos de Ciencias del Preicfes, cuarta tanda: Fuerzas, Materia, Ecosistemas, Calor y Átomo (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util, RAD = Math.PI / 180;

  // ---- Dos cuerdas halan una caja: la suma depende del ángulo entre ellas.
  G.cuerdas = {
    titulo: 'Dos cuerdas que halan la misma caja', v: { a: 0 }, mandos: { a: { n: 'Ángulo entre las cuerdas', u: '°', min: 0, max: 180, paso: 10, c: 'd' } },
    calc: v => ({ R: Math.sqrt(9 + 16 + 24 * Math.cos(v.a * RAD)) }), lee: (v, r) => (v.a === 0 ? '$3 + 4 = 7\\ \\text{N}$' : v.a === 180 ? '$4 - 3 = 1\\ \\text{N}$' : v.a === 90 ? '$\\sqrt{3^2 + 4^2} = 5\\ \\text{N}$' : `La suma es de $${N(r.R, 1)}\\ \\text{N}$`),
    dice: v => (v.a === 0 ? 'Halan hacia el mismo lado: las fuerzas se suman completas.' : v.a === 180 ? 'Halan en sentidos contrarios: se restan.' : v.a < 90 ? 'Halan casi hacia el mismo lado: se aprovecha buena parte de cada una.' : v.a === 90 ? 'En ángulo recto forman un triángulo de 3, 4 y 5.' : 'Cada una le quita a la otra parte de su esfuerzo.'),
    datos: (v, r) => [{ n: 'Cuerda A', x: '3 N', c: 'a' }, { n: 'Cuerda B', x: '4 N', c: 'c' }, { n: 'Fuerza neta', x: `${N(r.R, 1)} N`, c: 'd' }],
    aspecto: 1.35, camara: { en: [0, 8.2, 6.8], mira: [0.6, 0.2, 0] },
    monta(T, K) {
      K.mesa(10, 7); const c = { T, f: null }; T.caja({ t: [1.1, 0.8, 1.1], c: 'n1', en: [0, 0.42, 0], redondo: 0.1 }); T.toro({ r: 0.16, grosor: 0.05, c: 'gris', metal: 0.7, en: [0, 0.9, 0], rot: [Math.PI / 2, 0, 0] });
      c.pe = ['a', 'c'].map(col => { const g = T.grupo(); T.cilindro({ r: 0.2, r2: 0.28, h: 0.8, c: col, en: [0, 0.45, 0], dentro: g }); T.esfera({ r: 0.2, c: 'oro', en: [0, 1.05, 0], dentro: g }); return g; }); return c;
    },
    cambia(c, v, r) {
      if (c.f) c.f.forEach(o => c.T.quita(o)); const y = 0.95, b = v.a * RAD, e = 0.52, A = [3 * e, 0], B = [4 * e * Math.cos(b), -4 * e * Math.sin(b)], S = [A[0] + B[0], A[1] + B[1]];
      // se gira todo para que la fuerza total apunte siempre a la derecha
      const g = Math.atan2(S[1], S[0]), R = ([x, z]) => [x * Math.cos(g) + z * Math.sin(g), y, z * Math.cos(g) - x * Math.sin(g)], P = R(A), Q = R(B), W = R(S), sep = v.a === 0 ? 0.22 : 0;
      c.f = [c.T.flecha([0, y, -sep], [P[0], y, P[2] - sep], { c: 'a', r: 0.07 }), c.T.flecha([0, y, sep], [Q[0], y, Q[2] + sep], { c: 'c', r: 0.07 }), c.T.flecha([0, y + 0.12, 0], [W[0], y + 0.12, W[2]], { c: 'd', r: 0.1, brillo: true })];
      if (v.a % 180) c.f.push(c.T.linea([P, W], { c: 'gris', r: 0.02 }), c.T.linea([Q, W], { c: 'gris', r: 0.02 }));
      [P, Q].forEach((p, i) => { const q = (3 + i + 1.9) / (3 + i) * (v.a === 0 && i ? 1.12 : 1); const z = i ? sep : -sep, e = [p[0] * q, y, p[2] * q + z * 2]; c.pe[i].position.set(e[0], 0, e[2]); c.f.push(c.T.linea([[0, y, z], e], { c: 'oro', r: 0.025 })); });
    },
    grafs: (v, r) => [{ x: { n: 'Ángulo (°)', de: 0, a: 180, paso: 30 }, y: { n: 'Fuerza neta (N)', de: 0, a: 8, paso: 1 }, curvas: [{ p: INM.curva(a => Math.sqrt(25 + 24 * Math.cos(a * RAD)), 0, 180), c: 'd' }], asas: [{ k: 'a', en: [v.a, r.R], c: 'd', de: x => x }] }],
  };

  // ---- Separar alcohol y agua: la columna deja pasar solo lo que ya hierve a su temperatura. Modelo simple.
  G.destila = {
    titulo: 'Un destilador: balón, columna y tubo frío', v: { T: 60 }, dura: 6, mandos: { T: { n: 'Temperatura de la columna', u: '°C', min: 60, max: 110, paso: 5, c: 'd' } },
    calc: v => ({ al: v.T >= 78, ag: v.T >= 100 }), lee: (v, r) => `Alcohol: $78\\ °\\text{C}$. Agua: $100\\ °\\text{C}$. Columna: $${v.T}\\ °\\text{C}$`,
    dice: (v, r) => (!r.al ? 'Todavía no hierve ninguno de los dos: el vaso sigue vacío.' : r.ag ? 'Hierven los dos: en el vaso se vuelven a mezclar.' : 'Solo el alcohol se hace vapor. En el tubo frío vuelve a ser líquido y cae al vaso.'),
    datos: (v, r, t) => { const f = Math.min(1, t / 6); return [{ n: 'Alcohol en el vaso', x: `${N(r.al ? 40 * f : 0, 0)} mL`, c: 'a' }, { n: 'Agua en el vaso', x: `${N(r.ag ? 60 * f : 0, 0)} mL`, c: 'b' }, { n: 'Columna', x: `${v.T} °C`, c: 'd' }]; },
    aspecto: 1.45, camara: { en: [1, 4, 11], mira: [0, 2.3, 0] },
    monta(T, K) {
      K.mesa(9.5, 4.4); const c = {}, x = -2.6; K.torno([[0, 0], [0.7, 0.1], [1.15, 0.7], [1.1, 1.3], [0.6, 1.85], [0.3, 2.1], [0.3, 4.1], [0.36, 4.15]], { c: 'b1', opac: 0.2, en: [x, 0.7, 0], sombra: false });
      T.toro({ r: 0.95, grosor: 0.05, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0], en: [x, 0.95, 0] }); for (let k = 0; k < 3; k++) K.varilla([x + 0.95 * Math.cos(k * 2.1), 0.95, 0.95 * Math.sin(k * 2.1)], [x + 1.1 * Math.cos(k * 2.1), 0, 1.1 * Math.sin(k * 2.1)], 0.05, { metal: 0.6 });
      c.liq = T.esfera({ r: 1, c: 'c', opac: 0.55, en: [x, 1.35, 0], sombra: false }); T.cilindro({ r: 0.25, h: 0.35, c: 'n', en: [x, 0.17, 0] }); c.fl = [0, 1, 2].map(k => T.cono({ r: 0.14, h: 0.45, c: 'a1', brillo: true, opac: 0.7, en: [x + (k - 1) * 0.12, 0.5, 0], sombra: false }));
      T.tubo([[x, 4.6, 0], [x + 0.5, 4.55, 0], [2, 2.3, 0], [2.45, 1.95, 0]], { c: 'b1', opac: 0.35, r: 0.14, sombra: false }); T.cilindro({ r: 0.36, h: 2.7, c: 'b', opac: 0.25, en: [0.2, 3.35, 0], rot: [0, 0, 0.92], sombra: false }); T.etiqueta('agua fría', { en: [0.9, 4.1, 0] });
      c.v = U.vaso(T, K, { r: 0.75, h: 1.6, en: [2.5, 0, 0], c: 'a' }); K.varilla([x, 3.4, 0.3], [x, 4.9, 0.3], 0.06, { c: 'blanco' }); c.ter = K.varilla([x, 3.4, 0.32], [x, 4.4, 0.32], 0.045, { c: 'bad' });
      c.a = K.nube(40, { r: 0.09, c: 'a' }); c.g = K.nube(40, { r: 0.09, c: 'b' }); c.dentro = K.nube(50, { r: 0.08 }); for (let k = 0; k < 50; k++) c.dentro.color(k, k < 20 ? 'a' : 'b'); return c;
    },
    cuadro(c, v, r, t) {
      const f = Math.min(1, t / 6), x = -2.6, w = performance.now() / 1000, P = q => (q < 0.45 ? [x, 1.6 + 6.6 * q, 0] : q < 0.9 ? [x + 0.3 + (q - 0.45) * 10.6, 4.55 - (q - 0.45) * 5.7, 0] : [2.45, 1.95 - (q - 0.9) * 13, 0]);
      const cu = (nube, on, s) => { for (let k = 0; k < 40; k++) { const q = (az(k, s) + w * 0.13) % 1, vivo = on && f < 1 && q < f * 6, p = P(q), j = q < 0.9 ? 0.12 : 0.02; nube.pon(k, p[0] + j * (az(k, s + 1) - 0.5) * 2, p[1] + j * (az(k, s + 2) - 0.5) * 2, j * (az(k, s + 3) - 0.5) * 2, vivo ? (q > 0.45 ? 0.75 : 1) : 0); } nube.lista(); }; cu(c.a, r.al, 1); cu(c.g, r.ag, 11);
      const que = 1 - (r.al ? 0.4 * f : 0) - (r.ag ? 0.6 * f : 0); c.liq.scale.setScalar(Math.max(0.05, Math.cbrt(que) * 0.95)); c.liq.position.y = 0.8 + 0.72 * Math.cbrt(Math.max(0.001, que)); c.v.nivel(0.001 + ((r.al ? 0.4 : 0) + (r.ag ? 0.6 : 0)) * f * 1.35);
      for (let k = 0; k < 50; k++) { const q = k < 20 ? (r.al ? f : 0) : (r.ag ? f : 0), on = az(k, 9) >= q, a = az(k, 5) * 6.28 + w * 0.4, R = 0.75 * Math.cbrt(que) * Math.sqrt(az(k, 6)); c.dentro.pon(k, x + R * Math.cos(a), c.liq.position.y + (az(k, 7) - 0.5) * 0.9 * Math.cbrt(que) + 0.04 * Math.sin(w * 6 + k), R * Math.sin(a) * 0.8, on ? 1 : 0); } c.dentro.lista();
      const h = (v.T - 40) / 70; c.ter.scale.y = h; c.ter.position.y = 3.4 + h / 2; c.fl.forEach((o, k) => { o.scale.y = 0.5 + h + 0.15 * Math.sin(w * 15 + k * 2); });
    },
    grafs: (v, r) => [{ x: { n: 'Tiempo (min)', de: 0, a: 6, paso: 1 }, y: { n: 'En el vaso (mL)', de: 0, a: 60, paso: 20 }, curvas: [{ p: [[0, 0], [6, r.al ? 40 : 0]], c: 'a', cls: 'fan', n: 'alcohol', en: [5.9, r.al ? 38 : 8] }, { p: [[0, 0], [6, r.ag ? 60 : 0]], c: 'b', cls: 'fan', n: 'agua', en: [r.ag ? 4.6 : 4.2, r.ag ? 52 : 1] }], viva: (_, q, t) => { const f = Math.min(6, t); return [{ p: [[0, 0], [f, q.al ? 40 * f / 6 : 0]], c: 'a' }, { p: [[0, 0], [f, q.ag ? 10 * f : 0]], c: 'b' }]; }, punto: (_, q, t) => { const f = Math.min(6, t); return [[f, q.al ? 40 * f / 6 : 0, 'a'], [f, q.ag ? 10 * f : 0, 'b']]; } }],
  };

  // ---- Nitrato de potasio en 100 g de agua: al enfriar, lo que ya no cabe se vuelve cristal.
  const SOL = [[0, 13], [10, 21], [20, 32], [30, 46], [40, 64], [50, 85], [60, 110]], cabe = T => { const i = Math.min(5, Math.floor(T / 10)), [a, p] = SOL[i], [, q] = SOL[i + 1]; return p + (q - p) * (T - a) / 10; };
  G.cristales = {
    titulo: 'Un vaso donde nacen cristales', v: { T: 60, g: 110 }, mandos: { T: { n: 'Temperatura', u: '°C', min: 0, max: 60, paso: 10, c: 'd' }, g: { n: 'Nitrato que echaste', u: 'g', min: 10, max: 110, paso: 10, c: 'a' } },
    calc: v => { const s = cabe(v.T), d = Math.min(s, v.g); return { s, d, c: v.g - d }; }, lee: (v, r) => `$${v.g} - ${N(r.d, 0)} = ${N(r.c, 0)}\\ \\text{g}$ de cristales`,
    dice: (v, r) => (r.c > 0 ? 'Lo que no cabe disuelto se junta y forma cristales. La disolución queda saturada.' : r.d < r.s ? `Todo está disuelto y todavía cabrían ${N(r.s - r.d, 0)} g más.` : 'Está justo en el límite: saturada y sin cristales.'),
    datos: (v, r) => [{ n: 'Caben', x: `${N(r.s, 0)} g`, c: 'b' }, { n: 'Disuelto', x: `${N(r.d, 0)} g`, c: 'a' }, { n: 'Cristales', x: `${N(r.c, 0)} g`, c: 'c' }],
    aspecto: 1.15, camara: { en: [1.6, 3.8, 9.2], mira: [0, 1.9, 0] },
    monta(T, K) {
      K.mesa(6.5, 5); const c = { q: [] }; c.v = U.vaso(T, K, { r: 1.9, h: 3.7, c: 'b', opac: 0.3 }); c.v.nivel(3); c.p = K.nube(110, { r: 0.07, c: 'a' });
      for (let k = 0; k < 40; k++) { const a = az(k, 1) * 6.28, q = 1.45 * Math.sqrt(az(k, 2)), g = T.grupo({ en: [q * Math.cos(a), 0.15, q * Math.sin(a)], rot: [(az(k, 3) - 0.5) * 1.3, az(k, 4) * 3, (az(k, 5) - 0.5) * 1.3] }); T.cilindro({ r: 0.1, h: 0.6, c: 'c', opac: 0.9, en: [0, 0.3, 0], dentro: g, rugoso: 0.1 }); T.cono({ r: 0.1, h: 0.18, c: 'c1', en: [0, 0.69, 0], dentro: g, rugoso: 0.1 }); c.q.push({ g, s: 0 }); }
      c.hi = T.grupo(); for (let k = 0; k < 9; k++) T.caja({ t: [0.5, 0.5, 0.5], c: 'b1', opac: 0.5, redondo: 0.2, rot: [k, k * 2, 0], en: [2.35 * Math.cos(k * 0.7), 0.25, 2.35 * Math.sin(k * 0.7)], dentro: c.hi }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const n = r.c / 97 * 40; c.q.forEach((q, k) => { const m = Math.max(0, Math.min(1, n - k)); q.s += (m - q.s) * (1 - Math.exp(-dt * 2.5)); q.g.visible = q.s > 0.02; q.g.scale.setScalar(Math.max(0.01, q.s * (0.8 + 0.7 * az(k, 6)))); });
      const u = 0.3 + v.T / 60; for (let k = 0; k < 110; k++) { const a = az(k, 7) * 6.28 + t * 0.12 * u, q = 1.65 * Math.sqrt(az(k, 8)); c.p.pon(k, q * Math.cos(a), 0.3 + 2.6 * zig(az(k, 9) + t * 0.03 * u), q * Math.sin(a), k < r.d ? 1 : 0); } c.p.lista(); c.hi.visible = v.T < 30;
    },
    grafs: (v, r) => [{ x: { n: 'Temperatura (°C)', de: 0, a: 60, paso: 10 }, y: { n: 'Gramos en 100 g de agua', de: 0, a: 120, paso: 20 }, curvas: [{ p: SOL, c: 'b', n: 'lo que cabe', en: [50, 92] }, { p: [[v.T, r.d], [v.T, v.g]], c: 'c' }], asas: [{ k: 'T', en: [v.T, v.g], c: 'd', de: x => x }], punto: () => [v.T, r.d, 'a'] }],
  };

  // ---- Pumas, venados y pasto: quitar al de arriba llega hasta el de abajo. Modelo simple.
  G.cascada = {
    titulo: 'Un páramo con pumas, venados y pasto', v: { p: 0 }, mandos: { p: { n: 'Pumas', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ v: 140 - 12 * v.p, pa: 100 - 0.6 * (140 - 12 * v.p) }), lee: (v, r) => `${v.p} ${v.p === 1 ? 'puma' : 'pumas'} → ${r.v} venados → ${N(r.pa, 0)} % de pasto`,
    dice: (v, r) => (v.p <= 2 ? 'Casi sin pumas los venados se multiplican y pelan el pasto.' : r.pa < 70 ? 'Con más pumas hay menos venados, y el pasto empieza a volver.' : 'Los pumas no comen pasto, pero lo cuidan: mantienen a raya a los venados.'),
    datos: (v, r) => [{ n: 'Pumas', x: `${v.p}`, c: 'a' }, { n: 'Venados', x: `${r.v}`, c: 'd' }, { n: 'Suelo con pasto', x: `${N(r.pa, 0)} %`, c: 'c' }],
    aspecto: 1.7, camara: { en: [1, 6, 10], mira: [0, 0.3, 0] },
    monta(T, K) {
      T.caja({ t: [11, 0.4, 6.6], c: 'n1', en: [0, -0.22, 0], rugoso: 1, redondo: 0.2 }); const c = {}; c.h = K.nube(1500, { caja: [0.035, 0.3, 0.035], c: 'c', rugoso: 1, sombra: false }); for (let k = 0; k < 1500; k++) c.h.color(k, k % 3 ? 'c' : 'd3'); c.s = Array(1500).fill(0);
      const bicho = (col, e, puma) => { const g = T.grupo({ esc: e }); T.esfera({ r: 0.34, c: col, esc: [1.55, 0.85, 0.75], en: [0, 0.75, 0], dentro: g, rugoso: 0.9 }); T.esfera({ r: 0.2, c: col, esc: [1.15, 1, 0.85], en: [0.66, puma ? 0.92 : 1.28, 0], dentro: g, rugoso: 0.9 }); if (!puma) K.varilla([0.38, 0.85, 0], [0.62, 1.25, 0], 0.11, { c: col, dentro: g }); for (const x of [-0.3, 0.3]) for (const z of [-0.14, 0.14]) K.varilla([x, 0.7, z], [x, 0, z], puma ? 0.075 : 0.05, { c: col, dentro: g }); for (const z of [-0.12, 0.12]) T.cono({ r: 0.06, h: puma ? 0.12 : 0.24, c: col, en: [0.58, (puma ? 1.1 : 1.48), z], rot: [z * 4, 0, 0], dentro: g }); if (puma) T.tubo([[-0.5, 0.8, 0], [-0.85, 0.6, 0], [-1.1, 0.85, 0]], { c: col, r: 0.05, dentro: g }); return g; };
      // Un animal por especie y copias de cada pieza: así toda la manada son unas pocas llamadas de dibujo.
      const M4 = T.THREE.Matrix4, manada = (g, n) => { g.updateMatrixWorld(true); const inv = new M4().copy(g.matrixWorld).invert(), L = [], e = g.scale.x, m4 = new M4(), q = new M4(); g.traverse(m => { if (!m.isMesh) return; const I = new T.THREE.InstancedMesh(m.geometry, m.material, n); I.frustumCulled = false; L.push([I, new M4().multiplyMatrices(inv, m.matrixWorld)]); }); L.forEach(([I]) => T.pon(I, {})); g.visible = false;
        return { n, pon(k, x, z, giro, si) { m4.makeRotationY(giro).scale(new T.THREE.Vector3(e, e, e).multiplyScalar(si ? 1 : 0)).setPosition(x, 0, z); L.forEach(([I, b]) => I.setMatrixAt(k, q.multiplyMatrices(m4, b))); }, lista() { L.forEach(([I]) => { I.instanceMatrix.needsUpdate = true; }); } }; };
      c.v = manada(bicho('oro', 0.5, false), 35); c.u = manada(bicho('gris', 0.62, true), 10); return c;   // cada venado de la escena vale por 4
    },
    cuadro(c, v, r, t, dt) {
      const pa = U.va(c, 'pa', r.pa, dt, 2.5) / 100; for (let k = 0; k < 1500; k++) { const m = az(k, 3) < pa ? 0.7 + 0.6 * az(k, 4) : 0; c.s[k] += (m - c.s[k]) * (1 - Math.exp(-dt * 3)); c.h.pon(k, -5.3 + 10.6 * az(k, 1), 0.1 * c.s[k], -3.1 + 6.2 * az(k, 2), c.s[k]); } c.h.lista();
      const anda = (L, n, s, vel) => { for (let k = 0; k < L.n; k++) { const x = zig(az(k, s) + t * vel * (0.5 + az(k, s + 2))), z = az(k, s + 1), f = az(k, s) + t * vel * (0.5 + az(k, s + 2)); L.pon(k, -5 + 10 * x, -2.9 + 5.8 * z + 0.2 * Math.sin(t * 0.6 + k), f - Math.floor(f) < 0.5 ? 0 : Math.PI, k < n); } L.lista(); }; anda(c.v, Math.round(r.v / 4), 5, 0.012); anda(c.u, v.p, 9, 0.02);
    },
    grafs: (v, r) => [{ x: { n: 'Pumas', de: 0, a: 10, paso: 2 }, y: { n: 'Venados y pasto (%)', de: 0, a: 150, paso: 50 }, curvas: [{ p: [[0, 140], [10, 20]], c: 'd', n: 'venados', en: [0.6, 138], lado: 'start' }, { p: [[0, 16], [10, 88]], c: 'c', n: 'pasto', en: [9.9, 92] }], asas: [{ k: 'p', en: [v.p, r.pa], c: 'c', de: x => x }], punto: () => [v.p, r.v, 'd'] }],
  };

  // ---- El CO₂ del aire como una cuenta: lo que entra y lo que sacan bosques y mares. 1 ppm son unas 7.8 Gt de CO₂.
  const ppm = (v, a) => 420 + (v.e - v.s) / 7.8 * a;
  G.balance = {
    titulo: 'La Tierra y el CO₂ de su aire', v: { e: 40, s: 20 }, dura: 6, mandos: { e: { n: 'CO₂ que se emite', u: 'Gt/año', min: 0, max: 60, paso: 5, c: 'a' }, s: { n: 'Lo que retiran bosques y mares', u: 'Gt/año', min: 10, max: 25, paso: 5, c: 'c' } },
    calc: v => ({ q: v.e - v.s, f: ppm(v, 50) }), lee: (v, r) => `$${v.e} - ${v.s} = ${String(r.q)}\\ \\text{Gt}$ cada año`,
    dice: (v, r) => (r.q > 0 ? `Entra más de lo que sale: en 50 años habría ${N(r.f, 0)} partes por millón.` : r.q < 0 ? `Sale más de lo que entra: en 50 años bajaría a ${N(r.f, 0)}.` : 'Entra lo mismo que sale: la cantidad en el aire queda igual.'),
    datos: (v, r, t) => { const a = Math.min(50, t / 6 * 50); return [{ n: 'Año', x: `${N(a, 0)}`, c: 'c' }, { n: 'CO₂ en el aire', x: `${N(ppm(v, a), 0)} ppm`, c: 'a' }, { n: 'Balance al año', x: `${N(r.q, 0)} Gt`, c: 'd' }]; },
    aspecto: 1.25, camara: { en: [0, 3.4, 10.5], mira: [0, 0.3, 0] },
    monta(T, K) {
      const c = { g: T.grupo() }, V = T.THREE.Vector3; T.esfera({ r: 2.2, c: 'a', dentro: c.g, rugoso: 0.35 }); const en = (la, lo, r) => [r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), r * Math.cos(la) * Math.sin(lo)];
      // manchas de tierra firme (inventadas), bosques y fábricas
      c.arb = []; [[0.2, 0.3, 0.95], [0.75, 1.2, 0.8], [-0.5, 1.7, 0.7], [0.4, 3.1, 1], [-0.25, 4.2, 0.85], [0.85, 4.9, 0.8], [-0.8, 5.6, 0.6]].forEach(([la, lo, s], k) => {
        const m = T.esfera({ r: s, c: 'c3', dentro: c.g, rugoso: 1, esc: [1, 1, 0.16] }); m.position.set(...en(la, lo, 2.16)); m.lookAt(new V(...en(la, lo, 9)));
        for (let j = 0; j < 7; j++) { const a = la + (az(j, k) - 0.5) * s * 0.55, b = lo + (az(j, k + 9) - 0.5) * s * 0.55, p = en(a, b, 2.3), fab = j === 0, o = T.grupo({ dentro: c.g, en: p }); o.quaternion.setFromUnitVectors(new V(0, 1, 0), new V(...p).normalize()); if (fab) { T.caja({ t: [0.26, 0.2, 0.2], c: 'gris', en: [0, 0.08, 0], dentro: o }); T.cilindro({ r: 0.045, h: 0.4, c: 'gris', en: [0.06, 0.25, 0], dentro: o }); (c.fab ||= []).push(p); } else { T.cono({ r: 0.12, h: 0.34, c: 'd', en: [0, 0.16, 0], dentro: o }); c.arb.push(p); } }
      });
      c.co = K.nube(420, { r: 0.045, c: 'blanco', sombra: false }); c.su = K.nube(60, { r: 0.05, c: 'oro', dentro: c.g, sombra: false }); c.ba = K.nube(40, { r: 0.05, c: 'c1', dentro: c.g, sombra: false }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const w = performance.now() / 1000, n = Math.max(0, Math.min(420, (ppm(v, Math.min(50, t / 6 * 50)) - 250) * 1.02)); c.g.rotation.y = w * 0.12;
      for (let k = 0; k < 420; k++) { const y = 1 - 2 * (k * 0.618034 % 1), q = Math.sqrt(1 - y * y), a = k * 2.4 + w * (0.05 + 0.05 * az(k, 1)), R = 2.75 + 0.5 * az(k, 2); c.co.pon(k, R * q * Math.cos(a), R * y, R * q * Math.sin(a), k < n ? 1 : 0); } c.co.lista();
      const va = (nube, L, m, sube) => { for (let k = 0; k < nube.n; k++) { const p = L[k % L.length], u = (az(k, 5) + w * 0.4) % 1, f = 1 + 0.28 * (sube ? u : 1 - u) + 0.05; nube.pon(k, p[0] * f, p[1] * f, p[2] * f, k < m ? 1 : 0); } nube.lista(); }; va(c.su, c.fab, v.e, true); va(c.ba, c.arb, v.s * 1.6, false);
    },
    grafs: v => [{ x: { n: 'Años', de: 0, a: 50, paso: 10 }, y: { n: 'CO₂ (ppm)', de: 250, a: 750, paso: 100 }, curvas: [{ p: [[0, 420], [50, ppm(v, 50)]], c: 'a', cls: 'fan' }], marcas: [{ y: 420, t: 'hoy' }], viva: (_, r, t) => { const a = Math.min(50, t / 6 * 50); return [{ p: [[0, 420], [a, ppm(v, a)]], c: 'a' }]; }, punto: (_, r, t) => { const a = Math.min(50, t / 6 * 50); return [a, ppm(v, a), 'a']; } }],
  };

  // ---- Conejos en una isla: crecen o bajan hasta los que la comida alcanza a mantener (0.2 kg diarios cada uno).
  const cone = (v, t) => { const K = v.f / 0.2; return K / (1 + (K / v.n - 1) * Math.exp(-0.5 * t)); };
  G.isla = {
    titulo: 'Conejos en una isla con pasto', v: { n: 50, f: 90 }, dura: 6, mandos: { n: { n: 'Conejos al inicio', u: '', min: 50, max: 500, paso: 50, c: 'a' }, f: { n: 'Pasto que crece al día', u: 'kg', min: 20, max: 100, paso: 10, c: 'c' } },
    calc: v => ({ K: v.f / 0.2 }), lee: (v, r) => `$${v.f} \\div 0.2 = ${N(r.K, 0)}$ conejos`,
    dice: (v, r) => (v.n < r.K * 0.999 ? `Hay comida de sobra: nacen más de los que mueren hasta llegar a unos ${N(r.K, 0)}.` : v.n > r.K * 1.001 ? `La comida no alcanza: mueren más de los que nacen hasta quedar unos ${N(r.K, 0)}.` : 'Nacen tantos como mueren: la población no cambia.'),
    datos: (v, r, t) => { const a = Math.min(12, t * 2); return [{ n: 'Mes', x: `${N(a, 0)}`, c: 'c' }, { n: 'Conejos', x: `${N(cone(v, a), 0)}`, c: 'a' }, { n: 'La isla sostiene', x: `${N(r.K, 0)}`, c: 'd' }]; },
    aspecto: 1.5, camara: { en: [0.5, 5.6, 9], mira: [0, 0.1, 0] },
    monta(T, K) {
      const c = {}; T.cilindro({ r: 5.6, h: 0.1, c: 'a', opac: 0.5, en: [0, -0.32, 0], sombra: false }); T.cilindro({ r: 4.2, r2: 4.5, h: 0.5, c: 'oro', en: [0, -0.25, 0], rugoso: 1 }); T.cilindro({ r: 3.9, h: 0.1, c: 'c3', en: [0, 0, 0], rugoso: 1 });
      c.h = K.nube(700, { caja: [0.035, 0.24, 0.035], c: 'd', rugoso: 1, sombra: false }); c.b = K.nube(50, { r: 0.2, c: 'blanco' }); c.k = K.nube(50, { r: 0.13, c: 'blanco' }); c.o = K.nube(100, { caja: [0.05, 0.2, 0.035], c: 'blanco' }); c.s = Array(50).fill(0); return c;
    },
    cuadro(c, v, r, t, dt) {
      const f = U.va(c, 'f', v.f, dt), n = cone(v, Math.min(12, t * 2)) / 10, w = performance.now() / 1000; for (let k = 0; k < 700; k++) { const a = az(k, 1) * 6.28, q = 3.8 * Math.sqrt(az(k, 2)); c.h.pon(k, q * Math.cos(a), 0.14, q * Math.sin(a), k < f * 7 ? 0.6 + 0.6 * az(k, 3) : 0); } c.h.lista();
      for (let k = 0; k < 50; k++) { c.s[k] += ((k < n ? 1 : 0) - c.s[k]) * (1 - Math.exp(-dt * 6)); const a = k * 2.4 + 0.15 * Math.sin(w * 0.3 + k), q = 3.5 * Math.sqrt((k + 0.6) / 50), y = 0.2 + 0.22 * Math.max(0, Math.sin(w * 5 + k * 2)) * (az(k, Math.floor(w * 0.6)) > 0.6 ? 1 : 0), x = q * Math.cos(a), z = q * Math.sin(a), s = c.s[k]; c.b.pon(k, x, y, z, s); c.k.pon(k, x + 0.2, y + 0.17, z, s); for (const j of [0, 1]) c.o.pon(2 * k + j, x + 0.18, y + 0.36, z + (j ? 0.06 : -0.06), s); } c.b.lista(); c.k.lista(); c.o.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Meses', de: 0, a: 12, paso: 2 }, y: { n: 'Conejos', de: 0, a: 500, paso: 100 }, curvas: [{ p: INM.curva(t => cone(v, t), 0, 12), c: 'a' }], marcas: [{ y: r.K, t: r.K < 500 ? 'lo que la isla sostiene' : '' }], asas: [{ k: 'n', en: [0, v.n], c: 'a', de: (x, y) => y }], punto: (_, q, t) => [Math.min(12, t * 2), cone(v, Math.min(12, t * 2)), 'a'] }],
  };

  // ---- 100 g de agua, de aceite y de hierro reciben la misma energía. Calores en J por gramo y grado.
  const CAL = [['Agua', 4.2, 'b'], ['Aceite', 2, 'oro'], ['Hierro', 0.45, 'gris']];
  G.calienta3 = {
    titulo: 'Agua, aceite y hierro con la misma energía', v: { E: 0 }, mandos: { E: { n: 'Energía para cada uno', u: 'kJ', min: 0, max: 4.5, paso: 0.5, c: 'd' } },
    calc: v => ({ T: CAL.map(([, k]) => 20 + v.E * 10 / k) }), lee: (v, r) => `Aceite: $${N(v.E * 1000, 0)} \\div (100 \\cdot 2) = ${N(v.E * 5)}\\ °\\text{C}$ más`,
    dice: (v, r) => (v.E === 0 ? 'Los tres están a 20 °C y pesan lo mismo: 100 gramos.' : `Con la misma energía, el hierro va en ${N(r.T[2], 0)} °C y el agua apenas en ${N(r.T[0], 0)} °C.`),
    datos: (v, r) => CAL.map(([n, , c], k) => ({ n, x: `${N(r.T[k], 0)} °C`, c: ['b', 'd', 'a'][k] })),
    aspecto: 1.7, camara: { en: [1, 3.6, 10.5], mira: [0, 1.8, 0] },
    monta(T, K) {
      K.mesa(10, 4.4); const c = { t: [], f: [] }; CAL.forEach(([n, , col], k) => { const x = (k - 1) * 3; T.caja({ t: [1.9, 0.3, 1.7], c: 'n', metal: 0.4, en: [x, 0.15, 0] }); c.f.push(T.cilindro({ r: 0.72, h: 0.05, c: 'bad', brillo: true, en: [x, 0.32, 0] })); if (k < 2) { const u = U.vaso(T, K, { r: 0.78, h: 1.6, en: [x, 0.35, 0], c: col }); u.nivel(k ? 1.12 : 1.02); } else T.caja({ t: [0.62, 0.62, 0.62], c: 'gris', metal: 0.7, en: [x, 0.67, 0] }); T.etiqueta(n, { en: [x, 0.2, 1.2] }); K.varilla([x + 0.5, 0.75, 0], [x + 0.5, 3.9, 0], 0.11, { c: 'blanco', opac: 0.35, sombra: false }); T.esfera({ r: 0.17, c: 'bad', en: [x + 0.5, 0.8, 0] }); c.t.push(T.cilindro({ r: 0.065, h: 1, c: 'bad' })); }); return c;
    },
    cuadro(c, v, r, t, dt) { r.T.forEach((q, k) => { const h = 0.2 + U.va(c, 'h' + k, q, dt, 3) * 0.024; c.t[k].scale.y = h; c.t[k].position.set((k - 1) * 3 + 0.5, 0.8 + h / 2, 0); }); const e = U.va(c, 'e', v.E / 4.5, dt); c.f.forEach(o => { o.material.emissiveIntensity = 0.1 + e; }); },
    grafs: (v, r) => [{ x: { n: 'Energía (kJ)', de: 0, a: 4.5, paso: 0.5 }, y: { n: 'Temperatura (°C)', de: 0, a: 125, paso: 25 }, curvas: CAL.map(([n, k], i) => ({ p: [[0, 20], [4.5, 20 + 45 / k]], c: ['b', 'd', 'a'][i], n: n.toLowerCase(), en: [i === 2 ? 3.9 : 4.45, i === 2 ? 108 : i ? 20 + 45 / k + 6 : 8] })), asas: [{ k: 'E', en: [v.E, r.T[1]], c: 'd', de: x => x }], punto: () => [[v.E, r.T[0], 'b'], [v.E, r.T[2], 'a']] }],
  };

  // ---- El átomo de hidrógeno: bajar de un nivel a otro suelta luz de un solo color.
  const niv = n => -13.6 / n ** 2, COLOR = l => [[380, '#7a2bff'], [440, '#3a3cff'], [490, '#00c8e8'], [520, '#20d050'], [580, '#ffd400'], [620, '#ff8a00'], [700, '#ff2a2a']].find(([x]) => l <= x)?.[1] || '#ff2a2a', nom = l => (l < 380 ? 'ultravioleta, invisible' : l > 700 ? 'infrarroja, invisible' : l < 440 ? 'violeta' : l < 480 ? 'azul' : l < 510 ? 'azul verdosa' : 'roja');
  G.niveles = {
    titulo: 'Un átomo de hidrógeno que suelta luz', v: { i: 3, f: 1 }, mandos: { i: { n: 'Nivel de salida', u: '', min: 2, max: 6, paso: 1, c: 'a' }, f: { n: 'Nivel de llegada', u: '', min: 1, max: 5, paso: 1, c: 'c' } },
    calc: v => { const E = niv(v.i) - niv(v.f); return { E, l: E > 0 ? 1240 / E : null }; }, lee: (v, r) => (r.l ? `$E = ${N(r.E, 2)}\\ \\text{eV}$, onda de $${N(r.l, 0)}\\ \\text{nm}$` : 'No baja: no sale luz'),
    dice: (v, r) => (!r.l ? (v.i === v.f ? 'Se queda en su nivel: ni recibe ni suelta energía.' : 'Para subir de nivel el electrón tiene que recibir energía, no soltarla.') : `Cae del nivel ${v.i} al ${v.f} y suelta una luz ${nom(r.l)}.`),
    datos: (v, r) => [{ n: 'Salto', x: `${v.i} → ${v.f}`, c: 'a' }, { n: 'Energía', x: r.l ? `${N(r.E, 2)} eV` : '0 eV', c: 'd' }, { n: 'Luz', x: r.l ? nom(r.l).split(',')[0] : 'ninguna', c: 'c' }],
    aspecto: 1.35, camara: { en: [0, 5.5, 9.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { a: [], t: 0, K }; for (let n = 1; n <= 6; n++) { c.a.push(T.toro({ r: 0.55 + n * 0.58, grosor: 0.022, c: 'b', rot: [Math.PI / 2, 0, 0], sombra: false })); T.etiqueta(`${n}`, { en: [-(0.55 + n * 0.58), 0, 0], cls: 'num' }); }
      T.esfera({ r: 0.28, c: 'bad' }); T.etiqueta('+', { en: [0, 0, 0], cls: 'signo' }); c.e = T.esfera({ r: 0.17, c: 'a', brillo: true }); c.h = K.halo('b', 1, [0, 0, 0]); c.o = K.rastro(70, { r: 0.055, c: 'blanco', brillo: true }); return c;
    },
    cambia(c, v, r) { c.t = 0; c.inv = r.l && (r.l < 380 || r.l > 700); const k = r.l ? c.inv ? c.K.col('gris') : new c.e.material.color.constructor(COLOR(r.l)) : null; if (k) { for (let i = 0; i < 70; i++) c.o.color(i, k); c.h.material.color.copy(k); } c.a.forEach((o, n) => { o.scale.setScalar(1); o.material.emissiveIntensity = n + 1 === v.i || n + 1 === v.f ? 0.9 : 0.12; }); },
    cuadro(c, v, r, t, dt) {
      c.t = (c.t + dt) % 4; const R = n => 0.55 + n * 0.58, cae = Math.min(1, Math.max(0, (c.t - 1.2) / 0.25)), n = r.l ? v.i + (v.f - v.i) * cae : v.i, a = t * 2.2; c.e.position.set(R(n) * Math.cos(a), 0, R(n) * Math.sin(a));
      const s = (c.t - 1.4) * 4.2, on = r.l && s > 0; c.h.visible = on && c.t < 1.9; if (!on) c.g0 = null; else if (!c.g0) c.g0 = [c.e.position.x, c.e.position.z, a]; c.h.position.copy(c.e.position); c.h.scale.setScalar(Math.max(0.01, 1.8 - (c.t - 1.4) * 3));
      const L = r.l ? Math.max(0.22, Math.min(1.1, r.l / 700)) : 1; c.o.pinta(on ? Array.from({ length: 70 }, (_, k) => { const d = s - k * 0.04; if (d < 0 || (c.inv && k % 6 > 1)) return [0, -99, 0]; return [c.g0[0] + d * Math.cos(c.g0[2]), 0.28 * Math.sin(k * 0.04 / L * 6.28) * Math.sin(Math.min(1, k / 69) * Math.PI), c.g0[1] + d * Math.sin(c.g0[2])]; }) : []);
    },
    grafs: (v, r) => [{ x: { n: 'Nivel', de: 0, a: 6.5, paso: 1 }, y: { n: 'Energía (eV)', de: -14, a: 0, paso: 2 }, curvas: [...[1, 2, 3, 4, 5, 6].map(n => ({ p: [[n - 0.35, niv(n)], [n + 0.35, niv(n)]], c: n === v.i ? 'a' : n === v.f ? 'c' : 'b', cls: n === v.i || n === v.f ? undefined : 'fan' })), { p: [[v.i, niv(v.i)], [v.f, niv(v.i)], [v.f, niv(v.f)]], c: 'd' }], punto: () => [[v.i, niv(v.i), 'a'], [v.f, niv(v.f), 'c']] }],
  };

  // ---- Un cristal de sal: al correr una capa, quedan frente a frente cargas iguales y se parte.
  G.redsal = {
    titulo: 'Un cristal de sal de cocina, ion por ion', v: { d: 0 }, mandos: { d: { n: 'Iones que se corre la capa', u: '', min: 0, max: 2, paso: 0.25, c: 'a' } },
    calc: v => ({ F: Math.cos(Math.PI * v.d), rota: Math.abs(v.d - 1) < 0.3 }), lee: (v, r) => (r.F > 0.01 ? `Se atraen: $${N(100 * r.F, 0)}\\,\\%$` : r.F < -0.01 ? `Se repelen: $${N(-100 * r.F, 0)}\\,\\%$` : 'Ni se atraen ni se repelen'),
    dice: v => (v.d === 0 || v.d === 2 ? 'Frente a cada ion positivo hay uno negativo: las capas se atraen.' : v.d === 1 ? 'Positivo frente a positivo y negativo frente a negativo: la capa salta y el cristal se parte.' : Math.abs(v.d - 1) < 0.5 ? 'Las cargas iguales quedan más cerca: ahora se empujan.' : v.d < 1 ? 'La atracción se debilita.' : 'Las cargas contrarias se vuelven a acercar.'),
    datos: (v, r) => [{ n: 'Corrimiento', x: `${N(v.d, 2)} ${v.d === 1 ? 'ion' : 'iones'}`, c: 'a' }, { n: 'Entre las capas', x: r.F > 0.01 ? 'se atraen' : r.F < -0.01 ? 'se repelen' : 'nada', c: 'c' }, { n: 'El cristal', x: r.rota ? 'se parte' : 'aguanta', c: 'd' }],
    aspecto: 1.35, camara: { en: [3.4, 3.8, 10], mira: [0.4, 1.7, 0] },
    monta(T, K, L) {
      const c = { a: T.grupo() }; T.piso({ y: -0.45 }); const pone = (g, y) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) { const na = (i + j + k + y) % 2 === 0; T.esfera({ r: na ? 0.3 : 0.45, c: na ? 'a' : 'c', en: [(i - 2.5) * 0.78, (y + j) * 0.78, (k - 1.5) * 0.78], dentro: g }); if (k === 3) T.etiqueta(na ? '+' : '−', { obj: g, off: [(i - 2.5) * 0.78, (y + j) * 0.78, 1.65], cls: 'signo' }); } };
      pone(T.grupo(), 0); pone(c.a, 2); L.asa3(c.a, 'd', { eje: 'x', mapa: d => d * 0.78 }); return c;
    },
    cuadro(c, v, r, t, dt) { c.a.position.x = U.va(c, 'x', v.d * 0.78, dt, 10); c.a.position.y = U.va(c, 'y', r.F < 0 ? -r.F * 1.1 : 0, dt, 5); c.a.rotation.z = U.va(c, 'r', r.F < 0 ? r.F * 0.1 : 0, dt, 5); },
    grafs: (v, r) => [{ x: { n: 'Corrimiento (iones)', de: 0, a: 2, paso: 0.5 }, y: { n: 'Atracción (%)', de: -110, a: 110, paso: 50 }, curvas: [{ p: INM.curva(d => 100 * Math.cos(Math.PI * d), 0, 2), c: 'a' }], asas: [{ k: 'd', en: [v.d, 100 * r.F], c: 'a', de: x => x }] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-movimiento-2', { 'Paso a paso: de las fuerzas a la aceleración': [inmHaz('cuerdas', 'Una cuerda hala con 3 N y otra con 4 N. Abre el **ángulo** hasta que entre las dos hagan **5 N**.', { hasta: (r, v) => v.a === 90, sol: { a: 90 }, predice: pre('Dos cuerdas halan una caja, con 3 N y con 4 N. ¿Cuánto hacen juntas?', ['Siempre 7 N', 'Depende de hacia dónde halen', 'Siempre 3.5 N'], 1, 'Las fuerzas tienen dirección. Hacia el mismo lado dan 7 N; una contra la otra, solo 1 N.') }, 'Entre 7 N y 1 N cabe todo: la fuerza neta depende del ángulo, no solo de los números.')] });
  inmSuma('icf-cn-materia-2', { 'Busca la diferencia': [inmHaz('destila', 'Hay 40 mL de alcohol y 60 mL de agua revueltos. Ajusta la **columna** para que al vaso llegue **solo el alcohol**.', { hasta: r => r.al && !r.ag, sol: { T: 85 }, predice: pre('El alcohol hierve a 78 °C y el agua a 100 °C. ¿Cuál sale primero?', ['El agua, porque hay más', 'El alcohol', 'Los dos a la vez'], 1, 'Se hace vapor primero el que hierve a menor temperatura. La cantidad no manda.') }, 'Los separa una diferencia: su punto de ebullición. En la vida real siempre se cuela un poco de agua.')] });
  inmSuma('icf-cn-materia-3', { 'Más difícil: leer la curva y enfriar': [inmHaz('cristales', 'En 100 g de agua a 60 °C hay 110 g de nitrato de potasio disueltos. **Enfría** hasta que aparezcan **78 g** de cristales.', { mueve: ['T'], hasta: r => Math.abs(r.c - 78) < 0.01, sol: { T: 20 }, predice: pre('El agua caliente está llena de nitrato disuelto. ¿Qué pasa al enfriarla?', ['Cabe más nitrato', 'Una parte se vuelve cristal', 'El nitrato se evapora'], 1, 'En agua fría cabe menos. Lo que ya no cabe se junta y aparece en el fondo.') }, 'A 20 °C solo caben 32 g: $110 - 32 = 78$. La distancia entre el punto y la curva son los cristales.')] });
  inmSuma('icf-cn-ecosistemas-1', { 'Mover un eslabón': [inmHaz('cascada', 'En este páramo ya no hay pumas. Devuélvelos **uno a uno** hasta que el pasto cubra al menos el **70 %** del suelo.', { hasta: r => r.pa >= 70, sol: { p: 8 }, predice: pre('Los pumas no comen pasto. Si desaparecen, ¿qué le pasa al pasto?', ['Nada', 'Hay más pasto', 'Hay menos pasto'], 2, 'Sin pumas hay más venados, y los venados sí comen pasto.') }, 'Mover un eslabón mueve toda la cadena, también a los que no se comen entre sí.')] });
  inmSuma('icf-cn-ecosistemas-2', { 'El carbono guardado': [inmHaz('balance', 'Cada año se emiten 40 gigatoneladas (miles de millones de toneladas) de CO₂ y salen 20. Mueve los mandos hasta que lo que hay en el aire **quede igual**.', { hasta: r => r.q === 0, sol: { e: 20 }, predice: pre('Se emite un poco menos, pero todavía más de lo que sale. ¿Qué hace el CO₂ del aire?', ['Baja', 'Se queda igual', 'Sigue subiendo, más despacio'], 2, 'Es como una tina: si entra más de lo que sale, el nivel sube, aunque abras menos la llave.') }, 'Para que no suba no basta con emitir menos que antes: lo que entra debe igualar a lo que sale.')] });
  inmSuma('icf-cn-ecosistemas-3', { 'El límite': [inmHaz('isla', 'Cada conejo come 0.2 kg al día. Haz que la población **baje** hasta quedarse en unos **300**.', { hasta: (r, v) => Math.abs(r.K - 300) < 0.01 && v.n > 300, sol: { n: 500, f: 60 }, predice: pre('En una isla donde caben 300 conejos sueltan 500. ¿Qué pasa?', ['Siguen creciendo', 'Bajan hasta unos 300', 'Mueren todos'], 1, 'La comida no alcanza para 500. Mueren más de los que nacen, hasta que vuelve a alcanzar.') }, 'Desde abajo o desde arriba, la curva termina en el mismo número: el que la comida sostiene.')] });
  inmSuma('icf-cn-energia-2', { 'Unos cuestan más': [inmHaz('calienta3', 'Hay 100 g de cada uno, a 20 °C. Dales la misma **energía** hasta que el **aceite** llegue a **40 °C**.', { hasta: r => Math.abs(r.T[1] - 40) < 0.01, sol: { E: 4 }, predice: pre('Agua, aceite y hierro reciben la misma energía. ¿Cuál se calienta más?', ['El agua', 'El hierro', 'Los tres igual'], 1, 'Cada gramo de hierro necesita muy poca energía para subir un grado. El agua necesita casi diez veces más.') }, 'Recta más acostada, más energía por grado. Por eso el mar tarda en calentarse y en enfriarse.')] });
  inmSuma('icf-cn-atomo-1', { 'Niveles de energía: de dónde sale la luz': [inmHaz('niveles', 'Cambia los niveles hasta que el hidrógeno suelte luz **azul verdosa**, de 486 nm. El eV mide energía; un nm es la millonésima parte de un milímetro.', { hasta: r => !!r.l && Math.abs(r.l - 486) < 2, sol: { i: 4, f: 2 }, predice: pre('¿Cuándo suelta luz un electrón?', ['Al bajar a un nivel de menor energía', 'Al subir de nivel', 'Todo el tiempo, mientras gira'], 0, 'Al bajar le sobra energía, y esa energía sale convertida en luz.') }, 'Cada salto da un solo color. Por eso la luz de cada elemento es como su huella.')] });
  inmSuma('icf-cn-atomo-2', { Entregar: [inmHaz('redsal', 'Un golpe **corre** la capa de arriba. Muévela hasta que queden frente a frente **cargas iguales**.', { hasta: (r, v) => v.d === 1, sol: { d: 1 }, predice: pre('Le das un golpe a un grano de sal. ¿Qué hace?', ['Se dobla, como un alambre', 'Se parte', 'Se estira'], 1, 'Al correrse una capa, los iones iguales quedan de frente y se empujan.') }, 'La misma red que la hace dura la hace frágil: basta correr un ion para que la atracción sea repulsión.')] });
})();
;
//#archivo js/explora-inmersa-cn5.js
// Laboratorios inmersivos de Ciencias del Preicfes, quinta tanda: Ácidos, Luz, Disoluciones, Imanes y Ciencia en la vida (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util, RAD = Math.PI / 180;

  // ---- 50 mL de ácido fuerte 0.1 mol/L y una bureta con base igual de concentrada: el pH salta cerca de 7.
  const pH = V => { const n = 5 - 0.1 * V, T = 50 + V; return Math.abs(n) < 1e-9 ? 7 : n > 0 ? -Math.log10(n / T) : 14 + Math.log10(-n / T); };   // n en milimoles
  G.titula = {
    titulo: 'Una bureta que gotea base sobre un ácido', v: { V: 0 }, mandos: { V: { n: 'Base agregada', u: 'mL', min: 0, max: 80, paso: 1, c: 'a' } },
    calc: v => ({ p: pH(v.V) }), lee: (v, r) => `$${v.V}$ mL de base, $\\text{pH} = ${N(r.p, 1)}$`,
    dice: (v, r) => (v.V === 50 ? 'Cada H⁺ encontró su OH⁻: solo queda agua con sal.' : v.V === 0 ? 'Solo hay ácido: el jugo de repollo se ve rojo.' : v.V < 45 ? 'La base se va gastando, pero todavía sobra mucho ácido: el pH casi no se mueve.' : v.V < 50 ? 'Queda poquísimo ácido: unas gotas más y el pH salta.' : 'Se pasó: ahora sobra base.'),
    datos: (v, r) => [{ n: 'pH', x: N(r.p, 1), c: 'a' }, { n: v.V > 50 ? 'Sobra base' : 'Sobra ácido', x: `${N(Math.abs(5 - 0.1 * v.V), 1)} mmol`, c: 'c' }, { n: 'Mezcla', x: v.V === 50 ? 'neutra' : v.V < 50 ? 'ácida' : 'básica', c: 'd' }],
    aspecto: 1, camara: { en: [1.6, 3.8, 11], mira: [0, 2.8, 0] },
    monta(T, K) {
      K.mesa(6.4, 4.6); const c = {}; K.torno([[0, 0.02], [1.5, 0.02], [1.45, 0.2], [0.55, 1.75], [0.45, 2], [0.45, 2.45], [0.52, 2.5]], { c: 'b1', opac: 0.2, sombra: false }); c.l = K.torno([[0, 0.08], [1.4, 0.08], [1.36, 0.22], [0.98, 0.8], [0, 0.8]], { c: 'c', opac: 0.75, sombra: false });
      K.varilla([-2.2, 0, -0.4], [-2.2, 6, -0.4], 0.08, { metal: 0.6 }); K.varilla([-2.2, 4.4, -0.4], [0, 4.4, 0], 0.06, { metal: 0.6 }); T.cilindro({ r: 0.21, h: 2.9, c: 'b1', opac: 0.22, en: [0, 4.55, 0], sombra: false }); c.b = T.cilindro({ r: 0.17, h: 1, c: 'a', opac: 0.7 }); T.caja({ t: [0.6, 0.12, 0.14], c: 'oro', en: [0, 3.02, 0] }); T.cono({ r: 0.1, h: 0.4, c: 'b1', rot: [Math.PI, 0, 0], en: [0, 2.8, 0] });
      for (let k = 0; k <= 8; k += 2) T.etiqueta(`${k * 10}`, { en: [0.5, 5.9 - k * 0.33, 0], cls: 'num' }); c.g = K.nube(4, { r: 0.07, c: 'a' }); c.h = K.nube(60, { r: 0.075, c: 'bad' }); c.o = K.nube(40, { r: 0.075, c: 'b' });
      c.tin = [['#ff3b5c', 0], ['#ff6a8a', 3], ['#b05ad8', 6], ['#8a5be0', 7], ['#3aa0e0', 8.5], ['#20c080', 11], ['#a8d820', 13]].map(([h, p]) => [new T.THREE.Color(h), p]); c.x = new T.THREE.Color(); return c;   // jugo de repollo morado
    },
    cuadro(c, v, r, t, dt) {
      const w = performance.now() / 1000, y = U.va(c, 'y', v.V, dt), p = U.va(c, 'p', r.p, dt), h = 2.8 - y * 0.033; c.b.scale.y = Math.max(0.05, h); c.b.position.set(0, 3.12 + h / 2, 0); c.l.scale.y = 1 + y * 0.0035;
      const i = Math.max(0, c.tin.findIndex(([, q]) => q >= p) - 1), [A, a] = c.tin[i], [B, b] = c.tin[Math.min(c.tin.length - 1, i + 1)]; c.x.copy(A).lerp(B, b > a ? Math.min(1, Math.max(0, (p - a) / (b - a))) : 0); c.l.material.color.copy(c.x); c.l.material.emissive.copy(c.x);
      const cae = Math.abs(v.V - y) > 0.3; for (let k = 0; k < 4; k++) { const u = (w * 1.8 + k / 4) % 1; c.g.pon(k, 0, 2.6 - 1.9 * u * u, 0, cae ? 1 : 0); } c.g.lista();
      const nube = (q, n, s) => { for (let k = 0; k < q.n; k++) { const a = az(k, s) * 6.28 + w * 0.3, R = 1.05 * Math.sqrt(az(k, s + 1)); q.pon(k, R * Math.cos(a), 0.18 + 0.5 * zig(az(k, s + 2) + w * 0.06), R * Math.sin(a), k < n ? 1 : 0); } q.lista(); }; nube(c.h, v.V < 50 ? Math.ceil((50 - v.V) * 1.2) : 0, 1); nube(c.o, v.V > 50 ? Math.ceil((v.V - 50) * 1.3) : 0, 5);
    },
    grafs: (v, r) => [{ x: { n: 'Base agregada (mL)', de: 0, a: 80, paso: 10 }, y: { n: 'pH', de: 0, a: 14, paso: 2 }, curvas: [{ p: Array.from({ length: 321 }, (_, k) => [k / 4, pH(k / 4)]), c: 'a' }], marcas: [{ y: 7, t: 'neutro' }], asas: [{ k: 'V', en: [v.V, r.p], c: 'a', de: x => x }] }],
  };

  // ---- Una linterna bajo el agua: pasado cierto ángulo la luz ya no sale.
  const MED = [['agua', 1.33], ['vidrio', 1.5]], lim = n => Math.asin(1 / n) / RAD, sale = (a, n) => { const s = n * Math.sin(a * RAD); return s >= 1 ? null : Math.asin(s) / RAD; };
  G.pecera = {
    titulo: 'Un rayo que sale del agua', v: { a: 20, m: 0 }, mandos: { a: { n: 'Ángulo con la normal', u: '°', min: 0, max: 80, paso: 1, c: 'a' }, m: { n: 'Material de abajo (agua, vidrio)', u: '', min: 0, max: 1, paso: 1, c: 'c' } },
    calc: v => ({ s: sale(v.a, MED[v.m][1]), l: lim(MED[v.m][1]), n: MED[v.m][1] }), lee: (v, r) => (r.s == null ? `$${N(r.n, 2)} \\cdot \\operatorname{sen} ${v.a}° > 1$: no hay salida` : `Entra a $${v.a}°$ y sale a $${N(r.s, 0)}°$`),
    dice: (v, r) => (r.s == null ? `Pasó del ángulo límite: toda la luz rebota y se queda en el ${MED[v.m][0]}.` : v.a === 0 ? 'De frente a la superficie, la luz sale derecho.' : 'Una parte rebota y otra sale al aire, más lejos de la normal.'),
    datos: (v, r) => [{ n: 'Abajo hay', x: MED[v.m][0], c: 'c' }, { n: 'Llega a', x: `${v.a}°`, c: 'a' }, { n: 'Sale a', x: r.s == null ? 'no sale' : `${N(r.s, 0)}°`, c: 'd' }],
    aspecto: 1.35, camara: { en: [0.8, 2.4, 11], mira: [0, -0.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [8, 3.6, 3], c: 'b', opac: 0.22, en: [0, -1.8, 0], sombra: false, redondo: 0.02 }); c.sup = K.superficie({ t: [8, 3], n: [40, 12], c: 'b1', opac: 0.35, colores: false, sombra: false }); T.piso({ y: -3.65 });
      for (let k = 0; k < 9; k++) K.varilla([0, -2.4 + k * 0.6, 0], [0, -2.1 + k * 0.6, 0], 0.018, { c: 'gris', sombra: false }); T.etiqueta('normal', { en: [0, 3, 0] }); c.l = T.grupo(); T.cilindro({ r: 0.2, h: 0.9, c: 'n', metal: 0.4, en: [0, -0.5, 0], dentro: c.l }); T.cilindro({ r: 0.28, r2: 0.2, h: 0.25, c: 'oro', dentro: c.l });
      const rayo = o => T.cilindro({ r: 0.05, h: 1, c: 'd', brillo: true, opac: o, sombra: false }); c.r = [rayo(1), rayo(1), rayo(1)]; c.h = K.halo('d', 1, [0, 0, 0]); return c;
    },
    cuadro(c, v, r, t, dt) {
      const a = U.va(c, 'a', v.a, dt, 10) * RAD, L = 2.6, pon = (m, dx, dy, n) => { m.scale.y = n; m.position.set(dx * n / 2, dy * n / 2, 0); m.quaternion.setFromUnitVectors(m.position.clone().set(0, 1, 0), m.position.clone().set(dx, dy, 0).normalize()); m.position.set(dx * n / 2, dy * n / 2, 0); };
      pon(c.r[0], -Math.sin(a), -Math.cos(a), L); pon(c.r[1], Math.sin(a), -Math.cos(a), L * 1.05); c.r[1].material.opacity = r.s == null ? 1 : 0.12 + 0.25 * (v.a / r.l) ** 6; c.r[2].visible = r.s != null; if (r.s != null) { const b = r.s * RAD; pon(c.r[2], Math.sin(b), Math.cos(b), 3.4); c.r[2].material.opacity = 1 - 0.6 * (v.a / r.l) ** 8; }
      c.l.position.set(-Math.sin(a) * L, -Math.cos(a) * L, 0); c.l.rotation.z = -a; c.h.position.set(0, 0, 0); c.h.scale.setScalar(0.9 + 0.1 * Math.sin(t * 5)); c.sup.userData.pinta((x, z) => 0.025 * Math.sin(x * 2 + t * 1.6) * Math.cos(z * 2 + t));
    },
    grafs: (v, r) => { const L = Math.min(80, r.l); return [{ x: { n: 'Llega (°)', de: 0, a: 80, paso: 10 }, y: { n: 'Sale (°)', de: 0, a: 95, paso: 30 }, curvas: [{ p: [...INM.curva(a => sale(a, r.n) ?? 90, 0, L - 0.05, 90), [L, 90]], c: 'd' }], marcas: [{ x: r.l, t: 'de aquí en adelante no sale' }], asas: [{ k: 'a', en: [v.a, r.s ?? 90], c: 'a', de: x => x }] }]; },
  };

  // ---- Dos jarras de jugo, una fuerte y otra suave, se vacían en una grande.
  const JF = 60, JS = 10;
  G.jarras = {
    titulo: 'Dos jarras que se mezclan en una', v: { a: 1, b: 1 }, mandos: { a: { n: 'De la fuerte (60 g/L)', u: 'L', min: 0, max: 5, paso: 0.5, c: 'a' }, b: { n: 'De la suave (10 g/L)', u: 'L', min: 0.5, max: 5, paso: 0.5, c: 'c' } },
    calc: v => ({ V: v.a + v.b, g: JF * v.a + JS * v.b, c: (JF * v.a + JS * v.b) / (v.a + v.b) }), lee: (v, r) => `$(${N(JF * v.a)} + ${N(JS * v.b)}) \\div ${N(r.V)} = ${N(r.c)}\\ \\text{g/L}$`,
    dice: (v, r) => (v.a === v.b ? 'A partes iguales, queda justo en la mitad entre 10 y 60.' : v.a > v.b ? 'Hay más de la fuerte: la mezcla se le parece más.' : 'Hay más de la suave: la mezcla queda más cerca de 10.'),
    datos: (v, r) => [{ n: 'Litros', x: `${N(r.V)} L`, c: 'b' }, { n: 'Panela', x: `${N(r.g)} g`, c: 'a' }, { n: 'Concentración', x: `${N(r.c)} g/L`, c: 'd' }],
    aspecto: 1.45, camara: { en: [0.6, 3.6, 10], mira: [0, 1.7, 0] },
    monta(T, K) {
      K.mesa(8.8, 4.4); const fu = K.col('oro').multiplyScalar(0.62), cl = K.col('blanco'), mz = cl.clone(), c = { m: x => mz.copy(cl).lerp(fu, x) }; c.v = [[-3, 0.8, 'fuerte'], [3, 0.8, 'suave'], [0, 1.35, 'mezcla']].map(([x, r, n]) => { const u = U.vaso(T, K, { r, h: 3.2, en: [x, 0, 0], opac: 0.8 }); T.etiqueta(n, { en: [x, 3.6, 0] }); return u; });
      c.p = [-1, 1].map(() => K.nube(60, { r: 0.075, c: 'd3' })); c.q = K.nube(110, { r: 0.075, c: 'd3' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const a = U.va(c, 'a', v.a, dt), b = U.va(c, 'b', v.b, dt), H = 0.56, h3 = (a + b) * 0.178; c.v[0].nivel(a * H); c.v[1].nivel(b * H); c.v[2].nivel(h3); [60, 10, U.va(c, 'c', r.c, dt)].forEach((g, k) => { const x = c.m((g / 60) ** 0.65); c.v[k].l.material.color.copy(x); c.v[k].l.material.emissive.copy(x); });
      const llena = (q, n, x, R, h, s) => { for (let k = 0; k < q.n; k++) { const w = az(k, s) * 6.28 + t * 0.2, u = R * (0.8 + 0.22 * az(k, s + 1)); q.pon(k, x + u * Math.cos(w), 0.2 + Math.max(0, h - 0.15) * zig(az(k, s + 2) + t * 0.02), u * Math.sin(w), k < n && h > 0.05 ? 1 : 0); } q.lista(); };   // pegadas al vidrio, para que se vean
      llena(c.p[0], a * JF / 5, -3, 0.72, a * H, 1); llena(c.p[1], b * JS / 5, 3, 0.72, b * H, 5); llena(c.q, r.g / 5, 0, 1.24, h3, 9);
    },
    grafs: (v, r) => [{ x: { n: 'De la fuerte (L)', de: 0, a: 5, paso: 1 }, y: { n: 'Mezcla (g/L)', de: 0, a: 70, paso: 10 }, curvas: [{ p: INM.curva(x => (JF * x + JS * v.b) / (x + v.b), 0, 5), c: 'd' }], marcas: [{ y: 60, t: 'la fuerte' }, { y: 10, t: 'la suave' }], asas: [{ k: 'a', en: [v.a, r.c], c: 'd', de: x => x }] }],
  };

  // ---- Un electroimán: vueltas de alambre por corriente. Un clip cada 20 (vueltas por amperio).
  G.electroiman = {
    titulo: 'Un electroimán que levanta clips', v: { I: 1, N: 40 }, mandos: { I: { n: 'Corriente', u: 'A', min: 0, max: 5, paso: 0.5, c: 'd' }, N: { n: 'Vueltas de alambre', u: '', min: 20, max: 100, paso: 20, c: 'a' } },
    calc: v => ({ k: v.N * v.I / 20 }), lee: (v, r) => `$${v.N} \\cdot ${N(v.I)} \\div 20 = ${N(r.k)}$${r.k % 1 ? `: levanta ${Math.floor(r.k)}` : ' clips'}`,
    dice: (v, r) => (v.I === 0 ? 'Sin corriente no hay imán: se caen todos los clips.' : r.k < 5 ? 'Un imán débil: pocas vueltas o poca corriente.' : 'Cada vuelta suma su parte de campo, y todas crecen con la corriente.'),
    datos: (v, r) => [{ n: 'Corriente', x: `${N(v.I)} A`, c: 'd' }, { n: 'Vueltas', x: `${v.N}`, c: 'a' }, { n: 'Clips que levanta', x: `${Math.floor(r.k)}`, c: 'c' }],
    aspecto: 1.2, camara: { en: [2, 3.4, 10.5], mira: [0, 2.3, 0] },
    monta(T, K) {
      K.mesa(7.4, 4.6); const c = { b: [], T, K }; T.cilindro({ r: 0.42, h: 3, c: 'gris', metal: 0.7, en: [0, 3.9, 0] }); T.cilindro({ r: 0.62, h: 0.18, c: 'gris', metal: 0.7, en: [0, 5.4, 0] }); K.varilla([-2.6, 0, -0.8], [-2.6, 5.9, -0.8], 0.09, { metal: 0.6 }); K.varilla([-2.6, 5.9, -0.8], [0, 5.5, 0], 0.07, { metal: 0.6 });
      for (let k = 0; k < 20; k++) c.b.push(T.toro({ r: 0.49, grosor: 0.055, c: 'oro', metal: 0.5, rot: [Math.PI / 2 + 0.06, 0, 0], en: [0, 5.15 - k * 0.128, 0] }));   // cada aro, 5 vueltas
      T.caja({ t: [1.1, 0.8, 0.7], c: 'a', en: [2.6, 0.4, 0] }); K.varilla([2.4, 0.8, 0], [2.4, 1, 0], 0.07, { c: 'bad' }); K.varilla([2.8, 0.8, 0], [2.8, 1, 0], 0.07, { c: 'n' }); T.tubo([[2.4, 1, 0], [2.2, 3.4, 0.2], [1.3, 5.2, 0.1], [0.5, 5.15, 0]], { c: 'bad', r: 0.035 });
      c.cab = T.grupo(); c.li = Array.from({ length: 6 }, (_, k) => { const a = k * 1.047, s = 1.5, q = [[0.25, 5.4, 0], [1.1, 6.1, 0], [1.9, 5, 0], [2, 3.4, 0], [1.4, 2.1, 0], [0.3, 2.3, 0]].map(([x, y]) => [x * s * Math.cos(a) * 0.8, y, x * s * Math.sin(a) * 0.8]); return T.tubo(q, { c: 'b', r: 0.022, brillo: true, opac: 0.7, sombra: false }); });
      c.k = Array.from({ length: 25 }, (_, k) => { const g = T.grupo(); T.tubo([[0, 0.26, 0], [0.1, 0.22, 0], [0.1, -0.2, 0], [0, -0.26, 0], [-0.1, -0.2, 0], [-0.1, 0.12, 0], [-0.03, 0.17, 0], [0.04, 0.12, 0], [0.04, -0.12, 0]], { c: k % 3 ? 'gris' : 'c', r: 0.026, dentro: g, seg: 40, metal: 0.4 }); return { g, y: 0.06 }; }); return c;
    },
    cambia(c, v) { if (c.cable) c.T.quita(c.cable); const y = 5.15 - (v.N / 5 - 1) * 0.128; c.cable = c.T.tubo([[0.5, y, 0], [1.7, y - 0.3, 0.3], [2.75, 2.2, 0.2], [2.8, 1, 0]], { c: 'n', r: 0.035 }); },
    cuadro(c, v, r, t, dt) {
      c.b.forEach((o, k) => { o.visible = k < v.N / 5; o.material.emissiveIntensity = 0.12 + 0.1 * v.I * (0.7 + 0.3 * Math.sin(t * 8 - k)); }); const f = U.va(c, 'f', Math.min(1, r.k / 25), dt); c.li.forEach(o => { o.visible = f > 0.01; o.material.opacity = 0.12 + 0.85 * f; });
      c.k.forEach((q, k) => { const on = k < Math.floor(r.k), a = k % 5 * 1.257 + Math.floor(k / 5) * 0.5, piso = Math.floor(k / 5); const ty = on ? 2.12 - piso * 0.4 : 0.06, R = on ? 0.27 : 0.5 + 1.2 * az(k, 1); q.y += (ty - q.y) * (1 - Math.exp(-dt * (on ? 7 : 9))); q.r = (q.r ?? R) + (R - (q.r ?? R)) * (1 - Math.exp(-dt * 7)); const b = on ? a : az(k, 2) * 6.28; q.a = (q.a ?? b) + (b - (q.a ?? b)) * (1 - Math.exp(-dt * 7)); const aire = Math.min(1, q.y / 1); q.g.position.set(q.r * Math.cos(q.a), q.y, q.r * Math.sin(q.a)); q.g.rotation.set((1 - aire) * Math.PI / 2, on ? a : 0, (1 - aire) * az(k, 3) * 3); });
    },
    grafs: (v, r) => [{ x: { n: 'Corriente (A)', de: 0, a: 5, paso: 1 }, y: { n: 'Clips', de: 0, a: 25, paso: 5 }, curvas: [20, 40, 60, 80, 100].map(n => ({ p: [[0, 0], [5, n / 4]], c: n === v.N ? 'a' : 'b', cls: n === v.N ? undefined : 'fan', n: n === v.N ? `${n} vueltas` : undefined, en: [4.2, n * 0.21 + 0.6] })), asas: [{ k: 'I', en: [v.I, r.k], c: 'a', de: x => x }] }],
  };

  // ---- Un contagio en un pueblo de 100: cuántos enferman a la vez según los vacunados. Cada enfermo contagiaría a 3.
  const brotes = {};
  function brote(q) {   // [susceptibles, enfermos, ya pasaron] por día, de 100
    if (brotes[q]) return brotes[q]; let s = 99 - q, i = 1, z = 0; const L = [[s, i, z]]; for (let d = 0; d < 80; d++) { for (let k = 0; k < 10; k++) { const n = 0.3 * s * i / 100 * 0.1, f = 0.1 * i * 0.1; s -= n; i += n - f; z += f; } L.push([s, i, z]); } for (let k = 0; k < 6000; k++) { const n = 0.03 * s * i / 100; s -= n; i += n - 0.01 * i; } L.fin = 100 - q - s; return brotes[q] = L;
  }
  const dia = t => Math.min(80, t / 7 * 80), en = (L, d) => { const i = Math.min(79, Math.floor(d)), f = d - i; return L[i].map((x, k) => x + (L[i + 1][k] - x) * f); };
  G.pueblo = {
    titulo: 'Un pueblo de 100 personas y un virus', v: { q: 0 }, dura: 7, mandos: { q: { n: 'Vacunados', u: 'de 100', min: 0, max: 90, paso: 5, c: 'c' } },
    calc: v => { const L = brote(v.q); return { L, pico: Math.max(...L.map(x => x[1])), z: L.fin }; }, lee: (v, r) => `Pico: $${N(r.pico, 0)}$ ${N(r.pico, 0) === '1' ? 'enfermo' : 'enfermos'} el mismo día`,
    dice: (v, r) => { const sin = 100 - v.q; return `De ${sin} sin vacuna, al final ${N(r.z, 0) === '1' ? 'enferma' : 'enferman'} ${N(r.z, 0)}.${v.q && r.z < sin * 0.5 ? ' Los demás se salvan sin vacuna: el virus no encuentra a quién pasar.' : ''}`; },
    datos: (v, r, t) => { const x = en(r.L, dia(t)); return [{ n: 'Día', x: `${N(dia(t), 0)}`, c: 'c' }, { n: 'Enfermos hoy', x: `${N(x[1], 0)}`, c: 'a' }, { n: 'Ya enfermaron', x: `${N(x[1] + x[2], 0)}`, c: 'd' }]; },
    aspecto: 1.75, camara: { en: [0, 6.4, 8.6], mira: [0, 0.2, 0.3] },
    monta(T, K) { K.mesa(10, 7); const c = { g: U.gente(T, K, 100, { esc: 1.05 }) }; c.or = Array.from({ length: 100 }, (_, k) => k).sort((a, b) => az(a, 5) - az(b, 5)); c.p = Array.from({ length: 100 }, (_, k) => [-4.4 + (k % 12) * 0.8 + (Math.floor(k / 12) % 2) * 0.3, -2.8 + Math.floor(k / 12) * 0.72]); return c; },
    cuadro(c, v, r, t) {
      const x = en(r.L, dia(t)), ya = x[2], pas = x[1] + x[2], w = performance.now() / 1000; c.or.forEach((k, j) => { const vac = j < v.q, m = j - v.q, col = vac ? 'c' : m < Math.round(ya) ? 'gris' : m < Math.round(pas) ? 'bad' : 'blanco', e = col === 'bad' ? 0.05 * Math.abs(Math.sin(w * 6 + k)) : 0; c.g.pon(k, c.p[k][0], c.p[k][1], e); c.g.color(k, col); }); c.g.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Días', de: 0, a: 80, paso: 20 }, y: { n: 'Enfermos el mismo día', de: 0, a: 35, paso: 5 }, curvas: [{ p: brote(0).map((x, d) => [d, x[1]]), c: 'b', cls: 'fan', n: 'sin vacunas', en: [41, 31], lado: 'start' }, { p: r.L.map((x, d) => [d, x[1]]), c: 'a' }], marcas: [{ y: 10, t: 'camas del hospital' }], punto: (_, q, t) => [dia(t), en(q.L, dia(t))[1], 'a'] }],
  };

  // ---- El calor que la Tierra devuelve: parte se queda en los gases. Unos 3 °C más por cada duplicación del CO₂.
  const temp = C => 14 + 3 * Math.log2(C / 280);
  G.invernadero = {
    titulo: 'El Sol, el suelo y los gases del aire', v: { C: 280 }, mandos: { C: { n: 'CO₂ en el aire', u: 'ppm', min: 280, max: 1120, paso: 70, c: 'a' } },
    calc: v => ({ T: temp(v.C), d: temp(v.C) - 14 }), lee: (v, r) => `De $14$ a $${N(r.T, 1)}\\ °\\text{C}$: $${N(r.d, 1)}$ más`,
    dice: (v, r) => (v.C === 280 ? 'Así era el aire antes de las fábricas: los gases ya abrigaban al planeta.' : 'La luz del Sol entra igual; el calor del suelo sale más difícil y el planeta se calienta.'),
    datos: (v, r) => [{ n: 'CO₂', x: `${v.C} ppm`, c: 'a' }, { n: 'Temperatura media', x: `${N(r.T, 1)} °C`, c: 'd' }, { n: 'Sin estos gases', x: '−18 °C', c: 'b' }],
    aspecto: 1.4, camara: { en: [0.6, 2.8, 10.8], mira: [0, 2.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [9, 0.4, 3.6], c: 'c3', en: [0, -0.2, 0], rugoso: 1 }); T.caja({ t: [3, 0.42, 3.62], c: 'a', en: [3, -0.2, 0], rugoso: 0.2 }); for (let k = 0; k < 9; k++) { const x = -4 + 5 * az(k, 1), z = -1.4 + 2 * az(k, 2); T.cono({ r: 0.28, h: 0.8, c: 'd', en: [x, 0.5, z] }); K.varilla([x, 0, z], [x, 0.2, z], 0.06, { c: 'n1' }); }
      T.esfera({ r: 0.75, c: 'oro', brillo: true, en: [-4.2, 5.2, -1] }); K.halo('oro', 3, [-4.2, 5.2, -1]); c.g = K.nube(170, { r: 0.075, c: 'gris', sombra: false }); c.s = K.nube(40, { r: 0.08, c: 'oro', brillo: true, sombra: false }); c.c = K.nube(90, { r: 0.085, c: 'bad', brillo: true, sombra: false });
      K.varilla([4, 0.2, 1.2], [4, 3.6, 1.2], 0.12, { c: 'blanco', opac: 0.35, sombra: false }); T.esfera({ r: 0.2, c: 'bad', en: [4, 0.25, 1.2] }); c.t = T.cilindro({ r: 0.075, h: 1, c: 'bad' }); T.etiqueta('luz del Sol', { en: [-3.1, 3.5, 1], c: 'oro' }); T.etiqueta('calor del suelo', { en: [1.6, 1.2, 1.5] }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const C = U.va(c, 'C', v.C, dt), f = 0.3 + 0.45 * Math.log2(C / 280) / 2; for (let k = 0; k < 170; k++) c.g.pon(k, -4.3 + 8.6 * zig(az(k, 1) + t * 0.006), 2.3 + 1.3 * az(k, 2), -1.6 + 3.2 * az(k, 3), k < C * 0.15 ? 1 : 0); c.g.lista();
      for (let k = 0; k < 40; k++) { const u = (az(k, 4) + t * 0.3) % 1, x1 = -3 + 6.4 * az(k, 5); c.s.pon(k, -4 + (x1 + 4) * u, 4.9 * (1 - u), -1 + (1 + 2.4 * (az(k, 6) - 0.5)) * u, 1); } c.s.lista();
      for (let k = 0; k < 90; k++) { const ciclo = t * 0.2 + az(k, 7), u = ciclo % 1, vuelve = az(k, 20 + Math.floor(ciclo) % 7) < f, x = -4 + 8 * az(k, 8), y = vuelve ? 2.8 * zig(u) : 5.6 * u; c.c.pon(k, x + (vuelve ? 0.7 * u : 0), y, -1.3 + 2.6 * az(k, 9), y < 5.3 ? 1 : 0); } c.c.lista();
      const h = 0.5 + (U.va(c, 'T', r.T, dt, 3) - 10) * 0.25; c.t.scale.y = h; c.t.position.set(4, 0.25 + h / 2, 1.2);
    },
    grafs: (v, r) => [{ x: { n: 'CO₂ (ppm)', de: 280, a: 1120, paso: 140 }, y: { n: 'Temperatura (°C)', de: 13, a: 21, paso: 1 }, curvas: [{ p: INM.curva(temp, 280, 1120), c: 'd' }], asas: [{ k: 'C', en: [v.C, r.T], c: 'd', de: x => x }] }],
  };

  // ---- Un remedio y su grupo control: el efecto real es la diferencia entre los dos.
  G.placebo = {
    titulo: 'Cien personas con el remedio y cien con placebo', v: { a: 60, b: 20 }, mandos: { a: { n: 'Mejoran con el remedio', u: 'de 100', min: 0, max: 100, paso: 5, c: 'a' }, b: { n: 'Mejoran con el placebo', u: 'de 100', min: 0, max: 100, paso: 5, c: 'c' } },
    calc: v => ({ d: v.a - v.b }), lee: (v, r) => `$${v.a} - ${v.b} = ${r.d}$ puntos`,
    dice: (v, r) => (r.d === 0 ? 'Mejoran los mismos con el remedio que sin él: no sirve.' : r.d < 0 ? 'Mejoran más los que no lo tomaron: el remedio estorba.' : `De los ${v.a} que mejoraron, ${v.b} habrían mejorado de todos modos.`),
    datos: (v, r) => [{ n: 'Con el remedio', x: `${v.a} de 100`, c: 'a' }, { n: 'Con placebo', x: `${v.b} de 100`, c: 'c' }, { n: 'Efecto real', x: `${N(r.d, 0)} puntos`, c: 'd' }],
    aspecto: 1.75, camara: { en: [0, 6, 9.4], mira: [0, 0.3, 0] },
    monta(T, K) { const c = {}; c.g = [-2.6, 2.6].map((x, i) => { T.caja({ t: [4.9, 0.3, 5.2], c: 'n', en: [x, -0.15, 0], redondo: 0.2, propia: 0.35 }); T.etiqueta(i ? 'placebo' : 'remedio', { en: [x, 1.4, -2.6], c: i ? 'c' : 'a' }); return [U.gente(T, K, 100), x, Array(100).fill(0)]; }); T.piso({ y: -0.3 }); return c; },
    cuadro(c, v, r, t, dt) { c.g.forEach(([g, x, s], i) => { for (let k = 0; k < 100; k++) { const on = Math.floor(k * 37 % 100) < (i ? v.b : v.a); s[k] += ((on ? 1 : 0) - s[k]) * (1 - Math.exp(-dt * 6)); g.pon(k, x - 2.05 + (k % 10) * 0.455, -2.2 + Math.floor(k / 10) * 0.49, 0.12 * s[k] * Math.abs(Math.sin(t * 3 + k))); g.color(k, on ? (i ? 'c' : 'a') : 'gris'); } g.lista(); }); },
    grafs: (v, r) => [{ x: { n: 'Mejoran con el placebo (de 100)', de: 0, a: 100, paso: 20 }, y: { n: 'Efecto real', de: -100, a: 100, paso: 50 }, curvas: [{ p: [[0, v.a], [100, v.a - 100]], c: 'd' }], asas: [{ k: 'b', en: [v.b, r.d], c: 'd', de: x => x }] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-reacciones-3', { 'Más difícil: la curva de una neutralización': [inmHaz('titula', 'Hay 50 mL de ácido con jugo de repollo. Agrega **base**, igual de concentrada, hasta dejarlo **neutro**, con pH 7.', { hasta: r => Math.abs(r.p - 7) < 0.01, sol: { V: 50 }, predice: pre('Hacen falta 50 mL de base y ya van 40. ¿Cómo está el pH?', ['Cerca de 7', 'Todavía muy ácido, cerca de 2', 'Ya es básico'], 1, 'Queda la quinta parte del ácido. Para subir un solo punto de pH tendría que quedar la décima.') }, 'Casi plana, un salto cerca de 7 y casi plana otra vez. Por eso, al final, se agrega gota a gota.')] });
  inmSuma('icf-cn-ondas-2', { 'Más difícil: la luz atrapada': [inmHaz('pecera', 'El rayo sale del agua al aire. Inclínalo grado a grado y busca el **primer ángulo** en que **ya no sale** luz del agua.', { mueve: ['a'], hasta: (r, v) => v.a === 49, sol: { a: 49 }, predice: pre('Bajo el agua inclinas cada vez más el rayo. ¿Siempre sale algo de luz al aire?', ['Sí, el agua es transparente', 'No, pasado cierto ángulo rebota toda', 'Solo sale si es de noche'], 1, 'Al salir, el rayo se acuesta sobre la superficie. Cuando ya no puede acostarse más, rebota.') }, 'La curva llega a 90° y se acaba: ese es el ángulo límite. Así viaja la luz por la fibra óptica.')] });
  inmSuma('icf-cn-gases-2', { 'Más difícil: mezclar dos disoluciones': [inmHaz('jarras', 'Una jarra tiene agua de panela de 60 g/L y otra, de 10 g/L. Mézclalas para tener **5 L** de **30 g/L**.', { hasta: r => r.V === 5 && Math.abs(r.c - 30) < 0.01, sol: { a: 2, b: 3 }, predice: pre('Mezclas 1 L de 60 g/L con 1 L de 10 g/L. ¿Qué concentración queda?', ['70 g/L', '35 g/L', '50 g/L'], 1, 'Se juntan 70 gramos, pero también dos litros: 70 entre 2.') }, 'Gramos con gramos y litros con litros: $120 + 30 = 150$ g en 5 L. La mezcla siempre queda entre las dos.')] });
  inmSuma('icf-cn-electrico-2', { 'El electroimán: un imán con interruptor': [inmHaz('electroiman', 'El cable se calienta con más de **3 A**. Sin pasar de ahí, levanta **12 clips** o más.', { hasta: (r, v) => r.k >= 12 && v.I <= 3, sol: { I: 3, N: 80 }, predice: pre('Duplicas la corriente y también las vueltas. ¿Cuántos clips levanta?', ['El doble', 'El triple', 'Cuatro veces más'], 2, 'El doble por la corriente y otra vez el doble por las vueltas: dos por dos.') }, 'Más vueltas, recta más inclinada: se consigue el mismo imán con menos corriente. Y se apaga con un botón.')] });
  inmSuma('icf-cn-cts-1', { 'Más difícil: la protección de grupo': [inmHaz('pueblo', 'El hospital tiene **10 camas**. **Vacuna** a los que hagan falta para que nunca haya más de 10 enfermos el mismo día.', { hasta: r => r.pico <= 10, sol: { q: 35 }, predice: pre('Se vacuna la mitad del pueblo. ¿Les sirve de algo a los que no se vacunaron?', ['No, solo protege al vacunado', 'Sí, se contagian menos', 'Los perjudica'], 1, 'Cada vacunado es un camino cerrado para el virus: también les llega menos a los demás.') }, 'La curva no solo baja: se aplana. Con menos caminos, el virus se demora y encuentra a menos personas.')] });
  inmSuma('icf-cn-cts-2', { 'Efecto invernadero': [inmHaz('invernadero', 'Antes de las fábricas había 280 ppm de CO₂ y 14 °C de media. Sube el **CO₂** hasta que el planeta quede **3 °C** más caliente.', { hasta: r => Math.abs(r.d - 3) < 0.05, sol: { C: 560 }, predice: pre('¿Cómo sería la Tierra sin nada de gases de invernadero?', ['Igual que hoy', 'Más caliente', 'Helada'], 2, 'El calor del suelo se escaparía entero. La media sería de unos 18 °C bajo cero.') }, 'Cada vez que el CO₂ se duplica, el planeta gana unos 3 °C. El efecto es necesario; el exceso calienta.')] });
  inmSuma('icf-cn-cts-3', { 'Paso a paso: placebo y grupo control': [inmHaz('placebo', 'Un anuncio dice: «mejoran 60 de cada 100». Mueve el **grupo control** hasta que ese remedio **no sirva de nada**.', { mueve: ['b'], hasta: r => r.d === 0, sol: { b: 60 }, predice: pre('Mejoraron 60 de 100 personas que tomaron el remedio. ¿Funciona?', ['Sí, son más de la mitad', 'No, faltaron 40', 'Falta saber cuántos mejoran sin él'], 2, 'Mucha gente se mejora sola. Sin un grupo que no lo tome, no se sabe qué hizo el remedio.') }, 'El mismo 60 puede ser un gran remedio o ninguno: lo decide el grupo control.')] });
})();
;
//#archivo js/explora-inmersa-ma.js
// Laboratorios inmersivos de Matemáticas y Sociales del Preicfes (spec 2026-12-27-icfes-inmersivo; motor en js/explora-inmersa.js).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar;

  // ---- Un tiro al aro: la parábola y = −a(x − h)² + k sale de la mano (0, 2) y el aro está en (4.6, 3.05).
  const ARO = [4.6, 3.05];
  const tiro = v => { const a = (v.k - 2) / v.h ** 2; return { a, y: x => v.k - a * (x - v.h) ** 2 }; };
  G.tiro = {
    titulo: 'Un tiro al aro', v: { h: 1.6, k: 3.6 }, dura: 2.1,
    mandos: { h: { n: 'Lugar del punto más alto (h)', u: 'm', min: 1.4, max: 4, paso: 0.1, c: 'c' }, k: { n: 'Altura máxima (k)', u: 'm', min: 2.6, max: 6, paso: 0.1, c: 'a' } },
    calc(v) { const q = tiro(v), yAro = q.y(ARO[0]); return { a: q.a, yAro, entra: Math.abs(yAro - ARO[1]) <= 0.1, xf: v.h + Math.sqrt(v.k / q.a) }; },
    lee: (v, r) => `$y = -${N(r.a, 3)}\\,(x - ${N(v.h)})^2 + ${N(v.k)}$`,
    dice: (v, r) => (r.entra ? 'Entra. El vértice da el punto más alto; el menos de adelante hace que abra hacia abajo.' : r.yAro > ARO[1] ? `Se pasa: al llegar al aro va a ${N(r.yAro, 1)} m, y el aro está a 3.05 m.` : `Se queda corto: al llegar al aro va a ${N(Math.max(0, r.yAro), 1)} m, y el aro está a 3.05 m.`),
    datos: (v, r) => [{ n: 'Eje', x: `x = ${N(v.h)}`, c: 'c' }, { n: 'Máximo', x: `${N(v.k)} m`, c: 'a' }, { n: 'En el aro', x: `${N(Math.max(0, r.yAro), 2)} m`, c: 'd' }],
    aspecto: 1.5, camara: { en: [-3.2, 4.4, 12], mira: [0.2, 2.6, 0] },
    monta(T, K) {
      const c = { son: false, prev: [] }; T.piso({ y: -0.31 }); T.caja({ t: [10.5, 0.3, 6], c: 'n', en: [0, -0.15, 0], redondo: 0.2, rugoso: 0.25, propia: 0.3 });
      T.toro({ r: 1.6, grosor: 0.03, c: 'blanco', rot: [Math.PI / 2, 0, 0], en: [-3.2, 0.02, 0], sombra: false }); c.X = x => -3.2 + x * 1.4; const xa = c.X(ARO[0]);
      // tablero, aro y malla
      K.varilla([xa + 1.2, 0, 0], [xa + 1.2, 3.6, 0], 0.09, { metal: 0.6 }); K.varilla([xa + 1.2, 3.55, 0], [xa + 0.55, 3.55, 0], 0.06, { metal: 0.6 }); T.caja({ t: [0.08, 1.25, 2.1], c: 'blanco', opac: 0.28, en: [xa + 0.5, 3.75, 0], redondo: 0.02 }); T.caja({ t: [0.03, 0.55, 0.7], c: 'a', en: [xa + 0.44, 3.5, 0], redondo: 0.02, opac: 0.7 });
      T.toro({ r: 0.34, grosor: 0.035, c: 'd', metal: 0.5, rot: [Math.PI / 2, 0, 0], en: [xa, ARO[1], 0] }); K.varilla([xa + 0.34, ARO[1], 0], [xa + 0.48, ARO[1], 0], 0.04, { c: 'd' });
      c.red = T.grupo({ en: [xa, ARO[1], 0] }); for (let k = 0; k < 12; k++) for (const s of [-1, 1]) K.varilla([0.33 * Math.cos(k * 0.524), 0, 0.33 * Math.sin(k * 0.524)], [0.2 * Math.cos((k + s) * 0.524), -0.5, 0.2 * Math.sin((k + s) * 0.524)], 0.01, { c: 'blanco', dentro: c.red });
      // quien lanza: una figura simple con los brazos arriba
      const p = T.grupo({ en: [-3.45, 0, 0] }); T.esfera({ r: 0.2, c: 'b1', en: [0, 1.6, 0], dentro: p }); K.torno([[0, 0.72], [0.22, 0.74], [0.28, 1.25], [0.14, 1.38], [0, 1.4]], { c: 'a', dentro: p }); for (const z of [-0.12, 0.12]) { K.varilla([0, 0.8, z], [0, 0, z], 0.08, { c: 'n1', dentro: p }); K.varilla([0, 1.28, z * 2], [0.22, 1.85, z], 0.055, { c: 'b1', dentro: p }); }
      c.b = T.esfera({ r: 0.2, c: 'oro', rugoso: 0.6 }); for (const r of [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]]) T.toro({ r: 0.2, grosor: 0.007, c: 'n', rot: r, dentro: c.b, sombra: false });
      c.ras = K.rastro(26, { c: 'd', r: 0.055, brillo: true }); c.fan = K.rastro(26, { c: 'gris', r: 0.04, opac: 0.6 }); c.eje = T.caja({ t: [0.02, 1, 2.2], c: 'c', opac: 0.28, sombra: false }); c.v = T.esfera({ r: 0.1, c: 'a', brillo: true }); c.vieja = null; return c;
    },
    cambia(c, v, r) { if (c.pts) c.fan.pinta(c.pts); c.pts = Array.from({ length: 26 }, (_, i) => { const x = i / 25 * (r.entra ? ARO[0] : r.xf); return [c.X(x), tiro(v).y(x), 0]; }); c.eje.scale.y = v.k; c.eje.position.set(c.X(v.h), v.k / 2, 0); c.v.position.set(c.X(v.h), v.k, 0); },
    cuadro(c, v, r, t) {
      const f = r.entra ? ARO[0] : r.xf, u = Math.min(1, t / 1.3), x = u * f, y = tiro(v).y(x), cae = r.entra && u >= 1 ? Math.min(2.85, 5 * (t - 1.3) ** 2 * 1.4 + (t - 1.3) * 2) : 0; c.b.position.set(c.X(x), Math.max(0.2, y - cae), 0); c.b.rotation.z = -t * 5; c.ras.pinta(c.pts || [], Math.ceil(u * 26));
      const m = r.entra && u >= 1 ? Math.max(0, 1 - (t - 1.3) * 2) : 0; c.red.scale.set(1 + 0.15 * m, 1 + 0.35 * m, 1 + 0.15 * m); if (u < 1) c.son = false; else if (!c.son) { c.son = true; r.entra ? XS.merge?.() : XS.pop?.(); }
    },
    grafs(v, r) { const q = tiro(v); return [{ x: { n: 'Distancia x (m)', de: 0, a: 6, paso: 1 }, y: { n: 'Altura y (m)', de: 0, a: 6, paso: 1 }, marcas: [], curvas: [{ p: [[v.h, 0], [v.h, v.k]], c: 'c', cls: 'fan' }, { p: INM.curva(q.y, 0, Math.min(6, r.xf)), c: 'a' }, { p: [[4.35, 3.05], [4.85, 3.05]], c: 'd', n: 'aro', lado: 'start', en: [4.95, 2.9] }], asas: [{ k: 'h', en: [v.h, 0], c: 'c', de: x => x }, { k: 'k', en: [v.h, v.k], c: 'a', de: (x, y) => y }], punto(_, _r, t) { const x = Math.min(1, t / 1.3) * (r.entra ? ARO[0] : Math.min(6, r.xf)); return [x, Math.max(0, q.y(x)), 'd']; } }]; },
  };

  // ---- Una pelota lanzada derecho hacia arriba: el camino es una recta; la gráfica, una parábola. h = vt − 5t².
  G.arriba = {
    titulo: 'Una pelota lanzada hacia arriba', v: { v0: 10 }, dura: v => v.v0 / 5 + 0.3, mandos: { v0: { n: 'Rapidez de lanzamiento', u: 'm/s', min: 5, max: 25, paso: 1, c: 'a' } },
    calc: v => ({ ts: v.v0 / 10, tt: v.v0 / 5, hm: v.v0 ** 2 / 20 }), lee: (v, r) => `$h = -5t^2 + ${v.v0}t \\qquad t = ${N(r.ts)}\\ \\text{s},\\ h = ${N(r.hm)}\\ \\text{m}$`,
    dice: (v, r) => `Sube ${N(r.ts)} s y baja otros ${N(r.ts)}. Va y vuelve por la misma línea recta: la que se curva es la gráfica.`,
    datos(v, r, t) { const q = Math.min(t, r.tt); return [{ n: 'Tiempo', x: `${N(q, 1)} s`, c: 'c' }, { n: 'Altura', x: `${N(v.v0 * q - 5 * q * q, 1)} m`, c: 'a' }, { n: 'Máxima', x: `${N(r.hm)} m`, c: 'd' }]; },
    aspecto: 0.8, camara: { en: [4.5, 4.6, 13], mira: [-0.6, 3.3, 0] },
    monta(T, K) {
      K.mesa(8, 5); const c = { son: false }; T.caja({ t: [1.1, 6.6, 1.1], c: 'b1', en: [-2, 3.3, -0.8], redondo: 0.03 }); T.caja({ t: [1.25, 0.14, 1.25], c: 'a3', en: [-2, 6.65, -0.8] });
      for (let i = 0; i < 7; i++) for (const x of [-0.25, 0.25]) T.caja({ t: [0.24, 0.42, 0.04], c: 'a', en: [-2 + x, 0.7 + i * 0.87, -0.23], rugoso: 0.1, sombra: false });
      K.varilla([-0.8, 0, 0], [-0.8, 6.7, 0], 0.05, { metal: 0.6 }); for (let m = 0; m <= 30; m += 5) { T.caja({ t: [0.28, 0.03, 0.03], c: 'gris', en: [-0.68, 0.2 + m * 0.21, 0] }); T.etiqueta(`${m} m`, { en: [-1.35, 0.2 + m * 0.21, 0], cls: 'num' }); }
      c.b = T.esfera({ r: 0.22, c: 'd', rugoso: 0.35 }); c.s = K.nube(26, { r: 0.09, c: 'd', opac: 0.55, sombra: false }); c.tope = T.toro({ r: 0.42, grosor: 0.025, c: 'a', brillo: true, rot: [Math.PI / 2, 0, 0], sombra: false });
      T.cilindro({ r: 0.35, h: 0.14, c: 'gris', metal: 0.6, en: [0, 0.05, 0] }); return c;
    },
    cuadro(c, v, r, t) { const Y = q => 0.2 + (v.v0 * q - 5 * q * q) * 0.21, q = Math.min(t, r.tt); c.b.position.set(0, Y(q) + 0.05, 0); c.tope.position.set(0, Y(r.ts) + 0.05, 0); for (let k = 0; k < 26; k++) { const s = k * 0.2; s <= q ? c.s.pon(k, 0.42, Y(s), 0) : c.s.pon(k, 0, -99, 0, 0); } c.s.lista(); if (t < r.tt) c.son = false; else if (!c.son) { c.son = true; XS.pop?.(); } },
    grafs: (v, r) => [{ x: { n: 'Tiempo t (s)', de: 0, a: 5, paso: 1 }, y: { n: 'Altura h (m)', de: 0, a: 35, paso: 5 }, curvas: [{ p: [[r.ts, 0], [r.ts, r.hm], [0, r.hm]], c: 'c', cls: 'fan' }, { p: INM.curva(t => v.v0 * t - 5 * t * t, 0, r.tt), c: 'a' }], asas: [{ k: 'v0', en: [r.ts, r.hm], c: 'a', de: (x, y) => Math.sqrt(Math.max(0, y) * 20) }], punto: (w, q, t) => { const s = Math.min(t, r.tt); return [s, v.v0 * s - 5 * s * s, 'd']; } }],
  };

  // ---- Una caja sin tapa con una hoja de 12 × 12 cm: se cortan cuadrados de lado x en las esquinas y se dobla.
  const vol = x => x * (12 - 2 * x) ** 2;
  G.caja = {
    titulo: 'Una hoja que se dobla y se vuelve caja', v: { x: 4.5 }, dura: 2.4, mandos: { x: { n: 'Lado del corte (x)', u: 'cm', min: 0.5, max: 5.5, paso: 0.5, c: 'c' } },
    calc: v => ({ b: 12 - 2 * v.x, V: vol(v.x) }), lee: (v, r) => `$V = ${N(r.b)} \\cdot ${N(r.b)} \\cdot ${N(v.x)} = ${N(r.V)}\\ \\text{cm}^3$`,
    dice: (v, r) => (v.x < 2 ? 'Muy ancha pero bajita: todavía puede guardar más.' : v.x > 2 ? 'Más alta, pero se quedó angosta: guarda menos de lo que podría.' : 'Ni muy baja ni muy angosta. Con esta hoja no se puede guardar más.'),
    datos: (v, r) => [{ n: 'Base', x: `${N(r.b)} × ${N(r.b)}`, c: 'a' }, { n: 'Altura', x: `${N(v.x)} cm`, c: 'c' }, { n: 'Volumen', x: `${N(r.V)} cm³`, c: 'd' }],
    aspecto: 1.2, camara: { en: [4, 6.2, 7.4], mira: [0, 0.5, 0] },
    monta(T, K) {
      K.mesa(9, 7); const c = { e: 0.42, son: false }; c.base = T.caja({ t: [1, 0.07, 1], c: 'a1', redondo: 0.1 }); c.par = [0, 1, 2, 3].map(k => { const g = T.grupo(); g.rotation.order = 'YXZ'; g.rotation.y = k * Math.PI / 2; const h = T.grupo({ dentro: g }); h.userData.m = T.caja({ t: [1, 0.07, 1], c: k % 2 ? 'a' : 'a1', en: [0, 0, 0.5], dentro: h, redondo: 0.1 }); g.userData.h = h; return g; });
      c.cor = [0, 1, 2, 3].map(() => T.caja({ t: [1, 0.07, 1], c: 'gris', opac: 0.6, redondo: 0.1 })); c.agua = T.caja({ t: [1, 1, 1], c: 'd', opac: 0.55, redondo: 0.01, sombra: false }); return c;
    },
    cuadro(c, v, r, t) {
      const e = c.e, b = r.b * e, h = v.x * e, k = xpClamp((t - 0.35) / 1, 0, 1), d = k * k * (3 - 2 * k), y = 0.06; c.base.scale.set(b, 1, b); c.base.position.y = y;
      c.par.forEach((g, i) => { const q = g.userData.h; q.position.set(0, y, b / 2); q.rotation.x = -Math.PI / 2 * d; q.scale.set(b, 1, h); });
      c.cor.forEach((o, i) => { const sx = i % 2 ? 1 : -1, sz = i < 2 ? 1 : -1, lejos = d * 0.9; o.scale.set(h * 0.97, 1, h * 0.97); o.position.set(sx * (b / 2 + h / 2 + lejos * 0.5), y, sz * (b / 2 + h / 2 + lejos * 0.5)); });
      const f = xpClamp((t - 1.4) / 0.9, 0, 1); c.agua.visible = f > 0.01; c.agua.scale.set(b * 0.96, Math.max(0.01, h * 0.96 * f), b * 0.96); c.agua.position.y = y + 0.04 + h * 0.48 * f; if (t < 1.3) c.son = false; else if (!c.son) { c.son = true; XS.merge?.(); }
    },
    grafs: (v, r) => [{ x: { n: 'Corte x (cm)', de: 0, a: 6, paso: 1 }, y: { n: 'Volumen (cm³)', de: 0, a: 140, paso: 20 }, curvas: [{ p: INM.curva(vol, 0, 6), c: 'd' }, { p: [[v.x, 0], [v.x, r.V], [0, r.V]], c: 'c', cls: 'fan' }], asas: [{ k: 'x', en: [v.x, r.V], c: 'd', de: x => x }] }],
  };

  // ---- Un tablero de Galton: cada clavo manda la bola a un lado o al otro. Con n filas, la desviación es √n ÷ 2.
  const BOLAS = 140, lado = (k, f) => { const s = az((k >> 1) + 120, f * 1.7 + 0.3) < 0.5 ? 0 : 1; return k % 2 ? 1 - s : s; }   /* de a dos, una espejo de la otra: el centro queda en 0 */, cae = (k, n) => { let s = 0; for (let f = 0; f < n; f++) s += lado(k, f); return s; };
  const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return c / 2 ** n; };
  G.clavos = {
    titulo: 'Bolas que caen entre clavos', v: { n: 1 }, dura: v => 6.2 + v.n * 0.2, mandos: { n: { n: 'Filas de clavos', min: 1, max: 9, paso: 1, c: 'a' } },
    calc: v => ({ s: Math.sqrt(v.n) / 2, varz: v.n / 4 }), lee: (v, r) => `$\\text{varianza} = ${N(r.varz, 2)} \\qquad \\sigma = \\sqrt{${N(r.varz, 2)}} = ${N(r.s, 2)}$`,
    dice: v => (v.n <= 2 ? 'Pocos desvíos: todas caen cerca del centro.' : v.n >= 7 ? 'Muchos desvíos: el montón se abre y la desviación crece, pero despacio.' : 'Cada fila abre un poco más el montón. El centro no se mueve.'),
    datos: (v, r) => [{ n: 'Centro', x: '0', c: 'c' }, { n: 'Varianza', x: N(r.varz, 2), c: 'a' }, { n: 'Desviación', x: N(r.s, 2), c: 'd' }],
    aspecto: 1.05, camara: { en: [2.2, 4.2, 13], mira: [0, 3.2, 0] },
    monta(T, K) {
      K.mesa(8.5, 3.5); const c = { T, K, g: null, son: 0 }; T.caja({ t: [7.2, 6.5, 0.12], c: 'n', en: [0, 3.25, -0.32], redondo: 0.3 }); T.caja({ t: [7.2, 6.5, 0.04], c: 'b1', opac: 0.09, en: [0, 3.25, 0.34], sombra: false }); K.torno([[0.12, 0], [0.7, 0.55], [0.76, 0.55], [0.18, -0.02]], { c: 'gris', metal: 0.6, en: [0, 6.45, 0] }); c.b = K.nube(BOLAS, { r: 0.105, c: 'd' }); return c;
    },
    cambia(c, v) {
      const { T, K } = c; if (c.g) T.quita(c.g); c.g = T.grupo(); const p = 0.62, dy = 0.34; for (let f = 0; f < v.n; f++) for (let k = 0; k <= f; k++) { const x = (k - f / 2) * p, y = 6.1 - f * dy; T.cilindro({ r: 0.07, h: 0.62, c: 'b1', rot: [Math.PI / 2, 0, 0], en: [x, y, 0], dentro: c.g }); }
      for (let k = 0; k <= v.n + 1; k++) T.caja({ t: [0.03, 2.6, 0.6], c: 'b1', opac: 0.5, en: [(k - (v.n + 1) / 2) * p, 1.3, 0], dentro: c.g, sombra: false }); c.pila = {}; const q = []; for (let k = 0; k < BOLAS; k++) { const d = cae(k, v.n), i = c.pila[d] = (c.pila[d] ?? -1) + 1; q.push([d, i]); } c.q = q; const mx = Math.max(...Object.values(c.pila)) + 1; c.alto = Math.min(0.105, 2.5 / Math.ceil(mx / 4));
    },
    cuadro(c, v, r, t) {
      if (!c.q) return; const p = 0.62, dy = 0.34; for (let k = 0; k < BOLAS; k++) { const s = t - k * 0.035; if (s < 0) { c.b.pon(k, 0, -99, 0, 0); continue; }
        const f = s / 0.2; let x, y, z = 0; if (f < v.n) { const i = Math.floor(f), u = f - i; let m = 0; for (let j = 0; j < i; j++) m += lado(k, j); const x0 = (m - i / 2) * p, x1 = x0 + (lado(k, i) ? 0.5 : -0.5) * p; x = x0 + (x1 - x0) * u; y = 6.3 - i * dy - dy * u * u + 0.1 * Math.sin(Math.PI * u); } else { const [d, i] = c.q[k], fin = 0.13 + Math.floor(i / 4) * c.alto * 1.75, u = Math.min(1, (f - v.n) / 3), y0 = 6.3 - v.n * dy; x = (d - v.n / 2) * p + ((i % 2) - 0.5) * 0.24 * u; z = ((i >> 1) % 2 - 0.5) * 0.24 * u; y = y0 + (fin - y0) * u * u; }
        c.b.pon(k, x, y, z, Math.min(1, c.alto / 0.09)); } c.b.lista();
    },
    grafs(v, r) { const p = []; for (let k = 0; k <= v.n; k++) { const h = binom(v.n, k) * 100, x = k - v.n / 2; p.push([x - 0.5, h], [x + 0.5, h]); } const cen = [[p[0][0], 0], ...p, [p.at(-1)[0], 0]]; return [{ x: { n: 'Distancia al centro', de: -5, a: 5, paso: 1 }, y: { n: 'Bolas (%)', de: 0, a: 60, paso: 10 }, curvas: [{ p: cen, c: 'a', cls: 'area' }, { p: cen, c: 'a' }, { p: [[-r.s, 56], [r.s, 56]], c: 'd', n: 'una desviación a cada lado', en: [5, 50] }] }]; },
  };

  // ---- Colombia en relieve: un corte de occidente a oriente por la latitud de Bogotá (altura real, cada 0.05°).
  const PERFIL = [0,0,0,0,10,30,50,60,90,70,80,40,40,60,60,40,70,100,210,260,400,670,920,1340,1900,1590,1280,1610,1180,960,940,1000,1260,1160,1220,1380,1590,1790,1900,2260,2760,3600,3870,4040,3730,3660,3160,2480,1730,1260,890,350,260,260,290,820,590,650,1180,850,910,1200,1390,2150,2600,2560,2500,2510,2600,2930,3040,2820,2550,3070,3530,3170,2860,2380,2270,1970,2220,2220,1450,770,540,620,720,350,510,280,290,340,350,240,200,190,190,180,180,180,170,170,170,170,170,170,170,170,160,160,160,150,140,140,140,140,140,140,140,140,140,150,150,150,150,150,150,150,150,150,150];
  const KM = 5.55, LON0 = -77.5, alturaKm = km => { const i = xpClamp(km / KM, 0, PERFIL.length - 1), a = Math.floor(i), b = Math.min(PERFIL.length - 1, a + 1); return PERFIL[a] + (PERFIL[b] - PERFIL[a]) * (i - a); };
  const lugar = km => (km < 110 ? 'la costa pacífica' : km < 158 ? 'la cordillera Occidental' : km < 178 ? 'el valle del Cauca' : km < 278 ? 'la cordillera Central' : km < 308 ? 'el valle del Magdalena' : km < 465 ? 'la cordillera Oriental' : 'los Llanos Orientales');
  G.relieve = {
    titulo: 'El relieve de Colombia y un corte por la latitud de Bogotá', v: { km: 20 }, mandos: { km: { n: 'Kilómetros hacia el oriente', u: 'km', min: 0, max: 700, paso: 10, c: 'd' } },
    calc: v => { const h = alturaKm(v.km); return { h, T: 28 - 6 * h / 1000, l: lugar(v.km) }; }, lee: (v, r) => `$28 - 6 \\cdot ${N(r.h / 1000, 2)} = ${N(r.T, 0)}\\ °\\text{C}$`,
    dice: (v, r) => `Estás en ${r.l}: ${r.h <= 1000 ? 'tierra caliente' : r.h <= 2000 ? 'clima templado' : r.h <= 3000 ? 'tierra fría' : 'páramo, muy frío'}.`,
    datos: (v, r) => [{ n: 'Altura', x: `${N(Math.round(r.h / 10) * 10, 0)} m`, c: 'a' }, { n: 'Temperatura', x: `${N(r.T, 0)} °C`, c: 'c' }],
    aspecto: 0.85, camara: { en: [0, 13, 10.5], mira: [0, 0, 0.2] }, orbita: { phMin: 0.1, phMax: 1.3 },
    monta(T, K) {
      // El mapa va a escala: 300 × 412 unidades del lienzo de Sociales; el alto está exagerado unas 45 veces.
      const W = 7.4, D = W * 412 / 300, u = W / 300, c = { u, X: lon => ((lon + 79.3) * Math.cos(4.5 * Math.PI / 180) * 24 + 4 - 150) * u, z: ((12.75 - 4.65) * 24 + 4 - 206) * u, e: 0.24 }, nx = 180, nz = 247;
      const s = K.superficie({ t: [W, D], n: [nx, nz], colores: true, rugoso: 0.75 }), P = s.geometry.attributes.position; T.piso({ y: -0.35 }); T.caja({ t: [W + 0.3, 0.3, D + 0.3], c: 'n', en: [0, -0.2, 0], redondo: 0.1 });
      const im = new Image(); im.onload = () => {
        if (!s.parent) return; const cv = document.createElement('canvas'); cv.width = 600; cv.height = 824; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 600, 824); const a = g.getImageData(0, 0, 600, 824).data;
        let mk = null; if (typeof SC_GEO !== 'undefined') { g.clearRect(0, 0, 600, 824); g.save(); g.scale(2, 2); for (const d of SC_GEO.colombia.deps) g.fill(new Path2D(d.d)); g.restore(); mk = g.getImageData(0, 0, 600, 824).data; }
        const pal = [[0, 'c3'], [0.12, 'c'], [0.3, 'd'], [0.5, 'd1'], [0.7, 'gris'], [0.95, 'blanco']].map(([q, n]) => [q, K.col(n)]), mar = K.col('a'), t = K.col('a'), som = K.col('n');
        const at = (x, z) => { const px = xpClamp(Math.round((x + W / 2) / W * 599), 0, 599), pz = xpClamp(Math.round((z + D / 2) / D * 823), 0, 823); return (pz * 600 + px) * 4; };
        s.userData.pinta((x, z) => { const q = a[at(x, z)] / 255; return q * q * 5 * c.e; }, (x, y, z) => { const i = at(x, z), h = y / (5 * c.e); if (a[i] < 3) return t.copy(mar); let k = 1; while (k < pal.length - 1 && h > pal[k][0]) k++; t.copy(pal[k - 1][1]).lerp(pal[k][1], xpClamp((h - pal[k - 1][0]) / (pal[k][0] - pal[k - 1][0]), 0, 1)); return mk && !mk[i + 3] ? t.lerp(som, 0.62) : t; }); T.despierta();
      }; im.src = 'brand/mapas/colombia-altura.webp';
      T.tubo(Array.from({ length: 131 }, (_, i) => [c.X(LON0 + i * 0.05), PERFIL[i] / 1000 * c.e + 0.05, c.z]), { r: 0.035, c: 'blanco', brillo: true, seg: 260, sombra: false });
      c.pin = T.grupo(); T.cono({ r: 0.2, h: 0.6, c: 'blanco', brillo: true, rot: [Math.PI, 0, 0], en: [0, 0.34, 0], dentro: c.pin }); T.esfera({ r: 0.23, c: 'blanco', brillo: true, en: [0, 0.65, 0], dentro: c.pin });
      T.etiqueta('Bogotá', { en: [c.X(-74.08), 1.15, c.z], cls: 'num' }); T.etiqueta('Pacífico', { en: [c.X(-78.4), 0.3, c.z], cls: 'num' }); T.etiqueta('Llanos', { en: [c.X(-71.3), 0.45, c.z - 0.5], cls: 'num' }); return c;
    },
    cuadro(c, v, r, t, dt) { const k = 1 - Math.exp(-dt * 10); c.km = (c.km ?? v.km) + (v.km - (c.km ?? v.km)) * k; c.pin.position.set(c.X(LON0 + c.km / KM * 0.05), alturaKm(c.km) / 1000 * c.e + 0.06 * Math.sin(t * 3) + 0.08, c.z); },
    grafs: (v, r) => [{ x: { n: 'Kilómetros hacia el oriente', de: 0, a: 700, paso: 100 }, y: { n: 'Altura (m)', de: 0, a: 5000, paso: 1000 }, marcas: [{ y: 1000, t: 'hasta aquí, tierra caliente' }], curvas: [{ p: INM.curva(alturaKm, 0, 700, 130), c: 'c', cls: 'area' }, { p: INM.curva(alturaKm, 0, 700, 130), c: 'c' }], asas: [{ k: 'km', en: [v.km, r.h], c: 'd', de: x => x }] }],
  };

  inmSuma('icf-ma-curvas-1', {
    'Máximo o mínimo': [inmHaz('tiro', 'La pelota sale de la mano, a 2 m. Mueve el **punto más alto** hasta que entre en el aro, a 4.6 m de distancia y 3.05 m de altura.', { hasta: r => r.entra, sol: { h: 2.6, k: 4.6 }, predice: { q: 'El camino de la pelota abre hacia abajo. ¿Qué tiene su vértice?', ops: ['El punto más alto', 'El punto más bajo', 'El lugar donde cae'], bien: 0, porque: 'Con signo menos delante del cuadrado, el vértice es el máximo: $h$ dice dónde y $k$, qué tan alto.' } }, 'En $y = -a(x - h)^2 + k$ el vértice se lee sin cuentas: está en $(h, k)$.')],
    'Más difícil: tiempo o altura': [inmHaz('arriba', 'Lanza la pelota derecho hacia arriba. Ajusta la **rapidez** hasta que suba exactamente **20 m**.', { hasta: r => r.hm === 20, sol: { v0: 20 }, predice: { q: 'La gráfica de altura contra tiempo es una parábola. ¿Qué camino sigue la pelota en el aire?', ops: ['Una parábola, como la gráfica', 'Una línea recta: sube y baja', 'Medio círculo'], bien: 1, porque: 'El eje horizontal de la gráfica es el tiempo, no el suelo. La pelota sube y baja por la misma recta.' } }, '$h = -5t^2 + 20t$: llega a 20 m en 2 s y cae a los 4 s. La gráfica no es una foto del camino.')],
  });
  inmSuma('icf-ma-medida-3', { 'Piel y litros': [inmHaz('caja', 'De una hoja de 12 × 12 cm se cortan cuadrados en las esquinas y se dobla una caja. Busca el corte con el que **guarda más**.', { hasta: (r, v) => v.x === 2, sol: { x: 2 }, predice: { q: 'La hoja es siempre la misma. ¿Qué caja guarda más?', ops: ['La más alta', 'La de base más ancha', 'Una intermedia'], bien: 2, porque: 'Al subir la altura se encoge la base. El volumen crece, llega a un máximo y baja.' } }, 'Corte de 2 cm: $8 \\cdot 8 \\cdot 2 = 128$ cm³. Con la misma hoja, la forma decide cuánto cabe.')] });
  inmSuma('icf-ma-dispersion-1', { 'Desviación estándar': [inmHaz('clavos', 'En cada clavo la bola se va a un lado o al otro. Cambia las **filas** hasta que la desviación sea **1**.', { hasta: r => r.s === 1, sol: { n: 4 }, predice: { q: 'Hay 1 fila de clavos. Si se ponen 4, ¿cuánto crece la desviación?', ops: ['Es 4 veces mayor', 'Es el doble', 'Queda igual'], bien: 1, porque: 'La varianza sí se hace 4 veces mayor. La desviación es su raíz cuadrada: el doble.' } }, 'La varianza pasó de 0.25 a 1; la desviación, de 0.5 a 1. La raíz hace que crezca más despacio.')] });
  inmSuma('icf-sc-geografia-1', { 'Regiones y altura': [inmHaz('relieve', 'Viaja hacia el oriente por la latitud de Bogotá. Pasa la cordillera Central y detente en el **valle del Magdalena**.', { hasta: r => r.l === 'el valle del Magdalena', sol: { km: 290 }, predice: { q: 'El valle del Magdalena queda entre dos cordilleras altas. ¿Cómo es su clima?', ops: ['Frío, por estar entre montañas', 'Caliente, por estar bajo', 'Con nieve en diciembre'], bien: 1, porque: 'Cuenta la altura del lugar, no la de sus vecinos: el fondo del valle está a menos de 300 m.' } }, 'En pocos kilómetros se pasa de páramo a tierra caliente: en Colombia el clima cambia con la altura.')] });
})();
;
//#archivo js/explora-icf-cn-organelos-viva.js
// Ciencias del Preicfes · «Las partes de la célula» contada como una historia y con la célula en la mano (spec 2026-12-30-celula-viva).
// Mismo molde de Aritmética (xpNarra, js/explora-molde.js): Hooke y sus celdas vacías (Londres, 1665) dejan una pregunta, cada idea
// se ve en la célula en 3D o en 2D (js/explora-celula.js), se usa y se practica, y la historia se cierra con el microscopio
// electrónico. Los ejercicios son los de siempre (js/courses/preicfes-cn-organelos.js); ningún ejemplo repite los suyos.
{
  const H = HIS, M = SIM.modelos, E = 'icf-cn-organelos-1';
  const historia = o => ({ mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', ...o });
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');

  // ------------------------------------------------------------------------------------------- la historia: Hooke y el corcho
  const cobre = (x, y) => H.g(x, y, 1, H.r(-20, -5, 40, 5, 'barro2', 2) + H.r(10, -58, 4, 54, 'oro', 2) + H.r(-14, -26, 28, 4, 'oro', 1) + H.r(-7, -66, 14, 34, 'oro', 3) + H.r(-7, -66, 5, 34, 'velo', 3) + H.r(-5, -74, 10, 9, 'negro', 2) + H.r(-4, -33, 8, 6, 'negro', 1) + H.r(-8, -29, 16, 3, 'barro', 1), 0, 'cobre');
  // Lo que se ve por la lente: celdas de corcho, como un panal. o: cuánto se ven.
  const corcho = (x, y, q, o) => {
    const P = H.celdas(x, y, 9.6, 6).filter(c => Math.hypot(c[0] - x, c[1] - y) < q - 6);
    return H.c(x, y, q + 5, 'oro') + H.c(x, y, q, 'barro2') + H.f(o, P.map(c => H.hexa(c[0], c[1], 7.6, 'negro')).join(''), 'celdas');
  };
  M['cel-hooke'] = historia({
    alto: 190, v: { lente: 0, voz: 0, muerta: 0, q: 0 },
    dib: v => H.noche(190, { luna: [300, 28] }) + H.suelo(160, 190) + H.mesa(96, 162, 1.05) + cobre(112, 130) + H.r(64, 126, 20, 5, 'barro', 2)
      + H.persona(40, 168, 1.2, { pelo: 'largo', tela: 3, mano: [28, -36] })
      + H.f(v.lente, H.p('M112 60 L196 34 M112 66 L190 134', 'li pun') + corcho(240, 92, 56, 1) + H.f(v.voz, H.r(192, 150, 96, 24, 'hueco', 8) + H.t(240, 167, '«cells»: celdas', 's ho'), 'voz') + H.f(v.muerta, H.t(240, 24, 'solo quedan las paredes', 's hm'), 'muerta') + H.f(v.q, H.c(240, 92, 24, 'cielo') + H.t(240, 101, '¿?', 'B ho'), 'duda'), 'lente'),
  });

  // --------------------------------------------------------------------------------------- dónde aparece: insulina, riego, vuelo, pan
  const bicho = (x, y, o, k) => H.g(x, y, 1, H.r(-22, -10, 44, 20, 'verde', 10) + H.p('M-10 0 Q-6 -8 0 0 T10 0 Q6 7 0 2 T-10 0', 'lio') + H.f(o, H.c(28, -8, 3.4, 'oro') + H.c(33, 2, 3.4, 'oro') + H.c(27, 10, 3.4, 'oro'), 'sale'), 0, k);
  const lechuga = (x, y, f, k) => H.g(x, y, 1, [-1, 1, -0.5, 0.5, 0].map((a, i) => { const dx = a * (30 + 16 * (1 - f)), h = 22 + 30 * f - Math.abs(a) * 10; return H.p(`M0 0 Q${dx - 16} ${-h * 0.5} ${dx} ${-h} Q${dx + 16} ${-h * 0.5} 0 0 Z`, i % 2 ? 'hoja' : 'hoja2'); }).join(''), 0, k);
  M['cel-vueltas'] = hisVueltas([
    () => H.suelo(150, 180) + H.p('M112 30 H168 V66 L196 142 Q198 150 188 150 H92 Q82 150 84 142 L112 66 Z', 'vidrio') + H.p('M101 96 H179 L194 140 Q196 148 188 148 H92 Q84 148 86 140 Z', 'agua2') + bicho(124, 116, 1, 'bac1') + bicho(152, 134, 1, 'bac2') + H.l(206, 118, 238, 118, 'lib') + H.r(246, 88, 40, 56, 'papel', 6) + H.r(252, 78, 28, 12, 'azul', 3) + H.r(246, 108, 40, 18, 'oro') + H.t(266, 166, 'insulina', 's ho'),
    () => H.suelo(134, 180) + lechuga(92, 140, 0, 'floja') + H.t(92, 166, 'sin agua', 's hm') + H.l(150, 116, 186, 116, 'lib') + H.p('M166 72 Q176 88 166 94 Q156 88 166 72 Z', 'agua') + lechuga(248, 140, 1, 'firme') + H.t(248, 166, 'media hora en agua', 's hl'),
    () => H.suelo(156, 180, 'hoja2') + H.g(166, 88, 1.5, H.p('M-4 -4 Q-34 -44 -58 -38 Q-44 -8 -8 6 Z', 'verde') + H.p('M4 -6 Q-2 -48 22 -60 Q30 -26 14 2 Z', 'velo') + H.p('M-20 14 Q-6 -16 18 -14 Q34 -14 32 -2 Q22 14 -2 18 L-34 32 L-26 18 Z', 'hoja') + H.p('M14 2 Q26 6 32 -2 Q26 14 10 14 Z', 'rojo') + H.p('M32 -5 L66 -9 L32 -1 Z', 'negro') + H.c(23, -6, 2, 'negro'), 0, 'colibri') + H.l(286, 156, 280, 92, 'lil') + [0, 72, 144, 216, 288].map(a => `<g transform="translate(280 78) rotate(${a})">${H.e(0, -11, 5, 11, 'rojo')}</g>`).join('') + H.c(280, 78, 5, 'oro'),
    () => H.suelo(146, 180, 'barro2') + H.p('M50 146 Q44 92 106 88 Q168 92 162 146 Z', 'barro') + H.p('M50 146 Q44 92 106 88 Q90 100 84 146 Z', 'velo') + H.p('M82 104 L92 122 M106 98 L112 118 M130 104 L132 122', 'lib') + H.c(250, 84, 48, 'hueco') + [[238, 76, 15], [264, 92, 17], [240, 106, 10], [268, 64, 9]].map(([x, y, q]) => H.c(x, y, q, 'luna') + H.c(x - q * 0.2, y, q * 0.36, 'barro')).join('') + H.l(158, 110, 200, 92, 'li pun') + H.t(250, 154, 'levaduras', 's ho'),
  ]);

  // ------------------------------------------------------------------------------------------- el final: el microscopio electrónico
  M['cel-final'] = historia({
    alto: 190, v: { ve: 0, tres: 0, lis: 0, nobel: 0, viva: 0 },
    dib: (v, K) => H.noche(190) + H.suelo(160, 190)
      + H.f(1 - v.tres, H.g(74, 160, 1, H.r(-30, -26, 60, 26, 'gris2', 3) + H.r(-15, -118, 30, 94, 'gris', 6) + H.r(-15, -118, 9, 94, 'velo', 6) + H.r(-20, -96, 40, 8, 'piedra', 2) + H.r(-20, -68, 40, 8, 'piedra', 2) + H.r(-8, -132, 16, 16, 'piedra', 3) + H.c(0, -14, 8, 'verde'), 0, 'electronico'), 'maquina')
      + H.f(v.tres, H.persona(38, 164, 1, { tela: 1, mano: [14, -32] }) + H.persona(80, 166, 1, { tela: 2, piel: 1, mano: [14, -32] }).replace('data-xk="persona"', 'data-xk="palade"') + H.persona(122, 164, 1, { tela: 3, mano: [14, -32] }).replace('data-xk="persona"', 'data-xk="duve"'), 'cientificos')
      + H.f(v.nobel, H.c(80, 52, 19, 'oro') + H.c(80, 52, 14, 'luna') + H.t(80, 57, '1974', 's tinta'), 'medalla')
      + H.r(166, 14, 162, 140, 'hueco', 12) + H.f(1 - v.ve, corcho(247, 84, 52, 1), 'viejo')
      + H.f(v.ve, `<g data-xk="viva" transform="translate(${170 + (1 - v.viva)} 26) scale(.455)">${CEL.dib({ ...CEL.TODO, l: '', foco: v.lis ? 'lis' : '', lis: Math.max(v.lis, v.viva) }, K)}</g>`, 'nueva'),
  });

  // ---------------------------------------------------------------------------------- cuánto mide: barras a escala y una fila que cabe
  const u = 1.02;   // la célula de hoja (50 µm) ocupa 163 del ancho y deja sitio para su medida
  M['cel-escala'] = historia({
    alto: 196, v: { k: 0, n: 0 },
    dib(v, K) {
      const B = [['célula de hoja', 50, '50 µm', 'fo'], ['glóbulo rojo', 7, '7 µm', 'ff'], ['bacteria', 2, '2 µm', 'fg'], ['virus', 0.1, '0.1 µm', 'fc']];
      let s = K.f(1 - v.n, K.l(110, 12, 110, 178, 'lm') + K.t(116, 190, 'ancho de cada una', 's tm', 'start') + B.map(([n, mide, m, c], i) => K.f(v.k - i, K.t(100, 34 + i * 44, n, 's', 'end') + K.r(110, 20 + i * 44, Math.max(1, mide * 3.2 * u), 20, c, Math.min(8, mide * 1.6)) + K.t(118 + mide * 3.2 * u, 34 + i * 44, m, 's tm', 'start'))).join(''));
      const N = Math.round(v.n * 10 - 10);
      if (v.n > 0.01) s += K.f(v.n, K.r(38, 58, 264, 56, 'fa', 26) + K.t(170, 40, 'célula: 30 µm de ancho', 's ta') + lista(N, i => K.r(40 + i * 43.4, 74, 40, 24, 'fg', 11)) + K.t(170, 146, 'cada bacteria: 5 µm', 's tg'));
      return s;
    },
  });

  // --------------------------------------------------------------------------------------------- el gameto: la mitad de los cromosomas
  const X = x => 40 + x / 50 * 260, cromo = (K, x, y, cls) => K.r(x - 1.6, y - 5, 3.2, 10, cls, 1.5);
  const gameto = (v, K) => K.c(90, 70, 58, 'fc') + K.c(90, 70, 36, 'fa') + K.t(90, 146, 'núcleo: 46', 's ta') + lista(46, i => cromo(K, 90 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 2.5) * 11, 'fz')) + K.ar(156, 70, 190, 70, 'lm')
    + K.c(256, 70, 50, 'fc') + K.t(256, 146, 'gameto', 's tg') + lista(Math.min(v.n, 50), i => cromo(K, 256 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 3) * 10, 'fg'))
    + K.l(40, 168, 300, 168, 'lm') + lista(6, i => K.l(X(i * 10), 163, X(i * 10), 173, 'lm') + K.t(X(i * 10), 193, i * 10, 's tm')) + K.t(300, 208, 'cromosomas en el gameto', 's tm', 'end');

  // Una mata en su matera: se dobla cuando a sus células les falta agua.
  const mata = (v, K) => {
    const a = (v.agua - 20) / 80, x = 48 + 30 * (1 - a), y = 20 + 34 * (1 - a), hoja = (q, l) => { const px = 48 + (x - 48) * q * q, py = 66 - (66 - y) * q; return `<path class="xf fo" d="M${px} ${py} q${l * 10} ${-9 + 14 * (1 - a)} ${l * 22} ${-2 + 14 * (1 - a)} q${l * -10} 8 ${l * -22} ${2 - 14 * (1 - a)} Z"/>`; };
    return K.r(33, 66, 30, 22, 'ff', 4) + `<path class="xl lo gr" d="M48 66 Q48 ${40 + 6 * (1 - a)} ${x} ${y}"/>` + hoja(0.45, -1) + hoja(0.7, 1) + hoja(1, -1) + hoja(1, 1);
  };
  const quien = [[CEL.RET, 'c', 'retículo'], [CEL.GOL, 'a', 'Golgi']];
  const grafProteina = v => {
    const g = { x: { n: 'Minutos', de: 0, a: 120, paso: 20 }, y: { n: 'Proteínas marcadas (%)', de: 0, a: 100, paso: 25 }, marcas: [{ x: v.min }],
      curvas: [...quien.map(([p, c, n]) => ({ p, c, n, en: { c: [27, 78], a: [62, 40] }[c], lado: 'start' })), { p: INM.curva(t => CEL.reparto(t)[2], 0, 120, 60), c: 'd', n: 'gránulos', en: [118, 84] }] }, m = INM.mapa(g);
    const [r, o, s] = CEL.reparto(v.min);
    return INM.graf(g) + [[r, 'c'], [o, 'a'], [s, 'd']].map(([y, c]) => `<circle class="inm-pt z-${c}" cx="${m.X(v.min).toFixed(1)}" cy="${m.Y(y).toFixed(1)}" r="4.5"/>`).join('');
  };

  const { TODO, PLANTA } = CEL;
  xpNarra(E, {
    historia: simMira('cel-hooke', 'Esta es la historia de una palabra que nació de un **corcho**.', {}, [
      ['Londres, 1665. Robert Hooke corta una lámina muy delgada de corcho y la mira con su microscopio.', {}],
      ['Está llena de huecos pequeñísimos, uno junto a otro, como un panal de abejas.', { lente: 1 }],
      ['Los llama «cells», celdas. De ahí viene la palabra célula.', { voz: 1 }],
      ['Pero el corcho es tejido muerto: lo que Hooke ve son las paredes de celdas vacías.', { muerta: 1 }],
      ['¿Y qué hay adentro cuando una célula está viva? Hoy vas a abrir una.', { q: 1 }],
    ], 'En el corcho solo quedaban las **paredes**. Falta ver lo que las llena cuando están vivas.'),
    recuerda: xpLazo('icf-cn-celula-1', celHaz('Ya conoces la **membrana**: envuelve la célula y escoge qué pasa. Toca cada molécula para empujarla y mira **por dónde** entra.', {
      esc: 'membrana', titulo: 'La membrana de cerca: toca cada molécula para empujarla', v: { oxi: 0, glu: 0, pro: 0 }, sol: { oxi: 1, glu: 1, pro: 1 },
      falta: v => (v.oxi && v.glu && v.pro ? '' : 'Hay una molécula que no has empujado. Pruébalas todas antes de responder.'),
      q: { q: '¿Cómo entra la glucosa?', ops: ['Por cualquier parte', 'Por una proteína que le abre paso', 'No puede entrar'], bien: 1, no: ['Tócala otra vez: ¿qué le pasa cuando choca con la capa de grasas?', null, 'Tócala otra vez y síguela hasta el final: ¿de qué lado queda?'] },
    }, 'El oxígeno cruza solo, la glucosa usa una **puerta** de proteína y la proteína grande se queda afuera.')),
    ideas: [
      ['Por dentro', [],
        celMira('Vamos a **abrir** una célula de tu cuerpo. Mientras se explica, puedes girarla.', { v: { ...TODO, abre: 0, l: '' } }, [
          ['Por fuera la envuelve la membrana: muy delgada y flexible, por todos lados.', { l: 'mem' }],
          ['La abrimos. Adentro no hay un hueco como en el corcho: está llena.', { abre: 1, l: '' }, 2600],
          ['La llena el citoplasma: casi todo agua, con proteínas, sales y azúcares.', { l: 'cit' }],
          ['La esfera grande es el núcleo. Tiene su propia envoltura, con poros.', { foco: 'nuc', l: 'nuc' }],
          ['Adentro guarda casi todo el ADN: las instrucciones de la célula.', { foco: 'adn', l: 'adn' }],
          ['Las otras piezas son los organelos, cada una con su oficio. Vienen enseguida.', { foco: '', l: '' }],
        ], 'La **membrana** envuelve, el **citoplasma** llena y el **núcleo** guarda casi todo el ADN.'),
        celHaz('Ahora búscalas tú. Gira la célula, **toca** la parte que cumple cada misión y comprueba.', {
          v: { ...TODO, l: '' }, misiones: [
            { pide: 'Llega una sal del exterior. Toca la parte que decide si pasa.', es: 'mem', bien: 'Eso es: la membrana controla lo que entra y lo que sale.', ayuda: 'Aquí hace falta algo que separe el adentro del afuera.', no: { nuc: 'El núcleo tiene envoltura, pero solo cuida el ADN. La sal todavía no ha llegado hasta ahí.' } },
            { pide: 'Hay que copiar la receta de una proteína. Toca donde está guardada.', es: 'nuc', bien: 'Sí: la receta está en el ADN, dentro del núcleo.', ayuda: 'La receta es ADN: ¿en qué parte lo viste guardado?', no: { rib: 'Los ribosomas leen una copia de la receta, pero no guardan la original.' } },
            { pide: 'Toca lo que llena la célula y rodea a todas las demás piezas.', es: 'cit', bien: 'Ese es el citoplasma: ahí ocurren muchísimas reacciones.', ayuda: 'No es una pieza con forma propia: está en todas partes.', no: { mem: 'La membrana es el borde. Lo que buscas está hacia adentro.' } },
          ] }, 'Borde, relleno y archivo: con esas **tres partes** ya se reconoce una célula animal.')],
      ['Los organelos', ['organelos-rotulos-cruzados', 'organelos-ruta-proteina'],
        celMira('Sigue a una **proteína** desde que nace hasta que sale: en el camino están los organelos.', { v: { ...TODO, l: '' } }, [
          ['Los ribosomas, esos puntitos, leen la copia de la receta y arman la proteína.', { foco: 'rib', l: 'rib' }],
          ['Si va a salir de la célula, entra al retículo endoplasmático: membranas junto al núcleo.', { foco: 're', l: 're' }],
          ['De ahí viaja al aparato de Golgi, que la termina y la empaca en bolsitas: los gránulos.', { foco: 'gol', l: 'gol' }],
          ['Todo eso gasta energía útil. La mitocondria, la cápsula con pliegues, la saca del alimento con oxígeno.', { foco: 'mit', l: 'mit' }],
          ['Lo dañado llega al lisosoma, que lo deshace para volver a usar sus piezas.', { foco: 'lis', l: 'lis' }],
          ['Todos trabajan a la vez, cada uno en lo suyo.', { foco: '', l: 'rib gol mit' }],
        ], 'Ribosomas arman, Golgi empaca, mitocondrias dan **energía útil** y lisosomas reciclan.'),
        celHaz('Llegan cuatro células con una **avería**. Toca la parte que está fallando en cada una.', {
          v: { ...TODO, l: '' }, misiones: [
            { pide: 'Le sobran glucosa y oxígeno, pero casi no tiene energía útil.', es: 'mit', bien: 'La mitocondria no está sacando la energía de la glucosa.', ayuda: 'Eso no es lo que se detuvo: aquí el alimento llega, pero no se aprovecha.', no: { nuc: 'El núcleo guarda instrucciones; no saca energía del alimento.' } },
            { pide: 'Hay proteínas armadas que salieron del retículo, pero nadie las empaca.', es: 'gol', bien: 'Sin el aparato de Golgi se quedan sin empacar y no llegan a donde iban.', ayuda: 'Las proteínas ya existen: falta el paso que sigue.', no: { re: 'El retículo ya cumplió: las proteínas salieron de ahí. ¿A dónde iban después?', rib: 'Los ribosomas ya cumplieron: las proteínas están armadas.' } },
            { pide: 'Está llena de piezas viejas y dañadas que nadie deshace.', es: 'lis', bien: 'El lisosoma es el que recicla.', ayuda: 'Aquí no falta fabricar nada: sobra lo viejo.', no: { mem: 'La membrana deja salir desechos pequeños, pero no deshace piezas enteras.' } },
            { pide: 'La copia de la receta llegó bien, pero no aparece ninguna proteína.', es: 'rib', bien: 'Los ribosomas son los que leen la copia y arman.', ayuda: 'Hay receta y no hay producto: ¿quién la lee?', no: { nuc: 'El núcleo cumplió: la copia ya salió de ahí.', re: 'El retículo recibe las proteínas ya empezadas. Aquí ni siquiera se arman.' } },
          ] }, 'Del **síntoma** se llega a la parte que dejó de hacer su oficio.'),
        xpLazo('icf-cn-celula-3', simHaz('celula-gen', 'El ADN del **núcleo** dice **A C C**. Arma la copia de **ARN** que saldrá a buscar un **ribosoma**.',
          { v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, hasta: c => c.listo, sol: { r1: 0, r2: 3, r3: 3 } },
          'A pasa a U y C pasa a G: ACC da UGG. El núcleo guarda el mensaje; el ribosoma arma la proteína.'))],
      ['La célula vegetal', ['organelos-arma-vegetal', 'organelos-apagon'],
        celMira('Hooke miraba un pedazo de **árbol**. Convirtamos esta célula animal en una de **hoja**.', { v: { ...TODO, l: '' } }, [
          ['Membrana, citoplasma, núcleo y mitocondrias: eso también lo tiene la planta.', { l: 'nuc mit' }],
          ['Por fuera de la membrana se añade la pared, firme. Es lo que quedaba en el corcho.', { forma: 1, par: 1, lis: 0, l: 'par' }, 2600],
          ['Adentro crece una vacuola enorme, llena de agua, que empuja contra la pared.', { vac: 1, l: 'vac' }],
          ['Y como es de hoja, tiene cloroplastos: hacen azúcar con luz, agua y CO₂.', { clo: 1, foco: 'clo', l: 'clo' }],
          ['No reemplazan a nadie: las mitocondrias siguen ahí, trabajando.', { foco: 'mit', l: 'mit' }],
          ['Una célula de raíz, bajo tierra, no lleva cloroplastos: ahí no llega la luz.', { foco: '', clo: 0, l: 'par vac' }],
        ], 'La vegetal suma **pared**, **vacuola** grande y, donde hay luz, **cloroplastos**.'),
        celHaz('Una mata sin riego se dobla. Cambia el **agua de la vacuola** y compara la célula con la mata.', {
          v: { ...PLANTA, agua: 100, l: 'vac par' }, mandos: [{ k: 'agua', n: 'Agua en la vacuola', min: 20, max: 100, paso: 10, u: '%' }], mini: mata, sol: { agua: 20 },
          falta: v => (v.agua > 40 ? 'Todavía le queda bastante agua. Baja más el mando y fíjate en lo que cambia.' : ''),
          q: { q: 'La mata está doblada. ¿Qué dejó de pasar en sus células?', ops: ['La vacuola ya no empuja la pared', 'La pared se deshizo', 'El núcleo desapareció'], bien: 0, no: [null, 'Mueve el mando y mira el borde de afuera: ¿se deshace o sigue ahí?', 'Búscalo en la célula: ¿de verdad ya no está?'] },
        }, 'La vacuola llena **empuja la pared** y la mata se sostiene. Sin agua, se dobla.')],
      ['La bacteria', [],
        celMira('Falta la célula más sencilla: una **bacteria**. Busca qué le falta.', { v: { ...TODO, bac: 0, comp: 0, l: '' } }, [
          ['También tiene membrana, citoplasma y ribosomas. Y casi siempre, una pared.', { bac: 1, l: 'mem rib par' }, 2000],
          ['Pero no hay núcleo: su ADN va suelto en el citoplasma.', { l: 'adn', foco: 'adn' }],
          ['A la célula sin núcleo se le dice procariota. A la que sí lo tiene, eucariota.', { foco: '', l: 'adn mem' }],
          ['Tampoco tiene mitocondrias: saca la energía en su propia membrana.', { foco: 'mem', l: 'mem' }],
          ['Algunas nadan girando un flagelo, como una hélice.', { foco: 'fla', l: 'fla' }],
          ['Y es diminuta. Al lado de una célula animal se ve así.', { foco: '', comp: 1, l: 'bact' }, 2400],
        ], '**Procariota**: sin núcleo, como la bacteria. **Eucariota**: animales, plantas y hongos.'),
        celHaz('La **penicilina** mata bacterias sin dañar tus células. Averigua por qué: toca la parte de cada misión.', {
          v: { ...TODO, bac: 1, comp: 0, l: '' }, titulo: 'Una bacteria en 3D: gírala y toca sus partes', misiones: [
            { pide: 'Antes, un repaso: toca las instrucciones de esta célula.', es: 'adn', bien: 'Ahí está el ADN, sin núcleo que lo guarde.', ayuda: 'Las instrucciones son un hilo largo y enredado.', no: { rib: 'Los ribosomas leen las instrucciones y arman proteínas; no son las instrucciones.' } },
            { pide: 'La penicilina daña algo que envuelve a la bacteria y que tus células no tienen.', es: 'par', bien: 'La pared: sin ella la bacteria revienta. Tus células no tienen pared.', ayuda: 'Busca algo que la envuelva y que no hayas visto en la célula animal.', no: { mem: 'Envuelve, sí, pero tus células también tienen membrana: les haría daño.', fla: 'El flagelo sirve para nadar; no envuelve a la bacteria.', adn: 'Tus células también tienen ADN.', rib: 'Tus células también tienen ribosomas, y estos no envuelven nada.' } },
          ] }, 'Conocer qué tiene **una** célula y no la otra permite atacar a la bacteria sin tocarte.')],
      ['Qué tan pequeñas son', ['organelos-escala-micras'],
        simMira('cel-escala', 'Las células se miden en **micrómetros** (µm): en un milímetro caben 1 000.', { k: 0, n: 0 }, [
          ['Una célula de hoja mide unos 50 micrómetros de ancho.', { k: 1 }, '$50$'],
          ['Un glóbulo rojo mide unos 7 y una bacteria típica, unos 2.', { k: 3 }, '$50 > 7 > 2$'],
          ['Un virus mide cerca de 0.1 y ni siquiera es una célula: no tiene ribosomas.', { k: 4 }, '$0.1$'],
          ['¿Cuántas bacterias caben en fila? Si la célula mide 30 y cada bacteria 5, tres llenan la mitad.', { n: 1.3 }, '$3 \\times 5 = 15$'],
          ['Con seis se llena justo: se divide el ancho grande entre el pequeño.', { n: 1.6 }, '$30 \\div 5 = 6$'],
        ], 'Lo que **cabe** varias veces es más pequeño: se divide. Lo que lo contiene, se multiplica.')],
    ],
    aparece: simMira('cel-vueltas', 'Con estas piezas se entienden cosas que ves **todos los días**.', {}, [
      ['Insulina: desde 1978 la fabrican bacterias. Se les puso la receta humana y sus ribosomas la arman.', {}],
      ['Una lechuga floja revive en agua fría: sus vacuolas se vuelven a llenar.', { s: 1 }],
      ['Un colibrí aletea decenas de veces por segundo: las mitocondrias llenan un tercio de ese músculo.', { s: 2 }],
      ['El pan crece por las levaduras, hongos de una sola célula. Enseguida armas una.', { s: 3 }],
    ], 'Un detalle que no se ve a simple vista explica algo que **sí** se ve.'),
    error: celHaz('Hay un error común sobre las plantas **de noche**. Apaga la luz y mira quién sigue activo.', {
      v: { ...PLANTA, luz: 100, l: 'clo mit' }, leyenda: [['az', 'azúcar'], ['en', 'energía útil']], mandos: [{ k: 'luz', n: 'Luz sobre la hoja', min: 0, max: 100, paso: 20, u: '%' }], sol: { luz: 0 },
      falta: v => (v.luz > 0 ? 'Todavía hay luz. Llévala hasta cero para ver la noche.' : ''),
      q: { q: 'De noche, ¿de dónde saca energía útil?', ops: ['De sus cloroplastos', 'De sus mitocondrias', 'De ninguna parte: descansa'], bien: 1, no: ['Míralos con la luz en cero: ¿todavía sale algo de ellos?', null, 'Mira toda la célula a oscuras: ¿de verdad está todo quieto?'] },
    }, 'El cloroplasto **no reemplaza** a la mitocondria: él hace azúcar con luz; ella le saca energía de día y de noche.'),
    errorJuegos: ['completa-solucion'],
    problema: [
      celHaz('Arma una **levadura**, el hongo del pan. Es **eucariota**, tiene pared y no hace su azúcar. Toca las piezas para ponerlas o quitarlas.', {
        arma: true, titulo: 'Taller: toca las piezas de abajo para armar la célula', v: { tall: 1, par: 0, nuc: 0, mit: 0, rib: 0, clo: 0, re: 0, gol: 0, lis: 0, vac: 0, l: '' }, sol: { par: 1, nuc: 1, mit: 1, rib: 1, clo: 0 },
        falta: v => (v.clo ? 'La pieza verde hace azúcar con luz. Lee otra vez: ¿la levadura hace su azúcar?' : !v.nuc ? 'Dijimos que es eucariota. ¿Qué tiene siempre una célula eucariota?' : !v.par ? 'Está envuelta solo por la membrana. Vuelve a leer cómo es una levadura por fuera.' : !(v.mit && v.rib) ? 'Le falta un oficio. Revisa: ¿quién saca la energía y quién arma las proteínas?' : ''),
      }, 'Pared como la planta, mitocondrias como tú y **ningún** cloroplasto. También tiene retículo y Golgi.'),
      celHaz('Mueve el **reloj** hasta ver **la mitad o más** de las proteínas en el Golgi.', {
        v: { ...TODO, min: 0, l: 're gol' }, mandos: [{ k: 'min', n: 'Reloj', min: 0, max: 120, paso: 5, u: 'min' }], sol: { min: 20 }, graf: grafProteina,
        falta: v => (CEL.reparto(v.min)[1] >= 50 ? '' : v.min < 15 ? 'Es muy pronto: la mayoría no ha salido del retículo.' : 'Se te pasó el momento: muchas ya van en los gránulos.'),
        q: { q: '¿En qué orden pasan las proteínas?', ops: ['Golgi, retículo, gránulos', 'Retículo, Golgi, gránulos', 'Gránulos, Golgi, retículo'], bien: 1, no: ['Lleva el reloj a cero: ¿en qué parte están todas?', null, 'Lleva el reloj a cero y avanza despacio: ¿qué curva empieza arriba?'] },
      }, 'Retículo, Golgi, gránulos y afuera. Las curvas redondean un experimento de 1967 con un páncreas.'),
      { ...xpHaz('dibujo', 'El **núcleo** de una célula de tu piel guarda **46 cromosomas**. Un **gameto** (óvulo o espermatozoide) lleva la mitad: ajústalo. Lo usarás en la herencia.', {
        dib: gameto, v: { n: 46 }, metas: { n: 23 }, alto: 216, manijas: [{ k: 'n', min: 0, max: 50, paso: 1, cara: 'h', en: v => [X(v.n), 168], de: x => (x - 40) / 260 * 50 }],
        lee: v => `$${v.n} + ${v.n} = ${2 * v.n}$ al juntarse dos gametos`,
        dice: v => (v.n === 46 ? 'Con 46, al unirse dos gametos el hijo tendría 92: demasiados.' : 'Dos gametos se juntan para formar al hijo, que debe volver a tener 46.'),
      }, 'La mitad: $46 \\div 2 = 23$. Al unirse dos gametos, cada núcleo del hijo vuelve a tener 46.'), prepara: 'icf-cn-herencia-2' },
    ],
    final: simMira('cel-final', 'Volvamos a las celdas **vacías** de Hooke. ¿Cómo se llegó a ver lo de adentro?', {}, [
      ['Las lentes mostraron el núcleo y poco más. Casi 300 años después, el microscopio electrónico dio el detalle.', {}],
      ['Albert Claude y George Palade vieron el interior: membranas, gránulos y mitocondrias.', { ve: 1, tres: 1 }],
      ['Christian de Duve descubrió los lisosomas al revés: primero midió lo que hacían.', { lis: 1 }],
      ['En 1974 los tres recibieron el Nobel de Medicina.', { nobel: 1 }],
      ['Las celdas de Hooke estaban vacías. Las tuyas trabajan mientras lees esto.', { viva: 1 }],
    ], 'Una célula viva no es una caja con cosas: cada parte **hace algo** y depende de las demás.'),
    cierre: 'Membrana y citoplasma en toda célula; núcleo solo en las eucariotas; cada organelo, su oficio.',
  });
  {
    const L = EXPLORA[E];
    L.practica['Un problema real'] = ['caza-error'];
    L.pasos.at(-1).texto = 'Esto fue lo que construiste. Te falta encontrar el error de otra persona, como en el examen.';
  }
  // Los pasos de la célula traen su propio «Comprobar» junto a la escena; los otros dos usan el de abajo.
  EXPLORA[E].pasos.forEach(p => { if (p.tipo === 'celula') delete p.revisa; });
  xpAvisa(E, [
    ['Mira letra por letra: ¿con quién hace pareja cada base del ADN? Recuerda que en el ARN no hay T.', []],
    ['Al juntarse dos gametos, el hijo debe quedar con los mismos cromosomas que tú. Mira cuánto da ahora la suma.', []],
  ]);
  inmSuma(E, { 'Qué tan pequeñas son': [inmHaz('microscopio', 'Acércate paso a paso hasta que el **virus**, de 0.1 µm, ocupe al menos la **cuarta parte** del campo.', { hasta: r => 0.1 / r.w >= 0.25, sol: { z: 9 }, predice: { q: 'Cuando el virus se ve grande, ¿qué pasa con la célula de cebolla?', ops: ['Se ve entera, muy grande', 'Ya no cabe en el campo', 'Se ve del mismo tamaño'], bien: 1, porque: 'La célula mide 50 µm: unas 500 veces más que el virus. El campo ya es mucho más pequeño que ella.' } }, 'Célula, bacteria y virus no son «igual de chiquitos»: entre la célula de cebolla y el virus hay unas 500 veces.')] });
}
