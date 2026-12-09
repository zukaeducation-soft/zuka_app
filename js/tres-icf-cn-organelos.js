// Maqueta 3D del mundo «Dentro de la Célula» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes,
// armados una vez y mostrados de a uno (c.muestra): una célula con sus organelos y una bandeja con las piezas de la vegetal,
// una mitocondria que respira, una planta con su lámpara y una enzima que corta.
TRES.escenas['icf-cn-organelos'] = {
  titulo: 'Dentro de la célula en 3D: arrastra para girar, toca los organelos y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, tocados: new Set(), puestas: new Set(), dio: new Set(), act: 0, n: 1, puertas: new Set(), luz: 1, dia: true, vioNoche: false, cortes: 0, encajo: false, temp: 10 };
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- célula animal con organelos y, al lado, la bandeja con lo que la vuelve vegetal ---
    const cel = c.g.cel = T.grupo(); base(cel);
    const C0 = [-1.4, 2, 0];
    T.esfera({ r: 1.9, c: 'b', opac: 0.25, en: C0, dentro: cel });
    const nucleo = T.esfera({ r: 0.6, c: 'a', en: [-1.2, 2.2, 0.3], dentro: cel });
    const mito = T.grupo({ dentro: cel, en: [-2.3, 1.5, 0.6], rot: [0, 0.6, 0.3] });
    T.esfera({ r: 0.4, c: 'c', esc: [1.7, 0.8, 0.8], dentro: mito });
    T.tubo([[-0.5, 0, 0.3], [-0.25, 0.15, 0.3], [0, -0.15, 0.3], [0.25, 0.15, 0.3], [0.5, 0, 0.3]], { r: 0.04, c: 'c3', dentro: mito });
    const ribos = T.grupo({ dentro: cel });
    for (let k = 0; k < 9; k++) T.esfera({ r: 0.09, c: 'n1', en: [-1.4 + (az(k) - 0.4) * 2.4, 1.3 + az(k + 9) * 1.2, 0.9 + az(k + 20) * 0.6], dentro: ribos });
    [[nucleo, 'núcleo', 'Núcleo: guarda las instrucciones, casi todo el ADN.'],
      [mito, 'mitocondria', 'Mitocondria: saca energía útil del alimento.'],
      [ribos, 'ribosomas', 'Ribosomas: los puntitos que arman proteínas.']].forEach(([o, n, txt]) => T.toca(o, () => { c.tocados.add(n); T.brillo(o, true); T.dice(txt); }));
    // piezas de la célula vegetal: empiezan en la bandeja y, al tocarlas, entran a la célula
    T.caja({ t: [2.4, 0.15, 4.6], c: 'n1', en: [3.6, 0.08, 0], dentro: cel });
    const pieza = (n, arma, bandeja, dentro_, txt) => {
      const g = T.grupo({ dentro: cel }); arma(g);
      const p = { g, bandeja, dentro: dentro_ };
      T.toca(g, () => { if (c.puestas.has(n)) return; c.puestas.add(n); T.anima(g, { en: dentro_, esc: 1 }, 900, { resorte: true }); T.dice(txt); });
      return p;
    };
    c.piezas = {
      pared: pieza('pared', g => T.caja({ t: [4.4, 4.2, 4.2], c: 'd', opac: 0.2, dentro: g, redondo: 0.1 }), [3.6, 0.7, -1.5], C0, 'Pared: una caja firme por fuera de la membrana.'),
      vacuola: pieza('vacuola', g => T.esfera({ r: 0.9, c: 'b1', opac: 0.55, dentro: g }), [3.6, 0.7, 0], [-1.6, 1.6, -0.6], 'Vacuola grande: un depósito de agua que llena casi toda la célula.'),
      cloro: pieza('cloroplastos', g => [[-0.5, 0.2, 0], [0.4, -0.3, 0.2], [0.1, 0.5, -0.3]].forEach(p => T.esfera({ r: 0.28, c: 'd', esc: [1.5, 0.7, 0.9], en: p, dentro: g })), [3.6, 0.7, 1.5], [-0.4, 2.4, 0.4], 'Cloroplastos: los verdes, donde se hace la fotosíntesis.'),
    };
    c.bandeja = () => Object.values(c.piezas).forEach(p => { p.g.position.set(...p.bandeja); p.g.scale.setScalar(0.4); });

    // --- mitocondria grande: entran glucosa y oxígeno; salen CO₂, agua y ATP ---
    const mit = c.g.mit = T.grupo(); base(mit);
    const cap = T.grupo({ dentro: mit, en: [0, 1.6, 0] });
    T.cilindro({ r: 1.1, h: 3, c: 'c', opac: 0.5, rot: [0, 0, Math.PI / 2], dentro: cap });
    T.esfera({ r: 1.1, c: 'c', opac: 0.5, en: [-1.5, 0, 0], dentro: cap }); T.esfera({ r: 1.1, c: 'c', opac: 0.5, en: [1.5, 0, 0], dentro: cap });
    const pl = []; for (let i = 0; i <= 12; i++) pl.push([-1.9 + i * 0.32, (i % 2 ? 0.55 : -0.55), 0]);
    T.tubo(pl, { r: 0.07, c: 'c3', dentro: cap });   // crestas
    c.gluc = T.caja({ t: [0.6, 0.6, 0.6], c: 'oro', en: [-4.2, 0.6, -1], dentro: mit, etq: 'glucosa', etqOff: [0, 0.7, 0] });
    c.oxi = T.grupo({ dentro: mit, en: [-4.2, 0.6, 1.2] });
    T.esfera({ r: 0.28, c: 'b', en: [-0.2, 0, 0], dentro: c.oxi }); T.esfera({ r: 0.28, c: 'b', en: [0.2, 0, 0], dentro: c.oxi });
    c.oxi.userData.etq = T.etiqueta('oxígeno', { obj: c.oxi, off: [0, 0.7, 0] });
    c.salen = T.grupo({ dentro: mit, en: [3.9, 0, 0] });
    T.esfera({ r: 0.3, c: 'gris', en: [0, 0.6, -1.4], dentro: c.salen, etq: 'CO₂', etqOff: [0, 0.6, 0] });
    T.esfera({ r: 0.3, c: 'b1', en: [0, 0.6, 0], dentro: c.salen, etq: 'agua', etqOff: [0, 0.6, 0] });
    c.atp = T.cilindro({ r: 0.3, h: 0.8, c: 'd', en: [0, 0.6, 1.4], brillo: true, dentro: c.salen, etq: 'energía: ATP', etqOff: [0, 0.8, 0] });
    [[c.gluc, 'glucosa'], [c.oxi, 'oxígeno']].forEach(([o, n]) => T.toca(o, () => {
      if (c.dio.has(n)) return; c.dio.add(n); T.anima(o, { en: [-1.2, 1.6, n === 'glucosa' ? -0.3 : 0.3], esc: 0.6 }, 800);
      T.dice(c.dio.size === 2 ? 'Con los dos adentro, la mitocondria trabaja: mira lo que sale.' : `Entró ${n}. ¿Qué más necesita?`); pinta();
    }));
    // oxígeno que entra y CO₂ que sale, más rápido con más actividad
    T.particulas(18, { r: 0.08, c: 'b', dentro: mit, mueve: (q, t, k) => {
      if (!c.flujo || k >= 6 * (c.act + 1)) return q.set(0, -50, 0);
      const f = (t * (0.25 + c.act * 0.3) + az(k)) % 1, ida = k % 2 === 0;
      q.set(ida ? -4 + f * 3 : 1.5 + f * 2.6, 1.6 + (az(k + 4) - 0.5) * 1.2, (az(k + 8) - 0.5) * 1.4);
    } });
    c.lecM = T.etiqueta('', { obj: cap, off: [0, 2, 0], cls: 'grande' });

    // --- planta en una maceta con su lámpara ---
    const pla = c.g.pla = T.grupo(); base(pla);
    T.cilindro({ r: 0.9, r2: 0.7, h: 1, c: 'n1', en: [0, 0.5, 0], dentro: pla });
    c.raiz = T.grupo({ dentro: pla });
    [[-0.5, 0.5], [0, 0.6], [0.5, 0.5]].forEach(([x, z], k) => T.tubo([[0, 0.9, 0], [x * 0.6, 0.6, z * 0.3], [x, 0.25, (k - 1) * 0.4]], { r: 0.04, c: 'blanco', dentro: c.raiz }));
    T.caja({ t: [0.9, 0.3, 0.9], c: 'n3', en: [0, 0.95, 0], opac: 0.4, dentro: c.raiz });   // tierra (se ve la raíz a través)
    T.cilindro({ r: 0.07, h: 2.2, c: 'c', en: [0, 2.1, 0], dentro: pla });
    c.hoja = T.grupo({ dentro: pla });
    [[-0.6, 2.2, 0.6], [0.6, 2.7, -0.6], [0, 3.2, 0]].forEach(([x, y, r]) => T.esfera({ r: 0.55, c: 'd', esc: [1.4, 0.18, 0.7], en: [x, y, 0], rot: [0, 0, r], dentro: c.hoja }));
    T.toca(c.raiz, () => { c.puertas.add('raíz'); T.dice('Por la raíz entran el agua y las sales del suelo.'); });
    T.toca(c.hoja, () => { c.puertas.add('hoja'); T.dice('Por la hoja entran el CO₂ del aire, por los estomas, y la luz.'); });
    c.lampara = T.esfera({ r: 0.45, c: 'oro', brillo: true, en: [-4, 3, 0], dentro: pla });
    T.toca(c.lampara, () => { c.dia = !c.dia; if (!c.dia) c.vioNoche = true; pinta(); T.dice(c.dia ? 'De día: hace fotosíntesis y también respira.' : 'De noche: sin luz no hay fotosíntesis; solo respira.'); });
    c.BURB = [0, 2, 5, 8, 10, 11, 11];   // burbujas por minuto según la cercanía de la lámpara
    T.particulas(14, { r: 0.08, c: 'blanco', dentro: pla, mueve: (q, t, k) => {
      if (!c.dia || k >= Math.round(c.BURB[c.luz] * 14 / 11)) return q.set(0, -50, 0);
      const f = (t * 0.35 + az(k)) % 1; q.set(0.4 + (az(k + 2) - 0.5) * 1.4, 2.2 + f * 1.8, (az(k + 6) - 0.5) * 0.8);
    } });
    c.gases = [];
    c.lecP = T.etiqueta('', { obj: c.hoja, off: [2.4, 3.6, 0], cls: 'grande' });

    // --- enzima: una cadena para cortar, tres moléculas para probar y un termómetro ---
    const enz = c.g.enz = T.grupo(); base(enz);
    c.cadena = T.grupo({ dentro: enz });
    c.uniones = [];
    for (let i = 0; i < 8; i++) T.esfera({ r: 0.32, c: 'oro', en: [-3.5 + i, 0.6, -1.6], dentro: c.cadena });
    for (let i = 0; i < 7; i++) {
      const u = T.cilindro({ r: 0.09, h: 0.5, c: 'gris', en: [-3 + i, 0.6, -1.6], rot: [0, 0, Math.PI / 2], dentro: c.cadena });
      T.toca(u, () => { if (!u.visible) return; T.ver(u, false); c.cortes++; pinta(); T.dice(`${c.cortes} corte${c.cortes > 1 ? 's' : ''}: ${c.cortes + 1} trozos.`); });
      c.uniones.push(u);
    }
    c.enzima = T.grupo({ dentro: enz, en: [0, 1.4, 0.6] });
    c.cuerpoE = T.esfera({ r: 1, c: 'a', esc: [1.4, 1, 1], dentro: c.enzima });
    T.caja({ t: [0.62, 0.62, 0.9], c: 'n', en: [0, 0.75, 0.3], dentro: c.enzima });   // el sitio con forma de cubo
    c.etqE = T.etiqueta('enzima', { obj: c.enzima, off: [-1.9, 0.6, 0] });
    c.mols = [['esfera', T.esfera({ r: 0.3, c: 'b', dentro: enz })], ['cubo', T.caja({ t: [0.55, 0.55, 0.55], c: 'c', dentro: enz })], ['cono', T.cono({ r: 0.3, h: 0.6, c: 'd', dentro: enz })]];
    c.molsEn = [[-3, 0.4, 2], [0, 0.4, 2.4], [3, 0.4, 2]];
    c.mols.forEach(([n, o], k) => T.toca(o, () => {
      const sitio = [0, 2.3, 0.9];
      if (n === 'cubo') { c.encajo = true; T.anima(o, { en: sitio }, 700).then(() => T.anima(o, { en: [1.6, 0.4, 2.4], esc: [1, 0.5, 1] }, 600)); T.dice('Encaja con su sitio: la enzima la corta y queda libre para otra.'); }
      else { T.anima(o, { en: [sitio[0], sitio[1] + 0.6, sitio[2]] }, 500).then(() => T.anima(o, { en: c.molsEn[k] }, 600, { resorte: true })); T.dice('No encaja: su forma no es la del sitio.'); }
    }));
    c.barra = T.caja({ t: [0.5, 1, 0.5], c: 'c', en: [3.8, 0.5, -0.6], dentro: enz });
    c.lecE = T.etiqueta('', { obj: c.barra, off: [0, 1.6, 0], cls: 'grande' });

    function pinta() {
      // mitocondria
      c.flujo = c.dio.size === 2;
      T.ver(c.salen, c.flujo);
      c.atp.scale.y = 1 + c.act * 0.6;
      c.lecM.texto(c.modoN
        ? `${c.n} glucosa${c.n > 1 ? 's' : ''} + ${6 * c.n} O₂ → ${6 * c.n} CO₂ + ${6 * c.n} agua`
        : (c.flujo ? ['en reposo', 'caminando', 'corriendo'][c.act] + ' · ' + ['poco', 'más', 'mucho'][c.act] + ' oxígeno y CO₂' : 'esperando ingredientes'));
      // planta
      c.lampara.position.x = -4.4 + c.luz * 0.55;
      T.brillo(c.lampara, c.dia, 'oro');
      c.gases.forEach(f => T.quita(f)); c.gases = [];
      if (c.verGases) {
        c.gases.push(T.flecha([2.8, 3.1, 0.6], [1.2, 2.9, 0.4], { c: c.dia ? 'gris' : 'b', r: 0.06, dentro: c.g.pla }));
        c.gases.push(T.flecha([1.2, 2.5, -0.4], [2.8, 2.3, -0.6], { c: c.dia ? 'b' : 'gris', r: 0.06, dentro: c.g.pla }));
      }
      c.lecP.texto(c.verGases ? (c.dia ? 'de día: entra CO₂ · sale O₂' : 'de noche: entra O₂ · sale CO₂') : `${c.dia ? c.BURB[c.luz] : 0} burbujas por minuto`);
      // enzima: actividad según la temperatura (óptima cerca de 37 °C; desde 50 °C pierde la forma)
      const a = c.temp <= 37 ? c.temp / 37 : c.temp < 50 ? (50 - c.temp) / 13 : 0;
      c.barra.scale.y = 0.1 + a * 2.6; c.barra.position.y = c.barra.scale.y / 2;
      c.cuerpoE.scale.set(1.4, c.temp >= 50 ? 0.55 : 1, 1); T.color(c.cuerpoE, c.temp >= 50 ? 'gris' : 'a');
      c.lecE.texto(c.modoT ? `${c.temp} °C · actividad ${Math.round(a * 100)} %` : `cortes: ${c.cortes} · trozos: ${c.cortes + 1}`);
    }
    c.pinta = pinta;
    const etqs = { mit: [c.lecM], pla: [c.lecP], enz: [c.lecE] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
    };
    c.bandeja(); pinta();
    return c;
  },
  actos: {
    'icf-cn-organelos-1': {
      7: {
        invita: 'Dentro de esta célula animal hay piezas pequeñas. Toca la esfera azul, la pieza con pliegues y los puntitos oscuros para saber el oficio de cada una.',
        pon(T, c) { c.muestra('cel'); c.tocados.clear(); c.bandeja(); c.puestas.clear(); T.camara([-1, 5.5, 7.5], [-1.2, 1.8, 0], 700); },
        meta: { cumple: c => c.tocados.size >= 3, bien: 'Cada organelo tiene su oficio: el núcleo guarda las instrucciones, la mitocondria da energía y los ribosomas arman proteínas.', resuelve(c) { ['núcleo', 'mitocondria', 'ribosomas'].forEach(n => c.tocados.add(n)); } },
      },
      15: {
        invita: 'Vamos a volver esta célula animal una célula de hoja. Toca cada pieza de la bandeja de la derecha para meterla en la célula.',
        pon(T, c) { c.muestra('cel'); c.puestas.clear(); c.bandeja(); T.camara([0.5, 6.5, 8.5], [0.5, 1.5, 0], 700); },
        meta: { cumple: c => c.puestas.size === 3, bien: 'Lo común más tres piezas propias: pared, vacuola grande y cloroplastos. Así es una célula de hoja.', resuelve(c) { ['pared', 'vacuola', 'cloroplastos'].forEach(n => c.puestas.add(n)); } },
      },
    },
    'icf-cn-organelos-2': {
      5: {
        invita: 'Esta es una mitocondria por dentro. Toca la glucosa y el oxígeno de la izquierda para meterlos y mira qué sale por la derecha.',
        pon(T, c) {
          c.muestra('mit'); c.dio.clear(); c.act = 0; c.modoN = false;
          c.gluc.position.set(-4.2, 0.6, -1); c.gluc.scale.setScalar(1); c.oxi.position.set(-4.2, 0.6, 1.2); c.oxi.scale.setScalar(1);
          c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
        },
        meta: { cumple: c => c.dio.size === 2, bien: 'Entran glucosa y oxígeno; salen CO₂, agua y energía guardada en ATP. Eso es la respiración celular.', resuelve(c) { c.dio.add('glucosa'); c.dio.add('oxígeno'); c.pinta(); } },
      },
      17: {
        invita: 'La mitocondria ya trabaja. Mueve el mando de la actividad de reposo a correr y mira cuánto oxígeno entra y cuánto ATP se gasta.',
        pon(T, c) {
          c.muestra('mit'); c.dio = new Set(['glucosa', 'oxígeno']); c.act = 0; c.modoN = false;
          c.gluc.position.set(-1.2, 1.6, -0.3); c.oxi.position.set(-1.2, 1.6, 0.3); c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
          const pie = T.esfera({ r: 0.25, c: 'blanco', en: [-2, 0.3, 2.6] });
          T.arrastra(pie, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Actividad', texto: v => ['reposo', 'caminar', 'correr'][v], mapa: v => -2 + v * 2, al: v => { c.act = v; c.pinta(); } });
        },
        meta: { cumple: c => c.act === 2, bien: 'Correr gasta más ATP: la mitocondria usa más oxígeno y glucosa y suelta más CO₂ y calor. Por eso respiras más rápido.', resuelve(c) { c.act = 2; c.pinta(); } },
      },
      21: {
        invita: 'Ahora cuenta moléculas. Mueve el mando de las glucosas hasta 3 y lee cuántas moléculas de oxígeno hacen falta y cuántas de CO₂ salen.',
        pon(T, c) {
          c.muestra('mit'); c.dio = new Set(['glucosa', 'oxígeno']); c.act = 0; c.modoN = true; c.n = 1;
          c.gluc.position.set(-1.2, 1.6, -0.3); c.oxi.position.set(-1.2, 1.6, 0.3); c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
          const g = T.caja({ t: [0.4, 0.4, 0.4], c: 'oro', en: [-2, 0.3, 2.6] });
          T.arrastra(g, { eje: 'x', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Glucosas', texto: v => `${v}`, mapa: v => -2 + (v - 1), al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 3, bien: 'Por cada glucosa van seis de cada una: con 3 glucosas, 3 × 6 = 18 de oxígeno, 18 de CO₂ y 18 de agua.', resuelve(c) { c.n = 3; c.pinta(); } },
      },
    },
    'icf-cn-organelos-3': {
      3: {
        invita: 'Esta planta toma cosas por dos lados. Gira la maceta para ver la raíz y toca la raíz y las hojas para saber qué entra por cada una.',
        pon(T, c) { c.muestra('pla'); c.puertas.clear(); c.dia = true; c.luz = 3; c.verGases = false; c.pinta(); T.camara([0, 4.5, 8], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.puertas.size === 2, bien: 'Por la raíz entran agua y sales; por la hoja, el CO₂ del aire y la luz. No come tierra: fabrica su comida con eso.', resuelve(c) { c.puertas.add('raíz'); c.puertas.add('hoja'); } },
      },
      13: {
        invita: 'La planta suelta burbujas de oxígeno. Acerca la lámpara paso a paso y cuenta las burbujas. ¿Siguen subiendo igual hasta el final?',
        pon(T, c) {
          c.muestra('pla'); c.dia = true; c.luz = 1; c.verGases = false; c.pinta(); T.camara([-1, 5, 8.5], [-1, 2, 0], 700);
          T.arrastra(c.lampara, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Cercanía de la lámpara', texto: v => `${v} de 6`, mapa: v => -4.4 + v * 0.55, al: v => { c.luz = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luz === 6, bien: 'Con más luz, más burbujas: 2, 5, 8, 10… pero muy cerca ya casi no suben. Otra cosa, como el CO₂, empieza a faltar.', resuelve(c) { c.luz = 6; c.pinta(); } },
      },
      17: {
        invita: 'Las flechas muestran los gases que entran y salen de la hoja. Toca la lámpara para apagarla, como de noche, y otra vez para prenderla.',
        pon(T, c) { c.muestra('pla'); c.dia = true; c.vioNoche = false; c.luz = 4; c.verGases = true; c.pinta(); T.camara([1, 5, 8.5], [0.5, 2.2, 0], 700); },
        meta: { cumple: c => c.vioNoche && c.dia, bien: 'De día gana la fotosíntesis: entra CO₂ y sale oxígeno. De noche solo respira: entra oxígeno y sale CO₂.', resuelve(c) { c.vioNoche = true; c.dia = true; c.pinta(); } },
      },
    },
    'icf-cn-organelos-4': {
      14: {
        invita: 'Esta cadena tiene ocho piezas. Toca las uniones grises para cortarla hasta dejar todas las piezas sueltas, y cuenta tus cortes.',
        pon(T, c) { c.muestra('enz'); c.modoT = false; c.cortes = 0; c.uniones.forEach(u => T.ver(u, true)); c.pinta(); T.camara([0, 6, 7], [0, 0.6, -1.2], 700); },
        meta: { cumple: c => c.cortes === 7, bien: 'Siete cortes para ocho piezas: los cortes son los trozos que quieres menos uno.', resuelve(c) { c.cortes = 7; c.pinta(); } },
      },
      16: {
        invita: 'La enzima tiene un sitio con una forma. Toca cada molécula de adelante para probar si encaja y busca la que la enzima puede cortar.',
        pon(T, c) { c.muestra('enz'); c.modoT = false; c.encajo = false; c.mols.forEach(([, o], k) => { o.position.set(...c.molsEn[k]); o.scale.setScalar(1); }); c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, 0.8], 700); },
        meta: { cumple: c => c.encajo, bien: 'Solo encaja la molécula con la forma de su sitio. La enzima la corta, la suelta y queda lista para otra: no se gasta.', resuelve(c) { c.encajo = true; } },
      },
      20: {
        invita: 'Esta enzima es de tu cuerpo. Mueve el termómetro y busca la temperatura a la que trabaja más rápido. Luego súbela mucho más.',
        pon(T, c) {
          c.muestra('enz'); c.modoT = true; c.temp = 10; c.pinta(); T.camara([1.5, 5.5, 8], [1.5, 1.2, 0], 700);
          const t = T.cilindro({ r: 0.15, h: 0.8, c: 'oro', en: [-1, 0.4, 2.7] });
          T.arrastra(t, { eje: 'x', de: 0, a: 70, paso: 1, valor: 10, nombre: 'Temperatura', texto: v => `${v} °C`, mapa: v => -3 + v * 0.08, al: v => { c.temp = v; c.pinta(); } });
        },
        meta: { cumple: c => Math.abs(c.temp - 37) <= 2, bien: 'Cerca de 37 °C trabaja mejor: es su temperatura óptima. Más caliente pierde la forma, ya no encaja nada y la actividad cae a cero.', resuelve(c) { c.temp = 37; c.pinta(); } },
      },
    },
  },
};
