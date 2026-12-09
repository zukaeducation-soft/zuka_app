// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tres-icf-cn-gases.js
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
;
//#archivo js/tres-icf-cn-herencia.js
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
;
//#archivo js/tres-icf-cn-indaga.js
// Maqueta 3D del mundo «Indagación Científica» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la
// mesa: dos rampas con carritos para comparar (cambiar una sola cosa), un resorte con pesas y su regla (los papeles de las
// variables), tres matas con y sin abono (el grupo de control), una gráfica de barras para seguir la tendencia, una pelota
// que rebota y anota cada ensayo (repetir) y un día de sol con helados y piscina (ir juntos no es causar).
TRES.escenas['icf-cn-indaga'] = {
  titulo: 'Rampas, resorte, matas, datos y ensayos en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { altB: 3, cargaB: 2, pesas: 1, control: false, toques: 0, pred: 20, ensayos: 0, sol: 20 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = g => T.caja({ t: [10.4, 0.3, 5], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- rampas A y B: altura en «tablas» (0.6 de alto cada una) y carga en bloques sobre el carrito ---
    const ramp = c.ramp = T.grupo();
    mesa(ramp);
    const rampa = (z, col) => {
      const g = T.grupo({ en: [0.5, 0, z], dentro: ramp });
      T.caja({ t: [4, 0.12, 1.1], c: 'n1', en: [-2, 0.06, 0], dentro: g, redondo: 0.3 });
      const carro = T.grupo({ en: [-3.4, 0.12, 0], dentro: g });
      T.caja({ t: [0.7, 0.3, 0.5], c: col, en: [0, 0.3, 0], dentro: carro, redondo: 0.25 });
      [[-0.22, -0.27], [0.22, -0.27], [-0.22, 0.27], [0.22, 0.27]].forEach(([x, zz]) => T.cilindro({ r: 0.11, h: 0.07, c: 'n', en: [x, 0.11, zz], rot: [Math.PI / 2, 0, 0], dentro: carro }));
      const carga = [0, 1, 2].map(k => T.caja({ t: [0.26, 0.18, 0.4], c: 'gris', en: [-0.15 + (k % 2) * 0.3, 0.55 + Math.floor(k / 2) * 0.2, 0], dentro: carro, redondo: 0.2 }));
      const pilar = T.caja({ t: [0.3, 1, 0.3], c: 'gris', dentro: ramp });
      // regla de piso: hasta dónde rueda se mide igual en las dos
      T.caja({ t: [4.2, 0.02, 0.08], c: 'blanco', en: [2.8, 0.02, z + 0.7], dentro: ramp, sombra: false });
      return { g, carga, pilar, z };
    };
    c.rA = rampa(-1.3, 'a'); c.rB = rampa(1.3, 'c');
    T.etiqueta('A', { obj: ancla(ramp, [-4.6, 0.3, -1.3]), cls: 'grande' });
    T.etiqueta('B', { obj: ancla(ramp, [-4.6, 0.3, 1.3]), cls: 'grande' });
    c.eRamp = T.etiqueta('', { obj: ancla(ramp, [0, 3.8, 0]), cls: 'grande' });
    const ponRampa = (r, alt, carga) => {
      const H = alt * 0.6, th = Math.asin(H / 4);
      r.g.rotation.z = -th;
      r.pilar.scale.y = H; r.pilar.position.set(0.5 - 4 * Math.cos(th) + 0.2, H / 2, r.z);
      r.carga.forEach((b, k) => T.ver(b, k < carga));
    };

    // --- resorte con pesas de 1 kg; cada pesa lo estira 3 cm (1 cm = 0.15 de escena) ---
    const res = c.res = T.grupo();
    mesa(res);
    T.caja({ t: [0.2, 4.6, 0.2], c: 'gris', en: [-1.6, 2.3, 0], dentro: res });
    T.caja({ t: [1.8, 0.16, 0.24], c: 'gris', en: [-0.8, 4.5, 0], dentro: res });
    c.resorte = T.grupo({ en: [0, 4.45, 0], dentro: res });
    const hel = []; for (let k = 0; k <= 140; k++) { const u = k / 140; hel.push([0.22 * Math.cos(u * 16 * Math.PI), -u, 0.22 * Math.sin(u * 16 * Math.PI)]); }
    T.tubo(hel, { r: 0.03, c: 'blanco', dentro: c.resorte, seg: 280 });
    c.colgadas = [0, 1, 2, 3, 4].map(() => T.cilindro({ r: 0.32, h: 0.22, c: 'n1', dentro: res }));
    // regla junto al resorte: el 0 está donde termina el resorte sin pesas
    const Y0 = 4.45 - 1.2;
    T.caja({ t: [0.3, 2.6, 0.06], c: 'a1', en: [0.9, Y0 - 1.2, 0], dentro: res });
    for (let cm = 0; cm <= 15; cm++) T.caja({ t: [cm % 5 ? 0.12 : 0.24, 0.015, 0.02], c: 'n', en: [0.8, Y0 - cm * 0.15, 0.04], dentro: res, sombra: false });
    [0, 5, 10, 15].forEach(cm => T.etiqueta(`${cm} cm`, { obj: ancla(res, [1.45, Y0 - cm * 0.15, 0]), cls: 'num' }));
    c.marca = T.caja({ t: [0.5, 0.03, 0.04], c: 'd', en: [0.65, Y0, 0.08], dentro: res, sombra: false });
    T.etiqueta('independiente: las pesas, tú las cambias', { obj: ancla(res, [-3.2, 3.6, 0]), cls: 'num' });
    T.etiqueta('dependiente: lo que se estira, se mide', { obj: ancla(res, [-3.2, 3.0, 0]), cls: 'num' });
    T.etiqueta('controlada: el mismo resorte', { obj: ancla(res, [-3.2, 2.4, 0]), cls: 'num' });
    c.eRes = T.etiqueta('', { obj: ancla(res, [3.2, 2.2, 0]), cls: 'grande' });

    // --- matas: dos con abono y una sin abono, en el mismo suelo, con la misma agua y la misma luz ---
    const mat = c.mat = T.grupo();
    mesa(mat);
    c.matas = [[-3, 1, 1.5], [0, 0, 1.1], [3, 1, 1.55]].map(([x, abono, alto], k) => {
      const g = T.grupo({ en: [x, 0, 0], dentro: mat });
      T.cilindro({ r: 0.55, r2: 0.42, h: 0.8, c: 'n1', en: [0, 0.4, 0], dentro: g });
      T.cilindro({ r: 0.05, h: alto, c: 'c', en: [0, 0.8 + alto / 2, 0], dentro: g });
      [0, 1, 2].forEach(j => T.esfera({ r: 0.22, c: 'd', esc: [1.3, 0.5, 0.8], en: [(j % 2 ? 0.2 : -0.2), 0.9 + alto * (0.4 + j * 0.25), 0], rot: [0, j, 0], dentro: g }));
      if (abono) T.caja({ t: [0.35, 0.45, 0.2], c: 'b', en: [0.7, 0.23, 0.2], dentro: g, redondo: 0.3 });
      T.etiqueta(abono ? 'con abono' : 'sin abono', { obj: g, off: [0, -0.35, 0.8], cls: 'num' });
      g.userData.k = k;
      return g;
    });
    c.eMat = T.etiqueta('', { obj: ancla(mat, [0, 3.8, 0]), cls: 'grande' });

    // --- gráfica de barras: temperatura de un vaso al sol cada 10 minutos (1 °C = 0.1 de alto) ---
    const bar = c.bar = T.grupo();
    mesa(bar);
    const O = T.grupo({ en: [-4, 0.3, 0], dentro: bar });
    T.ejes({ x: [0, 8], y: [0, 3.6], dentro: O, numeros: false, marcas: false });
    for (let g = 10; g <= 35; g += 5) T.caja({ t: [7.6, 0.012, 0.02], c: 'gris', en: [0, 0.3 + g * 0.1, -0.35], dentro: bar, sombra: false });
    [10, 20, 30].forEach(g => T.etiqueta(`${g} °C`, { obj: ancla(bar, [-4.6, 0.3 + g * 0.1, 0]), cls: 'num' }));
    [[20, 0], [24, 10], [28, 20]].forEach(([g, m], k) => { const b = T.caja({ t: [1.1, 1, 0.6], c: 'a', dentro: bar, redondo: 0.1 }); b.scale.y = g * 0.1; b.position.set(-3 + k * 1.9, 0.3 + g * 0.05, 0); T.etiqueta(`${m} min`, { obj: ancla(bar, [-3 + k * 1.9, 0, 0.7]), cls: 'num' }); });
    c.bPred = T.caja({ t: [1.1, 1, 0.6], c: 'c', dentro: bar, redondo: 0.1 });
    T.etiqueta('30 min', { obj: ancla(bar, [2.7, 0, 0.7]), cls: 'num' });
    c.eBar = T.etiqueta('', { obj: ancla(bar, [0, 4.4, 0]), cls: 'grande' });

    // --- ensayos: una pelota que rebota; cada rebote se anota como una barrita ---
    const ens = c.ens = T.grupo();
    mesa(ens);
    const DATOS = [44, 61, 43, 45, 44];
    c.pelota = T.esfera({ r: 0.3, c: 'b', en: [-3, 3.5, 0], dentro: ens });
    T.caja({ t: [0.08, 4, 0.5], c: 'a1', en: [-3.7, 2, 0], dentro: ens, etq: 'regla', etqOff: [0, 2.3, 0] });
    c.boton = T.cilindro({ r: 0.35, h: 0.2, c: 'd', en: [-1.5, 0.12, 1.6], dentro: ens, etq: 'repetir el ensayo', etqOff: [0, 0.5, 0] });
    c.notas = DATOS.map((v, k) => { const b = T.caja({ t: [0.6, 1, 0.5], c: v > 50 ? 'b' : 'a', dentro: ens, redondo: 0.12 }); b.scale.y = v * 0.04; b.position.set(0.4 + k * 0.9, v * 0.02, -0.5); return b; });
    c.eNotas = DATOS.map((v, k) => T.etiqueta(`${v} cm`, { obj: c.notas[k], off: [0, 0, 0.45], cls: 'num' }));
    c.eEns = T.etiqueta('', { obj: ancla(ens, [2.2, 3.4, 0]), cls: 'grande' });

    // --- un día de sol: suben los helados vendidos y la gente en la piscina ---
    const dia = c.dia = T.grupo();
    mesa(dia);
    c.astro = T.esfera({ r: 0.5, c: 'oro', brillo: true, en: [-3.6, 2, -1], dentro: dia });
    c.bHel = T.caja({ t: [1.2, 1, 0.8], c: 'b', dentro: dia, redondo: 0.1 });
    c.bPis = T.caja({ t: [1.2, 1, 0.8], c: 'c', dentro: dia, redondo: 0.1 });
    T.etiqueta('helados vendidos', { obj: ancla(dia, [0, 0, 1]), cls: 'num' });
    T.etiqueta('gente en la piscina', { obj: ancla(dia, [2.6, 0, 1]), cls: 'num' });
    c.eDia = T.etiqueta('', { obj: ancla(dia, [0.8, 4.2, 0]), cls: 'grande' });

    function pinta() {
      // rampas
      ponRampa(c.rA, 2, 1); ponRampa(c.rB, c.altB, c.cargaB);
      const dAlt = c.altB !== 2, dCar = c.cargaB !== 1;
      c.eRamp.texto(dAlt && dCar ? 'cambian dos cosas: no sabrías cuál fue' : dAlt ? 'solo cambia la altura' : dCar ? 'solo cambia la carga' : 'son iguales: no hay nada que comparar');
      // resorte
      const est = 3 * c.pesas, L = 1.2 + est * 0.15;
      c.resorte.scale.y = L;
      c.colgadas.forEach((p, k) => { T.ver(p, k < c.pesas); p.position.set(0, 4.45 - L - 0.13 - k * 0.24, 0); });
      c.marca.position.y = Y0 - est * 0.15;
      c.eRes.texto(`${c.pesas} ${c.pesas === 1 ? 'pesa' : 'pesas'} → ${est} cm`);
      // matas
      c.eMat.texto(c.control ? 'la mata sin abono: el control' : '¿con cuál comparas?');
      // barras
      c.bPred.scale.y = Math.max(0.01, c.pred * 0.1); c.bPred.position.set(2.7, 0.3 + c.pred * 0.05, 0);
      c.eBar.texto(`a los 30 min: ${c.pred} °C`);
      // ensayos
      c.notas.forEach((b, k) => T.ver(b, k < c.ensayos));
      const vistos = DATOS.slice(0, c.ensayos);
      c.eEns.texto(c.ensayos ? `ensayos: ${vistos.join(', ')}` : 'aún sin ensayos');
      // sol
      const k = (c.sol - 20) / 15;
      c.astro.position.y = 1.4 + k * 2.4;
      const hel = 20 + k * 60, pis = 10 + k * 50;
      c.bHel.scale.y = hel * 0.035; c.bHel.position.set(0, hel * 0.0175, 0);
      c.bPis.scale.y = pis * 0.035; c.bPis.position.set(2.6, pis * 0.0175, 0);
      c.eDia.texto(`${c.sol} °C · ${Math.round(hel)} helados · ${Math.round(pis)} bañistas`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['ramp', 'res', 'mat', 'bar', 'ens', 'dia'].forEach(n => T.ver(c[n], n === cual));
    c.ensaya = () => {
      if (c.ensayos >= DATOS.length) { T.dice('Ya hiciste los cinco ensayos.'); return; }
      const v = DATOS[c.ensayos]; c.ensayos++; c.pinta();
      c.pelota.position.y = 0.3;
      T.anima(c.pelota, { en: [-3, 0.3 + v * 0.06, 0] }, 500).then(() => T.anima(c.pelota, { en: [-3, 0.3, 0] }, 500));
      T.dice(`Rebotó ${v} cm.`);
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-indaga-1': {
      7: {
        invita: 'Quieres saber si la altura de la rampa cambia cuánto rueda el carrito. Las rampas A y B difieren en dos cosas: mueve los mandos de B hasta que solo cambie la altura.',
        pon(T, c) {
          c.muestra('ramp'); Object.assign(c, { altB: 3, cargaB: 2 }); c.pinta();
          T.camara([1, 6, 8.5], [-1, 0.8, 0], 700);
          const pa = T.esfera({ r: 0.18, c: 'blanco', en: [-4.4, 0.3, 2.2] });
          T.arrastra(pa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 3, nombre: 'Altura de B', texto: v => `${v} tablas`, mapa: v => -4.4 + (v - 1) * 0.6, al: v => { c.altB = v; c.pinta(); } });
          const pc = T.esfera({ r: 0.18, c: 'blanco', en: [0.6, 0.3, 2.2] });
          T.arrastra(pc, { eje: 'x', de: 1, a: 3, paso: 1, valor: 2, nombre: 'Carga de B', texto: v => `${v} ${v === 1 ? 'bloque' : 'bloques'}`, mapa: v => 0.6 + (v - 1) * 0.6, al: v => { c.cargaB = v; c.pinta(); } });
        },
        meta: { cumple: c => c.altB !== 2 && c.cargaB === 1, bien: 'Ahora la única diferencia es la altura. Si B rueda más lejos, sabrás que fue por la altura: se cambia una sola cosa y lo demás queda igual.', resuelve(c) { c.cargaB = 1; c.pinta(); } },
      },
      9: {
        invita: 'Cuelga pesas de 1 kg en el resorte con el mando y mira la regla. Busca cuántas pesas lo estiran 15 cm.',
        pon(T, c) {
          c.muestra('res'); c.pesas = 1; c.pinta();
          T.camara([0, 3.5, 8.5], [0, 2.4, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.4, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Pesas', texto: v => String(v), mapa: v => 2.4 + (v - 1) * 0.5, al: v => { c.pesas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pesas === 5, bien: 'Cinco pesas, 15 cm. Las pesas son la variable independiente, el estiramiento la dependiente que se mide, y el resorte, igual en cada prueba, la controlada.', resuelve(c) { c.pesas = 5; c.pinta(); } },
      },
      19: {
        invita: 'Tres matas iguales, en el mismo suelo y con la misma agua: dos llevan abono y una no. Toca la mata que te deja saber si el abono hizo algo.',
        pon(T, c) {
          c.muestra('mat'); Object.assign(c, { control: false, toques: 0 }); c.pinta();
          T.camara([0, 5, 8.5], [0, 1.2, 0], 700);
          c.matas.forEach(m => T.toca(m, () => {
            c.toques++;
            if (m.userData.k === 1) { c.control = true; c.pinta(); T.dice('Con esa comparas.'); }
            else T.dice('Esa lleva abono: es una de las que pones a prueba.');
          }));
        },
        meta: { cumple: c => c.control, bien: 'La mata sin abono es el grupo de control: es igual a las otras menos en lo que se prueba. Si las abonadas crecen más que ella, el abono hizo algo.', resuelve(c) { c.control = true; c.pinta(); } },
      },
    },
    'icf-cn-indaga-2': {
      7: {
        invita: 'Un vaso al sol marcó 20, 24 y 28 °C a los 0, 10 y 20 minutos. Sube la barra de los 30 minutos hasta donde la lleva la tendencia.',
        pon(T, c) {
          c.muestra('bar'); c.pred = 20; c.pinta();
          T.camara([0, 3, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.7, 2.5, 0.5] });
          T.arrastra(p, { eje: 'y', de: 20, a: 36, paso: 1, valor: 20, nombre: 'A los 30 minutos', texto: v => `${v} °C`, mapa: v => 0.3 + v * 0.1 + 0.15, al: v => { c.pred = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pred === 32, bien: 'Sube 4 °C cada 10 minutos: $28 + 4 = 32$ °C. La tendencia es hacia dónde van todos los datos, no un dato suelto.', resuelve(c) { c.pred = 32; c.pinta(); } },
      },
      19: {
        invita: 'Una pelota se suelta siempre desde la misma altura. Toca el botón verde para repetir el ensayo varias veces y mira los rebotes anotados.',
        pon(T, c) {
          c.muestra('ens'); c.ensayos = 0; c.pinta();
          T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          T.toca(c.boton, () => c.ensaya());
        },
        meta: { cumple: c => c.ensayos >= 3, bien: 'Con varios ensayos salta a la vista que 61 cm no se parece a los demás: algo falló en esa medida. Una sola medida no muestra su error; repetir, sí.', resuelve(c) { c.ensayos = 3; c.pinta(); } },
      },
      23: {
        invita: 'Mueve el sol con el mando, del día fresco al más caluroso, y mira las dos barras: helados vendidos y gente en la piscina.',
        pon(T, c) {
          c.muestra('dia'); c.sol = 20; c.pinta();
          T.camara([0, 4.5, 9], [0.6, 1.8, 0], 700);
          T.arrastra(c.astro, { eje: 'y', de: 20, a: 35, paso: 5, valor: 20, nombre: 'Temperatura del día', texto: v => `${v} °C`, mapa: v => 1.4 + (v - 20) / 15 * 2.4, al: v => { c.sol = v; c.pinta(); } });
        },
        meta: { cumple: c => c.sol === 35, bien: 'Las dos barras suben juntas, pero los helados no llevan gente a la piscina: las dos dependen del calor, una tercera variable. Ir juntos no es causar.', resuelve(c) { c.sol = 35; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-cn-materia.js
// Maqueta 3D del mundo «Materia y Mezclas» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Un laboratorio sobre
// la mesa: una caja con doce partículas que pasan de sólido a líquido y a gas, una olla con su curva de calentamiento, un
// tanque de agua con un bloque que flota o se hunde, dos jeringas, un embudo de decantar, un imán y un colador, una balanza
// con agua y sal, estaciones para separar en orden y vasos donde se disuelve un polvo hasta el máximo.
TRES.escenas['icf-cn-materia'] = (() => {
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));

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
  const estado = T => (T < 0 ? 'sólido' : T < 100 ? 'líquido' : 'gas');
  // Curva de calentamiento: temperatura tras cada toque de la llama (dos tramos planos: fusión a 0 °C y ebullición a 100 °C).
  const CURVA = [-20, -10, 0, 0, 0, 20, 40, 60, 80, 100, 100, 100];
  // Un vaso con agua: polvo disuelto (puntos que se mueven) y lo que no cabe, en el fondo.
  function vaso(c, x, op) {
    const alto = op.alto || 2.2, r = op.r || 1.2;
    c.pz('cilindro', { r: r + 0.06, h: alto + 0.5, c: 'b1', opac: 0.12, en: [x, (alto + 0.5) / 2, 0], sombra: false });
    c.pz('cilindro', { r, h: alto, c: 'b', opac: 0.22, en: [x, alto / 2 + 0.03, 0], sombra: false });
    const ps = Array.from({ length: Math.round(op.disuelto / (op.porPunto || 2)) }, () => c.pz('esfera', { r: 0.08, c: 'blanco', sombra: false, en: [x, 1, 0] }));
    const nf = Math.round(op.fondo / (op.porPunto || 2));
    for (let k = 0; k < nf; k++) { const a = k * 2.4, rr = 0.15 * Math.sqrt(k); c.pz('caja', { t: [0.16, 0.16, 0.16], c: 'blanco', en: [x + rr * Math.cos(a), 0.12 + 0.05 * (k % 3), rr * Math.sin(a) * 0.8] }); }
    let reloj = 0;
    return (t, dt) => { reloj += dt * (op.rapido ? 3 : 1); ps.forEach((o, k) => rebota(o, k, reloj * 2, [x - r * 0.7, x + r * 0.7, 0.2, alto - 0.1, -r * 0.7, r * 0.7])); };
  }

  return {
    titulo: 'Materia y mezclas en 3D: arrastra para girar, toca los aparatos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.escena(() => { c.mueve = vaso(c, 0, { disuelto: 20, fondo: 0 }); });
      return c;
    },
    actos: {
      'icf-cn-materia-1': {
        5: {
          invita: 'En esta caja hay doce partículas de agua. Mueve el mando de la temperatura de lo más frío a lo más caliente. ¿Cambian las partículas o solo cómo se mueven?',
          pon(T, c) {
            c.temp = -20; c.vistos = { 'sólido': true };
            c.dib = () => {
              c.pz('caja', { t: [3.4, 2.8, 2.4], c: 'b1', opac: 0.1, en: [0, 1.45, 0], sombra: false });
              const ps = Array.from({ length: 12 }, (_, k) => c.pz('esfera', { r: 0.26, c: 'b', en: [0, 0.4, 0] }));
              const est = estado(c.temp);
              let reloj = 0;
              c.mueve = (t, dt) => {
                reloj += dt;
                ps.forEach((o, k) => {
                  if (est === 'sólido') o.position.set(-0.85 + (k % 4) * 0.57 + 0.04 * Math.sin(t * 9 + k), 0.35 + Math.floor(k / 8) * 0.55 + 0.04 * Math.cos(t * 8 + k), -0.3 + (Math.floor(k / 4) % 2) * 0.6);
                  else if (est === 'líquido') rebota(o, k, reloj * (0.8 + c.temp / 80), [-1.4, 1.4, 0.3, 0.95, -0.9, 0.9]);
                  else rebota(o, k, reloj * (2.5 + c.temp / 60), [-1.45, 1.45, 0.3, 2.6, -0.95, 0.95]);
                });
              };
              c.et(`${c.temp} °C · ${est}`, { en: [0, 3.4, 0], cls: 'grande' });
              c.et(est === 'sólido' ? 'juntas, vibran en su puesto' : est === 'líquido' ? 'juntas, pero resbalan' : 'separadas y libres', { en: [0, 3.0, 0] });
              c.et('12 partículas', { en: [2.4, 0.4, 1.3], cls: 'num' });
            };
            c.mando({ nombre: 'Temperatura', de: -20, a: 140, paso: 20, valor: -20, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; c.vistos[estado(v)] = true; } });
            c.redib(); T.camara([0, 5.5, 8], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.vistos['líquido'] && c.vistos.gas, bien: 'Son las mismas doce partículas: en el sólido vibran en su puesto, en el líquido resbalan y en el gas vuelan separadas. Cambia el movimiento, no las partículas.', resuelve(c) { c.vistos = { 'sólido': true, 'líquido': true, gas: true }; } },
        },
        11: {
          invita: 'La olla tiene hielo a −20 °C. Toca la llama varias veces para darle energía y mira el termómetro y la gráfica. ¿Hay toques en los que la temperatura no sube?',
          pon(T, c) {
            c.E = 0; c.planos = 0;
            const llama = T.cono({ r: 0.5, h: 0.9, c: 'oro', brillo: true, en: [2.4, 0.5, 0.6] });
            T.etiqueta('llama', { obj: llama, off: [0, 0.85, 0], cls: 'eje' });
            c.dib = () => {
              const Tt = CURVA[c.E], gx = E => -4.6 + E * 0.33, gy = Tt_ => 0.6 + (Tt_ + 20) / 120 * 2.8;
              // gráfica: energía (abajo) contra temperatura (al lado)
              c.tz('linea', [[-4.7, 0.6, -2], [-0.6, 0.6, -2]], { r: 0.02, c: 'gris' });
              c.tz('linea', [[-4.7, 0.6, -2], [-4.7, 3.6, -2]], { r: 0.02, c: 'gris' });
              c.et('temperatura', { en: [-4.7, 3.9, -2], cls: 'eje' }); c.et('energía', { en: [-1.4, 0.3, -2], cls: 'eje' });
              const pts = CURVA.slice(0, c.E + 1).map((v, E) => [gx(E), gy(v), -2]);
              pts.forEach(p => c.pz('esfera', { r: 0.08, c: 'b', en: p }));
              if (pts.length > 1) c.tz('linea', pts, { r: 0.035, c: 'b' });
              // olla con su contenido
              c.pz('cilindro', { r: 1.1, h: 1.2, c: 'gris', metal: 0.6, opac: 0.45, en: [2.4, 1.55, 0.6] });
              const hielo = c.E <= 1 ? 6 : c.E <= 4 ? 4 - (c.E - 2) * 2 + 2 : 0;
              for (let k = 0; k < hielo; k++) c.pz('caja', { t: [0.4, 0.4, 0.4], c: 'a1', opac: 0.8, en: [2.0 + (k % 3) * 0.42, 1.3 + Math.floor(k / 3) * 0.42, 0.4 + (k % 2) * 0.4] });
              if (c.E >= 2) c.pz('cilindro', { r: 1.0, h: 0.8, c: 'b', opac: c.E >= 11 ? 0.25 : 0.5, en: [2.4, 1.35, 0.6], sombra: false });
              const burb = c.E >= 9 ? Array.from({ length: 10 }, () => c.pz('esfera', { r: 0.08, c: 'blanco', opac: 0.7, sombra: false, en: [2.4, 1.2, 0.6] })) : [];
              c.mueve = t => burb.forEach((o, k) => o.position.set(2.4 + 0.7 * Math.cos(k * 2.1), 1.1 + ((t * 0.6 + k / 10) % 1) * 1.8, 0.6 + 0.6 * Math.sin(k * 2.1)));
              c.et(`${Tt} °C`, { en: [2.4, 3.2, 0.6], cls: 'grande' });
              c.et(c.E >= 2 && c.E <= 4 ? 'se derrite' : c.E >= 9 ? 'hierve' : c.E < 2 ? 'hielo' : 'agua', { en: [2.4, 2.7, 0.6] });
            };
            T.toca(llama, () => {
              if (c.E >= CURVA.length - 1) { T.dice('Sigue hirviendo a 100 °C mientras quede agua.'); return; }
              c.E++;
              const plano = CURVA[c.E] === CURVA[c.E - 1];
              if (plano) c.planos++;
              c.redib();
              T.dice(plano ? `Le diste energía y el termómetro sigue en ${CURVA[c.E]} °C.` : `Sube a ${CURVA[c.E]} °C.`);
            });
            c.redib(); T.camara([-0.8, 5.5, 8.5], [-0.8, 1.6, 0], 700);
          },
          meta: { cumple: c => c.planos >= 2, bien: 'Mientras el hielo se derrite, la energía se usa en soltar partículas y la temperatura se queda en 0 °C: ese es el tramo plano. Igual pasa al hervir, en 100 °C.', resuelve(c) { c.E = 4; c.planos = 2; c.redib(); } },
        },
        16: {
          invita: 'Este bloque ocupa 20 cm³. Mueve el mando de su masa y mira cuándo flota y cuándo se hunde. Haz que flote con la mitad de su cuerpo afuera del agua.',
          pon(T, c) {
            c.m = 30; c.y = 0.6;
            T.caja({ t: [4.2, 3, 2.6], c: 'b1', opac: 0.1, en: [0, 1.5, 0], sombra: false });
            T.caja({ t: [4, 2.4, 2.4], c: 'b', opac: 0.25, en: [0, 1.2, 0], sombra: false });
            const bloque = T.caja({ t: [1.2, 1.2, 1.2], c: 'c', en: [0, 0.6, 0], redondo: 0.1 });
            T.cada((t) => { bloque.position.y += (c.y - bloque.position.y) * 0.08; bloque.rotation.z = c.y > 1 ? Math.sin(t) * 0.04 : 0; });
            c.dib = () => {
              const d = c.m / 20, sup = 2.4, h = 1.2;
              c.y = d < 1 ? sup + h / 2 - d * h : d === 1 ? 1.4 : 0.66;
              c.et(`${c.m} g ÷ 20 cm³ = ${+d.toFixed(2)} g/cm³`, { en: [0, 3.9, 0], cls: 'grande' });
              c.et(d < 1 ? 'flota (el agua tiene 1)' : d === 1 ? 'igual al agua: queda suspendido' : 'se hunde (el agua tiene 1)', { en: [0, 3.4, 0] });
            };
            c.mando({ nombre: 'Masa del bloque', de: 2, a: 40, paso: 2, valor: 30, x: [-3, 3], c: 'c', texto: v => `${v} g`, al: v => { c.m = v; } });
            c.redib(); T.camara([0, 4.5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.m === 10, bien: '10 g en 20 cm³ da 0.5 g/cm³, la mitad de la densidad del agua: por eso flota con la mitad afuera. No importa cuánto pese, sino la masa comparada con el volumen.', resuelve(c) { c.m = 10; c.redib(); } },
        },
        24: {
          invita: 'Una jeringa tapada tiene aire y la otra, agua. Empuja los dos émbolos con el mando, hasta el fondo, y compara cuál se deja apretar.',
          pon(T, c) {
            c.p = 0;
            c.dib = () => {
              [['aire', 1.2, 0.55], ['agua', -1.2, 0.03]].forEach(([nom, z, k], j) => {
                const largo = 3.6 - c.p * k * 1.15;   // lo que queda de gas o de líquido
                c.pz('cilindro', { r: 0.55, h: 4, c: 'b1', opac: 0.14, en: [0.4, 1.2, z], rot: [0, 0, Math.PI / 2], sombra: false });
                c.pz('cilindro', { r: 0.12, h: 0.5, c: 'gris', en: [-1.85, 1.2, z], rot: [0, 0, Math.PI / 2] });
                c.pz('cilindro', { r: 0.5, h: 0.2, c: 'gris', en: [-1.5 + largo, 1.2, z], rot: [0, 0, Math.PI / 2] });
                c.pz('cilindro', { r: 0.1, h: 2.2, c: 'gris', en: [-0.4 + largo + 1.1, 1.2, z], rot: [0, 0, Math.PI / 2] });
                if (j) c.pz('cilindro', { r: 0.5, h: largo, c: 'b', opac: 0.35, en: [-1.6 + largo / 2, 1.2, z], rot: [0, 0, Math.PI / 2], sombra: false });
                const n = j ? 18 : 8, ps = Array.from({ length: n }, () => c.pz('esfera', { r: 0.12, c: j ? 'b' : 'a1', en: [-1, 1.2, z] }));
                c.mueve = ((ant) => (t, dt) => { if (ant) ant(t, dt); ps.forEach((o, i) => j ? o.position.set(-1.5 + (i % 9) * (largo - 0.2) / 8.5 + 0.03 * Math.sin(t * 6 + i), 1.05 + Math.floor(i / 9) * 0.3, z) : rebota(o, i, t, [-1.5, -1.6 + largo, 0.85, 1.55, z - 0.3, z + 0.3])); })(c.mueve);
                c.et(`${nom}: ${j ? '10 cm³ → casi 10' : `10 cm³ → ${+(10 * largo / 3.6).toFixed(1)}`} cm³`, { en: [-3.2, 1.9, z], cls: 'num' });
              });
            };
            c.mando({ nombre: 'Empuje', de: 0, a: 4, valor: 0, x: [-3, 3], c: 'gris', al: v => { c.p = v; } });
            c.redib(); T.camara([0, 5.5, 7.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.p === 4, bien: 'La de aire se apretó mucho: entre las partículas de un gas hay mucho espacio. La de agua casi no se movió: sus partículas ya están juntas. Ese hecho tumba la frase «se aprietan igual».', resuelve(c) { c.p = 4; c.redib(); } },
        },
      },
      'icf-cn-materia-2': {
        5: {
          invita: 'En este embudo hay agua y aceite, que no se mezclan y forman dos capas. Toca la llave de abajo para abrirla y mira cuál de los dos líquidos sale primero.',
          pon(T, c) {
            c.abierto = false; c.dib = null; c.limpia();
            T.cilindro({ r: 1, h: 2.6, c: 'b1', opac: 0.12, en: [0, 2.6, 0], sombra: false });
            T.cono({ r: 1, h: 0.8, c: 'b1', opac: 0.12, en: [0, 0.9, 0], rot: [Math.PI, 0, 0], sombra: false });
            const agua = T.cilindro({ r: 0.94, h: 1.1, c: 'b', opac: 0.5, en: [0, 1.9, 0], sombra: false });
            const aceite = T.cilindro({ r: 0.94, h: 0.9, c: 'd', opac: 0.6, en: [0, 2.9, 0], sombra: false });
            const ea = T.etiqueta('agua: más densa', { obj: agua, off: [1.9, 0, 0] }), eo = T.etiqueta('aceite: menos denso', { obj: aceite, off: [1.9, 0.2, 0] });
            const llave = T.caja({ t: [0.6, 0.18, 0.18], c: 'c', en: [0, 0.45, 0], redondo: 0.4 });
            T.etiqueta('llave', { obj: llave, off: [-0.8, 0, 0], cls: 'eje' });
            T.cilindro({ r: 0.75, h: 1.2, c: 'b1', opac: 0.12, en: [0, -0.0 + 0.6, 2.1], sombra: false });
            const abajo = T.cilindro({ r: 0.7, h: 1, c: 'b', opac: 0.5, en: [0, 0.05, 2.1], esc: [1, 0.02, 1], sombra: false });
            T.toca(llave, () => {
              if (c.abierto) { T.dice('Ya salió el agua; cierra cuando llegue el aceite y quedan separados.'); return; }
              c.abierto = true;
              T.anima(llave, { rot: [0, Math.PI / 2, 0] }, 300);
              T.anima(agua, { esc: [1, 0.02, 1], en: [0, 1.4, 0] }, 2600);
              T.anima(aceite, { en: [0, 1.85, 0] }, 2600);
              T.anima(abajo, { esc: [1, 1, 1], en: [0, 0.55, 2.1] }, 2600);
              ea.ver(false); eo.texto('aceite: queda arriba');
              T.dice('Sale primero el agua, la de abajo: es la más densa. El aceite se queda.');
            });
            T.camara([2.5, 5, 7.5], [0, 1.6, 0.6], 700);
          },
          meta: { cumple: c => c.abierto, bien: 'Salió primero el agua: es la más densa y quedó abajo. Así se separan dos líquidos que no se mezclan: decantando.', resuelve(c) { c.abierto = true; } },
        },
        11: {
          invita: 'En la bandeja hay clavitos de hierro, granos de arroz y harina revueltos. Toca el imán y luego el colador, y mira qué saca cada uno.',
          pon(T, c) {
            c.iman = false; c.colador = false;
            T.caja({ t: [4, 0.15, 2.8], c: 'n1', en: [0, 0.1, 0], redondo: 0.3 });
            const iman = T.grupo({ en: [3.9, 2.6, 0] });
            T.caja({ t: [1.4, 0.5, 0.5], c: 'a', dentro: iman }); [-0.5, 0.5].forEach(x => T.caja({ t: [0.4, 0.8, 0.5], c: 'gris', en: [x, -0.6, 0], dentro: iman }));
            T.etiqueta('imán', { obj: iman, off: [0, 0.7, 0], cls: 'eje' });
            const col = T.grupo({ en: [-3.9, 2.4, 0] });
            T.toro({ r: 0.8, grosor: 0.07, c: 'gris', rot: [Math.PI / 2, 0, 0], dentro: col });
            T.cilindro({ r: 0.78, r2: 0.3, h: 0.6, c: 'gris', opac: 0.35, en: [0, -0.3, 0], dentro: col });
            T.etiqueta('colador', { obj: col, off: [0, 0.7, 0], cls: 'eje' });
            c.dib = () => {
              c.pz('caja', { t: [3.6, 0.12, 2.4], c: 'blanco', opac: 0.75, en: [0, 0.22, 0] });
              for (let k = 0; k < 10; k++) c.pz('cilindro', { r: 0.04, h: 0.5, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, k], en: c.iman ? [3.4 + 0.9 * rnd(k, 1), 1.85, -0.3 + 0.6 * rnd(k, 2)] : [-1.6 + 3.2 * rnd(k, 3), 0.33, -1 + 2 * rnd(k, 4)] });
              for (let k = 0; k < 14; k++) c.pz('esfera', { r: 0.09, esc: [1.8, 1, 1], c: 'blanco', rot: [0, k, 0], en: c.colador ? [-3.9 - 0.4 + 0.8 * rnd(k, 5), 2.2, -0.4 + 0.8 * rnd(k, 6)] : [-1.6 + 3.2 * rnd(k, 7), 0.34, -1 + 2 * rnd(k, 8)] });
              c.et(c.iman && c.colador ? 'en la bandeja solo queda la harina' : 'clavitos, arroz y harina', { en: [0, 3.4, 0], cls: 'grande' });
            };
            T.toca(iman, () => { c.iman = true; c.redib(); T.dice('El imán atrajo los clavitos de hierro: la harina y el arroz no se pegan.'); });
            T.toca(col, () => { c.colador = true; c.redib(); T.dice('El colador retuvo el arroz, que es grande; la harina, fina, pasa.'); });
            c.redib(); T.camara([0, 6, 8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.iman && c.colador, bien: 'El imán sacó el hierro porque lo atrae; el colador retuvo el arroz porque es grande. Cada método aprovecha una diferencia entre las sustancias.', resuelve(c) { c.iman = c.colador = true; c.redib(); } },
        },
        15: {
          invita: 'En la balanza hay 200 g de agua. Mueve el mando de la sal y mira el total y qué parte del total es sal. Busca la mezcla que tenga 20 % de sal.',
          pon(T, c) {
            c.sal = 0;
            c.dib = () => {
              const tot = 200 + c.sal;
              c.pz('caja', { t: [3, 0.3, 2.2], c: 'gris', en: [0, 0.2, 0], redondo: 0.3 });
              c.pz('caja', { t: [1.2, 0.5, 0.1], c: 'n1', en: [0, 0.25, 1.15] });
              c.pz('cilindro', { r: 0.9, h: 1.8, c: 'b1', opac: 0.14, en: [0, 1.3, 0], sombra: false });
              c.pz('cilindro', { r: 0.84, h: 1.4, c: 'b', opac: 0.3, en: [0, 1.1, 0], sombra: false });
              const ps = Array.from({ length: c.sal / 5 }, () => c.pz('esfera', { r: 0.06, c: 'blanco', sombra: false, en: [0, 1, 0] }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.6, [-0.6, 0.6, 0.5, 1.7, -0.6, 0.6]));
              c.et(`${tot} g`, { en: [0, 0.3, 1.5], cls: 'num' });
              c.et(`200 g de agua + ${c.sal} g de sal = ${tot} g`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`sal: ${c.sal} ÷ ${tot} = ${+(c.sal / tot).toFixed(3)} → ${+(c.sal / tot * 100).toFixed(1)} %`, { en: [0, 3.05, 0] });
            };
            c.mando({ nombre: 'Sal', de: 0, a: 100, paso: 10, valor: 0, x: [-3, 3], c: 'blanco', texto: v => `${v} g`, al: v => { c.sal = v; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.sal === 50, bien: 'Con 50 g de sal el total es 250 g, y 50 ÷ 250 = 0.2: un 20 %. El porcentaje se saca sobre el total de la mezcla, no sobre el agua. Y nada se pierde: 200 + 50 = 250.', resuelve(c) { c.sal = 50; c.redib(); } },
        },
        17: {
          invita: 'El vaso tiene aceite, arena, sal disuelta y agua. Toca las estaciones en el orden que creas: decantar, filtrar o evaporar. Si el orden falla, toca el vaso para empezar de nuevo.',
          pon(T, c) {
            const reinicia = () => { c.mez = { aceite: true, arena: true, agua: true }; c.salLimpia = false; c.arruinado = false; };
            reinicia();
            const ests = [['decantar', -3.4], ['filtrar', 0], ['evaporar', 3.4]].map(([nom, x]) => {
              const g = T.grupo({ en: [x, 0.2, -1.4] });
              T.caja({ t: [2, 0.3, 1.4], c: 'n1', dentro: g, redondo: 0.3 });
              if (nom === 'decantar') { T.cilindro({ r: 0.4, h: 1.3, c: 'b1', opac: 0.3, en: [0, 1.2, 0], dentro: g }); T.cono({ r: 0.4, h: 0.5, c: 'b1', opac: 0.3, en: [0, 0.35, 0], rot: [Math.PI, 0, 0], dentro: g }); }
              if (nom === 'filtrar') { T.cono({ r: 0.6, h: 0.9, c: 'blanco', opac: 0.8, en: [0, 1.1, 0], rot: [Math.PI, 0, 0], dentro: g }); }
              if (nom === 'evaporar') { T.cilindro({ r: 0.7, h: 0.15, c: 'gris', metal: 0.6, en: [0, 0.9, 0], dentro: g }); T.cono({ r: 0.3, h: 0.6, c: 'oro', brillo: true, en: [0, 0.45, 0], dentro: g }); }
              T.etiqueta(nom, { obj: g, off: [0, 2.1, 0] });
              return [nom, g];
            });
            const vasoG = T.cilindro({ r: 0.9, h: 1.8, c: 'b1', opac: 0.14, en: [0, 0.95, 1.8], sombra: false });
            c.dib = () => {
              const m = c.mez;
              if (m.agua) c.pz('cilindro', { r: 0.84, h: 1.1, c: 'b', opac: 0.35, en: [0, 0.65, 1.8], sombra: false });
              if (m.aceite) c.pz('cilindro', { r: 0.84, h: 0.35, c: 'd', opac: 0.6, en: [0, 1.4, 1.8], sombra: false });
              if (m.arena) for (let k = 0; k < 12; k++) c.pz('esfera', { r: 0.1, c: 'c3', en: [-0.5 + rnd(k, 1), 0.14, 1.4 + 0.8 * rnd(k, 2)] });
              if (!m.agua) for (let k = 0; k < (m.arena ? 14 : 8); k++) c.pz('caja', { t: [0.13, 0.13, 0.13], c: k % 2 && m.arena ? 'c3' : 'blanco', en: [-0.4 + 0.8 * rnd(k, 3), 0.12, 1.5 + 0.6 * rnd(k, 4)] });
              c.et(c.salLimpia ? 'sal limpia en el plato' : c.arruinado ? 'sal revuelta con arena: toca el vaso' : `queda: ${[m.aceite && 'aceite', m.arena && 'arena', m.agua && 'agua con sal'].filter(Boolean).join(', ')}`, { en: [0, 3.2, 1.8], cls: 'grande' });
            };
            const usa = nom => {
              const m = c.mez;
              if (c.salLimpia || c.arruinado) { T.dice('Toca el vaso para empezar de nuevo.'); return; }
              if (nom === 'decantar') { if (!m.aceite) T.dice('Ya no hay capa de aceite que sacar.'); else { m.aceite = false; T.dice('El aceite flota: se separó por arriba.'); } }
              if (nom === 'filtrar') { if (m.aceite) T.dice('El aceite tapa el papel del filtro. Hay que sacarlo antes.'); else if (!m.arena) T.dice('Ya no hay granos que atrapar.'); else { m.arena = false; T.dice('El papel atrapó la arena. La sal disuelta pasó con el agua.'); } }
              if (nom === 'evaporar') {
                if (m.aceite) T.dice('Con el aceite encima no sirve evaporar todavía.');
                else if (m.arena) { m.agua = false; c.arruinado = true; T.dice('Se fue el agua, pero la sal quedó revuelta con la arena.'); }
                else { m.agua = false; c.salLimpia = true; T.dice('El agua se evaporó y la sal quedó sola en el plato.'); }
              }
              c.redib();
            };
            ests.forEach(([nom, g]) => T.toca(g, () => usa(nom)));
            T.toca(vasoG, () => { reinicia(); c.redib(); T.dice('Vaso lleno otra vez: aceite, arena, sal y agua.'); });
            c.redib(); T.camara([0, 6.5, 8.5], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.salLimpia, bien: 'Primero el aceite (decantar), luego la arena (filtrar) y al final la sal disuelta (evaporar). Lo disuelto se deja para el final: si evaporas antes de filtrar, la sal queda revuelta con la arena.', resuelve(c) { c.mez = { aceite: false, arena: false, agua: false }; c.salLimpia = true; c.redib(); } },
        },
      },
      'icf-cn-materia-3': {
        7: {
          invita: 'En 100 g de agua de este vaso caben como mucho 24 g de un polvo. Echa polvo con el mando y mira qué se disuelve y qué se queda en el fondo. Déjalo justo en el límite.',
          pon(T, c) {
            c.s = 0;
            c.dib = () => {
              const dis = Math.min(c.s, 24), fondo = c.s - dis;
              c.mueve = vaso(c, 0, { disuelto: dis, fondo, porPunto: 1.5 });
              c.et(`${dis} g disueltos · ${fondo} g en el fondo`, { en: [0, 3.5, 0], cls: 'grande' });
              c.et(c.s < 24 ? 'insaturada: todavía cabe más' : c.s === 24 ? 'saturada: ya no cabe más' : 'saturada, con sobrante', { en: [0, 3.0, 0] });
            };
            c.mando({ nombre: 'Polvo', de: 0, a: 36, paso: 3, valor: 0, x: [-3, 3], c: 'blanco', texto: v => `${v} g`, al: v => { c.s = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.s === 24, bien: 'Con 24 g quedó saturada: ya no cabe más y no sobra nada. Con 30 g, 30 − 24 = 6 se quedarían en el fondo.', resuelve(c) { c.s = 24; c.redib(); } },
        },
        11: {
          invita: 'En el fondo quedan 6 g sin disolver. Toca la cuchara para agitar y después toca la llama para calentar. Mira con cuál de las dos desaparece lo del fondo.',
          pon(T, c) {
            c.agito = false; c.calento = false; c.rapido = false;
            const cuchara = T.grupo({ en: [-3, 1.6, 0] });
            T.cilindro({ r: 0.06, h: 2.2, c: 'gris', metal: 0.6, rot: [0, 0, 0.4], dentro: cuchara }); T.esfera({ r: 0.25, esc: [1, 0.4, 1.4], c: 'gris', en: [0.4, -1, 0], dentro: cuchara });
            T.etiqueta('agitar', { obj: cuchara, off: [0, 1.4, 0], cls: 'eje' });
            const llama = T.cono({ r: 0.5, h: 0.9, c: 'oro', brillo: true, en: [3, 0.5, 0] });
            T.etiqueta('calentar', { obj: llama, off: [0, 0.9, 0], cls: 'eje' });
            c.dib = () => {
              c.mueve = vaso(c, 0, { disuelto: 24, fondo: c.calento ? 0 : 6, porPunto: 1.5, rapido: c.rapido });
              c.et(c.calento ? '60 °C: cupo más y se disolvió todo' : c.rapido ? 'agitado: va más rápido, pero el fondo sigue' : '20 °C · 6 g en el fondo', { en: [0, 3.4, 0], cls: 'grande' });
            };
            T.toca(cuchara, () => {
              c.agito = true; c.rapido = true; c.redib();
              T.anima(cuchara, { rot: [0, Math.PI * 2, 0] }, 1200);
              T.dice(c.calento ? 'Agitar solo apura lo que ya cabe.' : 'Se mueve más rápido, pero los 6 g siguen en el fondo.');
            });
            T.toca(llama, () => { c.calento = true; c.redib(); T.dice('A 60 °C cabe más polvo: lo del fondo se disolvió.'); });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.agito && c.calento, bien: 'Agitar solo apuró: el fondo seguía ahí. Calentar sí hizo que cupiera más y se disolvió todo. Más rápido no es lo mismo que más.', resuelve(c) { c.agito = c.calento = true; c.redib(); } },
        },
        19: {
          invita: 'El vaso tiene 64 g disueltos a 40 °C, justo lo que cabe. Mueve el mando para enfriarlo y mira la curva y lo que aparece en el fondo. ¿Cuánto sale?',
          pon(T, c) {
            const MAX = { 20: 32, 30: 48, 40: 64, 50: 87, 60: 110 };
            c.temp = 40;
            c.dib = () => {
              const max = MAX[c.temp], dis = Math.min(64, max), cri = 64 - dis;
              const gx = T_ => -4.6 + (T_ - 20) / 40 * 3.2, gy = g => 0.5 + g / 110 * 2.8;
              c.tz('linea', [[-4.8, 0.5, -1], [-1.2, 0.5, -1]], { r: 0.02, c: 'gris' });
              c.tz('linea', [[-4.8, 0.5, -1], [-4.8, 3.5, -1]], { r: 0.02, c: 'gris' });
              c.tz('tubo', Object.entries(MAX).map(([t, g]) => [gx(+t), gy(g), -1]), { r: 0.04, c: 'b', tension: 0.3 });
              c.pz('esfera', { r: 0.14, c: 'd', brillo: true, en: [gx(c.temp), gy(max), -1] });
              c.et('máximo que cabe', { en: [-3, 3.8, -1], cls: 'eje' });
              c.mueve = vaso(c, 2.2, { disuelto: dis, fondo: cri, porPunto: 4 });
              c.et(`a ${c.temp} °C caben ${max} g`, { en: [2.2, 3.6, 0], cls: 'grande' });
              c.et(cri ? `cristales: 64 − ${max} = ${cri} g` : 'todo disuelto', { en: [2.2, 3.1, 0] });
            };
            c.mando({ nombre: 'Temperatura', de: 20, a: 60, paso: 10, valor: 40, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; } });
            c.redib(); T.camara([-0.8, 5.5, 8.5], [-0.8, 1.6, 0], 700);
          },
          meta: { cumple: c => c.temp === 20, bien: 'A 20 °C solo caben 32 g: los otros 64 − 32 = 32 g salen como cristales. Al enfriar una solución saturada, lo que ya no cabe se separa.', resuelve(c) { c.temp = 20; c.redib(); } },
        },
        23: {
          invita: 'Echaste 130 g de polvo, y en cada 100 g de agua caben solo 60 g. Mueve el mando del agua y busca con cuánta agua se disuelve todo el polvo.',
          pon(T, c) {
            c.agua = 100;
            c.dib = () => {
              const max = 0.6 * c.agua, dis = Math.min(130, max), fondo = 130 - dis;
              c.mueve = vaso(c, 0, { disuelto: dis, fondo, porPunto: 6, alto: 0.7 + c.agua / 100 * 0.8, r: 1.3 });
              c.et(`${c.agua} g de agua: caben ${max} g`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(fondo ? `quedan ${fondo} g en el fondo` : `se disuelve todo y aún caben ${max - 130} g`, { en: [0, 3.1, 0] });
            };
            c.mando({ nombre: 'Agua', de: 100, a: 300, paso: 100, valor: 100, x: [-3, 3], c: 'b', texto: v => `${v} g`, al: v => { c.agua = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.agua === 300, bien: 'Con 300 g de agua, tres veces 100, caben 3 × 60 = 180 g: los 130 g se disuelven y todavía caben 50 más. El máximo depende de la cantidad de agua.', resuelve(c) { c.agua = 300; c.redib(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-cn-medir.js
// Maqueta 3D del mundo «Medir en Ciencias» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la
// mesa: una regla de 10 cm con barras que se estiran, una escalera de unidades (km, m, cm, mm), un laboratorio con balanza de
// dos platos, probeta y dinamómetro, una gráfica de pie (punto, barras o dos líneas) y tres relaciones (monedas que suben
// con los kilos, trabajadores que reparten una obra y un patio de baldosas). Cada acto muestra un solo montaje.
TRES.escenas['icf-cn-medir'] = {
  titulo: 'Regla, balanza, probeta, gráficas y relaciones en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { ref: 4.7, ini: 0, azul: 1, esc: 1, pesas: [0, 0, 0, 0], dentro: false, luna: 0,
      graf: 'punto', min: 0, barra: 20, m: 1, rel: 'directa', kilos: 2, obreros: 2, lado: 2 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = (g, fondo = 4.4) => T.caja({ t: [10.4, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const barra = (g, col, z, y = 0.3) => T.caja({ t: [1, 0.22, 0.4], c: col, en: [0, y, z], dentro: g, redondo: 0.25 });
    const estira = (b, de, L) => { b.scale.x = Math.max(0.01, L); b.position.x = de + L / 2; };

    // --- regla: 10 cm a lo largo (1 cm = 0.9 de escena) con rayas de milímetro ---
    const regla = c.regla = T.grupo();
    mesa(regla);
    const RX = cm => -4.5 + cm * 0.9;
    T.caja({ t: [9.6, 0.08, 0.9], c: 'a1', en: [0, 0.04, 0], dentro: regla, redondo: 0.2 });
    for (let mm = 0; mm <= 100; mm++) {
      const cm = mm / 10, largo = mm % 10 === 0 ? 0.42 : mm % 5 === 0 ? 0.28 : 0.16;
      T.caja({ t: [0.018, 0.02, largo], c: 'n', en: [RX(cm), 0.09, -0.45 + largo / 2], dentro: regla, sombra: false });
    }
    [0, 2, 4, 6, 8, 10].forEach(cm => T.etiqueta(String(cm), { obj: ancla(regla, [RX(cm), 0.1, 0.2]), cls: 'num' }));
    T.etiqueta('cm', { obj: ancla(regla, [4.9, 0.1, 0.2]), cls: 'eje' });
    c.bRef = barra(regla, 'c', -1.0);
    c.lapiz = T.grupo({ dentro: regla });
    T.cilindro({ r: 0.14, h: 1, c: 'd', rot: [0, 0, Math.PI / 2], dentro: c.lapiz });
    c.punta = T.cono({ r: 0.14, h: 0.3, c: 'n1', rot: [0, 0, -Math.PI / 2], dentro: c.lapiz });
    c.bAzul = barra(regla, 'a', 1.0);
    c.eRef = T.etiqueta('', { obj: ancla(regla, [-3, 0.5, -1.7]), cls: 'num' });
    c.eAzul = T.etiqueta('', { obj: ancla(regla, [-3, 0.5, 1.7]), cls: 'grande' });

    // --- escalera de unidades: una cinta de 2.5 m que no cambia y cuatro escalones ---
    const UN = [['km', 0.0025], ['m', 2.5], ['cm', 250], ['mm', 2500]];
    const esc = c.escalera = T.grupo();
    mesa(esc);
    c.escalones = UN.map(([u], k) => {
      const e = T.caja({ t: [1.6, 2.6 - k * 0.6, 1.6], c: 'n1', en: [-3.6 + k * 1.7, (2.6 - k * 0.6) / 2, -0.4], dentro: esc, redondo: 0.06 });
      T.etiqueta(u, { obj: e, off: [0, (2.6 - k * 0.6) / 2 + 0.3, 0.6], cls: 'grande' });
      return e;
    });
    T.caja({ t: [7, 0.06, 0.3], c: 'd', en: [-0.6, 0.04, 1.5], dentro: esc, sombra: false, etq: 'la cinta: siempre la misma', etqOff: [0, 0.35, 0.3] });
    c.eEsc = T.etiqueta('', { obj: ancla(esc, [0, 3.8, 0]), cls: 'grande' });

    // --- laboratorio: balanza de dos platos, probeta y dinamómetro ---
    const lab = c.lab = T.grupo();
    mesa(lab);
    T.cilindro({ r: 0.35, h: 0.12, c: 'gris', en: [-3, 0.06, 0], dentro: lab });
    T.caja({ t: [0.14, 2.4, 0.14], c: 'gris', en: [-3, 1.2, 0], dentro: lab });
    c.brazo = T.caja({ t: [2.6, 0.1, 0.16], c: 'gris', en: [-3, 2.45, 0], dentro: lab });
    const plato = () => { const g = T.grupo({ dentro: lab }); T.caja({ t: [0.03, 0.9, 0.03], c: 'gris', en: [0, -0.45, 0], dentro: g, sombra: false }); T.cilindro({ r: 0.55, h: 0.05, c: 'gris', en: [0, -0.92, 0], dentro: g }); return g; };
    c.platos = [plato(), plato()];
    c.bolsa = T.caja({ t: [0.6, 0.5, 0.5], c: 'c', dentro: lab, redondo: 0.4, etq: 'bolsa', etqOff: [0, 0.5, 0] });
    const PES = [500, 200, 100, 50];
    c.pesasO = PES.map((g, k) => { const r = [0.22, 0.18, 0.15, 0.12][k]; return T.cilindro({ r, h: r * 1.5, c: 'n1', dentro: lab, etq: `${g} g`, etqOff: [0, 0.35, 0] }); });
    c.eBal = T.etiqueta('', { obj: ancla(lab, [-3, 3.3, 0]), cls: 'grande' });
    // probeta: 1 mL = 0.04 de alto
    T.cilindro({ r: 0.45, h: 3, c: 'b1', opac: 0.16, en: [0.6, 1.6, 0], dentro: lab, sombra: false });
    for (let ml = 10; ml <= 70; ml += 10) T.caja({ t: [0.2, 0.015, 0.02], c: 'blanco', en: [0.25, 0.1 + ml * 0.04, 0.42], dentro: lab, sombra: false });
    [20, 40, 60].forEach(ml => T.etiqueta(`${ml}`, { obj: ancla(lab, [-0.1, 0.1 + ml * 0.04, 0.45]), cls: 'num' }));
    c.agua = T.cilindro({ r: 0.42, h: 1, c: 'b', opac: 0.6, en: [0.6, 0.6, 0], dentro: lab, sombra: false });
    c.piedra = T.esfera({ r: 0.24, c: 'gris', esc: [1.2, 0.85, 1], dentro: lab, etq: 'piedra', etqOff: [0, 0.45, 0] });
    c.eProb = T.etiqueta('', { obj: ancla(lab, [0.6, 3.6, 0]), cls: 'grande' });
    // dinamómetro con una bolsa de 3 kg
    T.caja({ t: [0.16, 4.2, 0.16], c: 'gris', en: [4.4, 2.1, 0], dentro: lab });
    T.caja({ t: [1.3, 0.14, 0.16], c: 'gris', en: [3.8, 4.15, 0], dentro: lab });
    c.resorte = T.grupo({ en: [3.2, 4.1, 0], dentro: lab });
    const hel = []; for (let k = 0; k <= 140; k++) { const u = k / 140; hel.push([0.18 * Math.cos(u * 18 * Math.PI), -u, 0.18 * Math.sin(u * 18 * Math.PI)]); }
    T.tubo(hel, { r: 0.025, c: 'blanco', dentro: c.resorte, seg: 280 });
    c.mochila = T.caja({ t: [0.6, 0.7, 0.45], c: 'a', dentro: lab, redondo: 0.4, etq: '3 kg', etqOff: [0, 0, 0.45] });
    c.eDin = T.etiqueta('', { obj: ancla(lab, [2.3, 3.2, 0]), cls: 'grande' });
    T.esfera({ r: 0.25, c: 'c', en: [2.4, 0.3, 1.6], dentro: lab, etq: 'Tierra', etqOff: [0, 0.5, 0] });
    T.esfera({ r: 0.18, c: 'gris', en: [3.8, 0.25, 1.6], dentro: lab, etq: 'Luna', etqOff: [0, 0.45, 0] });
    c.perillaLugar = T.esfera({ r: 0.15, c: 'blanco', en: [2.4, 0.85, 1.6], dentro: lab });

    // --- gráfica de pie: ejes de 0 a 10 a lo ancho (0.8 cada uno) y de 0 a 4 de alto ---
    const gr = c.gr = T.grupo();
    mesa(gr, 3);
    const O = T.grupo({ en: [-4, 0.3, 0], dentro: gr });
    T.ejes({ x: [0, 8.3], y: [0, 4], dentro: O, numeros: false, marcas: false });
    const GX = x => -4 + x, GY = y => 0.3 + y;
    // punto: un tren, km = 1.5 · minutos
    c.gPunto = T.grupo({ dentro: gr });
    T.linea([[GX(0), GY(0), 0], [GX(8), GY(3.6), 0]], { c: 'c', r: 0.05, dentro: c.gPunto });
    [0, 2, 4, 6, 8, 10].forEach(m => T.etiqueta(String(m), { obj: ancla(c.gPunto, [GX(m * 0.8), GY(-0.35), 0]), cls: 'num' }));
    T.etiqueta('minutos', { obj: ancla(c.gPunto, [GX(8.6), GY(0), 0]), cls: 'eje' });
    T.etiqueta('km', { obj: ancla(c.gPunto, [GX(0), GY(4.4), 0]), cls: 'eje' });
    c.guiaV = T.caja({ t: [0.03, 1, 0.03], c: 'blanco', dentro: c.gPunto, sombra: false });
    c.guiaH = T.caja({ t: [1, 0.03, 0.03], c: 'blanco', dentro: c.gPunto, sombra: false });
    c.gpunto = T.esfera({ r: 0.12, c: 'blanco', dentro: c.gPunto });
    c.eGraf = T.etiqueta('', { obj: ancla(gr, [1, 4.6, 0]), cls: 'grande' });
    // barras: cada línea vale 20 botellas; 1 botella = 0.03 de alto
    c.gBarras = T.grupo({ dentro: gr });
    for (let b = 20; b <= 120; b += 20) T.caja({ t: [7.6, 0.015, 0.02], c: 'gris', en: [GX(4), GY(b * 0.03), -0.3], dentro: c.gBarras, sombra: false });
    [0, 40, 80, 120].forEach(b => T.etiqueta(String(b), { obj: ancla(c.gBarras, [GX(-0.4), GY(b * 0.03), 0]), cls: 'num' }));
    [[40, 'a'], [100, 'b']].forEach(([v, col], k) => { const b = T.caja({ t: [1.2, 1, 0.6], c: col, dentro: c.gBarras, redondo: 0.1 }); b.scale.y = v * 0.03; b.position.set(GX(1.4 + k * 2.4), GY(v * 0.03 / 2), 0); T.etiqueta(String(v), { obj: b, off: [0, 0, 0.5], cls: 'num' }); });
    c.bTur = T.caja({ t: [1.2, 1, 0.6], c: 'c', dentro: c.gBarras, redondo: 0.1 });
    // dos líneas: agua que sube (cm) contra horas; 1 hora = 1.6 de ancho y 1 cm = 0.16 de alto
    c.gLineas = T.grupo({ dentro: gr });
    T.linea([[GX(0), GY(0), 0], [GX(8), GY(15 * 0.16), 0]], { c: 'c', r: 0.05, dentro: c.gLineas });
    T.etiqueta('3 cm por hora', { obj: ancla(c.gLineas, [GX(8.2), GY(15 * 0.16), 0]), cls: 'num' });
    [0, 1, 2, 3, 4, 5].forEach(h => T.etiqueta(String(h), { obj: ancla(c.gLineas, [GX(h * 1.6), GY(-0.35), 0]), cls: 'num' }));
    T.etiqueta('horas', { obj: ancla(c.gLineas, [GX(8.7), GY(0.3), 0]), cls: 'eje' });
    c.linAzul = null;

    // --- relaciones: monedas y kilos, trabajadores y días, patio de baldosas ---
    const rel = c.relG = T.grupo();
    mesa(rel);
    c.rDir = T.grupo({ dentro: rel });
    c.cajas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.55, 0.4, 0.55], c: 'c', en: [-3.6 + (k % 3) * 0.65, 0.2 + Math.floor(k / 3) * 0.45, 0], dentro: c.rDir, redondo: 0.2 }));
    c.monedas = Array.from({ length: 18 }, (_, k) => T.cilindro({ r: 0.32, h: 0.11, c: 'd', en: [1.2, 0.06 + k * 0.13, 0], dentro: c.rDir }));
    T.etiqueta('1 kilo por caja', { obj: ancla(c.rDir, [-3, 1.4, 0]), cls: 'num' });
    T.etiqueta('cada moneda: mil pesos', { obj: ancla(c.rDir, [2.9, 0.4, 0]), cls: 'num' });
    c.rInv = T.grupo({ dentro: rel });
    c.obrerosO = Array.from({ length: 8 }, (_, k) => {
      const g = T.grupo({ en: [-4 + k * 0.6, 0, -0.8], dentro: c.rInv });
      T.cilindro({ r: 0.17, h: 0.7, c: 'a', en: [0, 0.35, 0], dentro: g }); T.esfera({ r: 0.15, c: 'a1', en: [0, 0.85, 0], dentro: g });
      return g;
    });
    c.bDias = T.caja({ t: [1, 0.4, 0.5], c: 'b', dentro: c.rInv, redondo: 0.2 });
    T.etiqueta('días', { obj: ancla(c.rInv, [-4.5, 0.25, 1]), cls: 'eje' });
    c.rCua = T.grupo({ dentro: rel });
    c.baldosas = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) c.baldosas.push([i, j, T.caja({ t: [0.5, 0.08, 0.5], c: (i + j) % 2 ? 'b' : 'c', en: [-1.4 + i * 0.55, 0.05, -1.4 + j * 0.55], dentro: c.rCua, redondo: 0.2 })]);
    c.eRel = T.etiqueta('', { obj: ancla(rel, [0, 3.4, 0]), cls: 'grande' });

    function pinta() {
      // regla
      const L = c.azul;
      estira(c.bAzul, RX(0), L * 0.9);
      T.ver(c.bRef, !c.ini); T.ver(c.lapiz, !!c.ini);
      if (!c.ini) { estira(c.bRef, RX(0), c.ref * 0.9); c.eRef.texto('barra de referencia'); }
      else {
        const de = RX(c.ini), largo = c.ref * 0.9 - 0.27;
        c.lapiz.position.set(de + largo / 2, 0.3, -1.0); c.lapiz.children[0].scale.y = largo; c.punta.position.x = largo / 2 + 0.15;
        c.eRef.texto(`lápiz: de ${c.ini} a ${+(c.ini + c.ref).toFixed(1)}`);
      }
      c.eAzul.texto(`azul: ${L.toFixed(1)} cm`);
      // escalera
      c.escalones.forEach((e, k) => T.color(e, k === c.esc ? 'a' : 'n1'));
      c.eEsc.texto(`la cinta mide ${String(UN[c.esc][1]).replace(/(\d)(\d{3})$/, '$1 $2')} ${UN[c.esc][0]}`);
      // balanza: se inclina hacia el lado con más masa
      const suma = PES.reduce((s, g, k) => s + (c.pesas[k] ? g : 0), 0), dif = 650 - suma;
      const fi = Math.max(-0.3, Math.min(0.3, dif / 600 * 0.35));
      c.brazo.rotation.z = fi;
      const ext = s => [-3 + s * 1.2 * Math.cos(fi), 2.45 + s * 1.2 * Math.sin(fi)];
      c.platos.forEach((p, k) => { const [x, y] = ext(k ? 1 : -1); p.position.set(x, y, 0); });
      const [lx, ly] = ext(-1), [rx, ry] = ext(1);
      c.bolsa.position.set(lx, ly - 0.92 + 0.28, 0);
      let alto = ry - 0.92 + 0.02;
      c.pesasO.forEach((o, k) => {
        const r = [0.22, 0.18, 0.15, 0.12][k], h = r * 1.5;
        if (c.pesas[k]) { o.position.set(rx, alto + h / 2, 0); alto += h; } else o.position.set(-1.9 + k * 0.5, h / 2, 1.3);
      });
      c.eBal.texto(suma ? `pesas: ${suma} g` : 'pesas: 0 g');
      // probeta y piedra
      const ml = c.dentro ? 52 : 40;
      c.agua.scale.y = ml * 0.04; c.agua.position.y = 0.1 + ml * 0.02;
      c.piedra.position.set(c.dentro ? 0.6 : 1.7, c.dentro ? 0.35 : 0.22, c.dentro ? 0 : 0.9);
      c.eProb.texto(`${ml} mL`);
      // dinamómetro
      const P = 3 * (c.luna ? 1.6 : 10), Lr = 0.6 + P / 30 * 1.6;
      c.resorte.scale.y = Lr; c.mochila.position.set(3.2, 4.1 - Lr - 0.35, 0);
      c.eDin.texto(`${+P.toFixed(1)} N`);
      // gráfica
      T.ver(c.gPunto, c.graf === 'punto'); T.ver(c.gBarras, c.graf === 'barras'); T.ver(c.gLineas, c.graf === 'lineas');
      const km = 1.5 * c.min, px = GX(c.min * 0.8), py = GY(km * 0.24);
      c.guiaV.scale.y = Math.max(0.01, km * 0.24); c.guiaV.position.set(px, GY(km * 0.12), 0.05);
      c.guiaH.scale.x = Math.max(0.01, c.min * 0.8); c.guiaH.position.set(GX(c.min * 0.4), py, 0.05);
      c.gpunto.position.set(px, py, 0.05);
      c.bTur.scale.y = Math.max(0.01, c.barra * 0.03); c.bTur.position.set(GX(6.2), GY(c.barra * 0.015), 0);
      if (c.linAzul) T.quita(c.linAzul);
      c.linAzul = T.linea([[GX(0), GY(0), 0.02], [GX(8), GY(5 * c.m * 0.16), 0.02]], { c: 'a', r: 0.05, dentro: c.gLineas });
      c.eGraf.texto(c.graf === 'punto' ? `minuto ${c.min} → ${km} km` : c.graf === 'barras' ? `barra turquesa: ${c.barra} botellas` : `azul: ${c.m} cm por hora`);
      // relaciones
      T.ver(c.rDir, c.rel === 'directa'); T.ver(c.rInv, c.rel === 'inversa'); T.ver(c.rCua, c.rel === 'cuadrado');
      c.cajas.forEach((o, k) => T.ver(o, k < c.kilos)); c.monedas.forEach((o, k) => T.ver(o, k < 3 * c.kilos));
      c.obrerosO.forEach((o, k) => T.ver(o, k < c.obreros));
      const dias = 24 / c.obreros; estira(c.bDias, -4, dias * 0.35); c.bDias.position.y = 0.2; c.bDias.position.z = 1;
      c.baldosas.forEach(([i, j, o]) => T.ver(o, i < c.lado && j < c.lado));
      c.eRel.texto(c.rel === 'directa' ? `${c.kilos} kilos → ${3 * c.kilos} mil · $${3 * c.kilos} \\div ${c.kilos} = 3$`
        : c.rel === 'inversa' ? `${c.obreros} ${c.obreros === 1 ? 'persona' : 'personas'} → ${+dias.toFixed(1)} días · $${c.obreros} \\cdot ${+dias.toFixed(1)} = 24$`
          : `lado ${c.lado} → ${c.lado * c.lado} baldosas`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['regla', 'escalera', 'lab', 'gr', 'relG'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-cn-medir-1': {
      4: {
        invita: 'Arrastra el extremo de la barra azul hasta que mida lo mismo que la turquesa. Fíjate en las rayitas pequeñas que hay entre dos números.',
        pon(T, c) {
          c.muestra('regla'); Object.assign(c, { ref: 4.7, ini: 0, azul: 1 }); c.pinta();
          T.camara([0, 6, 5.5], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.0] });
          T.arrastra(p, { eje: 'x', de: 1, a: 10, paso: 0.1, valor: 1, nombre: 'Largo de la barra azul', texto: v => `${v.toFixed(1)} cm`, mapa: v => -4.5 + v * 0.9, al: v => { c.azul = +v.toFixed(1); c.pinta(); } });
        },
        meta: { cumple: c => !c.ini && Math.abs(c.azul - 4.7) < 0.01, bien: 'Mide 4.7 cm: 4 centímetros completos y 7 milímetros. Cada centímetro de la regla está partido en 10 milímetros.', resuelve(c) { c.azul = 4.7; c.pinta(); } },
      },
      8: {
        invita: 'Este lápiz no empieza en el cero de la regla. Arrastra la barra azul, que sí empieza en cero, hasta que mida lo mismo que el lápiz.',
        pon(T, c) {
          c.muestra('regla'); Object.assign(c, { ref: 4.6, ini: 3, azul: 1 }); c.pinta();
          T.camara([0, 6, 5.5], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.0] });
          T.arrastra(p, { eje: 'x', de: 1, a: 10, paso: 0.1, valor: 1, nombre: 'Largo de la barra azul', texto: v => `${v.toFixed(1)} cm`, mapa: v => -4.5 + v * 0.9, al: v => { c.azul = +v.toFixed(1); c.pinta(); } });
        },
        meta: { cumple: c => c.ini === 3 && Math.abs(c.azul - 4.6) < 0.01, bien: 'El lápiz va de 3 a 7.6: mide $7.6 - 3 = 4.6$ cm. El largo es la marca del final menos la del comienzo.', resuelve(c) { c.azul = 4.6; c.pinta(); } },
      },
      20: {
        invita: 'Esta cinta mide 2.5 m. Baja de escalón con el mando, hacia unidades más pequeñas, hasta los milímetros, y mira qué le pasa al número.',
        pon(T, c) {
          c.muestra('escalera'); c.esc = 1; c.pinta();
          T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
          const p = T.esfera({ r: 0.2, c: 'blanco', en: [-3.6, 0.3, 1.9] });
          T.arrastra(p, { eje: 'x', de: 0, a: 3, paso: 1, valor: 1, nombre: 'Unidad', texto: v => ['km', 'm', 'cm', 'mm'][v], mapa: v => -3.6 + v * 1.7, al: v => { c.esc = v; c.pinta(); } });
        },
        meta: { cumple: c => c.esc === 3, bien: 'En milímetros son 2 500. Hacia una unidad más pequeña caben más unidades y se multiplica; la cinta no cambió. Hacia una más grande, se divide.', resuelve(c) { c.esc = 3; c.pinta(); } },
      },
    },
    'icf-cn-medir-2': {
      9: {
        invita: 'La bolsa del plato izquierdo tiene una masa que no sabes. Toca las pesas para ponerlas o quitarlas del otro plato hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { pesas: [0, 0, 0, 0], dentro: false, luna: 0 }); c.pinta();
          T.camara([-2.2, 4.8, 7], [-2.4, 1.6, 0], 700);
          c.pesasO.forEach((o, k) => T.toca(o, () => {
            c.pesas = c.pesas.map((v, i) => (i === k ? 1 - v : v)); c.pinta();
            if (c.pesas.reduce((s, v, i) => s + v * [500, 200, 100, 50][i], 0) === 650) T.dice('¡Derecha! Las dos masas son iguales.');
          }));
        },
        meta: { cumple: c => c.pesas.reduce((s, v, i) => s + v * [500, 200, 100, 50][i], 0) === 650, bien: 'Quedó derecha con $500 + 100 + 50 = 650$ g. La bolsa tiene la misma masa que todas las pesas del otro plato juntas.', resuelve(c) { c.pesas = [1, 0, 1, 1]; c.pinta(); } },
      },
      15: {
        invita: 'La probeta tiene agua hasta 40 mL. Toca la piedra para hundirla en el agua y mira cuánto sube el nivel.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { dentro: false, pesas: [0, 0, 0, 0] }); c.pinta();
          T.camara([1, 4.2, 6], [0.8, 1.6, 0], 700);
          T.toca(c.piedra, () => { c.dentro = !c.dentro; c.pinta(); T.dice(c.dentro ? 'El agua sube hasta 52 mL.' : 'Sin la piedra vuelve a 40 mL.'); });
        },
        meta: { cumple: c => c.dentro, bien: 'El agua subió de 40 a 52 mL: la piedra ocupa $52 - 40 = 12$ mL. Lo que sube el nivel es el volumen del objeto.', resuelve(c) { c.dentro = true; c.pinta(); } },
      },
      29: {
        invita: 'Esta bolsa de 3 kg cuelga del dinamómetro en la Tierra. Lleva el mando a la Luna y compara lo que marca el resorte con la masa escrita.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { luna: 0, dentro: false }); c.pinta();
          T.camara([3.4, 4, 6.5], [3.2, 2, 0], 700);
          T.arrastra(c.perillaLugar, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Lugar', texto: v => (v ? 'Luna' : 'Tierra'), mapa: v => 2.4 + v * 1.4, al: v => { c.luna = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luna === 1, bien: 'En la Luna marca $3 \\cdot 1.6 = 4.8$ N y no 30 N, y la bolsa sigue teniendo 3 kg: el peso cambia con la gravedad, la masa no.', resuelve(c) { c.luna = 1; c.pinta(); } },
      },
    },
    'icf-cn-medir-3': {
      9: {
        invita: 'Esta línea dice cuántos km lleva un tren en cada minuto. Mueve la guía por el eje de abajo y busca el minuto en que el tren va en 9 km.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'punto', min: 0 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          T.arrastra(c.gpunto, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Minuto', texto: v => `${v} min`, mapa: v => -4 + v * 0.8, al: v => { c.min = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'punto' && c.min === 6, bien: 'Sube desde el minuto 6 hasta la línea y mira a la izquierda: 9 km. Un dato de la gráfica es una pareja, (6, 9).', resuelve(c) { c.min = 6; c.pinta(); } },
      },
      16: {
        invita: 'Cada línea de esta gráfica vale 20 botellas. Sube la barra turquesa hasta 70 botellas, aunque quede entre dos líneas.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'barras', barra: 20 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.2, 0.9, 0.5] });
          T.arrastra(p, { eje: 'y', de: 0, a: 120, paso: 10, valor: 20, nombre: 'Barra turquesa', texto: v => `${v} botellas`, mapa: v => 0.3 + v * 0.03 + 0.15, al: v => { c.barra = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'barras' && c.barra === 70, bien: '70 queda justo a mitad de camino entre las líneas de 60 y 80. Antes de leer o dibujar una barra, mira cuánto vale cada línea.', resuelve(c) { c.barra = 70; c.pinta(); } },
      },
      28: {
        invita: 'El agua de la línea turquesa sube 3 cm cada hora. Inclina la línea azul con el mando hasta que su agua suba más rápido que la turquesa.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'lineas', m: 1 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [4.4, 1.1, 0.3] });
          T.arrastra(p, { eje: 'y', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Azul: cm por hora', texto: v => `${v} cm por hora`, mapa: v => 0.3 + 5 * v * 0.16, al: v => { c.m = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'lineas' && c.m > 3, bien: 'Ahora la azul es la más empinada: en cada hora sube más. Lo que sube dividido entre lo que avanza es mayor, y la línea se ve más inclinada.', resuelve(c) { c.m = 4; c.pinta(); } },
      },
    },
    'icf-cn-medir-4': {
      7: {
        invita: 'Cada kilo de fruta cuesta 3 mil pesos. Ahora hay 2 kilos. Mueve los kilos con el mando y busca cuándo la torre de monedas es el doble de alta.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'directa', kilos: 2 }); c.pinta();
          T.camara([0, 4.5, 8.5], [-0.8, 1.2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Kilos', texto: v => `${v} kg`, mapa: v => -4 + v * 0.6, al: v => { c.kilos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'directa' && c.kilos === 4, bien: 'Con 4 kilos, 12 mil: el doble de 6 mil. En una relación directa, si una se duplica la otra también, y el precio entre los kilos siempre da 3.', resuelve(c) { c.kilos = 4; c.pinta(); } },
      },
      13: {
        invita: 'Una pared toma 24 días de trabajo de una sola persona. Pon más trabajadores con el mando y busca cuántos la terminan en 6 días.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'inversa', obreros: 2 }); c.pinta();
          T.camara([0, 4.5, 8.5], [-1, 1, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, -1.8] });
          T.arrastra(p, { eje: 'x', de: 1, a: 8, paso: 1, valor: 2, nombre: 'Trabajadores', texto: v => String(v), mapa: v => -4.6 + v * 0.6, al: v => { c.obreros = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'inversa' && c.obreros === 4, bien: '4 trabajadores, 6 días: $4 \\cdot 6 = 24$. El trabajo total se reparte: al duplicar los trabajadores, los días quedan a la mitad.', resuelve(c) { c.obreros = 4; c.pinta(); } },
      },
      21: {
        invita: 'Este patio cuadrado tiene 2 baldosas por lado. Mueve el mando para alargar el lado hasta que el patio use cuatro veces las baldosas que tiene ahora.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'cuadrado', lado: 2 }); c.pinta();
          T.camara([0, 7, 6], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-1.4, 0.3, 2.2] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Lado del patio', texto: v => `${v} baldosas`, mapa: v => -1.95 + v * 0.55, al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'cuadrado' && c.lado === 4, bien: 'Con lado 4 hay 16 baldosas, cuatro veces 4. Duplicar el lado cuadruplica el patio: es una relación al cuadrado.', resuelve(c) { c.lado = 4; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-cn-movimiento.js
// Maqueta 3D del mundo «Movimiento y Fuerzas» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes:
// una pista con metros y un carrito que deja una marca cada segundo (velocidad y aceleración), una mesa con carritos,
// pesas de 1 kg y flechas de fuerza (fuerza neta, F = m · a, acción y reacción) y un tubo sin aire con dos bolas junto a un
// dinamómetro (caída libre, masa y peso). Cada acto va antes de un paso de la explicación y muestra uno solo.
TRES.escenas['icf-cn-movimiento'] = {
  titulo: 'Pista, carritos, fuerzas y caída en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7, 9.5], mira: [0, 0.6, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { modo: 'v', v: 2, a: 2, t: 0, tFin: 5, anima: false, verMarcas: false,
      der: 60, izq: 0, m: 2, pares: false, empujo: 0, tc: 0, t0: null, sueltas: 0, luna: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = (g, fondo) => T.caja({ t: [10.4, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    // Un carrito: cuerpo redondeado y cuatro ruedas (el eje de cada rueda va a lo largo de z).
    const carro = (g, col) => {
      const k = T.grupo({ dentro: g });
      T.caja({ t: [0.8, 0.34, 0.52], c: col, en: [0, 0.4, 0], dentro: k, redondo: 0.25 });
      [[-0.25, -0.28], [0.25, -0.28], [-0.25, 0.28], [0.25, 0.28]].forEach(([x, z]) => T.cilindro({ r: 0.13, h: 0.08, c: 'n1', en: [x, 0.14, z], rot: [Math.PI / 2, 0, 0], dentro: k }));
      return k;
    };

    // --- pista: 30 m a lo largo de la mesa (1 m = 0.3 de escena) ---
    const pista = c.pista = T.grupo();
    mesa(pista, 3);
    const X = p => -4.5 + Math.min(30, Math.max(0, p)) * 0.3;
    [-0.35, 0.35].forEach(z => T.linea([[-4.6, 0.02, z], [4.6, 0.02, z]], { c: 'gris', dentro: pista }));
    for (let p = 0; p <= 30; p += 5) T.caja({ t: [0.04, 0.03, p % 10 ? 0.5 : 1], c: p % 10 ? 'gris' : 'blanco', en: [X(p), 0.02, 0], dentro: pista, sombra: false });
    [0, 10, 20, 30].forEach(p => T.etiqueta(`${p} m`, { obj: ancla(pista, [X(p), 0, 0.95]), cls: 'num' }));
    c.carro = carro(pista, 'a');
    // marcas de estroboscopio: dónde estaba el carrito en cada segundo entero
    c.estrobo = Array.from({ length: 7 }, () => T.caja({ t: [0.06, 0.55, 0.75], c: 'b', opac: 0.45, en: [0, 0.28, 0], dentro: pista, sombra: false }));
    c.lee = T.etiqueta('', { obj: c.carro, off: [0, 1.25, 0], cls: 'grande' });
    c.p = t => (c.modo === 'v' ? c.v * t : c.a * t * t / 2);
    const saltos = () => [1, 2, 3, 4].map(k => +(c.p(k) - c.p(k - 1)).toFixed(1)).join(', ');

    // --- fuerzas: un carrito con pesas de 1 kg y flechas; otro carrito para acción y reacción ---
    const fz = c.fz = T.grupo();
    mesa(fz, 3);
    c.cA = carro(fz, 'a'); c.cB = carro(fz, 'c');
    c.pesas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.3, 0.16, 0.38], c: 'gris', en: [k % 2 ? 0.17 : -0.17, 0.66 + Math.floor(k / 2) * 0.18, 0], dentro: c.cA, redondo: 0.2 }));
    c.eDer = T.etiqueta('', { obj: ancla(c.cA, [1.5, 0.95, 0]), cls: 'num' });
    c.eIzq = T.etiqueta('', { obj: ancla(c.cA, [-1.5, 0.95, 0]), cls: 'num' });
    c.eNeta = T.etiqueta('', { obj: ancla(c.cA, [0, 2.25, 0]), cls: 'grande' });
    c.eB = T.etiqueta('', { obj: ancla(c.cB, [0.9, 1.1, 0]), cls: 'num' });
    c.fl = [];

    // --- caída: tubo sin aire (80 m de alto) con dos bolas, botón para soltar, y un dinamómetro con una roca ---
    const cd = c.cd = T.grupo();
    mesa(cd, 4);
    const ARR = 3.8, yDe = d => ARR - Math.min(80, d) / 80 * 3.4;   // altura en la escena según los metros caídos
    T.cilindro({ r: 0.95, h: 4.1, c: 'b1', opac: 0.16, en: [-2.4, 2.1, 0], dentro: cd, sombra: false });
    [0.08, 4.2].forEach(y => T.cilindro({ r: 1.05, h: 0.14, c: 'gris', en: [-2.4, y, 0], dentro: cd }));
    for (let k = 0; k <= 4; k++) T.caja({ t: [0.3, 0.03, 0.03], c: 'blanco', en: [-1.35, yDe(5 * k * k), 0], dentro: cd, sombra: false });
    T.etiqueta('una raya por segundo', { obj: ancla(cd, [-0.3, 2.2, 0]), cls: 'eje' });
    T.etiqueta('sin aire', { obj: ancla(cd, [-2.4, 4.75, 0]) });
    c.bolas = [T.esfera({ r: 0.22, c: 'b', en: [-2.75, ARR, 0], dentro: cd }), T.esfera({ r: 0.38, c: 'a', en: [-2.0, ARR, 0], dentro: cd })];
    c.eBolas = [T.etiqueta('1 kg', { obj: c.bolas[0], off: [-0.55, 0, 0], cls: 'num' }), T.etiqueta('5 kg', { obj: c.bolas[1], off: [0.7, 0, 0], cls: 'num' })];
    c.boton = T.cilindro({ r: 0.35, h: 0.2, c: 'd', en: [-0.6, 0.12, 1.4], dentro: cd });
    T.etiqueta('soltar', { obj: c.boton, off: [0, 0.5, 0] });
    c.eVel = T.etiqueta('', { obj: ancla(cd, [-2.4, 5.3, 0]), cls: 'grande' });
    // dinamómetro: soporte, resorte (hélice de largo 1 que se estira con la escala) y roca de 6 kg
    const din = c.din = T.grupo({ dentro: cd });
    T.caja({ t: [0.2, 4.6, 0.2], c: 'gris', en: [3.7, 2.3, 0], dentro: din });
    T.caja({ t: [1.5, 0.16, 0.2], c: 'gris', en: [3.05, 4.55, 0], dentro: din });
    c.resorte = T.grupo({ en: [2.4, 4.5, 0], dentro: din });
    const helice = []; for (let k = 0; k <= 160; k++) { const u = k / 160; helice.push([0.22 * Math.cos(u * 20 * Math.PI), -u, 0.22 * Math.sin(u * 20 * Math.PI)]); }
    T.tubo(helice, { r: 0.03, c: 'blanco', dentro: c.resorte, seg: 320 });
    c.roca = T.caja({ t: [0.8, 0.6, 0.6], c: 'n1', en: [2.4, 2, 0], dentro: din, redondo: 0.45 });
    T.etiqueta('6 kg', { obj: c.roca, off: [0, 0, 0.5], cls: 'num' });
    c.ePeso = T.etiqueta('', { obj: ancla(din, [1.3, 3.4, 0]), cls: 'grande' });
    T.esfera({ r: 0.32, c: 'c', en: [1.6, 0.35, 1.6], dentro: din, etq: 'Tierra', etqOff: [0, 0.6, 0] });
    T.esfera({ r: 0.22, c: 'gris', en: [3.2, 0.25, 1.6], dentro: din, etq: 'Luna', etqOff: [0, 0.5, 0] });
    c.perilla = T.esfera({ r: 0.16, c: 'blanco', en: [1.6, 0.95, 1.6], dentro: din });

    function pinta() {
      // pista
      c.carro.position.x = X(c.p(c.t));
      c.estrobo.forEach((m, k) => { const ve = c.verMarcas && k <= c.tFin; T.ver(m, ve); if (ve) m.position.x = X(c.p(k)); });
      c.lee.texto(c.verMarcas
        ? (c.modo === 'v' ? `${c.v} m/s · en ${c.tFin} s llega a ${c.p(c.tFin)} m` : `saltos: ${saltos()} m`)
        : `$t = ${c.t}$ s · $x = ${+c.p(c.t).toFixed(1)}$ m`);
      // fuerzas
      c.fl.forEach(f => T.quita(f)); c.fl = [];
      const L = F => F / 25;
      c.pesas.forEach((p, k) => T.ver(p, !c.pares && k < c.m));
      T.ver(c.cB, c.pares);
      if (c.pares) {
        c.eDer.texto(''); c.eIzq.texto('');
        if (c.empujo) {
          c.fl.push(T.flecha([-0.45, 0.4, 0], [-0.45 + 1.4, 0.4, 0], { c: 'b', dentro: c.cB }));
          c.fl.push(T.flecha([0.45, 0.4, 0], [0.45 - 1.4, 0.4, 0], { c: 'c', dentro: c.cA }));
          c.eNeta.texto('B empuja a A: 35 N'); c.eB.texto('A empuja a B: 35 N');
        } else { c.eNeta.texto(''); c.eB.texto(''); }
      } else {
        const N = c.der - c.izq, a = +(N / c.m).toFixed(2);
        c.fl.push(T.flecha([0.45, 0.4, 0], [0.45 + L(c.der), 0.4, 0], { c: 'b', dentro: c.cA }));
        if (c.izq) c.fl.push(T.flecha([-0.45, 0.4, 0], [-0.45 - L(c.izq), 0.4, 0], { c: 'c', dentro: c.cA }));
        if (N) c.fl.push(T.flecha([0, 1.7, 0], [Math.sign(N) * Math.max(0.3, L(Math.abs(N))), 1.7, 0], { c: 'd', r: 0.08, dentro: c.cA }));
        c.eDer.texto(`${c.der} N`); c.eIzq.texto(c.izq ? `${c.izq} N` : '');
        c.eNeta.texto(`neta ${Math.abs(N)} N · ${c.m} kg · $a = ${a}$ m/s²`); c.eB.texto('');
      }
      // caída
      if (c.t0 == null) { c.bolas.forEach(b => { b.position.y = yDe(5 * c.tc * c.tc); }); c.eVel.texto(`$t = ${c.tc}$ s · $v = ${10 * c.tc}$ m/s`); }
      const g = c.luna ? 10 / 6 : 10, P = 6 * g, Lr = 0.7 + P / 60 * 1.7;
      c.resorte.scale.y = Lr; c.roca.position.y = 4.5 - Lr - 0.32;
      c.ePeso.texto(`${+P.toFixed(1)} N`);
    }
    c.pinta = pinta;
    c.muestra = cual => { T.ver(pista, cual === 'pista'); T.ver(fz, cual === 'fz'); T.ver(cd, cual === 'cd'); };
    c.suelta = () => { c.t0 = c.ahora || 0; c.sueltas++; T.dice('Las dos bolas salen juntas.'); };

    // Movimiento: el carrito de la pista recorre el viaje una y otra vez; el de fuerzas acelera según la neta; las bolas caen.
    let antes = 0, reloj = 0;
    T.cada(t => {
      const dt = Math.min(0.05, t - antes || 0); antes = t; c.ahora = t;
      if (c.anima) { reloj = (reloj + dt * 0.8) % (c.tFin + 2); c.t = Math.min(c.tFin, reloj); c.carro.position.x = X(c.p(c.t)); }
      if (!c.pares) { const N = c.der - c.izq, tau = (t * 0.8) % 3; c.cA.position.x = Math.max(-3.6, Math.min(3.6, -0.5 + Math.sign(N) * 0.5 * Math.abs(N / c.m) * tau * tau * 0.06)); }
      if (c.t0 != null) {
        const tau = Math.min(4, (t - c.t0) * 0.9), y = yDe(5 * tau * tau);
        c.bolas.forEach(b => { b.position.y = y; });
        c.eVel.texto(`$t = ${tau.toFixed(1)}$ s · $v = ${(10 * tau).toFixed(0)}$ m/s`);
      }
    });
    pinta();
    return c;
  },
  actos: {
    'icf-cn-movimiento-1': {
      3: {
        invita: 'Este carrito avanza parejo por la pista. Arrastra el cronómetro con el mando hasta el segundo 10 y lee dónde está el carrito.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'v', v: 2, t: 0, anima: false, verMarcas: false, tFin: -1 }); c.pinta();
          T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700);
          const reloj = T.cilindro({ r: 0.28, h: 0.14, c: 'blanco', en: [-4.5, 0.1, 1.6] });
          T.etiqueta('cronómetro', { obj: reloj, off: [0, 0.5, 0] });
          T.arrastra(reloj, { eje: 'x', de: 0, a: 15, paso: 1, valor: 0, nombre: 'Tiempo', texto: v => `${v} s`, mapa: v => -4.5 + v * 0.6, al: v => { c.t = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t === 10, bien: 'A los 10 segundos está a 20 m de la esquina: avanzó 2 m en cada segundo. Esa es su velocidad, $20 \\div 10 = 2$ m/s.', resuelve(c) { c.t = 10; c.pinta(); } },
      },
      7: {
        invita: 'Ahora el carrito deja una marca en cada segundo. Mueve su velocidad con el mando y haz que en 5 segundos llegue justo a la marca de 20 m.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'v', v: 1, tFin: 5, anima: true, verMarcas: true }); c.pinta();
          T.camara([0, 6, 8], [0, 0.5, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, -1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Velocidad', texto: v => `${v} m/s`, mapa: v => -4 + (v - 1) * 0.6, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === 4, bien: 'Con 4 m/s avanza 4 m cada segundo: las marcas quedan a la misma distancia. Saltos iguales, velocidad constante, y $20 \\div 5 = 4$.', resuelve(c) { c.v = 4; c.pinta(); } },
      },
      13: {
        invita: 'Este carrito arranca quieto y acelera. Sube la aceleración con el mando y mira cómo se separan las marcas: déjala donde los saltos sean de 1, 3, 5 y 7 m.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'a', a: 1, tFin: 4, anima: true, verMarcas: true }); c.pinta();
          T.camara([0, 6, 8], [0, 0.5, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, -1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 3, paso: 0.5, valor: 1, nombre: 'Aceleración', texto: v => `${v} m/s²`, mapa: v => -4 + (v - 1) * 1.2, al: v => { c.a = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'a' && c.a === 2, bien: 'Con 2 m/s² las posiciones son 0, 1, 4, 9 y 16 m. Los saltos crecen de 2 en 2 porque la velocidad gana 2 m/s cada segundo: eso es acelerar.', resuelve(c) { c.a = 2; c.pinta(); } },
      },
    },
    'icf-cn-movimiento-2': {
      5: {
        invita: 'Alguien hala el carrito con 60 N hacia la derecha. Mueve con el mando la fuerza hacia la izquierda hasta que la flecha verde, la neta, quede en 20 N.',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: false, der: 60, izq: 0, m: 2 }); c.pinta();
          T.camara([0, 6, 8], [0, 0.8, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, 1.1] });
          T.arrastra(perilla, { eje: 'x', de: 0, a: 80, paso: 10, valor: 0, nombre: 'Fuerza a la izquierda', texto: v => `${v} N`, mapa: v => -4 + v * 0.03, al: v => { c.izq = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.pares && c.der - c.izq === 20, bien: 'Con 40 N en contra queda $60 - 40 = 20$ N hacia la derecha: las fuerzas contrarias se restan y gana la mayor.', resuelve(c) { c.izq = 40; c.pinta(); } },
      },
      14: {
        invita: 'Ahora la fuerza neta es de 12 N. Pon o quita pesas de 1 kg con el mando hasta que el carrito acelere 3 m/s².',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: false, der: 12, izq: 0, m: 1 }); c.pinta();
          T.camara([1.5, 5, 6.5], [0, 0.8, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, 1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Pesas de 1 kg', texto: v => `${v} kg`, mapa: v => -4 + (v - 1) * 0.5, al: v => { c.m = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.pares && c.m === 4, bien: 'Con 4 kg: $12 \\div 4 = 3$ m/s². La misma fuerza acelera menos cuanta más masa tiene que mover.', resuelve(c) { c.m = 4; c.pinta(); } },
      },
      19: {
        invita: 'Dos carritos iguales están juntos sobre la mesa. Toca el azul para que empuje al otro y mira las dos flechas.',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: true, empujo: 0 }); c.pinta();
          c.cA.position.x = -0.42; c.cB.position.x = 0.42;
          T.camara([0, 5.5, 7.5], [0, 0.8, 0], 700);
          T.toca(c.cA, () => {
            c.empujo++; c.pinta();
            T.anima(c.cA, { en: [-2.4, 0, 0] }, 1200); T.anima(c.cB, { en: [2.4, 0, 0] }, 1200);
            T.dice('Se empujan uno al otro con la misma fuerza.');
          });
        },
        meta: { cumple: c => c.empujo >= 1, bien: 'Cada carrito empuja al otro con la misma fuerza y en sentido contrario. Son un par: actúan sobre cuerpos distintos, por eso los dos se mueven.', resuelve(c) { c.empujo = 1; c.pinta(); } },
      },
    },
    'icf-cn-movimiento-3': {
      7: {
        invita: 'En este tubo no hay aire. Una bola es de 1 kg y la otra de 5 kg. Toca el botón verde para soltarlas juntas y mira cuál llega primero.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, sueltas: 0, luna: 0 }); c.pinta();
          T.ver(c.din, false);
          T.camara([-1.2, 4.5, 8.5], [-1.6, 2, 0], 700);
          T.toca(c.boton, () => c.suelta());
        },
        meta: { cumple: c => c.sueltas >= 1, bien: 'Llegan juntas. Sin aire la masa no cambia la caída: las dos ganan unos 10 m/s cada segundo.', resuelve(c) { c.sueltas = 1; c.t0 = c.ahora || 0; } },
      },
      11: {
        invita: 'Esta roca de 6 kg cuelga de un resorte en la Tierra. Lleva el mando hasta la Luna y mira qué marca el resorte y qué le pasa a la masa.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, luna: 0 }); T.ver(c.din, true); c.pinta();
          T.camara([3, 4, 7], [2.4, 2, 0], 700);
          T.arrastra(c.perilla, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Lugar', texto: v => (v ? 'Luna' : 'Tierra'), mapa: v => 1.6 + v * 1.6, al: v => { c.luna = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luna === 1, bien: 'En la Luna el resorte marca 10 N y no 60 N, pero la roca sigue teniendo 6 kg: el peso cambia con el lugar y la masa no. $60 \\div 6 = 10$.', resuelve(c) { c.luna = 1; c.pinta(); } },
      },
      23: {
        invita: 'Una piedra se suelta en el tubo sin aire. Mueve el reloj con el mando, segundo a segundo, hasta el momento en que va a 40 m/s.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, luna: 0 }); T.ver(c.din, true); c.pinta();
          T.camara([-1.2, 4.5, 8.5], [-1.6, 2, 0], 700);
          const reloj = T.cilindro({ r: 0.26, h: 0.14, c: 'blanco', en: [-0.2, 0.1, 1.8] });
          T.etiqueta('reloj', { obj: reloj, off: [0, 0.5, 0] });
          T.arrastra(reloj, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Tiempo', texto: v => `${v} s`, mapa: v => -0.2 + v * 0.5, al: v => { c.tc = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tc === 4, bien: 'Parte de 0 y suma 10 cada segundo: a los 4 s va a 40 m/s. Las rayas se separan cada vez más porque cada segundo baja más rápido.', resuelve(c) { c.tc = 4; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-cn-ondas.js
// Maqueta 3D del mundo «Ondas, Luz y Sonido» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes:
// una cuerda de cuentas por la que pasa una onda (con una cuenta blanca para seguirla y un tablero de cuadros detrás),
// un espejo con su normal, una linterna y una diana, un bloque transparente donde la luz se dobla, y un muro que devuelve
// el eco de un grito. Cada acto va antes de un paso de la explicación y muestra un solo montaje.
TRES.escenas['icf-cn-ondas'] = {
  titulo: 'Cuerda con ondas, espejo, refracción y eco en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 5.5, 10], mira: [0, 1.5, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { A: 1, lam: 4, f: 1, vFija: 0, seguida: false, th: 20, mat: 0, d: 170 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = g => T.caja({ t: [10.4, 0.3, 4], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const rad = g => g * Math.PI / 180;

    // --- cuerda: 9 m de largo (1 m = 1 de escena) a 1.8 de alto; un cuadro de amplitud = 0.4 ---
    const cuerda = c.cuerda = T.grupo();
    mesa(cuerda);
    const Y0 = 1.8, CU = 0.4;
    T.caja({ t: [9.4, 3.2, 0.06], c: 'n1', opac: 0.6, en: [0, Y0, -0.6], dentro: cuerda, sombra: false });
    for (let k = -3; k <= 3; k++) T.caja({ t: [9.2, 0.015, 0.02], c: k ? 'gris' : 'blanco', en: [0, Y0 + k * CU, -0.55], dentro: cuerda, sombra: false });
    for (let x = -4; x <= 4; x++) T.caja({ t: [0.015, 2.6, 0.02], c: 'gris', en: [x, Y0, -0.55], dentro: cuerda, sombra: false });
    [-4, 0, 4].forEach(x => T.etiqueta(`${x + 4} m`, { obj: ancla(cuerda, [x, Y0 - 1.55, -0.5]), cls: 'num' }));
    [-4.6, 4.6].forEach(x => T.caja({ t: [0.2, 3.4, 0.2], c: 'gris', en: [x, 1.7, 0], dentro: cuerda }));
    c.fase = 0;
    const y = x => Y0 + c.A * CU * Math.sin(2 * Math.PI * ((x + 4.5) / c.lam) - c.fase);
    T.particulas(64, { r: 0.07, c: 'b', dentro: cuerda, ini: k => [-4.5 + k * 9 / 63, Y0, 0], mueve: (q, t, k) => { const x = -4.5 + k * 9 / 63; q.set(x, y(x), 0); } });
    c.cuenta = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, Y0, 0], dentro: cuerda });
    c.guia = T.caja({ t: [0.03, 3, 0.03], c: 'blanco', opac: 0.5, en: [-1.5, Y0, 0.05], dentro: cuerda, sombra: false });
    c.lee = T.etiqueta('', { obj: ancla(cuerda, [0, 4, 0]), cls: 'grande' });

    // --- espejo: el rayo llega con un ángulo desde la normal y sale con otro; una diana espera el rebote ---
    const esp = c.esp = T.grupo();
    mesa(esp);
    T.caja({ t: [6, 0.12, 2], c: 'b1', en: [0, 0.06, 0], dentro: esp, redondo: 0.3, brillo: 'b1' });
    T.etiqueta('espejo', { obj: ancla(esp, [2.6, 0.2, 1.2]) });
    for (let k = 0; k < 9; k++) T.caja({ t: [0.03, 0.22, 0.03], c: 'gris', en: [0, 0.3 + k * 0.38, 0], dentro: esp, sombra: false });
    T.etiqueta('normal', { obj: ancla(esp, [0, 3.85, 0]), cls: 'eje' });
    const D = 3.4, P = th => [D * Math.sin(rad(th)), 0.12 + D * Math.cos(rad(th)), 0];
    c.diana = T.toro({ r: 0.3, grosor: 0.07, c: 'c', en: [P(50)[0], P(50)[1], 0], dentro: esp });
    T.esfera({ r: 0.1, c: 'c', en: [P(50)[0], P(50)[1], 0], dentro: esp });
    c.linterna = T.cilindro({ r: 0.26, r2: 0.18, h: 0.6, c: 'n1', dentro: esp });
    c.eLlega = T.etiqueta('', { obj: ancla(esp, [-0.9, 1.4, 0]), cls: 'num' });
    c.eSale = T.etiqueta('', { obj: ancla(esp, [0.9, 1.4, 0]), cls: 'num' });
    c.rayos = [];

    // --- refracción: aire arriba, un bloque abajo; la luz llega a 50° de la normal ---
    const MAT = [['aire', 1], ['agua', 1.33], ['vidrio', 1.5], ['diamante', 2.42]];
    const ref = c.ref = T.grupo();
    mesa(ref);
    c.bloque = T.caja({ t: [6, 1.8, 2], c: 'b1', opac: 0.05, en: [0, 1.1, 0], dentro: ref, sombra: false, redondo: 0.05 });
    for (let k = 0; k < 10; k++) T.caja({ t: [0.03, 0.2, 0.03], c: 'gris', en: [0, 0.35 + k * 0.4, 1.02], dentro: ref, sombra: false });
    c.eMat = T.etiqueta('', { obj: ancla(ref, [-2.2, 1, 1.1]), cls: 'grande' });
    c.eRef = T.etiqueta('', { obj: ancla(ref, [1.6, 0.6, 1.1]), cls: 'num' });
    T.etiqueta('aire · 50°', { obj: ancla(ref, [-1.6, 3.3, 1.1]), cls: 'num' });
    c.rRef = [];
    c.angRef = () => Math.asin(Math.sin(rad(50)) / MAT[c.mat][1]) * 180 / Math.PI;

    // --- eco: alguien grita frente a un muro; el sonido va y vuelve a 340 m/s (85 m = 1 de escena) ---
    const eco = c.eco = T.grupo();
    mesa(eco);
    T.cilindro({ r: 0.25, h: 1.2, c: 'a', en: [-4.4, 0.6, 0], dentro: eco });
    T.esfera({ r: 0.22, c: 'a1', en: [-4.4, 1.45, 0], dentro: eco, etq: 'tú', etqOff: [0, 0.5, 0] });
    c.muro = T.caja({ t: [0.4, 2.6, 3], c: 'n1', en: [-2, 1.3, 0], dentro: eco, redondo: 0.08 });
    c.pulso = T.esfera({ r: 0.16, c: 'oro', brillo: true, en: [-4.1, 1.45, 0], dentro: eco });
    c.eEco = T.etiqueta('', { obj: ancla(eco, [0, 3.6, 0]), cls: 'grande' });

    function pinta() {
      // cuerda
      const v = c.vFija || c.lam * c.f;
      c.lee.texto(c.vFija ? `$v = ${v}$ m/s · $f = ${c.f}$ Hz · $\\lambda = ${+(v / c.f).toFixed(2)}$ m` : `$\\lambda = ${c.lam}$ m · amplitud ${c.A} ${c.A === 1 ? 'cuadro' : 'cuadros'}`);
      T.ver(c.guia, c.seguida);
      // espejo
      c.rayos.forEach(r => T.quita(r)); c.rayos = [];
      const A = P(-c.th), B = P(c.th), O = [0, 0.13, 0];
      c.rayos.push(T.linea([A, O], { c: 'oro', r: 0.045, dentro: esp }), T.linea([O, B], { c: 'oro', r: 0.045, dentro: esp }));
      c.linterna.position.set(A[0] * 1.08, A[1] * 1.08, 0); c.linterna.rotation.set(0, 0, Math.PI + rad(c.th));
      c.eLlega.texto(`llega ${c.th}°`); c.eSale.texto(`sale ${c.th}°`);
      T.color(c.diana, c.th === 50 ? 'd' : 'c');
      // refracción
      c.rRef.forEach(r => T.quita(r)); c.rRef = [];
      const r = c.angRef(), Y = 2, L = 1.7;
      c.rRef.push(T.linea([[-2.6 * Math.sin(rad(50)), Y + 2.6 * Math.cos(rad(50)), 0], [0, Y, 0]], { c: 'oro', r: 0.045, dentro: ref }));
      c.rRef.push(T.linea([[0, Y, 0], [L * Math.sin(rad(r)), Y - L * Math.cos(rad(r)), 0]], { c: 'oro', r: 0.045, dentro: ref }));
      c.bloque.material.opacity = [0.05, 0.25, 0.4, 0.6][c.mat];
      c.eMat.texto(MAT[c.mat][0]); c.eRef.texto(`adentro ${Math.round(r)}°`);
      // eco
      c.muro.position.x = -4 + c.d / 85;
      c.eEco.texto(`muro a ${c.d} m · ida y vuelta ${2 * c.d} m · eco en ${+(2 * c.d / 340).toFixed(2)} s`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['cuerda', 'esp', 'ref', 'eco'].forEach(n => T.ver(c[n], n === cual));

    // Movimiento: la onda corre (despacio: un cuarto de su rapidez); la cuenta blanca solo sube y baja; el pulso del eco va y vuelve.
    let antes = 0, u = 0;
    T.cada(t => {
      const dt = Math.min(0.05, t - antes || 0); antes = t;
      c.fase += dt * 2 * Math.PI * c.f * 0.25;
      c.cuenta.position.y = y(-1.5);
      const muroX = -4 + c.d / 85 - 0.3, ida = muroX - (-4.1);
      u = (u + dt * 1.6 / Math.max(1, ida)) % 2;
      c.pulso.position.x = -4.1 + ida * (u < 1 ? u : 2 - u);
    });
    pinta();
    return c;
  },
  actos: {
    'icf-cn-ondas-1': {
      3: {
        invita: 'Por esta cuerda pasa una onda. Toca la cuenta blanca para marcar su lugar y mira si avanza con la onda o se queda.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 2, lam: 4, f: 1, vFija: 0, seguida: false }); c.pinta();
          T.camara([0, 4, 9], [0, 1.8, 0], 700);
          T.toca(c.cuenta, () => { c.seguida = true; c.pinta(); T.dice('La cuenta sube y baja junto a la raya, pero no avanza.'); });
        },
        meta: { cumple: c => c.seguida, bien: 'La cuenta sube y baja en su sitio mientras las crestas avanzan. Lo que viaja es la perturbación con su energía, no la cuerda.', resuelve(c) { c.seguida = true; c.pinta(); } },
      },
      9: {
        invita: 'Mueve los dos mandos y arma tu onda: déjala con 2 cuadros de amplitud y 3 m de una cresta a la siguiente. Usa el tablero para medir.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 1, lam: 6, f: 0.6, vFija: 0, seguida: false }); c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const pA = T.esfera({ r: 0.18, c: 'blanco', en: [4.9, 2.2, 0.4] });
          T.arrastra(pA, { eje: 'y', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Amplitud', texto: v => `${v} ${v === 1 ? 'cuadro' : 'cuadros'}`, mapa: v => 1.8 + v * 0.4, al: v => { c.A = v; c.pinta(); } });
          const pL = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, 1.3] });
          T.arrastra(pL, { eje: 'x', de: 1, a: 6, paso: 1, valor: 6, nombre: 'De cresta a cresta', texto: v => `${v} m`, mapa: v => -4 + (v - 1) * 0.8, al: v => { c.lam = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.vFija && c.A === 2 && c.lam === 3, bien: 'La amplitud va del centro a la cresta, 2 cuadros; la longitud de onda, de una cresta a la siguiente, 3 m. Son medidas distintas de la misma onda.', resuelve(c) { c.A = 2; c.lam = 3; c.pinta(); } },
      },
      16: {
        invita: 'En esta cuerda la onda viaja a 6 m/s. Mueve la frecuencia con el mando y mira la longitud de onda: busca la frecuencia con la que cada onda mide 2 m.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 2, vFija: 6, f: 1, lam: 6, seguida: false }); c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const pF = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, 1.3] });
          T.arrastra(pF, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Frecuencia', texto: v => `${v} Hz`, mapa: v => -4 + (v - 1) * 0.8, al: v => { c.f = v; c.lam = 6 / v; c.pinta(); } });
        },
        meta: { cumple: c => c.vFija === 6 && c.f === 3, bien: '$6 \\div 3 = 2$ m. El medio pone la rapidez y no cambia: si la frecuencia sube, cada onda se acorta.', resuelve(c) { c.f = 3; c.lam = 2; c.pinta(); } },
      },
    },
    'icf-cn-ondas-2': {
      9: {
        invita: 'Una linterna apunta al espejo. Cambia con el mando el ángulo con que llega la luz hasta que el rayo que rebota dé en la diana.',
        pon(T, c) {
          c.muestra('esp'); c.th = 20; c.pinta();
          T.camara([0, 3.5, 9], [0, 1.6, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.5, 0.3, 1.3] });
          T.arrastra(p, { eje: 'x', de: 10, a: 80, paso: 5, valor: 20, nombre: 'Ángulo de llegada', texto: v => `${v}° de la normal`, mapa: v => -3.5 + (v - 10) * 0.04, al: v => { c.th = v; c.pinta(); } });
        },
        meta: { cumple: c => c.th === 50, bien: 'Llega a 50° de la normal y sale a 50°: en la reflexión el ángulo de salida es igual al de llegada, medido desde la normal.', resuelve(c) { c.th = 50; c.pinta(); } },
      },
      14: {
        invita: 'Gritas frente a un muro y el sonido va a 340 m/s. Mueve el muro con el mando y ponlo donde el eco tarde 2 segundos en volver.',
        pon(T, c) {
          c.muestra('eco'); c.d = 170; c.pinta();
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          T.arrastra(c.muro, { eje: 'x', de: 170, a: 680, paso: 85, valor: 170, nombre: 'Distancia al muro', texto: v => `${v} m`, mapa: v => -4 + v / 85, al: v => { c.d = v; c.pinta(); } });
        },
        meta: { cumple: c => c.d === 340, bien: 'El sonido va y vuelve: $2 \\cdot 340 = 680$ m de recorrido en 2 s. El muro está a la mitad del recorrido, a 340 m.', resuelve(c) { c.d = 340; c.pinta(); } },
      },
      18: {
        invita: 'La luz llega del aire a 50° de la normal. Cambia con el mando el material de abajo y busca el que deja el rayo de adentro a menos de 20° de la normal.',
        pon(T, c) {
          c.muestra('ref'); c.mat = 0; c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Material de abajo', texto: v => ['aire', 'agua', 'vidrio', 'diamante'][v], mapa: v => -3 + v * 1.2, al: v => { c.mat = v; c.pinta(); } });
        },
        meta: { cumple: c => c.mat === 3, bien: 'En el diamante la luz va mucho más despacio y se dobla hasta unos 18° de la normal. Cuanto más la frena el material, más se acerca a la normal.', resuelve(c) { c.mat = 3; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-cn-organelos.js
// Maqueta 3D del mundo «Dentro de la Célula» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes,
// armados una vez y mostrados de a uno (c.muestra): una célula con sus organelos y una bandeja con las piezas de la vegetal,
// una mitocondria que respira, una planta con su lámpara y una enzima que corta.
TRES.escenas['icf-cn-organelos'] = {
  titulo: 'Dentro de la célula en 3D: arrastra para girar, toca los organelos y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, tocados: new Set(), puestas: new Set(), dio: new Set(), act: 0, n: 1, puertas: new Set(), luz: 1, dia: true, vioNoche: false, cortes: 0, encajo: false, temp: 10 };
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- célula animal con organelos y, al lado, la bandeja con lo que la vuelve vegetal ---
    const cel = c.g.cel = T.grupo(); base(cel);
    const C0 = [-1.4, 2, 0];
    T.esfera({ r: 1.9, c: 'b', opac: 0.25, en: C0, dentro: cel });
    const nucleo = T.esfera({ r: 0.6, c: 'a', en: [-1.2, 2.2, 0.3], dentro: cel });
    const mito = T.grupo({ dentro: cel, en: [-2.3, 1.5, 0.6], rot: [0, 0.6, 0.3] });
    T.esfera({ r: 0.4, c: 'c', esc: [1.7, 0.8, 0.8], dentro: mito });
    T.tubo([[-0.5, 0, 0.3], [-0.25, 0.15, 0.3], [0, -0.15, 0.3], [0.25, 0.15, 0.3], [0.5, 0, 0.3]], { r: 0.04, c: 'c3', dentro: mito });
    const ribos = T.grupo({ dentro: cel });
    for (let k = 0; k < 9; k++) T.esfera({ r: 0.09, c: 'n1', en: [-1.4 + (az(k) - 0.4) * 2.4, 1.3 + az(k + 9) * 1.2, 0.9 + az(k + 20) * 0.6], dentro: ribos });
    [[nucleo, 'núcleo', 'Núcleo: guarda las instrucciones, casi todo el ADN.'],
      [mito, 'mitocondria', 'Mitocondria: saca energía útil del alimento.'],
      [ribos, 'ribosomas', 'Ribosomas: los puntitos que arman proteínas.']].forEach(([o, n, txt]) => T.toca(o, () => { c.tocados.add(n); T.brillo(o, true); T.dice(txt); }));
    // piezas de la célula vegetal: empiezan en la bandeja y, al tocarlas, entran a la célula
    T.caja({ t: [2.4, 0.15, 4.6], c: 'n1', en: [3.6, 0.08, 0], dentro: cel });
    const pieza = (n, arma, bandeja, dentro_, txt) => {
      const g = T.grupo({ dentro: cel }); arma(g);
      const p = { g, bandeja, dentro: dentro_ };
      T.toca(g, () => { if (c.puestas.has(n)) return; c.puestas.add(n); T.anima(g, { en: dentro_, esc: 1 }, 900, { resorte: true }); T.dice(txt); });
      return p;
    };
    c.piezas = {
      pared: pieza('pared', g => T.caja({ t: [4.4, 4.2, 4.2], c: 'd', opac: 0.2, dentro: g, redondo: 0.1 }), [3.6, 0.7, -1.5], C0, 'Pared: una caja firme por fuera de la membrana.'),
      vacuola: pieza('vacuola', g => T.esfera({ r: 0.9, c: 'b1', opac: 0.55, dentro: g }), [3.6, 0.7, 0], [-1.6, 1.6, -0.6], 'Vacuola grande: un depósito de agua que llena casi toda la célula.'),
      cloro: pieza('cloroplastos', g => [[-0.5, 0.2, 0], [0.4, -0.3, 0.2], [0.1, 0.5, -0.3]].forEach(p => T.esfera({ r: 0.28, c: 'd', esc: [1.5, 0.7, 0.9], en: p, dentro: g })), [3.6, 0.7, 1.5], [-0.4, 2.4, 0.4], 'Cloroplastos: los verdes, donde se hace la fotosíntesis.'),
    };
    c.bandeja = () => Object.values(c.piezas).forEach(p => { p.g.position.set(...p.bandeja); p.g.scale.setScalar(0.4); });

    // --- mitocondria grande: entran glucosa y oxígeno; salen CO₂, agua y ATP ---
    const mit = c.g.mit = T.grupo(); base(mit);
    const cap = T.grupo({ dentro: mit, en: [0, 1.6, 0] });
    T.cilindro({ r: 1.1, h: 3, c: 'c', opac: 0.5, rot: [0, 0, Math.PI / 2], dentro: cap });
    T.esfera({ r: 1.1, c: 'c', opac: 0.5, en: [-1.5, 0, 0], dentro: cap }); T.esfera({ r: 1.1, c: 'c', opac: 0.5, en: [1.5, 0, 0], dentro: cap });
    const pl = []; for (let i = 0; i <= 12; i++) pl.push([-1.9 + i * 0.32, (i % 2 ? 0.55 : -0.55), 0]);
    T.tubo(pl, { r: 0.07, c: 'c3', dentro: cap });   // crestas
    c.gluc = T.caja({ t: [0.6, 0.6, 0.6], c: 'oro', en: [-4.2, 0.6, -1], dentro: mit, etq: 'glucosa', etqOff: [0, 0.7, 0] });
    c.oxi = T.grupo({ dentro: mit, en: [-4.2, 0.6, 1.2] });
    T.esfera({ r: 0.28, c: 'b', en: [-0.2, 0, 0], dentro: c.oxi }); T.esfera({ r: 0.28, c: 'b', en: [0.2, 0, 0], dentro: c.oxi });
    c.oxi.userData.etq = T.etiqueta('oxígeno', { obj: c.oxi, off: [0, 0.7, 0] });
    c.salen = T.grupo({ dentro: mit, en: [3.9, 0, 0] });
    T.esfera({ r: 0.3, c: 'gris', en: [0, 0.6, -1.4], dentro: c.salen, etq: 'CO₂', etqOff: [0, 0.6, 0] });
    T.esfera({ r: 0.3, c: 'b1', en: [0, 0.6, 0], dentro: c.salen, etq: 'agua', etqOff: [0, 0.6, 0] });
    c.atp = T.cilindro({ r: 0.3, h: 0.8, c: 'd', en: [0, 0.6, 1.4], brillo: true, dentro: c.salen, etq: 'energía: ATP', etqOff: [0, 0.8, 0] });
    [[c.gluc, 'glucosa'], [c.oxi, 'oxígeno']].forEach(([o, n]) => T.toca(o, () => {
      if (c.dio.has(n)) return; c.dio.add(n); T.anima(o, { en: [-1.2, 1.6, n === 'glucosa' ? -0.3 : 0.3], esc: 0.6 }, 800);
      T.dice(c.dio.size === 2 ? 'Con los dos adentro, la mitocondria trabaja: mira lo que sale.' : `Entró ${n}. ¿Qué más necesita?`); pinta();
    }));
    // oxígeno que entra y CO₂ que sale, más rápido con más actividad
    T.particulas(18, { r: 0.08, c: 'b', dentro: mit, mueve: (q, t, k) => {
      if (!c.flujo || k >= 6 * (c.act + 1)) return q.set(0, -50, 0);
      const f = (t * (0.25 + c.act * 0.3) + az(k)) % 1, ida = k % 2 === 0;
      q.set(ida ? -4 + f * 3 : 1.5 + f * 2.6, 1.6 + (az(k + 4) - 0.5) * 1.2, (az(k + 8) - 0.5) * 1.4);
    } });
    c.lecM = T.etiqueta('', { obj: cap, off: [0, 2, 0], cls: 'grande' });

    // --- planta en una maceta con su lámpara ---
    const pla = c.g.pla = T.grupo(); base(pla);
    T.cilindro({ r: 0.9, r2: 0.7, h: 1, c: 'n1', en: [0, 0.5, 0], dentro: pla });
    c.raiz = T.grupo({ dentro: pla });
    [[-0.5, 0.5], [0, 0.6], [0.5, 0.5]].forEach(([x, z], k) => T.tubo([[0, 0.9, 0], [x * 0.6, 0.6, z * 0.3], [x, 0.25, (k - 1) * 0.4]], { r: 0.04, c: 'blanco', dentro: c.raiz }));
    T.caja({ t: [0.9, 0.3, 0.9], c: 'n3', en: [0, 0.95, 0], opac: 0.4, dentro: c.raiz });   // tierra (se ve la raíz a través)
    T.cilindro({ r: 0.07, h: 2.2, c: 'c', en: [0, 2.1, 0], dentro: pla });
    c.hoja = T.grupo({ dentro: pla });
    [[-0.6, 2.2, 0.6], [0.6, 2.7, -0.6], [0, 3.2, 0]].forEach(([x, y, r]) => T.esfera({ r: 0.55, c: 'd', esc: [1.4, 0.18, 0.7], en: [x, y, 0], rot: [0, 0, r], dentro: c.hoja }));
    T.toca(c.raiz, () => { c.puertas.add('raíz'); T.dice('Por la raíz entran el agua y las sales del suelo.'); });
    T.toca(c.hoja, () => { c.puertas.add('hoja'); T.dice('Por la hoja entran el CO₂ del aire, por los estomas, y la luz.'); });
    c.lampara = T.esfera({ r: 0.45, c: 'oro', brillo: true, en: [-4, 3, 0], dentro: pla });
    T.toca(c.lampara, () => { c.dia = !c.dia; if (!c.dia) c.vioNoche = true; pinta(); T.dice(c.dia ? 'De día: hace fotosíntesis y también respira.' : 'De noche: sin luz no hay fotosíntesis; solo respira.'); });
    c.BURB = [0, 2, 5, 8, 10, 11, 11];   // burbujas por minuto según la cercanía de la lámpara
    T.particulas(14, { r: 0.08, c: 'blanco', dentro: pla, mueve: (q, t, k) => {
      if (!c.dia || k >= Math.round(c.BURB[c.luz] * 14 / 11)) return q.set(0, -50, 0);
      const f = (t * 0.35 + az(k)) % 1; q.set(0.4 + (az(k + 2) - 0.5) * 1.4, 2.2 + f * 1.8, (az(k + 6) - 0.5) * 0.8);
    } });
    c.gases = [];
    c.lecP = T.etiqueta('', { obj: c.hoja, off: [2.4, 3.6, 0], cls: 'grande' });

    // --- enzima: una cadena para cortar, tres moléculas para probar y un termómetro ---
    const enz = c.g.enz = T.grupo(); base(enz);
    c.cadena = T.grupo({ dentro: enz });
    c.uniones = [];
    for (let i = 0; i < 8; i++) T.esfera({ r: 0.32, c: 'oro', en: [-3.5 + i, 0.6, -1.6], dentro: c.cadena });
    for (let i = 0; i < 7; i++) {
      const u = T.cilindro({ r: 0.09, h: 0.5, c: 'gris', en: [-3 + i, 0.6, -1.6], rot: [0, 0, Math.PI / 2], dentro: c.cadena });
      T.toca(u, () => { if (!u.visible) return; T.ver(u, false); c.cortes++; pinta(); T.dice(`${c.cortes} corte${c.cortes > 1 ? 's' : ''}: ${c.cortes + 1} trozos.`); });
      c.uniones.push(u);
    }
    c.enzima = T.grupo({ dentro: enz, en: [0, 1.4, 0.6] });
    c.cuerpoE = T.esfera({ r: 1, c: 'a', esc: [1.4, 1, 1], dentro: c.enzima });
    T.caja({ t: [0.62, 0.62, 0.9], c: 'n', en: [0, 0.75, 0.3], dentro: c.enzima });   // el sitio con forma de cubo
    c.etqE = T.etiqueta('enzima', { obj: c.enzima, off: [-1.9, 0.6, 0] });
    c.mols = [['esfera', T.esfera({ r: 0.3, c: 'b', dentro: enz })], ['cubo', T.caja({ t: [0.55, 0.55, 0.55], c: 'c', dentro: enz })], ['cono', T.cono({ r: 0.3, h: 0.6, c: 'd', dentro: enz })]];
    c.molsEn = [[-3, 0.4, 2], [0, 0.4, 2.4], [3, 0.4, 2]];
    c.mols.forEach(([n, o], k) => T.toca(o, () => {
      const sitio = [0, 2.3, 0.9];
      if (n === 'cubo') { c.encajo = true; T.anima(o, { en: sitio }, 700).then(() => T.anima(o, { en: [1.6, 0.4, 2.4], esc: [1, 0.5, 1] }, 600)); T.dice('Encaja con su sitio: la enzima la corta y queda libre para otra.'); }
      else { T.anima(o, { en: [sitio[0], sitio[1] + 0.6, sitio[2]] }, 500).then(() => T.anima(o, { en: c.molsEn[k] }, 600, { resorte: true })); T.dice('No encaja: su forma no es la del sitio.'); }
    }));
    c.barra = T.caja({ t: [0.5, 1, 0.5], c: 'c', en: [3.8, 0.5, -0.6], dentro: enz });
    c.lecE = T.etiqueta('', { obj: c.barra, off: [0, 1.6, 0], cls: 'grande' });

    function pinta() {
      // mitocondria
      c.flujo = c.dio.size === 2;
      T.ver(c.salen, c.flujo);
      c.atp.scale.y = 1 + c.act * 0.6;
      c.lecM.texto(c.modoN
        ? `${c.n} glucosa${c.n > 1 ? 's' : ''} + ${6 * c.n} O₂ → ${6 * c.n} CO₂ + ${6 * c.n} agua`
        : (c.flujo ? ['en reposo', 'caminando', 'corriendo'][c.act] + ' · ' + ['poco', 'más', 'mucho'][c.act] + ' oxígeno y CO₂' : 'esperando ingredientes'));
      // planta
      c.lampara.position.x = -4.4 + c.luz * 0.55;
      T.brillo(c.lampara, c.dia, 'oro');
      c.gases.forEach(f => T.quita(f)); c.gases = [];
      if (c.verGases) {
        c.gases.push(T.flecha([2.8, 3.1, 0.6], [1.2, 2.9, 0.4], { c: c.dia ? 'gris' : 'b', r: 0.06, dentro: c.g.pla }));
        c.gases.push(T.flecha([1.2, 2.5, -0.4], [2.8, 2.3, -0.6], { c: c.dia ? 'b' : 'gris', r: 0.06, dentro: c.g.pla }));
      }
      c.lecP.texto(c.verGases ? (c.dia ? 'de día: entra CO₂ · sale O₂' : 'de noche: entra O₂ · sale CO₂') : `${c.dia ? c.BURB[c.luz] : 0} burbujas por minuto`);
      // enzima: actividad según la temperatura (óptima cerca de 37 °C; desde 50 °C pierde la forma)
      const a = c.temp <= 37 ? c.temp / 37 : c.temp < 50 ? (50 - c.temp) / 13 : 0;
      c.barra.scale.y = 0.1 + a * 2.6; c.barra.position.y = c.barra.scale.y / 2;
      c.cuerpoE.scale.set(1.4, c.temp >= 50 ? 0.55 : 1, 1); T.color(c.cuerpoE, c.temp >= 50 ? 'gris' : 'a');
      c.lecE.texto(c.modoT ? `${c.temp} °C · actividad ${Math.round(a * 100)} %` : `cortes: ${c.cortes} · trozos: ${c.cortes + 1}`);
    }
    c.pinta = pinta;
    const etqs = { mit: [c.lecM], pla: [c.lecP], enz: [c.lecE] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
    };
    c.bandeja(); pinta();
    return c;
  },
  actos: {
    'icf-cn-organelos-1': {
      7: {
        invita: 'Dentro de esta célula animal hay piezas pequeñas. Toca la esfera azul, la pieza con pliegues y los puntitos oscuros para saber el oficio de cada una.',
        pon(T, c) { c.muestra('cel'); c.tocados.clear(); c.bandeja(); c.puestas.clear(); T.camara([-1, 5.5, 7.5], [-1.2, 1.8, 0], 700); },
        meta: { cumple: c => c.tocados.size >= 3, bien: 'Cada organelo tiene su oficio: el núcleo guarda las instrucciones, la mitocondria da energía y los ribosomas arman proteínas.', resuelve(c) { ['núcleo', 'mitocondria', 'ribosomas'].forEach(n => c.tocados.add(n)); } },
      },
      15: {
        invita: 'Vamos a volver esta célula animal una célula de hoja. Toca cada pieza de la bandeja de la derecha para meterla en la célula.',
        pon(T, c) { c.muestra('cel'); c.puestas.clear(); c.bandeja(); T.camara([0.5, 6.5, 8.5], [0.5, 1.5, 0], 700); },
        meta: { cumple: c => c.puestas.size === 3, bien: 'Lo común más tres piezas propias: pared, vacuola grande y cloroplastos. Así es una célula de hoja.', resuelve(c) { ['pared', 'vacuola', 'cloroplastos'].forEach(n => c.puestas.add(n)); } },
      },
    },
    'icf-cn-organelos-2': {
      5: {
        invita: 'Esta es una mitocondria por dentro. Toca la glucosa y el oxígeno de la izquierda para meterlos y mira qué sale por la derecha.',
        pon(T, c) {
          c.muestra('mit'); c.dio.clear(); c.act = 0; c.modoN = false;
          c.gluc.position.set(-4.2, 0.6, -1); c.gluc.scale.setScalar(1); c.oxi.position.set(-4.2, 0.6, 1.2); c.oxi.scale.setScalar(1);
          c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
        },
        meta: { cumple: c => c.dio.size === 2, bien: 'Entran glucosa y oxígeno; salen CO₂, agua y energía guardada en ATP. Eso es la respiración celular.', resuelve(c) { c.dio.add('glucosa'); c.dio.add('oxígeno'); c.pinta(); } },
      },
      17: {
        invita: 'La mitocondria ya trabaja. Mueve el mando de la actividad de reposo a correr y mira cuánto oxígeno entra y cuánto ATP se gasta.',
        pon(T, c) {
          c.muestra('mit'); c.dio = new Set(['glucosa', 'oxígeno']); c.act = 0; c.modoN = false;
          c.gluc.position.set(-1.2, 1.6, -0.3); c.oxi.position.set(-1.2, 1.6, 0.3); c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
          const pie = T.esfera({ r: 0.25, c: 'blanco', en: [-2, 0.3, 2.6] });
          T.arrastra(pie, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Actividad', texto: v => ['reposo', 'caminar', 'correr'][v], mapa: v => -2 + v * 2, al: v => { c.act = v; c.pinta(); } });
        },
        meta: { cumple: c => c.act === 2, bien: 'Correr gasta más ATP: la mitocondria usa más oxígeno y glucosa y suelta más CO₂ y calor. Por eso respiras más rápido.', resuelve(c) { c.act = 2; c.pinta(); } },
      },
      21: {
        invita: 'Ahora cuenta moléculas. Mueve el mando de las glucosas hasta 3 y lee cuántas moléculas de oxígeno hacen falta y cuántas de CO₂ salen.',
        pon(T, c) {
          c.muestra('mit'); c.dio = new Set(['glucosa', 'oxígeno']); c.act = 0; c.modoN = true; c.n = 1;
          c.gluc.position.set(-1.2, 1.6, -0.3); c.oxi.position.set(-1.2, 1.6, 0.3); c.pinta(); T.camara([0, 6, 8.5], [0, 1.2, 0], 700);
          const g = T.caja({ t: [0.4, 0.4, 0.4], c: 'oro', en: [-2, 0.3, 2.6] });
          T.arrastra(g, { eje: 'x', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Glucosas', texto: v => `${v}`, mapa: v => -2 + (v - 1), al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 3, bien: 'Por cada glucosa van seis de cada una: con 3 glucosas, 3 × 6 = 18 de oxígeno, 18 de CO₂ y 18 de agua.', resuelve(c) { c.n = 3; c.pinta(); } },
      },
    },
    'icf-cn-organelos-3': {
      3: {
        invita: 'Esta planta toma cosas por dos lados. Gira la maceta para ver la raíz y toca la raíz y las hojas para saber qué entra por cada una.',
        pon(T, c) { c.muestra('pla'); c.puertas.clear(); c.dia = true; c.luz = 3; c.verGases = false; c.pinta(); T.camara([0, 4.5, 8], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.puertas.size === 2, bien: 'Por la raíz entran agua y sales; por la hoja, el CO₂ del aire y la luz. No come tierra: fabrica su comida con eso.', resuelve(c) { c.puertas.add('raíz'); c.puertas.add('hoja'); } },
      },
      13: {
        invita: 'La planta suelta burbujas de oxígeno. Acerca la lámpara paso a paso y cuenta las burbujas. ¿Siguen subiendo igual hasta el final?',
        pon(T, c) {
          c.muestra('pla'); c.dia = true; c.luz = 1; c.verGases = false; c.pinta(); T.camara([-1, 5, 8.5], [-1, 2, 0], 700);
          T.arrastra(c.lampara, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Cercanía de la lámpara', texto: v => `${v} de 6`, mapa: v => -4.4 + v * 0.55, al: v => { c.luz = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luz === 6, bien: 'Con más luz, más burbujas: 2, 5, 8, 10… pero muy cerca ya casi no suben. Otra cosa, como el CO₂, empieza a faltar.', resuelve(c) { c.luz = 6; c.pinta(); } },
      },
      17: {
        invita: 'Las flechas muestran los gases que entran y salen de la hoja. Toca la lámpara para apagarla, como de noche, y otra vez para prenderla.',
        pon(T, c) { c.muestra('pla'); c.dia = true; c.vioNoche = false; c.luz = 4; c.verGases = true; c.pinta(); T.camara([1, 5, 8.5], [0.5, 2.2, 0], 700); },
        meta: { cumple: c => c.vioNoche && c.dia, bien: 'De día gana la fotosíntesis: entra CO₂ y sale oxígeno. De noche solo respira: entra oxígeno y sale CO₂.', resuelve(c) { c.vioNoche = true; c.dia = true; c.pinta(); } },
      },
    },
    'icf-cn-organelos-4': {
      14: {
        invita: 'Esta cadena tiene ocho piezas. Toca las uniones grises para cortarla hasta dejar todas las piezas sueltas, y cuenta tus cortes.',
        pon(T, c) { c.muestra('enz'); c.modoT = false; c.cortes = 0; c.uniones.forEach(u => T.ver(u, true)); c.pinta(); T.camara([0, 6, 7], [0, 0.6, -1.2], 700); },
        meta: { cumple: c => c.cortes === 7, bien: 'Siete cortes para ocho piezas: los cortes son los trozos que quieres menos uno.', resuelve(c) { c.cortes = 7; c.pinta(); } },
      },
      16: {
        invita: 'La enzima tiene un sitio con una forma. Toca cada molécula de adelante para probar si encaja y busca la que la enzima puede cortar.',
        pon(T, c) { c.muestra('enz'); c.modoT = false; c.encajo = false; c.mols.forEach(([, o], k) => { o.position.set(...c.molsEn[k]); o.scale.setScalar(1); }); c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, 0.8], 700); },
        meta: { cumple: c => c.encajo, bien: 'Solo encaja la molécula con la forma de su sitio. La enzima la corta, la suelta y queda lista para otra: no se gasta.', resuelve(c) { c.encajo = true; } },
      },
      20: {
        invita: 'Esta enzima es de tu cuerpo. Mueve el termómetro y busca la temperatura a la que trabaja más rápido. Luego súbela mucho más.',
        pon(T, c) {
          c.muestra('enz'); c.modoT = true; c.temp = 10; c.pinta(); T.camara([1.5, 5.5, 8], [1.5, 1.2, 0], 700);
          const t = T.cilindro({ r: 0.15, h: 0.8, c: 'oro', en: [-1, 0.4, 2.7] });
          T.arrastra(t, { eje: 'x', de: 0, a: 70, paso: 1, valor: 10, nombre: 'Temperatura', texto: v => `${v} °C`, mapa: v => -3 + v * 0.08, al: v => { c.temp = v; c.pinta(); } });
        },
        meta: { cumple: c => Math.abs(c.temp - 37) <= 2, bien: 'Cerca de 37 °C trabaja mejor: es su temperatura óptima. Más caliente pierde la forma, ya no encaja nada y la actividad cae a cero.', resuelve(c) { c.temp = 37; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-cn-particulas.js
// Maqueta 3D del mundo «Átomos, Moléculas y Calor» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// química con bolitas: un papel de aluminio que se parte hasta llegar al átomo, moléculas que se arman con mandos y cuyas
// fórmulas se escriben solas, frascos con partículas que se mueven (elemento, compuesto o mezcla), hierro y azufre con un imán
// y una llama, y vasos con partículas que se agitan según la temperatura y se pasan calor al tocarse.
TRES.escenas['icf-cn-particulas'] = (() => {
  // Color y tamaño de cada clase de átomo (las etiquetas dicen cuál es cuál).
  const AT = { H: ['blanco', 0.2], O: ['a', 0.3], C: ['gris', 0.3], N: ['c', 0.29], S: ['d', 0.34], Cl: ['b', 0.32], He: ['a1', 0.24], Ne: ['c1', 0.26], Al: ['gris', 0.22] };
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => (n > 1 ? String(n).split('').map(d => SUB[+d]).join('') : '');
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };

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

  // Una molécula: el primer átomo en el centro y los demás alrededor, de cara a la cámara. `doblada` para el agua.
  function molecula(c, partes, en, op = {}) {
    const g = c.pz('grupo', { en, dentro: op.dentro });
    const pon = (s, p) => { const [col, r] = AT[s]; c.T.esfera({ r: r * (op.esc || 1), c: col, en: p, dentro: g }); };
    if (partes.length === 1) pon(partes[0], [0, 0, 0]);
    else if (partes.length === 2) { const d = (AT[partes[0]][1] + AT[partes[1]][1]) * 0.75 * (op.esc || 1); pon(partes[0], [-d / 2, 0, 0]); pon(partes[1], [d / 2, 0, 0]); }
    else {
      pon(partes[0], [0, 0, 0]);
      const otros = partes.slice(1), n = otros.length;
      otros.forEach((s, i) => {
        const a = op.doblada ? -Math.PI / 2 + (i - (n - 1) / 2) * 1.82 : Math.PI + i * 2 * Math.PI / n;
        const d = (AT[partes[0]][1] + AT[s][1]) * 0.8 * (op.esc || 1);
        pon(s, [d * Math.cos(a), -d * Math.sin(a) * (op.doblada ? 1 : 0.75), op.doblada ? 0 : d * Math.sin(a) * 0.4]);
      });
    }
    return g;
  }
  // Partículas que rebotan en una caja [x0,x1]×[y0,y1]×[z0,z1]; `reloj` lleva el tiempo de cada caja (cambia su rapidez).
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));
  // Un frasco de vidrio con partículas que vuelan dentro.
  function frasco(c, x, especies, op = {}) {
    c.pz('cilindro', { r: 1.35, h: 2.8, c: 'b1', opac: 0.13, en: [x, 1.45, 0], sombra: false });
    c.pz('cilindro', { r: 1.0, h: 0.3, c: 'gris', en: [x, 3.0, 0] });
    const ps = [];
    especies.forEach(([partes, n]) => { for (let i = 0; i < n; i++) ps.push(molecula(c, partes, [x, 1.4, 0], { esc: op.esc || 0.7 })); });
    return t => ps.forEach((o, k) => { rebota(o, k, t * 1.4, [x - 0.85, x + 0.85, 0.45, 2.5, -0.7, 0.7]); o.rotation.set(0, t * 0.4 + k, Math.sin(t * 0.6 + k) * 0.5); });
  }
  // Un vaso con agua y partículas que se agitan más rápido cuanto más caliente.
  const rapidez = T => 0.25 + Math.max(0, T) / 30;

  return {
    titulo: 'Partículas en 3D: arrastra para girar, toca los frascos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.T = T;
      c.escena(() => { c.mueve = frasco(c, 0, [[['O', 'H', 'H'], 5], [['O', 'O'], 4]]); });
      return c;
    },
    actos: {
      'icf-cn-particulas-1': {
        0: {
          invita: 'Este es un cuadro de papel de aluminio. Tócalo para partirlo por la mitad, una y otra vez. ¿Hasta dónde puedes seguir partiendo y que siga siendo aluminio?',
          pon(T, c) {
            c.cortes = 0;
            const lado = k => 3.2 * Math.pow(0.6, k);
            const hoja = T.caja({ t: [3.2, 0.06, 3.2], c: 'gris', metal: 0.7, rugoso: 0.3, en: [0, 0.6, 0] });
            const rot = T.etiqueta('aluminio', { obj: hoja, off: [0, 0.8, 0], cls: 'grande' });
            const DICE = ['Dos pedazos: cada uno sigue siendo aluminio.', 'Más pequeño, y todavía es aluminio.', 'Ya casi no se ve, y sigue siendo aluminio.', 'Llegaste a la pieza más pequeña que aún es aluminio: el átomo.'];
            c.escena(() => {
              if (c.cortes < 4) return;
              for (let k = 0; k < 27; k++) c.pz('esfera', { r: 0.28, c: 'gris', metal: 0.5, en: [-0.7 + (k % 3) * 0.7, 0.9 + Math.floor(k / 9) * 0.7, -0.7 + (Math.floor(k / 3) % 3) * 0.7] });
              c.et('átomos de aluminio, millones de veces más grandes', { en: [0, 3.4, 0] });
            });
            T.toca(hoja, () => {
              if (c.cortes >= 4) { T.dice('Si partes un átomo, ya no tienes aluminio: esa es la pieza más pequeña.'); return; }
              c.cortes++;
              const trozo = T.caja({ t: [lado(c.cortes), 0.06, lado(c.cortes)], c: 'gris', metal: 0.7, en: [0, 0.6, 0] });
              T.anima(trozo, { en: [-3.6 + c.cortes * 0.9, 0.2, 1.8 - c.cortes * 0.2] }, 700);
              T.anima(hoja, { esc: [Math.pow(0.6, c.cortes), 1, Math.pow(0.6, c.cortes)] }, 600, { resorte: true });
              if (c.cortes >= 4) { T.ver(hoja, false); rot.ver(false); c.redib(); T.camara([0, 4.5, 6], [0, 1.6, 0], 900); }
              T.dice(DICE[c.cortes - 1]);
            });
            T.camara([0, 6.5, 7.5], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.cortes >= 4, bien: 'Cada pedazo seguía siendo aluminio hasta llegar a la pieza más pequeña que todavía lo es: el átomo. Todo está hecho de átomos.', resuelve(c) { c.cortes = 4; c.redib(); } },
        },
        9: {
          invita: 'Mueve los mandos de carbonos y oxígenos para armar una molécula. Mira qué fórmula aparece y junto a qué letra sale el número pequeño. Arma la de CO₂.',
          pon(T, c) {
            c.nC = 1; c.nO = 1;
            c.dib = () => {
              const partes = [...Array(c.nC).fill('C'), ...Array(c.nO).fill('O')];
              const m = molecula(c, partes, [0, 1.9, 0], { esc: 1.6 });
              c.mueve = t => { m.rotation.y = Math.sin(t * 0.5) * 0.5; };
              c.et(`$\\mathrm{C${c.nC > 1 ? '_' + c.nC : ''}${c.nO ? 'O' + (c.nO > 1 ? '_' + c.nO : '') : ''}}$`, { en: [0, 3.8, 0], cls: 'grande' });
              c.et(`${c.nC} de carbono + ${c.nO} de oxígeno = ${c.nC + c.nO} átomos`, { en: [0, 3.25, 0] });
            };
            c.mando({ nombre: 'Carbonos', de: 1, a: 2, valor: 1, x: [-4.4, -0.8], c: 'gris', al: v => { c.nC = v; } });
            c.mando({ nombre: 'Oxígenos', de: 0, a: 3, valor: 1, x: [0.8, 4.4], c: 'a', al: v => { c.nO = v; } });
            c.redib(); T.camara([0, 5.5, 8], [0, 1.8, 0], 700);
          },
          meta: { cumple: c => c.nC === 1 && c.nO === 2, bien: 'Un carbono y dos oxígenos: CO₂. El 2 pequeño va con el oxígeno, el símbolo que tiene antes; el carbono, sin número, es uno solo.', resuelve(c) { c.nC = 1; c.nO = 2; c.redib(); } },
        },
        15: {
          invita: 'Mueve el mando del número grande y mira cuántas moléculas de agua aparecen y cuántos átomos de cada clase hay. Deja sobre la mesa justo 6 hidrógenos.',
          pon(T, c) {
            c.coef = 1;
            c.dib = () => {
              const ms = [];
              for (let i = 0; i < c.coef; i++) ms.push(molecula(c, ['O', 'H', 'H'], [(i - (c.coef - 1) / 2) * 2.1, 1.6, 0], { doblada: true, esc: 1.5 }));
              c.mueve = t => ms.forEach((m, k) => { m.position.y = 1.6 + 0.12 * Math.sin(t * 1.2 + k); });
              c.et(`$${c.coef > 1 ? c.coef + '\\,' : ''}\\mathrm{H_2O}$`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`hidrógenos: ${c.coef} × 2 = ${2 * c.coef} · oxígenos: ${c.coef} × 1 = ${c.coef}`, { en: [0, 3.05, 0] });
            };
            c.mando({ nombre: 'Número grande', de: 1, a: 4, valor: 1, x: [-3, 3], c: 'b', al: v => { c.coef = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.coef === 3, bien: 'Tres moléculas de H₂O traen 3 × 2 = 6 hidrógenos y 3 oxígenos. El número grande multiplica toda la molécula; el pequeño, solo su símbolo.', resuelve(c) { c.coef = 3; c.redib(); } },
        },
        23: {
          invita: 'Con átomos sueltos se arman moléculas de agua solas, cada una con 2 H y 1 O. Mueve los mandos hasta armar 3 moléculas sin que sobre ningún átomo.',
          pon(T, c) {
            c.H = 4; c.O = 1;
            c.dib = () => {
              const m = Math.min(Math.floor(c.H / 2), c.O), sH = c.H - 2 * m, sO = c.O - m;
              for (let i = 0; i < m; i++) molecula(c, ['O', 'H', 'H'], [0.8 + i * 1.5, 1.4, 0], { doblada: true, esc: 1.2 });
              for (let i = 0; i < sH; i++) c.pz('esfera', { r: 0.24, c: 'blanco', en: [-4.2 + (i % 3) * 0.6, 0.4 + Math.floor(i / 3) * 0.55, 0.3] });
              for (let i = 0; i < sO; i++) c.pz('esfera', { r: 0.36, c: 'a', en: [-2.2 + (i % 2) * 0.8, 0.5 + Math.floor(i / 2) * 0.8, 0.3] });
              c.et(`moléculas de agua: ${m}`, { en: [2.3, 3.2, 0], cls: 'grande' });
              c.et(sH || sO ? `sobran: ${sH} H y ${sO} O` : 'no sobra nada', { en: [-3, 3.2, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Hidrógenos', de: 2, a: 8, valor: 4, x: [-4.4, -0.8], c: 'gris', al: v => { c.H = v; } });
            c.mando({ nombre: 'Oxígenos', de: 1, a: 4, valor: 1, x: [0.8, 4.4], c: 'a', al: v => { c.O = v; } });
            c.redib(); T.camara([0, 6, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.H === 6 && c.O === 3, bien: 'Seis hidrógenos y tres oxígenos: tres aguas y no sobra nada. Si falta una clase de átomo, esa es la que manda cuántas moléculas salen.', resuelve(c) { c.H = 6; c.O = 3; c.redib(); } },
        },
      },
      'icf-cn-particulas-2': {
        3: {
          invita: 'Toca cada frasco para mirarlo con la lupa. Cuenta cuántas clases de partícula distintas hay en cada uno.',
          pon(T, c) {
            c.vistos = [false, false];
            c.dib = () => {
              const a = frasco(c, -2.4, [[['N', 'N'], 8]]), b = frasco(c, 2.4, [[['N', 'N'], 5], [['O', 'O'], 4]]);
              c.mueve = t => { a(t); b(t); };
              c.vistos.forEach((v, k) => v && c.et(k ? '2 clases de partícula: mezcla' : '1 clase de partícula: sustancia pura', { en: [k ? 2.4 : -2.4, 3.7, 0], cls: 'grande' }));
            };
            [-2.4, 2.4].forEach((x, k) => {
              const zona = T.cilindro({ r: 1.45, h: 3, c: 'blanco', opac: 0.05, en: [x, 1.5, 0], sombra: false });
              T.toca(zona, () => { c.vistos[k] = true; c.redib(); T.dice(k ? 'Moléculas de nitrógeno y de oxígeno revueltas: dos clases.' : 'Todas las moléculas son iguales, de nitrógeno: una sola clase.'); });
            });
            c.redib(); T.camara([0, 5.5, 9], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.vistos[0] && c.vistos[1], bien: 'En uno todas las partículas son iguales: sustancia pura. En el otro hay dos clases revueltas: mezcla.', resuelve(c) { c.vistos = [true, true]; c.redib(); } },
        },
        7: {
          invita: 'Este frasco tiene moléculas de hidrógeno y átomos de neón revueltos. Mueve el mando del neón y mira qué dice el letrero cuando todas las partículas quedan iguales.',
          pon(T, c) {
            c.ne = 4;
            c.dib = () => {
              c.mueve = frasco(c, 0, [[['H', 'H'], 6], [['Ne'], c.ne]], { esc: 0.95 });
              c.et(c.ne ? `2 clases de partícula (H₂ y Ne): mezcla` : 'solo H₂: una clase de átomo, un elemento', { en: [0, 3.8, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Átomos de neón', de: 0, a: 6, valor: 4, x: [-3, 3], c: 'c', al: v => { c.ne = v; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.ne === 0, bien: 'Sin el neón quedan solo moléculas H₂: partículas iguales y, dentro de cada una, una sola clase de átomo. Es un elemento.', resuelve(c) { c.ne = 0; c.redib(); } },
        },
        13: {
          invita: 'Toca el imán para pasarlo por la mezcla de hierro y azufre. Luego toca la llama para calentarla fuerte y vuelve a probar el imán. ¿Qué cambió?',
          pon(T, c) {
            c.levantado = false; c.calentado = false; c.antes = false; c.despues = false;
            T.caja({ t: [4.4, 0.15, 3], c: 'n1', en: [0, 0.1, 0], redondo: 0.3 });
            const iman = T.grupo({ en: [3.8, 2.4, 0] });
            T.caja({ t: [1.4, 0.5, 0.5], c: 'a', dentro: iman }); [-0.5, 0.5].forEach(x => T.caja({ t: [0.4, 0.8, 0.5], c: 'gris', en: [x, -0.6, 0], dentro: iman }));
            T.etiqueta('imán', { obj: iman, off: [0, 0.7, 0], cls: 'eje' });
            const llama = T.cono({ r: 0.45, h: 1, c: 'oro', brillo: true, en: [-3.8, 0.55, 0] });
            T.etiqueta('llama', { obj: llama, off: [0, 0.9, 0], cls: 'eje' });
            c.dib = () => {
              for (let k = 0; k < 14; k++) {
                const x = -1.8 + 3.6 * rnd(k, 7), z = -1.1 + 2.2 * rnd(k, 8);
                if (c.calentado) {
                  const g = c.pz('grupo', { en: [x, 0.32, z] });
                  T.caja({ t: [0.22, 0.22, 0.22], c: 'n1', metal: 0.5, en: [-0.1, 0, 0], dentro: g }); T.esfera({ r: 0.13, c: 'd3', en: [0.13, 0, 0], dentro: g });
                } else {
                  c.pz('caja', { t: [0.22, 0.22, 0.22], c: 'gris', metal: 0.6, en: c.levantado ? [3.3 + 0.9 * rnd(k, 9), 1.45, -0.2 + 0.4 * rnd(k, 10)] : [x, 0.3, z] });
                  c.pz('esfera', { r: 0.13, c: 'd', en: [-1.8 + 3.6 * rnd(k, 11), 0.3, -1.1 + 2.2 * rnd(k, 12)] });
                }
              }
              c.et(c.calentado ? 'sulfuro de hierro, FeS: unidos' : c.levantado ? 'el imán sacó el hierro' : 'hierro (gris) y azufre (lima) revueltos', { en: [0, 3.3, 0], cls: 'grande' });
            };
            T.toca(iman, () => {
              if (c.calentado) { c.despues = true; T.dice('Ahora el imán no saca el hierro: quedó unido al azufre en una sustancia nueva.'); return; }
              c.levantado = !c.levantado; c.antes = true; c.redib();
              T.dice(c.levantado ? 'El imán levantó el hierro y dejó el azufre: estaban solo revueltos.' : 'Devolviste el hierro a la bandeja.');
            });
            T.toca(llama, () => {
              if (c.calentado) { T.dice('Ya reaccionaron: ahora prueba el imán.'); return; }
              c.calentado = true; c.levantado = false; c.redib();
              T.dice('Al calentar fuerte, el hierro y el azufre se unieron: nació el sulfuro de hierro, FeS.');
            });
            c.redib(); T.camara([0, 6, 8], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.antes && c.calentado && c.despues, bien: 'Revueltos, el imán sacó el hierro: era una mezcla. Al calentar se unieron en FeS, una sustancia nueva, y el imán ya no lo separa: es un compuesto.', resuelve(c) { c.antes = c.calentado = c.despues = true; c.redib(); } },
        },
      },
      'icf-cn-particulas-3': {
        3: {
          invita: 'Mueve el mando de la temperatura: enfría el vaso hasta abajo y luego caliéntalo hasta arriba. Mira cómo se mueven las partículas del agua.',
          pon(T, c) {
            c.temp = 40; c.frio = false; c.caliente = false; c.reloj = 0;
            c.dib = () => {
              c.pz('cilindro', { r: 1.4, h: 2.6, c: 'b1', opac: 0.14, en: [0, 1.35, 0], sombra: false });
              const ps = Array.from({ length: 16 }, () => c.pz('esfera', { r: 0.16, c: 'b', en: [0, 1, 0] }));
              c.pz('cilindro', { r: 0.12, h: 3, c: 'gris', opac: 0.3, en: [2.4, 1.6, 0], sombra: false });
              const h = 0.1 + c.temp / 100 * 2.8;
              c.pz('cilindro', { r: 0.08, h, c: 'oro', en: [2.4, 0.15 + h / 2, 0] });
              c.et(`${c.temp} °C`, { en: [2.4, 3.5, 0], cls: 'num' });
              c.mueve = (t, dt) => { c.reloj += dt * rapidez(c.temp); ps.forEach((o, k) => rebota(o, k, c.reloj * 2.2, [-1.05, 1.05, 0.3, 2.4, -1, 1])); };
              c.et(c.temp <= 10 ? 'frías: se mueven despacio' : c.temp >= 90 ? 'calientes: se mueven rápido' : 'se mueven sin parar', { en: [0, 3.5, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Temperatura', de: 0, a: 100, paso: 10, valor: 40, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; if (v <= 10) c.frio = true; if (v >= 90) c.caliente = true; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.frio && c.caliente, bien: 'Nunca se quedan quietas: frías se mueven despacio y calientes, rápido. La temperatura mide esa agitación.', resuelve(c) { c.frio = c.caliente = true; } },
        },
        11: {
          invita: 'A la izquierda, agua a 80 °C; a la derecha, a 20 °C. Toca un bloque para juntarlos. Mira hacia dónde va la flecha del calor y dónde se detienen los termómetros.',
          pon(T, c) {
            c.junto = false; c.Ta = 80; c.Tb = 20; c.xa = -2.3; c.xb = 2.3; c.relA = 0; c.relB = 0;
            const A = T.caja({ t: [2.2, 2.2, 2.2], c: 'b1', opac: 0.14, en: [-2.3, 1.2, 0], sombra: false });
            const B = T.caja({ t: [2.2, 2.2, 2.2], c: 'b1', opac: 0.14, en: [2.3, 1.2, 0], sombra: false });
            c.dib = () => {
              const pa = Array.from({ length: 12 }, () => c.pz('esfera', { r: 0.14, c: 'b', en: [-2, 1, 0] }));
              const pb = Array.from({ length: 12 }, () => c.pz('esfera', { r: 0.14, c: 'a', en: [2, 1, 0] }));
              const fl = c.fl([-0.9, 2.9, 0], [0.9, 2.9, 0], { c: 'oro', r: 0.08 });
              const ea = c.et('80 °C', { en: [-2.3, 3.6, 0], cls: 'grande' }), eb = c.et('20 °C', { en: [2.3, 3.6, 0], cls: 'grande' });
              const ec = c.et('calor', { en: [0, 3.4, 0], cls: 'eje' });
              c.mueve = (t, dt) => {
                c.relA += dt * rapidez(c.Ta); c.relB += dt * rapidez(c.Tb);
                pa.forEach((o, k) => rebota(o, k, c.relA * 2, [c.xa - 0.9, c.xa + 0.9, 0.3, 2.1, -0.9, 0.9]));
                pb.forEach((o, k) => rebota(o, k + 20, c.relB * 2, [c.xb - 0.9, c.xb + 0.9, 0.3, 2.1, -0.9, 0.9]));
                A.position.x = c.xa; B.position.x = c.xb;
                const hay = c.junto && c.Ta - c.Tb > 0.5;
                fl.visible = hay; ec.ver(hay);
                ea.texto(`${Math.round(c.Ta)} °C`); eb.texto(`${Math.round(c.Tb)} °C`);
              };
            };
            const junta = () => {
              if (c.junto) { T.dice(Math.abs(c.Ta - c.Tb) < 0.5 ? 'Ya están iguales: el calor dejó de pasar.' : 'El calor sigue pasando mientras haya diferencia.'); return; }
              c.junto = true;
              T.tween(900, k => { c.xa = -2.3 + 1.2 * k; c.xb = 2.3 - 1.2 * k; })
                .then(() => T.tween(5000, k => { c.Ta = 80 - 30 * k; c.Tb = 20 + 30 * k; }));
              T.dice('Al tocarse, las partículas rápidas chocan con las lentas y les pasan energía: eso es el calor.');
            };
            T.toca(A, junta); T.toca(B, junta);
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.junto && Math.abs(c.Ta - c.Tb) < 0.5, bien: 'El calor pasó del agua caliente a la fría: una bajó y la otra subió hasta quedar iguales, en 50 °C. Ahí dejó de pasar calor.', resuelve(c) { c.junto = true; c.Ta = c.Tb = 50; c.xa = -1.1; c.xb = 1.1; } },
        },
        13: {
          invita: 'La rodilla está a 32 °C y encima tiene una bolsa. Mueve el mando de la bolsa y mira hacia dónde apunta la flecha del calor. Haz que el calor entre a la piel.',
          pon(T, c) {
            c.Tb = 0; c.relA = 0; c.relB = 0;
            c.dib = () => {
              c.pz('caja', { t: [4.2, 1.3, 2.2], c: 'c3', en: [0, 0.75, 0], redondo: 0.45 });
              c.pz('caja', { t: [2.6, 0.7, 1.6], c: 'b1', opac: 0.5, en: [0, 1.8, 0], redondo: 0.5 });
              const pr = Array.from({ length: 8 }, () => c.pz('esfera', { r: 0.12, c: 'c1', en: [0, 0.7, 0] }));
              const pb = Array.from({ length: 8 }, () => c.pz('esfera', { r: 0.12, c: 'b', en: [0, 1.8, 0] }));
              if (c.Tb !== 32) {
                const entra = c.Tb > 32;
                c.fl(entra ? [2.6, 2.6, 0] : [2.6, 0.6, 0], entra ? [2.6, 0.6, 0] : [2.6, 2.6, 0], { c: 'oro', r: 0.09 });
                c.et(entra ? 'el calor entra a la piel' : 'el calor sale de la rodilla', { en: [0, 3.6, 0], cls: 'grande' });
              } else c.et('misma temperatura: no pasa calor', { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`bolsa: ${c.Tb} °C`, { en: [-2.9, 2.2, 0], cls: 'num' });
              c.et('rodilla: 32 °C', { en: [-2.9, 0.9, 0], cls: 'num' });
              c.mueve = (t, dt) => {
                c.relA += dt * rapidez(32); c.relB += dt * rapidez(c.Tb);
                pr.forEach((o, k) => rebota(o, k, c.relA * 2, [-1.8, 1.8, 0.35, 1.2, -0.8, 0.8]));
                pb.forEach((o, k) => rebota(o, k + 9, c.relB * 2, [-1.1, 1.1, 1.6, 2.05, -0.6, 0.6]));
              };
            };
            c.mando({ nombre: 'Temperatura de la bolsa', de: 0, a: 60, paso: 4, valor: 0, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.Tb = v; } });
            c.redib(); T.camara([0, 4.5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.Tb > 32, bien: 'Con la bolsa más caliente que la piel, el calor entra a la piel. Con la bolsa fría, el calor sale de ti: por eso sientes frío. Siempre va de lo más caliente a lo más frío.', resuelve(c) { c.Tb = 44; c.redib(); } },
        },
        17: {
          invita: 'Dos vasos iguales de agua se vierten en la jarra del medio. Mueve los mandos de sus temperaturas hasta que la jarra termine en 50 °C, con un vaso frío y otro caliente.',
          pon(T, c) {
            c.Ta = 10; c.Tb = 40; c.r = [0, 0, 0];
            c.dib = () => {
              const Tf = (c.Ta + c.Tb) / 2, xs = [-3.2, 0, 3.2], Ts = [c.Ta, Tf, c.Tb];
              const ps = [];
              xs.forEach((x, i) => {
                c.pz('cilindro', { r: i === 1 ? 1.2 : 0.85, h: i === 1 ? 2.2 : 1.6, c: 'b1', opac: 0.14, en: [x, i === 1 ? 1.15 : 0.85, 0], sombra: false });
                for (let k = 0; k < (i === 1 ? 14 : 7); k++) ps.push([c.pz('esfera', { r: 0.12, c: i === 1 ? 'c' : 'b', en: [x, 0.8, 0] }), i, k]);
                c.et(`${i === 1 ? 'jarra: ' : ''}${+Ts[i].toFixed(1)} °C`, { en: [x, i === 1 ? 2.9 : 2.2, 0], cls: i === 1 ? 'grande' : 'num' });
              });
              c.et(`(${c.Ta} + ${c.Tb}) ÷ 2 = ${+Tf.toFixed(1)}`, { en: [0, 3.6, 0] });
              c.mueve = (t, dt) => {
                Ts.forEach((T_, i) => { c.r[i] += dt * rapidez(T_); });
                ps.forEach(([o, i, k]) => { const w = i === 1 ? 0.85 : 0.55; rebota(o, k + i * 20, c.r[i] * 2, [xs[i] - w, xs[i] + w, 0.25, i === 1 ? 2 : 1.45, -w, w]); });
              };
            };
            c.mando({ nombre: 'Vaso izquierdo', de: 0, a: 100, paso: 10, valor: 10, x: [-4.6, -1.4], c: 'b', texto: v => `${v} °C`, al: v => { c.Ta = v; } });
            c.mando({ nombre: 'Vaso derecho', de: 0, a: 100, paso: 10, valor: 40, x: [1.4, 4.6], c: 'b', texto: v => `${v} °C`, al: v => { c.Tb = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.Ta + c.Tb === 100 && c.Ta !== c.Tb, bien: 'Con cantidades iguales de agua, la jarra queda justo en la mitad: se suman las dos temperaturas y se divide entre 2. Por ejemplo, 20 y 80 dan 100, y la mitad es 50.', resuelve(c) { c.Ta = 20; c.Tb = 80; c.redib(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-cn-reacciones.js
// Maqueta 3D del mundo «Reacciones y Cantidades» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// reacciones con bolitas: una pastilla que burbujea en el agua, moléculas que se reacomodan a los dos lados de una flecha, una
// balanza de átomos que se inclina hasta que la ecuación cuadra, un matraz abierto o tapado sobre una balanza, moles en bolsas,
// la receta que se multiplica, una bodega de bicicletas (reactivo límite) y vasos con iones H⁺ y OH⁻ y la escala de pH.
TRES.escenas['icf-cn-reacciones'] = (() => {
  const AT = { H: ['blanco', 0.2], O: ['a', 0.3], C: ['gris', 0.3], N: ['c', 0.29], Fe: ['n1', 0.32], Cl: ['b', 0.3] };
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));
  const num = v => String(+v.toFixed(2));

  // Herramientas comunes: piezas que se redibujan (c.dib), movimiento de cada cuadro (c.mueve) y mandos sobre un riel.
  function base(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.6, 0.24, 6.6], c: 'n', en: [0, -0.12, 0], redondo: 0.05, rugoso: 0.9 });
    const c = { g: T.grupo(), dyn: [], etqs: [], mueve: null, dib: null, T };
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
  // Una molécula: el primer átomo en el centro y los demás alrededor, de cara a la cámara.
  function molecula(c, partes, en, op = {}) {
    const g = c.pz('grupo', { en }), e = op.esc || 1;
    const pon = (s, p) => c.T.esfera({ r: AT[s][1] * e, c: AT[s][0], en: p, dentro: g });
    if (partes.length === 1) pon(partes[0], [0, 0, 0]);
    else if (partes.length === 2) { const d = (AT[partes[0]][1] + AT[partes[1]][1]) * 0.75 * e; pon(partes[0], [-d / 2, 0, 0]); pon(partes[1], [d / 2, 0, 0]); }
    else {
      pon(partes[0], [0, 0, 0]);
      const otros = partes.slice(1), n = otros.length;
      otros.forEach((s, i) => {
        const a = op.doblada ? -Math.PI / 2 + (i - (n - 1) / 2) * 1.82 : Math.PI + i * 2 * Math.PI / n, d = (AT[partes[0]][1] + AT[s][1]) * 0.8 * e;
        pon(s, [d * Math.cos(a), -d * Math.sin(a) * (op.doblada ? 1 : 0.8), 0]);
      });
    }
    return g;
  }
  // Fila de moléculas iguales en x ∈ [x0, x1].
  const fila = (c, partes, n, x0, x1, y, op) => Array.from({ length: n }, (_, i) => molecula(c, partes, [n > 1 ? x0 + (x1 - x0) * i / (n - 1) : (x0 + x1) / 2, y + (i % 2) * 0.5, 0], op));
  // Balanza de platos sobre la mesa; devuelve el brazo, que se inclina con `inclina(dif)`.
  function balanza(c, x, ancho) {
    c.pz('cilindro', { r: 0.12, h: 1.6, c: 'gris', en: [x, 0.8, -0.6] });
    const brazo = c.pz('grupo', { en: [x, 1.65, -0.6] });
    c.T.caja({ t: [ancho, 0.1, 0.18], c: 'gris', metal: 0.4, dentro: brazo });
    [-1, 1].forEach(s => c.T.cilindro({ r: 0.8, h: 0.06, c: 'n1', en: [s * ancho / 2, -0.15, 0.6], dentro: brazo }));
    return brazo;
  }

  return {
    titulo: 'Reacciones en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1.2, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.escena(() => {
        const ms = fila(c, ['C', 'O', 'O'], 3, -2.4, 2.4, 1.6, { esc: 1.3 });
        c.mueve = t => ms.forEach((m, k) => { m.rotation.y = t * 0.3 + k; });
      });
      return c;
    },
    actos: {
      'icf-cn-reacciones-1': {
        3: {
          invita: 'Toca la pastilla para dejarla caer en el agua y mira qué sale. ¿Ese gas estaba antes en el vaso?',
          pon(T, c) {
            c.cayo = false;
            const pastilla = T.cilindro({ r: 0.55, h: 0.16, c: 'blanco', en: [0, 3.6, 0] });
            T.etiqueta('pastilla', { obj: pastilla, off: [0, 0.5, 0], cls: 'eje' });
            c.dib = () => {
              c.pz('cilindro', { r: 1.3, h: 2.6, c: 'b1', opac: 0.12, en: [0, 1.35, 0], sombra: false });
              c.pz('cilindro', { r: 1.24, h: 2, c: 'b', opac: 0.25, en: [0, 1.05, 0], sombra: false });
              if (!c.cayo) return;
              const bur = Array.from({ length: 24 }, () => c.pz('esfera', { r: 0.1, c: 'blanco', opac: 0.75, sombra: false, en: [0, 0.3, 0] }));
              c.mueve = t => bur.forEach((o, k) => { const u = (t * (0.35 + 0.2 * rnd(k, 1)) + rnd(k, 2)) % 1; o.position.set(-0.9 + 1.8 * rnd(k, 3) + 0.08 * Math.sin(t * 3 + k), 0.3 + u * 2.6, -0.8 + 1.6 * rnd(k, 4)); o.visible = u < 0.98; });
              c.et('dióxido de carbono, CO₂: un gas nuevo', { en: [0, 3.7, 0], cls: 'grande' });
            };
            T.toca(pastilla, () => {
              if (c.cayo) return;
              c.cayo = true;
              T.anima(pastilla, { en: [0, 0.25, 0], esc: [0.7, 1, 0.7] }, 900).then(() => { c.redib(); T.anima(pastilla, { esc: 0.2 }, 9000); });
              T.dice('La pastilla cae y empieza a burbujear.');
            });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.cayo, bien: 'Salieron burbujas de un gas que no estaba, dióxido de carbono: los átomos de la pastilla rompieron sus enlaces y se unieron de otra forma. Eso es una reacción química.', resuelve(c) { c.cayo = true; c.redib(); } },
        },
        9: {
          invita: 'Un O₂ reacciona con moléculas de CO para formar CO₂. Mueve el mando de los CO de la izquierda hasta que no sobre ni falte ningún átomo.',
          pon(T, c) {
            c.nCO = 1;
            c.dib = () => {
              const m = Math.min(c.nCO, 2), sobraO = 2 - m, sobraCO = c.nCO - m;
              fila(c, ['C', 'O'], c.nCO, -4.4, -3, 1.2, { esc: 1.2 }); molecula(c, ['O', 'O'], [-1.6, 1.4, 0], { esc: 1.2 });
              c.fl([-0.9, 1.5, 0], [0.4, 1.5, 0], { c: 'gris', r: 0.05 });
              fila(c, ['C', 'O', 'O'], m, 1.4, 2.8, 1.2, { esc: 1.2 });
              for (let i = 0; i < sobraO; i++) c.pz('esfera', { r: 0.36, c: 'a', en: [4.2, 1.2, 0] });
              for (let i = 0; i < sobraCO; i++) molecula(c, ['C', 'O'], [4.2, 1.2, 0], { esc: 1.2 });
              c.et(`izquierda: ${c.nCO} C y ${c.nCO + 2} O`, { en: [-2.8, 3.0, 0], cls: 'num' });
              c.et(`derecha: ${m} CO₂${sobraO ? ' + 1 O suelto' : ''}${sobraCO ? ' + 1 CO sin reaccionar' : ''}`, { en: [2.6, 3.0, 0], cls: 'num' });
              c.et(sobraO ? 'sobra un oxígeno' : sobraCO ? 'sobra un CO' : 'todo cuadra', { en: [0, 3.7, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Moléculas de CO', de: 1, a: 3, valor: 1, x: [-3, 3], c: 'gris', al: v => { c.nCO = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.nCO === 2, bien: 'Con dos CO salen dos CO₂: dos carbonos y cuatro oxígenos a cada lado. Los átomos no se crean ni se pierden: solo se reacomodan. Así se escribe 2CO + O₂ → 2CO₂.', resuelve(c) { c.nCO = 2; c.redib(); } },
        },
        13: {
          invita: 'Hierro con cloro dan FeCl₃. Mueve los mandos de Cl₂ y de FeCl₃ y mira la balanza de los cloros. Busca los números más pequeños que la dejan quieta.',
          pon(T, c) {
            c.a = 1; c.b = 1;
            c.dib = () => {
              const izq = 2 * c.a, der = 3 * c.b;
              const brazo = balanza(c, 0, 6);
              brazo.rotation.z = Math.max(-0.3, Math.min(0.3, (der - izq) * 0.06));
              for (let i = 0; i < c.b; i++) c.pz('esfera', { r: 0.3, c: 'n1', en: [-3.6 + i * 0.7, 2.3, 0] });
              fila(c, ['Cl', 'Cl'], c.a, -3.4, -1.6, 2.9, { esc: 0.9 });
              for (let i = 0; i < c.b; i++) molecula(c, ['Fe', 'Cl', 'Cl', 'Cl'], [1.8 + i * 1.3, 2.6, 0], { esc: 0.9 });
              c.et(`${c.b} Fe + ${c.a} Cl₂ → ${c.b} FeCl₃`, { en: [0, 4.2, 0], cls: 'grande' });
              c.et(`cloros: ${izq} antes · ${der} después`, { en: [0, 3.7, 0], cls: izq === der ? 'num' : 'eje' });
            };
            c.mando({ nombre: 'Cl₂', de: 1, a: 4, valor: 1, x: [-4.4, -0.8], c: 'b', al: v => { c.a = v; } });
            c.mando({ nombre: 'FeCl₃ (y Fe)', de: 1, a: 4, valor: 1, x: [0.8, 4.4], c: 'n1', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 2, 0], 700);
          },
          meta: { cumple: c => c.a === 3 && c.b === 2, bien: 'Tres Cl₂ y dos FeCl₃: seis cloros a cada lado, y con dos Fe el hierro también cuadra: 2Fe + 3Cl₂ → 2FeCl₃. Solo se cambian coeficientes, nunca los números pequeños.', resuelve(c) { c.a = 3; c.b = 2; c.redib(); } },
        },
        17: {
          invita: 'El matraz está sobre una balanza. Toca la pastilla para echarla con el matraz abierto y mira la lectura. Luego toca el tapón para cerrarlo y repite.',
          pon(T, c) {
            c.tapado = false; c.abierto = false; c.cerrado = false; c.masa = 150; c.gas = 0;
            T.caja({ t: [3, 0.4, 2.2], c: 'gris', en: [0, 0.2, 0], redondo: 0.2 });
            const lect = T.etiqueta('150.0 g', { en: [0, 0.35, 1.3], cls: 'num' });
            T.cilindro({ r: 1, h: 1.4, c: 'b1', opac: 0.14, en: [0, 1.1, 0], sombra: false });
            T.cono({ r: 1, h: 1, c: 'b1', opac: 0.14, en: [0, 2.3, 0], sombra: false });
            T.cilindro({ r: 0.95, h: 1, c: 'b', opac: 0.3, en: [0, 0.92, 0], sombra: false });
            const tapon = T.cilindro({ r: 0.3, h: 0.35, c: 'c', en: [1.8, 0.6, 0.8] });
            T.etiqueta('tapón', { obj: tapon, off: [0, 0.55, 0], cls: 'eje' });
            const pastilla = T.cilindro({ r: 0.3, h: 0.1, c: 'blanco', en: [-2, 0.5, 0.8] });
            T.etiqueta('pastilla', { obj: pastilla, off: [0, 0.5, 0], cls: 'eje' });
            const bur = Array.from({ length: 16 }, () => T.esfera({ r: 0.09, c: 'blanco', opac: 0.75, sombra: false, en: [0, -1, 0] }));
            T.cada(t => bur.forEach((o, k) => {
              const u = (t * (0.3 + 0.2 * rnd(k, 1)) + rnd(k, 2)) % 1, sube = c.tapado ? 2.4 : 4.6;
              o.visible = c.gas > 0;
              o.position.set((-0.6 + 1.2 * rnd(k, 3)) * (1 - u * 0.6), 0.5 + u * (sube - 0.5), (-0.6 + 1.2 * rnd(k, 4)) * (1 - u * 0.6));
            }));
            T.toca(tapon, () => {
              c.tapado = !c.tapado;
              T.anima(tapon, { en: c.tapado ? [0, 2.9, 0] : [1.8, 0.6, 0.8] }, 600);
              T.dice(c.tapado ? 'Matraz tapado: nada entra ni sale.' : 'Matraz abierto.');
            });
            T.toca(pastilla, () => {
              const tapado = c.tapado;
              if (tapado) c.cerrado = true; else c.abierto = true;
              c.gas = 1; c.masa = 150; lect.texto('150.0 g');
              T.anima(pastilla, { en: [0, 0.6, 0] }, 300).then(() => T.anima(pastilla, { en: [-2, 0.5, 0.8] }, 10));
              T.tween(4000, k => { c.masa = tapado ? 150 : 150 - 0.8 * k; lect.texto(`${c.masa.toFixed(1)} g`); }).then(() => { c.gas = 0; });
              T.dice(tapado ? 'Burbujea, pero el gas queda adentro: mira la balanza.' : 'Burbujea y el gas se escapa por la boca: mira la balanza.');
            });
            T.camara([0, 5, 8], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.abierto && c.cerrado, bien: 'Abierto, el gas se escapó y la lectura bajó a 149.2 g; tapado, la masa no cambió. La materia no se destruye: si la balanza baja, es porque algo se fue al aire.', resuelve(c) { c.abierto = c.cerrado = true; } },
        },
      },
      'icf-cn-reacciones-2': {
        3: {
          invita: 'En la balanza hay un mol de nitrógeno, 14 g. Mueve el mando para unirle hidrógenos de 1 g cada uno y arma un mol de amoníaco, NH₃. ¿Cuánto pesa?',
          pon(T, c) {
            c.h = 0;
            c.dib = () => {
              c.pz('caja', { t: [3, 0.3, 2.2], c: 'gris', en: [0, 0.15, 0], redondo: 0.2 });
              c.pz('cilindro', { r: 1.1, h: 0.08, c: 'n1', en: [0, 0.35, 0] });
              const m = molecula(c, ['N', ...Array(c.h).fill('H')], [0, 1.6, 0], { esc: 1.9 });
              c.mueve = t => { m.rotation.y = Math.sin(t * 0.6) * 0.6; };
              c.et(`${14 + c.h} g`, { en: [0, 0.3, 1.3], cls: 'num' });
              c.et(`$\\mathrm{NH${c.h > 1 ? '_' + c.h : ''}}$`.replace('NH}', c.h ? 'NH}' : 'N}'), { en: [0, 3.5, 0], cls: 'grande' });
              c.et(`14 + ${c.h} × 1 = ${14 + c.h} g por mol`, { en: [0, 3.0, 0] });
            };
            c.mando({ nombre: 'Hidrógenos', de: 0, a: 4, valor: 0, x: [-3, 3], c: 'gris', al: v => { c.h = v; } });
            c.redib(); T.camara([0, 4.5, 7.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.h === 3, bien: '14 + 3 × 1 = 17 g: esa es la masa molar del amoníaco. Se suman las masas de todos sus átomos, y cada subíndice multiplica la de su átomo.', resuelve(c) { c.h = 3; c.redib(); } },
        },
        5: {
          invita: 'Cada bolsa es un mol de agua: 18 g. Mueve el mando de los gramos y mira cuántas bolsas se llenan. Pon en la balanza justo 5 moles.',
          pon(T, c) {
            c.gr = 18;
            c.dib = () => {
              const n = c.gr / 18;
              c.pz('caja', { t: [6, 0.3, 2.2], c: 'gris', en: [0, 0.15, 0], redondo: 0.15 });
              for (let i = 0; i < n; i++) {
                c.pz('caja', { t: [0.75, 0.9, 0.75], c: 'b', opac: 0.7, redondo: 0.35, en: [-2.4 + i * 0.8, 0.8, 0] });
                c.pz('esfera', { r: 0.1, c: 'blanco', en: [-2.4 + i * 0.8, 1.3, 0] });
              }
              c.et(`${c.gr} g`, { en: [0, 0.3, 1.3], cls: 'num' });
              c.et(`${c.gr} g ÷ 18 g por mol = ${n} ${n === 1 ? 'mol' : 'moles'}`, { en: [0, 3.0, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Gramos de agua', de: 18, a: 126, paso: 18, valor: 18, x: [-3, 3], c: 'b', texto: v => `${v} g`, al: v => { c.gr = v; } });
            c.redib(); T.camara([0, 4.5, 8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.gr === 90, bien: '90 g repartidos en bolsas de 18 g son 90 ÷ 18 = 5 moles. De gramos a moles se divide entre la masa molar; de moles a gramos, se multiplica.', resuelve(c) { c.gr = 90; c.redib(); } },
        },
        9: {
          invita: 'La receta dice: 2 H₂ con 1 O₂ dan 2 H₂O. Mueve el mando para hacer la receta varias veces y lleva los productos hasta 6 moléculas de agua.',
          pon(T, c) {
            c.v = 1;
            c.dib = () => {
              fila(c, ['H', 'H'], 2 * c.v, -4.6, -2.2, 1.2, { esc: 1.1 });
              fila(c, ['O', 'O'], c.v, -1.6, -1.0, 1.4, { esc: 1.1 });
              c.fl([-0.4, 1.5, 0], [0.8, 1.5, 0], { c: 'gris', r: 0.05 });
              fila(c, ['O', 'H', 'H'], 2 * c.v, 1.4, 4.6, 1.2, { esc: 1.1, doblada: true });
              c.et(`${2 * c.v} H₂ + ${c.v} O₂ → ${2 * c.v} H₂O`, { en: [0, 3.4, 0], cls: 'grande' });
              c.et(`la receta, ${c.v} ${c.v === 1 ? 'vez' : 'veces'}`, { en: [0, 2.9, 0] });
            };
            c.mando({ nombre: 'Veces la receta', de: 1, a: 3, valor: 1, x: [-3, 3], c: 'c', al: v => { c.v = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.v === 3, bien: 'Tres veces la receta: 6 H₂ y 3 O₂ dan 6 H₂O. Todo se multiplica por el mismo número. Y los coeficientes cuentan moles, no gramos.', resuelve(c) { c.v = 3; c.redib(); } },
        },
        15: {
          invita: 'En la bodega hay 10 ruedas y 7 marcos; cada bicicleta lleva 2 ruedas y 1 marco. Toca la mesa de armado para armar bicicletas una por una, hasta que no se pueda más.',
          pon(T, c) {
            c.ruedas = 10; c.marcos = 7; c.bicis = 0;
            const mesa = T.caja({ t: [2.4, 0.5, 1.6], c: 'c3', en: [0, 0.25, 1.8], redondo: 0.2 });
            T.etiqueta('mesa de armado', { obj: mesa, off: [0, 0.7, 0], cls: 'eje' });
            c.dib = () => {
              for (let i = 0; i < c.ruedas; i++) c.pz('toro', { r: 0.32, grosor: 0.07, c: 'gris', en: [-4.4 + (i % 5) * 0.4, 0.4 + Math.floor(i / 5) * 0.72, -1.4], rot: [0, 0.4, 0] });
              for (let i = 0; i < c.marcos; i++) c.pz('caja', { t: [0.9, 0.1, 0.1], c: 'a', rot: [0, 0, 0.5], en: [-1.6 + (i % 4) * 0.5, 0.3 + Math.floor(i / 4) * 0.5, -1.4] });
              for (let i = 0; i < c.bicis; i++) {
                const b = c.pz('grupo', { en: [1.4 + (i % 3) * 1.2, 0.35 + Math.floor(i / 3) * 0.05, -1.4 + Math.floor(i / 3) * 1.1] });
                [-0.4, 0.4].forEach(x => c.T.toro({ r: 0.3, grosor: 0.06, c: 'gris', en: [x, 0, 0], dentro: b }));
                c.T.caja({ t: [0.8, 0.08, 0.08], c: 'a', en: [0, 0.25, 0], rot: [0, 0, 0.3], dentro: b });
              }
              c.et(`ruedas: ${c.ruedas} · marcos: ${c.marcos}`, { en: [-2.8, 2.4, -1.4], cls: 'num' });
              c.et(`bicicletas: ${c.bicis}`, { en: [2.6, 2.4, -1.4], cls: 'grande' });
            };
            T.toca(mesa, () => {
              if (c.ruedas < 2 || c.marcos < 1) { T.dice(`Ya no alcanza: se acabaron las ruedas y sobran ${c.marcos} marcos.`); return; }
              c.ruedas -= 2; c.marcos -= 1; c.bicis++; c.redib();
              T.dice(`Bicicleta ${c.bicis}: gastó 2 ruedas y 1 marco.`);
            });
            c.redib(); T.camara([0, 6, 8.5], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.bicis === 5, bien: 'Salieron 5 bicicletas y sobraron 2 marcos. Las ruedas se acabaron primero: son el reactivo límite y deciden cuánto producto sale, aunque había más ruedas que marcos.', resuelve(c) { c.ruedas = 0; c.marcos = 2; c.bicis = 5; c.redib(); } },
        },
      },
      'icf-cn-reacciones-3': {
        3: {
          invita: 'En el vaso hay 6 iones H⁺ del ácido. Echa gotas de base con el mando y mira qué pasa cuando un H⁺ se encuentra con un OH⁻. Déjalo neutro.',
          pon(T, c) {
            c.b = 0;
            c.dib = () => {
              const agua = Math.min(6, c.b), h = 6 - agua, oh = c.b - agua;
              c.pz('cilindro', { r: 1.5, h: 2.6, c: 'b1', opac: 0.12, en: [0, 1.35, 0], sombra: false });
              c.pz('cilindro', { r: 1.44, h: 2.1, c: 'b', opac: 0.18, en: [0, 1.1, 0], sombra: false });
              const ps = [];
              for (let i = 0; i < h; i++) ps.push(c.pz('esfera', { r: 0.2, c: 'a', brillo: true, en: [0, 1, 0] }));
              for (let i = 0; i < oh; i++) { const g = c.pz('grupo', { en: [0, 1, 0] }); c.T.esfera({ r: 0.24, c: 'd', dentro: g }); c.T.esfera({ r: 0.14, c: 'blanco', en: [0.25, 0.1, 0], dentro: g }); ps.push(g); }
              for (let i = 0; i < agua; i++) ps.push(molecula(c, ['O', 'H', 'H'], [0, 1, 0], { doblada: true, esc: 0.8 }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-1, 1, 0.35, 1.9, -1, 1]));
              c.et(`H⁺ (azules): ${h} · OH⁻ (lima): ${oh} · agua formada: ${agua}`, { en: [0, 3.4, 0] });
              c.et(h > 0 ? 'ácido' : oh > 0 ? 'básico' : 'neutro', { en: [0, 3.9, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Gotas de base', de: 0, a: 10, valor: 0, x: [-3, 3], c: 'd', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.b === 6, bien: 'Cada H⁺ se unió con un OH⁻ y formó agua. Con 6 y 6 no sobra ninguno: el vaso quedó neutro. Si echas más base, sobran OH⁻ y queda básico.', resuelve(c) { c.b = 6; c.redib(); } },
        },
        9: {
          invita: 'Arrastra el marcador por la escala de pH y mira qué pasa con los iones H⁺ del vaso. Encuentra el punto en que el vaso queda neutro.',
          pon(T, c) {
            c.pH = 3;
            const X = v => -4.2 + v * 0.6;
            for (let v = 0; v <= 14; v++) {
              const col = v < 7 ? (v < 4 ? 'a3' : 'a') : v === 7 ? 'gris' : v < 11 ? 'c' : 'd';
              T.caja({ t: [0.55, 0.2, 0.7], c: col, en: [X(v), 0.12, 2.2], redondo: 0.3 });
              if (v % 7 === 0 || v === 14) T.etiqueta(String(v), { en: [X(v), 0.2, 2.9], cls: 'num' });
            }
            const marca = T.cono({ r: 0.25, h: 0.5, c: 'blanco', rot: [Math.PI, 0, 0], en: [X(3), 0.65, 2.2] });
            c.dib = () => {
              const nH = Math.max(1, Math.round(Math.pow(10, (7 - c.pH) / 3))), nOH = Math.max(1, Math.round(Math.pow(10, (c.pH - 7) / 3)));
              c.pz('cilindro', { r: 1.4, h: 2.4, c: 'b1', opac: 0.12, en: [0, 1.6, -0.6], sombra: false });
              const ps = [];
              for (let i = 0; i < Math.min(nH, 40); i++) ps.push(c.pz('esfera', { r: 0.12, c: 'a', brillo: true, en: [0, 1.5, -0.6] }));
              for (let i = 0; i < Math.min(nOH, 40); i++) ps.push(c.pz('esfera', { r: 0.12, c: 'd', en: [0, 1.5, -0.6] }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-1, 1, 0.6, 2.6, -1.5, 0.3]));
              c.et(`pH ${c.pH}: ${c.pH < 7 ? 'ácido' : c.pH > 7 ? 'básico' : 'neutro'}`, { en: [0, 3.6, -0.6], cls: 'grande' });
              c.et('H⁺ azules · OH⁻ lima', { en: [2.8, 2.4, -0.6], cls: 'eje' });
            };
            T.arrastra(marca, { eje: 'x', de: 0, a: 14, paso: 1, valor: 3, nombre: 'pH', mapa: X, al: v => { c.pH = v; c.redib(); } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.4, 0.4], 700);
          },
          meta: { cumple: c => c.pH === 7, bien: 'En 7 el vaso es neutro: H⁺ y OH⁻ se equilibran. Por debajo de 7 es ácido y tiene más H⁺, tanto más cuanto más bajo; por encima, básico.', resuelve(c) { c.pH = 7; c.redib(); } },
        },
        11: {
          invita: 'Esta muestra tiene pH 6, y su cubito representa su cantidad de H⁺. Baja el pH con el mando de uno en uno y cuenta cuántos cubitos aparecen cada vez.',
          pon(T, c) {
            c.pH = 6;
            c.dib = () => {
              const n = Math.pow(10, 6 - c.pH), lado = n === 100 ? 0.2 : n === 10 ? 0.4 : 0.6;
              for (let i = 0; i < n; i++) {
                const col = n === 100 ? i % 10 : i % 5, fil = n === 100 ? Math.floor(i / 10) : Math.floor(i / 5);
                c.pz('caja', { t: [lado * 0.85, lado * 0.85, lado * 0.85], c: 'a', redondo: 0.2, en: [(col - (n === 100 ? 4.5 : n === 10 ? 2 : 0)) * lado, 0.1 + lado / 2 + fil * lado * 0.9 * (n === 100 ? 0 : 1), n === 100 ? (fil - 4.5) * lado : 0] });
              }
              c.et(`pH ${c.pH}: ${n === 1 ? 'la cantidad de partida' : n === 10 ? '10 veces más H⁺' : '10 × 10 = 100 veces más H⁺'}`, { en: [0, 3.2, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'pH', de: 4, a: 6, valor: 6, x: [-2.5, 2.5], c: 'a', al: v => { c.pH = v; } });
            c.redib(); T.camara([0, 5.5, 7], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.pH === 4, bien: 'Dos pasos de pH son 10 × 10 = 100 veces más H⁺. Los pasos no se restan: se multiplican dieces. Por eso un cambio pequeño de pH es grande.', resuelve(c) { c.pH = 4; c.redib(); } },
        },
        16: {
          invita: 'El vaso tiene ácido con pH 2. Mueve primero el mando del agua hasta el final y mira si el ácido se vuelve base. Luego prueba con el mando de la base.',
          pon(T, c) {
            c.w = 0; c.b = 0;
            c.ph = () => {
              const V = 1 + c.w, ex = 0.01 - 0.002 * c.b;
              if (Math.abs(ex) < 1e-9) return 7;
              return ex > 0 ? Math.min(7, -Math.log10(ex / V + 1e-7)) : Math.max(7, 14 + Math.log10(-ex / V));
            };
            const X = v => -4.2 + v * 0.6;
            for (let v = 0; v <= 14; v++) T.caja({ t: [0.55, 0.15, 0.5], c: v < 7 ? 'a' : v === 7 ? 'gris' : 'd', en: [X(v), 0.1, -2.3], redondo: 0.3 });
            T.etiqueta('7', { en: [X(7), 0.2, -1.8], cls: 'num' });
            c.dib = () => {
              const pH = c.ph(), alto = 0.8 + c.w * 0.25;
              c.pz('cilindro', { r: 1.1, h: 3.4, c: 'b1', opac: 0.12, en: [0, 1.75, 0], sombra: false });
              c.pz('cilindro', { r: 1.05, h: alto, c: 'b', opac: 0.25, en: [0, alto / 2 + 0.05, 0], sombra: false });
              const nH = pH < 7 ? Math.max(1, Math.round((7 - pH) * 2)) : 0, nOH = pH > 7 ? Math.max(1, Math.round((pH - 7) * 2)) : 0;
              const ps = [...Array.from({ length: nH }, () => c.pz('esfera', { r: 0.12, c: 'a', brillo: true, en: [0, 0.5, 0] })), ...Array.from({ length: nOH }, () => c.pz('esfera', { r: 0.12, c: 'd', en: [0, 0.5, 0] }))];
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-0.8, 0.8, 0.2, alto - 0.1, -0.8, 0.8]));
              c.pz('cono', { r: 0.22, h: 0.45, c: 'blanco', rot: [Math.PI, 0, 0], en: [X(pH), 0.5, -2.3] });
              c.et(`pH ${num(pH)}: ${pH < 6.995 ? 'ácido' : pH > 7.005 ? 'básico' : 'neutro'}`, { en: [0, 3.9, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Agua (litros)', de: 0, a: 9, valor: 0, x: [-4.4, -0.8], c: 'b', al: v => { c.w = v; } });
            c.mando({ nombre: 'Gotas de base', de: 0, a: 10, valor: 0, x: [0.8, 4.4], c: 'd', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.4, -0.4], 700);
          },
          meta: { cumple: c => c.ph() > 7, bien: 'Con agua el pH se acercó a 7, pero no lo cruzó: el ácido solo se diluye. Con base los H⁺ se gastaron formando agua y, al pasarse, el vaso quedó básico.', resuelve(c) { c.b = 7; c.redib(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-en-avisos.js
// Maqueta 3D del mundo «Avisos y textos cortos» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Una calle con avisos:
// una puerta con su letrero (push, pull), tres lugares a donde se lleva cada aviso (la palabra que delata el lugar), dos buzones
// de regla e información; y un mercado de pueblo con su gente y sus cosas (persona, lugar o cosa), una línea de tiempo de una
// tienda (antes, ahora, después) y una oración cuyas palabras se unen con flechas (a quién apunta she o them).
TRES.escenas['icf-en-avisos'] = {
  titulo: 'Avisos en 3D: abre la puerta como dice el letrero, lleva cada aviso a su lugar y sigue las flechas de los pronombres',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { letrero: 'PULL', puerta: 0, aviso: 0, hechos: 0, sobres: 0, tienda: 0, unidos: {}, elegido: '' };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- la puerta con su letrero ---
    const pta = c.pta = T.grupo(); mesa(pta);
    T.caja({ t: [6, 3.4, 0.3], c: 'gris', en: [0, 1.7, -1], dentro: pta, opac: 0.85 });
    c.bisagra = T.grupo({ en: [-0.8, 0, -0.85], dentro: pta });
    c.hoja = T.caja({ t: [1.6, 2.6, 0.12], c: 'c', en: [0.8, 1.3, 0], dentro: c.bisagra, redondo: 0.1 });
    T.esfera({ r: 0.08, c: 'oro', en: [1.4, 1.3, 0.12], dentro: c.bisagra });
    c.placa = T.caja({ t: [1.2, 0.5, 0.06], c: 'blanco', en: [0.8, 2, 0.1], dentro: c.bisagra });
    c.placaEtq = T.etiqueta('', { obj: c.placa, off: [0, 0, 0.1], cls: 'grande' });
    c.ptaEtq = T.etiqueta('', { obj: pta, off: [0, 4, 0], cls: 'grande' });

    // --- tres lugares: zoológico, droguería y bote ---
    const lug = c.lug = T.grupo(); mesa(lug);
    const zoo = T.grupo({ en: [-3.2, 0, -1.2], dentro: lug });
    for (let k = 0; k < 6; k++) T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [-0.75 + k * 0.3, 0.8, 0.6], dentro: zoo });
    T.caja({ t: [1.8, 0.1, 1.4], c: 'gris', en: [0, 1.6, 0], dentro: zoo });
    T.esfera({ r: 0.3, c: 'oro', en: [0, 0.35, 0], dentro: zoo }); T.esfera({ r: 0.2, c: 'oro', en: [0, 0.8, 0.1], dentro: zoo });   // el mico
    const drog = T.grupo({ en: [0, 0, -1.2], dentro: lug });
    T.caja({ t: [1.8, 1.8, 1.4], c: 'blanco', en: [0, 0.9, 0], dentro: drog });
    T.caja({ t: [0.5, 0.15, 0.1], c: 'ok', en: [0, 1.4, 0.72], dentro: drog }); T.caja({ t: [0.15, 0.5, 0.1], c: 'ok', en: [0, 1.4, 0.72], dentro: drog });
    const bote = T.grupo({ en: [3.2, 0, -1.2], dentro: lug });
    T.caja({ t: [2.2, 0.15, 1.8], c: 'b', en: [0, 0.08, 0], opac: 0.7, dentro: bote });
    T.caja({ t: [1.4, 0.35, 0.6], c: 'a', en: [0, 0.35, 0], redondo: 0.4, dentro: bote });
    T.caja({ t: [0.3, 0.4, 0.2], c: 'oro', en: [0, 0.7, 0], dentro: bote });   // el chaleco salvavidas
    c.lugares = [zoo, drog, bote];
    ['zoo', 'drugstore', 'boat'].forEach((n, k) => T.etiqueta(n, { obj: c.lugares[k], off: [0, 2.3, 0], cls: 'num' }));
    c.carta = T.caja({ t: [2.2, 0.12, 1], c: 'blanco', en: [-4, 0.5, 1.6], redondo: 0.3, dentro: lug });
    c.cartaEtq = T.etiqueta('', { obj: c.carta, off: [0, 0.45, 0] });
    c.lugEtq = T.etiqueta('', { obj: lug, off: [0, 3.6, 0], cls: 'grande' });
    // --- el mercado del pueblo: la gente, el lugar y las cosas ---
    const merc = c.merc = T.grupo(); mesa(merc);
    c.plaza = T.cilindro({ r: 1.6, h: 0.1, c: 'gris', en: [0, 0.05, -0.6], dentro: merc });
    T.caja({ t: [1.8, 0.15, 1], c: 'c3', en: [0, 1, -1.2], dentro: merc }); T.caja({ t: [2, 0.1, 1.2], c: 'a', en: [0, 2, -1.2], dentro: merc });
    [-0.8, 0.8].forEach(x => T.cilindro({ r: 0.05, h: 2, c: 'gris', en: [x, 1, -1.2], dentro: merc }));
    c.campesino = T.grupo({ en: [-3, 0, 0], dentro: merc });
    T.cilindro({ r: 0.32, r2: 0.44, h: 1.1, c: 'd', en: [0, 0.55, 0], dentro: c.campesino });
    T.esfera({ r: 0.3, c: 'd1', en: [0, 1.4, 0], dentro: c.campesino });
    T.cilindro({ r: 0.5, r2: 0.45, h: 0.12, c: 'oro', en: [0, 1.7, 0], dentro: c.campesino });   // sombrero
    c.canasta = T.grupo({ en: [3, 0, 0.4], dentro: merc });
    T.cilindro({ r: 0.55, r2: 0.42, h: 0.55, c: 'n1', en: [0, 0.28, 0], dentro: c.canasta });
    T.toro({ r: 0.45, grosor: 0.04, c: 'gris', en: [0, 0.8, 0], dentro: c.canasta });
    [[-0.15, 0], [0.15, 0.05], [0, -0.15]].forEach(([x, z]) => T.esfera({ r: 0.16, c: 'b', en: [x, 0.6, z], dentro: c.canasta }));
    c.objs = { person: c.campesino, place: c.plaza, thing: c.canasta };
    c.mercEtq = T.etiqueta('', { obj: merc, off: [0, 3.5, 0], cls: 'grande' });

    // --- línea del tiempo de una tienda ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [8.4, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.6], dentro: lin });
    [['before', -3.6], ['now', 0], ['the future', 3.6]].forEach(([n, x]) => { T.cilindro({ r: 0.12, h: 0.4, c: 'gris', en: [x, 0.3, 1.6], dentro: lin }); T.etiqueta(n, { en: [x, 0.2, 2.3], obj: lin, off: [x, 0.2, 2.3], cls: 'eje' }); });
    c.tiendas = [-2, 0, 2].map((x, k) => {
      const g = T.grupo({ en: [x, 0, -0.8], dentro: lin });
      T.caja({ t: [1.5, 1.3, 1.2], c: ['a', 'c', 'd'][k], en: [0, 0.65, 0], dentro: g });
      T.caja({ t: [1.7, 0.15, 1.4], c: 'gris', en: [0, 1.35, 0], dentro: g });
      return g;
    });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.2, 0], cls: 'grande' });

    // --- una oración con pronombres que apuntan ---
    const ora = c.ora = T.grupo(); mesa(ora);
    c.palabras = {};
    [['The florist', 'c', -3.6, -1], ['sells', 'gris', -1.6, -1], ['roses', 'c', 0, -1], ['next to', 'gris', 1.6, -1], ['the truck.', 'c', 3.6, -1],
      ['She', 'a', -3, 1], ['wraps', 'gris', -1.3, 1], ['them', 'a', 0.3, 1], ['in paper.', 'gris', 2.2, 1]].forEach(([w, col, x, z]) => {
      const b = T.caja({ t: [Math.max(1.1, w.length * 0.17), 0.4, 0.7], c: col, en: [x, 0.3, z], redondo: 0.3, dentro: ora });
      T.etiqueta(w, { obj: b, off: [0, 0.45, 0] });
      c.palabras[w] = b;
    });
    c.oraEtq = T.etiqueta('', { obj: ora, off: [0, 2.8, 0], cls: 'grande' });

    function pinta() {
      c.placaEtq.texto(c.letrero);
      c.bisagra.rotation.y = c.puerta * 1.1;   // -1 la empuja hacia adentro, 1 la hala hacia ti
      c.ptaEtq.texto(c.puerta === 0 ? 'The door is closed.' : c.puerta < 0 ? 'Empujaste: push.' : 'Halaste: pull.');
      c.tiendas.forEach((g, k) => { T.ver(g, k <= c.tienda); });
      c.linEtq.texto(['Before, he had one shop.', 'Now he has two shops.', 'He will open a third shop.'][c.tienda]);
    }
    c.pinta = pinta;
    c.muestra = cual => ['pta', 'lug', 'merc', 'lin', 'ora'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-avisos-1': {
      7: {
        invita: 'Mueve la puerta con el mando: hacia adentro para empujarla o hacia ti para halarla. Toca el letrero para cambiarlo. Abre la puerta como dice el letrero.',
        pon(T, c) {
          c.muestra('pta'); c.letrero = 'PULL'; c.puerta = 0; c.pinta(); T.camara([0, 4.5, 7.5], [0, 1.6, -0.8], 700);
          T.toca(c.placa, () => { c.letrero = c.letrero === 'PULL' ? 'PUSH' : 'PULL'; c.pinta(); });
          const pp = T.esfera({ r: 0.2, c: 'c1', en: [0, 0.2, 1.6] });
          T.arrastra(pp, { eje: 'x', de: -1, a: 1, paso: 1, valor: 0, nombre: 'Puerta', texto: v => ['empujar', 'cerrada', 'halar'][v + 1], mapa: v => v * 1.5, al: v => { c.puerta = v; c.pinta(); } });
        },
        meta: { cumple: c => (c.letrero === 'PUSH' && c.puerta === -1) || (c.letrero === 'PULL' && c.puerta === 1), bien: 'Push es empujar y pull es halar. Exit es la salida, entrance la entrada y free, gratis.', resuelve(c) { c.letrero = 'PULL'; c.puerta = 1; c.pinta(); } },
      },
      12: {
        invita: 'Lleva cada aviso con el mando hasta el lugar donde lo verías: el zoológico, la droguería o el bote. Busca la palabra que delata el lugar.',
        pon(T, c) {
          c.muestra('lug'); c.aviso = 0; c.hechos = 0; T.camara([0, 6, 8], [0, 1, 0], 700);
          const avisos = [['Fasten your life jacket.', 3], ['Do not feed the monkeys.', 1], ['Collect your medicine here.', 2]];
          c.cartaEtq.texto(avisos[0][0]); c.lugEtq.texto('¿Dónde lo verías?');
          const pa = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.2, 2.6] });
          T.arrastra(pa, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Aviso', texto: v => ['aquí', 'zoo', 'drugstore', 'boat'][v], mapa: v => -4 + v * 2.4, al: v => {
            c.carta.position.x = -4 + v * 2.4 + (v ? 0.8 : 0); c.carta.position.z = v ? 0 : 1.6;
            if (c.aviso >= avisos.length || v !== avisos[c.aviso][1]) return;
            c.hechos++; c.aviso++;
            c.lugEtq.texto(['', 'Life jacket: un chaleco salvavidas, en un bote.', 'Monkeys: micos, en un zoológico.', 'Medicine: remedios, en una droguería.'][c.hechos]);
            c.cartaEtq.texto(c.aviso < avisos.length ? avisos[c.aviso][0] : '¡Listo!');
          } });
        },
        meta: { cumple: c => c.hechos >= 3, bien: 'No hace falta entender todo el aviso: basta la palabra delatora. Life jacket, bote; monkeys, zoológico; medicine, droguería.', resuelve(c) { c.hechos = 3; c.aviso = 3; } },
      },
      19: {
        invita: 'Cada aviso que aparece te pide algo o solo te cuenta un dato. Toca el buzón donde va: RULE o INFORMATION.',
        pon(T, c) {
          c.muestra(''); c.sobres = 0;
          T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
          // dos buzones: regla e información
          const buzones = [['RULE', 'a', -2], ['INFORMATION', 'c', 2]].map(([n, col, x]) => {
            const b = T.caja({ t: [2, 1.2, 1.2], c: col, en: [x, 0.6, 1.3], opac: 0.8, redondo: 0.1 });
            T.etiqueta(n, { obj: b, off: [0, 1, 0], cls: 'grande' });
            b.userData.n = n; return b;
          }); T.camara([0, 6, 8], [0, 1, 0.8], 700);
          const avisos = [['Wear your helmet.', 'RULE'], ['The office is on the second floor.', 'INFORMATION'], ['No smoking.', 'RULE'], ['Lifts are closed today.', 'INFORMATION']];
          const tarjeta = T.caja({ t: [3.6, 0.12, 1], c: 'blanco', en: [0, 2.6, -0.6], redondo: 0.3, etq: avisos[0][0], etqOff: [0, 0.45, 0] });
          buzones.forEach(b => {
            T.toca(b, () => {
              if (c.sobres >= avisos.length) return;
              const [txt, tipo] = avisos[c.sobres];
              if (b.userData.n !== tipo) { T.dice(tipo === 'RULE' ? `«${txt}» te pide algo: mira el verbo del comienzo o el «No».` : `«${txt}» no te pide nada: solo cuenta un dato.`); return; }
              c.sobres++;
              T.caja({ t: [1.2, 0.06, 0.5], c: 'blanco', en: [b.position.x, 1.25 + c.sobres * 0.08, b.position.z] });
              if (c.sobres < avisos.length) tarjeta.userData.etq.texto(avisos[c.sobres][0]); else T.ver(tarjeta, false);
            });
          });
        },
        meta: { cumple: c => c.sobres >= 4, bien: 'Rule te pide hacer o no hacer algo: wear, no smoking. Information solo cuenta un dato: dónde está la oficina, qué está cerrado.', resuelve(c) { c.sobres = 4; } },
      },
    },
    'icf-en-avisos-2': {
      12: {
        invita: 'Cada descripción busca una persona, un lugar o una cosa del mercado. Lee la tarjeta de arriba y toca lo que describe.',
        pon(T, c) {
          c.muestra('merc'); c.hechos = 0; T.camara([0, 6, 8], [0, 1, 0], 700);
          const defs = [['This person grows food and sells it.', 'person', 'farmer'], ['You carry fruit in it.', 'thing', 'basket'], ['An open place in the middle of the town.', 'place', 'square']];
          c.mercEtq.texto(defs[0][0]);
          Object.entries(c.objs).forEach(([tipo, o]) => T.toca(o, () => {
            if (c.hechos >= defs.length) return;
            const [, t, n] = defs[c.hechos];
            if (tipo !== t) { T.dice(`La tarjeta busca ${t === 'person' ? 'una persona' : t === 'place' ? 'un lugar' : 'una cosa'}: mira cómo empieza.`); return; }
            T.dice(`${n}`); T.brillo(o, true, 'ok'); c.hechos++;
            c.mercEtq.texto(c.hechos < defs.length ? defs[c.hechos][0] : 'farmer, basket, square');
          }));
          Object.values(c.objs).forEach(o => T.brillo(o, false));
        },
        meta: { cumple: c => c.hechos >= 3, bien: '«This person» busca una persona, «you carry… in it» una cosa y «a place» un lugar. Con la clase ya descartas la mitad.', resuelve(c) { c.hechos = 3; } },
      },
      22: {
        invita: 'Esta es la historia de un tendero. Mueve el mando por la línea del tiempo y mira cómo cambia el verbo en cada momento.',
        pon(T, c) {
          c.muestra('lin'); c.tienda = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.8, 0.4], 700);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.6] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Momento', texto: v => ['before', 'now', 'the future'][v], mapa: v => -3.6 + v * 3.6, al: v => { c.tienda = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tienda === 2, bien: 'Had es pasado: antes. Has es ahora. Will open anuncia el futuro: la tercera tienda todavía no existe.', resuelve(c) { c.tienda = 2; c.pinta(); } },
      },
      27: {
        invita: 'Toca un pronombre de la segunda oración, «She» o «them», y después toca la palabra de la primera a la que apunta. Une los dos.',
        pon(T, c) {
          c.muestra('ora'); c.unidos = {}; c.elegido = ''; c.oraEtq.texto('¿A quién apunta cada uno?'); T.camara([0, 6.5, 7], [0, 0.3, 0], 700);
          const bien = { She: 'The florist', them: 'roses' };
          ['She', 'them'].forEach(p => T.toca(c.palabras[p], () => { c.elegido = p; T.brillo(c.palabras[p], true, 'oro'); }));
          ['The florist', 'roses', 'the truck.'].forEach(w => T.toca(c.palabras[w], () => {
            const p = c.elegido; if (!p) { T.dice('Primero toca «She» o «them».'); return; }
            if (bien[p] !== w) { T.dice(p === 'She' ? '«She» pide una sola mujer.' : '«Them» pide varias cosas.'); return; }
            const a = c.palabras[p].position, b = c.palabras[w].position;
            T.flecha([a.x, 0.8, a.z - 0.3], [b.x, 0.8, b.z + 0.3], { c: 'oro', r: 0.05 });
            c.unidos[p] = true; T.brillo(c.palabras[p], false); c.elegido = '';
            c.oraEtq.texto(p === 'She' ? 'She = the florist' : 'them = the roses');
          }));
        },
        meta: { cumple: c => !!(c.unidos.She && c.unidos.them), bien: 'She es la florista, la única mujer nombrada; them son las rosas, varias cosas. Pon el nombre en su lugar y relee.', resuelve(c) { c.unidos = { She: true, them: true }; } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-base.js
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
;
//#archivo js/tres-icf-en-corto.js
// Maqueta 3D del mundo de los textos cortos (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: una
// nota de pie entre quien la escribe y quien la recibe, un calendario con un dato corregido, un paraguas que cubre los detalles
// (la idea principal) y una oración con tapas que se levantan para ver el contexto de una palabra. Cada acto muestra uno solo.
TRES.escenas['icf-en-corto'] = {
  titulo: 'Mensajes y textos cortos en 3D: toca las partes y mueve los mandos',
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
    const riel = (g, z, ancho = 8) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- nota: el saludo dice a quién, la firma dice quién ---
    const not = nuevo('not');
    T.caja({ t: [3.2, 3.4, 0.12], c: 'blanco', en: [0, 1.9, -0.6], dentro: not, redondo: 0.2 });
    c.partes = [['Hi Lucas,', 3.1, 'saludo'], ['Can you bring the ball tomorrow?', 2, 'mensaje'], ['Mia', 0.9, 'firma']].map(([txt, y, nom], k) => {
      const b = T.caja({ t: [2.8, k === 1 ? 1.1 : 0.55, 0.1], c: ['b1', 'gris', 'c1'][k], en: [0, y, -0.5], dentro: not, redondo: 0.3 });
      T.etiqueta(txt, { obj: b, off: [0, 0, 0.15] });
      return { b, nom };
    });
    c.mia = persona([-3.6, 0, -0.2], 'c', not);
    c.lucas = persona([3.6, 0, -0.2], 'b', not);
    c.quien = [T.etiqueta('', { obj: c.lucas, off: [0, 2.3, 0], cls: 'grande' }), T.etiqueta('', { obj: c.mia, off: [0, 2.3, 0], cls: 'grande' })];
    c.flechas = [T.flecha([1.7, 3.1, -0.5], [3.3, 2.2, -0.2], { c: 'b', r: 0.06, dentro: not }), T.flecha([-3.3, 2.2, -0.2], [-1.6, 0.9, -0.5], { c: 'c', r: 0.06, dentro: not })];
    T.toca(c.partes[0].b, () => { c.visto[0] = true; pintaNot(); T.dice('El saludo nombra a quien recibe.'); });
    T.toca(c.partes[2].b, () => { c.visto[1] = true; pintaNot(); T.dice('La firma nombra a quien escribe.'); });
    T.toca(c.partes[1].b, () => T.dice('El mensaje dice lo que quiere: pide algo.'));
    c.visto = [false, false];
    function pintaNot() {
      c.quien[0].texto(c.visto[0] ? 'Lucas recibe' : '');
      c.quien[1].texto(c.visto[1] ? 'Mia escribe' : '');
      c.flechas.forEach((f, k) => T.ver(f, c.visto[k]));
    }

    // --- calendario: un dato viejo y uno nuevo ---
    const cal = nuevo('cal');
    c.dias = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    c.casillas = c.dias.map((d, k) => {
      const b = T.caja({ t: [1.6, 0.4, 1.6], c: 'a1', en: [-3.6 + k * 1.8, 0.2, -0.4], dentro: cal, redondo: 0.15 });
      T.etiqueta(d, { obj: b, off: [0, 0.5, 0.9], cls: 'eje' });
      return b;
    });
    c.tacha = T.caja({ t: [1.9, 0.1, 0.18], c: 'bad', en: [-1.8, 0.45, -0.4], rot: [0, 0.6, 0], dentro: cal });
    T.caja({ t: [6.2, 1.2, 0.12], c: 'blanco', en: [0, 2.6, -2], dentro: cal, redondo: 0.2 });
    rotulo('Football practice is not on Tuesday. It is on Thursday instead.', cal, [0, 2.6, -1.85]);
    c.balon = T.esfera({ r: 0.42, c: 'd', en: [-1.8, 0.85, -0.4], dentro: cal });
    riel(cal, 2);
    c.perillaCal = T.esfera({ r: 0.3, c: 'd', en: [-1.8, 0.35, 2], dentro: cal });
    c.calLee = rotulo('', cal, [0, 4, -2], 'grande');
    c.dia = 1;
    function pintaCal() {
      c.balon.position.x = -3.6 + c.dia * 1.8;
      c.casillas.forEach((b, k) => T.brillo(b, k === c.dia));
      c.calLee.texto(`Práctica: ${c.dias[c.dia]}`);
    }

    // --- paraguas: la idea principal cubre todos los detalles ---
    const par = nuevo('par');
    c.detalles = ['Students plant tomatoes.', 'They water them every morning.', 'They sell them on Fridays.'];
    c.bloques = c.detalles.map((d, k) => {
      const b = T.caja({ t: [2, 0.9, 1.2], c: 'gris', en: [-2.4 + k * 2.4, 0.45, 0], dentro: par, redondo: 0.15 });
      T.etiqueta(d, { obj: b, off: [0, -0.1, 1] });
      return b;
    });
    c.paraguas = T.grupo({ en: [-2.4, 2.6, 0], dentro: par });
    c.tela = T.cono({ r: 1, h: 0.7, c: 'a', dentro: c.paraguas });
    T.cilindro({ r: 0.05, h: 1.4, c: 'gris', en: [0, -0.7, 0], dentro: c.paraguas });
    c.titulos = ['Students plant tomatoes.', 'Students grow tomatoes.', 'Students run a school garden and sell its tomatoes.'];
    c.parLee = rotulo('', par, [0, 4, 0], 'grande');
    c.parNota = rotulo('', par, [0, 3.4, 0]);
    riel(par, 2.2);
    c.perillaPar = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.2], dentro: par });
    c.cubre = 1;
    function pintaPar() {
      c.paraguas.position.x = -2.4 + (c.cubre - 1) * 1.2;
      c.tela.scale.set(c.cubre * 1.25, 1, c.cubre * 1.25);
      c.bloques.forEach((b, k) => T.color(b, k < c.cubre ? 'c' : 'gris'));
      c.parLee.texto(c.titulos[c.cubre - 1]);
      c.parNota.texto(c.cubre === 3 ? 'cubre todo el texto' : `cubre ${c.cubre} de 3 renglones`);
    }

    // --- contexto: tapas que se levantan alrededor de una palabra ---
    const ctx = nuevo('ctx');
    c.trozos = ['The old wooden bridge is', 'fragile', 'it can break if many people cross it.'];
    c.piezas = c.trozos.map((t, k) => {
      const b = T.caja({ t: [k === 1 ? 1.8 : 3, 0.8, 1], c: k === 1 ? 'oro' : 'a1', en: [[-3.2, 0, 3.2][k], 0.4, 0], dentro: ctx, redondo: 0.15 });
      T.etiqueta(k === 1 ? t + ':' : t, { obj: b, off: [0, 0.75, 0], cls: k === 1 ? 'grande' : '' });
      return b;
    });
    c.tapas = [0, 2].map(k => T.caja({ t: [3.2, 1.6, 1.2], c: 'gris', en: [[-3.2, 0, 3.2][k], 0.8, 0], dentro: ctx, redondo: 0.1 }));
    c.ctxLee = rotulo('', ctx, [0, 3.4, 0], 'grande');
    riel(ctx, 2.2, 5);
    c.perillaCtx = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.2], dentro: ctx });
    c.vista = 0;
    function pintaCtx() {
      c.tapas.forEach((t, k) => { t.position.y = c.vista > k ? 3 : 0.8; T.ver(t, c.vista <= k); });
      c.ctxLee.texto(c.vista === 0 ? '¿Qué es fragile?' : c.vista === 1 ? 'Un puente viejo de madera…' : 'Se rompe fácil: puede romperse.');
    }

    c.pinta = () => { pintaNot(); pintaCal(); pintaPar(); pintaCtx(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-corto-1': {
      2: {
        invita: 'Esta nota va de una persona a otra. Toca el saludo de arriba y la firma de abajo y mira a quién señala cada uno.',
        pon(T, c) { c.muestra('not'); c.visto = [false, false]; c.pinta(); T.camara([0, 5, 9.5], [0, 1.8, 0], 700); },
        meta: { cumple: c => c.visto[0] && c.visto[1], bien: 'Antes de leer ya sabes quién habla con quién: el saludo nombra a quien recibe (Lucas) y la firma, a quien escribe (Mia).', resuelve(c) { c.visto = [true, true]; c.pinta(); } },
      },
      8: {
        invita: 'La nota del tablero corrige un dato. Léela y arrastra la bolita para llevar el balón al día en que de verdad será la práctica.',
        pon(T, c) {
          c.muestra('cal'); c.dia = 1; c.pinta(); T.camara([0, 6.5, 8.5], [0, 1, -0.5], 700);
          T.arrastra(c.perillaCal, { eje: 'x', de: 0, a: 4, paso: 1, valor: 1, nombre: 'Día', texto: v => c.dias[v], mapa: v => -3.6 + v * 1.8, al: v => { c.dia = v; c.pinta(); } });
        },
        meta: { cumple: c => c.dia === 3, bien: '«Not on Tuesday» tacha el dato viejo e «instead» trae el nuevo: el jueves, Thursday. La pregunta casi siempre busca el dato nuevo.', resuelve(c) { c.dia = 3; c.pinta(); } },
      },
    },
    'icf-en-corto-2': {
      2: {
        invita: 'Cada bloque es un renglón de un texto. Arrastra la bolita para abrir el paraguas, lee la frase de arriba y busca la que cubre los tres renglones.',
        pon(T, c) {
          c.muestra('par'); c.cubre = 1; c.pinta(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
          T.arrastra(c.perillaPar, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Paraguas', texto: v => `cubre ${v}`, mapa: v => -4 + v * 2, al: v => { c.cubre = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cubre === 3, bien: 'La idea principal es la que cubre todo: Students run a school garden. Plantar tomates es cierto, pero es solo un detalle.', resuelve(c) { c.cubre = 3; c.pinta(); } },
      },
      6: {
        invita: 'No sabes qué es «fragile». Arrastra la bolita para levantar las tapas de antes y de después, y mira qué te dicen las palabras vecinas.',
        pon(T, c) {
          c.muestra('ctx'); c.vista = 0; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
          T.arrastra(c.perillaCtx, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Contexto', texto: v => ['nada', 'antes', 'antes y después'][v], mapa: v => -2 + v * 2, al: v => { c.vista = v; c.pinta(); } });
        },
        meta: { cumple: c => c.vista === 2, bien: 'Sin diccionario: «it can break» explica que fragile es algo que se rompe fácil. La pista estaba antes y después de la palabra.', resuelve(c) { c.vista = 2; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-dialogos.js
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
;
//#archivo js/tres-icf-en-gramatica.js
// Maqueta 3D del mundo «Gramática en contexto» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes: una
// línea del tiempo de verbos (ayer, hoy, mañana; terminó o llega hasta hoy; lo que estaba pasando cuando algo ocurrió), unas
// cajas que van de lo grande a lo pequeño con un tazón de manzanas y una jarra de agua (in, on, at; many, much), dos fichas de
// ideas unidas por un conector (so, because, although) y unas torres y dos jugos que se comparan (-er, as… as, -est, twice).
TRES.escenas['icf-en-gramatica'] = {
  titulo: 'Gramática en 3D: recorre la línea del tiempo, cuenta y mide, une ideas y compara torres y precios',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { dia: 1, hasta: 0, golpe: 0, zoom: 0, manz: 8, agua: 8, orden: 0, con: 0, vistos: {}, alto: [2, 4, 3], precioB: 1000 };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- línea del tiempo ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [9, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.8], dentro: lin });
    c.marcas = T.grupo({ dentro: lin });
    c.caminante = T.grupo({ en: [0, 0, 0.4], dentro: lin });
    T.cilindro({ r: 0.28, r2: 0.38, h: 1, c: 'c', en: [0, 0.5, 0], dentro: c.caminante });
    T.esfera({ r: 0.27, c: 'c1', en: [0, 1.25, 0], dentro: c.caminante });
    c.barra = T.caja({ t: [1, 0.3, 0.5], c: 'a', en: [0, 0.6, -1], dentro: lin, redondo: 0.3 });   // la acción larga o que dura
    c.rayo = T.cono({ r: 0.25, h: 0.9, c: 'oro', brillo: 'oro', en: [0, 1.5, -1], rot: [Math.PI, 0, 0], dentro: lin });   // la acción corta
    c.hoy = T.cilindro({ r: 0.1, h: 1.6, c: 'd', en: [3.6, 0.8, 1.8], dentro: lin });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.4, 0], cls: 'grande' });
    c.linNota = T.etiqueta('', { obj: lin, off: [0, 2.7, 0] });
    c.rotulos = [];
    c.pone = lista => {   // rótulos de la línea: [[texto, x]]
      c.rotulos.forEach(r => r.quita()); c.rotulos = lista.map(([t, x]) => T.etiqueta(t, { obj: lin, off: [x, 0.2, 2.5], cls: 'eje' }));
    };

    // --- de lo grande a lo pequeño: in, on, at; contar y medir ---
    const caj = c.caj = T.grupo(); mesa(caj);
    // en fila, de la más grande a la más pequeña (una dentro de otra no se podrían tocar)
    c.nidos = [['in', 'a', 2.2, -3.6], ['on', 'c', 1.4, -1.6], ['at', 'd', 0.6, -0.3]].map(([p, col, t, x]) => {
      const b = T.caja({ t: [t, p === 'on' ? 0.15 : t * 0.6, t], c: col, en: [x, p === 'on' ? 0.1 : t * 0.3, 0], opac: 0.8, dentro: caj, redondo: 0.08 });
      T.etiqueta(p, { obj: b, off: [0, t * 0.3 + 0.5, 0], cls: 'grande' });
      b.userData.p = p; return b;
    });
    c.cajEtq = T.etiqueta('', { obj: caj, off: [-2, 2.6, 0], cls: 'grande' });
    c.tazon = T.grupo({ en: [1.6, 0, 0.6], dentro: caj });
    T.cilindro({ r: 0.9, r2: 0.6, h: 0.5, c: 'n1', en: [0, 0.25, 0], dentro: c.tazon, opac: 0.8 });
    c.manzanas = Array.from({ length: 10 }, (_, k) => T.esfera({ r: 0.18, c: 'd', en: [-0.45 + (k % 4) * 0.3, 0.55 + Math.floor(k / 4) * 0.28, -0.15 + (k % 2) * 0.3], dentro: c.tazon }));
    c.jarra = T.grupo({ en: [3.8, 0, 0.6], dentro: caj });
    T.cilindro({ r: 0.55, h: 2, c: 'blanco', en: [0, 1, 0], opac: 0.3, dentro: c.jarra });
    c.liquido = T.cilindro({ r: 0.5, h: 1, c: 'b', en: [0, 0.5, 0], opac: 0.85, dentro: c.jarra });
    c.cuentaEtq = T.etiqueta('', { obj: caj, off: [2.7, 3, 0.6], cls: 'grande' });

    // --- dos ideas y un conector ---
    const ide = c.ide = T.grupo(); mesa(ide);
    c.fichaA = T.caja({ t: [3, 0.5, 1], c: 'a', en: [-2.6, 0.4, 0], redondo: 0.3, dentro: ide });
    c.fichaB = T.caja({ t: [3, 0.5, 1], c: 'c', en: [2.6, 0.4, 0], redondo: 0.3, dentro: ide });
    c.etqA = T.etiqueta('I was hungry', { obj: c.fichaA, off: [0, 0.55, 0] });
    c.etqB = T.etiqueta('I ate a sandwich', { obj: c.fichaB, off: [0, 0.55, 0] });
    c.union = T.caja({ t: [1.6, 0.5, 0.9], c: 'gris', en: [0, 0.4, 0], redondo: 0.3, dentro: ide });
    c.unionEtq = T.etiqueta('', { obj: c.union, off: [0, 0.55, 0] });
    c.ideEtq = T.etiqueta('', { obj: ide, off: [0, 2.6, 0], cls: 'grande' });

    // --- torres y jugos ---
    const tor = c.tor = T.grupo(); mesa(tor);
    c.torreG = ['A', 'B', 'C'].map((n, k) => {
      const g = T.grupo({ en: [-3.4 + k * 2, 0, -0.8], dentro: tor });
      T.caja({ t: [1.5, 0.1, 1.5], c: 'gris', en: [0, 0.05, 0], dentro: g });
      T.etiqueta(n, { obj: g, off: [0, 0.2, 0.95], cls: 'grande' });
      return g;
    });
    c.torres = c.torreG.map((g, k) => T.caja({ t: [1.2, 1, 1.2], c: ['a', 'c', 'd'][k], en: [0, 1, 0], dentro: g, redondo: 0.06 }));
    c.torEtq = T.etiqueta('', { obj: tor, off: [-1.4, 4.3, -0.8], cls: 'grande' });
    c.jugos = [3, 4.4].map((x, k) => {
      const g = T.grupo({ en: [x, 0, 1.2], dentro: tor });
      T.cilindro({ r: 0.3, h: 1, c: k ? 'd1' : 'b1', en: [0, 0.5, 0], opac: 0.85, dentro: g });
      T.cilindro({ r: 0.12, h: 0.25, c: 'blanco', en: [0, 1.12, 0], dentro: g });
      T.etiqueta(k ? 'B' : 'A', { obj: g, off: [0, 1.6, 0] });
      g.userData.monedas = Array.from({ length: 6 }, (_, j) => T.cilindro({ r: 0.22, h: 0.1, c: 'gris', en: [0, 0.05 + j * 0.11, 0.7], dentro: g }));
      return g;
    });
    c.jugoEtq = T.etiqueta('', { obj: tor, off: [3.7, 2.6, 1.2] });

    function pinta() {
      // contar y medir
      c.manzanas.forEach((m, k) => T.ver(m, k < c.manz));
      c.liquido.scale.y = c.agua / 5; c.liquido.position.y = c.agua / 10;
      const cm = c.manz <= 3 ? 'a few' : c.manz >= 7 ? 'many' : 'some', ca = c.agua <= 3 ? 'a little' : c.agua >= 7 ? 'much' : 'some';
      c.cuenta = [cm, ca];
      c.cuentaEtq.texto(`${cm} apples · ${ca} water`);
      // conector
      const C = ['___', 'so', 'because', 'although'][c.con];
      const [a, b] = c.orden ? ['I ate a sandwich', 'I was hungry'] : ['I was hungry', 'I ate a sandwich'];
      c.etqA.texto(a); c.etqB.texto(b); c.unionEtq.texto(C);
      c.ideEtq.texto(`${a}, ${C} ${b.toLowerCase().replace(/^i /, 'I ')}.`);
      const bien = (c.orden === 0 && C === 'so') || (c.orden === 1 && C === 'because');
      T.color(c.union, c.con === 0 ? 'gris' : bien ? 'ok' : 'gris');
      if (bien) c.vistos[C] = true;
      // torres
      c.torres.forEach((t, k) => { t.scale.y = c.alto[k]; t.position.y = c.alto[k] / 2; });
      const [hA, hB] = c.alto;
      c.torEtq.texto(c.modo === 'tres'
        ? `${'ABC'[c.alto.indexOf(Math.max(...c.alto))]} is the tallest of all.${c.alto.filter(h => h === Math.max(...c.alto)).length > 1 ? ' (empate)' : ''}`
        : hA === hB ? 'A is as tall as B.' : hA > hB ? 'A is taller than B.' : 'A is shorter than B.');
      // jugos: A cuesta 2.000; B lo que diga su mando
      c.jugos.forEach((g, k) => { const n = k ? c.precioB / 1000 : 2; g.userData.monedas.forEach((m, j) => T.ver(m, j < n)); });
      const B = c.precioB;
      c.jugoEtq.texto(B === 4000 ? 'B is twice as expensive as A. A is half the price.' : B === 2000 ? 'B is as expensive as A.' : B > 2000 ? 'B is more expensive than A.' : 'B is cheaper than A.');
    }
    c.pinta = pinta;
    c.muestra = cual => ['lin', 'caj', 'ide', 'tor'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-gramatica-1': {
      8: {
        invita: 'El muchacho camina al colegio. Lleva el punto por la línea del tiempo: ayer, hoy y mañana. Mira cómo cambia el verbo «walk» en cada día.',
        pon(T, c) {
          c.muestra('lin'); c.dia = 1; T.ver(c.barra, false); T.ver(c.rayo, false); T.ver(c.hoy, false); c.caminante.position.x = 0;
          c.pone([['yesterday', -3.6], ['today', 0], ['tomorrow', 3.6]]); c.linNota.texto('');
          const frases = ['Yesterday I walked to school.', 'Today I walk to school.', 'Tomorrow I will walk to school.'];
          c.linEtq.texto(frases[1]); T.camara([0, 5, 8], [0, 1, 0.6], 700);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.8] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Día', texto: v => ['yesterday', 'today', 'tomorrow'][v], mapa: v => -3.6 + v * 3.6, al: v => {
            c.dia = v; c.linEtq.texto(frases[v]); T.anima(c.caminante, { en: [-3.6 + v * 3.6, 0, 0.4] }, 600);
            c.linNota.texto(['walk + -ed', 'walk, tal cual', 'will + walk'][v]);
          } });
        },
        meta: { cumple: c => c.dia === 2, bien: 'Hoy, walk tal cual; ayer, walked con -ed; mañana, will walk: will adelante y el verbo sin cambios.', resuelve(c) { c.dia = 2; } },
      },
      16: {
        invita: 'Rosa empezó a vivir en Cali en 2015. Mueve el final de la barra: ¿la acción terminó o llega hasta hoy? Lee cómo cambia el verbo y llévala hasta hoy.',
        pon(T, c) {
          c.muestra('lin'); c.hasta = 0; T.ver(c.barra, true); T.ver(c.rayo, false); T.ver(c.hoy, true); c.caminante.position.x = -4.2;
          c.pone([['2015', -3.6], ['2017', -1.2], ['2019', 1.2], ['now', 3.6]]); T.camara([0, 5, 8], [0, 1, 0.4], 700);
          const fin = ['2017', '2019'];
          const pinta = v => {
            const x1 = -3.6 + v * 2.4; c.barra.scale.x = Math.max(0.2, x1 + 3.6); c.barra.position.x = (-3.6 + x1) / 2;
            T.color(c.barra, v === 3 ? 'd' : 'a');
            c.linEtq.texto(v === 3 ? 'She has lived in Cali since 2015.' : v === 0 ? 'She arrived in Cali in 2015.' : `She lived in Cali from 2015 to ${fin[v - 1]}.`);
            c.linNota.texto(v === 3 ? 'llega hasta hoy: has + participio' : 'terminó: pasado simple');
          };
          const pf = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.6, -1] });
          T.arrastra(pf, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hasta', texto: v => ['2015', '2017', '2019', 'now'][v], mapa: v => -3.6 + v * 2.4, al: v => { c.hasta = v; pinta(v); } });
        },
        meta: { cumple: c => c.hasta === 3, bien: 'Si llega hasta hoy, va has o have con participio y since: she has lived in Cali since 2015. Si terminó, pasado simple.', resuelve(c) { c.hasta = 3; } },
      },
      18: {
        invita: 'La barra azul es «I was cooking» y el rayo es «the phone rang». Mueve el rayo por la línea y lee la oración. Ponlo en medio de la barra.',
        pon(T, c) {
          c.muestra('lin'); c.golpe = 0; T.ver(c.hoy, false); T.ver(c.rayo, true); T.ver(c.barra, true); T.color(c.barra, 'a');
          c.barra.scale.x = 4; c.barra.position.x = -0.6; c.caminante.position.x = -4.2;   // la barra va de 6:30 a 8:30
          c.pone([['6:00', -3.6], ['7:00', -1.6], ['8:00', 0.4], ['9:00', 2.4]]); c.linNota.texto('');
          T.camara([0, 5, 8], [0, 1, 0], 700);
          T.arrastra(c.rayo, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'El teléfono', texto: v => ['6:00', '7:00', '8:00', '9:00'][v], mapa: v => -3.6 + v * 2, al: v => {
            c.golpe = v; const dentro = v === 1 || v === 2;
            c.linEtq.texto(dentro ? 'I was cooking when the phone rang.' : v === 0 ? 'The phone rang. Later I cooked.' : 'I cooked. Then the phone rang.');
            c.linNota.texto(dentro ? 'was + -ing: la larga; rang: la corta que interrumpe' : 'el rayo está fuera de la barra: nada se interrumpe');
          } });
        },
        meta: { cumple: c => c.golpe === 1 || c.golpe === 2, bien: 'Was cooking es lo que estaba pasando, la acción larga; rang es la corta que la interrumpe. When trae la corta.', resuelve(c) { c.golpe = 1; } },
      },
    },
    'icf-en-gramatica-2': {
      10: {
        invita: 'Tres cajas, una dentro de otra. Toca cada una, de la más grande a la más pequeña, y lee qué palabra le toca a cada tamaño.',
        pon(T, c) {
          c.muestra('caj'); c.zoom = 0; c.cajEtq.texto('in · on · at'); T.camara([-2, 5, 6.5], [-2, 0.8, 0], 700);
          const dice = { in: 'in May · in Colombia · in the box: lo grande o cerrado', on: 'on Monday · on the table: un día, una superficie', at: 'at 7:00 · at the bus stop: una hora, un punto' };
          c.nidos.forEach((b, k) => T.toca(b, () => {
            c.cajEtq.texto(dice[b.userData.p]); T.brillo(b, true, 'oro');
            if (k === c.zoom) c.zoom++;
          }));
          c.nidos.forEach(b => T.brillo(b, false));
        },
        meta: { cumple: c => c.zoom >= 3, bien: 'De lo más grande a lo más pequeño: in para el mes y el lugar cerrado, on para el día y la superficie, at para la hora y el punto.', resuelve(c) { c.zoom = 3; } },
      },
      15: {
        invita: 'Mueve los dos mandos: manzanas en el tazón y agua en la jarra. Lee qué palabra va con cada uno. Deja unas pocas manzanas y un poco de agua.',
        pon(T, c) {
          c.muestra('caj'); c.manz = 8; c.agua = 8; c.pinta(); T.camara([2.7, 4.5, 6.5], [2.7, 1, 0.6], 700);
          const pm = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 2.2] }), pa = T.esfera({ r: 0.2, c: 'b1', en: [0, 0.2, 2.8] });
          T.arrastra(pm, { eje: 'x', de: 1, a: 10, paso: 1, valor: 8, nombre: 'Manzanas', texto: v => `${v} apples`, mapa: v => 0.6 + v * 0.3, al: v => { c.manz = v; c.pinta(); } });
          T.arrastra(pa, { eje: 'x', de: 1, a: 10, paso: 1, valor: 8, nombre: 'Agua', texto: v => `${v} vasos`, mapa: v => 0.6 + v * 0.3, al: v => { c.agua = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cuenta[0] === 'a few' && c.cuenta[1] === 'a little', bien: 'Las manzanas se cuentan: many o a few. El agua se mide, no se cuenta: much o a little. Nunca «a few water».', resuelve(c) { c.manz = 2; c.agua = 2; c.pinta(); } },
      },
      19: {
        invita: 'Toca la ficha del medio para cambiar el conector, y toca una de las ideas para voltear el orden. Arma una oración con «so» y otra con «because» que tengan sentido.',
        pon(T, c) {
          c.muestra('ide'); c.orden = 0; c.con = 0; c.vistos = {}; c.pinta(); T.camara([0, 5, 7.5], [0, 0.8, 0], 700);
          T.toca(c.union, () => { c.con = c.con % 3 + 1; c.pinta(); if (c.con === 3) T.dice('Although anuncia algo que no se esperaba: aquí no hay sorpresa.'); });
          [c.fichaA, c.fichaB].forEach(f => T.toca(f, () => { c.orden = 1 - c.orden; c.pinta(); }));
        },
        meta: { cumple: c => !!(c.vistos.so && c.vistos.because), bien: 'So trae el resultado: I was hungry, so I ate. Because trae la causa: I ate because I was hungry. Al voltear el orden cambia el conector.', resuelve(c) { c.vistos = { so: true, because: true }; } },
      },
    },
    'icf-en-gramatica-3': {
      8: {
        invita: 'Sube y baja las torres A y B con los mandos y lee la comparación. Haz que A sea la más alta de las dos.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.alto = [2, 4, 3]; T.ver(c.torreG[2], false); c.pinta(); T.camara([-1.4, 5.5, 8], [-1.4, 1.6, 0], 700);
          [0, 1].forEach(k => {
            const p = T.esfera({ r: 0.2, c: k ? 'c1' : 'a1', en: [-3.4 + k * 2, 0, 0.3] });
            T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: c.alto[k], nombre: `Torre ${'AB'[k]}`, texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[k] = v; c.pinta(); } });
          });
        },
        meta: { cumple: c => c.alto[0] > c.alto[1], bien: 'Tall es corta: lleva -er y than. A is taller than B. Si fuera larga, como expensive, iría more: more expensive than.', resuelve(c) { c.alto[0] = 5; c.alto[1] = 3; c.pinta(); } },
      },
      10: {
        invita: 'Ahora deja las torres A y B del mismo alto con los mandos y mira qué frase aparece.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.alto = [2, 5, 3]; T.ver(c.torreG[2], false); c.pinta(); T.camara([-1.4, 5.5, 8], [-1.4, 1.6, 0], 700);
          [0, 1].forEach(k => {
            const p = T.esfera({ r: 0.2, c: k ? 'c1' : 'a1', en: [-3.4 + k * 2, 0, 0.3] });
            T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: c.alto[k], nombre: `Torre ${'AB'[k]}`, texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[k] = v; c.pinta(); } });
          });
        },
        meta: { cumple: c => c.alto[0] === c.alto[1], bien: 'As tall as es tan alta como: iguales. Con not, «not as tall as», es menos. Entre los dos «as» va la palabra sin -er.', resuelve(c) { c.alto[0] = 4; c.alto[1] = 4; c.pinta(); } },
      },
      14: {
        invita: 'Ahora son tres torres. Mueve la torre B con su mando y lee la frase: ya no se comparan dos, se escoge una entre todas. Haz que B gane.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'tres'; c.alto = [3, 2, 4]; T.ver(c.torreG[2], true); c.pinta(); T.camara([-1.4, 5.5, 8.5], [-1.4, 1.6, 0], 700);
          const p = T.esfera({ r: 0.2, c: 'c1', en: [-1.4, 0, 0.3] });
          T.arrastra(p, { eje: 'y', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Torre B', texto: v => `${v} pisos`, mapa: v => v * 0.6, al: v => { c.alto[1] = v; c.pinta(); } });
        },
        meta: { cumple: c => c.alto[1] > c.alto[0] && c.alto[1] > c.alto[2], bien: 'Para la primera de todas va the con -est: B is the tallest of all. Si es larga, the most; good cambia a the best.', resuelve(c) { c.alto[1] = 6; c.pinta(); } },
      },
      31: {
        invita: 'El jugo A cuesta 2.000 pesos. Mueve el precio del jugo B con el mando y lee la comparación. Busca el precio en que B cuesta el doble.',
        pon(T, c) {
          c.muestra('tor'); c.modo = 'dos'; c.precioB = 1000; c.pinta(); T.camara([3.7, 4, 6], [3.7, 1, 1.2], 700);
          const p = T.esfera({ r: 0.2, c: 'd1', en: [0, 0.2, 2.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Precio de B', texto: v => `${v}.000 pesos`, mapa: v => 2.4 + v * 0.45, al: v => { c.precioB = v * 1000; c.pinta(); } });
        },
        meta: { cumple: c => c.precioB === 4000, bien: 'B a 4.000 es «twice as expensive as» A, el doble. Mirado desde A: A cuesta «half the price», la mitad, o «A is cheaper than B».', resuelve(c) { c.precioB = 4000; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-inferencia.js
// Maqueta 3D del mundo de inferir y opinar (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: un
// tablero de detective con pistas que se unen con un hilo, un medidor de seguridad (can't, might, must), una torre con una cinta
// métrica para separar hechos de opiniones, una opinión que se sostiene sobre columnas de razones y dos voces en un texto.
// Cada acto muestra uno solo.
TRES.escenas['icf-en-inferencia'] = {
  titulo: 'Inferir y opinar en 3D: une pistas, mueve la aguja y sostén una opinión con razones',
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

    // --- tablero de detective: dos pistas, una idea ---
    const det = nuevo('det');
    T.caja({ t: [8.4, 3.6, 0.15], c: 'a3', en: [0, 2, -1.8], dentro: det, redondo: 0.1 });
    c.pistas = [["Luis's shoes are full of mud.", -2.6, 2.8], ['He has a football under his arm.', 2.6, 2.8], ['Luis likes pizza.', 0, 1.1]];
    c.cartas = c.pistas.map(([txt, x, y], k) => {
      const b = T.caja({ t: [2.6, 0.9, 0.1], c: k === 2 ? 'gris' : 'blanco', en: [x, y, -1.65], dentro: det, redondo: 0.2 });
      T.etiqueta(txt, { obj: b, off: [0, 0, 0.15] });
      T.esfera({ r: 0.1, c: 'a', en: [0, 0.4, 0.08], dentro: b });
      T.toca(b, () => {
        if (k === 2) { T.dice('Ese dato no dice nada de lo que hizo Luis.'); return; }
        c.sel.add(k); pintaDet();
      });
      return b;
    });
    c.hilo = T.linea([[-2.6, 3.2, -1.55], [0, 3.6, -1.5], [2.6, 3.2, -1.55]], { r: 0.035, c: 'oro', dentro: det });
    c.lupa = T.grupo({ en: [0, 0.6, 1.4], dentro: det });
    T.toro({ r: 0.5, grosor: 0.08, c: 'gris', rot: [-Math.PI / 2, 0, 0], dentro: c.lupa });
    T.cilindro({ r: 0.08, h: 0.9, c: 'n1', en: [0.7, 0, 0.5], rot: [Math.PI / 2, 0, -0.9], dentro: c.lupa });
    c.detLee = rotulo('', det, [0, 4.4, -1.6], 'grande');
    c.sel = new Set();
    function pintaDet() {
      const juntas = c.sel.has(0) && c.sel.has(1);
      c.cartas.forEach((b, k) => T.brillo(b, c.sel.has(k), 'oro'));
      T.ver(c.hilo, juntas);
      c.detLee.texto(juntas ? 'He was playing football outside.' : c.sel.size ? 'Una pista sola no alcanza' : 'Busca dos pistas');
    }

    // --- medidor: can't, might, must ---
    const med = nuevo('med');
    c.grados = [["can't", 'n1'], ['might', 'b'], ['must', 'a']];
    c.grados.forEach(([pal, col], k) => {
      const a = Math.PI * (0.83 - k * 0.33);
      const z = T.caja({ t: [1.3, 0.5, 0.3], c: col, en: [Math.cos(a) * 2.2, 1.6 + Math.sin(a) * 2.2, -1.2], rot: [0, 0, a - Math.PI / 2], dentro: med });
      T.etiqueta(pal, { obj: z, off: [0, 0.6, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 1.6, -1], dentro: med });
    T.caja({ t: [0.12, 1.8, 0.12], c: 'blanco', en: [0, 0.9, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    c.medLee = rotulo('', med, [0, 4.6, -1.2], 'grande');
    c.datos = ["Ana's coat is not on her chair.", 'Her computer is off.'];
    c.fichasM = c.datos.map((d, k) => {
      const b = T.caja({ t: [2.6, 0.2, 0.8], c: 'a1', en: [-3.4 + k * 2.9, 0.1, 1.2], dentro: med, redondo: 0.3 });
      T.etiqueta(d, { obj: b, off: [0, 0.4, 0] });
      return b;
    });
    c.contraCarta = T.caja({ t: [2.6, 0.2, 0.8], c: 'oro', en: [3.4, 0.1, 1.2], dentro: med, redondo: 0.3 });
    T.etiqueta('Ana is talking at her desk.', { obj: c.contraCarta, off: [0, 0.4, 0] });
    T.toca(c.contraCarta, () => { c.contra = !c.contra; pintaMed(); T.dice(c.contra ? 'Una pista que choca: ya no puede ser.' : 'Se quita la pista que chocaba.'); });
    riel(med, 2.4, 3);
    c.perillaMed = T.esfera({ r: 0.3, c: 'd', en: [-1.5, 0.35, 2.4], dentro: med });
    c.nPistas = 0; c.contra = false;
    c.grado = () => (c.contra ? 0 : c.nPistas === 2 ? 2 : 1);
    function pintaMed() {
      const g = c.grado();
      c.aguja.rotation.z = (1 - g) * Math.PI * 0.33;
      c.fichasM.forEach((b, k) => { T.ver(b, k < c.nPistas); });
      c.medLee.texto(`Ana ${c.grados[g][0]} be out of the office.`);
    }

    // --- torre: un hecho se mide, una opinión se discute ---
    const tor = nuevo('tor');
    T.caja({ t: [1.4, 3.6, 1.4], c: 'a3', en: [-1.5, 1.8, -1], dentro: tor, redondo: 0.08 });
    T.cono({ r: 1, h: 0.8, c: 'a', en: [-1.5, 4, -1], dentro: tor });
    c.cinta = T.caja({ t: [0.15, 1, 0.15], c: 'oro', en: [-0.5, 0.5, -1], dentro: tor });
    c.cintaEtq = T.etiqueta('', { obj: c.cinta, off: [0.7, 0, 0], cls: 'num' });
    c.gente = [persona([2.4, 0, -1.4], 'b', tor), persona([4, 0, -1.4], 'd', tor)];
    c.genteEtq = c.gente.map(p => T.etiqueta('', { obj: p, off: [0, 2.3, 0] }));
    c.frases = ['The tower is 50 metres tall.', 'The tower is beautiful.'];
    c.fichasT = c.frases.map((f, k) => {
      const b = T.caja({ t: [3.2, 0.25, 0.9], c: k ? 'c' : 'b', en: [-2 + k * 4, 0.13, 1.8], dentro: tor, redondo: 0.3 });
      T.etiqueta(f, { obj: b, off: [0, 0.45, 0] });
      T.toca(b, () => { c.probadas.add(k); pintaTor(true); });
      return b;
    });
    c.torLee = rotulo('', tor, [1, 4.8, -1], 'grande');
    c.probadas = new Set();
    function pintaTor(suave) {
      const hecho = c.probadas.has(0), opinion = c.probadas.has(1);
      T.anima(c.cinta, { esc: [1, hecho ? 4.4 : 1, 1], en: [-0.5, hecho ? 2.2 : 0.5, -1] }, suave ? 900 : 0);
      c.cintaEtq.texto(hecho ? '50 m' : '');
      c.genteEtq[0].texto(opinion ? 'I agree!' : '');
      c.genteEtq[1].texto(opinion ? 'I don\'t think so.' : '');
      c.torLee.texto(hecho && opinion ? 'Uno se mide, el otro se discute' : hecho ? 'Fact: se comprueba' : opinion ? 'Opinion: se discute' : 'Toca cada frase');
    }

    // --- columnas: una opinión se sostiene con razones ---
    const col = nuevo('col');
    c.columnas = [-1.6, 1.6].map(x => T.cilindro({ r: 0.35, h: 2.2, c: 'blanco', en: [x, 1.1, -0.4], dentro: col }));
    c.razones = ['because students can learn biology.', 'because fresh vegetables are healthy.'];
    c.colEtq = c.columnas.map((p, k) => T.etiqueta(c.razones[k], { obj: p, off: [k ? 2.2 : -2.2, 0, 0] }));
    c.techo = T.caja({ t: [4.6, 0.5, 1.4], c: 'a', en: [0, 0.6, -0.4], dentro: col, redondo: 0.2 });
    T.etiqueta('Our school should have a garden', { obj: c.techo, off: [0, 0.6, 0], cls: 'grande' });
    riel(col, 2.2, 3);
    c.perillaCol = T.esfera({ r: 0.3, c: 'd', en: [-1.5, 0.35, 2.2], dentro: col });
    c.colLee = rotulo('', col, [0, 4.6, -0.4]);
    c.nRazones = 0;
    function pintaCol() {
      c.columnas.forEach((p, k) => { T.ver(p, k < c.nRazones); c.colEtq[k].ver(k < c.nRazones); });
      c.techo.position.y = c.nRazones === 0 ? 0.3 : 2.45;
      c.techo.rotation.z = c.nRazones === 1 ? 0.12 : 0;
      c.colLee.texto(['Una opinión sola se cae', 'Con una razón, todavía cojea', 'Opinión + because + razones'][c.nRazones]);
    }

    // --- dos voces: la de otros y la del autor ---
    const voc = nuevo('voc');
    c.voces = [['Some people say homework is useless.', 'otros: say'], ['I think homework helps if it is short.', 'el autor: I think']];
    c.globos = c.voces.map(([txt], k) => {
      persona([k ? 2.6 : -2.6, 0, -0.6], k ? 'c' : 'n', voc);
      const g = T.caja({ t: [3.6, 1, 0.3], c: k ? 'c1' : 'blanco', en: [k ? 2.6 : -2.6, 2.9, -0.6], dentro: voc, redondo: 0.4 });
      T.etiqueta(txt, { obj: g, off: [0, 0, 0.3] });
      const nota = T.etiqueta('', { obj: g, off: [0, 0.9, 0], cls: 'eje' });
      T.toca(g, () => { c.oidas.add(k); pintaVoc(); });
      return { g, nota };
    });
    c.oidas = new Set();
    function pintaVoc() { c.globos.forEach((b, k) => { b.nota.texto(c.oidas.has(k) ? c.voces[k][1] : ''); T.brillo(b.g, c.oidas.has(k)); }); }

    c.pinta = () => { pintaDet(); pintaMed(); pintaTor(); pintaCol(); pintaVoc(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-inferencia-1': {
      2: {
        invita: 'Eres detective. En el tablero hay tres datos sobre Luis. Toca los dos que juntos dicen qué estaba haciendo.',
        pon(T, c) { c.muestra('det'); c.sel = new Set(); c.pinta(); T.camara([0, 4.5, 9], [0, 2, -1], 700); },
        meta: { cumple: c => c.sel.has(0) && c.sel.has(1), bien: 'Zapatos con barro y un balón bajo el brazo: juntos dicen que jugaba fútbol afuera. Que le guste la pizza no es pista de nada.', resuelve(c) { c.sel = new Set([0, 1]); c.pinta(); } },
      },
      6: {
        invita: 'Arrastra la bolita para sumar pistas y mira la aguja. Luego toca la carta dorada y observa qué hace una pista que choca.',
        pon(T, c) {
          c.muestra('med'); c.nPistas = 0; c.contra = false; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.perillaMed, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Pistas', texto: v => `${v}`, mapa: v => -1.5 + v * 1.5, al: v => { c.nPistas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.nPistas === 2 && !c.contra, bien: 'Sin pistas, might: quizá. Con el abrigo y el computador apagado, must: casi seguro. Si la ves en su escritorio, can\'t: imposible.', resuelve(c) { c.nPistas = 2; c.contra = false; c.pinta(); } },
      },
    },
    'icf-en-inferencia-2': {
      2: {
        invita: 'Dos frases sobre la misma torre. Toca cada una y mira cuál se puede medir y cuál pone a discutir a la gente.',
        pon(T, c) { c.muestra('tor'); c.probadas = new Set(); c.pinta(); T.camara([0, 5.5, 9.5], [0.5, 2, 0], 700); },
        meta: { cumple: c => c.probadas.size === 2, bien: 'Los 50 metros se comprueban con una cinta: es un hecho. Que sea bonita depende de quién la mire: es una opinión.', resuelve(c) { c.probadas = new Set([0, 1]); c.pinta(); } },
      },
      4: {
        invita: 'Esta opinión está en el suelo. Arrastra la bolita para ponerle columnas de razones y mira cuándo queda firme.',
        pon(T, c) {
          c.muestra('col'); c.nRazones = 0; c.pinta(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
          T.arrastra(c.perillaCol, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Razones', texto: v => `${v}`, mapa: v => -1.5 + v * 1.5, al: v => { c.nRazones = v; c.pinta(); } });
        },
        meta: { cumple: c => c.nRazones === 2, bien: 'Una opinión vale más con razones: opinión + because + razón. Si al unirlas con because suena bien, la razón sirve.', resuelve(c) { c.nRazones = 2; c.pinta(); } },
      },
      8: {
        invita: 'En este texto hablan dos voces. Toca cada globo y busca cuál es la opinión de quien escribe.',
        pon(T, c) { c.muestra('voc'); c.oidas = new Set(); c.pinta(); T.camara([0, 5, 9], [0, 2, 0], 700); },
        meta: { cumple: c => c.oidas.has(1), bien: '«Some people say» trae la voz de otros; «I think» es la del autor: para él, las tareas ayudan si son cortas.', resuelve(c) { c.oidas = new Set([0, 1]); c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-largo.js
// Maqueta 3D del mundo de los textos largos (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la mesa: un
// tren cuyos vagones son los párrafos (cada uno con su carga) y un letrero de título que se ensancha sobre el tren; una balanza
// de «I understand… However…» y un medidor del tono de una carta. Cada acto muestra uno solo.
TRES.escenas['icf-en-largo'] = {
  titulo: 'Textos largos en 3D: un tren de párrafos, una balanza y un medidor de tono',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const nuevo = nombre => { const g = T.grupo(); T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 }); c.grupos[nombre] = g; return g; };
    const riel = (g, z, ancho = 6) => T.caja({ t: [ancho, 0.08, 0.3], c: 'gris', en: [0, 0.05, z], dentro: g });

    // --- tren: cada vagón es un párrafo con su carga ---
    const tre = nuevo('tre');
    [-0.5, 0.5].forEach(z => T.caja({ t: [10, 0.08, 0.1], c: 'gris', en: [0, 0.05, z], dentro: tre }));
    const loco = T.grupo({ en: [-3.9, 0, 0], dentro: tre });
    T.caja({ t: [1.8, 1.1, 1.2], c: 'a3', en: [0, 0.8, 0], dentro: loco, redondo: 0.15 });
    T.caja({ t: [0.8, 0.9, 1.2], c: 'a3', en: [0.5, 1.75, 0], dentro: loco, redondo: 0.15 });
    T.cilindro({ r: 0.18, h: 0.6, c: 'gris', en: [-0.5, 1.6, 0], dentro: loco });
    T.etiqueta('title', { obj: loco, off: [0, 2.6, 0], cls: 'eje' });
    c.cargas = [['P1', 'a new library opens'], ['P2', 'children read there'], ['P3', 'grandparents teach reading']];
    c.vagones = c.cargas.map(([p], k) => {
      const g = T.grupo({ en: [-1.6 + k * 2.4, 0, 0], dentro: tre });
      T.caja({ t: [2.1, 0.9, 1.2], c: ['a', 'b', 'c'][k], en: [0, 0.7, 0], dentro: g, redondo: 0.12 });
      [-0.6, 0.6].forEach(x => T.cilindro({ r: 0.22, h: 1.3, c: 'gris', en: [x, 0.25, 0], rot: [Math.PI / 2, 0, 0], dentro: g }));
      const carga = T.caja({ t: [1.5, 0.6, 0.9], c: 'oro', en: [0, 1.45, 0], dentro: g, redondo: 0.2 });
      T.etiqueta(p, { obj: g, off: [0, 0.7, 0.75], cls: 'num' });
      const etq = T.etiqueta('', { obj: g, off: [0, 2.3 + (k % 2) * 0.5, 0] });
      T.toca(g, () => { c.abiertos.add(k); pintaTre(); });
      return { g, carga, etq };
    });
    c.letrero = T.caja({ t: [1, 0.7, 0.15], c: 'blanco', en: [1, 3.8, 0], dentro: tre, redondo: 0.2 });
    c.letEtq = T.etiqueta('', { obj: c.letrero, off: [0, 0, 0.2], cls: 'grande' });
    c.letNota = rotulo('', tre, [1, 4.7, 0]);
    riel(tre, 2.3);
    c.perillaTit = T.esfera({ r: 0.3, c: 'd', en: [-2, 0.35, 2.3], dentro: tre });
    c.titulos = [['New chairs', 'demasiado estrecho: un solo vagón'], ['Children who read', 'todavía estrecho: dos vagones'], ['A library that brings the neighborhood together', 'justo: cubre los tres vagones'], ['Books around the world', 'demasiado amplio: más que el tren']];
    c.abiertos = new Set(); c.ancho = 0; c.conTitulo = false;
    function pintaTre() {
      c.vagones.forEach((v, k) => { const ve = c.abiertos.has(k); T.ver(v.carga, ve); v.etq.texto(ve ? c.cargas[k][1] : ''); });
      T.ver(c.letrero, c.conTitulo);
      const w = [2.2, 4.6, 6.6, 10.4][c.ancho];
      c.letrero.scale.set(w, 1, 1);
      c.letrero.position.x = c.ancho === 3 ? 0 : -2.7 + w / 2;
      c.letEtq.texto(c.titulos[c.ancho][0]);
      c.letNota.texto(c.conTitulo ? c.titulos[c.ancho][1] : '');
    }

    // --- balanza: lo que viene después de «However» es lo que el autor quiere ---
    const bal = nuevo('bal');
    T.cilindro({ r: 0.5, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
    T.cilindro({ r: 0.1, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.6, 0.14, 0.3], c: 'blanco', en: [0, 2.1, 0], dentro: bal, redondo: 0.4 });
    c.platos = [-1, 1].map(s => T.cilindro({ r: 0.85, h: 0.1, c: 'gris', en: [s * 2.6, 1.4, 0], dentro: bal }));
    c.pesas = [
      T.caja({ t: [0.7, 0.55, 0.7], c: 'c', en: [-2.6, 1.73, 0], dentro: bal, redondo: 0.2 }),
      T.caja({ t: [1.1, 1.1, 1.1], c: 'a', en: [3.6, 0.55, 2], dentro: bal, redondo: 0.2 }),
    ];
    T.etiqueta('I understand the gym closes at 6.', { obj: c.pesas[0], off: [0, 0.75, 0] });
    T.etiqueta('However, I am asking for one more hour on Fridays.', { obj: c.pesas[1], off: [0, 1, 0] });
    c.balLee = rotulo('', bal, [0, 4, -0.5], 'grande');
    c.colgada = false;
    T.toca(c.pesas[1], () => { c.colgada = !c.colgada; pintaBal(true); });
    function pintaBal(suave) {
      const ang = c.colgada ? -0.12 : 0.18, ms = suave ? 500 : 0;
      c.brazo.rotation.z = ang;
      c.platos.forEach((p, k) => { const s = k ? 1 : -1; T.anima(p, { en: [s * 2.6 * Math.cos(ang), 1.4 + s * 2.6 * Math.sin(ang), 0] }, ms); });
      T.anima(c.pesas[0], { en: [-2.6 * Math.cos(ang), 1.73 - 2.6 * Math.sin(ang), 0] }, ms);
      T.anima(c.pesas[1], { en: c.colgada ? [2.6 * Math.cos(ang), 2 + 2.6 * Math.sin(ang), 0] : [3.6, 0.55, 2] }, ms, { resorte: true });
      c.balLee.texto(c.colgada ? 'Lo que pide pesa más' : 'Solo reconoce al otro');
    }

    // --- medidor del tono: las palabras dicen cómo suena quien escribe ---
    const ton = nuevo('ton');
    T.caja({ t: [5.2, 1.4, 0.12], c: 'blanco', en: [0, 0.9, 1.2], rot: [-0.5, 0, 0], dentro: ton, redondo: 0.2 });
    rotulo('I can\'t wait to see you! The trip will be amazing!', ton, [0, 1.05, 1.5]);
    c.tonos = [['excited', 'd'], ['angry', 'n1'], ['worried', 'b'], ['polite', 'a']];
    c.tonos.forEach(([pal, col], k) => {
      const a = Math.PI * (0.85 - k * 0.233);
      const z = T.caja({ t: [1.1, 0.45, 0.3], c: col, en: [Math.cos(a) * 2.3, 1.9 + Math.sin(a) * 2.3, -1], rot: [0, 0, a - Math.PI / 2], dentro: ton });
      T.etiqueta(pal, { obj: z, off: [0, 0.55, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 1.9, -0.8], dentro: ton });
    T.caja({ t: [0.12, 1.9, 0.12], c: 'blanco', en: [0, 0.95, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    riel(ton, 2.4);
    c.perillaTon = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2.4], dentro: ton });
    c.tono = 3;
    function pintaTon() { c.aguja.rotation.z = Math.PI * (0.85 - c.tono * 0.233) - Math.PI / 2; }

    c.pinta = () => { pintaTre(); pintaBal(); pintaTon(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-largo-1': {
      0: {
        invita: 'Este tren es un texto largo y cada vagón es un párrafo. Toca los tres vagones para ver qué carga lleva cada uno.',
        pon(T, c) { c.muestra('tre'); c.abiertos = new Set(); c.conTitulo = false; c.ancho = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700); },
        meta: { cumple: c => c.abiertos.size === 3, bien: 'Cada párrafo carga una sola idea: la biblioteca abre, los niños leen, los abuelos enseñan. Juntos cuentan el texto entero.', resuelve(c) { c.abiertos = new Set([0, 1, 2]); c.pinta(); } },
      },
      10: {
        invita: 'Ahora el tren necesita título. Arrastra la bolita para cambiar el letrero de arriba y busca el que cubre justo los tres vagones.',
        pon(T, c) {
          c.muestra('tre'); c.abiertos = new Set([0, 1, 2]); c.conTitulo = true; c.ancho = 0; c.pinta(); T.camara([0, 6.5, 10], [0, 2, 0], 700);
          T.arrastra(c.perillaTit, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Título', texto: v => c.titulos[v][0], mapa: v => -3 + v * 2, al: v => { c.ancho = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ancho === 2, bien: 'El buen título no es más estrecho ni más amplio que el texto: A library that brings the neighborhood together cubre los tres párrafos.', resuelve(c) { c.ancho = 2; c.pinta(); } },
      },
    },
    'icf-en-largo-2': {
      6: {
        invita: 'El autor reconoce algo y luego dice lo suyo. Toca la pesa grande, la que empieza con «However», y mira hacia dónde se inclina la balanza.',
        pon(T, c) { c.muestra('bal'); c.colgada = false; c.pinta(); T.camara([0, 6, 9], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.colgada, bien: '«I understand» solo reconoce al otro; «However» avisa el cambio y lo que sigue es lo que el autor pide: una hora más los viernes.', resuelve(c) { c.colgada = true; c.pinta(); } },
      },
      8: {
        invita: 'Lee la carta de abajo. Arrastra la bolita para mover la aguja hasta el tono con el que suena quien escribe.',
        pon(T, c) {
          c.muestra('ton'); c.tono = 3; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.perillaTon, { eje: 'x', de: 0, a: 3, paso: 1, valor: 3, nombre: 'Tono', texto: v => c.tonos[v][0], mapa: v => -2.4 + v * 1.6, al: v => { c.tono = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tono === 0, bien: 'No dice «estoy emocionado», pero «I can\'t wait», «amazing» y los signos de admiración suenan a excited.', resuelve(c) { c.tono = 0; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-modales.js
// Maqueta 3D del mundo «Advice, Rules and If» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes sobre la
// mesa, uno por idea: una balanza de regla y consejo, un grupo de personas (has to / have to), una torre que mide cuánto obliga
// una oración, un interruptor con su lámpara (if… will…), un medidor de seguridad (won't, might, will), una fila de fichas que
// caen en cadena, la cinta de la fábrica de chocolate, tarjetas que pasan al frente (pasiva) y una línea del tiempo (was, is,
// will be). Cada acto muestra uno solo.
TRES.escenas['icf-en-modales'] = {
  titulo: 'Reglas, consejos e if en 3D: toca las piezas, arrastra las fichas y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { grupos: {} };
    // Etiqueta pegada a un punto de un grupo: se esconde sola cuando el grupo no se ve.
    const rotulo = (txt, g, en, cls) => T.etiqueta(txt, { obj: T.grupo({ en, dentro: g }), cls });
    const mesa = (g, d = 5.6) => T.caja({ t: [10.4, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (en, col, g) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.26, r2: 0.36, h: 1, c: col, en: [0, 0.5, 0], dentro: p });
      T.esfera({ r: 0.26, c: col + '1', en: [0, 1.3, 0], dentro: p });
      return p;
    };
    const nuevo = nombre => { const g = T.grupo(); mesa(g); c.grupos[nombre] = g; return g; };

    // --- balanza: la regla pesa más que el consejo ---
    const bal = nuevo('bal');
    T.cilindro({ r: 0.5, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
    T.cilindro({ r: 0.1, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.6, 0.14, 0.3], c: 'blanco', en: [0, 2.1, 0], dentro: bal, redondo: 0.4 });
    c.platos = [-1, 1].map(s => T.cilindro({ r: 0.85, h: 0.1, c: 'gris', en: [s * 2.6, 1.4, 0], dentro: bal }));
    c.pesas = [
      T.caja({ t: [1.1, 1.1, 1.1], c: 'a', en: [-3.6, 0.55, 2], dentro: bal, redondo: 0.2 }),
      T.caja({ t: [0.7, 0.55, 0.7], c: 'c', en: [3.6, 0.28, 2], dentro: bal, redondo: 0.2 }),
    ];
    T.etiqueta('rule · have to', { obj: c.pesas[0], off: [0, 0.95, 0] });
    T.etiqueta('advice · should', { obj: c.pesas[1], off: [0, 0.7, 0] });
    c.balLee = rotulo('', bal, [0, 3.6, 0], 'grande');
    c.colgada = [false, false];
    c.pesas.forEach((p, k) => T.toca(p, () => { c.colgada[k] = !c.colgada[k]; pintaBal(true); }));
    function pintaBal(suave) {
      const peso = (c.colgada[0] ? 2 : 0) - (c.colgada[1] ? 1 : 0), ang = Math.max(-0.3, Math.min(0.3, peso * 0.12));
      c.brazo.rotation.z = ang;
      const ms = suave ? 500 : 0;
      c.platos.forEach((p, k) => { const s = k ? 1 : -1; T.anima(p, { en: [s * 2.6 * Math.cos(ang), 1.4 + s * 2.6 * Math.sin(ang), 0] }, ms); });
      c.pesas.forEach((p, k) => {
        const s = k ? 1 : -1, alto = k ? 0.28 : 0.55;
        const en = c.colgada[k] ? [s * 2.6 * Math.cos(ang), 1.45 + s * 2.6 * Math.sin(ang) + alto, 0] : [s * 3.6, alto, 2];
        T.anima(p, { en }, ms, { resorte: true });
      });
      c.balLee.texto(c.colgada[0] && c.colgada[1] ? 'La regla pesa más' : c.colgada[0] ? 'Solo la regla' : c.colgada[1] ? 'Solo el consejo' : 'Cuelga las pesas');
    }

    // --- personas: una sola persona (has to) o varias (have to) ---
    const gen = nuevo('gen');
    T.caja({ t: [7, 0.2, 1.8], c: 'gris', en: [0, 0.1, -0.6], dentro: gen });
    c.figs = [-2.25, -0.75, 0.75, 2.25].map((x, k) => persona([x, 0.2, -0.6], ['a', 'b', 'c', 'd'][k], gen));
    T.caja({ t: [6, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2], dentro: gen });
    c.cuenta = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2], dentro: gen });
    c.genLee = rotulo('', gen, [0, 3.3, -0.6], 'grande');
    c.genNota = rotulo('', gen, [0, 1, 2.6]);
    c.n = 3;
    function pintaGen() {
      c.figs.forEach((f, k) => T.ver(f, k < c.n));
      c.genLee.texto(c.n === 1 ? 'She has to study.' : 'They have to study.');
      c.genNota.texto(c.n === 1 ? 'una sola persona' : `${c.n} personas`);
    }

    // --- torre: de lo prohibido (arriba) a lo obligatorio (abajo) ---
    const esc = nuevo('esc');
    c.niveles = [
      ['mustn\'t', 'n', 'You mustn\'t run near the pool.', 'prohibido'],
      ['don\'t have to', 'c', 'You don\'t have to bring a towel.', 'no hace falta'],
      ['should', 'b', 'You should drink water.', 'conviene'],
      ['have to', 'a', 'You have to show your card.', 'obligatorio'],
    ];
    c.peldanos = c.niveles.map(([pal, col], k) => {
      const p = T.caja({ t: [2.4, 0.8, 1.4], c: col, en: [-2.2, 3.45 - k * 0.95, 0], dentro: esc, redondo: 0.15 });
      T.etiqueta(pal, { obj: p, off: [-1.9, 0, 0], cls: 'eje' });
      return p;
    });
    T.cilindro({ r: 0.06, h: 3.8, c: 'gris', en: [-0.6, 1.95, 0], dentro: esc });
    c.ficha = T.esfera({ r: 0.32, c: 'd', en: [-0.6, 3.45, 0], dentro: esc, brillo: true });
    c.escLee = rotulo('', esc, [2.6, 2.6, 0], 'grande');
    c.escNota = rotulo('', esc, [2.6, 1.6, 0]);
    c.v = 0;
    function pintaEsc() {
      const [, , frase, fuerza] = c.niveles[c.v];
      c.ficha.position.y = 3.45 - c.v * 0.95;
      c.peldanos.forEach((p, k) => T.brillo(p, k === c.v));
      c.escLee.texto(frase); c.escNota.texto(fuerza);
    }

    // --- interruptor y lámpara: la condición trae el resultado ---
    const luz = nuevo('luz');
    T.caja({ t: [1.2, 1.4, 0.4], c: 'gris', en: [-3, 0.7, 0], dentro: luz });
    c.palanca = T.caja({ t: [0.22, 0.7, 0.22], c: 'c', en: [-3, 0.9, 0.25], dentro: luz, redondo: 0.4 });
    T.tubo([[-2.4, 0.15, 0], [0, 0.15, 0.6], [2.6, 0.15, 0]], { r: 0.05, c: 'gris', dentro: luz });
    T.cilindro({ r: 0.5, h: 0.15, c: 'gris', en: [3, 0.08, 0], dentro: luz });
    T.cilindro({ r: 0.07, h: 2, c: 'gris', en: [3, 1.1, 0], dentro: luz });
    c.foco = T.esfera({ r: 0.5, c: 'oro', en: [3, 2.4, 0], opac: 0.9, dentro: luz });
    c.condicion = rotulo('If you press the switch,', luz, [-3, 2.3, 0], 'grande');
    c.resultado = rotulo('the lamp will turn on.', luz, [3, 3.4, 0], 'grande');
    rotulo('condición', luz, [-3, -0.35, 1]); rotulo('resultado', luz, [3, -0.35, 1]);
    c.on = false;
    T.toca(c.palanca, () => { c.on = !c.on; T.anima(c.palanca, { rot: [c.on ? -0.6 : 0, 0, 0] }, 260); pintaLuz(); T.dice(c.on ? 'Pasó la condición: llega el resultado.' : 'Sin condición, no hay resultado.'); });
    function pintaLuz() { T.brillo(c.foco, c.on, 'oro'); T.brillo(c.palanca, c.on, 'c'); }

    // --- medidor: qué tan seguro es algo ---
    const med = nuevo('med');
    c.zonas = [['won\'t', 'n'], ['might', 'b'], ['will', 'a']];
    c.zonas.forEach(([pal, col], k) => {
      const a = Math.PI * (0.83 - k * 0.33);
      const z = T.caja({ t: [1.3, 0.5, 0.3], c: col, en: [Math.cos(a) * 2.4, 0.6 + Math.sin(a) * 2.4, -0.5], rot: [0, 0, a - Math.PI / 2], dentro: med });
      T.etiqueta(pal, { obj: z, off: [0, 0.6, 0], cls: 'eje' });
    });
    c.aguja = T.grupo({ en: [0, 0.6, -0.3], dentro: med });
    T.caja({ t: [0.12, 2, 0.12], c: 'blanco', en: [0, 1, 0], dentro: c.aguja });
    T.esfera({ r: 0.2, c: 'gris', dentro: c.aguja });
    c.medLee = rotulo('It ___ rain: the sky is a little grey.', med, [0, 3.9, -0.5], 'grande');
    T.caja({ t: [5, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2], dentro: med });
    c.botonMed = T.esfera({ r: 0.3, c: 'd', en: [0, 0.35, 2], dentro: med });
    c.seguro = 2;
    function pintaMed() { c.aguja.rotation.z = (1 - c.seguro) * Math.PI * 0.33; c.medLee.texto(`It ${c.zonas[c.seguro][0]} rain: the sky is a little grey.`); }

    // --- fichas en cadena: el resultado de una es la condición de la siguiente ---
    const dom = nuevo('dom');
    c.frases = ['If I go to bed late, I will get up late.', 'If I get up late, I will miss the bus.', 'If I miss the bus, I will walk.', 'If I walk, I will arrive late.'];
    c.fichas = c.frases.map((f, k) => {
      const p = T.grupo({ en: [-3.6 + k * 2.4, 0, 0], dentro: dom });
      T.caja({ t: [0.35, 2.2, 1.5], c: ['a', 'b', 'c', 'd'][k], en: [0, 1.1, 0], dentro: p, redondo: 0.1 });
      T.etiqueta(f, { obj: p, off: [0, k % 2 ? 2.9 : 2.5, 0] });
      return p;
    });
    c.cayo = false;
    T.toca(c.fichas[0], () => {
      if (c.cayo) { c.cayo = false; pintaDom(); return; }
      c.cayo = true;
      c.fichas.reduce((pr, f, k) => pr.then(() => { if (k) T.dice(c.frases[k]); return T.anima(f, { rot: [0, 0, -1.15] }, 420); }), Promise.resolve());
    });
    function pintaDom() { c.fichas.forEach(f => { f.rotation.z = c.cayo ? -1.15 : 0; }); }

    // --- cinta de la fábrica: lo que le hacen al chocolate ---
    const fab = nuevo('fab');
    T.caja({ t: [10, 0.35, 1.6], c: 'gris', en: [0, 0.5, 0], dentro: fab, redondo: 0.3 });
    c.estaciones = [
      ['oven', 'The beans are roasted.'], ['mill', 'The beans are ground.'], ['mixer', 'Milk and sugar are added.'],
      ['mould', 'The paste is poured into moulds.'], ['box', 'The bars are wrapped.'],
    ];
    c.estaciones.forEach(([nom], k) => {
      const x = -4 + k * 2, arco = T.grupo({ en: [x, 0.7, 0], dentro: fab });
      [-0.85, 0.85].forEach(z => T.caja({ t: [0.18, 1.5, 0.18], c: 'a3', en: [0, 0.75, z], dentro: arco }));
      T.caja({ t: [0.3, 0.2, 1.9], c: 'a3', en: [0, 1.5, 0], dentro: arco });
      T.etiqueta(nom, { obj: arco, off: [0, 1.95, 0], cls: 'eje' });
    });
    c.prod = T.grupo({ en: [-4, 0.7, 0], dentro: fab });
    c.formas = [
      T.grupo({ dentro: c.prod }),
      T.cilindro({ r: 0.5, h: 0.2, c: 'n1', en: [0, 0.1, 0], dentro: c.prod }),
      T.cilindro({ r: 0.55, h: 0.3, c: 'n1', en: [0, 0.15, 0], dentro: c.prod }),
      T.caja({ t: [0.9, 0.25, 0.5], c: 'n1', en: [0, 0.13, 0], dentro: c.prod }),
      T.caja({ t: [1, 0.35, 0.6], c: 'd', en: [0, 0.18, 0], dentro: c.prod }),
    ];
    [[-0.2, 0, 0.1], [0.15, 0, -0.1], [0.05, 0, 0.25], [0.2, 0, 0.15]].forEach(p => T.esfera({ r: 0.14, c: 'n1', en: [p[0], 0.14, p[2]], dentro: c.formas[0] }));
    c.fabLee = rotulo('', fab, [0, 3.2, 0], 'grande');
    T.caja({ t: [8.4, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2.2], dentro: fab });
    c.botonFab = T.esfera({ r: 0.3, c: 'd', en: [-4, 0.35, 2.2], dentro: fab });
    c.est = 0;
    function pintaFab() { c.prod.position.x = -4 + c.est * 2; c.formas.forEach((f, k) => T.ver(f, k === c.est)); c.fabLee.texto(c.estaciones[c.est][1]); }

    // --- tarjetas: lo que recibe la acción pasa al frente ---
    const fre = nuevo('fre');
    c.cocinero = persona([-3, 0.2, -1.4], 'a', fre);
    c.pan = T.cilindro({ r: 0.5, r2: 0.6, h: 0.5, c: 'oro', en: [3, 0.45, -1.4], dentro: fre });
    c.tarjetas = ['a', 'c', 'b'].map((col, k) => T.caja({ t: [2.4, 0.9, 0.25], c: col, en: [-3 + k * 3, 1, 1], dentro: fre, redondo: 0.2 }));
    c.tarjEtq = c.tarjetas.map(t => T.etiqueta('', { obj: t, off: [0, 0, 0.2], cls: 'grande' }));
    c.freLee = rotulo('', fre, [0, 3.4, 0], 'grande');
    c.pasiva = false;
    T.toca(c.tarjetas[2], () => { c.pasiva = !c.pasiva; pintaFre(true); T.dice(c.pasiva ? 'Al frente, lo que recibe la acción.' : 'Al frente, quien hace la acción.'); });
    function pintaFre(suave) {
      const orden = c.pasiva ? [3, 0, -3] : [-3, 0, 3];
      c.tarjetas.forEach((t, k) => T.anima(t, { en: [orden[k], 1, 1] }, suave ? 600 : 0, { resorte: true }));
      c.tarjEtq[0].texto(c.pasiva ? 'by the cook' : 'The cook');
      c.tarjEtq[1].texto(c.pasiva ? 'is baked' : 'bakes');
      c.tarjEtq[2].texto(c.pasiva ? 'The bread' : 'the bread');
      c.freLee.texto(c.pasiva ? 'The bread is baked by the cook.' : 'The cook bakes the bread.');
    }

    // --- línea del tiempo: was, is, will be ---
    const tie = nuevo('tie');
    T.caja({ t: [8, 0.1, 0.25], c: 'gris', en: [0, 0.1, 1.6], dentro: tie });
    ['yesterday', 'now', 'tomorrow'].forEach((p, k) => T.etiqueta(p, { obj: T.caja({ t: [0.12, 0.5, 0.12], c: 'gris', en: [-3 + k * 3, 0.3, 1.6], dentro: tie }), off: [0, -0.6, 0.4], cls: 'eje' }));
    c.marca = T.cono({ r: 0.3, h: 0.6, c: 'd', en: [0, 0.6, 1.6], rot: [Math.PI, 0, 0], dentro: tie });
    c.ventanas = [-2, 0, 2].map(x => T.caja({ t: [1.4, 1.6, 0.15], c: 'b1', en: [x, 1.2, -1], dentro: tie, opac: 0.85 }));
    T.caja({ t: [6, 0.08, 0.3], c: 'gris', en: [0, 0.05, 2.6], dentro: tie });
    c.botonTie = T.esfera({ r: 0.28, c: 'c', en: [0, 0.32, 2.6], dentro: tie });
    c.tieLee = rotulo('', tie, [0, 3.2, -1], 'grande');
    c.t = 1; c.cosas = 1;
    function pintaTie() {
      c.marca.position.x = -3 + c.t * 3;
      c.ventanas.forEach((v, k) => T.ver(v, k < c.cosas));
      const uno = c.cosas === 1, be = [uno ? 'was' : 'were', uno ? 'is' : 'are', 'will be'][c.t];
      c.tieLee.texto(`${uno ? 'The window' : 'The windows'} ${be} cleaned.`);
    }

    c.pinta = () => { pintaBal(); pintaGen(); pintaEsc(); pintaLuz(); pintaMed(); pintaDom(); pintaFab(); pintaFre(); pintaTie(); };
    c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
    c.pinta();
    return c;
  },
  actos: {
    'icf-en-modales-1': {
      6: {
        invita: 'Una regla y un consejo no pesan lo mismo. Toca cada pesa para colgarla en la balanza y mira hacia dónde se inclina.',
        pon(T, c) { c.muestra('bal'); c.colgada = [false, false]; c.pinta(); T.camara([0, 6.5, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.colgada[0] && c.colgada[1], bien: 'La regla pesa más: se tiene que cumplir. El consejo pesa menos: se puede seguir o no.', resuelve(c) { c.colgada = [true, true]; c.pinta(); } },
      },
      8: {
        invita: 'Arrastra la bolita de abajo para cambiar cuántas personas hay y lee la oración de arriba. Busca cuándo «have» cambia de forma.',
        pon(T, c) {
          c.muestra('gen'); c.n = 3; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700);
          T.arrastra(c.cuenta, { eje: 'x', de: 1, a: 4, paso: 1, valor: 3, nombre: 'Personas', texto: v => `${v}`, mapa: v => -3 + v * 1.2, al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 1, bien: 'Con una sola persona (he, she, it) se dice has to; con varias, have to. El verbo que sigue no cambia: study.', resuelve(c) { c.n = 1; c.pinta(); } },
      },
      15: {
        invita: 'Esta torre mide cuánto obliga una oración. Mueve la ficha de peldaño en peldaño, lee cada letrero y déjala donde ya no hay nada que escoger.',
        pon(T, c) {
          c.muestra('esc'); c.v = 0; c.pinta(); T.camara([0.5, 5.5, 9], [0, 1.9, 0], 700);
          T.arrastra(c.ficha, { eje: 'y', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Peldaño', texto: v => c.niveles[v][0], mapa: v => 3.45 - v * 0.95, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === 3, bien: 'Abajo, have to: es obligatorio. Arriba, mustn\'t prohíbe; en medio, don\'t have to deja escoger y should aconseja.', resuelve(c) { c.v = 3; c.pinta(); } },
      },
    },
    'icf-en-modales-2': {
      8: {
        invita: 'Aquí hay una oración partida en dos. Toca el interruptor de la izquierda y mira qué mitad se cumple al otro lado.',
        pon(T, c) { c.muestra('luz'); c.on = false; c.pinta(); T.camara([0, 6, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.on, bien: 'La mitad con if es la condición, lo que pasa primero; la mitad con will es el resultado que esa condición trae.', resuelve(c) { c.on = true; c.pinta(); } },
      },
      12: {
        invita: 'Lee la pista del cartel. Arrastra la bolita para mover la aguja hasta la palabra que dice qué tan seguro es que llueva.',
        pon(T, c) {
          c.muestra('med'); c.seguro = 2; c.pinta(); T.camara([0, 5.5, 9], [0, 1.8, 0], 700);
          T.arrastra(c.botonMed, { eje: 'x', de: 0, a: 2, paso: 1, valor: 2, nombre: 'Seguridad', texto: v => c.zonas[v][0], mapa: v => -2 + v * 2, al: v => { c.seguro = v; c.pinta(); } });
        },
        meta: { cumple: c => c.seguro === 1, bien: 'Un cielo un poco gris no lo asegura: might, quizá. Will es seguro que sí y won\'t, seguro que no.', resuelve(c) { c.seguro = 1; c.pinta(); } },
      },
      23: {
        invita: 'Cada ficha es una oración con if. Toca la primera y mira cómo cada una tumba a la siguiente. ¿Qué tienen en común dos fichas vecinas?',
        pon(T, c) { c.muestra('dom'); c.cayo = false; c.pinta(); T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.cayo, bien: 'El resultado de una oración es la condición de la siguiente: get up late, miss the bus, walk. Así se arma una cadena.', resuelve(c) { c.cayo = true; c.pinta(); } },
      },
    },
    'icf-en-modales-3': {
      3: {
        invita: 'Esta es la cinta de la fábrica. Arrastra el chocolate de estación en estación hasta la caja final y lee lo que le hacen en cada una.',
        pon(T, c) {
          c.muestra('fab'); c.est = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.2, 0], 700);
          T.arrastra(c.botonFab, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Estación', texto: v => c.estaciones[v][0], mapa: v => -4 + v * 2, al: v => { c.est = v; c.pinta(); } });
        },
        meta: { cumple: c => c.est === 4, bien: 'En cada estación le hacen algo al chocolate: is roasted, is ground, is poured, is wrapped. El chocolate no hace nada: recibe la acción.', resuelve(c) { c.est = 4; c.pinta(); } },
      },
      12: {
        invita: 'Arriba dice quién hace la acción. Toca la tarjeta «the bread» y mira qué le pasa al resto de la oración cuando ella pasa al frente.',
        pon(T, c) { c.muestra('fre'); c.pasiva = false; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.pasiva, bien: 'Al frente quedó lo que recibe la acción: The bread is baked by the cook. El verbo pasó a is + participio y quien actúa va con by.', resuelve(c) { c.pasiva = true; c.pinta(); } },
      },
      28: {
        invita: 'Mueve la marca por la línea del tiempo y cambia cuántas ventanas hay. Busca la oración de varias ventanas que se limpiaron ayer.',
        pon(T, c) {
          c.muestra('tie'); c.t = 1; c.cosas = 1; c.pinta(); T.camara([0, 6, 9], [0, 1, 0], 700);
          T.arrastra(c.marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Cuándo', texto: v => ['yesterday', 'now', 'tomorrow'][v], mapa: v => -3 + v * 3, al: v => { c.t = v; c.pinta(); } });
          T.arrastra(c.botonTie, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Ventanas', texto: v => `${v}`, mapa: v => -3 + v * 1.5, al: v => { c.cosas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t === 0 && c.cosas >= 2, bien: 'Ayer y varias: were cleaned. Una sola, was; hoy, is o are; mañana, will be, con una o con varias. El participio no cambia.', resuelve(c) { c.t = 0; c.cosas = 2; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-palabras.js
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
;
//#archivo js/tres-icf-en-verbos.js
// Maqueta 3D del mundo «Los verbos» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes: una tarima
// donde se sube gente (la -s de he y she, was o were), una máquina de verbos que les pega -ing, -ed o los cambia del todo, un
// calendario de la semana (always, usually, sometimes, never) y una línea del tiempo con tres paradas (in the past, usually,
// right now) sobre una cocina. Fichas que se tocan y oraciones que se rehacen solas.
TRES.escenas['icf-en-verbos'] = {
  titulo: 'Verbos en 3D: sube gente a la tarima, pasa verbos por la máquina, marca la semana y recorre la línea del tiempo',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { arriba: [], verbo: 'study', tiempo: 'presente', aux: '', dias: {}, ahora: false, hechos: {}, punto: 0, puestas: 0, neg: false };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (g, en, col) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.1, c: col, en: [0, 0.55, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.4, 0], dentro: p });
      return p;
    };

    // --- la tarima ---
    const tar = c.tar = T.grupo(); mesa(tar);
    T.cilindro({ r: 1.9, h: 0.3, c: 'a3', en: [0, 0.15, 0.6], dentro: tar });
    T.caja({ t: [8.6, 0.25, 0.9], c: 'gris', en: [0, 0.12, -2.1], dentro: tar });
    c.gentes = [['yo', 'd', -3], ['tú', 'b', -1], ['Laura', 'c', 1], ['Diego', 'a', 3]].map(([n, col, x]) => {
      const g = persona(tar, [x, 0.25, -2.1], col);
      T.etiqueta(n, { obj: g, off: [0, 2.05, 0] }); g.userData.n = n; g.userData.x = x; return g;
    });
    c.tarEtq = T.etiqueta('', { obj: tar, off: [0, 3.4, 0.6], cls: 'grande' });
    c.pron = () => {
      const s = c.arriba;
      if (!s.length) return '';
      if (s.includes('yo')) return s.length === 1 ? 'I' : 'we';
      if (s.includes('tú')) return 'you';   // tú, o tú con otros (ustedes)
      if (s.length > 1) return 'they';
      return s[0] === 'Diego' ? 'he' : 'she';
    };
    c.tarima = () => c.gentes.forEach(g => T.toca(g, () => {
      const n = g.userData.n, i = c.arriba.indexOf(n);
      if (i >= 0) c.arriba.splice(i, 1); else c.arriba.push(n);
      c.gentes.forEach(o => { const j = c.arriba.indexOf(o.userData.n); T.anima(o, { en: j >= 0 ? [(j - (c.arriba.length - 1) / 2) * 1.1, 0.3, 0.6] : [o.userData.x, 0.25, -2.1] }, 500, { resorte: true }); });
      c.pinta();
    }));
    c.bajaTodos = () => { c.arriba = []; c.gentes.forEach(o => o.position.set(o.userData.x, 0.25, -2.1)); };

    // --- la máquina de verbos ---
    const maq = c.maq = T.grupo(); mesa(maq);
    T.caja({ t: [2.4, 2, 1.8], c: 'a3', en: [0, 1, -0.6], dentro: maq, redondo: 0.1 });
    T.caja({ t: [0.9, 0.7, 0.1], c: 'b', en: [-1.2, 0.9, -0.6], rot: [0, Math.PI / 2, 0], brillo: 'b', dentro: maq });
    T.caja({ t: [0.9, 0.7, 0.1], c: 'd', en: [1.2, 0.9, -0.6], rot: [0, Math.PI / 2, 0], brillo: 'd', dentro: maq });
    c.engranes = [-0.5, 0.5].map(x => T.toro({ r: 0.35, grosor: 0.1, c: 'oro', en: [x, 2.2, -0.6], dentro: maq }));
    c.maqRot = T.etiqueta('', { obj: maq, off: [0, 2.9, -0.6], cls: 'grande' });
    c.maqEtq = T.etiqueta('', { obj: maq, off: [0, 3.6, -0.6] });

    // --- el calendario de la semana ---
    const cal = c.cal = T.grupo(); mesa(cal);
    c.diasP = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, k) => {
      const b = T.caja({ t: [1.1, 0.2, 1.3], c: 'blanco', en: [-3.6 + k * 1.2, 0.1, 0], redondo: 0.2, dentro: cal });
      T.etiqueta(d, { obj: b, off: [0, 0.3, 0.75], cls: 'num' });
      b.userData.fruta = T.esfera({ r: 0.26, c: 'd', en: [0, 0.38, 0], dentro: b });
      b.userData.d = d; return b;
    });
    c.calEtq = T.etiqueta('', { obj: cal, off: [0, 2.4, 0], cls: 'grande' });

    // --- la línea del tiempo con su cocina ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [8.4, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.8], dentro: lin });
    [['in the past', -3.6], ['usually', 0], ['right now', 3.6]].forEach(([n, x]) => { T.cilindro({ r: 0.12, h: 0.4, c: 'gris', en: [x, 0.3, 1.8], dentro: lin }); T.etiqueta(n, { obj: lin, off: [x, 0.2, 2.5], cls: 'eje' }); });
    c.cocinera = persona(lin, [-0.8, 0, -1], 'c');
    T.caja({ t: [1.4, 0.9, 1], c: 'blanco', en: [0.8, 0.45, -1], dentro: lin });   // estufa
    c.olla = T.cilindro({ r: 0.35, h: 0.4, c: 'gris', en: [0.8, 1.1, -1], dentro: lin });
    c.vapor = T.particulas(10, { r: 0.06, c: 'blanco', dentro: lin, mueve: (p, t, k) => { const y = (t * 0.7 + k * 0.13) % 1.3; p.set(0.8 + Math.sin(t * 2 + k) * 0.15, c.ahora ? 1.4 + y : -9, -1); } });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.2, 0], cls: 'grande' });

    function pinta() {
      // tarima
      const p = c.pron();
      if (c.tiempo === 'presente') {
        const v = c.verbo, tres = p === 'he' || p === 'she';
        const s = tres ? (v === 'study' ? 'studies' : v + 's') : v;
        c.tarEtq.texto(p ? `${p[0].toUpperCase() + p.slice(1)} ${s} English.` : 'Sube a alguien a la tarima');
      } else {
        const f = p === 'I' || p === 'he' || p === 'she' ? 'was' : 'were';
        c.tarEtq.texto(p ? `${p[0].toUpperCase() + p.slice(1)} ${f} at the farm yesterday.` : 'Sube a alguien a la tarima');
      }
      // calendario
      const n = c.diasP.filter(b => c.dias[b.userData.d]).length;
      c.diasP.forEach(b => T.ver(b.userData.fruta, !!c.dias[b.userData.d]));
      c.frec = n === 7 ? 'always' : n >= 5 ? 'usually' : n >= 1 ? 'sometimes' : 'never';
      c.calEtq.texto(`Lina ${c.frec} eats fruit. · ${n} de 7`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['tar', 'maq', 'cal', 'lin'].forEach(n => T.ver(c[n], n === cual));
    // la máquina: cada ficha que se toca entra por la izquierda y sale cambiada por la derecha
    c.maquina = (lista, regla) => {
      c.hechos = {};
      lista.forEach(([v, sale, dice], k) => {
        const casa = [-4.2 + (k % 2) * 1.4, 0.35, 1.4 + Math.floor(k / 2) * 0.9];
        const b = T.caja({ t: [1.2, 0.4, 0.6], c: 'b', en: casa, redondo: 0.3, etq: v, etqOff: [0, 0.45, 0] });
        T.toca(b, () => {
          if (c.hechos[v]) return;
          c.hechos[v] = true;
          c.engranes.forEach((g, j) => T.anima(g, { rot: [0, 0, g.rotation.z + (j ? -1 : 1) * Math.PI * 2] }, 900));
          T.anima(b, { en: [-1.6, 0.9, -0.6] }, 500).then(() => {
            b.userData.etq.texto(sale); T.color(b, 'd');
            return T.anima(b, { en: [2.4 + (k % 2) * 1.4, 0.35, 0.6 + Math.floor(k / 2) * 0.9] }, 700, { resorte: true });
          });
          c.maqRot.texto(`${v} → ${sale}`); c.maqEtq.texto(dice);
        });
      });
      c.maqRot.texto(regla); c.maqEtq.texto('');
    };
    pinta();
    return c;
  },
  actos: {
    'icf-en-verbos-1': {
      13: {
        invita: 'Toca a las personas para subirlas a la tarima o bajarlas, y lee la oración. Fíjate en el verbo «study»: ¿con quién le aparece algo al final?',
        pon(T, c) { c.muestra('tar'); c.tiempo = 'presente'; c.verbo = 'study'; c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => ['he', 'she'].includes(c.pron()), bien: 'Con una sola persona que no eres tú ni yo, he o she, el verbo cambia: she studies. La «y» tras consonante se vuelve «ies».', resuelve(c) { c.arriba = ['Laura']; c.pinta(); } },
      },
      21: {
        invita: 'La oración dice «She dances.». Para preguntar, toca una de las fichas Do o Does y mira qué le pasa al verbo. Arma la pregunta correcta.',
        pon(T, c) {
          c.muestra('tar'); c.bajaTodos(); c.aux = ''; c.tarEtq.texto(''); T.camara([0, 6, 8.5], [0, 1, 0.8], 700);
          const fr = T.etiqueta('She dances.', { en: [0, 2.6, 0.6], cls: 'grande' });
          [['Do', 'c', -1.6], ['Does', 'a', 1.6]].forEach(([w, col, x]) => {
            const b = T.caja({ t: [1.4, 0.45, 0.7], c: col, en: [x, 0.6, 1.9], redondo: 0.3, etq: w, etqOff: [0, 0.5, 0] });
            T.toca(b, () => {
              c.aux = w;
              fr.texto(w === 'Does' ? 'Does she dance?' : 'Do she dance?');
              T.dice(w === 'Does' ? 'Does ya lleva la marca de una sola persona: el verbo se queda sin -s.' : '«Do» es para I, you, we y they; ella es una sola persona.');
            });
          });
        },
        meta: { cumple: c => c.aux === 'Does', bien: 'Con he, she o it la pregunta empieza con «Does», y el verbo ya no lleva -s: Does she dance? Yes, she does.', resuelve(c) { c.aux = 'Does'; } },
      },
      32: {
        invita: 'Lina come fruta algunos días. Toca los días de la semana para marcarlos o desmarcarlos y lee la palabra de frecuencia. Haz que diga «usually».',
        pon(T, c) {
          c.muestra('cal'); c.dias = { Mon: true, Wed: true }; c.pinta(); T.camara([0, 6, 6.5], [0, 0.4, 0], 700);
          c.diasP.forEach(b => T.toca(b, () => { c.dias[b.userData.d] = !c.dias[b.userData.d]; c.pinta(); }));
        },
        meta: { cumple: c => c.frec === 'usually', bien: 'Cinco o seis días de siete es casi siempre: usually. Los siete, always; unos pocos, sometimes; ninguno, never.', resuelve(c) { c.dias = { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true }; c.pinta(); } },
      },
    },
    'icf-en-verbos-2': {
      7: {
        invita: 'La cocinera cocina todos los días. Toca el reloj para pasar de «every day» a «right now» y mira cómo cambia la oración.',
        pon(T, c) {
          c.muestra('lin'); c.ahora = false; c.linEtq.texto('She cooks every day.'); T.camara([0, 4.5, 7], [0, 1.2, -0.6], 700);
          const reloj = T.cilindro({ r: 0.5, h: 0.15, c: 'blanco', en: [2.8, 1.6, -1], rot: [Math.PI / 2, 0, 0], etq: 'every day', etqOff: [0, 0.8, 0] });
          T.toca(reloj, () => {
            c.ahora = !c.ahora;
            reloj.userData.etq.texto(c.ahora ? 'right now' : 'every day');
            c.linEtq.texto(c.ahora ? 'She is cooking right now.' : 'She cooks every day.');
          });
        },
        meta: { cumple: c => c.ahora, bien: 'Lo que pasa en este momento se dice con am, is o are y el verbo con -ing: she is cooking. La costumbre va sin -ing: she cooks.', resuelve(c) { c.ahora = true; } },
      },
      14: {
        invita: 'Toca cada verbo para pasarlo por la máquina del -ing y mira cómo sale. Fíjate en lo que le pasa a cada final.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['read', 'reading', 'Lo normal: se suma -ing.'], ['open', 'opening', 'Se suma -ing y ya.'], ['run', 'running', 'Vocal y consonante al final: se dobla la n.'], ['drive', 'driving', 'Termina en e: la e se va.']], 'verbo + -ing');
        },
        meta: { cumple: c => ['read', 'open', 'run', 'drive'].every(v => c.hechos[v]), bien: 'Casi siempre se suma -ing: reading. Run dobla la n, running, y drive pierde la e, driving.', resuelve(c) { c.hechos = { read: true, open: true, run: true, drive: true }; } },
      },
      24: {
        invita: 'Cada tarjeta dice algo de la cocinera. Lleva el punto por la línea del tiempo hasta donde va cada oración: in the past, usually o right now.',
        pon(T, c) {
          c.muestra('lin'); c.ahora = false; c.puestas = 0; T.camara([0, 5, 8], [0, 1, 0.6], 700);
          const tarj = [['She is cooking at the moment.', 2], ['She cooked rice yesterday.', 0], ['She cooks every afternoon.', 1]];
          c.linEtq.texto(tarj[0][0]);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.8] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Momento', texto: v => ['in the past', 'usually', 'right now'][v], mapa: v => -3.6 + v * 3.6, al: v => {
            c.ahora = v === 2;
            if (c.puestas >= tarj.length || v !== tarj[c.puestas][1]) return;
            c.puestas++;
            T.dice(['', 'Is + -ing: ahora mismo.', 'Cooked, con -ed: ya pasó.', 'Cooks y every afternoon: costumbre.'][c.puestas]);
            c.linEtq.texto(c.puestas < tarj.length ? tarj[c.puestas][0] : 'past · usually · right now');
          } });
        },
        meta: { cumple: c => c.puestas >= 3, bien: 'La forma del verbo te ubica: cooked es pasado, cooks es costumbre e is cooking es ahora mismo.', resuelve(c) { c.puestas = 3; } },
      },
    },
    'icf-en-verbos-3': {
      5: {
        invita: 'Ahora hablamos de ayer. Sube y baja gente de la tarima y mira qué palabra aparece: was o were. ¿Cuándo sale «were»?',
        pon(T, c) { c.muestra('tar'); c.tiempo = 'pasado'; c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => ['you', 'we', 'they'].includes(c.pron()), bien: 'Was va con I, he, she e it; were con you, we y they. Es el pasado de am, is y are.', resuelve(c) { c.arriba = ['Laura', 'Diego']; c.pinta(); } },
      },
      14: {
        invita: 'Ahora la máquina pega -ed. Toca cada verbo para pasarlo y mira cómo cambia la escritura según el final de cada uno.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['help', 'helped', 'Lo normal: se suma -ed.'], ['live', 'lived', 'Termina en e: solo una d.'], ['try', 'tried', 'Consonante y y: queda -ied.'], ['stop', 'stopped', 'Consonante, vocal, consonante: se dobla la p.']], 'verbo + -ed');
        },
        meta: { cumple: c => ['help', 'live', 'try', 'stop'].every(v => c.hechos[v]), bien: 'Helped, lived, tried, stopped: el -ed se acomoda al final del verbo, y vale igual para todas las personas.', resuelve(c) { c.hechos = { help: true, live: true, try: true, stop: true }; } },
      },
      18: {
        invita: 'Estos verbos se resisten a la máquina del -ed. Toca cada uno y mira qué sale por el otro lado.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['go', 'went', '«Goed» no existe: go pasa a went.'], ['eat', 'ate', 'Eat pasa a ate.'], ['buy', 'bought', 'Buy pasa a bought.'], ['see', 'saw', 'See pasa a saw.']], 'verbo + ¿-ed?');
        },
        meta: { cumple: c => ['go', 'eat', 'buy', 'see'].every(v => c.hechos[v]), bien: 'Los irregulares tienen pasado propio, sin -ed: went, ate, bought, saw. Hay que aprenderlos de a uno.', resuelve(c) { c.hechos = { go: true, eat: true, buy: true, see: true }; } },
      },
      26: {
        invita: 'La oración dice «He called.». Toca la ficha «didn\'t» para negarla, y otra vez para quitarla. Mira qué le pasa al verbo.',
        pon(T, c) {
          c.muestra('tar'); c.bajaTodos(); c.neg = false; c.tarEtq.texto(''); T.camara([0, 6, 8.5], [0, 1, 0.8], 700);
          const fr = T.etiqueta('He called.', { en: [0, 2.6, 0.6], cls: 'grande' });
          const b = T.caja({ t: [1.6, 0.45, 0.7], c: 'bad', en: [0, 0.6, 1.9], redondo: 0.3, etq: "didn't", etqOff: [0, 0.5, 0] });
          T.toca(b, () => { c.neg = !c.neg; fr.texto(c.neg ? "He didn't call." : 'He called.'); T.dice(c.neg ? 'Didn\'t ya dice que es pasado: el verbo vuelve a su forma normal.' : 'Sin did, el pasado va en el verbo: called.'); });
        },
        meta: { cumple: c => c.neg, bien: 'En pasado se niega con didn\'t, y el verbo va en su forma normal: he didn\'t call, nunca «didn\'t called».', resuelve(c) { c.neg = true; } },
      },
    },
  },
};
;
//#archivo js/tres-icf-en-vocabulario.js
// Maqueta 3D del mundo «Vocabulario en contexto» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Fichas de palabras
// que se llevan, se encajan y se pegan sobre escenas pequeñas que muestran el sentido: un vaso y una ventana (glass), un
// muchacho bajo la lluvia (la palabra que encaja), una lupa que busca llaves (look for, look after), una fábrica de palabras
// (-ful, -ly), una persona frente a una película (bored, boring) y dos ideas unidas por un puente (however, therefore…).
TRES.escenas['icf-en-vocabulario'] = {
  titulo: 'Palabras en contexto en 3D: lleva, encaja y pega fichas de palabras y mira cómo cambia el sentido',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { vistos: {}, hueco: '', part: '', partes: {}, fam: 0, fin: ['ing', 'ed'], con: 0 };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (g, en, col) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.1, c: col, en: [0, 0.55, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.4, 0], dentro: p });
      return p;
    };

    // --- glass: un vaso de leche y una ventana ---
    const vaso = c.vaso = T.grupo(); mesa(vaso);
    T.caja({ t: [2.2, 0.1, 1.4], c: 'gris', en: [-3, 1, -0.6], dentro: vaso });
    T.cilindro({ r: 0.08, h: 1, c: 'gris', en: [-3, 0.5, -0.6], dentro: vaso });
    T.cilindro({ r: 0.32, r2: 0.26, h: 0.8, c: 'b1', en: [-3, 1.45, -0.6], opac: 0.45, dentro: vaso });
    T.cilindro({ r: 0.27, r2: 0.24, h: 0.55, c: 'blanco', en: [-3, 1.35, -0.6], dentro: vaso });
    T.etiqueta('milk', { obj: vaso, off: [-3, 2.3, -0.6], cls: 'num' });
    const marco = T.grupo({ en: [3, 2, -1.8], dentro: vaso });
    T.caja({ t: [2.4, 2, 0.12], c: 'gris', dentro: marco });
    T.caja({ t: [2.1, 1.7, 0.06], c: 'b1', en: [0, 0, 0.06], opac: 0.5, dentro: marco });
    T.etiqueta('window', { obj: marco, off: [0, 1.35, 0], cls: 'num' });
    c.glass = T.caja({ t: [1.5, 0.45, 0.7], c: 'a', en: [0, 0.4, 1.6], redondo: 0.3, dentro: vaso });
    T.etiqueta('glass', { obj: c.glass, off: [0, 0.5, 0] });
    c.glassEtq = T.etiqueta('', { obj: vaso, off: [0, 3.6, 0], cls: 'grande' });

    // --- la lluvia: un muchacho y la oración con un hueco ---
    const lluvia = c.lluvia = T.grupo(); mesa(lluvia);
    c.mucho = persona(lluvia, [-2.2, 0, -0.6], 'a');
    T.esfera({ r: 0.6, c: 'gris', esc: [1.6, 0.7, 1], en: [-2.2, 3.6, -0.6], dentro: lluvia });
    T.particulas(20, { r: 0.04, c: 'b', dentro: lluvia, mueve: (p, t, k) => p.set(-3 + (k % 5) * 0.4, 3.3 - ((t * 1.8 + k * 0.29) % 3.2), -1 + Math.floor(k / 5) * 0.25) });
    c.paraguas = T.grupo({ en: [-2.2, 2.3, -0.6], dentro: lluvia });
    T.cono({ r: 0.9, h: 0.4, c: 'c', dentro: c.paraguas }); T.cilindro({ r: 0.03, h: 0.8, c: 'gris', en: [0, -0.4, 0], dentro: c.paraguas });
    c.gafas = T.caja({ t: [0.5, 0.1, 0.06], c: 'n', en: [-2.2, 1.45, -0.28], dentro: lluvia });
    c.oracion = T.etiqueta('', { obj: lluvia, off: [0.6, 3.4, 0], cls: 'grande' });

    // --- look + partícula: un muchacho, unas llaves escondidas, una lupa y una matica ---
    const look = c.look = T.grupo(); mesa(look);
    persona(look, [-3, 0, 0], 'c');
    c.lupa = T.grupo({ en: [-2, 1.4, 0.4], dentro: look });
    T.toro({ r: 0.3, grosor: 0.05, c: 'gris', dentro: c.lupa }); T.cilindro({ r: 0.04, h: 0.5, c: 'gris', en: [0.2, -0.4, 0], rot: [0, 0, 0.5], dentro: c.lupa });
    c.llaves = T.toro({ r: 0.16, grosor: 0.04, c: 'oro', en: [1.8, 0.1, 1], rot: [Math.PI / 2, 0, 0], dentro: look });
    c.mata = T.grupo({ en: [2.8, 0, -1.2], dentro: look });
    T.cilindro({ r: 0.35, r2: 0.25, h: 0.5, c: 'n1', en: [0, 0.25, 0], dentro: c.mata });
    T.esfera({ r: 0.45, c: 'd', en: [0, 0.85, 0], dentro: c.mata });
    c.verbo = T.caja({ t: [1.2, 0.45, 0.7], c: 'a', en: [-0.6, 0.4, 2], redondo: 0.3, dentro: look });
    T.etiqueta('look', { obj: c.verbo, off: [0, 0.5, 0] });
    c.lookEtq = T.etiqueta('', { obj: look, off: [0, 3.4, 0], cls: 'grande' });

    // --- fábrica de palabras: beauty → beautiful → beautifully ---
    const fab = c.fab = T.grupo(); mesa(fab);
    T.caja({ t: [6, 0.2, 1.2], c: 'gris', en: [0, 0.1, 0], dentro: fab });   // la banda
    c.raiz = T.caja({ t: [1.8, 0.5, 0.8], c: 'a', en: [-1.6, 0.45, 0], redondo: 0.3, dentro: fab });
    c.raizEtq = T.etiqueta('', { obj: c.raiz, off: [0, 0.55, 0] });
    c.sufijos = ['-ful', '-ly'].map((s, k) => { const b = T.caja({ t: [1, 0.45, 0.7], c: k ? 'd' : 'c', en: [1.6 + k * 1.5, 0.45, 1.8], redondo: 0.3, dentro: fab }); T.etiqueta(s, { obj: b, off: [0, 0.5, 0] }); return b; });
    c.famEtq = T.etiqueta('', { obj: fab, off: [0, 2.6, 0], cls: 'grande' });

    // --- bored o boring: una persona frente a una pantalla ---
    const cine = c.cine = T.grupo(); mesa(cine);
    c.espect = persona(cine, [-2.6, 0, 0.6], 'b');
    T.caja({ t: [3.4, 2, 0.15], c: 'n1', en: [2.2, 1.6, -1.6], dentro: cine });
    T.caja({ t: [3.1, 1.7, 0.05], c: 'gris', en: [2.2, 1.6, -1.5], brillo: 'gris', dentro: cine });
    c.tarj = [[-2.6, 0.3, 1.9, 'I am bor'], [2.2, 0.3, 0, 'The film is bor']].map(([x, y, z]) => T.caja({ t: [2.6, 0.45, 0.7], c: 'a', en: [x, y + 0.1, z], redondo: 0.3, dentro: cine }));
    c.tarjEtq = c.tarj.map(b => T.etiqueta('', { obj: b, off: [0, 0.5, 0] }));
    c.cineEtq = T.etiqueta('', { obj: cine, off: [0, 3.5, 0], cls: 'grande' });

    // --- dos ideas y un puente: el conector ---
    const pte = c.pte = T.grupo(); mesa(pte);
    c.islas = [-3, 3].map(x => T.cilindro({ r: 1.3, h: 0.5, c: x < 0 ? 'a3' : 'c3', en: [x, 0.25, 0], dentro: pte }));
    T.esfera({ r: 0.6, c: 'gris', esc: [1.5, 0.7, 1], en: [-3, 2.4, 0], dentro: pte });   // la lluvia de la primera idea
    T.particulas(12, { r: 0.04, c: 'b', dentro: pte, mueve: (p, t, k) => p.set(-3.6 + (k % 4) * 0.4, 2.1 - ((t * 1.6 + k * 0.4) % 1.6), -0.3 + Math.floor(k / 4) * 0.3) });
    T.caja({ t: [1.6, 0.05, 1], c: 'd', en: [3, 0.53, 0], dentro: pte });   // la cancha
    c.balon = T.esfera({ r: 0.15, c: 'blanco', en: [3, 0.7, 0], dentro: pte });
    c.puente = T.caja({ t: [3.4, 0.25, 1], c: 'gris', en: [0, 0.6, 0], redondo: 0.2, dentro: pte });
    c.flecha = T.cono({ r: 0.25, h: 0.6, c: 'oro', en: [0, 1.2, 0], rot: [0, 0, -Math.PI / 2], dentro: pte });
    c.conEtq = T.etiqueta('', { obj: c.puente, off: [0, 0.6, 0] });
    c.pteEtq = T.etiqueta('', { obj: pte, off: [0, 3.4, 0], cls: 'grande' });

    function pinta() {
      // lluvia
      T.ver(c.paraguas, c.hueco === 'umbrella'); T.ver(c.gafas, c.hueco === 'sunglasses');
      c.oracion.texto(`It was raining, so I took my ${c.hueco && c.hueco !== 'sing' ? c.hueco : '___'}.`);
      // fábrica
      const F = [['beauty', 'sustantivo: la cosa'], ['beautiful', 'adjetivo: cómo es'], ['beautifully', 'adverbio: cómo se hace']][c.fam];
      c.raizEtq.texto(F[0]); c.famEtq.texto(`${F[0]} · ${F[1]}`);
      c.sufijos.forEach((b, k) => T.ver(b, k >= c.fam));
      // cine
      c.tarjEtq[0].texto(`I am bor${c.fin[0]}`); c.tarjEtq[1].texto(`The film is bor${c.fin[1]}`);
      c.tarj.forEach((b, k) => T.color(b, (k === 0) === (c.fin[k] === 'ed') ? 'ok' : 'a'));
      // puente
      const C = [['___', 'gris'], ['However', 'bad'], ['Moreover', 'c'], ['Therefore', 'ok']][c.con];
      c.conEtq.texto(C[0]); T.color(c.puente, C[1]);
      c.flecha.rotation.z = c.con === 1 ? Math.PI / 2 : -Math.PI / 2;
      c.pteEtq.texto(`It rained all day. ${C[0]}, the game was cancelled.`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['vaso', 'lluvia', 'look', 'fab', 'cine', 'pte'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-vocabulario-1': {
      0: {
        invita: 'Lleva la ficha «glass» con el mando: junto a la leche y junto a la ventana. Mira qué quiere decir en cada lugar.',
        pon(T, c) {
          c.muestra('vaso'); c.vistos = {}; c.glass.position.x = 0; c.glassEtq.texto('glass = ?'); T.camara([0, 5.5, 8], [0, 1.2, 0], 700);
          const pg = T.esfera({ r: 0.2, c: 'a1', en: [0, 0.2, 2.6] });
          T.arrastra(pg, { eje: 'x', de: -1, a: 1, paso: 1, valor: 0, nombre: 'Ficha glass', texto: v => ['junto a la leche', 'en el medio', 'junto a la ventana'][v + 1], mapa: v => v * 2.6, al: v => {
            c.glass.position.x = v * 2.6;
            if (v === -1) { c.vistos.vaso = true; c.glassEtq.texto('A glass of milk: un vaso.'); }
            else if (v === 1) { c.vistos.vidrio = true; c.glassEtq.texto('The window is made of glass: vidrio.'); }
            else c.glassEtq.texto('glass = ?');
          } });
        },
        meta: { cumple: c => !!(c.vistos.vaso && c.vistos.vidrio), bien: 'La misma palabra, dos sentidos: con la leche es un vaso y en la ventana es vidrio. Las palabras de alrededor escogen el sentido.', resuelve(c) { c.vistos = { vaso: true, vidrio: true }; } },
      },
      2: {
        invita: 'Está lloviendo. Toca una de las tres fichas para meterla en el hueco y mira qué le pasa al muchacho. ¿Cuál encaja antes y después?',
        pon(T, c) {
          c.muestra('lluvia'); c.hueco = ''; c.pinta(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          [['umbrella', 'c', 0.4], ['sunglasses', 'b', 2.2], ['sing', 'd', 4]].forEach(([w, col, x]) => {
            const b = T.caja({ t: [1.6, 0.45, 0.7], c: col, en: [x, 0.4, 1.6], redondo: 0.3, etq: w, etqOff: [0, 0.5, 0] });
            T.toca(b, () => {
              c.hueco = w; c.pinta();
              if (w === 'sing') T.dice('«Sing» es cantar, un verbo: después de «my» va una cosa.');
              else if (w === 'sunglasses') T.dice('Gafas de sol bajo la lluvia: la gramática cabe, pero el sentido no.');
              else T.dice('Con lluvia, un paraguas: encaja en sentido y en gramática.');
            });
          });
        },
        meta: { cumple: c => c.hueco === 'umbrella', bien: 'Umbrella encaja: la pista «raining» está antes y después de «my» va una cosa. Sentido y gramática a la vez.', resuelve(c) { c.hueco = 'umbrella'; c.pinta(); } },
      },
      6: {
        invita: 'Pega al verbo «look» una de las partículas tocándola: after o for. Toca también «look» solo. Mira qué hace el muchacho con cada una.',
        pon(T, c) {
          c.muestra('look'); c.partes = {}; c.lookEtq.texto('look'); T.camara([0, 5.5, 8], [0, 1.2, 0.4], 700);
          c.lupa.position.set(-2, 1.4, 0.4);
          const sentido = { '': ['look: mirar', [-2, 1.4, 0.4]], after: ['look after: cuidar', [2.4, 1.2, -0.8]], for: ['look for: buscar', [1.8, 0.5, 1]] };
          const usa = p => { c.part = p; c.partes[p || 'solo'] = true; c.lookEtq.texto(sentido[p][0]); T.anima(c.lupa, { en: sentido[p][1] }, 900); T.brillo(c.mata, p === 'after', 'd'); T.brillo(c.llaves, p === 'for', 'oro'); };
          T.toca(c.verbo, () => usa(''));
          [['after', 0.9], ['for', 2.3]].forEach(([p, x]) => {
            const b = T.caja({ t: [1.1, 0.45, 0.7], c: 'c', en: [x, 0.4, 2], redondo: 0.3, etq: p, etqOff: [0, 0.5, 0] });
            T.toca(b, () => usa(p));
          });
        },
        meta: { cumple: c => !!(c.partes.solo && c.partes.after && c.partes.for), bien: 'La partícula manda: look es mirar, look after es cuidar y look for es buscar. No se traduce por partes.', resuelve(c) { c.partes = { solo: true, after: true, for: true }; } },
      },
    },
    'icf-en-vocabulario-2': {
      2: {
        invita: 'En la banda está la palabra «beauty». Toca los finales -ful y -ly para pegárselos uno a uno, y lee qué clase de palabra sale. Llega hasta la que dice cómo se hace algo.',
        pon(T, c) {
          c.muestra('fab'); c.fam = 0; c.pinta(); T.camara([0, 5, 7.5], [0, 0.8, 0.6], 700);
          c.sufijos.forEach((b, k) => T.toca(b, () => {
            if (k > c.fam) { T.dice('Primero el -ful: «beautily» no existe.'); return; }
            if (k < c.fam) return;
            c.fam = k + 1; T.anima(c.raiz, { esc: 1.15 }, 200).then?.(() => T.anima(c.raiz, { esc: 1 }, 400, { resorte: true })); c.pinta();
          }));
        },
        meta: { cumple: c => c.fam === 2, bien: 'El final dice la clase: beauty es la cosa, beautiful con -ful dice cómo es, y beautifully con -ly dice cómo se hace.', resuelve(c) { c.fam = 2; c.pinta(); } },
      },
      4: {
        invita: 'Toca cada tarjeta para cambiar su final entre -ed e -ing. Una habla de cómo se siente la persona y otra de cómo es la película. Deja las dos bien.',
        pon(T, c) {
          c.muestra('cine'); c.fin = ['ing', 'ed']; c.pinta(); c.cineEtq.texto('¿Quién siente y qué causa?'); T.camara([0, 5, 8], [0, 1.2, 0], 700);
          c.tarj.forEach((b, k) => T.toca(b, () => {
            c.fin[k] = c.fin[k] === 'ed' ? 'ing' : 'ed'; c.pinta();
            if (k === 0) c.cineEtq.texto(c.fin[0] === 'ed' ? 'I am bored: así me siento.' : 'I am boring: ¡yo soy el aburrido!');
            else c.cineEtq.texto(c.fin[1] === 'ing' ? 'The film is boring: la película aburre.' : 'The film is bored: ¿una película que se aburre?');
          }));
        },
        meta: { cumple: c => c.fin[0] === 'ed' && c.fin[1] === 'ing', bien: '-ed es lo que uno siente: I am bored. -ing es lo que causa ese sentimiento: the film is boring.', resuelve(c) { c.fin = ['ed', 'ing']; c.pinta(); } },
      },
      6: {
        invita: 'Llovió todo el día y el partido se canceló. Toca el puente para cambiar el conector entre las dos ideas. ¿Cuál une bien causa y resultado?',
        pon(T, c) {
          c.muestra('pte'); c.con = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 1, 0], 700);
          T.toca(c.puente, () => {
            c.con = c.con % 3 + 1; c.pinta();
            T.dice(['', 'However contrasta: aquí no hay sorpresa, era de esperarse.', 'Moreover suma algo del mismo lado; el partido no es otra cosa más.', 'Therefore da el resultado: llovió, por eso se canceló.'][c.con]);
          });
        },
        meta: { cumple: c => c.con === 3, bien: 'Therefore trae el resultado. However contrasta y moreover suma. Pregunta siempre: ¿se opone, se suma o resulta?', resuelve(c) { c.con = 3; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-lc-argumento.js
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
;
//#archivo js/tres-icf-lc-bases.js
// Maqueta 3D del mundo «Bases de la lectura» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios
// montajes sobre la misma mesa, uno por idea: la hoja con sus oraciones, el paraguas del tema, la casa de la idea principal,
// las fichas que se prueban en un hueco, el hilo de las palabras que apuntan, el puente de los conectores, la línea del
// tiempo y el mapa de un texto largo. Cada acto muestra solo uno (c.muestra).
(() => {
  // Ficha: una pieza con su texto encima.
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });

  TRES.escenas['icf-lc-bases'] = {
    titulo: 'Leer por partes en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- hoja: un texto con título, párrafo 1 (dos oraciones) y párrafo 2 (tres oraciones). Cada oración termina en su punto.
      const hoja = nuevo('hoja');
      T.caja({ t: [6.4, 0.08, 5], c: 'blanco', en: [0, 0.05, 0], dentro: hoja, redondo: 0.02 });
      T.caja({ t: [3, 0.22, 0.45], c: 'a', en: [0, 0.2, -1.95], dentro: hoja, etq: 'título', etqOff: [0, 0.4, 0] });
      const filas = [[-1.05, 4.6, 1], [-0.45, 3.4, 1], [0.55, 4.2, 2], [1.15, 4.8, 2], [1.75, 2.6, 2]];
      c.oraciones = filas.map(([z, w, p]) => {
        const g = T.grupo({ en: [-2.6 + w / 2, 0.16, z], dentro: hoja });
        const barra = T.caja({ t: [w, 0.14, 0.34], c: 'gris', dentro: g, redondo: 0.4 });
        T.esfera({ r: 0.1, c: 'n', en: [w / 2 + 0.2, 0, 0], dentro: g });   // el punto que la cierra
        return { g, barra, p, luz: false };
      });
      T.etiqueta('párrafo 1', { en: [-3.9, 0.3, -0.75], cls: 'eje', obj: hoja, off: [-3.9, 0.3, -0.75] });
      T.etiqueta('párrafo 2', { en: [-3.9, 0.3, 1.15], cls: 'eje', obj: hoja, off: [-3.9, 0.3, 1.15] });
      c.pintaHoja = () => c.oraciones.forEach(o => { T.color(o.barra, o.luz ? 'd' : 'gris'); T.brillo(o.barra, o.luz, 'd'); });

      // --- paraguas del tema: tres oraciones sobre la tortuga y un paraguas que cambia de tamaño.
      const par = nuevo('paraguas');
      const frases = ['sube a la playa de noche', 'cava un hoyo en la arena', 'pone los huevos y los tapa'];
      c.bloques = frases.map((f, k) => T.caja({ t: [1.5, 1.1, 1.1], c: 'b', en: [-2.2 + k * 2.2, 0.55, 0.3], dentro: par, redondo: 0.15, etq: f, etqOff: [0, -0.2, 1.1] }));
      c.otros = [[-4.2, 1.5], [4.2, 1.4], [-3.8, -1.6], [3.9, -1.7]].map(([x, z]) => T.esfera({ r: 0.35, c: 'gris', en: [x, 0.35, z], dentro: par }));
      c.tela = T.cono({ r: 1, h: 0.7, c: 'c', en: [0, 2.9, 0.3], dentro: par, opac: 0.85 });
      c.palo = T.cilindro({ r: 0.05, h: 2.6, c: 'gris', en: [0, 1.6, 0.3], dentro: par });
      c.perilla = T.esfera({ r: 0.25, c: 'blanco', en: [-1.5, 0.3, 2.6], dentro: par });   // mando del tamaño
      c.etqTema = T.etiqueta('', { en: [0, 3.9, 0.3], cls: 'grande' });
      c.TALLAS = [
        { r: 0.95, x: 0, tema: '«La arena»' },
        { r: 3.6, x: 0, tema: '«Los huevos de la tortuga marina»' },
        { r: 5.6, x: 0, tema: '«Los animales»' },
      ];
      c.talla = 0;
      c.pintaTema = () => {
        const t = c.TALLAS[c.talla];
        c.tela.scale.set(t.r, 1, t.r);
        c.etqTema.texto(t.tema);
        // bajo el paraguas: la tela cubre los bloques que alcanza; con la talla grande aparecen otros animales
        c.bloques.forEach((b, k) => { const dentro = c.talla === 0 ? k === 1 : true; T.color(b, dentro ? 'b' : 'gris'); });
        c.otros.forEach(o => T.ver(o, c.talla === 2));
      };

      // --- casa de la idea principal: el techo sobre cuatro postes (dos lo sostienen, dos solo adornan).
      const casa = nuevo('casa');
      c.techo = T.caja({ t: [6, 0.3, 2.6], c: 'a', en: [0, 2.6, 0], dentro: casa, redondo: 0.1, etq: 'el comedor ayudó a los niños', etqOff: [0, 0.6, 0] });
      c.postes = [
        { t: 'a · almuerzan todos los días', sostiene: true },
        { t: 'b · tiene sillas verdes', sostiene: false },
        { t: 'c · ahora faltan menos a clase', sostiene: true },
        { t: 'd · se llama «La Olla»', sostiene: false },
      ].map((p, k) => {
        const x = -2.4 + k * 1.6;
        const obj = T.cilindro({ r: 0.22, h: 2.45, c: 'b', en: [x, 1.22, 0], dentro: casa, etq: p.t, etqOff: [0, -1.6, 0.9] });
        return { ...p, obj, x, fuera: false };
      });
      c.pintaCasa = () => {
        c.postes.forEach(p => T.anima(p.obj, { en: [p.x, 1.22, p.fuera ? 2.2 : 0] }, 420));
        const cae = c.postes.filter(p => p.sostiene && p.fuera).length;
        T.anima(c.techo, { en: [0, 2.6 - cae * 0.5, 0], rot: [0, 0, cae ? 0.22 * (c.postes[0].fuera ? 1 : -1) : 0] }, 600, { resorte: true });
      };

      // --- fichas que se prueban en un hueco: «La junta ___ la idea».
      const hueco = nuevo('hueco');
      T.caja({ t: [7, 0.4, 1], c: 'gris', en: [0, 0.2, -1.2], dentro: hueco, redondo: 0.2 });
      c.ranura = T.caja({ t: [1.9, 0.12, 0.9], c: 'n', en: [0.3, 0.45, -1.2], dentro: hueco });
      c.frase = T.etiqueta('', { en: [0, 1.4, -1.2], cls: 'grande' });
      T.etiqueta('Quería decir: «La junta aprobó la idea».', { en: [0, 2.3, -1.2], obj: c.ranura, off: [-0.3, 1.9, 0] });
      c.opciones = ['rechazó', 'pasó', 'aceptó'].map((p, k) => ({ p, x: -2.4 + k * 2.4, obj: ficha(T, p, { en: [-2.4 + k * 2.4, 0.2, 1.4], dentro: hueco, c: 'b' }) }));
      c.grua = T.esfera({ r: 0.25, c: 'blanco', en: [0, 1.2, 2.4], dentro: hueco });
      c.elegida = 0;   // 0 = el hueco vacío; 1, 2, 3 = la ficha que se prueba
      c.pintaHueco = () => {
        c.opciones.forEach((o, k) => T.anima(o.obj, { en: c.elegida === k + 1 ? [0.3, 0.62, -1.2] : [o.x, 0.2, 1.4] }, 450, { resorte: true }));
        const p = c.elegida ? c.opciones[c.elegida - 1].p : '___';
        c.frase.texto(`La junta ${p} la idea.`);
        T.color(c.ranura, c.elegida === 3 ? 'ok' : c.elegida ? 'bad' : 'n');
      };

      // --- el hilo de «lo»: «En el parque, Laura vio unas flores y un perro sin dueño. Lo llevó a su casa.»
      const hilo = nuevo('hilo');
      c.cand = [
        { t: 'el parque', x: -3.6 },
        { t: 'unas flores', x: -1.4 },
        { t: 'un perro', x: 0.8 },
      ].map(o => ({ ...o, obj: ficha(T, o.t, { en: [o.x, 0.2, -0.8], dentro: hilo, c: 'b', t: [1.9, 0.35, 0.8] }) }));
      c.lo = ficha(T, '«Lo» llevó a su casa', { en: [3.4, 0.2, 1.2], dentro: hilo, c: 'c', t: [2.4, 0.35, 0.8] });
      c.prueba = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.ref = 0;
      c.cuerda = null;
      c.pintaHilo = () => {
        if (c.cuerda) T.quita(c.cuerda);
        c.cuerda = null;
        if (c.ref) {
          const o = c.cand[c.ref - 1];
          c.cuerda = T.tubo([[3.4, 0.45, 1.2], [(3.4 + o.x) / 2, 1.6, 0.2], [o.x, 0.45, -0.8]], { r: 0.05, c: 'd', dentro: hilo, tension: 0.5 });
          c.prueba.texto(`Llevó ${o.t} a su casa.`);
        } else c.prueba.texto('¿Qué llevó a su casa?');
        c.cand.forEach((o, k) => T.color(o.obj, c.ref === k + 1 ? 'd' : 'b'));
      };

      // --- puente entre dos ideas: tres tablas posibles; la que encaja deja pasar a la gente.
      const puente = nuevo('puente');
      c.islas = [-3, 3].map(x => T.cilindro({ r: 1.4, r2: 1.6, h: 0.9, c: 'c', en: [x, 0.45, -0.5], dentro: puente }));
      c.idea1 = T.etiqueta('', { obj: c.islas[0], off: [0, 1.1, 0], cls: 'grande' });
      c.idea2 = T.etiqueta('', { obj: c.islas[1], off: [0, 1.1, 0], cls: 'grande' });
      c.tablas = [-2, 0, 2].map(x => ({ x, obj: T.caja({ t: [1.7, 0.18, 0.7], c: 'a', en: [x, 0.1, 2.2], dentro: puente, etq: '', etqOff: [0, 0.4, 0] }) }));
      c.gente = 0;   // cuánto han cruzado: solo corre si el puente es el bueno
      T.particulas(6, { r: 0.13, c: 'd', dentro: puente, mueve: (q, t, k) => {
        const u = c.cruza ? ((t * 0.25 + k / 6) % 1) : 0;
        q.set(-3 + u * 6, c.cruza ? 1.05 + Math.sin(u * Math.PI) * 0.15 : -5, -0.5 + (k % 2) * 0.3);
      } });
      c.pintaPuente = () => {
        c.tablas.forEach((tb, k) => {
          tb.obj.userData.etq?.texto(c.palabras[k]);
          T.anima(tb.obj, { en: c.puesta === k ? [0, 0.95, -0.5] : [tb.x, 0.1, 2.2], esc: c.puesta === k ? [2.3, 1, 1.4] : 1 }, 500, { resorte: true });
        });
        c.idea1.texto(c.ideas[0]); c.idea2.texto(c.ideas[1]);
        c.cruza = c.puesta === c.buena;
      };
      c.ideas = ['', '']; c.palabras = ['', '', '']; c.puesta = -1; c.buena = 0;

      // --- línea del tiempo: tres hechos de una calle que se tocan en el orden en que pasaron.
      const linea = nuevo('linea');
      T.cilindro({ r: 0.06, h: 8.4, c: 'gris', en: [0, 0.1, -1.4], rot: [0, 0, Math.PI / 2], dentro: linea });
      T.cono({ r: 0.2, h: 0.4, c: 'gris', en: [4.3, 0.1, -1.4], rot: [0, 0, -Math.PI / 2], dentro: linea });
      c.huecosT = [-2.8, 0, 2.8].map(x => T.caja({ t: [2.4, 0.05, 1], c: 'gris', en: [x, 0.03, -1.4], dentro: linea, opac: 0.4 }));
      c.hechos = [
        { t: 'Hoy la calle está pavimentada', orden: 2, casa: [-2.8, 0.25, 1.6] },
        { t: 'Hace veinte años era de barro', orden: 0, casa: [0, 0.25, 1.6] },
        { t: 'Luego los vecinos juntaron la plata', orden: 1, casa: [2.8, 0.25, 1.6] },
      ].map(h => ({ ...h, obj: ficha(T, h.t, { en: h.casa, dentro: linea, c: 'b', t: [2.4, 0.3, 0.9] }) }));
      c.puestos = 0;
      c.pintaLinea = () => c.hechos.forEach(h => {
        const puesto = h.orden < c.puestos;
        T.anima(h.obj, { en: puesto ? [-2.8 + h.orden * 2.8, 0.25, -1.4] : h.casa }, 500, { resorte: true });
        T.color(h.obj, puesto ? 'd' : 'b');
      });

      // --- mapa de un texto largo: cuatro párrafos en fila, cada uno con su bandera.
      const mapa = nuevo('mapa');
      c.parrafos = ['cómo empezó', 'cómo creció', 'cómo es hoy', 'los planes'].map((t, k) => {
        const x = -3.3 + k * 2.2;
        const hojaP = T.caja({ t: [1.7, 0.1, 2.3], c: 'blanco', en: [x, 0.06, 0.2], dentro: mapa, redondo: 0.05 });
        for (let r = 0; r < 4; r++) T.caja({ t: [1.2 - (r % 2) * 0.3, 0.04, 0.12], c: 'gris', en: [x - 0.1, 0.13, -0.5 + r * 0.42], dentro: mapa, sombra: false });
        T.cilindro({ r: 0.04, h: 1.4, c: 'gris', en: [x + 0.7, 0.75, -0.8], dentro: mapa });
        const bandera = T.caja({ t: [0.02, 0.45, 0.7], c: 'c', en: [x + 0.7, 1.25, -0.45], dentro: mapa, etq: t, etqOff: [0, 0.55, 0] });
        return { x, hoja: hojaP, bandera };
      });
      c.lupa = T.grupo({ en: [-5, 0.9, 1.9], dentro: mapa });
      T.toro({ r: 0.55, grosor: 0.08, c: 'blanco', rot: [Math.PI / 2, 0, 0], dentro: c.lupa });
      T.cilindro({ r: 0.07, h: 0.9, c: 'gris', en: [0.55, 0, 0.55], rot: [Math.PI / 2, 0, -0.8], dentro: c.lupa });
      c.pregunta = T.etiqueta('Pregunta: ¿qué quieren hacer los organizadores?', { en: [0, 3.2, 0], cls: 'grande' });
      c.va = 0;   // 0 = la lupa afuera; 1 a 4 = el párrafo que se lee
      c.pintaMapa = () => c.parrafos.forEach((p, k) => { T.color(p.hoja, c.va === k + 1 ? (k === 3 ? 'd' : 'b') : 'blanco'); });

      // --- el mercado de un EXCEPTO: cuatro opciones que se buscan en tres párrafos.
      const merc = nuevo('mercado');
      c.puestosM = [-3, 0, 3].map((x, k) => T.caja({ t: [2.2, 0.1, 1.6], c: 'blanco', en: [x, 0.06, -1.3], dentro: merc, etq: `párrafo ${k + 1}`, etqOff: [0, 0.3, -1.1] }));
      c.opcM = [
        { t: 'frutas', p: 0 }, { t: 'verduras', p: 0 }, { t: 'queso', p: 2 }, { t: 'pescado', p: -1 },
      ].map((o, k) => ({ ...o, casa: [-3.3 + k * 2.2, 0.2, 1.7], obj: ficha(T, o.t, { en: [-3.3 + k * 2.2, 0.2, 1.7], dentro: merc, c: 'b', t: [1.7, 0.3, 0.7] }) }));
      c.pintaMerc = () => c.opcM.forEach(o => {
        const corre = o.t === 'frutas' ? -0.55 : o.t === 'verduras' ? 0.55 : 0;   // frutas y verduras comparten el párrafo 1
        T.anima(o.obj, { en: o.buscada && o.p >= 0 ? [-3 + o.p * 3 + corre, 0.3, -1.3] : o.casa }, 500, { resorte: true });
        if (o.buscada && o.p < 0) T.anima(o.obj, { rot: [0, 0.4, 0] }, 400, { resorte: true });
        T.color(o.obj, !o.buscada ? 'b' : o.p >= 0 ? 'c' : 'd');
      });

      c.muestra = cual => Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
      [c.etqTema, c.frase, c.prueba, c.idea1, c.idea2, c.pregunta].forEach(e => e.ver(false));
      c.vista = cual => {   // las etiquetas sueltas van con su montaje
        c.muestra(cual);
        c.etqTema.ver(cual === 'paraguas'); c.frase.ver(cual === 'hueco'); c.prueba.ver(cual === 'hilo');
        c.idea1.ver(cual === 'puente'); c.idea2.ver(cual === 'puente'); c.pregunta.ver(cual === 'mapa');
      };
      c.vista('hoja');
      return c;
    },

    actos: {
      'icf-lc-bases-1': {
        0: {
          invita: 'Esta hoja tiene un título y dos bloques de renglones. Toca las oraciones del primer bloque, solo esas, hasta encenderlas todas.',
          pon(T, c) {
            c.vista('hoja'); c.oraciones.forEach(o => { o.luz = false; }); c.pintaHoja();
            T.camara([0, 8, 5.5], [0, 0, 0], 700);
            c.oraciones.forEach(o => T.toca(o.g, () => {
              o.luz = !o.luz; c.pintaHoja();
              T.dice(o.p === 1 ? 'Esa oración es del párrafo 1: termina en su propio punto.' : 'Esa oración es del bloque de abajo: el párrafo 2.');
            }));
          },
          meta: {
            cumple: c => c.oraciones.every(o => o.luz === (o.p === 1)),
            bien: 'Eso es. El párrafo 1 es un bloque con dos oraciones, y cada una termina en su punto.',
            resuelve(c) { c.oraciones.forEach(o => { o.luz = o.p === 1; }); c.pintaHoja(); },
          },
        },
        9: {
          invita: 'Las tres oraciones cuentan algo de una tortuga. Mueve el mando del paraguas: ¿qué nombre del tema las cubre a las tres sin cubrir de más?',
          pon(T, c) {
            c.vista('paraguas'); c.talla = 0; c.pintaTema();
            T.camara([0, 6, 10], [0, 1.4, 0], 700);
            T.arrastra(c.perilla, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Tema', texto: v => c.TALLAS[v].tema, mapa: v => -1.5 + v * 1.5, al: v => {
              c.talla = v; c.pintaTema();
              T.dice(['Demasiado pequeño: solo cubre una oración.', 'Cabe justo: cubre las tres y nada más.', 'Demasiado amplio: ahí caben perros, vacas y mil animales más.'][v]);
            } });
          },
          meta: {
            cumple: c => c.talla === 1,
            bien: '«Los huevos de la tortuga marina» cabe justo: cubre las tres oraciones y no deja entrar nada más.',
            resuelve(c) { c.talla = 1; c.pintaTema(); },
          },
        },
        26: {
          invita: 'El techo es la idea; los postes son oraciones. Toca un poste para sacarlo y mira si el techo aguanta. Saca todos los que se puedan quitar sin que se caiga.',
          pon(T, c) {
            c.vista('casa'); c.postes.forEach(p => { p.fuera = false; }); c.pintaCasa();
            T.camara([0, 4.5, 9.5], [0, 1.4, 0], 700);
            c.postes.forEach(p => T.toca(p.obj, () => {
              p.fuera = !p.fuera; c.pintaCasa();
              if (p.fuera) T.dice(p.sostiene ? 'Se viene abajo: esa oración prueba la idea. Vuelve a tocarla para ponerla.' : 'El techo sigue firme: esa oración solo adorna.');
            }));
          },
          meta: {
            cumple: c => c.postes.every(p => p.fuera === !p.sostiene),
            bien: 'Las sillas verdes y el nombre se van y el techo ni se mueve: adornan. Almorzar y faltar menos lo sostienen: son pruebas.',
            resuelve(c) { c.postes.forEach(p => { p.fuera = !p.sostiene; }); c.pintaCasa(); },
          },
        },
      },
      'icf-lc-bases-2': {
        16: {
          invita: '«En el parque, Laura vio unas flores y un perro sin dueño. Lo llevó a su casa.» Mueve el hilo de «lo» hacia atrás y busca lo que de verdad se llevó.',
          pon(T, c) {
            c.vista('hilo'); c.ref = 0; c.pintaHilo();
            T.camara([0, 7, 8.5], [0, 0.5, 0], 700);
            const mano = T.esfera({ r: 0.2, c: 'blanco', en: [3.4, 0.7, 2.1] });
            T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: '«Lo» apunta a', texto: v => (v ? c.cand[v - 1].t : 'nada'), mapa: v => (v ? c.cand[v - 1].x : 3.4), al: v => {
              c.ref = v; c.pintaHilo();
              if (v === 1) T.dice('«El parque» es masculino y uno, pero ¿se puede llevar un parque a la casa?');
              if (v === 2) T.dice('«Unas flores» son varias y femeninas: «lo» es uno y masculino.');
            } });
          },
          meta: {
            cumple: c => c.ref === 3,
            bien: '«Un perro»: masculino, uno, y se puede llevar. «Llevó el perro a su casa» tiene sentido.',
            resuelve(c) { c.ref = 3; c.pintaHilo(); },
          },
        },
        22: {
          invita: 'Queremos otra palabra para «aprobó». Mueve el mando para probar cada ficha dentro del hueco y lee la oración completa cada vez.',
          pon(T, c) {
            c.vista('hueco'); c.elegida = 0; c.pintaHueco();
            T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700);
            T.arrastra(c.grua, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Ficha en el hueco', texto: v => (v ? c.opciones[v - 1].p : 'ninguna'), mapa: v => (v ? c.opciones[v - 1].x : 0), al: v => {
              c.elegida = v; c.pintaHueco();
              if (v === 1) T.dice('«Rechazó» dice lo contrario: es un antónimo.');
              if (v === 2) T.dice('«Pasó» es aprobar en el colegio: aquí cambia el sentido.');
            } });
          },
          meta: {
            cumple: c => c.elegida === 3,
            bien: '«La junta aceptó la idea» dice lo mismo que se quería decir: aquí «aceptó» es sinónimo de «aprobó».',
            resuelve(c) { c.elegida = 3; c.pintaHueco(); },
          },
        },
      },
      'icf-lc-bases-3': {
        0: {
          invita: 'Dos ideas sueltas: «sonó la alarma» y «todos salieron». Toca la tabla que las une y mira si la gente puede cruzar de una a la otra.',
          pon(T, c) {
            c.vista('puente'); c.ideas = ['Sonó la alarma', 'todos salieron']; c.palabras = ['pero', 'así que', 'además']; c.buena = 1; c.puesta = -1; c.pintaPuente();
            T.camara([0, 6.5, 9], [0, 0.6, 0], 700);
            c.tablas.forEach((tb, k) => T.toca(tb.obj, () => {
              c.puesta = k; c.pintaPuente();
              T.dice(k === c.buena ? 'Cruzan: salir fue el resultado de la alarma.' : k === 0 ? '«Pero» anuncia un choque, y aquí no hay nada que choque.' : '«Además» suma otra cosa, pero salir no es una idea aparte: pasó por la alarma.');
            }));
          },
          meta: {
            cumple: c => c.puesta === c.buena,
            bien: '«Así que» dice que la segunda idea es el resultado de la primera: sonó la alarma, así que todos salieron.',
            resuelve(c) { c.puesta = c.buena; c.pintaPuente(); },
          },
        },
        8: {
          invita: 'Otras dos ideas: «Ana entrenó todo el año» y «perdió la carrera». Toca la tabla que dice cómo se unen y mira si cruzan.',
          pon(T, c) {
            c.vista('puente'); c.ideas = ['Ana entrenó todo el año', 'perdió la carrera']; c.palabras = ['además', 'por eso', 'sin embargo']; c.buena = 2; c.puesta = -1; c.pintaPuente();
            T.camara([0, 6.5, 9], [0, 0.6, 0], 700);
            c.tablas.forEach((tb, k) => T.toca(tb.obj, () => {
              c.puesta = k; c.pintaPuente();
              T.dice(k === c.buena ? 'Cruzan: se esperaba que ganara y pasó lo contrario.' : k === 0 ? '«Además» suma algo del mismo lado. ¿Perder va del lado de entrenar?' : '«Por eso» diría que perdió por entrenar: no tiene sentido.');
            }));
          },
          meta: {
            cumple: c => c.puesta === c.buena,
            bien: 'Las dos ideas chocan: entrenar hacía esperar otro final. «Sin embargo» opone, como «pero» y «en cambio».',
            resuelve(c) { c.puesta = c.buena; c.pintaPuente(); },
          },
        },
        18: {
          invita: 'Tres hechos de una misma calle quedaron revueltos. Toca primero el que pasó al principio y luego los demás, en el orden en que ocurrieron.',
          pon(T, c) {
            c.vista('linea'); c.puestos = 0; c.pintaLinea();
            T.camara([0, 7, 8], [0, 0.2, 0], 700);
            c.hechos.forEach(h => T.toca(h.obj, () => {
              if (h.orden < c.puestos) return;
              if (h.orden === c.puestos) { c.puestos++; c.pintaLinea(); T.dice(['«Hace veinte años» marca el comienzo.', '«Luego» marca el paso siguiente.', '«Hoy» marca cómo terminó.'][h.orden]); }
              else T.dice('Todavía no: busca la palabra que marca un momento anterior.');
            }));
          },
          meta: {
            cumple: c => c.puestos === 3,
            bien: '«Hace veinte años», «luego» y «hoy» ponen los hechos en orden, aunque el texto los cuente revueltos.',
            resuelve(c) { c.puestos = 3; c.pintaLinea(); },
          },
        },
      },
      'icf-lc-bases-4': {
        16: {
          invita: 'Cada párrafo tiene su bandera. Mueve la lupa sobre los párrafos y llévala al único que hay que leer para responder la pregunta de arriba.',
          pon(T, c) {
            c.vista('mapa'); c.va = 0; c.pintaMapa();
            T.camara([0, 7.5, 8], [0, 0.6, 0], 700);
            T.arrastra(c.lupa, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Lupa sobre el párrafo', texto: v => (v ? `párrafo ${v}` : 'afuera'), mapa: v => (v ? c.parrafos[v - 1].x : -5), al: v => {
              c.va = v; c.pintaMapa();
              if (v && v < 4) T.dice('Esa bandera habla de otra cosa. Querer hacer algo es un plan.');
            } });
          },
          meta: {
            cumple: c => c.va === 4,
            bien: 'Querer hacer algo es un plan, y la bandera de los planes está en el párrafo 4. Se lee solo ese, con calma.',
            resuelve(c) { c.va = 4; c.pintaMapa(); },
          },
        },
        22: {
          invita: 'El mercado vende todo esto, EXCEPTO… Toca cada opción para buscarla en los párrafos: la que encuentra su lugar vuela hasta él.',
          pon(T, c) {
            c.vista('mercado'); c.opcM.forEach(o => { o.buscada = false; }); c.pintaMerc();
            T.camara([0, 7, 8], [0, 0.4, 0], 700);
            c.opcM.forEach(o => T.toca(o.obj, () => {
              o.buscada = true; c.pintaMerc();
              T.dice(o.p >= 0 ? `«${o.t}» sí está: aparece en el párrafo ${o.p + 1}.` : `«${o.t}» no aparece en ningún párrafo.`);
            }));
          },
          meta: {
            cumple: c => c.opcM.every(o => o.buscada),
            bien: 'Frutas, verduras y queso tienen su párrafo; el pescado se quedó sin lugar. En un EXCEPTO, esa es la respuesta.',
            resuelve(c) { c.opcM.forEach(o => { o.buscada = true; }); c.pintaMerc(); },
          },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-comparar.js
// Maqueta 3D del mundo «Comparar textos y posturas» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Dos
// textos como dos discos que se cruzan, tres textos sobre el agua en sus pedestales, un puente que cambia según cómo se
// relaciona T2 con T1, una mesa redonda con posturas, dos podios que se comparan fila por fila, una torre que recibe
// respuestas, dos pilares de razones y una avenida con su trancón. Cada acto muestra solo uno de los montajes.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };

  TRES.escenas['icf-lc-comparar'] = {
    titulo: 'Comparar en 3D: reparte fichas entre dos textos, mueve el puente y lanza respuestas',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Dos discos que se cruzan: lo de T1, lo de T2 y lo de los dos ---
      const ve = grupo('venn'); mesa(ve);
      c.discos = [[-1.3, 'a', 'T1: informa horarios'], [1.3, 'c', 'T2: cuenta un recuerdo']].map(([x, col, t]) => T.cilindro({ r: 2.1, h: 0.08, c: col, en: [x, 0.05, -1.0], dentro: ve, opac: 0.55, etq: t, etqOff: [x < 0 ? -1.2 : 1.2, 0.2, -2.3] }));
      c.zonaX = [-2.3, 0, 2.3];
      c.fichas = [['la plaza de mercado', 1], ['abre a las 6 a. m.', 0], ['el olor a guayaba', 2], ['la abuela', 2]].map(([t, ok], k) => {
        const casa = [-3.6 + k * 2.4, 0.15, 2.2];
        return { t, ok, casa, o: quieto(T.cilindro({ r: 0.3, h: 0.2, c: 'b', en: casa, dentro: ve, etq: t, etqOff: [0, 0.4, 0.3] })) };
      });
      c.pintaVe = () => c.fichas.forEach((f, k) => {
        const z = c.zona[k];
        T.anima(f.o, { en: z < 0 ? f.casa : [c.zonaX[z], 0.2, -1.8 + k * 0.6], c: z < 0 ? 'b' : 'oro' }, 500);
      });

      // --- 2. Tres textos sobre el agua y lo que busca cada uno ---
      const tr = grupo('tres'); mesa(tr);
      c.props = ['instruir', 'informar', 'divertir', 'conmover'];
      c.queSeria = ['Instruir: te diría qué hacer.', 'Informar: te daría un dato.', 'Divertir: te haría reír.', 'Conmover: te haría sentir algo.'];
      c.textosA = [['«Cierra la llave mientras te cepillas»', 0], ['«Mi ducha canta mejor que yo»', 2], ['«Una llave que gotea bota 30 litros al día»', 1]].map(([t, ok], k) => {
        const ped = quieto(T.cilindro({ r: 0.8, r2: 0.95, h: 1.0 + k * 0.2, c: 'b1', en: [-3.3 + k * 3.3, 0.5 + k * 0.1, -0.4], dentro: tr }));
        T.esfera({ r: 0.32, c: 'b', en: [-3.3 + k * 3.3, 1.35 + k * 0.2, -0.4], dentro: tr, opac: 0.8 });   // una gota sobre cada pedestal
        return { t, ok, ped, e: T.etiqueta('', { obj: ped, off: [0, -0.2, 1.3] }), f: T.etiqueta(t, { obj: ped, off: [0, 1.6 + (k % 2) * 0.55, 0] }) };
      });
      c.pintaTr = () => c.textosA.forEach((x, k) => { x.e.texto(c.elige[k] < 0 ? 'Toca: ¿qué busca?' : `Busca: ${c.props[c.elige[k]]}`); T.color(x.ped, c.elige[k] < 0 ? 'b1' : 'c'); });

      // --- 3. Un puente de T2 hacia T1 que cambia según la relación ---
      const pu = grupo('puente'); mesa(pu);
      c.t1 = T.caja({ t: [2.4, 2.0, 2.0], c: 'a', en: [-3.4, 1.0, -0.6], dentro: pu, etq: 'T1: caminar a diario mejora la salud', etqOff: [0, 1.5, 0] });
      c.t2 = T.caja({ t: [2.4, 2.0, 2.0], c: 'c', en: [3.4, 1.0, -0.6], dentro: pu });
      c.tramos = [-1.2, 0, 1.2].map(x => T.caja({ t: [1.2, 0.18, 1.2], c: 'c1', en: [x, 1.9, -0.6], dentro: pu }));
      c.reja = T.grupo({ en: [0, 2.0, -0.6], dentro: pu });
      [-0.4, 0, 0.4].forEach(z => T.cilindro({ r: 0.04, h: 0.9, c: 'oro', en: [0, 0.45, z], dentro: c.reja }));
      T.caja({ t: [0.08, 0.08, 1.0], c: 'oro', en: [0, 0.9, 0], dentro: c.reja });
      c.caminante = persona(T, [-1.2, 2.0, -0.6], 'b', pu); c.caminante.scale.setScalar(0.45);
      c.t2s = ['«Mi tío camina 30 minutos y ya no se cansa»', '«Caminar también ayuda a dormir mejor»', '«Pero si te duelen las rodillas, pregunta al médico»', '«Caminar no le hace nada a la salud»'];
      c.rel = ['ejemplifica: muestra un caso', 'amplía: suma algo nuevo', 'matiza: acepta con un límite', 'contradice: lo niega'];
      c.t2Etq = T.etiqueta('', { obj: c.t2, off: [0, 1.5, 0] });
      c.relEtq = T.etiqueta('', { obj: c.tramos[1], off: [0, 2.2, 0], cls: 'grande' });
      c.extra = T.caja({ t: [1.6, 0.6, 2.0], c: 'c', en: [-1.6, 1.7, -0.6], dentro: pu });
      T.cada(t => { if (pu.visible && c.sel === 0) c.caminante.position.x = -1.6 + ((t * 0.5) % 3.2); });
      c.pintaPu = () => {
        T.ver(c.reja, c.sel === 2); T.ver(c.caminante, c.sel === 0); T.ver(c.extra, c.sel === 1);
        T.anima(c.tramos[1], { en: [0, c.sel === 3 ? 0.3 : 1.9, -0.6], rot: [0, 0, c.sel === 3 ? 0.9 : 0] }, 600);
        c.t2Etq.texto(`T2: ${c.t2s[c.sel]}`); c.relEtq.texto(c.rel[c.sel]);
      };

      // --- 4. Dónde se pega cada frase de T2 a la idea de T1 ---
      const pe = grupo('pegar'); mesa(pe);
      c.base = T.caja({ t: [3.0, 1.2, 1.6], c: 'a', en: [-0.6, 1.6, -1.0], dentro: pe, etq: 'T1: leer en voz alta enseña palabras a los niños', etqOff: [0, 1.0, 0] });
      T.cilindro({ r: 0.1, h: 1.0, c: 'gris', en: [-0.6, 0.5, -1.0], dentro: pe });
      c.sitios = [[-0.6, 0.5, -0.1], [2.4, 1.6, -1.0], [-0.6, 1.6, -0.95]];
      c.pegas = [['«Cuando le leo a mi sobrino, repite palabras nuevas»', 'un caso: ejemplifica'], ['«Además, leer juntos los acerca a sus papás»', 'algo nuevo: amplía'], ['«Escuchar cuentos les enseña palabras nuevas»', 'lo mismo: repite']].map(([t, que], k) => {
        const casa = [-3.6 + k * 0.1, 0.2, 1.0 + k * 0.85];
        const o = quieto(T.caja({ t: [1.0, 0.4, 0.7], c: 'c', en: casa, dentro: pe, etq: t, etqOff: [2.8, 0, 0] }));
        return { t, que, casa, o };
      });
      c.pegEtq = T.etiqueta('', { obj: c.base, off: [0, -2.2, 1.6], cls: 'grande' });
      c.pintaPe = () => c.pegas.forEach((p, k) => {
        const ya = c.puestas.has(k);
        T.anima(p.o, { en: ya ? c.sitios[k] : p.casa, esc: ya && k === 2 ? [3, 3, 2.3] : 1, opac: ya && k === 2 ? 0.35 : 1 }, 600);
      });

      // --- 5. Mesa redonda: la postura de cada uno frente al asunto ---
      const mr = grupo('posturas'); mesa(mr);
      c.asunto = T.cilindro({ r: 0.7, h: 0.6, c: 'oro', en: [0, 0.3, -0.4], dentro: mr, etq: '¿Uniforme obligatorio?', etqOff: [0, 0.8, 0] });
      [1.2, 2.0, 2.8].forEach((r, k) => T.toro({ r, grosor: 0.03, c: ['c', 'b1', 'gris'][k], en: [0, 0.05, -0.4], rot: [Math.PI / 2, 0, 0], dentro: mr }));
      ['a favor', 'con condición', 'en contra'].forEach((t, k) => T.etiqueta(t, { obj: c.asunto, off: [0, -0.25, 1.2 + k * 0.8], cls: 'num' }));
      c.lados = [['Laura: «Sí, así nadie compara su ropa»', -2.2, 0], ['Tomás: «No, cada quien se viste a su modo»', 2.2, 2], ['Sara: «Sí, pero con chaqueta libre»', 0.6, 1]]
        .map(([t, ang, ok], k) => ({ ok, ang, o: quieto(persona(T, [0, 0, 0], ['c', 'a', 'b'][k], mr)), t }));
      c.lados.forEach(p => { p.e = T.etiqueta(p.t, { obj: p.o, off: [0, 2.0, 0] }); });
      c.pintaMr = () => c.lados.forEach((p, k) => {
        const r = [1.2, 2.0, 2.8][c.post[k]] ?? 3.5;
        T.anima(p.o, { en: [Math.sin(p.ang) * r, 0, -0.4 + Math.cos(p.ang) * r] }, 600);
      });

      // --- 6. Dos podios que se comparan fila por fila ---
      const fi = grupo('filas'); mesa(fi);
      c.filas = [['el bar de la esquina', 'el bar de la esquina'], ['hace ruido de noche', 'hace ruido de noche'], ['hay que cerrarlo', 'hay que ponerle horario']];
      c.celdas = c.filas.map((par, f) => par.map((t, i) => T.caja({ t: [3.2, 0.5, 0.7], c: 'a1', en: [i ? 2.2 : -2.2, 0.3 + (2 - f) * 0.9, -1.0], dentro: fi, redondo: 0.2, etq: t, etqOff: [0, 0, 0.45] })));
      ['T1', 'T2'].forEach((t, i) => T.etiqueta(t, { obj: c.celdas[0][i], off: [0, 0.75, 0], cls: 'grande' }));
      ['tema', 'hecho', 'propuesta'].forEach((t, f) => T.etiqueta(t, { obj: c.celdas[f][0], off: [-2.3, 0, 0], cls: 'num' }));
      c.compara = T.esfera({ r: 0.3, c: 'gris', en: [0, 0.3 + 2 * 0.9, -1.0], dentro: fi });
      c.compEtq = T.etiqueta('', { obj: c.compara, off: [0, 0, 1.2] });
      c.pintaFi = () => {
        c.celdas.forEach((par, f) => par.forEach(o => T.color(o, f === c.fila ? 'b' : 'a1')));
        const igual = c.filas[c.fila][0] === c.filas[c.fila][1];
        T.color(c.compara, igual ? 'c' : 'oro');
        c.compEtq.texto(igual ? 'Coinciden' : 'Aquí chocan');
      };

      // --- 7. Una torre-argumento que recibe respuestas ---
      const to = grupo('torre'); mesa(to);
      c.rival = persona(T, [-3.8, 0, -1.2], 'a3', to);
      c.bloquesT = [['Su dato: 2 de 30 se distraen', 0.35], ['Razón: distrae a casi todos', 1.05], ['Tesis: prohibir el celular en clase', 1.75]]
        .map(([t, y]) => T.caja({ t: [3.4, 0.6, 1.2], c: 'a1', en: [-0.4, y, -1.2], dentro: to, redondo: 0.12, etq: t, etqOff: [0, 0, 0.7] }));
      c.bola = T.esfera({ r: 0.25, c: 'oro', en: [3.8, 0.4, 1.8], dentro: to });
      c.respuestas = [
        { t: '«Es cierto que a veces distrae»', blanco: null, dice: 'Concede: le reconoce algo al otro. La torre sigue en pie.' },
        { t: '«Pero sirve para buscar información»', blanco: 1, dice: 'Refuta con una razón: la torre tiembla.' },
        { t: '«Lo dice porque es un amargado»', blanco: 'rival', dice: 'Ataca a la persona: la idea queda intacta.' },
        { t: '«Según tu encuesta, solo 2 de 30 se distraen»', blanco: 0, dice: 'Usa su propio dato: se cae todo lo que se apoyaba en él.' },
      ].map((r, k) => ({ ...r, o: T.caja({ t: [0.6, 0.4, 0.6], c: 'b', en: [3.0, 0.2, -1.6 + k * 1.0], dentro: to, etq: r.t, etqOff: [0, 0.45, 0.3] }) }));
      c.pintaTo = () => c.bloquesT.forEach((b, k) => T.anima(b, c.cae
        ? { en: [-0.4 + k * 1.1, 0.35, -1.2 + k * 0.7], rot: [0, k * 0.4, k ? 1.4 : 0], c: 'gris' }
        : { en: [-0.4, [0.35, 1.05, 1.75][k], -1.2], rot: [0, 0, c.tiembla && k ? 0.12 : 0], c: 'a1' }, 700, { resorte: !c.cae }));
      c.lanza = r => {
        const destino = r.blanco === 'rival' ? [-3.8, 1.3, -1.2] : r.blanco == null ? [1.6, 0.3, -1.2] : [1.3, [0.35, 1.05][r.blanco], -1.2];
        c.bola.position.set(3.4, 1.4, 0.4);
        T.anima(c.bola, { en: destino }, 650);
        if (r.blanco === 0) c.cae = true; else if (r.blanco === 1) c.tiembla = true;
        c.pintaTo(); T.dice(r.dice);
      };

      // --- 8. Dos pilares de razones: ¿cuál quedó sin contestar? ---
      const pi = grupo('pilares'); mesa(pi);
      T.caja({ t: [6.0, 0.25, 1.4], c: 'c', en: [0, 2.6, -1.2], dentro: pi, etq: 'A: la ciudad necesita un metro', etqOff: [0, 0.5, 0] });
      c.razA = [['acorta el viaje al trabajo', -2], ['da empleo mientras se construye', 2]].map(([t, x]) => T.cilindro({ r: 0.45, h: 2.4, c: 'c3', en: [x, 1.2, -1.2], dentro: pi, etq: t, etqOff: [0, -0.4, 0.8] }));
      c.respB = [['B: «Las estaciones quedan lejos: el viaje no se acorta»', 0], ['B: «Además, el metro es muy feo»', -1]]
        .map(([t, a], k) => { const casa = [-3.4 + k * 6.8, 0.25, 1.9]; return { t, a, casa, o: quieto(T.caja({ t: [0.9, 0.5, 0.9], c: 'a', en: casa, dentro: pi, etq: t, etqOff: [k ? -1.6 : 1.6, 0.6, 0.2] })) }; });
      c.enPie = T.etiqueta('', { obj: c.razA[1], off: [0, 1.6, 0.8], cls: 'grande' });
      c.pintaPi = () => {
        c.respB.forEach((r, k) => T.anima(r.o, { en: !c.usadas.has(k) ? r.casa : r.a >= 0 ? [-2, 2.1, -0.2] : [0, 0.25, 1.9] }, 600));
        const viaje = c.usadas.has(0);
        T.anima(c.razA[0], { c: viaje ? 'gris' : 'c3', esc: [1, viaje ? 0.85 : 1, 1] }, 500);
        T.brillo(c.razA[1], c.usadas.size === 2, 'oro');
        c.enPie.texto(c.usadas.size === 2 ? 'Esta razón sigue en pie' : '');
      };

      // --- 9. Una avenida: ¿más vías acaban el trancón? ---
      const av = grupo('via'); mesa(av);
      c.carriles = [0, 1, 2, 3].map(k => T.caja({ t: [10.2, 0.04, 0.9], c: 'n1', en: [0, 0.03, -1.6 + k * 1.0], dentro: av }));
      c.carros = [];
      for (let k = 0; k < 4; k++) for (let j = 0; j < 6; j++) c.carros.push({ k, j, o: T.caja({ t: [0.9, 0.45, 0.55], c: ['a', 'b', 'c', 'd'][(k + j) % 4], en: [0, 0.25, -1.6 + k * 1.0], dentro: av, redondo: 0.3 }) });
      T.etiqueta('T1: más carriles para acabar el trancón', { obj: c.carriles[0], off: [-2.2, 0.3, -0.9] });
      T.etiqueta('T2: más vías atraen más carros', { obj: c.carriles[0], off: [2.4, 0.3, -0.9] });
      c.viaEtq = T.etiqueta('', { obj: c.carriles[3], off: [0, 0.4, 1.1], cls: 'grande' });
      // con más carriles llegan más carros: cada carril sigue igual de lleno
      T.cada(t => { if (av.visible) c.carros.forEach(r => { r.o.position.x = -5 + ((t * 0.3 + r.j * 1.66 + r.k * 0.7) % 10); }); });
      c.pintaAv = () => {
        c.carriles.forEach((l, k) => T.ver(l, k < c.n));
        c.carros.forEach(r => T.ver(r.o, r.k < c.n));
        c.viaEtq.texto(`${c.n} carriles, ${c.n * 6} carros: cada carril igual de lleno`);
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-comparar-1': {
        0: {
          invita: 'Los dos textos hablan de la plaza de mercado. Toca cada ficha para moverla: a T1, a T2 o al cruce, si está en los dos. Repártelas todas.',
          pon(T, c) {
            c.muestra('venn'); c.zona = [-1, -1, -1, -1]; c.pintaVe(); T.camara([0, 7.5, 7.5], [0, 0.3, -0.3], 700);
            c.fichas.forEach((f, k) => T.toca(f.o, () => { c.zona[k] = (c.zona[k] + 2) % 3; c.pintaVe(); }));
          },
          meta: { cumple: c => c.fichas.every((f, k) => c.zona[k] === f.ok), bien: 'El tema, la plaza, está en los dos; los horarios son de T1 y el recuerdo con la abuela, de T2. Mismo tema, distinto propósito.', resuelve(c) { c.zona = c.fichas.map(f => f.ok); c.pintaVe(); } },
        },
        4: {
          invita: 'Los tres textos hablan del agua. Toca cada pedestal para cambiar lo que crees que busca ese texto, hasta acertar con los tres.',
          pon(T, c) {
            c.muestra('tres'); c.elige = [-1, -1, -1]; c.pintaTr(); T.camara([0, 5.5, 9], [0, 1.2, 0], 700);
            c.textosA.forEach((x, k) => T.toca(x.ped, () => { c.elige[k] = (c.elige[k] + 1) % 4; c.pintaTr(); T.dice(c.queSeria[c.elige[k]]); }));
          },
          meta: { cumple: c => c.textosA.every((x, k) => c.elige[k] === x.ok), bien: 'Mismo tema, propósitos distintos: uno da una instrucción, otro bromea y otro informa con un dato.', resuelve(c) { c.elige = c.textosA.map(x => x.ok); c.pintaTr(); } },
        },
        6: {
          invita: 'Mueve el mando por las frases de T2 y mira cómo cambia el puente hacia T1. Detente en la que acepta la idea de T1 pero le pone un límite.',
          pon(T, c) {
            c.muestra('puente'); c.sel = 0; c.pintaPu(); T.camara([0, 5.5, 9], [0, 1.6, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Frase de T2', texto: v => `${v + 1} de 4`, mapa: v => -1.5 + v * 1.0, al: v => { c.sel = v; c.pintaPu(); } });
          },
          meta: { cumple: c => c.sel === 2, bien: 'Matizar no es contradecir: acepta la idea de T1 y le pone una condición, como una reja en el puente.', resuelve(c) { c.sel = 2; c.pintaPu(); } },
        },
        8: {
          invita: 'Toca cada frase de T2 para pegarla a la idea de T1 y mira dónde se pega. Busca la que no le agrega nada.',
          pon(T, c) {
            c.muestra('pegar'); c.puestas = new Set(); c.pintaPe(); c.pegEtq.texto(''); T.camara([0, 6, 9], [0, 1, 0], 700);
            c.pegas.forEach((p, k) => T.toca(p.o, () => { c.puestas.add(k); c.pintaPe(); c.pegEtq.texto(p.que); }));
          },
          meta: { cumple: c => c.puestas.size === 3, bien: 'El sobrino es un caso de la idea; acercarse a los papás es algo nuevo del mismo lado; la última solo repite T1. Ninguna contradice.', resuelve(c) { c.puestas = new Set([0, 1, 2]); c.pintaPe(); } },
        },
      },
      'icf-lc-comparar-2': {
        0: {
          invita: 'Tres personas opinan sobre el uniforme. Toca a cada una para moverla al anillo de su postura: a favor, con condición o en contra.',
          pon(T, c) {
            c.muestra('posturas'); c.post = [-1, -1, -1]; c.pintaMr(); T.camara([0, 8, 7.5], [0, 0.4, -0.2], 700);
            c.lados.forEach((p, k) => T.toca(p.o, () => { c.post[k] = (c.post[k] + 1) % 3; c.pintaMr(); }));
          },
          meta: { cumple: c => c.lados.every((p, k) => c.post[k] === p.ok), bien: 'Laura está a favor, Tomás en contra y Sara acepta con una condición: matiza. Cada postura trae su tesis y su razón.', resuelve(c) { c.post = c.lados.map(p => p.ok); c.pintaMr(); } },
        },
        2: {
          invita: 'Mueve el comparador por las filas de los dos textos: tema, hecho y propuesta. Detente donde de verdad chocan.',
          pon(T, c) {
            c.muestra('filas'); c.fila = 0; c.pintaFi(); T.camara([0, 5, 9], [0, 1.3, 0], 700);
            T.arrastra(c.compara, { eje: 'y', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Fila', texto: v => ['tema', 'hecho', 'propuesta'][v], mapa: v => 0.3 + (2 - v) * 0.9, al: v => { c.fila = v; c.pintaFi(); } });
          },
          meta: { cumple: c => c.fila === 2, bien: 'Los dos reconocen el ruido; chocan en lo que proponen: cerrar o poner horario. Se compara tesis contra tesis, no tema contra tema.', resuelve(c) { c.fila = 2; c.pintaFi(); } },
        },
        4: {
          invita: 'Toca las respuestas de la derecha para lanzarlas contra la torre de este argumento. Busca la que la tumba entera.',
          pon(T, c) {
            c.muestra('torre'); c.cae = false; c.tiembla = false; c.pintaTo(); T.camara([0, 5.5, 9.5], [0, 1, -0.4], 700);
            c.respuestas.forEach(r => T.toca(r.o, () => c.lanza(r)));
          },
          meta: { cumple: c => c.cae, bien: 'Conceder reconoce, refutar responde y atacar a la persona no toca la idea. Usar el propio dato del otro suele ser lo más fuerte.', resuelve(c) { c.cae = true; c.pintaTo(); } },
        },
        6: {
          invita: 'A dio dos razones. Toca las respuestas de B para llevarlas a la razón que contestan y mira qué pilar queda sin respuesta.',
          pon(T, c) {
            c.muestra('pilares'); c.usadas = new Set(); c.pintaPi(); T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
            c.respB.forEach((r, k) => T.toca(r.o, () => { c.usadas.add(k); c.pintaPi(); if (r.a < 0) T.dice('Esta no contesta ninguna de las dos razones.'); }));
          },
          meta: { cumple: c => c.usadas.size === 2, bien: 'B contestó la del viaje; la del empleo sigue en pie. No prueba que A tenga razón en todo, pero señala lo que le faltó a B.', resuelve(c) { c.usadas = new Set([0, 1]); c.pintaPi(); } },
        },
        8: {
          invita: 'T1 propone más carriles contra el trancón. Sube el mando de los carriles hasta 4 y mira qué pasa con los carros, como diría T2.',
          pon(T, c) {
            c.muestra('via'); c.n = 2; c.pintaAv(); T.camara([0, 7, 8], [0, 0.2, -0.4], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.6, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 2, a: 4, paso: 1, valor: 2, nombre: 'Carriles', texto: v => `${v}`, mapa: v => -4.6 + (v - 2) * 1.2, al: v => { c.n = v; c.pintaAv(); } });
          },
          meta: { cumple: c => c.n === 4, bien: 'Con más vías llegan más carros y el trancón vuelve: así le respondería T2 a T1. Se aplica la idea de uno a la propuesta del otro.', resuelve(c) { c.n = 4; c.pintaAv(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-discontinuo.js
// Maqueta 3D del mundo «Textos discontinuos» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: una infografía armada por piezas, dos barrios de casas para comparar con el total, una escena de cómic con
// su globo y una plaza para el plano, una página de periódico con piezas sueltas y una ciudad con la luz de una foto.
// Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    g.userData.cuerpo = T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-discontinuo'] = {
    titulo: 'Textos por partes en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 3, max: 24 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- infografía de pie: título, tabla, flecha y nota. Cada pieza responde algo distinto.
      const info = nuevo('info');
      T.caja({ t: [7, 4.2, 0.15], c: 'blanco', en: [0, 2.2, -1.6], dentro: info, redondo: 0.03 });
      c.piezas = [
        { n: 'título', hace: 'El título pregunta y dice el tema.', obj: T.caja({ t: [5, 0.6, 0.2], c: 'a', en: [0, 3.7, -1.4], dentro: info, etq: '¿Cuánto duermen los perros?', etqOff: [0, 0, 0.3] }) },
        { n: 'tabla', hace: 'La tabla da las cantidades.', obj: T.grupo({ en: [-1.6, 2.2, -1.45], dentro: info }) },
        { n: 'flecha', hace: 'La flecha une dos cosas: más edad, menos horas de sueño.', obj: T.flecha([0.6, 2.6, -1.4], [2.8, 1.8, -1.4], { c: 'c', r: 0.09, dentro: info }) },
        { n: 'nota', hace: 'La nota dice de dónde salen los datos: perros de ciudad.', obj: T.caja({ t: [5.6, 0.35, 0.2], c: 'gris', en: [0, 0.6, -1.4], dentro: info, etq: 'Nota: se midieron perros que viven en la ciudad.', etqOff: [0, 0, 0.3] }) },
      ];
      [['cachorro', 1.6], ['joven', 1.2], ['adulto', 0.9]].forEach(([t, h], k) => T.caja({ t: [0.7, h, 0.25], c: 'b', en: [-0.9 + k * 0.9, h / 2 - 0.6, 0], dentro: c.piezas[1].obj, etq: t, etqOff: [0, -h / 2 - 0.2, 0.3] }));
      c.tocadas = new Set();
      c.pintaInfo = () => c.piezas.forEach((p, k) => T.brillo(p.obj, c.tocadas.has(k), 'd'));

      // --- dos barrios: casas con y sin agua. A: 6 de 60; B: 4 de 20.
      const bar = nuevo('barrios');
      c.barrios = [
        { n: 'Barrio A', cols: 10, filas: 6, sin: 6, x: -2.4 },
        { n: 'Barrio B', cols: 5, filas: 4, sin: 4, x: 2.8 },
      ].map(b => {
        const g = T.grupo({ en: [b.x, 0, 0], dentro: bar });
        let k = 0;
        for (let f = 0; f < b.filas; f++) for (let i = 0; i < b.cols; i++, k++) {
          T.caja({ t: [0.32, 0.32, 0.32], c: k < b.sin ? 'd' : 'b', en: [(i - (b.cols - 1) / 2) * 0.45, 0.16, (f - (b.filas - 1) / 2) * 0.45 - 0.2], dentro: g, redondo: 0.2 });
        }
        T.etiqueta(`${b.n}: ${b.sin} casas sin agua`, { obj: g, off: [0, 1.6, -1.6], cls: 'eje' });
        return { ...b, g, cuenta: T.etiqueta('', { obj: g, off: [0, 0.9, 1.7], cls: 'num' }) };
      });
      c.bandera = T.grupo({ en: [0.2, 0, 2.4], dentro: bar });
      T.cilindro({ r: 0.04, h: 1.4, c: 'gris', en: [0, 0.7, 0], dentro: c.bandera });
      T.caja({ t: [0.6, 0.38, 0.02], c: 'd', en: [0.3, 1.2, 0], dentro: c.bandera });
      c.donde = 0;   // 0 = en medio; 1 = barrio A; 2 = barrio B
      c.pintaBarrios = () => c.barrios.forEach((b, k) => b.cuenta.texto(c.donde === k + 1 ? `${b.sin} de ${b.filas * b.cols} casas` : ''));

      // --- cómic: un empleado frente a su jefe y el globo del empleado, que cambia de borde.
      const comic = nuevo('comic');
      T.caja({ t: [8.4, 4.6, 0.12], c: 'blanco', en: [0, 2.3, -2.2], dentro: comic, redondo: 0.02, opac: 0.9 });
      c.empleado = persona(T, { en: [-1.4, 0, 0], dentro: comic, c: 'c' });
      c.jefe = persona(T, { en: [1.6, 0, 0], dentro: comic, c: 'n' });
      T.etiqueta('jefe', { obj: c.jefe, off: [0, 2.1, 0], cls: 'eje' });
      T.etiqueta('«¡Claro, jefe, con gusto!» (sonríe)', { obj: c.empleado, off: [0, 2.1, 0.4] });
      c.globo = T.grupo({ en: [-2.6, 3, -0.4], dentro: comic });
      c.formas = [
        T.esfera({ r: 0.9, c: 'blanco', esc: [1.4, 0.8, 0.4], dentro: c.globo }),
        T.grupo({ dentro: c.globo }),
        T.grupo({ dentro: c.globo }),
      ];
      [[-0.6, 0, 0.55], [0.1, 0.25, 0.6], [0.7, 0, 0.5], [0, -0.3, 0.55]].forEach(([x, y, r]) => T.esfera({ r, c: 'blanco', en: [x, y, 0], esc: [1, 1, 0.5], dentro: c.formas[1] }));
      [[0.9, -0.9, 0.18], [1.2, -1.3, 0.11]].forEach(([x, y, r]) => T.esfera({ r, c: 'blanco', en: [x, y, 0], dentro: c.formas[1] }));   // las burbujas del pensamiento
      T.esfera({ r: 0.75, c: 'blanco', esc: [1.3, 0.8, 0.4], dentro: c.formas[2] });
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; T.cono({ r: 0.16, h: 0.5, c: 'blanco', en: [Math.cos(a) * 1.05, Math.sin(a) * 0.7, 0], rot: [0, 0, a - Math.PI / 2], dentro: c.formas[2] }); }
      c.etqGlobo = T.etiqueta('Este jefe me tiene harto.', { obj: c.globo, off: [0, 0, 0.6] });
      c.forma = 0;
      c.FORMA = ['liso: lo dice', 'nube: lo piensa', 'puntas: lo grita'];
      c.pintaComic = () => c.formas.forEach((f, k) => T.ver(f, k === c.forma));

      // --- plaza grande con una muchacha sola; una amiga espera al fondo. La cámara es el plano.
      const plaza = nuevo('plaza');
      T.cilindro({ r: 4.6, h: 0.06, c: 'gris', en: [0, 0.03, 0], dentro: plaza, opac: 0.5 });
      [[-3, -2], [3, -2], [-3, 2], [3, 2]].forEach(([x, z]) => T.caja({ t: [1.2, 0.3, 0.4], c: 'n', en: [x, 0.15, z], dentro: plaza }));
      c.ella = persona(T, { en: [0, 0, 0], dentro: plaza, c: 'gris' });
      c.amiga = persona(T, { en: [3.6, 0, -2.6], dentro: plaza, c: 'gris' });
      c.camPlano = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.8], dentro: plaza });
      c.PLANO = [[0, 15, 15], [0, 7, 9.5], [0, 3.2, 5], [0, 2.2, 2.8]];
      c.plano = 0; c.acompanada = false;
      c.pintaPlaza = () => {
        T.color(c.ella.userData.cuerpo, c.acompanada ? 'c' : 'gris');
        T.color(c.amiga.userData.cuerpo, c.acompanada ? 'd' : 'gris');
        T.anima(c.amiga, { en: c.acompanada ? [0.9, 0, 0.2] : [3.6, 0, -2.6] }, 1200);
      };

      // --- página de periódico: titular, dato, voz y foto sobre lo mismo.
      const pag = nuevo('pagina');
      T.caja({ t: [8.4, 0.08, 5.4], c: 'blanco', en: [0, 0.05, 0], dentro: pag, redondo: 0.02 });
      c.piezasP = [
        { n: 'titular', hace: 'El titular da la noticia.', obj: T.caja({ t: [7, 0.25, 0.8], c: 'a', en: [0, 0.2, -2.1], dentro: pag, etq: 'Abre la biblioteca del barrio', etqOff: [0, 0.35, 0] }) },
        { n: 'dato', hace: 'El dato dice cuánto.', obj: T.caja({ t: [2.4, 0.25, 1.4], c: 'b', en: [-2.6, 0.2, -0.4], dentro: pag, etq: '1 200 libros nuevos', etqOff: [0, 0.35, 0] }) },
        { n: 'voz', hace: 'La voz dice qué significó para alguien.', obj: T.caja({ t: [2.4, 0.25, 1.4], c: 'c', en: [-2.6, 0.2, 1.4], dentro: pag, redondo: 0.5, etq: '«Ahora mi hija lee cada tarde», dice una vecina', etqOff: [0, 0.35, 0] }) },
        { n: 'foto', hace: 'La foto deja ver el lugar.', obj: T.grupo({ en: [1.6, 0.12, 0.6], dentro: pag }) },
      ];
      T.caja({ t: [4, 0.12, 2.8], c: 'n', dentro: c.piezasP[3].obj });
      T.caja({ t: [1.6, 0.9, 1], c: 'b', en: [-0.6, 0.5, 0], dentro: c.piezasP[3].obj });
      T.cono({ r: 1.1, h: 0.6, c: 'a', en: [-0.6, 1.25, 0], rot: [0, Math.PI / 4, 0], dentro: c.piezasP[3].obj });
      T.esfera({ r: 0.45, c: 'c', en: [1.1, 0.6, 0.4], dentro: c.piezasP[3].obj });
      c.pregP = T.etiqueta('¿Qué significó la biblioteca para una vecina?', { en: [0, 2.4, -1.6], cls: 'grande' });
      c.elegidaP = -1;
      c.pintaPag = () => c.piezasP.forEach((p, k) => T.brillo(p.obj, c.elegidaP === k, k === 2 ? 'd' : 'b'));

      // --- ciudad de nueve manzanas: la foto alumbra una sola, un solo día. Cada conclusión pinta lo que afirma.
      const ciudad = nuevo('ciudad');
      c.manzanas = [];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) c.manzanas.push(T.caja({ t: [1.8, 0.5, 1.4], c: 'gris', en: [i * 2.4, 0.25, j * 1.8], dentro: ciudad, redondo: 0.1 }));
      c.dias = [];
      for (let d = 1; d <= 6; d++) c.dias.push(T.caja({ t: [1.8, 0.08, 1.4], c: 'd', en: [0, 0.5 + d * 0.22, 0], dentro: ciudad, opac: 0.7 }));
      T.cono({ r: 1.2, h: 3.4, c: 'oro', en: [0, 2.2, 0], dentro: ciudad, opac: 0.22, sombra: false });
      T.caja({ t: [0.7, 0.5, 0.5], c: 'n', en: [0, 4.1, 0], dentro: ciudad, etq: 'la foto: un domingo, en este barrio', etqOff: [0, 0.6, 0] });
      c.CONCL = [
        'Este domingo, en este barrio, la calle estaba llena.',
        'En toda la ciudad las calles están llenas.',
        'En este barrio la calle está llena siempre.',
      ];
      c.etqConcl = T.etiqueta('', { en: [0, 5.2, -1.4], cls: 'grande' });
      c.mandoC = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 2.8], dentro: ciudad });
      c.concl = 1;
      c.pintaCiudad = () => {
        c.manzanas.forEach((m, k) => T.color(m, c.concl === 1 || k === 4 ? 'd' : 'gris'));
        c.dias.forEach(d => T.ver(d, c.concl === 2));
        c.etqConcl.texto(c.CONCL[c.concl]);
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.pregP.ver(cual === 'pagina'); c.etqConcl.ver(cual === 'ciudad');
      };
      c.vista('info');
      return c;
    },

    actos: {
      'icf-lc-discontinuo-1': {
        2: {
          invita: 'Esta infografía no se lee en fila. Toca cada una de sus cuatro piezas y mira qué responde cada una.',
          pon(T, c) {
            c.vista('info'); c.tocadas = new Set(); c.pintaInfo();
            T.camara([0, 3.4, 9], [0, 2, -1.4], 700);
            c.piezas.forEach((p, k) => T.toca(p.obj, () => { c.tocadas.add(k); c.pintaInfo(); T.dice(p.hace); }));
          },
          meta: {
            cumple: c => c.tocadas.size === 4,
            bien: 'Título, tabla, flecha y nota: cada pieza responde algo distinto. Así sabes dónde buscar cada respuesta.',
            resuelve(c) { c.tocadas = new Set([0, 1, 2, 3]); c.pintaInfo(); },
          },
        },
        6: {
          invita: 'Las casas de color lima no tienen agua. Mira cuántas son y de cuántas casas. Mueve la bandera al barrio donde a una casa le toca peor.',
          pon(T, c) {
            c.vista('barrios'); c.donde = 0; c.pintaBarrios();
            T.camara([0, 8, 7], [0.2, 0, 0], 700);
            T.arrastra(c.bandera, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Bandera en', texto: v => ['en medio', 'Barrio A', 'Barrio B'][v], mapa: v => [0.2, -2.4, 2.8][v], al: v => {
              c.donde = v; c.pintaBarrios();
              if (v === 1) T.dice('Seis parece más, pero son seis de sesenta: una de cada diez.');
            } });
          },
          meta: {
            cumple: c => c.donde === 2,
            bien: 'En A son 6 de 60, una de cada diez. En B son 4 de 20, una de cada cinco: por casa, B está peor. El mismo dato cambia con su total.',
            resuelve(c) { c.donde = 2; c.pintaBarrios(); },
          },
        },
      },
      'icf-lc-discontinuo-2': {
        2: {
          invita: 'El empleado le sonríe al jefe, pero por dentro está harto. Toca su globo para cambiarle el borde hasta que lo que dice quede solo en su cabeza.',
          pon(T, c) {
            c.vista('comic'); c.forma = 0; c.pintaComic();
            T.camara([0, 3.4, 9.5], [0, 2, -0.6], 700);
            T.toca(c.globo, () => { c.forma = (c.forma + 1) % 3; c.pintaComic(); T.dice(`Borde ${c.FORMA[c.forma]}.`); });
          },
          meta: {
            cumple: c => c.forma === 1,
            bien: 'La nube es pensamiento: nadie lo oye. Lo que dice en voz alta y lo que piensa no coinciden, y ahí está el chiste.',
            resuelve(c) { c.forma = 1; c.pintaComic(); },
          },
        },
        4: {
          invita: 'Nadie dice cómo se siente la muchacha. Acerca la cámara con el mando hasta verle la cara y luego toca a la amiga del fondo. Mira qué cambia.',
          pon(T, c) {
            c.vista('plaza'); c.plano = 0; c.acompanada = false; c.pintaPlaza();
            T.camara(c.PLANO[0], [0, 1.2, 0], 700);
            T.arrastra(c.camPlano, { eje: 'z', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Cámara', texto: v => ['muy lejos', 'lejos', 'cerca', 'muy cerca'][v], mapa: v => 2.8 - v * 0.5, al: v => {
              c.plano = v; T.camara(c.PLANO[v], [0, 1.2, 0], 900);
              T.dice(['Diminuta en una plaza enorme: se ve sola.', 'Todavía pequeña entre tanto espacio.', 'Ya se le ve la postura.', 'Tan cerca se ve lo que siente.'][v]);
            } });
            T.toca(c.amiga, () => { c.acompanada = true; c.pintaPlaza(); T.dice('Llega la compañía y aparece el color.'); });
          },
          meta: {
            cumple: c => c.plano === 3 && c.acompanada,
            bien: 'Lejos, se ve sola; cerca, se ve lo que siente; con la amiga llega el color. Nadie dijo «estaba triste»: lo dijo el dibujo.',
            resuelve(c) { c.plano = 3; c.acompanada = true; c.pintaPlaza(); },
          },
        },
      },
      'icf-lc-discontinuo-3': {
        2: {
          invita: 'Esta página mezcla titular, dato, voz y foto sobre lo mismo. Toca la pieza que responde la pregunta de arriba.',
          pon(T, c) {
            c.vista('pagina'); c.elegidaP = -1; c.pintaPag();
            T.camara([0, 8, 6], [0, 0, 0], 700);
            c.piezasP.forEach((p, k) => T.toca(p.obj, () => { c.elegidaP = k; c.pintaPag(); T.dice(k === 2 ? p.hace : `${p.hace} Pero no dice qué significó para alguien.`); }));
          },
          meta: {
            cumple: c => c.elegidaP === 2,
            bien: 'Solo la voz dice qué significó para alguien. El titular da la noticia, el dato dice cuánto y la foto deja ver: cada pieza aporta lo suyo.',
            resuelve(c) { c.elegidaP = 2; c.pintaPag(); },
          },
        },
        8: {
          invita: 'La foto alumbra un barrio, un domingo. Mueve el mando entre las conclusiones: cada una pinta lo que afirma. Deja la que cabe dentro de la luz.',
          pon(T, c) {
            c.vista('ciudad'); c.concl = 1; c.pintaCiudad();
            T.camara([0, 8.5, 8.5], [0, 1, 0], 700);
            T.arrastra(c.mandoC, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Conclusión', texto: v => ['este domingo, aquí', 'toda la ciudad', 'siempre'][v], mapa: v => -1.5 + v * 1.5, al: v => {
              c.concl = v; c.pintaCiudad();
              if (v === 1) T.dice('Salta de un barrio a toda la ciudad: la luz no alcanza.');
              if (v === 2) T.dice('Salta de un día a siempre: la foto es de un solo domingo.');
            } });
          },
          meta: {
            cumple: c => c.concl === 0,
            bien: 'Una foto vale para su momento y su lugar. Lo que salta a toda la ciudad o a siempre dice de más; el pie de foto dice el cuándo y el dónde.',
            resuelve(c) { c.concl = 0; c.pintaCiudad(); },
          },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-estructura.js
// Maqueta 3D del mundo «Estructura del texto» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: engranajes que se mueven cuando cada párrafo trabaja para el anterior, una carpa con postes que sostienen o
// adornan, una pelota que corre según el conector, dominós de una cadena de causas, un muelle donde suenan varias voces y
// una balanza de citas. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  // Persona sencilla: cuerpo y cabeza.
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-estructura'] = {
    titulo: 'La estructura de un texto en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {}, ahora: 0 };
      const nuevo = n => (c.grupos[n] = T.grupo());
      T.cada(t => { c.ahora = t; });

      // --- engranajes: cinco párrafos revueltos; cada uno se encaja después del párrafo para el que trabaja.
      const eng = nuevo('engranajes');
      c.ruedas = [-3.6, -1.8, 0, 1.8, 3.6].map((x, k) => T.toro({ r: 0.62, grosor: 0.2, c: 'gris', en: [x, 0.9, -1.4], dentro: eng, rot: [0, 0, k * 0.3] }));
      c.parr = [
        { t: 'Cuatro de cada diez litros se pierden en tubos rotos', orden: 0 },
        { t: 'En verano faltará agua en los barrios altos', orden: 1 },
        { t: 'Hay que cambiar los tubos viejos', orden: 2 },
        { t: 'Hay quien dice que eso es muy caro', orden: 3 },
        { t: 'Pero perder el agua sale más caro', orden: 4 },
      ];
      const casasE = [[-3.6, 1.6], [0, 2.3], [3.6, 1.6], [-1.8, 2.3], [1.8, 2.3]];
      [4, 1, 3, 0, 2].forEach((o, k) => { const p = c.parr[o]; p.casa = [casasE[k][0], 0.2, casasE[k][1]]; p.obj = ficha(T, p.t, { en: p.casa, dentro: eng, c: 'b', t: [1.6, 0.3, 0.6] }); });
      c.encajados = 0;
      c.pintaEng = () => {
        c.parr.forEach(p => {
          const ok = p.orden < c.encajados;
          T.anima(p.obj, { en: ok ? [-3.6 + p.orden * 1.8, 0.2, -0.2] : p.casa }, 500, { resorte: true });
          T.color(p.obj, ok ? 'd' : 'b');
        });
        c.ruedas.forEach((r, k) => T.color(r, k < c.encajados ? 'c' : 'gris'));
      };
      T.cada(t => c.ruedas.forEach((r, k) => { if (k < c.encajados) r.rotation.z = (k % 2 ? -1 : 1) * t * 0.8; }));

      // --- carpa: la idea es la tela; tres postes, unos la sostienen y otro solo adorna.
      const carpa = nuevo('carpa');
      c.tela = T.cono({ r: 2.6, h: 1.4, c: 'c', en: [0, 3, 0], dentro: carpa, etq: 'la feria ayuda al barrio', etqOff: [0, 1.3, 0] });
      c.postesC = [
        { t: 'da trabajo a los vecinos', sostiene: true, en: [-1.8, 0, 1] },
        { t: 'las carpas son de colores', sostiene: false, en: [1.8, 0, 1] },
        { t: 'con lo que ganan pagan arriendos', sostiene: true, en: [0, 0, -1.8] },
      ].map(p => ({ ...p, fuera: false, obj: T.cilindro({ r: 0.16, h: 2.4, c: 'b', en: [p.en[0], 1.2, p.en[2]], dentro: carpa, etq: p.t, etqOff: [0, -1.5, 0.6] }) }));
      c.pintaCarpa = () => {
        c.postesC.forEach(p => T.anima(p.obj, { en: [p.en[0] * (p.fuera ? 1.9 : 1), 1.2, p.en[2] + (p.fuera ? 1.6 : 0)] }, 420));
        const caen = c.postesC.filter(p => p.sostiene && p.fuera).length;
        T.anima(c.tela, { en: [0, 3 - caen * 0.8, 0], rot: [caen ? 0.25 : 0, 0, 0] }, 600, { resorte: true });
      };

      // --- pelota y conectores: lo esperado está al final de la pista; el conector cambia lo que le pasa en el camino.
      const pista = nuevo('pista');
      T.caja({ t: [9, 0.1, 1.2], c: 'gris', en: [0, 0.05, 0], dentro: pista, opac: 0.6 });
      T.cilindro({ r: 0.04, h: 1.6, c: 'gris', en: [4.2, 0.8, 0], dentro: pista });
      T.caja({ t: [0.02, 0.5, 0.8], c: 'd', en: [4.2, 1.35, 0.4], dentro: pista, etq: 'lo que se esperaba', etqOff: [0, 0.6, 0] });
      c.muro = T.caja({ t: [0.3, 1.2, 1.2], c: 'a', en: [0.4, 0.6, 0], dentro: pista });
      c.tope = T.caja({ t: [0.15, 0.4, 1.2], c: 'b', en: [2.4, 0.2, 0], dentro: pista });
      c.loma = T.esfera({ r: 0.6, c: 'b', en: [0.4, -0.25, 0], esc: [1, 1, 1.4], dentro: pista });
      c.bola = T.esfera({ r: 0.32, c: 'c', en: [-4, 0.35, 0], dentro: pista });
      c.idea = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.mandoP = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 1.9], dentro: pista });
      c.CONEC = [
        { t: 'sin embargo', dice: 'Llovió toda la mañana; sin embargo, el partido se jugó.' },
        { t: 'ahora bien', dice: 'El plan es bueno; ahora bien, solo sirve en verano.' },
        { t: 'aunque', dice: 'Aunque llovió toda la mañana, el partido se jugó.' },
      ];
      c.conec = -1; c.desde = 0; c.probados = new Set();
      c.pintaPista = () => {
        T.ver(c.muro, c.conec === 0); T.ver(c.tope, c.conec === 1); T.ver(c.loma, c.conec === 2);
        c.idea.texto(c.conec < 0 ? 'Elige un conector' : c.CONEC[c.conec].dice);
      };
      // la pelota sale cada vez que cambia el conector: choca y vuelve, frena en el tope o pasa la loma
      T.cada(t => {
        const u = Math.min(1, (t - c.desde) / 2.6);
        let x = -4, y = 0.35;
        if (c.conec === 0) x = u < 0.5 ? -4 + u * 2 * 4 : 0 - (u - 0.5) * 2 * 4;
        if (c.conec === 1) x = -4 + Math.min(1, u * 1.2) * 6;
        if (c.conec === 2) { x = -4 + u * 8; y = 0.35 + Math.max(0, 0.45 - Math.abs(x - 0.4) * 0.5); }
        c.bola.position.set(x, y, 0);
      });

      // --- dominós: cuatro hechos; cada uno tiene que haber provocado el siguiente.
      const dom = nuevo('domino');
      c.fichasD = [
        { t: 'la leche se daña', orden: 2 },
        { t: 'se fue la luz', orden: 0 },
        { t: 'no hay queso fresco', orden: 3 },
        { t: 'la nevera no enfría', orden: 1 },
      ].map((d, k) => {
        const casa = [-3.3 + k * 2.2, 0.75, 2];
        return { ...d, casa, obj: T.caja({ t: [0.35, 1.5, 0.9], c: 'b', en: casa, dentro: dom, redondo: 0.15, etq: d.t, etqOff: [0, 1.05, 0] }) };
      });
      c.caidos = 0;
      c.pintaDom = () => {
        const todos = c.caidos === 4;
        c.fichasD.forEach(d => {
          const ok = d.orden < c.caidos;
          T.anima(d.obj, { en: ok ? [-3 + d.orden * 1.6, todos ? 0.45 : 0.75, -1] : d.casa, rot: [0, 0, todos ? -1.15 : 0] }, todos ? 500 + d.orden * 260 : 500, { resorte: !todos });
          T.color(d.obj, ok ? 'd' : 'b');
        });
      };

      // --- muelle de voces: el narrador, un pescador y la capitanía; cuatro frases buscan a su dueño.
      const muelle = nuevo('muelle');
      T.caja({ t: [9.6, 0.15, 1.4], c: 'gris', en: [0, 0.08, -1.9], dentro: muelle });
      c.duenos = [
        { t: 'narrador', obj: persona(T, { en: [-3.4, 0.15, -1.9], dentro: muelle, c: 'a' }) },
        { t: 'pescador', obj: persona(T, { en: [0, 0.15, -1.9], dentro: muelle, c: 'c' }) },
        { t: 'capitanía', obj: T.caja({ t: [1.4, 1.8, 1.1], c: 'n', en: [3.4, 1.05, -1.9], dentro: muelle }) },
      ];
      c.duenos.forEach(d => T.etiqueta(d.t, { obj: d.obj, off: [0, 2.2, 0], cls: 'eje' }));
      c.frases = [
        { t: 'Llegué al muelle a las seis.', de: 0 },
        { t: '«El mar está bravo».', de: 1 },
        { t: 'Según la capitanía, hoy nadie zarpa.', de: 2 },
        { t: 'Pienso que el pueblo vive del mar.', de: 0 },
      ].map((f, k) => ({ ...f, x: -3.6 + k * 2.4, es: -1, obj: ficha(T, f.t, { en: [-3.6 + k * 2.4, 0.2, 1.7], dentro: muelle, c: 'b', t: [2, 0.3, 0.7] }) }));
      c.lazos = [];
      c.pintaMuelle = () => {
        c.lazos.forEach(l => T.quita(l)); c.lazos = [];
        c.frases.forEach(f => {
          T.color(f.obj, f.es < 0 ? 'b' : 'c');
          if (f.es >= 0) { const d = c.duenos[f.es]; c.lazos.push(T.tubo([[f.x, 0.45, 1.7], [(f.x + d.obj.position.x) / 2, 1.8, 0], [d.obj.position.x, 1.5, -1.9]], { r: 0.04, c: 'd', dentro: muelle, tension: 0.5 })); }
        });
      };

      // --- balanza de citas: el autor defiende una idea y cuelga cada cita del lado en que la usa.
      const bal = nuevo('balanza');
      T.cilindro({ r: 0.12, h: 2.4, c: 'gris', en: [0, 1.2, -0.6], dentro: bal });
      c.brazo = T.grupo({ en: [0, 2.45, -0.6], dentro: bal });
      T.caja({ t: [6.4, 0.12, 0.2], c: 'gris', dentro: c.brazo });
      c.platos = [-3, 3].map(x => T.cilindro({ r: 0.9, h: 0.08, c: 'a', en: [x, -1.1, 0], dentro: c.brazo }));
      c.platos.forEach((p, k) => { T.linea([[p.position.x, 0, 0], [p.position.x, -1.05, 0]], { r: 0.02, c: 'gris', dentro: c.brazo }); T.etiqueta(k ? 'el autor le discute' : 'el autor se apoya', { obj: p, off: [0, -0.5, 0.9], cls: 'eje' }); });
      T.etiqueta('El autor: «La biblioteca del colegio debe seguir abierta».', { obj: c.brazo, off: [0, 1.2, 0], cls: 'grande' });
      c.citas = [
        { t: 'Un concejal: «Las bibliotecas ya sobran»', va: 1 },
        { t: 'Una exalumna: «Ahí aprendí a leer de verdad»', va: 0 },
      ].map((q, k) => ({ ...q, lado: -1, casa: [-1.6 + k * 3.2, 0.2, 2.1], obj: ficha(T, q.t, { en: [-1.6 + k * 3.2, 0.2, 2.1], dentro: bal, c: 'b', t: [2.6, 0.3, 0.7] }) }));
      c.pintaBal = () => {
        const peso = c.citas.reduce((s, q) => s + (q.lado < 0 ? 0 : q.lado ? 1 : -1), 0);
        T.anima(c.brazo, { rot: [0, 0, -peso * 0.12] }, 700, { resorte: true });
        c.citas.forEach(q => T.anima(q.obj, { en: q.lado < 0 ? q.casa : [q.lado ? 3 : -3, 1.55 - (q.lado ? 1 : -1) * peso * 0.35, -0.6] }, 500, { resorte: true }));
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.idea.ver(cual === 'pista');
      };
      c.vista('engranajes');
      return c;
    },

    actos: {
      'icf-lc-estructura-1': {
        4: {
          invita: 'Cinco párrafos quedaron revueltos. Toca primero el que da un dato y luego cada uno que trabaja sobre el anterior: los engranajes giran cuando encajan.',
          pon(T, c) {
            c.vista('engranajes'); c.encajados = 0; c.pintaEng();
            T.camara([0, 7, 8.5], [0, 0.6, 0], 700);
            c.parr.forEach(p => T.toca(p.obj, () => {
              if (p.orden < c.encajados) return;
              if (p.orden === c.encajados) { c.encajados++; c.pintaEng(); T.dice(['Da el dato.', 'Muestra por qué el dato es un problema.', 'Propone algo para el problema.', 'Deja hablar a quien no está de acuerdo con la propuesta.', 'Le responde a esa objeción.'][p.orden]); }
              else T.dice('Ese párrafo trabaja sobre algo que todavía no está. ¿Qué necesita antes?');
            }));
          },
          meta: {
            cumple: c => c.encajados === 5,
            bien: 'Dato, problema, propuesta, objeción y respuesta: cada párrafo se entiende por lo que hace frente al anterior.',
            resuelve(c) { c.encajados = 5; c.pintaEng(); },
          },
        },
        16: {
          invita: 'La tela es la idea; los postes, las oraciones. Toca un poste para sacarlo y mira si la carpa sigue firme. Deja afuera solo lo que no la sostiene.',
          pon(T, c) {
            c.vista('carpa'); c.postesC.forEach(p => { p.fuera = false; }); c.pintaCarpa();
            T.camara([0, 4.5, 9.5], [0, 1.5, 0], 700);
            c.postesC.forEach(p => T.toca(p.obj, () => {
              p.fuera = !p.fuera; c.pintaCarpa();
              if (p.fuera) T.dice(p.sostiene ? 'La tela se cae: esa oración sostiene la idea. Tócala otra vez para ponerla.' : 'La carpa ni se mueve: eso solo adorna.');
            }));
          },
          meta: {
            cumple: c => c.postesC.every(p => p.fuera === !p.sostiene),
            bien: 'El color de las carpas no cambia nada: adorna. El trabajo y los arriendos sí sostienen la idea. La prueba: quítala y mira si la idea sigue igual de firme.',
            resuelve(c) { c.postesC.forEach(p => { p.fuera = !p.sostiene; }); c.pintaCarpa(); },
          },
        },
      },
      'icf-lc-estructura-2': {
        4: {
          invita: 'La pelota va hacia lo que se esperaba. Mueve el mando y prueba los tres conectores: mira cuál la devuelve, cuál la frena y cuál la deja pasar.',
          pon(T, c) {
            c.vista('pista'); c.conec = -1; c.probados = new Set(); c.desde = c.ahora; c.pintaPista();
            T.camara([0, 5.5, 9], [0, 0.8, 0], 700);
            T.arrastra(c.mandoP, { eje: 'x', de: -1, a: 2, paso: 1, valor: -1, nombre: 'Conector', texto: v => (v < 0 ? 'ninguno' : c.CONEC[v].t), mapa: v => -1.5 + v * 1.5, al: v => {
              c.conec = v; c.desde = c.ahora; if (v >= 0) c.probados.add(v); c.pintaPista();
              if (v >= 0) T.dice(['Choca y vuelve: pasó lo contrario de lo esperado.', 'No vuelve, pero se queda corta: le pone un tope.', 'Hay una loma en el camino, pero la pelota llega igual.'][v]);
            } });
          },
          meta: {
            cumple: c => c.probados.size === 3,
            bien: '«Sin embargo» opone: pasa lo contrario. «Ahora bien» no lo niega, le pone un tope. «Aunque» trae un obstáculo que no bastó.',
            resuelve(c) { c.probados = new Set([0, 1, 2]); c.conec = 2; c.pintaPista(); },
          },
        },
        16: {
          invita: 'Cuatro hechos en desorden. Toca primero el que no resulta de ningún otro y luego, uno a uno, el que cada hecho provocó. Si la cadena está bien, caerán todos.',
          pon(T, c) {
            c.vista('domino'); c.caidos = 0; c.pintaDom();
            T.camara([0, 5.5, 9], [0, 0.8, 0], 700);
            c.fichasD.forEach(d => T.toca(d.obj, () => {
              if (d.orden < c.caidos) return;
              if (d.orden === c.caidos) { c.caidos++; c.pintaDom(); if (c.caidos === 4) T.dice('Cada ficha empuja a la siguiente: la cadena cae entera.'); }
              else T.dice('Ese hecho necesita algo que lo provoque antes. ¿Qué tuvo que pasar primero?');
            }));
          },
          meta: {
            cumple: c => c.caidos === 4,
            bien: 'Se fue la luz, la nevera no enfrió, la leche se dañó y no hubo queso fresco. La causa va siempre antes de su resultado.',
            resuelve(c) { c.caidos = 4; c.pintaDom(); },
          },
        },
      },
      'icf-lc-estructura-3': {
        4: {
          invita: 'En este muelle suenan varias voces. Toca cada frase para cambiar de dueño y une cada una con quien la dice. Fíjate en las comillas, en «según» y en «pienso».',
          pon(T, c) {
            c.vista('muelle'); c.frases.forEach(f => { f.es = -1; }); c.pintaMuelle();
            T.camara([0, 6, 9], [0, 0.8, 0], 700);
            c.frases.forEach(f => T.toca(f.obj, () => { f.es = (f.es + 1) % 3; c.pintaMuelle(); }));
          },
          meta: {
            cumple: c => c.frases.every(f => f.es === f.de),
            bien: '«Llegué» y «pienso» son del narrador; las comillas traen al pescador y «según» trae a la capitanía. Una idea sin marca es de quien escribe.',
            resuelve(c) { c.frases.forEach(f => { f.es = f.de; }); c.pintaMuelle(); },
          },
        },
        18: {
          invita: 'El autor cita a dos personas. Toca cada cita para colgarla de un plato: ¿la usa para apoyarse o para discutirle? Mira hacia dónde se inclina la balanza.',
          pon(T, c) {
            c.vista('balanza'); c.citas.forEach(q => { q.lado = -1; }); c.pintaBal();
            T.camara([0, 5, 9.5], [0, 1.4, 0], 700);
            c.citas.forEach(q => T.toca(q.obj, () => { q.lado = q.lado < 0 ? 0 : q.lado === 0 ? 1 : -1; c.pintaBal(); }));
          },
          meta: {
            cumple: c => c.citas.every(q => q.lado === q.va),
            bien: 'Cita al concejal para discutirle: esa idea no es del autor. Cita a la exalumna para apoyarse: su caso sostiene lo que pide. Citar no es estar de acuerdo.',
            resuelve(c) { c.citas.forEach(q => { q.lado = q.va; }); c.pintaBal(); },
          },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-evalua.js
// Maqueta 3D del mundo «Evaluar lo que se lee» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Un puente
// de ideas con pilares (el supuesto es el pilar que no se ve pero sostiene), tres frases que apuntan a una intención, una torre
// de respaldo que tiene que llegar hasta lo que se afirma, cartas con trampas, una ciudad donde se hace una encuesta y escenas
// de valores: dos caminos, una fila, una escuela vista con tres lentes y una plata que se va o vuelve.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g, esc = 1) => {
    const p = T.grupo({ en, dentro: g, esc });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };

  TRES.escenas['icf-lc-evalua'] = {
    titulo: 'Evaluar en 3D: quita pilares del puente, apila respaldo y mira con otros lentes',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. El puente de una idea: sus pilares, escritos o dados por hechos ---
      const pu = grupo('puente');
      T.caja({ t: [10.4, 0.2, 5.6], c: 'n', en: [0, -0.1, 0], dentro: pu, rugoso: 0.9 });
      T.caja({ t: [7.4, 0.12, 4.4], c: 'b3', en: [0, 0.75, 0], dentro: pu, opac: 0.55 });   // el agua: lo que no se escribe queda abajo
      [-4.3, 4.3].forEach(x => T.caja({ t: [1.8, 2.0, 4.4], c: 'c3', en: [x, 1.0, 0], dentro: pu }));
      c.tablero = quieto(T.caja({ t: [7.0, 0.22, 1.6], c: 'c', en: [0, 2.1, 0], dentro: pu, redondo: 0.1 }));
      c.idea = T.etiqueta('', { obj: c.tablero, off: [0, 0.65, 0], cls: 'grande' });
      c.estado = T.etiqueta('', { obj: c.tablero, off: [0, 1.5, 0] });
      c.pintaPuente = () => {
        const cae = c.quitado >= 0 && c.pilares[c.quitado].sup;
        T.anima(c.tablero, { en: [0, cae ? 1.1 : 2.1, 0], rot: [0, 0, cae ? 0.32 : 0], c: cae ? 'bad' : 'c' }, 700, { resorte: !cae });
        c.pilares.forEach((p, k) => T.anima(p.o, { en: [p.x, k === c.quitado ? -0.4 : 1.0, 0.2] }, 600));
        c.estado.texto(c.quitado < 0 ? 'Toca un pilar para quitarlo' : cae ? 'Sin ese pilar, la idea se cae' : 'Sin ese pilar, la idea aguanta');
      };
      // pilares del acto: escritos (arriba del agua, no se quitan) o no escritos (bajo el agua)
      c.ponPuente = (T, idea, lista) => {
        c.idea.texto(idea); c.quitado = -1;
        c.pilares = lista.map((p, k) => {
          const x = -2.4 + k * 2.4;
          const o = quieto(T.cilindro({ r: 0.34, h: 2.0, c: p.escrito ? 'c3' : 'a', en: [x, 1.0, 0.2], etq: (p.escrito ? 'escrito: ' : 'no escrito: ') + p.t, etqOff: [0, k % 2 ? -0.75 : 0.25, 1.1] }));
          const pil = { ...p, o, x };
          T.toca(o, () => {
            if (p.escrito) { T.dice('Esta está escrita en el texto: es una premisa, no algo que se da por hecho.'); return; }
            c.quitado = c.quitado === k ? -1 : k; c.pintaPuente();
          });
          return pil;
        });
        c.pintaPuente();
      };

      // --- 2. Tres frases y la intención de todo el texto ---
      const it = grupo('intencion'); mesa(it);
      c.centro = T.cilindro({ r: 0.9, h: 0.5, c: 'n1', en: [0, 0.25, -0.6], dentro: it });
      c.intEtq = T.etiqueta('', { obj: c.centro, off: [0, 1.0, 0], cls: 'grande' });
      c.frasesI = [
        { t: 'Sirve solo lo que vas a comer.', hace: 'invita a hacer algo', x: -3.4, z: 1.4 },
        { t: 'Aquí se bota media olla de arroz a la semana.', hace: 'informa con un dato', x: 0, z: 2.2 },
        { t: 'Mientras tanto, el vecino se acuesta sin cenar.', hace: 'busca que sientas', x: 3.4, z: 1.4 },
      ].map(f => ({ ...f, o: T.caja({ t: [2.9, 0.4, 0.8], c: 'a1', en: [f.x, 0.2, f.z], dentro: it, redondo: 0.2, etq: f.t, etqOff: [0, 0.45, 0.3] }),
        r: T.flecha([f.x * 0.8, 0.5, f.z * 0.8], [f.x * 0.25, 0.5, -0.6 + (f.z + 0.6) * 0.35], { c: 'oro', r: 0.05, dentro: it }) }));
      c.pintaInt = () => {
        c.frasesI.forEach((f, k) => { T.color(f.o, c.luz.has(k) ? 'c' : 'a1'); T.ver(f.r, c.luz.has(k)); });
        T.color(c.centro, c.luz.size === 3 ? 'oro' : 'n1');
        c.intEtq.texto(c.luz.size === 3 ? 'Todo junto: que no desperdicies comida' : 'Intención del texto: ¿?');
      };

      // --- 3. Torre de respaldo y plataforma de lo que se afirma ---
      const to = grupo('torre'); mesa(to);
      c.plat = T.caja({ t: [3.4, 0.2, 2.0], c: 'c', en: [1.6, 3.2, -0.4], dentro: to });
      c.platEtq = T.etiqueta('', { obj: c.plat, off: [0, 0.55, 0], cls: 'grande' });
      c.hueco = T.caja({ t: [0.08, 1, 0.08], c: 'bad', en: [-0.2, 2, -0.4], dentro: to });
      c.alto = () => 0.2 + c.resp.reduce((s, r) => s + (r.puesto ? r.h : 0), 0);
      c.pintaTorre = () => {
        const y = c.niveles ? c.niveles[c.nivel] : c.platY;
        T.anima(c.plat, { en: [1.6, y, -0.4] }, 600);
        c.platEtq.texto(c.niveles ? c.dichos[c.nivel] : c.dicho);
        let a = 0.2;
        c.resp.forEach(r => { if (r.puesto) { T.anima(r.o, { en: [-0.2, a + r.h / 2, -0.4] }, 500); a += r.h; } else T.anima(r.o, { en: r.casa }, 500); });
        const falta = y - 0.1 - a;
        T.ver(c.hueco, falta > 0.05);
        c.hueco.scale.y = Math.max(0.01, falta); c.hueco.position.y = a + Math.max(0.01, falta) / 2;
      };
      c.ponResp = (T, lista) => {
        c.resp = lista.map((r, k) => {
          const casa = [-3.8, r.h / 2, 0.8 + k * 1.0];
          const o = quieto(T.caja({ t: [1.6, r.h, 0.9], c: r.c || 'b', en: r.fijo ? [-0.2, 0.2 + r.h / 2, -0.4] : casa, etq: r.t, etqOff: r.fijo ? [-2.2, 0, 0.5] : [0, 0, 0.6] }));
          const it = { ...r, o, casa, puesto: !!r.fijo };
          if (!r.fijo) T.toca(o, () => { it.puesto = !it.puesto; c.pintaTorre(); });
          return it;
        });
        c.pintaTorre();
      };

      // --- 4. Cartas con trampas: se voltean y dicen su nombre ---
      const tr = grupo('trampas'); mesa(tr);
      T.linea([[-4.6, 3.4, -0.8], [4.6, 3.4, -0.8]], { r: 0.03, c: 'gris', dentro: tr });
      c.trampas = [
        ['«Siempre se ha hecho así»', 'Costumbre: lo viejo no prueba lo bueno'],
        ['«No le hagas caso: es un niño»', 'Ataque: habla de quien lo dice'],
        ['«O estudias medicina o fracasas»', 'Falsa elección: hay más salidas'],
        ['«Es natural, así que es sano»', 'Natural no es lo mismo que sano'],
      ].map(([a, b], k) => {
        const o = quieto(T.caja({ t: [2.0, 1.4, 0.08], c: 'a1', en: [-3.45 + k * 2.3, 2.5, -0.8], dentro: tr, redondo: 0.1 }));
        return { a, b, o, e: T.etiqueta(a, { obj: o, off: [0, (k % 2 ? -1.3 : 1.15), 0.2] }) };
      });
      c.pintaTr = () => c.trampas.forEach((t, k) => {
        const v = c.vueltas.has(k);
        T.anima(t.o, { rot: [0, v ? Math.PI : 0, 0], c: v ? 'b' : 'a1' }, 600);
        t.e.texto(v ? t.b : t.a);
      });

      // --- 5. Ciudad y encuesta: ¿la muestra se parece al todo? ---
      const ci = grupo('ciudad'); mesa(ci);
      c.zonas = [
        { n: 'gimnasio', x: -3.3, gente: 6, hace: 6 },
        { n: 'cancha', x: 0, gente: 8, hace: 6 },
        { n: 'plaza', x: 3.3, gente: 10, hace: 5 },
      ];
      c.zonas.forEach(z => {
        const base = T.caja({ t: [2.8, 0.12, 2.2], c: 'n1', en: [z.x, 0.06, -1.1], dentro: ci, etq: z.n, etqOff: [0, -0.1, 1.4] });
        for (let k = 0; k < z.gente; k++) T.cilindro({ r: 0.15, h: 0.55, c: k < z.hace ? 'b' : 'gris', en: [z.x - 1.0 + (k % 4) * 0.66, 0.4, -1.8 + Math.floor(k / 4) * 0.6], dentro: ci });
        z.base = base;
      });
      for (let k = 0; k < 16; k++) T.cilindro({ r: 0.15, h: 0.55, c: k < 3 ? 'b' : 'gris', en: [-4.2 + (k % 8) * 1.2, 0.28, 1.2 + Math.floor(k / 8) * 0.8], dentro: ci });
      c.encuesta = T.toro({ r: 1.55, grosor: 0.06, c: 'oro', en: [c.zonas[0].x, 0.15, -1.1], rot: [Math.PI / 2, 0, 0], dentro: ci });
      c.resEtq = T.etiqueta('', { obj: c.encuesta, off: [0, 2.2, 0], cls: 'grande' });
      T.etiqueta('En toda la ciudad, 20 de 40 hacen ejercicio: 50 %', { obj: c.zonas[1].base, off: [0, 0, 3.2] });
      c.pintaCi = () => {
        const z = c.zonas[c.lugar];
        c.resEtq.texto(`Muestra en ${z.n}: ${Math.round(z.hace / z.gente * 100)} % hace ejercicio`);
        T.color(c.encuesta, z.hace / z.gente === 0.5 ? 'c' : 'oro');
      };

      // --- 6. Dos caminos: lo que cada quien pone primero ---
      const ca = grupo('caminos'); mesa(ca);
      c.puertas = [['cerca de casa, gana menos', -3.4], ['lejos, gana más', 3.4]].map(([t, x]) => T.caja({ t: [1.6, 2.4, 0.2], c: 'c3', en: [x, 1.2, -1.6], dentro: ca, etq: t, etqOff: [0, 1.6, 0] }));
      c.gente = [['Ana', -3.4, 'c'], ['Pedro', 3.4, 'a']].map(([n, x, col]) => ({ n, o: quieto(persona(T, [x, 0, 0.2], col, ca)) }));
      c.valores = ['¿qué pone primero?', 'la familia', 'el ingreso'];
      c.gente.forEach(p => { p.e = T.etiqueta('', { obj: p.o, off: [0, 2.2, 0], cls: 'grande' }); });
      c.pintaCa = () => c.gente.forEach((p, k) => p.e.texto(`${p.n}: ${c.valores[c.val[k]]}`));

      // --- 7. Una fila frente al único computador ---
      const fi = grupo('fila'); mesa(fi);
      const pc = T.grupo({ en: [3.8, 0, -1.2], dentro: fi });
      T.caja({ t: [1.4, 0.9, 0.12], c: 'n1', en: [0, 1.3, 0], dentro: pc });
      T.caja({ t: [1.6, 0.7, 1.0], c: 'gris', en: [0, 0.35, 0], dentro: pc });
      // llegada (1 = la primera) y urgencia de la tarea (hojas que carga)
      c.alumnos = [[1, 0], [2, 3], [3, 1], [4, 0], [5, 2]].map(([lleg, urg], k) => {
        const o = persona(T, [0, 0, 0], ['a', 'b', 'c', 'a3', 'b3'][k], fi, 0.8);
        for (let h = 0; h < urg; h++) T.caja({ t: [0.4, 0.06, 0.3], c: 'blanco', en: [0.35, 0.7 + h * 0.08, 0.25], dentro: o });
        T.etiqueta(`llegó ${lleg}.º`, { obj: o, off: [0, -0.25, 0.5], cls: 'num' });
        return { o, lleg, urg };
      });
      c.reglas = ['Primero, quien llegó antes', 'Primero, la tarea más urgente', 'Cada quien elige su hora'];
      c.reglaEtq = T.etiqueta('', { obj: pc, off: [-3.8, 2.6, 0], cls: 'grande' });
      c.pintaFi = () => {
        const orden = c.alumnos.map((a, k) => k).sort((i, j) => c.regla === 1 ? c.alumnos[j].urg - c.alumnos[i].urg || c.alumnos[i].lleg - c.alumnos[j].lleg : c.alumnos[i].lleg - c.alumnos[j].lleg);
        orden.forEach((k, i) => T.anima(c.alumnos[k].o, { en: c.regla === 2 ? [-4 + k * 1.7, 0, 1.4 - (k % 2) * 1.2] : [2.4 - i * 1.4, 0, -0.8] }, 700));
        c.reglaEtq.texto(c.reglas[c.regla]);
      };

      // --- 8. La misma escuela con tres lentes ---
      const le = grupo('lentes'); mesa(le);
      T.caja({ t: [3.0, 1.8, 1.6], c: 'a1', en: [0, 0.9, -1.8], dentro: le });
      T.cono({ r: 1.4, h: 0.8, c: 'a3', en: [0, 2.2, -1.8], dentro: le });
      c.vistaG = [T.grupo({ dentro: le }), T.grupo({ dentro: le }), T.grupo({ dentro: le })];
      c.cubos = [0, 1, 2, 3, 4, 5].map(k => T.caja({ t: [0.5, 0.5, 0.5], c: 'gris', en: [-4 + k * 1.6, 0.45, 0.8], dentro: c.vistaG[0] }));
      T.caja({ t: [9.6, 0.15, 0.7], c: 'n1', en: [0, 0.1, 0.8], dentro: c.vistaG[0] });
      [0.5, 1.2, 0.8, 1.6, 0.3, 1.0].forEach((h, k) => { T.cilindro({ r: 0.06, h, c: 'c3', en: [-3.5 + k * 1.4, h / 2, 1.0], dentro: c.vistaG[1] }); T.esfera({ r: 0.25 + h * 0.1, c: ['d', 'c', 'd1'][k % 3], en: [-3.5 + k * 1.4, h + 0.1, 1.0], dentro: c.vistaG[1] }); });
      [-4.2, 4.2].forEach(x => T.caja({ t: [0.12, 1.0, 1.4], c: 'blanco', en: [x, 0.5, 1.0], dentro: c.vistaG[2] }));
      T.caja({ t: [1.6, 0.7, 0.12], c: 'n1', en: [0, 0.8, 1.8], dentro: c.vistaG[2], etq: '3 – 1', etqOff: [0, 0, 0.2] });
      c.lentes = [['fábrica', 'produce alumnos iguales', 'que cada uno es distinto'], ['jardín', 'cada uno crece a su paso', 'que también hay metas comunes'], ['cancha', 'alguien gana y alguien pierde', 'que se puede aprender juntos']];
      c.lenteEtq = T.etiqueta('', { obj: c.vistaG[0], off: [0, 3.6, -1.8], cls: 'grande' });
      c.lenteEtq2 = T.etiqueta('', { obj: c.vistaG[0], off: [0, 2.9, 2.2] });
      T.cada(t => { if (le.visible && c.lente === 0) c.cubos.forEach((q, k) => { q.position.x = -4.6 + ((t * 0.6 + k * 1.6) % 9.6); }); });
      c.pintaLe = () => {
        c.vistaG.forEach((g, k) => T.ver(g, k === c.lente));
        const [n, dest, esc] = c.lentes[c.lente];
        c.lenteEtq.texto(`La escuela es una ${n}`); c.lenteEtq2.texto(`Destaca: ${dest} · Calla: ${esc}`);
      };

      // --- 9. Gasto o inversión: la misma plata vista con dos palabras ---
      const pl = grupo('plata'); mesa(pl);
      c.bibl = T.grupo({ en: [2.8, 0, -1.2], dentro: pl });
      T.caja({ t: [2.4, 1.6, 1.4], c: 'c3', en: [0, 0.8, 0], dentro: c.bibl });
      [-0.6, 0, 0.6].forEach((x, k) => T.caja({ t: [0.35, 0.9, 0.1], c: ['a', 'd', 'b'][k], en: [x, 0.9, 0.75], dentro: c.bibl }));
      T.etiqueta('biblioteca', { obj: c.bibl, off: [0, 2.1, 0] });
      for (let k = 0; k < 5; k++) T.cilindro({ r: 0.4, h: 0.1, c: 'oro', en: [-2.8, 0.06 + k * 0.11, -0.6], dentro: pl });
      c.monedas = [0, 1, 2, 3, 4, 5].map(() => T.cilindro({ r: 0.3, h: 0.08, c: 'oro', en: [-2.8, 0.8, -0.6], dentro: pl }));
      c.arbol = T.grupo({ en: [-2.8, 0, 1.6], dentro: pl });
      T.cilindro({ r: 0.1, h: 1.0, c: 'n1', en: [0, 0.5, 0], dentro: c.arbol });
      T.esfera({ r: 0.6, c: 'd', en: [0, 1.3, 0], dentro: c.arbol });
      c.palEtq = T.etiqueta('', { obj: c.bibl, off: [-2.8, 3.2, 0.6], cls: 'grande' });
      T.cada(t => {
        if (!pl.visible) return;
        c.monedas.forEach((q, k) => {
          const u = (t * 0.25 + k / 6) % 1;
          if (c.palabra === 0) { q.position.set(-2.8 + u * 8, 0.9 - Math.max(0, u - 0.8) * 6, -0.6 + u * 0.6); }
          else { const s = Math.sin(u * Math.PI); q.position.set(-2.8 + s * 5.6, 0.9 + s * 1.4, -0.6 - s * 0.6); }
        });
      });
      c.pintaPl = () => {
        T.ver(c.arbol, c.palabra === 1);
        c.palEtq.texto(c.palabra === 0 ? '«Gasto»: plata que se va' : '«Inversión»: plata que vuelve con ganancia');
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-evalua-1': {
        0: {
          invita: 'El puente lleva al consejo «Lleva el paraguas». Toca los pilares para quitarlos, uno a la vez, y busca el que hace caer la idea.',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Lleva el paraguas', [{ t: 'el paraguas es azul' }, { t: 'va a llover', sup: true }, { t: 'hoy es martes' }]);
          },
          meta: { cumple: c => c.quitado === 1, bien: 'Nadie escribió «va a llover», pero sin eso el consejo no tiene sentido: es un supuesto.', resuelve(c) { c.quitado = 1; c.pintaPuente(); } },
        },
        2: {
          invita: 'Otro puente: «Pongamos más bancas para que vaya más gente al parque». Quita los pilares uno a uno y busca el que, al faltar, tumba la idea.',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Más bancas para que vaya más gente', [{ t: 'el parque tiene árboles' }, { t: 'las bancas son de madera' }, { t: 'a la gente le gusta sentarse allí', sup: true }]);
          },
          meta: { cumple: c => c.quitado === 2, bien: 'Si a nadie le gustara sentarse en el parque, más bancas no atraerían a nadie. La prueba del supuesto: niégalo y mira si la idea aguanta.', resuelve(c) { c.quitado = 2; c.pintaPuente(); } },
        },
        4: {
          invita: 'Toca las tres frases de este texto, una por una, y mira hacia dónde apuntan. ¿Qué quiere lograr el texto completo?',
          pon(T, c) {
            c.muestra('intencion'); c.luz = new Set(); c.pintaInt(); T.camara([0, 6.5, 9], [0, 0.6, 0.4], 700);
            c.frasesI.forEach((f, k) => T.toca(f.o, () => { c.luz.add(k); c.pintaInt(); T.dice(`Esta frase ${f.hace}.`); }));
          },
          meta: { cumple: c => c.luz.size === 3, bien: 'Una invita, otra informa y otra conmueve, pero todas sirven a lo mismo: que no desperdicies comida. La intención es del texto completo.', resuelve(c) { c.luz = new Set([0, 1, 2]); c.pintaInt(); } },
        },
        8: {
          invita: 'Aquí hay pilares escritos y no escritos. Toca los pilares para quitarlos. ¿Cuál no está escrito y aun así sostiene la propuesta?',
          pon(T, c) {
            c.muestra('puente'); T.camara([0, 5.5, 9.5], [0, 1.3, 0], 700);
            c.ponPuente(T, 'Hay que abrir otra fila en la cafetería', [{ t: 'al almuerzo hay mucha gente', escrito: true }, { t: 'otra fila atiende más rápido', sup: true }, { t: 'la cafetería tiene ventanas' }]);
          },
          meta: { cumple: c => c.quitado === 1, bien: 'La premisa está escrita; el supuesto no: si otra fila no atendiera más rápido, la propuesta se caería.', resuelve(c) { c.quitado = 1; c.pintaPuente(); } },
        },
      },
      'icf-lc-evalua-2': {
        0: {
          invita: 'Alguien afirma «Esta es la mejor arepa del barrio». Toca los bloques de respaldo para apilarlos y lleva la torre hasta la plataforma.',
          pon(T, c) {
            c.muestra('torre'); c.niveles = null; c.platY = 3.3; c.dicho = 'La mejor arepa del barrio'; T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
            c.ponResp(T, [{ t: 'A mí me gusta', h: 0.3 }, { t: 'Mi primo dice que es rica', h: 0.3 }, { t: 'Probamos todas las del barrio con 10 vecinos', h: 3.0, c: 'c' }]);
          },
          meta: { cumple: c => c.alto() >= 3.2, bien: 'Un gusto no alcanza para decir «la mejor». Comparar todas con varias personas sí se acerca: el respaldo llega a lo que se afirma.', resuelve(c) { c.resp.forEach(r => { r.puesto = true; }); c.pintaTorre(); } },
        },
        2: {
          invita: 'El respaldo es fijo: 12 personas tomaron té y durmieron mejor. Mueve el mando de lo que se afirma hasta que la plataforma quede sobre la torre, sin hueco.',
          pon(T, c) {
            c.muestra('torre'); c.niveles = [1.3, 2.4, 3.5]; c.nivel = 2; T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
            c.dichos = ['Estas 12 personas durmieron mejor', 'El té ayuda a dormir a la mayoría', 'El té hace dormir mejor a todo el mundo'];
            c.ponResp(T, [{ t: '12 personas tomaron té y durmieron mejor', h: 1.0, fijo: true }]);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [4.2, 1.3, -0.4] });
            T.arrastra(marca, { eje: 'y', de: 0, a: 2, paso: 1, valor: 2, nombre: 'Se afirma', texto: v => ['estas 12', 'la mayoría', 'todo el mundo'][v], mapa: v => c.niveles[v], al: v => { c.nivel = v; c.pintaTorre(); } });
          },
          meta: { cumple: c => c.nivel === 0, bien: 'Doce personas alcanzan para hablar de esas doce. Para más haría falta saber quiénes eran y compararlas con quien no tomó té.', resuelve(c) { c.nivel = 0; c.pintaTorre(); } },
        },
        4: {
          invita: 'Estas frases tienen una trampa escondida. Toca cada carta para voltearla y lee el nombre de su trampa.',
          pon(T, c) {
            c.muestra('trampas'); c.vueltas = new Set(); c.pintaTr(); T.camara([0, 4, 9], [0, 2.3, 0], 700);
            c.trampas.forEach((t, k) => T.toca(t.o, () => { c.vueltas.has(k) ? c.vueltas.delete(k) : c.vueltas.add(k); c.pintaTr(); }));
          },
          meta: { cumple: c => c.vueltas.size === 4, bien: 'La costumbre, el ataque a la persona, la falsa elección y lo «natural» parecen razones, pero no sostienen nada.', resuelve(c) { c.vueltas = new Set([0, 1, 2, 3]); c.pintaTr(); } },
        },
        8: {
          invita: 'Una encuesta pregunta quién hace ejercicio. Arrastra el aro dorado a otro lugar de la ciudad y compara su resultado con el de toda la ciudad.',
          pon(T, c) {
            c.muestra('ciudad'); c.lugar = 0; c.pintaCi(); T.camara([0, 8, 8], [0, 0.3, 0], 700);
            T.arrastra(c.encuesta, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Se pregunta en', texto: v => c.zonas[v].n, mapa: v => c.zonas[v].x, al: v => { c.lugar = v; c.pintaCi(); } });
          },
          meta: { cumple: c => c.lugar === 2, bien: 'A la salida del gimnasio casi todos hacen ejercicio: esa muestra no representa. La plaza se parece a la ciudad completa.', resuelve(c) { c.lugar = 2; c.pintaCi(); } },
        },
      },
      'icf-lc-evalua-3': {
        0: {
          invita: 'Ana y Pedro eligieron trabajos distintos. Mira la puerta de cada uno y toca a cada persona hasta ponerle lo que pone primero.',
          pon(T, c) {
            c.muestra('caminos'); c.val = [0, 0]; c.pintaCa(); T.camara([0, 5, 9], [0, 1.2, 0], 700);
            c.gente.forEach((p, k) => T.toca(p.o, () => { c.val[k] = c.val[k] % 2 + 1; c.pintaCa(); }));
          },
          meta: { cumple: c => c.val[0] === 1 && c.val[1] === 2, bien: 'Ana pone primero a su familia y Pedro el ingreso. Ninguno miente: valoran cosas distintas, y se nota en lo que eligen.', resuelve(c) { c.val = [1, 2]; c.pintaCa(); } },
        },
        2: {
          invita: 'Hay un solo computador y cinco estudiantes. Mueve el mando de la regla y mira cómo cambia la fila. Deja la regla que pone de primeras a quien más lo necesita.',
          pon(T, c) {
            c.muestra('fila'); c.regla = 0; c.pintaFi(); T.camara([0, 6, 9], [0, 0.8, -0.2], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Regla', texto: v => ['llegada', 'necesidad', 'libertad'][v], mapa: v => -4.4 + v * 1.4, al: v => { c.regla = v; c.pintaFi(); } });
          },
          meta: { cumple: c => c.regla === 1, bien: 'Cada regla pone algo primero: el orden de llegada, la necesidad o la libertad. Nadie dijo la palabra: se nota en lo que pide.', resuelve(c) { c.regla = 1; c.pintaFi(); } },
        },
        4: {
          invita: 'Es la misma escuela. Mueve el mando para mirarla con los tres lentes y lee qué destaca y qué calla cada uno.',
          pon(T, c) {
            c.muestra('lentes'); c.lente = 0; c.vistas = new Set([0]); c.pintaLe(); T.camara([0, 6, 9], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lente', texto: v => c.lentes[v][0], mapa: v => -4.4 + v * 1.4, al: (v, de) => { c.lente = v; if (de !== 'ini') c.vistas.add(v); c.pintaLe(); } });
          },
          meta: { cumple: c => c.vistas.size === 3, bien: 'Fábrica, jardín o cancha: cada imagen destaca algo y esconde lo demás. La imagen delata cómo ve el autor la escuela.', resuelve(c) { c.vistas = new Set([0, 1, 2]); c.lente = 2; c.pintaLe(); } },
        },
        8: {
          invita: 'Es la misma plata para las bibliotecas. Cambia la palabra con el mando y mira qué pasa con las monedas en cada caso.',
          pon(T, c) {
            c.muestra('plata'); c.palabra = 0; c.vistas = new Set([0]); c.pintaPl(); T.camara([0, 5.5, 9], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-1, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Palabra', texto: v => ['gasto', 'inversión'][v], mapa: v => -1 + v * 2, al: (v, de) => { c.palabra = v; if (de !== 'ini') c.vistas.add(v); c.pintaPl(); } });
          },
          meta: { cumple: c => c.vistas.size === 2, bien: '«Gasto» hace ver una carga que se va; «inversión», algo que vuelve con beneficios. La palabra escogida delata la mirada del autor.', resuelve(c) { c.vistas = new Set([0, 1]); c.palabra = 1; c.pintaPl(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-filosofico.js
// Maqueta 3D del mundo «Textos filosóficos» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Una máquina de
// datos junto a una mesa de diálogo, piedras con preguntas, una escalera de la discusión, una cápsula para un experimento
// mental, un letrero que cae con un contraejemplo, el aro de un concepto, un estante de información, un círculo para separar
// ejemplo y analogía, una definición que se ajusta y la palabra «pobre» redefinida. Cada acto muestra uno de los montajes.
(() => {
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.3, r2: 0.4, h: 1.0, c, en: [0, 0.5, 0], dentro: p });
    T.esfera({ r: 0.28, c: 'a1', en: [0, 1.3, 0], dentro: p });
    return p;
  };
  // Un bicho que vuela: cuerpo y dos alas que aletean.
  const volador = (T, en, c, g, k) => {
    const v = T.grupo({ en, dentro: g });
    T.esfera({ r: 0.3, c, dentro: v, esc: [1.4, 0.8, 0.8] });
    const alas = [-1, 1].map(s => T.caja({ t: [0.5, 0.04, 0.35], c, en: [0, 0.1, s * 0.3], dentro: v }));
    T.cada(t => { if (v.parent && v.parent.visible) { const a = Math.sin(t * 6 + k) * 0.6; alas[0].rotation.x = -a; alas[1].rotation.x = a; v.position.y = en[1] + Math.sin(t * 1.3 + k) * 0.15; } });
    return v;
  };

  TRES.escenas['icf-lc-filosofico'] = {
    titulo: 'Filosofía en 3D: prueba preguntas, ajusta definiciones y busca contraejemplos',
    camara: { en: [0, 7, 9.5], mira: [0, 1, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Máquina de datos y mesa de diálogo ---
      const md = grupo('maquina'); mesa(md);
      c.maq = T.caja({ t: [2.2, 1.6, 1.4], c: 'n1', en: [-2.8, 0.8, -1.2], dentro: md, redondo: 0.1, etq: 'máquina de datos', etqOff: [0, 1.4, 0] });
      c.pantalla = T.caja({ t: [1.4, 0.6, 0.05], c: 'b3', en: [-2.8, 1.0, -0.47], dentro: md });
      c.pantEtq = T.etiqueta('', { obj: c.pantalla, off: [0, 0, 0.2], cls: 'num' });
      c.dialogo = T.cilindro({ r: 1.2, h: 0.12, c: 'c3', en: [2.8, 0.9, -1.0], dentro: md, etq: 'mesa de diálogo', etqOff: [0, 1.5, 0] });
      T.cilindro({ r: 0.12, h: 0.9, c: 'gris', en: [2.8, 0.45, -1.0], dentro: md });
      [0, 2.1, 4.2].forEach(a => persona(T, [2.8 + Math.cos(a) * 1.8, 0, -1.0 + Math.sin(a) * 1.4], 'a', md).scale.setScalar(0.7));
      c.pregs = [['¿Cuánto cuesta el pasaje del bus?', true], ['¿Es justo que todos paguen igual?', false]].map(([t, dato], k) => {
        const casa = [-1.2 + k * 2.4, 0.4, 1.9];
        return { t, dato, casa, o: quieto(T.esfera({ r: 0.4, c: 'b', en: casa, dentro: md, etq: t, etqOff: [0, 0.75, 0] })) };
      });
      c.pintaMd = () => {
        c.pregs.forEach((p, k) => T.anima(p.o, { en: !c.probadas.has(k) ? p.casa : p.dato ? [-2.8, 1.9, -1.2] : [2.8, 1.35, -1.0] }, 700));
        const ult = c.pregs[c.ultima];
        c.pantEtq.texto(!ult ? '…' : ult.dato ? 'tarifa: 3.000 pesos' : 'sin dato que lo cierre');
      };

      // --- 2. Piedras con preguntas: ¿un dato las cierra? ---
      const pp = grupo('preguntas'); mesa(pp);
      c.piedras = [
        ['¿Cuánto mide esta mesa?', false, 'Se contesta con un metro.'],
        ['¿Qué hace que algo sea una mesa?', true, 'Ningún metro la cierra: hay que pensar qué entendemos por mesa.'],
        ['¿Cuántos goles hubo?', false, 'Se contesta mirando el marcador.'],
        ['¿Qué es ganar limpio?', true, 'Pregunta qué significa una idea: ningún dato la cierra.'],
      ].map(([t, fil, dice], k) => ({ t, fil, dice, o: quieto(T.caja({ t: [1.2, 0.6, 1.0], c: 'gris', en: [-3.6 + k * 2.4, 0.3, -0.6 + (k % 2) * 1.4], dentro: pp, redondo: 0.45, etq: t, etqOff: [0, 0.65, 0.3] })) }));
      c.pintaPp = () => c.piedras.forEach((p, k) => T.anima(p.o, { en: [-3.6 + k * 2.4, c.marcadas.has(k) ? 0.7 : 0.3, -0.6 + (k % 2) * 1.4], c: c.marcadas.has(k) ? 'c' : 'gris' }, 400));

      // --- 3. Escalera de la discusión: pregunta, intento, objeción, nueva respuesta ---
      const es = grupo('escalera'); mesa(es);
      c.peld = [['Pregunta: ¿qué es un amigo?', 'a'], ['Intento: alguien con quien pasas tiempo', 'b'], ['Objeción: con el cajero también pasas tiempo', 'oro'], ['Nueva: alguien a quien le importa tu bien', 'c']]
        .map(([t, col], k) => T.caja({ t: [2.4, 0.5 + k * 0.5, 1.4], c: col, en: [-3.6 + k * 2.4, (0.5 + k * 0.5) / 2, -0.6], dentro: es, etq: t, etqOff: [0, (0.5 + k * 0.5) / 2 + 0.5, 0.7 + (k % 2) * 0.5] }));
      c.pintaEs = () => c.peld.forEach((p, k) => {
        T.ver(p, k <= c.paso);
        if (k === 1) T.anima(p, { rot: [0, 0, c.paso >= 2 ? -0.5 : 0], c: c.paso >= 2 ? 'gris' : 'b' }, 600, { resorte: c.paso < 2 });
      });

      // --- 4. Cápsula para un experimento mental ---
      const cp = grupo('capsula'); mesa(cp);
      c.capsula = quieto(T.cilindro({ r: 1.0, h: 2.6, c: 'b1', en: [1.6, 1.3, -1.0], dentro: cp, opac: 0.35 }));
      T.cilindro({ r: 1.1, h: 0.2, c: 'n1', en: [1.6, 0.1, -1.0], dentro: cp });
      T.etiqueta('máquina de experiencias: vives una vida perfecta, pero imaginada', { obj: c.capsula, off: [0, 1.8, 0] });
      c.viajero = persona(T, [-2.4, 0, 0.6], 'a', cp);
      c.burbujas = T.particulas(14, { r: 0.08, c: 'oro', brillo: true, dentro: cp, ini: () => [1.6, 1, -1], mueve: (q, t, k) => { const u = (t * 0.3 + k / 14) % 1; q.set(1.6 + Math.cos(k * 2.4 + t) * 0.6, 0.3 + u * 2.2, -1.0 + Math.sin(k * 2.4 + t) * 0.6); } });
      c.preguntaCp = T.etiqueta('', { obj: c.capsula, off: [0, 2.6, 0], cls: 'grande' });
      c.pintaCp = () => {
        T.anima(c.viajero, { en: c.dentro ? [1.6, 0.2, -1.0] : [-2.4, 0, 0.6] }, 900);
        T.ver(c.burbujas, c.dentro); T.brillo(c.capsula, c.dentro, 'oro');
        c.preguntaCp.texto(c.dentro ? '¿Te quedarías ahí toda la vida?' : '');
      };

      // --- 5. Un letrero general y cosas que vuelan ---
      const le = grupo('letrero'); mesa(le);
      c.postes = [-2.4, 2.4].map(x => T.cilindro({ r: 0.08, h: 3.0, c: 'gris', en: [x, 1.5, -1.6], dentro: le }));
      c.letrero = quieto(T.caja({ t: [5.0, 0.8, 0.1], c: 'a1', en: [0, 2.7, -1.6], dentro: le, etq: '«Todo lo que vuela es un ave»', etqOff: [0, 0, 0.2] }));
      c.vuelan = [['paloma', 'gris', true], ['colibrí', 'c', true], ['loro', 'd', true], ['murciélago', 'n1', false]]
        .map(([n, col, ave], k) => ({ n, ave, o: quieto(volador(T, [-3.6 + k * 2.4, 1.2, 1.0], col, le, k)) }));
      c.vuelan.forEach(v => T.etiqueta(v.n, { obj: v.o, off: [0, 0.6, 0] }));
      c.pintaLe = () => {
        T.anima(c.letrero, c.caida ? { en: [0, 0.3, -1.2], rot: [-1.2, 0, 0.35], c: 'gris' } : { en: [0, 2.7, -1.6], rot: [0, 0, 0], c: 'a1' }, 800);
        c.vuelan.forEach((v, k) => T.color(v.o, c.vistos.has(k) ? (v.ave ? 'c' : 'oro') : ['gris', 'c', 'd', 'n1'][k]));
      };

      // --- 6. El aro de un concepto: herramienta ---
      const ar = grupo('aro'); mesa(ar);
      c.aro = T.toro({ r: 1.6, grosor: 0.08, c: 'oro', en: [1.6, 0.1, -0.9], rot: [Math.PI / 2, 0, 0], dentro: ar });
      T.etiqueta('herramienta: algo que se usa para hacer otra cosa', { obj: c.aro, off: [0, 2.3, -1.4] });
      const obj = [];
      let o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.06, h: 1.1, c: 'n1', en: [0, 0.55, 0], dentro: o }); T.caja({ t: [0.6, 0.25, 0.25], c: 'gris', en: [0, 1.1, 0], dentro: o }); obj.push(['martillo', o, true]);
      o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.04, h: 0.9, c: 'gris', en: [0, 0.45, 0], dentro: o }); T.esfera({ r: 0.2, c: 'gris', en: [0, 0.95, 0], esc: [1, 0.5, 1.3], dentro: o }); obj.push(['cuchara', o, true]);
      o = T.grupo({ dentro: ar }); T.cilindro({ r: 0.07, h: 1.0, c: 'd', en: [0, 0.5, 0], dentro: o }); T.cono({ r: 0.07, h: 0.2, c: 'oro', en: [0, 1.1, 0], dentro: o }); obj.push(['lápiz', o, true]);
      o = T.grupo({ dentro: ar }); T.esfera({ r: 0.5, c: 'oro', en: [0, 0.3, 0], dentro: o, brillo: true }); T.caja({ t: [1.4, 0.1, 0.6], c: 'b3', en: [0, 0.05, 0], dentro: o }); obj.push(['un atardecer', o, false]);
      c.cosas = obj.map(([n, g, cabe], k) => { const casa = [-3.8, 0, -1.8 + k * 1.2]; g.position.set(...casa); quieto(g); T.etiqueta(n, { obj: g, off: [-0.9, 0.5, 0] }); return { n, g, cabe, casa }; });
      c.dentroAro = [[1.0, 0, -1.4], [2.2, 0, -1.4], [1.6, 0, -0.3]];
      c.pintaAr = () => c.cosas.forEach((x, k) => {
        const p = c.probados.has(k);
        T.anima(x.g, { en: p && x.cabe ? c.dentroAro[k] : p ? [-1.6, 0, 1.8] : x.casa }, 700);
      });

      // --- 7. Estante de información y una bicicleta dañada ---
      const bi = grupo('biblio'); mesa(bi);
      T.caja({ t: [3.4, 2.4, 0.8], c: 'n1', en: [-3, 1.2, -1.8], dentro: bi });
      c.libros = [0, 1, 2, 3, 4].map(k => quieto(T.caja({ t: [0.4, 1.0, 0.6], c: ['a', 'b', 'c', 'd', 'a1'][k], en: [-4.2 + k * 0.6, 1.0, -1.5], dentro: bi })));
      T.etiqueta('información guardada', { obj: c.libros[2], off: [0, 1.7, 0] });
      c.bici = T.grupo({ en: [2.4, 0, -0.4], dentro: bi });
      c.ruedas = [-0.9, 0.9].map(x => T.toro({ r: 0.55, grosor: 0.07, c: 'gris', en: [x, 0.62, 0], dentro: c.bici }));
      T.linea([[-0.9, 0.62, 0], [0, 1.2, 0], [0.9, 0.62, 0], [-0.1, 0.62, 0], [0, 1.2, 0]], { r: 0.05, c: 'a', dentro: c.bici });
      c.cadena = T.linea([[-0.9, 0.62, 0.1], [0.1, 0.62, 0.1]], { r: 0.03, c: 'oro', dentro: c.bici });
      c.lector = persona(T, [0, 0, 1.4], 'c', bi);
      c.biEtq = T.etiqueta('', { obj: c.bici, off: [0, 2.0, 0], cls: 'grande' });
      T.cada(t => { if (bi.visible && c.usado) c.ruedas.forEach(r => { r.rotation.z = -t * 3; }); });
      c.pintaBi = () => {
        T.ver(c.cadena, c.usado);
        c.libros.forEach((l, k) => T.anima(l, { en: c.usado && k === c.cual ? [1.6, 1.4, 0.6] : [-4.2 + k * 0.6, 1.0, -1.5] }, 700));
        T.anima(c.lector, { en: c.usado ? [1.0, 0, 0.8] : [0, 0, 1.4] }, 700);
        c.biEtq.texto(c.usado ? 'Usada para arreglar: ahora es saber' : 'Bicicleta sin cadena');
      };

      // --- 8. Círculo de la idea: lo que es un caso y lo que se le parece ---
      const zo = grupo('zonas'); mesa(zo);
      c.idea = T.cilindro({ r: 1.8, h: 0.08, c: 'a', en: [-1.4, 0.05, -0.8], dentro: zo, opac: 0.6, etq: 'Idea: las costumbres se vuelven automáticas', etqOff: [0, 0.3, -2.2] });
      c.fueraZ = T.cilindro({ r: 1.1, h: 0.08, c: 'gris', en: [3.2, 0.05, -0.8], dentro: zo, opac: 0.5, etq: 'otra cosa que se le parece', etqOff: [0, 0.3, -1.5] });
      c.cartasZ = [['«Ir en el mismo tren cada día sin pensarlo»', 0], ['«Son como unas gafas: ya no ves que las llevas»', 1]].map(([t, ok], k) => {
        const casa = [-3.0 + k * 4.4, 0.2, 2.1];
        return { t, ok, casa, o: quieto(T.caja({ t: [0.8, 0.4, 0.8], c: 'c', en: casa, dentro: zo, etq: t, etqOff: [0, 0.5, 0.3] })) };
      });
      c.hiloZ = T.linea([[-0.2, 0.2, -0.8], [2.4, 0.2, -0.8]], { r: 0.03, c: 'oro', dentro: zo });
      c.pintaZo = () => {
        c.cartasZ.forEach((x, k) => T.anima(x.o, { en: c.zona[k] < 0 ? x.casa : c.zona[k] === 0 ? [-1.4, 0.3, -0.8 + k * 0.9] : [3.2, 0.3, -0.8] }, 600));
        T.ver(c.hiloZ, c.zona.includes(1));
      };

      // --- 9. Una definición que se ajusta: deporte ---
      const de = grupo('definicion'); mesa(de);
      c.defAro = T.toro({ r: 1, grosor: 0.05, c: 'oro', en: [0, 0.12, -0.4], rot: [Math.PI / 2, 0, 0], dentro: de });
      c.casos = [['fútbol', 0.8, 0.4, true], ['natación', 1.6, 2.4, true], ['concurso de deletreo', 2.5, 4.2, false], ['fila del banco', 3.2, 5.6, false]]
        .map(([n, r, a, es]) => ({ n, es, o: T.esfera({ r: 0.25, c: 'b', en: [Math.cos(a) * r, 0.3, -0.4 + Math.sin(a) * r * 0.75], dentro: de, etq: n, etqOff: [0, 0.5, 0] }), r }));
      c.versiones = [['todo lo que se hace con otros', 3.6], ['todo lo que se compite', 2.8], ['actividad física que se compite con reglas', 2.0], ['solo los juegos con balón', 1.2]];
      c.defEtq = T.etiqueta('', { obj: c.defAro, off: [0, 0, 3.0], cls: 'grande' });
      c.pintaDe = () => {
        const R = c.versiones[c.ver][1];
        T.anima(c.defAro, { esc: [R, R * 0.75, 1] }, 600);
        c.casos.forEach(x => T.color(x.o, x.r < R ? 'c' : 'gris'));
        c.defEtq.texto(`Deporte: ${c.versiones[c.ver][0]}`);
      };

      // --- 10. «Pobre» con el sentido de siempre o con el del autor ---
      const po = grupo('pobre'); mesa(po);
      c.rico = persona(T, [-2.6, 0, -0.6], 'a', po);
      for (let k = 0; k < 6; k++) T.cilindro({ r: 0.35, h: 0.1, c: 'oro', en: [-1.6, 0.06 + k * 0.11, -0.4], dentro: po });
      T.caja({ t: [3.0, 2.2, 0.1], c: 'gris', en: [-2.6, 1.1, -1.8], dentro: po, etq: 'una sola puerta: no puede elegir', etqOff: [0, 1.5, 0] });
      c.otro = persona(T, [2.6, 0, -0.6], 'c', po);
      T.cilindro({ r: 0.35, h: 0.1, c: 'oro', en: [3.6, 0.06, -0.4], dentro: po });
      [1.2, 2.2, 3.2, 4.2].forEach(x => T.caja({ t: [0.7, 1.6, 0.1], c: 'c3', en: [x, 0.8, -1.8], dentro: po }));
      T.etiqueta('cuatro puertas: puede elegir', { obj: c.otro, off: [0, 2.9, -1.2] });
      c.cartelPobre = quieto(T.caja({ t: [1.4, 0.5, 0.1], c: 'b', en: [2.6, 2.6, -0.6], dentro: po, etq: '«pobre»', etqOff: [0, 0, 0.2] }));
      c.sentidoEtq = T.etiqueta('', { obj: c.otro, off: [-2.6, 3.8, 1.6], cls: 'grande' });
      c.pintaPo = () => {
        T.anima(c.cartelPobre, { en: [c.sentido ? -2.6 : 2.6, 2.6, -0.6] }, 700);
        c.sentidoEtq.texto(c.sentido ? 'Para el autor: pobre es quien no puede elegir' : 'De todos los días: pobre es quien tiene poca plata');
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-filosofico-1': {
        0: {
          invita: 'Toca las dos preguntas para meterlas en la máquina de datos. Mira cuál se responde con un dato y cuál termina en la mesa de diálogo.',
          pon(T, c) {
            c.muestra('maquina'); c.probadas = new Set(); c.ultima = -1; c.pintaMd(); T.camara([0, 6, 9], [0, 1, 0], 700);
            c.pregs.forEach((p, k) => T.toca(p.o, () => { c.probadas.add(k); c.ultima = k; c.pintaMd(); }));
          },
          meta: { cumple: c => c.probadas.size === 2, bien: 'La tarifa se averigua; si algo es justo, hay que pensarlo. La filosofía responde esas preguntas con argumentos, no con datos.', resuelve(c) { c.probadas = new Set([0, 1]); c.ultima = 1; c.pintaMd(); } },
        },
        2: {
          invita: 'Toca solo las piedras con preguntas que ningún dato nuevo podría cerrar. Si tocas otra, vuelve a tocarla para soltarla.',
          pon(T, c) {
            c.muestra('preguntas'); c.marcadas = new Set(); c.pintaPp(); T.camara([0, 6, 9], [0, 0.6, 0], 700);
            c.piedras.forEach((p, k) => T.toca(p.o, () => { c.marcadas.has(k) ? c.marcadas.delete(k) : c.marcadas.add(k); c.pintaPp(); T.dice(p.dice); }));
          },
          meta: { cumple: c => c.piedras.every((p, k) => p.fil === c.marcadas.has(k)), bien: 'Las medidas y los goles se cierran con un dato; qué es una mesa o ganar limpio hay que pensarlo. Esas son preguntas filosóficas.', resuelve(c) { c.marcadas = new Set([1, 3]); c.pintaPp(); } },
        },
        4: {
          invita: 'Sube el mando para avanzar la discusión escalón por escalón y mira qué pasa con la primera respuesta.',
          pon(T, c) {
            c.muestra('escalera'); c.paso = 0; c.pintaEs(); T.camara([0, 5, 9.5], [0, 1, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-3.6, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Discusión', texto: v => ['pregunta', 'intento', 'objeción', 'nueva respuesta'][v], mapa: v => -3.6 + v * 2.4, al: v => { c.paso = v; c.pintaEs(); } });
          },
          meta: { cumple: c => c.paso === 3, bien: 'Pregunta, intento, objeción y nueva respuesta. Lo que se descarta, como el primer intento, no es lo que el autor defiende.', resuelve(c) { c.paso = 3; c.pintaEs(); } },
        },
        6: {
          invita: 'Supongamos que existe esta máquina. Toca la cápsula para que la persona entre y mira qué pregunta aparece.',
          pon(T, c) {
            c.muestra('capsula'); c.dentro = false; c.pintaCp(); T.camara([0, 5.5, 9], [0, 1.2, 0], 700);
            T.toca(c.capsula, () => { c.dentro = !c.dentro; c.pintaCp(); });
          },
          meta: { cumple: c => c.dentro, bien: 'No importa si la máquina existe: el caso imaginado pone a prueba la idea de que la felicidad es solo sentirse bien.', resuelve(c) { c.dentro = true; c.pintaCp(); } },
        },
        8: {
          invita: 'El letrero afirma algo de todo lo que vuela. Toca cada animal para revisarlo y busca el que no encaja.',
          pon(T, c) {
            c.muestra('letrero'); c.vistos = new Set(); c.caida = false; c.pintaLe(); T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
            c.vuelan.forEach((v, k) => T.toca(v.o, () => {
              c.vistos.add(k); if (!v.ave) c.caida = true; c.pintaLe();
              T.dice(v.ave ? `El ${v.n} vuela y es un ave: el letrero aguanta.` : 'El murciélago vuela y no es un ave.');
            }));
          },
          meta: { cumple: c => c.caida, bien: 'Un solo caso que no encaja basta para tumbar un «todo»: eso es un contraejemplo.', resuelve(c) { c.vistos.add(3); c.caida = true; c.pintaLe(); } },
        },
      },
      'icf-lc-filosofico-2': {
        0: {
          invita: 'El aro guarda un concepto. Toca cada cosa para meterla en el aro y mira cuáles caben en la definición y cuál se queda por fuera.',
          pon(T, c) {
            c.muestra('aro'); c.probados = new Set(); c.pintaAr(); T.camara([0, 7, 8.5], [0, 0.5, -0.4], 700);
            c.cosas.forEach((x, k) => T.toca(x.g, () => { c.probados.add(k); c.pintaAr(); if (!x.cabe) T.dice('Un atardecer no se usa para hacer otra cosa: queda por fuera.'); }));
          },
          meta: { cumple: c => c.probados.size === 4, bien: 'Un martillo, una cuchara y un lápiz se ven distintos, pero tienen algo en común: eso es el concepto. Definir también deja casos por fuera.', resuelve(c) { c.probados = new Set([0, 1, 2, 3]); c.pintaAr(); } },
        },
        2: {
          invita: 'En el estante hay información guardada. Toca un libro para que la persona lo use con la bicicleta y mira en qué se convierte.',
          pon(T, c) {
            c.muestra('biblio'); c.usado = false; c.cual = 2; c.pintaBi(); T.camara([0, 5.5, 9], [0, 1.1, 0], 700);
            c.libros.forEach((l, k) => T.toca(l, () => { c.cual = k; c.usado = true; c.pintaBi(); }));
          },
          meta: { cumple: c => c.usado, bien: 'Para este autor, la diferencia es el uso: la información se tiene; el saber es la que sirve para hacer algo.', resuelve(c) { c.usado = true; c.pintaBi(); } },
        },
        4: {
          invita: 'Toca cada tarjeta para moverla: dentro del círculo si es un caso de la idea, o al círculo de al lado si solo se le parece.',
          pon(T, c) {
            c.muestra('zonas'); c.zona = [-1, -1]; c.pintaZo(); T.camara([0, 7, 8.5], [0.4, 0.3, -0.2], 700);
            c.cartasZ.forEach((x, k) => T.toca(x.o, () => { c.zona[k] = c.zona[k] === 0 ? 1 : 0; c.pintaZo(); }));
          },
          meta: { cumple: c => c.cartasZ.every((x, k) => c.zona[k] === x.ok), bien: 'El tren de cada día es un caso de la costumbre: un ejemplo. Las gafas no son una costumbre: se le parecen, es una analogía.', resuelve(c) { c.zona = [0, 1]; c.pintaZo(); } },
        },
        6: {
          invita: 'El aro es la definición de deporte. Mueve el mando para ajustarla hasta que deje dentro el fútbol y la natación, y por fuera lo demás.',
          pon(T, c) {
            c.muestra('definicion'); c.ver = 0; c.pintaDe(); T.camara([0, 8, 7], [0, 0.3, -0.4], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 2.4] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Definición', texto: v => `versión ${v + 1}`, mapa: v => -4.4 + v * 1.2, al: v => { c.ver = v; c.pintaDe(); } });
          },
          meta: { cumple: c => c.ver === 2, bien: 'Una objeción trae un caso que no encaja; aceptarla no es abandonar la idea, es precisarla para que resista.', resuelve(c) { c.ver = 2; c.pintaDe(); } },
        },
        8: {
          invita: 'El cartel «pobre» está sobre quien tiene poca plata. Cambia el sentido de la palabra con el mando y mira a quién señala ahora.',
          pon(T, c) {
            c.muestra('pobre'); c.sentido = 0; c.pintaPo(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-0.6, 0.3, 2.2] });
            T.arrastra(marca, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Sentido', texto: v => ['el de siempre', 'el del autor'][v], mapa: v => -0.6 + v * 1.2, al: v => { c.sentido = v; c.pintaPo(); } });
          },
          meta: { cumple: c => c.sentido === 1, bien: 'Con la definición del autor, quien tiene plata pero no puede elegir es pobre. En filosofía se responde con el sentido que el autor definió.', resuelve(c) { c.sentido = 1; c.pintaPo(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-inferir.js
// Maqueta 3D del mundo «Leer entre líneas» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// detective con varios montajes: pistas que se juntan, puertas que se cierran, una lupa que busca hilos, un reloj que vuelve
// irónica una frase, pedestales de propósitos, una torre de oraciones, una máquina que comprueba frases y una balanza.
// Cada acto va antes de un paso de la explicación y muestra solo uno de los montajes.
(() => {
  // Piezas de apoyo: una tarjeta de pie con su texto (la etiqueta va pegada: se esconde con su grupo) y una persona sencilla.
  const tarjeta = (T, txt, en, g, c = 'a1', w = 2.8) => T.caja({ t: [w, 0.62, 0.12], c, en, dentro: g, redondo: 0.3, etq: txt, etqOff: [0, 0, 0.15] });
  const persona = (T, en, c, g) => {
    const p = T.grupo({ en, dentro: g });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c, en: [0, 0.55, 0], dentro: p });
    T.esfera({ r: 0.3, c: 'a1', en: [0, 1.4, 0], dentro: p });
    return p;
  };
  const quieto = o => { o.userData.alza = () => {}; return o; };   // lo que se mueve al tocarlo no salta

  TRES.escenas['icf-lc-inferir'] = {
    titulo: 'Mesa del detective en 3D: toca las pistas, mueve la lupa y los mandos para deducir',
    camara: { en: [0, 7, 9.5], mira: [0, 0.8, 0] },
    orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { g: {} };
      const grupo = n => (c.g[n] = T.grupo());
      const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

      // --- 1. Juan entró: paraguas, zapatos con barro, camisa mojada y un reloj ---
      const lluvia = grupo('lluvia'); mesa(lluvia);
      c.objLluvia = [
        T.grupo({ en: [-3.4, 0, 0.6], dentro: lluvia }), T.grupo({ en: [-1.1, 0, 0.6], dentro: lluvia }),
        T.grupo({ en: [1.2, 0, 0.6], dentro: lluvia }), T.grupo({ en: [3.5, 0, 0.6], dentro: lluvia }),
      ];
      T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: c.objLluvia[0] });
      T.cono({ r: 0.75, h: 0.5, c: 'b', en: [0, 1.6, 0], dentro: c.objLluvia[0] });
      T.caja({ t: [0.5, 0.35, 0.9], c: 'n1', en: [-0.3, 0.18, 0], dentro: c.objLluvia[1] });
      T.caja({ t: [0.5, 0.35, 0.9], c: 'n1', en: [0.35, 0.18, 0.1], dentro: c.objLluvia[1] });
      T.caja({ t: [1.2, 1.2, 0.2], c: 'c', en: [0, 0.7, 0], dentro: c.objLluvia[2] });
      T.cilindro({ r: 0.55, h: 0.12, c: 'gris', en: [0, 0.6, 0], rot: [Math.PI / 2, 0, 0], dentro: c.objLluvia[3] });
      ['paraguas mojado', 'zapatos con barro', 'camisa empapada', 'reloj de pared'].forEach((t, k) => T.etiqueta(t, { obj: c.objLluvia[k], off: [0, -0.35, 0.9] }));
      c.dedLluvia = T.etiqueta('', { obj: c.objLluvia[1], off: [1.15, 2.6, -0.6], cls: 'grande' });
      c.gotas = T.particulas(40, { r: 0.05, c: 'b1', dentro: lluvia, ini: k => [((k * 37) % 100) / 10 - 5, 4, ((k * 53) % 60) / 10 - 3],
        mueve: (q, t, k) => { q.y = 4 - ((t * 1.6 + k * 0.37) % 4); } });
      c.pintaLluvia = () => {
        c.objLluvia.forEach((o, k) => T.brillo(o, c.sel.has(k), 'oro'));
        const ok = c.sel.has(0) && c.sel.has(1) && c.sel.has(2) && !c.sel.has(3);
        c.dedLluvia.texto(ok ? 'Deducción: afuera llovió' : '¿Qué pasó afuera?');
        T.ver(c.gotas, ok);
      };

      // --- 2. El perro que ladra: cada pista cierra puertas ---
      const perro = grupo('perro'); mesa(perro);
      const cuerpo = T.grupo({ en: [-3.2, 0, 0.8], dentro: perro });
      T.caja({ t: [1.5, 0.6, 0.6], c: 'a3', en: [0, 0.75, 0], dentro: cuerpo, redondo: 0.4 });
      T.caja({ t: [0.6, 0.55, 0.55], c: 'a3', en: [0.95, 1.2, 0], dentro: cuerpo, redondo: 0.4 });
      [[-0.55, -0.2], [-0.55, 0.2], [0.55, -0.2], [0.55, 0.2]].forEach(([x, z]) => T.cilindro({ r: 0.09, h: 0.5, c: 'a3', en: [x, 0.25, z], dentro: cuerpo }));
      c.correa = T.tubo([[1.1, 1.0, 0.2], [1.6, 0.6, 0.7], [2.2, 0.15, 0.9]], { r: 0.05, c: 'oro', dentro: cuerpo });
      c.puertas = ['hambre', 'susto', 'jugar', 'salir a pasear'].map((t, k) => T.caja({ t: [1.2, 1.9, 0.15], c: 'c', en: [-0.2 + k * 1.55, 0.95, -1.6], dentro: perro, redondo: 0.15, etq: t, etqOff: [0, 1.25, 0] }));
      c.pistasPerro = ['ladra', 'trae la correa', 'son las 5: la hora del paseo'].map((t, k) => quieto(T.cilindro({ r: 0.32, h: 0.2, c: 'b', en: [-3.6 + k * 2.1, 0.12, 2.2], dentro: perro, etq: t, etqOff: [0, 0.5, 0.2] })));
      // cada pista deja abiertas solo las explicaciones que encajan con ella
      const encaja = [[0, 1, 2, 3], [2, 3], [0, 3]];
      c.abiertas = () => [0, 1, 2, 3].filter(p => [...c.selP].every(k => encaja[k].includes(p)));
      c.cuenta = T.etiqueta('', { obj: c.puertas[0], off: [-1.4, 1.7, 0], cls: 'grande' });
      c.pintaPerro = () => {
        const ab = c.abiertas();
        c.puertas.forEach((p, k) => T.anima(p, { rot: [ab.includes(k) ? 0 : -1.45, 0, 0], c: ab.includes(k) ? 'c' : 'gris' }, 500));
        c.pistasPerro.forEach((p, k) => T.anima(p, { en: [-3.6 + k * 2.1, c.selP.has(k) ? 0.35 : 0.12, 2.2], c: c.selP.has(k) ? 'oro' : 'b' }, 300));
        T.ver(c.correa, c.selP.has(1));
        c.cuenta.texto(ab.length === 1 ? 'Queda una sola puerta' : `${ab.length} posibilidades abiertas`);
      };

      // --- 3. La lupa y los hilos: lo que una pista sostiene y lo que no ---
      const lupaG = grupo('lupa'); mesa(lupaG);
      const caja = T.grupo({ en: [-3.4, 0, -1.2], dentro: lupaG });
      T.caja({ t: [1.6, 0.7, 0.8], c: 'bad', en: [0, 0.35, 0], dentro: caja });
      T.toro({ r: 0.35, grosor: 0.06, c: 'gris', en: [0, 0.75, 0], dentro: caja });
      T.etiqueta('Pista: lleva una caja de herramientas', { obj: caja, off: [0, 1.5, 0] });
      c.ideas = ['Usa herramientas en su trabajo', 'Sabe usar un martillo', 'Es la mejor mecánica del país'];
      c.apoyo = [true, true, false];
      c.ideaCartas = c.ideas.map((t, k) => tarjeta(T, t, [-0.4 + k * 0.2, 0.8, -1.6 + k * 1.6], lupaG, 'a1', 3.6));
      c.hilos = c.ideas.map((t, k) => T.linea([[-2.6, 0.8, -1.2], [-2.2 + k * 0.2, 0.8, -1.6 + k * 1.6]], { r: 0.035, c: 'oro', dentro: lupaG }));
      c.lupa = T.grupo({ en: [2.6, 1.5, -1.6], dentro: lupaG });
      T.toro({ r: 0.5, grosor: 0.08, c: 'b', dentro: c.lupa });
      T.cilindro({ r: 0.07, h: 0.9, c: 'n1', en: [0.6, -0.6, 0], rot: [0, 0, 0.8], dentro: c.lupa });
      c.pintaLupa = () => {
        c.hilos.forEach((h, k) => T.ver(h, c.lupaEn === k && c.apoyo[k]));
        c.ideaCartas.forEach((h, k) => T.color(h, c.lupaEn === k ? (c.apoyo[k] ? 'c' : 'bad') : 'a1'));
      };

      // --- 4. «¡Qué puntual!» y el reloj: cuando las pistas chocan con las palabras ---
      const iron = grupo('ironia'); mesa(iron);
      const reloj = T.grupo({ en: [2.6, 2.2, -1.6], dentro: iron });
      T.cilindro({ r: 1.1, h: 0.2, c: 'a1', rot: [Math.PI / 2, 0, 0], dentro: reloj });
      T.caja({ t: [0.1, 0.7, 0.06], c: 'n', en: [0, 0.3, 0.15], dentro: reloj });
      c.minutero = T.grupo({ en: [0, 0, 0.18], dentro: reloj });
      T.caja({ t: [0.07, 0.95, 0.05], c: 'b', en: [0, 0.45, 0], dentro: c.minutero });
      T.etiqueta('La cita era a las 7:00', { obj: reloj, off: [0, 1.55, 0] });
      c.ella = persona(T, [-2.6, 0, 0.4], 'c', iron);
      c.ceja = T.caja({ t: [0.42, 0.08, 0.08], c: 'n', en: [0, 1.58, 0.28], dentro: c.ella });
      c.andres = persona(T, [0.4, 0, 0.8], 'a', iron);
      c.globo = T.etiqueta('«¡Qué puntual es Andrés!»', { obj: c.ella, off: [0, 2.3, 0], cls: 'grande' });
      c.leeIron = T.etiqueta('', { obj: c.andres, off: [0, 2.2, 0] });
      c.pintaIron = () => {
        c.minutero.rotation.z = -c.tarde / 60 * Math.PI * 2;
        c.andres.position.x = 0.4 + c.tarde / 60 * 1.4;
        c.ceja.rotation.z = Math.min(1, c.tarde / 45) * 0.45;
        c.leeIron.texto(c.tarde === 0 ? 'Andrés llega a las 7:00' : `Andrés llega ${c.tarde} min tarde`);
      };

      // --- 5. Cuatro pedestales de propósito y un texto que se lleva a uno ---
      const prop = grupo('proposito'); mesa(prop);
      c.propX = [-3.6, -1.2, 1.2, 3.6];
      c.lector = ['el lector sabe algo nuevo', 'el lector sigue una historia', 'el lector lo hace paso a paso', 'el lector cambia de idea o actúa'];
      c.pedestal = ['informar', 'contar', 'instruir', 'convencer'].map((t, k) => T.cilindro({ r: 0.75, r2: 0.85, h: 0.6, c: 'b', en: [c.propX[k], 0.3, 0.6], dentro: prop, etq: t, etqOff: [0, -0.1, 1.2] }));
      c.texto = T.caja({ t: [1.5, 1.0, 0.1], c: 'blanco', en: [c.propX[0], 2.1, 0.6], dentro: prop, redondo: 0.1 });
      c.textoEtq = T.etiqueta('', { obj: c.texto, off: [0, 1.25, 0], cls: 'grande' });
      c.efecto = T.etiqueta('', { obj: c.texto, off: [0, -2.4, 1.6] });
      c.pintaProp = () => {
        c.pedestal.forEach((p, k) => T.color(p, k === c.prop ? 'c' : 'b'));
        c.efecto.texto(`Si lo logra: ${c.lector[c.prop]}`);
      };

      // --- 6. Torre: el caso y el dato sostienen la petición ---
      const torre = grupo('torre'); mesa(torre);
      c.bloques = ['Caso: doña Rosa se cayó en el andén roto', 'Dato: hubo 14 caídas en esa cuadra', 'Firma para que arreglen el andén']
        .map((t, k) => quieto(T.caja({ t: [3.2, 0.7, 1.1], c: 'a1', en: [-3 + k * 3, 0.35, 1.8], dentro: torre, redondo: 0.2, etq: t, etqOff: [0, 0.6, 0.4] })));
      c.flechasT = [T.flecha([-1.6, 1.0, 0], [-0.4, 1.9, 0], { c: 'oro', r: 0.05, dentro: torre }), T.flecha([1.6, 1.0, 0], [0.4, 1.9, 0], { c: 'oro', r: 0.05, dentro: torre })];
      c.todoT = T.etiqueta('', { obj: c.flechasT[0], off: [1.6, 2.8, 0], cls: 'grande' });
      const sitio = [[-1.75, 0.45, 0], [1.75, 0.45, 0], [0, 1.6, 0]];
      c.pintaTorre = () => {
        c.bloques.forEach((b, k) => { const i = c.pila.indexOf(k); T.anima(b, { en: i < 0 ? [-3 + k * 3, 0.35, 1.8] : sitio[i], c: i < 0 ? 'a1' : 'c' }, 500); });
        const ok = c.pila.length === 3 && c.pila[2] === 2;
        c.flechasT.forEach(f => T.ver(f, ok));
        c.todoT.texto(ok ? 'Todo el texto busca: convencer' : '');
      };

      // --- 7. Un cuento que termina vendiendo ---
      const disf = grupo('disfraz'); mesa(disf);
      c.lineas = ['Pedro siempre llegaba tarde al colegio.', 'Su reloj viejo nunca sonaba.', 'Un día estrenó el despertador Trino.', 'Pide el tuyo hoy en tu tienda.'];
      c.hojas = c.lineas.map((t, k) => T.caja({ t: [5.4, 0.12, 0.8], c: k === 3 ? 'd1' : 'blanco', en: [0.6, 0.2 + k * 0.02, -1.8 + k * 1.05], dentro: disf, etq: t, etqOff: [0, 0.35, 0] }));
      c.genero = T.etiqueta('', { obj: c.hojas[0], off: [-4.2, 1.6, 0], cls: 'grande' });
      c.mostrador = T.grupo({ en: [-3.6, 0, 1.6], dentro: disf });
      T.caja({ t: [1.4, 0.9, 0.8], c: 'd', en: [0, 0.45, 0], dentro: c.mostrador });
      T.cilindro({ r: 0.25, h: 0.35, c: 'oro', en: [0, 1.1, 0], dentro: c.mostrador });
      c.pintaDisf = () => {
        c.hojas.forEach((h, k) => T.ver(h, k < c.leidas));
        c.genero.texto(c.leidas === 4 ? 'Es publicidad: quiere vender' : 'Parece un cuento');
        T.ver(c.mostrador, c.leidas === 4);
      };

      // --- 8. Máquina comprobadora: ¿qué instrumento decide la frase? ---
      const maq = grupo('maquina'); mesa(maq);
      c.maquina = T.caja({ t: [2.2, 1.5, 1.4], c: 'n1', en: [1.8, 0.75, -0.8], dentro: maq, redondo: 0.1 });
      c.foco = T.esfera({ r: 0.28, c: 'gris', en: [1.8, 1.75, -0.8], dentro: maq });
      c.instr = {
        metro: T.caja({ t: [2.4, 0.08, 0.3], c: 'oro', en: [1.8, 1.6, 0.4], dentro: maq }),
        reloj: T.cilindro({ r: 0.4, h: 0.1, c: 'b1', en: [1.8, 1.9, 0.4], rot: [Math.PI / 2, 0, 0], dentro: maq }),
        conteo: T.grupo({ dentro: maq }),
      };
      for (let k = 0; k < 6; k++) T.caja({ t: [0.06, 0.5, 0.06], c: 'blanco', en: [1.3 + k * 0.2, 1.8, 0.4], rot: [0, 0, k === 5 ? 1.1 : 0], dentro: c.instr.conteo });
      c.veredicto = T.etiqueta('', { obj: c.maquina, off: [0, 2.0, 0], cls: 'grande' });
      T.caja({ t: [2.2, 0.4, 1.2], c: 'c3', en: [-3.2, 0.2, 2.0], dentro: maq, etq: 'se comprueba', etqOff: [0, 0.5, 0.5] });
      T.caja({ t: [2.2, 0.4, 1.2], c: 'a3', en: [3.8, 0.2, 2.0], dentro: maq, etq: 'se juzga', etqOff: [0, 0.5, 0.5] });
      c.pintaMaq = () => {
        const f = c.frases[c.enMaq];
        Object.entries(c.instr).forEach(([n, o]) => T.ver(o, !!f && f.inst === n));
        T.color(c.foco, !f ? 'gris' : f.inst ? 'ok' : 'd');
        c.veredicto.texto(!f ? 'Pon una frase en la máquina'
          : f.inst ? `Se revisa con ${{ metro: 'un metro', reloj: 'un reloj', conteo: 'un conteo' }[f.inst]}`
            : f.t.startsWith('Es un hecho') ? 'Dice «es un hecho», pero nada lo mide' : 'Ningún instrumento lo decide');
      };
      // pone las frases del acto como tarjetas; al tocarlas pasan por la máquina y caen en su lado
      c.ponFrases = (T, lista) => {
        c.frases = lista; c.enMaq = -1; c.probadas = new Set(); c.pintaMaq();
        lista.forEach((f, k) => {
          const t = quieto(tarjeta(T, f.t, [-2.4, 0.5, -1.8 + k * 1.15], null, 'a1', 4.2));
          T.toca(t, () => {
            if (c.probadas.has(k)) return;
            c.enMaq = k; c.probadas.add(k); c.pintaMaq();
            T.anima(t, { en: [1.8, 1.9, -0.1] }, 500);
            setTimeout(() => T.anima(t, { en: [f.inst ? -3.2 : 3.8, 0.75 + k * 0.15, 2.0], esc: 0.6 }, 600), 1700);
          });
        });
      };

      // --- 9. Palabras que avisan un juicio ---
      const pal = grupo('palabras'); mesa(pal);
      ['Para mí, esta panadería es la mejor.', 'Las tiendas deberían abrir más temprano.', 'El mango de este patio da fruta en mayo.']
        .forEach((t, k) => tarjeta(T, t, [-1.8, 0.45, -1.8 + k * 1.6], pal, 'a1', 5));
      c.chipsT = ['para mí', 'la mejor', 'deberían', 'en mayo'];
      c.juicio = [true, true, true, false];
      c.dichoChip = ['«Para mí» avisa un juicio personal.', '«La mejor» califica: otro puede pensar distinto.', '«Deberían» dice cómo tendrían que ser las cosas.', '«En mayo» se revisa mirando el árbol en mayo.'];
      c.chips = c.chipsT.map((t, k) => T.cilindro({ r: 0.42, h: 0.22, c: 'b', en: [2.6 + (k % 2) * 1.5, 0.12, -1.8 + [0, 0, 1.6, 3.2][k]], dentro: pal, etq: t, etqOff: [0, 0.45, 0.3] }));
      c.pintaPal = () => c.chips.forEach((ch, k) => T.color(ch, c.marcadas.has(k) ? 'd' : 'b'));

      // --- 10. Balanza: un hecho hace pesar una opinión ---
      const bal = grupo('balanza'); mesa(bal);
      T.cilindro({ r: 0.6, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bal });
      T.cilindro({ r: 0.1, h: 2.6, c: 'gris', en: [0, 1.4, 0], dentro: bal });
      c.brazo = T.caja({ t: [5.6, 0.14, 0.2], c: 'n1', en: [0, 2.7, 0], dentro: bal });
      // los platillos cuelgan derechos de las puntas del brazo, que se inclina
      c.punta = (i, ang) => [(i ? 2.7 : -2.7) * Math.cos(ang), 2.7 + (i ? 2.7 : -2.7) * Math.sin(ang) - 1.1, 0];
      c.platos = [0, 1].map(i => { const p = T.grupo({ en: c.punta(i, 0), dentro: bal }); T.linea([[0, 1.1, 0], [0, 0.1, 0]], { r: 0.02, c: 'gris', dentro: p }); T.cilindro({ r: 0.8, h: 0.1, c: 'a1', dentro: p }); return p; });
      T.etiqueta('Opinión: conviene un semáforo', { obj: c.platos[0], off: [0, -0.6, 0.6] });
      T.etiqueta('la duda', { obj: c.platos[1], off: [0, -0.6, 0.6] });
      T.caja({ t: [0.6, 0.5, 0.6], c: 'gris', en: [0, 0.3, 0], dentro: c.platos[1] });
      c.pesas = [{ t: 'Hecho: hubo 12 choques allí este año', peso: 1 }, { t: 'Otra opinión: los semáforos son feos', peso: 0 }]
        .map((p, k) => ({ ...p, o: quieto(T.caja({ t: [0.7, 0.6, 0.7], c: k ? 'b1' : 'c', en: [-3.8 + k * 7.4, 0.3, 2.0], dentro: bal, etq: p.t, etqOff: [0, 0.6, 0.3] })) }));
      c.ang = 0; c.angMeta = -0.12; c.colgadas = new Set();
      T.cada(() => {
        c.ang += (c.angMeta - c.ang) * 0.06;
        c.brazo.rotation.z = c.ang;
        c.platos.forEach((p, i) => { const [x, y, z] = c.punta(i, c.ang); p.position.set(x, y, z); });
        c.pesas.forEach((p, k) => { if (p.peso && c.colgadas.has(k)) { const [x, y, z] = c.punta(0, c.ang); p.o.position.set(x, y + 0.36, z); } });
      });
      c.pintaBal = () => {
        const peso = c.pesas.reduce((s, p, k) => s + (c.colgadas.has(k) ? p.peso : 0), 0);
        c.angMeta = peso ? 0.22 : -0.12;
        c.pesas.forEach((p, k) => { if (!(p.peso && c.colgadas.has(k))) T.anima(p.o, { en: [-3.8 + k * 7.4, c.colgadas.has(k) ? 2.4 : 0.3, 2.0] }, 600); });
      };

      c.muestra = n => Object.keys(c.g).forEach(k => T.ver(c.g[k], k === n));
      return c;
    },
    actos: {
      'icf-lc-inferir-1': {
        0: {
          invita: 'Juan acaba de entrar a la casa y dejó esto sobre la mesa. Toca las cosas que te dicen algo del clima de afuera.',
          pon(T, c) {
            c.muestra('lluvia'); c.sel = new Set(); c.pintaLluvia(); T.camara([0, 6.5, 9], [0, 1, 0], 700);
            c.objLluvia.forEach((o, k) => T.toca(o, () => {
              c.sel.has(k) ? c.sel.delete(k) : c.sel.add(k); c.pintaLluvia();
              if (k === 3 && c.sel.has(3)) T.dice('El reloj está ahí llueva o no: no dice nada del clima.');
            }));
          },
          meta: { cumple: c => c.sel.has(0) && c.sel.has(1) && c.sel.has(2) && !c.sel.has(3), bien: 'Nadie escribió «llovió», pero el paraguas, el barro y la camisa juntos lo muestran. Eso es deducir.', resuelve(c) { c.sel = new Set([0, 1, 2]); c.pintaLluvia(); } },
        },
        3: {
          invita: 'Este perro ladra. ¿Qué querrá? Toca las pistas de abajo una por una y mira cuántas puertas de explicación quedan abiertas.',
          pon(T, c) {
            c.muestra('perro'); c.selP = new Set(); c.pintaPerro(); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.pistasPerro.forEach((p, k) => T.toca(p, () => { c.selP.has(k) ? c.selP.delete(k) : c.selP.add(k); c.pintaPerro(); }));
          },
          meta: { cumple: c => c.abiertas().length === 1, bien: 'Una pista sola deja varias puertas abiertas; juntas dejan una: el perro quiere salir a pasear.', resuelve(c) { c.selP = new Set([0, 1, 2]); c.pintaPerro(); } },
        },
        7: {
          invita: 'Arrastra la lupa por las ideas sobre esta mujer. Si una idea tiene una pista detrás, aparece un hilo. Detén la lupa en la que no tiene de dónde agarrarse.',
          pon(T, c) {
            c.muestra('lupa'); c.lupaEn = 0; c.pintaLupa(); T.camara([1, 6.5, 8], [0.4, 0.8, 0], 700);
            T.arrastra(c.lupa, { eje: 'z', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lupa', texto: v => c.ideas[v], mapa: v => -1.6 + v * 1.6, al: v => { c.lupaEn = v; c.pintaLupa(); } });
          },
          meta: { cumple: c => c.lupaEn === 2, bien: 'Ninguna pista llega a «la mejor del país»: eso es una suposición, no una deducción.', resuelve(c) { c.lupaEn = 2; c.pintaLupa(); } },
        },
        9: {
          invita: 'Ella dice «¡Qué puntual es Andrés!». Mueve la hora en que llega Andrés hasta una hora tarde y mira cómo cambia lo que en verdad quiere decir.',
          pon(T, c) {
            c.muestra('ironia'); c.tarde = 0; c.pintaIron(); T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
            T.arrastra(c.andres, { eje: 'x', de: 0, a: 60, paso: 15, valor: 0, nombre: 'Llega tarde', texto: v => `${v} min`, mapa: v => 0.4 + v / 60 * 1.4, al: v => { c.tarde = v; c.pintaIron(); } });
          },
          meta: { cumple: c => c.tarde === 60, bien: 'Con una hora de retraso y la frente arrugada, «qué puntual» ya no elogia: reclama. Es una ironía.', resuelve(c) { c.tarde = 60; c.pintaIron(); } },
        },
      },
      'icf-lc-inferir-2': {
        0: {
          invita: 'Este papel dice «Bate dos huevos y agrega la harina». Arrastra el papel hasta el pedestal de lo que busca, según lo que lograría en el lector.',
          pon(T, c) {
            c.muestra('proposito'); c.prop = 0; c.textoEtq.texto('«Bate dos huevos y agrega la harina»'); c.pintaProp(); T.camara([0, 6, 9], [0, 1, 0], 700);
            T.arrastra(c.texto, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Pedestal', texto: v => ['informar', 'contar', 'instruir', 'convencer'][v], mapa: v => c.propX[v], al: v => { c.prop = v; c.pintaProp(); } });
          },
          meta: { cumple: c => c.prop === 2, bien: 'Una receta quiere que hagas algo paso a paso: su propósito es instruir.', resuelve(c) { c.prop = 2; c.pintaProp(); } },
        },
        5: {
          invita: 'Ahora el papel dice «Esa noche, el abuelo halló una carta escondida en un libro». Arrastra el papel al pedestal que le corresponde.',
          pon(T, c) {
            c.muestra('proposito'); c.prop = 3; c.textoEtq.texto('«Esa noche, el abuelo halló una carta»'); c.pintaProp(); T.camara([0, 6, 9], [0, 1, 0], 700);
            T.arrastra(c.texto, { eje: 'x', de: 0, a: 3, paso: 1, valor: 3, nombre: 'Pedestal', texto: v => ['informar', 'contar', 'instruir', 'convencer'][v], mapa: v => c.propX[v], al: v => { c.prop = v; c.pintaProp(); } });
          },
          meta: { cumple: c => c.prop === 1, bien: 'Narra lo que le pasó a alguien: su propósito es contar.', resuelve(c) { c.prop = 1; c.pintaProp(); } },
        },
        7: {
          invita: 'Arma la torre de este texto: toca los bloques para apilarlos. Pon arriba la oración a la que sirven las otras dos.',
          pon(T, c) {
            c.muestra('torre'); c.pila = []; c.pintaTorre(); T.camara([0, 5.5, 9.5], [0, 1, 0], 700);
            c.bloques.forEach((b, k) => T.toca(b, () => {
              const i = c.pila.indexOf(k); if (i >= 0) c.pila.splice(i, 1); else if (c.pila.length < 3) c.pila.push(k);
              c.pintaTorre();
            }));
          },
          meta: { cumple: c => c.pila.length === 3 && c.pila[2] === 2, bien: 'El caso y el dato sostienen la petición: por eso el propósito de todo el texto es convencer.', resuelve(c) { c.pila = [0, 1, 2]; c.pintaTorre(); } },
        },
        9: {
          invita: 'Esto empieza como un cuento. Mueve el mando para leer línea por línea hasta el final y mira qué es de verdad.',
          pon(T, c) {
            c.muestra('disfraz'); c.leidas = 1; c.pintaDisf(); T.camara([0, 7, 7.5], [0, 0.5, 0], 700);
            const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-2.6, 0.3, -1.8] });
            T.arrastra(marca, { eje: 'z', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Lee hasta la línea', texto: v => `${v} de 4`, mapa: v => -1.8 + (v - 1) * 1.05, al: v => { c.leidas = v; c.pintaDisf(); } });
          },
          meta: { cumple: c => c.leidas === 4, bien: 'El final le habla directo al lector: «pide el tuyo». La historia estaba ahí para vender.', resuelve(c) { c.leidas = 4; c.pintaDisf(); } },
        },
      },
      'icf-lc-inferir-3': {
        0: {
          invita: 'Toca cada frase para meterla en la máquina comprobadora. Mira cuál se puede revisar con un instrumento y cuál no.',
          pon(T, c) {
            c.muestra('maquina'); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.ponFrases(T, [{ t: 'El salón mide 8 metros de largo.', inst: 'metro' }, { t: 'El salón es el más bonito del colegio.', inst: null }]);
          },
          meta: { cumple: c => c.probadas.size === 2, bien: 'Un hecho se puede comprobar con un metro, un reloj o un conteo; una opinión depende de quién juzga.', resuelve(c) { c.probadas = new Set([0, 1]); c.enMaq = 1; c.pintaMaq(); } },
        },
        3: {
          invita: 'Toca las palabras de la derecha que avisan que alguien está juzgando. Si tocas una que se puede revisar, vuelve a tocarla para soltarla.',
          pon(T, c) {
            c.muestra('palabras'); c.marcadas = new Set(); c.pintaPal(); T.camara([0.5, 6.5, 8.5], [0.5, 0.5, 0], 700);
            c.chips.forEach((ch, k) => T.toca(ch, () => { c.marcadas.has(k) ? c.marcadas.delete(k) : c.marcadas.add(k); c.pintaPal(); T.dice(c.dichoChip[k]); }));
          },
          meta: { cumple: c => c.juicio.every((j, k) => j === c.marcadas.has(k)), bien: '«Para mí», «la mejor» y «deberían» anuncian un juicio; «en mayo» se puede revisar.', resuelve(c) { c.marcadas = new Set([0, 1, 2]); c.pintaPal(); } },
        },
        7: {
          invita: 'La balanza pesa una opinión contra la duda. Toca las pesas para colgarlas del lado de la opinión y busca la que la hace bajar.',
          pon(T, c) {
            c.muestra('balanza'); c.colgadas = new Set(); c.pintaBal(); T.camara([0, 5.5, 9.5], [0, 1.6, 0], 700);
            c.pesas.forEach((p, k) => T.toca(p.o, () => {
              c.colgadas.has(k) ? c.colgadas.delete(k) : c.colgadas.add(k); c.pintaBal();
              if (!p.peso && c.colgadas.has(k)) T.dice('Una opinión más no pesa: no se puede comprobar.');
            }));
          },
          meta: { cumple: c => c.colgadas.has(0), bien: 'El dato de los choques se puede comprobar y hace pesar la opinión. Aun así, sigue siendo una opinión.', resuelve(c) { c.colgadas = new Set([0]); c.pintaBal(); } },
        },
        9: {
          invita: 'Mete estas tres frases en la máquina, una por una. Una de ellas se disfraza de hecho: mira qué dice la máquina de cada una.',
          pon(T, c) {
            c.muestra('maquina'); T.camara([0, 6.5, 9], [0, 0.9, 0], 700);
            c.ponFrases(T, [{ t: 'Es un hecho que el fútbol es el mejor deporte.', inst: null }, { t: '18 de 30 estudiantes prefieren el fútbol.', inst: 'conteo' }, { t: 'Todo el mundo sabe que el recreo es corto.', inst: null }]);
          },
          meta: { cumple: c => c.probadas.size === 3, bien: 'Decir «es un hecho» o «todo el mundo sabe» no prueba nada; los 18 de 30 sí se pueden contar.', resuelve(c) { c.probadas = new Set([0, 1, 2]); c.enMaq = 0; c.pintaMaq(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-literal.js
// Maqueta 3D del mundo «Comprensión literal» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la mesa: una hoja con un dedo que señala renglones, la escalera de «lo dice / se deduce / inventado», los hilos de
// las palabras que apuntan hacia atrás y un cambio de vía de tren para los conectores. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });

  TRES.escenas['icf-lc-literal'] = {
    titulo: 'Volver al texto en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- hoja con cuatro renglones y un dedo que los recorre: «¿Qué días abre la feria?»
      const feria = nuevo('feria');
      T.caja({ t: [7.2, 0.08, 4.6], c: 'blanco', en: [0.4, 0.05, 0], dentro: feria, redondo: 0.02 });
      c.renglones = [
        { t: 'La feria del libro llega al parque.', z: -1.5, sirve: false },
        { t: 'Abre los jueves por la tarde.', z: -0.5, sirve: true },
        { t: 'También abre los domingos.', z: 0.5, sirve: true },
        { t: 'La entrada es libre.', z: 1.5, sirve: false },
      ].map(r => ({ ...r, barra: T.caja({ t: [5.6, 0.12, 0.5], c: 'gris', en: [0.8, 0.16, r.z], dentro: feria, redondo: 0.4, etq: r.t, etqOff: [0, 0.35, 0] }) }));
      c.dedo = T.grupo({ en: [-3.4, 0.5, -2.6], dentro: feria });
      T.cilindro({ r: 0.16, h: 1.1, c: 'blanco', en: [0, 0, 0], rot: [0, 0, Math.PI / 2], dentro: c.dedo });
      T.esfera({ r: 0.17, c: 'blanco', en: [0.55, 0, 0], dentro: c.dedo });
      c.pregFeria = T.etiqueta('¿Qué días abre la feria?', { en: [0.4, 2.4, -2.2], cls: 'grande' });
      c.vistos = new Set(); c.en = 0;
      c.pintaFeria = () => c.renglones.forEach((r, k) => {
        const visto = c.vistos.has(k + 1);
        T.color(r.barra, visto ? (r.sirve ? 'd' : 'b') : 'gris'); T.brillo(r.barra, c.en === k + 1, 'b');
      });

      // --- escalera de tres escalones: lo dice (arriba), se deduce (en medio), inventado (abajo).
      const esc = nuevo('escalera');
      c.ESCALON = [{ x: -2.6, y: 0.3, t: 'inventado' }, { x: 0, y: 1.0, t: 'se deduce' }, { x: 2.6, y: 1.7, t: 'lo dice' }];
      c.ESCALON.forEach((e, k) => T.caja({ t: [2.5, e.y, 3.6], c: ['gris', 'b', 'c'][k], en: [e.x, e.y / 2, 0.4], dentro: esc, redondo: 0.06, etq: e.t, etqOff: [0, e.y / 2 + 1.5, -1.6] }));
      T.caja({ t: [6.4, 0.1, 1.1], c: 'blanco', en: [0, 2.8, -2.1], dentro: esc, etq: 'El bus salió a las ocho. Llegó a las once.', etqOff: [0, 0.5, 0] });
      c.afirm = [
        { t: 'duró tres horas', va: 1, z: -0.3 },
        { t: 'iba lleno', va: 0, z: 1.3 },
      ].map(a => ({ ...a, obj: ficha(T, a.t, { en: [2.6, 1.9, a.z], dentro: esc, c: 'd', t: [1.9, 0.3, 0.7] }) }));
      c.pon = [2, 2];
      c.pintaEsc = () => c.afirm.forEach((a, k) => { const e = c.ESCALON[c.pon[k]]; a.obj.position.set(e.x, e.y + 0.2, a.z); });

      // --- hilos hacia atrás: «Ella» y «este» buscan su nombre entre los de antes.
      const hilos = nuevo('hilos');
      c.nombres = [
        { t: 'la jardinera', x: -3.6, z: -1.6 },
        { t: 'el rosal', x: -1.2, z: -1.6 },
        { t: 'las macetas', x: 1.2, z: -1.6 },
      ].map(n => ({ ...n, obj: ficha(T, n.t, { en: [n.x, 0.2, n.z], dentro: hilos, c: 'b', t: [2, 0.35, 0.8] }) }));
      c.apuntan = [
        { t: '«Ella» sabía el secreto', x: -1.8, z: 1.8, buena: 1 },
        { t: '«Este» no aguanta el sol', x: 2.6, z: 1.8, buena: 2 },
      ].map(a => ({ ...a, obj: ficha(T, a.t, { en: [a.x, 0.2, a.z], dentro: hilos, c: 'c', t: [2.6, 0.35, 0.8] }) }));
      c.ref = [0, 0]; c.cuerdas = [null, null];
      c.pintaHilos = () => c.apuntan.forEach((a, k) => {
        if (c.cuerdas[k]) T.quita(c.cuerdas[k]);
        c.cuerdas[k] = null;
        const n = c.nombres[c.ref[k] - 1];
        if (n) c.cuerdas[k] = T.tubo([[a.x, 0.45, a.z], [(a.x + n.x) / 2, 1.5 + k * 0.4, 0.1], [n.x, 0.45, n.z]], { r: 0.05, c: k ? 'a' : 'd', dentro: hilos, tension: 0.5 });
        T.color(a.obj, c.ref[k] === a.buena ? 'd' : 'c');
      });

      // --- cambio de vía: el vagón lleva dos ideas y la aguja elige la estación del conector.
      const via = nuevo('via');
      c.ESTACION = [{ t: 'pero', z: -2 }, { t: 'así que', z: 0 }, { t: 'además', z: 2 }];
      T.linea([[-4.5, 0.08, 0], [-1.5, 0.08, 0]], { r: 0.05, c: 'gris', dentro: via });
      c.ESTACION.forEach(e => {
        T.tubo([[-1.5, 0.08, 0], [0.5, 0.08, e.z * 0.6], [3, 0.08, e.z]], { r: 0.05, c: 'gris', dentro: via, tension: 0.4 });
        T.caja({ t: [1.4, 0.9, 1.1], c: 'a', en: [4, 0.45, e.z], dentro: via, etq: e.t, etqOff: [0, 0.8, 0] });
      });
      c.vagon = T.caja({ t: [1.3, 0.55, 0.8], c: 'c', en: [-4, 0.35, 0], dentro: via, redondo: 0.2 });
      c.ideasVia = T.etiqueta('', { obj: c.vagon, off: [0, 0.9, 0], cls: 'grande' });
      c.aguja = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.4, 0], dentro: via });
      c.ramal = -1; c.buenaVia = 0;
      c.pintaVia = () => {
        const e = c.ESTACION[c.ramal];
        T.anima(c.vagon, { en: e ? [2.6, 0.35, e.z] : [-4, 0.35, 0] }, 900);
        T.color(c.vagon, c.ramal === c.buenaVia ? 'd' : 'c');
      };

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.pregFeria.ver(cual === 'feria');
      };
      c.vista('feria');
      return c;
    },

    actos: {
      'icf-lc-literal-1': {
        8: {
          invita: 'Te preguntan qué días abre la feria. No respondas de memoria: mueve el dedo por los renglones y señala todos los que responden.',
          pon(T, c) {
            c.vista('feria'); c.vistos = new Set(); c.en = 0; c.pintaFeria();
            T.camara([0, 8, 5.5], [0.4, 0, 0], 700);
            T.arrastra(c.dedo, { eje: 'z', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Dedo en el renglón', texto: v => (v ? `renglón ${v}` : 'arriba'), mapa: v => (v ? c.renglones[v - 1].z : -2.6), al: v => {
              c.en = v; if (v) c.vistos.add(v); c.pintaFeria();
              if (v && c.renglones[v - 1].sirve) T.dice(c.vistos.has(2) && c.vistos.has(3) ? 'Con los dos renglones la respuesta está completa.' : 'Este responde. ¿Es el único?');
            } });
          },
          meta: {
            cumple: c => c.vistos.has(2) && c.vistos.has(3),
            bien: 'De memoria habrías dicho «los jueves», pero el texto agrega los domingos. La respuesta se señala con el dedo, no se recuerda.',
            resuelve(c) { c.vistos = new Set([2, 3]); c.en = 3; c.pintaFeria(); },
          },
        },
        18: {
          invita: 'Arriba está lo que sabemos del bus. Lleva cada afirmación al escalón que le toca: ¿está escrita, sale de juntar lo escrito o no sale de ninguna parte?',
          pon(T, c) {
            c.vista('escalera'); c.pon = [2, 2]; c.pintaEsc();
            T.camara([0, 6, 9.5], [0, 1.2, 0], 700);
            c.afirm.forEach((a, k) => T.arrastra(a.obj, { eje: 'x', de: 0, a: 2, paso: 1, valor: 2, nombre: `«${a.t}»`, texto: v => c.ESCALON[v].t, mapa: v => c.ESCALON[v].x, al: v => {
              c.pon[k] = v; a.obj.position.y = c.ESCALON[v].y + 0.2;
              if (v === 2) T.dice(`¿Dónde dice el texto «${a.t}»? Busca la oración que puedas señalar.`);
            } }));
          },
          meta: {
            cumple: c => c.afirm.every((a, k) => c.pon[k] === a.va),
            bien: 'De las ocho a las once hay tres horas: no está escrito, pero sale de juntar las dos horas. Que iba lleno no sale de ninguna parte: es inventado.',
            resuelve(c) { c.pon = c.afirm.map(a => a.va); c.pintaEsc(); },
          },
        },
      },
      'icf-lc-literal-2': {
        8: {
          invita: '«Ella» y «este» apuntan a algo dicho antes. Mueve cada hilo hacia atrás hasta el nombre que concuerda y que puede hacer lo que se dice.',
          pon(T, c) {
            c.vista('hilos'); c.ref = [0, 0]; c.pintaHilos();
            T.camara([0, 7, 8.5], [0, 0.4, 0], 700);
            c.apuntan.forEach((a, k) => {
              const mano = T.esfera({ r: 0.2, c: 'blanco', en: [a.x, 0.7, a.z + 0.8] });
              T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: `${k ? '«Este»' : '«Ella»'} apunta a`, texto: v => (v ? c.nombres[v - 1].t : 'nada'), mapa: v => (v ? c.nombres[v - 1].x : a.x), al: v => {
                c.ref[k] = v; c.pintaHilos();
                if (v === 3) T.dice('«Las macetas» son varias: no concuerda en número.');
                else if (v && v !== a.buena) T.dice(k ? '«La jardinera» es femenina: «este» pide algo masculino.' : '«El rosal» es masculino: «ella» pide algo femenino.');
              } });
            });
          },
          meta: {
            cumple: c => c.apuntan.every((a, k) => c.ref[k] === a.buena),
            bien: '«Ella» es la jardinera: femenina, una y puede saber algo. «Este» es el rosal: masculino, uno y es una planta. Género, número y sentido.',
            resuelve(c) { c.ref = c.apuntan.map(a => a.buena); c.pintaHilos(); },
          },
        },
        14: {
          invita: 'El vagón lleva «entrenó mucho» y «llegó de último». Antes de pensar en palabras: ¿chocan, una resulta de la otra o se suman? Mueve la aguja a esa estación.',
          pon(T, c) {
            c.vista('via'); c.ramal = -1; c.buenaVia = 0; c.ideasVia.texto('entrenó mucho · llegó de último'); c.pintaVia();
            T.camara([0, 7, 8], [0, 0.4, 0], 700);
            T.arrastra(c.aguja, { eje: 'z', de: -1, a: 2, paso: 1, valor: -1, nombre: 'Aguja hacia', texto: v => (v < 0 ? 'ninguna' : c.ESTACION[v].t), mapa: v => (v < 0 ? 0 : c.ESTACION[v].z * 0.4), al: v => {
              c.ramal = v; c.pintaVia();
              if (v === 1) T.dice('«Así que» trae un resultado. ¿Llegar de último resulta de entrenar mucho?');
              if (v === 2) T.dice('«Además» suma algo del mismo lado. ¿Estas dos ideas van al mismo lado?');
            } });
          },
          meta: {
            cumple: c => c.ramal === c.buenaVia,
            bien: 'Entrenar mucho y llegar de último chocan: se esperaba otra cosa. Va una palabra que opone, como «pero» o «sin embargo».',
            resuelve(c) { c.ramal = c.buenaVia; c.pintaVia(); },
          },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-lc-literario.js
// Maqueta 3D del mundo «Textos literarios» (Lectura Crítica del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre
// la mesa: un tablado con el narrador adentro o afuera, una balanza entre lo que dicen y lo que hace un personaje, el camino
// de un cambio, unas manos que se vuelven raíces, una mesa con un plato de más, una escalera de versos y las capas de un
// poema. Cada acto muestra uno (c.vista).
(() => {
  const ficha = (T, txt, op) => T.caja({ t: op.t || [2.2, 0.35, 0.8], c: op.c || 'a', en: op.en, dentro: op.dentro, redondo: 0.3, etq: txt, etqOff: op.off || [0, 0.45, 0] });
  const persona = (T, op) => {
    const g = T.grupo({ en: op.en, dentro: op.dentro });
    T.cilindro({ r: 0.32, r2: 0.42, h: 1.1, c: op.c || 'a', en: [0, 0.55, 0], dentro: g });
    T.esfera({ r: 0.3, c: 'blanco', en: [0, 1.4, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-lc-literario'] = {
    titulo: 'Cuentos y poemas en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 6, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      T.caja({ t: [10.4, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      const c = { grupos: {} };
      const nuevo = n => (c.grupos[n] = T.grupo());

      // --- tablado: la historia pasa arriba; el narrador puede contarla desde adentro o desde afuera.
      const tab = nuevo('tablado');
      T.caja({ t: [5.4, 0.6, 3.6], c: 'a', en: [1.4, 0.3, -0.4], dentro: tab, redondo: 0.05 });
      T.caja({ t: [5.4, 2.6, 0.1], c: 'n', en: [1.4, 1.9, -2.2], dentro: tab });
      persona(T, { en: [2.4, 0.6, -0.8], dentro: tab, c: 'c' });
      T.particulas(24, { r: 0.05, c: 'b', dentro: tab, mueve: (q, t, k) => q.set(0 + (k % 6) * 0.9, 3.4 - ((t * 1.4 + k * 0.37) % 2.8), -1.2 + Math.floor(k / 6) * 0.5) });   // la lluvia del patio
      c.narrador = persona(T, { en: [-3.8, 0, 1.4], dentro: tab, c: 'd' });
      c.dicho = T.etiqueta('', { obj: c.narrador, off: [0, 2.2, 0], cls: 'grande' });
      c.adentro = 0;
      c.pintaTablado = () => {
        c.narrador.position.y = c.adentro ? 0.6 : 0;
        c.dicho.texto(c.adentro ? 'Desde aquí: «Yo vi caer la lluvia»' : 'Desde aquí: «Él vio caer la lluvia»');
      };

      // --- balanza: lo que dicen del vecino frente a lo que hace.
      const bal = nuevo('balanza');
      T.cilindro({ r: 0.12, h: 2.4, c: 'gris', en: [0, 1.2, -0.8], dentro: bal });
      c.brazo = T.grupo({ en: [0, 2.45, -0.8], dentro: bal });
      T.caja({ t: [6.4, 0.12, 0.2], c: 'gris', dentro: c.brazo });
      [-3, 3].forEach((x, k) => {
        T.linea([[x, 0, 0], [x, -1.05, 0]], { r: 0.02, c: 'gris', dentro: c.brazo });
        T.cilindro({ r: 0.9, h: 0.08, c: 'a', en: [x, -1.1, 0], dentro: c.brazo, etq: k ? 'lo que hace' : 'lo que dicen de él', etqOff: [0, -0.4, 1] });
      });
      ['tacaño', 'gruñón'].forEach((t, k) => T.caja({ t: [0.7, 0.4, 0.5], c: 'gris', en: [-3.3 + k * 0.7, -0.85, 0], dentro: c.brazo, etq: t, etqOff: [0, 0.45, 0] }));
      c.actos = [
        { t: 'deja mercado en la puerta de la viuda' },
        { t: 'lo hace de noche, sin que nadie lo vea' },
      ].map((a, k) => ({ ...a, puesto: false, casa: [-1.4 + k * 2.8, 0.2, 2.1], obj: ficha(T, a.t, { en: [-1.4 + k * 2.8, 0.2, 2.1], dentro: bal, c: 'c', t: [2.4, 0.4, 0.7] }) }));
      c.pintaBal = () => {
        const n = c.actos.filter(a => a.puesto).length;
        const giro = (2 - n * 2) * 0.06 - (n === 2 ? 0.12 : 0);   // sin actos se inclina a «lo que dicen»; con los dos, a «lo que hace»
        T.anima(c.brazo, { rot: [0, 0, giro] }, 700, { resorte: true });
        c.actos.forEach((a, k) => T.anima(a.obj, { en: a.puesto ? [3, 1.6 + giro * 3 + k * 0.45, -0.8] : a.casa }, 500, { resorte: true }));
      };

      // --- camino de un cambio: cuatro piedras que suben y bajan; cada parte del cuento va en su piedra.
      const cam = nuevo('camino');
      c.piedras = [[-3.6, 0.3], [-1.2, 0.9], [1.2, 1.4], [3.6, 0.7]].map(([x, h]) => T.cilindro({ r: 0.9, h, c: 'gris', en: [x, h / 2, -1.2], dentro: cam }));
      T.tubo([[-3.6, 0.7, -1.2], [-1.2, 1.3, -1.2], [1.2, 1.8, -1.2], [3.6, 1.1, -1.2]], { r: 0.04, c: 'gris', dentro: cam, tension: 0.5 });
      c.partes = [
        { t: 'Una noche lo oyó llorar bajo la lluvia', orden: 1 },
        { t: 'Ahora lo saca a pasear cada tarde', orden: 3 },
        { t: 'Le temía al perro del vecino', orden: 0 },
        { t: 'Abrió la reja y lo secó con su toalla', orden: 2 },
      ].map((p, k) => ({ ...p, casa: [-3.6 + k * 2.4, 0.2, 1.9], obj: ficha(T, p.t, { en: [-3.6 + k * 2.4, 0.2, 1.9], dentro: cam, c: 'b', t: [2.1, 0.3, 0.8] }) }));
      c.pasos = 0;
      c.pintaCamino = () => {
        c.partes.forEach(p => {
          const ok = p.orden < c.pasos, pi = c.piedras[p.orden];
          T.anima(p.obj, { en: ok ? [pi.position.x, [0.3, 0.9, 1.4, 0.7][p.orden] + 0.2, -1.2] : p.casa }, 500, { resorte: true });
          T.color(p.obj, ok ? 'd' : 'b');
        });
        c.piedras.forEach((pi, k) => T.color(pi, k < c.pasos ? 'c' : 'gris'));
      };

      // --- manos y raíces: literal, símil y metáfora.
      const man = nuevo('manos');
      c.mano = T.grupo({ en: [-1.6, 0.4, 0], dentro: man });
      T.caja({ t: [1.2, 0.3, 1.3], c: 'b', dentro: c.mano, redondo: 0.4 });
      [-0.45, -0.15, 0.15, 0.45].forEach((x, k) => T.cilindro({ r: 0.11, h: 0.9 - Math.abs(k - 1.5) * 0.12, c: 'b', en: [x, 0, -1.05], rot: [Math.PI / 2, 0, 0], dentro: c.mano }));
      c.raiz = T.grupo({ en: [2.2, 0.4, 0], dentro: man });
      T.cilindro({ r: 0.25, r2: 0.35, h: 0.7, c: 'n', en: [0, 0.3, 0], dentro: c.raiz });
      [[-0.9, -0.2, -0.9], [0.2, -0.3, -1.2], [0.9, -0.2, -0.7], [-0.6, -0.3, 0.6], [0.7, -0.25, 0.8]].forEach(p => T.tubo([[0, 0, 0], [p[0] * 0.5, 0.05, p[2] * 0.5], p], { r: 0.07, c: 'n', dentro: c.raiz, tension: 0.5 }));
      c.puenteComo = T.caja({ t: [1.4, 0.15, 0.5], c: 'c', en: [0.3, 0.5, 0], dentro: man, etq: 'como', etqOff: [0, 0.4, 0] });
      c.frase = T.etiqueta('', { en: [0, 2.6, 0], cls: 'grande' });
      c.mandoM = T.esfera({ r: 0.22, c: 'blanco', en: [-1.5, 0.3, 2.4], dentro: man });
      c.FIG = ['Sus manos estaban ásperas y agrietadas.', 'Sus manos eran como raíces secas.', 'Sus manos eran raíces secas.'];
      c.fig = 0;
      c.pintaManos = () => {
        T.ver(c.raiz, c.fig > 0); T.ver(c.puenteComo, c.fig === 1);
        T.anima(c.raiz, { en: c.fig === 2 ? [-1.6, 0.45, -0.2] : [2.2, 0.4, 0] }, 800, { resorte: true });
        T.anima(c.mano, { opac: c.fig === 2 ? 0.25 : 1 }, 600);
        c.frase.texto(c.FIG[c.fig]);
      };

      // --- mesa con un plato de más: nadie lo quita. Un armario espera al fondo.
      const mesa = nuevo('mesa');
      T.caja({ t: [4.4, 0.2, 2.4], c: 'a', en: [0, 1.2, 0], dentro: mesa, redondo: 0.1 });
      [[-1.9, -1], [1.9, -1], [-1.9, 1], [1.9, 1]].forEach(([x, z]) => T.cilindro({ r: 0.08, h: 1.1, c: 'gris', en: [x, 0.55, z], dentro: mesa }));
      c.sillas = [[-1.2, -1.8], [1.2, -1.8], [-1.2, 1.8], [1.2, 1.8]].map(([x, z]) => T.caja({ t: [0.9, 0.9, 0.9], c: 'n', en: [x, 0.45, z], dentro: mesa }));
      [[-1.2, -0.6], [1.2, -0.6], [-1.2, 0.6]].forEach(([x, z]) => T.cilindro({ r: 0.38, h: 0.06, c: 'blanco', en: [x, 1.34, z], dentro: mesa }));
      c.platoMas = T.cilindro({ r: 0.38, h: 0.06, c: 'blanco', en: [1.2, 1.34, 0.6], dentro: mesa });
      T.caja({ t: [1.6, 2.6, 0.8], c: 'n', en: [3.9, 1.3, -1.8], dentro: mesa, etq: 'armario', etqOff: [0, 1.6, 0] });
      c.luzSilla = T.esfera({ r: 0.18, c: 'oro', en: [1.2, 1.2, 1.8], dentro: mesa, brillo: true });
      c.guardado = false;
      c.pintaMesa = () => {
        T.anima(c.platoMas, { en: c.guardado ? [3.9, 1.9, -1.4] : [1.2, 1.34, 0.6] }, 900);
        T.ver(c.luzSilla, !c.guardado);
      };

      // --- escalera de versos: cada verso es un escalón y una pelota rebota en él; el que rompe la serie deja un hueco.
      const ver = nuevo('versos');
      c.versos = ['Vuelvo a la calle,', 'vuelvo a la esquina,', 'vuelvo a tu puerta,', 'y tú ya no estás.'].map((t, k) => {
        const rompe = k === 3;
        const obj = T.caja({ t: [2, rompe ? 0.12 : 0.5 + k * 0.5, 1.6], c: rompe ? 'gris' : 'b', en: [-3.3 + k * 2.2, rompe ? 0.06 : (0.5 + k * 0.5) / 2, 0], dentro: ver, redondo: 0.08, etq: t, etqOff: [0, rompe ? 0.5 : (0.5 + k * 0.5) / 2 + 0.5, 0.9] });
        return { t, rompe, obj, alto: rompe ? 0.12 : 0.5 + k * 0.5 };
      });
      c.pelota = T.esfera({ r: 0.25, c: 'd', en: [-3.3, 0.8, 0], dentro: ver });
      c.oidos = new Set(); c.salto = { k: 0, desde: -10 };
      T.cada(t => {   // la pelota rebota sobre el último verso tocado; en el que rompe, cae al hueco
        const v = c.versos[c.salto.k], u = Math.min(1, (t - c.salto.desde) / 0.9);
        if (c.salto.desde < 0) c.salto.desde = t;
        const y = v.rompe ? v.alto + 0.25 + 1.6 * (1 - u) * (1 - u) : v.alto + 0.25 + Math.abs(Math.sin(u * Math.PI)) * 0.9;
        c.pelota.position.set(v.obj.position.x, y, 0);
        if (u >= 1 && !v.rompe) c.salto.desde = t;
      });

      // --- las capas de un poema: superficie, fondo y sentimiento; una sonda baja por ellas.
      const capas = nuevo('capas');
      c.CAPAS = [
        { t: 'Superficie: una abuela que cose', y: 2.4, c: 'b' },
        { t: 'Fondo: se fue quien unía a la familia', y: 1.5, c: 'a' },
        { t: 'Sentimiento: tierno y triste, sin gritar', y: 0.6, c: 'n' },
      ];
      c.losas = c.CAPAS.map(k => T.caja({ t: [6, 0.8, 3.4], c: k.c, en: [0, k.y, 0], dentro: capas, opac: 0.55, redondo: 0.05 }));
      c.etqCapas = c.CAPAS.map(k => T.etiqueta(k.t, { en: [0, k.y, 1.9], cls: 'grande' }));
      c.sonda = T.grupo({ en: [-2.4, 3.6, 0], dentro: capas });
      T.cilindro({ r: 0.08, h: 1.6, c: 'blanco', en: [0, 0.4, 0], dentro: c.sonda });
      T.cono({ r: 0.2, h: 0.4, c: 'blanco', en: [0, -0.6, 0], rot: [Math.PI, 0, 0], dentro: c.sonda });
      c.hondo = 0;   // cuántas capas ha atravesado la sonda
      c.pintaCapas = () => c.etqCapas.forEach((e, k) => e.ver(k < c.hondo));

      c.vista = cual => {
        Object.entries(c.grupos).forEach(([n, g]) => T.ver(g, n === cual));
        c.dicho.ver(cual === 'tablado'); c.frase.ver(cual === 'manos');
        c.etqCapas.forEach((e, k) => e.ver(cual === 'capas' && k < c.hondo));
      };
      c.vista('tablado');
      return c;
    },

    actos: {
      'icf-lc-literario-1': {
        2: {
          invita: 'Arriba pasa la historia: llueve sobre un patio. La frase es «Yo vi caer la lluvia». Mueve al narrador hasta el lugar desde donde puede decirla.',
          pon(T, c) {
            c.vista('tablado'); c.adentro = 0; c.pintaTablado();
            T.camara([0, 6, 9.5], [0, 1, 0], 700);
            T.arrastra(c.narrador, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Narrador', texto: v => (v ? 'dentro de la historia' : 'fuera de la historia'), mapa: v => (v ? 0.2 : -3.8), al: v => { c.adentro = v; c.pintaTablado(); } });
          },
          meta: {
            cumple: c => c.adentro === 1,
            bien: '«Yo vi»: quien cuenta está dentro de la historia. Desde afuera diría «él vio». Esa voz es el narrador, no quien firma el libro.',
            resuelve(c) { c.adentro = 1; c.pintaTablado(); },
          },
        },
        4: {
          invita: 'Del vecino dicen que es tacaño y gruñón. Toca lo que él hace para colgarlo en el otro plato y mira hacia dónde se inclina la balanza.',
          pon(T, c) {
            c.vista('balanza'); c.actos.forEach(a => { a.puesto = false; }); c.pintaBal();
            T.camara([0, 5, 9.5], [0, 1.4, 0], 700);
            c.actos.forEach(a => T.toca(a.obj, () => { a.puesto = !a.puesto; c.pintaBal(); }));
          },
          meta: {
            cumple: c => c.actos.every(a => a.puesto),
            bien: 'Pesa más lo que hace: ayuda y sin que lo vean, así que no busca aplausos. Es generoso, aunque digan otra cosa; el texto nunca usó esa palabra: la dedujiste.',
            resuelve(c) { c.actos.forEach(a => { a.puesto = true; }); c.pintaBal(); },
          },
        },
        6: {
          invita: 'Las cuatro partes de un cuento quedaron revueltas. Toca primero la que muestra cómo estaban las cosas al comienzo y luego las demás, en orden.',
          pon(T, c) {
            c.vista('camino'); c.pasos = 0; c.pintaCamino();
            T.camara([0, 6.5, 9], [0, 0.8, 0], 700);
            c.partes.forEach(p => T.toca(p.obj, () => {
              if (p.orden < c.pasos) return;
              if (p.orden === c.pasos) { c.pasos++; c.pintaCamino(); T.dice(['Comienzo: una situación.', 'Algo la rompe.', 'El personaje decide y actúa.', 'Final: algo ya no es igual.'][p.orden]); }
              else T.dice('Todavía no: ¿qué tuvo que pasar antes de esto?');
            }));
          },
          meta: {
            cumple: c => c.pasos === 4,
            bien: 'Le temía, lo oyó llorar, lo ayudó y ahora lo pasea. Compara el principio con el final: del miedo al cariño. Ahí está el tema.',
            resuelve(c) { c.pasos = 4; c.pintaCamino(); },
          },
        },
      },
      'icf-lc-literario-2': {
        2: {
          invita: 'Mueve el mando y lee cada frase sobre las manos. Déjalo en la frase donde las manos ya no se parecen a las raíces, sino que lo son.',
          pon(T, c) {
            c.vista('manos'); c.fig = 0; c.pintaManos();
            T.camara([0, 5.5, 8.5], [0, 0.8, 0], 700);
            T.arrastra(c.mandoM, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Frase', texto: v => ['tal cual', 'con «como»', 'sin «como»'][v], mapa: v => -1.5 + v * 1.5, al: v => {
              c.fig = v; c.pintaManos();
              T.dice(['Literal: describe las manos tal cual.', 'Dos cosas lado a lado, unidas por «como».', 'Sin «como»: una cosa pasa a ser la otra.'][v]);
            } });
          },
          meta: {
            cumple: c => c.fig === 2,
            bien: 'Con «como» se comparan dos cosas: es un símil. Sin «como», las manos son raíces: es una metáfora. Las tres frases hablan de manos gastadas por el trabajo.',
            resuelve(c) { c.fig = 2; c.pintaManos(); },
          },
        },
        6: {
          invita: 'En esta mesa sobra un plato frente a una silla vacía, y nadie lo quita. Toca ese plato para guardarlo en el armario y mira qué se apaga.',
          pon(T, c) {
            c.vista('mesa'); c.guardado = false; c.pintaMesa();
            T.camara([0, 6, 8], [0.6, 1, 0], 700);
            T.toca(c.platoMas, () => { c.guardado = !c.guardado; c.pintaMesa(); T.dice(c.guardado ? 'Guardado: la silla ya no espera a nadie.' : 'Vuelve el plato: alguien sigue faltando.'); });
          },
          meta: {
            cumple: c => c.guardado,
            bien: 'El plato no es solo loza: mientras está, alguien falta y lo esperan. Guardarlo es dejar de esperar. Un símbolo vuelve y algo le pasa.',
            resuelve(c) { c.guardado = true; c.pintaMesa(); },
          },
        },
      },
      'icf-lc-literario-3': {
        4: {
          invita: 'Cada verso es un escalón. Toca los cuatro, uno por uno, y mira cómo rebota la pelota en cada uno. ¿Dónde se rompe el ritmo?',
          pon(T, c) {
            c.vista('versos'); c.oidos = new Set(); c.salto.k = 0;
            T.camara([0, 5, 9.5], [0, 1, 0], 700);
            c.versos.forEach((v, k) => T.toca(v.obj, () => {
              c.oidos.add(k); c.salto.k = k; c.salto.desde = -1;
              T.dice(v.rompe ? 'Aquí no hay «vuelvo»: la pelota cae al hueco.' : '«Vuelvo» otra vez: el mismo golpe, un escalón más cerca.');
            }));
          },
          meta: {
            cumple: c => c.oidos.size === 4,
            bien: '«Vuelvo» empieza tres versos: cada vuelta acerca más. El cuarto rompe la repetición, y ahí está el golpe: la persona no está.',
            resuelve(c) { c.oidos = new Set([0, 1, 2, 3]); c.salto.k = 3; },
          },
        },
        6: {
          invita: 'Un poema tiene capas. Baja la sonda con el mando, capa por capa, hasta el fondo, y lee lo que encuentra en cada una.',
          pon(T, c) {
            c.vista('capas'); c.hondo = 0; c.pintaCapas();
            T.camara([0, 4.5, 10], [0, 1.6, 0], 700);
            T.arrastra(c.sonda, { eje: 'y', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Sonda', texto: v => ['arriba', 'superficie', 'fondo', 'sentimiento'][v], mapa: v => 3.6 - v * 0.9, al: v => { c.hondo = v; c.pintaCapas(); } });
          },
          meta: {
            cumple: c => c.hondo === 3,
            bien: 'Arriba, una abuela que cose; en el fondo, la pérdida de quien unía a la familia; y el tono, tierno y triste. Tema y tono están debajo de la superficie.',
            resuelve(c) { c.hondo = 3; c.pintaCapas(); },
          },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-ma-argumenta.js
// Maqueta 3D del mundo «Argumentar y validar» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa donde las
// ideas se ponen a prueba con objetos: una columna de precio con fichas de porcentaje, zonas de conjuntos donde se acomodan
// números, una barra de 500 en bloques, números que se arman en puntos (primo o no), una recta con una lámpara para la
// condición y otra para la conclusión, un rectángulo de borde fijo, tarjetas de datos sobre una regla y barras de notas con el
// nivel del promedio. Lo que el acto pone se quita solo al terminar.
{
  const num = v => String(+(+v).toFixed(2)).replace('-', '−');

  // Piezas que se rehacen en cada cambio: lo dibujado va a c.piezas, c.rotulos y c.toques, y c.pinta() lo vuelve a armar.
  const kit = (T, c) => {
    c.piezas = []; c.rotulos = []; c.toques = [];
    const P = o => { c.piezas.push(o); return o; };
    c.limpia = () => {
      c.toques.forEach(o => T.toca(o, null)); c.toques = [];
      c.piezas.forEach(o => T.quita(o)); c.piezas = [];
      c.rotulos.forEach(e => e.quita()); c.rotulos = [];
    };
    c.pinta = () => { c.limpia(); if (c.dib) c.dib(c); };
    c.pieza = P;
    c.vara = (a, b, col = 'a', r = 0.05, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.04, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina acostada sobre la mesa: puntos [x, z], con algo de grosor hacia arriba desde y.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], -p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, op.y ?? 0.02, 0], rot: [-Math.PI / 2, 0, 0] }));
    };
    c.baldosa = (x, z, s, col, h = 0.1) => P(T.caja({ t: [s * 0.92, h, s * 0.92], c: col, en: [x, h / 2, z], redondo: 0.2 }));
    // Mando: un riel al frente de la mesa con una perilla que se arrastra (y su deslizador accesible).
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.1, z0 + 0.45], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
    // Una ficha redonda con su número encima.
    c.ficha = (n, en, col = 'blanco') => { const f = P(T.cilindro({ r: 0.36, h: 0.18, c: col, en })); c.rotulos.push(T.etiqueta(String(n), { obj: f, off: [0, 0.25, 0], cls: 'num' })); return f; };
  };
  // n puntos acomodados en filas de `ancho`: posiciones [x, z] desde una esquina.
  const puntos = (n, ancho, s) => Array.from({ length: n }, (_, k) => [(k % ancho) * s, -Math.floor(k / ancho) * s]);
  const menorFactor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return 1; };
  const R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.6, 8.4], [0, 0, 0.3]];

  TRES.escenas['icf-ma-argumenta'] = {
    titulo: 'Razonar con objetos en 3D: arrastra para girar, toca las fichas y mueve las perillas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      c.mesa = T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-argumenta-1': {
        // Una columna de precio y dos fichas de porcentaje.
        1: {
          invita: 'El precio es 100. Toca la ficha de −20 % y luego la de +20 %, o al revés. ¿Vuelve el precio a 100?',
          pon(T, c) {
            c.precio = 100; c.usado = { baja: false, sube: false };
            const k = 0.028;
            c.dib = c => {
              c.pieza(T.caja({ t: [1.2, c.precio * k, 1.2], c: 'b', en: [-1.6, c.precio * k / 2, -0.2], redondo: 0.06 }));
              c.pieza(T.caja({ t: [1.9, 0.03, 1.9], c: 'gris', opac: 0.35, en: [-1.6, 100 * k, -0.2] }));
              c.tx(`${num(c.precio)}`, [-1.6, c.precio * k + 0.45, -0.2], 'grande');
              c.tx('100', [-2.95, 100 * k, -0.2], 'eje');
            };
            const ficha = (f, x, z, col, rot) => {
              const g = T.caja({ t: [1.5, 0.3, 0.9], c: col, en: [x, 0.15, z], redondo: 0.3 });
              T.etiqueta(rot, { obj: g, off: [0, 0.35, 0], cls: 'num' });
              T.toca(g, () => {
                const clave = f < 1 ? 'baja' : 'sube';
                if (c.usado[clave]) { T.dice('Esa ficha ya se usó. Prueba la otra.'); return; }
                const antes = c.precio; c.precio = Math.round(antes * f * 100) / 100; c.usado[clave] = true; T.color(g, 'gris'); c.pinta();
                T.dice(`${num(antes)} ${f < 1 ? '−' : '+'} 20 % de ${num(antes)} = ${num(c.precio)}`);
              });
            };
            ficha(0.8, 1.8, 0.7, 'c', '−20 %'); ficha(1.2, 1.8, -1, 'a', '+20 %');
            c.pinta(); T.camara([0.4, 5.2, 7.8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.usado.baja && c.usado.sube, bien: 'Queda en 96, no en 100: el 20 % que baja y el que sube se sacan de bases distintas. Lo que suena lógico hay que probarlo con un número.', resuelve(c) { c.usado = { baja: true, sube: true }; c.precio = 96; c.pinta(); } },
        },
        // Dos zonas: los pares y, adentro, los múltiplos de 6. Las fichas se acomodan tocándolas.
        3: {
          invita: 'Toca una ficha y luego la zona donde va: el círculo de los pares o el de los múltiplos de 6, que está adentro. Si no es par, tócala y luego la mesa.',
          pon(T, c) {
            c.dib = null; c.puestos = new Set(); c.sel = null;
            const NUMS = [18, 8, 7, 24], C = [-0.8, -0.3];
            const zona = { seis: [[-1.15, -0.55], [-0.45, -0.05]], pares: [[0.9, -1.2], [-2.6, 0.3]], fuera: [[3.4, -1.6], [3.4, 0.2]] };
            const pares = T.cilindro({ r: 2.3, h: 0.04, c: 'c', opac: 0.35, en: [C[0], 0.02, C[1]] });
            const seis = T.cilindro({ r: 1.05, h: 0.06, c: 'a', opac: 0.55, en: [C[0] - 0.05, 0.06, C[1] - 0.3] });
            T.etiqueta('pares', { en: [C[0] + 1.2, 0.2, C[1] + 2.0], cls: 'eje', c: 'c' });
            T.etiqueta('múltiplos de 6', { en: [C[0], 0.25, C[1] + 0.55], cls: 'eje', c: 'a' });
            const va = n => (n % 6 === 0 ? 'seis' : n % 2 === 0 ? 'pares' : 'fuera'), usado = { seis: 0, pares: 0, fuera: 0 };
            c.fichas = NUMS.map((n, i) => {
              const f = T.cilindro({ r: 0.36, h: 0.18, c: 'blanco', en: [-3.3 + i * 1.3, 0.12, 2.3] });
              T.etiqueta(String(n), { obj: f, off: [0, 0.25, 0], cls: 'num' });
              f.userData.n = n;
              T.toca(f, () => { if (c.puestos.has(n)) return; c.fichas.forEach(g => { if (!c.puestos.has(g.userData.n)) T.color(g, 'blanco'); }); c.sel = f; T.color(f, 'd'); });
              return f;
            });
            c.coloca = (f, donde) => {
              const n = f.userData.n, p = zona[donde][usado[donde]++ % 2];
              c.puestos.add(n); c.sel = null; T.color(f, donde === 'fuera' ? 'gris' : 'blanco');
              T.anima(f, { en: [p[0], donde === 'seis' ? 0.2 : 0.14, p[1]] }, 600);
            };
            const elige = donde => {
              const f = c.sel; if (!f) { T.dice('Primero toca una ficha.'); return; }
              const n = f.userData.n, bien = va(n);
              if (donde === bien) {
                c.coloca(f, donde);
                T.dice(donde === 'seis' ? `${n} es múltiplo de 6, y por eso también es par.` : donde === 'pares' ? `${n} es par, pero no es múltiplo de 6.` : `${n} no es par, así que tampoco puede ser múltiplo de 6.`);
              } else T.dice(donde === 'seis' ? `${n} no es múltiplo de 6.` : donde === 'fuera' ? `${n} es par: va adentro.` : n % 2 ? `${n} no es par.` : `${n} sí es múltiplo de 6: va en el círculo de adentro.`);
            };
            T.toca(seis, () => elige('seis')); T.toca(pares, () => elige('pares')); T.toca(c.mesa, () => elige('fuera'));
            c.va = va;
            T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.puestos.size === 4, bien: 'Todo múltiplo de 6 cae dentro de los pares, pero no al revés: el 8 es par y no es de 6. Y el que no es par queda fuera de los dos.', resuelve(c) { c.fichas.forEach(f => { if (!c.puestos.has(f.userData.n)) c.coloca(f, c.va(f.userData.n)); }); c.puestos = new Set([18, 8, 7, 24]); } },
        },
        // Una barra de 500: diez bloques del 10 % y, aparte, diez cubitos del 1 %.
        7: {
          invita: 'Esta barra es 500. Cada bloque grande es el 10 % y cada cubito, el 1 %. Toca piezas hasta armar el 12 % y mira cuánto vale.',
          pon(T, c) {
            c.grandes = Array(10).fill(false); c.chicos = Array(10).fill(false);
            c.pct = () => c.grandes.filter(Boolean).length * 10 + c.chicos.filter(Boolean).length;
            c.dib = c => {
              c.grandes.forEach((on, i) => { const b = c.pieza(T.caja({ t: [0.78, 0.4, 0.8], c: on ? 'd' : 'b', en: [-4 + i * 0.84 + 0.4, on ? 0.45 : 0.2, -1], redondo: 0.12 })); c.toque(b, () => { c.grandes[i] = !c.grandes[i]; c.pinta(); }); });
              c.chicos.forEach((on, i) => { const b = c.pieza(T.caja({ t: [0.4, 0.4, 0.4], c: on ? 'd' : 'c', en: [-2.4 + i * 0.5, on ? 0.45 : 0.2, 0.6], redondo: 0.15 })); c.toque(b, () => { c.chicos[i] = !c.chicos[i]; c.pinta(); }); });
              c.tx('cada bloque: 10 % = 50', [-2.6, 0.6, -1.8], 'num', 'b');
              c.tx('cada cubito: 1 % = 5', [0, 0.6, 1.25], 'num', 'c');
              const p = c.pct();
              c.tx(`${p} % de 500 = ${p * 5}`, [0, 1.6, -2.4], 'grande', p === 12 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.pct() === 12, bien: 'Un bloque del 10 % son 50 y dos cubitos del 1 % son 10: juntos 60. Cada paso se justifica, y 500 · 0.12 da lo mismo.', resuelve(c) { c.grandes = Array(10).fill(false); c.chicos = Array(10).fill(false); c.grandes[0] = true; c.chicos[0] = c.chicos[1] = true; c.pinta(); } },
        },
      },
      'icf-ma-argumenta-2': {
        // Fichas de impares que, al tocarlas, arman sus puntos: en una fila (primo) o en un rectángulo.
        3: {
          invita: 'La frase dice: «todos los impares son primos». Toca los impares uno por uno para armar sus puntos y busca uno que la tumbe.',
          pon(T, c) {
            c.probados = {};
            const NUMS = [3, 5, 7, 9, 11], X = i => -3.2 + i * 1.6;
            c.dib = c => {
              NUMS.forEach((n, i) => {
                const f = c.ficha(n, [X(i), 0.1, 2.2], c.probados[n] ? (menorFactor(n) > 1 ? 'bad' : 'c') : 'blanco');
                c.toque(f, () => {
                  c.probados[n] = true; c.pinta();
                  const a = menorFactor(n);
                  T.dice(a > 1 ? `${n} = ${a} · ${n / a}: se arma en un rectángulo. No es primo.` : `${n} solo se arma en una fila: es primo.`);
                });
                if (!c.probados[n]) return;
                const a = menorFactor(n), ancho = a > 1 ? a : 1, s = 0.24;
                puntos(n, ancho, s).forEach(([x, z]) => c.bola([X(i) - (ancho - 1) * s / 2 + x, 0.1, 1.4 + z], a > 1 ? 'bad' : 'c', 0.09));
              });
            };
            c.pinta(); T.camara([0, 7, 6.8], [0, 0, 0.6], 700);
          },
          meta: { cumple: c => !!c.probados[9], bien: 'El 9 es 3 por 3: sus puntos se arman en un cuadrado. Un solo caso basta: la frase ya es falsa.', resuelve(c) { c.probados[9] = true; c.pinta(); } },
        },
        // Una recta con x, el cuadrado de lado x y dos lámparas: la condición y la conclusión.
        5: {
          invita: 'La frase dice: si x es mayor que 2, su cuadrado pasa de 5. Mueve x por la recta y busca un número que cumpla la condición pero falle la conclusión.',
          pon(T, c) {
            c.x = 3;
            const u = 1.05, X = v => -3.4 + (v + 3) * u, z0 = 1.6;
            T.linea([[X(-3), 0.05, z0], [X(4), 0.05, z0]], { r: 0.03, c: 'gris' });
            T.linea([[X(2), 0.07, z0], [X(4), 0.07, z0]], { r: 0.05, c: 'c' });
            [0, 2, 4].forEach(v => T.etiqueta(String(v), { en: [X(v), 0, z0 + 0.4], cls: 'eje' }));
            for (let v = -3; v <= 4; v++) T.caja({ t: [0.03, 0.1, 0.2], c: 'gris', en: [X(v), 0.06, z0] });
            c.dib = c => {
              const x = Math.round(c.x * 10) / 10, x2 = Math.round(x * x * 100) / 100, s = 0.5, L = Math.abs(x) * s, cond = x > 2, conc = x2 > 5;
              c.losa([[-3.6, 0.2], [-3.6 + L, 0.2], [-3.6 + L, 0.2 - L], [-3.6, 0.2 - L]], 'a', { opac: 0.6, y: 0.02 });
              const r5 = Math.sqrt(5) * s;
              c.poli([[-3.6, 0.1, 0.2], [-3.6 + r5, 0.1, 0.2], [-3.6 + r5, 0.1, 0.2 - r5], [-3.6, 0.1, 0.2 - r5]], 'gris', 0.02);
              c.bola([1.4, 0.35, -1.2], cond ? 'ok' : 'bad', 0.3, { brillo: true }); c.bola([3.4, 0.35, -1.2], conc ? 'ok' : 'bad', 0.3, { brillo: true });
              c.tx('x > 2', [1.4, 0.4, -0.55], 'num'); c.tx('x² > 5', [3.4, 0.4, -0.55], 'num');
              c.tx(`x = ${num(x)}  ·  x² = ${num(x2)}`, [0, 0.4, -2.6], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punto = T.esfera({ r: 0.2, c: 'blanco', en: [X(3), 0.2, z0] });
            T.arrastra(punto, { eje: 'x', de: -3, a: 4, paso: 0.1, valor: 3, nombre: 'x', texto: v => num(v), mapa: X, al: v => { c.x = v; c.pinta(); } });
          },
          meta: { cumple: c => { const x = Math.round(c.x * 10) / 10; return x > 2 && Math.round(x * x * 100) / 100 <= 5; }, bien: 'Con 2.1 o 2.2 se cumple x > 2, pero el cuadrado (4.41 o 4.84) no pasa de 5. Ese decimal tumba la frase.', resuelve(c) { c.x = 2.1; c.pinta(); } },
        },
        // 6n + 5 puntos: se arman en filas y se mira si sobran.
        7: {
          invita: 'Mueve n y mira cuántos puntos da 6n + 5. Si los puntos se arman en un rectángulo sin que sobre ninguno, el número no es primo: busca ese n.',
          pon(T, c) {
            c.n = 0;
            c.dib = c => {
              const v = 6 * c.n + 5, a = menorFactor(v), s = 0.3;
              const ancho = a > 1 ? a : Math.max(2, Math.floor(Math.sqrt(v))), filas = Math.floor(v / ancho), sobra = v - filas * ancho;
              puntos(v, ancho, s).forEach(([x, z], k) => c.bola([-(ancho - 1) * s / 2 + x, 0.1, 1.2 + z], k >= filas * ancho ? 'bad' : a > 1 ? 'ok' : 'c', 0.1));
              c.tx(`$6 \\cdot ${c.n} + 5 = ${v}$`, [0, 0.4, -2.4], 'grande');
              c.tx(a > 1 ? `${a} filas de ${v / a}: no es primo` : `sobran ${sobra}: ${v} es primo`, [3.2, 0.3, 0.2], 'num', a > 1 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 6, paso: 1, valor: 0, nombre: 'n', rotulo: 'n', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => menorFactor(6 * c.n + 5) > 1, bien: 'Con n = 5 salen 35 puntos: 5 filas de 7. Como 6 · 5 + 5 = 5 · (6 + 1), el 5 es factor común y la fórmula falla.', resuelve(c) { c.n = 5; c.pinta(); } },
        },
      },
      'icf-ma-argumenta-3': {
        // Un rectángulo de baldosas con el borde siempre en 20.
        3: {
          invita: 'Este rectángulo tiene siempre un borde de 20. Cambia su largo con la perilla, mira cuántas áreas distintas salen y al final déjalo cuadrado.',
          pon(T, c) {
            c.L = 6; c.vistas = new Set([6]);
            c.dib = c => {
              const u = 0.42, L = c.L, A = 10 - L, x0 = -L * u / 2, z0 = 0.2 + A * u / 2;
              for (let i = 0; i < L; i++) for (let j = 0; j < A; j++) c.baldosa(x0 + (i + 0.5) * u, z0 - (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              c.poli([[x0, 0.14, z0], [x0 + L * u, 0.14, z0], [x0 + L * u, 0.14, z0 - A * u], [x0, 0.14, z0 - A * u]], 'blanco', 0.03);
              c.tx(`borde: $2 \\cdot (${L} + ${A}) = 20$  ·  área: $${L} \\cdot ${A} = ${L * A}$`, [0, 0.4, -2.7], 'grande');
              c.tx(`formas probadas: ${c.vistas.size}`, [3.6, 0.3, 1.4], 'num');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 9, paso: 1, valor: 6, nombre: 'Largo', rotulo: 'largo', texto: v => `${v} × ${10 - v}`, al: v => { c.L = v; c.vistas.add(v); } });
          },
          meta: { cumple: c => c.L === 5 && c.vistas.size >= 3, bien: 'Con borde 20 salen muchas áreas (24, 16, 9…): ese dato solo no alcanza. Si además es cuadrado, queda solo 5 por 5, área 25.', resuelve(c) { c.vistas = new Set([6, 8, 5]); c.L = 5; c.pinta(); } },
        },
        // Una regla del 1 al 20 con clavijas y dos tarjetas de datos que se encienden.
        7: {
          invita: 'Toca las dos tarjetas de datos para encenderlas o apagarlas. Prueba cada dato solo y después los dos juntos, y mira cuántos números quedan en la regla.',
          pon(T, c) {
            c.d1 = false; c.d2 = false; c.solo1 = false; c.solo2 = false;
            const X = n => -4.2 + (n - 1) * 0.44;
            T.caja({ t: [9.2, 0.12, 0.6], c: 'n1', en: [0, 0.06, -0.6], redondo: 0.2 });
            [1, 10, 20].forEach(n => T.etiqueta(String(n), { en: [X(n), 0.1, -0.05], cls: 'eje' }));
            const tarjeta = (cual, x, txt) => {
              const t = T.caja({ t: [3.2, 0.25, 1.1], c: 'n1', en: [x, 0.13, 1.7], redondo: 0.2 });
              T.etiqueta(txt, { obj: t, off: [0, 0.3, 0], cls: 'num' });
              T.toca(t, () => {
                c[cual] = !c[cual]; T.color(t, c[cual] ? (cual === 'd1' ? 'c' : 'a') : 'n1');
                if (c.d1 && !c.d2) c.solo1 = true; if (c.d2 && !c.d1) c.solo2 = true;
                c.pinta();
              });
              return t;
            };
            c.tarjetas = { d1: tarjeta('d1', -2.2, 'dato 1: es menor que 10'), d2: tarjeta('d2', 2.2, 'dato 2: es múltiplo de 5') };
            c.dib = c => {
              const quedan = [];
              for (let n = 1; n <= 20; n++) {
                const vale = (!c.d1 || n < 10) && (!c.d2 || n % 5 === 0);
                if (vale) quedan.push(n);
                c.pieza(T.cilindro({ r: 0.12, h: vale ? 0.7 : 0.15, c: vale ? 'd' : 'gris', opac: vale ? 1 : 0.5, en: [X(n), vale ? 0.47 : 0.19, -0.6] }));
              }
              const lista = quedan.length <= 4 ? `: ${quedan.join(', ')}` : '';
              c.tx(!c.d1 && !c.d2 ? 'sin datos: puede ser cualquiera' : quedan.length === 1 ? `queda uno solo: el ${quedan[0]}` : `quedan ${quedan.length}${lista}`, [0, 0.5, -2.3], 'grande', quedan.length === 1 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.d1 && c.d2 && c.solo1 && c.solo2, bien: 'Solo, el dato 1 deja 1, 2, 3… y el dato 2 deja 5, 10, 15… Juntos dejan solo el 5: los dos juntos alcanzan.', resuelve(c) { c.solo1 = c.solo2 = c.d1 = c.d2 = true; c.pinta(); } },
        },
        // Las notas de Ana en barras y el nivel del promedio, que sube con la cuarta.
        9: {
          invita: 'Ana sacó 3, 4 y 3, y con la cuarta nota su promedio fue 3.5. Sube la cuarta barra hasta que el nivel del promedio llegue a la marca de 3.5.',
          pon(T, c) {
            c.n4 = 2;
            const k = 0.7, X = [-2.4, -0.8, 0.8, 2.4];
            T.caja({ t: [6.4, 0.03, 1.3], c: 'd', opac: 0.5, en: [0, 3.5 * k, -0.3] });
            T.etiqueta('3.5', { en: [3.6, 3.5 * k, -0.3], cls: 'eje', c: 'd' });
            c.dib = c => {
              const notas = [3, 4, 3, c.n4], suma = notas.reduce((a, b) => a + b, 0), prom = suma / 4;
              notas.forEach((v, i) => {
                if (v > 0) c.pieza(T.caja({ t: [0.9, v * k, 0.9], c: i === 3 ? 'c' : 'b', en: [X[i], v * k / 2, -0.3], redondo: 0.08 }));
                c.tx(num(v), [X[i], v * k + 0.35, -0.3], 'num');
              });
              c.pieza(T.caja({ t: [6.2, 0.04, 1.2], c: prom === 3.5 ? 'ok' : 'blanco', opac: 0.35, en: [0, prom * k, -0.3] }));
              c.tx(`promedio: $\\tfrac{${suma}}{4} = ${num(prom)}$`, [-2.2, 4.1, -0.3], 'grande', prom === 3.5 ? 'ok' : undefined);
            };
            c.pinta(); T.camara([0, 4.6, 8.6], [0, 1.6, 0], 700);
            const punta = T.esfera({ r: 0.2, c: 'blanco', en: [X[3], c.n4 * k, 0.25] });
            T.arrastra(punta, { eje: 'y', de: 0, a: 5, paso: 0.5, valor: 2, nombre: 'Cuarta nota', texto: v => num(v), mapa: v => v * k, al: v => { c.n4 = v; c.pinta(); } });
          },
          meta: { cumple: c => c.n4 === 4, bien: 'El promedio 3.5 esconde el total: 3.5 · 4 = 14. Las tres notas suman 10, así que la cuarta es 4: la información sí alcanzaba.', resuelve(c) { c.n4 = 4; c.pinta(); } },
        },
      },
    },
  };
}
;
//#archivo js/tres-icf-ma-azar.js
// Maqueta 3D del mundo de conteo y probabilidad (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la
// mesa, y cada acto muestra uno: una heladería con copas en filas y columnas (multiplicar decisiones), tableros de luces
// prendidas y apagadas (cada luz duplica), un podio con seis finalistas y un estante con tres libros (orden), urnas de
// vidrio con bolas (favorables entre posibles), el tablero de dos dados y un grupo de personas que se filtra (¿sobre quiénes?).
TRES.escenas['icf-ma-azar'] = {
  titulo: 'Conteo y azar en 3D: arrastra para girar, toca las piezas y mueve los mandos',
  camara: { en: [0, 6.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null, lee: null, vista: '' };
    const COL = ['a', 'b', 'c', 'd', 'a1', 'c1'];
    const base = g => T.caja({ t: [10.4, 0.2, 5.4], c: 'n', en: [0, -0.1, 0], dentro: g, redondo: 0.06 });
    const grupos = {};

    // --- heladería: filas = sabores, columnas = toppings ---
    const copas = grupos.copas = T.grupo(); base(copas);
    c.copa = [];
    for (let s = 0; s < 5; s++) for (let t = 0; t < 5; t++) {
      const g = T.grupo({ en: [-2.6 + t * 1.3, 0, -1.9 + s * 0.95], dentro: copas });
      T.cono({ r: 0.22, h: 0.5, c: 'gris', en: [0, 0.25, 0], rot: [Math.PI, 0, 0], dentro: g });
      T.esfera({ r: 0.25, c: COL[s], en: [0, 0.6, 0], dentro: g });
      T.esfera({ r: 0.09, c: ['blanco', 'd3', 'a3', 'c1', 'b3'][t], en: [0, 0.85, 0], dentro: g });
      c.copa.push({ g, s, t });
    }
    c.sab = 1; c.top = 1;

    // --- luces: cada tablero es una manera de prender n luces ---
    const luces = grupos.luces = T.grupo(); base(luces);
    c.bombillos = [];
    for (let p = 0; p < 16; p++) {
      const px = -3.6 + (p % 4) * 2.3, pz = -1.8 + Math.floor(p / 4) * 1.2;
      const tabla = T.caja({ t: [1.7, 0.1, 0.6], c: 'n1', en: [px + 0.5, 0.05, pz], dentro: luces, redondo: 0.3 });
      const fila = [];
      for (let j = 0; j < 4; j++) fila.push(T.esfera({ r: 0.14, c: 'gris', en: [px + j * 0.36, 0.25, pz], dentro: luces }));
      c.bombillos.push({ tabla, fila });
    }
    c.nLuces = 1;

    // --- podio con seis finalistas ---
    const podio = grupos.podio = T.grupo(); base(podio);
    const PUESTO = [[0, 1.2], [-1.4, 0.85], [1.4, 0.55]];   // oro, plata, bronce: [x, alto]
    ['oro', 'plata', 'bronce'].forEach((nom, k) => {
      const esc = T.caja({ t: [1.3, PUESTO[k][1], 1.2], c: k ? 'n1' : 'a3', en: [PUESTO[k][0], PUESTO[k][1] / 2, 0.8], dentro: podio, redondo: 0.08 });
      T.etiqueta(nom, { obj: esc, off: [0, -PUESTO[k][1] / 2 + 0.25, 0.7], cls: 'eje' });
    });
    c.finalistas = COL.map((col, k) => {
      const g = T.grupo({ dentro: podio });
      T.cilindro({ r: 0.2, r2: 0.26, h: 0.8, c: col, en: [0, 0.4, 0], dentro: g });
      T.esfera({ r: 0.2, c: col, en: [0, 0.98, 0], dentro: g });
      T.toca(g, () => {
        if (c.vista !== 'podio' || c.lugar[k] != null || c.enPodio.length >= 3) return;
        const p = c.enPodio.length; c.lugar[k] = p; c.enPodio.push(k);
        T.anima(g, { en: [PUESTO[p][0], PUESTO[p][1], 0.8] }, 650, { resorte: true });
        c.pinta();
      });
      return g;
    });
    c.fuera = k => [-3.75 + k * 1.5, 0, -1.6];
    c.lugar = []; c.enPodio = [];

    // --- estante con tres libros ---
    const estante = grupos.estante = T.grupo(); base(estante);
    const tabla = T.caja({ t: [5, 0.2, 1.4], c: 'n1', en: [0, 0.6, 0], dentro: estante, redondo: 0.1 });
    T.caja({ t: [0.2, 2.2, 1.4], c: 'n1', en: [-2.6, 1.1, 0], dentro: estante });
    T.caja({ t: [0.2, 2.2, 1.4], c: 'n1', en: [2.6, 1.1, 0], dentro: estante });
    c.libros = ['a', 'c', 'd'].map((col, k) => T.caja({ t: [1, 1.5, 1.1], c: col, en: [0, 1.45, 0], dentro: estante, redondo: 0.06, etq: 'ABC'[k], etqOff: [0, 0, 0.7] }));
    const PERM = [[0, 1, 2], [1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]];
    c.perm = 0; c.vistos = new Set([0]);
    const cambiaOrden = () => {
      if (c.vista !== 'estante') return;
      c.perm = (c.perm + 1) % 6; c.vistos.add(c.perm);
      PERM[c.perm].forEach((libro, puesto) => T.anima(c.libros[libro], { en: [-1.4 + puesto * 1.4, 1.45, 0] }, 500));
      c.pinta();
    };
    T.toca(tabla, cambiaOrden); c.libros.forEach(l => T.toca(l, cambiaOrden));
    c.ordenLibros = () => PERM[c.perm].forEach((libro, puesto) => { c.libros[libro].position.x = -1.4 + puesto * 1.4; });

    // --- dos urnas de vidrio con hasta 36 bolas cada una ---
    const urnas = grupos.urnas = T.grupo(); base(urnas);
    c.urna = [-2.3, 2.3].map((x, u) => {
      const vidrio = T.cilindro({ r: 0.95, h: 2, c: 'b1', en: [x, 1, 0], dentro: urnas, opac: 0.2 });
      const etq = T.etiqueta(u ? 'B' : 'A', { obj: vidrio, off: [0, 1.4, 0], cls: 'eje' });
      const bolas = [];
      for (let i = 0; i < 36; i++) {
        const capa = Math.floor(i / 9), j = i % 9;
        const b = T.esfera({ r: 0.15, c: 'a', en: [x - 0.32 + (j % 3) * 0.32, 0.18 + capa * 0.3, -0.32 + Math.floor(j / 3) * 0.32], dentro: urnas });
        T.toca(b, () => c.alSacar && c.alSacar(u, i));
        bolas.push(b);
      }
      return { x, vidrio, etq, bolas, tonos: [] };
    });
    c.casa = (u, i) => { const x = c.urna[u].x, capa = Math.floor(i / 9), j = i % 9; return [x - 0.32 + (j % 3) * 0.32, 0.18 + capa * 0.3, -0.32 + Math.floor(j / 3) * 0.32]; };
    c.llena = (u, tonos) => {   // pone las bolas de la urna u con esos colores (una por elemento)
      const U = c.urna[u]; U.tonos = tonos.slice(); T.ver(U.vidrio, true);
      U.bolas.forEach((b, i) => { T.ver(b, i < tonos.length); b.position.set(...c.casa(u, i)); if (i < tonos.length) T.color(b, tonos[i]); });
    };
    c.vacia = u => { T.ver(c.urna[u].vidrio, false); c.urna[u].bolas.forEach(b => T.ver(b, false)); };

    // --- tablero de dos dados: 36 casillas ---
    const dados = grupos.dados = T.grupo(); base(dados);
    c.casillas = [];
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) c.casillas.push({ i, j, q: T.caja({ t: [0.62, 0.14, 0.62], c: 'gris', en: [-1.75 + (j - 1) * 0.7, 0.07, -1.75 + (i - 1) * 0.7], dentro: dados, redondo: 0.2 }) });
    const d1 = T.caja({ t: [0.5, 0.5, 0.5], c: 'blanco', en: [-2.9, 0.25, -1.75], dentro: dados, redondo: 0.25 });
    const d2 = T.caja({ t: [0.5, 0.5, 0.5], c: 'blanco', en: [-1.75, 0.25, -2.75], dentro: dados, redondo: 0.25 });
    T.etiqueta('dado 1', { obj: d1, off: [-0.2, 0.55, 0], cls: 'eje' });
    T.etiqueta('dado 2', { obj: d2, off: [0, 0.55, -0.2], cls: 'eje' });
    c.suma = 2;

    // --- grupo de 20 personas: mujeres y hombres, con y sin gafas ---
    const gente = grupos.gente = T.grupo(); base(gente);
    c.personas = [];
    for (let k = 0; k < 20; k++) {
      const mujer = k < 10, gafas = mujer ? k < 4 : k < 12;   // 4 mujeres y 2 hombres con gafas
      const g = T.grupo({ en: [-3 + (k % 10) * 0.66, 0, mujer ? -0.9 : 0.4], dentro: gente });
      T.cilindro({ r: 0.17, r2: 0.22, h: 0.75, c: mujer ? 'c' : 'a', en: [0, 0.38, 0], dentro: g });
      T.esfera({ r: 0.17, c: mujer ? 'c' : 'a', en: [0, 0.92, 0], dentro: g });
      if (gafas) T.toro({ r: 0.1, grosor: 0.03, c: 'blanco', en: [0, 0.95, 0.15], dentro: g });
      c.personas.push({ g, mujer, gafas });
    }
    c.filtro = 'todos';
    c.botones = ['todos', 'mujeres', 'gafas'].map((f, k) => {
      const b = T.caja({ t: [1.5, 0.25, 0.7], c: 'n1', en: [-2 + k * 2, 0.13, 1.9], dentro: gente, redondo: 0.3, etq: f === 'gafas' ? 'con gafas' : f, etqOff: [0, 0.4, 0] });
      T.toca(b, () => { c.filtro = f; c.pinta(); });
      return b;
    });

    c.pinta = () => {
      // copas
      c.copa.forEach(q => T.ver(q.g, q.s < c.sab && q.t < c.top));
      // luces: el tablero p muestra en binario qué luces están prendidas
      c.bombillos.forEach((b, p) => {
        const ver = p < 2 ** c.nLuces; T.ver(b.tabla, ver);
        b.fila.forEach((q, j) => { T.ver(q, ver && j < c.nLuces); T.color(q, (p >> j) & 1 ? 'oro' : 'gris'); });
      });
      // podio
      c.finalistas.forEach((g, k) => { if (c.lugar[k] == null) g.position.set(...c.fuera(k)); });
      // dados
      c.casillas.forEach(({ i, j, q }) => { const on = i + j === c.suma; T.color(q, on ? 'c' : 'gris'); q.position.y = on ? 0.17 : 0.07; });
      c.favDados = c.casillas.filter(({ i, j }) => i + j === c.suma).length;
      // gente
      c.personas.forEach(p => {
        const dentro = c.filtro === 'todos' || (c.filtro === 'mujeres' ? p.mujer : p.gafas);
        p.g.scale.setScalar(dentro ? 1 : 0.55);   // los que no cuentan se encogen
      });
      c.botones.forEach((b, k) => T.color(b, ['todos', 'mujeres', 'gafas'][k] === c.filtro ? 'd' : 'n1'));
      if (c.lect && c.lee) c.lect.texto(c.lee());
    };
    c.muestra = cual => {
      c.vista = cual; c.lect = null; c.lee = null; c.alSacar = null;
      Object.entries(grupos).forEach(([n, g]) => T.ver(g, n === cual));
    };
    c.lectura = (T2, fn, en = [0, 3.6, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    c.frac = (a, b) => `$\\tfrac{${a}}{${b}}$`;
    c.muestra('copas');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-azar-1': {
      1: {
        invita: 'Cada copa lleva un sabor y un topping. Mueve los dos mandos y mira cuántas copas distintas aparecen. Arma la heladería de 3 sabores y 4 toppings.',
        pon(T, c) {
          c.muestra('copas'); c.sab = 1; c.top = 1; c.pinta();
          T.camara([0, 7, 7.5], [0, 0.4, 0], 700);
          c.lectura(T, () => `${c.sab} sabores, ${c.top} toppings: ${c.sab * c.top} copas`, [0, 2.4, -2.4]);
          const a1 = T.esfera({ r: 0.22, c: 'blanco', en: [-4.1, 0.25, -1.9] });
          T.arrastra(a1, { eje: 'z', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Sabores', texto: v => `${v}`, mapa: v => -1.9 + (v - 1) * 0.95, al: v => { c.sab = v; c.pinta(); } });
          const a2 = T.esfera({ r: 0.22, c: 'blanco', en: [-2.6, 0.25, 2.5] });
          T.arrastra(a2, { eje: 'x', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Toppings', texto: v => `${v}`, mapa: v => -2.6 + (v - 1) * 1.3, al: v => { c.top = v; c.pinta(); } });
        },
        meta: { cumple: c => c.sab === 3 && c.top === 4, bien: 'Tres filas de cuatro: 3 · 4 = 12 copas. Cada sabor va con cada topping, por eso se multiplica.', resuelve(c) { c.sab = 3; c.top = 4; c.pinta(); } },
      },
      17: {
        invita: 'Cada tablero es una manera de prender las luces. Mueve el mando para agregar luces y mira cuántas maneras salen. Busca cuántas luces dan 16 maneras.',
        pon(T, c) {
          c.muestra('luces'); c.nLuces = 1; c.pinta();
          T.camara([0, 7.5, 6.5], [0, 0, 0], 700);
          c.lectura(T, () => `${c.nLuces} luces: ${2 ** c.nLuces} maneras`, [0, 1.8, -2.6]);
          const a = T.esfera({ r: 0.24, c: 'blanco', en: [-3, 0.25, 2.5] });
          T.arrastra(a, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Luces', texto: v => `${v}`, mapa: v => -3 + (v - 1) * 2, al: v => { c.nLuces = v; c.pinta(); } });
        },
        meta: { cumple: c => c.nLuces === 4, bien: 'Cada luz nueva duplica lo que había: 2 · 2 · 2 · 2 = 2⁴ = 16. Con 16 maneras hay 4 luces.', resuelve(c) { c.nLuces = 4; c.pinta(); } },
      },
    },
    'icf-ma-azar-2': {
      1: {
        invita: 'Seis finalistas y tres escalones. Toca a quien gana el oro, luego la plata y luego el bronce, y fíjate cuántos quedan para escoger cada vez.',
        pon(T, c) {
          c.muestra('podio'); c.lugar = []; c.enPodio = []; c.pinta();
          T.camara([0, 5, 8.5], [0, 0.8, 0], 700);
          c.lectura(T, () => ['para el oro hay 6', 'oro listo · para la plata quedan 5', 'para el bronce quedan 4', '$6 \\cdot 5 \\cdot 4 = 120$ podios'][c.enPodio.length], [0, 3.2, 0]);
        },
        meta: { cumple: c => c.enPodio.length === 3, bien: 'Quien ya subió no compite otra vez: 6, luego 5, luego 4. Se multiplican: 120 podios distintos.', resuelve(c) { c.enPodio = [0, 1, 2]; c.lugar = [0, 1, 2]; c.pinta(); } },
      },
      3: {
        invita: 'Tres libros distintos en un estante. Toca el estante para cambiarlos de orden, una y otra vez, hasta que ya no aparezca ningún orden nuevo.',
        pon(T, c) {
          c.muestra('estante'); c.perm = 0; c.vistos = new Set([0]); c.ordenLibros(); c.pinta();
          T.camara([0, 4, 7.5], [0, 1.2, 0], 700);
          c.lectura(T, () => `órdenes distintos vistos: ${c.vistos.size}`, [0, 3, 0]);
        },
        meta: { cumple: c => c.vistos.size === 6, bien: 'Para el primer puesto hay 3 libros, para el segundo 2 y para el último 1: 3 · 2 · 1 = 6 órdenes. Eso es 3!.', resuelve(c) { c.vistos = new Set([0, 1, 2, 3, 4, 5]); c.pinta(); } },
      },
    },
    'icf-ma-azar-3': {
      3: {
        invita: 'Esta urna tiene 10 bolas. Mueve el mando para volver turquesa algunas, hasta que sacar una turquesa sin mirar tenga probabilidad 0.3.',
        pon(T, c) {
          c.muestra('urnas'); c.vacia(1); c.fav = 0;
          const pon = () => { c.llena(0, Array.from({ length: 10 }, (_, i) => (i < c.fav ? 'c' : 'gris'))); c.pinta(); };
          pon();
          T.camara([-1.5, 5, 7], [-2.3, 0.8, 0], 700);
          c.lectura(T, () => `turquesa: ${c.frac(c.fav, 10)} = ${c.fav / 10}`, [0.6, 2.6, 0]);
          const a = T.esfera({ r: 0.24, c: 'blanco', en: [-0.6, 0.25, 1.6] });
          T.arrastra(a, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Bolas turquesa', texto: v => `${v} de 10`, mapa: v => -0.6 + v * 0.3, al: v => { c.fav = v; pon(); } });
          c.ponFav = pon;
        },
        meta: { cumple: c => c.fav === 3, bien: 'Favorables entre posibles: 3 de 10. Es 0.3, o el 30 %: el mismo número dicho de tres formas.', resuelve(c) { c.fav = 3; c.ponFav(); } },
      },
      9: {
        invita: 'La urna A tiene 4 bolas lima de 16. La B tiene 6 lima. Mueve el mando para echarle bolas azules a B hasta que las dos den la misma probabilidad de lima.',
        pon(T, c) {
          c.muestra('urnas'); c.azules = 0;
          c.llena(0, Array.from({ length: 16 }, (_, i) => (i < 4 ? 'd' : 'a')));
          const pon = () => { c.llena(1, Array.from({ length: 6 + c.azules }, (_, i) => (i < 6 ? 'd' : 'a'))); c.pinta(); };
          pon();
          T.camara([0, 5.5, 8], [0, 0.8, 0], 700);
          c.lectura(T, () => `A: ${c.frac(4, 16)} = 0.25 · B: ${c.frac(6, 6 + c.azules)} = ${+(6 / (6 + c.azules)).toFixed(3)}`, [0, 3, 0]);
          const a = T.esfera({ r: 0.24, c: 'blanco', en: [-3, 0.25, 2.3] });
          T.arrastra(a, { eje: 'x', de: 0, a: 30, paso: 1, valor: 0, nombre: 'Bolas azules en B', texto: v => `${v}`, mapa: v => -3 + v * 0.2, al: v => { c.azules = v; pon(); } });
          c.ponB = pon;
        },
        meta: { cumple: c => c.azules === 18, bien: 'A es 4 de 16, un cuarto. Para que 6 sea un cuarto, el total es 24: B lleva 18 azules, y 6 de 24 también es 1/4.', resuelve(c) { c.azules = 18; c.ponB(); } },
      },
      15: {
        invita: 'Cada casilla es una pareja de dos dados: 6 por 6. Mueve el mando de la suma y busca la suma que sale de más maneras.',
        pon(T, c) {
          c.muestra('dados'); c.suma = 2; c.pinta();
          T.camara([0, 7.5, 5.5], [0, 0, -0.2], 700);
          c.lectura(T, () => `suma ${c.suma}: ${c.favDados} de 36`, [0, 1.8, -2.6]);
          const a = T.esfera({ r: 0.24, c: 'blanco', en: [-2.5, 0.25, 2.3] });
          T.arrastra(a, { eje: 'x', de: 2, a: 12, paso: 1, valor: 2, nombre: 'Suma', texto: v => `${v}`, mapa: v => -2.5 + (v - 2) * 0.5, al: v => { c.suma = v; c.pinta(); } });
        },
        meta: { cumple: c => c.suma === 7, bien: 'La suma 7 sale de 6 parejas, una diagonal entera: 6 de 36. La suma 2 sale de una sola. No todas las sumas son igual de fáciles.', resuelve(c) { c.suma = 7; c.pinta(); } },
      },
    },
    'icf-ma-azar-4': {
      5: {
        invita: 'Atrás, mujeres; adelante, hombres; el aro blanco son gafas. Toca los botones para escoger sobre quiénes preguntas y compara la parte con gafas.',
        pon(T, c) {
          c.muestra('gente'); c.filtro = 'todos'; c.pinta();
          T.camara([0, 5.5, 7.5], [0, 0.6, 0], 700);
          c.lectura(T, () => ({ todos: `entre todos, con gafas: ${c.frac(6, 20)}`, mujeres: `entre las mujeres, con gafas: ${c.frac(4, 10)}`, gafas: `entre los de gafas, mujer: ${c.frac(4, 6)}` })[c.filtro], [0, 2.4, -1.4]);
        },
        meta: { cumple: c => c.filtro === 'mujeres', bien: 'Entre todos son 6 de 20; entre las mujeres, 4 de 10. El mismo 4 cambia de total: la pregunta «¿sobre quiénes?» decide qué va abajo.', resuelve(c) { c.filtro = 'mujeres'; c.pinta(); } },
      },
      11: {
        invita: 'La bolsa tiene 6 bolas azules y 3 lima. Toca una bola para sacarla sin devolverla y mira cómo cambian las dos cuentas de la segunda sacada.',
        pon(T, c) {
          c.muestra('urnas'); c.vacia(1); c.sacadas = [];
          c.llena(0, Array.from({ length: 9 }, (_, i) => (i < 6 ? 'a' : 'd')));
          c.pinta();
          c.alSacar = (u, i) => {
            if (u !== 0 || c.sacadas.length || i >= 9) return;
            c.sacadas.push(i < 6 ? 'azul' : 'lima');
            T.anima(c.urna[0].bolas[i], { en: [0.4, 0.2, 1.6] }, 600);
            c.pinta();
          };
          T.camara([-1.5, 5, 7], [-1.6, 0.8, 0], 700);
          c.lectura(T, () => {
            if (!c.sacadas.length) return `azul ${c.frac(6, 9)} · lima ${c.frac(3, 9)}`;
            const az = c.sacadas[0] === 'azul' ? 5 : 6, li = 8 - az;
            return `salió ${c.sacadas[0]} · ahora azul ${c.frac(az, 8)} · lima ${c.frac(li, 8)}`;
          }, [0.6, 2.8, 0]);
        },
        meta: { cumple: c => c.sacadas.length === 1, bien: 'Sin devolver cambian los dos números: quedan 8 bolas, y lo que sirve depende de lo que salió. Las dos ramas siguen sumando 1.', resuelve(c) { c.sacadas = ['azul']; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-base.js
// Maqueta 3D del mundo «Bases de Matemáticas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes
// sobre la misma mesa: una recta de enteros con su ficha, barras de fracciones, láminas, una barra de dinero, la placa de cien
// casillas, las cifras que corren con el punto, la columna de un precio, la máquina del parqueadero y una balanza. Cada acto
// muestra solo uno de ellos (c.muestra).
TRES.escenas['icf-ma-base'] = {
  titulo: 'Recta, barras, cuadrícula y balanza en 3D: arrastra para girar y mueve las fichas y los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { modo: 'pon', pos: 3, ini: 2, s: 0, b: 0, v: 1, d: 1, k: 0, d2: 2, k2: 0, n: 0, g: 0, casillas: 0, e: 0, p: 0, h: 1, qa: 0, qb: 0, w: 5, bal: 'quita' };
    const num = v => (v < 0 ? '−' + -v : String(v));            // número con el signo menos tipográfico
    const sg = v => (v < 0 ? `(${v})` : `${v}`);                 // entre paréntesis si es negativo (TeX)
    const ancla = (g, en) => T.grupo({ en, dentro: g });         // punto fijo para colgar una etiqueta
    // Un riel con su perilla: el mando que se arrastra de lado (x de −4 a 4).
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);

    // --- recta de los enteros (de −8 a 8) ---
    const U = 0.52, X = u => u * U;
    const rec = c.rec = T.grupo();
    for (let u = -8; u <= 8; u++) {
      const b = T.caja({ t: [U * 0.9, 0.16, 0.9], c: u > 0 ? 'b' : u < 0 ? 'a3' : 'blanco', en: [X(u), 0.08, 0], dentro: rec, redondo: 0.2 });
      if (u % 4 === 0) T.etiqueta(num(u), { obj: b, off: [0, 0.05, 0.75], cls: 'num' });
    }
    c.ficha = T.cilindro({ r: 0.22, h: 0.3, c: 'd', en: [X(3), 0.33, 0], dentro: rec });
    c.etqF = T.etiqueta('', { obj: c.ficha, off: [0, 0.55, 0], cls: 'num' });
    c.carril = T.caja({ t: [X(16) + 0.4, 0.06, 0.5], c: 'n1', en: [0, 0.04, 1.7], dentro: rec, sombra: false });
    c.marca = T.cilindro({ r: 0.2, h: 0.24, c: 'c', en: [0, 0.2, 1.7], dentro: rec });
    c.etqM = T.etiqueta('', { obj: c.marca, off: [0, 0.5, 0.2], cls: 'num' });
    c.cuentaR = T.etiqueta('', { obj: ancla(rec, [0, 2.3, -0.6]), cls: 'grande' });
    c.arcos = [];
    const arco = (a, b, col) => {
      if (a === b) return;
      const pts = [];
      for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([X(a) + (X(b) - X(a)) * t, 0.36 + Math.sin(Math.PI * t) * (0.35 + 0.1 * Math.abs(b - a)), 0]); }
      c.arcos.push(T.tubo(pts, { r: 0.045, c: col, dentro: rec, tension: 0.5 }));
    };
    function pintaRecta() {
      c.arcos.forEach(a => T.quita(a)); c.arcos = [];
      let fin = c.pos, txt = '';
      if (c.modo === 'pon') {
        txt = `$${c.pos}$`;
        c.etqF.texto(c.pos > 0 ? `tienes ${c.pos} mil` : c.pos < 0 ? `debes ${-c.pos} mil` : 'ni tienes ni debes');
      } else if (c.modo === 'suma') {
        fin = c.ini + c.s; arco(c.ini, fin, c.s >= 0 ? 'b' : 'a');
        txt = `$${c.ini} + ${sg(c.s)} = ${fin}$`; c.etqF.texto(`${num(fin)} °C`);
      } else if (c.modo === 'resta') {
        fin = c.ini - c.b; arco(c.ini, fin, fin >= c.ini ? 'b' : 'a');
        txt = `$${c.ini} - ${sg(c.b)} = ${fin}$`; c.etqF.texto(num(fin)); c.etqM.texto(`restas ${num(c.b)}`);
        c.marca.position.x = X(c.b);
      } else {   // veces: la cadena de saltos; con veces negativas da la vuelta en el cero
        fin = c.s * c.v;
        const paso = c.s * Math.sign(c.v);
        for (let i = 0; i < Math.abs(c.v); i++) arco(i * paso, (i + 1) * paso, c.v < 0 ? 'c' : 'a');
        txt = `$${sg(c.s)} \\cdot ${sg(c.v)} = ${fin}$`; c.etqF.texto(num(fin)); c.etqM.texto(`${num(c.v)} veces`);
        c.marca.position.x = X(c.v);
      }
      c.ficha.position.x = X(fin);
      c.cuentaR.texto(txt);
      const conMarca = c.modo === 'resta' || c.modo === 'veces';
      T.ver(c.marca, conMarca); T.ver(c.carril, conMarca);
    }

    // --- barras de fracciones (dos barras de 8 de largo, hasta 12 pedazos) ---
    const fr = c.fr = T.grupo();
    const barra = z => {
      const b = { piezas: [] };
      for (let i = 0; i < 12; i++) b.piezas.push(T.caja({ t: [0.6, 0.4, 0.9], c: 'gris', en: [0, 0.25, z], dentro: fr, redondo: 0.15 }));
      b.etq = T.etiqueta('', { obj: ancla(fr, [-4.75, 0.5, z]), cls: 'grande' });
      return b;
    };
    c.b1 = barra(-1.5); c.b2 = barra(0.2);
    c.r1 = riel(fr, 1.6); c.r2 = riel(fr, 2.5);
    function pintaBarra(b, d, k, col) {
      if (!d) { b.piezas.forEach(p => T.ver(p, false)); b.etq.texto(''); return; }
      const w = 8 / d;
      b.piezas.forEach((p, i) => {
        T.ver(p, i < d);
        if (i >= d) return;
        p.position.x = -4 + w * (i + 0.5); p.scale.x = (w - 0.08) / 0.6;
        T.color(p, i < k ? col : 'gris'); p.position.y = i < k ? 0.34 : 0.25;
      });
      b.etq.texto(`$\\tfrac{${Math.min(k, d)}}{${d}}$`);
    }

    // --- 30 láminas en 5 filas de 6 ---
    const lam = c.lam = T.grupo();
    c.laminas = [];
    for (let f = 0; f < 5; f++) for (let j = 0; j < 6; j++) c.laminas.push(T.caja({ t: [0.62, 0.08, 0.8], c: 'gris', en: [-2.2 + j * 0.88, 0.08, -2.4 + f * 0.95], dentro: lam, redondo: 0.3 }));
    c.rl = riel(lam, 2.6);
    c.etqL = T.etiqueta('', { obj: ancla(lam, [3.6, 0.8, -0.5]), cls: 'grande' });

    // --- barra de dinero: 40 mil, el almuerzo y el segundo gasto ---
    const din = c.din = T.grupo();
    const tramo = col => T.caja({ t: [1, 0.5, 1.1], c: col, en: [0, 0.3, -0.6], dentro: din, redondo: 0.1 });
    c.t1 = tramo('n1'); c.t2 = tramo('c'); c.t3 = tramo('d');
    for (let k = 1; k < 4; k++) T.caja({ t: [0.04, 0.6, 1.2], c: 'blanco', en: [-4 + 2 * k, 0.32, -0.6], dentro: din, sombra: false });
    T.etiqueta('almuerzo: un cuarto', { obj: c.t1, off: [0, 0.6, -0.9], cls: 'num' });
    c.etqD = T.etiqueta('', { obj: ancla(din, [0, 2.1, -0.6]), cls: 'grande' });
    c.rd = riel(din, 1.8);
    const ponTramo = (o, a, b) => { T.ver(o, b > a); o.scale.x = Math.max(0.001, (b - a) * 0.2); o.position.x = -4 + (a + b) * 0.1; };

    // --- placa de cien casillas ---
    const cien = c.cien = T.grupo();
    c.celdas = [];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) c.celdas.push(T.caja({ t: [0.34, 0.12, 0.34], c: 'gris', en: [-1.8 + j * 0.4, 0.1, -2.6 + i * 0.4], dentro: cien, redondo: 0.2 }));
    c.rc = riel(cien, 2.2);
    c.etqC = T.etiqueta('', { obj: ancla(cien, [3.7, 0.9, -0.8]), cls: 'grande' });

    // --- cifras que corren: 2.45 por 10^e ---
    const dig = c.dig = T.grupo();
    const P = p => -p * 0.9 + 0.2;   // x de la casilla del lugar p (unidades p = 0, décimas p = −1…)
    for (let p = 3; p >= -4; p--) T.caja({ t: [0.78, 0.06, 0.9], c: 'n1', en: [P(p), 0.03, 0], dentro: dig, sombra: false });
    c.cifras = ['2', '4', '5'].map(t => { const o = T.caja({ t: [0.7, 0.6, 0.7], c: 'a', en: [0, 0.36, 0], dentro: dig, redondo: 0.18 }); T.etiqueta(t, { obj: o, off: [0, 0.55, 0], cls: 'grande' }); return o; });
    c.ceros = [0, 1].map(() => { const o = T.caja({ t: [0.7, 0.6, 0.7], c: 'gris', en: [0, 0.36, 0], dentro: dig, redondo: 0.18 }); T.etiqueta('0', { obj: o, off: [0, 0.55, 0], cls: 'grande' }); return o; });
    T.esfera({ r: 0.13, c: 'blanco', en: [P(0) + 0.45, 0.1, 0.3], dentro: dig });
    c.rg = riel(dig, 2.2);
    c.etqG = T.etiqueta('', { obj: ancla(dig, [0, 2.2, -0.6]), cls: 'grande' });

    // --- columna de un precio (600 mil = alto 2) ---
    const col = c.col = T.grupo();
    T.caja({ t: [1.3, 2, 1.3], c: 'gris', en: [-1.6, 1, 0], opac: 0.45, dentro: col });
    T.etiqueta('antes: 600 mil', { obj: ancla(col, [-1.6, 2.5, 0]), cls: 'num' });
    c.colu = T.caja({ t: [1.3, 1, 1.3], c: 'b', en: [1.2, 1, 0], dentro: col, redondo: 0.06 });
    c.tapa = T.esfera({ r: 0.26, c: 'blanco', en: [1.2, 2.1, 0], dentro: col });
    c.etqP = T.etiqueta('', { obj: c.tapa, off: [1.9, 0.2, 0], cls: 'grande' });

    // --- máquina del parqueadero: horas → × 2 → + 3 → mil pesos ---
    const maq = c.maq = T.grupo();
    const m1 = T.caja({ t: [1.4, 1.2, 1.4], c: 'a', en: [-0.9, 0.6, -0.6], dentro: maq, redondo: 0.12 });
    const m2 = T.caja({ t: [1.4, 1.2, 1.4], c: 'c', en: [0.9, 0.6, -0.6], dentro: maq, redondo: 0.12 });
    T.etiqueta('$\\times 2$', { obj: m1, off: [0, 0.95, 0], cls: 'grande' });
    T.etiqueta('$+ 3$', { obj: m2, off: [0, 0.95, 0], cls: 'grande' });
    T.linea([[-4, 0.4, -0.6], [-1.6, 0.4, -0.6]], { r: 0.05, c: 'gris', dentro: maq });
    T.linea([[1.6, 0.4, -0.6], [3, 0.4, -0.6]], { r: 0.05, c: 'gris', dentro: maq });
    c.horas = Array.from({ length: 10 }, (_, k) => T.cilindro({ r: 0.16, h: 0.12, c: 'd', en: [-4 + (k % 5) * 0.45, 0.1, -1.6 + Math.floor(k / 5) * 0.45], dentro: maq }));
    c.billetes = Array.from({ length: 23 }, (_, k) => T.caja({ t: [1, 0.07, 0.55], c: 'd', en: [3.6, 0.06 + k * 0.09, -0.6], dentro: maq, redondo: 0.3 }));
    c.rh = riel(maq, 1.8);
    c.etqH = T.etiqueta('', { obj: ancla(maq, [0, 2.4, -0.6]), cls: 'grande' });

    // --- balanza: brazo que se inclina y dos platos con cajas (x) y pesas ---
    const bal = c.bal = T.grupo();
    T.cilindro({ r: 0.5, r2: 0.7, h: 0.2, c: 'gris', en: [0, 0.1, -0.5], dentro: bal });
    T.cilindro({ r: 0.1, h: 2.6, c: 'gris', en: [0, 1.3, -0.5], dentro: bal });
    c.brazo = T.caja({ t: [6.4, 0.14, 0.24], c: 'blanco', en: [0, 2.65, -0.5], dentro: bal, redondo: 0.4 });
    const plato = () => {
      const g = T.grupo({ dentro: bal });
      T.cilindro({ r: 1.35, h: 0.08, c: 'n1', en: [0, 0, 0], dentro: g });
      T.cilindro({ r: 0.02, h: 1.3, c: 'gris', en: [0, 0.65, 0], dentro: g, sombra: false });
      return { g, cajas: Array.from({ length: 5 }, () => T.caja({ t: [0.42, 0.42, 0.42], c: 'a', dentro: g, redondo: 0.18 })),
        pesas: Array.from({ length: 24 }, () => T.caja({ t: [0.2, 0.2, 0.2], c: 'c', dentro: g, redondo: 0.2 })) };
    };
    c.pI = plato(); c.pD = plato();
    c.rb1 = riel(bal, 1.9); c.rb2 = riel(bal, 2.7);
    c.etqB = T.etiqueta('', { obj: ancla(bal, [0, 3.7, -0.5]), cls: 'grande' });
    const llena = (pl, nc, np) => {
      pl.cajas.forEach((o, i) => { T.ver(o, i < nc); o.position.set(-0.95 + i * 0.47, 0.25, 0.55); });
      pl.pesas.forEach((o, i) => { T.ver(o, i < np); o.position.set(-0.75 + (i % 7) * 0.25, 0.14 + Math.floor(i / 21) * 0.22, -0.05 - (Math.floor(i / 7) % 3) * 0.3); });
    };
    const termino = (n, y) => (n === 0 ? '' : n === 1 ? 'x' : `${n}x`) + (n && y ? ' + ' : '') + (y || !n ? y : '');
    function pintaBal() {
      let nI, pI, nD, pD, txt;
      if (c.bal === 'quita') { nI = 5 - c.qa; pI = 2 - c.qb; nD = 2 - c.qa; pD = 17 - c.qb; txt = `$${termino(nI, pI)} = ${termino(nD, pD)}$`; }
      else { nI = 4; pI = 0; nD = 0; pD = 24; txt = `$4x = 24$ · con cajas de ${c.w}: ${4 * c.w} y 24`; }
      llena(c.pI, nI, pI); llena(c.pD, nD, pD);
      const dif = (nI * c.w + pI) - (nD * c.w + pD), th = Math.max(-0.3, Math.min(0.3, dif * 0.03));
      T.anima(c.brazo, { rot: [0, 0, th] }, 500);
      T.anima(c.pI.g, { en: [-3.1 * Math.cos(th), 2.65 - 3.1 * Math.sin(th) - 1.35, -0.5] }, 500);
      T.anima(c.pD.g, { en: [3.1 * Math.cos(th), 2.65 + 3.1 * Math.sin(th) - 1.35, -0.5] }, 500);
      c.etqB.texto(txt);
    }

    function pinta() {
      pintaRecta();
      pintaBarra(c.b1, c.d, c.k, 'a'); pintaBarra(c.b2, c.d2, c.k2, 'c');
      c.laminas.forEach((o, i) => { T.color(o, i < c.n ? 'b' : 'gris'); o.position.y = i < c.n ? 0.16 : 0.08; });
      c.etqL.texto(`${c.n} de 30`);
      ponTramo(c.t1, 0, 10); ponTramo(c.t2, 10, 10 + c.g); ponTramo(c.t3, 10 + c.g, 40);
      c.etqD.texto(`$40 - 10 - ${c.g} = ${30 - c.g}$ mil`);
      c.celdas.forEach((o, i) => { T.color(o, i < c.casillas ? 'b' : 'gris'); o.position.y = i < c.casillas ? 0.18 : 0.1; });
      c.etqC.texto(`$${(c.casillas / 100).toFixed(2)} = \\tfrac{${c.casillas}}{100}$`);
      c.cifras.forEach((o, i) => { o.position.x = P(-i + c.e); });
      c.ceros.forEach((o, i) => { const hay = i < -c.e; T.ver(o, hay); if (hay) o.position.x = P(-i); });
      const fact = ['0.01', '0.1', '1', '10', '100'][c.e + 2];
      c.etqG.texto(`$2.45 \\times ${fact} = ${+(245 * 10 ** (c.e - 2)).toFixed(4)}$`);
      const precio = 600 * (1 + c.p / 100);
      c.colu.scale.y = precio / 300; c.colu.position.y = precio / 600; c.tapa.position.y = precio / 300 + 0.1;
      c.etqP.texto(`$600 \\cdot ${+(1 + c.p / 100).toFixed(2)} = ${Math.round(precio)}$ mil`);
      c.horas.forEach((o, i) => T.ver(o, i < c.h));
      c.billetes.forEach((o, i) => T.ver(o, i < 2 * c.h + 3));
      c.etqH.texto(`$3 + 2 \\cdot ${c.h} = ${2 * c.h + 3}$ mil`);
      pintaBal();
    }
    c.pinta = pinta;
    const todos = ['rec', 'fr', 'lam', 'din', 'cien', 'dig', 'col', 'maq', 'bal'];
    c.muestra = cual => todos.forEach(n => T.ver(c[n], n === cual));
    c.riel = enRiel;
    c.X = X;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-base-1': {
      0: {
        invita: 'Esta fila de números sigue a los dos lados del cero. Arrastra la ficha hasta el lugar que quiere decir «debo 2 mil pesos».',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'pon'; c.pos = 3; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.3], 700);
          T.arrastra(c.ficha, { eje: 'x', de: -8, a: 8, paso: 1, valor: 3, nombre: 'Ficha', texto: v => (v < 0 ? '−' + -v : String(v)), mapa: c.X, al: v => { c.pos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pos === -2, bien: 'Deber 2 mil es estar por debajo de la nada: −2, dos pasos a la izquierda del cero. A la izquierda viven los negativos.', resuelve(c) { c.pos = -2; c.pinta(); } },
      },
      8: {
        invita: 'El termómetro marca 2 grados. Arrastra la ficha para que la temperatura baje 7 grados. ¿Dónde queda y qué cuenta se escribe?',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'suma'; c.ini = 2; c.s = 0; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.3], 700);
          T.arrastra(c.ficha, { eje: 'x', de: -10, a: 6, paso: 1, valor: 0, nombre: 'Cambio de temperatura', texto: v => (v > 0 ? `sube ${v}` : v < 0 ? `baja ${-v}` : 'sin cambio'), mapa: v => c.X(2 + v), al: v => { c.s = v; c.pinta(); } });
        },
        meta: { cumple: c => c.s === -7, bien: 'Siete pasos a la izquierda: pasas por el cero y quedas en −5. Bajar es sumar un negativo: 2 + (−7) = −5.', resuelve(c) { c.s = -7; c.pinta(); } },
      },
      13: {
        invita: 'La ficha sale del 4 y aquí se resta. Arrastra la ficha clara de abajo para escoger qué número restas, hasta que la ficha de arriba llegue a 7.',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'resta'; c.ini = 4; c.b = 0; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.6], 700);
          T.arrastra(c.marca, { eje: 'x', de: -4, a: 8, paso: 1, valor: 0, nombre: 'Número que restas', texto: v => (v < 0 ? '−' + -v : String(v)), mapa: c.X, al: v => { c.b = v; c.pinta(); } });
        },
        meta: { cumple: c => c.b === -3, bien: 'Para subir a 7 hubo que restar −3: quitar una deuda de 3 mil sube el saldo. 4 − (−3) = 4 + 3 = 7.', resuelve(c) { c.b = -3; c.pinta(); } },
      },
      22: {
        invita: 'Cada salto mide −2, una deuda de 2 mil. Arrastra la ficha clara para cambiar las veces, también hacia los negativos, hasta que la cadena caiga en 6.',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'veces'; c.s = -2; c.v = 1; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.6], 700);
          T.arrastra(c.marca, { eje: 'x', de: -4, a: 4, paso: 1, valor: 1, nombre: 'Veces', texto: v => `${v < 0 ? '−' + -v : v} veces`, mapa: c.X, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === -3, bien: 'Con veces negativas la cadena da la vuelta en el cero: (−2) · (−3) = 6. Menos por menos da más.', resuelve(c) { c.v = -3; c.pinta(); } },
      },
    },
    'icf-ma-base-2': {
      2: {
        invita: 'Esta barra es un entero. Mueve un mando para partirla en pedazos iguales y el otro para tomar algunos, hasta mostrar tres quintos de la barra.',
        pon(T, c) {
          c.muestra('fr'); c.d = 1; c.k = 0; c.d2 = 0; c.k2 = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, 0.2], 700);
          T.arrastra(c.r1, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Partes iguales', texto: v => `${v} partes`, mapa: v => c.riel(v, 1, 10), al: v => { c.d = v; c.k = Math.min(c.k, v); c.pinta(); } });
          T.arrastra(c.r2, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Partes que tomas', texto: v => `tomas ${v}`, mapa: v => c.riel(v, 0, 10), al: v => { c.k = Math.min(v, c.d); c.pinta(); } });
        },
        meta: { cumple: c => c.d === 5 && c.k === 3, bien: 'Tres quintos: abajo va el 5, las partes iguales en que se parte; arriba el 3, las que se toman.', resuelve(c) { c.d = 5; c.k = 3; c.pinta(); } },
      },
      6: {
        invita: 'Arriba hay dos tercios de barra. Mueve los mandos para partir la barra de abajo en otro número de pedazos y tomar los que cubran lo mismo que la de arriba.',
        pon(T, c) {
          c.muestra('fr'); c.d = 3; c.k = 2; c.d2 = 2; c.k2 = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, 0.2], 700);
          T.arrastra(c.r1, { eje: 'x', de: 2, a: 12, paso: 1, valor: 2, nombre: 'Partes de abajo', texto: v => `${v} partes`, mapa: v => c.riel(v, 2, 12), al: v => { c.d2 = v; c.k2 = Math.min(c.k2, v); c.pinta(); } });
          T.arrastra(c.r2, { eje: 'x', de: 0, a: 12, paso: 1, valor: 0, nombre: 'Partes que tomas abajo', texto: v => `tomas ${v}`, mapa: v => c.riel(v, 0, 12), al: v => { c.k2 = Math.min(v, c.d2); c.pinta(); } });
        },
        meta: { cumple: c => c.d2 !== 3 && c.k2 * 3 === 2 * c.d2, bien: 'Lo pintado no cambió: 2/3 = 4/6 = 8/12. Multiplicar arriba y abajo por el mismo número da la misma cantidad.', resuelve(c) { c.d2 = 6; c.k2 = 4; c.pinta(); } },
      },
      18: {
        invita: 'Hay 30 láminas en 5 filas iguales. Mueve el mando para encender dos quintos de todas las láminas y cuenta cuántas son.',
        pon(T, c) {
          c.muestra('lam'); c.n = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.4], 700);
          T.arrastra(c.rl, { eje: 'x', de: 0, a: 30, paso: 1, valor: 0, nombre: 'Láminas encendidas', texto: v => `${v} láminas`, mapa: v => c.riel(v, 0, 30), al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 12, bien: 'Treinta repartidas en 5 grupos son 6 por grupo; dos quintos son dos grupos: 12 láminas.', resuelve(c) { c.n = 12; c.pinta(); } },
      },
      22: {
        invita: 'Había 40 mil y el almuerzo se llevó un cuarto. Arrastra el mando para gastar ahora un tercio de lo que queda y lee cuánto sobra.',
        pon(T, c) {
          c.muestra('din'); c.g = 0; c.pinta(); T.camara([0, 6, 8], [0, 0.4, 0], 700);
          T.arrastra(c.rd, { eje: 'x', de: 0, a: 30, paso: 5, valor: 0, nombre: 'Segundo gasto', texto: v => `${v} mil`, mapa: v => c.riel(v, 0, 30), al: v => { c.g = v; c.pinta(); } });
        },
        meta: { cumple: c => c.g === 10, bien: 'Lo que quedaba eran 30 mil, y un tercio de 30 son 10 mil: sobran 20 mil. El tercio se saca de lo que quedó, no de los 40.', resuelve(c) { c.g = 10; c.pinta(); } },
      },
    },
    'icf-ma-base-3': {
      2: {
        invita: 'Esta placa es un entero partido en 100 casillas. Mueve el mando para encender justo las casillas que forman 0.25.',
        pon(T, c) {
          c.muestra('cien'); c.casillas = 0; c.pinta(); T.camara([0, 8, 6], [0.4, 0, -0.6], 700);
          T.arrastra(c.rc, { eje: 'x', de: 0, a: 100, paso: 1, valor: 0, nombre: 'Casillas encendidas', texto: v => `${v} de 100`, mapa: v => c.riel(v, 0, 100), al: v => { c.casillas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.casillas === 25, bien: 'Dos filas y cinco casillas: 25 de 100. Una fila es una décima y una casilla, una centésima; 0.25 es un cuarto de la placa.', resuelve(c) { c.casillas = 25; c.pinta(); } },
      },
      6: {
        invita: 'Este número es 2.45. Mueve el mando para multiplicarlo por 10, 100, 0.1 o 0.01 y mira cómo corren las cifras frente al punto. Déjalo por 100.',
        pon(T, c) {
          c.muestra('dig'); c.e = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.4, 0.3], 700);
          T.arrastra(c.rg, { eje: 'x', de: -2, a: 2, paso: 1, valor: 0, nombre: 'Multiplicar por', texto: v => ['0.01', '0.1', '1', '10', '100'][v + 2], mapa: v => c.riel(v, -2, 2), al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === 2, bien: 'Por 100 las cifras corren dos lugares, tantos como ceros: 2.45 × 100 = 245. Por 0.1 o 0.01 corren hacia el otro lado.', resuelve(c) { c.e = 2; c.pinta(); } },
      },
      16: {
        invita: 'La columna gris es un arriendo de 600 mil. Arrastra hacia arriba la tapa de la columna azul hasta que valga 690 mil. ¿Por qué número quedó multiplicado?',
        pon(T, c) {
          c.muestra('col'); c.p = 0; c.pinta(); T.camara([1.5, 4.5, 8], [0, 1.4, 0], 700);
          T.arrastra(c.tapa, { eje: 'y', de: -50, a: 50, paso: 5, valor: 0, nombre: 'Cambio del precio', texto: v => `${v > 0 ? '+' : ''}${v} %`, mapa: v => 2 * (1 + v / 100) + 0.1, al: v => { c.p = v; c.pinta(); } });
        },
        meta: { cumple: c => c.p === 15, bien: 'Subió el 15 %: ahora es el 115 % del precio, 600 · 1.15 = 690. Subir un porcentaje es multiplicar por 1 más el cambio.', resuelve(c) { c.p = 15; c.pinta(); } },
      },
    },
    'icf-ma-base-4': {
      11: {
        invita: 'Esta máquina del parqueadero multiplica las horas por 2 y luego suma 3 mil. Mueve el mando de las horas hasta que cobre 17 mil.',
        pon(T, c) {
          c.muestra('maq'); c.h = 1; c.pinta(); T.camara([0, 6, 8], [0, 0.8, -0.3], 700);
          T.arrastra(c.rh, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Horas', texto: v => `${v} h`, mapa: v => c.riel(v, 1, 10), al: v => { c.h = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h === 7, bien: 'Con 7 horas: 2 · 7 = 14 y 14 + 3 = 17. Al revés se deshace primero lo último: 17 − 3 = 14 y 14 ÷ 2 = 7.', resuelve(c) { c.h = 7; c.pinta(); } },
      },
      15: {
        invita: 'La balanza está derecha: 5 cajas y 2 pesas a un lado, 2 cajas y 17 pesas al otro. Mueve los mandos para quitar cajas y pesas de los dos platos hasta dejar las cajas solas en un lado.',
        pon(T, c) {
          c.muestra('bal'); c.bal = 'quita'; c.w = 5; c.qa = 0; c.qb = 0; c.pinta(); T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Cajas que quitas de cada plato', texto: v => `${v} cajas`, mapa: v => c.riel(v, 0, 2), al: v => { c.qa = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Pesas que quitas de cada plato', texto: v => `${v} pesas`, mapa: v => c.riel(v, 0, 2), al: v => { c.qb = v; c.pinta(); } });
        },
        meta: { cumple: c => c.qa === 2 && c.qb === 2, bien: 'Quitando lo mismo de los dos platos sigue derecha: queda 3x = 15, así que cada caja pesa 5.', resuelve(c) { c.qa = 2; c.qb = 2; c.pinta(); } },
      },
      19: {
        invita: 'Ahora 4 cajas iguales equilibran 24 pesas. Mueve el mando del peso de cada caja y mira hacia dónde se inclina, hasta dejar la balanza derecha.',
        pon(T, c) {
          c.muestra('bal'); c.bal = 'prueba'; c.w = 1; c.pinta(); T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Peso de cada caja', texto: v => `${v} pesas`, mapa: v => c.riel(v, 1, 9), al: v => { c.w = v; c.pinta(); } });
        },
        meta: { cumple: c => c.w === 6, bien: 'Con cajas de 6 queda derecha: 4 · 6 = 24. Despejar es partir los dos lados en 4: x = 6.', resuelve(c) { c.w = 6; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-cuentas.js
// Maqueta 3D del mundo «Las Cuentas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la misma
// mesa: bloques de base diez (placas de cien, barras de diez y cubitos), una recta para redondear, filas de puntos, un
// rectángulo que se corta, dulces que se reparten en bolsas, baldosas en filas, dos conejos que saltan y dos varillas que se
// cortan en trozos. Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-cuentas'] = {
  titulo: 'Bloques, filas, bolsas y varillas en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { C: 0, D: 0, U: 2, cambios: 0, eleg: 0, filas: 3, cols: 6, corte: 12, r: 0, w: 3, sa: 0, sb: 0, trozo: 1 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);

    // --- bloques de base diez: tres bandejas (centenas, decenas, unidades) ---
    const blo = c.blo = T.grupo();
    const s = 0.22;
    const bandeja = (x, w) => T.caja({ t: [w, 0.08, 3.2], c: 'n1', en: [x, 0.04, -0.4], dentro: blo, sombra: false });
    bandeja(-3, 2.8); bandeja(0.05, 2.8);
    const uG = c.uG = T.grupo({ dentro: blo });
    T.caja({ t: [2.2, 0.08, 3.2], c: 'n1', en: [3.1, 0.04, -0.4], dentro: uG, sombra: false });
    c.placas = Array.from({ length: 9 }, (_, i) => T.caja({ t: [10 * s, s, 10 * s], c: 'a', en: [-3, 0.2 + i * 0.26, -0.4], dentro: blo, redondo: 0.1 }));
    c.barras = Array.from({ length: 9 }, (_, i) => T.caja({ t: [s, s, 10 * s], c: 'b', en: [-1.03 + i * 0.27, 0.2, -0.4], dentro: blo, redondo: 0.3 }));
    c.cubos = Array.from({ length: 34 }, (_, i) => T.caja({ t: [s, s, s], c: 'd', en: [2.35 + (i % 6) * 0.29, 0.2, -1.75 + Math.floor(i / 6) * 0.29], dentro: uG, redondo: 0.25 }));
    c.etqCol = [-3, 0.05, 3.1].map(x => T.etiqueta('', { obj: ancla(blo, [x, 0.2, 1.75]), cls: 'num' }));
    c.etqN = T.etiqueta('', { obj: ancla(blo, [0, 3.1, -0.4]), cls: 'grande' });
    c.rb1 = riel(blo, 2.25); c.rb2 = riel(blo, 2.85);
    T.toca(uG, () => {
      if (c.modo !== 'cambia') return;
      if (c.U >= 10) { c.U -= 10; c.D += 1; c.cambios++; T.dice('Diez sueltos se cambian por una barra de diez.'); }
      else T.dice('Ya hay menos de diez sueltos: no alcanza para otra barra.');
      c.pinta();
    });

    // --- recta para redondear: de 300 a 400 ---
    const red = c.red = T.grupo();
    const R = v => -4 + (v - 300) * 0.08;
    T.caja({ t: [8.4, 0.12, 0.5], c: 'n1', en: [0, 0.06, 0], dentro: red });
    for (let v = 300; v <= 400; v += 10) T.caja({ t: [0.04, 0.2, v % 50 ? 0.4 : 0.7], c: v === 350 ? 'c' : 'blanco', en: [R(v), 0.14, 0], dentro: red, sombra: false });
    T.etiqueta('350', { obj: ancla(red, [R(350), 0.2, 0.8]), cls: 'num' });
    c.fichaR = T.cilindro({ r: 0.2, h: 0.3, c: 'd', en: [R(368), 0.3, 0], dentro: red });
    T.etiqueta('368', { obj: c.fichaR, off: [0, 0.5, 0], cls: 'grande' });
    c.banderas = [300, 400].map(v => {
      const g = T.grupo({ en: [R(v), 0, -0.6], dentro: red });
      T.cilindro({ r: 0.04, h: 1.8, c: 'gris', en: [0, 0.9, 0], dentro: g });
      g.userData.tela = T.caja({ t: [0.8, 0.5, 0.05], c: 'a', en: [0.42, 1.5, 0], dentro: g });
      T.etiqueta(String(v), { obj: g, off: [0, 2.1, 0], cls: 'grande' });
      T.toca(g, () => { if (c.modo !== 'redondea') return; c.eleg = v; c.pinta(); T.dice(v === 400 ? 'De 368 a 400 faltan 32; a 300 hay 68.' : 'De 300 a 368 hay 68 pasos, y hasta 400 solo 32.'); });
      return g;
    });
    c.tramos = [T.caja({ t: [1, 0.1, 0.2], c: 'b', en: [0, 0.4, 0.5], dentro: red }), T.caja({ t: [1, 0.1, 0.2], c: 'c', en: [0, 0.4, 0.5], dentro: red })];
    c.etqRd = T.etiqueta('', { obj: ancla(red, [0, 2.8, -0.6]), cls: 'grande' });

    // --- filas de puntos (hasta 6 filas de 9) ---
    const pun = c.pun = T.grupo();
    c.puntos = Array.from({ length: 54 }, () => T.esfera({ r: 0.17, c: 'b', dentro: pun }));
    c.rp1 = riel(pun, 1.9); c.rp2 = riel(pun, 2.7);
    c.etqP = T.etiqueta('', { obj: ancla(pun, [0, 2.4, -1.2]), cls: 'grande' });

    // --- rectángulo de 6 filas por 24 columnas, con una cuchilla ---
    const rec = c.rec = T.grupo();
    const q = 0.3, X0 = -3.6;
    c.recA = T.caja({ t: [1, 0.2, 6 * q], c: 'a', en: [0, 0.1, -0.4], dentro: rec, redondo: 0.05 });
    c.recB = T.caja({ t: [1, 0.2, 6 * q], c: 'c', en: [0, 0.1, -0.4], dentro: rec, redondo: 0.05 });
    for (let k = 1; k < 24; k++) T.caja({ t: [0.02, 0.22, 6 * q], c: 'n', en: [X0 + k * q, 0.12, -0.4], dentro: rec, sombra: false });
    for (let k = 1; k < 6; k++) T.caja({ t: [24 * q, 0.22, 0.02], c: 'n', en: [0, 0.12, -0.4 - 3 * q + k * q], dentro: rec, sombra: false });
    c.cuchilla = T.caja({ t: [0.08, 0.6, 6 * q + 0.8], c: 'blanco', en: [0, 0.32, -0.4], dentro: rec });
    c.etqA = T.etiqueta('', { obj: c.recA, off: [0, 0.6, -1.4], cls: 'grande' });
    c.etqB = T.etiqueta('', { obj: c.recB, off: [0, 0.6, -1.4], cls: 'grande' });
    c.etqRec = T.etiqueta('', { obj: ancla(rec, [0, 0.3, 1.6]), cls: 'grande' });

    // --- 23 dulces y 4 bolsas ---
    const bol = c.bol = T.grupo();
    c.bolsas = [-3.3, -1.1, 1.1, 3.3].map(x => T.cilindro({ r: 0.75, r2: 0.6, h: 0.5, c: 'n1', en: [x, 0.25, -1.2], dentro: bol, opac: 0.7 }));
    c.dulces = Array.from({ length: 23 }, () => T.esfera({ r: 0.14, c: 'd', dentro: bol }));
    T.caja({ t: [2.4, 0.06, 1.2], c: 'gris', en: [0, 0.03, 1.0], dentro: bol, sombra: false });
    c.rr = riel(bol, 2.4);
    c.etqBol = T.etiqueta('', { obj: ancla(bol, [0, 2.2, -1.2]), cls: 'grande' });

    // --- 28 baldosas en filas de un ancho ---
    const bal = c.bal = T.grupo();
    c.baldosas = Array.from({ length: 28 }, () => T.caja({ t: [0.32, 0.1, 0.32], c: 'b', dentro: bal, redondo: 0.2 }));
    c.rw = riel(bal, 2.7);
    c.etqW = T.etiqueta('', { obj: ancla(bal, [3.4, 1.2, -1.2]), cls: 'grande' });

    // --- dos conejos que saltan de 4 en 4 y de 10 en 10 (recta de 0 a 40) ---
    const con = c.con = T.grupo();
    const K = v => -4 + v * 0.2;
    [-0.7, 0.7].forEach(z => T.caja({ t: [8.4, 0.08, 0.5], c: 'n1', en: [0, 0.04, z], dentro: con, sombra: false }));
    for (let v = 0; v <= 40; v += 2) T.caja({ t: [0.03, 0.12, 2], c: v % 10 ? 'gris' : 'blanco', en: [K(v), 0.08, 0], dentro: con, sombra: false });
    [0, 20, 40].forEach(v => T.etiqueta(String(v), { obj: ancla(con, [K(v), 0.1, 1.4]), cls: 'num' }));
    const conejo = (z, col) => {
      const g = T.grupo({ en: [K(0), 0, z], dentro: con });
      T.esfera({ r: 0.26, c: col, en: [0, 0.3, 0], dentro: g });
      T.esfera({ r: 0.16, c: col, en: [0.18, 0.55, 0], dentro: g });
      [-0.06, 0.06].forEach(dz => T.cilindro({ r: 0.04, h: 0.32, c: col, en: [0.18, 0.82, dz], dentro: g }));
      return g;
    };
    c.conA = conejo(-0.7, 'b'); c.conB = conejo(0.7, 'c');
    c.etqKa = T.etiqueta('', { obj: c.conA, off: [0, 1.25, 0], cls: 'num' });
    c.etqKb = T.etiqueta('', { obj: c.conB, off: [0, 1.25, 0], cls: 'num' });
    c.arcos = [];
    c.rk1 = riel(con, 1.9); c.rk2 = riel(con, 2.7);
    const arco = (a, b, z, col) => {
      const pts = [];
      for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([K(a) + (K(b) - K(a)) * t, 0.12 + Math.sin(Math.PI * t) * 0.5, z]); }
      c.arcos.push(T.tubo(pts, { r: 0.03, c: col, dentro: con, tension: 0.5 }));
    };

    // --- dos varillas: 18 y 24 cm (0.3 por cm) ---
    const var_ = c.var = T.grupo();
    const V = 0.3;
    c.varillas = [18, 24].map((L, j) => ({ L, z: j ? 0.4 : -0.8, trozos: Array.from({ length: 24 }, () => T.caja({ t: [1, 0.22, 0.3], c: j ? 'c' : 'b', dentro: var_, redondo: 0.2 })), sobra: T.caja({ t: [1, 0.22, 0.3], c: 'd', dentro: var_, redondo: 0.2 }) }));
    c.varillas.forEach(v => T.etiqueta(`${v.L} cm`, { obj: ancla(var_, [-4.6, 0.3, v.z]), cls: 'num' }));
    c.rv = riel(var_, 2.2);
    c.etqV = T.etiqueta('', { obj: ancla(var_, [0, 1.9, -0.6]), cls: 'grande' });

    function pinta() {
      // bloques
      c.placas.forEach((o, i) => T.ver(o, i < c.C));
      c.barras.forEach((o, i) => T.ver(o, i < c.D));
      c.cubos.forEach((o, i) => T.ver(o, i < c.U));
      c.etqCol[0].texto(`centenas: ${c.C}`); c.etqCol[1].texto(`decenas: ${c.D}`); c.etqCol[2].texto(`unidades: ${c.U}`);
      const n = 100 * c.C + 10 * c.D + c.U;
      c.etqN.texto(c.U > 9 || c.D > 9 ? `$${10 * c.D} + ${c.U} = ${n}$` : `$${n}$`);
      // redondear
      c.banderas.forEach(g => T.color(g.userData.tela, g === c.banderas[c.eleg === 400 ? 1 : 0] && c.eleg ? 'd' : 'a'));
      const pon = (o, a, b) => { o.scale.x = Math.max(0.01, R(b) - R(a)); o.position.x = (R(a) + R(b)) / 2; };
      pon(c.tramos[0], 300, 368); pon(c.tramos[1], 368, 400);
      c.tramos.forEach(o => T.ver(o, !!c.eleg));
      c.etqRd.texto(c.eleg ? `$368 \\approx ${c.eleg}$` : '¿300 o 400?');
      // puntos
      c.puntos.forEach((o, i) => {
        const f = Math.floor(i / 9), k = i % 9, hay = f < c.filas && k < c.cols;
        T.ver(o, hay); if (hay) o.position.set((k - (c.cols - 1) / 2) * 0.55, 0.2, -1.6 + (f - (c.filas - 1) / 2) * 0.55);
      });
      c.etqP.texto(`$${c.filas} \\cdot ${c.cols} = ${c.filas * c.cols}$`);
      // rectángulo
      c.recA.scale.x = c.corte * q; c.recA.position.x = X0 + c.corte * q / 2;
      c.recB.scale.x = (24 - c.corte) * q; c.recB.position.x = X0 + (24 + c.corte) * q / 2;
      c.cuchilla.position.x = X0 + c.corte * q;
      c.etqA.texto(`$6 \\cdot ${c.corte} = ${6 * c.corte}$`); c.etqB.texto(`$6 \\cdot ${24 - c.corte} = ${6 * (24 - c.corte)}$`);
      c.etqRec.texto(`$${6 * c.corte} + ${6 * (24 - c.corte)} = 144$`);
      // dulces
      const r = Math.min(c.r, 5);
      c.dulces.forEach((o, i) => {
        if (i < 4 * r) { const b = i % 4, k = Math.floor(i / 4); o.position.set(c.bolsas[b].position.x + ((k % 3) - 1) * 0.3, 0.62 + Math.floor(k / 3) * 0.26, -1.2 + (k % 2 ? 0.15 : -0.15)); }
        else { const k = i - 4 * r; o.position.set(-1 + (k % 7) * 0.32, 0.2 + Math.floor(k / 21) * 0.26, 0.7 + (Math.floor(k / 7) % 3) * 0.3); }
      });
      c.etqBol.texto(c.r > 5 ? 'quedan 3: no alcanza otra ronda' : `$4 \\cdot ${r} = ${4 * r}$ · quedan ${23 - 4 * r}`);
      // baldosas
      const sob = 28 % c.w;
      c.baldosas.forEach((o, i) => {
        const f = Math.floor(i / c.w), k = i % c.w;
        o.position.set(-2.4 + (k - (c.w - 1) / 2) * 0.36, 0.08, -2.7 + f * 0.36);
        T.color(o, i >= 28 - sob ? 'd' : 'b');
      });
      c.etqW.texto(sob ? `filas de ${c.w}: sobran ${sob}` : `$28 = ${c.w} \\cdot ${28 / c.w}$`);
      // conejos
      c.arcos.forEach(o => T.quita(o)); c.arcos = [];
      for (let i = 0; i < c.sa; i++) arco(4 * i, 4 * i + 4, -0.7, 'b');
      for (let i = 0; i < c.sb; i++) arco(10 * i, 10 * i + 10, 0.7, 'c');
      c.conA.position.x = K(4 * c.sa); c.conB.position.x = K(10 * c.sb);
      c.etqKa.texto(String(4 * c.sa)); c.etqKb.texto(String(10 * c.sb));
      // varillas
      c.varillas.forEach(v => {
        const m = Math.floor(v.L / c.trozo), resto = v.L - m * c.trozo;
        v.trozos.forEach((o, i) => { T.ver(o, i < m); if (i < m) { o.scale.x = c.trozo * V - 0.06; o.position.set(-4.2 + (i + 0.5) * c.trozo * V, 0.15, v.z); } });
        T.ver(v.sobra, resto > 0);
        if (resto) { v.sobra.scale.x = resto * V - 0.06; v.sobra.position.set(-4.2 + (m * c.trozo + resto / 2) * V, 0.15, v.z); }
      });
      const s18 = 18 % c.trozo, s24 = 24 % c.trozo;
      c.etqV.texto(!s18 && !s24 ? `trozos de ${c.trozo}: no sobra nada` : `trozos de ${c.trozo}: sobran ${s18} y ${s24}`);
    }
    c.pinta = pinta;
    const todos = ['blo', 'red', 'pun', 'rec', 'bol', 'bal', 'con', 'var'];
    c.muestra = cual => todos.forEach(k => T.ver(c[k], k === cual));
    c.riel = enRiel;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-cuentas-1': {
      4: {
        invita: 'Arma el número 352 con bloques: mueve los mandos de las placas de cien y de las barras de diez. Los 2 cubitos sueltos ya están puestos.',
        pon(T, c) {
          c.muestra('blo'); c.modo = 'arma'; c.C = 0; c.D = 0; c.U = 2; c.pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Placas de cien', texto: v => `${v} placas`, mapa: v => c.riel(v, 0, 9), al: v => { c.C = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Barras de diez', texto: v => `${v} barras`, mapa: v => c.riel(v, 0, 9), al: v => { c.D = v; c.pinta(); } });
        },
        meta: { cumple: c => c.C === 3 && c.D === 5, bien: 'Tres placas de cien, cinco barras de diez y dos sueltos: 300 + 50 + 2 = 352. Cada cifra vale según su lugar.', resuelve(c) { c.C = 3; c.D = 5; c.pinta(); } },
      },
      8: {
        invita: 'Con estos bloques se lee 48. Mueve los mandos para tener 4 centenas y 8 unidades, sin ninguna decena, y mira qué cifra queda en el medio.',
        pon(T, c) {
          c.muestra('blo'); c.modo = 'arma'; c.C = 0; c.D = 4; c.U = 8; c.pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Placas de cien', texto: v => `${v} placas`, mapa: v => c.riel(v, 0, 9), al: v => { c.C = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 9, paso: 1, valor: 4, nombre: 'Barras de diez', texto: v => `${v} barras`, mapa: v => c.riel(v, 0, 9), al: v => { c.D = v; c.pinta(); } });
        },
        meta: { cumple: c => c.C === 4 && c.D === 0, bien: 'Cuatrocientos ocho: el 0 guarda el puesto de las decenas vacías. Sin él, el 4 caería a las decenas y quedaría 48.', resuelve(c) { c.C = 4; c.D = 0; c.pinta(); } },
      },
      18: {
        invita: 'La ficha está en 368. Toca la bandera de la centena que le queda más cerca, la de 300 o la de 400, y mira los dos tramos.',
        pon(T, c) { c.muestra('red'); c.modo = 'redondea'; c.eleg = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.8, 0], 700); },
        meta: { cumple: c => c.eleg === 400, bien: '368 queda a 68 de 300 y a 32 de 400: redondeado a la centena es 400. Si cayera justo en 350, por acuerdo se sube.', resuelve(c) { c.eleg = 400; c.pinta(); } },
      },
      22: {
        invita: 'Hay 5 barras de diez y 34 cubitos sueltos: demasiados. Toca el montón de sueltos para cambiar diez de ellos por una barra, hasta que ninguna columna pase de 9.',
        pon(T, c) { c.muestra('blo'); c.modo = 'cambia'; c.C = 0; c.D = 5; c.U = 34; c.cambios = 0; c.pinta(); T.camara([1.5, 7, 7], [1, 0.5, -0.3], 700); },
        meta: { cumple: c => c.U < 10, bien: 'Quedan 8 barras y 4 sueltos: 84, la misma cantidad que 50 + 34. Cambiar de a diez no cambia cuánto hay: solo lo escribe bien.', resuelve(c) { c.D = 8; c.U = 4; c.cambios = 3; c.pinta(); } },
      },
    },
    'icf-ma-cuentas-2': {
      11: {
        invita: 'Aquí hay 3 filas de 6 puntos. Mueve los mandos para acomodar los mismos puntos en 6 filas iguales y compara los dos totales.',
        pon(T, c) {
          c.muestra('pun'); c.filas = 3; c.cols = 6; c.pinta(); T.camara([0, 7.5, 7], [0, 0.2, -0.4], 700);
          T.arrastra(c.rp1, { eje: 'x', de: 1, a: 6, paso: 1, valor: 3, nombre: 'Filas', texto: v => `${v} filas`, mapa: v => c.riel(v, 1, 6), al: v => { c.filas = v; c.pinta(); } });
          T.arrastra(c.rp2, { eje: 'x', de: 1, a: 9, paso: 1, valor: 6, nombre: 'Puntos por fila', texto: v => `${v} por fila`, mapa: v => c.riel(v, 1, 9), al: v => { c.cols = v; c.pinta(); } });
        },
        meta: { cumple: c => c.filas === 6 && c.cols === 3, bien: 'Seis filas de 3 son los mismos 18 puntos: 3 · 6 = 6 · 3. El orden de los factores no cambia el producto.', resuelve(c) { c.filas = 6; c.cols = 3; c.pinta(); } },
      },
      15: {
        invita: 'Este rectángulo tiene 6 filas de 24 cuadritos. Arrastra la cuchilla blanca para separar las decenas de las unidades del 24 y lee las dos cuentas.',
        pon(T, c) {
          c.muestra('rec'); c.corte = 12; c.pinta(); T.camara([0, 7, 6.5], [0, 0, -0.2], 700);
          T.arrastra(c.cuchilla, { eje: 'x', de: 1, a: 23, paso: 1, valor: 12, nombre: 'Dónde cortar', texto: v => `${v} y ${24 - v}`, mapa: v => -3.6 + v * 0.3, al: v => { c.corte = v; c.pinta(); } });
        },
        meta: { cumple: c => c.corte === 20 || c.corte === 4, bien: 'El 24 se parte en 20 y 4: 6 · 20 = 120 y 6 · 4 = 24. Juntos, 120 + 24 = 144. Cada pedazo sale de una tabla.', resuelve(c) { c.corte = 20; c.pinta(); } },
      },
      19: {
        invita: 'Hay 23 dulces para 4 bolsas iguales. Mueve el mando para repartir ronda por ronda, un dulce a cada bolsa, hasta que ya no alcance para otra.',
        pon(T, c) {
          c.muestra('bol'); c.r = 0; c.pinta(); T.camara([0, 7, 7], [0, 0.4, -0.2], 700);
          T.arrastra(c.rr, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Rondas', texto: v => `${v} rondas`, mapa: v => c.riel(v, 0, 6), al: v => { c.r = v; c.pinta(); } });
        },
        meta: { cumple: c => c.r === 5, bien: 'Cinco rondas: 4 · 5 = 20 repartidos y sobran 3, menos que las 4 bolsas. Así 23 = 4 · 5 + 3: cociente 5 y residuo 3.', resuelve(c) { c.r = 5; c.pinta(); } },
      },
    },
    'icf-ma-cuentas-3': {
      8: {
        invita: 'Acomoda las 28 baldosas en filas iguales: mueve el mando del ancho de la fila y busca un ancho, aparte de 1 y 2, en el que no sobre ninguna.',
        pon(T, c) {
          c.muestra('bal'); c.w = 3; c.pinta(); T.camara([0, 8.5, 6], [-0.8, 0, -0.6], 700);
          T.arrastra(c.rw, { eje: 'x', de: 2, a: 14, paso: 1, valor: 3, nombre: 'Baldosas por fila', texto: v => `${v} por fila`, mapa: v => c.riel(v, 2, 14), al: v => { c.w = v; c.pinta(); } });
        },
        meta: { cumple: c => c.w > 2 && 28 % c.w === 0, bien: 'Sin sobrantes: 28 = 4 · 7. Cada rectángulo que sirve da dos divisores a la vez; los de 28 son 1, 2, 4, 7, 14 y 28.', resuelve(c) { c.w = 4; c.pinta(); } },
      },
      10: {
        invita: 'Dos conejos salen del 0: uno salta de 4 en 4 y el otro de 10 en 10. Mueve los mandos de sus saltos y busca el primer número donde caen los dos.',
        pon(T, c) {
          c.muestra('con'); c.sa = 0; c.sb = 0; c.pinta(); T.camara([0, 6, 7.5], [0, 0.4, 0.2], 700);
          T.arrastra(c.rk1, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Saltos de 4', texto: v => `${v} saltos`, mapa: v => c.riel(v, 0, 10), al: v => { c.sa = v; c.pinta(); } });
          T.arrastra(c.rk2, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Saltos de 10', texto: v => `${v} saltos`, mapa: v => c.riel(v, 0, 4), al: v => { c.sb = v; c.pinta(); } });
        },
        meta: { cumple: c => 4 * c.sa === 20 && 10 * c.sb === 20, bien: 'Coinciden primero en el 20: uno dio 5 saltos y el otro 2. El 20 es el primer múltiplo común de 4 y 10, su mcm.', resuelve(c) { c.sa = 5; c.sb = 2; c.pinta(); } },
      },
      22: {
        invita: 'Hay varillas de 18 y de 24 cm. Mueve el mando del largo del trozo y busca el trozo más largo que corta las dos sin que sobre nada.',
        pon(T, c) {
          c.muestra('var'); c.trozo = 1; c.pinta(); T.camara([0, 6.5, 7.5], [0, 0.2, -0.2], 700);
          T.arrastra(c.rv, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Largo del trozo', texto: v => `${v} cm`, mapa: v => c.riel(v, 1, 9), al: v => { c.trozo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.trozo === 6, bien: 'Con trozos de 6 cm no sobra en ninguna: 18 = 6 · 3 y 24 = 6 · 4. Con 8 sobran 2 en la de 18. El 6 es el máximo común divisor.', resuelve(c) { c.trozo = 6; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-curvas.js
// Maqueta 3D del mundo «Funciones no lineales» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes, uno a
// la vista por acto: un tablero de pie donde se dibujan parábolas y ondas (con un punto que corre sobre la curva y gotas de
// un chorro), un cultivo de bacterias que se parten, columnas que se multiplican o se parten a la mitad, una regla de saltos
// por 10, la rueda de chicago y una máquina de entrada y salida. Cada acto va antes de un paso de la explicación.
TRES.escenas['icf-ma-curvas'] = {
  titulo: 'Parábolas, ondas, bacterias y una noria en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 3, 11], mira: [0, 2, 0] },
  orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.45, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 4) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const num = v => String(+(+v).toFixed(2)).replace('-', '−');
    c.num = num;

    // --- tablero: rango de x y de y que cambia por acto; los ejes pasan por el cero ---
    const tab = nuevo('tab');
    mesa(tab, 10.4, 3);
    T.caja({ t: [9, 4.6, 0.08], c: 'n', en: [0, 2.3, -0.25], dentro: tab, opac: 0.35, sombra: false });
    c.r = { x: [0, 10], y: [0, 10] };
    const sx = x => -4 + 8 * (x - c.r.x[0]) / (c.r.x[1] - c.r.x[0]);
    const sy = y => 0.15 + 4.1 * (y - c.r.y[0]) / (c.r.y[1] - c.r.y[0]);
    c.sx = sx; c.sy = sy;
    c.ejeX = T.caja({ t: [8.3, 0.03, 0.03], c: 'gris', dentro: tab, sombra: false });
    c.ejeY = T.caja({ t: [0.03, 4.3, 0.03], c: 'gris', dentro: tab, sombra: false });
    c.numAnc = Array.from({ length: 6 }, () => ancla(tab, [0, 0, 0]));
    c.nums = c.numAnc.map(a => T.etiqueta('', { obj: a, cls: 'num' }));
    c.ponEjes = (rx, ry, tx, ty) => {
      c.r.x = rx; c.r.y = ry;
      const X0 = sx(Math.min(Math.max(0, rx[0]), rx[1])), Y0 = sy(Math.min(Math.max(0, ry[0]), ry[1]));
      c.ejeX.position.set(0.15, Y0, 0); c.ejeY.position.set(X0, 2.2, 0);
      c.marcas = [...tx.map(v => [sx(v), Y0 - 0.3, v]), ...ty.map(v => [X0 - 0.4, sy(v), v])];
      c.nums.forEach((e, k) => { const m = c.marcas[k]; e.ver(!!m); if (m) { e.texto(num(m[2])); c.numAnc[k].position.set(m[0], m[1], 0); } });
    };
    c.curvas = [];
    c.dibuja = lista => {
      c.curvas.forEach(o => T.quita(o));
      c.curvas = lista.map(({ f, col, de, a }) => {
        const x0 = de ?? c.r.x[0], x1 = a ?? c.r.x[1], pts = [];
        for (let k = 0; k <= 80; k++) { const x = x0 + (x1 - x0) * k / 80, y = f(x); if (y >= c.r.y[0] - 1e-9 && y <= c.r.y[1] + 1e-9) pts.push([sx(x), sy(y), 0.05]); }
        return pts.length > 1 ? T.tubo(pts, { r: 0.05, c: col, dentro: tab, tension: 0.1 }) : T.grupo({ dentro: tab });
      });
    };
    // cuentas: un punto que se pone sobre la curva, con su lectura
    c.cuenta = T.esfera({ r: 0.2, c: 'oro', dentro: tab });
    c.cLee = T.etiqueta('', { obj: c.cuenta, off: [0, 0.6, 0], cls: 'grande' });
    c.ponCuenta = (x, y, txt) => { T.ver(c.cuenta, x != null); c.cLee.ver(x != null); if (x == null) return; c.cuenta.position.set(sx(x), sy(y), 0.15); c.cLee.texto(txt); };
    // marcas auxiliares (aros, pies, rayas horizontales): se piden por acto y se quitan con él
    c.raya = (y, col) => T.caja({ t: [8.2, 0.03, 0.03], c: col, en: [0.1, sy(y), 0.06], opac: 0.8, sombra: false });
    // gotas del chorro: corren por la curva que diga c.gotas (una función y su tramo)
    c.gotas = null;
    T.particulas(14, { r: 0.07, c: 'b', brillo: true, dentro: tab, mueve: (q, t, k) => {
      const G = c.gotas; if (!G) { q.set(0, -5, 0); return; }
      const u = ((t * 0.35 + k / 14) % 1), x = G.de + (G.a - G.de) * u; q.set(sx(x), sy(G.f(x)), 0.12);
    } });
    c.limpia = () => { c.dibuja([]); c.ponCuenta(null); c.gotas = null; };

    // --- cultivo: hasta 32 bacterias que se parten en dos ---
    const cul = nuevo('cul');
    mesa(cul);
    T.cilindro({ r: 2.6, h: 0.12, c: 'blanco', en: [0, 0.06, 0], dentro: cul, opac: 0.35 });
    c.bacterias = Array.from({ length: 32 }, (_, k) => {
      const ang = k * 2.39996, rad = 0.35 * Math.sqrt(k + 0.5);
      return T.esfera({ r: 0.2, c: k % 2 ? 'c' : 'c1', en: [rad * Math.cos(ang), 0.32, rad * Math.sin(ang)], esc: [1.3, 0.8, 0.9], dentro: cul });
    });
    c.culLee = T.etiqueta('', { obj: ancla(cul, [0, 2.2, 0]), cls: 'grande' });
    c.cu = { h: 0 };
    c.pintaCul = () => {
      const h = c.cu.h, n = 2 ** h;
      c.bacterias.forEach((b, k) => { T.ver(b, k < n); });
      c.culLee.texto(h ? `hora ${h}: $${Array(h).fill(2).join(' \\cdot ')} = 2^{${h}} = ${n}$` : 'hora 0: 1 bacteria');
    };

    // --- columnas: una por paso, con la altura que diga f(x) ---
    const col = nuevo('col');
    mesa(col);
    c.columnas = Array.from({ length: 7 }, (_, k) => T.caja({ t: [0.8, 1, 0.8], c: 'a', en: [-3.3 + k * 1.1, 0.5, 0], dentro: col, redondo: 0.1 }));
    c.colNum = c.columnas.map(o => T.etiqueta('', { obj: o, off: [0, 0, 0.6], cls: 'num' }));
    c.colPaso = Array.from({ length: 7 }, (_, k) => T.etiqueta(String(k), { obj: ancla(col, [-3.3 + k * 1.1, -0.1, 0.75]), cls: 'num' }));
    c.colLee = T.etiqueta('', { obj: ancla(col, [0, 4.6, 0]), cls: 'grande' });
    c.colTope = T.caja({ t: [8.2, 0.03, 1.2], c: 'd', en: [0, 3.9, 0], dentro: col, opac: 0.4, sombra: false });
    c.cl = null;   // { f, n, tope, txt, raya }
    c.pintaCol = () => {
      const C = c.cl; if (!C) return;
      c.columnas.forEach((o, k) => {
        const ver = k <= C.n; T.ver(o, ver); c.colNum[k].ver(ver);
        if (!ver) return;
        const v = C.f(k), h = Math.max(0.02, 3.9 * v / C.tope);
        o.scale.y = h; o.position.y = h / 2; c.colNum[k].off = [0, h / 2 + 0.3, 0.45]; c.colNum[k].texto(num(v));
        T.color(o, k === C.n ? 'b' : 'a');
      });
      T.ver(c.colTope, C.raya != null); if (C.raya != null) c.colTope.position.y = 3.9 * C.raya / C.tope;
      c.colLee.texto(C.txt(C.n));
    };

    // --- regla de saltos por 10: cada salto multiplica por 10 ---
    const reg = nuevo('reg');
    mesa(reg);
    T.caja({ t: [8.4, 0.2, 0.6], c: 'b3', en: [0, 0.2, 0], dentro: reg, redondo: 0.3 });
    for (let k = 0; k <= 6; k++) { T.caja({ t: [0.05, 0.3, 0.7], c: 'blanco', en: [-3.9 + k * 1.3, 0.35, 0], dentro: reg, sombra: false }); T.etiqueta(k ? `$10^{${k}}$` : '1', { obj: ancla(reg, [-3.9 + k * 1.3, -0.05, 0.75]), cls: 'num' }); }
    c.saltos = Array.from({ length: 6 }, (_, k) => T.tubo([[-3.9 + k * 1.3, 0.35, 0], [-3.25 + k * 1.3, 1.1, 0], [-2.6 + k * 1.3, 0.35, 0]], { r: 0.04, c: 'oro', dentro: reg, tension: 0.5 }));
    c.rana = T.esfera({ r: 0.25, c: 'd', en: [-3.9, 0.55, 0], dentro: reg });
    c.regLee = T.etiqueta('', { obj: ancla(reg, [0, 2.6, 0]), cls: 'grande' });
    c.rg = { n: 0 };
    c.pintaReg = () => {
      const n = c.rg.n;
      c.saltos.forEach((s, k) => T.ver(s, k < n));
      T.anima(c.rana, { en: [-3.9 + n * 1.3, 0.55, 0] }, 500);
      c.regLee.texto(`${n} saltos: $10^{${n}} = ${(10 ** n).toLocaleString('es-CO').replace(/\./g, ' ')}$ · $\\log_{10}$ de ese número es ${n}`);
    };

    // --- rueda de chicago de radio 10 m; la altura de la cabina sobre el centro es 10 · sen θ ---
    const nor = nuevo('nor');
    mesa(nor);
    const R = 2.1, cy = 2.5;
    [-0.5, 0.5].forEach(z => { T.caja({ t: [0.12, 2.6, 0.12], c: 'gris', en: [-0.9, 1.2, z], rot: [0, 0, -0.35], dentro: nor }); T.caja({ t: [0.12, 2.6, 0.12], c: 'gris', en: [0.9, 1.2, z], rot: [0, 0, 0.35], dentro: nor }); });
    c.rueda = T.grupo({ en: [0, cy, 0], dentro: nor });
    T.toro({ r: R, grosor: 0.05, c: 'b', dentro: c.rueda });
    for (let k = 0; k < 8; k++) T.caja({ t: [R * 2, 0.04, 0.04], c: 'b1', rot: [0, 0, k * Math.PI / 8], dentro: c.rueda, sombra: false });
    T.caja({ t: [5.4, 0.03, 0.03], c: 'gris', en: [0, cy, 0.3], dentro: nor, opac: 0.7, sombra: false });
    c.cabina = T.caja({ t: [0.5, 0.42, 0.42], c: 'd', dentro: nor, redondo: 0.3 });
    c.alturaB = T.caja({ t: [0.06, 1, 0.06], c: 'oro', dentro: nor, sombra: false });
    c.norLee = T.etiqueta('', { obj: c.cabina, off: [0.9, 0.5, 0], cls: 'grande' });
    c.nr = { th: 0 };
    c.pintaNor = () => {
      const th = c.nr.th * Math.PI / 180, x = R * Math.cos(th), y = cy + R * Math.sin(th), h = 10 * Math.sin(th);
      c.rueda.rotation.z = th;
      c.cabina.position.set(x, y, 0.35);
      const alto = Math.max(0.01, Math.abs(y - cy)); c.alturaB.scale.y = alto; c.alturaB.position.set(x, (y + cy) / 2, 0.35);
      c.norLee.texto(`$\\theta = ${c.nr.th}^\\circ$ · altura $10 \\cdot \\operatorname{sen}\\theta = ${num(h)}$ m`);
    };

    // --- máquina de entrada y salida ---
    const maq = nuevo('maq');
    mesa(maq);
    c.cuerpo = T.caja({ t: [2.4, 1.8, 1.6], c: 'a', en: [0, 1.1, 0], dentro: maq, redondo: 0.12 });
    T.cilindro({ r: 0.35, r2: 0.2, h: 0.7, c: 'gris', en: [-1.6, 1.6, 0], rot: [0, 0, Math.PI / 2], dentro: maq });
    T.cilindro({ r: 0.2, r2: 0.35, h: 0.7, c: 'gris', en: [1.6, 1.0, 0], rot: [0, 0, Math.PI / 2], dentro: maq });
    c.luz = T.esfera({ r: 0.18, c: 'ok', en: [0, 2.15, 0.55], dentro: maq });
    c.regla = T.etiqueta('', { obj: c.cuerpo, off: [0, 0.1, 0.9], cls: 'grande' });
    c.bolaIn = T.esfera({ r: 0.3, c: 'b', en: [-3, 1.6, 0], dentro: maq, etq: '', etqOff: [0, 0.6, 0] });
    c.bolaOut = T.esfera({ r: 0.3, c: 'd', en: [3, 1.0, 0], dentro: maq, etq: '', etqOff: [0, 0.6, 0] });
    c.mq = null;   // { f(x) → número o null, regla, x }
    c.pintaMaq = () => {
      const M = c.mq; if (!M) return;
      const y = M.f(M.x), ok = y != null && Number.isFinite(y);
      c.regla.texto(M.regla);
      c.bolaIn.userData.etq?.texto(`entra ${num(M.x)}`);
      T.ver(c.bolaOut, ok); c.bolaOut.userData.etq?.texto(ok ? `sale ${num(y)}` : '');
      T.color(c.luz, ok ? 'ok' : 'bad');
      if (!ok) T.dice('Aquí la máquina no da nada: esa entrada no está en el dominio.');
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    c.limpia();
    return c;
  },
  actos: {
    'icf-ma-curvas-1': {
      0: {
        invita: 'Esta es y = x²: el punto dorado sube a x por x. Mueve x con el mando de un lado al otro y busca la otra x que da la misma altura que x = 2.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-4, 4], [0, 16], [-2, 2, 4], [4, 16]);
          c.dibuja([{ f: x => x * x, col: 'b' }]);
          c.px = 1;
          const pinta = c.rep = () => c.ponCuenta(c.px, c.px * c.px, `$(${c.num(c.px)})^2 = ${c.px * c.px}$`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0, 0.5] });
          T.arrastra(man, { eje: 'x', de: -4, a: 4, paso: 1, valor: 1, nombre: 'x', texto: v => `${v}`, mapa: c.sx, al: v => { c.px = v; pinta(); } });
        },
        meta: { cumple: c => c.px === -2, bien: 'Menos dos por menos dos también da 4: la misma altura que el 2. Por eso la parábola es simétrica y su punto más bajo queda en el centro.', resuelve(c) { c.px = -2; c.rep(); } },
      },
      3: {
        invita: 'El chorro sale en 2 m. Arrastra su punto más alto de lado hasta que el chorro caiga justo en la bandera de 10 m.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 12], [0, 10], [2, 6, 10], [8]);
          T.cono({ r: 0.15, h: 0.4, c: 'd', en: [c.sx(10), c.sy(0) + 0.2, 0.1] });
          T.caja({ t: [0.03, 0.8, 0.03], c: 'gris', en: [c.sx(10), c.sy(0) + 0.4, 0.05], sombra: false });
          c.vh = 4;
          const pinta = c.rep = () => {
            const h = c.vh, f = x => 8 * (1 - ((x - h) / (h - 2)) ** 2), cae = 2 * h - 2;
            c.dibuja([{ f, col: 'b', de: 2, a: Math.min(12, cae) }]); c.gotas = { f, de: 2, a: Math.min(12, cae) };
            c.ponCuenta(h, 8, `vértice en $x = ${h}$ · cae en ${cae} m`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, c.sy(8) + 0.45, 0.3] });
          T.arrastra(man, { eje: 'x', de: 3, a: 7, paso: 1, valor: 4, nombre: 'Punto más alto', texto: v => `x = ${v}`, mapa: c.sx, al: v => { c.vh = v; pinta(); } });
        },
        meta: { cumple: c => c.vh === 6, bien: 'El punto más alto queda a mitad de camino: (2 + 10) ÷ 2 = 6. La bajada es el espejo de la subida.', resuelve(c) { c.vh = 6; c.rep(); } },
      },
      5: {
        invita: 'La curva es y = (x − p)(x − q). Mueve p y q hasta que, al multiplicar, quede x² − 7x + 12. Mira dónde tocan el suelo sus dos pies.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-1, 7], [-4, 8], [3, 4, 6], [4, 8]);
          c.pq = { p: 1, q: 1 };
          const pies = [0, 1].map(() => T.esfera({ r: 0.16, c: 'd' }));
          const pinta = c.rep = () => {
            const { p, q } = c.pq;
            c.dibuja([{ f: x => (x - p) * (x - q), col: 'b' }]);
            pies[0].position.set(c.sx(p), c.sy(0), 0.15); pies[1].position.set(c.sx(q), c.sy(0), 0.15);
            T.dice(`$(x - ${p})(x - ${q}) = x^2 - ${p + q}x + ${p * q}$`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mp = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.5] }), mq = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.9] });
          T.arrastra(mp, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'p', texto: v => `${v}`, mapa: c.sx, al: v => { c.pq.p = v; pinta(); } });
          T.arrastra(mq, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'q', texto: v => `${v}`, mapa: c.sx, al: v => { c.pq.q = v; pinta(); } });
        },
        meta: { cumple: c => c.pq.p + c.pq.q === 7 && c.pq.p * c.pq.q === 12, bien: 'Multiplicados dan 12 y sumados 7: son 3 y 4. Como un producto es cero si un factor es cero, la curva corta el suelo en x = 3 y en x = 4.', resuelve(c) { c.pq.p = 3; c.pq.q = 4; c.rep(); } },
      },
      9: {
        invita: 'Un balón sigue h = −t² + 8t. Mueve el tiempo con el mando y busca el instante en que está más alto. Lee también su altura.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 8.5], [0, 18], [4, 8], [8, 16]);
          const f = t => -t * t + 8 * t;
          c.dibuja([{ f, col: 'b', de: 0, a: 8 }]);
          c.bt = 1;
          const pinta = c.rep = () => c.ponCuenta(c.bt, f(c.bt), `$t = ${c.num(c.bt)}$ s · $h = ${c.num(f(c.bt))}$ m`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0, 0.5] });
          T.arrastra(man, { eje: 'x', de: 0, a: 8, paso: 0.5, valor: 1, nombre: 'Tiempo', texto: v => `${v} s`, mapa: c.sx, al: v => { c.bt = v; pinta(); } });
        },
        meta: { cumple: c => c.bt === 4, bien: 'Sale en 0 y cae en 8: arriba está a la mitad, en 4 segundos, y su altura es −16 + 32 = 16 metros. Tiempo y altura son preguntas distintas.', resuelve(c) { c.bt = 4; c.rep(); } },
      },
    },
    'icf-ma-curvas-2': {
      0: {
        invita: 'Cada bacteria se parte en dos cada hora. Mueve el reloj de las horas con el mando hasta que en el cultivo haya 8 bacterias.',
        pon(T, c) {
          c.muestra('cul'); c.cu.h = 0; c.pintaCul(); T.camara([0, 6.5, 7.5], [0, 0.5, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Horas', texto: v => `${v}`, mapa: v => -3.5 + v * 0.8, al: v => { c.cu.h = v; c.pintaCul(); } });
        },
        meta: { cumple: c => c.cu.h === 3, bien: 'A la hora 3 hay 8: dos multiplicado tres veces, 2 · 2 · 2 = 2³. La base es el 2 y el exponente, las horas.', resuelve(c) { c.cu.h = 3; c.pintaCul(); } },
      },
      5: {
        invita: 'Hay 128 gramos y cada hora queda la mitad. Mueve las horas con el mando hasta que queden 8 gramos y mira cuánto baja en cada paso.',
        pon(T, c) {
          c.muestra('col'); c.cl = { f: k => 128 * 0.5 ** k, n: 1, tope: 128, raya: null, txt: n => `hora ${n}: $128 \\cdot 0.5^{${n}} = ${c.num(128 * 0.5 ** n)}$ g` }; c.pintaCol();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3.3, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'Horas', texto: v => `${v}`, mapa: v => -3.3 + v * 1.1, al: v => { c.cl.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cl.n === 4, bien: 'A las 4 horas quedan 8 gramos: 128 · 0.5⁴. Cada vez baja menos, y aunque se acerca a cero nunca llega.', resuelve(c) { c.cl.n = 4; c.pintaCol(); } },
      },
      7: {
        invita: 'En esta regla cada salto multiplica por 10. Mueve la rana con el mando y cuenta cuántos saltos hacen falta para llegar de 1 a 1 000.',
        pon(T, c) {
          c.muestra('reg'); c.rg.n = 0; c.pintaReg(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          T.arrastra(c.rana, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Saltos', texto: v => `${v}`, mapa: v => -3.9 + v * 1.3, al: v => { c.rg.n = v; c.pintaReg(); } });
        },
        meta: { cumple: c => c.rg.n === 3, bien: 'Tres saltos: 10³ = 1 000. El logaritmo en base 10 de 1 000 es 3: pregunta por el exponente, y en base 10 cuenta los ceros.', resuelve(c) { c.rg.n = 3; c.pintaReg(); } },
      },
    },
    'icf-ma-curvas-3': {
      0: {
        invita: 'La rueda tiene 10 m de radio. Gira la cabina con el mando y busca un ángulo en el que quede 5 m por encima del centro.',
        pon(T, c) {
          c.muestra('nor'); c.nr.th = 0; c.pintaNor(); T.camara([0, 3.5, 10], [0, 2.4, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 360, paso: 30, valor: 0, nombre: 'Ángulo', texto: v => `${v}°`, mapa: v => -4 + v / 360 * 8, al: v => { c.nr.th = v; c.pintaNor(); } });
        },
        meta: { cumple: c => Math.abs(10 * Math.sin(c.nr.th * Math.PI / 180) - 5) < 1e-6, bien: 'Con 30° (o con 150°) la cabina está a 5 m: 10 · sen 30° = 10 · 0.5. Al dar la vuelta completa, todo se repite.', resuelve(c) { c.nr.th = 30; c.pintaNor(); } },
      },
      3: {
        invita: 'Esta luz sube y baja de brillo. La llave sale de la cresta de los 1 s: arrastra su final hasta la cresta siguiente y lee cuánto tardó en repetirse.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 10], [-1.5, 1.5], [1, 5, 9], [1, -1]);
          const f = t => Math.sin(2 * Math.PI * (t - 1) / 4 + Math.PI / 2);
          c.dibuja([{ f, col: 'b' }]);
          c.lt = 2;
          const llave = T.caja({ t: [1, 0.05, 0.05], c: 'oro', sombra: false });
          const pinta = c.rep = () => {
            const L = c.sx(c.lt) - c.sx(1);
            llave.scale.x = Math.max(0.01, L); llave.position.set(c.sx(1) + L / 2, c.sy(1.3), 0.1);
            c.ponCuenta(c.lt, f(c.lt), `de 1 s a ${c.lt} s: ${c.lt - 1} s`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'oro', en: [0, c.sy(1.3), 0.3] });
          T.arrastra(man, { eje: 'x', de: 2, a: 9, paso: 1, valor: 2, nombre: 'Final de la llave', texto: v => `${v} s`, mapa: c.sx, al: v => { c.lt = v; pinta(); } });
        },
        meta: { cumple: c => c.lt === 5, bien: 'De cresta a cresta pasan 4 segundos: ese es el periodo. Pasado ese tiempo la luz hace exactamente lo mismo.', resuelve(c) { c.lt = 5; c.rep(); } },
      },
      5: {
        invita: 'Un nivel va de 2 a 10 (las dos rayas). Mueve la línea media y la amplitud hasta que la onda toque justo las dos rayas.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 10], [0, 14], [5, 10], [2, 6, 10]);
          c.raya(2, 'd'); c.raya(10, 'd');
          c.ma = { m: 9, A: 2 };
          const media = T.caja({ t: [8.2, 0.025, 0.025], c: 'blanco', opac: 0.6, sombra: false });
          const pinta = c.rep = () => {
            const { m, A } = c.ma;
            c.dibuja([{ f: t => m + A * Math.sin(2 * Math.PI * t / 5), col: 'b' }]);
            media.position.set(0.1, c.sy(m), 0.08);
            c.ponCuenta(1.25, m + A, `$${m} + ${A} \\operatorname{sen}(\\dots)$`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mm = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0, 0.4] }), ma = T.esfera({ r: 0.2, c: 'oro', en: [4.5, 0, 0.4] });
          T.arrastra(mm, { eje: 'y', de: 0, a: 12, paso: 1, valor: 9, nombre: 'Línea media', texto: v => `${v}`, mapa: c.sy, al: v => { c.ma.m = v; pinta(); } });
          T.arrastra(ma, { eje: 'y', de: 0, a: 8, paso: 1, valor: 2, nombre: 'Amplitud', texto: v => `${v}`, mapa: v => 0.3 + v * 0.45, al: v => { c.ma.A = v; pinta(); } });
        },
        meta: { cumple: c => c.ma.m === 6 && c.ma.A === 4, bien: 'La línea media está a la mitad, (2 + 10) ÷ 2 = 6, y la amplitud va de ahí a la cresta: 4. De mínimo a máximo hay dos amplitudes.', resuelve(c) { c.ma.m = 6; c.ma.A = 4; c.rep(); } },
      },
    },
    'icf-ma-curvas-4': {
      0: {
        invita: 'La regla de esta máquina es sumar 3. Mueve la entrada con el mando hasta que la máquina saque un 7.',
        pon(T, c) {
          c.muestra('maq'); c.mq = { f: x => x + 3, regla: '$y = x + 3$', x: 0 }; c.pintaMaq(); T.camara([0, 4, 9], [0, 1.2, 0], 700);
          T.arrastra(c.bolaIn, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Entrada', texto: v => `${v}`, mapa: v => -4.2 + v * 0.25, al: v => { c.mq.x = v; c.pintaMaq(); } });
        },
        meta: { cumple: c => c.mq.x + 3 === 7, bien: 'Entra 4 y sale 7: la entrada se llama x y la salida y. La pareja (4, 7) es un punto del plano.', resuelve(c) { c.mq.x = 4; c.pintaMaq(); } },
      },
      5: {
        invita: 'Esta máquina hace 6 ÷ (x − 2). Mueve la entrada con el mando y busca el número que la deja sin salida: la luz se pone roja.',
        pon(T, c) {
          c.muestra('maq'); c.mq = { f: x => (x === 2 ? null : 6 / (x - 2)), regla: '$y = \\dfrac{6}{x - 2}$', x: 5 }; c.pintaMaq(); T.camara([0, 4, 9], [0, 1.2, 0], 700);
          T.arrastra(c.bolaIn, { eje: 'x', de: -2, a: 6, paso: 1, valor: 5, nombre: 'Entrada', texto: v => `${v}`, mapa: v => -3.7 + v * 0.25, al: v => { c.mq.x = v; c.pintaMaq(); } });
        },
        meta: { cumple: c => c.mq.x === 2, bien: 'Con x = 2 se dividiría entre cero: la máquina no da nada, así que el 2 queda fuera del dominio. Lo que puede entrar es el dominio.', resuelve(c) { c.mq.x = 2; c.pintaMaq(); } },
      },
      7: {
        invita: 'La recta es y = 2x − 10. Lleva el punto por la recta con el mando hasta donde corta el eje x, el suelo del tablero.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-1, 8], [-12, 6], [5, 8], [-10, 6]);
          const f = x => 2 * x - 10;
          c.dibuja([{ f, col: 'b' }]);
          c.cx = 1;
          const pinta = c.rep = () => c.ponCuenta(c.cx, f(c.cx), `$(${c.cx}, ${c.num(f(c.cx))})$`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.5] });
          T.arrastra(man, { eje: 'x', de: -1, a: 8, paso: 1, valor: 1, nombre: 'x', texto: v => `${v}`, mapa: c.sx, al: v => { c.cx = v; pinta(); } });
        },
        meta: { cumple: c => c.cx === 5, bien: 'Sobre el eje x la altura es 0: 0 = 2x − 10 da x = 5. Y con x = 0 sale el corte con el eje y, −10: una cuenta por eje.', resuelve(c) { c.cx = 5; c.rep(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-datos.js
// Maqueta 3D del mundo «Datos y Gráficas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes sobre
// la mesa, y cada acto muestra uno: una gráfica de barras con su eje y sus rayas (las barras se suben con una asa), torres de
// cubos con una lámina de nivel (el promedio como reparto parejo), una cuadrícula de 100 casillas (porcentajes) y una torta de
// 36 tajadas de 10° (grados y partes del total).
TRES.escenas['icf-ma-datos'] = {
  titulo: 'Gráficas en 3D: arrastra para girar, sube las barras y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null };
    const COL = ['a', 'b', 'c', 'd', 'a1'];
    const ALTO = 3.4;   // alto de la gráfica en la escena

    // --- gráfica de barras: base, eje, rayas y hasta 5 barras ---
    const graf = c.graf = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: graf, redondo: 0.06 });
    T.caja({ t: [0.08, ALTO + 0.4, 0.08], c: 'gris', en: [-4.4, (ALTO + 0.4) / 2, -0.7], dentro: graf });
    c.rayas = []; c.rayaEtq = [];
    for (let j = 0; j < 8; j++) {
      c.rayas.push(T.caja({ t: [8.8, 0.025, 0.025], c: 'gris', en: [0, 0, -0.7], dentro: graf, sombra: false }));
      c.rayaEtq.push(T.etiqueta('', { en: [-4.85, 0, -0.7], cls: 'num' }));
    }
    c.pisoEtq = T.etiqueta('', { en: [-4.85, 0.05, -0.7], cls: 'num' });
    c.barras = []; c.nomEtq = [];
    for (let k = 0; k < 5; k++) {
      const b = T.caja({ t: [1, 1, 0.9], c: COL[k], en: [0, 0.5, 0], dentro: graf, redondo: 0.04 });
      c.barras.push(b);
      c.nomEtq.push(T.etiqueta('', { obj: b, off: [0, -0.3, 0.6], cls: 'eje' }));
      // tocar una barra: se lee siguiendo su punta hasta el eje
      T.toca(b, () => {
        if (!c.g.lee || k >= c.g.n) return;
        c.leidas.add(k);
        const h = c.alto(c.g.vals[k]);
        c.guia.position.y = h; T.ver(c.guia, true);
        T.dice(`${c.g.nombres[k]}: la punta llega a ${c.g.vals[k]} en el eje.`);
      });
    }
    c.guia = T.caja({ t: [8.8, 0.04, 0.04], c: 'oro', en: [0, 0, -0.2], dentro: graf, sombra: false });
    c.media = T.caja({ t: [8.8, 0.05, 1.2], c: 'b', en: [0, 0, 0], dentro: graf, opac: 0.45, sombra: false });
    c.mediana = T.caja({ t: [8.8, 0.05, 1.2], c: 'd', en: [0, 0, 0], dentro: graf, opac: 0.45, sombra: false });
    c.g = { vals: [], nombres: [], n: 0, piso: 0, max: 10, paso: 1, numeros: true, lee: false, lineas: false };
    c.leidas = new Set();
    c.alto = v => Math.max(0, (v - c.g.piso) / (c.g.max - c.g.piso)) * ALTO;
    c.xBarra = k => (k - (c.g.n - 1) / 2) * 1.8;
    function pintaG() {
      const g = c.g;
      c.barras.forEach((b, k) => {
        const ver = k < g.n; T.ver(b, ver); c.nomEtq[k].ver(ver && !!g.nombres[k]);
        if (!ver) return;
        const h = Math.max(0.001, c.alto(g.vals[k]));
        b.position.x = c.xBarra(k); b.scale.y = h; b.position.y = h / 2;
        c.nomEtq[k].off[1] = -h / 2 - 0.3;   // el nombre va debajo de la barra
        c.nomEtq[k].texto(g.nombres[k] || '');
      });
      let r = Math.floor(g.piso / g.paso) * g.paso + g.paso;
      c.rayas.forEach((ry, j) => {
        const v = r + j * g.paso, ver = v <= g.max + 1e-9;
        T.ver(ry, ver); c.rayaEtq[j].ver(ver && g.numeros && c.vista === 'graf');
        if (!ver) return;
        const y = c.alto(v); ry.position.y = y;
        c.rayaEtq[j].en && c.rayaEtq[j].en.set && c.rayaEtq[j].en.set(-4.85, y, -0.7);
        c.rayaEtq[j].texto(String(v));
      });
      c.pisoEtq.texto(`piso ${g.piso}`); c.pisoEtq.ver(g.piso !== 0 && c.vista === 'graf');
      // líneas del promedio y la mediana (lección 2)
      if (!g.n) return;
      const ord = g.vals.slice(0, g.n).sort((a, b) => a - b);
      const prom = ord.reduce((s, v) => s + v, 0) / (g.n || 1);
      const med = g.n % 2 ? ord[(g.n - 1) / 2] : (ord[g.n / 2 - 1] + ord[g.n / 2]) / 2;
      c.media.position.y = c.alto(prom); c.mediana.position.y = c.alto(med) + 0.03;
      T.ver(c.media, g.lineas); T.ver(c.mediana, g.lineas);
      c.prom = prom; c.med = med;
    }

    // --- torres de cubos con lámina de nivel (el promedio reparte parejo) ---
    const torres = c.torres = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: torres, redondo: 0.06 });
    const bandeja = T.caja({ t: [8.6, 0.12, 1.6], c: 'n1', en: [0, 0.06, 0], dentro: torres, redondo: 0.3 });
    const LADO = 0.24, SALTO = 0.26;
    c.cols = []; c.cubos = []; c.huecos = []; c.colEtq = [];
    for (let k = 0; k < 5; k++) {
      const col = T.grupo({ en: [0, 0.12, 0], dentro: torres });
      c.cols.push(col); c.cubos.push([]); c.huecos.push([]);
      for (let j = 0; j < 14; j++) {
        c.cubos[k].push(T.caja({ t: [0.7, LADO, 0.7], c: 'a', en: [0, LADO / 2 + j * SALTO, 0], dentro: col, redondo: 0.15 }));
        c.huecos[k].push(T.caja({ t: [0.7, LADO, 0.7], c: 'gris', en: [0, LADO / 2 + j * SALTO, 0], dentro: col, opac: 0.22, sombra: false }));
      }
      c.colEtq.push(T.etiqueta('', { obj: col, off: [0, -0.35, 0.9], cls: 'num' }));
    }
    c.nivel = T.caja({ t: [8.6, 0.04, 1.5], c: 'd', en: [0, 0.12, 0], dentro: torres, opac: 0.4, sombra: false });
    c.t = { vals: [], n: 0, nivel: 0, conNivel: false, ordenado: false, ordena: false, centro: -1 };
    c.xCol = (s, n) => (s - (n - 1) / 2) * 1.6;
    function pintaT() {
      const t = c.t;
      c.cols.forEach((col, k) => {
        const ver = k < t.n; T.ver(col, ver); c.colEtq[k].ver(ver);
        if (!ver) return;
        c.colEtq[k].texto(String(t.vals[k]));
        c.cubos[k].forEach((q, j) => {
          T.ver(q, j < t.vals[k]);
          if (j < t.vals[k]) T.color(q, k === t.centro ? 'd' : t.conNivel && j >= t.nivel ? 'b' : 'a');
        });
        c.huecos[k].forEach((q, j) => T.ver(q, t.conNivel && j >= t.vals[k] && j < t.nivel));
      });
      T.ver(c.nivel, t.conNivel); c.nivel.position.y = 0.12 + t.nivel * SALTO;
      c.sobran = 0; c.faltan = 0;
      for (let k = 0; k < t.n; k++) { const d = t.vals[k] - t.nivel; if (d > 0) c.sobran += d; else c.faltan -= d; }
    }
    // tocar la bandeja: las torres se ordenan de menor a mayor y la del centro se pinta de lima
    T.toca(bandeja, () => {
      const t = c.t; if (!t.ordena || t.ordenado) return;
      const orden = [...Array(t.n).keys()].sort((a, b) => t.vals[a] - t.vals[b] || a - b);
      orden.forEach((k, s) => T.anima(c.cols[k], { en: [c.xCol(s, t.n), 0.12, 0] }, 700));
      t.centro = orden[(t.n - 1) / 2]; t.ordenado = true; pintaT();
      T.dice('Ordenadas de menor a mayor. La del centro brilla.');
    });

    // --- cuadrícula de 100 casillas ---
    const cien = c.cien = T.grupo();
    T.caja({ t: [4.2, 0.16, 4.2], c: 'n', en: [0, -0.08, -0.4], dentro: cien, redondo: 0.06 });
    c.casillas = [];
    for (let k = 0; k < 100; k++) {
      const f = Math.floor(k / 10), col = k % 10;
      c.casillas.push(T.caja({ t: [0.32, 0.16, 0.32], c: 'gris', en: [-1.71 + col * 0.38, 0.08, 1.31 - f * 0.38], dentro: cien, redondo: 0.2 }));
    }
    c.pintadas = 0;
    function pintaC() {
      c.casillas.forEach((q, k) => { const on = k < c.pintadas; T.color(q, on ? 'b' : 'gris'); q.position.y = on ? 0.16 : 0.08; });
    }

    // --- torta de 36 tajadas de 10° ---
    const torta = c.torta = T.grupo({ en: [0, 0, -0.3] });
    T.cilindro({ r: 2, h: 0.14, c: 'n', en: [0, 0.07, 0], dentro: torta });
    c.tajadas = [];
    for (let k = 0; k < 36; k++) {
      const th = (k + 0.5) * Math.PI / 18;
      c.tajadas.push(T.caja({ t: [1.5, 0.18, 0.27], c: 'gris', en: [Math.cos(th) * 1.08, 0.25, -Math.sin(th) * 1.08], rot: [0, th, 0], dentro: torta, redondo: 0.2 }));
    }
    c.abiertas = 0;
    function pintaP() {
      c.tajadas.forEach((q, k) => { const on = k < c.abiertas; T.color(q, on ? 'c' : 'gris'); q.position.y = on ? 0.38 : 0.25; });
    }

    c.pinta = () => { pintaG(); pintaT(); pintaC(); pintaP(); if (c.lect && c.lee) c.lect.texto(c.lee()); };
    c.muestra = cual => {
      c.vista = cual;
      T.ver(graf, cual === 'graf'); T.ver(torres, cual === 'torres'); T.ver(cien, cual === 'cien'); T.ver(torta, cual === 'torta');
      c.rayaEtq.forEach(e => e.ver(false)); c.nomEtq.forEach(e => e.ver(false)); c.colEtq.forEach(e => e.ver(false)); c.pisoEtq.ver(false);
      c.g.n = cual === 'graf' ? c.g.n : 0; c.t.n = cual === 'torres' ? c.t.n : 0;
      T.ver(c.guia, false); c.lee = null; c.lect = null;
    };
    // pone una gráfica de barras nueva
    c.barrasDe = (vals, nombres, op = {}) => {
      c.muestra('graf');
      Object.assign(c.g, { vals: vals.slice(), nombres, n: vals.length, piso: 0, max: 10, paso: 1, numeros: true, lee: false, lineas: false }, op);
      c.leidas = new Set(); c.pinta();
    };
    c.torresDe = (vals, op = {}) => {
      c.muestra('torres');
      Object.assign(c.t, { vals: vals.slice(), n: vals.length, nivel: 0, conNivel: false, ordenado: false, ordena: false, centro: -1 }, op);
      c.cols.forEach((col, k) => { col.position.x = c.xCol(k, vals.length); });
      c.pinta();
    };
    // un rótulo grande arriba que se reescribe al mover
    c.lectura = (T2, fn, en = [0, 4.3, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    // asa para subir la barra k
    c.asaBarra = (T2, k, op) => {
      const asa = T2.esfera({ r: 0.22, c: 'blanco', en: [c.xBarra(k), c.alto(c.g.vals[k]) + 0.25, 0.5], dentro: graf });
      return T2.arrastra(asa, { eje: 'y', mapa: v => c.alto(v) + 0.25, al: v => { c.g.vals[k] = v; c.pinta(); }, ...op });
    };
    // riel de adelante con un botón que se desliza (porcentaje, grados)
    c.riel = (T2, grupo, z, op) => {
      T2.caja({ t: [7, 0.08, 0.16], c: 'gris', en: [0, 0.05, z], dentro: grupo, sombra: false });
      const bot = T2.esfera({ r: 0.24, c: 'blanco', en: [-3.5, 0.2, z], dentro: grupo });
      return T2.arrastra(bot, { eje: 'x', mapa: v => -3.5 + 7 * (v - op.de) / (op.a - op.de), ...op });
    };
    c.muestra('graf');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-datos-1': {
      3: {
        invita: 'Esta gráfica cuenta los huevos de tres días. Toca dos barras y sigue con la vista su punta hasta el eje: ¿qué número marca cada una?',
        pon(T, c) {
          c.barrasDe([20, 30, 10], ['lunes', 'martes', 'miércoles'], { max: 40, paso: 10, lee: true });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
        },
        meta: { cumple: c => c.leidas.size >= 2, bien: 'Así se lee una barra: de la punta, derecho al eje. Las rayas van de 10 en 10, así que el lunes marca 20 y el martes 30.', resuelve(c) { c.leidas.add(0); c.leidas.add(1); } },
      },
      7: {
        invita: 'Aquí hay 100 casillas. Desliza el botón de adelante para pintar casillas hasta cubrir la mitad de la cuadrícula. ¿Cuántas pintaste?',
        pon(T, c) {
          c.muestra('cien'); c.pintadas = 0; c.pinta();
          T.camara([0, 7.5, 6], [0, 0, 0], 700);
          c.lectura(T, () => `${c.pintadas} de 100 = ${c.pintadas} %`, [0, 2.2, -0.4]);
          c.riel(T, c.cien, 2.6, { de: 0, a: 100, paso: 5, valor: 0, nombre: 'Casillas pintadas', texto: v => `${v} de 100`, al: v => { c.pintadas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pintadas === 50, bien: 'La mitad de 100 son 50 casillas: el 50 %. Por ciento quiere decir de cada cien.', resuelve(c) { c.pintadas = 50; c.pinta(); } },
      },
      9: {
        invita: 'En esta gráfica de lluvia las rayas van de 50 en 50. Sube la barra del martes hasta la mitad entre la raya del 50 y la del 100.',
        pon(T, c) {
          c.barrasDe([50, 0, 25], ['lunes', 'martes', 'miércoles'], { max: 150, paso: 50 });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `martes: ${c.g.vals[1]}`);
          c.asaBarra(T, 1, { de: 0, a: 150, paso: 5, valor: 0, nombre: 'Lluvia del martes', texto: v => `${v}` });
        },
        meta: { cumple: c => c.g.vals[1] === 75, bien: 'La mitad de un salto de 50 son 25: el martes vale 50 + 25 = 75. Primero la escala, después la barra.', resuelve(c) { c.g.vals[1] = 75; c.pinta(); } },
      },
      19: {
        invita: 'El coro empezó con 8 estudiantes. Sube la barra de hoy hasta 12 y mira qué parte de lo de antes creció.',
        pon(T, c) {
          c.barrasDe([8, 8], ['antes', 'hoy'], { max: 16, paso: 4 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => { const d = c.g.vals[1] - 8; return `cambio ${d >= 0 ? '+' : '−'}${Math.abs(d)} · $\\tfrac{${Math.abs(d)}}{8}$ = ${Math.round(Math.abs(d) / 8 * 100)} %`; });
          c.asaBarra(T, 1, { de: 0, a: 16, paso: 1, valor: 8, nombre: 'Estudiantes hoy', texto: v => `${v}` });
        },
        meta: { cumple: c => c.g.vals[1] === 12, bien: 'Entraron 4, y 4 comparado con los 8 del comienzo es la mitad: creció el 50 %.', resuelve(c) { c.g.vals[1] = 12; c.pinta(); } },
      },
      29: {
        invita: 'Cada tajada de esta torta mide 10°. Desliza el botón para abrir el sector hasta que ocupe la cuarta parte del círculo. ¿Cuántos grados mide?',
        pon(T, c) {
          c.muestra('torta'); c.abiertas = 0; c.pinta();
          T.camara([0, 7.5, 6.5], [0, 0, -0.3], 700);
          c.lectura(T, () => `${c.abiertas * 10}° = ${Math.round(c.abiertas * 1000 / 36) / 10} %`, [0, 2, -0.3]);
          c.riel(T, c.torta, 2.9, { de: 0, a: 36, paso: 1, valor: 0, nombre: 'Tajadas abiertas', texto: v => `${v * 10}°`, al: v => { c.abiertas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.abiertas === 9, bien: 'Un cuarto de la vuelta: 360 entre 4 son 90°, nueve tajadas. Y 90 de 360 es el 25 %.', resuelve(c) { c.abiertas = 9; c.pinta(); } },
      },
    },
    'icf-ma-datos-2': {
      5: {
        invita: 'Ana, Bea y Ciro tienen 2, 11 y 5 láminas. Sube la lámina verde de nivel hasta que lo que sobra arriba alcance justo para llenar los huecos de abajo.',
        pon(T, c) {
          c.torresDe([2, 11, 5], { conNivel: true, nivel: 3 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `sobran ${c.sobran} · faltan ${c.faltan}`);
          const asa = T.esfera({ r: 0.22, c: 'blanco', en: [3.6, 0.2, 0.9], dentro: c.torres });
          T.arrastra(asa, { eje: 'y', de: 0, a: 11, paso: 1, valor: 3, nombre: 'Nivel', texto: v => `${v} láminas`, mapa: v => 0.2 + v * 0.26, al: v => { c.t.nivel = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t.nivel === 6, bien: 'En 6 sobran 5 y faltan 5: queda parejo. Es el promedio, 18 láminas entre 3 amigos.', resuelve(c) { c.t.nivel = 6; c.pinta(); } },
      },
      13: {
        invita: 'Estas cinco torres guardan los datos 3, 7, 4, 3 y 5, revueltos. Toca la bandeja para ordenarlas y mira cuál queda en el centro.',
        pon(T, c) {
          c.torresDe([3, 7, 4, 3, 5], { ordena: true });
          T.camara([0, 5, 9], [0, 1, 0], 700);
        },
        meta: { cumple: c => c.t.ordenado, bien: 'Ordenadas quedan 3, 3, 4, 5 y 7. La del centro, 4, es la mediana; el 3, que sale dos veces, es la moda.', resuelve(c) { c.t.ordenado = true; } },
      },
      21: {
        invita: 'Cinco sueldos parecidos, en millones: la franja cian es el promedio y la lima, la mediana. Sube el sueldo del centro hasta 22 y compara qué franja se mueve.',
        pon(T, c) {
          c.barrasDe([1, 2, 2, 2, 3], ['', '', '', '', ''], { max: 24, paso: 6, lineas: true });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `promedio ${+c.prom.toFixed(1)} · mediana ${c.med}`);
          c.asaBarra(T, 2, { de: 2, a: 22, paso: 1, valor: 2, nombre: 'Un sueldo', texto: v => `${v} millones` });
        },
        meta: { cumple: c => c.g.vals[2] === 22, bien: 'La suma pasa a 30 y el promedio salta a 6, aunque nadie gana eso. La mediana se queda en 2: describe mejor al grupo.', resuelve(c) { c.g.vals[2] = 22; c.pinta(); } },
      },
    },
    'icf-ma-datos-3': {
      9: {
        invita: 'A vendió 90 y B vendió 96. Arrastra hacia arriba el piso del eje y mira cómo cambia el dibujo. Llévalo hasta que B parezca cuatro veces A.',
        pon(T, c) {
          c.barrasDe([90, 96], ['A · 90', 'B · 96'], { max: 100, paso: 20, piso: 0, numeros: false });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `en el dibujo: A mide ${90 - c.g.piso}, B mide ${96 - c.g.piso}`);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [-4.4, 0.1, -0.2], dentro: c.graf });
          T.arrastra(asa, { eje: 'y', de: 0, a: 88, paso: 2, valor: 0, nombre: 'Piso del eje', texto: v => `${v}`, mapa: v => 0.1 + v / 100 * 1.2, al: v => { c.g.piso = v; c.g.paso = v >= 80 ? 4 : 20; c.pinta(); } });
        },
        meta: { cumple: c => c.g.piso === 88, bien: 'Con el piso en 88, A mide 2 y B mide 8: parece 4 veces más. Pero los datos siguen en 90 y 96, solo 6 de diferencia.', resuelve(c) { c.g.piso = 88; c.g.paso = 4; c.pinta(); } },
      },
      19: {
        invita: 'En el curso A van en bici 14 de 35. El curso B tiene 60. Mueve la barra de B hasta que la parte pintada quede igual de alta que la de A.',
        pon(T, c) {
          // dos barras del 100 %: la altura es la parte del grupo, no la cantidad
          c.barrasDe([40, 14 / 60 * 100], ['A · 14 de 35', 'B'], { max: 100, paso: 20, numeros: true });
          c.bici = 14;
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `A: 40 % · B: ${c.bici} de 60 = ${Math.round(c.bici / 60 * 1000) / 10} %`);
          c.asaBarra(T, 1, { de: 0, a: 60, paso: 1, valor: 14, nombre: 'En bici en B', texto: v => `${v} de 60`, mapa: v => c.alto(v / 60 * 100) + 0.25, al: v => { c.bici = v; c.g.vals[1] = v / 60 * 100; c.pinta(); } });
        },
        meta: { cumple: c => c.bici === 24, bien: 'El 40 % de 60: el 10 % son 6, y cuatro veces 6 son 24. Misma proporción, aunque B tenga más personas.', resuelve(c) { c.bici = 24; c.g.vals[1] = 40; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-dispersion.js
// Maqueta 3D del mundo «Dispersión» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes sobre la mesa,
// y cada acto muestra uno: una recta con datos apilados, el promedio y la mediana como conos, y los cuadrados de las
// desviaciones parados sobre la recta (varianza); una fila de personas con Ana que se corre (percentil) y la caja de
// cuartiles que se arma al partir los datos; y un tablero con una nube de puntos, su línea de tendencia y la correlación r.
TRES.escenas['icf-ma-dispersion'] = {
  titulo: 'Dispersión en 3D: arrastra para girar, mueve los datos y mira la caja y la nube',
  camara: { en: [0, 6, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null, lee: null, vista: '' };
    const prom = a => a.reduce((s, v) => s + v, 0) / a.length;
    const mediana = a => { const o = a.slice().sort((x, y) => x - y), n = o.length; return n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2; };
    c.prom = prom; c.mediana = mediana;

    // --- recta con datos ---
    const recta = c.recta = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: recta, redondo: 0.06 });
    T.caja({ t: [9.4, 0.06, 0.06], c: 'gris', en: [0, 0.12, 0.8], dentro: recta, sombra: false });
    c.r = { lo: 0, hi: 10, cada: 1 };
    c.X = v => -4.5 + 9 * (v - c.r.lo) / (c.r.hi - c.r.lo);
    c.u = () => 9 / (c.r.hi - c.r.lo);   // largo de una unidad en la escena
    c.marcas = []; c.marcaEtq = [];
    for (let j = 0; j < 11; j++) {
      c.marcas.push(T.caja({ t: [0.04, 0.24, 0.04], c: 'gris', en: [0, 0.16, 0.8], dentro: recta, sombra: false }));
      c.marcaEtq.push(T.etiqueta('', { en: [0, -0.15, 1.2], cls: 'num' }));
    }
    c.puntos = []; c.cuadros = [];
    for (let k = 0; k < 8; k++) {
      c.puntos.push(T.esfera({ r: 0.17, c: 'b', en: [0, 0.3, 0.8], dentro: recta }));
      c.cuadros.push(T.caja({ t: [1, 1, 0.04], c: 'c', en: [0, 0.5, -0.3], dentro: recta, opac: 0.35, sombra: false, redondo: 0.01 }));
    }
    c.conoMedia = T.cono({ r: 0.2, h: 0.4, c: 'b', en: [0, 0.3, 1.5], dentro: recta, etq: 'promedio', etqOff: [0, -0.4, 0.4] });
    c.conoMed = T.cono({ r: 0.2, h: 0.4, c: 'd', en: [0, 0.3, 2.1], dentro: recta, etq: 'mediana', etqOff: [0, -0.4, 0.4] });
    // la caja de los cuartiles y sus bigotes
    c.caja = T.caja({ t: [1, 0.6, 0.7], c: 'a', en: [0, 0.45, 0.8], dentro: recta, opac: 0.35, sombra: false });
    c.linMed = T.caja({ t: [0.06, 0.7, 0.74], c: 'd', en: [0, 0.45, 0.8], dentro: recta, sombra: false });
    c.bigote = T.caja({ t: [1, 0.05, 0.05], c: 'gris', en: [0, 0.45, 0.8], dentro: recta, sombra: false });
    c.d = { datos: [], cuadros: false, media: false, med: false, partes: 0, cajaDe: null };
    function pintaR() {
      const d = c.d, enR = c.vista === 'recta';
      c.marcas.forEach((m, j) => {
        const v = c.r.lo + j * c.r.cada, ver = v <= c.r.hi;
        T.ver(m, ver); c.marcaEtq[j].ver(ver && enR && v % (c.r.num || c.r.cada) === 0);
        if (!ver) return;
        m.position.x = c.X(v);
        c.marcaEtq[j].en && c.marcaEtq[j].en.set && c.marcaEtq[j].en.set(c.X(v), -0.15, 1.2);
        c.marcaEtq[j].texto(String(v));
      });
      const n = d.datos.length, m = n ? prom(d.datos) : 0;
      c.suma2 = 0;
      c.puntos.forEach((p, k) => {
        const ver = k < n; T.ver(p, ver); T.ver(c.cuadros[k], ver && d.cuadros);
        if (!ver) return;
        const v = d.datos[k], antes = d.datos.slice(0, k).filter(w => w === v).length;
        p.position.x = c.X(v); p.position.y = 0.3 + antes * 0.36;
        const brilla = d.partes >= 1 && v === d.cajaDe?.med || d.partes >= 2 && (v === d.cajaDe?.q1 || v === d.cajaDe?.q3);
        T.color(p, brilla ? 'd' : 'b');
        // cuadrado de la desviación: va del dato al promedio, parado sobre la recta
        const dv = v - m, s = Math.max(0.001, Math.abs(dv) * c.u());
        c.suma2 += dv * dv;
        const q = c.cuadros[k]; q.scale.x = s; q.scale.y = s; q.position.x = (c.X(v) + c.X(m)) / 2; q.position.y = s / 2 + 0.12;
        q.position.z = -0.3 - k * 0.02;
      });
      T.ver(c.conoMedia, d.media && n > 0); c.conoMedia.position.x = c.X(m);
      T.ver(c.conoMed, d.med && n > 0); c.conoMed.position.x = n ? c.X(mediana(d.datos)) : 0;
      const k = d.cajaDe, conCaja = d.partes >= 2 && k;
      [c.caja, c.bigote].forEach(o => T.ver(o, !!conCaja)); T.ver(c.linMed, d.partes >= 1 && !!k);
      if (k) {
        c.linMed.position.x = c.X(k.med);
        c.caja.scale.x = c.X(k.q3) - c.X(k.q1); c.caja.position.x = (c.X(k.q1) + c.X(k.q3)) / 2;
        c.bigote.scale.x = c.X(k.max) - c.X(k.min); c.bigote.position.x = (c.X(k.min) + c.X(k.max)) / 2;
      }
      c.media = m;
    }
    // tocar la mesa: el acto decide qué hace (cambiar de grupo, partir los datos…)
    T.toca(recta, () => c.alTocar && c.alTocar());

    // --- fila de 20 personas (cada una cuenta por 10) y Ana, que se corre ---
    const fila = c.fila = T.grupo();
    T.caja({ t: [10.4, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: fila, redondo: 0.06 });
    c.gente = [];
    for (let k = 0; k < 20; k++) {
      const p = T.grupo({ dentro: fila });
      T.cilindro({ r: 0.15, r2: 0.2, h: 0.7, c: 'gris', en: [0, 0.35, 0], dentro: p });
      T.esfera({ r: 0.15, c: 'gris', en: [0, 0.85, 0], dentro: p });
      c.gente.push(p);
    }
    c.ana = T.grupo({ dentro: fila });
    T.cilindro({ r: 0.18, r2: 0.24, h: 0.95, c: 'd', en: [0, 0.48, 0], dentro: c.ana });
    T.esfera({ r: 0.18, c: 'd', en: [0, 1.13, 0], dentro: c.ana });
    T.etiqueta('Ana', { obj: c.ana, off: [0, 1.65, 0], cls: 'eje' });
    c.debajo = 0;
    c.slotX = s => -4.6 + s * 0.46;
    function pintaF() {
      const m = c.debajo / 10;
      c.gente.forEach((p, k) => { p.position.x = c.slotX(k < m ? k : k + 1); T.color(p, k < m ? 'c' : 'gris'); });
      c.ana.position.x = c.slotX(m);
    }

    // --- tablero con nube de puntos: horas de estudio (0 a 6) y puntaje (0 a 100) ---
    const nube = c.nube = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: nube, redondo: 0.06 });
    T.caja({ t: [9, 4, 0.1], c: 'n1', en: [0, 2.1, -0.8], dentro: nube, opac: 0.5, sombra: false });
    const NX = h => -4 + h * 8 / 6, NY = p => 0.2 + p / 100 * 3.6;
    T.caja({ t: [8.4, 0.04, 0.04], c: 'gris', en: [0, 0.2, -0.65], dentro: nube, sombra: false, etq: 'horas', etqOff: [4.6, 0, 0] });
    T.caja({ t: [0.04, 3.8, 0.04], c: 'gris', en: [-4.1, 2.1, -0.65], dentro: nube, sombra: false, etq: 'puntaje', etqOff: [0, 2.2, 0] });
    const RUIDO = [3, -4, 1, -2, 4, -3, 2, -1, 3, -4, 1];
    c.nubeP = RUIDO.map(() => T.esfera({ r: 0.15, c: 'b', dentro: nube }));
    c.raroP = T.esfera({ r: 0.19, c: 'd', dentro: nube });
    c.tend = T.caja({ t: [1, 0.05, 0.05], c: 'c', en: [0, 1, -0.55], dentro: nube, sombra: false });
    c.n = { sentido: 1, ruido: 1, raro: null };
    function pintaN() {
      const n = c.n, xs = [], ys = [];
      RUIDO.forEach((e, k) => {
        const h = 1 + k * 0.5, p = 55 + n.sentido * 10 * (h - 3.5) + n.ruido * e * 2.5;
        xs.push(h); ys.push(p);
        c.nubeP[k].position.set(NX(h), NY(p), -0.5);
      });
      T.ver(c.raroP, n.raro != null);
      if (n.raro != null) { xs.push(6); ys.push(n.raro); c.raroP.position.set(NX(6), NY(n.raro), -0.5); }
      // correlación de Pearson y recta de mínimos cuadrados
      const mx = prom(xs), my = prom(ys);
      let sxy = 0, sxx = 0, syy = 0;
      xs.forEach((x, k) => { sxy += (x - mx) * (ys[k] - my); sxx += (x - mx) ** 2; syy += (ys[k] - my) ** 2; });
      c.rr = syy ? sxy / Math.sqrt(sxx * syy) : 0;
      const b = sxy / sxx, y0 = my + b * (0.6 - mx), y1 = my + b * (6.4 - mx);
      const A = [NX(0.6), NY(y0)], B = [NX(6.4), NY(y1)];
      c.tend.scale.x = Math.hypot(B[0] - A[0], B[1] - A[1]);
      c.tend.position.x = (A[0] + B[0]) / 2; c.tend.position.y = (A[1] + B[1]) / 2;
      c.tend.rotation.z = Math.atan2(B[1] - A[1], B[0] - A[0]);
    }
    T.toca(nube, () => c.alTocar && c.alTocar());

    c.pinta = () => { pintaR(); pintaF(); pintaN(); if (c.lect && c.lee) c.lect.texto(c.lee()); };
    c.muestra = cual => {
      c.vista = cual; c.alTocar = null; c.lect = null; c.lee = null;
      T.ver(recta, cual === 'recta'); T.ver(fila, cual === 'fila'); T.ver(nube, cual === 'nube');
    };
    c.rectaDe = (lo, hi, cada, op = {}) => {
      c.muestra('recta'); c.r = { lo, hi, cada, num: op.num || cada }; delete op.num;
      Object.assign(c.d, { datos: [], cuadros: false, media: false, med: false, partes: 0, cajaDe: null }, op);
      c.pinta();
    };
    c.nubeDe = op => { c.muestra('nube'); Object.assign(c.n, { sentido: 1, ruido: 1, raro: null }, op); c.pinta(); };
    c.lectura = (T2, fn, en = [0, 4.2, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    c.redondo = v => +v.toFixed(2);
    c.muestra('recta');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-dispersion-1': {
      3: {
        invita: 'Tres datos alrededor del 5. Mueve el mando para separarlos sin cambiar el promedio, y mira qué dice el rango. Sepáralos hasta que el rango sea 8.',
        pon(T, c) {
          c.sep = 1;
          const pon = () => { c.d.datos = [5 - c.sep, 5, 5 + c.sep]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true }); pon();
          T.camara([0, 5, 8.5], [0, 0.8, 0.4], 700);
          c.lectura(T, () => `datos ${c.d.datos.join(', ')} · promedio ${c.media} · rango ${2 * c.sep}`, [0, 3, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.2, 1.4], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Separación', texto: v => `${v}`, mapa: v => 2.4 + v * 0.4, al: v => { c.sep = v; pon(); } });
          c.ponSep = pon;
        },
        meta: { cumple: c => c.sep === 4, bien: 'Con 1, 5 y 9 el rango es 9 − 1 = 8 y el promedio sigue en 5. El rango solo mira los extremos.', resuelve(c) { c.sep = 4; c.ponSep(); } },
      },
      5: {
        invita: 'Ahora cada dato levanta un cuadrado, con lado igual a su distancia al promedio. Mueve el mando hasta que los cuadrados sumen 8.',
        pon(T, c) {
          c.sep = 1;
          const pon = () => { c.d.datos = [5 - c.sep, 5, 5 + c.sep]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true, cuadros: true }); pon();
          T.camara([0, 4.5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `cuadrados: ${c.sep ** 2} + 0 + ${c.sep ** 2} = ${c.suma2} · varianza ${c.redondo(c.suma2 / 3)}`, [0, 4.2, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.2, 1.4], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Separación', texto: v => `${v}`, mapa: v => 2.4 + v * 0.4, al: v => { c.sep = v; pon(); } });
          c.ponSep = pon;
        },
        meta: { cumple: c => c.suma2 === 8, bien: 'Desviaciones −2, 0 y 2: sus cuadrados 4, 0 y 4 suman 8, y su promedio, 8 ÷ 3 ≈ 2.67, es la varianza.', resuelve(c) { c.sep = 2; c.ponSep(); } },
      },
      9: {
        invita: 'El grupo A es 2, 5, 5, 5, 8. Toca la mesa para cambiar al grupo B, que también va de 2 a 8, y compara el tamaño de los cuadrados.',
        pon(T, c) {
          c.grupo = 'A';
          const pon = () => { c.d.datos = c.grupo === 'A' ? [2, 5, 5, 5, 8] : [2, 2, 5, 8, 8]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true, cuadros: true }); pon();
          c.alTocar = () => { c.grupo = c.grupo === 'A' ? 'B' : 'A'; pon(); T.dice(`Grupo ${c.grupo}`); };
          T.camara([0, 4.5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `grupo ${c.grupo} · rango 6 · desviación estándar ${c.redondo(Math.sqrt(c.suma2 / 5))}`, [0, 4.2, 0]);
          c.ponGrupo = pon;
        },
        meta: { cumple: c => c.grupo === 'B', bien: 'El rango es 6 en los dos, pero en B cuatro datos están a 3 del promedio: sus cuadrados son mayores. B está más disperso.', resuelve(c) { c.grupo = 'B'; c.ponGrupo(); } },
      },
      14: {
        invita: 'Seis tiros cayeron juntos cerca del 5. Arrastra el séptimo tiro hacia la derecha, hasta el 20, y compara cuál cono se mueve más.',
        pon(T, c) {
          c.raro = 5;
          const pon = () => { c.d.datos = [3, 4, 5, 5, 6, 7, c.raro]; c.pinta(); };
          c.rectaDe(0, 20, 2, { media: true, med: true, num: 10 }); pon();
          T.camara([0, 5, 8.5], [0, 0.8, 0.6], 700);
          c.lectura(T, () => `promedio ${c.redondo(c.media)} · mediana ${c.mediana(c.d.datos)}`, [0, 3, 0]);
          const asa = T.esfera({ r: 0.26, c: 'blanco', en: [c.X(5), 0.3, 0.3], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 5, a: 20, paso: 1, valor: 5, nombre: 'Séptimo tiro', texto: v => `${v}`, mapa: v => c.X(v), al: v => { c.raro = v; pon(); } });
          c.ponRaro = pon;
        },
        meta: { cumple: c => c.raro === 20, bien: 'La mediana se queda en 5: el raro cuenta como uno más a la derecha. El promedio salta a más de 7, porque lo arrastra.', resuelve(c) { c.raro = 20; c.ponRaro(); } },
      },
    },
    'icf-ma-dispersion-2': {
      3: {
        invita: 'En esta fila hay 200 personas: cada figura cuenta por 10. Arrastra a Ana hasta que 150 queden por debajo de ella y mira qué percentil le toca.',
        pon(T, c) {
          c.muestra('fila'); c.debajo = 50; c.pinta();
          T.camara([0, 4.5, 8], [0, 0.6, 0], 700);
          c.lectura(T, () => `por debajo: ${c.debajo} de 200 = ${c.debajo / 2} % · percentil ${c.debajo / 2}`, [0, 2.8, 0]);
          T.arrastra(c.ana, { eje: 'x', de: 0, a: 200, paso: 10, valor: 50, nombre: 'Personas por debajo de Ana', texto: v => `${v}`, mapa: v => c.slotX(v / 10), al: v => { c.debajo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.debajo === 150, bien: '150 de 200 son el 75 %: Ana está en el percentil 75. No es su nota, es su lugar en la fila.', resuelve(c) { c.debajo = 150; c.pinta(); } },
      },
      7: {
        invita: 'Estos son siete datos en orden. Toca la mesa para partirlos por la mitad, y tócala otra vez para partir cada mitad. Mira qué caja aparece.',
        pon(T, c) {
          c.rectaDe(0, 15, 3, { datos: [2, 3, 5, 6, 9, 11, 14], cajaDe: { min: 2, q1: 3, med: 6, q3: 11, max: 14 } });
          c.alTocar = () => { if (c.d.partes < 2) c.d.partes++; c.pinta(); T.dice(c.d.partes === 1 ? 'El del medio, con tres a cada lado: la mediana.' : 'El medio de cada mitad: los cuartiles. Entre ellos, la caja.'); };
          T.camara([0, 4.5, 8], [0, 0.6, 0.6], 700);
          c.lectura(T, () => ['siete datos en orden', 'mediana 6', 'caja de 3 a 11 · mide 8'][c.d.partes], [0, 2.6, 0]);
        },
        meta: { cumple: c => c.d.partes === 2, bien: 'La mediana es 6; las mitades 2, 3, 5 y 9, 11, 14 tienen medios 3 y 11. La caja va de 3 a 11 y mide 8: guarda la mitad central.', resuelve(c) { c.d.partes = 2; c.pinta(); } },
      },
    },
    'icf-ma-dispersion-3': {
      3: {
        invita: 'Cada punto es una persona: horas de estudio y puntaje. Toca la nube para voltear su rumbo y mira qué hace la línea de tendencia.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 1 });
          c.alTocar = () => { c.n.sentido *= -1; c.pinta(); T.dice(c.n.sentido > 0 ? 'Los puntos suben: correlación positiva.' : 'Los puntos bajan: correlación negativa.'); };
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
        },
        meta: { cumple: c => c.n.sentido === -1, bien: 'Si la nube baja de izquierda a derecha, la línea de tendencia baja y r es negativo: a más de una, menos de la otra.', resuelve(c) { c.n.sentido = -1; c.pinta(); } },
      },
      5: {
        invita: 'Esta nube sube, pero algo regada. Mueve el mando de dispersión y mira cómo cambia r. Llévala hasta que todos los puntos queden en línea.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 2 });
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.4, 0.2, 1.2], dentro: c.nube });
          T.arrastra(asa, { eje: 'x', de: 0, a: 3, paso: 1, valor: 2, nombre: 'Dispersión', texto: v => `${v}`, mapa: v => 3.4 + v * 0.4, al: v => { c.n.ruido = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n.ruido === 0, bien: 'Todos en línea y subiendo: r = 1. Entre más regados, más se acerca r a 0. El signo dice el sentido; el tamaño, la fuerza.', resuelve(c) { c.n.ruido = 0; c.pinta(); } },
      },
      9: {
        invita: 'El punto lima es alguien que estudió 6 horas. Arrástralo hacia abajo, hasta un puntaje de 20, y mira si la correlación cambia de signo.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 1, raro: 90 });
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
          T.arrastra(c.raroP, { eje: 'y', de: 20, a: 90, paso: 10, valor: 90, nombre: 'Puntaje del punto raro', texto: v => `${v}`, mapa: v => 0.2 + v / 100 * 3.6, al: v => { c.n.raro = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n.raro === 20, bien: 'El punto raro debilita la correlación, pero no la vuelve negativa: la nube sigue subiendo. Un solo dato no cambia el rumbo.', resuelve(c) { c.n.raro = 20; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-ecuaciones.js
// Maqueta 3D del mundo «Ecuaciones» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes sobre la
// mesa, uno a la vista por acto: la balanza de Rosa (cajas y pesas), fichas de álgebra, el rectángulo de un producto, la
// prueba del paréntesis, el plano del puerto con sus dos faros, dos recibos, una granja, el montacargas de Julián, la recta
// numérica y la columna de ventas. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-ecuaciones'] = {
  titulo: 'Balanza, fichas y planos en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 6, 10], mira: [0, 1.4, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.4, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 5) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });   // punto invisible para pegar etiquetas que se esconden con su grupo
    const tanh = v => Math.tanh(v);

    // --- balanza: brazo que se inclina, dos platos que cuelgan derechos, cajas (x) y una pila de pesas por plato ---
    const bal = nuevo('bal');
    mesa(bal);
    T.caja({ t: [2.2, 0.3, 1.4], c: 'gris', en: [0, 0.15, 0], dentro: bal });
    T.cilindro({ r: 0.14, h: 2.7, c: 'gris', en: [0, 1.6, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.8, 0.16, 0.3], c: 'a', en: [0, 2.95, 0], dentro: bal, redondo: 0.4 });
    T.esfera({ r: 0.2, c: 'blanco', en: [0, 2.95, 0.18], dentro: bal });
    c.platos = [-1, 1].map(s => {
      const p = T.grupo({ en: [s * 2.7, 1.6, 0], dentro: bal });
      T.cilindro({ r: 1.25, h: 0.12, c: 'b', dentro: p });
      T.cilindro({ r: 0.025, h: 1.3, c: 'gris', en: [0, 0.7, 0], dentro: p, sombra: false });
      // 12 cajas pequeñas en tres filas de cuatro
      const cajas = Array.from({ length: 12 }, (_, k) => T.caja({ t: [0.42, 0.42, 0.42], c: 'a1', en: [-0.75 + (k % 4) * 0.5, 0.29 + Math.floor(k / 4) * 0.46, -0.35], dentro: p, redondo: 0.15 }));
      const pesa = T.cilindro({ r: 0.32, h: 1, c: 'c', en: [0, 0.5, 0.55], dentro: p });
      const etq = T.etiqueta('', { obj: p, off: [0, -0.75, 0.9], cls: 'grande' });
      return { p, cajas, pesa, etq, s };
    });
    c.balLee = T.etiqueta('', { obj: ancla(bal, [0, 4.1, 0]), cls: 'grande' });
    c.b = { n: 1, p: 3, m: 0, q: 11, x: 4, tilt: 0 };
    c.pintaBal = () => {
      const b = c.b, L = b.n * b.x + b.p, R = b.m * b.x + b.q;
      b.L = L; b.R = R;
      b.meta = 0.3 * tanh(3 * (L - R) / Math.max(L, R, 1));
      const lados = [[b.n, b.p], [b.m, b.q]], tope = Math.max(b.p, b.q, 1);
      c.platos.forEach((pl, k) => {
        const [n, p] = lados[k];
        pl.cajas.forEach((cj, i) => T.ver(cj, i < n));
        const h = p ? 0.25 + 1.6 * p / tope : 0.001;
        pl.pesa.scale.y = h; pl.pesa.position.y = 0.06 + h / 2;
        T.ver(pl.pesa, p > 0);
        const caja = n ? (n === 1 ? 'x' : `${n}x`) : '';
        pl.etq.texto(`$${[caja, p ? String(p) : ''].filter(Boolean).join(' + ') || '0'}$`);
      });
      c.balLee.texto(Math.abs(L - R) < 1e-9 ? 'derecha: los dos lados pesan igual' : (L > R ? 'baja la izquierda' : 'baja la derecha'));
    };
    const colocaBal = t => {
      c.brazo.rotation.z = t;
      c.platos.forEach(pl => { pl.p.position.x = pl.s * 2.7 * Math.cos(t); pl.p.position.y = 1.6 + pl.s * 2.7 * Math.sin(t); });
    };
    T.cada(() => { const b = c.b; b.tilt += ((b.meta || 0) - b.tilt) * 0.08; colocaBal(b.tilt); });

    // --- fichas de álgebra: cuadrados x², barras x, cuadritos 1; las negativas van en tono oscuro ---
    const fich = nuevo('fich');
    mesa(fich);
    c.f = { barras: 0, unos: 0 };
    for (let k = 0; k < 3; k++) T.caja({ t: [1.3, 0.14, 1.3], c: 'a', en: [-3.9 + k * 1.45, 0.07, -1], dentro: fich, redondo: 0.1 });
    c.barP = Array.from({ length: 5 }, (_, k) => T.caja({ t: [0.3, 0.14, 1.3], c: 'b', en: [-0.6 + k * 0.42, 0.07, -1], dentro: fich, redondo: 0.2 }));
    c.barN = Array.from({ length: 3 }, (_, k) => T.caja({ t: [0.3, 0.14, 1.3], c: 'b3', en: [-0.6 + k * 0.42, 0.07, 0.9], dentro: fich, redondo: 0.2 }));
    c.unoP = Array.from({ length: 7 }, (_, k) => T.caja({ t: [0.3, 0.14, 0.3], c: 'd', en: [2.4 + (k % 4) * 0.42, 0.07, -1.4 + Math.floor(k / 4) * 0.42], dentro: fich, redondo: 0.2 }));
    c.unoN = Array.from({ length: 3 }, (_, k) => T.caja({ t: [0.3, 0.14, 0.3], c: 'd3', en: [2.4 + k * 0.42, 0.07, 0.9], dentro: fich, redondo: 0.2 }));
    T.etiqueta('$x^2$', { obj: ancla(fich, [-2.45, 0.5, -2.2]), cls: 'eje' });
    T.etiqueta('positivas', { obj: ancla(fich, [0.3, 0.4, -2.1]) });
    T.etiqueta('negativas', { obj: ancla(fich, [0.3, 0.4, 1.95]) });
    c.fLee = T.etiqueta('', { obj: ancla(fich, [0, 1.8, 0]), cls: 'grande' });
    c.pintaFich = () => {
      const { barras, unos } = c.f;
      c.barP.forEach((o, k) => T.ver(o, k < 5 - barras));
      c.barN.forEach((o, k) => T.ver(o, k < 3 - barras));
      c.unoP.forEach((o, k) => T.ver(o, k < 7 - unos));
      c.unoN.forEach((o, k) => T.ver(o, k < 3 - unos));
      const xs = 5 - barras, xn = 3 - barras, us = 7 - unos, un = 3 - unos;
      const parte = (p, n, l) => (n ? `${p}${l} - ${n}${l}` : `${p}${l}`);
      c.fLee.texto(`$3x^2 + ${parte(xs, xn, 'x')} + ${parte(us, un, '')}$`);
    };

    // --- rectángulo de un producto: cuadrado x por x, una franja de a·x, otra de b·x y la esquina a·b ---
    const rect = nuevo('rect');
    mesa(rect, 10.4, 6);
    const u = 0.42, X = 2.4, o0 = [-2.6, 0, 0.2];   // esquina del rectángulo sobre la mesa
    c.r = { a: 1, b: 1 };
    T.caja({ t: [X, 0.16, X], c: 'a', en: [o0[0] + X / 2, 0.08, o0[2] - X / 2], dentro: rect, redondo: 0.06 });
    T.etiqueta('$x^2$', { obj: ancla(rect, [o0[0] + X / 2, 0.6, o0[2] - X / 2]), cls: 'grande' });
    c.franjaA = T.caja({ t: [1, 0.16, X], c: 'b', dentro: rect, redondo: 0.06 });
    c.franjaB = T.caja({ t: [X, 0.16, 1], c: 'c', dentro: rect, redondo: 0.06 });
    c.esquina = T.caja({ t: [1, 0.16, 1], c: 'd', dentro: rect, redondo: 0.06 });
    c.mA = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.35, o0[2] - X - 0.45], dentro: rect });
    c.mB = T.esfera({ r: 0.2, c: 'blanco', en: [o0[0] - 0.45, 0.35, 0], dentro: rect });
    c.rLee = T.etiqueta('', { obj: ancla(rect, [2.6, 1.6, -0.8]), cls: 'grande' });
    c.rLados = T.etiqueta('', { obj: ancla(rect, [2.6, 0.9, -0.8]) });
    c.pintaRect = () => {
      const { a, b } = c.r, wa = a * u, hb = b * u;
      c.franjaA.scale.x = wa; c.franjaA.position.set(o0[0] + X + wa / 2 + 0.03, 0.08, o0[2] - X / 2);
      c.franjaB.scale.z = hb; c.franjaB.position.set(o0[0] + X / 2, 0.08, o0[2] + hb / 2 + 0.03);
      c.esquina.scale.set(wa, 1, hb); c.esquina.position.set(o0[0] + X + wa / 2 + 0.03, 0.08, o0[2] + hb / 2 + 0.03);
      c.rLee.texto(`área $= x^2 + ${a + b}x + ${a * b}$`);
      c.rLados.texto(`$(x + ${a})(x + ${b})$`);
    };

    // --- el paréntesis: barra de 3·x² (con paréntesis) y barra del error −3·x² (sin paréntesis) ---
    const par = nuevo('par');
    mesa(par);
    T.caja({ t: [8, 0.04, 0.04], c: 'gris', en: [0, 1.6, 0], dentro: par, sombra: false });
    T.etiqueta('0', { obj: ancla(par, [-4.3, 1.6, 0]), cls: 'num' });
    c.barBien = T.caja({ t: [1.2, 1, 1], c: 'c', dentro: par, redondo: 0.1 });
    c.barMal = T.caja({ t: [1.2, 1, 1], c: 'bad', dentro: par, redondo: 0.1, opac: 0.75 });
    c.eBien = T.etiqueta('', { obj: ancla(par, [-1.6, 0.4, 1.2]) });
    c.eMal = T.etiqueta('', { obj: ancla(par, [1.6, 0.4, 1.2]) });
    c.pLee = T.etiqueta('', { obj: ancla(par, [0, 3.9, 0]), cls: 'grande' });
    c.p = { x: 2 };
    c.pintaPar = () => {
      const x = c.p.x, bien = 3 * x * x, mal = -3 * x * x, k = 0.045;
      const hb = Math.max(0.001, bien * k), hm = Math.max(0.001, -mal * k);
      c.barBien.scale.y = hb; c.barBien.position.set(-1.6, 1.6 + hb / 2, 0);
      c.barMal.scale.y = Math.min(1.5, hm); c.barMal.position.set(1.6, 1.6 - Math.min(1.5, hm) / 2, 0);
      const xs = x < 0 ? `(${x})` : String(x);
      c.eBien.texto(`con paréntesis: $3 \\cdot ${xs}^2 = ${bien}$`);
      c.eMal.texto(x < 0 ? `sin paréntesis: $3 \\cdot -${-x}^2 = ${mal}$` : 'sin negativo, no hay trampa');
      T.ver(c.barMal, x < 0);
      c.pLee.texto(`$x = ${x}$`);
    };

    // --- plano del puerto: dos faros (rectas) y una lancha que se lleva con dos mandos ---
    const pla = nuevo('pla');
    mesa(pla, 10.4, 3);
    const sx = x => -3.8 + x * 0.62, sy = y => 0.05 + y * 0.36;
    c.sx = sx; c.sy = sy;
    T.flecha([sx(0), sy(0), 0], [sx(13), sy(0), 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: pla });
    T.flecha([sx(0), sy(0), 0], [sx(0), sy(12.4), 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: pla });
    T.etiqueta('$x$', { obj: ancla(pla, [sx(13.6), sy(0), 0]), cls: 'eje' }); T.etiqueta('$y$', { obj: ancla(pla, [sx(0), sy(13.2), 0]), cls: 'eje' });
    for (let k = 0; k <= 12; k += 2) { T.etiqueta(String(k), { obj: ancla(pla, [sx(k), sy(0) - 0.4, 0]), cls: 'num' }); if (k) T.etiqueta(String(k), { obj: ancla(pla, [-4.55, sy(k), 0]), cls: 'num' }); }
    c.faro1 = T.linea([[sx(0), sy(10), 0], [sx(10), sy(0), 0]], { r: 0.05, c: 'b', dentro: pla });
    c.faro2 = T.linea([[sx(4), sy(0), 0], [sx(12), sy(8), 0]], { r: 0.05, c: 'd', dentro: pla });
    T.etiqueta('$x + y = 10$', { obj: ancla(pla, [sx(1.2), sy(9.6), 0.2]), c: 'b' });
    T.etiqueta('$x - y = 4$', { obj: ancla(pla, [sx(11.5), sy(8.4), 0.2]), c: 'd' });
    c.lancha = T.grupo({ dentro: pla });
    T.caja({ t: [0.5, 0.2, 0.3], c: 'blanco', dentro: c.lancha, redondo: 0.4 });
    T.cono({ r: 0.12, h: 0.3, c: 'a', en: [0, 0.22, 0], dentro: c.lancha });
    c.manX = T.esfera({ r: 0.2, c: 'b', en: [0, sy(0) - 0.05, 0.35], dentro: pla });
    c.manY = T.esfera({ r: 0.2, c: 'd', en: [-4.2, 0, 0.35], dentro: pla });
    c.lLee = T.etiqueta('', { obj: c.lancha, off: [0, 0.6, 0], cls: 'grande' });
    c.l = { x: 2, y: 9 };
    c.pintaPla = () => {
      const { x, y } = c.l, en1 = x + y === 10, en2 = x - y === 4;
      c.lancha.position.set(sx(x), sy(y), 0.15);
      T.brillo(c.faro1, en1, 'b'); T.brillo(c.faro2, en2, 'd');
      c.lLee.texto(`$(${x}, ${y})$ ${en1 && en2 ? '· cumple las dos' : en1 ? '· cumple el faro 1' : en2 ? '· cumple el faro 2' : ''}`);
    };

    // --- dos recibos: 3 cuadros + 2 círculos = 19 y 3 cuadros + 5 círculos = 25 ---
    const rec = nuevo('rec');
    mesa(rec);
    c.circExtra = [];
    [[2, 19, -1.1], [5, 25, 1.1]].forEach(([nc, tot, z], fila) => {
      T.caja({ t: [9, 0.06, 1.5], c: 'blanco', en: [0, 0.03, z], dentro: rec, opac: 0.25 });
      for (let k = 0; k < 3; k++) T.caja({ t: [0.6, 0.6, 0.6], c: 'a', en: [-3.8 + k * 0.8, 0.36, z], dentro: rec });
      for (let k = 0; k < nc; k++) {
        const ci = T.cilindro({ r: 0.3, h: 0.6, c: 'c', en: [-1 + k * 0.8, 0.36, z], dentro: rec });
        if (fila === 1 && k >= 2) c.circExtra.push(ci);
      }
      T.etiqueta(`$= ${tot}$`, { obj: ancla(rec, [3.6, 0.5, z]), cls: 'grande' });
    });
    c.recLee = T.etiqueta('', { obj: ancla(rec, [0, 2.4, 0]), cls: 'grande' });
    c.rc = { ci: 4 };
    c.pintaRec = () => {
      const ci = c.rc.ci, cu = (19 - 2 * ci) / 3;
      c.circExtra.forEach(o => T.brillo(o, true, 'c'));
      c.recLee.texto(`3 círculos de más: $3 \\cdot ${ci} = ${3 * ci}$ · diferencia de los totales: $25 - 19 = 6$ · cada cuadro: $${+cu.toFixed(2)}$`);
    };

    // --- granja: 12 animales; una vaca tiene 4 patas y una gallina 2 ---
    const gra = nuevo('gra');
    mesa(gra);
    c.animales = Array.from({ length: 12 }, (_, k) => {
      const a = T.grupo({ en: [-3.75 + (k % 6) * 1.5, 0, k < 6 ? -1 : 1], dentro: gra });
      const cuerpo = T.caja({ t: [0.9, 0.5, 0.5], c: 'd', en: [0, 0.85, 0], dentro: a, redondo: 0.4 });
      const patas = [[-0.3, -0.15], [-0.3, 0.15], [0.3, -0.15], [0.3, 0.15]].map(([px, pz]) => T.cilindro({ r: 0.06, h: 0.6, c: 'gris', en: [px, 0.3, pz], dentro: a }));
      return { a, cuerpo, patas };
    });
    c.grLee = T.etiqueta('', { obj: ancla(gra, [0, 2.6, 0]), cls: 'grande' });
    c.gr = { v: 0 };
    c.pintaGra = () => {
      const v = c.gr.v;
      c.animales.forEach((an, k) => {
        const vaca = k < v;
        T.color(an.cuerpo, vaca ? 'a1' : 'd');
        an.patas.forEach((p, i) => T.ver(p, vaca || i % 2 === 0));
      });
      c.grLee.texto(`${v} vacas y ${12 - v} gallinas: $4 \\cdot ${v} + 2 \\cdot ${12 - v} = ${4 * v + 2 * (12 - v)}$ patas`);
    };

    // --- montacargas: aguanta 300 kg; cajas de 40 kg ---
    const car = nuevo('car');
    mesa(car);
    [-1.3, 1.3].forEach(x => T.caja({ t: [0.18, 4.2, 0.18], c: 'gris', en: [x, 2.1, -0.9], dentro: car }));
    c.plat = T.grupo({ en: [0, 0.1, 0], dentro: car });
    T.caja({ t: [2.4, 0.14, 1.8], c: 'a', dentro: c.plat, redondo: 0.2 });
    c.cajasC = Array.from({ length: 10 }, (_, k) => T.caja({ t: [0.62, 0.42, 0.62], c: 'c', en: [-0.75 + (k % 3) * 0.75, 0.3 + Math.floor(k / 3) * 0.46, 0], dentro: c.plat }));
    c.foco = T.esfera({ r: 0.2, c: 'ok', en: [0, 4.4, -0.9], dentro: car });
    c.cLee = T.etiqueta('', { obj: ancla(car, [2.8, 3.2, 0]), cls: 'grande' });
    c.cg = { n: 2 };
    c.pintaCar = () => {
      const n = c.cg.n, kg = 40 * n, sube = kg <= 300;
      c.cajasC.forEach((o, k) => T.ver(o, k < n));
      T.color(c.foco, sube ? 'ok' : 'bad');
      T.anima(c.plat, { en: [0, sube && n ? 1.4 : 0.1, 0] }, 600);
      c.cLee.texto(`$40 \\cdot ${n} = ${kg}$ kg · ${sube ? (n ? 'sube' : 'vacío') : 'pita: pasa de 300'}`);
    };

    // --- recta numérica: el 3 y el 5, multiplicados por k ---
    const rn = nuevo('rn');
    mesa(rn, 10.4, 3);
    const rx = v => v * 0.3;
    T.caja({ t: [9.8, 0.06, 0.06], c: 'gris', en: [0, 0.3, 0], dentro: rn, sombra: false });
    for (let v = -15; v <= 15; v += 5) { T.caja({ t: [0.04, 0.3, 0.04], c: 'gris', en: [rx(v), 0.3, 0], dentro: rn, sombra: false }); T.etiqueta(String(v), { obj: ancla(rn, [rx(v), -0.1, 0.4]), cls: 'num' }); }
    c.pt3 = T.esfera({ r: 0.26, c: 'c', dentro: rn, etq: '', etqOff: [0, 0.6, 0] });
    c.pt5 = T.esfera({ r: 0.26, c: 'a', dentro: rn, etq: '', etqOff: [0, 0.6, 0] });
    c.rnLee = T.etiqueta('', { obj: ancla(rn, [0, 2.2, 0]), cls: 'grande' });
    c.rk = { k: 1 };
    c.pintaRn = () => {
      const k = c.rk.k, a = 3 * k, b = 5 * k;
      T.anima(c.pt3, { en: [rx(a), 0.62, -0.3] }, 500); T.anima(c.pt5, { en: [rx(b), 0.62, 0.3] }, 500);
      c.pt3.userData.etq?.texto(String(a)); c.pt5.userData.etq?.texto(String(b));
      const signo = a < b ? '<' : a > b ? '>' : '=';
      c.rnLee.texto(`$3 \\cdot ${k < 0 ? `(${k})` : k} = ${a}$ y $5 \\cdot ${k < 0 ? `(${k})` : k} = ${b}$: $\\;${a} ${signo} ${b}$`);
    };

    // --- ventas: una columna de bloques de 12 mil y la raya de la meta, 150 mil ---
    const ven = nuevo('ven');
    mesa(ven);
    const hv = 0.22;
    c.bloques = Array.from({ length: 15 }, (_, k) => T.caja({ t: [1.4, hv - 0.02, 1.1], c: k % 2 ? 'b' : 'b1', en: [0, 0.01 + hv / 2 + k * hv, 0], dentro: ven, redondo: 0.1 }));
    const ymeta = 150 / 12 * hv;
    T.caja({ t: [4.2, 0.03, 1.8], c: 'd', en: [0, ymeta, 0], dentro: ven, opac: 0.45, sombra: false });
    T.etiqueta('meta: 150 mil', { obj: ancla(ven, [2.9, ymeta, 0]), c: 'd' });
    c.vLee = T.etiqueta('', { obj: ancla(ven, [-3, 2.4, 0]), cls: 'grande' });
    c.vt = { v: 4 };
    c.pintaVen = () => {
      const v = c.vt.v, tot = 12 * v;
      c.bloques.forEach((o, k) => { T.ver(o, k < v); T.color(o, tot >= 150 ? (k % 2 ? 'c' : 'c1') : (k % 2 ? 'b' : 'b1')); });
      c.vLee.texto(`$12 \\cdot ${v} = ${tot}$ mil · ${tot >= 150 ? 'alcanza' : 'no alcanza'}`);
    };

    // muestra un solo montaje (las etiquetas pegadas a sus piezas se esconden con él)
    c.muestra = cual => {
      Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
      c.platos.forEach(pl => pl.etq.ver(cual === 'bal'));
    };
    c.pintaBal(); colocaBal(0);
    return c;
  },
  actos: {
    'icf-ma-ecuaciones-1': {
      0: {
        invita: 'Una caja cerrada y 3 pesas a la izquierda; 11 pesas a la derecha. Mueve el mando del peso de la caja hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 1, p: 3, m: 0, q: 11, x: 4 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.4, 2] });
          T.arrastra(man, { eje: 'x', de: 1, a: 12, paso: 1, valor: 4, nombre: 'Peso de la caja', texto: v => `${v}`, mapa: v => -4 + v * 0.3, al: v => { c.b.x = v; c.pintaBal(); } });
        },
        meta: { cumple: c => c.b.x === 8, bien: 'La caja guarda 8: con sus 3 pesas da 11, como el otro lado. Quitar 3 de cada lado deja la caja sola: 11 − 3 = 8.', resuelve(c) { c.b.x = 8; c.pintaBal(); } },
      },
      3: {
        invita: 'Cuatro cajas y 3 pesan como dos cajas y 13. Quita lo mismo de los dos platos con los mandos hasta dejar las cajas solas a un lado. Mira si la balanza se tuerce.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 4, p: 3, m: 2, q: 13, x: 5 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const quitaC = T.esfera({ r: 0.2, c: 'blanco', en: [-1.4, 0.4, 2] }), quitaP = T.esfera({ r: 0.2, c: 'blanco', en: [1.4, 0.4, 2] });
          let qc = 0, qp = 0;
          const pon = () => { Object.assign(c.b, { n: 4 - qc, m: 2 - qc, p: 3 - qp, q: 13 - qp }); c.pintaBal(); };
          T.arrastra(quitaC, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Cajas quitadas de cada lado', texto: v => `${v}`, mapa: v => -1.9 + v * 0.5, al: v => { qc = v; pon(); } });
          T.arrastra(quitaP, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Pesas quitadas de cada lado', texto: v => `${v}`, mapa: v => 0.9 + v * 0.5, al: v => { qp = v; pon(); } });
        },
        meta: { cumple: c => c.b.m === 0 && c.b.p === 0, bien: 'La balanza nunca se torció: quedaron 2 cajas contra 10 pesas, así que cada caja pesa 5. Lo mismo en los dos lados.', resuelve(c) { Object.assign(c.b, { n: 2, m: 0, p: 0, q: 10 }); c.pintaBal(); } },
      },
      9: {
        invita: 'A la izquierda va el bus, 120 mil, y una caja de 45 mil por cada persona; a la derecha, lo pagado: 525 mil. Mueve el mando de personas hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 2, p: 120, m: 0, q: 525, x: 45 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.4, 2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 12, paso: 1, valor: 2, nombre: 'Personas', texto: v => `${v} · ${45 * v + 120} mil`, mapa: v => -4 + v * 0.3, al: v => { c.b.n = v; c.pintaBal(); } });
        },
        meta: { cumple: c => c.b.n === 9, bien: 'Fueron 9: el bus va suelto y lo de cada persona con la letra. 525 − 120 = 405 y 405 ÷ 45 = 9.', resuelve(c) { c.b.n = 9; c.pintaBal(); } },
      },
    },
    'icf-ma-ecuaciones-2': {
      3: {
        invita: 'Sobre la mesa está 3x² + 5x + 7 − 3x − 3. Mueve los mandos para cancelar barras positivas con negativas y cuadritos con cuadritos, hasta que no quede ninguna negativa.',
        pon(T, c) {
          c.muestra('fich'); c.f.barras = 0; c.f.unos = 0; c.pintaFich(); T.camara([0, 7.5, 6.5], [0, 0, 0], 700);
          const m1 = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.2] }), m2 = T.esfera({ r: 0.2, c: 'blanco', en: [3, 0.3, 2.2] });
          T.arrastra(m1, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Parejas de barras canceladas', texto: v => `${v}`, mapa: v => -0.6 + v * 0.45, al: v => { c.f.barras = v; c.pintaFich(); } });
          T.arrastra(m2, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Parejas de cuadritos cancelados', texto: v => `${v}`, mapa: v => 2.4 + v * 0.45, al: v => { c.f.unos = v; c.pintaFich(); } });
        },
        meta: { cumple: c => c.f.barras === 3 && c.f.unos === 3, bien: 'Quedan 3x² + 2x + 4. Barras con barras y cuadritos con cuadritos; los x² no tenían con quién juntarse.', resuelve(c) { c.f.barras = 3; c.f.unos = 3; c.pintaFich(); } },
      },
      5: {
        invita: 'Este rectángulo tiene un cuadrado x² y dos franjas. Arrastra las dos franjas hasta que su área total sea x² + 7x + 10.',
        pon(T, c) {
          c.muestra('rect'); c.r.a = 1; c.r.b = 1; c.pintaRect(); T.camara([0, 8.5, 6.5], [0, 0, 0], 700);
          T.arrastra(c.mA, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Ancho de la franja', texto: v => `${v}`, mapa: v => -0.2 + v * 0.42, al: v => { c.r.a = v; c.pintaRect(); } });
          T.arrastra(c.mB, { eje: 'z', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Alto de la otra franja', texto: v => `${v}`, mapa: v => 0.23 + v * 0.42, al: v => { c.r.b = v; c.pintaRect(); } });
        },
        meta: { cumple: c => c.r.a + c.r.b === 7 && c.r.a * c.r.b === 10, bien: 'Es (x + 5)(x + 2): las dos franjas juntas dan 7x y la esquina 5 · 2 = 10.', resuelve(c) { c.r.a = 5; c.r.b = 2; c.pintaRect(); } },
      },
      9: {
        invita: 'Dos barras: 3x² calculado con paréntesis y la cuenta de quien lo olvida. Mueve x hasta −2 y compara las dos barras.',
        pon(T, c) {
          c.muestra('par'); c.p.x = 2; c.pintaPar(); T.camara([0, 4, 9.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.4, 1.8] });
          T.arrastra(man, { eje: 'x', de: -4, a: 4, paso: 1, valor: 2, nombre: 'Valor de x', texto: v => `${v}`, mapa: v => v * 0.6, al: v => { c.p.x = v; c.pintaPar(); } });
        },
        meta: { cumple: c => c.p.x === -2, bien: 'Con paréntesis, (−2)² = 4 y por 3 da 12. Sin paréntesis saldría −12: el signo se perdió.', resuelve(c) { c.p.x = -2; c.pintaPar(); } },
      },
    },
    'icf-ma-ecuaciones-3': {
      0: {
        invita: 'Cada faro alumbra las lanchas que cumplen su pista. Lleva la lancha con los dos mandos hasta el único punto que alumbran los dos faros.',
        pon(T, c) {
          c.muestra('pla'); c.l.x = 2; c.l.y = 9; c.pintaPla(); T.camara([0, 2.6, 10.5], [0, 2.2, 0], 700);
          T.arrastra(c.manX, { eje: 'x', de: 0, a: 12, paso: 1, valor: 2, nombre: 'x de la lancha', texto: v => `${v}`, mapa: c.sx, al: v => { c.l.x = v; c.pintaPla(); } });
          T.arrastra(c.manY, { eje: 'y', de: 0, a: 12, paso: 1, valor: 9, nombre: 'y de la lancha', texto: v => `${v}`, mapa: c.sy, al: v => { c.l.y = v; c.pintaPla(); } });
        },
        meta: { cumple: c => c.l.x === 7 && c.l.y === 3, bien: 'En (7, 3) se cruzan las dos rectas: 7 + 3 = 10 y 7 − 3 = 4. Esa pareja es la solución del sistema.', resuelve(c) { c.l.x = 7; c.l.y = 3; c.pintaPla(); } },
      },
      3: {
        invita: 'Dos recibos: el de abajo tiene los mismos 3 cuadros y 3 círculos más. Mueve el precio del círculo hasta que esos 3 círculos expliquen la diferencia de los totales.',
        pon(T, c) {
          c.muestra('rec'); c.rc.ci = 4; c.pintaRec(); T.camara([0, 6, 8], [0, 0.4, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 1, a: 6, paso: 1, valor: 4, nombre: 'Precio del círculo', texto: v => `${v}`, mapa: v => -2 + v * 0.6, al: v => { c.rc.ci = v; c.pintaRec(); } });
        },
        meta: { cumple: c => c.rc.ci === 2, bien: 'Los cuadros se repiten y no cuentan: 3 círculos valen 6, así que cada uno vale 2. Entonces 3 cuadros valen 15: 5 cada uno.', resuelve(c) { c.rc.ci = 2; c.pintaRec(); } },
      },
      5: {
        invita: 'En la granja hay 12 animales y deben sumar 34 patas. Mueve el mando para cambiar gallinas por vacas y mira cuánto sube la cuenta con cada cambio.',
        pon(T, c) {
          c.muestra('gra'); c.gr.v = 0; c.pintaGra(); T.camara([0, 6, 8.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3.75, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 12, paso: 1, valor: 0, nombre: 'Vacas', texto: v => `${v}`, mapa: v => -3.75 + v * 0.625, al: v => { c.gr.v = v; c.pintaGra(); } });
        },
        meta: { cumple: c => 4 * c.gr.v + 2 * (12 - c.gr.v) === 34, bien: 'Todas gallinas dan 24 patas; faltan 10 y cada vaca suma 2: son 5 vacas y 7 gallinas.', resuelve(c) { c.gr.v = 5; c.pintaGra(); } },
      },
    },
    'icf-ma-ecuaciones-4': {
      1: {
        invita: 'El montacargas de Julián aguanta 300 kg y cada caja pesa 40. Sube cajas con el mando y busca la mayor cantidad con la que todavía sube.',
        pon(T, c) {
          c.muestra('car'); c.cg.n = 2; c.pintaCar(); T.camara([3, 5, 9], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2.5, 0.3, 2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 2, nombre: 'Cajas', texto: v => `${v} · ${40 * v} kg`, mapa: v => -3.5 + v * 0.5, al: v => { c.cg.n = v; c.pintaCar(); } });
        },
        meta: { cumple: c => c.cg.n === 7, bien: 'Con 7 cajas son 280 kg y sube; con 8 serían 320 y pita. No hay una sola respuesta: cualquier cantidad hasta 7 sirve.', resuelve(c) { c.cg.n = 7; c.pintaCar(); } },
      },
      5: {
        invita: 'En la recta están 3 y 5, multiplicados por k. Mueve k y mira qué pasa con el orden de los dos puntos cuando k cruza el cero.',
        pon(T, c) {
          c.muestra('rn'); c.rk.k = 1; c.pintaRn(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 1.2] });
          T.arrastra(man, { eje: 'x', de: -3, a: 3, paso: 1, valor: 1, nombre: 'k', texto: v => `${v}`, mapa: v => v * 0.8, al: v => { c.rk.k = v; c.pintaRn(); } });
        },
        meta: { cumple: c => c.rk.k < 0, bien: 'Con un negativo los dos pasan al otro lado del cero y el orden se voltea: −3 > −5. Por eso el signo se voltea al multiplicar o dividir por un negativo.', resuelve(c) { c.rk.k = -1; c.pintaRn(); } },
      },
      9: {
        invita: 'Cada venta deja 12 mil y la meta es de al menos 150 mil. Sube ventas con el mando hasta la menor cantidad que alcanza la raya.',
        pon(T, c) {
          c.muestra('ven'); c.vt.v = 4; c.pintaVen(); T.camara([3.5, 3.5, 8], [0, 1.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2.5, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 15, paso: 1, valor: 4, nombre: 'Ventas', texto: v => `${v}`, mapa: v => -4 + v * 0.3, al: v => { c.vt.v = v; c.pintaVen(); } });
        },
        meta: { cumple: c => c.vt.v === 13, bien: '150 ÷ 12 da 12.5, pero 12 ventas dejan 144 y no alcanzan. Con «al menos» se redondea hacia arriba: 13 ventas.', resuelve(c) { c.vt.v = 13; c.pintaVen(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-espacio.js
// Maqueta 3D del mundo «Espacio y movimiento» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa con una
// pizarra cuadriculada que se levanta cuando hace falta el plano cartesiano: un triángulo que se corre, gira o se agranda desde
// el origen; cubos que se tocan, torres con su vista de frente, un molde que se dobla en cubo; un radar que gira y una sala con
// un bombillo en 3D. Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
  const num = v => String(+(+v).toFixed(1)).replace('-', '−');

  // Piezas que se rehacen en cada cambio: lo dibujado va a c.piezas, c.rotulos y c.toques, y c.pinta() lo vuelve a armar.
  const kit = (T, c) => {
    c.piezas = []; c.rotulos = []; c.toques = [];
    const P = o => { c.piezas.push(o); return o; };
    c.limpia = () => {
      c.toques.forEach(o => T.toca(o, null)); c.toques = [];
      c.piezas.forEach(o => T.quita(o)); c.piezas = [];
      c.rotulos.forEach(e => e.quita()); c.rotulos = [];
    };
    c.pinta = () => { c.limpia(); if (c.dib) c.dib(c); };
    c.pieza = P;
    c.vara = (a, b, col = 'a', r = 0.05, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.04, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina de pie en un plano z (puntos [x, y]), con algo de grosor hacia el frente.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.04, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, 0, op.z ?? 0] }));
    };
    // Mando: un riel al frente de la mesa con una perilla que se arrastra (y su deslizador accesible).
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.1, z0 + 0.45], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
    // Pizarra cuadriculada de pie al fondo de la mesa: G(x, y) da el punto de la cuadrícula en la escena.
    c.pizarra = (xs, ys, u, ox, oy, ejes = true) => {
      const Z = -1.45, G = (x, y, dz = 0) => [ox + x * u, oy + y * u, Z + dz];
      T.caja({ t: [10.4, 4.7, 0.2], c: 'n', en: [0, 2.45, -1.62], redondo: 0.04, rugoso: 0.9 });
      for (let x = xs[0]; x <= xs[1]; x++) T.linea([G(x, ys[0]), G(x, ys[1])], { r: x === 0 ? 0.025 : 0.01, c: x === 0 ? 'blanco' : 'gris', opac: x === 0 ? 0.9 : 0.4 });
      for (let y = ys[0]; y <= ys[1]; y++) T.linea([G(xs[0], y), G(xs[1], y)], { r: y === 0 ? 0.025 : 0.01, c: y === 0 ? 'blanco' : 'gris', opac: y === 0 ? 0.9 : 0.4 });
      if (ejes) { T.etiqueta('x', { en: G(xs[1] + 0.6, 0, 0.1), cls: 'eje' }); T.etiqueta('y', { en: G(0, ys[1] + 0.5, 0.1), cls: 'eje' }); }
      return G;
    };
  };
  const R1 = [-4.6, 0.12, 2.55], R2 = [0.9, 0.12, 2.55], R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.4, 8.6], [0, 0.2, 0.2]], CAMP = [[0, 3.4, 9.6], [0, 2.2, -1.2]];
  const TRI = [[1, 1], [3, 1], [1, 2]];   // el triángulo de los movimientos

  TRES.escenas['icf-ma-espacio'] = {
    titulo: 'Movimientos, sólidos y coordenadas en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.5, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-espacio-1': {
        // Traslación: el triángulo se corre hasta una sombra gris.
        3: {
          invita: 'Mueve las dos perillas para correr el triángulo hasta que calce en la sombra gris. Mira qué le pasa a las coordenadas del punto A.',
          pon(T, c) {
            c.dx = 0; c.dy = 0;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45);
            T.linea([...TRI, TRI[0]].map(p => G(p[0] - 4, p[1] - 3, 0.05)), { r: 0.03, c: 'gris' });
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            c.dib = c => {
              const M = TRI.map(p => [p[0] + c.dx, p[1] + c.dy]);
              c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 });
              c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035);
              c.bola(G(M[0][0], M[0][1], 0.1), 'd', 0.1);
              c.tx(`A (${num(M[0][0])}, ${num(M[0][1])})`, G(M[0][0] - 1.2, M[0][1] - 0.6, 0.2), 'num', 'd');
              const s = v => (v < 0 ? `- ${-v}` : `+ ${v}`);
              c.tx(`$(x, y) \\to (x ${s(c.dx)},\\ y ${s(c.dy)})$`, [0, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R1, largo: 3.6, de: -6, a: 3, paso: 1, valor: 0, nombre: 'Correr en x', rotulo: 'correr en x', texto: v => `${v}`, al: v => { c.dx = v; } });
            c.mando({ en: R2, largo: 3.6, de: -5, a: 3, paso: 1, valor: 0, nombre: 'Correr en y', rotulo: 'correr en y', texto: v => `${v}`, al: v => { c.dy = v; } });
          },
          meta: { cumple: c => c.dx === -4 && c.dy === -3, bien: 'Cada punto se movió igual: 4 a la izquierda y 3 abajo. A pasó de (1, 1) a (−3, −2): a cada coordenada se le suma lo suyo.', resuelve(c) { c.dx = -4; c.dy = -3; c.pinta(); } },
        },
        // Rotación alrededor del origen: cada punto gira sobre su círculo.
        5: {
          invita: 'Gira el triángulo alrededor del origen con la perilla hasta que el punto B, que está en (3, 1), llegue a (−1, 3). Fíjate en el círculo que recorre.',
          pon(T, c) {
            c.g = 0;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45), rB = Math.hypot(3, 1), circ = [];
            for (let k = 0; k <= 48; k++) circ.push(G(rB * Math.cos(k * 7.5 * D), rB * Math.sin(k * 7.5 * D), 0.04));
            T.linea(circ, { r: 0.015, c: 'gris', opac: 0.6 });
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            T.esfera({ r: 0.1, c: 'blanco', en: G(0, 0, 0.08) });
            c.dib = c => {
              const co = Math.cos(c.g * D), si = Math.sin(c.g * D), M = TRI.map(p => [p[0] * co - p[1] * si, p[0] * si + p[1] * co]);
              c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 });
              c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035);
              c.vara(G(0, 0, 0.09), G(M[1][0], M[1][1], 0.09), 'd', 0.02);
              c.bola(G(M[1][0], M[1][1], 0.1), 'd', 0.1);
              c.tx(`B (${num(M[1][0])}, ${num(M[1][1])})`, G(M[1][0] + 0.4, M[1][1] + 0.7, 0.2), 'num', 'd');
              c.tx(`giro: ${c.g}°`, [0, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 360, paso: 15, valor: 0, nombre: 'Giro', rotulo: 'giro', texto: v => `${v}°`, al: v => { c.g = v; } });
          },
          meta: { cumple: c => c.g === 90, bien: 'Un cuarto de vuelta contra el reloj: (3, 1) pasa a (−1, 3). Cada punto giró sobre su círculo: la distancia al centro no cambió.', resuelve(c) { c.g = 90; c.pinta(); } },
        },
        // Homotecia desde el origen: el factor estira las distancias al centro.
        7: {
          invita: 'Cambia el factor de la homotecia con la perilla y mira cómo se estira el triángulo desde el origen. Prueba un factor negativo: ¿hacia dónde se va?',
          pon(T, c) {
            c.k = 1;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45);
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            T.esfera({ r: 0.1, c: 'blanco', en: G(0, 0, 0.08) });
            c.dib = c => {
              const M = TRI.map(p => [p[0] * c.k, p[1] * c.k]);
              TRI.forEach((p, i) => c.vara(G(p[0], p[1], 0.06), G(M[i][0], M[i][1], 0.06), 'd', 0.012, { opac: 0.7 }));
              if (c.k !== 0) { c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 }); c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035); }
              c.tx(`factor ${num(c.k)}`, [-2.6, 4.85, -1.3], 'grande');
              c.tx(`lados × ${num(Math.abs(c.k))} · área × ${num(c.k * c.k)}`, [2.2, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R0, largo: 3.8, de: -2, a: 2, paso: 0.5, valor: 1, nombre: 'Factor', rotulo: 'factor', texto: v => num(v), al: v => { c.k = v; } });
          },
          meta: { cumple: c => c.k < 0, bien: 'Con factor negativo el triángulo pasa al otro lado del centro, volteado. Con −1 es una media vuelta: cambian los dos signos.', resuelve(c) { c.k = -1; c.pinta(); } },
        },
      },
      'icf-ma-espacio-2': {
        // Un cubo con sus ocho esquinas: se tocan y se cuentan.
        0: {
          invita: 'Toca las esquinas del cubo una por una para contarlas. Gíralo arrastrando el fondo para encontrar también las de atrás.',
          pon(T, c) {
            c.dib = null; c.vistos = 0;
            const s = 2.4, C = [0, s / 2 + 0.02, -0.2], h = s / 2;
            T.caja({ t: [s, s, s], c: 'b', opac: 0.45, en: C, redondo: 0.02 });
            const v = []; for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) v.push([C[0] + x, C[1] + y, C[2] + z]);
            [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => T.linea([v[i], v[j]], { r: 0.035, c: 'a' }));
            const cuenta = T.etiqueta('vértices: 0', { en: [C[0], C[1] + h + 0.8, C[2]], cls: 'grande' });
            c.esquinas = v.map(p => { const b = T.esfera({ r: 0.2, c: 'blanco', en: p }); b.userData.visto = false; return b; });
            c.marca = b => { if (b.userData.visto) return; b.userData.visto = true; c.vistos++; T.color(b, 'd'); cuenta.texto(`vértices: ${c.vistos}`); };
            c.esquinas.forEach(b => T.toca(b, () => { c.marca(b); if (c.vistos === 8) T.dice('Ocho esquinas: todas contadas.'); }));
            T.camara([3.4, 5.4, 7.4], [0, 1.1, 0], 700);
          },
          meta: { cumple: c => c.vistos >= 8, bien: 'Ocho vértices. El cubo tiene además doce aristas y seis caras, y desde un solo lado se ven, como mucho, tres caras.', resuelve(c) { c.esquinas.forEach(b => c.marca(b)); c.vistos = 8; } },
        },
        // Cuatro torres de cubos y, en la pared de atrás, lo que se ve de frente.
        3: {
          invita: 'Toca una torre para subirle un cubo (después de 3 vuelve a 1). En la pared de atrás se ve lo que se mira de frente: haz que se vea una pared de 3 y 3.',
          pon(T, c) {
            c.h = [[1, 2], [3, 1]];   // [fila de adelante, fila de atrás] × [columna izquierda, derecha]
            const s = 0.8, X = col => -0.4 + col * s, Zf = fila => 0.9 - fila * s;
            T.caja({ t: [4.2, 3.2, 0.12], c: 'n1', opac: 0.9, en: [0, 1.6, -2.2], redondo: 0.05 });
            T.etiqueta('de frente', { en: [-1.6, 3.4, -2.1], cls: 'eje' });
            c.dib = c => {
              for (let fila = 0; fila < 2; fila++) for (let col = 0; col < 2; col++) for (let l = 0; l < c.h[fila][col]; l++) {
                const cubo = c.pieza(T.caja({ t: [s * 0.94, s * 0.94, s * 0.94], c: fila ? 'b' : 'c', en: [X(col), (l + 0.5) * s, Zf(fila)], redondo: 0.12 }));
                c.toque(cubo, () => { c.h[fila][col] = c.h[fila][col] === 3 ? 1 : c.h[fila][col] + 1; c.pinta(); });
              }
              for (let col = 0; col < 2; col++) for (let l = 0; l < Math.max(c.h[0][col], c.h[1][col]); l++)
                c.pieza(T.caja({ t: [s * 0.94, s * 0.94, 0.06], c: 'd', en: [X(col), (l + 0.5) * s + 0.05, -2.1], redondo: 0.1 }));
              c.tx(`cubos: ${c.h[0][0] + c.h[0][1] + c.h[1][0] + c.h[1][1]}`, [2.6, 0.3, 1.2], 'num');
            };
            c.pinta(); T.camara([1.2, 4.2, 8], [0, 1.2, -0.4], 700);
          },
          meta: { cumple: c => Math.max(c.h[0][0], c.h[1][0]) === 3 && Math.max(c.h[0][1], c.h[1][1]) === 3, bien: 'De frente solo se ve la torre más alta de cada columna. Una pared de 3 y 3 puede esconder muchos o pocos cubos detrás.', resuelve(c) { c.h[0][1] = 3; c.pinta(); } },
        },
        // Un molde en cruz que se dobla en cubo; cada cara lleva su número.
        5: {
          invita: 'Este molde de seis cuadrados está extendido sobre la mesa. Dobla el molde con la perilla hasta cerrar el cubo y mira qué caras quedan una frente a la otra.',
          pon(T, c) {
            c.f = 0;
            c.dib = c => {
              const s = 1.4, e = 0.06, th = c.f * Math.PI / 2, col = { 1: 'b', 3: 'b', 2: 'c', 4: 'c', 5: 'a', 6: 'a' };
              const G0 = c.pieza(T.grupo({ en: [0, 0.05, -0.3] }));
              const cara = (n, en, dentro) => { const m = T.caja({ t: [s * 0.97, e, s * 0.97], c: col[n], en, dentro, redondo: 0.1 }); c.rotulos.push(T.etiqueta(String(n), { obj: m, off: [0, 0.12, 0], cls: 'num' })); return m; };
              cara(3, [0, 0, 0], G0);
              const atras = T.grupo({ en: [0, 0, -s / 2], rot: [th, 0, 0], dentro: G0 }); cara(2, [0, 0, -s / 2], atras);
              const tapa = T.grupo({ en: [0, 0, -s], rot: [th, 0, 0], dentro: atras }); cara(1, [0, 0, -s / 2], tapa);
              const frente = T.grupo({ en: [0, 0, s / 2], rot: [-th, 0, 0], dentro: G0 }); cara(4, [0, 0, s / 2], frente);
              const der = T.grupo({ en: [s / 2, 0, 0], rot: [0, 0, th], dentro: G0 }); cara(6, [s / 2, 0, 0], der);
              const izq = T.grupo({ en: [-s / 2, 0, 0], rot: [0, 0, -th], dentro: G0 }); cara(5, [-s / 2, 0, 0], izq);
            };
            c.pinta(); T.camara([3, 6.4, 7], [0, 0.6, -0.4], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 1, paso: 0.1, valor: 0, nombre: 'Doblar', texto: v => `${Math.round(v * 100)} %`, al: v => { c.f = v; } });
          },
          meta: { cumple: c => c.f === 1, bien: 'En la fila de cuatro, la 1 queda frente a la 3 y la 2 frente a la 4: saltar una cara da la opuesta. Las tapas, 5 y 6, una frente a la otra.', resuelve(c) { c.f = 1; c.pinta(); } },
        },
      },
      'icf-ma-espacio-3': {
        // Dos puntos en la cuadrícula: la escalera entre ellos y la línea recta.
        3: {
          invita: 'El punto P está en (1, 2). Mueve el punto Q con las perillas hasta que quede justo a 10 de P, sin ponerlo en la misma fila ni en la misma columna.',
          pon(T, c) {
            c.qx = 4; c.qy = 6;
            const G = c.pizarra([0, 11], [0, 10], 0.38, -2.2, 0.5, false);
            T.esfera({ r: 0.12, c: 'a', en: G(1, 2, 0.1) }); T.etiqueta('P', { en: G(0.4, 2.5, 0.2), cls: 'num', c: 'a' });
            c.dib = c => {
              const dx = c.qx - 1, dy = c.qy - 2, d = Math.hypot(dx, dy), ok = Number.isInteger(d);
              c.vara(G(1, 2, 0.07), G(c.qx, 2, 0.07), 'd', 0.03); c.vara(G(c.qx, 2, 0.07), G(c.qx, c.qy, 0.07), 'd', 0.03);
              c.vara(G(1, 2, 0.09), G(c.qx, c.qy, 0.09), d === 10 && dx && dy ? 'ok' : 'b', 0.04);
              c.bola(G(c.qx, c.qy, 0.1), 'c', 0.12); c.bola(G((1 + c.qx) / 2, (2 + c.qy) / 2, 0.1), 'blanco', 0.08);
              if (dx) c.tx(`${Math.abs(dx)}`, G((1 + c.qx) / 2, 1.4, 0.2), 'num', 'd');
              if (dy) c.tx(`${Math.abs(dy)}`, G(c.qx + 0.6, (2 + c.qy) / 2, 0.2), 'num', 'd');
              c.tx(`$d = \\sqrt{${dx * dx} + ${dy * dy}} ${ok ? '=' : '\\approx'} ${num(d)}$  ·  medio (${num((1 + c.qx) / 2)}, ${num((2 + c.qy) / 2)})`, [2.4, 4.6, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 0, a: 10, paso: 1, valor: 4, nombre: 'Q en x', rotulo: 'Q en x', texto: v => `${v}`, al: v => { c.qx = v; } });
            c.mando({ en: R2, largo: 3.6, de: 0, a: 10, paso: 1, valor: 6, nombre: 'Q en y', rotulo: 'Q en y', texto: v => `${v}`, al: v => { c.qy = v; } });
          },
          meta: { cumple: c => (c.qx - 1) ** 2 + (c.qy - 2) ** 2 === 100 && c.qx !== 1 && c.qy !== 2, bien: 'Se camina 6 y 8 (o 8 y 6): √(36 + 64) = 10. Restar para medir; y el punto medio sale con promedios.', resuelve(c) { c.qx = 7; c.qy = 10; c.pinta(); } },
        },
        // Un radar: la aguja gira contra el reloj y deja su rastro en espiral.
        5: {
          invita: 'Gira la aguja del radar con la perilla, contra el reloj. El punto de 225° también se alcanza dando una vuelta más: lleva la aguja hasta ahí.',
          pon(T, c) {
            c.g = 0;
            const C = [-0.6, 0.06, -0.3], R = 2.3;
            T.cilindro({ r: R + 0.15, h: 0.1, c: 'n1', en: [C[0], 0.05, C[2]] });
            [0.8, 1.55, R].forEach(r => T.toro({ r, grosor: 0.015, c: 'c', opac: 0.6, rot: [Math.PI / 2, 0, 0], en: [C[0], 0.12, C[2]] }));
            for (let k = 0; k < 8; k++) { const a = k * 45 * D; T.linea([[C[0], 0.12, C[2]], [C[0] + R * Math.cos(a), 0.12, C[2] - R * Math.sin(a)]], { r: 0.008, c: 'c', opac: 0.5 }); }
            T.etiqueta('0°', { en: [C[0] + R + 0.45, 0.15, C[2]], cls: 'eje' }); T.etiqueta('90°', { en: [C[0], 0.15, C[2] - R - 0.35], cls: 'eje' });
            c.dib = c => {
              const a = c.g * D, P = [C[0] + 2 * Math.cos(a), 0.2, C[2] - 2 * Math.sin(a)], esp = [];
              for (let k = 0; k <= Math.max(2, c.g / 5); k++) { const b = Math.min(c.g, k * 5), r = 0.5 + 0.25 * b / 360; esp.push([C[0] + r * Math.cos(b * D), 0.16, C[2] - r * Math.sin(b * D)]); }
              if (c.g > 0) c.pieza(T.linea(esp, { r: 0.025, c: 'd', tension: 0.3 }));
              c.pieza(T.flecha([C[0], 0.2, C[2]], P, { c: 'b', r: 0.05 }));
              c.bola(P, 'd', 0.15);
              const v = Math.floor(c.g / 360);
              c.tx(`${c.g}°${v ? ` = ${v} ${v === 1 ? 'vuelta' : 'vueltas'} y ${c.g % 360}°` : ''}`, [C[0], 0.4, C[2] + R + 0.5], 'grande');
            };
            c.pinta(); T.camara([0, 7.6, 6.6], [-0.4, 0, 0.1], 700);
            c.mando({ en: [2.2, 0.12, 1.6], largo: 2.6, de: 0, a: 720, paso: 45, valor: 0, nombre: 'Giro de la aguja', rotulo: 'giro', texto: v => `${v}°`, al: v => { c.g = v; } });
          },
          meta: { cumple: c => c.g === 585, bien: '225 + 360 = 585: una vuelta más no cambia nada, la aguja queda en el mismo lugar. En polares el punto se ubica girando y caminando.', resuelve(c) { c.g = 585; c.pinta(); } },
        },
        // Una sala en 3D: el bombillo se ubica con tres números.
        7: {
          invita: 'El bombillo ya está 4 m a la derecha de la esquina. Llévalo con las perillas 2 m hacia el fondo y súbelo a 5 m de altura. Mira cómo cambian sus tres números.',
          pon(T, c) {
            c.y = 0; c.z = 1;
            const u = 0.62, O = [-3.2, 0.02, 1.2], Q = (x, y, z) => [O[0] + x * u, O[1] + z * u, O[2] - y * u];
            for (let x = 0; x <= 6; x++) T.linea([Q(x, 0, 0), Q(x, 3, 0)], { r: 0.008, c: 'gris', opac: 0.5 });
            for (let y = 0; y <= 3; y++) T.linea([Q(0, y, 0), Q(6, y, 0)], { r: 0.008, c: 'gris', opac: 0.5 });
            T.caja({ t: [6 * u, 6 * u, 0.04], c: 'n1', opac: 0.25, en: [O[0] + 3 * u, O[1] + 3 * u, O[2] - 3 * u] });   // pared del fondo
            T.flecha(Q(0, 0, 0), Q(6.6, 0, 0), { c: 'a', r: 0.03 }); T.flecha(Q(0, 0, 0), Q(0, 3.6, 0), { c: 'c', r: 0.03 }); T.flecha(Q(0, 0, 0), Q(0, 0, 6.6), { c: 'd', r: 0.03 });
            T.etiqueta('x', { en: Q(7, 0, 0), cls: 'eje', c: 'a' }); T.etiqueta('y', { en: Q(0, 4, 0), cls: 'eje', c: 'c' }); T.etiqueta('z', { en: Q(0, 0, 7), cls: 'eje', c: 'd' });
            c.dib = c => {
              const B = Q(4, c.y, c.z), piso = Q(4, c.y, 0);
              c.bola(B, 'oro', 0.2, { brillo: true });
              c.vara(B, piso, 'gris', 0.015); c.vara(piso, Q(4, 0, 0), 'gris', 0.015); c.vara(Q(0, 0, 0), Q(4, 0, 0), 'a', 0.03);
              c.vara(Q(4, 0, 0.01), piso, 'c', 0.03); c.vara(piso, B, 'd', 0.03);
              const d = Math.sqrt(16 + c.y * c.y + c.z * c.z);
              c.tx(`(4, ${c.y}, ${c.z})  ·  $d = \\sqrt{16 + ${c.y * c.y} + ${c.z * c.z}} \\approx ${num(d)}$`, [1.6, 4.6, -1], 'grande');
            };
            c.pinta(); T.camara([3.6, 5.2, 8.6], [-0.6, 1.4, 0], 700);
            c.mando({ en: R1, largo: 3.6, de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hacia el fondo (y)', rotulo: 'fondo (y)', texto: v => `${v} m`, al: v => { c.y = v; } });
            c.mando({ en: R2, largo: 3.6, de: 0, a: 6, paso: 1, valor: 1, nombre: 'Altura (z)', rotulo: 'altura (z)', texto: v => `${v} m`, al: v => { c.z = v; } });
          },
          meta: { cumple: c => c.y === 2 && c.z === 5, bien: 'El bombillo está en (4, 2, 5): cuatro a lo ancho, dos al fondo y cinco de altura. Su distancia a la esquina suma tres cuadrados: √(16 + 4 + 25).', resuelve(c) { c.y = 2; c.z = 5; c.pinta(); } },
        },
      },
    },
  };
}
;
//#archivo js/tres-icf-ma-finanzas.js
// Maqueta 3D del mundo «Matemática Financiera» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Dos montajes, uno
// a la vista por acto: una rejilla de 100 fichas (cada ficha es el 1 % de una cantidad: se encienden, se quitan o se marcan)
// y torres de plata por período (la parte oscura es el capital; encima, lo ganado), con una o dos torres por período para
// comparar simple y compuesto, y una raya de meta. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-finanzas'] = {
  titulo: 'Rejilla de porcentajes y torres de ahorro en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 6, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.4, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 5) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const num = v => String(+(+v).toFixed(2));
    c.mil = mil; c.num = num;

    // --- rejilla: 100 fichas; estado de cada una: 'base', 'marca' (el pedazo que se mira) o 'fuera' (lo que se quitó) ---
    const rej = nuevo('rej');
    mesa(rej);
    const L = 0.38;
    c.fichas = Array.from({ length: 100 }, (_, k) => T.caja({ t: [L - 0.05, 0.16, L - 0.05], c: 'a', en: [-1.71 + (k % 10) * L, 0.08, -1.71 + Math.floor(k / 10) * L], dentro: rej, redondo: 0.2 }));
    c.rejLee = T.etiqueta('', { obj: ancla(rej, [0, 2.3, -1.2]), cls: 'grande' });
    c.rejSub = T.etiqueta('', { obj: ancla(rej, [0, 1.6, -1.2]) });
    c.rejT = T.etiqueta('', { obj: ancla(rej, [3.3, 0.4, 0]), cls: 'grande' });
    c.estados = Array(100).fill('base');
    c.pintaRej = () => {
      c.fichas.forEach((f, k) => {
        const e = c.estados[k];
        T.color(f, e === 'marca' ? 'd' : e === 'fuera' ? 'gris' : 'a');
        f.scale.y = e === 'fuera' ? 0.3 : e === 'marca' ? 1.6 : 1;
        f.position.y = 0.08 * f.scale.y;
      });
    };

    // --- torres: una o dos por período; abajo el capital (oscuro), encima lo ganado ---
    const tor = nuevo('tor');
    mesa(tor);
    c.torres = Array.from({ length: 11 }, (_, i) => [0, 1].map(s => ({
      cap: T.caja({ t: [0.3, 1, 0.5], c: s ? 'd3' : 'a3', dentro: tor, redondo: 0.1 }),
      gan: T.caja({ t: [0.3, 1, 0.5], c: s ? 'd' : 'b', dentro: tor, redondo: 0.1 }),
      x: -4.4 + i * 0.85 + (s ? 0.17 : -0.17),
    })));
    c.torNum = Array.from({ length: 11 }, (_, i) => T.etiqueta(String(i), { obj: ancla(tor, [-4.4 + i * 0.85, -0.05, 0.6]), cls: 'num' }));
    c.torEje = T.etiqueta('', { obj: ancla(tor, [5, -0.05, 0.6]), cls: 'eje' });
    c.torLee = [0, 1].map(s => T.etiqueta('', { obj: ancla(tor, [-2.4 + s * 4.8, 4.6, 0]), cls: 'grande', c: s ? 'd' : 'b' }));
    c.raya = T.caja({ t: [9.6, 0.03, 1.1], c: 'oro', dentro: tor, opac: 0.4, sombra: false });
    c.rayaEtq = T.etiqueta('', { obj: c.raya, off: [4.4, 0.3, 0] });
    c.tw = null;   // { n, tope, unidad, series: [{ cap, f(k), nombre }], raya, rayaTxt }
    c.pintaTor = () => {
      const W = c.tw; if (!W) return;
      const H = v => Math.max(0.001, 3.9 * v / W.tope), dos = W.series.length > 1;
      c.torres.forEach((par, i) => par.forEach((t, s) => {
        const S = W.series[s], ver = !!S && i <= W.n;
        T.ver(t.cap, ver); T.ver(t.gan, ver);
        if (!ver) return;
        const v = S.f(i), hc = H(Math.min(S.cap, v)), hg = H(Math.max(0, v - S.cap)), x = dos ? t.x : -4.4 + i * 0.85;
        t.cap.scale.y = hc; t.cap.position.set(x, hc / 2, 0);
        t.gan.scale.y = hg; t.gan.position.set(x, hc + hg / 2, 0);
      }));
      c.torNum.forEach((e, i) => e.ver(i <= W.n && !!W.unidad));
      c.torEje.texto(W.unidad);
      c.torLee.forEach((e, s) => { const S = W.series[s]; e.ver(!!S); if (S) e.texto(`${S.nombre}: $${mil(S.f(W.n))}$`); });
      T.ver(c.raya, W.raya != null); c.rayaEtq.ver(W.raya != null);
      if (W.raya != null) { c.raya.position.set(0, H(W.raya), 0); c.rayaEtq.texto(W.rayaTxt || mil(W.raya)); }
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    c.pintaRej();
    return c;
  },
  actos: {
    'icf-ma-finanzas-1': {
      0: {
        invita: 'Las 100 fichas son los 80 000 pesos de Mateo: cada una es el 1 %. Mueve el mando para marcar fichas y busca el pedazo que vale 9 600 pesos.',
        pon(T, c) {
          c.muestra('rej'); c.pp = 5;
          const pinta = c.rep = () => {
            c.estados = c.estados.map((_, k) => (k < c.pp ? 'marca' : 'base')); c.pintaRej();
            c.rejLee.texto(`${c.pp} % de 80 000 = $${c.mil(800 * c.pp)}$`);
            c.rejSub.texto(`10 % = 8 000 · 1 % = 800`);
            c.rejT.texto('100 % = 80 000');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 20, paso: 1, valor: 5, nombre: 'Porcentaje', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.3, al: v => { c.pp = v; pinta(); } });
        },
        meta: { cumple: c => c.pp === 12, bien: 'Es el 12 %: el 10 % son 8 000 y cada 1 % son 800, así que 8 000 + 800 + 800 = 9 600. Los porcentajes se arman con esos pedazos.', resuelve(c) { c.pp = 12; c.rep(); } },
      },
      7: {
        invita: 'Se prestan 200 mil al 3 % mensual simple: cada torre es lo que se debe. Mueve los meses con el mando hasta que la deuda llegue a 218 mil.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 1, tope: 240, unidad: 'meses', series: [{ cap: 200, f: k => 200 + 6 * k, nombre: 'se debe' }], raya: 218, rayaTxt: '218 mil' }; c.pintaTor();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 1, nombre: 'Meses', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 3, bien: 'Tres meses: cada mes suma los mismos 6 mil, el 3 % de 200. 200 + 3 · 6 = 218. Con simple, el interés de cada período es el mismo.', resuelve(c) { c.tw.n = 3; c.pintaTor(); } },
      },
      11: {
        invita: 'Dos ahorros de 200 mil al 50 % anual: el azul es simple y el verde compuesto. Mueve el mando de los años hasta que el compuesto le saque más de 100 mil al simple.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 1100, unidad: 'años', series: [{ cap: 200, f: k => 200 + 100 * k, nombre: 'simple' }, { cap: 200, f: k => 200 * 1.5 ** k, nombre: 'compuesto' }] }; c.pintaTor();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Años', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 3, bien: 'Al año 3 el simple va en 500 y el compuesto en 675. El simple suma 100 cada año; el compuesto gana también sobre lo ganado, y la distancia crece.', resuelve(c) { c.tw.n = 3; c.pintaTor(); } },
      },
      20: {
        invita: 'Ahora 100 mil al 10 % anual, simple y compuesto. La raya es el doble. Mueve el mando de los años y busca el primero en que el compuesto pasa la raya.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 280, unidad: 'años', series: [{ cap: 100, f: k => 100 + 10 * k, nombre: 'simple' }, { cap: 100, f: k => 100 * 1.1 ** k, nombre: 'compuesto' }], raya: 200, rayaTxt: 'el doble' }; c.pintaTor();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Años', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 8, bien: 'En el año 8 el compuesto ya pasa del doble (1.1⁸ ≈ 2.14), mientras el simple necesita los 10 años. El interés también gana interés.', resuelve(c) { c.tw.n = 8; c.pintaTor(); } },
      },
    },
    'icf-ma-finanzas-2': {
      0: {
        invita: 'Las 100 fichas son los 64 000 pesos de unos audífonos. Mueve el mando del descuento para quitar fichas y busca el descuento con el que se pagan 54 400.',
        pon(T, c) {
          c.muestra('rej'); c.dd = 5;
          const pinta = c.rep = () => {
            c.estados = c.estados.map((_, k) => (k >= 100 - c.dd ? 'fuera' : 'base')); c.pintaRej();
            c.rejLee.texto(`descuento ${c.dd} %: se pagan $${c.mil(640 * (100 - c.dd))}$`);
            c.rejSub.texto(`10 % = 6 400 · 1 % = 640`);
            c.rejT.texto('100 % = 64 000');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 40, paso: 5, valor: 5, nombre: 'Descuento', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.15, al: v => { c.dd = v; pinta(); } });
        },
        meta: { cumple: c => c.dd === 15, bien: 'Un 15 %: el 10 % son 6 400 y el 5 %, la mitad, 3 200. Se quitan 9 600 y se pagan 54 400.', resuelve(c) { c.dd = 15; c.rep(); } },
      },
      7: {
        invita: 'La torre es un precio sin IVA y encima va su 19 %. Mueve el precio de abajo hasta que, con el IVA encima, la torre llegue justo a la raya de 357 mil.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 420, unidad: '', series: [{ cap: 250, f: () => 250 * 1.19, nombre: 'con IVA' }], raya: 357, rayaTxt: '357 mil' }; c.pintaTor();
          c.base = 250;
          const pinta = c.rep = () => { c.tw.series[0] = { cap: c.base, f: () => c.base * 1.19, nombre: `$${c.base} \\cdot 1.19$` }; c.pintaTor(); };
          pinta(); T.camara([0, 3.5, 8], [-3, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 200, a: 400, paso: 10, valor: 250, nombre: 'Precio sin IVA', texto: v => `${v} mil`, mapa: v => -3.5 + (v - 200) * 0.02, al: v => { c.base = v; pinta(); } });
        },
        meta: { cumple: c => c.base === 300, bien: 'Sin IVA eran 300 mil: 300 · 1.19 = 357. Para volver se divide entre 1.19; quitar el 19 % de 357 no devuelve a 300.', resuelve(c) { c.base = 300; c.rep(); } },
      },
      11: {
        invita: 'Ya se quitó el 50 % y lo que se paga queda en verde. Mueve el segundo descuento, que se saca de lo que quedó, hasta que en total se pague el 40 % del precio.',
        pon(T, c) {
          c.muestra('rej'); c.d2 = 0;
          const pinta = c.rep = () => {
            const quita2 = c.d2 / 2, queda = 50 - quita2;
            c.estados = c.estados.map((_, k) => (k < queda ? 'marca' : 'fuera')); c.pintaRej();
            c.rejLee.texto(`queda $0.5 \\cdot ${c.num(1 - c.d2 / 100)} = ${c.num(queda / 100)}$: se paga el ${c.num(queda)} %`);
            c.rejSub.texto(`el ${c.d2} % de la mitad son ${c.num(quita2)} fichas`);
            c.rejT.texto('');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 50, paso: 10, valor: 0, nombre: 'Segundo descuento', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.1, al: v => { c.d2 = v; pinta(); } });
        },
        meta: { cumple: c => c.d2 === 20, bien: 'Un 20 % de lo que quedó: 0.5 · 0.8 = 0.4. Se paga el 40 %, un descuento total del 60 %, no del 70 %. Los porcentajes seguidos se multiplican.', resuelve(c) { c.d2 = 20; c.rep(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-forma.js
// Maqueta 3D del mundo «Forma y triángulos» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una pizarra de pie
// sobre una base: cada acto arma en ella su figura con varillas, baldosas y láminas (un ángulo que se abre, un triángulo que se
// acomoda, varillas que cierran o no, cuadrados sobre los catetos, un poste con su cable, una foto que se amplía, sombras del
// Sol, una rampa, un faro y un cerro). Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
  // Puntos de un arco en el plano de la pizarra: centro o, radio r, de a1 a a2 grados.
  const arco = (o, r, a1, a2, z = o[2] || 0) => {
    const n = Math.max(2, Math.ceil(Math.abs(a2 - a1) / 5)), pts = [];
    for (let k = 0; k <= n; k++) { const a = (a1 + (a2 - a1) * k / n) * D; pts.push([o[0] + r * Math.cos(a), o[1] + r * Math.sin(a), z]); }
    return pts;
  };
  const num = v => String(+(+v).toFixed(2)).replace('-', '−');

  // Piezas que se rehacen en cada cambio: lo dibujado va a c.piezas, c.rotulos y c.toques, y c.pinta() lo vuelve a armar.
  const kit = (T, c) => {
    c.piezas = []; c.rotulos = []; c.toques = [];
    const P = o => { c.piezas.push(o); return o; };
    c.limpia = () => {
      c.toques.forEach(o => T.toca(o, null)); c.toques = [];
      c.piezas.forEach(o => T.quita(o)); c.piezas = [];
      c.rotulos.forEach(e => e.quita()); c.rotulos = [];
    };
    c.pinta = () => { c.limpia(); if (c.dib) c.dib(c); };
    c.pieza = P;
    c.vara = (a, b, col = 'a', r = 0.06, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.05, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina con volumen (un triángulo, un sector): puntos [x, y] de la pizarra, gruesa hacia el frente desde z.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: op.en || [0, 0, op.z ?? 0], rot: op.rot }));
    };
    c.sector = (o, r, a1, a2, col = 'd', opac = 0.5) => (Math.abs(a2 - a1) < 1 ? null : c.losa([[o[0], o[1]], ...arco(o, r, a1, a2).map(p => [p[0], p[1]])], col, { opac, z: (o[2] || 0) - 0.05 }));
    // Marca de ángulo recto: un cuadradito en o entre la dirección a (grados) y a + 90.
    c.recto = (o, a, s = 0.45, col = 'd') => {
      const u = [Math.cos(a * D) * s, Math.sin(a * D) * s], v = [-u[1], u[0]], z = o[2] || 0;
      c.vara([o[0] + u[0], o[1] + u[1], z], [o[0] + u[0] + v[0], o[1] + u[1] + v[1], z], col, 0.03);
      c.vara([o[0] + v[0], o[1] + v[1], z], [o[0] + u[0] + v[0], o[1] + u[1] + v[1], z], col, 0.03);
    };
    // Baldosa de pie sobre la pizarra.
    c.baldosa = (x, y, s, col) => P(T.caja({ t: [s * 0.9, s * 0.9, 0.1], c: col, en: [x, y, 0.05], redondo: 0.2 }));
    // Mando: un riel con una perilla que se arrastra (y su deslizador accesible). Lo pone el acto y se quita al terminar.
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.42, z0], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
  };
  const R1 = [-4.6, 0.32, 1.75], R2 = [0.9, 0.32, 1.75], R0 = [-1.9, 0.32, 1.75];
  const CAM = [[0, 3.8, 10.5], [0, 2.3, 0.3]];

  TRES.escenas['icf-ma-forma'] = {
    titulo: 'Ángulos y triángulos en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 0.9, phMin: 0.75, phMax: 1.62, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [11, 0.2, 3.8], c: 'n3', en: [0, 0.1, 0.5], redondo: 0.05, rugoso: 0.9 });          // base
      T.caja({ t: [10.6, 4.7, 0.2], c: 'n', en: [0, 2.55, -0.3], redondo: 0.04, rugoso: 0.9 });       // pizarra
      return c;
    },
    actos: {
      'icf-ma-forma-1': {
        // Un ángulo: dos varillas con bisagra; una queda quieta y la otra se abre.
        0: {
          invita: 'Esta bisagra tiene dos varillas que salen del mismo punto. Arrastra la perilla, abre el ángulo hasta que las dos formen una línea recta y lee cuántos grados mide.',
          pon(T, c) {
            c.a = 30;
            c.dib = c => {
              const O = [-1.2, 1.1, 0.02], L = 3.4, a = c.a * D;
              c.vara(O, [O[0] + L, O[1], O[2]], 'b', 0.07);
              c.vara(O, [O[0] + L * Math.cos(a), O[1] + L * Math.sin(a), O[2]], 'a', 0.07);
              c.bola(O, 'blanco', 0.14);
              if (c.a === 90) c.recto(O, 0, 0.55); else c.sector(O, 0.9, 0, c.a, 'd');
              const tipo = c.a === 0 ? 'cerrado' : c.a < 90 ? 'agudo' : c.a === 90 ? 'recto' : c.a < 180 ? 'obtuso' : 'media vuelta';
              c.tx(`${c.a}°`, [O[0] + 1.45 * Math.cos(a / 2), O[1] + 1.45 * Math.sin(a / 2) + 0.1, 0.2], 'num');
              c.tx(tipo, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 180, paso: 5, valor: 30, nombre: 'Abertura', rotulo: 'abertura', texto: v => `${v}°`, al: v => { c.a = v; } });
          },
          meta: { cumple: c => c.a === 180, bien: 'Media vuelta: 180°. La vuelta entera tiene el doble, 360°, y un cuarto de vuelta son 90°, el ángulo recto.', resuelve(c) { c.a = 180; c.pinta(); } },
        },
        // Dos ángulos vecinos sobre una recta.
        3: {
          invita: 'Un rayo sale de una recta y forma dos ángulos vecinos. Gira el rayo con la perilla y mira los dos números. Déjalo donde los dos ángulos midan lo mismo.',
          pon(T, c) {
            c.a = 60;
            c.dib = c => {
              const O = [0, 1.3, 0.02], a = c.a * D;
              c.vara([-4.3, O[1], O[2]], [4.3, O[1], O[2]], 'b', 0.07);
              c.vara(O, [O[0] + 3 * Math.cos(a), O[1] + 3 * Math.sin(a), O[2]], 'a', 0.07);
              c.bola(O, 'blanco', 0.14);
              if (c.a === 90) { c.recto(O, 0, 0.5); c.recto(O, 90, 0.5); } else { c.sector(O, 0.95, 0, c.a, 'd'); c.sector(O, 0.8, c.a, 180, 'c'); }
              c.tx(`${c.a}°`, [O[0] + 1.55 * Math.cos(a / 2), O[1] + 1.55 * Math.sin(a / 2), 0.2], 'num', 'd');
              const b = (c.a + 180) / 2 * D;
              c.tx(`${180 - c.a}°`, [O[0] + 1.45 * Math.cos(b), O[1] + 1.45 * Math.sin(b), 0.2], 'num', 'c');
              c.tx(`$${c.a}^\\circ + ${180 - c.a}^\\circ = 180^\\circ$`, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 10, a: 170, paso: 5, valor: 60, nombre: 'Rayo', rotulo: 'rayo', texto: v => `${v}°`, al: v => { c.a = v; } });
          },
          meta: { cumple: c => c.a === 90, bien: 'Los dos miden 90°. Los vecinos sobre una recta siempre completan 180°: si uno se abre, el otro se cierra lo mismo.', resuelve(c) { c.a = 90; c.pinta(); } },
        },
        // Un triángulo cuyos ángulos de la base se mueven; la punta se acomoda sola.
        5: {
          invita: 'Mueve las perillas para cambiar los ángulos de la base del triángulo y mira la suma de los tres. Busca la forma en la que la punta de arriba sea un ángulo recto.',
          pon(T, c) {
            c.al = 60; c.be = 50;
            c.dib = c => {
              const ta = Math.tan(c.al * D), tb = Math.tan(c.be * D), xC = 6 * tb / (ta + tb), h = xC * ta, s = Math.min(1.2, 3.2 / h), y0 = 0.85;
              const A = [-3 * s, y0, 0.02], B = [3 * s, y0, 0.02], C = [-3 * s + xC * s, y0 + h * s, 0.02], ga = 180 - c.al - c.be;
              c.losa([[A[0], A[1]], [B[0], B[1]], [C[0], C[1]]], 'a1', { opac: 0.3, z: -0.06 });
              c.poli([A, B, C], 'a', 0.06);
              c.sector(A, 0.6, 0, c.al, 'd'); c.sector(B, 0.6, 180 - c.be, 180, 'c');
              const aCA = Math.atan2(A[1] - C[1], A[0] - C[0]) / D, aCB = Math.atan2(B[1] - C[1], B[0] - C[0]) / D;
              if (ga === 90) c.recto(C, aCB, 0.4); else c.sector(C, 0.5, aCA, aCB, 'b');
              c.tx(`${c.al}°`, [A[0] + 1.05, A[1] + 0.3, 0.2], 'num', 'd');
              c.tx(`${c.be}°`, [B[0] - 1.05, B[1] + 0.3, 0.2], 'num', 'c');
              c.tx(`${ga}°`, [C[0], C[1] + 0.35, 0.2], 'num', 'b');
              c.tx(`$${c.al}^\\circ + ${c.be}^\\circ + ${ga}^\\circ = 180^\\circ$`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 20, a: 75, paso: 5, valor: 60, nombre: 'Ángulo en A', rotulo: 'ángulo en A', texto: v => `${v}°`, al: v => { c.al = v; } });
            c.mando({ en: R2, largo: 3.6, de: 20, a: 75, paso: 5, valor: 50, nombre: 'Ángulo en B', rotulo: 'ángulo en B', texto: v => `${v}°`, al: v => { c.be = v; } });
          },
          meta: { cumple: c => c.al + c.be === 90, bien: 'La punta mide 90° cuando los otros dos suman 90. Los tres ángulos de un triángulo siempre suman 180°: si uno crece, los otros se achican.', resuelve(c) { c.al = 50; c.be = 40; c.pinta(); } },
        },
        // Tres varillas: la base se estira; las de 5 y 4 intentan juntarse arriba.
        7: {
          invita: 'Iván tiene varillas de 5 y 4 sobre una base que se estira. Mueve la base, busca hasta dónde el triángulo todavía cierra y déjala en el entero más largo que sirve.',
          pon(T, c) {
            c.L = 6; c.vio = false;
            c.dib = c => {
              const u = 0.5, y0 = 1.0, L = c.L, P0 = [-L * u / 2, y0, 0.02], P1 = [L * u / 2, y0, 0.02];
              c.vara(P0, P1, 'b', 0.08);
              c.bola(P0, 'blanco', 0.12); c.bola(P1, 'blanco', 0.12);
              const x = (L * L + 25 - 16) / (2 * L), y2 = 25 - x * x;
              let estado;
              if (L > 1 && L < 9 && y2 > 1e-9) {
                const A = [P0[0] + x * u, y0 + Math.sqrt(y2) * u, 0.02];
                c.losa([[P0[0], P0[1]], [P1[0], P1[1]], [A[0], A[1]]], 'b1', { opac: 0.25, z: -0.06 });
                c.vara(P0, A, 'a', 0.08); c.vara(P1, A, 'c', 0.08); c.bola(A, 'ok', 0.13);
                c.tx('5', [(P0[0] + A[0]) / 2 - 0.3, (P0[1] + A[1]) / 2 + 0.2, 0.2], 'num', 'a');
                c.tx('4', [(P1[0] + A[0]) / 2 + 0.3, (P1[1] + A[1]) / 2 + 0.2, 0.2], 'num', 'c');
                estado = 'cierra';
              } else {   // no cierra: las dos varillas quedan acostadas y no se juntan (o se tocan en una línea)
                const d4 = L >= 9 ? -1 : 1;
                c.vara([P0[0], y0 + 0.25, 0.02], [P0[0] + 5 * u, y0 + 0.25, 0.02], 'a', 0.08);
                c.vara([P1[0], y0 + 0.5, 0.02], [P1[0] + d4 * 4 * u, y0 + 0.5, 0.02], 'c', 0.08);
                c.tx('5', [P0[0] + 2.5 * u, y0 + 0.62, 0.2], 'num', 'a');
                c.tx('4', [P1[0] + d4 * 2 * u, y0 + 0.88, 0.2], 'num', 'c');
                estado = L === 9 || L === 1 ? 'queda una línea, sin triángulo' : 'no se alcanzan';
              }
              c.tx(`base ${L}`, [0, y0 - 0.45, 0.2], 'num', 'b');
              c.tx(estado, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 11, paso: 1, valor: 6, nombre: 'Base', rotulo: 'base', texto: v => `${v}`, al: v => { c.L = v; if (v >= 9) c.vio = true; } });
          },
          meta: { cumple: c => c.vio && c.L === 8, bien: 'Con 8 todavía cierra, porque 5 + 4 = 9 pasa a 8. Con 9 las varillas quedan en línea y con más ya no se alcanzan.', resuelve(c) { c.vio = true; c.L = 8; c.pinta(); } },
        },
      },
      'icf-ma-forma-2': {
        // Un cuadrado de baldosas que crece por su lado.
        0: {
          invita: 'Este cuadrado está hecho de baldosas. Mueve la perilla para agrandar su lado y cuenta las baldosas. Déjalo cuando tenga exactamente 64.',
          pon(T, c) {
            c.n = 3;
            c.dib = c => {
              const u = 0.36, n = c.n, x0 = -n * u / 2, y0 = 0.75;
              for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c.baldosa(x0 + (i + 0.5) * u, y0 + (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              c.tx(`lado ${n}`, [0, y0 - 0.35, 0.2], 'num');
              c.tx(`$${n} \\cdot ${n} = ${n * n}$ baldosas`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 10, paso: 1, valor: 3, nombre: 'Lado', rotulo: 'lado', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => c.n === 8, bien: 'Lado 8: 8 · 8 = 64. Por eso 8² = 64, y la raíz cuadrada de 64 es 8: el lado del cuadrado.', resuelve(c) { c.n = 8; c.pinta(); } },
        },
        // Triángulo rectángulo con un cuadrado de baldosas sobre cada cateto y una lámina sobre la hipotenusa.
        5: {
          invita: 'Sobre cada cateto crece un cuadrado de baldosas, y sobre la hipotenusa, una lámina. Mueve los dos catetos y busca unos con los que la lámina grande tenga justo 25.',
          pon(T, c) {
            c.ca = 2; c.cb = 5;
            c.dib = c => {
              const a = c.ca, b = c.cb, u = Math.min(0.5, 9 / (a + 2 * b), 3.85 / (2 * a + b));
              const X = x => (x - a / 2) * u, Y = y => 0.6 + (y + a) * u, Q = (x, y) => [X(x), Y(y), 0.02];
              for (let i = 0; i < a; i++) for (let j = 0; j < a; j++) c.baldosa(X(i + 0.5), Y(-j - 0.5), u, (i + j) % 2 ? 'c' : 'c1');
              for (let i = 0; i < b; i++) for (let j = 0; j < b; j++) c.baldosa(X(-i - 0.5), Y(j + 0.5), u, (i + j) % 2 ? 'd' : 'd1');
              const hip = [[a, 0], [0, b], [b, a + b], [a + b, a]];
              c.losa(hip.map(p => [X(p[0]), Y(p[1])]), 'a', { opac: 0.5, z: -0.02 });
              c.poli([Q(0, 0), Q(a, 0), Q(0, b)], 'blanco', 0.04);
              c.recto(Q(0, 0), 0, Math.min(0.35, u * 0.8), 'blanco');
              const c2 = a * a + b * b, h = Math.sqrt(c2);
              c.tx(`${a * a}`, [X(a / 2), Y(-a / 2), 0.25], 'num', 'c');
              c.tx(`${b * b}`, [X(-b / 2), Y(b / 2), 0.25], 'num', 'd');
              c.tx(`${c2}`, [X((a + b) / 2), Y((a + b) / 2), 0.25], 'num', 'a');
              c.tx(`$${a}^2 + ${b}^2 = ${c2}$${Number.isInteger(h) ? ` · hipotenusa ${h}` : ''}`, [0, 4.62, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 1, a: 6, paso: 1, valor: 2, nombre: 'Cateto de abajo', rotulo: 'cateto de abajo', texto: v => `${v}`, al: v => { c.ca = v; } });
            c.mando({ en: R2, largo: 3.6, de: 1, a: 6, paso: 1, valor: 5, nombre: 'Cateto de pie', rotulo: 'cateto de pie', texto: v => `${v}`, al: v => { c.cb = v; } });
          },
          meta: { cumple: c => c.ca * c.ca + c.cb * c.cb === 25, bien: 'Catetos 3 y 4: 9 + 16 = 25 = 5². Los dos cuadrados pequeños llenan justo el de la hipotenusa, que mide 5.', resuelve(c) { c.ca = 3; c.cb = 4; c.pinta(); } },
        },
        // Un poste y un cable de largo fijo que baja hasta una estaca.
        7: {
          invita: 'El cable mide 17 m y su estaca está a 8 m del pie del poste. Sube la punta del poste hasta que el cable llegue justo a la estaca, ni flojo ni corto.',
          pon(T, c) {
            c.h = 6;
            const u = 0.22, y0 = 0.75, xP = -2.5, xE = xP + 8 * u;
            c.vara([-4.4, y0, 0.02], [1.6, y0, 0.02], 'gris', 0.04);   // suelo
            c.dib = c => {
              const top = [xP, y0 + c.h * u, 0.02], L = Math.sqrt(64 + c.h * c.h), justo = c.h === 15;
              c.pieza(T.cilindro({ r: 0.1, h: c.h * u, c: 'c', en: [xP, y0 + c.h * u / 2, 0.02] }));
              c.pieza(T.cono({ r: 0.12, h: 0.3, c: 'b', en: [xE, y0 + 0.1, 0.02], rot: [Math.PI, 0, 0] }));
              c.vara(top, [xE, y0, 0.02], justo ? 'ok' : 'd', 0.035);
              c.pieza(T.linea(arco([xE, y0, 0.0], 17 * u, 95, 150), { r: 0.02, c: 'gris', opac: 0.5 }));   // por donde alcanza el cable
              c.tx('8 m', [(xP + xE) / 2, y0 - 0.3, 0.2], 'num');
              c.tx(`h = ${c.h} m`, [xP - 0.75, y0 + c.h * u / 2, 0.2], 'num', 'c');
              c.tx(`el cable necesita $\\sqrt{8^2 + ${c.h}^2} ${Number.isInteger(L) ? '=' : '\\approx'} ${num(L.toFixed(1))}$ m`, [1.2, 4.5, 0.2], 'grande', justo ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punta = T.esfera({ r: 0.18, c: 'blanco', en: [xP, y0 + c.h * u, 0.1] });
            T.arrastra(punta, { eje: 'y', de: 1, a: 16, paso: 1, valor: 6, nombre: 'Alto del poste', texto: v => `${v} m`, mapa: v => y0 + v * u, al: v => { c.h = v; c.pinta(); } });
          },
          meta: { cumple: c => c.h === 15, bien: 'Poste de 15 m: 17² − 8² = 289 − 64 = 225, y la raíz es 15. Para hallar un cateto se resta.', resuelve(c) { c.h = 15; c.pinta(); } },
        },
      },
      'icf-ma-forma-3': {
        // Una foto con una casita: el ancho y el alto se estiran por separado.
        0: {
          invita: 'Esta foto mide 2 por 3, y a la izquierda queda la original. Amplíala hasta que el ancho mida 6: mueve el ancho y el alto sin que la casita se deforme.',
          pon(T, c) {
            c.W = 2; c.H = 3;
            const casa = (x0, y0, sx, sy, z, fan) => {   // la casita en coordenadas de la foto original (2 × 3)
              const M = p => [x0 + p[0] * sx, y0 + p[1] * sy];
              c.losa([[0, 0], [2, 0], [2, 3], [0, 3]].map(M), 'n1', { opac: fan ? 0.3 : 0.9, z: z - 0.06, grueso: 0.03 });
              c.losa([[0.4, 0.3], [1.6, 0.3], [1.6, 1.6], [0.4, 1.6]].map(M), 'b', { opac: fan ? 0.35 : 0.9, z });
              c.losa([[0.25, 1.6], [1.75, 1.6], [1, 2.45]].map(M), 'a', { opac: fan ? 0.35 : 0.9, z });
              const sol = []; for (let k = 0; k < 20; k++) sol.push([1.55 + 0.22 * Math.cos(k * 18 * D), 2.68 + 0.22 * Math.sin(k * 18 * D)]);
              c.losa(sol.map(M), 'd', { opac: fan ? 0.35 : 0.9, z });
              c.poli([[0, 0], [2, 0], [2, 3], [0, 3]].map(p => [...M(p), z + 0.06]), fan ? 'gris' : 'blanco', 0.025);
            };
            c.dib = c => {
              const u = 0.4, y0 = 0.7, x0 = 1 - c.W * u / 2, igual = Math.abs(c.W / 2 - c.H / 3) < 1e-9;
              casa(-4.6, y0, u, u, 0.02, true);
              casa(x0, y0, c.W / 2 * u, c.H / 3 * u, 0.02, false);
              c.tx('2 × 3', [-4.2, y0 - 0.3, 0.2], 'num');
              c.tx(`${num(c.W)} × ${num(c.H)}`, [1, y0 - 0.3, 0.2], 'num');
              c.tx(igual ? `misma forma: todo por ${num(c.W / 2)}` : 'se deforma', [0, 4.62, 0.2], 'grande', igual ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 1, a: 8, paso: 0.5, valor: 2, nombre: 'Ancho', rotulo: 'ancho', texto: v => `${v}`, al: v => { c.W = v; } });
            c.mando({ en: R2, largo: 3.6, de: 1, a: 10, paso: 0.5, valor: 3, nombre: 'Alto', rotulo: 'alto', texto: v => `${v}`, al: v => { c.H = v; } });
          },
          meta: { cumple: c => c.W === 6 && c.H === 9, bien: 'El ancho se triplicó, así que el alto también: 3 · 3 = 9. En figuras semejantes todo crece por el mismo número.', resuelve(c) { c.W = 6; c.H = 9; c.pinta(); } },
        },
        // Un palo y un poste con sus sombras bajo el mismo Sol.
        3: {
          invita: 'Un palo de 5 da una sombra de 2. El poste da una sombra de 6. Sube la punta del poste hasta que el rayo del Sol que la toca vaya igual de inclinado que el del palo.',
          pon(T, c) {
            c.h = 8;
            const u = 0.2, y0 = 0.7, xa = -3.8, xp = -0.5;
            c.dib = c => {
              c.vara([-4.6, y0, 0.02], [2.4, y0, 0.02], 'gris', 0.04);
              c.pieza(T.cilindro({ r: 0.06, h: 5 * u, c: 'c', en: [xa, y0 + 2.5 * u, 0.02] }));
              c.pieza(T.caja({ t: [2 * u, 0.04, 0.22], c: 'n3', en: [xa + u, y0 + 0.02, 0.02] }));
              c.vara([xa + 2 * u, y0, 0.02], [xa + 2 * u - 1.4, y0 + 3.5, 0.02], 'oro', 0.03);   // rayo del palo
              c.pieza(T.cilindro({ r: 0.09, h: c.h * u, c: 'c', en: [xp, y0 + c.h * u / 2, 0.02] }));
              c.pieza(T.caja({ t: [6 * u, 0.04, 0.26], c: 'n3', en: [xp + 3 * u, y0 + 0.02, 0.02] }));
              c.vara([xp + 6 * u, y0, -0.02], [xp + 6 * u - 1.5, y0 + 3.75, -0.02], 'oro', 0.025, { opac: 0.35 });   // por donde entra el Sol
              c.vara([xp, y0 + c.h * u, 0.02], [xp + 6 * u, y0, 0.02], c.h === 15 ? 'ok' : 'a', 0.035);
              c.tx('5', [xa - 0.3, y0 + 2.5 * u, 0.2], 'num'); c.tx('2', [xa + u, y0 - 0.3, 0.2], 'num');
              c.tx('6', [xp + 3 * u, y0 - 0.3, 0.2], 'num'); c.tx(`h = ${c.h}`, [xp - 0.65, y0 + c.h * u / 2, 0.2], 'num', 'c');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punta = T.esfera({ r: 0.17, c: 'blanco', en: [xp, y0 + c.h * u, 0.1] });
            T.arrastra(punta, { eje: 'y', de: 1, a: 20, paso: 1, valor: 8, nombre: 'Alto del poste', texto: v => `${v}`, mapa: v => y0 + v * u, al: v => { c.h = v; c.pinta(); } });
          },
          meta: { cumple: c => c.h === 15, bien: 'La sombra del poste es el triple, 6 = 2 · 3, así que su altura también: 5 · 3 = 15. Con el mismo Sol, los dos triángulos son semejantes.', resuelve(c) { c.h = 15; c.pinta(); } },
        },
        // Un cuadrado de baldosas y un cubo de cubitos que crecen con el mismo lado.
        7: {
          invita: 'Mueve la perilla para agrandar a la vez el lado del cuadrado y el del cubo. Llévalos al triple de su lado y cuenta cuántas baldosas y cuántos cubitos quedan.',
          pon(T, c) {
            c.k = 1;
            c.dib = c => {
              const u = 0.45, k = c.k;
              for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) c.baldosa(-4.3 + (i + 0.5) * u, 0.8 + (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) for (let l = 0; l < k; l++)
                c.pieza(T.caja({ t: [u * 0.92, u * 0.92, u * 0.92], c: (i + j + l) % 2 ? 'c' : 'c1', en: [1.4 + (i + 0.5) * u, 0.2 + (l + 0.5) * u, 0.1 + (j + 0.5) * u], redondo: 0.15 }));
              c.tx(`área: $${k}^2 = ${k * k}$`, [-3.4, 3.0, 0.2], 'num', 'b');
              c.tx(`volumen: $${k}^3 = ${k * k * k}$`, [2.3, 2.6, 1.2], 'num', 'c');
              c.tx(`lado × ${k}`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara([0.6, 4.4, 10], [0, 1.9, 0.5], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 4, paso: 1, valor: 1, nombre: 'Lado', rotulo: 'lado', texto: v => `× ${v}`, al: v => { c.k = v; } });
          },
          meta: { cumple: c => c.k === 3, bien: 'Con el lado por 3, el cuadrado tiene 9 baldosas y el cubo 27 cubitos: el área crece por k² y el volumen por k³.', resuelve(c) { c.k = 3; c.pinta(); } },
        },
      },
      'icf-ma-forma-4': {
        // Una rampa que se estira sin cambiar su inclinación.
        0: {
          invita: 'Esta rampa sube 1 por cada 4 que avanza. Estírala con la perilla, sin cambiar su inclinación, hasta que avance 16, y mira qué pasa con la división sube entre avanza.',
          pon(T, c) {
            c.d = 4;
            c.dib = c => {
              const u = 0.32, x0 = -2.6, y0 = 0.7, d = c.d, s = d / 4;
              c.losa([[x0, y0], [x0 + d * u, y0], [x0 + d * u, y0 + s * u]], 'c', { opac: 0.85, z: -0.25, grueso: 0.55 });
              c.vara([x0, y0, 0.33], [x0 + d * u, y0 + s * u, 0.33], 'blanco', 0.03);
              c.tx(`avanza ${d}`, [x0 + d * u / 2, y0 - 0.3, 0.4], 'num');
              c.tx(`sube ${s}`, [x0 + d * u + 0.55, y0 + s * u / 2, 0.4], 'num', 'c');
              c.tx(`$${s} \\div ${d} = 0.25$`, [0, 4.4, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 4, a: 20, paso: 4, valor: 4, nombre: 'Avance', rotulo: 'avance', texto: v => `${v}`, al: v => { c.d = v; } });
          },
          meta: { cumple: c => c.d === 16, bien: 'Avanza 16 y sube 4: 4 ÷ 16 = 0.25, igual que 1 ÷ 4. La división no depende del tamaño de la rampa, solo de su inclinación.', resuelve(c) { c.d = 16; c.pinta(); } },
        },
        // El faro: un triángulo rectángulo visto desde el ángulo θ; sus lados se tocan.
        3: {
          invita: 'Desde el ángulo θ se mira la punta del faro. Toca el lado del triángulo que queda enfrente de θ, el que no lo toca.',
          pon(T, c) {
            c.dib = null; c.tocado = null; c.limpia();
            const u = 0.28, y0 = 0.7, V = [-2.4, y0, 0.3], R = [-2.4 + 12 * u, y0, 0.3], Tp = [R[0], y0 + 9 * u, 0.3];
            const torre = T.grupo();
            T.cilindro({ r: 0.2, r2: 0.28, h: 9 * u, c: 'blanco', en: [R[0], y0 + 4.5 * u, 0.3], dentro: torre });
            T.cilindro({ r: 0.29, h: 0.12, c: 'a', en: [R[0], y0 + 6 * u, 0.3], dentro: torre });
            T.cilindro({ r: 0.29, h: 0.12, c: 'a', en: [R[0], y0 + 3 * u, 0.3], dentro: torre });
            T.esfera({ r: 0.2, c: 'oro', brillo: true, en: [Tp[0], Tp[1] + 0.12, 0.3], dentro: torre });
            T.cono({ r: 0.3, h: 0.35, c: 'a', en: [Tp[0], Tp[1] + 0.45, 0.3], dentro: torre });
            const ady = T.linea([V, R], { r: 0.11, c: 'b' }), hip = T.linea([V, Tp], { r: 0.11, c: 'c' });
            T.linea(arco(V, 0.75, 0, Math.atan2(9, 12) / D), { r: 0.03, c: 'd' });
            T.etiqueta('θ', { en: [V[0] + 1.05, V[1] + 0.25, 0.4], cls: 'num', c: 'd' });
            T.etiqueta('12', { en: [(V[0] + R[0]) / 2, y0 - 0.32, 0.4], cls: 'num' });
            T.etiqueta('15', { en: [(V[0] + Tp[0]) / 2 - 0.3, (V[1] + Tp[1]) / 2 + 0.3, 0.4], cls: 'num' });
            T.etiqueta('9', { en: [R[0] + 0.6, (R[1] + Tp[1]) / 2, 0.4], cls: 'num' });
            T.toca(torre, () => { c.tocado = 'op'; T.color(torre, 'ok'); T.dice('Ese es: el cateto opuesto, 9, queda enfrente de θ.'); });
            T.toca(ady, () => { T.dice('Ese lado toca al ángulo θ: es el cateto adyacente, 12.'); });
            T.toca(hip, () => { T.dice('Esa es la hipotenusa, 15: está frente al ángulo recto.'); });
            T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.tocado === 'op', bien: 'Es el faro mismo: el opuesto, 9. El que toca a θ es el adyacente, 12, y la hipotenusa, 15, va frente al ángulo recto.', resuelve(c) { c.tocado = 'op'; } },
        },
        // Medir un cerro sin subirlo: una mira que se inclina desde 60 m.
        7: {
          invita: 'Estás a 60 m del pie de un cerro. Sube la mira con la perilla hasta que apunte justo a la cima, y lee cuánto mide el cerro con la tangente.',
          pon(T, c) {
            c.t = 20;
            const u = 0.09, O = [-4, 0.22, 1], xC = O[0] + 60 * u, H = 42 * u;
            c.dib = c => {
              const tg = +Math.tan(c.t * D).toFixed(2), L = Math.min(6.4, 4.3 / Math.tan(c.t * D)), da = c.t === 35;
              c.pieza(T.cono({ r: 1.2, h: H, c: 'c', en: [xC, 0.2 + H / 2, 1] }));
              c.pieza(T.cilindro({ r: 0.12, h: 0.25, c: 'gris', en: [O[0], 0.32, 1] }));
              c.vara(O, [xC, O[1], 1.02], 'gris', 0.03);
              c.vara(O, [O[0] + L * Math.cos(c.t * D), O[1] + L * Math.sin(c.t * D), 1], da ? 'ok' : 'b', 0.035);
              c.tx(`${c.t}°`, [O[0] + 1.1, O[1] + 0.35, 1.2], 'num');
              c.tx('60 m', [(O[0] + xC) / 2, 0.0, 1.5], 'num');
              c.tx(`$\\tan ${c.t}^\\circ \\approx ${tg}$  ·  $h = 60 \\cdot ${tg} \\approx ${num((60 * tg).toFixed(1))}$`, [0, 4.6, 0.2], 'grande', da ? 'ok' : undefined);
            };
            c.pinta(); T.camara([0.4, 3.4, 9.5], [-1, 1.9, 0.8], 700);
            c.mando({ en: [-0.2, 0.32, 2.1], largo: 3.6, de: 5, a: 60, paso: 5, valor: 20, nombre: 'Inclinación de la mira', rotulo: 'mira', texto: v => `${v}°`, al: v => { c.t = v; } });
          },
          meta: { cumple: c => c.t === 35, bien: 'A 35° la tangente es 0.7: la altura es 60 · 0.7 = 42 m. Altura sobre distancia es la tangente, y así se mide sin subir.', resuelve(c) { c.t = 35; c.pinta(); } },
        },
      },
    },
  };
}
;
//#archivo js/tres-icf-ma-frecuencias.js
// Maqueta 3D del mundo de frecuencias y gráficas (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre
// la mesa, y cada acto muestra uno: una urna de vidrio con papeletas que se sacan y se apilan (frecuencias), barras con eje
// (acumulada, eje que engaña, cantidades frente a porcentajes), una recta con datos y tramos (intervalos e histograma), una
// gráfica de líneas con un marcador que recorre los días y una torta de 40 tajadas.
TRES.escenas['icf-ma-frecuencias'] = {
  titulo: 'Frecuencias y gráficas en 3D: arrastra para girar, toca la urna y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null, lee: null, vista: '' };
    const COL = ['a', 'b', 'c', 'd', 'a1'];
    const ALTO = 3.4;

    // --- urna con 12 papeletas de tres candidatos (A, B, C) ---
    const urnaG = c.urnaG = T.grupo();
    T.caja({ t: [10, 0.2, 4.4], c: 'n', en: [0, -0.1, 0], dentro: urnaG, redondo: 0.06 });
    const urna = T.cilindro({ r: 1, h: 2.2, c: 'b1', en: [-3.3, 1.1, 0], dentro: urnaG, opac: 0.25 });
    T.toro({ r: 1, grosor: 0.05, c: 'b', en: [-3.3, 2.2, 0], rot: [Math.PI / 2, 0, 0], dentro: urnaG });
    T.etiqueta('urna', { obj: urna, off: [0, 1.5, 0], cls: 'eje' });
    const SALE = ['A', 'B', 'A', 'C', 'A', 'A', 'B', 'C', 'A', 'B', 'C', 'A'];   // 6 de A, 3 de B, 3 de C
    const FILA = { A: -1.3, B: 0, C: 1.3 }, TONO = { A: 'a', B: 'c', C: 'd' };
    c.papel = SALE.map((q, k) => T.caja({ t: [0.5, 0.06, 0.34], c: TONO[q], dentro: urnaG, redondo: 0.3 }));
    // una placa por candidato, al comienzo de su fila (la etiqueta se esconde con el montaje)
    ['A', 'B', 'C'].forEach(q => { const pl = T.caja({ t: [0.3, 0.04, 0.4], c: TONO[q], en: [-1.6, 0.02, FILA[q]], dentro: urnaG }); T.etiqueta(q, { obj: pl, off: [0, 0.3, 0], cls: 'eje' }); });
    c.enUrna = k => [-3.3 + ((k * 37) % 7 - 3) * 0.18, 0.25 + k * 0.12, ((k * 53) % 5 - 2) * 0.22];
    c.sacadas = 0; c.cuenta = { A: 0, B: 0, C: 0 };
    T.toca(urna, () => {
      if (c.sacadas >= 12) { T.dice('La urna ya está vacía.'); return; }
      const k = c.sacadas++, q = SALE[k];
      T.anima(c.papel[k], { en: [-0.9 + c.cuenta[q] * 0.62, 0.05, FILA[q]] }, 650);
      c.cuenta[q]++;
      c.pinta();
    });

    // --- barras con eje y rayas (hasta 5) ---
    const graf = c.graf = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: graf, redondo: 0.06 });
    T.caja({ t: [0.08, ALTO + 0.4, 0.08], c: 'gris', en: [-4.4, (ALTO + 0.4) / 2, -0.7], dentro: graf });
    c.rayas = []; c.rayaEtq = [];
    for (let j = 0; j < 8; j++) {
      c.rayas.push(T.caja({ t: [8.8, 0.025, 0.025], c: 'gris', en: [0, 0, -0.7], dentro: graf, sombra: false }));
      c.rayaEtq.push(T.etiqueta('', { en: [-4.85, 0, -0.7], cls: 'num' }));
    }
    c.pisoEtq = T.etiqueta('', { en: [-4.85, 0.05, -0.7], cls: 'num' });
    c.barras = []; c.nomEtq = [];
    for (let k = 0; k < 5; k++) {
      const b = T.caja({ t: [1, 1, 0.9], c: COL[k], dentro: graf, redondo: 0.04 });
      c.barras.push(b);
      c.nomEtq.push(T.etiqueta('', { obj: b, off: [0, -0.3, 0.6], cls: 'eje' }));
      T.toca(b, () => c.alTocar && c.alTocar(k));
    }
    c.g = { vals: [], nombres: [], colores: [], n: 0, piso: 0, max: 10, paso: 1, numeros: true };
    c.alto = v => Math.max(0, (v - c.g.piso) / (c.g.max - c.g.piso)) * ALTO;
    c.xBarra = k => (k - (c.g.n - 1) / 2) * 1.8;
    function pintaG() {
      const g = c.g;
      c.barras.forEach((b, k) => {
        const ver = k < g.n; T.ver(b, ver); c.nomEtq[k].ver(ver && !!g.nombres[k]);
        if (!ver) return;
        const h = Math.max(0.001, c.alto(g.vals[k]));
        b.position.x = c.xBarra(k); b.scale.y = h; b.position.y = h / 2;
        c.nomEtq[k].off[1] = -h / 2 - 0.3;
        c.nomEtq[k].texto(g.nombres[k] || '');
        T.color(b, g.colores[k] || COL[k]);
      });
      const r = Math.floor(g.piso / g.paso) * g.paso + g.paso;
      c.rayas.forEach((ry, j) => {
        const v = r + j * g.paso, ver = v <= g.max + 1e-9;
        T.ver(ry, ver); c.rayaEtq[j].ver(ver && g.numeros && c.vista === 'graf');
        if (!ver) return;
        const y = c.alto(v); ry.position.y = y;
        c.rayaEtq[j].en && c.rayaEtq[j].en.set && c.rayaEtq[j].en.set(-4.85, y, -0.7);
        c.rayaEtq[j].texto(String(v));
      });
      c.pisoEtq.texto(`piso ${g.piso}`); c.pisoEtq.ver(g.piso !== 0 && c.vista === 'graf');
    }

    // --- recta numérica con datos, tramos y barras de histograma ---
    const recta = c.recta = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: recta, redondo: 0.06 });
    T.caja({ t: [9.2, 0.06, 0.06], c: 'gris', en: [0, 0.12, 0.6], dentro: recta, sombra: false });
    c.r = { lo: 0, hi: 30 };
    c.X = v => -4.5 + 9 * (v - c.r.lo) / (c.r.hi - c.r.lo);
    c.marcas = []; c.marcaEtq = [];
    for (let j = 0; j < 7; j++) {
      c.marcas.push(T.caja({ t: [0.04, 0.24, 0.04], c: 'gris', en: [0, 0.16, 0.6], dentro: recta, sombra: false }));
      c.marcaEtq.push(T.etiqueta('', { en: [0, -0.15, 1], cls: 'num' }));
    }
    c.puntos = [];
    for (let k = 0; k < 12; k++) c.puntos.push(T.esfera({ r: 0.15, c: 'b', en: [0, 0.27, 0.6], dentro: recta }));
    c.bins = []; c.binEtq = [];
    for (let k = 0; k < 6; k++) {
      const b = T.caja({ t: [1, 1, 0.8], c: 'a', en: [0, 0.5, -0.4], dentro: recta, opac: 0.85, redondo: 0.03 });
      c.bins.push(b); c.binEtq.push(T.etiqueta('', { obj: b, off: [0, 0.3, 0], cls: 'num' }));
    }
    c.tramo = T.caja({ t: [1, 0.08, 1.2], c: 'c', en: [0, 0.1, 0.6], dentro: recta, opac: 0.45, sombra: false });
    c.corchete = T.caja({ t: [0.1, 0.7, 0.1], c: 'c', en: [0, 0.4, 0.6], dentro: recta });
    c.parent = T.toro({ r: 0.2, grosor: 0.05, c: 'c', en: [0, 0.35, 0.6], dentro: recta });
    c.h = { datos: [], ancho: 5, inicio: 5, tramo: null };
    function pintaR() {
      const h = c.h, enR = c.vista === 'recta';
      // marcas de la recta: cada `cada` unidades entre lo y hi (máx. 7); los números solo si `numeros`
      c.marcas.forEach((m, j) => {
        const v = c.r.lo + j * h.cada, ver = v <= c.r.hi && h.marcas;
        T.ver(m, ver); c.marcaEtq[j].ver(ver && enR && h.numeros);
        if (!ver) return;
        m.position.x = c.X(v);
        c.marcaEtq[j].en && c.marcaEtq[j].en.set && c.marcaEtq[j].en.set(c.X(v), -0.15, 1);
        c.marcaEtq[j].texto(String(v));
      });
      c.puntos.forEach((p, k) => {
        const ver = k < h.datos.length; T.ver(p, ver); if (!ver) return;
        const igualesAntes = h.datos.slice(0, k).filter(v => v === h.datos[k]).length;
        p.position.x = c.X(h.datos[k]); p.position.y = 0.27 + igualesAntes * 0.3;
      });
      // histograma: tramos [inicio + k·ancho, inicio + (k+1)·ancho)
      c.cuentas = [];
      c.bins.forEach((b, k) => {
        const a = h.inicio + k * h.ancho, z = a + h.ancho;
        const ver = h.hist && a < Math.max(...h.datos, -Infinity) + 1e-9;
        T.ver(b, !!ver); c.binEtq[k].ver(!!ver);
        if (!ver) return;
        const n = h.datos.filter(v => v >= a && v < z).length; c.cuentas.push(n);
        const alto = Math.max(0.001, n * 0.42);
        b.scale.x = c.X(z) - c.X(a) - 0.04; b.scale.y = alto;
        b.position.x = (c.X(a) + c.X(z)) / 2; b.position.y = alto / 2;
        c.binEtq[k].off[1] = alto / 2 + 0.3; c.binEtq[k].texto(String(n));
        T.color(b, k % 2 ? 'a' : 'b');
      });
      const t = h.tramo;
      [c.tramo, c.corchete, c.parent].forEach(o => T.ver(o, !!t));
      if (t) {
        c.tramo.scale.x = c.X(t[1]) - c.X(t[0]); c.tramo.position.x = (c.X(t[0]) + c.X(t[1])) / 2;
        c.corchete.position.x = c.X(t[0]); c.parent.position.x = c.X(t[1]);
      }
    }

    // --- gráfica de líneas: seis días ---
    const serie = c.serie = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: serie, redondo: 0.06 });
    const DIAS = [30, 25, 32, 40, 28, 35];
    const SX = d => -4 + (d - 1) * 1.6, SY = v => 0.3 + (v - 20) / 25 * 3;
    c.diasP = DIAS.map((v, k) => T.esfera({ r: 0.17, c: 'b', en: [SX(k + 1), SY(v), 0], dentro: serie }));
    c.tramos = DIAS.slice(1).map((v, k) => T.linea([[SX(k + 1), SY(DIAS[k]), 0], [SX(k + 2), SY(v), 0]], { r: 0.05, c: 'gris', dentro: serie }));
    DIAS.forEach((v, k) => T.etiqueta(`día ${k + 1}`, { obj: c.diasP[k], off: [0, -SY(v) - 0.25, 0.8], cls: 'num' }));
    c.poste = T.caja({ t: [0.05, 3.6, 0.05], c: 'd', en: [SX(1), 1.8, 0.05], dentro: serie, opac: 0.6, sombra: false });
    c.dia = 1;
    function pintaS() {
      c.poste.position.x = SX(c.dia);
      c.tramos.forEach((t, k) => {
        const sube = DIAS[k + 1] > DIAS[k], recorrido = k + 2 <= c.dia;
        T.color(t, !recorrido ? 'gris' : sube ? 'c' : 'a3');
      });
      c.diasP.forEach((p, k) => T.color(p, k + 1 === c.dia ? 'd' : 'b'));
    }
    c.DIAS = DIAS; c.SX = SX;

    // --- torta de 40 tajadas: aseo, mercado y bus ---
    const torta = c.torta = T.grupo({ en: [0, 0, -0.3] });
    T.cilindro({ r: 2, h: 0.14, c: 'n', en: [0, 0.07, 0], dentro: torta });
    c.tajadas = [];
    for (let k = 0; k < 40; k++) {
      const th = (k + 0.5) * Math.PI / 20;
      c.tajadas.push(T.caja({ t: [1.5, 0.18, 0.24], c: 'gris', en: [Math.cos(th) * 1.08, 0.25, -Math.sin(th) * 1.08], rot: [0, th, 0], dentro: torta, redondo: 0.2 }));
    }
    c.mercado = 0;
    function pintaP() {
      c.tajadas.forEach((q, k) => {
        const tono = k < 10 ? 'a' : k >= 30 ? 'd' : k < 10 + c.mercado ? 'c' : 'gris';
        T.color(q, tono); q.position.y = tono === 'gris' ? 0.2 : 0.3;
      });
    }

    c.pinta = () => {
      pintaG(); pintaR(); pintaS(); pintaP();
      c.papel.forEach((p, k) => { if (k >= c.sacadas) p.position.set(...c.enUrna(k)); });
      if (c.lect && c.lee) c.lect.texto(c.lee());
    };
    c.muestra = cual => {
      c.vista = cual; c.alTocar = null; c.lect = null; c.lee = null;
      T.ver(urnaG, cual === 'urna'); T.ver(graf, cual === 'graf'); T.ver(recta, cual === 'recta'); T.ver(serie, cual === 'serie'); T.ver(torta, cual === 'torta');
      if (cual !== 'graf') c.g.n = 0;
    };
    c.barrasDe = (vals, nombres, op = {}) => {
      c.muestra('graf');
      Object.assign(c.g, { vals: vals.slice(), nombres, colores: [], n: vals.length, piso: 0, max: 10, paso: 1, numeros: true }, op);
      c.pinta();
    };
    c.rectaDe = (lo, hi, op = {}) => {
      c.muestra('recta'); c.r = { lo, hi };
      Object.assign(c.h, { datos: [], ancho: 5, inicio: lo, tramo: null, hist: false, marcas: true, cada: 10, numeros: true }, op);
      c.pinta();
    };
    c.lectura = (T2, fn, en = [0, 4.3, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    c.riel = (T2, grupo, z, op) => {
      T2.caja({ t: [7, 0.08, 0.16], c: 'gris', en: [0, 0.05, z], dentro: grupo, sombra: false });
      const bot = T2.esfera({ r: 0.24, c: 'blanco', en: [-3.5, 0.2, z], dentro: grupo });
      return T2.arrastra(bot, { eje: 'x', mapa: v => -3.5 + 7 * (v - op.de) / (op.a - op.de), ...op });
    };
    c.muestra('urna');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-frecuencias-1': {
      1: {
        invita: 'Esta urna de vidrio tiene 12 papeletas de tres candidatos. Haz de jurado: toca la urna para sacarlas una por una y mira cómo crece cada fila.',
        pon(T, c) {
          c.muestra('urna'); c.sacadas = 0; c.cuenta = { A: 0, B: 0, C: 0 }; c.pinta();
          T.camara([0, 7, 8], [0, 0.6, 0], 700);
          c.lectura(T, () => `A ${c.cuenta.A} · B ${c.cuenta.B} · C ${c.cuenta.C}` + (c.sacadas === 12 ? ' · A: $\\tfrac{6}{12} = 0.5$' : ''), [0.8, 2.8, 0]);
        },
        meta: { cumple: c => c.sacadas === 12, bien: 'Las frecuencias absolutas son 6, 3 y 3, y suman las 12. A tiene 6 de 12: la mitad, su frecuencia relativa es 0.5.', resuelve(c) { c.sacadas = 12; c.cuenta = { A: 6, B: 3, C: 3 }; c.pinta(); } },
      },
      9: {
        invita: 'Estas barras ya cuentan las loncheras: banano 8, uva 3 y guayaba 6. Toca cada barra y compara: ¿cuántas loncheras hay en total?',
        pon(T, c) {
          c.barrasDe([8, 3, 6], ['banano', 'uva', 'guayaba'], { max: 10, paso: 2 });
          c.tocadas = new Set();
          c.alTocar = k => { c.tocadas.add(k); T.dice(`${c.g.nombres[k]}: ${c.g.vals[k]} loncheras`); c.pinta(); };
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => c.tocadas.size === 3 ? 'total: $8 + 3 + 6 = 17$' : `tocadas ${c.tocadas.size} de 3`);
        },
        meta: { cumple: c => c.tocadas.size === 3, bien: 'Cada altura es una frecuencia absoluta. Juntas suman 17: todas las loncheras, ni una más ni una menos.', resuelve(c) { c.tocadas = new Set([0, 1, 2]); c.pinta(); } },
      },
      21: {
        invita: 'Las barras cuentan partidos con 0, 1, 2 y 3 goles. Mueve el botón de adelante y mira cómo la barra lima va sumando. Llévalo hasta 2 goles.',
        pon(T, c) {
          c.hasta = 0;
          const pon = () => {
            const f = [2, 4, 3, 1], ac = f.slice(0, c.hasta + 1).reduce((s, v) => s + v, 0);
            c.g.vals = [...f, ac]; c.g.colores = f.map((v, k) => (k <= c.hasta ? 'c' : 'gris')).concat('d');
            c.pinta();
          };
          c.barrasDe([2, 4, 3, 1, 2], ['0', '1', '2', '3', 'hasta'], { max: 10, paso: 2, numeros: false });
          pon();
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `hasta ${c.hasta} goles: ${c.g.vals[4]} partidos`);
          c.riel(T, c.graf, 1.2, { de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hasta cuántos goles', texto: v => `${v}`, al: v => { c.hasta = v; pon(); } });
          c.ponAc = pon;
        },
        meta: { cumple: c => c.hasta === 2, bien: 'Hasta 2 goles: 2 + 4 + 3 = 9 partidos. La acumulada suma hacia adelante, y en el último llega al total, 10.', resuelve(c) { c.hasta = 2; c.ponAc(); } },
      },
    },
    'icf-ma-frecuencias-2': {
      5: {
        invita: 'La franja turquesa es el tramo [60, 70). Arrastra la ficha por la recta y busca el número más pequeño que entra al tramo, y mira qué le pasa al 70.',
        pon(T, c) {
          c.rectaDe(50, 80, { tramo: [60, 70] });
          c.ficha = 55;
          T.camara([0, 5.5, 7.5], [0, 0.4, 0.4], 700);
          c.lectura(T, () => `${c.ficha}: ${c.ficha >= 60 && c.ficha < 70 ? 'entra en [60, 70)' : c.ficha >= 70 ? 'pasa a [70, 80)' : 'queda por fuera'}`, [0, 2.4, 0]);
          const f = T.esfera({ r: 0.26, c: 'blanco', en: [c.X(55), 0.35, 0.6], dentro: c.recta });
          T.arrastra(f, { eje: 'x', de: 50, a: 80, paso: 1, valor: 55, nombre: 'Número', texto: v => `${v}`, mapa: v => c.X(v), al: v => { c.ficha = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ficha === 60, bien: 'El 60 está junto al corchete y entra; el 59 no. El 70, junto al paréntesis, ya pertenece al tramo siguiente.', resuelve(c) { c.ficha = 60; c.pinta(); } },
      },
      11: {
        invita: 'Cada esfera es la edad de una de 12 personas. Mueve el mando del ancho de los tramos y mira cómo se rehacen las barras con los mismos datos.',
        pon(T, c) {
          c.rectaDe(5, 35, { datos: [7, 8, 11, 13, 15, 16, 17, 18, 19, 21, 24, 27], hist: true, ancho: 5, inicio: 5, cada: 5, numeros: false });
          T.camara([0, 5.5, 8.5], [0, 1, 0], 700);
          c.lectura(T, () => `ancho ${c.h.ancho}: ${c.cuentas.length} barras, la más alta junta ${Math.max(...c.cuentas)}`, [0, 4, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.2, 0.2, 1.3], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 5, a: 10, paso: 5, valor: 5, nombre: 'Ancho del tramo', texto: v => `${v} años`, mapa: v => 3.2 + (v - 5) * 0.2, al: v => { c.h.ancho = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h.ancho === 10, bien: 'Con ancho 10 quedan tres barras y la del centro junta 7. Son las mismas 12 personas: solo cambió cómo se agruparon.', resuelve(c) { c.h.ancho = 10; c.pinta(); } },
      },
      21: {
        invita: 'La línea muestra seis días. Arrastra el marcador lima día por día y detente en el último día de la subida más larga sin parar.',
        pon(T, c) {
          c.muestra('serie'); c.dia = 1; c.pinta();
          T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          c.lectura(T, () => `día ${c.dia}: ${c.DIAS[c.dia - 1]}` + (c.dia > 1 ? (c.DIAS[c.dia - 1] > c.DIAS[c.dia - 2] ? ' · sube' : ' · baja') : ''), [0, 4.2, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [c.SX(1), 0.2, 0.9], dentro: c.serie });
          T.arrastra(asa, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Día', texto: v => `día ${v}`, mapa: v => c.SX(v), al: v => { c.dia = v; c.pinta(); } });
        },
        meta: { cumple: c => c.dia === 4, bien: 'Del día 2 al 4 la línea sube dos tramos seguidos; del 4 al 5 cae. Esa es la racha más larga de subida.', resuelve(c) { c.dia = 4; c.pinta(); } },
      },
    },
    'icf-ma-frecuencias-3': {
      1: {
        invita: 'Norte vendió 210 y Sur 150, y el dibujo hace creer que Norte triplica a Sur. Baja el piso del eje con el mando y mira qué pasa con las alturas.',
        pon(T, c) {
          c.barrasDe([210, 150], ['Norte · 210', 'Sur · 150'], { max: 240, paso: 60, piso: 120 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `en el dibujo Norte parece ${+((210 - c.g.piso) / (150 - c.g.piso)).toFixed(2)} veces Sur`);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [-4.4, 0.1, -0.2], dentro: c.graf });
          T.arrastra(asa, { eje: 'y', de: 0, a: 120, paso: 30, valor: 120, nombre: 'Piso del eje', texto: v => `${v}`, mapa: v => 0.1 + v / 120 * 1.2, al: v => { c.g.piso = v; c.pinta(); } });
        },
        meta: { cumple: c => c.g.piso === 0, bien: 'Desde 0 cada barra mide su dato completo: 210 frente a 150 es 1.4 veces, no 3. Cortar el eje exagera.', resuelve(c) { c.g.piso = 0; c.pinta(); } },
      },
      9: {
        invita: 'En el curso 1 traen botella 28 de 80, y en el curso 2, 18 de 25. Toca una barra para cambiar de cantidades a porcentajes y compara otra vez.',
        pon(T, c) {
          c.pct = false;
          const pon = () => { c.g.vals = c.pct ? [35, 72] : [28, 18]; c.pinta(); };
          c.barrasDe([28, 18], ['curso 1 · de 80', 'curso 2 · de 25'], { max: 100, paso: 20 });
          c.alTocar = () => { c.pct = !c.pct; pon(); T.dice(c.pct ? 'En porcentaje: cada barra es la parte de su curso.' : 'En cantidades: cuántos, sin mirar el tamaño del curso.'); };
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => (c.pct ? '$28 \\div 80 = 35\\,\\%$ · $18 \\div 25 = 72\\,\\%$' : 'cantidades: 28 y 18'));
          c.ponPct = pon;
        },
        meta: { cumple: c => c.pct, bien: 'El curso 1 tiene más botellas, pero el curso 2 tiene una parte mayor: 72 % contra 35 %. Con grupos distintos se compara en porcentaje.', resuelve(c) { c.pct = true; c.ponPct(); } },
      },
      21: {
        invita: 'Cada tajada vale mil pesos de un gasto de 40 mil. Aseo y bus ya tienen las suyas. Desliza el botón para abrir el mercado hasta completar la torta.',
        pon(T, c) {
          c.muestra('torta'); c.mercado = 0; c.pinta();
          T.camara([0, 7.5, 6.5], [0, 0, -0.3], 700);
          c.lectura(T, () => `mercado: ${c.mercado} mil = ${c.mercado * 9}°`, [0, 2, -0.3]);
          c.riel(T, c.torta, 2.9, { de: 0, a: 20, paso: 1, valor: 0, nombre: 'Mercado', texto: v => `${v} mil`, al: v => { c.mercado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.mercado === 20, bien: 'Mercado son 20 de 40 mil, la mitad: media vuelta, 180°. Con aseo y bus: 90 + 180 + 90 = 360°.', resuelve(c) { c.mercado = 20; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-lineal.js
// Maqueta 3D del mundo «Funciones Lineales» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes, uno
// a la vista por acto: un tablero de pie con ejes, rectas que se arman con mandos, un punto que se lleva y un tanque que se
// llena al lado; la calle del taxi de Don Elkin con su taxímetro; y columnas de cobro (una o dos por cada unidad), como una
// tabla hecha de bloques. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-lineal'] = {
  titulo: 'Rectas, taxi y columnas en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 3, 11], mira: [0, 2, 0] },
  orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.45, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 4) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const mil = v => (Math.abs(v) >= 1000 ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(+v.toFixed(2)));
    c.mil = mil;

    // --- tablero: ejes con escala cambiante (xmax, ymax), rectas, un punto con sus guías, un corte vertical y un tanque ---
    const tab = nuevo('tab');
    mesa(tab, 10.4, 3);
    T.caja({ t: [9, 4.6, 0.08], c: 'n', en: [0, 2.3, -0.25], dentro: tab, opac: 0.35, sombra: false });
    c.esc = { xmax: 8, ymax: 20 };
    const sx = x => -3.6 + 7.6 * x / c.esc.xmax, sy = y => 0.08 + 3.9 * y / c.esc.ymax;
    c.sx = sx; c.sy = sy;
    T.flecha([-3.6, 0.08, 0], [4.4, 0.08, 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: tab });
    T.flecha([-3.6, 0.08, 0], [-3.6, 4.4, 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: tab });
    c.ex = T.etiqueta('', { obj: ancla(tab, [4.4, -0.35, 0]), cls: 'eje' });
    c.ey = T.etiqueta('', { obj: ancla(tab, [-3.6, 4.75, 0]), cls: 'eje' });
    c.nx = [0.5, 1].map(k => T.etiqueta('', { obj: ancla(tab, [-3.6 + 7.6 * k, -0.3, 0]), cls: 'num' }));
    c.ny = [0.5, 1].map(k => T.etiqueta('', { obj: ancla(tab, [-4.15, 0.08 + 3.9 * k, 0]), cls: 'num' }));
    [0.5, 1].forEach(k => { T.caja({ t: [0.03, 0.2, 0.03], c: 'gris', en: [-3.6 + 7.6 * k, 0.08, 0], dentro: tab, sombra: false }); T.caja({ t: [0.2, 0.03, 0.03], c: 'gris', en: [-3.6, 0.08 + 3.9 * k, 0], dentro: tab, sombra: false }); });
    c.rectas = [];
    c.ponEjes = (xmax, ymax, nx, ny) => {
      Object.assign(c.esc, { xmax, ymax });
      c.ex.texto(nx); c.ey.texto(ny);
      c.nx.forEach((e, k) => e.texto(mil(xmax * (k + 1) / 2)));
      c.ny.forEach((e, k) => e.texto(mil(ymax * (k + 1) / 2)));
    };
    // rectas: lista de { f, c }; se recortan al tablero
    c.dibuja = lista => {
      c.rectas.forEach(o => T.quita(o));
      c.rectas = lista.map(({ f, col }) => {
        const pts = [];
        for (let k = 0; k <= 40; k++) { const x = c.esc.xmax * k / 40, y = f(x); if (y >= 0 && y <= c.esc.ymax * 1.02) pts.push([sx(x), sy(y), 0.05]); }
        return pts.length > 1 ? T.linea(pts, { r: 0.05, c: col, dentro: tab }) : T.grupo({ dentro: tab });
      });
    };
    // punto con guías punteadas a los ejes
    c.punto = T.esfera({ r: 0.17, c: 'oro', dentro: tab });
    c.guiaV = T.caja({ t: [0.025, 1, 0.025], c: 'oro', dentro: tab, opac: 0.6, sombra: false });
    c.guiaH = T.caja({ t: [1, 0.025, 0.025], c: 'oro', dentro: tab, opac: 0.6, sombra: false });
    c.pLee = T.etiqueta('', { obj: c.punto, off: [0.2, 0.55, 0], cls: 'grande' });
    c.pt = { x: 0, y: 0, ver: false };
    c.pintaPunto = () => {
      const { x, y, ver } = c.pt, X = sx(x), Y = sy(y);
      [c.punto, c.guiaV, c.guiaH].forEach(o => T.ver(o, ver)); c.pLee.ver(ver);
      c.punto.position.set(X, Y, 0.1);
      c.guiaV.scale.y = Math.max(0.01, Y - 0.08); c.guiaV.position.set(X, (Y + 0.08) / 2, 0.05);
      c.guiaH.scale.x = Math.max(0.01, X + 3.6); c.guiaH.position.set((X - 3.6) / 2, Y, 0.05);
      c.pLee.texto(`$(${mil(x)}, ${mil(y)})$`);
    };
    // corte vertical: en una cantidad u, cuánto marca cada recta
    c.corte = T.caja({ t: [0.03, 3.95, 0.03], c: 'blanco', en: [0, 2.05, 0.03], dentro: tab, opac: 0.5, sombra: false });
    c.cortes = ['a', 'd'].map(col => T.esfera({ r: 0.15, c: col, dentro: tab }));
    c.cLee = c.cortes.map((o, k) => T.etiqueta('', { obj: o, off: [k ? 0.9 : -0.9, 0.35, 0], c: k ? 'd' : 'a' }));
    c.veredicto = T.etiqueta('', { obj: ancla(tab, [0, 5.3, 0]), cls: 'grande' });
    c.planes = null;   // { A: f, B: f, nombres: ['A', 'B'], u }
    c.pintaCorte = () => {
      const P = c.planes, ver = !!P;
      [c.corte, ...c.cortes].forEach(o => T.ver(o, ver)); c.cLee.forEach(e => e.ver(ver)); c.veredicto.ver(ver);
      if (!P) return;
      const u = P.u, a = P.A(u), b = P.B(u);
      c.corte.position.x = sx(u);
      c.cortes[0].position.set(sx(u), sy(a), 0.12); c.cortes[1].position.set(sx(u), sy(b), 0.12);
      c.cLee[0].texto(`${P.nombres[0]}: ${mil(a)}`); c.cLee[1].texto(`${P.nombres[1]}: ${mil(b)}`);
      c.veredicto.texto(`con ${mil(u)} ${P.unidad}: ${a === b ? 'empatan' : `${a < b ? P.nombres[0] : P.nombres[1]} es más barato`}`);
    };
    // tanque al lado del tablero: se llena hasta y
    c.tanque = T.grupo({ en: [5.1, 0, 0], dentro: tab });
    T.cilindro({ r: 0.55, h: 3, c: 'blanco', en: [0, 1.5, 0], dentro: c.tanque, opac: 0.22 });
    c.agua = T.cilindro({ r: 0.5, h: 1, c: 'b', en: [0, 0.5, 0], dentro: c.tanque, opac: 0.85 });
    c.tLee = T.etiqueta('', { obj: c.tanque, off: [0, 3.5, 0] });
    c.llena = (litros, tope) => { const h = Math.max(0.01, 2.9 * litros / tope); c.agua.scale.y = h; c.agua.position.y = 0.03 + h / 2; c.tLee.texto(`${mil(litros)} L`); };

    // --- calle con el taxi de Don Elkin ---
    const taxi = nuevo('taxi');
    mesa(taxi);
    T.caja({ t: [9.6, 0.04, 1.4], c: 'gris', en: [0, 0.02, 0.4], dentro: taxi, opac: 0.6, sombra: false });
    for (let k = 0; k <= 8; k++) { T.caja({ t: [0.05, 0.06, 0.5], c: 'blanco', en: [-4 + k, 0.04, -0.6], dentro: taxi, sombra: false }); T.etiqueta(`${k}`, { obj: ancla(taxi, [-4 + k, 0.1, -1.05]), cls: 'num' }); }
    T.etiqueta('km', { obj: ancla(taxi, [4.6, 0.1, -1.05]), cls: 'eje' });
    c.carro = T.grupo({ en: [-4, 0, 0.4], dentro: taxi });
    T.caja({ t: [1.1, 0.35, 0.6], c: 'd', en: [0, 0.3, 0], dentro: c.carro, redondo: 0.3 });
    T.caja({ t: [0.6, 0.28, 0.52], c: 'd1', en: [-0.05, 0.6, 0], dentro: c.carro, redondo: 0.3 });
    [[-0.35, -0.3], [-0.35, 0.3], [0.35, -0.3], [0.35, 0.3]].forEach(([x, z]) => T.cilindro({ r: 0.13, h: 0.1, c: 'n', en: [x, 0.13, z], rot: [Math.PI / 2, 0, 0], dentro: c.carro }));
    c.medidor = T.etiqueta('', { obj: c.carro, off: [0, 1.2, 0], cls: 'grande' });
    c.tx = { km: 0 };
    c.pintaTaxi = () => {
      const k = c.tx.km;
      T.anima(c.carro, { en: [-4 + k, 0, 0.4] }, 450);
      c.medidor.texto(`$3\\,600 + 800 \\cdot ${k} = ${mil(3600 + 800 * k)}$`);
    };

    // --- columnas: una o dos por unidad; la parte fija abajo (oscura) y lo que se suma por unidad encima ---
    const col = nuevo('col');
    mesa(col);
    c.cols = Array.from({ length: 10 }, (_, i) => [-0.22, 0.22].map((dz, s) => {
      const fijo = T.caja({ t: [0.38, 1, 0.38], c: s ? 'd3' : 'a3', dentro: col, redondo: 0.1 });
      const var_ = T.caja({ t: [0.38, 1, 0.38], c: s ? 'd' : 'a', dentro: col, redondo: 0.1 });
      return { fijo, var_, x: -4 + i * 0.9, dz: s ? 0.22 : -0.22 };
    }));
    c.colNums = Array.from({ length: 10 }, (_, i) => T.etiqueta(String(i + 1), { obj: ancla(col, [-4 + i * 0.9, -0.05, 0.75]), cls: 'num' }));
    c.colEje = T.etiqueta('', { obj: ancla(col, [4.9, -0.05, 0.75]), cls: 'eje' });
    c.colLee = [0, 1].map(k => T.etiqueta('', { obj: ancla(col, [-2.5 + k * 5, 4.4, 0]), cls: 'grande', c: k ? 'd' : 'a' }));
    c.cb = null;   // { n, tope, series: [{ fijo, por, nombre }], unidad }
    c.pintaCol = () => {
      const B = c.cb; if (!B) return;
      c.cols.forEach((par, i) => par.forEach((p, s) => {
        const S = B.series[s], ver = !!S && i < B.n;
        T.ver(p.fijo, ver); T.ver(p.var_, ver);
        if (!ver) return;
        const u = i + 1, hf = Math.max(0.001, 3.6 * S.fijo / B.tope), hv = Math.max(0.001, 3.6 * S.por * u / B.tope);
        const z = B.series.length > 1 ? p.dz : 0;
        p.fijo.scale.y = hf; p.fijo.position.set(p.x, hf / 2, z);
        p.var_.scale.y = hv; p.var_.position.set(p.x, hf + hv / 2, z);
      }));
      c.colNums.forEach((e, i) => e.ver(i < Math.max(B.n, 1)));
      c.colEje.texto(B.unidad);
      c.colLee.forEach((e, s) => { const S = B.series[s]; e.ver(!!S); if (S) e.texto(`${S.nombre}: $${mil(S.fijo + S.por * B.n)}$`); });
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    // estado limpio del tablero para cada acto
    c.limpia = () => { c.dibuja([]); c.pt.ver = false; c.pintaPunto(); c.planes = null; c.pintaCorte(); T.ver(c.tanque, false); };
    c.limpia();
    return c;
  },
  actos: {
    'icf-ma-lineal-1': {
      0: {
        invita: 'Este tablero cuenta minutos a la derecha y litros hacia arriba. Lleva el punto con los dos mandos hasta el que dice: a los 2 minutos hay 10 litros.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 20, 'minutos', 'litros');
          Object.assign(c.pt, { x: 5, y: 4, ver: true }); c.pintaPunto(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mx = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] }), my = T.esfera({ r: 0.2, c: 'blanco', en: [-4.1, 0, 0.4] });
          T.arrastra(mx, { eje: 'x', de: 0, a: 8, paso: 1, valor: 5, nombre: 'Minutos', texto: v => `${v}`, mapa: c.sx, al: v => { c.pt.x = v; c.pintaPunto(); } });
          T.arrastra(my, { eje: 'y', de: 0, a: 20, paso: 2, valor: 4, nombre: 'Litros', texto: v => `${v}`, mapa: c.sy, al: v => { c.pt.y = v; c.pintaPunto(); } });
        },
        meta: { cumple: c => c.pt.x === 2 && c.pt.y === 10, bien: 'El punto (2, 10): primero 2 a la derecha, el tiempo, y después 10 hacia arriba, los litros. El orden importa.', resuelve(c) { c.pt.x = 2; c.pt.y = 10; c.pintaPunto(); } },
      },
      3: {
        invita: 'El tanque empieza con 4 litros. Al minuto 1 debe tener 6 y al minuto 3, 10 (los aros). Mueve los litros por minuto hasta que la recta pase por los dos aros.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 24, 'minutos', 'litros'); T.ver(c.tanque, true);
          let t = 3; c.m = 1;
          [[1, 6], [3, 10]].forEach(([x, y]) => T.toro({ r: 0.2, grosor: 0.04, c: 'blanco', en: [c.sx(x), c.sy(y), 0.1] }));
          const pinta = c.rep = () => { const m = c.m; c.dibuja([{ f: x => 4 + m * x, col: 'b' }]); Object.assign(c.pt, { x: t, y: 4 + m * t, ver: true }); c.pintaPunto(); c.llena(4 + m * t, 24); };
          pinta(); T.camara([1, 3, 11.5], [0.6, 2, 0], 700);
          const mm = T.esfera({ r: 0.2, c: 'b', en: [-4.1, 0, 0.4] }), mt = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(mm, { eje: 'y', de: 0, a: 4, paso: 1, valor: 1, nombre: 'Litros por minuto', texto: v => `${v}`, mapa: v => 0.5 + v * 0.8, al: v => { c.m = v; pinta(); } });
          T.arrastra(mt, { eje: 'x', de: 0, a: 5, paso: 1, valor: 3, nombre: 'Minuto', texto: v => `${v}`, mapa: c.sx, al: v => { t = v; pinta(); } });
        },
        meta: { cumple: c => c.m === 2, bien: 'De 6 a 10 sube 4 en 2 minutos: 2 litros por minuto. En cualquier tramo de la recta da lo mismo: esa es la pendiente.', resuelve(c) { c.m = 2; c.rep(); } },
      },
      9: {
        invita: 'La recta sube de 0 a lo más alto del eje en 8 pasos. Cambia la escala del eje vertical con el mando: mira la recta y lee cuánto sube de verdad.',
        pon(T, c) {
          c.muestra('tab'); c.limpia();
          const pinta = c.rep = top => { c.top = top; c.ponEjes(8, top, 'x', 'y'); c.dibuja([{ f: x => top * x / 8, col: 'c' }]); Object.assign(c.pt, { x: 8, y: top, ver: true }); c.pintaPunto(); T.dice(`Sube ${top} en 8: pendiente ${top / 8}.`); };
          c.top = 24; c.ponEjes(8, 24, 'x', 'y'); c.dibuja([{ f: x => 3 * x, col: 'c' }]);
          T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.1, 0, 0.4] });
          T.arrastra(man, { eje: 'y', de: 24, a: 240, paso: 24, valor: 24, nombre: 'Tope del eje vertical', texto: v => `${v}`, mapa: v => 0.5 + (v - 24) / 216 * 3.4, al: (v, desde) => { if (desde !== 'ini') pinta(v); } });
        },
        meta: { cumple: c => c.top === 240, bien: 'La recta se ve idéntica, pero con el eje hasta 240 sube 240 en 8: pendiente 30, diez veces más que 3. La pendiente sale de los números, no del dibujo.', resuelve(c) { c.rep(240); } },
      },
    },
    'icf-ma-lineal-2': {
      3: {
        invita: 'El taxímetro de Don Elkin arranca en 3 600 y suma 800 por kilómetro. Arrastra el taxi por la calle hasta que el taxímetro marque 6 800.',
        pon(T, c) {
          c.muestra('taxi'); c.tx.km = 0; c.pintaTaxi(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          T.arrastra(c.carro, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Kilómetros', texto: v => `${v} km`, mapa: v => -4 + v, al: v => { c.tx.km = v; c.pintaTaxi(); } });
        },
        meta: { cumple: c => c.tx.km === 4, bien: 'Cuatro kilómetros: sin el banderazo quedan 3 200 y 3 200 ÷ 800 = 4. El banderazo se cobra una sola vez.', resuelve(c) { c.tx.km = 4; c.pintaTaxi(); } },
      },
      5: {
        invita: 'Arma la recta de un cobro con 6 fijos y 2 por cada unidad: mueve dónde empieza en el eje vertical y cuánto se inclina.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 30, 'unidades', 'cobro');
          c.ln = { b: 0, m: 1 };
          const pinta = c.rep = () => { const { b, m } = c.ln; c.dibuja([{ f: x => b + m * x, col: 'a' }]); Object.assign(c.pt, { x: 8, y: b + 8 * m, ver: true }); c.pintaPunto(); };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mb = T.esfera({ r: 0.2, c: 'a', en: [-4.1, 0, 0.4] }), mm = T.esfera({ r: 0.2, c: 'blanco', en: [4.9, 0, 0.4] });
          T.arrastra(mb, { eje: 'y', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Dónde empieza (fijo)', texto: v => `${v}`, mapa: c.sy, al: v => { c.ln.b = v; pinta(); } });
          T.arrastra(mm, { eje: 'y', de: 0, a: 3, paso: 0.5, valor: 1, nombre: 'Por cada unidad', texto: v => `${v}`, mapa: v => 0.5 + v, al: v => { c.ln.m = v; pinta(); } });
        },
        meta: { cumple: c => c.ln.b === 6 && c.ln.m === 2, bien: 'Lo fijo es donde la recta corta el eje: 6. Lo de cada unidad es su inclinación: 2. En 8 unidades llega a 6 + 16 = 22.', resuelve(c) { c.ln.b = 6; c.ln.m = 2; c.rep(); } },
      },
      9: {
        invita: 'Cada columna es lo que cobra el gimnasio: la parte oscura es fija y encima va lo de cada mes. Mueve el mando de los meses hasta que el cobro sea 150 mil.',
        pon(T, c) {
          c.muestra('col'); c.cb = { n: 2, tope: 230, unidad: 'meses', series: [{ fijo: 50, por: 20, nombre: '$C = 50 + 20m$' }] }; c.pintaCol();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 1, a: 9, paso: 1, valor: 2, nombre: 'Meses', texto: v => `${v}`, mapa: v => -4 + (v - 1) * 0.9, al: v => { c.cb.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cb.n === 5, bien: 'Con 5 meses: 50 + 20 · 5 = 150. El 50 no cambia, se paga una vez; el 20 va pegado a la m y se suma cada mes.', resuelve(c) { c.cb.n = 5; c.pintaCol(); } },
      },
    },
    'icf-ma-lineal-3': {
      0: {
        invita: 'Cada pareja de columnas es una fila de la tabla: A cobra 10 fijos y 2 por uso; B, 4 por uso. Agrega usos con el mando y busca dónde las dos columnas quedan iguales.',
        pon(T, c) {
          c.muestra('col'); c.cb = { n: 1, tope: 40, unidad: 'usos', series: [{ fijo: 10, por: 2, nombre: 'A' }, { fijo: 0, por: 4, nombre: 'B' }] }; c.pintaCol();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Usos', texto: v => `${v}`, mapa: v => -4 + (v - 1) * 0.9, al: v => { c.cb.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cb.n === 5, bien: 'Con 5 usos empatan: 10 + 2 · 5 = 20 y 4 · 5 = 20. Antes B es más barato; después, A.', resuelve(c) { c.cb.n = 5; c.pintaCol(); } },
      },
      3: {
        invita: 'El plan Libre cobra 2 500 por GB y el Fijo, 10 000 más 500 por GB. Corre la raya de los GB y busca dónde las dos rectas se cruzan.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(10, 26000, 'GB', 'pesos');
          const A = g => 2500 * g, B = g => 10000 + 500 * g;
          c.dibuja([{ f: A, col: 'a' }, { f: B, col: 'd' }]);
          c.planes = { A, B, nombres: ['Libre', 'Fijo'], unidad: 'GB', u: 1 }; c.pintaCorte();
          T.camara([0, 3, 11.5], [0, 2.2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 1, nombre: 'GB', texto: v => `${v} GB`, mapa: c.sx, al: v => { c.planes.u = v; c.pintaCorte(); } });
        },
        meta: { cumple: c => c.planes && c.planes.u === 5, bien: 'En 5 GB los dos cobran 12 500: ese cruce es el empate. Antes gana el Libre; después, el Fijo, que sube más despacio.', resuelve(c) { c.planes.u = 5; c.pintaCorte(); } },
      },
      9: {
        invita: 'A cobra 3 000 por copia; B, 7 000 fijos y 1 000 por copia. Corre la raya de las copias y busca la primera cantidad entera en que B ya sale más barato.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 24000, 'copias', 'pesos');
          const A = u => 3000 * u, B = u => 7000 + 1000 * u;
          c.dibuja([{ f: A, col: 'a' }, { f: B, col: 'd' }]);
          c.planes = { A, B, nombres: ['A', 'B'], unidad: 'copias', u: 1 }; c.pintaCorte();
          T.camara([0, 3, 11.5], [0, 2.2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(man, { eje: 'x', de: 0, a: 8, paso: 1, valor: 1, nombre: 'Copias', texto: v => `${v}`, mapa: c.sx, al: v => { c.planes.u = v; c.pintaCorte(); } });
        },
        meta: { cumple: c => c.planes && c.planes.u === 4, bien: 'Las rectas se cruzan en 3.5 copias, que no existen. Con 3, A cobra 9 000 y B 10 000; con 4, A cobra 12 000 y B 11 000: desde 4 conviene B.', resuelve(c) { c.planes.u = 4; c.pintaCorte(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-medida.js
// Maqueta 3D del mundo «Medidas: área y volumen» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// trabajo vista desde arriba: cada acto arma en ella su objeto (un patio de baldosas con su cerca, un triángulo dentro de su
// caja, un trapecio y un rectángulo, una rueda que rueda sobre una regla, discos y tajadas, capas de cubitos, un cono que se
// vacía en un cilindro, una caja con sus caras). Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
  const num = v => String(+(+v).toFixed(2)).replace('-', '−');

  // Piezas que se rehacen en cada cambio: lo dibujado va a c.piezas, c.rotulos y c.toques, y c.pinta() lo vuelve a armar.
  const kit = (T, c) => {
    c.piezas = []; c.rotulos = []; c.toques = [];
    const P = o => { c.piezas.push(o); return o; };
    c.limpia = () => {
      c.toques.forEach(o => T.toca(o, null)); c.toques = [];
      c.piezas.forEach(o => T.quita(o)); c.piezas = [];
      c.rotulos.forEach(e => e.quita()); c.rotulos = [];
    };
    c.pinta = () => { c.limpia(); if (c.dib) c.dib(c); };
    c.pieza = P;
    c.vara = (a, b, col = 'a', r = 0.05, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.04, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina acostada sobre la mesa: puntos [x, z], con algo de grosor hacia arriba desde y.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], -p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, op.y ?? 0.02, 0], rot: [-Math.PI / 2, 0, 0] }));
    };
    // Puntos de un arco acostado: centro [x, z], radio r, de a1 a a2 grados (contra el reloj visto desde arriba).
    c.arco = (o, r, a1, a2) => { const n = Math.max(2, Math.ceil(Math.abs(a2 - a1) / 5)), pts = []; for (let k = 0; k <= n; k++) { const a = (a1 + (a2 - a1) * k / n) * D; pts.push([o[0] + r * Math.cos(a), o[1] - r * Math.sin(a)]); } return pts; };
    // Baldosa acostada sobre la mesa.
    c.baldosa = (x, z, s, col, h = 0.1) => P(T.caja({ t: [s * 0.92, h, s * 0.92], c: col, en: [x, h / 2, z], redondo: 0.2 }));
    // Mando: un riel al frente de la mesa con una perilla que se arrastra (y su deslizador accesible).
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.1, z0 + 0.45], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
  };
  const R1 = [-4.6, 0.12, 2.55], R2 = [0.9, 0.12, 2.55], R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.6, 8.4], [0, 0, 0.3]];

  TRES.escenas['icf-ma-medida'] = {
    titulo: 'Áreas y volúmenes en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-medida-1': {
        // Un patio de baldosas con su cerca: la cerca mide siempre 26 m y el patio cambia de forma.
        5: {
          invita: 'Este patio tiene una cerca de 26 m. Mueve la perilla para cambiar su forma sin cambiar la cerca y busca la forma que cubre más baldosas.',
          pon(T, c) {
            c.L = 8;
            c.dib = c => {
              const u = 0.38, L = c.L, A = 13 - L, x0 = -L * u / 2, z0 = -0.35 + A * u / 2;   // z0: borde de adelante
              for (let i = 0; i < L; i++) for (let j = 0; j < A; j++) c.baldosa(x0 + (i + 0.5) * u, z0 - (j + 0.5) * u, u, (i + j) % 2 ? 'c' : 'c1');
              const esq = [[x0, 0.3, z0], [x0 + L * u, 0.3, z0], [x0 + L * u, 0.3, z0 - A * u], [x0, 0.3, z0 - A * u]];
              c.poli(esq, 'blanco', 0.025);
              const poste = (x, z) => c.pieza(T.cilindro({ r: 0.04, h: 0.38, c: 'blanco', en: [x, 0.19, z] }));
              for (let i = 0; i <= L; i++) { poste(x0 + i * u, z0); poste(x0 + i * u, z0 - A * u); }
              for (let j = 1; j < A; j++) { poste(x0, z0 - j * u); poste(x0 + L * u, z0 - j * u); }
              c.tx(`${L} m`, [0, 0.1, z0 + 0.35], 'num'); c.tx(`${A} m`, [x0 - 0.45, 0.1, z0 - A * u / 2], 'num');
              c.tx(`cerca: $2 \\cdot (${L} + ${A}) = 26$ m  ·  área: $${L} \\cdot ${A} = ${L * A}$ m²`, [0, 0.4, -3.1], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 12, paso: 1, valor: 8, nombre: 'Largo del patio', rotulo: 'largo', texto: v => `${v} m × ${13 - v} m`, al: v => { c.L = v; } });
          },
          meta: { cumple: c => c.L * (13 - c.L) === 42, bien: 'Con la misma cerca de 26 m, 6 por 7 cubre 42 baldosas y 10 por 3 solo 30. El borde no decide la superficie.', resuelve(c) { c.L = 7; c.pinta(); } },
        },
        // Un triángulo dentro de su caja de 8 por 6; la punta se corre por el borde de arriba.
        7: {
          invita: 'El triángulo vive dentro de una caja de 8 por 6. Mueve su punta por el borde de atrás, llévala de una esquina de la caja a la otra y mira si cambia lo que cubre.',
          pon(T, c) {
            c.p = 4; c.vio0 = false; c.vio8 = false;
            c.dib = c => {
              const u = 0.5, X = x => -2 + x * u, Z = y => 1.3 - y * u;
              for (let i = 0; i <= 8; i++) c.vara([X(i), 0.03, Z(0)], [X(i), 0.03, Z(6)], 'gris', 0.012, { opac: 0.5 });
              for (let j = 0; j <= 6; j++) c.vara([X(0), 0.03, Z(j)], [X(8), 0.03, Z(j)], 'gris', 0.012, { opac: 0.5 });
              c.poli([[X(0), 0.05, Z(0)], [X(8), 0.05, Z(0)], [X(8), 0.05, Z(6)], [X(0), 0.05, Z(6)]], 'gris', 0.03);
              c.losa([[X(0), Z(0)], [X(8), Z(0)], [X(c.p), Z(6)]], 'b', { opac: 0.7, y: 0.04, grueso: 0.08 });
              c.poli([[X(0), 0.14, Z(0)], [X(8), 0.14, Z(0)], [X(c.p), 0.14, Z(6)]], 'a', 0.04);
              c.vara([X(c.p), 0.16, Z(6)], [X(c.p), 0.16, Z(0)], 'd', 0.025);
              c.tx('base 8', [X(4), 0.1, Z(0) + 0.4], 'num'); c.tx('altura 6', [X(c.p) + 0.7, 0.2, Z(3)], 'num', 'd');
              c.tx('caja: 48 · triángulo: $\\tfrac{8 \\cdot 6}{2} = 24$', [0, 0.4, -2.9], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 8, paso: 1, valor: 4, nombre: 'Punta', rotulo: 'punta', texto: v => `${v}`, al: v => { c.p = v; if (v === 0) c.vio0 = true; if (v === 8) c.vio8 = true; } });
          },
          meta: { cumple: c => c.vio0 && c.vio8, bien: 'Corras la punta a donde la corras, el triángulo cubre 24: la mitad de la caja de 8 por 6. Solo importan la base y la altura.', resuelve(c) { c.vio0 = c.vio8 = true; c.p = 0; c.pinta(); } },
        },
        // Un trapecio y un rectángulo de la misma altura, uno encima del otro.
        15: {
          invita: 'Un trapecio tiene bases de 14 y 6 y altura 5. Mueve la base del rectángulo azul, que tiene la misma altura, hasta que cubra lo mismo que el trapecio.',
          pon(T, c) {
            c.b = 14;
            c.dib = c => {
              const u = 0.32, z0 = 0.9, z1 = z0 - 5 * u, igual = c.b === 10;
              c.losa([[-7 * u, z0], [7 * u, z0], [3 * u, z1], [-3 * u, z1]], 'c', { opac: 0.7, y: 0.02 });
              c.losa([[-c.b / 2 * u, z0], [c.b / 2 * u, z0], [c.b / 2 * u, z1], [-c.b / 2 * u, z1]], igual ? 'ok' : 'a', { opac: 0.4, y: 0.12 });
              c.poli([[-c.b / 2 * u, 0.2, z0], [c.b / 2 * u, 0.2, z0], [c.b / 2 * u, 0.2, z1], [-c.b / 2 * u, 0.2, z1]], igual ? 'ok' : 'a', 0.03);
              c.tx('14', [0, 0.1, z0 + 0.35], 'num', 'c'); c.tx('6', [0, 0.1, z1 - 0.3], 'num', 'c'); c.tx('alto 5', [7 * u + 0.6, 0.1, (z0 + z1) / 2], 'num');
              c.tx(`trapecio: 50 · rectángulo: $${c.b} \\cdot 5 = ${c.b * 5}$`, [0, 0.4, -2.6], 'grande', igual ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 4, a: 16, paso: 1, valor: 14, nombre: 'Base del rectángulo', rotulo: 'base del rectángulo', texto: v => `${v}`, al: v => { c.b = v; } });
          },
          meta: { cumple: c => c.b === 10, bien: 'Base 10, justo a mitad de camino entre 6 y 14: (14 + 6) ÷ 2 = 10. Las puntas que sobran abajo llenan los huecos de arriba.', resuelve(c) { c.b = 10; c.pinta(); } },
        },
      },
      'icf-ma-medida-2': {
        // Una rueda de un diámetro que rueda sobre una regla marcada en diámetros.
        3: {
          invita: 'Esta rueda mide 1 diámetro de lado a lado. Hazla rodar con la perilla una vuelta completa y mira sobre la regla cuántos diámetros avanzó.',
          pon(T, c) {
            c.t = 0;
            const Dm = 1.3, R = Dm / 2, x0 = -3.6, z = 0.2;
            c.dib = c => {
              const xc = x0 + c.t * Math.PI * Dm;
              c.pieza(T.caja({ t: [Math.PI * Dm + 1.2, 0.06, 0.5], c: 'n1', en: [x0 + Math.PI * Dm / 2, 0.03, z + 0.5] }));
              for (let k = 0; k <= 4; k++) c.pieza(T.caja({ t: [0.04, 0.08, 0.5], c: 'blanco', en: [x0 + k * Dm, 0.06, z + 0.5] }));
              if (c.t > 0) c.vara([x0, 0.08, z + 0.32], [xc, 0.08, z + 0.32], 'd', 0.04);   // el borde, desenrollado
              const g = c.pieza(T.grupo({ en: [xc, R + 0.02, z], rot: [0, 0, -c.t * 2 * Math.PI] }));
              T.cilindro({ r: R, h: 0.2, c: 'b', rot: [Math.PI / 2, 0, 0], dentro: g });
              T.caja({ t: [Dm * 0.9, 0.07, 0.24], c: 'n', dentro: g });
              T.esfera({ r: 0.09, c: 'd', en: [0, -R, 0.12], dentro: g });
              for (let k = 1; k <= 3; k++) c.tx(`${k}`, [x0 + k * Dm, 0.1, z + 0.95], 'num');
              c.tx(`avanzó $${num((c.t * Math.PI).toFixed(2))}$ diámetros`, [-1, 0.4, -2.2], 'grande');
            };
            c.pinta(); T.camara([0, 4.6, 7.4], [-1, 0.4, 0.2], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 1, paso: 0.05, valor: 0, nombre: 'Vuelta', rotulo: 'vuelta', texto: v => `${Math.round(v * 100)} % de vuelta`, al: v => { c.t = v; } });
          },
          meta: { cumple: c => c.t === 1, bien: 'Una vuelta avanza un poco más de 3 diámetros: unas 3.14 veces. Ese número es π, y por eso el borde mide π por el diámetro.', resuelve(c) { c.t = 1; c.pinta(); } },
        },
        // Un disco cuyo radio crece; el cuadradito del radio sirve de medida.
        7: {
          invita: 'Este disco tiene radio 3. Mueve la perilla para duplicar el radio y compara cuánto crecen el borde y el área.',
          pon(T, c) {
            c.r = 3;
            c.dib = c => {
              const u = 0.38, C = [-0.8, -0.2], R = c.r * u;
              c.pieza(T.cilindro({ r: R, h: 0.08, c: 'b', opac: 0.75, en: [C[0], 0.04, C[1]] }));
              c.pieza(T.toro({ r: R, grosor: 0.04, c: 'd', rot: [Math.PI / 2, 0, 0], en: [C[0], 0.1, C[1]] }));
              c.pieza(T.toro({ r: 3 * u, grosor: 0.02, c: 'gris', opac: 0.6, rot: [Math.PI / 2, 0, 0], en: [C[0], 0.12, C[1]] }));
              c.losa([[C[0], C[1]], [C[0] + R, C[1]], [C[0] + R, C[1] - R], [C[0], C[1] - R]], 'c', { opac: 0.6, y: 0.1 });
              c.vara([C[0], 0.16, C[1]], [C[0] + R, 0.16, C[1]], 'blanco', 0.03);
              c.tx(`r = ${c.r}`, [C[0] + R / 2, 0.2, C[1] + 0.3], 'num');
              c.tx('$r^2$', [C[0] + R / 2, 0.2, C[1] - R / 2], 'num', 'c');
              c.tx(`borde: $2\\pi \\cdot ${c.r} = ${2 * c.r}\\pi$`, [3.2, 0.3, -1.2], 'grande', 'd');
              c.tx(`área: $\\pi \\cdot ${c.r}^2 = ${c.r * c.r}\\pi$`, [3.2, 0.3, -0.2], 'grande', 'b');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 6, paso: 1, valor: 3, nombre: 'Radio', rotulo: 'radio', texto: v => `${v}`, al: v => { c.r = v; } });
          },
          meta: { cumple: c => c.r === 6, bien: 'Con radio 6 el borde pasa de 6π a 12π, el doble, pero el área pasa de 9π a 36π: cuatro veces más.', resuelve(c) { c.r = 6; c.pinta(); } },
        },
        // Una tajada que se abre sobre un disco de radio 6.
        13: {
          invita: 'Este disco de radio 6 cubre 36π. Abre la tajada con la perilla hasta que cubra exactamente 9π.',
          pon(T, c) {
            c.ang = 30;
            c.dib = c => {
              const u = 0.36, C = [-0.6, -0.3], R = 6 * u;
              c.pieza(T.cilindro({ r: R, h: 0.04, c: 'gris', opac: 0.25, en: [C[0], 0.02, C[1]] }));
              c.losa([C, ...c.arco(C, R, 0, c.ang)], 'c', { opac: 0.8, y: 0.05, grueso: 0.08 });
              c.vara([C[0], 0.15, C[1]], [C[0] + R, 0.15, C[1]], 'blanco', 0.025);
              c.tx(`${c.ang}° de 360°`, [C[0] - R - 0.2, 0.2, C[1] + R + 0.1], 'num');
              c.tx(`área: $\\tfrac{${c.ang}}{360} \\cdot 36\\pi = ${36 * c.ang / 360}\\pi$`, [0, 0.4, -2.9], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 30, a: 360, paso: 30, valor: 30, nombre: 'Ángulo de la tajada', rotulo: 'ángulo', texto: v => `${v}°`, al: v => { c.ang = v; } });
          },
          meta: { cumple: c => c.ang === 90, bien: '90° es un cuarto de la vuelta, y un cuarto de 36π son 9π. Un sector es esa misma fracción del círculo.', resuelve(c) { c.ang = 90; c.pinta(); } },
        },
      },
      'icf-ma-medida-3': {
        // Una caja que se llena por capas de 4 por 3 cubitos.
        5: {
          invita: 'Cada capa de esta caja tiene 4 por 3 cubitos. Sube capas con la perilla hasta que la caja tenga 60 cubitos.',
          pon(T, c) {
            c.n = 1;
            c.dib = c => {
              const s = 0.5;
              for (let l = 0; l < c.n; l++) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
                c.pieza(T.caja({ t: [s * 0.94, s * 0.94, s * 0.94], c: l % 2 ? 'b' : 'c', en: [-1 + (i + 0.5) * s, (l + 0.5) * s, -0.5 + (j + 0.5) * s], redondo: 0.15 }));
              c.tx('una capa: $4 \\cdot 3 = 12$', [2.6, 0.2, 0.6], 'num');
              c.tx(`${c.n} ${c.n === 1 ? 'capa' : 'capas'}: $12 \\cdot ${c.n} = ${12 * c.n}$ cubitos`, [0, 3.4, -0.5], 'grande');
            };
            c.pinta(); T.camara([3, 6.2, 8], [0, 1, 0], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 6, paso: 1, valor: 1, nombre: 'Capas', rotulo: 'capas', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => c.n === 5, bien: 'Cinco capas de 12: 60 cubitos. El volumen es una capa repetida: el área de la base por la altura.', resuelve(c) { c.n = 5; c.pinta(); } },
        },
        // Un cono que se vacía en un cilindro de la misma base y la misma altura.
        13: {
          invita: 'El cono y el cilindro tienen la misma base y la misma altura. Toca el cono para vaciarlo en el cilindro. ¿Cuántos conos hacen falta para llenarlo?',
          pon(T, c) {
            c.v = 0;
            const H = 2.4, r = 1, xc = 1.3;
            T.cilindro({ r, h: H, c: 'b1', opac: 0.25, en: [xc, H / 2 + 0.01, -0.2] });
            T.toro({ r, grosor: 0.03, c: 'b', rot: [Math.PI / 2, 0, 0], en: [xc, H, -0.2] });
            const cono = T.cono({ r, h: H, c: 'c', en: [-1.8, H / 2, -0.2] });
            c.dib = c => {
              if (c.v > 0) c.pieza(T.cilindro({ r: r * 0.96, h: H * c.v / 3, c: 'b', opac: 0.75, en: [xc, H * c.v / 6 + 0.02, -0.2] }));
              c.tx(c.v >= 3 ? 'lleno: 3 conos' : `agua: ${c.v} de 3 partes`, [xc, H + 0.6, -0.2], 'grande');
            };
            T.toca(cono, () => {
              if (c.v >= 3) { T.dice('Ya está lleno: tres conos llenaron el cilindro.'); return; }
              c.v++; c.pinta();
              T.dice(c.v === 1 ? 'Un cono: el agua llega a un tercio.' : c.v === 2 ? 'Dos conos: dos tercios.' : 'Tres conos: el cilindro quedó lleno.');
            });
            c.pinta(); T.camara([0, 5, 8], [0, 1.1, 0], 700);
          },
          meta: { cumple: c => c.v >= 3, bien: 'Tres conos llenan el cilindro: cada uno es un tercio. Volumen del cono = un tercio de la base por la altura.', resuelve(c) { c.v = 3; c.pinta(); } },
        },
        // Una caja con sus seis caras separadas: se tocan para medirlas.
        21: {
          invita: 'Esta caja mide 6 de largo, 3 de fondo y 4 de alto. Toca la tapa, el frente y el costado, y mira cuánto mide cada cara.',
          pon(T, c) {
            c.dib = null; c.caras = { tapa: false, frente: false, costado: false };
            const u = 0.55, w = 6 * u, h = 4 * u, d = 3 * u, e = 0.05, C = [-0.6, h / 2 + 0.02, -0.4];
            const tipos = {
              tapa: { col: 'b', txt: 'tapa: $6 \\cdot 3 = 18$', en: [C[0], C[1] + h / 2 + 0.5, C[2]], caras: [[[w, e, d], [C[0], C[1] + h / 2, C[2]]], [[w, e, d], [C[0], C[1] - h / 2, C[2]]]] },
              frente: { col: 'c', txt: 'frente: $6 \\cdot 4 = 24$', en: [C[0], C[1] - 0.2, C[2] + d / 2 + 0.6], caras: [[[w, h, e], [C[0], C[1], C[2] + d / 2]], [[w, h, e], [C[0], C[1], C[2] - d / 2]]] },
              costado: { col: 'a', txt: 'costado: $3 \\cdot 4 = 12$', en: [C[0] + w / 2 + 1.4, C[1], C[2]], caras: [[[e, h, d], [C[0] + w / 2, C[1], C[2]]], [[e, h, d], [C[0] - w / 2, C[1], C[2]]]] },
            };
            c.marca = tipo => {
              const t = tipos[tipo]; if (c.caras[tipo]) return;
              c.caras[tipo] = true; t.mallas.forEach(m => T.color(m, t.col));
              T.etiqueta(t.txt, { en: t.en, cls: 'num', c: t.col });
              if (c.caras.tapa && c.caras.frente && c.caras.costado) T.etiqueta('piel: $2 \\cdot (18 + 24 + 12) = 108$', { en: [C[0], 3.6, C[2]], cls: 'grande' });
            };
            for (const [tipo, t] of Object.entries(tipos)) {
              t.mallas = t.caras.map(([tam, en]) => T.caja({ t: tam, c: 'n1', opac: 0.85, en, redondo: 0.05 }));
              t.mallas.forEach(m => T.toca(m, () => { c.marca(tipo); T.dice(t.txt); }));
            }
            T.camara([3.2, 5.6, 7.6], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.caras.tapa && c.caras.frente && c.caras.costado, bien: '18 + 24 + 12 = 54, y cada cara tiene su gemela al otro lado: la piel de la caja mide 108.', resuelve(c) { ['tapa', 'frente', 'costado'].forEach(t => c.marca(t)); } },
        },
      },
    },
  };
}
;
//#archivo js/tres-icf-ma-numeros.js
// Maqueta 3D del mundo «Números, Conjuntos y Sucesiones» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Montajes sobre la misma mesa: la regla del museo de escalas (cada raya, diez veces la anterior), dos barras de fracción
// y décimos, las cifras de un número grande con su punto, dos círculos de un diagrama de Venn con fichas de personas, cuadrados
// de palillos, una escalera de columnas y un camino que se recorre por mitades. Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-numeros'] = {
  titulo: 'Regla de escalas, Venn, palillos y escaleras en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { ex: 1, k: 0, corre: 0, venn: 'cuenta', A: 10, B: 7, total: 20, cruce: 0, luz: [false, false, false, false], cuad: 1, lugar: 1, pasos: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);
    const pot = e => `10^{${e}}`;

    // --- regla del museo: rayas de 10^-7 a 10^6 metros ---
    const mus = c.mus = T.grupo();
    const M = e => -4.2 + (e + 7) * 0.62;
    T.caja({ t: [8.9, 0.1, 0.6], c: 'n1', en: [-0.17, 0.05, 0.6], dentro: mus });
    for (let e = -7; e <= 6; e++) {
      const r = T.caja({ t: [0.05, 0.16, 0.7], c: e === 0 ? 'blanco' : 'gris', en: [M(e), 0.12, 0.6], dentro: mus, sombra: false });
      if (e % 3 === 0) T.etiqueta(`$${pot(e)}$`, { obj: r, off: [0, 0, 0.75], cls: 'num' });
    }
    // piezas del museo: un virus, una persona y una montaña en su raya
    T.esfera({ r: 0.12, c: 'c', en: [M(-7), 0.3, -0.4], dentro: mus, etq: 'virus', etqOff: [0, 0.45, 0] });
    const per = T.grupo({ en: [M(0), 0, -0.4], dentro: mus });
    T.cilindro({ r: 0.16, h: 0.8, c: 'a', en: [0, 0.4, 0], dentro: per }); T.esfera({ r: 0.16, c: 'a1', en: [0, 0.95, 0], dentro: per });
    T.etiqueta('persona', { obj: per, off: [0, 1.4, 0], cls: 'num' });
    T.cono({ r: 0.7, h: 1.6, c: 'n1', en: [M(3), 0.8, -0.6], dentro: mus, etq: 'montaña', etqOff: [0, 1.2, 0] });
    c.hormiga = T.grupo({ en: [M(1), 0, 0.6], dentro: mus });
    [-0.14, 0, 0.14].forEach((x, i) => T.esfera({ r: i === 1 ? 0.08 : 0.1, c: 'd', en: [x, 0.25, 0], dentro: c.hormiga }));
    c.etqHo = T.etiqueta('', { obj: c.hormiga, off: [0, 0.75, 0], cls: 'grande' });

    // --- dos barras: dos quintos arriba, décimos abajo ---
    const fr = c.fr = T.grupo();
    const barra = (d, z, col) => Array.from({ length: d }, (_, i) => T.caja({ t: [8 / d - 0.08, 0.4, 0.9], c: col, en: [-4 + 8 / d * (i + 0.5), 0.25, z], dentro: fr, redondo: 0.15 }));
    c.quintos = barra(5, -1.3, 'gris'); c.decimos = barra(10, 0.3, 'gris');
    c.quintos.forEach((o, i) => { if (i < 2) { T.color(o, 'a'); o.position.y = 0.34; } });
    T.etiqueta('$\\tfrac{2}{5}$', { obj: ancla(fr, [-4.75, 0.5, -1.3]), cls: 'grande' });
    c.etqDe = T.etiqueta('', { obj: ancla(fr, [0, 1.6, 0.3]), cls: 'grande' });
    c.rf = riel(fr, 2);

    // --- notación científica: 7 200 000 y su punto ---
    const nc = c.nc = T.grupo();
    const D = i => -2.7 + i * 0.9;
    '7200000'.split('').forEach((t, i) => { const o = T.caja({ t: [0.72, 0.6, 0.72], c: i < 2 ? 'a' : 'gris', en: [D(i), 0.36, -0.4], dentro: nc, redondo: 0.18 }); T.etiqueta(t, { obj: o, off: [0, 0.55, 0], cls: 'grande' }); });
    c.punto = T.esfera({ r: 0.16, c: 'blanco', en: [D(6) + 0.45, 0.2, 0.2], dentro: nc });
    c.etqNc = T.etiqueta('', { obj: ancla(nc, [0, 2.2, -0.4]), cls: 'grande' });

    // --- Venn: dos aros y fichas de personas por zona (solo A, centro, solo B, afuera) ---
    const ven = c.ven = T.grupo();
    T.plano({ t: [9.6, 5.4], c: 'n1', en: [0, 0.02, -0.3], dentro: ven });
    [-1.1, 1.1].forEach((x, i) => { T.toro({ r: 2, grosor: 0.06, c: i ? 'c' : 'b', en: [x, 0.08, -0.3], rot: [Math.PI / 2, 0, 0], dentro: ven }); T.etiqueta(i ? 'B' : 'A', { obj: ancla(ven, [x + (i ? 1.6 : -1.6), 0.2, -2.3]), cls: 'grande' }); });
    const zonas = [{ x: -2.1, cols: 3, sep: 0.4 }, { x: 0, cols: 3, sep: 0.3 }, { x: 2.1, cols: 3, sep: 0.4 }, { x: 4.15, cols: 2, sep: 0.36 }];
    c.zonas = zonas.map(z => {
      const g = T.grupo({ en: [z.x, 0, -0.3], dentro: ven });
      const fichas = Array.from({ length: 12 }, (_, i) => T.cilindro({ r: 0.12, h: 0.22, c: 'gris', en: [((i % z.cols) - (z.cols - 1) / 2) * z.sep, 0.13, (Math.floor(i / z.cols) - 1.5) * z.sep], dentro: g }));
      return { g, fichas, etq: T.etiqueta('', { obj: g, off: [0, 0.9, 1.1], cls: 'num' }) };
    });
    c.zonas.forEach((z, i) => T.toca(z.g, () => { if (c.venn !== 'luz') return; c.luz[i] = !c.luz[i]; c.pinta(); }));
    c.etqVen = T.etiqueta('', { obj: ancla(ven, [0, 2.4, -2.6]), cls: 'grande' });
    c.rv = riel(ven, 2.7);

    // --- cuadrados de palillos ---
    const pal = c.pal = T.grupo();
    const L = 0.95, P0 = -2.85;
    c.hor = Array.from({ length: 12 }, (_, i) => { const k = i >> 1; return T.cilindro({ r: 0.05, h: L - 0.06, c: 'd', en: [P0 + (k + 0.5) * L, 0.1, -0.4 + (i % 2 ? L : 0) - L / 2], rot: [0, 0, Math.PI / 2], dentro: pal }); });
    c.ver_ = Array.from({ length: 7 }, (_, k) => T.cilindro({ r: 0.05, h: L - 0.06, c: 'd', en: [P0 + k * L, 0.1, -0.4], rot: [Math.PI / 2, 0, 0], dentro: pal }));
    c.etqPa = T.etiqueta('', { obj: ancla(pal, [0, 1.8, -0.4]), cls: 'grande' });
    c.rp = riel(pal, 2.2);

    // --- escalera: columnas de una sucesión ---
    const esc = c.esc = T.grupo();
    c.columnas = Array.from({ length: 10 }, (_, i) => T.caja({ t: [0.6, 1, 0.6], c: 'b', en: [-4 + i * 0.85, 0.5, -0.6], dentro: esc, redondo: 0.1 }));
    c.etqCo = T.etiqueta('', { obj: ancla(esc, [0, 4, -0.6]), cls: 'grande' });
    c.etqTop = T.etiqueta('', { obj: c.columnas[0], off: [0, 0.6, 0], cls: 'num' });
    c.re = riel(esc, 2.2);

    // --- camino por mitades hasta la meta ---
    const cam = c.cam = T.grupo();
    T.caja({ t: [8, 0.06, 0.7], c: 'n1', en: [0, 0.03, -0.4], dentro: cam, sombra: false });
    const meta = T.grupo({ en: [4, 0, -0.4], dentro: cam });
    T.cilindro({ r: 0.04, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: meta }); T.caja({ t: [0.6, 0.4, 0.04], c: 'd', en: [0.32, 1.4, 0], dentro: meta });
    T.etiqueta('meta', { obj: meta, off: [0, 1.9, 0], cls: 'num' });
    c.tramos = Array.from({ length: 6 }, (_, i) => T.caja({ t: [1, 0.12, 0.6], c: i % 2 ? 'c' : 'b', en: [0, 0.1, -0.4], dentro: cam, redondo: 0.2 }));
    c.caminante = T.esfera({ r: 0.22, c: 'a', en: [-4, 0.35, -0.4], dentro: cam });
    c.etqCa = T.etiqueta('', { obj: c.caminante, off: [0, 0.7, 0], cls: 'grande' });
    c.rc = riel(cam, 2.2);

    function pinta() {
      // museo
      c.hormiga.position.x = M(c.ex);
      c.etqHo.texto(`$${pot(c.ex)}$ m`);
      // décimos
      c.decimos.forEach((o, i) => { T.color(o, i < c.k ? 'c' : 'gris'); o.position.y = i < c.k ? 0.34 : 0.25; });
      c.etqDe.texto(`$\\tfrac{${c.k}}{10} = ${(c.k / 10).toFixed(1)}$`);
      // notación científica
      c.punto.position.x = D(6 - c.corre) + 0.45;
      c.etqNc.texto(`$${+(7200000 / 10 ** c.corre).toFixed(6)} \\cdot ${pot(c.corre)}$`);
      // Venn
      const n = c.venn === 'cuenta' ? [c.A - c.cruce, c.cruce, c.B - c.cruce, c.total ? c.total - (c.A + c.B - c.cruce) : 0] : [6, 4, 3, 7];
      c.zonas.forEach((z, i) => {
        z.fichas.forEach((o, j) => { T.ver(o, j < n[i]); T.color(o, c.venn === 'luz' ? (c.luz[i] ? 'd' : 'gris') : ['b', 'd', 'c', 'gris'][i]); });
        z.etq.texto(String(n[i]));
      });
      if (c.venn === 'luz') c.etqVen.texto(c.luz[0] && c.luz[1] && c.luz[2] && !c.luz[3] ? '$A \\cup B$' : 'enciende zonas');
      else c.etqVen.texto(`$${c.A} + ${c.B} - ${c.cruce} = ${c.A + c.B - c.cruce}$ adentro`);
      // palillos
      c.hor.forEach((o, i) => T.ver(o, (i >> 1) < c.cuad));
      c.ver_.forEach((o, k) => T.ver(o, k <= c.cuad));
      c.etqPa.texto(`${c.cuad} ${c.cuad === 1 ? 'cuadrado' : 'cuadrados'}: $1 + 3 \\cdot ${c.cuad} = ${1 + 3 * c.cuad}$ palillos`);
      // escalera: 4, 10, 16… (sube 6)
      c.columnas.forEach((o, i) => { const v = 4 + 6 * i, hay = i < c.lugar; T.ver(o, hay); o.scale.y = v * 0.055; o.position.y = v * 0.0275; T.color(o, i === c.lugar - 1 ? 'd' : 'b'); });
      const top = c.columnas[c.lugar - 1];
      c.etqTop.obj = top; c.etqTop.off = [0, (4 + 6 * (c.lugar - 1)) * 0.0275 + 0.35, 0];
      c.etqTop.texto(String(4 + 6 * (c.lugar - 1)));
      c.etqCo.texto(`lugar ${c.lugar}: $4 + ${c.lugar - 1} \\cdot 6 = ${4 + 6 * (c.lugar - 1)}$`);
      // camino por mitades
      let x = 0;
      c.tramos.forEach((o, i) => { const l = 1 / 2 ** (i + 1), hay = i < c.pasos; T.ver(o, hay); if (hay) { o.scale.x = Math.max(0.01, l * 8 - 0.04); o.position.x = -4 + (x + l / 2) * 8; x += l; } });
      c.caminante.position.x = -4 + (1 - 1 / 2 ** c.pasos) * 8;
      c.etqCa.texto(c.pasos ? `$\\tfrac{${2 ** c.pasos - 1}}{${2 ** c.pasos}}$` : '0');
    }
    c.pinta = pinta;
    const todos = ['mus', 'fr', 'nc', 'ven', 'pal', 'esc', 'cam'];
    c.muestra = cual => todos.forEach(k => T.ver(c[k], k === cual));
    c.riel = enRiel; c.M = M; c.D = D;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-numeros-1': {
      1: {
        invita: 'En esta regla cada raya vale diez veces la anterior y la persona mide cerca de un metro. Arrastra la hormiga a su raya: mide unas milésimas de metro.',
        pon(T, c) {
          c.muestra('mus'); c.ex = 1; c.pinta(); T.camara([0, 5.5, 8], [0, 0.5, 0.2], 700);
          T.arrastra(c.hormiga, { eje: 'x', de: -7, a: 6, paso: 1, valor: 1, nombre: 'Raya de la hormiga', texto: v => `10 a la ${v}`, mapa: c.M, al: v => { c.ex = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ex === -3, bien: 'Una milésima de metro, 0.001, está tres saltos de × 10 por debajo del metro. En la misma regla caben un virus y una montaña.', resuelve(c) { c.ex = -3; c.pinta(); } },
      },
      3: {
        invita: 'Arriba hay dos quintos de una barra. La de abajo está partida en décimos: mueve el mando hasta cubrir lo mismo y lee el decimal.',
        pon(T, c) {
          c.muestra('fr'); c.k = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, -0.3], 700);
          T.arrastra(c.rf, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Décimos que tomas', texto: v => `${v} décimos`, mapa: v => c.riel(v, 0, 10), al: v => { c.k = v; c.pinta(); } });
        },
        meta: { cumple: c => c.k === 4, bien: 'Dos quintos son cuatro décimos: 0.4, o 40 de cada 100. Es el mismo número escrito de tres formas.', resuelve(c) { c.k = 4; c.pinta(); } },
      },
      7: {
        invita: 'El número es 7 200 000. Arrastra el punto hacia la izquierda, lugar por lugar, hasta dejar una sola cifra antes de él, y mira el exponente.',
        pon(T, c) {
          c.muestra('nc'); c.corre = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.6, -0.2], 700);
          T.arrastra(c.punto, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Lugares que corre el punto', texto: v => `${v} lugares`, mapa: v => c.D(6 - v) + 0.45, al: v => { c.corre = v; c.pinta(); } });
        },
        meta: { cumple: c => c.corre === 6, bien: 'Seis lugares: 7 200 000 = 7.2 · 10⁶. Adelante queda un número entre 1 y 10, y el exponente cuenta los lugares que corrió el punto.', resuelve(c) { c.corre = 6; c.pinta(); } },
      },
    },
    'icf-ma-numeros-2': {
      2: {
        invita: 'Hay 20 personas: 10 en A, 7 en B, y dentro de los círculos solo caben 13. Mueve el mando de los que están en los dos hasta que todo cuadre.',
        pon(T, c) {
          c.muestra('ven'); c.venn = 'cuenta'; c.A = 10; c.B = 7; c.total = 20; c.cruce = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 7, paso: 1, valor: 0, nombre: 'Personas en los dos', texto: v => `${v} en el centro`, mapa: v => c.riel(v, 0, 7), al: v => { c.cruce = v; c.pinta(); } });
        },
        meta: { cumple: c => c.A + c.B - c.cruce === 13, bien: 'Cuatro van al centro: quedan 6 solo en A, 3 solo en B y 7 afuera. Se llena del centro hacia afuera.', resuelve(c) { c.cruce = 4; c.pinta(); } },
      },
      4: {
        invita: 'Toca los grupos de fichas para encenderlos o apagarlos. Deja encendidos solo los que están en A o en B, sin dejar a nadie por fuera.',
        pon(T, c) { c.muestra('ven'); c.venn = 'luz'; c.luz = [false, false, false, false]; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700); },
        meta: { cumple: c => c.luz[0] && c.luz[1] && c.luz[2] && !c.luz[3], bien: 'Eso es la unión, A ∪ B: los que están en alguno de los dos. El centro solo, los dos a la vez, sería la intersección.', resuelve(c) { c.luz = [true, true, true, false]; c.pinta(); } },
      },
      6: {
        invita: 'Doce cantan y nueve bailan, y en total 16 personas hacen algo. Mueve el mando de los que hacen las dos cosas hasta que adentro haya 16.',
        pon(T, c) {
          c.muestra('ven'); c.venn = 'cuenta'; c.A = 12; c.B = 9; c.total = 0; c.cruce = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.3], 700);
          T.arrastra(c.rv, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Cantan y bailan', texto: v => `${v} en el centro`, mapa: v => c.riel(v, 0, 9), al: v => { c.cruce = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cruce === 5, bien: 'Cinco hacen las dos cosas: al sumar 12 + 9 = 21 se contaron dos veces. Se quitan una vez: 21 − 5 = 16.', resuelve(c) { c.cruce = 5; c.pinta(); } },
      },
    },
    'icf-ma-numeros-3': {
      0: {
        invita: 'Con palillos se arman cuadrados en fila, pegados. Mueve el mando para agregar cuadrados hasta usar exactamente 13 palillos.',
        pon(T, c) {
          c.muestra('pal'); c.cuad = 1; c.pinta(); T.camara([0, 7, 6.5], [0, 0.2, -0.4], 700);
          T.arrastra(c.rp, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Cuadrados', texto: v => `${v} cuadrados`, mapa: v => c.riel(v, 1, 6), al: v => { c.cuad = v; c.pinta(); } });
        },
        meta: { cumple: c => c.cuad === 4, bien: 'Cuatro cuadrados: el primero usa 4 y cada uno nuevo suma 3, porque comparte un lado. 1 + 3 · 4 = 13.', resuelve(c) { c.cuad = 4; c.pinta(); } },
      },
      2: {
        invita: 'Esta escalera empieza en 4 y cada columna sube 6. Mueve el mando para agregar columnas hasta la que mide 58 y cuenta los saltos que diste.',
        pon(T, c) {
          c.muestra('esc'); c.lugar = 1; c.pinta(); T.camara([0, 5.5, 9], [0, 1.4, -0.4], 700);
          T.arrastra(c.re, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Lugar', texto: v => `lugar ${v}`, mapa: v => c.riel(v, 1, 10), al: v => { c.lugar = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lugar === 10, bien: 'El 58 está en el lugar 10: desde el 4 se dieron 9 saltos de 6, uno menos que el lugar. 4 + 9 · 6 = 58.', resuelve(c) { c.lugar = 10; c.pinta(); } },
      },
      6: {
        invita: 'Cada paso recorre la mitad de lo que falta para llegar a la meta. Mueve el mando, paso a paso, hasta haber recorrido siete octavos del camino.',
        pon(T, c) {
          c.muestra('cam'); c.pasos = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.4, -0.2], 700);
          T.arrastra(c.rc, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Pasos', texto: v => `${v} pasos`, mapa: v => c.riel(v, 0, 6), al: v => { c.pasos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pasos === 3, bien: 'Un medio, tres cuartos, siete octavos: cada paso se acerca más a 1 sin pasarse nunca. Ese 1 es el límite.', resuelve(c) { c.pasos = 3; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-potencias.js
// Maqueta 3D del mundo «Potencias, Raíces y Plano» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la misma mesa: tapetes cuadrados de baldosas (cuadrado y raíz), una escalera de potencias de diez donde cada escalón
// multiplica por 10, y un plano cartesiano acostado sobre la mesa con un punto que se arrastra y dos espejos sobre los ejes.
// Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-potencias'] = {
  titulo: 'Tapetes de baldosas, escalera de potencias de diez y plano cartesiano en 3D: arrastra para girar, toca y mueve',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { tap: 'area', lado: 1, k: 1, e: 0, ea: 0, eb: 0, esc: 'sube', x: 0, y: 0, x0: 0, y0: 0, bx: 0, espejos: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);
    const menos = v => (v < 0 ? '−' + -v : String(v));

    // --- tapetes: uno grande (hasta 9 × 9), uno pequeño de lado 3 y un montón de 49 baldosas sueltas ---
    const tap = c.tap_ = T.grupo();
    const b = 0.34;
    c.grande = Array.from({ length: 81 }, () => T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'b', dentro: tap, redondo: 0.2 }));
    c.chico = T.grupo({ en: [-3.7, 0, -1], dentro: tap });
    for (let i = 0; i < 9; i++) T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'c', en: [((i % 3) - 1) * b, 0.06, (Math.floor(i / 3) - 1) * b], dentro: c.chico, redondo: 0.2 });
    T.etiqueta('lado 3', { obj: c.chico, off: [0, 0.4, 0.9], cls: 'num' });
    c.monton = Array.from({ length: 49 }, (_, i) => T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'gris', en: [2.8 + (i % 5) * 0.36, 0.06 + Math.floor(i / 25) * 0.12, -2.2 + (Math.floor(i / 5) % 5) * 0.36], dentro: tap, redondo: 0.2 }));
    c.etqTap = T.etiqueta('', { obj: ancla(tap, [-0.6, 0.4, 2]), cls: 'grande' });
    c.rt = riel(tap, 2.75);

    // --- escalera de potencias de diez: del 10^-3 al 10^6 ---
    const esc = c.esc_ = T.grupo();
    const E = e => -4.05 + (e + 3) * 0.9, H = e => 0.25 + (e + 3) * 0.28;
    for (let e = -3; e <= 6; e++) {
      const p = T.caja({ t: [0.86, H(e), 1.6], c: e === 0 ? 'a1' : e > 0 ? 'b' : 'a3', en: [E(e), H(e) / 2, -0.6], dentro: esc, redondo: 0.04 });
      if (e % 3 === 0) T.etiqueta(`$10^{${e}}$`, { obj: p, off: [0, H(e) / 2 + 0.05, 1.05], cls: 'num' });
    }
    const ficha = col => T.cilindro({ r: 0.26, h: 0.24, c: col, en: [E(0), H(0) + 0.12, -0.6], dentro: esc });
    c.fE = ficha('d');
    c.etqE = T.etiqueta('', { obj: c.fE, off: [0, 0.7, 0], cls: 'grande' });
    c.re1 = riel(esc, 1.8); c.re2 = riel(esc, 2.6);
    c.E = E; c.H = H;

    // --- plano cartesiano acostado: x a la derecha, y hacia el fondo (0.7 por unidad) ---
    const pla = c.pla = T.grupo();
    const s = 0.7, PX = x => x * s, PZ = y => -y * s;
    c.PX = PX; c.PZ = PZ;
    T.plano({ t: [7.6, 6], c: 'n1', en: [0, 0.01, 0], dentro: pla });
    for (let x = -5; x <= 5; x++) if (x) T.caja({ t: [0.015, 0.01, 5.6], c: 'gris', en: [PX(x), 0.02, 0], dentro: pla, sombra: false, opac: 0.4 });
    for (let y = -4; y <= 4; y++) if (y) T.caja({ t: [7.2, 0.01, 0.015], c: 'gris', en: [0, 0.02, PZ(y)], dentro: pla, sombra: false, opac: 0.4 });
    T.flecha([PX(-5.3), 0.03, 0], [PX(5.5), 0.03, 0], { c: 'blanco', r: 0.03, punta: 0.3, dentro: pla });
    T.flecha([0, 0.03, PZ(-4.2)], [0, 0.03, PZ(4.3)], { c: 'blanco', r: 0.03, punta: 0.3, dentro: pla });
    T.etiqueta('x', { obj: ancla(pla, [PX(5.6), 0.1, 0.3]), cls: 'eje' });
    T.etiqueta('y', { obj: ancla(pla, [0.3, 0.1, PZ(4.4)]), cls: 'eje' });
    [[-4, 0], [4, 0], [0, -3], [0, 3]].forEach(([x, y]) => T.etiqueta(menos(x || y), { obj: ancla(pla, [PX(x) + (x ? 0 : -0.35), 0.05, PZ(y) + (x ? 0.35 : 0)]), cls: 'num' }));
    // la barra de la altura (se arrastra hacia el fondo o hacia acá) y el punto sobre ella (se arrastra de lado)
    c.fila = T.grupo({ dentro: pla });
    c.barra = T.caja({ t: [7.4, 0.06, 0.22], c: 'c', en: [0, 0.06, 0], opac: 0.55, dentro: c.fila, redondo: 0.3 });
    c.P = T.esfera({ r: 0.24, c: 'd', en: [0, 0.3, 0], dentro: c.fila });
    c.etqP = T.etiqueta('', { obj: c.P, off: [0, 0.6, 0], cls: 'grande' });
    c.fantasma = T.esfera({ r: 0.2, c: 'gris', en: [0, 0.25, 0], opac: 0.45, dentro: pla });
    // espejos de pie sobre los ejes
    c.espY = T.caja({ t: [0.06, 0.9, 5.6], c: 'b1', en: [0, 0.45, 0], opac: 0.3, dentro: pla });
    c.espX = T.caja({ t: [7.4, 0.9, 0.06], c: 'b1', en: [0, 0.45, 0], opac: 0.3, dentro: pla });
    T.toca(c.espY, () => { if (c.modoP !== 'espejo') return; c.x = -c.x; c.espejos++; c.pinta(); T.dice('El espejo del eje y cambia el signo de la x.'); });
    T.toca(c.espX, () => { if (c.modoP !== 'espejo') return; c.y = -c.y; c.espejos++; c.pinta(); T.dice('El espejo del eje x cambia el signo de la y.'); });
    // distancia en una misma línea: el punto fijo A y dos tramos (hasta el cero y desde el cero)
    c.A = T.esfera({ r: 0.22, c: 'a', en: [PX(-3), 0.3, PZ(-1)], dentro: pla });
    c.etqA = T.etiqueta('$-3$', { obj: c.A, off: [0, 0.6, 0], cls: 'num' });
    c.trA = T.caja({ t: [1, 0.08, 0.16], c: 'a1', en: [0, 0.12, PZ(-1)], dentro: pla, redondo: 0.3 });
    c.trB = T.caja({ t: [1, 0.08, 0.16], c: 'd', en: [0, 0.12, PZ(-1)], dentro: pla, redondo: 0.3 });
    c.etqDist = T.etiqueta('', { obj: ancla(pla, [0, 1.6, PZ(-1)]), cls: 'grande' });

    function pinta() {
      // tapetes
      const n = c.tap === 'crece' ? 3 * c.k : c.lado, x0 = c.tap === 'crece' ? 0.9 : -1.2;
      c.grande.forEach((o, i) => { const f = Math.floor(i / 9), j = i % 9, hay = f < n && j < n; T.ver(o, hay); if (hay) o.position.set(x0 + (j - (n - 1) / 2) * b, 0.06, -0.9 + (f - (n - 1) / 2) * b); });
      T.ver(c.chico, c.tap === 'crece');
      const usa = Math.min(49, n * n);
      c.monton.forEach((o, i) => T.ver(o, c.tap === 'raiz' && i < 49 - usa));
      if (c.tap === 'area') c.etqTap.texto(`$${n}^2 = ${n} \\cdot ${n} = ${n * n}$`);
      else if (c.tap === 'raiz') c.etqTap.texto(n * n === 49 ? '$7 \\cdot 7 = 49$: no sobra ninguna' : n * n < 49 ? `lado ${n}: ${n * n}, sobran ${49 - n * n}` : `lado ${n}: ${n * n}, faltan ${n * n - 49}`);
      else c.etqTap.texto(`lado × ${c.k}: $${n * n} = ${c.k * c.k} \\cdot 9$`);
      // escalera
      const e = c.esc === 'multiplica' ? c.ea + c.eb : c.e;
      c.fE.position.set(E(e), H(e) + 0.12, -0.6);
      const val = e >= 0 ? '1' + '0'.repeat(e) : '0.' + '0'.repeat(-e - 1) + '1';
      const grupos = e >= 4 ? val.replace(/\B(?=(\d{3})+$)/g, '\\,') : val;
      c.etqE.texto(c.esc === 'multiplica' ? `$10^{${c.ea}} \\cdot 10^{${c.eb}} = 10^{${e}} = ${grupos}$` : `$10^{${e}} = ${grupos}$`);
      // plano
      c.fila.position.z = PZ(c.y); c.P.position.x = PX(c.x);
      c.etqP.texto(`$(${c.x}, ${c.y})$`);
      c.fantasma.position.set(PX(c.x0), 0.25, PZ(c.y0));
      T.ver(c.fantasma, c.modoP === 'mueve');
      T.ver(c.espX, c.modoP === 'espejo'); T.ver(c.espY, c.modoP === 'espejo');
      const dist = c.modoP === 'dist';
      [c.A, c.trA, c.trB].forEach(o => T.ver(o, dist));
      if (dist) {
        const a = -3, xb = c.x, izq = Math.min(0, xb) - a, der = Math.max(0, xb);
        c.trA.scale.x = Math.max(0.01, PX(Math.min(0, xb)) - PX(a)); c.trA.position.x = (PX(a) + PX(Math.min(0, xb))) / 2;
        c.trB.scale.x = Math.max(0.01, PX(der)); c.trB.position.x = PX(der) / 2; T.ver(c.trB, xb > 0);
        c.etqDist.texto(xb > 0 ? `$${izq} + ${der} = ${xb - a}$ pasos` : `$${xb - a}$ pasos`);
      } else c.etqDist.texto('');
    }
    c.pinta = pinta;
    const todos = { tap: 'tap_', esc: 'esc_', pla: 'pla' };
    c.muestra = cual => Object.entries(todos).forEach(([k, g]) => T.ver(c[g], k === cual));
    c.riel = enRiel;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-potencias-1': {
      3: {
        invita: 'Mueve el mando del lado para armar tapetes cuadrados de baldosas y busca el que tiene 25 cuadritos. ¿Cuánto mide su lado?',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'area'; c.lado = 1; c.pinta(); T.camara([0, 8, 6], [-0.6, 0, -0.4], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Lado del tapete', texto: v => `lado ${v}`, mapa: v => c.riel(v, 1, 9), al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lado === 5, bien: 'Cinco filas de cinco: 5² = 5 · 5 = 25, no 5 · 2. Elevar al cuadrado es multiplicar el número por sí mismo.', resuelve(c) { c.lado = 5; c.pinta(); } },
      },
      8: {
        invita: 'Un tapete cuadrado debe usar las 49 baldosas sueltas. Mueve el mando del lado, probando, hasta que no sobre ni falte ninguna.',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'raiz'; c.lado = 4; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.4], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 9, paso: 1, valor: 4, nombre: 'Lado del tapete', texto: v => `lado ${v}`, mapa: v => c.riel(v, 1, 9), al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lado === 7, bien: 'Con lado 7 caben justo las 49: 7 · 7 = 49. Por eso la raíz de 49 es 7; la raíz da el área y pregunta por el lado.', resuelve(c) { c.lado = 7; c.pinta(); } },
      },
      26: {
        invita: 'El tapete pequeño tiene lado 3. Mueve el mando para multiplicar el lado del grande por 2 y luego por 3. ¿Cuántos tapetes pequeños caben en el grande?',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'crece'; c.k = 1; c.pinta(); T.camara([0, 8, 6], [-0.4, 0, -0.6], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Lado multiplicado por', texto: v => `× ${v}`, mapa: v => c.riel(v, 1, 3), al: v => { c.k = v; c.pinta(); } });
        },
        meta: { cumple: c => c.k === 3, bien: 'Lado por 3 da área por 9: 81 cuadritos son 9 tapetes pequeños. Con lado por 2 eran 4. El área crece por el número al cuadrado.', resuelve(c) { c.k = 3; c.pinta(); } },
      },
    },
    'icf-ma-potencias-2': {
      3: {
        invita: 'Cada escalón multiplica por 10. Arrastra la ficha desde el 1 hacia arriba hasta el escalón que vale un millón, y mira cuántos ceros lleva.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'sube'; c.e = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, -0.4], 700);
          T.arrastra(c.fE, { eje: 'x', de: -3, a: 6, paso: 1, valor: 0, nombre: 'Escalón', texto: v => `10 a la ${v}`, mapa: c.E, al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === 6, bien: 'Seis escalones: 10⁶ = 1 000 000, un uno con seis ceros. El exponente cuenta los ceros sin tener que contarlos.', resuelve(c) { c.e = 6; c.pinta(); } },
      },
      7: {
        invita: 'Ahora multiplica 100 por 1 000: lleva un mando hasta 100 y el otro hasta 1 000, y mira a qué escalón sube la ficha del producto.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'multiplica'; c.ea = 0; c.eb = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, -0.2], 700);
          T.arrastra(c.re1, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Primer factor', texto: v => '1' + '0'.repeat(v), mapa: v => c.riel(v, 0, 3), al: v => { c.ea = v; c.pinta(); } });
          T.arrastra(c.re2, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Segundo factor', texto: v => '1' + '0'.repeat(v), mapa: v => c.riel(v, 0, 3), al: v => { c.eb = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ea + c.eb === 5 && c.ea * c.eb === 6, bien: 'Dos ceros y tres ceros se juntan: 10² · 10³ = 10⁵ = 100 000. Al multiplicar potencias de diez se suman los exponentes.', resuelve(c) { c.ea = 2; c.eb = 3; c.pinta(); } },
      },
      13: {
        invita: 'Bajar un escalón divide entre 10. Arrastra la ficha desde el 1 hacia abajo hasta una milésima y mira hacia dónde corre el punto.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'sube'; c.e = 0; c.pinta(); T.camara([-1.5, 5, 8.5], [-1.2, 0.8, -0.4], 700);
          T.arrastra(c.fE, { eje: 'x', de: -3, a: 6, paso: 1, valor: 0, nombre: 'Escalón', texto: v => `10 a la ${v}`, mapa: c.E, al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === -3, bien: 'Tres escalones abajo: 10⁻³ = 0.001, el punto corrió tres lugares a la izquierda. Un milímetro es una milésima de metro.', resuelve(c) { c.e = -3; c.pinta(); } },
      },
    },
    'icf-ma-potencias-3': {
      3: {
        invita: 'Lleva el punto a (3, 2): arrastra la barra clara hacia el fondo para escoger la altura y el punto sobre ella para ir de lado.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'ubica'; c.x = 0; c.y = 0; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -5, a: 5, paso: 1, valor: 0, nombre: 'x del punto', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
          T.arrastra(c.fila, { eje: 'z', de: -4, a: 4, paso: 1, valor: 0, nombre: 'y del punto', texto: v => `y = ${v}`, mapa: c.PZ, al: v => { c.y = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 3 && c.y === 2, bien: 'Primero 3 a la derecha y después 2 hacia arriba: (3, 2). El orden importa: (2, 3) es otro lugar.', resuelve(c) { c.x = 3; c.y = 2; c.pinta(); } },
      },
      8: {
        invita: 'La ficha está en (−2, 4). Muévela 5 a la derecha y después 3 hacia abajo, y mira qué le pasa a cada número del par.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'mueve'; c.x0 = -2; c.y0 = 4; c.x = -2; c.y = 4; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -5, a: 5, paso: 1, valor: -2, nombre: 'x del punto', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
          T.arrastra(c.fila, { eje: 'z', de: -4, a: 4, paso: 1, valor: 4, nombre: 'y del punto', texto: v => `y = ${v}`, mapa: c.PZ, al: v => { c.y = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 3 && c.y === 1, bien: 'Llegó a (3, 1): a la x se le sumaron 5 y a la y se le restaron 3. Derecha y arriba suman; izquierda y abajo restan.', resuelve(c) { c.x = 3; c.y = 1; c.pinta(); } },
      },
      12: {
        invita: 'Sobre los ejes hay dos espejos. Toca un espejo para reflejar el punto, y úsalos hasta llevarlo a la parte de abajo a la izquierda. Mira qué signo cambia.',
        pon(T, c) { c.muestra('pla'); c.modoP = 'espejo'; c.x = 3; c.y = 2; c.espejos = 0; c.pinta(); T.camara([2, 8, 6], [0, 0, -0.3], 700); },
        meta: { cumple: c => c.x < 0 && c.y < 0, bien: 'El espejo del eje y cambia el signo de la x y el del eje x, el de la y: (3, 2) terminó en (−3, −2).', resuelve(c) { c.x = -3; c.y = -2; c.espejos = 2; c.pinta(); } },
      },
      20: {
        invita: 'Los dos puntos están a la misma altura, y = −1. Arrastra el punto verde de lado hasta que quede a 7 pasos del punto azul.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'dist'; c.x = -1; c.y = -1; c.pinta(); T.camara([0, 7.5, 6.5], [0, 0, 0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -2, a: 5, paso: 1, valor: -1, nombre: 'x del punto verde', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 4, bien: 'Del −3 al cero hay 3 pasos y del cero al 4 otros 4: 7. La cuenta es 4 − (−3) = 7; hacer 4 − 3 olvida el tramo al otro lado del cero.', resuelve(c) { c.x = 4; c.pinta(); } },
      },
    },
  },
};
;
//#archivo js/tres-icf-ma-proporcion.js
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
