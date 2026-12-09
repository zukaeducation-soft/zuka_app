// Maqueta 3D del mundo «Números, Conjuntos y Sucesiones» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Montajes sobre la misma mesa: la regla del museo de escalas (cada raya, diez veces la anterior), dos barras de fracción
// y décimos, las cifras de un número grande con su punto, dos círculos de un diagrama de Venn con fichas de personas, cuadrados
// de palillos, una escalera de columnas y un camino que se recorre por mitades. Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-numeros'] = {
  titulo: 'Regla de escalas, Venn, palillos y escaleras en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { ex: 1, k: 0, corre: 0, venn: 'cuenta', A: 10, B: 7, total: 20, cruce: 0, luz: [false, false, false, false], cuad: 1, lugar: 1, pasos: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);
    const pot = e => `10^{${e}}`;

    // --- regla del museo: rayas de 10^-7 a 10^6 metros ---
    const mus = c.mus = T.grupo();
    const M = e => -4.2 + (e + 7) * 0.62;
    T.caja({ t: [8.9, 0.1, 0.6], c: 'n1', en: [-0.17, 0.05, 0.6], dentro: mus });
    for (let e = -7; e <= 6; e++) {
      const r = T.caja({ t: [0.05, 0.16, 0.7], c: e === 0 ? 'blanco' : 'gris', en: [M(e), 0.12, 0.6], dentro: mus, sombra: false });
      if (e % 3 === 0) T.etiqueta(`$${pot(e)}$`, { obj: r, off: [0, 0, 0.75], cls: 'num' });
    }
    // piezas del museo: un virus, una persona y una montaña en su raya
    T.esfera({ r: 0.12, c: 'c', en: [M(-7), 0.3, -0.4], dentro: mus, etq: 'virus', etqOff: [0, 0.45, 0] });
    const per = T.grupo({ en: [M(0), 0, -0.4], dentro: mus });
    T.cilindro({ r: 0.16, h: 0.8, c: 'a', en: [0, 0.4, 0], dentro: per }); T.esfera({ r: 0.16, c: 'a1', en: [0, 0.95, 0], dentro: per });
    T.etiqueta('persona', { obj: per, off: [0, 1.4, 0], cls: 'num' });
    T.cono({ r: 0.7, h: 1.6, c: 'n1', en: [M(3), 0.8, -0.6], dentro: mus, etq: 'montaña', etqOff: [0, 1.2, 0] });
    c.hormiga = T.grupo({ en: [M(1), 0, 0.6], dentro: mus });
    [-0.14, 0, 0.14].forEach((x, i) => T.esfera({ r: i === 1 ? 0.08 : 0.1, c: 'd', en: [x, 0.25, 0], dentro: c.hormiga }));
    c.etqHo = T.etiqueta('', { obj: c.hormiga, off: [0, 0.75, 0], cls: 'grande' });

    // --- dos barras: dos quintos arriba, décimos abajo ---
    const fr = c.fr = T.grupo();
    const barra = (d, z, col) => Array.from({ length: d }, (_, i) => T.caja({ t: [8 / d - 0.08, 0.4, 0.9], c: col, en: [-4 + 8 / d * (i + 0.5), 0.25, z], dentro: fr, redondo: 0.15 }));
    c.quintos = barra(5, -1.3, 'gris'); c.decimos = barra(10, 0.3, 'gris');
    c.quintos.forEach((o, i) => { if (i < 2) { T.color(o, 'a'); o.position.y = 0.34; } });
    T.etiqueta('$\\tfrac{2}{5}$', { obj: ancla(fr, [-4.75, 0.5, -1.3]), cls: 'grande' });
    c.etqDe = T.etiqueta('', { obj: ancla(fr, [0, 1.6, 0.3]), cls: 'grande' });
    c.rf = riel(fr, 2);

    // --- notación científica: 7 200 000 y su punto ---
    const nc = c.nc = T.grupo();
    const D = i => -2.7 + i * 0.9;
    '7200000'.split('').forEach((t, i) => { const o = T.caja({ t: [0.72, 0.6, 0.72], c: i < 2 ? 'a' : 'gris', en: [D(i), 0.36, -0.4], dentro: nc, redondo: 0.18 }); T.etiqueta(t, { obj: o, off: [0, 0.55, 0], cls: 'grande' }); });
    c.punto = T.esfera({ r: 0.16, c: 'blanco', en: [D(6) + 0.45, 0.2, 0.2], dentro: nc });
    c.etqNc = T.etiqueta('', { obj: ancla(nc, [0, 2.2, -0.4]), cls: 'grande' });

    // --- Venn: dos aros y fichas de personas por zona (solo A, centro, solo B, afuera) ---
    const ven = c.ven = T.grupo();
    T.plano({ t: [9.6, 5.4], c: 'n1', en: [0, 0.02, -0.3], dentro: ven });
    [-1.1, 1.1].forEach((x, i) => { T.toro({ r: 2, grosor: 0.06, c: i ? 'c' : 'b', en: [x, 0.08, -0.3], rot: [Math.PI / 2, 0, 0], dentro: ven }); T.etiqueta(i ? 'B' : 'A', { obj: ancla(ven, [x + (i ? 1.6 : -1.6), 0.2, -2.3]), cls: 'grande' }); });
    const zonas = [{ x: -2.1, cols: 3, sep: 0.4 }, { x: 0, cols: 3, sep: 0.3 }, { x: 2.1, cols: 3, sep: 0.4 }, { x: 4.15, cols: 2, sep: 0.36 }];
    c.zonas = zonas.map(z => {
      const g = T.grupo({ en: [z.x, 0, -0.3], dentro: ven });
      const fichas = Array.from({ length: 12 }, (_, i) => T.cilindro({ r: 0.12, h: 0.22, c: 'gris', en: [((i % z.cols) - (z.cols - 1) / 2) * z.sep, 0.13, (Math.floor(i / z.cols) - 1.5) * z.sep], dentro: g }));
      return { g, fichas, etq: T.etiqueta('', { obj: g, off: [0, 0.9, 1.1], cls: 'num' }) };
    });
    c.zonas.forEach((z, i) => T.toca(z.g, () => { if (c.venn !== 'luz') return; c.luz[i] = !c.luz[i]; c.pinta(); }));
    c.etqVen = T.etiqueta('', { obj: ancla(ven, [0, 2.4, -2.6]), cls: 'grande' });
    c.rv = riel(ven, 2.7);

    // --- cuadrados de palillos ---
    const pal = c.pal = T.grupo();
    const L = 0.95, P0 = -2.85;
    c.hor = Array.from({ length: 12 }, (_, i) => { const k = i >> 1; return T.cilindro({ r: 0.05, h: L - 0.06, c: 'd', en: [P0 + (k + 0.5) * L, 0.1, -0.4 + (i % 2 ? L : 0) - L / 2], rot: [0, 0, Math.PI / 2], dentro: pal }); });
    c.ver_ = Array.from({ length: 7 }, (_, k) => T.cilindro({ r: 0.05, h: L - 0.06, c: 'd', en: [P0 + k * L, 0.1, -0.4], rot: [Math.PI / 2, 0, 0], dentro: pal }));
    c.etqPa = T.etiqueta('', { obj: ancla(pal, [0, 1.8, -0.4]), cls: 'grande' });
    c.rp = riel(pal, 2.2);

    // --- escalera: columnas de una sucesión ---
    const esc = c.esc = T.grupo();
    c.columnas = Array.from({ length: 10 }, (_, i) => T.caja({ t: [0.6, 1, 0.6], c: 'b', en: [-4 + i * 0.85, 0.5, -0.6], dentro: esc, redondo: 0.1 }));
    c.etqCo = T.etiqueta('', { obj: ancla(esc, [0, 4, -0.6]), cls: 'grande' });
    c.etqTop = T.etiqueta('', { obj: c.columnas[0], off: [0, 0.6, 0], cls: 'num' });
    c.re = riel(esc, 2.2);

    // --- camino por mitades hasta la meta ---
    const cam = c.cam = T.grupo();
    T.caja({ t: [8, 0.06, 0.7], c: 'n1', en: [0, 0.03, -0.4], dentro: cam, sombra: false });
    const meta = T.grupo({ en: [4, 0, -0.4], dentro: cam });
    T.cilindro({ r: 0.04, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: meta }); T.caja({ t: [0.6, 0.4, 0.04], c: 'd', en: [0.32, 1.4, 0], dentro: meta });
    T.etiqueta('meta', { obj: meta, off: [0, 1.9, 0], cls: 'num' });
    c.tramos = Array.from({ length: 6 }, (_, i) => T.caja({ t: [1, 0.12, 0.6], c: i % 2 ? 'c' : 'b', en: [0, 0.1, -0.4], dentro: cam, redondo: 0.2 }));
    c.caminante = T.esfera({ r: 0.22, c: 'a', en: [-4, 0.35, -0.4], dentro: cam });
    c.etqCa = T.etiqueta('', { obj: c.caminante, off: [0, 0.7, 0], cls: 'grande' });
    c.rc = riel(cam, 2.2);

    function pinta() {
      // museo
      c.hormiga.position.x = M(c.ex);
      c.etqHo.texto(`$${pot(c.ex)}$ m`);
      // décimos
      c.decimos.forEach((o, i) => { T.color(o, i < c.k ? 'c' : 'gris'); o.position.y = i < c.k ? 0.34 : 0.25; });
      c.etqDe.texto(`$\\tfrac{${c.k}}{10} = ${(c.k / 10).toFixed(1)}$`);
      // notación científica
      c.punto.position.x = D(6 - c.corre) + 0.45;
      c.etqNc.texto(`$${+(7200000 / 10 ** c.corre).toFixed(6)} \\cdot ${pot(c.corre)}$`);
      // Venn
      const n = c.venn === 'cuenta' ? [c.A - c.cruce, c.cruce, c.B - c.cruce, c.total ? c.total - (c.A + c.B - c.cruce) : 0] : [6, 4, 3, 7];
      c.zonas.forEach((z, i) => {
        z.fichas.forEach((o, j) => { T.ver(o, j < n[i]); T.color(o, c.venn === 'luz' ? (c.luz[i] ? 'd' : 'gris') : ['b', 'd', 'c', 'gris'][i]); });
        z.etq.texto(String(n[i]));
      });
      if (c.venn === 'luz') c.etqVen.texto(c.luz[0] && c.luz[1] && c.luz[2] && !c.luz[3] ? '$A \\cup B$' : 'enciende zonas');
      else c.etqVen.texto(`$${c.A} + ${c.B} - ${c.cruce} = ${c.A + c.B - c.cruce}$ adentro`);
      // palillos
      c.hor.forEach((o, i) => T.ver(o, (i >> 1) < c.cuad));
      c.ver_.forEach((o, k) => T.ver(o, k <= c.cuad));
      c.etqPa.texto(`${c.cuad} ${c.cuad === 1 ? 'cuadrado' : 'cuadrados'}: $1 + 3 \\cdot ${c.cuad} = ${1 + 3 * c.cuad}$ palillos`);
      // escalera: 4, 10, 16… (sube 6)
      c.columnas.forEach((o, i) => { const v = 4 + 6 * i, hay = i < c.lugar; T.ver(o, hay); o.scale.y = v * 0.055; o.position.y = v * 0.0275; T.color(o, i === c.lugar - 1 ? 'd' : 'b'); });
      const top = c.columnas[c.lugar - 1];
      c.etqTop.obj = top; c.etqTop.off = [0, (4 + 6 * (c.lugar - 1)) * 0.0275 + 0.35, 0];
      c.etqTop.texto(String(4 + 6 * (c.lugar - 1)));
      c.etqCo.texto(`lugar ${c.lugar}: $4 + ${c.lugar - 1} \\cdot 6 = ${4 + 6 * (c.lugar - 1)}$`);
      // camino por mitades
      let x = 0;
      c.tramos.forEach((o, i) => { const l = 1 / 2 ** (i + 1), hay = i < c.pasos; T.ver(o, hay); if (hay) { o.scale.x = Math.max(0.01, l * 8 - 0.04); o.position.x = -4 + (x + l / 2) * 8; x += l; } });
      c.caminante.position.x = -4 + (1 - 1 / 2 ** c.pasos) * 8;
      c.etqCa.texto(c.pasos ? `$\\tfrac{${2 ** c.pasos - 1}}{${2 ** c.pasos}}$` : '0');
    }
    c.pinta = pinta;
    const todos = ['mus', 'fr', 'nc', 'ven', 'pal', 'esc', 'cam'];
    c.muestra = cual => todos.forEach(k => T.ver(c[k], k === cual));
    c.riel = enRiel; c.M = M; c.D = D;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-numeros-1': {
      1: {
        invita: 'En esta regla cada raya vale diez veces la anterior y la persona mide cerca de un metro. Arrastra la hormiga a su raya: mide unas milésimas de metro.',
        pon(T, c) {
          c.muestra('mus'); c.ex = 1; c.pinta(); T.camara([0, 5.5, 8], [0, 0.5, 0.2], 700);
          T.arrastra(c.hormiga, { eje: 'x', de: -7, a: 6, paso: 1, valor: 1, nombre: 'Raya de la hormiga', texto: v => `10 a la ${v}`, mapa: c.M, al: v => { c.ex = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ex === -3, bien: 'Una milésima de metro, 0.001, está tres saltos de × 10 por debajo del metro. En la misma regla caben un virus y una montaña.', resuelve(c) { c.ex = -3; c.pinta(); } },
      },
      3: {
        invita: 'Arriba hay dos quintos de una barra. La de abajo está partida en décimos: mueve el mando hasta cubrir lo mismo y lee el decimal.',
        pon(T, c) {
          c.muestra('fr'); c.k = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, -0.3], 700);
          T.arrastra(c.rf, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Décimos que tomas', texto: v => `${v} décimos`, mapa: v => c.riel(v, 0, 10), al: v => { c.k = v; c.pinta(); } });
        },
        meta: { cumple: c => c.k === 4, bien: 'Dos quintos son cuatro décimos: 0.4, o 40 de cada 100. Es el mismo número escrito de tres formas.', resuelve(c) { c.k = 4; c.pinta(); } },
      },
      7: {
        invita: 'El número es 7 200 000. Arrastra el punto hacia la izquierda, lugar por lugar, hasta dejar una sola cifra antes de él, y mira el exponente.',
        pon(T, c) {
          c.muestra('nc'); c.corre = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.6, -0.2], 700);
          T.arrastra(c.punto, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Lugares que corre el punto', texto: v => `${v} lugares`, mapa: v => c.D(6 - v) + 0.45, al: v => { c.corre = v; c.pinta(); } });
        },
        meta: { cumple: c => c.corre === 6, bien: 'Seis lugares: 7 200 000 = 7.2 · 10⁶. Adelante queda un número entre 1 y 10, y el exponente cuenta los lugares que corrió el punto.', resuelve(c) { c.corre = 6; c.pinta(); } },
      },
    },
    'icf-ma-numeros-2': {
      2: {
        invita: 'Hay 20 personas: 10 en A, 7 en B, y dentro de los círculos solo caben 13. Mueve el mando de los que están en los dos hasta que todo cuadre.',
        pon(T, c) {
          c.muestra('ven'); c.venn = 'cuenta'; c.A = 10; c.B = 7; c.total = 20; c.cruce = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 7, paso: 1, valor: 0, nombre: 'Personas en los dos', texto: v => `${v} en el centro`, mapa: v => c.riel(v, 0, 7), al: v => { c.cruce = v; c.pinta(); } });
        },
        meta: { cumple: c => c.A + c.B - c.cruce === 13, bien: 'Cuatro van al centro: quedan 6 solo en A, 3 solo en B y 7 afuera. Se llena del centro hacia afuera.', resuelve(c) { c.cruce = 4; c.pinta(); } },
      },
      4: {
        invita: 'Toca los grupos de fichas para encenderlos o apagarlos. Deja encendidos solo los que están en A o en B, sin dejar a nadie por fuera.',
        pon(T, c) { c.muestra('ven'); c.venn = 'luz'; c.luz = [false, false, false, false]; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700); },
        meta: { cumple: c => c.luz[0] && c.luz[1] && c.luz[2] && !c.luz[3], bien: 'Eso es la unión, A ∪ B: los que están en alguno de los dos. El centro solo, los dos a la vez, sería la intersección.', resuelve(c) { c.luz = [true, true, true, false]; c.pinta(); } },
      },
      6: {
        invita: 'Doce cantan y nueve bailan, y en total 16 personas hacen algo. Mueve el mando de los que hacen las dos cosas hasta que adentro haya 16.',
        pon(T, c) {
          c.muestra('ven'); c.venn = 'cuenta'; c.A = 12; c.B = 9; c.total = 0; c.cruce = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Cantan y bailan', texto: v => `${v} en el centro`, mapa: v => c.riel(v, 0, 9), al: v => { c.cruce = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cruce === 5, bien: 'Cinco hacen las dos cosas: al sumar 12 + 9 = 21 se contaron dos veces. Se quitan una vez: 21 − 5 = 16.', resuelve(c) { c.cruce = 5; c.pinta(); } },
      },
    },
    'icf-ma-numeros-3': {
      0: {
        invita: 'Con palillos se arman cuadrados en fila, pegados. Mueve el mando para agregar cuadrados hasta usar exactamente 13 palillos.',
        pon(T, c) {
          c.muestra('pal'); c.cuad = 1; c.pinta(); T.camara([0, 7, 6.5], [0, 0.2, -0.4], 700);
          T.arrastra(c.rp, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Cuadrados', texto: v => `${v} cuadrados`, mapa: v => c.riel(v, 1, 6), al: v => { c.cuad = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cuad === 4, bien: 'Cuatro cuadrados: el primero usa 4 y cada uno nuevo suma 3, porque comparte un lado. 1 + 3 · 4 = 13.', resuelve(c) { c.cuad = 4; c.pinta(); } },
      },
      2: {
        invita: 'Esta escalera empieza en 4 y cada columna sube 6. Mueve el mando para agregar columnas hasta la que mide 58 y cuenta los saltos que diste.',
        pon(T, c) {
          c.muestra('esc'); c.lugar = 1; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, -0.4], 700);
          T.arrastra(c.re, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Lugar', texto: v => `lugar ${v}`, mapa: v => c.riel(v, 1, 10), al: v => { c.lugar = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lugar === 10, bien: 'El 58 está en el lugar 10: desde el 4 se dieron 9 saltos de 6, uno menos que el lugar. 4 + 9 · 6 = 58.', resuelve(c) { c.lugar = 10; c.pinta(); } },
      },
      6: {
        invita: 'Cada paso recorre la mitad de lo que falta para llegar a la meta. Mueve el mando, paso a paso, hasta haber recorrido siete octavos del camino.',
        pon(T, c) {
          c.muestra('cam'); c.pasos = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.4, -0.2], 700);
          T.arrastra(c.rc, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Pasos', texto: v => `${v} pasos`, mapa: v => c.riel(v, 0, 6), al: v => { c.pasos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pasos === 3, bien: 'Un medio, tres cuartos, siete octavos: cada paso se acerca más a 1 sin pasarse nunca. Ese 1 es el límite.', resuelve(c) { c.pasos = 3; c.pinta(); } },
      },
    },
  },
};
