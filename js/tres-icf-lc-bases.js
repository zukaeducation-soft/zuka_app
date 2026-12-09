// Maqueta 3D del mundo «Bases de la lectura» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios
// montajes sobre la misma mesa, uno por idea: la hoja con sus oraciones, el paraguas del tema, la casa de la idea principal,
// las fichas que se prueban en un hueco, el hilo de las palabras que apuntan, el puente de los conectores, la línea del
// tiempo y el mapa de un texto largo. Cada acto muestra solo uno (c.muestra).
(() => {
  // Ficha: una pieza con su texto encima.
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });

  TRES.escenas['icf-lc-bases'] = {
    titulo: 'Leer por partes en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- hoja: un texto con título, párrafo 1 (dos oraciones) y párrafo 2 (tres oraciones). Cada oración termina en su punto.
      const hoja = nuevo('hoja');
      T.caja({ t: [6.4, 0.08, 5], c: 'blanco', en: [0, 0.05, 0], dentro: hoja, redondo: 0.02 });
      T.caja({ t: [3, 0.22, 0.45], c: 'a', en: [0, 0.2, -1.95], dentro: hoja, etq: 'título', etqOff: [0, 0.4, 0] });
      const filas = [[-1.05, 4.6, 1], [-0.45, 3.4, 1], [0.55, 4.2, 2], [1.15, 4.8, 2], [1.75, 2.6, 2]];
      c.oraciones = filas.map(([z, w, p]) => {
        const g = T.grupo({ en: [-2.6 + w / 2, 0.16, z], dentro: hoja });
        const barra = T.caja({ t: [w, 0.14, 0.34], c: 'gris', dentro: g, redondo: 0.4 });
        T.esfera({ r: 0.1, c: 'n', en: [w / 2 + 0.2, 0, 0], dentro: g });   // el punto que la cierra
        return { g, barra, p, luz: false };
      });
      T.etiqueta('párrafo 1', { en: [-3.9, 0.3, -0.75], cls: 'eje', obj: hoja, off: [-3.9, 0.3, -0.75] });
      T.etiqueta('párrafo 2', { en: [-3.9, 0.3, 1.15], cls: 'eje', obj: hoja, off: [-3.9, 0.3, 1.15] });
      c.pintaHoja = () => c.oraciones.forEach(o => { T.color(o.barra, o.luz ? 'd' : 'gris'); T.brillo(o.barra, o.luz, 'd'); });

      // --- paraguas del tema: tres oraciones sobre la tortuga y un paraguas que cambia de tamaño.
      const par = nuevo('paraguas');
      const frases = ['sube a la playa de noche', 'cava un hoyo en la arena', 'pone los huevos y los tapa'];
      c.bloques = frases.map((f, k) => T.caja({ t: [1.5, 1.1, 1.1], c: 'b', en: [-2.2 + k * 2.2, 0.55, 0.3], dentro: par, redondo: 0.15, etq: f, etqOff: [0, -0.2, 1.1] }));
      c.otros = [[-4.2, 1.5], [4.2, 1.4], [-3.8, -1.6], [3.9, -1.7]].map(([x, z]) => T.esfera({ r: 0.35, c: 'gris', en: [x, 0.35, z], dentro: par }));
      c.tela = T.cono({ r: 1, h: 0.7, c: 'c', en: [0, 2.9, 0.3], dentro: par, opac: 0.85 });
      c.palo = T.cilindro({ r: 0.05, h: 2.6, c: 'gris', en: [0, 1.6, 0.3], dentro: par });
      c.perilla = T.esfera({ r: 0.25, c: 'blanco', en: [-1.5, 0.3, 2.6], dentro: par });   // mando del tamaño
      c.etqTema = T.etiqueta('', { en: [0, 3.9, 0.3], cls: 'grande' });
      c.TALLAS = [
        { r: 0.95, x: 0, tema: '«La arena»' },
        { r: 3.6, x: 0, tema: '«Los huevos de la tortuga marina»' },
        { r: 5.6, x: 0, tema: '«Los animales»' },
      ];
      c.talla = 0;
      c.pintaTema = () => {
        const t = c.TALLAS[c.talla];
        c.tela.scale.set(t.r, 1, t.r);
        c.etqTema.texto(t.tema);
        // bajo el paraguas: la tela cubre los bloques que alcanza; con la talla grande aparecen otros animales
        c.bloques.forEach((b, k) => { const dentro = c.talla === 0 ? k === 1 : true; T.color(b, dentro ? 'b' : 'gris'); });
        c.otros.forEach(o => T.ver(o, c.talla === 2));
      };

      // --- casa de la idea principal: el techo sobre cuatro postes (dos lo sostienen, dos solo adornan).
      const casa = nuevo('casa');
      c.techo = T.caja({ t: [6, 0.3, 2.6], c: 'a', en: [0, 2.6, 0], dentro: casa, redondo: 0.1, etq: 'el comedor ayudó a los niños', etqOff: [0, 0.6, 0] });
      c.postes = [
        { t: 'a · almuerzan todos los días', sostiene: true },
        { t: 'b · tiene sillas verdes', sostiene: false },
        { t: 'c · ahora faltan menos a clase', sostiene: true },
        { t: 'd · se llama «La Olla»', sostiene: false },
      ].map((p, k) => {
        const x = -2.4 + k * 1.6;
        const obj = T.cilindro({ r: 0.22, h: 2.45, c: 'b', en: [x, 1.22, 0], dentro: casa, etq: p.t, etqOff: [0, -1.6, 0.9] });
        return { ...p, obj, x, fuera: false };
      });
      c.pintaCasa = () => {
        c.postes.forEach(p => T.anima(p.obj, { en: [p.x, 1.22, p.fuera ? 2.2 : 0] }, 420));
        const cae = c.postes.filter(p => p.sostiene && p.fuera).length;
        T.anima(c.techo, { en: [0, 2.6 - cae * 0.5, 0], rot: [0, 0, cae ? 0.22 * (c.postes[0].fuera ? 1 : -1) : 0] }, 600, { resorte: true });
      };

      // --- fichas que se prueban en un hueco: «La junta ___ la idea».
      const hueco = nuevo('hueco');
      T.caja({ t: [7, 0.4, 1], c: 'gris', en: [0, 0.2, -1.2], dentro: hueco, redondo: 0.2 });
      c.ranura = T.caja({ t: [1.9, 0.12, 0.9], c: 'n', en: [0.3, 0.45, -1.2], dentro: hueco });
      c.frase = T.etiqueta('', { en: [0, 1.4, -1.2], cls: 'grande' });
      T.etiqueta('Quería decir: «La junta aprobó la idea».', { en: [0, 2.3, -1.2], obj: c.ranura, off: [-0.3, 1.9, 0] });
      c.opciones = ['rechazó', 'pasó', 'aceptó'].map((p, k) => ({ p, x: -2.4 + k * 2.4, obj: ficha(T, p, { en: [-2.4 + k * 2.4, 0.2, 1.4], dentro: hueco, c: 'b' }) }));
      c.grua = T.esfera({ r: 0.25, c: 'blanco', en: [0, 1.2, 2.4], dentro: hueco });
      c.elegida = 0;   // 0 = el hueco vacío; 1, 2, 3 = la ficha que se prueba
      c.pintaHueco = () => {
        c.opciones.forEach((o, k) => T.anima(o.obj, { en: c.elegida === k + 1 ? [0.3, 0.62, -1.2] : [o.x, 0.2, 1.4] }, 450, { resorte: true }));
        const p = c.elegida ? c.opciones[c.elegida - 1].p : '___';
        c.frase.texto(`La junta ${p} la idea.`);
        T.color(c.ranura, c.elegida === 3 ? 'ok' : c.elegida ? 'bad' : 'n');
      };

      // --- el hilo de «lo»: «En el parque, Laura vio unas flores y un perro sin dueño. Lo llevó a su casa.»
      const hilo = nuevo('hilo');
      c.cand = [
        { t: 'el parque', x: -3.6 },
        { t: 'unas flores', x: -1.4 },
        { t: 'un perro', x: 0.8 },
      ].map(o => ({ ...o, obj: ficha(T, o.t, { en: [o.x, 0.2, -0.8], dentro: hilo, c: 'b', t: [1.9, 0.35, 0.8] }) }));
      c.lo = ficha(T, '«Lo» llevó a su casa', { en: [3.4, 0.2, 1.2], dentro: hilo, c: 'c', t: [2.4, 0.35, 0.8] });
      c.prueba = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.ref = 0;
      c.cuerda = null;
      c.pintaHilo = () => {
        if (c.cuerda) T.quita(c.cuerda);
        c.cuerda = null;
        if (c.ref) {
          const o = c.cand[c.ref - 1];
          c.cuerda = T.tubo([[3.4, 0.45, 1.2], [(3.4 + o.x) / 2, 1.6, 0.2], [o.x, 0.45, -0.8]], { r: 0.05, c: 'd', dentro: hilo, tension: 0.5 });
          c.prueba.texto(`Llevó ${o.t} a su casa.`);
        } else c.prueba.texto('¿Qué llevó a su casa?');
        c.cand.forEach((o, k) => T.color(o.obj, c.ref === k + 1 ? 'd' : 'b'));
      };

      // --- puente entre dos ideas: tres tablas posibles; la que encaja deja pasar a la gente.
      const puente = nuevo('puente');
      c.islas = [-3, 3].map(x => T.cilindro({ r: 1.4, r2: 1.6, h: 0.9, c: 'c', en: [x, 0.45, -0.5], dentro: puente }));
      c.idea1 = T.etiqueta('', { obj: c.islas[0], off: [0, 1.1, 0], cls: 'grande' });
      c.idea2 = T.etiqueta('', { obj: c.islas[1], off: [0, 1.1, 0], cls: 'grande' });
      c.tablas = [-2, 0, 2].map(x => ({ x, obj: T.caja({ t: [1.7, 0.18, 0.7], c: 'a', en: [x, 0.1, 2.2], dentro: puente, etq: '', etqOff: [0, 0.4, 0] }) }));
      c.gente = 0;   // cuánto han cruzado: solo corre si el puente es el bueno
      T.particulas(6, { r: 0.13, c: 'd', dentro: puente, mueve: (q, t, k) => {
        const u = c.cruza ? ((t * 0.25 + k / 6) % 1) : 0;
        q.set(-3 + u * 6, c.cruza ? 1.05 + Math.sin(u * Math.PI) * 0.15 : -5, -0.5 + (k % 2) * 0.3);
      } });
      c.pintaPuente = () => {
        c.tablas.forEach((tb, k) => {
          tb.obj.userData.etq?.texto(c.palabras[k]);
          T.anima(tb.obj, { en: c.puesta === k ? [0, 0.95, -0.5] : [tb.x, 0.1, 2.2], esc: c.puesta === k ? [2.3, 1, 1.4] : 1 }, 500, { resorte: true });
        });
        c.idea1.texto(c.ideas[0]); c.idea2.texto(c.ideas[1]);
        c.cruza = c.puesta === c.buena;
      };
      c.ideas = ['', '']; c.palabras = ['', '', '']; c.puesta = -1; c.buena = 0;

      // --- línea del tiempo: tres hechos de una calle que se tocan en el orden en que pasaron.
      const linea = nuevo('linea');
      T.cilindro({ r: 0.06, h: 8.4, c: 'gris', en: [0, 0.1, -1.4], rot: [0, 0, Math.PI / 2], dentro: linea });
      T.cono({ r: 0.2, h: 0.4, c: 'gris', en: [4.3, 0.1, -1.4], rot: [0, 0, -Math.PI / 2], dentro: linea });
      c.huecosT = [-2.8, 0, 2.8].map(x => T.caja({ t: [2.4, 0.05, 1], c: 'gris', en: [x, 0.03, -1.4], dentro: linea, opac: 0.4 }));
      c.hechos = [
        { t: 'Hoy la calle está pavimentada', orden: 2, casa: [-2.8, 0.25, 1.6] },
        { t: 'Hace veinte años era de barro', orden: 0, casa: [0, 0.25, 1.6] },
        { t: 'Luego los vecinos juntaron la plata', orden: 1, casa: [2.8, 0.25, 1.6] },
      ].map(h => ({ ...h, obj: ficha(T, h.t, { en: h.casa, dentro: linea, c: 'b', t: [2.4, 0.3, 0.9] }) }));
      c.puestos = 0;
      c.pintaLinea = () => c.hechos.forEach(h => {
        const puesto = h.orden < c.puestos;
        T.anima(h.obj, { en: puesto ? [-2.8 + h.orden * 2.8, 0.25, -1.4] : h.casa }, 500, { resorte: true });
        T.color(h.obj, puesto ? 'd' : 'b');
      });

      // --- mapa de un texto largo: cuatro párrafos en fila, cada uno con su bandera.
      const mapa = nuevo('mapa');
      c.parrafos = ['cómo empezó', 'cómo creció', 'cómo es hoy', 'los planes'].map((t, k) => {
        const x = -3.3 + k * 2.2;
        const hojaP = T.caja({ t: [1.7, 0.1, 2.3], c: 'blanco', en: [x, 0.06, 0.2], dentro: mapa, redondo: 0.05 });
        for (let r = 0; r < 4; r++) T.caja({ t: [1.2 - (r % 2) * 0.3, 0.04, 0.12], c: 'gris', en: [x - 0.1, 0.13, -0.5 + r * 0.42], dentro: mapa, sombra: false });
        T.cilindro({ r: 0.04, h: 1.4, c: 'gris', en: [x + 0.7, 0.75, -0.8], dentro: mapa });
        const bandera = T.caja({ t: [0.02, 0.45, 0.7], c: 'c', en: [x + 0.7, 1.25, -0.45], dentro: mapa, etq: t, etqOff: [0, 0.55, 0] });
        return { x, hoja: hojaP, bandera };
      });
      c.lupa = T.grupo({ en: [-5, 0.9, 1.9], dentro: mapa });
      T.toro({ r: 0.55, grosor: 0.08, c: 'blanco', rot: [Math.PI / 2, 0, 0], dentro: c.lupa });
      T.cilindro({ r: 0.07, h: 0.9, c: 'gris', en: [0.55, 0, 0.55], rot: [Math.PI / 2, 0, -0.8], dentro: c.lupa });
      c.pregunta = T.etiqueta('Pregunta: ¿qué quieren hacer los organizadores?', { en: [0, 3.2, 0], cls: 'grande' });
      c.va = 0;   // 0 = la lupa afuera; 1 a 4 = el párrafo que se lee
      c.pintaMapa = () => c.parrafos.forEach((p, k) => { T.color(p.hoja, c.va === k + 1 ? (k === 3 ? 'd' : 'b') : 'blanco'); });

      // --- el mercado de un EXCEPTO: cuatro opciones que se buscan en tres párrafos.
      const merc = nuevo('mercado');
      c.puestosM = [-3, 0, 3].map((x, k) => T.caja({ t: [2.2, 0.1, 1.6], c: 'blanco', en: [x, 0.06, -1.3], dentro: merc, etq: `párrafo ${k + 1}`, etqOff: [0, 0.3, -1.1] }));
      c.opcM = [
        { t: 'frutas', p: 0 }, { t: 'verduras', p: 0 }, { t: 'queso', p: 2 }, { t: 'pescado', p: -1 },
      ].map((o, k) => ({ ...o, casa: [-3.3 + k * 2.2, 0.2, 1.7], obj: ficha(T, o.t, { en: [-3.3 + k * 2.2, 0.2, 1.7], dentro: merc, c: 'b', t: [1.7, 0.3, 0.7] }) }));
      c.pintaMerc = () => c.opcM.forEach(o => {
        const corre = o.t === 'frutas' ? -0.55 : o.t === 'verduras' ? 0.55 : 0;   // frutas y verduras comparten el párrafo 1
        T.anima(o.obj, { en: o.buscada && o.p >= 0 ? [-3 + o.p * 3 + corre, 0.3, -1.3] : o.casa }, 500, { resorte: true });
        if (o.buscada && o.p < 0) T.anima(o.obj, { rot: [0, 0.4, 0] }, 400, { resorte: true });
        T.color(o.obj, !o.buscada ? 'b' : o.p >= 0 ? 'c' : 'd');
      });

      c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
      [c.etqTema, c.frase, c.prueba, c.idea1, c.idea2, c.pregunta].forEach(e => e.ver(false));
      c.vista = cual => {   // las etiquetas sueltas van con su montaje
        c.muestra(cual);
        c.etqTema.ver(cual === 'paraguas'); c.frase.ver(cual === 'hueco'); c.prueba.ver(cual === 'hilo');
        c.idea1.ver(cual === 'puente'); c.idea2.ver(cual === 'puente'); c.pregunta.ver(cual === 'mapa');
      };
      c.vista('hoja');
      return c;
    },

    actos: {
      'icf-lc-bases-1': {
        0: {
          invita: 'Esta hoja tiene un título y dos bloques de renglones. Toca las oraciones del primer bloque, solo esas, hasta encenderlas todas.',
          pon(T, c) {
            c.vista('hoja'); c.oraciones.forEach(o => { o.luz = false; }); c.pintaHoja();
            T.camara([0, 8, 5.5], [0, 0, 0], 700);
            c.oraciones.forEach(o => T.toca(o.g, () => {
              o.luz = !o.luz; c.pintaHoja();
              T.dice(o.p === 1 ? 'Esa oración es del párrafo 1: termina en su propio punto.' : 'Esa oración es del bloque de abajo: el párrafo 2.');
            }));
          },
          meta: {
            cumple: c => c.oraciones.every(o => o.luz === (o.p === 1)),
            bien: 'Eso es. El párrafo 1 es un bloque con dos oraciones, y cada una termina en su punto.',
            resuelve(c) { c.oraciones.forEach(o => { o.luz = o.p === 1; }); c.pintaHoja(); },
          },
        },
        9: {
          invita: 'Las tres oraciones cuentan algo de una tortuga. Mueve el mando del paraguas: ¿qué nombre del tema las cubre a las tres sin cubrir de más?',
          pon(T, c) {
            c.vista('paraguas'); c.talla = 0; c.pintaTema();
            T.camara([0, 6, 10], [0, 1.4, 0], 700);
            T.arrastra(c.perilla, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Tema', texto: v => c.TALLAS[v].tema, mapa: v => -1.5 + v * 1.5, al: v => {
              c.talla = v; c.pintaTema();
              T.dice(['Demasiado pequeño: solo cubre una oración.', 'Cabe justo: cubre las tres y nada más.', 'Demasiado amplio: ahí caben perros, vacas y mil animales más.'][v]);
            } });
          },
          meta: {
            cumple: c => c.talla === 1,
            bien: '«Los huevos de la tortuga marina» cabe justo: cubre las tres oraciones y no deja entrar nada más.',
            resuelve(c) { c.talla = 1; c.pintaTema(); },
          },
        },
        26: {
          invita: 'El techo es la idea; los postes son oraciones. Toca un poste para sacarlo y mira si el techo aguanta. Saca todos los que se puedan quitar sin que se caiga.',
          pon(T, c) {
            c.vista('casa'); c.postes.forEach(p => { p.fuera = false; }); c.pintaCasa();
            T.camara([0, 4.5, 9.5], [0, 1.4, 0], 700);
            c.postes.forEach(p => T.toca(p.obj, () => {
              p.fuera = !p.fuera; c.pintaCasa();
              if (p.fuera) T.dice(p.sostiene ? 'Se viene abajo: esa oración prueba la idea. Vuelve a tocarla para ponerla.' : 'El techo sigue firme: esa oración solo adorna.');
            }));
          },
          meta: {
            cumple: c => c.postes.every(p => p.fuera === !p.sostiene),
            bien: 'Las sillas verdes y el nombre se van y el techo ni se mueve: adornan. Almorzar y faltar menos lo sostienen: son pruebas.',
            resuelve(c) { c.postes.forEach(p => { p.fuera = !p.sostiene; }); c.pintaCasa(); },
          },
        },
      },
      'icf-lc-bases-2': {
        16: {
          invita: '«En el parque, Laura vio unas flores y un perro sin dueño. Lo llevó a su casa.» Mueve el hilo de «lo» hacia atrás y busca lo que de verdad se llevó.',
          pon(T, c) {
            c.vista('hilo'); c.ref = 0; c.pintaHilo();
            T.camara([0, 7, 8.5], [0, 0.5, 0], 700);
            const mano = T.esfera({ r: 0.2, c: 'blanco', en: [3.4, 0.7, 2.1] });
            T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: '«Lo» apunta a', texto: v => (v ? c.cand[v - 1].t : 'nada'), mapa: v => (v ? c.cand[v - 1].x : 3.4), al: v => {
              c.ref = v; c.pintaHilo();
              if (v === 1) T.dice('«El parque» es masculino y uno, pero ¿se puede llevar un parque a la casa?');
              if (v === 2) T.dice('«Unas flores» son varias y femeninas: «lo» es uno y masculino.');
            } });
          },
          meta: {
            cumple: c => c.ref === 3,
            bien: '«Un perro»: masculino, uno, y se puede llevar. «Llevó el perro a su casa» tiene sentido.',
            resuelve(c) { c.ref = 3; c.pintaHilo(); },
          },
        },
        22: {
          invita: 'Queremos otra palabra para «aprobó». Mueve el mando para probar cada ficha dentro del hueco y lee la oración completa cada vez.',
          pon(T, c) {
            c.vista('hueco'); c.elegida = 0; c.pintaHueco();
            T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700);
            T.arrastra(c.grua, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Ficha en el hueco', texto: v => (v ? c.opciones[v - 1].p : 'ninguna'), mapa: v => (v ? c.opciones[v - 1].x : 0), al: v => {
              c.elegida = v; c.pintaHueco();
              if (v === 1) T.dice('«Rechazó» dice lo contrario: es un antónimo.');
              if (v === 2) T.dice('«Pasó» es aprobar en el colegio: aquí cambia el sentido.');
            } });
          },
          meta: {
            cumple: c => c.elegida === 3,
            bien: '«La junta aceptó la idea» dice lo mismo que se quería decir: aquí «aceptó» es sinónimo de «aprobó».',
            resuelve(c) { c.elegida = 3; c.pintaHueco(); },
          },
        },
      },
      'icf-lc-bases-3': {
        0: {
          invita: 'Dos ideas sueltas: «sonó la alarma» y «todos salieron». Toca la tabla que las une y mira si la gente puede cruzar de una a la otra.',
          pon(T, c) {
            c.vista('puente'); c.ideas = ['Sonó la alarma', 'todos salieron']; c.palabras = ['pero', 'así que', 'además']; c.buena = 1; c.puesta = -1; c.pintaPuente();
            T.camara([0, 6.5, 9], [0, 0.6, 0], 700);
            c.tablas.forEach((tb, k) => T.toca(tb.obj, () => {
              c.puesta = k; c.pintaPuente();
              T.dice(k === c.buena ? 'Cruzan: salir fue el resultado de la alarma.' : k === 0 ? '«Pero» anuncia un choque, y aquí no hay nada que choque.' : '«Además» suma otra cosa, pero salir no es una idea aparte: pasó por la alarma.');
            }));
          },
          meta: {
            cumple: c => c.puesta === c.buena,
            bien: '«Así que» dice que la segunda idea es el resultado de la primera: sonó la alarma, así que todos salieron.',
            resuelve(c) { c.puesta = c.buena; c.pintaPuente(); },
          },
        },
        8: {
          invita: 'Otras dos ideas: «Ana entrenó todo el año» y «perdió la carrera». Toca la tabla que dice cómo se unen y mira si cruzan.',
          pon(T, c) {
            c.vista('puente'); c.ideas = ['Ana entrenó todo el año', 'perdió la carrera']; c.palabras = ['además', 'por eso', 'sin embargo']; c.buena = 2; c.puesta = -1; c.pintaPuente();
            T.camara([0, 6.5, 9], [0, 0.6, 0], 700);
            c.tablas.forEach((tb, k) => T.toca(tb.obj, () => {
              c.puesta = k; c.pintaPuente();
              T.dice(k === c.buena ? 'Cruzan: se esperaba que ganara y pasó lo contrario.' : k === 0 ? '«Además» suma algo del mismo lado. ¿Perder va del lado de entrenar?' : '«Por eso» diría que perdió por entrenar: no tiene sentido.');
            }));
          },
          meta: {
            cumple: c => c.puesta === c.buena,
            bien: 'Las dos ideas chocan: entrenar hacía esperar otro final. «Sin embargo» opone, como «pero» y «en cambio».',
            resuelve(c) { c.puesta = c.buena; c.pintaPuente(); },
          },
        },
        18: {
          invita: 'Tres hechos de una misma calle quedaron revueltos. Toca primero el que pasó al principio y luego los demás, en el orden en que ocurrieron.',
          pon(T, c) {
            c.vista('linea'); c.puestos = 0; c.pintaLinea();
            T.camara([0, 7, 8], [0, 0.2, 0], 700);
            c.hechos.forEach(h => T.toca(h.obj, () => {
              if (h.orden < c.puestos) return;
              if (h.orden === c.puestos) { c.puestos++; c.pintaLinea(); T.dice(['«Hace veinte años» marca el comienzo.', '«Luego» marca el paso siguiente.', '«Hoy» marca cómo terminó.'][h.orden]); }
              else T.dice('Todavía no: busca la palabra que marca un momento anterior.');
            }));
          },
          meta: {
            cumple: c => c.puestos === 3,
            bien: '«Hace veinte años», «luego» y «hoy» ponen los hechos en orden, aunque el texto los cuente revueltos.',
            resuelve(c) { c.puestos = 3; c.pintaLinea(); },
          },
        },
      },
      'icf-lc-bases-4': {
        16: {
          invita: 'Cada párrafo tiene su bandera. Mueve la lupa sobre los párrafos y llévala al único que hay que leer para responder la pregunta de arriba.',
          pon(T, c) {
            c.vista('mapa'); c.va = 0; c.pintaMapa();
            T.camara([0, 7.5, 8], [0, 0.6, 0], 700);
            T.arrastra(c.lupa, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Lupa sobre el párrafo', texto: v => (v ? `párrafo ${v}` : 'afuera'), mapa: v => (v ? c.parrafos[v - 1].x : -5), al: v => {
              c.va = v; c.pintaMapa();
              if (v && v < 4) T.dice('Esa bandera habla de otra cosa. Querer hacer algo es un plan.');
            } });
          },
          meta: {
            cumple: c => c.va === 4,
            bien: 'Querer hacer algo es un plan, y la bandera de los planes está en el párrafo 4. Se lee solo ese, con calma.',
            resuelve(c) { c.va = 4; c.pintaMapa(); },
          },
        },
        22: {
          invita: 'El mercado vende todo esto, EXCEPTO… Toca cada opción para buscarla en los párrafos: la que encuentra su lugar vuela hasta él.',
          pon(T, c) {
            c.vista('mercado'); c.opcM.forEach(o => { o.buscada = false; }); c.pintaMerc();
            T.camara([0, 7, 8], [0, 0.4, 0], 700);
            c.opcM.forEach(o => T.toca(o.obj, () => {
              o.buscada = true; c.pintaMerc();
              T.dice(o.p >= 0 ? `«${o.t}» sí está: aparece en el párrafo ${o.p + 1}.` : `«${o.t}» no aparece en ningún párrafo.`);
            }));
          },
          meta: {
            cumple: c => c.opcM.every(o => o.buscada),
            bien: 'Frutas, verduras y queso tienen su párrafo; el pescado se quedó sin lugar. En un EXCEPTO, esa es la respuesta.',
            resuelve(c) { c.opcM.forEach(o => { o.buscada = true; }); c.pintaMerc(); },
          },
        },
      },
    },
  };
})();
