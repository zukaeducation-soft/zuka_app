// Maqueta 3D del mundo «Comparar textos y posturas» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Dos
// textos como dos discos que se cruzan, tres textos sobre el agua en sus pedestales, un puente que cambia según cómo se
// relaciona T2 con T1, una mesa redonda con posturas, dos podios que se comparan fila por fila, una torre que recibe
// respuestas, dos pilares de razones y una avenida con su trancón. Cada acto muestra solo uno de los montajes.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };

  TRES.escenas['icf-lc-comparar'] = {
    titulo: 'Comparar en 3D: reparte fichas entre dos textos, mueve el puente y lanza respuestas',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Dos discos que se cruzan: lo de T1, lo de T2 y lo de los dos ---
      const ve = grupo('venn'); mesa(ve);
      c.discos = [[-1.3, 'a', 'T1: informa horarios'], [1.3, 'c', 'T2: cuenta un recuerdo']].map(([x, col, t]) => T.cilindro({ r: 2.1, h: 0.08, c: col, en: [x, 0.05, -1.0], dentro: ve, opac: 0.55, etq: t, etqOff: [x < 0 ? -1.2 : 1.2, 0.2, -2.3] }));
      c.zonaX = [-2.3, 0, 2.3];
      c.fichas = [['la plaza de mercado', 1], ['abre a las 6 a. m.', 0], ['el olor a guayaba', 2], ['la abuela', 2]].map(([t, ok], k) => {
        const casa = [-3.6 + k * 2.4, 0.15, 2.2];
        return { t, ok, casa, o: quieto(T.cilindro({ r: 0.3, h: 0.2, c: 'b', en: casa, dentro: ve, etq: t, etqOff: [0, 0.4, 0.3] })) };
      });
      c.pintaVe = () => c.fichas.forEach((f, k) => {
        const z = c.zona[k];
        T.anima(f.o, { en: z < 0 ? f.casa : [c.zonaX[z], 0.2, -1.8 + k * 0.6], c: z < 0 ? 'b' : 'oro' }, 500);
      });

      // --- 2. Tres textos sobre el agua y lo que busca cada uno ---
      const tr = grupo('tres'); mesa(tr);
      c.props = ['instruir', 'informar', 'divertir', 'conmover'];
      c.queSeria = ['Instruir: te diría qué hacer.', 'Informar: te daría un dato.', 'Divertir: te haría reír.', 'Conmover: te haría sentir algo.'];
      c.textosA = [['«Cierra la llave mientras te cepillas»', 0], ['«Mi ducha canta mejor que yo»', 2], ['«Una llave que gotea bota 30 litros al día»', 1]].map(([t, ok], k) => {
        const ped = quieto(T.cilindro({ r: 0.8, r2: 0.95, h: 1.0 + k * 0.2, c: 'b1', en: [-3.3 + k * 3.3, 0.5 + k * 0.1, -0.4], dentro: tr }));
        T.esfera({ r: 0.32, c: 'b', en: [-3.3 + k * 3.3, 1.35 + k * 0.2, -0.4], dentro: tr, opac: 0.8 });   // una gota sobre cada pedestal
        return { t, ok, ped, e: T.etiqueta('', { obj: ped, off: [0, -0.2, 1.3] }), f: T.etiqueta(t, { obj: ped, off: [0, 1.6 + (k % 2) * 0.55, 0] }) };
      });
      c.pintaTr = () => c.textosA.forEach((x, k) => { x.e.texto(c.elige[k] < 0 ? 'Toca: ¿qué busca?' : `Busca: ${c.props[c.elige[k]]}`); T.color(x.ped, c.elige[k] < 0 ? 'b1' : 'c'); });

      // --- 3. Un puente de T2 hacia T1 que cambia según la relación ---
      const pu = grupo('puente'); mesa(pu);
      c.t1 = T.caja({ t: [2.4, 2.0, 2.0], c: 'a', en: [-3.4, 1.0, -0.6], dentro: pu, etq: 'T1: caminar a diario mejora la salud', etqOff: [0, 1.5, 0] });
      c.t2 = T.caja({ t: [2.4, 2.0, 2.0], c: 'c', en: [3.4, 1.0, -0.6], dentro: pu });
      c.tramos = [-1.2, 0, 1.2].map(x => T.caja({ t: [1.2, 0.18, 1.2], c: 'c1', en: [x, 1.9, -0.6], dentro: pu }));
      c.reja = T.grupo({ en: [0, 2.0, -0.6], dentro: pu });
      [-0.4, 0, 0.4].forEach(z => T.cilindro({ r: 0.04, h: 0.9, c: 'oro', en: [0, 0.45, z], dentro: c.reja }));
      T.caja({ t: [0.08, 0.08, 1.0], c: 'oro', en: [0, 0.9, 0], dentro: c.reja });
      c.caminante = persona(T, [-1.2, 2.0, -0.6], 'b', pu); c.caminante.scale.setScalar(0.45);
      c.t2s = ['«Mi tío camina 30 minutos y ya no se cansa»', '«Caminar también ayuda a dormir mejor»', '«Pero si te duelen las rodillas, pregunta al médico»', '«Caminar no le hace nada a la salud»'];
      c.rel = ['ejemplifica: muestra un caso', 'amplía: suma algo nuevo', 'matiza: acepta con un límite', 'contradice: lo niega'];
      c.t2Etq = T.etiqueta('', { obj: c.t2, off: [0, 1.5, 0] });
      c.relEtq = T.etiqueta('', { obj: c.tramos[1], off: [0, 2.2, 0], cls: 'grande' });
      c.extra = T.caja({ t: [1.6, 0.6, 2.0], c: 'c', en: [-1.6, 1.7, -0.6], dentro: pu });
      T.cada(t => { if (pu.visible && c.sel === 0) c.caminante.position.x = -1.6 + ((t * 0.5) % 3.2); });
      c.pintaPu = () => {
        T.ver(c.reja, c.sel === 2); T.ver(c.caminante, c.sel === 0); T.ver(c.extra, c.sel === 1);
        T.anima(c.tramos[1], { en: [0, c.sel === 3 ? 0.3 : 1.9, -0.6], rot: [0, 0, c.sel === 3 ? 0.9 : 0] }, 600);
        c.t2Etq.texto(`T2: ${c.t2s[c.sel]}`); c.relEtq.texto(c.rel[c.sel]);
      };

      // --- 4. Dónde se pega cada frase de T2 a la idea de T1 ---
      const pe = grupo('pegar'); mesa(pe);
      c.base = T.caja({ t: [3.0, 1.2, 1.6], c: 'a', en: [-0.6, 1.6, -1.0], dentro: pe, etq: 'T1: leer en voz alta enseña palabras a los niños', etqOff: [0, 1.0, 0] });
      T.cilindro({ r: 0.1, h: 1.0, c: 'gris', en: [-0.6, 0.5, -1.0], dentro: pe });
      c.sitios = [[-0.6, 0.5, -0.1], [2.4, 1.6, -1.0], [-0.6, 1.6, -0.95]];
      c.pegas = [['«Cuando le leo a mi sobrino, repite palabras nuevas»', 'un caso: ejemplifica'], ['«Además, leer juntos los acerca a sus papás»', 'algo nuevo: amplía'], ['«Escuchar cuentos les enseña palabras nuevas»', 'lo mismo: repite']].map(([t, que], k) => {
        const casa = [-3.6 + k * 0.1, 0.2, 1.0 + k * 0.85];
        const o = quieto(T.caja({ t: [1.0, 0.4, 0.7], c: 'c', en: casa, dentro: pe, etq: t, etqOff: [2.8, 0, 0] }));
        return { t, que, casa, o };
      });
      c.pegEtq = T.etiqueta('', { obj: c.base, off: [0, -2.2, 1.6], cls: 'grande' });
      c.pintaPe = () => c.pegas.forEach((p, k) => {
        const ya = c.puestas.has(k);
        T.anima(p.o, { en: ya ? c.sitios[k] : p.casa, esc: ya && k === 2 ? [3, 3, 2.3] : 1, opac: ya && k === 2 ? 0.35 : 1 }, 600);
      });

      // --- 5. Mesa redonda: la postura de cada uno frente al asunto ---
      const mr = grupo('posturas'); mesa(mr);
      c.asunto = T.cilindro({ r: 0.7, h: 0.6, c: 'oro', en: [0, 0.3, -0.4], dentro: mr, etq: '¿Uniforme obligatorio?', etqOff: [0, 0.8, 0] });
      [1.2, 2.0, 2.8].forEach((r, k) => T.toro({ r, grosor: 0.03, c: ['c', 'b1', 'gris'][k], en: [0, 0.05, -0.4], rot: [Math.PI / 2, 0, 0], dentro: mr }));
      ['a favor', 'con condición', 'en contra'].forEach((t, k) => T.etiqueta(t, { obj: c.asunto, off: [0, -0.25, 1.2 + k * 0.8], cls: 'num' }));
      c.lados = [['Laura: «Sí, así nadie compara su ropa»', -2.2, 0], ['Tomás: «No, cada quien se viste a su modo»', 2.2, 2], ['Sara: «Sí, pero con chaqueta libre»', 0.6, 1]]
        .map(([t, ang, ok], k) => ({ ok, ang, o: quieto(persona(T, [0, 0, 0], ['c', 'a', 'b'][k], mr)), t }));
      c.lados.forEach(p => { p.e = T.etiqueta(p.t, { obj: p.o, off: [0, 2.0, 0] }); });
      c.pintaMr = () => c.lados.forEach((p, k) => {
        const r = [1.2, 2.0, 2.8][c.post[k]] ?? 3.5;
        T.anima(p.o, { en: [Math.sin(p.ang) * r, 0, -0.4 + Math.cos(p.ang) * r] }, 600);
      });

      // --- 6. Dos podios que se comparan fila por fila ---
      const fi = grupo('filas'); mesa(fi);
      c.filas = [['el bar de la esquina', 'el bar de la esquina'], ['hace ruido de noche', 'hace ruido de noche'], ['hay que cerrarlo', 'hay que ponerle horario']];
      c.celdas = c.filas.map((par, f) => par.map((t, i) => T.caja({ t: [3.2, 0.5, 0.7], c: 'a1', en: [i ? 2.2 : -2.2, 0.3 + (2 - f) * 0.9, -1.0], dentro: fi, redondo: 0.2, etq: t, etqOff: [0, 0, 0.45] })));
      ['T1', 'T2'].forEach((t, i) => T.etiqueta(t, { obj: c.celdas[0][i], off: [0, 0.75, 0], cls: 'grande' }));
      ['tema', 'hecho', 'propuesta'].forEach((t, f) => T.etiqueta(t, { obj: c.celdas[f][0], off: [-2.3, 0, 0], cls: 'num' }));
      c.compara = T.esfera({ r: 0.3, c: 'gris', en: [0, 0.3 + 2 * 0.9, -1.0], dentro: fi });
      c.compEtq = T.etiqueta('', { obj: c.compara, off: [0, 0, 1.2] });
      c.pintaFi = () => {
        c.celdas.forEach((par, f) => par.forEach(o => T.color(o, f === c.fila ? 'b' : 'a1')));
        const igual = c.filas[c.fila][0] === c.filas[c.fila][1];
        T.color(c.compara, igual ? 'c' : 'oro');
        c.compEtq.texto(igual ? 'Coinciden' : 'Aquí chocan');
      };

      // --- 7. Una torre-argumento que recibe respuestas ---
      const to = grupo('torre'); mesa(to);
      c.rival = persona(T, [-3.8, 0, -1.2], 'a3', to);
      c.bloquesT = [['Su dato: 2 de 30 se distraen', 0.35], ['Razón: distrae a casi todos', 1.05], ['Tesis: prohibir el celular en clase', 1.75]]
        .map(([t, y]) => T.caja({ t: [3.4, 0.6, 1.2], c: 'a1', en: [-0.4, y, -1.2], dentro: to, redondo: 0.12, etq: t, etqOff: [0, 0, 0.7] }));
      c.bola = T.esfera({ r: 0.25, c: 'oro', en: [3.8, 0.4, 1.8], dentro: to });
      c.respuestas = [
        { t: '«Es cierto que a veces distrae»', blanco: null, dice: 'Concede: le reconoce algo al otro. La torre sigue en pie.' },
        { t: '«Pero sirve para buscar información»', blanco: 1, dice: 'Refuta con una razón: la torre tiembla.' },
        { t: '«Lo dice porque es un amargado»', blanco: 'rival', dice: 'Ataca a la persona: la idea queda intacta.' },
        { t: '«Según tu encuesta, solo 2 de 30 se distraen»', blanco: 0, dice: 'Usa su propio dato: se cae todo lo que se apoyaba en él.' },
      ].map((r, k) => ({ ...r, o: T.caja({ t: [0.6, 0.4, 0.6], c: 'b', en: [3.0, 0.2, -1.6 + k * 1.0], dentro: to, etq: r.t, etqOff: [0, 0.45, 0.3] }) }));
      c.pintaTo = () => c.bloquesT.forEach((b, k) => T.anima(b, c.cae
        ? { en: [-0.4 + k * 1.1, 0.35, -1.2 + k * 0.7], rot: [0, k * 0.4, k ? 1.4 : 0], c: 'gris' }
        : { en: [-0.4, [0.35, 1.05, 1.75][k], -1.2], rot: [0, 0, c.tiembla && k ? 0.12 : 0], c: 'a1' }, 700, { resorte: !c.cae }));
      c.lanza = r => {
        const destino = r.blanco === 'rival' ? [-3.8, 1.3, -1.2] : r.blanco == null ? [1.6, 0.3, -1.2] : [1.3, [0.35, 1.05][r.blanco], -1.2];
        c.bola.position.set(3.4, 1.4, 0.4);
        T.anima(c.bola, { en: destino }, 650);
        if (r.blanco === 0) c.cae = true; else if (r.blanco === 1) c.tiembla = true;
        c.pintaTo(); T.dice(r.dice);
      };

      // --- 8. Dos pilares de razones: ¿cuál quedó sin contestar? ---
      const pi = grupo('pilares'); mesa(pi);
      T.caja({ t: [6.0, 0.25, 1.4], c: 'c', en: [0, 2.6, -1.2], dentro: pi, etq: 'A: la ciudad necesita un metro', etqOff: [0, 0.5, 0] });
      c.razA = [['acorta el viaje al trabajo', -2], ['da empleo mientras se construye', 2]].map(([t, x]) => T.cilindro({ r: 0.45, h: 2.4, c: 'c3', en: [x, 1.2, -1.2], dentro: pi, etq: t, etqOff: [0, -0.4, 0.8] }));
      c.respB = [['B: «Las estaciones quedan lejos: el viaje no se acorta»', 0], ['B: «Además, el metro es muy feo»', -1]]
        .map(([t, a], k) => { const casa = [-3.4 + k * 6.8, 0.25, 1.9]; return { t, a, casa, o: quieto(T.caja({ t: [0.9, 0.5, 0.9], c: 'a', en: casa, dentro: pi, etq: t, etqOff: [k ? -1.6 : 1.6, 0.6, 0.2] })) }; });
      c.enPie = T.etiqueta('', { obj: c.razA[1], off: [0, 1.6, 0.8], cls: 'grande' });
      c.pintaPi = () => {
        c.respB.forEach((r, k) => T.anima(r.o, { en: !c.usadas.has(k) ? r.casa : r.a >= 0 ? [-2, 2.1, -0.2] : [0, 0.25, 1.9] }, 600));
        const viaje = c.usadas.has(0);
        T.anima(c.razA[0], { c: viaje ? 'gris' : 'c3', esc: [1, viaje ? 0.85 : 1, 1] }, 500);
        T.brillo(c.razA[1], c.usadas.size === 2, 'oro');
        c.enPie.texto(c.usadas.size === 2 ? 'Esta razón sigue en pie' : '');
      };

      // --- 9. Una avenida: ¿más vías acaban el trancón? ---
      const av = grupo('via'); mesa(av);
      c.carriles = [0, 1, 2, 3].map(k => T.caja({ t: [10.2, 0.04, 0.9], c: 'n1', en: [0, 0.03, -1.6 + k * 1.0], dentro: av }));
      c.carros = [];
      for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) c.carros.push({ k, j, o: T.caja({ t: [0.9, 0.45, 0.55], c: ['a', 'b', 'c', 'd'][(k + j) % 4], en: [0, 0.25, -1.6 + k * 1.0], dentro: av, redondo: 0.3 }) });
      T.etiqueta('T1: más carriles para acabar el trancón', { obj: c.carriles[0], off: [-2.2, 0.3, -0.9] });
      T.etiqueta('T2: más vías atraen más carros', { obj: c.carriles[0], off: [2.4, 0.3, -0.9] });
      c.viaEtq = T.etiqueta('', { obj: c.carriles[3], off: [0, 0.4, 1.1], cls: 'grande' });
      // con más carriles llegan más carros: cada carril sigue igual de lleno
      T.cada(t => { if (av.visible) c.carros.forEach(r => { r.o.position.x = -5 + ((t * 0.3 + r.j * 1.66 + r.k * 0.7) % 10); }); });
      c.pintaAv = () => {
        c.carriles.forEach((l, k) => T.ver(l, k < c.n));
        c.carros.forEach(r => T.ver(r.o, r.k < c.n));
        c.viaEtq.texto(`${c.n} carriles, ${c.n * 6} carros: cada carril igual de lleno`);
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-comparar-1': {
        0: {
          invita: 'Los dos textos hablan de la plaza de mercado. Toca cada ficha para moverla: a T1, a T2 o al cruce, si está en los dos. Repártelas todas.',
          pon(T, c) {
            c.muestra('venn'); c.zona = [-1, -1, -1, -1]; c.pintaVe(); T.camara([0, 7.5, 7.5], [0, 0.3, -0.3], 700);
            c.fichas.forEach((f, k) => T.toca(f.o, () => { c.zona[k] = (c.zona[k] + 2) % 3; c.pintaVe(); }));
          },
          meta: { cumple: c => c.fichas.every((f, k) => c.zona[k] === f.ok), bien: 'El tema, la plaza, está en los dos; los horarios son de T1 y el recuerdo con la abuela, de T2. Mismo tema, distinto propósito.', resuelve(c) { c.zona = c.fichas.map(f => f.ok); c.pintaVe(); } },
        },
        4: {
          invita: 'Los tres textos hablan del agua. Toca cada pedestal para cambiar lo que crees que busca ese texto, hasta acertar con los tres.',
          pon(T, c) {
            c.muestra('tres'); c.elige = [-1, -1, -1]; c.pintaTr(); T.camara([0, 5.5, 9], [0, 1.2, 0], 700);
            c.textosA.forEach((x, k) => T.toca(x.ped, () => { c.elige[k] = (c.elige[k] + 1) % 4; c.pintaTr(); T.dice(c.queSeria[c.elige[k]]); }));
          },
          meta: { cumple: c => c.textosA.every((x, k) => c.elige[k] === x.ok), bien: 'Mismo tema, propósitos distintos: uno da una instrucción, otro bromea y otro informa con un dato.', resuelve(c) { c.elige = c.textosA.map(x => x.ok); c.pintaTr(); } },
        },
        6: {
          invita: 'Mueve el mando por las frases de T2 y mira cómo cambia el puente hacia T1. Detente en la que acepta la idea de T1 pero le pone un límite.',
          pon(T, c) {
            c.muestra('puente'); c.sel = 0; c.pintaPu(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Frase de T2', texto: v => `${v + 1} de 4`, mapa: v => -1.5 + v * 1.0, al: v => { c.sel = v; c.pintaPu(); } });
          },
          meta: { cumple: c => c.sel === 2, bien: 'Matizar no es contradecir: acepta la idea de T1 y le pone una condición, como una reja en el puente.', resuelve(c) { c.sel = 2; c.pintaPu(); } },
        },
        8: {
          invita: 'Toca cada frase de T2 para pegarla a la idea de T1 y mira dónde se pega. Busca la que no le agrega nada.',
          pon(T, c) {
            c.muestra('pegar'); c.puestas = new Set(); c.pintaPe(); c.pegEtq.texto(''); T.camara([0, 6, 9], [0, 1, 0], 700);
            c.pegas.forEach((p, k) => T.toca(p.o, () => { c.puestas.add(k); c.pintaPe(); c.pegEtq.texto(p.que); }));
          },
          meta: { cumple: c => c.puestas.size === 3, bien: 'El sobrino es un caso de la idea; acercarse a los papás es algo nuevo del mismo lado; la última solo repite T1. Ninguna contradice.', resuelve(c) { c.puestas = new Set([0, 1, 2]); c.pintaPe(); } },
        },
      },
      'icf-lc-comparar-2': {
        0: {
          invita: 'Tres personas opinan sobre el uniforme. Toca a cada una para moverla al anillo de su postura: a favor, con condición o en contra.',
          pon(T, c) {
            c.muestra('posturas'); c.post = [-1, -1, -1]; c.pintaMr(); T.camara([0, 8, 7.5], [0, 0.4, -0.2], 700);
            c.lados.forEach((p, k) => T.toca(p.o, () => { c.post[k] = (c.post[k] + 1) % 3; c.pintaMr(); }));
          },
          meta: { cumple: c => c.lados.every((p, k) => c.post[k] === p.ok), bien: 'Laura está a favor, Tomás en contra y Sara acepta con una condición: matiza. Cada postura trae su tesis y su razón.', resuelve(c) { c.post = c.lados.map(p => p.ok); c.pintaMr(); } },
        },
        2: {
          invita: 'Mueve el comparador por las filas de los dos textos: tema, hecho y propuesta. Detente donde de verdad chocan.',
          pon(T, c) {
            c.muestra('filas'); c.fila = 0; c.pintaFi(); T.camara([0, 5, 9], [0, 1.3, 0], 700);
            T.arrastra(c.compara, { eje: 'y', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Fila', texto: v => ['tema', 'hecho', 'propuesta'][v], mapa: v => 0.3 + (2 - v) * 0.9, al: v => { c.fila = v; c.pintaFi(); } });
          },
          meta: { cumple: c => c.fila === 2, bien: 'Los dos reconocen el ruido; chocan en lo que proponen: cerrar o poner horario. Se compara tesis contra tesis, no tema contra tema.', resuelve(c) { c.fila = 2; c.pintaFi(); } },
        },
        4: {
          invita: 'Toca las respuestas de la derecha para lanzarlas contra la torre de este argumento. Busca la que la tumba entera.',
          pon(T, c) {
            c.muestra('torre'); c.cae = false; c.tiembla = false; c.pintaTo(); T.camara([0, 5.5, 9.5], [0, 1, -0.4], 700);
            c.respuestas.forEach(r => T.toca(r.o, () => c.lanza(r)));
          },
          meta: { cumple: c => c.cae, bien: 'Conceder reconoce, refutar responde y atacar a la persona no toca la idea. Usar el propio dato del otro suele ser lo más fuerte.', resuelve(c) { c.cae = true; c.pintaTo(); } },
        },
        6: {
          invita: 'A dio dos razones. Toca las respuestas de B para llevarlas a la razón que contestan y mira qué pilar queda sin respuesta.',
          pon(T, c) {
            c.muestra('pilares'); c.usadas = new Set(); c.pintaPi(); T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
            c.respB.forEach((r, k) => T.toca(r.o, () => { c.usadas.add(k); c.pintaPi(); if (r.a < 0) T.dice('Esta no contesta ninguna de las dos razones.'); }));
          },
          meta: { cumple: c => c.usadas.size === 2, bien: 'B contestó la del viaje; la del empleo sigue en pie. No prueba que A tenga razón en todo, pero señala lo que le faltó a B.', resuelve(c) { c.usadas = new Set([0, 1]); c.pintaPi(); } },
        },
        8: {
          invita: 'T1 propone más carriles contra el trancón. Sube el mando de los carriles hasta 4 y mira qué pasa con los carros, como diría T2.',
          pon(T, c) {
            c.muestra('via'); c.n = 2; c.pintaAv(); T.camara([0, 7, 8], [0, 0.2, -0.4], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.6, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 2, a: 4, paso: 1, valor: 2, nombre: 'Carriles', texto: v => `${v}`, mapa: v => -4.6 + (v - 2) * 1.2, al: v => { c.n = v; c.pintaAv(); } });
          },
          meta: { cumple: c => c.n === 4, bien: 'Con más vías llegan más carros y el trancón vuelve: así le respondería T2 a T1. Se aplica la idea de uno a la propuesta del otro.', resuelve(c) { c.n = 4; c.pintaAv(); } },
        },
      },
    },
  };
})();
