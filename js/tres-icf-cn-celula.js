// Maqueta 3D del mundo «La Célula» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes sobre la mesa,
// armados una vez y mostrados de a uno (c.muestra): una célula grande con sus partes, tres clases de célula, una célula en un
// tanque de agua con sal (ósmosis y pared), los niveles del cuerpo, el termostato del cuerpo, la glucosa y la insulina, la
// escalera del ADN y el ribosoma que lee de tres en tres.
TRES.escenas['icf-cn-celula'] = {
  titulo: 'La célula en 3D: arrastra para girar, toca sus partes y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.6, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, tocadas: new Set(), elegida: '', out: 5, pared: false, vioSin: false, nivel: 0, sudor: 0, glu: 90, comio: false, abajo: [], pos: 0 };
    // azar fijo: siempre las mismas posiciones
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- una célula vegetal grande: pared, membrana, citoplasma y núcleo (se tocan) ---
    const una = c.g.una = T.grupo(); base(una);
    const pared = T.caja({ t: [4.6, 3.4, 3.6], c: 'd', en: [0, 1.75, 0], opac: 0.22, dentro: una, redondo: 0.18 });
    const memb = T.caja({ t: [4.2, 3.0, 3.2], c: 'b', en: [0, 1.75, 0], opac: 0.3, dentro: una, redondo: 0.3 });
    const nucleo = T.esfera({ r: 0.75, c: 'a', en: [0.9, 1.9, 0.2], dentro: una });
    T.esfera({ r: 0.28, c: 'a3', en: [1.1, 2.1, 0.5], dentro: una });   // nucléolo
    const partes = [
      [pared, 'pared', 'Pared: una caja dura por fuera que le da firmeza. La tienen las plantas.'],
      [memb, 'membrana', 'Membrana: la bolsa fina que escoge qué entra y qué sale.'],
      [nucleo, 'núcleo', 'Núcleo: guarda las instrucciones de la célula.'],
    ];
    partes.forEach(([o, n, txt]) => T.toca(o, () => { c.tocadas.add(n); T.brillo(o, true); T.dice(txt); }));

    // --- tres clases de célula, una al lado de la otra ---
    const tres = c.g.tres = T.grupo(); base(tres);
    const bac = T.grupo({ dentro: tres, en: [-3.4, 0.8, 0] });
    T.cilindro({ r: 0.45, h: 1.4, c: 'c', rot: [0, 0, Math.PI / 2], dentro: bac });
    T.esfera({ r: 0.45, c: 'c', en: [-0.7, 0, 0], dentro: bac }); T.esfera({ r: 0.45, c: 'c', en: [0.7, 0, 0], dentro: bac });
    T.tubo([[-0.6, 0.1, 0.46], [-0.2, -0.15, 0.5], [0.2, 0.15, 0.5], [0.6, -0.1, 0.46]], { r: 0.05, c: 'a3', dentro: bac });   // ADN suelto
    const ani = T.grupo({ dentro: tres, en: [0, 1.3, 0] });
    T.esfera({ r: 1.1, c: 'b', opac: 0.35, dentro: ani }); T.esfera({ r: 0.4, c: 'a', en: [0.25, 0.1, 0.2], dentro: ani });
    const veg = T.grupo({ dentro: tres, en: [3.4, 1.3, 0] });
    T.caja({ t: [2, 2, 2], c: 'd', opac: 0.3, dentro: veg, redondo: 0.12 }); T.caja({ t: [1.7, 1.7, 1.7], c: 'b', opac: 0.3, dentro: veg, redondo: 0.25 });
    T.esfera({ r: 0.4, c: 'a', en: [0.3, 0.2, 0.2], dentro: veg });
    [[bac, 'bacteria'], [ani, 'animal'], [veg, 'vegetal']].forEach(([g, n]) => T.toca(g, () => {
      c.elegida = n;
      T.dice(n === 'bacteria' ? 'Esta guarda su ADN suelto en el relleno: no tiene núcleo.' : `Esta tiene núcleo${n === 'vegetal' ? ' y además pared' : ''}: busca otra.`);
    }));

    // --- ósmosis: una célula dentro de un tanque con sal; la sal de afuera se cambia con un mando ---
    const osmo = c.g.osmo = T.grupo(); base(osmo);
    T.caja({ t: [8, 3.4, 4.4], c: 'b', en: [0, 1.75, 0], opac: 0.12, dentro: osmo, redondo: 0.05 });
    const celO = c.celO = T.grupo({ dentro: osmo, en: [0, 1.7, 0] });
    c.cuerpo = T.esfera({ r: 1.1, c: 'c', opac: 0.45, dentro: celO });
    for (let k = 0; k < 15; k++) T.esfera({ r: 0.07, c: 'blanco', en: [(az(k) - 0.5) * 1.3, (az(k + 40) - 0.5) * 1.3, (az(k + 80) - 0.5) * 1.3], dentro: celO, sombra: false });
    c.marco = T.caja({ t: [2.6, 2.6, 2.6], c: 'd', en: [0, 1.7, 0], opac: 0.25, dentro: osmo, redondo: 0.1 });
    T.toca(c.marco, () => { c.pared = !c.pared; pinta(); T.dice(c.pared ? 'Con pared: la célula se llena hasta donde la pared la deja.' : 'Sin pared: solo la membrana la envuelve.'); });
    // sal de afuera: tres puntos por unidad; los que sobran se esconden bajo la mesa
    T.particulas(30, { r: 0.08, c: 'blanco', dentro: osmo, mueve: (q, t, k) => {
      if (k >= c.out * 3) return q.set(0, -50, 0);
      const lado = k % 2 ? 1 : -1;
      q.set(lado * (1.9 + az(k) * 1.8), 0.5 + az(k + 7) * 2.6 + Math.sin(t + k) * 0.08, (az(k + 13) - 0.5) * 3.6);
    } });
    c.lecO = T.etiqueta('', { obj: c.marco, off: [0, 2.2, 0], cls: 'grande' });
    // mando de la sal de afuera: un salero que corre por el borde derecho del tanque (lo pone cada acto)
    c.salero = (T, v0) => {
      const sal = T.cilindro({ r: 0.28, h: 0.6, c: 'blanco', en: [4.6, 0.4, 0] });
      T.arrastra(sal, { eje: 'z', de: 0, a: 10, paso: 1, valor: v0, nombre: 'Sal de afuera', texto: v => `${v}`, mapa: v => -2 + v * 0.4, al: v => { c.out = v; c.pinta(); } });
    };
    c.agua = [];

    // --- niveles del cuerpo: cinco pedestales que se encienden de uno en uno ---
    const niv = c.g.niv = T.grupo(); base(niv);
    const nombres = ['célula', 'tejido', 'órgano', 'sistema', 'organismo'];
    c.peds = nombres.map((n, k) => {
      const p = T.grupo({ dentro: niv, en: [-4 + k * 2, 0, 0] });
      const ped = T.cilindro({ r: 0.75, h: 0.3, c: 'n1', en: [0, 0.15, 0], dentro: p });
      const cosa = T.grupo({ dentro: p, en: [0, 0.3, 0] });
      if (k === 0) T.esfera({ r: 0.25, c: 'b', en: [0, 0.3, 0], dentro: cosa });
      if (k === 1) for (let i = 0; i < 9; i++) T.esfera({ r: 0.17, c: 'b', en: [(i % 3 - 1) * 0.36, 0.2 + Math.floor(i / 3) * 0.34, 0], dentro: cosa });
      if (k === 2) T.esfera({ r: 0.55, c: 'a', en: [0, 0.6, 0], esc: [1, 1.15, 0.85], dentro: cosa });   // un corazón sencillo
      if (k === 3) { T.esfera({ r: 0.35, c: 'a', en: [0, 0.9, 0], dentro: cosa }); T.tubo([[-0.5, 0.2, 0], [-0.4, 0.9, 0], [0, 1.3, 0], [0.4, 0.9, 0], [0.5, 0.2, 0]], { r: 0.06, c: 'c', dentro: cosa }); }
      if (k === 4) { T.cilindro({ r: 0.3, r2: 0.4, h: 1, c: 'c', en: [0, 0.6, 0], dentro: cosa }); T.esfera({ r: 0.28, c: 'c', en: [0, 1.4, 0], dentro: cosa }); }
      const e = T.etiqueta(n, { obj: p, off: [0, -0.45, 1] });
      T.toca(p, () => { if (k === c.nivel + 1) { c.nivel = k; pinta(); T.dice(`Junta varios del nivel anterior y tienes un ${nombres[k]}.`); } });
      return { p, ped, cosa, e };
    });

    // --- termostato del cuerpo: una persona en un cuarto caliente y su termómetro ---
    const termo = c.g.termo = T.grupo(); base(termo);
    const pers = T.grupo({ dentro: termo, en: [-1.5, 0, 0] });
    T.cilindro({ r: 0.55, r2: 0.7, h: 2, c: 'c', en: [0, 1, 0], dentro: pers }); T.esfera({ r: 0.5, c: 'c', en: [0, 2.5, 0], dentro: pers });
    T.esfera({ r: 0.9, c: 'oro', en: [-4, 3.4, -1.5], brillo: true, dentro: termo, etq: 'cuarto caliente', etqOff: [0, 1.2, 0] });
    T.cilindro({ r: 0.32, h: 3.2, c: 'blanco', opac: 0.3, en: [2, 1.8, 0], dentro: termo });
    T.esfera({ r: 0.45, c: 'oro', en: [2, 0.3, 0], dentro: termo });
    c.columna = T.cilindro({ r: 0.2, h: 1, c: 'oro', en: [2, 1, 0], dentro: termo });
    c.meta37 = T.caja({ t: [0.9, 0.05, 0.05], c: 'blanco', en: [2, 2.2, 0.3], dentro: termo, etq: 'meta 37 °C', etqOff: [1.1, 0, 0] });
    T.particulas(16, { r: 0.07, c: 'b', dentro: termo, mueve: (q, t, k) => {
      if (k >= c.sudor * 4) return q.set(0, -50, 0);
      const f = (t * 0.5 + az(k)) % 1; q.set(-1.5 + (az(k + 3) - 0.5) * 1.2, 2.4 - f * 2.2, 0.75);
    } });
    c.lecT = T.etiqueta('', { obj: c.columna, off: [1.2, 0, 0], cls: 'grande' });

    // --- glucosa: un vaso sanguíneo, el páncreas y un plato de comida ---
    const glu = c.g.glu = T.grupo(); base(glu);
    T.cilindro({ r: 0.55, h: 9, c: 'a', opac: 0.3, rot: [0, 0, Math.PI / 2], en: [0, 0.9, 1], dentro: glu });
    [-3, -1, 1, 3].forEach(x => T.esfera({ r: 0.55, c: 'b', opac: 0.7, en: [x, 0.7, -0.6], dentro: glu }));   // células que toman glucosa
    c.pancreas = T.caja({ t: [2.2, 0.7, 0.9], c: 'c', en: [2.6, 0.5, -2.1], dentro: glu, redondo: 0.45, etq: 'páncreas', etqOff: [0, 0.8, 0] });
    c.plato = T.cilindro({ r: 0.8, h: 0.15, c: 'blanco', en: [-3.2, 0.1, -2.1], dentro: glu, etq: 'comida', etqOff: [0, 0.8, 0] });
    T.esfera({ r: 0.35, c: 'oro', en: [-3.2, 0.35, -2.1], dentro: glu });
    T.particulas(20, { r: 0.1, c: 'oro', dentro: glu, mueve: (q, t, k) => {
      if (k >= Math.round(c.glu / 8)) return q.set(0, -50, 0);
      q.set(-4.4 + ((az(k) * 8.8 + t * 0.8) % 8.8), 0.9 + (az(k + 5) - 0.5) * 0.6, 1 + (az(k + 9) - 0.5) * 0.6);
    } });
    c.lecG = T.etiqueta('', { obj: c.pancreas, off: [-2.6, 2.6, 2], cls: 'grande' });
    T.toca(c.plato, () => { if (!c.comio) { c.comio = true; c.glu = 150; pinta(); T.dice('Comiste: una hora después la glucosa subió.'); } });
    T.toca(c.pancreas, () => {
      if (c.glu <= 90) { T.dice('La glucosa está en su valor: el páncreas casi no suelta insulina.'); return; }
      c.glu = Math.max(90, c.glu - 20); pinta();
      T.dice(c.glu > 90 ? 'Insulina: la glucosa entra a las células y baja.' : 'De vuelta a 90: el aviso se apaga.');
    });

    // --- ADN: una escalera de seis peldaños; la tira de abajo se arma tocando ---
    const adn = c.g.adn = T.grupo(); base(adn);
    const COL = { A: 'a', T: 'd', G: 'c', C: 'b', '?': 'gris' }, PAR = { A: 'T', T: 'A', G: 'C', C: 'G' };
    c.arriba = ['G', 'A', 'T', 'C', 'C', 'A'];
    T.caja({ t: [8.2, 0.18, 0.18], c: 'n1', en: [0, 2.6, 0], dentro: adn }); T.caja({ t: [8.2, 0.18, 0.18], c: 'n1', en: [0, 0.6, 0], dentro: adn });
    c.bajas = c.arriba.map((b, i) => {
      const x = -3.5 + i * 1.4;
      const up = T.caja({ t: [0.9, 0.8, 0.6], c: COL[b], en: [x, 2.1, 0], dentro: adn });
      T.etiqueta(b, { obj: up, off: [0, 0, 0.45], cls: 'signo' });
      const dn = T.caja({ t: [0.9, 0.8, 0.6], c: 'gris', en: [x, 1.1, 0], dentro: adn });
      const e = T.etiqueta('?', { obj: dn, off: [0, 0, 0.45], cls: 'signo' });
      T.toca(dn, () => { const o = '?ATGC'; c.abajo[i] = o[(o.indexOf(c.abajo[i]) % 4) + 1]; pinta(); if (c.abajo[i] === PAR[b]) T.dice(`${b} con ${c.abajo[i]}: encajan.`); });
      return { dn, e };
    });
    c.PAR = PAR;

    // --- ribosoma: lee nueve letras de ARN de tres en tres ---
    const ribo = c.g.ribo = T.grupo(); base(ribo);
    const arn = 'AUGUUUGGC', AMI = ['metionina', 'fenilalanina', 'glicina'];
    const COLR = { A: 'a', U: 'd', G: 'c', C: 'b' };
    [...arn].forEach((b, i) => { const q = T.caja({ t: [0.7, 0.5, 0.6], c: COLR[b], en: [-3.6 + i * 0.9 + Math.floor(i / 3) * 0.15, 0.4, 0.8], dentro: ribo }); T.etiqueta(b, { obj: q, off: [0, 0, 0.4], cls: 'signo' }); });
    // sobre el último codón leído (el codón k tiene su letra del medio en x = −2.7 + 2.85·k)
    c.ribX = v => (v ? -2.7 + 2.85 * (v - 1) : -4.3);
    c.ribosoma = T.grupo({ dentro: ribo, en: [-4.3, 0, 0.8] });
    T.esfera({ r: 0.9, c: 'n1', opac: 0.55, en: [0, 1.25, 0], esc: [1.2, 0.8, 1], dentro: c.ribosoma });
    T.esfera({ r: 0.7, c: 'n1', opac: 0.55, en: [0, -0.1, 0], esc: [1.3, 0.6, 1], dentro: c.ribosoma });
    c.amis = AMI.map((n, k) => { const s = T.esfera({ r: 0.4, c: ['b', 'c', 'd'][k], en: [-2.7 + k * 0.85, 3, -0.6], dentro: ribo }); s.userData.e = T.etiqueta(n, { obj: s, off: [0, 0.75, 0] }); return s; });
    c.lecR = T.etiqueta('', { obj: c.ribosoma, off: [0, 2.6, 0], cls: 'grande' });

    function pinta() {
      // ósmosis: con menos sal afuera que adentro (5) el agua entra y la célula se hincha
      const d = 5 - c.out, s = c.pared ? Math.min(1.1, 1 + d * 0.06) : 1 + d * 0.07;
      c.celO.scale.setScalar(Math.max(0.68, s));
      const rompe = !c.pared && c.out === 0;
      if (rompe) c.vioSin = true;
      T.color(c.cuerpo, rompe ? 'bad' : 'c'); T.ver(c.marco, c.pared || !!c.marcoVisible);
      c.marco.traverse(x => { if (x.material) x.material.opacity = c.pared ? 0.35 : 0.08; });
      c.lecO.texto(`sal adentro 5 · afuera ${c.out}${rompe ? ' · ¡se puede romper!' : ''}`);
      c.agua.forEach(f => T.quita(f)); c.agua = [];
      if (d && !(c.pared && d > 1)) [-1, 1].forEach(l => c.agua.push(d > 0
        ? T.flecha([l * 3.2, 1.7, 0], [l * 1.9, 1.7, 0], { c: 'b', r: 0.07, dentro: c.g.osmo })
        : T.flecha([l * 1.3, 1.7, 0], [l * 2.9, 1.7, 0], { c: 'b', r: 0.07, dentro: c.g.osmo })));
      // niveles
      c.peds.forEach((p, k) => { T.ver(p.cosa, k <= c.nivel); p.e.ver(k <= c.nivel); T.brillo(p.ped, k === c.nivel + 1, 'b'); });
      // termostato: 39 °C menos medio grado por cada paso de sudor
      const temp = 39 - c.sudor * 0.5;
      c.columna.scale.y = 0.4 + (temp - 34) * 0.5; c.columna.position.y = 0.3 + c.columna.scale.y / 2;
      c.lecT.texto(`${temp.toFixed(1)} °C`);
      // glucosa
      c.lecG.texto(`glucosa: ${c.glu} mg/dL`);
      // ADN
      c.bajas.forEach((b, i) => { const l = c.abajo[i] || '?'; T.color(b.dn, COL[l]); b.e.texto(l); });
      // ribosoma
      c.ribosoma.position.x = c.ribX(c.pos);
      c.amis.forEach((s, k) => T.ver(s, k < c.pos));
      c.lecR.texto(`${c.pos * 3} letras leídas · ${c.pos} aminoácido${c.pos === 1 ? '' : 's'}`);
    }
    c.pinta = pinta;
    const etqs = { osmo: [c.lecO], termo: [c.lecT], glu: [c.lecG], ribo: [c.lecR] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-celula-1': {
      3: {
        invita: 'Esta es una célula de hoja vista de cerca. Toca la caja de afuera, la bolsa fina y la esfera de adentro para saber qué hace cada una.',
        pon(T, c) { c.muestra('una'); c.tocadas.clear(); c.pinta(); T.camara([0, 6, 8.5], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.tocadas.size >= 3, bien: 'Ya las conoces: la membrana escoge qué entra y sale, el núcleo guarda las instrucciones y la pared da firmeza.', resuelve(c) { ['pared', 'membrana', 'núcleo'].forEach(n => c.tocadas.add(n)); } },
      },
      5: {
        invita: 'Aquí hay tres células distintas. Gíralas, míralas por dentro y toca la que guarda su ADN suelto, sin una bolsa que lo envuelva.',
        pon(T, c) { c.muestra('tres'); c.elegida = ''; c.pinta(); T.camara([0, 6.5, 8], [0, 1, 0], 700); },
        meta: { cumple: c => c.elegida === 'bacteria', bien: 'Es la bacteria: no tiene núcleo, por eso es procariota. La animal y la vegetal guardan su ADN en el núcleo: son eucariotas.', resuelve(c) { c.elegida = 'bacteria'; } },
      },
      13: {
        invita: 'La célula tiene 5 de sal adentro y está en agua con 1. Mueve el mando de la sal de afuera hasta 8 o más y mira hacia dónde va el agua.',
        pon(T, c) {
          c.muestra('osmo'); c.pared = false; c.marcoVisible = false; c.out = 1; c.pinta(); T.camara([0, 6, 9], [0, 1.6, 0], 700);
          c.salero(T, 1);
        },
        meta: { cumple: c => c.out >= 8, bien: 'Con más sal afuera, el agua sale de la célula y la encoge. El agua siempre va hacia el lado más salado: eso es la ósmosis.', resuelve(c) { c.out = 8; c.pinta(); } },
      },
      23: {
        invita: 'Baja la sal de afuera hasta 0, como en agua destilada. Prueba sin pared y luego toca el marco para ponérsela. ¿Cuál de las dos aguanta?',
        pon(T, c) {
          c.muestra('osmo'); c.pared = false; c.marcoVisible = true; c.vioSin = false; c.out = 5; c.pinta(); T.camara([0, 6, 9], [0, 1.6, 0], 700);
          c.salero(T, 5);
        },
        meta: { cumple: c => c.vioSin && c.pared && c.out === 0, bien: 'Sin pared, el agua entra hasta que la célula puede reventar, como un glóbulo rojo. Con pared se llena hasta donde la pared deja y queda rígida.', resuelve(c) { c.out = 0; c.pared = false; c.pinta(); c.pared = true; c.pinta(); } },
      },
    },
    'icf-cn-celula-2': {
      0: {
        invita: 'Cinco pedestales, de lo más pequeño a lo más grande. Toca el pedestal que brilla para subir de nivel, hasta llegar al último.',
        pon(T, c) { c.muestra('niv'); c.nivel = 0; c.pinta(); T.camara([0, 5.5, 9], [0, 0.8, 0], 700); },
        meta: { cumple: c => c.nivel === 4, bien: 'Células, tejido, órgano, sistema y organismo: cada nivel está hecho del anterior, como cajas una dentro de otra.', resuelve(c) { c.nivel = 4; c.pinta(); } },
      },
      9: {
        invita: 'Esta persona entró a un cuarto caliente y su temperatura subió a 39 °C. Mueve el mando del sudor y llévala de vuelta a su meta.',
        pon(T, c) {
          c.muestra('termo'); c.sudor = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          const gota = T.esfera({ r: 0.22, c: 'b', en: [-3.4, 0.3, 2.6] });
          T.arrastra(gota, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Sudor', texto: v => ['nada', 'poco', 'medio', 'bastante', 'mucho'][v], mapa: v => -3.4 + v * 0.7, al: v => { c.sudor = v; c.pinta(); } });
        },
        meta: { cumple: c => 39 - c.sudor * 0.5 === 37, bien: 'La respuesta fue en contra del cambio: subió el calor y el sudor enfrió hasta 37 °C. Al llegar a la meta, la respuesta se apaga: retroalimentación negativa.', resuelve(c) { c.sudor = 4; c.pinta(); } },
      },
      15: {
        invita: 'La glucosa está en 90. Toca el plato para comer y después toca el páncreas cuantas veces haga falta para devolverla a su valor.',
        pon(T, c) { c.muestra('glu'); c.glu = 90; c.comio = false; c.pinta(); T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700); },
        meta: { cumple: c => c.comio && c.glu === 90, bien: 'La comida subió la glucosa a 150; el páncreas soltó insulina, la llave que la deja entrar a las células, hasta volver a 90.', resuelve(c) { c.comio = true; c.glu = 90; c.pinta(); } },
      },
    },
    'icf-cn-celula-3': {
      5: {
        invita: 'La tira de arriba del ADN ya está. Toca cada ficha gris de abajo para cambiarle la letra hasta que todas encajen con su pareja.',
        pon(T, c) { c.muestra('adn'); c.abajo = c.arriba.map(() => '?'); c.pinta(); T.camara([0, 4.5, 9], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.arriba.every((b, i) => c.abajo[i] === c.PAR[b]), bien: 'G con C y A con T, siempre. Por eso, conociendo una tira del ADN, se escribe la otra sin verla: CTAGGT.', resuelve(c) { c.abajo = c.arriba.map(b => c.PAR[b]); c.pinta(); } },
      },
      13: {
        invita: 'Este ARN tiene nueve letras. Arrastra el ribosoma por la tira y cuenta cuántos aminoácidos salen cuando termina de leerla.',
        pon(T, c) {
          c.muestra('ribo'); c.pos = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, 0], 700);
          T.arrastra(c.ribosoma, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Codones leídos', texto: v => `${v}`, mapa: c.ribX, al: v => { c.pos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pos === 3, bien: 'Nueve letras, tres codones y tres aminoácidos: 9 ÷ 3 = 3. El ribosoma lee de tres en tres.', resuelve(c) { c.pos = 3; c.pinta(); } },
      },
    },
  },
};
