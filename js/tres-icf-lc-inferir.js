// Maqueta 3D del mundo «Leer entre líneas» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// detective con varios montajes: pistas que se juntan, puertas que se cierran, una lupa que busca hilos, un reloj que vuelve
// irónica una frase, pedestales de propósitos, una torre de oraciones, una máquina que comprueba frases y una balanza.
// Cada acto va antes de un paso de la explicación y muestra solo uno de los montajes.
(() => {
  // Piezas de apoyo: una tarjeta de pie con su texto (la etiqueta va pegada: se esconde con su grupo) y una persona sencilla.
  const tarjeta = (T, txt, en, g, c = 'a1', w = 2.8) => T.caja({ t: [w, 0.62, 0.12], c, en, dentro: g, redondo: 0.3, etq: txt, etqOff: [0, 0, 0.15] });
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c, en: [0, 0.55, 0], dentro: p });
    T.esfera({ r: 0.3, c: 'a1', en: [0, 1.4, 0], dentro: p });
    return p;
  };
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta

  TRES.escenas['icf-lc-inferir'] = {
    titulo: 'Mesa del detective en 3D: toca las pistas, mueve la lupa y los mandos para deducir',
    camara: { en: [0, 7, 9.5], mira: [0, 0.8, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Juan entró: paraguas, zapatos con barro, camisa mojada y un reloj ---
      const lluvia = grupo('lluvia'); mesa(lluvia);
      c.objLluvia = [
        T.grupo({ en: [-3.4, 0, 0.6], dentro: lluvia }), T.grupo({ en: [-1.1, 0, 0.6], dentro: lluvia }),
        T.grupo({ en: [1.2, 0, 0.6], dentro: lluvia }), T.grupo({ en: [3.5, 0, 0.6], dentro: lluvia }),
      ];
      T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: c.objLluvia[0] });
      T.cono({ r: 0.75, h: 0.5, c: 'b', en: [0, 1.6, 0], dentro: c.objLluvia[0] });
      T.caja({ t: [0.5, 0.35, 0.9], c: 'n1', en: [-0.3, 0.18, 0], dentro: c.objLluvia[1] });
      T.caja({ t: [0.5, 0.35, 0.9], c: 'n1', en: [0.35, 0.18, 0.1], dentro: c.objLluvia[1] });
      T.caja({ t: [1.2, 1.2, 0.2], c: 'c', en: [0, 0.7, 0], dentro: c.objLluvia[2] });
      T.cilindro({ r: 0.55, h: 0.12, c: 'gris', en: [0, 0.6, 0], rot: [Math.PI / 2, 0, 0], dentro: c.objLluvia[3] });
      ['paraguas mojado', 'zapatos con barro', 'camisa empapada', 'reloj de pared'].forEach((t, k) => T.etiqueta(t, { obj: c.objLluvia[k], off: [0, -0.35, 0.9] }));
      c.dedLluvia = T.etiqueta('', { obj: c.objLluvia[1], off: [1.15, 2.6, -0.6], cls: 'grande' });
      c.gotas = T.particulas(40, { r: 0.05, c: 'b1', dentro: lluvia, ini: k => [((k * 37) % 100) / 10 - 5, 4, ((k * 53) % 60) / 10 - 3],
        mueve: (q, t, k) => { q.y = 4 - ((t * 1.6 + k * 0.37) % 4); } });
      c.pintaLluvia = () => {
        c.objLluvia.forEach((o, k) => T.brillo(o, c.sel.has(k), 'oro'));
        const ok = c.sel.has(0) && c.sel.has(1) && c.sel.has(2) && !c.sel.has(3);
        c.dedLluvia.texto(ok ? 'Deducción: afuera llovió' : '¿Qué pasó afuera?');
        T.ver(c.gotas, ok);
      };

      // --- 2. El perro que ladra: cada pista cierra puertas ---
      const perro = grupo('perro'); mesa(perro);
      const cuerpo = T.grupo({ en: [-3.2, 0, 0.8], dentro: perro });
      T.caja({ t: [1.5, 0.6, 0.6], c: 'a3', en: [0, 0.75, 0], dentro: cuerpo, redondo: 0.4 });
      T.caja({ t: [0.6, 0.55, 0.55], c: 'a3', en: [0.95, 1.2, 0], dentro: cuerpo, redondo: 0.4 });
      [[-0.55, -0.2], [-0.55, 0.2], [0.55, -0.2], [0.55, 0.2]].forEach(([x, z]) => T.cilindro({ r: 0.09, h: 0.5, c: 'a3', en: [x, 0.25, z], dentro: cuerpo }));
      c.correa = T.tubo([[1.1, 1.0, 0.2], [1.6, 0.6, 0.7], [2.2, 0.15, 0.9]], { r: 0.05, c: 'oro', dentro: cuerpo });
      c.puertas = ['hambre', 'susto', 'jugar', 'salir a pasear'].map((t, k) => T.caja({ t: [1.2, 1.9, 0.15], c: 'c', en: [-0.2 + k * 1.55, 0.95, -1.6], dentro: perro, redondo: 0.15, etq: t, etqOff: [0, 1.25, 0] }));
      c.pistasPerro = ['ladra', 'trae la correa', 'son las 5: la hora del paseo'].map((t, k) => quieto(T.cilindro({ r: 0.32, h: 0.2, c: 'b', en: [-3.6 + k * 2.1, 0.12, 2.2], dentro: perro, etq: t, etqOff: [0, 0.5, 0.2] })));
      // cada pista deja abiertas solo las explicaciones que encajan con ella
      const encaja = [[0, 1, 2, 3], [2, 3], [0, 3]];
      c.abiertas = () => [0, 1, 2, 3].filter(p => [...c.selP].every(k => encaja[k].includes(p)));
      c.cuenta = T.etiqueta('', { obj: c.puertas[0], off: [-1.4, 1.7, 0], cls: 'grande' });
      c.pintaPerro = () => {
        const ab = c.abiertas();
        c.puertas.forEach((p, k) => T.anima(p, { rot: [ab.includes(k) ? 0 : -1.45, 0, 0], c: ab.includes(k) ? 'c' : 'gris' }, 500));
        c.pistasPerro.forEach((p, k) => T.anima(p, { en: [-3.6 + k * 2.1, c.selP.has(k) ? 0.35 : 0.12, 2.2], c: c.selP.has(k) ? 'oro' : 'b' }, 300));
        T.ver(c.correa, c.selP.has(1));
        c.cuenta.texto(ab.length === 1 ? 'Queda una sola puerta' : `${ab.length} posibilidades abiertas`);
      };

      // --- 3. La lupa y los hilos: lo que una pista sostiene y lo que no ---
      const lupaG = grupo('lupa'); mesa(lupaG);
      const caja = T.grupo({ en: [-3.4, 0, -1.2], dentro: lupaG });
      T.caja({ t: [1.6, 0.7, 0.8], c: 'bad', en: [0, 0.35, 0], dentro: caja });
      T.toro({ r: 0.35, grosor: 0.06, c: 'gris', en: [0, 0.75, 0], dentro: caja });
      T.etiqueta('Pista: lleva una caja de herramientas', { obj: caja, off: [0, 1.5, 0] });
      c.ideas = ['Usa herramientas en su trabajo', 'Sabe usar un martillo', 'Es la mejor mecánica del país'];
      c.apoyo = [true, true, false];
      c.ideaCartas = c.ideas.map((t, k) => tarjeta(T, t, [-0.4 + k * 0.2, 0.8, -1.6 + k * 1.6], lupaG, 'a1', 3.6));
      c.hilos = c.ideas.map((t, k) => T.linea([[-2.6, 0.8, -1.2], [-2.2 + k * 0.2, 0.8, -1.6 + k * 1.6]], { r: 0.035, c: 'oro', dentro: lupaG }));
      c.lupa = T.grupo({ en: [2.6, 1.5, -1.6], dentro: lupaG });
      T.toro({ r: 0.5, grosor: 0.08, c: 'b', dentro: c.lupa });
      T.cilindro({ r: 0.07, h: 0.9, c: 'n1', en: [0.6, -0.6, 0], rot: [0, 0, 0.8], dentro: c.lupa });
      c.pintaLupa = () => {
        c.hilos.forEach((h, k) => T.ver(h, c.lupaEn === k && c.apoyo[k]));
        c.ideaCartas.forEach((h, k) => T.color(h, c.lupaEn === k ? (c.apoyo[k] ? 'c' : 'bad') : 'a1'));
      };

      // --- 4. «¡Qué puntual!» y el reloj: cuando las pistas chocan con las palabras ---
      const iron = grupo('ironia'); mesa(iron);
      const reloj = T.grupo({ en: [2.6, 2.2, -1.6], dentro: iron });
      T.cilindro({ r: 1.1, h: 0.2, c: 'a1', rot: [Math.PI / 2, 0, 0], dentro: reloj });
      T.caja({ t: [0.1, 0.7, 0.06], c: 'n', en: [0, 0.3, 0.15], dentro: reloj });
      c.minutero = T.grupo({ en: [0, 0, 0.18], dentro: reloj });
      T.caja({ t: [0.07, 0.95, 0.05], c: 'b', en: [0, 0.45, 0], dentro: c.minutero });
      T.etiqueta('La cita era a las 7:00', { obj: reloj, off: [0, 1.55, 0] });
      c.ella = persona(T, [-2.6, 0, 0.4], 'c', iron);
      c.ceja = T.caja({ t: [0.42, 0.08, 0.08], c: 'n', en: [0, 1.58, 0.28], dentro: c.ella });
      c.andres = persona(T, [0.4, 0, 0.8], 'a', iron);
      c.globo = T.etiqueta('«¡Qué puntual es Andrés!»', { obj: c.ella, off: [0, 2.3, 0], cls: 'grande' });
      c.leeIron = T.etiqueta('', { obj: c.andres, off: [0, 2.2, 0] });
      c.pintaIron = () => {
        c.minutero.rotation.z = -c.tarde / 60 * Math.PI * 2;
        c.andres.position.x = 0.4 + c.tarde / 60 * 1.4;
        c.ceja.rotation.z = Math.min(1, c.tarde / 45) * 0.45;
        c.leeIron.texto(c.tarde === 0 ? 'Andrés llega a las 7:00' : `Andrés llega ${c.tarde} min tarde`);
      };

      // --- 5. Cuatro pedestales de propósito y un texto que se lleva a uno ---
      const prop = grupo('proposito'); mesa(prop);
      c.propX = [-3.6, -1.2, 1.2, 3.6];
      c.lector = ['el lector sabe algo nuevo', 'el lector sigue una historia', 'el lector lo hace paso a paso', 'el lector cambia de idea o actúa'];
      c.pedestal = ['informar', 'contar', 'instruir', 'convencer'].map((t, k) => T.cilindro({ r: 0.75, r2: 0.85, h: 0.6, c: 'b', en: [c.propX[k], 0.3, 0.6], dentro: prop, etq: t, etqOff: [0, -0.1, 1.2] }));
      c.texto = T.caja({ t: [1.5, 1.0, 0.1], c: 'blanco', en: [c.propX[0], 2.1, 0.6], dentro: prop, redondo: 0.1 });
      c.textoEtq = T.etiqueta('', { obj: c.texto, off: [0, 1.25, 0], cls: 'grande' });
      c.efecto = T.etiqueta('', { obj: c.texto, off: [0, -2.4, 1.6] });
      c.pintaProp = () => {
        c.pedestal.forEach((p, k) => T.color(p, k === c.prop ? 'c' : 'b'));
        c.efecto.texto(`Si lo logra: ${c.lector[c.prop]}`);
      };

      // --- 6. Torre: el caso y el dato sostienen la petición ---
      const torre = grupo('torre'); mesa(torre);
      c.bloques = ['Caso: doña Rosa se cayó en el andén roto', 'Dato: hubo 14 caídas en esa cuadra', 'Firma para que arreglen el andén']
        .map((t, k) => quieto(T.caja({ t: [3.2, 0.7, 1.1], c: 'a1', en: [-3 + k * 3, 0.35, 1.8], dentro: torre, redondo: 0.2, etq: t, etqOff: [0, 0.6, 0.4] })));
      c.flechasT = [T.flecha([-1.6, 1.0, 0], [-0.4, 1.9, 0], { c: 'oro', r: 0.05, dentro: torre }), T.flecha([1.6, 1.0, 0], [0.4, 1.9, 0], { c: 'oro', r: 0.05, dentro: torre })];
      c.todoT = T.etiqueta('', { obj: c.flechasT[0], off: [1.6, 2.8, 0], cls: 'grande' });
      const sitio = [[-1.75, 0.45, 0], [1.75, 0.45, 0], [0, 1.6, 0]];
      c.pintaTorre = () => {
        c.bloques.forEach((b, k) => { const i = c.pila.indexOf(k); T.anima(b, { en: i < 0 ? [-3 + k * 3, 0.35, 1.8] : sitio[i], c: i < 0 ? 'a1' : 'c' }, 500); });
        const ok = c.pila.length === 3 && c.pila[2] === 2;
        c.flechasT.forEach(f => T.ver(f, ok));
        c.todoT.texto(ok ? 'Todo el texto busca: convencer' : '');
      };

      // --- 7. Un cuento que termina vendiendo ---
      const disf = grupo('disfraz'); mesa(disf);
      c.lineas = ['Pedro siempre llegaba tarde al colegio.', 'Su reloj viejo nunca sonaba.', 'Un día estrenó el despertador Trino.', 'Pide el tuyo hoy en tu tienda.'];
      c.hojas = c.lineas.map((t, k) => T.caja({ t: [5.4, 0.12, 0.8], c: k === 3 ? 'd1' : 'blanco', en: [0.6, 0.2 + k * 0.02, -1.8 + k * 1.05], dentro: disf, etq: t, etqOff: [0, 0.35, 0] }));
      c.genero = T.etiqueta('', { obj: c.hojas[0], off: [-4.2, 1.6, 0], cls: 'grande' });
      c.mostrador = T.grupo({ en: [-3.6, 0, 1.6], dentro: disf });
      T.caja({ t: [1.4, 0.9, 0.8], c: 'd', en: [0, 0.45, 0], dentro: c.mostrador });
      T.cilindro({ r: 0.25, h: 0.35, c: 'oro', en: [0, 1.1, 0], dentro: c.mostrador });
      c.pintaDisf = () => {
        c.hojas.forEach((h, k) => T.ver(h, k < c.leidas));
        c.genero.texto(c.leidas === 4 ? 'Es publicidad: quiere vender' : 'Parece un cuento');
        T.ver(c.mostrador, c.leidas === 4);
      };

      // --- 8. Máquina comprobadora: ¿qué instrumento decide la frase? ---
      const maq = grupo('maquina'); mesa(maq);
      c.maquina = T.caja({ t: [2.2, 1.5, 1.4], c: 'n1', en: [1.8, 0.75, -0.8], dentro: maq, redondo: 0.1 });
      c.foco = T.esfera({ r: 0.28, c: 'gris', en: [1.8, 1.75, -0.8], dentro: maq });
      c.instr = {
        metro: T.caja({ t: [2.4, 0.08, 0.3], c: 'oro', en: [1.8, 1.6, 0.4], dentro: maq }),
        reloj: T.cilindro({ r: 0.4, h: 0.1, c: 'b1', en: [1.8, 1.9, 0.4], rot: [Math.PI / 2, 0, 0], dentro: maq }),
        conteo: T.grupo({ dentro: maq }),
      };
      for (let k = 0; k < 6; k++) T.caja({ t: [0.06, 0.5, 0.06], c: 'blanco', en: [1.3 + k * 0.2, 1.8, 0.4], rot: [0, 0, k === 5 ? 1.1 : 0], dentro: c.instr.conteo });
      c.veredicto = T.etiqueta('', { obj: c.maquina, off: [0, 2.0, 0], cls: 'grande' });
      T.caja({ t: [2.2, 0.4, 1.2], c: 'c3', en: [-3.2, 0.2, 2.0], dentro: maq, etq: 'se comprueba', etqOff: [0, 0.5, 0.5] });
      T.caja({ t: [2.2, 0.4, 1.2], c: 'a3', en: [3.8, 0.2, 2.0], dentro: maq, etq: 'se juzga', etqOff: [0, 0.5, 0.5] });
      c.pintaMaq = () => {
        const f = c.frases[c.enMaq];
        Object.entries(c.instr).forEach(([n, o]) => T.ver(o, !!f && f.inst === n));
        T.color(c.foco, !f ? 'gris' : f.inst ? 'ok' : 'd');
        c.veredicto.texto(!f ? 'Pon una frase en la máquina'
          : f.inst ? `Se revisa con ${{ metro: 'un metro', reloj: 'un reloj', conteo: 'un conteo' }[f.inst]}`
            : f.t.startsWith('Es un hecho') ? 'Dice «es un hecho», pero nada lo mide' : 'Ningún instrumento lo decide');
      };
      // pone las frases del acto como tarjetas; al tocarlas pasan por la máquina y caen en su lado
      c.ponFrases = (T, lista) => {
        c.frases = lista; c.enMaq = -1; c.probadas = new Set(); c.pintaMaq();
        lista.forEach((f, k) => {
          const t = quieto(tarjeta(T, f.t, [-2.4, 0.5, -1.8 + k * 1.15], null, 'a1', 4.2));
          T.toca(t, () => {
            if (c.probadas.has(k)) return;
            c.enMaq = k; c.probadas.add(k); c.pintaMaq();
            T.anima(t, { en: [1.8, 1.9, -0.1] }, 500);
            setTimeout(() => T.anima(t, { en: [f.inst ? -3.2 : 3.8, 0.75 + k * 0.15, 2.0], esc: 0.6 }, 600), 1700);
          });
        });
      };

      // --- 9. Palabras que avisan un juicio ---
      const pal = grupo('palabras'); mesa(pal);
      ['Para mí, esta panadería es la mejor.', 'Las tiendas deberían abrir más temprano.', 'El mango de este patio da fruta en mayo.']
        .forEach((t, k) => tarjeta(T, t, [-1.8, 0.45, -1.8 + k * 1.6], pal, 'a1', 5));
      c.chipsT = ['para mí', 'la mejor', 'deberían', 'en mayo'];
      c.juicio = [true, true, true, false];
      c.dichoChip = ['«Para mí» avisa un juicio personal.', '«La mejor» califica: otro puede pensar distinto.', '«Deberían» dice cómo tendrían que ser las cosas.', '«En mayo» se revisa mirando el árbol en mayo.'];
      c.chips = c.chipsT.map((t, k) => T.cilindro({ r: 0.42, h: 0.22, c: 'b', en: [2.6 + (k % 2) * 1.5, 0.12, -1.8 + [0, 0, 1.6, 3.2][k]], dentro: pal, etq: t, etqOff: [0, 0.45, 0.3] }));
      c.pintaPal = () => c.chips.forEach((ch, k) => T.color(ch, c.marcadas.has(k) ? 'd' : 'b'));

      // --- 10. Balanza: un hecho hace pesar una opinión ---
      const bal = grupo('balanza'); mesa(bal);
      T.cilindro({ r: 0.6, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
      T.cilindro({ r: 0.1, h: 2.6, c: 'gris', en: [0, 1.4, 0], dentro: bal });
      c.brazo = T.caja({ t: [5.6, 0.14, 0.2], c: 'n1', en: [0, 2.7, 0], dentro: bal });
      // los platillos cuelgan derechos de las puntas del brazo, que se inclina
      c.punta = (i, ang) => [(i ? 2.7 : -2.7) * Math.cos(ang), 2.7 + (i ? 2.7 : -2.7) * Math.sin(ang) - 1.1, 0];
      c.platos = [0, 1].map(i => { const p = T.grupo({ en: c.punta(i, 0), dentro: bal }); T.linea([[0, 1.1, 0], [0, 0.1, 0]], { r: 0.02, c: 'gris', dentro: p }); T.cilindro({ r: 0.8, h: 0.1, c: 'a1', dentro: p }); return p; });
      T.etiqueta('Opinión: conviene un semáforo', { obj: c.platos[0], off: [0, -0.6, 0.6] });
      T.etiqueta('la duda', { obj: c.platos[1], off: [0, -0.6, 0.6] });
      T.caja({ t: [0.6, 0.5, 0.6], c: 'gris', en: [0, 0.3, 0], dentro: c.platos[1] });
      c.pesas = [{ t: 'Hecho: hubo 12 choques allí este año', peso: 1 }, { t: 'Otra opinión: los semáforos son feos', peso: 0 }]
        .map((p, k) => ({ ...p, o: quieto(T.caja({ t: [0.7, 0.6, 0.7], c: k ? 'b1' : 'c', en: [-3.8 + k * 7.4, 0.3, 2.0], dentro: bal, etq: p.t, etqOff: [0, 0.6, 0.3] })) }));
      c.ang = 0; c.angMeta = -0.12; c.colgadas = new Set();
      T.cada(() => {
        c.ang += (c.angMeta - c.ang) * 0.06;
        c.brazo.rotation.z = c.ang;
        c.platos.forEach((p, i) => { const [x, y, z] = c.punta(i, c.ang); p.position.set(x, y, z); });
        c.pesas.forEach((p, k) => { if (p.peso && c.colgadas.has(k)) { const [x, y, z] = c.punta(0, c.ang); p.o.position.set(x, y + 0.36, z); } });
      });
      c.pintaBal = () => {
        const peso = c.pesas.reduce((s, p, k) => s + (c.colgadas.has(k) ? p.peso : 0), 0);
        c.angMeta = peso ? 0.22 : -0.12;
        c.pesas.forEach((p, k) => { if (!(p.peso && c.colgadas.has(k))) T.anima(p.o, { en: [-3.8 + k * 7.4, c.colgadas.has(k) ? 2.4 : 0.3, 2.0] }, 600); });
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-inferir-1': {
        0: {
          invita: 'Juan acaba de entrar a la casa y dejó esto sobre la mesa. Toca las cosas que te dicen algo del clima de afuera.',
          pon(T, c) {
            c.muestra('lluvia'); c.sel = new Set(); c.pintaLluvia(); T.camara([0, 6.5, 9], [0, 1, 0], 700);
            c.objLluvia.forEach((o, k) => T.toca(o, () => {
              c.sel.has(k) ? c.sel.delete(k) : c.sel.add(k); c.pintaLluvia();
              if (k === 3 && c.sel.has(3)) T.dice('El reloj está ahí llueva o no: no dice nada del clima.');
            }));
          },
          meta: { cumple: c => c.sel.has(0) && c.sel.has(1) && c.sel.has(2) && !c.sel.has(3), bien: 'Nadie escribió «llovió», pero el paraguas, el barro y la camisa juntos lo muestran. Eso es deducir.', resuelve(c) { c.sel = new Set([0, 1, 2]); c.pintaLluvia(); } },
        },
        3: {
          invita: 'Este perro ladra. ¿Qué querrá? Toca las pistas de abajo una por una y mira cuántas puertas de explicación quedan abiertas.',
          pon(T, c) {
            c.muestra('perro'); c.selP = new Set(); c.pintaPerro(); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.pistasPerro.forEach((p, k) => T.toca(p, () => { c.selP.has(k) ? c.selP.delete(k) : c.selP.add(k); c.pintaPerro(); }));
          },
          meta: { cumple: c => c.abiertas().length === 1, bien: 'Una pista sola deja varias puertas abiertas; juntas dejan una: el perro quiere salir a pasear.', resuelve(c) { c.selP = new Set([0, 1, 2]); c.pintaPerro(); } },
        },
        7: {
          invita: 'Arrastra la lupa por las ideas sobre esta mujer. Si una idea tiene una pista detrás, aparece un hilo. Detén la lupa en la que no tiene de dónde agarrarse.',
          pon(T, c) {
            c.muestra('lupa'); c.lupaEn = 0; c.pintaLupa(); T.camara([1, 6.5, 8], [0.4, 0.8, 0], 700);
            T.arrastra(c.lupa, { eje: 'z', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lupa', texto: v => c.ideas[v], mapa: v => -1.6 + v * 1.6, al: v => { c.lupaEn = v; c.pintaLupa(); } });
          },
          meta: { cumple: c => c.lupaEn === 2, bien: 'Ninguna pista llega a «la mejor del país»: eso es una suposición, no una deducción.', resuelve(c) { c.lupaEn = 2; c.pintaLupa(); } },
        },
        9: {
          invita: 'Ella dice «¡Qué puntual es Andrés!». Mueve la hora en que llega Andrés hasta una hora tarde y mira cómo cambia lo que en verdad quiere decir.',
          pon(T, c) {
            c.muestra('ironia'); c.tarde = 0; c.pintaIron(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
            T.arrastra(c.andres, { eje: 'x', de: 0, a: 60, paso: 15, valor: 0, nombre: 'Llega tarde', texto: v => `${v} min`, mapa: v => 0.4 + v / 60 * 1.4, al: v => { c.tarde = v; c.pintaIron(); } });
          },
          meta: { cumple: c => c.tarde === 60, bien: 'Con una hora de retraso y la frente arrugada, «qué puntual» ya no elogia: reclama. Es una ironía.', resuelve(c) { c.tarde = 60; c.pintaIron(); } },
        },
      },
      'icf-lc-inferir-2': {
        0: {
          invita: 'Este papel dice «Bate dos huevos y agrega la harina». Arrastra el papel hasta el pedestal de lo que busca, según lo que lograría en el lector.',
          pon(T, c) {
            c.muestra('proposito'); c.prop = 0; c.textoEtq.texto('«Bate dos huevos y agrega la harina»'); c.pintaProp(); T.camara([0, 6, 9], [0, 1, 0], 700);
            T.arrastra(c.texto, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Pedestal', texto: v => ['informar', 'contar', 'instruir', 'convencer'][v], mapa: v => c.propX[v], al: v => { c.prop = v; c.pintaProp(); } });
          },
          meta: { cumple: c => c.prop === 2, bien: 'Una receta quiere que hagas algo paso a paso: su propósito es instruir.', resuelve(c) { c.prop = 2; c.pintaProp(); } },
        },
        5: {
          invita: 'Ahora el papel dice «Esa noche, el abuelo halló una carta escondida en un libro». Arrastra el papel al pedestal que le corresponde.',
          pon(T, c) {
            c.muestra('proposito'); c.prop = 3; c.textoEtq.texto('«Esa noche, el abuelo halló una carta»'); c.pintaProp(); T.camara([0, 6, 9], [0, 1, 0], 700);
            T.arrastra(c.texto, { eje: 'x', de: 0, a: 3, paso: 1, valor: 3, nombre: 'Pedestal', texto: v => ['informar', 'contar', 'instruir', 'convencer'][v], mapa: v => c.propX[v], al: v => { c.prop = v; c.pintaProp(); } });
          },
          meta: { cumple: c => c.prop === 1, bien: 'Narra lo que le pasó a alguien: su propósito es contar.', resuelve(c) { c.prop = 1; c.pintaProp(); } },
        },
        7: {
          invita: 'Arma la torre de este texto: toca los bloques para apilarlos. Pon arriba la oración a la que sirven las otras dos.',
          pon(T, c) {
            c.muestra('torre'); c.pila = []; c.pintaTorre(); T.camara([0, 5.5, 9.5], [0, 1, 0], 700);
            c.bloques.forEach((b, k) => T.toca(b, () => {
              const i = c.pila.indexOf(k); if (i >= 0) c.pila.splice(i, 1); else if (c.pila.length < 3) c.pila.push(k);
              c.pintaTorre();
            }));
          },
          meta: { cumple: c => c.pila.length === 3 && c.pila[2] === 2, bien: 'El caso y el dato sostienen la petición: por eso el propósito de todo el texto es convencer.', resuelve(c) { c.pila = [0, 1, 2]; c.pintaTorre(); } },
        },
        9: {
          invita: 'Esto empieza como un cuento. Mueve el mando para leer línea por línea hasta el final y mira qué es de verdad.',
          pon(T, c) {
            c.muestra('disfraz'); c.leidas = 1; c.pintaDisf(); T.camara([0, 7, 7.5], [0, 0.5, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-2.6, 0.3, -1.8] });
            T.arrastra(marca, { eje: 'z', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Lee hasta la línea', texto: v => `${v} de 4`, mapa: v => -1.8 + (v - 1) * 1.05, al: v => { c.leidas = v; c.pintaDisf(); } });
          },
          meta: { cumple: c => c.leidas === 4, bien: 'El final le habla directo al lector: «pide el tuyo». La historia estaba ahí para vender.', resuelve(c) { c.leidas = 4; c.pintaDisf(); } },
        },
      },
      'icf-lc-inferir-3': {
        0: {
          invita: 'Toca cada frase para meterla en la máquina comprobadora. Mira cuál se puede revisar con un instrumento y cuál no.',
          pon(T, c) {
            c.muestra('maquina'); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.ponFrases(T, [{ t: 'El salón mide 8 metros de largo.', inst: 'metro' }, { t: 'El salón es el más bonito del colegio.', inst: null }]);
          },
          meta: { cumple: c => c.probadas.size === 2, bien: 'Un hecho se puede comprobar con un metro, un reloj o un conteo; una opinión depende de quién juzga.', resuelve(c) { c.probadas = new Set([0, 1]); c.enMaq = 1; c.pintaMaq(); } },
        },
        3: {
          invita: 'Toca las palabras de la derecha que avisan que alguien está juzgando. Si tocas una que se puede revisar, vuelve a tocarla para soltarla.',
          pon(T, c) {
            c.muestra('palabras'); c.marcadas = new Set(); c.pintaPal(); T.camara([0.5, 6.5, 8.5], [0.5, 0.5, 0], 700);
            c.chips.forEach((ch, k) => T.toca(ch, () => { c.marcadas.has(k) ? c.marcadas.delete(k) : c.marcadas.add(k); c.pintaPal(); T.dice(c.dichoChip[k]); }));
          },
          meta: { cumple: c => c.juicio.every((j, k) => j === c.marcadas.has(k)), bien: '«Para mí», «la mejor» y «deberían» anuncian un juicio; «en mayo» se puede revisar.', resuelve(c) { c.marcadas = new Set([0, 1, 2]); c.pintaPal(); } },
        },
        7: {
          invita: 'La balanza pesa una opinión contra la duda. Toca las pesas para colgarlas del lado de la opinión y busca la que la hace bajar.',
          pon(T, c) {
            c.muestra('balanza'); c.colgadas = new Set(); c.pintaBal(); T.camara([0, 5.5, 9.5], [0, 1.6, 0], 700);
            c.pesas.forEach((p, k) => T.toca(p.o, () => {
              c.colgadas.has(k) ? c.colgadas.delete(k) : c.colgadas.add(k); c.pintaBal();
              if (!p.peso && c.colgadas.has(k)) T.dice('Una opinión más no pesa: no se puede comprobar.');
            }));
          },
          meta: { cumple: c => c.colgadas.has(0), bien: 'El dato de los choques se puede comprobar y hace pesar la opinión. Aun así, sigue siendo una opinión.', resuelve(c) { c.colgadas = new Set([0]); c.pintaBal(); } },
        },
        9: {
          invita: 'Mete estas tres frases en la máquina, una por una. Una de ellas se disfraza de hecho: mira qué dice la máquina de cada una.',
          pon(T, c) {
            c.muestra('maquina'); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.ponFrases(T, [{ t: 'Es un hecho que el fútbol es el mejor deporte.', inst: null }, { t: '18 de 30 estudiantes prefieren el fútbol.', inst: 'conteo' }, { t: 'Todo el mundo sabe que el recreo es corto.', inst: null }]);
          },
          meta: { cumple: c => c.probadas.size === 3, bien: 'Decir «es un hecho» o «todo el mundo sabe» no prueba nada; los 18 de 30 sí se pueden contar.', resuelve(c) { c.probadas = new Set([0, 1, 2]); c.enMaq = 0; c.pintaMaq(); } },
        },
      },
    },
  };
})();
