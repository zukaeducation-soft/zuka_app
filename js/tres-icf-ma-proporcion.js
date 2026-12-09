// Maqueta 3D del mundo «Proporciones y Porcentajes» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la misma mesa: dos jarras de limonada, dulces repartidos por partes, un mapa con escala y su regla, una pared que se
// amplía con sus tarros de pintura, la barra de un porcentaje, columnas de un precio que sube y baja, bolsas de kilos con su
// precio, cuadros de trabajo de obreros, la prueba del doble (tela y grifos), una carretera con carros o buses y un tanque con
// dos llaves. Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-proporcion'] = {
  titulo: 'Jarras, mapas, barras, obreros, carros y tanques en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { j: 0, a: 0, parte: 1, cm: 1, k: 1, pct: 0, total: 20, sube: 0, baja: 0, kilos: 1, obreros: 4, tela: false, grifo: false, h: 0, via: 'carro', ht: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);
    const fmt = v => String(+v.toFixed(2));

    // --- dos jarras de limonada: capas de vasos de jugo (lima) y de agua (cian) ---
    const jar = c.jar = T.grupo();
    const jarra = x => {
      T.cilindro({ r: 0.95, h: 3.5, c: 'b1', en: [x, 1.8, -0.8], opac: 0.16, dentro: jar });
      return Array.from({ length: 18 }, (_, i) => T.cilindro({ r: 0.85, h: 0.17, c: 'b', en: [x, 0.15 + i * 0.185, -0.8], dentro: jar }));
    };
    const capas = (pila, j, a) => pila.forEach((o, i) => { T.ver(o, i < j + a); T.color(o, i < j ? 'd' : 'b'); });
    capas(jarra(-2.4), 2, 3);
    T.etiqueta('$2 : 3$', { obj: ancla(jar, [-2.4, 4, -0.8]), cls: 'grande' });
    c.jarra2 = jarra(2.4);
    c.etqJ = T.etiqueta('', { obj: ancla(jar, [2.4, 4, -0.8]), cls: 'grande' });
    c.rj1 = riel(jar, 1.8); c.rj2 = riel(jar, 2.6);

    // --- reparto en razón 3 a 5: ocho columnas de dulces ---
    const rep = c.rep = T.grupo();
    c.cols = Array.from({ length: 8 }, (_, k) => Array.from({ length: 10 }, (_, i) => T.caja({ t: [0.42, 0.22, 0.42], c: k < 3 ? 'd' : 'b', en: [-3.6 + k * 0.85 + (k > 2 ? 0.6 : 0), 0.12 + i * 0.25, -0.8], dentro: rep, redondo: 0.25 })));
    T.etiqueta('3 partes', { obj: ancla(rep, [-2.75, 0.2, 0.3]), cls: 'num' });
    T.etiqueta('5 partes', { obj: ancla(rep, [1.55, 0.2, 0.3]), cls: 'num' });
    c.etqRep = T.etiqueta('', { obj: ancla(rep, [0, 3.4, -0.8]), cls: 'grande' });
    c.rr = riel(rep, 2.2);

    // --- mapa con escala 1 : 30 000 (0.8 de escena por centímetro de mapa) ---
    const map = c.map = T.grupo();
    T.caja({ t: [8.6, 0.08, 4.4], c: 'c', en: [0, 0.04, -0.6], dentro: map, rugoso: 0.9 });
    T.tubo([[-4, 0.1, 0.6], [-2, 0.1, -0.4], [0.5, 0.1, -1.8], [3.6, 0.1, -2.4]], { r: 0.08, c: 'b', dentro: map });
    const casa = (x, z, nombre) => { const g = T.grupo({ en: [x, 0, z], dentro: map }); T.caja({ t: [0.4, 0.35, 0.4], c: 'blanco', en: [0, 0.27, 0], dentro: g }); T.cono({ r: 0.34, h: 0.3, c: 'a', en: [0, 0.6, 0], dentro: g }); T.etiqueta(nombre, { obj: g, off: [0, 1, 0], cls: 'num' }); return g; };
    casa(-3.2, 0.5, 'casa'); casa(0, 0.5, 'pueblo');
    T.caja({ t: [6.6, 0.05, 0.36], c: 'gris', en: [0, 0.12, 0.95], opac: 0.35, dentro: map, sombra: false });
    c.regla = T.caja({ t: [1, 0.08, 0.36], c: 'd', en: [0, 0.16, 0.95], dentro: map });
    c.puntaR = T.esfera({ r: 0.18, c: 'blanco', en: [0, 0.25, 0.95], dentro: map });
    c.etqMap = T.etiqueta('', { obj: ancla(map, [0, 2, 1.4]), cls: 'grande' });

    // --- una pared pequeña (un tarro) y su ampliación ---
    const par = c.par = T.grupo();
    c.paneles = Array.from({ length: 9 }, () => T.caja({ t: [1.1, 0.75, 0.12], c: 'a', dentro: par, redondo: 0.1 }));
    c.tarros = Array.from({ length: 9 }, (_, i) => T.cilindro({ r: 0.22, h: 0.4, c: 'c', en: [1.6 + (i % 3) * 0.6, 0.2, 0.6 + Math.floor(i / 3) * 0.6], dentro: par }));
    c.etqPar = T.etiqueta('', { obj: ancla(par, [2.2, 1.4, 0.6]), cls: 'grande' });
    c.rpa = riel(par, 2.7);

    // --- barra de un porcentaje: diez décimos ---
    const bar = c.bar = T.grupo();
    T.caja({ t: [8.1, 0.4, 1], c: 'gris', en: [0, 0.2, -0.8], opac: 0.3, dentro: bar });
    for (let k = 1; k < 10; k++) T.caja({ t: [0.03, 0.5, 1.1], c: 'blanco', en: [-4 + k * 0.8, 0.25, -0.8], dentro: bar, sombra: false, opac: k % 2 ? 0.5 : 0.9 });
    c.relleno = T.caja({ t: [1, 0.42, 0.96], c: 'b', en: [0, 0.22, -0.8], dentro: bar, redondo: 0.1 });
    c.etqBar = T.etiqueta('', { obj: ancla(bar, [0, 1.8, -0.8]), cls: 'grande' });
    c.etqQuinto = T.etiqueta('', { obj: ancla(bar, [-3.2, 0.8, -0.8]), cls: 'num' });
    c.rba = riel(bar, 1.8);

    // --- columnas de un precio: antes, tras subir, tras bajar (100 = alto 2) ---
    const pre = c.pre = T.grupo();
    c.colP = [-2.4, 0, 2.4].map((x, i) => T.caja({ t: [1.2, 1, 1.2], c: ['gris', 'b', 'c'][i], en: [x, 1, -0.8], dentro: pre, opac: i ? 1 : 0.6 }));
    c.etqCol = c.colP.map(o => T.etiqueta('', { obj: o, off: [0, 0, 0.9], cls: 'num' }));
    c.etqPre = T.etiqueta('', { obj: ancla(pre, [0, 3.6, -0.8]), cls: 'grande' });
    c.rp1 = riel(pre, 1.9); c.rp2 = riel(pre, 2.7);

    // --- kilos y su precio: bolsas y billetes de mil ---
    const kil = c.kil = T.grupo();
    c.bolsas = Array.from({ length: 6 }, (_, i) => T.caja({ t: [0.6, 0.7, 0.5], c: 'd', en: [-3.8 + i * 0.72, 0.36, -1.4], dentro: kil, redondo: 0.35 }));
    c.billetes = Array.from({ length: 18 }, (_, i) => T.caja({ t: [0.6, 0.05, 0.34], c: 'c', en: [-3.8 + Math.floor(i / 3) * 0.72, 0.05 + (i % 3) * 0.08, -0.4], dentro: kil, redondo: 0.3 }));
    c.etqKil = T.etiqueta('', { obj: ancla(kil, [1.6, 1.7, -0.9]), cls: 'grande' });
    c.rk = riel(kil, 2);

    // --- obreros y días: 24 cuadros de trabajo ---
    const obr = c.obr = T.grupo();
    c.cuadros = Array.from({ length: 24 }, () => T.caja({ t: [0.34, 0.2, 0.34], c: 'b', dentro: obr, redondo: 0.2 }));
    c.figObr = Array.from({ length: 12 }, (_, i) => { const g = T.grupo({ dentro: obr }); T.cilindro({ r: 0.1, h: 0.4, c: 'a', en: [0, 0.2, 0], dentro: g }); T.esfera({ r: 0.1, c: 'a1', en: [0, 0.48, 0], dentro: g }); return g; });
    c.etqObr = T.etiqueta('', { obj: ancla(obr, [2.6, 1.4, -1]), cls: 'grande' });
    c.ro = riel(obr, 2.7);

    // --- la prueba del doble: un rollo de tela y una llave sobre un tanque ---
    const dob = c.dob = T.grupo();
    c.rollo = T.cilindro({ r: 0.45, h: 1.3, c: 'a', en: [-2.8, 0.45, -1], rot: [Math.PI / 2, 0, Math.PI / 2], dentro: dob });
    c.tiras = [0, 1].map(i => T.caja({ t: [1.6, 0.04, 0.9], c: 'a1', en: [-2.8, 0.04, 0.2 + i * 1.1], dentro: dob }));
    c.etqTela = T.etiqueta('', { obj: c.rollo, off: [0, 1, 0], cls: 'grande' });
    T.cilindro({ r: 1, h: 1.6, c: 'b1', en: [2.6, 0.8, -0.6], opac: 0.2, dentro: dob });
    c.agua = T.cilindro({ r: 0.92, h: 1, c: 'b', en: [2.6, 0.5, -0.6], dentro: dob });
    c.llave = T.grupo({ en: [2.6, 2.2, -0.6], dentro: dob });
    T.caja({ t: [1.6, 0.16, 0.16], c: 'gris', en: [0, 0, 0], dentro: c.llave });
    c.grifos = [-0.5, 0.5].map(x => T.cilindro({ r: 0.1, h: 0.4, c: 'gris', en: [x, -0.25, 0], dentro: c.llave }));
    c.etqGri = T.etiqueta('', { obj: c.llave, off: [0, 0.8, 0], cls: 'grande' });

    // --- carretera: un carro (0 a 180 km) o dos buses (vía de 270 km) ---
    const via = c.via_ = T.grupo();
    T.caja({ t: [8.6, 0.06, 1.6], c: 'n1', en: [0, 0.03, -0.6], dentro: via, sombra: false });
    for (let k = 0; k < 14; k++) T.caja({ t: [0.3, 0.02, 0.06], c: 'blanco', en: [-4 + k * 0.62, 0.07, -0.6], dentro: via, sombra: false });
    const carro = col => { const g = T.grupo({ dentro: via }); T.caja({ t: [0.7, 0.3, 0.4], c: col, en: [0, 0.25, 0], dentro: g, redondo: 0.3 }); T.caja({ t: [0.38, 0.22, 0.36], c: col + '1', en: [-0.05, 0.48, 0], dentro: g, redondo: 0.3 }); return g; };
    c.carA = carro('a'); c.carB = carro('c');
    c.etqCa = T.etiqueta('', { obj: c.carA, off: [0, 0.9, 0], cls: 'num' });
    c.etqCb = T.etiqueta('', { obj: c.carB, off: [0, 0.9, 0], cls: 'num' });
    c.huella = T.caja({ t: [1, 0.03, 0.5], c: 'd', en: [0, 0.08, -0.6], dentro: via, opac: 0.6 });
    c.etqVia = T.etiqueta('', { obj: ancla(via, [0, 2, -0.6]), cls: 'grande' });
    c.rv = riel(via, 2.2);

    // --- tanque de 30 cuadritos y dos llaves (A llena 3 por hora y B, 2) ---
    const tan = c.tan = T.grupo();
    T.caja({ t: [2.2, 2.1, 1.6], c: 'b1', en: [0, 1.05, -0.8], opac: 0.15, dentro: tan });
    c.agu = Array.from({ length: 30 }, (_, i) => T.caja({ t: [0.38, 0.3, 1.3], c: 'b', en: [-0.84 + (i % 5) * 0.42, 0.18 + Math.floor(i / 5) * 0.32, -0.8], dentro: tan, redondo: 0.15 }));
    [[-2.2, 'A'], [2.2, 'B']].forEach(([x, n]) => { const g = T.grupo({ en: [x * 0.75, 2.4, -0.8], dentro: tan }); T.cilindro({ r: 0.12, h: 1.4, c: 'gris', en: [0, 0, 0], rot: [0, 0, Math.PI / 2], dentro: g }); T.etiqueta(n, { obj: g, off: [0, 0.5, 0], cls: 'grande' }); });
    c.etqTan = T.etiqueta('', { obj: ancla(tan, [3.4, 1.4, -0.8]), cls: 'grande' });
    c.rt = riel(tan, 2.2);

    function pinta() {
      // jarras
      capas(c.jarra2, c.j, c.a);
      const igual = c.j * 3 === c.a * 2;
      c.etqJ.texto(c.j + c.a === 0 ? 'vacía' : `$${c.j} : ${c.a}$ · ${igual ? 'sabe igual' : c.j * 3 > c.a * 2 ? 'más dulce' : 'más aguada'}`);
      // reparto
      c.cols.forEach(col => col.forEach((o, i) => T.ver(o, i < c.parte)));
      c.etqRep.texto(`$8 \\cdot ${c.parte} = ${8 * c.parte}$: ${3 * c.parte} y ${5 * c.parte}`);
      // mapa
      const x0 = -3.2, x1 = x0 + c.cm * 0.8;
      c.regla.scale.x = c.cm * 0.8; c.regla.position.x = (x0 + x1) / 2; c.puntaR.position.x = x1;
      c.etqMap.texto(`$${c.cm} \\cdot 30\\,000 = ${c.cm * 30000}$ cm $= ${c.cm * 300}$ m`);
      // pared
      c.paneles.forEach((o, i) => { const f = Math.floor(i / 3), j = i % 3, hay = f < c.k && j < c.k; T.ver(o, hay); if (hay) o.position.set(-3.3 + j * 1.14, 0.4 + f * 0.78, -1.2); });
      c.tarros.forEach((o, i) => T.ver(o, i < c.k * c.k));
      c.etqPar.texto(`ancho × ${c.k}, alto × ${c.k}: ${c.k * c.k} ${c.k * c.k === 1 ? 'tarro' : 'tarros'}`);
      // barra de porcentaje
      const L = 8 * c.pct / 100;
      T.ver(c.relleno, c.pct > 0); c.relleno.scale.x = Math.max(0.01, L); c.relleno.position.x = -4 + L / 2;
      if (c.modoB === 'total') {
        c.etqBar.texto(`grupo de ${c.total}: el 20 % son ${fmt(c.total * 0.2)}`);
        c.etqQuinto.texto('20 %');
      } else { c.etqBar.texto(`el ${c.pct} % de 60 es ${fmt(0.6 * c.pct)}`); c.etqQuinto.texto(''); }
      // precio que sube y baja
      const p1 = 100 * (1 + c.sube / 100), p2 = p1 * (1 - c.baja / 100);
      [100, p1, p2].forEach((p, i) => { c.colP[i].scale.y = p / 50; c.colP[i].position.y = p / 100; c.etqCol[i].texto(fmt(p)); c.etqCol[i].off = [0, p / 100 + 0.35, 0]; });
      c.etqPre.texto(`$100 \\cdot ${fmt(1 + c.sube / 100)} \\cdot ${fmt(1 - c.baja / 100)} = ${fmt(p2)}$`);
      // kilos
      c.bolsas.forEach((o, i) => T.ver(o, i < c.kilos));
      c.billetes.forEach((o, i) => T.ver(o, i < 3 * c.kilos));
      c.etqKil.texto(`${c.kilos} kg: ${3 * c.kilos} mil · $\\tfrac{${3 * c.kilos}}{${c.kilos}} = 3$`);
      // obreros
      c.cuadros.forEach((o, i) => o.position.set(-3.8 + (i % c.obreros) * 0.38, 0.1, -2.4 + Math.floor(i / c.obreros) * 0.38));
      c.figObr.forEach((g, i) => { T.ver(g, i < c.obreros); g.position.set(-3.8 + i * 0.38, 0, -2.95); });
      c.etqObr.texto(`${c.obreros} obreros: $24 \\div ${c.obreros} = ${fmt(24 / c.obreros)}$ días`);
      // prueba del doble
      T.ver(c.tiras[1], c.tela);
      c.etqTela.texto(c.tela ? '4 m: 20 mil' : '2 m: 10 mil');
      T.ver(c.grifos[1], c.grifo);
      c.etqGri.texto(c.grifo ? '2 grifos: 3 h' : '1 grifo: 6 h');
      // carretera
      if (c.via === 'carro') {
        const d = 60 * c.ht, x = -4 + d * 8 / 180;
        c.carA.position.set(x, 0, -0.6); T.ver(c.carB, false);
        c.huella.scale.x = Math.max(0.01, x + 4); c.huella.position.x = (x - 4) / 2;
        c.etqCa.texto(`${fmt(d)} km`);
        c.etqVia.texto(`$60 \\cdot ${fmt(c.ht)} = ${fmt(d)}$ km`);
      } else {
        const t = Math.min(c.ht, 3), dA = 50 * t, dB = 40 * t, k = 8 / 270;
        c.carA.position.set(-4 + dA * k, 0, -0.85); c.carB.position.set(4 - dB * k, 0, -0.35); T.ver(c.carB, true);
        c.huella.scale.x = Math.max(0.01, (270 - dA - dB) * k); c.huella.position.x = -4 + (dA + (270 - dB)) / 2 * k;
        c.etqCa.texto(`km ${fmt(dA)}`); c.etqCb.texto(`km ${fmt(270 - dB)}`);
        c.etqVia.texto(c.ht >= 3 ? 'se encuentran en el km 150' : `faltan $270 - 90 \\cdot ${fmt(c.ht)} = ${fmt(270 - 90 * c.ht)}$ km`);
      }
      // tanque
      const lleno = Math.min(30, 5 * c.h);
      c.agu.forEach((o, i) => { T.ver(o, i < lleno); T.color(o, i % 5 < 3 ? 'b' : 'c'); });
      c.etqTan.texto(5 * c.h > 30 ? 'se rebosa' : `$5 \\cdot ${c.h} = ${5 * c.h}$ de 30`);
    }
    c.pinta = pinta;
    const todos = ['jar', 'rep', 'map', 'par', 'bar', 'pre', 'kil', 'obr', 'dob', 'via_', 'tan'];
    c.muestra = cual => todos.forEach(k => T.ver(c[k], k === cual));
    c.riel = enRiel;
    // toques de la prueba del doble
    T.toca(c.rollo, () => { if (c.tela) return; c.tela = true; c.pinta(); T.dice('El doble de tela: el precio también se duplica.'); });
    T.toca(c.llave, () => { if (c.grifo) return; c.grifo = true; c.pinta(); T.dice('El doble de grifos: el tanque se llena en la mitad del tiempo.'); });
    pinta();
    return c;
  },
  actos: {
    'icf-ma-proporcion-1': {
      10: {
        invita: 'La jarra de la izquierda tiene 2 vasos de jugo por 3 de agua. Mueve los mandos para preparar en la otra jarra más limonada que sepa igual.',
        pon(T, c) {
          c.muestra('jar'); c.j = 0; c.a = 0; c.pinta(); T.camara([0, 6, 8.5], [0, 1.4, -0.4], 700);
          T.arrastra(c.rj1, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Vasos de jugo', texto: v => `${v} de jugo`, mapa: v => c.riel(v, 0, 9), al: v => { c.j = v; c.pinta(); } });
          T.arrastra(c.rj2, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Vasos de agua', texto: v => `${v} de agua`, mapa: v => c.riel(v, 0, 9), al: v => { c.a = v; c.pinta(); } });
        },
        meta: { cumple: c => c.j > 2 && c.j * 3 === c.a * 2, bien: 'Multiplicaste los dos por lo mismo: 4 : 6 o 6 : 9 sabe igual que 2 : 3. Sumarle uno a cada lado, 3 : 4, ya no sabría igual.', resuelve(c) { c.j = 4; c.a = 6; c.pinta(); } },
      },
      14: {
        invita: 'Se reparten 56 dulces en razón 3 a 5: tres partes para uno y cinco para el otro. Mueve el mando del tamaño de cada parte hasta repartir justo los 56.',
        pon(T, c) {
          c.muestra('rep'); c.parte = 1; c.pinta(); T.camara([0, 6, 8], [0, 1.2, -0.4], 700);
          T.arrastra(c.rr, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Dulces por parte', texto: v => `${v} por parte`, mapa: v => c.riel(v, 1, 10), al: v => { c.parte = v; c.pinta(); } });
        },
        meta: { cumple: c => c.parte === 7, bien: 'Son 8 partes iguales y cada una vale 7: 56 ÷ 8 = 7. Tres partes son 21 y cinco son 35; juntas, 56.', resuelve(c) { c.parte = 7; c.pinta(); } },
      },
      22: {
        invita: 'En este mapa cada centímetro vale 30 000 cm de verdad. Arrastra la punta de la regla desde la casa hasta el pueblo y lee cuántos metros hay de verdad.',
        pon(T, c) {
          c.muestra('map'); c.cm = 1; c.pinta(); T.camara([0, 7.5, 6.5], [-0.8, 0, 0], 700);
          T.arrastra(c.puntaR, { eje: 'x', de: 1, a: 8, paso: 1, valor: 1, nombre: 'Centímetros en el mapa', texto: v => `${v} cm`, mapa: v => -3.2 + v * 0.8, al: v => { c.cm = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cm === 4, bien: 'Son 4 cm en el mapa: 4 · 30 000 = 120 000 cm, o sea 1 200 m, 1.2 km. Del mapa a la realidad se multiplica.', resuelve(c) { c.cm = 4; c.pinta(); } },
      },
      26: {
        invita: 'Esta pared pequeña se pinta con un tarro. Mueve el mando para ampliarla al doble de ancho y al doble de alto, y cuenta los tarros que pide.',
        pon(T, c) {
          c.muestra('par'); c.k = 1; c.pinta(); T.camara([0, 5, 8.5], [-0.6, 1, -0.4], 700);
          T.arrastra(c.rpa, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Ampliación', texto: v => `× ${v}`, mapa: v => c.riel(v, 1, 3), al: v => { c.k = v; c.pinta(); } });
        },
        meta: { cumple: c => c.k === 2, bien: 'Al doble de ancho y de alto caben dos filas de dos paredes pequeñas: 4 tarros, no 2. La pintura cubre el área, que crece 2 · 2.', resuelve(c) { c.k = 2; c.pinta(); } },
      },
    },
    'icf-ma-proporcion-2': {
      4: {
        invita: 'La barra entera son 60, el 100 %, y cada décimo es un 10 %. Mueve el mando para pintar el 35 % de la barra y lee cuánto es.',
        pon(T, c) {
          c.muestra('bar'); c.modoB = 'pct'; c.pct = 0; c.pinta(); T.camara([0, 6, 7.5], [0, 0.4, -0.4], 700);
          T.arrastra(c.rba, { eje: 'x', de: 0, a: 100, paso: 5, valor: 0, nombre: 'Porcentaje', texto: v => `${v} %`, mapa: v => c.riel(v, 0, 100), al: v => { c.pct = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pct === 35, bien: 'El 10 % de 60 es 6, así que el 30 % es 18 y el 5 %, media parte, es 3. Juntos: el 35 % de 60 es 21.', resuelve(c) { c.pct = 35; c.pinta(); } },
      },
      14: {
        invita: 'Catorce personas son el 20 % de un grupo: la primera de cinco partes iguales. Mueve el mando del tamaño del grupo hasta que su 20 % sean justo 14.',
        pon(T, c) {
          c.muestra('bar'); c.modoB = 'total'; c.pct = 20; c.total = 20; c.pinta(); T.camara([0, 6, 7.5], [0, 0.4, -0.4], 700);
          T.arrastra(c.rba, { eje: 'x', de: 20, a: 100, paso: 5, valor: 20, nombre: 'Personas del grupo', texto: v => `${v} personas`, mapa: v => c.riel(v, 20, 100), al: v => { c.total = v; c.pinta(); } });
        },
        meta: { cumple: c => c.total === 70, bien: 'El 20 % es una de cinco partes iguales: si una vale 14, las cinco valen 70. También 14 ÷ 0.2 = 70.', resuelve(c) { c.total = 70; c.pinta(); } },
      },
      22: {
        invita: 'Este artículo vale 100. Mueve un mando para subirlo 20 % y el otro para bajarlo después 20 %. ¿Vuelve a valer 100?',
        pon(T, c) {
          c.muestra('pre'); c.sube = 0; c.baja = 0; c.pinta(); T.camara([0, 5, 8.5], [0, 1.4, -0.4], 700);
          T.arrastra(c.rp1, { eje: 'x', de: 0, a: 50, paso: 5, valor: 0, nombre: 'Sube', texto: v => `sube ${v} %`, mapa: v => c.riel(v, 0, 50), al: v => { c.sube = v; c.pinta(); } });
          T.arrastra(c.rp2, { eje: 'x', de: 0, a: 50, paso: 5, valor: 0, nombre: 'Después baja', texto: v => `baja ${v} %`, mapa: v => c.riel(v, 0, 50), al: v => { c.baja = v; c.pinta(); } });
        },
        meta: { cumple: c => c.sube === 20 && c.baja === 20, bien: 'Queda en 96: 100 · 1.2 = 120 y 120 · 0.8 = 96. El segundo 20 % se saca de 120, no de 100. Los cambios se multiplican.', resuelve(c) { c.sube = 20; c.baja = 20; c.pinta(); } },
      },
    },
    'icf-ma-proporcion-3': {
      6: {
        invita: 'Dos kilos cuestan 6 mil. Mueve el mando de los kilos y busca cuántos kilos cuestan 15 mil. Mira qué pasa con el precio de un kilo.',
        pon(T, c) {
          c.muestra('kil'); c.kilos = 2; c.pinta(); T.camara([0, 6, 7.5], [-0.8, 0.5, -0.6], 700);
          T.arrastra(c.rk, { eje: 'x', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Kilos', texto: v => `${v} kg`, mapa: v => c.riel(v, 1, 6), al: v => { c.kilos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.kilos === 5, bien: 'Cinco kilos: cada kilo vale 3 mil y 5 · 3 = 15. El precio entre los kilos siempre da 3: es una proporción directa.', resuelve(c) { c.kilos = 5; c.pinta(); } },
      },
      12: {
        invita: 'Cuatro obreros tardan 6 días: son 24 cuadros de trabajo. Mueve el mando de los obreros y busca con cuántos el trabajo se hace en 3 días.',
        pon(T, c) {
          c.muestra('obr'); c.obreros = 4; c.pinta(); T.camara([0, 8, 6], [-1, 0, -0.8], 700);
          T.arrastra(c.ro, { eje: 'x', de: 2, a: 12, paso: 1, valor: 4, nombre: 'Obreros', texto: v => `${v} obreros`, mapa: v => c.riel(v, 2, 12), al: v => { c.obreros = v; c.pinta(); } });
        },
        meta: { cumple: c => c.obreros === 8, bien: 'Con 8 obreros: 24 ÷ 8 = 3 días. El doble de obreros, la mitad de días; el área de 24 no cambia. Es inversa.', resuelve(c) { c.obreros = 8; c.pinta(); } },
      },
      20: {
        invita: 'Toca el rollo de tela para pedir el doble de metros y toca la llave para abrir el doble de grifos. Mira qué le pasa a la otra cantidad en cada caso.',
        pon(T, c) { c.muestra('dob'); c.tela = false; c.grifo = false; c.pinta(); T.camara([0, 6, 8], [0, 0.8, -0.3], 700); },
        meta: { cumple: c => c.tela && c.grifo, bien: 'El doble de tela cuesta el doble: directa. El doble de grifos llena en la mitad del tiempo: inversa. Esa es la prueba del doble.', resuelve(c) { c.tela = true; c.grifo = true; c.pinta(); } },
      },
    },
    'icf-ma-proporcion-4': {
      10: {
        invita: 'Un carro va a 60 km por hora. Mueve el mando del tiempo hasta que haya recorrido 90 km. ¿Cuánto tiempo pasó?',
        pon(T, c) {
          c.muestra('via_'); c.via = 'carro'; c.ht = 0; c.pinta(); T.camara([0, 6, 7.5], [0, 0.3, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 3, paso: 0.5, valor: 0, nombre: 'Tiempo', texto: v => `${v} h`, mapa: v => c.riel(v, 0, 3), al: v => { c.ht = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ht === 1.5, bien: 'Hora y media: 60 · 1.5 = 90. Media hora es 0.5 de hora, no 0.30. El tiempo es la distancia entre la velocidad: 90 ÷ 60.', resuelve(c) { c.ht = 1.5; c.pinta(); } },
      },
      18: {
        invita: 'Dos buses salen al tiempo de las puntas de una vía de 270 km, uno a 50 y otro a 40 km por hora. Mueve el mando de las horas hasta que se encuentren.',
        pon(T, c) {
          c.muestra('via_'); c.via = 'buses'; c.ht = 0; c.pinta(); T.camara([0, 6, 7.5], [0, 0.3, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 4, paso: 0.5, valor: 0, nombre: 'Horas', texto: v => `${v} h`, mapa: v => c.riel(v, 0, 4), al: v => { c.ht = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ht === 3, bien: 'A las 3 horas: cada hora se acercan 50 + 40 = 90 km, y 270 ÷ 90 = 3. Los dos quedan en el km 150.', resuelve(c) { c.ht = 3; c.pinta(); } },
      },
      26: {
        invita: 'La llave A sola llena el tanque en 10 horas y la B, en 15. Ábrelas juntas: mueve el mando de las horas hasta que el tanque de 30 cuadritos quede justo lleno.',
        pon(T, c) {
          c.muestra('tan'); c.h = 0; c.pinta(); T.camara([0, 5, 8.5], [0, 1.6, -0.6], 700);
          T.arrastra(c.rt, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Horas', texto: v => `${v} h`, mapa: v => c.riel(v, 0, 8), al: v => { c.h = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h === 6, bien: 'Cada hora A llena 3 cuadritos y B, 2: juntas 5. 30 ÷ 5 = 6 horas, menos que la más rápida sola. Se suman las partes de una hora, no las horas.', resuelve(c) { c.h = 6; c.pinta(); } },
      },
    },
  },
};
