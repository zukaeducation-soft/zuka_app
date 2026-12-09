// Maqueta 3D del mundo «Ciencia, Tecnología y Sociedad» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// armados una vez y mostrados de a uno (c.muestra): una bacteria y un virus frente a un antibiótico, una colonia con unas pocas
// resistentes, un barrio que se vacuna, un contador de kWh, la Tierra con su capa de gases, un ensayo con placebo, un pueblo
// donde se escoge una muestra y el sol que mueve a la vez los helados y las quemaduras.
TRES.escenas['icf-cn-cts'] = {
  titulo: 'Ciencia y sociedad en 3D: arrastra para girar, toca y mueve los mandos para comparar',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, anti: false, dosis: false, dias: 0, vac: 0, plancha: false, horas: 0, gases: 0, dado: new Set(), muestras: new Set(), sol: 0, probo: false };
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const bacteria = (dentro, en, esc = 1, col = 'c') => { const g = T.grupo({ dentro, en, esc }); T.cilindro({ r: 0.25, h: 0.7, c: col, rot: [0, 0, Math.PI / 2], dentro: g }); T.esfera({ r: 0.25, c: col, en: [-0.35, 0, 0], dentro: g }); T.esfera({ r: 0.25, c: col, en: [0.35, 0, 0], dentro: g }); return g; };
    const persona = (dentro, en, esc = 1, col = 'n1') => { const p = T.grupo({ dentro, en, esc }); T.cilindro({ r: 0.2, r2: 0.26, h: 0.6, c: col, en: [0, 0.3, 0], dentro: p }); T.esfera({ r: 0.18, c: col, en: [0, 0.78, 0], dentro: p }); return p; };
    const pastilla = (dentro, en) => { const g = T.grupo({ dentro, en }); T.cilindro({ r: 0.2, h: 0.35, c: 'blanco', rot: [0, 0, Math.PI / 2], en: [-0.17, 0, 0], dentro: g }); T.cilindro({ r: 0.2, h: 0.35, c: 'a', rot: [0, 0, Math.PI / 2], en: [0.17, 0, 0], dentro: g }); return g; };

    // --- bacteria y virus: la bacteria vive sola; el virus, dentro de una célula ---
    const mic = c.g.mic = T.grupo(); base(mic);
    c.bac = bacteria(mic, [-2.5, 1.2, 0], 2.2);
    c.bac.userData.etq = T.etiqueta('bacteria', { obj: c.bac, off: [0, 1.2, 0] });
    const cel = T.esfera({ r: 1.5, c: 'b', opac: 0.25, en: [2.5, 1.6, 0], dentro: mic, etq: 'célula del cuerpo', etqOff: [0, 1.9, 0] });
    c.virus = T.grupo({ dentro: mic, en: [2.6, 1.6, 0.3] });
    T.esfera({ r: 0.3, c: 'a', dentro: c.virus });
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; T.cono({ r: 0.07, h: 0.2, c: 'a', en: [Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0], rot: [0, 0, a - Math.PI / 2], dentro: c.virus }); }
    c.virus.userData.etq = T.etiqueta('virus', { obj: c.virus, off: [0, 0.7, 0] });
    c.pill = pastilla(mic, [0, 0.4, 2]);
    c.pill.userData.etq = T.etiqueta('antibiótico', { obj: c.pill, off: [0, 0.6, 0] });
    T.toca(c.pill, () => {
      if (c.anti) return; c.anti = true;
      T.anima(c.pill, { en: [-1.2, 1.2, 0.6] }, 800).then(() => { pinta(); T.dice('A la bacteria la detiene. Al virus, dentro de la célula, no le hace nada.'); });
    });
    void cel;

    // --- colonia: treinta bacterias, tres resistentes ---
    const col = c.g.col = T.grupo(); base(col);
    T.cilindro({ r: 2.8, h: 0.15, c: 'blanco', opac: 0.35, en: [-0.8, 0.08, 0], dentro: col });   // caja de cultivo
    c.colonia = []; for (let k = 0; k < 30; k++) { const a = az(k) * 6.283, r = 0.4 + az(k + 50) * 2.1; c.colonia.push(bacteria(col, [-0.8 + Math.cos(a) * r, 0.3, Math.sin(a) * r * 0.85], 0.7, 'c')); c.colonia[k].rotation.y = az(k + 90) * 3; }
    c.RES = [2, 11, 23];   // las tres que ya aguantaban el remedio
    c.pill2 = pastilla(col, [3.6, 0.4, 1.6]);
    c.pill2.userData.etq = T.etiqueta('antibiótico', { obj: c.pill2, off: [0, 0.6, 0] });
    T.toca(c.pill2, () => { if (c.dosis) return; c.dosis = true; pinta(); T.dice('Murieron casi todas. ¿Quiénes quedaron?'); });
    c.lecCol = T.etiqueta('', { obj: col, off: [-0.8, 2.6, 0], cls: 'grande' });

    // --- barrio de 49 personas; el enfermo está en el centro ---
    const bar = c.g.bar = T.grupo(); base(bar);
    const azv = k => az(k + 1250);
    c.orden = [...Array(49).keys()].filter(i => i !== 24).sort((a, b) => azv(a) - azv(b));
    c.gente = []; for (let i = 0; i < 49; i++) c.gente.push(persona(bar, [-3 + (i % 7), 0, -2.6 + Math.floor(i / 7) * 0.85], 0.8));
    c.lecBar = T.etiqueta('', { obj: bar, off: [0, 2.4, -2.4], cls: 'grande' });

    // --- contador de energía: un aparato que se cambia al tocarlo y su contador ---
    const kw = c.g.kw = T.grupo(); base(kw);
    T.caja({ t: [3, 0.2, 2], c: 'n1', en: [-1.8, 0.9, 0], dentro: kw }); [[-3, -0.8], [-3, 0.8], [-0.6, -0.8], [-0.6, 0.8]].forEach(([x, z]) => T.cilindro({ r: 0.06, h: 0.8, c: 'gris', en: [x, 0.4, z], dentro: kw }));
    c.foco = T.grupo({ dentro: kw, en: [-1.8, 1, 0] });
    T.cilindro({ r: 0.15, h: 0.3, c: 'gris', en: [0, 0.15, 0], dentro: c.foco }); T.esfera({ r: 0.35, c: 'oro', brillo: true, en: [0, 0.6, 0], dentro: c.foco });
    c.plancha3 = T.grupo({ dentro: kw, en: [-1.8, 1, 0] });
    T.caja({ t: [1.3, 0.3, 0.7], c: 'b', en: [0, 0.15, 0], dentro: c.plancha3, redondo: 0.4 }); T.caja({ t: [0.8, 0.15, 0.2], c: 'n1', en: [0, 0.55, 0], dentro: c.plancha3 });
    const aparato = T.caja({ t: [1.8, 1.4, 1.2], c: 'blanco', opac: 0.02, en: [-1.8, 1.6, 0], dentro: kw, sombra: false });
    T.toca(aparato, () => { c.plancha = !c.plancha; pinta(); T.dice(c.plancha ? 'Plancha: 1 000 W, es decir, 1 kW.' : 'Bombillo LED: 10 W, es decir, 0.01 kW.'); });
    c.contador = T.caja({ t: [1.6, 1, 0.4], c: 'n', en: [2.4, 1.6, -1], dentro: kw, redondo: 0.1 });
    c.barraK = T.caja({ t: [0.6, 1, 0.6], c: 'oro', en: [2.4, 0.5, 0.8], dentro: kw });
    c.lecK = T.etiqueta('', { obj: c.contador, off: [0, 1, 0], cls: 'grande' });
    c.lecAp = T.etiqueta('', { obj: c.foco, off: [0, 1.4, 0] });

    // --- la Tierra con su capa de gases; la luz entra y el calor intenta salir ---
    const inv = c.g.inv = T.grupo(); base(inv);
    c.tierra = T.esfera({ r: 1.4, c: 'b', en: [0, 1.8, 0], dentro: inv });
    [[0.5, 0.3, 1], [-0.6, -0.4, 1.1], [0.2, 0.9, 0.9]].forEach(p => T.esfera({ r: 0.45, c: 'c', esc: [1.3, 0.8, 0.5], en: [p[0], 1.8 + p[1], p[2] * 0.95], dentro: inv }));
    c.capa = T.esfera({ r: 2, c: 'b1', opac: 0.1, en: [0, 1.8, 0], dentro: inv });
    T.esfera({ r: 0.7, c: 'oro', brillo: true, en: [-4.4, 3.6, -1], dentro: inv });
    T.flecha([-3.8, 3.3, -0.8], [-1.3, 2.3, -0.2], { c: 'oro', r: 0.06, dentro: inv });
    c.calor = []; c.lecI = T.etiqueta('', { obj: c.tierra, off: [0, 2.6, 0], cls: 'grande' });

    // --- ensayo con placebo: dos grupos de veinte (cada figura son cinco personas) ---
    const ens = c.g.ens = T.grupo(); base(ens);
    c.grupos = [-2.6, 2.6].map((x0, gi) => {
      const fs = []; for (let k = 0; k < 20; k++) fs.push(persona(ens, [x0 - 1.6 + (k % 5) * 0.8, 0, -1.6 + Math.floor(k / 5) * 0.8], 0.8));
      const frasco = T.cilindro({ r: 0.3, h: 0.7, c: gi ? 'gris' : 'a', en: [x0, 0.35, 1.9], dentro: ens });
      const e = T.etiqueta(gi ? 'placebo' : 'remedio', { obj: frasco, off: [0, 0.8, 0] });
      T.toca(frasco, () => { c.dado.add(gi); pinta(); T.dice(gi ? 'Pastilla sin medicina: también mejoran algunos.' : 'Con el remedio mejoran muchos.'); });
      return { fs, frasco, e, mejoran: gi ? 9 : 14 };
    });
    c.lecEns = T.etiqueta('', { obj: ens, off: [0, 2.8, -1], cls: 'grande' });

    // --- un pueblo de 100: 40 hacen ejercicio; el gimnasio está en una esquina ---
    const pue = c.g.pue = T.grupo(); base(pue);
    const celdas = []; for (let i = 0; i < 100; i++) celdas.push([-4 + (i % 10) * 0.72, -2.3 + Math.floor(i / 10) * 0.5]);
    const gym = [3.6, -2.1];
    const cerca = [...celdas.keys()].sort((a, b) => Math.hypot(celdas[a][0] - gym[0], celdas[a][1] - gym[1]) - Math.hypot(celdas[b][0] - gym[0], celdas[b][1] - gym[1]));
    c.cerca10 = cerca.slice(0, 10);
    const ej = new Set(c.cerca10.slice(0, 8)); const resto = cerca.slice(10).sort((a, b) => az(a + 400) - az(b + 400));
    resto.slice(0, 32).forEach(i => ej.add(i));
    c.ejercicio = ej;
    const ejL = [...ej].sort((a, b) => az(a + 700) - az(b + 700)), noL = [...celdas.keys()].filter(i => !ej.has(i)).sort((a, b) => az(a + 900) - az(b + 900));
    c.azar50 = [...ejL.slice(0, 20), ...noL.slice(0, 30)];
    c.vecinos = celdas.map(([x, z], i) => T.cilindro({ r: 0.14, r2: 0.18, h: 0.7, c: ej.has(i) ? 'c' : 'n1', en: [x, 0.35, z + 0.2], dentro: pue }));   // una pieza por persona: son cien
    c.gimnasio = T.caja({ t: [1.2, 1.1, 0.9], c: 'a', en: [4.6, 0.55, -2.1], dentro: pue, etq: 'gimnasio', etqOff: [0, 1, 0] });
    c.urna = T.cilindro({ r: 0.4, r2: 0.3, h: 0.7, c: 'b', en: [4.6, 0.35, 1.6], dentro: pue, etq: 'al azar', etqOff: [0, 0.9, 0] });
    T.toca(c.gimnasio, () => { c.muestras.add('gym'); c.cual = 'gym'; pinta(); });
    T.toca(c.urna, () => { c.muestras.add('azar'); c.cual = 'azar'; pinta(); });
    c.lecPue = T.etiqueta('', { obj: pue, off: [0, 2.2, -1.5], cls: 'grande' });

    // --- el sol, un carrito de helados y la playa: dos barras que suben juntas ---
    const cor = c.g.cor = T.grupo(); base(cor);
    c.sol3 = T.esfera({ r: 0.6, c: 'oro', brillo: true, en: [-4, 1, -1.8], dentro: cor });
    c.carrito = T.grupo({ dentro: cor, en: [-1.8, 0, 1] });
    T.caja({ t: [1.2, 0.8, 0.7], c: 'blanco', en: [0, 0.7, 0], dentro: c.carrito }); [-0.4, 0.4].forEach(x => T.cilindro({ r: 0.2, h: 0.1, c: 'n1', en: [x, 0.2, 0.36], rot: [Math.PI / 2, 0, 0], dentro: c.carrito }));
    T.cono({ r: 0.18, h: 0.5, c: 'oro', en: [0, 1.35, 0], rot: [Math.PI, 0, 0], dentro: c.carrito }); T.esfera({ r: 0.2, c: 'c1', en: [0, 1.65, 0], dentro: c.carrito });
    T.toca(c.carrito, () => { c.probo = true; c.promo = !c.promo; pinta(); T.dice(c.promo ? 'Promoción: se venden más helados. ¿Cambiaron las quemaduras?' : 'Sin promoción.'); });
    c.barH = T.caja({ t: [0.8, 1, 0.8], c: 'b', en: [1.6, 0.5, -0.5], dentro: cor, etq: 'helados', etqOff: [0, -0.3, 0.8] });
    c.barQ = T.caja({ t: [0.8, 1, 0.8], c: 'a', en: [3.4, 0.5, -0.5], dentro: cor, etq: 'quemaduras', etqOff: [0, -0.3, 0.8] });
    c.lecCor = T.etiqueta('', { obj: cor, off: [1, 3.6, 0], cls: 'grande' });

    function pinta() {
      // bacteria y virus
      T.color(c.bac, c.anti ? 'gris' : 'c'); c.bac.scale.setScalar(c.anti ? 1.6 : 2.2);
      // colonia: tras la dosis solo quedan las resistentes; con los días crecen y llenan la caja
      const vivas = [3, 9, 18, 30][c.dias];
      c.colonia.forEach((b, k) => {
        if (!c.dosis) { T.ver(b, true); T.color(b, c.RES.includes(k) ? 'a' : 'c'); return; }
        const orden = [...c.RES, ...[...Array(30).keys()].filter(i => !c.RES.includes(i))].indexOf(k);
        T.ver(b, orden < vivas); T.color(b, 'a');
      });
      c.lecCol.texto(c.dosis ? `día ${c.dias} · ${vivas} bacterias, todas resistentes` : '30 bacterias · 3 resistentes');
      // barrio: contagio de vecino a vecino (también en diagonal) solo entre los no vacunados
      const vac = new Set(c.orden.slice(0, Math.round(48 * c.vac / 100))), sick = new Set([24]), q = [24];
      while (q.length) { const i = q.shift(), x = i % 7, y = Math.floor(i / 7); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const X = x + dx, Y = y + dy, j = Y * 7 + X; if (X < 0 || Y < 0 || X > 6 || Y > 6 || vac.has(j) || sick.has(j)) continue; sick.add(j); q.push(j); } }
      c.enfermos = sick.size;
      c.gente.forEach((p, i) => T.color(p, sick.has(i) ? 'bad' : vac.has(i) ? 'c' : 'n1'));
      c.lecBar.texto(`vacunados ${c.vac} % · enfermos ${sick.size} de 49 · sin vacuna y sanos ${49 - vac.size - sick.size}`);
      // contador de energía
      const kW = c.plancha ? 1 : 0.01, kwh = +(kW * c.horas).toFixed(2);
      T.ver(c.foco, !c.plancha); T.ver(c.plancha3, c.plancha);
      c.lecAp.texto(c.plancha ? 'plancha · 1 kW' : 'bombillo LED · 0.01 kW');
      c.barraK.scale.y = 0.05 + kwh * 0.9; c.barraK.position.y = c.barraK.scale.y / 2;
      c.lecK.texto(`${c.horas} h · ${kwh} kWh`);
      // efecto invernadero
      const TEMP = [-18, 15, 16, 17, 18];
      c.capa.traverse(x => { if (x.material) x.material.opacity = 0.08 + c.gases * 0.14; });
      T.color(c.tierra, c.gases ? 'b' : 'blanco');
      c.calor.forEach(f => T.quita(f)); c.calor = [];
      c.calor.push(T.flecha([0.9, 2.9, 0.3], [2.6, 3.9, 0.6], { c: 'oro', r: 0.05, dentro: c.g.inv }));
      if (c.gases) c.calor.push(T.flecha([2.1, 3.3, 0.5], [1.1, 2.6, 0.3], { c: 'oro', r: 0.04 + c.gases * 0.01, dentro: c.g.inv }));
      c.lecI.texto(`gases ${['ninguno', 'natural', 'más', 'mucho más', 'muchísimo'][c.gases]} · ${TEMP[c.gases]} °C`);
      // ensayo
      c.grupos.forEach((g, gi) => g.fs.forEach((f, k) => T.color(f, c.dado.has(gi) && k < g.mejoran ? 'ok' : 'n1')));
      c.lecEns.texto(`mejoraron · remedio: ${c.dado.has(0) ? '70 %' : '?'} · placebo: ${c.dado.has(1) ? '45 %' : '?'}`);
      // muestra
      const sel = c.cual === 'gym' ? c.cerca10 : c.cual === 'azar' ? c.azar50 : [];
      c.vecinos.forEach((p, i) => p.scale.setScalar(sel.includes(i) ? 1.5 : 1));
      const si = sel.filter(i => c.ejercicio.has(i)).length;
      c.lecPue.texto(sel.length ? `${c.cual === 'gym' ? 'a la salida del gimnasio' : 'al azar'}: ${si} de ${sel.length} hacen ejercicio (${Math.round(100 * si / sel.length)} %)` : 'pueblo de 100 · ¿cuántos hacen ejercicio?');
      // helados y quemaduras: el sol sube las dos; la promoción solo los helados
      const h = 0.4 + c.sol * 0.8 + (c.promo ? 0.9 : 0), qu = 0.3 + c.sol * 0.8;
      c.sol3.position.y = 1 + c.sol * 0.9; T.brillo(c.sol3, true, 'oro');
      c.barH.scale.y = h; c.barH.position.y = h / 2; c.barQ.scale.y = qu; c.barQ.position.y = qu / 2;
      c.lecCor.texto(['nublado', 'algo de sol', 'soleado', 'muy soleado'][c.sol] + (c.promo ? ' · con promoción' : ''));
    }
    c.pinta = pinta;
    const etqs = { col: [c.lecCol], bar: [c.lecBar], kw: [c.lecK, c.lecAp], inv: [c.lecI], ens: [c.lecEns], pue: [c.lecPue], cor: [c.lecCor] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-cts-1': {
      0: {
        invita: 'A la izquierda, una bacteria; a la derecha, un virus metido en una célula. Toca la pastilla de antibiótico y mira a cuál de los dos le hace algo.',
        pon(T, c) { c.muestra('mic'); c.anti = false; c.pill.position.set(0, 0.4, 2); c.pinta(); T.camara([0, 5, 8.5], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.anti, bien: 'El antibiótico ataca bacterias, que son células que viven solas. Contra el virus, que se copia dentro de nuestras células, no sirve.', resuelve(c) { c.anti = true; c.pinta(); } },
      },
      7: {
        invita: 'Tres de estas treinta bacterias ya aguantan el remedio. Toca la pastilla para tratar la colonia y después avanza los días. ¿Quiénes la llenan?',
        pon(T, c) {
          c.muestra('col'); c.dosis = false; c.dias = 0; c.pinta(); T.camara([0, 6.5, 7.5], [-0.5, 0.4, 0], 700);
          const m = T.esfera({ r: 0.22, c: 'blanco', en: [-3, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Días', texto: v => `${v}`, mapa: v => -3 + v * 1.2, al: v => { c.dias = v; c.pinta(); } });
        },
        meta: { cumple: c => c.dosis && c.dias === 3, bien: 'El remedio mató a las sensibles y dejó el campo libre a las que ya resistían. No creó la resistencia: escogió quién quedaba, como la selección natural.', resuelve(c) { c.dosis = true; c.dias = 3; c.pinta(); } },
      },
      15: {
        invita: 'En el centro del barrio hay un enfermo. Mueve el mando de los vacunados y mira hasta dónde llega el contagio. ¿Desde cuánto se frena?',
        pon(T, c) {
          c.muestra('bar'); c.vac = 0; c.pinta(); T.camara([0, 7.5, 6.5], [0, 0.4, -0.4], 700);
          const m = T.esfera({ r: 0.22, c: 'c', en: [-3, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 100, paso: 25, valor: 0, nombre: 'Vacunados', texto: v => `${v} %`, mapa: v => -3 + v * 0.05, al: v => { c.vac = v; c.pinta(); } });
        },
        meta: { cumple: c => c.vac >= 75, bien: 'Con el 75 % vacunado, el virus no encuentra a quién pasar y se queda en el primer enfermo. Hasta los que no tienen vacuna quedan protegidos.', resuelve(c) { c.vac = 75; c.pinta(); } },
      },
    },
    'icf-cn-cts-2': {
      7: {
        invita: 'Toca el aparato de la mesa para cambiar entre un bombillo LED y una plancha, y mueve las horas. Haz que el contador marque 3 kWh.',
        pon(T, c) {
          c.muestra('kw'); c.plancha = false; c.horas = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, 0], 700);
          const m = T.esfera({ r: 0.22, c: 'oro', en: [-3.5, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Horas encendido', texto: v => `${v} h`, mapa: v => -3.5 + v * 0.8, al: v => { c.horas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.plancha && c.horas === 3, bien: 'La plancha usa 1 kW: en 3 horas, 1 × 3 = 3 kWh. El bombillo de 0.01 kW necesitaría 300 horas para gastar lo mismo.', resuelve(c) { c.plancha = true; c.horas = 3; c.pinta(); } },
      },
      11: {
        invita: 'Esta Tierra no tiene gases que guarden calor. Mueve el mando de los gases y busca la temperatura que tiene hoy el planeta, unos 15 °C.',
        pon(T, c) {
          c.muestra('inv'); c.gases = 0; c.pinta(); T.camara([0, 4.5, 8.5], [0, 2, 0], 700);
          const m = T.esfera({ r: 0.22, c: 'b1', en: [-2, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Gases de invernadero', texto: v => ['ninguno', 'natural', 'más', 'mucho más', 'muchísimo'][v], mapa: v => -2 + v, al: v => { c.gases = v; c.pinta(); } });
        },
        meta: { cumple: c => c.gases === 1, bien: 'Sin esos gases el planeta estaría helado, a −18 °C. Con su cantidad natural guarda parte del calor y queda a unos 15 °C; si aumentan al quemar y talar, se calienta más.', resuelve(c) { c.gases = 1; c.pinta(); } },
      },
    },
    'icf-cn-cts-3': {
      7: {
        invita: 'Dos grupos de enfermos: uno toma el remedio y el otro una pastilla sin medicina. Toca los dos frascos y compara cuántos mejoran en cada grupo.',
        pon(T, c) { c.muestra('ens'); c.dado.clear(); c.pinta(); T.camara([0, 6, 8], [0, 0.6, 0], 700); },
        meta: { cumple: c => c.dado.size === 2, bien: 'Con el remedio mejoró el 70 %, pero con el placebo también el 45 %. El efecto real del remedio es la diferencia: 70 − 45 = 25 puntos.', resuelve(c) { c.dado.add(0); c.dado.add(1); c.pinta(); } },
      },
      11: {
        invita: 'En este pueblo de 100, los turquesa hacen ejercicio. Toca el gimnasio para preguntar a la salida y luego toca la urna para escoger al azar. Compara.',
        pon(T, c) { c.muestra('pue'); c.muestras.clear(); c.cual = ''; c.pinta(); T.camara([0.5, 7.5, 6.5], [0.5, 0.2, -0.4], 700); },
        meta: { cumple: c => c.muestras.size === 2, bien: 'A la salida del gimnasio sale 80 %: una muestra sesgada. Con 50 al azar sale 40 %, el valor real del pueblo.', resuelve(c) { c.muestras.add('gym'); c.muestras.add('azar'); c.cual = 'azar'; c.pinta(); } },
      },
      15: {
        invita: 'Los días que se venden más helados hay más quemaduras de sol. Toca el carrito para vender más helado y luego sube el sol con el mando. ¿Qué mueve a las dos?',
        pon(T, c) {
          c.muestra('cor'); c.sol = 0; c.promo = false; c.probo = false; c.pinta(); T.camara([0, 5, 8.5], [0, 1.2, 0], 700);
          T.arrastra(c.sol3, { eje: 'y', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Sol', texto: v => ['nublado', 'algo', 'soleado', 'mucho'][v], mapa: v => 1 + v * 0.9, al: v => { c.sol = v; c.pinta(); } });
        },
        meta: { cumple: c => c.probo && c.sol === 3, bien: 'Vender más helado no cambia las quemaduras; el sol sube las dos. Ir juntos no es causar: hay una causa común.', resuelve(c) { c.probo = true; c.sol = 3; c.pinta(); } },
      },
    },
  },
};
