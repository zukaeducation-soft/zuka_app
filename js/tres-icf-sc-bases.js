// Maqueta 3D del mundo «Bases de Sociales» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Tres montajes sobre la mesa: una línea del tiempo con fichas y bloques de siglos (lección 1), el mapa de un pueblo con
// rosa de los vientos, río y montañas (lección 2) y pedestales para normas y un Estado que se arma por piezas (lección 3).
// Lo que cambia en cada acto (fichas, marcadores, mandos) se crea en `pon` y se quita solo al terminar el acto.
(() => {
  const ROM = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const romano = n => { let s = ''; for (const [v, l] of ROM) while (n >= v) { s += l; n -= v; } return s; };
  const siglo = y => Math.floor((y - 1) / 100) + 1;

  // Una persona pequeña: cuerpo y cabeza.
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-bases'] = {
    titulo: 'Tiempo, mapa y Estado en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { anio: 0, vio: {}, toques: 0, oriente: false, cm: 0, px: 0, pz: 0, bien: 0, puestas: 0, cambios: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- mapa de un pueblo: tablero, río, montañas, plaza y rosa de los vientos ---
      const mapa = c.mapa = T.grupo();
      T.caja({ t: [9.6, 0.1, 5], c: 'c3', en: [0, 0.05, 0], dentro: mapa, redondo: 0.1 });
      T.tubo([[-4.6, 0.12, -1.6], [-2, 0.12, -0.6], [0.5, 0.12, -1.8], [3, 0.12, -0.8], [4.6, 0.12, -1.4]], { r: 0.12, c: 'b', dentro: mapa });
      [[-3.2, 1.5], [-2.4, 1.9], [3.4, 1.6]].forEach(([x, z]) => T.cono({ r: 0.5, h: 0.9, c: 'c', en: [x, 0.55, z], dentro: mapa }));
      c.plaza = T.caja({ t: [0.8, 0.2, 0.8], c: 'a1', en: [0, 0.2, 0.4], dentro: mapa });
      T.etiqueta('plaza', { obj: c.plaza, off: [0, 0.5, 0] });
      // rosa de los vientos en la esquina: la N apunta al fondo de la mesa (arriba del mapa)
      const rosa = T.grupo({ en: [3.9, 0.2, 1.7], dentro: mapa });
      T.cono({ r: 0.14, h: 0.7, c: 'blanco', en: [0, 0, -0.35], rot: [-Math.PI / 2, 0, 0], dentro: rosa });
      T.cono({ r: 0.14, h: 0.7, c: 'gris', en: [0, 0, 0.35], rot: [Math.PI / 2, 0, 0], dentro: rosa });
      T.cono({ r: 0.1, h: 0.5, c: 'gris', en: [0.25, 0, 0], rot: [0, 0, -Math.PI / 2], dentro: rosa });
      T.cono({ r: 0.1, h: 0.5, c: 'gris', en: [-0.25, 0, 0], rot: [0, 0, Math.PI / 2], dentro: rosa });
      T.etiqueta('N', { obj: rosa, off: [0, 0.2, -0.95], cls: 'eje' });

      // --- normas y Estado: tres pedestales ---
      const normas = c.normas = T.grupo();
      c.pedestal = ['moral · la conciencia', 'social · el grupo', 'jurídica · el Estado'].map((t, k) => {
        const p = T.caja({ t: [2.4, 0.5, 1.6], c: ['a', 'c', 'n1'][k], en: [-3.2 + k * 3.2, 0.25, -0.6], dentro: normas, redondo: 0.2 });
        T.etiqueta(t, { obj: p, off: [0, -0.05, 1.2] });
        return p;
      });

      c.muestra = cual => { T.ver(mapa, cual === 'mapa'); T.ver(normas, cual === 'normas'); };

      // Línea del tiempo de `a` a `b`, con una rayita cada `cada` años; devuelve año → x.
      c.linea = (a, b, cada, rotulos) => {
        const X = y => -4.5 + 9 * (y - a) / (b - a);
        T.caja({ t: [9.4, 0.14, 0.34], c: 'n1', en: [0, 0.35, 0.8], redondo: 0.4 });
        T.cono({ r: 0.2, h: 0.4, c: 'n1', en: [4.85, 0.35, 0.8], rot: [0, 0, -Math.PI / 2] });
        for (let y = Math.ceil(a / cada) * cada; y <= b; y += cada) T.caja({ t: [0.05, 0.32, 0.5], c: 'gris', en: [X(y), 0.42, 0.8], sombra: false });
        (rotulos || []).forEach(y => T.etiqueta(String(y), { en: [X(y), 0.1, 1.45], cls: 'num' }));
        return X;
      };
      // Una ficha de la línea del tiempo, con su rótulo.
      c.ficha = (x, txt, col) => { const f = T.caja({ t: [0.9, 0.7, 0.18], c: col, en: [x, 0.95, 0.8], redondo: 0.25 }); f.userData.e = T.etiqueta(txt, { obj: f, off: [0, 0.8, 0] }); return f; };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-bases-1': {
        2: {
          invita: 'La tienda del pueblo abrió en 1912. Arrastra la ficha del colegio hasta 1968 y mira a qué lado de la tienda queda.',
          pon(T, c) {
            c.muestra('nada'); c.anio = 1990;
            const X = c.linea(1900, 2000, 10, [1900, 1950, 2000]);
            c.ficha(X(1912), 'tienda · 1912', 'c');
            const col = c.ficha(X(1990), 'colegio · 1990', 'a');
            const lee = T.etiqueta('', { en: [0, 2.6, 0.8], cls: 'grande' });
            c.pintaL = () => { col.userData.e.texto(`colegio · ${c.anio}`); lee.texto(c.anio > 1912 ? 'el colegio queda a la derecha: más reciente' : c.anio < 1912 ? 'el colegio queda a la izquierda: más antiguo' : 'mismo año'); };
            T.camara([0, 5.5, 8], [0, 0.6, 0.8], 700);
            T.arrastra(col, { eje: 'x', de: 1900, a: 2000, paso: 2, valor: 1990, nombre: 'Año del colegio', texto: v => String(v), mapa: X, al: v => { c.anio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.anio === 1968, bien: 'El año mayor queda a la derecha: 1968 es más reciente que 1912. La tienda, con el número menor, es la más antigua.', resuelve(c) { c.anio = 1968; c.pintaL?.(); } },
        },
        12: {
          invita: 'Cada bloque de color guarda cien años. Arrastra el marcador hasta el año 1492, mira qué bloque se enciende y compara su número con las dos primeras cifras del año.',
          pon(T, c) {
            c.muestra('nada'); c.anio = 1650;
            const X = c.linea(1401, 1900, 100, []);
            const bloques = [15, 16, 17, 18, 19].map((s, k) => {
              const a = (s - 1) * 100 + 1, b = s * 100;
              const blq = T.caja({ t: [X(b) - X(a) - 0.06, 0.16, 0.9], c: k % 2 ? 'b' : 'a', en: [(X(a) + X(b)) / 2, 0.12, -0.4], redondo: 0.3 });
              T.etiqueta(`siglo ${romano(s)}`, { obj: blq, off: [0, 0.3, -0.7], cls: 'num' });
              return { s, blq };
            });
            const marca = T.cono({ r: 0.22, h: 0.5, c: 'blanco', en: [X(1650), 0.95, 0.8], rot: [Math.PI, 0, 0] });
            const lee = T.etiqueta('', { en: [0, 2.6, 0.4], cls: 'grande' });
            c.pintaL = () => {
              bloques.forEach(({ s, blq }) => { T.brillo(blq, s === siglo(c.anio), 'blanco'); T.anima(blq, { en: [blq.position.x, s === siglo(c.anio) ? 0.32 : 0.12, -0.4] }, 250); });
              lee.texto(`año ${c.anio} · primeras cifras ${Math.floor(c.anio / 100)} · siglo ${romano(siglo(c.anio))}`);
            };
            T.camara([0, 6.5, 7.5], [0, 0.4, 0.2], 700);
            T.arrastra(marca, { eje: 'x', de: 1401, a: 1900, paso: 1, valor: 1650, nombre: 'Año', texto: v => String(v), mapa: X, al: v => { c.anio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.anio === 1492, bien: '1492 cae en el bloque de 1401 a 1500: el siglo XV. Sus dos primeras cifras son 14, y 14 más uno da 15.', resuelve(c) { c.anio = 1492; c.pintaL?.(); } },
        },
        16: {
          invita: 'La radio llegó al pueblo en 1940. Arrastra el extremo de la llave hasta 1975, cuando llegó la televisión, y lee cuántos años mide el tramo.',
          pon(T, c) {
            c.muestra('nada'); c.anio = 1950;
            const X = c.linea(1930, 1990, 5, [1930, 1940, 1960, 1975, 1990]);
            c.ficha(X(1940), 'radio · 1940', 'c');
            const fin = T.esfera({ r: 0.22, c: 'blanco', en: [X(1950), 1.6, 0.8] });
            const lee = T.etiqueta('', { en: [0, 2.8, 0.8], cls: 'grande' });
            let llave = null;
            c.pintaL = () => {
              if (llave) T.quita(llave);
              llave = T.linea([[X(1940), 1.4, 0.8], [X(1940), 1.6, 0.8], [X(c.anio), 1.6, 0.8], [X(c.anio), 1.4, 0.8]], { r: 0.05, c: 'd' });
              lee.texto(`$${c.anio} - 1940 = ${c.anio - 1940}$ años`);
            };
            T.camara([0, 5.5, 8], [0, 0.8, 0.8], 700);
            T.arrastra(fin, { eje: 'x', de: 1941, a: 1990, paso: 1, valor: 1950, nombre: 'Fin del tramo', texto: v => String(v), mapa: X, al: v => { c.anio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.anio === 1975, bien: 'Se resta el año más reciente menos el más antiguo: 1975 menos 1940, pasaron 35 años.', resuelve(c) { c.anio = 1975; c.pintaL?.(); } },
        },
        26: {
          invita: 'Mueve el marcador año por año alrededor de 1700. Fíjate en qué siglo cae 1700 y en cuál cae 1701. ¿El truco de sumar uno acierta en los dos?',
          pon(T, c) {
            c.muestra('nada'); c.anio = 1695; c.vio = {};
            const X = c.linea(1690, 1710, 1, [1690, 1700, 1710]);
            const a = T.caja({ t: [X(1700) - X(1690) + 0.2, 0.16, 0.9], c: 'a', en: [(X(1690) + X(1700)) / 2 - 0.1, 0.12, -0.4], redondo: 0.3 });
            const b = T.caja({ t: [X(1710) - X(1701) + 0.2, 0.16, 0.9], c: 'b', en: [(X(1701) + X(1710)) / 2 + 0.1, 0.12, -0.4], redondo: 0.3 });
            T.etiqueta('siglo XVII · 1601 a 1700', { obj: a, off: [0, 0.3, -0.7], cls: 'num' });
            T.etiqueta('siglo XVIII · 1701 a 1800', { obj: b, off: [0, 0.3, -0.7], cls: 'num' });
            const marca = T.cono({ r: 0.22, h: 0.5, c: 'blanco', en: [X(1695), 0.95, 0.8], rot: [Math.PI, 0, 0] });
            const lee = T.etiqueta('', { en: [0, 2.6, 0.4], cls: 'grande' });
            c.pintaL = () => {
              c.vio[c.anio] = true;
              T.brillo(a, siglo(c.anio) === 17, 'blanco'); T.brillo(b, siglo(c.anio) === 18, 'blanco');
              const truco = Math.floor(c.anio / 100) + 1;
              lee.texto(`${c.anio}: siglo ${romano(siglo(c.anio))}${truco !== siglo(c.anio) ? ` · el truco diría ${romano(truco)}: falla` : ''}`);
            };
            T.camara([0, 6, 7.5], [0, 0.4, 0.2], 700);
            T.arrastra(marca, { eje: 'x', de: 1690, a: 1710, paso: 1, valor: 1695, nombre: 'Año', texto: v => String(v), mapa: X, al: v => { c.anio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => !!(c.vio[1700] && c.vio[1701]), bien: '1700 todavía es del siglo XVII: es su último año. El siglo XVIII empieza en 1701; por eso con los años en 00 no se suma uno.', resuelve(c) { c.vio[1700] = c.vio[1701] = true; c.anio = 1701; c.pintaL?.(); } },
        },
      },
      'icf-sc-bases-2': {
        6: {
          invita: 'En este mapa la N de la rosa apunta al fondo de la mesa: ese es el norte. Toca la bandera que crees que marca el oriente.',
          pon(T, c) {
            c.muestra('mapa'); c.oriente = false;
            T.camara([0, 9, 4.5], [0, 0, 0], 700);
            [['norte', [0, -2.3]], ['sur', [0, 2.3]], ['oriente', [4.4, 0]], ['occidente', [-4.4, 0]]].forEach(([n, [x, z]]) => {
              const b = T.grupo({ en: [x, 0.1, z] });
              T.cilindro({ r: 0.04, h: 1.2, c: 'gris', en: [0, 0.6, 0], dentro: b });
              const tela = T.caja({ t: [0.55, 0.36, 0.04], c: 'a1', en: [0.3, 1.0, 0], dentro: b });
              const e = T.etiqueta('?', { obj: tela, off: [0, 0.45, 0] });
              T.toca(b, () => {
                e.texto(n); T.anima(b, { esc: 1.2 }, 300, { resorte: true });
                if (n === 'oriente') { c.oriente = true; T.color(tela, 'ok'); T.dice('Ese es el oriente: a la derecha cuando el norte está arriba.'); }
                else T.dice(`Esa marca el ${n}. Busca otra vez: mira dónde está la N.`);
              });
            });
          },
          meta: { cumple: c => c.oriente, bien: 'Con el norte arriba, el sur queda abajo, el oriente a la derecha y el occidente a la izquierda.', resuelve(c) { c.oriente = true; } },
        },
        12: {
          invita: 'En este mapa cada centímetro vale 40 kilómetros reales. Arrastra el extremo de la regla desde el pueblo A hasta el pueblo B y lee la distancia.',
          pon(T, c) {
            c.muestra('mapa'); c.cm = 1;
            const CM = 0.9, X = v => -3.4 + v * CM;
            const A = T.cilindro({ r: 0.25, h: 0.5, c: 'a', en: [X(0), 0.35, 1.2] }), B = T.cilindro({ r: 0.25, h: 0.5, c: 'a', en: [X(5), 0.35, 1.2] });
            T.etiqueta('A', { obj: A, off: [0, 0.6, 0] }); T.etiqueta('B', { obj: B, off: [0, 0.6, 0] });
            for (let k = 0; k <= 8; k++) T.caja({ t: [0.04, 0.06, 0.3], c: 'blanco', en: [X(k), 0.16, 1.75], sombra: false });
            const punta = T.esfera({ r: 0.2, c: 'blanco', en: [X(1), 0.25, 1.75] });
            const lee = T.etiqueta('', { en: [0, 2.4, 1.2], cls: 'grande' });
            let regla = null;
            c.pintaL = () => {
              if (regla) T.quita(regla);
              regla = T.caja({ t: [Math.max(0.05, c.cm * CM), 0.08, 0.36], c: 'd', en: [X(0) + c.cm * CM / 2, 0.14, 1.75], sombra: false });
              lee.texto(`$${c.cm}$ cm $\\cdot$ $40 = ${c.cm * 40}$ km`);
            };
            T.camara([0, 7, 6.5], [0, 0, 0.8], 700);
            T.arrastra(punta, { eje: 'x', de: 0, a: 8, paso: 1, valor: 1, nombre: 'Centímetros en el mapa', texto: v => `${v} cm`, mapa: X, al: v => { c.cm = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.cm === 5, bien: 'Cinco centímetros son cinco tramos de 40: $5 \\cdot 40 = 200$ kilómetros. Con la escala se multiplica, no se suma.', resuelve(c) { c.cm = 5; c.pintaL?.(); } },
        },
        28: {
          invita: 'Mira desde la plaza. Mueve la chincheta con los dos mandos hasta un lugar que quede al suroriente de la plaza y lee cómo se llama cada dirección.',
          pon(T, c) {
            c.muestra('mapa'); c.px = -2; c.pz = -1;
            const P = [0, 0.4];   // la plaza, en x y z
            const pin = T.grupo({ en: [c.px, 0.1, c.pz] });
            T.cilindro({ r: 0.03, h: 0.8, c: 'gris', en: [0, 0.4, 0], dentro: pin });
            T.esfera({ r: 0.2, c: 'd', en: [0, 0.85, 0], dentro: pin });
            const hx = T.esfera({ r: 0.18, c: 'blanco', en: [c.px, 0.2, 2.75] }), hz = T.esfera({ r: 0.18, c: 'blanco', en: [4.95, 0.2, c.pz] });
            const lee = T.etiqueta('', { obj: pin, off: [0, 1.4, 0], cls: 'grande' });
            c.dir = () => {
              const dx = c.px - P[0], dz = c.pz - P[1];
              const ns = dz < -0.4 ? 'nor' : dz > 0.4 ? 'sur' : '', eo = dx > 0.4 ? 'oriente' : dx < -0.4 ? 'occidente' : '';
              return ns && eo ? ns + eo : ns ? (ns === 'nor' ? 'norte' : 'sur') : eo || 'en la plaza';
            };
            c.pintaL = () => { pin.position.set(c.px, 0.1, c.pz); lee.texto(c.dir()); };
            T.camara([0, 9, 5], [0, 0, 0.2], 700);
            T.arrastra(hx, { eje: 'x', de: -4, a: 4, paso: 1, valor: c.px, nombre: 'Izquierda o derecha', texto: v => (v > 0 ? `${v} a la derecha` : v < 0 ? `${-v} a la izquierda` : 'centro'), al: v => { c.px = v; c.pintaL(); } });
            T.arrastra(hz, { eje: 'z', de: -2, a: 2, paso: 1, valor: c.pz, nombre: 'Arriba o abajo', texto: v => (v > 0 ? `${v} abajo` : v < 0 ? `${-v} arriba` : 'centro'), al: v => { c.pz = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.dir() === 'suroriente', bien: 'Abajo es sur y a la derecha es oriente: abajo y a la derecha de la plaza queda el suroriente. Primero fijas desde dónde miras.', resuelve(c) { c.px = 3; c.pz = 2; c.pintaL?.(); } },
        },
      },
      'icf-sc-bases-3': {
        8: {
          invita: 'Tres normas y tres pedestales. Toca cada ficha para pasarla de pedestal hasta que cada una quede con quien la hace cumplir si alguien la rompe.',
          pon(T, c) {
            c.muestra('normas');
            const fichas = [['Devolver una billetera perdida', 0, 2], ['Saludar al llegar', 1, 0], ['Respetar el semáforo en rojo', 2, 1]];
            c.lugar = fichas.map(f => f[2]);
            c.bien = 0;
            const cuenta = () => { c.bien = fichas.filter((f, k) => c.lugar[k] === f[1]).length; };
            fichas.forEach(([t], k) => {
              const f = T.caja({ t: [2.1, 0.22, 0.9], c: 'blanco', en: [-3.2 + c.lugar[k] * 3.2, 0.62 + k * 0.001, -0.6], redondo: 0.3 });
              T.etiqueta(t, { obj: f, off: [0, 0.55, 0] });
              T.toca(f, () => {
                c.lugar[k] = (c.lugar[k] + 1) % 3; cuenta();
                T.anima(f, { en: [-3.2 + c.lugar[k] * 3.2, 0.62, -0.6] }, 450, { resorte: true });
                T.dice(['Si la rompes, ¿quién te reclama? Aquí: tu propia conciencia.', 'Si la rompes, ¿quién te reclama? Aquí: la mala mirada del grupo.', 'Si la rompes, ¿quién te reclama? Aquí: el Estado, con una multa.'][c.lugar[k]]);
                if (c.bien === 3) T.dice('Las tres quedaron en su lugar.');
              });
            });
            cuenta();
            T.camara([0, 6, 7.5], [0, 0.5, -0.4], 700);
          },
          meta: { cumple: c => c.bien === 3, bien: 'Si rompes la primera, te reclama tu conciencia (moral); la segunda, el grupo con una mala mirada (social); la tercera, el Estado con una multa (jurídica).', resuelve(c) { c.lugar = [0, 1, 2]; c.bien = 3; } },
        },
        20: {
          invita: 'Toca las tres piezas sueltas para armar un Estado sobre la mesa. Mira qué aporta cada una y si alguna podría faltar.',
          pon(T, c) {
            c.muestra('nada'); c.puestas = 0;
            const tierra = T.grupo({ en: [-3.4, 0, 1.2] });
            T.caja({ t: [2.4, 0.3, 1.6], c: 'c', en: [0, 0.15, 0], dentro: tierra, redondo: 0.2 });
            T.cono({ r: 0.4, h: 0.6, c: 'c3', en: [-0.5, 0.6, -0.2], dentro: tierra });
            T.tubo([[0.1, 0.33, -0.8], [0.6, 0.33, 0], [0.3, 0.33, 0.8]], { r: 0.08, c: 'b', dentro: tierra });
            const gente = T.grupo({ en: [0, 0, 1.6] });
            [[-0.5, 0], [0, -0.3], [0.5, 0.1], [0.1, 0.35]].forEach(([x, z], k) => persona(T, [x, 0, z], k % 2 ? 'a' : 'b', gente));
            const poder = T.grupo({ en: [3.4, 0, 1.2] });
            T.caja({ t: [1.6, 0.2, 1], c: 'n1', en: [0, 0.1, 0], dentro: poder });
            [-0.5, 0, 0.5].forEach(x => T.cilindro({ r: 0.1, h: 0.8, c: 'blanco', en: [x, 0.6, 0], dentro: poder }));
            T.cono({ r: 0.95, h: 0.45, c: 'n1', en: [0, 1.22, 0], dentro: poder });
            const lee = T.etiqueta('faltan piezas', { en: [0, 3.2, -0.6], cls: 'grande' });
            const sitio = { territorio: [0, 0, -0.6], 'población': [-0.4, 0.3, -0.4], 'poder político': [0.6, 0.3, -0.9] };
            [[tierra, 'territorio'], [gente, 'población'], [poder, 'poder político']].forEach(([g, n]) => {
              const e = T.etiqueta(n, { obj: g, off: [0, 1.7, 0] });
              let puesta = false;
              T.toca(g, () => {
                if (puesta) return; puesta = true; c.puestas++;
                T.anima(g, { en: sitio[n] }, 650, { resorte: true }); e.texto(n);
                lee.texto(c.puestas === 3 ? 'territorio + población + poder político = Estado' : `van ${c.puestas} de 3: todavía no es un Estado`);
              });
            });
            T.camara([0, 6.5, 8], [0, 0.6, 0], 700);
          },
          meta: { cumple: c => c.puestas === 3, bien: 'Un Estado necesita las tres: territorio (tierra, ríos y mares), población (la gente) y un poder político organizado según la Constitución.', resuelve(c) { c.puestas = 3; } },
        },
        24: {
          invita: 'Este Estado ya está armado. Toca la urna dos veces para hacer elecciones y fíjate qué cambia en la maqueta y qué se queda igual.',
          pon(T, c) {
            c.muestra('nada'); c.cambios = 0;
            T.caja({ t: [3, 0.3, 2], c: 'c', en: [0, 0.15, -0.6], redondo: 0.2 });
            [[-1, -1], [-0.5, 0], [0.9, -0.1], [1.1, -1.2]].forEach(([x, z], k) => persona(T, [x, 0.3, z], k % 2 ? 'a' : 'b'));
            const casa = T.grupo({ en: [0, 0.3, -1.1] });
            [-0.4, 0, 0.4].forEach(x => T.cilindro({ r: 0.08, h: 0.7, c: 'blanco', en: [x, 0.35, 0], dentro: casa }));
            T.cono({ r: 0.75, h: 0.4, c: 'n1', en: [0, 0.9, 0], dentro: casa });
            const gob = T.grupo({ en: [0, 1.45, -1.1] });
            persona(T, [-0.25, 0, 0], 'd', gob); persona(T, [0.25, 0, 0], 'd', gob);
            const eG = T.etiqueta('gobierno 1', { obj: gob, off: [0, 1.2, 0] });
            T.etiqueta('Estado: territorio, gente y poder', { en: [0, 0.2, 0.9], cls: 'num' });
            const urna = T.caja({ t: [0.8, 0.8, 0.8], c: 'a1', en: [3.2, 0.4, 0.6], redondo: 0.2 });
            T.caja({ t: [0.4, 0.05, 0.08], c: 'n', en: [0, 0.41, 0], dentro: urna, sombra: false });
            T.etiqueta('urna', { obj: urna, off: [0, 0.8, 0] });
            const tonos = ['d', 'b', 'c'];
            T.toca(urna, () => {
              c.cambios++;
              T.anima(gob, { en: [0, 2.6, -1.1], opac: 0 }, 350).then?.(() => { T.color(gob, tonos[c.cambios % 3]); return T.anima(gob, { en: [0, 1.45, -1.1], opac: 1 }, 500, { resorte: true }); });
              eG.texto(`gobierno ${c.cambios + 1}`);
              T.dice('Cambió el gobierno. El territorio, la gente y las instituciones siguen ahí.');
            });
            T.camara([1, 5.5, 7], [0.5, 0.8, -0.4], 700);
          },
          meta: { cumple: c => c.cambios >= 2, bien: 'Con cada elección cambian quienes gobiernan, pero el Estado permanece. Y la Constitución dice hasta dónde llega el poder de cada gobierno.', resuelve(c) { c.cambios = 2; } },
        },
      },
    },
  };
})();
