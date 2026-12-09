// Maqueta 3D del mundo «Gramática en contexto» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes: una
// línea del tiempo de verbos (ayer, hoy, mañana; terminó o llega hasta hoy; lo que estaba pasando cuando algo ocurrió), unas
// cajas que van de lo grande a lo pequeño con un tazón de manzanas y una jarra de agua (in, on, at; many, much), dos fichas de
// ideas unidas por un conector (so, because, although) y unas torres y dos jugos que se comparan (-er, as… as, -est, twice).
TRES.escenas['icf-en-gramatica'] = {
  titulo: 'Gramática en 3D: recorre la línea del tiempo, cuenta y mide, une ideas y compara torres y precios',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { dia: 1, hasta: 0, golpe: 0, zoom: 0, manz: 8, agua: 8, orden: 0, con: 0, vistos: {}, alto: [2, 4, 3], precioB: 1000 };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- línea del tiempo ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [9, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.8], dentro: lin });
    c.marcas = T.grupo({ dentro: lin });
    c.caminante = T.grupo({ en: [0, 0, 0.4], dentro: lin });
    T.cilindro({ r: 0.28, r2: 0.38, h: 1, c: 'c', en: [0, 0.5, 0], dentro: c.caminante });
    T.esfera({ r: 0.27, c: 'c1', en: [0, 1.25, 0], dentro: c.caminante });
    c.barra = T.caja({ t: [1, 0.3, 0.5], c: 'a', en: [0, 0.6, -1], dentro: lin, redondo: 0.3 });   // la acción larga o que dura
    c.rayo = T.cono({ r: 0.25, h: 0.9, c: 'oro', brillo: 'oro', en: [0, 1.5, -1], rot: [Math.PI, 0, 0], dentro: lin });   // la acción corta
    c.hoy = T.cilindro({ r: 0.1, h: 1.6, c: 'd', en: [3.6, 0.8, 1.8], dentro: lin });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.4, 0], cls: 'grande' });
    c.linNota = T.etiqueta('', { obj: lin, off: [0, 2.7, 0] });
    c.rotulos = [];
    c.pone = lista => {   // rótulos de la línea: [[texto, x]]
      c.rotulos.forEach(r => r.quita()); c.rotulos = lista.map(([t, x]) => T.etiqueta(t, { obj: lin, off: [x, 0.2, 2.5], cls: 'eje' }));
    };

    // --- de lo grande a lo pequeño: in, on, at; contar y medir ---
    const caj = c.caj = T.grupo(); mesa(caj);
    // en fila, de la más grande a la más pequeña (una dentro de otra no se podrían tocar)
    c.nidos = [['in', 'a', 2.2, -3.6], ['on', 'c', 1.4, -1.6], ['at', 'd', 0.6, -0.3]].map(([p, col, t, x]) => {
      const b = T.caja({ t: [t, p === 'on' ? 0.15 : t * 0.6, t], c: col, en: [x, p === 'on' ? 0.1 : t * 0.3, 0], opac: 0.8, dentro: caj, redondo: 0.08 });
      T.etiqueta(p, { obj: b, off: [0, t * 0.3 + 0.5, 0], cls: 'grande' });
      b.userData.p = p; return b;
    });
    c.cajEtq = T.etiqueta('', { obj: caj, off: [-2, 2.6, 0], cls: 'grande' });
    c.tazon = T.grupo({ en: [1.6, 0, 0.6], dentro: caj });
    T.cilindro({ r: 0.9, r2: 0.6, h: 0.5, c: 'n1', en: [0, 0.25, 0], dentro: c.tazon, opac: 0.8 });
    c.manzanas = Array.from({ length: 10 }, (_, k) => T.esfera({ r: 0.18, c: 'd', en: [-0.45 + (k % 4) * 0.3, 0.55 + Math.floor(k / 4) * 0.28, -0.15 + (k % 2) * 0.3], dentro: c.tazon }));
    c.jarra = T.grupo({ en: [3.8, 0, 0.6], dentro: caj });
    T.cilindro({ r: 0.55, h: 2, c: 'blanco', en: [0, 1, 0], opac: 0.3, dentro: c.jarra });
    c.liquido = T.cilindro({ r: 0.5, h: 1, c: 'b', en: [0, 0.5, 0], opac: 0.85, dentro: c.jarra });
    c.cuentaEtq = T.etiqueta('', { obj: caj, off: [2.7, 3, 0.6], cls: 'grande' });

    // --- dos ideas y un conector ---
    const ide = c.ide = T.grupo(); mesa(ide);
    c.fichaA = T.caja({ t: [3, 0.5, 1], c: 'a', en: [-2.6, 0.4, 0], redondo: 0.3, dentro: ide });
    c.fichaB = T.caja({ t: [3, 0.5, 1], c: 'c', en: [2.6, 0.4, 0], redondo: 0.3, dentro: ide });
    c.etqA = T.etiqueta('I was hungry', { obj: c.fichaA, off: [0, 0.55, 0] });
    c.etqB = T.etiqueta('I ate a sandwich', { obj: c.fichaB, off: [0, 0.55, 0] });
    c.union = T.caja({ t: [1.6, 0.5, 0.9], c: 'gris', en: [0, 0.4, 0], redondo: 0.3, dentro: ide });
    c.unionEtq = T.etiqueta('', { obj: c.union, off: [0, 0.55, 0] });
    c.ideEtq = T.etiqueta('', { obj: ide, off: [0, 2.6, 0], cls: 'grande' });

    // --- torres y jugos ---
    const tor = c.tor = T.grupo(); mesa(tor);
    c.torreG = ['A', 'B', 'C'].map((n, k) => {
      const g = T.grupo({ en: [-3.4 + k * 2, 0, -0.8], dentro: tor });
      T.caja({ t: [1.5, 0.1, 1.5], c: 'gris', en: [0, 0.05, 0], dentro: g });
      T.etiqueta(n, { obj: g, off: [0, 0.2, 0.95], cls: 'grande' });
      return g;
    });
    c.torres = c.torreG.map((g, k) => T.caja({ t: [1.2, 1, 1.2], c: ['a', 'c', 'd'][k], en: [0, 1, 0], dentro: g, redondo: 0.06 }));
    c.torEtq = T.etiqueta('', { obj: tor, off: [-1.4, 4.3, -0.8], cls: 'grande' });
    c.jugos = [3, 4.4].map((x, k) => {
      const g = T.grupo({ en: [x, 0, 1.2], dentro: tor });
      T.cilindro({ r: 0.3, h: 1, c: k ? 'd1' : 'b1', en: [0, 0.5, 0], opac: 0.85, dentro: g });
      T.cilindro({ r: 0.12, h: 0.25, c: 'blanco', en: [0, 1.12, 0], dentro: g });
      T.etiqueta(k ? 'B' : 'A', { obj: g, off: [0, 1.6, 0] });
      g.userData.monedas = Array.from({ length: 6 }, (_, j) => T.cilindro({ r: 0.22, h: 0.1, c: 'gris', en: [0, 0.05 + j * 0.11, 0.7], dentro: g }));
      return g;
    });
    c.jugoEtq = T.etiqueta('', { obj: tor, off: [3.7, 2.6, 1.2] });

    function pinta() {
      // contar y medir
      c.manzanas.forEach((m, k) => T.ver(m, k < c.manz));
      c.liquido.scale.y = c.agua / 5; c.liquido.position.y = c.agua / 10;
      const cm = c.manz <= 3 ? 'a few' : c.manz >= 7 ? 'many' : 'some', ca = c.agua <= 3 ? 'a little' : c.agua >= 7 ? 'much' : 'some';
      c.cuenta = [cm, ca];
      c.cuentaEtq.texto(`${cm} apples · ${ca} water`);
      // conector
      const C = ['___', 'so', 'because', 'although'][c.con];
      const [a, b] = c.orden ? ['I ate a sandwich', 'I was hungry'] : ['I was hungry', 'I ate a sandwich'];
      c.etqA.texto(a); c.etqB.texto(b); c.unionEtq.texto(C);
      c.ideEtq.texto(`${a}, ${C} ${b.toLowerCase().replace(/^i /, 'I ')}.`);
      const bien = (c.orden === 0 && C === 'so') || (c.orden === 1 && C === 'because');
      T.color(c.union, c.con === 0 ? 'gris' : bien ? 'ok' : 'gris');
      if (bien) c.vistos[C] = true;
      // torres
      c.torres.forEach((t, k) => { t.scale.y = c.alto[k]; t.position.y = c.alto[k] / 2; });
      const [hA, hB] = c.alto;
      c.torEtq.texto(c.modo === 'tres'
        ? `${'ABC'[c.alto.indexOf(Math.max(...c.alto))]} is the tallest of all.${c.alto.filter(h => h === Math.max(...c.alto)).length > 1 ? ' (empate)' : ''}`
        : hA === hB ? 'A is as tall as B.' : hA > hB ? 'A is taller than B.' : 'A is shorter than B.');
      // jugos: A cuesta 2.000; B lo que diga su mando
      c.jugos.forEach((g, k) => { const n = k ? c.precioB / 1000 : 2; g.userData.monedas.forEach((m, j) => T.ver(m, j < n)); });
      const B = c.precioB;
      c.jugoEtq.texto(B === 4000 ? 'B is twice as expensive as A. A is half the price.' : B === 2000 ? 'B is as expensive as A.' : B > 2000 ? 'B is more expensive than A.' : 'B is cheaper than A.');
    }
    c.pinta = pinta;
    c.muestra = cual => ['lin', 'caj', 'ide', 'tor'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-gramatica-1': {
      8: {
        invita: 'El muchacho camina al colegio. Lleva el punto por la línea del tiempo: ayer, hoy y mañana. Mira cómo cambia el verbo «walk» en cada día.',
        pon(T, c) {
          c.muestra('lin'); c.dia = 1; T.ver(c.barra, false); T.ver(c.rayo, false); T.ver(c.hoy, false); c.caminante.position.x = 0;
          c.pone([['yesterday', -3.6], ['today', 0], ['tomorrow', 3.6]]); c.linNota.texto('');
          const frases = ['Yesterday I walked to school.', 'Today I walk to school.', 'Tomorrow I will walk to school.'];
          c.linEtq.texto(frases[1]); T.camara([0, 5, 8], [0, 1, 0.6], 700);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.8] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Día', texto: v => ['yesterday', 'today', 'tomorrow'][v], mapa: v => -3.6 + v * 3.6, al: v => {
            c.dia = v; c.linEtq.texto(frases[v]); T.anima(c.caminante, { en: [-3.6 + v * 3.6, 0, 0.4] }, 600);
            c.linNota.texto(['walk + -ed', 'walk, tal cual', 'will + walk'][v]);
          } });
        },
        meta: { cumple: c => c.dia === 2, bien: 'Hoy, walk tal cual; ayer, walked con -ed; mañana, will walk: will adelante y el verbo sin cambios.', resuelve(c) { c.dia = 2; } },
      },
      16: {
        invita: 'Rosa empezó a vivir en Cali en 2015. Mueve el final de la barra: ¿la acción terminó o llega hasta hoy? Lee cómo cambia el verbo y llévala hasta hoy.',
        pon(T, c) {
          c.muestra('lin'); c.hasta = 0; T.ver(c.barra, true); T.ver(c.rayo, false); T.ver(c.hoy, true); c.caminante.position.x = -4.2;
          c.pone([['2015', -3.6], ['2017', -1.2], ['2019', 1.2], ['now', 3.6]]); T.camara([0, 5, 8], [0, 1, 0.4], 700);
          const fin = ['2017', '2019'];
          const pinta = v => {
            const x1 = -3.6 + v * 2.4; c.barra.scale.x = Math.max(0.2, x1 + 3.6); c.barra.position.x = (-3.6 + x1) / 2;
            T.color(c.barra, v === 3 ? 'd' : 'a');
            c.linEtq.texto(v === 3 ? 'She has lived in Cali since 2015.' : v === 0 ? 'She arrived in Cali in 2015.' : `She lived in Cali from 2015 to ${fin[v - 1]}.`);
            c.linNota.texto(v === 3 ? 'llega hasta hoy: has + participio' : 'terminó: pasado simple');
          };
          const pf = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.6, -1] });
          T.arrastra(pf, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hasta', texto: v => ['2015', '2017', '2019', 'now'][v], mapa: v => -3.6 + v * 2.4, al: v => { c.hasta = v; pinta(v); } });
        },
        meta: { cumple: c => c.hasta === 3, bien: 'Si llega hasta hoy, va has o have con participio y since: she has lived in Cali since 2015. Si terminó, pasado simple.', resuelve(c) { c.hasta = 3; } },
      },
      18: {
        invita: 'La barra azul es «I was cooking» y el rayo es «the phone rang». Mueve el rayo por la línea y lee la oración. Ponlo en medio de la barra.',
        pon(T, c) {
          c.muestra('lin'); c.golpe = 0; T.ver(c.hoy, false); T.ver(c.rayo, true); T.ver(c.barra, true); T.color(c.barra, 'a');
          c.barra.scale.x = 4; c.barra.position.x = -0.6; c.caminante.position.x = -4.2;   // la barra va de 6:30 a 8:30
          c.pone([['6:00', -3.6], ['7:00', -1.6], ['8:00', 0.4], ['9:00', 2.4]]); c.linNota.texto('');
          T.camara([0, 5, 8], [0, 1, 0], 700);
          T.arrastra(c.rayo, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'El teléfono', texto: v => ['6:00', '7:00', '8:00', '9:00'][v], mapa: v => -3.6 + v * 2, al: v => {
            c.golpe = v; const dentro = v === 1 || v === 2;
            c.linEtq.texto(dentro ? 'I was cooking when the phone rang.' : v === 0 ? 'The phone rang. Later I cooked.' : 'I cooked. Then the phone rang.');
            c.linNota.texto(dentro ? 'was + -ing: la larga; rang: la corta que interrumpe' : 'el rayo está fuera de la barra: nada se interrumpe');
          } });
        },
        meta: { cumple: c => c.golpe === 1 || c.golpe === 2, bien: 'Was cooking es lo que estaba pasando, la acción larga; rang es la corta que la interrumpe. When trae la corta.', resuelve(c) { c.golpe = 1; } },
      },
    },
    'icf-en-gramatica-2': {
      10: {
        invita: 'Tres cajas, una dentro de otra. Toca cada una, de la más grande a la más pequeña, y lee qué palabra le toca a cada tamaño.',
        pon(T, c) {
          c.muestra('caj'); c.zoom = 0; c.cajEtq.texto('in · on · at'); T.camara([-2, 5, 6.5], [-2, 0.8, 0], 700);
          const dice = { in: 'in May · in Colombia · in the box: lo grande o cerrado', on: 'on Monday · on the table: un día, una superficie', at: 'at 7:00 · at the bus stop: una hora, un punto' };
          c.nidos.forEach((b, k) => T.toca(b, () => {
            c.cajEtq.texto(dice[b.userData.p]); T.brillo(b, true, 'oro');
            if (k === c.zoom) c.zoom++;
          }));
          c.nidos.forEach(b => T.brillo(b, false));
        },
        meta: { cumple: c => c.zoom >= 3, bien: 'De lo más grande a lo más pequeño: in para el mes y el lugar cerrado, on para el día y la superficie, at para la hora y el punto.', resuelve(c) { c.zoom = 3; } },
      },
      15: {
        invita: 'Mueve los dos mandos: manzanas en el tazón y agua en la jarra. Lee qué palabra va con cada uno. Deja unas pocas manzanas y un poco de agua.',
        pon(T, c) {
          c.muestra('caj'); c.manz = 8; c.agua = 8; c.pinta(); T.camara([2.7, 4.5, 6.5], [2.7, 1, 0.6], 700);
          const pm = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 2.2] }), pa = T.esfera({ r: 0.2, c: 'b1', en: [0, 0.2, 2.8] });
          T.arrastra(pm, { eje: 'x', de: 1, a: 10, paso: 1, valor: 8, nombre: 'Manzanas', texto: v => `${v} apples`, mapa: v => 0.6 + v * 0.3, al: v => { c.manz = v; c.pinta(); } });
          T.arrastra(pa, { eje: 'x', de: 1, a: 10, paso: 1, valor: 8, nombre: 'Agua', texto: v => `${v} vasos`, mapa: v => 0.6 + v * 0.3, al: v => { c.agua = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cuenta[0] === 'a few' && c.cuenta[1] === 'a little', bien: 'Las manzanas se cuentan: many o a few. El agua se mide, no se cuenta: much o a little. Nunca «a few water».', resuelve(c) { c.manz = 2; c.agua = 2; c.pinta(); } },
      },
      19: {
        invita: 'Toca la ficha del medio para cambiar el conector, y toca una de las ideas para voltear el orden. Arma una oración con «so» y otra con «because» que tengan sentido.',
        pon(T, c) {
          c.muestra('ide'); c.orden = 0; c.con = 0; c.vistos = {}; c.pinta(); T.camara([0, 5, 7.5], [0, 0.8, 0], 700);
          T.toca(c.union, () => { c.con = c.con % 3 + 1; c.pinta(); if (c.con === 3) T.dice('Although anuncia algo que no se esperaba: aquí no hay sorpresa.'); });
          [c.fichaA, c.fichaB].forEach(f => T.toca(f, () => { c.orden = 1 - c.orden; c.pinta(); }));
        },
        meta: { cumple: c => !!(c.vistos.so && c.vistos.because), bien: 'So trae el resultado: I was hungry, so I ate. Because trae la causa: I ate because I was hungry. Al voltear el orden cambia el conector.', resuelve(c) { c.vistos = { so: true, because: true }; } },
      },
    },
    'icf-en-gramatica-3': {
      8: {
        invita: 'Sube y baja las torres A y B con los mandos y lee la comparación. Haz que A sea la más alta de las dos.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.alto = [2, 4, 3]; T.ver(c.torreG[2], false); c.pinta(); T.camara([-1.4, 5.5, 8], [-1.4, 1.6, 0], 700);
          [0, 1].forEach(k => {
            const p = T.esfera({ r: 0.2, c: k ? 'c1' : 'a1', en: [-3.4 + k * 2, 0, 0.3] });
            T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: c.alto[k], nombre: `Torre ${'AB'[k]}`, texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[k] = v; c.pinta(); } });
          });
        },
        meta: { cumple: c => c.alto[0] > c.alto[1], bien: 'Tall es corta: lleva -er y than. A is taller than B. Si fuera larga, como expensive, iría more: more expensive than.', resuelve(c) { c.alto[0] = 5; c.alto[1] = 3; c.pinta(); } },
      },
      10: {
        invita: 'Ahora deja las torres A y B del mismo alto con los mandos y mira qué frase aparece.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.alto = [2, 5, 3]; T.ver(c.torreG[2], false); c.pinta(); T.camara([-1.4, 5.5, 8], [-1.4, 1.6, 0], 700);
          [0, 1].forEach(k => {
            const p = T.esfera({ r: 0.2, c: k ? 'c1' : 'a1', en: [-3.4 + k * 2, 0, 0.3] });
            T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: c.alto[k], nombre: `Torre ${'AB'[k]}`, texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[k] = v; c.pinta(); } });
          });
        },
        meta: { cumple: c => c.alto[0] === c.alto[1], bien: 'As tall as es tan alta como: iguales. Con not, «not as tall as», es menos. Entre los dos «as» va la palabra sin -er.', resuelve(c) { c.alto[0] = 4; c.alto[1] = 4; c.pinta(); } },
      },
      14: {
        invita: 'Ahora son tres torres. Mueve la torre B con su mando y lee la frase: ya no se comparan dos, se escoge una entre todas. Haz que B gane.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'tres'; c.alto = [3, 2, 4]; T.ver(c.torreG[2], true); c.pinta(); T.camara([-1.4, 5.5, 8.5], [-1.4, 1.6, 0], 700);
          const p = T.esfera({ r: 0.2, c: 'c1', en: [-1.4, 0, 0.3] });
          T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Torre B', texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[1] = v; c.pinta(); } });
        },
        meta: { cumple: c => c.alto[1] > c.alto[0] && c.alto[1] > c.alto[2], bien: 'Para la primera de todas va the con -est: B is the tallest of all. Si es larga, the most; good cambia a the best.', resuelve(c) { c.alto[1] = 6; c.pinta(); } },
      },
      31: {
        invita: 'El jugo A cuesta 2.000 pesos. Mueve el precio del jugo B con el mando y lee la comparación. Busca el precio en que B cuesta el doble.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.precioB = 1000; c.pinta(); T.camara([3.7, 4, 6], [3.7, 1, 1.2], 700);
          const p = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 2.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Precio de B', texto: v => `${v}.000 pesos`, mapa: v => 2.4 + v * 0.45, al: v => { c.precioB = v * 1000; c.pinta(); } });
        },
        meta: { cumple: c => c.precioB === 4000, bien: 'B a 4.000 es «twice as expensive as» A, el doble. Mirado desde A: A cuesta «half the price», la mitad, o «A is cheaper than B».', resuelve(c) { c.precioB = 4000; c.pinta(); } },
      },
    },
  },
};
