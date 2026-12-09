// Maqueta 3D del mundo «Herencia y Evolución» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes armados una
// vez y mostrados de a uno (c.muestra): un cuadro de Punnett con dos padres que se tocan, muchas crías, la división de una
// célula (mitosis y meiosis), la fecundación, el reparto de los pares, una población de escarabajos con un pájaro y las capas
// de roca con fósiles.
TRES.escenas['icf-cn-herencia'] = {
  titulo: 'Herencia y evolución en 3D: arrastra para girar, toca los padres y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, gen: ['BB', 'BB'], crias: 1, modo: 'mitosis', div: 0, junta: 0, giro: [0, 0], vistos: new Set(), suelo: 'oscuro', g_: 0, antigua: false };
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = (g, t = [10.4, 0.3, 5.6]) => T.caja({ t, c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    // una persona sencilla: cuerpo y cabeza; con alguna B se ve oscura (dominante), con bb, clara
    const persona = (dentro, en, esc = 1) => { const p = T.grupo({ dentro, en, esc }); T.cilindro({ r: 0.32, r2: 0.42, h: 1, c: 'a', en: [0, 0.5, 0], dentro: p }); T.esfera({ r: 0.3, c: 'a', en: [0, 1.3, 0], dentro: p }); return p; };
    const tono = gen => (gen.includes('B') ? 'a3' : 'b1');

    // --- cuadro de Punnett: un padre arriba, una madre a la izquierda y las cuatro casillas ---
    const pun = c.g.pun = T.grupo(); base(pun);
    c.padres = [persona(pun, [1.2, 0, -2.3]), persona(pun, [-3.8, 0, 0.6])];
    c.fichas = [[[0.4, 0.25, -1.3], [2, 0.25, -1.3]], [[-2.5, 0.25, -0.2], [-2.5, 0.25, 1.4]]].map(par => par.map(en => {
      const f = T.caja({ t: [0.7, 0.3, 0.7], c: 'a', en, dentro: pun });
      return { f, e: T.etiqueta('B', { obj: f, off: [0, 0.3, 0], cls: 'signo' }) };
    }));
    c.casillas = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = 0.4 + j * 1.6, z = -0.2 + i * 1.6;
      T.caja({ t: [1.5, 0.12, 1.5], c: 'n1', en: [x, 0.06, z], dentro: pun });
      const h = persona(pun, [x - 0.3, 0.1, z], 0.55);
      c.casillas.push({ h, e: T.etiqueta('', { obj: h, off: [0.55, 0.2, 0.3], cls: 'num' }), i, j });
    }
    c.padres.forEach((p, k) => T.toca(p, () => { const o = ['BB', 'Bb', 'bb']; c.gen[k] = o[(o.indexOf(c.gen[k]) + 1) % 3]; pinta(); }));
    c.lecP = T.etiqueta('', { obj: c.padres[0], off: [3.2, 1.8, 0], cls: 'grande' });

    // --- muchas crías: veinte figuras y dos barras ---
    const mu = c.g.mu = T.grupo(); base(mu);
    c.CRIAS = [[4, 2], [20, 6], [100, 23], [400, 101]];   // [crías, recesivas] de dos padres Bb
    c.grilla = []; for (let k = 0; k < 20; k++) c.grilla.push(persona(mu, [-4.2 + (k % 5) * 0.75, 0, -1.8 + Math.floor(k / 5) * 1.1], 0.45));
    c.barD = T.caja({ t: [0.9, 1, 0.9], c: 'a3', en: [2, 0.5, 0], dentro: mu });
    c.barR = T.caja({ t: [0.9, 1, 0.9], c: 'b1', en: [3.4, 0.5, 0], dentro: mu });
    T.caja({ t: [2.6, 0.04, 0.04], c: 'blanco', en: [2.7, 0.1 + 3.6 * 0.25, 0.5], dentro: mu, etq: '25 %', etqOff: [1.6, 0, 0] });
    c.lecMu = T.etiqueta('', { obj: c.barR, off: [-0.7, 4.3, 0], cls: 'grande' });

    // --- división: una célula madre, dos hijas y cuatro nietas, cada una con sus cromosomas ---
    const div = c.g.div = T.grupo(); base(div);
    const CROM = [['a', 0.9], ['a1', 0.9], ['c', 0.5], ['c1', 0.5]];   // dos pares: uno largo y uno corto
    const celula = (en, r) => {
      const g = T.grupo({ dentro: div, en }); T.esfera({ r, c: 'b', opac: 0.25, dentro: g });
      const cs = CROM.map(([col, h], k) => T.cilindro({ r: 0.07, h: h * r / 1.2, c: col, en: [(k - 1.5) * r * 0.32, 0, 0], dentro: g }));
      return { g, cs };
    };
    c.madre = celula([0, 1.6, 0], 1.2);
    c.hijas = [-2.2, 2.2].map(x => celula([x, 1.4, 0], 1));
    c.nietas = [-3.9, -1.3, 1.3, 3.9].map(x => celula([x, 1.1, 0], 0.75));
    c.cartel = T.caja({ t: [2.4, 0.6, 0.2], c: 'c', en: [0, 3.6, -1.5], dentro: div, redondo: 0.3 });
    c.lecModo = T.etiqueta('', { obj: c.cartel, off: [0, 0, 0.2], cls: 'grande' });
    T.toca(c.cartel, () => { c.modo = c.modo === 'mitosis' ? 'meiosis' : 'mitosis'; pinta(); T.dice(c.modo === 'mitosis' ? 'Mitosis: para crecer y reparar.' : 'Meiosis: para formar gametos.'); });
    c.lecD = T.etiqueta('', { obj: c.madre.g, off: [0, -1.9, 2], cls: 'grande' });

    // --- fecundación: un óvulo y un espermatozoide que se acercan ---
    const fec = c.g.fec = T.grupo(); base(fec);
    c.ovulo = T.esfera({ r: 1.1, c: 'c1', opac: 0.6, en: [1.5, 1.3, 0], dentro: fec });
    c.esperma = T.grupo({ dentro: fec, en: [-4, 1.3, 0] });
    T.esfera({ r: 0.3, c: 'b', esc: [1.3, 1, 1], dentro: c.esperma });
    T.tubo([[-0.3, 0, 0], [-0.8, 0.15, 0], [-1.3, -0.15, 0], [-1.8, 0.1, 0]], { r: 0.04, c: 'b', dentro: c.esperma });
    c.cigoto = T.esfera({ r: 1.2, c: 'd', opac: 0.5, en: [1.5, 1.3, 0], dentro: fec });
    c.etqOv = T.etiqueta('óvulo: 12', { obj: c.ovulo, off: [0, 1.6, 0] });
    c.etqEs = T.etiqueta('espermatozoide: 12', { obj: c.esperma, off: [0, 0.8, 0] });
    c.lecF = T.etiqueta('', { obj: c.ovulo, off: [0, -1.6, 1.5], cls: 'grande' });

    // --- barajar: dos pares en una célula; cada par se voltea al tocarlo y arriba sale el gameto ---
    const bar = c.g.bar = T.grupo(); base(bar);
    T.esfera({ r: 1.8, c: 'b', opac: 0.2, en: [-1.5, 1.9, 0], dentro: bar });
    c.pares = [0, 1].map(p => {
      const g = T.grupo({ dentro: bar, en: [-2.2 + p * 1.4, 1.9, 0] });
      const [m, d] = p ? ['c', 'c1'] : ['a', 'a1'], h = p ? 0.8 : 1.4;
      const de = T.cilindro({ r: 0.13, h, c: m, en: [0, 0, 0], dentro: g }), del = T.cilindro({ r: 0.13, h, c: d, en: [0.35, 0, 0], dentro: g });
      T.toca(g, () => { c.giro[p] ^= 1; pinta(); });
      return { g, de, del, m, d, h };
    });
    T.etiqueta('de la madre: oscuro · del padre: claro', { obj: c.pares[0].g, off: [0.7, -1.6, 1.5] });
    c.gameto = T.grupo({ dentro: bar, en: [3, 1.6, 0] });
    T.esfera({ r: 1, c: 'd', opac: 0.3, dentro: c.gameto });
    c.gc = [0, 1].map(p => T.cilindro({ r: 0.12, h: p ? 0.6 : 1, c: 'a', en: [-0.25 + p * 0.5, 0, 0], dentro: c.gameto }));
    c.lecB = T.etiqueta('', { obj: c.gameto, off: [0, 1.6, 0], cls: 'grande' });

    // --- población: veinte escarabajos sobre un suelo que se toca; un pájaro da vueltas ---
    const pob = c.g.pob = T.grupo(); base(pob);
    c.suelo3 = T.caja({ t: [9.6, 0.12, 5], c: 'n3', en: [0, 0.06, 0], dentro: pob, redondo: 0.05 });
    T.toca(c.suelo3, () => { c.suelo = c.suelo === 'oscuro' ? 'claro' : 'oscuro'; pinta(); T.dice(c.suelo === 'claro' ? 'Ahora el suelo es claro: ¿quién se esconde ahora?' : 'Suelo oscuro otra vez.'); });
    c.bichos = []; for (let k = 0; k < 20; k++) c.bichos.push(T.esfera({ r: 0.22, c: 'b1', esc: [1, 0.5, 1.4], en: [-4 + az(k) * 8, 0.2, -2 + az(k + 30) * 4], rot: [0, az(k + 60) * 3, 0], dentro: pob }));
    const pajaro = T.grupo({ dentro: pob, en: [0, 3.2, 0] });
    T.esfera({ r: 0.3, c: 'gris', esc: [1.6, 0.8, 0.8], dentro: pajaro }); T.caja({ t: [0.3, 0.05, 1.6], c: 'gris', dentro: pajaro });
    T.cada(t => { pajaro.position.set(Math.cos(t * 0.4) * 3, 3.2 + Math.sin(t * 0.9) * 0.2, Math.sin(t * 0.4) * 1.8); pajaro.rotation.y = -t * 0.4; });
    c.lecPo = T.etiqueta('', { obj: c.suelo3, off: [0, 3.6, -1], cls: 'grande' });

    // --- capas de roca con fósiles: la de abajo es la más antigua ---
    const roc = c.g.roc = T.grupo(); base(roc);
    const pez = (g, patas) => { T.esfera({ r: 0.35, c: 'blanco', esc: [1.8, 0.7, 0.5], dentro: g }); T.cono({ r: 0.25, h: 0.5, c: 'blanco', en: [-0.75, 0, 0], rot: [0, 0, Math.PI / 2], dentro: g }); if (patas) [-0.2, 0.25].forEach(x => T.cilindro({ r: 0.05, h: 0.4, c: 'blanco', en: [x, -0.3, 0.15], rot: [0.4, 0, 0], dentro: g })); };
    const anfibio = g => { T.esfera({ r: 0.35, c: 'blanco', esc: [1.7, 0.6, 0.7], dentro: g }); [[-0.35, 0.2], [-0.35, -0.2], [0.35, 0.2], [0.35, -0.2]].forEach(([x, z]) => T.cilindro({ r: 0.06, h: 0.45, c: 'blanco', en: [x, -0.3, z], dentro: g })); };
    c.capas = [['n3', 0.6, g => pez(g, false), 'Capa de abajo, la más antigua: peces con aletas.'], ['n1', 1.8, g => pez(g, true), 'Capa del medio: un pez con aletas que ya tienen huesos de pata.'], ['gris', 3.0, anfibio, 'Capa de arriba, la más reciente: un anfibio con cuatro patas.']].map(([col, y, dib, txt], k) => {
      const capa = T.caja({ t: [7, 1.1, 3.6], c: col, en: [0, y, 0], dentro: roc, redondo: 0.06, rugoso: 1 });
      const f = T.grupo({ dentro: roc, en: [-1 + k, y, 1.85] }); dib(f);
      T.toca(capa, () => { if (k === 0) c.antigua = true; T.dice(txt); });
      return capa;
    });

    function pinta() {
      // Punnett: el padre da su primera o su segunda letra (columnas) y la madre igual (filas)
      c.gen.forEach((g, k) => { T.color(c.padres[k], tono(g)); c.fichas[k].forEach((f, i) => { f.e.texto(g[i]); T.color(f.f, g[i] === 'B' ? 'a3' : 'b1'); }); });
      let rec = 0;
      c.casillas.forEach(s => { const gg = [c.gen[1][s.i], c.gen[0][s.j]].sort().join(''); if (!gg.includes('B')) rec++; T.color(s.h, tono(gg)); s.e.texto(gg); });
      c.lecP.texto(`${4 - rec} con lo dominante · ${rec} con lo recesivo`);
      // muchas crías
      const [n, r] = c.CRIAS[c.crias - 1];
      c.grilla.forEach((h, k) => T.color(h, k < Math.round(20 * r / n) ? 'b1' : 'a3'));
      c.barD.scale.y = 3.6 * (n - r) / n; c.barD.position.y = c.barD.scale.y / 2;
      c.barR.scale.y = 3.6 * r / n; c.barR.position.y = c.barR.scale.y / 2;
      c.lecMu.texto(`recesivas: ${r} de ${n} (${Math.round(100 * r / n)} %)`);
      // división
      const mei = c.modo === 'meiosis', d = mei ? c.div : Math.min(c.div, 1);
      T.ver(c.madre.g, d === 0); c.hijas.forEach(h => { T.ver(h.g, d === 1); h.cs.forEach((s, k) => T.ver(s, !mei || k % 2 === 0)); });
      c.nietas.forEach(h => { T.ver(h.g, d === 2); h.cs.forEach((s, k) => T.ver(s, k % 2 === 0)); });
      c.lecModo.texto(c.modo);
      const cuantas = [1, 2, 4][d], crom = d === 0 || !mei ? 4 : 2;
      c.lecD.texto(`${cuantas} célula${cuantas > 1 ? 's' : ''} · ${crom} cromosomas cada una${!mei && c.div === 2 ? ' · la mitosis ya terminó' : ''}`);
      // fecundación
      c.esperma.position.x = -4 + c.junta * 1.1;
      const unidos = c.junta === 4;
      T.ver(c.cigoto, unidos); T.ver(c.ovulo, !unidos); T.ver(c.esperma, !unidos);
      c.etqOv.ver(!unidos); c.etqEs.ver(!unidos);
      c.lecF.texto(unidos ? 'cigoto: 12 + 12 = 24 cromosomas' : 'cada gameto lleva la mitad');
      // barajar
      c.pares.forEach((p, k) => { p.de.position.x = c.giro[k] ? 0.35 : 0; p.del.position.x = c.giro[k] ? 0 : 0.35; T.color(c.gc[k], c.giro[k] ? p.d : p.m); });
      c.vistos.add(c.giro.join(''));
      c.lecB.texto(`gametos distintos vistos: ${c.vistos.size}`);
      // población
      const serie = c.series ? c.series[c.suelo] : [2], os = serie[Math.min(c.g_, serie.length - 1)];
      T.color(c.suelo3, c.suelo === 'oscuro' ? 'n3' : 'blanco');
      c.bichos.forEach((b, k) => T.color(b, k < os ? 'n' : 'b1'));
      c.lecPo.texto(`generación ${c.g_} · oscuros ${os} de 20`);
    }
    c.pinta = pinta;
    const etqs = { pun: [c.lecP], mu: [c.lecMu], div: [c.lecModo, c.lecD], fec: [c.etqOv, c.etqEs, c.lecF], bar: [c.lecB], pob: [c.lecPo] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
      if (cual === 'fec') pinta();
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-herencia-1': {
      11: {
        invita: 'Toca al padre o a la madre para cambiar sus letras: BB, Bb o bb. Busca la pareja que puede tener tres crías oscuras por cada clara.',
        pon(T, c) { c.muestra('pun'); c.gen = ['BB', 'BB']; c.pinta(); T.camara([0, 7, 7.5], [-0.5, 0.6, 0], 700); },
        meta: { cumple: c => c.gen[0] === 'Bb' && c.gen[1] === 'Bb', bien: 'Dos heterocigotos, Bb con Bb: tres casillas llevan alguna B y solo una es bb. Tres a uno: el recesivo estaba escondido en los dos.', resuelve(c) { c.gen = ['Bb', 'Bb']; c.pinta(); } },
      },
      12: {
        invita: 'Ahora busca otra pareja: una en la que la mitad de las crías salga oscura y la otra mitad clara. Toca a los padres para probar.',
        pon(T, c) { c.muestra('pun'); c.gen = ['BB', 'BB']; c.pinta(); T.camara([0, 7, 7.5], [-0.5, 0.6, 0], 700); },
        meta: { cumple: c => [...c.gen].sort().join() === 'Bb,bb', bien: 'Un heterocigoto con un recesivo, Bb con bb: dos casillas Bb y dos bb. Mitad y mitad.', resuelve(c) { c.gen = ['Bb', 'bb']; c.pinta(); } },
      },
      17: {
        invita: 'Los dos padres son Bb. Mueve el mando del número de crías, de 4 a 400, y mira qué parte sale clara cada vez.',
        pon(T, c) {
          c.muestra('mu'); c.crias = 1; c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
          const m = T.esfera({ r: 0.25, c: 'blanco', en: [-3.5, 0.3, 2.6] });
          T.arrastra(m, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Crías', texto: v => `${c.CRIAS[v - 1][0]}`, mapa: v => -3.5 + v * 0.9, al: v => { c.crias = v; c.pinta(); } });
        },
        meta: { cumple: c => c.crias === 4, bien: 'En 4 crías salió la mitad clara, pero en 400 salieron 101: muy cerca de la cuarta parte, 400 ÷ 4 = 100. La probabilidad se cumple en muchos nacimientos.', resuelve(c) { c.crias = 4; c.pinta(); } },
      },
    },
    'icf-cn-herencia-2': {
      9: {
        invita: 'Cada gameto lleva 12 cromosomas. Arrastra el espermatozoide hasta el óvulo y mira cuántos tiene la primera célula del hijo.',
        pon(T, c) {
          c.muestra('fec'); c.junta = 0; c.pinta(); T.camara([0, 5, 8.5], [-0.5, 1.3, 0], 700);
          T.arrastra(c.esperma, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Acercar', texto: v => (v === 4 ? 'unidos' : `${4 - v} pasos`), mapa: v => -4 + v * 1.1, al: v => { c.junta = v; c.pinta(); } });
        },
        meta: { cumple: c => c.junta === 4, bien: '12 más 12 dan 24: el cigoto recupera el número completo de la especie. Por eso cada gameto lleva solo la mitad.', resuelve(c) { c.junta = 4; c.pinta(); } },
      },
      11: {
        invita: 'Esta célula tiene cuatro cromosomas. Toca el cartel para elegir el tipo de división y arrastra el mando. ¿Con cuál salen cuatro células con la mitad?',
        pon(T, c) {
          c.muestra('div'); c.modo = 'mitosis'; c.div = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.4, 0], 700);
          const m = T.esfera({ r: 0.25, c: 'blanco', en: [-1.5, 0.3, 2.6] });
          T.arrastra(m, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Divisiones', texto: v => `${v}`, mapa: v => -1.5 + v * 1.5, al: v => { c.div = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'meiosis' && c.div === 2, bien: 'La mitosis da dos células iguales con cuatro, para crecer y reparar. La meiosis divide dos veces: cuatro células con la mitad, los gametos.', resuelve(c) { c.modo = 'meiosis'; c.div = 2; c.pinta(); } },
      },
      17: {
        invita: 'De cada par, un cromosoma vino de la madre y otro del padre. Toca un par para cambiar cuál va al gameto y busca todos los gametos distintos.',
        pon(T, c) { c.muestra('bar'); c.giro = [0, 0]; c.vistos.clear(); c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.7, 0], 700); },
        meta: { cumple: c => c.vistos.size === 4, bien: 'Con 2 pares salen 4 gametos distintos; cada par más duplica: con 23 pares hay más de 8 millones. Por eso dos hermanos no son iguales.', resuelve(c) { ['00', '01', '10', '11'].forEach(v => c.vistos.add(v)); } },
      },
    },
    'icf-cn-herencia-3': {
      7: {
        invita: 'Dos escarabajos de veinte son oscuros y el pájaro ve mejor a los claros. Arrastra el mando de las generaciones y cuenta los oscuros.',
        pon(T, c) {
          c.muestra('pob'); c.suelo = 'oscuro'; c.g_ = 0; c.series = { oscuro: [2, 4, 7, 11, 15, 18], claro: [2, 2, 1, 1, 1, 0] }; c.pinta(); T.camara([0, 7, 8], [0, 0.5, 0], 700);
          const m = T.esfera({ r: 0.25, c: 'blanco', en: [-3, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Generaciones', texto: v => `${v}`, mapa: v => -3 + v * 1.2, al: v => { c.g_ = v; c.pinta(); } });
        },
        meta: { cumple: c => c.g_ === 5, bien: 'De 2 a 18 oscuros en cinco generaciones. Ningún escarabajo cambió de color: los oscuros sobrevivieron más y dejaron más crías. Cambió la población.', resuelve(c) { c.g_ = 5; c.pinta(); } },
      },
      13: {
        invita: 'Ahora casi todos son oscuros. Toca el suelo para volverlo claro y avanza las generaciones. ¿Sigue sirviendo ser oscuro?',
        pon(T, c) {
          c.muestra('pob'); c.suelo = 'oscuro'; c.g_ = 0; c.series = { oscuro: [18, 18, 19, 19, 19, 20], claro: [18, 15, 11, 7, 4, 2] }; c.pinta(); T.camara([0, 7, 8], [0, 0.5, 0], 700);
          const m = T.esfera({ r: 0.25, c: 'blanco', en: [-3, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Generaciones', texto: v => `${v}`, mapa: v => -3 + v * 1.2, al: v => { c.g_ = v; c.pinta(); } });
        },
        meta: { cumple: c => c.suelo === 'claro' && c.g_ >= 4, bien: 'En suelo claro los oscuros resaltan y bajan. Una adaptación sirve en un ambiente; si el ambiente cambia, puede volverse una desventaja.', resuelve(c) { c.suelo = 'claro'; c.g_ = 4; c.pinta(); } },
      },
      21: {
        invita: 'Estas son capas de roca, una sobre otra, con fósiles adentro. Gira la maqueta y toca las capas: busca la más antigua y mira qué guarda.',
        pon(T, c) { c.muestra('roc'); c.antigua = false; T.camara([2, 4.5, 8.5], [0, 1.8, 0], 700); },
        meta: { cumple: c => c.antigua, bien: 'La de abajo es la más antigua: peces con aletas. Más arriba, un pez con huesos de pata y luego un anfibio: las capas muestran el orden del cambio.', resuelve(c) { c.antigua = true; } },
      },
    },
  },
};
