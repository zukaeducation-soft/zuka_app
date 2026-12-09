// Maqueta 3D del mundo «Poder y modelos de sociedad» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto
// arma su pieza sobre la mesa: tres herramientas que hacen obedecer, el edificio del Estado con su balcón de gobierno, un
// tablero de legal y legítimo, la maqueta de una casa que se simplifica, un dial de cuatro lógicas que reparte y una carrera
// con líneas de salida distintas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

  TRES.escenas['icf-sc-modelos'] = {
    titulo: 'Poder y modelos en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-modelos-1': {
        // Tres maneras de lograr que alguien haga algo.
        0: {
          invita: 'Alguien quiere que esta persona cargue la caja. Toca cada herramienta, el garrote, la moneda y la insignia, y lee por qué la persona obedece en cada caso.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const caja = T.caja({ t: [0.8, 0.6, 0.8], c: 'n1', en: [2.6, 0.3, -0.8], dentro: g, redondo: 0.15 });
            const quien = persona(T, g, [0.2, 0, -0.8], 'a1', 1.3);
            const lee = T.etiqueta('', { obj: caja, off: [-1.4, 2.4, 0], cls: 'grande' });
            const herr = [
              { n: 'garrote', por: 'Obedece por miedo al castigo: fuerza', haz: gr => T.cilindro({ r: 0.1, r2: 0.2, h: 1.1, c: 'gris', en: [0, 0.2, 0], rot: [0, 0, 1.3], dentro: gr }) },
              { n: 'moneda', por: 'Lo hace porque le pagan: dinero', haz: gr => T.cilindro({ r: 0.38, h: 0.12, c: 'd', en: [0, 0.1, 0], dentro: gr }) },
              { n: 'insignia', por: 'Reconoce que quien pide tiene derecho a mandar: autoridad', haz: gr => T.toro({ r: 0.3, grosor: 0.09, c: 'b', en: [0, 0.4, 0], dentro: gr }) },
            ];
            herr.forEach((h, k) => {
              const gr = T.grupo({ en: [-3 + k * 1.6, 0, 1.5], dentro: g });
              T.cilindro({ r: 0.55, h: 0.12, c: 'a3', en: [0, 0.06, 0], dentro: gr });
              h.haz(gr);
              T.etiqueta(h.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, async () => {
                a.probadas.add(k); lee.texto(h.por);
                await T.anima(quien, { en: [2.0, 0, -0.8] }, 500);
                await T.anima(caja, { en: [2.6, 0.9, -0.8] }, 350, { resorte: true });
                await T.anima(caja, { en: [2.6, 0.3, -0.8] }, 350);
                T.anima(quien, { en: [0.2, 0, -0.8] }, 500);
              });
            });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size === 3, bien: 'Las tres logran que la persona actúe, pero la obediencia sale de lugares distintos: miedo, pago o reconocimiento. Solo la última es autoridad.', resuelve(c) { [0, 1, 2].forEach(k => c.a.probadas.add(k)); } },
        },
        // Estado, gobierno y nación.
        2: {
          invita: 'Mueve el mando del tiempo: cada cuatro años hay elecciones. Mira qué cambia en el balcón y qué sigue igual en el edificio y en la gente de la plaza.',
          pon(T, c) {
            const a = c.a = { anios: 0 };
            const g = T.grupo(); mesa(T, g);
            const ed = T.grupo({ en: [0, 0, -1.4], dentro: g });
            T.caja({ t: [5, 0.3, 2], c: 'gris', en: [0, 0.15, 0], dentro: ed });
            for (let k = 0; k < 6; k++) T.cilindro({ r: 0.15, h: 2, c: 'blanco', en: [-2 + k * 0.8, 1.3, 0.8], dentro: ed });
            T.caja({ t: [5.2, 0.35, 2.2], c: 'gris', en: [0, 2.45, 0], dentro: ed });
            T.etiqueta('Estado: ministerios, leyes y jueces', { obj: ed, off: [0, 3.3, 0] });
            const balcon = T.grupo({ en: [0, 2.6, 0.2], dentro: ed });
            const gob = [-0.6, 0, 0.6].map(x => persona(T, balcon, [x, 0, 0], 'a', 0.9));
            const eGob = T.etiqueta('', { obj: balcon, off: [0, 1.3, 0.9] });
            // la nación: gente en la plaza con su bandera
            for (let k = 0; k < 9; k++) persona(T, g, [-3.2 + (k % 5) * 1.5 + (k > 4 ? 0.7 : 0), 0, 1.1 + (k > 4 ? 0.8 : 0)], 'c', 0.8);
            const asta = T.cilindro({ r: 0.04, h: 2, c: 'gris', en: [3.9, 1, 1.4], dentro: g });
            T.caja({ t: [0.8, 0.5, 0.04], c: 'b', en: [4.3, 1.75, 1.4], dentro: g });
            T.etiqueta('Nación: historia y lengua compartidas', { obj: asta, off: [-1.5, 1.6, 0] });
            const cols = ['a', 'd', 'b', 'c1'];
            riel(T, g, { x0: -3, x1: 0, z: 2.6, de: 0, a: 12, paso: 4, valor: 0, nombre: 'Años', texto: v => `${v} años`, al: v => {
              a.anios = v; const n = v / 4;
              gob.forEach(p => T.color(p, cols[n % cols.length]));
              eGob.texto(n ? `Gobierno: cambió ${n === 1 ? 'una vez' : `${n} veces`}` : 'Gobierno: los elegidos de hoy');
              T.anima(balcon, { en: [0, 2.6, 0.2 + (n % 2) * 0.01] }, 300, { resorte: true });
            } });
            T.camara([0, 5.5, 9], [0, 1.4, -0.4], 800);
          },
          meta: { cumple: c => c.a.anios >= 8, bien: 'Cambiaron los que gobiernan y el edificio siguió en pie: el gobierno cambia con las elecciones, el Estado continúa y la nación es la gente que comparte historia.', resuelve(c) { c.a.anios = 8; } },
        },
        // El tablero de legal y legítimo.
        8: {
          invita: 'Mueve la ficha con los dos mandos: uno dice si cumplió la norma y el otro cuánta gente lo acepta. Busca la casilla de un gobierno que siguió las reglas y aun así no convence.',
          pon(T, c) {
            const a = c.a = { legal: 0, acepta: 100 };
            const g = T.grupo(); mesa(T, g);
            const cas = [
              { x: 0, z: 0, t: 'Ni legal ni legítimo: solo fuerza' }, { x: 1, z: 0, t: 'Legal, pero poco legítimo' },
              { x: 0, z: 1, t: 'Legítimo sin ser legal' }, { x: 1, z: 1, t: 'Legal y legítimo' },
            ];
            const X = l => -1.4 + l * 2.8, Z = p => 1.4 - p / 100 * 2.8;
            const placas = cas.map(k => { const p = T.caja({ t: [2.6, 0.12, 2.6], c: 'a3', en: [X(k.x), 0.06, k.z ? -1.4 : 1.4], dentro: g, redondo: 0.1 }); p.userData.e = T.etiqueta(k.t, { obj: p, off: [0, 0.2, 1] }); return p; });
            const eX = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 0.1, 3], dentro: g });
            T.etiqueta('← no cumple la norma · sí la cumple →', { obj: eX, off: [0, 0, 0], cls: 'eje' });
            const eZ = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [-3.6, 0.1, 0], dentro: g });
            T.etiqueta('↑ mucha gente lo acepta · poca ↓', { obj: eZ, off: [0, 0, 0], cls: 'eje' });
            const ficha = T.cilindro({ r: 0.45, h: 0.4, c: 'b', en: [X(0), 0.32, Z(100)], dentro: g });
            const pinta = () => {
              T.anima(ficha, { en: [X(a.legal), 0.32, Z(a.acepta)] }, 400, { resorte: true });
              const k = cas.findIndex(q => q.x === a.legal && q.z === (a.acepta >= 50 ? 1 : 0));
              placas.forEach((p, j) => T.color(p, j === k ? 'b1' : 'a3'));
            };
            // dos perillas: una a la derecha (norma) y otra al fondo (aceptación)
            const p1 = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 2], c: 'gris', en: [3.6, 0.05, 0], dentro: g });
            T.arrastra(p1, { eje: 'z', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Cumple la norma', texto: v => (v ? 'sí' : 'no'), mapa: v => 0.9 - v * 1.8, al: v => { a.legal = v; pinta(); } });
            const p2 = T.esfera({ r: 0.24, c: 'blanco', en: [4.4, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 3], c: 'gris', en: [4.4, 0.05, 0], dentro: g });
            T.arrastra(p2, { eje: 'z', de: 0, a: 100, paso: 25, valor: 100, nombre: 'Gente que lo acepta', texto: v => `${v} %`, mapa: v => 1.4 - v / 100 * 2.8, al: v => { a.acepta = v; pinta(); } });
            T.camara([0.6, 8, 6], [0.4, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.legal === 1 && c.a.acepta <= 25, bien: 'Legal, pero poco legítimo: cumplió la norma y la gente no lo acepta. Legal y legítimo no siempre van juntos, y a veces faltan los dos.', resuelve(c) { c.a.legal = 1; c.a.acepta = 0; } },
        },
      },
      'icf-sc-modelos-2': {
        // La maqueta de una casa que se simplifica.
        0: {
          invita: 'Esta maqueta trae tubos, cables y muebles. Baja el mando del detalle hasta quitarlo todo y mira si todavía puedes saber cuántos cuartos caben.',
          pon(T, c) {
            const a = c.a = { det: 3 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [6, 0.1, 4], c: 'blanco', en: [0, 0.05, -0.3], dentro: g });
            [[0, -2.3, 6, 0.15], [0, 1.7, 6, 0.15]].forEach(([x, z, w, d]) => T.caja({ t: [w, 1, d], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [[-3, -0.3], [3, -0.3]].forEach(([x, z]) => T.caja({ t: [0.15, 1, 4], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [-1, 1].forEach(x => T.caja({ t: [0.1, 0.8, 4], c: 'a1', en: [x, 0.4, -0.3], dentro: g }));
            const cuartos = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 1.4, -0.3], dentro: g });
            T.etiqueta('Tres cuartos: caben', { obj: cuartos, off: [0, 0.9, 0], cls: 'grande' });
            // capas de detalle: muebles (1), cables (2), tubos (3)
            const capas = [1, 2, 3].map(() => T.grupo({ dentro: g }));
            [[-2, -1], [0, 0.6], [2, -1.2]].forEach(([x, z]) => { T.caja({ t: [0.9, 0.35, 0.6], c: 'c', en: [x, 0.25, z], dentro: capas[0] }); T.caja({ t: [0.5, 0.5, 0.5], c: 'b', en: [x + 0.4, 0.3, z + 0.9], dentro: capas[0] }); });
            T.tubo([[-2.8, 0.85, -2.1], [-1, 0.85, -2.1], [1, 0.85, -2.1], [2.8, 0.85, -2.1], [2.8, 0.85, 1.5]], { r: 0.04, c: 'oro', dentro: capas[1] });
            T.tubo([[-2.8, 0.2, 1.5], [0, 0.2, 1.5], [0, 0.2, -0.3], [2.6, 0.2, -0.3]], { r: 0.08, c: 'a', dentro: capas[2] });
            const lee = T.etiqueta('', { obj: cuartos, off: [0, 1.7, 0] });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 3, valor: 3, nombre: 'Detalle', texto: v => ['solo paredes', 'con muebles', 'con muebles y cables', 'todo'][v], al: v => {
              a.det = v; capas.forEach((cp, k) => T.ver(cp, v > k));
              lee.texto(v ? 'Con más detalle' : 'Sin tubos ni cables');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.det === 0, bien: 'Sin tubos ni cables, la maqueta todavía deja ver si caben los cuartos. Un modelo simplifica para pensar algo mejor, y lo que deja por fuera también importa.', resuelve(c) { c.a.det = 0; } },
        },
        // El dial de las cuatro lógicas y cómo reparte cada una.
        4: {
          invita: 'Gira el dial con el mando por las cuatro lógicas sobre lo que debe hacer el Estado. Mira cómo cambia el reparto entre estas cuatro personas en cada una.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const logicas = [
              { n: 'Libertad: cada quien decide y se queda con lo que produce', b: [2.8, 1.7, 1, 0.5], comun: 0 },
              { n: 'Igualdad: el Estado reparte para acortar diferencias', b: [1.7, 1.5, 1.3, 1.1], comun: 0 },
              { n: 'Propiedad común: lo principal es de todos', b: [0.5, 0.5, 0.5, 0.5], comun: 2.4 },
              { n: 'Comunidad: el grupo y sus costumbres deciden', b: [1.2, 1.2, 1.2, 1.2], comun: 1 },
            ];
            const dial = T.grupo({ en: [-3, 0, 0.6], dentro: g });
            ['a', 'b', 'c', 'd'].forEach((col, k) => T.caja({ t: [0.9, 0.2, 0.9], c: col, en: [Math.cos(k * Math.PI / 2) * 0.7, 0.1, -Math.sin(k * Math.PI / 2) * 0.7], dentro: dial, redondo: 0.2 }));
            const aguja = T.grupo({ en: [-3, 0.35, 0.6], dentro: g });
            T.caja({ t: [1.3, 0.1, 0.14], c: 'blanco', en: [0.5, 0, 0], dentro: aguja });
            const barras = [0, 1, 2, 3].map(k => { const p = persona(T, g, [0 + k * 1.1, 0, -1.6], 'a1', 0.8); const b = T.caja({ t: [0.6, 1, 0.6], c: 'b', en: [k * 1.1, 0.5, -0.6], dentro: g }); return { p, b }; });
            const comun = T.cilindro({ r: 0.6, h: 1, c: 'd', en: [1.65, 0.5, 1.4], dentro: g });
            const eCom = T.etiqueta('de todos', { obj: comun, off: [0, 1.6, 0] });
            const lee = T.etiqueta('', { obj: comun, off: [0, 3.6, -2.4], cls: 'grande' });
            riel(T, g, { x0: -4, x1: -2, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Lógica', texto: v => ['libertad', 'igualdad', 'propiedad común', 'comunidad'][v], al: v => {
              a.vistas.add(v); const L = logicas[v];
              T.anima(aguja, { rot: [0, v * Math.PI / 2, 0] }, 500, { resorte: true });
              barras.forEach(({ b }, k) => T.anima(b, { esc: [1, L.b[k], 1], en: [k * 1.1, L.b[k] / 2, -0.6] }, 600, { resorte: true }));
              T.anima(comun, { esc: [1, Math.max(0.01, L.comun), 1], en: [1.65, Math.max(0.01, L.comun) / 2, 1.4] }, 600);
              eCom.ver(L.comun > 0); lee.texto(L.n);
            } });
            T.camara([0, 6.5, 8], [0.2, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 4, bien: 'Cada lógica responde distinto quién decide y cómo se reparte, y cada una recibe críticas serias. En la realidad casi siempre se mezclan.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistas.add(k)); } },
        },
        // Igualdad de oportunidades: la línea de salida.
        8: {
          invita: 'Tres corredores arrancan desde líneas distintas y corren igual de rápido. Mueve el mando de las becas hasta que nadie arranque con desventaja y mira qué pasa en la salida.',
          pon(T, c) {
            const a = c.a = { becas: 0 };
            const g = T.grupo(); mesa(T, g);
            const carriles = [-1.4, 0, 1.4], salida0 = [-1.4, -3, -4.4];
            carriles.forEach(z => T.caja({ t: [9.4, 0.04, 1.2], c: 'a3', en: [0, 0.02, z], dentro: g }));
            T.caja({ t: [0.1, 0.06, 4.2], c: 'blanco', en: [4.4, 0.05, 0], dentro: g });
            const meta = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [4.4, 0.5, -2.3], dentro: g });
            T.etiqueta('llegada', { obj: meta, off: [0, 0, 0] });
            const corr = carriles.map((z, k) => persona(T, g, [salida0[k], 0, z], ['b', 'c', 'd'][k], 1.1));
            const lineas = carriles.map((z, k) => T.caja({ t: [0.08, 0.05, 1.1], c: 'blanco', en: [salida0[k] - 0.3, 0.04, z], dentro: g }));
            const lee = T.etiqueta('', { obj: meta, off: [-4, 2.4, 0], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 0, a: 3, paso: 1, valor: 0, nombre: 'Becas', texto: v => ['ninguna', 'pocas', 'bastantes', 'para quien lo necesita'][v], al: v => {
              a.becas = v;
              carriles.forEach((z, k) => { const x = salida0[k] + (salida0[0] - salida0[k]) * v / 3; T.anima(corr[k], { en: [x, 0, z] }, 600); T.anima(lineas[k], { en: [x - 0.3, 0.04, z] }, 600); });
              lee.texto(v === 3 ? 'Todos salen de la misma línea' : 'Unos salen con ventaja');
            } });
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.becas === 3, bien: 'Con las becas nadie arranca con desventaja: eso es igualdad de oportunidades. La igualdad de resultados miraría la llegada, con algo como un ingreso mínimo.', resuelve(c) { c.a.becas = 3; } },
        },
      },
    },
  };
})();
