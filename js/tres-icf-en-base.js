// Maqueta 3D del mundo «Inglés desde cero» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes sobre la
// mesa, uno por lección: una tarima donde se suben personas (el pronombre y am, is o are se escriben solos), un reloj con su
// tablero de decenas y cajas de at, on e in, una casa de muñecas con mesa y caja (there is, on, under…) y una piscina con su
// letrero (órdenes, don't, can y can't). Cada acto muestra solo el montaje que necesita.
TRES.escenas['icf-en-base'] = {
  titulo: 'Inglés desde cero en 3D: sube personas a la tarima, mueve el reloj, recorre la casa y lee los letreros',
  camara: { en: [0, 7.5, 9], mira: [0, 0.6, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { arriba: [], preg: false, h: 9, m: 0, d: 2, u: 0, carta: 0, puestas: 0, cuarto: '', manzanas: 3, lugar: 0, orden: '', abierta: true, dont: false, puede: true };

    // --- tarima de personas (to be y pronombres) ---
    const gente = c.gente = T.grupo();
    T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: gente, redondo: 0.06, rugoso: 0.9 });
    T.cilindro({ r: 1.9, h: 0.3, c: 'a3', en: [0, 0.15, 0.6], dentro: gente });
    T.caja({ t: [8.6, 0.25, 0.9], c: 'gris', en: [0, 0.12, -2.1], dentro: gente });   // banca del fondo
    const persona = (nombre, col, x) => {
      const g = T.grupo({ en: [x, 0.25, -2.1], dentro: gente });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.1, c: col, en: [0, 0.55, 0], dentro: g });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.4, 0], dentro: g });
      T.etiqueta(nombre, { obj: g, off: [0, 2.05, 0] });
      g.userData.nombre = nombre; g.userData.x = x;
      return g;
    };
    c.gentes = [['yo', 'd', -3], ['Diego', 'a', -1], ['Laura', 'c', 1], ['Rosa', 'b', 3]].map(([n, col, x]) => persona(n, col, x));
    c.cartel = T.grupo({ en: [0, 3.2, 0.6], dentro: gente });
    c.frase = T.etiqueta('', { obj: c.cartel, off: [0, 0, 0], cls: 'grande' });
    // el pronombre que reemplaza al grupo de la tarima, y la forma de to be que le toca
    c.pronombre = () => {
      const s = c.arriba;
      if (!s.length) return '';
      if (s.includes('yo')) return s.length === 1 ? 'I' : 'we';
      if (s.length > 1) return 'they';
      return s[0] === 'Diego' ? 'he' : 'she';
    };
    c.forma = p => ({ I: 'am', he: 'is', she: 'is', we: 'are', they: 'are' }[p] || '');

    // --- reloj y números (decenas y unidades) ---
    const hora = c.hora = T.grupo();
    T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: hora, redondo: 0.06, rugoso: 0.9 });
    const cara = T.grupo({ en: [-2, 2.2, -1.2], dentro: hora });
    T.cilindro({ r: 1.7, h: 0.18, c: 'blanco', rot: [Math.PI / 2, 0, 0], dentro: cara });
    T.toro({ r: 1.72, grosor: 0.09, c: 'a', dentro: cara });
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; T.caja({ t: [0.07, k % 3 ? 0.16 : 0.3, 0.05], c: 'n', en: [1.45 * Math.sin(a), 1.45 * Math.cos(a), 0.12], rot: [0, 0, -a], dentro: cara, sombra: false }); }
    [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, k]) => T.etiqueta(String(n), { obj: cara, off: [1.12 * Math.sin(k * Math.PI / 2), 1.12 * Math.cos(k * Math.PI / 2), 0.2], cls: 'num' }));
    c.corta = T.grupo({ en: [0, 0, 0.16], dentro: cara }); T.caja({ t: [0.14, 0.9, 0.06], c: 'n', en: [0, 0.4, 0], dentro: c.corta, sombra: false });
    c.larga = T.grupo({ en: [0, 0, 0.22], dentro: cara }); T.caja({ t: [0.09, 1.35, 0.06], c: 'a', en: [0, 0.62, 0], dentro: c.larga, sombra: false });
    T.cilindro({ r: 0.1, h: 0.1, c: 'oro', rot: [Math.PI / 2, 0, 0], en: [0, 0, 0.26], dentro: cara });
    c.horaEtq = T.etiqueta('', { obj: cara, off: [0, 2.3, 0], cls: 'grande' });
    // tablero de decenas (barras de diez) y unidades (cubitos), a la derecha
    const tab = c.tab = T.grupo({ en: [2.4, 0, 0], dentro: hora });
    c.barras = Array.from({ length: 9 }, (_, k) => T.caja({ t: [0.22, 0.22, 2.2], c: 'a', en: [-1.6 + k * 0.34, 0.14, 0], dentro: tab, redondo: 0.2 }));
    c.cubos = Array.from({ length: 9 }, (_, k) => T.caja({ t: [0.22, 0.22, 0.22], c: 'd', en: [1.6 + (k % 3) * 0.3, 0.14, -0.4 + Math.floor(k / 3) * 0.3], dentro: tab, redondo: 0.2 }));
    c.numEtq = T.etiqueta('', { obj: tab, off: [0, 1.6, 0], cls: 'grande' });
    // cajas de cuándo: in (la más grande, el mes), on (el día), at (la hora)
    const cuando = c.cuando = T.grupo({ dentro: hora });
    c.cajas = [['at', 'c', 0.9, 2.6], ['on', 'b', 1.3, 0.6], ['in', 'a', 1.8, -1.9]].map(([p, col, t, x]) => {
      const b = T.caja({ t: [t, t * 0.7, t], c: col, en: [x + 1.5, t * 0.35, 1.2], dentro: cuando, opac: 0.85, redondo: 0.1 });
      T.etiqueta(p, { obj: b, off: [0, t * 0.5 + 0.35, 0], cls: 'grande' });
      b.userData.p = p; return b;
    });

    // --- la casa de muñecas: cuatro cuartos, una mesa con manzanas y una caja con un balón ---
    const casa = c.casa = T.grupo();
    T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: casa, redondo: 0.06, rugoso: 0.9 });
    c.cuartos = [['bedroom', 'a', -3.6, -1.6], ['bathroom', 'b', -1.4, -1.6], ['kitchen', 'c', -3.6, 0.6], ['living room', 'd', -1.4, 0.6]].map(([n, col, x, z]) => {
      const g = T.grupo({ en: [x, 0, z], dentro: casa });
      T.caja({ t: [2.1, 0.12, 2.1], c: col + '3', en: [0, 0.06, 0], dentro: g });
      T.caja({ t: [2.1, 1.1, 0.08], c: 'gris', en: [0, 0.6, -1.02], dentro: g, opac: 0.7 });
      g.userData.n = n; return g;
    });
    // muebles que delatan cada cuarto
    T.caja({ t: [1.2, 0.35, 0.8], c: 'a1', en: [0, 0.3, -0.3], dentro: c.cuartos[0] });                       // cama
    T.cilindro({ r: 0.4, r2: 0.3, h: 0.4, c: 'blanco', en: [0, 0.32, -0.3], dentro: c.cuartos[1] });            // lavamanos
    T.caja({ t: [0.9, 0.7, 0.6], c: 'blanco', en: [0, 0.47, -0.5], dentro: c.cuartos[2] });                     // estufa
    T.cilindro({ r: 0.12, h: 0.05, c: 'n', en: [-0.2, 0.84, -0.5], dentro: c.cuartos[2] });
    T.caja({ t: [1.4, 0.4, 0.6], c: 'd1', en: [0, 0.32, -0.4], dentro: c.cuartos[3] });                         // sofá
    c.cuartoEtq = T.etiqueta('', { obj: casa, off: [-2.5, 2.4, -0.5], cls: 'grande' });
    // mesa con manzanas
    const mesa = c.mesa = T.grupo({ en: [2.6, 0, -1.2], dentro: casa });
    T.caja({ t: [2.6, 0.12, 1.4], c: 'gris', en: [0, 1, 0], dentro: mesa });
    [[-1.1, -0.55], [1.1, -0.55], [-1.1, 0.55], [1.1, 0.55]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 1, c: 'gris', en: [x, 0.5, z], dentro: mesa }));
    c.manz = Array.from({ length: 5 }, (_, k) => T.esfera({ r: 0.2, c: 'd', en: [-0.9 + k * 0.45, 1.27, 0], dentro: mesa }));
    c.hayEtq = T.etiqueta('', { obj: mesa, off: [0, 2.2, 0], cls: 'grande' });
    // caja, silla y balón (dónde está)
    const lugar = c.lugarG = T.grupo({ en: [2.6, 0, 1.6], dentro: casa });
    c.caja = T.caja({ t: [1, 0.7, 1], c: 'a', en: [-0.8, 0.35, 0], dentro: lugar, opac: 0.55 });
    T.etiqueta('box', { obj: c.caja, off: [0, -0.1, 0.75], cls: 'num' });
    const silla = T.grupo({ en: [1, 0, 0], dentro: lugar });
    T.caja({ t: [0.9, 0.1, 0.9], c: 'c', en: [0, 0.75, 0], dentro: silla });
    T.caja({ t: [0.9, 0.9, 0.1], c: 'c', en: [0, 1.2, -0.42], dentro: silla });
    [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]].forEach(([x, z]) => T.cilindro({ r: 0.05, h: 0.75, c: 'c3', en: [x, 0.37, z], dentro: silla }));
    T.etiqueta('chair', { obj: silla, off: [0, -0.1, 0.75], cls: 'num' });
    c.balon = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.24, 0], dentro: lugar });
    c.dondeEtq = T.etiqueta('', { obj: lugar, off: [0, 2.3, 0], cls: 'grande' });
    // cuatro sitios del balón: en la caja, al lado de la silla, encima de la silla, debajo de la silla
    c.sitios = [[-0.8, 0.3, 0, 'The ball is in the box.'], [-0.05, 0.24, 0.1, 'The ball is next to the chair.'], [1, 1.05, 0.1, 'The ball is on the chair.'], [1, 0.24, 0.1, 'The ball is under the chair.']];

    // --- la piscina y sus letreros (órdenes, don't, can) ---
    const pisc = c.pisc = T.grupo();
    T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: pisc, redondo: 0.06, rugoso: 0.9 });
    T.caja({ t: [5, 0.25, 3], c: 'b', en: [1.6, 0.14, 0.4], dentro: pisc, opac: 0.75, brillo: 'b' });
    T.caja({ t: [5.4, 0.3, 0.2], c: 'blanco', en: [1.6, 0.15, -1.2], dentro: pisc });
    T.cilindro({ r: 0.07, h: 2.4, c: 'gris', en: [-3.2, 1.2, -1.6], dentro: pisc });
    c.tabla = T.caja({ t: [2.6, 1.1, 0.12], c: 'blanco', en: [-3.2, 2.6, -1.6], dentro: pisc });
    c.letrero = T.etiqueta('', { obj: c.tabla, off: [0, 0, 0.12], cls: 'grande' });
    c.nadador = T.grupo({ en: [-1.5, 0, 1.6], dentro: pisc });
    T.cilindro({ r: 0.25, r2: 0.34, h: 0.9, c: 'a', en: [0, 0.45, 0], dentro: c.nadador });
    T.esfera({ r: 0.24, c: 'a1', en: [0, 1.15, 0], dentro: c.nadador });
    // ventana con dos hojas (órdenes que empiezan con el verbo)
    c.ventanaG = T.grupo({ en: [2.4, 2.3, -2.2], dentro: pisc });
    T.caja({ t: [2.4, 1.7, 0.1], c: 'gris', dentro: c.ventanaG, opac: 0.5 });
    c.hojas = [-1, 1].map(s => T.caja({ t: [1.1, 1.5, 0.08], c: 'b1', en: [s * 0.58, 0, 0.12], dentro: c.ventanaG, opac: 0.8 }));
    T.etiqueta('window', { obj: c.ventanaG, off: [0, 1.2, 0], cls: 'num' });

    function pinta() {
      const p = c.pronombre();
      c.frase.texto(p ? `${p} ${c.forma(p)}${p === 'I' || p === 'we' ? '' : ' …'}` : 'Sube a alguien a la tarima');
      // reloj
      const hh = (c.h % 12) + c.m / 60;
      c.corta.rotation.z = -hh * Math.PI / 6; c.larga.rotation.z = -c.m * Math.PI / 30;
      c.horaEtq.texto(c.leeHora(c.h, c.m));
      c.barras.forEach((b, k) => T.ver(b, k < c.d));
      c.cubos.forEach((b, k) => T.ver(b, k < c.u));
      c.numEtq.texto(`${c.d * 10 + c.u} · ${c.dice(c.d * 10 + c.u)}`);
      // casa
      c.manz.forEach((m, k) => T.ver(m, k < c.manzanas));
      const n = c.manzanas, cifra = ['', 'an', 'two', 'three', 'four', 'five'][n];
      c.hayEtq.texto(n === 0 ? "There aren't any apples." : n === 1 ? 'There is an apple.' : `There are ${cifra} apples.`);
      const s = c.sitios[c.lugar]; c.balon.position.set(s[0], s[1], s[2]); c.dondeEtq.texto(s[3]);
      // piscina
      c.hojas.forEach((h, k) => { h.position.x = (k ? 1 : -1) * (c.abierta ? 1.55 : 0.58); });
    }
    const U = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    const D = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    c.dice = n => (n <= 12 ? U[n] : n < 20 ? ['thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'][n - 13] : D[Math.floor(n / 10)] + (n % 10 ? '-' + U[n % 10] : ''));
    const MIN = { 5: 'five', 10: 'ten', 15: 'quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half' };
    c.leeHora = (h, m) => {
      const sig = h % 12 + 1;
      if (m === 0) return `It's ${U[h]} o'clock.`;
      if (m <= 30) return `${MIN[m][0].toUpperCase() + MIN[m].slice(1)} past ${U[h]} · ${h}:${String(m).padStart(2, '0')}`;
      const falta = MIN[60 - m];
      return `${falta[0].toUpperCase() + falta.slice(1)} to ${U[sig]} · ${h}:${m}`;
    };
    c.pinta = pinta;
    c.muestra = cual => { T.ver(gente, cual === 'gente'); T.ver(hora, cual === 'hora'); T.ver(casa, cual === 'casa'); T.ver(pisc, cual === 'pisc'); };
    // la tarima: tocar a alguien lo sube o lo baja
    c.tarima = () => c.gentes.forEach(g => T.toca(g, () => {
      const n = g.userData.nombre, i = c.arriba.indexOf(n);
      if (i >= 0) c.arriba.splice(i, 1); else c.arriba.push(n);
      c.gentes.forEach(o => {
        const j = c.arriba.indexOf(o.userData.nombre);
        T.anima(o, { en: j >= 0 ? [(j - (c.arriba.length - 1) / 2) * 1.1, 0.3, 0.6] : [o.userData.x, 0.25, -2.1] }, 500, { resorte: true });
      });
      pinta();
    }));
    c.bajaTodos = () => { c.arriba = []; c.gentes.forEach(o => o.position.set(o.userData.x, 0.25, -2.1)); };
    pinta();
    return c;
  },
  actos: {
    'icf-en-base-1': {
      10: {
        invita: 'Toca a las personas de la banca para subirlas a la tarima, y otra vez para bajarlas. Arriba aparece la palabra que las reemplaza. Busca la de Laura y Rosa juntas.',
        pon(T, c) { c.muestra('gente'); c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => c.arriba.length === 2 && c.arriba.includes('Laura') && c.arriba.includes('Rosa'), bien: 'Dos mujeres juntas no son «she»: son varias, y varias personas son «they».', resuelve(c) { c.arriba = ['Laura', 'Rosa']; c.pinta(); } },
      },
      16: {
        invita: 'Sube y baja gente otra vez y mira cómo cambia la palabra que sigue: am, is o are. Prueba qué pasa si te subes tú con alguien más.',
        pon(T, c) { c.muestra('gente'); c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => c.pronombre() === 'we', bien: 'Tú y otra persona son «we», y con «we» va «are»: we are. Con «I» solo va «am», y con uno solo, «is».', resuelve(c) { c.arriba = ['yo', 'Diego']; c.pinta(); } },
      },
      37: {
        invita: 'Mira la oración «You are a student.». Toca el verbo «are» y mira a dónde se va. ¿Qué pasa con la oración?',
        pon(T, c) {
          c.muestra('gente'); c.bajaTodos(); c.arriba = []; c.preg = false; c.pinta(); c.frase.texto('');
          T.camara([0, 6, 8.5], [0, 1.2, 0.8], 700);
          const x = { you: -2.4, are: -0.8, st: 1.3 };
          const you = T.caja({ t: [1.3, 0.5, 0.7], c: 'a', en: [x.you, 0.6, 1.6], redondo: 0.3, etq: 'You', etqOff: [0, 0.55, 0] });
          const are = T.caja({ t: [1.3, 0.5, 0.7], c: 'd', en: [x.are, 0.6, 1.6], redondo: 0.3, etq: 'are', etqOff: [0, 0.55, 0] });
          T.caja({ t: [2.6, 0.5, 0.7], c: 'c', en: [x.st, 0.6, 1.6], redondo: 0.3, etq: 'a student', etqOff: [0, 0.55, 0] });
          const fin = T.etiqueta('.', { en: [3.1, 0.9, 1.6], cls: 'grande' });
          const lee = T.etiqueta('Tú eres estudiante.', { en: [0, 2.2, 1.6], cls: 'grande' });
          T.toca(are, () => {
            c.preg = !c.preg;
            T.anima(are, { en: [c.preg ? x.you : x.are, 0.6, 1.6] }, 600, { resorte: true });
            T.anima(you, { en: [c.preg ? x.are : x.you, 0.6, 1.6] }, 600, { resorte: true });
            are.userData.etq.texto(c.preg ? 'Are' : 'are'); you.userData.etq.texto(c.preg ? 'you' : 'You');
            fin.texto(c.preg ? '?' : '.'); lee.texto(c.preg ? '¿Eres estudiante?' : 'Tú eres estudiante.');
          });
        },
        meta: { cumple: c => c.preg, bien: 'Con el verbo adelante, la oración se volvió pregunta: «Are you a student?». Y en inglés el signo va solo al final.', resuelve(c) { c.preg = true; } },
      },
    },
    'icf-en-base-2': {
      10: {
        invita: 'Cada barra azul es una decena y cada cubito, una unidad. Mueve los dos mandos y lee cómo se dice el número. Arma el que se dice «fifty-eight».',
        pon(T, c) {
          c.muestra('hora'); c.d = 2; c.u = 0; c.pinta(); T.camara([2.4, 6.5, 7.5], [2.4, 0.6, 0], 700);
          const pd = T.esfera({ r: 0.2, c: 'a1', en: [0, 0.2, 2] }), pu = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 2.6] });
          T.arrastra(pd, { eje: 'x', de: 2, a: 9, paso: 1, valor: 2, nombre: 'Decenas', texto: v => `${v} barras`, mapa: v => 0.6 + (v - 2) * 0.5, al: v => { c.d = v; c.pinta(); } });
          T.arrastra(pu, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Unidades', texto: v => `${v} cubitos`, mapa: v => 0.6 + v * 0.45, al: v => { c.u = v; c.pinta(); } });
        },
        meta: { cumple: c => c.d === 5 && c.u === 8, bien: 'Fifty es cinco decenas y eight, ocho unidades: 58. Primero la decena con -ty, luego la unidad, unidas con un guion.', resuelve(c) { c.d = 5; c.u = 8; c.pinta(); } },
      },
      17: {
        invita: 'Este reloj se lee en inglés mientras lo mueves. Mueve la hora y los minutos y lee el letrero. Pon el reloj en «quarter to five».',
        pon(T, c) {
          c.muestra('hora'); c.h = 9; c.m = 0; c.pinta(); T.camara([-2, 4.5, 7], [-2, 2, -1], 700);
          const ph = T.esfera({ r: 0.2, c: 'n1', en: [0, 0.2, 1.4] }), pm = T.esfera({ r: 0.2, c: 'a1', en: [0, 0.2, 2.1] });
          T.arrastra(ph, { eje: 'x', de: 1, a: 12, paso: 1, valor: 9, nombre: 'Hora', texto: v => `${v}`, mapa: v => -4.4 + (v - 1) * 0.42, al: v => { c.h = v; c.pinta(); } });
          T.arrastra(pm, { eje: 'x', de: 0, a: 55, paso: 5, valor: 0, nombre: 'Minutos', texto: v => `${v} min`, mapa: v => -4.4 + v * 0.085, al: v => { c.m = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h === 4 && c.m === 45, bien: 'Quarter to five es un cuarto para las cinco: las 4:45. Con «to», la aguja corta todavía no llega a la hora que se nombra.', resuelve(c) { c.h = 4; c.m = 45; c.pinta(); } },
      },
      31: {
        invita: 'Hay tres cajas: at, on e in. Toca la caja donde va cada tarjeta que aparece. Si no es la suya, la tarjeta rebota.',
        pon(T, c) {
          c.muestra('hora'); c.carta = 0; c.puestas = 0; c.pinta(); T.camara([1.5, 6.5, 8], [1.5, 0.8, 0.8], 700);
          const cartas = [['six o\'clock', 'at'], ['Friday', 'on'], ['May', 'in']];
          const t = T.caja({ t: [1.8, 0.12, 1], c: 'blanco', en: [-3.4, 0.9, 2], redondo: 0.3, etq: cartas[0][0], etqOff: [0, 0.4, 0] });
          c.cajas.forEach(b => T.toca(b, () => {
            if (c.carta >= cartas.length) return;
            const [txt, p] = cartas[c.carta];
            if (b.userData.p !== p) { T.dice(`«${b.userData.p} ${txt}» no suena bien: mira si es una hora, un día o un mes.`); return; }
            T.dice(`${p} ${txt}`); c.carta++; c.puestas++;
            const q = T.caja({ t: [0.9, 0.08, 0.5], c: 'blanco', en: [b.position.x, b.position.y + 0.6, b.position.z], redondo: 0.3, etq: txt, etqOff: [0, 0.3, 0] });
            T.anima(q, { esc: 0.9 }, 300, { resorte: true });
            if (c.carta < cartas.length) t.userData.etq.texto(cartas[c.carta][0]); else T.ver(t, false);
          }));
        },
        meta: { cumple: c => c.puestas >= 3, bien: 'At va con la hora, on con el día e in con el mes: de la caja más pequeña a la más grande.', resuelve(c) { c.puestas = 3; c.carta = 3; } },
      },
    },
    'icf-en-base-3': {
      8: {
        invita: 'Esta es una casa vista desde arriba. Toca cada cuarto para oír su nombre en inglés. ¿Cuál es el «kitchen»? Búscalo por sus muebles.',
        pon(T, c) {
          c.muestra('casa'); c.cuarto = ''; c.cuartoEtq.texto('house'); c.pinta(); T.camara([-2.5, 7.5, 5.5], [-2.5, 0.3, -0.5], 700);
          c.cuartos.forEach(g => T.toca(g, () => { c.cuarto = g.userData.n; c.cuartoEtq.texto(g.userData.n); c.cuartos.forEach(o => T.brillo(o, o === g, 'oro')); }));
        },
        meta: { cumple: c => c.cuarto === 'kitchen', bien: 'Kitchen es la cocina: el cuarto de la estufa, donde se prepara la comida.', resuelve(c) { c.cuarto = 'kitchen'; } },
      },
      21: {
        invita: 'Mueve el mando para poner o quitar manzanas de la mesa y lee la frase de arriba. Deja una sola manzana y mira qué cambia.',
        pon(T, c) {
          c.muestra('casa'); c.manzanas = 3; c.pinta(); T.camara([2.6, 5, 6], [2.6, 1.2, -1.2], 700);
          const pm = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 0] });
          T.arrastra(pm, { eje: 'x', de: 0, a: 5, paso: 1, valor: 3, nombre: 'Manzanas', texto: v => `${v}`, mapa: v => 1.4 + v * 0.5, al: v => { c.manzanas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.manzanas === 1, bien: 'Una sola cosa pide «there is», y «an» porque «apple» suena a vocal. Varias piden «there are»; ninguna, «there aren\'t any».', resuelve(c) { c.manzanas = 1; c.pinta(); } },
      },
      25: {
        invita: 'Mueve el balón con el mando y lee dónde está: en la caja, al lado, encima. Llévalo debajo de la silla.',
        pon(T, c) {
          c.muestra('casa'); c.lugar = 0; c.pinta(); T.camara([2.6, 4.5, 6.5], [2.6, 0.6, 1.6], 700);
          const pl = T.esfera({ r: 0.2, c: 'oro', en: [0, 0.2, 2.9] });
          T.arrastra(pl, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Balón', texto: v => ['in', 'next to', 'on', 'under'][v], mapa: v => 1.4 + v * 0.8, al: v => { c.lugar = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lugar === 3, bien: '«Under the chair» es debajo de la silla. On es encima, next to al lado e in dentro.', resuelve(c) { c.lugar = 3; c.pinta(); } },
      },
    },
    'icf-en-base-4': {
      7: {
        invita: 'La ventana está abierta. Toca uno de los verbos para empezar la orden con él y mira qué hace la ventana. Haz que se cierre.',
        pon(T, c) {
          c.muestra('pisc'); c.abierta = true; c.orden = ''; c.pinta(); c.letrero.texto('');
          T.camara([1.5, 4.5, 7.5], [1.5, 1.6, -1], 700);
          const frase = T.etiqueta('… the window.', { en: [1.4, 1.1, 1.8], cls: 'grande' });
          [['Open', 'c', -1.6], ['Close', 'a', 0], ['Listen', 'd', 1.6]].forEach(([v, col, dx]) => {
            const b = T.caja({ t: [1.4, 0.45, 0.7], c: col, en: [1.4 + dx, 0.4, 2.8], redondo: 0.3, etq: v, etqOff: [0, 0.5, 0] });
            T.toca(b, () => {
              c.orden = v; frase.texto(`${v} the window.`);
              if (v === 'Listen') { T.dice('«Listen the window» no tiene sentido: a una ventana no se le escucha.'); return; }
              c.abierta = v === 'Open'; c.pinta();
            });
          });
        },
        meta: { cumple: c => c.orden === 'Close' && !c.abierta, bien: 'Una orden empieza con el verbo, sin sujeto: «Close the window», cierra la ventana.', resuelve(c) { c.orden = 'Close'; c.abierta = false; c.pinta(); } },
      },
      13: {
        invita: 'El letrero dice «Run». Toca la ficha «Don\'t» para pegarla al letrero, y otra vez para quitarla. Mira qué hace el muchacho de la piscina.',
        pon(T, c) {
          c.muestra('pisc'); c.dont = false; c.letrero.texto('Run'); T.camara([-1, 5, 8], [-1, 1.3, 0], 700);
          const f = T.caja({ t: [1.3, 0.45, 0.6], c: 'bad', en: [-3.2, 0.4, 0.8], redondo: 0.3, etq: "Don't", etqOff: [0, 0.5, 0] });
          let ida = 0, antes = 0;
          T.cada(t => { const dt = Math.min(0.05, t - antes || 0); antes = t; if (!c.dont) { ida += dt * 1.6; c.nadador.position.x = -1.5 + Math.sin(ida) * 1.2; } });
          T.toca(f, () => {
            c.dont = !c.dont; c.letrero.texto(c.dont ? "Don't run" : 'Run');
            T.anima(f, { en: c.dont ? [-3.2, 1.75, -1.5] : [-3.2, 0.4, 0.8] }, 500, { resorte: true });
            T.dice(c.dont ? 'Ahora el letrero prohíbe: el muchacho se queda quieto.' : 'Sin «Don\'t» es una orden: ¡a correr!');
          });
        },
        meta: { cumple: c => c.dont, bien: '«Don\'t» antes del verbo prohíbe: «Don\'t run» es no corras. El verbo solo, «Run», ordena hacerlo.', resuelve(c) { c.dont = true; } },
      },
      17: {
        invita: 'Toca el letrero para cambiar «can» por «can\'t» y mira qué hace el muchacho con la piscina. Deja el letrero que no permite nadar.',
        pon(T, c) {
          c.muestra('pisc'); c.puede = true; c.letrero.texto('You can swim here'); c.nadador.position.set(-1.5, 0, 1.6); T.camara([0, 5.5, 8], [0, 1.2, 0], 700);
          T.toca(c.tabla, () => {
            c.puede = !c.puede; c.letrero.texto(c.puede ? 'You can swim here' : "You can't swim here");
            T.anima(c.nadador, { en: c.puede ? [1.6, -0.3, 0.4] : [-1.5, 0, 1.6] }, 800);
          });
        },
        meta: { cumple: c => !c.puede, bien: '«Can» da permiso y «can\'t» lo quita: «You can\'t swim here», aquí no puedes nadar. El verbo sigue igual, sin cambios.', resuelve(c) { c.puede = false; } },
      },
    },
  },
};
