// Maqueta 3D del mundo «Textos filosóficos» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Una máquina de
// datos junto a una mesa de diálogo, piedras con preguntas, una escalera de la discusión, una cápsula para un experimento
// mental, un letrero que cae con un contraejemplo, el aro de un concepto, un estante de información, un círculo para separar
// ejemplo y analogía, una definición que se ajusta y la palabra «pobre» redefinida. Cada acto muestra uno de los montajes.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };
  // Un bicho que vuela: cuerpo y dos alas que aletean.
  const volador = (T, en, c, g, k) => {
    const v = T.grupo({ en, dentro: g });
    T.esfera({ r: 0.3, c, dentro: v, esc: [1.4, 0.8, 0.8] });
    const alas = [-1, 1].map(s => T.caja({ t: [0.5, 0.04, 0.35], c, en: [0, 0.1, s * 0.3], dentro: v }));
    T.cada(t => { if (v.parent && v.parent.visible) { const a = Math.sin(t * 6 + k) * 0.6; alas[0].rotation.x = -a; alas[1].rotation.x = a; v.position.y = en[1] + Math.sin(t * 1.3 + k) * 0.15; } });
    return v;
  };

  TRES.escenas['icf-lc-filosofico'] = {
    titulo: 'Filosofía en 3D: prueba preguntas, ajusta definiciones y busca contraejemplos',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Máquina de datos y mesa de diálogo ---
      const md = grupo('maquina'); mesa(md);
      c.maq = T.caja({ t: [2.2, 1.6, 1.4], c: 'n1', en: [-2.8, 0.8, -1.2], dentro: md, redondo: 0.1, etq: 'máquina de datos', etqOff: [0, 1.4, 0] });
      c.pantalla = T.caja({ t: [1.4, 0.6, 0.05], c: 'b3', en: [-2.8, 1.0, -0.47], dentro: md });
      c.pantEtq = T.etiqueta('', { obj: c.pantalla, off: [0, 0, 0.2], cls: 'num' });
      c.dialogo = T.cilindro({ r: 1.2, h: 0.12, c: 'c3', en: [2.8, 0.9, -1.0], dentro: md, etq: 'mesa de diálogo', etqOff: [0, 1.5, 0] });
      T.cilindro({ r: 0.12, h: 0.9, c: 'gris', en: [2.8, 0.45, -1.0], dentro: md });
      [0, 2.1, 4.2].forEach(a => persona(T, [2.8 + Math.cos(a) * 1.8, 0, -1.0 + Math.sin(a) * 1.4], 'a', md).scale.setScalar(0.7));
      c.pregs = [['¿Cuánto cuesta el pasaje del bus?', true], ['¿Es justo que todos paguen igual?', false]].map(([t, dato], k) => {
        const casa = [-1.2 + k * 2.4, 0.4, 1.9];
        return { t, dato, casa, o: quieto(T.esfera({ r: 0.4, c: 'b', en: casa, dentro: md, etq: t, etqOff: [0, 0.75, 0] })) };
      });
      c.pintaMd = () => {
        c.pregs.forEach((p, k) => T.anima(p.o, { en: !c.probadas.has(k) ? p.casa : p.dato ? [-2.8, 1.9, -1.2] : [2.8, 1.35, -1.0] }, 700));
        const ult = c.pregs[c.ultima];
        c.pantEtq.texto(!ult ? '…' : ult.dato ? 'tarifa: 3.000 pesos' : 'sin dato que lo cierre');
      };

      // --- 2. Piedras con preguntas: ¿un dato las cierra? ---
      const pp = grupo('preguntas'); mesa(pp);
      c.piedras = [
        ['¿Cuánto mide esta mesa?', false, 'Se contesta con un metro.'],
        ['¿Qué hace que algo sea una mesa?', true, 'Ningún metro la cierra: hay que pensar qué entendemos por mesa.'],
        ['¿Cuántos goles hubo?', false, 'Se contesta mirando el marcador.'],
        ['¿Qué es ganar limpio?', true, 'Pregunta qué significa una idea: ningún dato la cierra.'],
      ].map(([t, fil, dice], k) => ({ t, fil, dice, o: quieto(T.caja({ t: [1.2, 0.6, 1.0], c: 'gris', en: [-3.6 + k * 2.4, 0.3, -0.6 + (k % 2) * 1.4], dentro: pp, redondo: 0.45, etq: t, etqOff: [0, 0.65, 0.3] })) }));
      c.pintaPp = () => c.piedras.forEach((p, k) => T.anima(p.o, { en: [-3.6 + k * 2.4, c.marcadas.has(k) ? 0.7 : 0.3, -0.6 + (k % 2) * 1.4], c: c.marcadas.has(k) ? 'c' : 'gris' }, 400));

      // --- 3. Escalera de la discusión: pregunta, intento, objeción, nueva respuesta ---
      const es = grupo('escalera'); mesa(es);
      c.peld = [['Pregunta: ¿qué es un amigo?', 'a'], ['Intento: alguien con quien pasas tiempo', 'b'], ['Objeción: con el cajero también pasas tiempo', 'oro'], ['Nueva: alguien a quien le importa tu bien', 'c']]
        .map(([t, col], k) => T.caja({ t: [2.4, 0.5 + k * 0.5, 1.4], c: col, en: [-3.6 + k * 2.4, (0.5 + k * 0.5) / 2, -0.6], dentro: es, etq: t, etqOff: [0, (0.5 + k * 0.5) / 2 + 0.5, 0.7 + (k % 2) * 0.5] }));
      c.pintaEs = () => c.peld.forEach((p, k) => {
        T.ver(p, k <= c.paso);
        if (k === 1) T.anima(p, { rot: [0, 0, c.paso >= 2 ? -0.5 : 0], c: c.paso >= 2 ? 'gris' : 'b' }, 600, { resorte: c.paso < 2 });
      });

      // --- 4. Cápsula para un experimento mental ---
      const cp = grupo('capsula'); mesa(cp);
      c.capsula = quieto(T.cilindro({ r: 1.0, h: 2.6, c: 'b1', en: [1.6, 1.3, -1.0], dentro: cp, opac: 0.35 }));
      T.cilindro({ r: 1.1, h: 0.2, c: 'n1', en: [1.6, 0.1, -1.0], dentro: cp });
      T.etiqueta('máquina de experiencias: vives una vida perfecta, pero imaginada', { obj: c.capsula, off: [0, 1.8, 0] });
      c.viajero = persona(T, [-2.4, 0, 0.6], 'a', cp);
      c.burbujas = T.particulas(14, { r: 0.08, c: 'oro', brillo: true, dentro: cp, ini: () => [1.6, 1, -1], mueve: (q, t, k) => { const u = (t * 0.3 + k / 14) % 1; q.set(1.6 + Math.cos(k * 2.4 + t) * 0.6, 0.3 + u * 2.2, -1.0 + Math.sin(k * 2.4 + t) * 0.6); } });
      c.preguntaCp = T.etiqueta('', { obj: c.capsula, off: [0, 2.6, 0], cls: 'grande' });
      c.pintaCp = () => {
        T.anima(c.viajero, { en: c.dentro ? [1.6, 0.2, -1.0] : [-2.4, 0, 0.6] }, 900);
        T.ver(c.burbujas, c.dentro); T.brillo(c.capsula, c.dentro, 'oro');
        c.preguntaCp.texto(c.dentro ? '¿Te quedarías ahí toda la vida?' : '');
      };

      // --- 5. Un letrero general y cosas que vuelan ---
      const le = grupo('letrero'); mesa(le);
      c.postes = [-2.4, 2.4].map(x => T.cilindro({ r: 0.08, h: 3.0, c: 'gris', en: [x, 1.5, -1.6], dentro: le }));
      c.letrero = quieto(T.caja({ t: [5.0, 0.8, 0.1], c: 'a1', en: [0, 2.7, -1.6], dentro: le, etq: '«Todo lo que vuela es un ave»', etqOff: [0, 0, 0.2] }));
      c.vuelan = [['paloma', 'gris', true], ['colibrí', 'c', true], ['loro', 'd', true], ['murciélago', 'n1', false]]
        .map(([n, col, ave], k) => ({ n, ave, o: quieto(volador(T, [-3.6 + k * 2.4, 1.2, 1.0], col, le, k)) }));
      c.vuelan.forEach(v => T.etiqueta(v.n, { obj: v.o, off: [0, 0.6, 0] }));
      c.pintaLe = () => {
        T.anima(c.letrero, c.caida ? { en: [0, 0.3, -1.2], rot: [-1.2, 0, 0.35], c: 'gris' } : { en: [0, 2.7, -1.6], rot: [0, 0, 0], c: 'a1' }, 800);
        c.vuelan.forEach((v, k) => T.color(v.o, c.vistos.has(k) ? (v.ave ? 'c' : 'oro') : ['gris', 'c', 'd', 'n1'][k]));
      };

      // --- 6. El aro de un concepto: herramienta ---
      const ar = grupo('aro'); mesa(ar);
      c.aro = T.toro({ r: 1.6, grosor: 0.08, c: 'oro', en: [1.6, 0.1, -0.9], rot: [Math.PI / 2, 0, 0], dentro: ar });
      T.etiqueta('herramienta: algo que se usa para hacer otra cosa', { obj: c.aro, off: [0, 2.3, -1.4] });
      const obj = [];
      let o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.06, h: 1.1, c: 'n1', en: [0, 0.55, 0], dentro: o }); T.caja({ t: [0.6, 0.25, 0.25], c: 'gris', en: [0, 1.1, 0], dentro: o }); obj.push(['martillo', o, true]);
      o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.04, h: 0.9, c: 'gris', en: [0, 0.45, 0], dentro: o }); T.esfera({ r: 0.2, c: 'gris', en: [0, 0.95, 0], esc: [1, 0.5, 1.3], dentro: o }); obj.push(['cuchara', o, true]);
      o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.07, h: 1.0, c: 'd', en: [0, 0.5, 0], dentro: o }); T.cono({ r: 0.07, h: 0.2, c: 'oro', en: [0, 1.1, 0], dentro: o }); obj.push(['lápiz', o, true]);
      o = T.grupo({ dentro: ar }); T.esfera({ r: 0.5, c: 'oro', en: [0, 0.3, 0], dentro: o, brillo: true }); T.caja({ t: [1.4, 0.1, 0.6], c: 'b3', en: [0, 0.05, 0], dentro: o }); obj.push(['un atardecer', o, false]);
      c.cosas = obj.map(([n, g, cabe], k) => { const casa = [-3.8, 0, -1.8 + k * 1.2]; g.position.set(...casa); quieto(g); T.etiqueta(n, { obj: g, off: [-0.9, 0.5, 0] }); return { n, g, cabe, casa }; });
      c.dentroAro = [[1.0, 0, -1.4], [2.2, 0, -1.4], [1.6, 0, -0.3]];
      c.pintaAr = () => c.cosas.forEach((x, k) => {
        const p = c.probados.has(k);
        T.anima(x.g, { en: p && x.cabe ? c.dentroAro[k] : p ? [-1.6, 0, 1.8] : x.casa }, 700);
      });

      // --- 7. Estante de información y una bicicleta dañada ---
      const bi = grupo('biblio'); mesa(bi);
      T.caja({ t: [3.4, 2.4, 0.8], c: 'n1', en: [-3, 1.2, -1.8], dentro: bi });
      c.libros = [0, 1, 2, 3, 4].map(k => quieto(T.caja({ t: [0.4, 1.0, 0.6], c: ['a', 'b', 'c', 'd', 'a1'][k], en: [-4.2 + k * 0.6, 1.0, -1.5], dentro: bi })));
      T.etiqueta('información guardada', { obj: c.libros[2], off: [0, 1.7, 0] });
      c.bici = T.grupo({ en: [2.4, 0, -0.4], dentro: bi });
      c.ruedas = [-0.9, 0.9].map(x => T.toro({ r: 0.55, grosor: 0.07, c: 'gris', en: [x, 0.62, 0], dentro: c.bici }));
      T.linea([[-0.9, 0.62, 0], [0, 1.2, 0], [0.9, 0.62, 0], [-0.1, 0.62, 0], [0, 1.2, 0]], { r: 0.05, c: 'a', dentro: c.bici });
      c.cadena = T.linea([[-0.9, 0.62, 0.1], [0.1, 0.62, 0.1]], { r: 0.03, c: 'oro', dentro: c.bici });
      c.lector = persona(T, [0, 0, 1.4], 'c', bi);
      c.biEtq = T.etiqueta('', { obj: c.bici, off: [0, 2.0, 0], cls: 'grande' });
      T.cada(t => { if (bi.visible && c.usado) c.ruedas.forEach(r => { r.rotation.z = -t * 3; }); });
      c.pintaBi = () => {
        T.ver(c.cadena, c.usado);
        c.libros.forEach((l, k) => T.anima(l, { en: c.usado && k === c.cual ? [1.6, 1.4, 0.6] : [-4.2 + k * 0.6, 1.0, -1.5] }, 700));
        T.anima(c.lector, { en: c.usado ? [1.0, 0, 0.8] : [0, 0, 1.4] }, 700);
        c.biEtq.texto(c.usado ? 'Usada para arreglar: ahora es saber' : 'Bicicleta sin cadena');
      };

      // --- 8. Círculo de la idea: lo que es un caso y lo que se le parece ---
      const zo = grupo('zonas'); mesa(zo);
      c.idea = T.cilindro({ r: 1.8, h: 0.08, c: 'a', en: [-1.4, 0.05, -0.8], dentro: zo, opac: 0.6, etq: 'Idea: las costumbres se vuelven automáticas', etqOff: [0, 0.3, -2.2] });
      c.fueraZ = T.cilindro({ r: 1.1, h: 0.08, c: 'gris', en: [3.2, 0.05, -0.8], dentro: zo, opac: 0.5, etq: 'otra cosa que se le parece', etqOff: [0, 0.3, -1.5] });
      c.cartasZ = [['«Ir en el mismo tren cada día sin pensarlo»', 0], ['«Son como unas gafas: ya no ves que las llevas»', 1]].map(([t, ok], k) => {
        const casa = [-3.0 + k * 4.4, 0.2, 2.1];
        return { t, ok, casa, o: quieto(T.caja({ t: [0.8, 0.4, 0.8], c: 'c', en: casa, dentro: zo, etq: t, etqOff: [0, 0.5, 0.3] })) };
      });
      c.hiloZ = T.linea([[-0.2, 0.2, -0.8], [2.4, 0.2, -0.8]], { r: 0.03, c: 'oro', dentro: zo });
      c.pintaZo = () => {
        c.cartasZ.forEach((x, k) => T.anima(x.o, { en: c.zona[k] < 0 ? x.casa : c.zona[k] === 0 ? [-1.4, 0.3, -0.8 + k * 0.9] : [3.2, 0.3, -0.8] }, 600));
        T.ver(c.hiloZ, c.zona.includes(1));
      };

      // --- 9. Una definición que se ajusta: deporte ---
      const de = grupo('definicion'); mesa(de);
      c.defAro = T.toro({ r: 1, grosor: 0.05, c: 'oro', en: [0, 0.12, -0.4], rot: [Math.PI / 2, 0, 0], dentro: de });
      c.casos = [['fútbol', 0.8, 0.4, true], ['natación', 1.6, 2.4, true], ['concurso de deletreo', 2.5, 4.2, false], ['fila del banco', 3.2, 5.6, false]]
        .map(([n, r, a, es]) => ({ n, es, o: T.esfera({ r: 0.25, c: 'b', en: [Math.cos(a) * r, 0.3, -0.4 + Math.sin(a) * r * 0.75], dentro: de, etq: n, etqOff: [0, 0.5, 0] }), r }));
      c.versiones = [['todo lo que se hace con otros', 3.6], ['todo lo que se compite', 2.8], ['actividad física que se compite con reglas', 2.0], ['solo los juegos con balón', 1.2]];
      c.defEtq = T.etiqueta('', { obj: c.defAro, off: [0, 0, 3.0], cls: 'grande' });
      c.pintaDe = () => {
        const R = c.versiones[c.ver][1];
        T.anima(c.defAro, { esc: [R, R * 0.75, 1] }, 600);
        c.casos.forEach(x => T.color(x.o, x.r < R ? 'c' : 'gris'));
        c.defEtq.texto(`Deporte: ${c.versiones[c.ver][0]}`);
      };

      // --- 10. «Pobre» con el sentido de siempre o con el del autor ---
      const po = grupo('pobre'); mesa(po);
      c.rico = persona(T, [-2.6, 0, -0.6], 'a', po);
      for (let k = 0; k < 6; k++) T.cilindro({ r: 0.35, h: 0.1, c: 'oro', en: [-1.6, 0.06 + k * 0.11, -0.4], dentro: po });
      T.caja({ t: [3.0, 2.2, 0.1], c: 'gris', en: [-2.6, 1.1, -1.8], dentro: po, etq: 'una sola puerta: no puede elegir', etqOff: [0, 1.5, 0] });
      c.otro = persona(T, [2.6, 0, -0.6], 'c', po);
      T.cilindro({ r: 0.35, h: 0.1, c: 'oro', en: [3.6, 0.06, -0.4], dentro: po });
      [1.2, 2.2, 3.2, 4.2].forEach(x => T.caja({ t: [0.7, 1.6, 0.1], c: 'c3', en: [x, 0.8, -1.8], dentro: po }));
      T.etiqueta('cuatro puertas: puede elegir', { obj: c.otro, off: [0, 2.9, -1.2] });
      c.cartelPobre = quieto(T.caja({ t: [1.4, 0.5, 0.1], c: 'b', en: [2.6, 2.6, -0.6], dentro: po, etq: '«pobre»', etqOff: [0, 0, 0.2] }));
      c.sentidoEtq = T.etiqueta('', { obj: c.otro, off: [-2.6, 3.8, 1.6], cls: 'grande' });
      c.pintaPo = () => {
        T.anima(c.cartelPobre, { en: [c.sentido ? -2.6 : 2.6, 2.6, -0.6] }, 700);
        c.sentidoEtq.texto(c.sentido ? 'Para el autor: pobre es quien no puede elegir' : 'De todos los días: pobre es quien tiene poca plata');
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-filosofico-1': {
        0: {
          invita: 'Toca las dos preguntas para meterlas en la máquina de datos. Mira cuál se responde con un dato y cuál termina en la mesa de diálogo.',
          pon(T, c) {
            c.muestra('maquina'); c.probadas = new Set(); c.ultima = -1; c.pintaMd(); T.camara([0, 6, 9], [0, 1, 0], 700);
            c.pregs.forEach((p, k) => T.toca(p.o, () => { c.probadas.add(k); c.ultima = k; c.pintaMd(); }));
          },
          meta: { cumple: c => c.probadas.size === 2, bien: 'La tarifa se averigua; si algo es justo, hay que pensarlo. La filosofía responde esas preguntas con argumentos, no con datos.', resuelve(c) { c.probadas = new Set([0, 1]); c.ultima = 1; c.pintaMd(); } },
        },
        2: {
          invita: 'Toca solo las piedras con preguntas que ningún dato nuevo podría cerrar. Si tocas otra, vuelve a tocarla para soltarla.',
          pon(T, c) {
            c.muestra('preguntas'); c.marcadas = new Set(); c.pintaPp(); T.camara([0, 6, 9], [0, 0.6, 0], 700);
            c.piedras.forEach((p, k) => T.toca(p.o, () => { c.marcadas.has(k) ? c.marcadas.delete(k) : c.marcadas.add(k); c.pintaPp(); T.dice(p.dice); }));
          },
          meta: { cumple: c => c.piedras.every((p, k) => p.fil === c.marcadas.has(k)), bien: 'Las medidas y los goles se cierran con un dato; qué es una mesa o ganar limpio hay que pensarlo. Esas son preguntas filosóficas.', resuelve(c) { c.marcadas = new Set([1, 3]); c.pintaPp(); } },
        },
        4: {
          invita: 'Sube el mando para avanzar la discusión escalón por escalón y mira qué pasa con la primera respuesta.',
          pon(T, c) {
            c.muestra('escalera'); c.paso = 0; c.pintaEs(); T.camara([0, 5, 9.5], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-3.6, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Discusión', texto: v => ['pregunta', 'intento', 'objeción', 'nueva respuesta'][v], mapa: v => -3.6 + v * 2.4, al: v => { c.paso = v; c.pintaEs(); } });
          },
          meta: { cumple: c => c.paso === 3, bien: 'Pregunta, intento, objeción y nueva respuesta. Lo que se descarta, como el primer intento, no es lo que el autor defiende.', resuelve(c) { c.paso = 3; c.pintaEs(); } },
        },
        6: {
          invita: 'Supongamos que existe esta máquina. Toca la cápsula para que la persona entre y mira qué pregunta aparece.',
          pon(T, c) {
            c.muestra('capsula'); c.dentro = false; c.pintaCp(); T.camara([0, 5.5, 9], [0, 1.2, 0], 700);
            T.toca(c.capsula, () => { c.dentro = !c.dentro; c.pintaCp(); });
          },
          meta: { cumple: c => c.dentro, bien: 'No importa si la máquina existe: el caso imaginado pone a prueba la idea de que la felicidad es solo sentirse bien.', resuelve(c) { c.dentro = true; c.pintaCp(); } },
        },
        8: {
          invita: 'El letrero afirma algo de todo lo que vuela. Toca cada animal para revisarlo y busca el que no encaja.',
          pon(T, c) {
            c.muestra('letrero'); c.vistos = new Set(); c.caida = false; c.pintaLe(); T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
            c.vuelan.forEach((v, k) => T.toca(v.o, () => {
              c.vistos.add(k); if (!v.ave) c.caida = true; c.pintaLe();
              T.dice(v.ave ? `El ${v.n} vuela y es un ave: el letrero aguanta.` : 'El murciélago vuela y no es un ave.');
            }));
          },
          meta: { cumple: c => c.caida, bien: 'Un solo caso que no encaja basta para tumbar un «todo»: eso es un contraejemplo.', resuelve(c) { c.vistos.add(3); c.caida = true; c.pintaLe(); } },
        },
      },
      'icf-lc-filosofico-2': {
        0: {
          invita: 'El aro guarda un concepto. Toca cada cosa para meterla en el aro y mira cuáles caben en la definición y cuál se queda por fuera.',
          pon(T, c) {
            c.muestra('aro'); c.probados = new Set(); c.pintaAr(); T.camara([0, 7, 8.5], [0, 0.5, -0.4], 700);
            c.cosas.forEach((x, k) => T.toca(x.g, () => { c.probados.add(k); c.pintaAr(); if (!x.cabe) T.dice('Un atardecer no se usa para hacer otra cosa: queda por fuera.'); }));
          },
          meta: { cumple: c => c.probados.size === 4, bien: 'Un martillo, una cuchara y un lápiz se ven distintos, pero tienen algo en común: eso es el concepto. Definir también deja casos por fuera.', resuelve(c) { c.probados = new Set([0, 1, 2, 3]); c.pintaAr(); } },
        },
        2: {
          invita: 'En el estante hay información guardada. Toca un libro para que la persona lo use con la bicicleta y mira en qué se convierte.',
          pon(T, c) {
            c.muestra('biblio'); c.usado = false; c.cual = 2; c.pintaBi(); T.camara([0, 5.5, 9], [0, 1.1, 0], 700);
            c.libros.forEach((l, k) => T.toca(l, () => { c.cual = k; c.usado = true; c.pintaBi(); }));
          },
          meta: { cumple: c => c.usado, bien: 'Para este autor, la diferencia es el uso: la información se tiene; el saber es la que sirve para hacer algo.', resuelve(c) { c.usado = true; c.pintaBi(); } },
        },
        4: {
          invita: 'Toca cada tarjeta para moverla: dentro del círculo si es un caso de la idea, o al círculo de al lado si solo se le parece.',
          pon(T, c) {
            c.muestra('zonas'); c.zona = [-1, -1]; c.pintaZo(); T.camara([0, 7, 8.5], [0.4, 0.3, -0.2], 700);
            c.cartasZ.forEach((x, k) => T.toca(x.o, () => { c.zona[k] = c.zona[k] === 0 ? 1 : 0; c.pintaZo(); }));
          },
          meta: { cumple: c => c.cartasZ.every((x, k) => c.zona[k] === x.ok), bien: 'El tren de cada día es un caso de la costumbre: un ejemplo. Las gafas no son una costumbre: se le parecen, es una analogía.', resuelve(c) { c.zona = [0, 1]; c.pintaZo(); } },
        },
        6: {
          invita: 'El aro es la definición de deporte. Mueve el mando para ajustarla hasta que deje dentro el fútbol y la natación, y por fuera lo demás.',
          pon(T, c) {
            c.muestra('definicion'); c.ver = 0; c.pintaDe(); T.camara([0, 8, 7], [0, 0.3, -0.4], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Definición', texto: v => `versión ${v + 1}`, mapa: v => -4.4 + v * 1.2, al: v => { c.ver = v; c.pintaDe(); } });
          },
          meta: { cumple: c => c.ver === 2, bien: 'Una objeción trae un caso que no encaja; aceptarla no es abandonar la idea, es precisarla para que resista.', resuelve(c) { c.ver = 2; c.pintaDe(); } },
        },
        8: {
          invita: 'El cartel «pobre» está sobre quien tiene poca plata. Cambia el sentido de la palabra con el mando y mira a quién señala ahora.',
          pon(T, c) {
            c.muestra('pobre'); c.sentido = 0; c.pintaPo(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-0.6, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Sentido', texto: v => ['el de siempre', 'el del autor'][v], mapa: v => -0.6 + v * 1.2, al: v => { c.sentido = v; c.pintaPo(); } });
          },
          meta: { cumple: c => c.sentido === 1, bien: 'Con la definición del autor, quien tiene plata pero no puede elegir es pobre. En filosofía se responde con el sentido que el autor definió.', resuelve(c) { c.sentido = 1; c.pintaPo(); } },
        },
      },
    },
  };
})();
