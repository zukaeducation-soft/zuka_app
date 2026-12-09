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
