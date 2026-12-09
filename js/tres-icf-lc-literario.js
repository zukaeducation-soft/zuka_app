// Maqueta 3D del mundo «Textos literarios» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre
// la mesa: un tablado con el narrador adentro o afuera, una balanza entre lo que dicen y lo que hace un personaje, el camino
// de un cambio, unas manos que se vuelven raíces, una mesa con un plato de más, una escalera de versos y las capas de un
// poema. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-literario'] = {
    titulo: 'Cuentos y poemas en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 6, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- tablado: la historia pasa arriba; el narrador puede contarla desde adentro o desde afuera.
      const tab = nuevo('tablado');
      T.caja({ t: [5.4, 0.6, 3.6], c: 'a', en: [1.4, 0.3, -0.4], dentro: tab, redondo: 0.05 });
      T.caja({ t: [5.4, 2.6, 0.1], c: 'n', en: [1.4, 1.9, -2.2], dentro: tab });
      persona(T, { en: [2.4, 0.6, -0.8], dentro: tab, c: 'c' });
      T.particulas(24, { r: 0.05, c: 'b', dentro: tab, mueve: (q, t, k) => q.set(0 + (k % 6) * 0.9, 3.4 - ((t * 1.4 + k * 0.37) % 2.8), -1.2 + Math.floor(k / 6) * 0.5) });   // la lluvia del patio
      c.narrador = persona(T, { en: [-3.8, 0, 1.4], dentro: tab, c: 'd' });
      c.dicho = T.etiqueta('', { obj: c.narrador, off: [0, 2.2, 0], cls: 'grande' });
      c.adentro = 0;
      c.pintaTablado = () => {
        c.narrador.position.y = c.adentro ? 0.6 : 0;
        c.dicho.texto(c.adentro ? 'Desde aquí: «Yo vi caer la lluvia»' : 'Desde aquí: «Él vio caer la lluvia»');
      };

      // --- balanza: lo que dicen del vecino frente a lo que hace.
      const bal = nuevo('balanza');
      T.cilindro({ r: 0.12, h: 2.4, c: 'gris', en: [0, 1.2, -0.8], dentro: bal });
      c.brazo = T.grupo({ en: [0, 2.45, -0.8], dentro: bal });
      T.caja({ t: [6.4, 0.12, 0.2], c: 'gris', dentro: c.brazo });
      [-3, 3].forEach((x, k) => {
        T.linea([[x, 0, 0], [x, -1.05, 0]], { r: 0.02, c: 'gris', dentro: c.brazo });
        T.cilindro({ r: 0.9, h: 0.08, c: 'a', en: [x, -1.1, 0], dentro: c.brazo, etq: k ? 'lo que hace' : 'lo que dicen de él', etqOff: [0, -0.4, 1] });
      });
      ['tacaño', 'gruñón'].forEach((t, k) => T.caja({ t: [0.7, 0.4, 0.5], c: 'gris', en: [-3.3 + k * 0.7, -0.85, 0], dentro: c.brazo, etq: t, etqOff: [0, 0.45, 0] }));
      c.actos = [
        { t: 'deja mercado en la puerta de la viuda' },
        { t: 'lo hace de noche, sin que nadie lo vea' },
      ].map((a, k) => ({ ...a, puesto: false, casa: [-1.4 + k * 2.8, 0.2, 2.1], obj: ficha(T, a.t, { en: [-1.4 + k * 2.8, 0.2, 2.1], dentro: bal, c: 'c', t: [2.4, 0.4, 0.7] }) }));
      c.pintaBal = () => {
        const n = c.actos.filter(a => a.puesto).length;
        const giro = (2 - n * 2) * 0.06 - (n === 2 ? 0.12 : 0);   // sin actos se inclina a «lo que dicen»; con los dos, a «lo que hace»
        T.anima(c.brazo, { rot: [0, 0, giro] }, 700, { resorte: true });
        c.actos.forEach((a, k) => T.anima(a.obj, { en: a.puesto ? [3, 1.6 + giro * 3 + k * 0.45, -0.8] : a.casa }, 500, { resorte: true }));
      };

      // --- camino de un cambio: cuatro piedras que suben y bajan; cada parte del cuento va en su piedra.
      const cam = nuevo('camino');
      c.piedras = [[-3.6, 0.3], [-1.2, 0.9], [1.2, 1.4], [3.6, 0.7]].map(([x, h]) => T.cilindro({ r: 0.9, h, c: 'gris', en: [x, h / 2, -1.2], dentro: cam }));
      T.tubo([[-3.6, 0.7, -1.2], [-1.2, 1.3, -1.2], [1.2, 1.8, -1.2], [3.6, 1.1, -1.2]], { r: 0.04, c: 'gris', dentro: cam, tension: 0.5 });
      c.partes = [
        { t: 'Una noche lo oyó llorar bajo la lluvia', orden: 1 },
        { t: 'Ahora lo saca a pasear cada tarde', orden: 3 },
        { t: 'Le temía al perro del vecino', orden: 0 },
        { t: 'Abrió la reja y lo secó con su toalla', orden: 2 },
      ].map((p, k) => ({ ...p, casa: [-3.6 + k * 2.4, 0.2, 1.9], obj: ficha(T, p.t, { en: [-3.6 + k * 2.4, 0.2, 1.9], dentro: cam, c: 'b', t: [2.1, 0.3, 0.8] }) }));
      c.pasos = 0;
      c.pintaCamino = () => {
        c.partes.forEach(p => {
          const ok = p.orden < c.pasos, pi = c.piedras[p.orden];
          T.anima(p.obj, { en: ok ? [pi.position.x, [0.3, 0.9, 1.4, 0.7][p.orden] + 0.2, -1.2] : p.casa }, 500, { resorte: true });
          T.color(p.obj, ok ? 'd' : 'b');
        });
        c.piedras.forEach((pi, k) => T.color(pi, k < c.pasos ? 'c' : 'gris'));
      };

      // --- manos y raíces: literal, símil y metáfora.
      const man = nuevo('manos');
      c.mano = T.grupo({ en: [-1.6, 0.4, 0], dentro: man });
      T.caja({ t: [1.2, 0.3, 1.3], c: 'b', dentro: c.mano, redondo: 0.4 });
      [-0.45, -0.15, 0.15, 0.45].forEach((x, k) => T.cilindro({ r: 0.11, h: 0.9 - Math.abs(k - 1.5) * 0.12, c: 'b', en: [x, 0, -1.05], rot: [Math.PI / 2, 0, 0], dentro: c.mano }));
      c.raiz = T.grupo({ en: [2.2, 0.4, 0], dentro: man });
      T.cilindro({ r: 0.25, r2: 0.35, h: 0.7, c: 'n', en: [0, 0.3, 0], dentro: c.raiz });
      [[-0.9, -0.2, -0.9], [0.2, -0.3, -1.2], [0.9, -0.2, -0.7], [-0.6, -0.3, 0.6], [0.7, -0.25, 0.8]].forEach(p => T.tubo([[0, 0, 0], [p[0] * 0.5, 0.05, p[2] * 0.5], p], { r: 0.07, c: 'n', dentro: c.raiz, tension: 0.5 }));
      c.puenteComo = T.caja({ t: [1.4, 0.15, 0.5], c: 'c', en: [0.3, 0.5, 0], dentro: man, etq: 'como', etqOff: [0, 0.4, 0] });
      c.frase = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.mandoM = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 2.4], dentro: man });
      c.FIG = ['Sus manos estaban ásperas y agrietadas.', 'Sus manos eran como raíces secas.', 'Sus manos eran raíces secas.'];
      c.fig = 0;
      c.pintaManos = () => {
        T.ver(c.raiz, c.fig > 0); T.ver(c.puenteComo, c.fig === 1);
        T.anima(c.raiz, { en: c.fig === 2 ? [-1.6, 0.45, -0.2] : [2.2, 0.4, 0] }, 800, { resorte: true });
        T.anima(c.mano, { opac: c.fig === 2 ? 0.25 : 1 }, 600);
        c.frase.texto(c.FIG[c.fig]);
      };

      // --- mesa con un plato de más: nadie lo quita. Un armario espera al fondo.
      const mesa = nuevo('mesa');
      T.caja({ t: [4.4, 0.2, 2.4], c: 'a', en: [0, 1.2, 0], dentro: mesa, redondo: 0.1 });
      [[-1.9, -1], [1.9, -1], [-1.9, 1], [1.9, 1]].forEach(([x, z]) => T.cilindro({ r: 0.08, h: 1.1, c: 'gris', en: [x, 0.55, z], dentro: mesa }));
      c.sillas = [[-1.2, -1.8], [1.2, -1.8], [-1.2, 1.8], [1.2, 1.8]].map(([x, z]) => T.caja({ t: [0.9, 0.9, 0.9], c: 'n', en: [x, 0.45, z], dentro: mesa }));
      [[-1.2, -0.6], [1.2, -0.6], [-1.2, 0.6]].forEach(([x, z]) => T.cilindro({ r: 0.38, h: 0.06, c: 'blanco', en: [x, 1.34, z], dentro: mesa }));
      c.platoMas = T.cilindro({ r: 0.38, h: 0.06, c: 'blanco', en: [1.2, 1.34, 0.6], dentro: mesa });
      T.caja({ t: [1.6, 2.6, 0.8], c: 'n', en: [3.9, 1.3, -1.8], dentro: mesa, etq: 'armario', etqOff: [0, 1.6, 0] });
      c.luzSilla = T.esfera({ r: 0.18, c: 'oro', en: [1.2, 1.2, 1.8], dentro: mesa, brillo: true });
      c.guardado = false;
      c.pintaMesa = () => {
        T.anima(c.platoMas, { en: c.guardado ? [3.9, 1.9, -1.4] : [1.2, 1.34, 0.6] }, 900);
        T.ver(c.luzSilla, !c.guardado);
      };

      // --- escalera de versos: cada verso es un escalón y una pelota rebota en él; el que rompe la serie deja un hueco.
      const ver = nuevo('versos');
      c.versos = ['Vuelvo a la calle,', 'vuelvo a la esquina,', 'vuelvo a tu puerta,', 'y tú ya no estás.'].map((t, k) => {
        const rompe = k === 3;
        const obj = T.caja({ t: [2, rompe ? 0.12 : 0.5 + k * 0.5, 1.6], c: rompe ? 'gris' : 'b', en: [-3.3 + k * 2.2, rompe ? 0.06 : (0.5 + k * 0.5) / 2, 0], dentro: ver, redondo: 0.08, etq: t, etqOff: [0, rompe ? 0.5 : (0.5 + k * 0.5) / 2 + 0.5, 0.9] });
        return { t, rompe, obj, alto: rompe ? 0.12 : 0.5 + k * 0.5 };
      });
      c.pelota = T.esfera({ r: 0.25, c: 'd', en: [-3.3, 0.8, 0], dentro: ver });
      c.oidos = new Set(); c.salto = { k: 0, desde: -10 };
      T.cada(t => {   // la pelota rebota sobre el último verso tocado; en el que rompe, cae al hueco
        const v = c.versos[c.salto.k], u = Math.min(1, (t - c.salto.desde) / 0.9);
        if (c.salto.desde < 0) c.salto.desde = t;
        const y = v.rompe ? v.alto + 0.25 + 1.6 * (1 - u) * (1 - u) : v.alto + 0.25 + Math.abs(Math.sin(u * Math.PI)) * 0.9;
        c.pelota.position.set(v.obj.position.x, y, 0);
        if (u >= 1 && !v.rompe) c.salto.desde = t;
      });

      // --- las capas de un poema: superficie, fondo y sentimiento; una sonda baja por ellas.
      const capas = nuevo('capas');
      c.CAPAS = [
        { t: 'Superficie: una abuela que cose', y: 2.4, c: 'b' },
        { t: 'Fondo: se fue quien unía a la familia', y: 1.5, c: 'a' },
        { t: 'Sentimiento: tierno y triste, sin gritar', y: 0.6, c: 'n' },
      ];
      c.losas = c.CAPAS.map(k => T.caja({ t: [6, 0.8, 3.4], c: k.c, en: [0, k.y, 0], dentro: capas, opac: 0.55, redondo: 0.05 }));
      c.etqCapas = c.CAPAS.map(k => T.etiqueta(k.t, { en: [0, k.y, 1.9], cls: 'grande' }));
      c.sonda = T.grupo({ en: [-2.4, 3.6, 0], dentro: capas });
      T.cilindro({ r: 0.08, h: 1.6, c: 'blanco', en: [0, 0.4, 0], dentro: c.sonda });
      T.cono({ r: 0.2, h: 0.4, c: 'blanco', en: [0, -0.6, 0], rot: [Math.PI, 0, 0], dentro: c.sonda });
      c.hondo = 0;   // cuántas capas ha atravesado la sonda
      c.pintaCapas = () => c.etqCapas.forEach((e, k) => e.ver(k < c.hondo));

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.dicho.ver(cual === 'tablado'); c.frase.ver(cual === 'manos');
        c.etqCapas.forEach((e, k) => e.ver(cual === 'capas' && k < c.hondo));
      };
      c.vista('tablado');
      return c;
    },

    actos: {
      'icf-lc-literario-1': {
        2: {
          invita: 'Arriba pasa la historia: llueve sobre un patio. La frase es «Yo vi caer la lluvia». Mueve al narrador hasta el lugar desde donde puede decirla.',
          pon(T, c) {
            c.vista('tablado'); c.adentro = 0; c.pintaTablado();
            T.camara([0, 6, 9.5], [0, 1, 0], 700);
            T.arrastra(c.narrador, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Narrador', texto: v => (v ? 'dentro de la historia' : 'fuera de la historia'), mapa: v => (v ? 0.2 : -3.8), al: v => { c.adentro = v; c.pintaTablado(); } });
          },
          meta: {
            cumple: c => c.adentro === 1,
            bien: '«Yo vi»: quien cuenta está dentro de la historia. Desde afuera diría «él vio». Esa voz es el narrador, no quien firma el libro.',
            resuelve(c) { c.adentro = 1; c.pintaTablado(); },
          },
        },
        4: {
          invita: 'Del vecino dicen que es tacaño y gruñón. Toca lo que él hace para colgarlo en el otro plato y mira hacia dónde se inclina la balanza.',
          pon(T, c) {
            c.vista('balanza'); c.actos.forEach(a => { a.puesto = false; }); c.pintaBal();
            T.camara([0, 5, 9.5], [0, 1.4, 0], 700);
            c.actos.forEach(a => T.toca(a.obj, () => { a.puesto = !a.puesto; c.pintaBal(); }));
          },
          meta: {
            cumple: c => c.actos.every(a => a.puesto),
            bien: 'Pesa más lo que hace: ayuda y sin que lo vean, así que no busca aplausos. Es generoso, aunque digan otra cosa; el texto nunca usó esa palabra: la dedujiste.',
            resuelve(c) { c.actos.forEach(a => { a.puesto = true; }); c.pintaBal(); },
          },
        },
        6: {
          invita: 'Las cuatro partes de un cuento quedaron revueltas. Toca primero la que muestra cómo estaban las cosas al comienzo y luego las demás, en orden.',
          pon(T, c) {
            c.vista('camino'); c.pasos = 0; c.pintaCamino();
            T.camara([0, 6.5, 9], [0, 0.8, 0], 700);
            c.partes.forEach(p => T.toca(p.obj, () => {
              if (p.orden < c.pasos) return;
              if (p.orden === c.pasos) { c.pasos++; c.pintaCamino(); T.dice(['Comienzo: una situación.', 'Algo la rompe.', 'El personaje decide y actúa.', 'Final: algo ya no es igual.'][p.orden]); }
              else T.dice('Todavía no: ¿qué tuvo que pasar antes de esto?');
            }));
          },
          meta: {
            cumple: c => c.pasos === 4,
            bien: 'Le temía, lo oyó llorar, lo ayudó y ahora lo pasea. Compara el principio con el final: del miedo al cariño. Ahí está el tema.',
            resuelve(c) { c.pasos = 4; c.pintaCamino(); },
          },
        },
      },
      'icf-lc-literario-2': {
        2: {
          invita: 'Mueve el mando y lee cada frase sobre las manos. Déjalo en la frase donde las manos ya no se parecen a las raíces, sino que lo son.',
          pon(T, c) {
            c.vista('manos'); c.fig = 0; c.pintaManos();
            T.camara([0, 5.5, 8.5], [0, 0.8, 0], 700);
            T.arrastra(c.mandoM, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Frase', texto: v => ['tal cual', 'con «como»', 'sin «como»'][v], mapa: v => -1.5 + v * 1.5, al: v => {
              c.fig = v; c.pintaManos();
              T.dice(['Literal: describe las manos tal cual.', 'Dos cosas lado a lado, unidas por «como».', 'Sin «como»: una cosa pasa a ser la otra.'][v]);
            } });
          },
          meta: {
            cumple: c => c.fig === 2,
            bien: 'Con «como» se comparan dos cosas: es un símil. Sin «como», las manos son raíces: es una metáfora. Las tres frases hablan de manos gastadas por el trabajo.',
            resuelve(c) { c.fig = 2; c.pintaManos(); },
          },
        },
        6: {
          invita: 'En esta mesa sobra un plato frente a una silla vacía, y nadie lo quita. Toca ese plato para guardarlo en el armario y mira qué se apaga.',
          pon(T, c) {
            c.vista('mesa'); c.guardado = false; c.pintaMesa();
            T.camara([0, 6, 8], [0.6, 1, 0], 700);
            T.toca(c.platoMas, () => { c.guardado = !c.guardado; c.pintaMesa(); T.dice(c.guardado ? 'Guardado: la silla ya no espera a nadie.' : 'Vuelve el plato: alguien sigue faltando.'); });
          },
          meta: {
            cumple: c => c.guardado,
            bien: 'El plato no es solo loza: mientras está, alguien falta y lo esperan. Guardarlo es dejar de esperar. Un símbolo vuelve y algo le pasa.',
            resuelve(c) { c.guardado = true; c.pintaMesa(); },
          },
        },
      },
      'icf-lc-literario-3': {
        4: {
          invita: 'Cada verso es un escalón. Toca los cuatro, uno por uno, y mira cómo rebota la pelota en cada uno. ¿Dónde se rompe el ritmo?',
          pon(T, c) {
            c.vista('versos'); c.oidos = new Set(); c.salto.k = 0;
            T.camara([0, 5, 9.5], [0, 1, 0], 700);
            c.versos.forEach((v, k) => T.toca(v.obj, () => {
              c.oidos.add(k); c.salto.k = k; c.salto.desde = -1;
              T.dice(v.rompe ? 'Aquí no hay «vuelvo»: la pelota cae al hueco.' : '«Vuelvo» otra vez: el mismo golpe, un escalón más cerca.');
            }));
          },
          meta: {
            cumple: c => c.oidos.size === 4,
            bien: '«Vuelvo» empieza tres versos: cada vuelta acerca más. El cuarto rompe la repetición, y ahí está el golpe: la persona no está.',
            resuelve(c) { c.oidos = new Set([0, 1, 2, 3]); c.salto.k = 3; },
          },
        },
        6: {
          invita: 'Un poema tiene capas. Baja la sonda con el mando, capa por capa, hasta el fondo, y lee lo que encuentra en cada una.',
          pon(T, c) {
            c.vista('capas'); c.hondo = 0; c.pintaCapas();
            T.camara([0, 4.5, 10], [0, 1.6, 0], 700);
            T.arrastra(c.sonda, { eje: 'y', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Sonda', texto: v => ['arriba', 'superficie', 'fondo', 'sentimiento'][v], mapa: v => 3.6 - v * 0.9, al: v => { c.hondo = v; c.pintaCapas(); } });
          },
          meta: {
            cumple: c => c.hondo === 3,
            bien: 'Arriba, una abuela que cose; en el fondo, la pérdida de quien unía a la familia; y el tono, tierno y triste. Tema y tono están debajo de la superficie.',
            resuelve(c) { c.hondo = 3; c.pintaCapas(); },
          },
        },
      },
    },
  };
})();
