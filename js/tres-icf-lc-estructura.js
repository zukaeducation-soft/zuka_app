// Maqueta 3D del mundo «Estructura del texto» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: engranajes que se mueven cuando cada párrafo trabaja para el anterior, una carpa con postes que sostienen o
// adornan, una pelota que corre según el conector, dominós de una cadena de causas, un muelle donde suenan varias voces y
// una balanza de citas. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  // Persona sencilla: cuerpo y cabeza.
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-estructura'] = {
    titulo: 'La estructura de un texto en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {}, ahora: 0 };
      const nuevo = n => (c.grupos[n] = T.grupo());
      T.cada(t => { c.ahora = t; });

      // --- engranajes: cinco párrafos revueltos; cada uno se encaja después del párrafo para el que trabaja.
      const eng = nuevo('engranajes');
      c.ruedas = [-3.6, -1.8, 0, 1.8, 3.6].map((x, k) => T.toro({ r: 0.62, grosor: 0.2, c: 'gris', en: [x, 0.9, -1.4], dentro: eng, rot: [0, 0, k * 0.3] }));
      c.parr = [
        { t: 'Cuatro de cada diez litros se pierden en tubos rotos', orden: 0 },
        { t: 'En verano faltará agua en los barrios altos', orden: 1 },
        { t: 'Hay que cambiar los tubos viejos', orden: 2 },
        { t: 'Hay quien dice que eso es muy caro', orden: 3 },
        { t: 'Pero perder el agua sale más caro', orden: 4 },
      ];
      const casasE = [[-3.6, 1.6], [0, 2.3], [3.6, 1.6], [-1.8, 2.3], [1.8, 2.3]];
      [4, 1, 3, 0, 2].forEach((o, k) => { const p = c.parr[o]; p.casa = [casasE[k][0], 0.2, casasE[k][1]]; p.obj = ficha(T, p.t, { en: p.casa, dentro: eng, c: 'b', t: [1.6, 0.3, 0.6] }); });
      c.encajados = 0;
      c.pintaEng = () => {
        c.parr.forEach(p => {
          const ok = p.orden < c.encajados;
          T.anima(p.obj, { en: ok ? [-3.6 + p.orden * 1.8, 0.2, -0.2] : p.casa }, 500, { resorte: true });
          T.color(p.obj, ok ? 'd' : 'b');
        });
        c.ruedas.forEach((r, k) => T.color(r, k < c.encajados ? 'c' : 'gris'));
      };
      T.cada(t => c.ruedas.forEach((r, k) => { if (k < c.encajados) r.rotation.z = (k % 2 ? -1 : 1) * t * 0.8; }));

      // --- carpa: la idea es la tela; tres postes, unos la sostienen y otro solo adorna.
      const carpa = nuevo('carpa');
      c.tela = T.cono({ r: 2.6, h: 1.4, c: 'c', en: [0, 3, 0], dentro: carpa, etq: 'la feria ayuda al barrio', etqOff: [0, 1.3, 0] });
      c.postesC = [
        { t: 'da trabajo a los vecinos', sostiene: true, en: [-1.8, 0, 1] },
        { t: 'las carpas son de colores', sostiene: false, en: [1.8, 0, 1] },
        { t: 'con lo que ganan pagan arriendos', sostiene: true, en: [0, 0, -1.8] },
      ].map(p => ({ ...p, fuera: false, obj: T.cilindro({ r: 0.16, h: 2.4, c: 'b', en: [p.en[0], 1.2, p.en[2]], dentro: carpa, etq: p.t, etqOff: [0, -1.5, 0.6] }) }));
      c.pintaCarpa = () => {
        c.postesC.forEach(p => T.anima(p.obj, { en: [p.en[0] * (p.fuera ? 1.9 : 1), 1.2, p.en[2] + (p.fuera ? 1.6 : 0)] }, 420));
        const caen = c.postesC.filter(p => p.sostiene && p.fuera).length;
        T.anima(c.tela, { en: [0, 3 - caen * 0.8, 0], rot: [caen ? 0.25 : 0, 0, 0] }, 600, { resorte: true });
      };

      // --- pelota y conectores: lo esperado está al final de la pista; el conector cambia lo que le pasa en el camino.
      const pista = nuevo('pista');
      T.caja({ t: [9, 0.1, 1.2], c: 'gris', en: [0, 0.05, 0], dentro: pista, opac: 0.6 });
      T.cilindro({ r: 0.04, h: 1.6, c: 'gris', en: [4.2, 0.8, 0], dentro: pista });
      T.caja({ t: [0.02, 0.5, 0.8], c: 'd', en: [4.2, 1.35, 0.4], dentro: pista, etq: 'lo que se esperaba', etqOff: [0, 0.6, 0] });
      c.muro = T.caja({ t: [0.3, 1.2, 1.2], c: 'a', en: [0.4, 0.6, 0], dentro: pista });
      c.tope = T.caja({ t: [0.15, 0.4, 1.2], c: 'b', en: [2.4, 0.2, 0], dentro: pista });
      c.loma = T.esfera({ r: 0.6, c: 'b', en: [0.4, -0.25, 0], esc: [1, 1, 1.4], dentro: pista });
      c.bola = T.esfera({ r: 0.32, c: 'c', en: [-4, 0.35, 0], dentro: pista });
      c.idea = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.mandoP = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 1.9], dentro: pista });
      c.CONEC = [
        { t: 'sin embargo', dice: 'Llovió toda la mañana; sin embargo, el partido se jugó.' },
        { t: 'ahora bien', dice: 'El plan es bueno; ahora bien, solo sirve en verano.' },
        { t: 'aunque', dice: 'Aunque llovió toda la mañana, el partido se jugó.' },
      ];
      c.conec = -1; c.desde = 0; c.probados = new Set();
      c.pintaPista = () => {
        T.ver(c.muro, c.conec === 0); T.ver(c.tope, c.conec === 1); T.ver(c.loma, c.conec === 2);
        c.idea.texto(c.conec < 0 ? 'Elige un conector' : c.CONEC[c.conec].dice);
      };
      // la pelota sale cada vez que cambia el conector: choca y vuelve, frena en el tope o pasa la loma
      T.cada(t => {
        const u = Math.min(1, (t - c.desde) / 2.6);
        let x = -4, y = 0.35;
        if (c.conec === 0) x = u < 0.5 ? -4 + u * 2 * 4 : 0 - (u - 0.5) * 2 * 4;
        if (c.conec === 1) x = -4 + Math.min(1, u * 1.2) * 6;
        if (c.conec === 2) { x = -4 + u * 8; y = 0.35 + Math.max(0, 0.45 - Math.abs(x - 0.4) * 0.5); }
        c.bola.position.set(x, y, 0);
      });

      // --- dominós: cuatro hechos; cada uno tiene que haber provocado el siguiente.
      const dom = nuevo('domino');
      c.fichasD = [
        { t: 'la leche se daña', orden: 2 },
        { t: 'se fue la luz', orden: 0 },
        { t: 'no hay queso fresco', orden: 3 },
        { t: 'la nevera no enfría', orden: 1 },
      ].map((d, k) => {
        const casa = [-3.3 + k * 2.2, 0.75, 2];
        return { ...d, casa, obj: T.caja({ t: [0.35, 1.5, 0.9], c: 'b', en: casa, dentro: dom, redondo: 0.15, etq: d.t, etqOff: [0, 1.05, 0] }) };
      });
      c.caidos = 0;
      c.pintaDom = () => {
        const todos = c.caidos === 4;
        c.fichasD.forEach(d => {
          const ok = d.orden < c.caidos;
          T.anima(d.obj, { en: ok ? [-3 + d.orden * 1.6, todos ? 0.45 : 0.75, -1] : d.casa, rot: [0, 0, todos ? -1.15 : 0] }, todos ? 500 + d.orden * 260 : 500, { resorte: !todos });
          T.color(d.obj, ok ? 'd' : 'b');
        });
      };

      // --- muelle de voces: el narrador, un pescador y la capitanía; cuatro frases buscan a su dueño.
      const muelle = nuevo('muelle');
      T.caja({ t: [9.6, 0.15, 1.4], c: 'gris', en: [0, 0.08, -1.9], dentro: muelle });
      c.duenos = [
        { t: 'narrador', obj: persona(T, { en: [-3.4, 0.15, -1.9], dentro: muelle, c: 'a' }) },
        { t: 'pescador', obj: persona(T, { en: [0, 0.15, -1.9], dentro: muelle, c: 'c' }) },
        { t: 'capitanía', obj: T.caja({ t: [1.4, 1.8, 1.1], c: 'n', en: [3.4, 1.05, -1.9], dentro: muelle }) },
      ];
      c.duenos.forEach(d => T.etiqueta(d.t, { obj: d.obj, off: [0, 2.2, 0], cls: 'eje' }));
      c.frases = [
        { t: 'Llegué al muelle a las seis.', de: 0 },
        { t: '«El mar está bravo».', de: 1 },
        { t: 'Según la capitanía, hoy nadie zarpa.', de: 2 },
        { t: 'Pienso que el pueblo vive del mar.', de: 0 },
      ].map((f, k) => ({ ...f, x: -3.6 + k * 2.4, es: -1, obj: ficha(T, f.t, { en: [-3.6 + k * 2.4, 0.2, 1.7], dentro: muelle, c: 'b', t: [2, 0.3, 0.7] }) }));
      c.lazos = [];
      c.pintaMuelle = () => {
        c.lazos.forEach(l => T.quita(l)); c.lazos = [];
        c.frases.forEach(f => {
          T.color(f.obj, f.es < 0 ? 'b' : 'c');
          if (f.es >= 0) { const d = c.duenos[f.es]; c.lazos.push(T.tubo([[f.x, 0.45, 1.7], [(f.x + d.obj.position.x) / 2, 1.8, 0], [d.obj.position.x, 1.5, -1.9]], { r: 0.04, c: 'd', dentro: muelle, tension: 0.5 })); }
        });
      };

      // --- balanza de citas: el autor defiende una idea y cuelga cada cita del lado en que la usa.
      const bal = nuevo('balanza');
      T.cilindro({ r: 0.12, h: 2.4, c: 'gris', en: [0, 1.2, -0.6], dentro: bal });
      c.brazo = T.grupo({ en: [0, 2.45, -0.6], dentro: bal });
      T.caja({ t: [6.4, 0.12, 0.2], c: 'gris', dentro: c.brazo });
      c.platos = [-3, 3].map(x => T.cilindro({ r: 0.9, h: 0.08, c: 'a', en: [x, -1.1, 0], dentro: c.brazo }));
      c.platos.forEach((p, k) => { T.linea([[p.position.x, 0, 0], [p.position.x, -1.05, 0]], { r: 0.02, c: 'gris', dentro: c.brazo }); T.etiqueta(k ? 'el autor le discute' : 'el autor se apoya', { obj: p, off: [0, -0.5, 0.9], cls: 'eje' }); });
      T.etiqueta('El autor: «La biblioteca del colegio debe seguir abierta».', { obj: c.brazo, off: [0, 1.2, 0], cls: 'grande' });
      c.citas = [
        { t: 'Un concejal: «Las bibliotecas ya sobran»', va: 1 },
        { t: 'Una exalumna: «Ahí aprendí a leer de verdad»', va: 0 },
      ].map((q, k) => ({ ...q, lado: -1, casa: [-1.6 + k * 3.2, 0.2, 2.1], obj: ficha(T, q.t, { en: [-1.6 + k * 3.2, 0.2, 2.1], dentro: bal, c: 'b', t: [2.6, 0.3, 0.7] }) }));
      c.pintaBal = () => {
        const peso = c.citas.reduce((s, q) => s + (q.lado < 0 ? 0 : q.lado ? 1 : -1), 0);
        T.anima(c.brazo, { rot: [0, 0, -peso * 0.12] }, 700, { resorte: true });
        c.citas.forEach(q => T.anima(q.obj, { en: q.lado < 0 ? q.casa : [q.lado ? 3 : -3, 1.55 - (q.lado ? 1 : -1) * peso * 0.35, -0.6] }, 500, { resorte: true }));
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.idea.ver(cual === 'pista');
      };
      c.vista('engranajes');
      return c;
    },

    actos: {
      'icf-lc-estructura-1': {
        4: {
          invita: 'Cinco párrafos quedaron revueltos. Toca primero el que da un dato y luego cada uno que trabaja sobre el anterior: los engranajes giran cuando encajan.',
          pon(T, c) {
            c.vista('engranajes'); c.encajados = 0; c.pintaEng();
            T.camara([0, 7, 8.5], [0, 0.6, 0], 700);
            c.parr.forEach(p => T.toca(p.obj, () => {
              if (p.orden < c.encajados) return;
              if (p.orden === c.encajados) { c.encajados++; c.pintaEng(); T.dice(['Da el dato.', 'Muestra por qué el dato es un problema.', 'Propone algo para el problema.', 'Deja hablar a quien no está de acuerdo con la propuesta.', 'Le responde a esa objeción.'][p.orden]); }
              else T.dice('Ese párrafo trabaja sobre algo que todavía no está. ¿Qué necesita antes?');
            }));
          },
          meta: {
            cumple: c => c.encajados === 5,
            bien: 'Dato, problema, propuesta, objeción y respuesta: cada párrafo se entiende por lo que hace frente al anterior.',
            resuelve(c) { c.encajados = 5; c.pintaEng(); },
          },
        },
        16: {
          invita: 'La tela es la idea; los postes, las oraciones. Toca un poste para sacarlo y mira si la carpa sigue firme. Deja afuera solo lo que no la sostiene.',
          pon(T, c) {
            c.vista('carpa'); c.postesC.forEach(p => { p.fuera = false; }); c.pintaCarpa();
            T.camara([0, 4.5, 9.5], [0, 1.5, 0], 700);
            c.postesC.forEach(p => T.toca(p.obj, () => {
              p.fuera = !p.fuera; c.pintaCarpa();
              if (p.fuera) T.dice(p.sostiene ? 'La tela se cae: esa oración sostiene la idea. Tócala otra vez para ponerla.' : 'La carpa ni se mueve: eso solo adorna.');
            }));
          },
          meta: {
            cumple: c => c.postesC.every(p => p.fuera === !p.sostiene),
            bien: 'El color de las carpas no cambia nada: adorna. El trabajo y los arriendos sí sostienen la idea. La prueba: quítala y mira si la idea sigue igual de firme.',
            resuelve(c) { c.postesC.forEach(p => { p.fuera = !p.sostiene; }); c.pintaCarpa(); },
          },
        },
      },
      'icf-lc-estructura-2': {
        4: {
          invita: 'La pelota va hacia lo que se esperaba. Mueve el mando y prueba los tres conectores: mira cuál la devuelve, cuál la frena y cuál la deja pasar.',
          pon(T, c) {
            c.vista('pista'); c.conec = -1; c.probados = new Set(); c.desde = c.ahora; c.pintaPista();
            T.camara([0, 5.5, 9], [0, 0.8, 0], 700);
            T.arrastra(c.mandoP, { eje: 'x', de: -1, a: 2, paso: 1, valor: -1, nombre: 'Conector', texto: v => (v < 0 ? 'ninguno' : c.CONEC[v].t), mapa: v => -1.5 + v * 1.5, al: v => {
              c.conec = v; c.desde = c.ahora; if (v >= 0) c.probados.add(v); c.pintaPista();
              if (v >= 0) T.dice(['Choca y vuelve: pasó lo contrario de lo esperado.', 'No vuelve, pero se queda corta: le pone un tope.', 'Hay una loma en el camino, pero la pelota llega igual.'][v]);
            } });
          },
          meta: {
            cumple: c => c.probados.size === 3,
            bien: '«Sin embargo» opone: pasa lo contrario. «Ahora bien» no lo niega, le pone un tope. «Aunque» trae un obstáculo que no bastó.',
            resuelve(c) { c.probados = new Set([0, 1, 2]); c.conec = 2; c.pintaPista(); },
          },
        },
        16: {
          invita: 'Cuatro hechos en desorden. Toca primero el que no resulta de ningún otro y luego, uno a uno, el que cada hecho provocó. Si la cadena está bien, caerán todos.',
          pon(T, c) {
            c.vista('domino'); c.caidos = 0; c.pintaDom();
            T.camara([0, 5.5, 9], [0, 0.8, 0], 700);
            c.fichasD.forEach(d => T.toca(d.obj, () => {
              if (d.orden < c.caidos) return;
              if (d.orden === c.caidos) { c.caidos++; c.pintaDom(); if (c.caidos === 4) T.dice('Cada ficha empuja a la siguiente: la cadena cae entera.'); }
              else T.dice('Ese hecho necesita algo que lo provoque antes. ¿Qué tuvo que pasar primero?');
            }));
          },
          meta: {
            cumple: c => c.caidos === 4,
            bien: 'Se fue la luz, la nevera no enfrió, la leche se dañó y no hubo queso fresco. La causa va siempre antes de su resultado.',
            resuelve(c) { c.caidos = 4; c.pintaDom(); },
          },
        },
      },
      'icf-lc-estructura-3': {
        4: {
          invita: 'En este muelle suenan varias voces. Toca cada frase para cambiar de dueño y une cada una con quien la dice. Fíjate en las comillas, en «según» y en «pienso».',
          pon(T, c) {
            c.vista('muelle'); c.frases.forEach(f => { f.es = -1; }); c.pintaMuelle();
            T.camara([0, 6, 9], [0, 0.8, 0], 700);
            c.frases.forEach(f => T.toca(f.obj, () => { f.es = (f.es + 1) % 3; c.pintaMuelle(); }));
          },
          meta: {
            cumple: c => c.frases.every(f => f.es === f.de),
            bien: '«Llegué» y «pienso» son del narrador; las comillas traen al pescador y «según» trae a la capitanía. Una idea sin marca es de quien escribe.',
            resuelve(c) { c.frases.forEach(f => { f.es = f.de; }); c.pintaMuelle(); },
          },
        },
        18: {
          invita: 'El autor cita a dos personas. Toca cada cita para colgarla de un plato: ¿la usa para apoyarse o para discutirle? Mira hacia dónde se inclina la balanza.',
          pon(T, c) {
            c.vista('balanza'); c.citas.forEach(q => { q.lado = -1; }); c.pintaBal();
            T.camara([0, 5, 9.5], [0, 1.4, 0], 700);
            c.citas.forEach(q => T.toca(q.obj, () => { q.lado = q.lado < 0 ? 0 : q.lado === 0 ? 1 : -1; c.pintaBal(); }));
          },
          meta: {
            cumple: c => c.citas.every(q => q.lado === q.va),
            bien: 'Cita al concejal para discutirle: esa idea no es del autor. Cita a la exalumna para apoyarse: su caso sostiene lo que pide. Citar no es estar de acuerdo.',
            resuelve(c) { c.citas.forEach(q => { q.lado = q.va; }); c.pintaBal(); },
          },
        },
      },
    },
  };
})();
