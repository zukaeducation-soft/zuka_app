// Maqueta 3D del mundo de los diálogos (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: un
// reloj de pared para decir la hora, cajas que guardan la respuesta de cada palabra que pregunta, la pregunta y su respuesta
// unidas por el auxiliar, el mostrador de una tienda de ropa (pedir, ofrecer, pedir permiso), una ventana para «Do you mind?»,
// una cara que cambia con cada noticia y dos amigos que dicen «yo también». Cada acto muestra uno solo.
TRES.escenas['icf-en-dialogos'] = {
  titulo: 'Diálogos en 3D: toca las piezas, mueve los mandos y mira cómo responde cada persona',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const nuevo = nombre => { const g = T.grupo(); T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 }); c.grupos[nombre] = g; return g; };
    const persona = (en, col, g) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.2, c: col, en: [0, 0.6, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.55, 0], dentro: p });
      return p;
    };
    const riel = (g, z, ancho = 6) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- reloj de pared: decir la hora en inglés ---
    const rel = nuevo('rel');
    const cara = T.grupo({ en: [0, 2.2, -1], dentro: rel });
    T.cilindro({ r: 1.7, h: 0.2, c: 'blanco', rot: [Math.PI / 2, 0, 0], dentro: cara });
    T.toro({ r: 1.72, grosor: 0.1, c: 'a', dentro: cara });
    for (let h = 0; h < 12; h++) { const a = h / 12 * Math.PI * 2; T.caja({ t: [0.08, h % 3 ? 0.18 : 0.32, 0.05], c: 'n', en: [Math.sin(a) * 1.45, Math.cos(a) * 1.45, 0.13], rot: [0, 0, -a], dentro: cara }); }
    c.horario = T.grupo({ en: [0, 0, 0.16], dentro: cara });
    T.caja({ t: [0.14, 0.9, 0.05], c: 'n', en: [0, 0.45, 0], dentro: c.horario });
    c.minutero = T.grupo({ en: [0, 0, 0.2], dentro: cara });
    T.caja({ t: [0.09, 1.35, 0.05], c: 'a', en: [0, 0.67, 0], dentro: c.minutero });
    T.esfera({ r: 0.1, c: 'gris', en: [0, 0, 0.24], dentro: cara });
    c.relLee = rotulo('', rel, [0, 4.4, -1], 'grande');
    c.relNum = rotulo('', rel, [2.8, 2.2, -1], 'num');
    riel(rel, 2);
    c.perillaRel = T.esfera({ r: 0.3, c: 'd', en: [-3, 0.35, 2], dentro: rel });
    c.min = 0;
    const MIN = { 5: 'five', 10: 'ten', 15: 'a quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half' };
    c.hora = m => (m === 0 ? 'seven o\'clock' : m === 60 ? 'eight o\'clock' : m <= 30 ? `${MIN[m]} past seven` : `${MIN[60 - m]} to eight`);
    function pintaRel() {
      c.minutero.rotation.z = -c.min / 60 * Math.PI * 2;
      c.horario.rotation.z = -(7 + c.min / 60) / 12 * Math.PI * 2;
      c.relLee.texto(c.hora(c.min));
      const h = c.min === 60 ? 8 : 7, m = c.min % 60;
      c.relNum.texto(`${h}:${String(m).padStart(2, '0')}`);
    }

    // --- cajas: cada palabra que pregunta guarda un tipo de dato ---
    const caj = nuevo('caj');
    c.preguntas = [
      ['Where', 'at the park', 'un lugar'], ['When', 'at night', 'un momento'], ['Who', 'my sister', 'una persona'],
      ['How long', 'ten minutes', 'una duración'], ['Why', 'because it is late', 'una razón'],
    ];
    c.cajas = c.preguntas.map(([pal], k) => {
      const g = T.grupo({ en: [-4 + k * 2, 0, 0], dentro: caj });
      T.caja({ t: [1.4, 1, 1.4], c: ['a', 'b', 'c', 'd', 'a3'][k], en: [0, 0.5, 0], dentro: g, redondo: 0.1 });
      const tapa = T.grupo({ en: [0, 1.02, -0.7], dentro: g });
      T.caja({ t: [1.5, 0.12, 1.5], c: 'blanco', en: [0, 0, 0.75], dentro: tapa, redondo: 0.3 });
      T.etiqueta(pal, { obj: g, off: [0, 1.6, 0.9], cls: 'eje' });
      const dentro = rotulo('', caj, [-4 + k * 2, 2.6 + (k % 2) * 0.6, 0]);
      return { g, tapa, dentro };
    });
    c.cajas.forEach((b, k) => T.toca(b.g, () => { c.abiertas.add(k); pintaCaj(); T.dice(`${c.preguntas[k][0]} pide ${c.preguntas[k][2]}.`); }));
    c.abiertas = new Set();
    function pintaCaj() {
      c.cajas.forEach((b, k) => {
        const abre = c.abiertas.has(k);
        T.anima(b.tapa, { rot: [abre ? -1.6 : 0, 0, 0] }, 400);
        b.dentro.texto(abre ? `${c.preguntas[k][1]} · ${c.preguntas[k][2]}` : '');
      });
    }

    // --- el auxiliar de la pregunta vuelve en la respuesta ---
    const aux = nuevo('aux');
    c.auxes = ['do', 'is', 'can', 'did'];
    c.bloqueP = T.caja({ t: [1.3, 0.9, 0.9], c: 'a', en: [-3, 2.4, 0], dentro: aux, redondo: 0.2 });
    T.etiqueta('Can', { obj: c.bloqueP, off: [0, 0, 0.5], cls: 'grande' });
    rotulo('you swim?', aux, [-1.2, 2.4, 0], 'grande');
    rotulo('Yes, I', aux, [-1.6, 0.9, 0], 'grande');
    c.bloqueR = T.caja({ t: [1.3, 0.9, 0.9], c: 'gris', en: [0.4, 0.9, 0], dentro: aux, redondo: 0.2 });
    c.auxEtq = T.etiqueta('', { obj: c.bloqueR, off: [0, 0, 0.5], cls: 'grande' });
    c.hilo = T.linea([[-3, 1.95, 0], [-3, 1.5, 0], [0.4, 1.5, 0], [0.4, 1.35, 0]], { r: 0.05, c: 'oro', dentro: aux });
    riel(aux, 2.2);
    c.perillaAux = T.esfera({ r: 0.3, c: 'd', en: [-3, 0.35, 2.2], dentro: aux });
    c.aux = 0;
    function pintaAux() {
      const bien = c.auxes[c.aux] === 'can';
      c.auxEtq.texto(c.auxes[c.aux] + '.');
      T.color(c.bloqueR, bien ? 'ok' : 'gris');
      T.ver(c.hilo, bien);
    }

    // --- tienda: pedir un favor, ofrecer, pedir permiso ---
    const tie = nuevo('tie');
    T.caja({ t: [4, 1.1, 1.2], c: 'a3', en: [-1, 0.55, -1.2], dentro: tie, redondo: 0.1 });
    c.vendedora = persona([-1, 0, -2.4], 'b', tie);
    c.cliente = persona([1.8, 0, 0.6], 'c', tie);
    T.caja({ t: [1.6, 2.6, 1.6], c: 'gris', en: [4, 1.3, -1.6], dentro: tie, opac: 0.5 });
    T.etiqueta('fitting room', { obj: T.grupo({ en: [4, 2.9, -1.6], dentro: tie }), cls: 'eje' });
    c.camisa = T.caja({ t: [0.9, 0.12, 0.7], c: 'd', en: [-2.4, 1.17, -1.2], dentro: tie });
    c.bolsa = T.caja({ t: [0.6, 0.7, 0.3], c: 'oro', en: [-0.2, 1.45, -1.2], dentro: tie });
    c.formulas = [['Could you show me that shirt?', 'pide un favor: la vendedora hace algo'], ['Would you like a bag?', 'ofrece: le da algo al cliente'], ['May I try it on?', 'pide permiso: el cliente quiere hacer algo']];
    c.fichasT = c.formulas.map((f, k) => {
      const b = T.caja({ t: [2.6, 0.25, 0.9], c: ['a', 'b', 'c'][k], en: [-3.2 + k * 3.2, 0.13, 2.2], dentro: tie, redondo: 0.3 });
      T.etiqueta(f[0].split(' ').slice(0, 2).join(' ') + '…', { obj: b, off: [0, 0.4, 0] });
      T.toca(b, () => { c.modo = k; c.vistasT.add(k); pintaTie(true); });
      return b;
    });
    c.tieLee = rotulo('', tie, [0, 3.8, -1], 'grande');
    c.tieNota = rotulo('', tie, [0, 3.1, -1]);
    c.modo = -1; c.vistasT = new Set();
    function pintaTie(suave) {
      const ms = suave ? 700 : 0;
      T.anima(c.camisa, { en: c.modo === 0 ? [-1, 2.6, -2] : c.modo === 2 ? [3.4, 1.4, -1] : [-2.4, 1.17, -1.2] }, ms, { resorte: true });
      T.anima(c.bolsa, { en: c.modo === 1 ? [1.8, 1.2, 0.1] : [-0.2, 1.45, -1.2] }, ms);
      T.anima(c.cliente, { en: c.modo === 2 ? [3.4, 0, -0.4] : [1.8, 0, 0.6] }, ms);
      c.tieLee.texto(c.modo < 0 ? 'Toca una fórmula' : c.formulas[c.modo][0]);
      c.tieNota.texto(c.modo < 0 ? '' : c.formulas[c.modo][1]);
    }

    // --- ventana: «Do you mind if I open the window?» ---
    const ven = nuevo('ven');
    T.caja({ t: [3, 3, 0.25], c: 'a3', en: [0, 1.8, -1.6], dentro: ven, redondo: 0.1 });
    c.hoja = T.grupo({ en: [-1.3, 1.8, -1.4], dentro: ven });
    T.caja({ t: [2.6, 2.6, 0.12], c: 'b1', en: [1.3, 0, 0], dentro: c.hoja, opac: 0.7 });
    persona([-3.4, 0, 0], 'c', ven);
    c.pide = rotulo('Do you mind if I open the window?', ven, [-2.4, 3.8, 0], 'grande');
    c.respuestas = ['No, not at all.', 'Yes, I do.'];
    c.botonesV = c.respuestas.map((r, k) => {
      const b = T.caja({ t: [2.4, 0.3, 0.9], c: k ? 'n1' : 'c', en: [1 + k * 2.8, 0.15, 1.8], dentro: ven, redondo: 0.3 });
      T.etiqueta(r, { obj: b, off: [0, 0.45, 0] });
      T.toca(b, () => { c.resp = k; pintaVen(true); T.dice(k ? 'Sí te molesta: la ventana se queda cerrada.' : 'No te molesta: puede abrirla.'); });
      return b;
    });
    c.resp = -1;
    function pintaVen(suave) { T.anima(c.hoja, { rot: [0, c.resp === 0 ? -1.3 : 0, 0] }, suave ? 900 : 0); c.botonesV.forEach((b, k) => T.brillo(b, c.resp === k)); }

    // --- cara: la reacción va con el sentimiento ---
    const car = nuevo('car');
    const cab = T.grupo({ en: [0, 2.3, -1], dentro: car });
    T.esfera({ r: 1.3, c: 'b', dentro: cab });
    [-0.45, 0.45].forEach(x => T.esfera({ r: 0.16, c: 'n', en: [x, 0.35, 1.18], dentro: cab }));
    c.boca = T.grupo({ en: [0, -0.45, 1.22], dentro: cab });
    c.labios = [-1, 1].map(s => T.caja({ t: [0.5, 0.1, 0.1], c: 'n', en: [s * 0.22, 0, 0], dentro: c.boca, redondo: 0.5 }));
    c.susto = T.toro({ r: 0.18, grosor: 0.06, c: 'n', dentro: c.boca });
    c.noticias = [['I failed my exam.', 'triste', 'I\'m sorry to hear that.'], ['I won the race!', 'un logro', 'Congratulations!'], ['A big dog ran at me!', 'un susto', 'Don\'t worry, you\'re safe now.']];
    c.cartas = c.noticias.map((n, k) => {
      const b = T.caja({ t: [2.6, 0.25, 0.9], c: ['n1', 'd', 'oro'][k], en: [-3.2 + k * 3.2, 0.13, 2], dentro: car, redondo: 0.3 });
      T.etiqueta(n[0], { obj: b, off: [0, 0.45, 0] });
      T.toca(b, () => { c.animo = k; c.vistasC.add(k); pintaCar(); });
      return b;
    });
    c.carLee = rotulo('', car, [3.4, 3, -1], 'grande');
    c.carNota = rotulo('', car, [3.4, 2.2, -1]);
    c.animo = -1; c.vistasC = new Set();
    function pintaCar() {
      const a = c.animo, giro = a === 0 ? -0.4 : a === 1 ? 0.4 : 0;
      c.labios.forEach((l, k) => { const s = k ? 1 : -1; l.rotation.z = s * giro; l.position.y = a === 0 ? -0.08 : a === 1 ? 0.08 : 0; T.ver(l, a !== 2); });
      T.ver(c.susto, a === 2);
      c.carLee.texto(a < 0 ? 'Toca una noticia' : c.noticias[a][2]);
      c.carNota.texto(a < 0 ? '' : `Sentimiento: ${c.noticias[a][1]}`);
    }

    // --- dos amigos: «yo también» con el auxiliar justo ---
    const ami = nuevo('ami');
    persona([-2.6, 0, -0.6], 'a', ami);
    persona([2.6, 0, -0.6], 'd', ami);
    c.dichos = [['I\'m hungry.', 'So am I.'], ['I can dance.', 'So can I.'], ['I watched the match.', 'So did I.'], ['I didn\'t sleep well.', 'Neither did I.']];
    c.globo = T.caja({ t: [3.2, 0.9, 0.3], c: 'a1', en: [-2.6, 2.7, -0.6], dentro: ami, redondo: 0.4 });
    c.globoEtq = T.etiqueta('', { obj: c.globo, off: [0, 0, 0.3], cls: 'grande' });
    c.globo2 = T.caja({ t: [3.2, 0.9, 0.3], c: 'd1', en: [2.6, 2.7, -0.6], dentro: ami, redondo: 0.4 });
    c.globo2Etq = T.etiqueta('', { obj: c.globo2, off: [0, 0, 0.3], cls: 'grande' });
    T.toca(c.globo, () => { c.dicho = (c.dicho + 1) % c.dichos.length; c.vistosD.add(c.dicho); pintaAmi(); });
    c.dicho = 0; c.vistosD = new Set([0]);
    function pintaAmi() { c.globoEtq.texto(c.dichos[c.dicho][0]); c.globo2Etq.texto(c.dichos[c.dicho][1]); }

    c.pinta = () => { pintaRel(); pintaCaj(); pintaAux(); pintaTie(); pintaVen(); pintaCar(); pintaAmi(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-dialogos-1': {
      6: {
        invita: 'El reloj marca las siete en punto. Arrastra la bolita para mover los minutos, lee cómo se dice cada hora y déjalo en diez para las ocho.',
        pon(T, c) {
          c.muestra('rel'); c.min = 0; c.pinta(); T.camara([0, 5, 9], [0, 2, 0], 700);
          T.arrastra(c.perillaRel, { eje: 'x', de: 0, a: 60, paso: 5, valor: 0, nombre: 'Minutos', texto: v => c.hora(v), mapa: v => -3 + v / 10, al: v => { c.min = v; c.pinta(); } });
        },
        meta: { cumple: c => c.min === 50, bien: 'Las 7:50 se dicen «ten to eight»: faltan diez minutos para las ocho. Hasta la media se dice «past» y después, «to».', resuelve(c) { c.min = 50; c.pinta(); } },
      },
      10: {
        invita: 'Cada caja lleva una palabra que pregunta. Toca las cinco para abrirlas y mira qué clase de dato guarda cada una.',
        pon(T, c) { c.muestra('caj'); c.abiertas = new Set(); c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700); },
        meta: { cumple: c => c.abiertas.size === 5, bien: 'Where guarda un lugar, when un momento, who una persona, how long una duración y why una razón.', resuelve(c) { c.abiertas = new Set([0, 1, 2, 3, 4]); c.pinta(); } },
      },
      13: {
        invita: 'Te preguntan «Can you swim?». Arrastra la bolita para cambiar la palabra de la respuesta hasta que quede unida a la pregunta.',
        pon(T, c) {
          c.muestra('aux'); c.aux = 0; c.pinta(); T.camara([0, 5, 9], [-1, 1.6, 0], 700);
          T.arrastra(c.perillaAux, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Respuesta', texto: v => `Yes, I ${c.auxes[v]}.`, mapa: v => -3 + v * 2, al: v => { c.aux = v; c.pinta(); } });
        },
        meta: { cumple: c => c.auxes[c.aux] === 'can', bien: 'La respuesta corta repite el auxiliar de la pregunta: Can you…? Yes, I can. Con do vuelve do y con did, did.', resuelve(c) { c.aux = 2; c.pinta(); } },
      },
    },
    'icf-en-dialogos-2': {
      8: {
        invita: 'En la tienda hay tres fórmulas corteses. Toca cada ficha y mira quién hace algo en cada una: la vendedora o el cliente.',
        pon(T, c) { c.muestra('tie'); c.modo = -1; c.vistasT = new Set(); c.pinta(); T.camara([0, 6.5, 9], [0, 1.2, 0], 700); },
        meta: { cumple: c => c.vistasT.size === 3, bien: 'Could you pide un favor al otro; would you like le ofrece algo; may I pide permiso para hacer algo uno mismo.', resuelve(c) { c.vistasT = new Set([0, 1, 2]); c.modo = 2; c.pinta(); } },
      },
      11: {
        invita: 'Te preguntan si te molesta que abran la ventana. Toca cada respuesta y mira cuál de las dos deja abrirla.',
        pon(T, c) { c.muestra('ven'); c.resp = -1; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700); },
        meta: { cumple: c => c.resp === 0, bien: 'Es al revés de lo que parece: «No, not at all» dice que no te molesta, así que da permiso. «Yes, I do» dice que sí te molesta.', resuelve(c) { c.resp = 0; c.pinta(); } },
      },
    },
    'icf-en-dialogos-3': {
      8: {
        invita: 'Un amigo te cuenta tres noticias. Toca cada carta y mira cómo cambia su cara y qué le respondes.',
        pon(T, c) { c.muestra('car'); c.animo = -1; c.vistasC = new Set(); c.pinta(); T.camara([0, 5, 9], [0, 2, 0], 700); },
        meta: { cumple: c => c.vistasC.size === 3, bien: 'Primero el sentimiento, luego la fórmula: a lo triste se le lamenta, un logro se felicita y a un susto se le anima.', resuelve(c) { c.vistasC = new Set([0, 1, 2]); c.animo = 1; c.pinta(); } },
      },
      32: {
        invita: 'El amigo de la izquierda dice algo y el de la derecha dice «yo también». Toca el globo de la izquierda para cambiar la frase y compara las respuestas.',
        pon(T, c) { c.muestra('ami'); c.dicho = 0; c.vistosD = new Set([0]); c.pinta(); T.camara([0, 5, 9], [0, 2, 0], 700); },
        meta: { cumple: c => c.vistosD.size === 4, bien: 'El «yo también» copia el auxiliar: am, can, did. Si la frase niega, se dice neither: Neither did I.', resuelve(c) { c.vistosD = new Set([0, 1, 2, 3]); c.dicho = 3; c.pinta(); } },
      },
    },
  },
};
