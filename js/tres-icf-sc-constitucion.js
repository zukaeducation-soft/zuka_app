// Maqueta 3D del mundo «La Constitución» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: un edificio del poder sobre la placa de la Constitución, con tres columnas (las ramas) y tres lámparas que
// vigilan (los órganos de control). Lección 2: una mesa de herramientas para reclamar derechos y un calendario de la tutela.
// Lo de cada acto (personas, casos, mandos) se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-constitucion'] = {
    titulo: 'El poder y los derechos en 3D: arrastra para girar, toca las columnas, las lámparas y las herramientas',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { subidos: 0, ramas: {}, lamparas: {}, vistos: {}, casos: 0, dia: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- edificio del poder: placa de la Constitución, tres columnas y techo ---
      const poder = c.poder = T.grupo();
      c.placa = T.caja({ t: [6, 0.25, 3], c: 'a1', en: [0, 0.13, -0.4], dentro: poder, redondo: 0.15 });
      T.etiqueta('Constitución de 1991', { obj: c.placa, off: [0, 0.1, 1.75] });
      c.columnas = ['legislativa', 'ejecutiva', 'judicial'].map((n, k) => {
        const col = T.cilindro({ r: 0.32, h: 2.2, c: ['a', 'b', 'c'][k], en: [-1.8 + k * 1.8, 1.35, -1.1], dentro: poder });
        T.etiqueta(n, { obj: col, off: [0, -0.4, 0.6] });
        return col;
      });
      T.caja({ t: [5, 0.3, 1.2], c: 'n1', en: [0, 2.6, -1.1], dentro: poder, redondo: 0.2 });

      // --- órganos de control: lámparas que apuntan a dinero, conducta y derechos ---
      const control = c.control = T.grupo();
      c.blancos = [];
      const monedas = T.grupo({ en: [-3, 0, 1.6], dentro: control });
      for (let k = 0; k < 4; k++) T.cilindro({ r: 0.35, h: 0.1, c: 'd', en: [0, 0.06 + k * 0.11, 0], dentro: monedas });
      T.etiqueta('dinero público', { obj: monedas, off: [0, 0.8, 0.4] });
      const func = persona(T, [0, 0, 1.6], 'n1', control);
      T.caja({ t: [0.5, 0.35, 0.1], c: 'blanco', en: [0.28, 0.35, 0.15], dentro: func });
      T.etiqueta('funcionario', { obj: func, off: [0, 1.15, 0.4] });
      const escudo = T.cilindro({ r: 0.4, h: 0.12, c: 'c', en: [3, 0.5, 1.6], rot: [Math.PI / 2, 0, 0], dentro: control });
      T.etiqueta('derechos', { obj: escudo, off: [0, 0.8, 0.4] });
      c.blancos = [[-3, 0.4, 1.6], [0, 0.6, 1.6], [3, 0.5, 1.6]];

      c.muestra = cual => { T.ver(poder, cual === 'poder' || cual === 'todo'); T.ver(control, cual === 'todo'); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-constitucion-1': {
        4: {
          invita: 'Toca a cada persona para subirla a la placa de las reglas más altas del país. ¿Queda alguien por fuera, aunque mande mucho?',
          pon(T, c) {
            c.muestra('poder'); c.subidos = 0;
            const gente = [['ciudadana', 'b'], ['alcalde', 'a'], ['jueza', 'c'], ['presidente', 'd']];
            gente.forEach(([n, col], k) => {
              const p = persona(T, [-3.6 + k * 2.4, 0, 2.2], col);
              const e = T.etiqueta(n, { obj: p, off: [0, 1.1, 0] });
              let arriba = false;
              T.toca(p, () => {
                if (arriba) return; arriba = true; c.subidos++;
                T.anima(p, { en: [-2.1 + k * 1.4, 0.26, 0.6] }, 600, { resorte: true });
                e.texto(`${n} · bajo la Constitución`);
                T.dice(c.subidos === 4 ? 'Los cuatro quedaron sobre la placa: nadie está por encima de esas reglas.' : 'Sube. Las reglas más altas también la obligan.');
              });
            });
            T.camara([0, 6, 8.5], [0, 0.6, 0.4], 700);
          },
          meta: { cumple: c => c.subidos === 4, bien: 'Todos quedan bajo la Constitución: quien vota y también quien gobierna o juzga. Es como el reglamento de un torneo, que obliga a jugadores y árbitros.', resuelve(c) { c.subidos = 4; } },
        },
        10: {
          invita: 'Este edificio se sostiene en tres columnas. Toca cada una para ver qué hace, y piensa qué pasaría si una sola persona tuviera las tres.',
          pon(T, c) {
            c.muestra('poder'); c.ramas = {};
            const tareas = ['hace las leyes', 'gobierna y hace cumplir las leyes', 'resuelve conflictos según la ley'];
            const lee = T.etiqueta('', { en: [0, 3.5, -1.1], cls: 'grande' });
            c.columnas.forEach((col, k) => {
              T.brillo(col, false);
              T.toca(col, () => {
                c.ramas[k] = true; c.columnas.forEach((o, j) => T.brillo(o, j === k, 'blanco'));
                lee.texto(`rama ${['legislativa', 'ejecutiva', 'judicial'][k]}: ${tareas[k]}`);
                if (Object.keys(c.ramas).length === 3) T.dice('Tres tareas separadas: si alguien las tuviera todas, nadie podría frenarlo.');
              });
            });
            T.camara([0, 4.5, 7.5], [0, 1.3, -0.6], 700);
          },
          meta: { cumple: c => Object.keys(c.ramas).length === 3, bien: 'La legislativa hace las leyes, la ejecutiva gobierna y la judicial resuelve conflictos. Separadas, cada una frena a las otras.', resuelve(c) { c.ramas = { 0: true, 1: true, 2: true }; } },
        },
        16: {
          invita: 'Tres lámparas vigilan el edificio sin gobernar. Toca cada una y mira hacia dónde apunta su luz: ¿qué revisa cada una?',
          pon(T, c) {
            c.muestra('todo'); c.lamparas = {};
            c.columnas.forEach(o => T.brillo(o, false));
            const nombres = ['Contraloría', 'Procuraduría', 'Defensoría'], que = ['sigue el dinero público', 'investiga la conducta del funcionario', 'acompaña al ciudadano en sus derechos'];
            nombres.forEach((n, k) => {
              const x = [-3, 0, 3][k], lam = T.grupo({ en: [x + (k - 1) * 0.6, 0, 3.4] });
              T.cilindro({ r: 0.05, h: 1.8, c: 'gris', en: [0, 0.9, 0], dentro: lam });
              const cab = T.cono({ r: 0.32, h: 0.5, c: 'oro', en: [0, 1.85, 0], rot: [-2.3, 0, 0], dentro: lam });
              T.etiqueta(n, { obj: lam, off: [0, 2.4, 0] });
              let haz = null;
              T.toca(lam, () => {
                c.lamparas[k] = true; T.brillo(cab, true, 'oro');
                if (!haz) { const [bx, by, bz] = c.blancos[k]; haz = T.linea([[x + (k - 1) * 0.6, 1.85, 3.3], [bx, by + 0.3, bz]], { r: 0.09, c: 'oro', opac: 0.45, brillo: 'oro' }); }
                T.dice(`${n}: ${que[k]}. No hace leyes ni gobierna: vigila.`);
              });
            });
            T.camara([0, 5, 9.5], [0, 0.8, 1], 700);
          },
          meta: { cumple: c => Object.keys(c.lamparas).length === 3, bien: 'La Contraloría sigue el dinero, la Procuraduría la conducta de los funcionarios y la Defensoría los derechos: tres preguntas distintas.', resuelve(c) { c.lamparas = { 0: true, 1: true, 2: true }; } },
        },
      },
      'icf-sc-constitucion-2': {
        6: {
          invita: 'Toca a la persona enferma y después al bosque del pueblo. Mira a cuántas personas alcanza el círculo de cada derecho.',
          pon(T, c) {
            c.muestra('nada'); c.vistos = {};
            T.plano({ t: [9.4, 5], c: 'c3', en: [0, 0.02, 0] });
            const gente = [[-3.5, -1], [-2, 1.5], [0.5, -1.6], [1.5, 1.2], [3.6, -0.4], [-0.6, 0.6]].map(([x, z], k) => persona(T, [x, 0, z], k ? 'b' : 'a'));
            T.etiqueta('persona enferma', { obj: gente[0], off: [0, 1.1, 0] });
            const bosque = T.grupo({ en: [2.6, 0, -1.6] });
            [[0, 0], [0.6, 0.3], [-0.5, 0.4]].forEach(([x, z]) => { T.cilindro({ r: 0.08, h: 0.5, c: 'n1', en: [x, 0.25, z], dentro: bosque }); T.cono({ r: 0.4, h: 1, c: 'c', en: [x, 1, z], dentro: bosque }); });
            T.etiqueta('bosque del pueblo', { obj: bosque, off: [0, 1.8, 0] });
            const aro = (en, r, col) => T.anima(T.toro({ r, grosor: 0.05, c: col, en, rot: [Math.PI / 2, 0, 0], esc: 0.05, brillo: true }), { esc: 1 }, 700, { resorte: true });
            T.toca(gente[0], () => { if (c.vistos.una) return; c.vistos.una = true; aro([-3.5, 0.1, -1], 0.7, 'a'); T.dice('La salud y la vida de esta persona: un derecho fundamental, suyo.'); });
            T.toca(bosque, () => { if (c.vistos.todos) return; c.vistos.todos = true; aro([0, 0.1, 0], 4.6, 'c'); T.dice('El bosque y el aire limpio son de todos a la vez: derecho colectivo.'); });
            T.camara([0, 8, 7.5], [0, 0, 0], 700);
          },
          meta: { cumple: c => !!(c.vistos.una && c.vistos.todos), bien: 'La salud de esa persona es un derecho fundamental suyo; el bosque y el aire son de todos a la vez: derecho colectivo.', resuelve(c) { c.vistos = { una: true, todos: true }; } },
        },
        10: {
          invita: 'Arriba aparece un caso. Toca la herramienta que lo protege: el escudo o el árbol. Si fallas, la maqueta te dice para qué sirve esa.',
          pon(T, c) {
            c.muestra('nada'); c.casos = 0;
            const casos = [['A una niña la sacan del colegio por su religión', 0], ['Una fábrica ensucia el río del que bebe todo el pueblo', 1], ['A un señor le niegan una cirugía urgente', 0]];
            const escudo = T.grupo({ en: [-2, 0, 0.6] });
            T.cilindro({ r: 0.8, h: 0.18, c: 'a', en: [0, 1, 0], rot: [Math.PI / 2, 0, 0], dentro: escudo });
            T.cilindro({ r: 0.06, h: 0.9, c: 'gris', en: [0, 0.45, 0.1], dentro: escudo });
            T.etiqueta('tutela', { obj: escudo, off: [0, 2.1, 0] });
            const arbol = T.grupo({ en: [2, 0, 0.6] });
            T.cilindro({ r: 0.12, h: 0.8, c: 'n1', en: [0, 0.4, 0], dentro: arbol });
            T.esfera({ r: 0.7, c: 'c', en: [0, 1.3, 0], dentro: arbol });
            T.etiqueta('acción popular', { obj: arbol, off: [0, 2.3, 0] });
            const tarjeta = T.caja({ t: [5.6, 0.9, 0.12], c: 'blanco', en: [0, 3, -1.2], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: tarjeta, off: [0, 0, 0.2], cls: 'grande' });
            c.pintaL = () => lee.texto(c.casos < casos.length ? casos[c.casos][0] : 'Los tres casos tienen su herramienta.');
            [[escudo, 0], [arbol, 1]].forEach(([obj, h]) => T.toca(obj, () => {
              if (c.casos >= casos.length) return;
              if (casos[c.casos][1] === h) { T.anima(obj, { esc: 1.15 }, 300, { resorte: true }).then?.(() => T.anima(obj, { esc: 1 }, 300)); c.casos++; T.dice('Esa es.'); c.pintaL(); }
              else T.dice(h === 0 ? 'La tutela protege el derecho fundamental de una persona. ¿Este daño es de alguien o de todos?' : 'La acción popular protege lo que es de todos. ¿Este daño es de todos a la vez?');
            }));
            c.pintaL();
            T.camara([0, 5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.casos >= 3, bien: 'El daño de una persona en un derecho fundamental se protege con tutela; lo que es de todos, como el río, con acción popular.', resuelve(c) { c.casos = 3; c.pintaL?.(); } },
        },
        20: {
          invita: 'Una persona presentó una tutela ante un juez. Arrastra el calendario día por día y busca hasta cuándo tiene el juez para decidir.',
          pon(T, c) {
            c.muestra('nada'); c.dia = 1;
            const dias = Array.from({ length: 14 }, (_, k) => {
              const d = T.caja({ t: [0.55, 0.2, 0.7], c: 'n1', en: [-4.1 + k * 0.63, 0.1, 0.4], redondo: 0.25 });
              T.etiqueta(String(k + 1), { obj: d, off: [0, 0.25, 0.55], cls: 'num' });
              return d;
            });
            const juez = persona(T, [3.6, 0, -1.4], 'c');
            const mazo = T.caja({ t: [0.5, 0.2, 0.2], c: 'gris', en: [0.4, 0.75, 0], dentro: juez });
            T.etiqueta('juez', { obj: juez, off: [0, 1.2, 0] });
            const hoy = T.cono({ r: 0.2, h: 0.45, c: 'blanco', en: [-4.1, 0.75, 0.4], rot: [Math.PI, 0, 0] });
            const lee = T.etiqueta('', { en: [0, 2.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              dias.forEach((d, k) => T.color(d, k + 1 > c.dia ? 'n1' : k + 1 <= 10 ? 'b' : 'bad'));
              lee.texto(c.dia < 10 ? `día ${c.dia}: el juez estudia el caso` : c.dia === 10 ? 'día 10: último día para decidir' : `día ${c.dia}: ya se pasó del plazo`);
              T.anima(mazo, { rot: [0, 0, c.dia === 10 ? -0.8 : 0] }, 250);
            };
            T.camara([0, 6, 7.5], [0, 0.4, 0], 700);
            T.arrastra(hoy, { eje: 'x', de: 1, a: 14, paso: 1, valor: 1, nombre: 'Día', texto: v => `día ${v}`, mapa: v => -4.1 + (v - 1) * 0.63, al: v => { c.dia = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.dia === 10, bien: 'El juez tiene máximo diez días para decidir la tutela, y su orden se cumple de inmediato, aunque alguien la impugne.', resuelve(c) { c.dia = 10; c.pintaL?.(); } },
        },
      },
    },
  };
})();
