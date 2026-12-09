// Maqueta 3D del mundo «Economía» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: una gráfica de oferta y demanda parada sobre la mesa (el precio es un punto que se mueve) y barras de ingreso
// con su impuesto. Lección 2: un billete frente a una canasta, dos barras de precio y un banco con su tasa de interés.
// Lección 3: dos países con un barco y la aduana, una cadena de cinco paradas para armar un celular y un tratado.
// Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  const miles = n => Math.round(n).toLocaleString('es-CO').replace(/[.,]/g, ' ');

  // Gráfica de mercado en el plano z = −0.5: cantidad de 0 a 8 (x) y precio de 0 a 10 (y).
  // Demanda: P = 9 − Q + d. Oferta: P = 1 + Q + s (s > 0: hay menos oferta). Equilibrio: Q = (8 + d − s)/2.
  const X = q => -3.6 + q * 0.8, Y = p => 0.2 + p * 0.33, Z = -0.5;
  const mercado = (T, c) => {
    T.flecha([X(0), Y(0), Z], [X(8.6), Y(0), Z], { c: 'gris', r: 0.025, punta: 0.3 });
    T.flecha([X(0), Y(0), Z], [X(0), Y(10.4), Z], { c: 'gris', r: 0.025, punta: 0.3 });
    T.etiqueta('cantidad', { en: [X(8.4), Y(0) - 0.35, Z], cls: 'eje' });
    T.etiqueta('precio (miles)', { en: [X(0), Y(10.9), Z], cls: 'eje' });
    const punto = T.esfera({ r: 0.2, c: 'blanco', en: [X(4), Y(5), Z] });
    const lee = T.etiqueta('', { obj: punto, off: [1.3, 0.5, 0], cls: 'grande' });
    let piezas = [], rotulos = [];
    c.pintaM = () => {
      piezas.forEach(o => T.quita(o)); rotulos.forEach(e => e.quita());
      const dem = [], ofe = [];
      for (let q = 0; q <= 8; q += 0.5) { const pd = 9 - q + c.d, po = 1 + q + c.s; if (pd >= 0 && pd <= 10.5) dem.push([X(q), Y(pd), Z]); if (po >= 0 && po <= 10.5) ofe.push([X(q), Y(po), Z]); }
      piezas = [T.linea(dem, { r: 0.05, c: 'a' }), T.linea(ofe, { r: 0.05, c: 'c' })];
      rotulos = [T.etiqueta('demanda', { en: dem[dem.length - 1], cls: 'num' }), T.etiqueta('oferta', { en: ofe[ofe.length - 1], cls: 'num' })];
      const q = (8 + c.d - c.s) / 2; c.P = 9 - q + c.d;
      T.anima(punto, { en: [X(q), Y(c.P), Z] }, 350);
      lee.texto(`precio: ${c.P} mil`);
    };
  };

  TRES.escenas['icf-sc-economia'] = {
    titulo: 'Mercado, precios y comercio en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { s: 0, d: 0, P: 5, vistos: {}, inf: 0, nuevo: 0, tasa: 4, viajes: {}, rota: -1, probo: false, arancel: 20 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-sc-economia-1': {
        2: {
          invita: 'El punto blanco es el precio del kilo de papa en la plaza. Mueve el mando de la cosecha y busca cómo hacer que el precio suba a 7 mil.',
          pon(T, c) {
            c.s = 0; c.d = 0; mercado(T, c);
            const m = T.esfera({ r: 0.2, c: 'c', en: [X(9.5), Y(1), Z] });
            T.camara([0, 3.8, 9.5], [0, 1.8, -0.5], 700);
            T.arrastra(m, { eje: 'y', de: -2, a: 4, paso: 2, valor: 0, nombre: 'Cosecha', texto: v => (v > 0 ? 'se dañó: menos papa' : v < 0 ? 'muy buena: más papa' : 'normal'), mapa: v => Y(5 + v), al: v => { c.s = v; c.pintaM(); } });
            c.pintaM();
          },
          meta: { cumple: c => c.P === 7, bien: 'Con la cosecha dañada hay menos papa para vender: la oferta se corre y el precio sube a 7 mil. Menos oferta, precio más alto.', resuelve(c) { c.s = 4; c.pintaM?.(); } },
        },
        12: {
          invita: 'Ana gana un millón al mes y Luis cinco millones. Toca el interruptor para cambiar de impuesto y compara qué parte de su ingreso se lleva a cada uno, no solo cuántos pesos.',
          pon(T, c) {
            c.vistos = {};
            const ingreso = [1000000, 5000000], tipos = [[100000, 100000], [20000, 500000]];
            const nombres = ['igual para todos: lo que pagan al comprar', 'según lo que gana cada uno'];
            const altoI = v => v / 5000000 * 3.2;
            ingreso.forEach((v, k) => {
              const x = k ? 1.6 : -1.6;
              T.caja({ t: [1.2, altoI(v), 1.2], c: 'a', en: [x, altoI(v) / 2, -0.4], redondo: 0.1 });
              persona(T, [x, 0, 1.1], k ? 'c' : 'b');
              T.etiqueta(k ? 'Luis · 5 millones' : 'Ana · 1 millón', { en: [x, 0.1, 1.9], cls: 'num' });
            });
            const lee = T.etiqueta('', { en: [0, 4.4, -0.4], cls: 'grande' });
            let tajadas = [], tipo = 0;
            const pinta = () => {
              c.vistos[tipo] = true;
              tajadas.forEach(o => o.quita ? o.quita() : T.quita(o)); tajadas = [];
              tipos[tipo].forEach((imp, k) => {
                const x = k ? 1.6 : -1.6, h = Math.max(0.06, altoI(imp)), top = altoI(ingreso[k]);
                tajadas.push(T.caja({ t: [1.3, h, 1.3], c: 'd', en: [x, top - h / 2, -0.4], opac: 0.95 }));
                tajadas.push(T.etiqueta(`${miles(imp)} · ${Math.round(imp / ingreso[k] * 100)} %`, { en: [x + (k ? 1.4 : -1.4), top, -0.4] }));
              });
              lee.texto(`impuesto ${nombres[tipo]}`);
            };
            const llave = T.caja({ t: [0.8, 0.3, 0.5], c: 'blanco', en: [4, 0.15, 1.6], redondo: 0.3 });
            T.etiqueta('interruptor', { obj: llave, off: [0, 0.5, 0] });
            T.toca(llave, () => { tipo = 1 - tipo; T.anima(llave, { rot: [0, tipo ? 1.2 : 0, 0] }, 300); pinta(); });
            pinta();
            T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => !!(c.vistos[0] && c.vistos[1]), bien: 'Pagar lo mismo en pesos le quita a Ana el 10 % y a Luis el 2 %: es regresivo. Si quien más tiene pone una parte mayor de lo que gana, es progresivo.', resuelve(c) { c.vistos = { 0: true, 1: true }; } },
        },
        18: {
          invita: 'Llegó una sequía y, al tiempo, muchos turistas que compran cebolla. Mueve los dos mandos, oferta y demanda, y busca la combinación que lleva el precio a 7 mil.',
          pon(T, c) {
            c.s = 0; c.d = 0; mercado(T, c);
            const ms = T.esfera({ r: 0.2, c: 'c', en: [X(9.3), Y(5), Z] }), md = T.esfera({ r: 0.2, c: 'a', en: [X(10.1), Y(5), Z] });
            T.camara([0.5, 3.8, 9.5], [0.4, 1.8, -0.5], 700);
            T.arrastra(ms, { eje: 'y', de: -2, a: 2, paso: 2, valor: 0, nombre: 'Oferta', texto: v => (v > 0 ? 'baja (sequía)' : v < 0 ? 'sube' : 'normal'), mapa: v => Y(5 + v), al: v => { c.s = v; c.pintaM(); } });
            T.arrastra(md, { eje: 'y', de: -2, a: 2, paso: 2, valor: 0, nombre: 'Demanda', texto: v => (v > 0 ? 'sube (turistas)' : v < 0 ? 'baja' : 'normal'), mapa: v => Y(5 + v), al: v => { c.d = v; c.pintaM(); } });
            c.pintaM();
          },
          meta: { cumple: c => c.P === 7, bien: 'Menos oferta y más demanda empujan al mismo lado: el precio sube con seguridad. Si se opusieran, dependería de cuál pesa más.', resuelve(c) { c.s = 2; c.d = 2; c.pintaM?.(); } },
        },
      },
      'icf-sc-economia-2': {
        0: {
          invita: 'Tienes un billete de 15 000 pesos y un mercado de cinco cosas. Sube la inflación con el mando hasta que el mismo mercado cueste 18 000 y mira cuántas cosas alcanzas a llevar.',
          pon(T, c) {
            c.inf = 0;
            const billete = T.caja({ t: [1.8, 0.06, 0.9], c: 'c', en: [-3.4, 0.05, 0.6], redondo: 0.2 });
            T.etiqueta('billete de 15 000', { obj: billete, off: [0, 0.4, 0] });
            const cosas = [0, 1, 2, 3, 4].map(k => T.caja({ t: [0.7, 0.7, 0.7], c: ['a', 'b', 'c', 'd', 'a1'][k], en: [-1 + k * 1, 0.35, -0.6], redondo: 0.25 }));
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1, 0.2, 2] });
            const lee = T.etiqueta('', { en: [0.8, 2.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const precio = 3000 * (1 + c.inf / 100), alcanza = Math.floor(15000 / precio + 1e-9);
              cosas.forEach((o, k) => { T.anima(o, { opac: k < alcanza ? 1 : 0.18 }, 300); });
              lee.texto(`mercado: ${miles(precio * 5)} · con 15 000 llevas ${alcanza} de 5`);
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 40, paso: 10, valor: 0, nombre: 'Inflación', texto: v => `${v} %`, mapa: v => -1 + v * 0.1, al: v => { c.inf = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.inf === 20, bien: 'De 15 000 a 18 000 el mercado subió un 20 %: con el mismo billete ya no llevas cinco cosas sino cuatro. El dinero rinde menos.', resuelve(c) { c.inf = 20; c.pintaL?.(); } },
        },
        6: {
          invita: 'Un almuerzo costaba 8 000 pesos. Arrastra la barra del precio nuevo y busca el precio con el que subió exactamente un 25 %.',
          pon(T, c) {
            c.nuevo = 8500;
            const H = p => p / 12000 * 3.4;
            const antes = T.caja({ t: [1.2, H(8000), 1.2], c: 'a', en: [-1.4, H(8000) / 2, -0.4], redondo: 0.1 });
            T.etiqueta('antes · 8 000', { obj: antes, off: [0, H(8000) / 2 + 0.35, 0] });
            const tope = T.esfera({ r: 0.2, c: 'blanco', en: [1.4, H(8500), 0.3] });
            const lee = T.etiqueta('', { en: [0, 4.3, -0.4], cls: 'grande' });
            const otra = T.etiqueta('', { en: [0, 3.7, -0.4] });
            let barra = null, sube = null;
            c.pct = () => Math.round((c.nuevo - 8000) / 8000 * 1000) / 10;
            c.pintaL = () => {
              [barra, sube].forEach(o => o && T.quita(o));
              barra = T.caja({ t: [1.2, H(8000), 1.2], c: 'a1', en: [1.4, H(8000) / 2, -0.4], redondo: 0.1 });
              const d = c.nuevo - 8000;
              if (d > 0) sube = T.caja({ t: [1.2, H(d), 1.2], c: 'd', en: [1.4, H(8000) + H(d) / 2, -0.4] });
              lee.texto(`subió ${miles(d)} · ${miles(d)} ÷ 8 000 = ${String(c.pct()).replace('.', ',')} %`);
              otra.texto(`(si divides entre el precio nuevo: ${String(Math.round(d / c.nuevo * 1000) / 10).replace('.', ',')} %)`);
            };
            T.camara([0, 4, 8.5], [0, 1.7, 0], 700);
            T.arrastra(tope, { eje: 'y', de: 8000, a: 12000, paso: 500, valor: 8500, nombre: 'Precio nuevo', texto: v => miles(v), mapa: H, al: v => { c.nuevo = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.nuevo === 10000, bien: 'Subió 2 000 sobre los 8 000 de antes: 2 000 ÷ 8 000 = 0,25, un 25 %. Siempre se divide entre el precio de antes.', resuelve(c) { c.nuevo = 10000; c.pintaL?.(); } },
        },
        8: {
          invita: 'Los precios suben muy rápido. Sube la tasa de interés del banco con el mando y mira qué les pasa a los créditos, a las compras y al empleo.',
          pon(T, c) {
            c.tasa = 4;
            const banco = T.grupo({ en: [-3.2, 0, -1] });
            T.caja({ t: [1.8, 0.2, 1.2], c: 'n1', en: [0, 0.1, 0], dentro: banco });
            [-0.6, 0, 0.6].forEach(x => T.cilindro({ r: 0.09, h: 0.9, c: 'blanco', en: [x, 0.65, 0], dentro: banco }));
            T.cono({ r: 1.05, h: 0.45, c: 'n1', en: [0, 1.32, 0], dentro: banco });
            T.etiqueta('banco', { obj: banco, off: [0, 2, 0] });
            const fila = [0, 1, 2, 3, 4, 5].map(k => persona(T, [-1.6 + k * 0.6, 0, -1], 'b'));
            const barras = [['compras', 'a'], ['subida de precios', 'd'], ['empleo', 'c']].map(([n, col], k) => {
              const b = T.caja({ t: [0.9, 1, 0.9], c: col, en: [1.4 + k * 1.3, 0.5, 1.2], redondo: 0.1 });
              b.userData.e = T.etiqueta(n, { en: [1.4 + k * 1.3, 0.1, 2], cls: 'num' });
              return b;
            });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3.2, 0.2, 1.6] });
            const lee = T.etiqueta('', { en: [0, 3.4, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const k = (c.tasa - 2) / 12;   // 0 con tasa baja, 1 con tasa alta
              fila.forEach((p, j) => T.anima(p, { opac: j < Math.round(6 - k * 5) ? 1 : 0.15 }, 300));
              [2.6 - k * 1.6, 2.8 - k * 2.2, 2.4 - k * 1.1].forEach((h, j) => T.anima(barras[j], { esc: [1, h, 1], en: [barras[j].position.x, h / 2, 1.2] }, 350));
              lee.texto(`tasa ${c.tasa} % · ${k < 0.4 ? 'crédito barato: mucha gente pide prestado' : k < 0.8 ? 'el crédito se encarece' : 'crédito caro: la gente aplaza compras'}`);
            };
            T.camara([0, 5, 8.5], [0, 0.9, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 2, a: 14, paso: 2, valor: 4, nombre: 'Tasa de interés', texto: v => `${v} %`, mapa: v => -4.2 + v * 0.18, al: v => { c.tasa = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.tasa >= 12, bien: 'Con la tasa alta el crédito se encarece, la gente aplaza compras y los precios suben más despacio. El costo: también se frenan el empleo y los negocios.', resuelve(c) { c.tasa = 12; c.pintaL?.(); } },
        },
      },
      'icf-sc-economia-3': {
        0: {
          invita: 'Toca el saco de café y después la caja de celulares. Mira hacia dónde viaja el barco en cada caso y en qué puerto le cobran al entrar.',
          pon(T, c) {
            c.viajes = {};
            const co = T.caja({ t: [3, 0.4, 3.6], c: 'c', en: [-3.4, 0.2, 0], redondo: 0.15 }), otro = T.caja({ t: [3, 0.4, 3.6], c: 'a', en: [3.4, 0.2, 0], redondo: 0.15 });
            T.etiqueta('Colombia', { obj: co, off: [0, 0.4, 2.1] }); T.etiqueta('otro país', { obj: otro, off: [0, 0.4, 2.1] });
            const aduanas = [-1.75, 1.75].map(x => T.caja({ t: [0.2, 1.1, 0.9], c: 'gris', en: [x, 0.55, 0], redondo: 0.2 }));
            const barco = T.grupo({ en: [0, 0, 0] });
            T.caja({ t: [1.1, 0.3, 0.6], c: 'blanco', en: [0, 0.15, 0], dentro: barco, redondo: 0.4 });
            T.caja({ t: [0.4, 0.3, 0.4], c: 'gris', en: [0, 0.45, 0], dentro: barco });
            const cafe = T.cilindro({ r: 0.35, h: 0.6, c: 'n1', en: [-3.8, 0.7, -0.6] });
            const cel = T.caja({ t: [0.6, 0.4, 0.6], c: 'b', en: [3.8, 0.6, -0.6], redondo: 0.2 });
            T.etiqueta('café', { obj: cafe, off: [0, 0.6, 0] }); T.etiqueta('celulares', { obj: cel, off: [0, 0.6, 0] });
            const viaje = (de, a, aduana, txt, k) => {
              c.viajes[k] = true; barco.position.set(de, 0, 0);
              T.anima(barco, { en: [a, 0, 0] }, 1600);
              T.brillo(aduanas[0], false); T.brillo(aduanas[1], false); T.brillo(aduanas[aduana], true, 'oro');
              T.dice(txt);
            };
            T.toca(cafe, () => viaje(-1.2, 1.2, 1, 'Colombia le vende café al otro país: exporta. El arancel lo cobra el país donde entra.', 'ex'));
            T.toca(cel, () => viaje(1.2, -1.2, 0, 'Colombia le compra celulares al otro país: importa. Al entrar, aquí se cobra el arancel.', 'im'));
            T.camara([0, 6.5, 7.5], [0, 0.4, 0], 700);
          },
          meta: { cumple: c => !!(c.viajes.ex && c.viajes.im), bien: 'Vender café afuera es exportar; comprar celulares afuera es importar. El arancel es un impuesto a lo que entra de afuera.', resuelve(c) { c.viajes = { ex: true, im: true }; } },
        },
        4: {
          invita: 'Un celular pasa por cinco paradas en distintos países antes de llegar a la tienda. Toca una parada para detenerla, mira qué le pasa a todo el camino y tócala otra vez para repararla.',
          pon(T, c) {
            c.rota = -1; c.probo = false;
            const nombres = ['diseño', 'chips', 'minerales de la batería', 'armado', 'tienda'];
            const pos = nombres.map((_, k) => [-4 + k * 2, 0, Math.sin(k * 0.9) * 1.2 - 0.3]);
            T.tubo(pos.map(([x, , z]) => [x, 0.05, z]), { r: 0.05, c: 'n1' });
            const paradas = nombres.map((n, k) => {
              const p = T.cilindro({ r: 0.5, h: 0.35, c: 'a', en: [pos[k][0], 0.18, pos[k][2]] });
              T.etiqueta(n, { obj: p, off: [0, 0.6, 0.6] });
              T.toca(p, () => {
                c.probo = true; c.rota = c.rota === k ? -1 : k;
                paradas.forEach((o, j) => T.color(o, j === c.rota ? 'bad' : 'a'));
                T.dice(c.rota < 0 ? 'Reparada: el camino vuelve a correr.' : `Se detuvo la parada de ${n}: todo lo que viene después espera.`);
              });
              return p;
            });
            const lee = T.etiqueta('', { en: [0, 2.8, -1.2], cls: 'grande' });
            let u = 0, antes = 0;
            const caja = T.caja({ t: [0.4, 0.3, 0.4], c: 'd', en: pos[0], redondo: 0.3 });
            T.cada(t => {
              const dt = Math.min(0.05, t - antes || 0); antes = t;
              const limite = c.rota < 0 ? 4.999 : c.rota;
              u = Math.min(limite, u + dt * 0.6); if (c.rota < 0 && u >= 4.99) u = 0;
              const i = Math.floor(u), f = u - i, a = pos[i], b = pos[Math.min(4, i + 1)];
              caja.position.set(a[0] + (b[0] - a[0]) * f, 0.6, a[2] + (b[2] - a[2]) * f);
              lee.texto(c.rota < 0 ? 'el celular avanza hacia la tienda' : 'retraso: el celular no llega');
            });
            T.camara([0, 6.5, 7.5], [0, 0.4, 0], 700);
          },
          meta: { cumple: c => c.probo && c.rota < 0, bien: 'Si una sola parada falla, el celular se retrasa en todo el mundo. Por eso se dice que está hecho en el mundo, aunque la caja nombre un solo país.', resuelve(c) { c.probo = true; c.rota = -1; } },
        },
        10: {
          invita: 'Con el tratado, los dos países bajan sus aranceles. Arrastra el mando hasta cero y mira quién gana y quién pierde ventas a cada lado.',
          pon(T, c) {
            c.arancel = 20;
            const H = v => v / 140 * 3;
            const bloques = [['zapato importado', 'a', -3], ['zapato hecho aquí', 'c', -1.4], ['café en el otro país', 'd', 1.8]].map(([n, col, x]) => {
              const b = T.caja({ t: [1.1, 1, 1.1], c: col, en: [x, 0.5, -0.4], redondo: 0.1 });
              b.userData.e = T.etiqueta(n, { en: [x, 0.1, 0.6], cls: 'num' });
              b.userData.v = T.etiqueta('', { obj: b, off: [0, 0.2, 0.7] });
              return b;
            });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.2, 2.2] });
            const lee = T.etiqueta('', { en: [0, 3.9, -0.6], cls: 'grande' });
            c.pintaL = () => {
              const pi = 100 * (1 + c.arancel / 100), pl = 110;
              const ventasLocal = pi > pl ? 100 : pi === pl ? 60 : 25, ventasCafe = 140 - c.arancel * 2.5;
              [[pi, `precio ${pi}`], [pl * ventasLocal / 100, `vende ${ventasLocal} %`], [ventasCafe, `se venden ${Math.round(ventasCafe)}`]].forEach(([h, t], k) => {
                T.anima(bloques[k], { esc: [1, H(h), 1], en: [bloques[k].position.x, H(h) / 2, -0.4] }, 350);
                bloques[k].userData.v.texto(t);
              });
              lee.texto(`arancel ${c.arancel} % · ${c.arancel <= 5 ? 'lo importado llega más barato que lo de aquí' : 'lo importado sigue caro'}`);
            };
            T.camara([0, 4.5, 8.5], [0, 1.3, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 20, nombre: 'Arancel', texto: v => `${v} %`, mapa: v => -1.5 + v * 0.15, al: v => { c.arancel = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.arancel === 0, bien: 'Ganan los exportadores, que venden más café afuera, y los consumidores, que compran zapatos más baratos. Puede perder quien hace aquí lo mismo que ahora llega de afuera.', resuelve(c) { c.arancel = 0; c.pintaL?.(); } },
        },
      },
    },
  };
})();
