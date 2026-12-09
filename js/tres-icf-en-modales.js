// Maqueta 3D del mundo «Advice, Rules and If» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes sobre la
// mesa, uno por idea: una balanza de regla y consejo, un grupo de personas (has to / have to), una torre que mide cuánto obliga
// una oración, un interruptor con su lámpara (if… will…), un medidor de seguridad (won't, might, will), una fila de fichas que
// caen en cadena, la cinta de la fábrica de chocolate, tarjetas que pasan al frente (pasiva) y una línea del tiempo (was, is,
// will be). Cada acto muestra uno solo.
TRES.escenas['icf-en-modales'] = {
  titulo: 'Reglas, consejos e if en 3D: toca las piezas, arrastra las fichas y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    // Etiqueta pegada a un punto de un grupo: se esconde sola cuando el grupo no se ve.
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const mesa = (g, d = 5.6) => T.caja({ t: [10.4, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (en, col, g) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.26, r2: 0.36, h: 1, c: col, en: [0, 0.5, 0], dentro: p });
      T.esfera({ r: 0.26, c: col + '1', en: [0, 1.3, 0], dentro: p });
      return p;
    };
    const nuevo = nombre => { const g = T.grupo(); mesa(g); c.grupos[nombre] = g; return g; };

    // --- balanza: la regla pesa más que el consejo ---
    const bal = nuevo('bal');
    T.cilindro({ r: 0.5, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
    T.cilindro({ r: 0.1, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.6, 0.14, 0.3], c: 'blanco', en: [0, 2.1, 0], dentro: bal, redondo: 0.4 });
    c.platos = [-1, 1].map(s => T.cilindro({ r: 0.85, h: 0.1, c: 'gris', en: [s * 2.6, 1.4, 0], dentro: bal }));
    c.pesas = [
      T.caja({ t: [1.1, 1.1, 1.1], c: 'a', en: [-3.6, 0.55, 2], dentro: bal, redondo: 0.2 }),
      T.caja({ t: [0.7, 0.55, 0.7], c: 'c', en: [3.6, 0.28, 2], dentro: bal, redondo: 0.2 }),
    ];
    T.etiqueta('rule · have to', { obj: c.pesas[0], off: [0, 0.95, 0] });
    T.etiqueta('advice · should', { obj: c.pesas[1], off: [0, 0.7, 0] });
    c.balLee = rotulo('', bal, [0, 3.6, 0], 'grande');
    c.colgada = [false, false];
    c.pesas.forEach((p, k) => T.toca(p, () => { c.colgada[k] = !c.colgada[k]; pintaBal(true); }));
    function pintaBal(suave) {
      const peso = (c.colgada[0] ? 2 : 0) - (c.colgada[1] ? 1 : 0), ang = Math.max(-0.3, Math.min(0.3, peso * 0.12));
      c.brazo.rotation.z = ang;
      const ms = suave ? 500 : 0;
      c.platos.forEach((p, k) => { const s = k ? 1 : -1; T.anima(p, { en: [s * 2.6 * Math.cos(ang), 1.4 + s * 2.6 * Math.sin(ang), 0] }, ms); });
      c.pesas.forEach((p, k) => {
        const s = k ? 1 : -1, alto = k ? 0.28 : 0.55;
        const en = c.colgada[k] ? [s * 2.6 * Math.cos(ang), 1.45 + s * 2.6 * Math.sin(ang) + alto, 0] : [s * 3.6, alto, 2];
        T.anima(p, { en }, ms, { resorte: true });
      });
      c.balLee.texto(c.colgada[0] && c.colgada[1] ? 'La regla pesa más' : c.colgada[0] ? 'Solo la regla' : c.colgada[1] ? 'Solo el consejo' : 'Cuelga las pesas');
    }

    // --- personas: una sola persona (has to) o varias (have to) ---
    const gen = nuevo('gen');
    T.caja({ t: [7, 0.2, 1.8], c: 'gris', en: [0, 0.1, -0.6], dentro: gen });
    c.figs = [-2.25, -0.75, 0.75, 2.25].map((x, k) => persona([x, 0.2, -0.6], ['a', 'b', 'c', 'd'][k], gen));
    T.caja({ t: [6, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2], dentro: gen });
    c.cuenta = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2], dentro: gen });
    c.genLee = rotulo('', gen, [0, 3.3, -0.6], 'grande');
    c.genNota = rotulo('', gen, [0, 1, 2.6]);
    c.n = 3;
    function pintaGen() {
      c.figs.forEach((f, k) => T.ver(f, k < c.n));
      c.genLee.texto(c.n === 1 ? 'She has to study.' : 'They have to study.');
      c.genNota.texto(c.n === 1 ? 'una sola persona' : `${c.n} personas`);
    }

    // --- torre: de lo prohibido (arriba) a lo obligatorio (abajo) ---
    const esc = nuevo('esc');
    c.niveles = [
      ['mustn\'t', 'n', 'You mustn\'t run near the pool.', 'prohibido'],
      ['don\'t have to', 'c', 'You don\'t have to bring a towel.', 'no hace falta'],
      ['should', 'b', 'You should drink water.', 'conviene'],
      ['have to', 'a', 'You have to show your card.', 'obligatorio'],
    ];
    c.peldanos = c.niveles.map(([pal, col], k) => {
      const p = T.caja({ t: [2.4, 0.8, 1.4], c: col, en: [-2.2, 3.45 - k * 0.95, 0], dentro: esc, redondo: 0.15 });
      T.etiqueta(pal, { obj: p, off: [-1.9, 0, 0], cls: 'eje' });
      return p;
    });
    T.cilindro({ r: 0.06, h: 3.8, c: 'gris', en: [-0.6, 1.95, 0], dentro: esc });
    c.ficha = T.esfera({ r: 0.32, c: 'd', en: [-0.6, 3.45, 0], dentro: esc, brillo: true });
    c.escLee = rotulo('', esc, [2.6, 2.6, 0], 'grande');
    c.escNota = rotulo('', esc, [2.6, 1.6, 0]);
    c.v = 0;
    function pintaEsc() {
      const [, , frase, fuerza] = c.niveles[c.v];
      c.ficha.position.y = 3.45 - c.v * 0.95;
      c.peldanos.forEach((p, k) => T.brillo(p, k === c.v));
      c.escLee.texto(frase); c.escNota.texto(fuerza);
    }

    // --- interruptor y lámpara: la condición trae el resultado ---
    const luz = nuevo('luz');
    T.caja({ t: [1.2, 1.4, 0.4], c: 'gris', en: [-3, 0.7, 0], dentro: luz });
    c.palanca = T.caja({ t: [0.22, 0.7, 0.22], c: 'c', en: [-3, 0.9, 0.25], dentro: luz, redondo: 0.4 });
    T.tubo([[-2.4, 0.15, 0], [0, 0.15, 0.6], [2.6, 0.15, 0]], { r: 0.05, c: 'gris', dentro: luz });
    T.cilindro({ r: 0.5, h: 0.15, c: 'gris', en: [3, 0.08, 0], dentro: luz });
    T.cilindro({ r: 0.07, h: 2, c: 'gris', en: [3, 1.1, 0], dentro: luz });
    c.foco = T.esfera({ r: 0.5, c: 'oro', en: [3, 2.4, 0], opac: 0.9, dentro: luz });
    c.condicion = rotulo('If you press the switch,', luz, [-3, 2.3, 0], 'grande');
    c.resultado = rotulo('the lamp will turn on.', luz, [3, 3.4, 0], 'grande');
    rotulo('condición', luz, [-3, -0.35, 1]); rotulo('resultado', luz, [3, -0.35, 1]);
    c.on = false;
    T.toca(c.palanca, () => { c.on = !c.on; T.anima(c.palanca, { rot: [c.on ? -0.6 : 0, 0, 0] }, 260); pintaLuz(); T.dice(c.on ? 'Pasó la condición: llega el resultado.' : 'Sin condición, no hay resultado.'); });
    function pintaLuz() { T.brillo(c.foco, c.on, 'oro'); T.brillo(c.palanca, c.on, 'c'); }

    // --- medidor: qué tan seguro es algo ---
    const med = nuevo('med');
    c.zonas = [['won\'t', 'n'], ['might', 'b'], ['will', 'a']];
    c.zonas.forEach(([pal, col], k) => {
      const a = Math.PI * (0.83 - k * 0.33);
      const z = T.caja({ t: [1.3, 0.5, 0.3], c: col, en: [Math.cos(a) * 2.4, 0.6 + Math.sin(a) * 2.4, -0.5], rot: [0, 0, a - Math.PI / 2], dentro: med });
      T.etiqueta(pal, { obj: z, off: [0, 0.6, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 0.6, -0.3], dentro: med });
    T.caja({ t: [0.12, 2, 0.12], c: 'blanco', en: [0, 1, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    c.medLee = rotulo('It ___ rain: the sky is a little grey.', med, [0, 3.9, -0.5], 'grande');
    T.caja({ t: [5, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2], dentro: med });
    c.botonMed = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2], dentro: med });
    c.seguro = 2;
    function pintaMed() { c.aguja.rotation.z = (1 - c.seguro) * Math.PI * 0.33; c.medLee.texto(`It ${c.zonas[c.seguro][0]} rain: the sky is a little grey.`); }

    // --- fichas en cadena: el resultado de una es la condición de la siguiente ---
    const dom = nuevo('dom');
    c.frases = ['If I go to bed late, I will get up late.', 'If I get up late, I will miss the bus.', 'If I miss the bus, I will walk.', 'If I walk, I will arrive late.'];
    c.fichas = c.frases.map((f, k) => {
      const p = T.grupo({ en: [-3.6 + k * 2.4, 0, 0], dentro: dom });
      T.caja({ t: [0.35, 2.2, 1.5], c: ['a', 'b', 'c', 'd'][k], en: [0, 1.1, 0], dentro: p, redondo: 0.1 });
      T.etiqueta(f, { obj: p, off: [0, k % 2 ? 2.9 : 2.5, 0] });
      return p;
    });
    c.cayo = false;
    T.toca(c.fichas[0], () => {
      if (c.cayo) { c.cayo = false; pintaDom(); return; }
      c.cayo = true;
      c.fichas.reduce((pr, f, k) => pr.then(() => { if (k) T.dice(c.frases[k]); return T.anima(f, { rot: [0, 0, -1.15] }, 420); }), Promise.resolve());
    });
    function pintaDom() { c.fichas.forEach(f => { f.rotation.z = c.cayo ? -1.15 : 0; }); }

    // --- cinta de la fábrica: lo que le hacen al chocolate ---
    const fab = nuevo('fab');
    T.caja({ t: [10, 0.35, 1.6], c: 'gris', en: [0, 0.5, 0], dentro: fab, redondo: 0.3 });
    c.estaciones = [
      ['oven', 'The beans are roasted.'], ['mill', 'The beans are ground.'], ['mixer', 'Milk and sugar are added.'],
      ['mould', 'The paste is poured into moulds.'], ['box', 'The bars are wrapped.'],
    ];
    c.estaciones.forEach(([nom], k) => {
      const x = -4 + k * 2, arco = T.grupo({ en: [x, 0.7, 0], dentro: fab });
      [-0.85, 0.85].forEach(z => T.caja({ t: [0.18, 1.5, 0.18], c: 'a3', en: [0, 0.75, z], dentro: arco }));
      T.caja({ t: [0.3, 0.2, 1.9], c: 'a3', en: [0, 1.5, 0], dentro: arco });
      T.etiqueta(nom, { obj: arco, off: [0, 1.95, 0], cls: 'eje' });
    });
    c.prod = T.grupo({ en: [-4, 0.7, 0], dentro: fab });
    c.formas = [
      T.grupo({ dentro: c.prod }),
      T.cilindro({ r: 0.5, h: 0.2, c: 'n1', en: [0, 0.1, 0], dentro: c.prod }),
      T.cilindro({ r: 0.55, h: 0.3, c: 'n1', en: [0, 0.15, 0], dentro: c.prod }),
      T.caja({ t: [0.9, 0.25, 0.5], c: 'n1', en: [0, 0.13, 0], dentro: c.prod }),
      T.caja({ t: [1, 0.35, 0.6], c: 'd', en: [0, 0.18, 0], dentro: c.prod }),
    ];
    [[-0.2, 0, 0.1], [0.15, 0, -0.1], [0.05, 0, 0.25], [0.2, 0, 0.15]].forEach(p => T.esfera({ r: 0.14, c: 'n1', en: [p[0], 0.14, p[2]], dentro: c.formas[0] }));
    c.fabLee = rotulo('', fab, [0, 3.2, 0], 'grande');
    T.caja({ t: [8.4, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2.2], dentro: fab });
    c.botonFab = T.esfera({ r: 0.3, c: 'd', en: [-4, 0.35, 2.2], dentro: fab });
    c.est = 0;
    function pintaFab() { c.prod.position.x = -4 + c.est * 2; c.formas.forEach((f, k) => T.ver(f, k === c.est)); c.fabLee.texto(c.estaciones[c.est][1]); }

    // --- tarjetas: lo que recibe la acción pasa al frente ---
    const fre = nuevo('fre');
    c.cocinero = persona([-3, 0.2, -1.4], 'a', fre);
    c.pan = T.cilindro({ r: 0.5, r2: 0.6, h: 0.5, c: 'oro', en: [3, 0.45, -1.4], dentro: fre });
    c.tarjetas = ['a', 'c', 'b'].map((col, k) => T.caja({ t: [2.4, 0.9, 0.25], c: col, en: [-3 + k * 3, 1, 1], dentro: fre, redondo: 0.2 }));
    c.tarjEtq = c.tarjetas.map(t => T.etiqueta('', { obj: t, off: [0, 0, 0.2], cls: 'grande' }));
    c.freLee = rotulo('', fre, [0, 3.4, 0], 'grande');
    c.pasiva = false;
    T.toca(c.tarjetas[2], () => { c.pasiva = !c.pasiva; pintaFre(true); T.dice(c.pasiva ? 'Al frente, lo que recibe la acción.' : 'Al frente, quien hace la acción.'); });
    function pintaFre(suave) {
      const orden = c.pasiva ? [3, 0, -3] : [-3, 0, 3];
      c.tarjetas.forEach((t, k) => T.anima(t, { en: [orden[k], 1, 1] }, suave ? 600 : 0, { resorte: true }));
      c.tarjEtq[0].texto(c.pasiva ? 'by the cook' : 'The cook');
      c.tarjEtq[1].texto(c.pasiva ? 'is baked' : 'bakes');
      c.tarjEtq[2].texto(c.pasiva ? 'The bread' : 'the bread');
      c.freLee.texto(c.pasiva ? 'The bread is baked by the cook.' : 'The cook bakes the bread.');
    }

    // --- línea del tiempo: was, is, will be ---
    const tie = nuevo('tie');
    T.caja({ t: [8, 0.1, 0.25], c: 'gris', en: [0, 0.1, 1.6], dentro: tie });
    ['yesterday', 'now', 'tomorrow'].forEach((p, k) => T.etiqueta(p, { obj: T.caja({ t: [0.12, 0.5, 0.12], c: 'gris', en: [-3 + k * 3, 0.3, 1.6], dentro: tie }), off: [0, -0.6, 0.4], cls: 'eje' }));
    c.marca = T.cono({ r: 0.3, h: 0.6, c: 'd', en: [0, 0.6, 1.6], rot: [Math.PI, 0, 0], dentro: tie });
    c.ventanas = [-2, 0, 2].map(x => T.caja({ t: [1.4, 1.6, 0.15], c: 'b1', en: [x, 1.2, -1], dentro: tie, opac: 0.85 }));
    T.caja({ t: [6, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2.6], dentro: tie });
    c.botonTie = T.esfera({ r: 0.28, c: 'c', en: [0, 0.32, 2.6], dentro: tie });
    c.tieLee = rotulo('', tie, [0, 3.2, -1], 'grande');
    c.t = 1; c.cosas = 1;
    function pintaTie() {
      c.marca.position.x = -3 + c.t * 3;
      c.ventanas.forEach((v, k) => T.ver(v, k < c.cosas));
      const uno = c.cosas === 1, be = [uno ? 'was' : 'were', uno ? 'is' : 'are', 'will be'][c.t];
      c.tieLee.texto(`${uno ? 'The window' : 'The windows'} ${be} cleaned.`);
    }

    c.pinta = () => { pintaBal(); pintaGen(); pintaEsc(); pintaLuz(); pintaMed(); pintaDom(); pintaFab(); pintaFre(); pintaTie(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-modales-1': {
      6: {
        invita: 'Una regla y un consejo no pesan lo mismo. Toca cada pesa para colgarla en la balanza y mira hacia dónde se inclina.',
        pon(T, c) { c.muestra('bal'); c.colgada = [false, false]; c.pinta(); T.camara([0, 6.5, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.colgada[0] && c.colgada[1], bien: 'La regla pesa más: se tiene que cumplir. El consejo pesa menos: se puede seguir o no.', resuelve(c) { c.colgada = [true, true]; c.pinta(); } },
      },
      8: {
        invita: 'Arrastra la bolita de abajo para cambiar cuántas personas hay y lee la oración de arriba. Busca cuándo «have» cambia de forma.',
        pon(T, c) {
          c.muestra('gen'); c.n = 3; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700);
          T.arrastra(c.cuenta, { eje: 'x', de: 1, a: 4, paso: 1, valor: 3, nombre: 'Personas', texto: v => `${v}`, mapa: v => -3 + v * 1.2, al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 1, bien: 'Con una sola persona (he, she, it) se dice has to; con varias, have to. El verbo que sigue no cambia: study.', resuelve(c) { c.n = 1; c.pinta(); } },
      },
      15: {
        invita: 'Esta torre mide cuánto obliga una oración. Mueve la ficha de peldaño en peldaño, lee cada letrero y déjala donde ya no hay nada que escoger.',
        pon(T, c) {
          c.muestra('esc'); c.v = 0; c.pinta(); T.camara([0.5, 5.5, 9], [0, 1.9, 0], 700);
          T.arrastra(c.ficha, { eje: 'y', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Peldaño', texto: v => c.niveles[v][0], mapa: v => 3.45 - v * 0.95, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === 3, bien: 'Abajo, have to: es obligatorio. Arriba, mustn\'t prohíbe; en medio, don\'t have to deja escoger y should aconseja.', resuelve(c) { c.v = 3; c.pinta(); } },
      },
    },
    'icf-en-modales-2': {
      8: {
        invita: 'Aquí hay una oración partida en dos. Toca el interruptor de la izquierda y mira qué mitad se cumple al otro lado.',
        pon(T, c) { c.muestra('luz'); c.on = false; c.pinta(); T.camara([0, 6, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.on, bien: 'La mitad con if es la condición, lo que pasa primero; la mitad con will es el resultado que esa condición trae.', resuelve(c) { c.on = true; c.pinta(); } },
      },
      12: {
        invita: 'Lee la pista del cartel. Arrastra la bolita para mover la aguja hasta la palabra que dice qué tan seguro es que llueva.',
        pon(T, c) {
          c.muestra('med'); c.seguro = 2; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.botonMed, { eje: 'x', de: 0, a: 2, paso: 1, valor: 2, nombre: 'Seguridad', texto: v => c.zonas[v][0], mapa: v => -2 + v * 2, al: v => { c.seguro = v; c.pinta(); } });
        },
        meta: { cumple: c => c.seguro === 1, bien: 'Un cielo un poco gris no lo asegura: might, quizá. Will es seguro que sí y won\'t, seguro que no.', resuelve(c) { c.seguro = 1; c.pinta(); } },
      },
      23: {
        invita: 'Cada ficha es una oración con if. Toca la primera y mira cómo cada una tumba a la siguiente. ¿Qué tienen en común dos fichas vecinas?',
        pon(T, c) { c.muestra('dom'); c.cayo = false; c.pinta(); T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.cayo, bien: 'El resultado de una oración es la condición de la siguiente: get up late, miss the bus, walk. Así se arma una cadena.', resuelve(c) { c.cayo = true; c.pinta(); } },
      },
    },
    'icf-en-modales-3': {
      3: {
        invita: 'Esta es la cinta de la fábrica. Arrastra el chocolate de estación en estación hasta la caja final y lee lo que le hacen en cada una.',
        pon(T, c) {
          c.muestra('fab'); c.est = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700);
          T.arrastra(c.botonFab, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Estación', texto: v => c.estaciones[v][0], mapa: v => -4 + v * 2, al: v => { c.est = v; c.pinta(); } });
        },
        meta: { cumple: c => c.est === 4, bien: 'En cada estación le hacen algo al chocolate: is roasted, is ground, is poured, is wrapped. El chocolate no hace nada: recibe la acción.', resuelve(c) { c.est = 4; c.pinta(); } },
      },
      12: {
        invita: 'Arriba dice quién hace la acción. Toca la tarjeta «the bread» y mira qué le pasa al resto de la oración cuando ella pasa al frente.',
        pon(T, c) { c.muestra('fre'); c.pasiva = false; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.pasiva, bien: 'Al frente quedó lo que recibe la acción: The bread is baked by the cook. El verbo pasó a is + participio y quien actúa va con by.', resuelve(c) { c.pasiva = true; c.pinta(); } },
      },
      28: {
        invita: 'Mueve la marca por la línea del tiempo y cambia cuántas ventanas hay. Busca la oración de varias ventanas que se limpiaron ayer.',
        pon(T, c) {
          c.muestra('tie'); c.t = 1; c.cosas = 1; c.pinta(); T.camara([0, 6, 9], [0, 1, 0], 700);
          T.arrastra(c.marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Cuándo', texto: v => ['yesterday', 'now', 'tomorrow'][v], mapa: v => -3 + v * 3, al: v => { c.t = v; c.pinta(); } });
          T.arrastra(c.botonTie, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Ventanas', texto: v => `${v}`, mapa: v => -3 + v * 1.5, al: v => { c.cosas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t === 0 && c.cosas >= 2, bien: 'Ayer y varias: were cleaned. Una sola, was; hoy, is o are; mañana, will be, con una o con varias. El participio no cambia.', resuelve(c) { c.t = 0; c.cosas = 2; c.pinta(); } },
      },
    },
  },
};
