// Maqueta 3D del mundo «Everyday Words» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes, uno por
// lección: un puesto de mercado con canasta, precio y una cocina (a, an, some, thousand, in the fridge), un muñeco que se toca y
// levanta los brazos (partes del cuerpo, hurt o hurts, left y right), un maniquí bajo un cielo que cambia (ropa, colores,
// clima) y un pueblo con su plaza y un cruce de calles (next to, between, turn left o right).
TRES.escenas['icf-en-palabras'] = {
  titulo: 'Palabras de todos los días en 3D: compra en el mercado, toca el muñeco, viste el maniquí y camina por el pueblo',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { canasta: [], miles: 2, queso: 0, tocado: '', dolor: {}, plural: false, izq: 0, der: 0, puesto: {}, camisa: 0, zapatos: 0, temp: 30, cielo: 0, cual: '', llego: '' };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- mercado: puesto, canasta, precio y una cocina ---
    const merc = c.merc = T.grupo(); mesa(merc);
    T.caja({ t: [4.4, 0.2, 1.6], c: 'c3', en: [-2.2, 1, -1.4], dentro: merc });
    [[-4.2, -2.1], [-0.2, -2.1], [-4.2, -0.7], [-0.2, -0.7]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 1, c: 'gris', en: [x, 0.5, z], dentro: merc }));
    T.caja({ t: [4.6, 0.12, 2], c: 'a', en: [-2.2, 2.6, -1.4], rot: [0.15, 0, 0], dentro: merc });   // toldo
    // los productos: [nombre, artículo con uno, cómo se dibuja]
    c.prods = [['mango', 'a mango'], ['onion', 'an onion'], ['oranges', 'some oranges'], ['water', 'some water']].map(([n, dice], k) => {
      const g = T.grupo({ en: [-3.8 + k * 1.1, 1.1, -1.4], dentro: merc });
      if (n === 'mango') T.esfera({ r: 0.28, c: 'd', esc: [1, 0.8, 0.8], en: [0, 0.25, 0], dentro: g });
      if (n === 'onion') { T.esfera({ r: 0.27, c: 'c1', en: [0, 0.27, 0], dentro: g }); T.cono({ r: 0.07, h: 0.25, c: 'c', en: [0, 0.6, 0], dentro: g }); }
      if (n === 'oranges') [[-0.2, 0], [0.2, 0], [0, 0.3]].forEach(([x, y]) => T.esfera({ r: 0.18, c: 'b', en: [x, 0.18 + y, 0], dentro: g }));
      if (n === 'water') T.cilindro({ r: 0.16, h: 0.7, c: 'b1', en: [0, 0.35, 0], opac: 0.7, dentro: g });
      T.etiqueta(n, { obj: g, off: [0, 1.1, 0], cls: 'num' });
      g.userData.n = n; g.userData.dice = dice; g.userData.casa = [-3.8 + k * 1.1, 1.1, -1.4];
      return g;
    });
    c.cesta = T.grupo({ en: [2.2, 0, 1.2], dentro: merc });
    T.cilindro({ r: 1, r2: 0.8, h: 0.7, c: 'n1', en: [0, 0.35, 0], opac: 0.75, dentro: c.cesta });
    T.toro({ r: 1, grosor: 0.06, c: 'gris', en: [0, 0.7, 0], rot: [Math.PI / 2, 0, 0], dentro: c.cesta });
    c.lista = T.etiqueta('', { obj: c.cesta, off: [0, 1.8, 0], cls: 'grande' });
    // el pan con su precio
    c.pan = T.caja({ t: [1.2, 0.5, 0.6], c: 'oro', en: [-2.2, 1.35, -0.9], redondo: 0.45, dentro: merc });
    c.precio = T.etiqueta('', { obj: c.pan, off: [0, 1.2, 0], cls: 'grande' });
    // la cocina: nevera, alacena y mesa
    const coc = c.coc = T.grupo({ dentro: merc });
    c.nevera = T.caja({ t: [1.3, 2.4, 1.1], c: 'blanco', en: [1.2, 1.2, -1.9], dentro: coc, opac: 0.55 });
    T.etiqueta('fridge', { obj: c.nevera, off: [0, 1.55, 0], cls: 'num' });
    c.alacena = T.caja({ t: [1.6, 1, 0.8], c: 'c3', en: [3, 2.4, -2.1], dentro: coc, opac: 0.6 });
    T.etiqueta('cupboard', { obj: c.alacena, off: [0, 0.8, 0], cls: 'num' });
    T.caja({ t: [1.6, 0.1, 1], c: 'gris', en: [4, 1, -0.3], dentro: coc });
    T.cilindro({ r: 0.06, h: 1, c: 'gris', en: [4, 0.5, -0.3], dentro: coc });
    T.etiqueta('table', { obj: coc, off: [4, 1.5, 0.3], cls: 'num' });
    c.sitiosQueso = [[2.6, 0.9, 0.6, 'Where does the cheese go?'], [1.2, 1.4, -1.9, 'The cheese is in the fridge.'], [3, 2.3, -2.1, 'The cheese is in the cupboard.'], [4, 1.18, -0.3, 'The cheese is on the table.']];
    c.quesoP = T.caja({ t: [0.5, 0.3, 0.4], c: 'oro', en: [2.6, 0.9, 0.6], redondo: 0.2, dentro: coc });
    c.quesoEtq = T.etiqueta('', { obj: coc, off: [2.6, 3.8, -1], cls: 'grande' });

    // --- el muñeco: cuerpo armado con piezas, de frente ---
    const cuerpo = c.cuerpo = T.grupo({ en: [0, 0, 0] });
    mesa(cuerpo);
    const mu = c.muneco = T.grupo({ dentro: cuerpo });
    const pz = c.partes = [];
    const parte = (obj, n, uno, varios) => { obj.userData.n = n; obj.userData.uno = uno; obj.userData.varios = varios; pz.push(obj); return obj; };
    parte(T.caja({ t: [1.1, 1.5, 0.6], c: 'a', en: [0, 2.15, 0], dentro: mu, redondo: 0.25 }), 'chest', 'chest');
    parte(T.caja({ t: [0.8, 0.55, 0.1], c: 'a1', en: [0, 1.75, 0.32], dentro: mu, redondo: 0.4 }), 'stomach', 'stomach');
    parte(T.esfera({ r: 0.42, c: 'c1', en: [0, 3.35, 0], dentro: mu }), 'head', 'head');
    T.cilindro({ r: 0.14, h: 0.2, c: 'c1', en: [0, 2.95, 0], dentro: mu });
    [-0.15, 0.15].forEach(x => parte(T.esfera({ r: 0.07, c: 'n', en: [x, 3.42, 0.38], dentro: mu }), 'eye', 'eye', 'eyes'));
    c.brazos = [-1, 1].map(s => {   // s = -1 a la derecha del muñeco (que mira hacia ti), s = 1 a su izquierda
      const g = T.grupo({ en: [s * 0.72, 2.75, 0], dentro: mu });
      parte(T.cilindro({ r: 0.14, h: 1.1, c: 'a', en: [0, -0.6, 0], dentro: g }), 'arm', 'arm', 'arms');
      parte(T.esfera({ r: 0.18, c: 'c1', en: [0, -1.28, 0], dentro: g }), 'hand', 'hand', 'hands');
      g.userData.s = s; return g;
    });
    [-1, 1].forEach(s => {
      parte(T.cilindro({ r: 0.18, h: 1.2, c: 'n1', en: [s * 0.3, 0.85, 0], dentro: mu }), 'leg', 'leg', 'legs');
      parte(T.caja({ t: [0.34, 0.18, 0.6], c: 'n', en: [s * 0.3, 0.12, 0.12], dentro: mu, redondo: 0.3 }), 'foot', 'foot', 'feet');
    });
    T.esfera({ r: 0.3, c: 'n', en: [0, 3.45, -0.3], esc: [1, 0.8, 0.6], dentro: mu });   // el pelo de atrás: así se sabe si está de espaldas
    c.dice = T.etiqueta('', { obj: cuerpo, off: [0, 4.4, 0], cls: 'grande' });

    // --- el maniquí y el cielo ---
    const ropa = c.ropa = T.grupo(); mesa(ropa);
    const mq = T.grupo({ en: [-1.5, 0, 0], dentro: ropa });
    T.cilindro({ r: 0.4, r2: 0.35, h: 1.4, c: 'gris', en: [0, 2.1, 0], dentro: mq, opac: 0.6 });
    T.esfera({ r: 0.36, c: 'gris', en: [0, 3.1, 0], dentro: mq, opac: 0.6 });
    [-0.2, 0.2].forEach(x => T.cilindro({ r: 0.13, h: 1.3, c: 'gris', en: [x, 0.75, 0], dentro: mq, opac: 0.6 }));
    // las prendas: [nombre, zona, cómo se dibuja en el perchero y puesta]
    c.prendas = {
      cap: T.cilindro({ r: 0.38, r2: 0.4, h: 0.22, c: 'c', dentro: ropa }),
      shirt: T.cilindro({ r: 0.46, r2: 0.44, h: 1.1, c: 'a', dentro: ropa }),
      trousers: T.caja({ t: [0.75, 1.1, 0.45], c: 'n1', dentro: ropa, redondo: 0.2 }),
      shoes: T.caja({ t: [0.8, 0.18, 0.55], c: 'gris', dentro: ropa, redondo: 0.3 }),
    };
    c.perchero = { cap: [1.6, 0.25, 1.6], shirt: [2.6, 0.6, 1.6], trousers: [3.6, 0.6, 1.6], shoes: [4.4, 0.15, 1.6] };
    c.puesta = { cap: [-1.5, 3.4, 0], shirt: [-1.5, 2.25, 0], trousers: [-1.5, 1.05, 0], shoes: [-1.5, 0.1, 0.12] };
    Object.entries(c.prendas).forEach(([n, o]) => { o.userData.n = n; T.etiqueta(n, { obj: o, off: [0, 0.5, 0.4], cls: 'num' }); });
    c.ropaEtq = T.etiqueta('', { obj: mq, off: [0, 4.4, 0], cls: 'grande' });
    // el cielo: sol, nubes, lluvia y viento, y un termómetro
    const cielo = c.cieloG = T.grupo({ en: [2.6, 0, -1.5], dentro: ropa });
    c.sol = T.esfera({ r: 0.5, c: 'oro', brillo: 'oro', en: [0, 3.6, 0], dentro: cielo });
    c.nubes = [[-0.5, 3.4], [0.4, 3.6], [0, 3.2]].map(([x, y]) => T.esfera({ r: 0.45, c: 'gris', esc: [1.4, 0.8, 0.9], en: [x, y, 0.3], dentro: cielo }));
    c.gotas = T.particulas(24, { r: 0.05, c: 'b', dentro: cielo, mueve: (p, t, k) => { const y = 3 - ((t * 1.6 + k * 0.37) % 2.8); p.set(-1 + (k % 8) * 0.28, c.cielo === 2 ? y : -9, 0.3 + Math.floor(k / 8) * 0.2); } });
    c.viento = T.particulas(12, { r: 0.04, c: 'blanco', dentro: cielo, mueve: (p, t, k) => { const x = -1.6 + ((t * 2 + k * 0.5) % 3.2); p.set(x, c.cielo === 3 ? 2.4 + (k % 4) * 0.3 : -9, 0.3); } });
    T.cilindro({ r: 0.12, h: 2.4, c: 'blanco', en: [2.2, 1.4, 0], dentro: cielo, opac: 0.6 });
    c.mercurio = T.cilindro({ r: 0.08, h: 1, c: 'bad', en: [2.2, 0.7, 0.02], dentro: cielo });
    c.climaEtq = T.etiqueta('', { obj: cielo, off: [0, 4.7, 0], cls: 'grande' });

    // --- el pueblo: plaza con edificios y un cruce de calles ---
    const pue = c.pue = T.grupo(); mesa(pue);
    T.caja({ t: [10, 0.04, 1], c: 'gris', en: [0, 0.02, 0], dentro: pue });
    T.caja({ t: [1, 0.04, 5.4], c: 'gris', en: [0, 0.02, 0], dentro: pue });
    c.edif = [['bank', 'a', -3.6, -1.6, 1.4], ['library', 'c', -1.7, -1.6, 1.8], ['cinema', 'b', 1.7, -1.6, 1.6], ['church', 'd', 3.6, -1.6, 2.4], ['bakery', 'a1', -2.6, 1.7, 1.1], ['museum', 'c1', 2.6, 1.7, 1.5]].map(([n, col, x, z, h]) => {
      const g = T.grupo({ en: [x, 0, z], dentro: pue });
      T.caja({ t: [1.5, h, 1.3], c: col, en: [0, h / 2, 0], dentro: g, redondo: 0.08 });
      if (n === 'church') T.cono({ r: 0.5, h: 0.9, c: 'd3', en: [0, h + 0.45, 0], dentro: g });
      T.etiqueta(n, { obj: g, off: [0, h + 0.5, 0.7], cls: 'num' });
      g.userData.n = n; return g;
    });
    c.caminante = T.grupo({ en: [0, 0, 2.6], dentro: pue });
    T.cilindro({ r: 0.2, r2: 0.28, h: 0.7, c: 'oro', en: [0, 0.35, 0], dentro: c.caminante });
    T.esfera({ r: 0.2, c: 'oro', en: [0, 0.9, 0], dentro: c.caminante });
    c.pueEtq = T.etiqueta('', { obj: pue, off: [0, 3.6, 0], cls: 'grande' });

    function pinta() {
      // mercado
      c.lista.texto(c.canasta.length ? c.canasta.map(n => c.prods.find(p => p.userData.n === n).userData.dice).join(', ') : 'La canasta está vacía');
      c.precio.texto(`${c.num(c.miles)} thousand pesos · ${c.miles}.000`);
      const q = c.sitiosQueso[c.queso]; c.quesoP.position.set(q[0], q[1], q[2]); c.quesoEtq.texto(q[3]);
      // muñeco
      c.brazos.forEach(g => { const v = g.userData.s > 0 ? c.izq : c.der; g.rotation.z = g.userData.s * v * Math.PI / 4; });
      // maniquí
      const COL = [['blue', 'a'], ['green', 'd'], ['white', 'blanco'], ['grey', 'gris']];
      T.color(c.prendas.shirt, COL[c.camisa][1]); T.color(c.prendas.shoes, COL[c.zapatos][1]);
      c.colores = `a ${COL[c.camisa][0]} shirt and ${COL[c.zapatos][0]} shoes`;
      Object.entries(c.prendas).forEach(([n, o]) => { const p = c.puesto[n] ? c.puesta[n] : c.perchero[n]; o.position.set(p[0], p[1], p[2]); });
      const t = c.temp;
      c.palabraT = t < 12 ? 'cold' : t < 20 ? 'cool' : t < 27 ? 'warm' : 'hot';
      c.palabraC = ['sunny', 'cloudy', 'rainy', 'windy'][c.cielo];
      c.mercurio.scale.y = Math.max(0.1, t / 20); c.mercurio.position.y = 0.2 + t / 40;
      T.ver(c.sol, c.cielo !== 1 && c.cielo !== 2); c.nubes.forEach(n => T.ver(n, c.cielo === 1 || c.cielo === 2));
      c.climaEtq.texto(`It is ${c.palabraT} and ${c.palabraC}. · ${t} °C`);
    }
    const U = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
    c.num = n => U[n] || String(n);
    c.pinta = pinta;
    c.muestra = cual => { T.ver(merc, cual === 'merc'); T.ver(coc, cual === 'merc'); T.ver(cuerpo, cual === 'cuerpo'); T.ver(ropa, cual === 'ropa'); T.ver(pue, cual === 'pue'); };
    c.mira = espaldas => { mu.rotation.y = espaldas ? Math.PI : 0; };
    pinta();
    return c;
  },
  actos: {
    'icf-en-palabras-1': {
      13: {
        invita: 'Toca los productos del puesto para echarlos en la canasta, y otra vez para devolverlos. Mira qué palabra aparece antes de cada uno: a, an o some.',
        pon(T, c) {
          c.muestra('merc'); c.canasta = []; c.prods.forEach(g => g.position.set(...g.userData.casa)); c.pinta();
          T.camara([0, 6.5, 8], [-0.6, 1, -0.3], 700);
          c.prods.forEach((g, k) => T.toca(g, () => {
            const n = g.userData.n, i = c.canasta.indexOf(n);
            if (i >= 0) { c.canasta.splice(i, 1); T.anima(g, { en: g.userData.casa }, 500, { resorte: true }); }
            else { c.canasta.push(n); T.anima(g, { en: [1.8 + (k % 2) * 0.7, 0.5, 0.9 + Math.floor(k / 2) * 0.6] }, 600, { resorte: true }); }
            c.pinta();
          }));
        },
        meta: { cumple: c => c.canasta.includes('onion') && (c.canasta.includes('oranges') || c.canasta.includes('water')), bien: '«An onion» lleva «an» porque suena a vocal; «a mango», «a». Para varias cosas o para lo que no se cuenta, como el agua, va «some».', resuelve(c) { c.canasta = ['onion', 'water']; c.pinta(); } },
      },
      22: {
        invita: 'El letrero del pan dice su precio en inglés. Mueve el mando y lee cómo se dicen los miles. Ponle al pan el precio «nine thousand pesos».',
        pon(T, c) {
          c.muestra('merc'); c.miles = 2; c.pinta(); T.camara([-2.2, 4, 6], [-2.2, 1.6, -1], 700);
          const pm = T.esfera({ r: 0.2, c: 'oro', en: [0, 0.2, 1.8] });
          T.arrastra(pm, { eje: 'x', de: 1, a: 20, paso: 1, valor: 2, nombre: 'Precio', texto: v => `${v}.000 pesos`, mapa: v => -4.6 + v * 0.24, al: v => { c.miles = v; c.pinta(); } });
        },
        meta: { cumple: c => c.miles === 9, bien: 'Nine thousand son nueve mil: la palabra antes de «thousand» dice cuántos miles, 9.000.', resuelve(c) { c.miles = 9; c.pinta(); } },
      },
      31: {
        invita: 'Lleva el queso con el mando: a la nevera, a la alacena o a la mesa, y lee la frase de arriba. ¿Dónde lo guardarías para que no se dañe?',
        pon(T, c) {
          c.muestra('merc'); c.queso = 0; c.pinta(); T.camara([2.6, 5, 6.5], [2.6, 1.3, -1], 700);
          const pq = T.esfera({ r: 0.2, c: 'oro', en: [0, 0.2, 2.4] });
          T.arrastra(pq, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Queso', texto: v => ['en la mano', 'in the fridge', 'in the cupboard', 'on the table'][v], mapa: v => 1 + v * 1, al: v => { c.queso = v; c.pinta(); } });
        },
        meta: { cumple: c => c.queso === 1, bien: '«Put the cheese in the fridge»: el queso va dentro de la nevera. «In» es dentro y «on», encima, como «on the table».', resuelve(c) { c.queso = 1; c.pinta(); } },
      },
    },
    'icf-en-palabras-2': {
      6: {
        invita: 'Toca las partes del muñeco y lee cómo se llaman en inglés. ¿Cuál será el «stomach»? Búscalo.',
        pon(T, c) {
          c.muestra('cuerpo'); c.mira(false); c.izq = 0; c.der = 0; c.tocado = ''; c.pinta(); c.dice.texto('body'); T.camara([0, 4, 7.5], [0, 2, 0], 700);
          c.partes.forEach(o => T.toca(o, () => { c.tocado = o.userData.n; c.dice.texto(o.userData.n); c.partes.forEach(q => T.brillo(q, q === o, 'oro')); }));
        },
        meta: { cumple: c => c.tocado === 'stomach', bien: 'Stomach es el estómago o la barriga. Head es la cabeza, arm el brazo, hand la mano, leg la pierna y foot el pie.', resuelve(c) { c.tocado = 'stomach'; } },
      },
      15: {
        invita: 'Al muñeco le duele algo. Toca las partes que le duelen y lee la frase: a veces dice «hurts» y a veces «hurt». Descubre cuándo cambia.',
        pon(T, c) {
          c.muestra('cuerpo'); c.mira(false); c.izq = 0; c.der = 0; c.dolor = {}; c.plural = false; c.pinta(); c.dice.texto('What is the matter?');
          c.partes.forEach(q => T.brillo(q, false)); T.camara([0, 4, 7.5], [0, 2, 0], 700);
          c.partes.forEach(o => T.toca(o, () => {
            const id = c.partes.indexOf(o); c.dolor[id] = !c.dolor[id]; T.brillo(o, !!c.dolor[id], 'bad');
            const iguales = c.partes.filter((q, k) => q.userData.n === o.userData.n && c.dolor[k]).length;
            if (!iguales) { c.dice.texto('Ya no le duele.'); return; }
            const dos = iguales > 1 && o.userData.varios;
            if (dos) c.plural = true;
            c.dice.texto(dos ? `My ${o.userData.varios} hurt.` : `My ${o.userData.uno} hurts.`);
          }));
        },
        meta: { cumple: c => c.plural, bien: 'Una parte, «hurts»: my leg hurts. Dos o más, «hurt», sin s: my legs hurt. Feet y teeth también son plurales.', resuelve(c) { c.plural = true; } },
      },
      31: {
        invita: 'Ahora el muñeco está de espaldas, como tú cuando lo miras. Sube y baja sus brazos con los mandos y cumple la orden: «Raise your left hand».',
        pon(T, c) {
          c.muestra('cuerpo'); c.mira(true); c.izq = 0; c.der = 0; c.pinta(); c.dice.texto('Raise your left hand.');
          c.partes.forEach(q => T.brillo(q, false)); T.camara([0, 4, 7.5], [0, 2, 0], 700);
          // de espaldas, su izquierda queda a tu izquierda
          const pi = T.esfera({ r: 0.2, c: 'a1', en: [-2.4, 0, 0.8] }), pd = T.esfera({ r: 0.2, c: 'c1', en: [2.4, 0, 0.8] });
          T.arrastra(pi, { eje: 'y', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Brazo izquierdo', texto: v => ['abajo', 'un poco', 'al lado', 'alto', 'arriba'][v], mapa: v => 0.8 + v * 0.6, al: v => { c.izq = v; c.pinta(); } });
          T.arrastra(pd, { eje: 'y', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Brazo derecho', texto: v => ['abajo', 'un poco', 'al lado', 'alto', 'arriba'][v], mapa: v => 0.8 + v * 0.6, al: v => { c.der = v; c.pinta(); } });
        },
        meta: { cumple: c => c.izq === 4 && c.der === 0, bien: 'Raise es levantar y left, izquierda: la mano izquierda arriba y la derecha quieta. Right sería la otra.', resuelve(c) { c.izq = 4; c.der = 0; c.pinta(); } },
      },
    },
    'icf-en-palabras-3': {
      7: {
        invita: 'Toca cada prenda del perchero para ponérsela al maniquí, y otra vez para quitársela. Viste al maniquí completo, de la cabeza a los pies.',
        pon(T, c) {
          c.muestra('ropa'); c.puesto = {}; c.camisa = 0; c.zapatos = 3; c.pinta(); c.ropaEtq.texto('Get dressed!'); T.camara([0.6, 5, 8], [0.6, 1.6, 0], 700);
          Object.entries(c.prendas).forEach(([n, o]) => T.toca(o, () => {
            c.puesto[n] = !c.puesto[n];
            T.anima(o, { en: c.puesto[n] ? c.puesta[n] : c.perchero[n] }, 600, { resorte: true });
            const zona = { cap: 'la cabeza', shirt: 'arriba', trousers: 'las piernas', shoes: 'los pies' }[n];
            c.ropaEtq.texto(c.puesto[n] ? `She puts on the ${n}: ${zona}.` : `She takes off the ${n}.`);
          }));
        },
        meta: { cumple: c => ['cap', 'shirt', 'trousers', 'shoes'].every(n => c.puesto[n]), bien: 'Cada prenda en su parte: cap en la cabeza, shirt arriba, trousers en las piernas y shoes en los pies. Put on es ponerse; take off, quitarse.', resuelve(c) { ['cap', 'shirt', 'trousers', 'shoes'].forEach(n => { c.puesto[n] = true; }); c.pinta(); } },
      },
      12: {
        invita: 'Toca la camisa y los zapatos para cambiarles el color y lee la frase. Deja al maniquí con camisa verde y zapatos blancos.',
        pon(T, c) {
          c.muestra('ropa'); ['cap', 'shirt', 'trousers', 'shoes'].forEach(n => { c.puesto[n] = true; }); c.camisa = 0; c.zapatos = 3; c.pinta();
          c.ropaEtq.texto(c.colores); T.camara([-1.5, 3.5, 6.5], [-1.5, 1.8, 0], 700);
          T.toca(c.prendas.shirt, () => { c.camisa = (c.camisa + 1) % 4; c.pinta(); c.ropaEtq.texto(c.colores); });
          T.toca(c.prendas.shoes, () => { c.zapatos = (c.zapatos + 1) % 4; c.pinta(); c.ropaEtq.texto(c.colores); });
        },
        meta: { cumple: c => c.camisa === 1 && c.zapatos === 2, bien: '«A green shirt and white shoes»: el color va antes de la cosa, al revés que en español, y no cambia en plural.', resuelve(c) { c.camisa = 1; c.zapatos = 2; c.pinta(); } },
      },
      22: {
        invita: 'Mueve el termómetro y el cielo y lee cómo se describe el día. Arma un día «cool and cloudy».',
        pon(T, c) {
          c.muestra('ropa'); c.temp = 30; c.cielo = 0; c.pinta(); T.camara([2.2, 4.5, 7], [2.2, 2.4, -1.5], 700);
          const pt = T.esfera({ r: 0.2, c: 'bad', en: [0, 0.2, 1.2] }), pc = T.esfera({ r: 0.2, c: 'b1', en: [0, 0.2, 2] });
          T.arrastra(pt, { eje: 'x', de: 5, a: 35, paso: 5, valor: 30, nombre: 'Temperatura', texto: v => `${v} °C`, mapa: v => 0.6 + v * 0.12, al: v => { c.temp = v; c.pinta(); } });
          T.arrastra(pc, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Cielo', texto: v => ['sol', 'nubes', 'lluvia', 'viento'][v], mapa: v => 1 + v * 1.1, al: v => { c.cielo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.palabraT === 'cool' && c.cielo === 1, bien: 'Cool es fresco y cloudy, nublado. De menos a más calor: cold, cool, warm, hot.', resuelve(c) { c.temp = 15; c.cielo = 1; c.pinta(); } },
      },
    },
    'icf-en-palabras-4': {
      7: {
        invita: 'Toca los edificios de la calle de atrás y lee dónde queda cada uno. ¿Cuál está «between» el banco y el cine?',
        pon(T, c) {
          c.muestra('pue'); c.cual = ''; c.pueEtq.texto('My town'); T.camara([0, 6.5, 7.5], [0, 0.8, -1], 700);
          const dice = { bank: 'The bank is next to the library.', library: 'The library is between the bank and the cinema.', cinema: 'The cinema is next to the church.', church: 'The church is next to the cinema.', bakery: 'The bakery is opposite the library.', museum: 'The museum is opposite the cinema.' };
          c.edif.forEach(g => T.toca(g, () => { c.cual = g.userData.n; c.pueEtq.texto(dice[g.userData.n]); c.edif.forEach(o => T.brillo(o, o === g, 'oro')); }));
        },
        meta: { cumple: c => c.cual === 'library', bien: 'Between es entre, en medio de dos: la biblioteca, «library», está entre el banco y el cine. Ojo: library no es librería.', resuelve(c) { c.cual = 'library'; } },
      },
      16: {
        invita: 'Sigue la instrucción «Go straight on and turn right». Toca una de las flechas del cruce y mira a dónde llega el muchacho.',
        pon(T, c) {
          c.muestra('pue'); c.llego = ''; c.vuelta = ''; c.caminante.position.set(0, 0, 2.6); c.pueEtq.texto('Go straight on and turn right.');
          c.edif.forEach(o => T.brillo(o, false)); T.camara([0, 7.5, 7], [0, 0.4, 0], 700);
          // a la izquierda queda el banco, derecho la plaza y a la derecha la iglesia (subiendo, izquierda y derecha son las de la pantalla)
          const destinos = { left: [-3.6, 'bank'], straight: [0, 'square'], right: [3.6, 'church'] };
          [['left', [-1.1, 0.15, 0.5], [0, 0, Math.PI / 2]], ['straight', [0, 0.15, -0.7], [-Math.PI / 2, 0, 0]], ['right', [1.1, 0.15, 0.5], [0, 0, -Math.PI / 2]]].forEach(([d, en, rot]) => {
            const f = T.cono({ r: 0.22, h: 0.5, c: 'oro', en, rot, etq: d === 'straight' ? 'straight on' : `turn ${d}`, etqOff: [0, 0.5, 0] });
            T.toca(f, () => {
              const [x, n] = destinos[d];
              c.caminante.position.set(0, 0, 2.6);
              T.anima(c.caminante, { en: [0, 0, 0] }, 700).then(() => T.anima(c.caminante, d === 'straight' ? { en: [0, 0, -0.6] } : { en: [x * 0.8, 0, 0] }, 900)).then(() => {
                c.llego = n; c.pueEtq.texto(d === 'straight' ? 'You are at the end of the street.' : `The ${n} is on your ${d}.`);
              });
              c.llego = '…';
              c.vuelta = d;
            });
          });
        },
        meta: { cumple: c => c.vuelta === 'right', bien: 'Primero derecho hasta la esquina; «turn right», a la derecha. Subiendo por el mapa, right es la derecha de la pantalla: la iglesia.', resuelve(c) { c.vuelta = 'right'; c.llego = 'church'; } },
      },
    },
  },
};
