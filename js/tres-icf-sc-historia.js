// Maqueta 3D del mundo «Historia de Colombia» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Sobre una mesa de
// historiador, cada acto arma su propia pieza: la pirámide colonial, la marcha comunera sobre el relieve, líneas de tiempo con
// cursor, el péndulo entre federalismo y centralismo, el mapa que se encoge, los alfileres del siglo XX, la silla del Frente
// Nacional y el plebiscito de 2016. Lo que arma un acto (dentro de su grupo `g`) se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  // Riel al frente de la mesa con una perilla que se arrastra en x (y su deslizador accesible).
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  // Ficha con su letrero encima.
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  // Una persona de juguete: cuerpo y cabeza.
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  // Fichas que se reparten en bandejas: cada toque pasa la ficha a la bandeja siguiente.
  function clasifica(T, g, items, bins, al) {
    const n = bins.length, ancho = 9 / n, bx = k => (k - (n - 1) / 2) * ancho, fx = i => (i - (items.length - 1) / 2) * 2.2;
    bins.forEach((b, k) => {
      const p = T.caja({ t: [ancho - 0.4, 0.14, 2.3], c: b.c || 'a3', en: [bx(k), 0.07, -1.25], dentro: g, redondo: 0.3 });
      T.etiqueta(b.t, { obj: p, off: [0, 0.3, -1.45], cls: 'grande' });
    });
    const est = items.map(() => -1);
    const fichas = items.map((it, i) => ficha(T, g, it.t, [fx(i), 0.3, 1.9], { c: 'b', t: [2, 0.3, 0.62] }));
    const coloca = () => {
      const cuenta = bins.map(() => 0);
      fichas.forEach((f, i) => {
        const k = est[i];
        T.anima(f, { en: k < 0 ? [fx(i), 0.3, 1.9] : [bx(k), 0.32, -2.05 + cuenta[k]++ * 0.78] }, 450, { resorte: true });
      });
    };
    fichas.forEach((f, i) => T.toca(f, () => { est[i] = (est[i] + 1) % n; coloca(); al?.(est); }));
    return { est, bien: () => items.every((it, i) => est[i] === it.ok), resuelve() { items.forEach((it, i) => { est[i] = it.ok; }); coloca(); } };
  }
  // Una mesa oscura de fondo para cada acto.
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

  // --- historia 2: el país de regiones y capital ---
  function pais(T, g, en = [0, 0, 0]) {
    const p = T.grupo({ en, dentro: g });
    const cap = T.cilindro({ r: 0.55, h: 1, c: 'a', en: [0, 0.5, 0], dentro: p });
    const regs = Array.from({ length: 9 }, (_, k) => {
      const ang = (k / 9) * Math.PI * 2;
      return T.caja({ t: [0.8, 1, 0.8], c: 'c', en: [Math.cos(ang) * 2.6, 0.5, Math.sin(ang) * 1.9], dentro: p, redondo: 0.2 });
    });
    const etqCap = T.etiqueta('capital', { obj: cap, off: [0, 1.6, 0] });
    const etq = T.etiqueta('', { obj: p, off: [0, 3.3, 0], cls: 'grande' });
    // v: 0 = todo en las regiones … 4 = todo en la capital
    const pinta = v => {
      const hc = 0.4 + v * 0.55, hr = 1.7 - v * 0.35;
      T.anima(cap, { esc: [1, hc, 1], en: [0, hc / 2, 0] }, 500, { resorte: true });
      regs.forEach(r => T.anima(r, { esc: [1, hr, 1], en: [r.position.x, hr / 2, r.position.z] }, 500, { resorte: true }));
      etqCap.texto(v >= 3 ? 'la capital decide' : 'capital');
      etq.texto(v === 0 ? 'Cada estado: sus leyes y su ejército' : v === 4 ? 'Las regiones obedecen a la capital' : '');
    };
    return { p, pinta };
  }

  TRES.escenas['icf-sc-historia'] = {
    titulo: 'Historia de Colombia en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-historia-1': {
        // La pirámide colonial: cada escalón dice quién estaba ahí.
        4: {
          invita: 'Esta pirámide es la sociedad de la Colonia. Toca cada escalón para leer quién estaba ahí y busca el de quienes tenían tierras y minas, pero casi nunca mandaban.',
          pon(T, c) {
            const a = c.a = { elegido: -1 };
            const g = T.grupo(); mesa(T, g);
            const capas = [
              ['Peninsulares', 'nacidos en España: los cargos altos', 'a'],
              ['Criollos', 'hijos de españoles nacidos aquí: tierras y minas, sin cargos altos', 'b'],
              ['Mestizos', 'artesanos, campesinos, pequeños comerciantes', 'c'],
              ['Indígenas', 'tributo y resguardos', 'a1'],
              ['Africanos esclavizados', 'sin libertad: minas, haciendas y casas', 'a3'],
            ];
            const esc = capas.map(([nom, que, col], i) => {
              const w = 2 + i * 1.5, y = (capas.length - 1 - i) * 0.62 + 0.31;
              const b = T.caja({ t: [w, 0.58, 2.4], c: col, en: [0, y, 0], dentro: g, redondo: 0.15 });
              b.userData.e = T.etiqueta(nom, { obj: b, off: [w / 2 + 0.9, 0, 0] });
              T.toca(b, () => {
                a.elegido = i;
                esc.forEach((o, j) => T.anima(o, { en: [0, o.position.y, j === i ? 0.7 : 0] }, 350, { resorte: true }));
                esc.forEach((o, j) => o.userData.e.texto(j === i ? `${capas[j][0]}: ${capas[j][1]}` : capas[j][0]));
              });
              return b;
            });
            T.camara([1.5, 5.5, 8.5], [0.8, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.elegido === 1, bien: 'Los criollos: hijos de españoles nacidos aquí, con riqueza pero sin los cargos altos. Ese reclamo pesará mucho en 1810.', resuelve(c) { c.a.elegido = 1; } },
        },
        // La marcha comunera sobre el relieve, parada por parada.
        10: {
          invita: 'Este es el camino de los comuneros sobre el relieve. Arrastra la perilla para mover la marcha parada por parada, desde El Socorro, y lee qué pasó en cada lugar.',
          pon(T, c) {
            const a = c.a = { parada: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.12, 5.2], c: 'c3', en: [0, 0.06, -0.1], dentro: g, redondo: 0.2 });
            // la cordillera, al occidente del camino
            [[-3.6, -1.8, 1.3], [-2.6, -0.6, 1.6], [-3.8, 0.9, 1.2], [-2.2, 1.6, 1], [0.2, -2.2, 1.1], [-1.2, -1.6, 1.4]].forEach(([x, z, h]) => T.cono({ r: 0.9, h, c: 'gris', en: [x, h / 2 + 0.1, z], dentro: g }));
            const paradas = [
              { en: [3, 0.2, -2], t: 'El Socorro, marzo de 1781: Manuela Beltrán rompe el edicto' },
              { en: [1.5, 0.2, -0.9], t: 'Puente Real, mayo: vencen a una pequeña tropa del gobierno' },
              { en: [-0.6, 0.2, 0.9], t: 'Zipaquirá, junio: el gobierno firma y baja impuestos' },
            ];
            T.tubo([...paradas.map(p => p.en), [-1.4, 0.2, 1.8]], { r: 0.05, c: 'b', dentro: g });
            const marcas = paradas.map((p, k) => { const m = T.cilindro({ r: 0.22, h: 0.2, c: 'a', en: p.en, dentro: g }); m.userData.e = T.etiqueta(p.t, { obj: m, off: [0, 0.9, 0] }); m.userData.e.ver(k === 0); return m; });
            const sf = T.cilindro({ r: 0.26, h: 0.3, c: 'a3', en: [-1.4, 0.25, 1.8], dentro: g });
            T.etiqueta('Santafé, la capital', { obj: sf, off: [0, 0.7, 0] });
            // la marcha: un puñado de personas que crece
            const marcha = T.grupo({ en: paradas[0].en, dentro: g });
            [[0, 0], [0.35, 0.2], [-0.35, 0.2], [0.15, -0.35], [-0.2, -0.3]].forEach(([x, z]) => persona(T, marcha, [x, 0.05, z], 'd', 0.7));
            const cuenta = T.etiqueta('cientos', { obj: marcha, off: [0, 1.5, 0], cls: 'num' });
            riel(T, g, { x0: 1, x1: 4, z: 2.6, de: 0, a: 2, valor: 0, nombre: 'Marcha', texto: v => ['El Socorro', 'Puente Real', 'Zipaquirá'][v], al: v => {
              a.parada = v;
              T.anima(marcha, { en: paradas[v].en, esc: 1 + v * 0.35 }, 900);
              marcas.forEach((m, k) => m.userData.e.ver(k === v));
              cuenta.texto(v ? 'miles' : 'cientos');
            } });
            T.camara([1.5, 7, 7.5], [0.5, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.parada === 2, bien: 'En Zipaquirá el gobierno firmó para frenarlos y después anuló lo firmado. Los comuneros pedían bajar impuestos, no separarse del rey.', resuelve(c) { c.a.parada = 2; } },
        },
        // Línea de tiempo con cursor: contar años y ver lo que permanece.
        14: {
          invita: 'La línea va de 1781 a 1851. Arrastra el cursor año por año y lee cuántos años pasaron. Busca el hecho que muestra algo que siguió igual después de Boyacá.',
          pon(T, c) {
            const a = c.a = { anio: 1781 };
            const g = T.grupo(); mesa(T, g);
            const X = y => -4.5 + (y - 1781) / 70 * 9;
            T.caja({ t: [9.6, 0.16, 0.3], c: 'gris', en: [0, 0.12, 0.4], dentro: g });
            const hechos = [[1781, 'Comuneros', -1], [1810, 'Junta de Santafé', -1], [1819, 'Batalla de Boyacá', 1], [1851, 'Abolición de la esclavitud', -1]];
            const fs = hechos.map(([y, t, lado]) => { const f = ficha(T, g, `${y}: ${t}`, [X(y), 0.3, 0.4 + lado * 1.1], { t: [0.9, 0.3, 0.6], c: 'a3', off: [0, 0.5, lado * 0.5] }); T.linea([[X(y), 0.2, 0.4], [X(y), 0.2, 0.4 + lado * 0.8]], { c: 'gris', dentro: g }); return f; });
            const cursor = T.grupo({ en: [X(1781), 0, 0.4], dentro: g });
            T.cilindro({ r: 0.04, h: 1.6, c: 'blanco', en: [0, 0.8, 0], dentro: cursor });
            T.esfera({ r: 0.22, c: 'blanco', en: [0, 1.7, 0], dentro: cursor });
            const lee = T.etiqueta('', { obj: cursor, off: [0, 2.4, 0], cls: 'grande' });
            T.arrastra(cursor, { eje: 'x', de: 1781, a: 1851, paso: 1, valor: 1781, nombre: 'Año', texto: v => String(v), mapa: X, al: v => {
              a.anio = v;
              lee.texto(`${v} · ${v - 1781} años después de los comuneros${v >= 1819 ? ` · ${v - 1819} después de Boyacá` : ''}`);
              fs.forEach((f, k) => { T.brillo(f, hechos[k][0] === v); T.color(f, hechos[k][0] <= v ? 'b' : 'a3'); });
            } });
            T.camara([0, 6.5, 8], [0, 0.4, 0], 800);
          },
          meta: { cumple: c => c.a.anio === 1851, bien: 'La esclavitud siguió hasta 1851, 32 años después de Boyacá. Cambió el gobierno y eso permaneció: es una permanencia.', resuelve(c) { c.a.anio = 1851; } },
        },
        // Causas de fondo y detonante.
        16: {
          invita: 'Cuatro razones de la independencia. Toca cada ficha para llevarla a su bandeja: lo que venía de años atrás o lo que pasó de un momento a otro.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { cl: clasifica(T, g, [
              { t: 'Criollos con riqueza y sin mando', ok: 0 },
              { t: 'Ideas de libertad en secreto', ok: 0 },
              { t: 'Más impuestos de España', ok: 0 },
              { t: '1808: el rey de España, preso', ok: 1 },
            ], [{ t: 'Venía de años atrás' }, { t: 'Pasó de un momento a otro', c: 'n1' }]) };
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'Tres razones venían de lejos; la prisión del rey en 1808 fue el detonante. La independencia no tuvo una sola causa: se juntaron varias.', resuelve(c) { c.a.cl.resuelve(); } },
        },
      },
      'icf-sc-historia-2': {
        // ¿Quién manda: cada región o la capital?
        4: {
          invita: 'Nueve regiones alrededor de una capital. Mueve el mando del poder y míralas crecer o encogerse. Llévalo hasta el extremo donde cada región hace sus leyes y tiene su ejército.',
          pon(T, c) {
            const a = c.a = { v: 2 };
            const g = T.grupo(); mesa(T, g);
            const P = pais(T, g);
            riel(T, g, { x0: -2.5, x1: 2.5, de: 0, a: 4, valor: 2, nombre: 'Poder de la capital', texto: v => ['todo en las regiones', 'más en las regiones', 'repartido', 'más en la capital', 'todo en la capital'][v], al: v => { a.v = v; P.pinta(v); } });
            P.pinta(2);
            T.camara([0, 7, 8.5], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.v === 0, bien: 'Así era el país de 1863: nueve estados soberanos, cada uno con sus leyes y hasta su ejército. Eso es federalismo.', resuelve(c) { c.a.v = 0; } },
        },
        // El péndulo de 1863 a 1886.
        10: {
          invita: 'El péndulo marca 1863, cuando mandaban las regiones. Toca la pesa para soltarla y mira qué les pasa a las regiones y a la capital cuando llega al otro lado.',
          pon(T, c) {
            const a = c.a = { lado: 0, toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const P = pais(T, g, [0, 0, 0.6]);
            P.pinta(0);
            T.caja({ t: [5, 0.2, 0.2], c: 'gris', en: [0, 4.2, -2.3], dentro: g });
            const eje = T.grupo({ en: [0, 4.1, -2.3], rot: [0, 0, 0.55], dentro: g });
            T.cilindro({ r: 0.04, h: 2.4, c: 'blanco', en: [0, -1.2, 0], dentro: eje });
            const pesa = T.esfera({ r: 0.38, c: 'b', en: [0, -2.5, 0], dentro: eje });
            const izq = T.esfera({ r: 0.05, c: 'gris', en: [-1.3, 1.9, -2.3], dentro: g }), der = T.esfera({ r: 0.05, c: 'gris', en: [1.3, 1.9, -2.3], dentro: g });
            T.etiqueta('1863: Rionegro', { obj: der, off: [0.6, -0.2, 0] });
            T.etiqueta('1886: Regeneración', { obj: izq, off: [-0.7, -0.2, 0] });
            T.toca(pesa, () => {
              a.lado = 1 - a.lado; a.toques++;
              T.anima(eje, { rot: [0, 0, a.lado ? -0.55 : 0.55] }, 1400);
              P.pinta(a.lado ? 4 : 0);
              T.dice(a.lado ? '1886: los estados pasan a ser departamentos y se decide desde Bogotá.' : '1863: nueve estados soberanos.');
            });
            T.camara([0, 6, 9], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.lado === 1, bien: 'En 1886 el péndulo llegó al otro extremo: los estados pasaron a ser departamentos gobernados desde Bogotá. En veintitrés años, de un lado al otro.', resuelve(c) { c.a.lado = 1; c.a.toques = 1; } },
        },
        // El país que se encoge en el mapa.
        17: {
          invita: 'Este es el país de 1821, con cuatro pedazos. Arrastra el mando de los años hacia adelante y mira qué pedazos se van del mapa y cuándo.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 5.2], c: 'a3', en: [0, 0.05, -0.1], dentro: g, redondo: 0.2, opac: 0.6 });
            const pz = {
              pan: T.caja({ t: [1.8, 0.35, 0.7], c: 'c', en: [-3.3, 0.25, -1.5], rot: [0, 0.35, 0], dentro: g, redondo: 0.3 }),
              col: T.caja({ t: [2.6, 0.35, 3], c: 'c', en: [-0.9, 0.25, -0.2], dentro: g, redondo: 0.2 }),
              ven: T.caja({ t: [3, 0.35, 2.2], c: 'c', en: [2.1, 0.25, -1], dentro: g, redondo: 0.2 }),
              ecu: T.caja({ t: [1.9, 0.35, 1.4], c: 'c', en: [-2.6, 0.25, 2], dentro: g, redondo: 0.2 }),
            };
            const nom = { pan: 'Panamá', col: 'Colombia', ven: 'Venezuela', ecu: 'Ecuador' };
            Object.entries(pz).forEach(([k, o]) => T.etiqueta(nom[k], { obj: o, off: [0, 0.5, 0] }));
            const titulo = T.etiqueta('1821: la Gran Colombia', { obj: pz.col, off: [0, 2.4, -1], cls: 'grande' });
            const sale = (o, fuera) => T.anima(o, { en: [o.position.x, fuera ? -0.05 : 0.25, o.position.z], opac: fuera ? 0.18 : 1, c: fuera ? 'gris' : 'c' }, 700);
            riel(T, g, { x0: 0.5, x1: 4, z: 2.6, de: 0, a: 2, valor: 0, nombre: 'Año', texto: v => String([1821, 1830, 1903][v]), al: v => {
              a.i = v;
              sale(pz.ven, v >= 1); sale(pz.ecu, v >= 1); sale(pz.pan, v >= 2);
              titulo.texto(['1821: la Gran Colombia', '1830: se van Venezuela y Ecuador', '1903: Panamá se separa'][v]);
            } });
            T.camara([0, 8, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.i === 2, bien: 'Venezuela y Ecuador se fueron en 1830; Panamá, en 1903, tras la guerra y con apoyo de Estados Unidos. Son dos momentos distintos.', resuelve(c) { c.a.i = 2; } },
        },
      },
      'icf-sc-historia-3': {
        // Alfileres del siglo XX en un mapa esquemático.
        4: {
          invita: 'Cinco alfileres marcan lugares del siglo XX colombiano en este mapa de juguete. Toca cada alfiler para leer qué pasó allí y en qué año.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [5.4, 0.16, 5.4], c: 'c3', en: [0, 0.08, 0], rot: [0, 0.18, 0], dentro: g, redondo: 0.3 });
            const mapa = T.caja({ t: [2.4, 0.16, 1.2], c: 'c3', en: [0.4, 0.08, -2.6], dentro: g, redondo: 0.4 });
            T.etiqueta('mapa esquemático', { obj: mapa, off: [3.4, 0.3, 0], cls: 'eje' });
            const pines = [
              [[0.6, -2.4], '1928', 'Ciénaga: el ejército dispara contra los huelguistas de las bananeras'],
              [[0.2, 0.1], '1948', 'Bogotá: asesinan a Gaitán y la violencia se riega'],
              [[-0.5, 1.3], '1964', 'Marquetalia: un ataque a un grupo campesino armado da origen a las FARC'],
              [[-2, -0.6], '2002', 'Bojayá: mueren casi ochenta civiles en una iglesia'],
              [[0.9, 0.6], '2016', 'Bogotá: se firma la paz con las FARC'],
            ];
            const ps = pines.map(([[x, z], anio, que], k) => {
              const p = T.grupo({ en: [x, 0.16, z], dentro: g });
              T.cilindro({ r: 0.03, h: 0.8, c: 'blanco', en: [0, 0.4, 0], dentro: p });
              const cab = T.esfera({ r: 0.2, c: 'a', en: [0, 0.85, 0], dentro: p });
              const e = T.etiqueta('?', { obj: cab, off: [0, 0.45, 0] });
              T.toca(p, () => {
                a.vistos.add(k); T.color(cab, 'b');
                ps.forEach((o, j) => o.e.texto(j === k ? `${anio}, ${que}` : a.vistos.has(j) ? pines[j][1] : '?'));
              });
              return { p, e };
            });
            T.camara([0, 7.5, 6.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 5, bien: 'De la huelga de 1928 al acuerdo de 2016: cada lugar guarda una fecha. Y la mayoría de las víctimas del conflicto no llevaba armas.', resuelve(c) { [0, 1, 2, 3, 4].forEach(k => c.a.vistos.add(k)); } },
        },
        // La silla del Frente Nacional, periodo por periodo.
        11: {
          invita: 'Esta silla es la presidencia entre 1958 y 1974. Mueve el mando por los cuatro periodos y mira de qué partido queda la silla. Fíjate si las fichas grises de afuera llegan a entrar.',
          pon(T, c) {
            const a = c.a = { per: 1 };
            const g = T.grupo(); mesa(T, g);
            const silla = T.grupo({ en: [-1, 0, 0], dentro: g });
            const asiento = [T.caja({ t: [1.4, 0.25, 1.3], c: 'a', en: [0, 0.9, 0], dentro: silla }), T.caja({ t: [1.4, 1.5, 0.22], c: 'a', en: [0, 1.7, -0.55], dentro: silla })];
            [[-0.55, -0.5], [0.55, -0.5], [-0.55, 0.5], [0.55, 0.5]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 0.8, c: 'gris', en: [x, 0.4, z], dentro: silla }));
            const quien = T.etiqueta('', { obj: silla, off: [0, 3, 0], cls: 'grande' });
            // ministerios repartidos por mitades
            for (let k = 0; k < 8; k++) T.caja({ t: [0.5, 0.5, 0.5], c: k < 4 ? 'a' : 'c', en: [-3.2 + k * 0.62, 0.25, -2], dentro: g, redondo: 0.2 });
            const min = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [-1, 0.7, -2], dentro: g });
            T.etiqueta('cargos por mitades', { obj: min, off: [0, 0.4, 0] });
            // la puerta y los de afuera
            T.caja({ t: [0.25, 2.2, 3], c: 'gris', en: [2.4, 1.1, 0.4], dentro: g });
            [[3.4, -0.4], [3.9, 0.4], [3.3, 1.2]].forEach(([x, z]) => persona(T, g, [x, 0, z], 'gris', 0.9));
            const fuera = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [3.6, 1.4, 0.4], dentro: g });
            T.etiqueta('otros grupos', { obj: fuera, off: [0, 0.3, 0] });
            const periodos = ['1958–1962', '1962–1966', '1966–1970', '1970–1974'];
            riel(T, g, { x0: -3, x1: 1, de: 1, a: 4, valor: 1, nombre: 'Periodo', texto: v => periodos[v - 1], al: v => {
              a.per = v; const lib = v % 2 === 1;
              asiento.forEach(o => T.color(o, lib ? 'a' : 'c'));
              quien.texto(`${periodos[v - 1]}: ${lib ? 'liberal' : 'conservador'}`);
              T.anima(silla, { rot: [0, lib ? 0 : 0.25, 0] }, 500, { resorte: true });
            } });
            T.camara([0.5, 6, 8], [0, 0.9, 0], 800);
          },
          meta: { cumple: c => c.a.per === 4, bien: 'Cuatro periodos, dos de cada partido: dieciséis años. La guerra entre los dos partidos casi se acabó, pero quien no era de ninguno no podía ganar por las urnas.', resuelve(c) { c.a.per = 4; } },
        },
        // El plebiscito de 2016: quién votó y cómo quedó.
        17: {
          invita: 'Cada bolita es una de cada cien personas que podían votar en 2016. Toca el grupo gris de quienes no votaron y luego toca la balanza para ver cómo quedó la votación.',
          pon(T, c) {
            const a = c.a = { gris: false, balanza: false };
            const g = T.grupo(); mesa(T, g);
            const pos = k => [-4.2 + (k % 10) * 0.42, 0.18, -1.9 + Math.floor(k / 10) * 0.42];
            const votaron = T.particulas(37, { r: 0.15, c: 'b', ini: k => pos(k), dentro: g });
            const noVotaron = T.particulas(63, { r: 0.15, c: 'gris', ini: k => pos(k + 37), dentro: g });
            const e1 = T.etiqueta('votaron', { obj: votaron, off: [-2.3, 0.6, -1.6] });
            const e2 = T.etiqueta('', { obj: noVotaron, off: [-2.3, 0.6, 2.6] });
            // balanza casi pareja
            const bz = T.grupo({ en: [2.6, 0, 0], dentro: g });
            T.cilindro({ r: 0.5, r2: 0.7, h: 0.2, c: 'gris', en: [0, 0.1, 0], dentro: bz });
            T.cilindro({ r: 0.07, h: 2, c: 'gris', en: [0, 1.1, 0], dentro: bz });
            const brazo = T.grupo({ en: [0, 2.1, 0], dentro: bz });
            T.caja({ t: [3.2, 0.1, 0.12], c: 'blanco', en: [0, 0, 0], dentro: brazo });
            const pSi = T.cilindro({ r: 0.6, h: 0.08, c: 'c', en: [-1.5, -0.5, 0], dentro: brazo }), pNo = T.cilindro({ r: 0.6, h: 0.08, c: 'a', en: [1.5, -0.5, 0], dentro: brazo });
            const eSi = T.etiqueta('Sí', { obj: pSi, off: [0, -0.5, 0] }), eNo = T.etiqueta('No', { obj: pNo, off: [0, -0.5, 0] });
            T.toca(noVotaron, () => { a.gris = true; e2.texto('63 de cada 100 no votaron'); e1.texto('37 de cada 100 votaron'); });
            T.toca(bz, () => {
              a.balanza = true; eSi.texto('Sí: 49.8 %'); eNo.texto('No: 50.2 %');
              T.anima(brazo, { rot: [0, 0, -0.04] }, 900, { resorte: true });
              T.dice('Unos 54 000 votos de diferencia entre más de trece millones.');
            });
            T.camara([0, 7, 7.5], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.gris && c.a.balanza, bien: 'Votaron menos de cuatro de cada diez y el No ganó por menos de medio punto. El resultado dice lo que pensaban quienes votaron, no todo el país.', resuelve(c) { c.a.gris = true; c.a.balanza = true; } },
        },
      },
    },
  };
})();
