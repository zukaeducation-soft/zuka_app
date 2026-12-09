// Maqueta 3D del mundo «Fuentes y evidencias» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Un escritorio de
// investigador: bandejas para separar fuentes, una lupa que pasa sobre documentos, un afiche con su medidor de utilidad,
// barrios donde se toma una muestra, una encuesta que solo llega a quien tiene red, datos que pesan o no sobre una tesis, una
// caricatura que se exagera, un letrero irónico y una propuesta sostenida por columnas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas que se reparten en bandejas: cada toque pasa la ficha a la bandeja siguiente.
  function clasifica(T, g, items, bins, al) {
    const n = bins.length, ancho = 9 / n, bx = k => (k - (n - 1) / 2) * ancho, fx = i => (i - (items.length - 1) / 2) * 2.3;
    bins.forEach((b, k) => {
      const p = T.caja({ t: [ancho - 0.4, 0.14, 2.3], c: b.c || 'a3', en: [bx(k), 0.07, -1.25], dentro: g, redondo: 0.3 });
      T.etiqueta(b.t, { obj: p, off: [0, 0.3, -1.45], cls: 'grande' });
    });
    const est = items.map(() => -1);
    const fichas = items.map((it, i) => ficha(T, g, it.t, [fx(i), 0.3, 1.9], { c: 'b', t: [2.1, 0.3, 0.62] }));
    const coloca = () => {
      const cuenta = bins.map(() => 0);
      fichas.forEach((f, i) => {
        const k = est[i];
        T.anima(f, { en: k < 0 ? [fx(i), 0.3, 1.9] : [bx(k), 0.32, -2.05 + cuenta[k]++ * 0.78] }, 450, { resorte: true });
      });
    };
    fichas.forEach((f, i) => T.toca(f, () => { est[i] = (est[i] + 1) % n; coloca(); al?.(est); }));
    return { est, bien: () => items.every((it, i) => est[i] === it.ok), resuelve() { items.forEach((it, i) => { est[i] = it.ok; }); coloca(); al?.(est); } };
  }
  // Un papel sobre la mesa.
  const papel = (T, g, en, t = [1.6, 0.05, 2]) => T.caja({ t, c: 'blanco', en, dentro: g, redondo: 0.2 });

  TRES.escenas['icf-sc-fuentes'] = {
    titulo: 'Fuentes en 3D: arrastra para girar, toca los documentos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-fuentes-1': {
        // Primarias y secundarias en dos bandejas.
        2: {
          invita: 'Cuatro huellas hablan de una misma huelga. Toca cada una para pasarla a la bandeja de lo hecho en la época o a la de lo hecho mucho después.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { cl: clasifica(T, g, [
              { t: 'Diario de alguien que estuvo allí', ok: 0 },
              { t: 'Foto tomada ese día', ok: 0 },
              { t: 'Libro de historia de hoy', ok: 1 },
              { t: 'Película hecha 60 años después', ok: 1 },
            ], [{ t: 'De la época' }, { t: 'Hecha después', c: 'n1' }]) };
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'El diario y la foto son de la época: fuentes primarias. El libro y la película la cuentan después: secundarias. Ser primaria la hace cercana, no verdadera.', resuelve(c) { c.a.cl.resuelve(); } },
        },
        // La lupa: quién, para quién y para qué.
        4: {
          invita: 'Tres papeles hablan de un mismo lote. Arrastra la lupa sobre cada uno y lee para qué se escribió y qué dice de la tierra.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const docs = [
              { t: 'Aviso: «Tierra fértil y barata»', para: 'Para vender: le conviene decir que es buena' },
              { t: 'Carta a una hermana', para: 'Para contar: «el lote se inunda cada invierno»' },
              { t: 'Acta de gastos', para: 'Para dejar constancia: «se pagaron zanjas para secarlo»' },
            ];
            const ps = docs.map((d, k) => { const p = papel(T, g, [-3 + k * 3, 0.05, -0.6]); p.userData.e = T.etiqueta(d.t, { obj: p, off: [0, 0.3, -1.3] }); return p; });
            const lupa = T.grupo({ en: [-3, 1.2, -0.6], dentro: g });
            T.toro({ r: 0.75, grosor: 0.09, c: 'gris', rot: [Math.PI / 2, 0, 0], dentro: lupa });
            T.cilindro({ r: 0.72, h: 0.03, c: 'b1', opac: 0.35, dentro: lupa });
            T.cilindro({ r: 0.08, h: 1, c: 'gris', en: [0.9, 0, 0.6], rot: [Math.PI / 2, 0, -0.9], dentro: lupa });
            const lee = T.etiqueta('', { obj: lupa, off: [0, 1.2, 0], cls: 'grande' });
            T.arrastra(lupa, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lupa', texto: v => ['aviso', 'carta', 'acta'][v], mapa: v => -3 + v * 3, al: v => {
              a.vistos.add(v); lee.texto(docs[v].para);
              ps.forEach((p, k) => T.brillo(p, k === v, 'b'));
              if (a.vistos.size === 3) T.dice('La carta y el acta, sin interés en vender, desmienten el aviso.');
            } });
            T.camara([0, 6.5, 7], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'El aviso quería vender; la carta y el acta tenían otros fines y lo desmienten. Dos fuentes con propósitos distintos que coinciden pesan más.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // El mismo afiche, dos preguntas.
        8: {
          invita: 'Toca la perilla para cambiar la pregunta que le haces a este afiche oficial y mira cuánto sube o baja el medidor de lo que te sirve como prueba.',
          pon(T, c) {
            const a = c.a = { preg: 0, toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const afiche = T.caja({ t: [2.6, 3.2, 0.12], c: 'blanco', en: [-1.8, 1.7, -1], dentro: g, redondo: 0.1 });
            T.etiqueta('Afiche oficial: «En nuestro país nadie pasa hambre»', { obj: afiche, off: [0, 0.4, 0.2] });
            // medidor
            T.caja({ t: [0.6, 3, 0.6], c: 'gris', en: [2.2, 1.5, -1], dentro: g, opac: 0.3 });
            const barra = T.caja({ t: [0.5, 1, 0.5], c: 'b', en: [2.2, 0.5, -1], dentro: g });
            const lee = T.etiqueta('', { obj: barra, off: [0, 2.6, 0.4], cls: 'grande' });
            const perilla = T.cilindro({ r: 0.5, h: 0.3, c: 'a', en: [0.3, 0.15, 1.6], dentro: g });
            T.caja({ t: [0.1, 0.12, 0.45], c: 'blanco', en: [0, 0.2, 0.2], dentro: perilla });
            const preg = ['¿Había pobres en ese país?', '¿Qué quería mostrar el gobierno?'];
            const ePreg = T.etiqueta('', { obj: perilla, off: [0, 0.8, 0] });
            const pinta = () => {
              const h = a.preg ? 2.7 : 0.5;
              T.anima(barra, { esc: [1, h, 1], en: [2.2, h / 2, -1] }, 600, { resorte: true });
              T.anima(perilla, { rot: [0, a.preg ? -1.2 : 0, 0] }, 400);
              ePreg.texto(`Pregunta: ${preg[a.preg]}`);
              lee.texto(a.preg ? 'Sirve mucho: prueba directa' : 'Sirve poco: se hizo para convencer');
            };
            T.toca(perilla, () => { a.preg = 1 - a.preg; a.toques++; pinta(); });
            pinta();
            T.camara([0, 5.5, 8], [0, 1.3, -0.5], 800);
          },
          meta: { cumple: c => c.a.preg === 1, bien: 'El mismo afiche sirve poco para saber si había pobres y mucho para saber qué quería mostrar el gobierno: la utilidad de una fuente cambia con la pregunta.', resuelve(c) { c.a.preg = 1; c.a.toques = 1; } },
        },
      },
      'icf-sc-fuentes-2': {
        // Una cucharada de cada barrio.
        0: {
          invita: 'Una encuesta pregunta si la gente quiere más parques. Arrastra la cuchara de barrio en barrio, prueba en cada uno y compara los números que salen.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const barrios = [['Norte', 72], ['Centro', 55], ['Occidente', 46], ['Sur', 38]];
            const xs = [-3.3, -1.1, 1.1, 3.3];
            barrios.forEach(([n, p], k) => {
              const b = T.grupo({ en: [xs[k], 0, -0.8], dentro: g });
              T.caja({ t: [1.9, 0.1, 2.2], c: 'c3', en: [0, 0.05, 0], dentro: b, redondo: 0.2 });
              for (let i = 0; i < 6; i++) T.caja({ t: [0.45, 0.4 + (i % 3) * 0.25, 0.45], c: 'blanco', en: [-0.55 + (i % 3) * 0.55, 0.3, -0.5 + Math.floor(i / 3) * 0.9], dentro: b, redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.3, 1.5] });
            });
            const cuchara = T.grupo({ en: [xs[0], 1.6, -0.8], dentro: g });
            T.esfera({ r: 0.35, c: 'gris', esc: [1, 0.45, 1.3], dentro: cuchara });
            T.cilindro({ r: 0.06, h: 1.4, c: 'gris', en: [0, 0.3, 0.9], rot: [1.1, 0, 0], dentro: cuchara });
            const lee = T.etiqueta('', { obj: cuchara, off: [0, 1, 0], cls: 'grande' });
            T.arrastra(cuchara, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Barrio', texto: v => barrios[v][0], mapa: v => xs[v], al: v => {
              a.vistos.add(v); lee.texto(`${barrios[v][0]}: ${barrios[v][1]} % quiere más parques`);
              if (a.vistos.size === 4) T.dice('Cuatro barrios, cuatro números distintos.');
            } });
            T.camara([0, 6.5, 7.5], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 4, bien: 'Cada barrio dio un número distinto: una encuesta en un barrio prueba lo de ese barrio, no lo de toda la ciudad. La cucharada sirve si la sopa está revuelta.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistos.add(k)); } },
        },
        // La encuesta que solo llega a quien tiene red.
        4: {
          invita: 'Toca el botón azul para enviar por internet la pregunta «¿Tienes internet en casa?» a este barrio. Mira el resultado y después toca a alguien que no respondió.',
          pon(T, c) {
            const a = c.a = { enviada: false, fuera: false };
            const g = T.grupo(); mesa(T, g);
            const conRed = [0, 2, 3, 5, 7, 8, 10], gente = [];
            for (let k = 0; k < 12; k++) {
              const p = persona(T, g, [-3.6 + (k % 6) * 1.2, 0, -1.4 + Math.floor(k / 6) * 1.6], 'a1', 1);
              if (conRed.includes(k)) T.cono({ r: 0.1, h: 0.3, c: 'b', en: [0, 1, 0], dentro: p });
              gente.push(p);
            }
            const boton = T.cilindro({ r: 0.5, h: 0.3, c: 'b', en: [3.4, 0.15, 2], dentro: g });
            T.etiqueta('Enviar encuesta', { obj: boton, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: boton, off: [-3.4, 3, -3.2], cls: 'grande' });
            T.toca(boton, () => {
              a.enviada = true;
              gente.forEach((p, k) => { if (conRed.includes(k)) { T.color(p, 'c'); T.anima(p, { en: [p.position.x, 0.3, p.position.z] }, 400, { resorte: true }); } });
              lee.texto('Respondieron 7 · «Sí»: 100 %');
            });
            gente.forEach((p, k) => { if (!conRed.includes(k)) T.toca(p, () => { if (!a.enviada) return T.dice('Primero envía la encuesta.'); a.fuera = true; T.dice('A esta persona nunca le llegó la encuesta: no tiene red.'); T.brillo(p, true, 'gris'); }); });
            T.camara([0, 6, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.enviada && c.a.fuera, bien: 'El resultado dio cien por ciento porque solo respondieron quienes tenían red. El dato es exacto; la conclusión sobre todo el barrio, falsa.', resuelve(c) { c.a.enviada = true; c.a.fuera = true; } },
        },
        // Apoya, debilita o no pesa.
        8: {
          invita: 'Tesis: el semáforo nuevo bajó los atropellos en la esquina. Toca cada dato para llevarlo a su bandeja: apoya, debilita o no pesa. La balanza de atrás se inclina con tus datos.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            const bz = T.grupo({ en: [0, 0, -2.6], dentro: g });
            T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: bz });
            const brazo = T.grupo({ en: [0, 1.65, 0], dentro: bz });
            T.caja({ t: [3, 0.08, 0.1], c: 'blanco', dentro: brazo });
            T.etiqueta('Tesis: el semáforo bajó los atropellos', { obj: brazo, off: [0, 0.6, 0], cls: 'grande' });
            c.a = { cl: clasifica(T, g, [
              { t: 'Los atropellos bajaron de 12 a 5', ok: 0 },
              { t: 'Ese mes llegó un policía de tránsito', ok: 1 },
              { t: 'El semáforo es plateado', ok: 2 },
            ], [{ t: 'Apoya' }, { t: 'Debilita', c: 'n1' }, { t: 'No pesa', c: 'gris' }], est => {
              const peso = est.filter(k => k === 0).length - est.filter(k => k === 1).length;
              T.anima(brazo, { rot: [0, 0, peso * 0.18] }, 600, { resorte: true });
            }) };
            T.camara([0, 6.5, 8], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'Bajar de 12 a 5 apoya; el policía es otra explicación posible y la debilita; el color no dice nada de atropellos. Un dato verdadero no siempre sirve para la tesis.', resuelve(c) { c.a.cl.resuelve(); } },
        },
      },
      'icf-sc-fuentes-3': {
        // Exagerar como un caricaturista.
        0: {
          invita: 'Un político y la gente del barrio, todos del mismo tamaño. Mueve el mando de la exageración como lo haría un caricaturista y mira qué opinión empieza a decir el dibujo.',
          pon(T, c) {
            const a = c.a = { x: 1 };
            const g = T.grupo(); mesa(T, g);
            const pol = T.grupo({ en: [-1.5, 0, -0.5], dentro: g });
            T.cilindro({ r: 0.3, r2: 0.4, h: 1, c: 'a', en: [0, 0.5, 0], dentro: pol });
            T.esfera({ r: 0.28, c: 'blanco', en: [0, 1.25, 0], dentro: pol });
            T.caja({ t: [0.12, 0.1, 0.5], c: 'n1', en: [0, 0.92, 0.32], dentro: pol });   // corbata
            const gente = [[1, 0], [1.8, 0.6], [2.6, -0.3], [3.3, 0.5], [2.2, 1.4]].map(([x, z]) => persona(T, g, [x, 0, z], 'c', 1.6));
            const lee = T.etiqueta('', { obj: pol, off: [0, 0.5, 1.8], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 1, a: 4, valor: 1, nombre: 'Exageración', texto: v => `×${v}`, al: v => {
              a.x = v;
              T.anima(pol, { esc: v }, 600, { resorte: true });
              gente.forEach(p => T.anima(p, { esc: 1.6 / v }, 600));
              lee.texto(v === 4 ? 'Gigante frente a una gente diminuta' : v > 1 ? 'Se agranda…' : 'Un dibujo que todavía no opina');
            } });
            T.camara([0.5, 6, 9], [0.3, 1.6, 0], 800);
          },
          meta: { cumple: c => c.a.x === 4, bien: 'Al agrandar al político y achicar a la gente, el dibujo opina: muestra a alguien que se siente por encima de los demás. La caricatura exagera lo que critica.', resuelve(c) { c.a.x = 4; } },
        },
        // El letrero que choca con la escena.
        4: {
          invita: 'Mira este parque pelado, con troncos cortados y tierra seca. Toca el letrero para cambiar su frase y busca la que choca con lo que se ve.',
          pon(T, c) {
            const a = c.a = { frase: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8, 0.1, 4.2], c: 'gris', en: [0, 0.05, -0.2], dentro: g, redondo: 0.2 });
            [[-3, -1.2], [-1.4, 0.8], [0.4, -1.4], [1.8, 0.6], [3.2, -0.9], [-2.4, 1.5]].forEach(([x, z]) => T.cilindro({ r: 0.25, r2: 0.3, h: 0.3, c: 'n1', en: [x, 0.25, z], dentro: g }));
            T.caja({ t: [1.6, 0.2, 0.4], c: 'gris', en: [-0.5, 0.4, 1.3], dentro: g });   // una banca
            const poste = T.grupo({ en: [2.6, 0, 1.6], dentro: g });
            T.cilindro({ r: 0.07, h: 2.2, c: 'gris', en: [0, 1.1, 0], dentro: poste });
            const tabla = T.caja({ t: [2.4, 0.9, 0.1], c: 'blanco', en: [0, 2.2, 0], dentro: poste, redondo: 0.1 });
            const frases = ['Parque sin árboles', '¡Bienvenidos al pulmón verde de la ciudad!', 'Prohibido pisar la tierra'];
            const e = T.etiqueta(frases[0], { obj: tabla, off: [0, 0, 0.15] });
            T.toca(tabla, () => { a.frase = (a.frase + 1) % frases.length; e.texto(frases[a.frase]); T.anima(tabla, { rot: [0, a.frase * 0.08, 0] }, 300, { resorte: true }); });
            T.camara([0, 5.5, 8.5], [0.5, 1, 0], 800);
          },
          meta: { cumple: c => c.a.frase === 1, bien: '«Pulmón verde» sobre un parque pelado: la frase choca con la escena y el lector entiende lo contrario. Eso es ironía.', resuelve(c) { c.a.frase = 1; } },
        },
        // ¿Qué columna sostiene la propuesta?
        8: {
          invita: 'Esta propuesta descansa sobre tres columnas de un discurso. Toca una columna para quitarla o ponerla y busca cuáles puedes quitar sin que la propuesta se caiga.',
          pon(T, c) {
            const a = c.a = { col: [true, true, true] };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Cita de un famoso', 'Dato que se puede revisar', 'Ataque al rival'];
            const xs = [-2.4, 0, 2.4], altos = [2, 2.4, 2];   // solo la del dato llega hasta la plataforma
            const cols = nombres.map((n, k) => {
              const o = T.cilindro({ r: 0.32, h: altos[k], c: k === 1 ? 'b' : 'a3', en: [xs[k], altos[k] / 2, 0], dentro: g });
              o.userData.e = T.etiqueta(n, { obj: o, off: [0, -altos[k] / 2 - 0.2, 0.8] });
              T.toca(o, () => { a.col[k] = !a.col[k]; pinta(); });
              return o;
            });
            const plat = T.caja({ t: [6.4, 0.3, 1.6], c: 'blanco', en: [0, 2.55, 0], dentro: g, redondo: 0.2 });
            const lee = T.etiqueta('Propuesta: más rutas de bus al barrio', { obj: plat, off: [0, 0.7, 0], cls: 'grande' });
            function pinta() {
              cols.forEach((o, k) => T.anima(o, { en: [xs[k], altos[k] / 2, a.col[k] ? 0 : 1.6], opac: a.col[k] ? 1 : 0.3 }, 450));
              const firme = a.col[1];
              T.anima(plat, { en: [0, firme ? 2.55 : 1.2, 0], rot: [0, 0, firme ? 0 : 0.35] }, 700, { resorte: firme });
              lee.texto(firme ? 'Propuesta: más rutas de bus al barrio' : 'Sin el dato, la propuesta se cae');
            }
            T.camara([0, 5, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => !c.a.col[0] && !c.a.col[2] && c.a.col[1], bien: 'Sin la cita y sin el ataque, la propuesta sigue en pie: la sostiene el dato que se puede revisar. Citar a alguien famoso adorna, pero no prueba.', resuelve(c) { c.a.col = [false, true, false]; } },
        },
      },
    },
  };
})();
