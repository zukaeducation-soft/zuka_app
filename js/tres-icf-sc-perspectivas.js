// Maqueta 3D del mundo «Conflictos y perspectivas» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma
// su pieza sobre la mesa: témpanos con lo que se pide arriba y el para qué abajo, una mesa de negociación junto a un río, un
// cerro visto por tres personas, tres platos con tres motivos, un barrio que se revisa casa por casa, el reparto de un
// computador, una balanza de viabilidad y el trazado de una vía junto a un sitio sagrado. Lo del acto se quita solo al terminar.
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
  function casa(T, g, en, c = 'blanco') {
    const h = T.grupo({ en, dentro: g });
    T.caja({ t: [0.6, 0.5, 0.6], c, en: [0, 0.25, 0], dentro: h });
    T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [0, 0.7, 0], rot: [0, Math.PI / 4, 0], dentro: h });
    return h;
  }

  TRES.escenas['icf-sc-perspectivas'] = {
    titulo: 'Conflictos y perspectivas en 3D: arrastra para girar, toca a los actores y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-perspectivas-1': {
        // Témpanos: la posición asoma, el interés está debajo.
        2: {
          invita: 'Cada témpano es lo que pide un grupo de vecinos de una discoteca. Baja el nivel del agua con el mando y mira qué hay debajo de lo que piden.',
          pon(T, c) {
            const a = c.a = { nivel: 2 };
            const g = T.grupo(); mesa(T, g);
            const xs = [-2.2, 2.2];
            const arriba = ['Vecinos: «¡Cierren la discoteca!»', 'Empleados: «¡Que siga abierta!»'], abajo = ['para poder dormir', 'para conservar el trabajo'];
            const hielos = xs.map((x, k) => {
              const t = T.grupo({ en: [x, 0, -0.3], dentro: g });
              T.cono({ r: 1.4, h: 3.2, c: 'a1', en: [0, 1.6, 0], dentro: t, opac: 0.9 });
              const base = T.esfera({ r: 0.35, c: k ? 'c' : 'b', en: [0, 0.7, 0], dentro: t });
              T.etiqueta(arriba[k], { obj: t, off: [0, 3.7, 0] });
              base.userData.e = T.etiqueta(abajo[k], { obj: base, off: [0, -0.5, 1.3] });
              return base;
            });
            const puente = T.tubo([[-2.2, 0.7, -0.3], [0, 0.4, 0.4], [2.2, 0.7, -0.3]], { r: 0.08, c: 'd', dentro: g, opac: 0 });
            const ePuente = T.etiqueta('', { obj: puente, off: [0, 0.2, 1.1], cls: 'grande' });
            const agua = T.caja({ t: [9.6, 0.1, 5], c: 'a', en: [0, 2.6, -0.2], dentro: g, opac: 0.88 });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 2, valor: 2, nombre: 'Nivel del agua', texto: v => ['bajo', 'medio', 'alto'][v], al: v => {
              a.nivel = v;
              T.anima(agua, { en: [0, [0.1, 1.3, 2.6][v], -0.2] }, 700);
              hielos.forEach(h => h.userData.e.ver(v < 2));
              T.anima(puente, { opac: v === 0 ? 1 : 0 }, 500);
              ePuente.texto(v === 0 ? 'Los dos intereses caben: bajar el volumen' : '');
            } });
            T.camara([0, 6, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.nivel === 0, bien: 'Arriba las posiciones chocan; abajo, los intereses, dormir y conservar el trabajo, caben juntos. Por ejemplo, bajar el volumen.', resuelve(c) { c.a.nivel = 0; } },
        },
        // La mesa con un actor escondido.
        8: {
          invita: 'Alrededor de esta mesa se decide una mina junto a un río. Toca a cada actor para leer qué quiere y por qué. Busca a alguien a quien le llega el efecto y no tiene silla.',
          pon(T, c) {
            const a = c.a = { hallado: false, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.tubo([[-4.8, 0.06, -2.4], [-2, 0.06, -1.6], [1, 0.06, 0.6], [3.4, 0.06, 1.6], [4.8, 0.06, 2.4]], { r: 0.25, c: 'a', dentro: g });
            const tabla = T.cilindro({ r: 1.3, h: 0.15, c: 'blanco', en: [-1.6, 0.8, 1], dentro: g });
            T.cilindro({ r: 0.15, h: 0.8, c: 'gris', en: [-1.6, 0.4, 1], dentro: g });
            const lee = T.etiqueta('', { obj: tabla, off: [1.2, 2.4, -2.6], cls: 'grande' });
            const actores = [
              { n: 'Pescadores', q: 'quieren el río limpio: de él comen', en: [-3.2, 0, 1], col: 'c' },
              { n: 'Minera', q: 'quiere sacar oro: es su negocio', en: [-1.6, 0, -0.6], col: 'gris' },
              { n: 'Alcaldía', q: 'parece neutral, pero también gana con la mina', en: [0, 0, 1], col: 'a' },
              { n: 'Familias de río abajo', q: 'beben del río y nadie las invitó', en: [3.7, 0, 1.1], col: 'd', fuera: true },
            ];
            actores.forEach((ac, k) => {
              const p = persona(T, g, ac.en, ac.col, 1.1);
              if (ac.fuera) [[0.6, 0.5], [-0.4, 0.8]].forEach(([x, z]) => casa(T, g, [ac.en[0] + x, 0, ac.en[2] - 1.4 + z]));
              p.userData.e = T.etiqueta(ac.fuera ? '?' : ac.n, { obj: p, off: [0, 1.2, 0] });
              T.toca(p, () => {
                a.vistos.add(k); lee.texto(`${ac.n}: ${ac.q}`); p.userData.e.texto(ac.n);
                if (ac.fuera) { a.hallado = true; T.dice('No tiene silla en la mesa, pero el río le lleva el efecto.'); }
              });
            });
            T.camara([0.5, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.hallado, bien: 'Las familias de río abajo no tienen silla, pero el agua sucia les llega a ellas: el actor más fácil de olvidar es quien sufre el efecto sin estar en la mesa.', resuelve(c) { c.a.hallado = true; } },
        },
      },
      'icf-sc-perspectivas-2': {
        // Un cerro, tres miradas.
        2: {
          invita: 'Tres personas miran el mismo cerro. Mueve el mando para ponerte en el lugar de cada una y lee qué ve en el cerro.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const cerro = T.cono({ r: 1.8, h: 2.8, c: 'c3', en: [0, 1.4, -0.4], dentro: g });
            T.cono({ r: 0.5, h: 0.6, c: 'blanco', en: [0, 2.5, -0.4], dentro: g });
            const lee = T.etiqueta('', { obj: cerro, off: [0, 2.2, 0], cls: 'grande' });
            const miradas = [
              { n: 'Geóloga', ve: 'Para la geóloga: un recurso, minerales que se pueden sacar', en: [-3.4, 0, 1.4], cam: [-6, 3.5, 4.5], col: 'a' },
              { n: 'Comunidad', ve: 'Para la comunidad: un ser con el que se convive', en: [0, 0, 2.4], cam: [0, 3.2, 7.5], col: 'd' },
              { n: 'Alpinista', ve: 'Para el alpinista: una meta por alcanzar', en: [3.4, 0, 1.4], cam: [6, 3.5, 4.5], col: 'b' },
            ];
            miradas.forEach(m => {
              const p = persona(T, g, m.en, m.col, 1.2);
              T.toro({ r: 0.1, grosor: 0.03, c: m.col, en: [0, 0.86, 0.12], dentro: p });
              T.etiqueta(m.n, { obj: p, off: [0, 1.3, 0] });
            });
            riel(T, g, { x0: -2, x1: 2, z: 2.8, de: 0, a: 2, valor: 1, nombre: 'Mirar desde', texto: v => miradas[v].n.toLowerCase(), al: (v, desde) => {
              a.vistas.add(v); lee.texto(miradas[v].ve);
              if (desde !== 'ini') T.camara(miradas[v].cam, [0, 1.2, -0.4], 900);
            } });
            T.camara([0, 5, 8.5], [0, 1.2, -0.2], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 3, bien: 'El cerro no cambió; cambió quién lo miraba. Cada cosmovisión sale de la fe, el oficio, la edad o lo vivido.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistas.add(k)); } },
        },
        // La misma acción, tres motivos.
        6: {
          invita: 'Estas tres personas no comen carne. Toca a cada una para leer su motivo y compara: ¿lo hacen por la misma razón?',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [7, 0.2, 1.6], c: 'blanco', en: [0, 0.9, -0.4], dentro: g });
            [-2.4, 2.4].forEach(x => T.cilindro({ r: 0.1, h: 0.9, c: 'gris', en: [x, 0.45, -0.4], dentro: g }));
            const motivos = ['Por convicción: no quiere hacerles daño a los animales', 'Por un beneficio: se lo pidió el médico', 'Por tradición: así comía su familia'];
            const lee = T.etiqueta('', { obj: g, off: [0, 3.4, -0.4], cls: 'grande' });
            motivos.forEach((m, k) => {
              const x = -2.2 + k * 2.2;
              T.cilindro({ r: 0.45, h: 0.06, c: 'blanco', en: [x, 1.04, -0.2], dentro: g });
              T.esfera({ r: 0.2, c: 'd', en: [x - 0.1, 1.15, -0.2], esc: [1, 0.5, 1], dentro: g });
              T.esfera({ r: 0.16, c: 'c', en: [x + 0.18, 1.12, -0.1], esc: [1, 0.5, 1], dentro: g });
              const p = persona(T, g, [x, 0, 0.9], ['a', 'b', 'c'][k], 1.6);
              const e = T.etiqueta('?', { obj: p, off: [0, 1.6, 0] });
              T.toca(p, () => { a.vistos.add(k); e.texto(['convicción', 'beneficio', 'tradición'][k]); lee.texto(m); });
            });
            T.camara([0, 5, 8], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'Los tres hacen lo mismo por razones distintas: convicción, beneficio y tradición. La pregunta es por el motivo que da cada persona, no solo por la acción.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // Tres casos no hablan por todo un barrio.
        8: {
          invita: 'Alguien dice que en este barrio nadie paga el agua y muestra tres casas que no pagan. Mueve el mando para revisar más casas y lee el conteo.',
          pon(T, c) {
            const a = c.a = { rev: 3 };
            const g = T.grupo(); mesa(T, g);
            // las tres primeras de la lista son las que no pagan; las demás sí
            const orden = [6, 13, 2, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19];
            const casas = Array.from({ length: 20 }, (_, k) => casa(T, g, [-3.6 + (k % 5) * 1.8, 0, -2.1 + Math.floor(k / 5) * 1.25], 'gris'));
            const cartel = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 2.6, -2.4], dentro: g });
            T.etiqueta('«En este barrio nadie paga el agua»', { obj: cartel, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: cartel, off: [0, 0, 0], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.75, de: 3, a: 20, valor: 3, nombre: 'Casas revisadas', texto: v => `${v} de 20`, al: v => {
              a.rev = v;
              orden.forEach((k, i) => { const o = casas[k].children[0]; if (o) T.color(o, i >= v ? 'gris' : i < 3 ? 'a3' : 'c'); });
              lee.texto(`Revisadas: ${v} · pagan: ${Math.max(0, v - 3)} · no pagan: 3`);
            } });
            T.camara([0, 7.5, 7], [0, 0.4, -0.3], 800);
          },
          meta: { cumple: c => c.a.rev === 20, bien: 'Al revisar las veinte, diecisiete pagan: tres casos ciertos no hablan por todo el barrio. Ese salto de unos pocos a todos delata el prejuicio.', resuelve(c) { c.a.rev = 20; } },
        },
      },
      'icf-sc-perspectivas-3': {
        // Repartir seis horas de computador.
        0: {
          invita: 'Dos hermanos comparten un computador seis horas al día y cada uno necesita al menos dos para sus tareas. Mueve el reparto de horas hasta que los dos queden atendidos.',
          pon(T, c) {
            const a = c.a = { ana: 6 };
            const g = T.grupo(); mesa(T, g);
            const pc = T.grupo({ en: [0, 0, -0.6], dentro: g });
            T.caja({ t: [1.6, 1, 0.12], c: 'n1', en: [0, 1.1, 0], dentro: pc });
            T.caja({ t: [1.4, 0.8, 0.02], c: 'b1', en: [0, 1.1, 0.07], dentro: pc });
            T.cilindro({ r: 0.06, h: 0.6, c: 'gris', en: [0, 0.3, 0], dentro: pc });
            const horas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.55, 0.25, 0.55], c: 'a', en: [-1.65 + k * 0.66, 0.13, 0.9], dentro: g, redondo: 0.2 }));
            const ana = persona(T, g, [-3.6, 0, 0.6], 'a', 1.3), beto = persona(T, g, [3.6, 0, 0.6], 'c', 1.3);
            const eA = T.etiqueta('', { obj: ana, off: [0, 1.5, 0] }), eB = T.etiqueta('', { obj: beto, off: [0, 1.5, 0] });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 6, valor: 6, nombre: 'Horas para Ana', texto: v => `Ana ${v} · Beto ${6 - v}`, al: v => {
              a.ana = v;
              horas.forEach((h, k) => T.color(h, k < v ? 'a' : 'c'));
              eA.texto(`Ana: ${v} h${v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
              eB.texto(`Beto: ${6 - v} h${6 - v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
            } });
            T.camara([0, 5.5, 8.5], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.ana >= 2 && c.a.ana <= 4, bien: 'Con un reparto así los dos ceden algo y a los dos les alcanza. Si lo acuerdan antes y lo escriben, como los turnos del televisor, se cumple más.', resuelve(c) { c.a.ana = 3; } },
        },
        // La balanza de lo viable.
        4: {
          invita: 'La vereda necesita llevar enfermos al pueblo y tiene poco dinero. Toca cada salida para ponerla en la balanza frente al presupuesto y busca la que sí se puede hacer.',
          pon(T, c) {
            const a = c.a = { elegida: -1 };
            const g = T.grupo(); mesa(T, g);
            T.cilindro({ r: 0.6, r2: 0.8, h: 0.2, c: 'gris', en: [0, 0.1, -1], dentro: g });
            T.cilindro({ r: 0.08, h: 2.2, c: 'gris', en: [0, 1.2, -1], dentro: g });
            const brazo = T.grupo({ en: [0, 2.3, -1], dentro: g });
            T.caja({ t: [4, 0.1, 0.14], c: 'blanco', dentro: brazo });
            const pIzq = T.grupo({ en: [-1.9, -0.7, 0], dentro: brazo }), pDer = T.grupo({ en: [1.9, -0.7, 0], dentro: brazo });
            T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pIzq }); T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pDer });
            const bolsa = T.esfera({ r: 0.4, c: 'd', en: [0, 0.4, 0], dentro: pIzq });
            T.etiqueta('presupuesto', { obj: bolsa, off: [0, 0.7, 0] });
            const lee = T.etiqueta('', { obj: brazo, off: [0, 1.4, 0], cls: 'grande' });
            const salidas = [
              { n: 'Hospital nuevo', peso: 0.35, dice: 'No alcanza el dinero', haz: gr => T.caja({ t: [1, 0.7, 0.8], c: 'blanco', en: [0, 0.35, 0], dentro: gr }) },
              { n: 'Lancha ambulancia', peso: -0.08, dice: 'Alcanza, llega y hay quién la maneje', haz: gr => T.caja({ t: [1, 0.3, 0.45], c: 'b', en: [0, 0.15, 0], dentro: gr, redondo: 0.5 }) },
              { n: 'Decreto que lo ordena', peso: -0.2, dice: 'Cuesta poco, pero nadie lo puede cumplir', haz: gr => T.caja({ t: [0.6, 0.04, 0.8], c: 'blanco', en: [0, 0.04, 0], dentro: gr }) },
            ];
            const objs = salidas.map((s, k) => {
              const gr = T.grupo({ en: [-3 + k * 3, 0, 1.6], dentro: g });
              s.haz(gr); T.etiqueta(s.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, () => {
                a.elegida = k;
                objs.forEach((o, j) => { if (j !== k) { g.add(o); o.position.set(-3 + j * 3, 0, 1.6); } });
                pDer.add(gr); gr.position.set(0, 0.05, 0);
                T.anima(brazo, { rot: [0, 0, -s.peso] }, 800, { resorte: true });
                lee.texto(`${s.n}: ${s.dice}`);
              });
              return gr;
            });
            T.camara([0, 5.5, 8.5], [0, 1.2, 0], 800);
          },
          meta: { cumple: c => c.a.elegida === 1, bien: 'La lancha cabe en el presupuesto, llega a tiempo y hay quién la maneje. Viable no es perfecta: es que se puede hacer.', resuelve(c) { c.a.elegida = 1; } },
        },
        // El trazado de una vía y lo que no se negocia.
        8: {
          invita: 'La vía nueva va de un pueblo al otro y hoy cruza un sitio sagrado del resguardo. Mueve el mando del trazado y busca un camino que los dos lados puedan aceptar.',
          pon(T, c) {
            const a = c.a = { desvio: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 5.2], c: 'c3', en: [0, 0.05, -0.1], dentro: g, redondo: 0.2 });
            [[-4.2, 0], [4.2, 0]].forEach(([x, z], k) => { [[0, -0.5], [0.5, 0.4], [-0.4, 0.5]].forEach(([dx, dz]) => casa(T, g, [x + dx * (k ? -1 : 1), 0.1, z + dz])); });
            const sitio = T.grupo({ en: [0, 0.1, 0], dentro: g });
            T.toro({ r: 0.9, grosor: 0.08, c: 'd', rot: [Math.PI / 2, 0, 0], en: [0, 0.1, 0], dentro: sitio, brillo: true });
            [0, 1, 2, 3, 4].forEach(k => T.cilindro({ r: 0.14, h: 0.6, c: 'gris', en: [Math.cos(k * 1.26) * 0.6, 0.3, Math.sin(k * 1.26) * 0.6], dentro: sitio }));
            T.etiqueta('sitio sagrado', { obj: sitio, off: [0, 1.1, 0] });
            const lee = T.etiqueta('', { obj: sitio, off: [0, 2.6, -1.6], cls: 'grande' });
            let via = null;
            const traza = d => {
              if (via) T.quita(via);
              const dz = d * 0.9;
              via = T.tubo([[-3.6, 0.15, 0], [-1.8, 0.15, dz * 0.6], [0, 0.15, dz], [1.8, 0.15, dz * 0.6], [3.6, 0.15, 0]], { r: 0.13, c: 'blanco', dentro: g, tension: 0.4 });
            };
            riel(T, g, { x0: -2, x1: 2, z: 2.65, de: 0, a: 3, valor: 0, nombre: 'Desvío del trazado', texto: v => ['recta', 'poco', 'rodea el sitio', 'muy lejos'][v], al: v => {
              a.desvio = v; traza(v);
              lee.texto(v < 2 ? 'Cruza el sitio sagrado: para el resguardo no tiene precio' : v === 2 ? 'Rodea el sitio y une los pueblos' : 'Lo rodea, pero sale más larga y cara');
            } });
            traza(0);
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.desvio >= 2, bien: 'El trazado que rodea el sitio sagrado sirve a quienes necesitan la vía y respeta lo que el resguardo no negocia. Eso busca la consulta previa; pagar no lo habría arreglado.', resuelve(c) { c.a.desvio = 2; } },
        },
      },
    },
  };
})();
