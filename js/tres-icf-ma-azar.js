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
