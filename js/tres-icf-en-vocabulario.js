// Maqueta 3D del mundo «Vocabulario en contexto» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Fichas de palabras
// que se llevan, se encajan y se pegan sobre escenas pequeñas que muestran el sentido: un vaso y una ventana (glass), un
// muchacho bajo la lluvia (la palabra que encaja), una lupa que busca llaves (look for, look after), una fábrica de palabras
// (-ful, -ly), una persona frente a una película (bored, boring) y dos ideas unidas por un puente (however, therefore…).
TRES.escenas['icf-en-vocabulario'] = {
  titulo: 'Palabras en contexto en 3D: lleva, encaja y pega fichas de palabras y mira cómo cambia el sentido',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { vistos: {}, hueco: '', part: '', partes: {}, fam: 0, fin: ['ing', 'ed'], con: 0 };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (g, en, col) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.1, c: col, en: [0, 0.55, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.4, 0], dentro: p });
      return p;
    };

    // --- glass: un vaso de leche y una ventana ---
    const vaso = c.vaso = T.grupo(); mesa(vaso);
    T.caja({ t: [2.2, 0.1, 1.4], c: 'gris', en: [-3, 1, -0.6], dentro: vaso });
    T.cilindro({ r: 0.08, h: 1, c: 'gris', en: [-3, 0.5, -0.6], dentro: vaso });
    T.cilindro({ r: 0.32, r2: 0.26, h: 0.8, c: 'b1', en: [-3, 1.45, -0.6], opac: 0.45, dentro: vaso });
    T.cilindro({ r: 0.27, r2: 0.24, h: 0.55, c: 'blanco', en: [-3, 1.35, -0.6], dentro: vaso });
    T.etiqueta('milk', { obj: vaso, off: [-3, 2.3, -0.6], cls: 'num' });
    const marco = T.grupo({ en: [3, 2, -1.8], dentro: vaso });
    T.caja({ t: [2.4, 2, 0.12], c: 'gris', dentro: marco });
    T.caja({ t: [2.1, 1.7, 0.06], c: 'b1', en: [0, 0, 0.06], opac: 0.5, dentro: marco });
    T.etiqueta('window', { obj: marco, off: [0, 1.35, 0], cls: 'num' });
    c.glass = T.caja({ t: [1.5, 0.45, 0.7], c: 'a', en: [0, 0.4, 1.6], redondo: 0.3, dentro: vaso });
    T.etiqueta('glass', { obj: c.glass, off: [0, 0.5, 0] });
    c.glassEtq = T.etiqueta('', { obj: vaso, off: [0, 3.6, 0], cls: 'grande' });

    // --- la lluvia: un muchacho y la oración con un hueco ---
    const lluvia = c.lluvia = T.grupo(); mesa(lluvia);
    c.mucho = persona(lluvia, [-2.2, 0, -0.6], 'a');
    T.esfera({ r: 0.6, c: 'gris', esc: [1.6, 0.7, 1], en: [-2.2, 3.6, -0.6], dentro: lluvia });
    T.particulas(20, { r: 0.04, c: 'b', dentro: lluvia, mueve: (p, t, k) => p.set(-3 + (k % 5) * 0.4, 3.3 - ((t * 1.8 + k * 0.29) % 3.2), -1 + Math.floor(k / 5) * 0.25) });
    c.paraguas = T.grupo({ en: [-2.2, 2.3, -0.6], dentro: lluvia });
    T.cono({ r: 0.9, h: 0.4, c: 'c', dentro: c.paraguas }); T.cilindro({ r: 0.03, h: 0.8, c: 'gris', en: [0, -0.4, 0], dentro: c.paraguas });
    c.gafas = T.caja({ t: [0.5, 0.1, 0.06], c: 'n', en: [-2.2, 1.45, -0.28], dentro: lluvia });
    c.oracion = T.etiqueta('', { obj: lluvia, off: [0.6, 3.4, 0], cls: 'grande' });

    // --- look + partícula: un muchacho, unas llaves escondidas, una lupa y una matica ---
    const look = c.look = T.grupo(); mesa(look);
    persona(look, [-3, 0, 0], 'c');
    c.lupa = T.grupo({ en: [-2, 1.4, 0.4], dentro: look });
    T.toro({ r: 0.3, grosor: 0.05, c: 'gris', dentro: c.lupa }); T.cilindro({ r: 0.04, h: 0.5, c: 'gris', en: [0.2, -0.4, 0], rot: [0, 0, 0.5], dentro: c.lupa });
    c.llaves = T.toro({ r: 0.16, grosor: 0.04, c: 'oro', en: [1.8, 0.1, 1], rot: [Math.PI / 2, 0, 0], dentro: look });
    c.mata = T.grupo({ en: [2.8, 0, -1.2], dentro: look });
    T.cilindro({ r: 0.35, r2: 0.25, h: 0.5, c: 'n1', en: [0, 0.25, 0], dentro: c.mata });
    T.esfera({ r: 0.45, c: 'd', en: [0, 0.85, 0], dentro: c.mata });
    c.verbo = T.caja({ t: [1.2, 0.45, 0.7], c: 'a', en: [-0.6, 0.4, 2], redondo: 0.3, dentro: look });
    T.etiqueta('look', { obj: c.verbo, off: [0, 0.5, 0] });
    c.lookEtq = T.etiqueta('', { obj: look, off: [0, 3.4, 0], cls: 'grande' });

    // --- fábrica de palabras: beauty → beautiful → beautifully ---
    const fab = c.fab = T.grupo(); mesa(fab);
    T.caja({ t: [6, 0.2, 1.2], c: 'gris', en: [0, 0.1, 0], dentro: fab });   // la banda
    c.raiz = T.caja({ t: [1.8, 0.5, 0.8], c: 'a', en: [-1.6, 0.45, 0], redondo: 0.3, dentro: fab });
    c.raizEtq = T.etiqueta('', { obj: c.raiz, off: [0, 0.55, 0] });
    c.sufijos = ['-ful', '-ly'].map((s, k) => { const b = T.caja({ t: [1, 0.45, 0.7], c: k ? 'd' : 'c', en: [1.6 + k * 1.5, 0.45, 1.8], redondo: 0.3, dentro: fab }); T.etiqueta(s, { obj: b, off: [0, 0.5, 0] }); return b; });
    c.famEtq = T.etiqueta('', { obj: fab, off: [0, 2.6, 0], cls: 'grande' });

    // --- bored o boring: una persona frente a una pantalla ---
    const cine = c.cine = T.grupo(); mesa(cine);
    c.espect = persona(cine, [-2.6, 0, 0.6], 'b');
    T.caja({ t: [3.4, 2, 0.15], c: 'n1', en: [2.2, 1.6, -1.6], dentro: cine });
    T.caja({ t: [3.1, 1.7, 0.05], c: 'gris', en: [2.2, 1.6, -1.5], brillo: 'gris', dentro: cine });
    c.tarj = [[-2.6, 0.3, 1.9, 'I am bor'], [2.2, 0.3, 0, 'The film is bor']].map(([x, y, z]) => T.caja({ t: [2.6, 0.45, 0.7], c: 'a', en: [x, y + 0.1, z], redondo: 0.3, dentro: cine }));
    c.tarjEtq = c.tarj.map(b => T.etiqueta('', { obj: b, off: [0, 0.5, 0] }));
    c.cineEtq = T.etiqueta('', { obj: cine, off: [0, 3.5, 0], cls: 'grande' });

    // --- dos ideas y un puente: el conector ---
    const pte = c.pte = T.grupo(); mesa(pte);
    c.islas = [-3, 3].map(x => T.cilindro({ r: 1.3, h: 0.5, c: x < 0 ? 'a3' : 'c3', en: [x, 0.25, 0], dentro: pte }));
    T.esfera({ r: 0.6, c: 'gris', esc: [1.5, 0.7, 1], en: [-3, 2.4, 0], dentro: pte });   // la lluvia de la primera idea
    T.particulas(12, { r: 0.04, c: 'b', dentro: pte, mueve: (p, t, k) => p.set(-3.6 + (k % 4) * 0.4, 2.1 - ((t * 1.6 + k * 0.4) % 1.6), -0.3 + Math.floor(k / 4) * 0.3) });
    T.caja({ t: [1.6, 0.05, 1], c: 'd', en: [3, 0.53, 0], dentro: pte });   // la cancha
    c.balon = T.esfera({ r: 0.15, c: 'blanco', en: [3, 0.7, 0], dentro: pte });
    c.puente = T.caja({ t: [3.4, 0.25, 1], c: 'gris', en: [0, 0.6, 0], redondo: 0.2, dentro: pte });
    c.flecha = T.cono({ r: 0.25, h: 0.6, c: 'oro', en: [0, 1.2, 0], rot: [0, 0, -Math.PI / 2], dentro: pte });
    c.conEtq = T.etiqueta('', { obj: c.puente, off: [0, 0.6, 0] });
    c.pteEtq = T.etiqueta('', { obj: pte, off: [0, 3.4, 0], cls: 'grande' });

    function pinta() {
      // lluvia
      T.ver(c.paraguas, c.hueco === 'umbrella'); T.ver(c.gafas, c.hueco === 'sunglasses');
      c.oracion.texto(`It was raining, so I took my ${c.hueco && c.hueco !== 'sing' ? c.hueco : '___'}.`);
      // fábrica
      const F = [['beauty', 'sustantivo: la cosa'], ['beautiful', 'adjetivo: cómo es'], ['beautifully', 'adverbio: cómo se hace']][c.fam];
      c.raizEtq.texto(F[0]); c.famEtq.texto(`${F[0]} · ${F[1]}`);
      c.sufijos.forEach((b, k) => T.ver(b, k >= c.fam));
      // cine
      c.tarjEtq[0].texto(`I am bor${c.fin[0]}`); c.tarjEtq[1].texto(`The film is bor${c.fin[1]}`);
      c.tarj.forEach((b, k) => T.color(b, (k === 0) === (c.fin[k] === 'ed') ? 'ok' : 'a'));
      // puente
      const C = [['___', 'gris'], ['However', 'bad'], ['Moreover', 'c'], ['Therefore', 'ok']][c.con];
      c.conEtq.texto(C[0]); T.color(c.puente, C[1]);
      c.flecha.rotation.z = c.con === 1 ? Math.PI / 2 : -Math.PI / 2;
      c.pteEtq.texto(`It rained all day. ${C[0]}, the game was cancelled.`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['vaso', 'lluvia', 'look', 'fab', 'cine', 'pte'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-vocabulario-1': {
      0: {
        invita: 'Lleva la ficha «glass» con el mando: junto a la leche y junto a la ventana. Mira qué quiere decir en cada lugar.',
        pon(T, c) {
          c.muestra('vaso'); c.vistos = {}; c.glass.position.x = 0; c.glassEtq.texto('glass = ?'); T.camara([0, 5.5, 8], [0, 1.2, 0], 700);
          const pg = T.esfera({ r: 0.2, c: 'a1', en: [0, 0.2, 2.6] });
          T.arrastra(pg, { eje: 'x', de: -1, a: 1, paso: 1, valor: 0, nombre: 'Ficha glass', texto: v => ['junto a la leche', 'en el medio', 'junto a la ventana'][v + 1], mapa: v => v * 2.6, al: v => {
            c.glass.position.x = v * 2.6;
            if (v === -1) { c.vistos.vaso = true; c.glassEtq.texto('A glass of milk: un vaso.'); }
            else if (v === 1) { c.vistos.vidrio = true; c.glassEtq.texto('The window is made of glass: vidrio.'); }
            else c.glassEtq.texto('glass = ?');
          } });
        },
        meta: { cumple: c => !!(c.vistos.vaso && c.vistos.vidrio), bien: 'La misma palabra, dos sentidos: con la leche es un vaso y en la ventana es vidrio. Las palabras de alrededor escogen el sentido.', resuelve(c) { c.vistos = { vaso: true, vidrio: true }; } },
      },
      2: {
        invita: 'Está lloviendo. Toca una de las tres fichas para meterla en el hueco y mira qué le pasa al muchacho. ¿Cuál encaja antes y después?',
        pon(T, c) {
          c.muestra('lluvia'); c.hueco = ''; c.pinta(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          [['umbrella', 'c', 0.4], ['sunglasses', 'b', 2.2], ['sing', 'd', 4]].forEach(([w, col, x]) => {
            const b = T.caja({ t: [1.6, 0.45, 0.7], c: col, en: [x, 0.4, 1.6], redondo: 0.3, etq: w, etqOff: [0, 0.5, 0] });
            T.toca(b, () => {
              c.hueco = w; c.pinta();
              if (w === 'sing') T.dice('«Sing» es cantar, un verbo: después de «my» va una cosa.');
              else if (w === 'sunglasses') T.dice('Gafas de sol bajo la lluvia: la gramática cabe, pero el sentido no.');
              else T.dice('Con lluvia, un paraguas: encaja en sentido y en gramática.');
            });
          });
        },
        meta: { cumple: c => c.hueco === 'umbrella', bien: 'Umbrella encaja: la pista «raining» está antes y después de «my» va una cosa. Sentido y gramática a la vez.', resuelve(c) { c.hueco = 'umbrella'; c.pinta(); } },
      },
      6: {
        invita: 'Pega al verbo «look» una de las partículas tocándola: after o for. Toca también «look» solo. Mira qué hace el muchacho con cada una.',
        pon(T, c) {
          c.muestra('look'); c.partes = {}; c.lookEtq.texto('look'); T.camara([0, 5.5, 8], [0, 1.2, 0.4], 700);
          c.lupa.position.set(-2, 1.4, 0.4);
          const sentido = { '': ['look: mirar', [-2, 1.4, 0.4]], after: ['look after: cuidar', [2.4, 1.2, -0.8]], for: ['look for: buscar', [1.8, 0.5, 1]] };
          const usa = p => { c.part = p; c.partes[p || 'solo'] = true; c.lookEtq.texto(sentido[p][0]); T.anima(c.lupa, { en: sentido[p][1] }, 900); T.brillo(c.mata, p === 'after', 'd'); T.brillo(c.llaves, p === 'for', 'oro'); };
          T.toca(c.verbo, () => usa(''));
          [['after', 0.9], ['for', 2.3]].forEach(([p, x]) => {
            const b = T.caja({ t: [1.1, 0.45, 0.7], c: 'c', en: [x, 0.4, 2], redondo: 0.3, etq: p, etqOff: [0, 0.5, 0] });
            T.toca(b, () => usa(p));
          });
        },
        meta: { cumple: c => !!(c.partes.solo && c.partes.after && c.partes.for), bien: 'La partícula manda: look es mirar, look after es cuidar y look for es buscar. No se traduce por partes.', resuelve(c) { c.partes = { solo: true, after: true, for: true }; } },
      },
    },
    'icf-en-vocabulario-2': {
      2: {
        invita: 'En la banda está la palabra «beauty». Toca los finales -ful y -ly para pegárselos uno a uno, y lee qué clase de palabra sale. Llega hasta la que dice cómo se hace algo.',
        pon(T, c) {
          c.muestra('fab'); c.fam = 0; c.pinta(); T.camara([0, 5, 7.5], [0, 0.8, 0.6], 700);
          c.sufijos.forEach((b, k) => T.toca(b, () => {
            if (k > c.fam) { T.dice('Primero el -ful: «beautily» no existe.'); return; }
            if (k < c.fam) return;
            c.fam = k + 1; T.anima(c.raiz, { esc: 1.15 }, 200).then?.(() => T.anima(c.raiz, { esc: 1 }, 400, { resorte: true })); c.pinta();
          }));
        },
        meta: { cumple: c => c.fam === 2, bien: 'El final dice la clase: beauty es la cosa, beautiful con -ful dice cómo es, y beautifully con -ly dice cómo se hace.', resuelve(c) { c.fam = 2; c.pinta(); } },
      },
      4: {
        invita: 'Toca cada tarjeta para cambiar su final entre -ed e -ing. Una habla de cómo se siente la persona y otra de cómo es la película. Deja las dos bien.',
        pon(T, c) {
          c.muestra('cine'); c.fin = ['ing', 'ed']; c.pinta(); c.cineEtq.texto('¿Quién siente y qué causa?'); T.camara([0, 5, 8], [0, 1.2, 0], 700);
          c.tarj.forEach((b, k) => T.toca(b, () => {
            c.fin[k] = c.fin[k] === 'ed' ? 'ing' : 'ed'; c.pinta();
            if (k === 0) c.cineEtq.texto(c.fin[0] === 'ed' ? 'I am bored: así me siento.' : 'I am boring: ¡yo soy el aburrido!');
            else c.cineEtq.texto(c.fin[1] === 'ing' ? 'The film is boring: la película aburre.' : 'The film is bored: ¿una película que se aburre?');
          }));
        },
        meta: { cumple: c => c.fin[0] === 'ed' && c.fin[1] === 'ing', bien: '-ed es lo que uno siente: I am bored. -ing es lo que causa ese sentimiento: the film is boring.', resuelve(c) { c.fin = ['ed', 'ing']; c.pinta(); } },
      },
      6: {
        invita: 'Llovió todo el día y el partido se canceló. Toca el puente para cambiar el conector entre las dos ideas. ¿Cuál une bien causa y resultado?',
        pon(T, c) {
          c.muestra('pte'); c.con = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 1, 0], 700);
          T.toca(c.puente, () => {
            c.con = c.con % 3 + 1; c.pinta();
            T.dice(['', 'However contrasta: aquí no hay sorpresa, era de esperarse.', 'Moreover suma algo del mismo lado; el partido no es otra cosa más.', 'Therefore da el resultado: llovió, por eso se canceló.'][c.con]);
          });
        },
        meta: { cumple: c => c.con === 3, bien: 'Therefore trae el resultado. However contrasta y moreover suma. Pregunta siempre: ¿se opone, se suma o resulta?', resuelve(c) { c.con = 3; c.pinta(); } },
      },
    },
  },
};
