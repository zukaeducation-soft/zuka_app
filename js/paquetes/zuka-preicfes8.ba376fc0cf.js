// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/tres-icf-sc-bases.js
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
;
//#archivo js/tres-icf-sc-ciudadania.js
// Maqueta 3D del mundo «Ciudadanía» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: bandejas de derecho, deber y favor, una balanza de derechos y deberes y dos casas para ver el límite de una
// libertad. Lección 2: tres pisos del Estado (Nación, departamento, municipio) y las torres de las altas cortes.
// Lección 3: un tablero del país con sus grupos étnicos, sus lenguas y una obra que debe consultar antes de entrar.
// Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  const casita = (T, en, c, techo, dentro) => {
    const g = T.grupo({ en, dentro });
    T.caja({ t: [0.6, 0.45, 0.6], c, en: [0, 0.23, 0], dentro: g, redondo: 0.1 });
    T.cono({ r: 0.5, h: 0.4, c: techo, en: [0, 0.65, 0], dentro: g });
    return g;
  };
  // Fichas que se pasan de un lugar a otro con cada toque; `lugares` son posiciones [x, y, z].
  const fichasQueRotan = (T, c, fichas, lugares, dice) => {
    c.lugar = fichas.map(f => f[2]); c.bien = 0;
    const cuenta = () => { c.bien = fichas.filter((f, k) => c.lugar[k] === f[1]).length; };
    fichas.forEach(([t], k) => {
      const en = l => [lugares[l][0], lugares[l][1] + k * 0.26, lugares[l][2]];
      const f = T.caja({ t: [2.1, 0.22, 0.9], c: 'blanco', en: en(c.lugar[k]), redondo: 0.3 });
      T.etiqueta(t, { obj: f, off: [0, 0.4, 0] });
      T.toca(f, () => { c.lugar[k] = (c.lugar[k] + 1) % lugares.length; cuenta(); T.anima(f, { en: en(c.lugar[k]) }, 450, { resorte: true }); dice(c.lugar[k]); });
    });
    cuenta();
  };

  TRES.escenas['icf-sc-ciudadania'] = {
    titulo: 'Derechos, Estado y diversidad en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { bien: 0, lugar: [], equilibra: false, r: 1, pisos: {}, casos: 0, vistos: {}, sitio: 0, consulta: false, via: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- tres pisos del Estado: Nación, departamento, municipio (uno dentro del otro) ---
      const pisos = c.pisos3 = T.grupo();
      c.disco = [[3.2, 'a', 'Nación'], [2.1, 'b', 'departamento'], [1.1, 'c', 'municipio']].map(([r, col, n], k) => {
        const d = T.cilindro({ r, h: 0.3, c: col, en: [-1.5, 0.15 + k * 0.32, 0], dentro: pisos });
        d.userData.e = T.etiqueta(n, { obj: d, off: [r * 0.75, 0.3, r * 0.55] });
        return d;
      });

      // --- tablero del país: tierra, mar Caribe arriba, Pacífico a la izquierda y la isla ---
      const pais = c.pais = T.grupo();
      T.caja({ t: [8.6, 0.12, 4.6], c: 'c3', en: [0.4, 0.06, 0.2], dentro: pais, redondo: 0.1 });
      T.caja({ t: [10.2, 0.04, 0.6], c: 'b', en: [0, 0.03, -2.5], dentro: pais, sombra: false });
      T.caja({ t: [0.6, 0.04, 4.6], c: 'b', en: [-4.8, 0.03, 0.2], dentro: pais, sombra: false });
      T.cilindro({ r: 0.3, h: 0.12, c: 'c3', en: [-4.5, 0.06, -2.5], dentro: pais });

      c.muestra = cual => { T.ver(pisos, cual === 'pisos'); T.ver(pais, cual === 'pais'); c.disco.forEach(d => d.userData.e.ver(cual === 'pisos')); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-ciudadania-1': {
        4: {
          invita: 'Tres bandejas y tres fichas. Toca cada ficha para pasarla de bandeja hasta que cada una quede donde va. Pregúntate: ¿alguien está obligado a hacerlo?',
          pon(T, c) {
            c.muestra('nada');
            const lug = [[-3.2, 0.42, -0.2], [0, 0.42, -0.2], [3.2, 0.42, -0.2]];
            ['derecho · se exige', 'deber · se cumple', 'favor · se agradece'].forEach((n, k) => {
              const b = T.caja({ t: [2.6, 0.2, 1.8], c: ['a', 'c', 'b'][k], en: [lug[k][0], 0.1, lug[k][2]], redondo: 0.3 });
              T.etiqueta(n, { obj: b, off: [0, 0, 1.3] });
            });
            fichasQueRotan(T, c, [['Que te atiendan en urgencias', 0, 2], ['Respetar la fila', 1, 0], ['Que te presten un cuaderno', 2, 1]], lug,
              l => T.dice(['Aquí: alguien está obligado contigo y lo puedes exigir.', 'Aquí: te toca a ti cumplirlo.', 'Aquí: nadie está obligado; si pasa, se agradece.'][l]));
            T.camara([0, 6.5, 7.5], [0, 0.4, -0.2], 700);
          },
          meta: { cumple: c => c.bien === 3, bien: 'La atención de urgencias se exige: es un derecho. Respetar la fila te toca: es un deber. Prestar el cuaderno nadie lo obliga: es un favor.', resuelve(c) { c.lugar = [0, 1, 2]; c.bien = 3; } },
        },
        18: {
          invita: 'En un plato de la balanza está tu derecho a estudiar. Toca la pesa que lo equilibra: ¿qué tiene que ir del otro lado para que ese derecho no quede suelto?',
          pon(T, c) {
            c.muestra('nada'); c.equilibra = false;
            const bal = T.grupo({ en: [0, 0, -0.6] });
            T.cilindro({ r: 0.1, h: 2.2, c: 'gris', en: [0, 1.1, 0], dentro: bal });
            const brazo = T.grupo({ en: [0, 2.2, 0], dentro: bal });
            T.caja({ t: [4.4, 0.1, 0.12], c: 'gris', dentro: brazo });
            const izq = T.cilindro({ r: 0.7, h: 0.08, c: 'a', en: [-2.1, -0.7, 0], dentro: brazo });
            const der = T.cilindro({ r: 0.7, h: 0.08, c: 'c', en: [2.1, -0.7, 0], dentro: brazo });
            T.caja({ t: [0.9, 0.5, 0.6], c: 'a1', en: [0, 0.3, 0], dentro: izq });
            T.etiqueta('derecho a estudiar', { obj: izq, off: [0, 1, 0] });
            brazo.rotation.z = 0.25;
            const pesas = [['un favor de un vecino', false], ['el Estado da un cupo', true], ['una buena intención', false]];
            pesas.forEach(([n, ok], k) => {
              const p = T.caja({ t: [0.9, 0.5, 0.6], c: 'blanco', en: [-2.6 + k * 2.6, 0.25, 1.9], redondo: 0.25 });
              T.etiqueta(n, { obj: p, off: [0, 0.6, 0] });
              T.toca(p, () => {
                if (ok) { c.equilibra = true; T.color(p, 'c'); T.anima(p, { en: [2.1, 1.85, -0.6] }, 700); T.anima(brazo, { rot: [0, 0, 0] }, 900, { resorte: true }); T.dice('Equilibrada: el derecho tiene quien responda por él.'); }
                else { T.anima(p, { esc: 1.15 }, 200).then?.(() => T.anima(p, { esc: 1 }, 300)); T.dice('Eso no obliga a nadie: la balanza sigue caída.'); }
              });
            });
            T.camara([0, 4.5, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.equilibra, bien: 'Tu derecho a estudiar obliga al Estado a darte un cupo. No hay derechos sueltos: a cada uno le corresponde un deber de alguien.', resuelve(c) { c.equilibra = true; } },
        },
        22: {
          invita: 'Ana pone música en su casa a medianoche. Agranda la onda del sonido con el mando todo lo que puedas sin que entre a la casa del vecino, que duerme.',
          pon(T, c) {
            c.muestra('nada'); c.r = 1;
            const ana = casita(T, [-2.6, 0, 0], 'a', 'a3');
            const vec = casita(T, [2.6, 0, 0], 'c', 'c3');
            T.etiqueta('casa de Ana', { obj: ana, off: [0, 1.2, 0] });
            T.etiqueta('vecino que duerme', { obj: vec, off: [0, 1.2, 0] });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1.6, 0.2, 2.3] });
            const lee = T.etiqueta('', { en: [0, 2.6, -1], cls: 'grande' });
            let onda = null;
            c.pintaL = () => {
              if (onda) T.quita(onda);
              const pisa = c.r >= 4;
              onda = T.toro({ r: c.r, grosor: 0.06, c: pisa ? 'bad' : 'b', en: [-2.6, 0.3, 0], rot: [Math.PI / 2, 0, 0], brillo: true });
              lee.texto(pisa ? 'la música entra donde el vecino descansa: se pasó del límite' : `onda de ${c.r} m · el vecino descansa`);
            };
            T.camara([0, 7.5, 6.5], [0, 0, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Volumen', texto: v => `${v}`, mapa: v => -2.6 + v * 0.8, al: v => { c.r = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.r === 3, bien: 'Ana usa su libertad hasta donde empieza el derecho del vecino a descansar. Un derecho se usa sin pisar los derechos de los demás.', resuelve(c) { c.r = 3; c.pintaL?.(); } },
        },
      },
      'icf-sc-ciudadania-2': {
        4: {
          invita: 'País, departamento y municipio están uno dentro de otro. Toca cada piso para levantarlo y ver qué territorio abarca.',
          pon(T, c) {
            c.muestra('pisos'); c.pisos = {};
            const que = ['la Nación: lo que vale para todo el país', 'el departamento, como Antioquia o Nariño', 'el municipio: el más cercano a la gente'];
            c.disco.forEach((d, k) => {
              d.position.y = 0.15 + k * 0.32;
              T.toca(d, () => {
                c.pisos[k] = true;
                T.anima(d, { en: [-1.5, 0.15 + k * 0.32 + 0.6, 0] }, 350).then?.(() => T.anima(d, { en: [-1.5, 0.15 + k * 0.32, 0] }, 600, { resorte: true }));
                T.dice(`Este piso es ${que[k]}.`);
              });
            });
            T.camara([1, 6.5, 7.5], [-1, 0.4, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.pisos).length === 3, bien: 'La Nación abarca todo el país; dentro está cada departamento y, dentro de este, cada municipio. Tres niveles, cada uno con sus autoridades.', resuelve(c) { c.pisos = { 0: 1, 1: 1, 2: 1 }; } },
        },
        6: {
          invita: 'Tres normas sueltas: ley, ordenanza y acuerdo. Toca cada una para moverla de piso hasta que quede en el nivel de quien la expide.',
          pon(T, c) {
            c.muestra('pisos');
            c.disco.forEach((d, k) => { d.position.y = 0.15 + k * 0.32; });
            const lug = [[2.6, 0.2, -1.6], [2.6, 0.2, 0], [2.6, 0.2, 1.6]];
            [['Nación · Congreso', 'a'], ['departamento · asamblea', 'b'], ['municipio · concejo', 'c']].forEach(([n, col], k) => {
              const b = T.caja({ t: [2.4, 0.18, 1.3], c: col, en: [2.6, 0.09, lug[k][2]], redondo: 0.3 });
              T.etiqueta(n, { obj: b, off: [0, 0, 0.85] });
            });
            fichasQueRotan(T, c, [['ley', 0, 1], ['ordenanza', 1, 2], ['acuerdo', 2, 0]], lug.map(([x, y, z]) => [x, y + 0.15, z]),
              l => T.dice(['En la Nación decide el Congreso.', 'En el departamento decide la asamblea.', 'En el municipio decide el concejo.'][l]));
            T.camara([1.5, 6.5, 7.5], [0.5, 0.4, 0], 700);
          },
          meta: { cumple: c => c.bien === 3, bien: 'El Congreso hace leyes para todo el país, la asamblea ordenanzas para el departamento y el concejo acuerdos para el municipio.', resuelve(c) { c.lugar = [0, 1, 2]; c.bien = 3; } },
        },
        14: {
          invita: 'Arriba sale un caso. Toca la torre de la corte que lo decide al final; si fallas, la maqueta te dice de qué se encarga esa corte.',
          pon(T, c) {
            c.muestra('nada'); c.casos = 0;
            const cortes = [['Corte Constitucional', 'la Constitución'], ['Corte Suprema', 'lo penal, lo civil y lo laboral'], ['Consejo de Estado', 'las demandas contra las autoridades']];
            const casos = [['Una ley parece ir contra la Constitución', 0], ['Un despido llega hasta la última instancia', 1], ['Una demanda contra una alcaldía', 2]];
            const tarjeta = T.caja({ t: [6, 0.9, 0.12], c: 'blanco', en: [0, 3.4, -1.6], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: tarjeta, off: [0, 0, 0.2], cls: 'grande' });
            c.pintaL = () => lee.texto(c.casos < 3 ? casos[c.casos][0] : 'Cada caso llegó a su corte.');
            cortes.forEach(([n, tema], k) => {
              const torre = T.grupo({ en: [-3 + k * 3, 0, 0.4] });
              T.caja({ t: [1.2, 2, 1.2], c: ['c', 'a', 'b'][k], en: [0, 1, 0], dentro: torre, redondo: 0.15 });
              T.cono({ r: 0.95, h: 0.6, c: 'n1', en: [0, 2.3, 0], dentro: torre });
              T.etiqueta(n, { obj: torre, off: [0, -0.2, 1] });
              T.toca(torre, () => {
                if (c.casos >= 3) return;
                if (casos[c.casos][1] === k) { T.brillo(torre, true, 'blanco'); c.casos++; T.dice('Esa es.'); c.pintaL(); }
                else T.dice(`${k === 2 ? 'El' : 'La'} ${n} se encarga de ${tema}. ¿De qué trata este caso?`);
              });
            });
            c.pintaL();
            T.camara([0, 5, 8.5], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.casos >= 3, bien: 'Lo que choca con la Constitución va a la Corte Constitucional; lo penal, civil y laboral, a la Corte Suprema; las demandas contra autoridades, hasta el Consejo de Estado.', resuelve(c) { c.casos = 3; c.pintaL?.(); } },
        },
      },
      'icf-sc-ciudadania-3': {
        4: {
          invita: 'En este tablero del país viven cinco grupos étnicos. Toca cada caserío para saber quiénes son y dónde viven.',
          pon(T, c) {
            c.muestra('pais'); c.vistos = {};
            const grupos = [['raizales', [-4.5, -2.5], 'del archipiélago de San Andrés'], ['palenqueros', [-1.2, -1.6], 'de San Basilio de Palenque'],
              ['comunidades negras', [-3.6, 0.6], 'en muchas regiones, sobre todo en las costas'], ['pueblos indígenas', [2.2, 1.2], 'más de cien pueblos, cada uno con su historia'],
              ['pueblo Rrom', [0.6, -0.4], 'el pueblo gitano']];
            grupos.forEach(([n, [x, z], donde], k) => {
              const g = casita(T, [x, 0.12, z], ['b', 'a', 'c', 'd', 'a1'][k], 'n1');
              const e = T.etiqueta('?', { obj: g, off: [0, 1.1, 0] });
              T.toca(g, () => { c.vistos[k] = true; e.texto(n); T.anima(g, { esc: 1.25 }, 400, { resorte: true }); T.dice(`${n[0].toUpperCase()}${n.slice(1)}: ${donde}.`); });
            });
            T.camara([0, 8.5, 6], [0, 0, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.vistos).length === 5, bien: 'Pueblos indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: todos colombianos y con los mismos derechos.', resuelve(c) { c.vistos = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }; } },
        },
        10: {
          invita: 'Lleva al viajero con el mando por cinco lugares del país y lee qué lenguas son oficiales en cada uno. ¿Cuál se oye en todos?',
          pon(T, c) {
            c.muestra('pais'); c.sitio = 0; c.vistos = {};
            const lugares = [['San Andrés', [-4.5, -2.5], 'creole'], ['San Basilio de Palenque', [-1.2, -1.6], 'lengua palenquera'], ['Cauca', [-2.4, 1.4], 'nasa yuwe'],
              ['La Guajira', [1.8, -2.1], 'wayuunaiki'], ['Bogotá', [0.4, 0.4], '']];
            lugares.forEach(([n, [x, z]]) => { const p = T.cilindro({ r: 0.3, h: 0.1, c: 'a1', en: [x, 0.17, z] }); T.etiqueta(n, { obj: p, off: [0, 0.35, 0.45], cls: 'num' }); });
            const viajero = persona(T, [-4.5, 0.12, -2.5], 'd');
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.2, 2.6] });
            const lee = T.etiqueta('', { en: [0, 2.8, -1], cls: 'grande' });
            c.pintaL = () => {
              c.vistos[c.sitio] = true;
              const [n, [x, z], lengua] = lugares[c.sitio];
              T.anima(viajero, { en: [x, 0.22, z] }, 600);
              lee.texto(`${n}: castellano${lengua ? ` y ${lengua}` : ''}`);
            };
            T.camara([0, 8, 6.5], [0, 0, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Lugar', texto: v => lugares[v][0], mapa: v => -4 + v * 2, al: v => { c.sitio = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => Object.keys(c.vistos).length === 5, bien: 'El castellano es oficial en todo el país; cada lengua de un grupo étnico también es oficial en su territorio.', resuelve(c) { c.vistos = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 }; c.sitio = 4; c.pintaL?.(); } },
        },
        16: {
          invita: 'Una empresa quiere llevar una carretera hasta la mina, al otro lado del resguardo. Arrastra la obra hacia allá y descubre qué falta antes de entrar.',
          pon(T, c) {
            c.muestra('pais'); c.consulta = false; c.via = 0;
            const borde = T.toro({ r: 1.4, grosor: 0.06, c: 'c', en: [1.6, 0.14, 0.4], rot: [Math.PI / 2, 0, 0] });
            T.etiqueta('resguardo indígena', { obj: borde, off: [0, 0.4, 1.7] });
            const comunidad = T.grupo({ en: [1.6, 0.12, 0.4] });
            [[-0.4, 0], [0.4, 0.2], [0, -0.4]].forEach(([x, z]) => casita(T, [x, 0, z], 'd', 'n1', comunidad));
            const mina = T.cono({ r: 0.5, h: 0.8, c: 'gris', en: [4.3, 0.5, 0.4] });
            T.etiqueta('mina', { obj: mina, off: [0, 0.8, 0] });
            const maquina = T.caja({ t: [0.6, 0.4, 0.5], c: 'd', en: [-3.6, 0.35, 0.4], redondo: 0.2 });
            const lee = T.etiqueta('', { en: [0, 2.8, -1.4], cls: 'grande' });
            let via = null;
            const X = v => -3.6 + v * 0.8;
            c.pintaL = () => {
              const tope = c.consulta ? 10 : 3;   // sin consulta, la obra se detiene en el borde del resguardo
              const v = Math.min(c.via, tope);
              if (via) T.quita(via);
              via = T.caja({ t: [Math.max(0.05, v * 0.8), 0.06, 0.4], c: 'n1', en: [-3.6 + v * 0.4, 0.15, 0.4], sombra: false });
              maquina.position.x = X(v);
              lee.texto(!c.consulta && c.via > 3 ? 'alto: falta consultar a la comunidad antes' : c.consulta ? 'la comunidad fue consultada antes de la obra' : `la vía avanza ${v} tramos`);
            };
            T.toca(comunidad, () => { c.consulta = true; T.brillo(comunidad, true, 'blanco'); T.dice('Consulta previa: la comunidad conoce el proyecto y es escuchada antes de que empiece.'); c.pintaL(); });
            T.camara([0, 7, 7], [0, 0, 0.3], 700);
            T.arrastra(maquina, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Avance de la obra', texto: v => `${v} tramos`, mapa: X, al: v => { c.via = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.consulta && c.via === 10, bien: 'Antes de una obra en el territorio de un grupo étnico hay que consultarlo: la consulta previa va antes, no después. Es un derecho, no un favor.', resuelve(c) { c.consulta = true; c.via = 10; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-constitucion.js
// Maqueta 3D del mundo «La Constitución» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: un edificio del poder sobre la placa de la Constitución, con tres columnas (las ramas) y tres lámparas que
// vigilan (los órganos de control). Lección 2: una mesa de herramientas para reclamar derechos y un calendario de la tutela.
// Lo de cada acto (personas, casos, mandos) se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-constitucion'] = {
    titulo: 'El poder y los derechos en 3D: arrastra para girar, toca las columnas, las lámparas y las herramientas',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { subidos: 0, ramas: {}, lamparas: {}, vistos: {}, casos: 0, dia: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- edificio del poder: placa de la Constitución, tres columnas y techo ---
      const poder = c.poder = T.grupo();
      c.placa = T.caja({ t: [6, 0.25, 3], c: 'a1', en: [0, 0.13, -0.4], dentro: poder, redondo: 0.15 });
      T.etiqueta('Constitución de 1991', { obj: c.placa, off: [0, 0.1, 1.75] });
      c.columnas = ['legislativa', 'ejecutiva', 'judicial'].map((n, k) => {
        const col = T.cilindro({ r: 0.32, h: 2.2, c: ['a', 'b', 'c'][k], en: [-1.8 + k * 1.8, 1.35, -1.1], dentro: poder });
        T.etiqueta(n, { obj: col, off: [0, -0.4, 0.6] });
        return col;
      });
      T.caja({ t: [5, 0.3, 1.2], c: 'n1', en: [0, 2.6, -1.1], dentro: poder, redondo: 0.2 });

      // --- órganos de control: lámparas que apuntan a dinero, conducta y derechos ---
      const control = c.control = T.grupo();
      c.blancos = [];
      const monedas = T.grupo({ en: [-3, 0, 1.6], dentro: control });
      for (let k = 0; k < 4; k++) T.cilindro({ r: 0.35, h: 0.1, c: 'd', en: [0, 0.06 + k * 0.11, 0], dentro: monedas });
      T.etiqueta('dinero público', { obj: monedas, off: [0, 0.8, 0.4] });
      const func = persona(T, [0, 0, 1.6], 'n1', control);
      T.caja({ t: [0.5, 0.35, 0.1], c: 'blanco', en: [0.28, 0.35, 0.15], dentro: func });
      T.etiqueta('funcionario', { obj: func, off: [0, 1.15, 0.4] });
      const escudo = T.cilindro({ r: 0.4, h: 0.12, c: 'c', en: [3, 0.5, 1.6], rot: [Math.PI / 2, 0, 0], dentro: control });
      T.etiqueta('derechos', { obj: escudo, off: [0, 0.8, 0.4] });
      c.blancos = [[-3, 0.4, 1.6], [0, 0.6, 1.6], [3, 0.5, 1.6]];

      c.muestra = cual => { T.ver(poder, cual === 'poder' || cual === 'todo'); T.ver(control, cual === 'todo'); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-constitucion-1': {
        4: {
          invita: 'Toca a cada persona para subirla a la placa de las reglas más altas del país. ¿Queda alguien por fuera, aunque mande mucho?',
          pon(T, c) {
            c.muestra('poder'); c.subidos = 0;
            const gente = [['ciudadana', 'b'], ['alcalde', 'a'], ['jueza', 'c'], ['presidente', 'd']];
            gente.forEach(([n, col], k) => {
              const p = persona(T, [-3.6 + k * 2.4, 0, 2.2], col);
              const e = T.etiqueta(n, { obj: p, off: [0, 1.1, 0] });
              let arriba = false;
              T.toca(p, () => {
                if (arriba) return; arriba = true; c.subidos++;
                T.anima(p, { en: [-2.1 + k * 1.4, 0.26, 0.6] }, 600, { resorte: true });
                e.texto(`${n} · bajo la Constitución`);
                T.dice(c.subidos === 4 ? 'Los cuatro quedaron sobre la placa: nadie está por encima de esas reglas.' : 'Sube. Las reglas más altas también la obligan.');
              });
            });
            T.camara([0, 6, 8.5], [0, 0.6, 0.4], 700);
          },
          meta: { cumple: c => c.subidos === 4, bien: 'Todos quedan bajo la Constitución: quien vota y también quien gobierna o juzga. Es como el reglamento de un torneo, que obliga a jugadores y árbitros.', resuelve(c) { c.subidos = 4; } },
        },
        10: {
          invita: 'Este edificio se sostiene en tres columnas. Toca cada una para ver qué hace, y piensa qué pasaría si una sola persona tuviera las tres.',
          pon(T, c) {
            c.muestra('poder'); c.ramas = {};
            const tareas = ['hace las leyes', 'gobierna y hace cumplir las leyes', 'resuelve conflictos según la ley'];
            const lee = T.etiqueta('', { en: [0, 3.5, -1.1], cls: 'grande' });
            c.columnas.forEach((col, k) => {
              T.brillo(col, false);
              T.toca(col, () => {
                c.ramas[k] = true; c.columnas.forEach((o, j) => T.brillo(o, j === k, 'blanco'));
                lee.texto(`rama ${['legislativa', 'ejecutiva', 'judicial'][k]}: ${tareas[k]}`);
                if (Object.keys(c.ramas).length === 3) T.dice('Tres tareas separadas: si alguien las tuviera todas, nadie podría frenarlo.');
              });
            });
            T.camara([0, 4.5, 7.5], [0, 1.3, -0.6], 700);
          },
          meta: { cumple: c => Object.keys(c.ramas).length === 3, bien: 'La legislativa hace las leyes, la ejecutiva gobierna y la judicial resuelve conflictos. Separadas, cada una frena a las otras.', resuelve(c) { c.ramas = { 0: true, 1: true, 2: true }; } },
        },
        16: {
          invita: 'Tres lámparas vigilan el edificio sin gobernar. Toca cada una y mira hacia dónde apunta su luz: ¿qué revisa cada una?',
          pon(T, c) {
            c.muestra('todo'); c.lamparas = {};
            c.columnas.forEach(o => T.brillo(o, false));
            const nombres = ['Contraloría', 'Procuraduría', 'Defensoría'], que = ['sigue el dinero público', 'investiga la conducta del funcionario', 'acompaña al ciudadano en sus derechos'];
            nombres.forEach((n, k) => {
              const x = [-3, 0, 3][k], lam = T.grupo({ en: [x + (k - 1) * 0.6, 0, 3.4] });
              T.cilindro({ r: 0.05, h: 1.8, c: 'gris', en: [0, 0.9, 0], dentro: lam });
              const cab = T.cono({ r: 0.32, h: 0.5, c: 'oro', en: [0, 1.85, 0], rot: [-2.3, 0, 0], dentro: lam });
              T.etiqueta(n, { obj: lam, off: [0, 2.4, 0] });
              let haz = null;
              T.toca(lam, () => {
                c.lamparas[k] = true; T.brillo(cab, true, 'oro');
                if (!haz) { const [bx, by, bz] = c.blancos[k]; haz = T.linea([[x + (k - 1) * 0.6, 1.85, 3.3], [bx, by + 0.3, bz]], { r: 0.09, c: 'oro', opac: 0.45, brillo: 'oro' }); }
                T.dice(`${n}: ${que[k]}. No hace leyes ni gobierna: vigila.`);
              });
            });
            T.camara([0, 5, 9.5], [0, 0.8, 1], 700);
          },
          meta: { cumple: c => Object.keys(c.lamparas).length === 3, bien: 'La Contraloría sigue el dinero, la Procuraduría la conducta de los funcionarios y la Defensoría los derechos: tres preguntas distintas.', resuelve(c) { c.lamparas = { 0: true, 1: true, 2: true }; } },
        },
      },
      'icf-sc-constitucion-2': {
        6: {
          invita: 'Toca a la persona enferma y después al bosque del pueblo. Mira a cuántas personas alcanza el círculo de cada derecho.',
          pon(T, c) {
            c.muestra('nada'); c.vistos = {};
            T.plano({ t: [9.4, 5], c: 'c3', en: [0, 0.02, 0] });
            const gente = [[-3.5, -1], [-2, 1.5], [0.5, -1.6], [1.5, 1.2], [3.6, -0.4], [-0.6, 0.6]].map(([x, z], k) => persona(T, [x, 0, z], k ? 'b' : 'a'));
            T.etiqueta('persona enferma', { obj: gente[0], off: [0, 1.1, 0] });
            const bosque = T.grupo({ en: [2.6, 0, -1.6] });
            [[0, 0], [0.6, 0.3], [-0.5, 0.4]].forEach(([x, z]) => { T.cilindro({ r: 0.08, h: 0.5, c: 'n1', en: [x, 0.25, z], dentro: bosque }); T.cono({ r: 0.4, h: 1, c: 'c', en: [x, 1, z], dentro: bosque }); });
            T.etiqueta('bosque del pueblo', { obj: bosque, off: [0, 1.8, 0] });
            const aro = (en, r, col) => T.anima(T.toro({ r, grosor: 0.05, c: col, en, rot: [Math.PI / 2, 0, 0], esc: 0.05, brillo: true }), { esc: 1 }, 700, { resorte: true });
            T.toca(gente[0], () => { if (c.vistos.una) return; c.vistos.una = true; aro([-3.5, 0.1, -1], 0.7, 'a'); T.dice('La salud y la vida de esta persona: un derecho fundamental, suyo.'); });
            T.toca(bosque, () => { if (c.vistos.todos) return; c.vistos.todos = true; aro([0, 0.1, 0], 4.6, 'c'); T.dice('El bosque y el aire limpio son de todos a la vez: derecho colectivo.'); });
            T.camara([0, 8, 7.5], [0, 0, 0], 700);
          },
          meta: { cumple: c => !!(c.vistos.una && c.vistos.todos), bien: 'La salud de esa persona es un derecho fundamental suyo; el bosque y el aire son de todos a la vez: derecho colectivo.', resuelve(c) { c.vistos = { una: true, todos: true }; } },
        },
        10: {
          invita: 'Arriba aparece un caso. Toca la herramienta que lo protege: el escudo o el árbol. Si fallas, la maqueta te dice para qué sirve esa.',
          pon(T, c) {
            c.muestra('nada'); c.casos = 0;
            const casos = [['A una niña la sacan del colegio por su religión', 0], ['Una fábrica ensucia el río del que bebe todo el pueblo', 1], ['A un señor le niegan una cirugía urgente', 0]];
            const escudo = T.grupo({ en: [-2, 0, 0.6] });
            T.cilindro({ r: 0.8, h: 0.18, c: 'a', en: [0, 1, 0], rot: [Math.PI / 2, 0, 0], dentro: escudo });
            T.cilindro({ r: 0.06, h: 0.9, c: 'gris', en: [0, 0.45, 0.1], dentro: escudo });
            T.etiqueta('tutela', { obj: escudo, off: [0, 2.1, 0] });
            const arbol = T.grupo({ en: [2, 0, 0.6] });
            T.cilindro({ r: 0.12, h: 0.8, c: 'n1', en: [0, 0.4, 0], dentro: arbol });
            T.esfera({ r: 0.7, c: 'c', en: [0, 1.3, 0], dentro: arbol });
            T.etiqueta('acción popular', { obj: arbol, off: [0, 2.3, 0] });
            const tarjeta = T.caja({ t: [5.6, 0.9, 0.12], c: 'blanco', en: [0, 3, -1.2], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: tarjeta, off: [0, 0, 0.2], cls: 'grande' });
            c.pintaL = () => lee.texto(c.casos < casos.length ? casos[c.casos][0] : 'Los tres casos tienen su herramienta.');
            [[escudo, 0], [arbol, 1]].forEach(([obj, h]) => T.toca(obj, () => {
              if (c.casos >= casos.length) return;
              if (casos[c.casos][1] === h) { T.anima(obj, { esc: 1.15 }, 300, { resorte: true }).then?.(() => T.anima(obj, { esc: 1 }, 300)); c.casos++; T.dice('Esa es.'); c.pintaL(); }
              else T.dice(h === 0 ? 'La tutela protege el derecho fundamental de una persona. ¿Este daño es de alguien o de todos?' : 'La acción popular protege lo que es de todos. ¿Este daño es de todos a la vez?');
            }));
            c.pintaL();
            T.camara([0, 5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.casos >= 3, bien: 'El daño de una persona en un derecho fundamental se protege con tutela; lo que es de todos, como el río, con acción popular.', resuelve(c) { c.casos = 3; c.pintaL?.(); } },
        },
        20: {
          invita: 'Una persona presentó una tutela ante un juez. Arrastra el calendario día por día y busca hasta cuándo tiene el juez para decidir.',
          pon(T, c) {
            c.muestra('nada'); c.dia = 1;
            const dias = Array.from({ length: 14 }, (_, k) => {
              const d = T.caja({ t: [0.55, 0.2, 0.7], c: 'n1', en: [-4.1 + k * 0.63, 0.1, 0.4], redondo: 0.25 });
              T.etiqueta(String(k + 1), { obj: d, off: [0, 0.25, 0.55], cls: 'num' });
              return d;
            });
            const juez = persona(T, [3.6, 0, -1.4], 'c');
            const mazo = T.caja({ t: [0.5, 0.2, 0.2], c: 'gris', en: [0.4, 0.75, 0], dentro: juez });
            T.etiqueta('juez', { obj: juez, off: [0, 1.2, 0] });
            const hoy = T.cono({ r: 0.2, h: 0.45, c: 'blanco', en: [-4.1, 0.75, 0.4], rot: [Math.PI, 0, 0] });
            const lee = T.etiqueta('', { en: [0, 2.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              dias.forEach((d, k) => T.color(d, k + 1 > c.dia ? 'n1' : k + 1 <= 10 ? 'b' : 'bad'));
              lee.texto(c.dia < 10 ? `día ${c.dia}: el juez estudia el caso` : c.dia === 10 ? 'día 10: último día para decidir' : `día ${c.dia}: ya se pasó del plazo`);
              T.anima(mazo, { rot: [0, 0, c.dia === 10 ? -0.8 : 0] }, 250);
            };
            T.camara([0, 6, 7.5], [0, 0.4, 0], 700);
            T.arrastra(hoy, { eje: 'x', de: 1, a: 14, paso: 1, valor: 1, nombre: 'Día', texto: v => `día ${v}`, mapa: v => -4.1 + (v - 1) * 0.63, al: v => { c.dia = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.dia === 10, bien: 'El juez tiene máximo diez días para decidir la tutela, y su orden se cumple de inmediato, aunque alguien la impugne.', resuelve(c) { c.dia = 10; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-economia.js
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
;
//#archivo js/tres-icf-sc-fuentes.js
// Maqueta 3D del mundo «Fuentes y evidencias» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Un escritorio de
// investigador: bandejas para separar fuentes, una lupa que pasa sobre documentos, un afiche con su medidor de utilidad,
// barrios donde se toma una muestra, una encuesta que solo llega a quien tiene red, datos que pesan o no sobre una tesis, una
// caricatura que se exagera, un letrero irónico y una propuesta sostenida por columnas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas que se reparten en bandejas: cada toque pasa la ficha a la bandeja siguiente.
  function clasifica(T, g, items, bins, al) {
    const n = bins.length, ancho = 9 / n, bx = k => (k - (n - 1) / 2) * ancho, fx = i => (i - (items.length - 1) / 2) * 2.3;
    bins.forEach((b, k) => {
      const p = T.caja({ t: [ancho - 0.4, 0.14, 2.3], c: b.c || 'a3', en: [bx(k), 0.07, -1.25], dentro: g, redondo: 0.3 });
      T.etiqueta(b.t, { obj: p, off: [0, 0.3, -1.45], cls: 'grande' });
    });
    const est = items.map(() => -1);
    const fichas = items.map((it, i) => ficha(T, g, it.t, [fx(i), 0.3, 1.9], { c: 'b', t: [2.1, 0.3, 0.62] }));
    const coloca = () => {
      const cuenta = bins.map(() => 0);
      fichas.forEach((f, i) => {
        const k = est[i];
        T.anima(f, { en: k < 0 ? [fx(i), 0.3, 1.9] : [bx(k), 0.32, -2.05 + cuenta[k]++ * 0.78] }, 450, { resorte: true });
      });
    };
    fichas.forEach((f, i) => T.toca(f, () => { est[i] = (est[i] + 1) % n; coloca(); al?.(est); }));
    return { est, bien: () => items.every((it, i) => est[i] === it.ok), resuelve() { items.forEach((it, i) => { est[i] = it.ok; }); coloca(); al?.(est); } };
  }
  // Un papel sobre la mesa.
  const papel = (T, g, en, t = [1.6, 0.05, 2]) => T.caja({ t, c: 'blanco', en, dentro: g, redondo: 0.2 });

  TRES.escenas['icf-sc-fuentes'] = {
    titulo: 'Fuentes en 3D: arrastra para girar, toca los documentos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-fuentes-1': {
        // Primarias y secundarias en dos bandejas.
        2: {
          invita: 'Cuatro huellas hablan de una misma huelga. Toca cada una para pasarla a la bandeja de lo hecho en la época o a la de lo hecho mucho después.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { cl: clasifica(T, g, [
              { t: 'Diario de alguien que estuvo allí', ok: 0 },
              { t: 'Foto tomada ese día', ok: 0 },
              { t: 'Libro de historia de hoy', ok: 1 },
              { t: 'Película hecha 60 años después', ok: 1 },
            ], [{ t: 'De la época' }, { t: 'Hecha después', c: 'n1' }]) };
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'El diario y la foto son de la época: fuentes primarias. El libro y la película la cuentan después: secundarias. Ser primaria la hace cercana, no verdadera.', resuelve(c) { c.a.cl.resuelve(); } },
        },
        // La lupa: quién, para quién y para qué.
        4: {
          invita: 'Tres papeles hablan de un mismo lote. Arrastra la lupa sobre cada uno y lee para qué se escribió y qué dice de la tierra.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const docs = [
              { t: 'Aviso: «Tierra fértil y barata»', para: 'Para vender: le conviene decir que es buena' },
              { t: 'Carta a una hermana', para: 'Para contar: «el lote se inunda cada invierno»' },
              { t: 'Acta de gastos', para: 'Para dejar constancia: «se pagaron zanjas para secarlo»' },
            ];
            const ps = docs.map((d, k) => { const p = papel(T, g, [-3 + k * 3, 0.05, -0.6]); p.userData.e = T.etiqueta(d.t, { obj: p, off: [0, 0.3, -1.3] }); return p; });
            const lupa = T.grupo({ en: [-3, 1.2, -0.6], dentro: g });
            T.toro({ r: 0.75, grosor: 0.09, c: 'gris', rot: [Math.PI / 2, 0, 0], dentro: lupa });
            T.cilindro({ r: 0.72, h: 0.03, c: 'b1', opac: 0.35, dentro: lupa });
            T.cilindro({ r: 0.08, h: 1, c: 'gris', en: [0.9, 0, 0.6], rot: [Math.PI / 2, 0, -0.9], dentro: lupa });
            const lee = T.etiqueta('', { obj: lupa, off: [0, 1.2, 0], cls: 'grande' });
            T.arrastra(lupa, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Lupa', texto: v => ['aviso', 'carta', 'acta'][v], mapa: v => -3 + v * 3, al: v => {
              a.vistos.add(v); lee.texto(docs[v].para);
              ps.forEach((p, k) => T.brillo(p, k === v, 'b'));
              if (a.vistos.size === 3) T.dice('La carta y el acta, sin interés en vender, desmienten el aviso.');
            } });
            T.camara([0, 6.5, 7], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'El aviso quería vender; la carta y el acta tenían otros fines y lo desmienten. Dos fuentes con propósitos distintos que coinciden pesan más.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // El mismo afiche, dos preguntas.
        8: {
          invita: 'Toca la perilla para cambiar la pregunta que le haces a este afiche oficial y mira cuánto sube o baja el medidor de lo que te sirve como prueba.',
          pon(T, c) {
            const a = c.a = { preg: 0, toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const afiche = T.caja({ t: [2.6, 3.2, 0.12], c: 'blanco', en: [-1.8, 1.7, -1], dentro: g, redondo: 0.1 });
            T.etiqueta('Afiche oficial: «En nuestro país nadie pasa hambre»', { obj: afiche, off: [0, 0.4, 0.2] });
            // medidor
            T.caja({ t: [0.6, 3, 0.6], c: 'gris', en: [2.2, 1.5, -1], dentro: g, opac: 0.3 });
            const barra = T.caja({ t: [0.5, 1, 0.5], c: 'b', en: [2.2, 0.5, -1], dentro: g });
            const lee = T.etiqueta('', { obj: barra, off: [0, 2.6, 0.4], cls: 'grande' });
            const perilla = T.cilindro({ r: 0.5, h: 0.3, c: 'a', en: [0.3, 0.15, 1.6], dentro: g });
            T.caja({ t: [0.1, 0.12, 0.45], c: 'blanco', en: [0, 0.2, 0.2], dentro: perilla });
            const preg = ['¿Había pobres en ese país?', '¿Qué quería mostrar el gobierno?'];
            const ePreg = T.etiqueta('', { obj: perilla, off: [0, 0.8, 0] });
            const pinta = () => {
              const h = a.preg ? 2.7 : 0.5;
              T.anima(barra, { esc: [1, h, 1], en: [2.2, h / 2, -1] }, 600, { resorte: true });
              T.anima(perilla, { rot: [0, a.preg ? -1.2 : 0, 0] }, 400);
              ePreg.texto(`Pregunta: ${preg[a.preg]}`);
              lee.texto(a.preg ? 'Sirve mucho: prueba directa' : 'Sirve poco: se hizo para convencer');
            };
            T.toca(perilla, () => { a.preg = 1 - a.preg; a.toques++; pinta(); });
            pinta();
            T.camara([0, 5.5, 8], [0, 1.3, -0.5], 800);
          },
          meta: { cumple: c => c.a.preg === 1, bien: 'El mismo afiche sirve poco para saber si había pobres y mucho para saber qué quería mostrar el gobierno: la utilidad de una fuente cambia con la pregunta.', resuelve(c) { c.a.preg = 1; c.a.toques = 1; } },
        },
      },
      'icf-sc-fuentes-2': {
        // Una cucharada de cada barrio.
        0: {
          invita: 'Una encuesta pregunta si la gente quiere más parques. Arrastra la cuchara de barrio en barrio, prueba en cada uno y compara los números que salen.',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const barrios = [['Norte', 72], ['Centro', 55], ['Occidente', 46], ['Sur', 38]];
            const xs = [-3.3, -1.1, 1.1, 3.3];
            barrios.forEach(([n, p], k) => {
              const b = T.grupo({ en: [xs[k], 0, -0.8], dentro: g });
              T.caja({ t: [1.9, 0.1, 2.2], c: 'c3', en: [0, 0.05, 0], dentro: b, redondo: 0.2 });
              for (let i = 0; i < 6; i++) T.caja({ t: [0.45, 0.4 + (i % 3) * 0.25, 0.45], c: 'blanco', en: [-0.55 + (i % 3) * 0.55, 0.3, -0.5 + Math.floor(i / 3) * 0.9], dentro: b, redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.3, 1.5] });
            });
            const cuchara = T.grupo({ en: [xs[0], 1.6, -0.8], dentro: g });
            T.esfera({ r: 0.35, c: 'gris', esc: [1, 0.45, 1.3], dentro: cuchara });
            T.cilindro({ r: 0.06, h: 1.4, c: 'gris', en: [0, 0.3, 0.9], rot: [1.1, 0, 0], dentro: cuchara });
            const lee = T.etiqueta('', { obj: cuchara, off: [0, 1, 0], cls: 'grande' });
            T.arrastra(cuchara, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Barrio', texto: v => barrios[v][0], mapa: v => xs[v], al: v => {
              a.vistos.add(v); lee.texto(`${barrios[v][0]}: ${barrios[v][1]} % quiere más parques`);
              if (a.vistos.size === 4) T.dice('Cuatro barrios, cuatro números distintos.');
            } });
            T.camara([0, 6.5, 7.5], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 4, bien: 'Cada barrio dio un número distinto: una encuesta en un barrio prueba lo de ese barrio, no lo de toda la ciudad. La cucharada sirve si la sopa está revuelta.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistos.add(k)); } },
        },
        // La encuesta que solo llega a quien tiene red.
        4: {
          invita: 'Toca el botón azul para enviar por internet la pregunta «¿Tienes internet en casa?» a este barrio. Mira el resultado y después toca a alguien que no respondió.',
          pon(T, c) {
            const a = c.a = { enviada: false, fuera: false };
            const g = T.grupo(); mesa(T, g);
            const conRed = [0, 2, 3, 5, 7, 8, 10], gente = [];
            for (let k = 0; k < 12; k++) {
              const p = persona(T, g, [-3.6 + (k % 6) * 1.2, 0, -1.4 + Math.floor(k / 6) * 1.6], 'a1', 1);
              if (conRed.includes(k)) T.cono({ r: 0.1, h: 0.3, c: 'b', en: [0, 1, 0], dentro: p });
              gente.push(p);
            }
            const boton = T.cilindro({ r: 0.5, h: 0.3, c: 'b', en: [3.4, 0.15, 2], dentro: g });
            T.etiqueta('Enviar encuesta', { obj: boton, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: boton, off: [-3.4, 3, -3.2], cls: 'grande' });
            T.toca(boton, () => {
              a.enviada = true;
              gente.forEach((p, k) => { if (conRed.includes(k)) { T.color(p, 'c'); T.anima(p, { en: [p.position.x, 0.3, p.position.z] }, 400, { resorte: true }); } });
              lee.texto('Respondieron 7 · «Sí»: 100 %');
            });
            gente.forEach((p, k) => { if (!conRed.includes(k)) T.toca(p, () => { if (!a.enviada) return T.dice('Primero envía la encuesta.'); a.fuera = true; T.dice('A esta persona nunca le llegó la encuesta: no tiene red.'); T.brillo(p, true, 'gris'); }); });
            T.camara([0, 6, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.enviada && c.a.fuera, bien: 'El resultado dio cien por ciento porque solo respondieron quienes tenían red. El dato es exacto; la conclusión sobre todo el barrio, falsa.', resuelve(c) { c.a.enviada = true; c.a.fuera = true; } },
        },
        // Apoya, debilita o no pesa.
        8: {
          invita: 'Tesis: el semáforo nuevo bajó los atropellos en la esquina. Toca cada dato para llevarlo a su bandeja: apoya, debilita o no pesa. La balanza de atrás se inclina con tus datos.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            const bz = T.grupo({ en: [0, 0, -2.6], dentro: g });
            T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [0, 0.8, 0], dentro: bz });
            const brazo = T.grupo({ en: [0, 1.65, 0], dentro: bz });
            T.caja({ t: [3, 0.08, 0.1], c: 'blanco', dentro: brazo });
            T.etiqueta('Tesis: el semáforo bajó los atropellos', { obj: brazo, off: [0, 0.6, 0], cls: 'grande' });
            c.a = { cl: clasifica(T, g, [
              { t: 'Los atropellos bajaron de 12 a 5', ok: 0 },
              { t: 'Ese mes llegó un policía de tránsito', ok: 1 },
              { t: 'El semáforo es plateado', ok: 2 },
            ], [{ t: 'Apoya' }, { t: 'Debilita', c: 'n1' }, { t: 'No pesa', c: 'gris' }], est => {
              const peso = est.filter(k => k === 0).length - est.filter(k => k === 1).length;
              T.anima(brazo, { rot: [0, 0, peso * 0.18] }, 600, { resorte: true });
            }) };
            T.camara([0, 6.5, 8], [0, 0.6, -0.5], 800);
          },
          meta: { cumple: c => c.a.cl.bien(), bien: 'Bajar de 12 a 5 apoya; el policía es otra explicación posible y la debilita; el color no dice nada de atropellos. Un dato verdadero no siempre sirve para la tesis.', resuelve(c) { c.a.cl.resuelve(); } },
        },
      },
      'icf-sc-fuentes-3': {
        // Exagerar como un caricaturista.
        0: {
          invita: 'Un político y la gente del barrio, todos del mismo tamaño. Mueve el mando de la exageración como lo haría un caricaturista y mira qué opinión empieza a decir el dibujo.',
          pon(T, c) {
            const a = c.a = { x: 1 };
            const g = T.grupo(); mesa(T, g);
            const pol = T.grupo({ en: [-1.5, 0, -0.5], dentro: g });
            T.cilindro({ r: 0.3, r2: 0.4, h: 1, c: 'a', en: [0, 0.5, 0], dentro: pol });
            T.esfera({ r: 0.28, c: 'blanco', en: [0, 1.25, 0], dentro: pol });
            T.caja({ t: [0.12, 0.1, 0.5], c: 'n1', en: [0, 0.92, 0.32], dentro: pol });   // corbata
            const gente = [[1, 0], [1.8, 0.6], [2.6, -0.3], [3.3, 0.5], [2.2, 1.4]].map(([x, z]) => persona(T, g, [x, 0, z], 'c', 1.6));
            const lee = T.etiqueta('', { obj: pol, off: [0, 0.5, 1.8], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 1, a: 4, valor: 1, nombre: 'Exageración', texto: v => `×${v}`, al: v => {
              a.x = v;
              T.anima(pol, { esc: v }, 600, { resorte: true });
              gente.forEach(p => T.anima(p, { esc: 1.6 / v }, 600));
              lee.texto(v === 4 ? 'Gigante frente a una gente diminuta' : v > 1 ? 'Se agranda…' : 'Un dibujo que todavía no opina');
            } });
            T.camara([0.5, 6, 9], [0.3, 1.6, 0], 800);
          },
          meta: { cumple: c => c.a.x === 4, bien: 'Al agrandar al político y achicar a la gente, el dibujo opina: muestra a alguien que se siente por encima de los demás. La caricatura exagera lo que critica.', resuelve(c) { c.a.x = 4; } },
        },
        // El letrero que choca con la escena.
        4: {
          invita: 'Mira este parque pelado, con troncos cortados y tierra seca. Toca el letrero para cambiar su frase y busca la que choca con lo que se ve.',
          pon(T, c) {
            const a = c.a = { frase: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8, 0.1, 4.2], c: 'gris', en: [0, 0.05, -0.2], dentro: g, redondo: 0.2 });
            [[-3, -1.2], [-1.4, 0.8], [0.4, -1.4], [1.8, 0.6], [3.2, -0.9], [-2.4, 1.5]].forEach(([x, z]) => T.cilindro({ r: 0.25, r2: 0.3, h: 0.3, c: 'n1', en: [x, 0.25, z], dentro: g }));
            T.caja({ t: [1.6, 0.2, 0.4], c: 'gris', en: [-0.5, 0.4, 1.3], dentro: g });   // una banca
            const poste = T.grupo({ en: [2.6, 0, 1.6], dentro: g });
            T.cilindro({ r: 0.07, h: 2.2, c: 'gris', en: [0, 1.1, 0], dentro: poste });
            const tabla = T.caja({ t: [2.4, 0.9, 0.1], c: 'blanco', en: [0, 2.2, 0], dentro: poste, redondo: 0.1 });
            const frases = ['Parque sin árboles', '¡Bienvenidos al pulmón verde de la ciudad!', 'Prohibido pisar la tierra'];
            const e = T.etiqueta(frases[0], { obj: tabla, off: [0, 0, 0.15] });
            T.toca(tabla, () => { a.frase = (a.frase + 1) % frases.length; e.texto(frases[a.frase]); T.anima(tabla, { rot: [0, a.frase * 0.08, 0] }, 300, { resorte: true }); });
            T.camara([0, 5.5, 8.5], [0.5, 1, 0], 800);
          },
          meta: { cumple: c => c.a.frase === 1, bien: '«Pulmón verde» sobre un parque pelado: la frase choca con la escena y el lector entiende lo contrario. Eso es ironía.', resuelve(c) { c.a.frase = 1; } },
        },
        // ¿Qué columna sostiene la propuesta?
        8: {
          invita: 'Esta propuesta descansa sobre tres columnas de un discurso. Toca una columna para quitarla o ponerla y busca cuáles puedes quitar sin que la propuesta se caiga.',
          pon(T, c) {
            const a = c.a = { col: [true, true, true] };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Cita de un famoso', 'Dato que se puede revisar', 'Ataque al rival'];
            const xs = [-2.4, 0, 2.4], altos = [2, 2.4, 2];   // solo la del dato llega hasta la plataforma
            const cols = nombres.map((n, k) => {
              const o = T.cilindro({ r: 0.32, h: altos[k], c: k === 1 ? 'b' : 'a3', en: [xs[k], altos[k] / 2, 0], dentro: g });
              o.userData.e = T.etiqueta(n, { obj: o, off: [0, -altos[k] / 2 - 0.2, 0.8] });
              T.toca(o, () => { a.col[k] = !a.col[k]; pinta(); });
              return o;
            });
            const plat = T.caja({ t: [6.4, 0.3, 1.6], c: 'blanco', en: [0, 2.55, 0], dentro: g, redondo: 0.2 });
            const lee = T.etiqueta('Propuesta: más rutas de bus al barrio', { obj: plat, off: [0, 0.7, 0], cls: 'grande' });
            function pinta() {
              cols.forEach((o, k) => T.anima(o, { en: [xs[k], altos[k] / 2, a.col[k] ? 0 : 1.6], opac: a.col[k] ? 1 : 0.3 }, 450));
              const firme = a.col[1];
              T.anima(plat, { en: [0, firme ? 2.55 : 1.2, 0], rot: [0, 0, firme ? 0 : 0.35] }, 700, { resorte: firme });
              lee.texto(firme ? 'Propuesta: más rutas de bus al barrio' : 'Sin el dato, la propuesta se cae');
            }
            T.camara([0, 5, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => !c.a.col[0] && !c.a.col[2] && c.a.col[1], bien: 'Sin la cita y sin el ataque, la propuesta sigue en pie: la sostiene el dato que se puede revisar. Citar a alguien famoso adorna, pero no prueba.', resuelve(c) { c.a.col = [false, true, false]; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-geografia.js
// Maqueta 3D del mundo «Geografía y territorio» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: un tablero con las seis regiones, una montaña con un caminante y un termómetro, un terreno a escala
// donde se cuenta la densidad, un bosque que se tala y crece, la mesa de tres patas de lo sostenible y una cuenca con un
// pueblo río abajo. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  function arbol(T, g, en, esc = 1) {
    const a = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.06, h: 0.35, c: 'gris', en: [0, 0.17, 0], dentro: a });
    T.cono({ r: 0.28, h: 0.7, c: 'c', en: [0, 0.65, 0], dentro: a });
    return a;
  }
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  TRES.escenas['icf-sc-geografia'] = {
    titulo: 'Geografía en 3D: arrastra para girar, toca las regiones y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-geografia-1': {
        // Las seis regiones naturales como piezas de un tablero.
        1: {
          invita: 'Este tablero tiene seis piezas, una por cada región natural de Colombia. Toca cada pieza para levantarla y leer su nombre y lo que la distingue.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const regiones = [
              { n: 'Caribe', d: 'llanuras calientes y ciénagas', en: [0.6, -2.1], t: [4.2, 0.3, 1.2], c: 'b' },
              { n: 'Pacífica', d: 'una de las zonas más lluviosas del planeta', en: [-2.6, 0], t: [1, 0.3, 3], c: 'c' },
              { n: 'Andina', d: 'tres cordilleras y la mayoría de la gente', en: [-0.9, 0], t: [2.2, 0.3, 3], c: 'a' },
              { n: 'Orinoquía', d: 'los Llanos: sabanas planas', en: [1.8, -0.4], t: [2.8, 0.3, 2], c: 'd' },
              { n: 'Amazonía', d: 'selva: la más grande y la menos poblada', en: [1, 1.9], t: [3.6, 0.3, 1.6], c: 'c3' },
              { n: 'Insular', d: 'San Andrés, Providencia y Santa Catalina', en: [-4, -2.4], t: [0.5, 0.3, 0.5], c: 'b' },
            ];
            const piezas = regiones.map((r, k) => {
              const p = T.grupo({ en: [r.en[0], 0, r.en[1]], dentro: g });
              T.caja({ t: r.t, c: r.c, en: [0, 0.15, 0], dentro: p, redondo: 0.2 });
              if (r.n === 'Andina') [-0.6, 0, 0.6].forEach((x, i) => T.cono({ r: 0.35, h: 0.8 + i * 0.1, c: 'gris', en: [x, 0.7, -0.8 + i * 0.8], dentro: p }));
              p.userData.e = T.etiqueta('?', { obj: p, off: [0, 1.1, 0] });
              T.toca(p, () => {
                a.vistas.add(k);
                piezas.forEach((o, j) => { T.anima(o, { en: [regiones[j].en[0], j === k ? 0.5 : 0, regiones[j].en[1]] }, 450, { resorte: true }); o.userData.e.texto(j === k ? `${regiones[j].n}: ${regiones[j].d}` : a.vistas.has(j) ? regiones[j].n : '?'); });
              });
              return p;
            });
            T.camara([0, 8, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 6, bien: 'Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular: seis regiones con relieve, clima y gente distintos. La Andina reúne las tres cordilleras.', resuelve(c) { [0, 1, 2, 3, 4, 5].forEach(k => c.a.vistas.add(k)); } },
        },
        // La montaña y el termómetro.
        4: {
          invita: 'Al pie de la montaña el termómetro marca 28 grados. Arrastra al caminante montaña arriba y mira el termómetro. Busca la altura donde marca 16 grados.',
          pon(T, c) {
            const a = c.a = { h: 0 };
            const g = T.grupo(); mesa(T, g);
            const R = 3, H = 4;
            T.cono({ r: R, h: H, c: 'c3', en: [-1, H / 2, 0], dentro: g });
            T.cono({ r: 0.6, h: 0.8, c: 'blanco', en: [-1, H - 0.4, 0], dentro: g });
            // regla de altura con su perilla
            T.cilindro({ r: 0.04, h: 4.2, c: 'gris', en: [2.6, 2.1, 1.2], dentro: g });
            for (let k = 0; k <= 4; k++) { const m = T.caja({ t: [0.3, 0.03, 0.03], c: 'gris', en: [2.6, k, 1.2], dentro: g }); T.etiqueta(`${fmt(k * 1000)} m`, { obj: m, off: [0.7, 0, 0], cls: 'num' }); }
            const pomo = T.esfera({ r: 0.2, c: 'blanco', en: [2.6, 0, 1.2], dentro: g });
            const cam = persona3(T, g);
            // termómetro
            T.cilindro({ r: 0.22, h: 3.2, c: 'blanco', en: [4, 1.7, -0.5], dentro: g, opac: 0.35 });
            T.esfera({ r: 0.32, c: 'oro', en: [4, 0.32, -0.5], dentro: g, brillo: true });
            const mercurio = T.cilindro({ r: 0.12, h: 1, c: 'oro', en: [4, 0.5, -0.5], dentro: g, brillo: true });
            const lee = T.etiqueta('', { obj: mercurio, off: [0, 2.6, 0], cls: 'grande' });
            T.arrastra(pomo, { eje: 'y', de: 0, a: 4000, paso: 500, valor: 0, nombre: 'Altura', texto: v => `${fmt(v)} m`, mapa: v => v / 1000, al: v => {
              a.h = v; const y = v / 1000, r = R * (1 - y / H) + 0.15;
              cam.position.set(-1 + r * 0.7, y, r * 0.7);
              const t = 28 - 6 * v / 1000, hm = 0.2 + t / 28 * 2.6;
              mercurio.scale.set(1, hm, 1); mercurio.position.y = 0.4 + hm / 2;
              lee.texto(`${+t.toFixed(1)} °C`);
            } });
            T.camara([1.5, 5, 9], [0.6, 1.7, 0], 800);
          },
          meta: { cumple: c => c.a.h === 2000, bien: 'Subiste 2 000 metros y bajaron 12 grados: unos seis grados menos por cada mil metros. Cerca del ecuador, el clima cambia sobre todo con la altura.', resuelve(c) { c.a.h = 2000; } },
        },
        // Escala y densidad en un terreno que se estira.
        11: {
          invita: 'Este terreno está dibujado en un mapa a escala 1 : 100 000 y en él viven 18 000 personas. Estira su ancho con el mando y busca cuándo la densidad llega a 3 000 personas por km².',
          pon(T, c) {
            const a = c.a = { w: 1 };
            const g = T.grupo(); mesa(T, g);
            const terreno = T.caja({ t: [1, 0.16, 2], c: 'c3', en: [-4 + 0.5, 0.08, 0], dentro: g, redondo: 0.1 });
            T.particulas(36, { r: 0.07, c: 'd', dentro: g, ini: () => [0, 0.2, 0], mueve: (q, t, k) => { const fx = ((k * 0.618) % 1), fz = ((k * 0.381 + 0.17) % 1); q.set(-4 + 0.1 + fx * (a.w - 0.2), 0.24, -0.9 + fz * 1.8); } });
            const lee = T.etiqueta('', { obj: terreno, off: [0, 2.2, -1.4], cls: 'grande' });
            const lado = T.etiqueta('', { obj: terreno, off: [0, 0.6, 1.5] });
            riel(T, g, { x0: -3.5, x1: 1.5, z: 2.6, de: 1, a: 5, valor: 1, nombre: 'Ancho en el mapa', texto: v => `${v} cm`, al: v => {
              a.w = v;
              terreno.scale.set(v, 1, 1); terreno.position.x = -4 + v / 2;
              lado.texto(`mapa: ${v} cm × 2 cm → real: ${v} km × 2 km`);
              lee.texto(`$\\frac{18\\,000}{${v * 2}\\text{ km}^2} = ${String(18000 / (v * 2)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')}$ por km²`);
            } });
            T.camara([0, 7, 7], [-1.2, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.w === 3, bien: 'Cada centímetro del mapa es un kilómetro: 3 km por 2 km son 6 km², y 18 000 entre 6 da 3 000 personas por km². Primero se pasa cada lado a kilómetros.', resuelve(c) { c.a.w = 3; } },
        },
      },
      'icf-sc-geografia-2': {
        // Un bosque que crece y se tala.
        2: {
          invita: 'Este bosque gana 3 árboles por año. Mueve el mando de la tala y mira cómo queda dentro de diez años. Busca la tala más grande con la que el bosque no se encoge.',
          pon(T, c) {
            const a = c.a = { tala: 5 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8.6, 0.12, 4], c: 'c3', en: [0, 0.06, -0.4], dentro: g, redondo: 0.2 });
            const arboles = Array.from({ length: 40 }, (_, k) => arbol(T, g, [-3.8 + (k % 10) * 0.85, 0.1, -2 + Math.floor(k / 10) * 0.95], 0.9));
            const lee = T.etiqueta('', { obj: arboles[4], off: [0.4, 1.6, -0.6], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.5, de: 0, a: 6, valor: 5, nombre: 'Tala por año', texto: v => `${v} árboles`, al: v => {
              a.tala = v; const n = Math.max(0, Math.min(40, 20 + 10 * (3 - v)));
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.9 : 0.01 }, 500));
              lee.texto(`Hoy 20 árboles · en 10 años: ${n}${n === 0 ? ': se acabó' : n < 20 ? ': se encoge' : ''}`);
            } });
            T.camara([0, 7, 7.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.tala === 3, bien: 'Talando lo mismo que crece, 3 por año, el bosque se mantiene. Si se saca más de lo que vuelve, se acaba, aunque sea renovable.', resuelve(c) { c.a.tala = 3; } },
        },
        // La mesa de tres patas.
        4: {
          invita: 'Esta mesa es un proyecto y sus patas son economía, sociedad y ambiente. Toca las patas para quitarlas o ponerlas y mira cuándo la mesa se sostiene derecha.',
          pon(T, c) {
            const a = c.a = { patas: [true, true, false], toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Economía', 'Sociedad', 'Ambiente'], col = ['a', 'b', 'c'];
            const tabla = T.grupo({ en: [0, 1.6, 0], dentro: g });
            T.cilindro({ r: 2, h: 0.2, c: 'blanco', en: [0, 0, 0], dentro: tabla });
            const lee = T.etiqueta('', { obj: tabla, off: [0, 1.4, 0], cls: 'grande' });
            const pos = [0, 1, 2].map(k => { const ang = -Math.PI / 2 + k * 2 * Math.PI / 3; return [Math.cos(ang) * 1.4, Math.sin(ang) * 1.4]; });
            const patas = nombres.map((n, k) => {
              const p = T.cilindro({ r: 0.16, h: 1.5, c: col[k], en: [pos[k][0], 0.75, pos[k][1]], dentro: g });
              p.userData.e = T.etiqueta(n, { obj: p, off: [0, -0.4, 0.6] });
              T.toca(p, () => { a.patas[k] = !a.patas[k]; a.toques++; pinta(); });
              return p;
            });
            function pinta() {
              patas.forEach((p, k) => T.anima(p, { en: [pos[k][0] * (a.patas[k] ? 1 : 2), 0.75, pos[k][1] * (a.patas[k] ? 1 : 2)], opac: a.patas[k] ? 1 : 0.35 }, 450));
              const falta = a.patas.findIndex(b => !b);
              const rot = falta < 0 ? [0, 0, 0] : [pos[falta][1] * 0.12, 0, -pos[falta][0] * 0.12];
              T.anima(tabla, { rot, en: [0, falta < 0 ? 1.6 : 1.45, 0] }, 600, { resorte: true });
              lee.texto(falta < 0 ? 'Se sostiene: sostenible' : `Cojea: falta ${nombres[falta].toLowerCase()}`);
            }
            pinta();
            T.camara([0, 5.5, 7.5], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.patas.every(Boolean) && c.a.toques >= 1, bien: 'Solo con las tres patas la mesa queda derecha: un proyecto es sostenible si cuida a la vez la economía, la gente y el ambiente.', resuelve(c) { c.a.patas = [true, true, true]; c.a.toques = 1; } },
        },
        // Una cuenca: lo que se tala arriba le llega al pueblo de abajo.
        8: {
          invita: 'Arriba de la cuenca hay bosque y abajo un pueblo junto al río. Mueve el mando del bosque de la parte alta hasta los dos extremos y mira cómo le llega el agua al pueblo.',
          pon(T, c) {
            const a = c.a = { bosque: 50, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [3.6, 2, 4.6], c: 'c3', en: [-3, 1, -0.3], dentro: g, redondo: 0.1 });   // la parte alta
            T.caja({ t: [3, 1, 4.6], c: 'c3', en: [-0.1, 0.5, -0.3], dentro: g, redondo: 0.1 });  // la ladera
            T.tubo([[-3.5, 2.05, -0.3], [-1.6, 1.4, -0.1], [0, 1.05, 0.2], [1.6, 0.25, 0.4], [3.6, 0.2, 0.6]], { r: 0.12, c: 'a', dentro: g });
            const arboles = Array.from({ length: 16 }, (_, k) => arbol(T, g, [-4.4 + (k % 4) * 0.85, 2, -2.1 + Math.floor(k / 4) * 1], 0.8));
            const potrero = T.caja({ t: [3.4, 0.04, 4.4], c: 'd', en: [-3, 2.02, -0.3], dentro: g, opac: 0 });
            // el pueblo y el nivel del río a su lado
            [[2.6, -1.2], [3.4, -1.5], [3.8, -0.6]].forEach(([x, z]) => { T.caja({ t: [0.6, 0.5, 0.6], c: 'blanco', en: [x, 0.25, z], dentro: g }); T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [x, 0.7, z], rot: [0, Math.PI / 4, 0], dentro: g }); });
            const agua = T.caja({ t: [2.4, 0.1, 1.2], c: 'a', en: [3, 0.1, 1], dentro: g, opac: 0.8 });
            const lee = T.etiqueta('', { obj: agua, off: [0, 2.4, -1.6], cls: 'grande' });
            T.cada(t => { const amp = (100 - a.bosque) / 100; agua.scale.y = 1 + amp * 5 * (0.5 + 0.5 * Math.sin(t * 1.1)); agua.position.y = 0.05 + agua.scale.y * 0.05; });
            riel(T, g, { x0: -4, x1: -0.5, z: 2.6, de: 0, a: 100, paso: 25, valor: 50, nombre: 'Bosque arriba', texto: v => `${v} %`, al: (v, desde) => {
              a.bosque = v; if (desde !== 'ini') a.vistos.add(v);
              const n = Math.round(16 * v / 100);
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.8 : 0.01 }, 500));
              T.anima(potrero, { opac: (100 - v) / 160 }, 500);
              lee.texto(v >= 75 ? 'Pueblo: agua pareja todo el año' : v <= 25 ? 'Pueblo: sequías y crecientes' : 'Pueblo: el río sube y baja');
            } });
            T.camara([1, 6.5, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.has(0) && c.a.vistos.has(100), bien: 'Quien tala arriba gana el potrero; el costo baja con el agua y lo paga el pueblo. Por eso se mira la cuenca entera, no solo un predio.', resuelve(c) { c.a.vistos.add(0); c.a.vistos.add(100); } },
        },
      },
    },
  };

  // Un caminante con morral.
  function persona3(T, g) {
    const p = T.grupo({ dentro: g });
    T.cilindro({ r: 0.12, r2: 0.17, h: 0.5, c: 'd', en: [0, 0.25, 0], dentro: p });
    T.esfera({ r: 0.13, c: 'blanco', en: [0, 0.62, 0], dentro: p });
    T.caja({ t: [0.2, 0.25, 0.12], c: 'a', en: [0, 0.35, -0.16], dentro: p });
    p.position.set(1.1, 0, 2.1);
    return p;
  }
})();
;
//#archivo js/tres-icf-sc-historia.js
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
;
//#archivo js/tres-icf-sc-modelos.js
// Maqueta 3D del mundo «Poder y modelos de sociedad» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto
// arma su pieza sobre la mesa: tres herramientas que hacen obedecer, el edificio del Estado con su balcón de gobierno, un
// tablero de legal y legítimo, la maqueta de una casa que se simplifica, un dial de cuatro lógicas que reparte y una carrera
// con líneas de salida distintas. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

  TRES.escenas['icf-sc-modelos'] = {
    titulo: 'Poder y modelos en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-modelos-1': {
        // Tres maneras de lograr que alguien haga algo.
        0: {
          invita: 'Alguien quiere que esta persona cargue la caja. Toca cada herramienta, el garrote, la moneda y la insignia, y lee por qué la persona obedece en cada caso.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const caja = T.caja({ t: [0.8, 0.6, 0.8], c: 'n1', en: [2.6, 0.3, -0.8], dentro: g, redondo: 0.15 });
            const quien = persona(T, g, [0.2, 0, -0.8], 'a1', 1.3);
            const lee = T.etiqueta('', { obj: caja, off: [-1.4, 2.4, 0], cls: 'grande' });
            const herr = [
              { n: 'garrote', por: 'Obedece por miedo al castigo: fuerza', haz: gr => T.cilindro({ r: 0.1, r2: 0.2, h: 1.1, c: 'gris', en: [0, 0.2, 0], rot: [0, 0, 1.3], dentro: gr }) },
              { n: 'moneda', por: 'Lo hace porque le pagan: dinero', haz: gr => T.cilindro({ r: 0.38, h: 0.12, c: 'd', en: [0, 0.1, 0], dentro: gr }) },
              { n: 'insignia', por: 'Reconoce que quien pide tiene derecho a mandar: autoridad', haz: gr => T.toro({ r: 0.3, grosor: 0.09, c: 'b', en: [0, 0.4, 0], dentro: gr }) },
            ];
            herr.forEach((h, k) => {
              const gr = T.grupo({ en: [-3 + k * 1.6, 0, 1.5], dentro: g });
              T.cilindro({ r: 0.55, h: 0.12, c: 'a3', en: [0, 0.06, 0], dentro: gr });
              h.haz(gr);
              T.etiqueta(h.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, async () => {
                a.probadas.add(k); lee.texto(h.por);
                await T.anima(quien, { en: [2.0, 0, -0.8] }, 500);
                await T.anima(caja, { en: [2.6, 0.9, -0.8] }, 350, { resorte: true });
                await T.anima(caja, { en: [2.6, 0.3, -0.8] }, 350);
                T.anima(quien, { en: [0.2, 0, -0.8] }, 500);
              });
            });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size === 3, bien: 'Las tres logran que la persona actúe, pero la obediencia sale de lugares distintos: miedo, pago o reconocimiento. Solo la última es autoridad.', resuelve(c) { [0, 1, 2].forEach(k => c.a.probadas.add(k)); } },
        },
        // Estado, gobierno y nación.
        2: {
          invita: 'Mueve el mando del tiempo: cada cuatro años hay elecciones. Mira qué cambia en el balcón y qué sigue igual en el edificio y en la gente de la plaza.',
          pon(T, c) {
            const a = c.a = { anios: 0 };
            const g = T.grupo(); mesa(T, g);
            const ed = T.grupo({ en: [0, 0, -1.4], dentro: g });
            T.caja({ t: [5, 0.3, 2], c: 'gris', en: [0, 0.15, 0], dentro: ed });
            for (let k = 0; k < 6; k++) T.cilindro({ r: 0.15, h: 2, c: 'blanco', en: [-2 + k * 0.8, 1.3, 0.8], dentro: ed });
            T.caja({ t: [5.2, 0.35, 2.2], c: 'gris', en: [0, 2.45, 0], dentro: ed });
            T.etiqueta('Estado: ministerios, leyes y jueces', { obj: ed, off: [0, 3.3, 0] });
            const balcon = T.grupo({ en: [0, 2.6, 0.2], dentro: ed });
            const gob = [-0.6, 0, 0.6].map(x => persona(T, balcon, [x, 0, 0], 'a', 0.9));
            const eGob = T.etiqueta('', { obj: balcon, off: [0, 1.3, 0.9] });
            // la nación: gente en la plaza con su bandera
            for (let k = 0; k < 9; k++) persona(T, g, [-3.2 + (k % 5) * 1.5 + (k > 4 ? 0.7 : 0), 0, 1.1 + (k > 4 ? 0.8 : 0)], 'c', 0.8);
            const asta = T.cilindro({ r: 0.04, h: 2, c: 'gris', en: [3.9, 1, 1.4], dentro: g });
            T.caja({ t: [0.8, 0.5, 0.04], c: 'b', en: [4.3, 1.75, 1.4], dentro: g });
            T.etiqueta('Nación: historia y lengua compartidas', { obj: asta, off: [-1.5, 1.6, 0] });
            const cols = ['a', 'd', 'b', 'c1'];
            riel(T, g, { x0: -3, x1: 0, z: 2.6, de: 0, a: 12, paso: 4, valor: 0, nombre: 'Años', texto: v => `${v} años`, al: v => {
              a.anios = v; const n = v / 4;
              gob.forEach(p => T.color(p, cols[n % cols.length]));
              eGob.texto(n ? `Gobierno: cambió ${n === 1 ? 'una vez' : `${n} veces`}` : 'Gobierno: los elegidos de hoy');
              T.anima(balcon, { en: [0, 2.6, 0.2 + (n % 2) * 0.01] }, 300, { resorte: true });
            } });
            T.camara([0, 5.5, 9], [0, 1.4, -0.4], 800);
          },
          meta: { cumple: c => c.a.anios >= 8, bien: 'Cambiaron los que gobiernan y el edificio siguió en pie: el gobierno cambia con las elecciones, el Estado continúa y la nación es la gente que comparte historia.', resuelve(c) { c.a.anios = 8; } },
        },
        // El tablero de legal y legítimo.
        8: {
          invita: 'Mueve la ficha con los dos mandos: uno dice si cumplió la norma y el otro cuánta gente lo acepta. Busca la casilla de un gobierno que siguió las reglas y aun así no convence.',
          pon(T, c) {
            const a = c.a = { legal: 0, acepta: 100 };
            const g = T.grupo(); mesa(T, g);
            const cas = [
              { x: 0, z: 0, t: 'Ni legal ni legítimo: solo fuerza' }, { x: 1, z: 0, t: 'Legal, pero poco legítimo' },
              { x: 0, z: 1, t: 'Legítimo sin ser legal' }, { x: 1, z: 1, t: 'Legal y legítimo' },
            ];
            const X = l => -1.4 + l * 2.8, Z = p => 1.4 - p / 100 * 2.8;
            const placas = cas.map(k => { const p = T.caja({ t: [2.6, 0.12, 2.6], c: 'a3', en: [X(k.x), 0.06, k.z ? -1.4 : 1.4], dentro: g, redondo: 0.1 }); p.userData.e = T.etiqueta(k.t, { obj: p, off: [0, 0.2, 1] }); return p; });
            const eX = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 0.1, 3], dentro: g });
            T.etiqueta('← no cumple la norma · sí la cumple →', { obj: eX, off: [0, 0, 0], cls: 'eje' });
            const eZ = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [-3.6, 0.1, 0], dentro: g });
            T.etiqueta('↑ mucha gente lo acepta · poca ↓', { obj: eZ, off: [0, 0, 0], cls: 'eje' });
            const ficha = T.cilindro({ r: 0.45, h: 0.4, c: 'b', en: [X(0), 0.32, Z(100)], dentro: g });
            const pinta = () => {
              T.anima(ficha, { en: [X(a.legal), 0.32, Z(a.acepta)] }, 400, { resorte: true });
              const k = cas.findIndex(q => q.x === a.legal && q.z === (a.acepta >= 50 ? 1 : 0));
              placas.forEach((p, j) => T.color(p, j === k ? 'b1' : 'a3'));
            };
            // dos perillas: una a la derecha (norma) y otra al fondo (aceptación)
            const p1 = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 2], c: 'gris', en: [3.6, 0.05, 0], dentro: g });
            T.arrastra(p1, { eje: 'z', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Cumple la norma', texto: v => (v ? 'sí' : 'no'), mapa: v => 0.9 - v * 1.8, al: v => { a.legal = v; pinta(); } });
            const p2 = T.esfera({ r: 0.24, c: 'blanco', en: [4.4, 0.3, 0], dentro: g });
            T.caja({ t: [0.14, 0.06, 3], c: 'gris', en: [4.4, 0.05, 0], dentro: g });
            T.arrastra(p2, { eje: 'z', de: 0, a: 100, paso: 25, valor: 100, nombre: 'Gente que lo acepta', texto: v => `${v} %`, mapa: v => 1.4 - v / 100 * 2.8, al: v => { a.acepta = v; pinta(); } });
            T.camara([0.6, 8, 6], [0.4, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.legal === 1 && c.a.acepta <= 25, bien: 'Legal, pero poco legítimo: cumplió la norma y la gente no lo acepta. Legal y legítimo no siempre van juntos, y a veces faltan los dos.', resuelve(c) { c.a.legal = 1; c.a.acepta = 0; } },
        },
      },
      'icf-sc-modelos-2': {
        // La maqueta de una casa que se simplifica.
        0: {
          invita: 'Esta maqueta trae tubos, cables y muebles. Baja el mando del detalle hasta quitarlo todo y mira si todavía puedes saber cuántos cuartos caben.',
          pon(T, c) {
            const a = c.a = { det: 3 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [6, 0.1, 4], c: 'blanco', en: [0, 0.05, -0.3], dentro: g });
            [[0, -2.3, 6, 0.15], [0, 1.7, 6, 0.15]].forEach(([x, z, w, d]) => T.caja({ t: [w, 1, d], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [[-3, -0.3], [3, -0.3]].forEach(([x, z]) => T.caja({ t: [0.15, 1, 4], c: 'gris', en: [x, 0.5, z], dentro: g }));
            [-1, 1].forEach(x => T.caja({ t: [0.1, 0.8, 4], c: 'a1', en: [x, 0.4, -0.3], dentro: g }));
            const cuartos = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 1.4, -0.3], dentro: g });
            T.etiqueta('Tres cuartos: caben', { obj: cuartos, off: [0, 0.9, 0], cls: 'grande' });
            // capas de detalle: muebles (1), cables (2), tubos (3)
            const capas = [1, 2, 3].map(() => T.grupo({ dentro: g }));
            [[-2, -1], [0, 0.6], [2, -1.2]].forEach(([x, z]) => { T.caja({ t: [0.9, 0.35, 0.6], c: 'c', en: [x, 0.25, z], dentro: capas[0] }); T.caja({ t: [0.5, 0.5, 0.5], c: 'b', en: [x + 0.4, 0.3, z + 0.9], dentro: capas[0] }); });
            T.tubo([[-2.8, 0.85, -2.1], [-1, 0.85, -2.1], [1, 0.85, -2.1], [2.8, 0.85, -2.1], [2.8, 0.85, 1.5]], { r: 0.04, c: 'oro', dentro: capas[1] });
            T.tubo([[-2.8, 0.2, 1.5], [0, 0.2, 1.5], [0, 0.2, -0.3], [2.6, 0.2, -0.3]], { r: 0.08, c: 'a', dentro: capas[2] });
            const lee = T.etiqueta('', { obj: cuartos, off: [0, 1.7, 0] });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 3, valor: 3, nombre: 'Detalle', texto: v => ['solo paredes', 'con muebles', 'con muebles y cables', 'todo'][v], al: v => {
              a.det = v; capas.forEach((cp, k) => T.ver(cp, v > k));
              lee.texto(v ? 'Con más detalle' : 'Sin tubos ni cables');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.det === 0, bien: 'Sin tubos ni cables, la maqueta todavía deja ver si caben los cuartos. Un modelo simplifica para pensar algo mejor, y lo que deja por fuera también importa.', resuelve(c) { c.a.det = 0; } },
        },
        // El dial de las cuatro lógicas y cómo reparte cada una.
        4: {
          invita: 'Gira el dial con el mando por las cuatro lógicas sobre lo que debe hacer el Estado. Mira cómo cambia el reparto entre estas cuatro personas en cada una.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const logicas = [
              { n: 'Libertad: cada quien decide y se queda con lo que produce', b: [2.8, 1.7, 1, 0.5], comun: 0 },
              { n: 'Igualdad: el Estado reparte para acortar diferencias', b: [1.7, 1.5, 1.3, 1.1], comun: 0 },
              { n: 'Propiedad común: lo principal es de todos', b: [0.5, 0.5, 0.5, 0.5], comun: 2.4 },
              { n: 'Comunidad: el grupo y sus costumbres deciden', b: [1.2, 1.2, 1.2, 1.2], comun: 1 },
            ];
            const dial = T.grupo({ en: [-3, 0, 0.6], dentro: g });
            ['a', 'b', 'c', 'd'].forEach((col, k) => T.caja({ t: [0.9, 0.2, 0.9], c: col, en: [Math.cos(k * Math.PI / 2) * 0.7, 0.1, -Math.sin(k * Math.PI / 2) * 0.7], dentro: dial, redondo: 0.2 }));
            const aguja = T.grupo({ en: [-3, 0.35, 0.6], dentro: g });
            T.caja({ t: [1.3, 0.1, 0.14], c: 'blanco', en: [0.5, 0, 0], dentro: aguja });
            const barras = [0, 1, 2, 3].map(k => { const p = persona(T, g, [0 + k * 1.1, 0, -1.6], 'a1', 0.8); const b = T.caja({ t: [0.6, 1, 0.6], c: 'b', en: [k * 1.1, 0.5, -0.6], dentro: g }); return { p, b }; });
            const comun = T.cilindro({ r: 0.6, h: 1, c: 'd', en: [1.65, 0.5, 1.4], dentro: g });
            const eCom = T.etiqueta('de todos', { obj: comun, off: [0, 1.6, 0] });
            const lee = T.etiqueta('', { obj: comun, off: [0, 3.6, -2.4], cls: 'grande' });
            riel(T, g, { x0: -4, x1: -2, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Lógica', texto: v => ['libertad', 'igualdad', 'propiedad común', 'comunidad'][v], al: v => {
              a.vistas.add(v); const L = logicas[v];
              T.anima(aguja, { rot: [0, v * Math.PI / 2, 0] }, 500, { resorte: true });
              barras.forEach(({ b }, k) => T.anima(b, { esc: [1, L.b[k], 1], en: [k * 1.1, L.b[k] / 2, -0.6] }, 600, { resorte: true }));
              T.anima(comun, { esc: [1, Math.max(0.01, L.comun), 1], en: [1.65, Math.max(0.01, L.comun) / 2, 1.4] }, 600);
              eCom.ver(L.comun > 0); lee.texto(L.n);
            } });
            T.camara([0, 6.5, 8], [0.2, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 4, bien: 'Cada lógica responde distinto quién decide y cómo se reparte, y cada una recibe críticas serias. En la realidad casi siempre se mezclan.', resuelve(c) { [0, 1, 2, 3].forEach(k => c.a.vistas.add(k)); } },
        },
        // Igualdad de oportunidades: la línea de salida.
        8: {
          invita: 'Tres corredores arrancan desde líneas distintas y corren igual de rápido. Mueve el mando de las becas hasta que nadie arranque con desventaja y mira qué pasa en la salida.',
          pon(T, c) {
            const a = c.a = { becas: 0 };
            const g = T.grupo(); mesa(T, g);
            const carriles = [-1.4, 0, 1.4], salida0 = [-1.4, -3, -4.4];
            carriles.forEach(z => T.caja({ t: [9.4, 0.04, 1.2], c: 'a3', en: [0, 0.02, z], dentro: g }));
            T.caja({ t: [0.1, 0.06, 4.2], c: 'blanco', en: [4.4, 0.05, 0], dentro: g });
            const meta = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [4.4, 0.5, -2.3], dentro: g });
            T.etiqueta('llegada', { obj: meta, off: [0, 0, 0] });
            const corr = carriles.map((z, k) => persona(T, g, [salida0[k], 0, z], ['b', 'c', 'd'][k], 1.1));
            const lineas = carriles.map((z, k) => T.caja({ t: [0.08, 0.05, 1.1], c: 'blanco', en: [salida0[k] - 0.3, 0.04, z], dentro: g }));
            const lee = T.etiqueta('', { obj: meta, off: [-4, 2.4, 0], cls: 'grande' });
            riel(T, g, { x0: -3, x1: 1, z: 2.6, de: 0, a: 3, paso: 1, valor: 0, nombre: 'Becas', texto: v => ['ninguna', 'pocas', 'bastantes', 'para quien lo necesita'][v], al: v => {
              a.becas = v;
              carriles.forEach((z, k) => { const x = salida0[k] + (salida0[0] - salida0[k]) * v / 3; T.anima(corr[k], { en: [x, 0, z] }, 600); T.anima(lineas[k], { en: [x - 0.3, 0.04, z] }, 600); });
              lee.texto(v === 3 ? 'Todos salen de la misma línea' : 'Unos salen con ventaja');
            } });
            T.camara([0, 7, 7.5], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.becas === 3, bien: 'Con las becas nadie arranca con desventaja: eso es igualdad de oportunidades. La igualdad de resultados miraría la llegada, con algo como un ingreso mínimo.', resuelve(c) { c.a.becas = 3; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-mundo.js
// Maqueta 3D del mundo «Historia del mundo» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: la torre de los tres poderes, el barco de las ideas sobre el Atlántico, revoluciones que se ordenan en
// una línea, barriles de pólvora y una chispa, el dominó de 1929, las dos torres de la Guerra Fría, el tablero de las
// independencias de África, la regla que traza fronteras y el bus de Montgomery. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas revueltas que se tocan en el orden en que pasaron: la correcta salta a su casilla de la línea.
  function ordena(T, g, items, revuelto) {
    const est = { puestos: 0 };
    const sx = k => -3.6 + k * (7.2 / (items.length - 1));
    T.caja({ t: [8.6, 0.14, 0.3], c: 'gris', en: [0, 0.07, -1.4], dentro: g });
    const anios = items.map((it, k) => { const m = T.cilindro({ r: 0.12, h: 0.12, c: 'gris', en: [sx(k), 0.16, -1.4], dentro: g }); const e = T.etiqueta('', { obj: m, off: [0, 0, -0.55], cls: 'num' }); return e; });
    const fichas = revuelto.map((i, pos) => {
      const f = ficha(T, g, items[i].t, [-3.3 + pos * 2.2, 0.3, 1.5], { t: [1.95, 0.3, 0.7], c: 'a3' });
      T.toca(f, () => {
        if (f.userData.puesta) return;
        if (i !== est.puestos) { T.anima(f, { en: [f.position.x, 0.9, f.position.z] }, 260).then(() => T.anima(f, { en: [f.position.x, 0.3, f.position.z] }, 260)); T.dice('Esa todavía no: ¿qué pasó antes?'); return; }
        f.userData.puesta = true; T.color(f, 'b');
        T.anima(f, { en: [sx(i), 0.35, -0.6] }, 600, { resorte: true });
        anios[i].texto(items[i].a); est.puestos++;
      });
      return f;
    });
    est.resuelve = () => { est.puestos = items.length; fichas.forEach((f, pos) => { const i = revuelto[pos]; f.userData.puesta = true; T.anima(f, { en: [sx(i), 0.35, -0.6] }, 400); anios[i].texto(items[i].a); }); };
    return est;
  }

  TRES.escenas['icf-sc-mundo'] = {
    titulo: 'Historia del mundo en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-mundo-1': {
        // La torre del rey absoluto y los tres poderes separados.
        4: {
          invita: 'Aquí un rey tiene en una sola torre las leyes, el gobierno y los jueces. Toca cada bloque para bajarlo a su propia base y mira qué pasa con la corona.',
          pon(T, c) {
            const a = c.a = { sueltos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Hace las leyes', 'Gobierna', 'Juzga'], destino = ['Congreso', 'Presidente', 'Jueces'];
            const bases = [-3, 0, 3].map(x => T.cilindro({ r: 0.9, h: 0.2, c: 'gris', en: [x, 0.1, -0.6], dentro: g }));
            T.cilindro({ r: 0.8, h: 0.3, c: 'a3', en: [0, 0.15, 1.6], dentro: g });
            const corona = T.toro({ r: 0.4, grosor: 0.1, c: 'oro', en: [0, 2.45, 1.6], rot: [Math.PI / 2, 0, 0], dentro: g, brillo: true });
            const eRey = T.etiqueta('Rey absoluto: no rinde cuentas', { obj: corona, off: [0, 0.6, 0] });
            nombres.forEach((n, k) => {
              const b = T.caja({ t: [1.2, 0.62, 1.2], c: ['a', 'b', 'c'][k], en: [0, 0.62 + k * 0.66, 1.6], dentro: g, redondo: 0.2 });
              b.userData.e = T.etiqueta(n, { obj: b, off: [1.2, 0, 0] });
              T.toca(b, () => {
                if (a.sueltos.has(k)) return;
                a.sueltos.add(k);
                T.anima(b, { en: [bases[k].position.x, 0.52, -0.6] }, 700, { resorte: true });
                b.userData.e.texto(`${destino[k]}: ${n.toLowerCase()}`);
                if (a.sueltos.size === 3) { T.anima(corona, { esc: 0.01, opac: 0 }, 600); eRey.ver(false); T.dice('Tres poderes, tres bases: nadie manda solo.'); }
              });
              return b;
            });
            T.camara([0, 6.5, 8.5], [0, 0.9, 0.4], 800);
          },
          meta: { cumple: c => c.a.sueltos.size === 3, bien: 'Con los tres poderes en bases distintas, nadie manda solo: así lo escribieron las trece colonias en su constitución de 1787.', resuelve(c) { c.a.sueltos = new Set([0, 1, 2]); } },
        },
        // El barco de las ideas cruza el Atlántico.
        6: {
          invita: 'Las ideas viajaban en barco. Arrastra la perilla para llevar el barco de puerto en puerto, desde Filadelfia, y lee qué pasaba en cada lugar.',
          pon(T, c) {
            const a = c.a = { parada: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.8, 0.08, 5.3], c: 'a3', en: [0, 0.04, -0.1], dentro: g, redondo: 0.2, opac: 0.85 });
            T.caja({ t: [2.4, 0.3, 4.4], c: 'c3', en: [-3.9, 0.15, -0.4], dentro: g, redondo: 0.3 });   // América
            T.caja({ t: [1.8, 0.3, 2.6], c: 'c3', en: [4, 0.15, -1.2], dentro: g, redondo: 0.3 });      // Europa
            T.caja({ t: [0.8, 0.25, 0.5], c: 'c3', en: [-1.8, 0.13, 0.9], dentro: g, redondo: 0.3 });   // isla de La Española
            const puertos = [
              { en: [-3.3, 0.35, -1.6], t: '1776, Filadelfia: trece colonias dejan de obedecer al rey' },
              { en: [3.5, 0.35, -1.1], t: '1789, París: los hombres nacen libres e iguales' },
              { en: [-1.8, 0.35, 0.9], t: '1804, Haití: los antiguos esclavizados fundan una república' },
              { en: [-3.4, 0.35, 1.5], t: '1810, Nueva Granada: las juntas' },
            ];
            const marcas = puertos.map((p, k) => { const m = T.cilindro({ r: 0.18, h: 0.3, c: 'a', en: p.en, dentro: g }); m.userData.e = T.etiqueta(p.t, { obj: m, off: [0, 0.8, 0] }); m.userData.e.ver(k === 0); return m; });
            T.tubo(puertos.map(p => [p.en[0], 0.12, p.en[2]]), { r: 0.03, c: 'b', dentro: g, opac: 0.6 });
            const barco = T.grupo({ en: [puertos[0].en[0] + 0.6, 0.1, puertos[0].en[2]], dentro: g });
            T.caja({ t: [0.9, 0.25, 0.35], c: 'blanco', en: [0, 0.15, 0], dentro: barco, redondo: 0.5 });
            T.cono({ r: 0.28, h: 0.7, c: 'b', en: [0, 0.6, 0], dentro: barco });
            riel(T, g, { x0: 0, x1: 3.5, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Viaje', texto: v => ['Filadelfia', 'París', 'Haití', 'Nueva Granada'][v], al: v => {
              a.parada = v; const p = puertos[v].en;
              T.anima(barco, { en: [p[0] + 0.6, 0.1, p[2]] }, 1100);
              marcas.forEach((m, k) => m.userData.e.ver(k === v));
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.parada === 3, bien: 'De Filadelfia a París, de París a Haití y de allí a la Nueva Granada: cada revolución pudo influir en las que vinieron después, nunca en las de antes.', resuelve(c) { c.a.parada = 3; } },
        },
        // Revoluciones en cadena: ordenarlas.
        16: {
          invita: 'Cuatro revoluciones revueltas. Toca las fichas en el orden en que ocurrieron: cada una que aciertes salta a su lugar en la línea y muestra su año.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { o: ordena(T, g, [
              { t: 'Trece colonias se separan', a: '1776' },
              { t: 'Cae el privilegio en Francia', a: '1789' },
              { t: 'Haití: esclavizados libres', a: '1804' },
              { t: 'Juntas en la América española', a: '1810' },
            ], [2, 0, 3, 1]) };
            T.camara([0, 6.5, 8], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.o.puestos === 4, bien: 'Primero las trece colonias, luego Francia, después Haití y por último las juntas de 1810. Algo solo pudo influir en lo que vino después.', resuelve(c) { c.a.o.resuelve(); } },
        },
      },
      'icf-sc-mundo-2': {
        // Pólvora y chispa.
        4: {
          invita: 'Cuatro barriles de pólvora y una chispa. Toca primero la chispa sola y mira qué pasa. Luego toca los barriles para llevarlos a la pila y prueba otra vez la chispa.',
          pon(T, c) {
            const a = c.a = { pila: 0, estallo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Nacionalismo', 'Choques por colonias', 'Carrera de barcos de guerra', 'Alianzas'];
            const lugar = [[-3.6, 1.6], [-1.2, 2], [1.2, 2], [3.6, 1.6]];
            nombres.forEach((n, k) => {
              const b = T.cilindro({ r: 0.42, h: 0.9, c: 'a3', en: [lugar[k][0], 0.45, lugar[k][1]], dentro: g });
              const e = T.etiqueta(n, { obj: b, off: [0, 0.85, 0] });
              T.toca(b, () => {
                if (b.userData.en) return; b.userData.en = true; a.pila++;
                const ang = a.pila * 1.6;
                T.anima(b, { en: [Math.cos(ang) * 0.6, 0.45 + (a.pila > 2 ? 0.9 : 0), -0.8 + Math.sin(ang) * 0.6] }, 600, { resorte: true });
                e.ver(false); pila.texto(`pólvora: ${a.pila} de 4`);
              });
            });
            const base = T.cilindro({ r: 1.3, h: 0.08, c: 'gris', en: [0, 0.04, -0.8], dentro: g });
            const pila = T.etiqueta('pólvora: 0 de 4', { obj: base, off: [0, 2.6, 0], cls: 'grande' });
            T.linea([[0, 0.1, -0.8], [2.2, 0.1, -1.6], [3.4, 0.1, -1.8]], { c: 'blanco', dentro: g });
            const chispa = T.esfera({ r: 0.25, c: 'oro', en: [3.4, 0.35, -1.8], dentro: g, brillo: true });
            T.etiqueta('Sarajevo, 1914', { obj: chispa, off: [0, 0.6, 0] });
            T.particulas(40, { r: 0.12, c: 'oro', brillo: true, dentro: g, ini: () => [0, -5, -0.8], mueve: (q, t, k) => { if (!a.estallo) { q.set(0, -5, 0); return; } const ang = k * 2.4, r = 0.5 + ((t * 1.5 + k * 0.13) % 1) * 2.6; q.set(Math.cos(ang) * r, 0.6 + Math.sin(k) * 1.2 + 0.3, -0.8 + Math.sin(ang) * r * 0.6); } });
            T.toca(chispa, () => {
              if (a.pila >= 3) { a.estallo = true; pila.texto('Guerra entre muchos países'); T.dice('Con pólvora acumulada, la chispa enciende una guerra de muchos países.'); }
              else T.dice(a.pila ? 'Arde un poco y se apaga: falta pólvora.' : 'La chispa sola se apaga: sería un conflicto local.');
            });
            T.camara([0, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.estallo, bien: 'La chispa de Sarajevo prendió porque había pólvora de años: nacionalismo, choques por colonias, carrera de armas y alianzas.', resuelve(c) { c.a.pila = 4; c.a.estallo = true; } },
        },
        // El dominó de 1929.
        9: {
          invita: 'Cada ficha de este dominó es una parte de la economía en 1929. Toca la primera, la bolsa de Nueva York, y sigue con la mirada hasta dónde llega la caída.',
          pon(T, c) {
            const a = c.a = { cayo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Bolsa de Nueva York', 'Bancos', 'Fábricas: desempleo', 'Precio del café en Colombia', 'Alemania: hambre y rabia'];
            const fichas = nombres.map((n, k) => {
              const x = -4 + k * 2, z = Math.sin(k * 0.9) * 0.8;
              const f = T.grupo({ en: [x, 0, z], dentro: g });
              T.caja({ t: [0.25, 1.8, 1], c: k ? 'a' : 'b', en: [0, 0.9, 0], dentro: f, redondo: 0.2 });
              f.userData.e = T.etiqueta(n, { obj: f, off: [0, 2.3, 0] });
              return f;
            });
            T.toca(fichas[0], async () => {
              if (a.cayo) return; a.cayo = true;
              for (const f of fichas) { await T.anima(f, { rot: [0, 0, -1.2] }, 450); T.color(f, 'gris'); }
              T.dice('En Alemania, la crisis ayudó a Hitler a llegar al poder en 1933.');
            });
            T.camara([0, 5.5, 8.5], [0, 0.9, 0], 800);
          },
          meta: { cumple: c => c.a.cayo, bien: 'La caída de la bolsa tumbó bancos y fábricas, bajó el precio del café colombiano y, en Alemania, el hambre y la rabia ayudaron a Hitler a llegar al poder.', resuelve(c) { c.a.cayo = true; } },
        },
        // Dos torres que no se tocan y los puntos calientes.
        15: {
          invita: 'Dos torres: Estados Unidos y la Unión Soviética. Arrastra el mando de los años de 1947 a 1991 y mira dónde se encienden los conflictos y qué les pasa a las torres.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const eeuu = T.cilindro({ r: 0.8, h: 3, c: 'a', en: [-3.6, 1.5, -0.8], dentro: g });
            const urss = T.cilindro({ r: 0.8, h: 3, c: 'c', en: [3.6, 1.5, -0.8], dentro: g });
            T.etiqueta('Estados Unidos', { obj: eeuu, off: [0, 2, 0] });
            const eU = T.etiqueta('Unión Soviética', { obj: urss, off: [0, 2, 0] });
            const trozos = Array.from({ length: 15 }, (_, k) => T.caja({ t: [0.35, 0.35, 0.35], c: 'c', en: [2.6 + (k % 5) * 0.5, 0.18, -0.2 + Math.floor(k / 5) * 0.5], dentro: g, redondo: 0.2 }));
            trozos.forEach(t => T.ver(t, false));
            const focos = [
              { en: [-1.3, 0.3, 0.9], t: 'Corea, 1950', d: 1 },
              { en: [0.2, 0.3, -1.6], t: 'Berlín, 1961: el muro', d: 2 },
              { en: [-1.9, 0.3, -0.6], t: 'Cuba, 1962: misiles', d: 3 },
              { en: [1.1, 0.3, 1.4], t: 'Vietnam, hasta 1975', d: 4 },
            ].map(f => { const s = T.esfera({ r: 0.28, c: 'gris', en: f.en, dentro: g }); s.userData.e = T.etiqueta(f.t, { obj: s, off: [0, 0.6, 0] }); s.userData.e.ver(false); s.userData.d = f.d; return s; });
            const nunca = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 3.4, -0.8], dentro: g });
            const eN = T.etiqueta('', { obj: nunca, off: [0, 0, 0], cls: 'grande' });
            const anios = [1947, 1950, 1961, 1962, 1975, 1991];
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              focos.forEach(s => { const on = v >= s.userData.d; T.color(s, on ? 'b' : 'gris'); T.brillo(s, on, 'b'); s.userData.e.ver(on); });
              eN.texto(v >= 1 && v < 5 ? 'Nunca se atacan de frente' : '');
              T.ver(urss, v < 5); trozos.forEach(t => T.ver(t, v === 5)); eU.ver(v < 5);
              if (v === 5) T.dice('1991: la Unión Soviética se disuelve en quince países.');
            } });
            T.camara([0, 7, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.i === 5, bien: 'Las dos potencias nunca se dispararon entre ellas: pelearon en Corea, Vietnam y otros países. En 1991 la Unión Soviética se deshizo en quince países.', resuelve(c) { c.a.i = 5; } },
        },
      },
      'icf-sc-mundo-3': {
        // El tablero de las independencias de África.
        6: {
          invita: 'Hacia 1950 casi toda África era colonia: las fichas grises. Arrastra el mando de los años y mira cuándo se vuelven países. Llega hasta el año en que Portugal soltó sus colonias.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const anios = [1950, 1957, 1960, 1962, 1975, 1994];
            const piezas = [];
            const pon1 = (x, z, d, t, op = {}) => { const f = T.caja({ t: op.t || [0.9, 0.3, 0.9], c: 'gris', en: [x, 0.15, z], dentro: g, redondo: 0.2 }); f.userData.d = d; if (t) { f.userData.e = T.etiqueta(t, { obj: f, off: [0, 0.6, 0] }); } piezas.push(f); return f; };
            pon1(-3.6, -1.6, 1, 'Ghana, 1957');
            for (let k = 0; k < 17; k++) pon1(-2.2 + (k % 6) * 0.62, -1.9 + Math.floor(k / 6) * 0.62, 2, '', { t: [0.5, 0.24, 0.5] });
            const etq60 = T.etiqueta('1960: diecisiete países en un año', { obj: piezas[5], off: [0, 1.1, -0.6] });
            pon1(2.6, -1.7, 3, 'Argelia, 1962');
            pon1(1.4, 1.4, 4, 'Angola, 1975'); pon1(3.2, 1.2, 4, 'Mozambique, 1975');
            const sud = pon1(-1.6, 1.6, 5, 'Sudáfrica: apartheid');
            T.color(sud, 'a3');
            etq60.ver(false);
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              piezas.forEach(f => { const libre = v >= f.userData.d; if (f !== sud) T.color(f, libre ? 'c' : 'gris'); });
              T.color(sud, v >= 5 ? 'c' : 'a3'); sud.userData.e.texto(v >= 5 ? 'Sudáfrica, 1994: fin del apartheid' : 'Sudáfrica: apartheid');
              etq60.ver(v === 2);
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.i >= 4, bien: 'Ghana en 1957, diecisiete países en 1960, Argelia en 1962 y Angola y Mozambique en 1975: en unos treinta años casi todo el mapa cambió. Pero en Sudáfrica el apartheid siguió hasta 1994.', resuelve(c) { c.a.i = 4; } },
        },
        // Fronteras trazadas con regla.
        10: {
          invita: 'Estás en una mesa europea de 1884 con una regla. Arrastra la regla para trazar la frontera entre dos colonias y mira qué pasa con los pueblos. Pruébala en varios lugares.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 4.6], c: 'c3', en: [0, 0.05, -0.3], dentro: g, redondo: 0.2 });
            const pueblos = [{ n: 'pueblo A', x: [-4.2, -1.3], c: 'a' }, { n: 'pueblo B', x: [-1.8, 1.6], c: 'd' }, { n: 'pueblo C', x: [1.1, 4.2], c: 'b' }];
            pueblos.forEach((p, k) => {
              for (let i = 0; i < 9; i++) {
                const x = p.x[0] + 0.2 + ((i * 0.37 + k * 0.11) % 1) * (p.x[1] - p.x[0] - 0.4), z = -2.1 + ((i * 0.61 + k * 0.3) % 1) * 3.4;
                T.caja({ t: [0.32, 0.3, 0.32], c: p.c, en: [x, 0.25, z], dentro: g, redondo: 0.2 });
              }
            });
            const regla = T.caja({ t: [0.12, 0.1, 4.8], c: 'blanco', en: [0, 0.45, -0.3], dentro: g, redondo: 0.3 });
            const lee = T.etiqueta('', { obj: regla, off: [0, 1.2, -2.6], cls: 'grande' });
            T.arrastra(regla, { eje: 'x', de: -3, a: 3, paso: 1, valor: 0, nombre: 'Frontera', texto: v => `${v > 0 ? '+' : ''}${v}`, al: (v, desde) => {
              if (desde !== 'ini') a.probadas.add(v);
              const partidos = pueblos.filter(p => v > p.x[0] + 0.2 && v < p.x[1] - 0.2).map(p => p.n);
              lee.texto(partidos.length ? `Queda partido: ${partidos.join(' y ')}` : '');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size >= 3, bien: 'Por donde pases la regla, algún pueblo queda partido: las rayas se trazaron sin mirar quién vivía allí. Por eso muchas fronteras rectas cuentan una historia colonial.', resuelve(c) { [-2, 0, 2].forEach(v => c.a.probadas.add(v)); } },
        },
        // El boicot de Montgomery.
        14: {
          invita: 'Este bus vive de sus pasajeros, y la caja de monedas es lo que gana la empresa. Mueve el mando para que la gente deje de subirse y mira qué le pasa a la caja.',
          pon(T, c) {
            const a = c.a = { fuera: 0 };
            const g = T.grupo(); mesa(T, g);
            const bus = T.grupo({ en: [-1.2, 0, -0.6], dentro: g });
            T.caja({ t: [4.6, 1.5, 1.6], c: 'a', en: [0, 0.95, 0], dentro: bus, redondo: 0.15, opac: 0.55 });
            [[-1.6, 0.8], [1.6, 0.8], [-1.6, -0.8], [1.6, -0.8]].forEach(([x, z]) => T.cilindro({ r: 0.3, h: 0.25, c: 'n1', en: [x, 0.3, z], rot: [Math.PI / 2, 0, 0], dentro: bus }));
            const gente = Array.from({ length: 10 }, (_, k) => persona(T, g, [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75], 'a1', 0.8));
            const caja = T.caja({ t: [1.2, 0.2, 1.2], c: 'gris', en: [3.4, 0.1, -0.6], dentro: g });
            const monedas = Array.from({ length: 10 }, (_, k) => T.cilindro({ r: 0.35, h: 0.14, c: 'd', en: [3.4, 0.27 + k * 0.16, -0.6], dentro: g }));
            const lee = T.etiqueta('', { obj: caja, off: [0, 2.6, 0], cls: 'grande' });
            T.etiqueta('caja de la empresa', { obj: caja, off: [0, -0.4, 0.9] });
            riel(T, g, { x0: -3, x1: 1.5, z: 2.6, de: 0, a: 10, valor: 0, nombre: 'Dejan el bus', texto: v => `${v} de 10`, al: v => {
              a.fuera = v;
              gente.forEach((p, k) => T.anima(p, { en: k < v ? [-3.8 + (k % 5) * 0.9, 0, 1.2 + Math.floor(k / 5) * 0.6] : [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75] }, 700));
              monedas.forEach((m, k) => T.ver(m, k < 10 - v));
              lee.texto(v >= 8 ? 'La empresa casi no gana' : v ? `Gana ${10 - v} de 10` : 'Gana todo');
            } });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.fuera >= 8, bien: 'Sin pasajeros, la empresa se queda sin ingresos: el boicot presionó donde dolía, sin una sola arma, mientras el caso llegaba a la Corte Suprema.', resuelve(c) { c.a.fuera = 9; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-participacion.js
// Maqueta 3D del mundo «Participación y control» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: una plaza con urna, treinta vecinos (cada uno vale mil inscritos) y la alcaldía. Lección 2: la obra de un puente
// con su dinero, el funcionario y las entidades que lo vigilan. Lección 3: la pirámide de las normas, tres caminos para
// reformar la Constitución y la escalera de los debates. Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  // Un edificio con columnas y techo.
  const edificio = (T, en, col, dentro) => {
    const g = T.grupo({ en, dentro });
    T.caja({ t: [1.6, 0.2, 1], c: col, en: [0, 0.1, 0], dentro: g });
    [-0.5, 0, 0.5].forEach(x => T.cilindro({ r: 0.09, h: 0.8, c: 'blanco', en: [x, 0.6, 0], dentro: g }));
    T.cono({ r: 0.95, h: 0.45, c: col, en: [0, 1.22, 0], dentro: g });
    return g;
  };

  TRES.escenas['icf-sc-participacion'] = {
    titulo: 'Participar y vigilar en 3D: arrastra para girar, toca la urna y las entidades y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { modos: {}, meses: 0, votantes: 0, ent: {}, probadas: {}, sanciones: {}, cayo: false, pisos: {}, caminos: {}, debates: 0 };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });

      // --- plaza: treinta vecinos en filas, la urna y la alcaldía ---
      const plaza = c.plaza = T.grupo();
      c.vecinos = [];
      for (let f = 0; f < 3; f++) for (let k = 0; k < 10; k++) c.vecinos.push(persona(T, [-4.2 + k * 0.62, 0, 0.6 + f * 0.7], 'n1', plaza));
      c.urna = T.caja({ t: [0.9, 0.9, 0.9], c: 'a1', en: [2.8, 0.45, -1.4], dentro: plaza, redondo: 0.2 });
      T.caja({ t: [0.45, 0.05, 0.08], c: 'n', en: [0, 0.46, 0], dentro: c.urna, sombra: false });
      T.etiqueta('urna', { obj: c.urna, off: [0, 0.85, 0] });
      c.alcaldia = edificio(T, [-1.8, 0, -1.5], 'n1', plaza);
      T.etiqueta('alcaldía', { obj: c.alcaldia, off: [0, 1.9, 0] });

      // --- obra: un puente a medio hacer sobre un río ---
      const obra = c.obra = T.grupo();
      T.tubo([[-1.2, 0.05, -2.6], [-0.6, 0.05, 0], [-1.1, 0.05, 2.6]], { r: 0.35, c: 'b', dentro: obra });
      T.caja({ t: [1.4, 0.4, 1], c: 'gris', en: [-2.4, 0.2, -0.2], dentro: obra });
      T.caja({ t: [1.4, 0.4, 1], c: 'gris', en: [1.2, 0.2, -0.2], dentro: obra });
      T.caja({ t: [1.6, 0.15, 0.9], c: 'gris', en: [-1.6, 0.48, -0.2], rot: [0, 0, 0.12], dentro: obra });
      c.monedas = T.grupo({ en: [3, 0, -1.5], dentro: obra });
      for (let k = 0; k < 4; k++) T.cilindro({ r: 0.32, h: 0.1, c: 'd', en: [0, 0.06 + k * 0.11, 0], dentro: c.monedas });
      c.func = persona(T, [3, 0, 0], 'a', obra);
      c.candado = T.grupo({ en: [3, 0, 1.5], dentro: obra });
      T.caja({ t: [0.6, 0.5, 0.25], c: 'n1', en: [0, 0.25, 0], dentro: c.candado });
      T.toro({ r: 0.2, grosor: 0.06, c: 'gris', en: [0, 0.55, 0], dentro: c.candado });
      T.etiqueta('dinero', { obj: c.monedas, off: [0.8, 0.4, 0] });
      T.etiqueta('conducta', { obj: c.func, off: [0.9, 0.6, 0] });
      T.etiqueta('delito', { obj: c.candado, off: [0.9, 0.4, 0] });

      c.muestra = cual => { T.ver(plaza, cual === 'plaza'); T.ver(obra, cual === 'obra'); };
      c.muestra('nada');
      return c;
    },
    actos: {
      'icf-sc-participacion-1': {
        0: {
          invita: 'Toca la urna dos veces: una para elegir a una persona y otra para votar el asunto mismo. Compara quién decide al final en cada caso.',
          pon(T, c) {
            c.muestra('plaza'); c.modos = {};
            c.vecinos.forEach(v => T.color(v, 'n1')); T.color(c.urna, 'a1');
            const elegida = persona(T, [2.8, 0, 0.2], 'd');
            T.ver(elegida, false);
            const letrero = T.caja({ t: [2.4, 0.9, 0.12], c: 'blanco', en: [2.8, 2.1, -1.4], redondo: 0.2 });
            const lee = T.etiqueta('', { obj: letrero, off: [0, 0, 0.2], cls: 'grande' });
            T.ver(letrero, false);
            let vez = 0;
            T.toca(c.urna, () => {
              vez++;
              c.vecinos.forEach((v, k) => T.anima(v, { en: [v.position.x, 0.25, v.position.z] }, 200 + k * 10).then?.(() => T.anima(v, { en: [v.position.x, 0, v.position.z] }, 300)));
              if (vez % 2) {
                c.modos.rep = true; T.ver(letrero, false); T.ver(elegida, true); elegida.position.set(2.8, 0, 0.2);
                T.anima(elegida, { en: [-1.8, 0.2, -0.6] }, 1200);
                T.dice('Votaron por una persona: ella entra a la alcaldía y desde ahí decide por todos.');
              } else {
                c.modos.dir = true; T.ver(elegida, false); T.ver(letrero, true);
                lee.texto('¿Se hace el parque? · Sí gana');
                T.dice('Votaron el asunto mismo: la gente decidió el parque, sin intermediario.');
              }
            });
            T.camara([1, 6.5, 8], [0.5, 0.6, -0.2], 700);
          },
          meta: { cumple: c => !!(c.modos.rep && c.modos.dir), bien: 'Si eliges a quien decide por ti, es democracia representativa; si la gente vota el asunto mismo, es participación directa. La Constitución combina las dos.', resuelve(c) { c.modos = { rep: true, dir: true }; } },
        },
        6: {
          invita: 'Hay descontento con la alcaldesa. Arrastra el mando del tiempo desde el día en que llegó al cargo y busca desde cuándo se abre la puerta para revocarla.',
          pon(T, c) {
            c.muestra('plaza'); c.meses = 3;
            c.vecinos.forEach(v => T.color(v, 'n1')); T.color(c.urna, 'a1');
            const puerta = T.caja({ t: [0.7, 0.9, 0.1], c: 'n', en: [-1.8, 0.65, -0.95], redondo: 0.1 });
            const alc = persona(T, [-0.6, 0, -1.2], 'd');
            T.etiqueta('alcaldesa', { obj: alc, off: [0, 1.2, 0] });
            const reloj = T.cilindro({ r: 0.5, h: 0.12, c: 'blanco', en: [3, 0.1, 2.7] });
            const lee = T.etiqueta('', { en: [0, 3, -1], cls: 'grande' });
            c.pintaL = () => {
              const abre = c.meses >= 12;
              T.anima(puerta, { rot: [0, abre ? -1.3 : 0, 0], en: [abre ? -2.1 : -1.8, 0.65, abre ? -0.7 : -0.95] }, 400);
              T.color(puerta, abre ? 'ok' : 'n');
              lee.texto(`${c.meses} meses en el cargo · ${abre ? 'ya se puede pedir la revocatoria' : 'todavía no se puede revocar'}`);
            };
            T.camara([-0.5, 5.5, 7], [-1, 0.6, -0.6], 700);
            T.arrastra(reloj, { eje: 'x', de: 0, a: 24, paso: 1, valor: 3, nombre: 'Meses en el cargo', texto: v => `${v} meses`, mapa: v => -3 + v * 0.3, al: v => { c.meses = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.meses >= 12, bien: 'La revocatoria del mandato solo es para alcaldes y gobernadores, y después de un año en el cargo. Al presidente y a los congresistas no se les revoca.', resuelve(c) { c.meses = 12; c.pintaL?.(); } },
        },
        8: {
          invita: 'Aquí hay 30 000 inscritos (cada vecino vale mil) y el Sí gana de lejos. Arrastra el mando de votantes y busca desde cuántos la consulta obliga.',
          pon(T, c) {
            c.muestra('plaza'); c.votantes = 8;
            const raya = T.caja({ t: [0.06, 0.04, 2.3], c: 'blanco', en: [-4.2 + 9.5 * 0.62, 0.03, 1.3], sombra: false });
            T.etiqueta('un tercio', { obj: raya, off: [0, 0.2, 1.4], cls: 'num' });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4.2, 0.2, 2.6] });
            const lee = T.etiqueta('', { en: [0, 3, -0.6], cls: 'grande' });
            c.pintaL = () => {
              c.vecinos.forEach((v, k) => T.color(v, k < c.votantes ? 'b' : 'n1'));
              const ok = c.votantes >= 10;
              lee.texto(`votaron ${c.votantes} 000 de 30 000 · el Sí saca 9 de cada 10 · ${ok ? 'la consulta obliga' : 'no llega al mínimo'}`);
              T.color(c.urna, ok ? 'ok' : 'a1');
            };
            T.camara([0, 6.5, 8], [0, 0.4, 0.6], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 30, paso: 1, valor: 8, nombre: 'Votantes (miles)', texto: v => `${v} 000`, mapa: v => -4.4 + v * 0.3, al: v => { c.votantes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.votantes >= 10, bien: 'Un tercio de 30 000 son 10 000. Con menos votantes, aunque el Sí arrase, la consulta no obliga: ganar no basta, también tiene que votar bastante gente.', resuelve(c) { c.votantes = 10; c.pintaL?.(); } },
        },
      },
      'icf-sc-participacion-2': {
        2: {
          invita: 'En la obra del puente se perdió dinero. Toca cada entidad y mira a qué parte de la falta se acerca: el dinero, la conducta o el delito.',
          pon(T, c) {
            c.muestra('obra'); c.ent = {};
            const ents = [['Contraloría', c.monedas, 'dinero: ¿qué pasó con la plata pública?'], ['Procuraduría', c.func, 'conducta: ¿el funcionario cumplió su deber?'], ['Fiscalía', c.candado, 'delito: ¿alguien cometió un delito?']];
            ents.forEach(([n, blanco, que], k) => {
              const lupa = T.grupo({ en: [-4.3, 0, -1.6 + k * 1.6] });
              T.toro({ r: 0.32, grosor: 0.07, c: ['a', 'c', 'b'][k], en: [0, 0.9, 0], dentro: lupa });
              T.cilindro({ r: 0.05, h: 0.6, c: 'gris', en: [0, 0.35, 0], dentro: lupa });
              T.etiqueta(n, { obj: lupa, off: [0, 1.5, 0] });
              T.toca(lupa, () => {
                c.ent[k] = true;
                T.anima(lupa, { en: [blanco.position.x - 0.9, 0, blanco.position.z] }, 900, { resorte: true });
                T.dice(`${n} pregunta por el ${que}`);
              });
            });
            T.camara([0, 6.5, 8], [0.5, 0.4, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.ent).length === 3, bien: 'La Contraloría pregunta por el dinero, la Procuraduría por la conducta del funcionario y la Fiscalía por el delito. Una respuesta no reemplaza a las otras.', resuelve(c) { c.ent = { 0: true, 1: true, 2: true }; } },
        },
        6: {
          invita: 'Unos vecinos arman una veeduría para mirar la obra. Toca cada herramienta de su mesa y descubre cuál no les pertenece.',
          pon(T, c) {
            c.muestra('obra'); c.probadas = {};
            const vec = [-4, -3.4, -4.4].map((x, k) => persona(T, [x, 0, 1.4 + k * 0.5], 'b'));
            T.etiqueta('veeduría ciudadana', { obj: vec[0], off: [0, 1.3, 0] });
            T.caja({ t: [3.4, 0.5, 1], c: 'n1', en: [-2.6, 0.25, -1.6] });
            const hs = [['pedir información', T.caja({ t: [0.5, 0.06, 0.7], c: 'blanco', en: [-3.8, 0.55, -1.6] }), true],
              ['mirar y comparar', T.toro({ r: 0.2, grosor: 0.05, c: 'c', en: [-3, 0.75, -1.6] }), true],
              ['denunciar', T.cono({ r: 0.22, h: 0.5, c: 'a', en: [-2.2, 0.75, -1.6], rot: [0, 0, Math.PI / 2] }), true],
              ['multar', T.caja({ t: [0.5, 0.22, 0.22], c: 'gris', en: [-1.4, 0.65, -1.6] }), false]];
            hs.forEach(([n, obj, si]) => {
              const e = T.etiqueta('?', { obj, off: [0, 0.55, 0] });
              T.toca(obj, () => {
                c.probadas[n] = true; e.texto(n); T.color(obj, si ? 'ok' : 'bad');
                T.dice(si ? `${n[0].toUpperCase()}${n.slice(1)}: sí puede hacerlo la veeduría.` : 'Multar no: sancionar le toca al Estado, no a los vecinos.');
              });
            });
            T.camara([-1.5, 5.5, 7], [-2, 0.5, -0.6], 700);
          },
          meta: { cumple: c => Object.keys(c.probadas).length === 4, bien: 'La veeduría pide información, mira y denuncia: es control social. Multar o sancionar es del Estado.', resuelve(c) { c.probadas = { a: 1, b: 1, c: 1, d: 1 }; } },
        },
        8: {
          invita: 'La veeduría denunció al funcionario. Toca las tres entidades, una por una, y mira si la sanción de una borra la de las otras.',
          pon(T, c) {
            c.muestra('obra'); c.sanciones = {};
            const ss = [['Procuraduría', 'disciplinaria: puede destituirlo', 'c'], ['Fiscalía', 'penal: persigue el delito', 'b'], ['Contraloría', 'fiscal: recuperar el dinero', 'a']];
            ss.forEach(([n, que, col], k) => {
              const b = T.caja({ t: [1.2, 0.6, 0.6], c: col, en: [-3.6 + k * 1.5, 0.3, 1.8], redondo: 0.2 });
              T.etiqueta(n, { obj: b, off: [0, 0.65, 0] });
              T.toca(b, () => {
                if (c.sanciones[k]) return; c.sanciones[k] = true;
                const n2 = Object.keys(c.sanciones).length;
                const ficha = T.caja({ t: [1.1, 0.25, 0.7], c: col, en: [3, 2.5, 0], redondo: 0.3 });
                T.anima(ficha, { en: [3, 0.75 + (n2 - 1) * 0.28 + 0.6, 0] }, 700, { resorte: true });
                T.dice(`Sanción ${que}. Las otras siguen en pie.`);
              });
            });
            T.camara([0, 5.5, 8], [0.5, 0.6, 0.4], 700);
          },
          meta: { cumple: c => Object.keys(c.sanciones).length === 3, bien: 'Una sola falta puede traer las tres: disciplinaria, penal y fiscal. Cada una responde una pregunta distinta y ninguna impide las otras.', resuelve(c) { c.sanciones = { 0: true, 1: true, 2: true }; } },
        },
      },
      'icf-sc-participacion-3': {
        2: {
          invita: 'Esta pirámide ordena las normas. Toca cada piso para ver cuál es, y luego toca la ficha suelta, que contradice al piso de arriba, para intentar encajarla.',
          pon(T, c) {
            c.muestra('nada'); c.pisos = {}; c.cayo = false;
            const nombres = ['reglamento del colegio', 'acuerdo del concejo', 'ley del Congreso', 'Constitución'];
            nombres.forEach((n, k) => {
              const w = 5.2 - k * 1.2, p = T.caja({ t: [w, 0.55, 2.4 - k * 0.4], c: ['n1', 'b', 'a', 'c'][k], en: [-1, 0.28 + k * 0.58, -0.4], redondo: 0.15 });
              const e = T.etiqueta('?', { obj: p, off: [0, 0, 1.4 - k * 0.2] });
              T.toca(p, () => { c.pisos[k] = true; e.texto(n); T.anima(p, { esc: 1.04 }, 250, { resorte: true }); });
            });
            const ficha = T.caja({ t: [1.4, 0.4, 0.8], c: 'gris', en: [3.4, 0.2, 1.2], redondo: 0.2 });
            T.etiqueta('acuerdo que contradice la Constitución', { obj: ficha, off: [0, 0.6, 0] });
            T.toca(ficha, () => {
              c.cayo = true; T.color(ficha, 'bad');
              T.anima(ficha, { en: [0.8, 1.6, -0.4] }, 600).then?.(() => T.anima(ficha, { en: [3.4, 0.2, 1.6], rot: [0, 0, 1.2] }, 700));
              T.dice('No encaja: una norma de abajo que contradice a la Constitución no vale.');
            });
            T.camara([1.5, 5, 8], [0, 1.1, -0.2], 700);
          },
          meta: { cumple: c => Object.keys(c.pisos).length === 4 && c.cayo, bien: 'Arriba está la Constitución, y debajo las leyes, los acuerdos y los reglamentos. Ninguna norma de abajo puede contradecir a la de arriba.', resuelve(c) { c.pisos = { 0: 1, 1: 1, 2: 1, 3: 1 }; c.cayo = true; } },
        },
        4: {
          invita: 'Tres caminos llevan hasta la Constitución. Toca la puerta de cada camino para ver quién la abre.',
          pon(T, c) {
            c.muestra('nada'); c.caminos = {};
            const libro = T.caja({ t: [1.4, 0.3, 1], c: 'c', en: [0, 0.5, -1.8], redondo: 0.2 });
            T.etiqueta('Constitución', { obj: libro, off: [0, 0.5, 0] });
            const quien = ['el Congreso, con un acto legislativo', 'el pueblo, votando un referendo', 'una asamblea constituyente elegida para eso'];
            [-3, 0, 3].forEach((x, k) => {
              T.linea([[x, 0.03, 2], [x * 0.3, 0.03, -1.4]], { r: 0.12, c: 'n1' });
              const puerta = T.caja({ t: [0.9, 1.3, 0.15], c: ['a', 'b', 'd'][k], en: [x, 0.65, 2], redondo: 0.1 });
              const e = T.etiqueta(['camino 1', 'camino 2', 'camino 3'][k], { obj: puerta, off: [0, 1, 0] });
              T.toca(puerta, () => {
                c.caminos[k] = true; e.texto(quien[k]);
                T.anima(puerta, { rot: [0, -1.3, 0] }, 500);
                if (k === 0) edificio(T, [x, 0, 2.9], 'a');
                if (k === 1) T.caja({ t: [0.6, 0.6, 0.6], c: 'b', en: [x, 0.3, 2.9], redondo: 0.2 });
                if (k === 2) [-0.5, 0, 0.5].forEach(d => persona(T, [x + d, 0, 2.9], 'd'));
              });
            });
            T.camara([0, 6, 8.5], [0, 0.6, 0.3], 700);
          },
          meta: { cumple: c => Object.keys(c.caminos).length === 3, bien: 'La Constitución se reforma con un acto legislativo del Congreso, con un referendo del pueblo o con una asamblea constituyente.', resuelve(c) { c.caminos = { 0: 1, 1: 1, 2: 1 }; } },
        },
        8: {
          invita: 'Una reforma por el Congreso empieza abajo. Arrastra la ficha escalón por escalón, cuenta cuántos debates necesita y mira qué pasa al llegar arriba.',
          pon(T, c) {
            c.muestra('nada'); c.debates = 0;
            const X = k => -4 + k * 0.85, Y = k => 0.15 + k * 0.28;
            for (let k = 1; k <= 8; k++) T.caja({ t: [0.85, Y(k), 1.6], c: k <= 4 ? 'a' : 'b', en: [X(k), Y(k) / 2, 0], redondo: 0.1 });
            T.etiqueta('primer periodo', { en: [X(2.5), 0.2, 1.2], cls: 'num' });
            T.etiqueta('segundo periodo', { en: [X(6.5), 0.2, 1.2], cls: 'num' });
            const corte = edificio(T, [3.6, 0, -0.6], 'c');
            T.etiqueta('Corte Constitucional', { obj: corte, off: [0, 1.9, 0] });
            const ficha = T.caja({ t: [0.5, 0.3, 0.5], c: 'd', en: [X(0), 0.15, 0], redondo: 0.3 });
            const lee = T.etiqueta('', { en: [0, 3.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              ficha.position.y = (c.debates ? Y(c.debates) : 0) + 0.15;
              T.brillo(corte, c.debates === 8, 'blanco');
              lee.texto(c.debates === 8 ? '8 debates · ahora la Corte revisa que el camino se respetó' : `${c.debates} debates aprobados`);
            };
            T.camara([0, 4.5, 8.5], [0, 1, 0], 700);
            T.arrastra(ficha, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Debates', texto: v => `${v}`, mapa: X, al: v => { c.debates = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.debates === 8, bien: 'Ocho debates en dos periodos, para que haya tiempo de pensarlo; después, la Corte revisa que el camino se haya respetado.', resuelve(c) { c.debates = 8; c.pintaL?.(); } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-perspectivas.js
// Maqueta 3D del mundo «Conflictos y perspectivas» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma
// su pieza sobre la mesa: témpanos con lo que se pide arriba y el para qué abajo, una mesa de negociación junto a un río, un
// cerro visto por tres personas, tres platos con tres motivos, un barrio que se revisa casa por casa, el reparto de un
// computador, una balanza de viabilidad y el trazado de una vía junto a un sitio sagrado. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  function casa(T, g, en, c = 'blanco') {
    const h = T.grupo({ en, dentro: g });
    T.caja({ t: [0.6, 0.5, 0.6], c, en: [0, 0.25, 0], dentro: h });
    T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [0, 0.7, 0], rot: [0, Math.PI / 4, 0], dentro: h });
    return h;
  }

  TRES.escenas['icf-sc-perspectivas'] = {
    titulo: 'Conflictos y perspectivas en 3D: arrastra para girar, toca a los actores y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-perspectivas-1': {
        // Témpanos: la posición asoma, el interés está debajo.
        2: {
          invita: 'Cada témpano es lo que pide un grupo de vecinos de una discoteca. Baja el nivel del agua con el mando y mira qué hay debajo de lo que piden.',
          pon(T, c) {
            const a = c.a = { nivel: 2 };
            const g = T.grupo(); mesa(T, g);
            const xs = [-2.2, 2.2];
            const arriba = ['Vecinos: «¡Cierren la discoteca!»', 'Empleados: «¡Que siga abierta!»'], abajo = ['para poder dormir', 'para conservar el trabajo'];
            const hielos = xs.map((x, k) => {
              const t = T.grupo({ en: [x, 0, -0.3], dentro: g });
              T.cono({ r: 1.4, h: 3.2, c: 'a1', en: [0, 1.6, 0], dentro: t, opac: 0.9 });
              const base = T.esfera({ r: 0.35, c: k ? 'c' : 'b', en: [0, 0.7, 0], dentro: t });
              T.etiqueta(arriba[k], { obj: t, off: [0, 3.7, 0] });
              base.userData.e = T.etiqueta(abajo[k], { obj: base, off: [0, -0.5, 1.3] });
              return base;
            });
            const puente = T.tubo([[-2.2, 0.7, -0.3], [0, 0.4, 0.4], [2.2, 0.7, -0.3]], { r: 0.08, c: 'd', dentro: g, opac: 0 });
            const ePuente = T.etiqueta('', { obj: puente, off: [0, 0.2, 1.1], cls: 'grande' });
            const agua = T.caja({ t: [9.6, 0.1, 5], c: 'a', en: [0, 2.6, -0.2], dentro: g, opac: 0.88 });
            riel(T, g, { x0: -2, x1: 2, z: 2.6, de: 0, a: 2, valor: 2, nombre: 'Nivel del agua', texto: v => ['bajo', 'medio', 'alto'][v], al: v => {
              a.nivel = v;
              T.anima(agua, { en: [0, [0.1, 1.3, 2.6][v], -0.2] }, 700);
              hielos.forEach(h => h.userData.e.ver(v < 2));
              T.anima(puente, { opac: v === 0 ? 1 : 0 }, 500);
              ePuente.texto(v === 0 ? 'Los dos intereses caben: bajar el volumen' : '');
            } });
            T.camara([0, 6, 8.5], [0, 1.4, 0], 800);
          },
          meta: { cumple: c => c.a.nivel === 0, bien: 'Arriba las posiciones chocan; abajo, los intereses, dormir y conservar el trabajo, caben juntos. Por ejemplo, bajar el volumen.', resuelve(c) { c.a.nivel = 0; } },
        },
        // La mesa con un actor escondido.
        8: {
          invita: 'Alrededor de esta mesa se decide una mina junto a un río. Toca a cada actor para leer qué quiere y por qué. Busca a alguien a quien le llega el efecto y no tiene silla.',
          pon(T, c) {
            const a = c.a = { hallado: false, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.tubo([[-4.8, 0.06, -2.4], [-2, 0.06, -1.6], [1, 0.06, 0.6], [3.4, 0.06, 1.6], [4.8, 0.06, 2.4]], { r: 0.25, c: 'a', dentro: g });
            const tabla = T.cilindro({ r: 1.3, h: 0.15, c: 'blanco', en: [-1.6, 0.8, 1], dentro: g });
            T.cilindro({ r: 0.15, h: 0.8, c: 'gris', en: [-1.6, 0.4, 1], dentro: g });
            const lee = T.etiqueta('', { obj: tabla, off: [1.2, 2.4, -2.6], cls: 'grande' });
            const actores = [
              { n: 'Pescadores', q: 'quieren el río limpio: de él comen', en: [-3.2, 0, 1], col: 'c' },
              { n: 'Minera', q: 'quiere sacar oro: es su negocio', en: [-1.6, 0, -0.6], col: 'gris' },
              { n: 'Alcaldía', q: 'parece neutral, pero también gana con la mina', en: [0, 0, 1], col: 'a' },
              { n: 'Familias de río abajo', q: 'beben del río y nadie las invitó', en: [3.7, 0, 1.1], col: 'd', fuera: true },
            ];
            actores.forEach((ac, k) => {
              const p = persona(T, g, ac.en, ac.col, 1.1);
              if (ac.fuera) [[0.6, 0.5], [-0.4, 0.8]].forEach(([x, z]) => casa(T, g, [ac.en[0] + x, 0, ac.en[2] - 1.4 + z]));
              p.userData.e = T.etiqueta(ac.fuera ? '?' : ac.n, { obj: p, off: [0, 1.2, 0] });
              T.toca(p, () => {
                a.vistos.add(k); lee.texto(`${ac.n}: ${ac.q}`); p.userData.e.texto(ac.n);
                if (ac.fuera) { a.hallado = true; T.dice('No tiene silla en la mesa, pero el río le lleva el efecto.'); }
              });
            });
            T.camara([0.5, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.hallado, bien: 'Las familias de río abajo no tienen silla, pero el agua sucia les llega a ellas: el actor más fácil de olvidar es quien sufre el efecto sin estar en la mesa.', resuelve(c) { c.a.hallado = true; } },
        },
      },
      'icf-sc-perspectivas-2': {
        // Un cerro, tres miradas.
        2: {
          invita: 'Tres personas miran el mismo cerro. Mueve el mando para ponerte en el lugar de cada una y lee qué ve en el cerro.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const cerro = T.cono({ r: 1.8, h: 2.8, c: 'c3', en: [0, 1.4, -0.4], dentro: g });
            T.cono({ r: 0.5, h: 0.6, c: 'blanco', en: [0, 2.5, -0.4], dentro: g });
            const lee = T.etiqueta('', { obj: cerro, off: [0, 2.2, 0], cls: 'grande' });
            const miradas = [
              { n: 'Geóloga', ve: 'Para la geóloga: un recurso, minerales que se pueden sacar', en: [-3.4, 0, 1.4], cam: [-6, 3.5, 4.5], col: 'a' },
              { n: 'Comunidad', ve: 'Para la comunidad: un ser con el que se convive', en: [0, 0, 2.4], cam: [0, 3.2, 7.5], col: 'd' },
              { n: 'Alpinista', ve: 'Para el alpinista: una meta por alcanzar', en: [3.4, 0, 1.4], cam: [6, 3.5, 4.5], col: 'b' },
            ];
            miradas.forEach(m => {
              const p = persona(T, g, m.en, m.col, 1.2);
              T.toro({ r: 0.1, grosor: 0.03, c: m.col, en: [0, 0.86, 0.12], dentro: p });
              T.etiqueta(m.n, { obj: p, off: [0, 1.3, 0] });
            });
            riel(T, g, { x0: -2, x1: 2, z: 2.8, de: 0, a: 2, valor: 1, nombre: 'Mirar desde', texto: v => miradas[v].n.toLowerCase(), al: (v, desde) => {
              a.vistas.add(v); lee.texto(miradas[v].ve);
              if (desde !== 'ini') T.camara(miradas[v].cam, [0, 1.2, -0.4], 900);
            } });
            T.camara([0, 5, 8.5], [0, 1.2, -0.2], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 3, bien: 'El cerro no cambió; cambió quién lo miraba. Cada cosmovisión sale de la fe, el oficio, la edad o lo vivido.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistas.add(k)); } },
        },
        // La misma acción, tres motivos.
        6: {
          invita: 'Estas tres personas no comen carne. Toca a cada una para leer su motivo y compara: ¿lo hacen por la misma razón?',
          pon(T, c) {
            const a = c.a = { vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [7, 0.2, 1.6], c: 'blanco', en: [0, 0.9, -0.4], dentro: g });
            [-2.4, 2.4].forEach(x => T.cilindro({ r: 0.1, h: 0.9, c: 'gris', en: [x, 0.45, -0.4], dentro: g }));
            const motivos = ['Por convicción: no quiere hacerles daño a los animales', 'Por un beneficio: se lo pidió el médico', 'Por tradición: así comía su familia'];
            const lee = T.etiqueta('', { obj: g, off: [0, 3.4, -0.4], cls: 'grande' });
            motivos.forEach((m, k) => {
              const x = -2.2 + k * 2.2;
              T.cilindro({ r: 0.45, h: 0.06, c: 'blanco', en: [x, 1.04, -0.2], dentro: g });
              T.esfera({ r: 0.2, c: 'd', en: [x - 0.1, 1.15, -0.2], esc: [1, 0.5, 1], dentro: g });
              T.esfera({ r: 0.16, c: 'c', en: [x + 0.18, 1.12, -0.1], esc: [1, 0.5, 1], dentro: g });
              const p = persona(T, g, [x, 0, 0.9], ['a', 'b', 'c'][k], 1.6);
              const e = T.etiqueta('?', { obj: p, off: [0, 1.6, 0] });
              T.toca(p, () => { a.vistos.add(k); e.texto(['convicción', 'beneficio', 'tradición'][k]); lee.texto(m); });
            });
            T.camara([0, 5, 8], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.size === 3, bien: 'Los tres hacen lo mismo por razones distintas: convicción, beneficio y tradición. La pregunta es por el motivo que da cada persona, no solo por la acción.', resuelve(c) { [0, 1, 2].forEach(k => c.a.vistos.add(k)); } },
        },
        // Tres casos no hablan por todo un barrio.
        8: {
          invita: 'Alguien dice que en este barrio nadie paga el agua y muestra tres casas que no pagan. Mueve el mando para revisar más casas y lee el conteo.',
          pon(T, c) {
            const a = c.a = { rev: 3 };
            const g = T.grupo(); mesa(T, g);
            // las tres primeras de la lista son las que no pagan; las demás sí
            const orden = [6, 13, 2, 0, 1, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19];
            const casas = Array.from({ length: 20 }, (_, k) => casa(T, g, [-3.6 + (k % 5) * 1.8, 0, -2.1 + Math.floor(k / 5) * 1.25], 'gris'));
            const cartel = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 2.6, -2.4], dentro: g });
            T.etiqueta('«En este barrio nadie paga el agua»', { obj: cartel, off: [0, 0.6, 0] });
            const lee = T.etiqueta('', { obj: cartel, off: [0, 0, 0], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.75, de: 3, a: 20, valor: 3, nombre: 'Casas revisadas', texto: v => `${v} de 20`, al: v => {
              a.rev = v;
              orden.forEach((k, i) => { const o = casas[k].children[0]; if (o) T.color(o, i >= v ? 'gris' : i < 3 ? 'a3' : 'c'); });
              lee.texto(`Revisadas: ${v} · pagan: ${Math.max(0, v - 3)} · no pagan: 3`);
            } });
            T.camara([0, 7.5, 7], [0, 0.4, -0.3], 800);
          },
          meta: { cumple: c => c.a.rev === 20, bien: 'Al revisar las veinte, diecisiete pagan: tres casos ciertos no hablan por todo el barrio. Ese salto de unos pocos a todos delata el prejuicio.', resuelve(c) { c.a.rev = 20; } },
        },
      },
      'icf-sc-perspectivas-3': {
        // Repartir seis horas de computador.
        0: {
          invita: 'Dos hermanos comparten un computador seis horas al día y cada uno necesita al menos dos para sus tareas. Mueve el reparto de horas hasta que los dos queden atendidos.',
          pon(T, c) {
            const a = c.a = { ana: 6 };
            const g = T.grupo(); mesa(T, g);
            const pc = T.grupo({ en: [0, 0, -0.6], dentro: g });
            T.caja({ t: [1.6, 1, 0.12], c: 'n1', en: [0, 1.1, 0], dentro: pc });
            T.caja({ t: [1.4, 0.8, 0.02], c: 'b1', en: [0, 1.1, 0.07], dentro: pc });
            T.cilindro({ r: 0.06, h: 0.6, c: 'gris', en: [0, 0.3, 0], dentro: pc });
            const horas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.55, 0.25, 0.55], c: 'a', en: [-1.65 + k * 0.66, 0.13, 0.9], dentro: g, redondo: 0.2 }));
            const ana = persona(T, g, [-3.6, 0, 0.6], 'a', 1.3), beto = persona(T, g, [3.6, 0, 0.6], 'c', 1.3);
            const eA = T.etiqueta('', { obj: ana, off: [0, 1.5, 0] }), eB = T.etiqueta('', { obj: beto, off: [0, 1.5, 0] });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 6, valor: 6, nombre: 'Horas para Ana', texto: v => `Ana ${v} · Beto ${6 - v}`, al: v => {
              a.ana = v;
              horas.forEach((h, k) => T.color(h, k < v ? 'a' : 'c'));
              eA.texto(`Ana: ${v} h${v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
              eB.texto(`Beto: ${6 - v} h${6 - v >= 2 ? ', le alcanza' : ', no le alcanza'}`);
            } });
            T.camara([0, 5.5, 8.5], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.ana >= 2 && c.a.ana <= 4, bien: 'Con un reparto así los dos ceden algo y a los dos les alcanza. Si lo acuerdan antes y lo escriben, como los turnos del televisor, se cumple más.', resuelve(c) { c.a.ana = 3; } },
        },
        // La balanza de lo viable.
        4: {
          invita: 'La vereda necesita llevar enfermos al pueblo y tiene poco dinero. Toca cada salida para ponerla en la balanza frente al presupuesto y busca la que sí se puede hacer.',
          pon(T, c) {
            const a = c.a = { elegida: -1 };
            const g = T.grupo(); mesa(T, g);
            T.cilindro({ r: 0.6, r2: 0.8, h: 0.2, c: 'gris', en: [0, 0.1, -1], dentro: g });
            T.cilindro({ r: 0.08, h: 2.2, c: 'gris', en: [0, 1.2, -1], dentro: g });
            const brazo = T.grupo({ en: [0, 2.3, -1], dentro: g });
            T.caja({ t: [4, 0.1, 0.14], c: 'blanco', dentro: brazo });
            const pIzq = T.grupo({ en: [-1.9, -0.7, 0], dentro: brazo }), pDer = T.grupo({ en: [1.9, -0.7, 0], dentro: brazo });
            T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pIzq }); T.cilindro({ r: 0.7, h: 0.08, c: 'gris', dentro: pDer });
            const bolsa = T.esfera({ r: 0.4, c: 'd', en: [0, 0.4, 0], dentro: pIzq });
            T.etiqueta('presupuesto', { obj: bolsa, off: [0, 0.7, 0] });
            const lee = T.etiqueta('', { obj: brazo, off: [0, 1.4, 0], cls: 'grande' });
            const salidas = [
              { n: 'Hospital nuevo', peso: 0.35, dice: 'No alcanza el dinero', haz: gr => T.caja({ t: [1, 0.7, 0.8], c: 'blanco', en: [0, 0.35, 0], dentro: gr }) },
              { n: 'Lancha ambulancia', peso: -0.08, dice: 'Alcanza, llega y hay quién la maneje', haz: gr => T.caja({ t: [1, 0.3, 0.45], c: 'b', en: [0, 0.15, 0], dentro: gr, redondo: 0.5 }) },
              { n: 'Decreto que lo ordena', peso: -0.2, dice: 'Cuesta poco, pero nadie lo puede cumplir', haz: gr => T.caja({ t: [0.6, 0.04, 0.8], c: 'blanco', en: [0, 0.04, 0], dentro: gr }) },
            ];
            const objs = salidas.map((s, k) => {
              const gr = T.grupo({ en: [-3 + k * 3, 0, 1.6], dentro: g });
              s.haz(gr); T.etiqueta(s.n, { obj: gr, off: [0, 1, 0] });
              T.toca(gr, () => {
                a.elegida = k;
                objs.forEach((o, j) => { if (j !== k) { g.add(o); o.position.set(-3 + j * 3, 0, 1.6); } });
                pDer.add(gr); gr.position.set(0, 0.05, 0);
                T.anima(brazo, { rot: [0, 0, -s.peso] }, 800, { resorte: true });
                lee.texto(`${s.n}: ${s.dice}`);
              });
              return gr;
            });
            T.camara([0, 5.5, 8.5], [0, 1.2, 0], 800);
          },
          meta: { cumple: c => c.a.elegida === 1, bien: 'La lancha cabe en el presupuesto, llega a tiempo y hay quién la maneje. Viable no es perfecta: es que se puede hacer.', resuelve(c) { c.a.elegida = 1; } },
        },
        // El trazado de una vía y lo que no se negocia.
        8: {
          invita: 'La vía nueva va de un pueblo al otro y hoy cruza un sitio sagrado del resguardo. Mueve el mando del trazado y busca un camino que los dos lados puedan aceptar.',
          pon(T, c) {
            const a = c.a = { desvio: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 5.2], c: 'c3', en: [0, 0.05, -0.1], dentro: g, redondo: 0.2 });
            [[-4.2, 0], [4.2, 0]].forEach(([x, z], k) => { [[0, -0.5], [0.5, 0.4], [-0.4, 0.5]].forEach(([dx, dz]) => casa(T, g, [x + dx * (k ? -1 : 1), 0.1, z + dz])); });
            const sitio = T.grupo({ en: [0, 0.1, 0], dentro: g });
            T.toro({ r: 0.9, grosor: 0.08, c: 'd', rot: [Math.PI / 2, 0, 0], en: [0, 0.1, 0], dentro: sitio, brillo: true });
            [0, 1, 2, 3, 4].forEach(k => T.cilindro({ r: 0.14, h: 0.6, c: 'gris', en: [Math.cos(k * 1.26) * 0.6, 0.3, Math.sin(k * 1.26) * 0.6], dentro: sitio }));
            T.etiqueta('sitio sagrado', { obj: sitio, off: [0, 1.1, 0] });
            const lee = T.etiqueta('', { obj: sitio, off: [0, 2.6, -1.6], cls: 'grande' });
            let via = null;
            const traza = d => {
              if (via) T.quita(via);
              const dz = d * 0.9;
              via = T.tubo([[-3.6, 0.15, 0], [-1.8, 0.15, dz * 0.6], [0, 0.15, dz], [1.8, 0.15, dz * 0.6], [3.6, 0.15, 0]], { r: 0.13, c: 'blanco', dentro: g, tension: 0.4 });
            };
            riel(T, g, { x0: -2, x1: 2, z: 2.65, de: 0, a: 3, valor: 0, nombre: 'Desvío del trazado', texto: v => ['recta', 'poco', 'rodea el sitio', 'muy lejos'][v], al: v => {
              a.desvio = v; traza(v);
              lee.texto(v < 2 ? 'Cruza el sitio sagrado: para el resguardo no tiene precio' : v === 2 ? 'Rodea el sitio y une los pueblos' : 'Lo rodea, pero sale más larga y cara');
            } });
            traza(0);
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.desvio >= 2, bien: 'El trazado que rodea el sitio sagrado sirve a quienes necesitan la vía y respeta lo que el resguardo no negocia. Eso busca la consulta previa; pagar no lo habría arreglado.', resuelve(c) { c.a.desvio = 2; } },
        },
      },
    },
  };
})();
;
//#archivo js/tres-icf-sc-sistemico.js
// Maqueta 3D del mundo «Problemas complejos» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: fichas de dominó (causa y consecuencia), una fogata con leña acumulada (detonante y fondo) y dos pueblos con su
// recibo del agua (juntas no es por). Lección 2: un proyecto que se gira para ver sus caras y una acera con puestos de
// venta y dos barras que chocan. Lección 3: un globo que se aprieta, ratas en la calle y en jaulas, y dos contadores de un
// cruce peligroso. Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  // Dos barras que se leen juntas (de 0 a 100): devuelve una función que las pinta.
  const barras = (T, x0, nombres, cols) => {
    const bs = nombres.map((n, k) => {
      const b = T.caja({ t: [0.9, 1, 0.9], c: cols[k], en: [x0 + k * 1.3, 0.5, 1.4], redondo: 0.1 });
      T.etiqueta(n, { en: [x0 + k * 1.3, 0.1, 2.2], cls: 'num' });
      b.userData.v = T.etiqueta('', { obj: b, off: [0, 0.2, 0.6] });
      return b;
    });
    return vals => vals.forEach((v, k) => { const h = Math.max(0.05, v / 100 * 3); T.anima(bs[k], { esc: [1, h, 1], en: [bs[k].position.x, h / 2, 1.4] }, 350); bs[k].userData.v.texto(`${Math.round(v)} %`); });
  };

  TRES.escenas['icf-sc-sistemico'] = {
    titulo: 'Causas, dimensiones e intervenciones en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { cayo: false, fondo: 0, fuego: '', comparo: false, caras: {}, puestos: 20, aprieto: 0, mes: 0, elegido: '' };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-sc-sistemico-1': {
        0: {
          invita: 'Toca la primera ficha de dominó y mira qué pasa con las demás. Fíjate cuál fue la causa y cuál la última consecuencia.',
          pon(T, c) {
            c.cayo = false;
            const fichas = [0, 1, 2, 3, 4, 5].map(k => T.caja({ t: [0.22, 1.3, 0.8], c: k ? 'a' : 'd', en: [-3.5 + k * 1.2, 0.65, 0], redondo: 0.2 }));
            T.etiqueta('la fábrica bota residuos al río', { obj: fichas[0], off: [0, 1.1, 0] });
            T.etiqueta('desaparecen los peces', { obj: fichas[5], off: [0, 1.1, 0] });
            const rio = T.tubo([[-4.8, 0.03, 1.6], [0, 0.03, 1.3], [4.8, 0.03, 1.7]], { r: 0.2, c: 'b' });
            T.toca(fichas[0], () => {
              if (c.cayo) return; c.cayo = true;
              fichas.forEach((f, k) => setTimeout(() => T.anima(f, { rot: [0, 0, -1.2], en: [f.position.x + 0.45, 0.4, 0] }, 380), k * 320));
              setTimeout(() => { T.color(rio, 'gris'); T.dice('Una ficha tumba a la siguiente: de la causa a la consecuencia, siempre en orden.'); }, 6 * 320);
            });
            T.camara([0, 4.5, 8], [0, 0.8, 0.3], 700);
          },
          meta: { cumple: c => c.cayo, bien: 'Botar residuos al río es la causa; que desaparezcan los peces, la consecuencia. Van en orden, como fichas de dominó.', resuelve(c) { c.cayo = true; } },
        },
        2: {
          invita: 'Toca el fósforo con la leña que hay. Luego suma leña con el mando y vuelve a tocarlo. ¿Qué hace grande el fuego: la chispa o lo que se venía juntando?',
          pon(T, c) {
            c.fondo = 0; c.fuego = '';
            const nombres = ['un año sin alumbrado', 'tres robos en el mes', 'nadie respondía las cartas'];
            const lenos = nombres.map((n, k) => {
              const l = T.cilindro({ r: 0.18, h: 2, c: 'n1', en: [-0.2 + k * 0.2, 0.2 + k * 0.3, 0], rot: [0, k * 1.1, Math.PI / 2] });
              l.userData.e = T.etiqueta(n, { obj: l, off: [2.2, 0.1, 0], cls: 'num' });
              return l;
            });
            const llama = T.cono({ r: 0.6, h: 1.6, c: 'oro', en: [0, 0.8, 0], brillo: 'oro', esc: 0.01 });
            const fosforo = T.grupo({ en: [3, 0, 1] });
            T.cilindro({ r: 0.05, h: 0.9, c: 'blanco', en: [0, 0.45, 0], dentro: fosforo });
            T.esfera({ r: 0.1, c: 'bad', en: [0, 0.95, 0], dentro: fosforo });
            T.etiqueta('el bombillo que se fundió', { obj: fosforo, off: [0, 1.3, 0] });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            const lee = T.etiqueta('', { en: [0, 3.2, -0.8], cls: 'grande' });
            c.pintaL = () => {
              lenos.forEach((l, k) => { T.ver(l, k < c.fondo); l.userData.e.ver(k < c.fondo); });
              if (c.fuego) { const e = c.fondo === 3 ? 1.3 : c.fondo ? 0.3 + c.fondo * 0.25 : 0.12; T.anima(llama, { esc: e }, 600, { resorte: true }); }
              lee.texto(c.fuego ? (c.fondo === 3 ? 'protesta grande: el fondo venía preparándola' : c.fondo ? 'algo de fuego: falta leña acumulada' : 'la chispa sola se apaga') : `leña acumulada: ${c.fondo} de 3`);
            };
            T.toca(fosforo, () => { c.fuego = c.fondo === 3 ? 'grande' : 'chico'; T.anima(fosforo, { en: [0.4, 0.3, 0.4] }, 500).then?.(() => T.anima(fosforo, { en: [3, 0, 1] }, 600)); c.pintaL(); });
            T.camara([0, 4.5, 8], [0, 1, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Leña acumulada', texto: v => `${v}`, mapa: v => -3 + v * 0.6, al: v => { c.fondo = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.fuego === 'grande', bien: 'El bombillo fundido fue solo el detonante. Lo que hizo grande la protesta fue lo de fondo: un año a oscuras, los robos y que nadie respondiera.', resuelve(c) { c.fondo = 3; c.fuego = 'grande'; c.pintaL?.(); } },
        },
        6: {
          invita: 'En este pueblo llegó una familia nueva el mismo mes en que subió el agua. Toca el pueblo de al lado, donde no llegó nadie, y compara su recibo del agua.',
          pon(T, c) {
            c.comparo = false;
            const pueblo = (x, nombre) => {
              const g = T.grupo({ en: [x, 0, -0.4] });
              T.caja({ t: [3, 0.15, 2.4], c: 'c3', en: [0, 0.08, 0], dentro: g, redondo: 0.2 });
              [[-0.8, -0.4], [0.2, -0.6], [0.8, 0.4]].forEach(([a, b]) => { T.caja({ t: [0.5, 0.4, 0.5], c: 'a1', en: [a, 0.35, b], dentro: g }); T.cono({ r: 0.42, h: 0.35, c: 'n1', en: [a, 0.72, b], dentro: g }); });
              T.etiqueta(nombre, { obj: g, off: [0, 0.3, 1.6], cls: 'num' });
              return g;
            };
            pueblo(-2.4, 'este pueblo'); const b = pueblo(2.4, 'pueblo vecino');
            const fam = persona(T, [-1.6, 0.15, 0.3], 'd');
            T.etiqueta('familia nueva', { obj: fam, off: [0, 1.1, 0] });
            const recibo = (x, txt) => { const r = T.caja({ t: [1, 0.06, 1.3], c: 'blanco', en: [x, 1.8, -0.4], rot: [0.9, 0, 0] }); T.etiqueta(txt, { obj: r, off: [0, 0.7, 0] }); return r; };
            recibo(-2.4, 'agua: sube');
            const tapa = T.caja({ t: [1.1, 0.1, 1.4], c: 'n1', en: [2.4, 1.8, -0.4], rot: [0.9, 0, 0] });
            T.etiqueta('¿y aquí?', { obj: tapa, off: [0, 0.7, 0] });
            T.toca(b, () => {
              if (c.comparo) return; c.comparo = true; T.quita(tapa);
              recibo(2.4, 'agua: también sube');
              T.dice('Aquí no llegó nadie y el agua subió igual. Ese mes subió en todo el país.');
            });
            T.camara([0, 5, 8], [0, 0.9, -0.3], 700);
          },
          meta: { cumple: c => c.comparo, bien: 'En el pueblo vecino el agua también subió: la familia no es la causa. Que dos cosas pasen juntas no prueba que una cause la otra.', resuelve(c) { c.comparo = true; } },
        },
      },
      'icf-sc-sistemico-2': {
        2: {
          invita: 'Una cantera llega al pueblo. Toca la maqueta para girarla y mira cada cara: ¿qué toca este proyecto además del dinero?',
          pon(T, c) {
            c.caras = {};
            const cubo = T.grupo({ en: [0, 1.3, 0] });
            T.caja({ t: [2.2, 2.2, 2.2], c: 'n1', dentro: cubo, redondo: 0.08 });
            const caras = [['económica', 'da empleo a cien personas', 'd'], ['ambiental', 'seca un humedal', 'c'], ['cultural', 'tapa un camino sagrado', 'b'], ['legal', 'le falta un permiso', 'a']];
            caras.forEach(([n, , col], k) => {
              const ang = k * Math.PI / 2;   // la cara k mira hacia afuera; al girar el cubo k cuartos de vuelta, queda al frente
              const p = T.caja({ t: [1.6, 1.6, 0.06], c: col, en: [Math.sin(ang) * 1.12, 0, Math.cos(ang) * 1.12], rot: [0, ang, 0], dentro: cubo });
              T.etiqueta(n, { obj: p, off: [0, 1, 0], cls: 'num' });
            });
            const lee = T.etiqueta('', { en: [0, 3.4, 0], cls: 'grande' });
            let giro = 0;
            const muestra = () => { const k = ((giro % 4) + 4) % 4, [n, que] = caras[k]; c.caras[k] = true; lee.texto(`${n}: ${que}`); };
            T.toca(cubo, () => { giro++; T.anima(cubo, { rot: [0, -giro * Math.PI / 2, 0] }, 600, { resorte: true }); muestra(); });
            muestra();
            T.camara([0, 4, 7.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.caras).length === 4, bien: 'Empleo (económica), un humedal (ambiental), un camino sagrado (cultural) y un permiso (legal): un mismo proyecto tiene varias dimensiones a la vez.', resuelve(c) { c.caras = { 0: 1, 1: 1, 2: 1, 3: 1 }; } },
        },
        4: {
          invita: 'Veinte familias venden en la acera. Quita puestos con el mando hasta dejarla libre y mira las dos barras: ¿mejoran las dos a la vez?',
          pon(T, c) {
            c.puestos = 20;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.6], redondo: 0.2 }));
            const gente = [0, 1, 2].map(k => persona(T, [-3 + k * 2.4, 0.12, -1.1], 'a1'));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.2, 1.6] });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              gente.forEach((g, k) => T.anima(g, { en: [-3 + k * 2.4 + (20 - c.puestos) * 0.04, 0.12, -1.1] }, 300));
              pinta([100 - 4 * c.puestos, 5 * c.puestos]);
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 20, nombre: 'Puestos en la acera', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 0, bien: 'Con la acera libre se camina mejor, pero las veinte familias pierden su ingreso: mejorar una dimensión empeoró otra. Eso es un choque.', resuelve(c) { c.puestos = 0; c.pintaL?.(); } },
        },
        6: {
          invita: 'Ninguna de las dos barras puede quedar por debajo de la mitad. Mueve el mando de los puestos por turnos y busca un arreglo que sostenga a los dos lados.',
          pon(T, c) {
            c.puestos = 0;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const franja = T.caja({ t: [8, 0.02, 0.5], c: 'a1', en: [-0.8, 0.13, -0.95], sombra: false });
            T.etiqueta('franja libre para caminar', { obj: franja, off: [-2.8, 0.2, 0.4], cls: 'num' });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.7], redondo: 0.2 }));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.2, 1.6] });
            const lee = T.etiqueta('', { en: [0, 3.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              const cam = 100 - 4 * c.puestos, ing = 5 * c.puestos;
              pinta([cam, ing]);
              lee.texto(cam >= 50 && ing >= 50 ? 'los dos lados ceden un poco y se sostienen' : 'un lado queda por debajo de la mitad');
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 0, nombre: 'Puestos por turno', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 10, bien: 'Con diez puestos por turno y una franja libre se camina y la mitad de las familias vende cada día: nadie gana todo, pero la salida se sostiene.', resuelve(c) { c.puestos = 10; c.pintaL?.(); } },
        },
      },
      'icf-sc-sistemico-3': {
        0: {
          invita: 'Aprieta el globo con el mando, poco a poco. Mira el otro lado: lo que hundes por una parte, ¿desaparece o sale por otra?',
          pon(T, c) {
            c.aprieto = 0;
            const globo = T.esfera({ r: 1.2, c: 'b', en: [0, 1.4, 0] });
            const mano = T.caja({ t: [0.5, 1.2, 1], c: 'a1', en: [-2, 1.4, 0], redondo: 0.4 });
            T.etiqueta('la medida', { obj: mano, off: [0, 1, 0] });
            const lee = T.etiqueta('', { en: [0, 3.5, 0], cls: 'grande' });
            c.pintaL = () => {
              const k = c.aprieto / 3;
              T.anima(globo, { esc: [1 - 0.3 * k, 1 + 0.2 * k, 1 + 0.2 * k], en: [0.45 * k, 1.4, 0] }, 400, { resorte: true });
              lee.texto(k ? (k === 1 ? 'se hundió de un lado y salió por el otro' : 'el lado de la derecha empieza a crecer') : 'globo quieto');
            };
            T.camara([0, 4, 7], [0, 1.3, 0], 700);
            T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Apretar', texto: v => `${v} de 3`, mapa: v => -2 + v * 0.3, al: v => { c.aprieto = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.aprieto === 3, bien: 'Lo que hundes por un lado sale por otro. Así pasa con una intervención: tiene una meta, pero la gente se acomoda y el efecto aparece en otra parte.', resuelve(c) { c.aprieto = 3; c.pintaL?.(); } },
        },
        2: {
          invita: 'La alcaldía paga por cada rata muerta. Mueve el mando de los meses y cuenta las ratas de la calle y las de las jaulas. ¿Qué hizo alguien para cobrar?',
          pon(T, c) {
            c.mes = 0;
            const calle = [12, 8, 5, 6, 8], jaula = [0, 0, 6, 14, 22];
            const jaulaG = T.grupo({ en: [3, 0, -0.6] });
            T.caja({ t: [2.4, 1.2, 1.6], c: 'gris', en: [0, 0.6, 0], dentro: jaulaG, opac: 0.25 });
            T.etiqueta('criadero', { obj: jaulaG, off: [0, 1.6, 0] });
            // 12 ratas posibles en la calle y 22 en el criadero; las que no están se esconden bajo la mesa
            const fuera = [0, -5, 0];
            const meta = Array.from({ length: 34 }, () => fuera);
            T.particulas(34, { r: 0.13, c: 'n1', mueve: (q, t, k) => q.set(...meta[k]) });
            const lee = T.etiqueta('', { en: [0, 3, -0.6], cls: 'grande' });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            c.pintaL = () => {
              const enCalle = calle[c.mes], enJaula = jaula[c.mes];
              for (let k = 0; k < 12; k++) meta[k] = k < enCalle ? [-4 + (k % 6) * 0.7, 0.15, -0.6 + Math.floor(k / 6) * 0.8] : fuera;
              for (let j = 0; j < 22; j++) meta[12 + j] = j < enJaula ? [2.1 + (j % 6) * 0.36, 0.15 + Math.floor(j / 6) * 0.26, -1.2 + (j % 3) * 0.3] : fuera;
              lee.texto(`mes ${c.mes} · en la calle ${enCalle} · criadas ${enJaula} · total ${enCalle + enJaula}`);
            };
            T.camara([0, 6, 7.5], [0, 0.4, -0.3], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -3 + v * 0.8, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.mes === 4, bien: 'Al comienzo bajan las ratas de la calle: efecto buscado. Luego alguien las cría para cobrar y al final hay más ratas que al principio: un efecto no buscado.', resuelve(c) { c.mes = 4; c.pintaL?.(); } },
        },
        6: {
          invita: 'Pusieron cámaras con multas para tener menos accidentes en este cruce. Mueve los meses y luego toca el contador que de verdad te dice si la medida funciona.',
          pon(T, c) {
            c.elegido = ''; c.mes = 0;
            T.caja({ t: [10, 0.04, 1.2], c: 'gris', en: [0, 0.03, 0.4], sombra: false });
            T.caja({ t: [1.2, 0.04, 5], c: 'gris', en: [0, 0.035, 0], sombra: false });
            const cam = T.caja({ t: [0.4, 0.3, 0.3], c: 'n1', en: [1, 1.6, -0.6] });
            T.cilindro({ r: 0.04, h: 1.5, c: 'gris', en: [1, 0.75, -0.6] });
            T.etiqueta('cámara', { obj: cam, off: [0, 0.4, 0] });
            const multas = [0, 40, 75, 110], heridos = [12, 11, 6, 4];
            const cont = [['multas puestas', 'a', -3.4], ['personas heridas', 'c', 3.4]].map(([n, col, x]) => {
              const b = T.caja({ t: [1.6, 1, 0.5], c: col, en: [x, 0.5, -1.6], redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.8, 0] });
              b.userData.v = T.etiqueta('', { obj: b, off: [0, 0, 0.35], cls: 'grande' });
              return b;
            });
            c.pintaL = () => { cont[0].userData.v.texto(String(multas[c.mes])); cont[1].userData.v.texto(String(heridos[c.mes])); };
            cont.forEach((b, k) => T.toca(b, () => {
              c.elegido = k ? 'heridos' : 'multas';
              T.color(b, k ? 'ok' : 'bad');
              T.dice(k ? 'Ese mide la meta: menos accidentes, menos heridos.' : 'Las multas dicen cuánto se castigó, no si hubo menos accidentes.');
            }));
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, 0.2, 2.3] });
            T.camara([0, 6.5, 7.5], [0, 0.4, -0.4], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -1.5 + v, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.elegido === 'heridos', bien: 'Contar heridos se acerca a la meta; contar multas solo mide cuánto se castigó. Mide lo que importa, no lo más fácil, y decide antes cuándo corregir.', resuelve(c) { c.elegido = 'heridos'; } },
        },
      },
    },
  };
})();
;
//#archivo js/tutor.js
// Clase con tutor (spec 2026-12-09-clase-con-tutor): la explicación de una lección como conversación socrática.
// Arriba, la figura (las mismas escenas de Explora: XPD); abajo, un tutor que escribe, pregunta antes de explicar, deja
// comprobar con las manos y solo entonces nombra la idea. Se detiene solo cuando el estudiante tiene que hacer algo.
//
//   TUTOR['<id de lección>'] = {
//     saludo: 'frase con que abre la clase',
//     pasos: { <índice del paso de Explora>: { antes: [actos], despues: [actos] } },
//     salta: { repaso: [índices que no ve quien viene a repasar] },
//     final: { elige, opciones, bien },        // la pregunta que conecta todo
//     nota: 'qué está simplificado',
//   }
//   Actos:  { di: 'texto' }
//           { elige: 'pregunta', opciones: [{ t, ok: true } | { t, pista }], bien: 'lo que añade al acertar' }
//           { vamos: <índice de un paso «muestra»> }      «¿cómo vamos?»: deja verla otra vez
//   Un acto con `solo: 'cero' | 'medio' | 'repaso'` sale solo para ese nivel.
// Va después de explora.js y antes de player.js (makePlayer prueba primero tutorPlayer). Sin guion, la lección sigue con Explora.

const TUTOR = {};
const TUTOR_NIVELES = [['cero', 'Empiezo de cero'], ['medio', 'Algo recuerdo'], ['repaso', 'Vengo a repasar']];

// ---- lo puro ----
const tuPlano = t => String(t ?? '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[$*{}¿?¡!.,;:()«»]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const tuActo = a => ({ ...a, tipo: a.elige ? 'elige' : a.vamos != null ? 'vamos' : 'di' });

// Los actos de los pasos lo…hi para un nivel: lo que el guion pone antes y después de cada paso de Explora, y el paso mismo.
function tutorActos(def, guion, nivel, lo, hi) {
  const va = a => !a.solo || a.solo === nivel, salta = new Set(guion.salta?.[nivel] || []), out = [];
  const ultimo = def.pasos.length - 1, conFinal = hi === ultimo && guion.final;
  for (let k = lo; k <= hi; k++) {
    if (conFinal && k === ultimo) out.push({ ...tuActo(guion.final), final: true });   // la pregunta que conecta todo, antes del resumen
    if (salta.has(k)) { out.push({ tipo: 'salta', k }); continue; }
    const g = guion.pasos?.[k] || {};
    let q = 0;   // las preguntas de `antes` se numeran sin contar el nivel: la clave del diario no cambia si cambia el nivel
    (g.antes || []).forEach(a => { const c = a.elige ? tutorClave(k, q++) : null; if (va(a)) out.push(c ? { ...tuActo(a), clave: c } : tuActo(a)); });
    out.push({ tipo: 'paso', k });
    (g.despues || []).filter(va).forEach(a => out.push(tuActo(a)));
  }
  return out;
}

const tutorResponde = (acto, i) => { const o = acto.opciones[i]; return o.ok ? { ok: true } : { ok: false, pista: o.pista }; };

// El ánimo cambia: no es lo mismo acertar de una que corregirse. De vez en cuando lleva el nombre.
const TU_ANIMO = {
  primera: ['Eso es, a la primera.', 'Exacto. Lo viste rápido.', 'Así es. Buen ojo.', 'Justo eso.'],
  tras: ['Ahora sí. Y lo corregiste tú, que es lo que cuenta.', 'Eso. Equivocarse y ajustar también es aprender.', 'Ya lo tienes. Ese cambio de idea vale mucho.', 'Bien resuelto. Te costó y lo sacaste.'],
};
function tutorAnimo(aLaPrimera, n, nombre, racha = 0) {
  const l = TU_ANIMO[aLaPrimera ? 'primera' : 'tras'], t = l[n % l.length];
  const base = nombre && n % 3 === 0 ? `${nombre}, ${t[0].toLowerCase()}${t.slice(1)}` : t;
  return aLaPrimera && racha >= 3 && racha % 3 === 0 ? `${base} Llevas ${racha} seguidas a la primera.` : base;
}

// Pistas que crecen: cada vez que se pide una, sale la siguiente (un empujón algo mayor); nunca la respuesta. Son las del
// guion (`pistas` del paso). Sin ellas, la `pista` del paso de Explora, salvo si es la reacción a un error («Esa…», «Eso…»):
// en Explora sale después de una elección equivocada y, pedida antes de intentar, no tendría sentido. Se acaban: la última
// avisa que ya no hay más.
function tutorPistas(guion, def, k) {
  const g = guion.pasos?.[k]?.pistas || [], p = def.pasos[k]?.pista;
  if (g.length) return [...g];
  return p && !/^((es[aeo]s?|aquel\w*)\b|así no|no:)/i.test(p.trim()) ? [p] : [];
}
const tutorPista = (lista, n) => (n < lista.length ? lista[n] : 'Ya te di todas las pistas que tengo. Prueba en la figura: mover y mirar también es pensar.');

// Diario de errores: las preguntas del guion que se fallaron (clave «paso:orden»). Al empezar una parte posterior, hasta dos
// vuelven como calentamiento; la que se acierta a la primera sale del diario.
const tutorClave = (k, j) => `${k}:${j}`;

// Ritmo de la conversación (pedido del 2026-12-09: «las explicaciones pasan muy rápido»). El tutor escribe palabra a palabra a
// TU_PALABRA ms y después deja leer: 0.6 s más 0.15 s por palabra, hasta 4.5 s. Un toque en la conversación adelanta.
// Narración (spec 2026-12-09-clase-3d-narrada): las letras aparecen una a una, a la velocidad de la voz si está encendida.
const TU_LETRA = 34;
// La voz habla por frases cortas (algunos navegadores cortan una frase larga a los 15 s): se parte en puntos y, si hace falta,
// en comas, sin pasar de `max` letras.
function tutorFrases(txt, max = 180) {
  const out = [];
  for (const f of String(txt).replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]*\s*/g) || []) {
    let resto = f.trim();
    while (resto.length > max) {
      const corte = Math.max(resto.lastIndexOf(', ', max), resto.lastIndexOf('; ', max), resto.lastIndexOf(': ', max));
      const k = corte > 40 ? corte + 1 : resto.lastIndexOf(' ', max) > 40 ? resto.lastIndexOf(' ', max) : max;
      out.push(resto.slice(0, k).trim()); resto = resto.slice(k).trim();
    }
    if (resto) out.push(resto);
  }
  return out;
}
// Voz del tutor: la del navegador (Web Speech API, la misma de los artefactos educativos de Claude). Prefiere una voz en
// español de Colombia o de América; `avance(f)` dice cuánto va dicho (0 a 1) para que las letras la sigan.
const TUVOZ = {
  hay: () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined',
  voz: null,
  elige() {
    if (!TUVOZ.hay()) return null;
    const rango = v => (/-CO$/i.test(v.lang) ? 0 : /-(419|MX|US|AR|CL|PE|VE)$/i.test(v.lang) ? 10 : /-ES$/i.test(v.lang) ? 30 : 20)
      - (/natural|online|neural|google/i.test(v.name) ? 6 : 0) - (v.localService ? 4 : 0);
    return (TUVOZ.voz = speechSynthesis.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => rango(a) - rango(b))[0] || null);
  },
  para() { if (TUVOZ.hay()) speechSynthesis.cancel(); },
  // Devuelve una promesa: true si habló todo, false si no pudo (sin voz, bloqueada o detenida).
  // Si el navegador no la deja arrancar o da error, la voz se apaga el resto de la visita (TUVOZ.falla) y la clase sigue escrita.
  falla: false,
  di(txt, avance = () => {}) {
    if (!TUVOZ.hay() || TUVOZ.falla) return Promise.resolve(false);
    const dicho = typeof zukaHablar === 'function' ? zukaHablar(txt) : String(txt).replace(/\$|\*\*/g, '');
    const partes = tutorFrases(dicho), total = partes.reduce((n, p) => n + p.length + 1, 0) || 1;
    if (!partes.length) return Promise.resolve(false);
    const voz = TUVOZ.voz || TUVOZ.elige();
    speechSynthesis.cancel();
    let hecho = 0, vivo = true;
    return new Promise(res => {
      const acaba = ok => { if (!vivo) return; vivo = false; res(ok); };
      const va = i => {
        if (!vivo) return;
        if (i >= partes.length) { avance(1); return acaba(true); }
        const u = new SpeechSynthesisUtterance(partes[i]);
        u.lang = voz?.lang || 'es-CO'; if (voz) u.voice = voz; u.rate = 1.03; u.pitch = 1;
        let empezo = false, listo = false, tope = 0, reloj = 0, t0 = 0, bordes = false;
        const limpia = () => { clearTimeout(tope); clearInterval(reloj); };
        const sigue = () => { if (listo) return; listo = true; limpia(); hecho += partes[i].length + 1; avance(hecho / total); va(i + 1); };
        const falla = () => { if (listo) return; listo = true; limpia(); TUVOZ.falla = true; acaba(false); };
        // Si no arranca en 1.5 s, el navegador la bloqueó: se sigue sin voz. Ya arrancada, el tope va por el largo de la frase.
        tope = setTimeout(falla, 1500);
        u.onstart = () => {
          if (empezo) return; empezo = true; clearTimeout(tope); t0 = Date.now();
          tope = setTimeout(sigue, 2500 + partes[i].length * 95);
          // Sin marcas de palabra (muchas voces de Android), las letras avanzan por tiempo: unas 14 por segundo.
          reloj = setInterval(() => { if (!bordes) avance(Math.min((hecho + partes[i].length) / total - 0.002, (hecho + (Date.now() - t0) * 0.014) / total)); }, 120);
        };
        u.onboundary = e => { if (!empezo) u.onstart(); bordes = true; avance(Math.min(0.995, (hecho + e.charIndex) / total)); };
        u.onend = sigue;
        u.onerror = e => (e.error === 'interrupted' || e.error === 'canceled' ? (limpia(), acaba(false)) : falla());
        speechSynthesis.speak(u);
      };
      va(0);
    });
  },
};
if (TUVOZ.hay() && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => TUVOZ.elige());

const TU_PALABRA = 70;
const tutorLectura = txt => Math.min(4500, 600 + 150 * String(txt).split(/\s+/).filter(Boolean).length);
function tutorRepaso(guion, errores, lo, max = 2) {
  const out = [];
  for (const c of errores || []) {
    const [k, j] = c.split(':').map(Number), a = (guion.pasos?.[k]?.antes || []).filter(x => x.elige)[j];
    if (a && k < lo && out.length < max) out.push({ ...tuActo(a), repaso: c, bien: '' });
  }
  return out;
}

// Los problemas de un guion (lista vacía = bien). Es lo que hace cumplir el enfoque: una sola correcta, una pista propia y
// distinta para cada error, ninguna pista trae la respuesta, se pregunta antes de explicar y nada es un párrafo.
function tutorRevisa(id, guion, def) {
  const mal = [], n = def.pasos.length, emoji = /\p{Extended_Pictographic}/u;
  const texto = (t, donde) => {
    if (!t || typeof t !== 'string') return mal.push(`${donde}: sin texto`);
    if (emoji.test(t)) mal.push(`${donde}: lleva emoji`);
    if (t.replace(/[$*\\]/g, '').length > 220) mal.push(`${donde}: muy largo`);
  };
  const pregunta = (a, donde) => {
    texto(a.elige, donde);
    const ops = a.opciones || [], buenas = ops.filter(o => o.ok), malas = ops.filter(o => !o.ok);
    if (buenas.length !== 1) mal.push(`${donde}: debe tener una sola correcta`);
    if (malas.length < 2) mal.push(`${donde}: al menos dos errores típicos`);
    const clave = tuPlano(buenas[0]?.t), vistas = new Set();
    for (const o of ops) {
      texto(o.t, `${donde} «${o.t}»`);
      if (o.ok) continue;
      if (!o.pista || o.pista.length < 20) { mal.push(`${donde} «${o.t}»: sin pista propia`); continue; }
      texto(o.pista, `${donde} «${o.t}»`);
      if (vistas.has(tuPlano(o.pista))) mal.push(`${donde} «${o.t}»: pista repetida`);
      vistas.add(tuPlano(o.pista));
      if (clave.length >= 3 && ` ${tuPlano(o.pista)} `.includes(` ${clave} `)) mal.push(`${donde} «${o.t}»: la pista delata la respuesta`);
    }
    if (a.bien) texto(a.bien, donde);
  };
  const acto = (a, donde) => {
    if (a.solo && !TUTOR_NIVELES.some(([v]) => v === a.solo)) mal.push(`${donde}: nivel «${a.solo}» no existe`);
    if (a.elige) return pregunta(a, donde);
    if (a.vamos != null) { if (def.pasos[a.vamos]?.tipo !== 'muestra') mal.push(`${donde}: «¿cómo vamos?» debe apuntar a una explicación`); if (a.otra) texto(a.otra, donde); else mal.push(`${donde}: «¿cómo vamos?» necesita otra forma de explicarlo (otra)`); return; }
    texto(a.di, donde);
  };
  texto(guion.saludo, 'saludo');
  for (const [k, g] of Object.entries(guion.pasos || {})) {
    if (!(+k >= 0 && +k < n)) { mal.push(`paso ${k}: no existe en la explicación`); continue; }
    (g.antes || []).forEach((a, j) => acto(a, `paso ${k}, antes ${j + 1}`));
    (g.despues || []).forEach((a, j) => acto(a, `paso ${k}, después ${j + 1}`));
    (g.pistas || []).forEach((t, j) => texto(t, `paso ${k}, pista ${j + 1}`));
    if (g.pistas && def.pasos[k].tipo === 'muestra') mal.push(`paso ${k}: las pistas son para un «tu turno»`);
  }
  for (const [nivel, l] of Object.entries(guion.salta || {})) {
    if (nivel === 'cero') mal.push('quien empieza de cero no se salta nada');
    for (const k of l) if (!def.pasos[k] || def.pasos[k].tipo === 'cierre') mal.push(`salta ${k}: no se puede saltar`);
  }
  def.pasos.forEach((p, k) => { if (p.tipo === 'muestra' && !(guion.pasos?.[k]?.antes || []).some(x => x.elige)) mal.push(`paso ${k}: explicación sin pregunta antes`); });
  const todos = Object.values(guion.pasos || {}).flatMap(g => [...(g.antes || []), ...(g.despues || [])]);
  if (!todos.some(x => x.solo === 'cero')) mal.push('nada solo para quien empieza de cero');
  if (!(guion.salta?.repaso || []).length) mal.push('quien repasa no se salta nada');
  if (todos.filter(x => x.vamos != null).length < 2) mal.push('al menos dos pausas «¿cómo vamos?»');
  if (!guion.final?.elige) mal.push('falta la pregunta final que conecta todo');
  else pregunta(guion.final, 'final');
  if (guion.nota) texto(guion.nota, 'nota');
  return mal;
}

// ---- la pantalla ----
function tutorPlayer(host, lesson, course, opts) {
  const def = EXPLORA[lesson.id], guion = TUTOR[lesson.id];
  const tramo = (opts.clip || lesson.clip).xp;
  if (!def || !guion || opts.feed || (typeof S !== 'undefined' && S.tutor === false)) return null;
  if (opts.clip && opts.clip !== lesson.clip && tramo == null) return null;
  if (def.pasos.some(p => !XP[p.tipo] || !XPD[p.tipo])) return null;
  const [lo, hi] = xpTramo(def, tramo);
  const mem = XP_MEM[lesson.id] ||= { memo: {}, estados: [], hechos: [], i: 0 };
  const { memo, estados, hechos } = mem;
  const st = typeof S !== 'undefined' ? S : {};
  const guarda = () => { if (typeof save === 'function') save(); };
  const ALTO = {};
  let run = 0, muerto = false, clean = null, i = lo, otro = null, soltar = null, animos = 0, racha = 0, timers = [], ahora = null;   // ahora: lo que se espera del estudiante (para el robot)

  const lesEl = host.closest('.lesson');
  lesEl?.classList.add('has-explora');
  const keys = e => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
    if (e.target.closest?.('.tres')) return;   // el escenario 3D (girar con flechas, mandos) las recibe; se frenan al subir (abajo)
    e.stopPropagation();   // la lección no avanza con estas teclas; la escena sí las recibe
    if (e.target.closest?.('.xp-stage') && e.target.onkeydown) e.target.onkeydown(e);
  };
  document.addEventListener('keydown', keys, true);
  const suelta = () => { document.removeEventListener('keydown', keys, true); lesEl?.classList.remove('has-explora'); };

  host.innerHTML = `<div class="explora tutor">
    <header class="xp-top">
      <div class="xp-segs">${def.caps.map(() => '<i><b></b></i>').join('')}</div>
      <div class="xp-meta tu-barra"><span class="tu-av" aria-hidden="true"><img src="brand/robot/hola.webp" alt=""></span>
        <span class="tu-quien"><b>Tu tutor</b><span class="xp-cap"></span></span>
        <button type="button" class="tu-btn tu-voz" aria-pressed="true" aria-label="Voz del tutor" title="Voz del tutor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>
        <button type="button" class="tu-btn tu-otra" aria-label="Empezar de nuevo esta parte" title="Empezar de nuevo esta parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button></div>
    </header>
    <div class="tu-cuerpo">
      <section class="tu-fig" aria-label="Figura de la clase"><div class="tu-tres"></div><div class="tu-maq"></div><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota" role="status"></p></section>
      <section class="tu-chat" aria-label="Conversación con el tutor"><div class="tu-ajustes"><button type="button" class="tu-btn tu-nivel" hidden></button><button type="button" class="tu-btn tu-clasica">Ver la explicación clásica</button></div><div class="tu-msgs" role="log" aria-live="polite"></div></section>
    </div>
    <footer class="xp-foot"><button type="button" class="btn xp-next" hidden></button></footer>
  </div>`;
  const $x = q => host.querySelector(q);
  const root = $x('.tutor'), stage = $x('.xp-stage'), read = $x('.xp-read'), nota = $x('.xp-nota'), chat = $x('.tu-chat'), msgs = $x('.tu-msgs'), next = $x('.xp-next');
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('keydown', e => { if (e.target.closest?.('.tres')) e.stopPropagation(); });
  if (typeof TRES !== 'undefined' && TRES.puede()) TRES.cargar().catch(() => {});   // three.js empieza a bajar ya: ningún paso lo espera
  if (typeof ATM !== 'undefined') ATM.pon(root, lesson.id);

  // El robot acompaña con el gesto: piensa mientras pregunta, duda con un error y celebra un acierto.
  const gesto = pose => { const im = $x('.tu-av img'); if (im && !im.src.endsWith(`${pose}.webp`)) im.src = `brand/robot/${pose}.webp`; };
  const diario = () => ((st.tutorErr ||= {})[lesson.id] ||= []);
  const ideas = () => def.pasos.filter((p, k) => hechos[k] && p.tipo === 'muestra').map(p => p.idea);
  function chrome() {
    const p = def.pasos[i];
    host.querySelectorAll('.xp-segs i').forEach((seg, c) => {
      const mine = def.pasos.map((q, k) => (q.cap === c ? k : -1)).filter(k => k >= 0);
      seg.firstChild.style.width = mine.filter(k => hechos[k]).length / mine.length * 100 + '%';
      seg.classList.toggle('now', c === p.cap);
    });
    $x('.xp-cap').textContent = def.caps[p.cap];
    const niv = TUTOR_NIVELES.find(([v]) => v === st.tutorNivel), b = $x('.tu-nivel');
    b.hidden = !niv; if (niv) b.textContent = `Nivel: ${niv[1]} · cambiar`;
  }

  // --- conversación ---
  let leyendoArriba = false;
  chat.addEventListener('scroll', () => { leyendoArriba = chat.scrollHeight - chat.scrollTop - chat.clientHeight > 120; }, { passive: true });
  const baja = (forzar = false) => { if (leyendoArriba && !forzar) return; chat.scrollTo({ top: chat.scrollHeight, behavior: xpStill() ? 'auto' : 'smooth' }); };
  function burbuja(quien, html, cls = '') {
    const d = document.createElement('div');
    d.className = `tu-b tu-${quien}${cls ? ' ' + cls : ''}`;
    d.innerHTML = html;
    msgs.appendChild(d); baja(quien !== 't');
    return d;
  }
  const chk = r => { if (r !== run || muerto) throw ALTO; };
  // Espera que se puede adelantar con un toque en la conversación.
  const espera = (ms, r) => new Promise(res => {
    if (ms <= 0) return res();
    const fin = () => { clearTimeout(id); soltar = null; res(); }, id = setTimeout(fin, ms);
    timers.push(id); soltar = fin;
  }).then(() => chk(r));
  chat.addEventListener('click', e => { if (!e.target.closest('button, input, a')) { root.classList.add('tu-prisa'); soltar?.(); } });
  // Voz: encendida salvo que el estudiante la apague (S.tutorVoz = false). Se apaga y se prende en la barra.
  const conVoz = () => st.tutorVoz !== false && TUVOZ.hay() && !TUVOZ.falla;   // la voz no es movimiento: solo la apaga el botón
  const pintaVoz = () => { const b = $x('.tu-voz'); b.hidden = !TUVOZ.hay(); b.setAttribute('aria-pressed', String(st.tutorVoz !== false)); b.classList.toggle('apagada', st.tutorVoz === false); };
  // Las letras de una burbuja, una a una (cada fórmula entra entera).
  function letras(el) {
    const out = [];
    (function anda(n) {
      for (const c of [...n.childNodes]) {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of c.textContent) { const sp = document.createElement('span'); sp.className = 'tu-l'; sp.textContent = ch; frag.appendChild(sp); out.push(sp); }
          c.replaceWith(frag);
        } else if (c.nodeType === 1) {
          if (c.classList.contains('katex') || c.classList.contains('katex-display')) { c.classList.add('tu-l'); out.push(c); } else anda(c);
        }
      }
    })(el);
    return out;
  }
  // Narra: las letras aparecen como si se fueran diciendo. Con voz, siguen a la voz; sin voz, a TU_LETRA ms por letra.
  // Un toque en la conversación la adelanta (y calla la voz).
  function narra(b, txt, r) {
    const ls = letras(b), N = ls.length;
    if (xpStill() || !N) {   // sin animación: el texto entero de una vez (y la voz, si está)
      ls.forEach(l => l.classList.add('on'));
      if (!N || !conVoz()) return Promise.resolve();
      return new Promise(res => { soltar = () => { TUVOZ.para(); soltar = null; res(); }; TUVOZ.di(txt).then(() => { soltar = null; res(); }); }).then(() => chk(r));
    }
    let vistas = 0, meta = 0, acabo = false, rafId = 0, voz = null;
    const muestra = n => { n = Math.min(N, n | 0); for (; vistas < n; vistas++) ls[vistas].classList.add('on'); if (vistas % 12 === 0) baja(); };
    return new Promise(res => {
      const t0 = performance.now();
      const fin = () => { cancelAnimationFrame(rafId); soltar = null; muestra(N); baja(); res(); };
      soltar = () => { acabo = true; TUVOZ.para(); fin(); };
      if (conVoz()) voz = TUVOZ.di(txt, f => { meta = f; }).then(ok => { acabo = true; if (!ok) voz = null; });
      const paso = t => {
        if (r !== run || muerto) { cancelAnimationFrame(rafId); return res(); }
        const porTiempo = (t - t0) / TU_LETRA;
        if (voz) muestra(acabo ? vistas + 3 : Math.max(vistas, Math.min(meta * N + 2, porTiempo * 0.55, N - 1)));
        else muestra(porTiempo);
        if (vistas >= N && (!voz || acabo)) return fin();
        rafId = requestAnimationFrame(paso);
      };
      rafId = requestAnimationFrame(paso);
    }).then(() => chk(r));
  }
  // El tutor escribe: primero los tres puntos, después el texto narrado letra a letra.
  async function di(txt, r, cls = '', lee = true) {   // lee: deja tiempo de lectura (sin él, cuando después viene «Sigue»)
    chk(r); txt = String(txt ?? '');
    const still = xpStill(), b = burbuja('t', '<span class="tu-dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>', cls);
    root.classList.remove('tu-prisa');
    await espera(still ? 0 : Math.min(700, 280 + txt.length * 3), r);
    b.innerHTML = tex(txt); b.classList.add('tu-narra'); b.setAttribute('aria-hidden', 'true'); baja();
    try { await narra(b, txt, r); } finally { b.innerHTML = tex(txt); b.removeAttribute('aria-hidden'); }   // sin letras sueltas: el lector la lee entera
    if (!still && lee && !conVoz()) await espera(tutorLectura(txt) * 0.6, r);   // con voz, el tiempo de leer ya pasó al oírla
    b.classList.add('tu-ya'); baja();
    return b;
  }
  const yo = txt => burbuja('yo', tex(txt));
  // «Sigue»: el estudiante decide cuándo pasar a lo siguiente (cada momento de una explicación y después de cada idea).
  let pendiente = null;
  const sigue = (r, t = 'Sigue') => new Promise((res, rej) => {
    chk(r);
    const caja = burbuja('ops', `<button type="button" class="tu-op tu-sigue">${t}</button>`, 'tu-ayuda tu-avanza');
    const b = caja.firstChild;
    pendiente = () => { caja.remove(); pendiente = null; rej(ALTO); };
    b.onclick = () => { xpTick(); caja.remove(); pendiente = null; if (r !== run || muerto) return rej(ALTO); res(); };
    foco(caja);
  });
  // El foco sigue a lo que hay que responder (teclado y lector de pantalla); en pantallas táctiles no se abre el teclado solo.
  const foco = caja => { const fino = typeof matchMedia === 'function' && matchMedia('(hover: hover)').matches; (fino && caja.querySelector('input') || caja.querySelector('.tu-op:not(:disabled)'))?.focus({ preventScroll: true }); };
  // Pregunta con opciones: la equivocada recibe su pista y se vuelve a intentar; nunca se muestra la respuesta.
  async function elige(a, r) {
    await di(a.elige, r, a.final ? 'tu-final' : '');
    const caja = burbuja('ops', a.opciones.map((o, k) => `<button type="button" class="tu-op" data-k="${k}">${tex(o.t)}</button>`).join(''));
    caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Elige una respuesta'); foco(caja);
    let fallos = 0;
    ahora = { pregunta: a }; gesto('think');
    for (;;) {
      const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op:not(:disabled)'); if (b) res(+b.dataset.k); }; });
      chk(r); xpTick();
      caja.onclick = null;
      const resp = tutorResponde(a, k);
      yo(a.opciones[k].t);
      if (resp.ok) {
        XS.idea(); caja.remove(); ahora = null; gesto(fallos ? 'bien' : 'cheer');
        racha = fallos ? 0 : racha + 1;
        const c = a.repaso || a.clave, d = diario(), ya = d.indexOf(c);
        if (c && fallos && ya < 0) d.push(c);                 // lo que costó vuelve después como calentamiento
        if (a.repaso && !fallos && ya >= 0) d.splice(ya, 1);  // y sale del diario cuando ya sale a la primera
        if (c) guarda();
        await di(`${tutorAnimo(!fallos, animos++, st.tutorNombre, racha)}${a.bien ? ' ' + a.bien : ''}`, r);
        return;
      }
      fallos++; XS.nope(); gesto('duda');
      const b = caja.querySelector(`[data-k="${k}"]`); b.disabled = true; b.classList.add('no');
      caja.classList.add('tu-espera');
      await di(resp.pista, r, 'tu-pista');
      caja.classList.remove('tu-espera'); msgs.appendChild(caja); baja(); foco(caja);   // las opciones quedan de últimas, para intentar otra vez
    }
  }
  // Escenario 3D (spec 2026-12-09-clase-3d-narrada): un solo escenario por clase; en una explicación con dibujo, el dibujo de
  // siempre corre oculto y la lámina 3D lo sigue. En los demás pasos el escenario se pausa y la figura 2D ocupa su lugar.
  let T3 = null, lam = null;
  const tresHost = $x('.tu-tres');
  async function con3d(r) {
    if (!TRES.puede() || !TRES.laminaEn(lesson.id)) return false;   // por ahora el dibujo de la explicación va en 2D
    if (!T3) {
      if (typeof THREE === 'undefined') return false;   // aún baja: este paso va en 2D (nunca se espera)
      try { T3 = TRES.monta(tresHost, { fijo: true, titulo: 'Dibujo de la explicación en 3D: arrastra para girarlo, toca una pieza' }); }
      catch (e) { TRES.apagado = true; return false; }
    }
    T3.pausa(false); root.classList.add('tu-3d');
    return true;
  }
  function sin3d() { lam?.destruye(); lam = null; root.classList.remove('tu-3d'); T3?.pausa(true); }
  // La maqueta del mundo (TRES.escenas): un acto antes de algunos pasos. El tutor invita a manipularla («gira», «toca»,
  // «arrastra») y, si hay meta, espera a que se cumpla; si no, a que el estudiante diga que ya la vio.
  let M3 = null, maq = null;
  const maqHost = $x('.tu-maq');
  async function acto3d(k, r) {
    if (!TRES.escena(lesson.id) || !TRES.escena(lesson.id).actos?.[lesson.id]?.[k] || !TRES.puede()) return;
    if (!M3) {
      if (!(await TRES.listo(1500))) return;   // la maqueta sí vale una espera corta, pero nunca larga
      chk(r);
      try { M3 = TRES.monta(maqHost, { titulo: TRES.escena(lesson.id).titulo || 'Maqueta en 3D' }); maq = TRES.maqueta(M3, lesson.id); }
      catch (e) { M3?.destruye(); M3 = null; maq = null; return; }
      M3.alDecir = t => { if (conVoz()) TUVOZ.di(t); };
    }
    sin3d();
    M3.pausa(false); root.classList.add('tu-maqueta');
    let a;
    try { a = maq.ve(k); } catch (e) { maq.suelta(); root.classList.remove('tu-maqueta'); M3.pausa(true); console.warn('maqueta', lesson.id, k, e); return; }
    gesto('hola');
    try {
      await di(a.invita, r, 'tu-invita');
      if (a.meta && maq.cumple(k)) { XS.idea(); gesto('cheer'); await di(a.meta.bien || 'Eso es.', r); }   // lo logró mientras el tutor hablaba
      else if (a.meta) {
        ahora = { maqueta: k, resuelve: () => a.meta.resuelve?.(maq.ctx) };
        await new Promise((res, rej) => {
          const id = setInterval(() => { if (r !== run || muerto) { clearInterval(id); rej(ALTO); } else if (maq.cumple(k)) { clearInterval(id); res(); } }, 200);
          timers.push(id);
          // Quien no lo logra no se queda atascado: puede seguir igual.
          const caja = burbuja('ops', '<button type="button" class="tu-op">Prefiero seguir</button>', 'tu-ayuda tu-salta');
          caja.hidden = true; const t = setTimeout(() => { caja.hidden = false; baja(); }, 25000); timers.push(t);
          caja.onclick = () => { clearInterval(id); clearTimeout(t); res(); };
          pendiente = () => { clearInterval(id); caja.remove(); pendiente = null; rej(ALTO); };
          fin3 = () => caja.remove();
        });
        fin3?.(); fin3 = null; pendiente = null; ahora = null; chk(r);
        if (maq.cumple(k)) { XS.idea(); gesto('cheer'); await di(a.meta.bien || 'Eso es.', r); }
      } else {
        ahora = { maqueta: k };
        await sigue(r, 'Ya lo vi');
        ahora = null;
      }
    } finally { maq?.suelta(); root.classList.remove('tu-maqueta'); M3?.pausa(true); }
  }
  let fin3 = null;

  // Un paso de Explora dentro de la conversación: la escena arriba, el tutor lo plantea y espera a que se cumpla.
  async function paso(k, r) {
    chk(r);
    const p = def.pasos[k], t = XP[p.tipo], sola = p.tipo === 'muestra';
    clean?.(); clean = null;
    i = mem.i = k; chrome();
    if (typeof ATM !== 'undefined') ATM.mueve(root, k);
    let s = estados[k] ?? t.ini(p), fallos = 0, dicho = null, hecho;
    const fin = new Promise(res => { hecho = res; });
    const leer = () => {
      read.innerHTML = tex(t.lee(s, p));
      const d = t.dice?.(s, p) || '';
      nota.classList.remove('aviso');
      if (!sola) nota.innerHTML = tex(d);   // en una explicación, cada momento lo dice el tutor (decir) y espera «Sigue»
    };
    const api = {
      memo, ideas,
      // La explicación le pide al tutor que diga cada frase; el momento siguiente no empieza hasta que el estudiante toca «Sigue».
      decir(txt, listo) {
        if (!sola || r !== run || k !== i || hechos[k]) return false;
        if (txt === p.texto) { timers.push(setTimeout(() => listo(true), 0)); return true; }   // la frase de entrada ya la dijo el tutor
        if (txt === dicho) return false;
        dicho = txt;
        (async () => { await di(txt, r, 'tu-mom', false); await sigue(r); listo(true); })().catch(x => { if (x !== ALTO) throw x; });
        return true;
      },
      nota: m => { if (r !== run || k !== i) return; if (!m) return leer(); fallos++; nota.classList.add('aviso'); nota.textContent = m; },
      set(ns, vivo) { if (r !== run || k !== i || (sola && hechos[k])) return; s = estados[k] = ns; leer(); if (!vivo && !hechos[k] && t.ok(s, p)) { hechos[k] = true; chrome(); hecho(); } },
    };
    const monta = () => {
      stage.onclick = null; stage.className = `xp-stage t-${p.tipo}`; nota.textContent = ''; read.innerHTML = '';
      root.classList.toggle('tu-mira', sola);
      clean = XPD[p.tipo](stage, p, s, api) || null;
      if (!sola) leer();
      XS.whoosh(1);
      if (en3d) {   // la lámina sigue al dibujo que corre oculto
        const svg = stage.querySelector('svg.xp-svg');
        if (svg) { try { lam = TRES.lamina(T3, svg); } catch (e) { sin3d(); } } else sin3d();
      }
    };
    await acto3d(k, r);
    sin3d();
    const en3d = sola && p.escena === 'dibujo' && await con3d(r);
    chk(r);
    if (sola) { await di(p.texto, r); monta(); }   // primero la frase, después corre la figura
    else { monta(); const b = await di(p.texto, r, p.tipo === 'cierre' ? '' : 'tu-turno'); if (p.tipo !== 'cierre') b.insertAdjacentHTML('afterbegin', '<small>Tu turno, arriba en la figura</small>'); }
    if (p.tipo === 'cierre') { hechos[k] = true; chrome(); return; }
    let ayuda = null;
    if (!hechos[k] && !sola) {
      const lista = tutorPistas(guion, def, k); let n = 0;
      if (lista.length) {
        ayuda = burbuja('ops', '<button type="button" class="tu-op tu-pide">Dame una pista</button>', 'tu-ayuda');
        ayuda.onclick = async e => {
          if (!e.target.closest('.tu-pide') || ayuda.classList.contains('tu-espera')) return;
          fallos++; ayuda.classList.add('tu-espera'); gesto('think');
          try { await di(tutorPista(lista, n++), r, 'tu-pista'); } catch (x) { if (x !== ALTO) throw x; return; }
          if (!ayuda.isConnected) return;
          if (n > lista.length) return ayuda.remove();
          ayuda.querySelector('.tu-pide').textContent = n < lista.length ? 'Otra pista, un poco más' : 'Sigo sin verlo';
          ayuda.classList.remove('tu-espera'); msgs.appendChild(ayuda); baja();
        };
      }
    }
    if (!hechos[k]) { ahora = { paso: k, sola, resuelve: () => api.set(t.sol(p)), falla: () => api.nota('…'), pista: () => ayuda?.querySelector('.tu-pide')?.click() }; gesto(sola ? 'hola' : 'think'); await fin; }
    ahora = null; ayuda?.remove(); pendiente?.(); chk(r);
    if (!sola) {
      XS.idea(); xpChispas(stage); gesto(fallos ? 'bien' : 'cheer');
      racha = fallos ? 0 : racha + 1;
      if (p.tipo !== 'apuesta') await di(tutorAnimo(!fallos, animos++, st.tutorNombre, racha), r);
    } else await espera(xpStill() ? 0 : 500, r);
    if (p.idea && p.tipo !== 'apuesta') {
      burbuja('t', `<span>Idea</span><p>${tex(p.idea)}</p>`, 'tu-idea');
      if (sola) await espera(xpStill() ? 0 : tutorLectura(p.idea), r);
      else await sigue(r);   // tras construir algo, la idea queda a la vista hasta que el estudiante quiera seguir
    }
  }
  // «¿Cómo vamos?»: una pausa para respirar. Quien no lo tiene claro ve otra vez la explicación.
  async function vamos(a, r) {
    await di('¿Cómo vamos hasta aquí?', r);
    const caja = burbuja('ops', '<button type="button" class="tu-op" data-k="1">Voy bien, sigamos</button><button type="button" class="tu-op" data-k="0">Muéstramelo otra vez</button>');
    foco(caja);
    const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(+b.dataset.k); }; });
    chk(r); caja.remove();
    yo(k ? 'Voy bien, sigamos' : 'Muéstramelo otra vez');
    if (k) return;
    if (a.otra) await di(`Te lo digo de otra manera. ${a.otra}`, r);   // otro ángulo, no la misma frase
    await di(a.otra ? 'Ahora míralo de nuevo en la figura, sin afán.' : 'Claro. Míralo de nuevo, sin afán.', r);
    estados[a.vamos] = undefined; hechos[a.vamos] = false;
    await paso(a.vamos, r);
  }
  // Nombre (opcional) y nivel: se preguntan una vez y quedan en el dispositivo.
  async function presenta(r) {
    await di('Hola. Voy a acompañarte en esta clase. ¿Cómo te llamo?', r);
    const f = burbuja('ops', `<form class="tu-nombre"><input type="text" maxlength="18" autocomplete="given-name" aria-label="Tu nombre" placeholder="Tu nombre"><button type="submit" class="tu-op">Listo</button><button type="button" class="tu-op" data-sin>Prefiero no decirlo</button></form>`);
    foco(f);
    const nombre = await new Promise(res => {
      f.querySelector('form').onsubmit = e => { e.preventDefault(); res(f.querySelector('input').value.trim().replace(/[<>&"']/g, '').slice(0, 18)); };
      f.querySelector('[data-sin]').onclick = () => res('');
    });
    chk(r); f.remove();
    st.tutorNombre = nombre;
    if (nombre) yo(nombre);
    await di(`${nombre ? `Mucho gusto, ${nombre}. ` : 'Listo, sin nombre. '}¿Cómo llegas a este tema?`, r);
    const caja = burbuja('ops', TUTOR_NIVELES.map(([v, l]) => `<button type="button" class="tu-op" data-v="${v}">${l}</button>`).join(''));
    foco(caja);
    const nivel = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(b.dataset.v); }; });
    chk(r); caja.remove();
    st.tutorNivel = nivel; guarda(); chrome();
    yo(TUTOR_NIVELES.find(([v]) => v === nivel)[1]);
    await di(nivel === 'cero' ? 'Perfecto, vamos desde el principio y sin afán.' : nivel === 'repaso' ? 'Bien. Entonces me salto el calentamiento y voy a lo que importa.' : 'Bien. Lo vamos armando y tú me dices si algo no cuadra.', r);
  }
  const fin = () => {
    next.textContent = hi !== def.pasos.length - 1 ? 'A practicar' : opts.clip?.fin ? 'Terminar' : 'A practicar';
    next.hidden = false;
    if (!xpStill()) next.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  async function clase(r, preguntaNivel) {
    try {
      msgs.innerHTML = ''; next.hidden = true; chrome();
      if (!stage.firstChild) { stage.className = 'xp-stage'; stage.innerHTML = `<div class="tu-portada"><img src="brand/robot/think.webp" alt=""><b>${esc(lesson.title || '')}</b><span>Aquí arriba va la figura. Abajo conversamos.</span></div>`; }
      if (preguntaNivel || !st.tutorNivel) await presenta(r);
      if (lo === 0) await di(guion.saludo, r);
      const repaso = tutorRepaso(guion, diario(), lo);
      if (repaso.length) {
        await di(repaso.length > 1 ? 'Antes de seguir, dos rápidas de lo que ya vimos. Es solo para calentar.' : 'Antes de seguir, una rápida de lo que ya vimos. Es solo para calentar.', r);
        for (const a of repaso) await elige(a, r);
      }
      const actos = tutorActos(def, guion, st.tutorNivel, lo, hi);
      let saltado = false;
      for (const a of actos) {
        chk(r);
        if (a.tipo === 'salta') { hechos[a.k] = true; if (!saltado) { saltado = true; await di('Esto ya lo conoces, así que lo paso de largo.', r); } continue; }
        saltado = false;
        if (a.tipo === 'paso') await paso(a.k, r);
        else if (a.tipo === 'elige') await elige(a, r);
        else if (a.tipo === 'vamos') await vamos(a, r);
        else await di(a.di, r);
      }
      chk(r);
      if (hi === def.pasos.length - 1 && guion.nota) burbuja('t', tex(guion.nota), 'tu-honesto');
      chrome(); fin();
      if (!lam) T3?.pausa(true);
    } catch (e) { if (e !== ALTO) throw e; }
  }
  const para = () => { run++; pendiente?.(); timers.forEach(clearTimeout); timers = []; soltar = null; clean?.(); clean = null; TUVOZ.para(); sin3d(); };
  function reinicia(preguntaNivel) {
    para();
    for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; }
    racha = 0;
    stage.innerHTML = ''; read.innerHTML = ''; nota.textContent = '';
    clase(run, preguntaNivel);
  }
  $x('.tu-otra').onclick = () => { XS.pop(); reinicia(false); };
  $x('.tu-voz').onclick = () => { XS.pop(); st.tutorVoz = st.tutorVoz === false; if (st.tutorVoz === false) TUVOZ.para(); pintaVoz(); guarda(); };
  pintaVoz();
  $x('.tu-nivel').onclick = () => { XS.pop(); reinicia(true); };
  next.onclick = () => opts.onEnd?.();
  // Volver a la explicación de siempre: Explora toma el mismo lugar, con la misma memoria de lo ya hecho.
  $x('.tu-clasica').onclick = () => {
    para(); suelta(); st.tutor = false; guarda();
    T3?.destruye(); T3 = null; maq?.destruye(); M3?.destruye(); M3 = null; maq = null;
    host.innerHTML = '';
    otro = exploraPlayer(host, lesson, course, opts);
    otro?.play();
    if (typeof toast === 'function') toast('Puedes volver a la clase con tutor en Ajustes.');
  };

  return {
    play() {
      if (otro) return otro.play();
      const listo = st.tutorNivel && def.pasos.slice(lo, hi + 1).every((_, k) => hechos[lo + k]);
      if (!listo) { for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; } return clase(run, false); }
      // Esta parte ya se hizo (se volvió desde un ejercicio): queda su última figura y se puede seguir o repasar.
      i = hi; chrome();
      const p = def.pasos[hi];
      stage.className = `xp-stage t-${p.tipo}`;
      clean = XPD[p.tipo](stage, p, estados[hi] ?? XP[p.tipo].sol(p), { memo, ideas, decir: () => false, nota() {}, set() {} }) || null;
      burbuja('t', xpPalabras('Esta parte ya la hicimos. Puedes seguir o repasarla desde el comienzo con la flecha de arriba.'), 'tu-ya');
      fin();
    },
    peek: () => ({ i, ahora, fin: !next.hidden, hechos: hechos.slice(lo, hi + 1) }),
    destroy() { muerto = true; para(); T3?.destruye(); T3 = null; maq?.destruye(); M3?.destruye(); M3 = null; suelta(); otro?.destroy(); host.innerHTML = ''; },
  };
}
;
//#archivo js/tutor-icf-ma-lineal-1.js
// Clase con tutor de icf-ma-lineal-1 (la pendiente). Guion socrático sobre los pasos de la explicación de Explora:
// antes de cada explicación va una predicción; las ayudas `solo: 'cero'` son para quien empieza; quien repasa se salta el plano.
TUTOR['icf-ma-lineal-1'] = {
  saludo: 'Hoy vamos a entender qué dice la **inclinación** de una recta. Yo pregunto, tú pruebas en la figura y al final le ponemos nombre.',
  salta: { repaso: [0, 1, 2] },
  pasos: {
    0: { antes: [
      { solo: 'cero', di: 'Una idea antes de empezar: una gráfica es solo una forma de guardar **parejas de datos**, como «minuto 2, 10 litros».' },
      { elige: 'Un tanque tiene 10 litros a los 2 minutos. Para guardar ese dato en una gráfica, ¿cuántos números necesita el punto?', opciones: [
        { t: 'Uno: los 10 litros', pista: 'Con solo los litros no sabrías en qué momento los había. ¿Qué otro dato trae la frase?' },
        { t: 'Dos: el minuto y los litros', ok: true },
        { t: 'Tres: minuto, litros y tanque', pista: 'El tanque es de qué hablamos, no una medida. Cuenta solo las cantidades que cambian.' },
      ], bien: 'Mira cómo los junta el plano.' },
    ] },
    3: {
      antes: [
        { elige: 'Un tanque pasa de 6 a 10 litros entre el minuto 1 y el 3. Antes de mostrártelo: ¿cuánto crees que sube **por cada minuto**?', opciones: [
          { t: '4 litros', pista: 'Eso es lo que subió en todo el tramo. ¿En cuántos minutos se repartió esa subida?' },
          { t: '10 litros', pista: 'Ese es el nivel al final, no lo que cambió. Fíjate en la diferencia entre el antes y el después.' },
          { t: '2 litros', ok: true },
          { t: '3 litros', pista: 'Ese número viene del reloj, no del agua. Separa lo que avanza el tiempo de lo que sube el nivel.' },
        ], bien: 'Ahora míralo en la gráfica, a ver si coincide.' },
      ],
      despues: [{ vamos: 3, otra: 'Piensa en una escalera: la pendiente es cuánto sube cada escalón. Si todos los escalones son iguales, da lo mismo en cuál la midas.' }],
    },
    4: { pistas: ['Mira cuánto creció la planta entre los dos puntos y cuántas semanas pasaron.', 'Reparte ese crecimiento en partes iguales, una por semana: eso sube cada escalón.'], antes: [{ solo: 'cero', di: 'Una pista para lo que viene: primero mira cuánto creció **en total** y entre cuántas semanas se reparte.' }] },
    5: { antes: [
      { elige: 'La batería de un celular se va gastando. Si dibujas su carga contra las horas, ¿cómo va la recta hacia la derecha?', opciones: [
        { t: 'Sube', pista: 'Subir sería tener más carga cada hora. ¿Eso le pasa a una batería mientras la usas?' },
        { t: 'Baja', ok: true },
        { t: 'Queda horizontal', pista: 'Horizontal quiere decir que nada cambia con las horas. ¿La carga se queda quieta?' },
      ], bien: 'Y eso se nota en el **signo** de la pendiente. Mira.' },
    ] },
    6: { antes: [{ solo: 'cero', di: 'Pista: si pierde 2 en cada paso, en varios pasos pierde varias veces 2. Cuenta los pasos hasta el 8.' }] },
    7: { antes: [
      { elige: 'Un carro recorre 180 kilómetros en 3 horas. Si divides 180 entre 3, ¿qué significa el 60 que sale?', opciones: [
        { t: '60 kilómetros en total', pista: 'El total ya lo tenías: eran 180. Al dividir entre las horas, ¿qué le toca a cada una?' },
        { t: '60 horas de viaje', pista: 'Las horas eran 3 y no cambiaron. Piensa cuál fue la cantidad que repartiste.' },
        { t: '60 kilómetros por cada hora', ok: true },
      ], bien: 'Dos unidades juntas: lo que cambia y por cada cuánto.' },
    ] },
    9: {
      antes: [
        { elige: 'Dos rectas se ven igual de inclinadas y sus ejes horizontales van de 0 a 8. En una, el eje vertical llega a 24; en la otra, a 240. ¿Tienen la misma pendiente?', opciones: [
          { t: 'Sí, porque se ven iguales', pista: 'Verse igual depende de cómo se dibujó el eje. ¿Cuánto sube de verdad cada una según sus números?' },
          { t: 'No: la del eje hasta 240 sube mucho más', ok: true },
          { t: 'No se puede saber', pista: 'Sí se puede: los ejes traen números. Con ellos se mide cuánto sube cada recta.' },
        ], bien: 'Lo empinado engaña. Compruébalo.' },
      ],
      despues: [{ vamos: 9, otra: 'Es como un mapa: dos ciudades pueden verse a un dedo de distancia en dos mapas distintos. Los kilómetros los dice la escala, no el dedo.' }],
    },
    11: { antes: [
      { elige: 'Un tanque tiene 50 litros y pierde 5 por minuto. Antes de ver las tablas: ¿qué debe decir la tabla en el minuto 2?', opciones: [
        { t: '55 litros', pista: 'Eso sería ganar agua. La frase dice que pierde: ¿hacia dónde van los números?' },
        { t: '45 litros', pista: 'Eso es después de un solo minuto. ¿Cuántos minutos han pasado en el minuto 2?' },
        { t: '40 litros', ok: true },
      ], bien: 'Con eso en mente, mira cómo se descartan las tablas una por una.' },
    ] },
    13: { antes: [{ solo: 'cero', di: 'Ve por partes: con los dos datos saca cuánto baja **por hora**. Después úsalo para devolverte y para avanzar.' }] },
  },
  final: { elige: 'Para cerrar, júntalo todo: una recta pasa por (1, 30) y por (3, 20). ¿Qué te dice su pendiente?', opciones: [
    { t: 'Sube 5 por cada 1', pista: 'Mira los valores de izquierda a derecha: pasan de 30 a 20. ¿Eso es crecer?' },
    { t: 'Baja 10 por cada 1', pista: 'Diez es todo lo que cambió. ¿Entre cuántos pasos se reparte ese cambio?' },
    { t: 'Baja 5 por cada 1', ok: true },
    { t: 'Baja 2 por cada 1', pista: 'Dos es lo que avanzó hacia la derecha, no lo que cambió la altura. El cambio de altura va arriba en la división.' },
  ], bien: 'Signo, reparto y unidades: ya lees una pendiente completa.' },
  nota: 'Los datos de esta clase son inventados para practicar. Cada gráfica está a escala con los números de sus ejes.',
};
;
//#archivo js/tutor-icf-cn-electrico-1.js
// Clase con tutor de icf-cn-electrico-1 (circuitos, ley de Ohm, serie y paralelo, potencia). Antes de cada explicación va una
// predicción sacada de la vida diaria (mangueras, luces de Navidad, el recibo de la luz); quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-1'] = {
    saludo: 'Hoy vas a entender por qué prende un bombillo y por qué en casa «se va la luz» cuando conectas todo a la vez. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una bomba empuja agua por una tubería cerrada. Si aprietas la manguera en un punto, ¿qué pasa con el agua que pasa cada segundo?', [
        no('Pasa más', 'Piensa en un pasillo que se angosta: ¿cabe más gente o menos por segundo?'),
        si('Pasa menos'),
        no('Pasa igual', 'Si nada cambiara, pisar una manguera no haría nada. ¿Qué notas cuando la pisas?'),
      ], 'Ese estorbo tiene nombre en electricidad. Mira.'),
      3: q('Tienes una pila, un bombillo y un solo cable que va de la pila al bombillo. ¿Prende?', [
        no('Sí, la pila ya le manda energía', 'Lo que entra al bombillo tiene que poder salir y seguir. ¿Por dónde volvería a la pila?'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad. Mira si las cargas tienen por dónde dar la vuelta completa.'),
        si('No, falta el camino de regreso'),
      ], 'Sin vuelta completa no pasa nada. Mira.'),
      5: q('Un cable es cobre por dentro y plástico por fuera. ¿Para qué crees que sirve el plástico?', [
        no('Para que la corriente pase más rápido', 'Si el plástico ayudara a pasar la carga, el cable entero sería de plástico. ¿Por qué va solo por fuera?'),
        si('Para que la carga no pase a quien lo toca'),
        no('Solo para que se vea bien', 'Un cable pelado funciona igual, pero nadie quiere tocarlo. ¿Qué cambia al quitarle el forro?'),
      ], 'Hay materiales que dejan pasar la carga y otros que no.'),
      7: q('Una pila empuja carga por una resistencia. Si la cambias por una del doble, con la misma pila, ¿qué pasa con la corriente?', [
        no('Se duplica', 'Más resistencia es más estorbo. ¿Con más estorbo pasa más o pasa menos?'),
        no('Queda igual', 'La pila empuja igual, sí, pero el camino cambió. Recuerda la manguera apretada.'),
        si('Baja a la mitad'),
      ], 'Eso mismo lo dice una ley con nombre propio.'),
      8: { antes: [{ solo: 'cero', di: 'Un truco: mira cuál dato falta. Si falta la corriente o la resistencia, se **divide**; si falta el voltaje, se **multiplica**.' }] },
      9: {
        antes: [{ elige: 'Una pila de 9 voltios empuja carga por una resistencia de 3 ohmios. ¿Cuántos amperios crees que pasan?', opciones: [
          no('27 amperios', 'Multiplicar haría que más estorbo diera más corriente. ¿El estorbo ayuda o frena?'),
          no('12 amperios', 'Sumar mezcla voltios con ohmios, que miden cosas distintas. Aquí el empuje se reparte entre el estorbo.'),
          si('3 amperios'),
          no('6 amperios', 'Restar tampoco sirve. Prueba cuántas veces cabe el estorbo en el empuje.'),
        ], bien: 'Míralo en el circuito.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un tobogán de agua: el voltaje es qué tan alto está, la resistencia qué tan angosto es el tubo y la corriente cuánta agua baja cada segundo.' }],
      },
      11: { pistas: ['Fíjate en la cuenta que se escribe sola mientras mueves la resistencia.', 'Con 6 voltios, ¿entre qué número hay que repartir para que salga lo que te piden?'] },
      13: q('Dos alambres del mismo metal y el mismo grosor. Uno mide el doble de largo. ¿Cuál resiste más?', [
        no('El corto', 'Piensa en un pasillo lleno de gente: ¿chocas más veces si tiene pocos pasos o si tiene muchos?'),
        si('El largo'),
        no('Resisten igual', 'Mismo metal no basta. Los electrones chocan a lo largo de todo el camino: ¿da igual cuánto camino hay?'),
      ]),
      15: q('Dos bombillos van uno tras otro en un solo camino. La corriente del primero, comparada con la del segundo, es…', [
        no('Mayor: el primero la recibe antes', 'La carga no se queda en el bombillo: sigue. ¿A dónde más podría irse si hay un solo camino?'),
        si('Igual'),
        no('Menor: al segundo le llega lo acumulado', 'Nada se acumula en el cable. Piensa en una fila de carros en una vía de un solo carril.'),
      ], 'Ahora mira qué cambia si cada bombillo tiene su propio camino.'),
      17: q('Luces de Navidad antiguas: se daña un bombillito y se apaga toda la tira. ¿Cómo crees que estaban conectados?', [
        no('Cada uno con su propio camino', 'Con caminos propios, uno dañado no afectaría a los demás. ¿Qué tuvo que cortarse para apagarlos a todos?'),
        si('Todos en un mismo camino'),
        no('No importa: siempre se apagan todos', 'En tu casa se funde un bombillo y los demás siguen. Entonces la conexión sí importa.'),
      ]),
      19: q('Dos resistencias en serie, de 3 y 7 ohmios. Para la pila, ¿cuánto estorba el camino completo?', [
        no('3 ohmios: manda la menor', 'La carga tiene que cruzar las dos, no escoge. ¿Dos tramos estrechos seguidos estorban como uno solo?'),
        no('7 ohmios: manda la mayor', 'La mayor estorba mucho, pero después todavía falta cruzar la otra.'),
        si('10 ohmios'),
      ], 'Y con ese total sale la corriente. Mira cómo se reparte el voltaje.'),
      20: {
        antes: [{ solo: 'cero', di: 'Ve por partes: suma las resistencias, saca la corriente y al final multiplícala por la resistencia del bombillo 2.' }],
        pistas: ['Los 12 voltios se reparten según cuánto estorba cada bombillo.', 'Para llevarse tres cuartas partes del voltaje, el bombillo 2 tiene que estorbar el triple que el 1.'],
      },
      21: {
        antes: [{ elige: 'Una pila de 20 voltios alimenta dos ramas en paralelo. Cada rama va directo de un polo al otro. ¿Qué voltaje recibe cada rama?', opciones: [
          no('10 voltios: se reparte', 'Repartirse pasa cuando van una tras otra. Aquí cada rama toca los dos polos de la pila por su cuenta.'),
          si('20 voltios cada una'),
          no('40 voltios entre las dos', 'La pila no fabrica más empuje por tener más ramas. Mira a qué está conectada cada una.'),
        ], bien: 'Y cada rama se calcula sola.' }],
        despues: [{ vamos: 21, otra: 'Imagina dos cajas de supermercado abiertas a la vez: cada fila avanza por su cuenta y la tienda atiende la suma de las dos.' }],
      },
      23: q('Dos bombillos en paralelo. Desenroscas uno. ¿Qué le pasa al otro?', [
        no('Se apaga', 'Eso pasaría si compartieran camino. Aquí, ¿el camino del otro quedó abierto o sigue cerrado?'),
        no('Brilla más: recibe lo del otro', 'Cada rama recibe el voltaje de la pila, no lo que le sobra a la vecina. ¿Cambió el voltaje de la pila?'),
        si('Sigue igual'),
      ], 'Así funciona tu casa. Mira por qué.'),
      25: q('Una nevera queda prendida todo el día y una estufa se usa una hora. ¿De qué depende cuál gasta más energía?', [
        no('Solo de cuál es más potente', 'Un aparato potente que casi no se usa gasta poco. ¿Qué otro dato falta?'),
        no('Solo del tiempo encendido', 'Un cargador conectado todo el día gasta poco. ¿Qué tiene el aparato que también cuenta?'),
        si('De la potencia y del tiempo, juntos'),
      ], 'Eso es lo que cobra el recibo.'),
      27: q('Un horno de 1 000 vatios funciona 2 horas. ¿Cuánta energía gasta?', [
        no('500 vatios hora', 'Dividir diría que entre más tiempo, menos gasto. ¿Cuadra eso con el recibo de la luz?'),
        si('2 000 vatios hora'),
        no('1 002 vatios hora', 'Sumar mezcla vatios con horas. Piensa cuánto gasta en una hora y cuántas horas van.'),
      ]),
      30: q('A un bombillo con su pila le agregas otro igual en serie. ¿Cómo brillan ahora?', [
        no('Igual que antes', 'Ahora el camino tiene el doble de estorbo. ¿Pasa la misma corriente?'),
        no('Más, porque son dos', 'Dos bombillos no traen más empuje: la pila es la misma. ¿Qué le pasa a la corriente con más resistencia?'),
        si('Menos cada uno'),
      ], 'Y en paralelo la historia es otra. Mira.'),
      32: q('Enchufas plancha, horno y secador a la vez y «se va la luz» en ese cuarto. ¿Qué crees que pasó?', [
        no('Se acabó la electricidad de la casa', 'El resto de la casa sigue con luz. Algo cortó solo ese circuito: ¿para proteger qué?'),
        no('Un aparato dañó a los otros', 'Al subir el interruptor, todos funcionan otra vez. No se dañaron: ¿qué se sumó al conectarlos juntos?'),
        si('Pasó demasiada corriente y un interruptor cortó'),
      ], 'Ese corte te cuida el cable. Mira cómo.'),
      34: q('La corriente sale de la pila, pasa por el bombillo y regresa. ¿Cuánta corriente vuelve a la pila?', [
        no('Menos: el bombillo gasta una parte', 'El bombillo gasta algo, sí, pero ¿qué? El agua que mueve un molino, ¿sale en menor cantidad?'),
        no('Nada: se consume toda', 'Si no volviera nada, el camino no sería cerrado. ¿Qué necesitaba un circuito para funcionar?'),
        si('La misma'),
      ], 'Es una de las ideas que más engañan. Hay otras dos.'),
      36: q('En un problema de dos bombillos, antes de mirar las opciones, ¿qué es lo primero que conviene identificar?', [
        no('Cuál bombillo es más grande', 'El tamaño no dice por dónde pasa la carga. ¿Qué decide si lo que le pasa a uno afecta al otro?'),
        si('Si están en serie o en paralelo'),
        no('Cuántos voltios tiene la pila', 'El voltaje importa después. Antes hay que saber cuántos caminos tiene la carga.'),
      ], 'Con eso se caen casi todas las opciones falsas.'),
    },
    final: { elige: 'Para cerrar: en casa hay un televisor y una lámpara enchufados. Apagas la lámpara y el televisor sigue igual. ¿Qué te dice eso del circuito?', opciones: [
      no('Que están en serie', 'En serie, apagar uno corta el único camino. ¿Eso fue lo que le pasó al televisor?'),
      no('Que el televisor trae su propia pila', 'Los dos toman de la misma toma. Piensa cuántos caminos cerrados hay hacia ella.'),
      si('Que están en paralelo: cada uno con su camino'),
    ], bien: 'Camino cerrado, ley de Ohm, serie y paralelo: ya lees un circuito.' },
    nota: 'El agua en la tubería es una comparación: ayuda a pensar, pero los electrones no son agua. Los circuitos de las figuras son ideales: cables sin resistencia y pilas que no se gastan.',
  };
})();
;
//#archivo js/tutor-icf-cn-atomo-1.js
// Clase con tutor de icf-cn-atomo-1 (partículas del átomo, modelos, capas, niveles y luz, isótopos e iones, octeto,
// tabla periódica). Los errores son ideas previas reales: «el átomo es una bolita maciza», «el ion es otro elemento».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-1'] = {
    saludo: 'Hoy vas a mirar dentro del átomo: qué lo hace ser carbono o hierro, por qué casi todo es vacío y de dónde sale el color de los fuegos artificiales. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El núcleo del átomo es positivo y alrededor giran unas partículas. ¿Qué carga tienen esas de afuera?', [
        no('Positiva, como el núcleo', 'Las cargas iguales se rechazan. Si fueran positivas, ¿se quedarían cerca del núcleo?'),
        si('Negativa'),
        no('Ninguna: son neutras', 'Algo tiene que mantenerlas amarradas al núcleo. Piensa en un imán: ¿qué se atrae?'),
      ], 'Mira de qué está hecho todo.'),
      3: q('Si un átomo fuera del tamaño de un estadio de fútbol, ¿qué tan grande sería su núcleo?', [
        no('Como medio estadio', 'Casi todo el átomo es vacío. ¿Cabría eso con un núcleo tan gordo?'),
        no('Como la cancha completa', 'Si el núcleo llenara la cancha, no habría espacio para que los electrones anden lejos.'),
        si('Como una canica en el centro'),
      ], 'Mira cuánto hay que partir el milímetro.'),
      4: { pistas: ['Ubica las dos líneas entre las que cae el 100.'] },
      5: q('Un átomo tiene 6 protones. Si le agregas un protón más, ¿qué pasa?', [
        no('Sigue siendo el mismo, solo más pesado', 'Más pesado sí, pero los protones dicen algo más importante. ¿Qué identifican?'),
        si('Se vuelve otro elemento'),
        no('Queda con carga, como un ion', 'Los iones cambian sus electrones, no su núcleo. Aquí cambió algo dentro del núcleo.'),
      ], 'Mira qué decide cada partícula.'),
      6: { pistas: ['La masa cuenta protones y neutrones juntos.', 'Neutro quiere decir tantas cargas negativas como positivas.'] },
      7: { antes: [{ solo: 'cero', di: 'Tres preguntas en orden: ¿cuántos protones tiene el carbono? ¿Cuántos neutrones faltan para llegar a 14? ¿Cuántos electrones lo dejan neutro?' }] },
      8: {
        antes: [{ elige: 'Disparas balas diminutas contra una lámina de oro muy delgada. ¿Qué crees que pasa con casi todas?', opciones: [
          no('Rebotan, porque el oro es macizo', 'Si los átomos fueran bolitas macizas pegadas, rebotarían. Pero el experimento mostró otra cosa.'),
          si('Pasan derecho'),
          no('Se quedan pegadas en el oro', 'Van muy rápido. ¿Qué tendría que haber adentro para atraparlas a todas?'),
        ], bien: 'Mira cómo cambió la idea del átomo.' }],
        despues: [{ vamos: 8, otra: 'Es como armar un rompecabezas sin ver la caja: cada pieza nueva obliga a corregir el dibujo, sin que el anterior fuera tonto.' }],
      },
      9: { pistas: ['Busca en los dibujos un punto pequeño en el centro.'] },
      10: q('El litio tiene 3 electrones. La primera capa se llena con 2. ¿Dónde va el tercero?', [
        no('En la primera capa, apretado', 'Si cupiera, la capa no se llenaría con 2. ¿Qué pasa cuando un bus se llena?'),
        si('En una segunda capa'),
        no('En el núcleo', 'En el núcleo viven protones y neutrones. Los electrones andan afuera.'),
      ], 'Mira cómo se acomodan.'),
      11: { antes: [{ solo: 'cero', di: 'Las capas de adentro se llenan primero: 2 en la primera y 8 en la segunda. Lo que sobre va en la tercera.' }] },
      12: {
        antes: [{ elige: 'Un electrón recibe calor y salta a un nivel más alto. ¿Qué pasa cuando vuelve a bajar?', opciones: [
          no('Absorbe más energía', 'Para subir necesitó energía. Al bajar ya no la necesita: ¿qué hace con ella?'),
          si('Suelta la energía como luz'),
          no('Nada: solo cambia de lugar', 'Si no soltara nada, la energía que recibió desaparecería. ¿Puede?'),
        ], bien: 'Mira de dónde sale la luz.' }],
        despues: [{ vamos: 12, otra: 'Piensa en una pelota que subes por una escalera: al soltarla rebota escalón por escalón y en cada golpe suelta lo que le diste. Cada escalón suena distinto.' }],
      },
      13: { pistas: ['Para soltar luz el electrón tiene que bajar.', 'El salto más grande va del nivel más alto al más bajo.'] },
      14: q('Un átomo de litio pierde un electrón. ¿Sigue siendo litio?', [
        no('No: ahora es otro elemento', 'El elemento lo deciden los protones. ¿Perdió alguno?'),
        si('Sí, pero con carga'),
        no('Sí, y sigue neutro', 'Perdió una carga negativa. ¿Las cargas quedaron iguales?'),
      ], 'Dos maneras de cambiar sin dejar de ser litio.'),
      16: { pistas: ['Para que siga siendo oxígeno, los protones no se tocan.', 'Carga negativa quiere decir que sobran electrones.'] },
      17: q('El sodio tiene un solo electrón en su última capa. ¿Qué le resulta más fácil para quedar como un gas noble?', [
        no('Ganar siete electrones', 'Le faltan muchísimos. ¿Hay un camino más corto?'),
        si('Perder ese electrón'),
        no('Quedarse como está', 'Con un solo electrón afuera, no está completo como un gas noble.'),
      ], 'Mira la regla del octeto.'),
      18: { antes: [{ solo: 'cero', di: 'Cuenta sus electrones externos: si son pocos, los suelta; si le faltan pocos para ocho, los gana; si ya tiene ocho, se queda.' }] },
      21: q('Litio, sodio y potasio están en la misma columna, de arriba abajo. ¿Qué tienen en común?', [
        no('La misma masa', 'Al bajar, cada uno tiene más partículas. ¿Pueden pesar igual?'),
        si('Los mismos electrones externos'),
        no('El mismo número de capas', 'Al bajar en la columna se agrega una capa. Lo que se repite es otra cosa.'),
      ], 'La tabla los ordena así.'),
      23: q('El sodio está a la izquierda de la tabla y el cloro a la derecha. ¿Qué tiende a hacer cada uno?', [
        no('Los dos ganan electrones', 'El sodio tiene muy pocos afuera. ¿Le conviene conseguir siete más?'),
        si('El sodio pierde y el cloro gana'),
        no('El sodio gana y el cloro pierde', 'Al cloro le falta uno para ocho. ¿Le conviene soltar siete?'),
      ], 'Mira las tres zonas de la tabla.'),
      24: { pistas: ['Si gana 2 para llegar a 8, ¿cuántos tenía antes?'] },
      25: q('Una casilla dice: K, número atómico 19, masa 39. ¿Cuántos neutrones tiene?', [
        no('19', 'Ese número son los protones. La masa los suma con otra partícula.'),
        no('39', 'Esa es la masa: protones y neutrones juntos. Hay que quitar una parte.'),
        si('20'),
      ], 'Cada número dice algo distinto.'),
      26: { pistas: ['Primero la masa menos los protones.', 'Carga 2+ quiere decir que se fueron dos electrones.'] },
      27: {
        antes: [{ elige: 'La casilla del cloro dice masa 35.5. ¿Hay átomos de cloro con esa masa?', opciones: [
          no('Sí, todos pesan 35.5', 'Protones y neutrones se cuentan enteros. ¿Se puede tener medio neutrón?'),
          si('No: es un promedio de varios'),
          no('Sí, la mitad de ellos', 'Ningún átomo tiene medio neutrón. Ese decimal sale de mezclar átomos distintos.'),
        ], bien: 'Mira de dónde sale el decimal.' }],
        despues: [{ vamos: 27, otra: 'Como la nota de un curso: nadie sacó 3.7 en un examen, pero el promedio de todos da 3.7.' }],
      },
      28: { pistas: ['10.8 queda mucho más cerca de 11.', 'Prueba con cuántos de cada 10 pesan 11 y haz el promedio.'] },
      29: q('Un átomo gana un electrón. ¿Qué carga queda?', [
        no('Positiva: ganó algo', 'Ganar suena a sumar, pero lo que ganó es negativo. ¿Qué carga tiene un electrón?'),
        si('Negativa'),
        no('Ninguna: sigue neutro', 'Antes tenía cargas iguales. Ahora hay una partícula más afuera: ¿siguen parejas?'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      30: { pistas: ['La carga es protones menos electrones.', 'Los neutrones salen de restar los protones a la masa.'] },
      31: q('W tiene 10 protones y 10 neutrones, X tiene 10 y 12, Y tiene 11 y 11. ¿Cuáles son del mismo elemento?', [
        no('W y Y, porque tienen iguales protones y neutrones', 'Que cada uno tenga sus números parejos no dice nada. ¿Qué número decide el elemento?'),
        no('X y Y, porque pesan 22', 'Misma masa no es mismo elemento. Compara el dato que identifica.'),
        si('W y X'),
      ], 'Mira cómo se caen las trampas.'),
      32: { pistas: ['Compara protones y electrones.', 'Pregúntate qué partícula cambió de verdad y cuál no.'] },
    },
    final: { elige: 'Para cerrar: un átomo tiene 12 protones, 12 neutrones y 10 electrones. ¿Qué es?', opciones: [
      no('Un átomo neutro de otro elemento', 'Compara protones y electrones: ¿son iguales?'),
      no('Un isótopo, porque cambió algo', 'Un isótopo cambia neutrones. Aquí lo que no cuadra son otras partículas.'),
      si('Un ion positivo del mismo elemento de 12 protones'),
    ], bien: 'Protones para el elemento, neutrones para la masa y electrones para la carga: ya lees un átomo.' },
    nota: 'El dibujo de capas es el modelo de Bohr: ayuda mucho, pero los electrones no giran en órbitas como planetas. La regla del octeto tiene excepciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-atomo-2.js
// Clase con tutor de icf-cn-atomo-2 (enlaces iónico, covalente y metálico; electronegatividad; pruebas de fundir,
// disolver y conducir; cargas que suman cero). Errores previos reales: «todo lo que se disuelve conduce», «la sal sólida no tiene iones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-2'] = {
    saludo: 'Hoy vas a entender por qué la sal se parte, el cobre se dobla y el agua con azúcar no prende un bombillo. Todo depende de cómo se pegan los átomos. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Dos átomos de hidrógeno y uno de oxígeno forman agua. ¿Qué crees que hacen con sus electrones para quedar unidos?', [
        no('Nada: se pegan como con goma', 'Los átomos no traen pegante. Lo único que pueden mover entre ellos son sus electrones.'),
        si('Los comparten'),
        no('El oxígeno se los roba del todo', 'Si se los robara, quedarían iones sueltos y el agua pura conduciría muy bien. ¿Lo hace?'),
      ], 'Hay tres maneras de unirse. Mira.'),
      3: q('Le acercas un bombillo con pila a un poco de sal en grano. ¿Prende?', [
        no('Sí, la sal tiene cargas', 'Tener cargas no basta: tienen que poder moverse. ¿Se mueven en un grano duro?'),
        si('No prende'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad: pregúntate si algo puede correr dentro del grano.'),
      ], 'Tres pruebas delatan el enlace.'),
      4: { pistas: ['Mira los tres puntos de fusión.', 'Busca una temperatura que pase dos de ellos y no el tercero.'] },
      5: q('El cloro tiene 7 electrones externos. ¿Qué le resulta más fácil para llegar a ocho?', [
        no('Soltar los siete', 'Quedaría con la capa de abajo, sí, pero son siete. ¿Hay un camino más corto?'),
        si('Conseguir uno'),
        no('Quedarse así: siete ya es estable', 'La regla pide ocho en la última capa. Con siete, ¿está completo?'),
      ], 'Ninguno lo logra solo.'),
      7: q('El sodio le entrega un electrón al cloro. ¿Qué los mantiene juntos después?', [
        no('Que comparten el electrón', 'Aquí el electrón pasó del todo al cloro. Ya no es de los dos.'),
        si('Que quedan con cargas opuestas y se atraen'),
        no('Nada: se separan', 'Uno quedó positivo y el otro negativo. ¿Qué pasa con cargas opuestas?'),
      ], 'Mira cómo forman una red.'),
      9: q('Dos átomos de cloro comparten un par de electrones. ¿Dónde queda el par?', [
        no('Más cerca de uno de los dos', 'Son el mismo átomo: jalan con la misma fuerza. ¿Por qué ganaría uno?'),
        si('Justo en el medio'),
        no('Se va con uno de ellos', 'Eso pasaría si uno jalara muchísimo más. Aquí son iguales.'),
      ], 'Y si uno jala más, cambia la historia.'),
      11: {
        antes: [{ elige: 'El cloro jala los electrones con 3.2 y el sodio con 0.9. ¿Qué pasa con el electrón que los une?', opciones: [
          no('Queda en el medio', 'El medio es para quienes jalan igual. Aquí la diferencia es enorme.'),
          no('Se corre un poco hacia el cloro', 'Eso pasa con una diferencia mediana, como hidrógeno y cloro. Esta es mucho mayor.'),
          si('Pasa completo al cloro'),
        ], bien: 'Mira las tres parejas.' }],
        despues: [{ vamos: 11, otra: 'Es como jugar a la cuerda: entre iguales queda en el centro; si uno es más fuerte, se corre hacia él; y si es mucho más fuerte, se la lleva.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Compara los dos números de electronegatividad: no son iguales, pero tampoco tan distintos como sodio y cloro.' }] },
      14: q('Un cable de cobre conduce aunque esté sólido. ¿Qué crees que lleva la corriente adentro?', [
        no('Iones que se mueven por el cable', 'Los átomos del metal están fijos en su lugar. Algo más pequeño es lo que corre.'),
        si('Electrones sueltos'),
        no('El cobre derretido por dentro', 'El cable está frío y sólido, y aun así conduce. Algo corre sin fundirlo.'),
      ], 'Por eso también se dobla.'),
      16: q('Agua con azúcar: el azúcar se disolvió del todo. ¿Prende el bombillo?', [
        no('Sí, todo lo disuelto conduce', 'Disolverse es repartirse. Pero ¿las partículas del azúcar tienen carga?'),
        si('No'),
        no('Sí, porque el agua siempre conduce', 'El agua pura casi no conduce. Lo que hace la diferencia es lo que tiene disuelto.'),
      ], 'Mira los tres por dentro.'),
      18: { pistas: ['Disolverse no basta: hace falta que haya cargas.', 'Busca lo que se disuelve en moléculas sin carga.'] },
      20: q('Una sustancia funde a 900 °C. ¿Con eso ya sabes su enlace?', [
        no('Sí: es iónica', 'Muchas iónicas funden alto, pero ¿solo ellas?'),
        si('No: hace falta otra pista'),
        no('Sí: es metálica', 'Algunos metales funden alto, pero no son los únicos.'),
      ], 'Mira cómo se combinan las pistas.'),
      21: { antes: [{ solo: 'cero', di: 'Recuerda el bombillo: el metal conduce sólido, lo iónico solo cuando sus iones se sueltan y lo covalente casi nunca.' }] },
      22: {
        antes: [{ elige: 'Una planta pasa de 20 a 30 cm y luego de 30 a 42. ¿En qué tramo creció más en porcentaje?', opciones: [
          no('En el segundo: creció 12', 'Doce es más centímetros, sí. Pero 12 frente a 30, ¿es más que 10 frente a 20?'),
          si('En el primero'),
          no('Igual en los dos', 'Compara lo que creció con lo que medía al empezar cada tramo. ¿Da lo mismo?'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 22, otra: 'Es como subir el precio de un dulce y el de un carro en mil pesos: es lo mismo en plata, pero para el dulce es muchísimo.' }],
      },
      23: { pistas: ['El 10 % de 25 es 2.5.', 'Repítelo cuatro veces y súmalo a la barra.'] },
      24: q('El bario queda con carga 2+ y cada yodo con 1−. ¿Cuántos yodos hacen falta?', [
        no('Uno', 'Con un yodo, la cuenta queda en 2 − 1. ¿Da cero?'),
        si('Dos'),
        no('Tres', 'Con tres, sobran cargas negativas. ¿Cuántos reciben justo lo que el bario entrega?'),
      ], 'Mira cómo se cuadran las cargas.'),
      25: { pistas: ['El oxígeno necesita dos electrones y cada sodio da uno.'] },
      26: q('La sal disuelta en agua prende el bombillo. ¿Qué lleva la corriente ahí?', [
        no('Electrones libres, como en un metal', 'Los electrones libres son de los metales. En la sal, ¿qué partículas quedaron sueltas?'),
        si('Iones sueltos'),
        no('El agua misma', 'El agua pura casi no conduce. Algo de la sal es lo que se mueve.'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      27: { pistas: ['En cada frase busca si hay cargas.', 'Y luego si esas cargas se pueden mover.'] },
      28: q('Agua con bicarbonato prende el bombillo; agua con alcohol y aceite no. ¿Qué se puede concluir con esos datos?', [
        no('Que el bicarbonato es un metal', 'Conducir disuelto no es ser metal. ¿Un metal se disuelve así en agua?'),
        si('Que el bicarbonato suelta iones en el agua'),
        no('Que el agua sola conduce', 'Nadie probó el agua sola. Una conclusión solo puede salir de lo que se midió.'),
      ], 'Mira cómo caen las demás.'),
      29: { pistas: ['El color no dice nada del enlace.', 'Mira quién conduce sólido y quién se parte.'] },
    },
    final: { elige: 'Para cerrar: un sólido blanco no conduce, pero fundido sí. ¿Qué tipo de enlace tiene?', opciones: [
      no('Metálico', 'Un metal conduce también sólido. ¿Qué pasó aquí con el sólido?'),
      no('Covalente', 'Lo covalente casi nunca conduce, ni sólido ni fundido. Aquí fundido sí conduce.'),
      si('Iónico'),
    ], bien: 'Entregar, compartir o soltar electrones, y preguntar si hay cargas que se mueven: ya deduces un enlace.' },
    nota: 'Los límites entre polar e iónico no son tajantes: son una escala. Las cifras de electronegatividad están redondeadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-1.js
// Clase con tutor de icf-cn-celula-1 (la célula, la membrana, difusión, ósmosis y transporte activo). Las preguntas parten de
// ideas previas reales: «la sal entra y la infla», «en equilibrio el agua se queda quieta», «la célula chupa el agua gastando».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-1'] = {
    saludo: 'Hoy vas a entender por qué la lechuga con sal se marchita y por qué los dedos se arrugan en la piscina. Todo pasa en una capa finísima: la membrana.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuál de estas cosas crees que está hecha de células?', [
        no('Una piedra de río', 'Una piedra no crece, no se alimenta ni se reproduce. ¿Está viva?'),
        si('Una hoja de mata'),
        no('Un vaso de agua', 'El agua es necesaria para la vida, pero ¿el agua sola crece o se reproduce?'),
      ], 'Lo vivo comparte algo. Míralo.'),
      2: { pistas: ['Primero: ¿está viva? Después: ¿se ve a simple vista o hace falta microscopio?'] },
      3: q('La célula tiene una bolsa fina que la envuelve. ¿Qué crees que hace esa bolsa?', [
        no('Deja pasar todo, como una malla rota', 'Si dejara pasar todo, la célula se vaciaría. ¿Cómo guardaría lo suyo?'),
        no('No deja pasar nada', 'Una célula sellada no podría recibir comida ni oxígeno. ¿Cómo viviría?'),
        si('Escoge qué entra y qué sale'),
      ]),
      5: q('Una bacteria no tiene núcleo. ¿Dónde crees que están sus instrucciones, su ADN?', [
        no('No tiene ADN', 'Sin instrucciones no podría hacer copias de sí misma. ¿Las bacterias se reproducen?'),
        si('Sueltas en el interior'),
        no('En la pared de afuera', 'La pared es protección, como una caja. Las instrucciones van adentro.'),
      ], 'Esa diferencia separa dos grandes grupos. Mira.'),
      6: { pistas: ['Mira dos cosas: ¿tiene núcleo? ¿tiene pared?'] },
      7: {
        antes: [{ elige: 'La membrana está hecha de capas de grasa. ¿Qué crees que la cruza más fácil?', opciones: [
          no('La sal, porque se disuelve fácil', 'Disolverse en agua no es lo mismo que cruzar grasa. ¿La sal se mezcla con el aceite?'),
          si('Una molécula pequeñita como el oxígeno'),
          no('Una proteína grande', 'Piensa en un colador: ¿qué pasa primero, un grano de arena o una piedra?'),
        ], bien: 'Mira cómo escoge.' }],
        despues: [{ vamos: 7, otra: 'Es como la portería de un edificio: los visitantes pequeños entran sin anunciarse, los que traen carga pasan por un torniquete, y un camión no entra.' }],
      },
      8: { pistas: ['Fíjate en el tamaño y en si tiene carga eléctrica.'] },
      9: q('Dos vasos con la misma cucharada de sal: uno con un litro de agua y otro con medio litro. ¿Cuál sabe más salado?', [
        no('Los dos igual: tienen la misma sal', 'La sal es igual, pero ¿en cuánta agua se reparte? Piensa en un jugo con más o menos agua.'),
        si('El de medio litro'),
        no('El de un litro: tiene más líquido', 'Más agua diluye. ¿Un jugo con mucha agua sabe más o menos?'),
      ]),
      10: { pistas: ['Compara cuánta sal le toca a cada porción de agua, no el total.'] },
      11: {
        antes: [{ elige: 'Echas una gota de tinta en un vaso de agua quieta. ¿Qué crees que pasa?', opciones: [
          no('Se queda en su sitio si nadie revuelve', 'Las partículas nunca están quietas. ¿El olor de una arepa se queda en la cocina?'),
          si('Se riega sola hasta teñir todo igual'),
          no('Se va al fondo y se queda ahí', 'Algo puede bajar, pero la tinta termina coloreando todo. ¿Por qué se mueve a donde no hay?'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un salón lleno y otro vacío con la puerta abierta: la gente camina sin rumbo y, solo por azar, más pasan hacia el vacío.' }],
      },
      12: { pistas: ['Al final, ¿a cada lado le quedan las mismas partículas?'] },
      13: q('Una célula tiene más sal adentro que afuera. La membrana deja pasar el agua, no la sal. ¿Qué crees que hace el agua?', [
        no('Sale, para llevarse la sal', 'La sal casi no cruza. Lo que se mueve es el agua. ¿Hacia dónde?'),
        si('Entra'),
        no('No se mueve', 'Hay una diferencia entre adentro y afuera. ¿Algo tiende a igualarla?'),
      ], 'El agua busca lo salado. Mira.'),
      14: { pistas: ['Busca los casos en que adentro hay más soluto que afuera.'] },
      15: { pistas: ['La célula deja de hincharse cuando afuera y adentro quedan igual de salados.'] },
      16: { antes: [{ solo: 'cero', di: 'Antes de mover: si afuera queda más salado que adentro, ¿hacia dónde irá el agua?' }] },
      17: q('El agua destilada no tiene nada disuelto. ¿Crees que es más o menos concentrada que el interior de una célula?', [
        no('Más concentrada, porque es agua pura', 'Concentración es cuánto soluto hay. ¿Cuánto tiene el agua destilada?'),
        si('Menos concentrada'),
        no('Igual de concentrada', 'Adentro la célula lleva sales. ¿El agua destilada también?'),
      ]),
      18: { pistas: ['Con 0 afuera y 5 adentro, ¿dónde hay más soluto? Hacia allá va el agua.'] },
      19: q('Llevar una sustancia de donde hay poca a donde ya hay mucha. ¿Crees que eso le cuesta a la célula?', [
        no('No, todo movimiento es gratis', 'Subir agua a un tanque en la azotea, ¿es gratis?'),
        si('Sí, gasta energía'),
        no('Solo si la sustancia es grande', 'El tamaño no es lo que cobra aquí. Fíjate en la dirección: ¿a favor o en contra?'),
      ]),
      20: { pistas: ['Busca el caso que va de menos a más.'] },
      21: {
        antes: [{ elige: 'La célula necesita mucho potasio adentro, más que afuera. Si apagas su energía, ¿qué crees que pasa?', opciones: [
          no('Lo conserva igual', 'Sin nada que lo sostenga, ¿qué hace la difusión con las diferencias?'),
          si('El potasio se reparte hasta quedar igual'),
          no('Entra todavía más', 'Meter más donde ya hay mucho va en contra. ¿Puede pasar sin energía?'),
        ], bien: 'Por eso hay una bomba. Mira.' }],
        despues: [{ vamos: 21, otra: 'Es como sacar agua de un bote que tiene un hueco: mientras echas baldes, el bote se sostiene; si paras, el agua vuelve a igualarse.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Recuerda: acumular donde ya hay más es ir en contra. Necesitas más energía mientras más diferencia quieras.' }] },
      23: q('Un glóbulo rojo y una célula de tomate se meten en agua pura. Entra agua a los dos. ¿Cuál crees que puede reventar?', [
        no('El de tomate, porque es más grande', 'El tamaño no lo decide. ¿Cuál tiene una caja dura por fuera?'),
        si('El glóbulo rojo'),
        no('Ninguno: el agua no rompe nada', 'Infla un globo con agua sin parar. ¿Qué pasa al final?'),
      ]),
      24: { pistas: ['¿Cuál de las dos tiene pared?'] },
      25: q('Una célula está en un líquido igual de concentrado que su interior. ¿Qué crees que hace el agua?', [
        no('Se queda quieta: no cruza', 'Las moléculas de agua nunca paran de moverse. ¿Dejan de chocar con la membrana?'),
        si('Entra tanta como sale'),
        no('Entra, porque la célula la necesita', 'La célula no chupa el agua. Mira si hay diferencia de concentración.'),
      ], 'Esa es una idea que engaña mucho. Mira.'),
      26: { pistas: ['¿Dónde quedó más soluto: dentro de la fresa o en el azúcar de afuera?'] },
      27: q('Una rodaja de pepino pasa de 20 a 23 gramos. ¿Qué crees que es su cambio en porcentaje?', [
        no('3 %', 'Ganó 3 gramos, sí, pero ¿3 de cuántos? Compara con lo que pesaba al comienzo.'),
        si('15 %'),
        no('23 %', 'Eso es lo que pesa ahora, no lo que cambió. Primero resta.'),
      ]),
      28: {
        antes: [{ solo: 'cero', di: 'El truco: resta para saber cuánto cambió y divide entre la masa del comienzo, no la del final.' }],
        pistas: ['Perdió 50 − 44 gramos.', 'Ahora divide eso entre 50 y pásalo a porcentaje.'],
      },
      29: q('Le echas sal a una tajada de berenjena y se ablanda. ¿Qué crees que pasó?', [
        no('La sal entró a las células y las infló', 'Si se inflaran, se pondría firme, no blanda. ¿La sal cruza fácil la membrana?'),
        si('Salió agua de sus células'),
        no('La sal gastó energía de la berenjena', 'La ósmosis no cobra energía. Mira hacia dónde quedó más soluto.'),
      ], 'Es el primer error de la lista. Hay otros dos.'),
      30: { pistas: ['Revisa qué cruza la membrana, si el agua se detiene alguna vez y si la ósmosis cuesta.'] },
      31: q('Alguien dice que una tajada de zanahoria en agua muy salada gana masa. ¿Qué decides tú primero?', [
        no('Gana masa: la sal pesa', 'La sal casi no cruza. ¿Hacia dónde va el agua si afuera está más salado?'),
        si('Pierde masa: el agua sale'),
        no('No cambia: la zanahoria es dura', 'La pared aguanta, pero el agua sí cruza. Mira dónde hay más soluto.'),
      ], 'Decidido eso, solo queda revisar el «porque».'),
      32: { pistas: ['El mango seco está muy concentrado por dentro.', 'Revisa también que la razón no diga algo falso, como que gasta energía.'] },
      34: { antes: [{ solo: 'cero', di: 'Escoge la respuesta que va en contra del cambio: si sube la temperatura, lo que la baje.' }] },
    },
    final: { elige: 'Para cerrar: después de un rato en la piscina, tus dedos se arrugan. Tu piel guarda más sales que el agua de la piscina. ¿Qué crees que pasó?', opciones: [
      no('Salió agua de la piel', 'Afuera hay menos soluto que adentro. ¿Hacia dónde va el agua?'),
      no('Entró cloro y gastó energía', 'La ósmosis es pasiva, sin gasto. Mira solo dónde hay más soluto.'),
      si('Entró agua a la piel'),
    ], bien: 'Membrana que escoge, agua que va a lo más concentrado y energía solo para ir en contra.' },
    nota: 'Lo de los dedos es una forma sencilla de verlo: también influye el sistema nervioso. La membrana real tiene muchas más puertas que las dibujadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-2.js
// Clase con tutor de icf-cn-celula-2 (niveles de organización, sistemas, homeostasis, insulina, CO₂ y riñón). Las preguntas
// parten de ideas previas reales: «homeostasis es que nada cambie», «la insulina sube el azúcar», «el CO₂ es aire que sobró».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-2'] = {
    saludo: 'Hoy vas a entender cómo tu cuerpo se mantiene a 37 grados aunque afuera haga frío o calor, y cómo baja el azúcar después del almuerzo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Muchas células de músculo juntas, todas parecidas. ¿Qué crees que forman?', [
        no('Un órgano', 'Un órgano junta varias clases de tejido, como el corazón. ¿Aquí hay varias clases o una sola?'),
        si('Un tejido'),
        no('Un sistema', 'Un sistema es un equipo de órganos. Estamos todavía en un nivel más pequeño.'),
      ], 'Mira cómo se arman los niveles.'),
      2: { pistas: ['Pregunta de cada cosa: ¿es una capa de células, una pieza o un equipo de piezas?'] },
      3: q('¿A qué sistema crees que pertenecen los riñones?', [
        no('Al digestivo, porque tienen que ver con la orina', 'El digestivo rompe la comida. Los riñones trabajan con la sangre. ¿Qué le hacen?'),
        si('Al excretor: filtran la sangre'),
        no('Al circulatorio, porque reciben sangre', 'Casi todo órgano recibe sangre. Piensa en su tarea propia.'),
      ]),
      4: { pistas: ['Piensa qué hace cada órgano: romper comida, filtrar sangre o tomar aire.'] },
      5: q('Comes una arepa. ¿Cómo crees que llega a tus células el azúcar que trae?', [
        no('La arepa entera pasa a la sangre', 'Una arepa no cabe por un vaso sanguíneo. ¿Qué tiene que pasarle antes?'),
        si('Se corta en glucosas que la sangre reparte'),
        no('Se queda en el estómago y desde ahí da energía', 'El estómago no alimenta directamente a tus pies. ¿Quién lleva las cosas a todo el cuerpo?'),
      ]),
      6: { pistas: ['Recuerda de dónde viene la glucosa y quién la lleva por el cuerpo.'] },
      7: q('Después de almorzar, tu azúcar en la sangre sube. ¿Crees que eso es un problema?', [
        no('Sí: el cuerpo debe mantenerlo siempre igual', 'Ni respirando lo mantienes todo quieto. ¿Qué importa más: que no suba o que vuelva?'),
        si('No, si después vuelve a su valor'),
        no('No: el azúcar puede quedarse alto sin pasar nada', 'Demasiada glucosa por mucho tiempo daña vasos y nervios. Algo tiene que regresarla.'),
      ], 'Esa es la clave de esta lección.'),
      8: { pistas: ['Busca la persona cuya temperatura de una hora después no es la del comienzo.'] },
      9: {
        antes: [{ elige: 'Abres la nevera y entra calor. ¿Qué crees que hace el termostato?', opciones: [
          no('Calienta más, para seguir el cambio', 'Si siguiera el cambio, la nevera se calentaría sin parar. ¿Para qué tendría motor?'),
          si('Enciende el motor hasta volver a la meta'),
          no('Nada, espera a que se enfríe sola', 'Con la puerta abierta muchas veces, ¿se enfriaría sola? Algo tiene que responder.'),
        ], bien: 'Tu cuerpo funciona igual.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un conductor en una carretera: si el carro se va a la derecha, gira a la izquierda; cuando vuelve al centro, deja el timón quieto.' }],
      },
      10: { pistas: ['La respuesta que corrige va en contra del cambio. Subió: ¿qué lo baja?'] },
      11: q('Hace frío y empiezas a tiritar. ¿Qué crees que es el tiritar?', [
        no('El cambio que causa el frío', 'El cambio fue la temperatura que bajó. Tiritar vino después. ¿Qué papel cumple?'),
        si('La respuesta del cuerpo'),
        no('La señal de que algo está dañado', 'Tiritar es útil: los músculos que tiemblan producen calor. ¿Para qué lo haría?'),
      ]),
      12: { pistas: ['Ordénalo: algo detecta, algo actúa y algo corrige.'] },
      13: {
        antes: [{ elige: 'Una hormona viaja por la sangre a todo el cuerpo. ¿Qué células crees que le responden?', opciones: [
          no('Todas, porque les llega a todas', 'Una carta pasa por todo el barrio, pero ¿quién la abre?'),
          si('Solo las que tienen su receptor'),
          no('Solo las de la glándula que la hizo', 'La glándula la suelta para que viaje lejos. ¿Para qué la mandaría por la sangre?'),
        ], bien: 'Mira el recorrido.' }],
        despues: [{ vamos: 13, otra: 'Es como una emisora de radio: todos los hogares reciben la señal, pero solo la escucha quien tiene el radio encendido en esa estación.' }],
      },
      14: { pistas: ['Empieza en el órgano que la suelta y termina en la cerradura de la célula.'] },
      15: {
        antes: [{ elige: 'Comes y la glucosa sube. El páncreas suelta insulina. ¿Qué crees que hace la insulina?', opciones: [
          no('Sube todavía más la glucosa', 'Se oye junto a la diabetes, pero piensa en el termostato: ¿la respuesta sigue el cambio o va en contra?'),
          si('Hace que las células tomen la glucosa'),
          no('Destruye la glucosa en la sangre', 'La glucosa es combustible: botarla sería un desperdicio. ¿A dónde le conviene llevarla?'),
        ], bien: 'Mira el ciclo completo.' }],
        despues: [{ vamos: 15, otra: 'Piensa en un portero: cuando llega mucha gente a la calle, abre las puertas del edificio. Cuando la calle se vacía, las cierra.' }],
      },
      16: { pistas: ['Avanza con calma: mira cuándo la curva vuelve cerca de su valor de ayunas.'] },
      17: { antes: [{ solo: 'cero', di: 'Antes de mover: si la llave que abre las células no está, ¿qué le pasa a la glucosa que queda en la sangre?' }] },
      18: q('Los pulmones toman oxígeno del aire. ¿Cómo crees que llega a un músculo de tu pierna?', [
        no('Baja solo por dentro del cuerpo', 'El aire no se cuela entre los músculos. ¿Qué viaja por todo el cuerpo?'),
        si('Lo lleva la sangre'),
        no('Por el sistema digestivo', 'El digestivo maneja comida, no aire. ¿Qué sistema reparte?'),
      ]),
      19: { pistas: ['Uno toma el oxígeno del aire; ¿quién lo lleva al resto?'] },
      20: {
        antes: [{ elige: 'Empiezas a trotar y respiras más rápido. ¿Por qué crees que pasa?', opciones: [
          no('Porque el CO₂ es aire que no alcanzaste a usar', 'El CO₂ no es aire sobrante: lo fabrican tus células. ¿Qué hacen más cuando corres?'),
          si('Porque tus células producen más CO₂ y hay que sacarlo'),
          no('Porque los pulmones se cansan', 'Un pulmón cansado respiraría más lento, no más rápido. Busca qué cambió en las células.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 20, otra: 'Es como una cocina: entre más ollas se prenden, más humo sale y más rápido hay que encender el extractor.' }],
      },
      21: { pistas: ['Cada respiración saca una cantidad fija. ¿Cuántas hacen falta para sacar 4 porciones?'] },
      22: q('Pasas un día de calor sin beber. ¿Cómo crees que sale tu orina?', [
        no('Abundante, para limpiar más', 'Si tu sangre perdió agua, ¿conviene botar mucha más?'),
        si('Poca y oscura'),
        no('Igual que siempre', 'El riñón no es un tubo fijo: responde. Recuerda el termostato.'),
      ]),
      23: { pistas: ['Al sudar, la sangre perdió agua. ¿Conviene soltar más o guardar?'] },
      24: q('El corazón pasa de 80 a 100 latidos por minuto. ¿En qué porcentaje crees que subió?', [
        no('20 %', 'Subió 20, pero ¿20 de cuántos? El porcentaje compara con el valor de antes.'),
        si('25 %'),
        no('80 %', 'Eso era el valor de antes, no lo que cambió. Primero resta.'),
      ]),
      25: {
        antes: [{ solo: 'cero', di: 'Resta para saber cuánto subió y divide entre el valor de antes, 80, no entre el de después.' }],
        pistas: ['Subió 104 − 80.', 'Ahora divide eso entre 80 y pásalo a porcentaje.'],
      },
      26: q('Una amiga dice: «homeostasis es que nada cambie dentro del cuerpo». ¿Qué le responderías?', [
        no('Tiene razón: todo se mantiene fijo', 'Recuerda la glucosa después del almuerzo: subió. ¿Eso rompió la homeostasis?'),
        si('Los valores cambian, pero el cuerpo los devuelve'),
        no('Tiene razón, salvo cuando hay fiebre', 'No es solo la fiebre: cada comida y cada carrera mueven algo. Piensa en lo que importa.'),
      ], 'Es la primera confusión. Mira las otras dos.'),
      27: { pistas: ['Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.'] },
      28: q('Una persona pasa de un cuarto frío a uno caliente. ¿Cómo crees que se ve en su temperatura que mantiene el equilibrio?', [
        no('Sube y baja igual que la del cuarto', 'Eso sería seguir al ambiente, como un termómetro de pared. ¿Para qué regularía?'),
        si('Cambia muy poco, cerca de su valor'),
        no('Se queda en un valor nuevo más alto', 'Si sube y no vuelve, ¿se corrigió el cambio?'),
      ]),
      29: { pistas: ['¿Cuál de los dos animales se mantiene estable aunque cambie el sol?'] },
      30: { antes: [{ solo: 'cero', di: 'En la montaña cada vuelta de sangre trae menos oxígeno. Piensa qué se gana si da más vueltas.' }] },
      31: { pistas: ['Las células producen 3 porciones por cada 12 respiraciones que sacan 1.'] },
    },
    final: { elige: 'Para cerrar: un niño corre mucho al sol. Suda, respira rápido y orina poco. ¿Qué tienen en común esas tres cosas?', opciones: [
      no('Son señales de que está enfermo', 'Son respuestas normales y útiles. ¿Hacia dónde llevan su cuerpo?'),
      si('Son respuestas que devuelven su interior a la meta'),
      no('Las hace el sistema digestivo', 'Las hacen la piel, los pulmones y el riñón. Lo común no es el órgano: es para qué sirven.'),
    ], bien: 'Niveles, sistemas en equipo y un cuerpo que corrige cada cambio: eso es homeostasis.' },
    nota: 'Los números de glucosa, latidos y respiraciones son ejemplos redondos. La regulación real usa varias hormonas y nervios a la vez.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-3.js
// Clase con tutor de icf-cn-celula-3 (ADN, transcripción, código genético y mutaciones). Las preguntas parten de ideas
// previas reales: «el ADN sale al ribosoma», «toda mutación daña», «cada letra es un aminoácido», «cada célula tiene otro ADN».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-3'] = {
    saludo: 'Hoy vas a ver cómo cuatro letras guardadas en el núcleo terminan siendo tu pelo, tu sangre y tus enzimas. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una proteína es una cadena de aminoácidos. ¿Qué crees que decide el trabajo que hace?', [
        no('Su tamaño: las grandes hacen más', 'Una llave enorme no abre una puerta si sus dientes no encajan. ¿Qué importa más que el tamaño?'),
        si('Su forma, que sale del orden de la cadena'),
        no('El color que tiene', 'Las proteínas no trabajan por su color. Piensa en por qué una llave abre una cerradura y otra no.'),
      ], 'Mira la cadena.'),
      2: { pistas: ['Piensa en una llave: primero cómo quedó hecha, después qué abre.'] },
      3: q('Tu ADN está escrito con letras. ¿Cuántas letras distintas crees que usa?', [
        no('Las 27 del alfabeto', 'Es un código mucho más sencillo que el idioma. ¿Te sorprendería que fueran muy pocas?'),
        si('Solo cuatro'),
        no('Veinte, una por aminoácido', 'Veinte son los aminoácidos, pero el ADN los escribe combinando unas pocas letras.'),
      ]),
      4: { pistas: ['La A siempre va con la T. ¿Cuál queda para la G?'] },
      5: q('Una tira del ADN tiene una G en un punto. ¿Qué crees que hay enfrente, en la otra tira?', [
        no('Otra G', 'Los peldaños son parejas que encajan como piezas distintas. ¿Dos piezas iguales encajan?'),
        si('Una C'),
        no('Cualquier letra', 'Si fuera cualquiera, no se podría copiar el ADN sin errores. Las parejas son fijas.'),
      ], 'Por eso una tira dice cómo es la otra.'),
      6: { pistas: ['Ve de a una letra: ¿qué va frente a C? ¿y frente a A?'] },
      7: {
        antes: [{ elige: 'El ADN está en el núcleo y las proteínas se fabrican afuera. ¿Qué crees que sale del núcleo?', opciones: [
          no('El ADN entero', 'Sacar el recetario original lo expone a dañarse. ¿Qué harías con un libro valioso de la biblioteca?'),
          si('Una copia de una receta'),
          no('La proteína ya hecha', 'El núcleo guarda instrucciones; no es una fábrica de proteínas. ¿Quién lleva la instrucción afuera?'),
        ], bien: 'Mira cómo se copia.' }],
        despues: [{ vamos: 7, otra: 'Es como fotocopiar una página de un libro que no se presta: el libro se queda y tú te llevas la hoja a la cocina.' }],
      },
      8: { pistas: ['Ojo: la A del ADN no se copia como T.'] },
      9: q('El ADN dice A. ¿Qué letra crees que pone el ARN enfrente?', [
        no('T, como en el ADN', 'El ARN tiene una diferencia en sus letras. Una de las cuatro la cambia por otra.'),
        si('U'),
        no('A, la misma', 'La copia no repite la letra: pone su pareja. ¿Cuál es la pareja de la A en el ARN?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Ve letra por letra: C da G, A da U, T da A y G da C. En el ARN nunca queda una T.' }] },
      11: q('El ribosoma lee la copia y arma la proteína. ¿Quién crees que le trae los aminoácidos?', [
        no('El ADN', 'El ADN se quedó en el núcleo. ¿Puede estar en dos sitios a la vez?'),
        si('Otro ARN, el de transferencia'),
        no('Llegan solos y se pegan', 'Si llegaran al azar, la proteína saldría revuelta. Alguien tiene que reconocer cada trío.'),
      ]),
      12: { pistas: ['Uno es la copia, otro la máquina y otro el que trae piezas.'] },
      13: {
        antes: [{ elige: 'Un ARN tiene 9 letras. ¿Cuántos aminoácidos crees que indica?', opciones: [
          no('9: uno por letra', 'Con 4 letras solo saldrían 4 aminoácidos distintos, y hay 20. ¿Cómo se forman más?'),
          si('3'),
          no('4: uno por tipo de letra', 'El tipo de letra no cuenta: se cuentan grupos. ¿De a cuántas letras?'),
        ], bien: 'Mira la lectura.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un mensaje donde cada palabra tiene tres letras exactas: «SOL ARO PAN». Lees palabra por palabra, no letra por letra.' }],
      },
      14: { pistas: ['Divide las letras entre 3.'] },
      15: q('Hay 64 codones y solo 20 aminoácidos. ¿Qué crees que pasa?', [
        no('Sobran codones que no sirven', 'Casi ninguno sobra. Si hay más palabras que cosas, ¿qué puede pasar con algunas palabras?'),
        si('Varios codones indican el mismo aminoácido'),
        no('Cada codón da un aminoácido distinto', 'Con 64 codones y 20 aminoácidos no alcanza para uno distinto cada uno.'),
      ], 'Y algunos tienen otro oficio.'),
      16: { pistas: ['Prueba cambiando la letra del medio.'] },
      17: { pistas: ['Cambia solo la tercera y mira el nombre que aparece.'] },
      18: q('En un gen, el codón GAA cambia a GAG, que indica el mismo aminoácido. ¿Qué le pasa a la proteína?', [
        no('Se daña: toda mutación daña', 'Si el aminoácido es el mismo, ¿cambió algo en la cadena?'),
        si('Queda igual'),
        no('Se corta en ese punto', 'Cortarse pasa con una señal de pare. ¿GAG lo es?'),
      ]),
      19: { pistas: ['Un cambio afecta un solo codón; el otro corre todos los que siguen.'] },
      20: {
        antes: [{ elige: 'En un mensaje se quita la cuarta letra. ¿Qué crees que pasa con los aminoácidos?', opciones: [
          no('Cambia solo uno', 'Si quitas una letra, ¿cómo quedan armados los grupos de tres que siguen?'),
          si('Cambian todos desde ese punto'),
          no('Nada: falta una letra, no importa', 'Lee «SOL ARO PAN» quitando la O: «SLA ROP AN». ¿Dice lo mismo?'),
        ], bien: 'Míralo en el mensaje.' }],
        despues: [{ vamos: 20, otra: 'Es como abotonar una camisa: si te saltas un ojal arriba, todos los botones de abajo quedan corridos.' }],
      },
      21: { pistas: ['Cuenta los aminoácidos distintos desde la letra 4 hasta el final.'] },
      22: q('En la anemia falciforme cambia una sola letra del gen de la hemoglobina. ¿Qué crees que pasa?', [
        no('Nada, una letra es muy poco', 'A veces una letra sí basta: depende del codón nuevo. ¿Indica el mismo aminoácido?'),
        si('Cambia un aminoácido y el glóbulo se deforma'),
        no('Desaparece toda la sangre', 'Los glóbulos siguen ahí, pero con algo distinto. Piensa en la forma de la proteína.'),
      ]),
      23: { antes: [{ solo: 'cero', di: 'Primero copia el ADN a ARN letra por letra. Después busca qué aminoácido indica ese trío.' }] },
      24: q('Una neurona y una célula de tu piel. ¿Crees que tienen el mismo ADN?', [
        no('No, cada órgano tiene su ADN', 'Todas tus células vienen de una sola. ¿De dónde sacarían otro libro?'),
        si('Sí, pero leen recetas distintas'),
        no('Sí, y por eso hacen lo mismo', 'Una neurona no fabrica uñas. Si el libro es el mismo, ¿qué cambia?'),
      ]),
      25: { pistas: ['Las dos vienen de la misma primera célula. ¿Qué es distinto entonces?'] },
      26: q('Un compañero dice: «el ADN viaja hasta el ribosoma». ¿Qué le dirías?', [
        no('Tiene razón: el ribosoma lo lee', 'El ribosoma lee algo, sí. ¿Es el original o la copia?'),
        si('No: el ADN se queda y viaja su copia'),
        no('Tiene razón, pero solo en bacterias', 'Aquí hablamos de células con núcleo. Recuerda la fotocopia.'),
      ], 'Es la primera confusión. Mira las otras.'),
      27: { pistas: ['Revisa qué sale del núcleo, qué letra usa el ARN en vez de T y cómo se cuentan los aminoácidos.'] },
      28: q('El ADN dice TAC. ¿Qué crees que dice su ARN?', [
        no('TAC', 'Copiar no es repetir: cada letra pone su pareja.'),
        no('ATG', 'Vas bien con las parejas, pero revisa: ¿el ARN usa T?'),
        si('AUG'),
      ]),
      29: { pistas: ['Revisa tres cosas: parejas, nada de T y contar de tres en tres.'] },
      31: { antes: [{ solo: 'cero', di: 'Cada hijo recibe una copia de cada progenitor. Haz el cuadro con las dos copias de uno arriba y las del otro al lado.' }] },
    },
    final: { elige: 'Para cerrar: en un gen se quita una sola letra al comienzo. ¿Qué es lo más probable para su proteína?', opciones: [
      no('Cambia un solo aminoácido', 'Quitar no es cambiar. ¿Cómo quedan los tríos que siguen?'),
      si('Cambian casi todos sus aminoácidos'),
      no('Queda igual: hay codones de repuesto', 'Los codones repetidos ayudan cuando una letra cambia, no cuando se corre toda la lectura.'),
    ], bien: 'ADN, copia en ARN, lectura de tres en tres y mutaciones que pesan distinto: ya lees un gen.' },
    nota: 'Se simplificó: el ADN real tiene partes que no son recetas y la célula corrige muchos errores. El ribosoma empieza a leer en un codón de inicio.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-1.js
// Clase con tutor de icf-cn-cts-1 (microbios, vacunas y antibióticos, resistencia, riesgo por cada cien, protección de grupo y
// placebo). Las predicciones salen de la droguería y del barrio; los errores son las ideas previas típicas: «el antibiótico sirve
// para la gripa», «el remedio crea la resistencia», «más enfermos vacunados = la vacuna falla».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-1'] = {
    saludo: 'Hoy vas a saber cuándo sirve un antibiótico, por qué una vacuna te protege aunque no te la pongan a ti y cómo leer un dato de salud sin que te engañen.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tienes gripa y alguien te ofrece un antibiótico. ¿Te sirve?', [
        no('Sí: el antibiótico cura cualquier infección', 'Los microbios no son todos iguales. ¿Qué causa la gripa: una bacteria o un virus?'),
        si('No: la gripa es de virus'),
        no('Sí, pero solo si es fuerte', 'No es cuestión de dosis. El antibiótico ataca algo que el virus no tiene.'),
      ], 'Conocer al microbio dice qué remedio sirve.'),
      1: { antes: [{ solo: 'cero', di: 'Los pájaros comen al que más se nota. En pasto verde, ¿cuál se nota más: el pardo o el verde?' }] },
      3: q('¿Cuál de estos se puede multiplicar solo, sin meterse en una célula?', [
        no('Un virus', 'Un virus es apenas un paquete de instrucciones: necesita una fábrica ajena para copiarse.'),
        si('Una bacteria'),
        no('Los dos', 'Uno de ellos no es una célula completa. ¿Puede algo así crecer por su cuenta?'),
      ]),
      4: { pistas: ['La tuberculosis y la infección de una herida tienen algo en común.'] },
      5: q('Una vacuna, ¿cuándo te sirve?', [
        no('Cuando ya estás enfermo, para curarte', 'Una vacuna entrena a las defensas. ¿Sirve entrenar cuando el partido ya empezó?'),
        si('Antes de que llegue el microbio'),
        no('Solo contra bacterias', 'Las hay contra virus, como la del sarampión. Lo que solo sirve contra bacterias es otra cosa.'),
      ]),
      6: { pistas: ['La varicela es de virus: ¿qué remedio no le hace nada?'] },
      7: {
        antes: [{ elige: 'Usas un antibiótico muchas veces y deja de servir. ¿Qué pasó?', opciones: [
          no('El antibiótico volvió fuertes a las bacterias', 'El remedio no les enseña nada. Piensa en las pocas que ya aguantaban desde antes.'),
          si('Sobrevivieron las que ya resistían y se multiplicaron'),
          no('El cuerpo se acostumbró al remedio', 'El que cambió no fue tu cuerpo sino la población de bacterias. ¿Cuáles quedaron?'),
        ], bien: 'Mira cómo pasa, uso tras uso.' }],
        despues: [{ vamos: 7, otra: 'Es como fumigar un jardín: las pocas plagas que aguantan el veneno quedan solas y llenan el jardín. El veneno no las creó, las escogió.' }],
      },
      8: { pistas: ['Cada uso deja vivas a las resistentes, que vuelven a crecer.'] },
      9: q('Con cinturón hubo 5 heridos de 500 personas; sin cinturón, 3 de 20. ¿Dónde fue mayor el riesgo?', [
        no('Con cinturón: hubo 5 y no 3', 'Los grupos no son del mismo tamaño. ¿Qué parte de cada grupo se hirió?'),
        si('Sin cinturón'),
        no('Igual: la diferencia es pequeña', 'Divide cada número entre su grupo y compara.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Riesgo es casos entre personas del grupo. Haz las dos divisiones antes de comparar.' }] },
      11: {
        antes: [{ elige: 'Con toldillo, 6 de 200 enfermaron de dengue; sin toldillo, 9 de 50. ¿Cuántas veces mayor fue el riesgo sin toldillo?', opciones: [
          no('1.5 veces: 9 contra 6', 'Comparaste los casos sin mirar el tamaño de los grupos. Pasa cada uno a «por cada cien».'),
          si('6 veces'),
          no('4 veces: 200 contra 50', 'Comparaste el tamaño de los grupos, no el riesgo. ¿Cuántos de cada cien se enfermaron?'),
        ], bien: 'Mira la cuenta por cada cien.' }],
        despues: [{ vamos: 11, otra: 'Es como comparar dos equipos por goles por partido: uno metió 30 en 30 partidos y otro 20 en 10. El segundo mete el doble, aunque tenga menos goles.' }],
      },
      12: { pistas: ['Saca el riesgo de A por cada cien.', 'Un cuarto de ese riesgo, en 300 personas, ¿cuántos casos son?'] },
      13: q('Te cae una pelota en la mano y quieren ver si se fracturó un hueso. ¿Qué se usa?', [
        no('Una ecografía', 'La ecografía sirve para tejidos blandos, como ver a un bebé. ¿Qué atraviesa la carne y se frena en el hueso?'),
        si('Rayos X'),
        no('Un termómetro', 'El termómetro mide la temperatura, no muestra por dentro.'),
      ], 'Cada técnica ve algo y tiene su cuidado.'),
      15: q('En un barrio casi todos están vacunados. Llega un enfermo. ¿Qué pasa con los pocos sin vacuna?', [
        no('Se enferman todos', 'Para llegar a ellos, el virus tiene que pasar por otros primero. ¿Por quién pasa?'),
        si('Quedan más protegidos de lo que estarían solos'),
        no('No les pasa nada nunca', 'Protegidos no es lo mismo que invencibles: si el enfermo los toca directo, pueden enfermarse.'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'El enfermo contagia a quien tenga cerca. Si casi todos a su alrededor están vacunados, ¿a quién le pasa el virus?' }] },
      17: q('Un microbio A contagia a 4 por enfermo y el sarampión a unas 15. ¿Cuál necesita más gente vacunada para apagarse?', [
        no('A, porque es más común', 'Lo que cuenta es a cuántos contagia cada enfermo. ¿Cuál pasa a más gente?'),
        si('El sarampión'),
        no('Los dos lo mismo: el 80 %', 'Con 80 % vacunado, uno que contagia a 15 todavía encuentra a 3 sin vacuna. ¿Basta?'),
      ]),
      18: { pistas: ['Para que se apague, cada enfermo debe contagiar a menos de uno.', 'Si contagia a 5, ¿qué parte de esos 5 debe estar vacunada para que quede menos de 1?'] },
      19: {
        antes: [{ elige: 'Con un remedio mejoraron 70 de cada 100. ¿Puedes decir que el remedio sirvió en esos 70?', opciones: [
          no('Sí: todos mejoraron por el remedio', 'Mucha gente mejora sola o por confiar en la pastilla. ¿Cómo lo sabrías sin comparar?'),
          si('No sin un grupo con placebo'),
          no('No: el remedio no sirve', 'Tampoco se puede decir eso sin comparar. Falta un dato.'),
        ], bien: 'Mira cómo se mide con placebo.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un abono funciona: siembras dos matas iguales, a una le echas abono y a la otra no. La diferencia es el abono.' }],
      },
      20: { pistas: ['300 de 400 y 220 de 400: pásalos a porcentaje.'] },
      21: q('Hubo 12 enfermos entre 600 vacunados y 8 entre 40 sin vacunar. Alguien dice: «la vacuna falla». ¿Qué le respondes?', [
        no('Tiene razón: hubo más enfermos vacunados', 'Eran muchos más vacunados. Mira qué parte de cada grupo se enfermó.'),
        si('El riesgo fue mucho mayor sin vacuna'),
        no('Ninguna vacuna protege', 'Proteger no es garantizar cero casos. Compara por cada cien.'),
      ], 'Esa y otras dos trampas.'),
      23: q('De 200 que se lavaban las manos se enfermaron 6; de 50 que no, 8. ¿Qué concluyes?', [
        no('Lavarse no sirve: hubo enfermos', 'Proteger no es garantizar cero enfermos. Compara la parte de cada grupo.'),
        no('Los que no se lavaban se enfermaron más en total', 'En total fueron 8 contra 6, cierto, pero los grupos son distintos. ¿Y por cada cien?'),
        si('Sin lavarse, el riesgo fue más de cinco veces mayor'),
      ]),
      24: { pistas: ['Si los dos grupos duraron lo mismo, ¿qué aportó el jarabe?'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «con nuestra pastilla se curó el 80 %». ¿Qué te falta saber para creerle?', opciones: [
      no('Nada: 80 % es mucho', 'Mucha gente mejora sola. ¿Contra qué se comparó?'),
      si('Cuántos mejoraron con un placebo'),
      no('Si la pastilla es cara', 'El precio no dice si funciona. Lo que dice es una comparación.'),
    ], bien: 'Saber quién causa la enfermedad, comparar por cada cien y medir contra un placebo: eso es leer salud con evidencia.' },
    nota: 'Las cifras de contagio (4, 15) y el 95 % del sarampión son aproximados y varían según la población. La protección de grupo baja el riesgo, no lo vuelve cero.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-2.js
// Clase con tutor de icf-cn-cts-2 (recursos renovables, kWh, CO₂ en toneladas, efecto invernadero, residuos, huella de una casa y
// costo-beneficio). Las predicciones salen del recibo de la luz, el bus y la basura del colegio; los errores son las ideas previas
// típicas: «el efecto invernadero es puro daño», «el hueco de ozono calienta la Tierra», «kW y kWh son lo mismo», «renovable es gratis».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-2'] = {
    saludo: 'Hoy vas a leer el recibo de la luz, contar el CO₂ de una casa y pesar en una balanza lo bueno y lo malo de una tecnología. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una hidroeléctrica, ¿qué hace que se produzca la electricidad?', [
        no('El agua tiene electricidad guardada', 'El agua del río no te da corriente al tocarla. Algo tiene que moverse para que aparezca.'),
        si('El agua cae y hace girar una turbina'),
        no('Se quema el agua', 'El agua no arde. Piensa en la fuerza con que baja desde la represa.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Del aire, el carbono pasa a los seres vivos cuando las plantas hacen fotosíntesis. Ese es el único lugar que lo saca del aire.' }] },
      3: q('¿Por qué el petróleo es un recurso no renovable?', [
        no('Porque contamina', 'Contaminar es otro problema. Lo que decide si es renovable es cuánto tarda en volver a formarse.'),
        si('Porque tardó millones de años en formarse'),
        no('Porque es caro', 'El precio sube y baja. La pregunta es si la naturaleza lo repone a tiempo.'),
      ]),
      4: { pistas: ['Si crecen 40 al año, ¿cuántos puedes talar sin bajar de 500?'] },
      5: q('Los paneles solares no echan humo. ¿Tienen algún costo para el ambiente?', [
        no('Ninguno: son limpios', 'No echan humo al funcionar, pero algo hay que hacer para fabricarlos y guardar la energía de noche.'),
        si('Sí: fabricarlos y sus baterías exigen minerales'),
        no('Sí: sueltan gases al calentarse', 'Un panel no quema nada. Mira más bien de dónde salen sus materiales.'),
      ], 'Toda fuente tiene ventajas y costos.'),
      7: {
        antes: [{ elige: 'Una plancha de 1 000 W funciona 2 horas. ¿Cuánta energía gasta?', opciones: [
          no('1 000 W', 'Eso es qué tan rápido gasta, no cuánto gastó. Falta tener en cuenta las horas.'),
          si('2 kWh'),
          no('0.5 kWh', 'Dividir diría que más tiempo prendida gasta menos. ¿Cuadra eso con el recibo?'),
        ], bien: 'Potencia por tiempo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Los kW son como la velocidad de un carro y los kWh como los kilómetros recorridos: el recibo cobra el recorrido, no la velocidad.' }],
      },
      8: { pistas: ['En 30 días tiene que gastar 12 kWh: ¿cuánto por día?', 'A 0.1 kW, ¿cuántas horas dan esos kWh de cada día?'] },
      9: q('Un bus suelta 4 500 kg de CO₂. ¿Cuántas toneladas son?', [
        no('4 500 toneladas', 'Una tonelada son 1 000 kg. ¿Puede haber más toneladas que kilos?'),
        si('4.5 toneladas'),
        no('45 toneladas', 'Corriste la coma de más. ¿Cuántos grupos de mil caben en 4 500?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Cada bloque es una tonelada, 1 000 kg. Mira cuántos miles hay en 7 500 y qué parte de bloque sobra.' }] },
      11: {
        antes: [{ elige: 'Sin gases de efecto invernadero, ¿cómo estaría la Tierra?', opciones: [
          no('Más fresca y mejor', 'Esos gases guardan parte del calor del suelo. Sin ellos, ¿cuánto calor se quedaría?'),
          si('Helada'),
          no('Igual', 'Si no hicieran nada, nadie hablaría de ellos. ¿Qué hacen con el calor que devuelve el suelo?'),
        ], bien: 'El problema no es que exista. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una cobija: una te abriga bien en la noche; cinco cobijas encima te hacen sudar. El problema es echarle cobijas de más.' }],
      },
      12: { pistas: ['¿Cuántos tramos de 10 km hay en 150 km?'] },
      13: q('En una gráfica de barras, las líneas van de 40 en 40. Una barra queda justo en la mitad entre 80 y 120. ¿Cuánto vale?', [
        no('90', 'La mitad de un tramo de 40 no es 10. ¿Cuánto es la mitad de 40?'),
        si('100'),
        no('80', 'Eso sería si la barra llegara a la línea de abajo. Está en la mitad.'),
      ]),
      14: { pistas: ['175 queda entre 150 y 200.'] },
      15: q('¿Qué ayuda más al ambiente con las bolsas plásticas?', [
        no('Reciclarlas', 'Reciclar ayuda, pero también gasta energía y agua. ¿Hay algo que evite la bolsa desde antes?'),
        si('No pedirlas: llevar tu propia bolsa'),
        no('Quemarlas', 'Quemarlas suelta humo y gases. Eso empeora las cosas.'),
      ]),
      16: { pistas: ['Reducir es que el residuo ni siquiera aparezca.'] },
      17: q('Una cáscara de plátano, ¿a dónde va?', [
        no('Al reciclaje con el plástico', 'El reciclaje es para materiales que se funden o se rehacen. La cáscara viene de un ser vivo.'),
        si('Al compost'),
        no('Con las pilas', 'Las pilas van aparte por sus sustancias peligrosas. Una cáscara no tiene eso.'),
      ]),
      19: q('Con la tabla de emisiones por kWh, ¿qué fuente sale en cero si se cuenta su fabricación?', [
        no('La solar', 'No echa humo al funcionar, pero fabricar los paneles sí suelta gases. ¿Queda en cero?'),
        no('La represa', 'Suelta poco gas, pero inunda tierra y su construcción gasta cemento.'),
        si('Ninguna'),
      ], 'Por eso «nada» es una trampa.'),
      20: { antes: [{ solo: 'cero', di: 'kWh por gramos de cada kWh da gramos. Para pasar a kilos, divide entre 1 000.' }] },
      21: {
        antes: [{ elige: 'Una casa con bombillos LED, un televisor y una ducha eléctrica de 20 minutos al día. ¿Qué gasta más kWh al mes?', opciones: [
          no('Los bombillos: están prendidos más horas', 'Muchas horas, pero de muy poca potencia. Multiplica potencia por horas antes de decidir.'),
          no('El televisor', 'Gasta más que los bombillos, pero hay un aparato de 3 000 W en la lista.'),
          si('La ducha, aunque se use poco'),
        ], bien: 'Mira la cuenta de cada uno.' }],
        despues: [{ vamos: 21, otra: 'Es como el gasto de un mes: un café diario parece poco, pero un almuerzo caro a la semana puede pesar más. Cuenta precio por veces.' }],
      },
      22: { pistas: ['Busca el aparato que más kWh gasta: ahí un pequeño cambio rinde más.', 'Hay que bajar 30 kWh al mes: prueba primero con el aparato más gastón y mira cuánto baja.'] },
      23: q('Un bus eléctrico no echa humo en la calle. Para decidir si conviene, ¿qué haces?', [
        no('Comprarlo: es eléctrico', 'Mirar solo lo bueno es mirar una columna. ¿Cuánto cuesta y qué pide su batería?'),
        si('Poner beneficios y costos en una balanza'),
        no('Descartarlo: es caro', 'Mirar solo lo malo también es mirar una columna. ¿Qué se gana con él?'),
      ]),
      24: { antes: [{ solo: 'cero', di: 'Beneficio es lo que se gana; costo, lo que se paga en plata o ambiente; corrección, lo que se hace después para bajar un costo.' }] },
      25: q('¿Qué tiene que ver el hueco de la capa de ozono con el calentamiento global?', [
        no('Es su causa principal', 'El ozono filtra los rayos ultravioleta, los que queman la piel. ¿Eso es lo mismo que guardar calor?'),
        si('Muy poco: es otro problema'),
        no('Por el hueco entra el calor', 'El calor lo guardan otros gases. El hueco deja pasar más ultravioleta, no más calor.'),
      ], 'Esa y otras dos confusiones.'),
      27: q('Se construye una represa y se inunda un bosque. ¿Cuál es la consecuencia más directa?', [
        no('El río desaparece', 'El río sigue: solo se represa. Busca lo que pasa de inmediato.'),
        no('Se acaba el oxígeno del planeta', 'Eso es exagerado y lejano. ¿Qué le pasa al bosque mismo?'),
        si('El bosque queda bajo el agua y se pierde'),
      ]),
      28: { pistas: ['Reducir es que la botella ni siquiera llegue al colegio.'] },
    },
    final: { elige: 'Para cerrar: tu familia quiere bajar la huella de carbono de la casa. ¿Qué tiene más efecto?', opciones: [
      no('Desconectar los bombillos LED', 'Gastan muy poquitos kWh. Busca el aparato de mayor potencia por horas.'),
      si('Acortar la ducha eléctrica'),
      no('Apagar el televisor un día al mes', 'Un día al mes es muy poco tiempo. Piensa en lo que gasta más cada día.'),
    ], bien: 'Potencia por horas, la fuente que la produce y la balanza de costos: ya decides con datos.' },
    nota: 'Las emisiones por kWh y por kilómetro van redondeadas. El «18 bajo cero» sin efecto invernadero es un promedio del planeta.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-3.js
// Clase con tutor de icf-cn-cts-3 (evidencia, placebo y grupo control, buen experimento, muestras, correlación y causa, azar y
// conflicto de interés). Las predicciones salen de anuncios, cadenas de WhatsApp y la playa; los errores son las ideas previas
// típicas: «a mí me sirvió, luego sirve», «si van juntos, uno causa al otro» y «9 de cada 10 es prueba suficiente».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-3'] = {
    saludo: 'Hoy vas a aprender a no tragarte cualquier dato: qué es una prueba de verdad, para qué sirve un placebo y por qué ir juntos no es lo mismo que causar.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tu vecina dice: «ese jarabe a mí me curó la tos». ¿Eso prueba que el jarabe sirve?', [
        no('Sí: ella lo vivió', 'Ella puede decir la verdad, pero la tos también se quita sola. ¿Cómo sabrías qué la curó?'),
        si('No: es un caso suelto, sin comparar'),
        no('Sí, si lo dicen muchas personas', 'Mil casos sin compararse con nadie siguen sin decir qué habría pasado sin el jarabe.'),
      ], 'Una evidencia es otra cosa. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Saca el riesgo de A por cada cien; la mitad de eso es el de B. Luego busca cuántos casos dan ese riesgo en 200 personas.' }] },
      3: q('¿Cuál de estas frases se puede poner a prueba midiendo?', [
        no('«El reguetón es la mejor música»', 'Eso es un gusto: no hay aparato que mida «lo mejor». Busca una que se pueda contar.'),
        si('«Dormir poco baja las notas»'),
        no('«Es injusto cobrar por el agua»', 'Eso es un juicio de valor. Se puede discutir, pero no se mide con una regla.'),
      ], 'Y no toda prueba pesa igual.'),
      4: { pistas: ['¿Hay números que alguien midió y comparó?'] },
      5: q('Un anuncio muestra a cinco personas felices que bajaron de peso con un té. ¿Qué falla?', [
        no('Nada: se ven los resultados', 'Solo se muestran los casos que salieron bien. ¿Y los que no bajaron?'),
        si('Se escogieron solo los casos buenos y no se comparó'),
        no('Que son pocas personas, nada más', 'Aun con cincuenta, si nadie las compara con quien no tomó el té, faltaría algo.'),
      ]),
      6: { pistas: ['La más sólida compara dos grupos.'] },
      7: {
        antes: [{ elige: 'Con un remedio mejoran 70 de 100; con placebo, 45 de 100. ¿Cuánto aporta de verdad el remedio?', opciones: [
          no('70 puntos', 'Muchos de esos 70 habrían mejorado igual. ¿Cuántos mejoraron sin medicina?'),
          si('25 puntos'),
          no('115 puntos', 'Sumar los dos grupos no tiene sentido: son personas distintas comparadas.'),
        ], bien: 'Mira qué muestra el grupo control.' }],
        despues: [{ vamos: 7, otra: 'Es como pesar una fruta en una canasta: primero pesas la canasta vacía y la restas. El placebo es la canasta.' }],
      },
      8: { pistas: ['¿Qué número, restado de 64, deja 12?'] },
      9: q('En un experimento, ¿por qué se reparten las personas al azar?', [
        no('Para que sea más rápido', 'Repartir al azar no ahorra tiempo. Piensa en qué pasaría si escogieras tú a quién le das el remedio.'),
        si('Para que los grupos queden parecidos'),
        no('Para que nadie sepa nada', 'Que nadie sepa es otra regla, el doble ciego. El azar resuelve otro problema.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Tres reglas: repartir al azar, comparar con un control y que ni el paciente ni quien mide sepa quién recibió qué.' }] },
      11: {
        antes: [{ elige: 'Quieres saber cuánta gente del pueblo hace ejercicio. Preguntas a la salida del gimnasio. ¿Qué pasa?', opciones: [
          no('Sale bien: es gente del pueblo', 'Son del pueblo, sí, pero solo un tipo de gente. ¿A quién dejaste por fuera?'),
          si('Sale mucho más alto de lo real'),
          no('Sale más bajo de lo real', 'A la salida del gimnasio, ¿qué tipo de persona te encuentras casi siempre?'),
        ], bien: 'Eso se llama muestra sesgada.' }],
        despues: [{ vamos: 11, otra: 'Es como probar si la sopa quedó salada: revuelves y pruebas una cucharada. Si solo pruebas de arriba, donde cayó la sal, te engañas.' }],
      },
      12: { pistas: ['Primero arregla cómo se escogen: al azar.', 'Con pocas personas manda la suerte: sube cuántos.'] },
      13: q('¿Cuál pregunta puede responder la ciencia sola, midiendo?', [
        no('¿Vale la pena gastar en una vacuna?', 'Medir dice cuánto sirve, pero «vale la pena» también pesa lo que la gente valora.'),
        si('¿Cuántos se enferman con y sin vacuna?'),
        no('¿Es justo obligar a vacunarse?', 'Eso mezcla datos con valores: la sociedad decide, con los datos en la mano.'),
      ]),
      15: q('En una playa, los días que se venden más helados hay más quemaduras de sol. ¿Qué concluyes?', [
        no('Los helados causan quemaduras', 'Un helado no le hace nada a la piel. ¿Qué podría traer las dos cosas a la vez?'),
        si('Hay algo detrás de las dos: el sol'),
        no('Las quemaduras hacen que la gente compre helados', 'La flecha al revés tampoco está probada. Busca una tercera cosa.'),
      ]),
      16: { pistas: ['Puede haber algo detrás de los libros y de las notas, como el estudio de los papás.'] },
      17: q('Entre niños de primaria, los de pie más grande leen mejor. ¿Por qué?', [
        no('El pie grande ayuda a leer', 'Pensemos en un niño de 6 años y otro de 10. ¿En qué más se diferencian?'),
        si('Los mayores tienen pie más grande y más práctica'),
        no('Es un error de medición', 'El dato es real. Lo que falla es la conclusión, no la medida.'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Prohibir los helados no cambia el sol. Busca en los mandos lo que de verdad causa las quemaduras.' }] },
      19: {
        antes: [{ elige: 'Con un remedio mejoran 11 de 20; con placebo, 10 de 20. ¿El remedio sirve?', opciones: [
          no('Sí: 5 puntos más', 'Esos 5 puntos son una sola persona. ¿Eso no puede pasar por pura suerte?'),
          si('No se sabe: puede ser azar'),
          no('No: el placebo es igual de bueno', 'Tampoco se puede decir eso con tan pocos. Falta un dato.'),
        ], bien: 'El tamaño del grupo ayuda a decidir.' }],
        despues: [{ vamos: 19, otra: 'Lanza 10 monedas y puede salir 6 caras sin trampa. Lanza 2 000 y que salgan 1 100 caras ya huele a moneda cargada.' }],
      },
      20: { pistas: ['Saca el riesgo de A por cada cien.', 'Ese mismo riesgo, en 200 personas, ¿cuántos casos da?'] },
      21: q('Un estudio dice que una bebida mejora la memoria, y lo pagó la marca. ¿Qué haces?', [
        no('Descartarlo: seguro es falso', 'Que lo pagara la marca no lo vuelve falso. Obliga a mirarlo con más cuidado.'),
        no('Creerlo: es un estudio', 'Un estudio solo, pagado por quien gana, no cierra el tema. ¿Qué más pedirías?'),
        si('Mirarlo con cuidado y buscar si otros lo repitieron'),
      ]),
      22: { pistas: ['¿Quién mide gana algo si sale de cierta manera?'] },
      23: q('Una cadena dice: «a mi tío le funcionó, así que funciona». ¿Cuál es la trampa?', [
        no('Que el tío miente', 'Puede decir la verdad. El problema está en sacar una regla de un solo caso.'),
        si('Tomar un caso suelto como prueba'),
        no('Ninguna: un caso real es prueba', 'Un caso no dice qué les pasó a los demás ni qué habría pasado sin eso.'),
      ], 'Esa y otras dos trampas.'),
      25: q('«9 de cada 10 dentistas recomiendan la crema X». ¿Qué haría falta para confiar?', [
        no('Nada: los dentistas saben', 'Que sean expertos no dice cuántos eran ni cómo se escogieron. ¿Fueron 10 en total?'),
        si('Saber cuántos se encuestaron y quién pagó'),
        no('Saber si la crema es la más cara', 'El precio no dice si funciona ni si la encuesta fue limpia.'),
      ]),
      26: { pistas: ['Busca la que se responde con un conteo y una comparación.'] },
    },
    final: { elige: 'Para cerrar: un video dice que un batido «quema grasa» y muestra a 3 personas que bajaron de peso. ¿Qué pides antes de creer?', opciones: [
      no('Más videos de gente feliz', 'Más testimonios sin comparar siguen subiendo poco en la escalera. ¿Contra quién se comparan?'),
      si('Un experimento con grupo control, al azar y con muchos casos'),
      no('Que lo recomiende alguien famoso', 'La fama no es evidencia. Lo que pesa es una comparación bien hecha.'),
    ], bien: 'Comparar, escoger al azar, contar suficientes y preguntar quién paga: así se lee la evidencia.' },
    nota: 'El ejemplo del pie y la lectura es un caso clásico de causa común. En estudios reales, para decidir si algo es azar se usan pruebas estadísticas que aquí no se calculan.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-1.js
// Clase con tutor de icf-cn-ecosistemas-1 (niveles de organización, cadenas y redes tróficas, la regla del 10 %,
// bioacumulación). Cada explicación arranca con una predicción de la vida diaria (la charca, el potrero, el río).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-1'] = {
    saludo: 'Hoy vas a entender por qué hay muchísimo pasto y muy pocas águilas, y a dónde se va la energía de la comida. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('En una charca hay muchas ranas de la misma clase. ¿Cómo se llama ese grupo de ranas?', [
        no('Un ecosistema', 'Un ecosistema incluye también el agua, la luz y las otras especies. ¿Solo hay ranas en la charca?'),
        si('Una población'),
        no('Una comunidad', 'Comunidad suena a muchos, pero junta a ranas, peces, garzas y matas. Aquí hablamos de una sola clase.'),
      ], 'Mira cómo cada palabra encierra a la anterior.'),
      3: q('En un potrero hay una vaca, el pasto, la lluvia y el sol. ¿Cuáles de esos están vivos?', [
        no('Todos, porque el sol y la lluvia hacen crecer', 'Ayudar a que algo viva no es estar vivo. ¿La lluvia nace, crece y muere?'),
        si('La vaca y el pasto'),
        no('Solo la vaca', 'El pasto no se mueve, pero ¿crece, se reproduce y se seca? Eso también es estar vivo.'),
      ], 'Esa diferencia tiene un nombre técnico. Mira.'),
      5: q('Una mata fabrica azúcar con la luz. Cuando una oruga se la come y se mueve, ¿qué pasa con esa energía al final?', [
        no('Se queda para siempre en la oruga', 'Tu cuerpo se calienta al hacer ejercicio. ¿De dónde sale ese calor?'),
        si('Buena parte sale como calor'),
        no('Vuelve a la planta por el suelo', 'Lo que vuelve al suelo es materia, como el abono. La energía, ¿se puede volver a usar como luz?'),
      ], 'Recuerda cómo entra y cómo sale.'),
      7: q('Las plantas no comen a nadie. ¿De dónde sacan la energía para vivir?', [
        no('Del suelo, por las raíces', 'Del suelo toman agua y minerales, que no traen energía. Una mata en un cuarto oscuro, ¿crece?'),
        si('De la luz del Sol'),
        no('Del agua que absorben', 'El agua es una materia prima, no combustible. ¿Qué le falta a una mata regada pero sin luz?'),
      ], 'Con eso ya sabes quién fabrica la comida. Mira los tres papeles.'),
      9: q('Pasto → saltamontes → sapo. ¿Qué quiere decir la flecha entre el saltamontes y el sapo?', [
        no('Que el saltamontes ataca al sapo', 'Un saltamontes no caza sapos. La flecha no es una lanza: ¿qué viaja del uno al otro?'),
        si('Que el sapo se come al saltamontes'),
        no('Que los dos comen lo mismo', 'Si comieran lo mismo, las flechas saldrían del pasto hacia cada uno. Mira de dónde sale esta.'),
      ], 'La flecha sigue el camino de la comida.'),
      10: { antes: [{ solo: 'cero', di: 'Empieza siempre por quien usa la luz: ese es el productor. Luego cuenta: el que se lo come es primario, y el siguiente, secundario.' }] },
      11: q('Algas → bocachico → bagre. ¿Qué nivel ocupa el bagre?', [
        no('Consumidor primario', 'Primario es quien come productores. ¿El bagre come algas o come peces que comieron algas?'),
        si('Consumidor secundario'),
        no('Productor', 'Productor es quien fabrica su comida con luz. ¿El bagre hace eso?'),
      ], 'Cuenta las flechas desde el productor.'),
      13: {
        antes: [{ elige: 'Las plantas de un potrero guardan 20 000 unidades de energía. ¿Cuánto crees que pasa a los animales que se las comen?', opciones: [
          no('Las 20 000 completas', 'Si pasara todo, arriba habría tanta energía como abajo. ¿Hay tantas águilas como matas de pasto?'),
          no('La mitad, 10 000', 'Es menos de lo que imaginas: los animales gastan muchísimo en vivir. Piensa en una porción mucho más chica.'),
          si('Cerca de 2 000'),
        ], bien: 'Míralo nivel por nivel.' }],
        despues: [{ vamos: 13, otra: 'Es como pasar agua con las manos de persona a persona en una fila: en cada mano se riega casi toda, y al final llegan unas gotas.' }],
      },
      14: { pistas: ['Quitar un cero es dividir entre 10.', 'Hazlo dos veces seguidas: una para cada paso.'] },
      17: {
        antes: [{ elige: 'Un grillo come 100 kJ de pasto. ¿A dónde se va la mayor parte de esa energía?', opciones: [
          no('Se vuelve carne nueva del grillo', 'Si casi todo fuera carne, el grillo crecería como un globo con cada comida. ¿Qué hace todo el día?'),
          si('Sale como calor al vivir y moverse'),
          no('Se la pasa entera a la rana', 'La rana solo se come lo que quedó en el cuerpo del grillo. ¿Qué gastó él antes?'),
        ], bien: 'Sigue los 100 kJ en la figura.' }],
        despues: [{ vamos: 17, otra: 'Piensa en tu sueldo: la mayor parte se va en gastos del mes, otra parte se pierde, y solo un poquito queda ahorrado. Eso ahorrado es lo que hereda el siguiente.' }],
      },
      18: { pistas: ['Lo que comió tiene que repartirse completo entre las tres partes.', 'Resta del total lo que se fue como calor y lo que botó.'] },
      19: q('El carbono de una hoja seca y la energía de su azúcar, ¿se portan igual en la cadena?', [
        no('Sí, los dos se pierden como calor', 'El carbono es materia: no se convierte en calor y desaparece. ¿Qué hacen los hongos con la hoja seca?'),
        no('Sí, los dos dan vueltas sin parar', 'El calor que sale de un animal no vuelve a ser luz para la planta. Una de las dos no regresa.'),
        si('No: la materia vuelve y la energía se va'),
      ], 'Mira el camino de cada una.'),
      21: q('Pasto → saltamontes → sapo → culebra. Una enfermedad acaba con los sapos. ¿Qué pasa con los saltamontes?', [
        no('Bajan, porque la cadena se daña', 'Piensa en quién se los comía. Si ese cazador desaparece, ¿hay más o menos saltamontes?'),
        si('Aumentan'),
        no('No cambian: no les tocaron nada', 'No les tocaron a ellos, pero sí a quien los comía. En una cadena todo está amarrado.'),
      ], 'Mira cómo se mueve toda la fila.'),
      23: q('Un ratón come pasto y también come grillos. ¿Cuántos niveles de la cadena ocupa?', [
        no('Uno solo: cada animal tiene su nivel', 'El nivel depende de lo que come. ¿Comer pasto y comer grillos lo pone en el mismo escalón?'),
        si('Dos'),
        no('Ninguno: rompe la cadena', 'No rompe nada: solo cruza cadenas. Piensa en qué escalón queda con cada comida.'),
      ], 'Cuando se cruzan las cadenas, sale una red.'),
      24: { antes: [{ solo: 'cero', di: 'Mira cada comida por separado: ¿el pasto es productor o consumidor? ¿Y el grillo? El ratón queda un escalón arriba de cada una.' }] },
      25: { pistas: ['Busca quién se come a los grillos.', 'Ese cazador también es comida de la culebra, pero no del gavilán.'] },
      27: {
        antes: [{ elige: 'Un hato pasa de 20 a 30 venados y otro de 60 a 75. ¿Cuál creció más en porcentaje?', opciones: [
          no('El de 60 a 75, porque subió 15', 'Subir 15 es más cantidad, sí. Pero 15 frente a 60, ¿es mucho o poco comparado con 10 frente a 20?'),
          si('El de 20 a 30'),
          no('Crecieron igual: los dos subieron', 'Los dos subieron, pero no lo mismo comparado con lo que tenían. Mira qué fracción de lo inicial subió cada uno.'),
        ], bien: 'Haz la cuenta con la figura.' }],
        despues: [{ vamos: 27, otra: 'Si tienes 2 000 pesos y te regalan 1 000, creciste mucho; si tienes un millón y te regalan 1 000, casi nada. Lo que importa es con cuánto empezaste.' }],
      },
      28: { pistas: ['El 25 % es la cuarta parte.', 'Calcula la cuarta parte de lo que había al empezar y súmasela.'] },
      29: q('Con el mismo terreno, ¿qué alimenta a más personas: sembrar papa o criar cerdos con esa papa?', [
        no('Los cerdos: la carne alimenta más', 'La carne llena, pero el cerdo gastó casi toda la energía de la papa en vivir. ¿Cuánta llega a ti?'),
        si('Comer la papa directamente'),
        no('Da igual: la energía es la misma', 'Recuerda la regla de cada paso. ¿Cuántos pasos hay en cada camino hasta ti?'),
      ], 'Mira cómo cambia de nivel la misma persona.'),
      31: q('El mercurio de la minería llega al río. ¿Dónde crees que habrá más mercurio en cada kilo?', [
        no('En las algas, porque están en el agua', 'Las algas toman un poquito. Pero una sardina come miles de algas: ¿con cuánto se queda?'),
        no('Igual en todos: está en el mismo río', 'Cada uno come a muchos del nivel de abajo. ¿Qué pasa si el mercurio no se bota del cuerpo?'),
        si('En el águila que come peces'),
      ], 'La energía se pierde, pero esta sustancia no. Mira.'),
      32: { antes: [{ solo: 'cero', di: 'Aquí sube al revés que la energía: en cada nivel la sustancia se multiplica en vez de dividirse.' }] },
      34: q('Los productores guardan 4 000 kJ. ¿Cuánto le llega al consumidor terciario?', [
        no('400 kJ', 'Esa es la parte del primero. Al terciario hay que llegar dando más pasos.'),
        no('40 kJ', 'Ese es el secundario. Cuenta otra vez cuántos pasos hay hasta el terciario.'),
        si('4 kJ'),
      ], 'Tres pasos, tres divisiones. Mira.'),
      35: { pistas: ['Cada casilla es la anterior dividida entre 10.'] },
      36: q('¿Por qué casi no hay águilas y en cambio hay muchísimo pasto?', [
        no('Porque las águilas se cazan entre ellas', 'Aun sin cazarse, serían pocas. Piensa en cuánta energía alcanza a llegar hasta arriba.'),
        si('Porque arriba llega muy poca energía'),
        no('Porque el pasto se reproduce más rápido', 'Es cierto que crece rápido, pero eso no explica por qué arriba alcanza para tan pocos. Recuerda la décima parte.'),
      ], 'Es un error muy repetido. Mira.'),
      37: q('En «grillo → rana», ¿hacia dónde va la energía?', [
        no('De la rana al grillo', 'La rana no le da nada al grillo. ¿Quién termina con la comida en la barriga?'),
        si('Del grillo a la rana'),
        no('Va y vuelve entre los dos', 'Al comer, la energía pasa en un solo sentido. ¿El grillo recupera algo?'),
      ], 'Léela como «es comido por».'),
      39: q('Pasto → grillo → rana → garza. Una fumigación mata casi todos los grillos. ¿Qué pasa primero?', [
        no('Las ranas aumentan', 'Los grillos eran la comida de las ranas. Sin comida, ¿una población crece?'),
        no('El pasto se acaba', 'Sin grillos, ¿quién se está comiendo el pasto ahora?'),
        si('Las ranas pierden su comida y bajan'),
        no('La garza aumenta', 'La garza está dos eslabones lejos. Busca primero el efecto directo, junto a los grillos.'),
      ], 'Mira cómo se descartan las demás.'),
      40: { pistas: ['Cuenta los pasos desde el fitoplancton hasta los secundarios.', 'Son dos pasos: divide entre 10 dos veces.'] },
      41: { antes: [{ solo: 'cero', di: 'Aquí vas al revés: de arriba hacia abajo. Si arriba llega la décima parte, abajo había diez veces más.' }] },
    },
    final: { elige: 'Para cerrar: en un lago, los peces grandes tienen mucho mercurio y son pocos. ¿Qué explica las dos cosas?', opciones: [
      no('Que los peces grandes viven más años', 'Vivir más ayuda a juntar, pero no explica por qué son pocos. Piensa en su lugar en la cadena.'),
      si('Que están arriba de la cadena: llega poca energía y el mercurio se concentra'),
      no('Que el mercurio los mata y por eso son pocos', 'Aun sin mercurio serían pocos. ¿Qué pasa con la energía en cada paso?'),
    ], bien: 'Energía que se pierde, materia que circula y lo que no se degrada se acumula: ya lees un ecosistema.' },
    nota: 'El 10 % por nivel es un promedio: en la realidad varía entre más o menos 5 % y 20 %. Las cadenas de las figuras son simplificadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-2.js
// Clase con tutor de icf-cn-ecosistemas-2 (la materia circula: ciclos del agua, el carbono y el nitrógeno, eutrofización y
// prueba justa). Las preguntas parten de ideas previas reales: «la planta come tierra», «lo podrido desaparece».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-2'] = {
    saludo: 'Hoy vas a seguir a los átomos: de dónde salen, a dónde van y por qué nunca se acaban. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Te comes una arepa. ¿Qué pasa con los átomos de la arepa?', [
        no('Se gastan y desaparecen', 'Si los átomos se gastaran, ¿de qué estaría hecho tu cuerpo, que creció comiendo?'),
        si('Siguen existiendo: cambian de lugar'),
        no('Se convierten en energía pura', 'La energía sale del azúcar, pero los átomos que la formaban, ¿a dónde van al respirar?'),
      ], 'Mira de qué estamos hechos.'),
      3: q('Un charco se seca al sol de la tarde. ¿Qué pasó con esa agua?', [
        no('Se acabó: dejó de existir', 'Piensa en la ropa que se seca en la cuerda: el agua no se destruye, ¿a dónde se fue?'),
        no('Se la tragó el suelo', 'Pasa también en un piso de cemento, que no traga nada. ¿Hacia dónde se fue?'),
        si('Subió al aire como vapor'),
      ], 'Sigue la vuelta completa del agua.'),
      5: q('¿Un árbol suelta agua al aire?', [
        no('No, solo la toma por la raíz', 'Si solo tomara, ¿a dónde iría toda el agua que sube por el tronco cada día?'),
        si('Sí, por las hojas, como vapor'),
        no('Solo cuando llueve encima', 'Bajo una carpa de plástico sobre una rama, aun sin lluvia, se forman gotas. ¿De dónde salen?'),
      ], 'Y eso tiene que ver con la lluvia. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Recuerda: cada árbol soltaba mucha agua como vapor por sus hojas. Piensa qué pasa con ese aporte si quedan solo matas cortas.' }] },
      7: q('El CO₂ del aire, ¿cómo entra a los seres vivos?', [
        no('Por la respiración de los animales', 'Al respirar, los animales sueltan ese gas, no lo guardan. ¿Quién lo usa para fabricar algo?'),
        si('Por la fotosíntesis de las plantas'),
        no('Por la lluvia que lo baja al suelo', 'La lluvia lleva agua, no fabrica nada con ese gas. ¿Qué proceso lo vuelve azúcar?'),
      ], 'Mira cómo va y vuelve.'),
      9: q('¿Las plantas respiran?', [
        no('No: las plantas hacen fotosíntesis en vez de respirar', 'Las células de la raíz están a oscuras y aun así viven. ¿De dónde sacan energía?'),
        no('Solo de noche', 'De día también gastan energía para vivir. ¿Por qué se detendría eso con la luz?'),
        si('Sí, siempre, como todo ser vivo'),
      ], 'Ponlos frente a frente.'),
      11: q('Un átomo de carbono está en el aire. ¿Cuál es la única forma de que entre a un ser vivo?', [
        no('Que un animal lo respire', 'El animal inhala oxígeno y suelta ese gas: no lo guarda en su cuerpo. ¿Quién sí lo atrapa?'),
        si('Que una planta lo use en la fotosíntesis'),
        no('Que caiga al suelo con la lluvia', 'Del suelo vuelve al aire, pero esa no es la puerta para entrar a lo vivo. ¿Quién fabrica con él?'),
      ], 'Síguelo en su viaje.'),
      12: { pistas: ['Mira qué flechas salen del aire.', 'Solo un ser lo atrapa directo desde ahí, con luz.'] },
      14: {
        antes: [{ elige: 'Se quema un bosque viejo. ¿Qué pasa con el carbono que guardaba en su madera?', opciones: [
          no('Se destruye con el fuego', 'El fuego cambia las cosas de forma, pero los átomos no desaparecen. ¿Qué sale del fuego?'),
          si('Vuelve al aire en muy poco tiempo'),
          no('Se queda en la ceniza', 'La ceniza pesa muchísimo menos que el bosque. ¿Dónde está el resto?'),
        ], bien: 'Mira dónde se guarda y qué tan rápido sale.' }],
        despues: [{ vamos: 14, otra: 'Es como una alcancía: el bosque ahorró moneda a moneda durante años, y quemarlo es romperla y gastar todo en una tarde.' }],
      },
      16: q('El aire tiene muchísimo nitrógeno. ¿Puede una mata tomarlo directo de ahí?', [
        no('Sí, por las hojas, como el CO₂', 'Con el CO₂ sí funciona. Pero entonces ninguna mata necesitaría abono con nitrógeno, ¿no?'),
        si('No, necesita ayuda de bacterias'),
        no('Sí, por la raíz, del aire del suelo', 'Rodeada de nitrógeno y aun así le falta. Algo tiene que convertirlo antes.'),
      ], 'Mira quién hace el trabajo.'),
      18: q('En las raíces del fríjol hay bolitas. ¿Qué crees que son?', [
        no('Una enfermedad de la raíz', 'Si fuera una plaga, la mata sufriría. Pero las que tienen bolitas crecen mejor. ¿Por qué?'),
        no('Reservas de agua de la planta', 'El agua no se guarda así en la raíz. Lo que hay adentro está vivo y trabaja.'),
        si('Casas de bacterias que le ayudan'),
      ], 'Mira lo que pasa adentro.'),
      20: {
        antes: [{ elige: 'Al río le llega mucho abono de los cultivos. ¿Qué crees que les pasa a los peces?', opciones: [
          no('Crecen más, porque hay más alimento', 'El abono alimenta a las algas, no a los peces. ¿Qué pasa cuando las algas se disparan y mueren?'),
          si('Mueren porque les falta oxígeno'),
          no('Mueren envenenados por el abono', 'El abono en esa cantidad no los envenena. Sigue la cadena: algas, descomposición y… ¿qué se gasta?'),
        ], bien: 'Mira la cadena completa.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un cuarto cerrado lleno de gente: no es que la gente sea tóxica, es que todos gastan el mismo aire y al final falta.' }],
      },
      21: { pistas: ['Las algas no mataron a los peces de una vez: hubo pasos en medio.', 'Pregúntate qué gastan las bacterias cuando descomponen.'] },
      22: q('Una planta acuática a oscuras en un tubo con indicador. ¿Qué hace con el CO₂?', [
        no('Lo toma, porque es planta', 'Para tomarlo necesita fotosíntesis. ¿Hay luz en ese tubo?'),
        si('Lo suelta, porque solo respira'),
        no('Nada: a oscuras se detiene', 'Una planta a oscuras sigue viva. ¿Qué hace todo ser vivo, de día y de noche?'),
      ], 'Compara los tres tubos.'),
      23: { antes: [{ solo: 'cero', di: 'Recuerda el código: amarillo es mucho CO₂ y azul es poco. Primero decide si el caracol suelta o toma ese gas.' }] },
      24: q('Quieres saber si el compost hace crecer más una mata. ¿Qué tiene que cambiar entre las materas?', [
        no('Todo, para ver muchas diferencias', 'Si cambias abono, agua y luz a la vez, ¿cómo sabes cuál de ellos fue la causa?'),
        si('Solo el abono'),
        no('El abono y el agua, porque van juntos', 'Si la del compost recibe más agua, quizás creció por el agua. ¿Cómo lo separarías?'),
      ], 'Así se arma una prueba justa.'),
      25: { pistas: ['Mira cuánta agua recibieron las otras dos materas.'] },
      26: {
        antes: [{ elige: 'Una mata midió 80 cm y otra 100. ¿Cuánto más alta es la de 100, en porcentaje?', opciones: [
          no('20 %', 'Veinte es la diferencia en centímetros, no el porcentaje. ¿Veinte de cuántos?'),
          no('20 de 100, o sea un quinto', 'Dividiste entre la más alta. La comparación se hace contra la de referencia, la de 80.'),
          si('25 %'),
        ], bien: 'Hazlo despacio.' }],
        despues: [{ vamos: 26, otra: 'Es como una nota que sube de 80 a 100 puntos: la pregunta es qué parte de los 80 de antes ganaste.' }],
      },
      27: { pistas: ['50 % más es sumar la mitad.', 'Saca la mitad de la altura de A y agrégasela.'] },
      28: q('Un árbol pesa toneladas. ¿De dónde sacó casi toda esa masa?', [
        no('De la tierra donde está sembrado', 'Si fuera así, al pie de cada árbol grande habría un hueco enorme. ¿Lo hay?'),
        no('Del abono que le echaron', 'Los árboles del monte nadie los abona, y crecen igual. Algo más les da la materia.'),
        si('Del aire y del agua'),
      ], 'Hace siglos alguien lo midió. Mira.'),
      29: q('Una pila de compost pesa 25 kg y semanas después 16. ¿Qué pasó con los 9 kg?', [
        no('Se destruyeron al pudrirse', 'Recuerda: los átomos no desaparecen. ¿Qué hacen hongos y bacterias al comer?'),
        si('Salieron al aire como gas y vapor'),
        no('Se hundieron en el suelo', 'Aunque la pila esté sobre cemento, igual pierde peso. ¿Hacia dónde más puede ir?'),
      ], 'Sigue los kilos que faltan.'),
      30: { pistas: ['Lo que quedó más lo que salió debe dar lo del comienzo.'] },
      31: q('Para saber si la luz hace que una planta acuática tome CO₂, ¿qué par de tubos sirve?', [
        no('Planta a la luz y caracol a oscuras', 'Ahí cambian dos cosas a la vez: la luz y el ser vivo. ¿Cuál fue la causa?'),
        no('Un solo tubo con planta a la luz', 'Sin otro tubo, ¿con qué comparas el color?'),
        si('Misma planta, uno a la luz y otro a oscuras'),
      ], 'Mira cómo caen las demás.'),
      32: { antes: [{ solo: 'cero', di: 'Fíjate qué tienen de especial las raíces de la arveja. Ya lo viste con el fríjol.' }] },
    },
    final: { elige: 'Para cerrar: un tronco caído en la selva desaparece en unos años. ¿Qué pasó con su carbono?', opciones: [
      no('Se destruyó con el tiempo', 'Ya viste que la materia no se destruye. ¿Quién se alimentó del tronco?'),
      si('Los descomponedores lo devolvieron al aire y al suelo'),
      no('Se volvió energía y se fue como calor', 'La energía sí se va como calor, pero los átomos de carbono no. ¿Dónde quedan?'),
    ], bien: 'Agua, carbono y nitrógeno dan la vuelta: la materia circula y no se pierde.' },
    nota: 'El experimento del sauce es real y se simplificó. El indicador de los tubos es como el azul de bromotimol; los colores varían según el indicador.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-3.js
// Clase con tutor de icf-cn-ecosistemas-3 (relaciones entre especies, presa y depredador, capacidad de carga, invasoras).
// Las predicciones salen del parque, la finca y el río; los errores son ideas previas reales («todo el que vive encima es parásito»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-3'] = {
    saludo: 'Hoy vas a entender cómo se ayudan, se estorban y se comen las especies, y por qué ninguna población crece para siempre. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un ave hace su nido en un árbol. Para entender esa relación, ¿qué conviene preguntar?', [
        no('Cuál de los dos es más grande', 'El tamaño no dice si se ayudan o se estorban. ¿Qué le cambia a cada uno vivir así?'),
        si('Qué gana o pierde cada uno'),
        no('Cuál llegó primero al lugar', 'El orden de llegada no cambia la relación. Piensa en lo que le pasa a cada uno.'),
      ], 'Mira cómo se anota.'),
      3: q('Todas las vacas de una finca, juntas, ¿qué forman?', [
        no('Una especie', 'La especie es el tipo de ser, esté donde esté. Aquí hablamos de las vacas de un lugar.'),
        si('Una población'),
        no('Una comunidad', 'La comunidad junta a vacas, pasto, garzas y todo lo vivo. ¿Aquí hay más de una clase?'),
      ], 'Tres palabras que el examen usa sin explicar.'),
      5: q('Las abejas toman néctar de las flores y les llevan el polen. ¿A quién le va mejor?', [
        no('Solo a la abeja: ella se lleva el néctar', 'La flor también necesita algo que ella sola no puede hacer. ¿Quién mueve su polen?'),
        no('Solo a la flor: le regalan el viaje del polen', 'La abeja no trabaja gratis. ¿Qué se lleva a cambio?'),
        si('A las dos'),
      ], 'Hay cinco combinaciones. Mira.'),
      7: {
        antes: [{ elige: 'La garrapata chupa sangre de una res. ¿Por qué casi nunca la mata?', opciones: [
          no('Porque es muy pequeña para hacerle daño', 'Sí le hace daño: le quita sangre. Piensa en qué le pasaría a la garrapata si la res muriera.'),
          si('Porque necesita a la res viva'),
          no('Porque la res se defiende', 'Una res no se quita las garrapatas sola. ¿A quién le conviene que siga viva?'),
        ], bien: 'Mira tres relaciones de cerca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un inquilino: si te ayuda con la casa, ganan los dos; si no molesta, te da igual; si no paga y se come tu mercado, pierdes tú.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Pregunta por separado: ¿qué gana la rémora? ¿Y al tiburón le quitan algo o no se entera?' }] },
      10: q('El gavilán caza de día y la lechuza de noche, pero comen los mismos ratones. ¿Les afecta convivir?', [
        no('No: nunca se encuentran', 'No se ven, pero el ratón que atrapa uno ya no lo come el otro. ¿Eso no les afecta?'),
        si('Sí, los dos pierden comida'),
        no('Sí, se ayudan a controlar los ratones', 'Los dos cazan, sí, pero entre más caza uno, menos le queda al otro.'),
      ], 'Competir no es pelear. Mira.'),
      12: q('Un año hay muchísimos conejos. ¿Qué crees que pasa con los zorros después?', [
        no('Bajan, porque los conejos los superan', 'Los conejos no atacan zorros. ¿Qué significan tantos conejos para quien se los come?'),
        si('Suben, un tiempo después'),
        no('No cambian', 'Con tanta comida, ¿crían igual que en un año de escasez?'),
      ], 'Mira el vaivén.'),
      14: {
        antes: [{ elige: 'En la gráfica, los ratones llegan a su punto más alto en el año 3. ¿Cuándo crees que llegan los gavilanes al suyo?', opciones: [
          no('También en el año 3', 'Los gavilanes necesitan tiempo para criar con esa comida. ¿Crecen al mismo tiempo?'),
          no('Antes, en el año 1', 'Sin muchos ratones todavía, ¿con qué comida subirían los gavilanes?'),
          si('Varios años después'),
        ], bien: 'Léela año por año.' }],
        despues: [{ vamos: 14, otra: 'Es como un restaurante nuevo y la clientela: primero hay comida de sobra, después llega la gente, se acaba la comida y la gente se va.' }],
      },
      15: { pistas: ['Mira la curva de los gavilanes, no la de los ratones.', 'Avanza año por año y busca el momento en que deja de subir.'] },
      17: q('Un bosque sostiene 3 monos por hectárea y tiene 20 hectáreas. ¿Cuántos monos puede mantener?', [
        no('23', 'Sumar mezcla monos con hectáreas. Si cada hectárea da para 3, ¿cuántos grupos de 3 hay?'),
        si('60'),
        no('Los que nazcan: no hay límite', 'Cada hectárea tiene comida para unos pocos. Con más monos, ¿alcanza?'),
      ], 'Mira qué pasa si se pasan.'),
      19: q('Sueltas 10 chigüiros en una sabana. ¿Cómo crees que crece la población con los años?', [
        no('Sube sin parar', 'El pasto y el agua del lugar no aumentan. ¿Qué pasa cuando ya no alcanzan para todos?'),
        si('Sube y luego se queda cerca de un tope'),
        no('Se queda siempre en 10', 'Si hay comida de sobra, nacen más de los que mueren. ¿Se quedan quietos?'),
      ], 'Cuéntalos año por año.'),
      20: { pistas: ['Fíjate en la línea punteada: es el tope.'] },
      21: {
        antes: [{ elige: 'Alguien suelta el pez león en el Caribe, donde nadie lo come. ¿Qué pasa con los peces de aquí?', opciones: [
          no('Nada: hay espacio para todos', 'El pez león come peces pequeños sin parar. ¿Los de aquí saben huir de él?'),
          si('Bajan, mientras el pez león se multiplica'),
          no('Aprenden a comérselo pronto', 'Eso tarda muchísimo. Mientras tanto, ¿quién frena al recién llegado?'),
        ], bien: 'Mira qué hace a una especie invasora.' }],
        despues: [{ vamos: 21, otra: 'Es como un jugador que entra a un partido donde nadie lo puede marcar: hace todos los goles y los demás quedan por fuera.' }],
      },
      22: { pistas: ['Compara los dos números de abajo, año por año.'] },
      23: q('Desaparecen las abejas de una región de cultivos de fruta. ¿A quién afecta?', [
        no('Solo a las abejas', 'Las flores necesitaban a alguien que les llevara el polen. Sin él, ¿hay frutos?'),
        no('A nadie más: el viento poliniza', 'Algunas plantas sí usan el viento, pero muchas frutas dependen de animales. ¿Qué les pasa?'),
        si('A las plantas, sus frutos y a quien los cosecha'),
      ], 'Una relación sostiene a otras.'),
      25: q('En una red, desaparece el gavilán, que comía ratones y culebras. ¿Qué pasa primero?', [
        no('Bajan los ratones y las culebras', 'El gavilán los cazaba. Sin cazador, ¿tienen más o menos peligro?'),
        si('Suben los ratones y las culebras'),
        no('Nada cambia: hay otras especies', 'Mira sus vecinos directos: quiénes eran su comida. Algo les cambió.'),
      ], 'Empieza siempre por los vecinos.'),
      27: { antes: [{ solo: 'cero', di: 'Busca qué come la rana. Si tiene una sola comida, quitarla la deja sin nada.' }] },
      28: q('Una sabana de 12 hectáreas tiene pasto para 3 chigüiros por hectárea. Hay 44. ¿Cuántos sobran?', [
        no('Ninguno: cabe uno por hectárea de más', 'Primero calcula cuántos caben en total y compáralos con los 44.'),
        no('32', 'Restaste 12 de 44, pero 12 son hectáreas, no chigüiros. ¿Cuántos caben en todas?'),
        si('8'),
      ], 'Hazlo paso a paso.'),
      29: { pistas: ['Cada hectárea da para un grupo de 3.'] },
      30: q('Las barbas de viejo cuelgan de las ramas de un árbol. ¿Qué relación crees que tienen con él?', [
        no('Parasitismo: le chupan la savia', 'Mira si tienen raíces metidas en el árbol. ¿De dónde toman el agua?'),
        si('Comensalismo: solo lo usan de apoyo'),
        no('Mutualismo: le dan sombra al árbol', 'El árbol no necesita sombra en sus ramas. ¿Qué gana el árbol realmente?'),
      ], 'Antes de decir parásito, pregunta qué pierde el otro.'),
      31: q('Se quitan todos los gavilanes de una reserva. ¿Qué crees que les pasa a los ratones a la larga?', [
        no('Les va bien para siempre', 'Crecen, sí. Pero el pasto del lugar es el mismo. ¿Hasta dónde pueden llegar?'),
        no('Desaparecen', 'Sin cazador, ¿por qué desaparecerían? Piensa en qué los frena ahora.'),
        si('Llegan al tope y los frena el hambre'),
      ], 'El depredador no es el malo. Mira.'),
      33: q('Dos escarabajos comen semillas. Solos, cada uno llega a 300. Juntos, uno llega a 250 y el otro a 40. ¿Qué relación es?', [
        no('Mutualismo: viven juntos', 'Vivir en el mismo lugar no es ayudarse. ¿Les fue mejor o peor que solos?'),
        no('Depredación: uno se come al otro', 'Los dos comen semillas. Nada dice que uno coma escarabajos.'),
        si('Competencia'),
        no('Comensalismo: a uno le da igual', 'Compara a cada uno solo y acompañado: ¿a alguno le dio igual?'),
      ], 'Mira cómo caen las demás.'),
    },
    final: { elige: 'Para cerrar: llegan unos caracoles de otro país a un humedal. Comen las mismas plantas que los locales y nadie se los come. ¿Qué es lo más probable?', opciones: [
      no('Conviven sin problema', 'Comen lo mismo y la comida es limitada. ¿Quién tiene la ventaja si a uno nadie lo frena?'),
      si('Los forasteros crecen y desplazan a los locales'),
      no('Los locales se los comen', 'Los locales comen plantas, no caracoles. ¿Quién frena al recién llegado?'),
    ], bien: 'Quién gana y quién pierde, el tope del lugar y los vecinos en la red: ya lees un ecosistema vivo.' },
    nota: 'Las curvas de presa y depredador son un modelo: en la naturaleza los ciclos son menos regulares. La capacidad de carga también cambia con las lluvias y las estaciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-electrico-2.js
// Clase con tutor de icf-cn-electrico-2 (carga eléctrica, frotamiento, Coulomb, imanes, electroimán, inducción y generador). Las
// predicciones salen de la peinilla, el globo, la brújula y la represa; los errores son las ideas previas típicas: «frotar crea
// carga», «al doble de distancia, la mitad», «un imán quieto da corriente» y «el imán atrae todo metal».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-2'] = {
    saludo: 'Hoy vas a entender por qué una peinilla levanta papelitos, cómo una grúa levanta chatarra y de dónde sale la luz de tu casa. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un átomo neutro pierde un electrón. ¿Con qué carga queda?', [
        no('Negativa: perdió algo', 'Perdió un negativo, no un positivo. Si te quitan una deuda, ¿quedas debiendo más o menos?'),
        si('Positiva'),
        no('Sigue neutro', 'Antes estaban empatados positivos y negativos. Si se va uno de un solo lado, ¿sigue el empate?'),
      ]),
      2: { antes: [{ solo: 'cero', di: 'Carga es protones menos electrones. Para −2, tiene que haber dos electrones más que protones.' }] },
      3: q('Frotas una peinilla en tu pelo y la acercas a unos papelitos sueltos. ¿Qué pasa?', [
        no('Nada: el papel no tiene carga', 'El papel es neutro, pero tiene cargas adentro que pueden moverse un poquito. ¿Qué harían?'),
        si('Los papelitos saltan hacia la peinilla'),
        no('Los papelitos se alejan', 'Seguro lo has visto: se pegan a la peinilla. Piensa por qué.'),
      ]),
      4: { pistas: ['Las dos quedaron con el mismo signo.'] },
      5: q('Frotas un globo con un paño de lana y el globo queda negativo. ¿Y la lana?', [
        no('Queda neutra', 'Los electrones que llegaron al globo salieron de algún lado. ¿De dónde?'),
        no('También negativa', 'Si las dos ganaran electrones, ¿de dónde salieron? La carga no se fabrica.'),
        si('Positiva, en la misma cantidad'),
      ], 'No se crea carga: cambia de dueño.'),
      6: { pistas: ['Al trapo le faltan los 5 electrones que se fueron.'] },
      7: {
        antes: [{ elige: 'Un globo negativo atrae un papelito neutro. ¿Cómo puede atraer algo que no tiene carga?', opciones: [
          no('Le pasa electrones desde lejos', 'Si le pasara electrones, el papel quedaría negativo y se repelerían. ¿Qué otra cosa puede pasar?'),
          si('Las cargas del papel se acomodan'),
          no('Es magnetismo, no electricidad', 'Un globo de caucho no es imán. Lo que hizo fue frotarse.'),
        ], bien: 'Mira cómo se acomodan.' }],
        despues: [{ vamos: 7, otra: 'Es como un salón donde entra alguien famoso: nadie entra ni sale, pero los fans se corren hacia la puerta y los que no lo quieren ver, al fondo.' }],
      },
      8: { pistas: ['Lo negativo busca a lo positivo.'] },
      9: q('Dos cargas se atraen. Las alejas. ¿Qué pasa con la fuerza?', [
        no('Crece, porque tienen más espacio', 'Piensa en dos imanes: ¿se sienten más cuando los acercas o cuando los alejas?'),
        si('Baja'),
        no('No cambia: las cargas son las mismas', 'Las cargas son las mismas, sí, pero la distancia también cuenta.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Dos cambios, uno a la vez: la distancia al doble divide entre 2 por 2; la carga al triple multiplica por 3, sin cuadrado.' }] },
      11: {
        antes: [{ elige: 'Dos cargas se atraen con fuerza 720. Las pones al doble de distancia. ¿Qué fuerza queda?', opciones: [
          no('360: la mitad', 'Con la distancia no basta dividir entre 2. La fuerza cae más rápido: ¿entre cuánto?'),
          si('180'),
          no('1 440: el doble', 'Alejarlas no puede aumentar la fuerza. Revisa hacia dónde va la cuenta.'),
        ], bien: 'Mira cómo cae con 3 y con 4 veces la distancia.' }],
        despues: [{ vamos: 11, otra: 'Es como la luz de una linterna en la pared: al doble de distancia, la mancha cubre cuatro veces más área y cada parte queda cuatro veces más oscura.' }],
      },
      12: { pistas: ['La novena parte es dividir entre 3 por 3.'] },
      13: q('Una carga se triplica y la distancia queda igual. ¿Qué le pasa a la fuerza de 720?', [
        no('Se multiplica por 9', 'El cuadrado es solo para la distancia. La carga cuenta tal cual.'),
        si('Se triplica'),
        no('No cambia', 'Más carga es más empuje. Si una de las dos crece, ¿la fuerza se queda quieta?'),
      ], 'Y con dos cambios, uno a la vez.'),
      14: { pistas: ['Al doble de distancia la fuerza queda en la cuarta parte.', '360 es la mitad de 720: combina un cambio de carga con uno de distancia.'] },
      15: q('Partes un imán de barra por la mitad. ¿Qué te queda?', [
        no('Un polo norte suelto y un polo sur suelto', 'Si así fuera, podrías tener un imán de un solo polo. Nadie ha logrado eso. ¿Qué tendría cada trozo?'),
        si('Dos imanes completos, cada uno con dos polos'),
        no('Dos pedazos que ya no son imanes', 'El magnetismo está en todo el material, no en las puntas. ¿Por qué se perdería al partirlo?'),
      ]),
      16: { pistas: ['Las latas de aluminio y las monedas de cobre no se pegan.'] },
      17: q('Pones una brújula cerca de un imán. ¿Qué hace la aguja?', [
        no('Sigue apuntando al norte de la Tierra', 'El imán está mucho más cerca que el polo de la Tierra. ¿A cuál le hará caso?'),
        si('Gira y se alinea con el campo del imán'),
        no('Se queda quieta', 'La aguja también es un imán. ¿Dos imanes cerca se ignoran?'),
      ]),
      18: { pistas: ['Afuera del imán el campo va de N a S: sigue esa dirección por encima del centro.'] },
      19: q('Enrollas un cable en un clavo y le pasas corriente. ¿Qué le pasa al clavo?', [
        no('Se calienta y nada más', 'Algo se calienta, sí, pero acércale unos clips. ¿Qué crees que hacen?'),
        si('Se vuelve imán'),
        no('Nada: el clavo no está en el circuito', 'La corriente no pasa por el clavo, pero el clavo está dentro de algo que la corriente produce.'),
      ]),
      21: q('Un electroimán levanta clips. Abres el interruptor. ¿Qué pasa?', [
        no('Sigue levantándolos: ya quedó imantado', 'El clavo de hierro dulce casi no guarda el magnetismo. ¿Qué lo mantenía como imán?'),
        si('Los clips caen'),
        no('Los lanza lejos', 'Sin corriente no hay fuerza que empuje. Solo deja de atraer.'),
      ], 'Un imán con interruptor. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Dos cosas: el interruptor cerrado, para que haya corriente, y el número de vueltas, que decide cuántos clips levanta.' }] },
      23: {
        antes: [{ elige: 'Dentro de una bobina con un bombillo, sin pila, dejas un imán muy fuerte quieto. ¿Prende?', opciones: [
          no('Sí, porque el imán es fuerte', 'La fuerza del imán ayuda solo cuando hay algo más. ¿Qué tiene que pasar con el campo?'),
          si('No: hace falta que algo cambie'),
          no('Sí, pero solo un ratico', 'Quieto, el campo no cambia nunca. ¿Por qué empezaría a prender?'),
        ], bien: 'Mira qué pasa al moverlo.' }],
        despues: [{ vamos: 23, otra: 'Es como un columpio: tenerlo quieto en alto no lo mueve; hay que empujarlo una y otra vez. La corriente aparece solo mientras el campo se mueve.' }],
      },
      24: { pistas: ['Fuerte o no, quieto no sirve.'] },
      25: q('En una hidroeléctrica, ¿qué mueve al imán del generador?', [
        no('La electricidad de la represa', 'La electricidad es lo que sale, no lo que entra. ¿Qué se mueve antes?'),
        si('Una turbina que gira con el agua'),
        no('Un motor con pilas gigantes', 'Si usara pilas, gastaría más energía de la que da. ¿Qué tiene de sobra una represa?'),
      ]),
      26: { pistas: ['Más rápido y más fuerte: los dos mandos al tope.'] },
      27: q('El polo norte de una brújula apunta al norte de la Tierra. ¿Qué polo magnético hay cerca del norte geográfico?', [
        no('Un polo norte', 'Polos iguales se rechazan. Si allá hubiera un norte, ¿la aguja se acercaría?'),
        si('Un polo sur'),
        no('Ninguno: la Tierra no es imán', 'Entonces la brújula no tendría por qué apuntar siempre igual. Algo la orienta.'),
      ]),
      28: { pistas: ['N con N se rechazan.'] },
      29: q('Una lata de aluminio, ¿se pega a un imán?', [
        no('Sí: es de metal', 'No todos los metales se comportan igual frente a un imán. ¿Has visto una lata pegada a la nevera?'),
        si('No'),
        no('Solo si el imán es muy fuerte', 'Un imán común ni se inmuta con el aluminio. El asunto no es la fuerza sino el material.'),
      ], 'Esa y otras dos ideas engañan.'),
      31: q('Una peinilla levanta 2 papelitos con 5 frotes, 4 con 10 y 8 con 20. ¿Qué conclusión tiene evidencia?', [
        no('La electricidad de la peinilla nunca se acaba', 'Eso va mucho más allá de lo medido. ¿Se midió cuánto dura?'),
        si('Con más frotes levanta más papelitos'),
        no('Con plástico pasaría igual', 'Solo se probó una peinilla. ¿Se puede hablar de otros materiales?'),
      ]),
      32: { pistas: ['Cambia solo la humedad y deja igual los frotes, la peinilla y el papel.'] },
    },
    final: { elige: 'Para cerrar: el dinamo de una bicicleta prende la luz solo mientras pedaleas. ¿Por qué?', opciones: [
      no('Porque guarda la carga del pedaleo', 'Si la guardara, la luz seguiría prendida al parar. ¿Pasa eso?'),
      no('Porque frota la rueda y la carga', 'Frotar da cargas quietas, no una corriente que siga. Aquí gira un imán.'),
      si('Porque el imán gira y el campo cambia'),
    ], bien: 'Cargas que se mudan, fuerzas que caen con la distancia y campos que cambian: así funciona la electricidad.' },
    nota: 'En la figura las fuerzas van en números sin unidades para ver la proporción. En la Tierra, el polo magnético no coincide exactamente con el polo geográfico.',
  };
})();
;
//#archivo js/tutor-icf-cn-energia-1.js
// Clase con tutor de icf-cn-energia-1 (energía potencial y cinética, conservación, roce y calor, el cuadrado de la rapidez).
// Predicciones con cosas de la casa y de la calle: la matera que cae, el columpio que se frena, el carro que necesita frenar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-1'] = {
    saludo: 'Hoy vas a entender a dónde va la energía cuando algo cae, rueda o se frena, y por qué ir el doble de rápido es mucho más peligroso. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pila prende un bombillo hasta que se agota. ¿Qué pasó con la energía de la pila?', [
        no('Se acabó: dejó de existir', 'El bombillo alumbró y se calentó. ¿De dónde salieron esa luz y ese calor?'),
        si('Se volvió luz y calor'),
        no('Se quedó guardada en el bombillo', 'Si se quedara ahí, podrías usar el bombillo como pila. ¿Puedes?'),
      ], 'Mira qué hace la energía en la casa.'),
      3: q('Subir una manzana de unos 100 gramos un metro pide 1 julio. ¿Cuántos milijulios son medio julio?', [
        no('5 milijulios', '«Mili» es la milésima parte. ¿Cuántas milésimas caben en un julio entero?'),
        no('50 milijulios', 'Si un julio fueran 100 milijulios, sería «centi». Mili divide entre mil.'),
        si('500 milijulios'),
      ], 'Mira las unidades antes de comparar datos.'),
      5: q('Una bola quieta arriba de una pista sin roce empieza a bajar. ¿Qué pasa con su energía total?', [
        no('Aumenta, porque va cada vez más rápido', 'Gana rapidez, sí, pero también pierde algo. ¿Qué le pasa a su altura?'),
        no('Disminuye, porque baja de altura', 'Pierde altura, sí, pero gana algo a cambio. ¿Qué le pasa a su rapidez?'),
        si('Se queda igual'),
      ], 'Mira cómo se pasa de una forma a otra.'),
      7: { pistas: ['Las dos barras tienen que quedar del mismo tamaño.', 'Si se reparten mitad y mitad, ¿a qué altura le queda la mitad de la potencial?'] },
      8: q('Una caja de 4 kg está a 2 m del piso. ¿Cuánta energía potencial guarda?', [
        no('6 julios', 'Sumaste masa y altura. La energía crece multiplicando: más masa y más altura juntas.'),
        si('80 julios'),
        no('8 julios', 'Te faltó la jalada de la Tierra sobre cada kilo. ¿Cuántos newtons por kilo eran?'),
      ], 'Mira cada letra de la fórmula.'),
      9: { pistas: ['Cada metro de altura le da a la maleta 5 por 10 julios.'] },
      11: {
        antes: [{ elige: 'Un balón de 0.4 kg va a 10 m/s. ¿Cuánta energía cinética lleva?', opciones: [
          no('4 julios', 'Multiplicaste masa por rapidez una sola vez. La rapidez entra dos veces en la cuenta.'),
          no('40 julios', 'Vas bien con la rapidez, pero falta el último paso de la fórmula: ¿qué parte se toma?'),
          si('20 julios'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en recibir un balonazo: uno lento casi no duele, pero uno rápido duele muchísimo más que el doble. La rapidez pesa más que la masa.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Primero la mitad de la masa: la mitad de 4 es 2. Luego busca qué número por sí mismo, multiplicado por 2, da 50.' }] },
      13: q('Un columpio se va frenando solo. ¿A dónde se va su energía?', [
        no('Desaparece poco a poco', 'La energía no desaparece. Toca la cadena del columpio después de un rato: ¿está igual?'),
        si('Pasa a calor por el roce'),
        no('Se queda en el columpio para después', 'Si estuviera guardada, el columpio volvería a moverse solo. ¿Lo hace?'),
      ], 'Mira qué hace el roce.'),
      15: {
        antes: [{ elige: 'Un carro con 200 J baja por una pista áspera. ¿Con cuánta cinética llega abajo?', opciones: [
          no('Con los 200 J completos', 'Eso pasaría sin roce. Aquí la pista y las ruedas se calientan: ¿de dónde sale ese calor?'),
          si('Con menos de 200 J'),
          no('Con más de 200 J, porque bajó rápido', 'Nada le dio energía extra en el camino. ¿De dónde saldría?'),
        ], bien: 'Mira las tres barras.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar con un billete y recibir vueltas: la plata no desaparece, se reparte. Una parte queda en tu bolsillo y otra se fue al calor.' }],
      },
      16: { pistas: ['Lo que no llega como cinética se volvió calor.', 'Calcula cuánto calor hace falta y mira cómo cambia con el roce.'] },
      17: {
        antes: [{ elige: 'Un carro va al doble de velocidad. ¿Cuánta energía cinética lleva comparada con antes?', opciones: [
          no('El doble', 'Así funciona con la masa. Pero la rapidez entra dos veces en la cuenta.'),
          si('Cuatro veces'),
          no('La misma: es el mismo carro', 'Si el carro no cambió, la masa es igual, pero la rapidez sí cambió. ¿Pesa en la energía?'),
        ], bien: 'Mira cómo crece.' }],
        despues: [{ vamos: 17, otra: 'Piensa en un cuadrado de baldosas: si cada lado mide el doble, el piso no tiene el doble de baldosas sino cuatro veces más.' }],
      },
      18: { pistas: ['Primero mira cuántas veces cabe 20 en 80.', 'Ese número, por sí mismo, da cuánto crece la energía.'] },
      20: q('Una matera de 4 kg cae desde 1.8 m y guarda 72 J arriba. Abajo, sin roce, ¿cuánta cinética tiene?', [
        no('Menos, porque perdió altura', 'Perdió altura, sí. Pero sin roce, ¿a dónde se fue esa energía potencial?'),
        si('Los mismos 72 J'),
        no('Nada, porque ya llegó al piso', 'Justo antes de tocar el piso va a toda velocidad. ¿Eso es tener cero?'),
      ], 'Con eso se despeja la rapidez.'),
      21: { pistas: ['Primero calcula la energía arriba.', 'Con la mitad de la masa igual a 1, v por v es igual a esa energía.'] },
      22: q('Una patinadora baja por una rampa en U sin roce. ¿Dónde va más rápido?', [
        no('Arriba, donde empezó', 'Arriba está quieta. Su energía allí, ¿es de movimiento o de altura?'),
        si('Abajo, en el punto más bajo'),
        no('Igual en todas partes', 'Sube y baja, y su altura cambia. Si su potencial cambia, ¿su cinética se queda quieta?'),
      ], 'Mira cómo se reparte.'),
      24: {
        antes: [{ elige: 'Una bola de 1 kg y una de 2 kg se sueltan desde la misma altura, sin roce. ¿Cuál llega más rápido?', opciones: [
          no('La de 2 kg, porque pesa más', 'Guarda el doble de energía, sí, pero también tiene el doble de masa que mover.'),
          no('La de 1 kg, porque es más liviana', 'Lo liviano no la acelera más en el vacío. Piensa en la cuenta de las dos energías.'),
          si('Llegan igual de rápido'),
        ], bien: 'Míralo con tres bolas.' }],
        despues: [{ vamos: 24, otra: 'Dos niños bajan por el mismo rodadero sin roce: uno pesado y uno liviano. El pesado trae más energía, pero también tiene más que mover. Llegan a la par.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Recuerda las dos primeras bolas: misma altura y distinta masa. ¿Qué pasó con su rapidez al llegar?' }] },
      26: q('Un balón rebota cada vez más bajito. ¿Su energía se gastó?', [
        no('Sí, se gastó y desapareció', 'En cada golpe se oye un ruido y el piso se calienta un poquito. ¿De dónde salió eso?'),
        si('No: se volvió calor y sonido'),
        no('No: sigue toda en el balón', 'Si siguiera toda en el balón, rebotaría igual de alto. ¿Lo hace?'),
      ], 'Hay tres errores muy comunes. Mira.'),
      27: { pistas: ['La rapidez se duplicó. ¿Por cuánto se multiplica la energía?', 'Los frenos tienen que volver calor esa energía: la distancia crece igual.'] },
      28: q('Una pelota se suelta desde 4 m sin roce y arriba tiene 20 J. A la mitad del camino, ¿cuánto suman potencial y cinética?', [
        no('10 J: ya gastó la mitad', 'Perdió la mitad de su altura, sí. Pero sin roce, esa energía no se gastó: ¿en qué se volvió?'),
        si('20 J'),
        no('40 J: se suman las dos de arriba', 'Arriba la cinética era cero. Lo que una gana, la otra lo pierde.'),
      ], 'Mira cómo se descartan las tablas.'),
      30: { antes: [{ solo: 'cero', di: 'Primero la potencial con masa por 10 por altura. Lo que no llegó como cinética se volvió calor.' }] },
    },
    final: { elige: 'Para cerrar: dejas caer un huevo desde un segundo piso y otro desde el doble de altura. ¿Qué pasa con el segundo?', opciones: [
      no('Llega al doble de rapidez', 'Doble altura da doble energía, pero la rapidez entra dos veces. ¿Crece igual?'),
      si('Llega con el doble de energía, y algo más rápido'),
      no('Llega igual, porque es el mismo huevo', 'Mismo huevo, pero distinta altura. ¿Cambia la energía que guarda arriba?'),
    ], bien: 'Potencial, cinética, roce y el cuadrado de la rapidez: ya sigues la energía de punta a punta.' },
    nota: 'Se usa g = 10 en vez de 9.8 para que las cuentas salgan limpias. Las pistas sin roce son un ideal: en la vida real siempre algo pasa a calor.',
  };
})();
;
//#archivo js/tutor-icf-cn-energia-2.js
// Clase con tutor de icf-cn-energia-2 (temperatura y calor, equilibrio térmico, conducción, convección y radiación,
// aislantes, calor específico, mezclas). Los errores son ideas previas reales: «el frío entra», «la lana da calor».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-2'] = {
    saludo: 'Hoy vas a entender por qué el tinto se enfría, por qué una reja de metal se siente fría y por qué el termo sirve para frío y para caliente. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un tinto caliente se deja en la mesa. ¿Por qué se enfría?', [
        no('Porque el frío del aire le entra', 'El frío no es algo que viaje. ¿Qué tiene de más el tinto que el aire no tiene?'),
        si('Porque le entrega calor al aire'),
        no('Porque su calor se destruye solo', 'La energía no se destruye. Si se fue del tinto, ¿a dónde llegó?'),
      ], 'Mira primero las partículas.'),
      3: q('Una taza y una olla con agua están a 60 °C. ¿Cuál guarda más energía?', [
        no('Las dos igual, porque marcan lo mismo', 'Marcan igual porque sus partículas se agitan igual. Pero ¿tienen el mismo número de partículas?'),
        si('La olla'),
        no('La taza, porque se siente más caliente', 'Las dos están a la misma temperatura. Piensa cuál tiene más agua para entregar energía.'),
      ], 'Por eso temperatura y calor no son lo mismo.'),
      5: q('Juntas un bloque a 80 °C con uno igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda en 20', 'El frío también cambia mientras recibe. ¿Se queda en 20 recibiendo energía?'),
        si('Hasta que los dos marcan lo mismo'),
        no('Para siempre, sin parar', 'El calor pasa por una diferencia. ¿Qué pasa cuando esa diferencia se acaba?'),
      ], 'Mira cómo se igualan.'),
      7: q('Una sopa a 70 °C queda en un cuarto a 22 °C. ¿Hasta qué temperatura baja sola?', [
        no('Hasta 0 °C', 'Para bajar de 22 tendría que entregar calor a algo más frío. ¿Hay algo así en el cuarto?'),
        si('Hasta 22 °C'),
        no('Hasta el punto medio, 46 °C', 'El punto medio sale con dos cosas iguales. El cuarto es enorme frente a la sopa: ¿cambia mucho?'),
      ], 'Eso tiene un nombre.'),
      8: { pistas: ['Con cantidades iguales, la mezcla queda en el punto medio.', 'Pregúntate a qué temperatura está el agua fría y cuántos vasos equilibran los calientes.'] },
      9: q('El Sol calienta la Tierra a través del espacio vacío. ¿Cómo llega ese calor?', [
        no('Por contacto, partícula a partícula', 'En el vacío no hay partículas que se toquen. ¿Cómo pasaría de una a otra?'),
        no('Por el aire, que sube y baja', 'Entre el Sol y la Tierra no hay aire. Algo viaja sin necesitar nada en medio.'),
        si('En ondas, sin nada en medio'),
      ], 'Hay tres caminos. Mira.'),
      11: {
        antes: [{ elige: 'Calientas agua en una olla solo por abajo, pero se calienta toda. ¿Cómo llega el calor arriba?', opciones: [
          no('Pasa de partícula en partícula sin moverse', 'Eso pasa en un sólido. En el agua, el agua misma puede moverse: ¿qué hace la caliente?'),
          si('El agua caliente sube y la fría baja'),
          no('Llega en ondas desde la llama', 'Las ondas calientan un poco, pero mira las burbujitas y los remolinos: el agua da vueltas.'),
        ], bien: 'Cada camino tiene su señal.' }],
        despues: [{ vamos: 11, otra: 'Piensa en pasar un balde: conducción es pasarlo de mano en mano en una fila; convección es que una persona corra con él; radiación es lanzarlo por el aire.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Tres preguntas: ¿el calor recorre un sólido? ¿Algo caliente sube? ¿Llega sin tocar? Cada respuesta es un camino.' }] },
      13: {
        antes: [{ elige: 'Una varilla de metal y una de madera tienen la punta en la llama. ¿En cuál se quema primero la mano?', opciones: [
          no('En la de madera, porque se prende', 'La punta de madera puede encenderse, pero lejos de la llama, ¿llega el calor a tu mano?'),
          si('En la de metal'),
          no('Igual en las dos: es la misma llama', 'La llama es la misma, pero el material cambia qué tan rápido viaja el calor.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 13, otra: 'Un conductor es una autopista para el calor; un aislante es una trocha llena de huecos. El calor llega igual, pero por la trocha tarda muchísimo.' }],
      },
      14: { pistas: ['Busca el material que frena más el calor.', 'El que atrapa aire quieto es el que mejor guarda.'] },
      15: q('Un chocolate a 90 °C se enfría en un cuarto a 20 °C. ¿Cuándo baja más rápido?', [
        no('Al final, cuando ya está tibio', 'Al final se parece mucho al cuarto. ¿Hay mucha diferencia que empuje el calor?'),
        si('Al comienzo'),
        no('Igual todo el tiempo', 'El calor pasa más rápido con más diferencia de temperatura. ¿La diferencia es igual con el chocolate hirviendo y ya tibio?'),
      ], 'Mira cómo se acuesta la curva.'),
      17: q('Una caja negra y una blanca quedan al sol. ¿Cuál se calienta más?', [
        no('La blanca, porque brilla más', 'Brilla porque devuelve la luz. Lo que se devuelve, ¿calienta la caja?'),
        si('La negra'),
        no('Igual, porque reciben el mismo sol', 'Reciben lo mismo, pero no todas se quedan con lo mismo. ¿Cuál absorbe más?'),
      ], 'Mira las dos curvas.'),
      19: q('Al mediodía en la playa, la arena quema y el mar está fresco. ¿Por qué?', [
        no('Porque el mar recibe menos sol', 'El sol les da a los dos por igual. Lo distinto es cuánto cuesta calentar cada uno.'),
        si('Porque al agua le cuesta más subir un grado'),
        no('Porque el agua está fría por dentro', 'Es cierto que es grande, pero aun en un balde al sol el agua tarda más. ¿Qué tiene de especial?'),
      ], 'Eso tiene un nombre.'),
      20: { pistas: ['Divide el calor entre lo que pide cada grado.', 'Con el triple de agua, el mismo calor se reparte entre el triple.'] },
      21: {
        antes: [{ elige: 'Mezclas 1 kg de agua a 70 °C con 3 kg a 10 °C. ¿La mezcla queda más cerca de cuál?', opciones: [
          no('Justo en el medio, 40 °C', 'El medio sale si las cantidades son iguales. ¿Lo son aquí?'),
          si('Más cerca de 10 °C'),
          no('Más cerca de 70 °C, porque el calor manda', 'El caliente entrega calor, pero hay tres kilos fríos para calentar. ¿Quién tira más?'),
        ], bien: 'Mira cómo cuenta cada kilo.' }],
        despues: [{ vamos: 21, otra: 'Es como un promedio de notas donde un examen vale triple: la nota final se acerca a ese examen.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cuenta cada kilo como un voto: dos votos para 76 y uno para 16. El resultado se corre hacia los dos votos.' }] },
      23: { pistas: ['35 está mucho más cerca de 20 que de 80.', 'Necesitas más vasos fríos que calientes.'] },
      24: q('Envuelves un hielo en lana. ¿Qué pasa?', [
        no('Se derrite más rápido: la lana da calor', 'La lana te calienta porque guarda tu calor. Ella sola, ¿produce algo?'),
        si('Se derrite más despacio'),
        no('Se derrite igual: la lana no hace nada', 'La lana sí hace algo con el calor que intenta pasar. ¿Lo deja pasar fácil?'),
      ], 'Hay tres ideas equivocadas. Mira.'),
      25: { pistas: ['Piensa en el equilibrio, no en lo que sientes al pisarlas.'] },
      26: q('Una lata fría de la nevera en tu mano. ¿Qué pasa entre la mano y la lata?', [
        no('La lata le pasa frío a la mano', 'El frío no viaja. ¿Qué es lo único que pasa de un cuerpo al otro?'),
        si('La mano le pasa calor a la lata'),
        no('No pasa nada: no hay energía', 'Tu mano se enfría y la lata se calienta. Algo tuvo que pasar.'),
      ], 'Mira cómo se descartan las opciones.'),
    },
    final: { elige: 'Para cerrar: en una noche fría, ¿por qué te cubres con una cobija?', opciones: [
      no('Porque la cobija produce calor', 'Una cobija sola en la cama sigue fría. ¿De dónde sale el calor que sientes?'),
      si('Porque frena el calor que sale de tu cuerpo'),
      no('Porque impide que entre el frío', 'El frío no entra. ¿Qué es lo que en realidad se escapa sin cobija?'),
    ], bien: 'Calor que va de lo caliente a lo frío, equilibrio, caminos y aislantes: ya explicas lo que sientes.' },
    nota: 'Las curvas de enfriamiento de las figuras son modelos. En la vida real también influyen el viento, la tapa del vaso y la evaporación.',
  };
})();
;
//#archivo js/tutor-icf-cn-gases-1.js
// Clase con tutor de icf-cn-gases-1 (presión, Boyle, kelvin, Charles y Gay-Lussac). Las predicciones salen del balón, la jeringa,
// el buzo y la lata de aerosol; los errores son las ideas previas típicas: «la botella vacía no tiene nada», «al calentar las
// partículas se inflan», «de 10 °C a 20 °C es el doble» y «al apretar aparece más gas».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-1'] = {
    saludo: 'Hoy vas a entender por qué un balón se pone duro al inflarlo, por qué una lata de aerosol no va al fuego y qué le pasa al aire de un buzo.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una botella de plástico «vacía» y bien tapada. ¿Qué hay adentro?', [
        no('Nada: está vacía', 'Intenta aplastarla tapada: algo la empuja desde adentro. ¿Qué es?'),
        si('Aire: partículas que no se ven'),
        no('Solo un poco de humedad', 'Aunque estuviera seca, la botella tapada no se aplasta fácil. ¿Qué la llena?'),
      ], 'El aire ocupa espacio aunque no lo veas.'),
      1: { antes: [{ solo: 'cero', di: 'En lo inverso, multiplicar da siempre lo mismo: 4 bombas por 6 horas son 24. ¿Cuántas bombas por 3 horas dan 24?' }] },
      3: q('Le metes más aire a un balón con el inflador. ¿Por qué se pone más duro?', [
        no('Porque cada partícula se agranda', 'Las partículas no crecen al entrar. Piensa más bien en cuántas hay ahora.'),
        si('Porque hay más partículas chocando contra la pared'),
        no('Porque el aire de adentro se calienta mucho', 'Se calienta un poquito, pero el balón sigue duro cuando se enfría. ¿Qué cambió de verdad?'),
      ]),
      5: q('Un balón rígido marca 1 atm. Le metes el triple de partículas. ¿Qué presión marca?', [
        no('1 atm: el balón es el mismo', 'Más partículas en la misma caja chocan más seguido. ¿Eso no cambia el empuje?'),
        no('4 atm: se suman', 'No se suma un número fijo: los choques crecen en la misma medida que las partículas.'),
        si('3 atm'),
      ], 'Ese empuje tiene unidad propia: la atmósfera.'),
      6: { pistas: ['Para el triple de choques necesitas el triple de partículas.'] },
      7: {
        antes: [{ elige: 'Una llave llena un tanque en 12 minutos. ¿Cuánto tardan dos llaves iguales?', opciones: [
          no('24 minutos', 'Con más llaves entra más agua por minuto. ¿Eso alarga o acorta la espera?'),
          si('6 minutos'),
          no('10 minutos', 'No se resta un número fijo. Si se duplica el chorro, ¿qué le pasa al tiempo?'),
        ], bien: 'Esa es una relación inversa. Mírala junto a una proporcional.' }],
        despues: [{ vamos: 7, otra: 'Proporcional es como comprar empanadas: más empanadas, más plata. Inversa es como repartir una pizza: más amigos, menos para cada uno.' }],
      },
      9: q('Un gas ocupa 12 litros. Sin cambiar la temperatura, lo aprietas a 6 litros. ¿Qué pasa con la presión?', [
        no('Baja a la mitad', 'Las mismas partículas en menos espacio: ¿chocan más o menos seguido con las paredes?'),
        si('Se duplica'),
        no('No cambia', 'Tapa una jeringa y empuja el émbolo: ¿sientes que se resiste más o igual?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Boyle: presión por volumen da siempre lo mismo. Saca ese producto y luego divídelo entre la presión nueva.' }] },
      11: { pistas: ['La presión debe multiplicarse por 4. ¿Qué le pasa al volumen?'] },
      12: q('Un gas está a 2 atm y ocupa 9 litros. Lo aprietas hasta 6 atm. ¿Qué volumen ocupa?', [
        no('27 litros', 'Si apretaste, el volumen no puede crecer. Revisa si multiplicaste donde era dividir.'),
        si('3 litros'),
        no('5 litros', 'No se resta: presión por volumen debe dar lo mismo que antes. ¿Cuánto daba?'),
      ]),
      13: { pistas: ['El producto del comienzo es 15 por 2.'] },
      14: {
        antes: [{ elige: 'Un buzo baja a 20 metros con un globo de aire. Cada 10 metros de agua suman 1 atm. ¿Qué le pasa al globo?', opciones: [
          no('Se infla: el agua lo calienta', 'Bajo el agua hace más frío, no más calor. ¿Qué cambia al bajar?'),
          no('Queda igual: el aire es el mismo', 'El aire es el mismo, sí, pero ahora lo aprieta más agua encima.'),
          si('Se encoge a la tercera parte'),
        ], bien: 'Es Boyle, bajo el agua.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una pila de colchones: el de abajo queda más aplastado porque carga a todos los de arriba. El globo hondo carga más agua.' }],
      },
      15: { pistas: ['Para quedar en la cuarta parte, la presión debe ser 4 veces la de arriba.', 'La superficie ya aporta 1 atm; ¿cuántos metros de agua faltan para 3 más?'] },
      16: q('Pasas de 10 °C a 20 °C. ¿Se duplicó la temperatura del gas?', [
        no('Sí: 20 es el doble de 10', 'El 0 °C no es la ausencia de calor: el hielo derretido aún tiene movimiento. ¿Desde dónde habría que contar?'),
        si('No: hay que contar desde el cero absoluto'),
        no('Sí, si el gas es aire', 'El tipo de gas no cambia la escala. El problema está en dónde empieza el cero.'),
      ], 'Por eso existe otra escala.'),
      17: { pistas: ['Para pasar a Celsius se quitan 273.'] },
      18: q('Un globo a presión fija pasa de 200 K a 400 K. ¿Qué le pasa a su volumen?', [
        no('Queda igual: la presión es fija', 'Fija la presión, pero las partículas van más rápido y empujan más. ¿Qué hace la goma?'),
        si('Se duplica'),
        no('Se cuadruplica', 'Aquí no hay cuadrados: el volumen sigue a los kelvin tal cual.'),
      ]),
      19: { pistas: ['Suma 273 y mira por cuánto se multiplican los kelvin.'] },
      20: {
        antes: [
          { solo: 'cero', di: 'Primero todo a kelvin, sumando 273. Después busca por cuánto se multiplicaron los kelvin y multiplica el volumen por lo mismo.' },
          { elige: 'Un émbolo libre encierra 5 litros de gas a −23 °C. ¿Qué es lo primero que haces antes de calcular?', opciones: [
            no('Sumar los grados al volumen', 'Grados y litros miden cosas distintas: no se suman entre sí. ¿En qué escala deben ir los grados?'),
            si('Pasar la temperatura a kelvin'),
            no('Nada: con −23 °C se trabaja directo', 'Con Celsius negativo saldría un volumen negativo. ¿Existe un gas que ocupe menos que nada?'),
          ], bien: 'Mira la cuenta en tres pasos.' },
        ],
        despues: [{ vamos: 20, otra: 'Es como una crispeta en la olla: con más calor el grano empuja más y ocupa más. A presión fija, el gas se estira hasta que el empuje de adentro iguala al de afuera.' }],
      },
      21: { pistas: ['De 8 L a 6 L el volumen queda en tres cuartos.', 'Los kelvin deben quedar también en tres cuartos de 400.'] },
      22: q('Una lata de aerosol cerrada se calienta. No puede crecer. ¿Qué pasa adentro?', [
        no('Nada, porque no se expande', 'Las partículas van más rápido aunque no tengan espacio. ¿Qué hacen contra la pared?'),
        si('Sube la presión'),
        no('Baja la presión', 'Calentar hace que choquen más fuerte, no más suave.'),
      ], 'Por eso dicen «no arrojar al fuego».'),
      24: { pistas: ['La presión sigue a los kelvin: para el doble, ¿cuántos kelvin necesitas?'] },
      25: q('Un tanque de acero marca 3 atm a 250 K y se calienta a 300 K. ¿Qué presión marca?', [
        no('53 atm', 'Subir 50 kelvin no suma 50 atmósferas. ¿Por cuánto se multiplicaron los kelvin?'),
        no('3 atm: es rígido', 'Rígido quiere decir que no cambia el volumen. La presión sí puede subir.'),
        si('3.6 atm'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Rígido: la presión sigue a los kelvin. Para que la presión quede en la cuarta parte, ¿cómo deben quedar los kelvin?' }] },
      27: q('A temperatura fija mides la presión para varios volúmenes. ¿Qué forma tiene la gráfica?', [
        no('Una recta que baja', 'Si fuera recta, al doble de volumen se restaría un número fijo. Pero la presión se va a la mitad.'),
        si('Una curva que baja cada vez más despacio'),
        no('Una recta que sube', 'Más volumen, menos choques. ¿La presión sube o baja?'),
      ]),
      29: q('Calientas un gas y ocupa más espacio. ¿Por qué?', [
        no('Cada partícula se infla', 'Las partículas no son globos: su tamaño no cambia. Fíjate en cómo se mueven.'),
        si('Las partículas van más rápido y se separan'),
        no('Aparecen partículas nuevas', 'El recipiente está cerrado: nadie metió nada. ¿De dónde saldrían?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: q('Una lata cerrada está a 27 °C y 3 atm. Se calienta a 54 °C. ¿Se duplica su presión?', [
        no('Sí: 54 es el doble de 27', 'Ese doble está en Celsius. Pasa los dos a kelvin y compáralos otra vez.'),
        si('No: sube apenas un poco'),
        no('No: la presión no cambia en una lata', 'La lata no crece, pero la presión sí sigue a los kelvin.'),
      ]),
      32: { pistas: ['De 300 mL a 75 mL, ¿cuántas veces más pequeño?'] },
    },
    final: { elige: 'Para cerrar: dejas una llanta inflada al sol del mediodía. ¿Qué le pasa a su presión?', opciones: [
      no('Baja, porque el aire se expande', 'La llanta casi no puede crecer. Si el aire no cabe en más espacio, ¿qué hacen sus choques?'),
      si('Sube un poco, porque suben los kelvin'),
      no('Se duplica si pasa de 20 °C a 40 °C', 'Ese doble está en Celsius. En kelvin, de 293 a 313 sube muy poco.'),
    ], bien: 'Choques, kelvin y qué queda fijo: con eso lees cualquier gas.' },
    nota: 'Se usa el gas ideal: partículas sin tamaño que no se atraen. Los gases reales se parecen mucho a eso a presiones bajas. El cero absoluto es −273.15 °C; aquí va redondeado.',
  };
})();
;
//#archivo js/tutor-icf-cn-gases-2.js
// Clase con tutor de icf-cn-gases-2 (disoluciones y concentración: g/L, % en masa, molaridad, ppm, diluir y saturar). Las
// predicciones salen del agua de panela, el tinto y el suero; los errores son las ideas previas típicas: «el azúcar desaparece»,
// «más soluto es más concentrado», «al diluir se pierde soluto» y «las concentraciones se suman».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-2'] = {
    saludo: 'Hoy vas a medir qué tan cargada está una bebida: el agua de panela, un tinto, un suero. Yo pregunto antes y tú compruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Revuelves azúcar en agua y deja de verse. ¿Qué le pasó al azúcar?', [
        no('Desapareció', 'Prueba el agua: sabe dulce. Y si la pesas, pesa más que antes. ¿Algo que desaparece hace eso?'),
        si('Sigue ahí, repartida en partículas'),
        no('Se volvió agua', 'Si fuera agua, no sabría dulce. Deja evaporar el agua y mira qué queda en el fondo.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'En 100 g de agua caben 36 g de sal. Tienes 250 g, que son dos veces y media 100. La sal que cabe crece igual.' }] },
      3: q('En el agua de panela, ¿cuál es el soluto?', [
        no('El agua', 'El agua es la que hace el trabajo de disolver. Busca lo que se deshace dentro de ella.'),
        si('La panela'),
        no('La mezcla entera', 'La mezcla entera ya tiene nombre propio: es la disolución. El soluto es solo una de sus partes.'),
      ]),
      5: q('Una jarra tiene 21 gramos de panela en 3 litros. ¿Cuántos gramos le tocan a cada litro?', [
        no('63 gramos', 'Multiplicar daría más panela por litro que en toda la jarra. ¿Cabe eso?'),
        si('7 gramos'),
        no('18 gramos', 'Restar no reparte. Imagina servir la jarra en tres botellas de un litro.'),
      ], 'Eso es la concentración.'),
      6: { pistas: ['25 gramos por cada uno de los 2 litros.'] },
      7: {
        antes: [{ elige: 'Disuelves 12 g de sal en 138 g de agua. ¿Entre cuánto divides los 12 g para el porcentaje en masa?', opciones: [
          no('Entre 138 g, el agua', 'El porcentaje compara con toda la disolución, no con una parte. ¿Qué pesa todo junto?'),
          si('Entre 150 g'),
          no('Entre 100 g', 'El 100 aparece después, para volverlo porcentaje. Primero hay que dividir entre lo que pesa la mezcla.'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 7, otra: 'Es como la nota de un examen: los aciertos se dividen entre todas las preguntas, no entre las que fallaste.' }],
      },
      8: { pistas: ['El 10 % de 200 g es la sal; el resto es agua.'] },
      9: q('Los mismos 16 gramos de panela pasan de 2 litros a 4 litros. ¿Qué le pasa a la concentración?', [
        no('Sube, porque hay más bebida', 'Hay más agua, pero la panela es la misma. ¿A cada litro le toca más o menos?'),
        si('Baja a la mitad'),
        no('No cambia: la panela es la misma', 'La cantidad es la misma, pero repartida en más espacio. ¿Sabe igual de dulce?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Los dos son divisiones: soluto entre litros para los g/L, y soluto entre la disolución por 100 para el porcentaje.' }] },
      11: {
        antes: [{ elige: 'Tienes 360 g de glucosa, y un mol de glucosa pesa 180 g. ¿Cuántos moles son?', opciones: [
          no('360 moles', 'Los gramos no son moles. ¿Cuántos paquetes de 180 g caben en 360 g?'),
          si('2 moles'),
          no('180 moles', 'Ese número es lo que pesa un solo paquete, no cuántos hay.'),
        ], bien: 'Y después se reparten en litros.' }],
        despues: [{ vamos: 11, otra: 'Molaridad es como contar huevos por canasta en docenas: cuántas docenas le tocan a cada canasta, en vez de cuántos gramos.' }],
      },
      12: { pistas: ['Moles entre litros debe dar 1.5. ¿Entre qué número divides 3 para eso?'] },
      13: q('Hay 12 miligramos de flúor en 8 kilogramos de agua. ¿Cuántas ppm son?', [
        no('96 ppm', 'Multiplicar haría que más agua diera más concentración. ¿Tiene sentido?'),
        si('1.5 ppm'),
        no('0.0015 ppm', 'Pasaste los miligramos a gramos, pero la ppm se cuenta en miligramos por kilogramo.'),
      ]),
      14: { pistas: ['3 miligramos por cada uno de los 5 kilogramos.'] },
      15: q('Un litro de jugo tiene 12 g/L y lo quieres a 4 g/L. ¿Cuánta agua agregas?', [
        no('3 litros', 'Los 12 g quedan bien en 3 litros en total. ¿Cuánto había ya en la jarra?'),
        si('2 litros'),
        no('8 litros', 'No se resta concentración de concentración. Piensa en cuántos litros llenan 12 gramos a 4 por litro.'),
      ]),
      16: { pistas: ['Hay 24 g. ¿En cuántos litros quedan a 2 por litro?'] },
      17: { pistas: ['Para la mitad de concentración, ¿qué le pasa al volumen?'] },
      18: q('Medio litro de jarabe a 40 g/L se lleva a 8 g/L agregando agua. ¿Cuántos gramos de jarabe hay al final?', [
        no('Menos: el agua se lleva parte', 'El agua solo entra; nada sale de la olla. ¿A dónde se iría el jarabe?'),
        si('Los mismos 20 gramos'),
        no('Más: hay más bebida', 'Hay más bebida, sí, pero el agua no trae jarabe. ¿De dónde saldría el extra?'),
      ], 'Con eso sale la cuenta de diluir.'),
      19: { antes: [{ solo: 'cero', di: 'Tres pasos: los gramos que hay, en cuántos litros quedan a 6 por litro, y resta el litro que ya había.' }] },
      20: q('Hierves un caldo y se evapora la mitad del agua. ¿Qué le pasa al sabor?', [
        no('Queda igual: la sal no se fue', 'La sal no se fue, cierto, pero el agua sí. ¿Ahora cada cucharada trae más o menos sal?'),
        si('Queda más salado'),
        no('Queda menos salado', 'Al hervir se va el vapor de agua, no la sal. ¿Qué queda más apretado?'),
      ]),
      21: { pistas: ['6 g en medio litro: ¿cuántos en uno entero?'] },
      22: q('A 20 °C caben 36 g de sal en 100 g de agua. Echas 50 g. ¿Qué pasa?', [
        no('Se disuelven todos, solo hay que revolver más', 'Revolver ayuda a que se disuelva rápido, no a que quepa más. Hay un tope.'),
        si('Se disuelven 36 y el resto queda en el fondo'),
        no('No se disuelve nada', 'Hasta el tope sí se disuelve. El problema es lo que pasa de ahí.'),
      ], 'Diluida, concentrada y saturada.'),
      23: { pistas: ['Con 200 g de agua cabe el doble que con 100 g.'] },
      24: {
        antes: [{ elige: 'Mezclas un litro a 10 g/L con otro litro a 4 g/L. ¿Qué concentración queda?', opciones: [
          no('14 g/L', 'Sumar daría más que la más concentrada. Mezclar con algo más clarito, ¿puede cargar más?'),
          si('7 g/L'),
          no('6 g/L', 'Restar no tiene sentido aquí. Suma los gramos y los litros por separado.'),
        ], bien: 'Las concentraciones no se suman. Mira.' }],
        despues: [{ vamos: 24, otra: 'Es como mezclar café cargado con café clarito: el resultado queda en medio, nunca más cargado que el más fuerte.' }],
      },
      25: { pistas: ['Saca los gramos de cada jarra antes de juntarlas.'] },
      26: q('Una olla de caldo tiene más sal que una taza. ¿Sabe más salada la olla?', [
        no('Sí: tiene más sal', 'Tiene más sal, pero también mucha más agua. ¿Qué compara la lengua en cada cucharada?'),
        si('No necesariamente: depende de la sal por litro'),
        no('No: la olla siempre sabe más suave', 'Una olla también puede quedar salada si le echas mucha. Lo que cuenta es la proporción.'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      28: q('Tres vasos: 10 g en 200 mL, 10 g en 500 mL y 30 g en 1 000 mL. ¿Cuál está más concentrado?', [
        no('El de 30 g', 'Tiene más polvo, pero también mucha más agua. Pasa los tres a gramos por litro.'),
        si('El de 10 g en 200 mL'),
        no('El de 10 g en 500 mL', 'Con más agua y el mismo polvo queda más clarito, no más cargado.'),
      ]),
      29: { pistas: ['Servir una parte no cambia la proporción.'] },
      30: { pistas: ['5 entre 4 da las ppm. Compáralo con el permitido.'] },
    },
    final: { elige: 'Para cerrar: le sirves a un paciente 250 mL de un suero de 9 g/L. ¿Qué concentración tiene lo que recibe?', opciones: [
      no('2.25 g/L: la cuarta parte', 'Eso son los gramos que recibe en total. La concentración es gramos entre litros: ¿cambió la proporción?'),
      si('9 g/L, la misma'),
      no('36 g/L', 'Servir menos no concentra. Sale soluto y agua por igual.'),
    ], bien: 'Soluto entre disolución, y al diluir los gramos no se pierden: ya mides una bebida.' },
    nota: 'En agua, un kilogramo es casi un litro; por eso las ppm se cambian por mg/L. La solubilidad de la sal, 36 g en 100 g de agua, es a 20 °C y cambia con la temperatura.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-1.js
// Clase con tutor de icf-cn-herencia-1 (genes y alelos, dominante y recesivo, cuadro de Punnett, dominancia incompleta,
// codominancia, herencia ligada al X, cruce de prueba). Errores previos reales: «dominante es lo más común», «en 4 hijos sale 1 exacto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-1'] = {
    saludo: 'Hoy vas a entender por qué te pareces a tu familia, cómo dos papás de ojos oscuros pueden tener un hijo de ojos claros y por qué el daltonismo es más común en hombres. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tienes 46 cromosomas. ¿De dónde salieron?', [
        no('Todos de tu madre, que te llevó adentro', 'Si fuera así, no te parecerías en nada a tu padre. ¿Te pareces?'),
        si('La mitad de tu madre y la mitad de tu padre'),
        no('Se formaron solos en tu cuerpo', 'Tus instrucciones tenían que venir de algún lado antes de que existieras.'),
      ], 'Vamos de lo grande a lo pequeño.'),
      3: q('La receta del color de los ojos viene en dos copias. ¿Tienen que ser iguales las dos?', [
        no('Sí, siempre son idénticas', 'Una vino de tu papá y otra de tu mamá. ¿Ellos tienen las mismas recetas?'),
        si('No, pueden ser versiones distintas'),
        no('No: una es del ojo izquierdo y otra del derecho', 'Las dos copias trabajan para los dos ojos. Lo que cambia es de quién vino cada una.'),
      ], 'Mira cómo llegan.'),
      5: q('En el tomate, una receta fabrica pigmento rojo y la otra está dañada. Una mata tiene una de cada una. ¿De qué color salen sus tomates?', [
        no('Amarillos, porque una está dañada', 'La receta dañada no fabrica nada, pero la otra sí funciona. ¿Alcanza con una?'),
        si('Rojos'),
        no('Naranjas, mezcla de los dos', 'No hay pigmento amarillo que mezclar: la dañada simplemente no hace nada.'),
      ], 'Mira cuál se nota.'),
      6: { pistas: ['Mientras quede una receta buena, se fabrica pigmento.'] },
      7: q('Una mata Cc y una CC dan tomates del mismo color. ¿Tienen las mismas letras?', [
        no('Sí, porque se ven iguales', 'Verse igual no es tener las mismas letras. Compáralas una por una.'),
        si('No, aunque se vean igual'),
        no('No, y por eso se ven distintas', 'Mira los tomates: ¿se ven distintos de verdad?'),
      ], 'Las letras y lo que se ve tienen nombres distintos.'),
      9: q('Una persona tiene dos alelos iguales, cc. ¿Es homocigota o heterocigota?', [
        no('Heterocigota, porque son recesivos', 'Esas palabras no hablan de dominante o recesivo. Hablan de si las dos copias coinciden.'),
        si('Homocigota'),
        no('Ninguna: eso solo aplica a los dominantes', 'Aplica a cualquier par. Fíjate solo si las dos letras son iguales o distintas.'),
      ], 'Dos palabras largas para una idea corta.'),
      10: { antes: [{ solo: 'cero', di: 'Homo quiere decir igual y hetero quiere decir diferente. Mira solo si las dos letras coinciden.' }] },
      11: {
        antes: [{ elige: 'Se cruzan dos maíces Pp. El morado (P) domina. ¿Qué parte de los hijos sale amarilla?', opciones: [
          no('Ninguno: los papás son morados', 'Cada papá esconde una p. ¿Qué pasa si los dos la entregan al mismo hijo?'),
          no('La mitad', 'La mitad sale con otro cruce. Aquí arma las cuatro combinaciones y cuenta las que no tienen P.'),
          si('Uno de cada cuatro'),
        ], bien: 'Ármalo en orden.' }],
        despues: [{ vamos: 11, otra: 'Es como lanzar dos monedas: cara-cara, cara-sello, sello-cara y sello-sello. Solo una de las cuatro trae dos sellos.' }],
      },
      12: q('Ahora se cruza un maíz Pp con uno pp. ¿Qué parte de los hijos sale amarilla?', [
        no('Uno de cada cuatro', 'Eso era con dos Pp. Ahora uno de los papás solo puede dar p.'),
        si('La mitad'),
        no('Todos', 'El papá Pp también puede dar P. ¿Ningún hijo la recibe?'),
      ], 'Llénalo igual que antes.'),
      13: { antes: [{ solo: 'cero', di: 'Para que todos salgan iguales, cada papá tiene que poder dar un solo tipo de alelo.' }] },
      14: q('Padre Bb y madre Bb. ¿Cuántas casillas tiene el cuadro?', [
        no('Dos, una por cada papá', 'Cada papá tiene dos opciones. Hay que juntar cada opción de uno con cada opción del otro.'),
        si('Cuatro'),
        no('Ocho, sumando todas las letras', 'Las casillas no son letras sueltas: son parejas, una letra de cada papá.'),
      ], 'Mira cómo se llena.'),
      15: { pistas: ['Uno da R o r; el otro, solo r.'] },
      16: { pistas: ['Para que aparezca lo recesivo, los dos tienen que poder dar la letra pequeña.', 'Y para que sea solo 1 de 4, los dos tienen que poder dar también la grande.'] },
      17: {
        antes: [{ elige: 'Dos papás Aa tienen cuatro hijos. ¿Cuántos salen con el rasgo recesivo?', opciones: [
          no('Exactamente uno', 'Uno de cuatro es lo que se espera en promedio. Con una moneda, ¿cuatro lanzamientos dan siempre dos caras?'),
          si('No se sabe: puede ser cualquier número'),
          no('Ninguno, porque los papás no lo muestran', 'Los dos esconden una a. Cada hijo puede recibirla de los dos.'),
        ], bien: 'Mira qué pasa con muchos nacimientos.' }],
        despues: [{ vamos: 17, otra: 'Si lanzas un dado seis veces, quizá no sale ningún seis. Si lo lanzas seiscientas, salen cerca de cien. La probabilidad se nota en lo grande.' }],
      },
      18: { pistas: ['La cuarta parte son recesivos y el resto dominantes.'] },
      19: q('Una flor roja RR se cruza con una blanca BB y ningún color domina. ¿Cómo salen las hijas?', [
        no('Rojas, porque el rojo es más fuerte', 'Aquí ningún alelo tapa al otro. ¿Qué pasa si los dos se notan a medias?'),
        no('La mitad rojas y la mitad blancas', 'Cada mamá da un solo tipo de alelo: todas las hijas tienen la misma pareja.'),
        si('Todas rosadas'),
      ], 'No siempre uno tapa al otro.'),
      20: { pistas: ['Para que salgan los tres colores, cada mamá tiene que poder dar los dos alelos.'] },
      21: q('Una persona hereda el alelo A de un papá y el B del otro. ¿Qué grupo de sangre tiene?', [
        no('A, porque A va primero', 'El orden del abecedario no decide nada. ¿Cuál de los dos tapa al otro?'),
        no('Una mezcla intermedia', 'Aquí no se mezclan: cada alelo pone su propia marca completa.'),
        si('AB'),
      ], 'Los dos se muestran completos.'),
      22: { pistas: ['A y B siempre se notan.', 'O solo se nota cuando está solo con otra O.'] },
      23: q('¿Quién decide si un bebé es niño o niña?', [
        no('La madre', 'Todos los óvulos llevan el mismo cromosoma sexual. ¿Puede ella cambiar algo?'),
        si('El espermatozoide del padre'),
        no('Los dos por igual', 'Uno de los dos siempre aporta lo mismo. Busca cuál reparte dos tipos.'),
      ], 'Mira los cromosomas sexuales.'),
      24: { pistas: ['La madre no tiene Y para dar.'] },
      25: {
        antes: [{ elige: 'El gen para distinguir colores está en el cromosoma X. ¿Por qué el daltonismo es más común en hombres?', opciones: [
          no('Porque los hombres se fijan menos en los colores', 'No es de costumbre: es de cromosomas. ¿Cuántos X tiene un hombre?'),
          si('Porque tienen un solo X, sin otra copia que tape'),
          no('Porque el cromosoma Y lo causa', 'El Y es pequeño y no lleva ese gen. El problema está en lo que le falta.'),
        ], bien: 'Mira a la portadora.' }],
        despues: [{ vamos: 25, otra: 'Es como llevar una llanta pinchada: si el carro trae repuesto, sigue andando; si no lo trae, se queda varado. Las mujeres traen repuesto.' }],
      },
      26: q('Madre portadora y padre que ve bien. ¿Pueden tener una hija daltónica?', [
        no('Sí, la mitad de las hijas', 'Cada hija recibe el X del padre. ¿Ese X trae el alelo bueno o el dañado?'),
        si('No'),
        no('Sí, todas', 'La madre esconde el alelo en uno solo de sus X. Y el padre ve bien.'),
      ], 'Mira hijas e hijos por separado.'),
      27: { antes: [{ solo: 'cero', di: 'Una hija recibe un X de cada uno. Para ser daltónica, los dos X que recibe tienen que traer d.' }] },
      28: {
        antes: [{ elige: 'Un conejo negro puede ser NN o Nn. ¿Cómo averiguas cuál es?', opciones: [
          no('Mirándolo bien de cerca', 'Por fuera los dos se ven iguales. Lo escondido solo se ve en sus crías.'),
          no('Cruzándolo con otro negro', 'Si el otro negro también es NN, nunca saldría una cría blanca. No aclara nada.'),
          si('Cruzándolo con uno blanco, nn'),
        ], bien: 'Mira el truco.' }],
        despues: [{ vamos: 28, otra: 'Es como probar si una caja trae una sorpresa escondida: si la abres junto a una caja vacía, cualquier cosa que aparezca vino de la primera.' }],
      },
      29: { pistas: ['Cada enana es tt: recibió una t de cada planta.'] },
      31: q('Tener seis dedos es un rasgo dominante. ¿Entonces es lo más común?', [
        no('Sí, lo dominante es lo que más gente tiene', 'Piensa cuánta gente conoces con seis dedos. ¿Dominante habla de cuántos lo tienen?'),
        si('No: dominante no quiere decir frecuente'),
        no('Sí, pero solo en algunos países', 'No depende del país. Dominante dice otra cosa: qué pasa con una sola copia.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      32: { pistas: ['Piensa qué significa «dominante».', 'Y qué puede entregar un papá Aa.'] },
      33: q('Dos moscas de alas largas tienen 300 hijas de alas largas y 100 de alas cortas. ¿Qué son los padres?', [
        no('AA y aa', 'Con esos padres, todas las hijas serían Aa y largas. ¿De dónde salen las cortas?'),
        si('Aa y Aa'),
        no('Los dos AA', 'Si ninguno tiene a, ninguna hija puede ser corta.'),
      ], 'Saca tu cuenta antes de leer opciones.'),
      34: { pistas: ['Con pocas crías, el azar pesa mucho.', 'Desconfía de las opciones que dicen «con total seguridad».'] },
      35: { antes: [{ solo: 'cero', di: 'La cría blanca es nn: cada letra n tuvo que venir de un papá distinto.' }] },
    },
    final: { elige: 'Para cerrar: dos papás de ojos oscuros (dominante) tienen un hijo de ojos claros (recesivo). ¿Cómo es posible?', opciones: [
      no('No es posible: tiene que ser adoptado', 'Recuerda las moscas de alas largas que tuvieron hijas cortas. ¿Qué escondían los padres?'),
      si('Los dos esconden un alelo de ojos claros'),
      no('El hijo cambió su gen al crecer', 'Los alelos se heredan al nacer, no cambian con los años.'),
    ], bien: 'Dos alelos, uno de cada papá, y un cuadro para contar: ya lees la herencia.' },
    nota: 'El color de los ojos real depende de varios genes; aquí se usa como si fuera uno solo para entender la idea. Las proporciones son lo esperado en promedio.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-2.js
// Clase con tutor de icf-cn-herencia-2 (reproducción asexual y sexual, gametos y cigoto, mitosis y meiosis, variedad,
// leer un experimento). Errores previos reales: «la mitosis hace óvulos», «el cigoto tiene la mitad», «los hermanos tienen el mismo ADN».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-2'] = {
    saludo: 'Hoy vas a entender por qué una sábila saca hijas idénticas, por qué tú no eres igual a tu hermano y cómo las células se dividen para crecer o para formar un hijo. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Una sábila saca hijuelos alrededor. ¿Cómo crees que son esos hijuelos comparados con ella?', [
        no('Una mezcla de ella con otra sábila', 'Para mezclar hacen falta dos. ¿Hubo otra sábila en el asunto?'),
        si('Iguales a ella'),
        no('Muy distintos, como hermanos', 'Los hermanos son distintos porque vienen de dos papás. ¿Aquí cuántos hay?'),
      ], 'Mira las dos maneras de tener hijos.'),
      3: q('Una bacteria se parte en dos. ¿Cómo son las dos bacterias nuevas?', [
        no('Distintas, para que haya variedad', 'Para que salgan distintas tendría que mezclar su ADN con otro. ¿Con quién?'),
        si('Copias con el mismo ADN'),
        no('Una vieja y una nueva, diferentes', 'Las dos salen de partir la misma célula con su ADN copiado. ¿Qué cambiaría?'),
      ], 'Hay varias maneras de copiarse.'),
      4: { pistas: ['Cada 20 minutos la cantidad se dobla.', 'Cuenta cuántas veces hay que doblar desde 1 hasta llegar a 16.'] },
      5: q('Una papa que echa brotes y un perro que tiene cachorros. ¿Qué cambia entre los dos?', [
        no('El tamaño de los hijos', 'El tamaño no es lo que importa aquí. Cuenta cuántos padres hacen falta en cada caso.'),
        si('Cuántos progenitores hay'),
        no('Nada: los dos se reproducen igual', 'La papa no necesita pareja; el perro sí. Eso cambia mucho cómo salen los hijos.'),
      ], 'Mira la idea central.'),
      7: q('Un espermatozoide entra al óvulo y sus núcleos se unen. ¿Cómo se llama la célula que resulta?', [
        no('Gameto', 'Gametos eran las dos células antes de unirse. ¿Y la que resulta de la unión?'),
        si('Cigoto'),
        no('Embrión', 'El embrión viene después, cuando esa célula ya se dividió muchas veces.'),
      ], 'Cada cosa tiene su nombre.'),
      9: {
        antes: [{ elige: 'Las células del tomate tienen 24 cromosomas. ¿Cuántos lleva cada gameto?', opciones: [
          no('24, todos', 'Si cada gameto trajera 24, el hijo tendría 48 y el nieto 96. ¿Puede seguir creciendo así?'),
          si('12'),
          no('48, el doble', 'Al unirse dos gametos, el número se junta. Si cada uno trae más, el hijo tendría muchísimos.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 9, otra: 'Es como armar un equipo con jugadores de dos colegios: si cada colegio manda el equipo completo, sobra gente. Cada uno manda la mitad y el equipo queda completo.' }],
      },
      10: { pistas: ['Los dos gametos juntos deben dar 26.'] },
      11: q('Te cortas un dedo y la piel se repara. ¿Cómo crees que son las células nuevas?', [
        no('Tienen la mitad de cromosomas', 'Si cada reparación partiera el número, la piel terminaría sin cromosomas. ¿Tiene sentido?'),
        si('Iguales a las de antes'),
        no('Son gametos que se volvieron piel', 'Los gametos sirven para tener hijos, no para cerrar heridas.'),
      ], 'Hay dos divisiones distintas.'),
      12: { pistas: ['El gameto lleva la mitad.', 'El cigoto junta dos gametos.'] },
      13: q('Una célula de 6 cromosomas hace mitosis. ¿Cuántos tiene cada hija?', [
        no('3', 'Eso pasa en la otra división. La mitosis sirve para crecer: ¿conviene que las hijas pierdan cromosomas?'),
        si('6'),
        no('12', 'La célula copia sus cromosomas, sí, pero después se los reparte entre dos hijas.'),
      ], 'Síguela paso a paso.'),
      14: { antes: [{ solo: 'cero', di: 'La mitosis hace copias fieles: dos hijas y cada una igual a la madre.' }] },
      15: {
        antes: [{ elige: 'La meiosis copia los cromosomas una vez. ¿Cuántas veces se divide?', opciones: [
          no('Una, como la mitosis', 'Con una copia y una sola división, las hijas quedarían con el número completo. Pero los gametos llevan la mitad.'),
          si('Dos'),
          no('Cuatro, porque salen cuatro células', 'Cuatro células salen de dividir y volver a dividir. ¿Cuántas veces hace falta partir para tener cuatro?'),
        ], bien: 'Mira cómo queda la mitad.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una baraja doble: la fotocopias, la repartes en dos montones y luego cada montón otra vez en dos. Cada montón final tiene la mitad de la baraja original.' }],
      },
      16: { pistas: ['Las dos divisiones tienen que completarse.'] },
      17: q('Dos hermanos tienen los mismos papás. ¿Recibieron los mismos cromosomas?', [
        no('Sí: los mismos papás dan lo mismo', 'Entonces todos los hermanos serían gemelos idénticos. ¿Lo son?'),
        si('No: cada uno recibió una combinación distinta'),
        no('Sí, pero se ven distintos por lo que comen', 'La comida influye un poco, pero las diferencias empiezan antes, en lo que heredaron.'),
      ], 'La meiosis también baraja.'),
      18: { pistas: ['Ve doblando: 2, 4, 8…', 'Cuenta cuántas veces doblaste hasta 32.'] },
      19: q('Un cultivo con todas las plantas clonadas y otro con plantas distintas. Llega una plaga nueva. ¿Cuál corre más riesgo?', [
        no('El de plantas distintas: son más débiles', 'Ser distintas no es ser débiles. Si una cae, ¿caen todas?'),
        si('El de plantas clonadas'),
        no('Igual los dos', 'Si todas son iguales y la plaga ataca a una, ¿qué les pasa a las demás?'),
      ], 'Mira por qué.'),
      21: q('Para probar si un abono hace crecer más, ¿para qué sirve el grupo sin abono?', [
        no('Para nada: sobra', 'Sin él, ¿con qué comparas el crecimiento del grupo abonado?'),
        si('Para comparar'),
        no('Para tener más plantas en el experimento', 'No es cuestión de número. Ese grupo cumple un papel distinto.'),
      ], 'Un experimento tiene cuatro piezas.'),
      22: { pistas: ['Lo que se cambia es lo que se quiere probar.', 'Lo que se mide es el resultado.'] },
      23: q('Una colonia pasa de 10 mil a 15 mil y luego de 15 mil a 21 mil. ¿En qué hora creció más en porcentaje?', [
        no('En la segunda: aumentó 6 mil', 'Seis mil es más bacterias, pero ¿comparado con cuántas había antes?'),
        si('En la primera'),
        no('Igual en las dos', 'Compara cada aumento con lo que había antes. ¿Da la misma fracción?'),
      ], 'Hazlo paso a paso.'),
      24: { pistas: ['Primero cuánto aumentó.', 'Compáralo con lo que había al comienzo.'] },
      25: q('Una célula de la piel de un gato tiene 38 cromosomas. ¿Cuántos lleva un gameto del gato?', [
        no('38', 'Ese número es de las células del cuerpo. Los gametos se forman con otra división.'),
        no('76', 'Duplicar es la trampa. ¿Qué división forma los gametos y qué hace con el número?'),
        si('19'),
      ], 'Cuenta en cada paso.'),
      26: { antes: [{ solo: 'cero', di: 'Aquí no todo salió normal: suma lo que trae cada gameto tal como viene.' }] },
      27: q('¿Qué división fabrica óvulos y espermatozoides?', [
        no('La mitosis', 'La mitosis deja el número completo. ¿Cuántos cromosomas debe llevar un gameto?'),
        si('La meiosis'),
        no('Las dos por igual', 'Una sirve para crecer y reparar; la otra para algo distinto.'),
      ], 'Hay cuatro confusiones típicas. Mira.'),
      28: { pistas: ['Recuerda qué división reduce el número.', 'Y qué pasa cuando dos gametos se juntan.'] },
      29: q('Un vivero propaga rosas solo con pedazos de tallo. ¿Las hijas tendrán flores de otro color?', [
        no('Sí, porque cada planta es distinta', 'Eso pasa cuando hay dos progenitores. ¿Cuántos hay en un esqueje?'),
        si('No: tienen el mismo ADN de la madre'),
        no('Sí, porque el suelo nuevo les cambia los genes', 'El suelo puede hacer la planta más grande o más chica, pero no reescribe su ADN.'),
      ], 'Decide primero el Sí o el No.'),
      30: { pistas: ['Sin pareja no hay mezcla.', 'Piensa qué puede salir mal al copiar el ADN.'] },
    },
    final: { elige: 'Para cerrar: una especie tiene 40 cromosomas en la piel. ¿Cuántos tienen su gameto y su cigoto?', opciones: [
      no('Gameto 40 y cigoto 80', 'Así el número se duplicaría en cada generación. ¿Qué evita eso?'),
      si('Gameto 20 y cigoto 40'),
      no('Gameto 20 y cigoto 20', 'El cigoto junta dos gametos. ¿Cuánto suman?'),
    ], bien: 'Copiar con mitosis, reducir y barajar con meiosis, y juntar en el cigoto: ya sigues la vida de una célula.' },
    nota: 'Las figuras muestran pocos cromosomas para que se vean. Las mutaciones y el intercambio de trozos son más complejos de lo que aquí se cuenta.',
  };
})();
;
//#archivo js/tutor-icf-cn-herencia-3.js
// Clase con tutor de icf-cn-herencia-3 (variación, mutación, selección natural y artificial, adaptación, pruebas de la
// evolución). Errores previos reales: «el animal cambia para sobrevivir», «la mutación aparece porque hace falta», «venimos del chimpancé».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-herencia-3'] = {
    saludo: 'Hoy vas a entender cómo cambia una especie con el tiempo sin que nadie lo planee, y por qué un antibiótico mal tomado deja bacterias más difíciles. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un río hay peces grandes y pequeños. Llega una red de huecos grandes que atrapa a los grandes. Años después, ¿qué pasa?', [
        no('Los peces grandes se encogen para escapar', 'Un pez adulto no puede encogerse. ¿Quiénes quedan para tener crías?'),
        si('Hay más peces pequeños en el río'),
        no('Nada: la red no cambia la especie', 'La red no toca a los pequeños. ¿Quiénes dejan más hijos entonces?'),
      ], 'Mira el río.'),
      3: q('Un caracol pierde un pedazo de concha en un golpe. ¿Sus hijos nacen con la concha rota?', [
        no('Sí, porque lo heredan', 'Un golpe le rompió la concha, no le cambió el ADN. ¿Qué es lo que pasa a los hijos?'),
        si('No'),
        no('Solo algunos', 'Lo que se hereda va en el ADN de los óvulos y espermatozoides. ¿Un golpe llega hasta ahí?'),
      ], 'No todas las diferencias cuentan.'),
      5: q('Una mutación es un error al copiar el ADN. ¿Cuándo aparece?', [
        no('Cuando el animal la necesita', 'El ADN no sabe qué le conviene al animal. ¿Puede un error elegir a propósito?'),
        si('Al azar'),
        no('Solo cuando el ambiente cambia', 'Los errores al copiar ocurren todo el tiempo, haya cambio o no.'),
      ], 'Mira cómo se cuela un error.'),
      6: { pistas: ['Compara casilla por casilla, la de arriba con la de abajo.'] },
      7: {
        antes: [{ elige: 'Hay pocos escarabajos oscuros y muchos claros. Los pájaros ven mejor a los claros. ¿Qué cambia con las generaciones?', opciones: [
          no('Los claros se oscurecen para esconderse', 'Un escarabajo no cambia de color a voluntad. ¿Quiénes llegan vivos a tener crías?'),
          si('Hay cada vez más oscuros'),
          no('Los pájaros aprenden a cazar oscuros', 'Puede pasar después, pero mientras tanto, ¿a quiénes se comen más?'),
        ], bien: 'Mira la proporción.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un curso donde la profesora saca a quien llega tarde: nadie se volvió puntual de un día a otro, pero al final quedan más puntuales en el salón.' }],
      },
      9: q('En un pasto seco con aves, ¿qué pasa con los saltamontes pardos frente a los verdes?', [
        no('Se vuelven verdes para esconderse', 'Ningún saltamontes cambia de color en vida. ¿Cuáles ven más fácil las aves?'),
        si('Sobreviven más y dejan más crías'),
        no('Nada: todos sobreviven igual', 'En pasto seco, uno de los colores resalta. ¿Cuál se comen las aves?'),
      ], 'Son cuatro pasos.'),
      10: { antes: [{ solo: 'cero', di: 'Primero piensa en qué color de pasto se esconde mejor un saltamontes pardo.' }] },
      11: q('Una bacteria resistente al antibiótico, ¿apareció porque el antibiótico la obligó?', [
        no('Sí, se defendió cambiando su ADN', 'Las bacterias no eligen sus mutaciones. ¿Qué hace el antibiótico con las que no resisten?'),
        si('No: ya estaba y el antibiótico la escogió'),
        no('Sí, el antibiótico le pasó la resistencia', 'El antibiótico ataca, no regala genes. ¿Quién sobrevive al ataque?'),
      ], 'Primero la variación, después la selección.'),
      13: q('Una liebre blanca vive en la nieve. Si la llevas a un bosque sin nieve, ¿su color la ayuda?', [
        no('Sí, el blanco siempre ayuda', 'Sobre hojas cafés y verdes, ¿se esconde o resalta?'),
        si('No: ahí resalta y la ven'),
        no('Sí, porque se vuelve parda', 'Una liebre no cambia su color heredado por cambiar de lugar.'),
      ], 'Mira cómo depende del ambiente.'),
      14: { pistas: ['En pasto verde, ¿qué color se ve más?'] },
      15: q('¿Los humanos venimos del chimpancé?', [
        no('Sí, el chimpancé evolucionó en humano', 'Si fuera así, ¿por qué siguen existiendo chimpancés?'),
        si('No: los dos venimos de un antepasado común'),
        no('No: no tenemos nada en común', 'Compartimos muchísimo ADN y huesos. Eso apunta a un pariente compartido.'),
      ], 'Hay cuatro ideas equivocadas. Mira.'),
      16: { pistas: ['Desconfía de las frases con «para poder».'] },
      17: q('Un agricultor siembra solo semillas de sus tomates más grandes. Tras muchas cosechas, ¿qué pasa?', [
        no('Nada: el tamaño no se hereda', 'Si se hereda, al escoger siempre los grandes, ¿qué tamaño tendrán sus hijos?'),
        si('Casi todos sus tomates son grandes'),
        no('Los tomates pequeños se vuelven grandes', 'Ninguna mata pequeña crece de golpe. Lo que cambió fue quién se reprodujo.'),
      ], 'Ahora escoge una persona.'),
      19: q('Una bacteria se vuelve resistente en un hospital, en pocos años. ¿Sirve eso como prueba de la evolución?', [
        no('No: la evolución solo se ve en fósiles', 'Los fósiles son una prueba, pero no la única. ¿Se puede ver cambiar una población hoy?'),
        si('Sí: es evolución ocurriendo ahora'),
        no('No: las bacterias no evolucionan', 'Las bacterias tienen variación y herencia. ¿Qué les impide cambiar como población?'),
      ], 'Muchas pruebas apuntan a lo mismo.'),
      21: q('En unas capas de roca, ¿dónde están los fósiles más antiguos?', [
        no('Arriba, porque se ven primero', 'Las capas se depositan una encima de otra, como hojas en una pila. ¿Cuál cayó primero?'),
        si('Abajo'),
        no('En el medio', 'Piensa en una pila de periódicos viejos en la casa. ¿Dónde queda el más viejo?'),
      ], 'Léelas en orden.'),
      22: { pistas: ['La forma intermedia va entre el grupo del que viene y el grupo al que se parece.'] },
      23: {
        antes: [{ elige: 'Tu brazo, la aleta de una ballena y el ala de un murciélago se ven muy distintos. ¿Qué crees que tienen por dentro?', opciones: [
          no('Huesos totalmente distintos', 'Mira el orden: un hueso, luego dos, luego los dedos. ¿Se repite en los tres?'),
          si('Los mismos huesos en el mismo orden'),
          no('No tienen huesos parecidos: hacen cosas distintas', 'Sirven para cosas distintas, sí. Pero mira debajo de la piel.'),
        ], bien: 'Fíjate en los huesos, no en la forma.' }],
        despues: [{ vamos: 23, otra: 'Es como la misma casa en planos de tres arquitectos: uno hace cocina donde otro hace baño, pero las vigas van en el mismo sitio porque partieron del mismo plano.' }],
      },
      24: {
        antes: [{ elige: 'Se compara un gen en tres especies. A y B difieren en una letra; A y C, en cuatro. ¿Quién es más pariente de A?', opciones: [
          no('C, porque tiene más cambios', 'Más cambios quiere decir más tiempo separados. ¿Eso es cercanía?'),
          si('B'),
          no('Las dos igual: es el mismo gen', 'Es el mismo gen, pero no está escrito igual. Cuenta las diferencias.'),
        ], bien: 'Mira el ADN.' }],
        despues: [{ vamos: 24, otra: 'Es como una carta copiada a mano muchas veces: entre menos errores tienen dos copias, más cerca están de la misma copia original.' }],
      },
      25: { pistas: ['Compara cada fila con la primera, casilla por casilla.'] },
      26: q('La gráfica de peces pequeños sube y luego se aplana. ¿Por qué se aplana?', [
        no('Porque la red dejó de pescar', 'La red sigue igual. Si casi todos ya son pequeños, ¿cuánto más puede subir?'),
        si('Porque ya casi todos son pequeños'),
        no('Porque los peces dejaron de reproducirse', 'Siguen teniendo crías. Lo que pasa es que ya no queda mucho por cambiar.'),
      ], 'Mira dónde empieza y dónde se aplana.'),
      27: { antes: [{ solo: 'cero', di: 'Sin la red, pregúntate si ser pequeño sigue dando alguna ventaja.' }] },
      28: q('De 50 caracoles, 10 eran rayados. Tras llegar las aves quedan 8 rayados y 12 lisos. ¿Qué pasó con el porcentaje de rayados?', [
        no('Bajó, porque hay menos rayados', 'Hay menos, sí. Pero el grupo entero también se achicó. ¿Qué parte son ahora?'),
        si('Subió'),
        no('Quedó igual', 'Compara 10 de 50 con 8 de 20. ¿Son la misma fracción?'),
      ], 'Hazlo con el total de cada momento.'),
      29: { pistas: ['Primero suma para tener el total.'] },
      30: q('Hoy casi todos los colibríes de una isla tienen el pico largo. ¿Qué lo explica mejor?', [
        no('Se les estiró el pico de tanto buscar néctar', 'Lo que se estira en vida no llega al ADN de las crías.'),
        si('Los de pico largo comían mejor y dejaban más crías'),
        no('Decidieron tener el pico largo', 'Nadie decide sus genes. Busca la opción con variación y ventaja.'),
      ], 'Mira cómo caen las demás.'),
      31: { pistas: ['La resistencia ya existía en unas pocas antes del herbicida.'] },
    },
    final: { elige: 'Para cerrar: alguien toma un antibiótico solo dos días y lo deja. ¿Por qué eso es peligroso?', opciones: [
      no('Porque las bacterias aprenden a resistir', 'Las bacterias no aprenden. ¿Cuáles quedan vivas tras dos días de ataque?'),
      si('Porque sobreviven las más resistentes y se multiplican'),
      no('Porque el antibiótico se vuelve veneno', 'El antibiótico no cambia. Lo que cambia es la población de bacterias que queda.'),
    ], bien: 'Variación que ya existía, un ambiente que escoge y la herencia: así cambia una población.' },
    nota: 'Los ejemplos están simplificados: en la vida real la selección actúa sobre muchos rasgos a la vez y tarda muchas generaciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-indaga-1.js
// Clase con tutor de icf-cn-indaga-1 (observar, preguntar y probar; variables, control, hipótesis, informe y diseño).
// Antes de cada explicación va una predicción de la vida diaria; los errores son ideas previas reales sobre experimentar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-1'] = {
    saludo: 'Hoy vas a aprender a hacerle preguntas a la naturaleza y a montar una prueba justa para que te responda. Yo pregunto primero y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Un balón blando casi no rebota y uno bien inflado sube mucho. ¿Qué es lo primero que haría alguien curioso con eso?', [
        no('Decir que todos los balones rebotan igual', 'Acabas de ver dos rebotes distintos. ¿Cuadra decir que son iguales?'),
        si('Preguntarse si el aire cambia cuánto rebota y probarlo'),
        no('Comprar el balón más caro', 'Eso resuelve el partido, no la duda. ¿Qué quieres averiguar sobre el rebote?'),
      ], 'Así nace un experimento. Mira.'),
      3: q('Quieres saber si el abono hace crecer más a una planta. ¿Qué responde mejor la duda?', [
        no('Preguntarle al vendedor del abono', 'El vendedor tiene una opinión, y además le conviene. ¿Quién no puede mentirte aquí?'),
        no('Abonar una planta y ver si te parece bonita', '«Bonita» cambia según quién mire. ¿Cómo comparas sin depender del gusto?'),
        si('Dos plantas, solo una con abono, y medir cuánto crece cada una'),
      ], 'La naturaleza responde con medidas. Mira.'),
      5: q('Tres plántulas miden 4, 5 y 9 cm. Si quieres un solo número que las resuma a todas, ¿cuál sería?', [
        no('9 cm, la más alta', 'La más alta es solo una de tres. ¿Qué pasa con las otras dos en ese resumen?'),
        no('18 cm, la suma', 'Ninguna plántula mide 18. La suma junta todo, pero falta repartirla. ¿Entre cuántas?'),
        si('6 cm'),
      ], 'Ese resumen se llama promedio. Mira cómo sale.'),
      6: { antes: [{ solo: 'cero', di: 'El promedio se arma en dos pasos: primero **sumas** todas las medidas y después **repartes** la suma entre cuántas son.' }] },
      7: q('Dos vasos con el mismo hielo. A uno le echas sal y además lo pones al sol. Se derrite más rápido. ¿Qué puedes concluir?', [
        no('Que la sal derrite el hielo', 'También estaba al sol. ¿Cómo sabes que no fue el sol el que hizo el trabajo?'),
        no('Que el sol derrite el hielo', 'También tenía sal. Mira cuántas cosas distintas tenía ese vaso.'),
        si('No se sabe cuál de las dos fue'),
      ], 'Por eso se cambia solo una cosa. Mira.'),
      9: q('Riegas plantas con distinta cantidad de agua y mides cuánto crecen. ¿Cuál es la variable que tú cambias a propósito?', [
        no('Lo que crecen', 'El crecimiento lo lees después con la regla. ¿Qué decidiste tú antes de empezar?'),
        si('El agua'),
        no('La tierra de la maceta', 'La tierra la dejas igual para no confundirte. ¿Qué fue distinto en cada matera?'),
      ], 'Hay tres papeles en todo experimento. Míralos.'),
      10: { pistas: ['Pregunta a cada cosa: ¿la escogí yo antes, la leo después o la dejé igual?', 'Lo que se lee con el reloj es lo que depende; lo que eliges entre tres opciones es lo que cambias.'] },
      11: {
        antes: [{ elige: 'Un carro baja por rampas de 10, 20 y 30 cm y se mide lo lejos que rueda. ¿Qué papel tiene la distancia que rueda?', opciones: [
          no('Es lo que se cambia a propósito', 'La distancia no la escoges tú: sale sola al soltar el carro. ¿Qué escogiste antes?'),
          si('Es lo que se mide'),
          no('Es lo que se deja igual', 'Si quedara igual, no habría nada que comparar. Lo que se deja igual es el carrito y el piso.'),
        ], bien: 'Míralo armado paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en cocinar arroz: tú escoges cuánta agua echas, después miras cómo quedó, y usas siempre la misma olla para no confundirte.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Truco para repartir los papeles: lo que **escoges antes** de lanzar se cambia; lo que **lees después** se mide; lo que no debe estorbar se deja igual.' }] },
      13: q('¿Cuál de estas frases es una hipótesis, algo que los datos podrían desmentir?', [
        no('«Las plantas de sombra son las más bonitas»', 'Eso es un gusto: ninguna regla mide lo bonito. ¿Cómo la tumbarías con datos?'),
        si('«Con más luz, la planta crecerá más»'),
        no('«¿La luz influye en las plantas?»', 'Esa todavía pregunta, no responde. Una hipótesis se arriesga a decir qué pasará.'),
      ], 'La buena se arriesga. Mira las tres.'),
      15: q('En un informe sobre clavos que se oxidan, «el clavo con sal tuvo óxido en 3 días» es…', [
        no('La hipótesis', 'La hipótesis se escribe antes de probar, en futuro. Esta frase ya trae lo que pasó.'),
        si('Un resultado'),
        no('La pregunta', 'Una pregunta todavía no afirma nada y lleva signos. Esta da una medida.'),
      ], 'Cada parte del informe tiene su momento. Míralas.'),
      16: { pistas: ['Busca primero los signos de pregunta y el verbo en futuro: esas dos salen rápido.', 'Entre las que quedan, la que trae un número es lo medido; la otra resume lo que se vio.'] },
      17: q('Un informe dice: «la cocina era la misma para todos los aguacates». Alguien afirma que estaban en cocinas distintas. ¿Qué haces?', [
        no('Le crees: puede que sí', 'Hay una oración escrita que habla justo de eso. ¿Qué dice?'),
        si('Lo desmientes con esa oración del informe'),
        no('Dices que no se puede saber', 'Sí se puede: el informe trata ese tema. Busca la palabra clave «cocina».'),
      ], 'Desmentir es señalar lo escrito. Mira cómo.'),
      19: {
        antes: [{ elige: 'Solo hay una planta con abono y creció 10 cm. ¿Ya sabes si el abono sirvió?', opciones: [
          no('Sí, 10 cm es mucho', '¿Mucho comparado con qué? Sin otra planta al lado, no sabes cuánto habría crecido igual.'),
          no('Sí, si el abono es bueno', 'Que la marca sea buena es una opinión. Los datos tienen que mostrarlo.'),
          si('No, falta una planta sin abono para comparar'),
        ], bien: 'Esa planta de comparación tiene nombre. Mira.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un estudiante mejoró con tutorías: necesitas ver a uno parecido que no las tomó. Si no, no sabes si habría mejorado igual.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'El control se parece en **todo** al grupo que recibe lo que se prueba. La única diferencia es que a él no se lo dan.' }] },
      21: q('Una tabla dice: rampa de 10, 20 y 30 cm, el carro rodó 40, 80 y 120 cm. ¿Se puede afirmar que un carro más pesado llega más lejos?', [
        no('Sí, se deduce de la tabla', 'Deducir es unir datos que están ahí. ¿En la tabla aparece el peso por algún lado?'),
        no('Sí, lo dice la tabla', 'Revisa las columnas: altura y distancia. Ninguna habla de peso.'),
        si('No, el peso nunca se cambió'),
      ], 'Hay tres escalones: lo dice, se deduce o no se sabe. Mira.'),
      22: { pistas: ['Para cada frase, pregunta: ¿está escrita tal cual, sale de comparar 5 con 1, o habla de algo que nadie probó?'] },
      23: q('Conclusión: «con más aire, el balón rebota más». Dato: el balón se compró un lunes. ¿Qué hace ese dato?', [
        no('La apoya', 'Imagina que es cierto: ¿te hace creer más que el aire cambia el rebote?'),
        no('La debilita', 'Imagina que es cierto: ¿te hace dudar del aire? El día de compra no toca ese tema.'),
        si('No pesa: no habla ni del aire ni del rebote'),
      ], 'Cada dato se pesa como en una balanza. Mira.'),
      24: { pistas: ['Supón que el dato es verdad. ¿Te hace creer más, menos o igual en la conclusión?'] },
      25: {
        antes: [{ elige: 'Pruebas si el piso cambia lo que rueda un carrito. Cada piso se prueba una vez. ¿Qué arriesgas?', opciones: [
          no('Nada: una prueba basta', 'Un empujón sin querer puede dañar esa única prueba. ¿Cómo lo notarías?'),
          si('Que una prueba rara te engañe sin que lo notes'),
          no('Que se gaste el carrito', 'El carrito aguanta. El problema es creerle a un solo resultado que pudo salir raro.'),
        ], bien: 'Por eso el plan incluye repetir. Mira.' }],
        despues: [{ vamos: 25, otra: 'Si tiras una moneda una vez y sale cara, no concluyes que siempre sale cara. Repetir es lo que separa la regla de la casualidad.' }],
      },
      26: { pistas: ['Lo que escoges distinto es el tamaño; ¿qué lees con el cronómetro?', 'Lo que no debe estorbar es desde dónde los sueltas.'] },
      27: q('Para probar la bolsa de papel en aguacates, metes los de bolsa en el horno apagado y los otros en la nevera. ¿Qué falla?', [
        no('Nada: uno tiene bolsa y otro no', 'Revisa también dónde quedó cada grupo. ¿Solo la bolsa es distinta?'),
        si('Cambian dos cosas: la bolsa y el lugar'),
        no('Que deberían ser todos con bolsa', 'Si todos tuvieran bolsa, no habría con qué comparar. Ese es otro error.'),
      ], 'Hay tres errores que dañan una prueba. Míralos.'),
      29: q('Pregunta: ¿la tapa evita que el agua se evapore? ¿Qué diseño la responde?', [
        no('Un vaso con tapa al sol y otro sin tapa a la sombra', 'Ahí cambian la tapa y el sol a la vez. ¿Cuál de las dos explicaría la diferencia?'),
        no('Un solo vaso con tapa', 'Sin un vaso sin tapa al lado, ¿cómo sabes cuánto se habría evaporado sin ella?'),
        si('Dos vasos iguales en el mismo sitio, uno con tapa y otro sin'),
      ], 'Así se descartan las trampas. Mira.'),
      30: { antes: [{ solo: 'cero', di: 'Para cada diseño, cuenta qué es distinto entre los grupos. Si hay más de una cosa, o no hay grupo para comparar, descártalo.' }] },
    },
    final: { elige: 'Para cerrar: quieres saber si la música hace que tu perro coma más. ¿Qué plan responde de verdad?', opciones: [
      no('Ponerle música un día y ver si comió mucho', 'Un solo día y sin comparar. ¿Mucho comparado con qué?'),
      si('Varios días con y sin música, misma comida y misma hora, y medir cuánto come'),
      no('Ponerle música y cambiarle la comida por una más rica', 'Si come más, ¿fue la música o la comida rica? Cambiaste dos cosas.'),
    ], bien: 'Una sola cosa cambia, hay con qué comparar, se repite y se mide. Eso es investigar.' },
    nota: 'Los experimentos de la lección son sencillos y caseros. En la ciencia real también se cuidan el tamaño de la muestra y el azar, que aquí solo se asoman con «repetir y promediar».',
  };
})();
;
//#archivo js/tutor-icf-cn-indaga-2.js
// Clase con tutor de icf-cn-indaga-2 (leer datos: influye o no, tendencias, conclusiones, repetir, aislar, causa y predicción).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al concluir con datos.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-indaga-2'] = {
    saludo: 'Hoy vas a leer datos como lo hace un científico: qué influye, hacia dónde van y qué se puede decir sin inventar. Primero predices, luego miramos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Llenas un balde con baldes de tres colores y tarda 40, 40 y 40 segundos. ¿Qué te dice eso del color?', [
        no('Que influye mucho', 'Si influyera, al cambiar el color cambiaría el tiempo. ¿Cambió?'),
        si('Que no influye en el llenado'),
        no('Que hay que repetir con más colores para saber algo', 'Repetir nunca sobra, pero con estos datos ya se ve algo claro. ¿Se movió el tiempo?'),
      ], 'Ahora mira qué pasa con la llave.'),
      2: { antes: [{ solo: 'cero', di: 'Lee cada lista de izquierda a derecha, como una historia: ¿los números van creciendo, bajando o se quedan quietos?' }] },
      3: q('Un amigo anota: «el agua al sol estaba fresca». ¿Eso es un dato con el que se pueda comparar?', [
        no('Sí, dice cómo estaba el agua', '«Fresca» para ti puede ser «tibia» para otro. ¿Con qué número la comparas después?'),
        si('No: le falta un número con su unidad, como 18 °C'),
        no('Sí, si lo dice un experto', 'Aunque lo diga un experto, sin número no puedes saber cuánto cambió a los cinco minutos.'),
      ], 'Mira cómo nacen los datos en una tabla.'),
      5: q('Una torre de 3 bloques pasa a tener 12. ¿Cuántas veces creció?', [
        no('9 veces', 'Restar dice cuántos bloques más hay, no cuántas veces cabe la torre vieja en la nueva.'),
        si('4 veces'),
        no('3 veces', 'Prueba: 3 torres de 3 bloques, ¿cuántos bloques dan? Compara con 12.'),
      ], 'Para eso hay palabras: duplicar, triplicar, cuadruplicar.'),
      7: q('Con 1, 2, 3 y 4 cucharadas de sal, el hielo tarda 40, 34, 28 y 22 minutos. ¿Cuánto tardaría con 5?', [
        no('Cero: ya no se forma hielo', 'La lista baja de a poco, no se desploma. ¿Cuánto baja en cada cucharada?'),
        si('Unos 16 minutos'),
        no('22 minutos: ya no baja más', 'Nada en los datos dice que se detenga. ¿Qué ha pasado en cada paso hasta ahora?'),
      ], 'Mira la tendencia y cuánto baja en cada paso.'),
      8: { pistas: ['Mira cuánto baja de 48 a 40 y de 40 a 32.', 'Si baja lo mismo una vez más, resta ese mismo número a 32.'] },
      9: {
        antes: [{ elige: 'En un reloj de arena, con 50, 100 y 150 g tarda 15, 30 y 45 s. ¿Cuántas veces creció el tiempo de la primera a la última?', opciones: [
          no('30 veces', 'Restar 45 − 15 dice cuántos segundos más, no cuántas veces. Divide el nuevo entre el viejo.'),
          no('100 veces', 'Esos 100 son gramos de diferencia en la arena. Aquí preguntamos por el tiempo.'),
          si('El triple'),
        ], bien: 'Cada serie se lee por separado. Mira.' }],
        despues: [{ vamos: 9, otra: 'Es como dos termómetros en dos cuartos: cada uno te cuenta su historia. No mezclas las lecturas de uno con las del otro.' }],
      },
      10: { pistas: ['Divide 600 entre 200 para el agua, y aparte 8 entre 4 para el tiempo.', 'Si las dos divisiones dan distinto, el tiempo crece, pero no al mismo ritmo que el agua.'] },
      11: q('Probaron veinte pilas de una marca y duraron 9 horas. ¿Qué conclusión no dice de más?', [
        no('Todas las pilas del mundo duran 9 horas', '¿Probaron pilas de otras marcas? Cuidado con «todas».'),
        si('Esas pilas de esa marca duraron 9 horas'),
        no('Duran 9 horas porque tienen buen material', 'Nadie investigó el material. Esa causa salió de la imaginación, no de los datos.'),
      ], 'Ojo con «todos», «siempre» y «porque».'),
      13: q('Antes de medir, alguien dice: «la arena gruesa tardará más». ¿Qué clase de oración es?', [
        no('Un dato', 'Un dato se lee en el cronómetro después de medir. ¿Ya midieron?'),
        no('Una conclusión', 'La conclusión llega al final, mirando lo medido. Esta se dijo antes.'),
        si('Una hipótesis'),
      ], 'Se distinguen por cuándo se dijo cada una.'),
      14: { antes: [{ solo: 'cero', di: 'Pista de palabras: «debería» o «tardará» suenan a hipótesis; un número con unidad es dato; una idea general que junta todo es conclusión.' }] },
      15: q('Quieres saber si la hora cambia la sombra de un palo. ¿Qué va justo antes de medir?', [
        no('Concluir', 'No puedes concluir sobre medidas que aún no tienes.'),
        si('Diseñar: mismo palo, mismo sitio, varias horas'),
        no('Escribir la pregunta otra vez', 'La pregunta ya está. Ahora falta decidir cómo vas a medir sin que nada estorbe.'),
      ], 'Cada paso necesita lo que dejó el anterior. Mira el orden.'),
      17: q('Mateo dice: «en el reloj de arena nada influye». ¿Qué frase lo desmiente?', [
        no('«Con 50 g tardó 15 s»', 'Un dato suelto no compara nada. ¿Contra qué lo pones para ver un cambio?'),
        si('«Con más arena, siempre tardó más»'),
        no('«Nada influye en el reloj»', 'Eso repite lo de Mateo. Necesitas algo que muestre lo contrario.'),
      ], 'Basta una variable que mueva el resultado. Mira.'),
      19: q('Cronometras cuatro veces lo mismo: 5.1, 4.9, 5.0 y 9.2 segundos. ¿Qué haces con el 9.2?', [
        no('Lo uso, porque también lo medí', 'Medirlo no lo hace confiable. ¿Se parece a los otros tres?'),
        si('Lo reviso o repito: algo pasó al medirlo'),
        no('Me quedo solo con él: es el más grande', 'Lo grande no es lo correcto. Tres medidas cuentan otra historia.'),
      ], 'Repetir destapa los errores. Mira.'),
      21: {
        antes: [{ elige: 'Quieres probar solo si el grosor de la arena cambia el tiempo. Un par usa arena fina con hueco chico y gruesa con hueco grande. ¿Sirve?', opciones: [
          no('Sí: la arena es distinta', 'También es distinto el hueco. Si cambia el tiempo, ¿a cuál de las dos le echas la culpa?'),
          si('No: cambian dos cosas'),
          no('Sí, si se repite muchas veces', 'Repetir no arregla una prueba que mezcla dos causas. Repetirías la misma confusión.'),
        ], bien: 'Mira cómo se cuenta lo que cambia en cada par.' }],
        despues: [{ vamos: 21, otra: 'Es como saber si unos zapatos nuevos te hacen correr más rápido: si además cambias de pista, ya no sabes si fueron los zapatos.' }],
      },
      22: { pistas: ['En cada prueba, haz una lista corta de lo que cambia además de la hora.', 'Sirven las que solo tienen una cosa en esa lista.'] },
      23: q('En invierno se venden más botas y también hay más gripas. ¿Las botas causan la gripa?', [
        no('Sí: suben juntas', 'Subir juntas no prueba que una empuje a la otra. ¿Hay algo que mueva a las dos?'),
        si('No: el invierno mueve a las dos'),
        no('Sí, si se repite cada año', 'Aunque pase cada año, sigue faltando el experimento que cambie solo las botas.'),
      ], 'Ir juntos no es causar. Mira.'),
      24: { antes: [{ solo: 'cero', di: 'Cuando dos cosas van juntas, lo único seguro es justo eso: que van juntas. Decir «causa» pide un experimento donde cambie una sola cosa.' }] },
      25: {
        antes: [{ elige: 'Un tanque tenía 15 L y sube a 19, 23 y 27 en los minutos 1, 2 y 3. ¿Cuántos litros tendrá en el minuto 6?', opciones: [
          no('54 litros: el doble de 27', 'Doblar sirve si lo de antes también se dobló. ¿15 a 27 es el doble?'),
          si('39 litros'),
          no('33 litros', 'Solo sumaste 6 a 27. Pero sube 4 por minuto, y faltan tres minutos más.'),
        ], bien: 'Míralo paso a paso, y ojo con el límite.' }],
        despues: [{ vamos: 25, otra: 'Piensa en una alcancía donde metes la misma moneda cada día: lo que tienes es lo del principio más los días por la moneda. Hasta que se llena.' }],
      },
      26: { pistas: ['Primero mira cuánto pierde en 4 horas: 4 veces lo de una hora.', 'Para saber cuánto dura, pregunta cuántas veces caben 2 cm en 18 cm.'] },
      27: q('Una máquina llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s. ¿Cuánto tarda con 15 botellas?', [
        no('24 s: de 9 a 15 sumo 6', 'Sumar 6 segundos sería como si cada botella tardara 1 s. ¿Cuánto tarda cada botella aquí?'),
        si('30 s'),
        no('21 s', 'Sumaste 3 a 18 como si siempre subiera de a 3. Fíjate cuántas botellas más hay y cuánto pide cada una.'),
      ], 'Proporcional quiere decir que todo crece las mismas veces.'),
      28: { pistas: ['¿Cuántas veces cabe 5 L en 20 L? Haz crecer los minutos igual.'] },
      29: q('Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', [
        no('12 000 pesos', 'Así pagarías 4 cuadernos, no 8. ¿Cuántas veces creció la cantidad?'),
        si('24 000 pesos'),
        no('14 000 pesos', 'Sumar 8 000 no cuadra con el precio de cada cuaderno. Mira cuánto vale uno.'),
      ], 'Ese es uno de tres errores frecuentes. Míralos.'),
      31: q('Vasos con 50, 100 y 150 mL al sol bajaron 4, 4 y 4 mL en una hora. ¿Qué conclusión apoyan los datos?', [
        no('El vaso con más agua pierde más', 'Suena lógico, pero mira los datos: ¿alguno perdió más?'),
        no('Siempre se pierden 4 mL por hora', '¿Se midió más de una hora, o en otros días? Ojo con «siempre».'),
        si('En esa hora, los tres vasos perdieron lo mismo'),
      ], 'Así se cazan las trampas del examen.'),
      32: { antes: [{ solo: 'cero', di: 'Antes de leer las opciones, describe la tabla con tus palabras. Después busca la opción que diga eso y nada más.' }] },
    },
    final: { elige: 'Para cerrar: con 1, 2 y 3 vasos de agua por día, un frijol creció 2, 4 y 6 cm en una semana. ¿Qué se puede decir?', opciones: [
      no('Con 10 vasos crecerá 20 cm', 'Nadie probó 10 vasos, y las plantas también se ahogan. ¿Hasta dónde vale la tendencia?'),
      si('En esa semana, con más agua creció más'),
      no('El agua es lo único que hace crecer al frijol', 'La luz y la tierra no se probaron. «Lo único» dice mucho más de lo medido.'),
    ], bien: 'Leer la serie, ver la tendencia y no decir más que los datos: así se concluye.' },
    nota: 'Los datos de las figuras son redondos y parejos para que la idea se vea. En la vida real las medidas bailan un poco y por eso se repiten y promedian.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-1.js
// Clase con tutor de icf-cn-materia-1 (partículas, estados, cambios físicos y químicos, tramo plano y densidad). Las preguntas
// parten de ideas previas reales: «al calentar las partículas crecen», «lo evaporado desaparece», «lo pesado se hunde».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-1'] = {
    saludo: 'Hoy vas a entender por qué un tronco enorme flota, por qué el agua que hierve no se calienta más y a dónde se va el charco que se seca.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un globo grande inflado y una moneda pequeña. ¿Qué crees que tiene más espacio ocupado?', [
        no('La moneda, porque pesa más', 'Pesar más habla de la masa, no del espacio. ¿Cuál ocupa más lugar en la mesa?'),
        si('El globo'),
        no('Ocupan lo mismo si pesan igual', 'Una almohada y un ladrillo pueden pesar igual y ocupar muy distinto.'),
      ], 'Son medidas distintas. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Un cm³ ocupa lo mismo que un mL. Lo que mete la piedra se suma a lo que ya había.' }] },
      2: { pistas: ['Mira la unidad que acompaña a cada número.'] },
      3: q('Echas una gota de tinta en agua quieta y nadie revuelve. ¿Qué crees que pasa?', [
        no('Se queda donde cayó', 'Si las partículas estuvieran quietas, sí. Pero ¿has visto cómo se riega un olor en la casa?'),
        si('Se riega sola'),
        no('Desaparece', 'La tinta sigue ahí: el agua se tiñe. Solo se repartió.'),
      ], 'Las partículas nunca se quedan quietas.'),
      4: { pistas: ['El aire infla una bomba: ocupa espacio. ¿Cuál de la lista no llena nada ni tiene masa?'] },
      5: {
        antes: [{ elige: 'Calientas un trozo de hielo hasta volverlo vapor. ¿Qué crees que les pasa a sus partículas?', opciones: [
          no('Se hacen más grandes', 'Si crecieran, cada gota de vapor sería una partícula gigante. Lo que cambia es otra cosa.'),
          si('Se separan y se mueven más'),
          no('Desaparecen poco a poco', 'Si enfrías el vapor vuelve a ser agua. ¿De dónde saldría, si hubieran desaparecido?'),
        ], bien: 'Míralo con las doce partículas.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un salón: en clase, todos sentados (sólido); en el recreo, caminando entre puestos (líquido); a la salida, cada uno por su lado (gas). Las personas son las mismas.' }],
      },
      6: { pistas: ['Las partículas siguen siendo las mismas: ¿se juntan o se separan al enfriar?'] },
      7: q('Echas leche de una caja a un vaso. ¿Qué crees que pasa con su forma?', [
        no('Conserva la forma de la caja', 'Eso hace un sólido, como un ladrillo. ¿La leche se queda como un cubo?'),
        si('Toma la forma del vaso'),
        no('Llena todo el cuarto', 'Eso hace un gas. La leche se queda abajo, en el vaso.'),
      ]),
      8: { pistas: ['Pregunta cuál conserva forma, cuál toma la del recipiente y cuál lo llena todo.'] },
      9: q('Rompes un vidrio en mil pedazos. ¿Qué clase de cambio crees que es?', [
        no('Químico: quedó totalmente distinto', 'Se ve distinto, pero cada pedazo ¿sigue siendo vidrio?'),
        si('Físico: sigue siendo vidrio'),
        no('No es un cambio', 'Algo sí cambió: la forma. La pregunta es si cambió la sustancia.'),
      ], 'No basta con que se vea distinto. Mira.'),
      10: { pistas: ['En cada caso pregunta: ¿al final hay una sustancia nueva o solo otra forma?'] },
      11: {
        antes: [{ elige: 'Calientas hielo a 0 °C y se está derritiendo. ¿Qué crees que hace el termómetro mientras quede hielo?', opciones: [
          no('Sigue subiendo parejo', 'La llama da energía, sí. Pero ¿en qué se gasta mientras el hielo se suelta?'),
          si('Se queda en 0 °C'),
          no('Baja, porque el hielo enfría', 'La llama está dando energía todo el tiempo. ¿Bajaría?'),
        ], bien: 'Ese es el tramo plano. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como pagar una deuda: mientras sigas abonando, tu saldo no sube. Solo cuando terminas de pagar, el dinero empieza a juntarse.' }],
      },
      12: { pistas: ['Todavía hay hielo por derretir. ¿En qué se gasta la energía primero?'] },
      13: { pistas: ['Mira el tramo donde la línea queda plana en 0 °C.'] },
      14: q('«El charco se secó. Para evaporarse, el agua tomó energía del sol.» ¿Cuál oración crees que dice por qué?', [
        no('La primera', 'Esa solo cuenta lo que pasó. Pregúntale «¿por qué?» y mira si responde.'),
        si('La segunda'),
        no('Ninguna, las dos son datos', 'Una de las dos usa «para» y habla de energía: eso suena a causa.'),
      ]),
      15: { pistas: ['Descarta lo que solo cuenta qué se hizo o cómo se veía.'] },
      16: {
        antes: [{ elige: 'Un tronco de 100 kg flota en el río y una moneda se hunde. ¿Qué crees que decide si algo flota?', opciones: [
          no('Lo que pesa: lo liviano flota', 'El tronco pesa mucho más que la moneda y flota. ¿Entonces?'),
          si('Cuánta masa hay en cada pedacito de espacio'),
          no('El tamaño: lo grande flota', 'Un bloque grande de hierro se hunde. El tamaño solo no basta.'),
        ], bien: 'Eso es la densidad.' }],
        despues: [{ vamos: 16, otra: 'Piensa en dos buses del mismo tamaño: uno lleno de gente apretada y otro casi vacío. El apretado es el denso, aunque los dos ocupen lo mismo.' }],
      },
      17: { pistas: ['Divide 120 entre 150 y compara con 1.'] },
      18: { antes: [{ solo: 'cero', di: 'Si queda hundido justo la mitad, su densidad es la mitad de la del agua: 0.5. Busca qué volumen lo logra con 100 g.' }] },
      19: { pistas: ['Con 100 cm³, ¿desde cuántos gramos la densidad pasa de 1?'] },
      20: q('En 10 cm³ la miel tiene 14 g y el agua 10 g. ¿Qué frase crees que se ajusta a los datos?', [
        no('La miel ocupa más espacio', 'Los dos ocupan 10 cm³: el volumen es el mismo. Mira los gramos.'),
        si('La miel es más densa'),
        no('Son igual de densas', 'Mismo volumen y distinta masa. ¿Puede dar la misma densidad?'),
      ]),
      21: { pistas: ['Resta las temperaturas y compara los gramos de los dos líquidos.'] },
      22: q('La ropa se seca al sol sin que el agua llegue a 100 °C. ¿Qué crees que pasó?', [
        no('El agua hirvió en la tela', 'Hervir necesita llegar a 100 °C a nivel del mar. ¿Tu ropa estaba a esa temperatura?'),
        si('El agua se evaporó por la superficie'),
        no('El agua desapareció', 'El agua no se destruye: pasó a algún lado. ¿A dónde?'),
      ], 'Evaporar y hervir no son lo mismo. Mira.'),
      23: { pistas: ['La tarde estaba fresca, lejos de 100 °C, y las partículas no se destruyen.'] },
      24: q('Dos jeringas tapadas, una con aire y otra con agua. Empujas el émbolo. ¿Cuál crees que se deja apretar?', [
        no('La de agua, porque es líquida', 'En el agua las partículas ya están muy juntas. ¿Queda espacio para apretarlas?'),
        si('La de aire'),
        no('Las dos igual', 'Recuerda cuánto espacio hay entre las partículas de un gas y de un líquido.'),
      ]),
      25: { pistas: ['Busca el hecho que no puede ser cierto al mismo tiempo que la frase.'] },
      26: q('Una vela tiene 45 g y ocupa 50 cm³. ¿Crees que flota en el agua?', [
        no('No, porque 45 g es bastante', 'No importa solo la masa. Reparte los gramos entre los cubitos y compara con el agua.'),
        si('Sí, porque su densidad es menor que 1'),
        no('No, porque ocupa más de 1 cm³', 'Casi todo ocupa más de 1 cm³. Lo que cuenta es cuánto le toca a cada cubito.'),
      ]),
      27: { pistas: ['Cada uno de los 40 cubitos debe recibir 2 gramos.'] },
      28: q('Calientas un frasco bien tapado con aire adentro. ¿Qué crees que pasa con su masa?', [
        no('Aumenta: el aire caliente tiene más materia', 'Si nada entra ni sale, ¿de dónde saldría más materia?'),
        si('Se queda igual'),
        no('Disminuye: el aire caliente pesa menos', 'Está tapado. El aire se mueve más, pero no se escapa.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      29: { pistas: ['Revisa si algo entra o sale y qué les pasa de verdad a las partículas.'] },
      30: q('El agua ya está hirviendo y subes la llama. ¿Qué crees que pasa con su temperatura?', [
        no('Sube, porque hay más fuego', 'Recuerda el tramo plano: mientras cambia de estado, la energía se va en otra cosa.'),
        si('Se queda igual, hierve más rápido'),
        no('Baja, porque sale mucho vapor', 'La llama está dando energía. No tiene por qué enfriarse.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      31: { pistas: ['Revisa dónde empieza, si tiene los dos tramos planos y si se queda en 100 mientras hierve.'] },
      32: { antes: [{ solo: 'cero', di: 'En un páramo el aire presiona menos. Recuerda qué pasa entonces con la temperatura a la que hierve el agua.' }] },
      33: { pistas: ['Divide 40 entre 50.'] },
    },
    final: { elige: 'Para cerrar: echas aceite en agua y queda flotando encima. ¿Qué te dice eso?', opciones: [
      no('Que el aceite tiene menos masa en total', 'Puedes echar mucho aceite y sigue arriba. No es la masa total.'),
      si('Que el aceite es menos denso que el agua'),
      no('Que el aceite es un gas', 'El aceite se queda en el vaso y toma su forma. ¿Qué estado es ese?'),
    ], bien: 'Partículas que se mueven, cambios físicos y químicos, tramo plano y densidad: ya lees la materia.' },
    nota: 'Las partículas se dibujan como bolitas: es un modelo. El agua es especial porque al congelarse ocupa un poco más, al revés que casi todo.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-2.js
// Clase con tutor de icf-cn-materia-2 (sustancias puras, mezclas, métodos de separación, orden de los pasos y porcentaje).
// Las preguntas parten de ideas previas reales: «lo parejo es puro», «todo metal se pega al imán», «el filtro atrapa lo disuelto».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-2'] = {
    saludo: 'Hoy vas a pensar como alguien que separa cosas revueltas: arena, sal, aceite y agua. La clave siempre es una sola pregunta: ¿en qué se diferencian?',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Acercas un imán a una puntilla y a un palito de madera. ¿Qué crees que pasa?', [
        no('Atrae a los dos', 'Si atrajera todo, un imán de nevera recogería papeles. ¿Qué tiene la puntilla que la madera no?'),
        si('Atrae la puntilla y no la madera'),
        no('No atrae a ninguno', 'Has visto imanes recoger clavos y alfileres. Algo de aquí sí responde.'),
      ], 'Esa es una seña para separar. Hay más.'),
      1: { antes: [{ solo: 'cero', di: 'Al mezclar, nada se crea ni se pierde. La balanza marca lo que pesaba cada cosa por separado, junto.' }] },
      2: { pistas: ['Imagina cada cosa cerca de un imán y dentro de un vaso con agua.'] },
      3: q('El agua con sal se ve igual que el agua sola. ¿Crees que es una sustancia pura?', [
        no('Sí: si se ve parejo, es puro', 'Pruébala: sabe salada. ¿Cuántas sustancias hay ahí?'),
        si('No: es una mezcla que se ve pareja'),
        no('Sí, porque la sal desapareció', 'La sal no desaparece: si dejas secar el agua, vuelve a aparecer.'),
      ]),
      4: { pistas: ['Busca la que tiene un solo tipo de partícula, aunque las demás se vean parejas.'] },
      5: q('Mezclas arena con agua y la pasas por un papel filtro. ¿Qué crees que queda en el papel?', [
        no('El agua', 'El papel deja pasar el líquido: por eso se moja y gotea. ¿Qué no cabe por sus poros?'),
        si('La arena'),
        no('Nada: todo pasa', 'Si todo pasara, el filtro no serviría para nada. Piensa en un colador de pasta.'),
      ], 'Mira los aparatos.'),
      6: { pistas: ['Son dos líquidos que forman capas. ¿Qué aparato saca una capa sin la otra?'] },
      7: {
        antes: [{ elige: 'El agua está hecha de hidrógeno y oxígeno. ¿Crees que puedes separarlos con un colador?', opciones: [
          no('Sí, si el colador es muy fino', 'El hidrógeno y el oxígeno del agua no están revueltos como granos: están unidos. ¿Un colador desune?'),
          si('No: están unidos en algo nuevo'),
          no('Sí, hirviendo el agua', 'Al hervir sale vapor de agua, no hidrógeno y oxígeno por separado.'),
        ], bien: 'Mezcla no es lo mismo que compuesto.' }],
        despues: [{ vamos: 7, otra: 'Una ensalada de frutas es una mezcla: sacas cada fruta con un tenedor. Un pastel es como un compuesto: no le puedes sacar el huevo.' }],
      },
      8: { pistas: ['Pregunta de cada una: ¿pareja, con partes visibles o unida en algo nuevo?'] },
      9: q('El bronce es cobre y estaño fundidos juntos. ¿Qué clase de mezcla crees que es?', [
        no('Heterogénea, porque tiene dos metales', 'Tener dos sustancias no la hace heterogénea. Lo que importa es si se distinguen al mirar.'),
        si('Homogénea: se ve pareja'),
        no('No es mezcla: es puro', 'Lleva dos metales. Pareja no quiere decir pura.'),
      ]),
      10: { pistas: ['Pregunta en cuáles podrías señalar una parte distinta de otra.'] },
      11: q('Tienes agua con sal disuelta y quieres recuperar la sal. ¿Qué crees que sirve?', [
        no('Pasarla por un colador', 'La sal está disuelta: sus partículas son tan pequeñas como las del agua. ¿Las atrapa un colador?'),
        si('Hervir el agua hasta que se vaya'),
        no('Acercarle un imán', 'La sal de cocina no es hierro. El imán no la nota.'),
      ]),
      12: { pistas: ['Para cada mezcla busca la diferencia: granos, hervor distinto o hierro.'] },
      13: {
        antes: [{ elige: 'Vinagre y aceite quedan en capas. ¿Qué diferencia crees que usas para separarlos?', opciones: [
          no('El color', 'El color ayuda a verlos, pero no los separa solo. ¿Por qué uno queda arriba?'),
          si('La densidad'),
          no('Que uno se pega al imán', 'Ninguno de los dos es hierro. Mira por qué se acomodan en capas.'),
        ], bien: 'Cada método usa una diferencia. Mira.' }],
        despues: [{ vamos: 13, otra: 'Es como un portero que deja entrar según una sola regla: por estatura, por carné o por edad. Escoge la regla que de verdad separa a los dos grupos.' }],
      },
      14: { pistas: ['Imagina cómo sacarías una cosa sin la otra.'] },
      15: q('Juntas 200 g de agua y 50 g de sal. ¿Cuánto crees que pesa la mezcla?', [
        no('200 g: la sal se disolvió', 'Que no la veas no quiere decir que no pese. ¿Se perdió materia?'),
        si('250 g'),
        no('Menos de 200 g', 'Al juntar no se pierde nada. ¿De dónde saldría esa pérdida?'),
      ], 'Y el porcentaje se saca sobre ese total.'),
      16: { pistas: ['El total incluye el azúcar: 90 más 30.'] },
      17: q('Hay agua con aceite, arena y sal disuelta. ¿Qué crees que conviene dejar para el final?', [
        no('Sacar la arena', 'La arena no se disuelve: un filtro la atrapa en cualquier momento. ¿Qué es más difícil de sacar?'),
        no('Sacar el aceite', 'El aceite forma su capa aparte desde el principio. ¿Qué está escondido en el agua?'),
        si('Evaporar para sacar la sal'),
      ], 'El orden decide. Mira.'),
      18: {
        antes: [{ solo: 'cero', di: 'Piensa qué queda en el recipiente al evaporar: todo lo que no se evapora, junto.' }],
        pistas: ['Si evaporas primero, ¿con qué queda revuelta la sal?', 'El filtro no atrapa lo disuelto. ¿Qué atrapa entonces?'],
      },
      19: q('En un relato: «Luego se pasa el agua clara a otro balde». ¿Qué crees que tuvo que pasar antes?', [
        no('Hervir el agua', 'Hervir viene después, para los microbios. ¿Cómo se vuelve clara el agua del balde?'),
        si('Dejar que el barro baje al fondo'),
        no('Nada: puede ir primero', 'Si la pasas antes, ¿saldría clara o con barro?'),
      ]),
      20: { pistas: ['Pregunta qué necesitas tener antes de hacer cada cosa.'] },
      21: q('Texto: había 100 g de mezcla y el imán sacó 30 g de hierro. «Quedaron 70 g». ¿Qué crees que es esa frase?', [
        no('Lo dice el texto', 'Búscala escrita: ¿aparece «70» en el texto?'),
        si('Se deduce del texto'),
        no('No se puede saber', 'Con los dos datos del texto alcanza: haz la resta.'),
      ]),
      22: { pistas: ['Una se puede señalar en el texto, otra sale de comparar 9 con 10 y otra no aparece.'] },
      23: q('Afirmación: «el aceite siempre queda debajo del agua». Dato: el aceite de cocina quedó arriba. ¿Qué crees que hace?', [
        no('La apoya', 'Si la afirmación dice «debajo» y quedó arriba, ¿gana o pierde?'),
        si('La debilita'),
        no('No pesa', 'Habla justo de dónde quedó el aceite. Sí toca la afirmación.'),
      ]),
      24: { pistas: ['Pregunta si cada dato habla de pegarse o de no pegarse al imán.'] },
      25: q('Disuelves 15 g de azúcar en 285 g de agua. ¿Qué porcentaje de azúcar crees que hay?', [
        no('Un poco más de 5 %, dividiendo entre el agua', 'El porcentaje es sobre toda la mezcla. ¿Cuánto pesa la mezcla completa?'),
        si('5 %'),
        no('15 %', 'Serían 15 g de cada 100. Aquí hay 15 g en mucho más de 100. Suma primero.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'El 10 % de 60 g es 6 g. El 30 % son tres veces eso.' }],
        pistas: ['Halla el 10 % de 60 y repítelo tres veces.'],
      },
      27: q('Un compañero dice: «cualquier metal se pega al imán». ¿Qué le dirías?', [
        no('Tiene razón: todos los metales son magnéticos', 'Acerca un imán a una lata de aluminio o a un cable de cobre. ¿Se pegan?'),
        si('No: el aluminio y el cobre no se pegan'),
        no('Tiene razón, si el imán es fuerte', 'Hay metales que no responden a ningún imán de cocina. No es cuestión de fuerza.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Para el porcentaje suma primero las dos masas.'] },
      29: q('Filtras agua con arena y azúcar disuelta. ¿Qué crees que queda en el papel?', [
        no('El azúcar', 'El azúcar disuelta está en trocitos tan pequeños como el agua. ¿Los detiene el papel?'),
        si('Solo la arena'),
        no('La arena y el azúcar', 'Lo disuelto pasa con el agua. Prueba el líquido que cae: ¿sabe dulce?'),
      ]),
      30: { pistas: ['La sal está disuelta. ¿Qué método se queda con el agua y deja la sal atrás?'] },
      31: { pistas: ['El azúcar disuelta pasa por el filtro. Piensa qué separa el agua del azúcar.'] },
      32: { pistas: ['Divide 15 entre 150.'] },
    },
    final: { elige: 'Para cerrar: tienes limaduras de hierro, sal y arena revueltas. ¿Cuál es un buen primer paso?', opciones: [
      no('Echar todo al agua y evaporar', 'Al evaporar, todo lo que no se va queda junto: hierro, arena y sal otra vez revueltos.'),
      si('Pasar un imán para sacar el hierro'),
      no('Filtrar en seco', 'Sin agua, la sal y la arena son granos parecidos: el filtro no las distingue.'),
    ], bien: 'Diferencia, método, orden y parte sobre el total: así se separa cualquier mezcla.' },
    nota: 'El azúcar refinada se trata como pura aunque trae trazas de otras cosas. La destilación real no separa del todo líquidos de hervor parecido.',
  };
})();
;
//#archivo js/tutor-icf-cn-materia-3.js
// Clase con tutor de icf-cn-materia-3 (disoluciones, solubilidad, saturación, temperatura, gases y curvas). Las preguntas parten
// de ideas previas reales: «lo disuelto desaparece», «revolver hace caber más», «el calor siempre disuelve más, también gases».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-materia-3'] = {
    saludo: 'Hoy vas a entender a dónde se va el azúcar del tinto, por qué una gaseosa caliente se queda sin gas y cuánto cabe en un vaso. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Quieres comparar cuánta sal y cuánto azúcar caben en agua. ¿Qué crees que debe ser igual en los dos vasos?', [
        no('La cantidad de polvo que echas', 'Justo eso es lo que vas a medir: cuánto cabe de cada uno. ¿Qué debes dejar fijo para que sea justo?'),
        si('El agua y la temperatura'),
        no('El color de los vasos', 'El color del vaso no cambia cuánto se disuelve. Busca lo que sí influye.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Si el agua se reduce a la mitad, lo que cabe también se reduce a la mitad.' }] },
      2: { pistas: ['Debe cambiar solo lo que quieres comparar: la sustancia.'] },
      3: {
        antes: [{ elige: 'Echas 14 g de azúcar al agua, revuelves y ya no se ve. ¿Qué crees que pasó con el azúcar?', opciones: [
          no('Desapareció', 'Prueba el agua: sabe dulce. ¿Algo que desapareció podría endulzar?'),
          si('Se repartió entre el agua'),
          no('Se derritió, como el hielo', 'Derretir es pasar de sólido a líquido con calor. Aquí no calentaste: el agua lo rodeó.'),
        ], bien: 'Míralo con la balanza.' }],
        despues: [{ vamos: 3, otra: 'Piensa en un puñado de confeti en una piscina de pelotas: al mezclar ya no lo ves junto, pero cada pedacito sigue ahí, entre las pelotas.' }],
      },
      4: { pistas: ['Uno se disuelve y otro disuelve. ¿Cuál hace cada cosa?'] },
      5: q('Preguntan «¿cómo se fabrica?». ¿Qué parte del texto crees que conviene mirar primero?', [
        no('El último párrafo, porque cierra', 'El cierre resume, pero no siempre explica la fabricación. ¿Dónde se anuncia el tema de cada párrafo?'),
        si('Los comienzos de los párrafos'),
        no('Todo el texto, palabra por palabra', 'Puedes, pero tardas. Hay una forma de ir directo al párrafo que sirve.'),
      ]),
      6: { pistas: ['Mira de qué habla cada comienzo: de personas, de lugares o de peligros.'] },
      7: {
        antes: [{ elige: 'En 100 g de agua caben 24 g de un polvo. Echas 30 g y revuelves. ¿Qué crees que pasa?', opciones: [
          no('Se disuelve todo si revuelves bastante', 'Revolver ayuda a ir rápido, pero el vaso tiene un tope. ¿Cuál es?'),
          si('Se disuelven 24 y quedan 6 en el fondo'),
          no('No se disuelve nada', 'Hasta 24 g sí caben. El problema es solo lo que sobra.'),
        ], bien: 'Eso es la solubilidad. Mira.' }],
        despues: [{ vamos: 7, otra: 'Es como un bus con 24 puestos: suben 24 sentados y los otros 6 se quedan en el paradero. Empujar no crea más puestos.' }],
      },
      8: { pistas: ['Se disuelve hasta 35; lo que pasa de ahí se va al fondo.'] },
      9: q('En 100 g de agua caben 60 g de un polvo y echas exactamente 60 g. No queda nada en el fondo. ¿Cómo crees que se llama?', [
        no('Insaturada, porque no sobra nada', 'Insaturada es cuando todavía cabe más. ¿Cabe un gramo más?'),
        si('Saturada'),
        no('Sobresaturada', 'Sobresaturada es tener disuelto más que el máximo. Aquí tiene justo el máximo.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Llena primero hasta el tope y luego añade lo que quieres que sobre en el fondo.' }] },
      11: q('Hay polvo en el fondo y agitas fuerte un buen rato. ¿Qué crees que pasa?', [
        no('Se disuelve todo lo que sobra', 'Agitar mueve el agua, pero no cambia el tope. ¿Crees que aparece espacio nuevo?'),
        si('Se disuelve más rápido, pero no más'),
        no('Se disuelve menos', 'Agitar no le quita al agua lo que ya disolvió. Piensa en el tinto que revuelves.'),
      ], 'Rapidez y capacidad son distintas. Mira.'),
      12: { pistas: ['Para cada acción, mira si al final se disuelve más o solo más rápido.'] },
      13: q('Mueles fino el polvo y tarda menos en disolverse, pero sobran los mismos 5 g. ¿Qué crees que logró moler?', [
        no('Que quepa más', 'Si cupiera más, sobraría menos. ¿Cambió lo que sobra?'),
        si('Que fuera más rápido'),
        no('Nada', 'Algo sí cambió: el reloj. Mira qué medida se movió.'),
      ]),
      14: { pistas: ['No te guíes por el reloj: mira cuánto queda sin disolver.'] },
      15: {
        antes: [{ elige: 'Calientas agua con oxígeno disuelto. ¿Qué crees que pasa con el oxígeno?', opciones: [
          no('Cabe más, como con el azúcar', 'Con muchos sólidos sí, pero ¿qué le pasa a una gaseosa caliente cuando la abres?'),
          si('Cabe menos y se escapa'),
          no('No cambia', 'Piensa en las burbujas que salen de una olla antes de hervir. ¿De dónde vienen?'),
        ], bien: 'Con los gases es al revés.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una gaseosa: fría guarda su gas; al sol, al abrirla se riega en espuma porque el gas ya no cabe.' }],
      },
      16: { pistas: ['Con los gases es al revés que con muchos sólidos.'] },
      17: q('Frase: «el agua sola quita la grasa». ¿Qué oración crees que la desmiente?', [
        no('La sal se disuelve bien en agua', 'Es cierto, pero habla de la sal, no de la grasa. La prueba debe tocar lo mismo.'),
        si('Con agua sola, la grasa sigue en el plato'),
        no('La grasa es amarilla', 'El color no dice si el agua la quita o no.'),
      ]),
      18: { pistas: ['Busca el hecho que choca de frente con «no se mezclan».'] },
      19: {
        antes: [{ elige: 'Disuelves 64 g de una sal a 40 °C y enfrías a 20 °C, donde solo caben 32. ¿Qué crees que pasa?', opciones: [
          no('Sigue todo disuelto', 'Al enfriar baja el tope. ¿Dónde se acomodan los gramos que ya no caben?'),
          si('Salen 32 g como cristales'),
          no('Se cristaliza todo', 'A 20 °C todavía caben 32. Solo sale lo que pasa del tope.'),
        ], bien: 'Míralo en la curva.' }],
        despues: [{ vamos: 19, otra: 'Es como un salón que se achica: si caben 64 y de pronto solo 32, la mitad tiene que salir al pasillo.' }],
      },
      20: { pistas: ['A 40 °C caben los de la curva; el resto sale.'] },
      21: q('De un gas caben 12, 8 y 5 mg al subir la temperatura. ¿Qué crees que muestra esa serie?', [
        no('Que al calentar cabe más gas', 'Los números bajan: 12, 8, 5. ¿Eso es caber más?'),
        si('Que al calentar cabe menos gas'),
        no('Que no depende de la temperatura', 'Si no dependiera, los tres números serían iguales.'),
      ]),
      22: { pistas: ['Resta los dos máximos; para lo que sobra, compara 100 con el máximo de 40 °C.'] },
      23: q('En 100 g de agua caben 60 g. Si tienes 300 g de agua, ¿cuánto crees que cabe?', [
        no('60 g, porque es la misma sustancia', 'El tope depende de cuánta agua hay. ¿Tres vasos guardan lo mismo que uno?'),
        si('180 g'),
        no('360 g', 'Multiplicaste por seis. ¿Cuántas veces cabe 100 en 300?'),
      ]),
      24: { pistas: ['¿Qué parte de 100 es 25? Toma esa misma parte de 80.'] },
      25: q('Un compañero dice: «para que esté saturada tiene que quedar algo en el fondo». ¿Qué le dirías?', [
        no('Tiene razón: si no sobra, cabe más', 'Si tiene justo el máximo, no cabe ni un gramo más y aun así no sobra nada.'),
        si('No: basta tener justo el máximo disuelto'),
        no('Tiene razón, solo con la sal', 'La regla es la misma para cualquier sólido. Recuerda el vaso de 60 g justos.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Piensa de qué depende el máximo, qué es saturado y a dónde va lo disuelto.'] },
      27: q('Una tabla dice cuánto cabe de sal y azúcar a 20, 40 y 60 °C. ¿Qué pregunta crees que se puede responder con ella?', [
        no('Cuál se disuelve más rápido', 'Nadie tomó tiempos. La tabla habla de cuánto, no de qué tan rápido.'),
        si('Cuál cabe más a cierta temperatura'),
        no('Cuánto cabe en aceite', 'Todo se midió en agua. Del aceite no hay datos.'),
      ]),
      28: { pistas: ['Con los gases pasa al revés que con muchos sólidos. Revisa también el «porque».'] },
      29: { antes: [{ solo: 'cero', di: 'Al enfriar a 20 °C el tope baja a 40. Todo lo que pase de ahí sale como cristal.' }] },
      30: { pistas: ['Gramos por cada litro: divide 12 entre 0.5.'] },
    },
    final: { elige: 'Para cerrar: echas mucho azúcar al jugo frío y queda azúcar en el fondo aunque revuelvas. ¿Qué haría que se disuelva?', opciones: [
      no('Revolver mucho más rato', 'Revolver solo apura. Si ya llegó al tope, sigue sobrando.'),
      si('Agregar más jugo o calentarlo un poco'),
      no('Meterlo a la nevera', 'En frío caben menos sólidos como el azúcar, no más.'),
    ], bien: 'El tope depende del agua y la temperatura; agitar solo apura; con los gases, al revés.' },
    nota: 'Que calentar aumente lo que cabe vale para muchos sólidos, no para todos. Los números de la curva son aproximados.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-1.js
// Clase con tutor de icf-cn-medir-1 (medir, magnitudes y unidades, leer la regla, prefijos y convertir).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al medir y al cambiar de unidad.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-1'] = {
    saludo: 'Hoy vas a medir sin enredos: leer una regla, escoger la unidad y pasar de metros a centímetros sin perderte. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Tú mides una mesa con tu mano y te da 5. Un niño la mide con la suya y le da 7. ¿Qué pasó?', [
        no('Uno de los dos contó mal', 'Los dos pudieron contar bien. ¿Sus manos son del mismo tamaño?'),
        no('La mesa cambió de tamaño', 'La mesa es la misma. Lo que cambió fue con qué se comparó.'),
        si('Usaron medidas de distinto tamaño'),
      ], 'Por eso existen las unidades. Mira.'),
      2: q('¿Qué se mide en litros?', [
        no('Cuánto pesa un bulto de papa', 'Lo que cuesta levantar tiene que ver con la materia. Eso va en gramos y kilos.'),
        si('Cuánto espacio ocupa un líquido'),
        no('Cuánto dura una canción', 'La duración se mide con reloj, en segundos o minutos.'),
      ], 'Son cuatro magnitudes, cada una con su unidad.'),
      4: q('Una barra va desde el 0 hasta el 5 de la regla. ¿Cuánto mide?', [
        no('6 cm: cuento las rayas del 0 al 5', 'Si cuentas rayas, el 0 te sobra: es el punto de partida. Cuenta los espacios.'),
        si('5 cm'),
        no('No se sabe sin los milímetros', 'Termina justo en una marca grande, sin pedacitos de más. ¿Qué número marca?'),
      ], 'Medir es contar cuántas veces cabe la unidad.'),
      6: q('Una barra pasa del 2 y llega a la cuarta rayita pequeña antes del 3. ¿Cómo se escribe su largo?', [
        no('2.04 cm', 'Cada rayita es una de diez partes, no de cien. ¿Cuántas décimas hay?'),
        si('2.4 cm'),
        no('24 cm', 'La barra ni siquiera llega al 3. ¿Puede medir 24?'),
      ], 'Miremos la regla con lupa.'),
      7: { antes: [{ solo: 'cero', di: 'Primero escribe los centímetros completos, luego el punto y después cuántos milímetros sobran. Si no hay centímetro completo, empieza con 0.' }] },
      8: q('Una barra empieza en el 3 de la regla y termina en el 7. ¿Cuánto mide?', [
        no('7 cm, lo que marca al final', 'El trozo de regla antes del 3 no es barra. ¿Lo estás contando?'),
        si('4 cm'),
        no('10 cm, sumo las dos marcas', 'Sumar haría la barra más larga que la regla misma hasta ahí. Mira lo que hay entre las marcas.'),
      ], 'El largo es lo que hay entre las dos marcas.'),
      10: {
        antes: [{ elige: 'Una barra va de la marca 1.3 a la 5.8. ¿Cuánto mide?', opciones: [
          no('7.1 cm', 'Sumaste las marcas. Una barra no puede medir más que el final de la regla donde termina.'),
          no('5.8 cm', 'Esa es solo la marca donde acaba. ¿Dónde empieza la barra?'),
          si('4.5 cm'),
        ], bien: 'Míralo con el punto debajo del punto.' }],
        despues: [{ vamos: 10, otra: 'Es como el kilometraje de un carro: si arrancas en 1.3 km y llegas a 5.8 km, recorriste lo que va de un número al otro.' }],
      },
      11: { pistas: ['Pon la marca del final arriba y la del comienzo abajo, punto debajo de punto.'] },
      12: q('¿En qué unidad dirías la distancia entre dos ciudades?', [
        no('En centímetros', 'Saldría un número larguísimo, difícil de leer. Para lo enorme hay unidades grandes.'),
        si('En kilómetros'),
        no('En kilogramos', 'El kilogramo mide masa, no distancia. Primero pregunta qué magnitud es.'),
      ], 'Primero la magnitud, después el tamaño de la unidad.'),
      14: q('Un compañero dice que su cuaderno tiene una masa de 30 kg. ¿Te suena razonable?', [
        no('Sí, si tiene muchas hojas', 'Compáralo con una bolsa de azúcar de 1 kg. ¿Tu cuaderno pesa como treinta de esas?'),
        si('No: esa es la masa de un niño'),
        no('No se puede saber sin balanza', 'La balanza da el número exacto, pero con una referencia conocida ya sabes si suena loco.'),
      ], 'Guarda unas referencias para revisar medidas.'),
      15: { pistas: ['Compara cada medida con una bolsa de azúcar, una cucharadita o el ancho de tu uña.', 'Un bus es mucho más largo que tu brazo: ¿12 cm cuadra?'] },
      16: q('Multiplicas 3.5 por 100. ¿Qué número sale?', [
        no('3.500', 'Mira bien: el 100 tiene dos ceros, no tres. ¿Cuántas casillas se corren las cifras?'),
        no('300.5', 'Las cifras no se separan: se corren juntas a la izquierda. Prueba con 3.5 × 10 primero.'),
        si('350'),
      ], 'Mira cómo se mueven las cifras por casillas.'),
      17: { antes: [{ solo: 'cero', di: 'Cuenta los ceros del 10, 100 o 1 000: son las casillas que se corren. Multiplicar agranda el número; dividir lo achica.' }] },
      18: q('¿Cuántos metros hay en un kilómetro?', [
        no('100 metros', 'Cien es lo que dice «centi». «Kilo» es otro prefijo, el de un kilogramo de arroz.'),
        si('1 000 metros'),
        no('10 metros', 'Diez metros es poco más que un salón de clase. Un kilómetro se camina en unos diez minutos.'),
      ], 'Cada prefijo dice cuántas veces.'),
      20: q('Pasas 6 kilómetros a metros. ¿El número sale más grande o más pequeño?', [
        no('Más pequeño, porque el metro es más pequeño', 'Piensa en monedas: si cambias billetes por monedas pequeñas, ¿recibes más o menos piezas?'),
        si('Más grande'),
        no('Igual: es la misma distancia', 'La distancia sí es la misma, pero contada con una unidad más pequeña. ¿Cuántas caben?'),
      ], 'Bajar un escalón multiplica. Mira.'),
      22: {
        antes: [{ elige: 'Pasas 7 km a milímetros. ¿Cuál es el camino seguro?', opciones: [
          no('Multiplicar 7 por 10, porque milímetro es «mili»', 'Del kilómetro al milímetro hay varios escalones, no uno. ¿Cuántos?'),
          si('Bajar de escalón en escalón: a metros, a centímetros y a milímetros'),
          no('Dividir 7 entre 1 000', 'Vas hacia una unidad más pequeña, así que el número debe crecer, no achicarse.'),
        ], bien: 'Mira la escalera completa.' }],
        despues: [{ vamos: 22, otra: 'Es como cambiar un billete grande: primero en billetes medianos, luego en monedas, luego en monedas más pequeñas. Cada cambio parte del anterior.' }],
      },
      23: { pistas: ['De metros a centímetros es un escalón: un metro trae cien centímetros.', 'Usa el resultado en centímetros, no el 8, para bajar a milímetros.'] },
      24: q('¿Cuántos mililitros son 2.36 litros?', [
        no('236 mL', 'Corriste el punto solo dos lugares. ¿Cuántos ceros tiene el mil?'),
        si('2 360 mL'),
        no('0.00236 mL', 'Corriste el punto al revés. Vas a una unidad más pequeña: el número debe crecer.'),
      ], 'Mira el atajo de correr el punto.'),
      26: q('Pasas 380 cm a metros. ¿Qué haces?', [
        no('Multiplico por 100', 'El metro es más grande que el centímetro. ¿Deben salir más metros o menos?'),
        si('Divido entre 100'),
        no('Divido entre 10', 'Un metro no trae diez centímetros. Recuerda cuántos tiene una regla de un metro.'),
      ], 'Antes de calcular, pregunta si la unidad nueva es más grande.'),
      27: { pistas: ['Metro y kilogramo son unidades grandes: hacia ellas se divide.', 'El mililitro es pequeño: hacia él se multiplica.'] },
      28: q('¿Cuántos minutos hay en 2 horas?', [
        no('200 minutos', 'El tiempo no va de cien en cien. ¿Cuántos minutos trae una hora en el reloj?'),
        si('120 minutos'),
        no('20 minutos', 'Veinte minutos es menos de una hora. Dos horas deben dar mucho más.'),
      ], 'El tiempo va de sesenta en sesenta.'),
      30: {
        antes: [{ elige: 'Una cuerda de 3 m se corta en trozos de 50 cm. ¿Cuántos trozos salen?', opciones: [
          no('0.06 trozos', 'Dividiste 3 entre 50 con unidades distintas. Ni siquiera saldría un trozo: ¿tiene sentido?'),
          si('6 trozos'),
          no('150 trozos', 'Multiplicar dejaría trozos diminutos. Pregunta cuántas veces cabe medio metro en tres metros.'),
        ], bien: 'Primero la misma unidad, después se reparte.' }],
        despues: [{ vamos: 30, otra: 'Es como repartir 3 tortas en porciones de un cuarto: no divides 3 entre 1; primero cuentas cuántos cuartos hay en total.' }],
      },
      32: q('Un estudiante pasa 240 cm a metros y escribe 24 000 m. ¿Qué error cometió?', [
        no('Ninguno: está bien', 'Algo de 240 cm cabe en un salón. ¿Puede medir 24 kilómetros? Revisa si tiene sentido.'),
        si('Multiplicó cuando debía dividir'),
        no('Se equivocó solo en los ceros', 'No es cuestión de ceros: el número creció cuando debía achicarse. Fíjate en la operación.'),
      ], 'Mira los cuatro errores más comunes.'),
      34: q('Una jarra de 1.2 L se sirve en vasos de 150 mL. ¿Qué haces primero?', [
        no('Divido 1.2 entre 150', 'Mezclas litros con mililitros. ¿Saldría siquiera un vaso?'),
        si('Paso 1.2 L a mililitros'),
        no('Multiplico 1.2 por 150', 'Multiplicar no dice cuántos vasos caben. Y las unidades siguen mezcladas.'),
      ], 'Así lo pregunta el examen. Mira.'),
      35: { antes: [{ solo: 'cero', di: 'Antes de sumar, pon las dos medidas en la misma unidad. Es más fácil pasar los metros a kilómetros que al revés.' }] },
    },
    final: { elige: 'Para cerrar: una botella de 2 L se reparte en copas de 250 mL y una receta pide 1 500 mL. ¿Qué tienen en común las dos cuentas?', opciones: [
      no('Que se suman los números como vienen', 'Sumar 2 con 250 mezcla litros con mililitros. ¿Qué falta antes?'),
      si('Que primero se ponen en la misma unidad: 2 L son 2 000 mL'),
      no('Que siempre se multiplica por 10', 'Litro y mililitro no van de diez en diez. Recuerda qué quiere decir «mili».'),
    ], bien: 'Misma unidad, dirección correcta y una revisión de sentido: así se mide sin errores.' },
    nota: 'Las referencias (uña, paso, bolsa de azúcar, latido) son aproximadas: sirven para revisar si una medida tiene sentido, no para medir.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-2.js
// Clase con tutor de icf-cn-medir-2 (materia; masa con balanza, volumen con probeta y peso con dinamómetro).
// Antes de cada explicación va una predicción cotidiana; los errores son la confusión real entre masa, peso y volumen.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-2'] = {
    saludo: 'Hoy vas a separar tres preguntas que casi todos mezclan: cuánta materia tiene algo, cuánto espacio ocupa y con qué fuerza lo jala la Tierra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('¿El aire dentro de un balón es materia?', [
        no('No, porque no se ve', 'Tampoco ves bien el vidrio limpio y es materia. ¿Qué le pasa al balón cuando le metes aire?'),
        si('Sí: ocupa el espacio del balón'),
        no('Solo si está frío', 'La temperatura no decide si algo es materia. Piensa si ocupa lugar.'),
      ], 'Materia es lo que ocupa espacio y tiene masa. Mira.'),
      3: q('Juntas diez pesas de 100 gramos. ¿Qué masa tienes?', [
        no('110 gramos', 'Sumaste 100 y 10. Pero son diez pesas, cada una de 100: ¿cuánto pesan juntas?'),
        si('1 kilogramo'),
        no('10 kilogramos', 'Mil gramos ya forman un kilo. ¿Cuántos gramos juntaste?'),
      ], 'Mira cómo se juntan las masas.'),
      5: q('¿Con qué instrumento sabes cuánto espacio ocupa un jugo?', [
        no('Con la balanza', 'La balanza compara materia, no espacio. Un vaso de aceite y uno de miel ocupan igual, pero no pesan igual.'),
        si('Con la probeta'),
        no('Con el dinamómetro', 'El dinamómetro es un resorte que mide jalones. El espacio se lee con rayas en un tubo.'),
      ], 'Cada pregunta tiene su instrumento.'),
      7: q('Pesas un bloque en la balanza y luego lo llevas a otra ciudad. ¿Qué pasa con su masa?', [
        no('Cambia según la altura de la ciudad', 'El bloque no ganó ni perdió pedazos en el viaje. ¿Tiene más o menos materia?'),
        si('Sigue igual'),
        no('Baja un poquito con el viaje', 'Viajar no le quita materia a una piedra. La masa es cuánta materia hay.'),
      ], 'La masa es cuánta materia hay. Mira la balanza.'),
      9: {
        antes: [{ elige: 'Una bolsa queda en equilibrio con tres pesas de 200 g y una de 100 g. ¿Cuál es su masa?', opciones: [
          no('200 g, lo que dice cada pesa', 'Las pesas trabajan juntas en el plato. ¿Cuánto suman todas?'),
          si('700 g'),
          no('No se sabe sin una balanza digital', 'Si la barra queda derecha, las dos masas son iguales. Ya tienes el número.'),
        ], bien: 'Mira cómo se endereza la barra.' }],
        despues: [{ vamos: 9, otra: 'Es como un balancín del parque: queda derecho cuando los dos lados tienen lo mismo. Si conoces un lado, conoces el otro.' }],
      },
      10: { pistas: ['Suma una por una todas las pesas del otro plato.'] },
      11: q('Un dado de 1 cm por cada lado se llena de agua. ¿Cuánto líquido le cabe?', [
        no('1 litro', 'Un litro es una caja de leche. ¿Le cabe eso a un dado chiquito?'),
        si('1 mililitro'),
        no('3 mililitros, por sus tres medidas', 'Las tres medidas se multiplican, no se suman: 1 por 1 por 1.'),
      ], 'El mismo espacio tiene dos nombres. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Regla de oro: 1 cm³ es lo mismo que 1 mL. Y un litro trae 1 000 de esos.' }] },
      13: q('Entre el 20 y el 30 de una probeta hay 5 espacios iguales. ¿Cuánto vale cada raya?', [
        no('1 mL', 'Si cada raya fuera 1 mL, harían falta 10 espacios para llegar de 20 a 30.'),
        si('2 mL'),
        no('5 mL', 'Cinco es el número de espacios, no lo que vale cada uno. Reparte los 10 mL.'),
      ], 'Primero averigua cuánto vale cada raya.'),
      14: { pistas: ['Cada raya vale 2 mL. ¿Cuántas necesitas para pasar de 30 a 38?'] },
      15: q('Una probeta tiene 50 mL de agua. Metes una piedra y el agua sube. ¿Qué te dice lo que subió?', [
        no('Cuánto pesa la piedra', 'El agua sube por el espacio que ocupa la piedra, no por su masa. Una piedra pómez casi no pesa y también sube el agua.'),
        si('Cuánto espacio ocupa la piedra'),
        no('Nada, el agua sube sola', 'El agua no aparece de la nada. Algo la empujó hacia arriba.'),
      ], 'Mira cuánto sube.'),
      17: {
        antes: [{ elige: 'El agua marca 24 mL. Hundes un candado y llega a 39 mL. ¿Cuál es el volumen del candado?', opciones: [
          no('39 mL', 'Ese es el nivel del agua más el candado. ¿Cuánta agua ya había antes?'),
          no('63 mL', 'Sumar haría el candado más grande que todo lo que hay en la probeta.'),
          si('15 mL'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 17, otra: 'Es como meterte en una tina llena: el agua sube por el espacio que ocupa tu cuerpo. Lo que sube es tu volumen, no toda el agua.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Siempre son dos lecturas: el agua sola y el agua con el objeto. El volumen del objeto es la diferencia.' }] },
      19: q('En el piso de una caja caben 4 por 3 cubitos. ¿Cuántas capas hacen falta para 60 cm³?', [
        no('15 capas', 'Dividiste entre 4, pero una capa no tiene 4 cubitos. ¿Cuántos tiene todo el piso?'),
        si('5 capas'),
        no('20 capas', 'Dividiste entre 3. Una capa llena todo el piso: 4 por 3.'),
      ], 'Se cuenta capa por capa.'),
      20: { pistas: ['Primero cuenta cuántos cubitos tiene una capa de 3 por 3.', 'Luego pregunta cuántas de esas capas caben en 36.'] },
      21: q('Sueltas un mango del árbol y nadie lo empuja. ¿Por qué cae?', [
        no('Porque es pesado y lo pesado cae solo', 'Algo tiene que jalarlo. Una pluma también cae, solo que despacio.'),
        si('Porque la Tierra lo jala'),
        no('Porque el aire lo empuja hacia abajo', 'El aire más bien frena la caída. ¿Quién jala sin tocar?'),
      ], 'Ese jalón tiene nombre. Mira.'),
      23: q('Cuelgas 1 kg en un resorte en la Tierra y luego en la Luna. ¿Dónde se estira menos?', [
        no('Igual en los dos', 'El kilo es el mismo, pero ¿la Luna jala igual de fuerte que la Tierra?'),
        si('En la Luna'),
        no('En la Tierra', 'Piensa en los astronautas: allá saltan más alto. ¿Dónde jalan menos?'),
      ], 'El peso depende de quién jala.'),
      24: { pistas: ['Cada kilo pesa 10 N aquí. ¿Cuántos kilos tiene la mochila?'] },
      25: q('Quieres saber con qué fuerza jala la Tierra una sandía. ¿Qué usas?', [
        no('La balanza de platos', 'La balanza compara materia. La fuerza se mide con algo que se estire.'),
        no('La probeta', 'La probeta mide espacio de un líquido. ¿Cabe una sandía ahí?'),
        si('El dinamómetro'),
      ], 'Repasemos cada instrumento.'),
      26: { antes: [{ solo: 'cero', di: 'Antes de escoger aparato, di qué buscas: materia es balanza, espacio es probeta y fuerza es dinamómetro.' }] },
      27: {
        antes: [{ elige: 'Una maleta de 20 kg. En la Tierra g = 10 y en la Luna g = 1.6. ¿Cuánto pesa en la Luna?', opciones: [
          no('20 N', 'Tomaste g como 1. Cada kilo pesa un poco más de 1 N allá: 1.6.'),
          si('32 N'),
          no('200 N', 'Ese es su peso en la Tierra. En la Luna cada kilo pesa mucho menos que 10 N.'),
        ], bien: 'Mira cómo se multiplica por 1.6.' }],
        despues: [{ vamos: 27, otra: 'Piensa en g como el precio por kilo en dos tiendas. La maleta es la misma; solo cambia cuánto «cobra» cada lugar por kilo.' }],
      },
      28: { pistas: ['Para 25 por 1.6: haz 25 por 1 y 25 por 0.6, y súmalos.'] },
      29: q('Una persona de 70 kg viaja a la Luna. ¿Qué pasa con su masa?', [
        no('Baja a unos 12 kg', 'Bajó el jalón de la gravedad. ¿Perdió materia su cuerpo en el viaje?'),
        si('Sigue siendo 70 kg'),
        no('Sube, porque allá flota', 'Flotar o saltar más alto no le agrega materia. Fíjate qué cambió allá.'),
      ], 'Al viajar, cambia una sola de las dos. Mira cuál.'),
      31: q('Una joven de 45 kg va a la Luna. ¿Qué cambia?', [
        no('Su masa y su peso', 'Su cuerpo tiene los mismos huesos y músculos. ¿Pierde materia en el viaje?'),
        si('Solo su peso'),
        no('Solo su masa', 'La masa es materia, y la materia viaja completa. ¿Qué depende del lugar?'),
      ], 'Resolvamos las dos cuentas.'),
      32: { pistas: ['Para la masa, pregunta si cambió la materia del niño.', 'Para el peso, 15 por 1 más 15 por 0.6.'] },
      33: q('En ciencias, alguien dice que un ladrillo «pesa 3 kilos». ¿Qué está mezclando?', [
        no('Nada: está bien dicho', 'En la tienda se dice así, pero en ciencias los kilos son de otra magnitud. ¿Cuál?'),
        si('Masa y peso'),
        no('Masa y volumen', 'El volumen sería espacio, en mililitros. Kilos y newtons son las que chocan aquí.'),
      ], 'Tres errores que se repiten mucho. Míralos.'),
      35: q('El agua marca 20 mL y con un bloque hundido marca 35 mL. ¿Qué volumen tiene el bloque?', [
        no('35 mL', 'Ese nivel incluye el agua que ya estaba. ¿La estás contando como bloque?'),
        no('55 mL', 'Sumar haría el bloque más grande que todo lo que hay en la probeta.'),
        si('15 mL'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'Separa las dos palabras: la materia del astronauta viaja completa, pero la Luna lo jala más suave.' }] },
    },
    final: { elige: 'Para cerrar: un astronauta lleva una roca de 2 kg de la Luna a la Tierra. ¿Qué cambia?', opciones: [
      no('Su masa crece porque la Tierra es más grande', 'La roca no gana materia en el viaje. ¿Qué depende del planeta?'),
      si('Su peso aumenta; su masa queda igual'),
      no('Su volumen, porque el aire la comprime', 'Una roca no se encoge al viajar. La que cambia es una fuerza.'),
    ], bien: 'Materia en balanza, espacio en probeta, fuerza en newtons: ya no se mezclan.' },
    nota: 'Usamos g = 10 N por kg en la Tierra; el valor más exacto es cerca de 9.8. La Luna jala unas seis veces menos.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-3.js
// Clase con tutor de icf-cn-medir-3 (tablas y gráficas: escala, ejes, leer y poner puntos, forma de la línea y rapidez del cambio).
// Antes de cada explicación va una predicción cotidiana; los errores son los típicos al leer gráficas con afán.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-3'] = {
    saludo: 'Hoy vas a leer gráficas como quien lee una historia: qué va en cada eje, cuánto vale cada raya y qué cuenta la forma de la línea.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Ana mide su mata de fríjol cada día. ¿Qué es lo más útil que puede anotar en cada fila de la tabla?', [
        no('Solo la altura', 'Si solo anota 6 cm, ¿cómo sabe después de qué día era?'),
        si('El día y la altura juntos'),
        no('Si la mata se ve bien o mal', '«Se ve bien» no se puede comparar con otro día. Busca datos con número.'),
      ], 'Mira cómo una fila une dos datos.'),
      3: q('En una gráfica, un punto queda en la cuarta marca después del 0. Si cada paso vale 20, ¿cuánto vale el punto?', [
        no('4', 'Ese es el número de pasos, no lo que valen. ¿Cuánto vale cada uno?'),
        no('24', 'Sumaste 4 y 20. Pero son cuatro pasos de 20 cada uno.'),
        si('80'),
      ], 'A lo que vale cada paso se le llama escala.'),
      4: { antes: [{ solo: 'cero', di: 'Cuenta los pasos desde el 0 y multiplícalos por lo que vale cada paso. Ese es el número de la marca.' }] },
      5: q('Mides la temperatura de un vaso cada hora. ¿Qué va en el eje de abajo?', [
        no('La temperatura', 'La temperatura la lees en el termómetro: es lo que sale al medir. ¿Qué decides tú?'),
        si('La hora'),
        no('El nombre del vaso', 'El nombre no es un número con unidad. En un eje solo van cantidades.'),
      ], 'Cada eje tiene su papel.'),
      7: q('Vas a graficar la estatura de un niño según su edad. ¿Dónde va el nombre del niño?', [
        no('En el eje de abajo', 'Abajo va lo que se escoge para medir, con número y unidad. ¿El nombre tiene unidad?'),
        no('En el eje de la izquierda', 'A la izquierda va lo medido, en centímetros. El nombre no se mide.'),
        si('En ningún eje: si acaso, en el título'),
      ], 'Armemos la gráfica completa.'),
      8: { pistas: ['Pregunta a cada cosa: ¿la escojo, la mido o no es una cantidad?'] },
      9: q('Una línea cuenta el viaje de un bus: tiempo abajo y distancia a la izquierda. ¿Cómo sabes dónde estaba a los 2 minutos?', [
        no('Miro el 2 del eje de la izquierda', 'El eje de la izquierda es la distancia, no el tiempo. ¿Por cuál eje entran los minutos?'),
        si('Subo desde el 2 de abajo hasta la línea y miro a la izquierda'),
        no('Busco el punto más alto', 'El punto más alto es el final del viaje. Te preguntan por un minuto en particular.'),
      ], 'Se entra por un eje y se sale por el otro.'),
      10: q('En una gráfica de barras cada línea vale 20. Una barra queda a mitad de camino entre 20 y 40. ¿Cuánto vale?', [
        no('20, la línea de abajo', 'La barra pasó esa línea. ¿Se te queda el pedazo de más?'),
        si('30'),
        no('21, un poquito más', 'Mitad de camino no es un poquito. ¿Cuánto es la mitad de un paso de 20?'),
      ], 'Primero, cuánto vale cada línea.'),
      12: q('Dato: a los 3 segundos, una cometa va a 15 m de altura. ¿Cómo se escribe ese punto?', [
        no('(15, 3)', 'El orden importa: el primero es el del eje de abajo. ¿Qué va abajo, el tiempo o la altura?'),
        si('(3, 15)'),
        no('(3 + 15)', 'No se suman: son dos datos distintos que van juntos, cada uno en su eje.'),
      ], 'Dos movimientos, siempre en el mismo orden.'),
      13: { antes: [{ solo: 'cero', di: 'Primero caminas por el eje de abajo hasta el 7. Solo después subes. Mira cuánto vale cada línea antes de contar.' }] },
      14: {
        antes: [{ elige: 'Las líneas van de 40 en 40. Una barra sube tres cuartos del camino entre 80 y 120. ¿Cuánto vale?', opciones: [
          no('83', 'Tres cuartos de un paso no son 3 unidades. ¿Cuánto mide el paso entero?'),
          no('120', 'No llega a esa línea: le falta un cuarto. Cuenta solo lo que sube.'),
          si('110'),
        ], bien: 'Míralo paso a paso.' }],
        despues: [{ vamos: 14, otra: 'Es como el tanque de gasolina del carro: si la aguja va en tres cuartos, no tienes 3 litros. Tienes tres cuartos de lo que cabe.' }],
      },
      15: { pistas: ['Primero mira cuánto hay de una línea a la siguiente.', 'Un cuarto de ese paso es dividirlo entre 4; súmalo a la línea de abajo.'] },
      16: q('Las líneas van de 10 en 10 y el grupo rojo juntó 35 botellas. ¿Hasta dónde llega su barra?', [
        no('Hasta la línea del 30', 'Así perderías 5 botellas. ¿Dónde queda el 35 entre dos líneas?'),
        si('A mitad entre 30 y 40'),
        no('Hasta la línea del 40', 'Eso dibujaría botellas que no recogieron. Queda antes de esa línea.'),
      ], 'De la tabla a las barras.'),
      18: q('La línea de distancia de un bus queda horizontal entre el minuto 4 y el 6. ¿Qué hace el bus?', [
        no('Va muy rápido', 'Si fuera rápido, la distancia crecería mucho. ¿La línea sube?'),
        si('Está quieto'),
        no('Se devuelve', 'Al devolverse la distancia bajaría. ¿La línea baja?'),
      ], 'La forma de la línea cuenta la historia.'),
      20: {
        antes: [{ elige: 'La temperatura de una nevera queda en una línea horizontal a la altura del 4. ¿Qué pasa en ese tramo?', opciones: [
          no('La temperatura es cero', 'Horizontal no es estar en el piso de la gráfica. ¿A qué altura está la línea?'),
          si('La temperatura se mantiene en 4 grados'),
          no('La nevera está apagada', 'Si estuviera apagada, algo cambiaría con el tiempo. La línea dice otra cosa.'),
        ], bien: 'Contemos la historia tramo por tramo.' }],
        despues: [{ vamos: 20, otra: 'Piensa en el ascensor de un edificio: sube, se detiene en un piso y baja. Detenido en el piso 4 no quiere decir que esté en el sótano.' }],
      },
      21: { pistas: ['El eje izquierdo son litros. ¿Qué les pasa a los litros cuando la línea sube?'] },
      22: q('Un tanque tenía 10 L a las 7 y 22 L a las 11. ¿Cuánto cambió?', [
        no('32 litros', 'Sumaste los dos niveles. El tanque no tuvo nunca 32 litros. ¿Qué se agregó?'),
        si('12 litros'),
        no('4 litros', 'Ese 4 es de las horas, de 7 a 11. Aquí se pregunta por los litros.'),
      ], 'Son dos restas, siempre final menos comienzo.'),
      24: q('Una caneca tiene 4 L en el minuto 2 y 10 L en el minuto 5. ¿Cuántos litros entran cada minuto?', [
        no('6 litros', 'Eso es lo que entró en total. ¿En cuántos minutos?'),
        si('2 litros'),
        no('5 litros', 'Dividiste 10 entre 2. Pero tienes que repartir lo que subió entre los minutos que pasaron.'),
      ], 'Lo que sube, dividido entre lo que avanza.'),
      26: q('Un estanque sube de 1.4 m a 3.4 m entre las 2 y las 7 de la tarde. ¿Cuánto sube cada hora?', [
        no('2 metros', 'Esos 2 metros son todo lo que subió en la tarde. ¿Fue en una hora?'),
        si('0.4 metros'),
        no('0.5 metros', 'Contaste 4 horas. Cuenta otra vez de las 2 a las 7.'),
      ], 'Hagamos la cuenta con decimales.'),
      27: { pistas: ['Resta los niveles y cuenta las horas de 3 a 6.', 'Para repartir 1.5 entre 3, piensa en 15 décimas.'] },
      28: q('Dos llaves llenan tanques. La roja llega a 16 L en 8 minutos y la verde a 8 L en los mismos 8 minutos. ¿Cuál es más rápida?', [
        no('Iguales: tardan lo mismo', 'Tardan lo mismo, pero no llenan lo mismo. ¿Cuál echa más en ese tiempo?'),
        si('La roja'),
        no('La verde', 'Con el mismo tiempo, la verde llenó menos. ¿Eso es ser más rápida?'),
      ], 'En la gráfica se ve en lo empinado.'),
      30: q('Un compañero entra por el 3 de abajo y lee la respuesta en ese mismo eje. ¿Qué falló?', [
        no('Nada, el 3 es la respuesta', 'El 3 era el dato que ya tenías. ¿Qué te preguntaban?'),
        si('Tenía que subir hasta la línea y leer a la izquierda'),
        no('Debió entrar por la izquierda', 'Entrar por abajo estaba bien. El problema es por dónde salió.'),
      ], 'Mira los errores más comunes.'),
      32: q('Una gráfica de distancia y tiempo tiene un tramo horizontal. ¿Qué hace quien camina en ese tramo?', [
        no('Camina más rápido', 'Si caminara, la distancia cambiaría y la línea se inclinaría.'),
        si('Está quieto'),
        no('Se devuelve a casa', 'Volver haría que la distancia baje. ¿La línea baja?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en una gráfica, una planta mide 6 cm el día 2 y 15 cm el día 5. ¿Cuánto crece por día?', opciones: [
      no('9 cm por día', 'Esos 9 cm son lo que creció en total. ¿En cuántos días?'),
      si('3 cm por día'),
      no('5 cm por día', 'Dividiste 15 entre 3. Reparte lo que creció, no la altura final.'),
    ], bien: 'Ejes, escala, forma y rapidez: ya lees una gráfica de verdad.' },
    nota: 'Las líneas de las figuras son rectas por tramos para que la historia se lea fácil; las gráficas reales suelen tener curvas y datos que bailan.',
  };
})();
;
//#archivo js/tutor-icf-cn-medir-4.js
// Clase con tutor de icf-cn-medir-4 (relaciones entre cantidades: directa, inversa y al cuadrado).
// Antes de cada explicación va una predicción cotidiana; los errores son creer que todo lo que crece es directo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-medir-4'] = {
    saludo: 'Hoy vas a descubrir cómo cambian dos cantidades juntas: unas crecen a la par, otras se reparten y otras se disparan. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Una boleta de cine cuesta 8 mil pesos. ¿Qué pasa con lo que pagas si compras más boletas?', [
        no('Sigue igual: el precio es fijo', 'El precio de una boleta es fijo, sí. ¿Pero pagas lo mismo por una que por cuatro?'),
        si('Cambia: más boletas, más dinero'),
        no('Baja, porque hay descuento', 'Nadie habló de descuentos. Con el mismo precio por boleta, ¿qué pasa al llevar más?'),
      ], 'A esa manera de ir juntas se le llama relación.'),
      3: q('Algo pasó de 7 a 28. ¿Cuántas veces creció?', [
        no('21 veces', 'Restar dice cuánto se agregó, no cuántas veces cabe el 7 en el 28.'),
        si('4 veces'),
        no('35 veces', 'Sumar no cuenta veces. Prueba: ¿cuántos sietes necesitas para llegar a 28?'),
      ], 'Las palabras doble, mitad y triple dicen por cuánto.'),
      4: { antes: [{ solo: 'cero', di: 'Doble es multiplicar por 2, mitad es dividir entre 2. Para saber cuántas veces creció algo, divide el número nuevo entre el de antes.' }] },
      5: q('Una bicicleta va a 20 km por hora. En dos horas, ¿qué pasa con la distancia?', [
        no('Sigue en 20 km', 'Si siguiera en 20, la bicicleta habría estado quieta la segunda hora.'),
        si('Crece a 40 km'),
        no('Baja a 10 km', 'Andar más tiempo no te devuelve. ¿Qué le pasa a la distancia?'),
      ], 'Cambia una y mira la otra.'),
      7: q('Un pan cuesta 500 pesos. Si compras el doble de panes, ¿qué pasa con el precio?', [
        no('Sube un poquito', 'Cada pan nuevo cuesta lo mismo que el primero. ¿Cuánto más pagas?'),
        si('También se duplica'),
        no('Se queda igual', 'Te llevas más panes. ¿Te los regalan?'),
      ], 'Eso es una relación directa.'),
      9: {
        antes: [{ elige: '4 lapiceros cuestan 10 mil. ¿Qué te conviene calcular primero para llenar la tabla?', opciones: [
          no('10 mil por 4', 'Multiplicar daría 40 mil por 4 lapiceros: más caro que lo que dice el dato.'),
          si('Cuánto vale un solo lapicero'),
          no('10 mil menos 4', 'Restar pesos menos lapiceros mezcla dos cosas distintas. ¿Qué vale uno?'),
        ], bien: 'Con eso se llena toda la tabla.' }],
        despues: [{ vamos: 9, otra: 'Es como una receta para 4 personas: si sabes cuánto lleva cada plato, la preparas para 6 o para 10 sin adivinar.' }],
      },
      10: { pistas: ['Precio de uno: 30 mil entre 5 cuadernos.', 'Para el precio multiplicas; para saber cuántos compras con cierta plata, divides.'] },
      11: q('5 kilos de yuca cuestan 15 mil. ¿Cuánto cuestan 9 kilos?', [
        no('19 mil: sumo 4 mil por 4 kilos más', 'Sumaste mil por kilo. ¿Cuánto vale de verdad un kilo?'),
        si('27 mil'),
        no('45 mil', 'Multiplicaste 15 por 3 como si 9 kilos fueran tres veces 5. ¿Lo son?'),
      ], 'Dos pasos: uno y luego todos.'),
      12: { antes: [{ solo: 'cero', di: 'Primero divide los 14 mil entre los 4 kilos para saber cuánto vale uno. Después multiplica ese valor por 6.' }] },
      13: q('Un camión mueve un montón de arena en 24 horas. Con dos camiones iguales, ¿cuánto tardan?', [
        no('48 horas', 'Más camiones trabajando juntos, ¿demoran más o menos?'),
        si('12 horas'),
        no('24 horas', 'El segundo camión también carga arena. ¿No ayuda en nada?'),
      ], 'Eso es una relación inversa.'),
      15: q('Un taxi de 24 mil se paga entre varios. ¿Qué pasa con lo que paga cada uno si viajan más personas?', [
        no('Paga más', 'El taxi cuesta lo mismo. Si lo reparten más personas, ¿le toca más a cada una?'),
        si('Paga menos'),
        no('Paga igual', 'Si cada uno pagara igual que solo, el taxista cobraría más de 24 mil.'),
      ], 'Busca un total fijo que se reparte.'),
      16: { pistas: ['Duplica la primera cosa e imagina si la segunda sube o baja.', 'Busca un total que no cambia: una alberca, un libro, un trabajo.'] },
      17: {
        antes: [{ elige: '6 máquinas iguales hacen un trabajo en 10 horas. Con 4 máquinas, ¿cuántas horas tardan?', opciones: [
          no('6.7 horas', 'Menos máquinas para el mismo trabajo, ¿terminan antes?'),
          si('15 horas'),
          no('8 horas', 'Restaste 2 horas por las 2 máquinas que faltan. Piensa en el trabajo total.'),
        ], bien: 'Mira el trabajo como un rectángulo de casillas.' }],
        despues: [{ vamos: 17, otra: 'Piensa en pintar una pared con amigos: la pared no cambia. Si llegan menos amigos, cada uno pinta más y tardan más.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Lo fijo es el trabajo: bombas por horas. Calcúlalo primero y luego repártelo entre las bombas nuevas.' }] },
      19: q('¿Cuánto es 5 al cuadrado?', [
        no('10', 'Eso sería 5 por 2, el doble. El 2 pequeño dice otra cosa.'),
        si('25'),
        no('52', 'No se pega el 2 al lado del 5. Dibuja 5 filas de 5 puntos.'),
      ], 'Mira de dónde sale el nombre.'),
      20: { pistas: ['8 por 8 es lo primero.', 'En la segunda, primero 3 por 3, y después por 2.'] },
      21: q('Un patio cuadrado de lado 1 usa una baldosa. Si el lado se duplica, ¿cuántas baldosas usa?', [
        no('2 baldosas', 'Crece a lo largo y también a lo ancho. Dibuja un cuadrado de 2 por 2.'),
        si('4 baldosas'),
        no('3 baldosas', 'Cuenta las filas y las columnas de un patio de lado 2.'),
      ], 'Algunas cosas crecen con el cuadrado.'),
      23: q('Una canica avanza 2 m en el primer segundo de una rampa, y la distancia crece con el cuadrado del tiempo. ¿Cuánto lleva a los 2 segundos?', [
        no('4 metros', 'Así sería si fuera directa: el doble. Pero aquí el tiempo va al cuadrado.'),
        si('8 metros'),
        no('6 metros', 'No se suma de a poco. Haz 2 al cuadrado y multiplícalo por los metros del primer segundo.'),
      ], 'Mira cómo va acelerando.'),
      24: { pistas: ['Primero el tiempo por sí mismo.', 'Luego multiplícalo por los 3 m del primer segundo.'] },
      25: q('Duplicas una cantidad y la otra pasa de 8 a 32. ¿Qué relación es?', [
        no('Directa', 'En la directa la otra se duplica. ¿32 es el doble de 8?'),
        no('Inversa', 'En la inversa la otra baja a la mitad. Aquí subió.'),
        si('Al cuadrado'),
      ], 'Duplica y mira el factor.'),
      26: { antes: [{ solo: 'cero', di: 'Prueba única: duplica la primera cantidad. Si la otra se multiplica por 2, es directa; si queda a la mitad, inversa; si por 4, al cuadrado.' }] },
      27: {
        antes: [{ elige: 'A 30 km/h una moto frena en 6 m. La distancia crece con el cuadrado de la rapidez. ¿Cuánto frena a 90 km/h?', opciones: [
          no('18 m', 'Ese sería el resultado si fuera directa. ¿Qué tipo de relación te dijeron?'),
          si('54 m'),
          no('66 m', 'Sumaste 60 a 6. Primero mira cuántas veces creció la rapidez.'),
        ], bien: 'Tres pasos. Míralos.' }],
        despues: [{ vamos: 27, otra: 'Por eso en la carretera un poco más de velocidad pide mucho más espacio para frenar: no crece a la par, se dispara.' }],
      },
      28: { pistas: ['Divide 100 entre 20 para saber cuántas veces creció.', 'Eleva ese número al cuadrado y multiplícalo por 3.'] },
      29: q('10 obreros tardan 9 días. Con 5 obreros, ¿cuánto tardan?', [
        no('4.5 días', 'Con la mitad de gente, ¿terminan más rápido? Piensa en el trabajo total.'),
        si('18 días'),
        no('9 días', 'Faltan cinco obreros. ¿No se nota en el tiempo?'),
      ], 'Tres errores que cambian la respuesta.'),
      31: q('La distancia de frenado crece con el cuadrado de la rapidez. Si la rapidez se duplica, la distancia…', [
        no('Se duplica', 'Eso pasaría si fuera directa. Aquí la rapidez va al cuadrado.'),
        si('Se multiplica por 4'),
        no('Queda a la mitad', 'Ir más rápido no ayuda a frenar en menos espacio.'),
      ], 'Así lo pregunta el examen.'),
      32: { antes: [{ solo: 'cero', di: 'Si presión por volumen da siempre lo mismo, cuando una sube la otra tiene que bajar en la misma proporción.' }] },
    },
    final: { elige: 'Para cerrar: el lado de una pantalla cuadrada se triplica. ¿Qué pasa con el área?', opciones: [
      no('Se triplica', 'El lado crece a lo largo y a lo ancho a la vez. ¿Es directa?'),
      no('Queda en un tercio', 'Agrandar el lado no achica el área. Eso sería una relación inversa.'),
      si('Se multiplica por 9'),
    ], bien: 'Duplica o triplica y mira el factor: así se reconoce cada relación.' },
    nota: 'Los ejemplos son ideales: máquinas idénticas, precios sin descuento y frenado que depende solo de la rapidez. En la vida real influyen más cosas.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-1.js
// Clase con tutor de icf-cn-movimiento-1 (posición, velocidad, aceleración y gráficas). Las preguntas parten de ideas previas
// reales: «ir rápido es acelerar», «horizontal en la gráfica es quieto siempre», «velocidad negativa es lenta», «el cruce es igual rapidez».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-1'] = {
    saludo: 'Hoy vas a leer un viaje como lo leería un físico: dónde va, qué tan rápido y si está ganando o perdiendo rapidez. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un bus pasa del metro 7 al metro 19 de la calle. ¿Qué cuenta te dice cuánto avanzó?', [
        no('Sumar: 7 + 19', 'Si estabas en 7 y llegaste a 19, ¿avanzaste 26 metros? Mira cuánto cambió.'),
        si('Restar: 19 − 7'),
        no('Multiplicar: 7 × 19', 'Multiplicar junta partes iguales. Aquí solo quieres saber la diferencia entre dos lugares.'),
      ], 'Mira las tres cuentas que vamos a usar.'),
      1: { antes: [{ solo: 'cero', di: 'Si avanza parejo, cada segundo avanza lo mismo. Primero averigua cuánto avanza en uno.' }] },
      2: { pistas: ['Para cada fila pregúntate: ¿es un cambio, un juntar o un repartir?'] },
      3: q('Llegaste a 20 metros de la esquina en 10 segundos. ¿Cuál crees que es tu velocidad?', [
        no('200 metros por segundo', 'Eso sería correr como un avión. Multiplicar da más metros con más tiempo. ¿Cuadra?'),
        si('2 metros por segundo'),
        no('20 metros', 'Eso dice dónde estás, no qué tan rápido. La velocidad junta metros con segundos.'),
      ]),
      4: { pistas: ['La velocidad junta una distancia con un tiempo. Busca la unidad que tiene las dos.'] },
      5: {
        antes: [{ elige: 'En una gráfica de posición contra tiempo, la línea se queda horizontal un rato. ¿Qué crees que hizo el objeto?', opciones: [
          no('Siguió por un camino plano', 'La gráfica no es un dibujo del camino: dice dónde está en cada instante. ¿Cambió ese dónde?'),
          si('Se quedó quieto'),
          no('Fue muy rápido', 'Si fuera rápido, su posición cambiaría mucho cada segundo. ¿Cambia aquí?'),
        ], bien: 'Míralo en la gráfica.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un diario de viaje que anota la posición cada segundo. Si escribe «40, 40, 40», el carro no se movió, sin importar cómo sea la carretera.' }],
      },
      6: { pistas: ['Mira los últimos tres números: ¿cambian?'] },
      7: q('Un carro avanza 5, luego 15, luego 25 metros en cada segundo. ¿Qué crees que está haciendo?', [
        no('Va a velocidad constante', 'Si fuera constante, avanzaría lo mismo cada segundo. ¿Es lo mismo aquí?'),
        si('Está acelerando'),
        no('Está frenando', 'Cada segundo avanza más que el anterior. ¿Eso es frenar?'),
      ]),
      8: { pistas: ['Resta las velocidades; luego reparte ese cambio en los 4 segundos.'] },
      9: {
        antes: [{ elige: 'Un bus va a 60 km/h en la autopista, parejo, sin subir ni bajar la rapidez. ¿Está acelerando?', opciones: [
          no('Sí, porque va muy rápido', 'Acelerar no es ir rápido: es cambiar la rapidez. ¿Cambió la suya?'),
          si('No: su velocidad no cambia'),
          no('Sí, porque el motor está prendido', 'El motor prendido no dice si gana rapidez. Mira el velocímetro: ¿se mueve la aguja?'),
        ], bien: 'Rápido y acelerado no son lo mismo. Mira.' }],
        despues: [{ vamos: 9, otra: 'La velocidad es tu saldo en el banco; la aceleración, cuánto te consignan o te quitan cada mes. Un saldo alto puede no cambiar nada.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Empieza en 8. Cada segundo le sumas 3. Cuenta cuántas veces sumas en 4 segundos.' }] },
      11: q('Recorres 100 m en 20 s, parando 5 s en la mitad. ¿Qué crees que pasa con tu velocidad media?', [
        no('No cuenta la parada: solo el tiempo en movimiento', 'La media mira todo el viaje, de principio a fin. ¿El reloj se detuvo en la parada?'),
        si('Es 100 entre 20, con la parada incluida'),
        no('No se puede calcular si hubo parada', 'Sí se puede: solo necesitas la distancia total y el tiempo total.'),
      ]),
      12: { pistas: ['Media: 30 km entre las 2 horas. Rodando: quita la media hora de parada.'] },
      13: q('Pili va en 0, 12, 20 y 24 m en los segundos 0, 1, 2 y 3. ¿Qué crees que hace?', [
        no('Va parejo', 'Resta posiciones seguidas: ¿avanza lo mismo cada segundo?'),
        no('Va cada vez más rápido', 'Los números crecen, pero mira los saltos: 12, luego 8, luego 4. ¿Crecen o se achican?'),
        si('Va frenando'),
      ]),
      14: { pistas: ['Resta posiciones vecinas para los saltos; para la media usa 30 m entre 3 s.'] },
      15: q('Un ciclista va a 4 m/s durante 7 s. ¿Cuánto crees que avanza?', [
        no('11 m', 'Sumar mezcla metros por segundo con segundos. Piensa: 4 metros en cada uno de los 7 segundos.'),
        si('28 m'),
        no('Menos de 1 m', 'Dividir diría que con más tiempo avanza menos. ¿Cuadra eso?'),
      ]),
      16: {
        antes: [{ solo: 'cero', di: 'Mira qué dato falta en cada fila. Si es la distancia, multiplica. Si es el tiempo o la velocidad, reparte la distancia.' }],
        pistas: ['Fila 1: velocidad por tiempo.', 'Fila 2: ¿cuántas veces caben 6 m/s en 54 m?'],
      },
      17: q('Un robot va en 0, 3, 6 y 9 cm en los segundos 0 a 3. ¿Dónde crees que está a los 4 s si sigue igual?', [
        no('En 4 cm', 'Eso confunde el segundo con la posición. Mira cuánto suma cada segundo.'),
        si('En 12 cm'),
        no('No se puede saber nada', 'Si sigue igual, sí: la serie tiene un patrón. Solo es una deducción con esa condición.'),
      ]),
      18: { pistas: ['Suma 4 cm cada segundo. Del segundo 3 al 6, ¿cuántos segundos faltan?'] },
      19: {
        antes: [{ elige: 'Ahora la gráfica es de **velocidad** contra tiempo y la línea es horizontal en 10 m/s. ¿Qué crees que hace el objeto?', opciones: [
          no('Está quieto', 'Esa lectura era para la gráfica de posición. Aquí el eje dice velocidad: ¿cuánto vale?'),
          si('Va siempre a 10 m/s'),
          no('Está acelerando', 'Acelerar es que la velocidad cambie. ¿Cambia en una línea horizontal?'),
        ], bien: 'Por eso hay que leer los ejes.' }],
        despues: [{ vamos: 19, otra: 'Es como dos termómetros: uno marca la temperatura y otro cuánto sube por hora. Si el segundo marca cero, el primero está estable, no frío.' }],
      },
      20: { pistas: ['El eje dice velocidad. ¿La velocidad está cambiando?'] },
      21: q('En una gráfica de posición, las líneas de Lola y Beto se cruzan a los 2 s. ¿Qué crees que significa?', [
        no('Que iban igual de rápido', 'El cruce es un punto: dice dónde estaban. La rapidez la da otra cosa de la línea.'),
        si('Que estaban en el mismo lugar'),
        no('Que chocaron y se detuvieron', 'Las líneas siguen después del cruce. ¿Se quedaron horizontales?'),
      ]),
      22: { pistas: ['Resta 30 − 10 y reparte en 4 s. ¿La línea sube o baja?'] },
      23: q('Una moto pasa de 6 a 30 m/s en 4 s. ¿Cuál crees que es su aceleración?', [
        no('7.5 m/s²', 'Dividiste la velocidad final entre el tiempo. Pero la moto no empezó quieta. ¿Cuánto cambió?'),
        si('6 m/s²'),
        no('24 m/s²', 'Ese es el cambio total. Falta repartirlo en los segundos.'),
      ]),
      24: { pistas: ['Resta 18 − 4 y reparte en los 7 segundos.'] },
      25: q('Un compañero dice: «un carro que va de regreso a −5 m/s va más despacio que uno a 3 m/s». ¿Qué le dirías?', [
        no('Tiene razón: −5 es menor que 3', 'En números sí, pero aquí el signo dice otra cosa. ¿Qué indicaba el menos en la gráfica?'),
        si('No: el menos es el sentido; va más rápido'),
        no('Tiene razón: ir de regreso es más lento', 'Devolverse no obliga a ir lento. Piensa en un bus que se devuelve por la autopista.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Separa en cada frase: ¿habla del lugar, de la rapidez o del sentido?'] },
      27: q('Un bus se detiene 2 minutos en un semáforo. ¿Cómo crees que se ve en una tabla de posiciones?', [
        no('La posición vuelve a 0', 'Detenerse no es devolverse al paradero. ¿Dónde está mientras espera?'),
        si('El mismo número se repite'),
        no('Los números siguen subiendo igual', 'Si sigue subiendo, el bus se movió. ¿Se movió en el semáforo?'),
      ]),
      28: { pistas: ['Calcula cuánto avanza en cada segundo. Si va más rápido, cada salto es mayor que el anterior.'] },
      30: { antes: [{ solo: 'cero', di: 'Parte de 0 y súmale 10 por cada segundo que pasa.' }] },
    },
    final: { elige: 'Para cerrar: la aguja del velocímetro de un carro marca 80 km/h y no se mueve en toda la recta. ¿Qué describe mejor su movimiento?', opciones: [
      no('Acelera, porque va rápido', 'Acelerar es que la aguja se mueva. ¿Se mueve?'),
      no('Está quieto, porque la aguja no se mueve', 'La aguja quieta dice que la rapidez no cambia, no que sea cero. ¿Qué número marca?'),
      si('Va rápido y con aceleración cero'),
    ], bien: 'Lugar, rapidez y cambio de rapidez son tres cosas distintas. Lee siempre los ejes.' },
    nota: 'Se usa «velocidad» como rapidez con signo, en línea recta. En el plano la velocidad tiene dirección y girar parejo también es acelerar.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-2.js
// Clase con tutor de icf-cn-movimiento-2 (fuerza neta, roce, F = m·a, peso y masa, acción y reacción). Las preguntas parten
// de ideas previas reales: «si se mueve, hay una fuerza a favor», «neta cero es estar quieto», «el peso va en kilos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-2'] = {
    saludo: 'Hoy vas a entender por qué un carrito lleno cuesta más arrancarlo y por qué un ascensor que sube parejo no necesita más jalón que su peso.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Dibujas una fuerza con una flecha. ¿Qué crees que te dice lo largo de la flecha?', [
        no('Qué tan lejos va el objeto', 'La flecha es del empujón, no del camino. ¿Qué cambia si empujas más fuerte?'),
        si('Qué tan grande es la fuerza'),
        no('Cuánto pesa el objeto', 'Puedes dibujar fuerzas de cualquier tamaño sobre la misma caja. ¿Qué representa entonces?'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Primero halla cuánto gana cada segundo: resta las velocidades y reparte en 4 s.' }] },
      2: { pistas: ['Decide primero el lado; luego cuenta tres marcas desde la caja.'] },
      3: q('Una bolsa de un kilo cuelga de un resorte. ¿Qué crees que mide el resorte?', [
        no('La masa, en kilogramos', 'El resorte se estira porque algo lo hala. Lo que mide es un jalón. ¿En qué unidad van los jalones?'),
        si('Una fuerza, en newtons'),
        no('La velocidad de la bolsa', 'La bolsa está quieta. Y sin embargo el resorte está estirado: algo lo hala.'),
      ]),
      4: { pistas: ['Busca un empujón o un jalón con dirección, no una rapidez ni una cantidad de materia.'] },
      5: {
        antes: [{ elige: 'Empujas una caja con 60 N a la derecha y el piso frena con 60 N. ¿Qué crees que pasa con su movimiento?', opciones: [
          no('Va hacia la derecha, porque empujas', 'Tu empujón está, sí, pero hay otra fuerza igual en contra. ¿Qué queda al juntarlas?'),
          si('No cambia'),
          no('No hay fuerzas actuando', 'Hay dos fuerzas, ninguna desapareció. Lo que vale cero es otra cosa.'),
        ], bien: 'Mira cómo se juntan.' }],
        despues: [{ vamos: 5, otra: 'Piensa en una cuerda de tira y afloja: los dos equipos halan duro, pero si halan igual, la cinta del medio no se mueve.' }],
      },
      6: { pistas: ['¿Cuánto le tienes que restar a 80 para que queden 30?'] },
      7: { pistas: ['El carrito queda en equilibrio cuando las dos flechas son del mismo tamaño.'] },
      8: q('Un carro va en línea recta a 80 km/h, siempre igual. ¿Crees que la fuerza neta sobre él es cero?', [
        no('No: si se mueve, algo lo empuja de más', 'Esa es la intuición de todos los días. Pregúntate: ¿su movimiento está cambiando?'),
        si('Sí: su movimiento no cambia'),
        no('No se puede saber sin pesarlo', 'La masa no hace falta. Basta mirar si cambia la rapidez o la dirección.'),
      ], 'La pregunta no es si se mueve. Mira.'),
      9: { pistas: ['Busca dónde cambia la rapidez o la dirección.'] },
      10: q('«Sara arrastró un cajón de 15 kg». ¿Qué crees que es esa oración?', [
        no('Una regla de la física', 'Una regla vale para cualquiera. ¿Esta habla de cualquiera?'),
        si('Un caso: habla de Sara y su cajón'),
        no('Una opinión', 'No dice qué le gusta a nadie: cuenta un hecho de alguien en particular.'),
      ]),
      11: { pistas: ['Busca la que no nombra a nadie ni a un día en particular.'] },
      12: q('Una canica sale con igual empujón en baldosa y en tapete. ¿Dónde crees que llega más lejos?', [
        no('Igual en los dos: el empujón fue igual', 'El empujón fue igual al principio. Después, ¿el piso no hace nada?'),
        si('En la baldosa'),
        no('En el tapete, porque es blando', 'Blando no es resbaloso. Piensa en patinar sobre una alfombra.'),
      ]),
      13: { pistas: ['Supón cierto cada dato y pregúntate si la idea sale ganando, perdiendo o igual.'] },
      14: {
        antes: [{ elige: 'Empujas con la misma fuerza un carrito vacío y uno lleno. ¿Cuál crees que acelera más?', opciones: [
          no('Los dos igual: la fuerza es la misma', 'Recuerda arrancar un carrito de mercado lleno. ¿Cuesta igual?'),
          si('El vacío'),
          no('El lleno, porque pesa más', 'Más masa hace más difícil cambiar su movimiento, no más fácil.'),
        ], bien: 'Mira la cuenta.' }],
        despues: [{ vamos: 14, otra: 'Es como repartir una pizza: la fuerza es la pizza y la masa los invitados. Con más invitados, a cada uno le toca menos aceleración.' }],
      },
      15: { pistas: ['Divide la fuerza entre la masa. Con el doble de masa, ¿qué pasa?'] },
      16: { antes: [{ solo: 'cero', di: 'La fuerza no cambia; solo cambia la masa. Antes de mover, piensa: con el doble de masa, ¿la aceleración sube o baja?' }] },
      17: q('Una piedra de 6 kg viaja a la Luna. ¿Qué crees que cambia?', [
        no('Su masa', 'La piedra no pierde pedazos en el viaje. ¿Tiene menos materia?'),
        si('Su peso'),
        no('Nada: sigue igual en todo', 'Allá un resorte se estiraría menos con ella. Algo cambió: el jalón de la Luna es menor.'),
      ]),
      18: {
        antes: [{ solo: 'cero', di: 'Tres cuentas distintas: neta (resta las contrarias), peso (10 N por kilo) y la masa en otro lugar.' }],
        pistas: ['El peso en la Tierra: 18 por 10.', 'La masa es cuánta materia tiene: ¿cambia al viajar?'],
      },
      19: q('Remas empujando el agua hacia atrás. ¿Qué crees que mueve el bote hacia adelante?', [
        no('Tu fuerza, que pasa al bote', 'Tú empujas el agua, no el bote. ¿Quién empuja entonces al bote?'),
        si('El agua, que te empuja de vuelta'),
        no('El viento', 'En un lago sin viento también se rema. Busca quién responde a tu empujón.'),
      ], 'Toda fuerza viene en pareja.'),
      20: { pistas: ['La pareja tiene que ser entre los mismos dos: pie y balón.'] },
      21: q('Al saltar de una patineta, la patineta sale hacia atrás. ¿Qué idea crees que lo explica?', [
        no('El roce del piso', 'El roce frena lo que resbala. Aquí algo arranca. Piensa en quién empuja a quién.'),
        si('Fuerzas en pares'),
        no('El peso de la patineta', 'Su peso es hacia abajo, no hacia atrás. Mira la interacción entre tú y ella.'),
      ]),
      22: { pistas: ['Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.'] },
      23: {
        antes: [{ elige: 'Un libro quieto sobre una mesa: la mesa lo empuja arriba y su peso lo hala abajo. ¿Crees que son una pareja de acción y reacción?', opciones: [
          no('Sí: son iguales y contrarias', 'Iguales y contrarias no basta. ¿Sobre cuántos cuerpos actúan estas dos?'),
          si('No: las dos actúan sobre el libro'),
          no('Sí: por eso el libro no se mueve', 'Que no se mueva se llama equilibrio. Una pareja de acción y reacción actúa en dos cuerpos distintos.'),
        ], bien: 'Esta confusión la aprovecha el examen. Mira.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un saludo de mano: tú aprietas su mano y él la tuya. Cada apretón cae sobre una mano distinta: eso es un par.' }],
      },
      24: { pistas: ['El peso es entre la Tierra y la lámpara. Su pareja debe ser entre esos dos.'] },
      25: q('Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás. ¿Cuál crees que es su aceleración?', [
        no('5.2 m/s²', 'Dividiste solo la fuerza de adelante. ¿Y la de atrás no cuenta?'),
        si('4 m/s²'),
        no('6.4 m/s²', 'Sumaste fuerzas que van al revés. Las contrarias se restan.'),
      ]),
      26: {
        antes: [{ solo: 'cero', di: 'Trabaja al revés: con la masa y la aceleración sale la neta que necesita. Lo que sobra de los 150 N es el roce.' }],
        pistas: ['Neta necesaria: 40 por 2.', 'El roce es lo que le falta a esa neta para llegar a 150.'],
      },
      27: q('Una amiga dice: «una caja de 5 kg pesa 5 kilos». ¿Qué le dirías?', [
        no('Tiene razón: peso y masa son lo mismo', 'En la Luna la masa sigue igual y el peso no. ¿Pueden ser lo mismo?'),
        si('El peso es una fuerza y va en newtons'),
        no('Tiene razón en la Tierra', 'Aun en la Tierra, el peso es un jalón y se mide en otra unidad.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      28: { pistas: ['Revisa sentido de las fuerzas, orden de la división y unidades.'] },
      29: q('Un ascensor sube con velocidad constante. ¿Qué crees que pasa con el jalón del cable comparado con su peso?', [
        no('Es mayor: si no, no subiría', 'Así se siente, pero mira su movimiento: ¿está cambiando?'),
        si('Es igual'),
        no('Es menor: va subiendo despacio', 'Si el jalón fuera menor, la neta iría hacia abajo y el ascensor frenaría.'),
      ], 'Ahora solo queda revisar el porqué de cada opción.'),
      30: { pistas: ['Primero la neta; después reparte entre los 20 kg.'] },
      32: { antes: [{ solo: 'cero', di: 'Cada kilo pesa unos 10 N. Multiplica.' }] },
    },
    final: { elige: 'Para cerrar: un disco de hockey se desliza sobre hielo casi sin roce, recto y parejo. ¿Qué fuerza neta tiene?', opciones: [
      no('Una hacia adelante, que lo mantiene', 'Si hubiera neta hacia adelante, iría cada vez más rápido. ¿Lo hace?'),
      si('Cero'),
      no('Una hacia atrás, porque al final frena', 'Si casi no hay roce, ¿quién lo frenaría? Mira su movimiento ahora.'),
    ], bien: 'Neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares van en cuerpos distintos.' },
    nota: 'Se usa g ≈ 10 N por kilogramo en vez de 9.8. El roce se toma como una sola fuerza fija, aunque en la realidad depende de varias cosas.',
  };
})();
;
//#archivo js/tutor-icf-cn-movimiento-3.js
// Clase con tutor de icf-cn-movimiento-3 (gravedad, caída libre, masa y peso, órbitas, el aire). Las preguntas parten de
// ideas previas reales: «lo pesado cae primero», «en el espacio no hay gravedad», «lo soltado sale ya con velocidad».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-3'] = {
    saludo: 'Hoy vas a descubrir por qué un martillo y una pluma caen igual en la Luna y por qué flotan los astronautas aunque sí hay gravedad allá arriba.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un dato dice «60 kg». ¿Qué crees que está midiendo?', [
        no('Una fuerza', 'Las fuerzas van en newtons. ¿Qué se mide en kilogramos?'),
        si('La masa: cuánta materia tiene'),
        no('Una velocidad', 'Una velocidad dice metros cada segundo. Mira la unidad.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Halla primero la neta que pide: masa por aceleración. Lo que sobra de los 9 N es el empuje a la izquierda.' }] },
      2: { pistas: ['Mira la unidad de cada número: kg, m/s o N.'] },
      3: q('Sueltas una piedra en la Antártida, al otro lado del mapa. ¿Hacia dónde crees que cae?', [
        no('Hacia arriba en el mapa, se sale de la Tierra', 'Allá la gente camina normal y nadie se cae al espacio. ¿Hacia dónde los hala la Tierra?'),
        si('Hacia el centro de la Tierra, como aquí'),
        no('Hacia el norte, donde está la mayoría de la tierra', 'La Tierra no hala hacia donde hay más continentes. Piensa en una bola: ¿hacia dónde atrae?'),
      ]),
      4: { pistas: ['El mapa no decide hacia dónde se cae. ¿Hacia dónde hala la Tierra?'] },
      5: q('¿De qué crees que depende que dos cuerpos se atraigan más o menos?', [
        no('Solo de su tamaño', 'Un globo enorme casi no atrae nada. Lo que cuenta es otra cosa que tiene el cuerpo.'),
        si('De sus masas y de la distancia entre ellos'),
        no('De si están en el aire o no', 'La Luna atrae a la Tierra a través del espacio vacío. El aire no es lo que manda.'),
      ]),
      6: { pistas: ['Piensa en las dos cosas de las que depende y en quiénes se atraen.'] },
      7: {
        antes: [{ elige: 'En un tubo sin aire sueltas al tiempo una bola de 1 kg y otra de 5 kg. ¿Cuál crees que llega primero?', opciones: [
          no('La de 5 kg: es más pesada', 'La pesada recibe más jalón, sí, pero también cuesta más moverla. ¿Qué pasa al repartir?'),
          si('Llegan al tiempo'),
          no('La de 1 kg: es más liviana', 'Ser liviana no la hace más rápida. Sin aire, ¿qué podría frenar a la grande?'),
        ], bien: 'Míralo.' }],
        despues: [{ vamos: 7, otra: 'Un equipo grande hala más fuerte, pero también tiene más gente que arrastrar. Al repartir, cada uno avanza igual que en un equipo chico.' }],
      },
      8: { pistas: ['Empieza en cero y gana 10 por cada segundo.'] },
      9: q('Tesis: «en la Luna se tarda más en caer». Dato: la piedra era gris. ¿Qué crees que hace ese dato?', [
        no('La apoya', 'El color no dice nada sobre cuánto tardó. ¿Qué tendría que medir para apoyarla?'),
        no('La debilita', 'Para debilitarla, el dato tendría que hablar de la caída. ¿Habla de eso?'),
        si('No pesa'),
      ]),
      10: { pistas: ['Si el aire frena, piensa qué debería pasar al quitarlo.'] },
      11: {
        antes: [{ elige: 'Un astronauta de 60 kg viaja a la Luna. ¿Qué crees que le pasa?', opciones: [
          no('Pierde masa: allá es más liviano', 'No le quitaron ni un gramo de cuerpo. ¿Qué es lo que se siente más liviano?'),
          si('Su masa sigue, su peso baja'),
          no('Nada cambia', 'Allá salta mucho más alto. Algo tuvo que cambiar.'),
        ], bien: 'Mira los números.' }],
        despues: [{ vamos: 11, otra: 'Una maleta tiene la misma ropa adentro en Bogotá y en la Luna. Lo que cambia es cuánto te hala hacia abajo al cargarla.' }],
      },
      12: { pistas: ['La masa no cambia; el peso es la sexta parte.'] },
      13: q('El resorte marca 250 N con un bulto de arroz. ¿Qué crees que mide ese número?', [
        no('La masa del bulto', 'La masa se mide en kilogramos. Fíjate en la unidad.'),
        si('El peso del bulto'),
        no('La velocidad del bulto', 'El bulto está quieto colgado. Lo que marca el resorte es un jalón.'),
      ]),
      14: {
        antes: [{ solo: 'cero', di: 'Separa las dos preguntas: el peso cambia con el lugar; la masa no.' }],
        pistas: ['En la Tierra: 8 por 10.', 'En la Luna el peso es la sexta parte. ¿Y la masa?'],
      },
      15: {
        antes: [{ elige: 'La Luna gira alrededor de la Tierra. ¿Crees que la gravedad de la Tierra la hala?', opciones: [
          no('No, allá ya no hay gravedad', 'Si no la halara nada, se iría en línea recta lejos de nosotros. ¿Qué la mantiene en su vuelta?'),
          si('Sí: la Luna está cayendo alrededor de la Tierra'),
          no('Sí, pero solo de noche', 'La Luna da la vuelta todo el tiempo, también de día. La gravedad no se apaga.'),
        ], bien: 'Orbitar es caer. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una pelota amarrada a una cuerda que haces girar: la cuerda la hala hacia ti todo el tiempo, y por eso da vueltas en lugar de salir disparada.' }],
      },
      16: { pistas: ['La gravedad llega hasta allá y la masa no se pierde. ¿Qué hacen ella y la nave juntas?'] },
      17: q('Una manguera echa agua de lado a la misma altura. Si sale más rápido, ¿qué crees que pasa?', [
        no('Cae más despacio', 'La gravedad baja el chorro igual. Lo que cambia es cuánto avanza de lado.'),
        si('Toca el piso más lejos'),
        no('Deja de caer', 'Mientras haya gravedad, el chorro baja. Solo que avanza más antes de tocar.'),
      ]),
      18: { pistas: ['Ordena primero las tres velocidades.'] },
      19: q('Dos hojas iguales: una arrugada en bola y otra plana. Se sueltan juntas en el aire. ¿Qué crees que pasa?', [
        no('Caen juntas: pesan igual', 'En el vacío sí. Pero aquí hay aire. ¿A cuál le choca más aire?'),
        si('La bola llega primero'),
        no('La plana llega primero', 'La plana es como un paracaídas pequeño. ¿El paracaídas acelera o frena?'),
      ], 'No es el peso. Mira.'),
      20: { pistas: ['Su masa y la gravedad siguen iguales. ¿Qué cambió al abrir la tela?'] },
      21: q('Frase: «la gravedad solo actúa sobre lo que va cayendo». ¿Qué hecho crees que la desmiente?', [
        no('El libro es de papel', 'Es cierto, pero no habla de gravedad. Un hecho que desmiente habla de lo mismo.'),
        si('Un libro quieto sobre la mesa tiene peso'),
        no('Las piedras caen rápido', 'Eso habla de algo que sí cae. Busca algo que no cae y aun así sienta gravedad.'),
      ]),
      22: { pistas: ['Busca el hecho que no deja que la frase sea cierta.'] },
      23: q('Una roca se suelta y cae 6 segundos sin aire. ¿Con qué velocidad crees que llega?', [
        no('10 m/s: es lo que gana cada segundo', 'Gana 10 en cada segundo, no 10 en total. ¿Cuántos segundos van?'),
        si('60 m/s'),
        no('70 m/s: empezó con 10', 'Se soltó quieta. ¿Con qué velocidad arranca algo que estaba en tu mano?'),
      ]),
      24: { pistas: ['Arranca en 0 y gana 10 por segundo. La media está a mitad de camino.'] },
      25: q('Un amigo dice: «en la estación espacial no hay gravedad». ¿Qué le dirías?', [
        no('Tiene razón: por eso flotan', 'Si no hubiera gravedad, la estación no daría vueltas: se iría derecho. ¿Qué la curva?'),
        si('Sí hay: caen junto con la estación'),
        no('Tiene razón: el espacio está muy lejos', 'La estación va a unos cientos de kilómetros: muy cerca para la Tierra. Su jalón llega de sobra.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.'] },
      27: q('Se suelta una llave desde un balcón. ¿Qué crees que debe pasar con su velocidad segundo a segundo?', [
        no('Empieza en 10 y se queda en 10', 'La gravedad no se apaga a mitad de la caída. ¿Sigue ganando?'),
        si('Empieza en 0 y sube de 10 en 10'),
        no('Empieza en 10 y sube de 10 en 10', 'El ritmo va bien, pero ¿qué velocidad tenía en tu mano antes de soltarla?'),
      ]),
      28: { pistas: ['Separa cómo caen y cuánto pesan. Una opción acierta en lo primero con una razón falsa.'] },
      30: { antes: [{ solo: 'cero', di: 'Busca qué altura, multiplicada por 20, da 60.' }] },
    },
    final: { elige: 'Para cerrar: en la Luna, sin aire, sueltas juntos un martillo y una pluma. ¿Qué pasa?', opciones: [
      no('El martillo llega primero: pesa más', 'Sin aire, ¿qué podría frenar a la pluma? Recuerda las dos bolas del tubo.'),
      si('Llegan al tiempo'),
      no('No caen: allá no hay gravedad', 'La Luna tiene gravedad, aunque menor. Por eso los astronautas no salen volando.'),
    ], bien: 'Sin aire todo cae igual, la masa no cambia y el peso sí, y orbitar es caer.' },
    nota: 'Se usan 10 m/s cada segundo en vez de 9.8. En caídas largas el aire sí frena, aunque aquí casi siempre se dejó por fuera.',
  };
})();
;
//#archivo js/tutor-icf-cn-ondas-1.js
// Clase con tutor de icf-cn-ondas-1 (qué es una onda, sus medidas, v = λ·f, el sonido, tono y volumen, con medio y sin medio).
// Las predicciones salen del estadio, la piscina, el parlante y la tormenta; los errores son las ideas previas típicas: «la ola
// arrastra el agua», «lo agudo viaja más rápido», «en el espacio se oyen las explosiones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ondas-1'] = {
    saludo: 'Hoy vas a entender qué viaja en una ola, por qué el trueno llega tarde y por qué en el espacio nadie te oye gritar. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Sacudes una cuerda atada a un poste y le amarraste una cinta roja en la mitad. ¿Qué hace la cinta?', [
        no('Viaja hasta el poste', 'La cinta está pegada a la cuerda, y la cuerda no se suelta de tu mano. ¿Cómo llegaría al poste?'),
        si('Solo sube y baja en su sitio'),
        no('Se devuelve hacia tu mano', 'Nada la jala hacia ti. Mira cómo se mueve el trozo de cuerda donde está.'),
      ], 'Algo sí avanza. Mira qué.'),
      1: { antes: [{ solo: 'cero', di: 'Rapidez es distancia entre tiempo: piensa cuántos metros recorre en un solo segundo.' }] },
      3: q('Un corcho flota en una piscina y pasa una ola. ¿Qué le pasa al corcho?', [
        no('La ola lo lleva hasta el borde', 'Si las olas arrastraran el agua, el mar se vaciaría hacia la playa. ¿Qué viaja entonces?'),
        si('Sube y baja, y se queda casi en el mismo sitio'),
        no('Se hunde', 'El corcho flota pase lo que pase. Fíjate solo en si cambia de lugar.'),
      ]),
      4: { pistas: ['Las personas se levantan y se sientan; nadie camina.'] },
      5: q('Empujas y jalas la punta de un resorte largo, en la misma línea del resorte. ¿Cómo se mueven sus vueltas?', [
        no('Suben y bajan, como la cuerda', 'Tu mano no sube ni baja: va hacia adelante y hacia atrás. ¿Qué copian las vueltas?'),
        si('Van y vienen en la dirección en que avanza la onda'),
        no('No se mueven: solo avanza la onda', 'Si nada vibrara, no habría onda. Algo del medio tiene que moverse un poco.'),
      ], 'Son dos maneras de vibrar. Compáralas.'),
      7: q('Una ola de mar sube 1 metro sobre el nivel quieto y baja 1 metro por debajo. ¿Cuánto mide su amplitud?', [
        no('2 metros: de valle a cresta', 'La amplitud se cuenta desde la línea del agua quieta, no desde el fondo del valle.'),
        si('1 metro'),
        no('0 metros: sube y baja lo mismo', 'Que se cancelen no quiere decir que no se mueva. ¿Qué tan lejos sube del nivel quieto?'),
      ], 'Mira cómo se nombra cada parte.'),
      9: q('Si en la misma cuerda caben más crestas, ¿qué le pasa a la longitud de onda?', [
        no('Crece', 'Si metes más carros en la misma calle, ¿quedan más separados o más juntos?'),
        si('Se hace más corta'),
        no('No cambia', 'La longitud de onda es la distancia entre crestas. Si están más apretadas, ¿esa distancia es la misma?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Frecuencia: vibraciones entre segundos. Periodo: lo que tarda una sola, que es 1 entre la frecuencia.' }] },
      12: {
        antes: [{ elige: 'Un corcho hace 8 vibraciones completas en 2 segundos. ¿Cuál es su frecuencia?', opciones: [
          no('16 Hz', 'Multiplicar daría más vibraciones de las que hizo. ¿Cuántas le tocan a cada segundo?'),
          si('4 Hz'),
          no('0.25 Hz', 'Ese número es lo que tarda una vibración: el periodo. La frecuencia cuenta cuántas caben en un segundo.'),
        ], bien: 'Y el periodo es la otra cara.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un reloj de pared: el segundero da 1 vuelta por minuto. Su frecuencia es 1 por minuto y su periodo, 1 minuto por vuelta.' }],
      },
      13: { pistas: ['Reparte los 200 aleteos en los 4 segundos.', 'El periodo es 1 dividido entre lo que te dio la frecuencia.'] },
      14: {
        antes: [{ elige: 'Tu mano vibra 3 veces por segundo y cada onda mide 4 metros. ¿Qué tan rápido avanza la onda?', opciones: [
          no('7 m/s', 'Sumar mezcla metros con vibraciones. Pon las 3 ondas de un segundo en fila: ¿cuánto miden juntas?'),
          si('12 m/s'),
          no('1.33 m/s', 'Dividir haría que más vibraciones dieran menos rapidez. ¿Tiene sentido eso?'),
        ], bien: 'Ponlas en fila y lo ves.' }],
        despues: [{ vamos: 14, otra: 'Es como una fila de vagones de 4 m: si pasan 3 vagones por segundo frente a ti, el tren va a 12 metros por segundo.' }],
      },
      15: { pistas: ['Rapidez entre frecuencia da la longitud. ¿Qué frecuencia deja 8 entre ella igual a 1?'] },
      16: q('En el mismo aire, duplicas la frecuencia de un parlante. ¿Qué pasa con la rapidez del sonido?', [
        no('Se duplica', 'Si los agudos fueran más rápidos, en un concierto oirías el pito antes que el bajo. ¿Pasa eso?'),
        si('Queda igual'),
        no('Baja a la mitad', 'Lo que baja a la mitad es otra cosa. La rapidez, ¿de quién depende?'),
      ], 'La rapidez la pone el medio. Mira.'),
      18: { pistas: ['La rapidez no cambia: la cuerda es la misma.'] },
      19: q('Un parlante suena y tú lo oyes al otro lado del cuarto. ¿Qué te llegó al oído?', [
        no('El aire que estaba junto al parlante', 'Si el aire viajara, sentirías un viento cada vez que suena. ¿Lo sientes?'),
        si('Apretones que se pasan de aire en aire'),
        no('Una luz que no se ve', 'El sonido no cruza el vacío y la luz sí. Entonces no pueden ser lo mismo.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el aire el sonido va a 340 m/s. La longitud de onda sale de repartir esa rapidez entre la frecuencia.' }] },
      21: q('Tocas la misma nota de guitarra, primero suave y luego fuerte. ¿Qué cambió en la onda?', [
        no('La frecuencia', 'Si cambiara la frecuencia, la nota sonaría distinta. ¿Cambió la nota?'),
        si('La amplitud'),
        no('La rapidez', 'El aire es el mismo. Si el sonido fuerte llegara antes, ¿lo notarías?'),
      ], 'Tono y volumen son medidas distintas.'),
      22: { pistas: ['Grave es pocas vibraciones por segundo.', 'Fuerte es que el aire se apriete mucho.'] },
      23: q('Un timbre suena dentro de un frasco. Le sacas todo el aire. ¿Qué pasa?', [
        no('Se oye más fuerte: nada lo estorba', 'El aire no estorba al sonido: es lo que vibra para llevarlo. Sin él, ¿qué vibra?'),
        si('Deja de oírse, aunque se sigue viendo'),
        no('Se deja de oír y de ver', 'La luz del Sol cruza el espacio vacío y llega. ¿Necesita aire para que veas?'),
      ], 'Hay ondas que necesitan medio y otras que no.'),
      24: { pistas: ['El sonido necesita algo que vibre; la luz no.'] },
      25: q('Un sonido de 500 Hz pasa del aire al agua, donde va más rápido. ¿Qué pasa con su frecuencia?', [
        no('Sube, porque va más rápido', 'La frecuencia la decide lo que vibra, el parlante. ¿El parlante cambió?'),
        si('Sigue en 500 Hz'),
        no('Baja: el agua la frena', 'En el agua va más rápido, no más lento. Y la frecuencia no la pone el medio.'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Cuando una onda cambia de medio, la frecuencia se queda, porque la pone quien vibra. Lo que cambia es la rapidez y la longitud.' }] },
      27: q('Ves un rayo y cuentas 4 segundos hasta el trueno. El sonido va a 340 m/s. ¿A qué distancia cayó?', [
        no('A 85 metros', 'Dividir haría que más espera diera menos distancia. ¿Un trueno lejano llega antes o después?'),
        no('A 344 metros', 'Sumar mezcla segundos con metros. ¿Cuánto avanza el sonido en cada uno de esos segundos?'),
        si('A 1 360 metros'),
      ], 'Cuenta de tormenta. Mira.'),
      28: { pistas: ['¿Cuántas veces caben 340 en 2 040?'] },
      29: q('En las películas, las naves explotan en el espacio con un gran estruendo. ¿Qué pasaría de verdad?', [
        no('Se oye, pero más bajito', 'No es cuestión de volumen. ¿Hay algo en el vacío que pueda apretarse y soltarse?'),
        si('Se ve la luz, pero no se oye nada'),
        no('No se ve ni se oye', 'La luz de las estrellas cruza el vacío para llegarte. ¿Por qué esta no?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: {
        antes: [{ elige: 'En el mismo aire se duplica la frecuencia de un parlante. ¿Qué pasa con la longitud de onda?', opciones: [
          no('Se duplica', 'La rapidez es la misma y es longitud por frecuencia. Si una se duplica, ¿la otra también puede?'),
          si('Queda a la mitad'),
          no('No cambia', 'Si nada cambiara, longitud por frecuencia daría el doble de rapidez. ¿Cambió el aire?'),
        ], bien: 'Mira por qué cada opción falsa engaña.' }],
        despues: [{ vamos: 31, otra: 'Es como dar pasos para recorrer la misma calle en el mismo tiempo: si das el doble de pasos, cada paso tiene que ser de la mitad.' }],
      },
      32: { pistas: ['Si el tono no cambió, la frecuencia tampoco.'] },
    },
    final: { elige: 'Para cerrar: en un concierto oyes a la vez el bajo y la flauta aunque estés lejos. ¿Qué te dice eso?', opciones: [
      no('Que el bajo va más rápido porque es más fuerte', 'El volumen es amplitud, no rapidez. ¿Llegan en momentos distintos?'),
      si('Que en el mismo aire todos los sonidos van igual de rápido'),
      no('Que la flauta va más rápido porque es aguda', 'Si fuera así, de lejos oirías la flauta antes que el bajo y la canción se desordenaría.'),
    ], bien: 'Viaja la energía, el medio pone la rapidez y la frecuencia la pone quien vibra.' },
    nota: 'La rapidez del sonido en el aire, 340 m/s, cambia un poco con la temperatura. El corcho en realidad describe un pequeño círculo, no solo sube y baja.',
  };
})();
;
//#archivo js/tutor-icf-cn-ondas-2.js
// Clase con tutor de icf-cn-ondas-2 (reflexión, eco, refracción, lentes, prisma y reflexión total). Las predicciones salen del
// espejo, el cerro, la taza con la moneda y el arcoíris; los errores son las ideas previas típicas: medir el ángulo desde el
// espejo, tomar todo el recorrido del eco como distancia y creer que el agua dobla el pitillo.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ondas-2'] = {
    saludo: 'Hoy vas a seguir a la luz y al sonido cuando chocan con algo: por qué rebotan, por qué el pitillo se ve quebrado y cómo un barco mide el fondo del mar.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una linterna apunta acostada sobre la mesa y la vas levantando hasta que alumbra derecho hacia abajo. ¿Qué ángulo forma al final con la mesa?', [
        no('0°', 'El 0° es cuando está acostada, pegada a la mesa. ¿Sigue así al final?'),
        si('90°'),
        no('180°', 'Con 180° el rayo quedaría acostado otra vez, apuntando al otro lado. ¿Eso es «derecho hacia abajo»?'),
      ], 'Ese ángulo va a servir para todo lo que sigue.'),
      1: { antes: [{ solo: 'cero', di: 'Prueba frecuencias: 340 entre la frecuencia tiene que dar 0.5. ¿Qué número cabe 0.5 veces en 340?' }] },
      3: q('Un rayo de luz viaja por el aire y llega al agua de un vaso. ¿Qué le pasa?', [
        no('Sigue recto como si nada', 'Si siguiera recto, la cuchara en el vaso no se vería rara. ¿Se ve normal?'),
        no('Rebota todo', 'Si todo rebotara, no podrías ver el fondo del vaso. ¿Lo ves?'),
        si('Una parte rebota y otra entra doblándose'),
      ]),
      5: q('De noche, con la luz del cuarto prendida, miras por la ventana. ¿Por qué te ves reflejado en el vidrio?', [
        no('Porque de noche el vidrio se vuelve espejo', 'El vidrio es el mismo de día. ¿Qué cambia afuera que hace notar el reflejo?'),
        si('Porque una parte pequeña de la luz rebota en el vidrio'),
        no('Porque el vidrio absorbe la luz', 'Si se la quedara, no verías nada en él. Tu imagen tiene que estar volviendo a tus ojos.'),
      ], 'Rebotar, pasar o quedarse: casi siempre las tres a la vez.'),
      7: {
        antes: [{ elige: 'Un rayo llega a un espejo formando 40° con el espejo. ¿Qué ángulo forma con la normal?', opciones: [
          no('40°: es el mismo', 'La normal y el espejo están en esquina. Si el rayo se acerca a uno, ¿se aleja del otro?'),
          si('50°'),
          no('140°', 'Eso sería contra 180°, una línea recta. Entre el espejo y la normal solo hay una esquina.'),
        ], bien: 'Mira cómo se pasa de uno al otro.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una porción de torta cortada en esquina: si a un lado del cuchillo hay 40°, al otro quedan los que faltan para completar la esquina.' }],
      },
      8: { pistas: ['La normal y el espejo forman una esquina de 90°.'] },
      9: q('Un rayo llega a un espejo a 30° de la normal. ¿Con qué ángulo sale?', [
        no('60°', 'Eso sería medirlo desde el espejo. Aquí los dos ángulos se miden desde la misma línea.'),
        si('30°, al otro lado de la normal'),
        no('Sale por donde llegó', 'Solo vuelve por el mismo camino si llega derecho. Este llega inclinado.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'La normal queda en medio: el rayo que llega a un lado y el que sale al otro, con el mismo ángulo. El ángulo entre los dos es la suma.' }] },
      12: q('Gritas frente a una pared y el eco vuelve en 1 segundo. El sonido va a 340 m/s. ¿A qué distancia está la pared?', [
        no('A 340 metros', 'En ese segundo el sonido fue hasta la pared y además regresó. ¿Cuánto de ese camino fue solo la ida?'),
        si('A 170 metros'),
        no('A 680 metros', 'Si la pared estuviera tan lejos, el sonido ni habría llegado en un segundo. Mira cuánto alcanza a recorrer.'),
      ]),
      13: { pistas: ['Rapidez por tiempo da el recorrido completo.', 'La profundidad es solo la ida.'] },
      14: q('Gritas frente a un cerro que está a 425 metros. ¿Qué distancia recorre el sonido hasta que oyes el eco?', [
        no('425 metros', 'Eso es solo hasta el cerro. Para oírlo tú, ¿qué más tiene que hacer el sonido?'),
        si('850 metros'),
        no('212.5 metros', 'Dividir haría que el eco recorriera menos que la distancia al cerro. ¿Alcanza a llegar?'),
      ]),
      15: { pistas: ['En 3.5 s el sonido recorre todo el camino de ida y vuelta.', 'Saca ese recorrido y luego quédate con la mitad.'] },
      16: {
        antes: [{ elige: 'Dos ruedas unidas por un eje pasan inclinadas del pavimento a la arena. Una toca la arena primero. ¿Qué pasa?', opciones: [
          no('Siguen derecho, solo más lento', 'Si frenaran las dos a la vez, sí. Pero una toca la arena antes. ¿Qué hace la otra mientras tanto?'),
          si('El eje gira y cambian de dirección'),
          no('Se devuelven', 'La arena frena, no empuja hacia atrás. ¿Puede algo que solo frena devolverlas?'),
        ], bien: 'Con la luz pasa igual.' }],
        despues: [{ vamos: 16, otra: 'Imagina una fila de soldados marchando que entra en barro de lado: los primeros en pisarlo se frenan y la fila entera gira.' }],
      },
      17: { pistas: ['Al entrar al vidrio, la luz se acerca a la normal.', 'Para que adentro quede a muy poco de la normal, debe llegar poco inclinada.'] },
      18: q('Un rayo de luz entra al agua perpendicular a la superficie, derecho hacia abajo. ¿Se desvía?', [
        no('Sí, se dobla hacia la normal', 'Ya va por la normal. Recuerda las ruedas: si entran de frente, ¿una frena antes que la otra?'),
        si('No, sigue derecho, solo más lento'),
        no('Sí, rebota completo', 'Algo rebota siempre, pero casi toda la luz entra. La pregunta es si cambia de dirección.'),
      ]),
      19: { pistas: ['Al aire la luz va más rápido: es al revés que al entrar.'] },
      21: q('Una moneda en una taza queda tapada por el borde. Alguien echa agua. ¿Qué crees que pasa?', [
        no('Sigue sin verse: el agua no mueve la moneda', 'La moneda no se mueve, pero la luz que sale de ella sí cambia de camino. ¿Dónde se quiebra?'),
        si('Aparece: la luz se quiebra al salir y pasa sobre el borde'),
        no('Aparece porque el agua la levanta', 'Una moneda no flota. Busca qué cambia en el camino de la luz.'),
      ]),
      22: { antes: [{ solo: 'cero', di: 'Fíjate dónde sale la luz del agua: ahí se quiebra y se aleja de la normal. Con más agua, ese quiebre queda más arriba.' }] },
      23: q('Con una lupa al sol puedes quemar un papel. ¿Por qué?', [
        no('El vidrio calienta la luz', 'El vidrio de la lupa está frío. Fíjate en lo que les pasa a los rayos al atravesarla.'),
        si('Junta muchos rayos en un solo punto'),
        no('Agranda el sol', 'Se ve más grande, pero la energía no sale de la nada. ¿Qué hace con los rayos?'),
      ]),
      24: { pistas: ['Más curva, el foco queda más cerca.'] },
      25: q('La luz blanca entra a un prisma y salen colores. ¿De dónde salen?', [
        no('El vidrio pinta la luz', 'Un vidrio transparente no tiene pintura. Si los colores ya venían en la luz, ¿qué hace el prisma con ellos?'),
        si('Ya venían mezclados en la luz blanca'),
        no('El prisma los fabrica con energía propia', 'Un prisma no tiene pila ni se gasta. Solo dobla la luz que le llega.'),
      ], 'Y cada color se dobla distinto.'),
      27: {
        antes: [{ elige: 'La luz sale del agua al aire y la vas inclinando cada vez más. ¿Qué pasa al final?', opciones: [
          no('Siempre sale, cada vez más tendida', 'Al salir se aleja de la normal. Si ya sale rasante, ¿hacia dónde más puede alejarse?'),
          si('Llega un punto en que no sale: rebota toda adentro'),
          no('Se apaga', 'La luz no se gasta por inclinarla. Tiene que ir a algún lado.'),
        ], bien: 'Ese truco lo usan las fibras ópticas.' }],
        despues: [{ vamos: 27, otra: 'Es como lanzar una piedra a ras del agua: si va muy acostada no se hunde, rebota. La luz muy inclinada tampoco logra salir.' }],
      },
      29: q('Un barco manda un sonido al fondo y el eco vuelve en 1.2 s. En el agua el sonido va a 1 500 m/s. ¿Qué tan hondo está?', [
        no('408 metros', 'Esa sería la rapidez del aire. ¿Por qué medio viaja aquí el sonido?'),
        no('1 800 metros', 'Eso es todo lo que recorrió. ¿Ese camino fue solo de bajada?'),
        si('900 metros'),
      ]),
      30: { antes: [{ solo: 'cero', di: 'Dos pasos: rapidez del agua por tiempo da todo el viaje; después, la mitad, porque fue y volvió.' }] },
      31: q('Te dicen que un rayo llega a 30° del espejo y respondes que sale a 30°. ¿Qué te faltó?', [
        no('Nada: sale con el mismo ángulo', 'Sale con el mismo ángulo, sí, pero medido desde otra línea. ¿Desde cuál?'),
        si('Pasar el ángulo a la normal'),
        no('Sumarle 90°', 'Sumar daría más de una esquina. Entre el espejo y la normal hay 90°: ¿se suma o se reparte?'),
      ], 'Esa y otras dos trampas.'),
      33: q('Un estudiante mide en un espejo: 20° y 20°, 35° y 35°, 50° y 50°. ¿Qué puede concluir?', [
        no('Que la luz va igual de rápido al rebotar', 'Él midió ángulos, no tiempos. ¿Puede concluir algo que no midió?'),
        no('Que en todo material pasa igual', 'Solo probó un espejo. ¿Basta un material para hablar de todos?'),
        si('Que en ese espejo el ángulo de salida es igual al de llegada'),
      ]),
      34: { pistas: ['Primero el recorrido total y después la mitad.'] },
    },
    final: { elige: 'Para cerrar: un murciélago chilla y el eco de un insecto vuelve rapidísimo. ¿Qué necesita para saber a qué distancia está?', opciones: [
      no('Solo el tiempo del eco', 'Con el tiempo solo no hay distancia. ¿Qué tan rápido va el sonido en el aire?'),
      si('La rapidez y el tiempo, y quedarse con la mitad'),
      no('Rapidez por tiempo, y listo', 'Ese recorrido incluye el regreso. ¿El insecto está tan lejos como todo el viaje?'),
    ], bien: 'Rebotar, doblarse y el eco de ida y vuelta: ya sigues a las ondas cuando chocan.' },
    nota: 'Las ruedas y los soldados son comparaciones: la luz no tiene ruedas, pero cambia de dirección por la misma razón, al cambiar de rapidez. El ángulo límite del agua, cerca de 49°, va redondeado.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-1.js
// Clase con tutor de icf-cn-organelos-1 (niveles del ser vivo, partes de la célula, organelos, célula animal, vegetal y bacteria).
// Antes de cada explicación va una predicción; los errores son ideas previas reales: la bacteria con núcleo, plantas sin mitocondrias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-1'] = {
    saludo: 'Hoy vas a entrar a una célula y conocer a sus trabajadores: quién guarda los planos, quién da energía y quién arma. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Tu corazón está hecho de piezas más pequeñas. ¿Cuál es la pieza más pequeña que sigue viva?', [
        no('El tejido', 'Un tejido es un grupo de algo que trabaja junto. ¿Grupo de qué?'),
        si('La célula'),
        no('El órgano', 'El corazón mismo es un órgano: es lo más grande de esta lista, no lo más pequeño.'),
      ], 'Mira cómo se arma un ser vivo.'),
      2: { antes: [{ solo: 'cero', di: 'Piensa en un edificio: ladrillos forman muros y muros forman cuartos. La célula es el ladrillo, el tejido el muro y el órgano el cuarto.' }] },
      3: q('Miras la piel de tu mejilla a simple vista y se ve lisa. ¿Qué verías al microscopio?', [
        no('Lo mismo, solo que más grande', 'El microscopio agranda, y al agrandar aparecen bordes que no se veían. ¿Qué podrían ser?'),
        si('Muchas unidades separadas: células'),
        no('Átomos sueltos', 'Un microscopio de colegio no alcanza a ver átomos: son muchísimo más pequeños que una célula.'),
      ], 'Mira lo que aparece.'),
      5: q('Toda célula necesita algo que la envuelva y decida qué entra. ¿Cómo crees que es?', [
        no('Una cáscara dura que no deja pasar nada', 'Si no dejara pasar nada, ¿cómo entraría el alimento?'),
        si('Una capa fina que deja pasar unas cosas y frena otras'),
        no('No tiene nada: es un hueco abierto', 'Sin borde, todo lo de adentro se regaría. Algo tiene que contenerlo.'),
      ], 'Mira las tres partes básicas.'),
      7: q('Una célula necesita energía para trabajar. ¿Qué organelo crees que se la entrega lista para usar?', [
        no('El núcleo', 'El núcleo guarda las instrucciones, como un archivo. ¿Un archivo da energía?'),
        si('La mitocondria'),
        no('La membrana', 'La membrana decide qué entra y qué sale, como una portería. No fabrica energía.'),
      ], 'Cada organelo tiene su oficio. Míralos.'),
      8: { antes: [{ solo: 'cero', di: 'Recuerda dos oficios: los **ribosomas** arman proteínas y las **mitocondrias** sacan del alimento la energía que la célula usa.' }] },
      9: q('En un dibujo de célula hay formas alargadas con pliegues por dentro. ¿Qué son?', [
        no('Ribosomas', 'Los ribosomas se dibujan como puntitos negros, muy pequeños. ¿Esto es un puntito?'),
        no('El núcleo', 'El núcleo suele ser la esfera grande. Lo que buscas es alargado y plegado.'),
        si('Mitocondrias'),
      ], 'Mira la forma y el lugar de cada parte.'),
      10: { pistas: ['Una es la línea que encierra todo, otra un punto y otra tiene pliegues.'] },
      11: q('Si la célula fuera un taller, ¿qué parte sería el archivo con los planos?', [
        no('La mitocondria', 'La mitocondria es más bien la planta eléctrica. ¿Dónde se guardan las instrucciones?'),
        si('El núcleo'),
        no('El ribosoma', 'El ribosoma sigue los planos, no los guarda: es el que ensambla.'),
      ], 'Cada tarea con su encargado.'),
      13: q('Un tallo de hierba se sostiene derecho sin tener huesos. ¿Qué crees que tienen sus células que no tienen las tuyas?', [
        no('Huesos muy pequeños', 'Las plantas no tienen huesos, ni grandes ni pequeños. Algo más las mantiene firmes.'),
        si('Una pared firme y una bolsa grande de agua'),
        no('Más mitocondrias', 'Tus células también tienen mitocondrias. Busca algo que tus células no tengan.'),
      ], 'La célula vegetal suma tres cosas propias.'),
      14: { antes: [{ solo: 'cero', di: 'Primero tacha lo que tienen las dos clases de célula. Lo que quede es lo propio de la hoja.' }] },
      15: q('Vas a construir una célula de hoja a partir de una animal. ¿Qué no le hace falta agregar?', [
        no('La pared', 'Sin pared la hoja no tendría forma firme. ¿Esa sí la necesita?'),
        no('Los cloroplastos', 'Está en una hoja que recibe luz. ¿No le servirían para fabricar azúcar?'),
        si('Un flagelo para nadar'),
      ], 'Construyámosla pieza por pieza.'),
      16: { pistas: ['La vacuola es una bolsa de agua que empuja contra la pared.', 'Si esa bolsa se vacía, ¿qué pasa con la firmeza?'] },
      17: q('Una bacteria tiene ADN. ¿Dónde crees que lo guarda?', [
        no('En su núcleo, como todas', 'Ahí está la gran diferencia de la bacteria. ¿Tendrá núcleo?'),
        si('Suelto en una zona del citoplasma'),
        no('En sus mitocondrias', 'La bacteria es tan sencilla que no tiene mitocondrias.'),
      ], 'Mira lo que tiene y lo que le falta.'),
      18: { antes: [{ solo: 'cero', di: 'Dos palabras: **eucariota** es la célula con núcleo; **procariota**, la que no lo tiene. Pro suena a «antes»: las primeras células no tenían núcleo.' }] },
      19: q('Ordena del más grande al más pequeño: virus, bacteria, glóbulo rojo y célula de hoja. ¿Cuál es el más pequeño?', [
        no('La bacteria', 'La bacteria es pequeña, pero hay algo todavía más chiquito que la infecta.'),
        si('El virus'),
        no('El glóbulo rojo', 'Un glóbulo rojo mide unas 7 micras. Hay dos cosas en la lista más pequeñas.'),
      ], 'Mira los tamaños en micrómetros.'),
      20: {
        antes: [{ elige: 'Una célula mide 30 micrómetros y una bacteria, 5. ¿Cuántas bacterias caben en fila a lo ancho de la célula?', opciones: [
          no('150 bacterias', 'Multiplicaste. Con 150 bacterias de 5 la fila sería mucho más ancha que la célula.'),
          no('25 bacterias', 'Restaste. Restar dice cuánto sobra, no cuántas caben.'),
          si('6 bacterias'),
        ], bien: 'Míralas una al lado de la otra.' }],
        despues: [{ vamos: 20, otra: 'Es como cuántos carros de 5 metros caben en una cuadra de 30: no sumas ni multiplicas, preguntas cuántas veces cabe uno en el total.' }],
      },
      21: { pistas: ['Pregunta cuántas veces cabe el número pequeño en el grande.'] },
      22: {
        antes: [{ elige: 'Una célula ya no puede armar proteínas nuevas. ¿Qué parte falló?', opciones: [
          no('Las mitocondrias', 'Si fallaran, faltaría energía. Aquí lo que falta son proteínas. ¿Quién las ensambla?'),
          si('Los ribosomas'),
          no('La membrana', 'La membrana controla lo que entra. Las proteínas se arman adentro, en otro lugar.'),
        ], bien: 'Del efecto se deduce quién falló.' }],
        despues: [{ vamos: 22, otra: 'Es como cuando se va la luz en un barrio: miras qué dejó de funcionar y así sabes si fue el transformador, el cable o el bombillo.' }],
      },
      23: { pistas: ['Una tarea es de portería; la otra, de ensamblar.'] },
      24: q('Una célula de raíz es vegetal. ¿Tendrá cloroplastos?', [
        no('Sí: todas las células vegetales los tienen', 'Los cloroplastos usan la luz. ¿Llega luz bajo tierra?'),
        si('No: bajo tierra no hay luz que usar'),
        no('Sí, pero apagados', 'No es que estén apagados: una célula conserva lo que le sirve para su trabajo.'),
      ], 'Hay células que se salen de la regla.'),
      26: q('Un compañero dice que las plantas no tienen mitocondrias porque ya tienen cloroplastos. ¿Qué opinas?', [
        no('Tiene razón: los cloroplastos las reemplazan', 'Los cloroplastos hacen azúcar con luz. ¿Quién saca la energía de ese azúcar de noche?'),
        si('Se equivoca: las plantas tienen las dos'),
        no('Tiene razón: solo los animales necesitan energía', 'Una planta crece, abre flores y mueve agua. Todo eso gasta energía.'),
      ], 'Es uno de cuatro errores comunes.'),
      28: q('Al microscopio ves células sin núcleo. ¿De qué ser vivo vienen?', [
        no('De un hongo', 'Los hongos tienen células con núcleo. Busca uno que no lo tenga.'),
        no('De una planta', 'La planta tiene pared, pero también núcleo. Esa pista no basta.'),
        si('De una bacteria'),
      ], 'Así lo pregunta el examen.'),
      29: { antes: [{ solo: 'cero', di: 'Usa la pista que descarta más: con núcleo, no es bacteria; sin pared, no es planta ni hongo.' }] },
    },
    final: { elige: 'Para cerrar: encuentras una célula con núcleo, pared y cloroplastos. ¿De dónde viene?', opciones: [
      no('De un animal', 'Las células animales no tienen pared ni cloroplastos.'),
      no('De una bacteria', 'Una bacteria no tiene núcleo. Esta sí.'),
      si('De la parte verde de una planta'),
    ], bien: 'Mira qué partes tiene y para qué sirven: así reconoces cualquier célula.' },
    nota: 'Los dibujos de células son esquemas: en la realidad los organelos están apretados, se mueven y no tienen colores. Los tamaños en micrómetros son valores típicos.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-2.js
// Clase con tutor de icf-cn-organelos-2 (respiración celular: glucosa y oxígeno, mitocondria, ATP, esfuerzo y fermentación).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: respirar es solo inhalar, la planta respira de noche.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-2'] = {
    saludo: 'Hoy vas a descubrir para qué comes y para qué respiras: las dos cosas terminan en el mismo lugar, dentro de cada célula. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Estás dormido, quieto en la cama. ¿Tus células gastan energía?', [
        no('No: solo se gasta al moverse', 'Dormido tu corazón late y respiras. ¿Eso no cuesta nada?'),
        si('Sí: la gastan todo el tiempo'),
        no('Solo el cerebro, porque sueña', 'El cerebro gasta, sí, pero no es el único: el corazón tampoco descansa.'),
      ], 'Mira en qué se va la energía.'),
      3: q('¿De dónde sacan tus células la glucosa?', [
        no('Del aire que respiras', 'Del aire sale otro ingrediente, un gas. La glucosa es un azúcar.'),
        si('De la comida'),
        no('La fabrican con la luz del sol', 'Eso lo hacen las plantas. Tú no haces fotosíntesis.'),
      ], 'Dos ingredientes. Míralos.'),
      5: q('La célula gasta glucosa y oxígeno para sacar energía. ¿Qué crees que sale además de la energía?', [
        no('Oxígeno nuevo', 'El oxígeno es lo que se gasta, no lo que sale. ¿Qué gas botas al exhalar?'),
        si('Dióxido de carbono y agua'),
        no('Nada: todo se vuelve energía', 'Los átomos no desaparecen: se reacomodan en otras moléculas.'),
      ], 'Mira la reacción entera.'),
      6: { antes: [{ solo: 'cero', di: 'Lo que la célula **gasta** entra; lo que **resulta** sale. Piensa qué traes con la comida y el aire, y qué botas al exhalar.' }] },
      7: q('¿La luz participa en la respiración celular?', [
        no('Sí: sin luz no hay energía', 'Tus células respiran también de noche y en un cuarto oscuro. ¿Cómo lo harían?'),
        si('No: solo entran glucosa y oxígeno'),
        no('Solo en las células de la piel', 'La piel no respira distinto por recibir luz. La reacción es la misma en todas.'),
      ], 'Escribámosla con lo que entra y lo que sale.'),
      9: q('La mayor parte de la respiración ocurre dentro de un organelo con pliegues. ¿Cuál?', [
        no('El núcleo', 'El núcleo guarda las instrucciones. Busca uno con pliegues por dentro.'),
        si('La mitocondria'),
        no('El ribosoma', 'El ribosoma arma proteínas y es un puntito, sin pliegues.'),
      ], 'Y allí la energía se guarda en algo pequeño.'),
      11: {
        antes: [{ elige: 'El ATP entrega energía cuando suelta un fosfato. ¿Qué pasa después con él?', opciones: [
          no('Se destruye y hay que comer ATP nuevo', 'El ATP no viene en la comida. Piensa en una pila que se puede usar muchas veces.'),
          si('Se vuelve a cargar con la energía de la respiración'),
          no('Se queda gastado para siempre', 'Si fuera así, la célula se quedaría sin energía en segundos. ¿Qué lo recarga?'),
        ], bien: 'Mira la moneda de energía.' }],
        despues: [{ vamos: 11, otra: 'Es como un vaso que llenas en el botellón, te lo tomas y lo vuelves a llenar. El vaso no se bota: se recarga.' }],
      },
      12: { pistas: ['Antes de trabajar, la molécula tiene tres fosfatos.', 'Después de entregar energía, le queda uno menos hasta que la recargan.'] },
      13: q('¿Por dónde pasa el oxígeno desde la nariz hasta la mitocondria?', [
        no('Nariz y directo a la célula', 'Tus células del pie están lejos de la nariz. ¿Quién les lleva el oxígeno?'),
        si('Pulmones, sangre, membrana de la célula y mitocondria'),
        no('Pulmones y estómago', 'El estómago recibe la comida, no el aire. Busca el camino por la sangre.'),
      ], 'Mira el viaje.'),
      14: { antes: [{ solo: 'cero', di: 'El CO₂ hace el mismo camino del oxígeno, pero al revés: empieza donde el oxígeno termina.' }] },
      15: q('¿Qué célula crees que tiene más mitocondrias: una del músculo de la pierna o una de la piel?', [
        no('La de la piel: siempre está expuesta', 'Estar expuesta no gasta mucha energía. ¿Cuál se contrae una y otra vez?'),
        si('La del músculo'),
        no('Igual: todas las células son iguales', 'Las células se especializan según su trabajo. ¿Cuál trabaja más?'),
      ], 'Quien trabaja más, necesita más.'),
      16: { pistas: ['¿Una célula muerta gasta energía?'] },
      17: q('Subes corriendo unas escaleras. ¿Por qué respiras más rápido?', [
        no('Para botar el cansancio', 'El cansancio no es un gas. ¿Qué necesitan más tus músculos al correr?'),
        si('Porque tus músculos gastan más oxígeno para sacar energía'),
        no('Porque los pulmones se calientan', 'El calor viene después, de la misma reacción. La causa es lo que piden los músculos.'),
      ], 'Más esfuerzo, más respiración.'),
      18: { pistas: ['Piensa en la reacción: si hay más trabajo, hay más reacción.', 'Más reacción gasta más de lo que entra y suelta más de lo que sale.'] },
      19: q('Quieto se gastan 2 porciones de oxígeno por minuto, barriendo 4 y bailando 8. Alguien gastó 40 en 10 minutos. ¿Qué hacía?', [
        no('Bailaba: 40 es mucho', 'Es mucho, pero en 10 minutos. Mira cuánto es en uno solo.'),
        si('Barría'),
        no('Estaba quieto', 'Quieto en 10 minutos serían solo 20. Reparte los 40 entre los minutos.'),
      ], 'Primero se reparte entre los minutos.'),
      21: q('Por cada glucosa entran 6 de oxígeno. Con 5 glucosas, ¿cuántas moléculas de CO₂ salen?', [
        no('6', 'Así es con una sola glucosa. Aquí hay cinco.'),
        no('11', 'Sumaste 5 y 6. La receta se repite completa por cada glucosa.'),
        si('30'),
      ], 'La regla del seis. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Cada glucosa trae su propia receta de seis. Multiplica el seis por cuántas glucosas hay.' }] },
      23: {
        antes: [{ elige: 'Haces pan con levadura en una masa sin aire. ¿Por qué crees que se infla?', opciones: [
          no('Porque la levadura produce oxígeno', 'Sin aire no hay oxígeno que soltar. ¿Qué gas sale cuando se gasta azúcar?'),
          si('Porque la levadura gasta el azúcar y suelta CO₂'),
          no('Porque el calor del horno estira la harina', 'La masa crece antes del horno, mientras reposa. Algo vivo está trabajando.'),
        ], bien: 'Mira qué pasa cuando falta oxígeno.' }],
        despues: [{ vamos: 23, otra: 'Fermentar es como cocinar con una estufa de leña pequeña cuando no hay gas: sirve, pero rinde mucho menos.' }],
      },
      24: { pistas: ['¿En cuál hay oxígeno disponible?'] },
      25: q('Alguien dice que las plantas solo respiran de noche. ¿Qué opinas?', [
        no('Tiene razón: de día hacen fotosíntesis', 'Hacen fotosíntesis de día, sí. ¿Pero sus células dejan de gastar energía mientras tanto?'),
        si('Se equivoca: respiran todo el día y toda la noche'),
        no('Tiene razón: las plantas no gastan energía de día', 'Una planta crece y mueve agua a toda hora. Eso cuesta energía.'),
      ], 'Es uno de los errores más comunes.'),
      27: q('Un ratón está en un frasco cerrado y el oxígeno del frasco disminuye. ¿Qué lo explica?', [
        no('El ratón fabrica oxígeno', 'Si lo fabricara, el oxígeno subiría. El dato dice lo contrario.'),
        si('Sus células gastan oxígeno al respirar'),
        no('El vidrio absorbe el oxígeno', 'El vidrio no reacciona con el aire. Lo que cambia algo es el ser vivo.'),
      ], 'Así lo pregunta el examen.'),
      28: { antes: [{ solo: 'cero', di: 'La levadura es un hongo: no hace fotosíntesis. Piensa qué gas suelta un ser vivo que gasta azúcar.' }] },
    },
    final: { elige: 'Para cerrar: una planta en un frasco cerrado y a oscuras. ¿Qué pasa con el aire del frasco?', opciones: [
      no('Sube el oxígeno: las plantas siempre lo producen', 'Producir oxígeno pide luz. A oscuras, ¿qué hacen sus células?'),
      no('Nada: a oscuras la planta descansa', 'Sus células siguen vivas y gastando energía, con o sin luz.'),
      si('Baja el oxígeno y sube el CO₂'),
    ], bien: 'Glucosa y oxígeno entran, CO₂ y agua salen, y el ATP lleva la energía: eso es respirar de verdad.' },
    nota: 'La reacción de la lección resume decenas de pasos. Además, una parte de la energía de la glucosa no alcanza a guardarse en ATP y se pierde como calor.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-3.js
// Clase con tutor de icf-cn-organelos-3 (fotosíntesis: de dónde sale la materia de una planta, cloroplastos, luz, día y noche).
// Las preguntas parten de ideas previas reales: «la planta come tierra», «de noche no respira», «la luz pesa».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-3'] = {
    saludo: 'Hoy vas a descubrir de dónde saca un árbol los kilos que pesa, si nunca come. Yo te pregunto primero y luego lo miramos en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: {
        antes: [{ elige: 'Un arbolito de 2 kilos crece en una matera y años después pesa 70. ¿Qué crees que le pasó a la tierra de la matera?', opciones: [
          no('Perdió unos 68 kilos', 'Si la planta se comiera la tierra, la matera quedaría casi vacía. ¿Has visto materas que se vacíen al crecer la mata?'),
          si('Casi no perdió peso'),
          no('Ganó peso, como la planta', 'Las raíces no le agregan tierra a la matera. ¿De dónde saldría ese peso extra?'),
        ], bien: 'Entonces el peso salió de otro lado. Mira el experimento.' }],
        despues: [{ vamos: 0, otra: 'Piensa en un pastelero: la harina y el agua forman la torta; el horno pone la energía. Para la planta, el agua y un gas del aire son la harina; la luz es el horno.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Un micrómetro (µm) es una milésima de milímetro. No importa lo pequeño: para saber cuántos caben en fila, divides el largo total entre el largo de uno.' }] },
      2: { pistas: ['La luz se nota, pero ¿una linterna pesa más cuando está encendida?', 'Busca las dos cosas materiales que entran a la planta: una por la raíz y otra por la hoja.'] },
      3: q('Una planta toma cosas del suelo y del aire. ¿Por dónde crees que entra el gas que usa?', [
        no('Por la raíz, junto con el agua', 'La raíz está enterrada, lejos del aire. ¿Qué parte de la planta está bañada en aire todo el día?'),
        si('Por poros diminutos de las hojas'),
        no('Por las flores', 'Muchas plantas pasan meses sin flores y siguen creciendo. ¿Qué parte tienen siempre al aire?'),
      ], 'Cada cosa tiene su puerta. Mira.'),
      5: {
        antes: [{ elige: 'La planta fabrica azúcar con agua y CO₂ usando luz. ¿Qué gas crees que suelta al aire mientras tanto?', opciones: [
          no('Dióxido de carbono', 'Ese gas es justo uno de los ingredientes. ¿Una cocina bota la harina que necesita para la torta?'),
          si('Oxígeno'),
          no('Ningún gas', 'Si no soltara nada, ¿de dónde vendrían las burbujas que salen de una planta de acuario al sol?'),
        ], bien: 'Esa es la receta completa.' }],
        despues: [{ vamos: 5, otra: 'Es como armar fichas de lego: separas las piezas del CO₂ y del agua y las vuelves a unir de otra forma. Lo que sobra sale como oxígeno.' }],
      },
      6: { pistas: ['Tú inhalas oxígeno y exhalas dióxido de carbono. La fotosíntesis va al revés.'] },
      7: q('La luz llega a la hoja. ¿Qué crees que le aporta a la planta?', [
        no('Materia: por eso crece', 'Si la luz trajera materia, un cuarto iluminado se llenaría de algo. ¿Una lámpara encendida pierde peso?'),
        si('Energía para hacer la reacción'),
        no('Agua, porque calienta', 'El calor más bien seca. El agua tiene su propia puerta, abajo en el suelo.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Pregúntate de cada cosa: ¿viene del aire o del suelo? Lo del aire usa los estomas; lo del suelo, la raíz.' }] },
      9: q('Las hojas son verdes. ¿Qué crees que pasa con la luz verde que les llega?', [
        no('La absorben toda: por eso son verdes', 'Si se tragaran el verde, no lo veríamos. Vemos el color que llega a nuestros ojos. ¿De dónde viene?'),
        si('La reflejan más que las otras'),
        no('El color no tiene que ver con la luz', 'Un objeto se ve de un color por la luz que devuelve. ¿Qué devuelve una hoja?'),
      ], 'El pigmento verde tiene nombre. Mira dónde está.'),
      11: q('¿Crees que la raíz de una zanahoria, enterrada, hace fotosíntesis?', [
        no('Sí, todas las células de la planta la hacen', 'La receta necesita luz. ¿Cuánta luz llega bajo la tierra?'),
        no('Sí, porque es anaranjada y tiene pigmento', 'No cualquier pigmento sirve: hace falta el verde que capta la luz, y además luz.'),
        si('No, está a oscuras y no tiene cloroplastos'),
      ]),
      12: { pistas: ['El cactus casi no tiene hojas; mira qué parte suya es verde.', 'Del nabo, lo blanco crece bajo tierra. ¿Qué parte queda arriba, al sol?'] },
      13: {
        antes: [{ elige: 'Acercas una lámpara a una planta de acuario cada vez más. ¿Qué crees que pasa con las burbujas?', opciones: [
          no('Suben sin parar mientras más cerca', 'Una fábrica con más energía produce más, pero ¿si se le acaba otro ingrediente?'),
          si('Suben, pero llega un punto en que casi no aumentan'),
          no('No cambian: la luz no influye', 'Sin luz la receta no corre. ¿Puede dar igual tener más o menos?'),
        ], bien: 'Mira el experimento.' }],
        despues: [{ vamos: 13, otra: 'Es como una panadería: con más hornos hace más pan, hasta que se le acaba la harina. Ahí ya no sirve otro horno.' }],
      },
      15: q('Tres vasos iguales con planta dan 22, 11 y 4 burbujas por minuto. Solo cambió la lámpara. ¿Cuál tenía la lámpara más cerca?', [
        no('El de 4: la luz cerca calienta y frena', 'Aquí lo único distinto fue la luz. ¿Más luz hace la receta más lenta o más rápida?'),
        si('El de 22'),
        no('No se puede saber', 'Sí se puede: cambió una sola cosa. Liga cada conteo con cuánta luz recibe.'),
      ]),
      16: { pistas: ['Primero ordena 5, 12 y 19 de mayor a menor.'] },
      17: q('Es de noche y una planta está a oscuras. ¿Qué crees que hace?', [
        no('Nada: duerme sin gastar', 'Sus células siguen vivas. Tú duermes y sigues respirando, ¿no?'),
        no('Fotosíntesis más lenta', 'La fotosíntesis necesita la energía de la luz. ¿Hay algo de luz en la oscuridad total?'),
        si('Sigue respirando'),
      ], 'Y de día pasa algo más. Mira.'),
      19: q('Con mucho sol, la planta respira y hace fotosíntesis a la vez. En total, ¿qué gas sale de la hoja?', [
        no('Dióxido de carbono, porque respira', 'Respira, sí, pero la fotosíntesis gasta ese gas más rápido. ¿Cuál de los dos va más rápido con sol fuerte?'),
        si('Oxígeno'),
        no('Ninguno: se compensan exacto', 'Con mucho sol no van a la par: uno de los procesos corre mucho más. Mira cuál.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el armario no hay luz. Pregúntate: ¿qué proceso sigue y cuál se detiene?' }] },
      21: q('Una planta hace fotosíntesis y luego respira. ¿Qué crees que gasta la respiración?', [
        no('Agua y CO₂', 'Esos son los ingredientes de la fotosíntesis. La respiración gasta lo que la fotosíntesis produce.'),
        si('Glucosa y oxígeno'),
        no('Luz', 'La luz no se guarda en un frasco para usarla luego. La respiración usa algo que se fabricó con ella.'),
      ], 'Lo que sale de un proceso entra en el otro. Mira el ciclo.'),
      23: q('La planta fabrica glucosa. ¿Qué crees que hace con ella?', [
        no('Solo la gasta para tener energía', 'Una papa guarda mucho alimento y la madera es dura. ¿De qué estarían hechas?'),
        si('La gasta, la guarda y construye con ella'),
        no('La bota a la tierra', 'Fabricar azúcar le cuesta energía. ¿Para qué la botaría?'),
      ]),
      24: { pistas: ['La yuca es alimento guardado para después.', 'El tronco necesita algo duro para sus paredes.'] },
      25: q('Una compañera dice: «la planta saca su comida de la tierra». ¿Qué le responderías?', [
        no('Tiene razón: por eso se abona', 'El abono trae sales para hacer proteínas, pero ¿recuerdas cuánto bajó la tierra del sauce?'),
        si('No: fabrica su materia con agua y CO₂'),
        no('Tiene razón: la come por la raíz', 'Si así fuera, la matera se vaciaría. Recuerda el experimento del principio.'),
      ], 'Ese es el primer error de la lista. Mira los demás.'),
      26: { pistas: ['Escribe la receta antes de tocar: qué entra y qué sale.'] },
      27: q('Dos matas iguales, una al sol y otra en la sombra; la de sombra crece menos. ¿Qué miras primero para explicarlo?', [
        no('Cuál se regó más', 'Si el riego fue igual, no puede explicar la diferencia. ¿Qué fue lo distinto?'),
        si('Lo único que cambió entre las dos'),
        no('Cuál es más bonita', 'La forma no explica el crecimiento. Busca la condición del experimento que no fue igual.'),
      ]),
      28: { pistas: ['Revisa la receta: ¿el gas que quitaron es ingrediente o producto?'] },
      30: { antes: [{ solo: 'cero', di: 'Si en cada paso solo pasa el 10 %, cada paso divide entre 10. Piensa hacia atrás desde los 50 kJ.' }] },
    },
    final: { elige: 'Para cerrar: un señor cierra una mata en una caja de vidrio al sol, con agua, y crece. ¿De dónde sale casi toda su materia nueva?', opciones: [
      no('De la tierra de la maceta', 'Recuerda el sauce: la tierra casi no bajó. Piensa en qué entra por la hoja.'),
      no('De la luz del sol', 'La luz pone la energía, no los kilos. Un bombillo encendido no gana peso.'),
      si('Del agua y del CO₂ del aire de la caja'),
    ], bien: 'Agua, CO₂ y luz en el cloroplasto: azúcar y oxígeno. Así se hace casi toda la comida del planeta.' },
    nota: 'La receta resumida oculta muchos pasos químicos. Que casi toda la masa venga del CO₂ y del agua es cierto; las sales del suelo aportan una parte pequeña.',
  };
})();
;
//#archivo js/tutor-icf-cn-organelos-4.js
// Clase con tutor de icf-cn-organelos-4 (nutrientes, digestión y enzimas). Las preguntas parten de ideas previas reales:
// «la enzima se gasta», «cualquier enzima corta todo», «al enfriar se arregla», «la comida pasa entera a la sangre».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-4'] = {
    saludo: 'Hoy vas a seguir tu almuerzo desde el plato hasta tus células, y a conocer a los obreros que lo cortan. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('En un almuerzo hay arroz, fríjol, aguacate y ensalada. ¿Qué crees que trae cada alimento?', [
        no('Un solo nutriente cada uno', 'El fríjol llena y también construye músculo. ¿Puede traer una sola cosa?'),
        si('Una mezcla, con uno que destaca'),
        no('Todos traen lo mismo', 'Si fuera así, daría igual comer solo arroz todos los días. ¿Por qué se pide un plato variado?'),
      ], 'Míralo plato por plato.'),
      1: { antes: [{ solo: 'cero', di: 'Las partículas se esparcen solas de donde hay muchas a donde hay pocas, como el olor del café que llena la cocina.' }] },
      2: { pistas: ['Pregúntate: ¿cuál es harina, cuál es aceitoso y cuál sirve para construir?'] },
      3: q('El almidón del arroz es una molécula grande. ¿Cómo crees que está hecha?', [
        no('Es una sola pieza que no se puede partir', 'Si no se pudiera partir, tu cuerpo no la podría usar. ¿Qué tiene un collar que se puede desarmar?'),
        si('Es una cadena de piezas iguales, como un collar'),
        no('Es una mezcla de todo tipo de piezas', 'Cada tipo de molécula grande tiene sus propias piezas. No es una bolsa revuelta.'),
      ]),
      4: { pistas: ['Fíjate en el nombre: aminoácidos lleva «amino».'] },
      5: q('Un atleta necesita energía rápida para correr ya. ¿Qué grupo crees que le sirve más rápido?', [
        no('Las proteínas', 'Las proteínas sirven sobre todo para construir y reparar. ¿Usarías ladrillos como combustible?'),
        si('Los carbohidratos'),
        no('Las grasas', 'Las grasas guardan mucha energía, pero de reserva. Piensa en una alcancía frente a la billetera.'),
      ], 'Cada grupo tiene su oficio. Mira.'),
      7: q('Cortas del todo una grasa. ¿Qué piezas crees que salen?', [
        no('Aminoácidos', 'Los aminoácidos son piezas de otra clase de molécula. ¿Una grasa construye músculo?'),
        no('Glucosas', 'Las glucosas forman el almidón. Cada molécula grande tiene sus piezas propias.'),
        si('Glicerol y ácidos grasos'),
      ]),
      9: q('Una porción de yuca da 5 de carbohidratos. ¿Cuántos crees que dan dos porciones?', [
        no('5, porque es la misma yuca', 'Dos platos llenan más que uno. ¿Se suma o se queda igual?'),
        si('10'),
        no('7, porque se suma 2', 'Lo que se repite es la porción entera, no el número de porciones. ¿Cuánto trae cada una?'),
      ]),
      10: {
        antes: [{ solo: 'cero', di: 'Haz una columna por nutriente. Multiplica lo que trae una porción por cuántas porciones hay, y luego suma.' }],
        pistas: ['Proteína: el atún trae 6 por porción y el maní 2.', 'La grasa solo viene del maní: 4 por porción.'],
      },
      11: {
        antes: [{ elige: '¿Crees que un pedazo de pollo pasa entero del intestino a la sangre?', opciones: [
          no('Sí, la sangre lo lleva a los músculos', 'Los vasos sanguíneos son finísimos. ¿Cabe un trozo de pollo por un tubo más delgado que un pelo?'),
          si('No, primero se corta en piezas pequeñas'),
          no('Sí, si se mastica muy bien', 'Masticar parte en trocitos, pero las moléculas siguen enteras. Hace falta un corte más fino.'),
        ], bien: 'Eso es digerir. Mira el recorrido.' }],
        despues: [{ vamos: 11, otra: 'Es como mudarse: el sofá no pasa por la puerta, así que lo desarmas en piezas, las pasas y lo vuelves a armar adentro.' }],
      },
      12: { pistas: ['Uno empieza mientras masticas; el otro, donde hay ácido.'] },
      13: q('Comes carne. ¿Qué crees que pasa con su proteína al llegar a tu músculo?', [
        no('Se pega tal cual al músculo', 'Nunca llega entera: se cortó en el camino. ¿Qué viaja realmente por la sangre?'),
        si('Llega en aminoácidos y la célula arma proteínas tuyas'),
        no('Se convierte en grasa siempre', 'Las piezas de una proteína son aminoácidos. ¿Para qué las querría la célula?'),
      ]),
      14: q('Una cadena tiene 8 piezas. ¿Cuántos cortes crees que necesitas para dejarlas todas sueltas?', [
        no('8', 'Corta una cadena de 2 piezas: ¿cuántos cortes usaste?'),
        si('7'),
        no('4', 'Con 4 cortes quedan trozos de varias piezas. ¿Todas quedan solas?'),
      ]),
      15: { pistas: ['Prueba con una cadena corta: 3 trozos, ¿cuántos cortes?'] },
      16: {
        antes: [{ elige: 'Una enzima corta una molécula de almidón. ¿Qué crees que le pasa a la enzima después?', opciones: [
          no('Se gasta y desaparece', 'Si se gastara, necesitarías tanta enzima como comida. Piensa en unas tijeras después de cortar papel.'),
          si('Queda igual, lista para otra'),
          no('Se convierte en almidón', 'La enzima no es ingrediente: solo ayuda a cortar. ¿Las tijeras se vuelven papel?'),
        ], bien: 'Mira cómo trabaja.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un abrelatas: solo sirve para latas de su forma, las abre rapidísimo y queda listo para la siguiente.' }],
      },
      17: { pistas: ['Piensa en una llave: ¿abre cualquier puerta?'] },
      18: q('Una enzima se llama «lactasa». ¿Qué crees que corta?', [
        no('Cualquier azúcar', 'Cada enzima encaja con su molécula. Fíjate en el comienzo del nombre.'),
        si('La lactosa de la leche'),
        no('Las proteínas de la leche', 'Las proteínas tienen sus propias enzimas. Compara «lact-asa» con el nombre de un azúcar.'),
      ]),
      20: q('Calientas poco a poco una enzima de tu cuerpo. ¿Qué crees que pasa con su trabajo?', [
        no('Sube sin parar con el calor', 'Fríe un huevo: la clara cambia para siempre. ¿Una proteína aguanta cualquier calor?'),
        si('Sube hasta cerca de 37 °C y luego cae'),
        no('No cambia', 'Las moléculas se mueven distinto con la temperatura. ¿Puede dar igual?'),
      ]),
      21: { pistas: ['Hay una temperatura ideal en el medio; mira qué pasa en los dos extremos.'] },
      22: {
        antes: [{ elige: 'Una enzima se hierve y luego se enfría a 37 °C. ¿Crees que vuelve a trabajar?', opciones: [
          no('Sí, como la que sale de la nevera', 'El frío solo la frena. ¿El hervor le hace lo mismo a su forma?'),
          si('Casi nunca: perdió su forma'),
          no('Sí, y trabaja más rápido', 'Recuerda la clara del huevo cocida. ¿Vuelve a ser líquida al enfriarse?'),
        ], bien: 'Frenar no es dañar. Mira.' }],
        despues: [{ vamos: 22, otra: 'Una llave congelada abre igual cuando se calienta. Una llave derretida y vuelta a enfriar ya no tiene sus dientes: no abre.' }],
      },
      24: q('La amilasa de la saliva llega al estómago, que es muy ácido. ¿Qué crees que le pasa?', [
        no('Trabaja mejor con el ácido', 'Cada enzima tiene su medio preferido. ¿La saliva es ácida como el limón?'),
        si('Se frena'),
        no('Nada: la acidez no importa', 'La forma de una enzima es delicada. Si el calor la cambia, ¿la acidez no podría?'),
      ]),
      25: { pistas: ['La saliva es casi neutra. ¿El estómago también?'] },
      26: q('Dos tubos con almidón y saliva a 37 °C; una saliva fue hervida. Después de unos minutos, ¿cuál crees que sigue oscuro con yodo?', [
        no('El de saliva fresca', 'La saliva fresca tiene la enzima viva. ¿Qué le hace al almidón?'),
        si('El de saliva hervida'),
        no('Los dos se aclaran igual', 'Recuerda lo que le hace el hervor a una enzima. ¿Las dos están en las mismas condiciones?'),
      ], 'Ahora mira por qué esa es la causa.'),
      27: { antes: [{ solo: 'cero', di: 'Oscuro con yodo quiere decir que todavía hay almidón. Claro, que ya se cortó.' }] },
      28: q('Un compañero dice: «cada enzima corta una sola vez y se acaba». ¿Qué le dirías?', [
        no('Tiene razón: por eso comemos enzimas', 'Si se gastara al primer corte, ¿cuántas necesitarías para un plato de arroz?'),
        si('No: sale igual y vuelve a cortar'),
        no('Tiene razón, salvo en el estómago', 'El lugar no cambia cómo trabaja una enzima. Recuerda las tijeras.'),
      ], 'Es uno de los errores más comunes. Mira los demás.'),
      29: { pistas: ['Revisa con cuidado de qué piezas está hecha una proteína y qué le hace el hervor a una enzima.'] },
      30: q('Una enzima corta mucho a pH 2 y casi nada a pH 8. ¿Qué crees que se puede concluir?', [
        no('Que trabaja mejor en medio básico', 'pH 8 es básico, y ahí casi no cortó. Mira dónde cortó más.'),
        si('Que prefiere un medio ácido'),
        no('Que trabaja igual en cualquier medio', 'Los dos datos son muy distintos. ¿Cuadra eso con «igual»?'),
      ]),
      31: { pistas: ['Concluye solo con lo medido: no supongas qué pasaría a otras temperaturas.'] },
      33: { antes: [{ solo: 'cero', di: 'Cada paso de pH por debajo de 7 hace el medio 10 veces más ácido. Cuenta cuántos ceros tiene 100 000.' }] },
    },
    final: { elige: 'Para cerrar: a alguien le cuesta digerir la leche porque le falta una enzima. ¿Qué tendría sentido?', opciones: [
      no('Tomar cualquier enzima digestiva', 'Cada enzima encaja con su molécula. ¿Una pepsina cortaría el azúcar de la leche?'),
      no('Hervir la leche con sus enzimas', 'El hervor daña las enzimas, no las crea. Piensa en lo que falta.'),
      si('Tomar leche con lactasa o leche ya sin lactosa'),
    ], bien: 'Cortar para absorber, una enzima para cada molécula, y cuidado con el calor y la acidez.' },
    nota: 'Las porciones del plato son números de juego, no tablas de nutrición. Algunas enzimas sí se recuperan tras calentarse; en el cuerpo, casi ninguna.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-1.js
// Clase con tutor de icf-cn-particulas-1 (átomos, símbolos, moléculas, fórmulas y cómo contar átomos).
// Antes de cada explicación va una predicción; los errores son los típicos al leer fórmulas (numerito, número grande, Co y CO).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-1'] = {
    saludo: 'Hoy vas a mirar la materia por dentro: átomos que se juntan en moléculas y fórmulas que dicen cuántos hay. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Cortas un cuadro de papel de aluminio por la mitad, y otra vez, y otra. ¿Qué son los pedacitos?', [
        no('Ya no son aluminio: se volvieron polvo', 'El polvo de aluminio sigue brillando y sigue siendo metal. ¿Qué cambió, el material o el tamaño?'),
        si('Siguen siendo aluminio, solo más pequeños'),
        no('Se vuelven otra sustancia, como papel', 'Las tijeras no cambian el material, solo lo parten. Fíjate en qué se conserva.'),
      ], 'Mira hasta dónde se puede seguir cortando.'),
      3: q('¿El aire que respiras está hecho de átomos?', [
        no('No: el aire no es nada', 'El aire infla un balón y mueve las hojas. Algo tiene que haber ahí.'),
        si('Sí, como el agua y tu piel'),
        no('Solo cuando está frío', 'La temperatura no decide de qué está hecho algo. Piensa en el aire caliente de un secador.'),
      ], 'Todo está hecho de átomos. Mira sus símbolos.'),
      5: q('En la escritura «Cl», ¿cuántas clases de átomo hay?', [
        no('Dos: C y l', 'La letra pequeña nunca va sola. ¿A quién acompaña?'),
        si('Una sola: cloro'),
        no('Ninguna: es una abreviatura cualquiera', 'Es un símbolo químico de verdad. Lo encuentras en la sal de cocina.'),
      ], 'Hay una regla para leer los símbolos.'),
      6: { antes: [{ solo: 'cero', di: 'Cuenta solo las **mayúsculas**: cada una abre un símbolo. La minúscula que sigue es parte del mismo símbolo.' }] },
      7: q('Dos átomos de hidrógeno se unen. ¿Qué forman?', [
        no('Dos moléculas', 'Van unidos, así que se mueven como una sola pieza. ¿Cuántas piezas hay?'),
        si('Una molécula'),
        no('Un átomo más grande', 'Los dos siguen siendo átomos de hidrógeno, solo que ahora unidos.'),
      ], 'Mira cómo se juntan.'),
      9: q('La fórmula CO₂ trae un 2 pequeño después de la O. ¿De quién es ese 2?', [
        no('Del carbono y del oxígeno', 'El numerito no se reparte. Mira a qué letra está pegado.'),
        si('Solo del oxígeno'),
        no('Del carbono', 'El 2 va justo después de la O. ¿A cuál de las dos le toca?'),
      ], 'El numerito cuenta los átomos del símbolo de antes.'),
      11: q('En SO₂, la S no lleva numerito. ¿Cuántos átomos de azufre hay?', [
        no('Cero', 'Si no hubiera azufre, ¿por qué escribirían la S?'),
        si('Uno'),
        no('Dos, como el oxígeno', 'El 2 está pegado a la O, no a la S. Cada letra tiene su propio número.'),
      ], 'Vamos a armar la molécula.'),
      12: { antes: [{ solo: 'cero', di: 'Lee la fórmula letra por letra: cada símbolo con el número que tiene justo después. Si no hay número, cuenta uno.' }] },
      13: {
        antes: [{ elige: 'El alcohol antiséptico es C₂H₆O. ¿Cuántos átomos tiene una molécula?', opciones: [
          no('8 átomos', 'Sumaste el 2 y el 6. ¿Y la O del final, que no tiene numerito?'),
          si('9 átomos'),
          no('3 átomos', 'Contaste los símbolos, no los átomos. Los numeritos dicen cuántos hay de cada uno.'),
        ], bien: 'Míralo sumando símbolo por símbolo.' }],
        despues: [{ vamos: 13, otra: 'Es como la lista del mercado: «2 panes, 6 huevos, leche». Si no dice cuánta leche, llevas una. Y el total es la suma de todo.' }],
      },
      14: { pistas: ['Anota cuántos átomos hay de cada símbolo; donde no hay número, escribe 1.', 'Luego suma todo lo que anotaste.'] },
      15: q('¿Qué dice el 2 grande en «2 H₂O»?', [
        no('Que hay dos hidrógenos', 'Los dos hidrógenos los cuenta el numerito pequeño. El de adelante dice otra cosa.'),
        si('Que hay dos moléculas de agua'),
        no('Que hay dos oxígenos en una molécula', 'Una molécula de agua tiene un solo oxígeno. El número grande va con toda la fórmula.'),
      ], 'El número grande cuenta moléculas.'),
      17: {
        antes: [{ elige: '¿Cuántos átomos de oxígeno hay en 4 SO₂?', opciones: [
          no('6 oxígenos', 'Sumaste 4 y 2. Pero son cuatro moléculas y cada una trae dos.'),
          no('2 oxígenos', 'Así es en una sola molécula. ¿Cuántas moléculas hay?'),
          si('8 oxígenos'),
        ], bien: 'Mira por qué se multiplica.' }],
        despues: [{ vamos: 17, otra: 'Piensa en 4 cajas de huevos con 2 huevos cada una: no cuentas huevo por huevo, haces 4 por 2.' }],
      },
      18: { pistas: ['Una molécula de NO₂ trae 1 nitrógeno y 2 oxígenos.', 'Repite eso cinco veces: multiplica cada uno por 5.'] },
      19: q('El oxígeno del aire va en parejas, O₂. ¿Qué es cada pareja?', [
        no('Un átomo', 'Un átomo es una sola bolita. Aquí van dos unidas.'),
        si('Una molécula'),
        no('Una mezcla de dos sustancias', 'Los dos átomos son de oxígeno y están unidos. No hay dos sustancias.'),
      ], 'Átomo o molécula: cuenta cuántas bolitas van unidas.'),
      21: q('Alguien dice: «Cl₂ son dos moléculas de cloro». ¿Es cierto?', [
        no('Sí, por el 2', 'El 2 pequeño cuenta átomos dentro de una pieza. ¿Hay número grande adelante?'),
        si('No: es una molécula con dos átomos'),
        no('No: son dos átomos sueltos', 'El 2 va dentro de la fórmula: esos átomos están unidos, no sueltos.'),
      ], 'Hay cuatro preguntas para juzgar una frase. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Separa tres cosas: el número grande cuenta moléculas, el pequeño cuenta átomos de un símbolo, y dos letras como Co son un solo símbolo.' }] },
      23: q('Tienes 4 átomos de H y 1 de O sueltos. Cada agua gasta 2 H y 1 O. ¿Cuántas moléculas de agua armas?', [
        no('2 moléculas: el hidrógeno alcanza para dos', 'El hidrógeno alcanza, sí. ¿Y el oxígeno, alcanza para la segunda?'),
        si('1 molécula'),
        no('5 moléculas, una por átomo', 'Cada molécula necesita tres átomos juntos, no uno.'),
      ], 'Manda el que se acaba primero.'),
      25: q('El propano es C₃H₈. ¿Cuántos átomos hay en 4 moléculas?', [
        no('11 átomos', 'Eso tiene una sola molécula. ¿Cuántas hay?'),
        no('15 átomos', 'Sumaste 4 a los 11. Cada molécula trae sus 11 átomos completos.'),
        si('44 átomos'),
      ], 'Se hace en dos pasos.'),
      26: { pistas: ['Primero cuenta los átomos de una molécula de C₂H₆.', 'Después repite ese número tres veces.'] },
      27: q('¿Qué diferencia hay entre Co y CO?', [
        no('Ninguna: se escriben casi igual', 'Mira las mayúsculas. ¿Cuántos símbolos abre cada una?'),
        si('Co es un átomo de cobalto; CO une carbono y oxígeno'),
        no('CO es solo la forma en mayúsculas de Co', 'En química las mayúsculas cambian el sentido. Cada una abre un símbolo nuevo.'),
      ], 'Ese es uno de cuatro errores frecuentes.'),
      28: { pistas: ['Para cada cuenta, multiplica el número grande por el pequeño del símbolo que te piden.'] },
      29: q('¿Cuántos átomos hay en total en 2 SO₃?', [
        no('4 átomos', 'Así es en una sola molécula. El 2 de adelante pide otra igual.'),
        no('5 átomos', 'Sumaste el 2 y el 3. Los números no se suman entre sí: cuentan cosas distintas.'),
        si('8 átomos'),
        no('6 átomos', 'Contaste solo los oxígenos. ¿Y el azufre de cada molécula?'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en 3 NH₃, ¿cuántos átomos de hidrógeno hay?', opciones: [
      no('3', 'Así es en una sola molécula. El 3 grande pide tres moléculas.'),
      no('6', 'Sumaste 3 y 3. Cada molécula trae sus tres hidrógenos completos.'),
      si('9'),
    ], bien: 'Numerito para los átomos, número grande para las moléculas, y se multiplican: ya lees cualquier fórmula.' },
    nota: 'Dibujamos los átomos como bolitas de colores para pensar con ellos. De verdad no tienen color ni bordes duros, y son muchísimo más pequeños.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-2.js
// Clase con tutor de icf-cn-particulas-2 (sustancia pura y mezcla; elemento, compuesto y cómo separar mezclas).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales (lo transparente es puro, O₃ es compuesto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-2'] = {
    saludo: 'Hoy vas a clasificar cualquier cosa en tres cajas: elemento, compuesto o mezcla. Y a separar mezclas sin romper nada. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Con una lupa mágica miras un clavo de hierro y un frasco de gas cloro. ¿Sus partículas serán iguales?', [
        no('Sí: todo está hecho de las mismas partículas', 'El hierro es duro y gris; el cloro es un gas que huele fuerte. ¿Podrían tener las mismas partículas?'),
        si('No: cada sustancia tiene su propia clase de partícula'),
        no('No se puede saber: son muy pequeñas', 'Son pequeñas, pero las fórmulas Fe y Cl₂ ya nos dicen cómo son.'),
      ], 'Mira lo que muestra la lupa.'),
      3: q('Un frasco tiene dos clases de partícula revueltas. ¿Qué es?', [
        no('Una sustancia pura', 'Pura quiere decir que todas sus partículas son iguales. ¿Lo son?'),
        si('Una mezcla'),
        no('Un elemento', 'Antes de pensar en elementos, cuenta cuántas sustancias hay en el frasco.'),
      ], 'Primera pregunta ante cualquier muestra.'),
      5: q('El nitrógeno del aire va en moléculas N₂, de dos átomos. ¿Es un elemento?', [
        no('No: tiene dos átomos', 'Se cuentan clases de átomo, no átomos. ¿Cuántas clases hay en N₂?'),
        si('Sí: tiene una sola clase de átomo'),
        no('No: es un compuesto de nitrógeno con nitrógeno', 'Un compuesto une átomos de clases distintas. Aquí los dos son iguales.'),
      ], 'Suelto o en moléculas, mira las clases.'),
      7: {
        antes: [{ elige: 'Un frasco tiene solo amoniaco, NH₃: todas sus moléculas son iguales. ¿Es un elemento?', opciones: [
          no('Sí: todas sus partículas son iguales', 'Esa es la primera revisión, y la pasa. Falta la segunda: ¿qué hay dentro de cada partícula?'),
          si('No: cada molécula une dos clases de átomo'),
          no('No: es una mezcla de nitrógeno e hidrógeno', 'Los átomos están unidos en cada molécula, no revueltos sueltos.'),
        ], bien: 'Dos revisiones. Míralas.' }],
        despues: [{ vamos: 7, otra: 'Es como revisar un curso: primero ves si todos llevan el mismo uniforme, y luego si cada uniforme es de una sola tela.' }],
      },
      8: { pistas: ['Revisa cada molécula: ¿cuántas letras mayúsculas tiene su fórmula?', 'Solo sirve la que tiene una única mayúscula.'] },
      9: q('¿Cl₂ es un elemento?', [
        no('No, porque tiene un 2', 'El numerito cuenta átomos, no clases. ¿Cuántos símbolos distintos ves?'),
        si('Sí: tiene un solo símbolo'),
        no('No se sabe sin ver las bolitas', 'La fórmula basta: cada mayúscula es una clase de átomo.'),
      ], 'La fórmula basta.'),
      11: q('El agua une hidrógeno y oxígeno. ¿Podrías separarlos colándola?', [
        no('Sí, con un colador muy fino', 'El H y el O están unidos dentro de cada molécula. Un colador no rompe uniones.'),
        si('No: habría que romper las moléculas'),
        no('Sí, dejándola quieta un rato', 'Si fuera así, el agua se separaría sola en el vaso. ¿Lo has visto?'),
      ], 'Eso es un compuesto. Mira.'),
      12: { antes: [{ solo: 'cero', di: 'Cuenta las mayúsculas de la fórmula: una sola es elemento; dos o más unidas en la misma partícula es compuesto.' }] },
      13: {
        antes: [{ elige: 'Revuelves limaduras de hierro con azufre en polvo y pasas un imán. ¿Qué pasa?', opciones: [
          no('El imán no saca nada: ya se unieron', 'Solo las revolviste, no las calentaste. ¿Cada polvo sigue siendo el mismo?'),
          si('El imán levanta el hierro y deja el azufre'),
          no('El imán levanta los dos polvos', 'El azufre no es atraído por los imanes. ¿Cuál de los dos es de hierro?'),
        ], bien: 'Y si se calientan, la historia cambia.' }],
        despues: [{ vamos: 13, otra: 'Revueltos son como arroz con lentejas: cada grano sigue igual y se puede sacar. Unidos son como un pan horneado: ya no sacas la harina.' }],
      },
      14: { pistas: ['Pregunta primero si hay una o varias clases de átomo.', 'Si hay varias, mira si van unidas en la misma partícula o solo una al lado de otra.'] },
      15: q('El aire tiene nitrógeno y oxígeno juntos. ¿Siempre están en la misma proporción exacta?', [
        no('Sí, como en un compuesto', 'En el aire de una montaña o de una cocina cambia un poco. ¿Un compuesto cambiaría así?'),
        si('No: en una mezcla la proporción puede cambiar'),
        no('Sí, porque están unidos', 'En el aire las moléculas andan sueltas, revueltas, no unidas entre sí.'),
      ], 'Así se reconoce una mezcla.'),
      16: { antes: [{ solo: 'cero', di: 'Piensa en la cocina: lo que tiene pedazos de distinto tamaño se cuela; lo que está disuelto aparece cuando el agua se va.' }] },
      17: q('El vinagre lleva agua y ácido acético. ¿En qué caja va?', [
        no('Compuesto, porque es líquido parejo', 'Que se vea parejo no dice cuántas sustancias tiene. ¿Cuántas lleva?'),
        si('Mezcla'),
        no('Elemento', 'Un elemento tendría una sola clase de átomo. El vinagre trae dos sustancias.'),
      ], 'Tres cajas y dos preguntas.'),
      18: { pistas: ['Di primero cuántas sustancias lleva cada muestra.'] },
      19: q('Una caja tiene cuatro átomos de helio y dos de neón. ¿Cuántas clases de partícula hay?', [
        no('6 clases', 'Contaste cada partícula. Cuatro helios iguales, ¿son cuatro clases?'),
        si('2 clases'),
        no('1 clase, porque todo es gas', 'Ser gas no hace iguales a las partículas. El helio y el neón son átomos distintos.'),
      ], 'Se pueden contar dos cosas distintas en una caja.'),
      20: { pistas: ['Clases de partícula: cuenta fórmulas distintas, no cuántas hay.', 'Clases de átomo: cuenta letras mayúsculas distintas en toda la caja.'] },
      21: q('Tienes agua con panela disuelta y quieres recuperar la panela. ¿Qué haces?', [
        no('La cuelo', 'La panela disuelta pasa por el colador junto con el agua. ¿Hay pedazos que retener?'),
        si('Caliento hasta que el agua se evapore'),
        no('Le paso un imán', 'El imán atrae el hierro. ¿La panela es de hierro?'),
      ], 'Cada método aprovecha una diferencia.'),
      23: q('Un vaso de agua pura y uno de agua salada se ven igual. ¿Son lo mismo?', [
        no('Sí: si se ven igual, son la misma sustancia', 'Pruébalos: uno sabe a sal. ¿Qué tiene de más?'),
        si('No: el salado es una mezcla'),
        no('Sí: la sal desaparece en el agua', 'La sal no desaparece: se reparte en pedacitos que no ves. Sigue ahí.'),
      ], 'Lo parejo no siempre es puro.'),
      25: q('Pasas un refresco de color por papel de filtro. ¿El color se queda en el papel?', [
        no('Sí, el filtro atrapa todo lo que no es agua', 'El filtro atrapa pedazos. Lo disuelto está en partes tan pequeñas como las del agua.'),
        si('No: lo disuelto pasa junto con el agua'),
        no('Sí, pero solo si el papel es grueso', 'El grosor del papel no detiene partículas disueltas. ¿Qué haría falta para recuperarlas?'),
      ], 'Mira qué atraviesa el filtro.'),
      26: { antes: [{ solo: 'cero', di: 'El papel de filtro solo detiene **pedazos** que no se disolvieron. Lo disuelto lo atraviesa junto con el agua.' }] },
      27: q('El ozono es O₃: tres átomos de oxígeno unidos. ¿Qué es?', [
        no('Un compuesto, porque tiene tres átomos', 'Se cuentan clases, no átomos. ¿Cuántas letras distintas tiene O₃?'),
        si('Un elemento'),
        no('Una mezcla de tres oxígenos', 'Los tres van unidos en una sola molécula. No están revueltos.'),
      ], 'Ese es un error clásico. Hay otros dos.'),
      29: q('Una muestra tiene moléculas todas iguales, y cada una une átomos de dos clases. ¿Qué es?', [
        no('Una mezcla', 'Una mezcla tiene partículas distintas. Aquí todas son iguales.'),
        no('Un elemento', 'Un elemento tiene una sola clase de átomo. Aquí cada molécula une dos.'),
        si('Un compuesto'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: en un frasco hay moléculas de H₂ y de O₂ revueltas, sin unirse. ¿Qué es?', opciones: [
      no('Agua, un compuesto', 'Para ser agua, H y O tendrían que estar unidos en la misma molécula. ¿Lo están?'),
      no('Un elemento', 'Hay dos clases de átomo en el frasco. Un elemento tendría una sola.'),
      si('Una mezcla de dos elementos'),
    ], bien: 'Cuántas sustancias y cuántas clases de átomo: con esas dos preguntas clasificas todo.' },
    nota: 'Muchas cosas de la vida diaria son mezclas aunque parezcan puras; el agua del grifo, por ejemplo, lleva sales disueltas.',
  };
})();
;
//#archivo js/tutor-icf-cn-particulas-3.js
// Clase con tutor de icf-cn-particulas-3 (temperatura como agitación de partículas, calor que viaja y equilibrio térmico).
// Antes de cada explicación va una predicción cotidiana; los errores son ideas previas reales: el frío que entra, lo grande que calienta.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-particulas-3'] = {
    saludo: 'Hoy vas a ver por dentro qué es estar caliente y por qué el café se enfría. Un adelanto: el frío no entra a ningún lado. Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pelota rueda rápido y otra despacio. ¿Cuál tiene más energía de movimiento?', [
        no('Las dos igual, si son iguales', 'Son iguales por fuera, pero una va mucho más rápido. ¿Cuál te dolería más si te golpea?'),
        si('La que rueda más rápido'),
        no('La lenta, porque guarda su energía', 'La energía de movimiento crece con la rapidez, no se guarda al ir despacio.'),
      ], 'Grados y energía: mira.'),
      3: q('Un vaso de agua está quieto sobre la mesa. ¿Sus partículas están quietas?', [
        no('Sí: si el vaso no se mueve, ellas tampoco', 'Echa una gota de tinta en agua quieta: se reparte sola. ¿Quién la mueve?'),
        si('No: siempre se están moviendo'),
        no('Solo se mueven si alguien lo revuelve', 'Revolver ayuda, pero sin tocarlo el azúcar también termina repartida. Algo se mueve por dentro.'),
      ], 'Mira lo que pasa al calentar y enfriar.'),
      5: q('Un vaso está a 10 °C y otro a 80 °C. Quieres uno con agitación intermedia. ¿Qué temperatura sirve?', [
        no('5 °C', 'Más frío que el de 10 °C, se agitaría menos que los dos. ¿Eso es intermedio?'),
        si('Cualquiera entre 10 y 80 °C'),
        no('90 °C', 'Más caliente que el de 80 °C, se agitaría más que los dos.'),
      ], 'Intermedio es quedar entre los dos.'),
      7: q('Un termómetro en una olla grande y otro en una taza marcan lo mismo. ¿Qué te dice eso?', [
        no('Que tienen la misma cantidad de partículas', 'El termómetro no cuenta partículas. ¿Qué mide entonces?'),
        si('Que sus partículas se agitan igual en promedio'),
        no('Que tienen la misma energía guardada', 'La olla tiene muchísimas más partículas moviéndose. Eso no lo dice la temperatura.'),
      ], 'Mira qué marca de verdad el termómetro.'),
      8: { antes: [{ solo: 'cero', di: 'Ordena los números: la temperatura más alta es la de partículas más agitadas, y la más baja la de partículas más lentas.' }] },
      9: q('Hay un litro de leche a 8 °C y una taza de chocolate a 68 °C. ¿En cuál se agitan más las partículas?', [
        no('En la leche, porque hay más', 'La cantidad no cambia la agitación promedio. ¿Qué número manda aquí?'),
        si('En el chocolate'),
        no('Igual, porque los dos son bebidas', 'Ser bebida no importa. Fíjate en las temperaturas.'),
      ], 'Basta ordenar las temperaturas.'),
      11: q('Partículas rápidas de un lado y lentas del otro se tocan. ¿Qué pasa al chocar?', [
        no('Las lentas frenan a las rápidas y nadie gana nada', 'En cada choque algo pasa de unas a otras. ¿Las lentas siguen igual de lentas?'),
        si('Las rápidas les pasan energía a las lentas'),
        no('Las lentas les pasan frío a las rápidas', 'El frío no es algo que se entregue. ¿Qué tienen de sobra las rápidas?'),
      ], 'Esa energía que pasa tiene nombre.'),
      12: { pistas: ['Compara 70 y 15. El calor sale de la mayor.'] },
      13: {
        antes: [{ elige: 'Pones una bolsa de hielo a 0 °C sobre tu rodilla a 32 °C. ¿Hacia dónde pasa el calor?', opciones: [
          no('Del hielo a la rodilla: el hielo da frío', 'El frío no viaja. ¿Cuál de los dos tiene más temperatura?'),
          si('De la rodilla al hielo'),
          no('No pasa nada, solo se siente frío', 'Sí pasa algo: el hielo se derrite. ¿De dónde saca la energía?'),
        ], bien: 'Mira por qué sientes frío.' }],
        despues: [{ vamos: 13, otra: 'Es como el agua entre dos tanques conectados: siempre baja del más lleno al más vacío. El calor baja del más caliente al más frío.' }],
      },
      14: { pistas: ['¿Quién está más caliente, tus pies o la baldosa?', 'La flecha sale de ese lado.'] },
      15: q('Un vaso a 80 °C toca otro igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda frío y el frío caliente', 'No se cruzan: se acercan. ¿Qué pasa cuando llegan al mismo número?'),
        si('Hasta que quedan a la misma temperatura'),
        no('Para siempre', 'Si siguiera para siempre, el vaso frío terminaría hirviendo. ¿Qué lo detiene?'),
      ], 'Mira cómo se encuentran.'),
      17: {
        antes: [{ elige: 'Mezclas dos vasos iguales de agua, a 12 °C y a 48 °C. ¿En cuánto quedan?', opciones: [
          no('60 °C', 'Sumaste las dos temperaturas. ¿Mezclar agua tibia la puede dejar más caliente que la más caliente?'),
          si('30 °C'),
          no('36 °C', 'Restaste 48 menos 12. Eso dice cuánto se separan, no dónde se encuentran.'),
        ], bien: 'Míralo con la cuenta.' }],
        despues: [{ vamos: 17, otra: 'Piensa en dos amigos con distinto dinero que lo juntan y lo reparten igual: cada uno queda con la mitad de la suma.' }],
      },
      18: { antes: [{ solo: 'cero', di: 'Con dos vasos **iguales**, primero suma las dos temperaturas y después saca la mitad.' }] },
      19: q('«El café está a 70 grados». ¿Eso habla de calor o de temperatura?', [
        no('De calor: el café está caliente', 'El calor es energía que viaja de un cuerpo a otro. ¿Aquí algo está viajando?'),
        si('De temperatura'),
        no('De las dos, es lo mismo', 'Una se lee en el termómetro; la otra pasa entre cosas. No son lo mismo.'),
      ], 'Temperatura no es calor.'),
      21: q('En una noche fría dejas la ventana abierta y la casa se enfría. ¿Qué pasó?', [
        no('Entró el frío de afuera', 'Frío es tener poca temperatura, no una cosa que camine. ¿Qué tenía la casa de más?'),
        si('Salió calor de la casa hacia afuera'),
        no('Entró viento, que es frío por naturaleza', 'El viento solo ayuda a llevar energía. Mira quién estaba más caliente.'),
      ], 'El frío no viaja. Mira.'),
      22: { pistas: ['En cada frase pregunta: ¿lo que viaja es frío o calor?', 'Y si las temperaturas son iguales, ¿hay paso de calor?'] },
      23: q('Una piscina y un balde están a 25 °C. ¿Cuál guarda más energía de movimiento?', [
        no('Iguales: tienen la misma temperatura', 'La temperatura es el promedio de agitación. ¿Cuál tiene más partículas agitándose?'),
        si('La piscina'),
        no('El balde: es más pequeño y se calienta más', 'Los dos están a 25 °C. Ninguno está más caliente que el otro.'),
      ], 'Igual temperatura no es igual energía.'),
      25: q('Metes un huevo a 85 °C en agua a 18 °C. ¿Dónde quedan al final?', [
        no('Justo en la mitad, 51.5 °C', 'La mitad sirve con cantidades iguales de lo mismo. ¿Un huevo y una taza de agua lo son?'),
        si('A una misma temperatura, entre 18 y 85 °C'),
        no('El huevo a 18 y el agua a 85', 'No intercambian temperaturas: se acercan hasta encontrarse.'),
      ], 'Tres preguntas para contar el encuentro.'),
      26: { pistas: ['¿Cuál está más caliente, el jugo o el río?', 'El río es muchísimo más grande: casi no cambia su temperatura.'] },
      27: q('Una chispa de soldadura muy caliente cae en un balde de agua tibia. ¿Quién le da calor a quién?', [
        no('El balde a la chispa, porque es más grande', 'El tamaño no decide la dirección. ¿Quién tiene más temperatura?'),
        si('La chispa al balde'),
        no('Nadie, porque la chispa es muy pequeña', 'Pequeña o no, está mucho más caliente. Algo tiene que pasar.'),
      ], 'Mira los cuatro errores más comunes.'),
      29: q('Una barra de metal caliente se mete en agua fría. ¿Qué ocurre?', [
        no('El frío del agua pasa a la barra', 'Nada llamado frío viaja. ¿Qué tiene la barra de más?'),
        si('Pasa calor de la barra al agua'),
        no('Pasa calor del agua a la barra', 'Al revés no va: el calor no sube solo de lo frío a lo caliente.'),
      ], 'Así lo pregunta el examen.'),
      30: { antes: [{ solo: 'cero', di: 'Dos bloques **iguales**: uno entrega justo lo que el otro recibe, así que se encuentran en la mitad.' }] },
    },
    final: { elige: 'Para cerrar: tocas una baranda de metal en la mañana y la sientes helada. ¿Qué está pasando?', opciones: [
      no('El frío del metal entra a tu mano', 'El frío no viaja. ¿Qué tiene tu mano que no tiene el metal?'),
      si('Tu mano, más caliente, le está pasando calor al metal'),
      no('El metal le pasa calor a tu mano', 'Si eso pasara, la sentirías tibia. ¿Quién está a más temperatura?'),
    ], bien: 'Partículas que se agitan, calor que baja de lo caliente a lo frío hasta empatar: ya lo explicas.' },
    nota: 'La regla de la mitad vale con cantidades iguales de la misma sustancia y sin pérdidas. Con sustancias distintas, cada una cambia su temperatura a su propio ritmo.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-1.js
// Clase con tutor de icf-cn-reacciones-1 (fórmulas, cambio físico y químico, señales, coeficiente y subíndice, balanceo,
// conservación de la masa, clases de reacción). Errores previos reales: «al quemar se pierde masa», «toda burbuja es reacción».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-1'] = {
    saludo: 'Hoy vas a entender qué pasa de verdad cuando algo se quema, se oxida o burbujea, y por qué la masa nunca desaparece. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El dióxido de carbono se escribe CO₂. ¿Cuántos átomos de oxígeno tiene cada molécula?', [
        no('Uno, porque solo hay una O', 'La letra dice qué clase de átomo es. Mira el número pequeño que va pegado a ella.'),
        si('Dos'),
        no('Tres, sumando todo', 'El número pequeño cuenta solo los átomos de la letra que tiene antes, no el total.'),
      ], 'Mira cómo se lee una fórmula.'),
      2: { antes: [{ solo: 'cero', di: 'Una letra sin número pequeño es un solo átomo. El número pequeño cuenta los de la letra que va justo antes.' }] },
      3: q('Echas una pastilla efervescente al agua y salen burbujas. ¿De dónde sale ese gas?', [
        no('Del aire que estaba dentro de la pastilla', 'La pastilla es compacta. Además, el gas sigue saliendo mientras se deshace. ¿Se fabrica algo nuevo?'),
        si('Se forma de las sustancias de la pastilla'),
        no('Del agua que hierve', 'El agua está fría. Las burbujas salen solo donde está la pastilla.'),
      ], 'Eso es una reacción.'),
      5: q('Se rompe un vaso de vidrio. ¿Es un cambio químico?', [
        no('Sí, porque el vaso cambió mucho', 'Cambió la forma, pero ¿los pedazos dejaron de ser vidrio?'),
        si('No, sigue siendo vidrio'),
        no('Sí, porque no se puede volver atrás', 'Que no se pueda arreglar no lo vuelve químico. Pregúntate si apareció una sustancia nueva.'),
      ], 'La clave es si aparece algo nuevo.'),
      7: q('Hierves agua y salen burbujas. ¿Hubo una reacción química?', [
        no('Sí, las burbujas siempre son reacción', 'Esas burbujas son vapor de agua. ¿El vapor es otra sustancia o la misma?'),
        si('No: sigue siendo agua'),
        no('Sí, porque hubo calor', 'El calor puede ayudar a una reacción, pero aquí ¿qué sustancia nueva salió?'),
      ], 'Las señales son pistas, no pruebas.'),
      8: { pistas: ['Pregunta en cada caso si al final hay algo que antes no estaba.', 'Si el gas ya estaba disuelto, no es nuevo.'] },
      9: q('Una molécula de CO y una de O₂ se juntan para formar CO₂. Si sale una sola molécula de CO₂, ¿qué pasa?', [
        no('Todo cuadra perfecto', 'Cuenta oxígenos: uno del CO y dos del O₂, contra los que tiene un CO₂.'),
        si('Sobra un oxígeno'),
        no('Falta un carbono', 'Cuenta los carbonos: hay uno antes y uno después.'),
      ], 'Los átomos no se crean ni se destruyen.'),
      10: { pistas: ['Cada Cl₂ trae dos cloros.', 'Cada NaCl lleva un sodio y un cloro.'] },
      11: q('En 3H₂O₂, ¿cuántos átomos de hidrógeno hay en total?', [
        no('2', 'Eso tiene una sola molécula. El número grande dice cuántas hay.'),
        no('5, sumando 3 y 2', 'El número grande dice cuántas moléculas; el pequeño, cuántos hidrógenos tiene cada una. ¿Se suman o se repiten?'),
        si('6'),
      ], 'Mira qué hace cada número.'),
      12: { pistas: ['Cada molécula de NH₃ trae 3 hidrógenos.'] },
      13: {
        antes: [{ elige: 'Fe + Cl₂ → FeCl₃ no cuadra: hay 2 cloros antes y 3 después. ¿Qué se puede cambiar para arreglarlo?', opciones: [
          no('El 2 del Cl₂ por un 3', 'Ese número pequeño es parte de la sustancia. Si lo cambias, ya no es cloro gas.'),
          si('Los números grandes de adelante'),
          no('Quitar un cloro del FeCl₃', 'Eso cambia la sustancia que se forma. ¿Qué números dicen cuántas moléculas hay?'),
        ], bien: 'Mira cómo se hace.' }],
        despues: [{ vamos: 13, otra: 'Es como armar combos: no puedes cambiar lo que trae cada combo, pero sí cuántos combos pides hasta que te alcance justo.' }],
      },
      14: { antes: [{ solo: 'cero', di: 'Empieza por el oxígeno: busca un número donde quepan tanto el 2 del O₂ como el 3 del Al₂O₃.' }], pistas: ['Seis oxígenos caben en 3 O₂ y en 2 Al₂O₃.', 'Después cuenta los aluminios del lado derecho.'] },
      15: q('Calientas 50 g de un mineral y quedan 28 g de sólido. ¿Qué pasó con los 22 g?', [
        no('Se destruyeron con el calor', 'La materia no se destruye. ¿Pudo salir algo que no se ve?'),
        si('Se fueron como gas'),
        no('Se quedaron en el mechero', 'El mechero no se lleva la materia del mineral. Algo salió hacia el aire.'),
      ], 'Mira qué pasa con tapa.'),
      16: { pistas: ['Lo que entra pesa lo mismo que lo que sale.'] },
      17: q('Una pastilla efervescente en un frasco con tapón sobre la balanza. ¿Qué marca al final?', [
        no('Menos, porque salió gas', 'El gas salió de la pastilla, sí. Pero con el tapón, ¿a dónde se fue?'),
        si('Lo mismo que al comienzo'),
        no('Más, porque se formó algo nuevo', 'Se formó algo nuevo, pero con los mismos átomos. ¿Entró algo de afuera?'),
      ], 'Compara abierto y cerrado.'),
      18: { pistas: ['Cerrado no sale nada.', 'Abierto, resta lo que escapó.'] },
      19: q('El agua se separa en dos gases con electricidad. ¿Qué clase de reacción es?', [
        no('Síntesis', 'Síntesis junta varias en una. Aquí, ¿cuántas entran y cuántas salen?'),
        si('Descomposición'),
        no('Combustión', 'Combustión es arder con oxígeno, con llama. ¿Hay fuego aquí?'),
      ], 'Mira las tres familias.'),
      20: { pistas: ['Cuenta cuántas sustancias entran y cuántas salen.'] },
      21: {
        antes: [{ elige: 'Para balancear la combustión del propano, C₃H₈ + O₂ → CO₂ + H₂O, ¿qué átomo conviene dejar de último?', opciones: [
          no('El carbono', 'El carbono solo está en un producto: es fácil de cuadrar primero.'),
          no('El hidrógeno', 'El hidrógeno también va en un solo producto. Busca el que aparece en dos lugares.'),
          si('El oxígeno'),
        ], bien: 'Síguelo en orden.' }],
        despues: [{ vamos: 21, otra: 'Es como repartir el mercado: primero lo que va en una sola bolsa, y al final lo que va en dos bolsas, cuando ya sabes cuántas bolsas hay.' }],
      },
      22: { pistas: ['Carbono primero, luego hidrógeno.', 'Al final suma los oxígenos de los productos y divídelos entre 2.'] },
      23: q('Quemas una hoja de papel y queda un poquito de ceniza. ¿Qué pasó con casi toda su masa?', [
        no('Se destruyó en el fuego', 'Recuerda la balanza con tapa: la masa no se pierde. ¿Qué sale de una llama?'),
        si('Se fue al aire como gases'),
        no('Se volvió energía', 'La llama suelta energía, pero los átomos del papel siguen existiendo. ¿Dónde quedan?'),
      ], 'Hay tres errores comunes. Mira.'),
      24: { pistas: ['Revisa qué número se puede tocar.', 'Y si algo entra o sale del recipiente.'] },
      25: q('Una vela pesa 30 g encendida y 21 g al apagarse. ¿Por qué pesa menos?', [
        no('Porque la masa se destruye al quemarse', 'Eso contradice la conservación de la masa. Busca a dónde se fue.'),
        no('Porque la cera se derritió', 'La cera derretida sigue en el plato. La que ardió se volvió otra cosa.'),
        si('Porque se formaron gases que se fueron al aire'),
      ], 'Mira cómo caen las demás.'),
      27: { antes: [{ solo: 'cero', di: 'Recuerda: con la vela, la masa bajó porque algo salió. Aquí subió: algo tuvo que entrar.' }] },
      28: { pistas: ['Busca un número donde quepan el 2 del Cl₂ y el 3 del FeCl₃.'] },
    },
    final: { elige: 'Para cerrar: un clavo de hierro se oxida y pesa más. ¿Cómo se explica?', opciones: [
      no('El óxido se fabrica de la nada', 'Los átomos no salen de la nada. ¿Qué hay alrededor del clavo?'),
      si('Se le unió oxígeno del aire'),
      no('La masa del clavo creció sola', 'Algo tuvo que entrar para que pesara más. ¿Qué gas se une al hierro?'),
    ], bien: 'Sustancias nuevas, los mismos átomos y la masa que se conserva: ya lees una reacción.' },
    nota: 'Las ecuaciones de las figuras omiten el estado de cada sustancia. En la vela, la masa que sale es CO₂ y vapor de agua, más algo de hollín.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-2.js
// Clase con tutor de icf-cn-reacciones-2 (el mol, masa molar, la receta en moles, reactivo límite y rendimiento). Las
// predicciones salen de la cocina, el mercado y una fábrica; los errores son las ideas previas de siempre: «un mol pesa igual en
// todo», «los coeficientes son gramos» y «limita el que hay menos».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-2'] = {
    saludo: 'Hoy vas a contar átomos como se cuentan huevos: por paquetes. Con eso sabrás cuánto sale de una reacción y qué ingrediente se acaba primero.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Una docena de huevos y una docena de sandías. ¿Qué tienen igual?', [
        no('El peso', 'Imagina cargar las dos bolsas. ¿Te cansarías lo mismo?'),
        si('El número de cosas'),
        no('Nada: son cosas distintas', 'La palabra «docena» ya dice algo que comparten. ¿Qué dice?'),
      ], 'Los químicos hacen lo mismo con los átomos, con un paquete gigante.'),
      1: { antes: [{ solo: 'cero', di: 'Un promedio con pesos: si de cada 4 átomos, 3 valen 35 y 1 vale 37, suma los cuatro y divide entre 4.' }] },
      3: {
        antes: [{ elige: 'El amoníaco es NH₃: un nitrógeno de 14 y tres hidrógenos de 1. ¿Cuánto pesa un mol de amoníaco?', opciones: [
          no('15 gramos', 'Contaste un solo hidrógeno. ¿Qué te dice el 3 pequeño de la fórmula?'),
          si('17 gramos'),
          no('42 gramos', 'El 3 multiplica solo al hidrógeno, que va pegado a él. ¿El nitrógeno también se repite?'),
        ], bien: 'Míralo sumando átomo por átomo.' }],
        despues: [{ vamos: 3, otra: 'Es como pagar un mercado: cada producto tiene su precio y el número pequeño dice cuántas unidades llevas de ese producto.' }],
      },
      4: { pistas: ['¿Cuántos átomos de oxígeno trae una molécula de O₂?', 'Cada átomo aporta 16 gramos al mol; súmalos todos.'] },
      5: q('Tienes 90 gramos de agua y un mol de agua pesa 18 gramos. ¿Cuántos moles tienes?', [
        no('1 620 moles', 'Multiplicar daría más paquetes que gramos. ¿Caben 1 620 paquetes de 18 g en 90 g?'),
        si('5 moles'),
        no('72 moles', 'Restar no reparte. Piensa cuántas bolsas de 18 g llenas con 90 g.'),
      ], 'Y para volver a gramos se hace lo contrario.'),
      6: { pistas: ['Un mol de CO₂ son 44 g. ¿Cuántos de esos paquetes juntan 132 g?'] },
      7: q('El CO₂ tiene un carbono de 12 y dos oxígenos de 16. ¿Cuántos moles hay en 88 gramos?', [
        no('Uno: 88 es un solo paquete', 'Primero arma el paquete: suma el carbono y ambos oxígenos. ¿Cuánto pesa?'),
        no('Siete: 88 entre 12', 'Dividiste solo entre el carbono. El paquete es la molécula entera, con sus oxígenos.'),
        si('Dos'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Primero el paquete: suma un carbono y cuatro hidrógenos. Después mira cuántos de esos paquetes caben en 48 g.' }] },
      9: q('Una receta balanceada se hace una vez. Si la haces tres veces, ¿qué pasa con lo que sale?', [
        no('Sale lo mismo: la receta no cambia', 'Si haces tres tortas en vez de una, ¿sacas la misma torta?'),
        si('También se triplica'),
        no('Se triplica solo lo que entra', 'Lo que entra se convierte en lo que sale. Si entra el triple, ¿de dónde saldría solo lo de una vez?'),
      ], 'Y ojo con las unidades de esa receta.'),
      10: { pistas: ['Compara los 8 moles de hierro con el 4 que pide la receta.'] },
      11: q('El amoníaco, NH₃, se separa en N₂ y H₂. Antes hay tres hidrógenos y después dos. ¿A cuánto conviene llevar los dos lados?', [
        no('A 5: tres más dos', 'Los coeficientes multiplican, no suman. ¿Qué número es múltiplo de 3 y de 2 a la vez?'),
        si('A 6'),
        no('A 3: se cambia el H₂ por H₃', 'Un subíndice no se toca: cambiaría la sustancia. Solo se mueven los números de adelante.'),
      ], 'Mira cómo queda la receta lista.'),
      12: { pistas: ['Cuenta primero los oxígenos: 3 en un lado y 2 en el otro.', 'Cuando los oxígenos cuadren, revisa cuántos aluminios quedaron a la izquierda.'] },
      13: q('Hay 8 de A y 5 de B. Cada receta gasta 2 de A y 1 de B. ¿Cuál se acaba primero?', [
        no('B, porque hay menos', 'Hay menos de B, sí, pero la receta pide menos de B. Cuenta cuántas recetas alcanza cada uno.'),
        si('A'),
        no('Se acaban juntos', 'Haz las recetas una por una y mira qué queda en cada montón.'),
      ]),
      14: { antes: [{ solo: 'cero', di: 'El truco: divide lo que hay entre lo que pide la receta. El que dé menos recetas es el que se acaba primero.' }] },
      15: {
        antes: [{ elige: 'Una fábrica tiene 10 ruedas y 7 marcos. Cada bicicleta lleva 2 ruedas y 1 marco. ¿Qué se acaba primero?', opciones: [
          no('Los marcos: hay menos', 'Hay menos marcos, pero cada bici usa uno solo. Con 10 piezas redondas, ¿cuántas bicis armas?'),
          si('Las ruedas'),
          no('Ninguno: alcanza para 7 bicis', 'Siete bicis gastarían 14 ruedas. ¿Tienes 14?'),
        ], bien: 'Mira cómo se arman una por una.' }],
        despues: [{ vamos: 15, otra: 'Es como hacer sánduches: con 10 tajadas de pan y 7 de queso salen 5. El pan manda aunque haya más tajadas de pan que de queso.' }],
      },
      16: { pistas: ['Cada O₂ necesita dos CO para una receta completa.'] },
      17: q('Hay 8 g de H₂ (2 g por mol) y la receta es 2H₂ + O₂ → 2H₂O. ¿Cuántos moles de agua salen?', [
        no('8: los mismos gramos', 'Los gramos no se pasan directo a la receta. Primero, ¿cuántos paquetes de 2 g hay en 8 g?'),
        si('4'),
        no('2: lo que dice el coeficiente', 'El 2 es la receta de una vez, no la cantidad que tienes. ¿Cuántos moles de H₂ tienes de verdad?'),
      ], 'Y después esos moles vuelven a gramos.'),
      19: {
        antes: [{ elige: 'Arden 48 g de magnesio (24 g por mol). Dos de magnesio dan dos de óxido, que pesa 40 g por mol. ¿Cuántos gramos de óxido salen?', opciones: [
          no('48 gramos', 'El óxido lleva además el oxígeno del aire. ¿Puede pesar lo mismo que el magnesio solo?'),
          no('40 gramos', 'Eso pesa un solo mol de óxido. ¿Cuántos moles de magnesio tenías?'),
          si('80 gramos'),
        ], bien: 'Tres pasos, despacio.' }],
        despues: [{ vamos: 19, otra: 'Es como cambiar dinero en un viaje: pesos a dólares, compras en dólares y vuelves a pesos. Nunca compras directo en pesos.' }],
      },
      20: { antes: [{ solo: 'cero', di: 'Gramos entre masa molar da moles. La receta aquí es uno a uno. Al final multiplica por la masa del CO₂, y lo que falta es la cal.' }] },
      21: q('La receta prometía 50 g y en el laboratorio salieron 40 g. ¿Qué rendimiento tuvo?', [
        no('125 %', 'Dividiste al revés. ¿Puede salir más de lo que la receta permite?'),
        si('80 %'),
        no('10 %', 'Esos 10 g son lo que faltó, no lo que se obtuvo. ¿Qué parte de 50 son 40?'),
      ]),
      22: { pistas: ['El 90 % es casi todo: un poco menos de lo prometido.'] },
      23: q('Un mol de hierro y un mol de carbono. ¿Qué se cree mal muchas veces?', [
        si('Que pesan lo mismo'),
        no('Que tienen igual número de átomos', 'Eso es justo lo que define al mol: la docena de los químicos. ¿Eso es un error?'),
        no('Que el de hierro pesa más', 'El hierro pesa 56 y el carbono 12 por mol. ¿Eso es creencia o dato?'),
      ], 'Mira esa y otras dos.'),
      24: { pistas: ['Con 6 de aluminio, ¿cuántas veces se hace la receta?'] },
      25: q('Al separar agua, 2H₂O → 2H₂ + O₂, un estudiante dice que 3 moles de agua dan 3 de O₂. ¿Qué paso falló?', [
        no('Pasar los gramos a moles', 'Esa cuenta se puede revisar aparte. ¿Cuántos O₂ salen por cada dos aguas según la receta?'),
        si('Leer la receta'),
        no('Ninguno: uno a uno', 'Mira el coeficiente del O₂. ¿Es el mismo que el del agua?'),
      ]),
    },
    final: { elige: 'Para cerrar: tienes los gramos de un reactivo y te piden los gramos de producto. ¿Qué camino sigues?', opciones: [
      no('Regla de tres directa entre gramos', 'Los coeficientes no hablan de gramos. ¿En qué unidad está escrita la receta?'),
      si('Gramos a moles, receta en moles y de vuelta a gramos'),
      no('Sumar las masas molares de todo', 'Eso da cuánto pesa cada paquete, pero no cuántos paquetes tienes.'),
    ], bien: 'Paquetes, receta y el que limita: ya puedes predecir cuánto sale.' },
    nota: 'Las masas atómicas van redondeadas (H = 1, O = 16, Cl = 35.5). La receta supone que la reacción va completa; en la vida real casi nunca, por eso existe el rendimiento.',
  };
})();
;
//#archivo js/tutor-icf-cn-reacciones-3.js
// Clase con tutor de icf-cn-reacciones-3 (ácidos, bases, indicadores, escala de pH, neutralizar y diluir). Las predicciones
// salen de la cocina y el baño; los errores son las ideas previas típicas: «pH alto es más ácido», «pH 3 es el doble de 6»,
// «con mucha agua un ácido se vuelve base» y «toda base es segura».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-reacciones-3'] = {
    saludo: 'Hoy vas a saber por qué el limón es agrio, por qué el jabón resbala y cómo un número dice qué tan ácido es algo. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('El limón y el vinagre saben agrios. El jabón se siente resbaloso. ¿Cómo sabes si algo es ácido sin probarlo?', [
        no('Oliéndolo de cerca', 'Hay ácidos sin olor y otros que irritan la nariz. ¿Qué herramienta avisa sin tocarte?'),
        si('Con un papel que cambia de color'),
        no('Por el color de la sustancia', 'El vinagre blanco y el agua se ven iguales. ¿Puede el ojo solo distinguirlos?'),
      ], 'Ese papel tiene nombre. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Para recordar el tornasol: **r**ojo como el limón, que es ácido; azul como el agua del mar, que es un poco básica.' }] },
      3: q('Un ácido, puesto en agua, suelta iones H⁺. Si un H⁺ se encuentra con un OH⁻, ¿qué forman?', [
        no('Un ácido más fuerte', 'Uno es positivo y el otro negativo: se atraen y se cancelan. ¿Eso da más acidez o menos?'),
        si('Agua'),
        no('Nada: se repelen', 'Cargas opuestas se atraen, como los polos de dos imanes. ¿Qué molécula suma H y OH?'),
      ], 'Con esos dos iones se explica todo lo demás.'),
      4: { pistas: ['Cada OH⁻ que agregas se gasta con un H⁺ mientras haya H⁺.', 'Primero se acaban los 3 H⁺; después, ¿cuántos OH⁻ más necesitas que sobren?'] },
      5: q('La soda cáustica del destapacañerías es una base. ¿Qué crees de ella?', [
        no('Es inofensiva: las bases no queman', 'El jabón es suave, pero no todas las bases son jabón. ¿Por qué traen guantes en la etiqueta?'),
        si('Puede quemar, como un ácido fuerte'),
        no('No es base: todo lo peligroso es ácido', 'Destapa cañerías porque disuelve grasa, como el jabón pero mucho más fuerte. ¿De qué lado queda?'),
      ], 'Mira qué hay en tu cocina y en tu baño.'),
      7: q('El jugo de repollo morado es un indicador. Con agua pura queda morado. ¿Qué color crees que toma con limón?', [
        no('Verde', 'El limón es agrio. El papel tornasol con algo agrio, ¿se pone de un color cálido o frío?'),
        si('Rojo'),
        no('Sigue morado', 'Si no cambiara, no serviría como indicador. El limón no es neutro.'),
      ], 'Y con jabón hace otra cosa.'),
      9: q('La escala de pH va de 0 a 14. ¿Dónde crees que queda el agua pura?', [
        no('En 0: no tiene nada', 'El 0 es el extremo más ácido. ¿El agua pura arde como un ácido de batería?'),
        si('En 7, la mitad'),
        no('En 14: es lo más limpio', 'El 14 es el extremo más básico, como el destapacañerías. ¿Así es el agua?'),
      ]),
      11: {
        antes: [{ elige: 'Una sustancia tiene pH 6 y otra pH 4. ¿Cuántas veces más H⁺ tiene la de pH 4?', opciones: [
          no('2 veces: la diferencia es 2', 'El pH no se resta como una regla. Cada paso multiplica. ¿Por cuánto?'),
          no('1.5 veces: 6 entre 4', 'Dividir los pH no sirve: el número cuenta pasos, no cantidades.'),
          si('100 veces'),
        ], bien: 'Cada paso es un salto grande. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como los billetes: de 100 a 1 000 a 10 000. Dos pasos no son el doble: son cien veces más plata.' }],
      },
      13: { pistas: ['¿Cuántos dieces multiplicados dan 1 000?', 'Más ácida es hacia abajo del 7.'] },
      14: q('De pH 9 a pH 11, ¿qué pasa?', [
        no('Se vuelve 100 veces más ácida', 'Subir el pH va hacia el lado del jabón. ¿Ese lado es el ácido?'),
        si('Se vuelve 100 veces más básica'),
        no('Casi nada: son solo 2 puntos', 'Recuerda que cada punto multiplica por diez. ¿Dos dieces seguidos son poca cosa?'),
      ]),
      15: { antes: [{ solo: 'cero', di: 'Cien es diez por diez: dos pasos. Y «más básica» es hacia arriba del 7.' }] },
      16: {
        antes: [{ elige: 'Tienes un vaso de ácido. ¿Qué podría volverlo básico?', opciones: [
          no('Echarle muchísima agua', 'El agua solo reparte los H⁺ en más espacio. ¿De dónde saldrían los OH⁻ para cambiar de lado?'),
          si('Echarle base de más'),
          no('Nada: un ácido siempre es ácido', 'Recuerda los H⁺ con los OH⁻: se vuelven agua. ¿Y si sobran OH⁻?'),
        ], bien: 'Diluir y neutralizar no son lo mismo. Mira.' }],
        despues: [{ vamos: 16, otra: 'Diluir es como echarle agua a un jugo muy dulce: sabe menos dulce, pero nunca salado. Para salarlo hay que echarle sal.' }],
      },
      18: { pistas: ['Seis H⁺ necesitan su pareja exacta.'] },
      19: q('Ácido clorhídrico más soda cáustica. Además de agua, ¿qué más sale?', [
        no('Un gas', 'Aquí nada burbujea. Piensa en los iones que no se volvieron agua: Na⁺ y Cl⁻.'),
        si('Una sal'),
        no('Nada más: solo agua', 'El H⁺ y el OH⁻ hacen el agua, pero el sodio y el cloruro siguen ahí. ¿Juntos qué forman?'),
      ], 'Y esa sal te suena de la cocina.'),
      21: q('A un ácido de pH 2 le echas base gota a gota. ¿Cómo sube el pH?', [
        no('Parejo, de a poquito todo el tiempo', 'Recuerda que cada paso de pH es por diez. ¿Cuesta lo mismo pasar de 2 a 3 que de 6 a 7?'),
        si('Casi nada al inicio y de golpe cerca de 7'),
        no('Salta a 7 con la primera gota', 'Al principio hay muchísimos H⁺. ¿Una gota alcanza para todos?'),
      ]),
      23: q('Una piscina está en pH 9. ¿Qué le agregas para bajarla a 7?', [
        no('Cal, que es una base', 'Ya está básica. Una base la empuja aún más lejos de 7.'),
        si('Un poco de ácido'),
        no('Agua, hasta que baje a 5', 'El agua sola acerca a 7, pero nunca lo cruza. Y la piscina no debe quedar en 5.'),
      ]),
      25: q('¿Cuál de estas es una idea equivocada muy común?', [
        si('Que un pH más alto es más ácido'),
        no('Que un ácido fuerte quema', 'Eso es cierto: por algo traen guantes y avisos. Busca la que está al revés.'),
        no('Que el 7 es neutro', 'Eso es justo lo que dice la escala. Busca la que confunde el lado.'),
      ], 'Mira esa y otras dos.'),
      27: q('Te pica una hormiga y deja ácido. ¿Qué te conviene: leche de magnesia, vinagre, agua o limpiador de pH 13?', [
        no('Vinagre', 'El vinagre es ácido. ¿Le echas más ácido a un ácido?'),
        no('Limpiador de pH 13', 'Sí es base, pero tan fuerte que quema la piel. Busca una suave.'),
        si('Leche de magnesia'),
        no('Agua', 'El agua solo diluye: el ácido sigue ahí. Lo que gasta un ácido es lo contrario.'),
      ]),
      28: { antes: [{ solo: 'cero', di: 'Un pH 8 está un poquito del lado del jabón. Para bajarlo se usa lo contrario, en poca cantidad y midiendo.' }] },
      30: { pistas: ['1 000 son tres dieces: tres pasos.', 'Diluir acerca al 7. Desde pH 1, ¿hacia dónde caminas tres pasos?'] },
    },
    final: { elige: 'Para cerrar: el suelo de una huerta tiene pH 4.5 y las plantas quieren 6.5. ¿Qué haces?', opciones: [
      no('Regar con vinagre', 'El vinagre es ácido. El suelo ya está por debajo de 7: ¿lo acercas o lo alejas?'),
      si('Agregar cal de a poco, midiendo'),
      no('Regar con muchísima agua hasta que llegue', 'El agua acerca a 7, pero haría falta un mar. ¿Qué lo mueve de verdad hacia arriba?'),
    ], bien: 'Ácido y base, pasos de a diez y neutralizar con cuidado: ya lees el pH.' },
    nota: 'El pH «de 0 a 14» es lo común en agua a 25 °C; existen casos fuera de ese rango. Los colores del repollo morado varían un poco según la mezcla.',
  };
})();
;
//#archivo js/tutor-icf-en-avisos-1.js
// Clase con tutor de icf-en-avisos-1 (leer avisos y letreros: lugar, regla o dato, sinónimos, EXCEPT y lo que se deduce).
// Errores típicos de un hispanohablante: «exit» por éxito, «push» por halar, «library» por librería, escoger la opción que copia palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-1'] = {
    saludo: 'Hoy vas a leer **avisos** como los de la calle, el bus o la biblioteca: dónde están, qué te piden y qué dicen con otras palabras. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Un letrero dice arriba «CAR PARK» y abajo «Visitors only». ¿Qué parte es el título?', [
        no('«Visitors only»', 'Esa parte dice quién puede. El título dice de qué lugar o asunto se habla.'),
        si('«CAR PARK»'),
        no('Ninguna: los letreros no tienen título', 'Mira cuál va grande y arriba.'),
      ], 'Así se llaman las partes de un aviso.'),
      1: q('En una máquina dice «Out of order». ¿Qué te avisa?', [
        no('Que está desordenada', '«Order» parece «orden», pero junto a «out of» cambia todo. ¿Puedes usar la máquina?'),
        si('Que está dañada'),
        no('Que hay que hacer fila', 'Hacer fila no tiene que ver. Piensa en una máquina que no responde.'),
      ], 'Los avisos se saltan palabras.'),
      3: q('Un estudiante ve «Library» y piensa en comprar cuadernos. ¿Qué es en realidad?', [
        no('Una librería', 'Falso amigo clásico. En ese lugar los libros no se compran: se leen y se prestan.'),
        si('Una biblioteca'),
        no('Una papelería', 'No venden nada. ¿Dónde pides un libro prestado?'),
      ], 'Los lugares que más salen.'),
      5: q('Una señal amarilla dice «Wet paint». ¿Qué crees que te pide?', [
        no('Que pintes la pared', 'Nadie te pide trabajar. El aviso habla de cómo está la pared.'),
        si('Que no la toques: la pintura está fresca'),
        no('Que hay una exposición de cuadros', '«Paint» aquí no son cuadros. «Wet» es mojado: ¿qué pasa si la tocas?'),
      ], 'Qué es un aviso.'),
      7: q('En la puerta de un centro comercial dice «EXIT». ¿Qué es?', [
        no('Éxito', 'Se parecen, pero es un falso amigo. ¿Qué buscas cuando quieres irte del lugar?'),
        si('La salida'),
        no('La entrada', 'La entrada es otra palabra de la lista. Esta es para irte.'),
      ], 'Unas pocas palabras salen en casi todos.'),
      9: q('Un aviso dice «Fasten your seat belt». ¿Dónde lo verías?', [
        no('En un parque', 'En un parque nadie se sienta con cinturón. ¿Qué palabra solo cabe en un sitio?'),
        si('En un carro o un avión'),
        no('En una tienda de ropa', '«Belt» puede ser correa de pantalón, pero «seat belt» va con un asiento que se mueve.'),
      ], 'Una palabra delata el lugar.'),
      12: q('«Do not feed the monkeys.» ¿Qué palabra delata el lugar?', [
        no('«Feed», dar comida', 'Se da comida en muchos sitios: casa, restaurante, granja. ¿Cuál solo cabe en uno?'),
        si('«Monkeys»'),
        no('«Do not»', 'Esa palabra prohíbe, pero sale en avisos de cualquier lugar.'),
      ], 'Busca la palabra delatora.'),
      13: q('Un aviso dice «Please ask the waiter for the menu». ¿Dónde estás?', [
        no('En un hospital', 'En el hospital atienden enfermeras. Aquí piden la carta. ¿Quién la trae?'),
        si('En un restaurante'),
        no('En un salón de clase', 'El profe no trae carta. «Waiter» atiende mesas.'),
      ], 'Personas y cosas que delatan lugares.'),
      15: q('Pregunta: «When does the show start?». ¿Qué te preguntan?', [
        no('Dónde es la función', 'Dónde sería «where». Esta pregunta empieza con otra palabra.'),
        si('A qué hora empieza la función'),
        no('Qué es la función', 'Qué sería «what». Mira la primera palabra.'),
      ], 'Primero entiende la pregunta.'),
      17: q('«No running.» ¿Qué hace este aviso?', [
        no('Informa que no hay carrera hoy', 'Con «no» y un verbo en -ing, el aviso no cuenta una noticia. ¿Qué te pide a ti?'),
        si('Prohíbe correr'),
        no('Pide correr', 'Fíjate en el «no» del comienzo.'),
      ], 'El verbo dice si ordena o informa.'),
      19: {
        antes: [{ elige: '«The office is on the second floor.» ¿Es una regla o un dato?', opciones: [
          no('Una regla', 'Una regla te pide hacer o no hacer algo. ¿Te piden algo aquí?'),
          si('Un dato'),
          no('Una prohibición', 'No hay «no» ni «mustn\'t». Solo te dicen dónde queda algo.'),
        ], bien: 'Míralo con más ejemplos.' }],
        despues: [{ vamos: 19, otra: 'Piensa en el colegio: «Entregar la tarea el lunes» es una orden; «La cafetería abre a las 7» es un dato. Pregúntate si alguien te regañaría.' }],
      },
      20: q('«The match is cancelled.» ¿Qué tipo de aviso es?', [
        no('Regla: te prohíben jugar', 'Nadie te prohíbe nada. Te cuentan qué pasó con el partido.'),
        si('Información: ya no hay partido'),
        no('Regla: tienes que irte', 'No hay verbo que te mande. Solo cuentan una novedad.'),
      ], 'Cada grupo tiene sus señales.'),
      22: q('«Return the books by Monday.» ¿Hasta cuándo puedes devolverlos?', [
        no('Solo el lunes', '«By» aquí no es «el». Piensa en «a más tardar»: ¿sirve el domingo?'),
        si('El lunes o antes'),
        no('Después del lunes', 'Después ya vas tarde. Ese día es el límite.'),
      ], 'Palabras de plazos.'),
      23: q('En un parque: «Dogs must be on a lead». ¿Qué piden?', [
        no('Que los perros vayan adelante', '«Lead» puede ser guiar, pero aquí es una cosa. ¿Qué se le pone a un perro para pasear?'),
        si('Que los perros lleven correa'),
        no('Que los perros no entren', 'Si no pudieran entrar, el aviso lo diría con «no». Aquí entran, pero de cierta forma.'),
      ], 'Palabras del parque.'),
      25: q('«Free entry. Show your card.» ¿Cuánto pagas?', [
        no('Pagas con tarjeta', '«Card» aquí es carné. Y «free» no es libre de hacer lo que quieras...'),
        si('Nada'),
        no('Lo que quieras', '«Free» casi siempre en avisos quiere decir otra cosa. ¿Hay que sacar plata?'),
      ], 'Palabras del museo y del piso mojado.'),
      26: q('«Lost and found.» ¿Qué oficina es?', [
        no('Donde venden cosas usadas', 'No venden. Lo que llega ahí lo perdió alguien.'),
        si('Objetos perdidos'),
        no('Donde reportas un robo', 'No hay ladrones. Alguien perdió algo y otro lo encontró.'),
      ], 'La oficina de objetos perdidos.'),
      28: {
        antes: [{ elige: 'Aviso: «Children under five travel free». Un niño tiene cinco años. ¿Viaja gratis?', opciones: [
          no('Sí, porque dice «five»', 'Que la opción repita el número no basta. Mira qué significa «under» y si un niño de justo cinco años cumple esa condición.'),
          si('No'),
          no('Solo con un adulto', 'El aviso no dice nada de adultos. Concéntrate en «under».'),
        ], bien: 'Mira por qué copiar palabras engaña.' }],
        despues: [{ vamos: 28, otra: 'Es como un amigo que repite tus palabras pero cambia lo que quisiste decir. No importa cuántas palabras coincidan: importa si la idea es la misma.' }],
      },
      29: { antes: [{ solo: 'cero', di: '«Cash» es efectivo: billetes y monedas. Si solo reciben eso, ¿qué no puedes usar?' }] },
      30: q('«The class starts at 8.» ¿Qué palabra puede ir en lugar de «starts»?', [
        no('Stops', 'Esa dice lo contrario. Busca una que diga lo mismo.'),
        si('Begins'),
        no('Ends', 'Esa es el final de la clase, no el comienzo.'),
      ], 'Palabras distintas, misma idea.'),
      31: q('«Please pick up your litter.» ¿Qué te piden?', [
        no('Que escojas tu literatura', '«Litter» no es literatura. Piensa en lo que queda tirado después de un picnic.'),
        si('Que recojas tu basura'),
        no('Que levantes la mano', '«Pick up» sí es levantar, pero ¿qué cosa? Mira la palabra que sigue.'),
      ], 'Verbos de dos palabras.'),
      33: q('Te preguntan qué dicen los avisos EXCEPT. ¿Qué buscas?', [
        no('La frase que más se repite', 'EXCEPT es excepto: busca lo contrario de lo común.'),
        no('La frase más lógica', 'Lo lógico engaña: puede sonar bien y no estar escrito.'),
        si('La frase que ningún aviso dice'),
      ], 'Así se hace, aviso por aviso.'),
      35: q('Aviso: «Bank closed for repairs. Cash machine outside». ¿Qué pasa con «hoy no puedo entrar al banco»?', [
        no('Está escrito', 'Busca «you cannot enter»: no aparece. ¿De dónde sale entonces?'),
        si('Se deduce'),
        no('No aparece', 'Hay una pista fuerte: un banco cerrado. ¿Puedes entrar a algo cerrado?'),
      ], 'Tres casos con avisos.'),
      37: {
        antes: [{ elige: 'Frase falsa: «You can eat in the lab». ¿Qué buscas en los avisos para probarlo?', opciones: [
          no('Cualquier aviso del laboratorio', 'Muchos avisos hablan del laboratorio. Hace falta uno que hable de lo mismo que la frase.'),
          si('Una oración sobre comida que diga lo contrario'),
          no('La misma frase escrita igual', 'Si estuviera escrita igual, sería verdad. Buscas la que la contradice.'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 37, otra: 'Como un árbitro con la repetición: no basta decir «fue falta», hay que mostrar la jugada exacta. Aquí la jugada es la oración que dice lo contrario.' }],
      },
      39: q('«Book your table» en un restaurante. ¿Qué te piden?', [
        no('Que leas un libro en la mesa', '«Book» como cosa es libro, pero aquí va antes de «your table». ¿Qué se hace con una mesa antes de llegar?'),
        si('Que reserves la mesa'),
        no('Que compres la mesa', 'Nadie compra la mesa del restaurante. Piensa en apartarla.'),
      ], 'Los errores más comunes.'),
      41: q('Aviso: «Keep your ticket until the end of your journey». ¿Dónde lo ves?', [
        no('En la taquilla, porque dice «ticket»', 'En la taquilla se compra, no se viaja. La palabra repetida es la trampa.'),
        si('Dentro del tren'),
        no('En un cine, porque hay tiquete', 'Hay tiquete, sí, pero ¿hay «journey» en un cine?'),
      ], 'La palabra repetida puede ser trampa.'),
      43: { pistas: ['Olvídate de «fish»: está en los tres.', 'Mira el verbo: ¿pescar, comprar o comer? Cada uno vive en un lugar.'] },
      44: q('Aviso: «Please turn off your phones during the show». ¿Qué opción dice lo mismo?', [
        no('Phones are sold at the show', 'Repite palabras, pero habla de vender. ¿Es la misma idea?'),
        no('Keep your phone on during the show', '«On» es encendido. ¿El aviso pide eso?'),
        si('Your phone must be off while you watch'),
      ], 'Descarta lo que copia o dice lo contrario.'),
      45: { pistas: ['«Back» es de vuelta.', 'No busques «lunch»: busca la hora.'] },
    },
    final: { elige: 'Para cerrar: «No swimming after 6 p.m. Lifeguard on duty until 6.» ¿Qué frase dice lo mismo?', opciones: [
      no('You can swim all night', 'Mira el «No» y la hora. ¿Se puede nadar de noche?'),
      no('Lifeguards cannot swim after 6', 'Repite palabras, pero cambia de quién habla la regla.'),
      si('You can swim until six, when the lifeguard is there'),
    ], bien: 'Lugar, regla o dato, y la idea antes que las palabras: ya lees cualquier aviso.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («sáin», «miusíam»): son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-avisos-2.js
// Clase con tutor de icf-en-avisos-2 (un texto y sus bordes, definiciones, sinónimos, tiempos del verbo, pronombres y párrafos).
// Errores típicos de un hispanohablante: falsos amigos (carpet, arm, library), confundir buy y sell, «it» apuntando al nombre equivocado.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-2'] = {
    saludo: 'Hoy vas a leer textos cortos de una plaza de mercado: mirar sus bordes, adivinar palabras por su descripción y seguir a quién apunta cada «he» o «it». Tú predices primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Antes de leer un texto ves «Author: Mrs. Ortiz». ¿Qué te dice eso?', [
        no('De qué trata el texto', 'De eso se encarga el título. «Author» dice otra cosa.'),
        si('Quién lo escribió'),
        no('Dónde se publicó', 'Eso lo dice la fuente, «source». «Author» es una persona.'),
      ], 'Los bordes de un texto.'),
      1: q('Un texto en una revista dice «Buy one, get one free!». ¿Qué clase de texto es?', [
        no('Un artículo que informa', 'Un artículo cuenta algo. Este quiere que hagas algo con tu plata.'),
        si('Un anuncio para vender'),
        no('Un poema', 'No tiene versos ni rima. Fíjate en «buy».'),
      ], 'La clase de texto y su para qué.'),
      3: q('En el mercado, una señora tiene un «stall» de frutas. ¿Qué es?', [
        no('Una canasta', 'La canasta es «basket». Un «stall» es más grande: ella atiende ahí.'),
        si('Un puesto de venta'),
        no('Un camión', 'El camión es «truck». El «stall» se queda quieto en la plaza.'),
      ], 'Las palabras del mercado.'),
      4: q('«The town council meets on Monday.» ¿Qué es «town»?', [
        no('Torre', 'Suena parecido a «tower», pero no. Piensa en un lugar más pequeño que una ciudad.'),
        si('Pueblo'),
        no('Tienda', 'Tienda es «shop». «Town» es donde vive mucha gente.'),
      ], 'Comida, pueblo y clima.'),
      6: q('«The farmer sells potatoes and the customer buys them.» ¿Quién paga?', [
        no('El campesino', 'Él es quien entrega las papas a cambio de plata. Mira el verbo de cada uno.'),
        si('El cliente'),
        no('Los dos', 'Uno entrega papas y el otro entrega plata. ¿Cuál de los dos compra?'),
      ], 'Comprar, vender y pagar.'),
      8: q('«This person works in a school and teaches children.» ¿Qué palabra es?', [
        no('School', 'La pista dice «this person». Un colegio no es una persona.'),
        si('Teacher'),
        no('Children', 'Los niños están en la descripción, pero no son quienes enseñan.'),
      ], 'Te describen algo y tú pones el nombre.'),
      10: {
        antes: [{ elige: 'Título: «Rivers in danger». Fuente: una revista de naturaleza. ¿Para qué crees que se escribió?', opciones: [
          no('Para vender ríos', 'Nadie vende ríos en una revista. «Danger» es peligro: ¿qué quieren que sepas?'),
          si('Para alertar de un problema'),
          no('Para invitar a una fiesta', 'Una invitación diría «come to». Aquí el título habla de peligro.'),
        ], bien: 'Mira cómo se lee con solo los bordes.' }],
        despues: [{ vamos: 10, otra: 'Como la portada de una película: el título, quién la hizo y dónde la dan ya te dicen si es de terror, comedia o documental, antes de verla.' }],
      },
      12: q('«You use it to cut bread.» ¿Qué buscas primero?', [
        no('Una persona', '«You use it»: ¿usas a una persona?'),
        si('Una cosa'),
        no('Un lugar', 'Un lugar no se usa para cortar. Mira el «it».'),
      ], 'La descripción dice qué clase de palabra es.'),
      14: q('«Farmers grow potatoes.» ¿Qué hacen los campesinos?', [
        no('Las compran', 'Comprar es «buy». Ellos están en la finca, no en la tienda.'),
        si('Las cultivan'),
        no('Las cargan', 'Cargar es «carry». «Grow» pasa en la tierra.'),
      ], 'Los verbos del mercado.'),
      16: q('«This person fixes cars.» ¿Cuál es?', [
        no('Garage', 'El taller es un lugar. La pista pide una persona.'),
        no('Wheel', 'La llanta es una cosa que se arregla, no quien arregla.'),
        si('Mechanic'),
      ], 'Clase de palabra y luego el detalle.'),
      18: q('«She starts work at seven.» ¿Qué palabra puede reemplazar a «starts»?', [
        no('Finishes', 'Esa voltea la idea: ella terminaría a las siete.'),
        si('Begins'),
        no('Started', 'Tiene el sentido, pero cambia el tiempo: ya no sería de todos los días.'),
      ], 'La palabra nueva debe decir lo mismo.'),
      20: q('«My aunt has lived in Tunja for ten years.» ¿Vive allí todavía?', [
        no('No, ya se fue', 'Si ya se hubiera ido, usarían «lived» solo. «Has... for» cuenta algo que empezó y...'),
        si('Sí, empezó hace diez años y sigue'),
        no('No se sabe', 'El verbo sí lo dice. Mira la forma «has lived».'),
      ], 'El verbo dice cuándo.'),
      22: q('«Ten years ago he had one shop. Now he has two.» ¿Cuántas tiene hoy?', [
        no('Una', 'Esa es la de hace diez años. «Had» es el pasado.'),
        si('Dos'),
        no('Tres', 'Una tercera aparecería con «will». ¿Hay alguna?'),
      ], 'Antes, ahora y después.'),
      23: q('«She worked there two years ago.» ¿Cuándo trabajó?', [
        no('Ahora', '«Ago» mira hacia atrás. ¿Puede ser ahora?'),
        si('Antes, en el pasado'),
        no('En el futuro', 'El futuro pide «will». Aquí el verbo termina en -ed.'),
      ], 'Palabras de tiempo que ayudan.'),
      25: q('«Ana lost the keys. Her brother found them.» ¿Qué es «them»?', [
        no('Ana y su hermano', '«Them» va después del verbo: recibe la acción. ¿Qué encontró el hermano?'),
        si('Las llaves'),
        no('El hermano', 'Él es quien encuentra, no lo encontrado. Y es uno solo.'),
      ], 'Palabras que apuntan atrás.'),
      27: {
        antes: [{ elige: '«The florist sells roses. She wraps them in paper.» ¿Quién es «she»?', opciones: [
          no('Las rosas', 'Las rosas no envuelven nada. «She» es una persona.'),
          si('La florista'),
          no('Una clienta', 'No se ha nombrado a ninguna clienta. Devuélvete a ver quién está en la oración.'),
        ], bien: 'Sigue la flecha hacia atrás.' }],
        despues: [{ vamos: 27, otra: 'Como en un chat de grupo: si alguien escribe «ella ya llegó», subes para ver de quién hablaban. El pronombre siempre apunta a algo de más arriba.' }],
      },
      28: q('«Sara has a cake and a knife. She cuts it.» ¿Qué es «it»?', [
        no('El cuchillo', 'Prueba: «Sara corta el cuchillo». ¿Tiene sentido?'),
        si('La torta'),
        no('Sara', 'Sara es «she», quien corta. «It» es lo cortado.'),
      ], 'Gana el que tiene sentido con el verbo.'),
      30: q('«The market is small. However, it is very busy.» ¿Qué anuncia «however»?', [
        no('Una razón', 'Una razón sería «because». Aquí lo segundo choca con lo primero.'),
        si('Un contraste'),
        no('Algo más del mismo lado', 'Para sumar está «also». Pequeño pero muy lleno: ¿suman o chocan?'),
      ], 'Palabras que unen ideas.'),
      32: q('Un párrafo empieza «However, the roof is broken». ¿Qué trabajo hace?', [
        no('Presenta a una persona', 'No aparece ningún nombre. Mira la palabra que lo abre.'),
        si('Cuenta un problema'),
        no('Cuenta un chiste', 'Un techo roto no es chiste. «However» prepara algo que complica.'),
      ], 'Cada párrafo tiene un trabajo.'),
      34: q('«I think the bread here is the best.» ¿Qué da esa oración?', [
        no('Un dato', 'Un dato se puede comprobar. ¿Se puede comprobar que es el mejor?'),
        si('Una opinión'),
        no('Un problema', 'No dice nada malo. Fíjate en «I think».'),
      ], 'Hora, opinión, problema o solución.'),
      36: q('«Put the carpet in the living room.» ¿Qué es «carpet»?', [
        no('Una carpeta', 'Se parecen, pero es un falso amigo. Va en el piso de la sala.'),
        si('Un tapete'),
        no('Un carro', 'Suena a «car», pero no cabe en la sala.'),
      ], 'Las palabras que engañan.'),
      38: {
        antes: [{ elige: '«You put food in it and it keeps it cold.» ¿Cuál es?', opciones: [
          no('Oven', 'También guarda comida, pero ¿la enfría o la calienta?'),
          no('Kitchen', 'La pista dice «in it» como una cosa. La cocina es un cuarto.'),
          si('Fridge'),
          no('Ice', 'Repite la idea de frío, pero no guardas la comida dentro del hielo.'),
        ], bien: 'Mira cómo decide cada detalle.' }],
        despues: [{ vamos: 38, otra: 'Es como buscar a alguien por varias señas: alto, con gafas y camiseta roja. Muchos tienen una seña; solo uno tiene las tres.' }],
      },
      39: { antes: [{ solo: 'cero', di: '«Checks» es revisar y «teeth», dientes. Busca la persona que trabaja solo con eso.' }] },
      40: q('«You need it to travel to another country. It has your photo.» ¿Cuál es?', [
        no('Photo', 'Repite una palabra de la pista: es la trampa. ¿Viajas con una foto suelta?'),
        no('Ticket', 'Sirve para viajar, pero ¿lleva tu foto?'),
        si('Passport'),
      ], 'Gana la que cumple todas las pistas.'),
      41: { pistas: ['Son dos pistas: da la hora y se lleva puesto.', 'El de la pared también da la hora, pero ¿lo llevas en el brazo?'] },
    },
    final: { elige: 'Para cerrar: «Pedro has sold fruit in the square for twenty years. He loves it.» ¿Qué es cierto?', opciones: [
      no('Pedro compra fruta en una plaza cuadrada', 'Revisa el verbo «sold»: ¿compra o vende? Y «square» en un pueblo...'),
      si('Pedro todavía vende fruta en la plaza y le encanta'),
      no('Pedro vendió fruta hace veinte años y ya no', '«Has sold... for» no dice que terminó. ¿Qué dice?'),
    ], bien: 'Bordes, palabras, tiempos y pronombres: ya lees un texto completo.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («ózor», «cástomer»): son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-base-1.js
// Clase con tutor de icf-en-base-1 (to be: am, is, are; pronombres, posesivos, negar y preguntar). Antes de cada explicación
// el estudiante predice; los errores son los de un hispanohablante (quitar el sujeto, «have» para la edad, «parents» = parientes).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-1'] = {
    saludo: 'Hoy vas a armar tus primeras oraciones en inglés: quién es quién, «am», «is» y «are», negar y preguntar. Yo pregunto primero y tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 15] },
    pasos: {
      0: q('En español decimos «soy Diego» sin nombrar a nadie más. ¿Crees que en inglés se puede decir solo «am Diego»?', [
        no('Sí, igual que en español', 'En español el «soy» ya te dice que eres tú. ¿El inglés cambia tanto el verbo según la persona?'),
        si('No, hay que decir quién: «I am Diego»'),
        no('Sí, pero solo en preguntas', 'Las preguntas no tienen nada especial aquí. Piensa en si el verbo inglés, solo, dice quién habla.'),
      ], 'Mira cómo se arma el saludo.'),
      1: q('En «Diego is happy», ¿cuál palabra dice de quién se habla?', [
        no('«happy»', 'Esa palabra cuenta cómo está alguien. Pregúntate: ¿quién está así?'),
        si('«Diego»'),
        no('«is»', 'Esa palabra une las otras dos, como un puente. ¿Qué hay al comienzo del puente?'),
      ], 'A eso se le llama sujeto. Mira.'),
      2: { antes: [{ solo: 'cero', di: 'Truco: el sujeto casi siempre va **al comienzo** de la oración en inglés, antes del verbo.' }] },
      3: q('Si «boy» es muchacho, ¿cómo crees que se dice «dos muchachos»?', [
        no('«two boy»', 'Con el número basta en algunos idiomas, pero en español decimos «muchachos». ¿El inglés marcará también el plural?'),
        si('«two boys»'),
        no('«two boyes»', 'Casi, pero la mayoría de palabras inglesas no agregan una «e» extra. Fíjate en cómo termina «boy».'),
      ]),
      4: q('«My parents are at home.» ¿Quiénes están en casa?', [
        no('Mis parientes: tíos, primos…', '«Parents» se parece a «parientes», pero es un falso amigo: suena igual y dice otra cosa. ¿Quiénes son los dos más cercanos?'),
        si('Mi mamá y mi papá'),
        no('Mis padrinos', 'No hay nada de bautizo aquí. Piensa en las dos personas que más te cuidan en la casa.'),
      ], 'Ojo con esa palabra. Mira la familia.'),
      5: { pistas: ['Una de las palabras es un falso amigo: no es lo que parece en español.', 'Piensa en quién te enseña en el colegio y en quién vive contigo.'] },
      7: q('Hablas de tu mamá y no quieres repetir «my mother». ¿Qué palabra usas?', [
        no('«he»', 'Esa palabra es para un hombre. ¿Tu mamá es hombre o mujer?'),
        no('«it»', 'Esa se usa para una cosa o un animal. Tu mamá es una persona.'),
        si('«she»'),
      ], 'Mira toda la familia de pronombres.'),
      8: { antes: [{ solo: 'cero', di: 'Hazte dos preguntas: ¿es una persona o varias? Si es una, ¿es hombre o mujer?' }] },
      10: {
        antes: [{ elige: '«Pablo and I» son Pablo y yo. ¿Qué pronombre los reemplaza?', opciones: [
          no('«they»', 'Esa palabra es para varios en los que tú no estás. ¿Estás tú en el grupo?'),
          si('«we»'),
          no('«he»', 'Pablo es uno, pero ahí también estás tú. ¿Cuántos son en total?'),
        ], bien: 'Mira las dos preguntas que lo deciden.' }],
        despues: [{ vamos: 10, otra: 'Piénsalo como una lista de asistencia: si en la foto estás tú con otros, es «we»; si estás mirando la foto de otros, es «they».' }],
      },
      11: q('«The book» es el libro. ¿Qué pronombre le toca a una sola cosa?', [
        no('«he», porque «libro» es masculino', 'En español los objetos tienen género, pero en inglés no. ¿Un libro es hombre?'),
        si('«it»'),
        no('«they»', 'Ese es para varios. ¿Cuántos libros hay?'),
      ]),
      12: { pistas: ['Para el lápiz piensa: ¿es persona o cosa?', 'Tus papás son dos personas: ¿cuál pronombre es para varios?'] },
      13: q('Para decir «tengo once años» en inglés, ¿qué verbo crees que se usa?', [
        no('«have», que es tener', 'En español la edad se «tiene», pero el inglés la dice como algo que eres. Piensa en «estoy» o «soy».'),
        si('El mismo verbo de ser o estar'),
        no('No lleva verbo', 'Toda oración en inglés necesita su verbo. ¿Cuál une a una persona con cómo es?'),
      ], 'En inglés la edad se «es». Mira.'),
      14: q('«I am at school today.» ¿Qué quiere decir?', [
        no('Soy del colegio hoy', 'El origen se dice con otra palabra, «from». Aquí «at» dice dónde estás.'),
        si('Estoy en el colegio hoy'),
        no('Voy al colegio hoy', 'No hay nada de moverse: «am» es ser o estar. ¿Dónde estás?'),
      ]),
      15: { pistas: ['«Years old» siempre habla de la edad, aunque no diga «have».'] },
      16: {
        antes: [{ elige: 'Con «I» va «am». ¿Qué forma crees que va con «she»?', opciones: [
          no('«am» también', 'Esa forma es solo para el yo. ¿Ella eres tú?'),
          si('«is»'),
          no('«are»', 'Esa es para varios. ¿Cuántas personas es «she»?'),
        ], bien: 'Mira la regla completa.' }],
        despues: [{ vamos: 16, otra: 'Como camisetas por talla: «am» es solo tuya, «is» le queda a uno solo que no eres tú, y «are» es la talla para el grupo (y para «you»).' }],
      },
      17: { antes: [{ solo: 'cero', di: 'Recuerda la regla: yo, am; una persona o cosa, is; varios, «you» y «we», are.' }] },
      18: q('«Andrés and Julia ___ friends.» ¿Qué va en el hueco?', [
        no('«is», porque Julia está pegada al hueco', 'El verbo no mira solo la palabra de al lado: mira todo el sujeto. ¿Cuántos son?'),
        si('«are»'),
        no('«am»', 'Esa forma solo va con «I». ¿Estás tú en la oración?'),
      ], 'Primero el sujeto, luego contar, luego elegir.'),
      19: q('«My new teacher ___ ready.» Son tres palabras antes del hueco. ¿Qué va?', [
        no('«are», porque son tres palabras', 'Cuenta personas, no palabras. ¿Cuántos profesores hay?'),
        si('«is»'),
        no('«am»', 'Esa forma es solo con «I». ¿Quién está listo?'),
      ], 'Un truco: cambia el sujeto largo por un pronombre.'),
      20: { pistas: ['Cambia cada sujeto por he, she, it, we o they.'] },
      21: q('«My sisters are tall.» ¿Cómo crees que cambia «tall» si son varias?', [
        no('Se vuelve «talls»', 'En español decimos «altas», pero en inglés las palabras que describen no se ponen en plural.'),
        no('Se vuelve «tallas», en femenino', 'El inglés no marca femenino en esas palabras. ¿Cambiará entonces?'),
        si('No cambia: sigue «tall»'),
      ]),
      22: q('Alguien es «talkative». Por la palabra «talk», que es hablar, ¿cómo es?', [
        no('Callado', 'Eso es lo contrario. Si «talk» es hablar, ¿alguien «talkative» habla poco o mucho?'),
        si('Conversador, habla mucho'),
        no('Mentiroso', 'No dice nada de mentir. Solo mira la raíz «talk».'),
      ]),
      23: { pistas: ['Busca primero quién es el sujeto: «we», «she», «he» o «I».'] },
      24: q('«Julia is a nurse. She is at work.» ¿Quién está en el trabajo?', [
        no('Otra persona nueva', 'El pronombre casi nunca trae a alguien nuevo: señala a alguien que ya se nombró. ¿A quién?'),
        si('Julia'),
        no('No se puede saber', 'Mira la oración anterior: ¿hay una mujer nombrada?'),
      ], 'El pronombre mira hacia atrás.'),
      25: {
        antes: [{ elige: 'En un texto hay un señor, dos amigas y tu hermana. Luego dice «They are at the park». ¿Quiénes?', opciones: [
          no('El señor y tu hermana', 'Podrían ser dos, sí, pero el texto no los juntó. ¿Quiénes venían ya de a dos?'),
          si('Las dos amigas'),
          no('Tu hermana', 'Ella es una sola. ¿Para cuántos es «they»?'),
        ], bien: 'Mira cómo se descarta.' }],
        despues: [{ vamos: 25, otra: 'Es como un juego de adivinar: cada pronombre es una pista. «He» deja solo hombres; «they», grupos. Tacha los que no cumplen.' }],
      },
      26: { pistas: ['«They» pide varios: ¿quiénes van juntos?', 'Entre la señora y Andrés, ¿quién es mujer?'] },
      27: q('El libro es de tu hermano. ¿Cómo dices «su libro» (el de él)?', [
        no('«her book»', 'Esa es para una dueña mujer. ¿Tu hermano es mujer?'),
        si('«his book»'),
        no('«he book»', '«He» es el que hace algo, no el dueño. Para dueño hay otra palabra.'),
      ]),
      28: q('«Laura\'s bag.» ¿Qué crees que quiere decir?', [
        no('Laura es una maleta', 'El apóstrofo con «s» aquí no es el verbo. Mira qué tiene Laura.'),
        si('La maleta de Laura'),
        no('Las maletas de Laura', 'La «s» va pegada a Laura, no a «bag». ¿Cuántas maletas hay?'),
      ], 'En español el dueño va al final; en inglés va primero.'),
      29: { pistas: ['La primera palabra de cada grupo es el dueño.'] },
      30: q('¿Dónde crees que va el «not» en «He is at school» para negarla?', [
        no('Antes de todo: «Not he is…»', 'En español decimos «no está», pegado al verbo. ¿Dónde está el verbo aquí?'),
        no('Antes del verbo: «He not is…»', 'Eso es pensar en español, «él no está». En inglés el «not» se pone del otro lado del verbo.'),
        si('Después del verbo: «He is not…»'),
      ]),
      31: { pistas: ['La negación puede estar escondida en «n\'t».'] },
      32: q('«Window» se parece a una palabra de computador. ¿Qué es en un salón?', [
        no('Una pantalla', 'En el computador se llama así por los recuadros. ¿Qué cosa del salón es un recuadro por donde miras afuera?'),
        si('Una ventana'),
        no('Un pupitre', 'El pupitre es «desk». Piensa en lo que deja entrar la luz.'),
      ]),
      33: q('Te presentan a alguien: «This is my coach.» ¿Qué quiere decir?', [
        no('Este es mi carro', 'Se parece a «coche», pero es un falso amigo. ¿Qué persona te entrena?'),
        si('Este es mi entrenador'),
        no('Esta es mi casa', '«This is» presenta, sí, pero «coach» no es un lugar. Piensa en deportes.'),
      ]),
      34: q('«My favourite subject is art.» ¿Qué es «subject» aquí?', [
        no('Sujeto', 'Se parece a «sujeto», pero aquí hablamos del colegio. ¿Qué tienes en el horario?'),
        si('Materia'),
        no('Profesor', 'El profesor es «teacher». ¿Qué hay en el horario además de personas?'),
      ]),
      35: q('«The room is full of books.» ¿Qué dice?', [
        no('El cuarto no tiene libros', '«Full» no es vacío. Piensa en un vaso «full»: ¿tiene poco o mucho?'),
        si('El cuarto está lleno de libros'),
        no('El cuarto es de libros', '«Of» aquí va con «full»: juntas dicen cómo está el cuarto. ¿Cómo está?'),
      ]),
      36: { pistas: ['Una de las palabras dice debajo, otra cerca y otra presenta a alguien.'] },
      37: q('En español preguntamos «¿Tú eres…?» solo con la entonación. ¿Cómo crees que pregunta el inglés?', [
        no('Igual, solo con el signo: «You are…?»', 'El inglés no se fía solo del tono. Algo cambia de lugar en la oración.'),
        si('Pone el verbo primero: «Are you…?»'),
        no('Agrega «question» al final', 'No hay palabra extra. Mira el orden de las que ya están.'),
      ]),
      38: { pistas: ['Las preguntas empiezan con «Is» o «Are».'] },
      39: { antes: [{ solo: 'cero', di: 'Si te preguntan con «you», respondes hablando de ti, con «I». Si preguntan por tu hermana, ella es «she».' }] },
      40: {
        antes: [{ elige: '«Is Diego tall?» Diego sí es alto. ¿Cuál es la respuesta corta?', opciones: [
          no('«Yes, Diego is tall»', 'Es correcta pero larga. La respuesta corta no repite el nombre ni la descripción.'),
          si('«Yes, he is»'),
          no('«Yes, he\'s»', 'Esa forma pegada no puede quedar sola al final. ¿Qué pasa con la respuesta con «yes»?'),
        ], bien: 'Mira cómo se arma.' }],
        despues: [{ vamos: 40, otra: 'Es como el eco de la pregunta: devuelves el mismo verbo con el pronombre, sin repetir todo lo demás.' }],
      },
      41: q('«___ Rosa and Elena nurses?» ¿Cómo empieza la pregunta?', [
        no('«Is», porque Rosa va primero', 'No mires solo a Rosa: el sujeto es todo. ¿Cuántas son?'),
        si('«Are»'),
        no('«Am»', 'Esa forma es solo para «I». ¿Te preguntan por ti?'),
      ]),
      42: { pistas: ['Si la pregunta es sobre ti, tu respuesta empieza con «I».', 'Tus amigos son varios: el pronombre es «they».'] },
      43: { pistas: ['La pregunta empieza con el verbo.'] },
      44: q('«He is» dicho rápido se pega. ¿Cómo crees que se escribe?', [
        no('«Hes»', 'Falta una marca que diga que se quitó una letra. ¿Qué signo usa el inglés para eso?'),
        si('«He\'s»'),
        no('«H\'is»', 'Se quita la primera letra del verbo, no del pronombre. ¿Cuál se pierde?'),
      ]),
      45: { pistas: ['El apóstrofo está donde había letras: ¿cuáles faltan?'] },
      46: q('Lees «Is he a doctor? No, he isn\'t. He is a baker.» ¿Cuál oración dice que NO es médico?', [
        no('«Is he a doctor?»', 'Esa solo pregunta; todavía no afirma ni niega nada.'),
        si('«No, he isn\'t»'),
        no('«He is a baker»', 'Esa cuenta qué es. Por lógica no es médico, pero no lo niega.'),
      ]),
      47: { pistas: ['Busca una respuesta con «no» y lee la pregunta de antes.'] },
      48: {
        antes: [{ elige: 'Una presentación tiene cuatro párrafos. ¿Dónde miras para saber de quién habla cada uno?', opciones: [
          no('Al final de cada párrafo', 'A veces sirve, pero lo usual es que la persona se presente apenas empieza. ¿Dónde?'),
          si('Al comienzo de cada párrafo'),
          no('Hay que traducir todo el párrafo', 'No hace falta tanto. Busca solo el nombre o la palabra de persona, y suele estar en un lugar fijo.'),
        ], bien: 'Mira una presentación.' }],
      },
      49: { pistas: ['Busca una palabra de persona o de animal en cada párrafo.'] },
      50: {
        antes: [{ elige: 'El texto dice: «Mr. Rojas is a driver. He is at home today.» ¿Qué pasa con «He is not at work today»?', opciones: [
          no('Está escrita en el texto', 'Busca esas palabras: ¿aparece «at work»?'),
          si('Se deduce de lo que dice'),
          no('No aparece, no se sabe', 'Piensa: si hoy está en casa, ¿puede estar trabajando fuera?'),
        ], bien: 'Mira las tres clases de frases.' }],
        despues: [{ vamos: 50, otra: 'Como un detective: lo escrito es la huella que ves; lo deducido sale de juntar huellas; lo que no aparece es un rumor sin prueba.' }],
      },
      51: q('«Elena has twins.» ¿Qué quiere decir?', [
        no('Elena es gemela', '«Has» no es ser: es tener. ¿Qué tiene Elena?'),
        si('Elena tiene gemelos'),
        no('Elena tiene dos hijos de edades distintas', 'Si nacieran en años distintos no serían gemelos. ¿Qué tienen de especial?'),
      ]),
      52: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿está escrita?, ¿sale de pensar con lo escrito?, ¿o nadie habló de eso?' }], pistas: ['Con cinco años, ¿es adulta o niña?'] },
      53: q('¿Cuál de estas está bien dicha?', [
        no('«I is ready»', 'Con «I» solo va una forma de «to be», y no es esa.'),
        no('«Is happy»', 'Falta algo que en español sí se puede quitar. ¿Quién está feliz?'),
        si('«I am ready»'),
      ]),
      54: q('¿Cuál pregunta está bien hecha?', [
        no('«Tomás is sad?»', 'Así solo cambias el tono. En inglés la pregunta reordena las palabras.'),
        si('«Is Tomás sad?»'),
        no('«Is sad Tomás?»', 'El verbo va primero, pero el sujeto debe venir enseguida, antes de lo que describe.'),
      ]),
      55: { pistas: ['Mira el verbo de cada una con su sujeto, y cómo se dice la edad.'] },
      56: q('«My parents ___ doctors.» A: are, B: is, C: am, D: be. ¿Cuál va?', [
        no('B: is', 'Esa forma es para una sola persona. ¿Cuántos son tus papás?'),
        si('A: are'),
        no('D: be', 'Esa es solo el nombre del verbo; en la oración cambia de forma.'),
      ]),
      57: { pistas: ['Cambia «your teacher» por un pronombre.'] },
      58: { pistas: ['Tus amigos son varios.'] },
    },
    final: { elige: 'Para cerrar: tu prima Sara tiene doce años y está en el parque. ¿Cuál oración está bien?', opciones: [
      no('«She has twelve years and is at the park»', 'En inglés la edad no se tiene. ¿Con qué verbo se dice?'),
      no('«Is twelve years old and at the park»', 'Falta quién. En inglés el sujeto no se puede quitar.'),
      si('«She is twelve years old and she is at the park»'),
    ], bien: 'Sujeto siempre, la forma justa de «to be» y la edad con ese verbo: ya tienes la base.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas: sirven para empezar, pero el sonido real conviene oírlo.',
  };
})();
;
//#archivo js/tutor-icf-en-base-2.js
// Clase con tutor de icf-en-base-2 (números, la hora, días, meses, on/at/in, horarios y precios). Los errores son los de un
// hispanohablante: confundir -teen con -ty, leer «half past» al revés, «in Monday» y días sin mayúscula.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-2'] = {
    saludo: 'Hoy vas a leer en inglés números, horas, días y precios, como en un aviso de verdad. Antes de cada explicación te pregunto qué crees tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 20, 21] },
    pasos: {
      0: q('Del 1 al 12, ¿crees que el inglés arma los números con piezas, como «dieci-séis», o cada uno tiene su palabra?', [
        no('Todos se arman con piezas', 'Incluso en español el once y el doce no se arman: tienen palabra propia. ¿Será distinto en inglés?'),
        si('Cada uno tiene su propia palabra'),
        no('Se dicen igual que en español', 'Algunos se parecen un poco, pero suenan muy distinto. Escucha «uán», «tu», «zri».'),
      ], 'Mira y escucha cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Recita despacio: one, two, three… y cuenta con los dedos hasta llegar a la palabra pedida.' }] },
      3: q('«Six» es seis. ¿Qué número crees que es «sixteen»?', [
        no('60', 'Las decenas tienen otra terminación. «Teen» suena parecido a «ten», diez: ¿seis más diez?'),
        si('16'),
        no('6', 'Algo se le añadió a «six». ¿Qué significa ese pedazo «teen»?'),
      ], 'El final «teen» es la clave. Mira.'),
      5: {
        antes: [{ elige: '«Four» es cuatro. ¿Cómo crees que se escribe cuarenta?', opciones: [
          no('«fourty», con la «u» de four', 'Es el error más común. Las decenas a veces cambian la palabra base. Mira con cuidado esta.'),
          si('«forty»'),
          no('«fourteen»', 'Esa termina en «teen»: es del 13 al 19. Las decenas tienen otra terminación.'),
        ], bien: 'Mira todas las decenas.' }],
        despues: [{ vamos: 5, otra: 'Piénsalo como apellidos: los «teen» son los hermanos menores, del 13 al 19; los «ty» son los grandes, que van de diez en diez.' }],
      },
      6: { pistas: ['Cuatro barras de diez.'] },
      7: q('«Thirteen» y «thirty» se parecen mucho. ¿Cuál es treinta?', [
        no('«thirteen»', 'Ese termina en «teen», como los del 13 al 19.'),
        si('«thirty»'),
        no('Las dos son treinta', 'Si fueran iguales no tendrían finales distintos. ¿Qué dice cada final?'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Fíjate solo en el final de cada palabra: «-teen» es del 13 al 19, «-ty» son decenas y sin nada es del 1 al 12.' }] },
      10: q('¿Cómo crees que se dice 23 en inglés?', [
        no('«three-twenty»', 'Esa es la forma del español antiguo o del alemán. En inglés, como en «veintitrés», ¿qué va primero?'),
        si('«twenty-three»'),
        no('«twenty and three»', 'Nada de «and» en medio. Las dos palabras se pegan con otra marca.'),
      ], 'Mira cómo se pegan.'),
      11: { pistas: ['«Sixty» son seis barras.', 'Luego «two»: ¿cuántos cuadritos sueltos?'] },
      13: q('En el reloj, «half» es la mitad. ¿Dónde está la aguja larga a la media hora?', [
        no('En el 12', 'En el 12 la hora está en punto: no ha pasado nada de la vuelta.'),
        no('En el 3', 'En el 3 va un cuarto de vuelta, no la mitad.'),
        si('En el 6'),
      ]),
      14: { pistas: ['«O\'clock» es en punto: la aguja larga arriba.'] },
      15: q('«Quarter past nine.» Si «quarter» es un cuarto y «past» es pasadas, ¿qué hora es?', [
        no('Las 9:45', 'Eso sería un cuarto «para» las diez. «Past» dice que ya pasó la hora: ¿cuánto?'),
        si('Las 9:15'),
        no('Las 9:25', 'Un cuarto de hora no son 25 minutos. ¿Cuánto es la cuarta parte de 60?'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'Pon primero la aguja corta en el 2. Luego la larga: «quarter» es un cuarto de vuelta.' }] },
      17: {
        antes: [{ elige: '«Quarter to five.» ¿Qué hora es?', opciones: [
          no('Las 5:15', 'Esa sería «quarter past five». «To» dice que todavía no llegas a las cinco.'),
          si('Las 4:45'),
          no('Las 5:45', 'Con «to» la hora nombrada aún no llega. ¿Son ya más de las cinco?'),
        ], bien: 'Mira «past» y «to».' }],
        despues: [{ vamos: 17, otra: 'Como un bus que va a la estación «five»: con «past» ya la dejó atrás; con «to» todavía le faltan unos minutos para llegar.' }],
      },
      18: { pistas: ['«Half» son treinta minutos; la hora es la que va después de «past».'] },
      19: { pistas: ['Todavía no son las ocho.', 'Faltan quince minutos: ¿dónde va la aguja larga?'] },
      20: q('«Wednesday» es miércoles. ¿Cómo crees que suena?', [
        no('«uéd-nes-dei», con todas las letras', 'El inglés a veces tiene letras que no se dicen. ¿Cuál podría estar muda?'),
        si('«uénsdei», sin la primera «d»'),
        no('«miércoles», igual que en español', 'Los días tienen nombres propios en inglés. Todos terminan en «day».'),
      ]),
      22: q('En español escribimos «el lunes» con minúscula. ¿Y en inglés «monday»?', [
        no('También con minúscula', 'En inglés días y meses se tratan como nombres propios. ¿Cómo se escriben los nombres?'),
        si('Con mayúscula: Monday'),
        no('Solo al comienzo de la oración', 'No depende del lugar: siempre se escribe igual, como un nombre de persona.'),
      ]),
      23: { pistas: ['Monday es el primero; cuenta hacia adelante.'] },
      24: q('«July» se escribe parecido a julio. ¿Cómo crees que suena?', [
        no('«júli»', 'Así lo leeríamos en español. La «y» final en inglés suena distinto.'),
        si('«yulái»'),
        no('«jóli»', 'Cambiaste la vocal. Mira la «u» y la «y» final.'),
      ]),
      26: q('¿Qué es «half past four»?', [
        no('Un día', 'Los días terminan en «day». ¿Esta palabra termina así?'),
        no('Un mes', 'No es uno de los doce nombres del calendario.'),
        si('Una hora'),
      ]),
      28: q('Un aviso dice «CLOSED». ¿Puedes entrar?', [
        no('Sí: se parece a «closet», un lugar', 'No tiene nada de armario. Piensa en «close the door»: ¿qué haces con la puerta?'),
        si('No: está cerrado'),
        no('Sí, solo los socios', 'No habla de quién: habla del estado del lugar.'),
      ]),
      29: q('En un club, «members» y «visitors». ¿Quiénes son los «visitors»?', [
        no('Los socios', 'Los socios son «members». ¿Quién llega de visita?'),
        si('Los visitantes'),
        no('Los vigilantes', 'Suena parecido, pero mira la raíz «visit»: visitar.'),
      ]),
      30: { pistas: ['Una habla de empezar y otra de un descanso largo del colegio.'] },
      31: {
        antes: [{ elige: '«Te veo ___ Friday.» ¿Qué palabra crees que va con un día?', opciones: [
          no('«in», como «en»', 'Traducir «el viernes» como «en viernes» engaña. El inglés usa una palabra fija para los días.'),
          si('«on»'),
          no('«at»', 'Esa se usa para la hora exacta del reloj. ¿El viernes es una hora?'),
        ], bien: 'Cada una tiene su terreno. Mira.' }],
        despues: [{ vamos: 31, otra: 'Piensa en tamaños: «at» es un punto (una hora), «on» es una hoja del calendario (un día) e «in» es una caja grande (un mes o una parte del día).' }],
      },
      32: { pistas: ['Sunday es día, August es mes y ten o\'clock es hora.'] },
      33: q('«I study ___ Monday to Friday.» ¿Qué va en el hueco?', [
        no('«on», porque viene un día', 'Hay un día, sí, pero mira más adelante: aparece «to». Juntas forman una pareja.'),
        si('«from»'),
        no('«of»', '«Of» es de pero no sirve para tiempos. Aquí es desde… hasta.'),
      ]),
      34: { pistas: ['April es un mes; «half past one» es una hora; y al final hay un «to».'] },
      35: q('Para la noche, ¿crees que se dice «in the night», igual que «in the morning»?', [
        no('Sí, igual que las otras partes', 'Mañana, tarde y anochecer van con «in», pero la noche es la excepción.'),
        si('No: se dice «at night»'),
        no('Se dice «on night»', '«On» es para días del calendario. La noche no es un día.'),
      ]),
      36: q('«Chess class is in the afternoon.» ¿Cuándo es la clase de ajedrez?', [
        no('Por la mañana', '«Morning» es la mañana; aquí dice otra cosa. ¿Qué viene después del mediodía?'),
        si('Por la tarde'),
        no('Por la noche', 'La noche es «night». «After noon» quiere decir después del mediodía.'),
      ]),
      37: { pistas: ['A.m. es antes del mediodía y p.m. después.'] },
      38: q('La boleta cuesta «fifteen thousand». ¿Cuánto es?', [
        no('Cincuenta mil', 'Cincuenta termina en «ty». ¿Cómo termina esta palabra?'),
        si('Quince mil'),
        no('Cinco mil', '«Five» sería cinco. Aquí hay un final extra.'),
      ]),
      39: { pistas: ['Mira el final: ¿-teen o -ty?'] },
      40: q('«The museum is free on Sunday.» ¿Qué crees que quiere decir «free»?', [
        no('Libre de gente, vacío', '«Free» puede ser libre, pero en un aviso de precios dice otra cosa. ¿Cuánto pagas?'),
        si('Gratis'),
        no('Cerrado', 'Cerrado es «closed». «Free» habla de dinero.'),
      ]),
      41: { pistas: ['Busca «players» y el verbo «pay».'] },
      42: q('Preguntan dónde queda la biblioteca y ningún párrafo dice un lugar. ¿Qué haces?', [
        no('Escojo el lugar más lógico', 'Lo lógico no es lo escrito. ¿El texto lo dijo?'),
        si('Digo que el texto no lo dice'),
        no('Tomo el párrafo con más palabras', 'El tamaño no responde. Busca la palabra clave: un lugar.'),
      ]),
      43: { pistas: ['Busca un día, un precio o unas edades.'] },
      44: q('¿Cuál está bien escrito?', [
        no('«in Friday»', 'Con un día va otra palabra. Piensa en la hoja del calendario.'),
        no('«on march»', 'Dos errores: los meses van con «in» y con mayúscula.'),
        si('«in March»'),
      ]),
      45: { pistas: ['Mes con in, hora con at, día con on.'] },
      46: q('Un aviso: «Open Monday to Friday, 8 a.m. to 4 p.m.» ¿Cuándo puedes ir?', [
        no('El sábado a las 10', 'Revisa primero los días: ¿el sábado está entre lunes y viernes?'),
        no('El viernes a las 6 p.m.', 'El día sirve, pero mira la hora: ¿a las seis de la tarde sigue abierto?'),
        si('El miércoles a las 9 a.m.'),
      ]),
      47: { pistas: ['Revisa el día y después «evening».'] },
      48: { pistas: ['«Half past» es y media de la hora que viene después.'] },
    },
    final: { elige: 'Para cerrar: «The pool is open on Saturday from half past seven to ten o\'clock.» ¿Cuándo puedes nadar?', opciones: [
      no('El sábado a las 6:30', 'Mira la hora: «half past seven» es después de las siete. ¿Ya abrió a las 6:30?'),
      no('El domingo a las 8', 'El aviso nombra un solo día con «on». ¿Es el domingo?'),
      si('El sábado a las 8'),
    ], bien: 'Día con «on», hora con «past» y «to», y leer el aviso entero: ya lees horarios.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas. En el inglés de Estados Unidos también se dice la hora con cifras, como «nine fifteen».',
  };
})();
;
//#archivo js/tutor-icf-en-base-3.js
// Clase con tutor de icf-en-base-3 (cosas, familia, casa y calle; a, an y plural; there is y there are; on, under, next to, in).
// Errores de hispanohablante: «library» = librería, «a apple», «there is three…», plural en «a keys».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-3'] = {
    saludo: 'Hoy vas a nombrar en inglés tu casa, tu familia y tu calle, y a decir qué hay y dónde está. Tú predices primero; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Ves una silla y quieres decir «esto es una silla». ¿Cuál suena bien?', [
        no('«This is chair»', 'En español dices «una silla», con su «una». ¿Falta algo así antes de «chair»?'),
        si('«This is a chair»'),
        no('«Is a chair this»', 'El sujeto va primero y el verbo después, como en las oraciones que ya viste.'),
      ], 'Mira las cosas de cada día.'),
      1: q('«Umbrella» suena «ambréla». ¿Qué es?', [
        no('Una sombra', 'Va por ahí, pero no es la sombra misma: es algo que llevas y abres cuando llueve.'),
        si('Un paraguas o una sombrilla'),
        no('Un abrigo', 'El abrigo se pone; esto se abre sobre la cabeza.'),
      ]),
      2: { pistas: ['Dos son partes de un cuarto: una para mirar afuera y otra que lo rodea.'] },
      3: q('«My grandfather lives with us.» ¿Quién vive con nosotros?', [
        no('Mi papá', 'Papá es «father». ¿Qué le agrega «grand»?'),
        si('Mi abuelo'),
        no('Mi tío', 'El tío es «uncle». «Grand» marca una generación más arriba.'),
      ]),
      4: { pistas: ['Busca la hermana y la abuela.'] },
      5: q('Para aprender muchas palabras nuevas, ¿qué crees que funciona mejor?', [
        no('Una lista larga en orden alfabético', 'El orden de letras no une las palabras por su sentido. ¿Qué las haría fáciles de recordar?'),
        si('Agruparlas por tema: familia, casa, calle'),
        no('Aprender solo las más largas', 'El tamaño no importa. Mejor que cada palabra tenga vecinas parecidas.'),
      ]),
      6: { pistas: ['Pregúntate: ¿persona, cuarto de la casa o lugar de la ciudad?'] },
      8: {
        antes: [{ elige: '«Bed» es cama y «room» es cuarto. ¿Qué crees que es «bedroom»?', opciones: [
          no('Una tienda de camas', 'No hay tienda aquí. Junta las dos piezas: cuarto de la cama.'),
          si('La habitación donde duermes'),
          no('La sala', 'La sala es para sentarse a charlar. ¿Dónde está la cama?'),
        ], bien: 'Muchos cuartos se arman así. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como armar con fichas: «bed» + «room» es el cuarto de la cama, «bath» + «room» el del baño. El nombre te dice para qué sirve.' }],
      },
      9: { pistas: ['La comida se prepara en un cuarto que empieza con «k».'] },
      11: {
        antes: [{ elige: 'Vas a la «library». ¿Qué haces allí?', opciones: [
          no('Compro libros', 'Es un falso amigo: suena a «librería», pero ahí no se vende. ¿Qué haces con los libros allí?'),
          si('Leo o presto libros'),
          no('Compro remedios', 'Los remedios se compran en «drugstore».'),
        ], bien: 'Ojo con esa. Mira la calle.' }],
        despues: [{ vamos: 11, otra: 'Truco para no caer: «library» se parece a «libre», y en la biblioteca los libros son libres, no cuestan. La que vende es «bookshop».' }],
      },
      12: { pistas: ['Una es de remedios, otra de pan, otra de libros y otra dice dónde.'] },
      13: q('¿En qué grupo va «garage»?', [
        no('Calle, porque guarda un carro', 'El carro es de afuera, pero el lugar donde se guarda, ¿de qué es parte?'),
        si('Casa'),
        no('Familia', 'Familia es para personas. ¿Es una persona?'),
      ]),
      14: { pistas: ['Primero piensa qué quiere decir cada una.'] },
      15: q('«My aunt is a nurse. ___ works at night.» ¿Qué pronombre va?', [
        no('«He»', 'Esa es para un hombre. ¿La tía es hombre?'),
        si('«She»'),
        no('«They»', 'Esa es para varios. ¿Cuántas tías hay?'),
      ]),
      16: { pistas: ['Uno pide varios, otro un hombre y otro una mujer.'] },
      17: q('¿Cuál crees que está bien: «a apple» o «an apple»?', [
        no('«a apple»', 'Dilo en voz alta: dos vocales seguidas chocan. El inglés pone algo para separarlas.'),
        si('«an apple»'),
        no('Las dos están bien', 'El inglés escoge según el sonido que viene. ¿Con qué sonido empieza «apple»?'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Lee cada palabra en voz alta: si empieza con sonido de vocal, a, e, i, o, u, va «an».' }] },
      19: q('Tienes tres cajas. «Box» termina en «x». ¿Cómo crees que se dice?', [
        no('«three box»', 'Con varias, la palabra cambia en inglés. ¿Qué le falta?'),
        no('«three boxs»', 'Casi. Intenta decir «boxs» en voz alta: se traba. Esa terminación necesita una letra más.'),
        si('«three boxes»'),
      ]),
      20: { pistas: ['«Orange» empieza con vocal.'] },
      21: q('En español «hay» sirve para uno o para varios. ¿Y en inglés?', [
        no('Una sola forma para todo', 'En inglés el verbo cambia con la cantidad, como «is» y «are».'),
        si('«There is» para uno y «there are» para varios'),
        no('Se dice «have», que es tener', '«Have» es tener, no haber. Es un error muy común al traducir palabra a palabra.'),
      ]),
      22: { pistas: ['Cuenta las cosas y mira si aparece «any».'] },
      23: {
        antes: [{ elige: '«___ four chairs in the kitchen.» ¿Qué va?', opciones: [
          no('«There is»', 'Esa forma va con una sola cosa. ¿Cuántas sillas hay?'),
          si('«There are»'),
          no('«It has»', 'Traducir «hay» como «tiene» suena a español. El inglés tiene una expresión fija para «hay».'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 23, otra: 'Piensa en un inventario: cuentas lo que hay. Si anotas un 1, «there is»; si anotas 2 o más, «there are»; si anotas 0, lleva «n\'t».' }],
      },
      24: { pistas: ['La última dice que no hay: lleva «n\'t».'] },
      25: q('El gato está metido en la caja. ¿Qué palabra usas?', [
        no('«on the box»', 'Esa es encima de la caja, sobre la tapa. ¿El gato está afuera o adentro?'),
        si('«in the box»'),
        no('«under the box»', 'Esa es debajo de la caja.'),
      ]),
      26: { antes: [{ solo: 'cero', di: '«Next to» son dos palabras que juntas quieren decir **al lado de**. Pon al gato junto a la silla, no encima.' }] },
      27: q('«The ball is under the car.» ¿Dónde está el balón?', [
        no('Encima del carro', 'Encima es «on». «Under» es lo contrario.'),
        si('Debajo del carro'),
        no('Dentro del carro', 'Dentro es «in». Piensa en «underground», bajo tierra.'),
      ]),
      28: { pistas: ['Mira las primeras palabras de cada línea.'] },
      29: q('«There ___ a small window in the bathroom.» ¿Qué va?', [
        no('«are»', 'Esa forma es para varias. ¿Cuántas ventanas hay?'),
        si('«is»'),
        no('«have»', '«There have» no existe para decir «hay».'),
      ]),
      30: { pistas: ['Cuenta las cosas y en la última busca dónde está.'] },
      31: q('El texto dice «The ball is under the piano». Alguien afirma «The ball is on the piano». ¿Es verdad?', [
        no('Sí: habla del mismo balón y del mismo piano', 'Que coincidan las cosas no basta. Compara la palabra que dice el lugar.'),
        si('No: cambia la palabra de lugar'),
        no('No se puede saber', 'El texto sí habla del balón. Compara palabra por palabra.'),
      ]),
      32: { pistas: ['Busca la oración del libro y mira su palabra de lugar.'] },
      33: q('«Nurse» es enfermera. ¿Dónde crees que suele trabajar?', [
        no('En un colegio', 'Puede haber enfermeras en un colegio, pero el lugar típico es otro. ¿Dónde están los enfermos?'),
        si('En un hospital'),
        no('En un restaurante', 'Allí trabaja el «cook». ¿Quién cuida a los enfermos?'),
      ]),
      34: { pistas: ['La palabra del oficio se parece a su lugar o a lo que hace.'] },
      35: {
        antes: [{ elige: 'El texto dice que tu tía es profesora en un colegio. ¿Qué pasa con «She works with students»?', opciones: [
          no('Está escrita', 'Busca esas palabras: ¿aparece «students»?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: una profesora en un colegio, ¿con quién trabaja?'),
        ], bien: 'Mira las tres clases.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: no te dijo que llueve, pero lo deduces. Si nada lo insinúa, simplemente no aparece.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si algo está «opposite» tu casa, está justo enfrente. Pregúntate: ¿eso queda cerca o lejos?' }] },
      37: q('Te preguntan qué trabajo tiene el tío. Un párrafo empieza «My uncle\'s job…». ¿Dónde buscas?', [
        no('En el primer párrafo, siempre', 'El primero suele presentar a quien escribe. ¿Qué palabra de la pregunta ves en otro comienzo?'),
        si('En el párrafo que empieza con «job»'),
        no('Hay que leer todo palabra por palabra', 'No hace falta. Los comienzos anuncian el tema: busca el que promete la respuesta.'),
      ]),
      38: { pistas: ['Un comienzo habla de la casa, otro de afuera y otro de quien escribe.'] },
      39: q('¿Cuál está bien escrita?', [
        no('«There is two beds»', 'Dos camas son varias. ¿Qué forma va con varias?'),
        no('«a keys»', 'La «a» es solo para una. ¿Cuántas llaves hay?'),
        si('«an apple»'),
      ]),
      40: { pistas: ['Revisa si es uno o son varios, y con qué letra empieza.'] },
      41: q('Definición: «a room where you cook». ¿Cuál es?', [
        no('bedroom', 'Ese es el cuarto de la cama. ¿Allí cocinas?'),
        no('garden', 'El jardín no es un cuarto: está afuera.'),
        si('kitchen'),
      ]),
      42: { pistas: ['«Ill» es enfermo.'] },
      43: { pistas: ['«In» es dentro.'] },
    },
    final: { elige: 'Para cerrar: en tu sala hay una lámpara al lado del sofá y dos gatos debajo. ¿Cuál lo dice bien?', opciones: [
      no('«There is a lamp next to the sofa and there is two cats on it»', 'Dos errores: los gatos son varios, y «on» sería encima. ¿Dónde están?'),
      si('«There is a lamp next to the sofa and there are two cats under it»'),
      no('«It has a lamp next to the sofa and two cat under it»', '«It has» traduce «tiene», no «hay», y dos gatos llevan plural.'),
    ], bien: 'Contar, la palabra de lugar justa y «a» o «an»: ya describes tu casa.' },
    nota: '«Drugstore» es más de Estados Unidos; en Inglaterra se dice «chemist». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-base-4.js
// Clase con tutor de icf-en-base-4 (verbos, órdenes, don't, can, must, letreros con No + -ing). Errores de hispanohablante:
// poner sujeto o «to» en la orden, confundir «can» con «can't», «mustn't» = no hace falta, y «No smoke».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-4'] = {
    saludo: 'Hoy vas a leer letreros y reglas en inglés: qué te mandan, qué te prohíben y qué te dejan hacer. Antes de cada explicación, adivina tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    pasos: {
      0: q('Un letrero dice «STOP». ¿Qué te pide?', [
        no('Que sigas rápido', 'Es al revés. Piensa en la señal roja de tránsito que tiene esa palabra.'),
        si('Que te detengas'),
        no('Que esperes tu turno en fila', 'Esperar en fila es otra palabra. Este pide algo más corto y directo.'),
      ], 'Mira otras acciones.'),
      1: { pistas: ['Dos son contrarios, como lo que haces con una puerta.'] },
      2: q('«Walk slowly» está en el pasillo de un hospital. ¿Qué te pide?', [
        no('Corre', 'Correr es «run». ¿Qué pide el «slowly», que suena a lento?'),
        si('Camina despacio'),
        no('Habla en voz baja', 'Hablar es «talk». Aquí se trata de los pies.'),
      ]),
      3: { pistas: ['Piensa en cuáles te mueven de un lugar a otro.'] },
      4: q('«Wear a uniform.» ¿Qué te piden?', [
        no('Lava el uniforme', 'Lavar es «wash». «Wear» tiene que ver con tu cuerpo.'),
        si('Usa uniforme puesto'),
        no('Trae el uniforme en la maleta', 'Traer es «bring». «Wear» es llevarlo encima.'),
      ]),
      5: q('En la piscina dice «Wear a helmet» en la zona de bicis. ¿Qué es un «helmet»?', [
        no('Un chaleco', 'Se usa para proteger, sí, pero en otra parte del cuerpo. ¿Qué protege una bici en una caída?'),
        si('Un casco'),
        no('Un guante', 'Los guantes son para las manos. Piensa en la cabeza.'),
      ]),
      6: { pistas: ['Uno se hace con la ropa y otro con un aparato.'] },
      7: q('En español decimos «cierra la ventana» sin «tú». ¿Cómo crees que es la orden en inglés?', [
        no('«You close the window»', 'Eso suena a describir lo que haces, no a ordenar. ¿Qué pasa si quitas el «you»?'),
        si('«Close the window»'),
        no('«To close the window»', 'El «to» es para el nombre del verbo, no para mandar.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'En una orden, la primera palabra es el verbo. Traduce solo esa y ya sabes qué te piden.' }] },
      9: q('«You must pay.» Comparada con «You can pay», ¿qué cambia?', [
        no('Nada: las dos son iguales', 'Una te deja escoger y la otra no. ¿Cuál suena a obligación?'),
        si('Con «must» no tienes opción'),
        no('Con «must» pagas menos', 'No dice nada del precio: habla de si es obligatorio o no.'),
      ]),
      10: { pistas: ['Busca la que te deja escoger.'] },
      11: q('Un letrero de piscina: «Pets are not allowed». ¿Quiénes no pueden entrar?', [
        no('Los niños', 'Los niños son «children». «Pets» son de otra especie.'),
        si('Las mascotas'),
        no('Los objetos de vidrio', 'El vidrio es «glass». «Pets» respiran y ladran.'),
      ]),
      12: { pistas: ['Una es una persona, otra un material, otra animales y otra sirve para secarse.'] },
      13: q('Para decir «no abras la puerta», ¿cuál crees que está bien?', [
        no('«No open the door»', 'Así se dice en español, pero en inglés la orden negativa necesita otra palabrita.'),
        si('«Don\'t open the door»'),
        no('«Open not the door»', 'Ese orden es raro hasta en inglés. La negación va al comienzo.'),
      ]),
      14: { pistas: ['Busca la palabra que niega al comienzo.'] },
      15: q('«Please don\'t sit here.» El «please» lo hace amable. ¿Te piden sentarte?', [
        no('Sí, porque dice «please»', '«Please» solo suaviza. Fíjate en lo que viene justo antes del verbo.'),
        si('No, te piden que no te sientes'),
        no('Solo si hay puesto', 'No pone condiciones. Mira la palabra que niega.'),
      ]),
      16: { pistas: ['Mira la primera palabra de cada aviso.'] },
      17: q('«You can\'t swim here.» ¿Qué dice?', [
        no('Puedes nadar aquí', 'Mira el final de «can»: hay un «n\'t» pegado. ¿Qué hace esa terminación?'),
        si('No puedes nadar aquí'),
        no('No sabes nadar', '«Can» puede hablar de habilidad, pero con «here» habla de un lugar. ¿Es permiso o no?'),
      ]),
      18: { pistas: ['Mira si hay «n\'t» y de quién se habla.'] },
      19: {
        antes: [{ elige: '«Visitors mustn\'t run.» ¿Qué quiere decir?', opciones: [
          no('No hace falta que corran', 'Es la trampa más común. «Mustn\'t» no quita la obligación: la vuelve otra cosa más fuerte.'),
          si('Está prohibido que corran'),
          no('Deben correr', 'Hay un «n\'t» pegado. ¿Qué hace la negación con el deber?'),
        ], bien: 'Mira las tres palabras juntas.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un semáforo: «must» es la flecha verde que te obliga a girar, «mustn\'t» es la luz roja y «can» es el paso libre si quieres.' }],
      },
      20: { pistas: ['Busca «must» sin terminación negativa.'] },
      21: {
        antes: [{ elige: '«The grass is green.» ¿Qué hace esta frase?', opciones: [
          no('Manda pisar el pasto', 'No empieza con un verbo de acción. ¿Te pide algo?'),
          no('Prohíbe pisar el pasto', 'No hay «Don\'t», «can\'t» ni «No». ¿Te frena?'),
          si('Solo informa cómo es el pasto'),
        ], bien: 'Cada frase hace una de cuatro cosas.' }],
        despues: [{ vamos: 21, otra: 'Como un portero: a veces te dice «pasa» (orden), «no pasas» (prohíbe), «puedes pasar si quieres» (permite) o solo «hoy hace frío» (informa).' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Busca la palabra que manda: un verbo al comienzo, «can», «can\'t» o nada de eso.' }] },
      23: q('Un letrero dice solo «Staff only». ¿Qué quiere decir?', [
        no('Solo hay un empleado', '«Only» no cuenta personas: limita quién puede hacer algo.'),
        si('Solo entra el personal'),
        no('El personal no puede entrar', 'No hay negación. «Only» deja entrar a unos y deja fuera a los demás.'),
      ]),
      24: { pistas: ['«Only» limita, «No» prohíbe y «please» pide.'] },
      25: q('¿Cuál crees que es el letrero correcto para prohibir fumar?', [
        no('«No smoke»', 'Casi. Con «No» el verbo cambia su terminación.'),
        si('«No smoking»'),
        no('«Don\'t smoking»', 'Con «Don\'t» el verbo va sin cambios. La terminación «ing» va con otra palabra.'),
      ]),
      26: { pistas: ['Quita «ing» y reconoce el verbo.'] },
      27: q('«Players must arrive early.» ¿Qué palabra manda aquí?', [
        no('«Players»', 'Esa dice a quién va la regla, no qué tipo de regla es.'),
        si('«must»'),
        no('«early»', 'Esa dice cuándo. Busca la palabra que obliga, permite o prohíbe.'),
      ]),
      28: { pistas: ['Empieza por la palabra que manda en cada letrero.'] },
      29: {
        antes: [{ elige: '«The door ___ be closed.» La puerta tiene que estar cerrada. ¿Qué va?', opciones: [
          no('«can»', 'Esa da permiso, como «si quieres». ¿La regla te deja escoger?'),
          si('«must»'),
          no('«don\'t»', 'Esa va al comienzo de una orden. Aquí ya hay sujeto: «The door».'),
        ], bien: 'Primero decide si permite, prohíbe u obliga.' }],
      },
      30: { pistas: ['Lee primero lo que va entre paréntesis: dice si permite, prohíbe u obliga.'] },
      31: q('Buscas lo que SÍ puedes hacer. ¿Cuál frase lo dice?', [
        no('«You can\'t eat here»', 'Mira el final de «can»: lleva algo pegado que la vuelve prohibición.'),
        si('«You can use the computers»'),
        no('«You must speak quietly»', 'Esa no te deja escoger: es obligación.'),
      ]),
      32: { pistas: ['Descarta la que niega y la que obliga.'] },
      33: q('Te preguntan si hay regla sobre los celulares, y ningún párrafo dice «phone». ¿Qué respondes?', [
        no('Que están prohibidos, como en casi todo lugar', 'Eso es lo que pasa en muchos sitios, no lo que dice el texto. ¿Está escrito?'),
        si('Que el texto no tiene esa regla'),
        no('Que están permitidos', 'Si no se habla de ellos, tampoco se permiten por escrito.'),
      ]),
      34: { pistas: ['Busca en cada párrafo una cosa que conozcas.'] },
      35: {
        antes: [{ elige: 'El texto dice: «The bakery is closed on Sunday.» ¿Qué pasa con «You can\'t buy bread there on Sunday»?', opciones: [
          no('Está escrito', 'Busca «buy» o «bread»: ¿aparecen?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: si está cerrada, ¿puedes comprar?'),
        ], bien: 'Mira las tres clases.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si el parque está cerrado, ¿se puede jugar en él? Esa es la que sale de pensar.' }] },
      37: q('¿Cuál está bien escrita?', [
        no('«You can to sit here»', 'Después de «can» sobra una palabrita. ¿Cuál?'),
        no('«You must to pay»', 'Igual que con «can»: después de «must» el verbo va solo.'),
        si('«You can sit here»'),
      ]),
      38: { pistas: ['Fíjate si sobra la palabra «to».'] },
      39: q('Un letrero dice «The film starts at 7». ¿Dónde lo verías?', [
        no('En un paradero de bus', 'Allí empiezan rutas, no películas.'),
        si('En un cine'),
        no('En un parque', 'En el parque no hay funciones. ¿Dónde se ve un «film»?'),
      ]),
      40: { pistas: ['¿Dónde te prestan libros?'] },
      41: { pistas: ['Fíjate en «n\'t» después de «must».'] },
    },
    final: { elige: 'Para cerrar: en el gimnasio hay tres letreros: «Wear sports shoes», «No eating» y «You can use the towels». ¿Qué dicen?', opciones: [
      no('Puedes usar tenis, puedes comer y debes usar toalla', 'Revisa cada palabra que manda: un verbo al comienzo no es opcional, y «No» no permite.'),
      si('Debes usar tenis, no se come y puedes usar toallas'),
      no('No uses tenis, come aquí y no toques las toallas', 'Ninguno de los tres lleva «Don\'t». Mira de nuevo cuál prohíbe.'),
    ], bien: 'Orden, prohibición y permiso: ya lees cualquier letrero.' },
    nota: '«Mustn\'t» es más de Inglaterra; en Estados Unidos se oye más «can\'t» o «don\'t» para prohibir.',
  };
})();
;
//#archivo js/tutor-icf-en-corto-1.js
// Clase con tutor de icf-en-corto-1 (mensajes cortos: quién escribe, para qué, los datos y el dato que cambia).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-1'] = {
    saludo: 'Hoy vas a leer notas, chats y correos cortos en inglés como si fueran tuyos: quién escribe, qué quiere y qué dato manda. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Te llega una nota pegada en la nevera. ¿Dónde buscas primero quién la escribió?', [
        no('En la primera palabra de arriba', 'Arriba suele ir a quién se le habla, como «Hola, mamá». ¿Quién escribe esa nota, la mamá?'),
        si('Abajo, en la firma'),
        no('En la oración más larga', 'La oración larga trae el recado, no el nombre de quien lo manda. ¿Dónde pones tu nombre en una carta?'),
      ], 'Una nota corta tiene tres partes. Mira.'),
      2: {
        antes: [{ elige: 'Un correo dice arriba «Dear Ms Gil» y abajo «Regards, Omar». ¿Quién escribe?', opciones: [
          no('Ms Gil', '«Dear» va antes del nombre de quien recibe, como «Querida» en una carta. ¿A quién le habla entonces?'),
          si('Omar'),
          no('No se puede saber', 'Sí se puede: el correo trae dos nombres, uno en cada punta. ¿Cuál punta es la de quien escribe?'),
        ], bien: 'Mira cómo saludo y firma te dicen quién es «I» y quién es «you».' }],
        despues: [{ vamos: 2, otra: 'Piensa en un sobre: el nombre de adelante es a quién le llega; el remitente, el que lo manda, va en otro lado. Saludo y firma hacen ese trabajo.' }],
      },
      3: { pistas: ['«I» siempre es quien escribe el mensaje.', 'Busca el nombre que va después de «Regards».'] },
      4: q('Alguien escribe «Could you lend me your notes?». ¿Para qué es el mensaje?', [
        no('Para avisar algo', 'Avisar es contar un dato, como «está cerrado». ¿Aquí te cuentan algo o te piden algo?'),
        si('Para pedir un favor'),
        no('Para agradecer', 'Agradecer es por algo que ya pasó, con «thanks». ¿Ya te prestaron algo?'),
      ], 'Casi todo mensaje corto quiere una de cuatro cosas.'),
      5: { antes: [{ solo: 'cero', di: 'Tres señales: «can you» o «could you» piden, «would you like» invita y un dato nuevo, como un cierre o un cambio, avisa.' }] },
      6: q('«Buy a cake at the new bakery, not at Luigi\'s. Remember: she doesn\'t eat sugar.» ¿Qué se entiende si unes los datos?', [
        no('Que en Luigi\'s ya no venden pasteles', 'El mensaje no dice nada de lo que venden allá. ¿Por qué otra razón querrías ir a otra panadería?'),
        no('Que el pastel es para quien escribe', 'Mira el «she»: el pastel es para otra persona. ¿Qué sabes de ella?'),
        si('Que la nueva tiene pastel sin azúcar'),
      ], 'Primero los datos sueltos, luego lo que dicen juntos.'),
      7: { pistas: ['¿Qué deja una noche entera de lluvia en un camino de tierra?', 'Van a pie y les piden botas: ¿qué hay en el camino?'] },
      8: {
        antes: [{ elige: '«The meeting is on Tuesday, not Monday.» Te preguntan el día de la reunión. ¿Qué respondes?', opciones: [
          no('Monday', 'Esa palabra va justo después de «not»: es la que se tacha. ¿Cuál queda en pie?'),
          si('Tuesday'),
          no('Los dos días', 'Una reunión no se hace dos veces. Una de las palabras está tachada por «not».'),
        ], bien: 'Mira las palabras que marcan el dato viejo.' }],
        despues: [{ vamos: 8, otra: 'Es como un tablero con una hora tachada a mano y otra escrita al lado: el bus sale a la que quedó sin tachar. «Not» e «instead of» son la raya.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«Instead of» es «en vez de»: lo que va después es lo que ya **no** va. Lo mismo pasa con «not».' }] },
      10: q('En el examen, una opción usa casi las mismas palabras del mensaje, pero cambia una sola. ¿Cómo la tratas?', [
        no('Es correcta: casi todo coincide', 'Un solo verbo cambia el sentido: traer no es comprar. ¿Pagarías por algo que te pidieron llevar?'),
        si('Es falsa: una palabra cambiada basta'),
        no('Depende de cuántas palabras coincidan', 'No se cuenta cuánto se parece; se mira si dice lo mismo. Una palabra puede voltearlo todo.'),
      ], 'Mira cómo se descartan una a una.'),
      11: { pistas: ['Busca el verbo «drive»: ¿quién lo hace?', '«Don\'t wait for dinner» te dice si Eva come en casa.'] },
    },
    final: { elige: 'Para cerrar: «Hi Sam, the party is at Paula\'s instead of my house. Could you bring ice? Lucy». ¿Qué es cierto?', opciones: [
      no('Lucy le pide a Sam ir a su casa', '«Instead of» tacha un lugar. ¿Cuál de los dos queda en pie?'),
      si('Sam debe llevar hielo a donde Paula'),
      no('Paula escribe para invitar a Sam', 'Mira la firma: ¿qué nombre va abajo?'),
      no('Sam debe comprar la fiesta en casa de Lucy', 'Mezcla el lugar viejo con un pedido que no está. «Bring» es traer, no comprar.'),
    ], bien: 'Firma, propósito, dato nuevo y opciones comparadas palabra por palabra: ya lees un mensaje corto.' },
    nota: 'Los mensajes del ejemplo son inventados y cortos; en la vida real a veces faltan saludo o firma y hay que mirar el contexto.',
  };
})();
;
//#archivo js/tutor-icf-en-corto-2.js
// Clase con tutor de icf-en-corto-2 (tema, idea principal y detalle; correct, wrong, doesn't say; palabra por el contexto).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-corto-2'] = {
    saludo: 'Hoy vas a decir de qué trata un texto corto en inglés y a no caer en las opciones que suenan ciertas pero no están. Yo pregunto, tú lees.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un texto cuenta que los vecinos siembran flores en la calle y que los niños riegan. Si lo dices en una frase, ¿cuál sería?', [
        no('Los niños riegan las flores', 'Eso pasa, sí, pero ¿y los vecinos que siembran? Esa frase deja por fuera parte del texto.'),
        si('Los vecinos cuidan un jardín nuevo'),
        no('Las flores necesitan agua', 'Eso lo sabes de la vida; el texto habla de unas personas y lo que hacen. ¿Quiénes son?'),
      ], 'Hay tres palabras para hablar de un texto. Mira.'),
      2: {
        antes: [{ elige: 'Un texto: Rosa hace juguetes, usa botellas viejas y ya hizo «300 toys». ¿Cuál es la idea principal?', opciones: [
          no('Rosa hizo 300 juguetes', 'Ese número es cierto, pero solo habla del último renglón. ¿Dice algo de las botellas?'),
          no('Las botellas contaminan', 'El texto no habla de contaminar. Quédate con lo que dicen los tres renglones.'),
          si('Una mujer convierte botellas en juguetes'),
        ], bien: 'Mira cómo cada renglón aporta y uno solo no basta.' }],
        despues: [{ vamos: 2, otra: 'Piensa en el título de una película: no cuenta una escena, sino de qué va toda. La idea principal es el título; un detalle, una escena.' }],
      },
      3: { pistas: ['Prueba cada opción con las tres oraciones: ¿sirve para todas?', 'Las pinturas y el mapa pasan dentro de un lugar. ¿Qué lugar y qué es hoy?'] },
      4: q('El texto dice «She has a small dog». Una opción dice «She has a big dog». ¿Qué marcas?', [
        no('Doesn\'t say: no habla de perros grandes', 'Sí habla del perro y de su tamaño. ¿Dice lo mismo o lo contrario?'),
        si('Wrong: el texto dice lo contrario'),
        no('Correct: sí tiene perro', 'Que tenga perro está bien, pero mira el tamaño. «Small» y «big» no son lo mismo.'),
      ], 'Hay una diferencia fina entre las dos marcas falsas.'),
      5: { antes: [{ solo: 'cero', di: 'Un truco: si puedes poner el dedo en la oración que lo dice, es «correct»; si la oración dice lo opuesto, «wrong»; si no hay oración, «doesn\'t say».' }] },
      6: q('«Two men could not lift the bag. It was very heavy.» ¿Qué será «heavy»?', [
        no('Grande', 'Algo grande puede ser liviano, como un globo. ¿Por qué dos hombres no pudieron levantarla?'),
        si('Pesada'),
        no('Cara', 'El precio no impide levantar algo. Fíjate en lo que intentaron hacer con la bolsa.'),
      ], 'Lo que rodea a una palabra la explica.'),
      8: {
        antes: [{ elige: 'Texto: «Coffee grows well in the mountains of Caldas». Opción: «Colombia sells coffee to other countries». ¿Qué haces con ella?', opciones: [
          no('La marco, porque es verdad', 'Puede ser verdad en la vida, pero ¿en qué parte del texto se habla de vender?'),
          si('La descarto: el texto no lo dice'),
          no('La marco: habla de café y de Colombia', 'Compartir el tema no basta. Busca la oración que lo dice: ¿la encuentras?'),
        ], bien: 'Mira la trampa más frecuente del examen.' }],
        despues: [{ vamos: 8, otra: 'Es como un juez: aunque sepa que alguien es culpable, solo decide con las pruebas del expediente. Tu expediente es el texto.' }],
      },
      9: { pistas: ['Dos opciones son ciertas sobre los búhos, pero mira si el texto las nombra.', 'Si cazan de noche, ¿cómo están de noche?'] },
      10: q('En el examen te preguntan de qué trata un texto. ¿Qué tipo de opción buscas?', [
        no('La que trae un número exacto del texto', 'Un número es un detalle: cubre un pedazo. La pregunta es por todo el texto.'),
        no('La que habla de algo más grande, como todo un país', 'Si va más allá del texto, ya no es su idea: es otra. ¿El texto habla de un país entero?'),
        si('La que cubre todo el texto, ni más ni menos'),
      ], 'Mira cómo caen las otras tres.'),
      11: { pistas: ['La historia tiene tres pasos: encontrar, arreglar y regalar.', 'La buena opción menciona los tres, no solo uno.'] },
      12: { antes: [{ solo: 'cero', di: 'Aquí la respuesta no está escrita: se arma uniendo dos datos. Llevaron diez sillas y la gente se sentó en el piso.' }] },
    },
    final: { elige: 'Para cerrar: «Tom planted a tree in 2010. Now birds live in it and children play under it.» ¿Cuál es la idea principal?', opciones: [
      no('Los árboles dan oxígeno', 'Verdad en la vida, pero no lo puedes señalar en el texto.'),
      no('Tom plantó el árbol en 2010', 'Es cierto, pero es un detalle. Te pedí lo que resume todo.'),
      si('Un árbol que sembró Tom hoy da vida al lugar'),
      no('Tom ya no vive cerca', 'Nada en el texto habla de dónde vive Tom. Sin oración que lo diga, no se marca.'),
    ], bien: 'Idea que cubre todo, detalle que es una parte y lo que no se señala no se marca: ya lees como en el examen.' },
    nota: 'En el examen las opciones vienen en inglés; aquí van en español para fijarse en la idea, no en traducir.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-1.js
// Clase con tutor de icf-en-dialogos-1 (preguntas y respuestas: palabra que pregunta, auxiliar que se repite, la hora y quién habla).
// Errores típicos de un hispanohablante: preguntar solo con el tono, «half past two» como 1:30, responder repitiendo palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-1'] = {
    saludo: 'Hoy vas a contestar en inglés como lo haría una persona de verdad: en el paradero, en el colegio, en la tienda. Antes de cada explicación, tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('Un compañero te pisa sin querer y dice «Sorry!». ¿Qué le respondes para tranquilizarlo?', [
        no('Excuse me', 'Esa se dice antes de pedir algo o pasar entre la gente. Él no te está pidiendo paso.'),
        si('Don\'t worry'),
        no('How are you?', 'Eso es un saludo. Él necesita saber que no pasa nada.'),
      ], 'Saludar, pedir paso y tranquilizar.'),
      2: q('Llueve y llegas con los zapatos «wet». ¿Cómo están?', [
        no('Secos', 'Secos es lo contrario. ¿Qué le hace la lluvia a tus zapatos?'),
        si('Mojados'),
        no('Nuevos', 'Nuevo es «new». «Wet» habla de agua.'),
      ], 'Las cosas de la historia.'),
      4: q('«I forgot my umbrella.» ¿Qué le pasó?', [
        no('Perdió la sombrilla en el bus', 'Perder es «lose». «Forgot» viene de «forget».'),
        si('Olvidó la sombrilla'),
        no('Encontró la sombrilla', 'Encontrar es «find». Aquí la sombrilla se quedó en casa.'),
      ], 'Lo que hace la gente de la historia.'),
      6: q('«The bus arrives at half past two.» ¿A qué hora llega?', [
        no('A la 1:30', 'Es la trampa de muchos: «half past» es media hora después, no antes.'),
        si('A las 2:30'),
        no('A las 2:00', 'Eso sería «two o\'clock». «Half past» le suma algo.'),
      ], 'La hora se dice distinto en inglés.'),
      8: q('¿Cómo preguntarías «¿te gusta el café?»?', [
        no('You like coffee?', 'En español la pregunta se hace con el tono. En inglés hace falta un verbo pequeño adelante.'),
        si('Do you like coffee?'),
        no('Like you coffee?', 'Cambiar el verbo de puesto solo sirve con «is», «are» o «can». Con los demás entra un ayudante.'),
      ], 'Así se arma una pregunta en inglés.'),
      10: q('«When is the party?» ¿Qué respuesta trae el dato pedido?', [
        no('At my house', 'Eso responde a «where». Esta pregunta pide otra clase de dato.'),
        si('On Friday'),
        no('Because it is my birthday', 'Eso es una razón, la respuesta de «why».'),
      ], 'La primera palabra dice qué dato se pide.'),
      13: q('«Can you swim?» ¿Cuál es la respuesta corta correcta?', [
        no('Yes, I do', '«Do» no estaba en la pregunta. ¿Qué verbo pequeño la abrió?'),
        no('Yes, you can', 'Te preguntan a ti: si respondes, hablas de ti mismo.'),
        si('Yes, I can'),
      ], 'El auxiliar de la pregunta vuelve.'),
      16: {
        antes: [{ elige: '«How long is the film?» ¿Qué dato te piden?', opciones: [
          no('Qué tan larga es la cinta, en metros', '«Long» es largo, pero con una película habla de tiempo, no de metros.'),
          si('Cuánto dura'),
          no('A qué hora empieza', 'La hora la pide «what time». «How long» es otra cosa.'),
        ], bien: 'Mira qué dato pide cada comienzo.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un formulario: cada casilla pide algo distinto (fecha, nombre, edad). La primera palabra de la pregunta te dice qué casilla llenar.' }],
      },
      18: q('«Why don\'t you stay for lunch?» ¿Qué es?', [
        no('Una pregunta por la razón', 'Empieza con «why», pero nadie espera un «because». ¿Te ofrecen algo?'),
        si('Una invitación'),
        no('Un pedido de ayuda', 'No te piden que hagas algo por ellos. Te ofrecen un plan.'),
      ], 'Invitar o pedir un favor.'),
      20: q('«"I\'m hungry," says Rosa. "Me too," answers Juan.» ¿Quién dice «Me too»?', [
        no('Rosa', 'Rosa habló primero. Mira el nombre pegado a la segunda frase.'),
        si('Juan'),
        no('Los dos', 'Cada frase tiene su verbo de decir y su nombre.'),
      ], 'Las comillas y quién habla.'),
      22: {
        antes: [{ elige: '«How much is the ticket?» ¿Cuál responde?', opciones: [
          no('The ticket is blue', 'Repite «ticket», pero ¿te dice cuánto cuesta?'),
          si('Twenty thousand pesos'),
          no('I have a ticket', 'Repite palabras y cuenta otra cosa. Te piden un precio.'),
        ], bien: 'Repetir no es responder.' }],
        despues: [{ vamos: 22, otra: 'Como cuando preguntas «¿a qué hora es el partido?» y te dicen «el partido es muy bueno». Usó tu palabra, pero no te dio lo que buscabas.' }],
      },
      25: q('«Camilo has a kite and a book. He flies it.» ¿Qué es «it»?', [
        no('El libro', 'Prueba: ¿un libro se hace volar?'),
        si('La cometa'),
        no('Camilo', 'Camilo es «he», el que actúa. «It» es lo que vuela.'),
      ], 'He, she e it reemplazan nombres.'),
      27: q('Pregunta: «Why can\'t Marta hear?». ¿Qué párrafo buscas?', [
        no('El que dice dónde está', 'Dónde está responde a «where». Esta pregunta pide un motivo.'),
        si('El que habla de ruido'),
        no('El que trae la hora', 'La hora responde a «when». «Why» busca una causa.'),
      ], 'Lee solo el comienzo de cada párrafo.'),
      29: q('«I am glad to see you.» ¿Qué palabra dice lo mismo que «glad»?', [
        no('Angry', 'Esa voltea la idea: estarías bravo de verlo.'),
        si('Happy'),
        no('Sad', 'Triste también voltea la idea. ¿Cómo te sientes al ver a un amigo?'),
      ], 'Prueba cada opción en la oración.'),
      31: q('Frase falsa: «The café is open». El texto dice «The café is closed on Sundays». ¿Sirve como prueba?', [
        no('No: no repite la palabra «open»', 'Para desmentir no hace falta repetir: hace falta decir lo contrario.'),
        si('Sí: dice lo contrario'),
        no('No: habla de otro tema', 'Habla del mismo café. Mira si trae la palabra opuesta.'),
      ], 'Muchas frases falsas son lo contrario.'),
      33: q('«Are you tired?» ¿Cuál está bien contestada?', [
        no('Yes, I do', 'La pregunta no empezó con «do». ¿Qué verbo la abrió y cómo se dice con «I»?'),
        si('Yes, I am'),
        no('Yes, I are', '«Are» va con «you». Con «I» ese verbo cambia de forma.'),
      ], 'Los tropiezos más comunes.'),
      34: { antes: [{ solo: 'cero', di: 'Ve diálogo por diálogo: subraya el **primer verbo** de la pregunta y mira si la respuesta lo repite.' }] },
      35: q('Te preguntan «What do you do?». ¿Qué te están preguntando?', [
        no('Qué estás haciendo ahora', 'Eso sería «What are you doing?». Esta pregunta va más allá del momento.'),
        si('En qué trabajas'),
        no('Qué vas a hacer mañana', 'No hay «will» ni «tomorrow». Esta es una pregunta de siempre.'),
      ], 'Preguntas que no se traducen palabra por palabra.'),
      37: q('«Is this seat free?» ¿Qué responderías tú?', [
        no('Yes, it costs nothing', '«Free» aquí no es gratis. ¿De qué está hablando alguien que quiere sentarse?'),
        si('Yes, sit down'),
        no('Yes, I am free on Saturday', 'Repite «free», pero habla de tu tiempo libre. Ella pregunta por la silla.'),
      ], 'Escoge lo que diría una persona de verdad.'),
      39: { pistas: ['«Why don\'t we...» no espera un «because».', 'Es un plan: se acepta o se dice que no.'] },
    },
    final: { elige: 'Para cerrar: en el paradero te preguntan «Does this bus go to the centre?». ¿Qué respondes?', opciones: [
      no('Yes, it goes', 'Casi: pero la respuesta corta repite el verbo pequeño de la pregunta.'),
      no('The bus is red', 'Repite «bus», pero no dice si va o no.'),
      si('Yes, it does'),
    ], bien: 'Primera palabra, auxiliar y respuesta natural: ya contestas como en una charla de verdad.' },
    nota: 'Se trabajan respuestas cortas y frases fijas. En una charla real hay más formas de contestar.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-2.js
// Clase con tutor de icf-en-dialogos-2 (cortesía: pedir, ofrecer, dar permiso, «Do you mind?», gracias, quejas y disculpas).
// Errores típicos de un hispanohablante: «Do you mind?» respondido con «yes» para dar permiso, «I'm afraid» como miedo, «please» ante unas gracias.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-2'] = {
    saludo: 'Hoy estás en una tienda de ropa y vas a hablar con **cortesía** en inglés: pedir, ofrecer, dar permiso y responder a unas gracias o a una queja. Tú apuestas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My shirt has a hole.» ¿Qué le pasa a la camisa?', [
        no('Tiene un color nuevo', 'Nada habla de colores. «Hole» es algo que no debería estar en la tela.'),
        si('Tiene un hueco'),
        no('Está completa', 'Si estuviera completa, no se quejaría. «Hole» es un problema.'),
      ], 'Las cosas y la gente de la tienda.'),
      2: q('«I didn\'t expect a gift.» ¿Qué quiere decir «expect»?', [
        no('Esperar en la fila', 'Esperar en fila es «wait». «Expect» es otra clase de espera: en la cabeza.'),
        si('Contar con que algo pase'),
        no('Explicar', 'Explicar es «explain». Este verbo se parece, pero habla de una sorpresa.'),
      ], 'Lo que hacen quien vende y quien compra.'),
      4: q('«These boots are expensive.» ¿Cómo son las botas?', [
        no('Baratas', 'Barato es «cheap». ¿Por qué alguien diría esto con cara de susto?'),
        si('Caras'),
        no('Grandes', 'El tamaño sería «big». «Expensive» habla del precio.'),
      ], 'Cómo está alguien o cómo es algo.'),
      6: q('Pisas sin querer a alguien en el bus. ¿Qué dices después?', [
        no('Excuse me', 'Esa se dice antes, para llamar la atención o pedir paso. Ya pisaste: ¿qué toca ahora?'),
        si('Sorry'),
        no('Thank you', 'No tienes nada que agradecer. Le hiciste daño a alguien.'),
      ], 'Cuatro palabras de cortesía.'),
      8: q('«Could you help me, please?» ¿Qué hace esta persona?', [
        no('Ofrece ayuda', 'Ofrecer sería «Would you like...?». Aquí ella necesita algo.'),
        si('Pide un favor'),
        no('Pide permiso', 'Pedir permiso es para algo que va a hacer ella. Aquí quiere que tú hagas algo.'),
      ], 'La cortesía tiene fórmulas fijas.'),
      11: {
        antes: [{ elige: '«Do you mind if I open the window?» Quieres dejarla. ¿Qué dices?', opciones: [
          no('Yes, I do', 'Mira la pregunta: «mind» es molestar. Si dices que sí, ¿qué estás diciendo?'),
          si('No, not at all'),
          no('Yes, please', 'Suena amable, pero con «mind» un «yes» dice que te molesta.'),
        ], bien: 'Esta es al revés de lo que parece.' }],
        despues: [{ vamos: 11, otra: 'Piensa en «¿te molesta si me siento?». Si quieres que se siente, respondes «no, para nada». En inglés pasa igual: la pregunta es por la molestia.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Recuerda: «mind» es molestar. Para **dar** permiso tienes que decir que **no** te molesta.' }] },
      13: q('«Can I get you a taxi?» ¿Quién va a hacer la acción?', [
        no('Tú: te piden que consigas el taxi', 'Fíjate en «I» y en «you»: ¿quién consigue y para quién?'),
        si('Quien habla: te ofrece conseguirlo'),
        no('El taxista', 'El taxista no habla aquí. Mira quién es «I».'),
      ], 'Quién hace la acción y qué busca la frase.'),
      15: q('«Can I sit here?» — «I\'m afraid it\'s taken.» ¿Puede sentarse?', [
        no('Sí, la persona solo tiene miedo', '«I\'m afraid» aquí no habla de miedo. Suaviza algo. Mira «it\'s taken».'),
        si('No: el puesto está ocupado'),
        no('Sí, pero con cuidado', 'Nada dice «con cuidado». «Taken» es que alguien ya lo tomó.'),
      ], 'Hay que leer la respuesta completa.'),
      17: q('Un cliente dice «Thank you so much!». ¿Qué respondes?', [
        no('Please', '«Please» sirve para pedir. Él te está dando las gracias.'),
        si('You\'re welcome'),
        no('That\'s all right', 'Esa es más para cuando alguien se disculpa. Aquí te agradecen.'),
      ], 'Escoge según lo que el otro siente.'),
      20: q('Tu amiga va a cantar en un escenario. ¿Qué le dices antes?', [
        no('Congratulations', 'Felicitar va después, cuando ya lo logró. Todavía no sube al escenario.'),
        si('Good luck'),
        no('My pleasure', 'Eso responde a unas gracias. Ella no te agradeció nada.'),
      ], 'Primero nombra la situación.'),
      22: q('Un párrafo empieza «Then a sad child came in». ¿Qué trabajo hace?', [
        no('Presenta el lugar', 'El lugar ya se presentó antes. Este trae algo que pasó.'),
        si('Cuenta un caso'),
        no('Cierra la historia', 'Un cierre trae la despedida. Este apenas empieza algo.'),
      ], 'Cada párrafo hace un trabajo.'),
      24: q('«He sang and whistled while he worked.» ¿Qué pasa con «estaba de buen ánimo»?', [
        no('Está escrito', 'Busca «good mood» en la oración: no está.'),
        si('Se deduce'),
        no('No aparece', 'Hay pistas fuertes: cantar y silbar. ¿Qué te dicen de su ánimo?'),
      ], 'Escrito, deducido o ausente.'),
      26: q('«The room is quiet.» ¿Qué palabra dice lo mismo?', [
        no('Quite', 'Se parece en la forma, pero «quite» es bastante. No te guíes por cómo se ve.'),
        si('Calm'),
        no('Loud', 'Esa es lo contrario: ruidoso.'),
      ], 'Por el sentido, no por el parecido.'),
      28: q('Frase falsa: «Ana pays in cash». El texto dice «Ana pays by card». ¿Qué detalle cambió?', [
        no('La persona', 'En las dos es Ana. Busca otra cosa.'),
        si('La forma de pagar'),
        no('El precio', 'No se habla de cuánto. Mira cómo paga.'),
      ], 'La frase falsa cambia un detalle.'),
      30: {
        antes: [{ elige: 'Te ofrecen «Some tea?». ¿Cuál es la respuesta correcta para aceptar?', opciones: [
          no('Yes, I like', 'Es la traducción de «sí, me gusta», pero aquí te ofrecen. ¿Qué fórmula acepta?'),
          si('Yes, please'),
          no('You\'re welcome', 'Esa responde a unas gracias. Aquí nadie te agradeció.'),
        ], bien: 'Estos son los tropiezos más comunes.' }],
        despues: [{ vamos: 30, otra: 'Cada situación tiene su llave, como las llaves de una casa: la de las gracias no abre la puerta de la disculpa, aunque se parezcan.' }],
      },
      32: q('«Shall I close the door?» ¿Quién la va a cerrar?', [
        no('Tú: te lo piden', 'Pedir sería «Could you...?». Aquí el «I» es quien habla.'),
        si('Quien pregunta: ofrece hacerlo'),
        no('Nadie: pregunta si se puede', 'Pedir permiso sería «Can I...?». «Shall I» suena a ofrecer.'),
      ], 'Misma puerta, distinto protagonista.'),
      34: q('«I\'m so sorry, I broke your glass.» ¿Qué respondes?', [
        no('You\'re welcome', 'Esa es para unas gracias. Aquí te piden perdón.'),
        si('Don\'t worry, it\'s OK'),
        no('Yes, you broke it', 'Repite «broke» y no calma a nadie. Ella necesita que la tranquilices.'),
      ], 'La trampa: una fórmula de otra situación.'),
      36: { pistas: ['Te piden un favor porque estás molestando.', 'Acepta y, como fuiste tú quien molestó, pide disculpas.'] },
    },
    final: { elige: 'Para cerrar: en la tienda un cliente pregunta «Do you mind if I try this jacket on?». ¿Qué respondes?', opciones: [
      no('Yes, I mind', 'Eso dice que te molesta: el cliente no se la podría medir.'),
      si('Of course not, go ahead'),
      no('Yes, please', 'Suena amable, pero con «mind» un «yes» niega el permiso.'),
    ], bien: 'Situación, quién actúa y su fórmula: ya hablas con cortesía.' },
    nota: 'Las fórmulas de cortesía cambian según el país y la confianza. Aquí van las más comunes y neutras.',
  };
})();
;
//#archivo js/tutor-icf-en-dialogos-3.js
// Clase con tutor de icf-en-dialogos-3 (reaccionar a sentimientos, planes con going to y will, estar de acuerdo y «so do I»).
// Errores típicos de un hispanohablante: «I am agree», «I'm boring» por aburrido, «I will to go», «so I am» copiado del español.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-dialogos-3'] = {
    saludo: 'Hoy tu curso organiza un viaje y vas a **reaccionar** en inglés: alegrarte, lamentar, proponer planes y decir si estás de acuerdo. Tú adivinas antes de ver.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('Para juntar plata, el curso hace una «fair». ¿Qué es?', [
        no('Algo justo', '«Fair» también es justo, pero aquí es un evento para juntar plata. ¿Dónde venden cosas los estudiantes?'),
        si('Una feria'),
        no('Una fiesta de cumpleaños', 'No celebran a nadie. Montan puestos y venden.'),
      ], 'Las cosas del paseo.'),
      2: q('En la reunión, Sara «suggested» ir al desierto. ¿Qué hizo?', [
        no('Sugirió que no fueran', '«Suggested» no niega nada. ¿Qué hace alguien que tira una idea en una reunión?'),
        si('Lo propuso'),
        no('Lo prohibió', 'Prohibir sería otra palabra. Ella está ofreciendo una idea.'),
      ], 'Los verbos para hacer planes.'),
      4: q('«I am disappointed with the trip.» ¿Cómo se siente?', [
        no('Emocionado', 'Emocionado es «excited». «Disappointed» llega cuando algo salió peor de lo esperado.'),
        si('Decepcionado'),
        no('Desapareció', 'Se parece a «disappear», pero habla de un sentimiento, no de irse.'),
      ], 'Más palabras de ánimo.'),
      6: q('«I have a test tomorrow and I didn\'t study.» ¿Cómo se siente?', [
        no('Happy', '¿Alguien está feliz con una prueba sin estudiar?'),
        si('Worried'),
        no('Tired', 'Cansado es por esfuerzo o sueño. Aquí lo que pesa es lo que viene mañana.'),
      ], 'Nombra lo que siente el otro.'),
      8: q('Tu amigo dice «My dog is ill». ¿Qué respondes?', [
        no('Congratulations!', 'Felicitar va con algo bueno. ¿Es buena esa noticia?'),
        si('I\'m sorry to hear that'),
        no('Sounds great!', 'Eso acepta un plan. Aquí nadie propone nada.'),
      ], 'La reacción va con el sentimiento.'),
      11: {
        antes: [{ elige: 'Un amigo dice «My bag is very heavy». ¿Qué le dices?', opciones: [
          no('What a pity', 'Lamentar sirve si ya no hay nada que hacer. Aquí puedes hacer algo por él.'),
          si('Let me help you'),
          no('Have a nice day', 'Eso se dice cuando alguien se va. Él tiene un problema ahora mismo.'),
        ], bien: 'Cada noticia tiene su reacción.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un buen amigo: si le cuentas algo triste, te acompaña; si ganaste algo, te abraza; si cargas mucho, te ayuda; si te vas, te dice «que te vaya bien».' }],
      },
      13: q('«Hugo was nervous before the play. Ana told him a joke. After that, he felt calm.» ¿Qué oración prueba el cambio?', [
        no('Ana told him a joke', 'Es lo que pasó, pero no dice cómo se sintió él.'),
        si('After that, he felt calm'),
        no('Hugo was nervous before the play', 'Eso es cómo estaba antes. Buscas el sentimiento nuevo.'),
      ], 'Antes, después y la prueba.'),
      15: q('«I\'m going to visit my aunt on Sunday.» ¿Qué es?', [
        no('Una promesa del momento', 'Una promesa nace ahí mismo, con «will». Esta suena a algo pensado antes.'),
        si('Un plan ya decidido'),
        no('Una sugerencia', 'Sugerir sería «what about...». Aquí no le pregunta a nadie.'),
      ], 'Planes y promesas.'),
      18: q('«On Monday we chose the songs. Tomorrow we will sing.» ¿Qué ya pasó?', [
        no('Cantar', 'Fíjate en «will»: eso todavía no llega.'),
        si('Escoger las canciones'),
        no('Las dos cosas', 'Una lleva pasado y la otra futuro. Mira los verbos.'),
      ], 'Cada hecho tiene su momento.'),
      20: q('Tu amigo dice «I love pizza». Tú también. ¿Qué dices?', [
        no('So I am', 'Se parece al «yo también» del español, pero en inglés el orden y el verbo cambian. ¿Qué verbo usó él?'),
        si('So do I'),
        no('Neither do I', 'Esa es para cuando la frase niega. Él dice que le encanta.'),
      ], 'De acuerdo o prefiero otra cosa.'),
      22: q('Proponen pizza. Alguien dice «I\'d prefer chicken». ¿Apoya?', [
        no('Sí, porque también habla de comida', 'Hablar del mismo tema no es apoyar. ¿Seguiría con la pizza?'),
        si('No: propone otra cosa'),
        no('Sí, porque es amable', 'Puede ser amable y aun así no estar de acuerdo. Mira lo que prefiere.'),
      ], 'Apoya o prefiere otra cosa.'),
      24: q('«"Let\'s paint it yellow," suggested Iris. "No way," replied Beto.» ¿De quién es la idea del amarillo?', [
        no('De Beto', 'Beto respondió. Mira quién «suggested».'),
        si('De Iris'),
        no('De los dos', 'Uno propone y el otro se niega. No es de ambos.'),
      ], 'El nombre va pegado al verbo de decir.'),
      26: q('«She was scared of the dog.» ¿Qué palabra dice lo mismo que «scared»?', [
        no('Proud', 'Orgulloso es otro sentimiento. ¿Qué sientes frente a un perro bravo?'),
        si('Afraid'),
        no('Happy', 'Eso es lo contrario de lo que se siente con un perro que asusta.'),
      ], 'El sentimiento con otras palabras.'),
      28: q('Frase falsa: «They travel by boat». El texto dice «They go by train». ¿Qué detalle cambió?', [
        no('El día', 'No se habla de días en esas dos frases. Mira cómo viajan.'),
        si('El transporte'),
        no('Quiénes viajan', 'En las dos son «they». El cambio está en otra parte.'),
      ], 'La falsa cambia un detalle.'),
      30: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I am agree with you', 'En español decimos «estoy de acuerdo», pero en inglés «agree» ya es el verbo: sobra algo.'),
          no('I\'m boring in this class', 'Así dirías que tú aburres a los demás. ¿Es eso lo que quieres decir?'),
          si('I agree with you'),
        ], bien: 'Los tropiezos más comunes al reaccionar.' }],
        despues: [{ vamos: 30, otra: 'Con «boring» y «bored» piensa en una película: la película es la que aburre (-ing) y tú eres quien se aburre (-ed).' }],
      },
      31: { antes: [{ solo: 'cero', di: 'Truco: después de «will» y de «I\'d rather» el verbo va **solo**, sin nada en medio.' }] },
      32: q('Alguien dice «I can swim». Tú también. ¿Qué dices?', [
        no('So do I', 'El «do» copia otro verbo. ¿Qué verbo pequeño usó él?'),
        si('So can I'),
        no('Me can too', 'No existe así. «Yo también» en inglés repite el verbo pequeño de la otra persona.'),
      ], 'El auxiliar justo.'),
      33: { pistas: ['Mira el verbo pequeño de la frase: «I\'m» esconde uno.', 'Empieza por «So», luego ese verbo y al final «I».'] },
      34: q('«I lost my job yesterday.» ¿Qué respuesta es natural?', [
        no('Congratulations!', 'Felicitar va con logros. ¿Perder el trabajo es un logro?'),
        no('Sounds great!', 'Eso acepta un plan. Aquí te cuentan una mala noticia.'),
        si('Oh no, I\'m so sorry'),
      ], 'La emoción de quien habla manda.'),
    },
    final: { elige: 'Para cerrar: «I\'m not going to the party. I\'m too tired.» Tú tampoco irás. ¿Qué dices?', opciones: [
      no('So am I', 'Esa sirve si la frase dice que sí. Mira el «not».'),
      no('Congratulations!', 'No hay ningún logro. Él te cuenta que está cansado.'),
      si('Neither am I'),
    ], bien: 'Emoción, plan y auxiliar: ya reaccionas como alguien que escucha.' },
    nota: 'Las reacciones son las más comunes. En una charla real hay muchas otras formas de alegrarse o lamentar.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-1.js
// Clase con tutor de icf-en-gramatica-1 (los tiempos: pasado, presente perfecto con since y for, was -ing, futuro y if).
// Errores típicos de un hispanohablante: «I have seen him yesterday», «has went», «if it will rain», «since ten years».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-1'] = {
    saludo: 'Hoy vas a leer el verbo como un reloj: si ya terminó, si estaba pasando, si llega hasta hoy o si todavía viene. Yo te pregunto primero y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«I will cook tonight.» ¿Cuándo cocina?', [
        no('Ayer', 'Para ayer el verbo llevaría -ed. ¿Qué palabra va antes de «cook»?'),
        no('Ahora mismo', 'Para «ahora mismo» haría falta «am» y -ing. Aquí hay otra palabra adelante.'),
        si('Más tarde, en el futuro'),
      ], 'El verbo cuenta cuándo pasa.'),
      2: q('«My grandfather has an old blanket.» ¿Qué tiene el abuelo?', [
        no('Una cobija blanca', '«Blanket» suena a blanco, pero es un falso amigo. ¿Con qué te tapas en la noche?'),
        si('Una cobija vieja'),
        no('Un banco viejo', 'Banco sería «bench» o «bank». «Blanket» es para dormir.'),
      ], 'La gente y las cosas de las historias.'),
      3: q('«We stayed together.» ¿Qué quiere decir «together»?', [
        no('Todo el día', 'No habla de cuánto tiempo. Habla de con quién.'),
        si('Juntos'),
        no('Al otro lado', 'Al otro lado sería separados. «Together» es lo contrario.'),
      ], 'Cómo es algo y cómo pasa.'),
      5: q('«Find» es encontrar. ¿Cómo crees que se dice «encontró»?', [
        no('Finded', 'Este verbo no sigue la regla de -ed. Cambia por dentro.'),
        si('Found'),
        no('Fond', 'Cerca, pero le falta una letra. Piensa en la oficina de objetos perdidos: «lost and…».'),
      ], 'Algunos verbos cambian en el pasado.'),
      6: q('«Please turn off the light.» ¿Qué te piden?', [
        no('Prender la luz', 'Prender es «turn on». «Off» es lo contrario.'),
        si('Apagar la luz'),
        no('Mover la lámpara', '«Turn» sí es girar, pero con «off» cambia el sentido. ¿Qué haces con el interruptor?'),
      ], 'Los demás verbos de las historias.'),
      8: q('«Yesterday I ___ to school.» El verbo es «walk». ¿Qué va?', [
        no('walk', 'Así es de hoy o de siempre. «Yesterday» pide que el verbo cambie.'),
        si('walked'),
        no('will walk', '«Will» mira hacia adelante, pero ayer ya pasó.'),
      ], 'El mismo verbo cambia con el día.'),
      10: q('«The ticket cost ten dollars.» ¿Es de hoy o ya pasó?', [
        no('De hoy, porque no lleva -ed', '«Cost» no cambia en pasado. Para hoy, con «ticket», ¿qué le faltaría al verbo?'),
        si('Ya pasó'),
        no('Es futuro', 'No hay «will». El futuro siempre lo anuncia una palabra.'),
      ], 'Mira solo el verbo.'),
      12: {
        antes: [{ elige: '«I ___ in Medellín since 2015.» Sigues viviendo allá. ¿Qué va?', opciones: [
          no('lived', 'Así la acción terminó. «Since» dice que llega hasta hoy.'),
          si('have lived'),
          no('live', 'En español decimos «vivo aquí desde 2015», pero en inglés «since» pide otra forma.'),
        ], bien: 'Mira cómo la palabra de tiempo escoge el verbo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un puente: «in 2015» es una isla en el pasado; «since 2015» es un puente que sale de ahí y llega hasta tus pies, hoy.' }],
      },
      14: q('«She ___ eaten.» ¿Qué va?', [
        no('have', 'Con «she», una sola persona, la forma cambia. ¿Qué pasa con «have» y la -s?'),
        si('has'),
        no('is', '«Is» va con -ing o con la pasiva. Con «eaten» va otro ayudante.'),
      ], 'Have, has y el participio.'),
      16: q('«Rosa has studied English for two months.» ¿Sigue estudiando?', [
        no('No, ya terminó', 'Si hubiera terminado, sería «studied» solo. Mira el «has».'),
        si('Sí, llega hasta hoy'),
        no('Todavía no empieza', 'Ya lleva dos meses. Algo ya pasó.'),
      ], '¿Terminó o sigue?'),
      18: {
        antes: [{ elige: '«I ___ dinner when the phone rang.» ¿Qué va?', opciones: [
          no('cooked', 'Así sonaría como si cocinaras después de la llamada. Buscas lo que estaba pasando.'),
          si('was cooking'),
          no('am cooking', 'Es una historia de antes: el teléfono «rang». ¿Va un ayudante de hoy?'),
        ], bien: 'Acción larga y acción corta.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una película: la acción larga es el fondo que corre (alguien cocinando) y la corta es el golpe que la interrumpe (suena el teléfono).' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Dos preguntas: ¿es la acción **larga** o la que interrumpe? ¿El sujeto es **uno** o son **varios**?' }] },
      20: q('Miras el cielo negro y crees que va a llover. ¿Qué dices?', [
        no('It is raining', 'Con -ing sería que ya está lloviendo o es algo fijado. Aquí solo lo crees.'),
        si('It will rain'),
        no('It rains', 'Eso es de siempre, como una costumbre. Tú hablas de lo que viene.'),
      ], 'Varias maneras de hablar del futuro.'),
      21: { pistas: ['Mira en qué mitad está el hueco: la del «if».', 'Esa mitad va en presente, como en español: «si recoges...».'] },
      22: q('«I won\'t be late.» ¿Qué dice?', [
        no('No quiero llegar tarde', '«Won\'t» no es «want». Es la negación del futuro.'),
        si('No llegaré tarde'),
        no('No llegué tarde', 'Para el pasado haría falta «wasn\'t». Esta mira hacia adelante.'),
      ], 'El futuro también se niega.'),
      24: q('«She was singing.» ¿Qué cuenta?', [
        no('Una acción terminada', 'Terminada sería «sang». Aquí hay «was» con -ing.'),
        si('Una acción que estaba en curso'),
        no('Algo que llega hasta hoy', 'Lo que llega hasta hoy lleva «has» o «have».'),
      ], 'El ayudante dice el tiempo.'),
      26: q('«Iván buys an apple. He washes it.» ¿Qué es «it»?', [
        no('Iván', 'Iván es «he», el que lava. «It» es lo lavado.'),
        si('La manzana'),
        no('El agua', 'No se habla de agua. ¿Qué cosa compró Iván?'),
      ], 'Pronombres que evitan repetir.'),
      28: q('«I don\'t live there any more.» ¿Qué dice?', [
        no('Vivo allí más tiempo', '«More» suena a más, pero con «not any» cambia todo. ¿Sigue viviendo allí?'),
        si('Ya no vivo allí'),
        no('Nunca he vivido allí', 'Nunca sería «never». Esta dice que antes sí.'),
      ], 'Decir lo mismo con otras palabras.'),
      30: q('«As a child she planted a tree. Yesterday she saw it again.» ¿Qué pasó primero?', [
        no('Verlo otra vez', '«Yesterday» está cerca de hoy. «As a child» queda mucho más atrás.'),
        si('Sembrarlo'),
        no('No se puede saber', 'Las palabras de tiempo lo dicen. ¿Cuál queda más lejos de hoy?'),
      ], 'Edades, años y palabras de tiempo.'),
      32: q('Frase falsa: «The shop opens at seven». ¿Qué oración del texto buscas?', [
        no('La que dice qué vende la tienda', 'Eso es otro tema. La frase falsa habla de una hora.'),
        si('La que dice a qué hora abre'),
        no('Cualquiera que diga «seven»', 'Si dijera «seven», le daría la razón. Buscas la que cuenta otra cosa.'),
      ], 'La oración que desmiente.'),
      34: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I have seen him yesterday', '«Yesterday» cierra el momento. ¿Va con algo que llega hasta hoy?'),
          no('She has went home', 'Después de «has» va la tercera forma. «Went» es la segunda.'),
          si('I saw him yesterday'),
        ], bien: 'Los tropiezos más comunes.' }],
        despues: [{ vamos: 34, otra: 'Piensa en una caja cerrada con fecha: «yesterday», «last year» o «in 2010» la cierran. Si la caja está cerrada, no la puedes conectar con hoy.' }],
      },
      36: q('Son las doce y tu hermano sigue durmiendo. ¿Qué palabra usas?', [
        no('Already', 'Esa dice que algo pasó antes de lo esperado. Él no ha hecho nada todavía.'),
        si('Still'),
        no('Yet', '«Yet» va sobre todo al final de preguntas y negaciones. Aquí la acción sigue.'),
      ], 'Formas casi iguales.'),
      38: q('«When he was twenty, he ___ a doctor.» ¿Qué forma de «become» va?', [
        no('has become', 'Llega hasta hoy, pero «when he was twenty» es un momento cerrado.'),
        si('became'),
        no('becoming', 'Le falta un ayudante y no está en pasado.'),
      ], 'La palabra de tiempo decide.'),
      40: { pistas: ['«For years» une el pasado con hoy.', '«Nobody» cuenta como uno solo, igual que «she».'] },
    },
    final: { elige: 'Para cerrar: «My cousin ___ in Cali for five years, and he still lives there.» ¿Qué va?', opciones: [
      no('lived', 'Así sonaría a que ya se fue. Pero «still lives» dice otra cosa.'),
      no('is living since', 'Copia el español «vive desde», pero en inglés el puente hasta hoy se arma con otro ayudante.'),
      si('has lived'),
    ], bien: 'Terminó, estaba pasando, llega hasta hoy o viene: ya lees el reloj del verbo.' },
    nota: 'Se trabajan los tiempos más comunes. Hay otros, como «had done» o «will have done», que no entran en esta lección.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-2.js
// Clase con tutor de icf-en-gramatica-2 (palabras pequeñas: lugar, tiempo, cantidad, conectores, pronombres y cómo se preguntan).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: traducir palabra por palabra.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-2'] = {
    saludo: 'Hoy vas con las palabras pequeñas del inglés: in, on, for, much, so, them… Son cortas, pero cambian todo. Yo pregunto antes y tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('En una finca de café: «The coffee plants grow in the shade of banana trees.» ¿Qué será «shade»?', [
        no('Sol', 'Piensa en un árbol de banano con sus hojas grandes: ¿qué hay debajo de ellas cuando el día está brillante?'),
        si('Sombra'),
        no('Sede', 'Se parece un poco en las letras, pero en una finca no hay oficinas bajo los bananos. Mira dónde crecen las matas.'),
      ], 'Vamos con las cosas de la finca.'),
      1: q('Un letrero dice «Visitors: bring a hat and comfortable shoes». ¿A quién le habla?', [
        no('A los trabajadores de la finca', 'Ellos ya viven ahí. ¿Quién llega de afuera y necesita que le digan qué traer?'),
        si('A la gente que viene a conocer la finca'),
        no('A los vendedores de sombreros', '«Hat» aparece en el letrero, pero como algo que se trae. ¿Quién lo trae?'),
      ], 'Ahora las palabras de quienes visitan.'),
      3: q('«After the harvest, they dry the beans in the sun.» ¿Qué hacen con los granos?', [
        no('Los riegan', 'Al sol no se riega nada; el sol hace lo contrario con lo mojado. ¿Qué le pasa a la ropa al sol?'),
        si('Los secan'),
        no('Los venden', 'Vender es otro verbo, «sell». Aquí el sol tiene un trabajo. ¿Cuál?'),
      ], 'Los verbos que vas a encontrar en el texto.'),
      5: q('«This coffee is very bitter: add some sugar.» ¿Cómo es el café?', [
        no('Dulce', 'Si ya fuera dulce, ¿para qué echarle azúcar?'),
        si('Amargo'),
        no('Barato', 'El precio no se arregla con azúcar. ¿Qué arregla el azúcar en un café?'),
      ], 'Palabras de cómo, cuándo y cuánto.'),
      6: q('«Most people drink coffee in the morning.» ¿Qué dice «most people»?', [
        no('Toda la gente', '«All» sería toda. ¿Conoces a alguien que no tome café?'),
        no('Muy poca gente', 'Eso sería «few people». «Most» se parece a «más». ¿Más o menos de la mitad?'),
        si('La mayoría de la gente'),
      ], 'Unas pocas más y quedas listo.'),
      8: q('«The phone is ___ the bag.» Tienes que abrir el bolso para sacarlo. ¿Qué palabra va?', [
        no('on', 'Esa es para lo que va encima, como un libro sobre la mesa. ¿El celular está encima del bolso?'),
        si('in'),
        no('under', 'Esa es debajo. Si estuviera debajo, ¿tendrías que abrir el bolso?'),
      ], 'Las palabras pequeñas de lugar.'),
      9: { antes: [{ solo: 'cero', di: 'En español «en» sirve para todo: en la mesa, en el bolso. En inglés no: dentro es una palabra y encima es otra.' }] },
      10: {
        antes: [{ elige: 'Mi cumpleaños es el 5 de mayo. ¿Cómo dices «en mayo»?', opciones: [
          no('«on May»', '«On» va con un día concreto, como un lunes o una fecha. ¿Mayo es un día?'),
          no('«at May»', '«At» es para un punto pequeño, como una hora. Un mes es mucho más grande.'),
          si('«in May»'),
        ], bien: 'De lo más grande a lo más pequeño. Mira.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una dirección: el país es una caja grande (in), la calle es una superficie (on) y tu puerta es un punto (at). Con el tiempo pasa igual: mes, día, hora.' }],
      },
      11: { antes: [{ solo: 'cero', di: 'Atajo: mes o año con **in**, un día o una fecha con **on**, una hora con **at**.' }] },
      12: q('«I studied English ___ two years.» ¿Qué palabra va?', [
        no('during', 'En español diríamos «durante dos años», pero en inglés esa palabra va con un evento, como un partido. ¿Dos años es un evento?'),
        si('for'),
        no('from', 'Esa necesita su pareja: de un punto a otro. Aquí no hay un punto de llegada.'),
      ], 'Lo que viene después decide. Mira.'),
      13: { pistas: ['Después del hueco viene un número de días.', 'Recuerda cuál de las cuatro mide cuánto dura algo.'] },
      15: q('¿Cómo dices «mucha agua» en inglés?', [
        no('«many water»', 'Esa va con lo que se cuenta, como tres manzanas. ¿Dirías «tres aguas» para medir agua?'),
        si('«much water»'),
        no('«a few water»', 'Además de que es poca, esa también es para cosas que se cuentan una por una.'),
      ], 'Hay palabras que cuentan y otras que miden.'),
      16: { pistas: ['¿Puedes decir «dos leches»? ¿Y «dos huevos»?', 'Una casilla es para algo que no se cuenta y la otra para algo que sí.'] },
      17: q('¿Cuál de estas palabras en inglés NO se cuenta?', [
        no('«chair»', 'Puedes decir «two chairs», dos sillas. Prueba el truco del número con las otras.'),
        no('«egg»', '«Three eggs» suena bien: tiene plural. ¿Cuál no aguanta un número delante?'),
        si('«rice»'),
      ], 'La prueba del número. Mira.'),
      19: {
        antes: [{ elige: '«It was raining, ___ we stayed at home.» ¿Qué palabra une las dos ideas?', opciones: [
          no('because', 'Esa trae la causa. Mira el orden: la lluvia ya es la causa, y lo que sigue es lo que pasó después.'),
          si('so'),
          no('although', 'Esa anuncia una sorpresa. ¿Quedarse en casa con lluvia sorprende?'),
        ], bien: 'Cada palabra que une tiene su oficio.' }],
        despues: [{ vamos: 19, otra: 'Piensa en fichas de dominó: «so» es la ficha que cae después; «because» señala la que la empujó; «although» es la ficha que no se cayó aunque la empujaron.' }],
      },
      20: { pistas: ['Estar cansado y terminar la carrera: ¿se esperaba?', 'Busca la palabra que une dos ideas que chocan.'] },
      21: q('«We stayed inside ___ it was very cold.» ¿Qué va?', [
        no('so', 'Esa trae un resultado. ¿El frío es lo que pasó después de quedarse adentro?'),
        no('or', 'Esa sirve para escoger entre dos cosas. Aquí no se escoge nada.'),
        si('because'),
      ], 'Lee las dos ideas por separado. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Pregunta qué hace la segunda idea con la primera: si es lo que pasó después, es resultado; si explica, es causa; si choca, es sorpresa.' }] },
      23: q('«I have two cats. Please feed ___.» ¿Qué palabra va?', [
        no('it', 'Esa reemplaza a uno solo. ¿Cuántos gatos son?'),
        no('they', 'Esa son varios, sí, pero los que hacen la acción. Aquí los gatos reciben la comida.'),
        si('them'),
      ], 'Para no repetir, el inglés usa pronombres.'),
      25: q('Un texto de cuatro párrafos y la pregunta «What can you buy?». ¿Dónde buscas?', [
        no('Releo todo desde el principio', 'Funciona, pero gasta mucho tiempo. ¿Qué parte de cada párrafo te dice de qué habla?'),
        si('En el párrafo que empieza hablando del mercado'),
        no('En el último, que siempre tiene la respuesta', 'El último cierra, pero no lo trae todo. Une lo que pide la pregunta con el tema de cada párrafo.'),
      ], 'El comienzo de cada párrafo es un letrero.'),
      27: q('Tienes que cambiar «bitter» sin cambiar la idea. ¿Qué opción sirve?', [
        no('«sweet»', 'Cabe en la oración, pero dice lo contrario. ¿Contaría lo mismo?'),
        si('«not sweet»'),
        no('«cold»', 'Habla de temperatura, no de sabor. ¿Un café frío es amargo por eso?'),
      ], 'Prueba cada opción en el hueco. Mira.'),
      29: {
        antes: [{ elige: 'El texto dice «The market opens only on weekends». La frase es «The market opens every day». ¿Qué la desmiente?', opciones: [
          no('La palabra «market»', 'Esa está en las dos: muestra que hablan de lo mismo, no que se contradicen.'),
          si('La palabra «only»'),
          no('Nada, las dos dicen lo mismo', 'Fíjate: ¿los fines de semana son todos los días?'),
        ], bien: 'Busca el mismo tema y la palabra que voltea la idea.' }],
        despues: [{ vamos: 29, otra: 'Es como revisar un recibo: buscas el mismo producto y comparas el precio. Primero encuentras el tema; después, la palabrita que no cuadra.' }],
      },
      30: { pistas: ['La frase falsa habla de la noche. Busca la oración del texto que también habla de la noche.', 'Si hay gente caminando, ¿está vacío?'] },
      31: q('Un estudiante escribe «Although it rained, but we played». ¿Qué falla?', [
        no('Nada, está perfecto', 'En español a veces se dice «aunque llovió, pero jugamos», y suena mal. En inglés sobra algo.'),
        si('Sobra una de las dos palabras que contrastan'),
        no('Falta un «so»', 'No hay resultado que unir. El problema es que hay contraste repetido.'),
      ], 'Los tropiezos más comunes. Mira.'),
      32: { pistas: ['¿Los libros se cuentan?', 'Una hora es un punto en el reloj.'] },
      33: q('«This is the girl ___ won the race.» ¿Qué va?', [
        no('which', 'Esa se usa con cosas. ¿La niña es una cosa?'),
        no('where', 'Esa es para lugares. ¿La niña es un lugar?'),
        si('who'),
      ], 'Parejas que el examen pone juntas.'),
      34: { antes: [{ solo: 'cero', di: 'Mira la palabra de antes del hueco: si es una persona, un lugar o una cosa, eso decide qué palabra va.' }] },
      35: q('«There were ___ people at the concert, so we got good seats.» ¿Qué va?', [
        no('a lot of', 'La gramática está bien, pero lee el final: con mucha gente, ¿consigues buenos puestos?'),
        no('little', 'Esa es para lo que no se cuenta. ¿«People» se cuenta?'),
        si('few'),
      ], 'Gramática y sentido, las dos. Mira.'),
      37: { pistas: ['«Wasn\'t» ya niega.', 'En inglés no se niega dos veces: busca la palabra que no lleva «no».'] },
    },
    final: { elige: 'Para cerrar: «I lived in Pasto ___ three years, ___ I know the city well.» ¿Qué pareja completa?', opciones: [
      no('during / because', '«Three years» es una duración, no un evento. Y conocer la ciudad es lo que pasó después, no la causa.'),
      si('for / so'),
      no('for / although', 'La primera va bien. Pero vivir allá y conocerla bien, ¿es una sorpresa?'),
      no('in / so', 'Antes de una cantidad de años no va la de los meses. ¿Qué palabra mide cuánto dura algo?'),
    ], bien: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.' },
    nota: 'Las reglas de in, on, at y de contar o medir tienen excepciones; aquí van las que más salen.',
  };
})();
;
//#archivo js/tutor-icf-en-gramatica-3.js
// Clase con tutor de icf-en-gramatica-3 (comparar: adjetivos, -er y more, as… as, the -est, voltear la comparación, quién lo dijo).
// Antes de cada explicación va una predicción con el error típico de un hispanohablante: «more big», «a house big», «that» por «than».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-3'] = {
    saludo: 'Hoy vas a comparar en inglés: más que, tan como, el más de todos. Son reglas cortas, y el examen vive de ellas. Yo pregunto y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«My sister lives in a small town near the sea.» ¿Qué es «town»?', [
        no('Torre', 'Se parecen en las letras, pero «tower» es la torre. Aquí alguien vive ahí: ¿en una torre o en un lugar?'),
        si('Un pueblo'),
        no('Una ciudad grande, como la capital', 'Para eso está «city». Fíjate en «small» justo antes.'),
      ], 'Vamos con las cosas que se van a comparar.'),
      2: q('«The room is tiny: only a bed fits.» ¿Cómo es el cuarto?', [
        no('Muy grande', 'Si solo cabe una cama, ¿sobra espacio?'),
        si('Diminuto'),
        no('Muy ruidoso', 'El ruido sería «loud». Aquí se habla de lo que cabe: el tamaño.'),
      ], 'Los adjetivos que vas a comparar.'),
      4: q('«My sisters argue every day about the TV.» ¿Qué hacen?', [
        no('Están de acuerdo', 'Si estuvieran de acuerdo, no habría nada que contar. ¿Qué pasa cuando dos quieren ver canales distintos?'),
        si('Discuten'),
        no('Argumentan en un debate del colegio', 'Se parece a «argumentar», pero aquí es en casa y por la tele. ¿Suena a debate o a pelea?'),
      ], 'Los verbos de la historia de las dos hermanas.'),
      6: q('¿Cómo se dice «una casa grande» en inglés?', [
        no('«a house big»', 'Es el orden del español, pero en inglés el que describe va en otro lugar. ¿Antes o después de la cosa?'),
        si('«a big house»'),
        no('«a bigs house»', 'En inglés ese tipo de palabra nunca cambia, ni con varias casas.'),
      ], 'Antes de comparar, el adjetivo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Dos reglas: el adjetivo va **antes** de la cosa y **nunca** lleva s, aunque sean muchas.' }] },
      8: {
        antes: [{ elige: '¿Cómo dices «Bogotá es más fría que Cali»?', opciones: [
          no('«Bogotá is more cold than Cali»', 'Es traducir «más fría» palabra por palabra. «Cold» es corta: las cortas cambian su final.'),
          si('«Bogotá is colder than Cali»'),
          no('«Bogotá is more colder that Cali»', 'Aquí hay dos marcas a la vez y una palabra equivocada después. «That» no es «que» al comparar.'),
        ], bien: 'Cortas por un lado, largas por otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en una maleta: si la palabra es corta, le cabe un -er pegado; si es larga, ya no le cabe y el «more» va en otra maleta adelante. Nunca las dos.' }],
      },
      9: { pistas: ['La palabra termina en -y.', 'Si termina en -y, cambia esa letra antes de agregar el final.'] },
      10: q('«Juan is not as tall as Pedro.» ¿Quién es más alto?', [
        no('Juan', '«Not» le quita algo a Juan. ¿Llega a la altura del otro?'),
        no('Son iguales', 'Serían iguales sin el «not». Esa palabrita cambia todo.'),
        si('El otro, Pedro'),
      ], 'Tan como, y no tan como. Mira.'),
      11: { antes: [{ solo: 'cero', di: 'Traduce despacio: «no es tan rápido como». Luego pregúntate quién gana.' }] },
      12: q('«My bag is not as heavy as yours.» ¿Qué dice lo mismo?', [
        no('«My bag is heavier than yours»', 'Esa voltea quién gana. ¿El mío alcanza el peso del tuyo?'),
        si('«Your bag is heavier than mine»'),
        no('«Our bags are the same»', 'Eso sería sin el «not». Aquí uno de los dos pesa más.'),
      ], 'Dos frases distintas, la misma idea.'),
      13: { pistas: ['Primero di en español quién tiene menos años.', 'Si Pablo tiene menos, ¿cómo es Rita a su lado?'] },
      14: q('¿Cómo dices «la mejor película del año»?', [
        no('«the most good film»', '«Good» es de las rebeldes: no sigue la regla. Cambia entera.'),
        no('«the goodest film»', 'Suena lógico, pero esa palabra no existe. «Good» tiene su propia forma.'),
        si('«the best film»'),
      ], 'El primero de todos. Mira.'),
      15: { pistas: ['«Of the year» compara con todas las películas.', 'Recuerda la forma especial de «good».'] },
      16: {
        antes: [{ elige: '«Lima is warmer than Tunja.» ¿Qué hace la frase?', opciones: [
          no('Escoge la más cálida de todas las ciudades', 'Nombra solo dos ciudades. ¿Hay alguna palabra como «of all» o «in the world»?'),
          si('Compara dos ciudades'),
          no('Dice que las dos son igual de cálidas', 'Para iguales se usa «as… as». Aquí una gana.'),
        ], bien: 'Comparar dos o escoger el primero: dos tareas. Mira.' }],
        despues: [{ vamos: 16, otra: 'Es como un partido y un campeonato: «than» es un partido entre dos equipos; «the -est» es la copa, el ganador de todo el torneo.' }],
      },
      17: { pistas: ['Busca «than», «of» o «in the».', '¿Cuántos entran en juego: dos o un grupo entero?'] },
      18: q('«The tower is taller than the church.» ¿Cómo lo dices empezando por la iglesia?', [
        no('«The church is taller than the tower»', 'Cambiaste quién va primero, pero no la palabra. ¿La iglesia es la más alta?'),
        si('«The church is shorter than the tower»'),
        no('«The church is as tall as the tower»', 'Eso dice que son iguales. Pero la torre le gana.'),
      ], 'Al voltear la frase, la palabra se voltea.'),
      20: { antes: [{ solo: 'cero', di: 'Con cantidades, **higher** es una cifra mayor y **lower**, menor. Compara B con A, línea por línea.' }] },
      21: q('«I live in Neiva and my cousin lives in Tunja. My city is hotter.» ¿De qué ciudad habla «my city»?', [
        no('De Tunja', 'Tunja es la del primo. ¿De quién es «my»?'),
        si('De Neiva'),
        no('De las dos', 'Para las dos se diría «both» o «each city». «My» es de uno solo.'),
      ], 'Cada dato es de uno, del otro o de los dos.'),
      22: { pistas: ['Vuelve a cada oración: ¿de qué ciudad habla?', '«Both» es las dos.'] },
      23: {
        antes: [{ elige: '«Luis never eats meat. Today he ate only rice.» ¿Comió pollo hoy?', opciones: [
          no('No se sabe: el texto no habla de pollo', 'La palabra no está, pero hay pistas. ¿El pollo es carne?'),
          si('No, se deduce de las pistas'),
          no('Sí, el arroz suele ir con pollo', 'Eso lo traes tú de la vida, no del texto. Además, «only rice».'),
        ], bien: 'Escrito, deducido o ausente. Mira.' }],
        despues: [{ vamos: 23, otra: 'Es como mirar por la ventana: si ves calles mojadas, no lo dice nadie, pero deduces que llovió. Si nadie habla de perros, de perros no sabes nada.' }],
      },
      25: q('«Sol says that I talk a lot.» ¿De quién es la idea de que hablo mucho?', [
        no('De quien escribe, porque dice «I»', '«I» es quien escribe, sí, pero mira el verbo de decir: ¿quién dice esa idea?'),
        si('De Sol'),
        no('No se sabe de quién', 'Busca el sujeto de «says». Ahí está.'),
      ], 'Busca el verbo de decir. Mira.'),
      27: q('El texto dice «The library is the quietest place in town». Te dicen que «The library is very loud». ¿Qué lo desmiente?', [
        no('La palabra «library»', 'Esa está en las dos: dice que hablan de lo mismo, no que se contradicen.'),
        no('La palabra «town»', 'Eso solo ubica el lugar. ¿Cuál palabra dice cómo suena?'),
        si('«the quietest»'),
      ], 'La prueba habla de lo mismo y no puede ser cierta a la vez.'),
      29: q('¿Cuál de estas está bien escrita?', [
        no('«This shop is more cheap than that one»', '«Cheap» es corta. ¿Qué le pasa a una palabra corta al comparar?'),
        no('«This shop is cheaper that the other»', 'El final está bien, pero después va otra palabra. «That» no compara.'),
        si('«This shop is cheaper than the other»'),
      ], 'Los tropiezos más comunes. Mira.'),
      30: { pistas: ['Cuenta las sílabas de cada adjetivo.', 'Corta con final pegado, larga con palabra adelante.'] },
      31: q('Un jugo cuesta 2 000 pesos y otro 4 000. ¿Cómo es el de 4 000?', [
        no('«half as expensive»', '«Half» es la mitad. ¿El de 4 000 cuesta la mitad del otro?'),
        si('«twice as expensive»'),
        no('«as expensive as» el otro', 'Eso sería si costaran igual. 4 000 y 2 000 no son lo mismo.'),
      ], 'Comparar con números. Mira.'),
      33: {
        antes: [{ elige: '«Tunja is ___ than Cali.» Opciones: cold, more cold, the coldest, colder. ¿Cuál?', opciones: [
          no('cold', 'Sola no compara nada, y el «than» pide comparar.'),
          no('the coldest', 'Esa escoge el primero de un grupo. ¿Cuántas ciudades hay aquí?'),
          si('colder'),
          no('more cold', '«Cold» es corta: esa forma mezcla la regla de las largas.'),
        ], bien: 'Mira cómo se descarta cada una.' }],
        despues: [{ vamos: 33, otra: 'Es como un candado de dos números: «than» te da el primero (comparar dos) y el largo del adjetivo te da el segundo (final pegado o «more»). Con los dos, abre.' }],
      },
      35: { pistas: ['Si Leo y Sam miden lo mismo, lo que vale para uno vale para el otro.', '¿Quién es más alto que Leo?'] },
    },
    final: { elige: 'Para cerrar: «Medellín is not as big as Bogotá, but it is the most beautiful city of all.» ¿Qué dice quien escribe?', opciones: [
      no('Que Medellín es más grande que Bogotá', 'Mira el «not» antes de «as big as». ¿Quién gana en tamaño?'),
      si('Que Bogotá es más grande, pero Medellín es la más bonita'),
      no('Que Medellín y Bogotá son iguales de grandes', 'Serían iguales sin el «not». Esa palabrita cambia la comparación.'),
      no('Que Bogotá es la más bonita de todas', 'La frase con «the most… of all» habla de otra ciudad. Busca su sujeto.'),
    ], bien: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.' },
    nota: 'La regla de corta y larga tiene casos dudosos (como «clever»); aquí van los adjetivos que más salen.',
  };
})();
;
//#archivo js/tutor-icf-en-inferencia-1.js
// Clase con tutor de icf-en-inferencia-1 (inferir: unir datos, leer gestos, must, might, can't y no pasarse de las pistas).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-1'] = {
    saludo: 'Hoy vas a leer entre líneas en inglés, como un detective: descubrir lo que el texto no dice, pero sin inventar nada. Yo pregunto y tú buscas pistas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Ana takes a towel and her swimsuit and leaves the house.» Nadie dice adónde va. ¿Qué puedes concluir?', [
        no('Nada: si no lo dice, no se sabe', 'A veces el texto no lo escribe, pero deja pistas. ¿Para qué se lleva una toalla y un vestido de baño?'),
        si('Que probablemente va a nadar'),
        no('Que va a la playa de Santa Marta', 'Ir a nadar sí tiene pistas, pero ¿cuál palabra dice Santa Marta? Eso ya es inventar.'),
      ], 'Eso tiene nombre. Mira.'),
      2: q('«His umbrella is wet and he is taking off his coat.» ¿Qué se deduce?', [
        no('Que tiene frío', 'Si tuviera frío, ¿se quitaría el abrigo? Mira el otro dato.'),
        si('Que afuera llueve'),
        no('Que perdió el bus', 'Nada habla de buses. ¿Qué dato puedes señalar para eso?'),
      ], 'Dos datos señalados, una idea.'),
      3: { antes: [{ solo: 'cero', di: 'Pon el dedo en cada dato del texto. Lo que infieres tiene que salir de esos datos, no de lo que te imaginas.' }] },
      4: {
        antes: [{ elige: '«Laura read the letter three times.» ¿Qué muestra ese gesto?', opciones: [
          no('Que no sabe leer bien', 'Puede ser, pero ¿por qué lees tú algo tres veces? Casi nunca es porque no sepas leer.'),
          si('Que la carta le importa mucho'),
          no('Que la carta es muy larga', 'Una carta larga se lee despacio, no tres veces. Piensa en un mensaje que esperabas con ansias.'),
        ], bien: 'Lo que alguien hace dice lo que siente.' }],
        despues: [{ vamos: 4, otra: 'Es como ver una telenovela sin sonido: nadie dice «estoy triste», pero la cara y las manos te lo cuentan. En el texto, el gesto es la cara.' }],
      },
      5: { pistas: ['¿Cuándo miras tú el reloj una y otra vez?', 'Piensa en alguien que espera algo que no llega.'] },
      6: q('«The lights are off and the car isn\'t there.» ¿Qué frase es la más justa?', [
        no('«They can\'t be out»', '«Can\'t» dice imposible. Sin luz y sin carro, ¿es imposible que hayan salido?'),
        si('«They must be out»'),
        no('«They must be at the cinema»', 'Que salieron tiene pistas fuertes. ¿Pero qué dato dice cine? Ahí basta un «quizá».'),
      ], 'Cada palabra tiene su fuerza. Mira.'),
      7: { pistas: ['La pista es muy fuerte: un almuerzo enorme.', '¿Casi seguro, quizá o imposible?'] },
      8: {
        antes: [{ elige: '«Every Sunday, Pablo bakes a cake.» ¿Qué inferencia es la más segura?', opciones: [
          no('Pablo siempre cocina para su mamá', 'La mamá no aparece y «siempre» va más allá de los domingos. ¿Qué dato la apoya?'),
          si('El domingo hay algo dulce en su casa'),
          no('Pablo nunca come pan', 'Nada habla de pan, y «nunca» es un absoluto. Desconfía de esas palabras.'),
        ], bien: 'Mira cuál no se pasa de las pistas.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un médico: con fiebre y tos dice «puede ser gripa», no «tienes la peor enfermedad». Infiere lo que las pistas aguantan, ni un paso más.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Cuando dos opciones parecen buenas, quédate con la que dice **menos** y tiene pista. Las que usan «always» o «never» casi siempre exageran.' }] },
      10: q('Marta llega a casa: la tele está prendida, hay dos tazas en la mesa y el perro está tranquilo. ¿Qué se infiere?', [
        no('Que no había nadie en casa', 'Choca con las pistas: ¿quién prendió la tele y usó las tazas?'),
        no('Que entró un ladrón', 'Asusta, pero ¿cómo estaría el perro con un desconocido adentro?'),
        si('Que alguien conocido estaba en casa'),
      ], 'Mira cómo la buena une todas las pistas.'),
      12: { pistas: ['La guardó justo antes de que él entrara. ¿Por qué el apuro?', 'Piensa en algo que escondes cuando alguien llega.'] },
    },
    final: { elige: 'Para cerrar: «Juan\'s shoes are full of mud and he is very tired.» ¿Qué frase es la más justa?', opciones: [
      no('«He must hate walking»', 'Estar cansado no dice si algo le gusta o no. ¿Qué dato apoya el odio?'),
      no('«He can\'t have been outside»', 'Barro en los zapatos dice todo lo contrario. Mira la fuerza de «can\'t».'),
      si('«He must have walked a long way outside»'),
      no('«He always walks in the rain»', '«Always» exagera: una vez con barro no es siempre.'),
    ], bien: 'Pistas señaladas, la fuerza justa y nada de absolutos: así se lee entre líneas.' },
    nota: '«Must» y «might» tienen otros usos (obligación, permiso); aquí solo se usan para lo que uno deduce.',
  };
})();
;
//#archivo js/tutor-icf-en-inferencia-2.js
// Clase con tutor de icf-en-inferencia-2 (hecho u opinión, opinión con razón, aceptar y cambiar de idea, de quién es la opinión).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-inferencia-2'] = {
    saludo: 'Hoy vas a separar lo que se comprueba de lo que alguien piensa, y a descubrir de quién es cada opinión en un texto en inglés.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('«Bogotá is 2 600 metres above sea level» y «Bogotá is the best city». ¿Qué diferencia hay?', [
        no('La segunda es mentira', 'No es mentira: para mucha gente es cierto. ¿Se puede medir «la mejor»?'),
        si('La primera se mide; la segunda depende de quien la dice'),
        no('Las dos son opiniones', 'La altura se mide con un aparato y da lo mismo quién mida. ¿Pasa eso con «la mejor»?'),
      ], 'A eso se le llama opinar. Mira.'),
      2: q('«The town should plant more trees.» ¿Es hecho u opinión?', [
        no('Hecho: los árboles existen', 'Que existan árboles es un hecho, pero la frase dice lo que alguien cree que es mejor. ¿Todos estarían de acuerdo?'),
        si('Opinión'),
        no('Hecho, porque se puede hacer', 'Que algo se pueda hacer no lo vuelve comprobable. Fíjate en «should».'),
      ], 'Hay palabras que delatan una opinión.'),
      4: {
        antes: [{ elige: 'Opinión: «Students should have a longer break.» ¿Cuál sería una razón que la sostiene?', opciones: [
          no('«The school has a big yard»', 'Une con «because» y escúchalo: ¿un patio grande explica por qué el descanso debe ser más largo?'),
          si('«They come back more focused after resting»'),
          no('«Breaks are at ten o\'clock»', 'Eso es un dato, pero no responde el porqué. ¿Qué cambia si el descanso es a las diez?'),
        ], bien: 'Mira cómo se prueba una razón.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir permiso en casa: «quiero salir» es la opinión; «porque ya terminé la tarea» es la razón que convence. Sin el porqué, no hay trato.' }],
      },
      5: { pistas: ['Une cada opción con «because» y escucha si suena.', 'Busca la que explique un daño de las bolsas.'] },
      6: q('«You are right that the bus is cheap, but I don\'t agree that it is fast.» ¿Qué piensa quien habla?', [
        no('Que está de acuerdo en todo', 'Acepta una parte, sí. Pero hay un «but». ¿Qué rechaza después?'),
        no('Que el bus es caro y lento', 'Mira bien la primera parte: «you are right that the bus is cheap».'),
        si('Que es barato, pero no rápido'),
      ], 'Aceptar algo no es aceptarlo todo.'),
      7: { antes: [{ solo: 'cero', di: '«I see your point» es «entiendo lo que dices», no «estoy de acuerdo». Y «still» es «todavía»: sigue pensando igual.' }] },
      8: {
        antes: [{ elige: '«Some parents say homework is useless. However, I believe it helps.» ¿Qué opina el autor?', opciones: [
          no('Que las tareas no sirven', 'Esa idea viene con «some parents say»: la dicen otros. ¿Qué dice él después de «however»?'),
          si('Que las tareas ayudan'),
          no('No se sabe, solo cuenta lo que otros dicen', 'Sí se sabe: hay un «I believe». Ahí habla él.'),
        ], bien: 'En un texto puede haber varias voces. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como una noticia de fútbol: «los hinchas dicen que el técnico debe irse» no es lo que piensa el periodista. Su voz llega con «en mi opinión».' }],
      },
      9: { pistas: ['Separa la voz de «many people» de la de quien escribe.', 'Busca «in my view»: ahí empieza lo suyo.'] },
      10: q('Un texto dice: «Some people think old buses are dangerous. I think they are not pretty, but they are safe.» ¿Qué opina el autor?', [
        no('Que los buses viejos son peligrosos', 'Eso viene con «some people think». ¿Es su voz o la de otros?'),
        no('Que los buses viejos son bonitos', 'Lee despacio: él acepta que no son bonitos. Eso dice lo contrario.'),
        si('Que no son bonitos, pero son seguros'),
        no('Que todos los buses son seguros', '«Todos» exagera: él habla de los buses viejos, no de todos.'),
      ], 'Mira cómo se separan las voces en el examen.'),
      11: { pistas: ['Lo de los amigos va antes de «I don\'t agree».', 'Él acepta que es pequeño. ¿Qué dice a favor del parque?'] },
    },
    final: { elige: 'Para cerrar: «Many students claim that the library is boring. I disagree: it is quiet, and that helps me study.» ¿Qué opina el autor?', opciones: [
      no('Que la biblioteca es aburrida', 'Esa voz llega con «many students claim». Mira qué dice él después.'),
      si('Que la biblioteca le sirve, porque es tranquila'),
      no('Que la biblioteca es tranquila: es un hecho y ya', 'Que sea tranquila es su razón, pero ¿para qué la usa? Te falta la opinión que sostiene.'),
      no('Que todos deben estudiar allí', 'Habla de él, «helps me». No dice nada de todos.'),
    ], bien: 'Hecho u opinión, de quién es y con qué razón: ya separas las voces.' },
    nota: 'Hecho y opinión no siempre se separan tan limpio: «la ciudad es ruidosa» se puede medir, pero «demasiado» depende de quien escucha.',
  };
})();
;
//#archivo js/tutor-icf-en-largo-1.js
// Clase con tutor de icf-en-largo-1 (textos largos: párrafos con su tarea, mapa del texto, otras palabras y el mejor título).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-1'] = {
    saludo: 'Hoy le pierdes el miedo a los textos largos en inglés. No vas a traducir palabra por palabra: vas a saber dónde buscar. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Ves un texto en inglés de cuatro párrafos y no conoces varias palabras. ¿Qué conviene hacer primero?', [
        no('Traducir palabra por palabra desde el inicio', 'Así gastas el tiempo en palabras que tal vez ni preguntan. ¿Necesitas saber cada palabra para saber de qué habla un párrafo?'),
        si('Ver qué hace cada párrafo'),
        no('Saltar al último párrafo y responder con él', 'El final cierra, pero no lo cuenta todo. ¿Y si la pregunta es sobre cómo pasó algo?'),
      ], 'Piensa en un tren. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Casi siempre el primer párrafo presenta, los del medio cuentan cómo pasó y el último **cierra**: mira hacia hoy o vuelve al comienzo.' }] },
      2: q('Te dan un texto titulado con una doctora que viaja en canoa. Antes de leerlo completo, ¿qué miras?', [
        no('Las palabras que no conoces', 'Las palabras raras asustan, pero no te dicen dónde está cada cosa. ¿Qué parte de cada párrafo te lo dice rápido?'),
        si('El título y las primeras oraciones de cada párrafo'),
        no('Las preguntas, y busco las mismas palabras', 'Las preguntas ayudan, pero muchas veces usan otras palabras que el texto. Primero necesitas un mapa.'),
      ], 'Con eso armas un mapa.'),
      3: { pistas: ['Cada párrafo tiene una tarea: viaje, herramientas, lo que hizo después.', 'Para hablar con gente lejana se usa un aparato. ¿En qué párrafo está?'] },
      4: {
        antes: [{ elige: 'El texto dice «She used to live in Cali». ¿Qué significa?', opciones: [
          no('Que está acostumbrada a vivir en Cali', 'Es el falso amigo más común: «used to» más un verbo habla de un tiempo. ¿Vive allá ahora?'),
          si('Que antes vivía en Cali y ya no'),
          no('Que usa Cali para vivir', '«Used» aquí no es «usar». Va pegado a «to live»: mira de qué tiempo habla.'),
        ], bien: 'La pregunta puede decir lo mismo con otras palabras. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como pedir «gaseosa» en una tienda y que el letrero diga «refresco»: es lo mismo con otro nombre. Busca la idea, no el letrero.' }],
      },
      5: { pistas: ['Piensa en alguien que se rinde con algo: lo deja.', 'Busca la opción que diga que ya no lo hace.'] },
      6: q('Un texto cuenta cómo un barrio limpió su río. Una opción dice algo cierto del texto, pero solo de un párrafo. ¿Es la idea principal?', [
        no('Sí: si es cierta, sirve', 'Cierta y principal no son lo mismo. ¿Cubre lo que dicen los otros párrafos?'),
        si('No: es un detalle'),
        no('Sí, si usa palabras del texto', 'Copiar palabras no la hace principal. Mira cuánto del texto abarca.'),
      ], 'Mira cómo se separan las tres opciones.'),
      8: {
        antes: [{ elige: 'Te preguntan «Why did the factory close?», pero «close» no aparece en el texto. ¿Qué haces?', opciones: [
          no('Concluyo que el texto no lo dice', 'Que falte la palabra no quiere decir que falte la idea. ¿Hay otra forma de decir «cerrar» en inglés?'),
          si('Busco otra forma de decir cerrar en el texto'),
          no('Respondo con lo que me imagino', 'En el examen se responde con el texto, no con lo que suena lógico. La respuesta sí está, disfrazada.'),
        ], bien: 'Sigamos la pista por los párrafos.' }],
        despues: [{ vamos: 8, otra: 'Es como buscar a un amigo en una foto grupal: no buscas su nombre escrito, buscas su cara. En el texto buscas la idea, no la palabra.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«How long» pregunta **cuánto tiempo**. En el texto busca un «for» seguido de una cantidad de tiempo.' }] },
      10: q('Un texto cuenta que en un pueblo de La Guajira unas mujeres tejen mochilas con una técnica antigua. ¿Cuál sería el mejor título?', [
        no('El arte en el mundo', 'Ese título serviría para mil textos. ¿El texto habla de todo el mundo?'),
        no('Los colores del hilo', 'Eso es una parte pequeña. ¿Dice quién teje y dónde?'),
        si('Las tejedoras de un pueblo guajiro'),
      ], 'Mira cómo se descarta cada opción en el examen.'),
      12: { pistas: ['«Although» es aunque: une dos cosas que chocan.', 'Compara cuántos empezaron con cuántos terminaron.'] },
    },
    final: { elige: 'Para cerrar: un texto de tres párrafos sobre un niño que «no longer» le teme al agua desde que aprendió a nadar. ¿Mejor título?', opciones: [
      no('El agua es peligrosa', 'Va en contra del texto: él dejó de temerle. Y además es más amplio que la historia.'),
      no('Su primera clase un lunes', 'Es un detalle de un párrafo. ¿Dice qué cambió en él?'),
      si('El niño que perdió el miedo al agua'),
      no('Por qué todos deben nadar', 'El texto cuenta una historia, no da consejos a todos. Promete algo que no está.'),
    ], bien: 'Mapa de párrafos, la idea con otras palabras y un título justo: ya lees textos largos.' },
    nota: 'El mapa de párrafos es una costumbre, no una ley: a veces la idea de un párrafo no va en su primera oración.',
  };
})();
;
//#archivo js/tutor-icf-en-largo-2.js
// Clase con tutor de icf-en-largo-2 (quién escribe y para qué, hecho u opinión, «however», el tono y el propósito).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-2'] = {
    saludo: 'Hoy vas a leer detrás de las palabras: quién escribe, para qué y en qué tono, aunque nunca lo diga. Yo pregunto y tú escuchas al autor.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una carta empieza con «Dear Sir» y la firma una vecina. ¿Qué te dice ese saludo?', [
        no('Que la vecina conoce mucho al lector', 'Entre amigos se escribe «Hi». ¿Le escribirías «Estimado señor» a tu mejor amigo?'),
        si('Que le escribe a alguien con un cargo, con respeto'),
        no('Que la carta es de un hombre', '«Sir» es a quién se le escribe, no quién escribe. ¿Dónde está el nombre de quien escribe?'),
      ], 'Detrás de cada texto hay dos personas. Mira.'),
      2: q('Un texto dice «You should drink more water». ¿Qué quiere quien escribe?', [
        no('Contar una historia', 'Una historia cuenta lo que pasó, como «when I was six». ¿Aquí pasa algo o te dicen qué hacer?'),
        si('Aconsejarte'),
        no('Quejarse', 'Quejarse es decir que algo está mal y no puede seguir. ¿Hay un problema que reclama?'),
      ], 'Cada propósito tiene sus señales.'),
      3: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo de quien escribe: si enseña pasos, **explica**; si dice que algo está mal, **se queja**; si da gracias, **agradece**.' }] },
      4: {
        antes: [{ elige: '«The film lasts two hours. It is too long.» ¿Cuál de las dos es una opinión?', opciones: [
          no('«The film lasts two hours»', 'Esa se puede medir con un reloj. ¿Alguien podría discutirla?'),
          si('«It is too long»'),
          no('Las dos son hechos', 'A unos dos horas les parecen poco y a otros mucho. ¿Eso se mide o se discute?'),
        ], bien: 'Mira cómo separar hechos y opiniones.' }],
        despues: [{ vamos: 4, otra: 'Piensa en un partido: «ganaron 2 a 1» lo dice el marcador; «jugaron horrible» lo dice cada hincha a su modo. El marcador es hecho; el hincha, opinión.' }],
      },
      5: { pistas: ['Busca una frase con la que alguien podría decir «no estoy de acuerdo».', 'Las fechas y los lugares se comprueban; los «should» y los adjetivos fuertes, no.'] },
      6: q('«I understand that phones are useful. However, I am asking for one hour without them.» ¿Qué piensa quien escribe?', [
        no('Que los teléfonos son malos', 'Empieza aceptando algo bueno de ellos. ¿Dice que los quiten del todo?'),
        no('Que los teléfonos son útiles y ya', 'Eso lo reconoce, pero hay un «however» después. ¿Qué viene tras esa palabra?'),
        si('Que son útiles, pero pide una hora sin ellos'),
      ], 'Mira el papel de «however».'),
      7: { pistas: ['«However» es «sin embargo»: lo que viene después pesa más.', 'Le gustan los perros, pero ¿en qué lugar no?'] },
      8: {
        antes: [{ elige: 'Una carta dice «This is the third time I write. I expect an answer this week.» ¿Cómo suena quien escribe?', opciones: [
          no('Emocionado', 'La emoción alegre se nota en cosas como «can\'t wait!». ¿Escribir tres veces da alegría?'),
          si('Molesto y firme'),
          no('Preocupado por alguien', 'La preocupación suena a «I hope… all right». Aquí no teme por nadie: reclama.'),
        ], bien: 'El tono no se dice: se nota.' }],
        despues: [{ vamos: 8, otra: 'Es como un audio de WhatsApp: aunque no diga «estoy bravo», lo notas en cómo habla. En lo escrito, el tono está en las palabras que escoge.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«I\'m afraid I can\'t» no habla de miedo: es una forma suave de decir «lo siento, no puedo».' }] },
      10: q('Un texto habla del calor en un colegio y al final pide a cada estudiante traer una planta. ¿Para qué se escribió?', [
        no('Para describir el edificio del colegio', 'Nombrar el colegio no es describirlo. ¿Habla de salones o de pisos?'),
        no('Para culpar a los estudiantes del calor', 'Menciona un problema, pero ¿acusa a alguien? Mira qué les pide.'),
        si('Para invitar a traer una planta'),
      ], 'Mira cómo el final destapa el propósito.'),
      12: { pistas: ['Las gracias son amables. Pero ¿qué dice de la casa?', '«Still won\'t» es «aún no lo haré».'] },
    },
    final: { elige: 'Para cerrar: «Thank you for the new park. However, it has no lights, and I am worried about the children at night. Please add some.» ¿Qué es?', opciones: [
      no('Una carta enojada contra el parque', 'Empieza dando gracias. ¿Alguien bravo agradece primero?'),
      si('Una carta amable que agradece y pide luces'),
      no('Un texto que explica cómo se hizo el parque', 'No hay pasos ni datos de construcción. Mira qué pide al final.'),
      no('Una opinión de que los parques son peligrosos', 'No habla de todos los parques ni dice que sean peligrosos. Le preocupa algo de este, de noche.'),
    ], bien: 'Quién escribe, con qué tono y para qué: ya escuchas al autor.' },
    nota: 'Las etiquetas de tono (polite, angry, worried) son una ayuda: un mismo texto puede tener más de un tono.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-1.js
// Clase con tutor de icf-en-modales-1 (have to, don't have to, mustn't y should en un club deportivo).
// Los errores son los típicos de un hispanohablante: confundir «don't have to» con prohibir, «should to», «Does she has to».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-1'] = {
    saludo: 'Hoy vas a leer las reglas de un club deportivo y a medir **cuánto obliga** cada frase: si manda, si prohíbe, si deja escoger o si aconseja. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('En un club te piden tu «member card». ¿Qué crees que es?', [
        no('Una tarjeta de crédito', 'Nadie te cobra en la puerta. «Member» dice quién pertenece al club. ¿Qué te identifica como parte de él?'),
        si('El carné de socio'),
        no('Una tarjeta de recuerdo', 'Te la piden para dejarte entrar, no para guardarla. ¿Qué muestra que eres del club?'),
      ], 'Estas son las palabras del club.'),
      1: q('En la piscina un letrero dice «Wet floor». ¿Qué te avisa?', [
        no('Que la piscina está llena', 'No habla del agua de la piscina. «Floor» es donde pones los pies.'),
        no('Que hay flores mojadas', '«Floor» suena parecido a flor, pero es un falso amigo. ¿Qué pisas al caminar?'),
        si('Que el piso está mojado'),
      ], 'Las cosas del club y sus lugares.'),
      3: q('«Stay» suena un poco a «estar». ¿Qué crees que quiere decir en «Stay near the pool»?', [
        no('Estar en la piscina nadando', 'Fíjate en «near»: habla de distancia, no de meterse. ¿Qué haces si no te mueves de un sitio?'),
        si('Quedarse'),
        no('Parar de nadar', 'Parar es otra palabra. «Stay» es no irse del lugar.'),
      ], 'Los verbos del club.'),
      4: q('«Everybody can use the café.» ¿Quiénes pueden usar la cafetería?', [
        no('Solo los socios', 'Busca la palabra que dice quiénes. ¿Dice «members» o dice otra cosa?'),
        si('Todos'),
        no('Nadie', 'Para prohibir haría falta un «not». ¿Ves alguno?'),
      ], 'Dos palabras más que hacen falta.'),
      6: q('«Rule» y «advice» se parecen. ¿Qué diferencia crees que tienen?', [
        no('Son lo mismo', 'Piensa en «no fumar en el bus» y «duerme más». ¿Pesan igual si no las cumples?'),
        si('Una se cumple a la fuerza y la otra se puede seguir o no'),
        no('«Advice» es más fuerte', 'Un aviso suena serio en español, pero «advice» no es aviso: es un falso amigo. ¿Qué te da un amigo cuando te preocupa algo?'),
      ], 'Cada expresión de hoy tiene su fuerza.'),
      8: q('¿Cómo dirías «ella tiene que cocinar»?', [
        no('She have to cook', 'Con una sola persona el verbo suele llevar -s. ¿Pasa lo mismo aquí?'),
        si('She has to cook'),
        no('She has to cooks', 'La -s va una sola vez, en la primera palabra. Lo que sigue va sin cambios.'),
      ], 'Mira cómo cambia con he, she e it.'),
      10: {
        antes: [{ elige: '«You don\'t have to cook today.» ¿Qué te están diciendo?', opciones: [
          no('Que está prohibido cocinar', 'Si quisieran prohibir, usarían otra palabra. Aquí solo niegan la obligación. ¿Puedes cocinar si quieres?'),
          si('Que no hace falta, pero puedes'),
          no('Que tienes que cocinar mañana', 'No dice nada de mañana. Fíjate en el «don\'t»: le quita algo a «have to».'),
        ], bien: 'Esta es la trampa más famosa de la lección.' }],
        despues: [{ vamos: 10, otra: 'Piensa en el uniforme del colegio un viernes de jean: no hace falta llevarlo, pero nadie te castiga si vas con él. Eso es muy distinto a que te lo prohíban.' }],
      },
      12: q('Un amigo te dice «You should sleep early». ¿Qué es eso?', [
        no('Una orden que tienes que cumplir', 'Nadie te castiga si no lo haces. ¿Es la regla de alguien o la opinión de un amigo?'),
        si('Un consejo: deberías'),
        no('Algo que ya hiciste', 'No habla del pasado. Te sugiere algo para esta noche.'),
      ], 'Así se aconseja en inglés.'),
      15: {
        antes: [{ elige: 'Ordena de lo prohibido a lo obligatorio. ¿Cuál va justo después de «mustn\'t»?', opciones: [
          no('Have to', 'Esa es la más fuerte hacia el otro lado: obliga. Busca la que está en medio y no obliga a nada.'),
          si('Don\'t have to'),
          no('Should', 'Should ya empuja un poco hacia hacerlo. Busca la que te deja totalmente libre.'),
        ], bien: 'Mira la escala completa.' }],
        despues: [{ vamos: 15, otra: 'Imagina un semáforo con cuatro luces: rojo, no pases; blanco, haz lo que quieras; amarillo, mejor hazlo; verde fuerte, tienes que pasar ya.' }],
      },
      16: q('«Nurses have to wash their hands.» ¿Qué parte de la oración dice cuánto obliga?', [
        no('«Nurses», quienes lo hacen', 'Si cambias «nurses» por «players», ¿cambia la fuerza? Busca lo que va antes de la acción.'),
        no('«Wash their hands», la acción', 'La acción dice qué se hace, no qué tan obligatorio es. Mira lo que va antes de ella.'),
        si('«Have to»'),
      ], 'Más palabras para medir oraciones.'),
      18: q('Un letrero de cine dice «Babies don\'t have to buy tickets». ¿Qué pasa con los bebés?', [
        no('No pueden entrar', 'Nada dice que no entren. Habla de la boleta. ¿Les prohíbe algo o les quita una obligación?'),
        no('Tienen que comprar boleta', 'Mira el «don\'t»: niega algo. ¿Qué niega?'),
        si('Entran sin pagar boleta'),
      ], 'Lee quién, qué fuerza y qué acción.'),
      19: q('«Borrow» aparece en un letrero de biblioteca. ¿Qué crees que quiere decir?', [
        no('Borrar', 'Falso amigo: se parece a borrar, pero en una biblioteca, ¿qué haces con los libros?'),
        si('Pedir prestado'),
        no('Comprar', 'En la biblioteca no se compra. Te llevas el libro y lo devuelves.'),
      ], 'Más palabras de letreros.'),
      21: q('Alguien dice «I am thirsty». ¿Qué le pasa?', [
        no('Tiene treinta años', 'Suena parecido a «thirty», pero no es número. ¿Qué te pasa después de correr al sol?'),
        si('Tiene sed'),
        no('Tiene hambre', 'Hambre es otra palabra de la lista. Esta se calma con agua.'),
      ], 'Primero entiende qué le pasa a la persona.'),
      22: q('Tu amigo dice «I have a cold». ¿Qué consejo le sirve?', [
        no('You should go swimming', 'Con gripa, ¿meterse al agua fría lo ayuda o lo empeora?'),
        si('You should stay home'),
        no('You have to run', 'Eso es una orden, no un consejo, y correr no cura la gripa.'),
      ], 'Un buen consejo responde al problema.'),
      24: q('Regla: hay que lavarse las manos. «Pedro didn\'t wash.» ¿Pasa Pedro?', [
        no('Sí, porque no lleva comida', 'No llevar comida está bien, pero falta revisar lo obligatorio. ¿Lo cumplió?'),
        si('No, no cumplió lo obligatorio'),
        no('Sí, lavarse es solo un consejo', 'Mira la regla: dice que hay que hacerlo. ¿Un consejo se dice así?'),
      ], 'Así se comparan los datos con las reglas.'),
      25: q('«She has no towel.» ¿Qué dice de ella?', [
        no('Que tiene una toalla', 'Fíjate en «no» antes de la cosa. ¿Tiene o le falta?'),
        si('Que no tiene toalla'),
        no('Que no quiere la toalla', 'No habla de lo que quiere. Dice lo que lleva.'),
      ], 'Palabras para leer los casos.'),
      26: { antes: [{ solo: 'cero', di: 'Revisa a cada persona dos veces: primero si cumple lo **obligatorio**, después si hace algo **prohibido**. Solo entra quien pasa las dos.' }] },
      27: q('¿Cómo preguntarías «¿Marta tiene que venir?»', [
        no('Marta has to come?', 'En español basta el tono, pero en inglés una pregunta pide un ayudante al principio.'),
        no('Does Marta has to come?', 'Vas bien con el ayudante. Pero ¿cuántas veces hace falta la -s?'),
        si('Does Marta have to come?'),
      ], 'Así se pregunta con have to.'),
      29: q('¿Cómo se dice «mi primo no tiene que correr»?', [
        no('My cousin doesn\'t has to run', 'La -s ya está en el ayudante. ¿Hace falta otra vez?'),
        si('My cousin doesn\'t have to run'),
        no('My cousin don\'t have to run', 'El primo es uno solo. ¿Qué forma lleva el ayudante con he o she?'),
      ], 'Se arma por pedazos, en orden.'),
      30: { pistas: ['Empieza por quién: «Our teacher».', 'Una sola persona y negación: el ayudante lleva la -s y lo que sigue no.'] },
      31: q('«___ my cousins have to come?» ¿Qué va al principio?', [
        no('Does', 'Cuenta: ¿«my cousins» es una persona o varias?'),
        si('Do'),
        no('Has', 'Para preguntar se usa un ayudante, no «has». Y además, ¿cuántos primos son?'),
      ], 'La forma depende de quién se habla.'),
      33: q('¿Cuál de estas está bien escrita?', [
        no('You should to sleep', 'En español decimos «deberías dormir», sin nada en medio. En inglés tampoco: sobra algo.'),
        no('She have to work', 'Con «she» falta la -s en el primer verbo.'),
        si('You mustn\'t shout'),
      ], 'Cuatro errores que se repiten mucho.'),
      35: {
        antes: [{ elige: 'El texto dice «Welcome, Tom!». No dice «Tom is new». ¿Qué pasa con «Tom acaba de llegar»?', opciones: [
          no('Lo dice el texto', 'Busca «new» en el texto: no está. Entonces no está escrito.'),
          si('Se deduce'),
          no('No aparece', 'Hay una pista: ¿a quién se le da la bienvenida, sino a alguien que llega?'),
        ], bien: 'Son tres casos. Míralos.' }],
        despues: [{ vamos: 35, otra: 'Como cuando ves a alguien con paraguas mojado: nadie te dijo que llueve, pero lo deduces. Si no hay paraguas ni nada, no puedes afirmarlo.' }],
      },
      37: q('Un aviso dice «No need to book». ¿Qué frase dice lo mismo?', [
        no('You have to book', 'Eso obliga. El aviso dice «no need»: no hace falta. ¿Obliga o libera?'),
        no('You mustn\'t book', 'Eso prohíbe reservar. El aviso no te prohíbe nada, solo te quita el trabajo.'),
        si('You don\'t have to book'),
      ], 'Primero la fuerza del aviso, luego la opción.'),
      38: { pistas: ['«Do not use» no te deja escoger.', 'De las cuatro expresiones, busca la que está arriba de la escala.'] },
    },
    final: { elige: 'Para cerrar: en un museo, la entrada es libre los domingos y no se pueden tomar fotos. ¿Qué letrero es correcto?', opciones: [
      no('You mustn\'t pay on Sundays. You don\'t have to take photos.', 'Las fuerzas quedaron al revés: pagar no está prohibido y las fotos no son opcionales.'),
      si('You don\'t have to pay on Sundays. You mustn\'t take photos.'),
      no('You should pay on Sundays. You have to take photos.', 'Eso aconseja pagar y obliga a tomar fotos. ¿Es lo que quiere el museo?'),
    ], bien: 'Obligar, liberar, prohibir y aconsejar: ya mides cualquier regla.' },
    nota: 'La pronunciación se escribe como suena en español («jaf tu», «shud»): es aproximada.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-2.js
// Clase con tutor de icf-en-modales-2 (if con will, won't y might en un paseo al lago).
// Los errores son los de un hispanohablante: «if it will rain», «she will goes», confundir «won't» con «want».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-2'] = {
    saludo: 'Hoy vas a planear un paseo al lago en inglés: **qué pasa si** llueve, si hay sol o si alguien llega tarde. Antes de cada explicación, tú adivinas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«The bus will leave at seven.» ¿Qué hace el bus a las siete?', [
        no('Llega', 'Llegar es otra palabra del paseo. «Leave» es lo contrario: el bus se va.'),
        si('Sale'),
        no('Espera', 'Esperar es «wait». «Leave» es cuando el bus arranca del colegio.'),
      ], 'Las palabras del viaje.'),
      1: q('«The turtle is shy.» ¿Cómo es la tortuga?', [
        no('Brillante', '«Shy» suena a «shine», pero no lo es. Piensa en un animal que esconde la cabeza.'),
        si('Tímida'),
        no('Rápida', 'Una tortuga no es famosa por eso. Y mira qué hace cuando alguien se acerca.'),
      ], 'El clima y la naturaleza del paseo.'),
      3: q('A mediodía todos comen. ¿Cómo se dice mediodía?', [
        no('Night', '«Night» es la noche. Busca la hora del almuerzo.'),
        si('Noon'),
        no('Now', '«Now» es ahora, a cualquier hora. Mediodía es una hora fija.'),
      ], 'Comer, contar historias y volver.'),
      4: q('«I am hungry, I will eat later.» ¿Cuándo va a comer?', [
        no('Ya mismo', 'Fíjate en «later»: ¿suena a ahora o a dentro de un rato?'),
        si('Más tarde'),
        no('Ayer', 'Con «will» se habla de lo que viene, no de lo que pasó.'),
      ], 'Lo que le pasa a la gente.'),
      6: q('«Suena la alarma y te despiertas.» ¿Cuál es la causa?', [
        no('Que te despiertas', 'Eso pasa después, por culpa de algo. ¿Qué lo provocó?'),
        si('Que suena la alarma'),
        no('Las dos son causas', 'Una trae a la otra. ¿Cuál pasa primero?'),
      ], 'Causa y efecto, en inglés.'),
      8: q('¿Qué crees que quiere decir «if» en «If it is hot, we will open the windows»?', [
        no('Y', 'Si fuera «y», abrirías las ventanas pase lo que pase. ¿Las abres siempre?'),
        si('Si (la condición)'),
        no('Porque', '«Porque» da una razón que ya pasó. Aquí todavía no se sabe si hará calor.'),
      ], 'La condición va primero.'),
      10: q('¿Cómo dirías «si olvidas la planta, no crecerá»?', [
        no('If you forget it, it want grow', 'Ojo: «want» es querer. La planta no está queriendo. Buscas la negación del futuro.'),
        si('If you forget it, it won\'t grow'),
        no('If you will forget it, it won\'t grow', 'En español decimos «si olvidas», en presente. En inglés también: junto al «if» no va el futuro.'),
      ], 'Mira el resultado con will y won\'t.'),
      12: q('El cielo está gris y nadie sabe si va a llover. ¿Qué dirías?', [
        no('It will rain', 'Con «will» suenas seguro. ¿Lo estás?'),
        no('It won\'t rain', 'Eso dice que seguro no lloverá. Pero el cielo está gris...'),
        si('It might rain'),
      ], 'Tres grados de seguridad.'),
      14: q('Regla: «If it is dark, the light will turn on». Quieres que se prenda la luz. ¿Qué tiene que pasar?', [
        no('Que haga frío', 'El frío trae otro resultado. Mira qué condición va pegada a la luz.'),
        si('Que esté oscuro'),
        no('Nada: la luz se prende sola siempre', 'Si fuera siempre, no haría falta el «if». ¿Qué pide la condición?'),
      ], 'Busca la causa que trae el resultado.'),
      16: q('Una oración con «if» tiene dos mitades. ¿Dónde va la coma cuando el «if» va primero?', [
        no('Antes del «if»', 'El «if» abre la oración: no hay nada antes que separar.'),
        si('Al final de la condición'),
        no('No lleva coma', 'Cuando la condición va primero, algo separa las dos mitades. ¿Dónde termina la primera?'),
      ], 'Las dos mitades encajan.'),
      18: q('«If he ___ hard, he will win.» ¿Qué va?', [
        no('will work', 'En español: «si él trabaja duro», en presente. El futuro ya está en la otra mitad.'),
        no('work', 'Casi. Pero «he» es una sola persona: ¿qué le falta al verbo en presente?'),
        si('works'),
      ], 'Revisa cada pedazo.'),
      19: q('«If you hurry, you won\'t be late.» ¿Qué quiere decir «hurry»?', [
        no('Herir', '«Hurry» se parece a «hurt», que es doler. Aquí hablan de no llegar tarde. ¿Qué haces cuando vas tarde?'),
        si('Apurarse'),
        no('Esperar', 'Si esperas, llegas más tarde. Busca lo contrario.'),
      ], 'Palabras para oraciones con if.'),
      21: {
        antes: [{ elige: 'El horario dice que el bus sale a las siete. ¿Qué palabra usas?', opciones: [
          no('Might', 'Might deja la duda. ¿Un horario fijo deja dudas?'),
          si('Will'),
          no('Won\'t', 'Eso dice que no saldrá. Pero el horario dice lo contrario.'),
        ], bien: 'Las pistas dicen cuánto de seguro es algo.' }],
        despues: [{ vamos: 21, otra: 'Piensa en el pronóstico del clima: «seguro hay sol», «quizá llueva» o «imposible que nieve en la costa». Cada uno es una de las tres palabras.' }],
      },
      23: {
        antes: [{ elige: 'Primera: «If I plant a seed, a tree will grow.» ¿Con qué empieza la que sigue en la cadena?', opciones: [
          no('If I plant a seed', 'Eso es repetir la primera. La siguiente arranca donde la anterior terminó.'),
          si('If the tree grows'),
          no('If the birds sing', 'Las aves vienen más adelante. ¿Qué fue lo último que pasó en la primera?'),
        ], bien: 'Mira cómo se encadenan.' }],
        despues: [{ vamos: 23, otra: 'Es como fichas de dominó: el número del final de una ficha tiene que ser el del comienzo de la siguiente.' }],
      },
      24: q('«If I miss the bus, I will walk.» ¿Qué quiere decir «miss the bus»?', [
        no('Extrañar el bus', '«Miss» sí puede ser extrañar, pero con un bus... ¿qué te pasa si llegas tarde al paradero?'),
        si('Perder el bus'),
        no('Subirse al bus', 'Si te subes, no tendrías que caminar. ¿Por qué caminas?'),
      ], 'Palabras de la mañana.'),
      26: q('«I will go if she calls.» ¿Cuál es la condición?', [
        no('I will go', 'Eso es lo que pasará. La condición es lo que tiene que pasar antes.'),
        si('If she calls'),
        no('No tiene condición porque el if no va primero', 'El «if» puede ir en la mitad. Lo que va pegado a él sigue siendo la condición.'),
      ], 'El if puede ir al comienzo o en la mitad.'),
      28: q('«If the bell ___, we will go out.» El hueco está junto al «if». ¿Qué va?', [
        no('will ring', 'La mitad con «if» no lleva futuro. ¿Cómo lo dirías en español? «Si el timbre...»'),
        si('rings'),
        no('ring', 'El timbre es una sola cosa. ¿Qué le falta al verbo?'),
      ], 'Primero mira en qué mitad está el hueco.'),
      29: q('«If you practise, you will play better.» ¿Qué gana quien practica?', [
        no('Jugar peor', 'Practicar no empeora. Mira la palabra «better».'),
        si('Jugar mejor'),
        no('Jugar más tiempo', 'No dice cuánto tiempo. «Better» habla de qué tan bien.'),
      ], 'Más palabras para las oraciones.'),
      31: q('¿Cuál está bien escrita?', [
        no('She might goes', 'Después de «might» el verbo va sin cambios, aunque sea «she».'),
        no('If it will rain, we will stay', 'Esa mitad con «if» tiene un futuro de más.'),
        si('We won\'t forget'),
      ], 'Errores que se repiten con if.'),
      33: q('«If you arrive late, the film will start without you.» ¿Qué se deduce?', [
        no('Que la película es de miedo', 'No hay ni una pista sobre el tipo de película.'),
        si('Que conviene llegar a tiempo'),
        no('Que no te dejan entrar', 'El texto dice que la película empieza, no que te cierren la puerta.'),
      ], 'Una condición puede esconder un consejo.'),
      34: { antes: [{ solo: 'cero', di: 'Para deducir, pregúntate **por qué** se haría así. Si cambian el partido a un sitio cuando llueve, ¿qué tiene ese sitio?' }] },
      35: q('Aviso: «If you lose your ticket, you will pay again». ¿Qué frase dice lo mismo?', [
        no('You won\'t pay if you lose your ticket', 'Cambió el resultado. ¿El aviso dice que no pagas?'),
        no('You will get a free ticket', 'Nada en el aviso regala tiquetes. Compara condición y resultado.'),
        si('If your ticket is lost, you have to pay again'),
      ], 'Compara la condición y el resultado.'),
      36: { pistas: ['El hueco está en la mitad sin «if».', 'Volver mañana es algo que pasará: ¿qué palabra anuncia el futuro?'] },
    },
    final: { elige: 'Para cerrar: «If it ___ sunny tomorrow, we ___ swim in the lake.» ¿Qué va?', opciones: [
      no('will be / swim', 'Los tiempos quedaron al revés: el futuro va en el resultado, no junto al «if».'),
      si('is / will'),
      no('is / might swims', 'La primera mitad está bien, pero después de «might» el verbo no lleva -s.'),
    ], bien: 'Condición, resultado y qué tan seguro: ya planeas cualquier paseo.' },
    nota: 'Solo se trabaja el «if» de lo posible (primer condicional). Hay otros usos de «if» que no entran en esta lección.',
  };
})();
;
//#archivo js/tutor-icf-en-modales-3.js
// Clase con tutor de icf-en-modales-3 (la voz pasiva en una fábrica de chocolate: is, are, was, were, will be y by).
// Errores típicos de un hispanohablante: «is make», «the doors is closed», leer «by the window» como quien actúa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-modales-3'] = {
    saludo: 'Hoy recorres una fábrica de chocolate y aprendes a contar **lo que le pasa** a algo: el cacao se tuesta, se muele, se envuelve. Tú predices y luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    pasos: {
      0: q('Dentro de la mazorca de cacao hay «beans». ¿Qué crees que son?', [
        no('Frijoles para comer', '«Beans» sí puede ser frijol, pero aquí estamos dentro del fruto del cacao. ¿De qué está hecho el chocolate?'),
        si('Los granos de cacao'),
        no('Las hojas del árbol', 'Las hojas están por fuera. Dentro de la mazorca hay algo pequeño y duro.'),
      ], 'Las palabras de la fábrica.'),
      1: q('Al final el chocolate se pone en un «mould». ¿Para qué sirve?', [
        no('Para que se dañe', 'Suena a «moho», pero es un falso amigo. ¿Qué le da su forma a una barra?'),
        si('Para darle forma'),
        no('Para hornearlo', 'Para calentar está el «oven». El «mould» es otra cosa.'),
      ], 'Las cosas de la fábrica.'),
      3: q('«Grind» es moler. ¿Cómo crees que se dice «molido»?', [
        no('Grinded', 'Este verbo no sigue la regla de -ed. Cambia por dentro, como «find, found».'),
        si('Ground'),
        no('Grind', 'Esa es la acción. Buscas lo ya hecho, y cambia de forma.'),
      ], 'Cada acción tiene su participio.'),
      4: q('«Keep» es guardar. ¿Cuál crees que es su participio?', [
        no('Keeped', 'Este es de los especiales: no lleva -ed. Piensa en «sleep, slept».'),
        si('Kept'),
        no('Keeping', 'Con -ing la acción todavía sigue. Buscas lo ya guardado.'),
      ], 'Sigue el chocolate hasta la caja.'),
      6: q('En la tienda dice «Chocolate is sold here». ¿Qué pasa con el chocolate?', [
        no('Está solo', '«Sold» se parece a «solo», pero es un falso amigo. ¿Qué se hace en una tienda?'),
        si('Se vende'),
        no('Se regala', 'Regalar es «give». En una tienda se hace otra cosa.'),
      ], 'La tienda y las reglas de la visita.'),
      7: q('«Thirty thousand bars.» ¿Cuántas barras son?', [
        no('Trescientas', '«Thousand» no es cien. Cien es «hundred». ¿Qué número es más grande?'),
        si('Treinta mil'),
        no('Trece mil', '«Thirty» y «thirteen» se confunden. Thirty termina en -ty, como las decenas.'),
      ], 'Cantidades y tiempo.'),
      9: q('«We are not sure yet.» ¿Qué dice «yet» aquí?', [
        no('Ya', 'En una oración negativa, «yet» no es «ya». ¿Están seguros, o les falta un poco para estarlo?'),
        si('Todavía'),
        no('Nunca', 'Nunca es «never». «Yet» deja abierta la puerta: quizá luego sí.'),
      ], 'Unas palabras más para el final.'),
      10: q('«My dad washes the car.» Si quieres que el carro sea el protagonista, ¿qué va primero?', [
        no('My dad', 'Así ya está: él es quien hace. El protagonista nuevo es lo que recibe.'),
        si('The car'),
        no('Washes', 'Una oración en inglés casi nunca empieza por la acción. ¿Qué cosa recibe el lavado?'),
      ], 'Quién hace y qué recibe.'),
      12: q('«The car is washed.» ¿Qué sabes de quién lo lavó?', [
        no('Que lo lavó el carro mismo', 'Un carro no se lava solo. ¿La oración nombra a alguien?'),
        si('Nada: no lo dice'),
        no('Que fue el papá', 'El papá estaba en otra oración. En esta, ¿aparece?'),
      ], 'Lo que le pasa a una cosa.'),
      14: q('«The apples ___ washed.» ¿Qué va?', [
        no('is', 'Cuenta las manzanas: ¿una o varias?'),
        si('are'),
        no('wash', 'Ya está «washed». Falta el verbo que va antes y que cambia según cuántas cosas son.'),
      ], 'La receta de la pasiva.'),
      16: {
        antes: [{ elige: '«The basket is made by hand.» ¿Qué dice «by hand»?', opciones: [
          no('Quién la hizo: una mano', 'Una mano no es una persona. ¿Dice quién, o de qué manera se hizo?'),
          si('Cómo se hizo: a mano'),
          no('Dónde está: junto a la mano', 'Nada dice que esté junto a algo. Habla de la manera de hacerla.'),
        ], bien: '«By» tiene tres trabajos. Míralos.' }],
        despues: [{ vamos: 16, otra: 'Piensa en «por» en español: «escrito por Ana» dice quién, «por correo» dice cómo y «por aquí» dice dónde. Lo que sigue decide.' }],
      },
      18: {
        antes: [{ elige: '«My uncle fixes the radio.» ¿Cuál es la pasiva?', opciones: [
          no('The radio fixes my uncle', 'Así el radio arreglaría al tío. Falta el verbo que marca que lo arreglan.'),
          no('The radio is fix by my uncle', 'Vas bien, pero después de «is» va la forma de lo ya hecho.'),
          si('The radio is fixed by my uncle'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 18, otra: 'Como cambiar la foto de perfil: la misma escena, pero ahora sale de frente el radio y el tío queda en la esquina, con «by».' }],
      },
      19: q('«My aunt makes bread.» En pasiva, ¿cómo queda el verbo?', [
        no('is maked', '«Make» es de los especiales: no lleva -ed.'),
        si('is made'),
        no('are made', 'Cuenta lo que pasa al frente: ¿«bread» es una cosa o varias?'),
      ], 'Practica con otras palabras.'),
      20: { antes: [{ solo: 'cero', di: 'Ve por cajas: primero lo que **recibe** (las puertas), luego «are» porque son varias, luego el participio y al final «by» con quien actúa.' }] },
      21: q('¿Cuál de estos «by» dice **quién** actúa?', [
        no('by the tree', 'Un árbol no hace nada aquí. Ese «by» dice dónde está algo.'),
        no('by hand', 'Eso dice la manera. Busca una persona.'),
        si('by the neighbours'),
      ], 'Para hallar quién actúa, mira lo que sigue a «by».'),
      22: q('«The sacks are brought by women.» ¿Qué es «brought»?', [
        no('Comprado', 'Comprado es «bought», casi igual. Mira la «r»: viene de «bring».'),
        si('Traído'),
        no('Roto', 'Roto es «broken». Este viene de «bring», traer.'),
      ], 'Palabras de la fábrica.'),
      24: q('Una receta dice «Finally, the juice is served». ¿Cuándo pasa eso?', [
        no('Al principio', '«First» es el comienzo. «Finally» suena a otra cosa.'),
        si('Al final'),
        no('En la mitad', 'En la mitad van «next» y «then». Esta palabra cierra.'),
      ], 'Un proceso se cuenta en orden.'),
      26: q('¿Cómo dirías «las cartas fueron enviadas»?', [
        no('The letters was sent', 'Es pasado, bien, pero cuenta las cartas.'),
        si('The letters were sent'),
        no('The letters were send', 'El pasado ya lo marca el primer verbo. El segundo va en la forma de lo hecho.'),
      ], 'La pasiva también va al pasado y al futuro.'),
      28: q('«Tomorrow the bars ___ wrapped.» ¿Qué va?', [
        no('will', '«Will» solo no alcanza: le falta un compañero antes del participio.'),
        no('are', '«Are» es de hoy. ¿Qué palabra avisa cuándo pasa?'),
        si('will be'),
      ], 'Dos preguntas: cuándo y cuántas cosas.'),
      29: q('«The pot is filled with milk.» ¿Qué le pasa a la olla?', [
        no('Se vacía', 'Fíjate en «with milk»: ¿le ponen o le quitan?'),
        si('Se llena de leche'),
        no('Se calienta', 'Calentar sería otra acción. «Filled» habla de lo que tiene adentro.'),
      ], 'Más palabras para completar.'),
      31: q('Un aviso: «Shoes ___ left outside». ¿Qué va?', [
        no('is', 'Los zapatos son dos o más. ¿Qué forma pide eso?'),
        si('are'),
        no('leave', 'Ya está «left». Falta el verbo de antes.'),
      ], 'Así se completa un aviso.'),
      32: q('Un aviso dice «Pay at the desk». ¿Dónde pagas?', [
        no('En el escritorio de tu casa', '«Desk» sí puede ser escritorio, pero estás en una tienda. ¿Dónde se paga ahí?'),
        si('En el mostrador'),
        no('En la puerta', 'Puerta es «door». «Desk» es una mesa donde atienden.'),
      ], 'Palabras de avisos.'),
      34: q('¿Cuál está bien escrita?', [
        no('The cake is make', 'Después de «is» no va la acción sin cambiar: va lo ya hecho.'),
        no('The doors is closed', 'Cuenta las puertas: ¿una o varias? El verbo de antes tiene que coincidir.'),
        si('The doors are closed'),
      ], 'Cuatro errores de la pasiva.'),
      36: q('«We are cooking lunch.» ¿Es pasiva?', [
        no('Sí, porque tiene «are»', 'Tener «are» no basta. ¿Lo que sigue es una forma con -ing o lo ya hecho?'),
        si('No: nosotros hacemos la acción'),
        no('Sí, porque habla del almuerzo', 'El almuerzo está ahí, pero va después. ¿Quién va adelante, y hace o le hacen?'),
      ], 'La pregunta clave: ¿hace o le hacen?'),
      38: q('Regla: no hay comida en el salón. «So we ate in the garden.» ¿Qué se deduce?', [
        no('Que comieron sándwiches', 'Qué comieron no aparece por ningún lado.'),
        si('Que no comieron en el salón'),
        no('Nada: no se puede deducir', 'Junta la regla y lo que hicieron. ¿Dónde no comieron?'),
      ], 'Una regla deja pistas.'),
      40: q('Aviso: «Bikes are repaired here on Saturdays». ¿Cuál dice lo mismo?', [
        no('You can buy bikes here on Saturdays', 'Comprar no es arreglar. Mira bien la acción.'),
        no('The shop is closed on Saturdays', 'Si cerraran, no arreglarían nada. Es lo contrario.'),
        si('Someone fixes bikes here on Saturdays'),
      ], 'Activa y pasiva pueden decir lo mismo.'),
      41: { pistas: ['Mira la palabra de tiempo del comienzo.', 'Son dos ventanas: busca la forma del pasado para varias.'] },
    },
    final: { elige: 'Para cerrar: «Mañana las cajas serán llevadas por los campesinos.» ¿Cuál es?', opciones: [
      no('The boxes are carried by the farmers tomorrow', 'Ese verbo es de hoy, pero la frase habla de mañana.'),
      si('The boxes will be carried by the farmers'),
      no('The farmers will be carried by the boxes', 'Quedó al revés: las cajas cargarían a los campesinos.'),
    ], bien: 'Lo que recibe al frente, be con su tiempo y el participio: ya cuentas cualquier proceso.' },
    nota: 'Solo se trabaja la pasiva con is, are, was, were y will be. Hay otras formas, como «has been made», que no entran aquí.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-1.js
// Clase con tutor de icf-en-palabras-1 (mercado, comida, a/an/some, precios, pedir en un restaurante). Errores de
// hispanohablante: «How many» para el precio, «a orange», «I like» por «quisiera», «Can I has».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-1'] = {
    saludo: 'Hoy vamos de mercado en inglés: la comida, cuánto comprar, cuánto cuesta y cómo pedir en un restaurante. Tú adivinas antes de cada explicación.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Tu mamá escribe una «shopping list». ¿Qué es?', [
        no('Una lista de tiendas para visitar', 'No es de lugares. «Shopping» es hacer compras: ¿qué anotas antes de ir?'),
        si('La lista del mercado'),
        no('El recibo de lo que ya pagaste', 'El recibo llega después. Esta se escribe antes de salir.'),
      ], 'Mira las palabras del lugar.'),
      1: q('«We do not need sugar.» ¿Compras azúcar?', [
        no('Sí, la necesitamos', 'Fíjate en «do not» antes del verbo: ¿qué hace con «need»?'),
        si('No: no la necesitamos'),
        no('Sí, pero poca', 'No dice cantidad. El «do not» niega toda la necesidad.'),
      ]),
      2: q('«The market is busy.» ¿Cómo está el mercado?', [
        no('Cerrado', 'Cerrado sería «closed». «Busy» habla de la gente.'),
        si('Lleno de gente'),
        no('Ocupado en otra cosa, sin atender', 'Es la traducción literal de «ocupado», pero un lugar «busy» es otra cosa. ¿Cómo se ve un mercado a mediodía?'),
      ]),
      3: { pistas: ['Una es de tiempo y dos dicen lo que se hace.'] },
      4: q('«Rice» suena «rais». ¿Qué es?', [
        no('Risa', 'Suena parecido a «risa», pero es comida. Piensa en lo que va con el pollo.'),
        si('Arroz'),
        no('Ración', 'No es una cantidad: es un alimento blanco en granos.'),
      ]),
      5: { pistas: ['Una se hornea, otra se cocina en olla y otra la pone la gallina.'] },
      7: q('«Carrot» suena «kérot». ¿Qué crees que es?', [
        no('Carro', 'Suena parecido, pero estamos en el mercado. Es una verdura naranja.'),
        si('Zanahoria'),
        no('Caramelo', 'Es dulce a veces, pero sale de la tierra y es naranja.'),
      ]),
      8: { pistas: ['Una es una fruta roja pequeña; las otras dos salen de la tierra.'] },
      9: q('La lista dice «a bag of beans». ¿Qué compras?', [
        no('Una bolsa vacía', 'La bolsa viene con algo adentro. ¿Qué dice después de «of»?'),
        si('Una bolsa de fríjoles'),
        no('Fríjoles sueltos, los que quieras', 'La lista dice cuánto: una bolsa. No es a tu gusto.'),
      ]),
      10: q('«A glass of milk.» ¿Qué es «glass» aquí?', [
        no('Vidrio', '«Glass» también es vidrio, pero aquí mide una bebida. ¿En qué tomas leche?'),
        si('Un vaso'),
        no('Una botella', 'Botella es «bottle». Esto es lo que usas en la mesa.'),
      ]),
      11: { pistas: ['Mira el primer pedazo de cada renglón: número, bolsa o vaso.'] },
      12: { antes: [{ solo: 'cero', di: 'Lee de a pedazos: primero el número o el recipiente, después la cosa. Solo eso compras.' }] },
      13: q('¿Cómo dices «una cebolla»: «a onion» o «an onion»?', [
        no('«a onion»', 'Dilo en voz alta: dos vocales chocan. ¿Qué agrega el inglés para separarlas?'),
        si('«an onion»'),
        no('«some onion»', '«Some» es para varias o para algo sin contar. Es una sola cebolla.'),
      ]),
      14: { pistas: ['Mira la palabra de antes y si la fruta termina en «s».'] },
      15: {
        antes: [{ elige: '¿Qué va con «sugar», que no se cuenta?', opciones: [
          no('«a sugar»', 'No dices «un azúcar» en el mercado. ¿Se pueden contar los granos uno a uno?'),
          no('«an sugar»', 'Además empieza con consonante. Pero el problema es otro: ¿se cuenta?'),
          si('«some sugar»'),
        ], bien: 'Dos preguntas lo deciden. Mira.' }],
        despues: [{ vamos: 15, otra: 'Piensa en una caja de huevos: los cuentas uno por uno (a, an). La leche la mides en vasos: no cuentas «una leche», dices «algo de» (some).' }],
      },
      16: q('«___ apple pie.» ¿«A» o «an»?', [
        no('«a», porque «pie» empieza con p', 'Lo que manda es la palabra que va justo después del hueco. ¿Cuál es?'),
        si('«an», porque sigue «apple»'),
        no('«some», porque es un pastel', 'Es un solo pastel. Solo falta decidir entre las dos para una cosa.'),
      ]),
      17: { pistas: ['Cuenta y escucha el primer sonido.'] },
      18: { pistas: ['Revisa el número y el sonido con que empieza.'] },
      19: q('¿Cómo crees que se pregunta el precio en inglés?', [
        no('«How many is it?»', '«Many» es para contar cosas: cuántas. El precio no se cuenta así.'),
        si('«How much is it?»'),
        no('«What cost?»', 'Le faltan piezas. El inglés usa dos palabras fijas para preguntar cuánto.'),
      ]),
      20: { pistas: ['Una de las palabras de precio quiere decir que cuesta poco.'] },
      21: { antes: [{ solo: 'cero', di: 'Cuando alguien entrega algo, en inglés dice «Here you are»: aquí tienes. Y el precio se pide con «How much».' }] },
      22: {
        antes: [{ elige: '«The bread costs nine thousand pesos.» ¿Cuánto vale el pan?', opciones: [
          no('Novecientos pesos', '«Thousand» no es cien. ¿Cuántos ceros tiene mil?'),
          si('Nueve mil pesos'),
          no('Noventa mil pesos', 'Noventa sería «ninety». Aquí dice «nine».'),
        ], bien: 'Mira cómo se leen los miles.' }],
        despues: [{ vamos: 22, otra: 'Es como leer un billete: el número grande te dice cuántos billetes de mil necesitas. «Nine thousand» son nueve billetes de mil.' }],
      },
      23: q('«The mangoes ___ cheap.» ¿«Is» o «are»?', [
        no('«is», porque es un precio', 'Fíjate en el sujeto: ¿cuántos mangos son?'),
        si('«are»'),
        no('Ninguno: no lleva verbo', 'En inglés toda oración lleva verbo. Solo falta escoger según cuántos son.'),
      ]),
      24: { pistas: ['Busca la palabra del número antes de «thousand».'] },
      25: { pistas: ['«Eight» es ocho.'] },
      26: q('En el restaurante, ¿cuál es la forma más cortés de pedir sopa?', [
        no('«I want soup»', 'Se entiende, pero suena brusco, como «quiero sopa ya». Hay una forma más suave.'),
        si('«I would like soup, please»'),
        no('«I like soup»', 'Eso dice que te gusta la sopa en general, no que la estás pidiendo.'),
      ]),
      27: q('«They sit at a small table.» ¿Qué hacen?', [
        no('Se paran junto a una mesa grande', 'Pararse es «stand». Y «small» no es grande.'),
        si('Se sientan en una mesa pequeña'),
        no('Ponen una mesa pequeña', 'Poner es «put». «Sit» es lo que haces con el cuerpo en una silla.'),
      ]),
      28: q('«Rice with chicken. No salad.» ¿Qué te traen?', [
        no('Arroz, pollo y ensalada', 'Mira la palabra «No» antes de la ensalada: ¿qué hace?'),
        si('Arroz con pollo, sin ensalada'),
        no('Solo ensalada', 'La ensalada es justo la que se quita. «With» une el arroz y el pollo.'),
      ]),
      29: { pistas: ['«No» quita una comida; «with» la acompaña.'] },
      30: { pistas: ['Busca «please» y la expresión de quisiera.'] },
      31: q('«Put the cheese in the fridge.» ¿Dónde va el queso?', [
        no('En la alacena', 'La alacena es «cupboard», para lo seco. El queso necesita frío.'),
        si('En la nevera'),
        no('En la mesa', 'La mesa es «table». ¿Dónde se guarda lo que se daña con el calor?'),
      ]),
      32: { pistas: ['Mira la última palabra de cada oración.'] },
      33: q('Preguntas el precio de los mangos. ¿Cuál está bien?', [
        no('«How much is the mangoes?»', 'Los mangos son varios. ¿Qué forma del verbo va con varios?'),
        si('«How much are the mangoes?»'),
        no('«How much the mangoes are?»', 'En la pregunta el verbo va antes de la cosa, no al final.'),
      ]),
      34: q('Quieres que te den agua. ¿Cuál pregunta está bien?', [
        no('«Can I has water, please?»', 'Después de «can» el verbo no cambia por la persona. ¿Cómo queda?'),
        si('«Can I have water, please?»'),
        no('«Can I to have water, please?»', 'Después de «can» no va «to». El verbo va solo.'),
      ]),
      35: { antes: [{ solo: 'cero', di: 'Orden fijo: «How much», luego el verbo, luego la cosa. Las zanahorias son varias: piensa qué verbo pide eso.' }], pistas: ['Las zanahorias son varias.'] },
      36: { pistas: ['Empieza con «Can I» y el verbo va sin «s».'] },
      37: {
        antes: [{ elige: '«I would like» y «I like» se parecen. ¿Qué es «I would like»?', opciones: [
          no('Me gusta', 'Esa es la otra. «Would» le da un tono de pedir algo ahora.'),
          si('Quisiera'),
          no('Me gustaba antes', '«Would» no habla del pasado aquí: suaviza un pedido.'),
        ], bien: 'Mira los tres pares que confunden.' }],
        despues: [{ vamos: 37, otra: '«I like pizza» es tu gusto de siempre, como decir que eres hincha de un equipo. «I would like pizza» es lo que pides hoy en la mesa.' }],
      },
      38: { pistas: ['Busca «would», «favourite» y «not».'] },
      39: q('«It is a white drink. It comes from a cow.» ¿Qué es?', [
        no('water', 'El agua se bebe, sí, pero ¿es blanca y viene de la vaca?'),
        no('bread', 'El pan es comida, no se bebe.'),
        si('milk'),
      ]),
      40: { pistas: ['Amarillo, dulce y le gusta al mico.'] },
      41: { pistas: ['Las dos palabras que preguntan cuánto, y una sola piña.'] },
    },
    final: { elige: 'Para cerrar: en la tienda quieres dos naranjas y preguntar cuánto valen. ¿Qué dices?', opciones: [
      no('«I like two orange. How many is it?»', 'Tres problemas: «like» no es pedir, dos naranjas llevan «s» y el precio no se pregunta con «many».'),
      si('«I would like two oranges, please. How much are they?»'),
      no('«Can I has two oranges? How much is they?»', 'Después de «can» el verbo no cambia, y con varias cosas va «are».'),
    ], bien: 'Pedir con cortesía, el plural y el precio: ya haces mercado en inglés.' },
    nota: '«Favourite» es la forma británica; en Estados Unidos se escribe «favorite». Las pronunciaciones con letras del español son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-2.js
// Clase con tutor de icf-en-palabras-2 (el cuerpo, «me duele», males, quién atiende, recetas y órdenes del cuerpo).
// Errores de hispanohablante: «The head hurts me», «my eyes hurts», «teeths», confundir left y right o hand y head.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-2'] = {
    saludo: 'Hoy vas a hablar del cuerpo en inglés: decir qué te duele, a quién ir y entender una receta. Primero adivinas tú; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«Sick» es enfermo. ¿Cuál crees que es lo contrario?', [
        no('«busy»', '«Busy» es ocupado: tiene mucho que hacer, no habla de salud.'),
        si('«healthy»'),
        no('«nurse»', 'Esa es una persona que te cuida, no cómo estás.'),
      ]),
      1: q('«Many students wait near her door.» ¿Qué hacen los estudiantes?', [
        no('Entran por su puerta', 'Entrar es «come in». «Wait» es otra cosa que haces en una fila.'),
        si('Esperan cerca de su puerta'),
        no('Preguntan por ella', 'Preguntar es «ask». Mira el verbo justo después de «students».'),
      ]),
      2: q('La enfermera pregunta «What is the matter?». ¿Qué quiere saber?', [
        no('De qué está hecho algo', 'Es un falso amigo de «materia». En una enfermería, ¿qué te preguntan primero?'),
        si('Qué te pasa'),
        no('Qué hora es', 'La hora se pregunta con «time». Ella quiere saber de tu malestar.'),
      ]),
      3: { pistas: ['Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.'] },
      4: q('«Tooth» es un diente. ¿Cómo crees que se dice «dientes»?', [
        no('«tooths»', 'Es lo lógico, pero esta palabra es rebelde: no agrega «s», cambia por dentro.'),
        si('«teeth»'),
        no('«toothes»', 'Tampoco agrega «es». Fíjate en las vocales del medio.'),
      ]),
      5: { pistas: ['Una huele, otra ve y otra come.'] },
      6: q('«Foot» es un pie. ¿Y dos pies?', [
        no('«foots»', 'Como «tooth», esta también es rebelde: cambia sus vocales.'),
        si('«feet»'),
        no('«footes»', 'No agrega letras al final. Piensa en lo que pasó con los dientes.'),
      ]),
      7: { pistas: ['Piensa dónde está cada una en el muñeco.'] },
      8: q('«Knee» se escribe con «k». ¿Cómo crees que suena?', [
        no('«kní», con la k', 'En inglés esa «k» antes de «n» está muda, como la «h» del español.'),
        si('«ni», sin la k'),
        no('«kéne»', 'Ni la «k» ni la «e» final suenan. Prueba con un sonido corto.'),
      ]),
      9: q('«I hear with my ___.» ¿Qué parte va?', [
        no('«eyes»', 'Con los ojos ves, «I see». ¿Con qué oyes?'),
        si('«ears»'),
        no('«hands»', 'Con las manos escribes o tocas.'),
      ], 'Une cada parte con lo que hace.'),
      10: { pistas: ['Una dobla la pierna, otra une el brazo y otra está en la mano.'] },
      11: { pistas: ['Dos de ellas quedan arriba de la cintura.'] },
      12: {
        antes: [{ elige: 'Quieres decir «me duele el brazo». ¿Cuál crees que está bien?', opciones: [
          no('«The arm hurts me»', 'Es traducir palabra a palabra desde el español. En inglés el brazo es «tuyo» y él duele solo.'),
          si('«My arm hurts»'),
          no('«I hurt the arm»', 'Eso sería que tú lastimaste el brazo, como un golpe que diste.'),
        ], bien: 'Mira el orden inglés.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como el carro que «hace ruido»: en inglés la parte es la que se queja. «My arm hurts»: mi brazo se queja.' }],
      },
      13: { pistas: ['Con varias partes, el verbo va sin «s».'] },
      14: { antes: [{ solo: 'cero', di: '«How long» pregunta cuánto tiempo hace. Primero responde qué te duele y luego desde cuándo.' }] },
      15: q('«My teeth ___.» ¿«Hurt» o «hurts»?', [
        no('«hurts», porque «teeth» no lleva «s»', '«Teeth» no tiene «s», pero ya es plural: son varios dientes.'),
        si('«hurt»'),
        no('Las dos sirven', 'El verbo depende de cuántas partes duelen. ¿Uno o varios dientes?'),
      ]),
      16: q('Tu hermano tiene gripa. ¿Cuál está bien?', [
        no('«He have a cold»', 'Con «he» el verbo «have» cambia de forma. ¿Cómo?'),
        si('«He has a cold»'),
        no('«He is a cold»', 'Él no «es» una gripa: la tiene.'),
      ]),
      17: { pistas: ['«Tooth» es muela o diente; «ache» es dolor.'] },
      18: { pistas: ['Son varios dedos.'] },
      19: q('Necesitas comprar un jarabe. ¿A quién le pides?', [
        no('Al «doctor»', 'El médico te revisa y receta, pero no vende.'),
        si('Al «pharmacist»'),
        no('Al «dentist»', 'Ese solo cuida dientes.'),
      ]),
      20: { pistas: ['Cada persona se ocupa de una cosa distinta.'] },
      21: q('Te duele una muela. ¿A quién vas?', [
        no('Al «pharmacist»', 'Puede venderte algo para el dolor, pero no te arregla la muela.'),
        no('Al «doctor»', 'El médico general atiende el cuerpo. Para muelas hay un especialista.'),
        si('Al «dentist»'),
      ]),
      22: q('Te diste un golpe y se hinchó. La enfermera dice «Put some ice on it». ¿Qué te pone?', [
        no('Una pastilla', 'La pastilla es «pill». Esto se pone encima y está frío.'),
        si('Hielo'),
        no('Jarabe', 'El jarabe es «syrup» y se toma con cuchara.'),
      ]),
      23: { pistas: ['Dientes, todo el cuerpo o comprar.'] },
      24: { pistas: ['Es un líquido para la tos.'] },
      25: q('La receta dice «Take it twice a day». ¿Cuántas veces al día?', [
        no('Una vez', 'Una vez es «once». «Twice» suena parecido a «two».'),
        si('Dos veces'),
        no('Cada dos horas', 'Eso sería «every two hours». «Twice a day» cuenta veces en el día.'),
      ]),
      26: {
        antes: [{ elige: '«Every four hours», empezando a las 8:00. ¿Cuándo es la tercera toma?', opciones: [
          no('A las 12:00', 'Esa es la segunda. Cuenta otra vez desde ahí.'),
          si('A las 16:00'),
          no('A las 20:00', 'Esa sería la cuarta. Cuenta: 8:00 es la primera.'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 26, otra: 'Como el bus que pasa cada cuatro horas por el paradero: anotas la primera salida y vas sumando cuatro cada vez.' }],
      },
      27: q('«Drink water and rest in bed.» ¿Qué te piden?', [
        no('Comer y salir a caminar', 'Comer es «eat». «Rest in bed» es lo contrario de salir.'),
        si('Tomar agua y descansar en cama'),
        no('Tomar el remedio en el desayuno', 'Desayuno es «breakfast»; no aparece aquí.'),
      ]),
      28: { pistas: ['Once, twice y three times.'] },
      29: q('El médico dice «Open your mouth». ¿Qué haces?', [
        no('Cierro la boca', 'Cerrar es «close». «Open» es lo contrario.'),
        si('Abro la boca'),
        no('Me toco la boca', 'Tocar es «touch». Mira el verbo del comienzo.'),
      ]),
      30: { pistas: ['Mira el verbo y después la parte del cuerpo.'] },
      31: q('«Raise your left hand.» ¿Qué haces?', [
        no('Levanto la mano derecha', 'Derecha es «right». «Left» es la otra.'),
        si('Levanto la mano izquierda'),
        no('Doblo la mano izquierda', 'Doblar es «bend». «Raise» es subir.'),
      ]),
      32: {
        antes: [{ elige: '«Put your right hand on your stomach.» ¿Dónde pones la mano derecha?', opciones: [
          no('En la cabeza', 'La cabeza es «head». Busca la última parte de la orden.'),
          si('Sobre el estómago'),
          no('En la espalda', 'La espalda es «back». Lee la palabra después de «on your».'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 32, otra: 'Como una receta de cocina: primero el verbo (qué haces), luego el lado (cuál), luego la parte y al final dónde. Un ingrediente a la vez.' }],
      },
      33: q('«The children wash their hands.» ¿Las manos de quién?', [
        no('Las del profesor', 'Si fueran de él diría «his». «Their» mira a un grupo.'),
        si('Las de los niños'),
        no('Las de ella', 'Las de ella serían «her hands».'),
      ]),
      34: { pistas: ['Mira el verbo y luego el lado.'] },
      35: { antes: [{ solo: 'cero', di: 'Doblar es «bend», derecha es «right» y rodilla es «knee». Busca la orden que tiene las tres.' }] },
      36: q('¿Cuál está bien?', [
        no('«The head hurts me»', 'Es la forma del español. En inglés la parte lleva «my» y duele sola.'),
        si('«My head hurts»'),
        no('«My hand hurts», si te duele la cabeza', 'Ojo, «hand» es mano. Se parecen pero son partes distintas.'),
      ]),
      37: { pistas: ['Dos se parecen: mira las letras del medio.'] },
      38: q('«What\'s the matter?» ¿Cuál es la mejor respuesta?', [
        no('«It\'s ten o\'clock»', 'Eso responde la hora. Te preguntaron otra cosa.'),
        si('«My leg hurts»'),
        no('«Yes, I am»', 'Esa contesta una pregunta de sí o no. Esta pide que cuentes algo.'),
      ]),
      39: { pistas: ['Te preguntan si necesitas ayuda porque te ves enfermo.'] },
      40: { pistas: ['«Tooth» es diente o muela.'] },
    },
    final: { elige: 'Para cerrar: tu prima tiene tos y le duelen los ojos. ¿Qué dices?', opciones: [
      no('«She have a cough and the eyes hurt her»', 'Con «she» va «has», y en inglés la parte lleva «her» delante y duele sola.'),
      no('«She has a cough and her eyes hurts»', 'Casi. Los ojos son dos: ¿el verbo lleva «s»?'),
      si('«She has a cough and her eyes hurt»'),
    ], bien: 'El mal con «has», la parte con su dueño y el verbo según cuántas: ya cuentas qué te pasa.' },
    nota: '«Cold» es resfriado; en Colombia lo llamamos gripa, aunque la gripa fuerte en inglés es «flu».',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-3.js
// Clase con tutor de icf-en-palabras-3 (ropa, colores, clima, empacar, first/then/finally). Errores de hispanohablante:
// el color después de la cosa («a shirt blue»), «a trousers», «blues shoes», «Is sunny» y «she wear».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-3'] = {
    saludo: 'Hoy vas a vestirte en inglés: la ropa, los colores, el clima y qué empacar para un viaje. Primero adivinas tú y después lo vemos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('«It is cold.» ¿Qué crees que quiere decir?', [
        no('Hace calor', 'Calor sería «hot». Esta palabra empieza con «c», como «congelado».'),
        si('Hace frío'),
        no('Está nublado', 'Las nubes son «clouds». Esta habla de la temperatura.'),
      ]),
      1: q('«We need jackets because it is cold.» ¿Qué hace «because»?', [
        no('Dice cuándo', 'Cuándo se dice con «on Friday» o «today». Esta palabra explica algo.'),
        si('Da la razón: porque'),
        no('Agrega otra cosa: y', '«Y» es «and». Esta responde el por qué.'),
      ]),
      2: { pistas: ['La palabra del frío empieza con «c».'] },
      3: {
        antes: [{ elige: 'Llegas a casa con frío y te quitas el abrigo. ¿Qué frase usas?', opciones: [
          no('«Put on your coat»', 'Esa es para ponerte algo. Tú te lo estás quitando.'),
          si('«Take off your coat»'),
          no('«Wear your coat»', '«Wear» es llevarlo puesto, no el momento de quitártelo.'),
        ], bien: 'Mira las tres.' }],
        despues: [{ vamos: 3, otra: 'Piénsalo como una película: «put on» es la escena en que te lo pones, «wear» es todo el rato que lo llevas y «take off» la escena en que te lo quitas.' }],
      },
      4: { pistas: ['Fíjate en las primeras palabras de cada una.'] },
      5: q('Un pantalón es uno solo. ¿Cómo se dice en inglés?', [
        no('«a trouser»', 'En español también decimos «pantalones» aunque sea uno. El inglés lo dice así siempre.'),
        si('«trousers», en plural'),
        no('«a trousers»', 'Con plural no va «a». Y esta palabra siempre es plural.'),
      ], 'Mira toda la ropa.'),
      6: { pistas: ['Una se pone encima, otra en los pies y otra en la cintura.'] },
      7: q('«Hat» y «cap» van en la cabeza. ¿Qué es un «hat»?', [
        no('Una gorra', 'La gorra es «cap». Esta tiene ala por todo alrededor.'),
        si('Un sombrero'),
        no('Una bufanda', 'La bufanda va en el cuello y es «scarf».'),
      ]),
      8: q('«Raincoat» junta «rain» y «coat». ¿Qué es?', [
        no('Un paraguas', 'El paraguas es «umbrella» y se sostiene con la mano. Este se pone.'),
        si('Un impermeable'),
        no('Una chaqueta para el sol', '«Rain» no es sol: es lluvia.'),
      ]),
      9: { pistas: ['Una es para los dedos, otra para caminar y otra para el cuello.'] },
      10: q('Compras dos pares de medias. ¿Cómo lo dices?', [
        no('«two socks»', 'Eso son dos medias sueltas, una sola pareja. ¿Qué palabra cuenta parejas?'),
        si('«two pairs of socks»'),
        no('«two pair socks»', 'Faltan piezas: el plural de «pair» y la palabra que une con las medias.'),
      ]),
      11: { pistas: ['Van de la cintura hacia abajo.'] },
      12: {
        antes: [{ elige: '¿Cómo crees que se dice «una camisa azul»?', opciones: [
          no('«a shirt blue»', 'Así se dice en español, con el color al final. El inglés lo pone en otro lugar.'),
          si('«a blue shirt»'),
          no('«a blues shirt»', 'El color no cambia en inglés, ni siquiera en plural.'),
        ], bien: 'El orden es al revés que en español. Mira.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como una etiqueta pegada antes del producto: primero lees «blue» y luego sabes qué cosa es azul.' }],
      },
      13: { pistas: ['Primero el color, luego la prenda correcta.'] },
      14: q('«Red boots.» ¿Por qué no lleva «a»?', [
        no('Porque «red» empieza con consonante', 'Eso decidiría entre «a» y «an», no si va o no.'),
        si('Porque son varias botas'),
        no('Porque los colores nunca llevan «a»', '«A blue sweater» sí lleva. El problema es otro.'),
      ]),
      15: q('«She takes a white scarf.» ¿Qué lleva ella?', [
        no('Una camisa blanca', 'La camisa es «shirt». Mira la última palabra.'),
        si('Una bufanda blanca'),
        no('Una bufanda negra', 'Negro es «black». Mira el color justo antes de la prenda.'),
      ]),
      16: q('«A white shirt, pink shorts and brown shoes.» ¿De qué color es la pantaloneta?', [
        no('Blanca', 'El blanco va con la prenda que le sigue: la camisa.'),
        si('Rosada'),
        no('Café', 'El café va con los zapatos, que vienen después de él.'),
      ]),
      17: { pistas: ['El color está justo antes de la prenda.'] },
      18: { pistas: ['Primero va el color.'] },
      19: q('«Rain» es lluvia. ¿Cómo crees que se dice «está lluvioso»?', [
        no('«Is rainy»', 'En inglés el sujeto no se quita. ¿Qué falta al comienzo?'),
        si('«It is rainy»'),
        no('«It has rain»', 'Es traducir «hay lluvia». El clima en inglés se dice con «It is».'),
      ]),
      20: { pistas: ['«Wind» es viento.'] },
      21: q('«It is cool and windy.» ¿Cómo está el día?', [
        no('Muy caliente y sin viento', '«Cool» no es caliente: es fresco.'),
        si('Fresco y con viento'),
        no('Frío y lluvioso', 'Lluvioso sería «rainy». Mira la palabra que viene de «wind».'),
      ]),
      22: {
        antes: [{ elige: 'Ordena de menos a más calor: «warm», «cold», «hot», «cool». ¿Cuál va de segunda?', opciones: [
          no('«warm»', 'Esa ya es tibia, casi caliente. Antes viene una más fresca.'),
          si('«cool»'),
          no('«hot»', 'Esa es la más caliente: va de última.'),
        ], bien: 'Míralo como un termómetro.' }],
        despues: [{ vamos: 22, otra: 'Como el agua de la ducha: «cold» recién abierta, «cool» empezando, «warm» agradable y «hot» quemando.' }],
      },
      23: { pistas: ['Mira las dos palabras de cada frase.'] },
      24: { pistas: ['Ordénalas de frío a calor.'] },
      25: q('«I do not pack my skirt.» ¿La falda va en la maleta?', [
        no('Sí, va', 'Mira lo que hay antes de «pack». ¿Qué hace el «do not»?'),
        si('No, se queda en casa'),
        no('Va, pero sin empacar', 'O va en la maleta o no va. El «do not» decide.'),
      ]),
      26: q('«I do not pack shorts or sandals.» ¿Qué pasa con las sandalias?', [
        no('Sí van: «or» las salva', 'Con «do not», el «or» suma otra cosa a la lista de lo que no va.'),
        si('Tampoco van'),
        no('Van solo si no hay pantaloneta', 'No es una elección entre las dos. Lee el «do not» del comienzo.'),
      ]),
      27: { pistas: ['Busca «do not» antes de cada cosa.'] },
      28: q('Cuentas cómo te vistes. ¿Qué palabra va al final?', [
        no('«first»', 'Esa abre: es lo primero.'),
        no('«then»', 'Esa va en el medio: luego.'),
        si('«finally»'),
      ]),
      29: { antes: [{ solo: 'cero', di: 'First es primero, then es luego, after that es después de eso y finally es por último.' }] },
      30: q('Mamá pregunta «What is the weather like?». ¿Qué quiere saber?', [
        no('Qué te gusta del clima', '«Like» aquí no es gustar: con «What is… like?» se pregunta cómo es algo.'),
        si('Cómo está el clima'),
        no('Si quieres salir', 'No pregunta por ti. Pregunta por el cielo.'),
      ]),
      31: q('«My little brother gets dressed slowly.» ¿Cómo se viste?', [
        no('Rápido', 'Rápido sería «quickly». «Slowly» es lo contrario.'),
        si('Despacio'),
        no('Con ropa pequeña', '«Little» es de su hermano, no de la ropa. Mira la última palabra.'),
      ]),
      32: { pistas: ['Mira cuál es pregunta y cuál lleva «Do not».'] },
      33: q('¿Cuál está bien escrita?', [
        no('«She wear a skirt»', 'Con «she» el verbo cambia. ¿Qué le falta?'),
        no('«She wears a trousers»', '«Trousers» ya es plural: la «a» sobra.'),
        si('«She wears a blue skirt»'),
      ]),
      34: { pistas: ['Revisa la «s» del verbo y el orden del color.'] },
      35: q('Mensaje: «It is very cold. Wear a warm coat.» ¿Qué quiere decir?', [
        no('Quítate el abrigo', 'Eso sería «take off». El mensaje pide algo puesto.'),
        si('Vístete abrigado'),
        no('Ponte pantaloneta', 'Con mucho frío nadie te pediría eso. ¿Qué prenda nombra?'),
      ]),
      36: { pistas: ['Hace mucho sol: ¿qué tapa la cabeza?'] },
      37: { pistas: ['Busca lo que te tapa del agua.'] },
    },
    final: { elige: 'Para cerrar: viajas a una ciudad fría y lluviosa. ¿Qué escribes en tu lista?', opciones: [
      no('«It is cold. I pack shorts and a sandals.»', 'La pantaloneta no sirve con frío y «sandals» es plural: sin «a».'),
      si('«It is cold and rainy. I pack a black raincoat and two pairs of gloves.»'),
      no('«Is cold. I pack a raincoat black.»', 'Falta el «It» del clima y el color va antes de la prenda.'),
    ], bien: 'El clima con «It is», el color antes y la ropa justa: ya empacas en inglés.' },
    nota: '«Trousers» y «jumper» son más de Inglaterra; en Estados Unidos se dice «pants» y «sweater». Las pronunciaciones son aproximadas.',
  };
})();
;
//#archivo js/tutor-icf-en-palabras-4.js
// Clase con tutor de icf-en-palabras-4 (el pueblo, ubicar lugares, direcciones, el bus, tiempo libre y oficios). Errores de
// hispanohablante: «library» = librería, «pan» = pan, confundir leave y arrive o left y right, y «he play».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-4'] = {
    saludo: 'Hoy recorres un pueblo en inglés: dónde queda cada lugar, cómo llegar, el bus y lo que hace la gente. Antes de cada explicación, predice tú.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Ves un letrero a la entrada de un pueblo: «Welcome». ¿Qué dice?', [
        no('Adiós', 'El adiós va a la salida. Este está a la entrada: ¿qué te dicen al llegar?'),
        si('Bienvenidos'),
        no('Vamos', '«Welcome» no te pide moverte: te recibe.'),
      ]),
      1: q('«The second building on the left.» ¿Cuál edificio es?', [
        no('El primero de la izquierda', 'Primero es «first». «Second» va después.'),
        si('El segundo de la izquierda'),
        no('El segundo de la derecha', 'Derecha es «right». Mira la última palabra.'),
      ]),
      2: { pistas: ['Tiene adentro la palabra «week».'] },
      3: q('«Corner» se parece al «córner» del fútbol. ¿Qué es en una calle?', [
        no('El centro de la calle', 'En el fútbol el córner está en una punta de la cancha, no en el medio.'),
        si('La esquina'),
        no('El andén', 'El andén va a lo largo de la calle. El córner es una punta.'),
      ]),
      4: { pistas: ['Una es por donde pasan los carros y otra donde se cruzan dos.'] },
      5: {
        antes: [{ elige: 'Necesitas comprar un libro para el colegio. ¿A cuál vas: «library» o «bookshop»?', opciones: [
          no('A la «library», que suena a librería', 'Es un falso amigo: suena a «librería» pero ahí no venden. ¿Qué hacen allí con los libros?'),
          si('A la «bookshop»'),
          no('Da igual, son lo mismo', 'Una presta y la otra vende. Para comprar, ¿cuál sirve?'),
        ], bien: 'Ojo con esa. Mira los lugares.' }],
        despues: [{ vamos: 5, otra: '«Bookshop» se arma como «book» + «shop», tienda de libros: ahí pagas. En la «library» te los prestan y los devuelves.' }],
      },
      6: { pistas: ['Una es abierta, otra tiene campanas y otra tiene libros.'] },
      7: q('«The bakery is between the bank and the church.» ¿Dónde queda la panadería?', [
        no('Al frente del banco', 'Al frente sería «opposite». «Between» habla de dos lugares a la vez.'),
        si('En medio del banco y la iglesia'),
        no('Al lado del banco, lejos de la iglesia', 'Si estuviera lejos de la iglesia no estaría «between». Toca a los dos.'),
      ]),
      8: q('Te dicen: el banco es el primero; la iglesia está al lado del banco; el restaurante, al otro lado de la iglesia. ¿Qué hay en medio?', [
        no('El banco', 'El banco es el primero: está en una punta.'),
        si('La iglesia'),
        no('El restaurante', 'El restaurante llegó al final, en la otra punta.'),
      ]),
      9: {
        antes: [{ elige: '«The church is opposite the bank.» ¿Qué lugar sirve de guía?', opciones: [
          no('La iglesia', 'La iglesia es lo que estás ubicando, no la referencia.'),
          si('El banco'),
          no('La palabra «opposite»', 'Esa dice cómo se relacionan, no es un lugar.'),
        ], bien: 'Mira las piezas de la oración.' }],
        despues: [{ vamos: 9, otra: 'Como dar tu dirección a un domicilio: «mi casa queda al frente de la tienda». La tienda es el punto que todos conocen; tu casa, lo que buscan.' }],
      },
      10: q('«The first building on Green Street.» ¿Qué es «Green Street»?', [
        no('Una calle con mucho pasto', 'Aquí no describe la calle: es su nombre propio, con mayúscula.'),
        si('El nombre de una calle: calle Verde'),
        no('Un parque', 'El parque es «park». «Street» es calle.'),
      ]),
      11: { pistas: ['«Between» marca al que queda en medio.'] },
      12: q('«Go straight on.» ¿Qué haces?', [
        no('Giro a la derecha', 'Girar es «turn». Aquí no hay giro.'),
        si('Sigo derecho'),
        no('Me devuelvo', 'Devolverse sería «go back». «Straight» es recto.'),
      ]),
      13: { pistas: ['«Left» es izquierda.'] },
      14: { antes: [{ solo: 'cero', di: 'A «Where is…?» se responde con el camino (go, turn). A «Is it far?», con la distancia o los minutos.' }], pistas: ['Primero el camino; después, qué tan lejos.'] },
      15: q('«Pass the first corner.» ¿Qué haces en esa esquina?', [
        no('Giro ahí', 'Girar es «turn». «Pass» es pasar sin detenerte.'),
        si('Sigo de largo'),
        no('Me detengo', '«Pass» no es parar: es seguir.'),
      ]),
      16: q('«Go straight on, turn right, turn left.» ¿Cuántas veces te mueves?', [
        no('Una sola vez', 'Cada orden es un movimiento. Cuéntalas.'),
        si('Tres veces, una por orden'),
        no('Dos veces: solo cuentan los giros', 'Seguir derecho también te mueve. Cuenta todas.'),
      ]),
      17: {
        antes: [{ elige: 'Caminas hacia arriba en el mapa y te dicen «turn left». ¿Hacia qué lado de la pantalla giras?', opciones: [
          no('Hacia la derecha de la pantalla', 'Si subes por el mapa, miras en la misma dirección que tú frente a la pantalla. ¿Se invierte?'),
          si('Hacia la izquierda de la pantalla'),
          no('Depende de dónde esté el banco', 'Izquierda es izquierda: depende de hacia dónde caminas, no de los edificios.'),
        ], bien: 'Mira cómo se gira.' }],
        despues: [{ vamos: 17, otra: 'Pon el celular sobre la mesa y camina con el dedo hacia arriba: tu mano izquierda queda a la izquierda del dedo. Si caminaras hacia abajo, se invertiría.' }],
      },
      18: q('Le preguntas algo a un desconocido en la calle. ¿Cómo empiezas?', [
        no('«Hello, where the park?»', 'Le falta el verbo: «where is». Y hay una forma más cortés de abrir.'),
        si('«Excuse me, where is the park?»'),
        no('«Sorry, the park?»', 'Muy corto: no es una pregunta completa. Falta «where is».'),
      ]),
      19: { pistas: ['«Pass» es pasar de largo.'] },
      20: {
        antes: [{ elige: '«The bus leaves at two and arrives at six.» ¿A qué hora sale?', opciones: [
          no('A las seis', 'Esa es la otra hora. «Leaves» es el comienzo del viaje.'),
          si('A las dos'),
          no('A las ocho', 'No se suma: son dos horas distintas, una de salida y una de llegada.'),
        ], bien: 'Mira el viaje.' }],
      },
      21: { pistas: ['Dos son verbos del viaje y una es donde te sientas.'] },
      22: q('El tiquete dice «Price: 15 000». ¿Qué dato es?', [
        no('El puesto', 'El puesto es «Seat». «Price» habla de pagar.'),
        si('El precio'),
        no('La hora de salida', 'La hora va en «Leaves».'),
      ]),
      23: q('El bus sale a las «three thirty». ¿Qué hora es?', [
        no('Las 3:13', 'Trece es «thirteen», con -teen. Mira cómo termina la palabra.'),
        si('Las 3:30'),
        no('Las 3:03', 'Tres sería «three». Aquí hay una decena.'),
      ]),
      24: { pistas: ['«Leaves», «costs» y «seat» dan la pista.'] },
      25: q('«She is a farmer.» ¿Qué hace?', [
        no('Trabaja en una farmacia', 'Falso amigo: suena a «farmacia», pero la farmacia es «drugstore». «Farm» es finca.'),
        si('Trabaja la tierra en una finca'),
        no('Atiende mesas', 'Quien atiende mesas es el «waiter». Mira la raíz «farm» de esta palabra.'),
      ]),
      26: { pistas: ['Un oficio es el trabajo de una persona.'] },
      27: q('Cuentas lo que hace tu primo. ¿Cuál está bien?', [
        no('«On Saturday he play football»', 'Con «he» el verbo lleva una letra más.'),
        si('«On Saturday he plays football»'),
        no('«He on Saturday plays football»', 'El momento va al comienzo o al final, no entre la persona y el verbo.'),
      ]),
      28: q('«She plays the drums.» ¿Qué hace?', [
        no('Juega con tambores', '«Play» con un instrumento no es jugar: es otra cosa que haces con música.'),
        si('Toca la batería'),
        no('Juega fútbol', 'El fútbol sería «football». Aquí hay «drums».'),
      ]),
      29: { pistas: ['Mira el momento que va antes de cada verbo.'] },
      30: {
        antes: [{ elige: 'Un cocinero usa un «pan». ¿Qué es?', opciones: [
          no('El pan que se come', 'Es un falso amigo. El pan de comer es «bread». Esto se usa en la estufa.'),
          si('Una olla o sartén'),
          no('Una bandeja', 'La bandeja es «tray», la del mesero.'),
        ], bien: 'Mira las herramientas.' }],
      },
      31: q('«He drives a bus.» ¿Qué oficio tiene?', [
        no('Mecánico', 'El mecánico arregla. «Drive» es lo que haces con el timón.'),
        si('Conductor'),
        no('Pasajero', 'El pasajero va sentado atrás. «Drive» es manejar.'),
      ]),
      32: { pistas: ['Uno sirve mesas, otro cocina y otra trabaja la tierra.'] },
      33: q('«Leave» y «arrive». ¿Cuál es el final del viaje?', [
        no('«leave»', 'Esa es la salida, el comienzo.'),
        si('«arrive»'),
        no('Las dos, según la ciudad', 'Son contrarias: una abre el viaje y otra lo cierra.'),
      ]),
      34: { pistas: ['Con «he» el verbo lleva una letra más.'] },
      35: q('«Here you can borrow books and read in silence.» ¿Qué lugar es?', [
        no('bank', 'En el banco te prestan plata, no libros.'),
        no('bookshop', 'Allí compras libros. Aquí los pides prestados.'),
        si('library'),
      ]),
      36: { pistas: ['«Old things» son cosas antiguas.'] },
      37: { pistas: ['Busca el verbo que quiere decir llegar.'] },
    },
    final: { elige: 'Para cerrar: un turista pregunta por la biblioteca, que está al frente del banco. ¿Qué le dices?', opciones: [
      no('«Go to the bookshop, it is next to the bank»', 'La «bookshop» vende; además, «next to» es al lado, no al frente.'),
      si('«Go straight on. The library is opposite the bank.»'),
      no('«Turn left. The library is between the bank»', '«Between» necesita dos lugares, y aquí solo hay uno.'),
    ], bien: 'Lugares, cómo ubicarlos y cómo llegar: ya te mueves por un pueblo en inglés.' },
    nota: '«Drugstore» es más de Estados Unidos y «bookshop» de Inglaterra (allá también «bookstore»). Las pronunciaciones son aproximadas.',
  };
})();
