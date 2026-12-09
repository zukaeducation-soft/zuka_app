// Maqueta 3D del mundo de los textos largos (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: un
// tren cuyos vagones son los párrafos (cada uno con su carga) y un letrero de título que se ensancha sobre el tren; una balanza
// de «I understand… However…» y un medidor del tono de una carta. Cada acto muestra uno solo.
TRES.escenas['icf-en-largo'] = {
  titulo: 'Textos largos en 3D: un tren de párrafos, una balanza y un medidor de tono',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const nuevo = nombre => { const g = T.grupo(); T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 }); c.grupos[nombre] = g; return g; };
    const riel = (g, z, ancho = 6) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- tren: cada vagón es un párrafo con su carga ---
    const tre = nuevo('tre');
    [-0.5, 0.5].forEach(z => T.caja({ t: [10, 0.08, 0.1], c: 'gris', en: [0, 0.05, z], dentro: tre }));
    const loco = T.grupo({ en: [-3.9, 0, 0], dentro: tre });
    T.caja({ t: [1.8, 1.1, 1.2], c: 'a3', en: [0, 0.8, 0], dentro: loco, redondo: 0.15 });
    T.caja({ t: [0.8, 0.9, 1.2], c: 'a3', en: [0.5, 1.75, 0], dentro: loco, redondo: 0.15 });
    T.cilindro({ r: 0.18, h: 0.6, c: 'gris', en: [-0.5, 1.6, 0], dentro: loco });
    T.etiqueta('title', { obj: loco, off: [0, 2.6, 0], cls: 'eje' });
    c.cargas = [['P1', 'a new library opens'], ['P2', 'children read there'], ['P3', 'grandparents teach reading']];
    c.vagones = c.cargas.map(([p], k) => {
      const g = T.grupo({ en: [-1.6 + k * 2.4, 0, 0], dentro: tre });
      T.caja({ t: [2.1, 0.9, 1.2], c: ['a', 'b', 'c'][k], en: [0, 0.7, 0], dentro: g, redondo: 0.12 });
      [-0.6, 0.6].forEach(x => T.cilindro({ r: 0.22, h: 1.3, c: 'gris', en: [x, 0.25, 0], rot: [Math.PI / 2, 0, 0], dentro: g }));
      const carga = T.caja({ t: [1.5, 0.6, 0.9], c: 'oro', en: [0, 1.45, 0], dentro: g, redondo: 0.2 });
      T.etiqueta(p, { obj: g, off: [0, 0.7, 0.75], cls: 'num' });
      const etq = T.etiqueta('', { obj: g, off: [0, 2.3 + (k % 2) * 0.5, 0] });
      T.toca(g, () => { c.abiertos.add(k); pintaTre(); });
      return { g, carga, etq };
    });
    c.letrero = T.caja({ t: [1, 0.7, 0.15], c: 'blanco', en: [1, 3.8, 0], dentro: tre, redondo: 0.2 });
    c.letEtq = T.etiqueta('', { obj: c.letrero, off: [0, 0, 0.2], cls: 'grande' });
    c.letNota = rotulo('', tre, [1, 4.7, 0]);
    riel(tre, 2.3);
    c.perillaTit = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.3], dentro: tre });
    c.titulos = [['New chairs', 'demasiado estrecho: un solo vagón'], ['Children who read', 'todavía estrecho: dos vagones'], ['A library that brings the neighborhood together', 'justo: cubre los tres vagones'], ['Books around the world', 'demasiado amplio: más que el tren']];
    c.abiertos = new Set(); c.ancho = 0; c.conTitulo = false;
    function pintaTre() {
      c.vagones.forEach((v, k) => { const ve = c.abiertos.has(k); T.ver(v.carga, ve); v.etq.texto(ve ? c.cargas[k][1] : ''); });
      T.ver(c.letrero, c.conTitulo);
      const w = [2.2, 4.6, 6.6, 10.4][c.ancho];
      c.letrero.scale.set(w, 1, 1);
      c.letrero.position.x = c.ancho === 3 ? 0 : -2.7 + w / 2;
      c.letEtq.texto(c.titulos[c.ancho][0]);
      c.letNota.texto(c.conTitulo ? c.titulos[c.ancho][1] : '');
    }

    // --- balanza: lo que viene después de «However» es lo que el autor quiere ---
    const bal = nuevo('bal');
    T.cilindro({ r: 0.5, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
    T.cilindro({ r: 0.1, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.6, 0.14, 0.3], c: 'blanco', en: [0, 2.1, 0], dentro: bal, redondo: 0.4 });
    c.platos = [-1, 1].map(s => T.cilindro({ r: 0.85, h: 0.1, c: 'gris', en: [s * 2.6, 1.4, 0], dentro: bal }));
    c.pesas = [
      T.caja({ t: [0.7, 0.55, 0.7], c: 'c', en: [-2.6, 1.73, 0], dentro: bal, redondo: 0.2 }),
      T.caja({ t: [1.1, 1.1, 1.1], c: 'a', en: [3.6, 0.55, 2], dentro: bal, redondo: 0.2 }),
    ];
    T.etiqueta('I understand the gym closes at 6.', { obj: c.pesas[0], off: [0, 0.75, 0] });
    T.etiqueta('However, I am asking for one more hour on Fridays.', { obj: c.pesas[1], off: [0, 1, 0] });
    c.balLee = rotulo('', bal, [0, 4, -0.5], 'grande');
    c.colgada = false;
    T.toca(c.pesas[1], () => { c.colgada = !c.colgada; pintaBal(true); });
    function pintaBal(suave) {
      const ang = c.colgada ? -0.12 : 0.18, ms = suave ? 500 : 0;
      c.brazo.rotation.z = ang;
      c.platos.forEach((p, k) => { const s = k ? 1 : -1; T.anima(p, { en: [s * 2.6 * Math.cos(ang), 1.4 + s * 2.6 * Math.sin(ang), 0] }, ms); });
      T.anima(c.pesas[0], { en: [-2.6 * Math.cos(ang), 1.73 - 2.6 * Math.sin(ang), 0] }, ms);
      T.anima(c.pesas[1], { en: c.colgada ? [2.6 * Math.cos(ang), 2 + 2.6 * Math.sin(ang), 0] : [3.6, 0.55, 2] }, ms, { resorte: true });
      c.balLee.texto(c.colgada ? 'Lo que pide pesa más' : 'Solo reconoce al otro');
    }

    // --- medidor del tono: las palabras dicen cómo suena quien escribe ---
    const ton = nuevo('ton');
    T.caja({ t: [5.2, 1.4, 0.12], c: 'blanco', en: [0, 0.9, 1.2], rot: [-0.5, 0, 0], dentro: ton, redondo: 0.2 });
    rotulo('I can\'t wait to see you! The trip will be amazing!', ton, [0, 1.05, 1.5]);
    c.tonos = [['excited', 'd'], ['angry', 'n1'], ['worried', 'b'], ['polite', 'a']];
    c.tonos.forEach(([pal, col], k) => {
      const a = Math.PI * (0.85 - k * 0.233);
      const z = T.caja({ t: [1.1, 0.45, 0.3], c: col, en: [Math.cos(a) * 2.3, 1.9 + Math.sin(a) * 2.3, -1], rot: [0, 0, a - Math.PI / 2], dentro: ton });
      T.etiqueta(pal, { obj: z, off: [0, 0.55, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 1.9, -0.8], dentro: ton });
    T.caja({ t: [0.12, 1.9, 0.12], c: 'blanco', en: [0, 0.95, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    riel(ton, 2.4);
    c.perillaTon = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2.4], dentro: ton });
    c.tono = 3;
    function pintaTon() { c.aguja.rotation.z = Math.PI * (0.85 - c.tono * 0.233) - Math.PI / 2; }

    c.pinta = () => { pintaTre(); pintaBal(); pintaTon(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-largo-1': {
      0: {
        invita: 'Este tren es un texto largo y cada vagón es un párrafo. Toca los tres vagones para ver qué carga lleva cada uno.',
        pon(T, c) { c.muestra('tre'); c.abiertos = new Set(); c.conTitulo = false; c.ancho = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700); },
        meta: { cumple: c => c.abiertos.size === 3, bien: 'Cada párrafo carga una sola idea: la biblioteca abre, los niños leen, los abuelos enseñan. Juntos cuentan el texto entero.', resuelve(c) { c.abiertos = new Set([0, 1, 2]); c.pinta(); } },
      },
      10: {
        invita: 'Ahora el tren necesita título. Arrastra la bolita para cambiar el letrero de arriba y busca el que cubre justo los tres vagones.',
        pon(T, c) {
          c.muestra('tre'); c.abiertos = new Set([0, 1, 2]); c.conTitulo = true; c.ancho = 0; c.pinta(); T.camara([0, 6.5, 10], [0, 2, 0], 700);
          T.arrastra(c.perillaTit, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Título', texto: v => c.titulos[v][0], mapa: v => -3 + v * 2, al: v => { c.ancho = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ancho === 2, bien: 'El buen título no es más estrecho ni más amplio que el texto: A library that brings the neighborhood together cubre los tres párrafos.', resuelve(c) { c.ancho = 2; c.pinta(); } },
      },
    },
    'icf-en-largo-2': {
      6: {
        invita: 'El autor reconoce algo y luego dice lo suyo. Toca la pesa grande, la que empieza con «However», y mira hacia dónde se inclina la balanza.',
        pon(T, c) { c.muestra('bal'); c.colgada = false; c.pinta(); T.camara([0, 6, 9], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.colgada, bien: '«I understand» solo reconoce al otro; «However» avisa el cambio y lo que sigue es lo que el autor pide: una hora más los viernes.', resuelve(c) { c.colgada = true; c.pinta(); } },
      },
      8: {
        invita: 'Lee la carta de abajo. Arrastra la bolita para mover la aguja hasta el tono con el que suena quien escribe.',
        pon(T, c) {
          c.muestra('ton'); c.tono = 3; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.perillaTon, { eje: 'x', de: 0, a: 3, paso: 1, valor: 3, nombre: 'Tono', texto: v => c.tonos[v][0], mapa: v => -2.4 + v * 1.6, al: v => { c.tono = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tono === 0, bien: 'No dice «estoy emocionado», pero «I can\'t wait», «amazing» y los signos de admiración suenan a excited.', resuelve(c) { c.tono = 0; c.pinta(); } },
      },
    },
  },
};
