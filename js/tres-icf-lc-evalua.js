// Maqueta 3D del mundo «Evaluar lo que se lee» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Un puente
// de ideas con pilares (el supuesto es el pilar que no se ve pero sostiene), tres frases que apuntan a una intención, una torre
// de respaldo que tiene que llegar hasta lo que se afirma, cartas con trampas, una ciudad donde se hace una encuesta y escenas
// de valores: dos caminos, una fila, una escuela vista con tres lentes y una plata que se va o vuelve.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g, esc = 1) => {
    const p = T.grupo({ en, dentro: g, esc });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };

  TRES.escenas['icf-lc-evalua'] = {
    titulo: 'Evaluar en 3D: quita pilares del puente, apila respaldo y mira con otros lentes',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. El puente de una idea: sus pilares, escritos o dados por hechos ---
      const pu = grupo('puente');
      T.caja({ t: [10.4, 0.2, 5.6], c: 'n', en: [0, -0.1, 0], dentro: pu, rugoso: 0.9 });
      T.caja({ t: [7.4, 0.12, 4.4], c: 'b3', en: [0, 0.75, 0], dentro: pu, opac: 0.55 });   // el agua: lo que no se escribe queda abajo
      [-4.3, 4.3].forEach(x => T.caja({ t: [1.8, 2.0, 4.4], c: 'c3', en: [x, 1.0, 0], dentro: pu }));
      c.tablero = quieto(T.caja({ t: [7.0, 0.22, 1.6], c: 'c', en: [0, 2.1, 0], dentro: pu, redondo: 0.1 }));
      c.idea = T.etiqueta('', { obj: c.tablero, off: [0, 0.65, 0], cls: 'grande' });
      c.estado = T.etiqueta('', { obj: c.tablero, off: [0, 1.5, 0] });
      c.pintaPuente = () => {
        const cae = c.quitado >= 0 && c.pilares[c.quitado].sup;
        T.anima(c.tablero, { en: [0, cae ? 1.1 : 2.1, 0], rot: [0, 0, cae ? 0.32 : 0], c: cae ? 'bad' : 'c' }, 700, { resorte: !cae });
        c.pilares.forEach((p, k) => T.anima(p.o, { en: [p.x, k === c.quitado ? -0.4 : 1.0, 0.2] }, 600));
        c.estado.texto(c.quitado < 0 ? 'Toca un pilar para quitarlo' : cae ? 'Sin ese pilar, la idea se cae' : 'Sin ese pilar, la idea aguanta');
      };
      // pilares del acto: escritos (arriba del agua, no se quitan) o no escritos (bajo el agua)
      c.ponPuente = (T, idea, lista) => {
        c.idea.texto(idea); c.quitado = -1;
        c.pilares = lista.map((p, k) => {
          const x = -2.4 + k * 2.4;
          const o = quieto(T.cilindro({ r: 0.34, h: 2.0, c: p.escrito ? 'c3' : 'a', en: [x, 1.0, 0.2], etq: (p.escrito ? 'escrito: ' : 'no escrito: ') + p.t, etqOff: [0, k % 2 ? -0.75 : 0.25, 1.1] }));
          const pil = { ...p, o, x };
          T.toca(o, () => {
            if (p.escrito) { T.dice('Esta está escrita en el texto: es una premisa, no algo que se da por hecho.'); return; }
            c.quitado = c.quitado === k ? -1 : k; c.pintaPuente();
          });
          return pil;
        });
        c.pintaPuente();
      };

      // --- 2. Tres frases y la intención de todo el texto ---
      const it = grupo('intencion'); mesa(it);
      c.centro = T.cilindro({ r: 0.9, h: 0.5, c: 'n1', en: [0, 0.25, -0.6], dentro: it });
      c.intEtq = T.etiqueta('', { obj: c.centro, off: [0, 1.0, 0], cls: 'grande' });
      c.frasesI = [
        { t: 'Sirve solo lo que vas a comer.', hace: 'invita a hacer algo', x: -3.4, z: 1.4 },
        { t: 'Aquí se bota media olla de arroz a la semana.', hace: 'informa con un dato', x: 0, z: 2.2 },
        { t: 'Mientras tanto, el vecino se acuesta sin cenar.', hace: 'busca que sientas', x: 3.4, z: 1.4 },
      ].map(f => ({ ...f, o: T.caja({ t: [2.9, 0.4, 0.8], c: 'a1', en: [f.x, 0.2, f.z], dentro: it, redondo: 0.2, etq: f.t, etqOff: [0, 0.45, 0.3] }),
        r: T.flecha([f.x * 0.8, 0.5, f.z * 0.8], [f.x * 0.25, 0.5, -0.6 + (f.z + 0.6) * 0.35], { c: 'oro', r: 0.05, dentro: it }) }));
      c.pintaInt = () => {
        c.frasesI.forEach((f, k) => { T.color(f.o, c.luz.has(k) ? 'c' : 'a1'); T.ver(f.r, c.luz.has(k)); });
        T.color(c.centro, c.luz.size === 3 ? 'oro' : 'n1');
        c.intEtq.texto(c.luz.size === 3 ? 'Todo junto: que no desperdicies comida' : 'Intención del texto: ¿?');
      };

      // --- 3. Torre de respaldo y plataforma de lo que se afirma ---
      const to = grupo('torre'); mesa(to);
      c.plat = T.caja({ t: [3.4, 0.2, 2.0], c: 'c', en: [1.6, 3.2, -0.4], dentro: to });
      c.platEtq = T.etiqueta('', { obj: c.plat, off: [0, 0.55, 0], cls: 'grande' });
      c.hueco = T.caja({ t: [0.08, 1, 0.08], c: 'bad', en: [-0.2, 2, -0.4], dentro: to });
      c.alto = () => 0.2 + c.resp.reduce((s, r) => s + (r.puesto ? r.h : 0), 0);
      c.pintaTorre = () => {
        const y = c.niveles ? c.niveles[c.nivel] : c.platY;
        T.anima(c.plat, { en: [1.6, y, -0.4] }, 600);
        c.platEtq.texto(c.niveles ? c.dichos[c.nivel] : c.dicho);
        let a = 0.2;
        c.resp.forEach(r => { if (r.puesto) { T.anima(r.o, { en: [-0.2, a + r.h / 2, -0.4] }, 500); a += r.h; } else T.anima(r.o, { en: r.casa }, 500); });
        const falta = y - 0.1 - a;
        T.ver(c.hueco, falta > 0.05);
        c.hueco.scale.y = Math.max(0.01, falta); c.hueco.position.y = a + Math.max(0.01, falta) / 2;
      };
      c.ponResp = (T, lista) => {
        c.resp = lista.map((r, k) => {
          const casa = [-3.8, r.h / 2, 0.8 + k * 1.0];
          const o = quieto(T.caja({ t: [1.6, r.h, 0.9], c: r.c || 'b', en: r.fijo ? [-0.2, 0.2 + r.h / 2, -0.4] : casa, etq: r.t, etqOff: r.fijo ? [-2.2, 0, 0.5] : [0, 0, 0.6] }));
          const it = { ...r, o, casa, puesto: !!r.fijo };
          if (!r.fijo) T.toca(o, () => { it.puesto = !it.puesto; c.pintaTorre(); });
          return it;
        });
        c.pintaTorre();
      };

      // --- 4. Cartas con trampas: se voltean y dicen su nombre ---
      const tr = grupo('trampas'); mesa(tr);
      T.linea([[-4.6, 3.4, -0.8], [4.6, 3.4, -0.8]], { r: 0.03, c: 'gris', dentro: tr });
      c.trampas = [
        ['«Siempre se ha hecho así»', 'Costumbre: lo viejo no prueba lo bueno'],
        ['«No le hagas caso: es un niño»', 'Ataque: habla de quien lo dice'],
        ['«O estudias medicina o fracasas»', 'Falsa elección: hay más salidas'],
        ['«Es natural, así que es sano»', 'Natural no es lo mismo que sano'],
      ].map(([a, b], k) => {
        const o = quieto(T.caja({ t: [2.0, 1.4, 0.08], c: 'a1', en: [-3.45 + k * 2.3, 2.5, -0.8], dentro: tr, redondo: 0.1 }));
        return { a, b, o, e: T.etiqueta(a, { obj: o, off: [0, (k % 2 ? -1.3 : 1.15), 0.2] }) };
      });
      c.pintaTr = () => c.trampas.forEach((t, k) => {
        const v = c.vueltas.has(k);
        T.anima(t.o, { rot: [0, v ? Math.PI : 0, 0], c: v ? 'b' : 'a1' }, 600);
        t.e.texto(v ? t.b : t.a);
      });

      // --- 5. Ciudad y encuesta: ¿la muestra se parece al todo? ---
      const ci = grupo('ciudad'); mesa(ci);
      c.zonas = [
        { n: 'gimnasio', x: -3.3, gente: 6, hace: 6 },
        { n: 'cancha', x: 0, gente: 8, hace: 6 },
        { n: 'plaza', x: 3.3, gente: 10, hace: 5 },
      ];
      c.zonas.forEach(z => {
        const base = T.caja({ t: [2.8, 0.12, 2.2], c: 'n1', en: [z.x, 0.06, -1.1], dentro: ci, etq: z.n, etqOff: [0, -0.1, 1.4] });
        for (let k = 0; k < z.gente; k++) T.cilindro({ r: 0.15, h: 0.55, c: k < z.hace ? 'b' : 'gris', en: [z.x - 1.0 + (k % 4) * 0.66, 0.4, -1.8 + Math.floor(k / 4) * 0.6], dentro: ci });
        z.base = base;
      });
      for (let k = 0; k < 16; k++) T.cilindro({ r: 0.15, h: 0.55, c: k < 3 ? 'b' : 'gris', en: [-4.2 + (k % 8) * 1.2, 0.28, 1.2 + Math.floor(k / 8) * 0.8], dentro: ci });
      c.encuesta = T.toro({ r: 1.55, grosor: 0.06, c: 'oro', en: [c.zonas[0].x, 0.15, -1.1], rot: [Math.PI / 2, 0, 0], dentro: ci });
      c.resEtq = T.etiqueta('', { obj: c.encuesta, off: [0, 2.2, 0], cls: 'grande' });
      T.etiqueta('En toda la ciudad, 20 de 40 hacen ejercicio: 50 %', { obj: c.zonas[1].base, off: [0, 0, 3.2] });
      c.pintaCi = () => {
        const z = c.zonas[c.lugar];
        c.resEtq.texto(`Muestra en ${z.n}: ${Math.round(z.hace / z.gente * 100)} % hace ejercicio`);
        T.color(c.encuesta, z.hace / z.gente === 0.5 ? 'c' : 'oro');
      };

      // --- 6. Dos caminos: lo que cada quien pone primero ---
      const ca = grupo('caminos'); mesa(ca);
      c.puertas = [['cerca de casa, gana menos', -3.4], ['lejos, gana más', 3.4]].map(([t, x]) => T.caja({ t: [1.6, 2.4, 0.2], c: 'c3', en: [x, 1.2, -1.6], dentro: ca, etq: t, etqOff: [0, 1.6, 0] }));
      c.gente = [['Ana', -3.4, 'c'], ['Pedro', 3.4, 'a']].map(([n, x, col]) => ({ n, o: quieto(persona(T, [x, 0, 0.2], col, ca)) }));
      c.valores = ['¿qué pone primero?', 'la familia', 'el ingreso'];
      c.gente.forEach(p => { p.e = T.etiqueta('', { obj: p.o, off: [0, 2.2, 0], cls: 'grande' }); });
      c.pintaCa = () => c.gente.forEach((p, k) => p.e.texto(`${p.n}: ${c.valores[c.val[k]]}`));

      // --- 7. Una fila frente al único computador ---
      const fi = grupo('fila'); mesa(fi);
      const pc = T.grupo({ en: [3.8, 0, -1.2], dentro: fi });
      T.caja({ t: [1.4, 0.9, 0.12], c: 'n1', en: [0, 1.3, 0], dentro: pc });
      T.caja({ t: [1.6, 0.7, 1.0], c: 'gris', en: [0, 0.35, 0], dentro: pc });
      // llegada (1 = la primera) y urgencia de la tarea (hojas que carga)
      c.alumnos = [[1, 0], [2, 3], [3, 1], [4, 0], [5, 2]].map(([lleg, urg], k) => {
        const o = persona(T, [0, 0, 0], ['a', 'b', 'c', 'a3', 'b3'][k], fi, 0.8);
        for (let h = 0; h < urg; h++) T.caja({ t: [0.4, 0.06, 0.3], c: 'blanco', en: [0.35, 0.7 + h * 0.08, 0.25], dentro: o });
        T.etiqueta(`llegó ${lleg}.º`, { obj: o, off: [0, -0.25, 0.5], cls: 'num' });
        return { o, lleg, urg };
      });
      c.reglas = ['Primero, quien llegó antes', 'Primero, la tarea más urgente', 'Cada quien elige su hora'];
      c.reglaEtq = T.etiqueta('', { obj: pc, off: [-3.8, 2.6, 0], cls: 'grande' });
      c.pintaFi = () => {
        const orden = c.alumnos.map((a, k) => k).sort((i, j) => c.regla === 1 ? c.alumnos[j].urg - c.alumnos[i].urg || c.alumnos[i].lleg - c.alumnos[j].lleg : c.alumnos[i].lleg - c.alumnos[j].lleg);
        orden.forEach((k, i) => T.anima(c.alumnos[k].o, { en: c.regla === 2 ? [-4 + k * 1.7, 0, 1.4 - (k % 2) * 1.2] : [2.4 - i * 1.4, 0, -0.8] }, 700));
        c.reglaEtq.texto(c.reglas[c.regla]);
      };

      // --- 8. La misma escuela con tres lentes ---
      const le = grupo('lentes'); mesa(le);
      T.caja({ t: [3.0, 1.8, 1.6], c: 'a1', en: [0, 0.9, -1.8], dentro: le });
      T.cono({ r: 1.4, h: 0.8, c: 'a3', en: [0, 2.2, -1.8], dentro: le });
      c.vistaG = [T.grupo({ dentro: le }), T.grupo({ dentro: le }), T.grupo({ dentro: le })];
      c.cubos = [0, 1, 2, 3, 4, 5].map(k => T.caja({ t: [0.5, 0.5, 0.5], c: 'gris', en: [-4 + k * 1.6, 0.45, 0.8], dentro: c.vistaG[0] }));
      T.caja({ t: [9.6, 0.15, 0.7], c: 'n1', en: [0, 0.1, 0.8], dentro: c.vistaG[0] });
      [0.5, 1.2, 0.8, 1.6, 0.3, 1.0].forEach((h, k) => { T.cilindro({ r: 0.06, h, c: 'c3', en: [-3.5 + k * 1.4, h / 2, 1.0], dentro: c.vistaG[1] }); T.esfera({ r: 0.25 + h * 0.1, c: ['d', 'c', 'd1'][k % 3], en: [-3.5 + k * 1.4, h + 0.1, 1.0], dentro: c.vistaG[1] }); });
      [-4.2, 4.2].forEach(x => T.caja({ t: [0.12, 1.0, 1.4], c: 'blanco', en: [x, 0.5, 1.0], dentro: c.vistaG[2] }));
      T.caja({ t: [1.6, 0.7, 0.12], c: 'n1', en: [0, 0.8, 1.8], dentro: c.vistaG[2], etq: '3 – 1', etqOff: [0, 0, 0.2] });
      c.lentes = [['fábrica', 'produce alumnos iguales', 'que cada uno es distinto'], ['jardín', 'cada uno crece a su paso', 'que también hay metas comunes'], ['cancha', 'alguien gana y alguien pierde', 'que se puede aprender juntos']];
      c.lenteEtq = T.etiqueta('', { obj: c.vistaG[0], off: [0, 3.6, -1.8], cls: 'grande' });
      c.lenteEtq2 = T.etiqueta('', { obj: c.vistaG[0], off: [0, 2.9, 2.2] });
      T.cada(t => { if (le.visible && c.lente === 0) c.cubos.forEach((q, k) => { q.position.x = -4.6 + ((t * 0.6 + k * 1.6) % 9.6); }); });
      c.pintaLe = () => {
        c.vistaG.forEach((g, k) => T.ver(g, k === c.lente));
        const [n, dest, esc] = c.lentes[c.lente];
        c.lenteEtq.texto(`La escuela es una ${n}`); c.lenteEtq2.texto(`Destaca: ${dest} · Calla: ${esc}`);
      };

      // --- 9. Gasto o inversión: la misma plata vista con dos palabras ---
      const pl = grupo('plata'); mesa(pl);
      c.bibl = T.grupo({ en: [2.8, 0, -1.2], dentro: pl });
      T.caja({ t: [2.4, 1.6, 1.4], c: 'c3', en: [0, 0.8, 0], dentro: c.bibl });
      [-0.6, 0, 0.6].forEach((x, k) => T.caja({ t: [0.35, 0.9, 0.1], c: ['a', 'd', 'b'][k], en: [x, 0.9, 0.75], dentro: c.bibl }));
      T.etiqueta('biblioteca', { obj: c.bibl, off: [0, 2.1, 0] });
      for (let k = 0; k < 5; k++) T.cilindro({ r: 0.4, h: 0.1, c: 'oro', en: [-2.8, 0.06 + k * 0.11, -0.6], dentro: pl });
      c.monedas = [0, 1, 2, 3, 4, 5].map(() => T.cilindro({ r: 0.3, h: 0.08, c: 'oro', en: [-2.8, 0.8, -0.6], dentro: pl }));
      c.arbol = T.grupo({ en: [-2.8, 0, 1.6], dentro: pl });
      T.cilindro({ r: 0.1, h: 1.0, c: 'n1', en: [0, 0.5, 0], dentro: c.arbol });
      T.esfera({ r: 0.6, c: 'd', en: [0, 1.3, 0], dentro: c.arbol });
      c.palEtq = T.etiqueta('', { obj: c.bibl, off: [-2.8, 3.2, 0.6], cls: 'grande' });
      T.cada(t => {
        if (!pl.visible) return;
        c.monedas.forEach((q, k) => {
          const u = (t * 0.25 + k / 6) % 1;
          if (c.palabra === 0) { q.position.set(-2.8 + u * 8, 0.9 - Math.max(0, u - 0.8) * 6, -0.6 + u * 0.6); }
          else { const s = Math.sin(u * Math.PI); q.position.set(-2.8 + s * 5.6, 0.9 + s * 1.4, -0.6 - s * 0.6); }
        });
      });
      c.pintaPl = () => {
        T.ver(c.arbol, c.palabra === 1);
        c.palEtq.texto(c.palabra === 0 ? '«Gasto»: plata que se va' : '«Inversión»: plata que vuelve con ganancia');
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-evalua-1': {
        0: {
          invita: 'El puente lleva al consejo «Lleva el paraguas». Toca los pilares para quitarlos, uno a la vez, y busca el que hace caer la idea.',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Lleva el paraguas', [{ t: 'el paraguas es azul' }, { t: 'va a llover', sup: true }, { t: 'hoy es martes' }]);
          },
          meta: { cumple: c => c.quitado === 1, bien: 'Nadie escribió «va a llover», pero sin eso el consejo no tiene sentido: es un supuesto.', resuelve(c) { c.quitado = 1; c.pintaPuente(); } },
        },
        2: {
          invita: 'Otro puente: «Pongamos más bancas para que vaya más gente al parque». Quita los pilares uno a uno y busca el que, al faltar, tumba la idea.',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Más bancas para que vaya más gente', [{ t: 'el parque tiene árboles' }, { t: 'las bancas son de madera' }, { t: 'a la gente le gusta sentarse allí', sup: true }]);
          },
          meta: { cumple: c => c.quitado === 2, bien: 'Si a nadie le gustara sentarse en el parque, más bancas no atraerían a nadie. La prueba del supuesto: niégalo y mira si la idea aguanta.', resuelve(c) { c.quitado = 2; c.pintaPuente(); } },
        },
        4: {
          invita: 'Toca las tres frases de este texto, una por una, y mira hacia dónde apuntan. ¿Qué quiere lograr el texto completo?',
          pon(T, c) {
            c.muestra('intencion'); c.luz = new Set(); c.pintaInt(); T.camara([0, 6.5, 9], [0, 0.6, 0.4], 700);
            c.frasesI.forEach((f, k) => T.toca(f.o, () => { c.luz.add(k); c.pintaInt(); T.dice(`Esta frase ${f.hace}.`); }));
          },
          meta: { cumple: c => c.luz.size === 3, bien: 'Una invita, otra informa y otra conmueve, pero todas sirven a lo mismo: que no desperdicies comida. La intención es del texto completo.', resuelve(c) { c.luz = new Set([0, 1, 2]); c.pintaInt(); } },
        },
        8: {
          invita: 'Aquí hay pilares escritos y no escritos. Toca los pilares para quitarlos. ¿Cuál no está escrito y aun así sostiene la propuesta?',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Hay que abrir otra fila en la cafetería', [{ t: 'al almuerzo hay mucha gente', escrito: true }, { t: 'otra fila atiende más rápido', sup: true }, { t: 'la cafetería tiene ventanas' }]);
          },
          meta: { cumple: c => c.quitado === 1, bien: 'La premisa está escrita; el supuesto no: si otra fila no atendiera más rápido, la propuesta se caería.', resuelve(c) { c.quitado = 1; c.pintaPuente(); } },
        },
      },
      'icf-lc-evalua-2': {
        0: {
          invita: 'Alguien afirma «Esta es la mejor arepa del barrio». Toca los bloques de respaldo para apilarlos y lleva la torre hasta la plataforma.',
          pon(T, c) {
            c.muestra('torre'); c.niveles = null; c.platY = 3.3; c.dicho = 'La mejor arepa del barrio'; T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
            c.ponResp(T, [{ t: 'A mí me gusta', h: 0.3 }, { t: 'Mi primo dice que es rica', h: 0.3 }, { t: 'Probamos todas las del barrio con 10 vecinos', h: 3.0, c: 'c' }]);
          },
          meta: { cumple: c => c.alto() >= 3.2, bien: 'Un gusto no alcanza para decir «la mejor». Comparar todas con varias personas sí se acerca: el respaldo llega a lo que se afirma.', resuelve(c) { c.resp.forEach(r => { r.puesto = true; }); c.pintaTorre(); } },
        },
        2: {
          invita: 'El respaldo es fijo: 12 personas tomaron té y durmieron mejor. Mueve el mando de lo que se afirma hasta que la plataforma quede sobre la torre, sin hueco.',
          pon(T, c) {
            c.muestra('torre'); c.niveles = [1.3, 2.4, 3.5]; c.nivel = 2; T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
            c.dichos = ['Estas 12 personas durmieron mejor', 'El té ayuda a dormir a la mayoría', 'El té hace dormir mejor a todo el mundo'];
            c.ponResp(T, [{ t: '12 personas tomaron té y durmieron mejor', h: 1.0, fijo: true }]);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [4.2, 1.3, -0.4] });
            T.arrastra(marca, { eje: 'y', de: 0, a: 2, paso: 1, valor: 2, nombre: 'Se afirma', texto: v => ['estas 12', 'la mayoría', 'todo el mundo'][v], mapa: v => c.niveles[v], al: v => { c.nivel = v; c.pintaTorre(); } });
          },
          meta: { cumple: c => c.nivel === 0, bien: 'Doce personas alcanzan para hablar de esas doce. Para más haría falta saber quiénes eran y compararlas con quien no tomó té.', resuelve(c) { c.nivel = 0; c.pintaTorre(); } },
        },
        4: {
          invita: 'Estas frases tienen una trampa escondida. Toca cada carta para voltearla y lee el nombre de su trampa.',
          pon(T, c) {
            c.muestra('trampas'); c.vueltas = new Set(); c.pintaTr(); T.camara([0, 4, 9], [0, 2.3, 0], 700);
            c.trampas.forEach((t, k) => T.toca(t.o, () => { c.vueltas.has(k) ? c.vueltas.delete(k) : c.vueltas.add(k); c.pintaTr(); }));
          },
          meta: { cumple: c => c.vueltas.size === 4, bien: 'La costumbre, el ataque a la persona, la falsa elección y lo «natural» parecen razones, pero no sostienen nada.', resuelve(c) { c.vueltas = new Set([0, 1, 2, 3]); c.pintaTr(); } },
        },
        8: {
          invita: 'Una encuesta pregunta quién hace ejercicio. Arrastra el aro dorado a otro lugar de la ciudad y compara su resultado con el de toda la ciudad.',
          pon(T, c) {
            c.muestra('ciudad'); c.lugar = 0; c.pintaCi(); T.camara([0, 8, 8], [0, 0.3, 0], 700);
            T.arrastra(c.encuesta, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Se pregunta en', texto: v => c.zonas[v].n, mapa: v => c.zonas[v].x, al: v => { c.lugar = v; c.pintaCi(); } });
          },
          meta: { cumple: c => c.lugar === 2, bien: 'A la salida del gimnasio casi todos hacen ejercicio: esa muestra no representa. La plaza se parece a la ciudad completa.', resuelve(c) { c.lugar = 2; c.pintaCi(); } },
        },
      },
      'icf-lc-evalua-3': {
        0: {
          invita: 'Ana y Pedro eligieron trabajos distintos. Mira la puerta de cada uno y toca a cada persona hasta ponerle lo que pone primero.',
          pon(T, c) {
            c.muestra('caminos'); c.val = [0, 0]; c.pintaCa(); T.camara([0, 5, 9], [0, 1.2, 0], 700);
            c.gente.forEach((p, k) => T.toca(p.o, () => { c.val[k] = c.val[k] % 2 + 1; c.pintaCa(); }));
          },
          meta: { cumple: c => c.val[0] === 1 && c.val[1] === 2, bien: 'Ana pone primero a su familia y Pedro el ingreso. Ninguno miente: valoran cosas distintas, y se nota en lo que eligen.', resuelve(c) { c.val = [1, 2]; c.pintaCa(); } },
        },
        2: {
          invita: 'Hay un solo computador y cinco estudiantes. Mueve el mando de la regla y mira cómo cambia la fila. Deja la regla que pone de primeras a quien más lo necesita.',
          pon(T, c) {
            c.muestra('fila'); c.regla = 0; c.pintaFi(); T.camara([0, 6, 9], [0, 0.8, -0.2], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Regla', texto: v => ['llegada', 'necesidad', 'libertad'][v], mapa: v => -4.4 + v * 1.4, al: v => { c.regla = v; c.pintaFi(); } });
          },
          meta: { cumple: c => c.regla === 1, bien: 'Cada regla pone algo primero: el orden de llegada, la necesidad o la libertad. Nadie dijo la palabra: se nota en lo que pide.', resuelve(c) { c.regla = 1; c.pintaFi(); } },
        },
        4: {
          invita: 'Es la misma escuela. Mueve el mando para mirarla con los tres lentes y lee qué destaca y qué calla cada uno.',
          pon(T, c) {
            c.muestra('lentes'); c.lente = 0; c.vistas = new Set([0]); c.pintaLe(); T.camara([0, 6, 9], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lente', texto: v => c.lentes[v][0], mapa: v => -4.4 + v * 1.4, al: (v, de) => { c.lente = v; if (de !== 'ini') c.vistas.add(v); c.pintaLe(); } });
          },
          meta: { cumple: c => c.vistas.size === 3, bien: 'Fábrica, jardín o cancha: cada imagen destaca algo y esconde lo demás. La imagen delata cómo ve el autor la escuela.', resuelve(c) { c.vistas = new Set([0, 1, 2]); c.lente = 2; c.pintaLe(); } },
        },
        8: {
          invita: 'Es la misma plata para las bibliotecas. Cambia la palabra con el mando y mira qué pasa con las monedas en cada caso.',
          pon(T, c) {
            c.muestra('plata'); c.palabra = 0; c.vistas = new Set([0]); c.pintaPl(); T.camara([0, 5.5, 9], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-1, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Palabra', texto: v => ['gasto', 'inversión'][v], mapa: v => -1 + v * 2, al: (v, de) => { c.palabra = v; if (de !== 'ini') c.vistas.add(v); c.pintaPl(); } });
          },
          meta: { cumple: c => c.vistas.size === 2, bien: '«Gasto» hace ver una carga que se va; «inversión», algo que vuelve con beneficios. La palabra escogida delata la mirada del autor.', resuelve(c) { c.vistas = new Set([0, 1]); c.palabra = 1; c.pintaPl(); } },
        },
      },
    },
  };
})();
