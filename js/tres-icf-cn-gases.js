// Maqueta 3D del mundo «Gases y Disoluciones» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Gases como
// partículas que vuelan y chocan dentro de recipientes que se manipulan: un balón con su inflador, un cilindro cuyo émbolo se
// arrastra (Boyle), un globo que baja bajo el agua, otro que se calienta (Charles) y una lata rígida (Gay-Lussac). Y jarras de
// disolución donde cada punto es un gramo de soluto: se agrega soluto o agua, se reparte y se mezcla.
TRES.escenas['icf-cn-gases'] = (() => {
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));
  const num = v => String(+v.toFixed(2));

  // Herramientas comunes: piezas que se redibujan (c.dib), movimiento de cada cuadro (c.mueve) y mandos sobre un riel.
  function base(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.6, 0.24, 6.6], c: 'n', en: [0, -0.12, 0], redondo: 0.05, rugoso: 0.9 });
    const c = { g: T.grupo(), dyn: [], etqs: [], mueve: null, dib: null };
    c.pz = (tipo, op = {}) => { const o = T[tipo]({ dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.tz = (tipo, pts, op = {}) => { const o = T[tipo](pts, { dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.fl = (de, a, op = {}) => { const o = T.flecha(de, a, { dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.et = (t, op = {}) => { const e = T.etiqueta(t, op); c.etqs.push(e); return e; };
    c.limpia = () => { c.mueve = null; c.dyn.forEach(o => T.quita(o)); c.etqs.forEach(e => e.quita()); c.dyn = []; c.etqs = []; };
    c.redib = () => { c.limpia(); if (c.dib) c.dib(); };
    c.escena = dib => { c.dib = dib; c.redib(); };
    let antes = null;
    T.cada(t => { const dt = antes == null ? 0 : Math.min(0.05, t - antes); antes = t; if (c.mueve) c.mueve(t, dt); });
    c.mando = op => {
      const [x0, x1] = op.x || [-4.4, -0.8], z = op.z ?? 3.5;
      T.caja({ t: [x1 - x0 + 0.5, 0.08, 0.2], c: 'gris', en: [(x0 + x1) / 2, 0.06, z], redondo: 0.45 });
      const bola = T.esfera({ r: 0.25, c: op.c || 'b', en: [x0, 0.32, z] });
      T.etiqueta(op.nombre, { en: [(x0 + x1) / 2, 0.85, z], cls: 'eje' });
      return T.arrastra(bola, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto || (v => String(v)),
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * (x1 - x0), al: v => { op.al(v); c.redib(); } });
    };
    return c;
  }
  // Partículas de gas que rebotan en una caja; `caja()` da los límites del momento y `rapidez()` cuánto corren.
  function gas(c, n, caja, rapidez, col = 'b') {
    const ps = Array.from({ length: n }, () => c.pz('esfera', { r: 0.11, c: col, brillo: true, sombra: false, en: [0, 1, 0] }));
    let reloj = 0;
    return (t, dt) => { reloj += dt * rapidez(); const b = caja(); ps.forEach((o, k) => rebota(o, k, reloj * 3, b)); };
  }
  // Una jarra de disolución: cada punto es un gramo de soluto; el color se carga con la concentración.
  function jarra(c, x, litros, gramos, op = {}) {
    const alto = 0.6 * litros, r = op.r || 0.85, y0 = op.y0 || 0.05;
    c.pz('cilindro', { r: r + 0.05, h: op.vaso || alto + 0.4, c: 'b1', opac: 0.12, en: [x, y0 + (op.vaso || alto + 0.4) / 2, 0], sombra: false });
    const conc = litros ? gramos / litros : 0;
    if (litros) c.pz('cilindro', { r, h: alto, c: 'c', opac: 0.12 + Math.min(0.5, conc * 0.035), en: [x, y0 + alto / 2, 0], sombra: false });
    const ps = Array.from({ length: Math.round(gramos) }, () => c.pz('esfera', { r: 0.07, c: 'c3', sombra: false, en: [x, y0 + 0.3, 0] }));
    let reloj = 0;
    return (t, dt) => { reloj += dt; ps.forEach((o, k) => rebota(o, k, reloj * 0.8, [x - r * 0.75, x + r * 0.75, y0 + 0.1, y0 + alto - 0.08, -r * 0.75, r * 0.75])); };
  }
  const junta = (...fs) => (t, dt) => fs.forEach(f => f && f(t, dt));

  return {
    titulo: 'Gases y disoluciones en 3D: arrastra para girar, toca los aparatos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1.2, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.escena(() => {
        c.pz('esfera', { r: 1.8, c: 'b1', opac: 0.12, en: [0, 2, 0], sombra: false });
        c.mueve = gas(c, 12, () => [-1.1, 1.1, 0.9, 3.1, -1.1, 1.1], () => 1);
      });
      return c;
    },
    actos: {
      'icf-cn-gases-1': {
        3: {
          invita: 'Este balón tiene aire: partículas que vuelan y chocan con la pared. Toca el inflador para meter más partículas y mira la presión. Haz que llegue al doble.',
          pon(T, c) {
            c.n = 12;
            const inf = T.grupo({ en: [-3.8, 0, 0.5] });
            T.cilindro({ r: 0.35, h: 2.2, c: 'a', en: [0, 1.1, 0], dentro: inf }); T.cilindro({ r: 0.06, h: 0.8, c: 'gris', en: [0, 2.5, 0], dentro: inf });
            const mango = T.caja({ t: [0.9, 0.12, 0.2], c: 'gris', en: [0, 2.9, 0], dentro: inf });
            T.linea([[-3.4, 0.4, 0.5], [-2.4, 0.4, 0.5], [-1.5, 1.2, 0.3]], { r: 0.05, c: 'gris' });
            T.etiqueta('inflador', { obj: inf, off: [0, 3.4, 0], cls: 'eje' });
            c.dib = () => {
              c.pz('esfera', { r: 1.8, c: 'b1', opac: 0.12, en: [0, 2, 0], sombra: false });
              c.mueve = gas(c, c.n, () => [-1.1, 1.1, 0.9, 3.1, -1.1, 1.1], () => 1);
              c.et(`${c.n} partículas · ${num(c.n / 12)} atm`, { en: [0, 4.3, 0], cls: 'grande' });
              c.et(c.n === 12 ? 'presión de partida' : `${num(c.n / 12)} veces los choques de antes`, { en: [0, 3.85, 0] });
            };
            T.toca(inf, () => {
              if (c.n >= 36) { T.dice('Ya está muy lleno: así basta.'); return; }
              c.n += 4; c.redib();
              T.anima(mango, { en: [0, 2.5, 0] }, 200).then(() => T.anima(mango, { en: [0, 2.9, 0] }, 300));
              T.dice('Entraron 4 partículas más: hay más choques contra la pared.');
            });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 2, 0], 700);
          },
          meta: { cumple: c => c.n >= 24, bien: 'El doble de partículas choca el doble de veces contra la pared: la presión se duplicó. La presión es el empuje de todos esos choques.', resuelve(c) { c.n = 24; c.redib(); } },
        },
        9: {
          invita: 'El gas ocupa 12 litros a 1 atm. Arrastra el émbolo hacia abajo y mira la presión. Llévalo hasta que la presión sea 4 atm. ¿Qué volumen quedó?',
          pon(T, c) {
            c.V = 12;
            const alto = v => 0.3 + v * 0.28;
            T.cilindro({ r: 1.3, h: 3.8, c: 'b1', opac: 0.12, en: [0, 2.0, 0], sombra: false });
            const emb = T.grupo({ en: [0, alto(12), 0] });
            T.cilindro({ r: 1.25, h: 0.22, c: 'gris', metal: 0.5, dentro: emb }); T.cilindro({ r: 0.1, h: 1.2, c: 'gris', en: [0, 0.7, 0], dentro: emb });
            T.caja({ t: [0.9, 0.18, 0.3], c: 'a', en: [0, 1.35, 0], dentro: emb, redondo: 0.4 });
            c.dib = () => {
              const P = 12 / c.V;
              c.mueve = gas(c, 14, () => [-0.95, 0.95, 0.4, alto(c.V) - 0.2, -0.95, 0.95], () => 1);
              c.et(`${c.V} L · ${num(P)} atm`, { en: [2.8, 3.4, 0], cls: 'grande' });
              c.et(`presión × volumen = ${num(P)} × ${c.V} = 12`, { en: [2.8, 2.85, 0] });
              // los puntos medidos en una gráfica P contra V
              c.tz('linea', [[-4.8, 0.4, -1.5], [-1.9, 0.4, -1.5]], { r: 0.02, c: 'gris' });
              c.tz('linea', [[-4.8, 0.4, -1.5], [-4.8, 3.6, -1.5]], { r: 0.02, c: 'gris' });
              c.tz('tubo', [2, 3, 4, 6, 8, 10, 12].map(v => [-4.8 + v * 0.24, 0.4 + 12 / v * 0.5, -1.5]), { r: 0.025, c: 'gris', opac: 0.5 });
              c.pz('esfera', { r: 0.12, c: 'd', brillo: true, en: [-4.8 + c.V * 0.24, 0.4 + P * 0.5, -1.5] });
              c.et('P', { en: [-4.8, 3.9, -1.5], cls: 'eje' }); c.et('V', { en: [-1.6, 0.4, -1.5], cls: 'eje' });
            };
            T.arrastra(emb, { eje: 'y', de: 2, a: 12, paso: 1, valor: 12, nombre: 'Volumen', texto: v => `${v} L`, mapa: alto, al: v => { c.V = v; c.redib(); } });
            c.redib(); T.camara([-0.8, 5, 9], [-0.8, 1.9, 0], 700);
          },
          meta: { cumple: c => c.V === 3, bien: 'A la cuarta parte del volumen, 3 L, las partículas chocan cuatro veces más seguido: 4 atm. Y 3 × 4 = 12, el mismo producto. Menos volumen, más presión.', resuelve(c) { c.V = 3; c.redib(); } },
        },
        14: {
          invita: 'Un globo con aire baja con un buzo. Mueve el mando de la profundidad y mira la presión y el tamaño del globo. Bájalo hasta que quede en la tercera parte.',
          pon(T, c) {
            c.prof = 0; c.y = 3.3;
            T.caja({ t: [4, 4, 2.6], c: 'b', opac: 0.18, en: [0, 2, 0], sombra: false });
            const globo = T.esfera({ r: 0.9, c: 'd', opac: 0.75, en: [0, 3.3, 0] });
            T.cada(() => { globo.position.y += (c.y - globo.position.y) * 0.06; const s = Math.cbrt(24 / (1 + c.prof / 10) / 24); globo.scale.x += (s - globo.scale.x) * 0.08; globo.scale.y = globo.scale.z = globo.scale.x; });
            c.dib = () => {
              const P = 1 + c.prof / 10, V = 24 / P;
              c.y = 3.3 - c.prof * 0.08;
              [0, 10, 20, 30].forEach(m => c.pz('caja', { t: [0.3, 0.03, 0.03], c: 'gris', en: [-2.15, 3.3 - m * 0.08, 1.3] }));
              c.et(`${c.prof} m de profundidad`, { en: [-3.6, c.y, 1.3], cls: 'num' });
              c.et(`presión: 1 del aire + ${c.prof / 10} del agua = ${num(P)} atm`, { en: [0, 4.6, 0], cls: 'grande' });
              c.et(`globo: 24 ÷ ${num(P)} = ${num(V)} L`, { en: [0, 4.15, 0] });
            };
            c.mando({ nombre: 'Profundidad', de: 0, a: 30, paso: 10, valor: 0, x: [-3, 3], c: 'b', texto: v => `${v} m`, al: v => { c.prof = v; } });
            c.redib(); T.camara([0, 4.5, 9], [0, 2.2, 0], 700);
          },
          meta: { cumple: c => c.prof === 20, bien: 'A 20 m hay 3 atm, una del aire y dos del agua: el globo queda en la tercera parte, 8 L. Presión por volumen sigue dando 24. Al subir pasa al revés: el aire se expande.', resuelve(c) { c.prof = 20; c.redib(); } },
        },
        18: {
          invita: 'El globo tiene 4 litros a 200 K. Mueve el mando de la temperatura y mira el volumen. Haz que el globo llegue a 6 litros.',
          pon(T, c) {
            c.K = 200;
            T.caja({ t: [2.4, 0.4, 2.4], c: 'gris', en: [0, 0.2, 0], redondo: 0.2 });
            T.cono({ r: 0.4, h: 0.6, c: 'oro', brillo: true, en: [0, 0.7, 0] });
            c.dib = () => {
              const V = c.K / 50, r = 1.0 * Math.cbrt(V / 4);
              c.pz('esfera', { r, c: 'd', opac: 0.3, en: [0, 1.3 + r, 0], sombra: false });
              const lado = r * 0.6;
              c.mueve = gas(c, 12, () => [-lado, lado, 1.3 + r - lado, 1.3 + r + lado, -lado, lado], () => c.K / 200);
              c.et(`${c.K} K = ${c.K - 273} °C`, { en: [-3, 3.6, 0], cls: 'grande' });
              c.et(`${num(V)} L`, { en: [3, 3.6, 0], cls: 'grande' });
              c.et(`volumen ÷ kelvin = ${num(V)} ÷ ${c.K} = 0.02`, { en: [0, 4.4, 0] });
            };
            c.mando({ nombre: 'Temperatura', de: 100, a: 400, paso: 50, valor: 200, x: [-3, 3], c: 'oro', texto: v => `${v} K`, al: v => { c.K = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 2, 0], 700);
          },
          meta: { cumple: c => c.K === 300, bien: 'A 300 K el globo tiene 6 L: 4/200 = 6/300. Volumen y kelvin crecen en proporción. En Celsius no sirve: 300 K son apenas 27 °C.', resuelve(c) { c.K = 300; c.redib(); } },
        },
        22: {
          invita: 'Esta lata cerrada no puede crecer. Está a 2 atm y 300 K. Calienta con el mando y mira el medidor. Lleva la presión hasta 3 atm.',
          pon(T, c) {
            c.K = 300;
            T.cono({ r: 0.5, h: 0.6, c: 'oro', brillo: true, en: [0, 0.3, 0] });
            T.cilindro({ r: 1.1, h: 2.4, c: 'gris', metal: 0.6, opac: 0.35, en: [0, 1.85, 0], sombra: false });
            const reloj = T.cilindro({ r: 0.55, h: 0.12, c: 'blanco', en: [2.2, 2.6, 0], rot: [Math.PI / 2, 0, 0] });
            const aguja = T.caja({ t: [0.06, 0.45, 0.04], c: 'n', en: [2.2, 2.6, 0.08] });
            T.etiqueta('medidor', { obj: reloj, off: [0, 0.85, 0], cls: 'eje' });
            T.cada(() => { const meta = -((2 * c.K / 300) - 2) * 1.2 + 0.6; aguja.rotation.z += (meta - aguja.rotation.z) * 0.1; });
            c.dib = () => {
              const P = 2 * c.K / 300;
              c.mueve = gas(c, 14, () => [-0.75, 0.75, 0.85, 2.85, -0.75, 0.75], () => Math.sqrt(c.K / 300) * 1.3);
              c.et(`${c.K} K · ${num(P)} atm`, { en: [0, 3.9, 0], cls: 'grande' });
              c.et(`los kelvin se multiplicaron por ${num(c.K / 300)}; la presión, también`, { en: [0, 3.4, 0] });
            };
            c.mando({ nombre: 'Temperatura', de: 200, a: 450, paso: 50, valor: 300, x: [-3, 3], c: 'oro', texto: v => `${v} K`, al: v => { c.K = v; } });
            c.redib(); T.camara([0.6, 5, 8], [0.6, 1.8, 0], 700);
          },
          meta: { cumple: c => c.K === 450, bien: 'A 450 K los kelvin son 1.5 veces los de antes, y la presión también: 2 × 1.5 = 3 atm. Con el volumen fijo, la presión sigue a los kelvin. Por eso una lata no se arroja al fuego.', resuelve(c) { c.K = 450; c.redib(); } },
        },
      },
      'icf-cn-gases-2': {
        5: {
          invita: 'La jarra tiene 3 litros de bebida y cada punto es un gramo de panela. Echa panela con el mando y mira cuánto le toca a cada litro. Busca que a cada litro le toquen 7 gramos.',
          pon(T, c) {
            c.gr = 0;
            c.dib = () => {
              const fs = [jarra(c, -2.6, 3, c.gr)];
              [0.6, 2.4, 4.2].forEach(x => fs.push(jarra(c, x, 1, c.gr / 3, { r: 0.65 })));
              c.mueve = junta(...fs);
              c.et(`${c.gr} g en 3 L`, { en: [-2.6, 2.8, 0], cls: 'grande' });
              c.et(`a cada litro: ${c.gr} ÷ 3 = ${num(c.gr / 3)} g/L`, { en: [2.4, 1.6, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Panela', de: 0, a: 30, paso: 3, valor: 0, x: [-3, 3], c: 'c', texto: v => `${v} g`, al: v => { c.gr = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.gr === 21, bien: '21 g en 3 L: a cada litro le tocan 21 ÷ 3 = 7 g. Eso es la concentración: 7 g/L, gramos por cada litro.', resuelve(c) { c.gr = 21; c.redib(); } },
        },
        9: {
          invita: 'En la jarra hay 16 g de soluto. Mueve el mando del agua para cambiar los litros de disolución y mira cómo se separan los puntos. Déjala a 4 g/L.',
          pon(T, c) {
            c.L = 2;
            c.dib = () => {
              c.mueve = jarra(c, 0, c.L, 16, { r: 1.1, vaso: 2.8 });
              c.et(`16 g ÷ ${c.L} L = ${num(16 / c.L)} g/L`, { en: [0, 3.5, 0], cls: 'grande' });
              c.et('los gramos de soluto no cambian', { en: [0, 3.05, 0] });
            };
            c.mando({ nombre: 'Litros de disolución', de: 1, a: 4, paso: 1, valor: 2, x: [-3, 3], c: 'b', texto: v => `${v} L`, al: v => { c.L = v; } });
            c.redib(); T.camara([0, 4.8, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.L === 4, bien: '16 g en 4 L dan 4 g/L: el soluto es el mismo, pero repartido en más litros. Mucho soluto no es lo mismo que concentrado.', resuelve(c) { c.L = 4; c.redib(); } },
        },
        15: {
          invita: 'Este litro tiene 12 g/L. Agrega agua con el mando hasta bajarlo a 4 g/L. Fíjate cuánta agua agregaste y cuántos litros quedaron.',
          pon(T, c) {
            c.a = 0;
            c.dib = () => {
              const V = 1 + c.a;
              c.mueve = jarra(c, 0, V, 12, { r: 1.05, vaso: 3.3 });
              c.et(`agregaste ${num(c.a)} L · ahora hay ${num(V)} L`, { en: [0, 3.9, 0], cls: 'grande' });
              c.et(`12 g ÷ ${num(V)} L = ${num(12 / V)} g/L`, { en: [0, 3.45, 0] });
            };
            c.mando({ nombre: 'Agua agregada', de: 0, a: 4, paso: 0.5, valor: 0, x: [-3, 3], c: 'b', texto: v => `${v} L`, al: v => { c.a = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.a === 2, bien: 'Los 12 g llenan 3 L a 4 g/L. Como ya había 1 L, agregaste 2 L, no 3. El soluto no se gasta: solo se reparte en más volumen.', resuelve(c) { c.a = 2; c.redib(); } },
        },
        24: {
          invita: 'Un litro a 10 g/L y otro a 4 g/L. Toca las dos jarras para verterlas en la del medio. Antes de tocar, piensa: ¿la mezcla quedará más concentrada que las dos o entre ellas?',
          pon(T, c) {
            c.v = [false, false];
            [-3.2, 3.2].forEach((x, k) => {
              const z = T.cilindro({ r: 0.95, h: 1.4, c: 'blanco', opac: 0.04, en: [x, 0.7, 0], sombra: false });
              T.toca(z, () => { if (c.v[k]) return; c.v[k] = true; c.redib(); T.dice(k ? 'Vertiste 1 L con 4 g.' : 'Vertiste 1 L con 10 g.'); });
            });
            c.dib = () => {
              const g = (c.v[0] ? 10 : 0) + (c.v[1] ? 4 : 0), L = c.v.filter(Boolean).length;
              c.mueve = junta(jarra(c, -3.2, c.v[0] ? 0 : 1, c.v[0] ? 0 : 10, { vaso: 1 }), jarra(c, 3.2, c.v[1] ? 0 : 1, c.v[1] ? 0 : 4, { vaso: 1 }), jarra(c, 0, L, g, { r: 1.05, vaso: 1.6 }));
              if (!c.v[0]) c.et('10 g/L', { en: [-3.2, 1.6, 0], cls: 'num' });
              if (!c.v[1]) c.et('4 g/L', { en: [3.2, 1.6, 0], cls: 'num' });
              c.et(L ? `${g} g en ${L} L = ${num(g / L)} g/L` : 'jarra vacía', { en: [0, 2.4, 0], cls: 'grande' });
            };
            c.redib(); T.camara([0, 5, 8], [0, 0.9, 0], 700);
          },
          meta: { cumple: c => c.v[0] && c.v[1], bien: '10 + 4 = 14 g en 1 + 1 = 2 L: 7 g/L, entre las dos. Al mezclar se suman gramos con gramos y litros con litros; nunca se suman las concentraciones.', resuelve(c) { c.v = [true, true]; c.redib(); } },
        },
      },
    },
  };
})();
