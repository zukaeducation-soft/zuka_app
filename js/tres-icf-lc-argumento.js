// Maqueta 3D del mundo «Tesis y argumentos» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). El argumento
// como algo que se arma y se pesa: una mesa cuya tabla es la tesis y cuyas patas son las razones, un podio para la tesis con
// dos personas que la discuten, el conector «porque», balanzas, una torre de premisas, una aguja de credibilidad, una
// multitud con un foco y dos grupos que se comparan. Cada acto va antes de un paso y muestra solo uno de los montajes.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };
  // Balanza: un brazo que se inclina hacia el lado que pesa más; los platillos cuelgan derechos y lo colgado va encima.
  function balanza(T, g, c, nombres) {
    const b = { ang: 0, meta: 0, cosas: [] };
    T.cilindro({ r: 0.6, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: g });
    T.cilindro({ r: 0.1, h: 2.6, c: 'gris', en: [0, 1.4, 0], dentro: g });
    b.brazo = T.caja({ t: [5.6, 0.14, 0.2], c: 'n1', en: [0, 2.7, 0], dentro: g });
    b.punta = (i, a) => [(i ? 2.7 : -2.7) * Math.cos(a), 2.7 + (i ? 2.7 : -2.7) * Math.sin(a) - 1.1, 0];
    b.platos = [0, 1].map(i => { const p = T.grupo({ en: b.punta(i, 0), dentro: g }); T.linea([[0, 1.1, 0], [0, 0.1, 0]], { r: 0.02, c: 'gris', dentro: p }); T.cilindro({ r: 0.85, h: 0.1, c: 'a1', dentro: p }); return p; });
    nombres.forEach((t, i) => T.etiqueta(t, { obj: b.platos[i], off: [0, -0.55, 0.7] }));
    T.cada(() => {
      if (!g.visible) return;
      b.ang += (b.meta - b.ang) * 0.06;
      b.brazo.rotation.z = b.ang;
      b.platos.forEach((p, i) => p.position.set(...b.punta(i, b.ang)));
      const alto = [0.05, 0.05];
      b.cosas.forEach(s => { if (!s.colgada) return; const [x, y, z] = b.punta(s.lado, b.ang); s.o.position.set(x, y + alto[s.lado] + s.h / 2, z); alto[s.lado] += s.h; });
    });
    // pesoIzq - pesoDer inclina el brazo (izquierda abajo si es positivo); lo que no cuelga vuelve a su sitio
    b.pinta = base => {
      const d = b.cosas.reduce((s, x) => s + (x.colgada ? (x.lado ? -x.peso : x.peso) : 0), base || 0);
      b.meta = Math.max(-0.3, Math.min(0.3, d * 0.12));
      b.cosas.forEach(s => { if (!s.colgada) T.anima(s.o, { en: s.casa }, 500); });
    };
    return b;
  }

  TRES.escenas['icf-lc-argumento'] = {
    titulo: 'Argumentos en 3D: arma la mesa de la tesis, cuelga pesas y mueve los mandos',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. La mesa: la tabla es la tesis y las patas, las razones ---
      const m = grupo('mesa'); mesa(m);
      c.tabla = quieto(T.caja({ t: [4.6, 0.22, 2.2], c: 'c', en: [0.8, 0.35, -0.6], dentro: m, redondo: 0.1 }));
      c.tesisEtq = T.etiqueta('', { obj: c.tabla, off: [0, 0.6, 0], cls: 'grande' });
      c.slots = [[-1.0, -1.3], [2.6, -1.3], [-1.0, 0.1], [2.6, 0.1]];
      c.altura = () => Math.min(1, c.patas.reduce((s, p) => s + (p.puesta ? p.apoyo : 0), 0) / c.falta);
      c.pintaMesa = () => {
        const h = c.altura();
        T.anima(c.tabla, { en: [0.8, 0.35 + 1.7 * h, -0.6], rot: [0, 0, h >= 1 ? 0 : 0.08 * (1 - h)] }, 600, { resorte: true });
        let s = 0;
        c.patas.forEach(p => {
          if (p.puesta && p.apoyo > 0) { const [x, z] = c.slots[s++]; T.anima(p.o, { en: [x, 0.05 + 1.7 * h / 2 + 0.17, z], rot: [0, 0, 0], esc: [1, Math.max(0.2, h) * 1.05, 1] }, 600); }
          else T.anima(p.o, { en: p.casa, rot: [0, 0, Math.PI / 2], esc: 1 }, 600);
        });
      };
      // las patas del acto: cilindros tumbados con su texto; al tocarlos se paran bajo la tabla (si sostienen)
      c.ponPatas = (T, tesis, lista, falta) => {
        c.tesisEtq.texto(tesis); c.falta = falta;
        c.patas = lista.map((p, k) => {
          const casa = [-3.6 + k * 0.2, 0.25, 1.2 + k * 0.75];
          const o = quieto(T.cilindro({ r: 0.12 + 0.14 * p.apoyo + 0.04, h: 1.7, c: p.apoyo >= 1 ? 'c3' : 'b1', en: casa, rot: [0, 0, Math.PI / 2], etq: p.t, etqOff: [0, -0.05, 0.6] }));
          const pata = { ...p, o, casa, puesta: false };
          T.toca(o, () => { pata.puesta = !pata.puesta; c.pintaMesa(); if (pata.puesta && p.dice) T.dice(p.dice); });
          return pata;
        });
        c.pintaMesa();
      };

      // --- 2. Podio de la tesis: dos personas dicen si la discuten ---
      const pod = grupo('podio'); mesa(pod);
      c.podio = T.cilindro({ r: 0.9, r2: 1.1, h: 0.8, c: 'n1', en: [0, 0.4, -1.4], dentro: pod });
      c.enPodio = T.etiqueta('Pon aquí una oración', { obj: c.podio, off: [0, 1.0, 0], cls: 'grande' });
      c.yo = persona(T, [-2.4, 0, -1.2], 'c', pod); c.tu = persona(T, [2.4, 0, -1.2], 'a', pod);
      c.cartasP = [
        { t: 'La biblioteca del barrio', dice: 'Es un tema: dice de qué se habla, pero no afirma nada.' },
        { t: 'La biblioteca abre 4 horas al día', dice: 'Es un dato: se cuenta en el horario y nadie lo discute.' },
        { t: 'La biblioteca debería abrir los sábados', dice: 'Uno está a favor y el otro en contra: se puede discutir.' },
        { t: '¿Quién usa la biblioteca?', dice: 'Pregunta algo, pero no defiende nada.' },
      ].map((p, k) => ({ ...p, o: quieto(T.caja({ t: [3.4, 0.5, 0.8], c: 'a1', en: [k % 2 ? 2.2 : -2.2, 0.25, 0.9 + (k > 1 ? 1.3 : 0)], dentro: pod, redondo: 0.2, etq: p.t, etqOff: [0, 0.5, 0.2] })) }));
      c.pintaPodio = () => {
        c.cartasP.forEach((p, k) => T.anima(p.o, { en: k === c.sobre ? [0, 1.05, -1.4] : [k % 2 ? 2.2 : -2.2, 0.25, 0.9 + (k > 1 ? 1.3 : 0)] }, 500));
        c.enPodio.texto(c.sobre < 0 ? 'Pon aquí una oración' : c.sobre === 2 ? 'Uno dice sí, el otro dice no' : 'Los dos dicen lo mismo');
        const discute = c.sobre === 2;
        T.anima(c.tu, { rot: [0, 0, discute ? -0.25 : 0], c: discute ? 'a3' : 'a' }, 500);
        T.anima(c.yo, { rot: [0, 0, discute ? 0.12 : 0] }, 500);
      };

      // --- 3. El conector «porque» ---
      const pq = grupo('porque'); mesa(pq);
      c.tesisPq = T.caja({ t: [3.2, 0.9, 0.3], c: 'c', en: [-3.2, 1.2, -1.2], dentro: pq, etq: 'La tienda debería vender fruta', etqOff: [0, 0.8, 0.2] });
      c.anillo = T.toro({ r: 0.45, grosor: 0.1, c: 'oro', en: [-0.6, 1.2, -1.2], dentro: pq, etq: 'porque', etqOff: [0, 0.8, 0] });
      c.cand = ['la tienda está junto a la cancha', 'la tienda abre a las 7', 'muchos llegan sin desayunar'];
      c.razon = [false, false, true];
      c.candO = c.cand.map((t, k) => T.caja({ t: [3.6, 0.5, 0.7], c: 'a1', en: [2.6, 0.25, -1.2 + k * 1.3], dentro: pq, redondo: 0.2, etq: t, etqOff: [0, 0.5, 0.2] }));
      c.foco = T.esfera({ r: 0.3, c: 'gris', en: [-0.6, 2.4, -1.2], dentro: pq });
      c.sonido = T.etiqueta('', { obj: c.foco, off: [0, 0.7, 0] });
      c.pintaPq = () => {
        if (c.lazo) T.quita(c.lazo);
        c.lazo = T.linea([[-0.15, 1.2, -1.2], [0.8, 0.45, -1.2 + c.pq * 1.3]], { r: 0.04, c: 'oro', dentro: pq });
        c.candO.forEach((o, k) => T.color(o, k === c.pq ? 'b' : 'a1'));
        T.color(c.foco, c.razon[c.pq] ? 'ok' : 'bad');
        c.sonido.texto(c.razon[c.pq] ? 'Responde «¿por qué?»' : 'No responde «¿por qué?»');
      };

      // --- 4. Balanza de la tesis y su objeción ---
      const bo = grupo('objecion'); mesa(bo);
      c.bo = balanza(T, bo, c, ['Tesis: el colegio debería tener huerta', 'lo que diría el otro']);
      T.caja({ t: [0.8, 0.7, 0.8], c: 'c', en: [-2.7, 1.9, 0], dentro: bo });
      c.bo.cosas = [
        { t: 'Se dirá que no hay espacio', lado: 1, peso: 3, h: 0.6 },
        { t: 'Es cierto, el patio es pequeño', lado: 1, peso: 0.5, h: 0.3 },
        { t: 'Pero en las terrazas caben materas', lado: 0, peso: 3, h: 0.6 },
      ].map((s, k) => ({ ...s, casa: [-3.6 + k * 3.6, s.h / 2, 2.1], colgada: false }));
      c.bo.cosas.forEach((s, k) => { s.o = quieto(T.caja({ t: [0.9, s.h, 0.9], c: s.lado ? 'a' : 'c3', en: s.casa, dentro: bo, etq: s.t, etqOff: [0, k % 2 ? 1.1 : 0.55, 0.4] })); });
      c.pintaBo = () => c.bo.pinta(2);
      c.boEtq = T.etiqueta('', { obj: c.bo.brazo, off: [0, 1.3, 0], cls: 'grande' });

      // --- 5. Torre: la oración que las demás sostienen ---
      const tor = grupo('torre'); mesa(tor);
      c.frasesT = ['Muchos van al trabajo en bicicleta.', 'Las calles no tienen carril para ellas.', 'El mes pasado hubo 9 accidentes.', 'Por eso, el barrio debería tener ciclovía.'];
      c.bloq = c.frasesT.map((t, k) => quieto(T.caja({ t: [3.4, 0.55, 1.0], c: 'a1', en: [0, 3.0 - k * 0.8, 0], dentro: tor, redondo: 0.15, etq: t, etqOff: [0, 0, 0.6] })));
      c.pintaTor = () => {
        // sin cima, el orden de lectura (la primera arriba); con cima, las demás abajo y la elegida en lo alto
        const orden = c.cima < 0 ? [3, 2, 1, 0] : [0, 1, 2, 3].filter(k => k !== c.cima).concat(c.cima);
        orden.forEach((k, i) => T.anima(c.bloq[k], { en: [0, 0.6 + i * 0.8 + (k === c.cima ? 0.5 : 0), 0], c: k === c.cima ? 'c' : c.cima < 0 ? 'a1' : 'b1' }, 600));
      };

      // --- 6. Aguja de la credibilidad ---
      const ag = grupo('aguja'); mesa(ag);
      c.dial = T.cilindro({ r: 2, h: 0.12, c: 'n1', en: [0, 2.2, -1.6], rot: [Math.PI / 2, 0, 0], dentro: ag });
      ['menos', 'igual', 'más'].forEach((t, k) => T.etiqueta(t, { obj: c.dial, off: [Math.cos(Math.PI * (1 - k / 2)) * 2.4, Math.sin(Math.PI * (1 - k / 2)) * 2.4, 0.2], cls: 'num' }));
      c.aguja = T.grupo({ en: [0, 2.2, -1.45], dentro: ag });
      T.caja({ t: [0.1, 1.8, 0.06], c: 'oro', en: [0, 0.9, 0], dentro: c.aguja });
      T.etiqueta('Tesis: el nuevo horario de recreo mejoró la atención', { obj: c.dial, off: [0, -1.4, 0.3] });
      c.datosA = [
        { t: 'Los profesores anotaron menos distracciones', ef: 1, dice: 'Con este dato creo más en la tesis.' },
        { t: 'Ese mes también cambiaron los pupitres viejos', ef: -1, dice: 'Quizá fueron los pupitres: hay otra causa posible.' },
        { t: 'El recreo dura 30 minutos', ef: 0, dice: 'Esto no cambia nada: ni sube ni baja.' },
      ].map((d, k) => ({ ...d, o: T.caja({ t: [3.2, 0.4, 0.7], c: 'a1', en: [-3.3 + k * 3.3, 0.2, 1.6], dentro: ag, redondo: 0.2, etq: d.t, etqOff: [0, k % 2 ? 1.1 : 0.5, 0.3] }) }));
      c.nivelA = () => c.datosA.reduce((s, d, k) => s + (c.activos.has(k) ? d.ef : 0), 0);
      c.pintaAg = () => {
        T.anima(c.aguja, { rot: [0, 0, -c.nivelA() * 1.2] }, 700, { resorte: true });
        c.datosA.forEach((d, k) => T.color(d.o, c.activos.has(k) ? 'b' : 'a1'));
      };

      // --- 7. Una multitud y el foco de la conclusión ---
      const mu = grupo('multitud'); mesa(mu);
      c.gente = [];
      for (let f = 0; f < 5; f++) for (let k = 0; k < 6; k++) c.gente.push(T.cilindro({ r: 0.22, h: 0.8, c: 'gris', en: [-3.5 + k * 1.4, 0.4, -2 + f * 0.95], dentro: mu }));
      [0, 1, 6].forEach(i => T.color(c.gente[i], 'b'));
      T.etiqueta('Se vio: estos 3 llegaron tarde en bus', { obj: c.gente[0], off: [0.7, 1.2, -0.6] });
      c.foco2 = T.toro({ r: 1, grosor: 0.04, c: 'oro', en: [-3.0, 0.1, -1.6], rot: [Math.PI / 2, 0, 0], dentro: mu });
      c.concl = ['Estos 3 llegaron tarde en bus', 'La mayoría de los que van en bus llega tarde', 'Todos los que van en bus llegan tarde', 'Todos llegan tarde siempre, por culpa del bus'];
      c.concEtq = T.etiqueta('', { obj: c.gente[3], off: [0, 2.2, -1], cls: 'grande' });
      c.pintaMu = () => {
        const r = [1.1, 3.4, 7.6, 8.0][c.nivel];
        T.anima(c.foco2, { esc: r, c: c.nivel ? 'bad' : 'oro' }, 600);
        c.concEtq.texto(c.concl[c.nivel]);
      };

      // --- 8. Pesas de distinto peso: conteo, autoridad, caso, comparación ---
      const pe = grupo('pesas'); mesa(pe);
      c.bp = balanza(T, pe, c, ['Tesis: el parque necesita más luz', 'la duda']);
      T.caja({ t: [0.9, 0.9, 0.9], c: 'gris', en: [2.7, 2.1, 0], dentro: pe });
      c.bp.cosas = [
        { t: 'Conteo: 20 robos de noche este año', peso: 3, h: 0.9 },
        { t: 'Autoridad: lo dice el jefe de policía', peso: 2, h: 0.6 },
        { t: 'Caso: a mi tía la asustaron una noche', peso: 1, h: 0.35 },
        { t: 'Imagen: de noche el parque es una cueva', peso: 0, h: 0.12 },
      ].map((s, k) => ({ ...s, lado: 0, casa: [-4.2 + k * 2.8, s.h / 2, 2.1], colgada: false }));
      c.bp.cosas.forEach((s, k) => { s.o = quieto(T.caja({ t: [0.9, s.h, 0.9], c: 'c', en: s.casa, dentro: pe, etq: s.t, etqOff: [0, k % 2 ? 1.05 : 0.5, 0.45] })); });
      c.pintaPe = () => c.bp.pinta(-2);

      // --- 9. Dos grupos que se comparan ---
      const gr = grupo('grupos'); mesa(gr);
      c.plat = [-2.4, 2.4].map(x => T.caja({ t: [3.6, 0.2, 2.6], c: 'n1', en: [x, 0.1, -0.2], dentro: gr }));
      T.etiqueta('Grupo A: estudia con música suave', { obj: c.plat[0], off: [0, -0.3, 1.8] });
      T.etiqueta('Grupo B: estudia sin música', { obj: c.plat[1], off: [0, -0.3, 1.8] });
      [-2.4, 2.4].forEach(x => { for (let k = 0; k < 4; k++) T.cilindro({ r: 0.2, h: 0.7, c: 'a', en: [x - 1.2 + k * 0.8, 0.55, 0.5], dentro: gr }); });
      c.barras = [4.2, 3.4].map((v, i) => T.caja({ t: [0.8, v * 0.5, 0.8], c: 'b', en: [(i ? 2.4 : -2.4) + 0.9, 0.2 + v * 0.25, -1.0], dentro: gr, etq: `nota ${String(v).replace('.', ',')}`, etqOff: [0, v * 0.25 + 0.4, 0] }));
      c.notas = [-2.4, 2.4].map((x, i) => T.caja({ t: [1.2, 0.45, 0.8], c: 'oro', en: [x - 1.0, 0.45, -1.0], dentro: gr }));
      c.cartel = quieto(T.caja({ t: [1.4, 0.8, 0.1], c: 'oro', en: [0, 1.6, 1.6], dentro: gr, etq: 'tutorías', etqOff: [0, 0.7, 0] }));
      c.dif = T.etiqueta('', { obj: c.cartel, off: [0, 2.6, -2.4], cls: 'grande' });
      c.pintaGr = () => {
        T.ver(c.notas[1], c.igual);
        c.dif.texto(c.igual ? 'Diferencia: solo la música' : 'Diferencias: música y tutorías');
      };
      T.etiqueta('libros de tutorías', { obj: c.notas[0], off: [0, 0.5, 0] });

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-argumento-1': {
        0: {
          invita: 'La tabla dice «Vamos al paseo del sábado», pero está en el suelo. Toca las patas de abajo para ponerlas bajo la tabla. ¿Cuáles la levantan?',
          pon(T, c) {
            c.muestra('mesa'); T.camara([0, 6, 9.5], [0, 1, 0], 700);
            c.ponPatas(T, 'Vamos al paseo del sábado', [
              { t: 'El día estará soleado', apoyo: 1 },
              { t: 'Mi camiseta es azul', apoyo: 0, dice: 'No responde «¿por qué ir?»: no sostiene nada.' },
              { t: 'El bus ya está pagado', apoyo: 1 },
            ], 2);
          },
          meta: { cumple: c => c.altura() >= 1, bien: 'La tesis es lo que se quiere lograr; las razones son las patas que la sostienen. Juntas forman un argumento.', resuelve(c) { c.patas.forEach(p => { p.puesta = p.apoyo > 0; }); c.pintaMesa(); } },
        },
        2: {
          invita: 'Toca una oración para subirla al podio y mira a las dos personas. Busca la que hace que una diga que sí y la otra que no.',
          pon(T, c) {
            c.muestra('podio'); c.sobre = -1; c.pintaPodio(); T.camara([0, 5.5, 9], [0, 1, 0], 700);
            c.cartasP.forEach((p, k) => T.toca(p.o, () => { c.sobre = c.sobre === k ? -1 : k; c.pintaPodio(); if (c.sobre === k) T.dice(p.dice); }));
          },
          meta: { cumple: c => c.sobre === 2, bien: '«La biblioteca debería abrir los sábados» se puede discutir: esa es una tesis. El tema, el dato y la pregunta no defienden nada.', resuelve(c) { c.sobre = 2; c.pintaPodio(); } },
        },
        4: {
          invita: 'Arrastra el mando para unir la tesis con cada oración usando «porque». Detente en la que de verdad responde «¿por qué?».',
          pon(T, c) {
            c.muestra('porque'); c.pq = 0; c.pintaPq(); T.camara([0, 6, 9], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [0.9, 0.3, -1.2] });
            T.arrastra(marca, { eje: 'z', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Une con', texto: v => c.cand[v], mapa: v => -1.2 + v * 1.3, al: v => { c.pq = v; c.pintaPq(); } });
          },
          meta: { cumple: c => c.pq === 2, bien: '«Debería vender fruta porque muchos llegan sin desayunar» suena bien: es una razón. Las otras dos son adornos.', resuelve(c) { c.pq = 2; c.pintaPq(); } },
        },
        6: {
          invita: 'La tesis pesa a la izquierda. Toca las pesas de abajo para colgarlas, una por una, y mira hacia dónde se inclina la balanza. ¿Qué la devuelve a la tesis?',
          pon(T, c) {
            c.muestra('objecion'); c.bo.cosas.forEach(s => { s.colgada = false; }); c.pintaBo(); c.boEtq.texto(''); T.camara([0, 5.5, 9.5], [0, 1.6, 0], 700);
            c.bo.cosas.forEach((s, k) => T.toca(s.o, () => { s.colgada = !s.colgada; c.pintaBo(); c.boEtq.texto(['«Se dirá» trae la objeción', '«Es cierto» le concede una parte', '«Pero» responde la objeción'][k]); }));
          },
          meta: { cumple: c => c.bo.cosas[0].colgada && c.bo.cosas[2].colgada, bien: 'Nombrar la objeción no es darle la razón: con «pero» se responde y la tesis vuelve a pesar más.', resuelve(c) { c.bo.cosas.forEach(s => { s.colgada = true; }); c.pintaBo(); } },
        },
        9: {
          invita: 'Este texto se lee de arriba abajo. Toca la oración que las otras tres sostienen para ponerla en la cima de la torre.',
          pon(T, c) {
            c.muestra('torre'); c.cima = -1; c.pintaTor(); T.camara([0, 4.5, 9.5], [0.8, 1.8, 0], 700);
            c.bloq.forEach((b, k) => T.toca(b, () => { c.cima = c.cima === k ? -1 : k; c.pintaTor(); }));
          },
          meta: { cumple: c => c.cima === 3, bien: 'Las tres primeras son premisas; «por eso» anuncia lo que se pide. La tesis llegó de última, pero es lo que todo sostiene.', resuelve(c) { c.cima = 3; c.pintaTor(); } },
        },
      },
      'icf-lc-argumento-2': {
        0: {
          invita: 'La tabla dice «Esta crema quita las manchas». Toca las patas para ponerlas debajo y mira cuál la levanta de verdad y cuál apenas la mueve.',
          pon(T, c) {
            c.muestra('mesa'); T.camara([0, 6, 9.5], [0, 1, 0], 700);
            c.ponPatas(T, 'Esta crema quita las manchas', [
              { t: 'Lo dice la dueña de la marca', apoyo: 0.25, dice: 'Pata débil: a la dueña le conviene que le creas.' },
              { t: 'Viene en un frasco grande', apoyo: 0, dice: 'El tamaño del frasco no prueba nada.' },
              { t: 'Un laboratorio sin interés la probó en 200 personas', apoyo: 1, dice: 'Pata firme: se puede comprobar y quien la da no gana nada.' },
            ], 1);
          },
          meta: { cumple: c => c.altura() >= 1, bien: 'Una razón pesa más si se puede comprobar y si quien la da no gana nada. Fortalecer es poner una pata más firme.', resuelve(c) { c.patas[2].puesta = true; c.pintaMesa(); } },
        },
        2: {
          invita: 'Toca los datos para ponerlos o quitarlos y mira la aguja: ¿crees más, menos o igual? Deja la aguja lo más baja que puedas.',
          pon(T, c) {
            c.muestra('aguja'); c.activos = new Set(); c.pintaAg(); T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
            c.datosA.forEach((d, k) => T.toca(d.o, () => { c.activos.has(k) ? c.activos.delete(k) : c.activos.add(k); c.pintaAg(); if (c.activos.has(k)) T.dice(d.dice); }));
          },
          meta: { cumple: c => c.activos.has(1) && !c.activos.has(0), bien: 'Lo que más afloja una tesis es otra causa posible: los pupitres nuevos también explicarían la mejora.', resuelve(c) { c.activos = new Set([1]); c.pintaAg(); } },
        },
        5: {
          invita: 'Se vio a tres estudiantes que llegaron tarde en bus. Mueve el mando de la conclusión y mira a cuánta gente alcanza el foco. Busca la que no dice más de lo que se vio.',
          pon(T, c) {
            c.muestra('multitud'); c.nivel = 3; c.pintaMu(); T.camara([0, 8, 8], [0, 0.4, -0.2], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [4.6, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 3, nombre: 'Conclusión', texto: v => ['estos 3', 'la mayoría', 'todos', 'todos, siempre'][v], mapa: v => 1.6 + v, al: v => { c.nivel = v; c.pintaMu(); } });
          },
          meta: { cumple: c => c.nivel === 0, bien: 'La conclusión no puede ser más grande que la prueba. Cuidado con «todos», «siempre» y con inventar un «porque».', resuelve(c) { c.nivel = 0; c.pintaMu(); } },
        },
        7: {
          invita: 'Estas pesas no pesan lo mismo. Tócalas para colgarlas del lado de la tesis y compara. Deja colgada solo una: la que por sí sola gana a la duda.',
          pon(T, c) {
            c.muestra('pesas'); c.bp.cosas.forEach(s => { s.colgada = false; }); c.pintaPe(); T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
            c.bp.cosas.forEach(s => T.toca(s.o, () => { s.colgada = !s.colgada; c.pintaPe(); }));
          },
          meta: { cumple: c => c.bp.cosas.every((s, k) => s.colgada === (k === 0)), bien: 'Un conteo prueba bastante; una autoridad pesa si sabe del tema; un caso es uno solo; una imagen hace ver, pero no prueba.', resuelve(c) { c.bp.cosas.forEach((s, k) => { s.colgada = k === 0; }); c.pintaPe(); } },
        },
        9: {
          invita: 'El grupo A sacó mejor nota. ¿Fue la música? Mira qué más tiene el grupo A y toca el cartel de tutorías para igualar los dos grupos.',
          pon(T, c) {
            c.muestra('grupos'); c.igual = false; c.pintaGr(); T.camara([0, 6, 9], [0, 0.8, 0], 700);
            T.toca(c.cartel, () => { c.igual = !c.igual; c.pintaGr(); });
          },
          meta: { cumple: c => c.igual, bien: 'Con las tutorías iguales en los dos grupos, la música queda como explicación: descartar la otra causa fortalece la tesis.', resuelve(c) { c.igual = true; c.pintaGr(); } },
        },
      },
    },
  };
})();
