// Maqueta 3D del mundo de inferir y opinar (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: un
// tablero de detective con pistas que se unen con un hilo, un medidor de seguridad (can't, might, must), una torre con una cinta
// métrica para separar hechos de opiniones, una opinión que se sostiene sobre columnas de razones y dos voces en un texto.
// Cada acto muestra uno solo.
TRES.escenas['icf-en-inferencia'] = {
  titulo: 'Inferir y opinar en 3D: une pistas, mueve la aguja y sostén una opinión con razones',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const nuevo = nombre => { const g = T.grupo(); T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 }); c.grupos[nombre] = g; return g; };
    const persona = (en, col, g) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.2, c: col, en: [0, 0.6, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.55, 0], dentro: p });
      return p;
    };
    const riel = (g, z, ancho = 6) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- tablero de detective: dos pistas, una idea ---
    const det = nuevo('det');
    T.caja({ t: [8.4, 3.6, 0.15], c: 'a3', en: [0, 2, -1.8], dentro: det, redondo: 0.1 });
    c.pistas = [["Luis's shoes are full of mud.", -2.6, 2.8], ['He has a football under his arm.', 2.6, 2.8], ['Luis likes pizza.', 0, 1.1]];
    c.cartas = c.pistas.map(([txt, x, y], k) => {
      const b = T.caja({ t: [2.6, 0.9, 0.1], c: k === 2 ? 'gris' : 'blanco', en: [x, y, -1.65], dentro: det, redondo: 0.2 });
      T.etiqueta(txt, { obj: b, off: [0, 0, 0.15] });
      T.esfera({ r: 0.1, c: 'a', en: [0, 0.4, 0.08], dentro: b });
      T.toca(b, () => {
        if (k === 2) { T.dice('Ese dato no dice nada de lo que hizo Luis.'); return; }
        c.sel.add(k); pintaDet();
      });
      return b;
    });
    c.hilo = T.linea([[-2.6, 3.2, -1.55], [0, 3.6, -1.5], [2.6, 3.2, -1.55]], { r: 0.035, c: 'oro', dentro: det });
    c.lupa = T.grupo({ en: [0, 0.6, 1.4], dentro: det });
    T.toro({ r: 0.5, grosor: 0.08, c: 'gris', rot: [-Math.PI / 2, 0, 0], dentro: c.lupa });
    T.cilindro({ r: 0.08, h: 0.9, c: 'n1', en: [0.7, 0, 0.5], rot: [Math.PI / 2, 0, -0.9], dentro: c.lupa });
    c.detLee = rotulo('', det, [0, 4.4, -1.6], 'grande');
    c.sel = new Set();
    function pintaDet() {
      const juntas = c.sel.has(0) && c.sel.has(1);
      c.cartas.forEach((b, k) => T.brillo(b, c.sel.has(k), 'oro'));
      T.ver(c.hilo, juntas);
      c.detLee.texto(juntas ? 'He was playing football outside.' : c.sel.size ? 'Una pista sola no alcanza' : 'Busca dos pistas');
    }

    // --- medidor: can't, might, must ---
    const med = nuevo('med');
    c.grados = [["can't", 'n1'], ['might', 'b'], ['must', 'a']];
    c.grados.forEach(([pal, col], k) => {
      const a = Math.PI * (0.83 - k * 0.33);
      const z = T.caja({ t: [1.3, 0.5, 0.3], c: col, en: [Math.cos(a) * 2.2, 1.6 + Math.sin(a) * 2.2, -1.2], rot: [0, 0, a - Math.PI / 2], dentro: med });
      T.etiqueta(pal, { obj: z, off: [0, 0.6, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 1.6, -1], dentro: med });
    T.caja({ t: [0.12, 1.8, 0.12], c: 'blanco', en: [0, 0.9, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    c.medLee = rotulo('', med, [0, 4.6, -1.2], 'grande');
    c.datos = ["Ana's coat is not on her chair.", 'Her computer is off.'];
    c.fichasM = c.datos.map((d, k) => {
      const b = T.caja({ t: [2.6, 0.2, 0.8], c: 'a1', en: [-3.4 + k * 2.9, 0.1, 1.2], dentro: med, redondo: 0.3 });
      T.etiqueta(d, { obj: b, off: [0, 0.4, 0] });
      return b;
    });
    c.contraCarta = T.caja({ t: [2.6, 0.2, 0.8], c: 'oro', en: [3.4, 0.1, 1.2], dentro: med, redondo: 0.3 });
    T.etiqueta('Ana is talking at her desk.', { obj: c.contraCarta, off: [0, 0.4, 0] });
    T.toca(c.contraCarta, () => { c.contra = !c.contra; pintaMed(); T.dice(c.contra ? 'Una pista que choca: ya no puede ser.' : 'Se quita la pista que chocaba.'); });
    riel(med, 2.4, 3);
    c.perillaMed = T.esfera({ r: 0.3, c: 'd', en: [-1.5, 0.35, 2.4], dentro: med });
    c.nPistas = 0; c.contra = false;
    c.grado = () => (c.contra ? 0 : c.nPistas === 2 ? 2 : 1);
    function pintaMed() {
      const g = c.grado();
      c.aguja.rotation.z = (1 - g) * Math.PI * 0.33;
      c.fichasM.forEach((b, k) => { T.ver(b, k < c.nPistas); });
      c.medLee.texto(`Ana ${c.grados[g][0]} be out of the office.`);
    }

    // --- torre: un hecho se mide, una opinión se discute ---
    const tor = nuevo('tor');
    T.caja({ t: [1.4, 3.6, 1.4], c: 'a3', en: [-1.5, 1.8, -1], dentro: tor, redondo: 0.08 });
    T.cono({ r: 1, h: 0.8, c: 'a', en: [-1.5, 4, -1], dentro: tor });
    c.cinta = T.caja({ t: [0.15, 1, 0.15], c: 'oro', en: [-0.5, 0.5, -1], dentro: tor });
    c.cintaEtq = T.etiqueta('', { obj: c.cinta, off: [0.7, 0, 0], cls: 'num' });
    c.gente = [persona([2.4, 0, -1.4], 'b', tor), persona([4, 0, -1.4], 'd', tor)];
    c.genteEtq = c.gente.map(p => T.etiqueta('', { obj: p, off: [0, 2.3, 0] }));
    c.frases = ['The tower is 50 metres tall.', 'The tower is beautiful.'];
    c.fichasT = c.frases.map((f, k) => {
      const b = T.caja({ t: [3.2, 0.25, 0.9], c: k ? 'c' : 'b', en: [-2 + k * 4, 0.13, 1.8], dentro: tor, redondo: 0.3 });
      T.etiqueta(f, { obj: b, off: [0, 0.45, 0] });
      T.toca(b, () => { c.probadas.add(k); pintaTor(true); });
      return b;
    });
    c.torLee = rotulo('', tor, [1, 4.8, -1], 'grande');
    c.probadas = new Set();
    function pintaTor(suave) {
      const hecho = c.probadas.has(0), opinion = c.probadas.has(1);
      T.anima(c.cinta, { esc: [1, hecho ? 4.4 : 1, 1], en: [-0.5, hecho ? 2.2 : 0.5, -1] }, suave ? 900 : 0);
      c.cintaEtq.texto(hecho ? '50 m' : '');
      c.genteEtq[0].texto(opinion ? 'I agree!' : '');
      c.genteEtq[1].texto(opinion ? 'I don\'t think so.' : '');
      c.torLee.texto(hecho && opinion ? 'Uno se mide, el otro se discute' : hecho ? 'Fact: se comprueba' : opinion ? 'Opinion: se discute' : 'Toca cada frase');
    }

    // --- columnas: una opinión se sostiene con razones ---
    const col = nuevo('col');
    c.columnas = [-1.6, 1.6].map(x => T.cilindro({ r: 0.35, h: 2.2, c: 'blanco', en: [x, 1.1, -0.4], dentro: col }));
    c.razones = ['because students can learn biology.', 'because fresh vegetables are healthy.'];
    c.colEtq = c.columnas.map((p, k) => T.etiqueta(c.razones[k], { obj: p, off: [k ? 2.2 : -2.2, 0, 0] }));
    c.techo = T.caja({ t: [4.6, 0.5, 1.4], c: 'a', en: [0, 0.6, -0.4], dentro: col, redondo: 0.2 });
    T.etiqueta('Our school should have a garden', { obj: c.techo, off: [0, 0.6, 0], cls: 'grande' });
    riel(col, 2.2, 3);
    c.perillaCol = T.esfera({ r: 0.3, c: 'd', en: [-1.5, 0.35, 2.2], dentro: col });
    c.colLee = rotulo('', col, [0, 4.6, -0.4]);
    c.nRazones = 0;
    function pintaCol() {
      c.columnas.forEach((p, k) => { T.ver(p, k < c.nRazones); c.colEtq[k].ver(k < c.nRazones); });
      c.techo.position.y = c.nRazones === 0 ? 0.3 : 2.45;
      c.techo.rotation.z = c.nRazones === 1 ? 0.12 : 0;
      c.colLee.texto(['Una opinión sola se cae', 'Con una razón, todavía cojea', 'Opinión + because + razones'][c.nRazones]);
    }

    // --- dos voces: la de otros y la del autor ---
    const voc = nuevo('voc');
    c.voces = [['Some people say homework is useless.', 'otros: say'], ['I think homework helps if it is short.', 'el autor: I think']];
    c.globos = c.voces.map(([txt], k) => {
      persona([k ? 2.6 : -2.6, 0, -0.6], k ? 'c' : 'n', voc);
      const g = T.caja({ t: [3.6, 1, 0.3], c: k ? 'c1' : 'blanco', en: [k ? 2.6 : -2.6, 2.9, -0.6], dentro: voc, redondo: 0.4 });
      T.etiqueta(txt, { obj: g, off: [0, 0, 0.3] });
      const nota = T.etiqueta('', { obj: g, off: [0, 0.9, 0], cls: 'eje' });
      T.toca(g, () => { c.oidas.add(k); pintaVoc(); });
      return { g, nota };
    });
    c.oidas = new Set();
    function pintaVoc() { c.globos.forEach((b, k) => { b.nota.texto(c.oidas.has(k) ? c.voces[k][1] : ''); T.brillo(b.g, c.oidas.has(k)); }); }

    c.pinta = () => { pintaDet(); pintaMed(); pintaTor(); pintaCol(); pintaVoc(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-inferencia-1': {
      2: {
        invita: 'Eres detective. En el tablero hay tres datos sobre Luis. Toca los dos que juntos dicen qué estaba haciendo.',
        pon(T, c) { c.muestra('det'); c.sel = new Set(); c.pinta(); T.camara([0, 4.5, 9], [0, 2, -1], 700); },
        meta: { cumple: c => c.sel.has(0) && c.sel.has(1), bien: 'Zapatos con barro y un balón bajo el brazo: juntos dicen que jugaba fútbol afuera. Que le guste la pizza no es pista de nada.', resuelve(c) { c.sel = new Set([0, 1]); c.pinta(); } },
      },
      6: {
        invita: 'Arrastra la bolita para sumar pistas y mira la aguja. Luego toca la carta dorada y observa qué hace una pista que choca.',
        pon(T, c) {
          c.muestra('med'); c.nPistas = 0; c.contra = false; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.perillaMed, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Pistas', texto: v => `${v}`, mapa: v => -1.5 + v * 1.5, al: v => { c.nPistas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.nPistas === 2 && !c.contra, bien: 'Sin pistas, might: quizá. Con el abrigo y el computador apagado, must: casi seguro. Si la ves en su escritorio, can\'t: imposible.', resuelve(c) { c.nPistas = 2; c.contra = false; c.pinta(); } },
      },
    },
    'icf-en-inferencia-2': {
      2: {
        invita: 'Dos frases sobre la misma torre. Toca cada una y mira cuál se puede medir y cuál pone a discutir a la gente.',
        pon(T, c) { c.muestra('tor'); c.probadas = new Set(); c.pinta(); T.camara([0, 5.5, 9.5], [0.5, 2, 0], 700); },
        meta: { cumple: c => c.probadas.size === 2, bien: 'Los 50 metros se comprueban con una cinta: es un hecho. Que sea bonita depende de quién la mire: es una opinión.', resuelve(c) { c.probadas = new Set([0, 1]); c.pinta(); } },
      },
      4: {
        invita: 'Esta opinión está en el suelo. Arrastra la bolita para ponerle columnas de razones y mira cuándo queda firme.',
        pon(T, c) {
          c.muestra('col'); c.nRazones = 0; c.pinta(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
          T.arrastra(c.perillaCol, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Razones', texto: v => `${v}`, mapa: v => -1.5 + v * 1.5, al: v => { c.nRazones = v; c.pinta(); } });
        },
        meta: { cumple: c => c.nRazones === 2, bien: 'Una opinión vale más con razones: opinión + because + razón. Si al unirlas con because suena bien, la razón sirve.', resuelve(c) { c.nRazones = 2; c.pinta(); } },
      },
      8: {
        invita: 'En este texto hablan dos voces. Toca cada globo y busca cuál es la opinión de quien escribe.',
        pon(T, c) { c.muestra('voc'); c.oidas = new Set(); c.pinta(); T.camara([0, 5, 9], [0, 2, 0], 700); },
        meta: { cumple: c => c.oidas.has(1), bien: '«Some people say» trae la voz de otros; «I think» es la del autor: para él, las tareas ayudan si son cortas.', resuelve(c) { c.oidas = new Set([0, 1]); c.pinta(); } },
      },
    },
  },
};
