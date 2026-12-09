// Maqueta 3D del mundo de los textos cortos (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: una
// nota de pie entre quien la escribe y quien la recibe, un calendario con un dato corregido, un paraguas que cubre los detalles
// (la idea principal) y una oración con tapas que se levantan para ver el contexto de una palabra. Cada acto muestra uno solo.
TRES.escenas['icf-en-corto'] = {
  titulo: 'Mensajes y textos cortos en 3D: toca las partes y mueve los mandos',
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
    const riel = (g, z, ancho = 8) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- nota: el saludo dice a quién, la firma dice quién ---
    const not = nuevo('not');
    T.caja({ t: [3.2, 3.4, 0.12], c: 'blanco', en: [0, 1.9, -0.6], dentro: not, redondo: 0.2 });
    c.partes = [['Hi Lucas,', 3.1, 'saludo'], ['Can you bring the ball tomorrow?', 2, 'mensaje'], ['Mia', 0.9, 'firma']].map(([txt, y, nom], k) => {
      const b = T.caja({ t: [2.8, k === 1 ? 1.1 : 0.55, 0.1], c: ['b1', 'gris', 'c1'][k], en: [0, y, -0.5], dentro: not, redondo: 0.3 });
      T.etiqueta(txt, { obj: b, off: [0, 0, 0.15] });
      return { b, nom };
    });
    c.mia = persona([-3.6, 0, -0.2], 'c', not);
    c.lucas = persona([3.6, 0, -0.2], 'b', not);
    c.quien = [T.etiqueta('', { obj: c.lucas, off: [0, 2.3, 0], cls: 'grande' }), T.etiqueta('', { obj: c.mia, off: [0, 2.3, 0], cls: 'grande' })];
    c.flechas = [T.flecha([1.7, 3.1, -0.5], [3.3, 2.2, -0.2], { c: 'b', r: 0.06, dentro: not }), T.flecha([-3.3, 2.2, -0.2], [-1.6, 0.9, -0.5], { c: 'c', r: 0.06, dentro: not })];
    T.toca(c.partes[0].b, () => { c.visto[0] = true; pintaNot(); T.dice('El saludo nombra a quien recibe.'); });
    T.toca(c.partes[2].b, () => { c.visto[1] = true; pintaNot(); T.dice('La firma nombra a quien escribe.'); });
    T.toca(c.partes[1].b, () => T.dice('El mensaje dice lo que quiere: pide algo.'));
    c.visto = [false, false];
    function pintaNot() {
      c.quien[0].texto(c.visto[0] ? 'Lucas recibe' : '');
      c.quien[1].texto(c.visto[1] ? 'Mia escribe' : '');
      c.flechas.forEach((f, k) => T.ver(f, c.visto[k]));
    }

    // --- calendario: un dato viejo y uno nuevo ---
    const cal = nuevo('cal');
    c.dias = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    c.casillas = c.dias.map((d, k) => {
      const b = T.caja({ t: [1.6, 0.4, 1.6], c: 'a1', en: [-3.6 + k * 1.8, 0.2, -0.4], dentro: cal, redondo: 0.15 });
      T.etiqueta(d, { obj: b, off: [0, 0.5, 0.9], cls: 'eje' });
      return b;
    });
    c.tacha = T.caja({ t: [1.9, 0.1, 0.18], c: 'bad', en: [-1.8, 0.45, -0.4], rot: [0, 0.6, 0], dentro: cal });
    T.caja({ t: [6.2, 1.2, 0.12], c: 'blanco', en: [0, 2.6, -2], dentro: cal, redondo: 0.2 });
    rotulo('Football practice is not on Tuesday. It is on Thursday instead.', cal, [0, 2.6, -1.85]);
    c.balon = T.esfera({ r: 0.42, c: 'd', en: [-1.8, 0.85, -0.4], dentro: cal });
    riel(cal, 2);
    c.perillaCal = T.esfera({ r: 0.3, c: 'd', en: [-1.8, 0.35, 2], dentro: cal });
    c.calLee = rotulo('', cal, [0, 4, -2], 'grande');
    c.dia = 1;
    function pintaCal() {
      c.balon.position.x = -3.6 + c.dia * 1.8;
      c.casillas.forEach((b, k) => T.brillo(b, k === c.dia));
      c.calLee.texto(`Práctica: ${c.dias[c.dia]}`);
    }

    // --- paraguas: la idea principal cubre todos los detalles ---
    const par = nuevo('par');
    c.detalles = ['Students plant tomatoes.', 'They water them every morning.', 'They sell them on Fridays.'];
    c.bloques = c.detalles.map((d, k) => {
      const b = T.caja({ t: [2, 0.9, 1.2], c: 'gris', en: [-2.4 + k * 2.4, 0.45, 0], dentro: par, redondo: 0.15 });
      T.etiqueta(d, { obj: b, off: [0, -0.1, 1] });
      return b;
    });
    c.paraguas = T.grupo({ en: [-2.4, 2.6, 0], dentro: par });
    c.tela = T.cono({ r: 1, h: 0.7, c: 'a', dentro: c.paraguas });
    T.cilindro({ r: 0.05, h: 1.4, c: 'gris', en: [0, -0.7, 0], dentro: c.paraguas });
    c.titulos = ['Students plant tomatoes.', 'Students grow tomatoes.', 'Students run a school garden and sell its tomatoes.'];
    c.parLee = rotulo('', par, [0, 4, 0], 'grande');
    c.parNota = rotulo('', par, [0, 3.4, 0]);
    riel(par, 2.2);
    c.perillaPar = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.2], dentro: par });
    c.cubre = 1;
    function pintaPar() {
      c.paraguas.position.x = -2.4 + (c.cubre - 1) * 1.2;
      c.tela.scale.set(c.cubre * 1.25, 1, c.cubre * 1.25);
      c.bloques.forEach((b, k) => T.color(b, k < c.cubre ? 'c' : 'gris'));
      c.parLee.texto(c.titulos[c.cubre - 1]);
      c.parNota.texto(c.cubre === 3 ? 'cubre todo el texto' : `cubre ${c.cubre} de 3 renglones`);
    }

    // --- contexto: tapas que se levantan alrededor de una palabra ---
    const ctx = nuevo('ctx');
    c.trozos = ['The old wooden bridge is', 'fragile', 'it can break if many people cross it.'];
    c.piezas = c.trozos.map((t, k) => {
      const b = T.caja({ t: [k === 1 ? 1.8 : 3, 0.8, 1], c: k === 1 ? 'oro' : 'a1', en: [[-3.2, 0, 3.2][k], 0.4, 0], dentro: ctx, redondo: 0.15 });
      T.etiqueta(k === 1 ? t + ':' : t, { obj: b, off: [0, 0.75, 0], cls: k === 1 ? 'grande' : '' });
      return b;
    });
    c.tapas = [0, 2].map(k => T.caja({ t: [3.2, 1.6, 1.2], c: 'gris', en: [[-3.2, 0, 3.2][k], 0.8, 0], dentro: ctx, redondo: 0.1 }));
    c.ctxLee = rotulo('', ctx, [0, 3.4, 0], 'grande');
    riel(ctx, 2.2, 5);
    c.perillaCtx = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.2], dentro: ctx });
    c.vista = 0;
    function pintaCtx() {
      c.tapas.forEach((t, k) => { t.position.y = c.vista > k ? 3 : 0.8; T.ver(t, c.vista <= k); });
      c.ctxLee.texto(c.vista === 0 ? '¿Qué es fragile?' : c.vista === 1 ? 'Un puente viejo de madera…' : 'Se rompe fácil: puede romperse.');
    }

    c.pinta = () => { pintaNot(); pintaCal(); pintaPar(); pintaCtx(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-corto-1': {
      2: {
        invita: 'Esta nota va de una persona a otra. Toca el saludo de arriba y la firma de abajo y mira a quién señala cada uno.',
        pon(T, c) { c.muestra('not'); c.visto = [false, false]; c.pinta(); T.camara([0, 5, 9.5], [0, 1.8, 0], 700); },
        meta: { cumple: c => c.visto[0] && c.visto[1], bien: 'Antes de leer ya sabes quién habla con quién: el saludo nombra a quien recibe (Lucas) y la firma, a quien escribe (Mia).', resuelve(c) { c.visto = [true, true]; c.pinta(); } },
      },
      8: {
        invita: 'La nota del tablero corrige un dato. Léela y arrastra la bolita para llevar el balón al día en que de verdad será la práctica.',
        pon(T, c) {
          c.muestra('cal'); c.dia = 1; c.pinta(); T.camara([0, 6.5, 8.5], [0, 1, -0.5], 700);
          T.arrastra(c.perillaCal, { eje: 'x', de: 0, a: 4, paso: 1, valor: 1, nombre: 'Día', texto: v => c.dias[v], mapa: v => -3.6 + v * 1.8, al: v => { c.dia = v; c.pinta(); } });
        },
        meta: { cumple: c => c.dia === 3, bien: '«Not on Tuesday» tacha el dato viejo e «instead» trae el nuevo: el jueves, Thursday. La pregunta casi siempre busca el dato nuevo.', resuelve(c) { c.dia = 3; c.pinta(); } },
      },
    },
    'icf-en-corto-2': {
      2: {
        invita: 'Cada bloque es un renglón de un texto. Arrastra la bolita para abrir el paraguas, lee la frase de arriba y busca la que cubre los tres renglones.',
        pon(T, c) {
          c.muestra('par'); c.cubre = 1; c.pinta(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
          T.arrastra(c.perillaPar, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Paraguas', texto: v => `cubre ${v}`, mapa: v => -4 + v * 2, al: v => { c.cubre = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cubre === 3, bien: 'La idea principal es la que cubre todo: Students run a school garden. Plantar tomates es cierto, pero es solo un detalle.', resuelve(c) { c.cubre = 3; c.pinta(); } },
      },
      6: {
        invita: 'No sabes qué es «fragile». Arrastra la bolita para levantar las tapas de antes y de después, y mira qué te dicen las palabras vecinas.',
        pon(T, c) {
          c.muestra('ctx'); c.vista = 0; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
          T.arrastra(c.perillaCtx, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Contexto', texto: v => ['nada', 'antes', 'antes y después'][v], mapa: v => -2 + v * 2, al: v => { c.vista = v; c.pinta(); } });
        },
        meta: { cumple: c => c.vista === 2, bien: 'Sin diccionario: «it can break» explica que fragile es algo que se rompe fácil. La pista estaba antes y después de la palabra.', resuelve(c) { c.vista = 2; c.pinta(); } },
      },
    },
  },
};
